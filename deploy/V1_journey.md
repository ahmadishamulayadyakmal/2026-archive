# V1 Journey redesign

Live: https://archive-2026-lovat.vercel.app (commit 907079d, Vercel deploy served the new site, HTTP 200)

## Design
- The year is a winding trail. A traveller walks along it as you scroll. The walked part of the path is drawn as you go.
- 12 months are regions. Sky changes by season. Parallax layers move at different speeds.
- 28 events from `site/data.json` are 28 landmarks. Category sets the landmark type: forge (research), camp (code), scroll (language), camera (photo), film (video).
- Quiet months are shown as 6 fog patches. No invented events.
- Click, tap or Enter on a landmark opens a detail card. Esc closes it and focus returns to the landmark. Next/prev buttons walk the trail.
- Stats are a journey log. The Gemini "Ask my 2026" box is kept as a guide NPC. The key stays in sessionStorage only.
- `prefers-reduced-motion`: 0 running animations. The map is static and every landmark and card still works.
- No libraries. SVG + CSS + vanilla JS. References: `deploy/V1_references.md`.

## Tests (headless Chrome via CDP, `deploy/v1_test.mjs`)
- Local raw output: `deploy/v1_test_local.txt`. Live raw output: `deploy/v1_test_live.txt`.
- Widths 320, 768, 1280 and reduced-motion at 320 and 1280: all PASS on local and live.
  Checks: 28 landmarks, load state hidden, no horizontal scroll, 6 fog patches, all 28 open a card, Enter/Esc keyboard, next/prev, 0 console errors.
- Frame timing during a 4 s scroll (live): 320 px avg 4.17 ms, p95 4.3 ms, max 4.6 ms, 0 frames over 20 ms, 0 long tasks. 768 and 1280 px are the same within 0.1 ms. Headless Chrome uses a fixed frame clock, so treat this as rough.
- `deploy/cold_test.mjs` on live, 5 runs, 4x CPU throttle, cache off, 320 and 1280: all 10 checks OK, 28 events, 0 errors (`deploy/cold_v1.txt`).
- Privacy grep (R9000P, C:\Users, email patterns) on site/, README.md and V1_references.md: 0 hits.
- Screenshots: `site/screens/journey-*.png`.

## Not tested
- Real phones, screen readers, Safari and Firefox.
- Gemini box with a real key.
- Real GPU frame rate. No screen recording or GIF made.

## Fix round 1 (after independent check `check/journey_check.md`)
1. HIGH Gemini CORS: dropped the `Api-Revision` header and the Interactions endpoint. Now `POST https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent` with only `Content-Type` and `x-goog-api-key`. Proof: `curl.exe -X OPTIONS` with `Origin: https://archive-2026-lovat.vercel.app` and `Access-Control-Request-Headers: content-type,x-goog-api-key` returned HTTP 200 with `Access-Control-Allow-Origin` for that origin and `Access-Control-Allow-Headers: content-type,x-goog-api-key`. A POST with a bad key from the live page returns a readable message ("The API key was not accepted...") plus the pre-written summary. Errors 429 and others also map to short messages. The browser still logs one network line for the HTTP 400, which cannot be avoided.
2. 320 px: month signs now sit above the traveller (`.stop.sign{z-index:4}`). Test checks all 14 signs are topmost at their centre.
3. 320 px: fog labels are centred on the screen and wrap. All 6 are inside 34..286 px.
4. 1280 px: from 1000 px wide the card is a low bar (max 30vh). Landmark and traveller stay above it (card top 539 of 800 px).
5. `Source:` lines now show short labels such as "git log: alloy-alchemist". Changed in `data/archive.json`, `site/data.json`, `site/data.js` (script `deploy/clean_sources.mjs`). 0 drive paths left. Titles, dates and text are unchanged.

Tests: `deploy/v1_fix_test.mjs` (local and live: `deploy/v1_fix_live.txt`, ALL PASS), `deploy/v1_test_fix1_local.txt`, `deploy/v1_test_fix1_live.txt`, `deploy/cold_v1_fix1.txt`. Screenshots: `site/screens/fix-*.png`.

Still not tested: a real working Gemini key (model name `gemini-2.5-flash` not confirmed with a key; I could not read the models page), real phones, screen readers, Safari, Firefox.

## Round 2: realistic traveller
Owner ask: more realistic, softer, less stiff; outside GitHub libraries allowed.

