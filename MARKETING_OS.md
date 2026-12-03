# MARKETING OS — Chama Lara (Memória Viva)

> **Fonte única da verdade** de marketing, funil, YouTube e distribuição da Chama Lara.
> Atualizado em: 2026-12-03

---

## 1. Produto, Oferta e Posicionamento (100% Marketing de Atração)
- **Produto:** Chama Lara — **Agente de IA no WhatsApp + CRM Kanban integrado**, operando 100% na **API Oficial da Meta (Meta Cloud API)** com Disjuntor Anti-Ban, entendimento de áudio/imagem e Inbox humana em 1 clique.
- **Posicionamento Bifocal:**
  - **Nicho Âncora (Orgânico, YouTube e Provas):** Donos de clínicas (saúde/estética/odontologia) que perdem pacientes por demora no WhatsApp e faltas (*no-show*), onde já há prova real (`+2.000 leads / 35 vendas`).
  - **Expansão Multi-Nicho B2B (Busca Transacional & CRM+IA):** Empresas de serviços e vendas consultivas em `/assistente-virtual-whatsapp/` e buscas por **CRM + Agente de IA no WhatsApp** (`crm whatsapp` = `3.600` buscas/mês; `crm para clinicas` oceano azul no YouTube).
- **Oferta Padrão Unificada (Clínicas & Empresas):** **Lote Fundador — Setup Express Assistido em 48h `R$ 1.000` (pago na entrada, ancorado em `R$ 1.500`) + `R$ 697/mês` (cobrado apenas no mês seguinte, ancorado em `R$ 897/mês`)** + OpenAI BYOK + Garantia de 7 dias após Go-Live.
- **Diretriz Estratégica Inegociável:** **Zero prospecção ativa fria** (o playbook anterior de *Outbound Cirúrgico / Paciente Oculto* foi formalmente aposentado). Toda aquisição opera por **Marketing de Atração** (*`$100M Leads`* + *`Traffic Secrets`*): captura de demanda existente, conteúdo composto, iscas diagnósticas, *Dream 100 Inbound* e mídia paga com filtro anti-curiosos.
- **Compliance (Aprovado em 03/12):** Inserir **CNPJ MEI `28.921.354/0001-98`**, Razão Social e contato nos rodapés das LPs e atualizar `termos-de-uso.html` / `politica-de-privacidade.html` antes de escalar anúncios.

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

