/* ── my path: three small park posters on the kiosk. Each is a flat, banded scene with a trail to its goal (one marker per
   stop), and a printed title band ── */
import { rng } from '../scene/util';

export function initPosters() {
  const S = (n: string) => document.createElementNS('http://www.w3.org/2000/svg', n), E = (n: string, a: Record<string, any>, p: Element) => { const e = S(n); for (const k in a) e.setAttribute(k, a[k]); p.appendChild(e); return e; };
  const pine = (x: number, y: number, h: number, w: number) => `M${x} ${y - h}L${x + w * .5} ${y - h * .45}L${x + w * .28} ${y - h * .45}L${x + w * .62} ${y}L${x - w * .62} ${y}L${x - w * .28} ${y - h * .45}L${x - w * .5} ${y - h * .45}Z`;
  const ridge = (y0: number, amp: number, f: number, ph: number, x0 = 0, x1 = 300) => { let d = `M${x0} 330L${x0} ${y0}`; for (let x = x0; x <= x1; x += 6) d += `L${x} ${(y0 - amp * (Math.sin(x / f + ph) * .5 + .5) - amp * .35 * Math.sin(x / (f * .37) + ph * 2)).toFixed(1)}`; return d + `L${x1} 330Z`; };
  const mark = (id: string, x: number, y: number, s: number, g: Element, col: string) => { const a = { fill: col, stroke: '#1b1530', 'stroke-width': 1.2 };
    return id === 'work' ? E('rect', { x: x - s, y: y - s, width: s * 2, height: s * 2, rx: 1, ...a }, g) : id === 'projects' ? E('circle', { cx: x, cy: y, r: s * 1.05, ...a }, g) : E('path', { d: `M${x} ${y - s * 1.3}L${x + s * 1.2} ${y + s * .9}L${x - s * 1.2} ${y + s * .9}Z`, ...a }, g); };
  const trail = (g: Element, d: string, n: number, id: string, col: string, ink: string) => { const p = E('path', { d, fill: 'none', stroke: ink, 'stroke-width': 2.2, 'stroke-dasharray': '.1 6', 'stroke-linecap': 'round' }, g) as SVGPathElement, L = p.getTotalLength();
    for (let k = 1; k <= n; k++) { const q = p.getPointAtLength(L * k / n); mark(id, q.x, q.y, k === n ? 5.4 : 3.6, g, col); } };
  const SC: Record<string, { sky: string[]; band: string; cream: string; topInk: string; col: string; n: number; draw(g: Element): void }> = {
    work: { sky: ['#f9e2b4', '#f6cf96', '#f0b37c'], band: '#5a2f3a', cream: '#fbe9cc', topInk: '#5a2f3a', col: '#ff6b3d', n: 5, draw(g) {
      E('path', { d: ridge(205, 26, 34, 1.2), fill: '#e3976a' }, g); E('path', { d: ridge(240, 46, 60, 3.6), fill: '#b9644c' }, g);
      /* the near ridge rises to a lookout tower */
      E('path', { d: 'M0 330L0 268C40 262 80 250 120 232C150 218 176 196 196 184C210 176 222 178 236 188C256 202 280 226 300 236L300 330Z', fill: '#8c4542' }, g);
      const t = E('g', { transform: 'translate(212 180)', fill: '#3a1f2c' }, g); E('path', { d: 'M-9 0L-4 -40M9 0L4 -40M-7 -10H7M-6 -22H6', stroke: '#3a1f2c', 'stroke-width': 2, fill: 'none' }, t); E('rect', { x: -9, y: -44, width: 18, height: 4 }, t); E('rect', { x: -7, y: -54, width: 14, height: 10 }, t); E('path', { d: 'M-10 -53L0 -61L10 -53Z' }, t); E('rect', { x: -4.5, y: -51, width: 9, height: 4, fill: '#ffd27a' }, t);
      trail(g, 'M40 322C70 306 120 312 110 290C100 270 150 272 160 252C168 236 150 226 176 214C190 208 200 200 210 186', 5, 'work', '#ff6b3d', '#fff3df');
      let pd = ''; for (const [x, h] of [[12, 46], [30, 34], [262, 40], [282, 54], [298, 36], [70, 26], [240, 28]]) pd += pine(x, 330, h, h * .4); E('path', { d: pd, fill: '#3a1f2c' }, g); } },
    projects: { sky: ['#141a40', '#1e2a5c', '#2b3f7c'], band: '#0f1330', cream: '#e6eeff', topInk: '#e6eeff', col: '#4cc8e6', n: 4, draw(g) {
      let st = ''; const r = rng(612); for (let k = 0; k < 46; k++) { const x = r() * 300, y = 30 + r() * 150, s = .5 + r() * 1.1; st += `M${(x - s).toFixed(1)} ${y.toFixed(1)}a${s.toFixed(2)} ${s.toFixed(2)} 0 1 0 ${(2 * s).toFixed(2)} 0a${s.toFixed(2)} ${s.toFixed(2)} 0 1 0 ${(-2 * s).toFixed(2)} 0`; } E('path', { d: st, fill: '#fff', opacity: .75 }, g);
      E('path', { d: 'M232 70a16 16 0 1 0 14 22a13 13 0 1 1 -14 -22Z', fill: '#f2f4ff' }, g);
      E('path', { d: ridge(196, 40, 40, .4), fill: '#26386e' }, g); E('path', { d: ridge(222, 30, 26, 2.2), fill: '#1b2856' }, g);
      /* a lake, and the camp on its shore */
      E('rect', { x: 0, y: 232, width: 300, height: 40, fill: '#2f4f8e' }, g); for (const [y, x0, x1] of [[242, 40, 120], [250, 150, 250], [258, 20, 90], [262, 190, 280]]) E('path', { d: `M${x0} ${y}H${x1}`, stroke: '#4a6fb0', 'stroke-width': 1.4 }, g);
      E('path', { d: 'M0 330L0 270C60 262 140 268 200 262C240 258 270 266 300 262L300 330Z', fill: '#121a3e' }, g);
      E('circle', { cx: 196, cy: 252, r: 30, fill: '#ffcb6b', opacity: .14 }, g); E('path', { d: 'M178 266L196 238L214 266Z', fill: '#f0a64e' }, g); E('path', { d: 'M196 238L204 266H196Z', fill: '#c7792f' }, g); E('path', { d: 'M193 266L196 254L199 266Z', fill: '#ffe2a2' }, g);
      trail(g, 'M24 322C60 312 70 296 110 296C140 296 150 282 172 270', 4, 'projects', '#4cc8e6', '#e6eeff');
      let pd = ''; for (const [x, h] of [[10, 58], [34, 44], [272, 50], [292, 62], [250, 34]]) pd += pine(x, 330, h, h * .4); E('path', { d: pd, fill: '#0a0f28' }, g); } },
    milestones: { sky: ['#3f2658', '#8a3f62', '#e0765a', '#f6b26b'], band: '#2b1838', cream: '#ffe9c9', topInk: '#ffe9c9', col: '#ffcb52', n: 9, draw(g) {
      E('path', { d: ridge(250, 30, 30, 4.2), fill: '#b45a5e' }, g);
      /* the summit, lit on one side, a flag on top */
      E('path', { d: 'M20 330L118 168L150 118L172 150L196 140L290 330Z', fill: '#6e3156' }, g); E('path', { d: 'M150 118L172 150L196 140L290 330L176 330L158 230Z', fill: '#9a4a64' }, g);
      E('path', { d: 'M150 118L172 150L196 140L210 166L192 172L178 162L164 176L152 160L138 178L126 166Z', fill: '#ffe4c8' }, g); E('path', { d: 'M150 118L164 176L152 160L138 178L126 166Z', fill: '#e8bfae' }, g);
      E('path', { d: 'M150 118V98', stroke: '#2b1838', 'stroke-width': 1.6 }, g); E('path', { d: 'M150 98L164 102L150 107Z', fill: '#ffcb52' }, g);
      trail(g, 'M60 326C110 320 130 304 104 294C80 284 120 270 150 266C176 262 150 244 128 236C110 228 140 210 156 204C170 198 150 184 140 178C134 172 146 162 150 122', 9, 'milestones', '#ffcb52', '#fff1dc');
      let pd = ''; for (const [x, h] of [[8, 40], [26, 30], [276, 44], [294, 34]]) pd += pine(x, 330, h, h * .4); E('path', { d: pd, fill: '#2b1838' }, g); } } };
  document.querySelectorAll<SVGSVGElement>('.poster svg').forEach(v => { const id = v.dataset.scene, C = SC[id]; if (!C) return; const g = E('g', {}, v);
    /* a banded sky, the way the old park posters printed it: seven flat steps between the given colours */
    const hx = (c: string) => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), K = C.sky.map(hx), NB = 8, top0 = 0, bot = 250;
    for (let i = 0; i < NB; i++) { const u = i / (NB - 1) * (K.length - 1), a = Math.min(K.length - 2, Math.floor(u)), f = u - a, c = K[a].map((v, j) => Math.round(v + (K[a + 1][j] - v) * f));
      E('rect', { x: 0, y: top0 + i * (bot - top0) / NB, width: 300, height: (bot - top0) / NB + (i === NB - 1 ? 90 : 1), fill: `rgb(${c})` }, g); }
    C.draw(g);
    E('rect', { x: 0, y: 330, width: 300, height: 70, fill: C.band }, v);
    const t = E('text', { x: 150, y: 377, 'text-anchor': 'middle', class: 'ttl', fill: C.cream }, v) as SVGTextElement; t.textContent = id.toUpperCase();
    /* the title fills its band's width, never more */
    const fit = () => { t.removeAttribute('textLength'); t.removeAttribute('lengthAdjust'); t.style.fontSize = ''; const w = t.getComputedTextLength(); if (w > 252) t.style.fontSize = (64 * 252 / w).toFixed(1) + 'px'; };
    fit(); if (document.fonts) document.fonts.ready.then(fit);
    const top = E('text', { x: 150, y: 28, 'text-anchor': 'middle', class: 'top', fill: C.topInk }, v); top.textContent = v.dataset.stops.toUpperCase();
    E('rect', { x: 8, y: 8, width: 284, height: 384, rx: 1, fill: 'none', stroke: C.cream, 'stroke-opacity': .5, 'stroke-width': 1 }, v); });
}
