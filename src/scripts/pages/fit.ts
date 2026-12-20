/* The land makes room for the words: when a page's text runs down toward its far ridge, the whole view sinks a little, as
   if you'd tipped your head back to the sky. Past a point the page scrolls instead, and fades out where the land begins.
   On About the trailhead sign is sized to the room between the words and the bank, then set down onto the bank. */
import { S, root, $ } from '../state';
import { LANDS } from '../scene/lands';
import { buildMeadow, meadowLight, meadowEdges } from '../scene/meadow';
import { orbFollow } from '../sky/orb';
import { inkPage } from '../ink';
import { hangPrints } from './projects';

const pageEl = (p: string) => $('page-' + p)!;
const DEBUG = new URLSearchParams(location.search).has('debug');
/* how far the land is up from where it was let down: on About it rises with the scroll, until it's back at rest */
export const landLift = () => S.PAGE === 'about' && innerWidth > 900 ? Math.min(pageEl('about').scrollTop, S.LAND_DY) : 0;

export function fitLand() { const wide = innerWidth > 900, L = (LANDS as any)[S.PAGE]; if (!L || !L.land) { root.style.setProperty('--land-dy', '0px'); return; } if (S.PAGE === 'projects') hangPrints(); const pg = pageEl(S.PAGE);
  /* how far the land must go down for the words to sit in open sky, never more than a third of the screen. The lake's
     shore trees stand tall at the land's edge, so About keeps a little more sky under its words */
  const needOf = (Lm: any) => { const gm = Lm.land.ctm({ rest: true }); if (!gm) return 0; const sky0 = new DOMPoint(0, Lm.sky).matrixTransform(gm).y, fit = wide ? [...pg.querySelectorAll<HTMLElement>('[data-fit]')] : [pg.querySelector<HTMLElement>('.pw-head') || pg.querySelector<HTMLElement>('.pw-title')!];
    return Math.max(...fit.map(e => e.getBoundingClientRect().bottom)) + pg.scrollTop + (Lm === LANDS.about ? AB_SKY : 30) - sky0; }, capped = (n: number) => wide ? Math.max(0, Math.min(innerHeight * .34, n)) : 0;
  if (S.PAGE === 'about' && LANDS.about.land.ctm()) for (let pass = 0; pass < 2; pass++) { const size = () => sizeSign(pg, capped(needOf(LANDS.about))), b = liftWords(pg, size); size();
    /* the sign grows into the room the lift makes only if the words don't pay for it: a wider sign narrows their column,
       and on some windows that costs a line, which would undo the lift */
    if (b && b.kw && pg.querySelector('.ab-words')!.getBoundingClientRect().height > b.h + 1) pg.style.setProperty('--k-w', b.kw);
    /* the lookout moves with the layout, and the meadow (its bank among it) is built around the lookout: if it has to be
       rebuilt, the ground under the sign has changed since the lift was judged, so the pass is made again on the new ground */
    const tx = aboutTX(); if (Math.abs(tx - (LANDS.about.TX || 760)) <= 16) break; buildMeadow(tx); meadowLight(); }
  if (S.PAGE === 'about') meadowEdges();
  const gm = L.land.ctm({ rest: true }); if (!gm) return; const sky0 = new DOMPoint(0, L.sky).matrixTransform(gm).y, need = needOf(L);
  S.LAND_DY = capped(need); if (S.PAGE === 'about') S.LAND_DY = seatSign(pg, S.LAND_DY);
  if (S.PAGE === 'milestones') { const sill = pg.querySelector('.cab-sill')!.getBoundingClientRect().top + pg.scrollTop, rail = new DOMPoint(0, L.rail).matrixTransform(gm).y;
    S.LAND_DY = Math.max(sill - 28 - rail, wide ? need - 6 : -1e4); }
  if (DEBUG) console.log('[fit]', S.PAGE, JSON.stringify({ need: +need.toFixed(1), LAND_DY: +S.LAND_DY.toFixed(1), sky0: +sky0.toFixed(1), dy: L.land.dy, tx: S.PAGE === 'about' ? LANDS.about.TX : null, bank: S.PAGE === 'about' ? +bankRoom(pg.querySelector<HTMLElement>('.kiosk')!).toFixed(1) : null, g0: S.PAGE === 'about' ? +groundUnderSign(pg.querySelector<HTMLElement>('.kiosk')!).toFixed(1) : null, gm: [gm.a, gm.d, gm.e, gm.f].map(v => +v.toFixed(1)), rootH: L.land.root.getBoundingClientRect().height, root: L.land.root.style.transform, rail: L.rail ? +new DOMPoint(0, L.rail).matrixTransform(gm).y.toFixed(1) : null, sill: S.PAGE === 'milestones' ? pg.querySelector('.cab-sill')!.getBoundingClientRect().top : null }));
  L.land.setDy((S.LAND_DY || S.PAGE === 'milestones') ? S.LAND_DY - (S.PAGE === 'milestones' ? pg.scrollTop : landLift()) : 0, true);
  for (const k in LANDS) if (k !== S.PAGE) (LANDS as any)[k].land.setDy(0, false);
  root.style.setProperty('--land-dy', S.LAND_DY.toFixed(1) + 'px'); if (S.PAGE === 'about') { plantPosts(); signScroll(pg); }
  pg.style.setProperty('--fade-b', Math.max(60, innerHeight - (sky0 + S.LAND_DY) + (wide ? 10 : -40)).toFixed(0) + 'px');
}

