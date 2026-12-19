/* Stars, and the past year of commits drawn as a bowed grid of them: GitHub's seven weekday rows, one column per week, laid
   along a shallow arch so it reads as a chart and still sits in the sky like the ecliptic. The data is baked into the page
   by the build (#contrib-data). */
import { S, INK, reduce, root, $, hero } from '../state';
import { mix, lumH } from '../color';
import { rng } from '../scene/util';
import { fitOrb } from './orb';
import { placeFar } from '../scene/ridges';

type Day = { date: Date; n: number };
const data = JSON.parse(($('contrib-data') as HTMLScriptElement).textContent || '{"total":0,"days":[]}') as { total: number; days: [string, number][] };
/* local noon, so getDate() === 1 finds the first of each month in the visitor's zone */
export const days: Day[] = data.days.map(([d, n]) => ({ date: new Date(d + 'T12:00:00'), n }));
export const TOTAL = data.total || days.reduce((a, d) => a + d.n, 0);
const WEEKS = Math.ceil(days.length / 7), MON = new Intl.DateTimeFormat('en-CA', { month: 'short' });

const bandStart = $('band-start')!, bandToday = $('band-today')!, sc = $('stars') as HTMLCanvasElement, ctx = sc.getContext('2d')!, tip = $('star-tip')!, cap = $('band-caption')!;
bandStart.innerHTML = `<svg class="gh" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0c4.42 0 8 3.58 8 8a8.01 8.01 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27s-1.36.09-2 .27c-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8"/></svg><b>${TOTAL.toLocaleString('en-CA')}</b><span>commits</span>`;
bandStart.setAttribute('aria-label', `${TOTAL.toLocaleString('en-CA')} commits this year, on GitHub`);

const r0 = rng(2026);
const bg = Array.from({ length: 220 }, () => ({ x: r0(), y: Math.pow(r0(), 1.6) * .6, r: .4 + r0() * .9, a: .15 + r0() * .5 }));
type Star = { x: number; y: number; cx: number; cy: number; nx: number; ny: number; w: number; day: Day };
let band: Star[] = [], mouse = { x: -999, y: -999 };
let GRID: any = null, gridLift = 0, ORB_AVOID: number[][] = [];
let reveal = reduce ? 1 : 0;
export const getBand = () => band;
export const setReveal = (v: number) => { reveal = v; };

function arcPts(P0: number[], P1: number[], P2: number[], n: number) { const Sn = 400, q: number[][] = []; let acc = 0, pv: number[] | null = null;
  for (let i = 0; i <= Sn; i++) { const t = i / Sn, x = (1 - t) ** 2 * P0[0] + 2 * (1 - t) * t * P1[0] + t * t * P2[0], y = (1 - t) ** 2 * P0[1] + 2 * (1 - t) * t * P1[1] + t * t * P2[1]; if (pv) acc += Math.hypot(x - pv[0], y - pv[1]); q.push([x, y, acc]); pv = [x, y]; }
  const out: { x: number; y: number; tx: number; ty: number; nx: number; ny: number }[] = []; let j = 0;
  for (let k = 0; k < n; k++) { const L = acc * k / (n - 1); while (j < Sn - 1 && q[j + 1][2] < L) j++; const a = q[j], b = q[j + 1], f = b[2] > a[2] ? (L - a[2]) / (b[2] - a[2]) : 0, tx = b[0] - a[0], ty = b[1] - a[1], l = Math.hypot(tx, ty) || 1;
    out.push({ x: a[0] + tx * f, y: a[1] + ty * f, tx: tx / l, ty: ty / l, nx: -ty / l, ny: tx / l }); }
  return { pts: out, len: acc }; }

