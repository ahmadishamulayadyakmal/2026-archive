verdict: pass

# Site check: `D:\Kiro\Dev New Year Challenge\archive\site\`

Tester: independent worker. No site file was changed. No git commit. Gemini live call is UNTESTED (no key).
My files: `archive\check\site_test.mjs` (test script, starts a static server on 127.0.0.1:8765 and headless Chrome over CDP), `archive\check\raw_output.txt` (full raw output).

## Command
```
cd "D:\Kiro\Dev New Year Challenge\archive\check"
node site_test.mjs 2>&1 | Tee-Object -FilePath raw_output.txt
```
Chrome: `C:\Program Files\Google\Chrome\Application\chrome.exe --headless=new`. Both `file://` and `http://127.0.0.1:8765/` were loaded at 320, 768 and 1280 px (6 runs).

## Results summary
| Check | Result |
|---|---|
| Console errors, file:// 320/768/1280 | 0 |
| Console errors, http 320/768/1280 | 1 only: `/favicon.ico` 404 at http 320 (no favicon in site) |
| Horizontal overflow | none (scrollWidth == clientWidth; 320=320, 768/1280 = 753/1265 due to scrollbar). Also none with all 28 details open at 320 |
| Events shown vs archive.json | 28 of 28, 0 mismatches (date, title, category, text, source per event) |
| Months/commit labels | 12 months, labels match `commits_by_month`; quiet months show "no commits found" |
| Filters (each of 5, all off, all on) | pass; counts 16/17/26/26/27 match data |
| Click opens details | pass (hidden, aria-expanded toggles, close works) |
| Keyboard | Tab order: skip link, 5 chips, events. Enter opens, Space closes. Enter toggles a chip. Outline 3px solid white on every focused item |
| Reduced motion | with `reduce`: animation none, transition 0s, scroll-behavior auto. Without: animation `in`, smooth |
| Contrast | 27 distinct text/background pairs measured, lowest 6.68:1 (all >= 4.5) |
| Touch targets | min height 44 px (chips, events, button) |
| No-key path | prints "No API key, so no AI answer." plus summary; 0 network requests; nothing stored |
| Private info grep | no email, no phone, no key, no token (details below) |

## Raw output (key lines)
```
archive.json events: 28
[file 320]  {"sw":320,"cw":320,...,"events":28,"months":12,"count":"Showing 28 of 28 events.",... "wide":[]}  errors: 0
[file 768]  {"sw":753,"cw":753,...}  errors: 0
[file 1280] {"sw":1265,"cw":1265,...} errors: 0
[http 320]  ... errors: 1 ['log Failed to load resource: ... 404 ... http://127.0.0.1:8765/favicon.ico']
[http 768]  errors: 0
[http 1280] errors: 0
events matched: 28 of 28 mismatches: 0
filter off Code -> Showing 16 of 28 events. | pressed=false | 16 expected shown 16
filter off Research -> Showing 17 of 28 events. | 17 expected 17
filter off Video -> Showing 26 of 28 events. | 26 expected 26
filter off Language -> Showing 26 of 28 events. | 26 expected 26
filter off Photo -> Showing 27 of 28 events. | 27 expected 27
all off: Showing 0 of 28 events. | 12 notes
all on: Showing 28 of 28 events.
click: [true,false,"true",true,"false"]
Enter on event -> true detail hidden=false
Space on event -> false
Enter on chip -> false Showing 16 of 28 events.
reduced: {"anim":"none","trans":"0s","scroll":"auto"}
no-pref: {"anim":"in","scroll":"smooth"}
320 all details open: {"sw":320,"cw":320,"minBtn":44}
no-key answer: "No API key, so no AI answer.\n\nSummary (pre-written from the data, no AI):\n2026 holds 28 verified events and 276 commits in 36 repositories on 35 active days.\nThe busiest month was November with 119 commits. November and December together hold 221 of them.\nQuiet months ...: January, February, June, July, August, October.\nThe HaoYu ... 73 lessons, 5,400 words and 99 grammar patterns. The thesis PDF has 115 pages. The photo backup holds 21,640 files."
network after no-key click: []
empty q: Type a question first.
storage after no-key: {"ls":[],"ss":[]}
```
Data files: `site\data.js` and `site\data.json` are both JSON-identical to `data\archive.json` (PowerShell ConvertTo-Json compare: True, True). Stats sum: 9+29+3+14+119+102 = 276 = commits_2026.
Note: archive.json has 28 events (earlier notes said 27). The site shows 28, correct to the data.

