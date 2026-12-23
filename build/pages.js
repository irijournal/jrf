
(function (J) {
'use strict';
var U = J.UI, h = U.h; if (U.order) return;
U.order = function (o) {
var right = o.items.slice().sort(function (a, b) { return a.y - b.y; }), cur = J.shuffle(o.items, J.rng(Date.now())), list = h('ol', { class: 'order-list' }), foot = h('div', { class: 'stack' }), say = h('p', { class: 'visually-hidden', role: 'status' }), checked = false, drag = null, hinted = false;
if (cur.length > 2 && cur.every(function (x, i) { return x === right[i]; })) cur.push(cur.shift());
function ok(x, i) { return right[i].y === x.y; }
function draw(focus, cls) {
list.innerHTML = '';
cur.forEach(function (x, i) {
var li = h('li', { class: 'order-item' + (checked ? ok(x, i) ? ' okk' : ' nok' : '') },
checked ? h('span', { class: 'n' }, String(i + 1)) : h('button', { class: 'grip', 'aria-label': 'Move: ' + x.t + '. Position ' + (i + 1) + ' of ' + cur.length + '. Use the arrow keys.', onkeydown: function (e) { var d = e.key === 'ArrowUp' ? -1 : e.key === 'ArrowDown' ? 1 : 0; if (d) { e.preventDefault(); move(i, i + d, 'grip'); } } }, U.icon('grip', 18)), x.p && U.pic ? h('span', { class: 'th' }, U.pic(x.p, { bare: 'mute' })) : null,
h('span', { class: 'tx' }, x.t, hinted && !checked && x.g ? h('span', { class: 'small muted sub' }, x.g) : null, checked ? h('b', { class: 'when num' }, x.l || String(x.y)) : null, checked && x.n ? h('span', { class: 'small muted sub' }, x.n) : null),
checked ? (ok(x, i) ? null : h('span', { class: 'small' }, 'Belongs in place ' + (right.indexOf(x) + 1))) : h('span', { class: 'mv' }, h('button', { class: 'iconbtn up', 'aria-label': 'Move earlier: ' + x.t, disabled: i === 0, onclick: function () { move(i, i - 1, 'up'); } }, U.icon('up', 18)), h('button', { class: 'iconbtn dn', 'aria-label': 'Move later: ' + x.t, disabled: i === cur.length - 1, onclick: function () { move(i, i + 1, 'dn'); } }, U.icon('down', 18))));
var g = li.querySelector('.grip'); if (g) g.addEventListener('pointerdown', function (e) { start(e, x); }); list.appendChild(li);
});
if (focus != null && list.children[focus]) { var b = list.children[focus].querySelector('.' + (cls || 'grip')) || list.children[focus].querySelector('.grip'); if (b && b.disabled) b = list.children[focus].querySelector('.grip'); if (b) b.focus(); }
}
function move(i, k, cls) { if (k < 0 || k >= cur.length || checked) return; var x = cur.splice(i, 1)[0]; cur.splice(k, 0, x); say.textContent = x.t + ', now in position ' + (k + 1); draw(k, cls); }
function start(e, x) {
if (checked || e.button > 0) return; e.preventDefault(); drag = x; list.classList.add('dragging');
function mv(ev) { var kids = [].slice.call(list.children), i = cur.indexOf(drag), k = i; kids.forEach(function (li, n) { var r = li.getBoundingClientRect(), mid = r.top + r.height / 2; if (n < i && ev.clientY < mid && n < k) k = n; if (n > i && ev.clientY > mid) k = n; }); if (k !== i) { cur.splice(i, 1); cur.splice(k, 0, drag); draw(); } list.children[cur.indexOf(drag)].classList.add('held'); }
function up() { document.removeEventListener('pointermove', mv); document.removeEventListener('pointerup', up); document.removeEventListener('pointercancel', up); list.classList.remove('dragging'); var i = cur.indexOf(drag); drag = null; draw(i); }
document.addEventListener('pointermove', mv); document.addEventListener('pointerup', up); document.addEventListener('pointercancel', up); list.children[cur.indexOf(x)].classList.add('held');
}
function check() {
checked = true; var n = cur.filter(ok).length, all = n === cur.length; draw(); foot.innerHTML = '';
U.add(foot, [h('div', { class: 'explain' + (all ? '' : ' no') }, h('p', { class: 'verdict' }, all ? 'The order is correct' : n + ' of ' + cur.length + ' in the right place'), h('p', null, all ? (o.praise || gaps()) : 'The order is: ' + right.map(function (x) { return x.t + ' (' + (x.l || x.y) + ')'; }).join('; ') + '.'), o.why ? h('p', null, o.why) : null), h('div', { class: 'row' }, o.again ? h('button', { class: 'btn primary', onclick: o.again }, 'Another sequence') : null, h('button', { class: 'btn', onclick: function () { checked = false; cur = J.shuffle(o.items, J.rng(Date.now())); draw(0); buttons(); } }, 'Try this one again'))]);
U.sound(all ? 'good' : 'bad'); var note = o.done ? o.done(n, cur.length, hinted) : ''; if (typeof note === 'string' && note) foot.firstChild.appendChild(h('p', { class: 'small' }, note)); var b = foot.querySelector('.btn'); if (b) b.focus({ preventScroll: true });
}
function gaps() { var a = right[0], z = right[right.length - 1]; return typeof a.y === 'number' && Math.abs(a.y) > 31 ? 'The sequence covers ' + U.n(Math.round(z.y - a.y), 'year') + ', from ' + (a.l || a.y) + ' to ' + (z.l || z.y) + '.' : 'Every item is in its place.'; }
function buttons() { foot.innerHTML = ''; foot.appendChild(h('div', { class: 'row' }, o.submit ? h('button', { class: 'btn primary', onclick: function () { checked = true; o.submit(cur.slice(), cur.filter(ok).length); } }, 'Submit this order') : h('button', { class: 'btn primary', onclick: check }, 'Check the order'), o.hint && !hinted ? h('button', { class: 'btn', onclick: function () { hinted = true; draw(); buttons(); } }, o.hint) : null)); }
draw(); buttons();
return h('div', { class: 'stack' }, h('p', { class: 'small muted' }, (o.first || 'Earliest') + ' at the top. Drag an item by its handle, or use the arrows.'), list, h('p', { class: 'small muted' }, (o.last || 'Latest') + ' at the bottom.'), say, foot);
};
J.labResult = function (id, right, total, unit, minutes) {
var S = J.S(), l = S.lab || (S.lab = {}), r = l[id] || (l[id] = { n: 0, s: 0, t: 0 }); r.n++; r.s += right; r.t += total; r.at = J.date.today(); if (id.indexOf('chronology') === 0 && right === total) S.chrono++;
J.activity('lab', minutes || 1.5, unit); J.addXP(right === total ? 10 : 4, 'lab'); J.checkBadges(); J.save();
};
})(window.JRF);


