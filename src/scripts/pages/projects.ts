/* ── the Projects page: all seven listed down the left, staying put, while the right side scrolls freely down through them.
   Each big project hangs on its own line; the smaller ones are notes, hung three to a line ── */
import { S, reduce, $ } from '../state';
import { on } from '../bus';
import { LANDS } from '../scene/lands';
import { wireDrawers } from '../ui/drawers';
import { openStory, storyOpen } from '../ui/story';

let pp: HTMLElement, ppAll: HTMLElement[], ppStops: HTMLElement[], _ppCur = 'squawk', XA = 0, XB = 0, ppPin: string | null = null, ppPinAt = 0, ppRaf = 0;
export const ppCur = () => _ppCur;
const ppWide = () => innerWidth > 900;

/* the lines: each tied to the right-hand tree and running in from behind the list; every print or note hangs where its line
   crosses it */
export function ppLayout() { const Lf = LANDS.projects, wide = ppWide(); pp.classList.toggle('strung', wide);
  const ix = pp.querySelector<HTMLElement>('.ppx-index')!;
  if (!wide) { for (const k of ['--pp-w', '--pp-l']) pp.style.removeProperty(k); ppAll.forEach(p => p.style.removeProperty('--drop')); ix.style.paddingLeft = ''; return; }
  const gm = Lf && Lf.land.ctm({ rest: true }), pb = pp.getBoundingClientRect(); if (!gm) return;
  /* the list starts past the trees on the left, wherever the window puts them: their trunks and branch stubs end near x 138
     in the forest's own units. Narrow-tall windows push the trees inward, and the list was sitting on their branches */
  { const tm = Lf.land.ctm() || gm; ix.style.paddingLeft = '0px'; const clear = new DOMPoint(138, 300).matrixTransform(tm).x + 16;
    ix.style.paddingLeft = Math.max(0, clear - ix.getBoundingClientRect().left).toFixed(0) + 'px'; }
  const sx = (x: number) => new DOMPoint(x, 300).matrixTransform(gm).x - pb.left; XA = Math.max(-20, sx(Lf.ropeAt![0])); XB = Math.min(pb.width + 20, sx(Lf.ropeAt![1]));
  const room = XB - XA - 44, w = Math.min(1400, room), l = Math.max(0, XA + 20 + (room - w) / 2);
  pp.style.setProperty('--pp-w', w + 'px'); pp.style.setProperty('--pp-l', l.toFixed(0) + 'px');
  stringLines(); }

function hangOne(svg: SVGSVGElement, xa: number, xb: number, y0: number, items: NodeListOf<HTMLElement>, knots: number[]) { const sb = svg.getBoundingClientRect(), sag = Math.min(26, (xb - xa) * .024), yAt = (x: number) => { const t = (x - (xa + xb) / 2) / ((xb - xa) / 2); return y0 + sag * (1 - t * t); };
  svg.querySelector('path')!.setAttribute('d', `M${xa.toFixed(1)} ${y0.toFixed(1)}Q${((xa + xb) / 2).toFixed(1)} ${(y0 + 2 * sag).toFixed(1)} ${xb.toFixed(1)} ${y0.toFixed(1)}`);
  svg.querySelector('.knots')!.setAttribute('d', knots.map(x => { const s = x === xb ? 1 : -1; return `M${(x + s * 2).toFixed(1)} ${(y0 - 5).toFixed(1)}l${s * 14} 4M${(x + s * 2).toFixed(1)} ${(y0 + 1).toFixed(1)}l${s * 14} 4`; }).join(''));
  for (const p of items) { const r = p.getBoundingClientRect(); p.style.setProperty('--drop', (yAt(r.left + r.width / 2 - sb.left) - y0).toFixed(1) + 'px'); } }

export function stringLines() { if (!ppWide() || S.PAGE !== 'projects') return; const pb = pp.getBoundingClientRect();
  for (const hang of pp.querySelectorAll<HTMLElement>('[data-hang]')) { const svg = hang.closest('.ppd-row, .ppd-sec')!.querySelector<SVGSVGElement>(':scope > .pp-line')!, sb = svg.getBoundingClientRect(), hb = hang.getBoundingClientRect();
    hangOne(svg, hb.left - sb.left - 70, XB - (sb.left - pb.left), hb.top - sb.top + 4, hang.querySelectorAll<HTMLElement>('.pp-print, .pnote'), [XB - (sb.left - pb.left)]); } }

export function hangPrints() { if (S.PAGE === 'projects') ppLayout(); }

/* where you are: the list marks the project you're on, and that project's film is the one that runs */
export function markStop() { pp.querySelectorAll<HTMLElement>('.ppx-index a').forEach(a => { const on = a.dataset.stop === _ppCur; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); }); }

export function ppFilms() { const cur = S.PAGE === 'projects' ? pp.querySelector(`section[data-stop="${_ppCur}"] .pp-print`) : null;
  for (const p of pp.querySelectorAll('.pp-print')) { const v = p.querySelector('video'); if (!v) continue;
    if (p === cur && !reduce && !storyOpen()) { if (v.preload !== 'auto') v.preload = 'auto'; v.play().catch(() => {}); } else v.pause(); } }

