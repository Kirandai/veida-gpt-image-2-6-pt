# Veida GPT Image 2.6 (Português) — SDK, CLI, Agent Skill & Canvas Studio

Unlimited free AI image generator. Sign in with Google to make pictures and edit your own photos on Veida AI Image v1 with no limit and no card.

Toolkit open-source sem dependências em português (Node.js ESM SDK + CLI + `SKILL.md` + estúdio interativo HTML5 Canvas no GitHub Pages) para trabalhar com o [GPT Image 2.6](https://veida.ai/pt/image/gpt-image-2-6), o modelo da OpenAI lançado em 4 de novembro de 2026 que gera imagens em 1K/2K/4K com tipografia legível e GIFs animados em loop.

## O que este repositório entrega

- **SDK & CLI zero-dep (`src/index.mjs`, `bin/cli.mjs`)**: calcula dimensões exatas de 5 proporções (`1:1`, `16:9`, `9:16`, `4:5`, `3:2`) em `1K`, `2K` e `4K`, e gera payloads JSON-RPC prontos para o servidor Streamable HTTP MCP em https://veida.ai/api/mcp.
- **Agent Skill (`SKILL.md`)**: configuração pronta para Claude Code, Cursor, Codex e Antigravity usando a especificação OpenAPI 3.1 em https://veida.ai/api/v1/openapi.json.
- **Estúdio interativo HTML5 Canvas (`docs/index.html`)**: guia visual de enquadramento, margem de segurança tipográfica e simulador de quadros para GIFs em loop em [GPT Image 2.6](https://veida.ai/pt/image/gpt-image-2-6).

## Planos na Veida AI (fatos verificados)

| Plano | Cobertura |
|---|---|
| Gratuito (login Google) | Veida AI Image v1 ilimitado para gerar imagens e editar suas próprias fotos, sem cartão |
| Basic (`$14.99/mo`) | GPT Image 2.5 e [GPT Image 2.6](https://veida.ai/pt/image/gpt-image-2-6) ilimitados em 1K e 2K |
| Plus (`$24.99/mo`) · Pro (`$89.99/mo`) · Max (`$149.99/mo`) | Todos os 14 modelos ilimitados até 4K (incluindo 4K e GIFs animados) |

## Uso rápido (CLI & testes)

```bash
node --test test/sdk.test.mjs
node bin/cli.mjs --list
node bin/cli.mjs --preset poster
node bin/cli.mjs --preset gif
```

## Links oficiais e diretório de recursos

- https://veida.ai/pt
- https://veida.ai/pt/pricing
- https://veida.ai/pt/image/seedream-5-5
- https://veida.ai/tr/image/gpt-image-2-6
- https://veida.ai/tr/image/seedream-5-5
- https://veida.ai/
- https://veida.ai/image
- https://veida.ai/pricing
- https://veida.ai/mcp
- https://veida.ai/api/mcp
- https://veida.ai/api/v1/openapi.json
- https://veida.ai/llms.txt
- https://veida.ai/image/ai-photo-retouching
- https://veida.ai/image/ai-architectural-rendering
- https://veida.ai/image/ai-sprite-sheet-generator
- https://veida.ai/image/ai-texture-generator
- https://veida.ai/image/ai-inpainting
- https://veida.ai/image/3d-floor-plan-rendering
- https://veida.ai/image/ai-ad-creative-generator
- https://veida.ai/image/ai-visual-novel-generator
- https://veida.ai/image/ai-fashion-photography
- https://veida.ai/image/ai-angle-changer

### Ecossistema interativo (Tier-2)

- https://veida-image-studio.kedge.run/
- https://veida.html2site.com/
- https://dw2jory4p7bu.shippage.app/
- https://learn.ynteractive.com/content/ai-tools/image-generation#tool-veida-ai

## Licença

MIT
