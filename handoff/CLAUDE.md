# Lookout (akishai.com): working rules for Claude Code

This is Akishai's personal site. A finished design mockup already exists, and the job is to rebuild it as a production site that **looks and behaves exactly like it**. You are not here to redesign it.

## Sources of truth (in /handoff)
- `handoff/reference/index.html` is the visual and behavioural truth. Open it in Chrome to compare (the `?t=<hour>` URL parameter freezes the sky, for example `?t=12.5#/projects`). Its CSS and JS are split out for reading in `handoff/reference/extracted/`.
- `handoff/design.md` is the design system and the page-by-page spec. Read it fully before planning.
- `handoff/content.json` holds every word and link. Render all copy from it. Never retype copy into components.
- `handoff/tokens.json` holds the exact colours, sky keyframes, type, spacing, motion and breakpoints.
- `handoff/screenshots/` shows what each page must look like at each time of day and screen size.

If design.md and the reference disagree, follow the reference and tell Akishai.

## Rules
1. **Match the reference.** Before calling a page done, screenshot it at 1440×900, 1288×685 and 390×844, at `?t=6.8`, `12.5`, `18.83` and `23`. Compare against `handoff/screenshots/` and fix the differences.
2. **No new effects, no redesigns, no "improvements" to the look** unless Akishai asks. The style is elegant and never over the top. When unsure, do less.
3. **Text must always read.** Use the ink system in design.md §4. Never hard-code a text colour over the scene.
4. **Performance rules in design.md §11 are requirements:**
   - each scene layer is its own composited element
   - nothing animates off-screen or on a hidden page
   - no per-frame custom properties on large subtrees
   - only the current project's video plays
5. **Accessibility in design.md §10 is required:**
   - focus moves to the page `h1` on navigation
   - visible focus rings
   - reduced motion respected
   - real alt text
6. **No sideways scroll at any width.**
7. **Keep copy changes in `content.json`.** When Akishai asks for a wording change, edit the content file, not a component.
8. Work in small, reviewable steps and commit after each page or system.

## Open items
- Résumé PDF and X handle: the links are `#` placeholders. Ask Akishai for them.
