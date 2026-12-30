import { build } from './scene.js'; import { CARDS, STRINGS, STAGE } from './cards.js'; import * as D from './draw.js'; import { FILES, CLUES } from './case.js';
const $ = s => document.querySelector(s), view = $('#view'), stage = $('#stage'), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const wall = D.wall().split('</defs>')[0] + `</defs><image href="wall.webp" width="${STAGE.w}" height="${STAGE.h}"/>`;
const S = build(stage, { wall }), { el, prop } = S, card = k => CARDS.find(c => c.id == k), order = Object.keys(FILES);
const seen = new Set(), found = new Set(); let open = null, uv = false, T = 7.8, look = [0, 0], done = false;

// ---- hidden ink ----
stage.insertAdjacentHTML('beforeend', `<div id="dark"></div><svg id="ink" width="${STAGE.w}" height="${STAGE.h}" viewBox="0 0 ${STAGE.w} ${STAGE.h}"><g font-family="Permanent Marker" text-anchor="middle" fill="#b8ff5e" stroke="#0b0626" stroke-opacity=".75" stroke-width="7" paint-order="stroke">${CLUES.map(([x, y, r, z, l]) => `<g transform="translate(${x} ${y}) rotate(${r})">${l.map((t, i) => `<text y="${i * z * 1.1}" font-size="${z}">${t}</text>`).join('')}</g>`).join('')}</g></svg>`);
const torchAt = (x, y) => { torch = [x, y]; $('#dark').style.background = `radial-gradient(circle at ${x + 1200}px ${y + 1200}px,#7a4bff3d 0 130px,#2a0f7a99 215px,#07041af0 300px)`; const m = `radial-gradient(circle at ${x}px ${y}px,#000 150px,#0000 240px)`; $('#ink').style.maskImage = m; $('#ink').style.webkitMaskImage = m; if (uv) CLUES.forEach((c, i) => { if (!found.has(i) && Math.hypot(c[0] - x, c[1] + 15 - y) < 125) { found.add(i); count(); if (found.size == CLUES.length) tip('All the hidden ink found. Good eyes.'); } }); };
let torch = [1024, 480];
const setUV = on => { uv = on; document.body.classList.toggle('uv', on); $('#torch').setAttribute('aria-pressed', on); if (on) { close(); torchAt(...torch); tip(matchMedia('(pointer:coarse)').matches ? 'Drag the light around. Some notes only show under UV.' : 'Sweep the light around. Some notes only show under UV.'); } count(); };
const count = () => { $('#count').textContent = uv ? `Ink ${found.size}/${CLUES.length}` : `Evidence ${seen.size}/${CARDS.length}`; };
let tipT; const tip = t => { const e = $('#tip'); e.textContent = t; e.classList.remove('off'); clearTimeout(tipT); tipT = setTimeout(() => e.classList.add('off'), 5000); };

// ---- camera ----
let V = { x: 0, y: 0, k: 1 }, goal = null; const narrow = () => innerWidth <= 760;
const minK = () => Math.min(innerWidth / STAGE.w, innerHeight / STAGE.h);
const apply = () => { stage.style.transform = `translate(${V.x}px,${V.y}px) scale(${V.k})`; };
const hold = v => { const a = (p, size, win) => size <= win ? (win - size) / 2 : Math.min(win * .35, Math.max(win * .65 - size, p)); v.x = a(v.x, STAGE.w * v.k, innerWidth); v.y = a(v.y, STAGE.h * v.k, innerHeight); return v; };
const fitted = () => { const k = narrow() ? Math.max(minK(), innerHeight * .62 / STAGE.h) : minK(); return hold({ k, x: innerWidth / 2 - 1024 * k, y: (innerHeight - STAGE.h * k) / 2 }); };
const go = v => { if (still) { V = v; goal = null; apply(); } else goal = v; };
const focusOn = c => { const n = narrow(), W = n ? innerWidth : innerWidth - Math.min(430, innerWidth * .38) - 24, H = n ? innerHeight * .44 : innerHeight, k = Math.min(1.7, (W * .72) / (c.w * c.at[3]), (H * .72) / (c.h * c.at[3])); go({ k, x: W / 2 - (c.at[0] + c.w * c.at[3] / 2) * k, y: H / 2 - (c.at[1] + c.h * c.at[3] / 2) * k }); };
const zoom = (f, cx, cy) => { goal = null; const k = Math.min(3, Math.max(minK(), V.k * f)); V = { k, x: cx - (cx - V.x) * k / V.k, y: cy - (cy - V.y) * k / V.k }; hold(V); apply(); };
const toStage = e => [(e.clientX - V.x) / V.k, (e.clientY - V.y) / V.k];