(function (J) {
'use strict';
J.EDITIONS = [
{ v: '2027.3', on: '2026-12-22', t: 'Interactive learning studio', add: ['A studio with five workspaces for visual memory and active recall. Each of them has five modes: explore, memorise, practise, examine and revise.', 'A timeline laboratory with a true scale, landmark dates, a record for each of 115 events and memory palaces for the Mughal court, Mauryan Pataliputra and colonial Calcutta.', 'Chronology games with ordering puzzles in five levels, 27 guided sequences, sequences to be restored, a year to be rebuilt and three escape rooms.', 'Forty-two flowcharts that distinguish causes, mere succession and disputed connections, and that can be covered, rebuilt and tested.', 'A book library with an identity card for 127 books, matching games in seven levels, a chronology of first publications and a detective game.', 'A historian hub with twelve family trees and more than 250 relations of influence, association, similarity and disagreement, each with its ground.', 'A record of recall that counts an item as durable only after it has been recalled without help on three separate days spread over at least a week.'], rev: ['Life dates of thirteen historians in the register.'] },
{ v: '2027.2', on: '2026-12-22', t: 'Previous papers', add: ['A section of its own for question papers of past sessions. Each paper can be sat against the clock with its own marking scheme, solved one question at a time, or read with its answers.', 'A separate area for Paper 1, and a list of the topics that recur across the papers.', 'Every answer in a past paper states whether it follows the official key, comes from the source copy or was worked out for the platform.'], rev: ['Questions of past papers are counted apart from the practice repository, and an error made in them returns in revision.'] },
{ v: '2027.1', on: '2026-12-22', t: 'New identity, research section and learner model', add: ['A source library in which each record states whether its details were confirmed against a public catalogue.', 'A historiography studio with debates, a comparison matrix, contested concepts and a laboratory for primary sources.', 'A learning laboratory for chronology, evidence, elimination, statistics, logic, research design and classroom decisions.', 'An atlas with routes and schematic political maps, and a knowledge graph.', 'A supplementary strand on world history for comparative questions.', 'A mastery model, an error notebook with causes, confidence calibration and printable reports.', 'Public pages on methodology, editorial policy, corrections, privacy and terms.'], rev: ['The platform was renamed ctrl + JRF. Progress, notes and saved preferences are carried over.', 'Repeated questions were removed from the repository.', 'Topic reviews now follow after 1, 3, 7, 14, 30 and 60 days.', 'Ranks and daily quests were withdrawn. Milestones already reached are kept with their dates.', 'Questions are labelled as imported previous-year, editorial or generated practice, and carry a review state.'] },
{ v: '2026.12', on: '2026-12-21', t: 'Lectures and new questions', add: ['Playlists for every unit with a record of lectures watched.', 'Eighty-five new editorial questions in seventeen of the twenty units.'], rev: ['The first removal of repeated questions.'] }
];
J.CORRECTIONS = [
{ on: '2026-12-22', where: 'Register of historians', was: 'Julius Caesar was dated 100 to 144 BCE and Sima Qian about 145 to 186 BCE. Vincent Smith was said to have been born in 1848, and the deaths of Pierre Nora, Carlo Ginzburg, Sumit Sarkar and Hermann Kulke were not recorded.', now: 'The dates are 100 to 44 BCE, about 145 to 86 BCE and 1843 to 1920. The deaths have been added.' },
{ on: '2026-12-22', where: 'Description of the question repository', was: 'The introduction claimed more than 53,000 questions without repeats, and did not say that most were generated from tables of facts.', now: 'The practice section counts editorial and generated questions separately, and explains that one fact may appear in several formats.' },
{ on: '2026-12-22', where: 'Lectures', was: 'The page stated that the playlists had been checked on YouTube.', now: 'They were found through web searches and have not been opened one by one. The page now says so.' },
{ on: '2026-12-22', where: 'Record of the new questions of December 2026', was: 'They were said to cover all twenty units.', now: 'They cover seventeen. None was added for units 3, 5 and 7 of Paper 1.' },
{ on: '2026-12-22', where: 'Frequently asked questions', was: 'The platform was said to work without a connection, although nothing on the site stored it for offline use.', now: 'A service worker now keeps opened sections, and the settings page shows what has been saved.' },
{ on: '2026-12-22', where: 'Timeline', was: 'Events in the last year of a century, such as 1200 or 1800, were placed under the following century.', now: 'Centuries are counted from the first year to the hundredth.' }
];
})(window.JRF);