export function sizeStars() { const k = Math.min(devicePixelRatio, 2); S.SW = sc.clientWidth; S.SH = sc.clientHeight; sc.width = S.SW * k; sc.height = S.SH * k; ctx.setTransform(k, 0, 0, k, 0, 0);
  const SW = S.SW, SH = S.SH, wide = SW > 1100, phone = SW < 700, xL = wide ? SW * .515 : SW * .06, xR = wide ? SW * .965 : SW * .94,
    top = (phone ? 66 : 74) + (innerWidth <= 900 ? 40 : 0), pad = phone ? 9 : 12, maxY = SH * .42;   /* clear of the header above; above the peaks below */
  let row = Math.min(12, (xR - xL) / (WEEKS - 1) * .84); row = Math.min(row, (maxY - top - pad - 12) / 6);
  /* a phone on its side leaves no sky under the header: the year stays off rather than squeezed into a smear */
  if (row < 4) { GRID = { off: true }; band = []; S.ORB_PATH = null; placeFar(); bandStart.style.visibility = bandToday.style.visibility = 'hidden'; return; }
  bandStart.style.visibility = bandToday.style.visibility = '';
  const apex = Math.max(SH * (wide ? .16 : .185), top + pad + 3 * row), sag = Math.max(12, Math.min(SH * (wide ? .065 : .0825), maxY - apex - 3 * row));   /* how far the ends drop below the apex */
  const P0 = [xL, apex + sag], P1 = [(xL + xR) / 2, apex - sag], P2 = [xR, apex + sag];
  const F = arcPts(P0, P1, P2, WEEKS); row = Math.min(row, F.len / (WEEKS - 1) * .84); GRID = { F, row, nar: row < 9 };
  band = days.map((day, i) => { const w = Math.floor(i / 7), f = F.pts[w], off = (i % 7 - 3) * row; return { x: f.x + f.nx * off, y: f.y + f.ny * off, cx: f.x, cy: f.y, nx: f.nx, ny: f.ny, w, day }; });
  /* the total leads into the grid from the left beside the intro; across the full width it sits under the grid's start,
     inside the arch, so the sun and moon are told to keep clear of it too */
  const s0 = F.pts[0], last = band[band.length - 1]; bandStart.dataset.pos = wide ? 'left' : 'below'; ORB_AVOID = [];
  if (!wide) { const ax = s0.x + s0.nx * 3 * row - 4, ay = s0.y + s0.ny * 3 * row + 8, bw = bandStart.offsetWidth || 120, bh = bandStart.offsetHeight || 26;
    for (let x = 0; x <= bw; x += 10) ORB_AVOID.push([ax + x, ay], [ax + x, ay + bh]); }
  fitOrb(band, ORB_AVOID); placeFar(); bandStart.style.left = (wide ? s0.x : s0.x + s0.nx * 3 * row) + 'px'; bandStart.style.top = (wide ? s0.y : s0.y + s0.ny * 3 * row) + 'px';
  bandToday.style.left = last.x + 'px'; bandToday.style.top = last.y + 'px'; }

