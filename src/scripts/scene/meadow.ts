/* ── the About view: the trailhead, at a lake. The lookout stands on the far ridge across still water; the ridge, the treeline
   and the tower lie mirrored in it, and after dark the cab's lamp shimmers there. The trail climbs to the tower from the far
   shore; on this side it leaves the board along the bank. Spruces frame it at the screen's edges; the notice board stands on
   the near bank (it's the page's own, so its words stay crisp). Click the water and it rings ── */
import { el, pine, spruce, rng, towerFar, line } from './util';
import { LANDS } from './lands';
import { S, reduce } from '../state';
import { sstep } from '../color';
import { orbPark } from '../sky/orb';
import { on } from '../bus';

export const MD_WL = 712, MD_K = .5;   /* the water line, and how much a reflection is foreshortened */

export function buildMeadow(TXo?: number) {
  const La = LANDS.about, land = La.land; land.clear(); const TX = La.TX = Math.round(TXo || La.TX || 760);
  const gd = land.defs, layer = (dep: number) => land.layer(dep);
  const grad = (id: string, stops: [number, string, number][]) => { const lg = el('linearGradient', { id, x1: 0, y1: 0, x2: 0, y2: 1 }, gd); for (const [o, c, a] of stops) el('stop', { offset: o, style: `stop-color:${c};stop-opacity:${a}` }, lg); };
  grad('md-hz', [[0, 'var(--sky-horizon)', 0], [1, 'var(--sky-horizon)', .8]]);
  /* the water is the sky turned over: the horizon's light at the far edge, the higher sky nearer us, a shade darker than the sky itself */
  grad('md-water', [[0, 'color-mix(in oklab, var(--sky-horizon) 90%, var(--ridge-1))', 1], [.4, 'color-mix(in oklab, color-mix(in oklab, var(--sky-horizon) 45%, var(--sky-mid)) 90%, var(--ridge-2))', 1], [1, 'color-mix(in oklab, var(--sky-mid) 80%, var(--ridge-2))', 1]]);
  const ribbon = (pts: number[][], w0: number, w1: number, layerG: Element, fill: string, op: number) => { const sm: number[][] = []; for (let i = 0; i < pts.length - 1; i++) { const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
      for (let k = 0; k < 10; k++) { const t = k / 10, t2 = t * t, t3 = t2 * t, f = (a: number, b: number, c: number, d: number) => .5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3); sm.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]); } }
    sm.push(pts[pts.length - 1]); const A: number[][] = [], Bq: number[][] = [];
    sm.forEach((q, i) => { const n = sm[Math.min(sm.length - 1, i + 1)], m = sm[Math.max(0, i - 1)], an = Math.atan2(n[1] - m[1], n[0] - m[0]) + Math.PI / 2, w = (w0 + (w1 - w0) * (i / (sm.length - 1)) ** .8) / 2;
      A.push([q[0] + Math.cos(an) * w, q[1] + Math.sin(an) * w]); Bq.unshift([q[0] - Math.cos(an) * w, q[1] - Math.sin(an) * w]); });
    return el('path', { d: 'M' + A.concat(Bq).map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + 'Z', fill, opacity: op }, layerG); };
  const r = rng(77), WL = MD_WL;
  /* the far ridge, the lookout on its high point, and the trail climbing to it in switchbacks from the far shore */
  /* it keeps low behind the words (only a far shoreline there, so they stay on open sky), climbs to the lookout's peak in the
     gap and holds up behind the board */
  const far = layer(.1), fF = (x: number) => 694 - 44 * sstep(TX - 280, TX - 60, x) + 6 * Math.sin(x / 90 + .5) * sstep(TX - 340, TX - 60, x) + 4 * Math.sin(x / 33 + 1.1) - 40 * Math.exp(-(((x - TX) / 110) ** 2));
  el('path', { id: 'md-far', d: line(fF), fill: 'color-mix(in oklab, var(--ridge-1) 60%, var(--sky-horizon))' }, far);
  const TY = +(fF(TX) + 1.5).toFixed(1);
  towerFar(el('g', { id: 'md-tower', transform: `translate(${TX} ${TY}) scale(.15)` }, far), 'color-mix(in oklab, var(--ridge-2) 58%, var(--ridge-4))');
  /* haze at the ridge's foot, kept inside the ridge: a band of it across the open sky would sit right behind the words */
  const rc = el('clipPath', { id: 'md-ridge' }, gd); el('use', { href: '#md-far' }, rc);
  el('rect', { x: -40, y: 640, width: 1520, height: 70, 'clip-path': 'url(#md-ridge)', style: 'fill:url(#md-hz);opacity:.55' }, far);
  ribbon([[TX + 58, 704], [TX - 14, 682], [TX + 32, 660], [TX - 10, 640], [TX + 12, 622], [TX + 1, TY + 1]], 3.2, 1.6, far, 'color-mix(in oklab, var(--sky-horizon) 72%, var(--ridge-1))', .7);
  /* the far shore: low hills down to the water, the treeline in groves, opening where the trail goes up */
  const hills = layer(.28), fH = (x: number) => 698 + 5 * Math.sin(x / 120 + 1.2) + 4 * Math.sin(x / 44 + .3) - 6 * Math.exp(-(((x - TX) / 200) ** 2));
  el('path', { id: 'md-hill', d: line(fH), fill: 'color-mix(in oklab, var(--ridge-2) 66%, var(--sky-horizon))' }, hills);
  let pd = ''; for (let x = -20; x < 1470; x += 4 + r() * 7) { const grove = .5 + .5 * Math.sin(x / 150 + 2.1) * Math.sin(x / 67 + .6), gap = Math.exp(-(((x - TX - 40) / 70) ** 2));
    if (r() > grove * grove * 1.5 - gap * 1.4) continue; const h = 6 + r() * 8 + grove * 6; pd += pine(+x.toFixed(1), +(Math.min(fH(x), WL - 1) + 2).toFixed(1), +h.toFixed(1), +(h * .42).toFixed(1)); }
  el('path', { id: 'md-trees', d: pd, fill: 'color-mix(in oklab, var(--ridge-2) 80%, var(--ridge-3))' }, hills);
  /* the lake: the sky's light at the far edge deepening toward us. The far side lies in it upside down and foreshortened,
     cut into strips by rows of ripples that open out as the water comes nearer, and fading as it does */
  const lake = layer(.42); La.lake = lake;
  el('rect', { x: -40, y: WL, width: 1520, height: 260, style: 'fill:url(#md-water)' }, lake);
  const cp = el('clipPath', { id: 'md-below' }, gd); el('rect', { x: -40, y: WL, width: 1520, height: 260 }, cp);
  const rows: [number, number, number][] = []; for (let j = 1; ; j++) { const y = WL + 2.1 * j ** 1.4; if (y > WL + 240) break; rows.push([y, .4 + j * .085, j]); }
  grad('md-rfade', [[0, '#fff', 1], [.3, '#fff', .62], [1, '#fff', .12]]);
  const mk = el('mask', { id: 'md-rmask', maskUnits: 'userSpaceOnUse', x: -40, y: WL - 2, width: 1520, height: 270 }, gd);
  el('rect', { x: -40, y: WL, width: 1520, height: 260, style: 'fill:url(#md-rfade)' }, mk);
  for (const [y, t] of rows) { let x = -40 - r() * 90, d = ''; while (x < 1480) { const L = 70 + r() * 240, gp = 6 + r() * 36; d += `M${x.toFixed(1)} ${y.toFixed(1)}h${L.toFixed(1)}`; x += L + gp; }
    el('path', { d, stroke: '#000', 'stroke-width': t.toFixed(2), fill: 'none' }, mk); }
  const refl = el('g', { 'clip-path': 'url(#md-below)' }, lake), mir = el('g', { transform: `matrix(1 0 0 ${-MD_K} 0 ${(WL * (1 + MD_K)).toFixed(1)})`, opacity: .72 }, el('g', { mask: 'url(#md-rmask)' }, refl));
  for (const id of ['md-far', 'md-tower', 'md-hill', 'md-trees']) el('use', { href: '#' + id }, mir);
  /* the lit cab's lamp, broken up on the water: only after dark */
  const cabY = WL + (WL - (TY - 44)) * MD_K, lamp = el('g', { style: 'opacity:var(--night,0)' }, refl);
  for (let i = 0; i < 11; i++) el('rect', { class: 'shine', x: (TX - 5 + (r() - .5) * 6).toFixed(1), y: (cabY - 5 + i * 4.6).toFixed(1), width: Math.max(2.5, 11 - i * .8).toFixed(1), height: 1.5, fill: 'var(--lamp)', opacity: (.95 - i * .075).toFixed(2), style: `animation-delay:${(-r() * 9).toFixed(2)}s` }, lamp);
  /* light caught along the ripple rows: short and close far off, longer and sparser nearer; a few darker streaks of wind */
  let lit = '', dim = ''; rows.forEach(([y, t, j]) => { const n = Math.max(3, 30 - j * 1.1);
    for (let i = 0; i < n; i++) { if (r() < .4) continue; const L = 3 + j * 1.4 + r() * (4 + j * 2.6), x = -30 + r() * 1500, h = (.7 + j * .045).toFixed(2), yy = (y - t / 2 - .6).toFixed(1);
      if (r() < .78) lit += `M${x.toFixed(1)} ${yy}h${L.toFixed(1)}v${h}h${(-L).toFixed(1)}Z`; else dim += `M${x.toFixed(1)} ${yy}h${(L * 1.6).toFixed(1)}v${h}h${(-L * 1.6).toFixed(1)}Z`; } });
  el('path', { d: dim, fill: 'color-mix(in oklab, var(--sky-mid) 55%, var(--ridge-2))', opacity: .2 }, lake);
  /* at night the water holds far less light: the catches dim with the dark */
  el('path', { d: lit, fill: 'color-mix(in oklab, var(--sky-horizon) 55%, #fff)', style: 'opacity:calc(.3 - .21 * var(--night, 0))' }, lake);
  const glints = el('g', { style: 'opacity:calc(1 - .7 * var(--night, 0))' }, lake);
  for (let i = 0; i < 14; i++) { const [y, , j] = rows[Math.floor(r() ** 1.3 * rows.length * .8)], L = 4 + j * 2 + r() * 10;
    el('rect', { class: 'shine', x: (-20 + r() * 1480).toFixed(1), y: (y - 1.4).toFixed(1), width: L.toFixed(1), height: 1.1, fill: 'color-mix(in oklab, var(--sky-horizon) 45%, #fff)', opacity: (.25 + r() * .25).toFixed(2), style: `animation-delay:${(-r() * 9).toFixed(2)}s` }, glints); }
  /* the bright edge where the far shore meets the water, broken as real ones are */
  { let x = -40, d = ''; while (x < 1480) { const L = 30 + r() * 180; d += `M${x.toFixed(1)} ${(WL - .4).toFixed(1)}h${L.toFixed(1)}`; x += L + 3 + r() * 22; }
    el('path', { d, stroke: 'color-mix(in oklab, var(--sky-horizon) 60%, #fff)', 'stroke-width': 1.3, fill: 'none', style: 'opacity:calc(.7 - .42 * var(--night, 0))' }, lake); }
  /* morning mist lying on the water along the far shore, as much as the hour's fog allows */
  { const mg = el('radialGradient', { id: 'md-mist' }, gd); el('stop', { offset: 0, style: 'stop-color:color-mix(in oklab, var(--sky-horizon) 55%, #fff);stop-opacity:.85' }, mg); el('stop', { offset: 1, style: 'stop-color:var(--sky-horizon);stop-opacity:0' }, mg);
    const mist = el('g', { class: 'md-mist', style: 'opacity:clamp(0, calc((var(--fog, 0) - .2) * 2.8), .9)' }, lake);
    for (const [x, rx, ry, dy] of [[120, 260, 13, 2], [470, 330, 16, 6], [880, 300, 12, 0], [1250, 340, 15, 4], [1500, 220, 11, 1]]) el('ellipse', { cx: x, cy: WL + dy, rx, ry, fill: 'url(#md-mist)' }, mist); }
  /* a canoe out on the water, one paddler, crossing slowly from left to right; a wake fans out behind it, and after dark it
     carries a small lantern at the bow. It's moved along by canoeGo() below */
  { const BX = 560, BY = WL + 36, ink = 'color-mix(in oklab, var(--ridge-4) 70%, var(--ridge-3))', boat = el('g', { transform: `translate(${BX} ${BY})` }, lake);
    La.boat = boat; if (La.boatY == null) La.boatY = BY; if (La.boatX === undefined) La.boatX = null;
    if (La.boatX !== null) boat.setAttribute('transform', `translate(${La.boatX.toFixed(2)} ${La.boatY.toFixed(1)})`);
    const hull = 'M-27 -4.2C-25.6 -1.4 -22.4 1.9 -15 2.5H15C22.4 1.9 25.6 -1.4 27 -4.2C24.6 -2.7 21 -1.6 15 -1.5H-15C-21 -1.6 -24.6 -2.7 -27 -4.2Z';
    const rider = 'M-9.6 -1.6C-9.9 -5.2 -8.9 -8.8 -6.6 -10.3C-5 -10.9 -3.6 -9.9 -3.3 -8.1L-2.6 -1.6Z' + 'M-5.4 -14.6a2.5 2.5 0 1 0 .01 0Z' + 'M-4.6 -9.2L-1.2 -12.9L-.4 -12.1L-3.6 -8.2Z';
    const paddle = 'M-1.4 -12.4L-.4 -12.2L-9.6 3.4L-10.6 3.2Z' + 'M-11.9 2.4c-1.2 .6-1.5 2.3-.4 3.1c1.1 .8 2.6 .3 3-1.1Z';
    const wk = el('linearGradient', { id: 'md-wake', gradientUnits: 'userSpaceOnUse', x1: -20, y1: 0, x2: -86, y2: 0 }, gd);
    el('stop', { offset: 0, style: 'stop-color:color-mix(in oklab, var(--sky-horizon) 55%, #fff);stop-opacity:.6' }, wk); el('stop', { offset: 1, style: 'stop-color:var(--sky-horizon);stop-opacity:0' }, wk);
    el('path', { class: 'md-wake', d: 'M-21 2.3L-86 -2.2M-21 2.9L-86 7.6M-12 2.7L-44 2.9', stroke: 'url(#md-wake)', 'stroke-width': .9, fill: 'none' }, boat);
    const bob = el('g', { class: 'md-bob' }, boat);
    el('path', { d: hull + rider, fill: ink, transform: 'matrix(1 0 0 -.55 0 3.6)', opacity: .26 }, bob);
    el('path', { d: hull + rider, fill: ink }, bob);
    el('path', { class: 'md-paddle', d: paddle, fill: ink }, bob);
    el('path', { d: 'M-15 -1.5H15', stroke: 'color-mix(in oklab, var(--sky-horizon) 40%, var(--ridge-3))', 'stroke-width': .7, opacity: .7 }, bob);
    el('path', { class: 'md-wake', d: 'M27.6 -2.2q2.6 1.8 6.4 1.6', stroke: 'color-mix(in oklab, var(--sky-horizon) 55%, #fff)', 'stroke-width': .8, fill: 'none', opacity: .45 }, bob);
    const lan = el('g', { style: 'opacity:var(--night,0)' }, bob);
    el('circle', { cx: 23.2, cy: -6.4, r: 7, fill: 'var(--lamp)', opacity: .22 }, lan); el('circle', { cx: 23.2, cy: -6.4, r: 1.5, fill: 'var(--lamp)' }, lan);
    el('path', { d: 'M23.2 -4.6V-3', stroke: ink, 'stroke-width': .6 }, lan);
    for (let i = 0; i < 5; i++) el('rect', { class: 'shine', x: (21.4 + (r() - .5) * 2).toFixed(1), y: (4.6 + i * 2.4).toFixed(1), width: (4 - i * .6).toFixed(1), height: .9, fill: 'var(--lamp)', opacity: (.8 - i * .14).toFixed(2), style: `animation-delay:${(-r() * 9).toFixed(2)}s` }, lan); }
  /* the near bank the board stands on: grass, a few reeds at the water's edge, and the trail leaving along the shore */
  const near = layer(.85), fN = La.ground;
  el('path', { d: line(fN), fill: 'color-mix(in oklab, var(--ridge-4) 76%, var(--ridge-5))' }, near);
  let rim = `M-40 ${fN(-40).toFixed(1)}`; for (let x = -40; x <= 1480; x += 6) rim += `L${x} ${fN(x).toFixed(1)}`;
  el('path', { d: rim, fill: 'none', stroke: 'color-mix(in oklab, var(--sky-horizon) 40%, var(--ridge-3))', 'stroke-width': 1.6, opacity: .7 }, near);
  ribbon([[TX + 236, 960], [TX + 188, 894], [TX + 110, 866], [TX + 10, 858], [TX - 70, 860]], 46, 6, near, 'color-mix(in oklab, var(--sky-horizon) 40%, var(--ridge-3))', .72);
  let tf = ''; for (let x = -20; x < 1470; x += 2 + r() * 3.4) { const y = fN(x) + 2.5, h = 3.5 + r() * 9 * (.55 + .45 * Math.sin(x / 41 + 1) ** 2), w = .6 + r() * .7, ln = (r() - .5) * 6;
    tf += `M${(x - w).toFixed(1)} ${y.toFixed(1)}Q${(x + ln * .35).toFixed(1)} ${(y - h * .6).toFixed(1)} ${(x + ln).toFixed(1)} ${(y - h).toFixed(1)}Q${(x + ln * .25 + w * .4).toFixed(1)} ${(y - h * .5).toFixed(1)} ${(x + w).toFixed(1)} ${y.toFixed(1)}Z`; }
  let reeds = ''; for (const [cx, n] of [[574, 7], [430, 4]]) for (let i = 0; i < n; i++) { const x = cx + (r() - .5) * 34, y = fN(x) + 3, h = 20 + r() * 22, lean = (r() - .5) * 7;
    reeds += `M${(x - .9).toFixed(1)} ${y.toFixed(1)}Q${(x + lean * .4).toFixed(1)} ${(y - h * .5).toFixed(1)} ${(x + lean).toFixed(1)} ${(y - h).toFixed(1)}L${(x + .9).toFixed(1)} ${y.toFixed(1)}Z`;
    if (r() < .6) reeds += `M${(x + lean * .8 - 1.6).toFixed(1)} ${(y - h * .8).toFixed(1)}h3.2v${(-h * .16).toFixed(1)}h-3.2Z`; }
  el('path', { d: tf + reeds, fill: 'color-mix(in oklab, var(--ridge-4) 76%, var(--ridge-5))' }, near);
  /* the spruces at the screen's edges, in front of the bank: a paler pair behind, the two near ones in front. They stand
     where the screen's edges fall, so they are drawn by meadowEdges() once those are known */
  edgeBack = el('path', { fill: 'color-mix(in oklab, color-mix(in oklab, var(--ridge-4) 52%, var(--ridge-5)) 84%, var(--sky-horizon))' }, layer(.9)) as SVGPathElement;
  edgeNear = el('path', { fill: 'color-mix(in oklab, var(--ridge-5) 80%, var(--ground))' }, layer(.95)) as SVGPathElement; edgeKey = '';
}

