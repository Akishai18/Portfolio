/* Contact: the tab opens a card where you are, with the address and the links; Escape, a click elsewhere or moving on closes it */
import { reduce, $ } from '../state';

let card: HTMLElement, cTab: HTMLElement, ccT = 0;
const ccItems = () => [...card.querySelectorAll<HTMLElement>('a.cc-item, .cc-copy')];

/* it hangs under its own tab (on a phone, from the right edge), its notch pointing back up at the tab */
export function placeCard() { const nav = cTab.closest('.nav')!; card.style.left = card.style.right = '';
  if (innerWidth > 900) { const nb = nav.getBoundingClientRect(), tb = cTab.getBoundingClientRect(), w = card.offsetWidth, cx = tb.left + tb.width / 2;
    card.style.left = (Math.max(12, Math.min(innerWidth - 12 - w, cx - w / 2)) - nb.left).toFixed(1) + 'px'; card.style.right = 'auto'; }
  const cb = card.getBoundingClientRect(), tb = cTab.getBoundingClientRect(); card.style.setProperty('--cc-ox', Math.max(20, Math.min(cb.width - 20, tb.left + tb.width / 2 - cb.left)).toFixed(1) + 'px'); }

export function openCard(focus?: boolean) { clearTimeout(ccT); card.classList.remove('is-closing', 'is-open'); card.hidden = false; placeCard(); void card.offsetWidth; card.classList.add('is-open');
  cTab.setAttribute('aria-expanded', 'true'); ccItems().forEach(e => e.tabIndex = -1); if (focus) ccItems()[0].focus({ preventScroll: true }); }

export function closeCard(back?: boolean) { if (!card || card.hidden || card.classList.contains('is-closing')) return; cTab.setAttribute('aria-expanded', 'false'); card.classList.remove('is-open');
  const done = () => { card.hidden = true; card.classList.remove('is-closing'); };
  if (reduce) done(); else { card.classList.add('is-closing'); ccT = window.setTimeout(done, 170); } if (back) cTab.focus({ preventScroll: true }); }

export const cardOpen = () => !!card && !card.hidden;

export function initContact() { card = $('contact-card')!; cTab = document.querySelector<HTMLElement>('.nav a.tab[data-go=contact]')!;
  cTab.setAttribute('aria-haspopup', 'menu'); cTab.setAttribute('aria-expanded', 'false'); cTab.setAttribute('aria-controls', 'contact-card');
  [...card.children].forEach((e, i) => (e as HTMLElement).style.setProperty('--i', String(i)));
  /* a menu: the arrow keys move through it, Home and End jump, Tab leaves it; choosing a link closes it, copying doesn't */
  card.addEventListener('keydown', e => { const it = ccItems(), i = it.indexOf(document.activeElement as HTMLElement);
    const to = ({ ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: it.length - 1 } as Record<string, number>)[e.key];
    if (to !== undefined) { e.preventDefault(); it[(to + it.length) % it.length].focus(); }
    else if (e.key === 'Tab') closeCard(false); });
  card.addEventListener('click', e => { const a = (e.target as Element).closest('a.cc-item'); if (!a) return; setTimeout(() => closeCard(false), 0); });
  addEventListener('resize', () => { if (!card.hidden) placeCard(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !card.hidden && !card.classList.contains('is-closing')) closeCard(true); });
  document.addEventListener('pointerdown', e => { if (!card.hidden && !card.contains(e.target as Node) && !cTab.contains(e.target as Node)) closeCard(false); }); }
