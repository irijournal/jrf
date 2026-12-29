/* One table describes every screen: its section, title, short description, the bundles it needs and whether it is an
   essential, advanced or research tool. Navigation, breadcrumbs, section pages and the command palette all read it. */
(function (J) {
  'use strict';
  J.SECTIONS = [
    { id: 'today', t: 'Dashboard', mob: 'Home', ic: 'home' },
    { id: 'study', t: 'Study', mob: 'Study', ic: 'book', d: 'Notes, lectures, revision and the full syllabus of both papers.' },
    { id: 'practice', t: 'Practice', mob: 'Practice', ic: 'target', d: 'Question sets, mock examinations, the error notebook and the learning lab.' },
    { id: 'papers', t: 'Previous papers', mob: 'Papers', ic: 'scroll', d: 'Question papers of past years, sat like a mock or solved question by question.' },
    { id: 'research', t: 'Research', mob: 'Library', ic: 'library', d: 'Source library, historians, debates, atlas and the knowledge graph.' },
    { id: 'analytics', t: 'Analytics', mob: 'Stats', ic: 'chart', d: 'Mastery, errors, timing and reports drawn from your own record.' }
  ];
  /* lv: 1 essential, 2 advanced, 3 research. nav: shown in the side navigation. */
  J.ROUTES = {
    today: { s: 'today', t: 'Dashboard', need: [] },

    study: { s: 'study', t: 'Study', need: ['study'], hub: 1 },
    visual: { s: 'study', t: 'Interactive learning studio', d: 'Timelines, books, maps, flowcharts and cards for visual memory and active recall.', need: ['chronicle', 'shelf', 'process', 'mapping'], nav: 1, lv: 1 },
    'timeline-lab': { s: 'study', t: 'Timeline lab', d: 'Events to scale, landmark dates and the record of each event.', need: ['chronicle', 'process'], up: 'visual' },
    event: { s: 'study', t: 'Event', need: ['chronicle', 'process'], up: 'timeline-lab' },
    'book-library': { s: 'study', t: 'Book library', d: 'A shelf of the books of the syllabus, their identity cards and matching games.', need: ['shelf', 'chronicle'], up: 'visual' },
    'map-explorer': { s: 'study', t: 'Map explorer', d: 'Territory and movement stage by stage, with questions that follow.', need: ['mapping', 'chronicle'], up: 'visual' },
    flowcharts: { s: 'study', t: 'Flowchart studio', d: 'Causes and consequences that can be hidden, rebuilt and tested.', need: ['process', 'chronicle'], up: 'visual' },
    'historian-hub': { s: 'study', t: 'Historian hub', d: 'Historians, their influences and their opponents.', need: ['shelf', 'chronicle'], up: 'visual' },
    'memory-cards': { s: 'study', t: 'Memory cards', d: 'Staged cards, mnemonics, mixed revision and the memory dashboard.', need: ['topics', 'bank', 'memory'], up: 'visual' },
    'error-review': { s: 'study', t: 'Error notebook of the studio', d: 'Mistakes turned into statements to be learned and tested again.', need: ['topics', 'bank', 'memory'], up: 'visual' },
    'revision-vault': { s: 'study', t: 'Revision vault', d: 'Your own collections of events, books, pictures and maps.', need: ['vault'], up: 'visual' },
    'mind-maps': { s: 'study', t: 'Mind map lab', d: 'A map of every major topic, to be hidden, rebuilt and edited.', need: ['minds', 'chronicle'], up: 'visual' },
    'chronology-games': { s: 'study', t: 'Chronology games', d: 'Ordering puzzles, broken sequences, one year rebuilt and escape rooms.', need: ['chronicle', 'practice'], up: 'visual' },
    syllabus: { s: 'study', t: 'Syllabus and topics', d: 'Every unit and topic of both papers with your progress.', need: ['study'], nav: 1, lv: 1 },
    unit: { s: 'study', t: 'Unit workspace', need: ['topics', 'study'], up: 'syllabus' },
    learn: { s: 'study', t: 'Topic', need: ['topics', 'study'], up: 'syllabus' },
    plan: { s: 'study', t: 'Study plan', d: 'The day by day schedule up to your examination date.', need: ['study'], nav: 1, lv: 1 },
    revise: { s: 'study', t: 'Revision centre', d: 'Topics, flashcards and questions whose review falls due today.', need: ['topics', 'bank', 'study'], nav: 1, lv: 1 },
    cards: { s: 'study', t: 'Flashcards', need: ['topics', 'bank', 'study'], up: 'revise' },
    videos: { s: 'study', t: 'Lectures', d: 'Playlists for every unit, with a record of what you have watched.', need: ['lectures'], nav: 1, lv: 1 },
    diagrams: { s: 'study', t: 'Diagrams', d: 'Administrative charts, sequences and comparison tables that can be hidden for recall.', need: ['topics', 'study', 'diagrams'], nav: 1, lv: 2 },
    diag: { s: 'study', t: 'Diagram', need: ['topics', 'study', 'diagrams'], up: 'diagrams' },
    glossary: { s: 'study', t: 'Glossary and memory aids', d: 'The key terms of the syllabus and the mnemonics attached to topics.', need: ['topics', 'bank', 'atlas'], nav: 1, lv: 1 },
    diagnostic: { s: 'study', t: 'Diagnostic assessment', d: 'A short test across all areas that sets your starting plan.', need: ['topics', 'bank', 'practice'], lv: 1 },

    practice: { s: 'practice', t: 'Practice', need: ['topics', 'bank', 'practice'], hub: 1 },
    quiz: { s: 'practice', t: 'Question set', need: ['topics', 'bank', 'practice'], up: 'practice' },
    mock: { s: 'practice', t: 'Mock examinations', d: 'A timed paper in the examination format, with a full analysis afterwards.', need: ['topics', 'bank', 'practice'], nav: 1, lv: 1 },
    lab: { s: 'practice', t: 'Learning lab', d: 'Exercises in chronology, evidence, elimination, statistics, logic and research design.', need: ['topics', 'bank', 'practice', 'research', 'atlas', 'lab'], nav: 1, lv: 2 },
    errors: { s: 'practice', t: 'Error notebook', d: 'Every mistake with its likely cause, a remedy and its state.', need: ['topics', 'bank', 'practice'], nav: 1, lv: 1 },
    collections: { s: 'practice', t: 'Saved questions', d: 'Bookmarks, marked questions, notes and your own collections.', need: ['topics', 'bank', 'practice'], nav: 1, lv: 2 },

    papers: { s: 'papers', t: 'Previous papers', need: ['topics', 'bank', 'practice', 'papers'], hub: 1 },
    'papers-history': { s: 'papers', v: 'papers', p: 'history', t: 'UGC NET History', d: 'Paper 2, year by year, each to be sat in two hours.', need: ['topics', 'bank', 'practice', 'papers'], nav: 1, lv: 1 },
    'papers-entrance': { s: 'papers', v: 'papers', p: 'entrance', t: 'CUET PG and MA entrance', d: 'Entrance examinations for the MA in History.', need: ['topics', 'bank', 'practice', 'papers'], nav: 1, lv: 1 },
    'papers-general': { s: 'papers', v: 'papers', p: 'general', t: 'Paper 1 by year', d: 'The general paper of every session and shift, each to be solved in one hour.', need: ['topics', 'bank', 'practice', 'papers'], nav: 1, lv: 1 },
    'papers-units': { s: 'papers', v: 'papers', p: 'units', t: 'Papers by unit and topic', d: 'Questions of all years on one unit, and the topics that recur most.', need: ['topics', 'bank', 'practice', 'papers'], nav: 1, lv: 1 },
    paper: { s: 'papers', t: 'Question paper', need: ['topics', 'bank', 'practice', 'papers'], up: 'papers' },
    pyq: { s: 'papers', t: 'Import and analyse papers', d: 'Add papers that you hold and study what recurs in them, by theme, format and unit.', need: ['topics', 'bank', 'practice'], nav: 1, lv: 2 },

    research: { s: 'research', t: 'Research', need: ['research'], hub: 1 },
    library: { s: 'research', t: 'Source library', d: 'Books, primary sources and official documents with bibliographic records.', need: ['research'], nav: 1, lv: 1 },
    source: { s: 'research', t: 'Source', need: ['research'], up: 'library' },
    studio: { s: 'research', t: 'Historiography studio', d: 'Debates set side by side, a comparison matrix, contested concepts and a source laboratory.', need: ['research'], nav: 1, lv: 2 },
    debate: { s: 'research', t: 'Debate', need: ['research'], up: 'studio' },
    histo: { s: 'research', t: 'Historians and schools', d: 'Historians, their works, methods and the schools they are associated with.', need: ['topics', 'bank', 'research', 'scholars'], nav: 1, lv: 2 },
    maps: { s: 'research', t: 'Historical atlas', d: 'Sites, inscriptions, capitals, battles and movements on one map.', need: ['atlas'], nav: 1, lv: 1 },
    timeline: { s: 'research', t: 'Timeline', d: 'Dated events that can be filtered, compared across regions and turned into exercises.', need: ['topics', 'bank', 'atlas'], nav: 1, lv: 1 },
    dynasties: { s: 'research', t: 'Dynasties and rulers', d: 'Orders of succession, reigns and what each ruler is known for.', need: ['topics', 'bank', 'atlas'], nav: 1, lv: 1 },
    dyn: { s: 'research', t: 'Dynasty', need: ['topics', 'bank', 'atlas'], up: 'dynasties' },
    graph: { s: 'research', t: 'Knowledge graph', d: 'How historians, books, concepts, topics and questions connect.', need: ['topics', 'bank', 'research', 'scholars'], nav: 1, lv: 3 },
    books: { s: 'research', t: 'Your books', d: 'Load your own copies on this device to draw facts, cards and coverage from them.', need: ['topics', 'bank', 'practice', 'study', 'books'], nav: 1, lv: 3 },
    book: { s: 'research', t: 'Your book', need: ['topics', 'bank', 'practice', 'study', 'books'], up: 'books' },

    analytics: { s: 'analytics', t: 'Analytics', need: ['analytics'], hub: 1 },
    mastery: { s: 'analytics', t: 'Syllabus mastery', d: 'Recall, chronology, historiography and previous papers, topic by topic.', need: ['analytics'], nav: 1, lv: 1 },
    insights: { s: 'analytics', t: 'Errors, time and confidence', d: 'Why marks are lost, how time is spent and how well confidence matches results.', need: ['analytics'], nav: 1, lv: 2 },
    reports: { s: 'analytics', t: 'Reports', d: 'Daily, weekly and monthly records, ready to print or save as PDF.', need: ['topics', 'bank', 'analytics'], nav: 1, lv: 1 },
    exports: { s: 'analytics', t: 'Printable booklets', d: 'Unit notes, revision sheets, error notebook, schedules and bibliographies.', need: ['topics', 'analytics'], nav: 1, lv: 2 },
    badges: { s: 'analytics', t: 'Milestones', d: 'Study continuity and points reached so far.', need: ['analytics'], nav: 1, lv: 1 },

    tweaks: { s: '', t: 'Settings', d: 'Appearance, reading, study preferences and your data.', need: ['pages'], ic: 'sliders' },
    account: { s: '', t: 'Account', d: 'Name, PIN and moving progress between devices.', need: ['pages'], up: 'tweaks' },
    calendar: { s: '', t: 'Calendar', d: 'Send the plan to your calendar.', need: ['pages'], up: 'tweaks' },
    help: { s: '', t: 'Help', d: 'How the platform works and answers to common questions.', need: ['pages'], ic: 'help' },
    exam: { s: '', t: 'The examination', d: 'Pattern, question formats and strategy.', need: ['pages'], up: 'help' },
    search: { s: '', t: 'Search', need: ['topics', 'bank', 'atlas', 'diagrams', 'research', 'search'] },
    about: { s: '', t: 'About', d: 'Why the platform exists, who maintains it and what it does not claim.', need: ['pages'] },
    methodology: { s: '', t: 'Methodology', d: 'How mastery, difficulty, weakness, revision and readiness are calculated.', need: ['pages'], up: 'about' },
    editorial: { s: '', t: 'Editorial policy', d: 'How questions and notes are written, sourced, labelled and corrected.', need: ['pages'], up: 'about' },
    privacy: { s: '', t: 'Privacy and data', d: 'What is stored, where, and how to remove it.', need: ['pages'], up: 'about' },
    terms: { s: '', t: 'Terms of use', d: 'Conditions of use, affiliation and copyright.', need: ['pages'], up: 'about' },
    corrections: { s: '', t: 'Corrections', d: 'The correction policy, the public log and how to report an error.', need: ['pages'], up: 'about' },
    changelog: { s: '', t: 'Editions and changes', d: 'What each content edition added or revised.', need: ['pages'], up: 'about' },
    contact: { s: '', t: 'Contact', d: 'How to reach the maintainer.', need: ['pages'], up: 'about' },
    resources: { s: '', t: 'Resource centre', d: 'Open samples: a unit note, an essay, questions and the syllabus.', need: ['topics', 'bank', 'pages'], up: 'about' },
    digest: { s: '', t: 'Weekly digest', d: 'One debate, five questions, one historian, one chronology and one exam insight.', need: ['topics', 'bank', 'practice', 'research', 'pages'] },
    desk: { s: '', t: 'Editorial desk', d: 'Draft, check and export questions and references.', need: ['topics', 'bank', 'practice', 'research', 'desk'], up: 'editorial', lv: 3 },
    welcome: { s: '', t: 'Introduction', need: ['pages'] },

    'sign-in': { s: '', t: 'Sign in', need: [] },
    register: { s: '', t: 'Create account', need: [] },
    reset: { s: '', t: 'Set a new password', need: [] },
    workspace: { s: '', t: 'Workspace', d: 'Sync, backups, devices and activity of your account.', need: [], ic: 'vault', cloud: 1 },
    'workspace-backup': { s: '', t: 'Cloud backup', d: 'Back up, compare and restore the record in your account.', need: [], up: 'workspace', cloud: 1 },
    'workspace-devices': { s: '', t: 'Device sync', d: 'Devices signed in to your account, with the time of the last sync.', need: [], up: 'workspace', cloud: 1 },
    'workspace-versions': { s: '', t: 'Versions', d: 'Two versions of one entry, and earlier or deleted notes.', need: [], up: 'workspace', cloud: 1 },
    'workspace-activity': { s: '', t: 'Activity history', d: 'Sign-ins, backups and restorations of your account.', need: [], up: 'workspace', cloud: 1 },
    'workspace-profile': { s: '', t: 'Your account', d: 'Name, password, signing out and deletion of the account.', need: [], up: 'workspace', cloud: 1 },
    'workspace-move': { s: '', t: 'Bring a record into the account', need: [], up: 'workspace' },
    'workspace-students': { s: '', t: 'Students', need: [], up: 'workspace' },
    'workspace-student': { s: '', t: 'Student', need: [], up: 'workspace-students' }
  };
  /* Older addresses that calendars, bookmarks and shared links may still hold */
  J.ALIAS = { more: 'study', settings: 'tweaks', paper2: 'syllabus', paper1: 'syllabus', mistakes: 'errors', home: 'today', dashboard: 'today', lectures: 'videos', atlas: 'maps', historians: 'histo', stats: 'analytics' };
  J.PREFIXES = ['paper', 'learn', 'dyn', 'quiz', 'cards', 'unit', 'book', 'histo', 'diag', 'source', 'debate', 'studio', 'lab', 'exports', 'library', 'insights', 'mock', 'errors', 'corrections', 'pyq', 'maps', 'timeline', 'graph', 'mastery', 'reports',
    'event', 'timeline-lab', 'book-library', 'map-explorer', 'flowcharts', 'historian-hub', 'chronology-games', 'memory-cards', 'error-review', 'mind-maps', 'revision-vault', 'workspace-backup', 'workspace-activity', 'workspace-student'];   // the last prefix that fits is used, so longer names stand after shorter ones
  J.inSection = function (s, onlyNav) {
    return Object.keys(J.ROUTES).filter(function (k) { var r = J.ROUTES[k]; return r.s === s && !r.hub && r.d && (!onlyNav || r.nav); });
  };
  J.LEVELS = { essential: 1, advanced: 2, research: 3 };
})(window.JRF);
