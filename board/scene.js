import { CARDS, STRINGS, DESK, STAGE } from './cards.js';
import * as D from './draw.js';
export const LOOP = 12;
const TAU = 2 * Math.PI, $ = (r, s) => r.querySelector(s), $$ = (r, s) => [...r.querySelectorAll(s)];
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ease = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const wave = (t, n, p = 0) => Math.sin((t / LOOP * n + p) * TAU);           // whole number of cycles, so the loop closes
const hop = (t, t0, d) => { const u = (t - t0) / d; return u < 0 || u > 1 ? 0 : 4 * u * (1 - u); };
const svg = (x, y, w, h, inner, cls = '', attr = '') => `<svg class="${cls}" ${attr} style="left:${x}px;top:${y}px" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${inner}</svg>`;
const SWAY = { joker: [3, 1.6, 0], hack: [3, 2.2, .3] };
const STEAM = n => Array.from({ length: n }, (_, i) => `<path class="steam" data-i="${i}" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`).join('');

export function build(root, { wall = D.wall(), hint = false } = {}) {
  const { w, h } = STAGE;
  let s = svg(0, 0, w, h, wall, 'wall') + svg(0, 0, w, h, D.title(), 'top title');
  s += CARDS.map(c => `<div class="card" data-id="${c.id}">${svg(0, 0, c.w, c.h, c.draw())}</div>`).join('');
  s += svg(0, 0, w, h, '', 'top strings') + svg(0, 0, w, h, D.desk() + DESK.filter(d => d.id != 'mug').map(D.deskShadow).join(''), 'top');
  s += DESK.map(d => svg(d.x, d.y, d.w, d.h, d.svg(), 'prop', `data-id="${d.id}"`)).join('');
  s += svg(0, 0, w, h, `<g>${STEAM(3)}</g><g>${STEAM(2)}</g>`, 'top steams') + svg(0, 0, w, h, D.light(), 'top light');
  if (hint) s += svg(1800, 762, 176, 84, `<g id="hint"><path d="M2 6L172 0L176 78L6 84Z" fill="#ffd76a"/><g font-family="Caveat" font-weight="700" text-anchor="middle" fill="#20262e"><text x="88" y="36" font-size="33">click to</text><text x="88" y="67" font-size="33">investigate</text></g></g>`, 'top');
  root.innerHTML = s;
  const el = Object.fromEntries($$(root, '.card').map(e => [e.dataset.id, e])), prop = Object.fromEntries($$(root, '.prop').map(e => [e.dataset.id, e]));
  const S = $(root, '.strings'), rings = $$(root, '.ring'), tide = $$(root, '.tide'), scr = $$(root, '.scr'), candles = $$(root, '.candle'), drips = $$(root, '.drip'), steams = $$(root, '.steams g').map(g => $$(g, '.steam'));
  const id = k => $(root, '#' + k), fk = el.football.firstChild, el3 = $$(root, '#electrons circle'), bars = $$(prop.laptop, 'rect').slice(2, 5), barW = bars.map(b => +b.getAttribute('width'));
  fk.pauseAnimations();
  const pose = c => { c.now = [c.at[0], c.at[1], c.at[2] + (c.sway || 0) + (c.tilt || 0), c.at[3]]; };
  const place = () => { for (const c of CARDS) { pose(c); const [x, y, r, k] = c.now, a = r * Math.PI / 180, p = D.pinAt(c), dx = k * c.pin[0], dy = k * c.pin[1];
    // turn about the pin, so a swaying card hangs from it
    el[c.id].style.transform = `translate(${p[0]}px,${p[1]}px) rotate(${r}deg) scale(${k}) translate(${-c.pin[0]}px,${-c.pin[1]}px)`; } };
  const at = key => { const [k, xy] = key.split(':'), c = CARDS.find(q => q.id == k), p = D.pinAt(c); if (!xy) return p; const [x, y] = xy.split(',').map(Number), a = c.now[2] * Math.PI / 180, s = c.now[3], u = s * (x - c.pin[0]), v = s * (y - c.pin[1]); return [p[0] + u * Math.cos(a) - v * Math.sin(a), p[1] + u * Math.sin(a) + v * Math.cos(a)]; };
  S.innerHTML = STRINGS.map(() => `<path class="ss" stroke="#2a1200" stroke-opacity=".32" stroke-width="5" fill="none" transform="translate(4 9)"/><path stroke="#c22a24" stroke-width="5" fill="none"/><path stroke="#ff8f80" stroke-width="1.500" stroke-dasharray="5 6" fill="none" opacity=".8"/><path class="pulse" pathLength="100" stroke="#ffe08a" stroke-width="5" stroke-linecap="round" fill="none"/>`).join('');
  const keys = [...new Set([...CARDS.map(c => c.id), ...STRINGS.flat()])]; S.insertAdjacentHTML('beforeend', keys.map(k => `<g data-pin="${k}">${D.pinSVG(0, 0)}</g>`).join(''));
  const paths = $$(S, ':scope>path'), pins = $$(S, '[data-pin]');
  const strings = () => { STRINGS.forEach(([a, b], i) => { const d = D.rope(at(a), at(b)); for (let k = 0; k < 4; k++) paths[i * 4 + k].setAttribute('d', d); }); pins.forEach(g => { const p = at(g.dataset.pin); g.setAttribute('transform', `translate(${p[0].toFixed(1)} ${p[1].toFixed(1)})`); }); };
  // when each string lights up: outward from the subject
  const START = [2.4, 1.2, 1.2, 2.4, 3.6, 1.2, 2.4, 3.6, 1.2, 1.2, 1.2, 2.4, 2.4, 3.6, 4.8, 3.6, 2.4], BACK = new Set([0, 1, 8]);
  const steam = (list, x, y, t, n) => list.forEach((p, i) => { const u = ((t / LOOP * 4 + i / n) % 1), yy = y - u * 92, xx = x + (i - (n - 1) / 2) * 34, q = 13 * Math.sin(u * 7 + i); p.setAttribute('d', `M${xx + q} ${yy}q${11} ${-15} 0 -30t0 -30`); p.setAttribute('opacity', (.95 * Math.sin(u * Math.PI)).toFixed(2)); });
  function tick(t, look) {
    t = ((t % LOOP) + LOOP) % LOOP;
    for (const c of CARDS) { const w = SWAY[c.id]; c.sway = w ? w[1] * wave(t, w[0], w[2]) : 0; }
    place(); strings();
    paths.forEach((p, i) => { if (i % 4 != 3) return; const k = i >> 2, u = clamp((t - START[k]) / 1.3, -.01, 1.01), v = BACK.has(k) ? 1 - u : u, q = v * 114 - 14; p.setAttribute('stroke-dasharray', `0 ${Math.max(0, q)} ${Math.max(0, Math.min(14, 14 + Math.min(q, 0)))} 200`); p.setAttribute('opacity', u <= 0 || u >= 1 ? 0 : 1); });
    // the photo that moves: the flick, slow motion through the bicycle kick, the celebration, then a camera flash
    const kt = t < 2 ? 9 + t * .5 : t < 7 ? 10 + (t - 2) * .17 : 10.85 + (t - 7) * .5; fk.setCurrentTime(kt);
    id('flash').setAttribute('opacity', Math.max(clamp(1 - t / .35), clamp((t - 11.8) / .2)).toFixed(2));
    // comic
    const p = (t % 4) / 4, x = p < .25 ? 118 + ease(p / .25) * 96 : p < .7 ? 214 : 214 + ease((p - .7) / .2) * 190; id('mb').setAttribute('transform', `translate(${x.toFixed(1)} ${(64 + (p > .25 && p < .7 ? 3 * Math.sin(p * 60) : 0)).toFixed(1)})`); id('mb').setAttribute('opacity', p < .06 ? 0 : 1); id('mbs').setAttribute('transform', `rotate(${(p * 540).toFixed(0)})`);
    id('ghost').setAttribute('opacity', (.12 + .88 * Math.max(1 - ease(p / .4), ease((p - .9) / .1))).toFixed(2)); id('swish').setAttribute('opacity', p > .74 && p < .97 ? 1 : 0);
    const j = ((t + 1) % 4) / 4, up = j < .3 ? ease(j / .3) : 1 - ease((j - .3) / .4), hit = clamp((j - .3) / .3), vx = j < .3 ? 236 + 60 * (1 - j / .3) ** 2 : 236 + 130 * hit, vy = j < .3 ? 172 - 40 * (1 - j / .3) : 172 + 90 * hit; id('jump').setAttribute('transform', `translate(0 ${(16 - 16 * up).toFixed(1)})`); id('mv').setAttribute('transform', `translate(${vx.toFixed(1)} ${vy.toFixed(1)}) rotate(${(j * 400).toFixed(0)})`); id('bam').setAttribute('opacity', j > .3 && j < .75 ? 1 : 0);
    const L = ((t + 2.6) % 6) / 6, open = L < .5 ? ease((L - .1) / .06) : 1 - ease((L - .8) / .1); id('shackle').setAttribute('transform', `translate(0 ${(-9 * open).toFixed(1)}) rotate(${(-9 * open).toFixed(1)} 136 326)`); id('bolt').setAttribute('opacity', L > .1 && L < .8 ? (Math.floor(t * 6) % 3 ? 1 : .35) : .12);
    // the wall
    const b = t > 5 && t < 5.17 || t > 9.4 && t < 9.57; const g = look || [t > 6 && t < 8 ? -3 : t > 8 && t < 10.5 ? 3.5 : 0, t > 6 && t < 8 ? 2 : 0]; id('eyes').setAttribute('transform', `translate(${g[0]} ${b ? 102.600 : g[1]}) scale(1 ${b ? .1 : 1})`);
    rings.forEach((r, i) => { const u = ((t / LOOP * 3 - i / 13) % 1 + 1) % 1; r.setAttribute('stroke', u < .16 ? '#ff7a1a' : '#a8590f'); });
    tide.forEach((r, i) => { const on = ((i - Math.floor(t * 6)) % 6 + 6) % 6 == 0; r.setAttribute('stroke', on ? '#ffb4cf' : '#8f98ff'); r.setAttribute('stroke-width', on ? 2.6 : 1.2); });
    id('beam').setAttribute('transform', `rotate(${(11.5 * Math.cos(t / LOOP * 2 * TAU)).toFixed(2)} 156 124)`);
    id('top').setAttribute('transform', `rotate(${(7 * wave(t, 4)).toFixed(1)} 105 100)`);
    candles.forEach((c, i) => c.setAttribute('opacity', t > 11.4 ? 0 : t > .3 + i * .28 ? 1 : 0));
    drips.forEach((d, i) => { const u = ((t / LOOP * [1, 2, 1, 2, 1][i] + i * .23) % 1); d.setAttribute('pathLength', 1); d.setAttribute('stroke-width', 6); d.setAttribute('stroke-dasharray', `${(.15 + .85 * ease(u / .7)).toFixed(3)} 9`); d.setAttribute('opacity', u > .93 ? ((1 - u) / .07).toFixed(2) : 1); });
    scr.forEach((c, i) => { const s0 = [4.2, 3, 5.8][i % 3], u = t > 11.5 ? 1 - (t - 11.5) / .5 : ease((t - s0) / .8); c.setAttribute('stroke-dasharray', `${Math.max(.0001, u).toFixed(4)} 9`); c.style.visibility = u < .01 ? 'hidden' : ''; });
    id('hat').setAttribute('transform', `translate(131 ${(292 - 20 * hop(t, 7.4, 1.5)).toFixed(1)}) rotate(${(-13 * hop(t, 7.4, 1.5)).toFixed(1)})`);
    id('arrow').setAttribute('transform', `translate(0 ${(5 * wave(t, 12)).toFixed(1)})`); id('grin').setAttribute('d', `M44 108Q75 ${(152 + 7 * wave(t, 3)).toFixed(1)} 106 108`);
    if (hint) id('hint').setAttribute('transform', `translate(88 42) scale(${(1 + .045 * wave(t, 6)).toFixed(3)}) translate(-88 -42)`);
    // the desk
    const ball = (k, y, sp) => { prop[k].style.transform = `translateY(${-y}px) rotate(${sp}deg)`; };
    ball('basket', 74 * hop(t, 1, .85) + 30 * hop(t, 1.85, .55) + 10 * hop(t, 2.4, .35), 0); ball('volley', 60 * hop(t, 5.4, .8) + 22 * hop(t, 6.2, .5), 0); ball('ball', 0, 5 * wave(t, 2));
    bars.forEach((r, i) => r.setAttribute('width', (barW[i] * (t > 11.6 ? 1 - ease((t - 11.6) / .4) : ease((t - .5 - i * .7) / .8))).toFixed(1))); id('cursor').setAttribute('opacity', Math.floor(t * 2) % 2 ? 0 : 1);
    el3.forEach((c, i) => { const a = (t / LOOP * 5 + i / 3) * TAU, r = i * 60 * Math.PI / 180, ex = 74 * Math.cos(a), ey = 26 * Math.sin(a); c.setAttribute('cx', (85 + ex * Math.cos(r) - ey * Math.sin(r)).toFixed(1)); c.setAttribute('cy', (76 + ex * Math.sin(r) + ey * Math.cos(r)).toFixed(1)); });
    steam(steams[0], 676, 828, t, 3); steam(steams[1], 1424, 806, t, 2);
  }
  return { el, prop, tick, place, strings, at };
}
