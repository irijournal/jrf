# पाठ्यक्रम / Syllabus

An interactive learning and examination platform for the NCERT syllabus of Classes 9 to 12, in Hindi and in English.
A student chooses a class, a subject and a chapter, then explores, reads, listens, revises, practises and sits a timed test.

This is an independent study project. It is not connected with NCERT, and it does not reproduce the textbooks: the reading
text is written for this platform, follows the structure and the terms of the textbook chapter, and names the textbook page
for every section. The textbooks themselves are free on ncert.nic.in.

## Run it

```
npm install
npm run build      # checks the content, writes docs/ (website) and dist/syllabus.html (one single file)
npm run serve      # opens docs/ on http://localhost:4173
npm test           # unit tests and browser tests
```

`docs/` is a finished static website. Any web server or GitHub Pages can serve it.

## Where things are

| Folder | What it holds |
| --- | --- |
| `src/content/syllabus.js` | classes, streams, subjects, books and chapters in both languages |
| `src/content/hi`, `src/content/en` | chapter files, one independent file for each language |
| `src/content/shared` | map outlines without words, used by both languages |
| `src/content/pics.js`, `src/img` | pictures with author, date, licence and a description in both languages |
| `src/views` | screens |
| `src/explore` | timeline, map, concept map, diagram, source, comparison, process and graph modules |
| `src/lib` | storage, routes, examination engine, progress, search, publishing |
| `src/i18n` | interface texts, `hi.js` and `en.js` |
| `tools` | build, content check, test server, map builder |
| `server` | database schema with row level security for the step from device accounts to server accounts |

`PROJECT_STATUS.md` says what is finished and what comes next. `CHANGELOG.md` lists the changes.
