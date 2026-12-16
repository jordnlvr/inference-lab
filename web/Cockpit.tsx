import { useState } from 'react';
import type { Hardware, Model, Setup } from '../src/contracts';
import { estimateFit, GIB } from '../src/fit';

const jumps = [4, 32, 64, 128];
const quants = ['Q4_K_M', 'Q6_K', 'Q8_0', 'FP16'];
const MAX_K = 128;
const number = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const gib = (bytes: number | null) => bytes === null ? 'Unknown' : `${number.format(bytes / GIB)} GiB`;
const signedGib = (bytes: number | null) => bytes === null ? 'Unknown'
  : `${bytes < 0 ? '−' : '+'}${gib(Math.abs(bytes))}`;
const percent = (bytes: number, scale: number) => `${Math.max(0, bytes / scale * 100)}%`;

type Fit = ReturnType<typeof estimateFit>;
type Row = { model: Model; result: Fit };

function used(device: Fit['devices'][number]) {
  return device.weightsBytes === null ? null : device.weightsBytes + device.kvBytes + device.workspaceBytes;
}

function tightest(result: Fit) {
  const known = result.devices.filter(item => item.headroomBytes !== null);
  return known.length ? known.reduce((low, item) => item.headroomBytes! < low.headroomBytes! ? item : low) : null;
}

/** One scale per hardware and quant, sized for the longest context, so the capacity tick never moves. */
function scaleFor(models: Model[], hardware: Hardware, quant: string) {
  let max = Math.max(1, ...hardware.devices.map(device => device.capacityBytes ?? 0));
  for (const model of models) {
    for (const device of estimateFit(model, hardware, MAX_K * 1024, quant).devices) max = Math.max(max, used(device) ?? 0);
  }
  return max * 1.04;
}

function verdict(result: Fit) {
  if (result.fit === null) return { text: 'Fit unknown', tone: 'unknown' };
  return result.fit ? { text: 'Fits', tone: 'positive' } : { text: 'Does not fit', tone: 'negative' };
}

function headline(rows: Row[], hardware: Hardware, contextK: number, quant: string) {
  const parts = rows.map(({ model, result }) => {
    const device = tightest(result);
    if (result.reason) return `${model.name} has no ${quant} memory profile`;
    if (!result.devices.length) return `${model.name} has no device memory reading`;
    if (result.fit === null || !device) return `${model.name} needs ${gib(used(result.devices[0]))}, capacity unknown`;
    const where = result.devices.length > 1 ? ` on ${device.device.name}` : '';
    return device.headroomBytes! < 0
      ? `${model.name} is ${gib(-device.headroomBytes!)} over${where}`
      : `${model.name} fits with ${gib(device.headroomBytes!)} to spare${where}`;
  });
  return `At ${contextK}K tokens on ${hardware.name}: ${parts.join('; ')}.`;
}

function hardwareSummary(hardware: Hardware) {
  const devices = hardware.devices;
  const parts: string[] = [];
  if (!devices.length) parts.push('No devices reported');
  else if (devices.every(device => device.capacityBytes === null)) {
    parts.push(`${devices.map(device => device.name).join(', ')} · dedicated memory not reported`);
  } else if (devices.length > 1) {
    parts.push(`${devices.length} cards × ${gib(devices[0].capacityBytes)} each · layers split evenly, shared tensors on the first card`);
  } else {
    const device = devices[0];
    parts.push(device.unified ? `${gib(device.capacityBytes)} unified memory · 16 GiB kept for the OS plus 1 GiB workspace`
      : `${gib(device.capacityBytes)} dedicated memory · 1 GiB kept for workspace`);
  }
  if (hardware.hostRamBytes !== undefined) parts.push(`${gib(hardware.hostRamBytes)} system RAM visible to the OS`);
  if (hardware.id === 'this-machine') parts.push('recorded during the Boundary capture');
  return parts.join(' · ');
}

