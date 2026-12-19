/* ══ pages ══ each page is its own view in the same valley, under the same sky. Moving between pages walks the camera along
   the valley: near land slides past faster than far land, and the sky, the sun and the clouds stay where they are. */
import { S, TITLES, root, hero, reduce, $, type PageId } from './state';
import { LAND, type Land } from './scene/layers';
import { LANDS, landsLight } from './scene/lands';
import { fadeGrid, hideTips } from './sky/stars';
import { moveOrb } from './sky/orb';
import { inkPage, inkSky } from './ink';
import { fitLand } from './pages/fit';
import { openCard, closeCard, cardOpen } from './ui/contact';
import { goWork } from './pages/work';
import { goStop } from './pages/projects';
import { litMilestone } from './pages/milestones';
import { relayout } from './main';
import { emit } from './bus';

type Scene = { land: Land; copy: HTMLElement[]; title: string };
let SCENES: Record<PageId, Scene>;
const ORDER = ['home', 'about', 'work', 'projects', 'milestones', 'contact'];
export const pageOfHash = (): PageId => { const m = location.hash.match(/^#\/(\w+)/); return m && SCENES && (m[1] in SCENES) ? m[1] as PageId : 'home'; };
export const pageEl = (p: PageId) => (p === 'home' ? document.querySelector<HTMLElement>('.hero-title') : $('page-' + p))!;
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

let tabMark: HTMLElement, tabLinks: HTMLAnchorElement[];
export function markTab(instant?: boolean) { const a = tabLinks.find(t => t.dataset.go === S.PAGE);
  tabLinks.forEach(t => t === a ? t.setAttribute('aria-current', 'page') : t.removeAttribute('aria-current'));
  if (!a) { tabMark.classList.remove('on'); return; } const nb = tabMark.offsetParent ? tabMark.offsetParent.getBoundingClientRect() : { left: 0, top: 0 }, ab = a.getBoundingClientRect();
  if (instant) tabMark.style.transition = 'none';
  tabMark.style.width = ab.width + 'px'; tabMark.style.transform = `translate(${(ab.left - nb.left).toFixed(1)}px, ${(ab.bottom - nb.top - 3).toFixed(1)}px)`;
  tabMark.classList.add('on'); if (instant) { void tabMark.offsetWidth; tabMark.style.transition = ''; } }

const depthOf = (l: SVGSVGElement) => +(l.dataset.depth || l.dataset.speed || .5);
/* the content of a page that isn't showing is hidden from everyone: not drawn, not focusable, not read */
function showCopy(e: HTMLElement, on: boolean) { e.inert = !on; if (e.classList.contains('pg')) e.setAttribute('aria-hidden', String(!on)); }
const hideT = new Map<Land, number>();

export function goPage(page: PageId, opts: { force?: boolean; instant?: boolean; focus?: boolean } = {}) {
  if (!SCENES[page] || page === S.PAGE && !opts.force) return;
  const from = S.PAGE, A = SCENES[from], Bs = SCENES[page], dir = ORDER.indexOf(page) >= ORDER.indexOf(from) ? 1 : -1;
  S.PAGE = page; root.dataset.page = page; document.title = Bs.title; closeCard(); hero().setAttribute('aria-label', page === 'home' ? 'Home' : cap(page));
  markTab(opts.instant); fadeGrid(page === 'home' ? 1 : 0); landsLight(); hideTips();
  const narrow = innerWidth <= 1100, pan = !(reduce || opts.instant || narrow), DUR = pan ? 1400 : opts.instant ? 0 : 420, D = 1900, NEAR = .8;
  const ease = 'cubic-bezier(.62,0,.24,1)';
  /* near layers travel far enough to leave the screen and go whole, the way rocks and trees go past a walker; further ones
     move less and cross-fade. Each layer is its own composited element, so this is a transform, not a repaint */
  if (from !== page) {
    A.land.moving(pan);
    for (const l of A.land.layers) { const d = depthOf(l), whole = pan && d >= NEAR;
      l.style.transition = pan ? `translate ${DUR}ms ${ease}, opacity ${DUR * .42}ms ease ${DUR * .08}ms` : `opacity ${DUR}ms ease`;
      l.style.translate = pan ? `${(-dir * D * d).toFixed(1)}px 0` : ''; l.style.opacity = whole ? '1' : '0'; }
    clearTimeout(hideT.get(A.land)); hideT.set(A.land, window.setTimeout(() => { if (S.PAGE !== from) { A.land.show(false); A.land.moving(false); } }, DUR + 40));
    for (const e of A.copy) { e.style.transition = `opacity ${pan ? 380 : DUR}ms ease, translate ${pan ? 600 : DUR}ms ${ease}, color .6s var(--ease-out), visibility 0s ${pan ? 600 : DUR}ms`;
      e.style.opacity = '0'; e.style.translate = pan ? `${-dir * 56}px 0` : ''; e.style.visibility = 'hidden'; showCopy(e, false); }
  }
  /* the land we're coming to starts off to the side and walks into place */
  const L = Bs.land; clearTimeout(hideT.get(L)); L.show(true); L.moving(pan);
  if (from !== page) for (const l of L.layers) { const d = depthOf(l); l.style.transition = 'none'; l.style.translate = pan ? `${(dir * D * d).toFixed(1)}px 0` : ''; l.style.opacity = pan && d >= NEAR ? '1' : '0'; }
  L.root.getBoundingClientRect();
  for (const l of L.layers) { l.style.transition = pan ? `translate ${DUR}ms ${ease}, opacity ${DUR * .5}ms ease ${DUR * .32}ms` : `opacity ${DUR}ms ease`; l.style.translate = '0px 0'; l.style.opacity = '1'; }
  hideT.set(L, window.setTimeout(() => L.moving(false), DUR + 40));
  for (const e of Bs.copy) { e.style.transition = 'none'; e.style.translate = pan ? `${dir * 56}px 0` : ''; e.style.opacity = '0'; e.style.visibility = 'visible'; showCopy(e, true); e.getBoundingClientRect();
    const dl = pan ? DUR * .4 : 0; e.style.transition = `opacity ${pan ? 560 : DUR}ms ease ${dl}ms, translate ${pan ? 800 : DUR}ms var(--ease-out) ${dl}ms, color .6s var(--ease-out)`;
    e.style.opacity = '1'; e.style.translate = '0px 0'; }
  if (page === 'home') { if (narrow) scrollTo(0, 0); } else { scrollTo(0, 0); const pg = Bs.copy[0]; pg.scrollTop = 0; }
  if (narrow || opts.instant) relayout();
  moveOrb(DUR);
  emit('page', { from, to: page, pan, dur: DUR, narrow, instant: !!opts.instant });
  setTimeout(() => { inkPage(); inkSky(); }, pan ? DUR * .4 : 30); if (page !== 'home') fitLand();
  if (opts.focus) { const h = page === 'home' ? null : Bs.copy[0].querySelector<HTMLElement>('.pw-title'); if (h) setTimeout(() => h.focus({ preventScroll: true }), pan ? DUR * .5 : 0); }
}
export function navigate(page: PageId, opts: { focus?: boolean; instant?: boolean } = { focus: true }) {
  history.pushState(null, '', page === 'home' ? location.pathname + location.search : '#/' + page); goPage(page, opts); }

export function initRouter() {
  SCENES = {
    home: { land: LAND.ridges!, copy: [document.querySelector<HTMLElement>('.hero-title')!], title: TITLES.home },
    about: { land: LANDS.about.land, copy: [$('page-about')!], title: TITLES.about },
    work: { land: LANDS.work.land, copy: [$('page-work')!], title: TITLES.work },
    projects: { land: LANDS.projects.land, copy: [$('page-projects')!], title: TITLES.projects },
    milestones: { land: LANDS.milestones.land, copy: [$('page-milestones')!], title: TITLES.milestones },
  };
  tabMark = document.querySelector('.tab-mark')!; tabLinks = [...document.querySelectorAll<HTMLAnchorElement>('.nav a.tab')];
  const cTab = document.querySelector<HTMLAnchorElement>('.nav a.tab[data-go=contact]')!;
  addEventListener('hashchange', () => { if (location.hash === '#/contact') { openCard(true); emit('hash'); return; } goPage(pageOfHash(), { focus: true }); emit('hash'); });
  document.addEventListener('click', e => { const a = (e.target as Element).closest<HTMLAnchorElement>('a[data-go]'); if (!a) return;
    if (a.getAttribute('aria-disabled') === 'true') { e.preventDefault(); return; }
    e.preventDefault(); const p = a.dataset.go as PageId | 'contact';
    if (p === 'contact') { cardOpen() ? closeCard() : openCard(e.detail === 0); return; }
    /* home again from further down the landing page: back up to the top */
    if (p === 'home' && S.PAGE === 'home') { if (scrollY > 4) { scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); try { history.replaceState(null, '', location.pathname + location.search); } catch { /* file: urls */ } } return; }
    if (p === S.PAGE) return; navigate(p); });
  addEventListener('popstate', () => { goPage(pageOfHash()); if (S.PAGE === 'home' && !location.hash) scrollTo(0, 0); });
  /* the summary's links: the school opens About, an employer opens Work on that employer, a project opens Projects on that
     project, and an honour opens Milestones with that one catching the light */
  document.querySelectorAll<HTMLAnchorElement>('.hero-title a.entity[href^="#"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); e.stopImmediatePropagation();
    const name = (a.firstChild && a.firstChild.textContent || '').trim(), hit = [...document.querySelectorAll<HTMLElement>('#page-work .pw-index .pw-tab')].find(t => t.querySelector('.pw-org')!.textContent!.trim() === name);
    const h = a.getAttribute('href')!;
    if (h.startsWith('#ms-')) { navigate('milestones'); litMilestone(h.slice(4), reduce || innerWidth <= 1100 ? 300 : 1300); return; }
    if (h === '#about') { navigate('about'); return; }
    if (h.startsWith('#ppd-')) { navigate('projects'); setTimeout(() => goStop(h.slice(5)), 60); return; }
    if (hit || h === '#work' || h === '#trail') { navigate('work'); if (hit) goWork(hit.dataset.stop!, true); } }, true));
  addEventListener('resize', () => { markTab(true); fitLand(); inkPage(); });
  void cTab;
}

/* first paint: whichever page the address names */
export function firstPaint() {
  const p0 = pageOfHash(); for (const k in SCENES) { const Sc = SCENES[k as PageId], on = k === p0; Sc.land.show(on);
    for (const e of Sc.copy) { const pg = e.classList.contains('pg'); e.style.opacity = on ? (pg ? '1' : '') : '0'; e.style.visibility = on ? (pg ? 'visible' : '') : 'hidden'; showCopy(e, on); } }
  S.PAGE = p0; root.dataset.page = p0; document.title = SCENES[p0].title;
  if (location.hash === '#/contact') setTimeout(() => openCard(false), 400); hero().setAttribute('aria-label', cap(p0)); S.gridFade = p0 === 'home' ? 1 : 0; S.PAGES_READY = true;
  landsLight(); requestAnimationFrame(() => { markTab(true); moveOrb(0); fitLand(); inkPage(); emit('page', { from: null, to: p0, pan: false, dur: 0, narrow: innerWidth <= 1100, instant: true, first: true }); });
}
