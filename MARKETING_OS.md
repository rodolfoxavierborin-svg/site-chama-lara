# MARKETING OS — Chama Lara (Memória Viva)

> **Fonte única da verdade** de marketing, funil, YouTube e distribuição da Chama Lara.
> Atualizado em: 2026-11-30

---

## 1. Produto, Oferta e Posicionamento
- **Produto:** Chama Lara — Recepcionista com IA no WhatsApp + CRM Kanban integrado, operando 100% na **API Oficial da Meta (Meta Cloud API)** com Disjuntor Anti-Ban.
- **Público-alvo:** Donos de clínicas (saúde/estética/odontologia) que perdem pacientes por demora no atendimento no WhatsApp (inclusive fora do horário comercial) e por faltas (*no-show*).
- **Oferta Atual:** **Lote Fundador — Setup Express Assistido em 48h `R$ 1.000` (ancorado em `R$ 1.500`) + `R$ 697/mês` (ancorado em `R$ 897/mês`)** + OpenAI BYOK + Garantia de 7 dias (vagas semanais limitadas pela capacidade real de entrega 1 a 1).

---

## 2. Arquitetura do Funil (*Dotcom Secrets*) — NO AR
1. **Isca / Calculadora Raio-X:** `https://chamalara.com.br/diagnostico/`
   - Wizard de 5 etapas (`diagnostico/index.html` + `assets/lara-site.js`).
   - **Fórmula atual (`assets/lara-site.js`):**
     - `monthlyLeads = dailyLeads * 26`
     - `lostPatients = max(4, round(monthlyLeads * 0.25 * responseLossRate))`
     - `monthlyLoss = lostPatients * avgTicket` | `yearlyLoss = monthlyLoss * 12`
2. **Bridge Page (Obrigado):** `https://chamalara.com.br/obrigado/`
   - Exibe o vazamento mensal/anual calculado, vídeo demo no YouTube (`NksfkTvanZ8` — 3m05s, substituindo o anterior `sz4IdWCmpzM`) e CTA para testar a Lara ao vivo no WhatsApp (`5511916636535`).
3. **Automação n8n — Workflow `NzQGv5a491rReesG`** (*Funil Dotcom Secrets — Chama Lara (Soap Opera 5 Dias)*):
   - **Webhook de Produção:** `https://api.rodolfoxborin.com.br/webhook/chamalara-diagnostico-lead`
   - **Disparo imediato:** Alerta no Telegram do Rodolfo (com link `wa.me/` do lead) + **Email Dia 1**.
   - **Sequência automática (24h entre cada envio):**
     - **Dia 1:** Resumo do Raio-X + 5 Scripts Anti-No-Show.
     - **Dia 2:** Bastidores da dor (demora no atendimento e lead esfriando).
     - **Dia 3:** Quebra de objeção técnica (API Oficial da Meta + Disjuntor Anti-Ban vs. QR Code).
     - **Dia 4:** CRM Kanban integrado + Voucher VIP anti-no-show -> `chamalara.com.br/#investimento`.
     - **Dia 5:** Fechamento consultivo (contraste vazamento/mês vs. R$ 697/mês + convite para 15 min no WhatsApp). O fluxo encerra após o Dia 5.
   - **Infraestrutura de E-mail (Resend):**
     - Remetente: `rodolfo@chamalara.com.br` (`replyTo: rodolfoxavierborin@gmail.com`).
     - Domínio `chamalara.com.br` verificado na Resend (`sa-east-1`, DNS GoDaddy).
     - **Nota técnica importante:** A porta `465` sofreu `ETIMEDOUT` na VPS do n8n; o envio foi validado com sucesso na porta **`2465` (SSL/TLS ON, User `resend`)**. Se algum dia precisar trocar, usar `HTTP Request` -> `POST https://api.resend.com/emails` (porta `443`).

---

## 3. Gargalo Atual & Próximos Passos
- **Status atual:** Funil e entrega de e-mail + Telegram **validados ponta a ponta**, vídeo demo principal publicado no YouTube (`NksfkTvanZ8` — *"Recepcionista IA no WhatsApp para Clínicas Demo Real"*) e integrado por *facade* leve (click-to-load) na Seção 4 das 4 LPs (`/`, `/agente-de-ia-para-clinica/`, `/chatbot-para-clinicas/`, `/chatbot-saude/`). O gargalo agora é **gerar conversas qualificadas e vendas manuais** (Estágio 3 → 4) usando o vídeo `NksfkTvanZ8` e `/diagnostico/` como ativos diários.
- **Próximas frentes imediatas:**
  1. **Outbound Cirúrgico Diário (Motor Principal):** 20 abordagens/dia em clínicas que já anunciam e demoram `>15 min` no WhatsApp, enviando `NksfkTvanZ8` + `/diagnostico/`, além de resposta em `<10 min` aos alertas no Telegram.
  2. **YouTube (`@RodolfoXBorin` — Motor Secundário):**
     - Auditar e atualizar descrições dos vídeos existentes (sempre *dry-run* `Antes → Depois`) apontando para `https://chamalara.com.br/diagnostico/`.
     - Manter cadência semanal/quinzenal de vídeos Search BoFu alimentando `/diagnostico/`.
  3. **Tráfego Pago (Desbloqueia após Gate 3 → 4):**
     - Google Ads Search BoFu para as LPs dedicadas + remarketing com `NksfkTvanZ8` (sem canibalizar LPs BoFu com a calculadora).
  4. **Futuro (após volume de leads):** Avaliar sequência semanal (*Seinfeld Sequence*) após o 5º e-mail.
