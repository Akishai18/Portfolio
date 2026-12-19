/* ── the pointer: a slim arrowhead drawn for the site, chalk white, in the trail's colour over anything you can click.
   It is the system cursor, so it never lags ── */
import { S, FINE, root, hero } from '../state';
import { on } from '../bus';

const TINT: Record<string, string> = { work: '#ff6b3d', projects: '#4cc8e6', milestones: '#ffcb52' }, tint = () => TINT[S.PAGE] || '#ff6b3d';
const arrow = (f: string) => 'url("data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M5 4.2 5.6 20.3l4.1-4.1 6.5-.4z" fill="#0e0a1a" fill-opacity=".3"/><path d="M4.2 3 4.8 19.2l4.1-4.1 6.6-.4z" fill="${f}" stroke="#1b1224" stroke-width="1.3" stroke-linejoin="round"/></svg>`) + '") 4 3';
export const paintCursor = () => { root.style.setProperty('--cur', arrow('#fbf7ee') + ', auto'); root.style.setProperty('--cur-hot', arrow(tint()) + ', pointer'); };

export function initCursor() { paintCursor(); on('page', () => setTimeout(paintCursor, 60)); on('hash', () => setTimeout(paintCursor, 60)); }

/* ── the sky answers too: the arrow takes the sun's or moon's colour ── */
const ARROW = (c: string) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M4.4 3.8V19.8L8.6 15.9L11.4 21.8L14.1 20.6L11.3 14.8H17Z" fill="#000" fill-opacity=".32"/><path d="M3.4 2.4V18.4L7.6 14.5L10.4 20.4L13.1 19.2L10.3 13.4H16Z" fill="${c}" stroke="#16131f" stroke-width="1.4" stroke-linejoin="round"/></svg>`)}") 3 2, auto`;
let skyArrow: string | undefined;
export function tintSky() { if (!FINE || !S.P) return; const h = hero(); if (!h) return; const c = S.P.stars > .45 ? '#e8f1ff' : S.P.stars > .15 ? '#ffd9a8' : '#ffd36b'; if (c !== skyArrow) { skyArrow = c; h.style.cursor = ARROW(c); } }
