/* The sun and the moon: their arc over the landing (fitted under the commit arc), and where they park on the inner pages. */
import { el } from '../scene/util';
import { LAND } from '../scene/layers';
import { LANDS } from '../scene/lands';
import { S, $ } from '../state';
import { sstep } from '../color';
import { sky } from './shader';

/* the orb and its halo live in #orbsvg, in a layer of their own (it moves a little with the scroll parallax) */
let els: { orbG: SVGGElement; orb: SVGCircleElement; orbHalo: SVGCircleElement; moonShade: SVGPathElement } | null = null;
export function orbEls() { if (els) return els; const orbSvg = $('orbsvg') as unknown as SVGSVGElement;
  const orbG = el('g', { class: 'layer', 'data-speed': .06 }, orbSvg);
  const og = el('radialGradient', { id: 'orbglow' }, el('defs', {}, orbSvg)); el('stop', { offset: 0, 'stop-color': 'var(--orb)', style: 'stop-opacity:var(--halo,.4)' }, og); el('stop', { offset: 1, 'stop-color': 'var(--orb)', 'stop-opacity': 0 }, og);
  const orbHalo = el('circle', { r: 200, fill: 'url(#orbglow)' }, orbG), orb = el('circle', { r: 46, fill: 'var(--orb)' }, orbG);
  const moonShade = el('path', { d: '', style: 'fill:color-mix(in oklab, var(--sky-mid) 80%, var(--orb))' }, orbG); // tonight's phase; the dark side keeps a little earthshine
  return els = { orbG, orb, orbHalo, moonShade }; }

/* the landing's viewBox → screen: scene x 0 at its left edge, its bottom on the scene's bottom (xMidYMax slice) */
export const slice = () => { const [x, y, w, h] = (LAND.ridges?.viewBox || '0 0 1440 900').split(/\s+/).map(Number), vb = { x, y, width: w, height: h };
  const s = Math.max(S.SW / vb.width, S.SH / vb.height); return { vb, s, ox: (S.SW - vb.width * s) / 2, oy: S.SH - vb.height * s }; };

/* the sun rides as high as its natural arc allows, gliding just beneath the band where they meet, like the sun along the ecliptic */
export function fitOrb(band: { x: number; y: number }[], avoid: number[][]) { if (!S.SW || !band.length) return; const { vb, s, ox, oy } = slice(), need = 48 * s + (S.SW < 700 ? 10 : 16), base = oy + (650 - vb.y) * s;
  const line = band.filter((_, i) => i % 7 === 0 || i % 7 === 6).map(p => [p.x, p.y]), last = band[band.length - 1];
  line.push([last.x, last.y], ...avoid); /* the Today ring sits on the band's end; its label sits outside the arch, away from the sun */
  const top = Math.min(500 * s, base - 70), M = 96, lim: number[] = [], hs: number[] = [];
  const clear = (x: number, y: number) => { for (const [bx, by] of line) if (Math.hypot(x - bx, y - by) < need) return false; return true; };
  for (let i = 0; i <= M; i++) { const q = i / M, x = ox + (660 + 760 * q - vb.x) * s, nat = top * Math.pow(Math.sin(Math.PI * q), .55); let lo = 0, hi = nat;
    if (clear(x, base - hi)) lo = hi; else for (let k = 0; k < 16; k++) { const m = (lo + hi) / 2; if (clear(x, base - m)) lo = m; else hi = m; }
    lim.push(lo); hs.push(lo); }
  for (let pass = 0; pass < 24; pass++) { const c = hs.slice(); for (let i = 1; i < M; i++) hs[i] = Math.min(lim[i], (c[i - 1] + 2 * c[i] + c[i + 1]) / 4); }
  S.ORB_PATH = hs.map(h => 650 - h / s); }

export function orbPos(h: number) { const day = h >= 6 && h <= 19.5, p = day ? (h - 6) / 13.5 : (((h - 19.5) + 24) % 24) / 10.5, q = Math.min(1, Math.max(0, p));
  let y = 650 - 500 * Math.pow(Math.sin(Math.PI * q), .55); const OP = S.ORB_PATH; if (OP) { const f = q * (OP.length - 1), i = Math.min(OP.length - 2, Math.floor(f)), t = f - i; y = OP[i] + (OP[i + 1] - OP[i]) * t; }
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
