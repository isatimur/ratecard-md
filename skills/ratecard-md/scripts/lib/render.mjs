// Render a rate card document to one self-contained HTML file.
// The output is print-ready: @page matches the format, and a small inline
// script shrinks the text until it fits (data-fit="ok" on <html>).

import { esc, langDir } from './text.mjs';
import { PAPERS, DEFAULT_PAPER, dim } from './papers.mjs';
import { THEMES, THEME_IDS, DEFAULT_THEME } from '../themes/index.mjs';
import { labelsOf, moneyHtml, formatDate, localeOf } from './money.mjs';

const BASE_CSS = `
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact;-webkit-text-size-adjust:100%}
body{background:#d9d9d6;min-height:100vh;display:flex;flex-wrap:wrap;gap:40px;justify-content:center;align-items:flex-start;padding:40px 16px}
.card{position:relative;flex:none;width:var(--w);height:var(--h);overflow:hidden;display:flex;flex-direction:column;line-height:1.38;
  font-size:calc(var(--u) * var(--base) * var(--scale, 1));box-shadow:0 1px 2px rgba(0,0,0,.08),0 14px 36px rgba(0,0,0,.14);overflow-wrap:anywhere}
.card-head{flex:none}
.card-body{flex:1 1 auto;min-height:0;overflow:hidden;display:flex;flex-direction:column;justify-content:space-between;gap:1.6em}
.card-foot{flex:none}
.sec{min-width:0}
.sec-no{display:none}
.pkgs{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:1em;align-items:stretch}
.pkg{min-width:0;position:relative}
.pkg-feat,.svc-list{list-style:none}
.pkg-feat li{position:relative;padding-inline-start:1.3em}
.pair{display:grid;grid-template-columns:var(--pair);gap:2em;align-items:start}
.svc{display:flex;align-items:baseline;gap:.6em}
.svc-main{flex:0 1 auto;min-width:0}
.svc-name,.svc-note{display:block}
.svc-dots{display:none}
.svc-price{flex:none;margin-inline-start:auto;text-align:end;white-space:nowrap}
.amt{unicode-bidi:isolate}
.unit,.from{display:inline-block}
.terms{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.8em 2em}
.term{min-width:0}
.term-wide{grid-column:1/-1}
.term ul{list-style:none}
.card-foot{display:flex;flex-wrap:wrap;align-items:baseline;gap:.3em 1.6em}
.ct{unicode-bidi:isolate}
.fmt-compact .svc-note,.fmt-compact .term-extra{display:none}
.fmt-compact .pkg-feat li:nth-child(n+4){display:none}
.fmt-compact .card-intro{display:none}
.card:dir(rtl) *{letter-spacing:0!important;text-transform:none!important;font-style:normal!important}
.orient-landscape .card-body{display:grid;grid-template-columns:var(--lower);grid-template-rows:auto auto;align-content:space-between;gap:1.3em 2.4em}
.orient-landscape .sec-packages{grid-column:1/-1}
.orient-landscape .pair{display:contents}
.orient-landscape .terms{grid-template-columns:minmax(0,1fr)}
.preview{display:flex;flex-direction:column;align-items:center;gap:12px}
.preview figcaption{font:500 14px/1.3 system-ui,-apple-system,"Segoe UI",sans-serif;color:#26282c}
.preview figcaption span{color:#5f6368;font-weight:400}
.preview .zoomed{zoom:.5}
@media print{
  html,body{width:var(--page-w);height:var(--page-h)}
  body{background:none;padding:0;display:block;min-height:0}
  .card{box-shadow:none}
}`;

// Fit the card text to the page: start large, then shrink in small steps until
// the body fits, so short cards fill the page and long cards still fit.
// Runs again after web fonts load and before printing. Sets data-fit on <html>.
const FIT_SCRIPT = `(function(){function over(b){return b.scrollHeight>b.clientHeight+1;}function fit(){var bad=0;document.querySelectorAll('.card').forEach(function(c){var b=c.querySelector('.card-body');var s=1.36;c.style.setProperty('--scale',String(s));while(b&&over(b)&&s>0.5){s=Math.round((s-0.02)*100)/100;c.style.setProperty('--scale',String(s));}c.setAttribute('data-scale',String(s));if(b&&over(b))bad++;});document.documentElement.setAttribute('data-fit',bad?'overflow':'ok');}
fit();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);addEventListener('load',fit);addEventListener('beforeprint',fit);})();`;

