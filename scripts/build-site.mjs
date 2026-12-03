// Build the website assets from the real engine. Never hand-draw a sample.
//   site/examples/<example>-<theme>.html         every example in every theme, on A4
//   site/examples/<example>-<paper>.html         every example in its own theme, as a social image and a slide
//   site/shots/<theme>.jpg                       the example named in THEME_SHOTS, on A4; arabic.jpg for right to left
//   site/shots/social.jpg, slide.jpg             the formats, from the examples named below
//   site/sitemap.xml                             the home page plus every example page
// Run: npm run site            (shots need Playwright; skip them with --no-shots)
import { readdirSync, readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderCard } from '../skills/ratecard-md/scripts/lib/render.mjs';
import { validate } from '../skills/ratecard-md/scripts/lib/validate.mjs';
import { THEME_IDS } from '../skills/ratecard-md/scripts/themes/index.mjs';

const SITE_URL = 'https://isatimur.github.io/ratecard-md/';
const THEME_SHOTS = { editorial: 'freelance-copywriter', pastel: 'yoga-teacher', blueprint: 'recording-studio', noir: 'wedding-photographer', sticker: 'ugc-creator' };
const FORMAT_SHOTS = { social: 'ugc-creator', slide: 'wedding-photographer' };
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const site = path.join(root, 'site');
const exDir = path.join(site, 'examples');
const shotDir = path.join(site, 'shots');
rmSync(exDir, { recursive: true, force: true });
for (const d of [exDir, shotDir]) mkdirSync(d, { recursive: true });

const examples = readdirSync(path.join(root, 'examples')).filter((f) => f.endsWith('.json')).sort();
const pages = [];
const docs = {};
for (const file of examples) {
  const name = path.basename(file, '.json');
  const doc = JSON.parse(readFileSync(path.join(root, 'examples', file), 'utf8'));
  const { errors } = validate(doc);
  if (errors.length) throw new Error(`${file}: ${errors.join('; ')}`);
  docs[name] = doc;
  for (const theme of THEME_IDS) {
    const out = path.join(exDir, `${name}-${theme}.html`);
    writeFileSync(out, renderCard(doc, { theme, paper: 'a4' }));
    pages.push({ out, name, theme, paper: 'a4' });
  }
  for (const paper of ['social', 'slide']) {
    const out = path.join(exDir, `${name}-${paper}.html`);
    writeFileSync(out, renderCard(doc, { paper }));
    pages.push({ out, name, theme: doc.theme, paper });
  }
}
console.log(`rendered ${pages.length} pages into site/examples/`);

const today = new Date().toISOString().slice(0, 10);
const urls = [`  <url><loc>${SITE_URL}</loc><lastmod>${today}</lastmod></url>`]
  .concat(pages.map((p) => `  <url><loc>${SITE_URL}examples/${path.basename(p.out)}</loc></url>`));
writeFileSync(
  path.join(site, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
);
console.log(`wrote site/sitemap.xml: ${urls.length} URLs`);

if (!process.argv.includes('--no-shots')) {
  const { loadPlaywright, openCard } = await import('./load-playwright.mjs');
  const { chromium } = loadPlaywright();
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1700, height: 1500 }, deviceScaleFactor: 1.6 });
  const shoot = async (p, target) => {
    await openCard(page, p.out);
    const fit = await page.evaluate(() => document.documentElement.dataset.fit);
    if (fit !== 'ok') throw new Error(`${p.out}: the text does not fit the page`);
    await (await page.$('.card')).screenshot({ path: target, type: 'jpeg', quality: 84 });
    console.log(`shot ${path.relative(root, target)}`);
  };
  // One A4 shot per theme, from the example named for it, plus the right-to-left example.
  for (const [theme, name] of Object.entries(THEME_SHOTS)) {
    if (!docs[name]) throw new Error(`no example named ${name}`);
    await shoot(pages.find((p) => p.name === name && p.theme === theme && p.paper === 'a4'), path.join(shotDir, `${theme}.jpg`));
  }
  await shoot(pages.find((p) => p.name === 'arabic-translator' && p.theme === 'editorial' && p.paper === 'a4'), path.join(shotDir, 'arabic.jpg'));
  for (const [paper, name] of Object.entries(FORMAT_SHOTS)) {
    await shoot(pages.find((p) => p.name === name && p.paper === paper), path.join(shotDir, `${paper}.jpg`));
  }
  await browser.close();
}
