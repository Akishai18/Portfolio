/* Boot order. Nothing else starts itself: every module exposes an init and this file calls them once the DOM exists. */
import './sky/palette';
import { S, root, body, reduce, hero } from './state';
import { mountLands } from './scene/layers';
import { initLands, buildAllLands, fitLands } from './scene/lands';
import { buildRidges, frame, frameScene, fitHill, drawBluff, mistTag, fixInlinePaints, initScrollParallax, startBirds, scrollTick } from './scene/ridges';
import { initCanoe, initMeadowRings } from './scene/meadow';
import { orbEls } from './sky/orb';
import { sky } from './sky/shader';
import { sizeStars, initStars, revealStars } from './sky/stars';
import { applyTime, syncPanel, startCycle, initTime } from './sky/time';
import { inkSky } from './ink';
import { initRouter, firstPaint } from './router';
import { initDepth } from './depth';
import { fitLand, initFit } from './pages/fit';
import { initWork } from './pages/work';
import { initProjects } from './pages/projects';
import { initMilestones } from './pages/milestones';
import { initStory } from './ui/story';
import { initViewer } from './ui/viewer';
import { initPalette } from './ui/palette';
import { initContact } from './ui/contact';
import { initCopy } from './ui/copy';
import { initCursor } from './ui/cursor';
import { initScrollPastEnd } from './ui/scrollPastEnd';
import { initName } from './ui/name';
import { initPosters } from './ui/posters';
import { initMarks } from './ui/marks';
import { initPerf } from './perf';
import { emit } from './bus';

export function relayout() { frameScene(); frame(); if (S.PAGES_READY) { fitLands(); fitLand(); } sizeStars(); sky.resize(); applyTime(S.hour); fitHill(); drawBluff(); mistTag(); emit('relayout'); }
/* web fonts arrive after the first layout (display=swap), and document.fonts.ready can resolve before they have even been requested.
   Whenever the title changes size (a font swapping in, a window resize), lay the scene out again. */
let relayoutQueued = 0; export const queueRelayout = () => { clearTimeout(relayoutQueued); relayoutQueued = window.setTimeout(() => { relayout(); inkSky(); }, 60); };

function boot() {
  mountLands(); initLands(); fixInlinePaints(); orbEls();
  buildRidges(); buildAllLands();
  frameScene(); frame(); sizeStars(); root.dataset.time = S.mode; applyTime(S.hour); syncPanel(); if (S.mode === 'cycle') startCycle();
  initTime(); initStars(); initRouter(); initDepth(); initFit();
  initWork(); initProjects(); initMilestones();
  initStory(); initViewer(); initPalette(); initContact(); initCopy(); initCursor(); initScrollPastEnd(); initName();
  initPosters(); initMarks(); initCanoe(); initMeadowRings(); initPerf(); initScrollParallax();
  addEventListener('resize', relayout);
  if ('ResizeObserver' in window) { let first = true; const ro = new ResizeObserver(() => { if (first) { first = false; return; } queueRelayout(); }); const t = document.querySelector('.hero-title'); if (t) ro.observe(t); }
  const FONTS = ['400 20px Newsreader', '400 80px "League Gothic"', '500 14px Jost'];
  if (document.fonts) { document.fonts.addEventListener('loadingdone', queueRelayout); Promise.all(FONTS.map(f => document.fonts.load(f).catch(() => {}))).then(queueRelayout); }
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => { relayout(); inkSky(); }); fitHill(); setTimeout(mistTag, 1800);
  firstPaint();
  startBirds();
  /* the intro waits for the web fonts (at most 0.9 s), so the hill and the scene are laid out for the real type before anything rises in */
  const fontsIn = document.fonts ? Promise.race([Promise.all(FONTS.map(f => document.fonts.load(f).catch(() => {}))), new Promise(r => setTimeout(r, 900))]) : Promise.resolve();
  fontsIn.then(() => { relayout(); inkSky(); requestAnimationFrame(() => requestAnimationFrame(() => { body.classList.remove('loading');
    if (reduce) { body.classList.add('lamp-on', 'settled'); hero().classList.add('band-ready'); emit('settled'); return; }
    setTimeout(() => body.classList.add('lamp-on'), 1500); setTimeout(() => { body.classList.add('settled'); emit('settled'); scrollTick(); }, 1600);
    setTimeout(() => revealStars(() => hero().classList.add('band-ready')), 1100); })); });
}
boot();