export function whereAmI() { let at = 'squawk'; const pb = pp.getBoundingClientRect();
  for (const s of ppStops) if (s.getBoundingClientRect().top - pb.top <= pb.height * .44) at = s.dataset.stop!;
  if (ppPin && Math.abs(pp.scrollTop - ppPinAt) < 90) at = ppPin;
  if (at !== _ppCur) { _ppCur = at; markStop(); ppFilms(); } }

/* the list: takes you to any of them; a smaller one's note gives a little swing when you arrive */
export function goStop(id: string) { const el = pp.querySelector<HTMLElement>(`:is(section, .pnote)[data-stop="${id}"]`); if (!el) return;
  const top = el.getBoundingClientRect().top - pp.getBoundingClientRect().top + pp.scrollTop - parseFloat(getComputedStyle(el).scrollMarginTop || '0');
  ppPin = id; ppPinAt = Math.max(0, Math.min(pp.scrollHeight - pp.clientHeight, top)); pp.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' }); whereAmI();
  if (el.classList.contains('pnote')) { el.classList.add('lit'); setTimeout(() => { el.classList.remove('lit'); if (!reduce) { el.classList.remove('swing'); void el.offsetWidth; el.classList.add('swing'); } }, 700); setTimeout(() => el.classList.remove('lit'), 2200); } }

/* arriving, the prints are still settling from the walk */
export function settlePrints(delay: number) { if (reduce || !ppWide()) return; const ps = ppAll.filter(p => { const r = p.getBoundingClientRect(); return r.top < innerHeight && r.left < innerWidth && r.width; });
  ps.forEach((p, i) => { p.classList.remove('swing', 'settle'); void p.offsetWidth; p.style.animationDelay = (delay + i * 90) + 'ms'; p.classList.add('settle'); });
  setTimeout(() => ps.forEach(p => { p.classList.remove('settle'); p.style.animationDelay = ''; }), delay + 2400); }

export function initProjects() { pp = $('page-projects')!; ppAll = [...pp.querySelectorAll<HTMLElement>('.pp-print, .pnote')]; ppStops = [...pp.querySelectorAll<HTMLElement>('.ppd-sec')];
  wireDrawers(pp, hangPrints);
  for (const v of pp.querySelectorAll<HTMLVideoElement>('.pp-print video')) { const t0 = +(v.dataset.start || 0);
    v.addEventListener('loadedmetadata', () => { if (t0 && v.currentTime < t0) v.currentTime = t0; });
    v.addEventListener('ended', () => { v.currentTime = t0; v.play().catch(() => {}); }); }
  /* one picked from the list stays marked once you're there (even where two notes hang side by side) until you scroll on */
  for (const ev of ['wheel', 'touchstart']) pp.addEventListener(ev, () => { ppPin = null; }, { passive: true });
  addEventListener('keydown', e => { if (S.PAGE === 'projects' && !(e.target as Element).closest('.ppx-index')) ppPin = null; });
  pp.addEventListener('scroll', () => { if (ppRaf) return; ppRaf = requestAnimationFrame(() => { ppRaf = 0; whereAmI(); }); }, { passive: true });
  pp.querySelectorAll<HTMLElement>('.ppx-index a').forEach(a => a.addEventListener('click', e => { e.preventDefault(); goStop(a.dataset.stop!); }));
  /* the prints and notes answer the pointer with a little swing on their pegs; a print opens its full story */
  for (const p of ppAll) {
    p.addEventListener('pointerenter', e => { if (e.pointerType !== 'mouse' || reduce) return; p.classList.remove('swing'); void p.offsetWidth; p.classList.add('swing'); });
    p.addEventListener('animationend', () => p.classList.remove('swing'));
    if (p.classList.contains('pp-print')) p.addEventListener('click', () => { pp.querySelectorAll('video').forEach(v => v.pause()); openStory(p.dataset.id!, p); }); }
  pp.querySelectorAll<HTMLElement>('.pp-more').forEach(b => b.addEventListener('click', () => { pp.querySelectorAll('video').forEach(v => v.pause()); openStory(b.dataset.story!, b); }));
  pp.querySelectorAll('.pp-link.todo').forEach(a => a.addEventListener('click', e => e.preventDefault()));
  $('story')?.addEventListener('close', () => { if (S.PAGE === 'projects') ppFilms(); });
  on('page', (e: { to: string; pan: boolean; dur: number }) => { if (e.to === 'projects') { ppLayout(); markStop(); settlePrints(e.pan ? e.dur * .62 : 120); } setTimeout(ppFilms, e.to === 'projects' ? (e.pan ? e.dur * .5 : 0) : 0); });
  /* first paint: the page the address named */
  requestAnimationFrame(() => { if (S.PAGE === 'projects') { ppLayout(); markStop(); } ppFilms(); }); }
