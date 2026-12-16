import { execFile } from 'node:child_process';
import { readFile, readdir, realpath } from 'node:fs/promises';
import { totalmem } from 'node:os';
import { promisify } from 'node:util';
import type { Device, Hardware } from './contracts.js';

const runFile = promisify(execFile);
type Run = (file: string, args: string[], options: { timeout: number; windowsHide: boolean }) => Promise<{ stdout: string }>;
const MIB = 2 ** 20;
const powershellProbe = String.raw`
$ErrorActionPreference = 'Stop'
$names = @(try { Get-CimInstance Win32_VideoController | ForEach-Object Name } catch {})
if (!$names.Count) {
  $names = @(Get-ItemProperty 'HKLM:\SYSTEM\CurrentControlSet\Control\Video\*\0000' -Name DriverDesc -ErrorAction SilentlyContinue | ForEach-Object DriverDesc)
}
$ram = try { (Get-CimInstance Win32_ComputerSystem).TotalPhysicalMemory } catch { $null }
@{ names = $names; ram = $ram } | ConvertTo-Json -Compress
`;

function nvidiaDevices(csv: string): Device[] {
  const devices = new Map<number, Device>();
  for (const row of csv.trim().split(/\r?\n/)) {
    const match = /^(\d+),\s*(.+),\s*(\d+),\s*(\d+)$/.exec(row.trim());
    if (!match) continue;
    const [, index, name, capacity, free] = match;
    const capacityBytes = Number(capacity) * MIB;
    const freeBytes = Number(free) * MIB;
    if (capacityBytes > 0 && Number.isSafeInteger(capacityBytes) && freeBytes <= capacityBytes) {
      devices.set(Number(index), { name: name.trim(), capacityBytes, freeBytes });
    }
  }
  return [...devices.values()];
}

async function linuxHardware(root: string, signal: AbortSignal): Promise<{ devices: Device[]; ram?: number }> {
  const paths = await readdir(`${root}/sys/class/drm`).catch(() => []);
  const adapters = new Map<string, Device>();
  const read = (path: string) => readFile(path, { encoding: 'utf8', signal }).catch(() => '');
  await Promise.all(paths.filter(name => /^card\d+$/.test(name)).map(async card => {
    const path = `${root}/sys/class/drm/${card}/device`;
    const identity = await realpath(path).catch(() => path);
    const [vram, vendor, device] = await Promise.all([
      read(`${path}/mem_info_vram_total`), read(`${path}/vendor`), read(`${path}/device`),
    ]);
    const bytes = Number(vram.trim());
    adapters.set(identity, {
      name: vendor && device ? `PCI ${vendor.trim()}:${device.trim()}` : card,
      capacityBytes: Number.isSafeInteger(bytes) && bytes > 0 ? bytes : null,
    });
  }));
  const meminfo = await read(`${root}/proc/meminfo`);
  const ram = /^MemTotal:\s+(\d+)\s+kB/m.exec(meminfo);
  return { devices: [...adapters.values()], ram: ram ? Number(ram[1]) * 1024 : undefined };
}

export async function probeHardware({
  platform = process.platform, run = runFile as Run, linuxRoot = '', timeoutMs = 2000,
} = {}): Promise<Hardware> {
  const deadline = performance.now() + timeoutMs;
  const hardware: Hardware = {
    id: 'this-machine', name: 'This Machine', label: 'Measured (local probe)', devices: [], hostRamBytes: totalmem(),
  };
  let timer: ReturnType<typeof setTimeout> | undefined;
  const abort = new AbortController();
  const remaining = () => Math.max(1, Math.floor(deadline - performance.now()));
  const discover = async () => {
    const nvidia = await run('nvidia-smi', [
      '--query-gpu=index,name,memory.total,memory.free', '--format=csv,noheader,nounits',
    ], { timeout: Math.min(600, Math.max(1, Math.floor(timeoutMs / 3))), windowsHide: true }).catch(() => null);
    const devices = nvidia ? nvidiaDevices(nvidia.stdout) : [];
    if (devices.length || abort.signal.aborted) return { devices };
    if (platform === 'linux') return linuxHardware(linuxRoot, abort.signal);
    if (platform !== 'win32') return { devices };

    const response = await run('pwsh.exe', ['-NoLogo', '-NoProfile', '-NonInteractive', '-Command', powershellProbe],
      { timeout: remaining(), windowsHide: true }).catch(() => null);
    try {
      const data = JSON.parse(response?.stdout ?? '{}');
      const names = Array.isArray(data.names) ? data.names.filter((name: unknown): name is string =>
        typeof name === 'string' && name.trim().length > 0).map((name: string) => name.trim()) : [];
      return {
        devices: [...new Set<string>(names)].map(name => ({ name, capacityBytes: null })),
        ram: Number.isSafeInteger(data.ram) && data.ram > 0 ? data.ram as number : undefined,
      };
    } catch {
      return { devices };
    }
  };
  try {
    const result = await Promise.race([discover(), new Promise<null>(resolve => {
      timer = setTimeout(() => { abort.abort(); resolve(null); }, timeoutMs);
    })]);
    if (result) {
      hardware.devices = result.devices;
      if ('ram' in result && result.ram) hardware.hostRamBytes = result.ram;
    }
    return hardware;
  } finally {
    clearTimeout(timer);
  }
}
