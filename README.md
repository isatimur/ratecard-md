# ratecard-md

[![CI](https://github.com/isatimur/ratecard-md/actions/workflows/ci.yml/badge.svg)](https://github.com/isatimur/ratecard-md/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Release](https://img.shields.io/github/v/release/isatimur/ratecard-md)](https://github.com/isatimur/ratecard-md/releases)
[![Website](https://img.shields.io/badge/site-isatimur.github.io-17181b)](https://isatimur.github.io/ratecard-md/)

Turn a short JSON file into a rate card that makes your prices look considered.

![Three sample rate cards in the editorial, pastel and sticker themes](site/shots/pastel.jpg)

ratecard-md is an agent skill for Claude Code, Cursor, Codex and other coding agents, with a zero-dependency Node CLI. Website: https://isatimur.github.io/ratecard-md/

## What it does

- Turns your packages, services, add-ons, terms and contact into one JSON file, and the JSON into one designed HTML page.
- Makes A4 or US Letter for print, a 1080 x 1350 social image, and a 16:9 slide.
- Formats money and dates for any currency and locale.
- Ships five themes, each with its own type and layout.
- Escapes all user text, and sets right-to-left pages for Arabic, Hebrew, Persian and Urdu.
- Runs on Node 20 or newer with no dependencies. Playwright is optional, for PDF and PNG.

## Install

Claude Code:

```text
/plugin marketplace add isatimur/ratecard-md
/plugin install ratecard-md@ratecard-md
```

Cursor, Codex and other agents ([skills.sh](https://skills.sh)):

```bash
npx skills add isatimur/ratecard-md
```

Command line (Node 20 or newer):

```bash
npx github:isatimur/ratecard-md render rates.json --out rates.html
```

## Ask your agent

> Make me a rate card. Three wedding photography packages, a few extras, 30% deposit.

The skill will:

1. Ask for the prices and terms it does not have yet. It never invents them.
2. Write a small JSON file next to your notes.
3. Validate it and fix every problem it finds.
4. Show your card in three themes, so you can pick one.
5. Render the page and open it for you to print, post or present.

## Themes

| | | |
| --- | --- | --- |
| ![Editorial theme](site/shots/editorial.jpg) **editorial** | ![Pastel theme](site/shots/pastel.jpg) **pastel** | ![Blueprint theme](site/shots/blueprint.jpg) **blueprint** |
| ![Noir theme](site/shots/noir.jpg) **noir** | ![Sticker theme](site/shots/sticker.jpg) **sticker** | |

More in [skills/ratecard-md/references/themes.md](skills/ratecard-md/references/themes.md).

## Use the CLI

From a clone, run `node cli/ratecard-md.mjs <command>`.

```text
ratecard-md validate <rates.json>
ratecard-md render   <rates.json> [--theme editorial|pastel|blueprint|noir|sticker] [--paper a4|letter|social|slide] [--out rates.html]
ratecard-md preview  <rates.json> [--themes a,b,c] [--paper a4] [--out previews.html]
ratecard-md pdf      <rates.html> [--out rates.pdf]    # only when Playwright is installed
ratecard-md png      <rates.html> [--out rates.png]    # only when Playwright is installed
ratecard-md themes
```

The input format is in [skills/ratecard-md/references/schema.md](skills/ratecard-md/references/schema.md) and [schema/ratecard-md.schema.json](schema/ratecard-md.schema.json). The six cards in [examples/](examples/) are fictional.

## Develop

```bash
npm test             # engine, XSS, CLI and repo tests (node --test, no dependencies)
npm run check        # manifests, versions, layout, site links, npm pack contents
npm run print-check  # every example x theme x format prints on one page (needs Playwright)
npm run site         # rebuild site/examples, site/shots and the sitemap (needs Playwright)
npm run og           # rebuild og.png, the favicons and the plugin icon (needs Playwright)
npm run shots        # screenshot the site at 1440, 768 and 390 px (needs Playwright)
```

Set `PLAYWRIGHT_PATH` if Playwright is installed where Node cannot find it. See [CONTRIBUTING.md](CONTRIBUTING.md).

## More agent skills

[presentation-md](https://github.com/isatimur/presentation-md) (slide decks), [menu-md](https://github.com/isatimur/menu-md) (menus), [invoice-md](https://github.com/isatimur/invoice-md) (invoices) and [certificate-md](https://github.com/isatimur/certificate-md) (certificates).

## License

MIT. See [LICENSE](LICENSE). Report security problems in private, as [SECURITY.md](SECURITY.md) explains.