## 3. Estratégia Oficial: Máquina de Atração 100% Inbound (Passo 1 → Passo 5)
- **Status atual:** Funil `/diagnostico/` → `/obrigado/` → `n8n` (`NzQGv5a491rReesG`) e GTM (`GTM-WZCXPSQG` v11) validados e no ar; `/assistente-virtual-whatsapp/` publicada em produção; 14 mutações do Google Ads aplicadas (`302-960-2729`, todos os 6 anúncios `APPROVED`). Em `03/12`, concluída a base local do **Passo 1** em `Site da Lara` (CNPJ MEI `28.921.354/0001-98` nos rodapés, `termos-de-uso.html` v2.0 + `politica-de-privacidade.html`, canônicos `https://www.chamalara.com.br/...`, `robots.txt`, `sitemap.xml`, melhorias aditivas nas 4 LPs de clínicas, `MODAL_WEBHOOK_URL` em `assets/lara-site.js` apontando para rascunho `n8n` `2mvhNACML7M2L9Fi`) + validado em *dry-run* o ajuste de orçamento Passo 2 (`R$ 24 -> R$ 28,50/dia`, aguardando recarga da `account_budget` `7308922049`).
- **Plano de Execução em 5 Passos:**
  1. **Passo 1 — Arrumar a Casa (Semana 0):**
     - **Site (`www.chamalara.com.br` — pronto no repo, pendente commit/deploy):** Inserido **CNPJ MEI `28.921.354/0001-98`** nos rodapés; atualizados `termos-de-uso.html` (escopo multi-nicho + regra única `R$ 1.000` entrada e `R$ 697/mês` no mês seguinte) e `politica-de-privacidade.html`; padronizados `<link rel="canonical">` (`https://www.chamalara.com.br/...`) + `robots.txt` + `sitemap.xml`; atualizadas as 4 LPs de clínicas (bloco *"Para quem é / Não é"*, clareza `R$ 1.000 hoje + R$ 697 mês seguinte`, `#lead-phone`/`#lead-email` nos modais e banner `/diagnostico/`); configurado `MODAL_WEBHOOK_URL` para `chamalara-modal-lead` (rascunho `n8n` `2mvhNACML7M2L9Fi`, `active: false`). Pendentes externos: adicionar Meta Pixel no GTM `GTM-WZCXPSQG` + recarregar `account_budget` `7308922049` (`R$ 0,02` restantes) + isolar metas da conta Google Ads + concluir onboarding `chama-lara` no Supabase.
     - **YouTube (`@RodolfoXBorin`):** Aguardar **7–14 dias** para medir o impacto da nova thumb de `NksfkTvanZ8` (trocada em `02/12`; na próxima revisão, subir ligeiramente o badge `10s ✓` para livrar o timestamp `03:06`), acompanhar a publicação dos 2 Shorts agendados (`7fVokLEBP_Y` e `5WscI0ZGmW8`) com *Vídeo Relacionado* → `NksfkTvanZ8` (somando a `juNiRg52_co` já público), e gravar **HOJE o Vídeo 1 com foco em `CRM + Agente de IA no WhatsApp`**.
     - **Blog Pessoal (`https://blog.rodolfoxborin.com.br/` — Next.js):** Manter o GTM próprio do blog (`GTM-MQQ8FLFH`) separado da Chama Lara para preservar a marca pessoal do Rodolfo, **compartilhando dentro dele apenas o Meta Pixel / tag de público de Remarketing**; remover o placeholder `| MeuBlog.ai`, corrigir o corte das capas (`aspect-video`), adicionar CTAs no meio e fim de cada post apontando com UTM para `chamalara.com.br/diagnostico/` e `/assistente-virtual-whatsapp/`, e validar indexação no Google Search Console.
  2. **Passo 2 — Ligar os 2 Primeiros Motores (Dias 1–30 — Verba Aprovada `R$ 40/dia`):**
     - **Motor Pago (`R$ 40/dia` = `~R$ 1.200/mês`):** **`R$ 30/dia`** em Google Search BoFu (Clínicas + `/assistente-virtual-whatsapp/` + STAG de **CRM + IA no WhatsApp** com negativas anti-gratuito/tutorial) + **`R$ 10/dia`** no **Cercadinho de Retargeting** (Meta + YouTube *Não Listado* para visitantes do site/blog e 50%+ de vídeos do canal, excluindo clientes/SQLs).
     - **Motor Orgânico:** **1 vídeo longo BoFu/MoFu por semana** no `@RodolfoXBorin` (regra dual: vídeos públicos 100% orgânicos — proibido botão "Promover" e *In-Stream* em públicos; apenas vídeos *Não Listados* em anúncios) + **3 cortes Shorts/Reels** (`Related Video` no YouTube; palavra-chave `"LARA"`/`"CRM"` nos comentários do Instagram Reels — só responde quem pediu!).
  3. **Passo 3 — Baratear o Clique & Nutrir Lista Possuída (Dias 31–60):**
     - **Microsoft Ads (Bing Search — `R$ 15–25/dia`):** Importar campanhas BoFu vencedoras (especialmente `"crm whatsapp"` e variações com CPC caro no Google) para Desktop corporativo, bloqueando *publishers* ruins na semana 1.
     - **Isca B2B + Bridge 90s:** Criar `/diagnostico-empresas/` (comparador CLT vs IA + CRM) e gravar *Bridge Video* dedicado de 60–90s para `/obrigado/`.
     - **Sequência *Seinfeld* Semanal (`n8n`):** Clonar `NzQGv5a491rReesG` em rascunho (`active: false`) para enviar 1 e-mail/semana pós-Dia 5 (*Hook-Story-Offer*) e ramificar cópia clínica vs B2B.
  4. **Passo 4 — Escala & Alavancagem *Dream 100* (Dias 61–90):**
     - **Meta Ads Frio (3×3):** Após Pixel/CAPI aquecidos, testar `/diagnostico/` vs CTWA com triagem automática da Lara (evento CAPI só em SQL).
     - **Página `/parceiros/` (*Dream 100* Inbound) + Loop de Indicação:** Atrair agências de tráfego/consultores para reduzir o churn dos clientes deles via indicação inbound + convite de indicação no Dia 14 de clientes ativos.
     - **YouTube Ads / Demand Gen (`Custom Segments`):** Vídeos *Não Listados* para quem pesquisou os termos vencedores do Search + URLs concorrentes.
  5. **Passo 5 — Meta Econômica (`R$ 1.000` Setup + `R$ 697/mês`, OpenAI BYOK):**
     - Mês 1 com `R$ 40/dia` mira payback imediato nos Setups de entrada (`2+` vendas = `R$ 2.000+` vs `R$ 1.200` de mídia) + construção de MRR; LTV de 6–12 meses combinado ao tráfego orgânico (YouTube + Blog + Indicações) mira **ROI de `5x` a `10x+`**.


