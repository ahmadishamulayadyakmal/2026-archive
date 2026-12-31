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
- Endpoint: `POST https://generativelanguage.googleapis.com/v1beta/interactions` with header `x-goog-api-key` and `Api-Revision: 2026-05-20`.
- Model: `gemini-helium`.
- Both were taken from the official Gemini API docs on 2026-12-31.
- The visitor pastes their own API key. It is kept only in the input box and in `sessionStorage` for that tab. It is never written to a file or sent anywhere except Google.
- The prompt holds only the contents of `data.json` and the question, and tells the model to use only that data.
- With no key, or if the call fails, the page shows a pre-written summary built from the data in plain code.

## Honest limits
- The Gemini call was NOT tested with a real key. Whether the browser call is allowed (CORS) and the exact response shape are unverified. The parser reads `output_text` or `steps[].content[].text` as in the docs.
- Model answers can be wrong. The prompt asks it not to invent, but that is not guaranteed.
- A browser key is exposed to that browser. Use a restricted key.
- Counts are as of 2026-12-31. Commit counts include merge commits. Photo counts are file counts, not photos taken in 2026.
- Video lengths, views, EXIF dates and macrosegregation results are not in the data.
- Tested only in headless Chrome. No real phone, screen reader or Safari/Firefox test.