/* ── the edge trees. Each side has three: a tall near spruce, darkest, partly cut off by the screen's edge; a smaller one a
   step behind it, paler in the haze; and a sapling at their feet. They are anchored to the screen's edges, not to the
   scene's, so a tall window that crops the scene's sides still has them, and on the left they keep clear of the words.
   Both layers are at the near bank's depth, so they hold still under the pointer and their feet stay on the ground.
   Only redrawn when the edges or the words' column actually move. Phones get none: the words run the full width there ── */
let edgeNear: SVGPathElement | null = null, edgeBack: SVGPathElement | null = null, edgeKey = '';
const clampN = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
export function meadowEdges() { const La = LANDS.about; if (!La || !edgeNear || !edgeBack || !edgeNear.isConnected) return;
  if (innerWidth <= 900) { if (edgeKey !== 'off') { edgeKey = 'off'; edgeNear.removeAttribute('d'); edgeBack.removeAttribute('d'); } return; }
  const m = La.land.ctm({ rest: true }), notes = document.querySelector('#page-about .ab-notes'); if (!m || !notes) return;
  const nb = notes.getBoundingClientRect(); if (!nb.width) return;   /* the page isn't showing: nothing to measure against yet */
  const inv = m.inverse(), sx = (px: number) => new DOMPoint(px, 0).matrixTransform(inv).x;
  const x0 = Math.max(-60, sx(0)), x1 = Math.min(1500, sx(innerWidth)), tl = sx(nb.left), key = [x0, x1, tl].map(v => v.toFixed(0)).join(':');
  if (key === edgeKey) return; edgeKey = key;
  const g = (x: number) => La.ground(x) + 4, r = rng(1931), roomL = clampN(tl - x0 - 20, 56, 170), roomR = 170, k = Math.min(1, roomL / 150);
  /* left: the near tree's widest bough stays short of the words too, so a narrow margin gets a slimmer spruce, not a bare one */
  const nx = x0 + roomL * .1, nw = Math.min(214 * Math.max(.7, k), 2 * (tl - 12 - nx) / 1.12);
  const bx = x0 + roomL * .58, bw = Math.max(40, Math.min(124 * k, (tl - 26 - bx) / .56));
  const sxL = Math.min(x0 + roomL * .9, tl - 30), sw = Math.min(36, (tl - 24 - sxL) / .56);
  let back = spruce(bx, g(bx), 330 * (.8 + .2 * k), bw, r) + spruce(sxL, g(sxL), 84, sw, r), near = spruce(nx, g(nx), 560, nw, r);
  /* right: behind the sign, which stands in front of the whole scene */
  const rx = x1 - roomR * .08, rb = x1 - roomR * .7, rs = x1 - roomR * 1.02;
  back += spruce(rb, g(rb), 350, 132, r) + spruce(rs, g(rs), 108, 44, r); near += spruce(rx, g(rx), 580, 222, r);
  edgeBack.setAttribute('d', back); edgeNear.setAttribute('d', near); }

