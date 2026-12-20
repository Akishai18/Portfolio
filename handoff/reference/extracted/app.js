/* ===== <script> block 1 of 4 (in document order) ===== */
document.documentElement.classList.add("tabs")

/* ===== <script> block 2 of 4 (in document order) ===== */
{
const KEYS = {"night": {"sky-zenith": "#020b2e", "sky-mid": "#0a2a6e", "sky-horizon": "#0b3f8f", "cloud": "#3aa9dc", "cloud-shade": "#14569e", "orb": "#eef8fb", "ridge-1": "#1a5cb8", "ridge-2": "#0d3c8a", "ridge-3": "#3b1366", "ridge-4": "#2a0b52", "ridge-5": "#180536", "ground": "#07032a", "lake": "#2fd3e6", "link": "#7fdcff", "stars": 1, "fog": 0.12}, "dawn": {"sky-zenith": "#2a2466", "sky-mid": "#8a5c9e", "sky-horizon": "#f7b49a", "cloud": "#ffd3c0", "cloud-shade": "#a76f98", "orb": "#fff0e0", "ridge-1": "#c98fa6", "ridge-2": "#a8678f", "ridge-3": "#7d4479", "ridge-4": "#552a63", "ridge-5": "#33184a", "ground": "#1a0c2e", "lake": "#ffd6c8", "link": "#ffc9a8", "stars": 0.3, "fog": 0.5}, "sunrise": {"sky-zenith": "#f2b9a4", "sky-mid": "#f9d3bd", "sky-horizon": "#fde5d3", "cloud": "#fff4ec", "cloud-shade": "#f2c0aa", "orb": "#fff6e6", "ridge-1": "#f3a07f", "ridge-2": "#ea7b56", "ridge-3": "#d4524a", "ridge-4": "#a8344d", "ridge-5": "#6e2045", "ground": "#2a0e2c", "lake": "#ffe6d8", "link": "#ffc99a", "stars": 0, "fog": 0.3}, "morning": {"sky-zenith": "#f3d48c", "sky-mid": "#f8e3ad", "sky-horizon": "#fcf0d2", "cloud": "#fffaf0", "cloud-shade": "#f1d3a0", "orb": "#fffbea", "ridge-1": "#f2b35a", "ridge-2": "#ec9437", "ridge-3": "#d9682e", "ridge-4": "#a9412f", "ridge-5": "#5e2233", "ground": "#26101f", "lake": "#fff4da", "link": "#ffd27a", "stars": 0, "fog": 0.25}, "noon": {"sky-zenith": "#a9dcc9", "sky-mid": "#cfeadb", "sky-horizon": "#eef6e2", "cloud": "#ffffff", "cloud-shade": "#cfe3d3", "orb": "#fffdf0", "ridge-1": "#e8c879", "ridge-2": "#e3ad4f", "ridge-3": "#9aa252", "ridge-4": "#4f7e5d", "ridge-5": "#24504f", "ground": "#0f2129", "lake": "#e9fbf4", "link": "#f6d27a", "stars": 0, "fog": 0.12}, "afternoon": {"sky-zenith": "#f8c9a8", "sky-mid": "#fcdcc2", "sky-horizon": "#fee9d7", "cloud": "#fff6ee", "cloud-shade": "#f6cfb4", "orb": "#fffaf0", "ridge-1": "#f6a062", "ridge-2": "#f07a3c", "ridge-3": "#dc4f36", "ridge-4": "#b22d3e", "ridge-5": "#6e1b3e", "ground": "#2b0d2b", "lake": "#fff0e2", "link": "#ffc690", "stars": 0, "fog": 0.12}, "golden": {"sky-zenith": "#9c3f62", "sky-mid": "#e8795e", "sky-horizon": "#ffc98a", "cloud": "#ffd2a0", "cloud-shade": "#c0607a", "orb": "#ffe2a4", "ridge-1": "#e9705a", "ridge-2": "#cf4552", "ridge-3": "#a52d52", "ridge-4": "#6f1f4d", "ridge-5": "#43153d", "ground": "#200a28", "lake": "#ffd2a8", "link": "#ffd27a", "stars": 0.05, "fog": 0.3}, "dusk": {"sky-zenith": "#4532b0", "sky-mid": "#9b7fe0", "sky-horizon": "#f4cad8", "cloud": "#ff8fb0", "cloud-shade": "#4a3a96", "orb": "#fff4f0", "ridge-1": "#a291ec", "ridge-2": "#6d55dc", "ridge-3": "#4f31b0", "ridge-4": "#34197e", "ridge-5": "#1f0d55", "ground": "#110838", "lake": "#e6d4ff", "link": "#ffc4e0", "stars": 0.55, "fog": 0.28}};
const root = document.documentElement, body = document.body;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ── colour (OKLab) ── */
const h2r = h => [1,3,5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
const lin = c => c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4, delin = c => c <= .0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - .055;
const toLab = h => { const [r, g, b] = h2r(h).map(lin);
  const l = Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b), m = Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b), s = Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b);
  return [.2104542553*l+.7936177850*m-.0040720468*s, 1.9779984951*l-2.4285922050*m+.4505937099*s, .0259040371*l+.7827717662*m-.8086757660*s]; };
const fromLab = ([L, A, B]) => { const l = (L+.3963377774*A+.2158037573*B)**3, m = (L-.1055613458*A-.0638541728*B)**3, s = (L-.0894841775*A-1.2914855480*B)**3;
  return '#' + [4.0767416621*l-3.3077115913*m+.2309699292*s, -1.2684380046*l+2.6097574011*m-.3413193965*s, -.0041960863*l-.7034186147*m+1.7076147010*s]
    .map(c => Math.round(Math.min(1, Math.max(0, delin(Math.max(0, c)))) * 255).toString(16).padStart(2, '0')).join(''); };
const lumH = h => { const [r, g, b] = h2r(h).map(lin); return .2126 * r + .7152 * g + .0722 * b; };
const contrastH = (a, b) => { const x = lumH(a), y = lumH(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
const mix = (a, b, t) => { const A = toLab(a), B = toLab(b); return fromLab(A.map((v, i) => v + (B[i] - v) * t)); };
/* keyframe blends travel round the hue wheel (OKLCH, short path) so chroma holds between phases instead of greying out */
const hueStep = (a, b) => { const [, a1, b1] = toLab(a), [, a2, b2] = toLab(b); let dh = Math.atan2(b2, a2) - Math.atan2(b1, a1); if (dh > Math.PI) dh -= 2 * Math.PI; if (dh < -Math.PI) dh += 2 * Math.PI; return dh; };
/* the descent's paint (sections, signs) takes the ridge colours too, but a swing of more than a quarter turn goes straight across in OKLab,
   through a quiet neutral, instead of round the wheel: morning's brick to noon's green would otherwise pass through olive while the ground
   beside it passes through navy, and the boards would clash with their own sections for an hour each side of noon */
const capC = (h, c) => { const [L, A, B] = toLab(h), C = Math.hypot(A, B); return C <= c ? h : fromLab([L, A * c / C, B * c / C]); }; // painted wood, not a screen
const liftL = (h, l) => { const [L, A, B] = toLab(h); return L >= l ? h : fromLab([l, A, B]); };
const mixEarth = (a, b, t) => Math.abs(hueStep(a, b)) > Math.PI / 2 ? mix(a, b, t) : mixLCH(a, b, t);
const mixLCH = (a, b, t) => { const [L1, a1, b1] = toLab(a), [L2, a2, b2] = toLab(b), C1 = Math.hypot(a1, b1), C2 = Math.hypot(a2, b2);
  let h1 = Math.atan2(b1, a1), h2 = Math.atan2(b2, a2); if (C1 < .02) h1 = h2; if (C2 < .02) h2 = h1;
  let dh = h2 - h1; if (dh > Math.PI) dh -= 2 * Math.PI; if (dh < -Math.PI) dh += 2 * Math.PI;
  const L = L1 + (L2 - L1) * t, C = C1 + (C2 - C1) * t, h = h1 + dh * t; return fromLab([L, C * Math.cos(h), C * Math.sin(h)]); };

/* ── time → palette ── */
const STOPS = [[0,'night'],[4.6,'night'],[5.6,'dawn'],[6.8,'sunrise'],[9,'morning'],[11.75,'noon'],[14.25,'afternoon'],[16.75,'golden'],[18.6,'dusk'],[20.4,'night'],[24,'night']];
const INK = '#f4f1fb'; let SKYINK = INK;
function paletteAt(h) {
  h = ((h % 24) + 24) % 24;
  for (let i = 0; i < STOPS.length - 1; i++) { const [ha, a] = STOPS[i], [hb, b] = STOPS[i + 1];
    if (h >= ha && h <= hb) { let t = hb === ha ? 0 : (h - ha) / (hb - ha); t = t * t * (3 - 2 * t); const A = KEYS[a], B = KEYS[b], p = {};
      for (const k in A) p[k] = typeof A[k] === 'number' ? A[k] + (B[k] - A[k]) * t : mixLCH(A[k], B[k], t);
      for (const n of [2, 3, 4]) p['earth-' + n] = mixEarth(A['ridge-' + n], B['ridge-' + n], t);
      const g = p.ground; p.ink = INK; p['ink-muted'] = mix(INK, g, .30); p['ink-faint'] = mix(INK, g, .40); p.surface = mix(g, '#ffffff', .07);
      p.sign = capC(mix(g, p['earth-4'], .5), .095); p['sign-ink'] = mix(p['ridge-1'], INK, .5);
      /* the boards carry the hour's colour; the Work section's ground gives it up for a quiet, cool slate a shade darker than the rest,
         and every board stands a clear step lighter than it. Warm paint on cool ground, the way 10:30 in the morning looked best.
         The lettering never dims below moonlight */
      { const [Lw, aw, bw] = toLab(mix(mix(g, p['earth-4'], .14), '#000000', .12));
        p['bg-work'] = fromLab([Lw, aw * .15 - .0047, bw * .15 - .0174]); // the hour's ground, nearly drained to a cool slate
        p['bg-projects'] = fromLab([Lw - .03, aw * .15 - .0047, bw * .15 - .0174]); // a step deeper down the trail, so its treeline shows against Work's
        p['bg-milestones'] = fromLab([Lw - .055, aw * .15 - .0047, bw * .15 - .0174]); // and another below Projects
        p['bg-lately'] = fromLab([Lw - .075, aw * .15 - .0047, bw * .15 - .0174]); // and the last before the lake
        p['bg-lake'] = fromLab([Lw - .09, aw * .15 - .0047, bw * .15 - .0174]); // the shore
        p.sign = liftL(p.sign, Lw + .15); } p['sign-ink'] = liftL(p['sign-ink'], .85); p.tower = mix(p['ridge-5'], g, .3); p.focus = p.link;
      p['ridge-2-shade'] = mix(p['ridge-2'], p['ridge-4'], .32); p['ridge-2-light'] = mix(p['ridge-2'], p['ridge-1'], .5);
      p.smoke = mix(mix(p['sky-horizon'], '#ffffff', .3), p['ridge-1'], .3); if (typeof p.stars === 'number') p.smoke = mix(p.smoke, p['ridge-2'], .5 * Math.min(1, p.stars));
      p['smoke-shade'] = mix(p.smoke, p['ridge-2'], .3); p.snow = mix(p['ridge-1'], '#ffffff', .55); p['snow-shade'] = mix(p.snow, p['ridge-2-shade'], .5); return p; } }
}
const phaseName = h => h < 4.6 || h >= 20.4 ? 'Night' : h < 6.2 ? 'Dawn' : h < 7.9 ? 'Sunrise' : h < 10.4 ? 'Morning' : h < 13 ? 'Noon' : h < 15.5 ? 'Afternoon' : h < 17.7 ? 'Golden hour' : 'Dusk';
const fmtTime = h => { const m = Math.round(h * 60) % 1440; const d = new Date(2026, 0, 1, Math.floor(m / 60), m % 60); return new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' }).format(d); };
const nowHours = () => { const d = new Date(); return d.getHours() + d.getMinutes() / 60; };
const param = new URLSearchParams(location.search).get('t');
let hour = param !== null ? +param : nowHours(), manual = param !== null, P = paletteAt(hour), dragging = false;
/* the clock sets the sky; the calendar sets the mountain. ?date=2026-07-15 previews another day. */
const SCENE_DATE = (() => { const q = new URLSearchParams(location.search).get('date'), d = q ? new Date(q + 'T12:00:00') : new Date(); return isNaN(d) ? new Date() : d; })();
const SNOW = (() => { const d = SCENE_DATE, t = (d - new Date(d.getFullYear(), 0, 1)) / 864e5, k = x => x * x * (3 - 2 * x);
  if (t >= 152 && t < 274) return 0; if (t >= 274) return t >= 344 ? 1 : k((t - 274) / 70); if (t < 69) return 1; return 1 - k((t - 69) / 83); })(); // full Dec 10 to Mar 10, gone Jun to Sep
const MOON_F = ((((SCENE_DATE - Date.UTC(2000, 0, 6, 18, 14)) / 864e5) % 29.530588853) + 29.530588853) % 29.530588853 / 29.530588853; // 0 new, .5 full
const MOON_K = (1 - Math.cos(2 * Math.PI * MOON_F)) / 2; // lit fraction
const MOON_NAME = MOON_F < .034 || MOON_F > .966 ? 'new' : MOON_F < .216 ? 'waxing crescent' : MOON_F < .284 ? 'first quarter' : MOON_F < .466 ? 'waxing gibbous' : MOON_F < .534 ? 'full' : MOON_F < .716 ? 'waning gibbous' : MOON_F < .784 ? 'last quarter' : 'waning crescent';
let ORB_K = 1, lakeMoon = null; const SNOW_EDGE = []; // the snow cap's lower edge, reused by the lake's far shore // orb glow strength: 1 by day, by the moon's lit fraction at night
/* the dark part of the moon: limb on the unlit side, then the terminator (an ellipse) back to the top */
function moonShadow(cx, cy, r, f) { const waxing = f < .5, crescent = f < .25 || f > .75, rx = (r * Math.abs(Math.cos(2 * Math.PI * f))).toFixed(2), T = `${cx.toFixed(1)} ${(cy - r).toFixed(1)}`, B = `${cx.toFixed(1)} ${(cy + r).toFixed(1)}`;
  return `M${T}A${r} ${r} 0 0 ${waxing ? 0 : 1} ${B}A${rx} ${r} 0 0 ${waxing ? (crescent ? 0 : 1) : (crescent ? 1 : 0)} ${T}Z`; }
/* time mode: 'live' follows the visitor's clock; 'cycle' turns one slow day every few minutes. Remembered like a theme. */
let mode = (() => { const q = new URLSearchParams(location.search).get('mode'); if (q === 'cycle' || q === 'live') return q; try { return localStorage.getItem('scene-mode') === 'cycle' ? 'cycle' : 'live'; } catch (e) { return 'live'; } })();

/* ── seeded noise ── */
const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const noise1 = seed => { const r = rng(seed), g = Array.from({ length: 512 }, () => r() * 2 - 1);
  return x => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f), a = g[i & 511] * f, b = g[(i + 1) & 511] * (f - 1); return (a + (b - a) * u) * 2; }; };
const fbm1 = (n, x, o = 5) => { let v = 0, a = .5, f = 1; for (let i = 0; i < o; i++) { v += a * n(x * f); f *= 2.1; a *= .5; } return v; };

/* ── ridges + forest + lookout ── */
const W = 1440, H = 900, NS = 'http://www.w3.org/2000/svg', TOWER_X = 1130;
/* ── the tower's setting. 'forest' (B): the tower stands in a stand of tall pines, and a second lookout sits far off on the
   ridge. 'plain' (A): the same tower in the open valley. Change the default here, or try either with ?scene=a / ?scene=b ── */
const optPick = key => { const q = (new URLSearchParams(location.search).get(key) || '').toLowerCase(); if (q) return q; try { return localStorage.getItem('lookout-' + key) || ''; } catch (e) { return ''; } },
  SCENE = (() => { const q = optPick('scene'); return q === 'a' || q === 'plain' ? 'plain' : 'forest'; })(),
  TOWER_OPTS = { s: 1, yaw: 34, pitch: 7 };
const svg = document.getElementById('ridges');
const STYLED = ['fill', 'stroke', 'stop-color'];
const el = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); let st = attrs.style || '';
  for (const k in attrs) { if (k === 'style') continue; const v = String(attrs[k]); if (STYLED.includes(k) && v.includes('(') && !v.startsWith('url(')) st += `;${k}:${v}`; else e.setAttribute(k, v); }
  if (st) e.setAttribute('style', st); parent && parent.appendChild(e); return e; };
// static inline SVG: move var()/color-mix() paints into style so every browser resolves them
document.querySelectorAll('[fill*="("],[stroke*="("]').forEach(n => { for (const k of ['fill', 'stroke']) { const v = n.getAttribute(k); if (v && v.includes('(') && !v.startsWith('url(')) { n.style.setProperty(k, v); n.removeAttribute(k); } } });
/* wide screens write the intro on a near hillside that fitHill() sizes to the copy; narrow ones stack the intro below the scene and keep the
   original round hill. The mode is checked on every layout, not once: an artifact panel often opens narrow and is then widened. */
const isWide = () => matchMedia('(min-width:1101px)').matches;
const HILL = { wide: [[60, -30, 420], [1420, -120, 170]], narrow: [[300, -300, 760], [1420, -120, 170]] };
const LAYERS = [
  { id: 1, base: 575, amp: 40, freq: 1/140, seed: 11, fill: 'ridge-1', speed: .15, pine: [4, 3, 9],    bumps: [[300, -30, 200], [1250, -60, 180]] },
  { id: 2, base: 612, amp: 30, freq: 1/200, seed: 23, fill: 'ridge-2', speed: .25, pine: null,         bumps: [[860, -300, 230], [640, -60, 150], [1050, -90, 160]] },
  { id: 3, base: 655, amp: 22, freq: 1/170, seed: 37, fill: 'ridge-3', speed: .40, pine: [9, 4, 12],   bumps: [[160, -30, 160]] },
  { id: 4, base: 700, amp: 26, freq: 1/150, seed: 51, fill: 'ridge-4', speed: .60, pine: [15, 5, 18],  bumps: [[1280, -40, 200]] },
  { id: 5, base: 752, amp: 26, freq: 1/140, seed: 61, fill: 'ridge-5', speed: .80, pine: [26, 6, 24],  bumps: [] },
  { id: 6, base: 836, amp: 16, freq: 1/130, seed: 67, fill: 'ground',  speed: 1.0, pine: [58, 10, 40], bumps: isWide() ? HILL.wide : HILL.narrow,
    plateau: { h: isWide() && document.querySelector('.hero-intro') ? 260 : 0, x0: 780, x1: 1100 } }, // the near hillside the intro is written on; fitHill() sizes it to the copy
];
const ridgeY = L => { const n = noise1(L.seed); return x => { let y = L.base + fbm1(n, x * L.freq) * L.amp;
  for (const [bx, by, bw] of L.bumps) { const d = (x - bx) / bw; y += by * Math.exp(-d * d * 2.2) * (1 + .1 * Math.abs(fbm1(n, x / 40))); }
  if (L.plateau) { const { h, x0, x1 } = L.plateau, u = Math.min(1, Math.max(0, (x - x0) / (x1 - x0))); y -= h * (1 - u * u * (3 - 2 * u)); } return y; }; };
const ridgeD = f => { let d = `M0 ${H + 400}L0 ${f(0).toFixed(1)}`; for (let x = 0; x <= W; x += 6) d += `L${x} ${f(x).toFixed(1)}`; return d + `L${W} ${H + 400}Z`; };
const pinesD = (L, f, kx = () => 1) => { const [ph, gapMin, gapVar] = L.pine, r = rng(L.seed * 7); let x = -10, pd = '';
  while (x < W + 10) { const h = ph * (.7 + r() * .9) * kx(x), w = h * (.34 + r() * .1); if (r() > .12) pd += pine(+x.toFixed(1), +(f(x) + 4).toFixed(1), +h.toFixed(1), +w.toFixed(1)); x += gapMin + r() * gapVar; }
  return pd; };
let GROUND = null;
const pine = (x, y, h, w) => `M${x} ${y-h}L${x+w*.3} ${y-h*.66}L${x+w*.13} ${y-h*.66}L${x+w*.44} ${y-h*.36}L${x+w*.2} ${y-h*.36}L${x+w*.6} ${y+2}L${x-w*.6} ${y+2}L${x-w*.2} ${y-h*.36}L${x-w*.44} ${y-h*.36}L${x-w*.13} ${y-h*.66}L${x-w*.3} ${y-h*.66}Z`;
const defs = el('defs', {}, svg);
// sun / moon (positioned by time)
const orbSvg = document.getElementById('orbsvg'), farSvg = document.getElementById('farclouds');
const orbG = el('g', { class: 'layer', 'data-speed': .06 }, orbSvg);
const og = el('radialGradient', { id: 'orbglow' }, el('defs', {}, orbSvg)); el('stop', { offset: 0, 'stop-color': 'var(--orb)', style: 'stop-opacity:var(--halo,.4)' }, og); el('stop', { offset: 1, 'stop-color': 'var(--orb)', 'stop-opacity': 0 }, og);
const orbHalo = el('circle', { r: 200, fill: 'url(#orbglow)' }, orbG), orb = el('circle', { r: 46, fill: 'var(--orb)' }, orbG);
const moonShade = el('path', { d: '', style: 'fill:color-mix(in oklab, var(--sky-mid) 80%, var(--orb))' }, orbG); // tonight's phase; the dark side keeps a little earthshine
const birdsG = el('g', {}, svg);
/* ── birds: hawks wheeling in a thermal, or a V of Canada geese crossing. Flat silhouettes, daytime only ── */
const birdFill = 'var(--ridge-5)';
/* a soaring hawk seen from below: [along the body, across the wings], head toward +x. Broad wings, fingered tips, fan tail */
const HAWK = [[7, 0], [5.4, 1.1], [3, 1.6], [2.2, 6], [1, 11], [.6, 12.4], [-.6, 12.9], [-1.3, 12.2], [-2, 12.8], [-2.9, 12], [-3.5, 9.5], [-3.6, 5], [-3.2, 1.9], [-6.2, 2.4], [-9, 3.8], [-9.8, 0],
  [-9, -3.8], [-6.2, -2.4], [-3.2, -1.9], [-3.6, -5], [-3.5, -9.5], [-2.9, -12], [-2, -12.8], [-1.3, -12.2], [-.6, -12.9], [.6, -12.4], [1, -11], [2.2, -6], [3, -1.6], [5.4, -1.1]];
/* project a point of the bird into the view: heading angle phi in the horizontal plane, bank angle bank, and we look up at
   it from below (se is how much of the underside shows) */
function hawkD(x, y, phi, bank, k = 1) { const se = .42, ce = Math.sqrt(1 - se * se), cp = Math.cos(phi), sp = Math.sin(phi), cb = Math.cos(bank), sb = Math.sin(bank);
  let d = ''; HAWK.forEach(([a, b], i) => { const wx = a * cp - b * sp * cb, wy = a * sp + b * cp * cb, wz = b * sb + Math.abs(b) * .06;   /* a slight dihedral */
    d += `${i ? 'L' : 'M'}${(x + wx * k).toFixed(1)} ${(y + (wy * se - wz * ce) * k).toFixed(1)}`; }); return d + 'Z'; }
/* what part of the viewBox is on screen right now, so flights can start and end just out of sight */
function birdView() { const { vb, s: k, ox, oy } = slice(); return { L: vb.x - ox / k, R: vb.x + (SW - ox) / k, T: vb.y - oy / k }; }
/* a pair of hawks: they glide in from off the right edge, slowing as they find the thermal, circle a loop and a half while
   it lifts them, then glide back out to the right, higher. Nothing fades: they are only ever seen arriving or leaving. */
function hawks() { const r = rng(Date.now() & 0xffff), g = el('g', {}, birdsG), V = birdView(), cx = 990 + r() * 60, cy = 262 + r() * 30;
  const VG = 55, B = 2, LOOPS = 1.5;
  const dist = (tau, vc) => vc * tau + (VG - vc) * (tau - B * (1 - Math.exp(-tau / B)));   /* glide speed easing to the circling speed */
  const birds = [0, 1].map(i => { const R = 46 - i * 12 + r() * 6, w = (.42 + r() * .06) * (i ? 1.12 : 1), vc = R * w, k = .95 - i * .12, a0 = Math.PI / 2 - .45 + i * .35;
    const ph = a0 + Math.PI / 2, u = [Math.cos(ph), Math.sin(ph) * .42], S = [cx + R * Math.cos(a0), cy + R * Math.sin(a0) * .42];
    let tin = 0; while (S[0] - u[0] * dist(tin, vc) < V.R + 70 && tin < 40) tin += .1;   /* far enough back along its line in to start out of sight */
    return { p: el('path', { style: `fill:${birdFill}` }, g), R, w, vc, k, a0, ph, u, S, tin, Tc: LOOPS * 2 * Math.PI / w, delay: i * 2.4, done: false }; });
  const st = performance.now();
  const step = now => { const pk = document.documentElement.dataset.page; if (pk && pk !== 'home') { setTimeout(() => requestAnimationFrame(step), 400); return; } const T = (now - st) / 1000;
    for (const b of birds) { if (b.done) continue; const t = T - b.delay; let x, y, phi, bank;
      if (t < 0) { b.p.setAttribute('d', ''); continue; }
      if (t < b.tin) { const tau = b.tin - t, d = dist(tau, b.vc); x = b.S[0] - b.u[0] * d; y = b.S[1] - b.u[1] * d; phi = b.ph; bank = .42 * Math.min(1, Math.max(0, 1 - tau / 2)); }
      else if (t < b.tin + b.Tc) { const tc = t - b.tin, ang = b.a0 + b.w * tc; x = cx + 2.2 * tc + b.R * Math.cos(ang); y = cy - 1.6 * tc + b.R * Math.sin(ang) * .42; phi = ang + Math.PI / 2; bank = .42; }
      else { const tc = b.Tc, ang = b.a0 + b.w * tc, ex = cx + 2.2 * tc + b.R * Math.cos(ang), ey = cy - 1.6 * tc + b.R * Math.sin(ang) * .42, u = t - b.tin - b.Tc, d = dist(u, b.vc);
        phi = ang + Math.PI / 2; x = ex + Math.cos(phi) * d; y = ey + Math.sin(phi) * .42 * d; bank = .42 * Math.max(0, 1 - u / 1.5);
        if (x > V.R + 80 || x < V.L - 80 || y < V.T - 60) { b.done = true; b.p.setAttribute('d', ''); continue; } }
      b.p.setAttribute('d', hawkD(x, y, phi, bank, b.k)); }
    if (birds.every(b => b.done)) { g.remove(); birdsDone(); return; }
    requestAnimationFrame(step); };
  requestAnimationFrame(step); }
/* a goose side-on, facing right: body, long neck and head ahead, tail behind; f is the wingbeat, from up (1) to down (-1) */
function gooseD(x, y, f, k, dir = 1) { const P = pts => pts.map(([a, b], i) => `${i ? 'L' : 'M'}${(x + a * k * dir).toFixed(1)} ${(y + b * k).toFixed(1)}`).join('') + 'Z';
  const body = P([[-7, .2], [-8.6, -.6], [-6.6, -1.6], [-2, -2.2], [3, -1.8], [5, -1.2], [9.6, -2.2], [11.4, -2.6], [12.8, -2.3], [13.6, -1.8], [12, -1.4], [10, -1], [6, .4], [2, 1.9], [-3, 2.1]]);
  const far = P([[1.4, -1.4], [-1.2, -3.8 * f - 1.2], [-6.5, -8.6 * f - 1.4], [-3.4, -3.6 * f - 1.3], [-3, -1.2]]);
  const near = P([[2.4, -1.2], [.2, -5.2 * f - .8], [-5.4, -10.4 * f - 1], [-2.2, -4.4 * f - .6], [-2.4, -.6]]);
  return body + far + near; }
/* a V of geese crosses the whole sky: in from off the right edge, out past the left, climbing as it goes, so on a laptop
   it leaves over the top-left corner, above the name */
function geese() { const r = rng(Date.now() & 0xffff), n = 7 + 2 * Math.floor(r() * 3), y0 = 300 + r() * 40, g = el('g', {}, birdsG), birds = [], V = birdView();
  for (let i = 0; i < n; i++) { const arm = i === 0 ? 0 : (i % 2 ? 1 : -1), rank = Math.ceil(i / 2);
    birds.push({ p: el('path', { style: `fill:${birdFill}` }, g), dx: rank * (19 + r() * 3), dy: arm * rank * (9 + r() * 2), ph: r() * 6.28, sp: 5.6 + r() * .8 }); }
  const X0 = V.R + 30, SPEED = 40, CLIMB = .2, back = Math.max(...birds.map(b => b.dx)), st = performance.now();
  const step = now => { const t = (now - st) / 1000, x = X0 - SPEED * t, y = y0 - (1530 - x) * CLIMB, tt = now / 1000;
    if (x + back < V.L - 30 || y + 90 < V.T) { g.remove(); birdsDone(); return; }
    for (const b of birds) b.p.setAttribute('d', gooseD(x + b.dx, y + b.dy * .9 + b.dx * .12 + Math.sin(tt * .7 + b.ph) * 1.6, Math.sin(tt * b.sp + b.ph), .82, -1));
    requestAnimationFrame(step); };
  requestAnimationFrame(step); }
let nextFlock = 0, birdT = 0;
/* one flight at a time: the next is booked when the last has left, after a pause of 12 to 40 seconds. At night, or with the
   tab in the background, it checks again every ten seconds. */
