#!/usr/bin/env node
// Screenshots every page at the reference sizes and hours against a running dev server, plus the interactive details,
// and checks for sideways scroll and console errors. Drives the installed Google Chrome through playwright-core.
//
//   pnpm dev            (in another terminal)
//   pnpm verify         → .shots/<size>_<page>_<hour>.jpg, .shots/detail_*.jpg, a summary on stdout
//   pnpm verify --only phone,desktop --pages landing,about --times noon --no-details
import { chromium } from 'playwright-core';
import { mkdir } from 'node:fs/promises';

const BASE = process.env.BASE || 'http://127.0.0.1:4321';
const OUT = process.env.OUT || '.shots';
const SIZES = { desktop: [1440, 900], laptop: [1288, 685], phone: [390, 844] };
const TIMES = { sunrise: 6.8, noon: 12.5, dusk: 18.83, night: 23 };
const PAGES = { landing: '', about: 'about', work: 'work', projects: 'projects', milestones: 'milestones' };

const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const pick = (all, v) => (v ? v.split(',') : Object.keys(all)).filter(k => k in all);
const sizes = pick(SIZES, arg('--only')), pages = pick(PAGES, arg('--pages')), times = pick(TIMES, arg('--times')), details = !process.argv.includes('--no-details');

await mkdir(OUT, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const problems = [];

async function open(ctx, url, label) {
  const page = await ctx.newPage(); const errs = [];
  page.on('pageerror', e => errs.push(String(e.message || e)));
  page.on('console', m => { if (m.type() === 'error' && !/GL Driver|favicon/.test(m.text())) errs.push(m.text()); });
  await page.goto(url, { waitUntil: 'load' });
  await page.waitForFunction(() => document.body.classList.contains('settled'), null, { timeout: 8000 }).catch(() => problems.push(`${label}: never settled`));
  await page.waitForTimeout(1400);
  return { page, errs };
}
async function sideways(page, label) {
  const r = await page.evaluate(() => { const d = document.documentElement, out = { doc: d.scrollWidth - d.clientWidth }; for (const pg of document.querySelectorAll('.pg')) if (getComputedStyle(pg).visibility !== 'hidden') out[pg.id] = pg.scrollWidth - pg.clientWidth; return out; });
  for (const [k, v] of Object.entries(r)) if (v > 1) problems.push(`${label}: sideways scroll ${v}px in ${k}`);
}

for (const sz of sizes) {
  const [width, height] = SIZES[sz], phone = sz === 'phone';
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1, isMobile: phone, hasTouch: phone });
  for (const pg of pages) for (const tm of times) {
    const label = `${sz}_${pg}_${tm}`, url = `${BASE}/?t=${TIMES[tm]}${PAGES[pg] ? '#/' + PAGES[pg] : ''}`;
    const { page, errs } = await open(ctx, url, label);
    await page.screenshot({ path: `${OUT}/${label}.jpg`, type: 'jpeg', quality: 82 });
    await sideways(page, label); for (const e of errs) problems.push(`${label}: ${e}`);
    await page.close(); process.stdout.write(`${label} `);
  }
  await ctx.close();
}
console.log();

if (details) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const shot = async (page, name) => page.screenshot({ path: `${OUT}/detail_${name}.jpg`, type: 'jpeg', quality: 82 });
  const steps = [
    ['work-drawer-open', 'work', async p => { await p.click('#page-work .pw-entry[data-id=qh] .pw-open'); await p.waitForTimeout(900); }],
    ['project-panel', 'projects', async p => { await p.click('#page-projects .pp-more[data-story=squawk]'); await p.waitForTimeout(900); }],
    ['also-built', 'projects', async p => { await p.evaluate(() => document.querySelector('#page-projects .ppx-index a[data-stop=also]').click()); await p.waitForTimeout(1600); }],
    ['print-viewer', 'about', async p => { await p.click('#page-about .k-portrait'); await p.waitForTimeout(1200); }],
    ['contact-menu', 'about', async p => { await p.click('.nav a.tab[data-go=contact]'); await p.waitForTimeout(500); }],
    ['command-palette', 'about', async p => { await p.keyboard.press('Meta+KeyK'); await p.waitForTimeout(400); }],
    ['landing-tooltip', '', async p => { await p.hover('.hero-title a.entity'); await p.waitForTimeout(400); }],
    ['link-hover', '', async p => { await p.hover('.hero-links .hl'); await p.waitForTimeout(600); }],
    ['logbook', 'milestones', async p => { await p.evaluate(() => { const pg = document.getElementById('page-milestones'); pg.scrollTop = pg.scrollHeight; }); await p.waitForTimeout(700); }],
    ['pan-mid', 'about', async p => { await p.evaluate(() => document.querySelector('.nav a.tab[data-go=work]').click()); await p.waitForTimeout(650); }],
    ['time-panel', '', async p => { await p.click('#time-btn'); await p.waitForTimeout(300); }],
  ];
  for (const [name, pg, act] of steps) {
    const label = `detail_${name}`, { page, errs } = await open(ctx, `${BASE}/?t=12.5${pg ? '#/' + pg : ''}`, label);
    try { await act(page); } catch (e) { problems.push(`${label}: ${e.message.split('\n')[0]}`); }
    await shot(page, name); for (const e of errs) problems.push(`${label}: ${e}`); await page.close(); process.stdout.write(`${label} `);
  }
  console.log(); await ctx.close();
}
await browser.close();
console.log(problems.length ? `\n${problems.length} problem(s):\n- ` + problems.join('\n- ') : '\nNo sideways scroll, no console errors.');
process.exit(problems.length ? 1 : 0);
