import { createHash } from 'node:crypto';
import { once } from 'node:events';
import { readFile } from 'node:fs/promises';
import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import type { Hardware, Model, Price, RaceEvent, RaceRequest, Recording, Setup, Task } from './contracts.js';
import { replay, replayScale } from './replay.js';

const tasks = ['boundary', 'ordering'] as const;
const fixtureFiles = [
  'models.json', 'presets.json', 'tasks.json', 'prices.json',
  ...tasks.flatMap(id => [`${id}/hardware.json`, `${id}/events.jsonl`]),
];
const defaultFixtures = new URL('../../fixtures/', import.meta.url);
const defaultWeb = new URL('../web/', import.meta.url);

function parseEvents(text: string, file: string, lanes: string[]): RaceEvent[] {
  const events: RaceEvent[] = text.trimEnd().split('\n').map(line => JSON.parse(line));
  const sequences = new Map<string, { next: number; ended: boolean }>();
  let last = 0;
  for (const event of events) {
    const { laneId, seq, atMs, kind } = event;
    const state = sequences.get(laneId) ?? { next: 0, ended: false };
    if (!lanes.includes(laneId) || state.ended || seq !== state.next ||
      !Number.isSafeInteger(atMs) || atMs < last || (seq === 0) !== (kind === 'start') ||
      !['start', 'text', 'metrics', 'grade', 'end', 'error'].includes(kind)) {
      throw new Error(`Invalid event order in ${file}`);
    }
    sequences.set(laneId, { next: seq + 1, ended: kind === 'end' || kind === 'error' });
    last = atMs;
  }
  if (lanes.some(id => !sequences.get(id)?.ended)) throw new Error(`Missing terminal lane event in ${file}`);
  return events;
}

async function loadFixtures(base: URL) {
  const manifest = JSON.parse(await readFile(new URL('manifest.json', base), 'utf8'));
  if (manifest.schemaVersion !== 1) throw new Error('Unsupported fixture manifest version');
  const buffers = new Map(await Promise.all(fixtureFiles.map(async file => {
    const bytes = await readFile(new URL(file, base));
    const sha256 = createHash('sha256').update(bytes).digest('hex');
    if (manifest.files?.[file]?.sha256 !== sha256 || !Number.isFinite(Date.parse(manifest.files[file].stampedAt))) {
      throw new Error(`Fixture manifest verification failed for ${file}`);
    }
    return [file, bytes] as const;
  })));
  const json = <T>(file: string) => JSON.parse(buffers.get(file)!.toString('utf8')) as T;
  const models = json<Model[]>('models.json');
  const presetHardware = json<Hardware[]>('presets.json');
  const recordings = {
    boundary: json<Recording>('boundary/hardware.json'),
    ordering: json<Recording>('ordering/hardware.json'),
  };
  const defaultHardwareId = 'dual-4090';
  if (!presetHardware.some(device => device.id === defaultHardwareId)) throw new Error('Missing default hardware preset');
  const setup: Setup = {
    models, defaultHardwareId, recordings,
    tasks: json<Task[]>('tasks.json'), prices: json<Price[]>('prices.json'),
    hardware: [...presetHardware, { ...recordings.boundary.hardware, label: 'Replay fixture' }],
  };
  const recordingsByTask = new Map(tasks.map(id => {
    const file = `${id}/events.jsonl`;
    return [id, parseEvents(buffers.get(file)!.toString('utf8'), file, models.map(model => model.id))];
  }));
  return { setup, recordingsByTask };
}

function sendJson(response: ServerResponse, status: number, data: unknown) {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  response.end(JSON.stringify(data));
}

async function raceRequest(request: IncomingMessage, laneIds: string[]): Promise<RaceRequest | null> {
  let body = '';
  let oversized = false;
  request.setEncoding('utf8');
  for await (const chunk of request) {
    if (oversized) continue;
    body += chunk;
    oversized = body.length > 4096;
  }
  if (oversized) return null;
  try {
    const data = JSON.parse(body);
    if (!tasks.includes(data?.taskId) || !Array.isArray(data.laneIds) ||
      !data.laneIds.length || data.laneIds.length > laneIds.length ||
      new Set(data.laneIds).size !== data.laneIds.length ||
      !data.laneIds.every((id: unknown) => typeof id === 'string' && laneIds.includes(id)) ||
      (data.speed !== undefined && data.speed !== 'realtime' && data.speed !== 'fast')) return null;
    return data;
  } catch {
    return null;
  }
}

async function streamRace(response: ServerResponse, events: RaceEvent[], speed: RaceRequest['speed']) {
  const abort = new AbortController();
  const onClose = () => abort.abort();
  response.once('close', onClose);
  response.writeHead(200, {
    'X-Replay-Scale': String(replayScale(events, speed)),
    'Content-Type': 'text/event-stream; charset=utf-8', 'Cache-Control': 'no-cache, no-transform',
  });
  response.flushHeaders();
  const heartbeat = setInterval(() => {
    if (!response.destroyed && !response.writableNeedDrain) response.write(': heartbeat\n\n');
  }, 10_000);
  try {
    for await (const frame of replay(events, speed, abort.signal)) {
      if (!response.write(frame)) await once(response, 'drain', { signal: abort.signal });
    }
    response.end();
  } catch (error) {
    if (!abort.signal.aborted) throw error;
  } finally {
    clearInterval(heartbeat);
    response.off('close', onClose);
  }
}

export async function createDemoServer({ fixtures = defaultFixtures, web = defaultWeb } = {}) {
  const { setup, recordingsByTask } = await loadFixtures(fixtures);
  const laneIds = setup.models.map(model => model.id);
  return createServer(async (request, response) => {
    try {
      const path = new URL(request.url ?? '/', 'http://127.0.0.1').pathname;
      if (request.method === 'GET' && path === '/api/setup') return sendJson(response, 200, setup);
      if (request.method === 'POST' && path === '/api/race') {
        const data = await raceRequest(request, laneIds);
        if (!data) return sendJson(response, 400, { error: 'Choose a recorded task, unique local lanes, and a valid replay speed.' });
        const events = recordingsByTask.get(data.taskId)!.filter(event => data.laneIds.includes(event.laneId));
        return await streamRace(response, events, data.speed);
      }
      const asset = /^\/assets\/[\w.-]+\.(js|css|woff2)$/.exec(path);
      if (request.method === 'GET' && (path === '/' || asset)) {
        const file = path === '/' ? 'index.html' : path.slice(1);
        const bytes = await readFile(new URL(file, web)).catch(error => {
          if (error.code === 'ENOENT') return null;
          throw error;
        });
        if (bytes) {
          const type = !asset ? 'text/html; charset=utf-8'
            : asset[1] === 'js' ? 'text/javascript; charset=utf-8'
            : asset[1] === 'css' ? 'text/css; charset=utf-8'
            : 'font/woff2';
          response.writeHead(200, { 'Content-Type': type });
          return response.end(bytes);
        }
      }
      return sendJson(response, 404, { error: 'Resource not found.' });
    } catch {
      if (response.destroyed) return;
      if (response.headersSent) response.destroy();
      else sendJson(response, 500, { error: 'The demo could not serve this request.' });
    }
  });
}