function nextBirds(ms) { clearTimeout(birdT); birdT = setTimeout(() => { if (!flock()) nextBirds(10000); }, ms); }
function birdsDone() { nextBirds(12000 + Math.random() * 28000); }
/* when the sky turns to day (the clock, or the time panel), birds come out within a couple of seconds rather than waiting */
var wasDay = null;
function birdsAtDawn() { const day = P.stars <= .2; try { if (wasDay === false && day && !birdsG.childElementCount) nextBirds(1400); } catch (e) {} wasDay = day; }
function flock() { if (reduce || P.stars > .2 || document.hidden || birdsG.childElementCount) return false; (nextFlock++ % 2 ? geese : hawks)(); return true; }
nextBirds(2600);
const fog = el('linearGradient', { id: 'fogg', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
el('stop', { offset: 0, 'stop-color': 'var(--sky-horizon)', 'stop-opacity': 0 }, fog); el('stop', { offset: 1, 'stop-color': 'var(--sky-horizon)', 'stop-opacity': .95 }, fog);
const FOG = { 2: [572, 92, 1], 3: [612, 92, .8], 4: [662, 88, .55] };
const fns = {};
/* ── Firewatch rock: big masses in near-silhouette with a broken outline, a few large low-contrast planes inside, and a thin
   line of light along the top edges. Shapes are drawn as [x, height above the base] so they scale with the space ── */
let BLUFF = null;
const rockP = (pts, X, Y) => 'M' + pts.map(([x, h]) => `${X(x).toFixed(1)} ${Y(h, x).toFixed(1)}`).join('L') + 'Z';
const rimP = (pts, X, Y) => 'M' + pts.map(([x, h]) => `${X(x).toFixed(1)} ${Y(h, x).toFixed(1)}`).join('L');
/* the band of light along a top edge: the edge, and the same edge a few units lower, walked back */
const edgeBand = (pts, t) => [...pts, ...pts.slice().reverse().map(([x, h]) => [x + 1.5, h - t])];
function rockMass(g, m, X, Y) {
  el('path', { d: rockP(m.out, X, Y), style: `fill:${m.base}` }, g);
  for (const [pts, fill] of m.planes) el('path', { d: rockP(pts, X, Y), style: `fill:${fill}` }, g);
  for (const pts of m.rims) el('path', { d: rimP(pts, X, Y), fill: 'none', style: `stroke:${m.rim}`, 'stroke-width': 1.6, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, g);
  for (const pts of (m.cracks || [])) el('path', { d: rimP(pts, X, Y), fill: 'none', style: `stroke:${m.crack}`, 'stroke-width': 1.3, 'stroke-linecap': 'round' }, g); }
const C = (a, pa, b) => `color-mix(in oklab, var(--${a}) ${pa}%, var(--${b}))`;
/* the near cliff, its overhanging lip looking out over the valley */
const CLIFF = { base: C('ground', 84, 'ridge-4'), rim: C('ground', 30, 'ridge-2-light'), crack: C('ground', 70, '--k'.slice(3) || 'ground'),
  out: [[-30, -60], [-30, 166], [-8, 174], [18, 170], [36, 182], [76, 188], [100, 184], [128, 196], [168, 203], [204, 211], [236, 221], [262, 228], [288, 226], [306, 218],
        [302, 207], [288, 199], [277, 186], [281, 168], [272, 141], [262, 118], [271, 95], [262, 70], [277, 45], [300, 18], [334, -60]],
  planes: [
    [[[36, 182], [76, 188], [100, 184], [128, 196], [168, 203], [204, 211], [236, 221], [236, 182], [190, 160], [130, 152], [70, 160], [40, 168]], C('ground', 72, 'ridge-4')],   // the upper slope, lit by the sky
    [edgeBand([[-8, 174], [18, 170], [36, 182], [76, 188], [100, 184], [128, 196], [168, 203], [204, 211], [236, 221], [262, 228], [288, 226], [306, 218]], 9), C('ground', 54, 'ridge-3')],   // the top, catching the most light
    [[[262, 219], [288, 217], [300, 210], [288, 199], [277, 186], [281, 168], [272, 141], [262, 118], [271, 95], [262, 70], [244, 76], [240, 124], [250, 170], [256, 204]], C('ground', 80, 'ridge-2-light')],  // the face toward the sun: only a faint lift
    [[[262, 219], [270, 218], [262, 180], [266, 140], [258, 116], [252, 150], [256, 196]], C('ground', 74, 'ridge-2-light')],
    [[[306, 218], [302, 207], [288, 199], [277, 186], [282, 196], [296, 210]], C('ground', 94, 'ridge-2-shade')],   // under the lip
    [[[-30, 166], [-8, 174], [18, 170], [36, 182], [40, 168], [24, 120], [-30, 110]], C('ground', 80, 'ridge-4')],
    [[[70, 160], [130, 152], [190, 160], [210, 120], [150, 96], [80, 110]], C('ground', 90, 'ridge-2-shade')]],
  rims: [[[-30, 166], [-8, 174], [18, 170], [36, 182], [76, 188], [100, 184], [128, 196], [168, 203], [204, 211], [236, 221], [262, 228], [288, 226], [306, 218]]],
  cracks: [[[150, 150], [158, 128], [150, 104]], [[248, 160], [240, 132]], [[60, 150], [66, 124]]] };
CLIFF.crack = C('ground', 92, 'ridge-2-shade');
/* a lower ledge behind it, a step further into the haze */
const LEDGE = { base: C('ground', 66, 'ridge-4'), rim: C('ground', 30, 'ridge-2-light'),
  out: [[236, -60], [240, 90], [270, 104], [312, 117], [350, 115], [386, 104], [414, 86], [440, 60], [462, 30], [486, -60]],
  planes: [[edgeBand([[240, 90], [270, 104], [312, 117], [350, 115], [386, 104], [414, 86], [440, 60]], 8), C('ground', 48, 'ridge-3')],
           [[[386, 96], [414, 78], [440, 54], [462, 30], [452, -20], [420, 10], [396, 50]], C('ground', 62, 'ridge-4')]],
  rims: [[[270, 104], [312, 117], [350, 115], [386, 104], [414, 86]]] };
/* a crown of rock on the right hill: its face looks away from the sun, so it is mostly shade with a lit top */
const CROWN = { base: C('ground', 88, 'ridge-4'), rim: C('ground', 34, 'ridge-2-light'),
  out: [[1282, -50], [1284, 2], [1298, 8], [1304, 26], [1322, 30], [1330, 40], [1352, 44], [1372, 52], [1396, 54], [1416, 48], [1436, 56], [1470, 52], [1470, -50]],
  planes: [[edgeBand([[1304, 26], [1322, 30], [1330, 40], [1352, 44], [1372, 52], [1396, 54], [1416, 48], [1436, 56], [1470, 52]], 8), C('ground', 50, 'ridge-3')],
           [[[1298, 8], [1304, 26], [1322, 30], [1316, 6]], C('ground', 96, 'ridge-2-shade')]],
  rims: [[[1304, 26], [1322, 30], [1330, 40], [1352, 44], [1372, 52], [1396, 54], [1416, 48], [1436, 56], [1470, 52]]] };
function drawBluff() { if (!BLUFF || !SW) return; BLUFF.replaceChildren(); const f = fns[6], g = BLUFF;
  /* the crown on the right hill */
  { const Yc = (h, x) => f(x) - h; rockMass(g, CROWN, x => x, Yc); let pd = '';
    for (const [x, h, ph] of [[1326, 36, 26], [1362, 48, 36], [1444, 54, 42], [1460, 53, 28]]) pd += pine(x, Yc(h, x) + 3, ph, ph * .38); el('path', { d: pd, fill: 'var(--ground)' }, g); }
  if (!isWide()) return;   /* on narrow screens the near left is the big hill */
  const tb = document.querySelector('.hero-title').getBoundingClientRect(), { s, oy } = slice(), sb = sc.getBoundingClientRect();
  const gy = f(150) + 34, clearY = (tb.bottom + 34 - sb.top - oy) / s;   /* the highest the cliff and its trees may reach, in scene units */
  const k = Math.min(1, (gy - clearY) / 272); if (k < .5) return;
  const X = x => x, Y = h => gy - h * k;
  rockMass(g, LEDGE, X, Y); rockMass(g, CLIFF, X, Y);
  /* on top: pines and grass at the back, a burnt snag, and a rope fence along the viewpoint's edge */
  const top = x => { const o = CLIFF.out; for (let i = 1; i < 14; i++) { const [xa, ha] = o[i], [xb, hb] = o[i + 1]; if (x >= xa && x <= xb) return Y(ha + (hb - ha) * (x - xa) / (xb - xa)); } return Y(170); };
  let pd = ''; for (const [x, ph] of [[-12, 48], [8, 34], [56, 26], [118, 40], [140, 28]]) pd += pine(x, top(x) + 3, ph * (.6 + .4 * k), ph * (.6 + .4 * k) * .38);
  for (const x of [30, 84, 96, 170, 182]) { const y = top(x) + 1; pd += `M${x - 4} ${y}L${x - 2} ${y - 6}L${x} ${y - 2}L${x + 1} ${y - 8}L${x + 3} ${y - 2}L${x + 5} ${y - 5}L${x + 6} ${y}Z`; }
  el('path', { d: pd, fill: 'var(--ground)' }, g);
  const sx = 92, sy = top(sx) + 2, sh = 52 * (.6 + .4 * k);
  el('path', { d: `M${sx} ${sy}V${(sy - sh).toFixed(1)}M${sx} ${(sy - sh * .67).toFixed(1)}l-9 -7M${sx} ${(sy - sh * .46).toFixed(1)}l8 -6M${sx} ${(sy - sh * .85).toFixed(1)}l6 -5`, fill: 'none', stroke: 'var(--ground)', 'stroke-width': 2.4, 'stroke-linecap': 'round' }, g);
  const posts = [196, 228, 258, 284].map(x => [x, top(x)]); let fd = '', rd = '';
  posts.forEach(([x, y]) => { fd += `M${x} ${y + 1}V${y - 15}`; });
  for (let i = 0; i < posts.length - 1; i++) { const [xa, ya] = posts[i], [xb, yb] = posts[i + 1]; for (const o of [13, 7]) rd += `M${xa} ${ya - o}Q${(xa + xb) / 2} ${(ya + yb) / 2 - o + 5} ${xb} ${yb - o}`; }
  el('path', { d: fd, fill: 'none', stroke: 'var(--ground)', 'stroke-width': 2.2, 'stroke-linecap': 'round' }, g);
  el('path', { d: rd, fill: 'none', stroke: 'var(--ground)', 'stroke-width': 1, opacity: .9 }, g);
  /* the ground runs across the foot of the rock, so it rises out of the trees */
  let sk = `M-30 ${H + 400}`; for (let x = -30; x <= 500; x += 6) sk += `L${x} ${(f(x) + 14 + 6 * Math.sin(x / 23)).toFixed(1)}`; el('path', { d: sk + `L500 ${H + 400}Z`, fill: 'var(--ground)' }, g); }
/* the far ranges with cut crests: the soft line is redrawn as straight runs between breaks, each run a faint plane */
function crestPts(f, x0, x1, seed) { const r = rng(seed), pts = []; let x = x0; while (x < x1) { pts.push([x, f(x) - r() * 7]); x += 30 + r() * 46; } pts.push([x1, f(x1)]); return pts; }
function crests(g, L, f, ridgeEl) { const keep = L.id === 2 ? [520, 1210] : null, pts = [];
  if (keep) { pts.push(...crestPts(f, 0, keep[0], 301)); for (let x = keep[0]; x <= keep[1]; x += 6) pts.push([x, f(x)]); pts.push(...crestPts(f, keep[1] + 6, W, 302)); }
  else pts.push(...crestPts(f, 0, W, 300 + L.id));
  let d = `M0 ${H + 400}`; for (const [x, y] of pts) d += `L${x.toFixed(1)} ${y.toFixed(1)}`; ridgeEl.setAttribute('d', d + `L${W} ${H + 400}Z`);
  const lit = `color-mix(in oklab, var(--${L.fill}) 60%, var(--ridge-2-light))`, shade = `color-mix(in oklab, var(--${L.fill}) 78%, var(--ridge-2-shade))`;
  for (let i = 0; i < pts.length - 1; i++) { const [xa, ya] = pts[i], [xb, yb] = pts[i + 1]; if (keep && xa >= keep[0] - 1 && xb <= keep[1] + 7) continue; if (xb - xa < 10) continue;
    const a = Math.atan2(yb - ya, xb - xa); if (Math.abs(a) < .1) continue; const lo = Math.max(ya, yb), dep = 22 + Math.abs(yb - ya) * 2.2;
    el('path', { d: `M${xa.toFixed(1)} ${ya.toFixed(1)}L${xb.toFixed(1)} ${yb.toFixed(1)}L${(a > 0 ? xb - 8 : xa + 8).toFixed(1)} ${(lo + dep).toFixed(1)}Z`, style: `fill:${a > 0 ? lit : shade}`, opacity: .85 }, g); } }
/* the fire the lookout is there to watch. Puffs keep rising from behind the far ridge, swelling as they climb, then shear off
   with the wind and thin to nothing. Drawn like the site's clouds: a shaded underside, a lit top. The wind's strength
   drifts slowly, and at night the fire under it flickers */
function plume(g, f) { const x0 = 1296, y0 = f(x0) + 10, pg = el('g', { class: 'plume' }, g);
  const gg = el('radialGradient', { id: 'fireg' }, defs); el('stop', { offset: 0, 'stop-color': '#ffa040', 'stop-opacity': .95 }, gg); el('stop', { offset: .5, 'stop-color': '#ff6b3d', 'stop-opacity': .45 }, gg); el('stop', { offset: 1, 'stop-color': '#ff6b3d', 'stop-opacity': 0 }, gg);
  el('ellipse', { cx: x0, cy: y0 - 6, rx: 70, ry: 26, fill: 'url(#fireg)', class: 'fireglow' }, pg);
  const fm = el('linearGradient', { id: 'plumefade', gradientUnits: 'userSpaceOnUse', x1: x0 - 10, y1: y0, x2: x0 + 250, y2: y0 - 150 }, defs);
  el('stop', { offset: 0, 'stop-color': '#fff', 'stop-opacity': 1 }, fm); el('stop', { offset: .5, 'stop-color': '#fff', 'stop-opacity': .85 }, fm); el('stop', { offset: 1, 'stop-color': '#fff', 'stop-opacity': 0 }, fm);
  const mk = el('mask', { id: 'plumemask', maskUnits: 'userSpaceOnUse', x: x0 - 140, y: y0 - 340, width: 520, height: 380 }, defs); el('rect', { x: x0 - 140, y: y0 - 340, width: 520, height: 380, fill: 'url(#plumefade)' }, mk);
  const body = el('g', { style: 'opacity:.86' }, el('g', { mask: 'url(#plumemask)' }, pg)), shG = el('g', {}, body), liG = el('g', {}, body);
  const N = 36, r = rng(808), puffs = [], PERIOD = 28;
  for (let i = 0; i < N; i++) puffs.push({ ph: i / N, s: .55 + .95 * r() ** 1.6, w: r() * 6.28, j: (r() - .5) * 2, sh: el('circle', { style: 'fill:var(--smoke-shade)' }, shG), li: el('circle', { style: 'fill:var(--smoke)' }, liG) });
  /* the path: up out of the trees, then leaning and shearing off with the wind */
  const at = (u, wind) => [x0 + 236 * wind * u ** 2.25, y0 - 178 * u + 40 * u ** 3 * wind];
  const draw = t => { const wind = 1 + .1 * Math.sin(t * .09) + .05 * Math.sin(t * .23);
    for (const q of puffs) { const u = (q.ph + t / PERIOD) % 1, rise = Math.min(1, u * 8), [x, y] = at(u, wind), [x2, y2] = at(Math.min(1, u + .01), wind);
      const L = Math.hypot(x2 - x, y2 - y) || 1, nx = -(y2 - y) / L, ny = (x2 - x) / L, off = q.j * (1.5 + 16 * u ** 1.1) + 3 * u * Math.sin(t * .35 + q.w);   /* puffs spread across the plume as it climbs */
      const rr = q.s * (4 + 28 * u ** .75) * rise * (1 + .1 * Math.sin(t * .6 + q.w)), px = x + nx * off, py = y + ny * off;
      q.sh.setAttribute('cx', (px - 2.5).toFixed(1)); q.sh.setAttribute('cy', (py + 3.5).toFixed(1)); q.sh.setAttribute('r', Math.max(0, rr).toFixed(1));
      q.li.setAttribute('cx', (px + 1.2).toFixed(1)); q.li.setAttribute('cy', (py - 1.2).toFixed(1)); q.li.setAttribute('r', Math.max(0, rr * .82).toFixed(1)); } };
  draw(14); if (reduce) return;
  let on = true, raf = 0, lastD = 0; const home = () => { const k = document.documentElement.dataset.page; return !k || k === 'home'; };
  /* the smoke is only seen from the landing: the other pages hide that scene, so there it rests and looks in now and then */
  const run = now => { raf = 0; if (!home()) { setTimeout(() => { if (!raf && on && !document.hidden) raf = requestAnimationFrame(run); }, 400); return; }
    if (now - lastD > 30 && document.body.classList.contains('settled')) { lastD = now; draw(now / 1000); } raf = on && !document.hidden ? requestAnimationFrame(run) : 0; };
  new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && !raf) raf = requestAnimationFrame(run); }).observe(pg);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && on && !raf) raf = requestAnimationFrame(run); }); }
/* ── the mountain, carved: a dozen planes, each turned its own way and lit by wherever the sun (or moon) is, so the morning
   lights the east face and the evening the west. The snow lies plane by plane (its edge breaks where the planes meet, and it
   reaches lower on the gentler planes), a few couloirs and patches below it, two or three bands of cliff across the rock,
   the forest climbing the lower slopes as one dark mass with a ragged top, a rim of light on the sunward arete, and the
   valley air hazing its foot ── */
var MTN = null;
function mtnTone(b) { b = Math.max(0, Math.min(1, b)); const dark = 'color-mix(in oklab, var(--ridge-2-shade) 55%, var(--ridge-4))', light = 'color-mix(in oklab, var(--ridge-2-light) 78%, var(--orb))';
  return b < .5 ? `color-mix(in oklab, ${dark} ${Math.round((1 - 2 * b) * 100)}%, var(--ridge-2))` : `color-mix(in oklab, ${light} ${Math.round((2 * b - 1) * 100)}%, var(--ridge-2))`; }
const mtnSnowTone = b => `color-mix(in oklab, var(--snow) ${Math.round(Math.max(0, Math.min(1, (b - .18) * 1.6)) * 100)}%, var(--snow-shade))`;
function mtnSun() { let o; try { o = orbPos(hour); } catch (e) { o = { x: 1200, day: true }; }
  let sx = Math.max(-1, Math.min(1, (o.x - MTN.px) / 240)); sx = (sx < 0 ? -1 : 1) * Math.max(.4, Math.abs(sx)); return { sx, k: o.day ? 1 : .8 }; }
function mtnLight() { if (!MTN) return; const { sx, k } = mtnSun();
  const lum = n => .5 + .46 * k * n[0] * sx + .28 * (n[1] - .45);
  for (const fc of MTN.faces) { const b = lum(fc.n); fc.el.style.fill = mtnTone(b); for (const e of fc.snow) e.style.fill = mtnSnowTone(b); }
  for (const sf of MTN.subs) sf.el.style.fill = mtnTone(lum(sf.n));
  MTN.rimL.style.opacity = (Math.max(0, -sx) * .9).toFixed(2); MTN.rimR.style.opacity = (Math.max(0, sx) * .9).toFixed(2); }
function mtnSkyline(L, f, ridgeEl, V) { const x0 = V[0][0], x1 = V[V.length - 1][0];
  const fM = x => { if (x < x0 || x > x1) return f(x); for (let i = 0; i < V.length - 1; i++) if (x <= V[i + 1][0]) { const t = (x - V[i][0]) / (V[i + 1][0] - V[i][0]); return V[i][1] + (V[i + 1][1] - V[i][1]) * t; } return f(x); };
  const pts = [...crestPts(f, 0, x0 - 4, 301), ...V, ...crestPts(f, x1 + 4, W, 302)]; let d = `M0 ${H + 400}`; for (const [x, y] of pts) d += `L${x.toFixed(1)} ${y.toFixed(1)}`;
  ridgeEl.setAttribute('d', d + `L${W} ${H + 400}Z`); fns[2] = fM; return fM; }
const inPoly = (x, y, pts) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
function carveMountain(g, V, s, faces, o) { const P = q => q[0].toFixed(1) + ' ' + q[1].toFixed(1), BY = 712, px = V[s][0], py = V[s][1], fM = fns[2], r = rng(o.seed || 3), id = o.id || '';
  MTN = { px, faces: [], subs: [] };
  const sil = 'M' + V.map(P).join('L') + `L${V[V.length - 1][0]} ${BY}L${V[0][0]} ${BY}Z`, cp = el('clipPath', { id: 'mtc' + id }, defs); el('path', { d: sil }, cp);
  const mg = el('g', { 'clip-path': `url(#mtc${id})` }, g);
  const ord = faces.map((fc, i) => i);
  for (const i of ord) { const fc = faces[i]; MTN.faces.push({ n: fc.n, pts: fc.pts, el: el('path', { d: 'M' + fc.pts.map(P).join('L') + 'Z' }, mg), snow: [] }); }
  /* smaller planes inside the big ones, each turned a little differently: buttresses and gullies running down from the skyline */
  const vin = (q, pts) => inPoly(q[0], q[1], pts);
  faces.forEach((fc, i) => { const cx = fc.pts.reduce((a, q) => a + q[0], 0) / fc.pts.length, lean = Math.sign(cx - px) || 1;
    for (const v of V) { if (v === V[s] || !fc.pts.includes(v) || r() > .75) continue; const Ln = 70 + r() * 110;
      const p1 = [v[0] + lean * (Ln * .12) - 12 - r() * 8, v[1] + Ln * .5], p2 = [v[0] + lean * Ln * .34 + 8 + r() * 10, v[1] + Ln], p0 = [v[0], v[1] + 4];
      if (![p1, p2].every(q => vin(q, fc.pts))) continue;
      MTN.subs.push({ n: [fc.n[0] + (r() < .5 ? -1 : 1) * (.25 + r() * .2), fc.n[1] + (r() - .5) * .2], el: el('path', { d: 'M' + [p0, p1, p2].map(P).join('L') + 'Z' }, mg) }); } });
  /* snow, plane by plane: each plane's own ragged line, lower on the gentler planes, a finger or two pointing down its fall line */
  if (SNOW > .02) { const L0 = o.snowTop + 84 * SNOW, edge = [];
    MTN.faces.forEach((fc, i) => { const cx = fc.pts.reduce((a, q) => a + q[0], 0) / fc.pts.length, lean = (cx - px) / Math.max(60, Math.abs(cx - px)) * .45;
      const line = L0 + 46 * (fc.n[1] - .45) + (o.snowJit[i] || 0), xs0 = Math.min(...fc.pts.map(q => q[0])) - 10, xs1 = Math.max(...fc.pts.map(q => q[0])) + 10;
      const fingers = [], nf = Math.min(4, 1 + Math.floor((xs1 - xs0) / 70)); for (let k = 0; k < nf; k++) if (r() < .85) fingers.push([xs0 + (xs1 - xs0) * ((k + .25 + .5 * r()) / nf), 14 + r() * 32, 6 + r() * 9]);
      const pts = []; for (let x = xs0; x <= xs1; x += 9 + r() * 12) { let y = line + (r() - .5) * 9; for (const [fx, fd, fw] of fingers) { const u = (x - fx) / fw; if (Math.abs(u) < 1) y += fd * (1 - Math.abs(u)); } pts.push([x, y]); }
      for (const [fx, fd] of fingers) pts.push([fx + lean * fd, line + fd + 2]); pts.sort((a, b) => a[0] - b[0]);
      const fid = `mtf${id}${i}`, fcp = el('clipPath', { id: fid }, defs); el('path', { d: fc.el.getAttribute('d') }, fcp);
      const sg = el('g', { 'clip-path': `url(#${fid})` }, mg);
      fc.snow.push(el('path', { d: `M${xs0} 0L` + pts.map(P).join('L') + `L${xs1} 0Z` }, sg));
      /* a couloir below the deepest finger, and a few patches on the ledges */
      if (fingers.length && (o.couloirs || []).includes(i)) { const [fx, fd] = fingers.reduce((a, b) => b[1] > a[1] ? b : a), x0 = fx + lean * fd, y0 = line + fd - 2, len = 26 + r() * 30, w = 3;
        const mx = x0 + lean * len * .5 + 3, ex = x0 + lean * len;
        fc.snow.push(el('path', { d: `M${(x0 - w).toFixed(1)} ${y0.toFixed(1)}L${(x0 + w).toFixed(1)} ${y0.toFixed(1)}L${(mx + 1.4).toFixed(1)} ${(y0 + len * .55).toFixed(1)}L${(ex + .5).toFixed(1)} ${(y0 + len).toFixed(1)}L${(mx - 1.6).toFixed(1)} ${(y0 + len * .5).toFixed(1)}Z` }, sg)); }
      for (const q of pts) if (inPoly(q[0], Math.max(q[1], fM(q[0]) + 2), fc.pts)) edge.push([+q[0].toFixed(1), +Math.max(q[1], fM(q[0]) + 1.5).toFixed(1)]); });
    edge.sort((a, b) => b[0] - a[0]); SNOW_EDGE.push(...edge); }
  /* the forest: one dark mass climbing the lower slopes, its top a row of pine tips, reaching higher up the gullies; a few
     stragglers above the timberline */
  const tn = noise1((o.seed || 3) * 3 + 7), T = x => o.timber + fbm1(tn, x / 55) * 22 - (o.fingers || []).reduce((a, [fx, fh, fw]) => a + fh * Math.exp(-(((x - fx) / fw) ** 2)), 0);
  let top = `M${V[0][0] - 4} ${BY}`, x = V[0][0] - 4; while (x < V[V.length - 1][0] + 4) { const w = 3.4 + r() * 3, h = 6 + r() * 7, y = T(x); top += `L${x.toFixed(1)} ${(y + 2).toFixed(1)}L${(x + w / 2).toFixed(1)} ${(y - h).toFixed(1)}L${(x + w).toFixed(1)} ${(y + 2).toFixed(1)}`; x += w * (.55 + r() * .5); }
  top += `L${V[V.length - 1][0] + 4} ${BY}Z`; let strag = ''; for (let k = 0; k < 70; k++) { const xx = V[0][0] + r() * (V[V.length - 1][0] - V[0][0]), yy = T(xx) - 4 - r() * 26; if (yy < fM(xx) + 6) continue; const h = 4 + r() * 5; strag += pine(+xx.toFixed(1), +yy.toFixed(1), +h.toFixed(1), +(h * .36).toFixed(1)); }
  const tc = 'color-mix(in oklab, var(--ridge-2-shade) 58%, var(--ridge-3))';
  el('path', { d: top + strag, fill: tc, style: `fill:${tc}` }, mg);
  /* valley air */
  const hz = el('linearGradient', { id: 'mthz' + id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs); el('stop', { offset: 0, 'stop-color': 'var(--sky-horizon)', 'stop-opacity': 0 }, hz); el('stop', { offset: 1, 'stop-color': 'var(--sky-horizon)', 'stop-opacity': .36 }, hz);
  el('rect', { x: V[0][0], y: 540, width: V[V.length - 1][0] - V[0][0], height: 130, fill: `url(#mthz${id})`, style: `fill:url(#mthz${id})` }, mg);
  /* rim light on whichever arete faces the light */
  const rimC = 'color-mix(in oklab, var(--ridge-2-light) 45%, var(--orb))';
  MTN.rimL = el('path', { d: 'M' + V.slice(0, s + 1).map(P).join('L'), stroke: rimC, 'stroke-width': 1.6, fill: 'none', 'stroke-linejoin': 'round', style: `stroke:${rimC}` }, g);
  MTN.rimR = el('path', { d: 'M' + V.slice(s).map(P).join('L'), stroke: rimC, 'stroke-width': 1.6, fill: 'none', 'stroke-linejoin': 'round', style: `stroke:${rimC}` }, g);
  try { mtnLight(); } catch (e) {} }

LAYERS.forEach((L, i) => {
  const f = ridgeY(L); fns[L.id] = f;
  const g = el('g', { class: 'layer', 'data-speed': L.speed, style: `transition-delay:${120 + i * 90}ms` }, svg);
  if (L.id === 1) plume(g, f);
  const lg = el('linearGradient', { id: 'rg' + L.id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  el('stop', { offset: 0, 'stop-color': L.fill === 'ground' ? 'var(--ground)' : `color-mix(in oklab, var(--${L.fill}) 84%, var(--sky-horizon))` }, lg);
  el('stop', { offset: .22, 'stop-color': `var(--${L.fill})` }, lg);
  const ridgeEl = el('path', { d: ridgeD(f), fill: `url(#rg${L.id})`, style: `fill:url(#rg${L.id})` }, g);
  if (L.id === 1 || L.id === 2) crests(g, L, f, ridgeEl);
  if (L.id === 2) { let px = 860, py = f(860); for (let x = 760; x <= 960; x += 2) if (f(x) < py) { py = f(x); px = x; }
    /* a real Wyoming peak: a crooked horn with a notch, a shoulder each side */
    const yl = f(520), yr = f(1210), top = py - 22, BY = 712;
    const V = [[520, yl], [568, yl - 36], [612, yl - 58], [648, yl - 100], [676, yl - 108], [704, yl - 94], [738, yl - 132], [776, top + 148], [810, top + 92], [840, top + 46],
      [px, top], [px + 16, top + 24], [px + 30, top + 17], [px + 56, top + 52], [px + 92, top + 92], [px + 124, top + 112], [px + 162, top + 96], [px + 198, top + 118],
      [px + 240, top + 168], [1150, yr - 48], [1210, yr]], s = 10;
    mtnSkyline(L, f, ridgeEl, V);
    const R1 = [V[4], [664, yl - 40], [650, BY]], R2 = [V[6], [724, yl - 70], [706, BY]], SP = [V[10], [px - 10, top + 80], [px - 26, top + 190], [px - 40, top + 280], [px - 62, BY]],
      R3 = [V[12], [px + 44, top + 90], [px + 82, top + 200], [px + 100, BY]], R4 = [V[16], [px + 168, top + 170], [px + 176, BY]];
    const between = (a, b, i0, i1) => [...V.slice(i0, i1 + 1), ...b.slice(1), ...a.slice(1).reverse()];
    const faces = [
      { n: [-.6, .55], pts: [...V.slice(0, 5), ...R1.slice(1), [V[0][0], BY]] },
      { n: [-.9, .35], pts: between(R1, R2, 4, 6) },
      { n: [-.75, .42], pts: between(R2, SP, 6, 10) },
      { n: [-.98, .2], pts: [SP[2], V[8], V[7], SP[3]] },
      { n: [.55, .6], pts: between(SP, R3, 10, 12) },
      { n: [.3, .75], pts: [V[12], V[13], R3[1]] },
      { n: [.95, .3], pts: between(R3, R4, 12, 16) },
      { n: [.6, .5], pts: [...V.slice(16), [V[V.length - 1][0], BY], ...R4.slice(1).reverse()] }];
    carveMountain(g, V, s, faces, { seed: 8, id: 'f', snowTop: top + 44, snowJit: [18, 2, -4, 20, -8, 4, 6, 12], couloirs: [2, 4, 6], timber: 594, fingers: [[px - 30, 32, 18], [px + 120, 26, 16], [690, 22, 18]],
      bands: [[top + 170, 650, 830, 5], [top + 212, 880, 1080, 6], [top + 250, 720, 880, 4]] }); }
  /* forest setting: the valley's own treeline thickens toward the tower, taller and closer-set, so it stands in the forest
     rather than beside a clump. Same trees, same colour; every other one stands behind the legs, the rest in front */
  if (L.id === 5 && SCENE === 'forest') { const [back, front] = forestPines(L, f); el('path', { d: back, fill: `var(--${L.fill})` }, g); drawTower(g, TOWER_X, f(TOWER_X) + 6, f); el('path', { d: front, fill: `var(--${L.fill})` }, g); }
  else if (L.id === 5) drawTower(g, TOWER_X, f(TOWER_X) + 6, f);
  if (L.id === 1 && SCENE === 'forest') farTower(g, f, 1365);
  if (L.id === 6) BLUFF = el('g', { class: 'bluff' }, g);
  if (L.pine && !(L.id === 5 && SCENE === 'forest')) { const pinesEl = el('path', { d: pinesD(L, f), fill: `var(--${L.fill})` }, g); if (L.plateau) GROUND = { L, f, ridgeEl, pinesEl, wide: isWide() }; }
  if (FOG[L.id]) { const [fy, fh, k] = FOG[L.id]; el('rect', { x: -20, y: fy, width: W + 40, height: fh, fill: 'url(#fogg)', style: `fill:url(#fogg);opacity:calc(var(--fog) * ${k})` }, g); }
  if (L.id === 2) { const ly = 668; el('path', { d: `M520 ${ly}C600 ${ly-9} 720 ${ly-8} 860 ${ly+2}C780 ${ly+11} 610 ${ly+11} 520 ${ly}Z`, fill: 'var(--lake)', opacity: .8 }, g); }
});
/* a lookout tower drawn in three dimensions and projected: a three-quarter view, faces shaded by which way they turn to
   the light (from the sun's side, the right), the lattice behind seen through the lattice in front */
function drawTower(parent, x, base, f) {
  const O = TOWER_OPTS, s = O.s, A = O.yaw * Math.PI / 180, PP = O.pitch * Math.PI / 180, ca = Math.cos(A), sa = Math.sin(A), cp = Math.cos(PP), sp = Math.sin(PP);
  const t = el('g', { transform: `translate(${x} ${base})` }, parent);
  const pr = (X, Y, Z) => { const xr = X * ca + Z * sa, zr = -X * sa + Z * ca; return [xr * s, -(Y * cp + zr * sp) * s, zr * cp - Y * sp]; };
  const P2 = p => { const q = pr(...p); return q[0].toFixed(1) + ' ' + q[1].toFixed(1); };
  const poly = pts => 'M' + pts.map(P2).join('L') + 'Z', seg = (a, b) => `M${P2(a)}L${P2(b)}`;
  const nr = n => { const zr = -n[0] * sa + n[2] * ca; return [n[0] * ca + n[2] * sa, n[1] * cp + zr * sp, zr * cp - n[1] * sp]; };
  const Lv = [.72, .5, -.5], Ll = Math.hypot(...Lv), lit = n => { const m = nr(n), l = Math.hypot(...m); return (m[0] * Lv[0] + m[1] * Lv[1] + m[2] * Lv[2]) / l / Ll; };
  const facing = n => nr(n)[2] < -.02;
  const TONE = { deep: 'color-mix(in oklab, var(--tower) 64%, var(--ground))', base: 'var(--tower)', lit: 'color-mix(in oklab, var(--tower) 76%, var(--sky-horizon))', high: 'color-mix(in oklab, var(--tower) 60%, var(--sky-horizon))' };
  const tone = n => { const b = lit(n); return b > .55 ? TONE.high : b > .15 ? TONE.lit : b > -.25 ? TONE.base : TONE.deep; };
  const fill = (d, c, o) => el('path', { d, fill: c, ...(o != null ? { opacity: o } : {}) }, t), stroke = (d, c, w, o) => el('path', { d, stroke: c, 'stroke-width': w * s, fill: 'none', 'stroke-linecap': 'round', ...(o != null ? { opacity: o } : {}) }, t);
  const lg = el('radialGradient', { id: 'lampg' }, defs); el('stop', { offset: 0, 'stop-color': 'var(--lamp)', 'stop-opacity': .55 }, lg); el('stop', { offset: 1, 'stop-color': 'var(--lamp)', 'stop-opacity': 0 }, lg);
  const cc = pr(0, 287, 0); el('circle', { id: 'lampglow', cx: cc[0], cy: cc[1], r: 90 * s, fill: 'url(#lampg)' }, t);
  /* the legs: a tapering square frame, girts at each landing and an X in every bay */
  const BW = 40, TW = 17, TOP = 262, LV = [0, 66, 131, 196, 262], wAt = y => BW - (BW - TW) * (y / TOP), C = [[1, 1], [1, -1], [-1, -1], [-1, 1]];
  const at = (c, y) => [C[c][0] * wAt(y), y, C[c][1] * wAt(y)];
  const faces = [[0, 1, [1, 0, 0]], [1, 2, [0, 0, -1]], [2, 3, [-1, 0, 0]], [3, 0, [0, 0, 1]]];
  const bays = (i, j) => { let d = ''; for (let k = 0; k < LV.length - 1; k++) { const y0 = LV[k], y1 = LV[k + 1]; d += seg(at(i, y0), at(j, y1)) + seg(at(j, y0), at(i, y1)) + seg(at(i, y1), at(j, y1)); } return d; };
  const depth = c => pr(...at(c, 130))[2], far = [0, 1, 2, 3].reduce((a, c) => depth(c) > depth(a) ? c : a, 0), near = [0, 1, 2, 3].reduce((a, c) => depth(c) < depth(a) ? c : a, 0);
  for (const [i, j, n] of faces) if (!facing(n)) stroke(bays(i, j), TONE.base, 1.3, .4);
  stroke(seg(at(far, 0), at(far, TOP)), TONE.base, 2.2, .6);
  stroke('M' + [[-30, 4, 4], [24, 62, 4], [-23, 70, 4], [20, 127, 4], [-20, 135, 4], [17, 192, 4], [-17, 200, 4], [13, 258, 4]].map(P2).join('L'), TONE.deep, 1.3);   // switchback stairs inside
  for (const [i, j, n] of faces) if (facing(n)) stroke(bays(i, j), lit(n) > .15 ? TONE.lit : TONE.base, 2.3);
  for (const c of [0, 1, 2, 3]) if (c !== far) stroke(seg(at(c, 0), at(c, TOP)), c === near ? TONE.base : TONE.base, c === near ? 3.8 : 3.1);
  /* the deck, its railing, the cab and the roof */
  const box = (h, y0, y1, cb) => { const q = (sx, sz, y) => [sx * h, y, sz * h]; const out = [];
    for (const [i, j, n] of faces) if (facing(n)) out.push([n, [q(...C[i], y0), q(...C[j], y0), q(...C[j], y1), q(...C[i], y1)]]); return out; };
  const D = 36, DY0 = 261, DY1 = 267, RY = 280;
  const rail = (front) => { let d = ''; for (const [i, j, n] of faces) { if (facing(n) !== front) continue; const a = [C[i][0] * (D - 1), 0, C[i][1] * (D - 1)], b = [C[j][0] * (D - 1), 0, C[j][1] * (D - 1)];
      const pt = (u, y) => [a[0] + (b[0] - a[0]) * u, y, a[2] + (b[2] - a[2]) * u]; d += seg(pt(0, RY), pt(1, RY)) + seg(pt(0, (DY1 + RY) / 2 + 1), pt(1, (DY1 + RY) / 2 + 1));
      for (const u of [0, .25, .5, .75, 1]) d += seg(pt(u, DY1), pt(u, RY)); } return d; };
  stroke(rail(false), TONE.base, 1.3, .8);
  for (const [n, q] of box(D, DY0, DY1)) fill(poly(q), tone(n));
  fill(poly(C.map(([sx, sz]) => [sx * D, DY1, sz * D])), TONE.lit);
  el('path', { d: poly(C.map(([sx, sz]) => [sx * D, DY1, sz * D])), fill: 'var(--lamp)', style: 'opacity:calc(var(--night,0) * .45)' }, t);   // lamplight spilling onto the deck
  const CB = 26, CY0 = DY1, CY1 = 305;
  for (const [n, q] of box(CB, CY0, CY1)) { fill(poly(q), tone(n)); }
  const win = el('g', { class: 'lampwin' }, t);
  for (const [i, j, n] of faces) { if (!facing(n)) continue; const a = [C[i][0] * (CB + .3), 0, C[i][1] * (CB + .3)], b = [C[j][0] * (CB + .3), 0, C[j][1] * (CB + .3)], pt = (u, y) => [a[0] + (b[0] - a[0]) * u, y, a[2] + (b[2] - a[2]) * u];
    for (const u0 of [.08, .29, .5, .71]) { const u1 = u0 + .19; el('path', { d: poly([pt(u0, 281), pt(u1, 281), pt(u1, 297), pt(u0, 297)]), fill: 'var(--lamp)' }, win); }
    fill(poly([pt(0, 300), pt(1, 300), pt(1, CY1), pt(0, CY1)]), TONE.deep, .7); }      // the eave's shadow along the top of the walls
  stroke(rail(true), TONE.base, 1.5); el('path', { d: rail(true), stroke: 'var(--lamp)', 'stroke-width': .7 * s, fill: 'none', style: 'opacity:calc(var(--night,0) * .5)' }, t);
  const RE = 35, RA = 327, RY0 = 304;
  for (const [i, j, n] of faces) { const nn = [n[0] * (RA - RY0), RE, n[2] * (RA - RY0)]; if (!facing(nn)) continue;
    fill(poly([[C[i][0] * RE, RY0, C[i][1] * RE], [C[j][0] * RE, RY0, C[j][1] * RE], [0, RA, 0]]), tone(nn));
    fill(poly([[C[i][0] * RE, RY0, C[i][1] * RE], [C[j][0] * RE, RY0, C[j][1] * RE], [C[j][0] * RE, RY0 - 2.6, C[j][1] * RE], [C[i][0] * RE, RY0 - 2.6, C[i][1] * RE]]), TONE.deep); }
  stroke(seg([0, RA, 0], [0, 356, 0]) + seg([-6, 349, 0], [6, 349, 0]), TONE.base, 1.8);   // radio mast
  if (SNOW > .25) { const a = [-15, 310, 9], b = [-15, 330, 9]; stroke(seg(a, b), TONE.base, 4.2); const sm = el('g', { class: 'smoke' }, t), top = pr(...b);
    for (let i = 0; i < 8; i++) el('circle', { cx: top[0], cy: top[1] - 3, r: (i % 2 ? 5.6 : 4.6) * Math.min(1.2, s), style: `animation-delay:${(-i * 1.1).toFixed(2)}s` }, sm); }
  if (f && O.pole !== false) { const px = 225 * Math.min(1.15, s), pb = f(x + px) + 8 - base, top = pb - 150 * Math.min(1.2, s), corner = C.map(([sx, sz]) => pr(sx * CB, 288, sz * CB)).reduce((a, q) => q[0] > a[0] ? q : a);
    el('path', { d: `M${px} ${pb}V${top}M${px - 16} ${top + 12}H${px + 16}`, stroke: 'var(--tower)', 'stroke-width': 3, fill: 'none' }, t);
    el('path', { d: `M${corner[0].toFixed(1)} ${corner[1].toFixed(1)}Q${(px / 2).toFixed(0)} ${(Math.max(corner[1], top + 12) + 46).toFixed(0)} ${px - 14} ${top + 12}`, stroke: 'var(--tower)', 'stroke-width': 1.1, fill: 'none' }, t); }
}
/* the valley treeline for the forest setting: a broad swell centred on the tower, so the trees grow taller and closer-set
   by degrees across the right of the valley (about twice as tall at the tower's feet, a touch taller everywhere) */
function forestPines(L, f) { const [ph, gapMin, gapVar] = L.pine, r = rng(L.seed * 7), bell = x => Math.exp(-(((x - TOWER_X) / 330) ** 2));
  let x = -10, i = 0, back = '', front = '';
  while (x < W + 10) { const b = bell(x), h = ph * (.7 + r() * .9) * (1.12 + .88 * b), w = h * (.34 + r() * .1);
    if (r() > .12) { const d = pine(+x.toFixed(1), +(f(x) + 4).toFixed(1), +h.toFixed(1), +w.toFixed(1)); if (i++ % 2) back += d; else front += d; }
    x += (gapMin + r() * gapVar) * (1 - .42 * b); }
  return [back, front]; }
/* far off on another ridge, a second lookout: hers. A light in its window after dark */
function farTower(g, f, xx) { const y = f(xx) + 2, k = .2, q = el('g', { transform: `translate(${xx} ${y}) scale(${k})` }, g);
  el('path', { d: 'M-42 0L-17 -262M42 0L17 -262M-36 -131H36M-28 -196H28', stroke: 'currentColor', 'stroke-width': 7, fill: 'none' }, q); el('rect', { x: -32, y: -268, width: 64, height: 8 }, q);
  el('rect', { x: -27, y: -304, width: 54, height: 40 }, q); el('path', { d: 'M-38 -302L0 -322L38 -302Z' }, q); q.style.color = q.style.fill = 'var(--ridge-1)';
  el('rect', { x: -18, y: -296, width: 36, height: 12, fill: 'var(--lamp)', style: 'opacity:var(--night,0)' }, q); }

/* the same tower as a small flat shape, for where it is seen from far off (across the lake): legs, deck, the cab's two lit
   walls and its roof, one colour but the windows */
function towerFar(t, col) { const A = TOWER_OPTS.yaw * Math.PI / 180, ca = Math.cos(A), sa = Math.sin(A), PP = TOWER_OPTS.pitch * Math.PI / 180, cp = Math.cos(PP), sp = Math.sin(PP);
  const P2 = (X, Y, Z) => { const zr = -X * sa + Z * ca; return `${(X * ca + Z * sa).toFixed(1)} ${(-(Y * cp + zr * sp)).toFixed(1)}`; };
  const C = [[1, 1], [1, -1], [-1, -1], [-1, 1]], box = (h, y0, y1) => C.map(([x, z]) => [x * h, z * h]), hull = (h, y0, y1) => { const q = []; for (const [x, z] of box(h)) q.push([x, y0, z], [x, y1, z]); return q; };
  let d = ''; for (const [x, z] of C) d += `M${P2(x * 40, 0, z * 40)}L${P2(x * 17, 262, z * 17)}`;
  el('path', { d, stroke: col, 'stroke-width': 8, fill: 'none' }, t);
  const solid = pts => { const pr = pts.map(([X, Y, Z]) => { const zr = -X * sa + Z * ca; return [X * ca + Z * sa, -(Y * cp + zr * sp)]; }); pr.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], up = [];
    for (const q of pr) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
    for (const q of pr.slice().reverse()) { while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
    return 'M' + lo.slice(0, -1).concat(up.slice(0, -1)).map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + 'Z'; };
  el('path', { d: solid(hull(36, 261, 280)) + solid(hull(26, 267, 305)) + solid([...hull(35, 302, 304), [0, 327, 0]]), fill: col }, t);
  el('path', { d: `M${P2(-24, 281, -26.5)}L${P2(24, 281, -26.5)}L${P2(24, 297, -26.5)}L${P2(-24, 297, -26.5)}ZM${P2(26.5, 281, -24)}L${P2(26.5, 281, 24)}L${P2(26.5, 297, 24)}L${P2(26.5, 297, -24)}Z`, fill: 'var(--lamp)' }, t); }

/* parallax */
const layerEls = [...document.querySelectorAll('#ridges .layer, #orbsvg .layer, #lookout .far, #lookout .near')], hero = document.getElementById('lookout');
let ticking = false;
const onScroll = () => { if (ticking) return; ticking = true; requestAnimationFrame(() => { ticking = false; const y = Math.min(scrollY, hero.offsetHeight);
  if (!reduce && body.classList.contains('settled')) layerEls.forEach(l => l.style.transform = `translate(var(--dx,0px),var(--dy,0px)) translateY(${(y * (1 - +l.dataset.speed) * .9).toFixed(1)}px)`);
  if (y < hero.offsetHeight) mistTag(); document.getElementById('header').classList.toggle('scrolled', scrollY > 40); body.classList.toggle('at-top', scrollY < innerHeight * .5); updateTrail(); }); };
addEventListener('scroll', onScroll, { passive: true });
/* clouds in two strips. Each 1440-wide period is drawn at -1440, 0, +1440 and +2880 so the strip tiles; puffs are clipped flat
   at the base, with a lit copy offset up and clipped a few units higher so a shaded band shows underneath. */
const nearSvg = document.getElementById('nearclouds');
const NEAR = [[1060, 480, 330, 1], [1310, 446, 250, 2], [600, 512, 270, 3], [230, 466, 230, 4], [880, 414, 170, 5]];
const FAR = [[120, 470, 300, 11], [470, 452, 220, 12], [770, 498, 380, 13], [1095, 462, 260, 14], [1335, 490, 210, 15]];
function cloudStrip(host, list, o) {
  const defs = el('defs', {}, host), shadeG = el('g', { style: `fill:${o.shade}` }, host), litG = el('g', { style: `fill:${o.lit}` }, host);
  list.forEach(([cx, base, w, sd]) => { const r = rng(o.seed + sd), n = o.n(w), circ = [];
    for (let i = 0; i < n; i++) { const t = i / (n - 1), rad = o.rad(w, t, r()); circ.push([cx - w / 2 + t * w + (r() - .5) * o.jitter, base - rad * o.sink, rad]); }
    [-1440, 0, 1440, 2880].forEach(off => { const id = `${o.id}${sd}_${off + 1440}`, c1 = el('clipPath', { id: id + 's' }, defs), c2 = el('clipPath', { id: id + 'l' }, defs);
      el('rect', { x: off + cx - w, y: base - 400, width: w * 2, height: 400 }, c1); el('rect', { x: off + cx - w, y: base - 400, width: w * 2, height: 400 - o.litLift }, c2);
      const sh = el('g', { 'clip-path': `url(#${id}s)` }, shadeG), li = el('g', { 'clip-path': `url(#${id}l)` }, litG);
      circ.forEach(([x, y, rad]) => { el('circle', { cx: (x + off).toFixed(1), cy: y.toFixed(1), r: rad.toFixed(1) }, sh);
        el('circle', { cx: (x + off + rad * o.lx).toFixed(1), cy: (y - rad * o.ly).toFixed(1), r: (rad * o.lr).toFixed(1) }, li); }); }); }); }
/* near: long, thin streaks, a little taller left of centre, in the scene's own cloud colours */
cloudStrip(nearSvg, NEAR, { id: 'nc', seed: 400, shade: 'var(--cloud-shade)', lit: 'var(--cloud)', n: w => 9 + Math.floor(w / 22), jitter: 8, sink: .45, lx: .08, ly: .2, lr: .88, litLift: 4,
  rad: (w, t, q) => (w / 17) * (.55 + Math.pow(Math.sin(Math.PI * Math.pow(t, .85)), 1.3) * .95 + q * .25) });
/* far: flatter, smaller, and mixed into the horizon like everything distant */
cloudStrip(farSvg, FAR, { id: 'fc', seed: 600, shade: 'color-mix(in oklab, var(--cloud-shade) 48%, var(--sky-horizon))', lit: 'color-mix(in oklab, var(--cloud) 56%, var(--sky-horizon))', n: w => 10 + Math.floor(w / 18), jitter: 6, sink: .4, lx: .06, ly: .22, lr: .86, litLift: 3,
  rad: (w, t, q) => (w / 26) * (.45 + Math.pow(Math.sin(Math.PI * Math.pow(t, .9)), 1.4) * .8 + q * .2) });
/* place each strip in the same frame as the ridges: scene x 0 at its left edge, its viewBox top at the right height */
function placeFar() { if (!SW) return; const { vb, s: k, ox, oy } = slice();
  for (const [e, y0, h] of [[farSvg, 400, 160], [nearSvg, 350, 170]]) Object.assign(e.style, { left: (ox - vb.x * k).toFixed(1) + 'px', top: (oy + (y0 - vb.y) * k).toFixed(1) + 'px', width: (2880 * k).toFixed(1) + 'px', height: (h * k).toFixed(1) + 'px' }); }
const frame = () => { const b = svg.getBoundingClientRect(), a = b.width / Math.max(1, b.height);
  if (a < 1.2) { const vw = Math.min(1440, Math.max(560, 900 * a)), x0 = Math.min(1440 - vw, Math.max(0, 1000 - vw / 2)); svg.setAttribute('viewBox', `${x0.toFixed(1)} 0 ${vw.toFixed(1)} 900`); }
  else svg.setAttribute('viewBox', `0 0 ${W} ${H}`); orbSvg.setAttribute('viewBox', svg.getAttribute('viewBox')); };
frame();

/* ── sky shader ── */
const sky = (() => {
  /* the sky is drawn on the graphics card. If the browser loses the card's drawing surface (a laptop waking from sleep, a
     driver reset), the canvas would freeze on its last frame while the rest of the scene moves on. So: when the surface is
     lost the canvas steps aside and the CSS gradient behind it (same colours) shows; when it comes back, it is rebuilt */
  const c = document.getElementById('sky'), gl = c.getContext('webgl', { antialias: false });
  if (!gl) { c.style.visibility = 'hidden'; return { draw() {}, resize() {}, setOrb() {}, get orbUV() { return [.5, .5]; } }; }
  const vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const fs = `precision mediump float;uniform vec2 uR,uP;uniform float uT,uG;uniform vec3 uZ,uM,uH,uC,uS,uO;
    float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),u.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),u.x),u.y);}
    float fb(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p*=2.03;a*=.5;}return v;}
    void main(){vec2 uv=gl_FragCoord.xy/uR;float asp=uR.x/uR.y;
      vec3 col=mix(uH,uM,smoothstep(.30,.58,uv.y));col=mix(col,uZ,smoothstep(.56,.95,uv.y));
      vec2 d=(uv-uP)*vec2(asp,1.);col+=uO*uG*exp(-length(d)*2.8);
      col+=(h(gl_FragCoord.xy+fract(uT))-.5)/255.;gl_FragColor=vec4(col,1.);}`; // dither: no banding in long gradients
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
  let pr = null, ok = false; const U = n => gl.getUniformLocation(pr, n), t0 = performance.now(); let orbUV = [.5, .5];
  const setup = () => { pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr);
    ok = !!gl.getProgramParameter(pr, gl.LINK_STATUS); if (!ok) return false;
    gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,1,1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0); return true; };
  const live = () => ok && !gl.isContextLost();
  const draw = () => { if (!live()) { c.style.visibility = 'hidden'; return; } c.style.visibility = '';
    const set = (u, k) => gl.uniform3fv(U(u), h2r(P[k])); set('uZ', 'sky-zenith'); set('uM', 'sky-mid'); set('uH', 'sky-horizon'); set('uC', 'cloud'); set('uS', 'cloud-shade'); set('uO', 'orb');
    gl.uniform2f(U('uP'), orbUV[0], orbUV[1]); { const L = lumH(mix(P['sky-zenith'], P['sky-mid'], .5)); gl.uniform1f(U('uG'), .16 * (1 - .75 * L) * ORB_K); } gl.uniform1f(U('uT'), reduce ? 0 : (performance.now() - t0) / 1000); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); };
  const resize = () => { const k = Math.min(devicePixelRatio, 1.5) * .6; c.width = c.clientWidth * k; c.height = c.clientHeight * k; if (!live()) { c.style.visibility = 'hidden'; return; } gl.viewport(0, 0, c.width, c.height); gl.uniform2f(U('uR'), c.width, c.height); draw(); };
  c.addEventListener('webglcontextlost', e => { e.preventDefault(); ok = false; c.style.visibility = 'hidden'; });
  c.addEventListener('webglcontextrestored', () => { if (setup()) resize(); });
  /* coming back to the tab is when a lost surface is most likely to be noticed: redraw then */
  document.addEventListener('visibilitychange', () => { if (!document.hidden) draw(); });
  if (!setup()) { c.style.visibility = 'hidden'; return { draw() {}, resize() {}, setOrb(u) { orbUV = u; }, get orbUV() { return orbUV; } }; }
  resize(); // static gradient: redrawn on time change and resize only
  return { draw, resize, setOrb(u) { orbUV = u; }, get orbUV() { return orbUV; } };
})();

