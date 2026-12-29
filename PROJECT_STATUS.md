# Project status

Read this file first when work continues.

## Finished
- Syllabus of Classes 9 to 12 in both languages (456 chapters), with streams for Classes 11 and 12.
- Interface in Hindi (default) and English, with separate dictionaries.
- Screens: home, class, subject, chapter with six activities, explore, practice, tests, examination, result, progress, mistakes, saved, planner, search, preferences, help, information pages, accounts, administration.
- Modules: timeline, map, concept map, diagram, comparison, source study, archive, process, graph; exercises for matching, ordering, sorting and filling in.
- Outlines of nineteenth-century Europe (`tools/maps.mjs`).
- Pilot chapter in both languages: Class 10, History, Chapter 1 (55 Hindi and 57 English questions), pictures still missing.
- Palettes, themes and typefaces of ctrl + JRF; Hindi in Mangal.
- Tools for Mathematics and Science: marks for formulas (`src/lib/marks.js`), worked examples, questions with changing numbers (`src/lib/drill.js`), laboratories (`src/explore/labs/`), drawings (`src/explore/draw/`).
- Class 10 chapters ready in both languages: Class 10 History 1; Class 10 Mathematics 5; Class 10 Science 6 (complete with activities). With text and questions: Class 10 History 4. With questions only: Class 9 English 8; Class 9 Hindi 12; Class 9 Mathematics 14; Class 9 Science 13; Class 9 Social Science 15; Class 10 Economics 5; Class 10 English 18; Class 10 Geography 7; Class 10 Hindi 15; Class 10 Mathematics 9; Class 10 Political Science 5; Class 10 Science 7; Class 11 Accountancy 9; Class 11 Biology 19; Class 11 Business Studies 11; Class 11 Chemistry 9; Class 11 Economics 16; Class 11 English 6; Class 11 Geography 20; Class 11 History 7; Class 11 Mathematics 14; Class 11 Physics 14; Class 11 Political Science 18; Class 11 Psychology 8; Class 11 Sociology 10; Class 12 Accountancy 10; Class 12 Biology 13; Class 12 Business Studies 8; Class 12 Chemistry 10; Class 12 Economics 11; Class 12 English 8; Class 12 Geography 17; Class 12 History 12; Class 12 Mathematics 13; Class 12 Physics 14; Class 12 Political Science 15; Class 12 Psychology 7; Class 12 Sociology 13. Chapters with a test (language books in their own language, all others in both languages): 456 of 456.
- Website: https://irijournal.github.io/smtramdulari/ from the repository `irijournal/smtramdulari`, workflow `.github/workflows/pages.yml`, on every push to `main`.
- Unit tests (engine, CSV import, maths, contrast of every palette), browser tests (acceptance criteria) and `node tests/chapters.mjs [ids]`, which opens every page of a chapter.

## In progress
- Mathematics and Science of Class 10, chapter by chapter, each with a laboratory and number exercises.
- One complete chapter for every class, with activities that suit the subject.
- Pictures for the pilot chapter (public domain, Wikimedia Commons).

## Next
1. The remaining chapters of Class 10 Science and Mathematics, then Classes 11 and 12, then Economics, Geography and Political Science.
2. Class 9 follows the new books of 2026-27, which have to be read from ncert.nic.in first.
3. Database schema in `server/`.

## Decisions
- Static site without a server: accounts, results and admin edits are stored on the device. Admin edits reach students through a content package (`data/content.json`).
- Hindi and English content are independent files. Neither is translated from the other; each follows the textbook of its own language.
- NCERT text is not reproduced. Reading text is written for this platform with page references to the textbook.
- Questions carry a verification state. `draft` is never shown to students. `approved` is only set by a person in the admin panel.
- Mangal belongs to Microsoft and may not be handed out with a website. `src/lib/font.js` uses the copy on the reader's own computer and scales it; Lohit Devanagari (free licence) takes its place where there is none.
