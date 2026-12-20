/* The clock: applyTime writes the hour's palette to :root and tells every surface; the modes (live, day cycle, jumps) and
   the time panel live here too. */
import { S, INK, DARK_INK, root, reduce, $ } from '../state';
import { paletteAt, phaseName, fmtTime, nowHours, moonShadow, MOON_F, MOON_K } from './palette';
import { mix, contrastH, lumH } from '../color';
import { sky } from './shader';
import { orbEls, orbPos, slice, placeDayMoon } from './orb';
import { drawStars } from './stars';
import { inkSky } from '../ink';
import { birdsAtDawn, mtnLight } from '../scene/ridges';
import { landsLight } from '../scene/lands';
import { tintSky } from '../ui/cursor';
import { emit } from '../bus';

let heroDirty = false, heroVis = true;
/* the sky and its ink follow the clock whenever the scene is in view: always on the tab pages, where it fills the screen, and on
   the landing page while the hero is on screen. Measured directly, not left to an observer that an embedding frame can mislead */
export function heroSeen() { if (S.PAGE && S.PAGE !== 'home') return true; const r = $('lookout')!.getBoundingClientRect(); return r.width > 0 && r.bottom > 0 && r.top < innerHeight; }
const redrawHero = () => { sky.draw(); drawStars(); inkSky(); };

export function applyTime(h: number) { S.hour = ((h % 24) + 24) % 24; const P = S.P = paletteAt(S.hour);
  for (const k in P) if (typeof P[k] === 'string') root.style.setProperty('--' + k, P[k] as string);
  root.style.setProperty('--night', Math.min(1, P.stars).toFixed(3)); tintSky(); birdsAtDawn(); mtnLight(); landsLight();
  root.style.setProperty('--fog', P.fog.toFixed(3)); S.ORB_K = S.hour >= 6 && S.hour <= 19.5 ? 1 : .3 + .7 * MOON_K; root.style.setProperty('--halo', ((.4 - .3 * lumH(mix(P['sky-zenith'], P['sky-mid'], .5))) * S.ORB_K).toFixed(3));
  { const skyc = mix(P['sky-zenith'], P['sky-mid'], .35), light = contrastH(INK, skyc) >= contrastH(DARK_INK, skyc);
    S.SKYINK = light ? INK : DARK_INK; root.style.setProperty('--sky-ink', S.SKYINK); root.style.setProperty('--sky-ink-bg', light ? P.ground : '#fff3ea'); }
  const { orb, orbHalo, moonShade } = orbEls(), o = orbPos(S.hour); orb.setAttribute('cx', String(o.x)); orb.setAttribute('cy', String(o.y)); orb.setAttribute('r', o.day ? '48' : '40'); orbHalo.setAttribute('cx', String(o.x)); orbHalo.setAttribute('cy', String(o.y));
  moonShade.setAttribute('d', o.day ? '' : moonShadow(o.x, o.y, 40, MOON_F)); placeDayMoon(S.hour);
  const { vb, s: k, ox, oy } = slice(), sx = S.SW ? (ox + (o.x + (S.ORB_DX || 0) - vb.x) * k) / S.SW : .5, sy = S.SH ? (oy + (o.y + (S.ORB_DY || 0) - vb.y) * k) / S.SH : .5; sky.setOrb([Math.min(1.2, Math.max(-.2, sx)), 1 - sy]);
  if (heroSeen()) redrawHero(); else heroDirty = true;
  /* in the day cycle the clock reads in ten-minute steps, so the header isn't a ticking counter */
  const shown = S.mode === 'cycle' && !S.dragging ? (Math.round(S.hour * 6) / 6) % 24 : S.hour;
  $('time-label')!.textContent = fmtTime(shown); $('phase-label')!.textContent = phaseName(S.hour);
  $('dial')!.style.setProperty('--dial', ((S.hour / 24) * 360 + 180).toFixed(1) + 'deg');
  $('tp-now')!.textContent = fmtTime(shown); const rg = $('tp-range') as HTMLInputElement; if (!S.dragging) rg.value = String(Math.round(S.hour * 60) % 1440);
  syncPanel();
  root.style.setProperty('--theme-color', P.ground); const tc = document.querySelector('meta[name=theme-color]'); if (tc) tc.setAttribute('content', P.ground);
  emit('time'); }

/* ── time modes ── */
const CYCLE_MINUTES = 8; // one full day; a little quicker through the night (speed × (1 + stars))
const cycleRate = (() => { let T = 0; for (let i = 0; i < 240; i++) T += .1 / (1 + Math.min(1, paletteAt(i / 10 + .05).stars)); return T / (CYCLE_MINUTES * 60); })();
let cycleRAF = 0, cycleLast = 0, cycleApplied = 0, cyclePaused = false, tweenRAF = 0;
function cycleTick(now: number) { if (S.mode !== 'cycle' || cyclePaused || S.dragging) { cycleRAF = 0; return; }
  const dt = Math.min(.25, (now - cycleLast) / 1000); cycleLast = now; S.hour = (S.hour + dt * cycleRate * (1 + Math.min(1, S.P.stars))) % 24;
  if (now - cycleApplied > 100) { cycleApplied = now; applyTime(S.hour); } cycleRAF = requestAnimationFrame(cycleTick); }
