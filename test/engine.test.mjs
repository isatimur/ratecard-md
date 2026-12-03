// Engine tests: validation, money and dates, rendering, direction, schema agreement.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validate, LIMITS, COUNTS, REQUIRED } from '../skills/ratecard-md/scripts/lib/validate.mjs';
import { renderCard, renderPreview } from '../skills/ratecard-md/scripts/lib/render.mjs';
import { textDir, langDir, esc } from '../skills/ratecard-md/scripts/lib/text.mjs';
import { formatMoney, moneyHtml, formatDate, isIsoDay, DEFAULT_LABELS } from '../skills/ratecard-md/scripts/lib/money.mjs';
import { PAPERS, PAPER_IDS } from '../skills/ratecard-md/scripts/lib/papers.mjs';
import { THEMES, THEME_IDS } from '../skills/ratecard-md/scripts/themes/index.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const examples = fs.readdirSync(path.join(root, 'examples')).filter((f) => f.endsWith('.json'));
const load = (f) => JSON.parse(fs.readFileSync(path.join(root, 'examples', f), 'utf8'));
const base = { name: 'Ada Lovelace', services: [{ name: 'Consulting', price: 120, unit: 'per hour' }] };
const full = load('wedding-photographer.json');

test('there are at least five examples, and every example is valid', () => {
  assert.ok(examples.length >= 5);
  for (const f of examples) assert.deepEqual(validate(load(f)).errors, [], f);
});

test('there are five themes, and the examples use all of them', () => {
  assert.equal(THEME_IDS.length, 5);
  const used = new Set(examples.map((f) => load(f).theme));
  for (const id of THEME_IDS) assert.ok(used.has(id), `no example uses ${id}`);
});

test('validate: required fields, unknown fields, limits, enums', () => {
  assert.deepEqual(validate(base).errors, []);
  assert.match(validate({ services: base.services }).errors.join(), /"name" is required/);
  assert.match(validate({ name: 'x' }).errors.join(), /at least one entry/);
  assert.match(validate({ ...base, colour: 'red' }).errors.join(), /unknown field "colour"/);
  assert.match(validate({ ...base, name: 'x'.repeat(61) }).errors.join(), /61 characters; the limit is 60/);
  assert.match(validate({ ...base, theme: 'neon' }).errors.join(), /"theme" is "neon"/);
  assert.match(validate({ ...base, paper: 'a3' }).errors.join(), /"paper" is "a3"/);
  assert.match(validate({ ...base, lang: 'english!' }).errors.join(), /"lang"/);
  assert.match(validate({ ...base, currency: 'usd' }).errors.join(), /three-letter code/);
  assert.match(validate({ ...base, locale: 'not a locale' }).errors.join(), /"locale"/);
  assert.match(validate({ ...base, intro: 5 }).errors.join(), /"intro" must be text/);
  assert.match(validate([]).errors.join(), /one JSON object/);
  assert.match(validate(null).errors.join(), /one JSON object/);
});

test('validate: packages, services, terms and contact', () => {
  const pkg = (p) => validate({ name: 'A', packages: [{ name: 'One', price: 10, ...p }] }).errors.join();
  assert.equal(pkg({}), '');
  assert.match(pkg({ price: undefined }), /packages\[0\]: "price" is required/);
  assert.match(pkg({ price: -1 }), /0 or more/);
  assert.match(pkg({ price: 'x'.repeat(25) }), /the limit is 24/);
  assert.match(pkg({ price: true }), /number or short text/);
  assert.match(pkg({ features: 'a' }), /list of text/);
  assert.match(pkg({ features: Array(9).fill('a') }), /limit is 8/);
  assert.match(pkg({ features: [''] }), /features\[0\]/);
  assert.match(pkg({ highlight: 'yes' }), /true or false/);
  assert.match(pkg({ colour: 'red' }), /unknown field "colour"/);
  const two = validate({ name: 'A', packages: [{ name: 'a', price: 1, highlight: true }, { name: 'b', price: 2, highlight: true }] });
  assert.match(two.errors.join(), /only one package/);
  assert.match(validate({ name: 'A', packages: Array(5).fill({ name: 'a', price: 1 }) }).errors.join(), /limit is 4/);
  assert.match(validate({ ...base, services: [{ name: 'x' }] }).errors.join(), /services\[0\]: "price" is required/);
  assert.match(validate({ ...base, addons: [7] }).errors.join(), /addons\[0\]: must be an object/);
  assert.match(validate({ ...base, terms: { valid_until: '2027-02-30' } }).errors.join(), /real date/);
  assert.match(validate({ ...base, terms: { notes: 'x' } }).errors.join(), /list of text/);
  assert.match(validate({ ...base, terms: { colour: 1 } }).errors.join(), /terms: unknown field/);
  assert.match(validate({ ...base, contact: { email: 5 } }).errors.join(), /contact: "email" must be text/);
  assert.match(validate({ ...base, labels: { packages: '' } }).errors.join(), /labels: "packages"/);
  assert.match(validate({ ...base, labels: { bogus: 'x' } }).errors.join(), /labels: unknown field/);
});

