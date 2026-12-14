# MARKETING OS — Chama Lara (Memória Viva)

> **Fonte única da verdade** de marketing, funil, YouTube e distribuição da Chama Lara.
> Atualizado em: 2026-12-14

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
     - **Site (`www.chamalara.com.br` — publicado em `main`, commit `7c05d60`):** Inserido **CNPJ MEI `28.921.354/0001-98`** nos rodapés; atualizados `termos-de-uso.html` (escopo multi-nicho + regra única `R$ 1.000` entrada e `R$ 697/mês` no mês seguinte) e `politica-de-privacidade.html`; padronizados `<link rel="canonical">` (`https://www.chamalara.com.br/...`) + `robots.txt` + `sitemap.xml`; atualizadas as 4 LPs de clínicas (bloco *"Para quem é / Não é"*, clareza `R$ 1.000 hoje + R$ 697 mês seguinte`, `#lead-phone`/`#lead-email` nos modais e banner `/diagnostico/`); configurado `MODAL_WEBHOOK_URL` para `chamalara-modal-lead` (rascunho `n8n` `2mvhNACML7M2L9Fi`, `active: false`). Pendentes externos: decidir filtro `IF` no rascunho `2mvhNACML7M2L9Fi` + adicionar Meta Pixel no GTM `GTM-WZCXPSQG` + recarregar `account_budget` `7308922049` (`R$ 0,02` restantes) + aplicar ajuste Passo 2 (`R$ 24 -> R$ 28,50/dia`) + isolar metas da conta Google Ads + concluir onboarding `chama-lara` no Supabase.
     - **YouTube (`@RodolfoXBorin`):** **Vídeo 1 (`ioQjVs2pO5A` — `CRM + Agente de IA no WhatsApp para Clínicas (API Oficial)`, `14m32s`) PUBLICADO ao vivo em `07/12/2026`**, auditado via API (`titleLength: 58`, 10 capítulos, 15 tags, link UTM nos primeiros 150 chars, comentário fixado, thumb `#1` `video1_ref1_enzosparo.jpg` no ar e `#2` `video1_ref2_nateherk.jpg` de reserva). **Regra Anti-0-Impressões:** manter thumb `#1` solo por 48–72h (`< 500` impressões) antes de qualquer *Test & Compare*. Acompanhar janela de 7–14 dias de `NksfkTvanZ8` (thumb trocada em `02/12`) e `ioQjVs2pO5A`. **Próximo na fila:** cortar os **3 Shorts verticais (`9:16`)** de `lara_youtube_master.mp4` apontando *Vídeo Relacionado* para `ioQjVs2pO5A`.
     - **Blog Pessoal (`https://blog.rodolfoxborin.com.br/` — Next.js, atualizado em `03/12`):** Placeholder `| MeuBlog.ai` removido (título `"Rodolfo Borin | IA, WhatsApp e CRM na Prática"`, marca `"Rodolfo Borin.ai"`); **6 posts no ar** (destaque de `03/12`: *"IA no WhatsApp para Clínicas: Responde e Agenda Sozinha"* + 5 artigos sobre IA/Chatbot para clínicas e WhatsApp); **banner na home + link no rodapé** com CTAs e UTMs (`utm_source=blog`) apontando para `/assistente-virtual-whatsapp/`, `/diagnostico/` e `wa.me/5511916636535`. Mantém GTM próprio (`GTM-MQQ8FLFH`, compartilhando apenas tag de público/Pixel de Remarketing) e segue pendente validar indexação no Google Search Console.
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

---

## 4. Pesquisa de Demanda Real: Dores vs. Resultados ("Prato Pronto") — `2026-12-05`

> Levantamento cruzado via **Google Trends (`BR`, 12m/5a Web & YouTube)**, **Google Ads Keyword Planner API (`302-960-2729`)**, **Google Search Console** e auditoria matemática do `diretor-de-trafego` (tese *Se apaixone pelo problema, não pela solução* / metáfora do restaurante).

