import assert from 'node:assert/strict';
import { once } from 'node:events';
import { cp, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { request } from 'node:http';
import { resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import test from 'node:test';
import { grade } from '../dist/server/grade.js';
import { discoverOllama, OLLAMA } from '../dist/server/providers/ollama.js';
import { createDemoServer } from '../dist/server/server.js';

const fixtures = new URL('../fixtures/', import.meta.url);
const read = file => readFile(new URL(file, fixtures), 'utf8');

function call(port, path, data, method = data === undefined ? 'GET' : 'POST') {
  return new Promise((resolve, reject) => {
    const req = request({ host: '127.0.0.1', port, path, method }, async response => {
      try {
        const chunks = [];
        for await (const chunk of response) chunks.push(chunk);
        resolve({ status: response.statusCode, headers: response.headers, body: Buffer.concat(chunks).toString('utf8') });
      } catch (error) {
        reject(error);
      }
    });
    req.setTimeout(10_000, () => req.destroy(new Error('Loopback test timed out')));
    req.on('error', reject);
    req.end(data === undefined ? undefined : JSON.stringify(data));
  });
}

test('demo serves fixture-backed setup, assets and both exact SSE replays with outbound fetch blocked', { timeout: 15_000 }, async t => {
  const outbound = t.mock.method(globalThis, 'fetch', () => { throw new Error('Outbound fetch was blocked'); });
  const server = await createDemoServer();
  t.after(() => new Promise(resolve => { server.close(resolve); server.closeAllConnections(); }));
  const started = once(server, 'listening');
  server.listen(0, '127.0.0.1');
  await started;
  const { address, port } = server.address();
  assert.equal(address, '127.0.0.1');

  const [root, response] = await Promise.all([call(port, '/'), call(port, '/api/setup')]);
  assert.equal(root.status, 200);
  assert.equal(response.status, 200);
  assert.ok(root.body.includes('<title>Inference Lab</title>'));
  const asset = /src="(\/assets\/[^"]+\.js)"/.exec(root.body)?.[1];
  assert.ok(asset);
  assert.equal((await call(port, asset)).status, 200);
  const setup = JSON.parse(response.body);
  assert.equal(setup.defaultHardwareId, 'dual-4090');
  assert.equal(setup.hardware.find(item => item.id === 'this-machine').devices[0].capacityBytes, null);
  assert.equal(setup.hardware.find(item => item.id === 'this-machine').label, 'Replay fixture');
  assert.ok(setup.prices.every(price => price.inputUsdPerMillion === null));
  const localIds = setup.models.map(model => model.id);

  await Promise.all(setup.tasks.map(async task => {
    const result = await call(port, '/api/race', { taskId: task.id, laneIds: localIds, speed: 'fast' });
    assert.equal(result.status, 200);
    assert.match(result.headers['content-type'], /^text\/event-stream/);
    const duration = task.id === 'boundary' ? 65640 : 62524;
    assert.equal(Number(result.headers['x-replay-scale']), 5000 / duration);
    const lines = (await read(`${task.id}/events.jsonl`)).trimEnd().split('\n');
    assert.equal(result.body, lines.map(line => `data: ${line}\n\n`).join(''));
    const events = lines.map(line => JSON.parse(line));
    for (const laneId of localIds) {
      const lane = events.filter(event => event.laneId === laneId);
      const answer = lane.filter(event => event.kind === 'text').map(event => event.data.text).join('');
      assert.ok(answer.length);
      assert.equal(lane.at(-1).kind, 'end');
      assert.deepEqual(lane.find(event => event.kind === 'grade').data, grade(task.id, answer));
    }
  }));
  for (const laneIds of [[], ['claude'], ['dense', 'dense']]) {
    assert.equal((await call(port, '/api/race', { taskId: 'boundary', laneIds })).status, 400);
  }
  assert.equal((await call(port, '/api/race')).status, 404);
  assert.equal(outbound.mock.callCount(), 0);
});

test('fixture digest drift blocks startup', async t => {
  const parent = fileURLToPath(new URL('../dist/', import.meta.url));
  const root = await mkdtemp(resolve(parent, 'fixture-test-'));
  assert.ok(resolve(root).startsWith(resolve(parent) + sep));
  t.after(() => rm(root, { recursive: true }));
  const copy = pathToFileURL(root + sep);
  await cp(fixtures, copy, { recursive: true });
  const file = new URL('models.json', copy);
  await writeFile(file, await readFile(file, 'utf8') + '\n');
  await assert.rejects(createDemoServer({ fixtures: copy }), /verification failed for models\.json/);
});

test('Ollama discovery is loopback-only and an upstream 502 fails explicitly', async t => {
  const upstream = t.mock.method(globalThis, 'fetch', async (_url, _options) => new Response('', { status: 502 }));
  await assert.rejects(discoverOllama(), /Ollama \/api\/tags returned HTTP 502/);
  assert.equal(upstream.mock.callCount(), 1);
  assert.equal(upstream.mock.calls[0].arguments[0], `${OLLAMA}/api/tags`);
  assert.equal(upstream.mock.calls[0].arguments[1].redirect, 'error');
});
