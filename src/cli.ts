#!/usr/bin/env node
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { readFileSync } from 'node:fs';
import { createDemoServer } from './server.js';

const host = '127.0.0.1';
const port = 4310;
const url = `http://${host}:${port}`;
const args = process.argv.slice(2);

async function main() {
  if (args.includes('--version')) {
    const pkg = JSON.parse(readFileSync(new URL('../../package.json', import.meta.url), 'utf8'));
    console.log(pkg.version);
    return;
  }
  if (args.includes('--help')) {
    console.log('Usage: inference-lab --demo [--no-open]');
    return;
  }
  if (args.some(arg => arg !== '--demo' && arg !== '--no-open')) {
    throw new Error('Usage: inference-lab --demo [--no-open]');
  }
  const server = await createDemoServer();
  const ready = once(server, 'listening');
  server.listen(port, host);
  await ready;
  console.log(`Inference Lab demo listening at ${url}`);
  if (!args.includes('--no-open')) {
    const launcher = process.platform === 'win32' ? 'explorer.exe' : process.platform === 'darwin' ? 'open' : 'xdg-open';
    const child = spawn(launcher, [url], { windowsHide: true, stdio: 'ignore' });
    child.once('error', () => console.log(`Open ${url} in your browser.`));
    child.unref();
  }
}

main().catch(error => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
