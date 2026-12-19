# akishai.com

A lookout tower in a valley whose sky follows the visitor's clock. Each page is a place in the same valley: the landing, a lakeshore with a trailhead sign (About), a gorge (Work), a forest with prints hung between the trees (Projects) and the inside of the lookout's cab (Milestones).

Built from the design handoff in [`handoff/`](handoff/) (`design.md` is the spec, `reference/index.html` the mockup, `screenshots/` the targets). `CLAUDE.md` holds the working rules; `PLAN.md` the stack decision, module map and verification protocol.

## Stack

Astro 6 (static output), TypeScript, plain CSS from the design tokens, no UI framework. The interactive layer is vanilla TS modules under `src/scripts/`; `main.ts` is the boot order. Hosted on Vercel.

## Run

```sh
pnpm install
pnpm dev        # http://localhost:4321  (append ?t=<hour> to freeze the sky, e.g. /?t=18.8#/projects)
pnpm build      # fetches the commit-arc data, then builds to dist/
pnpm preview
```

Requires Node ≥ 22.12 and pnpm (`corepack enable` picks the pinned version).

## Content

Every word and link lives in [`src/content/content.json`](src/content/content.json). Wording changes are edits to that file only; the build renders it.

## The commit arc

The landing draws the past year of GitHub contributions as stars along an arc. `scripts/fetch-contributions.mjs` runs before every build and writes `src/data/contributions.json` from, in order: GitHub GraphQL (when `GITHUB_TOKEN` is set, see `.env.example`), the public profile calendar, the committed file, a seeded sample. To keep it current, `.github/workflows/rebuild.yml` pings a Vercel deploy hook nightly once the `VERCEL_DEPLOY_HOOK` secret exists in this repo's Actions settings.

## Verify against the reference

```sh
pnpm dev
pnpm verify                          # every page × desktop/laptop/phone × sunrise/noon/dusk/night + the interactive details
pnpm verify --only phone --times noon --no-details
```

Screenshots land in `.shots/` (gitignored); compare them with `handoff/screenshots/`. The script also fails on any sideways scroll or console error. It drives the installed Google Chrome through `playwright-core`, so no browser download is needed.

## Layout of the code

```
src/content/content.json   copy
src/data/contributions.json commit-arc data (generated)
src/layouts/Layout.astro   head, fonts, meta
src/pages/index.astro      the single document: header, scene, landing, four pages, dialogs, palette
src/components/            one component per surface; icons/ and logos/
src/styles/                one sheet per surface, imported by index.css
src/scripts/
  state.ts bus.ts color.ts ink.ts router.ts depth.ts main.ts
  sky/     palette, WebGL shader, stars + commit arc, sun and moon, time modes
  scene/   layers.ts (the composited layer host), ridges/ (landing), gorge, forest, meadow, cab
  pages/   fit (the land makes room for the words), work, projects, milestones
  ui/      drawers, story panel, print viewer, ⌘K, contact menu, copy, cursor, scroll-past-end, marks, posters
```

## Performance notes

Each land is a `<div class="land">` holding one `<svg class="layer">` per depth. The page pan writes `translate`/`opacity` per layer and the pointer parallax writes `transform` per layer, so neither repaints the scene; `will-change` is held only while a land moves. Ambient loops (smoke, birds, canoe, project marks) idle when their page is hidden, and only the current project's video plays. The landing ships ~52 KB of gzipped JS and ~20 KB of CSS.
