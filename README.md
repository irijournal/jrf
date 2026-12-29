# ctrl + JRF

History Examination & Research Platform. Structured syllabus study, historiographical debates, source-based practice and adaptive revision for UGC NET History (code 06) and Paper 1.

ctrl + JRF is an independent educational platform for UGC NET History preparation. It is not affiliated with or endorsed by the National Testing Agency or the University Grants Commission.

- **Website:** https://irijournal.github.io/jrf/ (GitHub Pages, served from the root of the default branch)
- **One file for use without a connection:** `dist/index.html`
- **Errors and suggestions:** https://github.com/irijournal/jrf/issues

## What it contains

| Section | Contents |
|---|---|
| Dashboard | The next task, the week so far, the study plan and what falls due for revision |
| Study | 89 topics of Paper 2 and Paper 1 and 9 supplementary topics in world history, with a unit workspace, reading tools, diagrams, lectures, glossary and a plan up to the examination |
| Practice | 53,773 questions, previous papers that the reader imports, mock examinations, an error notebook and a learning laboratory |
| Research | 143 sources, 256 historians, 20 debates, 17 contested concepts, 12 primary sources, an atlas of 246 places, 328 dated events, 64 dynasties and a knowledge graph |
| Analytics | Mastery by topic, causes of error, timing, calibration of confidence, reports and printable booklets |

## What the reader should know

- **Questions.** 634 questions are editorial, written for the platform. 53,139 are generated from tables of dates, reigns, works and definitions, so one fact can appear in several forms; exact repeats and close variants are removed. 413 editorial questions still wait for a written explanation. No question is presented as an official previous-year question. Those appear only when a reader imports a paper.
- **Review.** Content has passed automated checks of structure, duplication and punctuation. It has not been reviewed by an academic specialist, and the labels in the application say so.
- **Notes.** Every topic has its main points, a diagram and memory aids. Developed essays with chronology and bibliography are being written unit by unit.
- **Sources.** The bibliographic details of 107 of the 143 sources were compared with a public catalogue. Fields that could not be confirmed are left blank.
- **Lectures.** The YouTube playlists were found through web searches and have not been opened one by one.
- **World history** is not a unit of the official Paper 2 syllabus and is offered for comparison only.
- **Data.** Without an account, progress is kept only in the browser. With an account it is also stored in the central database, in a row of its own for each record. Other readers cannot open it; whoever administers the database could technically read it. A backup can be downloaded and restored on another device from Account. What is stored, and where, is listed in [docs/DATA-INVENTORY.md](docs/DATA-INVENTORY.md).

## Working on it

```
node tools/build.mjs           # checks the content, then writes every published file
node tools/build.mjs --draft   # the same, but goes on when the check finds a problem
node tools/lint.mjs            # only the content check
node tests/browser.mjs         # opens every screen and tries the main tasks in Chromium
node tests/contrast.mjs        # contrast of text and controls in all five themes
node tests/windows.mjs         # several windows of one browser on the same record
node tests/cloud-map.mjs       # the record taken apart for the account and put together again
node tests/cloud-sync.mjs      # two and three devices on one account
node tests/cloud-mirror.mjs    # the same in the simple form of the accounts, one row for each record
node tools/icons.mjs           # redraws the PNG icons after a change of mark or name
```

The build needs Node 20 or later and no packages. The browser checks and the icons need Playwright with Chromium. The
tests of the accounts with a real database and the real authentication server are described in `tests/cloud/README.md`.

| Folder | Contents |
|---|---|
| `src/brand.js` | The name, mark, links and storage keys. To rename the platform, edit this file and run the build |
| `src/content/` | Topics, questions, historians, sources, debates, concepts, dynasties, dates, places and lectures |
| `src/core/` | Storage, study plan, learner model, routes, loading of sections, offline copies |
| `src/bank/` | Question generators and explanations |
| `src/ui/`, `src/design/`, `src/fonts/` | Interface components, styles and typefaces |
| `src/features/` | One file for each area of the platform |
| `src/cloud/`, `src/core/gate.js` | Accounts: sign-in, the record as single entries, synchronisation |
| `supabase/` | The central database: tables, access rules, functions, and the tests of the rules |
| `vendor/` | The client library of the database service, unchanged, with its licences |
| `docs/` | Setting up the accounts; inventory of all stored data |
| `tools/`, `tests/` | Build, content check and tests |
| `build/`, `dist/`, `index.html`, `videos/`, `sw.js` | Written by the build; do not edit them |

Question and card identifiers are made from positions in the content files, and readers' progress is stored under them.
Add new entries only where the comments in a file allow it, and never reorder the fact tables.

## Rights

Typefaces are under the SIL Open Font License (`src/fonts/LICENCES.md`). The library in `vendor/` is under the MIT licence. The coastline comes from Natural Earth, which is in the public
domain. Books and articles in the source library belong to their authors and publishers; only bibliographic details and
summaries in our own words are given.
