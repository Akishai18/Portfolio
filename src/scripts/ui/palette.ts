/* ── ⌘K ── */
import { $ } from '../state';
import content from '../../content/content.json';
import { navigate } from '../router';
import { setMode, jump } from '../sky/time';
import { openCard } from './contact';

let pal: HTMLElement, kin: HTMLInputElement, klist: HTMLElement, sel = 0;
type Cmd = [string, () => void, string];

/* what each command does; the words come from content.json so the list and the copy file never drift */
const ACTIONS: Record<string, [() => void, string]> = {
  'Go to About': [() => navigate('about', { focus: true }), ''], 'Go to Work': [() => navigate('work', { focus: true }), ''],
  'Go to Projects': [() => navigate('projects', { focus: true }), ''], 'Go to Milestones': [() => navigate('milestones', { focus: true }), ''],
  'Say hello': [() => openCard(true), ''],
  'Copy email address': [() => { navigator.clipboard?.writeText(content.site.email).catch(() => {}); }, 'C'],
  'Switch to real time': [() => setMode('live'), ''], 'Switch to day cycle': [() => setMode('cycle'), ''],
  'Jump to sunrise': [() => jump(6.8), ''], 'Jump to noon': [() => jump(12), ''], 'Jump to afternoon': [() => jump(14.5), ''],
  'Jump to golden hour': [() => jump(17.2), ''], 'Jump to midnight': [() => jump(0), ''], 'Back to now': [() => setMode('live'), ''],
};
const cmds: Cmd[] = (content.command_palette as string[]).map(t => { const a = ACTIONS[t]; if (!a) console.warn('palette: no action for', t); return [t, a ? a[0] : () => {}, a ? a[1] : ''] as Cmd; });

const render = () => { const q = kin.value.toLowerCase(), list = cmds.filter(c => c[0].toLowerCase().includes(q)); sel = Math.min(sel, Math.max(0, list.length - 1)); klist.innerHTML = '';
  list.forEach((c, i) => { const li = document.createElement('li'), b = document.createElement('button'); b.setAttribute('role', 'option'); b.setAttribute('aria-selected', String(i === sel)); b.innerHTML = `<span>${c[0]}</span><span class="kbd">${c[2]}</span>`; b.onclick = () => { c[1](); closePalette(); }; li.appendChild(b); klist.appendChild(li); });
  if (!list.length) klist.innerHTML = '<li class="t-meta" style="padding:10px 12px">No matches. Try "work" or "sunrise".</li>'; return list; };

export const openPalette = () => { pal.classList.add('open'); kin.value = ''; sel = 0; render(); kin.focus(); };
export const closePalette = () => pal.classList.remove('open');

export function initPalette() { pal = $('palette')!; kin = $<HTMLInputElement>('k-input')!; klist = $('k-list')!;
  $('k-btn')!.onclick = openPalette; pal.onclick = e => { if (e.target === pal) closePalette(); };
  addEventListener('keydown', e => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); pal.classList.contains('open') ? closePalette() : openPalette(); }
    if (!pal.classList.contains('open')) return; const list = render();
    if (e.key === 'Escape') closePalette(); if (e.key === 'ArrowDown') { sel = (sel + 1) % list.length; render(); e.preventDefault(); } if (e.key === 'ArrowUp') { sel = (sel - 1 + list.length) % list.length; render(); e.preventDefault(); }
    if (e.key === 'Enter' && list[sel]) { list[sel][1](); closePalette(); } });
  kin.addEventListener('input', () => { sel = 0; render(); }); }
