/* The night's stars over the landing: a fixed field of small ones that come up with the dark, and now and then a shooting
   star. The pointer's light follows the hand over the hero from here too. */
import { S, reduce, $, hero } from '../state';
import { lumH } from '../color';
import { rng } from '../scene/util';
import { fitOrb } from './orb';
import { placeFar } from '../scene/ridges';

const sc = $('stars') as HTMLCanvasElement, ctx = sc.getContext('2d')!;

const r0 = rng(2026);
const bg = Array.from({ length: 220 }, () => ({ x: r0(), y: Math.pow(r0(), 1.6) * .6, r: .4 + r0() * .9, a: .15 + r0() * .5 }));

export function sizeStars() { const k = Math.min(devicePixelRatio, 2); S.SW = sc.clientWidth; S.SH = sc.clientHeight; sc.width = S.SW * k; sc.height = S.SH * k; ctx.setTransform(k, 0, 0, k, 0, 0);
  fitOrb(); placeFar(); }

export function drawStars() { const SW = S.SW, SH = S.SH; if (!SW) return; ctx.clearRect(0, 0, SW, SH); const A = Math.min(1, S.P.stars); if (A <= .01) return;
  ctx.fillStyle = '#eef4ff'; for (const s of bg) { ctx.globalAlpha = s.a * A * (s.y < .45 ? 1 : Math.max(0, 1 - (s.y - .45) * 5)); ctx.beginPath(); ctx.arc(s.x * SW, s.y * SH, s.r, 0, 7); ctx.fill(); }
  ctx.globalAlpha = 1; }

/* the hero's box is kept, not measured on every move: a measurement mid-slide would force a layout */
const heroAt = () => S.heroBox || (S.heroBox = hero().getBoundingClientRect());

export function initStars() {
  addEventListener('scroll', () => { S.heroBox = null; }, { passive: true, capture: true }); addEventListener('resize', () => { S.heroBox = null; });
  const h = hero(), light = $('cursor-light')!;
  h.addEventListener('pointermove', e => { const b = heroAt(); light.style.transform = `translate(${e.clientX - b.left}px,${e.clientY - b.top}px)`; });
  /* a shooting star now and then, deep in the night */
  const shoot = () => { if (reduce || S.P.stars < .6 || document.hidden || S.PAGE !== 'home') return; const r = rng(Date.now() & 0xffff), x0 = S.SW * (.45 + r() * .4), y0 = S.SH * (.05 + r() * .15), len = 160 + r() * 120, st = performance.now();
    const step = (now: number) => { const t = (now - st) / 750; drawStars(); if (t < 1) { const e = 1 - (1 - t) ** 3, x = x0 - e * len, y = y0 + e * len * .45, g = ctx.createLinearGradient(x, y, x + 70, y - 32);
      g.addColorStop(0, '#eef4ff'); g.addColorStop(1, 'transparent'); ctx.strokeStyle = g; ctx.globalAlpha = 1 - t; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 70, y - 32); ctx.stroke(); ctx.globalAlpha = 1; requestAnimationFrame(step); } else drawStars(); };
    requestAnimationFrame(step); };
  (function sched() { setTimeout(() => { shoot(); sched(); }, 45000 + Math.random() * 45000); })();
}
export { lumH };