What changed (commit 22a8194):
- **Rigged walker.** The traveller is now an SVG with joints: hip, knee, shoulder, elbow, two legs, two arms, backpack, hat, staff with lantern, ground shadow. JS sets the joint angles each frame from a walk phase.
- **Stride follows distance.** Phase advances with distance walked, so slow scroll gives small slow steps and fast scroll gives a full stride. Step size (amplitude) eases with speed.
- **Body language.** Body bob (twice per stride), forward lean that grows with speed and with how much the trail bends, arm counter-swing, knee bend in the swing phase.
- **Faces the way it walks.** The sprite turns smoothly (eased scaleX, no flip). Walking back up turns it around.
- **Idle.** When it stops, limbs relax and the body breathes (CSS, 3.8 s loop). No JS runs while idle.
- **Soft motion.** A critically damped spring (stiffness 5.5/s) follows the scroll position, so the traveller speeds up and slows down gently and never snaps. Walked trail, landmark "seen" state and HUD follow the traveller, not the raw scroll. Sky and parallax still follow scroll.
- **Soft easing.** Landmark reveal 0.9 s ease-out (no bounce), hover scale 0.45 s, card rises with a small scale-in 0.55 s.
- **Reduced motion.** Static traveller (pose 0, no spring, no breathing, 0 running animations). Jumps only when a landmark is opened.
- **No external lib.** Considered lottie-web, Rive, GSAP and Lenis. Skipped: a rigged SVG driven by a spring gives the same result with 0 KB added JS and no licence risk. Lenis would also hijack native scroll, which hurts keyboard and touch. `site/vendor/` is not needed. Page JS is the same `app.js` (about 28 KB raw). Credits are in `README.md`.
- README Google AI section corrected to the round 1 endpoint and model.

Tests (headless Chrome via CDP; `deploy/v1_r2_test.mjs`, local `deploy/v1_r2_local.txt`, live `deploy/v1_r2_live.txt`):
- Jump scroll of 1500 px: traveller travels about 880 px (320) / 1014 px (1280) over 5 s, never snaps (1280: max step 9 px per frame), 166-288 distinct leg poses, ease-in (first 80 ms of motion 108 px, a later 80 ms 158 px), ends in idle.
- 320 px, CPU 4x, steady scroll 5 s: 417 frames, avg 12.0 ms, p50 12.5, p95 16.8, max 25 ms, 0 frames over 33 ms. A 1500 px jump at CPU 4x gives one stall of about 290 ms (layout of the scroll jump).
- 1280 px, CPU 1x: avg 4.2 ms, p95 4.3 ms.
- Reduced motion: 0 running animations, no idle breathing, 0 console errors.
- Full suite (28 landmarks open cards, keyboard, 320/768/1280, reduced): ALL PASS local (`v1_test_r2_local.txt`) and live (`v1_test_r2_live.txt`). Round 1 fix test: ALL PASS. `cold_test.mjs` live, 5 runs: ALL OK (`cold_v1_r2.txt`).
- Screenshots: `site/screens/r2-*.png`.

Not tested: real phones, screen readers, Safari, Firefox; real GPU; how the walk looks to a human eye in motion (only measured numerically and in still frames); Gemini with a real key.

## Round 3: anubi.io style
Owner ask: follow the style of https://anubi.io/. Study notes: `deploy/V3_style_notes.md` (colours, fonts, grid, motion, what is and is not taken). Study material: `check/anubi/` (screenshots d_*.png at 1280, m_*.png at 390, computed styles `info_d.json`, `requests.txt`), script `deploy/anubi_probe.mjs`. Commit b652cc8.

