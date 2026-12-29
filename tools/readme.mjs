// The README, written by tools/build.mjs so that its name, links and counts always match the content.
const n = (x) => Number(x).toLocaleString('en-IN');
export function readme(J, B, m) {
  const by = {}; J.G.keptBank().forEach((x) => { by[x.src] = (by[x.src] || 0) + 1; });
  const essays = Object.keys(J.NOTES).length, without = J.G.keptBank().filter((x) => x.src === 'editorial').filter((x) => { const q = J.G.get(x.id); return q && !(J.why ? J.why(q).ex : q.ex); }).length;
  const confirmed = J.LIB.filter((r) => r.verified).length;
  return `# ${B.name}

${B.descriptor}. ${B.summary}

${B.affiliation}

- **Website:** ${B.links.site} (GitHub Pages, served from the root of the default branch)
- **One file for use without a connection:** \`dist/index.html\`
- **Errors and suggestions:** ${B.links.issues}

## What it contains

| Section | Contents |
|---|---|
| Dashboard | The next task, the week so far, the study plan and what falls due for revision |
| Study | ${J.coreTopics().length} topics of Paper 2 and Paper 1 and ${J.topics.length - J.coreTopics().length} supplementary topics in world history, with a unit workspace, reading tools, diagrams, lectures, glossary and a plan up to the examination |
| Practice | ${n(m.kept)} questions, previous papers that the reader imports, mock examinations, an error notebook and a learning laboratory |
| Research | ${J.LIB.length} sources, ${J.historians.length} historians, ${J.DEBATES.length} debates, ${J.CONCEPTS.length} contested concepts, ${J.PRIMARY.length} primary sources, an atlas of ${J.places.length} places, ${J.events.length} dated events, ${J.dyn.length} dynasties and a knowledge graph |
| Analytics | Mastery by topic, causes of error, timing, calibration of confidence, reports and printable booklets |

## What the reader should know

- **Questions.** ${n(by.editorial || 0)} questions are editorial, written for the platform. ${n(by.generated || 0)} are generated from tables of dates, reigns, works and definitions, so one fact can appear in several forms; exact repeats and close variants are removed. ${without ? without + ' editorial questions still wait for a written explanation. ' : ''}No question is presented as an official previous-year question. Those appear only when a reader imports a paper.
- **Review.** Content has passed automated checks of structure, duplication and punctuation. It has not been reviewed by an academic specialist, and the labels in the application say so.
- **Notes.** Every topic has its main points, a diagram and memory aids. ${essays ? essays + ' topics also have a developed essay with its chronology and bibliography; the others are being written.' : 'Developed essays with chronology and bibliography are being written unit by unit.'}
- **Sources.** The bibliographic details of ${confirmed} of the ${J.LIB.length} sources were compared with a public catalogue. Fields that could not be confirmed are left blank.
- **Lectures.** The YouTube playlists were found through web searches and have not been opened one by one.
- **World history** is not a unit of the official Paper 2 syllabus and is offered for comparison only.
- **Data.** ${B.cloud.url && B.cloud.key ? 'Without an account, progress is kept only in the browser. With an account it is also stored in the central database, ' + (B.cloud.table ? 'in a row of its own for each record. Other readers cannot open it; whoever administers the database could technically read it.' : 'where the owner of the platform can see progress and test results of the students, but not the text of their notes.') : 'Progress is kept in the browser. Accounts that open the same record on every device are written and tested but not connected yet: they need a database project, and [docs/CLOUD-SETUP.md](docs/CLOUD-SETUP.md) describes the steps. Until then nothing is sent to the maintainer.'} A backup can be downloaded and restored on another device from Account. What is stored, and where, is listed in [docs/DATA-INVENTORY.md](docs/DATA-INVENTORY.md).

## Working on it

\`\`\`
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
\`\`\`

The build needs Node 20 or later and no packages. The browser checks and the icons need Playwright with Chromium. The
tests of the accounts with a real database and the real authentication server are described in \`tests/cloud/README.md\`.

| Folder | Contents |
|---|---|
| \`src/brand.js\` | The name, mark, links and storage keys. To rename the platform, edit this file and run the build |
| \`src/content/\` | Topics, questions, historians, sources, debates, concepts, dynasties, dates, places and lectures |
| \`src/core/\` | Storage, study plan, learner model, routes, loading of sections, offline copies |
| \`src/bank/\` | Question generators and explanations |
| \`src/ui/\`, \`src/design/\`, \`src/fonts/\` | Interface components, styles and typefaces |
| \`src/features/\` | One file for each area of the platform |
| \`src/cloud/\`, \`src/core/gate.js\` | Accounts: sign-in, the record as single entries, synchronisation |
| \`supabase/\` | The central database: tables, access rules, functions, and the tests of the rules |
| \`vendor/\` | The client library of the database service, unchanged, with its licences |
| \`docs/\` | Setting up the accounts; inventory of all stored data |
| \`tools/\`, \`tests/\` | Build, content check and tests |
| \`build/\`, \`dist/\`, \`index.html\`, \`videos/\`, \`sw.js\` | Written by the build; do not edit them |

Question and card identifiers are made from positions in the content files, and readers' progress is stored under them.
Add new entries only where the comments in a file allow it, and never reorder the fact tables.

## Rights

Typefaces are under the SIL Open Font License (\`src/fonts/LICENCES.md\`). The library in \`vendor/\` is under the MIT licence. The coastline comes from Natural Earth, which is in the public
domain. Books and articles in the source library belong to their authors and publishers; only bibliographic details and
summaries in our own words are given.
`;
}
