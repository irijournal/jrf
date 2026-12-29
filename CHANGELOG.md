# Changelog

## 0.7.0, December 2026
- Question banks for many chapters at once: chapters can now hold questions only, written as plain text in `src/content/plain/`. Practice, chapter tests, subject tests and full tests use them at once. The reading text follows later.
- `tools/plain.mjs` makes chapter files from the plain text; terms, dates and pairs become questions by themselves, exercises with numbers come from `tools/numbers.mjs`.

## 0.6.0, December 2026
- Class 10 Science in both languages: Carbon and its Compounds, Control and Coordination. Class 10 Mathematics: Pair of Linear Equations, Quadratic Equations, Arithmetic Progressions.
- Laboratories: chains of carbon atoms, discriminant of a parabola, columns of an arithmetic progression, a seedling that answers light and gravity.
- Drawings: methane, micelle, neuron, reflex arc, brain, endocrine glands.

## 0.5.0, December 2026
- Class 10 Science in both languages: Chemical Reactions and Equations, Acids, Bases and Salts, Metals and Non-metals, Life Processes. Class 10 Mathematics: Real Numbers.
- Chemistry in the text: equations with raised and lowered figures, arrows with conditions, ions. The counting of atoms is checked for every equation.
- Laboratories: balancing equations, pH scale with indicators, displacement of metals, factor trees, photosynthesis. Drawings of the body, of electrolysis, refining and rusting.
- GitHub Actions puts the folder `docs` on the website after every push to `main`.

## 0.4.0, December 2026
- Mathematics and Science: formulas, fractions and roots in the text, worked examples opened step by step, questions with new numbers every time and their solution, laboratories with tasks that tick themselves, drawings that load when they are needed.
- Class 10, Mathematics, Chapter 2 (Polynomials) in both languages.
- `tests/chapters.mjs` opens every page of a chapter in both languages on a phone and on a desktop. The content check now also tries every level of every number exercise.
- The Explore page failed for students without a record in one of the chapters: corrected. A fault on one page no longer takes the whole platform with it.
- The website opens whether GitHub Pages serves the root of the repository or the folder `docs`.

## 0.3.0, December 2026
- Colours, five themes (harbour, night, meadow, archive, high contrast) and typefaces of ctrl + JRF.
- Hindi in Mangal from the reader's computer, in Lohit Devanagari elsewhere. The page needs 175 KB less for its fonts.
- An address that changed while the page was opening showed the previous page: corrected.

## 0.2.0, December 2026
- Pilot chapter in both languages: reading, six activities, five exercises, flashcards, question banks.
- Content check in the build; unit and browser tests for the acceptance criteria.

## 0.1.0, December 2026
- First working version of the platform: navigation, language switch, class and subject pages, learning modules, examination engine, results, progress, practice and administration.
