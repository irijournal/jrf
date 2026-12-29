# Data inventory

Everything ctrl + JRF stores, where it is stored, and where it goes when the reader has an account. This list was made
before the central database was written; the tables below follow the code, and `node tests/cloud-map.mjs` fails when a
kind of record exists in the code but is missing here.

Contents: [places in the browser](#1-places-in-the-browser), [the record field by field](#2-the-record-field-by-field),
[what stays in one browser](#3-what-stays-in-one-browser), [features and their data](#4-features-and-their-data),
[the central database](#5-the-central-database), [limits](#6-limits).

The accounts exist in two forms, which `src/brand.js` chooses between (see [CLOUD-SETUP.md](CLOUD-SETUP.md)):

- **The simple form**, which the website uses now: one table, `jrf_cloud_backups`, with one row for each record. The row
  holds the whole record. Section 5 describes it first.
- **The complete form**: every entry of a record is a row of its own, with daily backups, a list of devices, earlier
  versions and an overview of students. It needs a database project of its own and waits for one.

A record is divided into the same entries, and joined by the same rules, in both forms.

## 1. Places in the browser

| Place | Name | Contents | In the account |
|---|---|---|---|
| Local storage | `ctrl-jrf-v1` | The record of the first reader of this browser, one JSON text | Yes, entry by entry |
| Local storage | `ctrl-jrf-v1:<id>` | The records of further readers of this browser | Yes, each in its own account |
| Local storage | `<record>:workspace:student` | The second record that a reader can keep beside the first, see *Workspace* | Yes, in a row of its own |
| Local storage | `jrf-workspace:<id>` | Which of the two records is open in this browser | No |
| Local storage | `<record>~copies` | The last three automatic copies: one a week, and one before anything that replaces the record | No |
| Local storage | `jrf-accounts-v1` | The list of records in this browser: name, colour, day of creation, a weak check value of the PIN, and the account a record belongs to | No |
| Local storage | the name under `storage.legacy` in `src/brand.js` | The record of the first version of the site. It is read once, carried over, and never written to or deleted | Through the record |
| Local storage | `ctrl-jrf-auth:<id>` | The sign-in of an account, written by the library of the authentication service | It is the key to the account |
| Local storage | `sb-<project>-auth-token` | The sign-in of the version of 25 December 2026. It is moved to the place above at the first visit, and the old place is emptied | No |
| Local storage | `ctrl-jrf-device`, `ctrl-jrf-invite`, `ctrl-jrf-auth-flow`, `ctrl-jrf-weekly:<account>` | The number of this device, an invitation code that has not been used yet, a sign-in under way, the day of the last weekly file | The device is listed |
| Session storage | `jrf-in`, `jrf-in-at` | Which record this window has opened, and when. A record with a PIN asks for it again after thirty minutes | No |
| IndexedDB | `ctrl-jrf-cloud` | The common version: what this browser and the account last agreed on. Changes on two devices are told apart with it | It is a copy of what the account holds |
| IndexedDB | `jrf-books` | Books the reader has added. They are never uploaded | No |
| Cache storage | `ctrl-jrf-shell-<build>`, `ctrl-jrf-packs` | The files of the website for use without a connection | No personal data |

When a copy that was put aside before the synchronisation of 25 December 2026 replaced a record holds more than the
present record, the dashboard offers to join it (`J.lostCopy` in `src/core/store.js`).

On the page at claude.ai the whole record is also written into the private storage of that page by `src/core/sync.js`.
That path is separate from the accounts described here.

## 2. The record, field by field

The record is one object (`J.S()` in `src/core/store.js`). For the account it is taken apart into entries. Each entry has
a collection, a kind and a key of its own, so that two devices can change different things without touching each other.
`src/cloud/map.js` holds the two directions and the rules for joining.

"Counted" means that the increases of both devices are added. "Later" means that the later change is used. "Both kept"
means that a second version is stored beside the first one, and the reader decides.

### Study progress (`study_progress`)

| Kind | Field | Contents | One entry per | When two devices have changed it |
|---|---|---|---|---|
| `topic` | `topics` | State of a topic (studied, secure), stage and day of the next revision, history of revisions | topic | Revisions counted, histories joined, the later revision sets the next day |
| `answer` | `q` | Attempts, correct answers, box, next day, stability and lapses of a question | question | Counted; the later day sets the rest |
| `card` | `cards` | Box, next day, repetitions and lapses of a flashcard | card | Counted; the later day sets the rest |
| `memory` | `mem` | Recall of an item of the learning studio: alone, with help, failed, last day, stability | item | Counted; the later day sets the rest |
| `day` | `log` | One day of work: questions, correct answers, points, minutes, topics, cards, by unit and by kind | day | Counted |
| `reading` | `read` | How far a topic has been read | topic | The further point |
| `lecture` | `vid.it` | Lecture playlists: state, lectures watched, rating | playlist | Later |
| `lectures` | `vid.goal`, `vid.cnt` | Weekly aim and lectures by day | record | Counted |
| `exercise` | `lab` | Attempts and results in the learning laboratory | exercise | Counted |
| `retest` | `retest` | Repeated tests of a topic | topic | Histories joined |
| `tick` | `planTicks` | Tasks of the study plan that were ticked off | day | Field by field |
| `plan` | `plan` | The study plan | record | Later |
| `milestones` | `badges` | Milestones with their dates | record | All, with the earlier date |
| `totals` | `xp`, `streak`, `freeze`, `bestCombo`, `combo`, `chrono`, `mapHits`, `seen`, `did`, `created` | Points and longest runs | record | Counted; the longer run |
| `diagnostic` | `diag` | Result of the diagnostic assessment | record | Later |

### Notes (`notes`)

| Kind | Field | Contents | One entry per | When two devices have changed it |
|---|---|---|---|---|
| `note` | `notes` | The reader's note on a topic | topic | Different lines are joined; the same line: both kept |
| `question-note` | `marks.note` | The reader's note on a question | question | Different lines are joined; the same line: both kept |
| `quick` | `dump` | Quick notes | note | Both notes stay |
| `mnemonic` | `mnem` | The reader's own memory aids | aid | Both kept |
| `lesson` | `teach` | Explanations written in the reader's own words, the last five for a topic | topic | All stay |
| `lesson-draft` | `teachDraft` | An explanation that is not finished | record | Different lines are joined; otherwise both kept |
| `debate` | `debates` | Position and arguments in a debate | debate | Both kept |
| `own-card` | `own` | Cards the reader has written or changed | card | Both kept |
| `mindmap` | `mmaps` | Changes to a mind map, and the reader's own maps | map | Both kept |
| `conceptmap` | `cmaps` | Concept maps | map | Both kept |
| `drawing` | `boards` | Strokes on the drawing boards | board | All strokes stay |
| `highlight` | `hl` | Highlighted passages | topic | All stay |
| `draft` | `desk` | Drafts of the editorial desk | draft | Both kept |
| `report` | `reports` | Errors reported by the reader | report | Both kept |

### Bookmarks (`bookmarks`)

| Kind | Field | Contents | One entry per | When two devices have changed it |
|---|---|---|---|---|
| `page` | `bm` | Bookmarked paragraphs | topic | Field by field |
| `source` | `lib` | Reading state of a source, rating | source | Field by field |
| `vault` | `vault` | Entries of the revision vault with collections, highlights and notes | entry | Lists joined; texts both kept |

### Saved questions (`saved_questions`)

| Kind | Field | Contents | One entry per | When two devices have changed it |
|---|---|---|---|---|
| `mark` | `marks.fav`, `marks.rev`, `marks.amb`, `marks.later` | Saved, to revise, doubtful, for later | question | Mark by mark |
| `collection` | `marks.col` | Named collections of questions | collection | All questions of both, without repeats |
| `error` | `err` | Error notebook: cause, note, number of misses, day it was closed | question | Misses counted; a cause named by the reader goes before one that was inferred |
| `imported` | `pyq` | Questions the reader has imported from papers | question | Questions with the same number and different content receive different numbers, together with their answers |

### Test history (`test_attempts`)

| Kind | Field | Contents | One entry per | When two devices have changed it |
|---|---|---|---|---|
| `mock` | `mocks` | Finished papers: marks, time, units; every single answer for the last six | paper | Both papers stay |
| `answers` | `att` | Every answer with option, seconds, confidence and changes. A browser keeps the last 6,000, the account keeps all | day | All stay, none twice |
| `paper` | `exam` | A paper under way | record | Later |
| `set` | `sess` | A question set under way | record | Later |

### Preferences (`user_preferences`)

| Kind | Field | Contents | One entry per | When two devices have changed it |
|---|---|---|---|---|
| `prefs` | `prefs` | Theme, typeface, sizes, line length, motion, depth of the interface, focus timer, cards a day, calendar | record | Setting by setting, later |
| `profile` | `profile` | Name, examination date, aims for the day, purpose | record | Field by field, later |
| `studio` | `vis` | Levels and columns of the learning studio | record | Field by field, later |
| `view` | `recent`, `now`, `pf`, `onboarded` and the positions of tables, maps and filters | Where the reader was | record | Later |
| `other` | any field that a later version adds | Travels whole, so that an older page does not lose it | field | Later |

## 3. What stays in one browser

`savedAt`, `activeAt`, `copyAt`, `lastBackup`, `hasBooks`, `navOpen` describe this browser and are not sent. `ws` ties
the record to its account, and `by` marks the versions that the windows of one browser write; both are left out of
downloaded backups. `sync` is a field of the row in the account, described in
section 5; it never stays in the record of a browser. `quests`, `act` and `books2` belong to earlier versions;
they are kept but no longer read. The PIN of a record, books and the automatic copies are not sent either.

## 4. Features and their data

| Section | Screens | Reads and writes |
|---|---|---|
| Dashboard | Dashboard, weekly digest | `plan`, `topics`, `log`, `cards`, `mem`, `streak`, `recent` |
| Study | Overview, syllabus, unit, topic, plan, revision centre, flashcards, lectures, diagrams, glossary, diagnostic assessment | `topics`, `notes`, `hl`, `bm`, `read`, `cards`, `own`, `vid`, `plan`, `planTicks`, `diag`, `teach`, `retest`, `boards`, `dayMin` |
| Learning studio | Timeline lab, book library, map explorer, flowcharts, historian hub, memory cards, error notebook, revision vault, mind maps, chronology games | `mem`, `vis`, `vault`, `mmaps`, `mnem`, `err`, `lab` |
| Practice | Question sets, mock examinations, learning laboratory, error notebook, saved questions | `q`, `att`, `log`, `err`, `marks`, `mocks`, `exam`, `sess`, `lab`, `pf` |
| Previous papers | Papers by examination and by topic, one paper, import and analysis | `mocks`, `exam`, `q`, `pyq` |
| Research | Source library, historiography studio, debates, historians, atlas, timeline, dynasties, knowledge graph, own books | `lib`, `debates`, `cmaps`, positions of maps and tables; own books in IndexedDB |
| Analytics | Overview, mastery, errors and time, reports, booklets, milestones | reads `q`, `att`, `log`, `mocks`, `err`, `topics`; writes `badges` |
| Settings and account | Appearance, reading, study, records on this device, backup and restoration, calendar, editorial desk | `prefs`, `profile`, the list of records, `desk`, `reports` |
| Workspace | Dashboard, cloud backup, device sync, versions, activity history, account, moving a record, students | the account |

The questions, topics, maps and books of the platform itself are files of the website and public. They are not in the
database.

## 5. The central database

### The simple form

The file `20261225000600_main_app_cloud_sync.sql` creates one table, `jrf_cloud_backups`:

| Column | Contents |
|---|---|
| `user_id`, `workspace` | The account, and which of its two records it is: `personal` or `student`. Both together are the key |
| `payload` | The whole record in the form of a backup file, with one more field, `sync` |
| `revision` | The number of the version. It grows by one with every change |
| `schema_version`, `updated_at` | The form of the record, always 1, and the time of the last change |

The field `sync` belongs to the row and not to the record:

| Part | Contents |
|---|---|
| `rev` | The revision this mark was written with. When it differs from the row, another program wrote the row, and the record is joined without assuming that anything was deleted |
| `no`, `log` | The name of the version and the names of up to thirty versions before it. A device recognises by them that its own version arrived although the answer was lost |
| `dev` | The device that wrote the version |
| `cut` | Set when a reader replaced or emptied the record on purpose. Only then do other devices accept that a large part is missing |

A version is written only while the row still has the revision that was read. Otherwise the row is read again and joined.
Row level security lets every reader see and change only their own rows, and a visitor none. The owner of the platform
has no screen that shows these records, but whoever administers the database could read them.

There are no backups inside the account in this form. The protection against mistakes is in the browsers: three automatic
copies of each record on every device, and the file a reader downloads.

### The complete form

The other files of `supabase/migrations/` create it. The names asked for in the plan exist as tables of their own:

| Table | Contents |
|---|---|
| `profiles`, `user_roles`, `student_enrollments`, `invitations` | Accounts, roles (owner or student), student numbers and groups, invitations |
| `study_progress`, `notes`, `bookmarks`, `saved_questions`, `test_attempts`, `user_preferences` | The entries of section 2. They are the parts of one partitioned table, `records`, so that the rules for access exist only once |
| `record_versions`, `sync_conflicts` | Replaced and deleted versions; second versions that wait for a decision |
| `backup_snapshots` | Daily, manual and automatic backups of a workspace |
| `migration_batches`, `migration_records` | The untouched originals of a record that was moved into an account, and the counts that were verified |
| `sync_metadata`, `devices` | The state of each workspace; the devices with name, last contact and sign-out |
| `audit_log`, `platform_settings` | Activity history and administrative actions; the rules of the platform |

Every entry carries `user_id`, `created_at`, `updated_at`, `version` and the device that wrote it. Row level security is
switched on for every table. A reader can read only their own rows and cannot write to a table at all: every change goes
through a function that checks the account, the device and the version. The owner sees names, figures and test results of
the students. The text of their notes is not shown to the owner.

## 6. Limits

| What | Limit |
|---|---|
| One record in a browser | About 5 MB for all records of the site together; 6,000 answers take about 600 KB |
| Answers kept in a browser | The last 6,000. The account keeps the same number in the simple form and all of them in the complete one |
| Single answers of finished papers | The last six papers in the browser; all of them in the account of the complete form |
| Requests, simple form | A change is sent five seconds after it was made, and a further one after 15 to 300 seconds, longer for large records. A device looks for changes of others about once a minute while it is in use |
| Leaving a page, simple form | Records above about 60,000 characters may not be sent completely while a page closes. The change stays in the browser and is sent at the next visit |
| Entries of one workspace, complete form | 80,000, changeable in `platform_settings` |
| One entry, complete form | 1 MB |
| Backups in the account, complete form | Daily ones for 30 days, then one a week for 26 weeks; those made before a restoration for 90 days; manual ones until they are deleted |
| Earlier versions of notes and saved questions, complete form | 90 days |
