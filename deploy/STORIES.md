# STORIES: sources for the longer stories (Round 6)

Text lives in `deploy/_src/*.json`; `deploy/build_stories.mjs` merges it into `data/archive.json`, `site/data.json` and `site/data.js`. Each event has 5 headed paragraphs (173-246 words) and key-number chips. Each active month has a 60-120 word intro. Quiet months (Jan, Feb, Jun, Jul, Aug, Oct) carry a one or two sentence honest note, with no events invented. All numbers below were read from the files named, on 2026-12-31. Paths are shortened: `GH` = the GitHub working folder, `Claude Code`, `Claude Thesis`, `Draft Thesis` = the thesis folder in Downloads.

Method: `git log --since=2026-01-01` for every date and commit count, READMEs for results, handover and report files for checks. Anything a source did not say was left out. Privacy: no user folder name, local path, email, phone, key, project id or private person's name is in the site text (regex scan of `site/data.json`: 0 hits).

## Months (intros)
Commit counts per month: `archive.json` stats (git, 36 repos). November total 119 against 55 for Jan to Oct (9+29+3+14). Quiet-month wording follows `data/SOURCES.md` ("Unverified / not found").

## Events
1. **Portfolio website repository started** (30 Mar). Source: git log of the portfolio site repo (7 commits on 30 Mar, 2 on 31 Mar, 1 on 6 Apr).
2. **Personal branding website relaunched** (23 Apr). Source: same git log (14 commits on 10 Apr, 3 on 21 Apr, 2 on 23 Apr = 20); sections from its `index.html`; April 29 = 20 + 9 Dicoding commits.
3. **Machine-learning CI workflow repositories** (25 Apr). Sources: git log of the three Dicoding repos; `Workflow-CI_Trial/README.md`, `.github/workflows/ci.yml`, `MLProject/modelling.py` (Random Forest, target depression_risk, Python 3.12.7, MLflow 2.19.0).
4. **Portfolio site revisions** (4 May). Source: git log and `git log --stat` of the 5 May commit (two Markdown documents, 209 and 177 lines added; a CSV removed).
5. **Directory web app built in one day** (28 Sep). Sources: git log of the directory app repo (14 commits); its `README.md` (stack, phases, status table, offline PGlite tests).
6. **Portfolio gets a continuous casting research section** (9 Nov). Sources: git log and `--stat` of 9 Nov; `assets/js/main.js` (four stage texts); `index.html` section "Inside Continuous Casting".
7. **Macrosegregation solver baseline committed** (11 Nov). Sources: git log bodies of the Origin of Inclusion repo (baseline v1.0 r4 and v1.1); its `README.md` (U71Mn, 380 x 280 mm, p2flow, 4.9 GB / 2.9 GB, ~20 h).
8. **Results chapter, figures and verification notes written** (18 Nov). Source: commit messages of 18 Nov in that repo (9 sections, 5 tables, 12 figures; 19 literature values; L-test results; 51 artefacts; sizes; audit of identical cases).
9. **Collision and interface model integrated** (22 Nov). Sources: commit messages of 21-22 Nov (I28 retracted, I29 capture rule, PDAS 195-859 um, 52 artefacts); README run list (I31 alpha=0 anchor).
10. **Metallurgy Project started** (24 Nov). Sources: git log of the Metallurgy Project repo (16 commits, W01-W04); its `README.md`.
11. **Twelve case repositories published** (25 Nov). Sources: same repo git log (25-27 Nov) and `README.md` (case table, C01 and C02 numbers; ten cases "Planned").
12. **Alloy Alchemist started** (25 Nov). Sources: git log of alloy-alchemist (21 commits); `README.md` (formulas, 101 tests, live demo link).
13. **SteelTutor built for #BuildHybridAI 2026** (27 Nov). Sources: git log of steel-tutor; `README.md` (12 topics, XP rules, 8 calculator checks, deadline, demo mode).
14. **Steel yield strength and rebar corrosion ML repos** (29 Nov). Sources: `ml-metallurgy/README.md` and `fatigue-corrosion/README.md` (results tables, data sizes), their git logs.
15. **Steel microstructure and energy models** (1 Dec). Sources: `steel-microstructure/README.md` (961 images, 0.834/0.769, grouped 0.870/0.630, baseline 0.637) and `steel-industry-energy/README.md` (8.36, 8.52, 20.14 kWh); git logs.
16. **Steel industry data dashboards** (2 Dec). Sources: git logs of the five repos (data refresh 3 Dec); headline numbers from `metallurgy-insight-hub/README.md`. Correction: the earlier card text said four repositories; the sources list five, so `text` now says five.
17. **Metallurgy Insight Hub created** (5 Dec). Sources: hub git log and the 8 Dec commit body (60 comparisons; 32/17/11; old page description; contrast); `README.md`.
18. **Investment dashboard** (12 Dec). Sources: git log (4 commits); `README.md` (stack, fallbacks, 8 s / 15 s limits, alerts). No amounts or brokers named.
19. **Alloy Alchemist README finished** (16 Dec). Source: alloy-alchemist `README.md` (features, 12 presets, MCP tools, limits, 1045 hand check).
20. **Steel defect detection verified** (22 Dec). Sources: `steel-defect-detection/README.md` (numbers) and git log (0.337 to 0.564 fix, last commit message).
21. **Thesis compiled with a reference verification report** (22 Dec). Sources: `01_Thesis_Final/INTEGRATOR_DONE.md` (101 pages), `Reference_Verification_Report.md` (105/2/2/0), `VERIFIER_REPORT.md` (doctoral template note), `05_Audit_Review/H_ALL_audit_DONE.md` (390 rows), `V4_check_DONE.md` (73 rows), `W4_writer_DONE.md` and the final `.log` (115 pages, 201 bibitems, 9 TODO).
22. **CathodeScreen v0.1** (28 Dec). Sources: `cathodescreen/README.md` (12,823 / 90 / 42 / 12; 0.26 V; 41-86 %), `docs/SHORTLIST.md`, file creation times (work from 28 Dec), git log (one commit, 30 Dec).
23. **Thesis reference library organised** (28 Dec). Sources: `README_FOLDERS.md`, `05_Audit_Review/O3_DONE.md`, `O4_DONE.md`, `R1_rename_DONE.md` (253), `R2_rename_DONE.md` (39 more, 3 unchanged), `S1_song2024_DONE.md` (OCR). 492 PDFs is the count already in `archive.json`; 117 cited is the folder count.
24. **HaoYu Chinese reading app** (30 Dec). Sources: HaoYu `README.md`, `_handover/V1_done.md` (5,400, sample 20/20), `I1_done.md` (60-sample check), `G2_done.md` (99 patterns, 15 categories), `H1_done.md` (HSK 3.0); counts from `data/SOURCES.md`.
25. **HaoYu goes live** (30 Dec). Sources: `_handover/S3_done.md` (design, 9 tests, rate-limit gap), `D1_done.md`, `F2_done.md`, `F3_done.md`, `U1_done.md`, `K10_check.md` (final live pass); migration file name dated 2026-12-30. No project ids or keys quoted.
26. **Quenching video rendered** (30 Dec). Sources: `src/quenching/script.json` (7 scenes), `timing.json` (duration 68.16 s), `out/quenching.mp4` (18.6 MB, 30 Dec).
27. **Fe-C phase diagram and PixelQuench Reels videos** (31 Dec). Sources: `out/final/fec_notes.md`, `fec_reels_notes.md` (87.03 s, values, fixes), `pixel_notes.md` (51.3 s, canvas, palette, flaws, reference not readable).
28. **Photo backup counted** (31 Dec). Source: `data/SOURCES.md` and `archive.json` stats (counts only; no photo opened).

## Not verified / left out
- Whether SteelTutor was submitted, whether the videos were posted, any view counts.
- Docker Hub push of the course workflow; plant validation of the inclusion model.
- Many more videos exist in the video folder than the 4 MP4 files counted in `archive.json` (data time). The Numbers section was left as it was, to stay consistent with the data; it should be refreshed in a later round.
- Stories mix tool-assisted work (scripts, AI-assisted audits and translations); the text says so where the sources do.