/* where the lookout goes: the middle of the open sky between the notes and the kiosk's near post, measured from the layout itself
   (offsets, so a page part-way through a walk doesn't throw it off). Phones stack the page, so it keeps the middle there */
function aboutTX() { const m = LANDS.about.land.ctm({ rest: true }); if (innerWidth <= 900 || !m) return 760;
  const n = document.querySelector<HTMLElement>('#page-about .ab-notes'), k = document.querySelector<HTMLElement>('#page-about .kiosk'); if (!n || !k || !k.offsetWidth) return LANDS.about.TX || 760;
  const offX = (e: HTMLElement | null) => { let x = 0; for (; e; e = e.offsetParent as HTMLElement | null) x += e.offsetLeft; return x; }, mid = (offX(n) + n.offsetWidth + offX(k) - 14) / 2;
  return Math.max(520, Math.min(1040, new DOMPoint(mid, 0).matrixTransform(m.inverse()).x)); }

/* ── the sign stands on the bank. Its board hangs level with the first line of the words and its posts run down to the
   ground, however far that is (plantPosts), so the water shows under it. Only where a short window hasn't the room
   between the words' first line and the bank for even a length of post under it is the board sized down to fit, and
   where there's no room for that (or for the words) the land is let down and comes back up as the page scrolls, so the
   sign's feet stay planted the whole way ── */
const signPost = () => Math.max(28, Math.min(56, innerHeight * .05));
/* the words keep AB_SKY px of sky between their last line and the land's top edge. The land is let down for that first
   (needOf), but only as far as the bank under the sign's feet allows; on many a laptop window that isn't far enough and
   the words would run down into the shore trees while the title sits a long way under the header. Whatever the land can't
   give, the page is pulled up by, never nearer the header than AB_TOP, and the fade under the header rises with it. As it
   lifts, the column's rhythm closes up too (--ab-k, 0 to 1 over the first AB_RAMP px of lift: the gaps between the title,
   the rule and the words' blocks each give up a few px, see about.css). The sign is sized afterwards, so it grows into the
   room all this makes. The words are judged in the page's own layout (no lift, the sign sized for that), since how far
   they run depends on the sign's width: judged in whatever state the last fit left, a first paint with the sign still at
   its natural width would lift a window that fits */
