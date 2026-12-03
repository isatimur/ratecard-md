// Validate a rate card document. Zero dependencies: this mirrors
// schema/ratecard-md.schema.json, and test/engine.test.mjs keeps the two in step.

import { THEME_IDS } from '../themes/index.mjs';
import { PAPER_IDS } from './papers.mjs';
import { charCount } from './text.mjs';
import { LABEL_KEYS, isIsoDay } from './money.mjs';

export const LIMITS = {
  top: { name: 60, role: 60, title: 60, intro: 240 },
  package: { name: 40, blurb: 120, unit: 24, badge: 24, feature: 80 },
  service: { name: 60, note: 100, unit: 24 },
  addon: { name: 60, note: 100, unit: 24 },
  terms: { deposit: 120, revisions: 120, turnaround: 120, payment: 120, cancellation: 120, note: 120 },
  contact: { name: 60, email: 80, phone: 40, web: 80, handle: 40, location: 80 },
  label: 30,
  price: 24,
};
export const COUNTS = { packages: 4, services: 12, addons: 8, features: 8, notes: 4 };
export const REQUIRED = ['name'];

const TOP = ['$schema', 'name', 'role', 'title', 'intro', 'currency', 'locale', 'lang', 'theme', 'paper', 'labels', 'packages', 'services', 'addons', 'terms', 'contact'];
const PACKAGE = ['name', 'blurb', 'price', 'unit', 'from', 'badge', 'highlight', 'features'];
const SERVICE = ['name', 'note', 'price', 'unit', 'from'];
const TERMS = ['deposit', 'revisions', 'turnaround', 'payment', 'cancellation', 'valid_until', 'notes'];
const CONTACT = ['name', 'email', 'phone', 'web', 'handle', 'location'];
const LANG = /^[A-Za-z]{2,3}(-[A-Za-z0-9]{2,8})*$/;
const CURRENCY = /^[A-Z]{3}$/;

const isObject = (v) => v && typeof v === 'object' && !Array.isArray(v);

