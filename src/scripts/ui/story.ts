/* ── projects: the full story opens out of its print, and folds back into it ── */
import { reduce, $ } from '../state';

let story: HTMLDialogElement, storyIn: HTMLElement, sheet: HTMLElement, storyFrom: HTMLElement | null = null;

export const fromTo = (a: DOMRect, b: DOMRect) => `translate(${(a.left - b.left).toFixed(1)}px, ${(a.top - b.top).toFixed(1)}px) scale(${(a.width / b.width).toFixed(4)})`;
export const storyOpen = () => !!story && story.open;

export function openStory(id: string, from: HTMLElement) { const tpl = $<HTMLTemplateElement>('story-' + id); if (!tpl) return;
  storyIn.replaceChildren(tpl.content.cloneNode(true)); storyFrom = from; story.showModal(); story.scrollTop = 0;
  { const sv = storyIn.querySelector('video'); if (sv) { sv.controls = true; if (!reduce) { const pr = sv.play(); if (pr && pr.catch) pr.catch(() => {}); } } }
  if (reduce) return; const a = from.getBoundingClientRect(), b = sheet.getBoundingClientRect();
  sheet.animate([{ transform: fromTo(a, b), opacity: .5 }, { transform: 'none', opacity: 1 }], { duration: 560, easing: 'cubic-bezier(.2,.8,.2,1)' });
  storyIn.animate([{ opacity: 0 }, { opacity: 0, offset: .3 }, { opacity: 1 }], { duration: 600 }); }

export function closeStory() { if (!story || !story.open) return; const back = storyFrom, done = () => { story.close(); back && back.focus({ preventScroll: true }); };
  if (reduce || !back) return done(); const a = back.getBoundingClientRect(), b = sheet.getBoundingClientRect();
  sheet.animate([{ transform: 'none', opacity: 1 }, { transform: fromTo(a, b), opacity: 0 }], { duration: 380, easing: 'cubic-bezier(.4,0,.7,1)' }).onfinish = done; }

export function initStory() { story = $<HTMLDialogElement>('story')!; storyIn = story.querySelector('.sheet-in')!; sheet = story.querySelector('.sheet')!;
  story.querySelector('.story-close')!.addEventListener('click', closeStory);
  story.addEventListener('cancel', e => { e.preventDefault(); closeStory(); });
  story.addEventListener('click', e => { if (e.target === story) closeStory(); }); }
