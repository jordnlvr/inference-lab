import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { replay } from '../dist/server/replay.js';

import { initialSpeed, recordedElapsedMs } from '../dist/server/contracts.js';

test('playback defaults to fast and honors explicit URL speeds', () => {
  assert.equal(initialSpeed(''), 'fast');
  assert.equal(initialSpeed('?speed=realtime'), 'realtime');
  assert.equal(initialSpeed('?speed=fast'), 'fast');
  assert.equal(initialSpeed('?speed=unknown'), 'fast');
});

test('the chip converts wall time to recorded milliseconds', () => {
  assert.equal(recordedElapsedMs(1250, 1), 1250);
  assert.equal(recordedElapsedMs(1250, 0.0625), 20000);
});

const lines = (await readFile(new URL('../fixtures/boundary/events.jsonl', import.meta.url), 'utf8')).trimEnd().split('\n');
const events = lines.map(line => JSON.parse(line));
const expected = lines.map(line => `data: ${line}\n\n`);

function fakeClock() {
  const observed = [];
  let now = 0;
  return { observed, now: () => now, wait: async ms => { now += ms; observed.push(now); } };
}

test('realtime replay preserves exact bytes, equal timestamps, and offsets', async () => {
  const clock = fakeClock();
  const frames = await Array.fromAsync(replay(events, 'realtime', undefined, clock));
  assert.deepEqual(frames, expected);
  assert.deepEqual(clock.observed, [...new Set(events.map(event => event.atMs).filter(Boolean))]);
});

test('fast replay compresses elapsed time and leaves event bytes unchanged', async () => {
  const clock = fakeClock();
  const frames = await Array.fromAsync(replay(events, 'fast', undefined, clock));
  assert.deepEqual(frames, expected);
  assert.ok(clock.now() > 0 && clock.now() < events.at(-1).atMs);
  assert.ok(clock.now() <= 5000);
});

test('abort during a pause suppresses any later frame', async () => {
  const abort = new AbortController();
  const start = { ...events[0], atMs: 0 };
  const later = { ...events[1], atMs: 10 };
  const clock = { now: () => 0, wait: async () => abort.abort(new Error('canceled')) };
  const frames = replay([start, later], 'realtime', abort.signal, clock);
  assert.equal((await frames.next()).done, false);
  await assert.rejects(frames.next(), /canceled/);
});
