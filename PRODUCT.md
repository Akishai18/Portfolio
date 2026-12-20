# Product

<!-- impeccable:product-schema 1 -->

Derived from the design handoff (`handoff/design.md`, `handoff/content.json`) and the existing live site, not from a fresh interview. Facts marked (handoff) come from the package Akishai approved.

## Platform

web

## Stack

Astro 6, static output, TypeScript, no UI framework; plain CSS with custom properties; pnpm; deployed on Vercel at akishai.com. Chosen after a fresh evaluation recorded in `PLAN.md §1`.

## Users

- **Recruiters and hiring managers** (handoff): they should get who Akishai is from the landing in seconds, without clicking.
- **Engineers** (handoff): they click through for depth: drawers on Work, panels on Projects, the logbook on Milestones.

## Product Purpose

A personal site that presents Akishai Sabaratnasarma, a Software Engineering student at the University of Waterloo, incoming ML/AI Engineer Intern at AMD, builder of SignalM, Squawk and Apollo, with competition and research milestones. Success: a recruiter understands the headline in one viewport; an engineer finds the depth and the links (GitHub, live sites, résumé) within one click.

## Positioning

"A lookout tower in a valley whose sky follows the visitor's clock." Each page is a place in the same valley; colour comes from the real local time; the scene frames the text and never competes with it. Content is plain, numeric and specific (numbers over adjectives).

## Operating Context

Single-page app with hash routes (`#/`, `#/about`, `#/work`, `#/projects`, `#/milestones`). Visitors arrive from LinkedIn, GitHub, résumés and search. Desktop (1440×900, 1288×685) and phone (390×844) are the reference sizes. A `?t=<hour>` override freezes the sky for review.

## Capabilities and Constraints

- Every word and link lives in `src/content/content.json`; the build renders it.
- The commit arc is real GitHub contribution data baked in at build time, refreshed nightly.
- Performance budgets (design.md §11): 60 fps page pans on a mid-range laptop, idle main thread near zero on inner pages, LCP under 2.5 s on 4G, landing JS under 150 KB gzipped excluding scene data.
- No sideways scroll at any width.
- Open: the résumé PDF and the X handle are placeholders in the handoff; the build wires the live site's `/resume.pdf` and `https://x.com/Akishai_S` pending confirmation.

## Brand Commitments

- Name: Akishai. Domain: akishai.com. Brand mark: a small lookout tower glyph with a lit window.
- Fonts (handoff): League Gothic (poster), Jost (sign/UI), Newsreader (reading), Nothing You Could Do (hand).
- Colour constants (handoff): trail orange `#ff6b3d`, print paper `#f3efe6`, lamp `#ffcb52`, projects trail `#4cc8e6`, light ink `#f4f1fb`, dark ink `#2b0b27`.
- Voice (handoff): quiet, outdoorsy, exact; plain sentences; no closing full stops on the landing's five lines.

## Evidence on Hand

- Real project media: `public/media/` (Squawk and SignalM screen recordings, Apollo screenshot, seven small-project screenshots, five photos).
- Employer logos as inline SVG (AMD, Quantified Health, Nvestiv, North P&D) and the U of T crest mask.
- Figures and claims as written in `content.json` (e.g. 86% out-of-sample accuracy, 0.16 WER, 1st at DECA ICDC 2025). Do not add claims not present there.
- No testimonials, press quotes or customer logos exist; none should be invented.

## Product Principles

1. Elegant, never over the top: motion is slow, rare and earned.
2. Scene and information in balance: text always reads.
3. Consistent materials: each material means one thing everywhere.
4. The sky is the clock.
5. Restraint in copy.

## Accessibility & Inclusion

Semantic headings, one `h1` per page that takes focus on arrival; `aria-current` nav; tooltips on focus; real alt text; 2 px focus ring with 3 px offset; `prefers-reduced-motion` and `forced-colors` honoured; body text ≥ 4.5:1 against its actual background via the ink system.
