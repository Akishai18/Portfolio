/* Shared mutable state. The mockup kept these as module-level `let`s in one closure;
   here every module reads and writes the same object, so the port stays mechanical. */

export type PageId = 'home' | 'about' | 'work' | 'projects' | 'milestones';
export type TimeMode = 'live' | 'cycle';

export type Palette = {
  'sky-zenith': string; 'sky-mid': string; 'sky-horizon': string; cloud: string; 'cloud-shade': string; orb: string;
  'ridge-1': string; 'ridge-2': string; 'ridge-3': string; 'ridge-4': string; 'ridge-5': string; ground: string; lake: string; link: string;
  stars: number; fog: number;
  [k: string]: string | number;
};

export const INK = '#f4f1fb';
export const DARK_INK = '#2b0b27';

export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const FINE = matchMedia('(hover:hover) and (pointer:fine)').matches;
export const isWide = () => matchMedia('(min-width:1101px)').matches;

export const root = document.documentElement;
export const body = document.body;
export const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T | null;

export const S = {
  /* the clock */
  hour: 0,
  manual: false,          // a ?t= override or a jump: the clock no longer follows the visitor
  mode: 'live' as TimeMode,
  dragging: false,        // the time panel's slider is being dragged
  P: null as unknown as Palette,
  SKYINK: INK,            // the ink the header takes from the top of the sky
  /* the scene box */
  SW: 0, SH: 0,           // the stars canvas (= the scene) in CSS px
  /* the sun and moon */
  ORB_K: 1,               // glow strength: 1 by day, the moon's lit fraction at night
  ORB_AMP: 410,           // how high the arc over the landing climbs (scene units above y 650), see fitOrb
  ORB_DX: 0, ORB_DY: 0,   // how far the orb is parked away from its natural place on an inner page
  /* pages */
  PAGE: 'home' as PageId,
  PAGES_READY: false,
  LAND_DY: 0,             // how far the current land is let down for the words
  heroBox: null as DOMRect | null,
};

export const PAGES: PageId[] = ['home', 'about', 'work', 'projects', 'milestones'];
export const TITLES: Record<PageId, string> = {
  home: 'Akishai, software engineer', about: 'About · Akishai', work: 'Work · Akishai', projects: 'Projects · Akishai', milestones: 'Milestones · Akishai',
};
export const TRAIL: Record<string, string> = { work: '#ff6b3d', projects: '#4cc8e6', milestones: '#ffcb52' };

export const settled = () => body.classList.contains('settled');
export const hero = () => $('lookout')!;
