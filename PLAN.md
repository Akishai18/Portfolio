# Lookout rebuild: plan

Branch: `redesign_site`. Goal: rebuild akishai.com from the finished mockup in `handoff/` so it looks and behaves exactly like `handoff/reference/index.html`, but as a production codebase that meets the performance budget in `design.md §11`. Nothing here merges or deploys to production; Vercel branch previews are fine.

This file is the working checklist. Boxes get ticked as work lands.

---

## 1. Stack decision

Evaluated from scratch, not from what the old site used.

| Option | Verdict |
|---|---|
| **Astro 6, static output, TypeScript, no UI framework** | **Chosen.** Astro is used only as a build-time HTML templater and a Vite bundler. Every word comes from `content.json` at build time, so the HTML ships complete (SEO, LCP, no-JS fallback) with zero framework runtime. Build-time data fetching (the GitHub commit arc) is a top-level `await` in frontmatter. The interactive layer is plain TypeScript modules, which is what the mockup already is. |
| Vite + vanilla TS | Would mean hand-writing the JSON→HTML templating layer that Astro already provides. Same client code, worse DX. |
| Next.js / React + shadcn | Wrong fit. The whole surface is imperative DOM, SVG, canvas and WebGL driven per frame; React's render model fights that and adds ~45 KB gz + hydration against a 150 KB landing budget. shadcn's Dialog/Command would be restyled beyond recognition (the panel is a paper sheet on an enamel frame; the palette is a glass box). Nothing here is a standard component. |
| SvelteKit | Closest alternative. But framework routing is a mismatch (the pan needs both pages mounted at once, so routing is hand-rolled either way) and the reactive state is three booleans. Not worth the runtime. |

Also removed from the old site: React, Tailwind, three.js, framer-motion. The new CSS is hand-authored custom properties, as in the mockup; Tailwind would add nothing to `clamp()`-heavy materials and masks.

Package manager: pnpm (lockfile present; Vercel auto-detects). Node ≥ 22.12.

## 2. Repository layout

```
portfolio/                      git root (this repo), branch redesign_site
├── CLAUDE.md                   working rules (from the handoff, paths adapted)
├── DESIGN.md                   the design system (handoff/design.md, verbatim + a path note)
├── PRODUCT.md                  product truth for tooling, derived from the handoff
├── PLAN.md                     this file
├── README.md                   how to run, how to compare against the reference, env vars
├── handoff/                    the package, committed as the source of truth
│   ├── design.md  content.json  tokens.json  README.md
│   ├── reference/index.html (+ extracted/, media/)   open directly in Chrome to compare
│   └── screenshots/            43 targets
├── astro.config.mjs  tsconfig.json  package.json  pnpm-lock.yaml
├── scripts/verify.mjs              the screenshot matrix (`pnpm verify`)
├── public/
│   ├── media/                  the 17 images/videos (served at /media/...)
│   ├── logos/uoft-crest-mask.png
│   ├── favicon.svg  robots.txt  resume.pdf
└── src/
    ├── content/content.json    THE copy file. Wording changes happen here only.
    ├── layouts/Layout.astro    <head>: fonts, meta, theme-color, no-JS sky defaults
    ├── pages/index.astro       composes the whole single-page app
    ├── components/
    │   ├── Header.astro  TimePanel.astro  Palette.astro  Dialogs.astro
    │   ├── Scene.astro          sky canvas, stars canvas, orb svg, cloud strips, land mounts
    │   ├── Landing.astro        hero: greeting, name, five lines with entity tooltips, link discs, arc labels
    │   ├── PageAbout.astro  PageWork.astro  PageProjects.astro  PageMilestones.astro
    │   ├── ProjectStories.astro <template>s the project panel clones
    │   ├── Plate.astro + logos/ enamel employer plates
    │   └── icons/               GitHub, LinkedIn, Mail, Résumé, X, External, Copy, Done, Mark
    ├── styles/                  tokens, base, header, landing, pages, work, projects, about,
    │                            milestones, dialogs, palette, scene, responsive
    └── scripts/                 the client, plain TS modules (see §4)
```

## 3. Architecture: what changes from the mockup

The mockup is correct in look and behaviour. It is slow for one reason: each land is a single `<svg>` whose depth layers are `<g>` elements, so the page pan and the pointer parallax repaint the entire scene every frame. The rebuild keeps the drawing code and changes the container.

