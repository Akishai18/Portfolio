/* every page but home has its own land. Each knows where its sky ends (sky: the viewBox y the words should stay above),
   where the sun or moon hides on it (orbX / park), and where to centre a narrow crop (cx) */
import type { Land } from './layers';
import { LAND } from './layers';
import { hero } from '../state';
import { orbFollow } from '../sky/orb';
import { buildGorge, gorgeLight } from './gorge';
import { buildForest, forestLight } from './forest';
import { buildCab, cabLight } from './cab';
import { buildMeadow, meadowLight } from './meadow';

export type LandMeta = {
  land: Land; cx: number; sky: number;
  park?: [number, number]; orbX?: (o: { x: number }) => number; ground?: (x: number) => number; rail?: number;
  TX?: number; ropeAt?: [number, number];
  faces?: any[]; tint?: any[]; rims?: { L: any[]; R: any[] }; shafts?: any;
  lake?: SVGElement; boat?: SVGGElement; boatX: number | null; boatY: number | null;
  [k: string]: any;
};

export const LANDS = {} as Record<'work' | 'projects' | 'about' | 'milestones', LandMeta>;

/* call once, after mountLands() */
export function initLands() {
  LANDS.work = { land: LAND.gorge!, cx: 728, sky: 636, park: [64, 1392], boatX: null, boatY: null };
  LANDS.projects = { land: LAND.forest!, cx: 720, sky: 690, orbX: o => o.x < 1040 ? -40 : 1500, boatX: null, boatY: null };
  LANDS.about = { land: LAND.meadow!, cx: 640, sky: 700, ground: x => 846 - 16 * Math.tanh((x - 820) / 160) + 5 * Math.sin(x / 80 + 1) + 3 * Math.sin(x / 29), park: [22, 1428], boatX: null, boatY: null };
  LANDS.milestones = { land: LAND.cab!, cx: 720, sky: 588, rail: 690, orbX: o => o.x, boatX: null, boatY: null };
  return LANDS;
}

/* a land fills the hero itself (the scene box may run on below it for the home view's sake, see frameScene); on a tall
   narrow screen it crops in around its own middle */
export function fitLandSvg(L: LandMeta) { const r = L.land.root; r.style.height = hero().getBoundingClientRect().height.toFixed(0) + 'px'; const b = r.getBoundingClientRect(), a = b.width / Math.max(1, b.height);
  if (a < 1.2) { const vw = Math.min(1440, Math.max(520, 900 * a)); L.land.setViewBox(`${(L.cx - vw / 2).toFixed(1)} 0 ${vw.toFixed(1)} 900`); }
  else L.land.setViewBox('0 0 1440 900'); }
export function fitLands() { for (const k in LANDS) fitLandSvg(LANDS[k]); }
export function landsLight() { if (!LANDS.work) return; gorgeLight(); forestLight(); cabLight(); meadowLight(); orbFollow(); }
export function buildAllLands() { buildGorge(); buildForest(); buildCab(); buildMeadow(); fitLands(); }
