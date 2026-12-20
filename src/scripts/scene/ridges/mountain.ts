/* The far ranges with cut crests, and the mountain, carved: a dozen planes, each turned its own way and lit by wherever the
   sun (or moon) is, so the morning lights the east face and the evening the west. The snow lies plane by plane (its edge
   breaks where the planes meet, and it reaches lower on the gentler planes), a few couloirs and patches below it, the forest
   climbing the lower slopes as one dark mass with a ragged top, a rim of light on the sunward arete, and the valley air
   hazing its foot. Ported from the mockup (app.js 258-267, 295-359, 370-390). */
import { S } from '../../state';
import { W, H, el, pine, rng, noise1, fbm1 } from '../util';
import { SNOW } from '../../sky/palette';
import { orbPos } from '../../sky/orb';
import { fns, R, type RidgeLayer } from './shared';

type Pt = number[];
type F = (x: number) => number;

/* the far ranges with cut crests: the soft line is redrawn as straight runs between breaks, each run a faint plane */
export function crestPts(f: F, x0: number, x1: number, seed: number) { const r = rng(seed), pts: Pt[] = []; let x = x0; while (x < x1) { pts.push([x, f(x) - r() * 7]); x += 30 + r() * 46; } pts.push([x1, f(x1)]); return pts; }
export function crests(g: SVGElement, L: RidgeLayer, f: F, ridgeEl: SVGPathElement) { const keep = L.id === 2 ? [520, 1210] : null, pts: Pt[] = [];
  if (keep) { pts.push(...crestPts(f, 0, keep[0], 301)); for (let x = keep[0]; x <= keep[1]; x += 6) pts.push([x, f(x)]); pts.push(...crestPts(f, keep[1] + 6, W, 302)); }
  else pts.push(...crestPts(f, 0, W, 300 + L.id));
  let d = `M0 ${H + 400}`; for (const [x, y] of pts) d += `L${x.toFixed(1)} ${y.toFixed(1)}`; ridgeEl.setAttribute('d', d + `L${W} ${H + 400}Z`);
  const lit = `color-mix(in oklab, var(--${L.fill}) 60%, var(--ridge-2-light))`, shade = `color-mix(in oklab, var(--${L.fill}) 78%, var(--ridge-2-shade))`;
  for (let i = 0; i < pts.length - 1; i++) { const [xa, ya] = pts[i], [xb, yb] = pts[i + 1]; if (keep && xa >= keep[0] - 1 && xb <= keep[1] + 7) continue; if (xb - xa < 10) continue;
    const a = Math.atan2(yb - ya, xb - xa); if (Math.abs(a) < .1) continue; const lo = Math.max(ya, yb), dep = 22 + Math.abs(yb - ya) * 2.2;
    el('path', { d: `M${xa.toFixed(1)} ${ya.toFixed(1)}L${xb.toFixed(1)} ${yb.toFixed(1)}L${(a > 0 ? xb - 8 : xa + 8).toFixed(1)} ${(lo + dep).toFixed(1)}Z`, style: `fill:${a > 0 ? lit : shade}`, opacity: .85 }, g); } }

function mtnTone(b: number) { b = Math.max(0, Math.min(1, b)); const dark = 'color-mix(in oklab, var(--ridge-2-shade) 55%, var(--ridge-4))', light = 'color-mix(in oklab, var(--ridge-2-light) 78%, var(--orb))';
  return b < .5 ? `color-mix(in oklab, ${dark} ${Math.round((1 - 2 * b) * 100)}%, var(--ridge-2))` : `color-mix(in oklab, ${light} ${Math.round((2 * b - 1) * 100)}%, var(--ridge-2))`; }
const mtnSnowTone = (b: number) => `color-mix(in oklab, var(--snow) ${Math.round(Math.max(0, Math.min(1, (b - .18) * 1.6)) * 100)}%, var(--snow-shade))`;
function mtnSun() { let o: any; try { o = orbPos(S.hour); } catch (e) { o = { x: 1200, day: true }; }
  let sx = Math.max(-1, Math.min(1, (o.x - R.MTN.px) / 240)); sx = (sx < 0 ? -1 : 1) * Math.max(.4, Math.abs(sx)); return { sx, k: o.day ? 1 : .8 }; }
