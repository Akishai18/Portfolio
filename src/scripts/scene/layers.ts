/* The composited layer host. The mockup drew each land as one <svg> with <g class="layer"> children, so every page pan and
   every pointer-depth frame repainted the whole scene. Here a land is a <div class="land"> holding one <svg class="layer">
   per depth, all sharing the same viewBox and preserveAspectRatio. The pan writes `translate` on each layer, the depth effect
   writes `transform` on the same elements (the two compose), and `will-change` is held only while a land is moving.
   Gradients, clip paths and masks live in a 0×0 <svg><defs> inside the land: url(#id) resolves document-wide. */
import { el, NS } from './util';

export type LandId = 'ridges' | 'gorge' | 'forest' | 'meadow' | 'cab';

export interface Land {
  id: LandId;
  root: HTMLDivElement;
  defs: SVGDefsElement;
  layers: SVGSVGElement[];
  /** add a layer <svg data-depth> on top of the ones so far. depth: 0 far … 1 near (the landing uses its old `speed`) */
  layer(depth: number, cls?: string): SVGSVGElement;
  /** the land's viewBox, applied to every layer now and later */
  readonly viewBox: string;
  setViewBox(vb: string): void;
  /** the "tilt": how far the land is let down for the words, in px, as a transform on the root */
  readonly dy: number;
  setDy(px: number, animate?: boolean): void;
  /** scene units → screen. rest: as if the land were not let down */
  ctm(opts?: { rest?: boolean }): DOMMatrix | null;
  show(on: boolean): void;
  readonly visible: boolean;
  /** hold will-change while the layers move */
  moving(on: boolean): void;
  /** remove every layer and def, for a rebuild */
  clear(): void;
}

export function createLand(id: LandId, root: HTMLDivElement): Land {
  let vb = root.dataset.viewbox || '0 0 1440 900', dy = 0;
  const defsSvg = el('svg', { class: 'land-defs', width: 0, height: 0, 'aria-hidden': 'true' }, root), defs = el('defs', {}, defsSvg);
  /* the measuring stick: an empty, invisible svg with the layers' box, viewBox and fit, that no pan, depth or entrance
     transform ever touches. The mockup measured its one outer <svg>, which held still while the <g> layers inside it moved;
     here every layer is an <svg> of its own, so getScreenCTM on a layer would read the layers' own motion as scene geometry
     (on first paint the entrance holds them 60px down, and the land would be sized for a ground 60px too low) */
  const ref = el('svg', { class: 'land-ref', viewBox: vb, preserveAspectRatio: 'xMidYMax slice', 'aria-hidden': 'true' }, root) as SVGSVGElement;
  const layers: SVGSVGElement[] = [];
  let moveT = 0;
  const land: Land = {
    id, root, defs, layers,
    layer(depth, cls) { const s = document.createElementNS(NS, 'svg'); s.setAttribute('class', 'layer' + (cls ? ' ' + cls : '')); s.dataset.depth = String(depth);
      s.setAttribute('viewBox', vb); s.setAttribute('preserveAspectRatio', 'xMidYMax slice'); s.setAttribute('aria-hidden', 'true'); root.appendChild(s); layers.push(s); return s; },
    get viewBox() { return vb; },
    setViewBox(v) { vb = v; ref.setAttribute('viewBox', v); for (const s of layers) s.setAttribute('viewBox', v); },
    get dy() { return dy; },
    setDy(px, animate = true) { dy = px || 0; root.style.transition = animate ? '' : 'none'; root.style.transform = dy ? `translateY(${dy.toFixed(1)}px)` : ''; },
    /* null until the land is built, as the mockup's svg was empty until then */
    ctm({ rest = false } = {}) { if (!layers.length || !ref.isConnected) return null; const m = ref.getScreenCTM(); if (!m || !rest) return m;
      /* the root's transform may still be easing toward dy: take out where it actually is now, not where it is going */
      const t = getComputedStyle(root).transform, cur = t && t !== 'none' ? new DOMMatrix(t).m42 : 0;
      return cur ? new DOMMatrix().translate(0, -cur).multiply(m) : m; },
    show(on) { root.style.visibility = on ? 'visible' : 'hidden'; },
    get visible() { return root.style.visibility !== 'hidden'; },
    moving(on) { clearTimeout(moveT); if (on) root.classList.add('moving'); else moveT = window.setTimeout(() => root.classList.remove('moving'), 400); },
    clear() { for (const s of layers) s.remove(); layers.length = 0; defs.replaceChildren(); },
  };
  return land;
}

/* every land is created once from its mount in Scene.astro; modules look them up here */
export const LAND: Partial<Record<LandId, Land>> = {};
export function mountLands() {
  for (const id of ['ridges', 'gorge', 'forest', 'meadow', 'cab'] as LandId[]) { const r = document.getElementById(id) as HTMLDivElement | null; if (r) LAND[id] = createLand(id, r); }
  return LAND as Record<LandId, Land>;
}
