// Page formats. "a4" and "letter" are print pages in millimetres. "social" and
// "slide" are screen formats in CSS pixels. `base` sets the text size: the card
// text is `base` percent of the card width, so each format reads at its own distance.
// `kind` "page" shows everything; "compact" trims notes and long feature lists.

export const PAPERS = {
  a4: { w: 210, h: 297, unit: 'mm', label: 'A4', kind: 'page', orient: 'portrait', base: 1.6 },
  letter: { w: 215.9, h: 279.4, unit: 'mm', label: 'US Letter', kind: 'page', orient: 'portrait', base: 1.6 },
  social: { w: 1080, h: 1350, unit: 'px', label: '1080x1350 social image', kind: 'compact', orient: 'portrait', base: 2.2 },
  slide: { w: 1600, h: 900, unit: 'px', label: '16:9 slide', kind: 'compact', orient: 'landscape', base: 1.3 },
};
export const PAPER_IDS = Object.keys(PAPERS);
export const DEFAULT_PAPER = 'a4';

/** CSS length for one page dimension, such as "210mm" or "1080px". */
export const dim = (paper, n) => `${n}${paper.unit}`;