**Composited layers.** `src/scripts/scene/layers.ts` provides `createLand(id)`: a `<div class="land">` holding one `<svg class="layer" data-depth>` per depth, all sharing the land's viewBox and `preserveAspectRatio="xMidYMax slice"`. Gradients, clip paths and masks live in a shared `<defs>` (document-wide `url(#id)` works across inline SVGs). The pan writes `translate` and `opacity` on each layer `<svg>`; the depth effect writes `transform` on the same elements (the two compose, exactly as in the mockup). `will-change: transform` is added only while a land is moving (pan or depth spring) and removed when it settles, so idle lands hold no GPU textures. Hidden lands are `visibility:hidden`.

**The "tilt".** The mockup's `<g class="tilt">` translateY (in scene units) becomes a pixel `transform: translateY()` on the land root. `land.ctm({ rest })` returns the scene→screen matrix with or without that offset, replacing the `svg.getScreenCTM()` / `tilt.getScreenCTM()` pair.

**Animation discipline (design.md §11).** Infinite CSS animations on SVG pause via `IntersectionObserver` + `animation-play-state`; rAF loops (smoke, marks, canoe, birds) check the current page and back off to 300–400 ms polls when hidden; marks and smoke draw at 30 fps and rest during a slide; only the current project's video plays. These rules are already in the mockup and are kept.

**Content.** Every string is read from `src/content/content.json` in Astro frontmatter. The landing's entity links are produced by a helper that wraps each `links[].label` in the line text. Alt text, tooltips, logbook rows and the panel copy all come from the JSON.

**Commit arc.** Removed 2026-12-19 at Akishai's request ("nothing crazy, let's remove it"): the fetcher, the baked-in JSON, the nightly workflow and `.env.example` are gone, `pnpm build` is plain `astro build`, and the sun and moon ride their natural arc (`fitOrb` now only keeps the orb under the header on short windows). The night's background stars and the shooting star stay.

**No-JS / first paint.** `:root` carries the night palette; the scene has a CSS gradient under the WebGL canvas; the HTML is complete without JS.

## 4. Client module map (ported from `handoff/reference/extracted/app.js`)

| Module | From app.js | Notes |
|---|---|---|
| `state.ts` | the shared `let`s | one mutable `S` object: hour, palette, page, SW/SH, orb offsets, lands |
| `color.ts` | 10–33 | OKLab/OKLCH mix, `mixEarth`, `capC`, contrast |
| `sky/palette.ts` | 35–78 | stops/keys from `tokens.json`, `paletteAt`, phase names, moon, snow |
| `sky/shader.ts` | 521–555 | WebGL sky with context-loss fallback |
| `sky/stars.ts` | 557–639 | the night's stars, shooting stars, the cursor light (the commit arc was removed) |
| `sky/orb.ts` | 668–684, 1625–1656 | arc, `fitOrb` (header clearance only), per-page parking, `moveOrb` |
| `sky/time.ts` | 685–751, 719–751 | `applyTime`, live/cycle modes, tween, time panel |
| `ink.ts` | 641–665, 1976–1989 | `inkSky`, `inkPage`, the greeting's orange |
| `scene/util.ts` | 79–120, 471–484 | rng, noise, `el()`, `pine()`, `towerFar()` |
| `scene/layers.ts` | new | `createLand`, composited layer host |
| `scene/ridges.ts` | 85–519 | landing land: ridges, carved mountain, tower, bluff, plume, hawks/geese, clouds, `frame`, `fitHill`, `frameScene`, `drawBluff`, `mistTag` |
| `scene/gorge.ts` `forest.ts` `meadow.ts` `cab.ts` | 1241–1623 | the four lands + their light functions, canoe |
| `router.ts` | 1660–1748, 1991–1997 | `goPage` pan/crossfade, hash routing, focus, titles, first paint |
| `depth.ts` | 1543–1567 | pointer parallax on layer elements |
| `pages/work.ts` | 1760–1808 | index marking, `goWork`, drawers |
| `pages/projects.ts` | 1809–1874 | lines, hanging, films, index, swings |
| `pages/about.ts` | 1876–1969 | land dy, sign sizing/seating, posts, scroll follow |
| `pages/milestones.ts` | 1971–1974 | window scroll follow, lit highlight |
| `ui/drawers.ts` | 1781–1807 | WAAPI height drawer + glide scroll |
| `ui/story.ts` | 973–987 | project panel dialog |
| `ui/viewer.ts` | 990–1001 | polaroid viewer |
| `ui/palette.ts` | 1153–1169 | ⌘K |
| `ui/contact.ts` | 1716–1747 | contact menu |
| `ui/copy.ts` | 1106–1108 | copy-to-clipboard + live region |
| `ui/cursor.ts` | 1535–1541, 1003–1006 | SVG cursors |
| `ui/scrollPastEnd.ts` | 1907–1930 | next-page pull |
| `ui/marks.ts` | 877–966 | the three animated project marks |
| `ui/posters.ts` | 1031–1079 | the three trail posters on the kiosk |
| `ui/name.ts` | 1007–1029 | the name's letters answering the pointer |
| `perf.ts` | 2007–2017 | pause off-screen animations; idle prefetch of lazy images |
| `main.ts` | 1171–1221, 1999–2004 | boot order, relayout, fonts, load sequence |

