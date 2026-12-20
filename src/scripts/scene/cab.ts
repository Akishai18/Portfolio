/* ── the Milestones view: from up in the lookout. The valley falls away below the windows: the far ridge, a nearer one,
   the lake on the valley floor catching the sky, the tops of the forest, and right outside the glass the catwalk rail ── */
import { el, pine, rng, line } from './util';
import { LANDS } from './lands';
import { S } from '../state';
import { orbPark } from '../sky/orb';

export function buildCab() {
  const Lc = LANDS.milestones, land = Lc.land; land.clear();
  const gd = land.defs, layer = (dep: number) => land.layer(dep);
  const grad = (id: string, stops: [number, string, number][]) => { const lg = el('linearGradient', { id, x1: 0, y1: 0, x2: 0, y2: 1 }, gd); for (const [o, c, a] of stops) el('stop', { offset: o, style: `stop-color:${c};stop-opacity:${a}` }, lg); };
  grad('cb-hz', [[0, 'var(--sky-horizon)', 0], [1, 'var(--sky-horizon)', .8]]);
  const pines = (f: (x: number) => number, seed: number, hmin: number, hvar: number, gap: number, gvar: number, dy = 2) => { const r = rng(seed); let x = -20, d = ''; while (x < 1470) { const h = hmin + r() * hvar; d += pine(+x.toFixed(1), +(f(x) + dy).toFixed(1), +h.toFixed(1), +(h * .42).toFixed(1)); x += gap + r() * gvar; } return d; };
  const far = layer(.1), fF = (x: number) => 612 + 6 * Math.sin(x / 97 + .4) + 4 * Math.sin(x / 37 + 1.3) - 22 * Math.exp(-(((x - 1090) / 170) ** 2)) - 10 * Math.exp(-(((x - 240) / 120) ** 2));
  el('path', { d: line(fF), fill: 'color-mix(in oklab, var(--ridge-1) 52%, var(--sky-horizon))' }, far);
  el('rect', { x: -40, y: 604, width: 1520, height: 50, style: 'fill:url(#cb-hz);opacity:.7' }, far);
  const mid = layer(.25), fM = (x: number) => 637 + 6 * Math.sin(x / 71 + 2) + 4 * Math.sin(x / 29) - 13 * Math.exp(-(((x - 300) / 210) ** 2)) + 7 * Math.exp(-(((x - 760) / 240) ** 2));
  el('path', { d: line(fM), fill: 'color-mix(in oklab, var(--ridge-2) 64%, var(--sky-horizon))' }, mid);
  el('path', { d: pines(fM, 31, 4, 4, 9, 22), fill: 'color-mix(in oklab, var(--ridge-2) 76%, var(--sky-horizon))' }, mid);
  /* the lake on the valley floor, a long sheet of the sky's own colour, with the light lying on it in streaks */
  const lake = layer(.38);
  el('path', { d: 'M250 660C390 650 560 648 720 651C860 654 960 659 1060 667L1080 700L240 700Z', fill: 'var(--lake)', opacity: .9 }, lake);
  el('path', { d: 'M330 657h170M560 654h120M740 657h96M900 662h70', stroke: 'var(--orb)', 'stroke-opacity': .6, 'stroke-width': 1.6, 'stroke-linecap': 'round' }, lake);
  const shore = layer(.45), fS = (x: number) => 664 + 5 * Math.sin(x / 61 + .8) + 3 * Math.sin(x / 23) + 9 * Math.exp(-(((x - 660) / 260) ** 2));
  el('path', { d: line(fS), fill: 'color-mix(in oklab, var(--ridge-3) 80%, var(--sky-horizon))' }, shore);
  el('path', { d: pines(fS, 41, 7, 7, 6, 13), fill: 'color-mix(in oklab, var(--ridge-3) 88%, var(--ridge-4))' }, shore);
  const near = layer(.7), fN = (x: number) => 684 + 4 * Math.sin(x / 53 + 2.4) + 3 * Math.sin(x / 19);
  el('path', { d: line(fN), fill: 'color-mix(in oklab, var(--ridge-4) 86%, var(--ridge-5))' }, near);
  el('path', { d: pines(fN, 51, 12, 12, 5, 11), fill: 'var(--ridge-5)' }, near);
  /* the catwalk rail, just outside the glass */
  const rail = layer(1), RY = Lc.rail, rc = 'color-mix(in oklab, var(--tower) 70%, var(--ridge-4))', rl = 'color-mix(in oklab, var(--tower) 50%, var(--sky-horizon))';
  el('rect', { x: -40, y: RY, width: 1520, height: 7, fill: rc }, rail); el('rect', { x: -40, y: RY, width: 1520, height: 1.6, fill: rl, opacity: .8 }, rail);
  el('rect', { x: -40, y: RY + 36, width: 1520, height: 5, fill: rc }, rail);
  let bd = ''; for (let x = 18; x < 1460; x += 96) bd += `M${x} ${RY + 7}h5v80h-5z`; el('path', { d: bd, fill: rc }, rail);
}

export function cabLight() { const cab = document.querySelector('#page-milestones .cab') as HTMLElement | null; if (!cab) return; const { c, lift } = orbPark(S.hour);
  const side = lift > .5 ? 'top' : c < .5 ? 'left' : 'right'; if (cab.dataset.sun !== side) cab.dataset.sun = side; }
