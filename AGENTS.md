# Regras do Projeto — Site da Lara (`chamalara.com.br`)

## O que é este repositório
- Site institucional, Landing Pages Fundo de Funil (BoFu) e funil de captação (*Dotcom Secrets*) da **Chama Lara** (`https://chamalara.com.br`).
- Repositório separado do software SaaS (`c:\Users\rodol\.gemini\antigravity\scratch\lara-web`).

## Fonte Única de Contexto de Marketing
- Em qualquer conversa sobre **estratégia, funil, copy, YouTube, tráfego pago, n8n ou vendas**, leia primeiro [`MARKETING_OS.md`](./MARKETING_OS.md) antes de responder ou propor mudanças.
- Ao final de decisões estratégicas importantes ou novos lançamentos de campanha/vídeo, atualize `MARKETING_OS.md` mantendo-o enxuto e factual.

## Travas de Segurança e Arquitetura
1. **Zero Segredos no Repo:** Nunca escreva API keys (Resend, Meta, OpenAI), senhas, tokens ou `chatId`s internos neste repositório (ele é sincronizado com o GitHub).
2. **Preservar LPs BoFu:** Nunca altere os CTAs principais ou a estrutura das 4 Landing Pages Fundo de Funil existentes sem solicitação explícita.
3. **n8n Produção:** O workflow ativo do funil é `NzQGv5a491rReesG`. Nunca altere workflows ativos em produção sem autorização explícita (use rascunhos/clones quando for editar via MCP).
4. **YouTube (`@RodolfoXBorin`):** Toda alteração de título/descrição/tags deve passar antes por *dry-run* (`confirmApply: false`) com tabela `Antes → Depois` aprovada pelo usuário. Nunca exclua vídeos, playlists ou comentários.
5. **Google Ads:** `lead_magnet_submit` (calculadora `/diagnostico/`) é conversão **Secundária**; a Primária continua sendo lead qualificado/agendamento.
