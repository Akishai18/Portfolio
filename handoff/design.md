# Lookout: design system and build spec

Akishai's personal site, **akishai.com**. A Firewatch-style valley where the sky follows the visitor's clock, and each page is its own place in that valley. This document holds everything you need to rebuild it so it looks and behaves exactly like the reference.

- **Visual truth:** `reference/index.html` (open it in Chrome; it runs from the folder with `reference/media/`). If this document and the reference ever disagree, the reference wins, and flag the gap.
- **Copy truth:** `content.json`. Every word and link on the site lives there.
- **Exact values:** `tokens.json` (sky palettes, colours, type, spacing, motion) and `reference/extracted/styles.css` / `app.js` (the reference's own CSS and JS, split out for reading).
- **What it should look like:** `screenshots/`, covering every page at four times of day, at desktop, laptop and phone sizes, plus close-ups of the interactive pieces.

---

## 1. The idea

**One line:** a lookout tower in a valley. You arrive at the landing, then walk the valley to About (a lakeshore with a trailhead sign), Work (a gorge), Projects (a forest with prints hung on lines between the trees) and Milestones (inside the lookout's cab, looking out its windows).

**Audience:** recruiters and engineers. Recruiters should get who he is from the landing in seconds. Engineers click through for depth: drawers on Work, panels on Projects, the logbook on Milestones.

**Principles** (these decided every call in the mockup; use them for any call it doesn't cover):

1. **Elegant, never over the top.** The scene is atmosphere, not a toy. Motion is slow, rare and earned. When an effect felt "AI-designed" (glints, embers, sparkle trails, motes), it was removed.
2. **Scene and information in balance.** Text always reads. The scene frames the text and never competes with it.
3. **Consistent.** Each material (enamel signs, prints, paper notes, timber, glass) means one thing everywhere, and sizes and spacing repeat.
4. **The sky is the clock.** Colour comes from the real time of day, and every surface follows it.
5. **Restraint in copy.** Plain sentences, no closing full stops on the landing's five lines, numbers over adjectives.

---

## 2. Structure and routing

A single-page app with hash routes. Each page is a full-viewport scene with its own scroll container.

| Route | Page | Scene (SVG id in reference) | Trail colour |
|---|---|---|---|
| `#/` | Landing | `ridges`: mountain, lookout tower, valley | n/a |
| `#/about` | About | `meadow`: lakeshore, canoe, trailhead sign | n/a |
| `#/work` | Work | `gorge`: gorge with a trail | `#ff6b3d` |
| `#/projects` | Projects | `forest`: trees with clotheslines | `#4cc8e6` |
| `#/milestones` | Milestones | `cab`: inside the lookout cab | `#ffcb52` |

- **Page order:** home → about → work → projects → milestones. Direction of travel matters for the slide: moving forward pans right, moving back pans left.
- **Page change:** set `html[data-page]`, update `document.title`, move focus to the page `h1` (`tabindex="-1"`), set `aria-current` on the nav, close the contact menu, and pause the previous page's media.
- **Deep links** from landing words (`#ms-imc`, `#ms-deca`, `#ms-schulich`, `#ppd-signalm`, `#trail`, `#about`) route to the right page, scroll to the item and highlight it. On Milestones the window gets `.lit` and its sign swings.
- A dev override, `?t=<hour>` (for example `?t=18.8`), freezes the sky at a given time. Keep it; it's how every screenshot here was made.
- **Do not build** the legacy long-scroll page (`#descent`, hidden with `display:none` in the reference). It's left over from an earlier version and holds stale copy.

---

## 3. The sky system (time → palette)

The whole site's colour comes from the local time. The reference runs a WebGL canvas (`#sky`) for the gradient and orb, a 2D canvas for stars, and SVG for clouds and land. It then writes CSS custom properties on `:root` that every surface reads.

**Keyframes** (`tokens.json → sky.stops`, `sky.keys`). Hours, then phase:

`0 night · 4.6 night · 5.6 dawn · 6.8 sunrise · 9 morning · 11.75 noon · 14.25 afternoon · 16.75 golden · 18.6 dusk · 20.4 night · 24 night`

Each phase defines: `sky-zenith`, `sky-mid`, `sky-horizon`, `cloud`, `cloud-shade`, `orb`, `ridge-1…5`, `ground`, `lake`, `link`, plus `stars` (0–1) and `fog` (0–1).

**Blending between keyframes:**
- Ease the progress between two stops with smoothstep: `t = t*t*(3-2t)`.
- **Mix colours in OKLCH, taking the short way round the hue wheel**, so chroma holds instead of greying out between phases. The reference has `mixLCH` for this; port it exactly.
- For "earth" colours (signs, timber, painted wood): if the hue swing is more than a quarter turn, mix straight across in OKLab instead (`mixEarth`). This stops morning's brick passing through olive on its way to noon's green. Painted wood is also chroma-capped (`capC`) so it never looks like a screen.
- Derived values: `ink-muted = mix(INK, ground, .30)`, `ink-faint = mix(INK, ground, .40)`, `surface = mix(ground, #fff, .07)`.

**Modes** (from the ⌘K palette and the time button): **live**, the real local time and the default; **day cycle**, a slow loop through the day; and **jump to** sunrise (6.8), noon (12), afternoon (14.5), golden hour (17.2) or midnight (0), with "Back to now" returning to live.

**Sky furniture:**
- **Orb:** sun or moon, placed per page (`LANDS[page].orbX`).
- **Stars:** they fade in with `stars`.
- **Clouds:** far and near layers, which drift.
- **Commit arc:** on the landing (§6.1).

---

## 4. The ink system (text always reads)

Two inks: **light `#f4f1fb`** and **dark `#2b0b27`**.

- **Header and nav:** `--sky-ink` / `--sky-ink-bg` come from the sky at the top of the screen. `--sky-ink-bg` is `ground` when the ink is light and `#fff3ea` when it's dark. The nav sits on a glass pill: `background: color-mix(in srgb, var(--sky-ink-bg) 42%, transparent); backdrop-filter: blur(8px); border-radius: 12px`.
- **Per element, for anything marked `data-sky`** (the landing's lines): predict the sky colour behind that element by sampling the same gradient and orb maths as the shader at three x positions, and one or three y positions. Then pick whichever ink gives more contrast, with light favoured by 1.25×. Set `color` and `data-ink=light|dark`. Text shadows are ink-aware: a soft dark halo under light ink, a soft cream halo under dark ink.
- **Anything low in the scene** (below 62% of its height, over ridges or ground the maths can't see) does **not** guess. It sits on glass instead. The landing's link discs use the nav's material (`--sky-ink-bg` at 58% with an 8px blur, and `--sky-ink` for the icon), so the pair always reads.
- **The "Hey, I'm" greeting** keeps to the trail orange, moved only as far as the sky behind it needs: deeper on pale skies, lighter on dark ones, and never under 3.3:1.
- **Tablets and phones (≤900px) on Milestones:** the header sits on the cab's dark timber, so it always takes light ink.

---

## 5. Tokens

The full list is in `tokens.json`. These are the ones you'll use most.

**Fonts** (Google Fonts):

| Role | Family | Where |
|---|---|---|
| Poster | **League Gothic**, tracking `.03em`, uppercase | Page titles, the name, project and company names, window figures, posters |
| Sign / UI | **Jost** (300–800) | Nav, labels, chips, buttons, greetings, logbook rows, tooltips |
| Reading | **Newsreader** (opsz 6–72, 200–800, italics) | Every paragraph: bios, summaries, notes |
| Hand | **Nothing You Could Do** | "Hey, I'm", polaroid captions, paper-note names, "Logbook", "everything else, continued", "more to come" |

- **Worn texture:** page titles and the name carry a fractal-noise mask (`.worn`, `--wear`, mask-size 400px) that wears the poster type like old paint. It's subtle; keep it.
- **Type sizes** (from the reference):

| Element | Size |
|---|---|
| Landing name | `clamp(88px, min(13.6vw, 19vh), 206px)` |
| Work company names | `clamp(44px, 4.2vw, 60px) / .88` |
| Project names | `clamp(44px, 3.9vw, 58px) / .88` |
| Window figures | `clamp(46px, pane × .23, 86px) / .84` |
| About greeting | Jost 600 `clamp(30px, 2.9vw, 42px)` |
| About bio | Newsreader `clamp(16.5px, 1.28vw, 19px) / 1.5`, max 60ch |
| Work summary | Newsreader `18px / 1.52`, max 64ch |
| Project summary | Newsreader `16px / 1.52` |
| Window note | Newsreader `clamp(14.5px, 1.07vw, 17px) / 1.5` |
| Logbook row | Jost 500 `15px / 1.32` |
| Chips | Jost 500 `12.5px` |

**Colour constants:**

| Name | Value | Use |
|---|---|---|
| Rule / trail orange | `#ff6b3d` | Rules, active underline, hover rings, Work trail |
| Print paper | `#f3efe6` | Polaroids, paper notes, logbook |
| Lamp | `#ffcb52` | Tower windows, Milestones trail |
| Projects trail | `#4cc8e6` | |
| Stamp | `#ff8a2a` | |
| Light ink / dark ink | `#f4f1fb` / `#2b0b27` | |

**Space:** 4, 8, 12, 16, 24, 32, 48, 64, 96, 144. **Radii:** 3, 6, 10, 16. **Gutter:** `clamp(20px, 6vw, 120px)`. **Measure:** 62ch.

**Easing:** out `cubic-bezier(.16,1,.3,1)`; in-out `cubic-bezier(.65,0,.35,1)`; page pan `cubic-bezier(.62,0,.24,1)`; drawer `cubic-bezier(.33,1,.68,1)`. **Durations:** 120, 240, 480 and 900ms.

---

## 6. Pages

### 6.1 Landing (`#/`)

**Layout** (desktop): the hero block sits top left over the sky; the mountain, the lookout tower and the valley fill the scene. On short laptops (`max-height:820px` and `min-width:1101px`) the hero tightens. At ≤1100px the scene sits on top and the text below, scrolling.

**Hero block, top to bottom:**
1. **"Hey, I'm"** in hand font, `.43em` of the name, rotated −7°, with a stroke in its own colour and a mask that fades the left half. The colour comes from the ink rules (§4).
2. **AKISHAI** in poster type with the worn texture.
3. **A 2px rule** under the name, in trail orange mixed 45% toward `--hey-ink`.
4. **Five lines** from `content.json → landing.lines`, with no closing full stops. Named things are **entity links**: weight 500, a 1px underline in `--link`, and on hover or focus a **tooltip** (max 280px; `--surface` background; hairline border; radius 10; Jost 13px; bold title, then body; fades and rises 4px over 240ms). Clicking one deep-links (§2).
5. **Link discs:** GitHub, LinkedIn, Email, Résumé, X. Each is a 46px circle (42px on short screens and phones) in the nav glass, with a 19px icon. On hover the disc lifts 3px, gets a 1.5px orange ring, and its name appears under it on the same glass.

**Commit arc** (top right): the past year of GitHub contributions as stars along an arc, one per day, brighter for more commits. It has month labels (Jan…Dec), a total ("1,536 commits", with the GitHub mark), a "Today" marker at the end, a tooltip on hover ("Jul 3: 3 commits"), and a caption: "A year of commits, one star per day. Brighter days had more." The total is shown on the landing only. **In the real build, fetch this at build time** from the GitHub GraphQL `contributionsCollection` for `Akishai18`, using a token in CI, and bake it into the page. Rebuild on a schedule.

**Scene life**, quiet and occasional:
- chimney smoke from the tower (slow drift)
- a pair of hawks that sometimes glide in, circle and leave
- water glints
- lit tower windows and a glow at night

Nothing else moves.

### 6.2 About (`#/about`)

**Left column:**
1. **Greeting:** "Hey, I'm Akishai" (Jost 600).
2. **Bio:** Newsreader, max 60ch.
3. **Notes:** four rows, a label (Jost, small) and a value (Newsreader), separated by hairlines. The rows are Now, Building, Previously and Exploring.
4. **Say hello:** a heading, a one-line lead, then the email large with a **copy icon** that turns into a tick on copy (no "Copy" word), then a small row of links.

**Right: the Trailhead sign.** A timber kiosk planted on the lakeshore:
- **Header board:** "TRAILHEAD / ELEV. 1,540 M".
- **"Lately":** a grid of polaroids. One large ("That's me", Golden Gate) and four small (Hack the North, YC, Adobe, Yerba Buena), each with a handwritten caption. Clicking a polaroid opens it larger with a fuller caption.
- **"Trails from here →":** three posters (Work, Projects, Milestones), each drawn as a little scene with its stop count (5, 4, 5). They link to the pages.

**The sign must stand on the bank at every size.**
- Its posts go 3–5px into the ground at the sign's x position. The ground line is a function in the reference (`LANDS.about.ground`).
- Size the sign to the space between the content and the bank, then translate it down so it seats on the ground.
- If the window is too short, the page scrolls, and the land tilts with the scroll (transition off) so the posts stay planted.
- Check it at many sizes and on live resize; the reference was audited at 17.

**Scene:** a canoe glides across the lake when you arrive.

### 6.3 Work (`#/work`)

**Left index:** company names, each with a year on the right: AMD shows "Next", then Quantified Health 2026, Nvestiv 2025, North P&D 2025 and Shoichet Lab 2024. The current entry is marked, and clicking jumps to it.

**Each role:**
1. **Name** (poster) and **role** (Jost).
2. **Meta line:** an **enamel plate** logo in the brand colour (see `content.json`), then dates, location and a short descriptor.
3. **Summary:** Newsreader 18px.
4. **Foot:** tech chips, plus a **"What I did ⌄"** button (6px radius, current colour at 11%).
5. **Drawer:** an optional lede paragraph (Newsreader 17px), then bullets.

**AMD** is "Incoming, Winter 2027 · Toronto", with no drawer.

**Drawer motion:**
- Height animates over 480ms with `cubic-bezier(.33,1,.68,1)` via the Web Animations API, from the current height so it can reverse mid-way.
- The page scroll glides in step so the content stays in view.
- The label crossfades between "What I did" and "Less", and the chevron flips.

**Scene:** a gorge, with the trail running through it.

### 6.4 Projects (`#/projects`)

**Left index** (sticky): Squawk, SignalM, Apollo and **Also built**, each with a small thumbnail (46×27, framed like a print). Also built's thumbnail is a 2×2 contact sheet of four of the small projects. The current section is marked.

**Each main project is a row:** print on the left, text on the right. The grid is `52fr · 3.5fr gap · 44.5fr`.

**The print:**
- A polaroid in print paper (10px border, 40px bottom), with a handwritten caption.
- It hangs from a **line strung between two trees** by a clothespin, rotated slightly.
- **The current project's print plays its video** (Squawk and SignalM have mp4s); the others pause.
- Clicking the print opens the project panel.

**The text column:**
1. **Name** (poster), with an animated **mark** beside it: a tiny radar sweep for Squawk, a scrolling regime chart for SignalM, candles for Apollo. The marks run only on Projects, at 30fps.
2. **Subtitle.**
3. **Summary:** about 65 words, Newsreader 16px.
4. **Three figure tiles:** poster `clamp(34px, 2.9vw, 44px)` over a 12.5px caption. They wrap to a second row when there isn't room.
5. **Chips.**
6. **Actions:** **"What I built →"**, which opens the panel (the same one the print opens), plus **GitHub** and **Live site** links with icons.

**The project panel** is a dialog sheet, `min(940px, 100%)`, that scrolls inside itself:
- **Top:** the video or photo, then the poster title and a tagline.
- **Body, two columns:**
  - **Left:** the summary, then "What I built" with an intro paragraph and bullets marked by a small orange dash. They're not numbered, because they aren't steps.
  - **Right (212px, sticky):** the three figures stacked, then "Built with" chips, then links. The left column keeps the summary and "What I built" together even when the right column is taller (`grid-template-rows: auto 1fr`).
- **Narrow (container ≤640px):** one column, with the figures between the summary and "What I built".
- Escape or the close button closes it, and focus returns to whatever opened it.

**Also built:**
- A poster title, the same style and size as the project names.
- **Seven paper notes** hung on lines, **three, three, then one centred** (the same size, not stretched).
- **Each note:** a taped screenshot (16:10), the name in hand font, a one or two-sentence description, and a **GitHub** link.
- No panels for these. On phones the notes stack full-width.

### 6.5 Milestones (`#/milestones`)

**Inside the lookout cab:**
- **Four window panes** with timber mullions. The valley and live sky show through the glass.
- **Each pane holds one milestone:**
  1. a big poster figure ("1ST", "TOP 7%", "WON", "$220K+") with a small line under it
  2. a title (Jost)
  3. a note (Newsreader)
  4. an **enamel sign** on the sill: org and year in the brand colour, Jost `clamp(13.5px, 1.02vw, 16px)`, padding 8/18
- The signs tilt slightly and **swing** when the pane is lit (1.6s).
- The order is DECA, IMC, Hack the North, scholarships.

**Below the windows: the desk with an open logbook:**
- Paper pages headed in hand font ("Logbook" / "everything else, continued").
- **Left page:** Competitions. **Right page:** Scholarships and honours, then Programs and research.
- Each row: a title (Jost 500 15px), a detail line under it, and a value on the right (poster 21px).
- Rows are ordered most important first. The logbook holds **everything**, including the four in the windows.
- "more to come" in hand font, and a pencil lying beside the book.

On tablets and phones the panes stack one per row.

---

## 7. Global components

**Header:**
- **Left:** the brand, a small tower glyph.
- **Right:** the nav glass pill: About, Work, Projects, Milestones, Contact ▾. The current page is underlined in trail orange.
- **Time button:** shows the orb icon, the time and the phase name ("6:50 PM Dusk").
- **⌘K button.**
- On phones the nav wraps under the brand and the phase name hides.

**Contact menu:** a dropdown card listing LinkedIn, GitHub, Résumé PDF, X and Email (with copy). Its items stay light on their dark card at any hour.

**⌘K command palette:** filterable, with these commands: Go to About / Work / Projects / Milestones, Say hello, Copy email address (C), Switch to real time, Switch to day cycle, Jump to sunrise / noon / afternoon / golden hour / midnight, and Back to now.

**Cursor:**
- A native SVG cursor, a small "blaze" arrow in chalk white `#fbf7ee`.
- Over anything clickable, the same arrow tinted to the page's trail colour.
- Set it with `cursor: url(...) 4 3, auto` through `--cur` and `--cur-hot`. No custom-drawn cursor element, and no click effect.

**Depth (pointer parallax):**
- Scene layers shift with the pointer: up to **12px horizontally and 4px vertically**, scaled by each layer's depth.
- The near bank (depth ≥ .85) stays still.
- It only runs when the page has settled after a slide, and never on touch.
- **Implement it as a transform on each layer.** Never use a custom property on a group of many children: that forces the browser to restyle the whole group every frame.

**Page transition:**
- **Wide screens:** the valley **pans** 1400ms with `cubic-bezier(.62,0,.24,1)`. Near layers travel further than far ones (parallax), so trees and rocks leave the screen like a walker passing them.
- **≤1100px, or with reduced motion:** a 420ms crossfade.
- During the slide, everything else rests: the smoke, the marks, and no restyling of hidden pages.

**Scroll past the end** (a trial feature, kept):
- At the end of a page, a deliberate further scroll moves to the next page. The push must be 260px of wheel, start fresh after 220ms of quiet, and resets if you let go for 480ms.
- A small tag shows "Keep scrolling for Work" with a bar filling in the trail colour.
- Milestones is the end. It's off at ≤900px and whenever a dialog or the contact menu is open.

**Copy to clipboard:** the icon swaps to a tick and announces it to screen readers (an `aria-live` region).

---

## 8. Motion rules

- Motion answers the visitor: opening, expanding, arriving. Ambient motion is slow, small and occasional.
- **On page load:** the hero assembles once. The links fade up 700ms after a 1.66s delay.
- **Things that swing,** such as a sign when its window lights or a note when you arrive at Also built, swing once with a spring and settle.
- **Hover:** a lift of 2–3px, a colour or ring change, 240ms. Never scale-pop.
- **Reduced motion:** no pan, no depth, no swings, no drifting. Crossfades only.

## 9. Responsive

| Breakpoint | Change |
|---|---|
| ≥1101px | Full scene layout; page pan |
| `max-height:820px` and `min-width:1101px` | Short laptop: tighter hero, smaller link discs, index subtitles hidden |
| ≤1100px | Crossfade instead of pan; the landing stacks scene over text |
| 901–1180px | Also built uses smaller type inside the notes |
| ≤900px | Phone layout: single column, the Projects index hidden, notes and panes stacked, scroll-past-end off, the Milestones header gets light ink |
| ≤700px / ≤560px | Smaller discs; tighter nav |
| `min-aspect-ratio: 2/1` and ≥1101px | Very wide windows: the hero sits a little higher |

Every page must have **no sideways scroll at any width**. Mid-size screens once had a pencil poking out on Milestones; clip it.

## 10. Accessibility

- Semantic headings: one `h1` per page, which takes focus on arrival.
- Nav uses `aria-current`. Prints and polaroids are `role="button"` with `tabindex="0"`. Tooltips are `role="tooltip"` and appear on focus too.
- Every image has real alt text (it's in `content.json`).
- Focus is visible everywhere: a 2px ring with a 3px offset.
- `prefers-reduced-motion` and `forced-colors` are honoured.
- Body text is at least 4.5:1 against its actual background. The ink system exists to guarantee this; don't hard-code a text colour over the scene.

## 11. Performance (requirements, not suggestions)

The mockup taught these the hard way:

1. **GPU-layer the scene.** Each depth layer of each land must be its own composited element: a separate `<svg>` or `<div>` with `will-change: transform` while animating. The pan and the depth effect then move layers without repainting. In the mockup, the layers are `<g>` inside one big SVG, so every move repaints the scene. That's the main remaining source of jank, and the reason for the rebuild.
2. **Nothing draws that can't be seen.** Pause CSS animations on anything off-screen or inside a hidden page (an `IntersectionObserver` plus `animation-play-state`). Stop `requestAnimationFrame` loops when their page isn't showing; poll at most every 400ms to restart.
3. **Throttle what's slow by nature.** Use 30fps for the smoke and the project marks, and hold them still during page slides.
4. **No per-frame custom properties on big subtrees.** Write `transform` directly, or register the property with `@property { inherits: false }`.
5. **Only the current project's video plays.** Preload `metadata` until it's current.
6. **Images:** WebP, sized for their display (2× at most). Lazy-load them, then prefetch the inner pages' images during idle time after the landing settles.
7. **Budgets:**
   - 60fps page pans on a mid-range laptop
   - idle main-thread work near zero on inner pages
   - LCP under 2.5s on 4G
   - landing JS under 150KB gzipped, excluding the scene data

## 12. Don't carry over

- `#descent`, the old long-scroll page: hidden in the reference, with stale copy.
- The old "Tower setting A/B" toggle (already removed from the palette).
- The mockup's build scaffolding: the patch scripts and `index_test.html`.
- NutriScan's old story panel (removed). The small projects have no panels.

## 13. Open items

These were left for you to finish with Akishai:

- **Résumé PDF:** the link is `#` on the landing discs, the About links and the contact menu.
- **X handle:** also `#` in the same three places.
- Everything else is final as of this package.