/* ── stars + commit band ── */
const bandStart = document.getElementById('band-start'), bandToday = document.getElementById('band-today');
const sc = document.getElementById('stars'), ctx = sc.getContext('2d'), tip = document.getElementById('star-tip'), cap = document.getElementById('band-caption');
const r0 = rng(2026), days = []; let streak = 0; const today = new Date();
for (let i = 370; i >= 0; i--) { const d = new Date(today); d.setDate(d.getDate() - i); const wk = d.getDay() % 6 === 0; if (r0() < .08) streak = 3 + Math.floor(r0() * 9);
  let n = 0; if (streak > 0) { n = 2 + Math.floor(r0() * 12); streak--; } else if (r0() < (wk ? .25 : .55)) n = 1 + Math.floor(r0() * 6); days.push({ date: d, n }); }
const bg = Array.from({ length: 220 }, () => ({ x: r0(), y: Math.pow(r0(), 1.6) * .6, r: .4 + r0() * .9, a: .15 + r0() * .5 }));
let band = [], SW = 0, SH = 0, mouse = { x: -999, y: -999 };
/* the bowed grid: GitHub's seven weekday rows, one column per week, laid along a shallow arch so it reads as a chart and
   still sits in the sky like the ecliptic. Columns are spaced evenly along the curve, not along x, so the weeks stay even. */
const WEEKS = Math.ceil(days.length / 7), TOTAL = days.reduce((a, d) => a + d.n, 0), MON = new Intl.DateTimeFormat('en-CA', { month: 'short' });
bandStart.innerHTML = `<svg class="gh" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0c4.42 0 8 3.58 8 8a8.01 8.01 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27s-1.36.09-2 .27c-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8"/></svg><b>${TOTAL.toLocaleString('en-CA')}</b><span>commits</span>`;
bandStart.setAttribute('aria-label', `${TOTAL.toLocaleString('en-CA')} commits this year, on GitHub`);
let GRID = null, gridLift = 0, ORB_AVOID = [];
function arcPts(P0, P1, P2, n) { const S = 400, q = []; let acc = 0, pv = null;
  for (let i = 0; i <= S; i++) { const t = i / S, x = (1-t)**2*P0[0] + 2*(1-t)*t*P1[0] + t*t*P2[0], y = (1-t)**2*P0[1] + 2*(1-t)*t*P1[1] + t*t*P2[1]; if (pv) acc += Math.hypot(x - pv[0], y - pv[1]); q.push([x, y, acc]); pv = [x, y]; }
  const out = []; let j = 0;
  for (let k = 0; k < n; k++) { const L = acc * k / (n - 1); while (j < S - 1 && q[j + 1][2] < L) j++; const a = q[j], b = q[j + 1], f = b[2] > a[2] ? (L - a[2]) / (b[2] - a[2]) : 0, tx = b[0] - a[0], ty = b[1] - a[1], l = Math.hypot(tx, ty) || 1;
    out.push({ x: a[0] + tx * f, y: a[1] + ty * f, tx: tx / l, ty: ty / l, nx: -ty / l, ny: tx / l }); }
  return { pts: out, len: acc }; }
function sizeStars() { const k = Math.min(devicePixelRatio, 2); SW = sc.clientWidth; SH = sc.clientHeight; sc.width = SW * k; sc.height = SH * k; ctx.setTransform(k, 0, 0, k, 0, 0);
  const wide = SW > 1100, phone = SW < 700, xL = wide ? SW * .515 : SW * .06, xR = wide ? SW * .965 : SW * .94,
    top = (phone ? 66 : 74) + (innerWidth <= 900 ? 40 : 0), pad = phone ? 9 : 12, maxY = SH * .42;   /* clear of the header above; above the peaks below */
  let row = Math.min(12, (xR - xL) / (WEEKS - 1) * .84); row = Math.min(row, (maxY - top - pad - 12) / 6);
  /* a phone on its side leaves no sky under the header: the year stays off rather than squeezed into a smear */
  if (row < 4) { GRID = { off: true }; band = []; ORB_PATH = null; placeFar(); bandStart.style.visibility = bandToday.style.visibility = 'hidden'; return; }
  bandStart.style.visibility = bandToday.style.visibility = '';
  const apex = Math.max(SH * (wide ? .16 : .185), top + pad + 3 * row), sag = Math.max(12, Math.min(SH * (wide ? .065 : .0825), maxY - apex - 3 * row));   /* how far the ends drop below the apex */
  const P0 = [xL, apex + sag], P1 = [(xL + xR) / 2, apex - sag], P2 = [xR, apex + sag];
  const F = arcPts(P0, P1, P2, WEEKS); row = Math.min(row, F.len / (WEEKS - 1) * .84); GRID = { F, row, nar: row < 9 };
  band = days.map((day, i) => { const w = Math.floor(i / 7), f = F.pts[w], off = (i % 7 - 3) * row; return { x: f.x + f.nx * off, y: f.y + f.ny * off, cx: f.x, cy: f.y, nx: f.nx, ny: f.ny, w, day }; });
  /* the total leads into the grid from the left beside the intro; across the full width it sits under the grid's start,
     inside the arch, so the sun and moon are told to keep clear of it too */
  const s0 = F.pts[0], last = band[band.length - 1]; bandStart.dataset.pos = wide ? 'left' : 'below'; ORB_AVOID = [];
  if (!wide) { const ax = s0.x + s0.nx * 3 * row - 4, ay = s0.y + s0.ny * 3 * row + 8, bw = bandStart.offsetWidth || 120, bh = bandStart.offsetHeight || 26;
    for (let x = 0; x <= bw; x += 10) ORB_AVOID.push([ax + x, ay], [ax + x, ay + bh]); }
  fitOrb(); placeFar(); bandStart.style.left = (wide ? s0.x : s0.x + s0.nx * 3 * row) + 'px'; bandStart.style.top = (wide ? s0.y : s0.y + s0.ny * 3 * row) + 'px';
  bandToday.style.left = last.x + 'px'; bandToday.style.top = last.y + 'px'; }
let reveal = reduce ? 1 : 0;
function drawStars() { if (!SW || !GRID) return; ctx.clearRect(0, 0, SW, SH); const A = Math.min(1, P.stars), D = 1 - A, col = '#eef4ff', N = band.length, R = reveal * N, { F, row, nar, off } = GRID, GF = gridFade == null ? 1 : gridFade;
  /* night: glowing stars. day: the same year, charted in the sky's own ink, so the record never disappears */
  /* by day the grid is drawn in the land's own dark, the colour of the treeline, so it sits in the scene instead of on it */
  const dayInk = SKYINK === INK ? SKYINK : mix(P.ground, P['sky-mid'], .1), ink = D > .01 ? mix(col, dayInk, D) : col;
  if (A > .01) { ctx.fillStyle = col; for (const s of bg) { ctx.globalAlpha = s.a * A * (s.y < .45 ? 1 : Math.max(0, 1 - (s.y - .45) * 5)); ctx.beginPath(); ctx.arc(s.x * SW, s.y * SH, s.r, 0, 7); ctx.fill(); }
    /* a faint milky way behind the grid */
    if (!off && GF > .005) { ctx.save(); ctx.globalAlpha = .06 * A * GF; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.filter = `blur(${nar ? 10 : 16}px)`; ctx.lineWidth = row * 7; ctx.beginPath();
    F.pts.forEach((p, w) => { if (w * 7 <= R) (w ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); }); ctx.stroke(); ctx.restore(); } }
  if (off || GF < .005) { ctx.globalAlpha = 1; return; }
  /* every day in its row: a pinprick for a quiet day, a star sized by its commits otherwise; the brightest few glow at night */
  ctx.fillStyle = ink; const r0 = Math.max(.65, row * .075), rk = Math.max(.32, row * .042), dot0 = Math.max(.55, row * .07);
  for (let i = 0; i < N && i <= R; i++) { const p = band[i], n = p.day.n, nd = Math.hypot(p.x - mouse.x, p.y - mouse.y), edge = reveal < 1 ? Math.max(0, 1 - (R - i) / 18) : 0,
      boost = (nd < 120 ? (1 - nd / 120) * .35 : 0) + edge * .8 + gridLift * .22;
    if (!n) { ctx.globalAlpha = GF * Math.min(1, .18 * A + .2 * D + boost * .3); ctx.beginPath(); ctx.arc(p.x, p.y, dot0, 0, 7); ctx.fill(); continue; }
    const q = Math.min(1, n / 13), r = r0 + Math.sqrt(n) * rk + edge * .8; ctx.globalAlpha = GF * Math.min(1, .4 + .58 * q + boost); ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 7); ctx.fill();
    if (A > .01 && q > .8) { ctx.globalAlpha *= .1 * A * q; ctx.beginPath(); ctx.arc(p.x, p.y, r * 2.8, 0, 7); ctx.fill(); } }
  /* month names on the outer edge, set along the curve like the ecliptic on a star chart */
  ctx.save(); ctx.font = `500 ${nar ? 9 : 10.5}px ${getComputedStyle(root).getPropertyValue('--font-sign')}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = ink;
  for (let w = 1; w < WEEKS - 2; w++) { if (w * 7 > R) break; const first = days.slice(w * 7, w * 7 + 7).find(d => d.date.getDate() === 1); if (!first) continue;
    const f = F.pts[w], o = 3 * row + (nar ? 9 : 12); ctx.globalAlpha = .62 * GF; ctx.setTransform(sc.width / SW, 0, 0, sc.height / SH, 0, 0); ctx.translate(f.x - f.nx * o, f.y - f.ny * o); ctx.rotate(Math.atan2(f.ty, f.tx)); ctx.fillText(MON.format(first.date), 0, 0); }
  ctx.restore();
  /* today: the same ring that marks today at the end of the trail */
  if (reveal >= 1 && N) { const t = band[N - 1]; ctx.globalAlpha = (.65 + .35 * A) * GF; ctx.strokeStyle = D > .01 ? mix('#ffcb52', ink, Math.min(1, D * .8)) : '#ffcb52'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(t.x, t.y, nar ? 5 : 6.5, 0, 7); ctx.stroke(); }
  ctx.globalAlpha = 1; }
if (document.fonts) document.fonts.ready.then(() => drawStars());
bandStart.addEventListener('pointerenter', () => { gridLift = 1; drawStars(); }); bandStart.addEventListener('pointerleave', () => { gridLift = 0; drawStars(); });
bandStart.addEventListener('focus', () => { gridLift = 1; drawStars(); }); bandStart.addEventListener('blur', () => { gridLift = 0; drawStars(); });
const fmtD = new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' });
/* the hero's box is kept, not measured on every move: a measurement mid-slide would force a layout */
let heroBox = null; const heroAt = () => heroBox || (heroBox = hero.getBoundingClientRect());
addEventListener('scroll', () => { heroBox = null; }, { passive: true, capture: true }); addEventListener('resize', () => { heroBox = null; });
hero.addEventListener('pointermove', e => { const b = heroAt(); mouse = { x: e.clientX - b.left, y: e.clientY - b.top };
  document.getElementById('cursor-light').style.transform = `translate(${mouse.x}px,${mouse.y}px)`;
  const vis = (PAGE || 'home') === 'home'; let best = null, bd = 12; if (vis) for (const p of band) { const d = Math.hypot(p.x - mouse.x, p.y - mouse.y); if (d < bd) { bd = d; best = p; } }
  if (best) { tip.textContent = `${fmtD.format(best.day.date)}: ${best.day.n ? best.day.n + (best.day.n === 1 ? ' commit' : ' commits') : 'no commits'}`; tip.style.left = best.x + 'px'; tip.style.top = best.y + 'px'; tip.classList.add('on'); } else tip.classList.remove('on');
  const near = vis && band.some(p => Math.hypot(p.x - mouse.x, p.y - mouse.y) < 40); cap.style.left = (SW < 700 ? 20 : SW * .62) + 'px'; cap.style.top = (SW < 700 ? SH * .42 : SH * .38) + 'px'; cap.classList.toggle('on', near);
  if (!reduce && vis) drawStars(); });
hero.addEventListener('pointerleave', () => { mouse = { x: -999, y: -999 }; tip.classList.remove('on'); cap.classList.remove('on'); drawStars(); });
const shoot = () => { if (reduce || P.stars < .6 || document.hidden) return; const r = rng(Date.now() & 0xffff), x0 = SW * (.45 + r() * .4), y0 = SH * (.05 + r() * .15), len = 160 + r() * 120, st = performance.now();
  const step = now => { const t = (now - st) / 750; drawStars(); if (t < 1) { const e = 1 - (1 - t) ** 3, x = x0 - e * len, y = y0 + e * len * .45, g = ctx.createLinearGradient(x, y, x + 70, y - 32);
    g.addColorStop(0, '#eef4ff'); g.addColorStop(1, 'transparent'); ctx.strokeStyle = g; ctx.globalAlpha = 1 - t; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 70, y - 32); ctx.stroke(); ctx.globalAlpha = 1; requestAnimationFrame(step); } else drawStars(); };
  requestAnimationFrame(step); };
(function sched() { setTimeout(() => { shoot(); sched(); }, 45000 + Math.random() * 45000); })();

/* ── per-element sky ink: predict the shader's colour behind each [data-sky] element and pick the ink that reads best ── */
const skyEls = [...document.querySelectorAll('[data-sky]')], DARK_INK = '#2b0b27';
const lerpHex = (a, b, t) => { const A = h2r(a), B = h2r(b); return '#' + A.map((v, i) => Math.round((v + (B[i] - v) * t) * 255).toString(16).padStart(2, '0')).join(''); };
const sstep = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
function skyAt(u, v) { /* u, v: 0..1 across the scene, v up */ let c = lerpHex(P['sky-horizon'], P['sky-mid'], sstep(.30, .58, v)); c = lerpHex(c, P['sky-zenith'], sstep(.56, .95, v));
  const o = sky.orbUV || [.5, .5], asp = SW / Math.max(1, SH), g = .16 * (1 - .75 * lumH(mix(P['sky-zenith'], P['sky-mid'], .5))) * ORB_K * Math.exp(-Math.hypot((u - o[0]) * asp, v - o[1]) * 2.8);
  const C = h2r(c), O = h2r(P.orb); return '#' + C.map((x, i) => Math.round(Math.min(1, x + O[i] * g) * 255).toString(16).padStart(2, '0')).join(''); }
function inkSky() { if (!SW) return; inkPage(); const sb = sc.getBoundingClientRect();
  for (const e of skyEls) { const b = e.getBoundingClientRect(); if ((b.top + b.bottom) / 2 > sb.top + sb.height * .62 || !b.width) { e.style.color = ''; delete e.dataset.ink; continue; } /* lower in the scene it's ridges and ground, not sky */
    const ys = e.dataset.sky === 'span' ? [b.top + b.height * .15, b.top + b.height * .5, b.bottom - b.height * .15] : [b.top + b.height / 2], xs = [b.left + 4, (b.left + b.right) / 2, b.right - 4];
    let li = 99, da = 99; for (const y of ys) for (const x of xs) { const bg = skyAt((x - sb.left) / sb.width, 1 - (y - sb.top) / sb.height); li = Math.min(li, contrastH(INK, bg)); da = Math.min(da, contrastH(DARK_INK, bg)); }
    const light = li * 1.25 >= da; e.style.color = light ? INK : DARK_INK; e.dataset.ink = light ? 'light' : 'dark'; }
  /* the greeting keeps to the trail's orange, moved only as far as the sky behind it needs: deeper against pale and
     golden skies, lighter against dark ones, never under 3.3:1, which large lettering needs */
  const hey = document.querySelector('.hero-head .hey'); if (hey) { const b = hey.getBoundingClientRect(); if (b.width) { const bgs = [];
    for (const fy of [.25, .6, .9]) for (const fx of [.05, .35, .65, .95]) bgs.push(skyAt((b.left + b.width * fx - sb.left) / sb.width, 1 - (b.top + b.height * fy - sb.top) / sb.height));
    /* it moves the same way as the name beside it, darker with a dark name and lighter with a light one, so the pair
       always reads as one */
    const nm = document.querySelector('.hero-title .t-name'), toward = nm && nm.dataset.ink === 'dark' ? '#4a1404' : '#ffe8d8';
    const worst = c => Math.min(...bgs.map(g => contrastH(c, g))), BASE = '#ff6b3d', cands = [];
    for (let k = 0; k <= 12; k++) cands.push([k, lerpHex(BASE, toward, k / 12)]);
    let pick = null; for (const [, c] of cands) if (worst(c) >= 3.3) { pick = c; break; }
    if (!pick) pick = cands.reduce((a, c) => worst(c[1]) > worst(a[1]) ? c : a)[1];
    hey.parentElement.style.setProperty('--hey-ink', pick);   /* on the head, so the orange rule under the name takes the same shade */ const lighter = lumH(pick) > lumH(bgs[5]); hey.dataset.ink = lighter ? 'light' : 'dark'; } }
}

/* ── apply time ── */
/* the sky is shared: the orb's arc is fitted per viewport so the sun and moon always pass beneath the commit band, never across it */
const slice = () => { const vb = svg.viewBox.baseVal, s = Math.max(SW / vb.width, SH / vb.height); return { vb, s, ox: (SW - vb.width * s) / 2, oy: SH - vb.height * s }; };
let ORB_PATH = null;
/* the sun rides as high as its natural arc allows, gliding just beneath the band where they meet, like the sun along the ecliptic */
function fitOrb() { if (!SW || !band.length) return; const { vb, s, ox, oy } = slice(), need = 48 * s + (SW < 700 ? 10 : 16), base = oy + (650 - vb.y) * s;
  const line = band.filter((_, i) => i % 7 === 0 || i % 7 === 6).map(p => [p.x, p.y]), last = band[band.length - 1];
  line.push([last.x, last.y], ...ORB_AVOID); /* the Today ring sits on the band's end; its label sits outside the arch, away from the sun */
  const top = Math.min(500 * s, base - 70), M = 96, lim = [], hs = [];
  const clear = (x, y) => { for (const [bx, by] of line) if (Math.hypot(x - bx, y - by) < need) return false; return true; };
  for (let i = 0; i <= M; i++) { const q = i / M, x = ox + (660 + 760 * q - vb.x) * s, nat = top * Math.pow(Math.sin(Math.PI * q), .55); let lo = 0, hi = nat;
    if (clear(x, base - hi)) lo = hi; else for (let k = 0; k < 16; k++) { const m = (lo + hi) / 2; if (clear(x, base - m)) lo = m; else hi = m; }
    lim.push(lo); hs.push(lo); }
  for (let pass = 0; pass < 24; pass++) { const c = hs.slice(); for (let i = 1; i < M; i++) hs[i] = Math.min(lim[i], (c[i - 1] + 2 * c[i] + c[i + 1]) / 4); }
  ORB_PATH = hs.map(h => 650 - h / s); }
function orbPos(h) { const day = h >= 6 && h <= 19.5, p = day ? (h - 6) / 13.5 : (((h - 19.5) + 24) % 24) / 10.5, q = Math.min(1, Math.max(0, p));
  let y = 650 - 500 * Math.pow(Math.sin(Math.PI * q), .55); if (ORB_PATH) { const f = q * (ORB_PATH.length - 1), i = Math.min(ORB_PATH.length - 2, Math.floor(f)), t = f - i; y = ORB_PATH[i] + (ORB_PATH[i + 1] - ORB_PATH[i]) * t; }
  return { x: 660 + 760 * p, y, day }; }
function applyTime(h) { hour = ((h % 24) + 24) % 24; P = paletteAt(hour);
  for (const k in P) if (typeof P[k] === 'string') root.style.setProperty('--' + k, P[k]);
  root.style.setProperty('--night', Math.min(1, P.stars).toFixed(3)); if (typeof tintSky === 'function') tintSky(); birdsAtDawn(); if (typeof mtnLight === 'function') mtnLight(); landsLight();
  root.style.setProperty('--fog', P.fog.toFixed(3)); ORB_K = hour >= 6 && hour <= 19.5 ? 1 : .3 + .7 * MOON_K; root.style.setProperty('--halo', ((.4 - .3 * lumH(mix(P['sky-zenith'], P['sky-mid'], .5))) * ORB_K).toFixed(3));
  { const sky = mix(P['sky-zenith'], P['sky-mid'], .35), DARK = '#2b0b27', light = contrastH(INK, sky) >= contrastH(DARK, sky);
    SKYINK = light ? INK : DARK; root.style.setProperty('--sky-ink', SKYINK); root.style.setProperty('--sky-ink-bg', light ? P.ground : '#fff3ea'); }
  const o = orbPos(hour); orb.setAttribute('cx', o.x); orb.setAttribute('cy', o.y); orb.setAttribute('r', o.day ? 48 : 40); orbHalo.setAttribute('cx', o.x); orbHalo.setAttribute('cy', o.y);
  moonShade.setAttribute('d', o.day ? '' : moonShadow(o.x, o.y, 40, MOON_F)); if (lakeMoon) lakeMoon.setAttribute('d', o.day ? '' : moonShadow(820, 146, 34, MOON_F));
  const { vb, s: k, ox, oy } = slice(), sx = SW ? (ox + (o.x + (ORB_DX || 0) - vb.x) * k) / SW : .5, sy = SH ? (oy + (o.y + (ORB_DY || 0) - vb.y) * k) / SH : .5; sky.setOrb && sky.setOrb([Math.min(1.2, Math.max(-.2, sx)), 1 - sy]);
  /* the sky and its ink follow the clock whenever the scene is in view: always on the tab pages, where it fills the screen, and on
     the landing page while the hero is on screen. Measured directly, not left to an observer that an embedding frame can mislead */
  if (heroSeen()) { sky.draw(); drawStars(); inkSky(); } else heroDirty = true;
  /* in the day cycle the clock reads in ten-minute steps, so the header isn't a ticking counter */
  const shown = mode === 'cycle' && !dragging ? (Math.round(hour * 6) / 6) % 24 : hour;
  document.getElementById('time-label').textContent = fmtTime(shown); document.getElementById('phase-label').textContent = phaseName(hour);
  document.getElementById('dial').style.setProperty('--dial', ((hour / 24) * 360 + 180).toFixed(1) + 'deg');
  document.getElementById('tp-now').textContent = fmtTime(shown); const rg = document.getElementById('tp-range'); if (!dragging) rg.value = Math.round(hour * 60) % 1440;
  document.getElementById('local-time').textContent = mode === 'cycle' ? `Day cycle: ${fmtTime(shown)} at the lookout. Your time is ${fmtTime(nowHours())}.`
    : manual ? `Showing ${fmtTime(hour)} at the lookout. Your time is ${fmtTime(nowHours())}.` : `Your time: ${fmtTime(hour)}, so it's ${phaseName(hour).toLowerCase()} at the lookout.`;
  document.getElementById('local-time').textContent += ` Tonight's moon: ${MOON_NAME}.`;
  if (typeof syncPanel === 'function') syncPanel();
  root.style.setProperty('--theme-color', P.ground); }
// keep up with the real clock
setInterval(() => { if (mode === 'live' && !manual && !tweenRAF) applyTime(nowHours()); }, 60000);
/* the hero's canvases and sky ink only redraw while it's on screen; the section colours still follow */
let heroVis = true, heroDirty = false;
function heroSeen() { if (typeof PAGE !== 'undefined' && PAGE && PAGE !== 'home') return true; const r = document.getElementById('lookout').getBoundingClientRect(); return r.width > 0 && r.bottom > 0 && r.top < innerHeight; }
addEventListener('scroll', () => { if (heroDirty && heroSeen()) { heroDirty = false; sky.draw(); drawStars(); inkSky(); } }, { passive: true });
new IntersectionObserver(([e]) => { heroVis = e.isIntersecting; if (heroVis && heroDirty) { heroDirty = false; sky.draw(); drawStars(); inkSky(); } }).observe(document.getElementById('lookout'));

/* time panel */
const tpBtn = document.getElementById('time-btn'), tp = document.getElementById('timepanel'), rangeEl = document.getElementById('tp-range');
rangeEl.style.setProperty('--track', 'linear-gradient(90deg,' + Array.from({ length: 25 }, (_, i) => { const p = paletteAt(i); return `${mix(p['sky-zenith'], p['ridge-2'], .45)} ${(i / 24 * 100).toFixed(1)}%`; }).join(',') + ')');
tpBtn.onclick = () => { const o = !tp.classList.contains('open'); tp.classList.toggle('open', o); tpBtn.setAttribute('aria-expanded', o); };
/* ── time modes ── */
const CYCLE_MINUTES = 8; // one full day; a little quicker through the night (speed × (1 + stars))
const cycleRate = (() => { let T = 0; for (let i = 0; i < 240; i++) T += .1 / (1 + Math.min(1, paletteAt(i / 10 + .05).stars)); return T / (CYCLE_MINUTES * 60); })();
const modeSeg = document.getElementById('tp-mode'), tpHelp = document.getElementById('tp-help'), tpAct = document.getElementById('tp-act');
let cycleRAF = null, cycleLast = 0, cycleApplied = 0, cyclePaused = false, tweenRAF = null;
function cycleTick(now) { if (mode !== 'cycle' || cyclePaused || dragging) { cycleRAF = null; return; }
  const dt = Math.min(.25, (now - cycleLast) / 1000); cycleLast = now; hour = (hour + dt * cycleRate * (1 + Math.min(1, P.stars))) % 24;
  if (now - cycleApplied > 100) { cycleApplied = now; applyTime(hour); } cycleRAF = requestAnimationFrame(cycleTick); }