test('validate: warnings guide a thin card, and a full card has none', () => {
  assert.deepEqual(validate(full).warnings, []);
  const w = validate(base).warnings.join('\n');
  assert.match(w, /no "terms"/);
  assert.match(w, /no "contact"/);
});

test('limits count characters, not UTF-16 units', () => {
  assert.deepEqual(validate({ ...base, role: '🌱'.repeat(60) }).errors, []);
  assert.equal(validate({ ...base, role: '🌱'.repeat(61) }).errors.length, 1);
});

test('the skill copy of the schema matches schema/, and both match the engine', () => {
  const a = fs.readFileSync(path.join(root, 'schema/ratecard-md.schema.json'), 'utf8');
  const b = fs.readFileSync(path.join(root, 'skills/ratecard-md/schema.json'), 'utf8');
  assert.equal(b, a, 'copy schema/ratecard-md.schema.json to skills/ratecard-md/schema.json');
  const s = JSON.parse(a);
  assert.deepEqual(s.properties.theme.enum, THEME_IDS);
  assert.deepEqual(s.properties.paper.enum, PAPER_IDS);
  assert.deepEqual(s.required, REQUIRED);
  for (const k of Object.keys(LIMITS.top)) assert.equal(s.properties[k].maxLength, LIMITS.top[k], k);
  const pk = s.properties.packages.items.properties;
  for (const k of ['name', 'blurb', 'unit', 'badge']) assert.equal(pk[k].maxLength, LIMITS.package[k], `package ${k}`);
  assert.equal(pk.features.items.maxLength, LIMITS.package.feature);
  assert.equal(pk.features.maxItems, COUNTS.features);
  assert.equal(s.properties.packages.maxItems, COUNTS.packages);
  assert.equal(s.properties.services.maxItems, COUNTS.services);
  assert.equal(s.properties.addons.maxItems, COUNTS.addons);
  for (const k of Object.keys(LIMITS.contact)) assert.equal(s.properties.contact.properties[k].maxLength, LIMITS.contact[k], `contact ${k}`);
  assert.deepEqual(Object.keys(s.properties.labels.properties), Object.keys(DEFAULT_LABELS));
});

test('money: symbols, separators and decimals follow the locale', () => {
  assert.equal(formatMoney(1800, 'USD', 'en-US'), '$1,800');
  assert.equal(formatMoney(0.45, 'GBP', 'en-GB'), '£0.45');
  assert.match(formatMoney(2200, 'EUR', 'de-DE'), /^2\.200\s€$/);
  assert.match(formatMoney(640, 'BRL', 'pt-BR'), /^R\$\s640$/);
  assert.equal(formatMoney(1450, 'JPY', 'ja-JP'), '￥1,450');
  assert.match(moneyHtml(1800, 'EUR', 'en-IE'), /<span class="amt" dir="auto"><span class="cur">€<\/span>1,800<\/span>/);
  assert.match(moneyHtml('On request'), /amt-text.*On request/);
  assert.match(moneyHtml('<b>', 'USD', 'en'), /&lt;b&gt;/);
});

test('dates: long form in the locale; only real days pass', () => {
  assert.equal(formatDate('2027-06-30', 'en-GB'), '30 June 2027');
  assert.equal(formatDate('2027-06-30', 'en-US'), 'June 30, 2027');
  assert.equal(formatDate('2027-12-31', 'de-DE'), '31. Dezember 2027');
  assert.ok(isIsoDay('2028-02-29'));
  assert.ok(!isIsoDay('2027-02-29'));
  assert.ok(!isIsoDay('30/06/2027'));
  assert.ok(!isIsoDay(20270630));
});