## Spot check of 8 events against SOURCES.md
| Event / stat | SOURCES.md | Verdict |
|---|---|---|
| 276 commits, 36 repos, 35 active days | "Git (276 commits in 2026, 36 repos, 35 active days)" | match |
| HaoYu 73 lessons, 5,400 words, 99 patterns (2026-12-30) | same counts via Node on assets/data | match |
| Thesis 115 pages | "compile log says 115 pages" | match (SOURCES notes a folder README says 101; site uses 115, flagged there) |
| Thesis 492 PDFs (2026-12-28) | "492 PDFs under 04_Referensi" | count matches; "cited/new/unused/notes folders with an undo script" is not in SOURCES.md |
| Photos 21,640 files | "21,640 files at scan time" | match; no per-month photo events, as stated |
| Macrosegregation commits 2026-11-11 to 11-22 | "18 commits, 2026-11-11 to 2026-11-22" | dates match |
| Videos: quenching 12-30; fec/pixel reels 12-31 | file times 2026-12-30, 12-31 07:56, 12-31 10:05 | match |
| Empty months Jan, Feb, Jun, Jul, Aug, Oct | "No ... evidence ... Those months are empty" | match |

## Gemini box vs official docs
Read: [Interactions API overview](https://aistudio.google.com/docs/interactions-overview) and [text generation (REST)](https://aistudio.google.com/docs/text-generation.md) (ai.google.dev redirects to aistudio.google.com).
| Item | Site code | Official docs | Verdict |
|---|---|---|---|
| Endpoint | `POST https://generativelanguage.googleapis.com/v1beta/interactions` | same | match |
| Model | `gemini-helium` | `gemini-helium` in the REST and SDK examples | match |
| Key sent | header `x-goog-api-key` | same header | match |
| Version header | `Api-Revision: 2026-05-20` | same | match |
| Body | `{model, input, store:false}` | `model`, `input`; `store=false` is documented as the stateless opt-out | match |
| Response | `output_text`, else `steps[].type=model_output` -> content `text` | docs name both | match |
Intercepted fetch with a fake key `FAKEKEY123`: one POST to the URL above, key only in the `x-goog-api-key` header, not in the URL or body. Body is 11,143 chars (archive JSON + question).
Key storage: not in any file (grep clean). `localStorage` empty, cookie empty. The key is written to `sessionStorage["gk"]` (tab only; disclosed in the page text). Input is `type=password autocomplete=off`.
After a failed call the error is shown with the pre-written summary and the button re-enables.
UNTESTED: real Gemini call, browser CORS acceptance by Google, real response shape, quota/error messages.

## Private info grep (site files: app.js, data.js, data.json, index.html, style.css)
- Email regex: 0 hits. Phone regex: only ISO dates. Key/secret patterns (AIza, sk-, eyJ, sb_, token, Bearer, .env): 0 hits, except the intended `x-goog-api-key` header code.
- `localStorage`: 0 hits in the code.
- Local paths appear in every event "source" line, including `C:\Users\R9000P\Downloads\Draft Thesis...` (Windows user name) and `D:\Github\ahmadishamulayadyakmal.github.io` (repo name with the owner's full name). Not secret, but private-ish.

## Defects
| # | Severity | Defect |
|---|---|---|
| 1 | Low | Windows user name `R9000P` and local drive paths are shown in event sources and sent to Google with each Gemini question. Consider showing short names (e.g. "thesis folder (file dates)"). |
| 2 | Low | `/favicon.ico` 404 when served over http (console log error at 320 px run). Not seen on file://. |
| 3 | Low | `site\screens\_shot.mjs` ships inside the site folder and contains local paths and the Chrome path. Remove from the deploy. |
| 4 | Low | Three event details are not backed by SOURCES.md: "~18 MB" quenching video size; thesis folder "sorted into cited, new, unused and notes folders with an undo script"; "reference verification report written 2026-12-23". Likely true (from memory notes) but unlisted. |
| 5 | Info | Key sits in `sessionStorage` until the tab closes (script-readable). Acceptable and disclosed; not localStorage. |
| 6 | Info | SOURCES.md says the HaoYu start date and thesis page count (101 vs 115) are uncertain; the site shows 115 without a caveat on the page. |
| 7 | Info | Not tested: real devices, screen readers, Firefox/Safari, light mode (site is dark only), the SVG chart's non-colour cues. |

No High or Medium defects.
