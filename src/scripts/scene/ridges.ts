/* The landing's land: five ridges and the near ground, a carved mountain, the lookout in its stand of pines, a fire plume
   behind the far ridge, hawks and geese, two strips of cloud, and the near bluff. Ported from the mockup (app.js 85-120,
   361-400, 486-519, 1173-1210) onto the composited layer host: each ridge is its own <svg class="layer">, so the pan and the
   depth effect move it without repainting the rest. The tower's setting is the forest one (the old A/B option is gone). */
import { S, reduce, body, isWide, hero, settled } from '../state';
import { W, H, el, pine, rng, noise1, fbm1, TOWER_X } from './util';
import { LAND } from './layers';
import { fns, R, type RidgeLayer } from './ridges/shared';
import { crests, buildMountain, mtnLight } from './ridges/mountain';
import { drawTower, forestPines, farTower } from './ridges/tower';
import { plume } from './ridges/plume';
import { setBirdsHost, birdsAtDawn, startBirds } from './ridges/birds';
import { buildClouds, placeFar } from './ridges/clouds';
import { drawBluff } from './ridges/bluff';

export { drawBluff, mtnLight, placeFar, birdsAtDawn, startBirds, buildClouds };

/* wide screens keep a low natural line on the near hill (nothing is written on it); narrow ones keep the original round hill */
const HILL = { wide: [[60, -30, 420], [1420, -120, 170]], narrow: [[300, -300, 760], [1420, -120, 170]] };
const LAYERS: RidgeLayer[] = [
  { id: 1, base: 575, amp: 40, freq: 1 / 140, seed: 11, fill: 'ridge-1', speed: .15, pine: [4, 3, 9],    bumps: [[300, -30, 200], [1250, -60, 180]] },
  { id: 2, base: 612, amp: 30, freq: 1 / 200, seed: 23, fill: 'ridge-2', speed: .25, pine: null,         bumps: [[860, -300, 230], [640, -60, 150], [1050, -90, 160]] },
  { id: 3, base: 655, amp: 22, freq: 1 / 170, seed: 37, fill: 'ridge-3', speed: .40, pine: [9, 4, 12],   bumps: [[160, -30, 160]] },
  { id: 4, base: 700, amp: 26, freq: 1 / 150, seed: 51, fill: 'ridge-4', speed: .60, pine: [15, 5, 18],  bumps: [[1280, -40, 200]] },
  { id: 5, base: 752, amp: 26, freq: 1 / 140, seed: 61, fill: 'ridge-5', speed: .80, pine: [26, 6, 24],  bumps: [] },
  { id: 6, base: 836, amp: 16, freq: 1 / 130, seed: 67, fill: 'ground',  speed: 1.0, pine: [58, 10, 40], bumps: HILL.wide,
    plateau: { h: 0, x0: 780, x1: 1100 } },   // the near hillside; no intro is written on it any more, so it keeps its natural line
];
/* a ridge reads its bumps and plateau live, so the near hill can be reshaped by fitHill() without being rebuilt */
const ridgeY = (L: RidgeLayer) => { const n = noise1(L.seed); return (x: number) => { let y = L.base + fbm1(n, x * L.freq) * L.amp;
  for (const [bx, by, bw] of L.bumps) { const d = (x - bx) / bw; y += by * Math.exp(-d * d * 2.2) * (1 + .1 * Math.abs(fbm1(n, x / 40))); }
  if (L.plateau) { const { h, x0, x1 } = L.plateau, u = Math.min(1, Math.max(0, (x - x0) / (x1 - x0))); y -= h * (1 - u * u * (3 - 2 * u)); } return y; }; };
const ridgeD = (f: (x: number) => number) => { let d = `M0 ${H + 400}L0 ${f(0).toFixed(1)}`; for (let x = 0; x <= W; x += 6) d += `L${x} ${f(x).toFixed(1)}`; return d + `L${W} ${H + 400}Z`; };
const pinesD = (L: RidgeLayer, f: (x: number) => number, kx: (x: number) => number = () => 1) => { const [ph, gapMin, gapVar] = L.pine!, r = rng(L.seed * 7); let x = -10, pd = '';
  while (x < W + 10) { const h = ph * (.7 + r() * .9) * kx(x), w = h * (.34 + r() * .1); if (r() > .12) pd += pine(+x.toFixed(1), +(f(x) + 4).toFixed(1), +h.toFixed(1), +w.toFixed(1)); x += gapMin + r() * gapVar; }
  return pd; };
const FOG: Record<number, [number, number, number]> = { 2: [572, 92, 1], 3: [612, 92, .8], 4: [662, 88, .55] };

