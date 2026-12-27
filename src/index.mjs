/**
 * Zero-dependency helper SDK for GPT Image 2.6 (1K/2K/4K & looping GIF)
 * and Veida AI Streamable HTTP MCP (https://veida.ai/api/mcp).
 */

export const MCP_ENDPOINT = 'https://veida.ai/api/mcp';
export const OPENAPI_URL = 'https://veida.ai/api/v1/openapi.json';
export const PT_LANDING_URL = 'https://veida.ai/pt/image/gpt-image-2-6';

export const SUPPORTED_SIZES = Object.freeze(['1K', '2K', '4K']);
export const SUPPORTED_FORMATS = Object.freeze(['image', 'gif']);
export const SUPPORTED_RATIOS = Object.freeze({
  '1:1': { '1K': [1024, 1024], '2K': [2048, 2048], '4K': [4096, 4096] },
  '16:9': { '1K': [1344, 768], '2K': [2560, 1440], '4K': [3840, 2160] },
  '9:16': { '1K': [768, 1344], '2K': [1440, 2560], '4K': [2160, 3840] },
  '4:5': { '1K': [896, 1120], '2K': [1792, 2240], '4K': [3072, 3840] },
  '3:2': { '1K': [1248, 832], '2K': [2496, 1664], '4K': [3840, 2560] },
});

export const PT_PRESETS = Object.freeze({
  neon: {
    title: 'Letreiro Neon 4K',
    format: 'image',
    size: '2K',
    ratio: '16:9',
    headline: 'ABERTO ATÉ TARDE',
    prompt: 'Letreiro neon em uma parede de tijolos molhada pela chuva à noite escrito ABERTO ATÉ TARDE, tubos rosa e azul-turquesa com reflexos nítidos nas poças abaixo',
  },
  poster: {
    title: 'Pôster Editorial 4K',
    format: 'image',
    size: '4K',
    ratio: '4:5',
    headline: 'FESTIVAL DE DESIGN 2026',
    prompt: 'Pôster tipográfico minimalista em 4K com título FESTIVAL DE DESIGN 2026 bem legível no topo, formas geométricas em azul cobalto e creme, papel fosco com textura fina',
  },
  gif: {
    title: 'GIF Animado em Loop',
    format: 'gif',
    size: '1K',
    ratio: '1:1',
    headline: 'CAFÉ QUENTE AGORA',
    prompt: 'Ilustração estilizada de xícara de café expresso com vapor subindo em loop contínuo suave, letreiro CAFÉ QUENTE AGORA no topo, cores quentes de cafeteria',
  },
  product: {
    title: 'Foto de Produto E-commerce',
    format: 'image',
    size: '2K',
    ratio: '1:1',
    headline: 'EDIÇÃO LIMITADA · 250ML',
    prompt: 'Frasco de vidro âmbar sobre mesa de pedra travertino com luz natural lateral, rótulo impresso nítido EDIÇÃO LIMITADA 250ML, fotografia comercial limpa em 2K',
  },
});

export function resolveDimensions(ratio = '1:1', size = '2K') {
  const table = SUPPORTED_RATIOS[ratio];
  if (!table) throw new Error(`Unsupported aspect ratio: ${ratio}`);
  if (!SUPPORTED_SIZES.includes(size)) throw new Error(`Unsupported size: ${size}`);
  const [width, height] = table[size];
  return { ratio, size, width, height };
}

export function buildMcpPayload({ prompt, ratio = '1:1', size = '2K', format = 'image', id = 1 } = {}) {
  if (!prompt || typeof prompt !== 'string' || !prompt.trim()) {
    throw new Error('Prompt must be a non-empty string.');
  }
  if (!SUPPORTED_FORMATS.includes(format)) {
    throw new Error(`Unsupported output format: ${format}`);
  }
  const dims = resolveDimensions(ratio, size);
  return {
    jsonrpc: '2.0',
    id,
    method: 'tools/call',
    params: {
      name: 'generate_image',
      arguments: {
        model: 'gpt-image-2-6',
        prompt: prompt.trim(),
        aspect_ratio: dims.ratio,
        resolution: dims.size,
        output_format: format === 'gif' ? 'gif' : 'png',
      },
    },
  };
}

export function getPreset(key) {
  const preset = PT_PRESETS[key];
  if (!preset) throw new Error(`Unknown preset: ${key}`);
  return { ...preset, dimensions: resolveDimensions(preset.ratio, preset.size) };
}
