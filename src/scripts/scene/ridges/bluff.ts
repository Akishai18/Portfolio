/* Firewatch rock: big masses in near-silhouette with a broken outline, a few large low-contrast planes inside, and a thin
   line of light along the top edges. Shapes are drawn as [x, height above the base] so they scale with the space.
   The near cliff with its overhanging lip is sized to the room under the title, so it never climbs into the words.
   Ported from the mockup (app.js 194-257). */
import { S, isWide } from '../../state';
import { H, el, pine, C } from '../util';
import { slice } from '../../sky/orb';
import { fns, R } from './shared';

type Pt = number[];
type X = (x: number) => number;
type Y = (h: number, x: number) => number;
type Mass = { base: string; rim: string; crack?: string; out: Pt[]; planes: [Pt[], string][]; rims: Pt[][]; cracks?: Pt[][] };

const rockP = (pts: Pt[], X: X, Y: Y) => 'M' + pts.map(([x, h]) => `${X(x).toFixed(1)} ${Y(h, x).toFixed(1)}`).join('L') + 'Z';
const rimP = (pts: Pt[], X: X, Y: Y) => 'M' + pts.map(([x, h]) => `${X(x).toFixed(1)} ${Y(h, x).toFixed(1)}`).join('L');
/* the band of light along a top edge: the edge, and the same edge a few units lower, walked back */
const edgeBand = (pts: Pt[], t: number) => [...pts, ...pts.slice().reverse().map(([x, h]) => [x + 1.5, h - t])];
function rockMass(g: SVGElement, m: Mass, X: X, Y: Y) {
  el('path', { d: rockP(m.out, X, Y), style: `fill:${m.base}` }, g);
  for (const [pts, fill] of m.planes) el('path', { d: rockP(pts, X, Y), style: `fill:${fill}` }, g);
  for (const pts of m.rims) el('path', { d: rimP(pts, X, Y), fill: 'none', style: `stroke:${m.rim}`, 'stroke-width': 1.6, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, g);
  for (const pts of (m.cracks || [])) el('path', { d: rimP(pts, X, Y), fill: 'none', style: `stroke:${m.crack}`, 'stroke-width': 1.3, 'stroke-linecap': 'round' }, g); }

/* the near cliff, its overhanging lip looking out over the valley */
const CLIFF: Mass = { base: C('ground', 84, 'ridge-4'), rim: C('ground', 30, 'ridge-2-light'), crack: C('ground', 92, 'ridge-2-shade'),
  out: [[-30, -60], [-30, 166], [-8, 174], [18, 170], [36, 182], [76, 188], [100, 184], [128, 196], [168, 203], [204, 211], [236, 221], [262, 228], [288, 226], [306, 218],
        [302, 207], [288, 199], [277, 186], [281, 168], [272, 141], [262, 118], [271, 95], [262, 70], [277, 45], [300, 18], [334, -60]],
  planes: [
    [[[36, 182], [76, 188], [100, 184], [128, 196], [168, 203], [204, 211], [236, 221], [236, 182], [190, 160], [130, 152], [70, 160], [40, 168]], C('ground', 72, 'ridge-4')],   // the upper slope, lit by the sky
    [edgeBand([[-8, 174], [18, 170], [36, 182], [76, 188], [100, 184], [128, 196], [168, 203], [204, 211], [236, 221], [262, 228], [288, 226], [306, 218]], 9), C('ground', 54, 'ridge-3')],   // the top, catching the most light
    [[[262, 219], [288, 217], [300, 210], [288, 199], [277, 186], [281, 168], [272, 141], [262, 118], [271, 95], [262, 70], [244, 76], [240, 124], [250, 170], [256, 204]], C('ground', 80, 'ridge-2-light')],  // the face toward the sun: only a faint lift
    [[[262, 219], [270, 218], [262, 180], [266, 140], [258, 116], [252, 150], [256, 196]], C('ground', 74, 'ridge-2-light')],
    [[[306, 218], [302, 207], [288, 199], [277, 186], [282, 196], [296, 210]], C('ground', 94, 'ridge-2-shade')],   // under the lip
    [[[-30, 166], [-8, 174], [18, 170], [36, 182], [40, 168], [24, 120], [-30, 110]], C('ground', 80, 'ridge-4')],
    [[[70, 160], [130, 152], [190, 160], [210, 120], [150, 96], [80, 110]], C('ground', 90, 'ridge-2-shade')]],
  rims: [[[-30, 166], [-8, 174], [18, 170], [36, 182], [76, 188], [100, 184], [128, 196], [168, 203], [204, 211], [236, 221], [262, 228], [288, 226], [306, 218]]],
  cracks: [[[150, 150], [158, 128], [150, 104]], [[248, 160], [240, 132]], [[60, 150], [66, 124]]] };
/* a lower ledge behind it, a step further into the haze */
const LEDGE: Mass = { base: C('ground', 66, 'ridge-4'), rim: C('ground', 30, 'ridge-2-light'),
  out: [[236, -60], [240, 90], [270, 104], [312, 117], [350, 115], [386, 104], [414, 86], [440, 60], [462, 30], [486, -60]],
  planes: [[edgeBand([[240, 90], [270, 104], [312, 117], [350, 115], [386, 104], [414, 86], [440, 60]], 8), C('ground', 48, 'ridge-3')],
           [[[386, 96], [414, 78], [440, 54], [462, 30], [452, -20], [420, 10], [396, 50]], C('ground', 62, 'ridge-4')]],
  rims: [[[270, 104], [312, 117], [350, 115], [386, 104], [414, 86]]] };
/* a crown of rock on the right hill: its face looks away from the sun, so it is mostly shade with a lit top */
const CROWN: Mass = { base: C('ground', 88, 'ridge-4'), rim: C('ground', 34, 'ridge-2-light'),
  out: [[1282, -50], [1284, 2], [1298, 8], [1304, 26], [1322, 30], [1330, 40], [1352, 44], [1372, 52], [1396, 54], [1416, 48], [1436, 56], [1470, 52], [1470, -50]],
  planes: [[edgeBand([[1304, 26], [1322, 30], [1330, 40], [1352, 44], [1372, 52], [1396, 54], [1416, 48], [1436, 56], [1470, 52]], 8), C('ground', 50, 'ridge-3')],
           [[[1298, 8], [1304, 26], [1322, 30], [1316, 6]], C('ground', 96, 'ridge-2-shade')]],
  rims: [[[1304, 26], [1322, 30], [1330, 40], [1352, 44], [1372, 52], [1396, 54], [1416, 48], [1436, 56], [1470, 52]]] };

export function drawBluff() { const BLUFF = R.BLUFF; if (!BLUFF || !S.SW) return; BLUFF.replaceChildren(); const f = fns[6], g = BLUFF;
  /* the crown on the right hill */
  { const Yc = (h: number, x: number) => f(x) - h; rockMass(g, CROWN, x => x, Yc); let pd = '';
    for (const [x, h, ph] of [[1326, 36, 26], [1362, 48, 36], [1444, 54, 42], [1460, 53, 28]]) pd += pine(x, Yc(h, x) + 3, ph, ph * .38); el('path', { d: pd, fill: 'var(--ground)' }, g); }
  if (!isWide()) return;   /* on narrow screens the near left is the big hill */
  const title = document.querySelector('.hero-title'), sc = document.getElementById('stars'); if (!title || !sc) return;
  const tb = title.getBoundingClientRect(), { s, oy } = slice(), sb = sc.getBoundingClientRect();
  const gy = f(150) + 34, clearY = (tb.bottom + 34 - sb.top - oy) / s;   /* the highest the cliff and its trees may reach, in scene units */
  const k = Math.min(1, (gy - clearY) / 272); if (k < .5) return;
  const X = (x: number) => x, Y = (h: number) => gy - h * k;
  rockMass(g, LEDGE, X, Y); rockMass(g, CLIFF, X, Y);
  /* on top: pines and grass at the back, a burnt snag, and a rope fence along the viewpoint's edge */
  const top = (x: number) => { const o = CLIFF.out; for (let i = 1; i < 14; i++) { const [xa, ha] = o[i], [xb, hb] = o[i + 1]; if (x >= xa && x <= xb) return Y(ha + (hb - ha) * (x - xa) / (xb - xa)); } return Y(170); };
  let pd = ''; for (const [x, ph] of [[-12, 48], [8, 34], [56, 26], [118, 40], [140, 28]]) pd += pine(x, top(x) + 3, ph * (.6 + .4 * k), ph * (.6 + .4 * k) * .38);
  for (const x of [30, 84, 96, 170, 182]) { const y = top(x) + 1; pd += `M${x - 4} ${y}L${x - 2} ${y - 6}L${x} ${y - 2}L${x + 1} ${y - 8}L${x + 3} ${y - 2}L${x + 5} ${y - 5}L${x + 6} ${y}Z`; }
  el('path', { d: pd, fill: 'var(--ground)' }, g);
  const sx = 92, sy = top(sx) + 2, sh = 52 * (.6 + .4 * k);
  el('path', { d: `M${sx} ${sy}V${(sy - sh).toFixed(1)}M${sx} ${(sy - sh * .67).toFixed(1)}l-9 -7M${sx} ${(sy - sh * .46).toFixed(1)}l8 -6M${sx} ${(sy - sh * .85).toFixed(1)}l6 -5`, fill: 'none', stroke: 'var(--ground)', 'stroke-width': 2.4, 'stroke-linecap': 'round' }, g);
  const posts = [196, 228, 258, 284].map(x => [x, top(x)]); let fd = '', rd = '';
  posts.forEach(([x, y]) => { fd += `M${x} ${y + 1}V${y - 15}`; });
  for (let i = 0; i < posts.length - 1; i++) { const [xa, ya] = posts[i], [xb, yb] = posts[i + 1]; for (const o of [13, 7]) rd += `M${xa} ${ya - o}Q${(xa + xb) / 2} ${(ya + yb) / 2 - o + 5} ${xb} ${yb - o}`; }
  el('path', { d: fd, fill: 'none', stroke: 'var(--ground)', 'stroke-width': 2.2, 'stroke-linecap': 'round' }, g);
  el('path', { d: rd, fill: 'none', stroke: 'var(--ground)', 'stroke-width': 1, opacity: .9 }, g);
  /* the ground runs across the foot of the rock, so it rises out of the trees */
  let sk = `M-30 ${H + 400}`; for (let x = -30; x <= 500; x += 6) sk += `L${x} ${(f(x) + 14 + 6 * Math.sin(x / 23)).toFixed(1)}`; el('path', { d: sk + `L500 ${H + 400}Z`, fill: 'var(--ground)' }, g); }