const startCycle = () => { if (cycleRAF || tweenRAF || mode !== 'cycle' || cyclePaused) return; cycleLast = cycleApplied = performance.now(); cycleRAF = requestAnimationFrame(cycleTick); };
const stopCycle = () => { if (cycleRAF) cancelAnimationFrame(cycleRAF); cycleRAF = null; };
/* glide to an hour the short way round the clock, then carry on in the current mode */
function tweenTo(target, ms = 1200) { stopCycle(); if (tweenRAF) cancelAnimationFrame(tweenRAF); tweenRAF = null;
  const from = hour, d = ((target - from + 36) % 24) - 12, st = performance.now();
  if (reduce || Math.abs(d) < .02) { applyTime(target); startCycle(); return; }
  const step = now => { const t = Math.min(1, (now - st) / ms), e = t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; applyTime(from + d * e);
    if (t < 1) tweenRAF = requestAnimationFrame(step); else { tweenRAF = null; startCycle(); } };
  tweenRAF = requestAnimationFrame(step); }
function syncPanel() {
  modeSeg.querySelectorAll('button').forEach(b => { const on = b.dataset.m === mode; b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; });
  tpHelp.textContent = mode === 'cycle' ? `One slow day every ${CYCLE_MINUTES} minutes, a little quicker through the night. Drag to jump; it carries on from there.` : 'The scene follows your clock. Drag to see the rest of the day.';
  tpAct.textContent = mode === 'cycle' ? (cyclePaused ? 'Resume' : 'Pause') : 'Back to now'; tpAct.disabled = mode === 'live' && !manual; }
function setMode(m) { if (m === mode && !(m === 'live' && manual)) return; mode = m; document.documentElement.dataset.time = m; try { localStorage.setItem('scene-mode', m); } catch (e) {}
  if (m === 'cycle') { manual = false; cyclePaused = false; syncPanel(); applyTime(hour); startCycle(); }
  else { stopCycle(); manual = false; syncPanel(); tweenTo(nowHours()); } }
const jump = h => { if (mode === 'live') manual = true; tweenTo(h, 900); };
modeSeg.addEventListener('click', e => { const b = e.target.closest('button'); if (b) setMode(b.dataset.m); });
modeSeg.addEventListener('keydown', e => { if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return; e.preventDefault(); setMode(mode === 'live' ? 'cycle' : 'live'); modeSeg.querySelector('[aria-checked="true"]').focus(); });
tpAct.onclick = () => { if (mode === 'cycle') { cyclePaused = !cyclePaused; cyclePaused ? stopCycle() : startCycle(); syncPanel(); } else { manual = false; syncPanel(); tweenTo(nowHours()); } };
rangeEl.addEventListener('pointerdown', () => { dragging = true; stopCycle(); });
const endDrag = () => { if (!dragging) return; dragging = false; applyTime(hour); startCycle(); };
addEventListener('pointerup', endDrag); rangeEl.addEventListener('change', endDrag); rangeEl.addEventListener('blur', endDrag);
rangeEl.oninput = () => { if (tweenRAF) { cancelAnimationFrame(tweenRAF); tweenRAF = null; } if (mode === 'live') manual = true; applyTime(+rangeEl.value / 60); };
addEventListener('click', e => { if (tp.classList.contains('open') && !tp.contains(e.target) && !tpBtn.contains(e.target)) { tp.classList.remove('open'); tpBtn.setAttribute('aria-expanded', false); } });

/* ── the trail through the descent ── */
const descent = document.getElementById('descent'), pathSvg = document.getElementById('path');
let trailPath, litRect, hikerG, total = 0;
/* every signpost states its height; between two posts the grade is even. The hiker's readout and the contour lines both read from this,
   so the 1,250 m line is where the hiker says 1,250 m */
let ELEV = [], PANELS = [];
function measureElev() { const top = descent.getBoundingClientRect().top;
  ELEV = [...descent.querySelectorAll('.signpost')].filter(e => e.offsetParent !== null).map(s => [s.getBoundingClientRect().bottom - top - 4, +s.querySelector('.elev').textContent.replace(/\D/g, '')]).sort((a, b) => a[0] - b[0]); }
function elevAt(y) { const E = ELEV; if (!E.length) return 0; if (y <= E[0][0]) return E[0][1];
  for (let i = 1; i < E.length; i++) if (y <= E[i][0]) { const [y0, e0] = E[i - 1], [y1, e1] = E[i]; return e0 + (e1 - e0) * (y - y0) / ((y1 - y0) || 1); }
  return E[E.length - 1][1]; }
function buildTrail() { pathSvg.innerHTML = ''; measureElev(); const db = descent.getBoundingClientRect(), pts = [...descent.querySelectorAll('[data-wp]')].filter(e => e.offsetParent !== null).map(e => { const b = e.getBoundingClientRect();
    const isSign = e.classList.contains('signpost'); return [isSign ? b.left - db.left + 32 : b.left - db.left + b.width / 2, isSign ? b.bottom - db.top - 4 : b.top - db.top + b.height / 2]; });
  if (!pts.length) { trailPath = null; return; }
  pts.unshift([pts[0][0] + 40, 0]);
  let d = `M${pts[0][0]} ${pts[0][1]}`; for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], dy = (y1 - y0) * .8; d += `C${x0} ${y0 + dy} ${x1} ${y1 - dy} ${x1} ${y1}`; }
  const lastP = pts[pts.length - 1], nar = innerWidth <= 900, ex = nar ? Math.max(12, lastP[0] - 34) : lastP[0] + 260, cx = nar ? lastP[0] - 30 : lastP[0] + 200;
  d += `C${lastP[0]} ${lastP[1] + 120} ${cx} ${descent.offsetHeight - 300} ${ex} ${descent.offsetHeight - 260}`;
  pathSvg.setAttribute('viewBox', `0 0 ${db.width} ${descent.offsetHeight}`);
  trailPath = el('path', { d, class: 'trail' }, pathSvg); total = trailPath.getTotalLength();
  /* one step per day: oldest at the summit, today at the lake. step size follows that day's commits */
  const NS = 'http://www.w3.org/2000/svg', defs = el('defs', {}, pathSvg), cp = el('clipPath', { id: 'walked-clip' }, defs); litRect = el('rect', { x: -50, y: 0, width: db.width + 100, height: 0 }, cp);
  const base = el('g', { class: 'steps' }, pathSvg), lit = el('g', { class: 'steps-lit', 'clip-path': 'url(#walked-clip)' }, pathSvg), N = days.length;
  let dots = '', glow = ''; for (let i = 0; i < N; i++) { const q = trailPath.getPointAtLength(total * (i + .5) / N), n = days[i].n, r = n ? .9 + Math.sqrt(n) * .55 : .6;
    const c = `<circle cx="${q.x.toFixed(1)}" cy="${q.y.toFixed(1)}" r="${r.toFixed(2)}"${n ? '' : ' opacity=".45"'}/>`; dots += c; glow += c; }
  base.innerHTML = dots; lit.innerHTML = glow;
  const end = trailPath.getPointAtLength(total); el('circle', { cx: end.x, cy: end.y, r: 7, class: 'today' }, pathSvg);
  hikerG = el('g', {}, pathSvg); el('circle', { r: 5.5, class: 'hiker' }, hikerG);
  /* where the project pictures and the milestone text stand, so the hiker's label can step aside when it would run under one */
  { const d0 = descent.getBoundingClientRect(); PANELS = [...descent.querySelectorAll('.prow-frame, .msx-row, .msx-group, .print')].filter(e => e.offsetParent !== null).map(e => { const b = e.getBoundingClientRect(); return [b.left - d0.left - 6, b.top - d0.top - 6, b.right - d0.left + 6, b.bottom - d0.top + 30]; }); }
  markStops(); updateTrail(); }
function updateTrail() { if (!trailPath) return; let target = scrollY + innerHeight * .55 - (descent.getBoundingClientRect().top + scrollY);
  { const maxS = document.documentElement.scrollHeight - innerHeight, k = Math.min(1, Math.max(0, (scrollY - (maxS - innerHeight * .5)) / (innerHeight * .5))), endY = trailPath.getPointAtLength(total).y + 1;
    if (endY > target) target += (endY - target) * k * k; }
  if (target < 0) { hikerG.style.opacity = 0; litRect.setAttribute('height', 0); return; }
  let lo = 0, hi = total; for (let i = 0; i < 22; i++) { const mid = (lo + hi) / 2; if (trailPath.getPointAtLength(mid).y < target) lo = mid; else hi = mid; }
  const p = trailPath.getPointAtLength(lo); passStops(p.y); hikerG.style.opacity = 1; hikerG.setAttribute('transform', `translate(${p.x} ${p.y})`);
  litRect.setAttribute('height', Math.max(0, p.y + 1));
}

/* forest strips between sections */
document.querySelectorAll('[data-strip]').forEach((s, i) => { const v = el('svg', { viewBox: '0 0 1440 110', preserveAspectRatio: 'none' }, s), r = rng(91 + i), n = noise1(91 + i); let x = 0;
  // the next section's ground rises into the one above it, with its treeline: the same layering as the hero
  let ground = 'M0 110L0 70'; for (let x = 0; x <= 1440; x += 8) ground += `L${x} ${(70 - fbm1(n, x / 160) * 18).toFixed(1)}`; ground += 'L1440 110Z';
  let trees = ''; x = 0; while (x < 1440) { const h = 20 + r() * 44, y = 70 - fbm1(n, x / 160) * 18; trees += pine(+x.toFixed(1), +(y + 3).toFixed(1), +h.toFixed(1), +(h * .36).toFixed(1)); x += 8 + r() * 30; }
  el('path', { d: ground, style: 'fill:var(--bg)' }, v); el('path', { d: trees, style: 'fill:var(--bg)' }, v); });

/* where each signpost meets the ground: a mound, two small pines, some grass */
document.querySelectorAll('.signpost, .finger').forEach((sp, i) => { const v = el('svg', { class: 'tuft', viewBox: '0 0 130 36', 'aria-hidden': 'true' }), r = rng(700 + i), c = 'color-mix(in oklab, var(--bg) 62%, var(--ridge-5))';
  el('path', { d: 'M0 36 C18 24 44 20 64 21 C88 22 112 27 130 36Z', fill: c }, v);
  el('path', { d: pine(14, 30, 26, 10) + pine(112, 32, 18, 7), fill: c }, v);
  let gr = ''; for (let k = 0; k < 9; k++) { const x = 36 + k * 7 + r() * 4, h = 5 + r() * 7; gr += `M${x.toFixed(1)} 24L${(x + 1.5).toFixed(1)} ${(24 - h).toFixed(1)}L${(x + 3).toFixed(1)} 24Z`; }
  el('path', { d: gr, fill: c }, v); sp.appendChild(v); });


/* ── one order, top to bottom. The sign, the map, the highlights and the nav skip ahead along it:
   a quick, eased run down the trail, so the hiker visibly hurries to the stop instead of the page jumping ── */
let ffRAF = 0, ffUntil = 0; const ffStop = () => { cancelAnimationFrame(ffRAF); ffRAF = 0; };
['wheel', 'touchstart', 'keydown'].forEach(ev => addEventListener(ev, () => ffRAF && ffStop(), { passive: true }));
function ff(target) { if (!target) return; ffStop(); const y0 = scrollY, top = target.getBoundingClientRect().top + scrollY - (target.classList.contains('stop') ? innerHeight * .3 : 24);
  const y1 = Math.max(0, Math.min(document.documentElement.scrollHeight - innerHeight, top));
  try { history.replaceState(null, '', '#' + target.id); } catch (e) {}
  if (reduce || Math.abs(y1 - y0) < 4) { scrollTo(0, y1); return; }
  const D = Math.min(1700, 520 + Math.abs(y1 - y0) * .22), t0 = performance.now(); ffUntil = t0 + D + 500; const ease = u => u < .5 ? 4 * u * u * u : 1 - (-2 * u + 2) ** 3 / 2;
  const step = now => { const u = Math.max(0, Math.min(1, (now - t0) / D)); scrollTo(0, y0 + (y1 - y0) * ease(u)); ffRAF = u < 1 ? requestAnimationFrame(step) : 0; };
  ffRAF = requestAnimationFrame(step); }
document.querySelectorAll('a[data-ff]').forEach(a => a.addEventListener('click', e => { let t = document.getElementById(a.getAttribute('href').slice(1)); if (!t) return; e.preventDefault();
  ff(t); }));

/* ── contour lines under a section: the even grade between signposts, rumpled by a little 2D noise, traced every 10 m with marching squares.
   Drawn taller than the section, so a sign dropping its notice uncovers more ground instead of stretching it ── */
const noise2 = seed => { const r = rng(seed), P = Array.from({ length: 256 }, (_, i) => i), G = Array.from({ length: 256 }, () => r() * 2 - 1);
  for (let i = 255; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [P[i], P[j]] = [P[j], P[i]]; }
  const g = (i, j) => G[(P[i & 255] + j) & 255];
  return (x, y) => { const i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy), a = g(i, j), b = g(i + 1, j), c = g(i, j + 1), d = g(i + 1, j + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; }; };
const TERRAIN = { cell: 16, scale: 1 / 420, amp: 24, step: 10, index: 50, headroom: 1600 };
let terrainQ = 0; const queueTerrain = () => { clearTimeout(terrainQ); terrainQ = setTimeout(drawTerrain, 140); };
function drawTerrain() { if (!ELEV.length) measureElev(); const dTop = descent.getBoundingClientRect().top;
  document.querySelectorAll('.sec-bg').forEach((bg, k) => { const sec = bg.parentElement, w = sec.clientWidth, top = sec.getBoundingClientRect().top - dTop, key = `${w}x${sec.offsetHeight}@${Math.round(top)}`;
    if (bg.dataset.key === key) return; bg.dataset.key = key;
    const { cell: C, scale: S, amp, step, index } = TERRAIN, h = sec.offsetHeight + TERRAIN.headroom, nx = Math.ceil(w / C) + 1, ny = Math.ceil(h / C) + 1, F = new Float32Array(nx * ny), n = noise2(311 + ({ work: 0, projects: 1, milestones: 2, lately: 3, contact: 4, viewpoint: 5, trailhead: 6 }[sec.id] ?? k) * 7);
    for (let j = 0; j < ny; j++) { const y = j * C, base = elevAt(top + y);
      for (let i = 0; i < nx; i++) { const x = i * C; let v = 0, a = 1, f = S; for (let o = 0; o < 3; o++) { v += a * n(x * f + o * 31.7, y * f + o * 17.3); a *= .42; f *= 2.07; } F[j * nx + i] = base + v * amp; } }
    let minor = '', major = ''; const at = (i, j) => F[j * nx + i], P = (x, y) => `${x.toFixed(1)} ${y.toFixed(1)}`;
    for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
      const a = at(i, j), b = at(i + 1, j), c = at(i + 1, j + 1), d = at(i, j + 1), lo = Math.min(a, b, c, d), hi = Math.max(a, b, c, d), x0 = i * C, y0 = j * C;
      for (let L = Math.ceil(lo / step) * step; L < hi; L += step) {
        const e = []; // where the level crosses each edge of the cell
        if ((a < L) !== (b < L)) e.push([x0 + C * (L - a) / (b - a), y0]);
        if ((b < L) !== (c < L)) e.push([x0 + C, y0 + C * (L - b) / (c - b)]);
        if ((c < L) !== (d < L)) e.push([x0 + C * (1 - (L - c) / (d - c)), y0 + C]);
        if ((d < L) !== (a < L)) e.push([x0, y0 + C * (1 - (L - d) / (a - d))]);
        let seg = ''; for (let q = 0; q + 1 < e.length; q += 2) seg += `M${P(...e[q])}l${P(e[q + 1][0] - e[q][0], e[q + 1][1] - e[q][1])}`;
        if (L % index === 0) major += seg; else minor += seg; } }
    bg.innerHTML = ''; const v = el('svg', { width: w, height: h, viewBox: `0 0 ${w} ${h}` }, bg);
    el('path', { d: minor, class: 'ct' }, v); el('path', { d: major, class: 'ct idx' }, v);
    const vl = el('svg', { class: 'lit', width: w, height: h, viewBox: `0 0 ${w} ${h}` }, bg); el('path', { d: minor, class: 'ct' }, vl); el('path', { d: major, class: 'ct idx' }, vl);
    const gl = document.createElement('div'); gl.className = 'glow'; bg.appendChild(gl);
    /* index lines carry their height in the right margin, where there is room for it */
    const signs = sec.querySelector('.signs, .msx, .prints, .lake-row'), right = signs ? signs.getBoundingClientRect().right - sec.getBoundingClientRect().left : w, room = w - right;
    if (room >= 56) { const lx = right + Math.min(room / 2, 64), li = Math.round(lx / C), fmt = new Intl.NumberFormat('en-CA'), seen = new Set();
      for (let j = 0; j < ny - 1; j++) { const a = at(li, j), b = at(li, j + 1), L = Math.floor(Math.max(a, b) / index) * index;
        if (L > Math.min(a, b) && L <= Math.max(a, b) && !seen.has(L)) { seen.add(L); const y = j * C + C * (L - a) / (b - a);
          el('text', { x: lx.toFixed(1), y: y.toFixed(1) }, v).textContent = fmt.format(L); } } } }); }

/* the foot of every sign post: a low mound and some grass, so the boards stand in ground rather than float */
document.querySelectorAll('.wsign-sign').forEach((sg, i) => [.09, .91].forEach((fx, k) => { const r = rng(900 + i * 2 + k), v = el('svg', { class: 'wsign-tuft', viewBox: '0 0 96 22', 'aria-hidden': 'true' }, sg), c = 'color-mix(in oklab, var(--bg) 62%, var(--ridge-5))';
  v.style.left = `calc(${(fx * 100).toFixed(0)}% + ${k ? -7 : 7}px)`; let g = 'M0 22C16 15 34 12 48 12C62 12 80 15 96 22Z';
  for (let b = 0; b < 9; b++) { const x = 22 + r() * 52, hgt = 5 + r() * 9, lean = (r() - .5) * 6; g += `M${(x - 1.4).toFixed(1)} 14L${(x + lean).toFixed(1)} ${(14 - hgt).toFixed(1)}L${(x + 1.4).toFixed(1)} 14Z`; }
  el('path', { d: g, fill: c }, v); }));


/* ── project demos: each loops while it's on screen, and pauses when it isn't ── */
(() => { const vids = [...document.querySelectorAll('.psign-print video')]; if (!vids.length) return;
  const play = v => { const p = v.play(); if (p && p.catch) p.catch(() => {}); };
  if (reduce) { vids.forEach(v => { v.removeAttribute('autoplay'); v.preload = 'metadata'; v._held = true; }); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) { if (!v._held) play(v); } else v.pause(); }), { rootMargin: '120px' });
  vids.forEach(v => io.observe(v)); })();
/* grass at the foot of each panel post */
document.querySelectorAll('.prow-panel').forEach((pn, i) => [.18, .82].forEach((fx, k) => { const r = rng(1300 + i * 2 + k), v = el('svg', { class: 'pf-tuft', viewBox: '0 0 88 20', 'aria-hidden': 'true' }, pn), c = 'color-mix(in oklab, var(--bg) 60%, var(--ridge-5))';
  v.style.left = `calc(${(fx * 100).toFixed(0)}% + ${k ? -6.5 : 6.5}px)`; let g = 'M0 20C15 13 31 10 44 10C57 10 73 13 88 20Z';
  for (let b = 0; b < 10; b++) { const x = 20 + r() * 48, hgt = 5 + r() * 9, lean = (r() - .5) * 7; g += `M${(x - 1.4).toFixed(1)} 12.5L${(x + lean).toFixed(1)} ${(12.5 - hgt).toFixed(1)}L${(x + 1.4).toFixed(1)} 12.5Z`; }
  el('path', { d: g, fill: c }, v); }));
/* ── project marks ── */
(() => { const box = [...document.querySelectorAll('.pmark')]; if (!box.length) return;
  let PMID = 0; const DEG = Math.PI / 180, f = v => v.toFixed(2), PLANE = 'M20.56 3.91c.59.59.59 1.54 0 2.12l-3.89 3.89 2.12 9.19-1.41 1.42-3.88-7.43L9.6 17l.36 2.47-1.07 1.06-1.76-3.18-3.19-1.77L5 14.5l2.5.37L11.37 11 3.94 7.09l1.42-1.41 9.19 2.12 3.89-3.89c.56-.58 1.56-.58 2.12 0';
  const gauss = () => { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  const A = (cx, cy, r, a) => [cx + r * Math.sin(a * DEG), cy - r * Math.cos(a * DEG)];
  const arcAt = (cx, cy, r, dir, sp = 30) => { const [x0, y0] = A(cx, cy, r, dir - sp), [x1, y1] = A(cx, cy, r, dir + sp); return `M${f(x0)} ${f(y0)}A${r} ${r} 0 0 1 ${f(x1)} ${f(y1)}`; };
  const bump = (u, a, b) => u < a || u > b ? 0 : Math.sin((u - a) / (b - a) * Math.PI);
  const CLOUD = (x, y, s) => `M${x - 12 * s} ${y + 6 * s}H${x + 12 * s}A${6 * s} ${6 * s} 0 0 0 ${x + 12 * s} ${y - 6 * s}A${9 * s} ${9 * s} 0 0 0 ${x - 4 * s} ${y - 9 * s}A${7 * s} ${7 * s} 0 0 0 ${x - 12 * s} ${y - 2 * s}A${4 * s} ${4 * s} 0 0 0 ${x - 12 * s} ${y + 6 * s}Z`;
  const MAKE = {
    /* Squawk: a control tower, its radar turning on the roof. A plane comes in; the tower calls, the plane reads back.
       Every other pass the readback is wrong, and the cab lights up orange: flagged */
    squawk: [128, svg => {
      el('path', { d: 'M37 100L40 58H50L53 100Z', class: 'pm-body' }, svg);
      el('path', { d: 'M38.6 78H51.4M37.8 90H52.2', class: 'pm-thin' }, svg);
      const cab = el('path', { d: 'M31 58L27 38H63L59 58Z', class: 'pm-lamp' }, svg);
      el('path', { d: 'M38 58L36 38M45 58V38M52 58L54 38', class: 'pm-ink', 'stroke-width': 2 }, svg);
      el('path', { d: 'M23 58.5H67', class: 'pm-ink' }, svg);
      el('rect', { x: 24, y: 32, width: 42, height: 6, rx: 2, class: 'pm-body' }, svg);
      el('path', { d: 'M45 32V11', class: 'pm-ink' }, svg);
      const ant = el('path', { d: 'M-13 0Q0 5 13 0', class: 'pm-acc' }, svg), bcn = el('circle', { cx: 45, cy: 8, r: 2.8, class: 'pm-beacon' }, svg);
      const tx = [0, 1, 2].map(() => el('path', { class: 'pm-acc', 'stroke-width': 2.2 }, svg)), rx = [0, 1, 2].map(() => el('path', { class: 'pm-say' }, svg));
      const pl = el('path', { d: PLANE, class: 'pm-plane' }, svg);
      let flagged = false;
      return t => { const c = Math.cos(t / 2600 * 2 * Math.PI); ant.setAttribute('transform', `translate(45 16) scale(${f(Math.abs(c) < .05 ? .05 * Math.sign(c || 1) : c)} 1)`); ant.setAttribute('opacity', c > 0 ? 1 : .6);
        bcn.setAttribute('opacity', t % 1600 < 240 ? 1 : .25);
        const loop = Math.floor(t / 8000), u = (t % 8000) / 8000, x = 124 - 36 * u, y = 50 - 34 * u, bad = loop % 2 === 1;
        pl.setAttribute('transform', `translate(${f(x)} ${f(y)}) rotate(-92) scale(.82) translate(-12 -12)`); pl.setAttribute('opacity', f(Math.min(1, u / .07, (1 - u) / .07)));
        const dir = Math.atan2(x - 64, -(y - 38)) / DEG;
        tx.forEach((p, i) => { p.setAttribute('d', arcAt(64, 38, 6 + i * 5, dir)); p.setAttribute('opacity', f(bump(u, .2 + i * .045, .34 + i * .045))); });
        rx.forEach((p, i) => { p.setAttribute('d', arcAt(x, y, 13 + i * 5, dir + 180)); p.setAttribute('opacity', f(bump(u, .48 + i * .045, .62 + i * .045))); p.setAttribute('class', bad ? 'pm-warn' : 'pm-say'); });
        const fl = bad && u > .66 && u < .92; if (fl !== flagged) { flagged = fl; cab.classList.toggle('flag', fl); } }; }],
    /* SignalM: a monitor running the forecast. The price scrolls through calm, trending and stressed stretches, each shaded,
       and at "now" a cone for where it goes next */
    signalm: [128, svg => {
      el('path', { d: 'M58 74L56 88H72L70 74Z', class: 'pm-body' }, svg); el('rect', { x: 40, y: 87, width: 48, height: 6, rx: 3, class: 'pm-body' }, svg);
      el('rect', { x: 6, y: 6, width: 116, height: 70, rx: 7, class: 'pm-body' }, svg);
      const sid = 'pm-scr' + (++PMID), defs = el('defs', {}, svg), cp = el('clipPath', { id: sid }, defs); el('rect', { x: 12, y: 12, width: 104, height: 58, rx: 3 }, cp);
      const g = el('g', { 'clip-path': `url(#${sid})` }, svg);
      let grid = ''; for (let x = 31; x < 116; x += 19) grid += `M${x} 12V70`; for (let y = 26; y < 70; y += 14) grid += `M12 ${y}H116`; el('path', { d: grid, class: 'pm-thin', style: 'opacity:.2' }, g);
      const bands = el('g', {}, g), cone = el('path', { class: 'pm-cone' }, g), fc = el('path', { class: 'pm-fc' }, g), wave = el('path', { class: 'pm-ink', 'stroke-width': 2.4 }, g), now = el('circle', { r: 3, class: 'pm-now' }, g);
      const led = el('circle', { cx: 112, cy: 73, r: 1.3, class: 'pm-led' }, svg);
      const K = [{ v: .45, d: 0 }, { v: .55, d: .38 }, { v: 1.45, d: -.42 }], N = 44, X0 = 12, NX = 84, dx = (NX - X0) / (N - 1), LEN = 40, STEP = 110;
      let pts = [], reg = [], v = 0, k = 0, age = 0, last = 0, lo = -8, hi = 8;
      const step = () => { const R = K[k]; v += R.d + R.v * gauss() - .06 * v; pts.push(v); reg.push(k); if (pts.length > N + 1) { pts.shift(); reg.shift(); } if (++age >= LEN) { age = 0; k = (k + 1) % 3; } };
      for (let i = 0; i < N + 1; i++) step();
      return (t, snap) => { if (t - last > 2500) last = t - 2500; while (t - last > STEP) { step(); last += STEP; } const fr = (t - last) / STEP;
        const mn = Math.min(...pts), mx = Math.max(...pts); lo = snap ? Math.min(mn, -6) : lo + (Math.min(mn, -6) - lo) * .08; hi = snap ? Math.max(mx, 6) : hi + (Math.max(mx, 6) - hi) * .08;
        const Y = q => 62 - (q - lo) / (hi - lo) * 38; let d = '', bd = '', rs = 0;
        pts.forEach((q, i) => { const x = X0 + (i - fr) * dx; d += (i ? 'L' : 'M') + f(x) + ' ' + f(Y(q));
          if (i === pts.length - 1 || reg[i + 1] !== reg[rs]) { if (reg[rs]) { const xa = X0 + (rs - fr) * dx; bd += `<rect x="${f(xa)}" y="12" width="${f(x - xa + (i === pts.length - 1 ? 0 : dx))}" height="58" class="${reg[rs] === 2 ? 'pm-band2' : 'pm-band1'}"/>`; } rs = i + 1; } });
        wave.setAttribute('d', d); bands.innerHTML = bd;
        const nx = X0 + (pts.length - 1 - fr) * dx, ny = Y(pts[pts.length - 1]), sp = K[k].v * 6 + 4;
        now.setAttribute('cx', f(nx)); now.setAttribute('cy', f(ny));
        cone.setAttribute('d', `M${f(nx)} ${f(ny)}L118 ${f(ny - sp - 5)}L118 ${f(ny + sp + 5)}Z`); fc.setAttribute('d', `M${f(nx)} ${f(ny)}L118 ${f(ny - K[k].d * 16)}`);
        led.setAttribute('opacity', t % 2400 < 1200 ? 1 : .45); }; }],
    /* Apollo: the chart itself. Candles print one at a time, the newest still trading; every few candles the stretch turns to test,
       in the trail's colour on a shaded band, and the line under the chart fills as each train-and-test round runs */
    apollo: [136, svg => {
      const aid = ++PMID, defs = el('defs', {}, svg), lg = el('linearGradient', { id: 'pm-afade' + aid, x1: 0, x2: 1, y1: 0, y2: 0 }, defs);
      [[0, 0], [.16, 1], [1, 1]].forEach(([o, a2]) => el('stop', { offset: o, 'stop-color': '#fff', 'stop-opacity': a2 }, lg));
      const mk = el('mask', { id: 'pm-amask' + aid, maskUnits: 'userSpaceOnUse', x: 0, y: -4, width: 136, height: 112 }, defs); el('rect', { x: 0, y: -4, width: 136, height: 112, fill: `url(#pm-afade${aid})` }, mk);
      const g = el('g', { mask: `url(#pm-amask${aid})` }, svg), tb = el('g', {}, g), cg = el('g', {}, g);
      el('path', { d: 'M4 92H132', class: 'pm-ink' }, svg);
      el('path', { d: 'M4 100H132', class: 'pm-thin', style: 'opacity:.25' }, svg); const prog = el('path', { class: 'pm-acc', 'stroke-width': 2.6 }, svg);
      const M = 8, SP = 15.5, CW = 8.6, X1 = 120, ROUND = 9, TEST = 3, STEP = 700; let cs = [], p = 0, n = 0, last = 0, lo = -5, hi = 5, base = 0;
      const open = () => { base += .45; const o = p, tg = o + .45 - .22 * (o - base) + gauss() * 1.4; cs.push({ o, c: o, h: o, l: o, tg, wh: .3 + Math.random() * .9, wl: .3 + Math.random() * .9, n: n++ }); if (cs.length > M + 2) cs.shift(); };
      const settle = c => { c.c = c.tg; c.h = Math.max(c.o, c.c) + c.wh; c.l = Math.min(c.o, c.c) - c.wl; p = c.c; };
      for (let i = 0; i < M + 1; i++) { open(); settle(cs[cs.length - 1]); } open();
      return (t, snap) => { if (t - last > 3000) last = t - STEP; while (t - last > STEP) { settle(cs[cs.length - 1]); open(); last += STEP; }
        const c = cs[cs.length - 1], fr = (t - last) / STEP, e = fr * fr * (3 - 2 * fr);
        c.c = c.o + (c.tg - c.o) * e + Math.sin(t / 110 + c.n) * .35 * (1 - fr); c.h = Math.max(c.h, Math.max(c.o, c.c) + c.wh * e); c.l = Math.min(c.l, Math.min(c.o, c.c) - c.wl * e);
        const mn = Math.min(...cs.map(q => q.l)), mx = Math.max(...cs.map(q => q.h)); lo = snap ? mn - .5 : lo + (mn - .5 - lo) * .08; hi = snap ? mx + .5 : hi + (mx + .5 - hi) * .08;
        const Y = q => 84 - (q - lo) / (hi - lo) * 72, isT = q => q.n % ROUND >= ROUND - TEST; let h = '', bd = '', run = null;
        cs.forEach((q, i) => { const x = X1 - (cs.length - 1 - i + fr) * SP, test = isT(q), up = q.c >= q.o, top = Y(Math.max(q.o, q.c)), bh = Math.max(2, Y(Math.min(q.o, q.c)) - top);
          if (test && run === null) run = x; if (run !== null && (!test || i === cs.length - 1)) { const xe = test ? x : x - SP; bd += `<rect x="${f(run - SP / 2)}" y="6" width="${f(xe - run + SP)}" height="84" rx="4" class="pm-band1"/>`; run = null; }
          h += `<path d="M${f(x)} ${f(Y(q.h))}V${f(Y(q.l))}" class="pm-wk${test ? ' t' : ''}"/><rect x="${f(x - CW / 2)}" y="${f(top)}" width="${CW}" height="${f(bh)}" rx="1.4" class="pm-cd${up ? ' up' : ''}${test ? ' t' : ''}"/>`; });
        tb.innerHTML = bd; cg.innerHTML = h;
        const pr = ((c.n % ROUND) + fr) / ROUND; prog.setAttribute('d', `M4 100H${f(4 + 128 * pr)}`); }; }] };
  const live = box.map(b => { const [w, make] = MAKE[b.dataset.mark], svg = b.querySelector('svg'); svg.setAttribute('viewBox', `0 0 ${w} 104`); svg.setAttribute('width', w * 1.04); svg.setAttribute('height', 108);
    return { b, draw: make(svg), on: false }; });
  const STILL = { squawk: 2560, signalm: 9000, apollo: 7300 };
  if (reduce) { live.forEach(x => x.draw(STILL[x.b.dataset.mark], true)); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { const x = live.find(q => q.b === e.target); x.on = e.isIntersecting; }), { rootMargin: '80px' });
  live.forEach(x => { io.observe(x.b); x.draw(0, true); });
  const seen = x => !x.b.checkVisibility || x.b.checkVisibility({ visibilityProperty: true });
  /* the films only run while Projects is the page, and whether one is visible is asked a few times a second, not every
     frame: asking forces the browser to settle every style first, which is costly while a page is sliding */
  const vis = new Map(), seenNow = (x, now) => { const c = vis.get(x); if (c && now - c[0] < 300) return c[1]; const v = seen(x); vis.set(x, [now, v]); return v; };
  let lastDraw = 0; const t0 = performance.now(), loop = now => { if (document.hidden || PAGE !== 'projects') { setTimeout(() => requestAnimationFrame(loop), 300); return; }
    if (now - lastDraw > 30 && document.body.classList.contains('settled')) { lastDraw = now; live.forEach(x => x.on && seenNow(x, now) && x.draw(now - t0)); } requestAnimationFrame(loop); }; requestAnimationFrame(loop); })();
/* ── work signs: tapping a board drops its notice; the trail redraws as the page grows so the path keeps to the stops ── */
function followTrail(ms) { const t0 = performance.now(); let n = 0; const step = now => { if (n++ % 2 === 0) buildTrail(); if (now - t0 < ms) requestAnimationFrame(step); else buildTrail(); }; requestAnimationFrame(step); }
document.querySelectorAll('.wsign').forEach(s => { const btn = s.querySelector('.wsign-open'), more = s.querySelector('.wsign-more');
  const toggle = () => { const open = !s.classList.contains('open'); s.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); more.inert = !open; followTrail(reduce ? 0 : 780); };
  s.querySelector('.wsign-board').addEventListener('click', e => { if (e.target.closest('a')) return; toggle(); }); });

/* ── projects: the full story opens out of its panel, and folds back into it ── */
const story = document.getElementById('story'), storyIn = story.querySelector('.sheet-in'), sheet = story.querySelector('.sheet'); let storyFrom = null;
const fromTo = (a, b) => `translate(${(a.left - b.left).toFixed(1)}px, ${(a.top - b.top).toFixed(1)}px) scale(${(a.width / b.width).toFixed(4)})`;
function openStory(id, from) { storyIn.replaceChildren(document.getElementById('story-' + id).content.cloneNode(true)); storyFrom = from; story.showModal(); story.scrollTop = 0; { const sv = storyIn.querySelector('video'); if (sv) { sv.controls = true; if (!reduce) { const pr = sv.play(); if (pr && pr.catch) pr.catch(() => {}); } } }
  if (reduce) return; const a = from.getBoundingClientRect(), b = sheet.getBoundingClientRect();
  sheet.animate([{ transform: fromTo(a, b), opacity: .5 }, { transform: 'none', opacity: 1 }], { duration: 560, easing: 'cubic-bezier(.2,.8,.2,1)' });
  storyIn.animate([{ opacity: 0 }, { opacity: 0, offset: .3 }, { opacity: 1 }], { duration: 600 }); }
function closeStory() { if (!story.open) return; const back = storyFrom, done = () => { story.close(); back && (back.closest('.prow') ? back.closest('.prow').querySelector('.prow-open') : back).focus({ preventScroll: true }); };
  if (reduce || !back) return done(); const a = back.getBoundingClientRect(), b = sheet.getBoundingClientRect();
  sheet.animate([{ transform: 'none', opacity: 1 }, { transform: fromTo(a, b), opacity: 0 }], { duration: 380, easing: 'cubic-bezier(.4,0,.7,1)' }).onfinish = done; }
