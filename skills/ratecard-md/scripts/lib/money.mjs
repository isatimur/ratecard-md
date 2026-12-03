// Money, dates and the fixed words on the card. All formatting uses Intl,
// so a price reads the way people read it in their own country.

import { esc } from './text.mjs';

export const DEFAULT_LABELS = {
  rate_card: 'Rate card',
  packages: 'Packages',
  services: 'Services',
  addons: 'Add-ons',
  terms: 'Terms',
  contact: 'Get in touch',
  from: 'from',
  deposit: 'Deposit',
  revisions: 'Revisions',
  turnaround: 'Turnaround',
  payment: 'Payment',
  cancellation: 'Cancellation',
  valid_until: 'Valid until',
  notes: 'Notes',
};
export const LABEL_KEYS = Object.keys(DEFAULT_LABELS);

/** Fixed words for the card: the defaults, then any the document overrides. */
export function labelsOf(doc) {
  return { ...DEFAULT_LABELS, ...(doc.labels || {}) };
}

/** Whole amounts show no decimals; amounts with cents show two. */
function formatter(currency, locale, amount) {
  const whole = Number.isInteger(amount);
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: 2,
  });
}

/** The locale for number and date format: the document's own, else its language, else "en". */
export function localeOf(doc) {
  for (const tag of [doc.locale, doc.lang]) {
    try {
      if (typeof tag === 'string' && Intl.getCanonicalLocales(tag).length) return tag;
    } catch {
      /* try the next one */
    }
  }
  return 'en';
}

/** Plain text price, such as "EUR 1,800". Used by tests and the CLI. */
export function formatMoney(amount, currency = 'USD', locale = 'en') {
  return formatter(currency, locale, amount).format(amount);
}

/** HTML price. The currency symbol gets its own span so themes can size it. */
export function moneyHtml(amount, currency = 'USD', locale = 'en') {
  if (typeof amount === 'string') return `<span class="amt amt-text" dir="auto">${esc(amount)}</span>`;
  const parts = formatter(currency, locale, amount).formatToParts(amount);
  const inner = parts.map((p) => (p.type === 'currency' ? `<span class="cur">${esc(p.value)}</span>` : esc(p.value))).join('');
  return `<span class="amt" dir="auto">${inner}</span>`;
}

/** A long date for an ISO day such as 2027-06-30, in the card's locale. */
export function formatDate(iso, locale = 'en') {
  const [y, m, d] = iso.split('-').map(Number);
  return new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(Date.UTC(y, m - 1, d)));
}

/** True for a real calendar day written as YYYY-MM-DD. */
export function isIsoDay(text) {
  if (typeof text !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(text)) return false;
  const [y, m, d] = text.split('-').map(Number);
  const t = new Date(Date.UTC(y, m - 1, d));
  return t.getUTCFullYear() === y && t.getUTCMonth() === m - 1 && t.getUTCDate() === d;
}