## Execução 2026-12-02 — Expansão Multi-Nicho (`Assistente Virtual / Secretária IA`) + Staging GTM/Ads
- **Nova Landing Page B2B:** [`assistente-virtual-whatsapp/index.html`](./assistente-virtual-whatsapp/index.html) (`data-page-variant="assistente-virtual-whatsapp"`, cenário `b2b-assistente`), focada nas palavras-chave de oportunidade oculta (`assistente virtual whatsapp`, `secretaria ia`, `secretaria ia whatsapp`, `atendente virtual whatsapp`, `recepcionista ia`), com vídeo demo `NksfkTvanZ8`, provas reais (`+2.000 leads / 35 vendas` em clínica e `R$ 48.750` no showcase), preço explícito (`R$ 1.000 setup + R$ 697/mês na mensalidade seguinte + BYOK`), Garantia 7 dias, sem barra de confiança extra no hero e sem link de Área do Cliente. **Nota:** já no ar em produção (`main`), sem CNPJ no rodapé nesta etapa (a adicionar pelo fundador antes de escalar).
- **LPs BoFu de Clínicas preservadas:** `index.html`, `chatbot-para-clinicas/index.html`, `agente-de-ia-para-clinica/index.html` e `chatbot-saude/index.html` não foram alteradas.
- **Rastreamento (`assets/lara-site.js`):** adicionados cenário `b2b-assistente`, normalização E.164/e-mail para `user_data` (Enhanced Conversions), disparo duplo `whatsapp_lead_submit` + `whatsapp_lead_click` no submit do modal (evitando duplicidade com `linkClick`), persistência local em `chamalara_last_modal_lead` (com `gclid` completo) e suporte opcional a `window.CHAMA_LARA_MODAL_WEBHOOK` via `sendBeacon`.
- **GTM (`GTM-WZCXPSQG`, Versão `11` PUBLICADA AO VIVO em 2026-12-02):** arquitetura enxuta de **7 tags, 3 acionadores e 6 variáveis** com zero apontamentos (`findings: []`):
  - **Tags mantidas/otimizadas:** `Vinculador de conversões` (`5`), `Tag do Google` (`6`, `G-EFBLLWZW89`), `Google Ads - Conversão WhatsApp Lara` (`17`, `AW-16644668510/qzp9CPyiheEcEN745YA-`, `oncePerLoad`, Enhanced Conversions ativo com `User Data - Modal Lara`), `GA4 - generate_lead WhatsApp` (`18`, corrigida para `G-EFBLLWZW89`, `oncePerLoad`), `Compra chama lara` (`8`, `AW-16644668510/LotgCNz5m-EcEN745YA-`, `oncePerLoad`), `GA4 - Evento Checkout Asaas` (`11`, `begin_checkout`, `G-EFBLLWZW89`, `oncePerLoad`) e `GA4 - Calculadora Raio-X (lead_magnet_submit)` (`28`, `G-EFBLLWZW89`, somente GA4).
  - **Limpeza executada:** removidas as tags redundantes/erradas (`4` `Chamou a Lara no whatsapp`, `10` `GA4 - Evento WhatsApp` e `19` `Google Analytics G-E8P49NNK7E`), o acionador duplicado (`7`) e as variáveis inexistentes (`13` `DLV - treatment`, `14` `DLV - unit`); corrigido o acionador `9` (`Botão Checkout Asaas`) de `https://asaas.com/c/` para `asaas.com/c/` (antes nunca disparava por causa do `www.`), unificado o acionador `16` (`CE - WhatsApp Lara (Modal + Direto + Bridge)`) em regex para `whatsapp_lead_click|whatsapp_direct_click|thankyou_bridge_cta_click`, e padronizadas `DLV - user_data` (`22`), `DLV - gclid` (`15`), `DLV - page_variant` (`24`), `DLV - lead_ads` (`25`), `DLV - lead_volume` (`26`) e `User Data - Modal Lara` (`23`).
- **Google Ads (`302-960-2729`, campanha `Chama Lara` `24148257986`) — TODAS AS 14 MUTAÇÕES APLICADAS AO VIVO EM 2026-12-02:**
  - **3 novos STAGs criados:** `STAG | Assistente Virtual WhatsApp` (`209380388344`), `STAG | Secretária IA WhatsApp` (`209380389064`) e `STAG | Atendente & Recepcionista IA` (`211029446388`), apontando para `https://www.chamalara.com.br/assistente-virtual-whatsapp/`.
  - **3 RSAs atualizados:** `822467909734` (`/chatbot-saude/`), `821313338588` (`/chatbot-para-clinicas/`) e `823143619421` (`/agente-de-ia-para-clinica/`), corrigindo URLs e preço (`Setup R$ 1.000 + R$ 697/mês`).
  - **Expansão & Blindagem:** +12 `[Exata]`/`"Frase"` nos grupos `200036776315` e `202271589720`, 49 negativas Phrase anti-B2C/emprego/governo/DIY/ERPs, removidos 4 Sitelinks quebrados e criados 4 Sitelinks válidos, 6 Callouts + 1 Snippet Estruturado, `TARGET_SPEND` com teto `R$ 9,50` e orçamento `R$ 20 -> R$ 24/dia`.
- **Pré-requisitos pendentes para rodar com impressões:** (1) aumentar teto/saldo da `account_budget` `7308922049` (usou `R$ 969,98` de `R$ 970,00`), (2) isolar metas da campanha/subconta (separar de `Consultoria de Bar` e `Tábuas da Gio`), (3) concluir onboarding do tenant `chama-lara` no Supabase (`onboarding_completed = true`).