/* the canoe paddles across, about a boat's length every few seconds. Once it's gone off the right of the screen it rests for
   twenty seconds, then comes in again from the left, on a slightly different line each time. Only while the About page shows,
   only with the tab in view, and not at all for anyone who has asked for less motion: then it stays at anchor */
let cRaf = 0, cLast = 0, cAway = 0, cSpan: [number, number] | null = null, cSpanT = 0;
/* where the screen's edges fall on the water, in the land's frame. Looked up twice a second: measuring makes the browser lay
   the page out, too costly to do every frame */
function canoeTick(now: number) { cRaf = 0; const La = LANDS.about; if (!La || !La.boat || S.PAGE !== 'about' || document.hidden) { cLast = 0; return; }
  if (!cSpan || now - cSpanT > 500) { const m = La.land.ctm(); if (!m) { cLast = 0; return; } const inv = m.inverse(); cSpan = [new DOMPoint(0, 0).matrixTransform(inv).x, new DOMPoint(innerWidth, 0).matrixTransform(inv).x]; cSpanT = now; }
  const dt = cLast ? Math.min(.1, (now - cLast) / 1000) : 0, [x0, x1] = cSpan; cLast = now;
  if (La.boatX === null) La.boatX = x0 + (x1 - x0) * .3;
  if (cAway > 0) { cAway -= dt; if (cAway <= 0) { La.boatX = x0 - 40; La.boatY = MD_WL + 30 + Math.random() * 14; } }
  else { La.boatX += 17 * dt; if (La.boatX > x1 + 40) cAway = 20; }
  La.boat.setAttribute('transform', `translate(${La.boatX.toFixed(2)} ${La.boatY.toFixed(1)})`); cRaf = requestAnimationFrame(canoeTick); }
