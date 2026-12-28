export type Label = 'Measured (local probe)' | 'Preset' | 'Replay fixture';
export type Device = { name: string; capacityBytes: number | null; freeBytes?: number; unified?: boolean };
export type Hardware = { id: string; name: string; label: Label; devices: Device[]; hostRamBytes?: number };

export type KvConfig = { num_hidden_layers: number; num_key_value_heads: number; head_dim: number };
export type Pin = { repo: string; revision: string; file: string; sha256: string; fileBytes?: number };
export type Inventory =
  | {
    status: 'pinned'; source: Pin; headerSha256: string; sharedBytes: number; layerBytes: number[];
    tensorTypes?: Record<string, { tensors: number; parameters: number }>;
    additionalShards?: (Pin & { headerSha256: string })[];
  }
  | { status: 'unavailable'; reason: string; source?: Pin };
export type Model = {
  id: string; name: string; architecture: 'Dense' | 'MoE'; ollama: string;
  totalParams: number | null; activeParams: number | null; config: KvConfig; configSource: Pin;
  quants: Record<string, Inventory>;
};

export type Task = { id: 'boundary' | 'ordering'; name: string; prompt: string };
export type Grade = { passed: boolean; message: string };
export type Residency = 'held' | 'partial' | 'unavailable' | 'none';
export type Metrics = { ttftMs: number; tokensPerSecond: number | null; evalCount: number; residency: Residency };
export type Speed = 'realtime' | 'fast';
export function initialSpeed(search: string): Speed {
  return new URLSearchParams(search).get('speed') === 'realtime' ? 'realtime' : 'fast';
}

export function recordedElapsedMs(wallMs: number, scale: number): number {
  return wallMs / scale;
}

export type RaceRequest = { taskId: Task['id']; laneIds: string[]; speed?: Speed };
type Payloads = {
  start: { model: string };
  text: { text: string };
  metrics: Metrics;
  grade: Grade;
  end: Record<string, never>;
  error: { message: string };
};
export type RaceEvent = { [K in keyof Payloads]: {
  laneId: string; seq: number; atMs: number; kind: K; data: Payloads[K];
} }[keyof Payloads];
export type Price = { id: string; name: string; asOf: string | null; inputUsdPerMillion: number | null; outputUsdPerMillion: number | null };
export type Recording = {
  hardware: Hardware; capturedAt: string;
  laneConditions?: Partial<Record<string, 'cold-start' | 'follow-up'>>;
};
export type Setup = {
  models: Model[]; hardware: Hardware[]; defaultHardwareId: string; tasks: Task[];
  prices: Price[]; recordings: Record<Task['id'], Recording>;
};
