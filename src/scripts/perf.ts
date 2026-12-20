/* ── the scene's endless animations rest while they're out of view: a glint on the lake keeps nothing busy from Milestones ── */
export function initPerf() {
  { const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('zz', !e.isIntersecting)), { rootMargin: '120px' }), seen = new WeakSet<Element>();
    const scan = () => { for (const a of document.getAnimations()) { const t = a.effect && (a.effect as KeyframeEffect).target;
        if (!(t instanceof SVGElement) || seen.has(t) || !((a.effect as KeyframeEffect).getTiming().iterations === Infinity)) continue; seen.add(t); io.observe(t); } };
    addEventListener('load', () => setTimeout(scan, 1500)); addEventListener('hashchange', () => setTimeout(scan, 1800)); setInterval(scan, 15000); }

  /* once the landing is up and idle, fetch the photos the other pages will show */
  addEventListener('load', () => { const go = () => document.querySelectorAll<HTMLImageElement>('img[loading=lazy]').forEach(i => { i.loading = 'eager'; });
    ('requestIdleCallback' in window) ? (window as any).requestIdleCallback(() => setTimeout(go, 1200), { timeout: 4000 }) : setTimeout(go, 2500); });
}
