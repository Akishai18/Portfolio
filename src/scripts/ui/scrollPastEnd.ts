/* ── past the end of a page, the next one (a trial). Scroll on after reaching the bottom, as a separate, deliberate pull: the
   momentum that carried you to the bottom doesn't count, only a new push does. A small tag at the foot names the next page
   and fills as you push; fill it and the page changes, stop and it empties. Home leads to About; Milestones ends the trail.
   Wheel and trackpad only, on wide screens ── */
import { S, $ } from '../state';
import { on } from '../bus';
import { pageEl } from '../router';

const ORDER = ['home', 'about', 'work', 'projects', 'milestones'], NAME: Record<string, string> = { about: 'About', work: 'Work', projects: 'Projects', milestones: 'Milestones' };
const NEED = 260, QUIET = 220, LETGO = 480;

export function initScrollPastEnd() {
  const tag = document.createElement('div'); tag.className = 'next-tag'; tag.setAttribute('aria-hidden', 'true'); tag.innerHTML = '<span></span><i></i>'; document.body.appendChild(tag);
  let pull = 0, armed = false, last = 0, busy = 0, relax = 0;
  const scroller = () => S.PAGE === 'home' ? document.scrollingElement : pageEl(S.PAGE);
  const atEnd = (sc: Element | null) => !sc || sc.scrollHeight - sc.clientHeight - sc.scrollTop < 3;
  const show = (p: number) => { tag.style.setProperty('--p', Math.min(1, p).toFixed(3)); tag.classList.toggle('on', p > .03); };
  const reset = () => { pull = 0; armed = false; show(0); };
  on('hash', () => { busy = performance.now() + 1600; clearTimeout(relax); reset(); });
  addEventListener('wheel', e => { const now = performance.now(), gap = now - last; last = now;
    const next = ORDER[ORDER.indexOf(S.PAGE) + 1], cc = $('contact-card');
    if (!next || now < busy || e.ctrlKey || innerWidth <= 900 || document.querySelector('dialog[open]') || (cc && !cc.hidden)) { if (pull) reset(); return; }
    if (e.deltaY <= 0 || !atEnd(scroller())) { if (pull || armed) reset(); return; }
    /* a fresh push, after a pause: the tail of the scroll that reached the bottom is a stream with no pause in it */
    if (!armed) { if (gap < QUIET) return; armed = true; }
    pull += Math.min(60, e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * innerHeight : e.deltaY);
    /* the bar fills in the colour of the trail it leads to */
    tag.firstChild!.textContent = `Keep scrolling for ${NAME[next]}`; tag.style.setProperty('--fill', ({ projects: '#4cc8e6', milestones: '#ffcb52' } as Record<string, string>)[next] || '#ff6b3d'); show(pull / NEED);
    clearTimeout(relax); relax = window.setTimeout(reset, LETGO);
    if (pull >= NEED) { clearTimeout(relax); busy = now + 1600; setTimeout(() => { location.hash = '#/' + next; }, 140); setTimeout(reset, 520); } }, { passive: true }); }
