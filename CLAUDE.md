# Lookout (akishai.com): working rules for Claude Code

This is Akishai's personal site. A finished design mockup exists in `handoff/`, and the job is to keep the production site **looking and behaving exactly like it**. You are not here to redesign it.

## Sources of truth
- `handoff/reference/index.html` is the visual and behavioural truth. Open it in Chrome to compare (the `?t=<hour>` URL parameter freezes the sky, for example `?t=12.5#/projects`). Its CSS and JS are split out for reading in `handoff/reference/extracted/`.
- `handoff/design.md` (mirrored at `DESIGN.md`) is the design system and the page-by-page spec. Read it fully before planning.
- `src/content/content.json` holds every word and link. Render all copy from it. Never retype copy into components. (`handoff/content.json` is the original delivery and is not read by the build.)
- `handoff/tokens.json` holds the exact colours, sky keyframes, type, spacing, motion and breakpoints; `src/styles/tokens.css` is their CSS form.
- `handoff/screenshots/` shows what each page must look like at each time of day and screen size.
- `PLAN.md` records the stack decision, the repo layout, the module map and the verification protocol.

If design.md and the reference disagree, follow the reference and tell Akishai.

## Rules
1. **Match the reference.** Before calling a page done, screenshot it at 1440×900, 1288×685 and 390×844, at `?t=6.8`, `12.5`, `18.83` and `23` (`.claude/skills/impeccable/scripts/impeccable shot "http://localhost:4321/?t=12.5#/work" --viewport 1440x900`). Compare against `handoff/screenshots/` and fix the differences.
2. **No new effects, no redesigns, no "improvements" to the look** unless Akishai asks. The style is elegant and never over the top. When unsure, do less.
3. **Text must always read.** Use the ink system in design.md §4. Never hard-code a text colour over the scene.
4. **Performance rules in design.md §11 are requirements:**
   - each scene layer is its own composited element (`src/scripts/scene/layers.ts`)
   - nothing animates off-screen or on a hidden page
   - no per-frame custom properties on large subtrees
   - only the current project's video plays
5. **Accessibility in design.md §10 is required:**
   - focus moves to the page `h1` on navigation
   - visible focus rings
   - reduced motion respected
   - real alt text
6. **No sideways scroll at any width.**
7. **Keep copy changes in `src/content/content.json`.** When Akishai asks for a wording change, edit the content file, not a component.
8. Work in small, reviewable steps and commit after each page or system.

## Running
- `pnpm dev` → http://localhost:4321. `pnpm build` fetches the commit arc data (see `.env.example`) and builds to `dist/`.
- Scripts live in `src/scripts/` as plain TypeScript modules; `main.ts` is the boot order. Styles in `src/styles/`, one file per surface.
