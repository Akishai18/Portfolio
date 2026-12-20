/* ── project marks: each project's mark is a small object from its own world, and one small story that plays on a loop.
   They run only on Projects, at 30fps, and rest during a slide ── */
import { el } from '../scene/util';
import { S, reduce, settled } from '../state';

export function initMarks() {
  const box = [...document.querySelectorAll<HTMLElement>('.pmark')]; if (!box.length) return;
  let PMID = 0; const DEG = Math.PI / 180, f = (v: number) => v.toFixed(2), PLANE = 'M20.56 3.91c.59.59.59 1.54 0 2.12l-3.89 3.89 2.12 9.19-1.41 1.42-3.88-7.43L9.6 17l.36 2.47-1.07 1.06-1.76-3.18-3.19-1.77L5 14.5l2.5.37L11.37 11 3.94 7.09l1.42-1.41 9.19 2.12 3.89-3.89c.56-.58 1.56-.58 2.12 0';
  const gauss = () => { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  const A = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.sin(a * DEG), cy - r * Math.cos(a * DEG)];
  const arcAt = (cx: number, cy: number, r: number, dir: number, sp = 30) => { const [x0, y0] = A(cx, cy, r, dir - sp), [x1, y1] = A(cx, cy, r, dir + sp); return `M${f(x0)} ${f(y0)}A${r} ${r} 0 0 1 ${f(x1)} ${f(y1)}`; };
  const bump = (u: number, a: number, b: number) => u < a || u > b ? 0 : Math.sin((u - a) / (b - a) * Math.PI);
  type Draw = (t: number, snap?: boolean) => void;
  const MAKE: Record<string, [number, (svg: SVGSVGElement) => Draw]> = {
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
      return t => { const c = Math.cos(t / 2600 * 2 * Math.PI); ant.setAttribute('transform', `translate(45 16) scale(${f(Math.abs(c) < .05 ? .05 * Math.sign(c || 1) : c)} 1)`); ant.setAttribute('opacity', c > 0 ? '1' : '.6');
        bcn.setAttribute('opacity', t % 1600 < 240 ? '1' : '.25');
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
      let pts: number[] = [], reg: number[] = [], v = 0, k = 0, age = 0, last = 0, lo = -8, hi = 8;
      const step = () => { const R = K[k]; v += R.d + R.v * gauss() - .06 * v; pts.push(v); reg.push(k); if (pts.length > N + 1) { pts.shift(); reg.shift(); } if (++age >= LEN) { age = 0; k = (k + 1) % 3; } };
      for (let i = 0; i < N + 1; i++) step();
      return (t, snap) => { if (t - last > 2500) last = t - 2500; while (t - last > STEP) { step(); last += STEP; } const fr = (t - last) / STEP;
        const mn = Math.min(...pts), mx = Math.max(...pts); lo = snap ? Math.min(mn, -6) : lo + (Math.min(mn, -6) - lo) * .08; hi = snap ? Math.max(mx, 6) : hi + (Math.max(mx, 6) - hi) * .08;
        const Y = (q: number) => 62 - (q - lo) / (hi - lo) * 38; let d = '', bd = '', rs = 0;
        pts.forEach((q, i) => { const x = X0 + (i - fr) * dx; d += (i ? 'L' : 'M') + f(x) + ' ' + f(Y(q));
          if (i === pts.length - 1 || reg[i + 1] !== reg[rs]) { if (reg[rs]) { const xa = X0 + (rs - fr) * dx; bd += `<rect x="${f(xa)}" y="12" width="${f(x - xa + (i === pts.length - 1 ? 0 : dx))}" height="58" class="${reg[rs] === 2 ? 'pm-band2' : 'pm-band1'}"/>`; } rs = i + 1; } });
        wave.setAttribute('d', d); bands.innerHTML = bd;
        const nx = X0 + (pts.length - 1 - fr) * dx, ny = Y(pts[pts.length - 1]), sp = K[k].v * 6 + 4;
        now.setAttribute('cx', f(nx)); now.setAttribute('cy', f(ny));
        cone.setAttribute('d', `M${f(nx)} ${f(ny)}L118 ${f(ny - sp - 5)}L118 ${f(ny + sp + 5)}Z`); fc.setAttribute('d', `M${f(nx)} ${f(ny)}L118 ${f(ny - K[k].d * 16)}`);
        led.setAttribute('opacity', t % 2400 < 1200 ? '1' : '.45'); }; }],
    /* Apollo: the chart itself. Candles print one at a time, the newest still trading; every few candles the stretch turns to test,
       in the trail's colour on a shaded band, and the line under the chart fills as each train-and-test round runs */
    apollo: [136, svg => {
      const aid = ++PMID, defs = el('defs', {}, svg), lg = el('linearGradient', { id: 'pm-afade' + aid, x1: 0, x2: 1, y1: 0, y2: 0 }, defs);
      [[0, 0], [.16, 1], [1, 1]].forEach(([o, a2]) => el('stop', { offset: o, 'stop-color': '#fff', 'stop-opacity': a2 }, lg));
      const mk = el('mask', { id: 'pm-amask' + aid, maskUnits: 'userSpaceOnUse', x: 0, y: -4, width: 136, height: 112 }, defs); el('rect', { x: 0, y: -4, width: 136, height: 112, fill: `url(#pm-afade${aid})` }, mk);
      const g = el('g', { mask: `url(#pm-amask${aid})` }, svg), tb = el('g', {}, g), cg = el('g', {}, g);
      el('path', { d: 'M4 92H132', class: 'pm-ink' }, svg);
      el('path', { d: 'M4 100H132', class: 'pm-thin', style: 'opacity:.25' }, svg); const prog = el('path', { class: 'pm-acc', 'stroke-width': 2.6 }, svg);
      const M = 8, SP = 15.5, CW = 8.6, X1 = 120, ROUND = 9, TEST = 3, STEP = 700; let cs: any[] = [], p = 0, n = 0, last = 0, lo = -5, hi = 5, base = 0;
      const open = () => { base += .45; const o = p, tg = o + .45 - .22 * (o - base) + gauss() * 1.4; cs.push({ o, c: o, h: o, l: o, tg, wh: .3 + Math.random() * .9, wl: .3 + Math.random() * .9, n: n++ }); if (cs.length > M + 2) cs.shift(); };
      const settle = (c: any) => { c.c = c.tg; c.h = Math.max(c.o, c.c) + c.wh; c.l = Math.min(c.o, c.c) - c.wl; p = c.c; };
      for (let i = 0; i < M + 1; i++) { open(); settle(cs[cs.length - 1]); } open();
      return (t, snap) => { if (t - last > 3000) last = t - STEP; while (t - last > STEP) { settle(cs[cs.length - 1]); open(); last += STEP; }
        const c = cs[cs.length - 1], fr = (t - last) / STEP, e = fr * fr * (3 - 2 * fr);
        c.c = c.o + (c.tg - c.o) * e + Math.sin(t / 110 + c.n) * .35 * (1 - fr); c.h = Math.max(c.h, Math.max(c.o, c.c) + c.wh * e); c.l = Math.min(c.l, Math.min(c.o, c.c) - c.wl * e);
        const mn = Math.min(...cs.map(q => q.l)), mx = Math.max(...cs.map(q => q.h)); lo = snap ? mn - .5 : lo + (mn - .5 - lo) * .08; hi = snap ? mx + .5 : hi + (mx + .5 - hi) * .08;
        const Y = (q: number) => 84 - (q - lo) / (hi - lo) * 72, isT = (q: any) => q.n % ROUND >= ROUND - TEST; let h = '', bd = '', run: number | null = null;
        cs.forEach((q, i) => { const x = X1 - (cs.length - 1 - i + fr) * SP, test = isT(q), up = q.c >= q.o, top = Y(Math.max(q.o, q.c)), bh = Math.max(2, Y(Math.min(q.o, q.c)) - top);
          if (test && run === null) run = x; if (run !== null && (!test || i === cs.length - 1)) { const xe = test ? x : x - SP; bd += `<rect x="${f(run - SP / 2)}" y="6" width="${f(xe - run + SP)}" height="84" rx="4" class="pm-band1"/>`; run = null; }
          h += `<path d="M${f(x)} ${f(Y(q.h))}V${f(Y(q.l))}" class="pm-wk${test ? ' t' : ''}"/><rect x="${f(x - CW / 2)}" y="${f(top)}" width="${CW}" height="${f(bh)}" rx="1.4" class="pm-cd${up ? ' up' : ''}${test ? ' t' : ''}"/>`; });
        tb.innerHTML = bd; cg.innerHTML = h;
        const pr = ((c.n % ROUND) + fr) / ROUND; prog.setAttribute('d', `M4 100H${f(4 + 128 * pr)}`); }; }] };
  const live = box.map(b => { const [w, make] = MAKE[b.dataset.mark], svg = b.querySelector('svg'); svg.setAttribute('viewBox', `0 0 ${w} 104`); svg.setAttribute('width', String(w * 1.04)); svg.setAttribute('height', '108');
    return { b, draw: make(svg), on: false }; });
  const STILL: Record<string, number> = { squawk: 2560, signalm: 9000, apollo: 7300 };
  if (reduce) { live.forEach(x => x.draw(STILL[x.b.dataset.mark], true)); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { const x = live.find(q => q.b === e.target); x.on = e.isIntersecting; }), { rootMargin: '80px' });
  live.forEach(x => { io.observe(x.b); x.draw(0, true); });
  const seen = (x: { b: HTMLElement }) => !x.b.checkVisibility || x.b.checkVisibility({ visibilityProperty: true } as any);
  /* the films only run while Projects is the page, and whether one is visible is asked a few times a second, not every
     frame: asking forces the browser to settle every style first, which is costly while a page is sliding */
  const vis = new Map<any, [number, boolean]>(), seenNow = (x: any, now: number) => { const c = vis.get(x); if (c && now - c[0] < 300) return c[1]; const v = seen(x); vis.set(x, [now, v]); return v; };
  let lastDraw = 0; const t0 = performance.now(), loop = (now: number) => { if (document.hidden || S.PAGE !== 'projects') { setTimeout(() => requestAnimationFrame(loop), 300); return; }
    if (now - lastDraw > 30 && settled()) { lastDraw = now; live.forEach(x => x.on && seenNow(x, now) && x.draw(now - t0)); } requestAnimationFrame(loop); }; requestAnimationFrame(loop);
}