test('render: one card, the right page size, theme CSS, fit script', () => {
  for (const theme of THEME_IDS) {
    for (const paper of PAPER_IDS) {
      const html = renderCard(full, { theme, paper });
      const p = PAPERS[paper];
      assert.match(html, new RegExp(`@page\\{size:${p.w}${p.unit} ${p.h}${p.unit};margin:0\\}`));
      assert.equal((html.match(/<article class="card /g) || []).length, 1);
      assert.match(html, new RegExp(`theme-${theme} fmt-${p.kind} orient-${p.orient}`));
      assert.match(html, /data-fit="pending"/);
      assert.match(html, /<title>Odette Brandvold · Rates for 2027<\/title>/);
    }
  }
});

test('render: packages, services, add-ons, terms and contact all appear', () => {
  const html = renderCard(full, { theme: 'editorial' });
  assert.equal((html.match(/<div class="pkg[ "]/g) || []).length, 3);
  assert.equal((html.match(/<div class="pkg is-hl">/g) || []).length, 1);
  assert.match(html, /<p class="pkg-badge" dir="auto">Most booked<\/p>/);
  assert.equal((html.match(/<li class="svc"/g) || []).length, 4);
  assert.equal((html.match(/<li class="svc add"/g) || []).length, 3);
  assert.match(html, /<time datetime="2027-06-30">30 June 2027<\/time>/);
  assert.match(html, /class="ct ct-email" dir="ltr">hello@odette-brandvold\.example\.com/);
  assert.match(html, /<span class="cur">£<\/span>2,900/);
  assert.match(html, /per session/);
  assert.match(html, /Get in touch/);
});

test('render: a card with only services, and a "from" price, still renders', () => {
  const html = renderCard({ name: 'Ada', services: [{ name: 'Audit', price: 90, from: true }, { name: 'Talk', price: 'On request' }] });
  assert.doesNotMatch(html, /<section class="sec sec-(packages|terms)|<footer/);
  assert.match(html, /<span class="from" dir="auto">from<\/span>/);
  assert.match(html, /amt-text/);
});

test('render: labels override the fixed words', () => {
  const html = renderCard({ ...base, labels: { services: 'Dienste', rate_card: 'Preise' } });
  assert.match(html, />Dienste</);
  assert.match(html, />Preise</);
  assert.match(renderCard(base), />Rate card</);
});

test('render: options override the document; unknown theme throws', () => {
  assert.match(renderCard({ ...base, theme: 'noir' }), /theme-noir/);
  assert.match(renderCard({ ...base, theme: 'noir' }, { theme: 'pastel' }), /class="card theme-pastel/);
  assert.throws(() => renderCard(base, { theme: 'neon' }), /unknown theme/);
  assert.throws(() => renderCard(base, { paper: 'a3' }), /unknown paper/);
  assert.doesNotMatch(renderCard(base, { webfonts: false }), /fonts\.googleapis/);
  assert.match(renderCard(base), /fonts\.googleapis/);
});

test('preview: one card per theme, with labels', () => {
  const html = renderPreview(full);
  assert.equal((html.match(/<figure class="preview">/g) || []).length, THEME_IDS.length);
  for (const id of THEME_IDS) assert.match(html, new RegExp(`${id} <span>· ${esc(THEMES[id].label)}`));
  assert.equal((renderPreview(full, { themes: ['noir'] }).match(/<figure/g) || []).length, 1);
  assert.match(renderPreview(full, { themes: ['noir'], paper: 'social' }), /class="card theme-noir fmt-compact orient-portrait zoomed"/);
});

test('compact formats say so, and pages do not', () => {
  assert.match(renderCard(full, { paper: 'social' }), /fmt-compact orient-portrait/);
  assert.match(renderCard(full, { paper: 'slide' }), /fmt-compact orient-landscape/);
  assert.match(renderCard(full, { paper: 'letter' }), /fmt-page orient-portrait/);
});

test('right-to-left and non-Latin text', () => {
  assert.equal(textDir('مرحبا'), 'rtl');
  assert.equal(textDir('שלום'), 'rtl');
  assert.equal(textDir('123 hello'), 'ltr');
  assert.equal(textDir('123'), 'auto');
  assert.equal(langDir('ar'), 'rtl');
  assert.equal(langDir('fa-IR'), 'rtl');
  assert.equal(langDir('pt-BR'), 'ltr');
  const ar = load('arabic-translator.json');
  assert.deepEqual(validate(ar).errors, []);
  const html = renderCard(ar);
  assert.match(html, /<html lang="ar" dir="rtl"/);
  assert.match(html, /<h1 class="card-title" dir="auto">ليلى الفارس<\/h1>/);
  assert.match(html, /:dir\(rtl\)/);
  const jp = renderCard({ name: '桜井スタジオ', role: '写真家', services: [{ name: '撮影', price: 30000, unit: '1時間' }], currency: 'JPY', locale: 'ja-JP', lang: 'ja' });
  assert.match(jp, /桜井スタジオ/);
  assert.match(jp, /<html lang="ja" dir="ltr"/);
  const ru = renderCard({ name: 'Анна Петрова', services: [{ name: 'Консультация', price: 3500, unit: 'за час' }], currency: 'RUB', locale: 'ru-RU', lang: 'ru' });
  assert.match(ru, /Консультация/);
  assert.match(ru, /3\s500/);
  const he = renderCard({ name: 'דנה כהן', services: [{ name: 'ייעוץ', price: 400 }], currency: 'ILS', locale: 'he-IL', lang: 'he' });
  assert.match(he, /<html lang="he" dir="rtl"/);
});

test('every theme has an id, label, mood, fonts and scoped CSS', () => {
  for (const [id, t] of Object.entries(THEMES)) {
    assert.equal(t.id, id);
    for (const k of ['label', 'mood', 'css']) assert.equal(typeof t[k], 'string', `${id}.${k}`);
    assert.ok(Array.isArray(t.fonts) && t.fonts.length >= 1);
    for (const rule of t.css.split('}').map((r) => r.trim()).filter(Boolean)) {
      assert.match(rule, new RegExp(`^\\.theme-${id}`), `${id}: scope every rule to .theme-${id}: ${rule.slice(0, 60)}`);
    }
  }
});