const AB_TOP = 68, AB_SKY = 40, AB_RAMP = 24;
/* returns the mockup's own sizing (the sign's width, the words' height), for the caller to hold the sign to if need be */
function liftWords(pg: HTMLElement, size: () => void) { pg.style.removeProperty('--ab-lift'); pg.style.removeProperty('--ab-k'); const gm = LANDS.about.land.ctm({ rest: true }); if (innerWidth <= 900 || !gm) return null; size();
  const pw = pg.querySelector<HTMLElement>('.pw')!, words = pg.querySelector<HTMLElement>('.ab-words')!, base = parseFloat(getComputedStyle(pw).paddingTop) || 0, wr = words.getBoundingClientRect();
  const sky0 = new DOMPoint(0, LANDS.about.sky).matrixTransform(gm).y, maxDy = Math.max(0, Math.min(innerHeight * .34, bankRoom(pg.querySelector<HTMLElement>('.kiosk')!)));
  const over = wr.bottom + pg.scrollTop + AB_SKY - (sky0 + maxDy), lift = Math.max(0, Math.min(over, base - AB_TOP));
  if (lift > 2) { pg.style.setProperty('--ab-lift', lift.toFixed(1) + 'px'); pg.style.setProperty('--ab-k', Math.min(1, lift / AB_RAMP).toFixed(2)); }
  return { kw: pg.style.getPropertyValue('--k-w'), h: wr.height }; }
/* the bank under the middle of the board, on screen, with the land at rest */
function groundUnderSign(k: HTMLElement) { const La = LANDS.about, gm = La.land.ctm({ rest: true })!, r = k.querySelector('.k-board')!.getBoundingClientRect(), lx = new DOMPoint((r.left + r.right) / 2, 0).matrixTransform(gm.inverse()).x;
  return new DOMPoint(lx, La.ground!(lx)).matrixTransform(gm).y; }
/* how far the land can go down and still show a strip of bank below the sign's feet */
const bankRoom = (k: HTMLElement) => innerHeight - Math.max(24, innerHeight * .03) - groundUnderSign(k);
/* narrower, never taller: the board keeps its proportions, so a narrower sign is a shorter one */
function sizeSign(pg: HTMLElement, dy: number) { const grid = pg.querySelector<HTMLElement>('.ab-grid')!, k = pg.querySelector<HTMLElement>('.kiosk')!, st = pg.scrollTop;
  pg.style.removeProperty('--k-w'); k.style.translate = ''; if (innerWidth <= 900) return; dy = Math.max(0, Math.min(dy, bankRoom(k)));
  for (let i = 0; i < 3; i++) { const kb = k.getBoundingClientRect(), bb = k.querySelector('.k-board')!.getBoundingClientRect(), h = bb.bottom - kb.top, w = kb.width;
    const room = groundUnderSign(k) + dy - signPost() - (grid.getBoundingClientRect().top + st); if (h <= room + 1) break;
    const W = Math.max(innerWidth <= 1100 ? 300 : 360, Math.floor(w * room / h)); if (W >= w - 1) break; pg.style.setProperty('--k-w', W + 'px'); } }
/* how far the land has to be let down for the sign to stand (a length of post under the board, bank under its feet) */
function seatSign(pg: HTMLElement, dy: number) { const grid = pg.querySelector<HTMLElement>('.ab-grid')!, k = pg.querySelector<HTMLElement>('.kiosk')!, words = pg.querySelector<HTMLElement>('.ab-words')!, st = pg.scrollTop, P = signPost();
  k.style.translate = ''; if (innerWidth <= 900) return dy;
  const g0 = groundUnderSign(k), top = grid.getBoundingClientRect().top + st, kb = k.getBoundingClientRect(), bb = k.querySelector('.k-board')!.getBoundingClientRect();
  /* only when the sign at its smallest, or the words themselves, can't fit does the land go further and the page scroll */
  dy = Math.max(Math.max(0, Math.min(dy, bankRoom(k))), top + (bb.bottom - kb.top) + P - g0, words.getBoundingClientRect().bottom + st + 40 - innerHeight);
  /* on a tall window the ground is a long way down: rather than stand on stilts, the board comes down to keep its posts
     no longer than half its own height */
  const leg = g0 + dy - (bb.bottom + st), legMax = Math.max(P, (bb.bottom - kb.top) * .5); if (leg > legMax) k.style.translate = `0 ${(leg - legMax).toFixed(1)}px`;
  return dy; }
