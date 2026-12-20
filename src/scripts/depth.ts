/* ── depth. The land is built in layers, from the far ridges to the near bank. As the pointer moves, the far layers drift
   a few pixels against it while the near ground holds still, the way distant hills shift when you lean at a window. The
   bank the sign stands on never moves, so nothing slides under it. Each layer is its own composited element, so this is
   a transform per layer and nothing repaints ── */
import { S, FINE, reduce, settled } from './state';
import { LAND, type Land } from './scene/layers';
import { LANDS } from './scene/lands';
import { on } from './bus';

export function initDepth() {
  if (!FINE || reduce) return;
  const K = 12, KY = 4;
  let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0, last = 0, set: { g: SVGSVGElement; f: number }[] = [], onPage: string | null = null, land: Land | null = null, idleT = 0;
  /* how far each layer travels: nothing at the near bank (depth .85 and nearer), the most at the far ridges */
  const gather = () => { onPage = S.PAGE; const L = (LANDS as any)[S.PAGE];
    if (L && L.land) { land = L.land; set = land!.layers.map(g => ({ g, f: Math.max(0, (.85 - +g.dataset.depth!) / .75) })); }
    else { land = LAND.ridges!; const rs = land.layers.filter(g => !g.classList.contains('birds')); set = rs.map((g, i) => ({ g, f: 1 - i / Math.max(1, rs.length - 1) })); }
    for (const { g, f } of set) if (f && g.style.transform.includes('var(')) g.style.transform = ''; };
  const frame = (now: number) => { raf = 0; if (!settled()) return; const dt = Math.min(.05, (now - last) / 1000 || .016); last = now;
    if (onPage !== S.PAGE || set.some(({ g }) => !g.isConnected)) gather();
    const k = 1 - Math.exp(-dt * 3.2); cx += (tx - cx) * k; cy += (ty - cy) * k;
    for (const { g, f } of set) if (f) g.style.transform = `translate(${(-cx * K * f).toFixed(2)}px,${(-cy * KY * f).toFixed(2)}px)`;
    if (Math.abs(tx - cx) + Math.abs(ty - cy) > .002 && !document.hidden) raf = requestAnimationFrame(frame);
    else land?.moving(false); };
  const kick = () => { if (!raf) { last = performance.now(); land?.moving(true); clearTimeout(idleT); raf = requestAnimationFrame(frame); } };
  addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; kick(); }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { tx = ty = 0; kick(); });
  on('hash', kick);
}