What changed:
- **Look.** Dark night map is gone. Warm paper page (`#fcfcfa`), ink text, one blue, accents only as hand-drawn marks (blue loop, yellow stroke, orange curl, purple asterisks, drawn by me as SVG).
- **Type.** Epilogue (big numbers and titles), Bricolage Grotesque (body), IBM Plex Mono (captions). All SIL OFL, local in `site/vendor/fonts/` with licence files (126 KB total). No Google CDN.
- **Header.** Floating white pill with brand, links and a grey "Ask" pill with a round arrow chip that turns on hover. The trail controls (Prev / counter / Next) are a floating pill too.
- **Hero.** Giant "2026" wordmark, tilted floating cards that show 9 real events (drift with scroll, bob slowly), self-drawing scribbles, words that slide up from a mask. On phones only 3 cards show.
- **Trail.** Soft grey band with an ink dotted line, yellow highlighter plus orange line where the traveller has walked, hand-drawn marks off the trail, white landmark circles with a colour ring, white label pills, white month signs, mono captions, dashed fog labels. Traveller is flat-colour (blue coat, orange hat, yellow pack) with the same rigged walk and spring from round 2.
- **Panels.** Card, stats, elevation chart and guide are rounded white panels with long soft shadows. Stats numbers are heavy Epilogue. Buttons are ink pills that turn blue on hover.
- **Kept.** 28 landmarks, keyboard and visible focus, reduced motion (static, words and cards shown at once, 0 animations), Gemini round 1 fix, 320 px layout, no private paths (sources are short labels).
- **Motion feel.** All easings are the same soft ease-out (`cubic-bezier(.22,1,.36,1)`), 0.5 to 1.4 s.
- **Not done.** anubi.io uses WebGL curved image planes for its featured block. I did not copy that: no three.js, no shaders, no images. No custom cursor, no page transitions (single page). No third-party JS at all; JS is 29 KB raw.
- Before/after screenshots: before `site/screens/journey-*.png` (round 1 night map, 1280/768/320) and `site/screens/r2-*.png`; after `site/screens/v3-{1280,768,320}-{hero,trail,card,log,guide}.png`. Reference: `check/anubi/d_0.png`, `m_0.png`.

Tests (one headless Chrome at a time, Chrome closed after each run):
- Local: `deploy/v1_test_r3_local.txt` ALL PASS (28 landmarks open cards, keyboard, 320/768/1280, reduced motion, 0 console errors). Round 1 fix test ALL PASS (signs on top, fog inside 22..298 px at 320, card docked low at 1280, no drive paths, bad key message). Motion test `deploy/v3_r2motion_local.txt` ALL PASS (320 px, CPU 4x, steady scroll: p95 25 ms, 1 frame over 33 ms).
- Live: `deploy/cold_v3.txt` (cold_test x5, ALL OK), `deploy/v1_test_r3_live.txt`, `deploy/v3_fix_live.txt`, `deploy/v3_r2motion_live.txt`.
- I removed `backdrop-filter` from the pills after the first run showed more slow frames at 1280 (12 frames over 20 ms in headless).

Not tested: real phones, screen readers, Safari, Firefox, a real GPU, a real Gemini key. The look is my reading of anubi.io from screenshots and computed styles at one time. I did not check contrast with a tool (muted grey `#62625c` on `#fcfcfa` is about 6:1 by calculation, the lighter `#8a8a82` statement line is about 3.4:1 and is large text).

Frame timing note (round 3): at 320 px with CPU 4x the live steady-scroll run was noisy: first run p50 20.9 ms, p95 45.9 ms (fail of my own p95 < 33 ms bar), rerun p50 16.8 ms, p95 29.3 ms, 10 of 258 frames over 33 ms. Round 2 measured p95 16.8 ms on the dark page, so this look is heavier on a throttled CPU. Both runs are in v3_r2motion_live.txt. Not optimised further.

## Round 4: year progress view (no explorer theme)
Owner ask: no explorer or adventure theme, a progress visualisation of the year in anubi.io style, with attractive photos and illustrations. Commit b8ecd25. This replaces the journey brief. Sections above are history.

What changed:
- **Removed.** Traveller, adventure path, fog regions, landmarks, signs, "trail" and explorer wording. Old screenshots moved to `deploy/old_screens/` (not deleted).
- **Kept from round 3.** Paper page, floating pill header, floating hero cards, scribbles, bold Epilogue type, word reveals, soft ease-out, floating bottom pill, fonts from `site/vendor/fonts/`.
- **Progress view.** A 4 px line at the top fills across the year while you scroll. 12 month blocks with a giant month name (it drifts a little with scroll on wide screens), a commit bar that fills when the block comes into view, a commits count-up, and event cards that slide in. The bottom pill shows the current month, 12 progress segments, and Prev / Next month.
- **Honest empty months.** 6 months with no verified event (January, February, June, July, August, October) show an outlined month name, an empty dashed bar and "Quiet month. No verified event, no commits found." No fake events. All 28 events stay.
- **Numbers.** Stat cards count up (276 commits, 73 lessons, 5,400 words, 115 thesis pages, 4 videos, 21,640 files in the photo backup). Commits-per-month chart kept.
- **Images.** 15 events have a real image from my own work, 13 have an SVG illustration I drew (own art). Real images: HaoYu (2, from the live site), Alloy Alchemist (2), macrosegregation fields (2), ML metallurgy charts (2), industrial ML benchmark, steel microstructure, steel defect detection, nickel chart, CathodeScreen chart, 2 frames from my metallurgy videos. All resized to 720 px wide, webp, 9 to 41 KB each (total 336 KB), lazy-loaded except the hero ones. No outside stock photo was used, so there is nothing to credit besides my own work (README Credits and a note in the page footer). No personal photo, face, name, path, phone or key. Source paths stay only in a local script outside the repo.
- **Kept working.** Gemini box (round 1 CORS fix, bad key message), filters, card dialog with Enter / Esc focus, keyboard, reduced motion (0 animations, everything visible), `vercel.json` outputDirectory `site`.