/* the page scrolls exactly as far as the land was let down, so at the foot of the scroll the land is back at rest */
function signScroll(pg: HTMLElement) { const pw = pg.querySelector<HTMLElement>('.pw')!; if (innerWidth <= 900) { pw.style.paddingBottom = ''; return; }
  const k = pg.querySelector<HTMLElement>('.kiosk')!, words = pg.querySelector<HTMLElement>('.ab-words')!, st = pg.scrollTop, ch = pg.clientHeight;
  /* it scrolls only as far as it must to show the end of the words and the bank under the sign, and never further than the
     land was let down, since past that the land couldn't follow */
  const Sx = Math.min(S.LAND_DY, Math.max(0, words.getBoundingClientRect().bottom + st + 40 - ch, groundUnderSign(k) + S.LAND_DY + Math.max(24, innerHeight * .03) - ch));
  /* a scroll of a few pixels is noise: nothing to see, and the page would wobble under a trackpad */
  pw.style.paddingBottom = '0px'; const end = pw.getBoundingClientRect().bottom + st; pw.style.paddingBottom = Math.max(0, ch + (Sx < 6 ? 0 : Sx) - end).toFixed(0) + 'px'; }
/* the board's posts reach down to the grass, wherever the ground is on this screen */
export function plantPosts() { const La = LANDS.about, gm = La.land.ctm({ rest: true }); if (!gm) return;
  for (const p of document.querySelectorAll<HTMLElement>('#page-about .k-post')) { if (getComputedStyle(p).display === 'none') continue; const b = p.getBoundingClientRect();
    const lx = new DOMPoint(b.left + b.width / 2, 0).matrixTransform(gm.inverse()).x, gy = new DOMPoint(lx, La.ground!(lx)).matrixTransform(gm).y + S.LAND_DY - landLift();
    p.style.height = Math.max(0, gy - b.top + 4).toFixed(0) + 'px';
    /* and its footing leans with the bank there */
    const ga = new DOMPoint(lx - 14, La.ground!(lx - 14)).matrixTransform(gm), gb = new DOMPoint(lx + 14, La.ground!(lx + 14)).matrixTransform(gm);
    p.style.setProperty('--k-gslope', (Math.atan2(gb.y - ga.y, gb.x - ga.x) * 180 / Math.PI).toFixed(1) + 'deg'); } }

export function initFit() {
  /* the words move under different sky as a page scrolls: their ink is judged again once the scrolling pauses */
  for (const id of ['page-work', 'page-projects', 'page-about']) { let t = 0; $(id)!.addEventListener('scroll', () => { clearTimeout(t); t = window.setTimeout(inkPage, 160); }, { passive: true }); }
  /* the board's posts stay planted while the About page scrolls (on short screens), and the land follows the scroll straight
     away; its eased glide is for page changes */
  const pa = $('page-about')!; let raf = 0;
  pa.addEventListener('scroll', () => { requestAnimationFrame(plantPosts); if (raf) return; raf = requestAnimationFrame(() => { raf = 0; const L = LANDS.about; if (S.PAGE !== 'about' || !L.land.ctm() || innerWidth <= 900) return;
    L.land.setDy(S.LAND_DY ? S.LAND_DY - landLift() : 0, false); orbFollow(); }); }, { passive: true });
}
