/* Birds: hawks wheeling in a thermal, or a V of Canada geese crossing. Flat silhouettes, daytime only, one flight at a time,
   and they fly behind the mountains (their layer is the first one in the land). Ported from the mockup (app.js 128-189). */
import { S, reduce } from '../../state';
import { el, rng } from '../util';
import { slice } from '../../sky/orb';

let birdsG: SVGSVGElement | null = null;
export function setBirdsHost(svg: SVGSVGElement) { birdsG = svg; }

const birdFill = 'var(--ridge-5)';
/* a soaring hawk seen from below: [along the body, across the wings], head toward +x. Broad wings, fingered tips, fan tail */
const HAWK = [[7, 0], [5.4, 1.1], [3, 1.6], [2.2, 6], [1, 11], [.6, 12.4], [-.6, 12.9], [-1.3, 12.2], [-2, 12.8], [-2.9, 12], [-3.5, 9.5], [-3.6, 5], [-3.2, 1.9], [-6.2, 2.4], [-9, 3.8], [-9.8, 0],
  [-9, -3.8], [-6.2, -2.4], [-3.2, -1.9], [-3.6, -5], [-3.5, -9.5], [-2.9, -12], [-2, -12.8], [-1.3, -12.2], [-.6, -12.9], [.6, -12.4], [1, -11], [2.2, -6], [3, -1.6], [5.4, -1.1]];
/* project a point of the bird into the view: heading angle phi in the horizontal plane, bank angle bank, and we look up at
   it from below (se is how much of the underside shows) */
function hawkD(x: number, y: number, phi: number, bank: number, k = 1) { const se = .42, ce = Math.sqrt(1 - se * se), cp = Math.cos(phi), sp = Math.sin(phi), cb = Math.cos(bank), sb = Math.sin(bank);
  let d = ''; HAWK.forEach(([a, b], i) => { const wx = a * cp - b * sp * cb, wy = a * sp + b * cp * cb, wz = b * sb + Math.abs(b) * .06;   /* a slight dihedral */
    d += `${i ? 'L' : 'M'}${(x + wx * k).toFixed(1)} ${(y + (wy * se - wz * ce) * k).toFixed(1)}`; }); return d + 'Z'; }
/* what part of the viewBox is on screen right now, so flights can start and end just out of sight */
function birdView() { const { vb, s: k, ox, oy } = slice(); return { L: vb.x - ox / k, R: vb.x + (S.SW - ox) / k, T: vb.y - oy / k }; }
/* away from the landing the flight rests and looks in again every so often */
const away = () => S.PAGE !== 'home';
/* a pair of hawks: they glide in from off the right edge, slowing as they find the thermal, circle a loop and a half while
   it lifts them, then glide back out to the right, higher. Nothing fades: they are only ever seen arriving or leaving. */
function hawks() { const r = rng(Date.now() & 0xffff), g = el('g', {}, birdsG!), V = birdView(), cx = 990 + r() * 60, cy = 262 + r() * 30;
  const VG = 55, B = 2, LOOPS = 1.5;
  const dist = (tau: number, vc: number) => vc * tau + (VG - vc) * (tau - B * (1 - Math.exp(-tau / B)));   /* glide speed easing to the circling speed */
  const birds = [0, 1].map(i => { const R = 46 - i * 12 + r() * 6, w = (.42 + r() * .06) * (i ? 1.12 : 1), vc = R * w, k = .95 - i * .12, a0 = Math.PI / 2 - .45 + i * .35;
    const ph = a0 + Math.PI / 2, u = [Math.cos(ph), Math.sin(ph) * .42], S0 = [cx + R * Math.cos(a0), cy + R * Math.sin(a0) * .42];
    let tin = 0; while (S0[0] - u[0] * dist(tin, vc) < V.R + 70 && tin < 40) tin += .1;   /* far enough back along its line in to start out of sight */
    return { p: el('path', { style: `fill:${birdFill}` }, g), R, w, vc, k, a0, ph, u, S: S0, tin, Tc: LOOPS * 2 * Math.PI / w, delay: i * 2.4, done: false }; });
  const st = performance.now();
  const step = (now: number) => { if (away()) { setTimeout(() => requestAnimationFrame(step), 400); return; } const T = (now - st) / 1000;
    for (const b of birds) { if (b.done) continue; const t = T - b.delay; let x: number, y: number, phi: number, bank: number;
      if (t < 0) { b.p.setAttribute('d', ''); continue; }
      if (t < b.tin) { const tau = b.tin - t, d = dist(tau, b.vc); x = b.S[0] - b.u[0] * d; y = b.S[1] - b.u[1] * d; phi = b.ph; bank = .42 * Math.min(1, Math.max(0, 1 - tau / 2)); }
      else if (t < b.tin + b.Tc) { const tc = t - b.tin, ang = b.a0 + b.w * tc; x = cx + 2.2 * tc + b.R * Math.cos(ang); y = cy - 1.6 * tc + b.R * Math.sin(ang) * .42; phi = ang + Math.PI / 2; bank = .42; }
      else { const tc = b.Tc, ang = b.a0 + b.w * tc, ex = cx + 2.2 * tc + b.R * Math.cos(ang), ey = cy - 1.6 * tc + b.R * Math.sin(ang) * .42, u = t - b.tin - b.Tc, d = dist(u, b.vc);
        phi = ang + Math.PI / 2; x = ex + Math.cos(phi) * d; y = ey + Math.sin(phi) * .42 * d; bank = .42 * Math.max(0, 1 - u / 1.5);
        if (x > V.R + 80 || x < V.L - 80 || y < V.T - 60) { b.done = true; b.p.setAttribute('d', ''); continue; } }
      b.p.setAttribute('d', hawkD(x, y, phi, bank, b.k)); }
    if (birds.every(b => b.done)) { g.remove(); birdsDone(); return; }
    requestAnimationFrame(step); };
  requestAnimationFrame(step); }