Dropped (design.md §12): `#descent` and everything only it used (trail path, contour terrain, signposts, forest strips, lake section, colophon, scene A/B option, placeholder prints).

## 5. Verification protocol

1. `pnpm dev`, then `impeccable shot "http://localhost:4321/?t=<hour>#/<page>" --viewport 1440x900,1288x685,390x844` for each page at `6.8`, `12.5`, `18.83`, `23`.
2. Compare side by side with `handoff/screenshots/` and fix differences before moving on.
3. Detail checks: Work drawer open, project panel, polaroid viewer, contact menu, ⌘K, landing tooltip, Also built, logbook.
4. `pnpm build` must pass; check `dist/_astro/*.js` gzipped size for the landing bundle.
5. No horizontal scroll at 1440, 1288, 1100, 900, 700, 560, 390.
6. Keyboard pass: tab order, focus to `h1` on navigation, Escape closes dialogs/menu, reduced-motion crossfade.

## 6. Phases

- [x] **0. Plan** (this file) and scaffold: new `package.json`, Astro config, folders, handoff committed, media in `public/`, content moved, CLAUDE/DESIGN/PRODUCT written, old site removed from the branch.
- [x] **1. Foundations:** tokens → CSS custom properties, base styles, fonts, Layout, the `S` state, colour maths, palette, layer host, util.
- [x] **2. Sky engine:** shader, stars + arc (with real data), time modes + panel, orb, ink. Landing renders with a correct sky at every `?t`.
- [x] **3. Landing scene:** ridges, mountain, tower, plume, birds, clouds, bluff, hill fitting; hero markup and entrance.
- [x] **4. Lands:** gorge, forest, meadow, cab on the layer host; pan + crossfade router; depth.
- [x] **5. Pages:** Work (index, drawers, plates) → Projects (prints, lines, marks, panel, Also built) → About (kiosk, polaroids, posters, planting) → Milestones (panes, signs, logbook).
- [x] **6. Global:** header/nav/contact, time button, ⌘K, cursor, scroll-past-end, copy, deep links from landing entities.
- [x] **7. Polish:** responsive at every breakpoint, a11y pass, performance rules, build size, Lighthouse-ish sanity.
- [x] **8. Data + ops:** README. (The contributions fetcher, nightly workflow and `.env.example` shipped and were removed with the commit arc.)

## 7. Risks and judgement calls

