# Deploy

- LIVE_URL: https://archive-2026-lovat.vercel.app (Vercel project `ishamul/archive-2026`, production)
- Deployment URL: https://archive-2026-pxalv72xo-ishamul.vercel.app
- REPO_URL: https://github.com/ahmadishamulayadyakmal/2026-archive (public, branch main)
- Commit 1 (site, data, post): 99a15541db395949e7ba5628f8b3cd3c5944e985
- Commit 2 (real URLs in post): see `git log` on main
- Git identity: GitHub noreply address, set locally.

## Live check (headless Chrome, `deploy/live_test.mjs`)

| Width | Events shown | Horizontal scroll | Console errors |
|---|---|---|---|
| 320 | 28 | no | 0 |
| 1280 | 28 | no | 0 |

Notes:
- The very first run (cold load) showed 0 events at 320 px after a 3 s wait; the rerun showed 28 at both widths.
- One 404 for `/favicon.ico` appeared in one run (the site has no favicon). Not a script error.
- Privacy scan: no email, phone, key, token, .env or private photo. Two events carry a local path `C:\Users\R9000P\Downloads\Draft Thesis...` in their "source" text (machine user name).
- Not tested: Gemini call with a real key.
