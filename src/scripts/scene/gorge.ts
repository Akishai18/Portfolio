/* ── the Work view: a gorge further down the valley. Its walls are cut stone in flat facets, lit from whichever side the sun
   is on; through the gap the lookout stands small on the far ridge, so you can still see where you came from ── */
import { el, pine, rng, towerFar } from './util';
import { LANDS } from './lands';
import { S } from '../state';
import { orbPos, orbPark } from '../sky/orb';

export function buildGorge() {
  const Lw = LANDS.work, land = Lw.land; land.clear(); Lw.faces = []; Lw.tint = [];
  const P = (q: number[]) => q[0].toFixed(1) + ' ' + q[1].toFixed(1), poly = (pts: number[][]) => 'M' + pts.map(P).join('L') + 'Z';
  const gd = land.defs, layer = (dep: number) => land.layer(dep);
  const lg = el('linearGradient', { id: 'gz-hz', x1: 0, y1: 0, x2: 0, y2: 1 }, gd);
  el('stop', { offset: 0, style: 'stop-color:var(--sky-horizon);stop-opacity:0' }, lg); el('stop', { offset: 1, style: 'stop-color:var(--sky-horizon);stop-opacity:.85' }, lg);
  const line = (f: (x: number) => number, a = 0, b = 1440, st = 6) => { let d = `M${a} 900`; for (let x = a; x <= b; x += st) d += `L${x} ${f(x).toFixed(1)}`; return d + `L${b} 900Z`; };

  /* far: the ridge the lookout stands on, pale with distance. The lookout keeps to the open sky under the list of places */
  const far = layer(.1), TX = 486;
  const fF = (x: number) => 648 - 32 * Math.exp(-(((x - TX) / 120) ** 2)) + 7 * Math.sin(x / 79 + 1.3) + 4 * Math.sin(x / 29 + .4);
  el('path', { d: line(fF), fill: 'color-mix(in oklab, var(--ridge-1) 70%, var(--sky-horizon))' }, far);
  towerFar(el('g', { transform: `translate(${TX} ${(fF(TX) + 1.5).toFixed(1)}) scale(.12)` }, far), 'color-mix(in oklab, var(--ridge-2) 58%, var(--ridge-4))');
  el('rect', { x: 0, y: 630, width: 1440, height: 90, style: 'fill:url(#gz-hz);opacity:.5' }, far);

  /* middle distance: a forested rise, then the gorge floor with its creek */
  const mid = layer(.22), r = rng(31);
  const fM = (x: number) => 702 + 9 * Math.sin(x / 61 + 2) + 6 * Math.sin(x / 23) - 12 * Math.exp(-(((x - 900) / 140) ** 2));
  el('path', { d: line(fM), fill: 'color-mix(in oklab, var(--ridge-2) 82%, var(--sky-horizon))' }, mid);
  let pd = ''; for (let x = 330; x < 1110; x += 5 + r() * 10) { if (r() < .16) continue; const h = 8 + r() * 14; pd += pine(+x.toFixed(1), +(fM(x) + 3).toFixed(1), +h.toFixed(1), +(h * .42).toFixed(1)); }
  el('path', { d: pd, fill: 'color-mix(in oklab, var(--ridge-2) 66%, var(--ridge-3))' }, mid);
  el('rect', { x: 0, y: 690, width: 1440, height: 60, style: 'fill:url(#gz-hz);opacity:.3' }, mid);
  const floor = layer(.34), fL = (x: number) => 744 + 5 * Math.sin(x / 47) + 3 * Math.sin(x / 17 + 1);
  el('path', { d: line(fL), fill: 'color-mix(in oklab, var(--ridge-3) 80%, var(--ridge-2))' }, floor);
  pd = ''; for (let x = 380; x < 1080; x += 7 + r() * 16) { if (r() < .3) continue; const h = 9 + r() * 12 + Math.abs(x - 740) * .012; pd += pine(+x.toFixed(1), +(fL(x) + 4 + r() * 18).toFixed(1), +h.toFixed(1), +(h * .42).toFixed(1)); }
  el('path', { d: pd, fill: 'color-mix(in oklab, var(--ridge-3) 55%, var(--ridge-4))' }, floor);

  /* the walls: masses of stone cut in flat facets, the way the mountain is. Along each cliff's inner edge runs a bevel of
     facets turned toward the middle of the gorge, so one side catches the sun while the other is in shade; the broad faces
     toward us split into a few big planes; the crests are skylit */
  const MASS: { i: number; dep: number; s: number; seed: number; crest: number[][]; edge: number[][] }[] = [
    { i: 2, dep: .46, s: -1, seed: 11, crest: [[120, 596], [176, 566], [232, 552], [276, 572], [312, 598], [346, 626]], edge: [[346, 626], [372, 668], [404, 720], [432, 790], [462, 900]] },
    { i: 2, dep: .46, s: 1, seed: 12, crest: [[1330, 586], [1282, 566], [1240, 584], [1196, 606], [1160, 618], [1126, 640]], edge: [[1126, 640], [1100, 690], [1068, 750], [1040, 820], [1012, 900]] },
    { i: 1, dep: .8, s: -1, seed: 13, crest: [[-40, 132], [8, 98], [50, 54], [92, 80], [124, 66], [156, 108], [182, 150]],
      edge: [[182, 150], [172, 214], [194, 268], [186, 340], [206, 398], [196, 468], [222, 540], [246, 616], [286, 700], [326, 786], [368, 900]] },
    { i: 1, dep: .8, s: 1, seed: 14, crest: [[1480, 84], [1436, 52], [1398, 30], [1366, 62], [1334, 46], [1302, 94], [1270, 142]],
      edge: [[1270, 142], [1282, 206], [1258, 272], [1268, 352], [1246, 420], [1258, 500], [1230, 574], [1204, 656], [1164, 744], [1124, 826], [1088, 900]] },
  ];
  for (const m of MASS) {
    const L = layer(m.dep), rr = rng(m.seed * 17), out = m.s < 0 ? -60 : 1500;
    const sil = [[out, m.crest[0][1] + 40], ...m.crest, ...m.edge.slice(1), [out, 900]];
    const id = 'gzm' + m.seed, cp = el('clipPath', { id }, gd); el('path', { d: poly(sil) }, cp);
    const mg = el('g', { 'clip-path': `url(#${id})` }, L), face = (pts: number[][], nx: number, ny: number) => Lw.faces.push({ el: el('path', { d: poly(pts) }, mg), nx, ny, i: m.i });
    /* the broad faces toward us, behind everything else in the mass */
    face(sil, m.s * .06, .3);
    /* the bevel down the inner edge: each step of the cliff a quad, some split in two, every one turned a little differently */
    const inner = m.edge.map(([x, y], k) => { const w = (m.i === 1 ? 46 : 28) + rr() * (m.i === 1 ? 34 : 18); return [x + m.s * w, y + (k ? (rr() - .5) * 16 : 18)]; });
    for (let k = 0; k < m.edge.length - 1; k++) { const a = m.edge[k], b = m.edge[k + 1], c = inner[k + 1], d = inner[k], tw = (rr() - .5) * .5;
      if (rr() < .45) { face([a, b, c], -m.s * (.8 + tw), .2); face([a, c, d], -m.s * (.55 + tw), .32); } else face([a, b, c, d], -m.s * (.72 + tw), .24); }
    /* the big planes between the bevel and the outer edge: a few long cuts from the crest down */
    const cuts = m.i === 1 ? 3 : 2;
    for (let k = 1; k <= cuts; k++) { const t = k / (cuts + 1), cq = m.crest[Math.min(m.crest.length - 2, Math.round(t * (m.crest.length - 1)))], bx = cq[0] + m.s * (20 + rr() * 50);
      const nb = inner[Math.min(inner.length - 1, 2 + k * 2)], mx = (cq[0] + nb[0]) / 2 + (rr() - .5) * 40;
      face([[cq[0], cq[1]], [mx, (cq[1] + 900) / 2], [bx - m.s * 30, 900], [out, 900], [out, cq[1]]], m.s * (.12 + rr() * .3) * (k % 2 ? 1 : -1), .3); }
    /* the crests turn up to the sky */
    for (let k = 0; k < m.crest.length - 1; k++) { const a = m.crest[k], b = m.crest[k + 1], dn = 10 + rr() * 16;
      Lw.faces.push({ el: el('path', { d: poly([a, b, [b[0] + m.s * 4, b[1] + dn], [a[0] + m.s * 4, a[1] + dn * .8]]) }, mg), nx: m.s * .2 * (b[1] > a[1] ? -1 : 1), ny: .95, i: m.i }); }
    /* a few dark cracks running down the planes */
    let ck = ''; for (let k = 0; k < (m.i === 1 ? 5 : 2); k++) { const e = inner[1 + Math.floor(rr() * (inner.length - 3))], x0 = e[0] + m.s * (6 + rr() * 60), y0 = e[1];
      ck += `M${x0.toFixed(1)} ${y0.toFixed(1)}l${(m.s * (rr() * 10 - 3)).toFixed(1)} ${(30 + rr() * 50).toFixed(1)}l${(m.s * (rr() * 8 - 4)).toFixed(1)} ${(20 + rr() * 40).toFixed(1)}`; }
    Lw.tint.push({ el: el('path', { d: ck, fill: 'none', 'stroke-width': m.i === 1 ? 2 : 1.4, 'stroke-linecap': 'round' }, mg), i: m.i, crack: true });
    /* a few pines on the near crests, against the sky */
    if (m.i === 1) { let pp = ''; const tr = rng(m.seed * 5); for (let k = 0; k < 6; k++) { const j = 1 + Math.floor(tr() * (m.crest.length - 2)), a = m.crest[j], b = m.crest[j + 1], t = tr(), h = 16 + tr() * 22;
        pp += pine(+(a[0] + (b[0] - a[0]) * t).toFixed(1), +(a[1] + (b[1] - a[1]) * t + 4).toFixed(1), +h.toFixed(1), +(h * .4).toFixed(1)); }
      Lw.tint.push({ el: el('path', { d: pp }, L), i: m.i, pine: true }); }
  }
  /* near ground and its trees, darkest of all */
  const near = layer(1), fN = (x: number) => 868 + 9 * Math.sin(x / 90 + 1) + 10 * Math.exp(-(((x - 760) / 170) ** 2));
  el('path', { d: line(fN), fill: 'var(--ground)' }, near);
  const nr = rng(77); pd = '';
  for (const [a, c, h0, hv] of [[-20, 330, 40, 100], [1130, 1460, 44, 104], [400, 560, 14, 20], [960, 1080, 14, 22]]) for (let x = a; x < c; x += 10 + nr() * 22) { const edge = Math.min(x - a, c - x) / (c - a), h = h0 + hv * nr() * (.4 + edge);
    pd += pine(+x.toFixed(1), +(fN(x) + 6).toFixed(1), +h.toFixed(1), +(h * .4).toFixed(1)); }
  el('path', { d: pd, fill: 'var(--ground)' }, near);
}

