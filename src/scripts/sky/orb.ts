/* The sun and the moon: their arc over the landing, and where they park on the inner pages. */
import { el } from '../scene/util';
import { LAND } from '../scene/layers';
import { LANDS } from '../scene/lands';
import { S, $ } from '../state';
import { sstep } from '../color';
import { sky } from './shader';
import { moonShadow, MOON_F, MOON_K } from './palette';

/* the orb and its halo live in #orbsvg, in a layer of their own (it moves a little with the scroll parallax) */
let els: { orbG: SVGGElement; orb: SVGCircleElement; orbHalo: SVGCircleElement; moonShade: SVGPathElement; dayMoon: SVGGElement; dmDisc: SVGCircleElement; dmMaskDisc: SVGCircleElement; dmShade: SVGPathElement } | null = null;
export function orbEls() { if (els) return els; const orbSvg = $('orbsvg') as unknown as SVGSVGElement;
  /* the moon by day: the pale ghost of tonight's phase, ahead of the sun along the same arc, the way a waning moon leads it
     across the morning sky. Only its lit part shows; the rest is sky. Behind the sun, in a layer of its own */
  const dayMoon = el('g', { class: 'layer day-moon', 'data-speed': .04 }, orbSvg), dmDefs = el('defs', {}, dayMoon), dmMask = el('mask', { id: 'dm-lit' }, dmDefs);
  const dmMaskDisc = el('circle', { r: 30, fill: '#fff' }, dmMask), dmShade = el('path', { d: '', fill: '#000' }, dmMask);
  const dmDisc = el('circle', { r: 30, mask: 'url(#dm-lit)', style: 'fill:color-mix(in oklab, #fff 80%, var(--sky-horizon))' }, dayMoon);
  const orbG = el('g', { class: 'layer', 'data-speed': .06 }, orbSvg);
  const og = el('radialGradient', { id: 'orbglow' }, el('defs', {}, orbSvg)); el('stop', { offset: 0, 'stop-color': 'var(--orb)', style: 'stop-opacity:var(--halo,.4)' }, og); el('stop', { offset: 1, 'stop-color': 'var(--orb)', 'stop-opacity': 0 }, og);
  const orbHalo = el('circle', { r: 200, fill: 'url(#orbglow)' }, orbG), orb = el('circle', { r: 46, fill: 'var(--orb)' }, orbG);
  const moonShade = el('path', { d: '', style: 'fill:color-mix(in oklab, var(--sky-mid) 80%, var(--orb))' }, orbG); // tonight's phase; the dark side keeps a little earthshine
  return els = { orbG, orb, orbHalo, moonShade, dayMoon, dmDisc, dmMaskDisc, dmShade }; }

/* the landing's viewBox → screen: scene x 0 at its left edge, its bottom on the scene's bottom (xMidYMax slice) */
export const slice = () => { const [x, y, w, h] = (LAND.ridges?.viewBox || '0 0 1440 900').split(/\s+/).map(Number), vb = { x, y, width: w, height: h };
  const s = Math.max(S.SW / vb.width, S.SH / vb.height); return { vb, s, ox: (S.SW - vb.width * s) / 2, oy: S.SH - vb.height * s }; };

/* how high the sun and moon climb over the landing: their natural arc, lowered only as far as keeps the orb itself under the
   header on short windows */
export function fitOrb() { if (!S.SW) return; const { vb, s, oy } = slice(), hd = document.getElementById('header');
  const yMin = ((hd ? hd.offsetHeight : 84) + 46 * s + 18 - oy) / s + vb.y;   /* the lowest the orb's centre may sit, in scene units */
  S.ORB_AMP = Math.max(120, Math.min(410, 650 - yMin)); }

/* where the day moon sits for the hour, and how plainly it shows: it rides four and a half hours ahead of the sun, so it is
   high in the top right through the morning and sets in the early afternoon; a thin crescent is too faint to see by day */
export function placeDayMoon(h: number) { const { dayMoon, dmDisc, dmMaskDisc, dmShade } = orbEls(), day = h >= 6 && h <= 19.5, q = day ? (h - 6) / 13.5 + .33 : 2;
  const a = !day || q > 1 ? 0 : .3 * sstep(6.6, 8.2, h) * (1 - sstep(.86, 1, q)) * sstep(.12, .3, MOON_K);
  dayMoon.style.setProperty('--day-moon', a.toFixed(3)); if (!a) return;
  const x = 660 + 760 * q, y = 650 - S.ORB_AMP * Math.pow(Math.sin(Math.PI * q), .55);
  for (const c of [dmDisc, dmMaskDisc]) { c.setAttribute('cx', x.toFixed(1)); c.setAttribute('cy', y.toFixed(1)); }
  dmShade.setAttribute('d', moonShadow(x, y, 30, MOON_F)); }

export function orbPos(h: number) { const day = h >= 6 && h <= 19.5, p = day ? (h - 6) / 13.5 : (((h - 19.5) + 24) % 24) / 10.5, q = Math.min(1, Math.max(0, p));
  const y = 650 - S.ORB_AMP * Math.pow(Math.sin(Math.PI * q), .55);
  return { x: 660 + 760 * p, y, day }; }

