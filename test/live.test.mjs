import assert from 'node:assert/strict';
import { once } from 'node:events';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { providerUrl, readProviderEvents, runLive } from '../dist/server/live.js';
import { createDemoServer } from '../dist/server/server.js';

const providers = {
  openai: ['OPENAI_API_KEY', 'https://api.openai.com'],
  anthropic: ['ANTHROPIC_API_KEY', 'https://api.anthropic.com'],
  gemini: ['GEMINI_API_KEY', 'https://generativelanguage.googleapis.com'],
};

test('live races stay disabled with and without keys and make no fetch calls', async t => {
  const fetch = t.mock.method(globalThis, 'fetch', () => { throw new Error('Unexpected fetch'); });
  for (const [provider, [env]] of Object.entries(providers)) {
    const original = process.env[env];
    t.after(() => {
      if (original === undefined) delete process.env[env];
      else process.env[env] = original;
    });
    for (const value of [undefined, 'CANARY_key_578fd0f5']) {
      if (value === undefined) delete process.env[env];
      else process.env[env] = value;
      const lane = { laneId: provider, model: 'test-model', prompt: 'CANARY_prompt_3662527c' };
      assert.deepEqual(await runLive(provider, lane), { status: 'Not configured in local env' });
    }
  }
  assert.equal(fetch.mock.callCount(), 0);
});

test('provider origin policy rejects cross-provider, disguised, and local URLs', () => {
  for (const [provider, [, origin]] of Object.entries(providers)) {
    assert.equal(providerUrl(provider, `${origin}/stream`).origin, origin);
    const host = new URL(origin).host;
    for (const invalid of [
      ...Object.values(providers).map(([, candidate]) => candidate).filter(candidate => candidate !== origin),
      `blob:${origin}/test`, 'not a URL',
      `http://${host}/stream`, `https://${host}:444/stream`, `https://${host}.example.test/stream`,
      `https://CANARY_user@${host}/stream`, `https://${host}@example.test/stream`,
      'http://localhost:4310', 'http://127.0.0.2:4310', 'http://[::1]:4310', 'http://127.0.0.1:4310',
    ]) assert.throws(() => providerUrl(provider, invalid), { message: 'Provider URL is outside the allowed HTTPS origin.' });
  }
});

test('redirect responses terminate without reading or reflecting their location', async () => {
  const lane = { laneId: 'openai', model: 'test-model' };
  const canary = 'CANARY_redirect_5d307d92';
  for (const response of [
    new Response(canary, { status: 307, headers: { location: `https://example.test/${canary}` } }),
    Object.defineProperties(new Response(canary), {
      redirected: { value: true }, url: { value: 'https://api.openai.com/another-path' },
    }),
  ]) {
    const events = await readProviderEvents('openai', response, lane);
    assert.deepEqual(events.map(event => event.kind), ['start', 'error']);
    assert.equal(events.at(-1).data.message, 'Provider redirect was rejected.');
    assert.ok(!JSON.stringify(events).includes(canary));
    assert.equal(response.bodyUsed, true);
  }
});

test('demo responses and recording fixtures contain neither environment nor submitted canaries', { timeout: 10_000 }, async t => {
  const key = 'CANARY_key_3b720e17';
  const prompt = 'CANARY_prompt_e229fb62';
  for (const [env] of Object.values(providers)) {
    const original = process.env[env];
    process.env[env] = key;
    t.after(() => {
      if (original === undefined) delete process.env[env];
      else process.env[env] = original;
    });
  }
  const loopback = globalThis.fetch;
  const outbound = t.mock.method(globalThis, 'fetch', () => { throw new Error('Outbound fetch blocked'); });
  const server = await createDemoServer();
  t.after(() => new Promise(resolve => { server.close(resolve); server.closeAllConnections(); }));
  const listening = once(server, 'listening');
  server.listen(0, '127.0.0.1');
  await listening;
  const base = `http://127.0.0.1:${server.address().port}`;
  const setup = await loopback(`${base}/api/setup`);
  const accepted = await loopback(`${base}/api/race`, {
    method: 'POST', body: JSON.stringify({ taskId: 'ordering', laneIds: ['dense'], speed: 'fast', prompt }),
  });
  const rejected = await loopback(`${base}/api/race`, { method: 'POST', body: JSON.stringify({ taskId: prompt }) });
  assert.deepEqual([setup.status, accepted.status, rejected.status], [200, 200, 400]);
  const manifest = JSON.parse(await readFile(new URL('../fixtures/manifest.json', import.meta.url), 'utf8'));
  const bodies = await Promise.all([setup.text(), accepted.text(), rejected.text()]);
  const recordings = JSON.parse(bodies[0]).recordings;
  assert.deepEqual(recordings.boundary.laneConditions, { moe: 'cold-start', dense: 'cold-start' });
  assert.deepEqual(recordings.ordering.laneConditions, { moe: 'cold-start', dense: 'follow-up' });
  assert.match(bodies[1], /"passed":false/);
  for (const file of Object.keys(manifest.files)) {
    bodies.push(await readFile(new URL(`../fixtures/${file}`, import.meta.url), 'utf8'));
  }
  for (const body of bodies) {
    assert.ok(!body.includes(key));
    assert.ok(!body.includes(prompt));
  }
  assert.equal(outbound.mock.callCount(), 0);
});
