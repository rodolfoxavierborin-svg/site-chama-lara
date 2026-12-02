# MARKETING OS — Chama Lara (Memória Viva)

> **Fonte única da verdade** de marketing, funil, YouTube e distribuição da Chama Lara.
> Atualizado em: 2026-12-02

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
- **Status atual:** Funil e entrega de e-mail + Telegram **validados ponta a ponta**, vídeo demo principal publicado no YouTube (`NksfkTvanZ8` — *"IA no WhatsApp para Clínicas: Responde e Agenda Sozinha"*) e integrado por *facade* leve (click-to-load) na Seção 4 das 4 LPs (`/`, `/agente-de-ia-para-clinica/`, `/chatbot-para-clinicas/`, `/chatbot-saude/`). O gargalo agora é **gerar conversas qualificadas e vendas manuais** (Estágio 3 → 4) usando o vídeo `NksfkTvanZ8` e `/diagnostico/` como ativos diários.
- **Próximas frentes imediatas:**
  1. **Outbound Cirúrgico Diário — Modelo "Valor Antes de Pedir" (Motor Principal):**
     - **Aprendizado de campo (`30/11`):** Abordagens frias genéricas ou links frios (`NksfkTvanZ8` / `/diagnostico/`) enviados no WhatsApp comercial das clínicas geraram **100% de vácuo/desinteresse** (atendidos por recepcionista, não pelo dono, e sem dor consciente na 1ª linha).
     - **Novo Playbook (10 abordagens sniper/dia):** (1) Filtrar clínicas de ticket alto na Meta Ad Library (anúncios ativos `15+ dias`); (2) Teste de **Paciente Oculto** no WhatsApp da clínica à noite/almoço (descartar quem responde bem; focar só em quem demora `>15 min` ou deixa no vácuo); (3) Gravar **Preview nativo de 45s** com o anúncio real + print do vácuo + simulação da Lara atendendo com o **nome daquela clínica** em 4s; (4) Enviar **print + vídeo/áudio nativo no Instagram DM pessoal do dono** (sem link frio na 1ª msg, sem preço e sem pedir call) + **1 Pergunta de Problema (SPIN)**; (5) Só usar `NksfkTvanZ8`, `/diagnostico/` e proposta (`R$ 1.000 + R$ 697/mês`) após o dono engajar e verbalizar a dor.
     - Responder em `<10 min` aos alertas no Telegram de leads orgânicos/calculadora.
  2. **YouTube (`@RodolfoXBorin` — Motor Secundário) + Reels de Prova:**
     - Auditar e atualizar descrições dos vídeos existentes (sempre *dry-run* `Antes → Depois`) apontando para `https://chamalara.com.br/diagnostico/`.
     - **Estratégia de Shorts (3 cortes derivados de `NksfkTvanZ8`):**
       - **YouTube Shorts (1 a cada 48–72h):** usar **Vídeo Relacionado (`Related Video`)** apontando para `NksfkTvanZ8` (único link clicável nativo dentro do player junto com o link do perfil; URLs na descrição/comentários de Shorts não são clicáveis, mas a descrição enxuta + 3 hashtags alimentam `YT_SEARCH`). Nunca usar botão "Promover" ou *In-Stream* no `NksfkTvanZ8` público.
       - **Instagram Reels (vitrine de autoridade para o Outbound):** publicar e fixar os 3 cortes no topo do grid (`Short 2 [Prova]` | `Short 1 [Dor]` | `Short 3 [Anti-Ban]`) para validar quem visita o perfil pós-DM, além de usar Short 2 e Short 3 como munição de follow-up (Toque 2/3) e Short 3 (`COMENTE "LARA"`) com triagem manual na DM (filtrar dono/gestor de clínica vs. curioso de IA antes de enviar `/diagnostico/`).
     - Manter cadência semanal/quinzenal de vídeos Search BoFu alimentando `/diagnostico/`.
  3. **Tráfego Pago (Desbloqueia após Gate 3 → 4 — Auditoria `30/11`):**
     - **Campanha de Isca (`/diagnostico/`) no Google Search: VETADA.** Termos específicos de diagnóstico/no-show têm `<10` buscas/mês; termos amplos (`script para whatsapp` 8.100/mês, `confirmar consulta` 1.300/mês) atraem curiosos/outras indústrias/pacientes. Manter `/diagnostico/` no **YouTube Orgânico (`@RodolfoXBorin`)**, **Toque 2 do Outbound**, **banner da LP** e futuro **Retargeting / Meta Ads**.
     - **Pré-requisitos obrigatórios na conta `302-960-2729` (campanha `Chama Lara` `24148257986`, parada desde `04/09` por `account_budget` `R$ 969,98 / R$ 970,00`) antes de reativar Ads BoFu pós-Gate 3 → 4:**
       1. **CNPJ/Razão Social/endereço** no rodapé das LPs e Termos de Uso;
       2. **Corrigir 3 RSAs e Sitelinks** de `R$ 397/mês` → `Setup R$ 1.000 + R$ 697/mês`, corrigir URL do grupo `agente de ia para clinica` (`/agente-de-ia-para-clinica/`) e trocar âncoras mortas (`#precos`, `#recursos`, `#beneficios`, `#contato`) por `/#investimento` e rotas válidas;
       3. **Corrigir GTM (`GTM-WZCXPSQG`) e metas:** adicionar triggers de evento personalizado (`whatsapp_lead_submit` como Primária; `lead_magnet_submit` como **Secundária**), ativar *Enhanced Conversions*, isolar metas de `Tabuas da Gio` / `Consultoria de Bar` (ou separar subconta MCC), ajustar orçamento (`R$ 24/dia` → `R$ 50/dia` com teto CPC `R$ 12,50`) e expandir STAGs com `[Exata]` + `"Frase"` do nicho clínica + 75+ negativas;
       4. **Ativar `chama-lara` no SaaS** (`onboarding_completed = true`, hoje `false` e com `0` leads/msgs em `saas_leads`) e capturar `gclid` completo via webhook antes de abrir `wa.me`.
  4. **Futuro (após volume de leads):** Avaliar sequência semanal (*Seinfeld Sequence*) após o 5º e-mail.