- **Comportamento secular (Google Trends BR):**
  - **"Ingrediente cru" em queda:** `chatbot whatsapp` caiu **-53%** em 12m na Web (e **-33%** no YouTube).
  - **"Prato pronto" e IA aplicada em forte alta:** `secretaria ia` cresceu **+49%** em 12m (pico `100` em nov/2026) e **+12.900%** em 5 anos na Web (`+161%` no YouTube); `agente de ia whatsapp` **+213%** (12m Web); `ia para whatsapp` **+43%** (média `58,5` Web e `63,9` YouTube); `atendimento automatico whatsapp` **+100%** (12m Web); `crm whatsapp` mantém liderança histórica de volume (`3.600/mês`, `+111%` em 5 anos).
- **Matemática de CPC para verba atual (`R$ 30–40/dia`, ticket `R$ 1.000` setup + `R$ 697/mês`):**
  - Para payback no Setup (`CAC ≤ R$ 600` a `1%` clique→venda), o **CPC médio sustentável é `≤ R$ 6,00`** (teto de leilão `R$ 9,50–11,00`).
  - **Onde NÃO gastar verba de Search agora:** `crm whatsapp` (`R$ 11,96–75,00`), `sistema para clinica` (`R$ 13,44–103,80`), `api oficial whatsapp` (`5.400/mês`, `R$ 7,41–25,62` — atrai devs/agências), `chatbot whatsapp` (`5.400/mês` — atrai DIY/grátis), `banida do whatsapp` (`3.600/mês` — B2C sem verba + risco de policy de suporte) e `agendamento online` / `confirmar consulta` genéricos (90%+ pacientes buscando SUS/Detran/Unimed). Canalizar essas dores para **YouTube (`@RodolfoXBorin`)**, **Blog**, **Isca `/diagnostico/`** e **Microsoft Ads (Passo 3)**.
  - **Onde concentrar Search BoFu (Pratos Prontos pagáveis):**
    1. **Secretária / Assistente / Atendente IA** (`assistente virtual whatsapp` `480/mês` `R$ 3,64–14,91`; `secretaria ia` `260/mês` `R$ 5,20–26,89`; `recepcionista virtual` `170/mês` `R$ 0,84–3,44`; `atendente virtual whatsapp` `110/mês` `R$ 7,26–23,06`).
    2. **Confirmação & Lembrete de Consulta WhatsApp (Clínicas)** (`confirmação de consulta pelo whatsapp` `140/mês` `R$ 2,83–4,91`; `lembrete de agendamento de consulta` `260/mês` `R$ 1,66–6,18`; `mensagens de confirmação de consulta pelo whatsapp` `110/mês` `R$ 3,56–9,47`; `confirmação de agendamento via whatsapp` `110/mês` `R$ 3,20–8,57`) — exige negativas rígidas anti-SUS/paciente e copy que venda **Secretária IA Anti-No-Show** completa.
    3. **Multi-atendimento & Atendimento Automático (Empresas com Equipe)** (`multi atendimento whatsapp` + `multiatendimento whatsapp` `520/mês` `R$ 9,10–31,01`; `atendimento automatico whatsapp` `320/mês` `R$ 9,56–26,28`) — recurso que a Lara **já possui** (`members` por unidade + `/inbox/`), mas ainda não anuncia em STAG/LP própria.
- **Prioridade de Produto (Novas Habilidades vs. Vitrines):**
  - **1º (Zero código):** Empacotar e anunciar o **Multi-atendimento humano + IA na API Oficial** que já existe em `lara-web`.
  - **2º (Maior ROI real de produto):** **Confirmação Proativa D-1 (`UTILITY`) + Reagendamento Automático + Repescagem em 1 Clique** no Kanban (captura a demanda de ~`1.760/mês` em confirmação/lembrete + `260/mês` em `mensagem para recuperar clientes inativos`).
  - **Vetados para foco imediato:** **Disparo em massa** (`1.900+/mês` — atrai spammer e ameaça Quality Rating na Meta) e **Cobrança automática** (`390+320/mês` caros + alto risco de denúncia de spam na Meta e restrição no Google Ads). **Pós-venda/NPS** entra apenas como bônus secundário.
