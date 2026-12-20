/* copy to clipboard: the icon swaps to a tick and the live region says so */
export function initCopy() { document.querySelectorAll<HTMLElement>('.mail-copy[data-copy]').forEach(b => { const t = b.querySelector('span')!; let tm = 0;
  b.addEventListener('click', async () => { const v = b.dataset.copy!; try { await navigator.clipboard.writeText(v); } catch (e) { const r = document.createRange(), a = b.previousElementSibling; if (a) { r.selectNodeContents(a); getSelection()!.removeAllRanges(); getSelection()!.addRange(r); (document as any).execCommand && (document as any).execCommand('copy'); } }
    t.textContent = 'Copied'; b.classList.add('done'); clearTimeout(tm); tm = window.setTimeout(() => { t.textContent = ''; b.classList.remove('done'); }, 2200); }); }); }
