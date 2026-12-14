#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const errors = [];

function read(relPath) {
  return fs.readFileSync(path.join(root, relPath), 'utf8');
}

// 1. Verificar CSS: trava de 1a dobra mobile (< 900px) sem vazar mockup
const css = read('assets/lara-design.css');
const mobileHeroBlockMatch = css.match(/@media\s*\(max-width:\s*899px\)\s*\{[\s\S]*?\.hero-grid\s*>\s*:first-child\s*\{([\s\S]*?)\}/);
if (!mobileHeroBlockMatch) {
  errors.push('CSS: bloco @media (max-width: 899px) .hero-grid > :first-child não encontrado.');
} else {
  const block = mobileHeroBlockMatch[1];
  if (!/min-height:\s*calc\(100svh\s*-\s*77px\)/.test(block)) {
    errors.push('CSS: .hero-grid > :first-child em @media (max-width: 899px) deve ter min-height: calc(100svh - 77px).');
  }
  if (!/justify-content:\s*center/.test(block)) {
    errors.push('CSS: .hero-grid > :first-child em @media (max-width: 899px) deve ter justify-content: center.');
  }
}

// Garantir que @media (max-width: 639px) não reduza gap abaixo de 32px
const smallMobileMatch = css.match(/@media\s*\(max-width:\s*639px\)\s*\{[\s\S]*?\.hero-grid\s*\{([\s\S]*?)\}/);
if (smallMobileMatch && /gap:\s*([0-9]+)px/.test(smallMobileMatch[1])) {
  const gapPx = Number(smallMobileMatch[1].match(/gap:\s*([0-9]+)px/)[1]);
  if (gapPx < 32) {
    errors.push(`CSS: @media (max-width: 639px) .hero-grid gap (${gapPx}px) está menor que 32px e pode vazar o mockup.`);
  }
}

// 2. Verificar JS: animacao do mockup so inicia com IntersectionObserver (sem disparo antecipado)
const js = read('assets/lara-site.js');
const initChatMatch = js.match(/function\s+initChatMockup\(\)\s*\{([\s\S]*?)\n  \}/);
if (!initChatMatch) {
  errors.push('JS: função initChatMockup() não encontrada em assets/lara-site.js.');
} else {
  const fnBody = initChatMatch[1];
  if (/getBoundingClientRect\(\)/.test(fnBody)) {
    errors.push('JS: initChatMockup() não deve usar getBoundingClientRect() para disparar animação antes do scroll.');
  }
  if (!/new\s+IntersectionObserver/.test(fnBody) || !/threshold:\s*0\.3/.test(fnBody)) {
    errors.push('JS: initChatMockup() deve usar IntersectionObserver com threshold: 0.3.');
  }
}

// 3. Verificar as 5 LPs: compartilham hero-section, hero-grid, #mockup-container, CSS/JS e estão sem modal
const lps = [
  'index.html',
  'agente-de-ia-para-clinica/index.html',
  'assistente-virtual-whatsapp/index.html',
  'chatbot-para-clinicas/index.html',
  'chatbot-saude/index.html',
];

for (const lp of lps) {
  const html = read(lp);
  if (!html.includes('class="hero-section')) errors.push(`${lp}: falta .hero-section.`);
  if (!html.includes('hero-grid')) errors.push(`${lp}: falta .hero-grid.`);
  if (!html.includes('id="mockup-container"')) errors.push(`${lp}: falta #mockup-container.`);
  if (!html.includes('lara-design.css')) errors.push(`${lp}: não carrega lara-design.css.`);
  if (!html.includes('lara-site.js')) errors.push(`${lp}: não carrega lara-site.js.`);
  if (html.includes('lara-lead-modal') || html.includes('data-open-lead-modal')) {
    errors.push(`${lp}: regressão detectada — modal pré-WhatsApp presente.`);
  }
}

if (errors.length > 0) {
  console.error('❌ Falha na trava determinística da Hero / LPs:');
  for (const err of errors) console.error(`  - ${err}`);
  process.exit(1);
}

console.log('✅ Trava da Hero Mobile + Mockup por Scroll + LPs sem modal verificada em todas as 5 páginas.');
