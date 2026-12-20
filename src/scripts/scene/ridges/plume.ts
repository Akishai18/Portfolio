/* The fire the lookout is there to watch. Puffs keep rising from behind the far ridge, swelling as they climb, then shear off
   with the wind and thin to nothing. Drawn like the site's clouds: a shaded underside, a lit top. The wind's strength drifts
   slowly, and at night the fire under it flickers. 30 fps, and only while the landing shows. Ported from the mockup (app.js 268-294). */
import { S, reduce, settled } from '../../state';
import { el, rng } from '../util';
import { R } from './shared';

type F = (x: number) => number;

export function plume(g: SVGElement, f: F) { const x0 = 1296, y0 = f(x0) + 10, pg = el('g', { class: 'plume' }, g), defs = R.defs!, gen = R.gen;
  const gg = el('radialGradient', { id: 'fireg' }, defs); el('stop', { offset: 0, 'stop-color': '#ffa040', 'stop-opacity': .95 }, gg); el('stop', { offset: .5, 'stop-color': '#ff6b3d', 'stop-opacity': .45 }, gg); el('stop', { offset: 1, 'stop-color': '#ff6b3d', 'stop-opacity': 0 }, gg);
  el('ellipse', { cx: x0, cy: y0 - 6, rx: 70, ry: 26, fill: 'url(#fireg)', class: 'fireglow' }, pg);
  const fm = el('linearGradient', { id: 'plumefade', gradientUnits: 'userSpaceOnUse', x1: x0 - 10, y1: y0, x2: x0 + 250, y2: y0 - 150 }, defs);
  el('stop', { offset: 0, 'stop-color': '#fff', 'stop-opacity': 1 }, fm); el('stop', { offset: .5, 'stop-color': '#fff', 'stop-opacity': .85 }, fm); el('stop', { offset: 1, 'stop-color': '#fff', 'stop-opacity': 0 }, fm);
  const mk = el('mask', { id: 'plumemask', maskUnits: 'userSpaceOnUse', x: x0 - 140, y: y0 - 340, width: 520, height: 380 }, defs); el('rect', { x: x0 - 140, y: y0 - 340, width: 520, height: 380, fill: 'url(#plumefade)' }, mk);
  const body = el('g', { style: 'opacity:.86' }, el('g', { mask: 'url(#plumemask)' }, pg)), shG = el('g', {}, body), liG = el('g', {}, body);
  const N = 36, r = rng(808), puffs: any[] = [], PERIOD = 28;
  for (let i = 0; i < N; i++) puffs.push({ ph: i / N, s: .55 + .95 * r() ** 1.6, w: r() * 6.28, j: (r() - .5) * 2, sh: el('circle', { style: 'fill:var(--smoke-shade)' }, shG), li: el('circle', { style: 'fill:var(--smoke)' }, liG) });
  /* the path: up out of the trees, then leaning and shearing off with the wind */
  const at = (u: number, wind: number) => [x0 + 236 * wind * u ** 2.25, y0 - 178 * u + 40 * u ** 3 * wind];
  const draw = (t: number) => { const wind = 1 + .1 * Math.sin(t * .09) + .05 * Math.sin(t * .23);
    for (const q of puffs) { const u = (q.ph + t / PERIOD) % 1, rise = Math.min(1, u * 8), [x, y] = at(u, wind), [x2, y2] = at(Math.min(1, u + .01), wind);
      const L = Math.hypot(x2 - x, y2 - y) || 1, nx = -(y2 - y) / L, ny = (x2 - x) / L, off = q.j * (1.5 + 16 * u ** 1.1) + 3 * u * Math.sin(t * .35 + q.w);   /* puffs spread across the plume as it climbs */
      const rr = q.s * (4 + 28 * u ** .75) * rise * (1 + .1 * Math.sin(t * .6 + q.w)), px = x + nx * off, py = y + ny * off;
      q.sh.setAttribute('cx', (px - 2.5).toFixed(1)); q.sh.setAttribute('cy', (py + 3.5).toFixed(1)); q.sh.setAttribute('r', Math.max(0, rr).toFixed(1));
      q.li.setAttribute('cx', (px + 1.2).toFixed(1)); q.li.setAttribute('cy', (py - 1.2).toFixed(1)); q.li.setAttribute('r', Math.max(0, rr * .82).toFixed(1)); } };
  draw(14); if (reduce) return;
  let on = true, raf = 0, lastD = 0; const home = () => S.PAGE === 'home', alive = () => gen === R.gen && pg.isConnected;
  /* the smoke is only seen from the landing: the other pages hide that scene, so there it rests and looks in now and then */
  const run = (now: number) => { raf = 0; if (!alive()) return; if (!home()) { setTimeout(() => { if (!raf && on && !document.hidden && alive()) raf = requestAnimationFrame(run); }, 400); return; }
    if (now - lastD > 30 && settled()) { lastD = now; draw(now / 1000); } raf = on && !document.hidden ? requestAnimationFrame(run) : 0; };
  const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && !raf && alive()) raf = requestAnimationFrame(run); }); io.observe(pg);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && on && !raf && alive()) raf = requestAnimationFrame(run); }); }