// ---- case files ----
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
function show(k) { if (uv) setUV(false); const f = FILES[k], links = [...new Set(STRINGS.map(p => p.map(q => q.split(':')[0])).filter(p => p.includes(k)).map(([a, b]) => a == k ? b : a))]; open = k; seen.add(k); el[k].classList.add('seen'); el[k].setAttribute('aria-label', `${f.t}, opened`); count();
  $('#body').innerHTML = `<p class="no">Exhibit ${f.no} of ${CARDS.length}</p><h2 id="ft" tabindex="-1">${esc(f.t)}</h2>${f.q ? `<blockquote>“${esc(f.q.text)}”<cite>${esc(f.q.by)}</cite></blockquote>` : ''}${f.p.map(p => `<p>${esc(p)}</p>`).join('')}${f.code ? `<code>${esc(f.code)}</code>` : ''}${f.rows ? `<dl>${f.rows.map(r => `<dt>${r[0]}</dt><dd>${r[1]}<small>${r[2]}</small></dd>`).join('')}</dl>` : ''}${f.l ? `<p class="links">${f.l.map(l => `<a href="${l[1]}" target="_blank" rel="noopener">${l[0]}</a>`).join('')}</p>` : ''}<div class="trail"><p>The string leads to</p>${links.map(l => `<button data-go="${l}">${esc(FILES[l].t)}</button>`).join('')}</div>`;
  const a = $('#file'); a.hidden = false; a.scrollTop = 0; $('#ft').focus({ preventScroll: true }); focusOn(card(k)); $('#tip').classList.add('off'); }
function close(back) { if (!open) return; const k = open; open = null; $('#file').hidden = true; if (back) el[k].focus({ preventScroll: true }); if (seen.size == CARDS.length && !done) { done = true; $('#closed').hidden = false; $('#closed a').focus(); } else if (back) go(fitted()); }
$('#close').onclick = () => close(true); $('#body').onclick = e => { const k = e.target.dataset.go; if (k) show(k); };
$('#again').onclick = () => { $('#closed').hidden = true; go(fitted()); $('#fit').focus(); };
$('#torch').onclick = () => { go(fitted()); setUV(!uv); }; $('#fit').onclick = () => { close(false); go(fitted()); };

// ---- things on the desk ----
const jump = (k, h, spin) => !still && prop[k].animate([0, .15, .3, .5, .68, .78, .88, .94, 1].map(u => { const y = u < .68 ? 4 * h * (u / .68) * (1 - u / .68) : u < .88 ? h * .9 * ((u - .68) / .2) * (1 - (u - .68) / .2) : h * .3 * ((u - .88) / .12) * (1 - (u - .88) / .12); return { transform: `translateY(${-y}px) rotate(${spin * u}deg)`, offset: u }; }), { duration: 1500, composite: 'add' });
let bites = 0; const b = prop.burger; b.innerHTML = `<mask id="bm" maskUnits="userSpaceOnUse" x="-20" y="-60" width="300" height="300"><rect x="-20" y="-60" width="300" height="300" fill="#fff"/><g id="bites"></g></mask>${b.firstChild.outerHTML}<g mask="url(#bm)">${[...b.children].slice(1).map(x => x.outerHTML).join('')}</g>`;
const eat = () => { bites++; const at = [[206, 58], [196, 118], [140, 36], [128, 104], [62, 60], [56, 124]][bites - 1]; if (!at) { bites = 0; $('#bites').innerHTML = ''; return tip('Fresh evidence has arrived.'); } $('#bites').innerHTML += '<rect x="140" y="-60" width="90" height="74"/>' + [[0, 0, 40], [-22, -24, 24], [-26, 14, 26], [10, 30, 28], [26, -26, 30]].map(c => `<circle cx="${at[0] + c[0]}" cy="${at[1] + c[1]}" r="${c[2]}"/>`).join(''); if (bites == 6) { $('#bites').innerHTML = '<rect x="-20" y="-60" width="300" height="300"/>'; tip('The evidence has been eaten.'); } };
const spin = () => !still && prop.atom.animate([{ transform: 'rotate(0)' }, { transform: 'rotate(1080deg)' }], { duration: 1600, easing: 'cubic-bezier(.2,.7,.2,1)' });
const PROPS = { basket: ['Bounce the basketball', () => jump('basket', 330, 360)], ball: ['Kick the football', () => jump('ball', 420, 720)], volley: ['Set the volleyball', () => jump('volley', 380, -360)], burger: ['Take a bite of the burger', eat], laptop: ['Open the Isoline file', () => show('isoline')], mug: ['Coffee', () => tip('Still warm. The subject cannot be far.')], books: ['Books', () => tip('Python, valuation, statistics. Spines well worn.')], atom: ['Spin the atom', spin], folder: ['Open the subject’s file', () => show('subject')], glass: ['Switch the UV torch on', () => setUV(true)] };
for (const k in PROPS) { const e = prop[k]; e.setAttribute('tabindex', 0); e.setAttribute('role', 'button'); e.setAttribute('aria-label', PROPS[k][0]); }
for (const k of order) { const e = el[k]; e.tabIndex = 0; e.setAttribute('role', 'button'); e.setAttribute('aria-label', FILES[k].t); e.firstChild.setAttribute('aria-hidden', true); }

