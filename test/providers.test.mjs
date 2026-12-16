import assert from 'node:assert/strict';
import test from 'node:test';
import { readProviderEvents } from '../dist/server/live.js';

const frame = (data, event) => `${event ? `event: ${event}\r\n` : ''}data: ${JSON.stringify(data)}\r\n\r\n`;
const samples = {
  openai: {
    text: text => frame({ choices: [{ delta: { content: text } }] }),
    finish: count => frame({ choices: [], usage: { completion_tokens: count } }) + 'data: [DONE]\r\n\r\n',
    error: message => frame({ error: { message } }),
  },
  anthropic: {
    text: text => frame({ type: 'content_block_delta', delta: { type: 'text_delta', text } }, 'content_block_delta'),
    finish: count => frame({ type: 'message_delta', usage: { output_tokens: count } }, 'message_delta') +
      frame({ type: 'message_stop' }, 'message_stop'),
    error: message => frame({ type: 'error', error: { message } }, 'error'),
  },
  gemini: {
    text: text => frame({ candidates: [{ content: { parts: [{ thought: true, text: 'hidden' }, { text }] } }] }),
    finish: count => frame({ candidates: [{ finishReason: 'STOP' }] }) + frame({ usageMetadata: { candidatesTokenCount: count } }),
    error: message => frame({ error: { message } }),
  },
};

function sse(text) {
  const bytes = new TextEncoder().encode(text);
  return new Response(new ReadableStream({
    start(controller) {
      for (const byte of bytes) controller.enqueue(Uint8Array.of(byte));
      controller.close();
    },
  }), { headers: { 'content-type': 'text/event-stream; charset=utf-8' } });
}

for (const [provider, stream] of Object.entries(samples)) {
  const lane = { laneId: provider, model: 'test-model' };
  test(`${provider} parses fragmented SSE text and provider token usage`, async () => {
    const count = 11;
    let time = 0;
    const events = await readProviderEvents(provider,
      sse(': ping\r\n\r\n' + stream.text('café') + stream.text(' ok') + stream.finish(count)),
      lane, () => time++ * 10, 0);
    assert.deepEqual(events.map(event => event.kind), ['start', 'text', 'text', 'metrics', 'end']);
    assert.deepEqual(events.map(event => event.seq), [0, 1, 2, 3, 4]);
    assert.ok(events.every(event => event.laneId === provider));
    assert.deepEqual(events.filter(event => event.kind === 'text').map(event => event.data.text), ['café', ' ok']);
    assert.deepEqual(events[3].data, {
      ttftMs: events[1].atMs, evalCount: count, tokensPerSecond: null, residency: 'unavailable',
    });
  });

  test(`${provider} rejects a malformed or incomplete SSE frame`, async () => {
    for (const content of ['data: {misspelled-json}\n\n', 'data: {', stream.text('unfinished')]) {
      const events = await readProviderEvents(provider, sse(content), lane);
      assert.deepEqual(events.map(event => event.kind), ['start', 'error']);
      assert.match(events.at(-1).data.message, /malformed|terminal/);
    }
  });

  test(`${provider} emits an HTTP error without exposing the upstream body`, async () => {
    const canary = 'CANARY_provider_HTTP_body_019f';
    const response = new Response(canary, { status: 502 });
    const events = await readProviderEvents(provider, response, lane);
    assert.deepEqual(events.map(event => event.kind), ['start', 'error']);
    assert.equal(events.at(-1).data.message, 'Provider returned HTTP 502.');
    assert.ok(!JSON.stringify(events).includes(canary));
    assert.equal(response.bodyUsed, true);
  });

  test(`${provider} keeps canary keys and prompts out of serialized receipts`, async t => {
    const keyEnv = `${provider.toUpperCase()}_API_KEY`;
    const original = process.env[keyEnv];
    t.after(() => {
      if (original === undefined) delete process.env[keyEnv];
      else process.env[keyEnv] = original;
    });
    const key = 'CANARY_key_52d149e9';
    const prompt = 'CANARY_prompt_d2586c1a';
    process.env[keyEnv] = key;
    for (const data of [
      stream.error(`${key} ${prompt}`),
      stream.text(key.slice(0, 8)) + stream.text(key.slice(8)) + stream.finish(17),
      stream.text(prompt) + stream.finish(11),
      `data: {${key} ${prompt}}\n\n`,
    ]) {
      const events = await readProviderEvents(provider, sse(data), { ...lane, prompt });
      assert.deepEqual(events.map(event => event.kind), ['start', 'error']);
      const receipt = events.map(event => JSON.stringify(event)).join('\n');
      assert.ok(!receipt.includes(key));
      assert.ok(!receipt.includes(prompt));
    }
  });
}