/* ── away from home they sit just behind something at the edge of the page's land (a rim of the gorge, the tall pines by the
   lake, a corner post of the cab), morning on the left and evening on the right, so their light spills past it and the words
   keep the open sky. They still keep the day's course: up from behind the land at one edge, over the top of the frame around
   midday (only their glow crosses the sky above the page), and down behind the land at the other ── */
/* p: how far through its arc (0 rising, 1 setting); a: how high (0 on the horizon, 1 at the top) */
export function orbArc(h: number) { const day = h >= 6 && h <= 19.5, p = Math.min(1, Math.max(0, day ? (h - 6) / 13.5 : (((h - 19.5) + 24) % 24) / 10.5)); return { p, a: Math.pow(Math.sin(Math.PI * p), .55), day }; }
/* on a page that parks it: c, how far it has crossed (0 at the morning edge, 1 at the evening one); lift, how far it's gone up out of the frame */
export function orbPark(h: number) { const { p, a } = orbArc(h); return { c: sstep(.4, .6, p), lift: sstep(.3, .4, p) * (1 - sstep(.6, .7, p)), a }; }

export function orbTarget(): [number, number] { const L = LANDS[S.PAGE as keyof typeof LANDS]; if (!L || !L.land) return [0, 0]; const o = orbPos(S.hour), gm = L.land.ctm({ rest: true }), om = ($('orbsvg') as unknown as SVGSVGElement).getScreenCTM(); if (!gm || !om) return [0, 0];
  /* in the cab it hides behind the window's corner posts; elsewhere behind the edge of the land */
  const posts = S.PAGE === 'milestones' && innerWidth > 900 ? [...document.querySelectorAll('#page-milestones .cw.post.l, #page-milestones .cw.post.r')] : [];
  if (!L.park && posts.length < 2) { const op = new DOMPoint(L.orbX!(o), 0).matrixTransform(gm).matrixTransform(om.inverse()); return [op.x - o.x, 0]; }
  const tm = L.land.ctm() || gm, Sp = (x: number, y: number) => new DOMPoint(x, y).matrixTransform(tm), R = (o.day ? 48 : 40) * om.a, { c, lift, a } = orbPark(S.hour);
  /* behind a post the disc sits just outside it, its inner edge at the post's, so only its light spills into the glass */
  const pr = posts.map(e => e.getBoundingClientRect()).sort((p, q) => p.left - q.left), [xl, xr] = pr.length > 1 ? [pr[0].right - R, pr[pr.length - 1].left + R] : [Sp(L.park![0], 0).x, Sp(L.park![1], 0).x];
  const y0 = Sp(0, L.sky).y + R + 8, yTop = Math.min(y0 - 60, innerHeight * .27);
  const yPark = y0 - a * (y0 - yTop), t = new DOMPoint(xl + (xr - xl) * c, yPark + (-R * 2.4 - yPark) * lift).matrixTransform(om.inverse());
  return [t.x - o.x, t.y - o.y]; }

export function placeOrbDX() { const { orbG } = orbEls(); orbG.style.translate = `${(S.ORB_DX || 0).toFixed(1)}px ${(S.ORB_DY || 0).toFixed(1)}px`;
  const o = orbPos(S.hour), { vb, s: k, ox, oy } = slice(), sx = S.SW ? (ox + (o.x + (S.ORB_DX || 0) - vb.x) * k) / S.SW : .5, sy = S.SH ? (oy + (o.y + (S.ORB_DY || 0) - vb.y) * k) / S.SH : .5;
  sky.setOrb([Math.min(1.2, Math.max(-.2, sx)), 1 - sy]); }

let orbAnim = 0;
export function moveOrb(dur: number) { cancelAnimationFrame(orbAnim); const fx = S.ORB_DX || 0, fy = S.ORB_DY || 0, [tx, ty] = orbTarget(), st = performance.now();
  if (!dur || Math.hypot(tx - fx, ty - fy) < .5) { S.ORB_DX = tx; S.ORB_DY = ty; placeOrbDX(); sky.draw(); orbAnim = 0; return; }
  /* it re-aims every frame: the page it's heading for is still sliding into place, and it should land where that ends up.
     Measuring where it should land makes the browser lay the page out, so it looks again every eighth of a second, not every frame */
  let aim: [number, number] = [tx, ty], aimT = st;
  const step = (now: number) => { if (now - aimT > 120) { aim = orbTarget(); aimT = now; } const t = Math.min(1, (now - st) / dur), e = t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2, [ax, ay] = aim; S.ORB_DX = fx + (ax - fx) * e; S.ORB_DY = fy + (ay - fy) * e; placeOrbDX(); sky.draw(); if (t < 1) orbAnim = requestAnimationFrame(step); else orbAnim = 0; };
  orbAnim = requestAnimationFrame(step); }
/* as the clock turns, the orb keeps to its hiding place */
export function orbFollow() { if (S.PAGES_READY && S.PAGE !== 'home' && !orbAnim) { [S.ORB_DX, S.ORB_DY] = orbTarget(); placeOrbDX(); } }
