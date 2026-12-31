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
