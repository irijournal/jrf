# Project status

Read this file first when work continues.

## Finished
- Syllabus of Classes 9 to 12 in both languages (456 chapters), with streams for Classes 11 and 12.
- Interface in Hindi (default) and English, with separate dictionaries.
- Screens: home, class, subject, chapter with six activities, explore, practice, tests, examination, result, progress, mistakes, saved, planner, search, preferences, help, information pages, accounts, administration.
- Modules: timeline, map, concept map, diagram, comparison, source study, archive, process, graph; exercises for matching, ordering, sorting and filling in.
- Outlines of nineteenth-century Europe (`tools/maps.mjs`).

## In progress
- Pilot chapter: Class 10, History, Chapter 1, in both languages.

## Next
1. Pilot chapter content, pictures and question banks; content check in `tools/check.mjs`.
2. Unit and browser tests for the acceptance criteria.
3. One complete chapter for every class, with activities that suit the subject.
4. Database schema in `server/`.

## Decisions
- Static site without a server: accounts, results and admin edits are stored on the device. Admin edits reach students through a content package (`data/content.json`).
- Hindi and English content are independent files. Neither is translated from the other; each follows the textbook of its own language.
- NCERT text is not reproduced. Reading text is written for this platform with page references to the textbook.
- Questions carry a verification state. `draft` is never shown to students. `approved` is only set by a person in the admin panel.