function pickTheme(id) {
  const theme = THEMES[id];
  if (!theme) throw new Error(`unknown theme "${id}"; use one of: ${THEME_IDS.join(', ')}`);
  return theme;
}

function pickPaper(id) {
  const paper = PAPERS[id];
  if (!paper) throw new Error(`unknown paper "${id}"; use one of: ${Object.keys(PAPERS).join(', ')}`);
  return paper;
}

function fontLink(themes) {
  const families = [...new Set(themes.flatMap((t) => t.fonts || []))];
  if (!families.length) return '';
  return `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${families.map((f) => `family=${f}`).join('&amp;')}&amp;display=swap">`;
}

const nonEmpty = (v) => typeof v === 'string' && v.trim() !== '';

/** The price block: an optional "from", the amount and an optional unit. */
function priceHtml(item, ctx) {
  return `${item.from ? `<span class="from" dir="auto">${esc(ctx.L.from)}</span> ` : ''}${moneyHtml(item.price, ctx.currency, ctx.locale)}${nonEmpty(item.unit) ? ` <span class="unit" dir="auto">${esc(item.unit)}</span>` : ''}`;
}

function packageHtml(p, ctx) {
  const features = (p.features || []).map((f) => `<li dir="auto">${esc(f)}</li>`).join('');
  return `<div class="pkg${p.highlight ? ' is-hl' : ''}">
${nonEmpty(p.badge) ? `<p class="pkg-badge" dir="auto">${esc(p.badge)}</p>` : ''}<h3 class="pkg-name" dir="auto">${esc(p.name)}</h3>
${nonEmpty(p.blurb) ? `<p class="pkg-blurb" dir="auto">${esc(p.blurb)}</p>` : ''}<p class="pkg-price">${priceHtml(p, ctx)}</p>
${features ? `<ul class="pkg-feat">${features}</ul>` : ''}</div>`;
}

function lineHtml(s, ctx, extra = '') {
  return `<li class="svc${extra}"><span class="svc-main"><span class="svc-name" dir="auto">${esc(s.name)}</span>${nonEmpty(s.note) ? `<span class="svc-note" dir="auto">${esc(s.note)}</span>` : ''}</span><span class="svc-dots" aria-hidden="true"></span><span class="svc-price">${priceHtml(s, ctx)}</span></li>`;
}

function termsHtml(t, ctx) {
  const rows = [];
  for (const key of ['deposit', 'revisions', 'turnaround']) {
    if (nonEmpty(t[key])) rows.push(`<div class="term term-${key}"><dt>${esc(ctx.L[key])}</dt><dd dir="auto">${esc(t[key])}</dd></div>`);
  }
  if (t.valid_until) {
    rows.push(`<div class="term term-valid"><dt>${esc(ctx.L.valid_until)}</dt><dd><time datetime="${esc(t.valid_until)}">${esc(formatDate(t.valid_until, ctx.locale))}</time></dd></div>`);
  }
  for (const key of ['payment', 'cancellation']) {
    if (nonEmpty(t[key])) rows.push(`<div class="term term-extra term-${key}"><dt>${esc(ctx.L[key])}</dt><dd dir="auto">${esc(t[key])}</dd></div>`);
  }
  if (Array.isArray(t.notes) && t.notes.length) {
    rows.push(`<div class="term term-extra term-wide term-notes"><dt>${esc(ctx.L.notes)}</dt><dd><ul>${t.notes.map((n) => `<li dir="auto">${esc(n)}</li>`).join('')}</ul></dd></div>`);
  }
  return rows.length ? `<dl class="terms">${rows.join('')}</dl>` : '';
}

function contactHtml(c, ctx) {
  if (!c) return '';
  const items = [];
  if (nonEmpty(c.name)) items.push(`<span class="ct ct-name" dir="auto">${esc(c.name)}</span>`);
  for (const key of ['email', 'phone', 'web', 'handle']) {
    if (nonEmpty(c[key])) items.push(`<span class="ct ct-${key}" dir="ltr">${esc(c[key])}</span>`);
  }
  if (nonEmpty(c.location)) items.push(`<span class="ct ct-location" dir="auto">${esc(c.location)}</span>`);
  return items.length ? `<footer class="card-foot"><span class="foot-h" dir="auto">${esc(ctx.L.contact)}</span>${items.join('')}</footer>` : '';
}

