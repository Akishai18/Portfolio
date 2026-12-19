/* State the landing's pieces share: the ridge functions by layer id, and the handles the mockup kept as globals. */
import type { Land } from '../layers';

export type RidgeLayer = { id: number; base: number; amp: number; freq: number; seed: number; fill: string; speed: number; pine: number[] | null; bumps: number[][]; plateau?: { h: number; x0: number; x1: number } };
export type Ground = { L: RidgeLayer; f: (x: number) => number; ridgeEl: SVGPathElement; pinesEl: SVGPathElement; wide: boolean | 'open'; k?: number; drawn?: boolean; anim?: number };

/* y of each ridge at x, by layer id (1 far … 6 the near ground); 2 is the mountain's skyline once it's carved */
export const fns: Record<number, (x: number) => number> = {};

export const R = {
  land: null as Land | null,
  defs: null as SVGDefsElement | null,   // the landing's shared <defs>; url(#id) resolves document-wide
  GROUND: null as Ground | null,         // the near hill, redrawn when the layout changes
  BLUFF: null as SVGGElement | null,     // the near cliff's group, redrawn from the title's position
  MTN: null as any,                      // the carved mountain's faces, relit as the sun moves
  gen: 0,                                // bumps on every rebuild so old loops can stop
};
