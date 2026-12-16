import type { RaceEvent } from './contracts.js';
import { anthropic } from './providers/anthropic.js';
import { gemini } from './providers/gemini.js';
import { openai } from './providers/openai.js';

type Update = { text?: unknown; outputTokens?: unknown; done?: boolean; error?: boolean };
export type ProviderAdapter = {
  endpoint: string;
  keyEnv: 'OPENAI_API_KEY' | 'ANTHROPIC_API_KEY' | 'GEMINI_API_KEY';
  request(key: string, model: string, prompt: string): { path?: string; headers: Record<string, string>; body: object };
  read(data: string, event: string): Update;
};
const providers = { openai, anthropic, gemini };
export type Provider = keyof typeof providers;
type Lane = { laneId: string; model: string; prompt?: string };
type Payload = { [K in RaceEvent['kind']]: Pick<Extract<RaceEvent, { kind: K }>, 'kind' | 'data'> }[RaceEvent['kind']];
const unavailable = 'Not configured in local env';
const liveEnabled = false;
const maxBody = 1024 * 1024;

export function providerUrl(provider: Provider, input: string): URL {
  try {
    const url = new URL(input);
    if (url.protocol === 'https:' && url.origin === new URL(providers[provider].endpoint).origin &&
      !url.username && !url.password && !url.hash) return url;
  } catch {
    // URL parsing errors can include the original input.
  }
  throw new Error('Provider URL is outside the allowed HTTPS origin.');
}

async function* frames(body: ReadableStream<Uint8Array>) {
  const reader = body.getReader();
  const decoder = new TextDecoder('utf-8', { fatal: true });
  let buffer = '';
  let received = 0;
  let event = '';
  let data: string[] = [];
  try {
    while (true) {
      const chunk = await reader.read();
      if (chunk.done) {
        buffer += decoder.decode();
      } else {
        received += chunk.value.byteLength;
        if (received > maxBody) throw new Error('Provider stream exceeded limit.');
        buffer += decoder.decode(chunk.value, { stream: true });
      }
      let start = 0;
      for (const match of buffer.matchAll(/\r\n|\r|\n/g)) {
        const end = match.index + match[0].length;
        if (!chunk.done && end === buffer.length && match[0] === '\r') break;
        const line = buffer.slice(start, match.index);
        start = end;
        if (!line) {
          if (data.length) yield { event, data: data.join('\n') };
          event = '';
          data = [];
        } else if (line.startsWith('data:')) {
          data.push(line.slice(5).replace(/^ /, ''));
        } else if (line.startsWith('event:')) {
          event = line.slice(6).replace(/^ /, '');
        }
      }
      buffer = buffer.slice(start);
      if (chunk.done) {
        if (buffer || data.length) throw new Error('Incomplete provider frame.');
        return;
      }
    }
  } finally {
    await reader.cancel().catch(() => {});
    reader.releaseLock();
  }
}

export async function readProviderEvents(
  provider: Provider, response: Response, lane: Lane, now = () => performance.now(), start = now(),
): Promise<RaceEvent[]> {
  const { laneId, model, prompt } = lane;
  const key = process.env[providers[provider].keyEnv];
  const isSensitive = (text: string) => Boolean((key && text.includes(key)) || (prompt && text.includes(prompt)));
  const safeLane = isSensitive(laneId) ? provider : laneId;
  const events: RaceEvent[] = [];
  const offset = () => Math.max(0, Math.round(now() - start), events.at(-1)?.atMs ?? 0);
  const send = (event: Payload, atMs = offset()) => events.push({ laneId: safeLane, seq: events.length, atMs, ...event });
  const fail = (message: string) => {
    events.splice(1);
    send({ kind: 'error', data: { message } });
    return events;
  };
  send({ kind: 'start', data: { model: isSensitive(model) ? provider : model } }, 0);

  try {
    if (response.url) providerUrl(provider, response.url);
    if (response.redirected || (response.status >= 300 && response.status < 400)) {
      return fail('Provider redirect was rejected.');
    }
    if (!response.ok) return fail(`Provider returned HTTP ${response.status}.`);
    if (!response.body || !/^text\/event-stream(?:\s*;|$)/i.test(response.headers.get('content-type') ?? '')) {
      return fail('Provider did not return an SSE stream.');
    }
    let ttftMs: number | undefined;
    let evalCount: number | undefined;
    let done = false;
    let output = '';
    for await (const frame of frames(response.body)) {
      const update = providers[provider].read(frame.data, frame.event);
      if (update.error) return fail('Provider reported a stream error.');
      if (typeof update.text === 'string' && update.text) {
        const atMs = offset();
        ttftMs ??= atMs;
        output += update.text;
        send({ kind: 'text', data: { text: update.text } }, atMs);
      }
      if (typeof update.outputTokens === 'number' && Number.isSafeInteger(update.outputTokens) && update.outputTokens >= 0) {
        evalCount = update.outputTokens;
      }
      done ||= update.done === true;
    }
    if (!done || ttftMs === undefined) return fail('Provider stream ended without text and a terminal frame.');
    if (isSensitive(output)) return fail('Provider response repeated request data.');
    if (evalCount !== undefined) {
      send({ kind: 'metrics', data: { ttftMs, evalCount, tokensPerSecond: null, residency: 'unavailable' } });
    }
    send({ kind: 'end', data: {} });
    return events;
  } catch {
    return fail('Provider returned a malformed or disallowed stream.');
  } finally {
    await response.body?.cancel().catch(() => {});
  }
}

export async function runLive(
  provider: Provider, lane: Lane & { prompt: string },
): Promise<{ status: typeof unavailable } | { events: RaceEvent[] }> {
  const adapter = providers[provider];
  const key = process.env[adapter.keyEnv];
  if (!liveEnabled || !key) return { status: unavailable };

  const start = performance.now();
  try {
    const { path, headers, body } = adapter.request(key, lane.model, lane.prompt);
    const url = providerUrl(provider, new URL(path ?? adapter.endpoint, adapter.endpoint).href);
    const response = await fetch(url, {
      method: 'POST', redirect: 'error', signal: AbortSignal.timeout(60_000),
      headers: { ...headers, 'Content-Type': 'application/json', Accept: 'text/event-stream' },
      body: JSON.stringify(body),
    });
    return { events: await readProviderEvents(provider, response, lane, undefined, start) };
  } catch {
    return { events: [{ laneId: provider, seq: 0, atMs: 0, kind: 'error', data: { message: 'Provider request failed.' } }] };
  }
}