- **Execução Google Ads `2026-12-07` (Campanha `Chama Lara` `24148257986` — 6 mutações aplicadas ao vivo):**
  - **Pausados 3 grupos:** `chatbot saude` (`198990254785`), `chatbot para clinicas` (`200036776315`) e `STAG | Atendente & Recepcionista IA` (`211029446388`).
  - **Criado novo STAG:** `STAG | Confirmação & Lembrete Consulta WhatsApp` (`201409015894`, RSA `833921082843`, URL `https://www.chamalara.com.br/`) com 6 keywords 100% `[Exata]`.
  - **Ajustes de controle:** Orçamento `R$ 24,00 → R$ 28,50/dia`, teto `TARGET_SPEND` `R$ 9,50 → R$ 7,80`, Dayparting **Seg–Sex `08h–20h` + Sáb `09h–13h`** e **+29 negativas em `"Frase"`** (anti-paciente/SUS e anti-emprego/freelancer). Ficam ativos apenas **4 STAGs** na janela de teste de 7 dias úteis (`25–35` cliques).
- **Diretriz Estratégica & Roadmap Editorial YouTube (`2026-12-07`):**
  - **Disciplina de 2 Motores:** Travar execução exclusivamente em **Google Search BoFu** (`R$ 28,50/dia`, `100% [Exata]`, sem tocar lances/orçamento na janela de 7 dias úteis — apenas higienizar Termos de Pesquisa a cada 2–3 dias) + **YouTube (`@RodolfoXBorin`) em Portfólio 50/50 (`50% [BROWSE]` MoFu para donos de clínica/empresa + `50% [BOFU]` Search)**, usando `/diagnostico/` como isca de filtro anti-curiosos e Tela Final para `ioQjVs2pO5A`. Manter Bing Ads, Meta frio, *Dream 100* e *Seinfeld* em espera até validar o núcleo.
  - **Posicionamento Anti-Hype:** Na copy, vendas e produto, priorizar **infraestrutura operacional anti-prejuízo** (Confirmação D-1, resposta imediata fora do horário, multi-atendimento no mesmo número, repescagem de inativos) acima do rótulo genérico de "IA".
  - **Fila de Gravação YouTube (`@RodolfoXBorin` — Packaging-First, 1 vídeo/semana pós-3 Shorts de `ioQjVs2pO5A`):**
    - `P0`: **1.** `Secretária IA no WhatsApp: Vale a Pena? (Demo Real 2026)` (56c → `/assistente-virtual-whatsapp/`) · **2. `[BROWSE — Gravação 09/12]`** `O Erro no WhatsApp Que Está Banindo Empresas` (44c → `/diagnostico/`, ângulo empresário anti-dev cobrindo QR Code vs API Oficial + Coexistência + 1.000 msgs grátis/mês; 3 thumbs prontas em `05-finais/`: publicar solo com `video2_varC_wildcard3d.jpg` [`NÚMERO BLOQUEADO`, Arquétipo 5 `@AIEdgeHQ`], reservas `video2_varA_alerta.jpg` e `video2_varB_comparativo.jpg` para Test & Compare `>= 500` impressões) · **3.** `Confirmação de Consulta no WhatsApp: Zere Faltas com IA` (55c → `/diagnostico/`) · **4.** `Melhor CRM para WhatsApp com IA (Sem Extensão e Sem Ban)` (56c → `/assistente-virtual-whatsapp/`).
    - `P1`: **5.** `Multi-Atendimento no WhatsApp: Equipe + IA no Mesmo Número` (58c) · **6.** `Secretária CLT vs Secretária IA no WhatsApp: A Conta Real` (57c) · **7.** `Por Que o Chatbot de Botão Morreu (E o Que Vende em 2026)` (57c).
    - `P2` + Tráfego Pago: **8.** `Como Recuperar Pacientes Inativos no WhatsApp Sem Spam` (54c) · **9.** `Sistema para Clínica vs CRM no WhatsApp: Onde Você Perde` (56c) · **10. `[NÃO LISTADO]`** `VSL Remarketing 90s: Lote Fundador 48h`.

