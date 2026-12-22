/* Content editions and the public log of corrections. Add a new edition at the top; corrections are never removed. */
(function (J) {
  'use strict';
  J.EDITIONS = [
    { v: '2027.1', on: '2026-12-22', t: 'New identity, research section and learner model', add: ['A source library in which each record states whether its details were confirmed against a public catalogue.', 'A historiography studio with debates, a comparison matrix, contested concepts and a laboratory for primary sources.', 'A learning laboratory for chronology, evidence, elimination, statistics, logic, research design and classroom decisions.', 'An atlas with routes and schematic political maps, and a knowledge graph.', 'A supplementary strand on world history for comparative questions.', 'A mastery model, an error notebook with causes, confidence calibration and printable reports.', 'Public pages on methodology, editorial policy, corrections, privacy and terms.'], rev: ['The platform was renamed ctrl + JRF. Progress, notes and saved preferences are carried over.', 'Repeated questions were removed from the repository.', 'Topic reviews now follow after 1, 3, 7, 14, 30 and 60 days.', 'Ranks and daily quests were withdrawn. Milestones already reached are kept with their dates.', 'Questions are labelled as imported previous-year, editorial or generated practice, and carry a review state.'] },
    { v: '2026.12', on: '2026-12-21', t: 'Lectures and new questions', add: ['Playlists for every unit with a record of lectures watched.', 'Eighty-five new editorial questions in seventeen of the twenty units.'], rev: ['The first removal of repeated questions.'] }
  ];
  J.CORRECTIONS = [
    { on: '2026-12-22', where: 'Description of the question repository', was: 'The introduction claimed more than 53,000 questions without repeats, and did not say that most were generated from tables of facts.', now: 'The practice section counts editorial and generated questions separately, and explains that one fact may appear in several formats.' },
    { on: '2026-12-22', where: 'Lectures', was: 'The page stated that the playlists had been checked on YouTube.', now: 'They were found through web searches and have not been opened one by one. The page now says so.' },
    { on: '2026-12-22', where: 'Record of the new questions of December 2026', was: 'They were said to cover all twenty units.', now: 'They cover seventeen. None was added for units 3, 5 and 7 of Paper 1.' },
    { on: '2026-12-22', where: 'Frequently asked questions', was: 'The platform was said to work without a connection, although nothing on the site stored it for offline use.', now: 'A service worker now keeps opened sections, and the settings page shows what has been saved.' },
    { on: '2026-12-22', where: 'Timeline', was: 'Events in the last year of a century, such as 1200 or 1800, were placed under the following century.', now: 'Centuries are counted from the first year to the hundredth.' }
  ];
})(window.JRF);