export function Cockpit({ setup }: { setup: Setup }) {
  const [hardwareId, chooseHardware] = useState(setup.defaultHardwareId);
  const [contextK, setContext] = useState(4);
  const [quant, setQuant] = useState('Q4_K_M');
  const hardware = setup.hardware.find(item => item.id === hardwareId) ?? setup.hardware[0];
  const rows: Row[] = setup.models.map(model => ({ model, result: estimateFit(model, hardware, contextK * 1024, quant) }));
  const scale = scaleFor(setup.models, hardware, quant);
  const capacities = [...new Set(hardware.devices.map(device => device.capacityBytes).filter((bytes): bytes is number => bytes !== null))];
  const profiled = (name: string) => setup.models.every(model => model.quants[name]?.status === 'pinned');

  return <section id="memory" className="evo-card lab-panel" aria-labelledby="cockpit-heading">
    <header className="lab-head">
      <h2 id="cockpit-heading">Will it fit in memory?</h2>
      <p className="evo-lede">Pick your hardware, then change the context length. Both models are measured on the same scale.</p>
    </header>

    <div className="control-grid">
      <div className="evo-field">
        <label htmlFor="hardware">Hardware</label>
        <div className="field-row">
          <select id="hardware" className="evo-select" name="hardware" value={hardware.id} onChange={event => chooseHardware(event.currentTarget.value)}>
            {setup.hardware.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
          </select>
          <span className="evo-tag">{hardware.label}</span>
        </div>
        <p className="evo-field__hint">{hardwareSummary(hardware)}</p>
      </div>
      <div className="evo-field">
        <label htmlFor="quant">Quantization</label>
        <select id="quant" className="evo-select" name="quant" value={quant} onChange={event => setQuant(event.currentTarget.value)}>
          {quants.map(name => <option key={name} value={name}>{profiled(name) ? name : `${name} (not profiled)`}</option>)}
        </select>
        <p className="evo-field__hint">Smaller quants use less memory per weight.</p>
      </div>
      <div className="evo-field lab-field-wide">
        <div className="field-label-row">
          <label htmlFor="context">Context length</label>
          <output id="context-readout" htmlFor="context" data-k={contextK} className="readout">{contextK}K tokens</output>
        </div>
        <input id="context" className="evo-fader" name="context" type="range" min="4" max={MAX_K} step="1" value={contextK}
          aria-valuetext={`${contextK}K tokens`} onChange={event => setContext(event.currentTarget.valueAsNumber)} />
        <div className="evo-presets" role="group" aria-label="Jump to a context length">
          {jumps.map(value => <button type="button" className="evo-preset" id={`jump-${value}`} key={value} aria-pressed={contextK === value}
            onClick={() => setContext(value)}>{value}K</button>)}
        </div>
      </div>
    </div>

    <div className="headroom" role="group" aria-labelledby="headroom-heading">
      <div className="headroom-top">
        <h3 id="headroom-heading" className="visually-hidden">Headroom</h3>
        <p className="headline" aria-live="polite">{headline(rows, hardware, contextK, quant)}</p>
        <ul className="legend" aria-label="Bar legend">
          <li><span className="swatch weights" aria-hidden="true" />Weights</li>
          <li><span className="swatch kv" aria-hidden="true" />KV cache</li>
          <li><span className="swatch reserve" aria-hidden="true" />Reserve</li>
          <li><span className="swatch tick" aria-hidden="true" />{capacities.length ? 'Capacity' : 'Capacity unknown'}</li>
        </ul>
      </div>
      <div className="bars">
        {capacities.length === 1 && <div className="bar-row scale-row" aria-hidden="true">
          <div className="scale">
            <span className="cap-label" data-edge={capacities[0] / scale > 0.7 ? 'end' : capacities[0] / scale < 0.2 ? 'start' : 'mid'}
              style={{ left: percent(capacities[0], scale) }}>Capacity {gib(capacities[0])}</span>
          </div>
        </div>}
        {rows.map(({ model, result }) => {
          const status = verdict(result);
          if (result.reason || !result.devices.length) return <div className="bar-row" key={model.id} data-model={model.id}>
            <div className="bar-label"><strong>{model.name}</strong> <span className="arch">{model.architecture}</span></div>
            <p className="bar-missing">{result.reason ? `No ${quant} profile: ${result.reason}` : 'No device memory reading is available.'}</p>
            <p className="bar-value unknown">Unavailable</p>
          </div>;
          return result.devices.map((item, index) => {
            const total = used(item);
            const over = item.headroomBytes !== null && item.headroomBytes < 0;
            return <div className="bar-row" key={`${model.id}-${index}`} data-model={model.id} data-fit={status.tone}>
              <div className="bar-label">
                {index === 0 ? <><strong>{model.name}</strong> <span className="arch">{model.architecture}</span></>
                  : <span className="visually-hidden">{model.name}</span>}
                {result.devices.length > 1 && <span className="device-name">{item.device.name}</span>}
              </div>
              <div className="track" aria-hidden="true">
                {total !== null && <div className="fill">
                  <span className="seg weights" style={{ width: percent(item.weightsBytes!, scale) }} title={`Weights ${gib(item.weightsBytes)}`} />
                  <span className="seg kv" style={{ width: percent(item.kvBytes, scale) }} title={`KV cache ${gib(item.kvBytes)}`} />
                  <span className="seg reserve" style={{ width: percent(item.workspaceBytes, scale) }} title={`Reserve ${gib(item.workspaceBytes)}`} />
                </div>}
                {item.device.capacityBytes !== null &&
                  <span className="cap" style={{ left: percent(item.device.capacityBytes, scale) }} title={`Capacity ${gib(item.device.capacityBytes)}`} />}
              </div>
              <p className={`bar-value ${item.headroomBytes === null ? 'unknown' : over ? 'negative' : 'positive'}`}>
                <span className="num">{signedGib(item.headroomBytes)}</span>
                <span className="unit">{item.headroomBytes === null ? 'capacity not reported' : over ? 'over capacity' : 'headroom'}</span>
              </p>
            </div>;
          });
        })}
      </div>
    </div>

    <div className="pair">
      {rows.map(({ model, result }) => {
        const status = verdict(result);
        return <article className="evo-card" key={model.id} data-model={model.id}>
          <header className="lab-card-head">
            <h3>{model.name}</h3>
            <span className="arch">{model.architecture}</span>
            <span className={`evo-status ${status.tone === 'positive' ? 'evo-status--positive' : status.tone === 'negative' ? 'evo-status--negative' : ''}`}>{status.text}</span>
          </header>
          {result.reason ? <p className="evo-field__hint">{result.reason}</p> : !result.devices.length
            ? <p className="evo-field__hint">No device memory reading is available.</p>
            : <div className="evo-scroll-x" tabIndex={0} aria-label={`${model.name} memory breakdown`}><table className="evo-table lab-table">
              <caption className="visually-hidden">{model.name} memory breakdown</caption>
              {result.devices.length > 1 && <thead><tr><th scope="col"><span className="visually-hidden">Item</span></th>
                {result.devices.map((item, index) => <th scope="col" key={index}>{item.device.name}</th>)}</tr></thead>}
              <tbody>
                <tr><th scope="row">Weights</th>{result.devices.map((item, index) => <td key={index}>{gib(item.weightsBytes)}</td>)}</tr>
                <tr><th scope="row">KV cache</th>{result.devices.map((item, index) => <td key={index}>{gib(item.kvBytes)}</td>)}</tr>
                <tr><th scope="row">{result.devices[0].device.unified ? 'Workspace and OS reserve' : 'Workspace'}</th>
                  {result.devices.map((item, index) => <td key={index}>{gib(item.workspaceBytes)}</td>)}</tr>
                <tr><th scope="row">{result.devices[0].device.unified ? 'Unified capacity' : 'Dedicated capacity'}</th>
                  {result.devices.map((item, index) => <td key={index}>{gib(item.device.capacityBytes)}</td>)}</tr>
                <tr className="total"><th scope="row">Headroom</th>{result.devices.map((item, index) =>
                  <td key={index} className={item.headroomBytes !== null && item.headroomBytes < 0 ? 'evo-down' : ''}>{signedGib(item.headroomBytes)}</td>)}</tr>
              </tbody>
            </table></div>}
          {result.devices.length > 1 && result.totalHeadroomBytes !== null &&
            <p className="evo-field__hint">Total across cards {signedGib(result.totalHeadroomBytes)}. Every card must stay positive to fit.</p>}
        </article>;
      })}
    </div>
    <p className="footnote">Weights come from the pinned GGUF files. KV cache reserves the full context in FP16 for every layer; MoE models keep every expert resident.</p>
  </section>;
}
