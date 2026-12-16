import assert from 'node:assert/strict';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { probeHardware } from '../dist/server/hardware.js';

test('nvidia probe keeps identical cards with distinct indices in MiB', async () => {
  const run = async (file, args, options) => {
    assert.equal(file, 'nvidia-smi');
    assert.equal(options.windowsHide, true);
    assert.ok(args.includes('--format=csv,noheader,nounits'));
    return { stdout: '0, RTX 4090, 24576, 20000\r\n1, RTX 4090, 24576, 22000\r\n1, RTX 4090, 24576, 21800' };
  };
  const probe = await probeHardware({ run });
  assert.equal(probe.label, 'Measured (local probe)');
  assert.deepEqual(probe.devices, [20000, 21800].map(free => ({
    name: 'RTX 4090', capacityBytes: 24576 * 2 ** 20, freeBytes: free * 2 ** 20,
  })));
});

test('Windows fallback keeps host RAM separate and deduplicates adapter names', async () => {
  const seen = [];
  const run = async (file, args, options) => {
    seen.push(file);
    assert.equal(options.windowsHide, true);
    if (file === 'nvidia-smi') throw Object.assign(new Error('not installed'), { code: 'ENOENT' });
    assert.ok(args.at(-1).includes('Win32_VideoController'));
    assert.ok(args.at(-1).includes('Win32_ComputerSystem'));
    return { stdout: JSON.stringify({ names: ['Radeon', 'Radeon'], ram: 128 * 2 ** 30 }) };
  };
  const probe = await probeHardware({ run, platform: 'win32' });
  assert.deepEqual(seen, ['nvidia-smi', 'pwsh.exe']);
  assert.equal(probe.hostRamBytes, 128 * 2 ** 30);
  assert.deepEqual(probe.devices, [{ name: 'Radeon', capacityBytes: null }]);
});

test('malformed GPU CSV falls back to Linux DRM and meminfo', async t => {
  const parent = fileURLToPath(new URL('../dist/', import.meta.url));
  const root = await mkdtemp(resolve(parent, 'hardware-test-'));
  assert.ok(resolve(root).startsWith(resolve(parent) + sep));
  t.after(() => rm(root, { recursive: true }));
  await mkdir(`${root}/sys/class/drm/card0/device`, { recursive: true });
  await mkdir(`${root}/proc`);
  await writeFile(`${root}/sys/class/drm/card0/device/mem_info_vram_total`, String(3 * 2 ** 30));
  await writeFile(`${root}/proc/meminfo`, 'MemTotal: 8388608 kB\n');
  const probe = await probeHardware({ platform: 'linux', linuxRoot: root, run: async () => ({ stdout: 'bad CSV' }) });
  assert.equal(probe.hostRamBytes, 8 * 2 ** 30);
  assert.deepEqual(probe.devices, [{ name: 'card0', capacityBytes: 3 * 2 ** 30 }]);
});

test('child timeout leaves time for the fallback and the overall probe has a deadline', async () => {
  const seen = [];
  const probe = await probeHardware({
    timeoutMs: 90, platform: 'win32',
    run: async (file, args, options) => {
      seen.push({ file, ...options });
      if (file === 'nvidia-smi') throw new Error('killed on timeout');
      return new Promise(() => {});
    },
  });
  assert.deepEqual(seen.map(call => call.file), ['nvidia-smi', 'pwsh.exe']);
  assert.equal(seen[0].timeout, 30);
  assert.ok(seen[1].timeout <= 90);
  assert.deepEqual(probe.devices, []);
});