- **Compositing memory.** ~8 layers per land, two lands visible mid-pan, at 2× DPR. Mitigated by promoting layers only while moving and by hiding idle lands. If Safari struggles, the fallback is to merge the two farthest layers per land.
- **Cross-SVG `<use>` and `url(#id)`.** Used for the lake reflection and gradients. Works in current Chrome/Firefox/Safari for same-document inline SVG; verified in step 4.
- **Fonts.** Loaded from Google Fonts exactly as `tokens.json` lists (the mockup's choice). Self-hosting via Astro's Fonts API is a possible later win; not done now to avoid changing metrics mid-port.
- **Résumé and X.** The handoff marks both `#`. The current live site links `/resume.pdf` (file kept from the old repo) and `https://x.com/Akishai_S`. Both are wired in and flagged for confirmation in the morning summary. One-line change in `content.json` to revert.
- **Reference vs design.md disagreements** are resolved in the reference's favour and listed in the summary.

## 8. Status (2026-12-19, overnight build)

Everything above is built and on `redesign_site`. `pnpm verify` passes: every page × desktop/laptop/phone × sunrise/noon/dusk/night renders, no sideways scroll at any width, no console errors; the eleven interactive details match `handoff/screenshots/detail_*`. Production build: 52 KB gzipped JS, 20 KB CSS, 22 KB HTML.

Measured on this Mac (real GPU, 120 Hz): page pans run 60–115 fps steady-state with 11–16 layers composited; the first frame of a pan, when the incoming land's layers are rasterised, costs 42–56 ms (one dropped frame), with no long tasks and 25–45 ms of synchronous script per page change. Focus moves to the page `h1` on every navigation; Escape closes the panel, the viewer, the palette and the menu and returns focus; reduced motion shows everything with crossfades.

Morning review (2026-12-19): Résumé/X links and the hardcoded UI chrome strings confirmed by Akishai. Two changes since:
- **Land measuring stick** (`layers.ts`). The mockup measured its one outer `<svg>`, which never moved; here each layer is its own `<svg>`, and `getScreenCTM` on a layer read the layers' entrance transform (`.loading` holds them 60px down) as scene geometry, so a page shown at first paint sized its land for a ground 60px too low (the About sign too big and seated below the bank, the other lands let down 60px less than the reference). Every land now carries an empty, invisible `.land-ref` svg with the layers' box, and `ctm()` reads that. Verified: `--land-dy`, `--fade-b`, orb and print positions are now identical to the reference on every page at 1440×900 and 1288×685.
- **About on laptop windows** (asked for by Akishai, a deliberate departure from the reference). On most laptop windows (Akishai's is about 1780×956; a 1512×805 default MacBook window is worse) the reference runs the words far down over the water, with the title 100–120px down. `liftWords()` in `pages/fit.ts` lets the words come down into the land only as far as they do on the 1440×900 mockup (56% of the land's height at rest, about to the water's edge); past that the page is pulled up by the difference, never closer to the header than 68px, and the mask's top fade rises with it. As it lifts, the column's rhythm closes up (`--ab-k`, 0→1 over the first 24px of lift: the title/rule gap, the grid's top margin, the notes' and hello's margins and the note rows' padding give back ~34px between them, see `about.css`). The words are judged in the mockup's own layout (no lift, sign sized for it), since how far they run depends on the sign's width. The sign is sized afterwards and grows into the room, unless the wider sign would narrow the words' column enough to cost a line, in which case it is held to the mockup's width. At 1780×956: title 120→85px down, words end 72→143px above the bottom, "Say hello" starts above the far shore instead of 45px into the water. At 1512×805: title 102→68, words end 20→80px above the bottom, sign 427→470px wide, no scroll. 1440×900, 1920×1080 and 2560×1440 were unchanged (identical to the reference) until the recomposition below.
- **About recomposed** (later on 2026-12-19, asked for by Akishai after seeing the lift: "the sign is really big… cut it to 2/3… shift the entire thing up keeping the legs so room at the bottom opens up"; "make the text a bit smaller… Previously on one line"). This departs from the mockup at every desktop width, so `handoff/screenshots/*about*` no longer match by design. The sign's natural width is `clamp(330px,25vw,368px)` (was `clamp(420px,37vw,540px)`), with its header, captions, plaques, padding and gaps taken down to suit; its board hangs level with the greeting and stays there, and `plantPosts()` runs the posts down to the bank, so the water shows under the board. On a tall window the ground is far below, so `seatSign()` brings the board down rather than let the visible post exceed half the board's height (else 2560×1440 would stand it on 660px stilts). The words: greeting `clamp(28px,2.5vw,36px)` (was up to 42), bio `clamp(16px,1.12vw,17px)/1.5` on a 68ch measure (was up to 19px/60ch), notes and lead up to 16px (was 17), mail up to 21px (was 23); the "Previously" note shortened in `content.json` to fit one line at every desktop width. The lift rule above still applies and now rarely fires (1512×805: 11px). At 1750×930: words end 174px above the bottom and 16px below the land's top edge (were 72px above the bottom, 127px into the land), sign 540→368px wide with 198px of post showing under it.
- **Contact block condensed** (same day, Akishai: "have everything fit in by the line that says Got an idea… before it cuts into the scene… just have the logos linked, not the words"). "Say hello" runs into its sentence as a bold lead-in (`PageAbout.astro`), the address and the four links share one row, and the links are icons only (36px round targets, the name kept in a visually hidden span and a `title`). With the bio at 1.45 line height and the notes' margins and row padding each a few px tighter, the column ends above the far shore on the common laptop windows. Nothing was cut from the copy. Last, the words sit 4px higher under the rule than the sign (`.ab-words{margin-top:-4px}`; it was 10 until Akishai asked for "a wee bit" more room under the rule, in Safari the greeting sat almost on it), and About keeps 40px of sky between the words and the land's top edge where the other pages keep 30 (`needOf` in `pages/fit.ts`), since the land otherwise rises with the words and the nudge would not show. 1683×900: words 40px above the land's top edge; 1440×900: 52px. And the lift rule is now the same 40px of sky, judged against the land let down as far as the bank under the sign's feet allows (`liftWords`: `over = words bottom + 40 − (sky0 + min(bankRoom, 34vh))`), replacing the earlier "56% into the land" threshold: wherever the bank stops the land, the page lifts by the difference, so the words keep their 40px at 1683×860 (lift 15, title 92px down), 1512×805 (lift 33, title 68) and 1366×768 (lift 28), and get as close as the title floor allows at 1288×685 (3px). Akishai browses in Safari, which lays the column out ~25px taller than headless Chrome does (font metrics), which is why a 10px nudge read as no change; the rule now measures the real layout and corrects for it.
- **Rule under the title** (Akishai: "the orange line shouldn't run all the way to the end"). On About it is drawn the width of the words column only (`.pw-head::after` keeps its full-width box, so it still wraps under the title, and paints a gradient `calc(100% − sign − gap)` wide); the sign's width custom property `--k-w` moved from the grid to the page element so the rule can read it. While doing this a real bug surfaced: the lift was judged against the ground under the sign, but `aboutTX()` could rebuild the meadow (and so that ground) later in the same pass, so the result depended on whether a second layout pass happened to run (1512×805 came out lifted 32.6 or 9.6 by chance). The About branch of `fitLand()` now repeats its pass once when it rebuilds the meadow.

Not done, by design or for Akishai to decide:
- Résumé/X links taken from the old site (see §7); confirmed 2026-12-19.
- Apple touch icon (only `favicon.svg` ships); self-hosted fonts (Google Fonts, as the handoff lists).
- **About edge trees (2026-12-19).** The flat stepped pines at the lake's edges are replaced by `spruce()` (`scene/util.ts`): tiers of drooping boughs on a bare trunk, seeded. `meadowEdges()` in `scene/meadow.ts` stands three per side (a tall near one, darkest and cut by the screen's edge; a paler one a step behind; a sapling) on the near bank, anchored to the screen's edges through the land's CTM rather than to scene x, so tall windows that crop the scene's sides (1615×1233) still have them, and the left ones keep clear of the words' column (the near tree's widest bough stays 12 units short of it). Two layers at depth .9/.95, so they hold still under the pointer; redrawn only when the screen edges or the column move; none at ≤900px. The right ones run behind the sign.
- **Commit arc removed (2026-12-19).** See §3; the landing's top right is open sky now, and the sun's arc is its natural one.

- **Projects trunks (2026-12-20).** When the forest is let down for the words, its trunks (drawn to y −520) were clipped at the land's top by the layers' `overflow:hidden`, leaving a band of sky above them on laptop windows. The trunk, shaft and near-tree layers now carry `tall` (`overflow:visible`); the hero still clips the screen.
- **Landing, after the arc (2026-12-20).** Linked names in the hero's lines no longer break across lines on wide screens (`.entity{white-space:nowrap}` above 900px), so "Lab" never sits alone. The moon's daytime ghost rides the sun's arc four and a half hours ahead of it (`placeDayMoon` in `sky/orb.ts`): only its lit part, at most 30% opaque, from mid-morning until it sets in the early afternoon, fainter when the phase is thin, and only on the landing.
- **Old site archived (2026-12-20).** The previous site (main at `3ba6b2e`) is copied into `archive/old-site/` to be read, not run: Astro builds only `src/pages`, `tsconfig.json` excludes `archive`, its dependencies are not installed. The runnable version is the git tag `old-site-final`.
- **Text-only zoom (2026-12-20).** Akishai's Safari zooms text only (the scene stayed pixel-identical while the type shrank), so the hero's column now has a 36vw floor beside its 29em width: smaller text gets longer lines instead of a narrow strip beside empty sky. Checked every page at 80% and 120% text size with `.shots/gh/tz.mjs`; the rest holds up, and widening the Projects index for big text only pushed its actions below the fold, so that stays as it was.
