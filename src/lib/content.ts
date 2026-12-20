/* The copy, typed from the JSON itself. Every word on the site is read from here at build time. */
import raw from '../content/content.json';

export type Content = typeof raw;
export const content: Content = raw;

/* media paths in content.json are "media/<file>"; they are served from public/media */
export const media = (p: string) => '/' + p.replace(/^\/+/, '');

export const siteLink = (label: string) => content.site.links.find((l) => l.label === label);

/* "1,016 → 1" renders with a light arrow between the figures */
export const splitFigure = (v: string): [string, string] | null => {
  const i = v.indexOf(' → ');
  return i < 0 ? null : [v.slice(0, i), v.slice(i + 3)];
};

export const hostOf = (href: string) => { try { return new URL(href).hostname; } catch { return undefined; } };