export function canoeGo() { if (!cRaf && !reduce) { cLast = 0; cRaf = requestAnimationFrame(canoeTick); } }
export function initCanoe() {
  addEventListener('resize', () => { cSpan = null; });
  on('page', (e: any) => { if (e.to === 'about') canoeGo(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && S.PAGE === 'about') canoeGo(); });
  if (S.PAGE === 'about') setTimeout(canoeGo, 300); }

/* rings on the water where it's clicked, as on the old lake */
export function initMeadowRings() { const pgA = document.getElementById('page-about'); if (!pgA) return; const OPEN_AB = 'a,button,input,[tabindex],[role=button],p,h1,h2,dt,dd,li,figure,img,.kiosk,.ab-words,.pw-head,.cc,nav';
  pgA.addEventListener('pointerdown', e => { if (reduce || e.button !== 0 || S.PAGE !== 'about' || !(e.target instanceof Element) || e.target.closest(OPEN_AB)) return;
    const La = LANDS.about, m = La.land.ctm(); if (!m) return; const q = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    if (q.y < MD_WL + 3 || q.y > La.ground(q.x) - 3) return;
    const k = Math.max(.6, (q.y - MD_WL) / 70), v = el('svg', { class: 'ab-rings', viewBox: '-100 -100 200 200', style: `left:${e.clientX}px;top:${e.clientY}px` }, document.body);
    let left = 3; const done = () => { if (--left === 0) v.remove(); };
    for (let i = 0; i < 3; i++) { const g2 = el('g', {}, v), r0 = (12 + i * 10) * Math.min(1.6, k);
      el('ellipse', { rx: r0 * 1.7, ry: r0 * .36, stroke: 'color-mix(in srgb, var(--sky-horizon) 55%, #fff)', 'stroke-width': 1.2, fill: 'none' }, g2);
      g2.animate([{ transform: 'scale(.3)', opacity: 0 }, { opacity: .6, offset: .14 }, { transform: 'scale(1.9)', opacity: 0 }], { duration: 1900 + i * 140, delay: i * 160, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'both' }).onfinish = done; } }); }

/* the board keeps the hour too: which side the sun is on, and how much of its sheen it lays across the glass */
export function meadowLight() { const k = document.querySelector('#page-about .kiosk') as HTMLElement | null; if (!k) return; const { c, lift, a } = orbPark(S.hour), day = S.hour >= 6 && S.hour <= 19.5;
  const side = lift > .5 ? 'top' : c < .5 ? 'left' : 'right'; if (k.dataset.sun !== side) k.dataset.sun = side;
  k.style.setProperty('--k-sheen', (day ? (1 - a) * (1 - lift) : 0).toFixed(3)); }