/** One card. Every user string is escaped here or in the helpers above. */
function card(doc, theme, paper, { zoomed = false } = {}) {
  const locale = localeOf(doc);
  const ctx = { L: labelsOf(doc), currency: doc.currency || 'USD', locale };
  const packages = Array.isArray(doc.packages) ? doc.packages : [];
  const services = Array.isArray(doc.services) ? doc.services : [];
  const addons = Array.isArray(doc.addons) ? doc.addons : [];
  const terms = doc.terms ? termsHtml(doc.terms, ctx) : '';

  let n = 0;
  const heading = (key) => `<h2 class="sec-h"><span class="sec-no">${String(++n).padStart(2, '0')}</span><span class="sec-t">${esc(ctx.L[key])}</span></h2>`;
  const sections = [];
  if (packages.length) {
    sections.push(`<section class="sec sec-packages">${heading('packages')}<div class="pkgs" style="--n:${packages.length}">${packages.map((p) => packageHtml(p, ctx)).join('\n')}</div></section>`);
  }
  const pair = [];
  if (services.length) pair.push(`<section class="sec sec-services">${heading('services')}<ul class="svc-list">${services.map((s) => lineHtml(s, ctx)).join('')}</ul></section>`);
  if (addons.length) pair.push(`<section class="sec sec-addons">${heading('addons')}<ul class="svc-list">${addons.map((s) => lineHtml(s, ctx, ' add')).join('')}</ul></section>`);
  if (pair.length) sections.push(`<div class="pair">${pair.join('')}</div>`);
  if (terms) sections.push(`<section class="sec sec-terms">${heading('terms')}${terms}</section>`);

  const lower = [services.length && '1.5fr', addons.length && '1fr', terms && '1.1fr'].filter(Boolean).join(' ') || '1fr';
  const pairCols = services.length && addons.length ? '1.55fr 1fr' : '1fr';
  const style = `--w:${dim(paper, paper.w)};--h:${dim(paper, paper.h)};--u:${dim(paper, +(paper.w / 100).toFixed(4))};--base:${paper.base};--pair:${pairCols};--lower:${lower}`;
  const cls = `card theme-${theme.id} fmt-${paper.kind} orient-${paper.orient}${zoomed ? ' zoomed' : ''}`;
  return `<article class="${cls}" style="${style}">
<header class="card-head">${nonEmpty(doc.role) ? `<p class="card-kicker" dir="auto">${esc(doc.role)}</p>` : ''}<h1 class="card-title" dir="auto">${esc(doc.name)}</h1>
<p class="card-doc" dir="auto">${esc(nonEmpty(doc.title) ? doc.title : ctx.L.rate_card)}</p>${nonEmpty(doc.intro) ? `<p class="card-intro" dir="auto">${esc(doc.intro)}</p>` : ''}</header>
<div class="card-body">${sections.join('\n')}</div>
${contactHtml(doc.contact, ctx)}
</article>`;
}

function page({ doc, themes, paper, body, webfonts }) {
  const lang = doc.lang || 'en';
  return `<!doctype html>
<html lang="${esc(lang)}" dir="${langDir(lang)}" data-fit="pending">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(doc.name)}${doc.title ? ` · ${esc(doc.title)}` : ''}</title>
${webfonts ? fontLink(themes) : ''}
<style>
@page{size:${dim(paper, paper.w)} ${dim(paper, paper.h)};margin:0}
:root{--page-w:${dim(paper, paper.w)};--page-h:${dim(paper, paper.h)}}
${BASE_CSS}
${themes.map((t) => t.css).join('\n')}
</style>
</head>
<body>
${body}
<script>${FIT_SCRIPT}</script>
</body>
</html>
`;
}

/** Render one rate card. Options override the document's theme and paper. */
export function renderCard(doc, { theme, paper, webfonts = true } = {}) {
  const t = pickTheme(theme || doc.theme || DEFAULT_THEME);
  const p = pickPaper(paper || doc.paper || DEFAULT_PAPER);
  return page({ doc, themes: [t], paper: p, body: card(doc, t, p), webfonts });
}

/** Render the same card in several themes side by side, for the user to pick one. */
export function renderPreview(doc, { themes = THEME_IDS, paper, webfonts = true } = {}) {
  const list = themes.map(pickTheme);
  const p = pickPaper(paper || doc.paper || DEFAULT_PAPER);
  const body = list
    .map((t) => `<figure class="preview">${card(doc, t, p, { zoomed: p.unit === 'px' })}<figcaption>${esc(t.id)} <span>· ${esc(t.label)}</span></figcaption></figure>`)
    .join('\n');
  return page({ doc, themes: list, paper: p, body, webfonts });
}
