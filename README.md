# My 2026 Archive: a year in an alloy

A static site for the DEV "Build Your 2026 Archive" challenge. It shows 2026 as a 12-month timeline, like a cooling curve. Each event is colored by category: code, research, video, language, photo.

## What it has
- Stats header: 276 commits, 73 reading lessons, 5,400 vocabulary words, 115 thesis pages, 21,640 files in a photo backup.
- A "cooling curve" chart of git commits per month.
- A timeline of 12 months with 28 events. Filter by category. Click an event for details and its source.
- Months with no verified event say "Quiet month". Six months are quiet: January, February, June, July, August, October.
- "Ask my 2026": ask questions about the data with Gemini.

## Run it
- Double-click `site/index.html`. No build step, no server, no libraries.
- Or deploy the `site/` folder as static files (for example on Vercel). Nothing else is needed.

## Files
- `site/index.html`, `style.css`, `app.js`: the page.
- `site/data.js`: the data as `window.ARCHIVE` (so it works from a double click).
- `site/data.json`: the same data, copied from `data/archive.json`.
- `site/screens/`: screenshots at 320, 768 and 1280 px.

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
- Style reference: the look and motion feel of https://anubi.io/ (paper white page, floating pill header, tilted floating cards, hand-drawn marks, words sliding up from a mask, soft ease-out). Only the general style was studied (see `deploy/V3_style_notes.md`). No image, video, logo, text, font file or code from that site is used.
- Fonts (SIL Open Font License 1.1), served locally from `site/vendor/fonts/` with the licence files next to them:
  - Epilogue, by Etcetera Type Co (display numbers and titles), from the npm package `@fontsource-variable/epilogue`.
  - Bricolage Grotesque, by Mathieu Triay (body), from `@fontsource-variable/bricolage-grotesque`.
  - IBM Plex Mono, by IBM (captions), from `@fontsource/ibm-plex-mono`.
- Traveller, landmarks, icons, hand-drawn marks, guide and map: drawn for this project as SVG. No outside art.
- Motion: plain CSS and vanilla JavaScript, no library. The traveller is a rigged SVG (hip, knee, shoulder, elbow joints) driven by a walk phase that follows distance walked, and a critically damped spring that follows the scroll. three.js, GSAP, Lenis and lottie-web were considered and skipped: not needed, and each adds 20-150 KB.
- Total JavaScript: about 30 KB raw (site/app.js plus data), no third-party JS.