document.querySelectorAll('.prow').forEach(p => { const face = p.querySelector('.prow-frame'), id = p.querySelector('.prow-open').dataset.story;
  p.querySelector('.prow-open').addEventListener('click', () => openStory(id, face)); p.querySelector('.psign-print').addEventListener('click', () => openStory(id, face)); });
story.querySelector('.story-close').addEventListener('click', closeStory);
story.addEventListener('cancel', e => { e.preventDefault(); closeStory(); });
story.addEventListener('click', e => { if (e.target === story) closeStory(); });


/* ── prints: lift out of the pile and develop ── */
const viewer = document.getElementById('viewer'), vPrint = viewer.querySelector('.print'), vPh = vPrint.querySelector('.ph'); let vFrom = null;
function openPrint(p) { vFrom = p; vPh.replaceChildren(...[...p.querySelector('.ph').childNodes].map(n => n.cloneNode(true))); const cap = p.querySelector('figcaption'); vPrint.querySelector('figcaption').textContent = cap ? cap.textContent : '';
  viewer.showModal(); vPh.classList.remove('develop'); void vPh.offsetWidth; vPh.classList.add('develop');
  if (reduce) return; const a = p.getBoundingClientRect(), b = vPrint.getBoundingClientRect(), r = getComputedStyle(p).getPropertyValue('--r') || '0deg';
  vPrint.animate([{ transform: fromTo(a, b) + ` rotate(${r})` }, { transform: 'none' }], { duration: 640, easing: 'cubic-bezier(.2,.8,.2,1)' }); }
function closePrint() { if (!viewer.open) return; const back = vFrom, done = () => { viewer.close(); back && back.focus({ preventScroll: true }); };
  if (reduce || !back) return done(); const a = back.getBoundingClientRect(), b = vPrint.getBoundingClientRect(), r = getComputedStyle(back).getPropertyValue('--r') || '0deg';
  vPrint.animate([{ transform: 'none' }, { transform: fromTo(a, b) + ` rotate(${r})` }], { duration: 420, easing: 'cubic-bezier(.4,0,.7,1)' }).onfinish = done; }
document.querySelectorAll('.open-print').forEach(p => { { const cap = p.querySelector('figcaption'), im = p.querySelector('img'); p.setAttribute('aria-label', 'Open: ' + (cap ? cap.textContent : im ? im.alt : 'photo')); }
  p.addEventListener('click', () => openPrint(p)); p.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openPrint(p); } }); });
viewer.addEventListener('click', closePrint); viewer.addEventListener('cancel', e => { e.preventDefault(); closePrint(); });

/* ── the sky answers too: the arrow takes the sun's or moon's colour; a click in open sky marks the spot ── */
const ARROW = c => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M4.4 3.8V19.8L8.6 15.9L11.4 21.8L14.1 20.6L11.3 14.8H17Z" fill="#000" fill-opacity=".32"/><path d="M3.4 2.4V18.4L7.6 14.5L10.4 20.4L13.1 19.2L10.3 13.4H16Z" fill="${c}" stroke="#16131f" stroke-width="1.4" stroke-linejoin="round"/></svg>`)}") 3 2, auto`;
var FINE, skyArrow;   /* var: tintSky can run from applyTime before this line is reached */
function tintSky() { if (FINE == null) FINE = matchMedia('(hover:hover) and (pointer:fine)').matches; if (!FINE || typeof hero === 'undefined') return; const c = P.stars > .45 ? '#e8f1ff' : P.stars > .15 ? '#ffd9a8' : '#ffd36b'; if (c !== skyArrow) { skyArrow = c; hero.style.cursor = ARROW(c); } }
/* ── the name answers the pointer: letters near it lift and lean, like boards on a sign, and settle back with a little
   bounce when it moves on ── */
(() => { const h = document.querySelector('.hero-head .t-name'); if (!h || reduce || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  const word = h.textContent.trim(); h.setAttribute('aria-label', word); h.textContent = ''; h.classList.add('lives');
  const box = document.createElement('span'); box.setAttribute('aria-hidden', 'true'); box.style.display = 'contents'; h.appendChild(box);
  const chs = [...word].map(c => { const s = document.createElement('span'); s.className = 'ch'; s.textContent = c; box.appendChild(s); return s; });
  let tx = -1e4, ty = -1e4, mx = 0, my = 0, onT = 0, on = 0, run = 0, last = 0, seen = false; const st = chs.map(() => ({ y: 0, v: 0, r: 0, w: 0 }));
  const near = () => { const b = h.getBoundingClientRect(), m = b.height * .9; return tx > b.left - m && tx < b.right + m && ty > b.top - m && ty < b.bottom + m; };
  const kick = () => { if (!run) { last = performance.now(); run = requestAnimationFrame(frame); } };
  addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; tx = e.clientX; ty = e.clientY; onT = near() ? 1 : 0; if (!seen && onT) { mx = tx; my = ty; seen = true; } if (onT || on > .001) kick(); }, { passive: true });
  addEventListener('scroll', () => { const was = onT; onT = near() ? 1 : 0; if (was !== onT) kick(); }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { onT = 0; kick(); });
  function frame(now) { const dt = Math.min(.05, (now - last) / 1000 || .016); last = now; run = 0;
    const k = 1 - Math.exp(-dt * 16); mx += (tx - mx) * k; my += (ty - my) * k; on += (onT - on) * (1 - Math.exp(-dt * (onT ? 7 : 4)));
    const hb = h.getBoundingClientRect(), fs = parseFloat(getComputedStyle(h).fontSize), R = fs * 1.9;
    let busy = Math.abs(onT - on) > .003 || Math.abs(tx - mx) + Math.abs(ty - my) > .4;
    chs.forEach((c, i) => { const dx = hb.left + c.offsetLeft + c.offsetWidth / 2 - mx, dy = hb.top + c.offsetTop + c.offsetHeight * .5 - my, d = Math.hypot(dx, dy) || 1, s = on * Math.max(0, 1 - d / R) ** 1.25;
      const S = st[i], lift = -s * fs * .085, lean = s * Math.max(-1, Math.min(1, dx / (fs * .9))) * 6;
      S.v += ((lift - S.y) * 210 - S.v * 15) * dt; S.y += S.v * dt; S.w += ((lean - S.r) * 170 - S.w * 13) * dt; S.r += S.w * dt;
      if (Math.abs(S.v) + Math.abs(S.w) > .05 || Math.abs(lift - S.y) + Math.abs(lean - S.r) > .05) busy = true;
      c.style.transform = Math.abs(S.y) + Math.abs(S.r) > .02 ? `translateY(${S.y.toFixed(2)}px) rotate(${S.r.toFixed(2)}deg)` : ''; });
    if (busy) kick(); else if (!onT) chs.forEach(c => { c.style.transform = ''; }); }
})();

/* ── my path: three small park posters. Each is a flat, banded scene with a trail to its goal (one marker per stop), and a printed title band */
(() => { const S = n => document.createElementNS('http://www.w3.org/2000/svg', n), E = (n, a, p) => { const e = S(n); for (const k in a) e.setAttribute(k, a[k]); p.appendChild(e); return e; };
  const pine = (x, y, h, w) => `M${x} ${y - h}L${x + w * .5} ${y - h * .45}L${x + w * .28} ${y - h * .45}L${x + w * .62} ${y}L${x - w * .62} ${y}L${x - w * .28} ${y - h * .45}L${x - w * .5} ${y - h * .45}Z`;
  const ridge = (y0, amp, f, ph, x0 = 0, x1 = 300) => { let d = `M${x0} 330L${x0} ${y0}`; for (let x = x0; x <= x1; x += 6) d += `L${x} ${(y0 - amp * (Math.sin(x / f + ph) * .5 + .5) - amp * .35 * Math.sin(x / (f * .37) + ph * 2)).toFixed(1)}`; return d + `L${x1} 330Z`; };
  const mark = (id, x, y, s, g, col) => { const a = { fill: col, stroke: '#1b1530', 'stroke-width': 1.2 };
    return id === 'work' ? E('rect', { x: x - s, y: y - s, width: s * 2, height: s * 2, rx: 1, ...a }, g) : id === 'projects' ? E('circle', { cx: x, cy: y, r: s * 1.05, ...a }, g) : E('path', { d: `M${x} ${y - s * 1.3}L${x + s * 1.2} ${y + s * .9}L${x - s * 1.2} ${y + s * .9}Z`, ...a }, g); };
  const trail = (g, d, n, id, col, ink) => { const p = E('path', { d, fill: 'none', stroke: ink, 'stroke-width': 2.2, 'stroke-dasharray': '.1 6', 'stroke-linecap': 'round' }, g), L = p.getTotalLength();
    for (let k = 1; k <= n; k++) { const q = p.getPointAtLength(L * k / n); mark(id, q.x, q.y, k === n ? 5.4 : 3.6, g, col); } };
  const SC = {
    work: { sky: ['#f9e2b4', '#f6cf96', '#f0b37c'], band: '#5a2f3a', cream: '#fbe9cc', topInk: '#5a2f3a', col: '#ff6b3d', n: 5, draw(g) {
      E('path', { d: ridge(205, 26, 34, 1.2), fill: '#e3976a' }, g); E('path', { d: ridge(240, 46, 60, 3.6), fill: '#b9644c' }, g);
      /* the near ridge rises to a lookout tower */
      E('path', { d: 'M0 330L0 268C40 262 80 250 120 232C150 218 176 196 196 184C210 176 222 178 236 188C256 202 280 226 300 236L300 330Z', fill: '#8c4542' }, g);
      const t = E('g', { transform: 'translate(212 180)', fill: '#3a1f2c' }, g); E('path', { d: 'M-9 0L-4 -40M9 0L4 -40M-7 -10H7M-6 -22H6', stroke: '#3a1f2c', 'stroke-width': 2, fill: 'none' }, t); E('rect', { x: -9, y: -44, width: 18, height: 4 }, t); E('rect', { x: -7, y: -54, width: 14, height: 10 }, t); E('path', { d: 'M-10 -53L0 -61L10 -53Z' }, t); E('rect', { x: -4.5, y: -51, width: 9, height: 4, fill: '#ffd27a' }, t);
      trail(g, 'M40 322C70 306 120 312 110 290C100 270 150 272 160 252C168 236 150 226 176 214C190 208 200 200 210 186', 5, 'work', '#ff6b3d', '#fff3df');
      let pd = ''; for (const [x, h] of [[12, 46], [30, 34], [262, 40], [282, 54], [298, 36], [70, 26], [240, 28]]) pd += pine(x, 330, h, h * .4); E('path', { d: pd, fill: '#3a1f2c' }, g); } },
    projects: { sky: ['#141a40', '#1e2a5c', '#2b3f7c'], band: '#0f1330', cream: '#e6eeff', topInk: '#e6eeff', col: '#4cc8e6', n: 4, draw(g) {
      let st = ''; const r = rng(612); for (let k = 0; k < 46; k++) { const x = r() * 300, y = 30 + r() * 150, s = .5 + r() * 1.1; st += `M${(x - s).toFixed(1)} ${y.toFixed(1)}a${s.toFixed(2)} ${s.toFixed(2)} 0 1 0 ${(2 * s).toFixed(2)} 0a${s.toFixed(2)} ${s.toFixed(2)} 0 1 0 ${(-2 * s).toFixed(2)} 0`; } E('path', { d: st, fill: '#fff', opacity: .75 }, g);
      E('path', { d: 'M232 70a16 16 0 1 0 14 22a13 13 0 1 1 -14 -22Z', fill: '#f2f4ff' }, g);
      E('path', { d: ridge(196, 40, 40, .4), fill: '#26386e' }, g); E('path', { d: ridge(222, 30, 26, 2.2), fill: '#1b2856' }, g);
      /* a lake, and the camp on its shore */
      E('rect', { x: 0, y: 232, width: 300, height: 40, fill: '#2f4f8e' }, g); for (const [y, x0, x1] of [[242, 40, 120], [250, 150, 250], [258, 20, 90], [262, 190, 280]]) E('path', { d: `M${x0} ${y}H${x1}`, stroke: '#4a6fb0', 'stroke-width': 1.4 }, g);
      E('path', { d: 'M0 330L0 270C60 262 140 268 200 262C240 258 270 266 300 262L300 330Z', fill: '#121a3e' }, g);
      E('circle', { cx: 196, cy: 252, r: 30, fill: '#ffcb6b', opacity: .14 }, g); E('path', { d: 'M178 266L196 238L214 266Z', fill: '#f0a64e' }, g); E('path', { d: 'M196 238L204 266H196Z', fill: '#c7792f' }, g); E('path', { d: 'M193 266L196 254L199 266Z', fill: '#ffe2a2' }, g);
      trail(g, 'M24 322C60 312 70 296 110 296C140 296 150 282 172 270', 4, 'projects', '#4cc8e6', '#e6eeff');
      let pd = ''; for (const [x, h] of [[10, 58], [34, 44], [272, 50], [292, 62], [250, 34]]) pd += pine(x, 330, h, h * .4); E('path', { d: pd, fill: '#0a0f28' }, g); } },
    milestones: { sky: ['#3f2658', '#8a3f62', '#e0765a', '#f6b26b'], band: '#2b1838', cream: '#ffe9c9', topInk: '#ffe9c9', col: '#ffcb52', n: 9, draw(g) {
      E('path', { d: ridge(250, 30, 30, 4.2), fill: '#b45a5e' }, g);
      /* the summit, lit on one side, a flag on top */
      E('path', { d: 'M20 330L118 168L150 118L172 150L196 140L290 330Z', fill: '#6e3156' }, g); E('path', { d: 'M150 118L172 150L196 140L290 330L176 330L158 230Z', fill: '#9a4a64' }, g);
      E('path', { d: 'M150 118L172 150L196 140L210 166L192 172L178 162L164 176L152 160L138 178L126 166Z', fill: '#ffe4c8' }, g); E('path', { d: 'M150 118L164 176L152 160L138 178L126 166Z', fill: '#e8bfae' }, g);
      E('path', { d: 'M150 118V98', stroke: '#2b1838', 'stroke-width': 1.6 }, g); E('path', { d: 'M150 98L164 102L150 107Z', fill: '#ffcb52' }, g);
      trail(g, 'M60 326C110 320 130 304 104 294C80 284 120 270 150 266C176 262 150 244 128 236C110 228 140 210 156 204C170 198 150 184 140 178C134 172 146 162 150 122', 9, 'milestones', '#ffcb52', '#fff1dc');
      let pd = ''; for (const [x, h] of [[8, 40], [26, 30], [276, 44], [294, 34]]) pd += pine(x, 330, h, h * .4); E('path', { d: pd, fill: '#2b1838' }, g); } } };
  document.querySelectorAll('.poster svg').forEach(v => { const id = v.dataset.scene, C = SC[id], g = E('g', {}, v);
    /* a banded sky, the way the old park posters printed it: seven flat steps between the given colours */
    const hx = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), K = C.sky.map(hx), NB = 8, top0 = 0, bot = 250;
    for (let i = 0; i < NB; i++) { const u = i / (NB - 1) * (K.length - 1), a = Math.min(K.length - 2, Math.floor(u)), f = u - a, c = K[a].map((v, j) => Math.round(v + (K[a + 1][j] - v) * f));
      E('rect', { x: 0, y: top0 + i * (bot - top0) / NB, width: 300, height: (bot - top0) / NB + (i === NB - 1 ? 90 : 1), fill: `rgb(${c})` }, g); }
    C.draw(g);
    E('rect', { x: 0, y: 330, width: 300, height: 70, fill: C.band }, v);
    const t = E('text', { x: 150, y: 377, 'text-anchor': 'middle', class: 'ttl', fill: C.cream }, v); t.textContent = id.toUpperCase();
    /* the title fills its band's width, never more */
    const fit = () => { t.removeAttribute('textLength'); t.removeAttribute('lengthAdjust'); t.style.fontSize = ''; const w = t.getComputedTextLength(); if (w > 252) t.style.fontSize = (64 * 252 / w).toFixed(1) + 'px'; };
    fit(); if (document.fonts) document.fonts.ready.then(fit);
    const top = E('text', { x: 150, y: 28, 'text-anchor': 'middle', class: 'top', fill: C.topInk }, v); top.textContent = v.dataset.stops.toUpperCase();
    E('rect', { x: 8, y: 8, width: 284, height: 384, rx: 1, fill: 'none', stroke: C.cream, 'stroke-opacity': .5, 'stroke-width': 1 }, v); });
  const th = document.querySelector('.trailhead'); th.querySelectorAll('.poster, .board').forEach(e => { const id = e.getAttribute('href').slice(1), on = v => th.querySelectorAll(`[href="#${id}"]`).forEach(x => x.classList.toggle('on', v));
    e.addEventListener('mouseenter', () => on(true)); e.addEventListener('mouseleave', () => on(false)); }); })();

/* ── the hand on the map: the torch follows a mouse; a click on the lake sends ripples ── */
if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
  let lit = null, mx = -1, my = -1, raf = 0;
  const torch = () => { raf = 0; const at = mx < 0 ? null : document.elementFromPoint(mx, my), sec = at && at.closest('.section'), bg = sec && sec.querySelector(':scope > .sec-bg');
    if (bg !== lit) { if (lit) lit.classList.remove('lamp'); lit = bg; }
    if (!bg) return; const r = bg.getBoundingClientRect(); bg.style.setProperty('--mx', `${Math.round(mx - r.left)}px`); bg.style.setProperty('--my', `${Math.round(my - r.top)}px`); bg.classList.add('lamp'); };
  addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; mx = e.clientX; my = e.clientY; if (!raf) raf = requestAnimationFrame(torch); }, { passive: true });
  addEventListener('scroll', () => { if (mx >= 0 && !raf) raf = requestAnimationFrame(torch); }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { mx = -1; if (lit) lit.classList.remove('lamp'); lit = null; });
  const OPEN = 'a,button,input,select,textarea,label,summary,dialog,header,nav,[role=button],[tabindex],p,h1,h2,h3,h4,li,dt,dd,figure,img,video,.wsign,.prow-frame,.prow-foot,.pmark,.now-board,.signpost,.finger,.msx-num';
  addEventListener('pointerdown', e => { if (reduce || e.button !== 0 || e.pointerType !== 'mouse') return; const t = e.target;
    if (!(t instanceof Element) || t.closest(OPEN)) return; const sec = t.closest('.section'); if (!sec) return;
    const lake = t.closest('.lake'), host = lake; if (!host) return;
    const r = host.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    if (lake) { const k = Math.max(r.width / 1440, r.height / 360); if (y / k < 150) return; }   /* only on the water */
    const v = el('svg', { class: 'rings', viewBox: '-100 -100 200 200', style: `left:${x}px;top:${y}px` }, host), rn = rng(Date.now() & 0xffff);
    const col = lake ? 'color-mix(in srgb, var(--sky-horizon) 60%, #fff)' : sec.dataset.trail ? 'var(--blaze)' : 'var(--ink)';
    let left = 3; const done = () => { if (--left === 0) v.remove(); };
    for (let k = 0; k < 3; k++) { const g = el('g', {}, v), r0 = 18 + k * 14;
      if (lake) el('ellipse', { rx: r0 * 1.6, ry: r0 * .42, stroke: col, 'stroke-width': 1.2 }, g);
      else { const ph = rn() * 6.28, ph2 = rn() * 6.28; let d = ''; for (let a = 0; a <= 48; a++) { const t2 = a / 48 * 6.2832, rr = r0 * (1 + .1 * Math.sin(3 * t2 + ph) + .06 * Math.sin(5 * t2 + ph2)); d += `${a ? 'L' : 'M'}${(Math.cos(t2) * rr).toFixed(1)} ${(Math.sin(t2) * rr).toFixed(1)}`; }
        el('path', { d: d + 'Z', stroke: col, 'stroke-width': k === 1 ? 1.4 : 1 }, g); }
      g.animate([{ transform: 'scale(.3)', opacity: 0 }, { opacity: lake ? .55 : .7, offset: .14 }, { transform: `scale(${lake ? 1.9 : 1.45})`, opacity: 0 }],
        { duration: (lake ? 1900 : 1250) + k * 140, delay: k * (lake ? 160 : 90), easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'both' }).onfinish = done; } });
}
document.querySelectorAll('.mail-copy').forEach(b => { const t = b.querySelector('span'); let tm = 0;
  b.addEventListener('click', async () => { const v = b.dataset.copy; try { await navigator.clipboard.writeText(v); } catch (e) { const r = document.createRange(), a = b.previousElementSibling; r.selectNodeContents(a); getSelection().removeAllRanges(); getSelection().addRange(r); document.execCommand && document.execCommand('copy'); }
    t.textContent = 'Copied'; b.classList.add('done'); clearTimeout(tm); tm = setTimeout(() => { t.textContent = ''; b.classList.remove('done'); }, 2200); }); });

/* ── stops light up as the hiker passes them, and stay lit: the trail remembers where you've been ── */
let stopMarks = [];
function markStops() { const dTop = descent.getBoundingClientRect().top + scrollY; stopMarks = [...document.querySelectorAll('.trail-sec [data-wp]')].filter(e => !e.closest('.signpost')).map(e => { const b = e.getBoundingClientRect(); return [e, b.top + scrollY - dTop + b.height / 2]; }); }
function passStops(y) { for (const [e, my] of stopMarks) if (my <= y + 2 && !e.classList.contains('passed')) e.classList.add('passed'); }

/* ── each featured project carries its own commit trail: one dot per week, the same language as the path.
   Sample data here, like the hero's band, until it reads the repos from GitHub. ── */



/* film prints: placeholder scenes in the current palette */
document.querySelectorAll('[data-ph]').forEach((ph, i) => { const v = el('svg', { viewBox: '0 0 400 500', preserveAspectRatio: 'xMidYMid slice' }, ph), r = rng(300 + i), n = noise1(300 + i);
  const sk = el('linearGradient', { id: 'pk' + i, x1: 0, y1: 0, x2: 0, y2: 1 }, el('defs', {}, v)); el('stop', { offset: 0, 'stop-color': 'var(--sky-zenith)' }, sk); el('stop', { offset: 1, 'stop-color': 'var(--sky-horizon)' }, sk);
  el('rect', { width: 400, height: 500, fill: `url(#pk${i})`, style: `fill:url(#pk${i})` }, v);
  if (i % 2) el('circle', { cx: 120 + r() * 160, cy: 130 + r() * 80, r: 26, fill: 'var(--orb)' }, v);
  ['ridge-2', 'ridge-3', 'ridge-5'].forEach((c, j) => { let d = `M0 500L0 ${260 + j * 70}`; for (let x = 0; x <= 400; x += 10) d += `L${x} ${(260 + j * 70 + fbm1(n, x / (90 - j * 20) + j * 7) * (60 - j * 10)).toFixed(1)}`; el('path', { d: d + 'L400 500Z', fill: `var(--${c})` }, v); });
  const st = document.createElement('span'); st.className = 'stamp'; const dd = new Date(2026, 3 + i * 2, 4 + i * 6); st.textContent = `'${String(dd.getFullYear()).slice(2)} ${String(dd.getMonth() + 1).padStart(2, '0')} ${String(dd.getDate()).padStart(2, '0')}`; ph.appendChild(st); });

/* ── lake ── */
(() => { const lake = document.getElementById('lake'), LW = 1440, WL = 150, ld = el('defs', {}, lake);
  const gr = (id, stops) => { const g = el('linearGradient', { id, x1: 0, y1: 0, x2: 0, y2: 1 }, ld); stops.forEach(([o, c, a]) => el('stop', { offset: o, 'stop-color': c, 'stop-opacity': a }, g)); };
  gr('lk-h', [[0, 'var(--sky-horizon)', 0], [1, 'var(--sky-horizon)', .5]]); gr('lk-w', [[0, 'color-mix(in oklab, var(--sky-horizon) 45%, var(--ground))', 1], [1, 'var(--ground)', 1]]); gr('lk-f', [[0, 'var(--ground)', 0], [.9, 'var(--ground)', 1]]);
  el('rect', { width: LW, height: WL, fill: 'url(#lk-h)' }, lake);
  const clip = el('clipPath', { id: 'lk-above' }, ld); el('rect', { width: LW, height: WL }, clip);
  const setOrb = el('circle', { cx: 820, cy: WL - 4, r: 34, fill: 'var(--orb)', 'clip-path': 'url(#lk-above)' }, lake);
  lakeMoon = el('path', { d: '', 'clip-path': 'url(#lk-above)', style: 'fill:color-mix(in oklab, var(--sky-horizon) 80%, var(--orb))' }, lake);
  el('rect', { y: WL, width: LW, height: 210, fill: 'url(#lk-w)', style: 'fill:url(#lk-w)' }, lake);
  const shore = (id, fill, lift, k) => { const f = fns[id]; let up = `M0 ${WL}`, dn = `M0 ${WL}`; for (let x = 0; x <= LW; x += 8) { const h = Math.max(2, (900 - f(x)) * k - lift); up += `L${x} ${(WL - h).toFixed(1)}`; dn += `L${x} ${(WL + h * .9).toFixed(1)}`; }
    el('path', { d: up + `L${LW} ${WL}Z`, fill: `var(--${fill})` }, lake); el('path', { d: dn + `L${LW} ${WL}Z`, fill: `var(--${fill})`, opacity: .38 }, lake); };
  shore(2, 'ridge-2', 70, .36);
  if (SNOW_EDGE.length > 1) { /* the far shore's summit carries the same snow (the same edge, squashed), and so does its reflection */
    const f = fns[2], hh = y => Math.max(2, (900 - y) * .36 - 70), xb = SNOW_EDGE[0][0], xa = SNOW_EDGE[SNOW_EDGE.length - 1][0];
    let up = `M${xa} ${(WL - hh(f(xa))).toFixed(1)}`, dn = `M${xa} ${(WL + hh(f(xa)) * .9).toFixed(1)}`;
    for (let x = xa; x <= xb; x += 4) { up += `L${x} ${(WL - hh(f(x))).toFixed(1)}`; dn += `L${x} ${(WL + hh(f(x)) * .9).toFixed(1)}`; }
    for (const [x, y] of SNOW_EDGE) { up += `L${x} ${(WL - hh(y)).toFixed(1)}`; dn += `L${x} ${(WL + hh(y) * .9).toFixed(1)}`; }
    el('path', { d: up + 'Z', fill: 'var(--snow)' }, lake); el('path', { d: dn + 'Z', fill: 'var(--snow)', opacity: .38 }, lake); }
  shore(4, 'ridge-4', 30, .3); shore(5, 'ridge-5', 10, .22);
  const tx = TOWER_X, th = Math.max(2, (900 - fns[5](tx)) * .22 - 10), tw = el('g', { transform: `translate(${tx} ${WL - th}) scale(.22)` }, lake);
  towerFar(tw, 'var(--ridge-5)');
  const lr = rng(5); for (let i = 0; i < 14; i++) el('rect', { class: 'shine', x: tx - 6 + (lr() - .5) * 6, y: WL + th * .9 + 4 + i * 8, width: Math.max(3, 12 - i * .6), height: 1.6, fill: 'var(--lamp)', opacity: (.8 - i * .05).toFixed(2), style: `animation-delay:${-lr() * 9}s` }, lake);
  for (let i = 0; i < 16; i++) { const w = 70 - i * 2.5 + lr() * 30; el('rect', { class: 'shine', x: 820 - w / 2 + (lr() - .5) * 14, y: WL + 14 + i * 11, width: w, height: 1.4, fill: 'var(--orb)', opacity: (.55 - i * .03).toFixed(2), style: `animation-delay:${-lr() * 9}s` }, lake); }
  el('rect', { y: WL - .5, width: LW, height: 1, fill: 'var(--cloud)', opacity: .4 }, lake); el('rect', { y: WL, width: LW, height: 210, fill: 'url(#lk-f)', style: 'fill:url(#lk-f)' }, lake); })();

/* ── ⌘K ── */
const pal = document.getElementById('palette'), kin = document.getElementById('k-input'), klist = document.getElementById('k-list');
const go = id => () => document.getElementById(id).scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
const ffTo = id => () => ff(document.getElementById(id));
const cmds = [['Go to About', () => { history.pushState(null, '', '#/about'); goPage('about', { focus: true }); }, ''], ['Go to Work', () => { history.pushState(null, '', '#/work'); goPage('work', { focus: true }); }, ''], ['Go to Projects', () => { history.pushState(null, '', '#/projects'); goPage('projects', { focus: true }); }, ''], ['Go to Milestones', () => { history.pushState(null, '', '#/milestones'); goPage('milestones', { focus: true }); }, ''], ['Say hello', () => openCard(true), ''],
  ['Copy email address', () => navigator.clipboard?.writeText('akishais18@gmail.com').catch(() => {}), 'C'], ['Switch to real time', () => setMode('live'), ''], ['Switch to day cycle', () => setMode('cycle'), ''], ['Jump to sunrise', () => jump(6.8), ''], ['Jump to noon', () => jump(12), ''], ['Jump to afternoon', () => jump(14.5), ''],
  ['Jump to golden hour', () => jump(17.2), ''], ['Jump to midnight', () => jump(0), ''], ['Back to now', () => setMode('live'), '']];
let sel = 0; const render = () => { const q = kin.value.toLowerCase(), list = cmds.filter(c => c[0].toLowerCase().includes(q)); sel = Math.min(sel, Math.max(0, list.length - 1)); klist.innerHTML = '';
  list.forEach((c, i) => { const li = document.createElement('li'), b = document.createElement('button'); b.setAttribute('role', 'option'); b.setAttribute('aria-selected', i === sel); b.innerHTML = `<span>${c[0]}</span><span class="kbd">${c[2]}</span>`; b.onclick = () => { c[1](); close(); }; li.appendChild(b); klist.appendChild(li); });
  if (!list.length) klist.innerHTML = '<li class="t-meta" style="padding:10px 12px">No matches. Try "work" or "sunrise".</li>'; return list; };
const open = () => { pal.classList.add('open'); kin.value = ''; sel = 0; render(); kin.focus(); }, close = () => pal.classList.remove('open');
document.getElementById('k-btn').onclick = open; pal.onclick = e => { if (e.target === pal) close(); };
addEventListener('keydown', e => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); pal.classList.contains('open') ? close() : open(); }
  if (e.key === 'Escape') { tp.classList.remove('open'); } if (!pal.classList.contains('open')) return; const list = render();
  if (e.key === 'Escape') close(); if (e.key === 'ArrowDown') { sel = (sel + 1) % list.length; render(); e.preventDefault(); } if (e.key === 'ArrowUp') { sel = (sel - 1 + list.length) % list.length; render(); e.preventDefault(); }
  if (e.key === 'Enter' && list[sel]) { list[sel][1](); close(); } });
kin.addEventListener('input', () => { sel = 0; render(); });

/* ── start ── */
frameScene(); frame(); sizeStars(); document.documentElement.dataset.time = mode; applyTime(hour); syncPanel(); if (mode === 'cycle') startCycle();
function mistTag() { const sum = document.querySelector('.hero-title .sum'); if (!sum) return; const b = sum.getBoundingClientRect(), over = [...sum.children].some(q => q.dataset.ink);
  /* the mist thins the clouds behind the summary while it sits over the sky */
  for (const c of document.querySelectorAll('.scene .far, .scene .near')) { if (!over) { c.style.removeProperty('--mx'); continue; } const r = c.getBoundingClientRect(), ty = new DOMMatrix(getComputedStyle(c).transform).m42 || 0;
    c.style.setProperty('--mx', (b.left + b.width / 2 - r.left).toFixed(0) + 'px'); c.style.setProperty('--my', (b.top + b.height / 2 - r.top + ty).toFixed(0) + 'px');
    c.style.setProperty('--mrx', (b.width / 2 + 170).toFixed(0) + 'px'); c.style.setProperty('--mry', (b.height / 2 + 80).toFixed(0) + 'px'); } }
/* the hillside rises to just under the intro: the ground line sits about a line and a half above the copy and runs on past its right edge before falling to the valley */
function fitHill() { if (!GROUND || !SW) return;
  /* nothing is written on the hillside any more: on wide screens it keeps its low natural line, with no plateau */
  if (isWide() && !document.querySelector('.hero-intro')) { if (GROUND.wide !== 'open') { cancelAnimationFrame(GROUND.anim); GROUND.wide = 'open'; GROUND.L.bumps = HILL.wide; Object.assign(GROUND.L.plateau, { h: 0 }); GROUND.k = 1;
      GROUND.ridgeEl.setAttribute('d', ridgeD(GROUND.f)); GROUND.pinesEl.setAttribute('d', pinesD(GROUND.L, GROUND.f)); GROUND.drawn = false; } return; }
  if (!isWide()) { if (GROUND.wide !== false) { cancelAnimationFrame(GROUND.anim); GROUND.wide = false; GROUND.L.bumps = HILL.narrow; Object.assign(GROUND.L.plateau, { h: 0 }); GROUND.k = 1;
      GROUND.ridgeEl.setAttribute('d', ridgeD(GROUND.f)); GROUND.pinesEl.setAttribute('d', pinesD(GROUND.L, GROUND.f)); GROUND.drawn = false; } return; }
  if (GROUND.wide !== true) { GROUND.wide = true; GROUND.L.bumps = HILL.wide; GROUND.drawn = false; } const { s, ox, oy } = slice(), sb = sc.getBoundingClientRect(), b = document.querySelector('.hero-intro').getBoundingClientRect(), tb = document.querySelector('.hero-title').getBoundingClientRect();
  const m = Math.min(40, Math.max(22, innerHeight * .04)), ground = b.top - m, P = GROUND.L.plateau, from = { h: P.h, x0: P.x0, x1: P.x1, k: GROUND.k || 1 };
  const top = (ground - sb.top - oy) / s, right = (b.right - sb.left + 16 - ox) / s;
  const to = { h: Math.round(Math.min(380, Math.max(120, GROUND.L.base - top))), x0: Math.round(Math.min(840, Math.max(640, right))) };
  to.x1 = Math.min(1105, to.x0 + 330);
  /* the hillside's tallest pines are ~93 scene units: shrink them over the hill if they would reach the tagline */
  Object.assign(P, to); let gmin = 1e9; for (let sx = tb.left; sx <= tb.right; sx += 6) { const x = (sx - sb.left - ox) / s; gmin = Math.min(gmin, sb.top + oy + GROUND.f(x) * s); }
  to.k = Math.min(1, Math.max(.3, (gmin - tb.bottom - 14) / (93 * s)));
  const draw = v => { Object.assign(P, { h: v.h, x0: v.x0, x1: v.x1 }); const sm = u => u * u * (3 - 2 * u), kx = x => v.k + (1 - v.k) * sm(Math.min(1, Math.max(0, (x - v.x0) / (v.x1 - v.x0))));
    GROUND.ridgeEl.setAttribute('d', ridgeD(GROUND.f)); GROUND.pinesEl.setAttribute('d', pinesD(GROUND.L, GROUND.f, kx)); GROUND.k = v.k; };
  /* a late correction (web fonts arriving) settles the hill over half a second instead of jumping */
  cancelAnimationFrame(GROUND.anim); const big = Math.abs(to.h - from.h) > 6 || Math.abs(to.k - from.k) > .05;
  if (!GROUND.drawn || reduce || !big || !heroVis) { draw(to); GROUND.drawn = true; return; }
  const t0 = performance.now(), D = 600, lerp = (a, b, u) => a + (b - a) * u;
  const step = now => { const u = Math.max(0, Math.min(1, (now - t0) / D)), e = 1 - (1 - u) ** 3; draw({ h: lerp(from.h, to.h, e), x0: lerp(from.x0, to.x0, e), x1: lerp(from.x1, to.x1, e), k: lerp(from.k, to.k, e) }); if (u < 1) GROUND.anim = requestAnimationFrame(step); };
  GROUND.anim = requestAnimationFrame(step); }
/* wide, short screens crop the scene hard from the top (it is anchored at the bottom), which lifts the horizon into the title.
   The scene box can run below the hero, which clips it: a little foreground goes, sky comes back, and the ridges behind the title
   stay under the tagline. Capped so the tower's base stays in view. */
function frameScene() { const sceneEl = document.querySelector('.scene'); sceneEl.style.height = ''; if (!matchMedia('(min-width:1101px)').matches) return;
  const hb = hero.getBoundingClientRect(), tb = document.querySelector('.hero-title').getBoundingClientRect(), Hh = hb.height, Ww = hb.width;
  const need = tb.bottom - hb.top + 18; let H2 = Hh;
  for (let i = 0; i < 4; i++) { const s = Math.max(Ww / 1440, H2 / 900), ox = (Ww - 1440 * s) / 2; let R = 900;
    for (let x = Math.max(0, (tb.left - hb.left - ox) / s); x <= Math.min(1440, (tb.right - hb.left - ox) / s); x += 8) for (const id of [1, 2, 3, 4, 5]) R = Math.min(R, fns[id](x) - 6);
    H2 = Math.max(Hh, Math.min(Hh + 110 * s, need + (900 - R) * s)); }
  if (H2 > Hh + .5) sceneEl.style.height = H2.toFixed(0) + 'px'; }
