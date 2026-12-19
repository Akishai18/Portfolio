/* "What I did" opens like a drawer. Its height eases open while the lines fade up a few pixels, and when the list needs room the
   page glides up with it, on the same curve and in the same time, so nothing jumps. Closing runs the same way back, a little
   quicker. A second click partway through turns it around from wherever it is */
import { reduce } from '../state';
import { fitLand } from '../pages/fit';

export const DRAW = 480, DRAW_E = 'cubic-bezier(.33,1,.68,1)', drawE = (t: number) => 1 - (1 - t) ** 3;   // the CSS curve and its JS twin

export function glideScroll(el: any, by: number, ms: number) { if (el._glide) cancelAnimationFrame(el._glide); const s0 = el.scrollTop, t0 = performance.now();
  const step = (now: number) => { const t = Math.min(1, (now - t0) / ms); el.scrollTop = s0 + by * drawE(t); el._glide = t < 1 ? requestAnimationFrame(step) : 0; }; el._glide = requestAnimationFrame(step); }

/* the same drawer serves Work ("What I did") and Projects ("What I built"). tick runs each frame while one moves, so anything
   drawn to the layout can follow it (the Projects lines follow their prints) */
export function wireDrawers(pw: HTMLElement, tick?: () => void) { pw.querySelectorAll<HTMLButtonElement>('.pw-open').forEach(b => b.addEventListener('click', () => {
  const m: any = document.getElementById(b.getAttribute('aria-controls')!), ul = m.firstElementChild as HTMLElement, open = b.getAttribute('aria-expanded') !== 'true';
  const follow = () => { if (!tick) return; const run = () => { tick(); if (m._a) requestAnimationFrame(run); }; requestAnimationFrame(run); };
  const from = m.hidden ? 0 : m.getBoundingClientRect().height;   // where it is now, mid-animation or not
  if (m._a) { m._a.cancel(); m._a = null; } ul.getAnimations().forEach(x => x.cancel());
  b.setAttribute('aria-expanded', String(open));
  if (reduce) { m.hidden = !open; fitLand(); if (open) { const r = m.getBoundingClientRect(), lim = innerHeight - parseFloat(getComputedStyle(pw).getPropertyValue('--fade-b')) - 20; if (r.bottom > lim) pw.scrollBy({ top: Math.min(r.bottom - lim, r.top - 120) }); } return; }
  m.hidden = false; m.style.overflow = 'hidden'; m.style.height = 'auto'; const full = m.scrollHeight; m.style.height = '';
  if (open) {
    const ms = DRAW * Math.max(.45, 1 - from / Math.max(1, full));
    m._a = m.animate([{ height: from + 'px' }, { height: full + 'px' }], { duration: ms, easing: DRAW_E });
    ul.animate([{ opacity: from ? .6 : 0, transform: 'translateY(-6px)' }, { opacity: 1, transform: 'none' }], { duration: ms * .9, delay: from ? 0 : ms * .12, easing: DRAW_E, fill: 'backwards' });
    /* room for the list: where its foot will land once open, against the line where the hills begin */
    const r = m.getBoundingClientRect(), lim = innerHeight - parseFloat(getComputedStyle(pw).getPropertyValue('--fade-b')) - 20, foot = r.top + full;
    if (foot > lim) glideScroll(pw, Math.min(foot - lim, r.top - 120), ms);
    m._a.onfinish = () => { m._a = null; m.style.overflow = ''; fitLand(); }; follow();
  } else {
    const ms = DRAW * .8 * Math.max(.45, from / Math.max(1, full));
    ul.animate([{ opacity: 1 }, { opacity: 0 }], { duration: ms * .6, easing: 'ease-out', fill: 'forwards' });
    m._a = m.animate([{ height: from + 'px' }, { height: '0px' }], { duration: ms, easing: DRAW_E, fill: 'forwards' });
    m._a.onfinish = () => { m._a.cancel(); m._a = null; m.hidden = true; m.style.overflow = ''; ul.getAnimations().forEach(x => x.cancel()); fitLand(); }; follow();
  } })); }
