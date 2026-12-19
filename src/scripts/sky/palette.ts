/* Time → palette. Keyframes come from handoff/tokens.json; the blend is the mockup's. */
import { sky } from '../../../handoff/tokens.json';
import { mix, mixLCH, mixEarth, capC, liftL, toLab, fromLab } from '../color';
import { INK, S, type Palette } from '../state';

export const KEYS = sky.keys as Record<string, Palette>;
export const STOPS = sky.stops as [number, string][];

export function paletteAt(h: number): Palette {
  h = ((h % 24) + 24) % 24;
  for (let i = 0; i < STOPS.length - 1; i++) { const [ha, a] = STOPS[i], [hb, b] = STOPS[i + 1];
    if (h >= ha && h <= hb) { let t = hb === ha ? 0 : (h - ha) / (hb - ha); t = t * t * (3 - 2 * t); const A = KEYS[a], B = KEYS[b], p: any = {};
      for (const k in A) p[k] = typeof A[k] === 'number' ? (A[k] as number) + ((B[k] as number) - (A[k] as number)) * t : mixLCH(A[k] as string, B[k] as string, t);
      for (const n of [2, 3, 4]) p['earth-' + n] = mixEarth(A['ridge-' + n] as string, B['ridge-' + n] as string, t);
      const g = p.ground; p.ink = INK; p['ink-muted'] = mix(INK, g, .30); p['ink-faint'] = mix(INK, g, .40); p.surface = mix(g, '#ffffff', .07);
      p.sign = capC(mix(g, p['earth-4'], .5), .095); p['sign-ink'] = mix(p['ridge-1'], INK, .5);
      /* the boards carry the hour's colour on a quiet, cool slate a shade darker than the rest; the lettering never dims below moonlight */
      { const [Lw, aw, bw] = toLab(mix(mix(g, p['earth-4'], .14), '#000000', .12));
        p['bg-work'] = fromLab([Lw, aw * .15 - .0047, bw * .15 - .0174]);
        p['bg-projects'] = fromLab([Lw - .03, aw * .15 - .0047, bw * .15 - .0174]);
        p['bg-milestones'] = fromLab([Lw - .055, aw * .15 - .0047, bw * .15 - .0174]);
        p['bg-lately'] = fromLab([Lw - .075, aw * .15 - .0047, bw * .15 - .0174]);
        p['bg-lake'] = fromLab([Lw - .09, aw * .15 - .0047, bw * .15 - .0174]);
        p.sign = liftL(p.sign, Lw + .15); } p['sign-ink'] = liftL(p['sign-ink'], .85); p.tower = mix(p['ridge-5'], g, .3); p.focus = p.link;
      p['ridge-2-shade'] = mix(p['ridge-2'], p['ridge-4'], .32); p['ridge-2-light'] = mix(p['ridge-2'], p['ridge-1'], .5);
      p.smoke = mix(mix(p['sky-horizon'], '#ffffff', .3), p['ridge-1'], .3); if (typeof p.stars === 'number') p.smoke = mix(p.smoke, p['ridge-2'], .5 * Math.min(1, p.stars));
      p['smoke-shade'] = mix(p.smoke, p['ridge-2'], .3); p.snow = mix(p['ridge-1'], '#ffffff', .55); p['snow-shade'] = mix(p.snow, p['ridge-2-shade'], .5); return p; } }
  return KEYS.night;
}

export const phaseName = (h: number) => h < 4.6 || h >= 20.4 ? 'Night' : h < 6.2 ? 'Dawn' : h < 7.9 ? 'Sunrise' : h < 10.4 ? 'Morning' : h < 13 ? 'Noon' : h < 15.5 ? 'Afternoon' : h < 17.7 ? 'Golden hour' : 'Dusk';
export const fmtTime = (h: number) => { const m = Math.round(h * 60) % 1440; const d = new Date(2026, 0, 1, Math.floor(m / 60), m % 60); return new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' }).format(d); };
export const nowHours = () => { const d = new Date(); return d.getHours() + d.getMinutes() / 60; };
export const isDay = (h: number) => h >= 6 && h <= 19.5;

const q = new URLSearchParams(location.search);
export const T_PARAM = q.get('t');
/* the clock sets the sky; the calendar sets the mountain. ?date=2026-07-15 previews another day. */
export const SCENE_DATE = (() => { const d = q.get('date') ? new Date(q.get('date') + 'T12:00:00') : new Date(); return isNaN(+d) ? new Date() : d; })();
export const SNOW = (() => { const d = SCENE_DATE, t = (+d - +new Date(d.getFullYear(), 0, 1)) / 864e5, k = (x: number) => x * x * (3 - 2 * x);
  if (t >= 152 && t < 274) return 0; if (t >= 274) return t >= 344 ? 1 : k((t - 274) / 70); if (t < 69) return 1; return 1 - k((t - 69) / 83); })(); // full Dec 10 to Mar 10, gone Jun to Sep
export const MOON_F = ((((+SCENE_DATE - Date.UTC(2000, 0, 6, 18, 14)) / 864e5) % 29.530588853) + 29.530588853) % 29.530588853 / 29.530588853; // 0 new, .5 full
export const MOON_K = (1 - Math.cos(2 * Math.PI * MOON_F)) / 2; // lit fraction
export const MOON_NAME = MOON_F < .034 || MOON_F > .966 ? 'new' : MOON_F < .216 ? 'waxing crescent' : MOON_F < .284 ? 'first quarter' : MOON_F < .466 ? 'waxing gibbous' : MOON_F < .534 ? 'full' : MOON_F < .716 ? 'waning gibbous' : MOON_F < .784 ? 'last quarter' : 'waning crescent';
/* the dark part of the moon: limb on the unlit side, then the terminator (an ellipse) back to the top */
export function moonShadow(cx: number, cy: number, r: number, f: number) { const waxing = f < .5, crescent = f < .25 || f > .75, rx = (r * Math.abs(Math.cos(2 * Math.PI * f))).toFixed(2), T = `${cx.toFixed(1)} ${(cy - r).toFixed(1)}`, B = `${cx.toFixed(1)} ${(cy + r).toFixed(1)}`;
  return `M${T}A${r} ${r} 0 0 ${waxing ? 0 : 1} ${B}A${rx} ${r} 0 0 ${waxing ? (crescent ? 0 : 1) : (crescent ? 1 : 0)} ${T}Z`; }

/* initial clock: a ?t= override, else the visitor's time; the mode is remembered like a theme */
S.hour = T_PARAM !== null ? +T_PARAM : nowHours(); S.manual = T_PARAM !== null; S.P = paletteAt(S.hour);
S.mode = (() => { const m = q.get('mode'); if (m === 'cycle' || m === 'live') return m; try { return localStorage.getItem('scene-mode') === 'cycle' ? 'cycle' : 'live'; } catch { return 'live'; } })();
