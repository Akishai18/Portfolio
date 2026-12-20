/* ── the Projects view: old forest at the edge of a meadow. Big trunks stand either side, their boughs hang over the top
   corners, and light comes through in long shafts from whichever side the sun is on. Through the trees the meadow runs
   out to the far ridge, and the lookout is on it, further off again ── */
import { el, pine, rng, towerFar } from './util';
import { LANDS } from './lands';
import { S } from '../state';
import { orbPos } from '../sky/orb';

export function buildForest() {
  const Lf = LANDS.projects, land = Lf.land; land.clear(); Lf.rims = { L: [], R: [] }; Lf.shafts = {};
  const P = (q: number[]) => q[0].toFixed(1) + ' ' + q[1].toFixed(1), poly = (pts: number[][]) => 'M' + pts.map(P).join('L') + 'Z';
  const gd = land.defs, layer = (dep: number, cls?: string) => land.layer(dep, cls);
  const grad = (id: string, stops: [number, string, number][], x2 = 0, y2 = 1) => { const lg = el('linearGradient', { id, x1: 0, y1: 0, x2, y2 }, gd); for (const [o, c, a] of stops) el('stop', { offset: o, style: `stop-color:${c};stop-opacity:${a}` }, lg); };
  grad('fr-hz', [[0, 'var(--sky-horizon)', 0], [1, 'var(--sky-horizon)', .85]]);
  grad('fr-sh', [[0, 'var(--orb)', .95], [.55, 'var(--orb)', .5], [1, 'var(--orb)', 0]]);
  const line = (f: (x: number) => number, a = -40, b = 1480, st = 6) => { let d = `M${a} 900`; for (let x = a; x <= b; x += st) d += `L${x} ${f(x).toFixed(1)}`; return d + `L${b} 900Z`; };
  const r = rng(57);

  /* far: the ridge with the lookout on it */
  const far = layer(.1), TX = 1012, fF = (x: number) => 750 - 22 * Math.exp(-(((x - TX) / 105) ** 2)) + 7 * Math.sin(x / 83 + .7) + 4 * Math.sin(x / 31 + 2);
  el('path', { d: line(fF), fill: 'color-mix(in oklab, var(--ridge-1) 66%, var(--sky-horizon))' }, far);
  towerFar(el('g', { transform: `translate(${TX} ${(fF(TX) + 1.5).toFixed(1)}) scale(.11)` }, far), 'color-mix(in oklab, var(--ridge-2) 58%, var(--ridge-4))');
  el('rect', { x: -40, y: 728, width: 1520, height: 80, style: 'fill:url(#fr-hz);opacity:.5' }, far);

  /* the meadow: a far edge with its own small treeline, then the open slope coming toward us */
  const mead = layer(.2), fM = (x: number) => 786 + 7 * Math.sin(x / 97) + 5 * Math.sin(x / 41 + 1);
  el('path', { d: line(fM), fill: 'color-mix(in oklab, var(--ridge-2) 64%, var(--sky-horizon))' }, mead);
  let pd = ''; for (let x = -30; x < 1480; x += 4 + r() * 8) { const edge = Math.min(1, Math.abs(x - 720) / 520); if (r() > .25 + .7 * edge) continue; const h = 9 + r() * 16 * (.5 + edge);
    pd += pine(+x.toFixed(1), +(fM(x) + 3).toFixed(1), +(h * .8).toFixed(1), +(h * .34).toFixed(1)); }
  el('path', { d: pd, fill: 'color-mix(in oklab, var(--ridge-3) 66%, var(--sky-horizon))' }, mead);
  el('rect', { x: -40, y: 770, width: 1520, height: 40, style: 'fill:url(#fr-hz);opacity:.28' }, mead);
  const slope = layer(.3), fS = (x: number) => 828 + 9 * Math.sin(x / 140 + 2.2) + 5 * Math.sin(x / 53);
  el('path', { d: line(fS), fill: 'color-mix(in oklab, var(--ridge-2) 82%, var(--ridge-3))' }, slope);
  pd = ''; for (let k = 0; k < 12; k++) { const x = 330 + r() * 780, h = 10 + r() * 12; pd += pine(+x.toFixed(1), +(fS(x) + 8 + r() * 30).toFixed(1), +h.toFixed(1), +(h * .42).toFixed(1)); }
  el('path', { d: pd, fill: 'color-mix(in oklab, var(--ridge-3) 70%, var(--ridge-4))' }, slope);

  /* a trunk: tall enough that the top never shows, a little taper, a little lean, roots flaring into the ground. Each one
     keeps a strip of light down either edge, and the one on the sun's side comes up */
  const trunk = (parent: Element, x: number, w: number, base: number, o: any = {}) => { const lean = o.lean || 0, top = -520, wt = w * .78, at = (y: number) => x + lean * (base - y) / 900;
    const pts = [[at(top) - wt / 2, top], [at(base - 60) - w / 2, base - 60], [at(base) - w / 2 - w * .55, base + 8], [at(base) + w / 2 + w * .5, base + 8], [at(base - 60) + w / 2, base - 60], [at(top) + wt / 2, top]];
    el('path', { d: poly(pts), fill: o.fill }, parent);
    if (o.rim) for (const [s, k] of [[-1, 'L'], [1, 'R']] as [number, 'L' | 'R'][]) { const rw = w * .2, e = s < 0 ? 0 : 1;
      const rp = [[pts[e ? 5 : 0][0], top], [pts[e ? 4 : 1][0], base - 60], [pts[e ? 3 : 2][0] - s * w * .3, base + 8], [pts[e ? 3 : 2][0] - s * (w * .3 + rw), base + 8], [pts[e ? 4 : 1][0] - s * rw, base - 60], [pts[e ? 5 : 0][0] - s * rw * .8, top]];
      Lf.rims[k].push(el('path', { d: poly(rp), fill: o.rim, opacity: 0 }, parent)); }
    if (o.bark) { let bk = ''; const br = rng(Math.round(x * 7)); for (let k = 0; k < 4; k++) { const fx = (br() - .5) * w * .5, y0 = top + br() * 700, len = 120 + br() * 260;
        bk += `M${(at(y0) + fx).toFixed(1)} ${y0.toFixed(1)}l${(br() * 3 - 1.5).toFixed(1)} ${len.toFixed(0)}`; }
      el('path', { d: bk, fill: 'none', stroke: o.bark, 'stroke-width': 2, 'stroke-linecap': 'round' }, parent);
      /* a few broken-off branches low down, the way old trunks keep them */
      let sb = ''; for (let k = 0; k < 3; k++) { const y0 = 120 + br() * 520, s = br() < .5 ? -1 : 1, len = 14 + br() * 26;
        sb += `M${(at(y0) + s * w * .45).toFixed(1)} ${y0.toFixed(1)}l${(s * len).toFixed(1)} ${(-len * .35).toFixed(1)}`; }
      el('path', { d: sb, fill: 'none', stroke: o.fill, 'stroke-width': 4, 'stroke-linecap': 'round' }, parent); }
    /* lodgepoles keep their dead lower branches as short spurs all the way up */
    const ns = o.stubs || (o.bark ? 7 : 0); if (ns) { const sr = rng(Math.round(x * 13) + 5); let sd = '';
      for (let k = 0; k < ns; k++) { const y0 = -40 + sr() * (base - 160), s = sr() < .5 ? -1 : 1, len = (4 + sr() * 9) * Math.min(1.6, w / 40 + .5);
        sd += `M${(at(y0) + s * (w * (.78 + (base - y0) / 900 * .22)) / 2).toFixed(1)} ${y0.toFixed(1)}l${(s * len).toFixed(1)} ${(-len * (.2 + sr() * .5)).toFixed(1)}`; }
      el('path', { d: sd, fill: 'none', stroke: o.fill, 'stroke-width': Math.max(1.4, Math.min(2.6, w * .045)), 'stroke-linecap': 'round' }, parent); } };

  /* the middle trees, softened by distance, kept to the sides */
  const midT = layer(.45, 'tall');
  const midF = 'color-mix(in oklab, var(--ridge-3) 58%, var(--sky-horizon))', farF = 'color-mix(in oklab, var(--ridge-3) 34%, var(--sky-horizon))';
  for (const [x, w] of [[10, 9], [70, 8], [112, 7], [1374, 7], [1404, 9], [1432, 8]]) trunk(midT, x, w, fM(x) + 4, { lean: (r() - .5) * 10, fill: farF, stubs: 6 });
  for (const [x, w] of [[-6, 20], [30, 22], [116, 12], [1366, 13], [1412, 22], [1460, 26]]) trunk(midT, x, w, fS(x) + 6, { lean: (r() - .5) * 18, fill: midF, stubs: 9 });

  /* shafts of light through the trees, slanting away from the sun: one set for a sun on the left, one for the right */
  for (const k of ['L', 'R'] as const) { const sg = el('g', { class: 'shafts', opacity: 0 }, layer(.55, 'tall')), s = k === 'L' ? 1 : -1; Lf.shafts[k] = sg;
    for (const [x0, w0, a] of [[180, 70, .9], [380, 46, .6], [560, 110, 1], [860, 60, .7], [1060, 90, .85]]) { const xs = k === 'L' ? x0 : 1440 - x0, run = 560 * s;
      el('path', { d: poly([[xs - w0 / 2 - run * .45, -420], [xs + w0 / 2 - run * .45, -420], [xs + run + w0 * 1.3, 900], [xs + run - w0 * 1.3, 900]]), style: `fill:url(#fr-sh);opacity:${a}` }, sg); } }

  /* the near trees: the two that frame the clearing, and the edges of two more */
  const nearT = layer(.85, 'tall'), dark = 'color-mix(in oklab, var(--ridge-5) 78%, var(--ridge-4))', rim = 'color-mix(in oklab, var(--ridge-2-light) 64%, var(--orb))',
    bark = 'color-mix(in oklab, var(--ridge-5) 60%, var(--ground))';
  for (const [x, w, ln] of [[-92, 132, 8], [62, 74, -10], [1394, 80, 12], [1530, 120, -6]]) trunk(nearT, x, w, 884, { lean: ln, fill: dark, rim, bark });
  Lf.ropeAt = [62 + 37, 1394 - 40];   /* inner edges of the two trees the line is tied between */
  /* the forest floor: dark ground, ferns and a fallen limb */
  const floor = layer(1), fN = (x: number) => 872 + 8 * Math.sin(x / 80 + 1) + 6 * Math.exp(-(((x - 720) / 200) ** 2));
  el('path', { d: line(fN), fill: 'var(--ground)' }, floor);
  const fr = rng(91); let fd = '';
  const fern = (x: number, y: number, h: number) => { let d = ''; for (let k = -3; k <= 3; k++) { const a = k * .3 + (fr() - .5) * .15, L = h * (1 - Math.abs(k) * .12), tx = x + Math.sin(a) * L, ty = y - Math.cos(a) * L;
      d += `M${x - 2} ${y}Q${(x + tx) / 2 + k * 3} ${((y + ty) / 2 - 6).toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)}Q${(x + tx) / 2 + k * 5} ${((y + ty) / 2 + 2).toFixed(1)} ${x + 2} ${y}Z`; } return d; };
  for (const [a, c, n] of [[-20, 400, 16], [1040, 1460, 16], [430, 1010, 7]]) for (let k = 0; k < n; k++) { const x = a + fr() * (c - a); fd += fern(x, fN(x) + 8, 18 + fr() * 30 * (n > 10 ? 1 : .6)); }
  fd += poly([[300, 878], [520, 862], [526, 870], [306, 888]]);
  el('path', { d: fd, fill: 'var(--ground)' }, floor);
}

export function forestLight() { const Lf = LANDS && LANDS.projects; if (!Lf || !Lf.shafts || !Lf.shafts.L) return; let o: any; try { o = orbPos(S.hour); } catch (e) { o = { x: 1200, y: 400, day: true }; }
  const left = o.x < 1040, low = Math.max(0, Math.min(1, (o.y - 260) / 330)), s = o.day ? .09 + .13 * low : .05, rk = o.day ? .55 + .4 * low : .32;
  Lf.shafts.L.setAttribute('opacity', left ? s.toFixed(3) : 0); Lf.shafts.R.setAttribute('opacity', left ? 0 : s.toFixed(3));
  for (const e of Lf.rims.L) e.setAttribute('opacity', left ? rk.toFixed(2) : 0); for (const e of Lf.rims.R) e.setAttribute('opacity', left ? 0 : rk.toFixed(2)); }
