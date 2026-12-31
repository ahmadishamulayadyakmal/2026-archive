<!--
REMAINING PLACEHOLDERS (fill before publishing):
- https://archive-2026-lovat.vercel.app  deployed URL of the archive site (site/ folder, static)
- https://github.com/ahmadishamulayadyakmal/2026-archive  public repo URL for the archive project
- cover_image: add a cover image (suggest archive\site\screens\archive-1280.png, uploaded to DEV)
- Gemini live call: archive\check\site_check.md did not exist when this was written, so the post says the call is untested. Update if a tester ran it.
- Confirm "Build Your 2026 Archive" and the #newyearchallenge tag against the live challenge page; no prompt file was found in the folder.
- Optional: add the Google AI category line if you want to enter it.
-->
---
title: "My 2026 Archive: a year in an alloy"
published: false
tags: devchallenge, newyearchallenge, webdev, gemini
cover_image: [COVER_IMAGE_URL]
---

*This is a submission for the [Build Your 2026 Archive](https://dev.to/challenges) challenge.*

## What I Built

I study metallurgy, and this year I tried to look at my own work the way I look at a steel casting: as a cooling curve. The result is a small static website. It shows 2026 as a 12-month timeline, with a chart of git commits per month and 28 events, each colored by category: code, research, video, language, photo.

The numbers on top of the page come from my machine, not from my memory:

- 276 commits in 36 repositories, on 35 active days
- 73 reading lessons and 5,400 vocabulary words in HaoYu, my Chinese-learning app
- a 115-page thesis PDF
- 21,640 files in my photo backup (a file count only; no photo is shown)

There is also an "Ask my 2026" box where you can question the data with Gemini.

I want to be honest about the shape of the year. January, February, June, July, August and October show "Quiet month" on the page. That is not modesty. I found no git commit or dated file for those months, so I left them empty. Almost half of my commits (119 in November, 102 in December) landed in the last two months. A real cooling curve is uneven too.

## Demo

- Live site: https://archive-2026-lovat.vercel.app
- Code: https://github.com/ahmadishamulayadyakmal/2026-archive

## How I Built It

The site is plain HTML, CSS and JavaScript. I kept it small on purpose, so anyone can open the folder and read it.

**The data came first.** A script read git logs and file timestamps from my machine and produced `archive.json`. A second file, `SOURCES.md`, lists where each fact came from and what I left out. I excluded third-party clones and duplicate copies, so they would not inflate the commit count. Merge commits are included in the 276, and I say so.

**Three things I did not guess:**

- HaoYu has no git history. Its dates come from lesson `date` fields (2026-12-01 to 2026-12-30), file times and a Supabase migration name. I did not claim a start date.
- Photo file times are not capture dates, so I made no per-month photo events.
- For the videos I only know that four MP4 files were rendered with Remotion, with dates from file times. I did not measure their length or check whether any was posted.

**What the year contains:**

- *Research:* a thesis on macrosegregation in U71Mn heavy-rail steel, written in LaTeX (115 pages in the last compile log, with 492 reference PDFs in the folder). A Fortran solver baseline was committed on 2026-11-11. I have not put any simulation result in the archive, because I did not extract a reliable summary.
- *Language:* HaoYu, a Chinese reading app with 73 lessons across HSK levels 1 to 9, 99 grammar patterns, flashcards and Supabase sync. It went live on Vercel on 2026-12-30.
- *Video:* a quenching video, an Fe-C phase diagram video and a PixelQuench video, rendered with Remotion. The last two have vertical Reels versions.
- *Code:* a portfolio site, a directory web app built in 14 commits in one day (2026-09-28), SteelTutor for a hackathon, and several steel and machine-learning repositories.

The page has a category filter, and each event opens its details and source. I checked it in headless Chrome at 320, 768 and 1280 px. I did not test it on a real phone, with a screen reader, or in Safari or Firefox.

## Google AI use

The "Ask my 2026" box calls the Gemini API directly from the browser. The model is `gemini-helium`, called through the Interactions endpoint. I took both from the official Gemini API docs on 2026-12-31.

How the key is handled:

- The visitor pastes their own API key. I do not ship a key.
- The key stays in the input box and in `sessionStorage` for that tab. It is never written to a file and never sent anywhere except Google.
- The prompt contains only the archive data and the question. It tells the model to answer from that data and not to invent anything.
- With no key, or if the call fails, the page shows a plain summary built from the data by ordinary code.

Limits you should know about:

- **I did not test the Gemini call with a real key.** I do not know if the browser call passes CORS, and I have not confirmed the response shape. The parser follows the docs.
- A model can still be wrong, even with that prompt.
- A key in a browser is exposed to that browser, so use a restricted key.

## What I Learned / Next

Writing the data file taught me more than building the page. Counting honestly means choosing what to leave out: third-party repos, old commits, photos I cannot date. Each exclusion made the total smaller and the archive more believable.

The empty months bothered me at first. Then I noticed they are the useful part. A timeline with no gaps would have been made up.

Next steps:

- Run the Gemini call with a restricted key and fix whatever breaks.
- Read EXIF dates, so photos can be placed in real months.
- Measure the video lengths and record where each video was posted.
- Add the macrosegregation results once I have a summary I trust.

Thanks for reading. If you spot a number that looks wrong, `SOURCES.md` shows how I got it.
