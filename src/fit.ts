import type { Device, Hardware, KvConfig, Model } from './contracts.js';

export const GIB = 2 ** 30;
const BLOCKS = {
  Q4_K: [256, 144],
  Q5_K: [256, 176],
  Q6_K: [256, 210],
  Q8_0: [32, 34],
  FP16: [1, 2],
  FP32: [1, 4],
  BF16: [1, 2],
} as const;

export function tensorBytes(format: keyof typeof BLOCKS, values: number): number {
  const [blockValues, blockBytes] = BLOCKS[format];
  if (!Number.isSafeInteger(values) || values < 0 || values % blockValues) {
    throw new RangeError(`Invalid ${format} tensor value count: ${values}`);
  }
  return values / blockValues * blockBytes;
}

export function kvBytes(config: KvConfig, context: number, bytesPerKv = 2): number {
  return 2 * config.num_hidden_layers * config.num_key_value_heads * config.head_dim * context * bytesPerKv;
}

type DeviceFit = {
  device: Device; layerCount: number; weightsBytes: number | null; kvBytes: number;
  workspaceBytes: number; headroomBytes: number | null;
};

export function estimateFit(model: Model, hardware: Hardware, context: number, quant = 'Q4_K_M'): {
  devices: DeviceFit[]; fit: boolean | null; totalHeadroomBytes: number | null; reason?: string;
} {
  const inventory = model.quants[quant];
  const pinned = inventory?.status === 'pinned' ? inventory : undefined;
  const layers = model.config.num_hidden_layers;
  const count = hardware.devices.length;
  const kvPerLayer = kvBytes({ ...model.config, num_hidden_layers: 1 }, context);
  let nextLayer = 0;
  const devices = hardware.devices.map((device, index) => {
    const layerCount = Math.floor(layers / count) + Number(index < layers % count);
    const weightsBytes = pinned
      ? pinned.layerBytes.slice(nextLayer, nextLayer + layerCount)
        .reduce((sum, bytes) => sum + bytes, index === 0 ? pinned.sharedBytes : 0)
      : null;
    nextLayer += layerCount;
    const kvBytes = kvPerLayer * layerCount;
    const workspaceBytes = (device.unified ? 17 : 1) * GIB;
    const headroomBytes = weightsBytes === null || device.capacityBytes === null
      ? null : device.capacityBytes - weightsBytes - kvBytes - workspaceBytes;
    return { device, layerCount, weightsBytes, kvBytes, workspaceBytes, headroomBytes };
  });
  const overflow = devices.some(({ headroomBytes }) => headroomBytes !== null && headroomBytes < 0);
  const totalHeadroomBytes = devices.reduce<number | null>((sum, { headroomBytes }) =>
    sum === null || headroomBytes === null ? null : sum + headroomBytes, devices.length ? 0 : null);
  return {
    devices,
    fit: overflow ? false : totalHeadroomBytes === null ? null : true,
    totalHeadroomBytes,
    reason: inventory?.status === 'unavailable' ? inventory.reason : !inventory ? 'Quant inventory unavailable.' : undefined,
  };
}
