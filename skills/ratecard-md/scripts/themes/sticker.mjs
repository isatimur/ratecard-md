// Sticker: a playful rate card. Sky-blue dotted ground, thick outlines, hard
// offset shadows, tilted panels, one yellow tier that pops off the page.

const INK = '#16120f';
const YELLOW = '#ffdf3d';
const PINK = '#ff6fae';
const MINT = '#8ff0c4';
const LILAC = '#d9c7ff';
const SKY = '#7cc8ff';
const DISPLAY = '"Bagel Fat One","Nunito","Noto Sans Arabic","Noto Sans Hebrew","Noto Sans JP",Arial Rounded MT Bold,Arial,sans-serif';
const BODY = '"Nunito","Noto Sans Arabic","Noto Sans Hebrew","Noto Sans JP","Helvetica Neue",Arial,sans-serif';
const SHADOW = `.3em .34em 0 ${INK}`;
const BOX = `border:.16em solid ${INK};border-radius:1.2em;box-shadow:${SHADOW}`;

export default {
  id: 'sticker',
  label: 'Playful sticker',
  mood: 'Sky-blue dots, thick outlines, hard shadows and tilted panels. Loud and happy.',
  fonts: ['Bagel+Fat+One', 'Nunito:wght@600;700;800;900'],
  css: `
.theme-sticker{background:radial-gradient(rgba(255,255,255,.55) .14em,transparent .15em) 0 0/1.5em 1.5em,${SKY};color:${INK};font-family:${BODY};font-weight:700;padding:2.5em 2.8em 2.2em}
.theme-sticker .card-head{margin-bottom:1.7em}
.theme-sticker .card-kicker{display:inline-block;background:${INK};color:${YELLOW};font-weight:900;font-size:.78em;letter-spacing:.1em;text-transform:uppercase;padding:.45em 1.1em;border-radius:99em;transform:rotate(-2deg);margin-bottom:.8em}
.theme-sticker .card-title{font-family:${DISPLAY};font-weight:400;font-size:3.7em;line-height:.98;color:${YELLOW};-webkit-text-stroke:.075em ${INK};paint-order:stroke fill;text-shadow:.06em .08em 0 ${INK};letter-spacing:.01em}
.theme-sticker .card-doc{display:inline-block;margin-top:.7em;background:${PINK};${BOX};border-radius:.7em;box-shadow:.2em .22em 0 ${INK};padding:.3em .9em;font-family:${DISPLAY};font-weight:400;font-size:1.25em;transform:rotate(1.5deg)}
.theme-sticker .card-intro{display:block;width:fit-content;background:#fff;${BOX};border-radius:1em;box-shadow:.2em .22em 0 ${INK};padding:.65em 1.1em;font-size:.96em;line-height:1.4;max-width:34em;margin-top:1em}
.theme-sticker .card-body{gap:1.6em;padding:.6em .8em .8em;margin:-.6em -.8em -.8em}
.theme-sticker .sec-h{display:flex;align-items:center;gap:.6em;font-family:${DISPLAY};font-weight:400;font-size:1.25em;margin-bottom:.7em}
.theme-sticker .sec-no{display:inline-grid;place-items:center;min-width:1.7em;height:1.7em;background:${YELLOW};border:.14em solid ${INK};border-radius:50%;font-family:${BODY};font-weight:900;font-size:.62em}
.theme-sticker .sec-packages .sec-h{margin-bottom:1.1em}
.theme-sticker .pkgs{gap:1.2em}
.theme-sticker .pkg{background:#fff;${BOX};padding:1.3em 1.1em 1.2em}
.theme-sticker .pkg:nth-child(odd){transform:rotate(-1.1deg)}
.theme-sticker .pkg:nth-child(even){transform:rotate(1deg)}
.theme-sticker .pkg.is-hl{background:${YELLOW};transform:rotate(0deg) scale(1.05);z-index:2;margin-block:-.2em;padding-top:1.5em}
.theme-sticker .pkg-badge{position:absolute;top:-1em;inset-inline-end:-.5em;z-index:3;background:${PINK};border:.14em solid ${INK};border-radius:99em;padding:.3em .85em;font-family:${DISPLAY};font-weight:400;font-size:.78em;line-height:1.1;transform:rotate(6deg);box-shadow:.15em .17em 0 ${INK};white-space:nowrap}
.theme-sticker .pkg-name{font-family:${DISPLAY};font-weight:400;font-size:1.5em;line-height:1.05}
.theme-sticker .pkg-blurb{font-size:.84em;font-weight:700;line-height:1.35;margin-top:.4em;min-height:2.8em}
.theme-sticker .pkg-price{margin-top:.8em;line-height:1.05}
.theme-sticker .pkg-price .amt{font-family:${DISPLAY};font-weight:400;font-size:2.5em;letter-spacing:-.01em;white-space:nowrap}
.theme-sticker .pkg-price .cur{font-size:.55em;vertical-align:.75em;margin-inline-end:.06em}
.theme-sticker .pkg-price .from{font-size:.8em;font-weight:900;margin-inline-end:.3em}
.theme-sticker .pkg-price .unit{display:block;font-size:.8em;font-weight:900;margin-top:.3em}
.theme-sticker .pkg-feat{margin-top:.9em;font-size:.86em;font-weight:700}
.theme-sticker .pkg-feat li{padding-block:.25em;padding-inline-start:1.5em}
.theme-sticker .pkg-feat li::before{content:"★";position:absolute;inset-inline-start:0;top:.22em;color:${PINK};-webkit-text-stroke:.05em ${INK};font-size:1.05em;line-height:1.1}
.theme-sticker .pair{gap:1.5em}
.theme-sticker .sec-services,.theme-sticker .sec-addons,.theme-sticker .sec-terms{${BOX};padding:1em 1.2em 1.1em}
.theme-sticker .sec-services{background:#fff}
.theme-sticker .sec-addons{background:${MINT}}
.theme-sticker .sec-terms{background:${LILAC}}
.theme-sticker .svc{padding:.42em 0;border-bottom:.12em dashed rgba(22,18,15,.5)}
.theme-sticker .svc:last-child{border-bottom:0}
.theme-sticker .svc-name{font-weight:800;font-size:.96em}
.theme-sticker .svc-note{font-size:.76em;font-weight:700;opacity:.78;margin-top:.1em}
.theme-sticker .svc-price .amt{font-family:${DISPLAY};font-weight:400;font-size:1.25em}
.theme-sticker .svc-price .cur{font-size:.8em}
.theme-sticker .svc-price .unit,.theme-sticker .svc-price .from{font-size:.74em;font-weight:900}
.theme-sticker .terms{gap:.9em 1.6em}
.theme-sticker .term dt{display:inline-block;background:${INK};color:#fff;font-size:.64em;font-weight:900;letter-spacing:.1em;text-transform:uppercase;padding:.2em .7em;border-radius:99em;margin-bottom:.35em}
.theme-sticker .term dd{font-size:.92em;font-weight:800;line-height:1.35}
.theme-sticker .term-notes li{padding-block:.1em}
.theme-sticker .card-foot{margin-top:1.5em;background:${INK};color:#fff;border-radius:99em;padding:.8em 1.7em;gap:.3em 1.5em;font-size:.88em;font-weight:800;box-shadow:.25em .3em 0 ${PINK}}
.theme-sticker .foot-h{font-family:${DISPLAY};font-weight:400;font-size:1.25em;color:${YELLOW};margin-inline-end:auto}
.theme-sticker.fmt-compact{padding:2.3em 2.5em 2em}
.theme-sticker.fmt-compact .pkg-blurb{min-height:0}
.theme-sticker.orient-landscape{padding:1.6em 2.2em 1.5em}
.theme-sticker.orient-landscape .card-head{display:grid;grid-template-columns:1fr auto;align-items:end;column-gap:2em;margin-bottom:1.3em}
.theme-sticker.orient-landscape .card-kicker{grid-column:1/-1;justify-self:start;margin-bottom:.5em}
.theme-sticker.orient-landscape .card-title{font-size:2.8em}
.theme-sticker.orient-landscape .card-doc{margin:0}
.theme-sticker.fmt-compact .card-intro{display:none}
.theme-sticker.orient-landscape .pkg{padding:1.1em 1em}
.theme-sticker.orient-landscape .pkg-blurb{min-height:0}
.theme-sticker.orient-landscape .sec-services,.theme-sticker.orient-landscape .sec-addons,.theme-sticker.orient-landscape .sec-terms{padding:.8em 1em .9em}
`,
};
