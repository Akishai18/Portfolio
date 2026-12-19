/* ── prints: lift out of the pile and develop ── */
import { reduce, $ } from '../state';
import { fromTo } from './story';

let viewer: HTMLDialogElement, vPrint: HTMLElement, vPh: HTMLElement, vFrom: HTMLElement | null = null;

export function openPrint(p: HTMLElement) { vFrom = p; vPh.replaceChildren(...[...p.querySelector('.ph')!.childNodes].map(n => n.cloneNode(true))); const cap = p.querySelector('figcaption'); vPrint.querySelector('figcaption')!.textContent = cap ? cap.textContent : '';
  viewer.showModal(); vPh.classList.remove('develop'); void vPh.offsetWidth; vPh.classList.add('develop');
  if (reduce) return; const a = p.getBoundingClientRect(), b = vPrint.getBoundingClientRect(), r = getComputedStyle(p).getPropertyValue('--r') || '0deg';
  vPrint.animate([{ transform: fromTo(a, b) + ` rotate(${r})` }, { transform: 'none' }], { duration: 640, easing: 'cubic-bezier(.2,.8,.2,1)' }); }

export function closePrint() { if (!viewer || !viewer.open) return; const back = vFrom, done = () => { viewer.close(); back && back.focus({ preventScroll: true }); };
  if (reduce || !back) return done(); const a = back.getBoundingClientRect(), b = vPrint.getBoundingClientRect(), r = getComputedStyle(back).getPropertyValue('--r') || '0deg';
  vPrint.animate([{ transform: 'none' }, { transform: fromTo(a, b) + ` rotate(${r})` }], { duration: 420, easing: 'cubic-bezier(.4,0,.7,1)' }).onfinish = done; }

export function initViewer() { viewer = $<HTMLDialogElement>('viewer')!; vPrint = viewer.querySelector('.print')!; vPh = vPrint.querySelector('.ph')!;
  document.querySelectorAll<HTMLElement>('.open-print').forEach(p => { { const cap = p.querySelector('figcaption'), im = p.querySelector('img'); p.setAttribute('aria-label', 'Open: ' + (cap ? cap.textContent : im ? im.alt : 'photo')); }
    p.addEventListener('click', () => openPrint(p)); p.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openPrint(p); } }); });
  viewer.addEventListener('click', closePrint); viewer.addEventListener('cancel', e => { e.preventDefault(); closePrint(); }); }
