# Rate card JSON

One rate card is one JSON object. The JSON Schema is in [../schema.json](../schema.json). Any unknown field is an error.

## Top level

| Field | Required | Limit | What it holds |
| --- | --- | --- | --- |
| `name` | yes | 60 characters | Your name or business. The headline. |
| `role` | no | 60 | What you do. Shown above the name. |
| `title` | no | 60 | The document name, such as "Rates for 2027". Default "Rate card". |
| `intro` | no | 240 | One or two sentences. Pages show it; social and slide do not. |
| `currency` | no | | Three-letter code. Default `USD`. |
| `locale` | no | | Language tag for number and date format, such as `en-GB`, `de-DE`, `pt-BR`. Default: `lang`. |
| `lang` | no | | Page language. Default `en`. `ar`, `he`, `fa`, `ur` set the page right to left. |
| `theme` | no | | `editorial`, `pastel`, `blueprint`, `noir` or `sticker`. Default `editorial`. |
| `paper` | no | | `a4`, `letter`, `social` or `slide`. Default `a4`. |
| `labels` | no | 30 each | Replace the fixed words (see below). |
| `packages` | one of these two | up to 4 | Tiered columns. |
| `services` | | up to 12 | A la carte lines. |
| `addons` | no | up to 8 | Optional extras. |
| `terms` | no | | Deposit, revisions, turnaround and more. |
| `contact` | no | | How to book. |

At least one of `packages` or `services` must have an entry.

## Price

Every package, service and add-on has a `price`: a number in the card currency (`1450`, `0.45`), or short text up to 24 characters such as `"On request"`. Whole numbers show no decimals. Add `"from": true` to show "from" before the price.

## Package

`name` (40), `price`, and optional `blurb` (120), `unit` (24, such as "per month"), `badge` (24, such as "Most booked"), `highlight` (true for one package only), `features` (up to 8 lines of 80 characters).

## Service and add-on

`name` (60), `price`, and optional `note` (100), `unit` (24, such as "per hour"), `from`.

## Terms

`deposit`, `revisions`, `turnaround`, `payment`, `cancellation` (120 each), `valid_until` (a real date as `YYYY-MM-DD`), and `notes` (up to 4 lines of 120).

Social and slide show deposit, revisions, turnaround and valid until. Pages show everything.

## Contact

`name`, `email`, `phone`, `web`, `handle`, `location`. Plain text, not links.

## Labels

Override any of: `rate_card`, `packages`, `services`, `addons`, `terms`, `contact`, `from`, `deposit`, `revisions`, `turnaround`, `payment`, `cancellation`, `valid_until`, `notes`. Use this to write a card in another language.

## Compact formats

`social` and `slide` keep type large. They hide the intro, service notes, payment, cancellation and notes, and show the first three features of each package.

## Example

See [../../../examples/](../../../examples/) for six full cards.
