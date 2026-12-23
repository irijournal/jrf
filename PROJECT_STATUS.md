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
- Unit tests (engine, CSV import, contrast of every palette) and browser tests (acceptance criteria).

## In progress
- One complete chapter for every class, with activities that suit the subject.
- Pictures for the pilot chapter (public domain, Wikimedia Commons).

## Next
1. Further chapters: Class 10 Science, Mathematics, Economics, Geography, Political Science; Class 11; Class 12.
2. Class 9 follows the new books of 2026-27, which have to be read from ncert.nic.in first.
3. Database schema in `server/`.

## Decisions
- Static site without a server: accounts, results and admin edits are stored on the device. Admin edits reach students through a content package (`data/content.json`).
- Hindi and English content are independent files. Neither is translated from the other; each follows the textbook of its own language.
- NCERT text is not reproduced. Reading text is written for this platform with page references to the textbook.
- Questions carry a verification state. `draft` is never shown to students. `approved` is only set by a person in the admin panel.
- Mangal belongs to Microsoft and may not be handed out with a website. `src/lib/font.js` uses the copy on the reader's own computer and scales it; Lohit Devanagari (free licence) takes its place where there is none.
