---
name: veida-gpt-image-2-6-pt
description: Fluxos em português para gerar pôsteres em 4K com texto legível e GIFs em loop no GPT Image 2.6 via Streamable HTTP MCP e OpenAPI 3.1 da Veida AI.
---

# Veida GPT Image 2.6 (Português) — Agent Skill

Unlimited free AI image generator. Sign in with Google to make pictures and edit your own photos on Veida AI Image v1 with no limit and no card.

## Quando usar esta Skill

Use esta skill ao montar prompts em português, escolher proporções 1K/2K/4K ou preparar payloads MCP para o [GPT Image 2.6](https://veida.ai/pt/image/gpt-image-2-6) (modelo de imagem da OpenAI lançado em 4 de novembro de 2026 com suporte a pôsteres 4K e GIFs animados em loop).

## Configuração MCP (Streamable HTTP)

```json
{
  "mcpServers": {
    "veida-ai": {
      "type": "http",
      "url": "https://veida.ai/api/mcp"
    }
  }
}
```

## Referências oficiais

- Página em português: https://veida.ai/pt/image/gpt-image-2-6
- Estúdio em português: https://veida.ai/pt
- Planos e preços: https://veida.ai/pt/pricing
- OpenAPI 3.1: https://veida.ai/api/v1/openapi.json
- Índice LLM: https://veida.ai/llms.txt
