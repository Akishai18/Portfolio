/* A tiny event bus, so page modules can answer the router and the clock without importing each other.
   Events:
     'page'     { from, to, pan, dur, narrow, instant }   fired by goPage right after S.PAGE flips, before focus moves
     'time'     ()                                        after applyTime wrote the palette to :root
     'relayout' ()                                        after main.relayout() (resize, fonts, page change on narrow screens)
     'settled'  ()                                        when the landing has finished assembling (body.settled)
     'hash'     ()                                        on hashchange, after the router handled it */
type Handler = (...a: any[]) => void;
const map = new Map<string, Set<Handler>>();
export const on = (ev: string, fn: Handler) => { if (!map.has(ev)) map.set(ev, new Set()); map.get(ev)!.add(fn); return () => map.get(ev)!.delete(fn); };
export const emit = (ev: string, ...a: any[]) => { map.get(ev)?.forEach(fn => { try { fn(...a); } catch (e) { console.error(`[bus:${ev}]`, e); } }); };