/* build (or rebuild) the landing's land on LAND.ridges */
export function buildRidges() {
  const land = LAND.ridges; if (!land) return;
  land.clear(); R.gen++; R.land = land; R.defs = land.defs; R.GROUND = null; R.BLUFF = null; R.MTN = null;
  for (const k in fns) delete fns[+k];
  LAYERS[5].bumps = isWide() ? HILL.wide : HILL.narrow; LAYERS[5].plateau!.h = 0;
  /* the fog that lies along the far ridges */
  const fog = el('linearGradient', { id: 'fogg', x1: 0, y1: 0, x2: 0, y2: 1 }, land.defs);
  el('stop', { offset: 0, 'stop-color': 'var(--sky-horizon)', 'stop-opacity': 0 }, fog); el('stop', { offset: 1, 'stop-color': 'var(--sky-horizon)', 'stop-opacity': .95 }, fog);
  /* birds fly behind the mountains: their layer comes first */
  const birds = land.layer(0, 'birds'); birds.dataset.speed = '0'; setBirdsHost(birds);
  LAYERS.forEach((L, i) => {
    const f = ridgeY(L); fns[L.id] = f;
    const g = land.layer(L.speed); g.dataset.speed = String(L.speed); g.style.transitionDelay = `${120 + i * 90}ms`;
    if (L.id === 1) plume(g, f);
    const lg = el('linearGradient', { id: 'rg' + L.id, x1: 0, y1: 0, x2: 0, y2: 1 }, land.defs);
    el('stop', { offset: 0, 'stop-color': L.fill === 'ground' ? 'var(--ground)' : `color-mix(in oklab, var(--${L.fill}) 84%, var(--sky-horizon))` }, lg);
    el('stop', { offset: .22, 'stop-color': `var(--${L.fill})` }, lg);
    const ridgeEl = el('path', { d: ridgeD(f), fill: `url(#rg${L.id})`, style: `fill:url(#rg${L.id})` }, g);
    if (L.id === 1 || L.id === 2) crests(g, L, f, ridgeEl);
    if (L.id === 2) buildMountain(g, f, ridgeEl);
    /* forest setting: the valley's own treeline thickens toward the tower, taller and closer-set, so it stands in the forest
       rather than beside a clump. Same trees, same colour; every other one stands behind the legs, the rest in front */
    if (L.id === 5) { const [back, front] = forestPines(L, f); el('path', { d: back, fill: `var(--${L.fill})` }, g); drawTower(g, TOWER_X, f(TOWER_X) + 6, f); el('path', { d: front, fill: `var(--${L.fill})` }, g); }
    if (L.id === 1) farTower(g, f, 1365);
    if (L.id === 6) R.BLUFF = el('g', { class: 'bluff' }, g);
    if (L.pine && L.id !== 5) { const pinesEl = el('path', { d: pinesD(L, f), fill: `var(--${L.fill})` }, g); if (L.plateau) R.GROUND = { L, f, ridgeEl, pinesEl, wide: isWide() }; }
    if (FOG[L.id]) { const [fy, fh, k] = FOG[L.id]; el('rect', { x: -20, y: fy, width: W + 40, height: fh, fill: 'url(#fogg)', style: `fill:url(#fogg);opacity:calc(var(--fog) * ${k})` }, g); }
    if (L.id === 2) { const ly = 668; el('path', { d: `M520 ${ly}C600 ${ly - 9} 720 ${ly - 8} 860 ${ly + 2}C780 ${ly + 11} 610 ${ly + 11} 520 ${ly}Z`, fill: 'var(--lake)', opacity: .8 }, g); }
  });
  buildClouds();
}

/* the scene's viewBox: the whole valley, or a crop around the tower when the box is tall; the orb's svg keeps the same frame */
export function frame() { const land = LAND.ridges; if (!land) return; const b = land.root.getBoundingClientRect(), a = b.width / Math.max(1, b.height); let vb: string;
  if (a < 1.2) { const vw = Math.min(1440, Math.max(560, 900 * a)), x0 = Math.min(1440 - vw, Math.max(0, 1000 - vw / 2)); vb = `${x0.toFixed(1)} 0 ${vw.toFixed(1)} 900`; }
  else vb = `0 0 ${W} ${H}`;
  land.setViewBox(vb); const orbSvg = document.getElementById('orbsvg'); if (orbSvg) orbSvg.setAttribute('viewBox', vb); }

/* wide, short screens crop the scene hard from the top (it is anchored at the bottom), which lifts the horizon into the title.
   The scene box can run below the hero, which clips it: a little foreground goes, sky comes back, and the ridges behind the title
   stay under the tagline. Capped so the tower's base stays in view. */
