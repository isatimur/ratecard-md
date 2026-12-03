# Changelog

All notable changes to this project are listed here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.0] - 2026-12-03

First release.

### Added

- Agent skill `ratecard-md` for Claude Code, Cursor, Codex and other agents. The skill asks for missing prices and terms, writes a JSON file, validates it, shows theme previews and renders the card.
- Zero-dependency Node CLI (Node 20 or newer) with the commands `validate`, `render`, `preview`, `pdf`, `png` and `themes`.
- Rate card model: tiered packages with one highlighted tier, a la carte services with units, add-ons, terms with a valid-until date, and contact.
- Four formats: A4, US Letter, a 1080 x 1350 social image and a 16:9 slide. The text fits the page.
- Currency and locale formatting with Intl, and label overrides for other languages.
- Five themes: `editorial`, `pastel`, `blueprint`, `noir` and `sticker`.
- Right-to-left pages for Arabic, Hebrew, Persian and Urdu. All user text is escaped.
- Six fictional examples and a website built from real engine output.

[Unreleased]: https://github.com/isatimur/ratecard-md/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/isatimur/ratecard-md/releases/tag/v0.1.0