// ---- pointer: drag a card, pan the wall, pinch, or sweep the torch ----
const P = new Map(); let drag = null, pinch = 0;
view.addEventListener('pointerdown', e => { if (e.button) return; view.setPointerCapture(e.pointerId); P.set(e.pointerId, e); goal = null; $('#tip').classList.add('off');
  if (P.size == 2) { if (drag?.c) drop(); drag = null; const [p, q] = [...P.values()]; pinch = Math.hypot(p.clientX - q.clientX, p.clientY - q.clientY); return; }
  const c = !uv && e.target.closest('.card'), p = !uv && e.target.closest('.prop'); drag = { c: c && card(c.dataset.id), p: p && p.dataset.id, x: e.clientX, y: e.clientY, moved: false }; if (uv) torchAt(...toStage(e)); });
const drop = () => { el[drag.c.id].classList.remove('held'); drag.c.tilt = 0; };
view.addEventListener('pointermove', e => { look = [Math.max(-4, Math.min(4, (e.clientX - V.x - 1026 * V.k) / 90)), Math.max(-3, Math.min(3, (e.clientY - V.y - 275 * V.k) / 90))]; if (uv && e.pointerType == 'mouse') torchAt(...toStage(e)); if (!P.has(e.pointerId)) return; const old = P.get(e.pointerId); P.set(e.pointerId, e);
  if (P.size == 2) { const [p, q] = [...P.values()], d = Math.hypot(p.clientX - q.clientX, p.clientY - q.clientY); if (pinch) zoom(d / pinch, (p.clientX + q.clientX) / 2, (p.clientY + q.clientY) / 2); pinch = d; return; }
  if (!drag) return; const dx = e.clientX - old.clientX, dy = e.clientY - old.clientY; if (!drag.moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 7) { P.set(e.pointerId, old); return; }
  if (!drag.moved) { drag.moved = true; if (drag.c) { const n = el[drag.c.id]; n.classList.add('held'); stage.insertBefore(n, stage.querySelector('.strings')); } else view.classList.add('pan'); }
  if (drag.c) { const c = drag.c, s = c.at[3]; c.at[0] = Math.max(40, Math.min(STAGE.w - 40 - c.w * s, c.at[0] + dx / V.k)); c.at[1] = Math.max(24, Math.min(STAGE.h - 40 - c.h * s, c.at[1] + dy / V.k)); c.tilt = (c.tilt || 0) * .8 + Math.max(-9, Math.min(9, dx * .5)) * .2; if (still) S.tick(T); }
  else if (uv) torchAt(...toStage(e)); else { V.x += dx; V.y += dy; hold(V); apply(); } });
const up = e => { if (!P.delete(e.pointerId)) return; pinch = 0; view.classList.remove('pan'); const d = drag; if (!d) return; if (d.c && d.moved) { drop(); if (still) S.tick(T); } drag = null; if (d.moved || uv || e.type == 'pointercancel') return; if (d.c) show(d.c.id); else if (d.p) PROPS[d.p][1](); else close(true); };
view.addEventListener('pointerup', up); view.addEventListener('pointercancel', up);
view.addEventListener('wheel', e => { e.preventDefault(); zoom(Math.exp(-Math.max(-60, Math.min(60, e.deltaY)) * .004), e.clientX, e.clientY); }, { passive: false });
addEventListener('keydown', e => { const t = document.activeElement; if (e.key == 'Escape') { if (!$('#closed').hidden) $('#again').click(); else if (uv) setUV(false); else close(true); }
  else if (uv && e.key.startsWith('Arrow')) { e.preventDefault(); const d = { ArrowLeft: [-40, 0], ArrowRight: [40, 0], ArrowUp: [0, -40], ArrowDown: [0, 40] }[e.key]; torchAt(Math.max(0, Math.min(STAGE.w, torch[0] + d[0])), Math.max(0, Math.min(STAGE.h, torch[1] + d[1]))); }
  else if ((e.key == 'Enter' || e.key == ' ') && t?.dataset.id) { e.preventDefault(); if (el[t.dataset.id]) show(t.dataset.id); else PROPS[t.dataset.id][1](); } });
view.addEventListener('scroll', () => { view.scrollLeft = view.scrollTop = 0; }); // focusing off-screen evidence must not scroll the wall away
let lastW = innerWidth; addEventListener('resize', () => { if (innerWidth == lastW && narrow()) return; lastW = innerWidth; open ? focusOn(card(open)) : go(fitted()); });

// ---- run ----
V = fitted(); apply(); count(); setTimeout(() => $('#tip').classList.add('off'), 7000); S.tick(T);
Promise.all(['20px "Special Elite"', '700 20px Caveat', '20px "Permanent Marker"', '20px Anton'].map(f => document.fonts.load(f))).then(() => document.documentElement.dataset.ready = 1);
if (!still) { let last = performance.now(), acc = 0; const f = now => { const dt = Math.min(.1, (now - last) / 1000); last = now; if (goal) { const q = 1 - Math.exp(-dt * 8); for (const i in V) V[i] += (goal[i] - V[i]) * q; if (Math.abs(goal.k - V.k) < .001 && Math.hypot(goal.x - V.x, goal.y - V.y) < .5) { V = goal; goal = null; } apply(); } T += dt; acc += dt; if (acc > .032 || drag?.c) { acc = 0; S.tick(T, look); } requestAnimationFrame(f); }; requestAnimationFrame(f); }
