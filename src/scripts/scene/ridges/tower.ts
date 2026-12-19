/* The lookout tower, drawn in three dimensions and projected: a three-quarter view, faces shaded by which way they turn to
   the light (from the sun's side, the right), the lattice behind seen through the lattice in front. And the trees it stands
   in, and the second lookout far off on the ridge. Ported from the mockup (app.js 401-469). */
import { el, pine, rng, TOWER_X, TOWER_OPTS, W } from '../util';
import { SNOW } from '../../sky/palette';
import { R, type RidgeLayer } from './shared';

type F = (x: number) => number;

export function drawTower(parent: SVGElement, x: number, base: number, f: F) {
  const O: any = TOWER_OPTS, s = O.s, A = O.yaw * Math.PI / 180, PP = O.pitch * Math.PI / 180, ca = Math.cos(A), sa = Math.sin(A), cp = Math.cos(PP), sp = Math.sin(PP), defs = R.defs!;
  const t = el('g', { transform: `translate(${x} ${base})` }, parent);
  const pr = (X: number, Y: number, Z: number) => { const xr = X * ca + Z * sa, zr = -X * sa + Z * ca; return [xr * s, -(Y * cp + zr * sp) * s, zr * cp - Y * sp]; };
  const P2 = (p: number[]) => { const q = pr(p[0], p[1], p[2]); return q[0].toFixed(1) + ' ' + q[1].toFixed(1); };
  const poly = (pts: number[][]) => 'M' + pts.map(P2).join('L') + 'Z', seg = (a: number[], b: number[]) => `M${P2(a)}L${P2(b)}`;
  const nr = (n: number[]) => { const zr = -n[0] * sa + n[2] * ca; return [n[0] * ca + n[2] * sa, n[1] * cp + zr * sp, zr * cp - n[1] * sp]; };
  const Lv = [.72, .5, -.5], Ll = Math.hypot(...Lv), lit = (n: number[]) => { const m = nr(n), l = Math.hypot(...m); return (m[0] * Lv[0] + m[1] * Lv[1] + m[2] * Lv[2]) / l / Ll; };
  const facing = (n: number[]) => nr(n)[2] < -.02;
  const TONE = { deep: 'color-mix(in oklab, var(--tower) 64%, var(--ground))', base: 'var(--tower)', lit: 'color-mix(in oklab, var(--tower) 76%, var(--sky-horizon))', high: 'color-mix(in oklab, var(--tower) 60%, var(--sky-horizon))' };
  const tone = (n: number[]) => { const b = lit(n); return b > .55 ? TONE.high : b > .15 ? TONE.lit : b > -.25 ? TONE.base : TONE.deep; };
  const fill = (d: string, c: string, o?: number) => el('path', { d, fill: c, ...(o != null ? { opacity: o } : {}) }, t), stroke = (d: string, c: string, w: number, o?: number) => el('path', { d, stroke: c, 'stroke-width': w * s, fill: 'none', 'stroke-linecap': 'round', ...(o != null ? { opacity: o } : {}) }, t);
  const lg = el('radialGradient', { id: 'lampg' }, defs); el('stop', { offset: 0, 'stop-color': 'var(--lamp)', 'stop-opacity': .55 }, lg); el('stop', { offset: 1, 'stop-color': 'var(--lamp)', 'stop-opacity': 0 }, lg);
  const cc = pr(0, 287, 0); el('circle', { id: 'lampglow', cx: cc[0], cy: cc[1], r: 90 * s, fill: 'url(#lampg)' }, t);
  /* the legs: a tapering square frame, girts at each landing and an X in every bay */
  const BW = 40, TW = 17, TOP = 262, LV = [0, 66, 131, 196, 262], wAt = (y: number) => BW - (BW - TW) * (y / TOP), C = [[1, 1], [1, -1], [-1, -1], [-1, 1]];
  const at = (c: number, y: number) => [C[c][0] * wAt(y), y, C[c][1] * wAt(y)];
  const faces: [number, number, number[]][] = [[0, 1, [1, 0, 0]], [1, 2, [0, 0, -1]], [2, 3, [-1, 0, 0]], [3, 0, [0, 0, 1]]];
  const bays = (i: number, j: number) => { let d = ''; for (let k = 0; k < LV.length - 1; k++) { const y0 = LV[k], y1 = LV[k + 1]; d += seg(at(i, y0), at(j, y1)) + seg(at(j, y0), at(i, y1)) + seg(at(i, y1), at(j, y1)); } return d; };
  const depth = (c: number) => pr(at(c, 130)[0], at(c, 130)[1], at(c, 130)[2])[2], far = [0, 1, 2, 3].reduce((a, c) => depth(c) > depth(a) ? c : a, 0), near = [0, 1, 2, 3].reduce((a, c) => depth(c) < depth(a) ? c : a, 0);
  for (const [i, j, n] of faces) if (!facing(n)) stroke(bays(i, j), TONE.base, 1.3, .4);
  stroke(seg(at(far, 0), at(far, TOP)), TONE.base, 2.2, .6);
  stroke('M' + [[-30, 4, 4], [24, 62, 4], [-23, 70, 4], [20, 127, 4], [-20, 135, 4], [17, 192, 4], [-17, 200, 4], [13, 258, 4]].map(P2).join('L'), TONE.deep, 1.3);   // switchback stairs inside
  for (const [i, j, n] of faces) if (facing(n)) stroke(bays(i, j), lit(n) > .15 ? TONE.lit : TONE.base, 2.3);
  for (const c of [0, 1, 2, 3]) if (c !== far) stroke(seg(at(c, 0), at(c, TOP)), c === near ? TONE.base : TONE.base, c === near ? 3.8 : 3.1);
  /* the deck, its railing, the cab and the roof */
  const box = (h: number, y0: number, y1: number) => { const q = (sx: number, sz: number, y: number) => [sx * h, y, sz * h]; const out: [number[], number[][]][] = [];
    for (const [i, j, n] of faces) if (facing(n)) out.push([n, [q(C[i][0], C[i][1], y0), q(C[j][0], C[j][1], y0), q(C[j][0], C[j][1], y1), q(C[i][0], C[i][1], y1)]]); return out; };
  const D = 36, DY0 = 261, DY1 = 267, RY = 280;
  const rail = (front: boolean) => { let d = ''; for (const [i, j, n] of faces) { if (facing(n) !== front) continue; const a = [C[i][0] * (D - 1), 0, C[i][1] * (D - 1)], b = [C[j][0] * (D - 1), 0, C[j][1] * (D - 1)];
      const pt = (u: number, y: number) => [a[0] + (b[0] - a[0]) * u, y, a[2] + (b[2] - a[2]) * u]; d += seg(pt(0, RY), pt(1, RY)) + seg(pt(0, (DY1 + RY) / 2 + 1), pt(1, (DY1 + RY) / 2 + 1));
      for (const u of [0, .25, .5, .75, 1]) d += seg(pt(u, DY1), pt(u, RY)); } return d; };
  stroke(rail(false), TONE.base, 1.3, .8);
  for (const [n, q] of box(D, DY0, DY1)) fill(poly(q), tone(n));
  fill(poly(C.map(([sx, sz]) => [sx * D, DY1, sz * D])), TONE.lit);
  el('path', { d: poly(C.map(([sx, sz]) => [sx * D, DY1, sz * D])), fill: 'var(--lamp)', style: 'opacity:calc(var(--night,0) * .45)' }, t);   // lamplight spilling onto the deck
  const CB = 26, CY0 = DY1, CY1 = 305;
  for (const [n, q] of box(CB, CY0, CY1)) { fill(poly(q), tone(n)); }
  const win = el('g', { class: 'lampwin' }, t);
  for (const [i, j, n] of faces) { if (!facing(n)) continue; const a = [C[i][0] * (CB + .3), 0, C[i][1] * (CB + .3)], b = [C[j][0] * (CB + .3), 0, C[j][1] * (CB + .3)], pt = (u: number, y: number) => [a[0] + (b[0] - a[0]) * u, y, a[2] + (b[2] - a[2]) * u];
    for (const u0 of [.08, .29, .5, .71]) { const u1 = u0 + .19; el('path', { d: poly([pt(u0, 281), pt(u1, 281), pt(u1, 297), pt(u0, 297)]), fill: 'var(--lamp)' }, win); }
    fill(poly([pt(0, 300), pt(1, 300), pt(1, CY1), pt(0, CY1)]), TONE.deep, .7); }      // the eave's shadow along the top of the walls
  stroke(rail(true), TONE.base, 1.5); el('path', { d: rail(true), stroke: 'var(--lamp)', 'stroke-width': .7 * s, fill: 'none', style: 'opacity:calc(var(--night,0) * .5)' }, t);
  const RE = 35, RA = 327, RY0 = 304;
  for (const [i, j, n] of faces) { const nn = [n[0] * (RA - RY0), RE, n[2] * (RA - RY0)]; if (!facing(nn)) continue;
    fill(poly([[C[i][0] * RE, RY0, C[i][1] * RE], [C[j][0] * RE, RY0, C[j][1] * RE], [0, RA, 0]]), tone(nn));
    fill(poly([[C[i][0] * RE, RY0, C[i][1] * RE], [C[j][0] * RE, RY0, C[j][1] * RE], [C[j][0] * RE, RY0 - 2.6, C[j][1] * RE], [C[i][0] * RE, RY0 - 2.6, C[i][1] * RE]]), TONE.deep); }
  stroke(seg([0, RA, 0], [0, 356, 0]) + seg([-6, 349, 0], [6, 349, 0]), TONE.base, 1.8);   // radio mast
  if (SNOW > .25) { const a = [-15, 310, 9], b = [-15, 330, 9]; stroke(seg(a, b), TONE.base, 4.2); const sm = el('g', { class: 'smoke' }, t), top = pr(b[0], b[1], b[2]);
    for (let i = 0; i < 8; i++) el('circle', { cx: top[0], cy: top[1] - 3, r: (i % 2 ? 5.6 : 4.6) * Math.min(1.2, s), style: `animation-delay:${(-i * 1.1).toFixed(2)}s` }, sm); }
  if (f && O.pole !== false) { const px = 225 * Math.min(1.15, s), pb = f(x + px) + 8 - base, top = pb - 150 * Math.min(1.2, s), corner = C.map(([sx, sz]) => pr(sx * CB, 288, sz * CB)).reduce((a, q) => q[0] > a[0] ? q : a);
    el('path', { d: `M${px} ${pb}V${top}M${px - 16} ${top + 12}H${px + 16}`, stroke: 'var(--tower)', 'stroke-width': 3, fill: 'none' }, t);
    el('path', { d: `M${corner[0].toFixed(1)} ${corner[1].toFixed(1)}Q${(px / 2).toFixed(0)} ${(Math.max(corner[1], top + 12) + 46).toFixed(0)} ${px - 14} ${top + 12}`, stroke: 'var(--tower)', 'stroke-width': 1.1, fill: 'none' }, t); }
}

