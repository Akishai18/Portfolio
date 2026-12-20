/* Clouds in two strips. Each 1440-wide period is drawn at -1440, 0, +1440 and +2880 so the strip tiles; puffs are clipped
   flat at the base, with a lit copy offset up and clipped a few units higher so a shaded band shows underneath. The strips are
   their own elements (#farclouds, #nearclouds) and drift by CSS. Ported from the mockup (app.js 493-515). */
import { S } from '../../state';
import { el, rng } from '../util';
import { slice } from '../../sky/orb';

type Strip = [number, number, number, number][];
type Opts = { id: string; seed: number; shade: string; lit: string; n: (w: number) => number; jitter: number; sink: number; lx: number; ly: number; lr: number; litLift: number; rad: (w: number, t: number, q: number) => number };

const NEAR: Strip = [[1060, 480, 330, 1], [1310, 446, 250, 2], [600, 512, 270, 3], [230, 466, 230, 4], [880, 414, 170, 5]];
const FAR: Strip = [[120, 470, 300, 11], [470, 452, 220, 12], [770, 498, 380, 13], [1095, 462, 260, 14], [1335, 490, 210, 15]];
function cloudStrip(host: SVGSVGElement, list: Strip, o: Opts) {
  const defs = el('defs', {}, host), shadeG = el('g', { style: `fill:${o.shade}` }, host), litG = el('g', { style: `fill:${o.lit}` }, host);
  list.forEach(([cx, base, w, sd]) => { const r = rng(o.seed + sd), n = o.n(w), circ: number[][] = [];
    for (let i = 0; i < n; i++) { const t = i / (n - 1), rad = o.rad(w, t, r()); circ.push([cx - w / 2 + t * w + (r() - .5) * o.jitter, base - rad * o.sink, rad]); }
    [-1440, 0, 1440, 2880].forEach(off => { const id = `${o.id}${sd}_${off + 1440}`, c1 = el('clipPath', { id: id + 's' }, defs), c2 = el('clipPath', { id: id + 'l' }, defs);
      el('rect', { x: off + cx - w, y: base - 400, width: w * 2, height: 400 }, c1); el('rect', { x: off + cx - w, y: base - 400, width: w * 2, height: 400 - o.litLift }, c2);
      const sh = el('g', { 'clip-path': `url(#${id}s)` }, shadeG), li = el('g', { 'clip-path': `url(#${id}l)` }, litG);
      circ.forEach(([x, y, rad]) => { el('circle', { cx: (x + off).toFixed(1), cy: y.toFixed(1), r: rad.toFixed(1) }, sh);
        el('circle', { cx: (x + off + rad * o.lx).toFixed(1), cy: (y - rad * o.ly).toFixed(1), r: (rad * o.lr).toFixed(1) }, li); }); }); }); }

const hosts = () => ({ farSvg: document.getElementById('farclouds') as unknown as SVGSVGElement | null, nearSvg: document.getElementById('nearclouds') as unknown as SVGSVGElement | null });

export function buildClouds() { const { farSvg, nearSvg } = hosts(); if (!farSvg || !nearSvg) return; farSvg.replaceChildren(); nearSvg.replaceChildren();
  /* near: long, thin streaks, a little taller left of centre, in the scene's own cloud colours */
  cloudStrip(nearSvg, NEAR, { id: 'nc', seed: 400, shade: 'var(--cloud-shade)', lit: 'var(--cloud)', n: w => 9 + Math.floor(w / 22), jitter: 8, sink: .45, lx: .08, ly: .2, lr: .88, litLift: 4,
    rad: (w, t, q) => (w / 17) * (.55 + Math.pow(Math.sin(Math.PI * Math.pow(t, .85)), 1.3) * .95 + q * .25) });
  /* far: flatter, smaller, and mixed into the horizon like everything distant */
  cloudStrip(farSvg, FAR, { id: 'fc', seed: 600, shade: 'color-mix(in oklab, var(--cloud-shade) 48%, var(--sky-horizon))', lit: 'color-mix(in oklab, var(--cloud) 56%, var(--sky-horizon))', n: w => 10 + Math.floor(w / 18), jitter: 6, sink: .4, lx: .06, ly: .22, lr: .86, litLift: 3,
    rad: (w, t, q) => (w / 26) * (.45 + Math.pow(Math.sin(Math.PI * Math.pow(t, .9)), 1.4) * .8 + q * .2) }); }

/* place each strip in the same frame as the ridges: scene x 0 at its left edge, its viewBox top at the right height */
export function placeFar() { if (!S.SW) return; const { farSvg, nearSvg } = hosts(); if (!farSvg || !nearSvg) return; const { vb, s: k, ox, oy } = slice();
  for (const [e, y0, h] of [[farSvg, 400, 160], [nearSvg, 350, 170]] as [SVGSVGElement, number, number][]) Object.assign(e.style, { left: (ox - vb.x * k).toFixed(1) + 'px', top: (oy + (y0 - vb.y) * k).toFixed(1) + 'px', width: (2880 * k).toFixed(1) + 'px', height: (h * k).toFixed(1) + 'px' }); }