Tests (one headless Chrome at a time, free memory about 13 GB, Chrome closed after each run; `deploy/v4_test.mjs`):
- Local `deploy/v4_test_local.txt`: ALL PASS at 320, 768, 1280 and reduced motion 320, 1280. Checks: 28 events, 12 months, 6 quiet, no horizontal scroll, 0 broken images, all 28 cards revealed, all 28 open their own card, Enter/Esc focus, Next/Prev change the month label, 0 console errors, bad key gives a readable message.
- Page weight: 464 to 505 KB transferred on a cold load plus a full scroll (23 requests, includes fonts, JS and all lazy images).
- Frame timing: 1280 px, steady scroll, avg 4.2 ms, p95 4.3 ms. 320 px, CPU 4x, steady scroll: avg 6.0 ms, p50 4.2, p95 8.4, 1 frame over 33 ms. This is much lighter than round 3.
- Live (after push, `/`, `/data.json`, `/img/e23.webp` and a font all return 200): `deploy/v4_test_live.txt`, `deploy/cold_v4.txt` (cold_test x5 ALL OK).
- Screenshots: `site/screens/v4-{1280,768,320}-{hero,nov,quiet,card,log,guide}.png`. Before (round 3 look): `deploy/old_screens/v3-*.png`.
- Privacy grep on site/, README, notes (R9000P, C:\Users, drive paths, email): 0 hits.

Not tested: real phones, screen readers, Safari, Firefox, a real GPU, a real Gemini key. Images are my reading of what each figure shows (for example the two macrosegregation fields stand for the baseline and results events; the quenching and Fe-C images are video frames, not stills of the final MP4). Contrast was not checked with a tool.

## Round 5 (fixes after the independent check `check/v4_check.md`)
Commit 5a5b3f5. Before the fixes live `/screens/_shot.mjs` returned 200 with local paths.

- **D-2 HIGH, served private files.** `site/screens/` (screenshots and `_shot.mjs`) moved out of the served folder to `deploy/screens/` (README updated). `_shot.mjs` and the old `clean_sources.mjs` (both held local paths) removed from the repo and kept only outside it. Drive paths in `data/SOURCES.md` shortened to folder names. Vercel serves only `site/` (`vercel.json` outputDirectory). Check `deploy/scan_served.ps1`, output `deploy/scan_live_r5.txt` (live): all 28 files of `site/` give 200 and contain no `D:\`, `D:/`, `C:\Users`, `file://`, `R9000P`, e-mail or key pattern; `/screens/_shot.mjs`, `/screens/v4-1280-hero.png`, `/screens/`, `/deploy/...`, `/check/...`, `/.vercel/project.json`, `/vercel.json`, `/README.md`, `/data/archive.json` all give 404. (`site/.gitignore` is not deployed, 404, by design.)
- **D-1 too close to anubi.io.** Own hero: new palette (ember orange, teal, indigo, gold; darker shades for text so contrast holds), own scribble set (ember zigzag underline, teal dotted arc, teal arrow to the button, indigo coil, gold sparkles instead of asterisks), new card positions (no ring around the wordmark), statement moved to the bottom right and right-aligned with an ember bar. Kept the spirit: bold type, soft motion, pill header.
- **D-3.** At 320 px the two hero cards now sit above the wordmark; extra scribbles hidden on phones.
- **D-4.** Giant type letter-spacing -0.075em to -0.05em, letters no longer touch.
- **D-5.** Chart labels 11 px to 19 px in a 560 px wide chart that scrolls inside its own box on phones (focusable, labelled).
- **D-6.** "web explorer" to "web viewer" in `data/archive.json`, `site/data.json`, `site/data.js`.
- **D-7.** Every picture has a label: "Screenshot of the app", "Figure from the project", "Frame from the video" or "Illustration" (on cards and in the detail card). Footer and README say a picture shows the project an event belongs to and is not proof of the event.
- **D-8.** Month label switches when the month header is 200 px below the top (was 130 px), so it follows what is on screen better.
- **D-9.** The quenching frame (245x380) is the largest source I have; it stays contained on a dark background. Not fixed.
- **D-10.** Count-ups now start at 0 before they run (no 119, 0, 119 flash). With reduced motion or a keyboard focus jump the final number shows at once.
- **Tests.** I force `prefers-reduced-motion: no-preference` in my motion runs (`v4_test.mjs`), and also run the reduced mode on purpose (0 animations). Local `deploy/v4_test_local.txt` ALL PASS; live `deploy/v4_test_live.txt` and `deploy/cold_v5.txt` below. One Chrome at a time, free memory 10 to 13 GB.
- Not tested: real phones, screen readers, Safari, Firefox, a real Gemini key, EXIF of the webp files.

