#!/usr/bin/env node
import { buildMcpPayload, getPreset, MCP_ENDPOINT, PT_PRESETS } from '../src/index.mjs';

const args = process.argv.slice(2);
if (args.includes('--list')) {
  for (const [k, v] of Object.entries(PT_PRESETS)) {
    console.log(`${k.padEnd(10)} ${v.format.padEnd(6)} ${v.size.padEnd(4)} ${v.ratio.padEnd(5)} ${v.title}`);
  }
  process.exit(0);
}

const getArg = (flag, fallback) => {
  const i = args.indexOf(flag);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};

const presetKey = getArg('--preset', null);
let opts;
if (presetKey) {
  const p = getPreset(presetKey);
  opts = { prompt: p.prompt, ratio: p.ratio, size: p.size, format: p.format };
} else {
  opts = {
    prompt: getArg('--prompt', PT_PRESETS.neon.prompt),
    ratio: getArg('--ratio', '16:9'),
    size: getArg('--size', '2K'),
    format: getArg('--format', 'image'),
  };
}

const payload = buildMcpPayload(opts);
console.log(JSON.stringify({ endpoint: MCP_ENDPOINT, request: payload }, null, 2));
