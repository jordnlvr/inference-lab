# Inference Lab

Estimate model memory before loading weights and replay two recorded inference races on the same tasks. The memory cockpit separates weights, KV cache, and workspace and shows whether each device has enough room. The race shows time to first text, decode speed, residency, and the score from a deterministic JSON grader.

## Run locally

From this checkout, use Node.js 22 or newer.

```sh
npm ci
npm run build
node dist/server/cli.js --demo
```

Use `node dist/server/cli.js --demo --no-open` to start without opening a browser, then visit `http://127.0.0.1:4310`. The demo uses local fixtures, requires zero API keys, and runs offline after the build. The page is an EVO OS app surface (Graphite, Electric) with Geist and Instrument Serif vendored for that offline run.

From any machine with Node.js 22 or newer:

```sh
npx --yes @jordnlvr/inference-lab@0.1.1 --demo
```

## Recorded results

These Ollama captures ran on a Radeon 8060S. Time to first text includes model loading on a cold start.

| Model | Boundary | Ordering |
| --- | --- | --- |
| `qwen3:30b-a3b-instruct-2507-q4_K_M` | 63,708 ms · Cold start | 60,694 ms · Cold start |
| `gemma3:27b` | 23,833 ms · Cold start | 452 ms · Follow-up |

Qwen residency was `none` after both runs. Gemma received **Fail** on Ordering because its output was invalid JSON.

## Checks

Run `npm test` after building. Run `npm run smoke:pack` to install the tarball offline and verify both races through the installed CLI. On Windows, `pwsh -File scripts/install-git-hooks.ps1` enables the local pre-push build and test hook.