/* relight every plane for where the sun or moon is now */
export function mtnLight() { const MTN = R.MTN; if (!MTN) return; const { sx, k } = mtnSun();
  const lum = (n: number[]) => .5 + .46 * k * n[0] * sx + .28 * (n[1] - .45);
  for (const fc of MTN.faces) { const b = lum(fc.n); fc.el.style.fill = mtnTone(b); for (const e of fc.snow) e.style.fill = mtnSnowTone(b); }
  for (const sf of MTN.subs) sf.el.style.fill = mtnTone(lum(sf.n));
  MTN.rimL.style.opacity = (Math.max(0, -sx) * .9).toFixed(2); MTN.rimR.style.opacity = (Math.max(0, sx) * .9).toFixed(2); }
function mtnSkyline(f: F, ridgeEl: SVGPathElement, V: Pt[]) { const x0 = V[0][0], x1 = V[V.length - 1][0];
  const fM = (x: number) => { if (x < x0 || x > x1) return f(x); for (let i = 0; i < V.length - 1; i++) if (x <= V[i + 1][0]) { const t = (x - V[i][0]) / (V[i + 1][0] - V[i][0]); return V[i][1] + (V[i + 1][1] - V[i][1]) * t; } return f(x); };
  const pts = [...crestPts(f, 0, x0 - 4, 301), ...V, ...crestPts(f, x1 + 4, W, 302)]; let d = `M0 ${H + 400}`; for (const [x, y] of pts) d += `L${x.toFixed(1)} ${y.toFixed(1)}`;
  ridgeEl.setAttribute('d', d + `L${W} ${H + 400}Z`); fns[2] = fM; return fM; }
const inPoly = (x: number, y: number, pts: Pt[]) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };

