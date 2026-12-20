/* ── the Work page: every place down the right, newest first, scrolling freely; the list down the left stays put, marks the one
   you're reading, and takes you to any of them. The one you're on is lit and its plate swings in with a glint ── */
import { reduce, $ } from '../state';
import { wireDrawers } from '../ui/drawers';

let pw: HTMLElement, pwEntries: HTMLElement[], pwTabs: HTMLElement[], pwCur = '', pwPin: string | null = null, pwPinAt = 0, pwRaf = 0;

export function markWork(id: string) { pwCur = id; pwEntries.forEach(x => x.classList.toggle('on', x.dataset.id === id));
  pwTabs.forEach(t => t.dataset.stop === id ? t.setAttribute('aria-current', 'true') : t.removeAttribute('aria-current')); }

export function whereWork() { let at = pwEntries[0].dataset.id!; const pb = pw.getBoundingClientRect();
  for (const x of pwEntries) if (x.getBoundingClientRect().top - pb.top <= pb.height * .42) at = x.dataset.id!;
  if (pwPin && Math.abs(pw.scrollTop - pwPinAt) < 90) at = pwPin;
  if (at !== pwCur) markWork(at); }

export function goWork(id: string, instant?: boolean) { const x = pwEntries.find(e => e.dataset.id === id); if (!x) return;
  const top = x === pwEntries[0] ? 0 : x.getBoundingClientRect().top - pw.getBoundingClientRect().top + pw.scrollTop - parseFloat(getComputedStyle(x).scrollMarginTop || '0');
  pwPin = id; pwPinAt = Math.max(0, Math.min(pw.scrollHeight - pw.clientHeight, top)); pw.scrollTo({ top, behavior: instant || reduce ? 'auto' : 'smooth' }); markWork(id); }

export function initWork() { pw = $('page-work')!; pwEntries = [...pw.querySelectorAll<HTMLElement>('.pw-entry')]; pwTabs = [...pw.querySelectorAll<HTMLElement>('.pw-index .pw-tab')];
  if (!pwEntries.length) return; pwCur = pwEntries[0].dataset.id!;
  pw.addEventListener('scroll', () => { if (pwRaf) return; pwRaf = requestAnimationFrame(() => { pwRaf = 0; whereWork(); }); }, { passive: true });
  for (const ev of ['wheel', 'touchstart']) pw.addEventListener(ev, () => { pwPin = null; }, { passive: true });
  pwTabs.forEach((t, i) => { t.addEventListener('click', e => { e.preventDefault(); goWork(t.dataset.stop!); });
    t.addEventListener('keydown', e => { const k = ({ ArrowDown: 1, ArrowUp: -1 } as Record<string, number>)[e.key], j = k ? Math.max(0, Math.min(pwTabs.length - 1, i + k)) : e.key === 'Home' ? 0 : e.key === 'End' ? pwTabs.length - 1 : -1;
      if (j < 0) return; e.preventDefault(); pwTabs[j].focus(); goWork(pwTabs[j].dataset.stop!); }); });
  wireDrawers(pw); }