## Round 6: longer stories (2026-12-31)
- Owner request: the material in every section was too short. Each of the 28 events now has a 173-246 word first-person story in 5 headed parts (what, why, how, result, lessons) and 3-5 key-number chips. Each active month has a 74-101 word intro. Quiet months keep a short honest note; no event was invented.
- Sources per event: deploy/STORIES.md. Text source: deploy/_src/*.json; merge script deploy/build_stories.mjs writes data/archive.json, site/data.json, site/data.js (kept in sync).
- Fix: the dashboards event said four repositories; sources show five. 	ext corrected.
- UI: the closed card is unchanged (picture, date, title). The opened panel is a reading panel: picture, short summary, chips, story with small headings, 16 px text, line height 1.72, column up to 62 characters, scrolls inside, source line at the end. At 1280 px it is a two-column dialog; at 768 px a side panel; at 320 px a bottom sheet. Focus moves to the title, Esc closes and returns focus.
- Gemini box kept. Its context is the whole data file, so it now includes all stories (53 KB of JSON); the prompt says so.
- Tests: deploy/v6_test.mjs (local 6_test_local.txt, live 6_test_live.txt), screenshots in deploy/screens_r6/ (outside site/). Reduced motion forced both ways.
- Not tested: real Gemini key, real phones, screen readers, Safari, Firefox. The Numbers section still counts 4 MP4 files; more videos exist now.

## Round 7: UX polish, Gemini 3.5 Flash-Lite & docs sync (2027-01-02)
- Gemini model migrated from deprecated `gemini-2.5-flash` (shutdown Dec 1, 2026) to `gemini-3.5-flash-lite`; `pickText` now skips `p.thought` parts. Added starter question chips, Ctrl/Cmd+Enter submit, Clear key button, and local keyword-search fallback with clickable event jump links.
- Fixed Defect N-1: hero floating cards at `320px` now sit cleanly between the fixed top pill header and the `2026` wordmark; desktop card positions clear both header and bottom HUD pills. Dead CSS from earlier rounds (`.ast`, cloaked `.npc` sub-elements) removed.
- Upgraded reading panel (`#card`): dimmed backdrop scrim (click-outside closes), flex layout so the `Close` button stays pinned on mobile/tablet while scrolling long stories, Prev/Next event navigation + `ArrowLeft`/`ArrowRight` shortcuts, and `#event-N` deep-link + Copy link support.
- Added event counts on category filter chips, instant keyword search across all 28 stories, Reset button, and empty-month notice when filtered out.
- Made all 12 bottom HUD month segments and all 12 commits-per-month chart points clickable to jump to that month, with a dashed midpoint guide line on the chart.
- Added Open Graph, Twitter card, and `theme-color` meta tags in `site/index.html`.
- Rewrote `post/devto_post.md` and updated `README.md` to match Round 7 honestly; added root `.gitignore` for local `check/` scratch outputs.
- Tests (2027-01-02):
  - `gemini-3.5-flash-lite:generateContent` CORS preflight from `https://archive-2026-lovat.vercel.app`: HTTP 200 OK (`Access-Control-Allow-Headers: content-type,x-goog-api-key`).
  - Local `deploy/v4_test.mjs` (`deploy/v4_test_r7_local.txt`): ALL PASS, including live invalid-key error against `gemini-3.5-flash-lite` (`"API key not valid."`). Frame timing: 1280 CPU 1x avg 8.0 ms / p95 9.4 ms / 0 over 20 ms; 320 CPU 4x avg 4.6 ms / p95 8.3 ms / 0 over 33 ms.
  - Local `deploy/v7_test.mjs` (`deploy/v7_test_local.txt`): ALL PASS.
  - Live Vercel deploy (commit `b678910` -> `https://archive-2026-lovat.vercel.app`): HTTP 200 on `/`, `/index.html`, `/style.css`, `/app.js`, `/data.json`; 404 on `/README.md`. `deploy/v7_test_live.txt`: ALL PASS. `deploy/cold_r7.txt` (3 runs, 320/1280, CPU 4x): ALL OK, 0 errors.
  - Not tested: successful answer with a real Gemini key.

## Round 8: WCAG AA contrast, chart lightbox, modal focus trap, category breakdown, OG image & SEO (2027-01-02)
- Verified and tuned palette contrast to WCAG 2.1 AA (`dimOnPaper: 5.07:1`, `blueOnPaper: 5.01:1`, `codeOnWhite: 5.03:1`, `photoOnWhite: 5.27:1`, quiet month stroke `#8f8f85` `3.18:1` large display).
- Added a full-screen image lightbox (`#lightbox`) with Zoom button on the 15 real screenshots/charts/video frames (none on inline SVG illustrations), uncropped `contain` preview, caption, backdrop click-to-close, and layered `Escape` handling (closes lightbox first while keeping `#card` open and returning focus to `#c-zoom`).
- Set `aria-modal="true"` and added a `Tab`/`Shift+Tab` focus trap inside `#card`.
- Added an interactive **Events by category** proportional bar and legend inside `#numbers` that solo-filters `#year` on click.
- Added `@media print` stylesheet, `canonical` link, `robots.txt`, `sitemap.xml`, and generated `site/og.png` (`1200x630`, via `deploy/make_og.mjs`); wired `og:image` and `twitter:image` plus `cover_image` in `post/devto_post.md`.
- Converted Round 7 test logs from UTF-16LE to UTF-8.
- Local tests (2027-01-02): `v6_test.mjs` ALL PASS, `v7_test.mjs` ALL PASS, `v8_test.mjs` (`deploy/v8_test_local.txt`) ALL PASS, privacy scan across 30 files in `site/`: 0 hits.
- Live Vercel deploy (commit `1a3d906` -> `https://archive-2026-lovat.vercel.app`): HTTP 200 on `/`, `/og.png`, `/robots.txt`, `/sitemap.xml`; 404 on `/README.md`. `deploy/v8_test_live.txt`: ALL PASS. `deploy/cold_r8.txt` (3 runs, 320/1280, CPU 4x): ALL OK, 0 errors.

## Round 9: living, kinetic animations (2027-01-02)
- Pure CSS + vanilla JS (`transform`/`opacity` only, zero libraries), honoring `prefers-reduced-motion: reduce` (0 running animations).
- Hero: two slow-drifting radial ambient glow blobs, smooth lerp-damped cursor parallax (unitless `--mx`/`--my`, desktop hover only), marching dotted arc, twinkling sparkles, gently floating scribbles, bobbing floating cards (dampened to `-3px` on mobile to protect N-1 clearances), and a nudging CTA arrow.
- Added a seamless infinite marquee ribbon (`.ticker`) under the hero driven by verified `D.stats` (pauses on hover).
- Timeline & cards: flowing gradient shimmer on top progress line and month bars, subtle 3D perspective tilt + cursor specular sheen on `.ev` cards (desktop hover only), gently animated marks inside inline SVG illustrations, and a live pulsing status dot in the bottom HUD for active months.
- Numbers & Guide: staggered stat card entrances with star pops, unfolding category bar, pulsing orange ring on the peak month (November, 119 commits) in the chart, and a slowly spinning guide badge that speeds up while waiting on Gemini.
- Local tests (`v4`, `v6`, `v7`, `v8`, `v9`): ALL PASS; frame timing stays silky fast (`1280` CPU 1x avg 4.2 ms / p95 4.3 ms / 0 over 20 ms; `320` CPU 4x avg 13.0 ms / p95 13.2 ms / 0 over 33 ms). Privacy scan (30 files): 0 hits.
- Live Vercel deploy (commit `33a879b` -> `https://archive-2026-lovat.vercel.app`): `deploy/v9_test_live.txt` ALL PASS (71 live animations at 1280, 0 on reduced-motion, 0 console errors). `deploy/cold_r9.txt` (3 runs, 320/1280, CPU 4x): ALL OK, 0 errors.