function carveMountain(g: SVGElement, V: Pt[], s: number, faces: { n: number[]; pts: Pt[] }[], o: any) { const P = (q: Pt) => q[0].toFixed(1) + ' ' + q[1].toFixed(1), BY = 712, px = V[s][0], py = V[s][1], fM = fns[2], r = rng(o.seed || 3), id = o.id || '', defs = R.defs!;
  const MTN: any = R.MTN = { px, faces: [], subs: [] };
  const sil = 'M' + V.map(P).join('L') + `L${V[V.length - 1][0]} ${BY}L${V[0][0]} ${BY}Z`, cp = el('clipPath', { id: 'mtc' + id }, defs); el('path', { d: sil }, cp);
  const mg = el('g', { 'clip-path': `url(#mtc${id})` }, g);
  const ord = faces.map((fc, i) => i);
  for (const i of ord) { const fc = faces[i]; MTN.faces.push({ n: fc.n, pts: fc.pts, el: el('path', { d: 'M' + fc.pts.map(P).join('L') + 'Z' }, mg), snow: [] }); }
  /* smaller planes inside the big ones, each turned a little differently: buttresses and gullies running down from the skyline */
  const vin = (q: Pt, pts: Pt[]) => inPoly(q[0], q[1], pts);
  faces.forEach((fc, i) => { const cx = fc.pts.reduce((a, q) => a + q[0], 0) / fc.pts.length, lean = Math.sign(cx - px) || 1;
    for (const v of V) { if (v === V[s] || !fc.pts.includes(v) || r() > .75) continue; const Ln = 70 + r() * 110;
      const p1 = [v[0] + lean * (Ln * .12) - 12 - r() * 8, v[1] + Ln * .5], p2 = [v[0] + lean * Ln * .34 + 8 + r() * 10, v[1] + Ln], p0 = [v[0], v[1] + 4];
      if (![p1, p2].every(q => vin(q, fc.pts))) continue;
      MTN.subs.push({ n: [fc.n[0] + (r() < .5 ? -1 : 1) * (.25 + r() * .2), fc.n[1] + (r() - .5) * .2], el: el('path', { d: 'M' + [p0, p1, p2].map(P).join('L') + 'Z' }, mg) }); } });
  /* snow, plane by plane: each plane's own ragged line, lower on the gentler planes, a finger or two pointing down its fall line */
  if (SNOW > .02) { const L0 = o.snowTop + 84 * SNOW;
    MTN.faces.forEach((fc: any, i: number) => { const cx = fc.pts.reduce((a: number, q: Pt) => a + q[0], 0) / fc.pts.length, lean = (cx - px) / Math.max(60, Math.abs(cx - px)) * .45;
      const line = L0 + 46 * (fc.n[1] - .45) + (o.snowJit[i] || 0), xs0 = Math.min(...fc.pts.map((q: Pt) => q[0])) - 10, xs1 = Math.max(...fc.pts.map((q: Pt) => q[0])) + 10;
      const fingers: Pt[] = [], nf = Math.min(4, 1 + Math.floor((xs1 - xs0) / 70)); for (let k = 0; k < nf; k++) if (r() < .85) fingers.push([xs0 + (xs1 - xs0) * ((k + .25 + .5 * r()) / nf), 14 + r() * 32, 6 + r() * 9]);
      const pts: Pt[] = []; for (let x = xs0; x <= xs1; x += 9 + r() * 12) { let y = line + (r() - .5) * 9; for (const [fx, fd, fw] of fingers) { const u = (x - fx) / fw; if (Math.abs(u) < 1) y += fd * (1 - Math.abs(u)); } pts.push([x, y]); }
      for (const [fx, fd] of fingers) pts.push([fx + lean * fd, line + fd + 2]); pts.sort((a, b) => a[0] - b[0]);
      const fid = `mtf${id}${i}`, fcp = el('clipPath', { id: fid }, defs); el('path', { d: fc.el.getAttribute('d') }, fcp);
      const sg = el('g', { 'clip-path': `url(#${fid})` }, mg);
      fc.snow.push(el('path', { d: `M${xs0} 0L` + pts.map(P).join('L') + `L${xs1} 0Z` }, sg));
      /* a couloir below the deepest finger, and a few patches on the ledges */
      if (fingers.length && (o.couloirs || []).includes(i)) { const [fx, fd] = fingers.reduce((a, b) => b[1] > a[1] ? b : a), x0 = fx + lean * fd, y0 = line + fd - 2, len = 26 + r() * 30, w = 3;
        const mx = x0 + lean * len * .5 + 3, ex = x0 + lean * len;
        fc.snow.push(el('path', { d: `M${(x0 - w).toFixed(1)} ${y0.toFixed(1)}L${(x0 + w).toFixed(1)} ${y0.toFixed(1)}L${(mx + 1.4).toFixed(1)} ${(y0 + len * .55).toFixed(1)}L${(ex + .5).toFixed(1)} ${(y0 + len).toFixed(1)}L${(mx - 1.6).toFixed(1)} ${(y0 + len * .5).toFixed(1)}Z` }, sg)); } }); }
  /* the forest: one dark mass climbing the lower slopes, its top a row of pine tips, reaching higher up the gullies; a few
     stragglers above the timberline */
  const tn = noise1((o.seed || 3) * 3 + 7), T = (x: number) => o.timber + fbm1(tn, x / 55) * 22 - (o.fingers || []).reduce((a: number, [fx, fh, fw]: number[]) => a + fh * Math.exp(-(((x - fx) / fw) ** 2)), 0);
  let top = `M${V[0][0] - 4} ${BY}`, x = V[0][0] - 4; while (x < V[V.length - 1][0] + 4) { const w = 3.4 + r() * 3, h = 6 + r() * 7, y = T(x); top += `L${x.toFixed(1)} ${(y + 2).toFixed(1)}L${(x + w / 2).toFixed(1)} ${(y - h).toFixed(1)}L${(x + w).toFixed(1)} ${(y + 2).toFixed(1)}`; x += w * (.55 + r() * .5); }
  top += `L${V[V.length - 1][0] + 4} ${BY}Z`; let strag = ''; for (let k = 0; k < 70; k++) { const xx = V[0][0] + r() * (V[V.length - 1][0] - V[0][0]), yy = T(xx) - 4 - r() * 26; if (yy < fM(xx) + 6) continue; const h = 4 + r() * 5; strag += pine(+xx.toFixed(1), +yy.toFixed(1), +h.toFixed(1), +(h * .36).toFixed(1)); }
  const tc = 'color-mix(in oklab, var(--ridge-2-shade) 58%, var(--ridge-3))';
  el('path', { d: top + strag, fill: tc, style: `fill:${tc}` }, mg);
  /* valley air */
  const hz = el('linearGradient', { id: 'mthz' + id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs); el('stop', { offset: 0, 'stop-color': 'var(--sky-horizon)', 'stop-opacity': 0 }, hz); el('stop', { offset: 1, 'stop-color': 'var(--sky-horizon)', 'stop-opacity': .36 }, hz);
  el('rect', { x: V[0][0], y: 540, width: V[V.length - 1][0] - V[0][0], height: 130, fill: `url(#mthz${id})`, style: `fill:url(#mthz${id})` }, mg);
  /* rim light on whichever arete faces the light */
  const rimC = 'color-mix(in oklab, var(--ridge-2-light) 45%, var(--orb))';
  MTN.rimL = el('path', { d: 'M' + V.slice(0, s + 1).map(P).join('L'), stroke: rimC, 'stroke-width': 1.6, fill: 'none', 'stroke-linejoin': 'round', style: `stroke:${rimC}` }, g);
  MTN.rimR = el('path', { d: 'M' + V.slice(s).map(P).join('L'), stroke: rimC, 'stroke-width': 1.6, fill: 'none', 'stroke-linejoin': 'round', style: `stroke:${rimC}` }, g);
  try { mtnLight(); } catch (e) {} }

/* a real Wyoming peak on the second ridge: a crooked horn with a notch, a shoulder each side */
export function buildMountain(g: SVGElement, f: F, ridgeEl: SVGPathElement) {
  let px = 860, py = f(860); for (let x = 760; x <= 960; x += 2) if (f(x) < py) { py = f(x); px = x; }
  const yl = f(520), yr = f(1210), top = py - 22, BY = 712;
  const V: Pt[] = [[520, yl], [568, yl - 36], [612, yl - 58], [648, yl - 100], [676, yl - 108], [704, yl - 94], [738, yl - 132], [776, top + 148], [810, top + 92], [840, top + 46],
    [px, top], [px + 16, top + 24], [px + 30, top + 17], [px + 56, top + 52], [px + 92, top + 92], [px + 124, top + 112], [px + 162, top + 96], [px + 198, top + 118],
    [px + 240, top + 168], [1150, yr - 48], [1210, yr]], s = 10;
  mtnSkyline(f, ridgeEl, V);
  const R1 = [V[4], [664, yl - 40], [650, BY]], R2 = [V[6], [724, yl - 70], [706, BY]], SP = [V[10], [px - 10, top + 80], [px - 26, top + 190], [px - 40, top + 280], [px - 62, BY]],
    R3 = [V[12], [px + 44, top + 90], [px + 82, top + 200], [px + 100, BY]], R4 = [V[16], [px + 168, top + 170], [px + 176, BY]];
  const between = (a: Pt[], b: Pt[], i0: number, i1: number) => [...V.slice(i0, i1 + 1), ...b.slice(1), ...a.slice(1).reverse()];
  const faces = [
    { n: [-.6, .55], pts: [...V.slice(0, 5), ...R1.slice(1), [V[0][0], BY]] },
    { n: [-.9, .35], pts: between(R1, R2, 4, 6) },
    { n: [-.75, .42], pts: between(R2, SP, 6, 10) },
    { n: [-.98, .2], pts: [SP[2], V[8], V[7], SP[3]] },
    { n: [.55, .6], pts: between(SP, R3, 10, 12) },
    { n: [.3, .75], pts: [V[12], V[13], R3[1]] },
    { n: [.95, .3], pts: between(R3, R4, 12, 16) },
    { n: [.6, .5], pts: [...V.slice(16), [V[V.length - 1][0], BY], ...R4.slice(1).reverse()] }];
  carveMountain(g, V, s, faces, { seed: 8, id: 'f', snowTop: top + 44, snowJit: [18, 2, -4, 20, -8, 4, 6, 12], couloirs: [2, 4, 6], timber: 594, fingers: [[px - 30, 32, 18], [px + 120, 26, 16], [690, 22, 18]],
    bands: [[top + 170, 650, 830, 5], [top + 212, 880, 1080, 6], [top + 250, 720, 880, 4]] }); }
