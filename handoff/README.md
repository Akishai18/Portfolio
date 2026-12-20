# Lookout handoff package

Everything needed to build **akishai.com** from the finished design mockup.

## What's in here

| Path | What it is |
|---|---|
| `design.md` | The design system and build spec: concept, routing, sky and ink systems, tokens, every page, global components, motion, responsive, accessibility, performance |
| `content.json` | All copy and links, page by page, including tooltips, alt text, logbook rows and project details |
| `tokens.json` | Exact values: sky keyframes by hour, colour constants, brand colours, fonts, type scale, spacing, radii, motion, breakpoints |
| `CLAUDE.md` | Working rules for Claude Code; this goes in the repo root |
| `reference/index.html` | The finished mockup. Open it in Chrome; it runs from this folder |
| `reference/media/` | All images and videos (17 files, already compressed) |
| `reference/extracted/` | The mockup's CSS (`styles.css`), JS (`app.js`) and markup (`markup.html`) split out for reading, plus company logos (`logos/`) |
| `screenshots/` | The visual target: every page at sunrise, noon, dusk and night (1440×900); laptop (1288×685) and phone (390×844); close-ups of drawers, panels, menus and hovers |

**Tip:** to see the reference at any hour, open `reference/index.html?t=18.8#/projects` (any hour from 0 to 24, any page).

## Suggested build plan

1. **Scaffold:** Astro and TypeScript, no UI framework (the scene is hand-written SVG, canvas and WebGL, and a framework would only get in the way). Static output, deployed on Vercel at akishai.com.
2. **Foundations:** tokens as CSS custom properties, fonts, `content.json` loading, hash router with page focus management.
3. **Sky engine:** time-to-palette blending (OKLCH), the WebGL sky, stars, orb and clouds, the modes and the `?t=` override, then the ink system.
4. **Scenes:** each land's layers as separate composited elements, then the page pan and the depth effect.
5. **Pages, one at a time,** checked against the screenshots after each: landing (with the commit arc fetched at build time), About (the planted sign), Work (drawers), Projects (prints, lines, panel, Also built), Milestones (cab, signs, logbook).
6. **Global pieces:** nav, time button, ⌘K palette, contact menu, cursor, scroll-past-end, copy-to-clipboard.
7. **Polish:** responsive at every breakpoint, accessibility, the performance budgets in design.md §11, Lighthouse, then deploy.

## Done means

- Each page matches its screenshots at the four times and three sizes.
- No sideways scroll anywhere.
- Text reads at every hour.
- The page pan is smooth (60fps) on a normal laptop.
- Keyboard and screen-reader users can reach everything.
- All copy comes from `content.json`.

## Still to fill in

- Résumé PDF and X handle (currently `#`).

## Kickoff prompt for Claude Code

Paste this as your first message, from the repo root, with this folder at `./handoff` and `CLAUDE.md` copied to the root:

> Read CLAUDE.md, then handoff/README.md and all of handoff/design.md. Open handoff/reference/index.html and look through handoff/screenshots/ so you know exactly what we're building. Don't write code yet. Give me a build plan following the suggested order in the README: the stack, the project structure, how you'll split each scene into composited layers, and how you'll check each page against the screenshots. Flag anything in the reference you think will be hard to reproduce exactly.