/* a goose side-on, facing right: body, long neck and head ahead, tail behind; f is the wingbeat, from up (1) to down (-1) */
function gooseD(x: number, y: number, f: number, k: number, dir = 1) { const P = (pts: number[][]) => pts.map(([a, b], i) => `${i ? 'L' : 'M'}${(x + a * k * dir).toFixed(1)} ${(y + b * k).toFixed(1)}`).join('') + 'Z';
  const body = P([[-7, .2], [-8.6, -.6], [-6.6, -1.6], [-2, -2.2], [3, -1.8], [5, -1.2], [9.6, -2.2], [11.4, -2.6], [12.8, -2.3], [13.6, -1.8], [12, -1.4], [10, -1], [6, .4], [2, 1.9], [-3, 2.1]]);
  const far = P([[1.4, -1.4], [-1.2, -3.8 * f - 1.2], [-6.5, -8.6 * f - 1.4], [-3.4, -3.6 * f - 1.3], [-3, -1.2]]);
  const near = P([[2.4, -1.2], [.2, -5.2 * f - .8], [-5.4, -10.4 * f - 1], [-2.2, -4.4 * f - .6], [-2.4, -.6]]);
  return body + far + near; }
/* a V of geese crosses the whole sky: in from off the right edge, out past the left, climbing as it goes, so on a laptop
   it leaves over the top-left corner, above the name */
function geese() { const r = rng(Date.now() & 0xffff), n = 7 + 2 * Math.floor(r() * 3), y0 = 300 + r() * 40, g = el('g', {}, birdsG!), birds: any[] = [], V = birdView();
  for (let i = 0; i < n; i++) { const arm = i === 0 ? 0 : (i % 2 ? 1 : -1), rank = Math.ceil(i / 2);
    birds.push({ p: el('path', { style: `fill:${birdFill}` }, g), dx: rank * (19 + r() * 3), dy: arm * rank * (9 + r() * 2), ph: r() * 6.28, sp: 5.6 + r() * .8 }); }
  const X0 = V.R + 30, SPEED = 40, CLIMB = .2, back = Math.max(...birds.map(b => b.dx)), st = performance.now();
  const step = (now: number) => { if (away()) { setTimeout(() => requestAnimationFrame(step), 400); return; } const t = (now - st) / 1000, x = X0 - SPEED * t, y = y0 - (1530 - x) * CLIMB, tt = now / 1000;
    if (x + back < V.L - 30 || y + 90 < V.T) { g.remove(); birdsDone(); return; }
    for (const b of birds) b.p.setAttribute('d', gooseD(x + b.dx, y + b.dy * .9 + b.dx * .12 + Math.sin(tt * .7 + b.ph) * 1.6, Math.sin(tt * b.sp + b.ph), .82, -1));
    requestAnimationFrame(step); };
  requestAnimationFrame(step); }
let nextFlock = 0, birdT = 0;
/* one flight at a time: the next is booked when the last has left, after a pause of 12 to 40 seconds. At night, or with the
   tab in the background, it checks again every ten seconds. */
function nextBirds(ms: number) { clearTimeout(birdT); birdT = window.setTimeout(() => { if (!flock()) nextBirds(10000); }, ms); }
function birdsDone() { nextBirds(12000 + Math.random() * 28000); }
/* when the sky turns to day (the clock, or the time panel), birds come out within a couple of seconds rather than waiting */
let wasDay: boolean | null = null;
export function birdsAtDawn() { const day = S.P.stars <= .2; try { if (wasDay === false && day && birdsG && !birdsG.childElementCount) nextBirds(1400); } catch (e) {} wasDay = day; }
function flock() { if (reduce || !birdsG || S.P.stars > .2 || document.hidden || birdsG.childElementCount) return false; (nextFlock++ % 2 ? geese : hawks)(); return true; }
/* the first flight, a little after the landing has assembled */
export function startBirds() { nextBirds(2600); }
