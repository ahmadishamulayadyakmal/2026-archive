# My 2026 Archive: a year in progress

A static site for the DEV "Build Your 2026 Archive" challenge. It shows 2026 as a scroll-driven progress view: 12 month blocks that fill as you scroll, a progress line across the top, and 28 event cards with images. Each event is tagged by category: code, research, video, language, photo.

## What it has
- Hero with a giant 2026, drifting ambient radial glows, floating cards with real screenshots and charts, smooth cursor parallax, and a year progress line that fills while you scroll.
- Seamless kinetic marquee ribbon under the hero showing verified year totals (pauses on hover).
- 12 month blocks. Each has a big month name, a commit bar that fills when it comes into view, a count-up of commits, a short monthly intro, and event cards that slide in.
- Reading panel: click any card for a 5-part story (173-246 words), key-number chips, source citation, full-screen image lightbox for real screenshots/charts, modal focus trap, pinned Close button, backdrop click-to-close, Prev/Next navigation, arrow-key browsing, and `#event-N` deep links with Copy link.
- Category filter chips with event counts, instant keyword search across all 28 stories, and a one-click Reset button.
- Months with no verified event say "Quiet month" and show an empty dashed bar. Six months are quiet: January, February, June, July, August, October. Nothing is invented.
- Floating bottom bar with Prev / Next month buttons and 12 clickable progress segments to jump to any month.
- Numbers section: 276 commits, 73 reading lessons, 5,400 vocabulary words, 115 thesis pages, 21,640 files in a photo backup. They count up. Interactive category breakdown bar (solo-filters the year on click) and an interactive commits-per-month chart (jumps to the clicked month).
- WCAG 2.1 AA checked contrast, keyboard and screen reader friendly, living GPU-friendly motion (3D card tilt on desktop hover, shimmering progress bars, pulsing chart peak, spinning AI guide badge, staggered stat reveals), print stylesheet, Open Graph preview image (`og.png`), `robots.txt`/`sitemap.xml`, and strict reduced-motion support (0 running animations).
- "Ask my 2026": starter question chips, Gemini (`gemini-3.5-flash-lite`) Q&A with a Clear key button, and a local keyword-search fallback with clickable event links when no key is pasted.

## Run it
- Double-click `site/index.html`. No build step, no server, no libraries.
- Or deploy the `site/` folder as static files (for example on Vercel). Nothing else is needed.

## Files
- `site/index.html`, `style.css`, `app.js`: the page.
- `site/data.js`: the data as `window.ARCHIVE` (so it works from a double click).
- `site/data.json`: the same data, copied from `data/archive.json`.
- `site/img/`: 15 webp images (each under 150 KB) from my own projects, see Credits.
- `site/vendor/fonts/`: local fonts with their licence files.
- `deploy/screens/`: screenshots at 320, 768 and 1280 px (kept outside `site/` so they are not served).

## Data sources
All facts come from git logs and file timestamps on the owner's machine. Details, exclusions and what was left out are in `data/SOURCES.md`. Nothing was invented. Photos are shown as a file count only. No photo, phone number, email, certificate or key is in the site.

## Google AI use
The "Ask my 2026" box calls the Gemini API from the browser.
- Endpoint: `POST https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent` with only the headers `Content-Type` and `x-goog-api-key` (any extra header breaks the CORS preflight).
- Model: `gemini-3.5-flash-lite` (migrated from deprecated `gemini-2.5-flash`). The parser skips `thought` parts and joins only visible text parts.
- The CORS preflight for `gemini-3.5-flash-lite:generateContent` was verified with curl from the site origin on 2027-01-02 (HTTP 200 OK, allowing `content-type` and `x-goog-api-key`).
- The visitor pastes their own API key. It is kept only in the input box and in `sessionStorage` for that tab, with a Clear key button. It is never written to a file or sent anywhere except Google.
- The prompt holds only the contents of `data.json` (including all month intros and event stories) and the question, and tells the model to use only that data.
- With no key, the page searches the archive locally and shows matching verified events with buttons to open them (or falls back to a pre-written summary). If the API call fails, it shows a readable error and the summary.

## Honest limits
- The `gemini-3.5-flash-lite` call was NOT tested with a real key. On 2027-01-02 the CORS preflight (HTTP 200) and invalid-key error against the live Google endpoint were verified, and the request format and `thought`-part filtering were tested with a mocked response.
- Model answers can be wrong. The prompt asks it not to invent, but that is not guaranteed.
- A browser key is exposed to that browser. Use a restricted key.
- Counts are as of 2026-12-31. Commit counts include merge commits. Photo counts are file counts, not photos taken in 2026.
- Video lengths, views, EXIF dates and macrosegregation results are not in the data.
- Tested only in headless Chrome. No real phone, screen reader or Safari/Firefox test.

## Credits
- Style reference: the look and motion feel of https://anubi.io/ (paper white page, floating pill header, tilted floating cards, bold type, words sliding up from a mask, soft ease-out). Only the general style was studied (see `deploy/V3_style_notes.md`). No image, video, logo, text, font file or code from that site is used.
- Fonts (SIL Open Font License 1.1), served locally from `site/vendor/fonts/` with the licence files next to them: Epilogue (Etcetera Type Co), Bricolage Grotesque (Mathieu Triay), IBM Plex Mono (IBM). Packages: `@fontsource-variable/epilogue`, `@fontsource-variable/bricolage-grotesque`, `@fontsource/ibm-plex-mono`.
- Images. All 15 photos are mine, none is from an outside source:
  - Screenshots of my apps: HaoYu (live site, 2 images), Alloy Alchemist (2 images).
  - Charts and result figures from my own projects: macrosegregation fields (2), ML metallurgy (2), industrial ML benchmarks, steel microstructure, steel defect detection, critical minerals (Indonesian nickel), CathodeScreen.
  - Two frames from my own metallurgy videos (quenching, Fe-C phase diagram).
  - The other 13 events use illustrations I drew as inline SVG. No outside photo or stock image is used, so there is nothing to credit. Each picture carries a small label ("Screenshot of the app", "Figure from the project", "Frame from the video", "Illustration"). A picture shows the project an event belongs to; it is not proof of the event itself.
  - Images were resized to 720 px wide and saved as webp, each under 150 KB (about 330 KB in total).
- Motion: plain CSS and vanilla JavaScript, no library (about 24 KB of JS). three.js, GSAP, Lenis and lottie-web were considered and skipped.
