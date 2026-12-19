#!/usr/bin/env node
// Writes src/data/contributions.json: the past year of GitHub contributions, one
// entry per day, Sunday-aligned so the arc's seven rows are weekdays.
//
// Sources, in order: GitHub GraphQL (needs GITHUB_TOKEN) → the public profile
// calendar HTML (no secret) → the committed file → a seeded sample. The script
// never fails the build; it says which source it used.

import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const OUT = resolve(here, '../src/data/contributions.json');
const LOGIN = process.env.GITHUB_LOGIN || 'Akishai18';
const TOKEN = process.env.GITHUB_TOKEN || '';
const WEEKS = 53;

const iso = (d) => d.toISOString().slice(0, 10);
const utc = (y, m, d) => new Date(Date.UTC(y, m, d));
const today = (() => { const n = new Date(); return utc(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate()); })();
/* the Sunday on or before (today − 52 weeks): 53 columns, the last one ending today */
const start = (() => { const d = new Date(today); d.setUTCDate(d.getUTCDate() - (WEEKS - 1) * 7); d.setUTCDate(d.getUTCDate() - d.getUTCDay()); return d; })();

function series(map) {
  const days = [];
  for (let d = new Date(start); d <= today; d.setUTCDate(d.getUTCDate() + 1)) { const k = iso(d); days.push({ d: k, n: map.get(k) || 0 }); }
  return days;
}

async function viaGraphQL() {
  if (!TOKEN) return null;
  const query = `query($login:String!,$from:DateTime!,$to:DateTime!){ user(login:$login){ contributionsCollection(from:$from,to:$to){ contributionCalendar{ totalContributions weeks{ contributionDays{ date contributionCount } } } } } }`;
  const to = new Date(today); to.setUTCHours(23, 59, 59);
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST', headers: { authorization: `bearer ${TOKEN}`, 'content-type': 'application/json', 'user-agent': 'akishai.com build' },
    body: JSON.stringify({ query, variables: { login: LOGIN, from: start.toISOString(), to: to.toISOString() } }),
  });
  if (!res.ok) throw new Error(`GraphQL ${res.status}`);
  const json = await res.json();
  const cal = json?.data?.user?.contributionsCollection?.contributionCalendar;
  if (!cal) throw new Error('GraphQL: no calendar in response ' + JSON.stringify(json.errors || json).slice(0, 200));
  const map = new Map();
  for (const w of cal.weeks) for (const c of w.contributionDays) map.set(c.date, c.contributionCount);
  const days = series(map);
  return { source: 'graphql', total: cal.totalContributions, days };
}

/* the public profile calendar: the same grid GitHub shows on the profile, read from its markup */
async function viaPublicCalendar() {
  const res = await fetch(`https://github.com/users/${LOGIN}/contributions`, { headers: { 'user-agent': 'Mozilla/5.0 (akishai.com build)', accept: 'text/html' } });
  if (!res.ok) throw new Error(`public calendar ${res.status}`);
  const html = await res.text();
  const cells = new Map(); // id → date
  for (const m of html.matchAll(/<td[^>]*?data-date="(\d{4}-\d{2}-\d{2})"[^>]*?id="([^"]+)"[^>]*>/g)) cells.set(m[2], m[1]);
  for (const m of html.matchAll(/<td[^>]*?id="([^"]+)"[^>]*?data-date="(\d{4}-\d{2}-\d{2})"[^>]*>/g)) cells.set(m[1], m[2]);
  const map = new Map();
  for (const m of html.matchAll(/<tool-tip[^>]*?for="([^"]+)"[^>]*>\s*([^<]*?)\s*<\/tool-tip>/g)) {
    const date = cells.get(m[1]); if (!date) continue;
    const t = m[2]; const n = /^No contributions/i.test(t) ? 0 : parseInt(t.replace(/,/g, ''), 10);
    if (!Number.isNaN(n)) map.set(date, n);
  }
  if (map.size < 300) throw new Error(`public calendar: only ${map.size} days parsed; markup may have changed`);
  const days = series(map);
  const tm = html.match(/([\d,]+)\s+contributions?\s+in the last year/i);
  const total = tm ? parseInt(tm[1].replace(/,/g, ''), 10) : days.reduce((a, x) => a + x.n, 0);
  return { source: 'public', total, days };
}

async function viaCommitted() {
  try { const j = JSON.parse(await readFile(OUT, 'utf8')); if (Array.isArray(j.days) && j.days.length > 300) return { ...j, source: 'committed:' + (j.source || 'unknown') }; } catch { /* none yet */ }
  return null;
}

/* a plausible year, the same shape the mockup drew, for when nothing else is reachable */
function sample() {
  let s = 2026; const r = () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const map = new Map(); let streak = 0;
  for (let d = new Date(start); d <= today; d.setUTCDate(d.getUTCDate() + 1)) { const wk = d.getUTCDay() % 6 === 0; if (r() < .08) streak = 3 + Math.floor(r() * 9);
    let n = 0; if (streak > 0) { n = 2 + Math.floor(r() * 12); streak--; } else if (r() < (wk ? .25 : .55)) n = 1 + Math.floor(r() * 6); map.set(iso(d), n); }
  const days = series(map);
  return { source: 'sample', total: days.reduce((a, x) => a + x.n, 0), days };
}

const attempts = [['graphql', viaGraphQL], ['public calendar', viaPublicCalendar]];
let result = null;
for (const [name, fn] of attempts) {
  try { result = await fn(); if (result) { console.log(`contributions: ${name}, ${result.total} in the last year`); break; } }
  catch (e) { console.warn(`contributions: ${name} failed: ${e.message}`); }
}
if (!result) { result = await viaCommitted(); if (result) console.warn(`contributions: using the committed file (${result.source})`); }
if (!result) { result = sample(); console.warn('contributions: using a seeded SAMPLE. Set GITHUB_TOKEN to show real numbers.'); }

await mkdir(dirname(OUT), { recursive: true });
await writeFile(OUT, JSON.stringify({ login: LOGIN, source: result.source, generatedAt: new Date().toISOString(), total: result.total, days: result.days }) + '\n');
console.log(`contributions: wrote ${result.days.length} days to src/data/contributions.json`);
