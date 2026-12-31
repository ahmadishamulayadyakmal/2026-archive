window.ARCHIVE = {
  "title": "My 2026 Archive",
  "year": 2026,
  "generated": "2026-12-31",
  "note": "All facts come from git logs and file timestamps on the owner's machine. See SOURCES.md. Months with no verified event are empty on purpose.",
  "stats": {
    "git": {
      "repos_counted": 36,
      "commits_2026": 276,
      "active_commit_days_2026": 35,
      "commits_by_month": {
        "2026-03": 9,
        "2026-04": 29,
        "2026-05": 3,
        "2026-09": 14,
        "2026-11": 119,
        "2026-12": 102
      }
    },
    "haoyu": {
      "lessons": 73,
      "lessons_by_hsk_level": {
        "1": 10,
        "2": 12,
        "3": 12,
        "4": 12,
        "5": 10,
        "6": 12,
        "7-9": 5
      },
      "vocabulary_words": 5400,
      "vocabulary_by_hsk_level": {
        "1": 300,
        "2": 200,
        "3": 500,
        "4": 1000,
        "5": 1600,
        "6": 1800
      },
      "grammar_patterns": 99
    },
    "videos": {
      "rendered_mp4_files": 4,
      "remotion_source_folders": 4
    },
    "thesis": {
      "pdf_pages": 115,
      "reference_pdfs_in_folder": 492
    },
    "photos": {
      "files_in_backup_folder": 21640,
      "jpg": 17430,
      "mp4": 1547,
      "heic": 1159,
      "mov": 452,
      "png": 403,
      "jpeg": 380,
      "cr2": 202,
      "webp": 27
    }
  },
  "months": [
    {
      "month": "2026-01",
      "name": "January",
      "events": [],
      "intro": "No commit and no dated file that I can verify falls in January. That does not prove that nothing happened. It only means I have no record I can check, so this month stays quiet."
    },
    {
      "month": "2026-02",
      "name": "February",
      "events": [],
      "intro": "February is quiet too. None of the 36 repositories I counted has a commit in this month, and I found no dated file that proves any work. I would rather leave the month empty than fill it with guesses."
    },
    {
      "month": "2026-03",
      "name": "March",
      "events": [
        {
          "date": "2026-03-30",
          "title": "Portfolio website repository started",
          "category": "code",
          "text": "The first upload to the personal GitHub Pages site repository was made. The first full portfolio site commit followed on 2026-03-31.",
          "source": "git log: portfolio site repo",
          "story": [
            {
              "h": "What it was",
              "p": "On 30 March I uploaded the first files of my personal website to a GitHub Pages repository. It was a one-page portfolio, put online through the GitHub upload button, with no build tools and no framework."
            },
            {
              "h": "Why it mattered",
              "p": "I wanted one public place that shows what I studied and what I can do as a metallurgy engineer. A CV alone does not show work, and a website can link to it. It was also my first step into publishing code in 2026."
            },
            {
              "h": "How I did it",
              "p": "The first day was messy. I uploaded three batches of files, renamed one page to a trial version, and then deleted the trial pages and the first index file again. That made seven commits on 30 March. On 31 March I committed the page as the initial portfolio website, and then replaced the index page with a new version."
            },
            {
              "h": "The result",
              "p": "March has nine commits, all in this single repository. It is the only coding activity I can verify for the month, and the first public piece of work in this archive."
            },
            {
              "h": "What I learned and what came next",
              "p": "I learned to keep trial pages out of the main branch and to name versions clearly. On 6 April I added achievements and certificate sections, and later in April I rebuilt the whole site."
            }
          ],
          "chips": [
            [
              "Commits on 30 Mar",
              "7"
            ],
            [
              "Commits in March",
              "9"
            ],
            [
              "Host",
              "GitHub Pages"
            ]
          ]
        }
      ],
      "intro": "March is where the visible year starts. All 9 commits of the month sit in one repository: the first version of my personal website on GitHub Pages. I was learning how to publish something of my own, and the history shows it. There are uploads, a renamed trial page, deleted drafts and then a first clean version. It is a small month, but it is the first public piece of work in this archive, and everything after it builds on the habit of putting work online where other people can see it."
    },
    {
      "month": "2026-04",
      "name": "April",
      "events": [
        {
          "date": "2026-04-23",
          "title": "Personal branding website relaunched",
          "category": "code",
          "text": "The portfolio site was rebuilt as a personal branding website. Instagram and Weixin contact links were added the same day.",
          "source": "git log: portfolio site repo",
          "story": [
            {
              "h": "What it was",
              "p": "On 23 April I relaunched the portfolio as a personal branding website. The same day I added Instagram and Weixin to the contact section."
            },
            {
              "h": "Why it mattered",
              "p": "The March page was a first draft. I wanted a cleaner site that presents my background, skills, experience, education and contact details in one scroll. Today the page also has sections for research, certificates and projects, and it is the page I point people to."
            },
            {
              "h": "How I did it",
              "p": "April was mostly repository work. On 10 April I made 14 commits that uploaded and deleted documents and swapped my CV file. On 21 April I deleted the old index page and the documents and assets folders, to start from a clean state. On 23 April two commits followed: the initial personal branding site, and the new contact links."
            },
            {
              "h": "The result",
              "p": "The site repository has 20 commits in April. Together with the course repositories from 25 April, the month reaches 29 commits, the busiest month before November."
            },
            {
              "h": "What I learned and what came next",
              "p": "Deleting everything and restarting was faster than patching old files. I also learned that a personal site needs small, frequent revisions rather than one big release. Two more revisions followed on 4 May."
            }
          ],
          "chips": [
            [
              "Commits on 23 Apr",
              "2"
            ],
            [
              "Site commits in April",
              "20"
            ],
            [
              "All commits in April",
              "29"
            ]
          ]
        },
        {
          "date": "2026-04-25",
          "title": "Machine-learning CI workflow repositories",
          "category": "code",
          "text": "Three small repositories were pushed with an MLflow project and a GitHub Actions workflow. One commit fixed a run ID conflict when launched through the mlflow run command.",
          "source": "git log: Dicoding course repos",
          "story": [
            {
              "h": "What it was",
              "p": "On 25 April I pushed three small repositories for a Dicoding course on building machine-learning systems. One holds a data experiment, and two hold an MLflow project with a GitHub Actions workflow."
            },
            {
              "h": "Why it mattered",
              "p": "I wanted to learn how a model goes from a notebook to something that retrains automatically on every push. That is closer to how software teams work than a single script on one laptop."
            },
            {
              "h": "How I did it",
              "p": "The task was to predict a depression-risk label (low, medium or high) from a teen mental health dataset. A script cleans the data, and a Random Forest model is trained and logged with MLflow. The workflow installs Python 3.12.7 and MLflow 2.19.0, runs the MLflow project, picks up the latest run ID, saves the artefacts and builds a Docker image of the model."
            },
            {
              "h": "The result",
              "p": "Nine commits landed that day. Two fixes show what went wrong first: one replaced sys.argv with argparse and declared the MLflow parameters, and another resolved a run ID conflict when the project is launched with the mlflow run command."
            },
            {
              "h": "What I learned and what came next",
              "p": "Reproducible runs need declared parameters and a clean environment. I did not verify a Docker Hub push from the repository files, so I do not claim one. I reused the CI habit in later projects."
            }
          ],
          "chips": [
            [
              "Repositories",
              "3"
            ],
            [
              "Commits that day",
              "9"
            ],
            [
              "Model",
              "Random Forest"
            ],
            [
              "MLflow",
              "2.19.0"
            ],
            [
              "Python",
              "3.12.7"
            ]
          ]
        }
      ],
      "intro": "April brought 29 commits, the busiest month before November. Twenty of them were still the personal website, which I cleaned out, deleted and rebuilt as a personal branding site. At the end of the month I also pushed a first batch of small machine-learning repositories for a course, with a training script and an automated GitHub Actions workflow. This was the month where I stopped only writing pages and started to connect code, data and automation. It was practice work, but it taught me a workflow that I reused later in the year."
    },
    {
      "month": "2026-05",
      "name": "May",
      "events": [
        {
          "date": "2026-05-04",
          "title": "Portfolio site revisions",
          "category": "code",
          "text": "Revisions rev1 and rev1.1 were committed to the portfolio site, with a further update on 2026-05-05.",
          "source": "git log: portfolio site repo",
          "story": [
            {
              "h": "What it was",
              "p": "On 4 May I committed two revisions of the portfolio site, called rev1 and rev1.1. A third update followed on 5 May."
            },
            {
              "h": "Why it mattered",
              "p": "After the April rebuild I wanted to tidy the content before I showed the site to more people. These were small steps, but they kept the site current and consistent with my CV."
            },
            {
              "h": "How I did it",
              "p": "The 5 May update added two planning documents to the repository: a review of my certificates of about 209 lines and a projects guide of about 177 lines. It replaced a certificates CSV file with the Markdown review, and it changed the page script and the style sheet a little."
            },
            {
              "h": "The result",
              "p": "May has only three commits, all in this repository. They are the only verified activity of the month, so May is a light month in this archive."
            },
            {
              "h": "What I learned and what came next",
              "p": "Writing a review of my own certificates and projects showed me what the site was missing. The repository then stayed untouched until 9 November, when I added the continuous casting section."
            }
          ],
          "chips": [
            [
              "Commits",
              "3"
            ],
            [
              "Revisions",
              "rev1, rev1.1"
            ],
            [
              "New documents",
              "2"
            ]
          ]
        }
      ],
      "intro": "May has only 3 commits, all on the portfolio website. I committed two small revisions on 4 May and one more update on 5 May, which added two planning documents. After that the repository stayed untouched until November. I do not have a verified record of what else I did in May, so I claim nothing beyond these three commits. It was a short pause in the visible record, before a long quiet stretch."
    },
    {
      "month": "2026-06",
      "name": "June",
      "events": [],
      "intro": "No commit and no dated file that I can verify falls in June. The month is empty on purpose."
    },
    {
      "month": "2026-07",
      "name": "July",
      "events": [],
      "intro": "No commit and no dated file that I can verify falls in July. The month is empty on purpose."
    },
    {
      "month": "2026-08",
      "name": "August",
      "events": [],
      "intro": "No commit and no dated file that I can verify falls in August. The month is empty on purpose."
    },
    {
      "month": "2026-09",
      "name": "September",
      "events": [
        {
          "date": "2026-09-28",
          "title": "Directory web app built in one day",
          "category": "code",
          "text": "A directory web app was built in 14 commits on one day, from database schema and security tests to authentication and a redesigned home page.",
          "source": "git log: directory web app repo",
          "story": [
            {
              "h": "What it was",
              "p": "On 28 September I built an alumni directory for a regional organisation. Only verified members can see it. I made 14 commits in one day."
            },
            {
              "h": "Why it mattered",
              "p": "A directory holds personal data, so it must be safe before it is pretty. The README says the app was built with a focus on security and on Indonesian personal data protection law."
            },
            {
              "h": "How I did it",
              "p": "I worked in phases. Phase 1 was the project setup, the database schema, row-level security and security tests. Phase 2 was login and password handling. Phases 3 and 4 added member profiles with visibility settings and photos, two-factor login and an admin dashboard. Phase 5 was the searchable directory. Phase 6 was account help and account deletion. The stack was Next.js 16, TypeScript, Tailwind, shadcn/ui, Supabase, Zod and Cloudflare Turnstile. Database tests run offline with PGlite."
            },
            {
              "h": "The result",
              "p": "The README marks phases 1 to 6 as done and live in production. A new design, program and education columns, automatic home page statistics and the final privacy policy text were added the same day."
            },
            {
              "h": "What I learned and what came next",
              "p": "Two bugs taught me something: a server action file may not export constants, and a button class name must be a string. Phase 7, hardening and a launch checklist, was still in progress in the README."
            }
          ],
          "chips": [
            [
              "Commits",
              "14"
            ],
            [
              "Day",
              "28 Sep"
            ],
            [
              "Framework",
              "Next.js 16"
            ],
            [
              "Database",
              "Postgres + RLS"
            ],
            [
              "Phases done",
              "1 to 6"
            ]
          ]
        }
      ],
      "intro": "September has one event, and it is a dense one. On 28 September I built a members-only alumni directory web app in 14 commits in a single day. It went from the database design and its security tests to login, profiles, a searchable directory and a redesigned home page. The rest of the month has no verified record. I include this day because it shows how much I could finish in one focused push once I had learned a modern web stack, and because the app was built for a real organisation, not as a tutorial."
    },
    {
      "month": "2026-10",
      "name": "October",
      "events": [],
      "intro": "No commit and no dated file that I can verify falls in October. The month is empty on purpose."
    },
    {
      "month": "2026-11",
      "name": "November",
      "events": [
        {
          "date": "2026-11-09",
          "title": "Portfolio gets a continuous casting research section",
          "category": "code",
          "text": "The site gained interactive animations and a continuous casting research section, and its content was updated to match a new CV.",
          "source": "git log: portfolio site repo",
          "story": [
            {
              "h": "What it was",
              "p": "On 9 November my personal website got its biggest update since April: interactive animations and a section called Inside Continuous Casting."
            },
            {
              "h": "Why it mattered",
              "p": "My master's research is about inclusions in continuous casting. Most people cannot picture that process from a paper, so I wanted a visitor to follow the steel with their own eyes."
            },
            {
              "h": "How I did it",
              "p": "The section is an interactive diagram of the process with four stages: ladle, tundish, mold and strand. Each stage has its own text. The ladle is about refining and deoxidation, the tundish is a buffer where inclusions can float up, and the mold is where the jet of steel can carry inclusions deep into the liquid pool. Three commits went in that day. One updated the page content to match my new CV, with about 170 changed lines in the index page. Another added six course certificate files and filled in their years."
            },
            {
              "h": "The result",
              "p": "The site now links my research to a picture that a visitor can click through, next to the experience, education and projects sections."
            },
            {
              "h": "What I learned and what came next",
              "p": "Explaining a model in a small interactive page forced me to say what each stage really does. The same continuous casting case was the base of the solver work two days later."
            }
          ],
          "chips": [
            [
              "Commits on 9 Nov",
              "3"
            ],
            [
              "Stages shown",
              "4"
            ],
            [
              "Page edits",
              "170 lines"
            ]
          ]
        },
        {
          "date": "2026-11-11",
          "title": "Macrosegregation solver baseline committed",
          "category": "research",
          "text": "Two baseline commits froze the Fortran solver state before version 1.1 of a steel inclusion and macrosegregation project.",
          "source": "git log: Inclusion Growth project",
          "story": [
            {
              "h": "What it was",
              "p": "On 11 November I froze the state of my Fortran solver in two commits: the master state before version 1.1, and then the baseline of version 1.1. The project is about where large inclusions in a U71Mn bloom (380 by 280 mm) come from during continuous casting."
            },
            {
              "h": "Why it mattered",
              "p": "A simulation result is only worth something if I can say which code produced it. Before I changed anything more, I wanted a fixed point that every later result could be traced back to."
            },
            {
              "h": "How I did it",
              "p": "The first commit, baseline v1.0 r4, records the master state before the change and is identical to the snapshots of four earlier sub-projects. The second, baseline v1.1, adds three options (fc_cap, ws_mode and avg_out) and restart fixes taken from the development solvers v12 to v14. The mold and nozzle inputs stayed the same. The workspace holds a 3-D flow solver called p2flow, a particle-tracking solver and a sectional population-balance script. The 3-D flow fields are large, 4.9 GB and 2.9 GB, and a flow run takes about 20 hours."
            },
            {
              "h": "The result",
              "p": "The repository had 18 commits between 11 and 22 November, and everything after the baseline can be compared with it."
            },
            {
              "h": "What I learned and what came next",
              "p": "Version tags are cheap, and reruns are not. The next week produced a results chapter and a long verification."
            }
          ],
          "chips": [
            [
              "Commits",
              "2"
            ],
            [
              "Baseline",
              "v1.0 and v1.1"
            ],
            [
              "Bloom",
              "380 x 280 mm"
            ],
            [
              "Steel",
              "U71Mn"
            ]
          ]
        },
        {
          "date": "2026-11-18",
          "title": "Results chapter, figures and verification notes written",
          "category": "research",
          "text": "In one day the project got a ready-to-use results chapter with figures, a literature-based mechanism check and journal-style figure package.",
          "source": "git log: Inclusion Growth project",
          "story": [
            {
              "h": "What it was",
              "p": "On 18 November I turned my simulation results into a ready-to-use results chapter, wrote a verification plan based on published papers, and built a figure package in journal style."
            },
            {
              "h": "Why it mattered",
              "p": "I had no plant data for this project, so I could not check the model against measurements. The honest alternative was to test the mechanism against numbers that other researchers have published."
            },
            {
              "h": "How I did it",
              "p": "The chapter has 9 sections, 5 tables and 12 numbered figures, built from existing results with no new numbers. The verification used 19 published values with their DOIs. Three tests passed: particle scale at 0.37 to 0.49 times the reference, mass of particles of 50 micrometres or more at 1.00 to 1.07 times, and a size ceiling of 34.8 micrometres. The position test failed. My diagnosis was that the solver captured particles where they sat, without any pushing physics. The figure package has 51 items (23 pre-simulation figures, 4 for electromagnetic stirring, 13 result figures, 2 appendix figures and 9 tables), in print widths of 84, 112 and 131 mm."
            },
            {
              "h": "The result",
              "p": "An audit that day also showed that two pairs of cases (C0 with F1, and M1 with MF1) were identical up to 6.6 m, because a flow field was borrowed. I wrote that into the notes instead of hiding it."
            },
            {
              "h": "What I learned and what came next",
              "p": "A failed test is useful, because it told me what physics was missing. I then tried a pushing model, which I withdrew three days later."
            }
          ],
          "chips": [
            [
              "Commits",
              "15"
            ],
            [
              "Results chapter",
              "9 sections"
            ],
            [
              "Figures and tables",
              "51"
            ],
            [
              "Literature values",
              "19"
            ]
          ]
        },
        {
          "date": "2026-11-22",
          "title": "Collision and interface model integrated",
          "category": "research",
          "text": "The final package of the inclusion growth project received the I31 collision and interface model and a completed manuscript discussion.",
          "source": "git log: Inclusion Growth project",
          "story": [
            {
              "h": "What it was",
              "p": "On 22 November the final package of the inclusion project received the I31 collision and interface model, and the manuscript got a full discussion section."
            },
            {
              "h": "Why it mattered",
              "p": "Inclusions meet each other and the solidifying front. A model that ignores both cannot say how large the particles get or where they stay."
            },
            {
              "h": "How I did it",
              "p": "On 21 November I withdrew my earlier pushing model (I28). I replaced it with a capture rule based on published work: a particle smaller than the local dendrite arm spacing is trapped when it touches the front, and a larger one follows a dynamic criterion and may return to the liquid. The local spacing ranges from 195 to 859 micrometres. I reran four particle cases and an ablation test. On 22 November I added the discussion, a one-page synthesis of the corrected results, and the I31 collision model, with a check that the zero-collision case matches the earlier run bit for bit. The package was regenerated with 52 items, and its structure check reported no problems."
            },
            {
              "h": "The result",
              "p": "The final package contains the solver, the verification, the figures and a manuscript in the Springer Nature journal template."
            },
            {
              "h": "What I learned and what came next",
              "p": "Withdrawing my own model was hard but right, because the published rule was better supported. The results remain model results without plant validation."
            }
          ],
          "chips": [
            [
              "Artefacts",
              "52"
            ],
            [
              "Local PDAS range",
              "195 to 859 um"
            ],
            [
              "Commits 21 to 22 Nov",
              "4"
            ]
          ]
        },
        {
          "date": "2026-11-24",
          "title": "Metallurgy Project started",
          "category": "research",
          "text": "A multi-week metallurgy and machine-learning project began with a repository skeleton and a reproducible environment. By 2026-11-27 it had 16 commits.",
          "source": "git log: Metallurgy Project repo",
          "story": [
            {
              "h": "What it was",
              "p": "On 24 November I started a planning repository for a computational metallurgy portfolio. By 27 November it had 16 commits."
            },
            {
              "h": "Why it mattered",
              "p": "I wanted my learning to add up to something that a reader can follow, instead of a pile of unrelated notebooks. The README describes twelve self-contained case studies along an integrated computational materials engineering workflow, using only open data."
            },
            {
              "h": "How I did it",
              "p": "The first four commits were small steps named W01 to W04: a repository skeleton, a reproducible environment, and skeletons for two helper libraries called libthermo and metalkit. Then I restructured the workspace into twelve future GitHub repositories, added a plan for a second year, and rewrote the portfolio around real industrial cases."
            },
            {
              "h": "The result",
              "p": "The root repository was prepared for publication. Its README lists the 12 cases, from reproducible steel models and data quality to solidification solvers, defect detection and a final evidence audit."
            },
            {
              "h": "What I learned and what came next",
              "p": "A plan is only honest if its status column is honest. At that time only two cases were marked completed and the others were planned. The case repositories were published the next day."
            }
          ],
          "chips": [
            [
              "Commits by 27 Nov",
              "16"
            ],
            [
              "Planned case repos",
              "12"
            ],
            [
              "First steps",
              "W01 to W04"
            ]
          ]
        },
        {
          "date": "2026-11-25",
          "title": "Twelve case repositories published",
          "category": "code",
          "text": "Case repositories for steel models, data quality, solidification, defect detection, microstructure, phase-field, LPBF, quenching, hydrogen fatigue and an evidence audit were first imported.",
          "source": "git log: case repos, first commit dates",
          "story": [
            {
              "h": "What it was",
              "p": "On 25 November the twelve case repositories of the portfolio were first imported to GitHub, each as a self-contained project."
            },
            {
              "h": "Why it mattered",
              "p": "Industrial and academic models often cannot be reproduced, leak data between training and test sets, or hide their uncertainty. The portfolio tries to do the opposite, and it uses open datasets only."
            },
            {
              "h": "How I did it",
              "p": "I standardised one skeleton for all twelve repositories, wrote a case dossier for each, and renamed them with names that say what problem they solve. The cases cover steel models, data quality, solidification, alloy screening, soft sensors, defect segmentation, macrosegregation CFD, phase-field grain growth, laser powder bed fusion, quench distortion, hydrogen fatigue and an evidence audit."
            },
            {
              "h": "The result",
              "p": "Case 1 reports 0.8185 accuracy and 0.8319 macro F1 on a steel plate fault set, and a mean absolute error of 77.47 MPa on a steel strength benchmark, with 90 percent prediction intervals that covered 90.42 percent of cases. Case 2, a data quality gate, applies 64 rules to 37,293 records from three open databases, and lifted one classifier from 0.7474 to 0.7856 accuracy."
            },
            {
              "h": "What I learned and what came next",
              "p": "On the first days only these two cases were marked completed. The README says the other ten were planned, and I kept that status visible instead of rounding it up."
            }
          ],
          "chips": [
            [
              "Repositories",
              "12"
            ],
            [
              "Completed cases",
              "2"
            ],
            [
              "Rules in data gate",
              "64"
            ],
            [
              "Records checked",
              "37,293"
            ]
          ]
        },
        {
          "date": "2026-11-25",
          "title": "Alloy Alchemist started",
          "category": "code",
          "text": "The Alloy Alchemist project for the Kiroween 2026 challenge was first committed. It reached 21 commits by 2026-12-16.",
          "source": "git log: alloy-alchemist",
          "story": [
            {
              "h": "What it was",
              "p": "Alloy Alchemist is a web app where sliders set a steel composition, and the app shows the predicted microstructure, a hardness band and a heat treatment suggestion. I first committed it on 25 November for the Kiroween 2026 challenge, in the Frankenstein category."
            },
            {
              "h": "Why it mattered",
              "p": "I wanted to stitch 1960s metallurgy equations to a modern interface, so that a student can feel how carbon and alloying elements change a steel."
            },
            {
              "h": "How I did it",
              "p": "Every number comes from a named empirical equation: the IIW carbon equivalent and the Andrews 1965 equations for Ms and Ac3. The first day gave a warm light theme and a motion system. On 30 November I fixed clamped temperatures in the engine, added applicability checks and named sources, and built animated numbers and a Voronoi microstructure picture. I also added Kiro hooks and specs, CI and a Vercel configuration."
            },
            {
              "h": "The result",
              "p": "By 16 December the repository had 21 commits and a test suite of 101 tests. The README links a live demo on Vercel."
            },
            {
              "h": "What I learned and what came next",
              "p": "I decided early not to invent formulas. All results are educational estimates, and the README lists the limits. Compare mode, design briefs and an MCP server followed on 2 December."
            }
          ],
          "chips": [
            [
              "Commits by 16 Dec",
              "21"
            ],
            [
              "Started",
              "25 Nov"
            ],
            [
              "Challenge",
              "Kiroween 2026"
            ],
            [
              "Tests",
              "101"
            ]
          ]
        },
        {
          "date": "2026-11-27",
          "title": "SteelTutor built for #BuildHybridAI 2026",
          "category": "code",
          "text": "SteelTutor, a steel-learning app with 12 topics, image support, text-to-speech and calculators, was committed and merged for submission by 2026-11-30.",
          "source": "git log: steel-tutor",
          "story": [
            {
              "h": "What it was",
              "p": "SteelTutor is a Chrome web app that teaches metallurgy with a hybrid AI design. Gemini Nano runs on the device for simple explanations, and cloud Gemini answers deeper questions, both through Firebase AI Logic. I made the first commit on 27 November."
            },
            {
              "h": "Why it mattered",
              "p": "I had a series of metallurgy topics and wanted people to learn them by doing. The submission deadline in the README was 30 November, 14:00 Pacific time."
            },
            {
              "h": "How I did it",
              "p": "On the first day I moved the app to current Gemini models, added App Check and a Firebase Hosting config, wrote a demo video script, and removed personal details from the public repository. On 30 November I added the 12 topics, with quizzes, calculators, simulations and progress tracking. Each topic has a hands-on lab with a discovery challenge. Learners earn XP: 10 for a visited topic, 25 for a solved lab and 15 for a correct quiz answer."
            },
            {
              "h": "The result",
              "p": "A pull request marked ready for submission was merged on 30 November. The calculators (carbon equivalent, Ms and Ac3) are deterministic and have 8 checks. Without a Firebase config the app runs in a demo mode that never fakes a live AI result."
            },
            {
              "h": "What I learned and what came next",
              "p": "A hybrid design needs honest labels, so the app always says where an answer ran. I did not verify the final submission status from the files, so I do not claim one."
            }
          ],
          "chips": [
            [
              "Topics",
              "12"
            ],
            [
              "Simulations",
              "12"
            ],
            [
              "Calculator checks",
              "8"
            ],
            [
              "Deadline",
              "30 Nov"
            ]
          ]
        },
        {
          "date": "2026-11-29",
          "title": "Steel yield strength and rebar corrosion ML repos",
          "category": "research",
          "text": "Two machine-learning repositories were started: one predicting steel yield strength from composition and one predicting residual strength of corroded steel bars.",
          "source": "git log: ml-metallurgy, fatigue-corrosion",
          "story": [
            {
              "h": "What it was",
              "p": "On 29 November I started two machine-learning repositories that look at the two ends of a steel's life. One predicts the yield strength of steel from its composition. The other predicts the residual yield strength of corroded reinforcing bars."
            },
            {
              "h": "Why it mattered",
              "p": "A model that looks great on a random split can fail on a new paper or a new laboratory. I wanted to measure that gap instead of reporting only the flattering number."
            },
            {
              "h": "How I did it",
              "p": "The first repository uses 312 rows of a public steel benchmark and 12,308 clean rows from a research preprint dataset. The second uses open corrosion data. Both run as notebooks that open in Colab or Kaggle. I compared a random 80/20 split with a split grouped by paper or study, and with leave-one-family-out."
            },
            {
              "h": "The result",
              "p": "For yield strength, R2 is 0.801 on a random split but 0.374 when whole papers are held out, with an RMSE of 321 MPa. For corroded bars, R2 is 0.923 on a random split and 0.547 grouped by study, with an RMSE of 81.4 MPa. The top features were carbon, carbon equivalent, titanium and chromium for steel, and residual area ratio, mass loss and exposure time for bars."
            },
            {
              "h": "What I learned and what came next",
              "p": "The gap is the finding. For bars, tuning did not beat the untuned model on the honest metric, and I reported that. Physics features and audit fixes came on 1 and 2 December."
            }
          ],
          "chips": [
            [
              "Yield R2, random split",
              "0.801"
            ],
            [
              "Yield R2, grouped by paper",
              "0.374"
            ],
            [
              "Rebar R2, grouped by study",
              "0.547"
            ]
          ]
        }
      ],
      "intro": "November is where the year changes speed: 119 commits, more than the first ten months together (55). Three threads ran side by side. The first was my master's research on how inclusions grow and move in a continuous casting bloom, with a Fortran solver, a results chapter and a figure package. The second was a portfolio of twelve metallurgy case repositories, with machine-learning and data-quality work. The third was two competition apps, Alloy Alchemist and SteelTutor. I also gave my personal website a continuous casting section. It was the first month where research, code and teaching tools clearly fed each other."
    },
    {
      "month": "2026-12",
      "name": "December",
      "events": [
        {
          "date": "2026-12-01",
          "title": "Steel microstructure and energy models",
          "category": "research",
          "text": "A microstructure classifier (ResNet18 on UHCSDB) and a steel industry energy model were started. A U-Net segmentation model was added on 2026-12-21.",
          "source": "git log: steel-microstructure, steel-industry-energy",
          "story": [
            {
              "h": "What it was",
              "p": "On 1 December I started two models: a classifier for steel microstructure images, and a forecast of a steel plant's electricity use. On 21 December I added a U-Net segmentation model to the microstructure project."
            },
            {
              "h": "Why it mattered",
              "p": "A metallurgist who looks at an electron micrograph first asks which microconstituent it is. A load forecast helps plan heavy loads a day ahead instead of reacting to them."
            },
            {
              "h": "How I did it",
              "p": "The classifier uses 961 micrographs of one ultrahigh-carbon steel in 7 classes. I fine-tuned a ResNet18 for 12 epochs on a Colab T4 GPU with class weights. The energy model forecasts 15-minute usage for a plant in South Korea from 35,040 rows. It is trained on January to October 2018 and tested once on November and December."
            },
            {
              "h": "The result",
              "p": "The classifier reaches 0.834 accuracy and 0.769 macro F1 on a test set of 145 images, while the best pixel baseline reached 0.637. When whole annealing conditions are held out, macro F1 drops to 0.630. For energy, the baseline model gets an RMSE of 8.36 kWh, against 20.14 for a naive hour-of-week mean."
            },
            {
              "h": "What I learned and what came next",
              "p": "A tuned XGBoost (8.52) did not beat the simple baseline, so I named the baseline the final model. Audit fixes for both repositories followed on 2 December."
            }
          ],
          "chips": [
            [
              "Micrographs",
              "961"
            ],
            [
              "Test accuracy",
              "0.834"
            ],
            [
              "Grouped macro-F1",
              "0.630"
            ],
            [
              "Energy RMSE",
              "8.36 kWh"
            ]
          ]
        },
        {
          "date": "2026-12-02",
          "title": "Steel industry data dashboards",
          "category": "research",
          "text": "Five repositories on China steel, Indonesian nickel downstream, the Indonesian nickel smelter map, steel demand and circular carbon were started. Each got a data refresh on 2026-12-03.",
          "source": "git log: china-steel-overview, indonesia-*, steel-demand-forecast, steel-circular-carbon",
          "story": [
            {
              "h": "What it was",
              "p": "On 2 December I started five data repositories about the steel and nickel industries: a China steel overview, Indonesian nickel downstream, an Indonesian mining and smelter map, a steel demand forecast and a circular carbon study. Each got a data refresh on 3 December."
            },
            {
              "h": "Why it mattered",
              "p": "I wanted to understand the industry that my metallurgy work sits in, with numbers that I can source."
            },
            {
              "h": "How I did it",
              "p": "I used published sources such as worldsteel, China customs data, USGS and the BIR recycling report, and recorded the year of every figure. The refresh on 3 December pulled in 2025 trade data, the 2026 year to date, the USGS Minerals Yearbook 2024 and the half-year 2026 recycling update."
            },
            {
              "h": "The result",
              "p": "The numbers say that China made 960.8 million tonnes of crude steel in 2025, 52.0 percent of the world. Indonesia mined 2.31 million tonnes of nickel in 2024. The smelter map shows 24 facilities after one correction. China's apparent steel use was 796.0 million tonnes in 2025."
            },
            {
              "h": "What I learned and what came next",
              "p": "Each repository carries a refresh check and a schedule note, because these numbers get old. Three days later I built a hub that compares them with each other."
            }
          ],
          "chips": [
            [
              "Repositories",
              "5"
            ],
            [
              "China crude steel 2025",
              "960.8 Mt"
            ],
            [
              "Nickel smelter map",
              "24 sites"
            ],
            [
              "Refresh",
              "3 Dec"
            ]
          ]
        },
        {
          "date": "2026-12-05",
          "title": "Metallurgy Insight Hub created",
          "category": "code",
          "text": "A unified hub joined 9 repositories with a shared data layer and a consistency checker. The hub dashboard was redesigned by 2026-12-08.",
          "source": "git log: metallurgy-insight-hub",
          "story": [
            {
              "h": "What it was",
              "p": "On 5 December I created the Metallurgy Insight Hub, one dashboard that links nine business-insight repositories on the metallurgy industry and checks whether the numbers they share agree."
            },
            {
              "h": "Why it mattered",
              "p": "Nine repositories can contradict each other without anyone noticing. The question the hub exists for is simple: can I quote this number?"
            },
            {
              "h": "How I did it",
              "p": "The first version joined the nine repositories with a shared data layer and a consistency checker that runs 60 comparisons. On 8 December I redesigned the page around the quoting question. The old page was nine dense text cards, two raw tables and a 367-line report. The new one has five summary tiles, headline cards that can be filtered and searched, a table of shared numbers with a verdict per row, and expandable findings sorted by severity. It is mobile-first, and text contrast is at least 4.5 to 1."
            },
            {
              "h": "The result",
              "p": "Of the 60 comparisons, 32 agree, 17 need a decision and 11 are coverage gaps. The README says the hub was built locally and nothing was pushed from it."
            },
            {
              "h": "What I learned and what came next",
              "p": "A check that finds disagreements is more useful than a page that only shows numbers. The 17 open decisions are the to-do list for the nine repositories."
            }
          ],
          "chips": [
            [
              "Repositories joined",
              "9"
            ],
            [
              "Comparisons",
              "60"
            ],
            [
              "Agree",
              "32"
            ],
            [
              "Need a decision",
              "17"
            ],
            [
              "Coverage gaps",
              "11"
            ]
          ]
        },
        {
          "date": "2026-12-12",
          "title": "Investment dashboard",
          "category": "code",
          "text": "An investment dashboard was built with Next.js, with price fallbacks, database rules and cron alerts.",
          "source": "git log: investment-dashboard",
          "story": [
            {
              "h": "What it was",
              "p": "On 12 December I built a web dashboard to follow my own investment portfolio in real time. It covers digital gold, Indonesian stocks, Bitcoin and two currencies."
            },
            {
              "h": "Why it mattered",
              "p": "I wanted to see total value, profit and allocation in one place. Two of the platforms I use have no public API for balances, so amounts are typed in by hand, and only market prices are fetched automatically."
            },
            {
              "h": "How I did it",
              "p": "It runs on Next.js 16 with Firebase for login and the database, and a Vercel cron job. Every price has a fallback source. Each fetch is limited to 8 seconds and cached for 15 seconds on the server. If one source fails, the asset falls back to its cost value, so the total does not collapse. There are price alerts through browser and Telegram notifications, an allocation view with rebalancing hints, CSV export and a privacy mode that hides amounts."
            },
            {
              "h": "The result",
              "p": "Four commits that day took it from the Create Next App starter to price fallbacks, database rules, cron alerts and verification, with deploy notes."
            },
            {
              "h": "What I learned and what came next",
              "p": "Designing for failure mattered more than the charts. I do not show any amounts here, on purpose."
            }
          ],
          "chips": [
            [
              "Commits",
              "4"
            ],
            [
              "Day",
              "12 Dec"
            ],
            [
              "Framework",
              "Next.js 16"
            ],
            [
              "Fetch limit",
              "8 s"
            ],
            [
              "Cache",
              "15 s"
            ]
          ]
        },
        {
          "date": "2026-12-16",
          "title": "Alloy Alchemist README finished",
          "category": "code",
          "text": "The last Alloy Alchemist commit rewrote the README with demo, screenshots, run steps, sources, limits and tests.",
          "source": "git log: alloy-alchemist",
          "story": [
            {
              "h": "What it was",
              "p": "The last Alloy Alchemist commit, on 16 December, rewrote the README in clear English: a demo, screenshots, how to run it, sources, limits and tests."
            },
            {
              "h": "Why it mattered",
              "p": "A project that nobody can understand is not finished. The README is what a reviewer reads first."
            },
            {
              "h": "How I did it",
              "p": "The app by then had 12 presets, a compare mode with a plain reason for each row, three design briefs, a one-page print report, a share link that stores the composition in the URL, and a quench replay that is clearly not a real cooling curve. It warns that the carbon equivalent does not apply to austenitic stainless steel. A small MCP server offers three tools: analyze steel, list presets and explain source. A demo walkthrough shows a hand check: the carbon equivalent of 1045 is 0.575."
            },
            {
              "h": "The result",
              "p": "The README lists its limits openly: results are educational estimates, the diagram is schematic, and the datasheet sources are secondary. Loading the MCP server in the Kiro IDE was not verified."
            },
            {
              "h": "What I learned and what came next",
              "p": "Writing the limits section was the most useful part. It stopped me from over-claiming and told me what I should check next."
            }
          ],
          "chips": [
            [
              "Presets",
              "12"
            ],
            [
              "Tests",
              "101 in 6 files"
            ],
            [
              "MCP tools",
              "3"
            ],
            [
              "Last commit",
              "16 Dec"
            ]
          ]
        },
        {
          "date": "2026-12-22",
          "title": "Steel defect detection verified",
          "category": "research",
          "text": "The steel defect detection repository got its last commit with verifier fixes. It has 21 commits in total.",
          "source": "git log: steel-defect-detection",
          "story": [
            {
              "h": "What it was",
              "p": "The steel defect detection repository got its last commit on 22 December, with fixes after an independent verification. It has 21 commits."
            },
            {
              "h": "Why it mattered",
              "p": "A defect detector on a production line must not only find defects. It must also stay quiet on good steel. A single score hides that."
            },
            {
              "h": "How I did it",
              "p": "The data is the Severstal steel sheet set: 12,568 training images and four defect classes. A small U-Net started at 0.132 mean Dice. After I fixed a checkpoint selection error, a compact U-Net reached 0.564 on the test split. An EfficientNet-B3 U-Net reached 0.6326 plus or minus 0.0196 over three seeds. I also tested oversampling of the rare class, a cross-dataset probe on two other defect sets, and the leakage between neighbouring frames, measured with a perceptual hash."
            },
            {
              "h": "The result",
              "p": "The clean-image evaluation was the hard truth. At the default setting the model flags 95.86 percent of defect-free images, although it finds almost every defect image. The verifier asked me to clarify the clean-image split and a note on standard deviation, and I committed the leakage report."
            },
            {
              "h": "What I learned and what came next",
              "p": "The headline number counts defect rows only. It is not an accuracy, and the README says so first. Not validated: one plant, one camera and no cross-plant test."
            }
          ],
          "chips": [
            [
              "Commits",
              "21"
            ],
            [
              "Mean Dice, final",
              "0.6326"
            ],
            [
              "False alarm rate",
              "0.9586"
            ],
            [
              "Seeds",
              "3"
            ]
          ]
        },
        {
          "date": "2026-12-22",
          "title": "Thesis compiled with a reference verification report",
          "category": "research",
          "text": "The USTB thesis on U71Mn heavy-rail steel was compiled in LaTeX, and a reference verification report was written on 2026-12-23. The final compile on 2026-12-29 produced a 115-page PDF.",
          "source": "thesis folder/01_Thesis_Final (file dates, compile log)",
          "story": [
            {
              "h": "What it was",
              "p": "On 22 December my USTB master's thesis on U71Mn heavy-rail steel was compiled from one LaTeX file, and on 23 December I wrote a reference verification report. The final compile on 29 December gave 115 pages."
            },
            {
              "h": "Why it mattered",
              "p": "A thesis stands on its references. One wrong DOI or an unsupported claim is a real risk, and with more than 100 sources I could not check them by eye."
            },
            {
              "h": "How I did it",
              "p": "The first XeLaTeX build gave 101 pages. Scripts compared 109 references with Crossref, OpenAlex and OpenLibrary: 105 were fine, 2 needed a fix (a wrong DOI and a wrong issue number), 2 could not be verified and none was fake. Later, a sentence-level audit read the cited PDFs against 390 sentences: 282 supported, 93 partial, 8 not supported and 7 unreadable. I fixed the findings, and an independent re-check of 73 sentences found 66 supported, 7 partial and none not supported."
            },
            {
              "h": "The result",
              "p": "The last build has 115 pages and 201 bibliography items, none uncited, and no undefined citation or reference. Nine TODO lines remain, and the layout warnings are known."
            },
            {
              "h": "What I learned and what came next",
              "p": "The checks were scripted and AI-assisted, and they did not replace my own reading of the key papers. I also noted that the cover template was for a doctoral thesis and must be compared with the school's master template."
            }
          ],
          "chips": [
            [
              "First compile",
              "101 pages"
            ],
            [
              "Final compile",
              "115 pages"
            ],
            [
              "References checked",
              "109"
            ],
            [
              "Citation audit",
              "390 sentences"
            ]
          ]
        },
        {
          "date": "2026-12-28",
          "title": "CathodeScreen v0.1",
          "category": "research",
          "text": "A tool to screen lithium and sodium cathode materials was committed with a data pipeline, voltage models and a web viewer. A separate cathodescreen repository with one commit was created on 2026-12-30.",
          "source": "git log: cathodescreen",
          "story": [
            {
              "h": "What it was",
              "p": "CathodeScreen is a tool that screens lithium and sodium cathode materials. The question: which battery materials are worth testing next? Work began on 28 December, and the v0.1 commit was made on 30 December."
            },
            {
              "h": "Why it mattered",
              "p": "A new cathode can take weeks to test in a lab, and many of today's cathodes contain expensive cobalt. A computer can narrow thousands of options to a short list first."
            },
            {
              "h": "How I did it",
              "p": "Known and possible materials come from open databases. Two models predict voltage, one from the formula and one from the crystal structure, and their average comes with a 90 percent range that held 90 percent of the time in tests. I filtered for high energy and near stability, and left out cobalt and toxic or very expensive elements. Two general atomistic models then relaxed each material as the ions left. A web viewer lets you set the filters yourself."
            },
            {
              "h": "The result",
              "p": "Of 12,823 materials, 90 finalists remained, 42 passed the second check and 12 became candidates. The voltage error is 0.26 V on average against quantum calculations. The predicted charge is optimistic: for seven known materials, real cells gave 41 to 86 percent of the prediction."
            },
            {
              "h": "What I learned and what came next",
              "p": "These are leads, not discoveries. Nothing was tested in a lab, and no battery life, safety or manufacturing check was made."
            }
          ],
          "chips": [
            [
              "Materials screened",
              "12,823"
            ],
            [
              "Finalists",
              "90"
            ],
            [
              "Passed second check",
              "42"
            ],
            [
              "Candidates",
              "12"
            ],
            [
              "Voltage error",
              "0.26 V"
            ]
          ]
        },
        {
          "date": "2026-12-28",
          "title": "Thesis reference library organised",
          "category": "research",
          "text": "The thesis reference folder holds 492 PDFs, sorted into cited, new, unused and notes folders with an undo script.",
          "source": "thesis folder/README_FOLDERS.md and 04_Referensi",
          "story": [
            {
              "h": "What it was",
              "p": "The reference folder of my thesis holds 492 PDFs. In December I sorted them into folders for cited, new, unused and other notes, and gave the files one naming style."
            },
            {
              "h": "Why it mattered",
              "p": "Many files had names like a DOI or a number, and some were duplicates. A thesis needs a library that you can search and trust."
            },
            {
              "h": "How I did it",
              "p": "On 23 December a first pass moved the files into folders, and it wrote a map and an undo script. On 28 December I placed 14 loose PDFs by matching the DOI, title and authors on page 1, and I renamed the files to the style year, author and title, with spaces. The year and author came from page 1 and from Crossref, not from the old file name. Duplicates went to an archive folder, and nothing was deleted."
            },
            {
              "h": "The result",
              "p": "117 PDFs are cited in the thesis. In the first rename, 253 of 295 files changed, and the second raised it to 292 of 295. Three files stayed unrenamed because their year could not be confirmed."
            },
            {
              "h": "What I learned and what came next",
              "p": "A file name should come from the document itself. One scanned paper had no text layer, so I used OCR to read it."
            }
          ],
          "chips": [
            [
              "PDFs",
              "492"
            ],
            [
              "Cited in thesis",
              "117"
            ],
            [
              "Renamed (R1 + R2)",
              "292 of 295"
            ],
            [
              "Deleted",
              "0"
            ]
          ]
        },
        {
          "date": "2026-12-30",
          "title": "HaoYu Chinese reading app: 73 lessons, 5,400 HSK words",
          "category": "language",
          "text": "The HaoYu app now has 73 reading lessons across HSK levels 1 to 9, 5,400 vocabulary words from HSK 1-6 lists, 99 grammar patterns, flashcards and Supabase sync.",
          "source": "HaoYu app data (counted by script)",
          "story": [
            {
              "h": "What it was",
              "p": "HaoYu is a Mandarin reading app that I built, with an Indonesian interface and Indonesian translations. It follows the flow of reading apps like DuChinese: graded texts, pinyin, a word dictionary per tap and spaced repetition. All lesson texts were written for the project."
            },
            {
              "h": "Why it mattered",
              "p": "I am learning Mandarin, and I wanted a tool that fits the way I study and that I can change myself."
            },
            {
              "h": "How I did it",
              "p": "The levels follow the HSK 3.0 standard, levels 1 to 9. In late December I extracted 5,400 vocabulary entries from HSK 1 to 6 PDFs and checked them: the counts per level match the PDFs, and 20 random samples matched. An AI-assisted pass added Indonesian meanings, and a sample of 60 showed no wrong meaning and 4 awkward ones. A grammar guide has 99 patterns in 15 categories. The app also has flashcards with spaced repetition, quizzes, daily goals and statistics."
            },
            {
              "h": "The result",
              "p": "The data counted by script is 73 lessons, 5,400 words and 99 grammar patterns. The lessons are dated from 1 to 30 December."
            },
            {
              "h": "What I learned and what came next",
              "p": "The machine-made meanings and the grammar notes have not been checked by a native speaker, and the notes say so. The next step was to put the app online."
            }
          ],
          "chips": [
            [
              "Lessons",
              "73"
            ],
            [
              "Vocabulary",
              "5,400"
            ],
            [
              "Grammar patterns",
              "99"
            ],
            [
              "HSK levels",
              "1 to 9"
            ]
          ]
        },
        {
          "date": "2026-12-30",
          "title": "HaoYu goes live",
          "category": "language",
          "text": "HaoYu was deployed to Vercel at https://haoyu-one.vercel.app. A Supabase sync migration file is dated 2026-12-30.",
          "source": "HaoYu migration file and deploy dates",
          "story": [
            {
              "h": "What it was",
              "p": "On 30 December I deployed HaoYu to Vercel. At that point it needed no login, and an optional sync could move progress between devices."
            },
            {
              "h": "Why it mattered",
              "p": "An app that lives only on my laptop is a draft. I wanted to read on my phone and keep my progress safe."
            },
            {
              "h": "How I did it",
              "p": "The sync stores progress in a Supabase table that is closed to direct access. Rows are reached only through functions, with a hash of a secret code as the key. A migration file dated 30 December sets this up, and a live test script covers an empty pull, a push, a round trip, conflicts, a wrong hash and cleanup of the test row. Nine tests passed. Independent browser checks at 320, 768 and 1280 pixels found bugs, which I fixed in turn: the save button in the word panel, and a slow scroll at 320 pixels. I also changed the long press, so that it opens the word popup, and saving happens only through the button in the popup."
            },
            {
              "h": "The result",
              "p": "The final live checks in headless Chrome passed at all three widths with no console errors."
            },
            {
              "h": "What I learned and what came next",
              "p": "Anyone who knows the sync code can read the data, so the code is a key and must be kept secret, and there is no rate limit. Not tested: real touch devices, Safari and Firefox."
            }
          ],
          "chips": [
            [
              "Live",
              "30 Dec"
            ],
            [
              "Sync tests passed",
              "9"
            ],
            [
              "Console errors",
              "0"
            ],
            [
              "Browser widths tested",
              "320, 768, 1280"
            ]
          ]
        },
        {
          "date": "2026-12-30",
          "title": "Quenching video rendered",
          "category": "video",
          "text": "A quenching video was rendered with Remotion as an MP4 of about 18 MB.",
          "source": "metallurgy-videos: quenching.mp4 (file date)",
          "story": [
            {
              "h": "What it was",
              "p": "On 30 December I rendered a video called Why does quenching make steel hard? It is an MP4 of about 18 MB and 68 seconds."
            },
            {
              "h": "Why it mattered",
              "p": "Quenching is a basic idea in my field, and it is hard to explain in words. A short animation can do it in about a minute."
            },
            {
              "h": "How I did it",
              "p": "I built it with Remotion, a React tool for video. The script has seven scenes. A hot piece of steel is cooled slowly, or plunged into water. Austenite holds dissolved carbon, and slow cooling lets it form layers of pearlite. A quench traps the carbon, and from about 220 degrees C the iron changes into martensite, with a taller box-shaped cell. The strained crystal blocks dislocations, so the steel is hard. The last scene says that tempering makes it useful."
            },
            {
              "h": "The result",
              "p": "The render is the first of the metallurgy videos in this archive, and a timing file lists every narrated line."
            },
            {
              "h": "What I learned and what came next",
              "p": "A story in seven small steps works better than a long list of facts. The same script became the base of a pixel-art version on 31 December. I did not measure views, and I do not know whether it was posted."
            }
          ],
          "chips": [
            [
              "Length",
              "68 s"
            ],
            [
              "File size",
              "18 MB"
            ],
            [
              "Scenes",
              "7"
            ],
            [
              "Tool",
              "Remotion"
            ]
          ]
        },
        {
          "date": "2026-12-31",
          "title": "Fe-C phase diagram and PixelQuench Reels videos",
          "category": "video",
          "text": "The Fe-C phase diagram video was rendered in a wide and a vertical Reels version, and a PixelQuench Reels video followed the same day.",
          "source": "metallurgy-videos: final renders (file dates)",
          "story": [
            {
              "h": "What it was",
              "p": "On 31 December I finished two more videos: an explainer of the iron-carbon phase diagram, in a wide and a vertical Reels version, and a pixel-art Reels video called PixelQuench."
            },
            {
              "h": "Why it mattered",
              "p": "The Fe-C diagram is the map of steel. I wanted a clear story for people who only see a messy chart, in the vertical format that social media uses."
            },
            {
              "h": "How I did it",
              "p": "The diagram video uses standard textbook values: pure iron melts at 1538 degrees C, the eutectoid is at 727 degrees C and 0.76 percent carbon, austenite holds at most 2.14 percent carbon, and cementite has 6.67 percent. The curves are straight segments between those points, not fitted lines. A fix pass moved a label and re-recorded one sentence, and cut the length to 87.03 seconds. PixelQuench is 51.3 seconds at 1080 by 1920. It is drawn on a 108 by 192 pixel canvas, scaled by 10, with a 16-colour palette, narration, and chiptune music made by script."
            },
            {
              "h": "The result",
              "p": "I checked stills for text inside the safe zone. The notes list known flaws: a label that overlaps the blade, some three-line subtitles, and a lattice that is only a sketch."
            },
            {
              "h": "What I learned and what came next",
              "p": "I could not study the reference pixel-art channel because its pages did not load, so the style came from my own brief. Not checked: audio by ear and playback on a phone."
            }
          ],
          "chips": [
            [
              "Fe-C video",
              "87 s"
            ],
            [
              "Fe-C formats",
              "16:9 and 9:16"
            ],
            [
              "PixelQuench",
              "51.3 s"
            ],
            [
              "Canvas",
              "108 x 192"
            ]
          ]
        },
        {
          "date": "2026-12-31",
          "title": "Photo backup counted",
          "category": "photo",
          "text": "The photo backup folder holds 21,640 files: about 17,400 JPG, 1,547 MP4 videos, 1,159 HEIC, 452 MOV and 202 RAW CR2 files.",
          "source": "photo backup folder (file count only)",
          "story": [
            {
              "h": "What it was",
              "p": "My photo backup folder holds 21,640 files. By type: about 17,400 JPG, 1,547 MP4 videos, 1,159 HEIC, 452 MOV, 403 PNG, 380 JPEG and 202 RAW CR2 files, and a few others."
            },
            {
              "h": "Why it mattered",
              "p": "Photos are the biggest part of the year in terms of files, and they are the part that I could not tell honestly."
            },
            {
              "h": "How I did it",
              "p": "I only counted files by extension. I did not open, read or copy any photo, and none is shown on this site. The file modified time of a backup is not the day a photo was taken, and the capture date lives in EXIF data that I did not read."
            },
            {
              "h": "The result",
              "p": "So the archive has a count and no photo events. It does not say how many photos were taken in 2026, and the count includes files from earlier years. The scan found 21,640 files, not the 21,598 I had noted before."
            },
            {
              "h": "What I learned and what came next",
              "p": "A count is true, and a date I cannot prove is not. Reading the capture dates would be the next step, if I decide to show photos by month."
            }
          ],
          "chips": [
            [
              "Files",
              "21,640"
            ],
            [
              "JPG",
              "17,430"
            ],
            [
              "MP4",
              "1,547"
            ],
            [
              "HEIC",
              "1,159"
            ],
            [
              "RAW CR2",
              "202"
            ]
          ]
        }
      ],
      "intro": "December has 102 commits and the widest spread of work. It opened with machine-learning models on steel microstructure and plant energy, then data dashboards for the steel and nickel industries, and a hub that checks whether their numbers agree. Audits and independent checks became a habit: the defect-detection model was tested on clean steel, and the thesis references were checked one by one. I built HaoYu, a Mandarin reading app that reached 73 lessons and went live, and I rendered the first metallurgy videos. The month ends with a count of photos only, because I cannot date them honestly."
    }
  ]
};