if (new URLSearchParams(location.search).has('debug')) window.__lookout = { slice, fns, sc, TOWER_X, get GROUND() { return GROUND; } }; // layout checks only
const relayout = () => { frameScene(); frame(); if (PAGES_READY) { fitLands(); fitLand(); } sizeStars(); sky.resize(); applyTime(hour); buildTrail(); queueTerrain(); fitHill(); drawBluff(); mistTag(); };
addEventListener('resize', relayout);
/* web fonts arrive after the first layout (display=swap), and document.fonts.ready can resolve before they have even been requested.
   Whenever the title or the intro changes size (a font swapping in, a window resize), lay the scene out again. */
let relayoutQueued = 0; const queueRelayout = () => { clearTimeout(relayoutQueued); relayoutQueued = setTimeout(() => { relayout(); inkSky(); }, 60); };
if ('ResizeObserver' in window) { let first = true; const ro = new ResizeObserver(() => { if (first) { first = false; return; } queueRelayout(); });
  for (const s of ['.hero-title', '.hero-intro']) { const e = document.querySelector(s); if (e) ro.observe(e); } }
if (document.fonts) { document.fonts.addEventListener('loadingdone', queueRelayout);
  Promise.all(['400 20px Newsreader', '400 80px "League Gothic"', '500 14px Jost'].map(f => document.fonts.load(f).catch(() => {}))).then(queueRelayout); }
(document.fonts ? document.fonts.ready : Promise.resolve()).then(() => { relayout(); inkSky(); }); setTimeout(() => { buildTrail(); drawTerrain(); }, 600); fitHill(); setTimeout(mistTag, 1800);
var PAGE, gridFade, PAGES_READY = false, ORB_DX = 0, ORB_DY = 0;
/* ══ tabs ══ each page is its own view in the same valley, under the same sky. Moving between pages walks the camera along
   the valley: near land slides past faster than far land, and the sky, the sun and the clouds stay where they are. */

/* every page but home has its own land, drawn in one SVG in the scene. Each knows where its sky ends (sky: the viewBox y the
   words should stay above), where the sun or moon hides on it (orbX), and where to centre a narrow crop (cx) */
var LANDS = {
  work: { svg: document.getElementById('gorge'), cx: 728, sky: 636, park: [64, 1392] },
  projects: { svg: document.getElementById('forest'), cx: 720, sky: 690, orbX: o => o.x < 1040 ? -40 : 1500 },
  about: { svg: document.getElementById('meadow'), cx: 640, sky: 700, ground: x => 846 - 16 * Math.tanh((x - 820) / 160) + 5 * Math.sin(x / 80 + 1) + 3 * Math.sin(x / 29), park: [22, 1428] },
  milestones: { svg: document.getElementById('cab'), cx: 720, sky: 588, rail: 690, orbX: o => o.x } };
/* a land fills the hero itself (the scene box may run on below it for the home view's sake, see frameScene); on a tall
   narrow screen it crops in around its own middle */
function fitLandSvg(L) { const s = L.svg; s.style.height = hero.getBoundingClientRect().height.toFixed(0) + 'px'; const b = s.getBoundingClientRect(), a = b.width / Math.max(1, b.height);
  if (a < 1.2) { const vw = Math.min(1440, Math.max(520, 900 * a)); s.setAttribute('viewBox', `${(L.cx - vw / 2).toFixed(1)} 0 ${vw.toFixed(1)} 900`); }
  else s.setAttribute('viewBox', '0 0 1440 900'); }
function fitLands() { for (const k in LANDS) fitLandSvg(LANDS[k]); }
function landsLight() { if (!LANDS) return; gorgeLight(); forestLight(); cabLight(); meadowLight(); orbFollow(); }

/* ── the Work view: a gorge further down the valley. Its walls are cut stone in flat facets, lit from whichever side the sun
   is on; through the gap the lookout stands small on the far ridge, so you can still see where you came from ── */
function buildGorge() {
  const Lw = LANDS.work, g = Lw.svg; g.textContent = ''; Lw.faces = []; Lw.tint = [];
  const P = q => q[0].toFixed(1) + ' ' + q[1].toFixed(1), poly = pts => 'M' + pts.map(P).join('L') + 'Z';
  const gd = el('defs', {}, g), tilt = el('g', { class: 'tilt' }, g), layer = dep => el('g', { class: 'layer', 'data-depth': dep }, tilt);
  const lg = el('linearGradient', { id: 'gz-hz', x1: 0, y1: 0, x2: 0, y2: 1 }, gd);
  el('stop', { offset: 0, style: 'stop-color:var(--sky-horizon);stop-opacity:0' }, lg); el('stop', { offset: 1, style: 'stop-color:var(--sky-horizon);stop-opacity:.85' }, lg);
  const line = (f, a = 0, b = 1440, st = 6) => { let d = `M${a} 900`; for (let x = a; x <= b; x += st) d += `L${x} ${f(x).toFixed(1)}`; return d + `L${b} 900Z`; };

  /* far: the ridge the lookout stands on, pale with distance. The lookout keeps to the open sky under the list of places */
  const far = layer(.1), TX = 486;
  const fF = x => 648 - 32 * Math.exp(-(((x - TX) / 120) ** 2)) + 7 * Math.sin(x / 79 + 1.3) + 4 * Math.sin(x / 29 + .4);
  el('path', { d: line(fF), fill: 'color-mix(in oklab, var(--ridge-1) 70%, var(--sky-horizon))' }, far);
  towerFar(el('g', { transform: `translate(${TX} ${(fF(TX) + 1.5).toFixed(1)}) scale(.12)` }, far), 'color-mix(in oklab, var(--ridge-2) 58%, var(--ridge-4))');
  el('rect', { x: 0, y: 630, width: 1440, height: 90, style: 'fill:url(#gz-hz);opacity:.5' }, far);

  /* middle distance: a forested rise, then the gorge floor with its creek */
  const mid = layer(.22), r = rng(31);
  const fM = x => 702 + 9 * Math.sin(x / 61 + 2) + 6 * Math.sin(x / 23) - 12 * Math.exp(-(((x - 900) / 140) ** 2));
  el('path', { d: line(fM), fill: 'color-mix(in oklab, var(--ridge-2) 82%, var(--sky-horizon))' }, mid);
  let pd = ''; for (let x = 330; x < 1110; x += 5 + r() * 10) { if (r() < .16) continue; const h = 8 + r() * 14; pd += pine(+x.toFixed(1), +(fM(x) + 3).toFixed(1), +h.toFixed(1), +(h * .42).toFixed(1)); }
  el('path', { d: pd, fill: 'color-mix(in oklab, var(--ridge-2) 66%, var(--ridge-3))' }, mid);
  el('rect', { x: 0, y: 690, width: 1440, height: 60, style: 'fill:url(#gz-hz);opacity:.3' }, mid);
  const floor = layer(.34), fL = x => 744 + 5 * Math.sin(x / 47) + 3 * Math.sin(x / 17 + 1);
  el('path', { d: line(fL), fill: 'color-mix(in oklab, var(--ridge-3) 80%, var(--ridge-2))' }, floor);
  pd = ''; for (let x = 380; x < 1080; x += 7 + r() * 16) { if (r() < .3) continue; const h = 9 + r() * 12 + Math.abs(x - 740) * .012; pd += pine(+x.toFixed(1), +(fL(x) + 4 + r() * 18).toFixed(1), +h.toFixed(1), +(h * .42).toFixed(1)); }
  el('path', { d: pd, fill: 'color-mix(in oklab, var(--ridge-3) 55%, var(--ridge-4))' }, floor);

  /* the walls: masses of stone cut in flat facets, the way the mountain is. Along each cliff's inner edge runs a bevel of
     facets turned toward the middle of the gorge, so one side catches the sun while the other is in shade; the broad faces
     toward us split into a few big planes; the crests are skylit */
  const MASS = [
    { i: 2, dep: .46, s: -1, seed: 11, crest: [[120, 596], [176, 566], [232, 552], [276, 572], [312, 598], [346, 626]], edge: [[346, 626], [372, 668], [404, 720], [432, 790], [462, 900]] },
    { i: 2, dep: .46, s: 1, seed: 12, crest: [[1330, 586], [1282, 566], [1240, 584], [1196, 606], [1160, 618], [1126, 640]], edge: [[1126, 640], [1100, 690], [1068, 750], [1040, 820], [1012, 900]] },
    { i: 1, dep: .8, s: -1, seed: 13, crest: [[-40, 132], [8, 98], [50, 54], [92, 80], [124, 66], [156, 108], [182, 150]],
      edge: [[182, 150], [172, 214], [194, 268], [186, 340], [206, 398], [196, 468], [222, 540], [246, 616], [286, 700], [326, 786], [368, 900]] },
    { i: 1, dep: .8, s: 1, seed: 14, crest: [[1480, 84], [1436, 52], [1398, 30], [1366, 62], [1334, 46], [1302, 94], [1270, 142]],
      edge: [[1270, 142], [1282, 206], [1258, 272], [1268, 352], [1246, 420], [1258, 500], [1230, 574], [1204, 656], [1164, 744], [1124, 826], [1088, 900]] },
  ];
  for (const m of MASS) {
    const L = layer(m.dep), rr = rng(m.seed * 17), out = m.s < 0 ? -60 : 1500;
    const sil = [[out, m.crest[0][1] + 40], ...m.crest, ...m.edge.slice(1), [out, 900]];
    const id = 'gzm' + m.seed, cp = el('clipPath', { id }, gd); el('path', { d: poly(sil) }, cp);
    const mg = el('g', { 'clip-path': `url(#${id})` }, L), face = (pts, nx, ny) => Lw.faces.push({ el: el('path', { d: poly(pts) }, mg), nx, ny, i: m.i });
    /* the broad faces toward us, behind everything else in the mass */
    face(sil, m.s * .06, .3);
    /* the bevel down the inner edge: each step of the cliff a quad, some split in two, every one turned a little differently */
    const inner = m.edge.map(([x, y], k) => { const w = (m.i === 1 ? 46 : 28) + rr() * (m.i === 1 ? 34 : 18); return [x + m.s * w, y + (k ? (rr() - .5) * 16 : 18)]; });
    const broad = []; for (let k = 0; k < m.edge.length - 1; k++) { const a = m.edge[k], b = m.edge[k + 1], c = inner[k + 1], d = inner[k], tw = (rr() - .5) * .5;
      if (rr() < .45) { face([a, b, c], -m.s * (.8 + tw), .2); face([a, c, d], -m.s * (.55 + tw), .32); } else face([a, b, c, d], -m.s * (.72 + tw), .24); }
    /* the big planes between the bevel and the outer edge: a few long cuts from the crest down */
    const xs = m.crest.map(q => q[0]), lo = Math.min(...xs), hi = Math.max(...xs), cuts = m.i === 1 ? 3 : 2;
    for (let k = 1; k <= cuts; k++) { const t = k / (cuts + 1), cq = m.crest[Math.min(m.crest.length - 2, Math.round(t * (m.crest.length - 1)))], bx = cq[0] + m.s * (20 + rr() * 50);
      const nb = inner[Math.min(inner.length - 1, 2 + k * 2)], mx = (cq[0] + nb[0]) / 2 + (rr() - .5) * 40;
      face([[cq[0], cq[1]], [mx, (cq[1] + 900) / 2], [bx - m.s * 30, 900], [out, 900], [out, cq[1]]], m.s * (.12 + rr() * .3) * (k % 2 ? 1 : -1), .3); }
    /* the crests turn up to the sky */
    for (let k = 0; k < m.crest.length - 1; k++) { const a = m.crest[k], b = m.crest[k + 1], dn = 10 + rr() * 16;
      Lw.faces.push({ el: el('path', { d: poly([a, b, [b[0] + m.s * 4, b[1] + dn], [a[0] + m.s * 4, a[1] + dn * .8]]) }, mg), nx: m.s * .2 * (b[1] > a[1] ? -1 : 1), ny: .95, i: m.i }); }
    /* a few dark cracks running down the planes */
    let ck = ''; for (let k = 0; k < (m.i === 1 ? 5 : 2); k++) { const e = inner[1 + Math.floor(rr() * (inner.length - 3))], x0 = e[0] + m.s * (6 + rr() * 60), y0 = e[1];
      ck += `M${x0.toFixed(1)} ${y0.toFixed(1)}l${(m.s * (rr() * 10 - 3)).toFixed(1)} ${(30 + rr() * 50).toFixed(1)}l${(m.s * (rr() * 8 - 4)).toFixed(1)} ${(20 + rr() * 40).toFixed(1)}`; }
    Lw.tint.push({ el: el('path', { d: ck, fill: 'none', 'stroke-width': m.i === 1 ? 2 : 1.4, 'stroke-linecap': 'round' }, mg), i: m.i, crack: true });
    /* a few pines on the near crests, against the sky */
    if (m.i === 1) { let pp = ''; const tr = rng(m.seed * 5); for (let k = 0; k < 6; k++) { const j = 1 + Math.floor(tr() * (m.crest.length - 2)), a = m.crest[j], b = m.crest[j + 1], t = tr(), h = 16 + tr() * 22;
        pp += pine(+(a[0] + (b[0] - a[0]) * t).toFixed(1), +(a[1] + (b[1] - a[1]) * t + 4).toFixed(1), +h.toFixed(1), +(h * .4).toFixed(1)); }
      Lw.tint.push({ el: el('path', { d: pp }, L), i: m.i, pine: true }); }
  }
  /* near ground and its trees, darkest of all */
  const near = layer(1), fN = x => 868 + 9 * Math.sin(x / 90 + 1) + 10 * Math.exp(-(((x - 760) / 170) ** 2));
  el('path', { d: line(fN), fill: 'var(--ground)' }, near);
  const nr = rng(77); pd = '';
  for (const [a, c, h0, hv] of [[-20, 330, 40, 100], [1130, 1460, 44, 104], [400, 560, 14, 20], [960, 1080, 14, 22]]) for (let x = a; x < c; x += 10 + nr() * 22) { const edge = Math.min(x - a, c - x) / (c - a), h = h0 + hv * nr() * (.4 + edge);
    pd += pine(+x.toFixed(1), +(fN(x) + 6).toFixed(1), +h.toFixed(1), +(h * .4).toFixed(1)); }
  el('path', { d: pd, fill: 'var(--ground)' }, near);
  Lw.tilt = tilt;
}
const GZ_BASE = { 1: ['color-mix(in oklab, var(--ridge-4) 80%, var(--ridge-3))', 'color-mix(in oklab, var(--ridge-5) 72%, var(--ground))', 'color-mix(in oklab, var(--ridge-2-light) 64%, var(--ridge-3))'],
  2: ['color-mix(in oklab, var(--ridge-3) 66%, var(--ridge-2))', 'color-mix(in oklab, var(--ridge-4) 85%, var(--ridge-3))', 'color-mix(in oklab, var(--ridge-2-light) 80%, var(--ridge-1))'] };
const gzTone = (b, i) => { b = Math.max(0, Math.min(1, b)); const [base, dark, light] = GZ_BASE[i];
  return b < .5 ? `color-mix(in oklab, ${dark} ${Math.round((1 - 2 * b) * 100)}%, ${base})` : `color-mix(in oklab, ${light} ${Math.round((2 * b - 1) * 100)}%, ${base})`; };
/* ── the Projects view: old forest at the edge of a meadow. Big trunks stand either side, their boughs hang over the top
   corners, and light comes through in long shafts from whichever side the sun is on. Through the trees the meadow runs
   out to the far ridge, and the lookout is on it, further off again ── */
function buildForest() {
  const Lf = LANDS.projects, g = Lf.svg; g.textContent = ''; Lf.rims = { L: [], R: [] }; Lf.shafts = {};
  const P = q => q[0].toFixed(1) + ' ' + q[1].toFixed(1), poly = pts => 'M' + pts.map(P).join('L') + 'Z';
  const gd = el('defs', {}, g), tilt = el('g', { class: 'tilt' }, g), layer = dep => el('g', { class: 'layer', 'data-depth': dep }, tilt);
  const grad = (id, stops, x2 = 0, y2 = 1) => { const lg = el('linearGradient', { id, x1: 0, y1: 0, x2, y2 }, gd); for (const [o, c, a] of stops) el('stop', { offset: o, style: `stop-color:${c};stop-opacity:${a}` }, lg); };
  grad('fr-hz', [[0, 'var(--sky-horizon)', 0], [1, 'var(--sky-horizon)', .85]]);
  grad('fr-sh', [[0, 'var(--orb)', .95], [.55, 'var(--orb)', .5], [1, 'var(--orb)', 0]]);
  const line = (f, a = -40, b = 1480, st = 6) => { let d = `M${a} 900`; for (let x = a; x <= b; x += st) d += `L${x} ${f(x).toFixed(1)}`; return d + `L${b} 900Z`; };
  const r = rng(57);

  /* far: the ridge with the lookout on it */
  const far = layer(.1), TX = 1012, fF = x => 750 - 22 * Math.exp(-(((x - TX) / 105) ** 2)) + 7 * Math.sin(x / 83 + .7) + 4 * Math.sin(x / 31 + 2);
  el('path', { d: line(fF), fill: 'color-mix(in oklab, var(--ridge-1) 66%, var(--sky-horizon))' }, far);
  towerFar(el('g', { transform: `translate(${TX} ${(fF(TX) + 1.5).toFixed(1)}) scale(.11)` }, far), 'color-mix(in oklab, var(--ridge-2) 58%, var(--ridge-4))');
  el('rect', { x: -40, y: 728, width: 1520, height: 80, style: 'fill:url(#fr-hz);opacity:.5' }, far);

  /* the meadow: a far edge with its own small treeline, then the open slope coming toward us */
  const mead = layer(.2), fM = x => 786 + 7 * Math.sin(x / 97) + 5 * Math.sin(x / 41 + 1);
  el('path', { d: line(fM), fill: 'color-mix(in oklab, var(--ridge-2) 64%, var(--sky-horizon))' }, mead);
  let pd = ''; for (let x = -30; x < 1480; x += 4 + r() * 8) { const edge = Math.min(1, Math.abs(x - 720) / 520); if (r() > .25 + .7 * edge) continue; const h = 9 + r() * 16 * (.5 + edge);
    pd += pine(+x.toFixed(1), +(fM(x) + 3).toFixed(1), +(h * .8).toFixed(1), +(h * .34).toFixed(1)); }
  el('path', { d: pd, fill: 'color-mix(in oklab, var(--ridge-3) 66%, var(--sky-horizon))' }, mead);
  el('rect', { x: -40, y: 770, width: 1520, height: 40, style: 'fill:url(#fr-hz);opacity:.28' }, mead);
  const slope = layer(.3), fS = x => 828 + 9 * Math.sin(x / 140 + 2.2) + 5 * Math.sin(x / 53);
  el('path', { d: line(fS), fill: 'color-mix(in oklab, var(--ridge-2) 82%, var(--ridge-3))' }, slope);
  pd = ''; for (let k = 0; k < 12; k++) { const x = 330 + r() * 780, h = 10 + r() * 12; pd += pine(+x.toFixed(1), +(fS(x) + 8 + r() * 30).toFixed(1), +h.toFixed(1), +(h * .42).toFixed(1)); }
  el('path', { d: pd, fill: 'color-mix(in oklab, var(--ridge-3) 70%, var(--ridge-4))' }, slope);

  /* a trunk: tall enough that the top never shows, a little taper, a little lean, roots flaring into the ground. Each one
     keeps a strip of light down either edge, and the one on the sun's side comes up */
  const trunk = (parent, x, w, base, o = {}) => { const lean = o.lean || 0, top = -520, wt = w * .78, at = y => x + lean * (base - y) / 900;
    const pts = [[at(top) - wt / 2, top], [at(base - 60) - w / 2, base - 60], [at(base) - w / 2 - w * .55, base + 8], [at(base) + w / 2 + w * .5, base + 8], [at(base - 60) + w / 2, base - 60], [at(top) + wt / 2, top]];
    el('path', { d: poly(pts), fill: o.fill }, parent);
    if (o.rim) for (const [s, k] of [[-1, 'L'], [1, 'R']]) { const rw = w * .2, e = s < 0 ? 0 : 1;
      const rp = [[pts[e ? 5 : 0][0], top], [pts[e ? 4 : 1][0], base - 60], [pts[e ? 3 : 2][0] - s * w * .3, base + 8], [pts[e ? 3 : 2][0] - s * (w * .3 + rw), base + 8], [pts[e ? 4 : 1][0] - s * rw, base - 60], [pts[e ? 5 : 0][0] - s * rw * .8, top]];
      Lf.rims[k].push(el('path', { d: poly(rp), fill: o.rim, opacity: 0 }, parent)); }
    if (o.bark) { let bk = ''; const br = rng(Math.round(x * 7)); for (let k = 0; k < 4; k++) { const fx = (br() - .5) * w * .5, y0 = top + br() * 700, len = 120 + br() * 260;
        bk += `M${(at(y0) + fx).toFixed(1)} ${y0.toFixed(1)}l${(br() * 3 - 1.5).toFixed(1)} ${len.toFixed(0)}`; }
      el('path', { d: bk, fill: 'none', stroke: o.bark, 'stroke-width': 2, 'stroke-linecap': 'round' }, parent);
      /* a few broken-off branches low down, the way old trunks keep them */
      let sb = ''; for (let k = 0; k < 3; k++) { const y0 = 120 + br() * 520, s = br() < .5 ? -1 : 1, len = 14 + br() * 26;
        sb += `M${(at(y0) + s * w * .45).toFixed(1)} ${y0.toFixed(1)}l${(s * len).toFixed(1)} ${(-len * .35).toFixed(1)}`; }
      el('path', { d: sb, fill: 'none', stroke: o.fill, 'stroke-width': 4, 'stroke-linecap': 'round' }, parent); }
    /* lodgepoles keep their dead lower branches as short spurs all the way up */
    const ns = o.stubs || (o.bark ? 7 : 0); if (ns) { const sr = rng(Math.round(x * 13) + 5); let sd = '';
      for (let k = 0; k < ns; k++) { const y0 = -40 + sr() * (base - 160), s = sr() < .5 ? -1 : 1, len = (4 + sr() * 9) * Math.min(1.6, w / 40 + .5);
        sd += `M${(at(y0) + s * (w * (.78 + (base - y0) / 900 * .22)) / 2).toFixed(1)} ${y0.toFixed(1)}l${(s * len).toFixed(1)} ${(-len * (.2 + sr() * .5)).toFixed(1)}`; }
      el('path', { d: sd, fill: 'none', stroke: o.fill, 'stroke-width': Math.max(1.4, Math.min(2.6, w * .045)), 'stroke-linecap': 'round' }, parent); } };

  /* the middle trees, softened by distance, kept to the sides */
  const midT = layer(.45);
  const midF = 'color-mix(in oklab, var(--ridge-3) 58%, var(--sky-horizon))', farF = 'color-mix(in oklab, var(--ridge-3) 34%, var(--sky-horizon))';
  for (const [x, w] of [[10, 9], [70, 8], [112, 7], [1374, 7], [1404, 9], [1432, 8]]) trunk(midT, x, w, fM(x) + 4, { lean: (r() - .5) * 10, fill: farF, stubs: 6 });
  for (const [x, w] of [[-6, 20], [30, 22], [116, 12], [1366, 13], [1412, 22], [1460, 26]]) trunk(midT, x, w, fS(x) + 6, { lean: (r() - .5) * 18, fill: midF, stubs: 9 });

  /* shafts of light through the trees, slanting away from the sun: one set for a sun on the left, one for the right */
  for (const k of ['L', 'R']) { const sg = el('g', { class: 'shafts', opacity: 0 }, layer(.55)), s = k === 'L' ? 1 : -1; Lf.shafts[k] = sg;
    for (const [x0, w0, a] of [[180, 70, .9], [380, 46, .6], [560, 110, 1], [860, 60, .7], [1060, 90, .85]]) { const xs = k === 'L' ? x0 : 1440 - x0, run = 560 * s;
      el('path', { d: poly([[xs - w0 / 2 - run * .45, -420], [xs + w0 / 2 - run * .45, -420], [xs + run + w0 * 1.3, 900], [xs + run - w0 * 1.3, 900]]), style: `fill:url(#fr-sh);opacity:${a}` }, sg); } }

  /* the near trees: the two that frame the clearing, and the edges of two more */
  const nearT = layer(.85), dark = 'color-mix(in oklab, var(--ridge-5) 78%, var(--ridge-4))', rim = 'color-mix(in oklab, var(--ridge-2-light) 64%, var(--orb))',
    bark = 'color-mix(in oklab, var(--ridge-5) 60%, var(--ground))';
  for (const [x, w, ln] of [[-92, 132, 8], [62, 74, -10], [1394, 80, 12], [1530, 120, -6]]) trunk(nearT, x, w, 884, { lean: ln, fill: dark, rim, bark });
  Lf.ropeAt = [62 + 37, 1394 - 40];   /* inner edges of the two trees the line is tied between */
  /* the forest floor: dark ground, ferns and a fallen limb */
  const floor = layer(1), fN = x => 872 + 8 * Math.sin(x / 80 + 1) + 6 * Math.exp(-(((x - 720) / 200) ** 2));
  el('path', { d: line(fN), fill: 'var(--ground)' }, floor);
  const fr = rng(91); let fd = '';
  const fern = (x, y, h) => { let d = ''; for (let k = -3; k <= 3; k++) { const a = k * .3 + (fr() - .5) * .15, L = h * (1 - Math.abs(k) * .12), tx = x + Math.sin(a) * L, ty = y - Math.cos(a) * L;
      d += `M${x - 2} ${y}Q${(x + tx) / 2 + k * 3} ${((y + ty) / 2 - 6).toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)}Q${(x + tx) / 2 + k * 5} ${((y + ty) / 2 + 2).toFixed(1)} ${x + 2} ${y}Z`; } return d; };
  for (const [a, c, n] of [[-20, 400, 16], [1040, 1460, 16], [430, 1010, 7]]) for (let k = 0; k < n; k++) { const x = a + fr() * (c - a); fd += fern(x, fN(x) + 8, 18 + fr() * 30 * (n > 10 ? 1 : .6)); }
  fd += poly([[300, 878], [520, 862], [526, 870], [306, 888]]);
  el('path', { d: fd, fill: 'var(--ground)' }, floor);
  Lf.tilt = tilt;
}
function forestLight() { const Lf = LANDS && LANDS.projects; if (!Lf || !Lf.shafts || !Lf.shafts.L) return; let o; try { o = orbPos(hour); } catch (e) { o = { x: 1200, y: 400, day: true }; }
  const left = o.x < 1040, low = Math.max(0, Math.min(1, (o.y - 260) / 330)), s = o.day ? .09 + .13 * low : .05, rk = o.day ? .55 + .4 * low : .32;
  Lf.shafts.L.setAttribute('opacity', left ? s.toFixed(3) : 0); Lf.shafts.R.setAttribute('opacity', left ? 0 : s.toFixed(3));
  for (const e of Lf.rims.L) e.setAttribute('opacity', left ? rk.toFixed(2) : 0); for (const e of Lf.rims.R) e.setAttribute('opacity', left ? 0 : rk.toFixed(2)); }

function gorgeLight() { const Lw = LANDS && LANDS.work; if (!Lw || !Lw.faces) return; let o; try { o = orbPos(hour); } catch (e) { o = { x: 1200, day: true }; }
  const sx = orbPark(hour).c * 2 - 1, k = o.day ? 1 : .7;   /* light from the left in the morning, turning through noon to the right */
  for (const f of Lw.faces) f.el.style.fill = gzTone(.5 + .44 * k * f.nx * sx + .26 * (f.ny - .4), f.i);
  for (const m of Lw.tint) m.el.style[m.crack ? 'stroke' : 'fill'] = m.crack ? `color-mix(in oklab, ${GZ_BASE[m.i][1]} 60%, transparent)` : GZ_BASE[m.i][1]; }

/* ── the About view: the trailhead, at a lake. The lookout stands on the far ridge across still water; the ridge, the treeline
   and the tower lie mirrored in it, and after dark the cab's lamp shimmers there. The trail climbs to the tower from the far
   shore; on this side it leaves the board along the bank. Tall pines at either edge; the notice board stands on the near
   bank (it's the page's own, so its words stay crisp). Click the water and it rings ── */
