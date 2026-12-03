// Blueprint: an architect's drawing sheet in strict black and white.
// Hairline frame, boxed cells, lettered tiers, mono figures. No colour at all.

const INK = '#0d0d0d';
const PAPER = '#f3f3f1';
const GREY = '#555555';
const MONO = '"IBM Plex Mono","Noto Sans Arabic","Noto Sans Hebrew","Noto Sans JP",ui-monospace,Menlo,monospace';
const DISPLAY = '"Space Grotesk","Noto Sans Arabic","Noto Sans Hebrew","Noto Sans JP","Helvetica Neue",Arial,sans-serif';

export default {
  id: 'blueprint',
  label: 'Architectural mono',
  mood: 'A drawing sheet in black and white: hairline frame, boxed cells, lettered tiers.',
  fonts: ['Space+Grotesk:wght@400;500;600;700', 'IBM+Plex+Mono:wght@400;500;600'],
  css: `
.theme-blueprint{background-color:${PAPER};color:${INK};font-family:${MONO};padding:2.7em 2.9em 2.5em;
  background-image:linear-gradient(rgba(13,13,13,.07) .07em,transparent .07em),linear-gradient(90deg,rgba(13,13,13,.07) .07em,transparent .07em);background-size:2.2em 2.2em;background-position:1.1em 1.1em}
.theme-blueprint::after{content:"";position:absolute;inset:1.15em;border:.1em solid ${INK};pointer-events:none}
.theme-blueprint .card-head{display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-areas:"k doc" "t doc" "i i";column-gap:1.6em;padding-bottom:1.3em;margin-bottom:1.4em;border-bottom:.1em solid ${INK}}
.theme-blueprint .card-kicker{grid-area:k;font-size:.7em;letter-spacing:.24em;text-transform:uppercase;font-weight:500;margin-bottom:1em;display:flex;align-items:center;gap:.8em}
.theme-blueprint .card-kicker::before{content:"";width:.7em;height:.7em;background:${INK}}
.theme-blueprint .card-title{grid-area:t;font-family:${DISPLAY};font-weight:500;font-size:3.5em;line-height:.95;letter-spacing:-.045em;text-transform:uppercase}
.theme-blueprint .card-doc{grid-area:doc;align-self:start;border:.1em solid ${INK};background:${PAPER};padding:.75em 1.1em;font-size:.72em;font-weight:600;letter-spacing:.18em;text-transform:uppercase;text-align:center}
.theme-blueprint .card-intro{grid-area:i;font-size:.82em;line-height:1.6;color:#333;max-width:46em;margin-top:1.1em}
.theme-blueprint .card-body{gap:1.5em}
.theme-blueprint .sec-h{display:flex;align-items:center;gap:.8em;font-size:.7em;font-weight:600;letter-spacing:.2em;text-transform:uppercase;margin-bottom:1em}
.theme-blueprint .sec-no{display:inline-block;border:.1em solid ${INK};padding:.15em .55em;letter-spacing:.08em;background:${PAPER}}
.theme-blueprint .sec-h::after{content:"";flex:1;border-top:.1em solid ${INK}}
.theme-blueprint .pkgs{counter-reset:tier;gap:0;border:.1em solid ${INK};background:${PAPER}}
.theme-blueprint .pkg{counter-increment:tier;padding:1.2em 1.1em 1.2em;border-inline-start:.1em solid ${INK}}
.theme-blueprint .pkg:first-child{border-inline-start:0}
.theme-blueprint .pkg::before{content:counter(tier,upper-alpha);display:inline-grid;place-items:center;width:1.9em;height:1.9em;border:.1em solid currentColor;border-radius:50%;font-size:.74em;font-weight:600;margin-bottom:1.1em}
.theme-blueprint .pkg.is-hl{background:${INK};color:${PAPER}}
.theme-blueprint .pkg-badge{position:absolute;top:1.1em;inset-inline-end:1em;font-size:.58em;font-weight:600;letter-spacing:.16em;text-transform:uppercase;background:${PAPER};color:${INK};padding:.4em .7em}
.theme-blueprint .pkg-name{font-family:${DISPLAY};font-weight:600;font-size:1.25em;letter-spacing:-.01em;text-transform:uppercase;line-height:1.1}
.theme-blueprint .pkg-blurb{font-size:.76em;line-height:1.55;margin-top:.6em;color:${GREY};min-height:3.1em}
.theme-blueprint .pkg.is-hl .pkg-blurb{color:#c8c8c5}
.theme-blueprint .pkg-price{margin-top:.9em;padding-top:.8em;border-top:.1em solid currentColor;line-height:1.05}
.theme-blueprint .pkg-price .amt{font-family:${DISPLAY};font-weight:500;font-size:2.3em;letter-spacing:-.05em;white-space:nowrap}
.theme-blueprint .pkg-price .cur{font-size:.5em;letter-spacing:0;vertical-align:.95em;margin-inline-end:.1em}
.theme-blueprint .pkg-price .from,.theme-blueprint .pkg-price .unit{display:block;font-size:.66em;letter-spacing:.14em;text-transform:uppercase;font-weight:500;margin-top:.55em}
.theme-blueprint .pkg-price .from{margin:0 0 .35em}
.theme-blueprint .pkg-feat{margin-top:.9em;font-size:.76em;line-height:1.5}
.theme-blueprint .pkg-feat li{padding-block:.3em;padding-inline-start:1.5em}
.theme-blueprint .pkg-feat li::before{content:"+";position:absolute;inset-inline-start:0;font-weight:600}
.theme-blueprint .pair{gap:1.6em}
.theme-blueprint .svc-list{border-top:.1em solid ${INK}}
.theme-blueprint .svc{padding:.5em 0;border-bottom:.06em solid rgba(13,13,13,.35)}
.theme-blueprint .svc-name{font-size:.82em;font-weight:500;line-height:1.35}
.theme-blueprint .svc-note{font-size:.68em;color:${GREY};margin-top:.15em}
.theme-blueprint .svc-price .amt{font-family:${DISPLAY};font-weight:600;font-size:1.1em;letter-spacing:-.02em}
.theme-blueprint .svc-price .unit,.theme-blueprint .svc-price .from{font-size:.62em;letter-spacing:.1em;text-transform:uppercase;color:${GREY}}
.theme-blueprint .terms{gap:0;border:.1em solid ${INK};overflow:hidden;background:${PAPER}}
.theme-blueprint .term{box-shadow:0 0 0 .04em ${INK};padding:.75em .95em}
.theme-blueprint .term dt{font-size:.6em;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:${GREY};margin-bottom:.35em}
.theme-blueprint .term dd{font-size:.8em;line-height:1.45}
.theme-blueprint .term-notes li{padding-block:.1em}
.theme-blueprint .card-foot{margin-top:1.4em;padding-top:1em;border-top:.1em solid ${INK};font-size:.78em;gap:.4em 2.2em}
.theme-blueprint .foot-h{width:100%;font-size:.86em;letter-spacing:.2em;text-transform:uppercase;font-weight:600;margin-bottom:.2em}
.theme-blueprint.fmt-compact{padding:2.5em 2.7em 2.3em}
.theme-blueprint.fmt-compact .pkg-blurb{min-height:0}
.theme-blueprint.orient-landscape{padding:2.1em 2.5em 1.9em}
.theme-blueprint.orient-landscape::after{inset:.9em}
.theme-blueprint.orient-landscape .card-head{padding-bottom:.9em;margin-bottom:1em}
.theme-blueprint.orient-landscape .card-kicker{margin-bottom:.5em}
.theme-blueprint.orient-landscape .card-title{font-size:2.7em}
.theme-blueprint.orient-landscape .pkg{padding:.9em 1em}
.theme-blueprint.orient-landscape .pkg::before{margin-bottom:.6em}
.theme-blueprint.orient-landscape .pkg-blurb{min-height:0}
.theme-blueprint.orient-landscape .foot-h{width:auto;margin:0}
`,
};
