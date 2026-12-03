// Pastel: a creator's rate card. Soft gradient wash, rounded white panels,
// one tier ringed in a gradient. Friendly, bright, made for a phone screen.

const INK = '#241f3b';
const SOFT = '#6a6384';
const GRAD = 'linear-gradient(135deg,#ff6fa5 0%,#ffa45c 55%,#ffcf5c 100%)';
const FONT = '"Figtree","Noto Sans Arabic","Noto Sans Hebrew","Noto Sans JP","Helvetica Neue",Arial,sans-serif';
const DISPLAY = '"Bricolage Grotesque","Figtree","Noto Sans Arabic","Noto Sans Hebrew","Noto Sans JP",Arial,sans-serif';
const PANEL = 'background:rgba(255,255,255,.78);border-radius:1.4em;box-shadow:0 .5em 1.6em rgba(122,92,170,.13),0 0 0 .07em rgba(255,255,255,.9)';

export default {
  id: 'pastel',
  label: 'Creator pastel gradient',
  mood: 'A soft gradient wash, rounded white panels and one ringed tier. Bright and friendly.',
  fonts: ['Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800', 'Figtree:wght@400;500;600;700'],
  css: `
.theme-pastel{color:${INK};font-family:${FONT};padding:2.6em 2.8em 2.2em;
  background:radial-gradient(70% 38% at 4% 0%,#ffcfe2 0,rgba(255,207,226,0) 72%),radial-gradient(60% 40% at 100% 14%,#c9e3ff 0,rgba(201,227,255,0) 72%),radial-gradient(70% 42% at 0% 70%,#e4d6ff 0,rgba(228,214,255,0) 72%),radial-gradient(70% 40% at 100% 100%,#ffe2c4 0,rgba(255,226,196,0) 72%),radial-gradient(60% 34% at 40% 100%,#d2f5e4 0,rgba(210,245,228,0) 72%),#fff7fb}
.theme-pastel .card-head{margin-bottom:1.4em}
.theme-pastel .card-kicker{display:inline-flex;align-items:center;gap:.6em;background:#fff;border-radius:99em;padding:.4em 1.1em;font-size:.76em;font-weight:700;letter-spacing:.05em;box-shadow:0 .25em .9em rgba(122,92,170,.14);margin-bottom:.9em}
.theme-pastel .card-kicker::before{content:"";width:.75em;height:.75em;border-radius:50%;background:${GRAD}}
.theme-pastel .card-title{font-family:${DISPLAY};font-weight:800;font-size:3.5em;line-height:.98;letter-spacing:-.035em}
.theme-pastel .card-doc{display:inline-block;margin-top:.5em;font-family:${DISPLAY};font-weight:700;font-size:1.35em;letter-spacing:-.01em;background:${GRAD};-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent}
.theme-pastel .card-intro{font-size:1.04em;line-height:1.5;color:${SOFT};max-width:36em;margin-top:.5em}
.theme-pastel .card-body{gap:1.5em;padding:.9em;margin:-.9em}
.theme-pastel .sec-h{display:flex;align-items:center;gap:.6em;font-family:${DISPLAY};font-weight:700;font-size:1.08em;margin-bottom:.8em}
.theme-pastel .sec-h::before{content:"";width:.6em;height:.6em;border-radius:50%;background:${GRAD}}
.theme-pastel .sec-packages .sec-h{margin-bottom:1.2em}
.theme-pastel .pkgs{gap:1.1em}
.theme-pastel .pkg{${PANEL};padding:1.4em 1.2em 1.3em}
.theme-pastel .pkg.is-hl{background:linear-gradient(#fff,#fff) padding-box,${GRAD} border-box;border:.22em solid transparent;padding:1.2em 1em 1.1em;margin-block:-.5em;box-shadow:0 .8em 2.2em rgba(255,130,120,.28)}
.theme-pastel .pkg-badge{position:absolute;top:-1.05em;inset-inline-start:50%;transform:translateX(-50%);white-space:nowrap;background:${GRAD};color:#fff;font-size:.7em;font-weight:800;letter-spacing:.08em;text-transform:uppercase;padding:.5em 1.2em;border-radius:99em;box-shadow:0 .3em .9em rgba(255,130,120,.4)}
.theme-pastel .pkg:has(.pkg-badge){padding-top:1.5em}
.theme-pastel .pkg-name{font-family:${DISPLAY};font-weight:800;font-size:1.4em;letter-spacing:-.02em;line-height:1.1}
.theme-pastel .pkg-blurb{font-size:.84em;line-height:1.4;color:${SOFT};margin-top:.4em;min-height:2.8em}
.theme-pastel .pkg-price{margin-top:.8em;line-height:1.05}
.theme-pastel .pkg-price .amt{font-family:${DISPLAY};font-weight:800;font-size:2.4em;letter-spacing:-.04em;white-space:nowrap}
.theme-pastel .pkg-price .cur{font-size:.55em;letter-spacing:0;vertical-align:.8em;margin-inline-end:.1em}
.theme-pastel .pkg-price .from{font-size:.74em;font-weight:700;color:${SOFT};margin-inline-end:.3em}
.theme-pastel .pkg-price .unit{display:block;font-size:.76em;font-weight:600;color:${SOFT};margin-top:.35em}
.theme-pastel .pkg-feat{margin-top:1em;font-size:.86em}
.theme-pastel .pkg-feat li{padding-block:.28em;padding-inline-start:1.7em}
.theme-pastel .pkg-feat li::before{content:"✓";position:absolute;inset-inline-start:0;top:.34em;width:1.25em;height:1.25em;border-radius:50%;background:${GRAD};color:#fff;font-size:.72em;font-weight:800;display:grid;place-items:center;line-height:1}
.theme-pastel .sec-services,.theme-pastel .sec-addons,.theme-pastel .sec-terms{${PANEL};padding:1.2em 1.4em}
.theme-pastel .pair{gap:1.2em}
.theme-pastel .svc{padding:.5em 0;border-bottom:.07em dashed #d8cdee}
.theme-pastel .svc:last-child{border-bottom:0}
.theme-pastel .svc-name{font-weight:700;font-size:.96em}
.theme-pastel .svc-note{font-size:.78em;color:${SOFT};margin-top:.1em}
.theme-pastel .svc-price .amt{font-family:${DISPLAY};font-weight:800;font-size:1.15em;letter-spacing:-.02em}
.theme-pastel .svc-price .unit,.theme-pastel .svc-price .from{font-size:.74em;color:${SOFT};font-weight:600}
.theme-pastel .terms{gap:.9em 1.6em}
.theme-pastel .term dt{font-size:.7em;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#d2528a;margin-bottom:.15em}
.theme-pastel .term dd{font-size:.92em;line-height:1.38}
.theme-pastel .term-notes li{font-size:.9em;padding-block:.1em}
.theme-pastel .card-foot{margin-top:1.4em;background:${INK};color:#fff;border-radius:99em;padding:.9em 1.7em;gap:.3em 1.6em;font-size:.88em;font-weight:600;box-shadow:0 .6em 1.6em rgba(36,31,59,.28)}
.theme-pastel .foot-h{font-family:${DISPLAY};font-weight:800;font-size:1.1em;margin-inline-end:auto;background:${GRAD};-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent}
.theme-pastel.fmt-compact{padding:2.3em 2.5em 2em}
.theme-pastel.fmt-compact .pkg-blurb{min-height:0}
.theme-pastel.orient-landscape{padding:1.7em 2.3em 1.5em}
.theme-pastel.orient-landscape .card-head{display:grid;grid-template-columns:1fr auto;align-items:end;column-gap:2em;margin-bottom:1.1em}
.theme-pastel.orient-landscape .card-kicker{grid-column:1/-1;justify-self:start}
.theme-pastel.orient-landscape .card-title{font-size:2.8em}
.theme-pastel.orient-landscape .card-doc{margin:0}
.theme-pastel.orient-landscape .sec-services,.theme-pastel.orient-landscape .sec-addons,.theme-pastel.orient-landscape .sec-terms{padding:.9em 1.1em}
.theme-pastel.orient-landscape .pkg{padding:1.1em 1em}
.theme-pastel.orient-landscape .pkg-blurb{min-height:0}
`,
};