const MD_WL = 712, MD_K = .5;   /* the water line, and how much a reflection is foreshortened */
function buildMeadow(TXo) {
  const La = LANDS.about, g = La.svg; g.textContent = ''; const TX = La.TX = Math.round(TXo || La.TX || 760);
  const gd = el('defs', {}, g), tilt = el('g', { class: 'tilt' }, g), layer = dep => el('g', { class: 'layer', 'data-depth': dep }, tilt);
  const grad = (id, stops) => { const lg = el('linearGradient', { id, x1: 0, y1: 0, x2: 0, y2: 1 }, gd); for (const [o, c, a] of stops) el('stop', { offset: o, style: `stop-color:${c};stop-opacity:${a}` }, lg); };
  grad('md-hz', [[0, 'var(--sky-horizon)', 0], [1, 'var(--sky-horizon)', .8]]);
  /* the water is the sky turned over: the horizon's light at the far edge, the higher sky nearer us, a shade darker than the sky itself */
  grad('md-water', [[0, 'color-mix(in oklab, var(--sky-horizon) 90%, var(--ridge-1))', 1], [.4, 'color-mix(in oklab, color-mix(in oklab, var(--sky-horizon) 45%, var(--sky-mid)) 90%, var(--ridge-2))', 1], [1, 'color-mix(in oklab, var(--sky-mid) 80%, var(--ridge-2))', 1]]);
  const line = (f, a = -40, b = 1480, st = 6) => { let d = `M${a} 960`; for (let x = a; x <= b; x += st) d += `L${x} ${f(x).toFixed(1)}`; return d + `L${b} 960Z`; };
  const pine = (x, y, h, w) => `M${x} ${y - h}L${x + w * .3} ${y - h * .66}L${x + w * .13} ${y - h * .66}L${x + w * .44} ${y - h * .36}L${x + w * .2} ${y - h * .36}L${x + w * .6} ${y + 2}L${x - w * .6} ${y + 2}L${x - w * .2} ${y - h * .36}L${x - w * .44} ${y - h * .36}L${x - w * .13} ${y - h * .66}L${x - w * .3} ${y - h * .66}Z`;
  const ribbon = (pts, w0, w1, layerG, fill, op) => { const sm = []; for (let i = 0; i < pts.length - 1; i++) { const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
      for (let k = 0; k < 10; k++) { const t = k / 10, t2 = t * t, t3 = t2 * t, f = (a, b, c, d) => .5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3); sm.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]); } }
    sm.push(pts[pts.length - 1]); const A = [], Bq = [];
    sm.forEach((q, i) => { const n = sm[Math.min(sm.length - 1, i + 1)], m = sm[Math.max(0, i - 1)], an = Math.atan2(n[1] - m[1], n[0] - m[0]) + Math.PI / 2, w = (w0 + (w1 - w0) * (i / (sm.length - 1)) ** .8) / 2;
      A.push([q[0] + Math.cos(an) * w, q[1] + Math.sin(an) * w]); Bq.unshift([q[0] - Math.cos(an) * w, q[1] - Math.sin(an) * w]); });
    return el('path', { d: 'M' + A.concat(Bq).map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + 'Z', fill, opacity: op }, layerG); };
  const r = rng(77), WL = MD_WL;
  /* the far ridge, the lookout on its high point, and the trail climbing to it in switchbacks from the far shore */
  /* it keeps low behind the words (only a far shoreline there, so they stay on open sky), climbs to the lookout's peak in the
     gap and holds up behind the board */
  const far = layer(.1), fF = x => 694 - 44 * sstep(TX - 280, TX - 60, x) + 6 * Math.sin(x / 90 + .5) * sstep(TX - 340, TX - 60, x) + 4 * Math.sin(x / 33 + 1.1) - 40 * Math.exp(-(((x - TX) / 110) ** 2));
  el('path', { id: 'md-far', d: line(fF), fill: 'color-mix(in oklab, var(--ridge-1) 60%, var(--sky-horizon))' }, far);
  const TY = +(fF(TX) + 1.5).toFixed(1);
  towerFar(el('g', { id: 'md-tower', transform: `translate(${TX} ${TY}) scale(.15)` }, far), 'color-mix(in oklab, var(--ridge-2) 58%, var(--ridge-4))');
  /* haze at the ridge's foot, kept inside the ridge: a band of it across the open sky would sit right behind the words */
  const rc = el('clipPath', { id: 'md-ridge' }, gd); el('use', { href: '#md-far' }, rc);
  el('rect', { x: -40, y: 640, width: 1520, height: 70, 'clip-path': 'url(#md-ridge)', style: 'fill:url(#md-hz);opacity:.55' }, far);
  ribbon([[TX + 58, 704], [TX - 14, 682], [TX + 32, 660], [TX - 10, 640], [TX + 12, 622], [TX + 1, TY + 1]], 3.2, 1.6, far, 'color-mix(in oklab, var(--sky-horizon) 72%, var(--ridge-1))', .7);
  /* the far shore: low hills down to the water, the treeline in groves, opening where the trail goes up */
  const hills = layer(.28), fH = x => 698 + 5 * Math.sin(x / 120 + 1.2) + 4 * Math.sin(x / 44 + .3) - 6 * Math.exp(-(((x - TX) / 200) ** 2));
  el('path', { id: 'md-hill', d: line(fH), fill: 'color-mix(in oklab, var(--ridge-2) 66%, var(--sky-horizon))' }, hills);
  let pd = ''; for (let x = -20; x < 1470; x += 4 + r() * 7) { const grove = .5 + .5 * Math.sin(x / 150 + 2.1) * Math.sin(x / 67 + .6), gap = Math.exp(-(((x - TX - 40) / 70) ** 2));
    if (r() > grove * grove * 1.5 - gap * 1.4) continue; const h = 6 + r() * 8 + grove * 6; pd += pine(+x.toFixed(1), +(Math.min(fH(x), WL - 1) + 2).toFixed(1), +h.toFixed(1), +(h * .42).toFixed(1)); }
  el('path', { id: 'md-trees', d: pd, fill: 'color-mix(in oklab, var(--ridge-2) 80%, var(--ridge-3))' }, hills);
  /* the lake: the sky's light at the far edge deepening toward us. The far side lies in it upside down and foreshortened,
     cut into strips by rows of ripples that open out as the water comes nearer, and fading as it does */
  const lake = layer(.42); La.lake = lake;
  el('rect', { x: -40, y: WL, width: 1520, height: 260, style: 'fill:url(#md-water)' }, lake);
  const cp = el('clipPath', { id: 'md-below' }, gd); el('rect', { x: -40, y: WL, width: 1520, height: 260 }, cp);
  const rows = []; for (let j = 1; ; j++) { const y = WL + 2.1 * j ** 1.4; if (y > WL + 240) break; rows.push([y, .4 + j * .085, j]); }
  grad('md-rfade', [[0, '#fff', 1], [.3, '#fff', .62], [1, '#fff', .12]]);
  const mk = el('mask', { id: 'md-rmask', maskUnits: 'userSpaceOnUse', x: -40, y: WL - 2, width: 1520, height: 270 }, gd);
  el('rect', { x: -40, y: WL, width: 1520, height: 260, style: 'fill:url(#md-rfade)' }, mk);
  for (const [y, t] of rows) { let x = -40 - r() * 90, d = ''; while (x < 1480) { const L = 70 + r() * 240, gp = 6 + r() * 36; d += `M${x.toFixed(1)} ${y.toFixed(1)}h${L.toFixed(1)}`; x += L + gp; }
    el('path', { d, stroke: '#000', 'stroke-width': t.toFixed(2), fill: 'none' }, mk); }
  const refl = el('g', { 'clip-path': 'url(#md-below)' }, lake), mir = el('g', { transform: `matrix(1 0 0 ${-MD_K} 0 ${(WL * (1 + MD_K)).toFixed(1)})`, opacity: .72 }, el('g', { mask: 'url(#md-rmask)' }, refl));
  for (const id of ['md-far', 'md-tower', 'md-hill', 'md-trees']) el('use', { href: '#' + id }, mir);
  /* the lit cab's lamp, broken up on the water: only after dark */
  const cabY = WL + (WL - (TY - 44)) * MD_K, lamp = el('g', { style: 'opacity:var(--night,0)' }, refl);
  for (let i = 0; i < 11; i++) el('rect', { class: 'shine', x: (TX - 5 + (r() - .5) * 6).toFixed(1), y: (cabY - 5 + i * 4.6).toFixed(1), width: Math.max(2.5, 11 - i * .8).toFixed(1), height: 1.5, fill: 'var(--lamp)', opacity: (.95 - i * .075).toFixed(2), style: `animation-delay:${(-r() * 9).toFixed(2)}s` }, lamp);
  /* light caught along the ripple rows: short and close far off, longer and sparser nearer; a few darker streaks of wind */
  let lit = '', dim = ''; rows.forEach(([y, t, j]) => { const n = Math.max(3, 30 - j * 1.1);
    for (let i = 0; i < n; i++) { if (r() < .4) continue; const L = 3 + j * 1.4 + r() * (4 + j * 2.6), x = -30 + r() * 1500, h = (.7 + j * .045).toFixed(2), yy = (y - t / 2 - .6).toFixed(1);
      if (r() < .78) lit += `M${x.toFixed(1)} ${yy}h${L.toFixed(1)}v${h}h${(-L).toFixed(1)}Z`; else dim += `M${x.toFixed(1)} ${yy}h${(L * 1.6).toFixed(1)}v${h}h${(-L * 1.6).toFixed(1)}Z`; } });
  el('path', { d: dim, fill: 'color-mix(in oklab, var(--sky-mid) 55%, var(--ridge-2))', opacity: .2 }, lake);
  /* at night the water holds far less light: the catches dim with the dark */
  el('path', { d: lit, fill: 'color-mix(in oklab, var(--sky-horizon) 55%, #fff)', style: 'opacity:calc(.3 - .21 * var(--night, 0))' }, lake);
  const glints = el('g', { style: 'opacity:calc(1 - .7 * var(--night, 0))' }, lake);
  for (let i = 0; i < 14; i++) { const [y, , j] = rows[Math.floor(r() ** 1.3 * rows.length * .8)], L = 4 + j * 2 + r() * 10;
    el('rect', { class: 'shine', x: (-20 + r() * 1480).toFixed(1), y: (y - 1.4).toFixed(1), width: L.toFixed(1), height: 1.1, fill: 'color-mix(in oklab, var(--sky-horizon) 45%, #fff)', opacity: (.25 + r() * .25).toFixed(2), style: `animation-delay:${(-r() * 9).toFixed(2)}s` }, glints); }
  /* the bright edge where the far shore meets the water, broken as real ones are */
  { let x = -40, d = ''; while (x < 1480) { const L = 30 + r() * 180; d += `M${x.toFixed(1)} ${(WL - .4).toFixed(1)}h${L.toFixed(1)}`; x += L + 3 + r() * 22; }
    el('path', { d, stroke: 'color-mix(in oklab, var(--sky-horizon) 60%, #fff)', 'stroke-width': 1.3, fill: 'none', style: 'opacity:calc(.7 - .42 * var(--night, 0))' }, lake); }
  /* morning mist lying on the water along the far shore, as much as the hour's fog allows */
  { const mg = el('radialGradient', { id: 'md-mist' }, gd); el('stop', { offset: 0, style: 'stop-color:color-mix(in oklab, var(--sky-horizon) 55%, #fff);stop-opacity:.85' }, mg); el('stop', { offset: 1, style: 'stop-color:var(--sky-horizon);stop-opacity:0' }, mg);
    const mist = el('g', { class: 'md-mist', style: 'opacity:clamp(0, calc((var(--fog, 0) - .2) * 2.8), .9)' }, lake);
    for (const [x, rx, ry, dy] of [[120, 260, 13, 2], [470, 330, 16, 6], [880, 300, 12, 0], [1250, 340, 15, 4], [1500, 220, 11, 1]]) el('ellipse', { cx: x, cy: WL + dy, rx, ry, fill: 'url(#md-mist)' }, mist); }
  /* a canoe out on the water, one paddler, crossing slowly from left to right; a wake fans out behind it, and after dark it
     carries a small lantern at the bow. It's moved along by canoeGo() below */
  { const BX = 560, BY = WL + 36, ink = 'color-mix(in oklab, var(--ridge-4) 70%, var(--ridge-3))', boat = el('g', { transform: `translate(${BX} ${BY})` }, lake);
    La.boat = boat; if (La.boatY == null) La.boatY = BY; if (La.boatX === undefined) La.boatX = null;
    if (La.boatX !== null) boat.setAttribute('transform', `translate(${La.boatX.toFixed(2)} ${La.boatY.toFixed(1)})`);
    const hull = 'M-27 -4.2C-25.6 -1.4 -22.4 1.9 -15 2.5H15C22.4 1.9 25.6 -1.4 27 -4.2C24.6 -2.7 21 -1.6 15 -1.5H-15C-21 -1.6 -24.6 -2.7 -27 -4.2Z';
    const rider = 'M-9.6 -1.6C-9.9 -5.2 -8.9 -8.8 -6.6 -10.3C-5 -10.9 -3.6 -9.9 -3.3 -8.1L-2.6 -1.6Z' + 'M-5.4 -14.6a2.5 2.5 0 1 0 .01 0Z' + 'M-4.6 -9.2L-1.2 -12.9L-.4 -12.1L-3.6 -8.2Z';
    const paddle = 'M-1.4 -12.4L-.4 -12.2L-9.6 3.4L-10.6 3.2Z' + 'M-11.9 2.4c-1.2 .6-1.5 2.3-.4 3.1c1.1 .8 2.6 .3 3-1.1Z';
    const wk = el('linearGradient', { id: 'md-wake', gradientUnits: 'userSpaceOnUse', x1: -20, y1: 0, x2: -86, y2: 0 }, gd);
    el('stop', { offset: 0, style: 'stop-color:color-mix(in oklab, var(--sky-horizon) 55%, #fff);stop-opacity:.6' }, wk); el('stop', { offset: 1, style: 'stop-color:var(--sky-horizon);stop-opacity:0' }, wk);
    el('path', { class: 'md-wake', d: 'M-21 2.3L-86 -2.2M-21 2.9L-86 7.6M-12 2.7L-44 2.9', stroke: 'url(#md-wake)', 'stroke-width': .9, fill: 'none' }, boat);
    const bob = el('g', { class: 'md-bob' }, boat);
    el('path', { d: hull + rider, fill: ink, transform: 'matrix(1 0 0 -.55 0 3.6)', opacity: .26 }, bob);
    el('path', { d: hull + rider, fill: ink }, bob);
    el('path', { class: 'md-paddle', d: paddle, fill: ink }, bob);
    el('path', { d: 'M-15 -1.5H15', stroke: 'color-mix(in oklab, var(--sky-horizon) 40%, var(--ridge-3))', 'stroke-width': .7, opacity: .7 }, bob);
    el('path', { class: 'md-wake', d: 'M27.6 -2.2q2.6 1.8 6.4 1.6', stroke: 'color-mix(in oklab, var(--sky-horizon) 55%, #fff)', 'stroke-width': .8, fill: 'none', opacity: .45 }, bob);
    const lan = el('g', { style: 'opacity:var(--night,0)' }, bob);
    el('circle', { cx: 23.2, cy: -6.4, r: 7, fill: 'var(--lamp)', opacity: .22 }, lan); el('circle', { cx: 23.2, cy: -6.4, r: 1.5, fill: 'var(--lamp)' }, lan);
    el('path', { d: 'M23.2 -4.6V-3', stroke: ink, 'stroke-width': .6 }, lan);
    for (let i = 0; i < 5; i++) el('rect', { class: 'shine', x: (21.4 + (r() - .5) * 2).toFixed(1), y: (4.6 + i * 2.4).toFixed(1), width: (4 - i * .6).toFixed(1), height: .9, fill: 'var(--lamp)', opacity: (.8 - i * .14).toFixed(2), style: `animation-delay:${(-r() * 9).toFixed(2)}s` }, lan); }
  /* the near bank the board stands on: grass, a few reeds at the water's edge, and the trail leaving along the shore */
  const near = layer(.85), fN = La.ground;
  el('path', { d: line(fN), fill: 'color-mix(in oklab, var(--ridge-4) 76%, var(--ridge-5))' }, near);
  let rim = `M-40 ${fN(-40).toFixed(1)}`; for (let x = -40; x <= 1480; x += 6) rim += `L${x} ${fN(x).toFixed(1)}`;
  el('path', { d: rim, fill: 'none', stroke: 'color-mix(in oklab, var(--sky-horizon) 40%, var(--ridge-3))', 'stroke-width': 1.6, opacity: .7 }, near);
  ribbon([[TX + 236, 960], [TX + 188, 894], [TX + 110, 866], [TX + 10, 858], [TX - 70, 860]], 46, 6, near, 'color-mix(in oklab, var(--sky-horizon) 40%, var(--ridge-3))', .72);
  let tf = ''; for (let x = -20; x < 1470; x += 2 + r() * 3.4) { const y = fN(x) + 2.5, h = 3.5 + r() * 9 * (.55 + .45 * Math.sin(x / 41 + 1) ** 2), w = .6 + r() * .7, ln = (r() - .5) * 6;
    tf += `M${(x - w).toFixed(1)} ${y.toFixed(1)}Q${(x + ln * .35).toFixed(1)} ${(y - h * .6).toFixed(1)} ${(x + ln).toFixed(1)} ${(y - h).toFixed(1)}Q${(x + ln * .25 + w * .4).toFixed(1)} ${(y - h * .5).toFixed(1)} ${(x + w).toFixed(1)} ${y.toFixed(1)}Z`; }
  let reeds = ''; for (const [cx, n] of [[574, 7], [430, 4]]) for (let i = 0; i < n; i++) { const x = cx + (r() - .5) * 34, y = fN(x) + 3, h = 20 + r() * 22, lean = (r() - .5) * 7;
    reeds += `M${(x - .9).toFixed(1)} ${y.toFixed(1)}Q${(x + lean * .4).toFixed(1)} ${(y - h * .5).toFixed(1)} ${(x + lean).toFixed(1)} ${(y - h).toFixed(1)}L${(x + .9).toFixed(1)} ${y.toFixed(1)}Z`;
    if (r() < .6) reeds += `M${(x + lean * .8 - 1.6).toFixed(1)} ${(y - h * .8).toFixed(1)}h3.2v${(-h * .16).toFixed(1)}h-3.2Z`; }
  el('path', { d: tf + reeds, fill: 'color-mix(in oklab, var(--ridge-4) 76%, var(--ridge-5))' }, near);
  /* tall pines at the edges, framing it: two on the left, one behind the board on the right */
  const edge = layer(.95), dark = 'color-mix(in oklab, var(--ridge-5) 80%, var(--ground))';
  el('path', { d: pine(-8, fN(0) + 4, 480, 150) + pine(46, fN(46) + 4, 318, 112) + pine(1424, fN(1424) + 4, 520, 170), fill: dark }, edge);
  La.tilt = tilt; }
/* the canoe paddles across, about a boat's length every few seconds. Once it's gone off the right of the screen it rests for
   twenty seconds, then comes in again from the left, on a slightly different line each time. Only while the About page shows,
   only with the tab in view, and not at all for anyone who has asked for less motion: then it stays at anchor */
const canoeGo = (() => { let raf = 0, last = 0, away = 0, span = null, spanT = 0;
  /* where the screen's edges fall on the water, in the land's resting frame (not mid-slide, not shifted by depth). Looked up
     twice a second: measuring makes the browser lay the page out, too costly to do every frame */
  addEventListener('resize', () => { span = null; });
  const tick = now => { raf = 0; const La = LANDS.about; if (!La.boat || PAGE !== 'about' || document.hidden) { last = 0; return; }
    if (!span || now - spanT > 500) { const m = La.tilt && La.tilt.getScreenCTM(); if (!m) { last = 0; return; } const inv = m.inverse(); span = [new DOMPoint(0, 0).matrixTransform(inv).x, new DOMPoint(innerWidth, 0).matrixTransform(inv).x]; spanT = now; }
    const dt = last ? Math.min(.1, (now - last) / 1000) : 0, [x0, x1] = span; last = now;
    if (La.boatX === null) La.boatX = x0 + (x1 - x0) * .3;
    if (away > 0) { away -= dt; if (away <= 0) { La.boatX = x0 - 40; La.boatY = MD_WL + 30 + Math.random() * 14; } }
    else { La.boatX += 17 * dt; if (La.boatX > x1 + 40) away = 20; }
    La.boat.setAttribute('transform', `translate(${La.boatX.toFixed(2)} ${La.boatY.toFixed(1)})`); raf = requestAnimationFrame(tick); };
  return () => { if (!raf && !reduce) { last = 0; raf = requestAnimationFrame(tick); } }; })();
document.addEventListener('visibilitychange', () => { if (!document.hidden && PAGE === 'about') canoeGo(); });
/* ── the pointer: a slim arrowhead drawn for the site, chalk white, in the trail's colour over anything you can click.
   It is the system cursor, so it never lags ── */
{ const H = document.documentElement;
  const TINT = { work: '#ff6b3d', projects: '#4cc8e6', milestones: '#ffcb52' }, tint = () => TINT[PAGE] || '#ff6b3d';
  const arrow = f => 'url("data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M5 4.2 5.6 20.3l4.1-4.1 6.5-.4z" fill="#0e0a1a" fill-opacity=".3"/><path d="M4.2 3 4.8 19.2l4.1-4.1 6.6-.4z" fill="${f}" stroke="#1b1224" stroke-width="1.3" stroke-linejoin="round"/></svg>`) + '") 4 3';
  const paint = () => { H.style.setProperty('--cur', arrow('#fbf7ee') + ', auto'); H.style.setProperty('--cur-hot', arrow(tint()) + ', pointer'); };
  paint(); addEventListener('hashchange', () => setTimeout(paint, 60));
}
/* ── depth. The land is built in layers, from the far ridges to the near bank, much as the Firewatch site's landscape
   was. As the pointer moves, the far layers drift a few pixels against it while the near ground holds still, the way
   distant hills shift when you lean at a window. The bank the sign stands on never moves, so nothing slides under it.
   Nothing is drawn over the scene ── */
{ const FINE = matchMedia('(hover:hover) and (pointer:fine)').matches, K = 12, KY = 4;
  /* it moves each layer through its own transform, by two custom properties. The page change slides the same layers with
     \`translate\`, so the two add together and never undo each other */
  if (FINE && !reduce) {
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0, last = 0, set = [], on = null;
    const T = 'translate(var(--dx,0px),var(--dy,0px))';
    /* how far each layer travels: nothing at the near bank (depth .85 and nearer), the most at the far ridges */
    const gather = () => { on = PAGE; const L = LANDS[PAGE];
      if (L && L.svg) set = [...L.svg.querySelectorAll('.layer[data-depth]')].map(g => ({ g, f: Math.max(0, (.85 - +g.dataset.depth) / .75) }));
      else { const rs = [...document.querySelectorAll('#ridges > g.layer')]; set = rs.map((g, i) => ({ g, f: 1 - i / Math.max(1, rs.length - 1) })); }
      for (const { g, f } of set) if (f && g.style.transform.includes('var(')) g.style.transform = ''; };
    const frame = now => { raf = 0; if (!document.body.classList.contains('settled')) return; const dt = Math.min(.05, (now - last) / 1000 || .016); last = now;
      if (on !== PAGE || set.some(({ g }) => !g.isConnected)) gather();
      const k = 1 - Math.exp(-dt * 3.2); cx += (tx - cx) * k; cy += (ty - cy) * k;
      for (const { g, f } of set) if (f) g.style.transform = `translate(${(-cx * K * f).toFixed(2)}px,${(-cy * KY * f).toFixed(2)}px)`;
      if (Math.abs(tx - cx) + Math.abs(ty - cy) > .002 && !document.hidden) raf = requestAnimationFrame(frame); };
    const kick = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
    addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; kick(); }, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => { tx = ty = 0; kick(); });
    addEventListener('hashchange', kick); }
}
/* rings on the water where it's clicked, as on the old lake */
{ const pgA = document.getElementById('page-about'), OPEN_AB = 'a,button,input,[tabindex],[role=button],p,h1,h2,dt,dd,li,figure,img,.kiosk,.ab-words,.pw-head,.cc,nav';
  pgA.addEventListener('pointerdown', e => { if (reduce || e.button !== 0 || PAGE !== 'about' || !(e.target instanceof Element) || e.target.closest(OPEN_AB)) return;
    const La = LANDS.about, m = La.tilt && La.tilt.getScreenCTM(); if (!m) return; const q = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    if (q.y < MD_WL + 3 || q.y > La.ground(q.x) - 3) return;
    const k = Math.max(.6, (q.y - MD_WL) / 70), v = el('svg', { class: 'ab-rings', viewBox: '-100 -100 200 200', style: `left:${e.clientX}px;top:${e.clientY}px` }, document.body);
    let left = 3; const done = () => { if (--left === 0) v.remove(); };
    for (let i = 0; i < 3; i++) { const g2 = el('g', {}, v), r0 = (12 + i * 10) * Math.min(1.6, k);
      el('ellipse', { rx: r0 * 1.7, ry: r0 * .36, stroke: 'color-mix(in srgb, var(--sky-horizon) 55%, #fff)', 'stroke-width': 1.2, fill: 'none' }, g2);
      g2.animate([{ transform: 'scale(.3)', opacity: 0 }, { opacity: .6, offset: .14 }, { transform: 'scale(1.9)', opacity: 0 }], { duration: 1900 + i * 140, delay: i * 160, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'both' }).onfinish = done; } }); }
function meadowLight() { const k = document.querySelector('#page-about .kiosk'); if (!k) return; const { c, lift, a } = orbPark(hour), day = hour >= 6 && hour <= 19.5;
  const side = lift > .5 ? 'top' : c < .5 ? 'left' : 'right'; if (k.dataset.sun !== side) k.dataset.sun = side;
  k.style.setProperty('--k-sheen', (day ? (1 - a) * (1 - lift) : 0).toFixed(3)); }
/* the board's posts reach down to the grass, wherever the ground is on this screen */
function plantPosts() { const La = LANDS.about, gm = La.svg.getScreenCTM(); if (!gm) return;
  for (const p of document.querySelectorAll('#page-about .k-post')) { if (getComputedStyle(p).display === 'none') continue; const b = p.getBoundingClientRect();
    const lx = new DOMPoint(b.left + b.width / 2, 0).matrixTransform(gm.inverse()).x, gy = new DOMPoint(lx, La.ground(lx)).matrixTransform(gm).y + LAND_DY - landLift();
    p.style.height = Math.max(0, gy - b.top + 4).toFixed(0) + 'px';
    /* and its footing leans with the bank there */
    const ga = new DOMPoint(lx - 14, La.ground(lx - 14)).matrixTransform(gm), gb = new DOMPoint(lx + 14, La.ground(lx + 14)).matrixTransform(gm);
    p.style.setProperty('--k-gslope', (Math.atan2(gb.y - ga.y, gb.x - ga.x) * 180 / Math.PI).toFixed(1) + 'deg'); } }

/* ── the Milestones view: from up in the lookout. The valley falls away below the windows: the far ridge, a nearer one,
   the lake on the valley floor catching the sky, the tops of the forest, and right outside the glass the catwalk rail ── */
function buildCab() {
  const Lc = LANDS.milestones, g = Lc.svg; g.textContent = '';
  const gd = el('defs', {}, g), tilt = el('g', { class: 'tilt' }, g), layer = dep => el('g', { class: 'layer', 'data-depth': dep }, tilt);
  const grad = (id, stops) => { const lg = el('linearGradient', { id, x1: 0, y1: 0, x2: 0, y2: 1 }, gd); for (const [o, c, a] of stops) el('stop', { offset: o, style: `stop-color:${c};stop-opacity:${a}` }, lg); };
  grad('cb-hz', [[0, 'var(--sky-horizon)', 0], [1, 'var(--sky-horizon)', .8]]);
  const line = (f, a = -40, b = 1480, st = 6) => { let d = `M${a} 960`; for (let x = a; x <= b; x += st) d += `L${x} ${f(x).toFixed(1)}`; return d + `L${b} 960Z`; };
  const pine = (x, y, h, w) => `M${x} ${y - h}L${x + w * .3} ${y - h * .66}L${x + w * .13} ${y - h * .66}L${x + w * .44} ${y - h * .36}L${x + w * .2} ${y - h * .36}L${x + w * .6} ${y + 2}L${x - w * .6} ${y + 2}L${x - w * .2} ${y - h * .36}L${x - w * .44} ${y - h * .36}L${x - w * .13} ${y - h * .66}L${x - w * .3} ${y - h * .66}Z`;
  const pines = (f, seed, hmin, hvar, gap, gvar, dy = 2) => { const r = rng(seed); let x = -20, d = ''; while (x < 1470) { const h = hmin + r() * hvar; d += pine(+x.toFixed(1), +(f(x) + dy).toFixed(1), +h.toFixed(1), +(h * .42).toFixed(1)); x += gap + r() * gvar; } return d; };
  const far = layer(.1), fF = x => 612 + 6 * Math.sin(x / 97 + .4) + 4 * Math.sin(x / 37 + 1.3) - 22 * Math.exp(-(((x - 1090) / 170) ** 2)) - 10 * Math.exp(-(((x - 240) / 120) ** 2));
  el('path', { d: line(fF), fill: 'color-mix(in oklab, var(--ridge-1) 52%, var(--sky-horizon))' }, far);
  el('rect', { x: -40, y: 604, width: 1520, height: 50, style: 'fill:url(#cb-hz);opacity:.7' }, far);
  const mid = layer(.25), fM = x => 637 + 6 * Math.sin(x / 71 + 2) + 4 * Math.sin(x / 29) - 13 * Math.exp(-(((x - 300) / 210) ** 2)) + 7 * Math.exp(-(((x - 760) / 240) ** 2));
  el('path', { d: line(fM), fill: 'color-mix(in oklab, var(--ridge-2) 64%, var(--sky-horizon))' }, mid);
  el('path', { d: pines(fM, 31, 4, 4, 9, 22), fill: 'color-mix(in oklab, var(--ridge-2) 76%, var(--sky-horizon))' }, mid);
  /* the lake on the valley floor, a long sheet of the sky's own colour, with the light lying on it in streaks */
  const lake = layer(.38);
  el('path', { d: 'M250 660C390 650 560 648 720 651C860 654 960 659 1060 667L1080 700L240 700Z', fill: 'var(--lake)', opacity: .9 }, lake);
  el('path', { d: 'M330 657h170M560 654h120M740 657h96M900 662h70', stroke: 'var(--orb)', 'stroke-opacity': .6, 'stroke-width': 1.6, 'stroke-linecap': 'round' }, lake);
  const shore = layer(.45), fS = x => 664 + 5 * Math.sin(x / 61 + .8) + 3 * Math.sin(x / 23) + 9 * Math.exp(-(((x - 660) / 260) ** 2));
  el('path', { d: line(fS), fill: 'color-mix(in oklab, var(--ridge-3) 80%, var(--sky-horizon))' }, shore);
  el('path', { d: pines(fS, 41, 7, 7, 6, 13), fill: 'color-mix(in oklab, var(--ridge-3) 88%, var(--ridge-4))' }, shore);
  const near = layer(.7), fN = x => 684 + 4 * Math.sin(x / 53 + 2.4) + 3 * Math.sin(x / 19);
  el('path', { d: line(fN), fill: 'color-mix(in oklab, var(--ridge-4) 86%, var(--ridge-5))' }, near);
  el('path', { d: pines(fN, 51, 12, 12, 5, 11), fill: 'var(--ridge-5)' }, near);
  /* the catwalk rail, just outside the glass */
  const rail = layer(1), RY = Lc.rail, rc = 'color-mix(in oklab, var(--tower) 70%, var(--ridge-4))', rl = 'color-mix(in oklab, var(--tower) 50%, var(--sky-horizon))';
  el('rect', { x: -40, y: RY, width: 1520, height: 7, fill: rc }, rail); el('rect', { x: -40, y: RY, width: 1520, height: 1.6, fill: rl, opacity: .8 }, rail);
  el('rect', { x: -40, y: RY + 36, width: 1520, height: 5, fill: rc }, rail);
  let bd = ''; for (let x = 18; x < 1460; x += 96) bd += `M${x} ${RY + 7}h5v80h-5z`; el('path', { d: bd, fill: rc }, rail);
  Lc.tilt = tilt; }
function cabLight() { const cab = document.querySelector('#page-milestones .cab'); if (!cab) return; const { c, lift } = orbPark(hour);
  const side = lift > .5 ? 'top' : c < .5 ? 'left' : 'right'; if (cab.dataset.sun !== side) cab.dataset.sun = side; }

/* ── the sun and the moon: away from home they sit just behind something at the edge of the page's land (a rim of the gorge,
   the tall pines by the lake, a corner post of the cab), morning on the left and evening on the right, so their light spills
   past it and the words keep the open sky. They still keep the day's course: up from behind the land at one edge, over the
   top of the frame around midday (only their glow crosses the sky above the page), and down behind the land at the other,
   so the sun and the moon only ever change places out of sight ── */
/* p: how far through its arc (0 rising, 1 setting); a: how high (0 on the horizon, 1 at the top) */
function orbArc(h) { const day = h >= 6 && h <= 19.5, p = Math.min(1, Math.max(0, day ? (h - 6) / 13.5 : (((h - 19.5) + 24) % 24) / 10.5)); return { p, a: Math.pow(Math.sin(Math.PI * p), .55), day }; }
/* on a page that parks it: c, how far it has crossed (0 at the morning edge, 1 at the evening one); lift, how far it's gone up out of the frame */
function orbPark(h) { const { p, a } = orbArc(h); return { c: sstep(.4, .6, p), lift: sstep(.3, .4, p) * (1 - sstep(.6, .7, p)), a }; }
function orbTarget() { const L = LANDS[PAGE]; if (!L || !L.svg) return [0, 0]; const o = orbPos(hour), gm = L.svg.getScreenCTM(), om = orbSvg.getScreenCTM(); if (!gm || !om) return [0, 0];
  /* in the cab it hides behind the window's corner posts; elsewhere behind the edge of the land */
  const posts = PAGE === 'milestones' && innerWidth > 900 ? [...document.querySelectorAll('#page-milestones .cw.post.l, #page-milestones .cw.post.r')] : [];
  if (!L.park && posts.length < 2) { const op = new DOMPoint(L.orbX(o), 0).matrixTransform(gm).matrixTransform(om.inverse()); return [op.x - o.x, 0]; }
  const tm = (L.tilt && L.tilt.getScreenCTM()) || gm, S = (x, y) => new DOMPoint(x, y).matrixTransform(tm), R = (o.day ? 48 : 40) * om.a, { c, lift, a } = orbPark(hour);
  /* behind a post the disc sits just outside it, its inner edge at the post's, so only its light spills into the glass */
  const pr = posts.map(e => e.getBoundingClientRect()).sort((p, q) => p.left - q.left), [xl, xr] = pr.length > 1 ? [pr[0].right - R, pr[pr.length - 1].left + R] : [S(L.park[0], 0).x, S(L.park[1], 0).x];
  const y0 = S(0, L.sky).y + R + 8, yTop = Math.min(y0 - 60, innerHeight * .27);
  const yPark = y0 - a * (y0 - yTop), t = new DOMPoint(xl + (xr - xl) * c, yPark + (-R * 2.4 - yPark) * lift).matrixTransform(om.inverse());
  return [t.x - o.x, t.y - o.y]; }
function placeOrbDX() { if (typeof orbG === 'undefined') return; orbG.style.translate = `${(ORB_DX || 0).toFixed(1)}px ${(ORB_DY || 0).toFixed(1)}px`;
  const o = orbPos(hour), { vb, s: k, ox, oy } = slice(), sx = SW ? (ox + (o.x + (ORB_DX || 0) - vb.x) * k) / SW : .5, sy = SH ? (oy + (o.y + (ORB_DY || 0) - vb.y) * k) / SH : .5;
  sky.setOrb && sky.setOrb([Math.min(1.2, Math.max(-.2, sx)), 1 - sy]); }
let orbAnim = 0;
function moveOrb(dur) { cancelAnimationFrame(orbAnim); const fx = ORB_DX || 0, fy = ORB_DY || 0, [tx, ty] = orbTarget(), st = performance.now();
  if (!dur || Math.hypot(tx - fx, ty - fy) < .5) { ORB_DX = tx; ORB_DY = ty; placeOrbDX(); sky.draw(); orbAnim = 0; return; }
  /* it re-aims every frame: the page it's heading for is still sliding into place, and it should land where that ends up */
  let aim = [tx, ty], aimT = st;
  /* measuring where it should land makes the browser lay the page out, so it looks again every eighth of a second, not every frame */
  const step = now => { if (now - aimT > 120) { aim = orbTarget(); aimT = now; } const t = Math.min(1, (now - st) / dur), e = t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2, [ax, ay] = aim; ORB_DX = fx + (ax - fx) * e; ORB_DY = fy + (ay - fy) * e; placeOrbDX(); sky.draw(); if (t < 1) orbAnim = requestAnimationFrame(step); else orbAnim = 0; };
  orbAnim = requestAnimationFrame(step); }
/* as the clock turns, the orb keeps to its hiding place */
function orbFollow() { if (PAGES_READY && PAGE !== 'home' && !orbAnim) { [ORB_DX, ORB_DY] = orbTarget(); placeOrbDX(); } }

LANDS.work.svg && buildGorge(); buildForest(); buildCab(); buildMeadow(); fitLands();

/* ── pages ── */
const PAGES = ['home', 'about', 'work', 'projects', 'milestones', 'contact'], BUILT = { home: 1, about: 1, work: 1, projects: 1, milestones: 1 };
const SCENES = { home: { land: document.getElementById('ridges'), copy: [document.querySelector('.hero-title')], title: 'Akishai, software engineer' },
  about: { land: LANDS.about.svg, copy: [document.getElementById('page-about')], title: 'About · Akishai' },
  work: { land: LANDS.work.svg, copy: [document.getElementById('page-work')], title: 'Work · Akishai' },
  projects: { land: LANDS.projects.svg, copy: [document.getElementById('page-projects')], title: 'Projects · Akishai' },
  milestones: { land: LANDS.milestones.svg, copy: [document.getElementById('page-milestones')], title: 'Milestones · Akishai' } };

PAGE = 'home'; gridFade = 1; let gridAnim = 0;
const descentEl = document.getElementById('descent');
const tabMark = document.querySelector('.tab-mark'), tabLinks = [...document.querySelectorAll('.nav a.tab')];
function markTab(instant) { const a = tabLinks.find(t => t.dataset.go === PAGE);
  tabLinks.forEach(t => t === a ? t.setAttribute('aria-current', 'page') : t.removeAttribute('aria-current'));
  if (!a) { tabMark.classList.remove('on'); return; } const nb = tabMark.offsetParent ? tabMark.offsetParent.getBoundingClientRect() : { left: 0, top: 0 }, ab = a.getBoundingClientRect();
  if (instant) tabMark.style.transition = 'none';
  tabMark.style.width = ab.width + 'px'; tabMark.style.transform = `translate(${(ab.left - nb.left).toFixed(1)}px, ${(ab.bottom - nb.top - 3).toFixed(1)}px)`;
  tabMark.classList.add('on'); if (instant) { tabMark.offsetWidth; tabMark.style.transition = ''; } }
function fadeGrid(to) { cancelAnimationFrame(gridAnim); const from = gridFade, st = performance.now(), dur = reduce ? 1 : 500;
  const step = now => { const t = Math.min(1, (now - st) / dur); gridFade = from + (to - from) * t * t * (3 - 2 * t); drawStars(); if (t < 1) gridAnim = requestAnimationFrame(step); };
  gridAnim = requestAnimationFrame(step); }
const layersOf = svg => [...svg.querySelectorAll(':scope > g.layer, :scope > g.tilt > g.layer')];
const depthOf = l => +(l.dataset.depth || l.dataset.speed || .5);
/* the content of a page that isn't showing is hidden from everyone: not drawn, not focusable, not read */
function showCopy(e, on) { e.inert = !on; if (e.classList.contains('pg')) e.setAttribute('aria-hidden', !on); }
function goPage(page, opts = {}) {
  if (!BUILT[page] || page === PAGE && !opts.force) return;
  const from = PAGE, A = SCENES[from], Bs = SCENES[page], dir = PAGES.indexOf(page) >= PAGES.indexOf(from) ? 1 : -1;
  PAGE = page; root.dataset.page = page; document.title = Bs.title; if (page === 'about') canoeGo(); if (descentEl) descentEl.inert = true; closeCard(); hero.setAttribute('aria-label', page === 'home' ? 'Home' : page[0].toUpperCase() + page.slice(1));
  markTab(opts.instant); fadeGrid(page === 'home' ? 1 : 0); landsLight(); tip.classList.remove('on'); cap.classList.remove('on');
  const narrow = innerWidth <= 1100, pan = !(reduce || opts.instant || narrow), DUR = pan ? 1400 : opts.instant ? 0 : 420, D = 1900, NEAR = .8;
  const ease = 'cubic-bezier(.62,0,.24,1)';
  /* near layers travel far enough to leave the screen and go whole, the way rocks and trees go past a walker; further ones
     move less and cross-fade */
  if (from !== page) {
    for (const l of layersOf(A.land)) { const d = depthOf(l), whole = pan && d >= NEAR;
      l.style.transition = pan ? `translate ${DUR}ms ${ease}, opacity ${DUR * .42}ms ease ${DUR * .08}ms` : `opacity ${DUR}ms ease`;
      l.style.translate = pan ? `${(-dir * D * d).toFixed(1)}px 0` : ''; l.style.opacity = whole ? 1 : 0; }
    clearTimeout(A.land._t); A.land._t = setTimeout(() => { if (PAGE !== from) A.land.style.visibility = 'hidden'; }, DUR + 40);
    for (const e of A.copy) { e.style.transition = `opacity ${pan ? 380 : DUR}ms ease, translate ${pan ? 600 : DUR}ms ${ease}, color .6s var(--ease-out), visibility 0s ${pan ? 600 : DUR}ms`;
      e.style.opacity = 0; e.style.translate = pan ? `${-dir * 56}px 0` : ''; e.style.visibility = 'hidden'; showCopy(e, false); }
  }
  /* the land we're coming to starts off to the side and walks into place */
  const L = Bs.land; clearTimeout(L._t); L.style.visibility = 'visible';
  if (from !== page) for (const l of layersOf(L)) { const d = depthOf(l); l.style.transition = 'none'; l.style.translate = pan ? `${(dir * D * d).toFixed(1)}px 0` : ''; l.style.opacity = pan && d >= NEAR ? 1 : 0; }
  L.getBoundingClientRect();
  for (const l of layersOf(L)) { l.style.transition = pan ? `translate ${DUR}ms ${ease}, opacity ${DUR * .5}ms ease ${DUR * .32}ms` : `opacity ${DUR}ms ease`; l.style.translate = '0px 0'; l.style.opacity = 1; }
  for (const e of Bs.copy) { e.style.transition = 'none'; e.style.translate = pan ? `${dir * 56}px 0` : ''; e.style.opacity = 0; e.style.visibility = 'visible'; showCopy(e, true); e.getBoundingClientRect();
    const dl = pan ? DUR * .4 : 0; e.style.transition = `opacity ${pan ? 560 : DUR}ms ease ${dl}ms, translate ${pan ? 800 : DUR}ms var(--ease-out) ${dl}ms, color .6s var(--ease-out)`;
    e.style.opacity = 1; e.style.translate = '0px 0'; }
  if (page === 'home') { if (narrow) scrollTo(0, 0); } else { scrollTo(0, 0); const pg = Bs.copy[0]; pg.scrollTop = 0; }
  if (narrow || opts.instant) relayout();
  moveOrb(DUR); if (page === 'projects') { ppLayout(); markStop(); settlePrints(pan ? DUR * .62 : 120); } setTimeout(ppFilms, page === 'projects' ? (pan ? DUR * .5 : 0) : 0);
  setTimeout(() => { inkPage(); inkSky(); }, pan ? DUR * .4 : 30); if (page !== 'home') fitLand();
  if (opts.focus) { const h = page === 'home' ? null : SCENES[page].copy[0].querySelector('.pw-title'); if (h) setTimeout(() => h.focus({ preventScroll: true }), pan ? DUR * .5 : 0); }
}
const pageOfHash = () => { const m = location.hash.match(/^#\/(\w+)/); return m && BUILT[m[1]] ? m[1] : 'home'; };
/* Contact: the tab opens a card where you are, with the address and the links; Escape, a click elsewhere or moving on closes it */
const card = document.getElementById('contact-card'), cTab = document.querySelector('.nav a.tab[data-go=contact]');
cTab.setAttribute('aria-haspopup', 'menu'); cTab.setAttribute('aria-expanded', 'false'); cTab.setAttribute('aria-controls', 'contact-card');
const ccItems = () => [...card.querySelectorAll('a.cc-item, .cc-copy')];
let ccT = 0; [...card.children].forEach((e, i) => e.style.setProperty('--i', i));
/* it hangs under its own tab (on a phone, from the right edge), its notch pointing back up at the tab */
function placeCard() { const nav = cTab.closest('.nav'); card.style.left = card.style.right = '';
  if (innerWidth > 900) { const nb = nav.getBoundingClientRect(), tb = cTab.getBoundingClientRect(), w = card.offsetWidth, cx = tb.left + tb.width / 2;
    card.style.left = (Math.max(12, Math.min(innerWidth - 12 - w, cx - w / 2)) - nb.left).toFixed(1) + 'px'; card.style.right = 'auto'; }
  const cb = card.getBoundingClientRect(), tb = cTab.getBoundingClientRect(); card.style.setProperty('--cc-ox', Math.max(20, Math.min(cb.width - 20, tb.left + tb.width / 2 - cb.left)).toFixed(1) + 'px'); }
function openCard(focus) { clearTimeout(ccT); card.classList.remove('is-closing', 'is-open'); card.hidden = false; placeCard(); void card.offsetWidth; card.classList.add('is-open');
  cTab.setAttribute('aria-expanded', 'true'); ccItems().forEach(e => e.tabIndex = -1); if (focus) ccItems()[0].focus({ preventScroll: true }); }
/* a menu: the arrow keys move through it, Home and End jump, Tab leaves it; choosing a link closes it, copying doesn't */
card.addEventListener('keydown', e => { const it = ccItems(), i = it.indexOf(document.activeElement);
  const to = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: it.length - 1 }[e.key];
  if (to !== undefined) { e.preventDefault(); it[(to + it.length) % it.length].focus(); }
  else if (e.key === 'Tab') closeCard(false); });
card.addEventListener('click', e => { const a = e.target.closest('a.cc-item'); if (!a) return; if (a.hasAttribute('data-nolink')) e.preventDefault(); setTimeout(() => closeCard(false), 0); });
function closeCard(back) { if (!card || card.hidden || card.classList.contains('is-closing')) return; cTab.setAttribute('aria-expanded', 'false'); card.classList.remove('is-open');
  const done = () => { card.hidden = true; card.classList.remove('is-closing'); };
  if (reduce) done(); else { card.classList.add('is-closing'); ccT = setTimeout(done, 170); } if (back) cTab.focus({ preventScroll: true }); }
addEventListener('resize', () => { if (!card.hidden) placeCard(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !card.hidden && !card.classList.contains('is-closing')) closeCard(true); });
document.addEventListener('pointerdown', e => { if (!card.hidden && !card.contains(e.target) && !cTab.contains(e.target)) closeCard(false); });
addEventListener('hashchange', () => { if (location.hash === '#/contact') { openCard(true); return; } goPage(pageOfHash(), { focus: true }); });
document.addEventListener('click', e => { const a = e.target.closest('a[data-go]'); if (!a) return;
  if (a.getAttribute('aria-disabled') === 'true') { e.preventDefault(); return; }
  e.preventDefault(); const p = a.dataset.go;
  if (p === 'contact') { card.hidden || card.classList.contains('is-closing') ? openCard(e.detail === 0) : closeCard(); return; }
  /* home again from further down the landing page: back up to the top */
  if (p === 'home' && PAGE === 'home') { if (scrollY > 4) { ff(document.getElementById('lookout')); try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} } return; }
  if (p === PAGE) return; history.pushState(null, '', p === 'home' ? location.pathname + location.search : '#/' + p); goPage(p, { focus: true }); });
