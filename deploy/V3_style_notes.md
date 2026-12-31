# V3 style notes: what https://anubi.io/ looks and moves like

Studied on 2026-12-31 with one headless Chrome (1280x800 and 390x844): screenshots in `check/anubi/` (`d_*.png` desktop, `m_*.png` mobile), computed styles in `check/anubi/info_d.json`, network list in `check/anubi/requests.txt`, probe script `deploy/anubi_probe.mjs`. I only read styles and looked at screenshots. No image, video, font file, logo or code was copied.

## Look
- **Colour.** Warm paper white, not pure white: page `#fcfcfc` / paper `#fcfcfa`. Ink `#131313` (text `#0f0f0f`). Muted text `#62625c` and `#4d4d4d`. Light greys `#eaeaea`, `#cfcfcf`. One strong blue `#175ecc` for an active word. Accents appear only in hand-drawn marks: blue loop, yellow stroke, orange curl, purple asterisks.
- **Type.** Three families.
  - Body, nav, headings: Bricolage Grotesque (variable 200-800). Body 16px/400, nav 15px/500 with -0.025em tracking, section headings 36-40px/400 with -0.02em, small intro 11px/450.
  - Big display words ("Direzione e Produzione Creativa" 82px, list tabs 50px): Epilogue, weight 500-900, very tight tracking (-0.07em), line height 1.08. The "ANUBI" wordmark is an extra-wide heavy black logotype.
  - Captions and counters: IBM Plex Mono 13px / 400-600 ("Oltre i progetti", "03 / 06", "Scorri per vedere i progetti").
  - No uppercase transforms on text. Sentence case, tight tracking.
- **Layout.** Page width 88% (90% tablet, 100% with 16px padding on mobile), gutter `clamp(24px,3.2vw,64px)`. Header height 88px. Big empty areas, content hung on a loose grid, a lot of white space. Radius 0.875rem (14px) to 16px on panels, 999px on pills.
- **Header.** A floating white pill (rounded 999px, soft diffuse shadow) with logo and name on the left, links Home / Code / Lab / Work, and a grey pill button with a white round arrow chip ("Contattaci ↗"). The active link has a grey pill background.
- **Hero.** Giant black wordmark in the middle. Around it about 13 small photo cards, each tilted a few degrees, with soft long shadows, floating in a ring. Hand-drawn marks cross the wordmark: a blue ellipse, a yellow stroke, an orange loop, purple asterisks. Tiny grey tagline under it. Bottom-left a two-line statement in two greys.
- **Featured block ("In Evidenza").** Heading left, mono link right. Large project images, one in focus with big caption under it (Epilogue/Bricolage ~40px). A mono counter "03 ——— 06" bottom-left with a drawn stroke, "Scorri per vedere i progetti ↓" bottom-right.
- **Cookie panel.** White rounded box, bottom right, underlined text buttons.

## Motion
- **Images in the featured block are WebGL planes** (two canvases found: 620x504 and 300x150). They bend like a curved sheet and tilt in perspective as you scroll, and the next one slides in from the right. No GSAP, three.js, Lenis global on `window`; the code is inside Next.js chunks.
- **Hero cards** float and react to the pointer (parallax, slight tilt).
- **Hand-drawn strokes** draw themselves in and sit between sections as dividers (orange curl at the start of the intro line).
- **Scroll.** Native scroll with smooth easing on the featured block. Counter and mono labels change with the active slide.
- **Text.** Headings come in as lines sliding up from a mask; links get a pill background on hover.
- **Page transitions.** Next.js routes (Home, Code, Lab, Work, Contact) load as JSON; the page swaps with a short fade. Cursor is the normal cursor (`cursor:auto`; a `--cursorColor:#666` variable exists).

## Tech seen
Next.js (pages router), Google Tag Manager and an ads SDK (not used by us), fonts via `next/font`: Bricolage Grotesque, Epilogue, IBM Plex Mono.

## What I take for the archive (my own drawing and code)
- Paper background, ink text, one blue, accents only as hand-drawn marks.
- Floating pill header and a floating pill trail control.
- Epilogue for display, Bricolage Grotesque for body, IBM Plex Mono for captions (all SIL OFL, served from `site/vendor/fonts/`).
- Hero: giant "2026" wordmark, tilted floating cards (real events), my own scribbles (blue loop, yellow stroke, orange curl, purple asterisks).
- Words slide up from a mask. Soft 0.9 s ease-out. Pill hovers with a white arrow chip.
- Rounded white panels with long soft shadows for the card, stats and guide.
- The trail stays: ink dotted path, yellow highlighter where the traveller has walked, flat-colour traveller.

## What I do not copy
Photos, logo, wordmark, copy text, WebGL curved planes (needs three.js and shaders; skipped to stay light, noted as untested/omitted), cookie panel, analytics.