/** Check a document. Returns { errors, warnings }; errors block rendering. */
export function validate(doc) {
  const errors = [];
  const warnings = [];
  if (!isObject(doc)) return { errors: ['the file must hold one JSON object'], warnings };

  const text = (obj, key, where, max, required = false) => {
    const v = obj[key];
    if (v === undefined) {
      if (required) errors.push(`${where}"${key}" is required`);
      return;
    }
    if (typeof v !== 'string') return void errors.push(`${where}"${key}" must be text`);
    if (required && v.trim() === '') return void errors.push(`${where}"${key}" is required and must be non-empty text`);
    if (max && charCount(v) > max) errors.push(`${where}"${key}" has ${charCount(v)} characters; the limit is ${max}`);
  };
  const known = (obj, allowed, where) => {
    for (const key of Object.keys(obj)) if (!allowed.includes(key)) errors.push(`${where}unknown field "${key}" (allowed: ${allowed.join(', ')})`);
  };
  const list = (key, max) => {
    const v = doc[key];
    if (v === undefined) return [];
    if (!Array.isArray(v)) return void errors.push(`"${key}" must be a list`) || [];
    if (v.length > max) errors.push(`"${key}" has ${v.length} items; the limit is ${max}`);
    return v;
  };
  const price = (item, where) => {
    const p = item.price;
    if (p === undefined) return void errors.push(`${where}"price" is required (a number, or short text such as "On request")`);
    if (typeof p === 'number') {
      if (!Number.isFinite(p) || p < 0) errors.push(`${where}"price" must be a number of 0 or more`);
    } else if (typeof p === 'string') {
      if (p.trim() === '') errors.push(`${where}"price" must not be empty`);
      else if (charCount(p) > LIMITS.price) errors.push(`${where}"price" has ${charCount(p)} characters; the limit is ${LIMITS.price}`);
    } else errors.push(`${where}"price" must be a number or short text`);
    if (item.from !== undefined && typeof item.from !== 'boolean') errors.push(`${where}"from" must be true or false`);
  };

  known(doc, TOP, '');
  for (const key of REQUIRED) text(doc, key, '', LIMITS.top[key], true);
  for (const key of ['role', 'title', 'intro']) text(doc, key, '', LIMITS.top[key]);
  for (const key of ['$schema', 'currency', 'locale', 'lang', 'theme', 'paper']) {
    if (doc[key] !== undefined && typeof doc[key] !== 'string') errors.push(`"${key}" must be text`);
  }
  if (typeof doc.currency === 'string') {
    if (!CURRENCY.test(doc.currency)) errors.push(`"currency" is "${doc.currency}"; use a three-letter code such as "USD", "EUR" or "GBP"`);
    else {
      try {
        new Intl.NumberFormat('en', { style: 'currency', currency: doc.currency });
      } catch {
        errors.push(`"currency" is "${doc.currency}"; this runtime does not know that currency code`);
      }
    }
  }
  if (typeof doc.locale === 'string') {
    try {
      Intl.getCanonicalLocales(doc.locale);
    } catch {
      errors.push(`"locale" is "${doc.locale}"; use a language tag such as "en-GB", "de-DE" or "pt-BR"`);
    }
  }
  if (typeof doc.theme === 'string' && !THEME_IDS.includes(doc.theme)) errors.push(`"theme" is "${doc.theme}"; use one of: ${THEME_IDS.join(', ')}`);
  if (typeof doc.paper === 'string' && !PAPER_IDS.includes(doc.paper)) errors.push(`"paper" is "${doc.paper}"; use one of: ${PAPER_IDS.join(', ')}`);
  if (typeof doc.lang === 'string' && !LANG.test(doc.lang)) errors.push(`"lang" is "${doc.lang}"; use a language tag such as "en", "pt-BR" or "ar"`);

  if (doc.labels !== undefined) {
    if (!isObject(doc.labels)) errors.push('"labels" must be an object');
    else {
      known(doc.labels, LABEL_KEYS, 'labels: ');
      for (const key of Object.keys(doc.labels)) if (LABEL_KEYS.includes(key)) text(doc.labels, key, 'labels: ', LIMITS.label, true);
    }
  }

  const packages = list('packages', COUNTS.packages);
  packages.forEach((p, i) => {
    const where = `packages[${i}]: `;
    if (!isObject(p)) return void errors.push(`${where}must be an object`);
    known(p, PACKAGE, where);
    text(p, 'name', where, LIMITS.package.name, true);
    for (const key of ['blurb', 'unit', 'badge']) text(p, key, where, LIMITS.package[key]);
    price(p, where);
    if (p.highlight !== undefined && typeof p.highlight !== 'boolean') errors.push(`${where}"highlight" must be true or false`);
    if (p.features !== undefined) {
      if (!Array.isArray(p.features)) errors.push(`${where}"features" must be a list of text`);
      else {
        if (p.features.length > COUNTS.features) errors.push(`${where}"features" has ${p.features.length} items; the limit is ${COUNTS.features}`);
        p.features.forEach((f, j) => {
          if (typeof f !== 'string' || f.trim() === '') errors.push(`${where}features[${j}] must be non-empty text`);
          else if (charCount(f) > LIMITS.package.feature) errors.push(`${where}features[${j}] has ${charCount(f)} characters; the limit is ${LIMITS.package.feature}`);
        });
      }
    }
  });
  if (packages.filter((p) => isObject(p) && p.highlight === true).length > 1) errors.push('only one package can have "highlight": true');

  for (const [key, fields, limits] of [['services', SERVICE, LIMITS.service], ['addons', SERVICE, LIMITS.addon]]) {
    list(key, COUNTS[key]).forEach((s, i) => {
      const where = `${key}[${i}]: `;
      if (!isObject(s)) return void errors.push(`${where}must be an object`);
      known(s, fields, where);
      text(s, 'name', where, limits.name, true);
      for (const k of ['note', 'unit']) text(s, k, where, limits[k]);
      price(s, where);
    });
  }

  if (doc.terms !== undefined) {
    if (!isObject(doc.terms)) errors.push('"terms" must be an object');
    else {
      const t = doc.terms;
      known(t, TERMS, 'terms: ');
      for (const key of ['deposit', 'revisions', 'turnaround', 'payment', 'cancellation']) text(t, key, 'terms: ', LIMITS.terms[key]);
      if (t.valid_until !== undefined && !isIsoDay(t.valid_until)) errors.push('terms: "valid_until" must be a real date written as YYYY-MM-DD, such as 2027-06-30');
      if (t.notes !== undefined) {
        if (!Array.isArray(t.notes)) errors.push('terms: "notes" must be a list of text');
        else {
          if (t.notes.length > COUNTS.notes) errors.push(`terms: "notes" has ${t.notes.length} items; the limit is ${COUNTS.notes}`);
          t.notes.forEach((n, j) => {
            if (typeof n !== 'string' || n.trim() === '') errors.push(`terms: notes[${j}] must be non-empty text`);
            else if (charCount(n) > LIMITS.terms.note) errors.push(`terms: notes[${j}] has ${charCount(n)} characters; the limit is ${LIMITS.terms.note}`);
          });
        }
      }
    }
  }

  if (doc.contact !== undefined) {
    if (!isObject(doc.contact)) errors.push('"contact" must be an object');
    else {
      known(doc.contact, CONTACT, 'contact: ');
      for (const key of CONTACT) text(doc.contact, key, 'contact: ', LIMITS.contact[key]);
    }
  }

  const hasList = (key) => Array.isArray(doc[key]) && doc[key].length > 0;
  if (!hasList('packages') && !hasList('services')) errors.push('add at least one entry to "packages" or "services"');
  if (!errors.length) {
    if (!doc.terms) warnings.push('no "terms": a rate card is clearer with a deposit, a turnaround and a valid-until date');
    else if (!doc.terms.valid_until) warnings.push('no "terms.valid_until": add a date so old prices do not linger');
    if (!doc.contact) warnings.push('no "contact": clients need a way to book');
    if (hasList('packages') && !packages.some((p) => p.highlight)) warnings.push('no package has "highlight": true; one highlighted tier guides the eye');
    if (packages.length === 1) warnings.push('one package looks lonely; two to four read as a choice');
  }
  return { errors, warnings };
}
