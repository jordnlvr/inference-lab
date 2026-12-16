import assert from 'node:assert/strict';
import { spawn, execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { access, mkdir, mkdtemp, readFile, realpath, rm } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const npm = process.env.npm_execpath;
assert.ok(npm, 'Start this check with npm run smoke:pack.');
const root = await realpath(fileURLToPath(new URL('../', import.meta.url)));
const work = await mkdtemp(join(root, '.smoke-pack-'));
const cache = join(work, 'npm-cache');
const env = { ...process.env };
for (const key of Object.keys(env)) {
  if (['OPENAI_API_KEY', 'ANTHROPIC_API_KEY', 'GEMINI_API_KEY'].includes(key.toUpperCase())) delete env[key];
}
const npmOffline = (cwd, ...args) => execFileSync(process.execPath,
  [npm, ...args, '--offline', '--ignore-scripts', '--cache', cache],
  { cwd, env, encoding: 'utf8', windowsHide: true, timeout: 60_000 });
const sha256 = content => createHash('sha256').update(content).digest('hex');
const fixtures = [
  'manifest.json', 'models.json', 'presets.json', 'prices.json', 'tasks.json',
  'boundary/hardware.json', 'boundary/events.jsonl', 'ordering/hardware.json', 'ordering/events.jsonl',
];
const files = new Set([
  'LICENSE', 'README.md', 'package.json', 'THIRD-PARTY-NOTICES.txt',
  'vendor/fonts/OFL-LICENSE.txt', 'vendor/fonts/InstrumentSerif-OFL.txt',
  'dist/web/index.html',
  ...['cli', 'contracts', 'fit', 'grade', 'hardware', 'live', 'replay', 'server'].map(name => `dist/server/${name}.js`),
  ...['ollama', 'openai', 'anthropic', 'gemini'].map(name => `dist/server/providers/${name}.js`),
  ...fixtures.map(file => `fixtures/${file}`),
]);
const secret = /(?:\bsk-(?:proj-|ant-api\d{2}-)?[A-Za-z0-9_-]{20,}|\bAIza[A-Za-z0-9_-]{30,}|-----BEGIN (?:[A-Z]+ )?PRIVATE KEY-----)/;
const base = 'http://127.0.0.1:4310';

function startDemo(entry, cwd) {
  const guard = `data:text/javascript,${encodeURIComponent("globalThis.fetch = () => { throw new Error('Outbound fetch blocked in pack smoke'); };")}`;
  const child = spawn(process.execPath, ['--import', guard, entry, '--demo', '--no-open'], {
    cwd, env, windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'],
  });
  const closed = new Promise(resolve => child.once('close', resolve));
  let timer;
  const ready = new Promise((resolve, reject) => {
    let stdout = '';
    let stderr = '';
    timer = setTimeout(() => reject(new Error('Installed CLI did not listen within 10 seconds.')), 10_000);
    child.stdout.setEncoding('utf8').on('data', chunk => {
      stdout += chunk;
      if (stdout.split(/\r?\n/).includes(`Inference Lab demo listening at ${base}`)) resolve();
    });
    child.stderr.setEncoding('utf8').on('data', chunk => { stderr += chunk; });
    child.once('error', reject);
    closed.then(code => reject(new Error(`Installed CLI exited (${code}): ${stderr.trim()}`)));
  }).finally(() => clearTimeout(timer));
  return { child, ready, closed };
}

async function get(path, options = {}) {
  const response = await fetch(new URL(path, base), {
    ...options, redirect: 'error', signal: AbortSignal.timeout(12_000),
  });
  assert.equal(response.status, 200, `${path} returned HTTP ${response.status}`);
  return { contentType: response.headers.get('content-type'), body: await response.text() };
}

let demo;
try {
  const receipt = JSON.parse(npmOffline(root, 'pack', '--json', '--pack-destination', work));
  const packages = Array.isArray(receipt) ? receipt : Object.values(receipt);
  assert.equal(packages.length, 1, 'Expected exactly one npm pack receipt.');
  const [pack] = packages;
  assert.match(pack.filename, /^jordnlvr-inference-lab-[\w.-]+\.tgz$/);
  const packed = new Set(pack.files.map(({ path }) => path));
  for (const path of files) assert.ok(packed.has(path), `Missing package file: ${path}`);
  for (const path of packed) {
    assert.ok(files.has(path) || /^dist\/web\/assets\/[\w.-]+\.(js|css|woff2)$/.test(path), `Unexpected package file: ${path}`);
  }
  const install = join(work, 'install');
  await mkdir(install);
  npmOffline(install, 'install', '--prefix', install, '--no-audit', '--no-fund', join(work, pack.filename));
  const installed = join(install, 'node_modules', '@jordnlvr', 'inference-lab');
  for (const path of packed) {
    assert.ok(!secret.test(await readFile(join(installed, path), 'utf8')), `Credential pattern in package file: ${path}`);
  }
  const manifest = JSON.parse(await readFile(join(installed, 'fixtures', 'manifest.json'), 'utf8'));
  for (const file of fixtures.filter(file => file !== 'manifest.json')) {
    const bytes = await readFile(join(installed, 'fixtures', file));
    assert.equal(sha256(bytes), manifest.files[file].sha256, `Fixture hash drift: ${file}`);
  }

  const pkg = JSON.parse(await readFile(join(installed, 'package.json'), 'utf8'));
  assert.deepEqual(pkg.dependencies ?? {}, {});
  assert.equal(pkg.bin['inference-lab'], 'dist/server/cli.js');
  await access(join(install, 'node_modules', '.bin', process.platform === 'win32' ? 'inference-lab.cmd' : 'inference-lab'));
  demo = startDemo(join(installed, pkg.bin['inference-lab']), install);
  await demo.ready;
  const page = await get('/');
  assert.match(page.body, /<title>Inference Lab<\/title>/);
  const assets = [...page.body.matchAll(/(?:href|src)="(\/assets\/[\w.-]+\.(js|css))"/g)];
  assert.deepEqual(new Set(assets.map(match => match[2])), new Set(['js', 'css']));
  for (const [, path, extension] of assets) {
    assert.ok(packed.has(`dist/web${path}`));
    const asset = await get(path);
    assert.match(asset.contentType, extension === 'css' ? /text\/css/ : /javascript/);
    assert.ok(asset.body.length > 0);
  }
  const setup = JSON.parse((await get('/api/setup')).body);
  assert.deepEqual(setup.tasks.map(task => task.id).sort(), ['boundary', 'ordering']);
  const laneIds = setup.models.map(model => model.id);
  assert.deepEqual([...laneIds].sort(), ['dense', 'moe']);
  for (const taskId of ['boundary', 'ordering']) {
    const result = await get('/api/race', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ taskId, laneIds, speed: 'fast' }),
    });
    assert.match(result.contentType, /^text\/event-stream/);
    const recording = (await readFile(join(installed, 'fixtures', taskId, 'events.jsonl'), 'utf8')).trimEnd().split('\n');
    const observed = result.body.trimEnd().split('\n\n').map(frame => {
      assert.ok(frame.startsWith('data: '));
      return frame.slice(6);
    });
    const gradeHashes = lines => lines.filter(line => JSON.parse(line).kind === 'grade').map(sha256);
    assert.equal(gradeHashes(recording).length, laneIds.length);
    assert.deepEqual(gradeHashes(observed), gradeHashes(recording));
    assert.deepEqual(observed, recording);
    for (const laneId of laneIds) {
      const lane = observed.map(JSON.parse).filter(event => event.laneId === laneId);
      assert.deepEqual(lane.slice(-2).map(event => event.kind), ['grade', 'end']);
      if (taskId === 'ordering' && laneId === 'dense') assert.equal(lane.at(-2).data.passed, false);
    }
    console.log(`${taskId}: verified ${laneIds.length} terminal grades and ${observed.length} replay events`);
  }
  console.log(`Offline package smoke passed on ${process.platform} (${packed.size} files).`);
} finally {
  if (demo) {
    if (demo.child.exitCode === null && demo.child.signalCode === null) demo.child.kill();
    await demo.closed;
  }
  assert.equal(dirname(await realpath(work)), root);
  await rm(work, { recursive: true });
}
