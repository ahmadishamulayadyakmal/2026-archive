<!--
REMAINING PLACEHOLDERS (fill before publishing):
- Gemini live call: `gemini-3.5-flash-lite` CORS preflight (HTTP 200) and invalid-key error against Google's live endpoint verified on 2027-01-02; successful response tested only with a mock. Test once with a restricted real key before publishing if you want to report a live answer.
- Confirm "Build Your 2026 Archive" and the #newyearchallenge tag against the live challenge page.
-->
---
title: "My 2026 Archive: a year in progress"
published: false
tags: devchallenge, newyearchallenge, webdev, gemini
cover_image: https://archive-2026-lovat.vercel.app/og.png
---

*This is a submission for the [Build Your 2026 Archive](https://dev.to/challenges) challenge.*

## What I Built

I study metallurgy, and this year I wanted to look at my 2026 honestly instead of rewriting it from memory. The result is a zero-dependency static website built only from git logs and file timestamps.

It presents 2026 as a scroll-driven progress view:

- **12 month blocks** with commit bars that fill on scroll, count-up numbers, a short monthly intro, and 28 event cards across five categories: code (12), research (11), language (2), video (2), and photo (1).
- **Longer stories in a reading panel**: selecting any card opens a five-part first-person story (what, why, how, result, lessons — 173 to 246 words each) with key-number chips, a full-screen image lightbox for inspecting charts and screenshots, Prev/Next navigation, arrow-key browsing, a modal focus trap, a pinned Close button, and shareable `#event-N` deep links.
- **Honest quiet months**: January, February, June, July, August and October show "Quiet month" with an empty dashed bar. I found no verified git commit or dated file for those months, so I left them empty instead of inventing filler. Almost all commits landed late in the year: 119 in November and 102 in December.
- **Filtering, search, and navigation**: category chips with event counts, instant keyword search across all 28 stories, a one-click Reset button, clickable progress segments in the bottom Prev/Next HUD, and an interactive commits-per-month chart where clicking any month jumps straight to it.
- **Numbers section**: 276 commits in 36 repositories on 35 active days, 73 reading lessons, 5,400 vocabulary words, 99 grammar patterns, 115 thesis pages, 492 reference PDFs, 4 rendered MP4 videos in the initial snapshot, 21,640 files in my photo backup (a file count only; no personal photo is shown), plus an interactive category breakdown bar to jump straight to any category.
- **Ask my 2026**: ask questions about the archive with Gemini (`gemini-3.5-flash-lite`), or use the local keyword search fallback (with clickable event links) when no API key is pasted.

## Demo

- Live site: https://archive-2026-lovat.vercel.app
- Code: https://github.com/ahmadishamulayadyakmal/2026-archive

## How I Built It

The site is plain HTML, CSS, and vanilla JavaScript — no framework, no bundler, no runtime dependencies. You can double-click `site/index.html` and it works offline from `site/data.js`, or deploy `site/` as static files on Vercel.

**The data came first.** Scripts read `git log` author dates (2026 only) and file timestamps from my machine to generate `data/archive.json`. In Round 6, each of the 28 events was expanded with sourced stories from READMEs, commit messages, and verification logs (`deploy/STORIES.md`). A separate `data/SOURCES.md` documents where each number came from and what was excluded (third-party clones, duplicate copies, and pre-2026 commits). Merge commits are included in the 276 total, and I state that openly.

**Visuals and accessibility.** 15 events use resized WebP screenshots, charts, or video frames from my own projects (about 336 KB total), and the other 13 use inline SVG illustrations drawn for this site. Real images open in a full-screen lightbox when zoomed so chart axes and labels stay crisp. Every picture carries a small label ("Screenshot of the app", "Figure from the project", "Frame from the video", or "Illustration") so visuals never pretend to be proof of an event. Fonts (`Epilogue`, `Bricolage Grotesque`, `IBM Plex Mono`, SIL OFL) are served locally. Colors are checked against WCAG 2.1 AA contrast (`≥ 4.5:1` for text), the layout works at 320, 768, and 1280 px with print styles, modal focus trapping, full keyboard navigation, and `prefers-reduced-motion: reduce` support.

**What the year contains:**

- *Research:* a master's thesis on macrosegregation in U71Mn heavy-rail steel (115 pages in the latest compile log, 492 PDFs in the reference library), a Fortran solver baseline and collision/interface model, machine-learning metallurgy repos, steel microstructure and defect-detection models, and CathodeScreen v0.1.
- *Language:* HaoYu, a Chinese reading app with 73 lessons across HSK 1–9, 99 grammar patterns, 5,400 vocabulary words, flashcards, and Supabase sync, live on Vercel on 2026-12-30.
- *Video:* Remotion-rendered metallurgy videos — a quenching video (68.16 s), an Fe-C phase diagram video and Reels version (87.03 s), and a PixelQuench Reels video (51.3 s).
- *Code:* a personal portfolio site, a directory web app built in 14 commits in one day (2026-09-28), Alloy Alchemist, SteelTutor for `#BuildHybridAI 2026`, five steel-industry data dashboards, Metallurgy Insight Hub, and an investment dashboard.

## Google AI use

The "Ask my 2026" box calls the Gemini REST API directly from the browser:

- Endpoint: `POST https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent`
- Headers: only `Content-Type` and `x-goog-api-key` (extra headers break the browser CORS preflight).
- Model: `gemini-3.5-flash-lite` (migrated from the deprecated `gemini-2.5-flash`), with `thought` parts filtered out before displaying the answer.

How the key is handled:

- Visitors paste their own API key. No key is shipped in the repo or served files.
- The key stays only in the password input and tab-scoped `sessionStorage`, with a "Clear key" button to wipe it anytime. It is sent only to Google.
- The prompt includes the archive JSON (all 12 month intros and 28 stories) and instructs the model to answer strictly from that data without inventing facts.
- With no key, clicking any starter question chip or typing a query searches the local archive and shows the closest verified events with direct links to open their stories.

Limits to know about:

- **I did not test a successful answer with a real Gemini key.** On 2027-01-02 I verified the `gemini-3.5-flash-lite` CORS preflight (HTTP 200) and invalid-key error handling against Google's live endpoint, and tested the request format and `thought`-part filtering with a mocked response.
- A model can still make mistakes even when grounded in JSON.
- Any API key pasted in a browser is visible to that browser — use a restricted key.

## What I Learned / Next

Counting honestly turned out to be the most interesting part of the project. Leaving out third-party clones, duplicate repos, and undated photos made the totals smaller and the archive far more believable. Even the six empty months tell a real story instead of pretending every month was equally productive.

Next steps:

- Verify the `gemini-3.5-flash-lite` live response with a restricted key.
- Refresh the Numbers section video count (more MP4 renders exist than the initial 4-file snapshot).
- Read EXIF capture dates so photos can be placed in real months without guessing.
- Add validated macrosegregation simulation summaries once finalized.

Thanks for reading. If a number looks surprising, `data/SOURCES.md` and `deploy/STORIES.md` show exactly how it was counted.
