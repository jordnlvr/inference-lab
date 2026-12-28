import { useEffect, useRef, useState } from 'react';
import { initialSpeed, recordedElapsedMs } from '../src/contracts';
import type { Grade, Metrics, RaceEvent, Residency, Setup, Task } from '../src/contracts';

type Lane = { text: string; state: string; started?: boolean; atMs?: number; metrics?: Metrics; grade?: Grade; error?: string };
type RunState = 'idle' | 'running' | 'complete' | 'canceled' | 'error';
const waiting = (): Lane => ({ text: '', state: 'Ready' });
const residencyText: Record<Residency, string> = {
  held: 'Held in memory', partial: 'Partly in memory', unavailable: 'Unavailable', none: 'None reported',
};
const capturedDate = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' });
const seconds = new Intl.NumberFormat('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

function update(lane: Lane, event: RaceEvent): Lane {
  const next = { ...lane, atMs: event.atMs };
  switch (event.kind) {
    case 'start': return { ...next, state: 'Streaming', started: true };
    case 'text': return { ...next, text: lane.text + event.data.text };
    case 'metrics': return { ...next, metrics: event.data };
    case 'grade': return { ...next, grade: event.data };
    case 'end': return { ...next, state: 'Complete' };
    case 'error': return { ...next, state: 'Error', error: event.data.message };
  }
}

/** Plain-English progress for a lane, derived from the events it has received. */
function phase(lane: Lane) {
  if (lane.state !== 'Streaming') return lane.state === 'Waiting' ? 'Starting…' : lane.state;
  if (!lane.text) return 'Waiting for first text…';
  if (!lane.metrics && !lane.grade) return 'Streaming…';
  return 'Grading…';
}

class ReplayError extends Error {}

export function Race({ setup }: { setup: Setup }) {
  const [taskId, setTask] = useState<Task['id']>(setup.tasks[0].id);
  const [lanes, setLanes] = useState<Record<string, Lane>>({});
  const [status, setStatus] = useState('Pick a task, then run the recorded race.');
  const [runState, setRunState] = useState<RunState>('idle');
  const active = useRef<AbortController | null>(null);
  const task = setup.tasks.find(item => item.id === taskId)!;
  const recording = setup.recordings[taskId];
  const [speed, setSpeed] = useState(() => initialSpeed(window.location.search));
  const [elapsedMs, setElapsedMs] = useState(0);
  const running = runState === 'running';
  useEffect(() => () => { active.current?.abort(); active.current = null; }, []);

  async function run() {
    if (active.current) return;
    const controller = new AbortController();
    active.current = controller;
    const laneIds = setup.models.map(model => model.id);
    const terminal = new Set<string>();
    setLanes(Object.fromEntries(laneIds.map(id => [id, { ...waiting(), state: 'Waiting' }])));
    let timer: number | undefined;
    setElapsedMs(0);
    setRunState('running');
    setStatus('Replaying the recorded race…');
    try {
      let response: Response;
      try {
        response = await fetch('/api/race', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ taskId, laneIds, speed }), signal: controller.signal,
        });
      } catch (error) {
        if (controller.signal.aborted) throw error;
        throw new ReplayError(`Can’t reach Inference Lab at ${location.host}. Check that it is still running, then run the race again.`);
      }
      if (!response.ok || !response.body) {
        throw new ReplayError('The server could not start this replay. Run the race again; restart Inference Lab if it keeps failing.');
      }
      const scale = Number(response.headers.get('X-Replay-Scale'));
      if (!Number.isFinite(scale) || scale <= 0) throw new ReplayError('Missing playback timing. Restart the demo and try again.');
      const start = performance.now();
      timer = window.setInterval(() => {
        setElapsedMs(recordedElapsedMs(performance.now() - start, scale));
      }, 100);
      const reader = response.body.getReader();
      const decoder = new TextDecoder('utf-8', { fatal: true });
      let buffer = '';
      try {
        while (active.current === controller && !controller.signal.aborted) {
          const chunk = await reader.read();
          if (controller.signal.aborted) break;
          if (chunk.done) {
            buffer += decoder.decode();
            if (buffer.trim()) throw new ReplayError('The replay stopped in the middle of an event. Run the race again.');
            break;
          }
          buffer += decoder.decode(chunk.value, { stream: true });
          const frames = buffer.split('\n\n');
          buffer = frames.pop() ?? '';
          const events = frames.filter(frame => frame.startsWith('data: '))
            .map(frame => JSON.parse(frame.slice(6)) as RaceEvent);
          for (const event of events) {
            if (event.kind === 'end' || event.kind === 'error') terminal.add(event.laneId);
          }
          if (events.length) setLanes(previous => {
            const next = { ...previous };
            for (const event of events) next[event.laneId] = update(next[event.laneId] ?? waiting(), event);
            return next;
          });
        }
      } finally {
        await reader.cancel().catch(() => {});
        reader.releaseLock();
      }
      controller.signal.throwIfAborted();
      if (terminal.size !== laneIds.length) throw new ReplayError('The replay ended before every lane finished. Run the race again.');
      setRunState('complete');
      setStatus('Replay complete. Recorded timings and grades are shown below.');
    } catch (error) {
      if (active.current === controller) {
        const canceled = controller.signal.aborted;
        setRunState(canceled ? 'canceled' : 'error');
        setStatus(canceled ? 'Replay canceled. Run the race again to start over.'
          : error instanceof ReplayError ? error.message : 'The replay failed. Run the race again.');
        setLanes(previous => Object.fromEntries(Object.entries(previous).map(([id, lane]) =>
          [id, terminal.has(id) ? lane : { ...lane, state: canceled ? 'Canceled' : 'Interrupted' }])));
      }
    } finally {
      window.clearInterval(timer);
      if (active.current === controller) active.current = null;
    }
  }

  return <section id="race" className="evo-card lab-panel" aria-labelledby="race-heading">
    <header className="lab-head">
      <h2 id="race-heading">Which answers faster, and correctly?</h2>
      <p className="evo-lede">Replay a race recorded on real hardware. Both local models got the same prompt; each answer is graded automatically.</p>
    </header>

    <div className="race-bar">
      <div className="evo-field">
        <label htmlFor="task">Task</label>
        <select id="task" className="evo-select" name="task" value={taskId} disabled={running} onChange={event => {
          setTask(event.currentTarget.value as Task['id']);
          setLanes({});
          setRunState('idle');
          setStatus('Pick a task, then run the recorded race.');
        }}>
          {setup.tasks.map(item => <option value={item.id} key={item.id}>{item.name}</option>)}
        </select>
      </div>
      <div className="evo-presets" role="group" aria-label="Playback speed" aria-describedby="speed-hint">
        {(['fast', 'realtime'] as const).map(value =>
          <button key={value} type="button" className="evo-preset" aria-pressed={speed === value}
            disabled={running} onClick={() => setSpeed(value)}>{value === 'fast' ? 'Fast' : 'Real time'}</button>)}
      </div>
      <div className="evo-actions">
        <button type="button" id="run-race" className="evo-key evo-key--primary" onClick={run} disabled={running}>
          {runState === 'idle' ? 'Run race' : 'Run again'}
        </button>
        <button type="button" id="cancel-race" className="evo-key" onClick={() => active.current?.abort()} disabled={!running}>Cancel</button>
      </div>
      <p id="speed-hint" className="evo-field__hint">{speed === 'fast'
        ? 'Playback compressed to about 5 s. Recorded times are unchanged.'
        : 'Plays at the recorded speed, cold starts included.'}</p>
    </div>

    <figure className="prompt">
      <figcaption>Prompt sent to both models</figcaption>
      <blockquote><p>{task.prompt}</p></blockquote>
    </figure>
    <div className="provenance">
      <span className="evo-tag">Replay fixture</span>
      <p>Recorded on {recording.hardware.devices.map(device => device.name).join(', ')} on{' '}
        <time dateTime={recording.capturedAt}>{capturedDate.format(new Date(recording.capturedAt))}</time>.</p>
    </div>
    <p id="race-status" className="race-status" role="status" data-state={runState}>{status}</p>

    <h3 className="group-title">Local models</h3>
    <div className="pair lanes">
      {setup.models.map(model => {
        const lane = lanes[model.id] ?? waiting();
        const metrics = lane.metrics;
        const condition = recording.laneConditions?.[model.id];
        const conditionLabel = condition === 'cold-start' ? 'Cold start' : condition === 'follow-up' ? 'Follow-up' : '';
        const conditionTip = condition === 'cold-start' ? 'Timed from a cold start: the model was not already loaded.'
          : condition === 'follow-up' ? 'Timed as a follow-up: the model was already loaded.' : undefined;
        const busy = lane.state === 'Waiting' || lane.state === 'Streaming';
        return <article className="evo-card" key={model.id} data-lane={model.id} data-state={lane.state.toLowerCase()}>
          <header className="lab-card-head">
            <h4>{model.name}</h4>
            <span className="arch">{model.architecture}</span>
            <span className={`evo-status ${lane.state === 'Error' || lane.state === 'Interrupted' ? 'evo-status--negative' : busy ? 'lab-live' : ''}`}>
              {phase(lane)}{busy && <span className="num"> · {seconds.format(Math.max(elapsedMs, lane.atMs ?? 0) / 1000)} s</span>}
            </span>
          </header>
          <p className="lane-meta">Replay fixture · Local · $0 provider fee</p>
          <dl className="stats">
            <div><dt>Time to first text</dt>
              <dd><span className="num">{metrics ? `${metrics.ttftMs.toLocaleString('en-US')} ms` : '—'}</span>
                {metrics && conditionLabel && <span className="note" title={conditionTip}>{conditionLabel}</span>}</dd></div>
            <div><dt>Decode speed</dt>
              <dd><span className="num">{metrics?.tokensPerSecond != null ? `${metrics.tokensPerSecond.toFixed(2)} tok/s` : metrics ? 'Unavailable' : '—'}</span></dd></div>
            <div><dt>Ollama residency</dt><dd>{metrics ? residencyText[metrics.residency] : '—'}</dd></div>
          </dl>
          <div className="lab-output" aria-label={`${model.name} output`}>
            {lane.text ? <pre>{lane.text}</pre>
              : busy ? <div className="skeleton" aria-hidden="true"><span /><span /><span /></div>
                : <p className="evo-field__hint">{lane.state === 'Ready' ? 'The answer appears here as it streams.' : 'No text was received.'}</p>}
          </div>
          {lane.grade && <p className={`grade evo-status ${lane.grade.passed ? 'evo-status--positive' : 'evo-status--negative'}`}>
            <strong>{lane.grade.passed ? 'Pass' : 'Fail'}</strong> {lane.grade.message}</p>}
          {lane.error && <p className="grade evo-status evo-status--negative" role="alert"><strong>Error</strong> {lane.error}</p>}
        </article>;
      })}
    </div>

    <p className="evo-field__hint">Cloud lanes (Claude, GPT, Gemini) are off in this build. Nothing is called and no cloud output is simulated.</p>
  </section>;
}
