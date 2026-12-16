import { setTimeout as delay } from 'node:timers/promises';
import type { RaceEvent, Speed } from './contracts.js';

export function encodeEvent(event: RaceEvent): string {
  return `data: ${JSON.stringify(event)}\n\n`;
}

export type ReplayClock = { now(): number; wait(ms: number, signal?: AbortSignal): Promise<void> };
const systemClock: ReplayClock = {
  now: () => performance.now(),
  wait: (ms, signal) => delay(ms, undefined, { signal }),
};

export async function* replay(
  events: RaceEvent[], speed: Speed = 'realtime', signal?: AbortSignal, clock = systemClock,
): AsyncGenerator<string> {
  const start = clock.now();
  const duration = events.at(-1)?.atMs ?? 0;
  const scale = speed === 'fast' ? Math.min(0.1, 5000 / Math.max(1, duration)) : 1;
  for (const event of events) {
    signal?.throwIfAborted();
    const wait = start + event.atMs * scale - clock.now();
    if (wait > 0) await clock.wait(wait, signal);
    signal?.throwIfAborted();
    yield encodeEvent(event);
  }
}
