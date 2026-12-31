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
