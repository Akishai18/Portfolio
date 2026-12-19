/* Colour maths in OKLab, ported from the mockup. Hex in, hex out. */

export const h2r = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
export const lin = (c: number) => c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4;
export const delin = (c: number) => c <= .0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - .055;

export const toLab = (h: string) => { const [r, g, b] = h2r(h).map(lin);
  const l = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459929 * b), m = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b), s = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b);
  return [.2104542553 * l + .7936177850 * m - .0040720468 * s, 1.9779984951 * l - 2.4285922050 * m + .4505937099 * s, .0259040371 * l + .7827717662 * m - .8086757660 * s]; };

export const fromLab = ([L, A, B]: number[]) => { const l = (L + .3963377774 * A + .2158037573 * B) ** 3, m = (L - .1055613458 * A - .0638541728 * B) ** 3, s = (L - .0894841775 * A - 1.2914855480 * B) ** 3;
  return '#' + [4.0767416621 * l - 3.3077115913 * m + .2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s, -.0041960863 * l - .7034186147 * m + 1.7076147010 * s]
    .map(c => Math.round(Math.min(1, Math.max(0, delin(Math.max(0, c)))) * 255).toString(16).padStart(2, '0')).join(''); };

export const lumH = (h: string) => { const [r, g, b] = h2r(h).map(lin); return .2126 * r + .7152 * g + .0722 * b; };
export const contrastH = (a: string, b: string) => { const x = lumH(a), y = lumH(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
/* straight across in OKLab */
export const mix = (a: string, b: string, t: number) => { const A = toLab(a), B = toLab(b); return fromLab(A.map((v, i) => v + (B[i] - v) * t)); };
/* keyframe blends travel round the hue wheel (OKLCH, short path) so chroma holds between phases instead of greying out */
export const hueStep = (a: string, b: string) => { const [, a1, b1] = toLab(a), [, a2, b2] = toLab(b); let dh = Math.atan2(b2, a2) - Math.atan2(b1, a1); if (dh > Math.PI) dh -= 2 * Math.PI; if (dh < -Math.PI) dh += 2 * Math.PI; return dh; };
/* painted wood, not a screen: cap the chroma */
export const capC = (h: string, c: number) => { const [L, A, B] = toLab(h), C = Math.hypot(A, B); return C <= c ? h : fromLab([L, A * c / C, B * c / C]); };
export const liftL = (h: string, l: number) => { const [L, A, B] = toLab(h); return L >= l ? h : fromLab([l, A, B]); };
export const mixLCH = (a: string, b: string, t: number) => { const [L1, a1, b1] = toLab(a), [L2, a2, b2] = toLab(b), C1 = Math.hypot(a1, b1), C2 = Math.hypot(a2, b2);
  let h1 = Math.atan2(b1, a1), h2 = Math.atan2(b2, a2); if (C1 < .02) h1 = h2; if (C2 < .02) h2 = h1;
  let dh = h2 - h1; if (dh > Math.PI) dh -= 2 * Math.PI; if (dh < -Math.PI) dh += 2 * Math.PI;
  const L = L1 + (L2 - L1) * t, C = C1 + (C2 - C1) * t, h = h1 + dh * t; return fromLab([L, C * Math.cos(h), C * Math.sin(h)]); };
/* earth colours (signs, timber, painted wood): a swing of more than a quarter turn goes straight across in OKLab, through a quiet
   neutral, instead of round the wheel, so morning's brick doesn't pass through olive on its way to noon's green */
export const mixEarth = (a: string, b: string, t: number) => Math.abs(hueStep(a, b)) > Math.PI / 2 ? mix(a, b, t) : mixLCH(a, b, t);
/* plain sRGB lerp, for predicting the shader's gradient */
export const lerpHex = (a: string, b: string, t: number) => { const A = h2r(a), B = h2r(b); return '#' + A.map((v, i) => Math.round((v + (B[i] - v) * t) * 255).toString(16).padStart(2, '0')).join(''); };
export const sstep = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
