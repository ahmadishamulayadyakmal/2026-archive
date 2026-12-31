# My 2026 Archive: a year in progress

A static site for the DEV "Build Your 2026 Archive" challenge. It shows 2026 as a scroll-driven progress view: 12 month blocks that fill as you scroll, a progress line across the top, and 28 event cards with images. Each event is tagged by category: code, research, video, language, photo.

## What it has
- Hero with a giant 2026, floating cards with real screenshots and charts, and a year progress line that fills while you scroll.
- 12 month blocks. Each has a big month name, a commit bar that fills when it comes into view, a count-up of commits and event cards that slide in. Click a card for details and its source.
- Months with no verified event say "Quiet month" and show an empty dashed bar. Six months are quiet: January, February, June, July, August, October. Nothing is invented.
- A floating bar with Prev / Next month buttons and 12 progress segments.
- Numbers section: 276 commits, 73 reading lessons, 5,400 vocabulary words, 115 thesis pages, 21,640 files in a photo backup. They count up. A commits-per-month chart.
- Filter by category. Keyboard and screen reader friendly. Reduced motion shows everything static.
- "Ask my 2026": ask questions about the data with Gemini.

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
- Endpoint: `POST https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent` with only the headers `Content-Type` and `x-goog-api-key` (any extra header breaks the CORS preflight).
- Model: `gemini-2.5-flash`.
- The CORS preflight was checked with curl from the site origin (HTTP 200).
- The visitor pastes their own API key. It is kept only in the input box and in `sessionStorage` for that tab. It is never written to a file or sent anywhere except Google.
- The prompt holds only the contents of `data.json` and the question, and tells the model to use only that data.
- With no key, or if the call fails, the page shows a pre-written summary built from the data in plain code.

## Honest limits
- The Gemini call was NOT tested with a real key. The preflight passes and a bad key gives a readable error, but a successful answer and the model name are unverified. The parser reads `candidates[0].content.parts[].text`.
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
