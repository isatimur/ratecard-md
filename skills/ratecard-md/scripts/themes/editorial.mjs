// Editorial: a magazine rate card. Heavy italic serif, hairline rules, one red.
// The highlighted tier is a black column, like a pull quote. All sizes use em,
// so the whole card scales with the page format and with the fit script.

const INK = '#111111';
const RED = '#e2362b';
const GREY = '#5c5c5c';
const SERIF = '"Playfair Display","Noto Serif","Noto Naskh Arabic","Noto Serif Hebrew","Noto Serif JP",Georgia,serif';
const SANS = '"Instrument Sans","Noto Sans Arabic","Noto Sans Hebrew","Noto Sans JP","Helvetica Neue",Arial,sans-serif';

export default {
  id: 'editorial',
  label: 'Editorial magazine',
  mood: 'Heavy italic serif, hairline rules, one red. A magazine page for your prices.',
  fonts: ['Playfair+Display:ital,wght@0,500;0,700;0,800;1,500;1,700;1,800', 'Instrument+Sans:wght@400;500;600;700'],
  css: `
.theme-editorial{background:#fff;color:${INK};font-family:${SANS};font-variant-numeric:lining-nums;padding:2.4em 3.2em 2.2em}
.theme-editorial .card-head{position:relative;border-top:.5em solid ${INK};padding-top:1.1em;margin-bottom:1.5em}
.theme-editorial .card-head::before{content:"";position:absolute;inset-inline:0;top:.12em;border-top:.09em solid ${INK}}
.theme-editorial .card-kicker{font-size:.74em;font-weight:700;letter-spacing:.26em;text-transform:uppercase;color:${RED};margin-bottom:.9em}
.theme-editorial .card-title{font-family:${SERIF};font-weight:800;font-style:italic;font-size:3.7em;line-height:.96;letter-spacing:-.025em}
.theme-editorial .card-doc{font-family:${SERIF};font-weight:500;font-size:1.3em;margin-top:.5em;color:${INK}}
.theme-editorial .card-intro{font-family:${SERIF};font-style:italic;font-size:1.08em;line-height:1.45;color:#333;max-width:34em;margin-top:.7em;padding-inline-start:.9em;border-inline-start:.16em solid ${RED}}
.theme-editorial .card-body{gap:1.7em}
.theme-editorial .sec-h{display:flex;align-items:baseline;gap:.9em;font-size:.72em;font-weight:700;letter-spacing:.26em;text-transform:uppercase;border-bottom:.09em solid ${INK};padding-bottom:.7em;margin-bottom:1.1em}
.theme-editorial .sec-no{display:inline;font-family:${SERIF};font-style:italic;font-weight:700;letter-spacing:0;font-size:1.5em;color:${RED}}
.theme-editorial .pkgs{gap:0;align-items:stretch}
.theme-editorial .pkg{padding:.2em 1.3em 1.2em;border-inline-start:.07em solid ${INK}}
.theme-editorial .pkg:first-child{border-inline-start:0;padding-inline-start:0}
.theme-editorial .pkg:last-child{padding-inline-end:0}
.theme-editorial .pkg.is-hl{background:${INK};color:#fff;border-inline-start:0;padding:1.3em 1.3em 1.4em;margin-top:-.5em}
.theme-editorial .pkg.is-hl+.pkg{border-inline-start:0}
.theme-editorial .pkg.is-hl:first-child{padding-inline-start:1.3em}
.theme-editorial .pkg.is-hl:last-child{padding-inline-end:1.3em}
.theme-editorial .pkg-badge{display:inline-block;background:${RED};color:#fff;font-size:.6em;font-weight:700;letter-spacing:.22em;text-transform:uppercase;padding:.45em .8em;margin-bottom:1em}
.theme-editorial .pkg-name{font-family:${SERIF};font-weight:800;font-style:italic;font-size:1.55em;line-height:1.05;letter-spacing:-.01em}
.theme-editorial .pkg-blurb{font-size:.84em;line-height:1.4;margin-top:.5em;color:${GREY};min-height:2.8em}
.theme-editorial .pkg.is-hl .pkg-blurb{color:#cfcfcf}
.theme-editorial .pkg-price{margin-top:.9em;padding-top:.8em;border-top:.07em solid currentColor;line-height:1.05}
.theme-editorial .pkg-price .amt{font-family:${SERIF};font-weight:700;font-size:2.55em;letter-spacing:-.04em;white-space:nowrap}
.theme-editorial .pkg-price .cur{font-size:.5em;letter-spacing:0;vertical-align:.95em;margin-inline-end:.08em;font-weight:500}
.theme-editorial .pkg-price .from,.theme-editorial .pkg-price .unit{display:block;font-size:.66em;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:${GREY};margin-top:.5em}
.theme-editorial .pkg-price .from{margin:0 0 .3em}
.theme-editorial .pkg.is-hl .pkg-price .from,.theme-editorial .pkg.is-hl .pkg-price .unit{color:#bdbdbd}
.theme-editorial .pkg-feat{margin-top:.9em;font-size:.86em}
.theme-editorial .pkg-feat li{padding-block:.38em;border-top:.05em solid #d4d4d4}
.theme-editorial .pkg.is-hl .pkg-feat li{border-top-color:#444}
.theme-editorial .pkg-feat li::before{content:"";position:absolute;inset-inline-start:0;top:.95em;width:.6em;border-top:.14em solid ${RED}}
.theme-editorial .pair{gap:2.6em}
.theme-editorial .svc{padding:.46em 0;gap:.5em}
.theme-editorial .svc-name{font-weight:600;font-size:.98em}
.theme-editorial .svc-note{font-size:.78em;color:${GREY};margin-top:.1em}
.theme-editorial .svc-dots{display:block;flex:1 1 1em;min-width:.8em;border-bottom:.1em dotted #8a8a8a;transform:translateY(-.3em)}
.theme-editorial .svc-price .amt{font-family:${SERIF};font-weight:700;font-size:1.2em;letter-spacing:-.01em}
.theme-editorial .svc-price .cur{font-size:.75em;font-weight:500;vertical-align:.12em}
.theme-editorial .svc-price .unit,.theme-editorial .svc-price .from{font-size:.68em;letter-spacing:.14em;text-transform:uppercase;color:${GREY};font-weight:600}
.theme-editorial .terms{gap:.9em 2.4em}
.theme-editorial .term dt{font-size:.66em;font-weight:700;letter-spacing:.24em;text-transform:uppercase;color:${RED};margin-bottom:.25em}
.theme-editorial .term dd{font-size:.92em;line-height:1.4}
.theme-editorial .term-notes li{font-size:.9em;padding-block:.15em}
.theme-editorial .card-foot{margin-top:1.4em;padding-top:.9em;border-top:.09em solid ${INK};gap:.3em 2em;font-size:.88em;font-weight:500}
.theme-editorial .foot-h{font-family:${SERIF};font-style:italic;font-weight:700;font-size:1.25em;margin-inline-end:auto;color:${RED}}
.theme-editorial.fmt-compact{padding:2.2em 2.8em 2em}
.theme-editorial.fmt-compact .card-title{font-size:3.4em}
.theme-editorial.fmt-compact .pkg-blurb{min-height:0}
.theme-editorial.orient-landscape{padding:1.8em 2.6em 1.6em}
.theme-editorial.orient-landscape .card-head{margin-bottom:1.5em;display:grid;grid-template-columns:1fr auto;align-items:end;column-gap:2em}
.theme-editorial.orient-landscape .card-kicker{grid-column:1/-1;margin-bottom:.5em}
.theme-editorial.orient-landscape .card-title{font-size:3em}
.theme-editorial.orient-landscape .card-doc{margin:0}
.theme-editorial.orient-landscape .pkg-blurb{min-height:0}
`,
};