(function (J) {
'use strict';
var U = J.UI, h = U.h, B = J.BRAND;
function sec(t, d, kids) { return h('section', { class: 'card' }, h('h2', null, t), d ? h('p', { class: 'muted' }, d) : null, kids); }
function row(t, el, d) { return h('div', { class: 'setrow' }, h('div', null, h('b', null, t), d ? h('p', { class: 'small muted' }, d) : null), el); }
J.V.tweaks = function (root) {
var S = J.S(), p = S.prefs, O = J.offline;
function set(k, v) { p[k] = v; J.save(); U.applyPrefs(); var y = window.scrollY; U.route(); window.scrollTo(0, y); }
function pick(k, opts, label) { return U.seg(opts, p[k], function (v) { set(k, v); }, label); }
function sw(k, label, d) { return h('label', { class: 'setrow' }, h('div', null, h('b', null, label), d ? h('p', { class: 'small muted' }, d) : null), h('input', { type: 'checkbox', class: 'switch', role: 'switch', checked: p[k] ? true : null, onchange: function (e) { set(k, e.target.checked); } })); }
root.appendChild(U.pageHead('Settings', 'Appearance, reading, study preferences and your data. Everything here is stored with your record and moves with a backup.'));
root.appendChild(sec('Appearance', '', [
row('Theme', pick('skin', [['auto', 'Follow the device'], ['light', 'Harbor'], ['dark', 'Night'], ['meadow', 'Meadow'], ['sepia', 'Archive'], ['contrast', 'High contrast']], 'Theme'), 'Harbor is blue and white, Meadow is green, and Archive uses ivory, ink and ox-blood.'),
row('Interface typeface', pick('font', [['inter', 'Inter'], ['lexend', 'Lexend'], ['atkinson', 'Atkinson Hyperlegible'], ['system', 'Device default']], 'Interface typeface'), 'Lexend and Atkinson Hyperlegible are fetched from Google Fonts when chosen.'),
row('Text size', h('div', { class: 'row' }, h('button', { class: 'btn small', 'aria-label': 'Smaller text', disabled: p.size <= (U.SIZE_MIN || 14), onclick: function () { set('size', p.size - 1); } }, 'Smaller'), h('b', { class: 'num' }, p.size + ' px'), h('button', { class: 'btn small', 'aria-label': 'Larger text', disabled: p.size >= (U.SIZE_MAX || 30), onclick: function () { set('size', p.size + 1); } }, 'Larger'))),
row('Motion', pick('motion', [['auto', 'Follow the device'], ['reduce', 'Reduce']], 'Motion'))]));
root.appendChild(sec('Reading', '', [
row('Typeface for notes', pick('read', [['serif', 'Serif'], ['sans', 'Sans serif']], 'Typeface for notes')), row('Line length', pick('width', [['narrow', 'Narrow'], ['medium', 'Medium'], ['wide', 'Wide']], 'Line length')),
row('Line spacing', pick('lh', [[1.5, 'Close'], [1.65, 'Normal'], [1.85, 'Open'], [2.05, 'Very open']], 'Line spacing')), row('Letter spacing', pick('ls', [[0, 'Normal'], [0.02, 'Wide'], [0.05, 'Wider']], 'Letter spacing')),
sw('cardMode', 'Open topics one point at a time', 'Useful when a full page is difficult to begin.')]));
root.appendChild(sec('Study', '', [
row('Tools shown in the navigation', pick('level', [['essential', 'Essential'], ['advanced', 'Advanced'], ['research', 'Research']], 'Tools shown'), 'Every tool remains available through search and the section pages.'),
sw('confidence', 'Ask how certain I am before showing the answer', 'Confidence shapes the revision schedule and the calibration table.'), sw('focus', 'Focus mode', 'Leaves only the next task on the dashboard.'), sw('keys', 'Keyboard shortcuts in question sets', 'Letters A to D or numbers 1 to 4 select an option, and Enter continues.'), sw('sound', 'Sounds after an answer'),
row('New flashcards each day', pick('newCards', [[15, '15'], [25, '25'], [50, '50'], [100, '100']], 'New flashcards each day')), row('Daily question goal', U.seg([[20, '20'], [40, '40'], [60, '60'], [100, '100']], S.profile.goalQ, function (v) { S.profile.goalQ = v; J.save(); U.route(); }, 'Daily question goal')),
row('Study timer', pick('tFocus', [[15, '15 min'], [25, '25 min'], [35, '35 min'], [50, '50 min']], 'Length of a session')), row('Break', pick('tBreak', [[3, '3 min'], [5, '5 min'], [10, '10 min']], 'Length of a break'))]));
var st = h('input', { class: 'input', type: 'date', value: S.profile.start }), dy = h('input', { class: 'input', type: 'number', min: '30', max: '365', value: String(S.profile.days) }), ex = h('input', { class: 'input', type: 'date', value: S.profile.examDate || '' });
root.appendChild(sec('Study plan', 'If you know the date of the examination, enter it and the plan will be fitted to the time that remains.', [h('div', { class: 'row filters' }, h('label', { class: 'field' }, 'Examination date', ex), h('button', { class: 'btn primary', onclick: function () { if (!ex.value || ex.value <= J.date.today()) { U.toast('Enter a date in the future.'); return; } J.planForExam(ex.value); J.save(true); U.toast('The plan now ends on ' + U.date(ex.value)); U.route(); } }, 'Fit the plan to this date')),
h('div', { class: 'row filters' }, h('label', { class: 'field' }, 'Plan starts on', st), h('label', { class: 'field' }, 'Length in days', dy), h('button', { class: 'btn', onclick: function () { if (!st.value) return; S.profile.start = st.value; S.profile.days = Math.max(30, Math.min(365, +dy.value || 120)); J.planRebuild(); J.save(true); U.toast('The plan has been rebuilt'); U.route(); } }, 'Rebuild the plan')), h('p', null, h('a', { href: '#plan' }, 'See the plan'), ' or ', h('a', { href: '#calendar' }, 'send it to a calendar'), '.')]));
if (O && O.supported()) { var off = sec('Offline use', 'Sections you have opened are kept for offline use automatically. The rest can be saved here.', []); root.appendChild(off); packs(off); }
root.appendChild(J.backupCard(null));
var cp = J.copies(); root.appendChild(sec('Earlier copies of this record', 'A copy is kept every week and before every restore, on this device only.', cp.length ? h('ul', { class: 'shelf' }, cp.map(function (c, i) { return h('li', null, h('div', null, h('span', { class: 'bk' }, new Date(c.at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })), h('span', { class: 'by' }, 'Kept ' + (c.why === 'weekly copy' ? 'as the weekly copy' : c.why) + '. ' + U.n(c.learned || 0, 'topic') + ' studied, ' + U.n(c.q || 0, 'answer') + '.')), h('span', { class: 'side' }, h('button', { class: 'btn small', onclick: function () { U.confirm('Return to this copy?', 'Your present record is kept as another copy, so this can be undone.', 'Return to it', function () { J.restoreCopy(i); U.applyPrefs(); U.toast('The earlier copy is in use'); U.go('today'); }); } }, 'Return to this copy'))); })) : h('p', { class: 'muted' }, 'No copy has been kept yet.')));
root.appendChild(sec('Account and deletion', '', [h('p', null, h('a', { href: '#account' }, 'Name, PIN and several readers on one device')), h('p', { class: 'muted' }, 'Deleting removes the topics, answers, notes and settings of this record from this browser. Backups you have downloaded are not affected.'), h('button', { class: 'btn bad', style: { justifySelf: 'start' }, onclick: function () { U.confirm('Delete this record?', 'All progress, notes and imported papers of this record are removed from this browser. Download a backup first if you may want them again.', 'Delete the record', function () { J.resetAll(); U.applyPrefs(); U.go('today'); }, true); } }, 'Delete my record')]));
};
function packs(box) {
var O = J.offline, body = h('div', { class: 'stack' }); box.appendChild(body);
function draw() {
O.saved().then(function (have) {
body.innerHTML = ''; function has(n) { return have.indexOf(n) >= 0; } function line(t, names, d) { var n = names.filter(has).length, all = n === names.length, say = h('span', { class: 'small muted' }, all ? 'Saved' : n ? n + ' of ' + names.length + ' parts saved' : 'Not saved'); return h('li', null, h('div', null, h('span', { class: 'bk' }, t), h('span', { class: 'by' }, d)), h('span', { class: 'side' }, say, all ? h('button', { class: 'btn small', onclick: function () { O.drop(names).then(draw); } }, 'Remove') : h('button', { class: 'btn small', onclick: function (e) { e.target.disabled = true; O.save(names, function (i, k) { say.textContent = i + ' of ' + k; }).then(draw, function () { U.toast('The files could not be saved. Check the connection.'); draw(); }); } }, 'Save'))); }
body.appendChild(h('ul', { class: 'shelf' }, line('Application and question repository', O.app(), 'Every screen, exercise and question.'), line('Notes for all units', O.units(), 'The long notes of both papers.')));
if (O.prompt) body.appendChild(h('button', { class: 'btn', onclick: function () { O.prompt.prompt(); O.prompt = null; draw(); } }, 'Install as an application')); if (O.waiting) body.appendChild(h('button', { class: 'btn primary', onclick: O.update }, 'Update to the new edition'));
});
}
draw();
}
var FAQ = [
['Where should I begin?', 'Open the dashboard and follow the first task it offers. If you have studied some of the syllabus already, take the diagnostic assessment, which places you in each area and adjusts the plan. If you are new to the subject, begin with Unit I and read one topic a day.'],
['How does a topic work?', 'Each topic has a note, key facts, sources, historiography, questions and flashcards. Reading the note and marking the topic as studied places it in the revision schedule, and its flashcards become available at the same time.'],
['When will I see a topic again?', 'A studied topic returns after 1, 3, 7, 14, 30 and 60 days. If you find it difficult the interval becomes shorter. Flashcards and missed questions follow their own intervals, which grow with each success and shrink after a lapse.'],
['Why am I asked how certain I am?', 'A correct guess is not knowledge, so it counts for half in the mastery figure and returns sooner. The setting can be turned off.'],
['Are these real previous-year questions?', 'The papers under Previous papers are real: they are the question papers of past sessions, and each states its date, its shift and whether the answers follow the official key. Everything else in the repository is editorial or generated practice and is labelled as such. You can also import a paper that you hold.'],
['Has an academic reviewed the content?', 'Not yet. Questions pass automatic checks for structure and duplication, and references are compared with a public catalogue where possible, but no outside historian has reviewed them. Each question shows its review state, and errors can be reported from every screen.'],
['Is my progress private?', 'It is stored in your browser, or in your own claude.ai account when you use the version published there. There is no server that collects it. Because of that, clearing the browser deletes it, so download a backup now and then.'],
['How do I continue on another device?', 'Download a backup under Settings and restore the file on the other device.'],
['Can I print the notes?', 'Yes. Printable booklets collects unit notes, revision sheets, the error notebook, schedules and bibliographies, and your browser can save them as PDF files.'],
['Which shortcuts are there?', 'Ctrl and K, or Command and K on a Mac, opens the command palette, where any screen, topic or historian can be reached by name. In a question set the letters A to D choose an option and Enter continues. Escape closes a dialog.']
];
J.FAQ = FAQ;
J.V.help = function (root) {
root.appendChild(U.pageHead('Help', 'How the platform works and answers to common questions.'));
root.appendChild(h('div', { class: 'stack' }, FAQ.map(function (f, i) { return U.fold(f[0], h('p', null, f[1]), i === 0); })));
root.appendChild(h('section', { class: 'prose' }, h('h2', null, 'A working routine'), h('p', null, 'Three things carry most of the preparation. The first is to clear what is due for revision before beginning anything new, because a topic that is allowed to lapse has to be learned again. The second is to answer questions on a topic on the day it is studied and to read the explanation even when the answer was right. The third is to sit a full paper every week in the last two months and to spend as long on its analysis as on the paper.'), h('p', null, 'If starting is the difficulty, open focus mode in ', h('a', { href: '#tweaks' }, 'Settings'), ' and set the timer to fifteen minutes. A day of rest does not reset anything here.')));
root.appendChild(h('ul', { class: 'linklist' }, [['exam', 'The examination: pattern, formats and strategy'], ['methodology', 'How the figures are calculated'], ['editorial', 'Editorial policy'], ['corrections', 'Report an error'], ['contact', 'Contact']].map(function (x) { return h('li', null, h('a', { href: '#' + x[0] }, x[1])); })));
};
var EX = [['Single correct answer', 'h|h4-src|2'], ['Matching two lists', 'h|h1-hrp|0'], ['Chronological order', 'h|h4-mug1|5'], ['Several statements', 'h|h2-ash|4'], ['Assertion and reason', 'h|h1-hrp2|3'], ['Statement I and Statement II', 'h|h1-lit|4']];
J.V.exam = function (root) {
root.appendChild(U.pageHead('The examination', 'UGC NET History, subject code 06, is conducted by the National Testing Agency as a computer-based test, normally in June and December.'));
root.appendChild(U.notice('info', h('span', null, 'Rules on eligibility, age and qualifying marks change from cycle to cycle. Confirm everything on this page in the current information bulletin at ', h('a', { href: B.links.nta, target: '_blank', rel: 'noopener' }, 'the official website'), '.')));
root.appendChild(h('section', { class: 'stack' }, h('h2', null, 'Pattern'), U.table(['Paper', 'Questions', 'Marks', 'Content'], [['Paper 1', 50, 100, 'Teaching and research aptitude, comprehension, communication, reasoning, data interpretation, ICT, environment and higher education'], ['Paper 2, History', 100, 200, 'Ten units, from the sources of early India to historical method and historiography'], ['Together', 150, 300, 'Three hours in one sitting, without a break between the papers']]), h('div', { class: 'prose' }, h('p', null, 'Each question carries two marks and there is no deduction for a wrong answer, so no question should be left blank. Three hours for 150 questions allows 72 seconds for each. Single factual questions take much less, and the time saved there is needed for matching, chronology and the calculations of Paper 1.'))));
root.appendChild(h('section', { class: 'prose' }, h('h2', null, 'What the result can qualify you for'), h('p', null, 'Since June 2024 candidates have been placed in three categories: Junior Research Fellowship with eligibility for Assistant Professor and admission to a doctorate, eligibility for Assistant Professor and admission to a doctorate, and admission to a doctorate only. A minimum aggregate in both papers has to be reached first, and the qualifying marks for each category and subject are then fixed from the performance of the candidates.'), h('p', null, 'The fellowship has an upper age limit with relaxations, whereas eligibility for Assistant Professor has none. A master\u2019s degree with the required percentage is needed, and students in the final year may usually apply.')));
var box = h('section', { class: 'stack' }, h('h2', null, 'Question formats')); root.appendChild(box); box.appendChild(h('p', { class: 'muted' }, 'One editorial question in each format, with its answer and explanation.'));
U.later(box, ['topics', 'bank', 'practice'], function (b) { EX.forEach(function (e) { var q = J.G.get(e[1]); if (q) b.appendChild(U.fold(e[0], J.renderQ(q, { reveal: true, picked: q.a }))); }); b.appendChild(h('button', { class: 'btn primary', style: { justifySelf: 'start' }, onclick: function () { J.startQuiz({ ids: J.G.sample(J.G.pool({ kinds: ['mt', 'ch', 'st', 's2', 'ar'] }), 15), title: 'All formats' }); } }, 'Practise all formats')); });
root.appendChild(h('section', { class: 'prose' }, h('h2', null, 'Reading each format'),
h('p', null, h('b', null, 'Matching.'), ' Fix the pair of which you are most certain and strike out every option that contradicts it. One certain pair usually removes two options, and a second settles the matter.'),
h('p', null, h('b', null, 'Chronology.'), ' Look for the earliest and the latest item before arranging the middle. Options that begin or end wrongly can be discarded at once.'),
h('p', null, h('b', null, 'Assertion and reason.'), ' Judge each statement by itself. Only when both are true should you ask whether the second explains the first, because two true statements are often unrelated.'),
h('p', null, h('b', null, 'Several statements.'), ' Mark each as true or false before looking at the options, and be careful with words such as only, all, first and not.'),
h('p', null, h('b', null, 'Passages and data.'), ' Read the questions first, then the passage or the table. In data questions compare the options before calculating, since an approximation is often enough.')));
root.appendChild(h('section', { class: 'prose' }, h('h2', null, 'Three phases of preparation'), h('p', null, 'The study plan follows a simple order. About two thirds of the time is given to building knowledge, one topic a day with a lighter day each week. The next part returns to whole units through recall and unit tests. The last weeks alternate full papers with work on the areas those papers expose, and the final two days are kept light.'), h('p', null, h('a', { href: '#plan' }, 'Open the study plan'), ' or ', h('a', { href: '#mock' }, 'sit a mock examination'), '.')));
};
})(window.JRF);


