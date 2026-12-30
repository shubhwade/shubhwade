import { CARDS, STRINGS, DEFS, DESK, STAGE } from './cards.js';
const f = n => +n.toFixed(1);
export const pinAt = c => { const [x, y, r, k = 1] = c.at, a = r * Math.PI / 180, px = k * (c.pin[0] - c.w / 2), py = k * (c.pin[1] - c.h / 2); return [x + k * c.w / 2 + px * Math.cos(a) - py * Math.sin(a), y + k * c.h / 2 + px * Math.sin(a) + py * Math.cos(a)]; };
export const rope = (a, b, sag = .045) => { const d = Math.hypot(a[0] - b[0], a[1] - b[1]); return `M${f(a[0])} ${f(a[1])}Q${f((a[0] + b[0]) / 2)} ${f((a[1] + b[1]) / 2 + d * sag * 2)} ${f(b[0])} ${f(b[1])}`; };
export const pinSVG = (x, y, c = '#d2382f') => `<g transform="translate(${f(x)} ${f(y)})"><ellipse cx="5" cy="9" rx="11" ry="7" fill="#000" opacity=".3"/><circle r="11.500" fill="${c}"/><circle r="11.500" fill="none" stroke="#5e120e" stroke-width="2" opacity=".6"/><circle cx="-3.500" cy="-4" r="4" fill="#fff" opacity=".75"/></g>`;
export function wall() {
  const { w, h } = STAGE;
  return `<defs>${DEFS}
  <filter id="cork" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".35" numOctaves="3" seed="4" result="n"/><feColorMatrix in="n" values="0 0 0 0 .42  0 0 0 0 .26  0 0 0 0 .13  1.5 0 0 0 -.62"/><feComposite in2="SourceGraphic" operator="in"/></filter>
  <filter id="corkBig" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".07 .09" numOctaves="2" seed="9" result="n"/><feColorMatrix in="n" values="0 0 0 0 1  0 0 0 0 .87  0 0 0 0 .66  0 1.700 0 0 -.78"/></filter>
  <filter id="grain" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".012 .5" numOctaves="3" seed="2"/><feColorMatrix values="0 0 0 0 .2  0 0 0 0 .1  0 0 0 0 .05  .9 0 0 0 -.36"/></filter>
  <filter id="soft"><feGaussianBlur stdDeviation="9"/></filter><filter id="soft2"><feGaussianBlur stdDeviation="26"/></filter>
  <linearGradient id="wallg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#efe2d0"/><stop offset="1" stop-color="#f8efe3"/></linearGradient>
  <linearGradient id="deskg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4049"/><stop offset=".16" stop-color="#272d35"/><stop offset="1" stop-color="#1b2027"/></linearGradient>
  <linearGradient id="frameg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5a37"/><stop offset="1" stop-color="#6c4327"/></linearGradient>
  <linearGradient id="sun" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2d2" stop-opacity=".62"/><stop offset="1" stop-color="#fff2d2" stop-opacity="0"/></linearGradient></defs>
  <rect width="${w}" height="${h}" fill="url(#wallg)"/>
  <rect x="48" y="34" width="${w - 84}" height="862" rx="10" fill="#5b3a22" opacity=".4" filter="url(#soft)"/>
  <rect x="40" y="22" width="${w - 80}" height="862" rx="10" fill="url(#frameg)"/><rect x="40" y="22" width="${w - 80}" height="862" rx="10" filter="url(#grain)" opacity=".55"/><rect x="40" y="22" width="${w - 80}" height="862" rx="10" fill="none" stroke="#3d2415" stroke-width="3"/>
  <rect x="64" y="46" width="${w - 128}" height="814" fill="#d3a06b"/><rect x="64" y="46" width="${w - 128}" height="814" filter="url(#corkBig)" opacity=".55"/><rect x="64" y="46" width="${w - 128}" height="814" fill="#fff" filter="url(#cork)" opacity=".85"/>
  <path d="M64 860V46H${w - 64}" fill="none" stroke="#3a200e" stroke-width="16" opacity=".28" filter="url(#soft)"/><rect x="64" y="46" width="${w - 128}" height="814" fill="none" stroke="#3d2415" stroke-width="3"/>`;
}
export function title() { return `<g transform="translate(1024 98) rotate(-.8)"><path d="M-262-38L262-42L266 32L-258 37Z" fill="#20262e"/><text y="17" text-anchor="middle" font-family="Anton" font-size="53" letter-spacing="3" fill="#fff8ea">WHO IS SHUBH WADE<tspan fill="#ff8a3d">?</tspan></text></g>`; }
export function light() { const { w, h } = STAGE; const s = (x, a) => `<path d="M${x} -20H${x + a}L${x + a - 420} ${h}H${x - 420}Z"/>`; return `<g fill="url(#sun)" style="mix-blend-mode:soft-light">${s(1330, 190)}${s(1550, 190)}${s(1770, 190)}</g><rect width="${w}" height="${h}" fill="#e88b3a" opacity=".05"/>`; }
export function desk() { const { w, h } = STAGE; return `<rect y="982" width="${w}" height="60" fill="url(#deskg)"/><path d="M0 983H${w}" stroke="#5a626d" stroke-width="3"/>`; }
export const deskShadow = d => `<ellipse cx="${d.x + d.w / 2 + 14}" cy="${Math.min(d.y + d.h - 4, 1022)}" rx="${d.w * .52}" ry="11" fill="#000" opacity=".42" filter="url(#soft)"/>`;
