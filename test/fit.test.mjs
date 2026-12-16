import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { estimateFit, GIB, kvBytes, tensorBytes } from '../dist/server/fit.js';

const read = async file => JSON.parse(await readFile(new URL(`../fixtures/${file}`, import.meta.url)));
const [models, presets] = await Promise.all([read('models.json'), read('presets.json')]);
const moe = models.find(model => model.id === 'moe');
const dense = models.find(model => model.id === 'dense');
const dual = presets.find(hardware => hardware.id === 'dual-4090');

test('mixed quantization uses each tensor’s encoded block size', () => {
  const mixed = [['Q4_K', 256], ['Q6_K', 256], ['Q8_0', 32], ['FP16', 10]];
  assert.equal(mixed.reduce((sum, [format, values]) => sum + tensorBytes(format, values), 0), 408);
  assert.equal(tensorBytes('Q5_K', 512), 352);
  assert.throws(() => tensorBytes('Q4_K', 255), RangeError);
});

test('additional pinned GGUF quants preserve mixed types and whole-model weight totals', () => {
  for (const model of models) {
    for (const quant of ['Q6_K', 'Q8_0', 'FP16']) {
      const inventory = model.quants[quant];
      assert.equal(inventory.status, 'pinned', inventory.reason);
      const types = Object.entries(inventory.tensorTypes);
      assert.ok(types.length > 1);
      assert.ok(inventory.tensorTypes[quant].tensors > 0);
      assert.equal(types.reduce((sum, [, { parameters }]) => sum + parameters, 0), model.totalParams);
      const expected = types.reduce((sum, [type, { parameters }]) => sum + tensorBytes(type, parameters), 0);
      assert.equal(inventory.layerBytes.length, model.config.num_hidden_layers);
      const fit = estimateFit(model, dual, 4096, quant);
      assert.equal(fit.devices.reduce((sum, device) => sum + device.weightsBytes, 0), expected);
      for (const pin of [{ ...inventory.source, headerSha256: inventory.headerSha256 }, ...(inventory.additionalShards ?? [])]) {
        assert.match(pin.revision, /^[a-f0-9]{40}$/);
        assert.match(pin.sha256, /^[a-f0-9]{64}$/);
        assert.match(pin.headerSha256, /^[a-f0-9]{64}$/);
      }
    }
  }
});

test('generic FP16 KV oracles use binary context and memory units', () => {
  const config = { num_hidden_layers: 32, num_key_value_heads: 8, head_dim: 128 };
  assert.equal(kvBytes(config, 4096), 512 * 2 ** 20);
  assert.equal(kvBytes(config, 131072), 16 * GIB);
});

test('pinned Qwen3 config gives 384 MiB at 4K and 12 GiB at 128K', () => {
  assert.equal(moe.configSource.revision, '0d7cf23991f47feeb3a57ecb4c9cee8ea4a17bfe');
  assert.deepEqual(moe.config, { num_hidden_layers: 48, num_key_value_heads: 4, head_dim: 128 });
  assert.equal(kvBytes(moe.config, 4096), 384 * 2 ** 20);
  assert.equal(kvBytes(moe.config, 131072), 12 * GIB);
});

test('active expert count changes neither resident weights nor KV bytes', () => {
  assert.equal(moe.quants.Q4_K_M.status, 'pinned', moe.quants.Q4_K_M.reason);
  assert.equal(dense.quants.Q4_K_M.status, 'pinned', dense.quants.Q4_K_M.reason);
  const baseline = estimateFit(moe, dual, 32 * 1024);
  const changed = estimateFit({ ...moe, activeParams: 1 }, dual, 32 * 1024);
  assert.deepEqual(changed, baseline);
  assert.equal(baseline.devices.reduce((sum, device) => sum + device.kvBytes, 0), kvBytes(moe.config, 32 * 1024));
  const inventory = moe.quants.Q4_K_M;
  assert.equal(baseline.devices[0].weightsBytes, inventory.sharedBytes + inventory.layerBytes.slice(0, 24)
    .reduce((sum, bytes) => sum + bytes, 0));
});

test('contiguous whole-layer allocation can overflow one card with aggregate headroom', () => {
  const model = {
    ...dense, config: { num_hidden_layers: 3, num_key_value_heads: 1, head_dim: 1 },
    quants: { Q4_K_M: { status: 'pinned', sharedBytes: 4 * GIB, layerBytes: [10 * GIB, 10 * GIB, 2 * GIB] } },
  };
  const estimate = estimateFit(model, dual, 4096);
  assert.deepEqual(estimate.devices.map(device => device.layerCount), [2, 1]);
  assert.ok(estimate.devices.reduce((sum, device) => sum + device.headroomBytes, 0) > 0);
  assert.ok(estimate.devices[0].headroomBytes < 0);
  assert.equal(estimate.fit, false);
});

test('real Dense and MoE estimates cross over from 4K to 128K on Dual 4090', () => {
  const short = [dense, moe].map(model => estimateFit(model, dual, 4096));
  const long = [dense, moe].map(model => estimateFit(model, dual, 131072));
  assert.ok(short[0].totalHeadroomBytes > short[1].totalHeadroomBytes, 'Dense has more total headroom at 4K');
  assert.ok(long[0].totalHeadroomBytes < long[1].totalHeadroomBytes, 'MoE has more total headroom at 128K');
  for (const estimate of [...short, ...long]) {
    assert.equal(estimate.totalHeadroomBytes, estimate.devices.reduce((sum, device) => sum + device.headroomBytes, 0));
  }
  assert.deepEqual(short.map(result => result.fit), [true, true]);
  assert.deepEqual(long.map(result => result.fit), [false, true]);
});

test('unknown GPU memory and unprofiled quantization stay unknown', () => {
  const hardware = { ...dual, devices: [{ name: 'AMD', capacityBytes: null }], hostRamBytes: 128 * GIB };
  const result = estimateFit(dense, hardware, 4096);
  assert.equal(result.fit, null);
  assert.equal(result.devices[0].headroomBytes, null);
  assert.equal(result.devices[0].workspaceBytes, GIB);
  const unified = presets.find(hardware => hardware.id === 'm4-max');
  assert.equal(estimateFit(dense, unified, 4096).devices[0].workspaceBytes, 17 * GIB);
  const withoutFp16 = { ...dense, quants: { ...dense.quants, FP16: { status: 'unavailable', reason: 'Missing file.' } } };
  const unprofiled = estimateFit(withoutFp16, unified, 4096, 'FP16');
  assert.ok(unprofiled.reason);
  assert.equal(unprofiled.devices[0].weightsBytes, null);
  assert.equal(unprofiled.devices[0].headroomBytes, null);
});