---

## 5. Auditoria GA4 + Google Ads & Correção das LPs — `2026-12-14`

- **Diagnóstico do Experimento `10/12` (`f2ceec6` / `1e6d439`) em `11/12`:**
  - **GA4 (`549918092`):** Em `11/12`, após a remoção do preço (`#investimento`) e a exigência de WhatsApp obrigatório no modal com CTA `"Receber Plano e Orçamento"`, o tempo médio de engajamento (`userEngagementDuration`) do tráfego pago (`google / cpc`) em `/agente-de-ia-para-clinica/` caiu de **`81,0s` (`08/12`) e `191,3s` (`09/12`) para `22,0s`** (`66s` / `3` sessões), com `7` eventos `scroll_depth` e **`0` aberturas de modal** (`whatsapp_modal_open`).
  - **Google Ads (`302-960-2729`, campanha `24148257986`):** Termos de busca 100% limpos e fundo de funil (`ia para clínicas`, `chatbot saúde`, `secretaria de ia`, `mensagem de confirmação de consulta`), `14` cliques em 14 dias (`3` cliques em `11/12` a CPC `R$ 7,23`). Campanha pausada manualmente em `11/12 19:28`, com **`R$ 9,96`** restantes no `account_budget` `7308922049`. `postClickQualityScore` em `/agente-de-ia-para-clinica/` marcado como `BELOW_AVERAGE` e keyword `lembrete de consulta agendada` com QS `1/10`.
- **Regra Travada nas 5 LPs (Commit `14a451f` em `main`, `2026-12-14`):**
  1. **Preço Transparente Sempre Visível (`#investimento`):** `Setup Express 48h: R$ 1.000 (ancorado em R$ 1.500) + R$ 697/mês (ancorado em R$ 897, cobrado apenas no mês seguinte)` + âncora `~R$ 24/dia` vs. CLT (`R$ 2.500–3.500/mês`) + *"Chave Direta OpenAI (configurada por nós no setup, sem markup)"*. Preço visível filtra curiosos melhor do que formulário opaco.
  2. **CTA de Baixo Atrito + Objetivo Único 1-para-1:** CTA principal `"Testar a Lara Ao Vivo no WhatsApp"` + botão secundário `"Ver Investimento (R$ 1.000 + R$ 697/mês)"` no hero (sem checkouts Asaas frios competindo na LP).
  3. **Clique Direto para o WhatsApp (Sem Modal Pré-WhatsApp):** Todos os `25` CTAs *"Testar a Lara Ao Vivo no WhatsApp"* nas 5 LPs agora abrem diretamente `wa.me/5511916636535` via `data-direct-whatsapp` (disparando `whatsapp_direct_click` no GTM e preservando `[Ref: gclid_suffix]` na mensagem), eliminando atrito mobile e deixando a própria Lara qualificar o lead ao vivo; o formulário permanece apenas na isca `/diagnostico/`.
  4. **1ª Dobra Mobile Travada + Mockup por Scroll (Commit `2884e74`):** No mobile (`< 900px`), `.hero-grid > :first-child` usa `min-height: calc(100svh - 77px)` para encerrar a primeira dobra no CTA + 3 selos (`.hero-trust-row`), mantendo `#mockup-container` 100% abaixo da dobra na abertura; em `assets/lara-site.js`, a digitação do mockup só inicia via `IntersectionObserver` (`threshold: 0.3`) quando o usuário rola até ele. Validado deterministicamente por `scripts/verify-hero-lock.mjs`.
- **Próximo Passo Operacional:** Recarregar `account_budget` `7308922049`, reativar campanha `24148257986` (`DRY_RUN_VALIDATED_OK`, checksum `35f6afe1915c8e1a`) e acumular **`30–50` cliques** antes de julgar a taxa de conversão.
