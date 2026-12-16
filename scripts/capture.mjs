import { createHash } from 'node:crypto';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { probeHardware } from '../dist/server/hardware.js';
import { captureOllama, discoverOllama, OLLAMA } from '../dist/server/providers/ollama.js';

const base = new URL('../fixtures/', import.meta.url);
const read = file => readFile(new URL(file, base));
const json = async file => JSON.parse(await read(file));
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');
const jsonText = data => JSON.stringify(data, null, 2) + '\n';
async function replace(file, text) {
  const temporary = new URL(`${file}.${process.pid}.tmp`, base);
  await writeFile(temporary, text, { flag: 'wx' });
  await rename(temporary, new URL(file, base));
}

const id = process.argv[2];
if (!['boundary', 'ordering'].includes(id) || process.argv.length !== 3) {
  throw new Error('Usage: node scripts/capture.mjs boundary|ordering');
}
const [tasks, models, installed, hardware] = await Promise.all([
  json('tasks.json'), json('models.json'), discoverOllama(), probeHardware(),
]);
const task = tasks.find(task => task.id === id);
if (!task) throw new Error(`Missing ${id} task fixture`);
for (const model of models) {
  if (!installed.has(model.ollama)) throw new Error(`Required model ${model.ollama} is missing from ${OLLAMA}/api/tags`);
}
if (models.length !== 2) throw new Error('Capture requires both the Dense and MoE lanes');
if (!hardware.devices.length || !hardware.hostRamBytes) {
  throw new Error('Local hardware probe did not identify the adapter and host memory');
}

const capturedAt = new Date().toISOString();
const raceStart = performance.now();
const abort = new AbortController();
const lanes = await Promise.all(models.map(model => captureOllama(task, model, raceStart, abort.signal)
  .catch(error => {
    const failure = new Error(`${id}/${model.id}: ${error.message}`, { cause: error });
    abort.abort(failure);
    throw failure;
  })));
const events = lanes.flat().sort((a, b) => a.atMs - b.atMs);
const receipt = {
  capturedAt, origin: OLLAMA, hardware,
  modelDigests: Object.fromEntries(models.map(model => [model.id, installed.get(model.ollama)])),
};
await mkdir(new URL(`${id}/`, base), { recursive: true });
await replace(`${id}/hardware.json`, jsonText(receipt));
await replace(`${id}/events.jsonl`, events.map(event => JSON.stringify(event)).join('\n') + '\n');

const files = {};
for (const file of [
  'models.json', 'presets.json', 'tasks.json', 'prices.json',
  'boundary/hardware.json', 'boundary/events.jsonl', 'ordering/hardware.json', 'ordering/events.jsonl',
]) {
  try {
    const bytes = await read(file);
    const stamp = /^(boundary|ordering)\//.exec(file);
    const stampedAt = stamp ? (await json(`${stamp[1]}/hardware.json`)).capturedAt : capturedAt;
    files[file] = { sha256: sha256(bytes), stampedAt };
  } catch (error) {
    if (error.code !== 'ENOENT' || !file.includes('/') || file.startsWith(`${id}/`)) throw error;
  }
}
await replace('manifest.json', jsonText({ schemaVersion: 1, stampedAt: new Date().toISOString(), files }));
for (const lane of lanes) {
  const metrics = lane.find(event => event.kind === 'metrics').data;
  const grade = lane.find(event => event.kind === 'grade').data;
  console.log(`${id}/${lane[0].laneId} TTFT ${metrics.ttftMs} ms, ${metrics.tokensPerSecond?.toFixed(2) ?? 'unknown'} tok/s, residency ${metrics.residency}, grade ${grade.passed ? 'pass' : 'fail'}`);
}
