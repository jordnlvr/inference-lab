import type { RaceEvent, Residency, Task } from '../contracts.js';
import { grade } from '../grade.js';

export const OLLAMA = 'http://127.0.0.1:11434';
const FIRST_TEXT_MS = 180_000;
const IDLE_MS = 60_000;
type OllamaModel = { name?: string; model?: string; digest?: string; size?: number; size_vram?: number };

async function getModels(endpoint: 'tags' | 'ps', signal?: AbortSignal): Promise<OllamaModel[]> {
  const timeout = AbortSignal.timeout(5000);
  const response = await fetch(`${OLLAMA}/api/${endpoint}`, {
    redirect: 'error', signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
  });
  if (!response.ok) throw new Error(`Ollama /api/${endpoint} returned HTTP ${response.status}`);
  const body = await response.json();
  if (!Array.isArray(body?.models)) throw new Error(`Ollama /api/${endpoint} returned no model list`);
  return body.models;
}

export async function discoverOllama(signal?: AbortSignal): Promise<Map<string, string>> {
  const models = await getModels('tags', signal);
  return new Map(models.flatMap(model => typeof model?.name === 'string' &&
    typeof model.digest === 'string' && /^[a-f0-9]{64}$/.test(model.digest) ? [[model.name, model.digest]] : []));
}

async function residency(model: string, signal: AbortSignal): Promise<Residency> {
  try {
    const loaded = (await getModels('ps', signal)).find(entry => entry?.name === model || entry?.model === model);
    if (!loaded || loaded.size_vram === 0) return 'none';
    if (typeof loaded.size !== 'number' || typeof loaded.size_vram !== 'number' ||
      !Number.isFinite(loaded.size) || !Number.isFinite(loaded.size_vram) ||
      loaded.size <= 0 || loaded.size_vram < 0) return 'unavailable';
    return loaded.size_vram >= loaded.size ? 'held' : 'partial';
  } catch {
    return 'unavailable';
  }
}

async function* records(body: ReadableStream<Uint8Array>) {
  const reader = body.getReader();
  const decoder = new TextDecoder('utf-8', { fatal: true });
  let pending = '';
  try {
    while (true) {
      const chunk = await reader.read();
      if (chunk.done) break;
      pending += decoder.decode(chunk.value, { stream: true });
      const lines = pending.split('\n');
      pending = lines.pop() ?? '';
      if (pending.length > 1024 * 1024) throw new Error('Ollama NDJSON line exceeded 1 MiB');
      for (const line of lines) {
        if (line.trim()) yield JSON.parse(line);
      }
    }
    pending += decoder.decode();
    if (pending.trim()) yield JSON.parse(pending);
  } finally {
    await reader.cancel().catch(() => {});
    reader.releaseLock();
  }
}

export async function captureOllama(
  task: Task, lane: { id: string; ollama: string }, raceStart: number, signal: AbortSignal,
): Promise<RaceEvent[]> {
  const laneId = lane.id;
  const events: RaceEvent[] = [];
  const offset = () => Math.max(0, Math.round(performance.now() - raceStart));
  const send = (event: { [K in RaceEvent['kind']]: Pick<Extract<RaceEvent, { kind: K }>, 'kind' | 'data'> }[RaceEvent['kind']],
    atMs = offset()) => events.push({ laneId, seq: events.length, atMs, ...event });
  const deadline = new AbortController();
  const combined = AbortSignal.any([signal, deadline.signal]);
  let timer: ReturnType<typeof setTimeout>;
  function arm(ms: number, message: string) {
    clearTimeout(timer);
    timer = setTimeout(() => deadline.abort(new Error(message)), ms);
  }

  const dispatchedAt = performance.now();
  arm(FIRST_TEXT_MS, 'Ollama timed out after 180s waiting for first text');
  send({ kind: 'start', data: { model: lane.ollama } });
  let ttftMs: number | undefined;
  let text = '';
  let complete: { eval_count?: number; eval_duration?: number } | undefined;
  try {
    const response = await fetch(`${OLLAMA}/api/generate`, {
      method: 'POST', redirect: 'error', signal: combined,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: lane.ollama, prompt: task.prompt, stream: true, think: false,
        options: { temperature: 0, num_ctx: 4096, num_predict: 128 },
      }),
    });
    if (!response.ok || !response.body) {
      await response.body?.cancel();
      throw new Error(`Ollama /api/generate returned HTTP ${response.status}`);
    }
    for await (const record of records(response.body)) {
      if (record?.error) throw new Error(`Ollama /api/generate: ${String(record.error).slice(0, 300)}`);
      if (typeof record?.response === 'string' && record.response.length > 0) {
        const atMs = offset();
        ttftMs ??= Math.round(performance.now() - dispatchedAt);
        text += record.response;
        if (text.length > 64 * 1024) throw new Error('Ollama response exceeded 64 KiB');
        send({ kind: 'text', data: { text: record.response } }, atMs);
      }
      if (ttftMs !== undefined) arm(IDLE_MS, 'Ollama timed out after 60s without another stream record');
      if (record?.done === true) { complete = record; break; }
    }
  } finally {
    clearTimeout(timer!);
  }
  if (!complete || ttftMs === undefined) throw new Error('Ollama stream ended without text and a terminal record');
  const { eval_count: evalCount, eval_duration: duration } = complete;
  if (evalCount === undefined || !Number.isSafeInteger(evalCount) || evalCount < 1) {
    throw new Error('Ollama terminal record has no valid eval_count');
  }
  const tokensPerSecond = typeof duration === 'number' && Number.isFinite(duration) && duration > 0
    ? evalCount / (duration / 1e9) : null;
  const held = await residency(lane.ollama, signal);
  signal.throwIfAborted();
  send({ kind: 'metrics', data: { ttftMs, tokensPerSecond, evalCount, residency: held } });
  send({ kind: 'grade', data: grade(task.id, text) });
  send({ kind: 'end', data: {} });
  return events;
}
