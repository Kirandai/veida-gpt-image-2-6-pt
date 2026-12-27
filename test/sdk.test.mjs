import test from 'node:test';
import assert from 'node:assert/strict';
import { buildMcpPayload, getPreset, resolveDimensions, SUPPORTED_RATIOS } from '../src/index.mjs';

test('resolveDimensions returns exact pixel targets for 1K, 2K, and 4K', () => {
  assert.deepEqual(resolveDimensions('16:9', '4K'), { ratio: '16:9', size: '4K', width: 3840, height: 2160 });
  assert.deepEqual(resolveDimensions('4:5', '2K'), { ratio: '4:5', size: '2K', width: 1792, height: 2240 });
  assert.equal(Object.keys(SUPPORTED_RATIOS).length, 5);
});

test('resolveDimensions rejects unknown ratio or resolution', () => {
  assert.throws(() => resolveDimensions('21:9', '2K'), /Unsupported aspect ratio/);
  assert.throws(() => resolveDimensions('1:1', '8K'), /Unsupported size/);
});

test('buildMcpPayload creates valid Streamable HTTP MCP JSON-RPC for image and GIF', () => {
  const imgReq = buildMcpPayload({ prompt: 'Letreiro neon 4K', ratio: '16:9', size: '4K', format: 'image' });
  assert.equal(imgReq.jsonrpc, '2.0');
  assert.equal(imgReq.method, 'tools/call');
  assert.equal(imgReq.params.arguments.model, 'gpt-image-2-6');
  assert.equal(imgReq.params.arguments.output_format, 'png');

  const gifReq = buildMcpPayload({ prompt: 'Xícara de café em loop', ratio: '1:1', size: '1K', format: 'gif', id: 7 });
  assert.equal(gifReq.id, 7);
  assert.equal(gifReq.params.arguments.output_format, 'gif');
});

test('getPreset loads Portuguese presets with resolved pixel dimensions', () => {
  const p = getPreset('poster');
  assert.equal(p.size, '4K');
  assert.equal(p.dimensions.width, 3072);
  assert.equal(p.dimensions.height, 3840);
});
