/* ── Milestones: up in the lookout. Looking down from the window to the desk, the view outside goes up with the window ── */
import { S, $ } from '../state';
import { LANDS } from '../scene/lands';
import { orbFollow } from '../sky/orb';

export function initMilestones() { const pm = $('page-milestones')!; let raf = 0;
  pm.addEventListener('scroll', () => { if (raf) return; raf = requestAnimationFrame(() => { raf = 0; const L = LANDS.milestones; if (S.PAGE !== 'milestones' || !L || !L.land.ctm()) return;
    L.land.setDy(S.LAND_DY - pm.scrollTop, false); orbFollow(); }); }, { passive: true }); }

/* arriving from a link on the home page, the one it named catches the light for a moment */
export function litMilestone(k: string, delayMs: number) { const x = document.querySelector(`#page-milestones .ms-hl[data-k="${k}"]`); if (!x) return;
  setTimeout(() => { x.classList.add('lit'); setTimeout(() => x.classList.remove('lit'), 2400); }, delayMs); }