export const GZ_BASE: Record<number, string[]> = { 1: ['color-mix(in oklab, var(--ridge-4) 80%, var(--ridge-3))', 'color-mix(in oklab, var(--ridge-5) 72%, var(--ground))', 'color-mix(in oklab, var(--ridge-2-light) 64%, var(--ridge-3))'],
  2: ['color-mix(in oklab, var(--ridge-3) 66%, var(--ridge-2))', 'color-mix(in oklab, var(--ridge-4) 85%, var(--ridge-3))', 'color-mix(in oklab, var(--ridge-2-light) 80%, var(--ridge-1))'] };
export const gzTone = (b: number, i: number) => { b = Math.max(0, Math.min(1, b)); const [base, dark, light] = GZ_BASE[i];
  return b < .5 ? `color-mix(in oklab, ${dark} ${Math.round((1 - 2 * b) * 100)}%, ${base})` : `color-mix(in oklab, ${light} ${Math.round((2 * b - 1) * 100)}%, ${base})`; };

export function gorgeLight() { const Lw = LANDS && LANDS.work; if (!Lw || !Lw.faces) return; let o: any; try { o = orbPos(S.hour); } catch (e) { o = { x: 1200, day: true }; }
  const sx = orbPark(S.hour).c * 2 - 1, k = o.day ? 1 : .7;   /* light from the left in the morning, turning through noon to the right */
  for (const f of Lw.faces) f.el.style.fill = gzTone(.5 + .44 * k * f.nx * sx + .26 * (f.ny - .4), f.i);
  for (const m of Lw.tint) m.el.style[m.crack ? 'stroke' : 'fill'] = m.crack ? `color-mix(in oklab, ${GZ_BASE[m.i][1]} 60%, transparent)` : GZ_BASE[m.i][1]; }