export const startCycle = () => { if (cycleRAF || tweenRAF || S.mode !== 'cycle' || cyclePaused) return; cycleLast = cycleApplied = performance.now(); cycleRAF = requestAnimationFrame(cycleTick); };
export const stopCycle = () => { if (cycleRAF) cancelAnimationFrame(cycleRAF); cycleRAF = 0; };
/* glide to an hour the short way round the clock, then carry on in the current mode */
export function tweenTo(target: number, ms = 1200) { stopCycle(); if (tweenRAF) cancelAnimationFrame(tweenRAF); tweenRAF = 0;
  const from = S.hour, d = ((target - from + 36) % 24) - 12, st = performance.now();
  if (reduce || Math.abs(d) < .02) { applyTime(target); startCycle(); return; }
  const step = (now: number) => { const t = Math.min(1, (now - st) / ms), e = t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; applyTime(from + d * e);
    if (t < 1) tweenRAF = requestAnimationFrame(step); else { tweenRAF = 0; startCycle(); } };
  tweenRAF = requestAnimationFrame(step); }
export function syncPanel() { const modeSeg = $('tp-mode'), tpHelp = $('tp-help'), tpAct = $('tp-act') as HTMLButtonElement; if (!modeSeg || !tpHelp || !tpAct) return;
  modeSeg.querySelectorAll('button').forEach(b => { const on = b.dataset.m === S.mode; b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1; });
  tpHelp.textContent = S.mode === 'cycle' ? `One slow day every ${CYCLE_MINUTES} minutes, a little quicker through the night. Drag to jump; it carries on from there.` : 'The scene follows your clock. Drag to see the rest of the day.';
  tpAct.textContent = S.mode === 'cycle' ? (cyclePaused ? 'Resume' : 'Pause') : 'Back to now'; tpAct.disabled = S.mode === 'live' && !S.manual; }
export function setMode(m: 'live' | 'cycle') { if (m === S.mode && !(m === 'live' && S.manual)) return; S.mode = m; root.dataset.time = m; try { localStorage.setItem('scene-mode', m); } catch { /* private mode */ }
  if (m === 'cycle') { S.manual = false; cyclePaused = false; syncPanel(); applyTime(S.hour); startCycle(); }
  else { stopCycle(); S.manual = false; syncPanel(); tweenTo(nowHours()); } }
export const jump = (h: number) => { if (S.mode === 'live') S.manual = true; tweenTo(h, 900); };

export function initTime() {
  /* keep up with the real clock */
  setInterval(() => { if (S.mode === 'live' && !S.manual && !tweenRAF) applyTime(nowHours()); }, 60000);
  /* the hero's canvases and sky ink only redraw while it's on screen */
  addEventListener('scroll', () => { if (heroDirty && heroSeen()) { heroDirty = false; redrawHero(); } }, { passive: true });
  new IntersectionObserver(([e]) => { heroVis = e.isIntersecting; if (heroVis && heroDirty) { heroDirty = false; redrawHero(); } }).observe($('lookout')!);
  /* the panel */
  const tpBtn = $('time-btn')!, tp = $('timepanel')!, rangeEl = $('tp-range') as HTMLInputElement, modeSeg = $('tp-mode')!, tpAct = $('tp-act') as HTMLButtonElement;
  rangeEl.style.setProperty('--track', 'linear-gradient(90deg,' + Array.from({ length: 25 }, (_, i) => { const p = paletteAt(i); return `${mix(p['sky-zenith'], p['ridge-2'], .45)} ${(i / 24 * 100).toFixed(1)}%`; }).join(',') + ')');
  tpBtn.onclick = () => { const o = !tp.classList.contains('open'); tp.classList.toggle('open', o); tpBtn.setAttribute('aria-expanded', String(o)); };
  modeSeg.addEventListener('click', e => { const b = (e.target as Element).closest('button'); if (b) setMode(b.dataset.m as any); });
  modeSeg.addEventListener('keydown', e => { if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return; e.preventDefault(); setMode(S.mode === 'live' ? 'cycle' : 'live'); (modeSeg.querySelector('[aria-checked="true"]') as HTMLElement).focus(); });
  tpAct.onclick = () => { if (S.mode === 'cycle') { cyclePaused = !cyclePaused; cyclePaused ? stopCycle() : startCycle(); syncPanel(); } else { S.manual = false; syncPanel(); tweenTo(nowHours()); } };
  rangeEl.addEventListener('pointerdown', () => { S.dragging = true; stopCycle(); });
  const endDrag = () => { if (!S.dragging) return; S.dragging = false; applyTime(S.hour); startCycle(); };
  addEventListener('pointerup', endDrag); rangeEl.addEventListener('change', endDrag); rangeEl.addEventListener('blur', endDrag);
  rangeEl.oninput = () => { if (tweenRAF) { cancelAnimationFrame(tweenRAF); tweenRAF = 0; } if (S.mode === 'live') S.manual = true; applyTime(+rangeEl.value / 60); };
  addEventListener('click', e => { if (tp.classList.contains('open') && !tp.contains(e.target as Node) && !tpBtn.contains(e.target as Node)) { tp.classList.remove('open'); tpBtn.setAttribute('aria-expanded', 'false'); } });
  addEventListener('keydown', e => { if (e.key === 'Escape' && tp.classList.contains('open')) { tp.classList.remove('open'); tpBtn.setAttribute('aria-expanded', 'false'); } });
}