export function drawStars() { const SW = S.SW, SH = S.SH; if (!SW || !GRID) return; ctx.clearRect(0, 0, SW, SH); const P = S.P, A = Math.min(1, P.stars), D = 1 - A, col = '#eef4ff', N = band.length, R = reveal * N, { F, row, nar, off } = GRID, GF = S.gridFade == null ? 1 : S.gridFade;
  /* night: glowing stars. day: the same year, charted in the sky's own ink, so the record never disappears.
     by day the grid is drawn in the land's own dark, the colour of the treeline, so it sits in the scene instead of on it */
  const dayInk = S.SKYINK === INK ? S.SKYINK : mix(P.ground, P['sky-mid'], .1), ink = D > .01 ? mix(col, dayInk, D) : col;
  if (A > .01) { ctx.fillStyle = col; for (const s of bg) { ctx.globalAlpha = s.a * A * (s.y < .45 ? 1 : Math.max(0, 1 - (s.y - .45) * 5)); ctx.beginPath(); ctx.arc(s.x * SW, s.y * SH, s.r, 0, 7); ctx.fill(); }
    /* a faint milky way behind the grid */
    if (!off && GF > .005) { ctx.save(); ctx.globalAlpha = .06 * A * GF; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.filter = `blur(${nar ? 10 : 16}px)`; ctx.lineWidth = row * 7; ctx.beginPath();
    F.pts.forEach((p: any, w: number) => { if (w * 7 <= R) (w ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); }); ctx.stroke(); ctx.restore(); } }
  if (off || GF < .005) { ctx.globalAlpha = 1; return; }
  /* every day in its row: a pinprick for a quiet day, a star sized by its commits otherwise; the brightest few glow at night */
  ctx.fillStyle = ink; const r0 = Math.max(.65, row * .075), rk = Math.max(.32, row * .042), dot0 = Math.max(.55, row * .07);
  for (let i = 0; i < N && i <= R; i++) { const p = band[i], n = p.day.n, nd = Math.hypot(p.x - mouse.x, p.y - mouse.y), edge = reveal < 1 ? Math.max(0, 1 - (R - i) / 18) : 0,
      boost = (nd < 120 ? (1 - nd / 120) * .35 : 0) + edge * .8 + gridLift * .22;
    if (!n) { ctx.globalAlpha = GF * Math.min(1, .18 * A + .2 * D + boost * .3); ctx.beginPath(); ctx.arc(p.x, p.y, dot0, 0, 7); ctx.fill(); continue; }
    const q = Math.min(1, n / 13), r = r0 + Math.sqrt(n) * rk + edge * .8; ctx.globalAlpha = GF * Math.min(1, .4 + .58 * q + boost); ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 7); ctx.fill();
    if (A > .01 && q > .8) { ctx.globalAlpha *= .1 * A * q; ctx.beginPath(); ctx.arc(p.x, p.y, r * 2.8, 0, 7); ctx.fill(); } }
  /* month names on the outer edge, set along the curve like the ecliptic on a star chart */
  ctx.save(); ctx.font = `500 ${nar ? 9 : 10.5}px ${getComputedStyle(root).getPropertyValue('--font-sign')}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = ink;
  for (let w = 1; w < WEEKS - 2; w++) { if (w * 7 > R) break; const first = days.slice(w * 7, w * 7 + 7).find(d => d.date.getDate() === 1); if (!first) continue;
    const f = F.pts[w], o = 3 * row + (nar ? 9 : 12); ctx.globalAlpha = .62 * GF; ctx.setTransform(sc.width / SW, 0, 0, sc.height / SH, 0, 0); ctx.translate(f.x - f.nx * o, f.y - f.ny * o); ctx.rotate(Math.atan2(f.ty, f.tx)); ctx.fillText(MON.format(first.date), 0, 0); }
  ctx.restore();
  /* today: a small ring at the end of the year */
  if (reveal >= 1 && N) { const t = band[N - 1]; ctx.globalAlpha = (.65 + .35 * A) * GF; ctx.strokeStyle = D > .01 ? mix('#ffcb52', ink, Math.min(1, D * .8)) : '#ffcb52'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(t.x, t.y, nar ? 5 : 6.5, 0, 7); ctx.stroke(); }
  ctx.globalAlpha = 1; }

/* the commit arc fades out away from home */
let gridAnim = 0;
export function fadeGrid(to: number) { cancelAnimationFrame(gridAnim); const from = S.gridFade, st = performance.now(), dur = reduce ? 1 : 500;
  const step = (now: number) => { const t = Math.min(1, (now - st) / dur); S.gridFade = from + (to - from) * t * t * (3 - 2 * t); drawStars(); if (t < 1) gridAnim = requestAnimationFrame(step); };
  gridAnim = requestAnimationFrame(step); }
export function hideTips() { tip.classList.remove('on'); cap.classList.remove('on'); }

const fmtD = new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' });
/* the hero's box is kept, not measured on every move: a measurement mid-slide would force a layout */
const heroAt = () => S.heroBox || (S.heroBox = hero().getBoundingClientRect());

export function initStars() {
  if (document.fonts) document.fonts.ready.then(() => drawStars());
  bandStart.addEventListener('pointerenter', () => { gridLift = 1; drawStars(); }); bandStart.addEventListener('pointerleave', () => { gridLift = 0; drawStars(); });
  bandStart.addEventListener('focus', () => { gridLift = 1; drawStars(); }); bandStart.addEventListener('blur', () => { gridLift = 0; drawStars(); });
  addEventListener('scroll', () => { S.heroBox = null; }, { passive: true, capture: true }); addEventListener('resize', () => { S.heroBox = null; });
  const h = hero(), light = $('cursor-light')!;
  h.addEventListener('pointermove', e => { const b = heroAt(); mouse = { x: e.clientX - b.left, y: e.clientY - b.top };
    light.style.transform = `translate(${mouse.x}px,${mouse.y}px)`;
    const vis = (S.PAGE || 'home') === 'home'; let best: Star | null = null, bd = 12; if (vis) for (const p of band) { const d = Math.hypot(p.x - mouse.x, p.y - mouse.y); if (d < bd) { bd = d; best = p; } }
    if (best) { tip.textContent = `${fmtD.format(best.day.date)}: ${best.day.n ? best.day.n + (best.day.n === 1 ? ' commit' : ' commits') : 'no commits'}`; tip.style.left = best.x + 'px'; tip.style.top = best.y + 'px'; tip.classList.add('on'); } else tip.classList.remove('on');
    const near = vis && band.some(p => Math.hypot(p.x - mouse.x, p.y - mouse.y) < 40); cap.style.left = (S.SW < 700 ? 20 : S.SW * .62) + 'px'; cap.style.top = (S.SW < 700 ? S.SH * .42 : S.SH * .38) + 'px'; cap.classList.toggle('on', near);
    if (!reduce && vis) drawStars(); });
  h.addEventListener('pointerleave', () => { mouse = { x: -999, y: -999 }; tip.classList.remove('on'); cap.classList.remove('on'); drawStars(); });
  /* a shooting star now and then, deep in the night */
  const shoot = () => { if (reduce || S.P.stars < .6 || document.hidden || S.PAGE !== 'home') return; const r = rng(Date.now() & 0xffff), x0 = S.SW * (.45 + r() * .4), y0 = S.SH * (.05 + r() * .15), len = 160 + r() * 120, st = performance.now();
    const step = (now: number) => { const t = (now - st) / 750; drawStars(); if (t < 1) { const e = 1 - (1 - t) ** 3, x = x0 - e * len, y = y0 + e * len * .45, g = ctx.createLinearGradient(x, y, x + 70, y - 32);
      g.addColorStop(0, '#eef4ff'); g.addColorStop(1, 'transparent'); ctx.strokeStyle = g; ctx.globalAlpha = 1 - t; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 70, y - 32); ctx.stroke(); ctx.globalAlpha = 1; requestAnimationFrame(step); } else drawStars(); };
    requestAnimationFrame(step); };
  (function sched() { setTimeout(() => { shoot(); sched(); }, 45000 + Math.random() * 45000); })();
}
/* the year's stars come out one by one once the landing has settled */
export function revealStars(done: () => void) { const st = performance.now(), step = (now: number) => { reveal = Math.min(1, (now - st) / 1500); drawStars(); if (reveal < 1) requestAnimationFrame(step); else done(); }; requestAnimationFrame(step); }
export { lumH };