/* the valley treeline for the forest setting: a broad swell centred on the tower, so the trees grow taller and closer-set
   by degrees across the right of the valley (about twice as tall at the tower's feet, a touch taller everywhere) */
export function forestPines(L: RidgeLayer, f: F) { const [ph, gapMin, gapVar] = L.pine!, r = rng(L.seed * 7), bell = (x: number) => Math.exp(-(((x - TOWER_X) / 330) ** 2));
  let x = -10, i = 0, back = '', front = '';
  while (x < W + 10) { const b = bell(x), h = ph * (.7 + r() * .9) * (1.12 + .88 * b), w = h * (.34 + r() * .1);
    if (r() > .12) { const d = pine(+x.toFixed(1), +(f(x) + 4).toFixed(1), +h.toFixed(1), +w.toFixed(1)); if (i++ % 2) back += d; else front += d; }
    x += (gapMin + r() * gapVar) * (1 - .42 * b); }
  return [back, front]; }

/* far off on another ridge, a second lookout: hers. A light in its window after dark */
export function farTower(g: SVGElement, f: F, xx: number) { const y = f(xx) + 2, k = .2, q = el('g', { transform: `translate(${xx} ${y}) scale(${k})` }, g);
  el('path', { d: 'M-42 0L-17 -262M42 0L17 -262M-36 -131H36M-28 -196H28', stroke: 'currentColor', 'stroke-width': 7, fill: 'none' }, q); el('rect', { x: -32, y: -268, width: 64, height: 8 }, q);
  el('rect', { x: -27, y: -304, width: 54, height: 40 }, q); el('path', { d: 'M-38 -302L0 -322L38 -302Z' }, q); q.style.color = q.style.fill = 'var(--ridge-1)';
  el('rect', { x: -18, y: -296, width: 36, height: 12, fill: 'var(--lamp)', style: 'opacity:var(--night,0)' }, q); }