(function (J) {
'use strict';
var U = J.UI, h = U.h, D = J.date;
function tz() { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Kolkata'; } catch (e) { return 'Asia/Kolkata'; } }
function pad(n) { return (n < 10 ? '0' : '') + n; }
function link() { return window.claude && window.claude.use ? J.BRAND.links.app : J.BRAND.links.site; }
function prefs() { var p = J.S().prefs; return { time: p.calTime || '07:00', mins: +p.calMins || 120, remind: p.calRemind == null ? 15 : +p.calRemind }; }
function at(date, time, add) { var d = D.parse(date), t = time.split(':'); d.setHours(+t[0], +t[1] + (add || 0), 0, 0); return d; }
function local(date, time, add) { var d = at(date, time, add); return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + 'T' + pad(d.getHours()) + pad(d.getMinutes()) + '00'; }
function utc(date, time, add) { return at(date, time, add).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''); }
function url(ev) { var q = ['action=TEMPLATE', 'text=' + encodeURIComponent(ev.title), 'dates=' + local(ev.date, ev.time, 0) + '/' + local(ev.date, ev.time, ev.mins), 'ctz=' + encodeURIComponent(tz()), 'details=' + encodeURIComponent(ev.details || '')]; if (ev.recur) q.push('recur=' + encodeURIComponent('RRULE:' + ev.recur)); return 'https://calendar.google.com/calendar/render?' + q.join('&'); }
function dayEvent(day) { var p = prefs(), l = day.tasks.map(J.taskLabel); return { title: 'Study day ' + (day.d + 1) + ': ' + (l[0] || J.phaseName(day.phase)).slice(0, 70), date: day.date, time: p.time, mins: p.mins, details: J.phaseName(day.phase) + '\n\n' + l.map(function (x) { return '* ' + x; }).join('\n') + '\n\n' + J.BRAND.name + ': ' + link() }; }
function esc(t) { return String(t).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n'); }
function fold(line) { var out = [], cur = '', n = 0; Array.from(line).forEach(function (ch) { var b = new TextEncoder().encode(ch).length; if (n + b > 73) { out.push(cur); cur = ' '; n = 1; } cur += ch; n += b; }); out.push(cur); return out.join('\r\n'); }
function ics(events) {
var now = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''), p = prefs(), slug = J.BRAND.slug, L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//' + slug + '//Study plan//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-CALNAME:' + J.BRAND.name + ' study plan'];
events.forEach(function (ev, i) { L.push('BEGIN:VEVENT', 'UID:day-' + ev.date + '-' + i + '@' + slug, 'DTSTAMP:' + now, 'DTSTART:' + utc(ev.date, ev.time, 0), 'DTEND:' + utc(ev.date, ev.time, ev.mins), 'SUMMARY:' + esc(ev.title), 'DESCRIPTION:' + esc(ev.details || '')); if (p.remind > 0) L.push('BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + esc(ev.title), 'TRIGGER:-PT' + p.remind + 'M', 'END:VALARM'); L.push('END:VEVENT'); });
L.push('END:VCALENDAR'); return L.map(fold).join('\r\n') + '\r\n';
}
function csv(events) {
function q(v) { return '"' + String(v).replace(/"/g, '""') + '"'; } function md(date) { var p = date.split('-'); return p[1] + '/' + p[2] + '/' + p[0]; }
function hm(time, add) { var t = time.split(':'), m = Math.min((+t[0]) * 60 + (+t[1]) + (add || 0), 1439), hh = Math.floor(m / 60); return (hh % 12 || 12) + ':' + pad(m % 60) + (hh < 12 ? ' AM' : ' PM'); }
return ['Subject,Start Date,Start Time,End Date,End Time,All Day Event,Description,Private'].concat(events.map(function (ev) { return [q(ev.title), md(ev.date), hm(ev.time), md(ev.date), hm(ev.time, ev.mins), 'False', q(ev.details || ''), 'True'].join(','); })).join('\r\n') + '\r\n';
}
J.gcal = { url: url, dayEvent: dayEvent, ics: ics, csv: csv };
J.calButton = function (day, label) { return h('a', { class: 'btn small', href: url(dayEvent(day)), target: '_blank', rel: 'noopener' }, label || 'Add to calendar'); };
J.V.calendar = function (root) {
var S = J.S(), p = prefs(), plan = J.planEnsure(), t = D.today(), left = plan.days.filter(function (d) { return d.date >= t; }), end = D.add(S.profile.start, S.profile.days - 1), until = end.replace(/-/g, ''), cloud = !!(window.claude && window.claude.use);
root.appendChild(U.pageHead('Calendar', 'Place the study plan in the calendar you already use. Each button opens Google Calendar with the event filled in, and nothing is saved there until you confirm it.'));
function field(l, el) { return h('label', { class: 'field' }, l, el); } function opts(list, cur) { return list.map(function (o) { return h('option', { value: String(o[0]), selected: o[0] === cur ? true : null }, o[1]); }); }
var tm = h('input', { class: 'input', type: 'time', value: p.time }), mn = h('select', { class: 'input' }, opts([[60, '1 hour'], [90, '1 hour 30 minutes'], [120, '2 hours'], [150, '2 hours 30 minutes'], [180, '3 hours'], [240, '4 hours']], p.mins)), rm = h('select', { class: 'input' }, opts([[0, 'No reminder'], [10, '10 minutes before'], [15, '15 minutes before'], [30, '30 minutes before'], [60, '1 hour before']], p.remind));
[tm, mn, rm].forEach(function (el) { el.addEventListener('change', function () { S.prefs.calTime = tm.value || '07:00'; S.prefs.calMins = +mn.value; S.prefs.calRemind = +rm.value; J.save(); U.route(); }); });
root.appendChild(h('section', { class: 'stack' }, h('h2', null, 'Study time'), h('div', { class: 'row filters' }, field('Start', tm), field('Length', mn), field('Reminder in the file', rm))));
root.appendChild(h('section', { class: 'stack' }, h('h2', null, 'The next seven days'), left.length ? h('ul', { class: 'shelf' }, left.slice(0, 7).map(function (d) { return h('li', null, h('div', null, h('span', { class: 'bk' }, d.date === t ? 'Today' : U.date(d.date, { wd: 1 })), h('span', { class: 'by' }, d.tasks.map(J.taskLabel).join('; '))), h('span', { class: 'side' }, J.calButton(d, 'Add'))); })) : h('p', { class: 'muted' }, 'The plan has finished.')));
root.appendChild(h('section', { class: 'stack' }, h('h2', null, 'The whole plan'), h('p', null, U.n(left.length, 'study day') + ' up to ' + U.date(end) + ', each with its tasks.'), h('div', { class: 'row' }, cloud ? null : h('button', { class: 'btn primary', onclick: function () { J.download(J.BRAND.slug + '-plan.ics', ics(left.map(dayEvent)), 'text/calendar'); } }, 'Save calendar file'), h('button', { class: 'btn' + (cloud ? ' primary' : ''), onclick: function () { J.download(J.BRAND.slug + '-plan.csv', csv(left.map(dayEvent)), 'text/csv'); } }, 'Save as CSV')), U.fold('How to import the file into Google Calendar', h('ol', null, h('li', null, 'Open calendar.google.com on a computer.'), h('li', null, 'Go to Settings, then Import and export, then Import.'), h('li', null, 'Choose the file and the calendar that should receive it.'), h('li', null, 'If you change the plan later, delete the earlier events before importing a new file.')))));
function row(title, text, ev) { return h('li', null, h('div', null, h('span', { class: 'bk' }, title), h('span', { class: 'by' }, text)), h('span', { class: 'side' }, h('a', { class: 'btn small', href: url(ev), target: '_blank', rel: 'noopener' }, 'Add'))); } var sun = D.add(t, (7 - D.parse(t).getDay()) % 7);
root.appendChild(h('section', { class: 'stack' }, h('h2', null, 'Repeating events'), h('ul', { class: 'shelf' }, row('Daily study', p.time + ' every day for ' + U.mins(p.mins), { title: 'Study session', date: t, time: p.time, mins: p.mins, recur: 'FREQ=DAILY;UNTIL=' + until, details: link() }), row('Evening revision', '21:30 every day for ten minutes', { title: 'Revise due cards and questions', date: t, time: '21:30', mins: 10, recur: 'FREQ=DAILY;UNTIL=' + until, details: link() }), row('Sunday mock examination', 'Three hours every Sunday at ' + p.time, { title: 'Full mock examination', date: sun, time: p.time, mins: 180, recur: 'FREQ=WEEKLY;BYDAY=SU;UNTIL=' + until, details: link() }))));
};
})(window.JRF);


(function (J) {
'use strict';
var U = J.UI, h = U.h, B = J.BRAND, V = J.V;
function P(t) { return h('p', null, t); }
function H2(t) { return h('h2', null, t); }
function page(root, title, lead, kids) { root.appendChild(U.pageHead(title, lead)); root.appendChild(h('div', { class: 'prose' }, kids)); }
function ext(href, t) { return h('a', { href: href, target: '_blank', rel: 'noopener' }, t); }
function log() { return U.table(['Date', 'Where', 'What was wrong', 'What it says now'], J.CORRECTIONS.map(function (c) { return [U.date(c.on, { y: 1 }), c.where, c.was, c.now]; })); }
V.about = function (root) {
page(root, 'About', B.descriptor + '. ' + B.affiliation, [H2('Why it exists'), P('Preparation for the examination in History usually means moving between a textbook, a guidebook, a folder of notes and a question app, none of which knows what the others contain. This platform brings the syllabus, the notes, the questions, the revision schedule and the scholarship into one place, so that a mistake in a question leads back to the topic, and a topic leads to the historians who disagree about it.'),
H2('Philosophy'), P('The examination rewards precise knowledge, but precise knowledge is easier to keep when its reasons are understood. Topics are therefore explained before they are tested, interpretations carry the names of those who hold them, and an explanation should say why a tempting answer is wrong. Study is measured by what can be recalled later and not by the number of days in a row.'),
H2('Who maintains it'), P('It is ' + B.maintainer + ', kept by one person who is preparing for the same examination. There is no editorial board, no company and no advertising. Much of the text, the questions and the code was drafted with the help of artificial intelligence and then checked by automatic tests and by reading. No outside academic has reviewed it so far, and nothing on the platform should be taken to suggest otherwise.'),
H2('Limits'), P('The notes are an aid to revision and do not replace the books in the source library. Generated practice questions test facts from tables, and are useful for drill but not for judging the standard of the examination. The preparation indicator is an internal measure and does not predict a result. World history is offered as a supplement for comparison and is not a unit of the present syllabus.'),
H2('Affiliation'), P(B.affiliation), P(['Read the ', h('a', { href: '#methodology' }, 'methodology'), ', the ', h('a', { href: '#editorial' }, 'editorial policy'), ' and the ', h('a', { href: '#changelog' }, 'history of editions'), ', or ', h('a', { href: '#corrections' }, 'report an error'), '.'])]);
};
V.methodology = function (root) {
var L = J.learner; page(root, 'Methodology', 'Every figure on the platform is calculated from your own record. The rules are printed here so that they can be checked and criticised.', [
H2('Topic mastery'), P('Answers are sorted into four dimensions: ' + U.list(L.DIMS.map(function (d) { return d.t.toLowerCase(); })) + '. Within each, recent answers count for more than old ones, since the weight of an answer halves every 45 days. A correct answer given as a guess counts for half. Three imaginary answers at the level of chance are added to every calculation, so that two lucky answers do not look like mastery.'), P('The dimensions are combined with the weights ' + L.DIMS.map(function (d) { return d.t.toLowerCase() + ' ' + d.w; }).join(', ') + ', using only those with at least three answers. A band appears after ' + L.MIN + ' answers: weak below 60 per cent, developing below 70, competent below 80 and strong from 80. Overall progress in a topic joins study (35 per cent) with this performance (65 per cent), which is reduced when little evidence exists or when recall is estimated to have faded.'),
H2('Difficulty'), P('Difficulty is described by the kind of thinking a question asks for. The five stages are ' + U.list(L.STAGES.slice(1).map(function (s) { return s.toLowerCase(); })) + '. The stage follows from the format and subject of the question unless an editor has set it. It is not yet derived from the results of candidates.'),
H2('Weak areas'), P('A topic is named as weak only when at least eight answers support the judgement and its weighted performance is below 70 per cent. The lowest are listed first. The cause of an error is inferred from the format, the stated confidence and the time taken; it is a suggestion that you can correct, and your correction is kept.'),
H2('Revision'), P('A studied topic returns after 1, 3, 7, 14, 30 and 60 days. Cards and questions use a model of forgetting in which each item has a stability, defined as the number of days after which the chance of recall is estimated to have fallen to 90 per cent. Success lengthens it, and lengthens it more when the item was close to being forgotten. A lapse shortens it sharply, and a mistake made with certainty shortens it most of all. When an examination date has been set, no interval is longer than half the time that remains.'),
H2('Preparation indicator'), P('This is an internal preparation indicator and not a prediction of qualification. It is shown only after a hundred questions and ten studied topics, and it adds up the parts below.'), U.table(['Part', 'Weight', 'How it is measured'], L.readiness().parts.map(function (p) { return [p.t, p.w + '%', p.d]; })),
H2('Frequency of previous-year questions'), P('Frequencies are calculated only from the question papers supplied under Previous papers and from papers you have imported, and the two are never mixed. The analysis states how many papers and questions it rests on, and a theme is described as recurrent only when it occurs in more than one paper. Older themes are never presented as a forecast of the next paper.'),
H2('Interleaving and selection'), P('Sets for revision mix items from different units, because telling similar things apart is what the examination demands. Practice prefers questions that are due, then questions from weak areas, then unseen ones.')]);
};
V.editorial = function (root) {
page(root, 'Editorial policy', 'How questions and notes are written, sourced, labelled and corrected.', [H2('Origin of questions'), P('Every question carries one of three labels. A previous-year question comes from a question paper of a past session, either supplied under Previous papers or imported by you, and names the paper it belongs to. An editorial question was written for the platform. Generated practice is produced from tables of dates, reigns, works and definitions. A generated question is never presented as an actual examination question.'),
H2('Review states'), U.table(['State', 'Meaning'], [['Draft', 'Written but not yet checked.'], ['Automated checks passed', 'The structure, the options and duplication have been tested by program.'], ['Source checked', 'An editor has compared the statement with the source that is cited.'], ['Academically reviewed', 'A person qualified in the subject has read it. No item has this state at present.'], ['Correction pending', 'An error has been reported and is being examined.']]), P('A label is raised only when the review it describes has taken place.'),
H2('Sources'), P('Statements rest first on primary sources, then on research monographs and articles, then on academic textbooks. Preparation books are listed for practice and are not cited as evidence. Bibliographic records marked as confirmed were compared with a public catalogue. Page numbers are left out unless a page has been consulted, and quotations are given only from editions that are named.'),
H2('Interpretation'), P('Where historians disagree, the note names the positions and the works in which they are set out. A school is described as a tendency, because its members often differ. The platform does not decide between interpretations that the evidence leaves open.'),
H2('Language'), P('Explanations are written in full paragraphs that give causes, sequence and significance. Interface labels are short. The en dash is not used: ranges of dates are written with the word \u201Cto\u201D, and a program checks every text before it is published.'),
H2('Use of artificial intelligence'), P('Artificial intelligence was used to draft notes, questions and code. The risk of confident error is therefore real, and it is one reason why references, labels and a public log of corrections exist.'),
H2('Images'), P('Illustrations are used only when their rights allow it, and each names its source. The political maps are schematic drawings made for the platform and are not evidence of boundaries.'), P(['Editors can use the ', h('a', { href: '#desk' }, 'editorial desk'), ' to draft and check questions.'])]);
};
V.privacy = function (root) {
page(root, 'Privacy and data', 'What is stored, where, and how to remove it.', [H2('What is stored'), P('The platform stores the topics you have studied, your answers with their time and confidence, flashcards, notes, highlights, imported papers, your plan, settings, and the name you enter if you choose to enter one.'),
H2('Where'), P('On the public website all of this is kept in the storage of your own browser. If you use the version published on claude.ai, a copy is also kept in your own account there, so that it can follow you between devices. The maintainer has no server that receives your record and cannot read it.'),
H2('Other services'), P('The website is delivered by a hosting service, which receives the usual technical details of a request, such as the address of your connection. Links to YouTube, Google Calendar and other sites open those services under their own terms. The typefaces of the default design are part of the platform; two optional reading typefaces are fetched from Google Fonts when you select them, and the reader for PDF files comes from a public library when you load a book. There is no advertising and no analytics program.'),
H2('Passwords'), P('The optional PIN separates readers who share a device. It is a convenience and does not encrypt the record.'),
H2('Keeping and removing'), P(['You can download, restore and delete your record under ', h('a', { href: '#tweaks' }, 'Settings'), '. Deleting is immediate. Clearing the data of the browser has the same effect.'])]);
};
V.terms = function (root) {
page(root, 'Terms of use', 'Conditions of use, affiliation and copyright.', [H2('Use'), P('The platform is free to use for study. It is offered as it is, without any promise that it is complete, free of error or always available, and it gives no assurance about the result of an examination.'), H2('Affiliation'), P(B.affiliation), H2('Official information'), P(['Dates, eligibility, syllabus and rules are decided by the responsible authorities. Where this platform differs from an official document, the document is right. Consult ', ext(B.links.nta, 'the official website'), ' before acting.']),
H2('Copyright'), P('The books and articles in the source library belong to their authors and publishers. Only bibliographic details and summaries in our own words are given here. Official question papers are not reproduced. A paper or book that you load stays on your device, and it is your responsibility to use a lawful copy. Lectures belong to the channels that publish them.'), H2('Requests from rights holders'), P(['If something here infringes a right, write through the ', h('a', { href: '#contact' }, 'contact page'), ' and it will be removed while the matter is examined.'])]);
};
V.corrections = function (root, param) {
var ref = param ? param.split('-') : null; root.appendChild(U.pageHead('Corrections', 'Errors are corrected in the open. The policy, the way to report an error and the log of corrections are on this page.'));
root.appendChild(h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: function () { U.report(ref ? ref[0] : 'general', ref ? param.slice(ref[0].length + 1) : '', ref ? 'Topic note' : 'General report'); } }, 'Report an academic error')));
root.appendChild(h('div', { class: 'prose' }, H2('Policy'), P('A report should name the statement, say what is wrong and, if possible, give a source. Errors of fact are corrected in the next edition and recorded below. Where a report concerns interpretation, the note is changed if a position has been misrepresented or left out. Corrections are never made silently.'), P(['Reports can be sent through the ', ext(B.links.issues, 'public issue tracker'), ' of the project, which needs a GitHub account. The platform prepares the text and you decide whether to send it. What you write there is public.'])));
var mine = J.S().reports || []; if (mine.length) root.appendChild(h('section', { class: 'stack' }, H2('Reports prepared on this device'), h('ul', { class: 'flatlist' }, mine.slice().reverse().map(function (r) { return h('li', null, (r.label || r.ref || 'General') + ': ' + (r.what || ''), h('span', { class: 'small muted' }, ' ' + (r.at ? U.date(r.at) : ''))); }))));
root.appendChild(h('section', { class: 'stack' }, H2('Log of corrections'), log()));
};
V.changelog = function (root) {
root.appendChild(U.pageHead('Editions and changes', 'The present edition is ' + B.edition + '. Content is numbered by examination year.'));
J.EDITIONS.forEach(function (e) { root.appendChild(h('section', { class: 'prose' }, H2('Edition ' + e.v + ': ' + e.t), h('p', { class: 'small muted' }, U.date(e.on, { y: 1 })), e.add.length ? [h('h3', null, 'Added'), h('ul', null, e.add.map(function (x) { return h('li', null, x); }))] : null, e.rev.length ? [h('h3', null, 'Revised'), h('ul', null, e.rev.map(function (x) { return h('li', null, x); }))] : null)); });
root.appendChild(h('p', null, h('a', { href: '#corrections' }, 'Log of corrections')));
};
V.contact = function (root) {
page(root, 'Contact', 'How to reach the maintainer.', [P(['The project is maintained through its ', ext(B.links.repo, 'public repository'), '. Questions, suggestions, reports of errors and requests from rights holders are received through its ', ext(B.links.issues, 'issue tracker'), '. Anything written there is public, so leave out personal details.']), P(['For errors in a question or a note, the ', h('b', null, 'Report an academic error'), ' link beneath it prepares a report that already names the item.']), P('There is no telephone support and no guaranteed time for an answer.')]);
};
V.resources = function (root) {
root.appendChild(U.pageHead('Resource centre', 'Open samples of the notes, the historiography and the questions, together with the syllabus and guides to method. No account is needed.'));
var s = J.DEBATES && J.DEBATES[0]; root.appendChild(h('div', { class: 'gridlist' }, [['Sample unit notes', [['learn-h1-src', 'Sources and the reconstruction of early India'], ['learn-h7-1857', 'The uprising of 1857'], ['learn-h10-meth', 'Method and evidence']]], ['Historiography', [['debate-revolt1857', 'Interpretations of 1857'], ['debate-feudalism', 'The debate on Indian feudalism'], ['studio-concepts', 'Contested concepts']]], ['Primary sources', [['studio-source-edict13', 'Rock Edict XIII of Ashoka'], ['studio-source-uttaramerur', 'The Uttaramerur inscriptions']]], ['Method', [['methodology', 'How the figures are calculated'], ['editorial', 'Editorial policy'], ['exam', 'The examination and its formats']]]].map(function (g) { return h('section', null, h('h2', null, g[0]), h('ul', { class: 'flatlist' }, g[1].map(function (x) { var t = x[0].indexOf('learn-') === 0 && J.topic(x[0].slice(6)); return h('li', null, h('a', { href: '#' + x[0] }, t ? t.t : x[1])); }))); })));
var box = h('section', { class: 'stack' }, H2('Sample questions')); root.appendChild(box); U.later(box, ['topics', 'bank', 'practice'], function (b) { ['h|h1-src|0', 'h|h4-src|2', 'h|h7-1857|0', 'h|h10-meth|0'].forEach(function (id) { var q = J.G.get(id); if (q) b.appendChild(U.fold(J.QZ.head(q), J.renderQ(q, { reveal: true, picked: q.a }))); }); });
root.appendChild(h('section', { class: 'stack' }, H2('Syllabus of Paper 2, History'), J.units.filter(function (u) { return /^H/.test(u.id); }).map(function (u) { return U.fold(J.unitLabel(u.id, 1), P(u.syl)); })));
root.appendChild(h('section', { class: 'stack' }, H2('Syllabus of Paper 1'), J.units.filter(function (u) { return /^P/.test(u.id); }).map(function (u) { return U.fold(J.unitLabel(u.id, 1), P(u.syl)); })));
};
V.digest = function (root) {
var wk = Math.floor((J.date.num() + 3) / 7), r = J.rng(J.hash('week' + wk)), d = J.DEBATES[wk % J.DEBATES.length], hs = J.historians.filter(function (x) { return x.w.length && x.i.length; }), x = hs[J.hash('h' + wk) % hs.length], u = d.u[0], ids = J.G.sample(J.G.pool({ units: [u], src: 'hand' }), 5, 'wk' + wk), ins = ['In matching questions, begin with the pair you know best and remove every option that contradicts it before reading the rest.', 'A question may give two true statements and ask whether one explains the other. Truth and explanation have to be judged separately.', 'When years are close together, remember the interval between two events and not each year alone.', 'Words such as only, always and first often decide a statement. Look for them before judging its content.', 'If an option names a historian and a school that do not belong together, it can be removed even when the rest is unfamiliar.', 'Paper 1 calculations are often arranged so that an estimate is enough. Compare the options before you calculate.'][wk % 6];
root.appendChild(U.pageHead('Weekly digest', 'One debate, five questions, one historian, one chronology and one point about the examination. It changes every Monday.'));
root.appendChild(h('section', { class: 'card hero' }, h('h2', null, d.t), P(d.q), P(U.plain([].concat(d.intro)[0])), h('div', { class: 'row' }, h('a', { class: 'btn herb', href: '#debate-' + d.id }, 'Read the debate'))));
root.appendChild(h('section', { class: 'stack' }, H2('Five questions'), P('Editorial questions from ' + J.unitLabel(u, 1) + '. They have passed the automated checks and await academic review.'), h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: function () { J.startQuiz({ ids: ids, title: 'Weekly digest' }); } }, 'Answer the questions'))));
root.appendChild(h('section', { class: 'prose' }, H2(x.n), P(x.i.slice(0, 2).map(function (t) { return U.plain(t).replace(/[.;]?$/, '.'); }).join(' ')), P(['Principal work: ', h('i', null, J.H.show(x.w[0].t)), x.w[0].y !== null ? ' (' + J.H.yl(x.w[0]) + ')' : '', '. ', h('a', { href: '#histo-' + x.id }, 'Read more')])));
var ev = J.shuffle(J.events.filter(function (e) { return e.u === u && !e.approx; }), r), pick = [], ys = {}; ev.forEach(function (e) { if (pick.length < 5 && !ys[e.y]) { ys[e.y] = 1; pick.push({ t: U.plain(e.t), y: e.y, l: J.G.fmtYear(e.y) }); } });
if (pick.length > 3 && U.order) root.appendChild(h('section', { class: 'card' }, H2('Place these in order'), U.order({ items: pick, first: 'Earliest', last: 'Latest', done: function (a, b) { J.labResult('digest', a, b, u, 2); } })));
root.appendChild(h('section', { class: 'prose' }, H2('A point about the examination'), P(ins)));
};
})(window.JRF);


