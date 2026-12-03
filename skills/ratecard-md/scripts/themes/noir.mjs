// Noir: black and gold. Centred, symmetrical, quiet. Thin gold frames,
// light capitals for labels, a tall serif for names and prices.

const BG = '#0b0b0c';
const GOLD = '#c9a45c';
const GOLD_SOFT = 'rgba(201,164,92,.38)';
const IVORY = '#ece6d6';
const MUTE = '#a69f8c';
const GOLD_TEXT = 'linear-gradient(180deg,#f5e3ae 0%,#d3ad62 55%,#a98233 100%)';
const SERIF = '"Cormorant Garamond","Noto Serif","Noto Naskh Arabic","Noto Serif Hebrew","Noto Serif JP",Georgia,serif';
const SANS = '"Jost","Noto Sans Arabic","Noto Sans Hebrew","Noto Sans JP","Helvetica Neue",Arial,sans-serif';

export default {
  id: 'noir',
  label: 'Luxury black and gold',
  mood: 'Centred and quiet: black ground, thin gold frames, a tall serif for names and prices.',
  fonts: ['Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600', 'Jost:wght@300;400;500'],
  css: `
.theme-noir{background:radial-gradient(80% 36% at 50% 0%,#2b2415 0,rgba(43,36,21,0) 78%),radial-gradient(70% 30% at 50% 100%,#1c170d 0,rgba(28,23,13,0) 80%),${BG};color:${IVORY};font-family:${SERIF};font-variant-numeric:lining-nums;padding:3.4em 3.6em 3em}
.theme-noir::before{content:"";position:absolute;inset:1.05em;border:.09em solid ${GOLD};pointer-events:none}
.theme-noir::after{content:"";position:absolute;inset:1.45em;border:.045em solid ${GOLD_SOFT};pointer-events:none}
.theme-noir .card-head{text-align:center;margin-bottom:1.7em}
.theme-noir .card-kicker{font-family:${SANS};font-weight:400;font-size:.68em;letter-spacing:.46em;text-transform:uppercase;color:${GOLD};margin-bottom:1.1em}
.theme-noir .card-title{font-weight:500;font-size:3.55em;line-height:1;letter-spacing:.015em;color:#f6efdc}
.theme-noir .card-doc{font-style:italic;font-weight:500;font-size:1.45em;color:${GOLD};margin-top:.35em}
.theme-noir .card-intro{font-style:italic;font-size:1.14em;line-height:1.45;color:#cdc5b0;max-width:32em;margin:.9em auto 0}
.theme-noir .card-head::after{content:"";display:block;width:7em;height:.07em;margin:1.4em auto 0;background:linear-gradient(90deg,transparent,${GOLD},transparent)}
.theme-noir .card-body{gap:1.7em}
.theme-noir .sec-h{display:flex;align-items:center;justify-content:center;gap:1.1em;font-family:${SANS};font-weight:400;font-size:.66em;letter-spacing:.44em;text-transform:uppercase;color:${GOLD};margin-bottom:1.3em}
.theme-noir .sec-h::before,.theme-noir .sec-h::after{content:"";flex:1;border-top:.07em solid ${GOLD_SOFT}}
.theme-noir .pkgs{gap:1em;align-items:stretch}
.theme-noir .pkg{text-align:center;border:.07em solid ${GOLD_SOFT};background:rgba(255,255,255,.025);padding:1.5em 1em 1.3em}
.theme-noir .pkg.is-hl{border:.09em solid ${GOLD};border-top:.4em solid ${GOLD};background:linear-gradient(180deg,rgba(201,164,92,.16),rgba(201,164,92,.03) 70%);margin-block:-.5em;padding-top:1.7em;box-shadow:0 0 2.6em rgba(201,164,92,.14)}
.theme-noir .pkg-badge{display:inline-block;font-family:${SANS};font-weight:500;font-size:.56em;letter-spacing:.3em;text-transform:uppercase;background:${GOLD};color:${BG};padding:.55em 1em;margin-bottom:1.2em}
.theme-noir .pkg-name{font-weight:600;font-size:1.55em;line-height:1.05;letter-spacing:.02em;color:#f6efdc}
.theme-noir .pkg-blurb{font-style:italic;font-size:.98em;line-height:1.35;color:${MUTE};margin-top:.5em;min-height:2.7em}
.theme-noir .pkg-price{margin-top:.9em;line-height:1.05}
.theme-noir .pkg-price .amt{display:inline-block;font-weight:600;font-size:2.7em;letter-spacing:-.01em;white-space:nowrap;background:${GOLD_TEXT};-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent}
.theme-noir .pkg-price .cur{font-size:.55em;vertical-align:.7em;margin-inline-end:.08em}
.theme-noir .pkg-price .from,.theme-noir .pkg-price .unit{display:block;font-family:${SANS};font-weight:400;font-size:.58em;letter-spacing:.26em;text-transform:uppercase;color:${MUTE};margin-top:.7em}
.theme-noir .pkg-price .from{margin:0 0 .3em}
.theme-noir .pkg-feat{margin-top:1.1em;font-size:1em}
.theme-noir .pkg-feat li{padding:.42em 0;border-top:.05em solid rgba(201,164,92,.25);padding-inline-start:0;font-size:.98em;line-height:1.3}
.theme-noir .pair{gap:2.4em}
.theme-noir .svc{padding:.5em 0;gap:.55em}
.theme-noir .svc-name{font-weight:600;font-size:1.14em;color:#f6efdc}
.theme-noir .svc-note{font-family:${SANS};font-weight:300;font-size:.7em;letter-spacing:.04em;color:${MUTE};margin-top:.2em}
.theme-noir .svc-dots{display:block;flex:1 1 1em;min-width:.8em;border-bottom:.08em dotted rgba(201,164,92,.55);transform:translateY(-.3em)}
.theme-noir .svc-price .amt{font-weight:600;font-size:1.3em;color:${GOLD}}
.theme-noir .svc-price .cur{font-size:.8em}
.theme-noir .svc-price .unit,.theme-noir .svc-price .from{font-family:${SANS};font-size:.56em;letter-spacing:.2em;text-transform:uppercase;color:${MUTE}}
.theme-noir .terms{text-align:center;gap:1.1em 2em}
.theme-noir .term dt{font-family:${SANS};font-weight:400;font-size:.58em;letter-spacing:.36em;text-transform:uppercase;color:${GOLD};margin-bottom:.4em}
.theme-noir .term dd{font-size:1.08em;line-height:1.3;font-style:italic;color:#e6dfcb}
.theme-noir .term-notes li{padding-block:.1em}
.theme-noir .card-foot{margin-top:1.5em;justify-content:center;text-align:center;font-family:${SANS};font-weight:300;font-size:.74em;letter-spacing:.1em;gap:.5em 0;padding-top:1.3em;border-top:.06em solid ${GOLD_SOFT}}
.theme-noir .foot-h{width:100%;font-family:${SERIF};font-style:italic;font-size:1.7em;letter-spacing:0;color:${GOLD};margin-bottom:.1em}
.theme-noir .ct+.ct::before{content:"◆";color:${GOLD};font-size:.55em;margin-inline:1.6em;vertical-align:.18em}
.theme-noir.fmt-compact{padding:3em 3.2em 2.7em}
.theme-noir.fmt-compact .pkg-blurb{min-height:0}
.theme-noir.fmt-compact .card-title{font-size:3.3em}
.theme-noir.orient-landscape{padding:2.3em 3em 2em}
.theme-noir.orient-landscape::before{inset:.8em}
.theme-noir.orient-landscape::after{inset:1.1em}
.theme-noir.orient-landscape .card-head{margin-bottom:1.1em}
.theme-noir.orient-landscape .card-head::after{margin-top:.8em}
.theme-noir.orient-landscape .card-kicker{margin-bottom:.5em}
.theme-noir.orient-landscape .card-title{font-size:2.9em}
.theme-noir.orient-landscape .card-doc{margin-top:.15em;font-size:1.25em}
.theme-noir.orient-landscape .sec-h{margin-bottom:.9em}
.theme-noir.orient-landscape .pkg{padding:1.1em .9em 1em}
.theme-noir.orient-landscape .pkg-blurb{min-height:0}
.theme-noir.orient-landscape .card-foot{padding-top:.8em;margin-top:1em}
.theme-noir.orient-landscape .foot-h{width:auto;margin:0 1.4em 0 0;font-size:1.4em}
`,
};
