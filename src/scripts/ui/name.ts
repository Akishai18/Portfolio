/* ── the name answers the pointer: letters near it lift and lean, like boards on a sign, and settle back with a little
   bounce when it moves on ── */
import { reduce, FINE } from '../state';

export function initName() { const h = document.querySelector<HTMLElement>('.hero-head .t-name'); if (!h || reduce || !FINE) return;
  const word = h.textContent!.trim(); h.setAttribute('aria-label', word); h.textContent = ''; h.classList.add('lives');
  const box = document.createElement('span'); box.setAttribute('aria-hidden', 'true'); box.style.display = 'contents'; h.appendChild(box);
  const chs = [...word].map(c => { const s = document.createElement('span'); s.className = 'ch'; s.textContent = c; box.appendChild(s); return s; });
  let tx = -1e4, ty = -1e4, mx = 0, my = 0, onT = 0, on = 0, run = 0, last = 0, seen = false; const st = chs.map(() => ({ y: 0, v: 0, r: 0, w: 0 }));
  const near = () => { const b = h.getBoundingClientRect(), m = b.height * .9; return tx > b.left - m && tx < b.right + m && ty > b.top - m && ty < b.bottom + m; };
  const kick = () => { if (!run) { last = performance.now(); run = requestAnimationFrame(frame); } };
  addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; tx = e.clientX; ty = e.clientY; onT = near() ? 1 : 0; if (!seen && onT) { mx = tx; my = ty; seen = true; } if (onT || on > .001) kick(); }, { passive: true });
  addEventListener('scroll', () => { const was = onT; onT = near() ? 1 : 0; if (was !== onT) kick(); }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { onT = 0; kick(); });
  function frame(now: number) { const dt = Math.min(.05, (now - last) / 1000 || .016); last = now; run = 0;
    const k = 1 - Math.exp(-dt * 16); mx += (tx - mx) * k; my += (ty - my) * k; on += (onT - on) * (1 - Math.exp(-dt * (onT ? 7 : 4)));
    const hb = h!.getBoundingClientRect(), fs = parseFloat(getComputedStyle(h!).fontSize), R = fs * 1.9;
    let busy = Math.abs(onT - on) > .003 || Math.abs(tx - mx) + Math.abs(ty - my) > .4;
    chs.forEach((c, i) => { const dx = hb.left + c.offsetLeft + c.offsetWidth / 2 - mx, dy = hb.top + c.offsetTop + c.offsetHeight * .5 - my, d = Math.hypot(dx, dy) || 1, s = on * Math.max(0, 1 - d / R) ** 1.25;
      const Sx = st[i], lift = -s * fs * .085, lean = s * Math.max(-1, Math.min(1, dx / (fs * .9))) * 6;
      Sx.v += ((lift - Sx.y) * 210 - Sx.v * 15) * dt; Sx.y += Sx.v * dt; Sx.w += ((lean - Sx.r) * 170 - Sx.w * 13) * dt; Sx.r += Sx.w * dt;
      if (Math.abs(Sx.v) + Math.abs(Sx.w) > .05 || Math.abs(lift - Sx.y) + Math.abs(lean - Sx.r) > .05) busy = true;
      c.style.transform = Math.abs(Sx.y) + Math.abs(Sx.r) > .02 ? `translateY(${Sx.y.toFixed(2)}px) rotate(${Sx.r.toFixed(2)}deg)` : ''; });
    if (busy) kick(); else if (!onT) chs.forEach(c => { c.style.transform = ''; }); } }
