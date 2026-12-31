# FIX2: cold-load and privacy

Commit: 869a33f (main, pushed). Live: https://archive-2026-lovat.vercel.app (deployment archive-2026-acpi3a5nc-ishamul.vercel.app).

## 1. Cold-load bug

Cause: not reproduced in 10 fresh-profile runs with CPU 4x slower, cache off, before or after the fix. The page rendered synchronously from `data.js` (no fetch), so the old 0-event result was most likely the test script reading the page before the first fresh Chrome profile finished loading (fixed 3 s wait, no load check). The site had no way to show a failed load, so a real failure would have looked like an empty page.

Changes (`site/app.js`, `site/index.html`):
- Visible "Loading the archive..." line (`#loadstate`), hidden when drawn.
- If `data.js` did not define the data, the page fetches `data.json`. A failed fetch or draw error shows a visible error message.
- Inline SVG favicon (no `/favicon.ico` request).
- New test `deploy/cold_test.mjs <url> <runs>`: new Chrome profile per run, CPU 4x, cache off, widths 320 and 1280.

The error path was not exercised in a browser (only the code was read).

## 2. Privacy

Local thesis paths replaced by "thesis folder" in `site/data.json`, `site/data.js`, `data/archive.json`, `data/SOURCES.md`, `deploy/DEPLOY.md`, `check/site_check.md`. A search of the working tree for the Windows user name and the `C:` users path gives 0 hits. The live `data.json` has 0 hits.

Past commits (99a1554, 350d3f1) still contain the old path. History was not rewritten and no force push was made.

## Raw output: local, before deploy

run 1-5, widths 320 and 1280: events 28, errors 0, all OK, "ALL OK".

## Raw output: live (5 fresh profiles, CPU 4x)

```
run 1 width 320: {"events":28,"loadHidden":true,"hscroll":false} errors=0  OK
run 1 width 1280: {"events":28,"loadHidden":true,"hscroll":false} errors=0  OK
run 2 width 320: {"events":28,"loadHidden":true,"hscroll":false} errors=0  OK
run 2 width 1280: {"events":28,"loadHidden":true,"hscroll":false} errors=0  OK
run 3 width 320: {"events":28,"loadHidden":true,"hscroll":false} errors=0  OK
run 3 width 1280: {"events":28,"loadHidden":true,"hscroll":false} errors=0  OK
run 4 width 320: {"events":28,"loadHidden":true,"hscroll":false} errors=0  OK
run 4 width 1280: {"events":28,"loadHidden":true,"hscroll":false} errors=0  OK
run 5 width 320: {"events":28,"loadHidden":true,"hscroll":false} errors=0  OK
run 5 width 1280: {"events":28,"loadHidden":true,"hscroll":false} errors=0  OK
ALL OK
```
