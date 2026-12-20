/* The ink system: predict the shader's colour behind a piece of text and pick the ink that reads best on it. */
import { S, INK, DARK_INK, $ } from './state';
import { h2r, lumH, mix, contrastH, lerpHex, sstep } from './color';
import { sky } from './sky/shader';

const sc = () => $('stars')!;
let skyEls: HTMLElement[] = [];
const els = () => skyEls.length ? skyEls : (skyEls = [...document.querySelectorAll<HTMLElement>('[data-sky]')]);

/* u, v: 0..1 across the scene, v up: the same gradient and orb maths as the shader */
export function skyAt(u: number, v: number) { const P = S.P; let c = lerpHex(P['sky-horizon'], P['sky-mid'], sstep(.30, .58, v)); c = lerpHex(c, P['sky-zenith'], sstep(.56, .95, v));
  const o = sky.orbUV || [.5, .5], asp = S.SW / Math.max(1, S.SH), g = .16 * (1 - .75 * lumH(mix(P['sky-zenith'], P['sky-mid'], .5))) * S.ORB_K * Math.exp(-Math.hypot((u - o[0]) * asp, v - o[1]) * 2.8);
  const Cc = h2r(c), O = h2r(P.orb); return '#' + Cc.map((x, i) => Math.round(Math.min(1, x + O[i] * g) * 255).toString(16).padStart(2, '0')).join(''); }

/* ── per-element sky ink on the landing ── */
export function inkSky() { if (!S.SW) return; inkPage(); const sb = sc().getBoundingClientRect();
  for (const e of els()) { const b = e.getBoundingClientRect(); if ((b.top + b.bottom) / 2 > sb.top + sb.height * .62 || !b.width) { e.style.color = ''; delete e.dataset.ink; continue; } /* lower in the scene it's ridges and ground, not sky */
    const ys = e.dataset.sky === 'span' ? [b.top + b.height * .15, b.top + b.height * .5, b.bottom - b.height * .15] : [b.top + b.height / 2], xs = [b.left + 4, (b.left + b.right) / 2, b.right - 4];
    let li = 99, da = 99; for (const y of ys) for (const x of xs) { const bg = skyAt((x - sb.left) / sb.width, 1 - (y - sb.top) / sb.height); li = Math.min(li, contrastH(INK, bg)); da = Math.min(da, contrastH(DARK_INK, bg)); }
    const light = li * 1.25 >= da; e.style.color = light ? INK : DARK_INK; e.dataset.ink = light ? 'light' : 'dark'; }
  /* the greeting keeps to the trail's orange, moved only as far as the sky behind it needs: deeper against pale and
     golden skies, lighter against dark ones, never under 3.3:1, which large lettering needs */
  const hey = document.querySelector<HTMLElement>('.hero-head .hey'); if (hey) { const b = hey.getBoundingClientRect(); if (b.width) { const bgs: string[] = [];
    for (const fy of [.25, .6, .9]) for (const fx of [.05, .35, .65, .95]) bgs.push(skyAt((b.left + b.width * fx - sb.left) / sb.width, 1 - (b.top + b.height * fy - sb.top) / sb.height));
    /* it moves the same way as the name beside it, darker with a dark name and lighter with a light one, so the pair always reads as one */
    const nm = document.querySelector<HTMLElement>('.hero-title .t-name'), toward = nm && nm.dataset.ink === 'dark' ? '#4a1404' : '#ffe8d8';
    const worst = (c: string) => Math.min(...bgs.map(g => contrastH(c, g))), BASE = '#ff6b3d', cands: [number, string][] = [];
    for (let k = 0; k <= 12; k++) cands.push([k, lerpHex(BASE, toward, k / 12)]);
    let pick: string | null = null; for (const [, c] of cands) if (worst(c) >= 3.3) { pick = c; break; }
    if (!pick) pick = cands.reduce((a, c) => worst(c[1]) > worst(a[1]) ? c : a)[1];
    hey.parentElement!.style.setProperty('--hey-ink', pick);   /* on the head, so the orange rule under the name takes the same shade */
    const lighter = lumH(pick) > lumH(bgs[5]); hey.dataset.ink = lighter ? 'light' : 'dark'; } } }

/* ── the inner pages: elements that read as one share a colour: they carry the same data-zone, and the zone is judged over all of them together ── */
export function inkPage() { if (!S.PAGES_READY || S.PAGE === 'home' || !S.SW) return; const sb = sc().getBoundingClientRect(), pg = $('page-' + S.PAGE); if (!pg) return; const zones: Record<string, HTMLElement[]> = {};
  for (const e of pg.querySelectorAll<HTMLElement>('[data-zone]')) (zones[e.dataset.zone!] = zones[e.dataset.zone!] || []).push(e);
  for (const z in zones) { let li = 99, da = 99;
    /* on a phone the page scrolls, so every line passes over the whole band of sky above the land: judge against all of it */
    const band = innerWidth <= 900 ? (() => { const w = ([...pg.querySelectorAll<HTMLElement>('.pw')].find(e => e.getBoundingClientRect().width) || pg.querySelector('.pw')!).getBoundingClientRect(); return [{ left: w.left, width: w.width, top: sb.top + 110, bottom: sb.top + sb.height * .74 }]; })() : null;
    for (const e of (band || zones[z]) as any[]) { if (!band && e.checkVisibility && !e.checkVisibility({ visibilityProperty: true })) continue; const b = band ? e : e.getBoundingClientRect(), bot = Math.min(b.bottom, sb.top + sb.height * .74), top = Math.max(b.top, sb.top + 70); if (!b.width || bot <= top) continue;
      for (let fy = 0; fy <= 1; fy += .5) for (let fx = 0; fx <= 1; fx += .25) { const x = b.left + b.width * fx, y = top + (bot - top) * fy, bg = skyAt((x - sb.left) / sb.width, 1 - (y - sb.top) / sb.height);
        li = Math.min(li, contrastH(INK, bg)); da = Math.min(da, contrastH(DARK_INK, bg)); } }
    if (li === 99) continue; const k = li * 1.25 >= da ? 'light' : 'dark', c = k === 'light' ? li : da, boost = Math.max(0, Math.min(1, (6.5 - c) / 3)).toFixed(2);
    for (const e of zones[z]) { if (e.dataset.ink !== k) e.dataset.ink = k; e.style.setProperty('--ink-boost', boost); }
    if (z === 'body') { pg.style.setProperty('--haze-rgb', k === 'light' ? '20 6 32' : '255 244 236'); pg.style.setProperty('--haze-a', (+boost * (k === 'light' ? .4 : .36)).toFixed(3)); } } }