(function (J) {
'use strict';
var U = J.UI, h = U.h, D = J.date;
var AIMS = [['jrf', 'Junior Research Fellowship'], ['net', 'Eligibility for Assistant Professor'], ['phd', 'Admission to a doctorate'], ['study', 'Study of History without an examination']];
J.V.welcome = function (root) {
var S = J.S(), a = { aim: S.profile.aim || 'jrf', date: S.profile.examDate || '', hours: S.profile.hours || 3, known: {} }, i = 0, body = h('section', { class: 'card stack loose' });
root.classList.add('narrow'); root.appendChild(U.pageHead('Set up your plan', 'Four short questions. Every answer can be changed later under Settings.')); root.appendChild(body);
var STEPS = [
['What are you preparing for?', function (b) { b.appendChild(radios('aim', AIMS)); }],
['When is your examination?', function (b) { var inp = h('input', { class: 'input', type: 'date', min: D.add(D.today(), 1), value: a.date, onchange: function () { a.date = inp.value; } }); U.add(b, [h('label', { class: 'field', style: { maxWidth: '16rem' } }, 'Date of the examination', inp), h('p', { class: 'muted' }, 'If the date has not been announced, leave the field empty. The plan then covers ' + S.profile.days + ' days and can be fitted to a date later.')]); }],
['How much time can you give on an ordinary day?', function (b) { b.appendChild(radios('hours', [[1, 'About one hour'], [2, 'About two hours'], [3, 'About three hours'], [5, 'Five hours or more']])); }],
['What do you know already?', function (b) {
U.add(b, [h('p', null, 'The diagnostic assessment places you in every area and is the better guide. If you prefer, tick the units you have already studied thoroughly, and their topics will be moved from learning to revision.'), h('fieldset', { class: 'plain stack' }, h('legend', { class: 'visually-hidden' }, 'Units already studied'), J.units.filter(function (u) { return !u.extra; }).map(function (u) { return h('label', { class: 'row small' }, h('input', { type: 'checkbox', checked: a.known[u.id] ? true : null, onchange: function (e) { a.known[u.id] = e.target.checked; } }), J.unitLabel(u.id, 1)); }))]);
}]];
function radios(k, l) { return h('div', { class: 'stack', role: 'radiogroup', 'aria-label': STEPS[i][0] }, l.map(function (o) { return h('label', { class: 'row choice' }, h('input', { type: 'radio', name: k, checked: a[k] === o[0] ? true : null, onchange: function () { a[k] = o[0]; } }), o[1]); })); }
function done(go) {
var ids = J.topics.filter(function (t) { return a.known[t.u] && (S.topics[t.id] || {}).st !== 2 && (S.topics[t.id] || {}).st !== 3; }).map(function (t) { return t.id; });
S.profile.aim = a.aim; S.profile.hours = +a.hours; S.profile.goalQ = { 1: 20, 2: 40, 3: 60, 5: 100 }[a.hours] || 60; S.onboarded = 1;
ids.forEach(function (id, n) { J.markLearned(id); S.topics[id].next = D.add(D.today(), 1 + n % 14); });
if (a.date && a.date > D.today()) J.planForExam(a.date); else J.planReplan();
J.save(true); U.toast('Your plan is ready'); U.go(go);
}
function draw() {
body.innerHTML = ''; var last = i === STEPS.length - 1, hd = h('h2', { tabindex: '-1' }, STEPS[i][0]), b = h('div', { class: 'stack' });
U.add(body, [h('p', { class: 'small muted' }, 'Question ' + (i + 1) + ' of ' + STEPS.length), hd, b, h('div', { class: 'row' }, last ? [h('button', { class: 'btn primary', onclick: function () { done('diagnostic'); } }, 'Take the diagnostic assessment'), h('button', { class: 'btn', onclick: function () { done('today'); } }, 'Go to the dashboard')] : h('button', { class: 'btn primary', onclick: function () { i++; draw(); } }, 'Continue'), i ? h('button', { class: 'btn ghost', onclick: function () { i--; draw(); } }, 'Back') : null, h('button', { class: 'linkish small', onclick: function () { S.onboarded = 1; J.save(true); U.go('today'); } }, 'Skip the introduction'))]);
STEPS[i][1](b); if (i) hd.focus({ preventScroll: true });
}
draw();
};
})(window.JRF);