## Execução 2026-12-02 — Expansão Multi-Nicho (`Assistente Virtual / Secretária IA`) + Staging GTM/Ads
- **Nova Landing Page B2B:** [`assistente-virtual-whatsapp/index.html`](./assistente-virtual-whatsapp/index.html) (`data-page-variant="assistente-virtual-whatsapp"`, cenário `b2b-assistente`), focada nas palavras-chave de oportunidade oculta (`assistente virtual whatsapp`, `secretaria ia`, `secretaria ia whatsapp`, `atendente virtual whatsapp`, `recepcionista ia`), com vídeo demo `NksfkTvanZ8`, provas reais (`+2.000 leads / 35 vendas` em clínica e `R$ 6.388` em serviços/orçamentos), preço explícito (`R$ 1.000 setup + R$ 697/mês + BYOK`), Garantia 7 dias e modal com campos opcionais de telefone/e-mail. **Nota:** sem CNPJ no rodapé nesta etapa (a adicionar pelo fundador antes de escalar).
- **LPs BoFu de Clínicas preservadas:** `index.html`, `chatbot-para-clinicas/index.html`, `agente-de-ia-para-clinica/index.html` e `chatbot-saude/index.html` não foram alteradas.
- **Rastreamento (`assets/lara-site.js`):** adicionados cenário `b2b-assistente`, normalização E.164/e-mail para `user_data` (Enhanced Conversions), disparo duplo `whatsapp_lead_submit` + `whatsapp_lead_click` no submit do modal (evitando duplicidade com `linkClick`), persistência local em `chamalara_last_modal_lead` (com `gclid` completo) e suporte opcional a `window.CHAMA_LARA_MODAL_WEBHOOK` via `sendBeacon`.
- **GTM (`GTM-WZCXPSQG`, `Default Workspace` id `11`, NÃO PUBLICADO):** variáveis `DLV - treatment` (`13`), `DLV - unit` (`14`), `DLV - gclid` (`15`), gatilho `CE - whatsapp_lead_click` (`16`) e tags `Google Ads - Conversão WhatsApp Lara` (`17`, `AW-16644668510/qzp9CPyiheEcEN745YA-`), `GA4 - generate_lead WhatsApp` (`18`) e `Google Analytics G-E8P49NNK7E` (`19`). Pendência manual antes de publicar: criar variável *Dados fornecidos pelo usuário (user_data)* no GTM UI e vincular às tags AW (`4` e `17`), pois a API retornou 400 exigindo essa variável.
- **Google Ads (`302-960-2729`, campanha `Chama Lara` `24148257986`):** 14 validações em *Dry-Run* (`validateOnly: true`) aprovadas (`DRY_RUN_VALIDATED_OK`) — aguardando `git push` para `/assistente-virtual-whatsapp/` ir ao ar HTTP 200 e confirmação explícita para `confirmApply: true`:
  - 3 novos STAGs (`STAG | Assistente Virtual WhatsApp`, `STAG | Secretária IA WhatsApp`, `STAG | Atendente & Recepcionista IA`).
  - Atualização dos 3 RSAs (`822467909734`, `821313338588`, `823143619421`, corrigindo URL para `/agente-de-ia-para-clinica/` e preço `Setup R$ 1.000 + R$ 697/mês`).
  - Expansão `[Exata]`/`"Frase"` nos grupos `200036776315` e `202271589720`, 49 negativas Phrase anti-B2C/emprego/governo/DIY/ERPs, substituição dos 4 Sitelinks quebrados por 4 Sitelinks válidos, 6 Callouts + 1 Snippet Estruturado, `TARGET_SPEND` com teto `R$ 9,50` e orçamento `R$ 20 -> R$ 24/dia` (regra dos 20%).
- **Pré-requisitos pendentes para rodar ao vivo:** (1) `git push` do repositório, (2) aumentar teto/saldo da `account_budget` `7308922049` (usou `R$ 969,98` de `R$ 970,00`), (3) confirmar `confirmApply: true` no Google Ads + publicar GTM + isolar metas da campanha/subconta (separar de `Consultoria de Bar` e `Tábuas da Gio`), (4) concluir onboarding do tenant `chama-lara` no Supabase (`onboarding_completed = true`).
