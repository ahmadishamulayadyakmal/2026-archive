# FIX3: live 404 on archive-2026

## Cause
The GitHub repo is connected to the Vercel project. The push of commit 4f39877 ("Add FIX2 notes") triggered
a Git production deploy (6cpas8tot) from the repo root. The root has no index.html (the site is in `site/`),
and the project Root Directory is `.`. `vercel inspect` shows "Builds . [0ms]" for that deploy. It took the
lovat alias and returned 404. Only one `.vercel` folder exists (`archive\site\.vercel`, correct), so no stray links to move.

## Fix
- Added `archive\vercel.json` with `outputDirectory: "site"`, so Git deploys serve `site/`. Commit cfb0330, pushed with `git push origin main`.
- Redeployed from `archive\site` with `npx vercel deploy --prod --yes` (v0lq2hpu3).
- The push of cfb0330 auto-deployed (6hxe1lvou) and the live site stayed 200, so Git deploys now work.

## Verification
- curl: `/` 200, `/data.json` 200, `/index.html` 200.
- `node cold_test.mjs https://archive-2026-lovat.vercel.app 5`: ALL OK, 28 events, 0 errors at 320 and 1280.
  Raw: `cold_fix3.txt` (after CLI deploy), `cold_fix3_after_push.txt` (after the Git deploy).

## Not checked
The Git deploy output was checked only through the live alias, not by file listing.
