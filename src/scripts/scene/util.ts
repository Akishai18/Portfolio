/* Drawing helpers shared by every land. */

export const W = 1440, H = 900, NS = 'http://www.w3.org/2000/svg', TOWER_X = 1130;
export const TOWER_OPTS = { s: 1, yaw: 34, pitch: 7 };

/* seeded noise */
export const rng = (s: number) => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const noise1 = (seed: number) => { const r = rng(seed), g = Array.from({ length: 512 }, () => r() * 2 - 1);
  return (x: number) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f), a = g[i & 511] * f, b = g[(i + 1) & 511] * (f - 1); return (a + (b - a) * u) * 2; }; };
export const fbm1 = (n: (x: number) => number, x: number, o = 5) => { let v = 0, a = .5, f = 1; for (let i = 0; i < o; i++) { v += a * n(x * f); f *= 2.1; a *= .5; } return v; };

const STYLED = ['fill', 'stroke', 'stop-color'];
export type Attrs = Record<string, string | number | undefined>;
/* make an SVG element. var()/color-mix() paints go into style so every browser resolves them */
export const el = <K extends keyof SVGElementTagNameMap>(tag: K, attrs: Attrs = {}, parent?: Element | null): SVGElementTagNameMap[K] => {
  const e = document.createElementNS(NS, tag) as SVGElementTagNameMap[K]; let st = (attrs.style as string) || '';
  for (const k in attrs) { if (k === 'style' || attrs[k] === undefined) continue; const v = String(attrs[k]); if (STYLED.includes(k) && v.includes('(') && !v.startsWith('url(')) st += `;${k}:${v}`; else e.setAttribute(k, v); }
  if (st) e.setAttribute('style', st); parent && parent.appendChild(e); return e; };

/* a pine, drawn as [x, y at the base]; h tall, w wide */
export const pine = (x: number, y: number, h: number, w: number) => `M${x} ${y - h}L${x + w * .3} ${y - h * .66}L${x + w * .13} ${y - h * .66}L${x + w * .44} ${y - h * .36}L${x + w * .2} ${y - h * .36}L${x + w * .6} ${y + 2}L${x - w * .6} ${y + 2}L${x - w * .2} ${y - h * .36}L${x - w * .44} ${y - h * .36}L${x - w * .13} ${y - h * .66}L${x - w * .3} ${y - h * .66}Z`;
/* a spruce, drawn as [x, y at the base], h tall and w wide at the skirt: tiers of drooping boughs that widen toward the ground,
   a little uneven side to side, on a short bare trunk. r is a seeded random, so a tree keeps its shape between renders */
export function spruce(x: number, by: number, h: number, w: number, r: () => number) {
  const N = Math.round(8 + h / 46), top = by - h, trunk = h * .075, crown = by - trunk, step = (crown - top - h * .045) / N, R: number[][] = [[x, top]], L: number[][] = [];
  for (let i = 0; i < N; i++) { const t = (i + 1) / N, env = w / 2 * (.1 + .9 * t ** .82), yi = top + h * .045 + (i + 1) * step;
    for (const [s, A] of [[1, R], [-1, L]] as [number, number[][]][]) { const reach = env * (.8 + r() * .32) * (r() < .12 ? .78 : 1), dr = step * (.18 + r() * .22);
      A.push([x + s * reach * .86, yi - step * .12 + dr * .5], [x + s * reach, yi + dr], [x + s * reach * (.38 + r() * .14), yi - step * (.08 + r() * .1)]); } }
  const tw = Math.max(2.2, w * .04); R.push([x + tw, crown], [x + tw * 1.2, by + 4]); L.push([x - tw, crown], [x - tw * 1.2, by + 4]);
  return 'M' + R.concat(L.reverse()).map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + 'Z'; }
/* a ground line: f(x) sampled every st units, closed below */
export const line = (f: (x: number) => number, a = -40, b = 1480, st = 6, bottom = 960) => { let d = `M${a} ${bottom}`; for (let x = a; x <= b; x += st) d += `L${x} ${f(x).toFixed(1)}`; return d + `L${b} ${bottom}Z`; };
export const C = (a: string, pa: number, b: string) => `color-mix(in oklab, var(--${a}) ${pa}%, var(--${b}))`;

/* the lookout tower as a small flat shape, for where it is seen from far off: legs, deck, the cab's two lit walls and its roof */
export function towerFar(t: Element, col: string) { const A = TOWER_OPTS.yaw * Math.PI / 180, ca = Math.cos(A), sa = Math.sin(A), PP = TOWER_OPTS.pitch * Math.PI / 180, cp = Math.cos(PP), sp = Math.sin(PP);
  const P2 = (X: number, Y: number, Z: number) => { const zr = -X * sa + Z * ca; return `${(X * ca + Z * sa).toFixed(1)} ${(-(Y * cp + zr * sp)).toFixed(1)}`; };
  const Cc = [[1, 1], [1, -1], [-1, -1], [-1, 1]], box = (h: number) => Cc.map(([x, z]) => [x * h, z * h]), hull = (h: number, y0: number, y1: number) => { const q: number[][] = []; for (const [x, z] of box(h)) q.push([x, y0, z], [x, y1, z]); return q; };
  let d = ''; for (const [x, z] of Cc) d += `M${P2(x * 40, 0, z * 40)}L${P2(x * 17, 262, z * 17)}`;
  el('path', { d, stroke: col, 'stroke-width': 8, fill: 'none' }, t);
  const solid = (pts: number[][]) => { const pr = pts.map(([X, Y, Z]) => { const zr = -X * sa + Z * ca; return [X * ca + Z * sa, -(Y * cp + zr * sp)]; }); pr.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const cr = (o: number[], a: number[], b: number[]) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo: number[][] = [], up: number[][] = [];
    for (const q of pr) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
    for (const q of pr.slice().reverse()) { while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
    return 'M' + lo.slice(0, -1).concat(up.slice(0, -1)).map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + 'Z'; };
  el('path', { d: solid(hull(36, 261, 280)) + solid(hull(26, 267, 305)) + solid([...hull(35, 302, 304), [0, 327, 0]]), fill: col }, t);
  el('path', { d: `M${P2(-24, 281, -26.5)}L${P2(24, 281, -26.5)}L${P2(24, 297, -26.5)}L${P2(-24, 297, -26.5)}ZM${P2(26.5, 281, -24)}L${P2(26.5, 281, 24)}L${P2(26.5, 297, 24)}L${P2(26.5, 297, -24)}Z`, fill: 'var(--lamp)' }, t); }
