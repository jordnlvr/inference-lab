import { useEffect, useState } from 'react';
import type { Setup } from '../src/contracts';
import { Cockpit } from './Cockpit';
import { Race } from './Race';

export function App() {
  const [setup, setSetup] = useState<Setup>();
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const abort = new AbortController();
    fetch('/api/setup', { signal: abort.signal })
      .catch(() => { throw new Error(`Can’t reach Inference Lab at ${location.host}. Start it with “inference-lab --demo”, then retry.`); })
      .then(response => {
        if (!response.ok) throw new Error('Inference Lab could not load its recorded data. Reinstall or rebuild it, then retry.');
        return response.json() as Promise<Setup>;
      })
      .then(data => { if (!abort.signal.aborted) setSetup(data); })
      .catch(reason => { if (!abort.signal.aborted) setError(reason.message); });
    return () => abort.abort();
  }, [attempt]);

  return <div className="evo-app__layout">
      <div className="evo-app__stage">
        <header className="lab-intro">
          <h1>See whether a model fits, then replay the race.</h1>
          <p className="evo-lede">Both jobs use the same recorded machine. Nothing here calls a cloud model.</p>
        </header>
        {setup && <ol className="evo-stepper" aria-label="How to use this page">
          <li className="evo-stepper__step" data-state="active">
            <span className="evo-stepper__node" />
            <a className="evo-stepper__label" href="#hardware">Pick hardware</a>
          </li>
          <li className="evo-stepper__step">
            <span className="evo-stepper__node" />
            <a className="evo-stepper__label" href="#context">Set context</a>
          </li>
          <li className="evo-stepper__step">
            <span className="evo-stepper__node" />
            <a className="evo-stepper__label" href="#run-race">Run the race</a>
          </li>
        </ol>}
        {setup ? <><Cockpit setup={setup} /><Race setup={setup} /></> :
          error ? <section className="evo-card lab-panel notice" role="alert">
            <h2>Setup failed</h2>
            <p>{error}</p>
            <button type="button" className="evo-key evo-key--primary" onClick={() => { setError(''); setAttempt(attempt + 1); }}>Retry</button>
          </section> : <section className="evo-card lab-panel loading" aria-busy="true">
            <p role="status">Loading recorded fixtures…</p>
            <div className="skeleton" aria-hidden="true"><span /><span /><span /></div>
          </section>}
      </div>
    </div>;
}