addEventListener('popstate', () => { { goPage(pageOfHash()); if (PAGE === 'home' && !location.hash) scrollTo(0, 0); } });
/* the summary's links: the school opens About, an employer opens Work on that employer, a project opens Projects on that
   project, and an honour opens Milestones with that one catching the light */
document.querySelectorAll('.hero-title a.entity[href^="#"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); e.stopImmediatePropagation();
  const name = (a.firstChild && a.firstChild.textContent || '').trim(), hit = [...document.querySelectorAll('#page-work .pw-index .pw-tab')].find(t => t.querySelector('.pw-org').textContent.trim() === name);
  const h = a.getAttribute('href');
  if (h.startsWith('#ms-')) { history.pushState(null, '', '#/milestones'); goPage('milestones', { focus: true }); const k = h.slice(4), x = document.querySelector(`#page-milestones .ms-hl[data-k="${k}"]`);
    if (x) setTimeout(() => { x.classList.add('lit'); setTimeout(() => x.classList.remove('lit'), 2400); }, reduce || innerWidth <= 1100 ? 300 : 1300); return; }
  if (h === '#about') { history.pushState(null, '', '#/about'); goPage('about', { focus: true }); return; }
  if (h.startsWith('#ppd-')) { history.pushState(null, '', '#/projects'); goPage('projects', { focus: true }); const x = document.querySelector(`#page-projects .ppx-index a[data-stop="${h.slice(5)}"]`); if (x) setTimeout(() => x.click(), 60); return; }
  if (hit || h === '#work' || h === '#trail') { history.pushState(null, '', '#/work'); goPage('work', { focus: true }); if (hit) goWork(hit.dataset.stop, true); } }, true));

/* ── the Work page: every place down the right, newest first, scrolling freely; the list down the left stays put, marks the one
   you're reading, and takes you to any of them. The one you're on is lit and its plate swings in with a glint ── */
const pw = document.getElementById('page-work'), pwEntries = [...pw.querySelectorAll('.pw-entry')], pwTabs = [...pw.querySelectorAll('.pw-index .pw-tab')];
let pwCur = pwEntries[0].dataset.id, pwPin = null, pwPinAt = 0;
function markWork(id) { pwCur = id; pwEntries.forEach(x => x.classList.toggle('on', x.dataset.id === id));
  pwTabs.forEach(t => t.dataset.stop === id ? t.setAttribute('aria-current', 'true') : t.removeAttribute('aria-current')); }
function whereWork() { let at = pwEntries[0].dataset.id; const pb = pw.getBoundingClientRect();
  for (const x of pwEntries) if (x.getBoundingClientRect().top - pb.top <= pb.height * .42) at = x.dataset.id;
  if (pwPin && Math.abs(pw.scrollTop - pwPinAt) < 90) at = pwPin;
  if (at !== pwCur) markWork(at); }
let pwRaf = 0; pw.addEventListener('scroll', () => { if (pwRaf) return; pwRaf = requestAnimationFrame(() => { pwRaf = 0; whereWork(); }); }, { passive: true });
for (const ev of ['wheel', 'touchstart']) pw.addEventListener(ev, () => { pwPin = null; }, { passive: true });
function goWork(id, instant) { const x = pwEntries.find(e => e.dataset.id === id); if (!x) return;
  const top = x === pwEntries[0] ? 0 : x.getBoundingClientRect().top - pw.getBoundingClientRect().top + pw.scrollTop - parseFloat(getComputedStyle(x).scrollMarginTop || 0);
  pwPin = id; pwPinAt = Math.max(0, Math.min(pw.scrollHeight - pw.clientHeight, top)); pw.scrollTo({ top, behavior: instant || reduce ? 'auto' : 'smooth' }); markWork(id); }
pwTabs.forEach((t, i) => { t.addEventListener('click', e => { e.preventDefault(); goWork(t.dataset.stop); });
  t.addEventListener('keydown', e => { const k = { ArrowDown: 1, ArrowUp: -1 }[e.key], j = k ? Math.max(0, Math.min(pwTabs.length - 1, i + k)) : e.key === 'Home' ? 0 : e.key === 'End' ? pwTabs.length - 1 : -1;
    if (j < 0) return; e.preventDefault(); pwTabs[j].focus(); goWork(pwTabs[j].dataset.stop); }); });
/* "What I did" opens like a drawer. Its height eases open while the lines fade up a few pixels, and when the list needs room the
   page glides up with it, on the same curve and in the same time, so nothing jumps. Closing runs the same way back, a little
   quicker. A second click partway through turns it around from wherever it is */
const DRAW = 480, DRAW_E = 'cubic-bezier(.33,1,.68,1)', drawE = t => 1 - (1 - t) ** 3;   // the CSS curve and its JS twin
function glideScroll(el, by, ms) { if (el._glide) cancelAnimationFrame(el._glide); const s0 = el.scrollTop, t0 = performance.now();
  const step = now => { const t = Math.min(1, (now - t0) / ms); el.scrollTop = s0 + by * drawE(t); el._glide = t < 1 ? requestAnimationFrame(step) : 0; }; el._glide = requestAnimationFrame(step); }
/* the same drawer serves Work ("What I did") and Projects ("What I built"). tick runs each frame while one moves, so anything
   drawn to the layout can follow it (the Projects lines follow their prints) */
function wireDrawers(pw, tick) { pw.querySelectorAll('.pw-open').forEach(b => b.addEventListener('click', () => {
  const m = document.getElementById(b.getAttribute('aria-controls')), ul = m.firstElementChild, open = b.getAttribute('aria-expanded') !== 'true';
  const follow = () => { if (!tick) return; const run = () => { tick(); if (m._a) requestAnimationFrame(run); }; requestAnimationFrame(run); };
  const from = m.hidden ? 0 : m.getBoundingClientRect().height;   // where it is now, mid-animation or not
  if (m._a) { m._a.cancel(); m._a = null; } ul.getAnimations().forEach(x => x.cancel());
  b.setAttribute('aria-expanded', open);
  if (reduce) { m.hidden = !open; fitLand(); if (open) { const r = m.getBoundingClientRect(), lim = innerHeight - parseFloat(getComputedStyle(pw).getPropertyValue('--fade-b')) - 20; if (r.bottom > lim) pw.scrollBy({ top: Math.min(r.bottom - lim, r.top - 120) }); } return; }
  m.hidden = false; m.style.overflow = 'hidden'; m.style.height = 'auto'; const full = m.scrollHeight; m.style.height = '';
  if (open) {
    const ms = DRAW * Math.max(.45, 1 - from / Math.max(1, full));
    m._a = m.animate([{ height: from + 'px' }, { height: full + 'px' }], { duration: ms, easing: DRAW_E });
    ul.animate([{ opacity: from ? .6 : 0, transform: 'translateY(-6px)' }, { opacity: 1, transform: 'none' }], { duration: ms * .9, delay: from ? 0 : ms * .12, easing: DRAW_E, fill: 'backwards' });
    /* room for the list: where its foot will land once open, against the line where the hills begin */
    const r = m.getBoundingClientRect(), lim = innerHeight - parseFloat(getComputedStyle(pw).getPropertyValue('--fade-b')) - 20, foot = r.top + full;
    if (foot > lim) glideScroll(pw, Math.min(foot - lim, r.top - 120), ms);
    m._a.onfinish = () => { m._a = null; m.style.overflow = ''; fitLand(); }; follow();
  } else {
    const ms = DRAW * .8 * Math.max(.45, from / Math.max(1, full));
    ul.animate([{ opacity: 1 }, { opacity: 0 }], { duration: ms * .6, easing: 'ease-out', fill: 'forwards' });
    m._a = m.animate([{ height: from + 'px' }, { height: '0px' }], { duration: ms, easing: DRAW_E, fill: 'forwards' });
    m._a.onfinish = () => { m._a.cancel(); m._a = null; m.hidden = true; m.style.overflow = ''; ul.getAnimations().forEach(x => x.cancel()); fitLand(); }; follow();
  } })); }
wireDrawers(pw);
/* ── the Projects page: all seven listed down the left, staying put, while the right side scrolls freely down through them.
   Each big project hangs on its own line; the smaller ones are notes, two to a line ── */
const pp = document.getElementById('page-projects'), ppAll = [...pp.querySelectorAll('.pp-print, .pnote')];
const ppStops = [...pp.querySelectorAll('.ppd-sec')];
let ppCur = 'squawk', XA = 0, XB = 0;
const ppWide = () => innerWidth > 900;

/* the lines: each tied to the right-hand tree and running in from behind the list; every print or note hangs where its line
   crosses it */
function ppLayout() { const Lf = LANDS.projects, wide = ppWide(); pp.classList.toggle('strung', wide);
  const ix = pp.querySelector('.ppx-index');
  if (!wide) { for (const k of ['--pp-w', '--pp-l']) pp.style.removeProperty(k); ppAll.forEach(p => p.style.removeProperty('--drop')); ix.style.paddingLeft = ''; return; }
  const gm = Lf.svg.getScreenCTM(), pb = pp.getBoundingClientRect(); if (!gm) return;
  /* the list starts past the trees on the left, wherever the window puts them: their trunks and branch stubs end near x 138
     in the forest's own units. Narrow-tall windows push the trees inward, and the list was sitting on their branches */
  { const tm = (Lf.tilt && Lf.tilt.getScreenCTM()) || gm; ix.style.paddingLeft = '0px'; const clear = new DOMPoint(138, 300).matrixTransform(tm).x + 16;
    ix.style.paddingLeft = Math.max(0, clear - ix.getBoundingClientRect().left).toFixed(0) + 'px'; }
  const sx = x => new DOMPoint(x, 300).matrixTransform(gm).x - pb.left; XA = Math.max(-20, sx(Lf.ropeAt[0])); XB = Math.min(pb.width + 20, sx(Lf.ropeAt[1]));
  const room = XB - XA - 44, w = Math.min(1400, room), l = Math.max(0, XA + 20 + (room - w) / 2);
  pp.style.setProperty('--pp-w', w + 'px'); pp.style.setProperty('--pp-l', l.toFixed(0) + 'px');
  stringLines(); }
function hangOne(svg, xa, xb, y0, items, knots) { const sb = svg.getBoundingClientRect(), sag = Math.min(26, (xb - xa) * .024), yAt = x => { const t = (x - (xa + xb) / 2) / ((xb - xa) / 2); return y0 + sag * (1 - t * t); };
  svg.querySelector('path').setAttribute('d', `M${xa.toFixed(1)} ${y0.toFixed(1)}Q${((xa + xb) / 2).toFixed(1)} ${(y0 + 2 * sag).toFixed(1)} ${xb.toFixed(1)} ${y0.toFixed(1)}`);
  svg.querySelector('.knots').setAttribute('d', knots.map(x => { const s = x === xb ? 1 : -1; return `M${(x + s * 2).toFixed(1)} ${(y0 - 5).toFixed(1)}l${s * 14} 4M${(x + s * 2).toFixed(1)} ${(y0 + 1).toFixed(1)}l${s * 14} 4`; }).join(''));
  for (const p of items) { const r = p.getBoundingClientRect(); p.style.setProperty('--drop', (yAt(r.left + r.width / 2 - sb.left) - y0).toFixed(1) + 'px'); } }
function stringLines() { if (!ppWide() || PAGE !== 'projects') return; const pb = pp.getBoundingClientRect();
  for (const hang of pp.querySelectorAll('[data-hang]')) { const svg = hang.closest('.ppd-row, .ppd-sec').querySelector(':scope > .pp-line'), sb = svg.getBoundingClientRect(), hb = hang.getBoundingClientRect();
    hangOne(svg, hb.left - sb.left - 70, XB - (sb.left - pb.left), hb.top - sb.top + 4, hang.querySelectorAll('.pp-print, .pnote'), [XB - (sb.left - pb.left)]); } }
function hangPrints() { if (PAGE === 'projects') ppLayout(); }
wireDrawers(pp, hangPrints);

/* where you are: the list marks the project you're on, and that project's film is the one that runs */
function markStop() { pp.querySelectorAll('.ppx-index a').forEach(a => { const on = a.dataset.stop === ppCur; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); }); }
function ppFilms() { const cur = PAGE === 'projects' ? pp.querySelector(`section[data-stop="${ppCur}"] .pp-print`) : null;
  for (const p of pp.querySelectorAll('.pp-print')) { const v = p.querySelector('video'); if (!v) continue;
    if (p === cur && !reduce && !story.open) { if (v.preload !== 'auto') v.preload = 'auto'; v.play().catch(() => {}); } else v.pause(); } }
for (const v of pp.querySelectorAll('.pp-print video')) { const t0 = +v.dataset.start || 0;
  v.addEventListener('loadedmetadata', () => { if (t0 && v.currentTime < t0) v.currentTime = t0; });
  v.addEventListener('ended', () => { v.currentTime = t0; v.play().catch(() => {}); }); }
/* one picked from the list stays marked once you're there (even where two notes hang side by side) until you scroll on */
let ppPin = null, ppPinAt = 0;
for (const ev of ['wheel', 'touchstart']) pp.addEventListener(ev, () => { ppPin = null; }, { passive: true });
addEventListener('keydown', e => { if (PAGE === 'projects' && !e.target.closest('.ppx-index')) ppPin = null; });
function whereAmI() { let at = 'squawk'; const pb = pp.getBoundingClientRect();
  for (const s of ppStops) if (s.getBoundingClientRect().top - pb.top <= pb.height * .44) at = s.dataset.stop;
  if (ppPin && Math.abs(pp.scrollTop - ppPinAt) < 90) at = ppPin;
  if (at !== ppCur) { ppCur = at; markStop(); ppFilms(); } }
let ppRaf = 0; pp.addEventListener('scroll', () => { if (ppRaf) return; ppRaf = requestAnimationFrame(() => { ppRaf = 0; whereAmI(); }); }, { passive: true });
/* the list: takes you to any of them; a smaller one's note gives a little swing when you arrive */
function goStop(id) { const el = pp.querySelector(`:is(section, .pnote)[data-stop="${id}"]`); if (!el) return;
  const top = el.getBoundingClientRect().top - pp.getBoundingClientRect().top + pp.scrollTop - parseFloat(getComputedStyle(el).scrollMarginTop || 0);
  ppPin = id; ppPinAt = Math.max(0, Math.min(pp.scrollHeight - pp.clientHeight, top)); pp.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' }); whereAmI();
  if (el.classList.contains('pnote')) { el.classList.add('lit'); setTimeout(() => { el.classList.remove('lit'); if (!reduce) { el.classList.remove('swing'); el.offsetWidth; el.classList.add('swing'); } }, 700); setTimeout(() => el.classList.remove('lit'), 2200); } }
pp.querySelectorAll('.ppx-index a').forEach(a => a.addEventListener('click', e => { e.preventDefault(); goStop(a.dataset.stop); }));
/* the prints and notes answer the pointer with a little swing on their pegs; a print opens its full story */
for (const p of ppAll) {
  p.addEventListener('pointerenter', e => { if (e.pointerType !== 'mouse' || reduce) return; p.classList.remove('swing'); p.offsetWidth; p.classList.add('swing'); });
  p.addEventListener('animationend', () => p.classList.remove('swing'));
  if (p.classList.contains('pp-print')) p.addEventListener('click', () => { pp.querySelectorAll('video').forEach(v => v.pause()); openStory(p.dataset.id, p); }); }
pp.querySelectorAll('.pp-more').forEach(b => b.addEventListener('click', () => { pp.querySelectorAll('video').forEach(v => v.pause()); openStory(b.dataset.story, b); }));
pp.querySelectorAll('.pp-link.todo').forEach(a => a.addEventListener('click', e => e.preventDefault()));
story.addEventListener('close', () => { if (PAGE === 'projects') ppFilms(); });
/* arriving, the prints are still settling from the walk */
function settlePrints(delay) { if (reduce || !ppWide()) return; const ps = ppAll.filter(p => { const r = p.getBoundingClientRect(); return r.top < innerHeight && r.left < innerWidth && r.width; });
  ps.forEach((p, i) => { p.classList.remove('swing', 'settle'); p.offsetWidth; p.style.animationDelay = (delay + i * 90) + 'ms'; p.classList.add('settle'); });
  setTimeout(() => ps.forEach(p => { p.classList.remove('settle'); p.style.animationDelay = ''; }), delay + 2400); }

/* the land makes room for the words: when a page's text runs down toward its far ridge, the whole view sinks a little, as
   if you'd tipped your head back to the sky. Past a point the page scrolls instead, and fades out where the land begins */
let LAND_DY = 0;
/* where the lookout goes: the middle of the open sky between the notes and the kiosk's near post, measured from the layout itself
   (offsets, so a page part-way through a walk doesn't throw it off). Phones stack the page, so it keeps the middle there */
function aboutTX() { const m = LANDS.about.svg && LANDS.about.svg.getScreenCTM(); if (innerWidth <= 900 || !m) return 760;
  const n = document.querySelector('#page-about .ab-notes'), k = document.querySelector('#page-about .kiosk'); if (!n || !k || !k.offsetWidth) return LANDS.about.TX || 760;
  const offX = e => { let x = 0; for (; e; e = e.offsetParent) x += e.offsetLeft; return x; }, mid = (offX(n) + n.offsetWidth + offX(k) - 14) / 2;
  return Math.max(520, Math.min(1040, new DOMPoint(mid, 0).matrixTransform(m.inverse()).x)); }
function fitLand() { const S = SCENES[PAGE], wide = innerWidth > 900; if (!LANDS[PAGE] || !LANDS[PAGE].tilt) { root.style.setProperty('--land-dy', '0px'); return; } if (PAGE === 'projects') hangPrints(); const pg = S.copy[0];
  /* how far the land must go down for the words to sit in open sky, never more than a third of the screen */
  const needOf = L => { const gm = L.svg.getScreenCTM(), sky0 = new DOMPoint(0, L.sky).matrixTransform(gm).y, fit = wide ? [...pg.querySelectorAll('[data-fit]')] : [pg.querySelector('.pw-head') || pg.querySelector('.pw-title')];
    return Math.max(...fit.map(e => e.getBoundingClientRect().bottom)) + pg.scrollTop + 30 - sky0; }, capped = n => wide ? Math.max(0, Math.min(innerHeight * .34, n)) : 0;
  if (PAGE === 'about' && LANDS.about.svg.getScreenCTM()) { sizeSign(pg, capped(needOf(LANDS.about))); const tx = aboutTX(); if (Math.abs(tx - (LANDS.about.TX || 760)) > 16) { buildMeadow(tx); meadowLight(); } }
  const L = LANDS[PAGE], gm = L.svg.getScreenCTM(); if (!gm) return; const sky0 = new DOMPoint(0, L.sky).matrixTransform(gm).y, need = needOf(L);
  LAND_DY = capped(need); if (PAGE === 'about') LAND_DY = seatSign(pg, LAND_DY);
  if (PAGE === 'milestones') { const sill = pg.querySelector('.cab-sill').getBoundingClientRect().top + pg.scrollTop, rail = new DOMPoint(0, L.rail).matrixTransform(gm).y;
    LAND_DY = Math.max(sill - 28 - rail, wide ? need - 6 : -1e4); }
  if (PAGE === 'about') L.tilt.style.transition = '';
  L.tilt.style.transform = (LAND_DY || PAGE === 'milestones') ? `translateY(${((LAND_DY - (PAGE === 'milestones' ? pg.scrollTop : landLift())) / (gm.d || 1)).toFixed(1)}px)` : '';
  for (const k in LANDS) if (k !== PAGE && LANDS[k].tilt) LANDS[k].tilt.style.transform = '';
  root.style.setProperty('--land-dy', LAND_DY.toFixed(1) + 'px'); if (PAGE === 'about') { plantPosts(); signScroll(pg); }
  pg.style.setProperty('--fade-b', Math.max(60, innerHeight - (sky0 + LAND_DY) + (wide ? 10 : -40)).toFixed(0) + 'px');
}

/* the words move under different sky as a page scrolls: their ink is judged again once the scrolling pauses */
for (const id of ['page-work', 'page-projects', 'page-about']) { let t = 0; document.getElementById(id).addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(inkPage, 160); }, { passive: true }); }

/* the board's posts stay planted while the About page scrolls (on short screens) */
document.getElementById('page-about').addEventListener('scroll', () => requestAnimationFrame(plantPosts), { passive: true });

/* ── past the end of a page, the next one (a trial). Scroll on after reaching the bottom, as a separate, deliberate pull: the
   momentum that carried you to the bottom doesn't count, only a new push does. A small tag at the foot names the next page
   and fills as you push; fill it and the page changes, stop and it empties. Home leads to About; Milestones ends the trail.
   Wheel and trackpad only, on wide screens ── */
{ const ORDER = ['home', 'about', 'work', 'projects', 'milestones'], NAME = { about: 'About', work: 'Work', projects: 'Projects', milestones: 'Milestones' };
  const NEED = 260, QUIET = 220, LETGO = 480;
  const tag = document.createElement('div'); tag.className = 'next-tag'; tag.setAttribute('aria-hidden', 'true'); tag.innerHTML = '<span></span><i></i>'; document.body.appendChild(tag);
  let pull = 0, armed = false, last = 0, busy = 0, relax = 0;
  const scroller = () => PAGE === 'home' ? document.scrollingElement : SCENES[PAGE] && SCENES[PAGE].copy[0];
  const atEnd = sc => !sc || sc.scrollHeight - sc.clientHeight - sc.scrollTop < 3;
  const show = p => { tag.style.setProperty('--p', Math.min(1, p).toFixed(3)); tag.classList.toggle('on', p > .03); };
  const reset = () => { pull = 0; armed = false; show(0); };
  addEventListener('hashchange', () => { busy = performance.now() + 1600; clearTimeout(relax); reset(); });
  addEventListener('wheel', e => { const now = performance.now(), gap = now - last; last = now;
    const next = ORDER[ORDER.indexOf(PAGE) + 1], cc = document.getElementById('contact-card');
    if (!next || now < busy || e.ctrlKey || innerWidth <= 900 || document.querySelector('dialog[open]') || (cc && !cc.hidden)) { if (pull) reset(); return; }
    if (e.deltaY <= 0 || !atEnd(scroller())) { if (pull || armed) reset(); return; }
    /* a fresh push, after a pause: the tail of the scroll that reached the bottom is a stream with no pause in it */
    if (!armed) { if (gap < QUIET) return; armed = true; }
    pull += Math.min(60, e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * innerHeight : e.deltaY);
    /* the bar fills in the colour of the trail it leads to */
    tag.firstChild.textContent = `Keep scrolling for ${NAME[next]}`; tag.style.setProperty('--fill', { projects: '#4cc8e6', milestones: '#ffcb52' }[next] || '#ff6b3d'); show(pull / NEED);
    clearTimeout(relax); relax = setTimeout(reset, LETGO);
    if (pull >= NEED) { clearTimeout(relax); busy = now + 1600; setTimeout(() => { location.hash = '#/' + next; }, 140); setTimeout(reset, 520); } }, { passive: true }); }

/* ── the sign stands on the bank. At every window size the same short length of post shows between the board and the
   ground: the sign is sized to the room between the first line of the words and the bank, then set down onto the bank.
   Where a short window has no room for it (or for the words), the land is let down and comes back up as the page
   scrolls, so the sign's feet stay planted the whole way ── */
const signPost = () => Math.max(28, Math.min(56, innerHeight * .05));
/* the bank under the middle of the board, on screen, with the land at rest */
function groundUnderSign(k) { const La = LANDS.about, gm = La.svg.getScreenCTM(), r = k.querySelector('.k-board').getBoundingClientRect(), lx = new DOMPoint((r.left + r.right) / 2, 0).matrixTransform(gm.inverse()).x;
  return new DOMPoint(lx, La.ground(lx)).matrixTransform(gm).y; }
/* how far the land can go down and still show a strip of bank below the sign's feet. The words like open sky behind them,
   but not at the cost of the sign standing off the bottom of the screen */
const bankRoom = k => innerHeight - Math.max(24, innerHeight * .03) - groundUnderSign(k);
/* how far the land is up from where it was let down: on About it rises with the scroll, until it's back at rest */
const landLift = () => PAGE === 'about' && innerWidth > 900 ? Math.min(SCENES.about.copy[0].scrollTop, LAND_DY) : 0;
/* narrower, never taller: the board keeps its proportions, so a narrower sign is a shorter one */
function sizeSign(pg, dy) { const grid = pg.querySelector('.ab-grid'), k = pg.querySelector('.kiosk'), st = pg.scrollTop;
  grid.style.removeProperty('--k-w'); k.style.translate = ''; if (innerWidth <= 900) return; dy = Math.max(0, Math.min(dy, bankRoom(k)));
  for (let i = 0; i < 3; i++) { const kb = k.getBoundingClientRect(), bb = k.querySelector('.k-board').getBoundingClientRect(), h = bb.bottom - kb.top, w = kb.width;
    const room = groundUnderSign(k) + dy - signPost() - (grid.getBoundingClientRect().top + st); if (h <= room + 1) break;
    const W = Math.max(innerWidth <= 1100 ? 300 : 360, Math.floor(w * room / h)); if (W >= w - 1) break; grid.style.setProperty('--k-w', W + 'px'); } }
/* set it down on the bank; returns how far the land has to be let down for that */
function seatSign(pg, dy) { const grid = pg.querySelector('.ab-grid'), k = pg.querySelector('.kiosk'), words = pg.querySelector('.ab-words'), st = pg.scrollTop, P = signPost();
  k.style.translate = ''; if (innerWidth <= 900) return dy;
  const g0 = groundUnderSign(k), top = grid.getBoundingClientRect().top + st, kb = k.getBoundingClientRect(), bb = k.querySelector('.k-board').getBoundingClientRect();
  /* only when the sign at its smallest, or the words themselves, can't fit does the land go further and the page scroll */
  dy = Math.max(Math.max(0, Math.min(dy, bankRoom(k))), top + (bb.bottom - kb.top) + P - g0, words.getBoundingClientRect().bottom + st + 40 - innerHeight);
  k.style.translate = `0 ${(g0 + dy - P - (bb.bottom + st)).toFixed(1)}px`; return dy; }
/* the page scrolls exactly as far as the land was let down, so at the foot of the scroll the land is back at rest */
function signScroll(pg) { const pw = pg.querySelector('.pw'); if (innerWidth <= 900) { pw.style.paddingBottom = ''; return; }
  const k = pg.querySelector('.kiosk'), words = pg.querySelector('.ab-words'), st = pg.scrollTop, ch = pg.clientHeight;
  /* it scrolls only as far as it must to show the end of the words and the bank under the sign, and never further than the
     land was let down, since past that the land couldn't follow */
  const S = Math.min(LAND_DY, Math.max(0, words.getBoundingClientRect().bottom + st + 40 - ch, groundUnderSign(k) + LAND_DY + Math.max(24, innerHeight * .03) - ch));
  /* a scroll of a few pixels is noise: nothing to see, and the page would wobble under a trackpad */
  pw.style.paddingBottom = '0px'; const end = pw.getBoundingClientRect().bottom + st; pw.style.paddingBottom = Math.max(0, ch + (S < 6 ? 0 : S) - end).toFixed(0) + 'px'; }
{ const pa = document.getElementById('page-about'); let raf = 0;
  pa.addEventListener('scroll', () => { if (raf) return; raf = requestAnimationFrame(() => { raf = 0; const L = LANDS.about, gm = L.svg.getScreenCTM(); if (PAGE !== 'about' || !gm || innerWidth <= 900) return;
    /* the land follows the scroll straight away; its eased glide is for page changes */
    L.tilt.style.transition = 'none'; L.tilt.style.transform = LAND_DY ? `translateY(${((LAND_DY - landLift()) / (gm.d || 1)).toFixed(1)}px)` : ''; orbFollow(); }); }, { passive: true }); }

/* looking down from the window to the desk, the view outside goes up with the window */
{ const pm = document.getElementById('page-milestones'); let raf = 0;
  pm.addEventListener('scroll', () => { if (raf) return; raf = requestAnimationFrame(() => { raf = 0; const L = LANDS.milestones, gm = L.svg.getScreenCTM(); if (PAGE !== 'milestones' || !gm) return;
    L.tilt.style.transform = `translateY(${((LAND_DY - pm.scrollTop) / (gm.d || 1)).toFixed(1)}px)`; orbFollow(); }); }, { passive: true }); }

/* the text takes light or dark ink, whichever reads best over the patch of sky behind it. Elements that read as one share a
   colour: they carry the same data-zone, and the zone is judged over all of them together */
function inkPage() { if (!PAGES_READY || PAGE === 'home' || !SW) return; const sb = sc.getBoundingClientRect(), pg = SCENES[PAGE].copy[0], zones = {};
  for (const e of pg.querySelectorAll('[data-zone]')) (zones[e.dataset.zone] = zones[e.dataset.zone] || []).push(e);
  for (const z in zones) { let li = 99, da = 99;
    /* on a phone the page scrolls, so every line passes over the whole band of sky above the land: judge against all of it */
    const band = innerWidth <= 900 ? (() => { const w = ([...pg.querySelectorAll('.pw')].find(e => e.getBoundingClientRect().width) || pg.querySelector('.pw')).getBoundingClientRect(); return [{ left: w.left, width: w.width, top: sb.top + 110, bottom: sb.top + sb.height * .74 }]; })() : null;
    for (const e of band || zones[z]) { if (!band && e.checkVisibility && !e.checkVisibility({ visibilityProperty: true })) continue; const b = band ? e : e.getBoundingClientRect(), bot = Math.min(b.bottom, sb.top + sb.height * .74), top = Math.max(b.top, sb.top + 70); if (!b.width || bot <= top) continue;
      for (let fy = 0; fy <= 1; fy += .5) for (let fx = 0; fx <= 1; fx += .25) { const x = b.left + b.width * fx, y = top + (bot - top) * fy, bg = skyAt((x - sb.left) / sb.width, 1 - (y - sb.top) / sb.height);
        li = Math.min(li, contrastH(INK, bg)); da = Math.min(da, contrastH(DARK_INK, bg)); } }
    if (li === 99) continue; const k = li * 1.25 >= da ? 'light' : 'dark', c = k === 'light' ? li : da, boost = Math.max(0, Math.min(1, (6.5 - c) / 3)).toFixed(2);
    for (const e of zones[z]) { if (e.dataset.ink !== k) e.dataset.ink = k; e.style.setProperty('--ink-boost', boost); }
    if (z === 'body') { pg.style.setProperty('--haze-rgb', k === 'light' ? '20 6 32' : '255 244 236'); pg.style.setProperty('--haze-a', (boost * (k === 'light' ? .4 : .36)).toFixed(3)); }
 } }

/* first paint: whichever page the address names */
{ const p0 = pageOfHash(); for (const k in SCENES) { const S = SCENES[k], on = k === p0; S.land.style.visibility = on ? 'visible' : 'hidden';
    for (const e of S.copy) { const pg = e.classList.contains('pg'); e.style.opacity = on ? (pg ? 1 : '') : 0; e.style.visibility = on ? (pg ? 'visible' : '') : 'hidden'; showCopy(e, on); } }
  PAGE = p0; root.dataset.page = p0; document.title = SCENES[p0].title; if (p0 === 'about') setTimeout(canoeGo, 300); if (descentEl) descentEl.inert = true;
  if (location.hash === '#/contact') setTimeout(() => openCard(false), 400); hero.setAttribute('aria-label', p0[0].toUpperCase() + p0.slice(1)); gridFade = p0 === 'home' ? 1 : 0; PAGES_READY = true;
  landsLight(); drawStars(); requestAnimationFrame(() => { markTab(true); moveOrb(0); fitLand(); if (PAGE === 'projects') { ppLayout(); markStop(); } inkPage(); ppFilms(); }); }
addEventListener('resize', () => { markTab(true); fitLand(); inkPage(); });

/* the intro waits for the web fonts (at most 0.9 s), so the hill and the scene are laid out for the real type before anything rises in */
const fontsIn = document.fonts ? Promise.race([Promise.all(['400 20px Newsreader', '400 80px "League Gothic"', '500 14px Jost'].map(f => document.fonts.load(f).catch(() => {}))), new Promise(r => setTimeout(r, 900))]) : Promise.resolve();
fontsIn.then(() => { relayout(); inkSky(); requestAnimationFrame(() => requestAnimationFrame(() => { body.classList.remove('loading');
  if (reduce) { body.classList.add('lamp-on', 'settled'); hero.classList.add('band-ready'); return; }
  setTimeout(() => body.classList.add('lamp-on'), 1500); setTimeout(() => { body.classList.add('settled'); onScroll(); }, 1600);
  setTimeout(() => { const st = performance.now(), step = now => { reveal = Math.min(1, (now - st) / 1500); drawStars(); if (reveal < 1) requestAnimationFrame(step); else hero.classList.add('band-ready'); }; requestAnimationFrame(step); }, 1100); })); });
}

/* ===== <script> block 3 of 4 (in document order) ===== */
/* ── the scene's endless animations rest while they're out of view: a glint on the lake keeps nothing busy from Milestones ── */
{ const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('zz', !e.isIntersecting)), { rootMargin: '120px' }), seen = new WeakSet();
  const scan = () => { for (const a of document.getAnimations()) { const t = a.effect && a.effect.target;
      if (!(t instanceof SVGElement) || seen.has(t) || !(a.effect.getTiming().iterations === Infinity)) continue; seen.add(t); io.observe(t); } };
  addEventListener('load', () => setTimeout(scan, 1500)); addEventListener('hashchange', () => setTimeout(scan, 1800)); setInterval(scan, 15000); }

/* ===== <script> block 4 of 4 (in document order) ===== */
/* once the landing is up and idle, fetch the photos the other pages will show */
addEventListener('load', () => { const go = () => document.querySelectorAll('img[loading=lazy]').forEach(i => { i.loading = 'eager'; });
  ('requestIdleCallback' in window) ? requestIdleCallback(() => setTimeout(go, 1200), { timeout: 4000 }) : setTimeout(go, 2500); });