export function frameScene() { const sceneEl = document.querySelector<HTMLElement>('.scene'), title = document.querySelector('.hero-title'); if (!sceneEl) return; sceneEl.style.height = ''; if (!isWide() || !title || !fns[1]) return;
  const hb = hero().getBoundingClientRect(), tb = title.getBoundingClientRect(), Hh = hb.height, Ww = hb.width;
  const need = tb.bottom - hb.top + 18; let H2 = Hh;
  for (let i = 0; i < 4; i++) { const s = Math.max(Ww / 1440, H2 / 900), ox = (Ww - 1440 * s) / 2; let Rr = 900;
    for (let x = Math.max(0, (tb.left - hb.left - ox) / s); x <= Math.min(1440, (tb.right - hb.left - ox) / s); x += 8) for (const id of [1, 2, 3, 4, 5]) Rr = Math.min(Rr, fns[id](x) - 6);
    H2 = Math.max(Hh, Math.min(Hh + 110 * s, need + (900 - Rr) * s)); }
  if (H2 > Hh + .5) sceneEl.style.height = H2.toFixed(0) + 'px'; }

/* the near hill: nothing is written on it any more, so wide screens keep its low natural line and narrow ones the original
   round hill; it is only redrawn when the layout crosses between the two */
export function fitHill() { const G = R.GROUND; if (!G || !S.SW) return;
  const redraw = (mode: boolean | 'open', bumps: number[][]) => { cancelAnimationFrame(G.anim!); G.wide = mode; G.L.bumps = bumps; Object.assign(G.L.plateau!, { h: 0 }); G.k = 1;
    G.ridgeEl.setAttribute('d', ridgeD(G.f)); G.pinesEl.setAttribute('d', pinesD(G.L, G.f)); G.drawn = false; };
  if (isWide()) { if (G.wide !== 'open') redraw('open', HILL.wide); return; }
  if (G.wide !== false) redraw(false, HILL.narrow); }

/* the mist thins the clouds behind the summary while it sits over the sky */
export function mistTag() { const sum = document.querySelector('.hero-title .sum'); if (!sum) return; const b = sum.getBoundingClientRect(), over = [...sum.children].some(q => (q as HTMLElement).dataset.ink);
  for (const c of document.querySelectorAll<HTMLElement>('.scene .far, .scene .near')) { if (!over) { c.style.removeProperty('--mx'); continue; } const r = c.getBoundingClientRect(), ty = new DOMMatrix(getComputedStyle(c).transform).m42 || 0;
    c.style.setProperty('--mx', (b.left + b.width / 2 - r.left).toFixed(0) + 'px'); c.style.setProperty('--my', (b.top + b.height / 2 - r.top + ty).toFixed(0) + 'px');
    c.style.setProperty('--mrx', (b.width / 2 + 170).toFixed(0) + 'px'); c.style.setProperty('--mry', (b.height / 2 + 80).toFixed(0) + 'px'); } }

/* scroll parallax, for the stacked landing on narrow screens: far layers scroll slower than near ones */
let ticking = false;
export function scrollTick() { if (ticking) return; ticking = true; requestAnimationFrame(() => { ticking = false; const land = LAND.ridges, h = hero(); if (!land || !h) return; const y = Math.min(scrollY, h.offsetHeight);
  if (!reduce && settled()) { const els: (HTMLElement | SVGElement)[] = [...land.layers.filter(l => !l.classList.contains('birds')), ...document.querySelectorAll<HTMLElement>('#orbsvg .layer, .scene .far, .scene .near')];
    for (const l of els) l.style.transform = `translate(var(--dx,0px),var(--dy,0px)) translateY(${(y * (1 - +(l.dataset.speed || 0)) * .9).toFixed(1)}px)`; }
  if (y < h.offsetHeight) mistTag(); document.getElementById('header')?.classList.toggle('scrolled', scrollY > 40); body.classList.toggle('at-top', scrollY < innerHeight * .5); }); }
export function initScrollParallax() { addEventListener('scroll', scrollTick, { passive: true }); }

/* static inline SVG: move var()/color-mix() paints into style so every browser resolves them */
export function fixInlinePaints() { document.querySelectorAll<SVGElement>('[fill*="("],[stroke*="("]').forEach(n => { for (const k of ['fill', 'stroke'] as const) { const v = n.getAttribute(k); if (v && v.includes('(') && !v.startsWith('url(')) { n.style.setProperty(k, v); n.removeAttribute(k); } } }); }

export const getFns = () => fns;
export const getGround = () => R.GROUND;
