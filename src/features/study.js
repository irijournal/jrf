/* Study: the section page, the syllabus, the unit workspace, the topic page with its reading tools, and the plan. */
(function (J) {
  'use strict';
  var U = J.UI, h = U.h, LN = J.learner, D = J.date;

  /* Indented text drawn as a tree */
  U.tree = function (text) {
    var root = { kids: [], lvl: -1 }, stack = [root];
    text.split('\n').filter(function (l) { return l.trim(); }).forEach(function (l) {
      var lvl = l.match(/^ */)[0].length, node = { t: l.trim(), lvl: lvl, kids: [] };
      while (stack.length > 1 && stack[stack.length - 1].lvl >= lvl) stack.pop();
      stack[stack.length - 1].kids.push(node); stack.push(node);
    });
    function render(n, depth) {
      var el = h('div', { class: 'stack', style: { gap: '4px' } }, h('div', { class: 'node l' + Math.min(depth, 4) }, h('span', { class: 'dot' }), h('span', null, n.t)));
      if (n.kids.length) el.appendChild(h('div', { class: 'kids' }, n.kids.map(function (k) { return render(k, depth + 1); })));
      return el;
    }
    return h('div', { class: 'tree' }, root.kids.map(function (k) { return render(k, 0); }));
  };
  function quiz(o) { return function () { J.need(['topics', 'bank', 'practice']).then(function () { var ids = typeof o.ids === 'function' ? o.ids(J.G) : o.ids; J.startQuiz(Object.assign({}, o, { ids: ids })); }); }; }
  function st(id) { return (J.S().topics[id] || {}).st || 0; }
  function noteKey(t) { return 'notes-' + (t.u.charAt(0) === 'P' ? 'p1' : t.u.toLowerCase()); }

  /* ---------------- section page ---------------- */
  J.V.study = function (root) {
    var hub = U.hub(root, 'study'), S = J.S(), rec = (S.recent || []).filter(function (r) { return /^learn-/.test(r); }).slice(0, 4), due = J.dueCounts();
    var cur = J.topics.filter(function (t) { return st(t.id) === 1; }).sort(function (a, b) { return ((S.read[b.id] || {}).at || 0) - ((S.read[a.id] || {}).at || 0); }).slice(0, 4);
    root.appendChild(h('div', { class: 'grid2' }, hub.dir, h('div', { class: 'stack loose' },
      h('section', { class: 'card' }, h('h2', null, 'Being studied'), cur.length ? h('ul', { class: 'linklist' }, cur.map(function (t) { var p = (S.read[t.id] || {}).p || 0; return h('li', null, h('a', { href: '#learn-' + t.id, style: { flex: '1' } }, t.t), h('span', { class: 'small muted' }, p ? p + '% read' : 'opened')); })) : h('p', { class: 'muted' }, 'No topic is open. Begin with the first unit, or take the topic your plan sets for today.'),
        h('div', { class: 'row' }, h('a', { class: 'btn primary', href: '#syllabus' }, 'Open the syllabus'), h('a', { class: 'btn', href: '#plan' }, 'See the plan'))),
      h('section', { class: 'card' }, h('h2', null, 'Coverage'), strands(), h('p', { class: 'small muted' }, due.topics + due.cards + due.questions ? U.n(due.topics + due.cards + due.questions, 'item') + ' due for revision today.' : 'Nothing is due for revision today.')),
      rec.length ? h('section', { class: 'card' }, h('h2', null, 'Opened recently'), h('ul', { class: 'linklist' }, rec.map(function (r) { return h('li', null, h('a', { href: '#' + r }, U.routeLabel(r))); }))) : null)));
  };
  function strands() {
    return h('div', { class: 'syl-rows' }, LN.STRANDS.map(function (s) { var m = LN.strand(s); return m.of ? h('div', { class: 'syl-row' }, h('span', null, s.t), U.bar(m.cover, '', s.long + ', topics studied'), h('span', null, m.done + '/' + m.of)) : null; }));
  }

  /* ---------------- syllabus ---------------- */
  J.V.syllabus = function (root, param) {
    var S = J.S(); if (param) S.sylPaper = +param;
    var paper = S.sylPaper || 2, all = J.topics.filter(function (t) { return J.unit(t.u).paper === paper && !J.unit(t.u).extra; }), done = all.filter(function (t) { return st(t.id) >= 2; }).length;
    root.appendChild(U.pageHead('Syllabus and topics', paper === 2 ? 'The ten units of Paper 2, History, as listed by the UGC for subject code 06, with a supplementary strand on world history.' : 'The ten units of Paper 1, the general paper on teaching and research aptitude taken by every candidate.'));
    root.appendChild(U.seg([[2, 'Paper 2, History'], [1, 'Paper 1, General']], paper, function (p) { S.sylPaper = p; J.save(); U.route(); }, 'Paper'));
    root.appendChild(h('div', { class: 'stack' }, U.bar(U.pct(done, all.length), '', 'Topics studied'), h('p', { class: 'small muted' }, done + ' of ' + all.length + ' topics studied')));
    J.units.filter(function (u) { return u.paper === paper; }).forEach(function (u) {
      var ts = J.unitTopics(u.id), ln = ts.filter(function (t) { return st(t.id) >= 2; }).length, m = LN.unit(u.id); if (!ts.length) return;
      root.appendChild(h('details', { class: 'fold', open: ts.some(function (t) { return st(t.id) === 1; }) ? true : null },
        h('summary', null, h('span', null, (u.extra ? 'Supplementary: ' : 'Unit ' + u.n + ': ') + u.name), h('span', { class: 'muted small' }, ln + ' of ' + ts.length)),
        h('div', { class: 'in' }, h('p', { class: 'small muted' }, u.syl), h('div', null, ts.map(topicRow)),
          h('div', { class: 'row' }, h('a', { class: 'btn small', href: '#unit-' + u.id }, 'Open the unit workspace'), m.perf != null ? h('span', { class: 'small muted' }, 'Weighted accuracy ' + m.perf + '% over ' + U.n(m.n, 'attempt')) : null))));
    });
    if (paper === 2) root.appendChild(h('p', { class: 'small muted' }, 'World history does not form a unit of the official Paper 2 syllabus. It is offered here because Units VII to X assume an acquaintance with it, and it is kept out of the coverage and readiness figures.'));
  };
  function topicRow(t) {
    var s = st(t.id), S = J.S();
    return h('div', { class: 'topic-row' }, h('span', { class: 'status-dot s' + s, role: 'img', 'aria-label': U.ST[s] }), h('a', { class: 'nm', href: '#learn-' + t.id }, t.t), h('span', { class: 'small muted' }, s === 1 && (S.read[t.id] || {}).p ? S.read[t.id].p + '% read' : U.mins(t.h * 60)));
  }

  /* ---------------- unit workspace ---------------- */
  var UT = [['', 'Overview'], ['chronology', 'Chronology'], ['debates', 'Debates'], ['papers', 'Previous papers'], ['test', 'Practice test'], ['cards', 'Revision cards']];
  J.V.unit = function (root, param) {
    var i = param.indexOf('-'), id = i < 0 ? param : param.slice(0, i), tab = i < 0 ? '' : param.slice(i + 1), u = J.unit(id);
    if (!u) { root.appendChild(U.empty('This unit does not exist', 'The address may be out of date.', h('a', { class: 'btn', href: '#syllabus' }, 'Open the syllabus'))); return; }
    var ts = J.unitTopics(id), m = LN.unit(id), S = J.S(), hours = ts.reduce(function (s, t) { return s + (st(t.id) >= 2 ? 0 : t.h); }, 0);
    U.crumbs([[u.paper === 1 ? 'Paper 1' : 'Paper 2', 'syllabus'], [u.extra ? u.name : 'Unit ' + u.n]]);
    root.appendChild(U.pageHead(u.extra ? u.name : 'Unit ' + u.n + '. ' + u.name, u.syl));
    root.appendChild(U.meta4([['Studied', m.done + ' of ' + m.of + ' topics'], ['Mastery', m.perf == null ? 'Not yet assessed' : m.perf + '%, ' + LN.BANDS[m.band].t.toLowerCase()], ['Attempts', U.num(m.n)], ['Time to finish', hours ? U.mins(hours * 60) : 'Complete']]));
    root.appendChild(U.tabs(UT, tab, function (x) { return '#unit-' + id + (x ? '-' + x : ''); }));
    var box = h('div', { class: 'stack loose' }); root.appendChild(box);
    if (tab === 'chronology') U.later(box, ['topics', 'bank'], function (b) {
      var ev = J.events.filter(function (e) { return e.u === id; }).sort(function (a, c) { return a.y - c.y; });
      if (!ev.length) { b.appendChild(U.empty('No dated events belong to this unit', 'Chronology for this unit is carried by its topic notes.')); return; }
      b.appendChild(h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: quiz({ ids: function (G) { return G.sample(G.pool({ units: [id], kinds: ['ch'] }), 10); }, title: 'Chronology, ' + J.unitLabel(u) }) }, 'Practise the order'), h('a', { class: 'btn', href: '#timeline' }, 'Open the full timeline')));
      b.appendChild(h('dl', { class: 'chron' }, ev.map(function (e) { return h('div', null, h('dt', null, (e.approx ? 'c. ' : '') + J.fmtYear(e.y)), h('dd', null, e.t)); })));
    });
    else if (tab === 'debates') U.later(box, ['research'], function (b) {
      var ds = (J.DEBATES || []).filter(function (d) { return (d.u || []).indexOf(id) >= 0; });
      if (!ds.length) { b.appendChild(U.empty('No separate debate is recorded for this unit', 'Differences of interpretation are discussed inside the topic notes and in the historiography studio.', h('a', { class: 'btn', href: '#studio' }, 'Open the studio'))); return; }
      b.appendChild(h('ul', { class: 'dir' }, ds.map(function (d) { return h('li', null, h('a', { href: '#debate-' + d.id }, h('b', null, d.t), h('span', null, d.q))); })));
    });
    else if (tab === 'papers') U.later(box, ['topics', 'bank', 'practice', 'papers'], function (b) {
      var own = S.pyq.map(function (q, k) { return [q, k]; }).filter(function (x) { return x[0].u === id && !x[0].gone; }), set = J.papers.bank().filter(function (x) { return x[1] === id; }), by = {};
      set.forEach(function (x) { (by[x[3].id] = by[x[3].id] || []).push(x[0]); });
      if (!own.length && !set.length) { b.appendChild(U.empty('No question of this unit has been found in the papers yet', 'The collection grows as further papers are added. You can also import a paper that you hold.', h('a', { class: 'btn primary', href: '#papers' }, 'Previous papers'))); return; }
      if (set.length) U.add(b, [h('p', null, U.n(set.length, 'question') + ' of this unit in ' + U.n(Object.keys(by).length, 'question paper') + ' of past sessions.'),
        h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: function () { J.papers.practise(set.map(function (x) { return x[0]; }), 'Previous papers: ' + J.unitLabel(u, 1)); } }, 'Practise ' + Math.min(20, set.length) + ' of them'), h('a', { class: 'btn', href: '#papers-units' }, 'Topics that recur')),
        U.table(['Paper', 'Questions', ''], J.papers.list.filter(function (m) { return by[m.id]; }).sort(function (x, y) { return (y.d || y.s) < (x.d || x.s) ? -1 : 1; }).slice(0, 40).map(function (m) { return [h('a', { href: '#paper-' + m.id }, J.papers.title(m)), by[m.id].length, h('button', { class: 'btn small', onclick: function () { J.papers.practise(by[m.id], J.papers.title(m) + ': ' + J.unitLabel(u, 1), 50); } }, 'Practise')]; }))]);
      if (own.length) U.add(b, [h('h3', null, 'Questions you have imported'), h('div', { class: 'row' }, h('button', { class: 'btn', onclick: quiz({ ids: own.map(function (x) { return 'y|' + x[1]; }), title: 'Imported questions, ' + J.unitLabel(u) }) }, 'Practise these ' + U.n(own.length, 'question'))), h('ol', { class: 'plist' }, own.map(function (x) { return h('li', null, x[0].q, h('div', { class: 'small muted' }, x[0].y || '')); }))]);
    });
    else if (tab === 'test') {
      box.appendChild(h('p', { class: 'prose' }, 'A unit test is timed at the pace of the examination, 72 seconds a question. Its questions are drawn from every topic of the unit, and the result is added to your record of the unit.'));
      box.appendChild(h('div', { class: 'grid3' }, [[15, 'Short test'], [30, 'Unit test'], [50, 'Full unit paper']].map(function (x) { return h('button', { class: 'btn big', onclick: quiz({ ids: function (G) { return LN.interleave(G.sample(G.pool({ units: [id] }), x[0]), function (q) { return (G.get(q) || {}).topic || (G.get(q) || {}).src; }); }, title: x[1] + ', ' + J.unitLabel(u), mode: 'test' }) }, x[1] + ', ' + x[0] + ' questions, ' + U.mins(x[0] * 1.2)); })));
      box.appendChild(h('div', { class: 'row' }, h('button', { class: 'btn', onclick: function () { J.need(['topics', 'bank', 'practice']).then(function () { J.startAdaptive(id); }); } }, 'Adaptive sequence for this unit'), h('span', { class: 'small muted' }, 'Present stage: ' + LN.STAGES[LN.stage(id)].toLowerCase() + '.')));
    }
    else if (tab === 'cards') {
      var due = 0, all = 0; box.appendChild(U.loading());
      J.need(['topics', 'bank']).then(function () {
        box.innerHTML = ''; var deck = J.cardsForUnit(id); ts.forEach(function (t) { deck = deck.concat(J.cardsForTopic(t.id)); });
        var seen = {}; deck = deck.filter(function (c) { return !seen[c.id] && (seen[c.id] = 1); }); all = deck.length;
        deck.forEach(function (c) { var r = S.cards[c.id]; if (r && r[1] <= D.num()) due++; });
        var inn = deck.filter(function (c) { return S.cards[c.id]; }).length;
        U.add(box, [h('div', { class: 'stat-row' }, U.stat(all, 'cards in the unit'), U.stat(inn, 'in your deck'), U.stat(due, 'due now')),
          h('div', { class: 'row' }, due ? h('a', { class: 'btn primary', href: '#cards-' + id }, 'Review ' + U.n(due, 'card')) : null, inn < all ? h('button', { class: 'btn', onclick: function () { var n = J.unlockUnitCards(id); U.toast(n ? U.n(n, 'card') + ' added to the deck' : 'Study a topic to add the rest'); U.route(); } }, 'Add the fact cards of this unit') : null),
          h('p', { class: 'muted small' }, 'Cards drawn from a topic enter the deck when that topic is marked as studied. Fact cards, on authors, sites, reigns and dates, can be added at once.')]);
      });
    }
    else {
      box.appendChild(h('div', { class: 'grid2' }, h('section', { class: 'card' }, h('h2', null, 'Topics'), h('div', null, ts.map(topicRow))),
        h('div', { class: 'stack loose' },
          h('section', { class: 'card' }, h('h2', null, 'Mastery'), h('div', { class: 'syl-rows' }, LN.DIMS.map(function (d, k) { var x = m.dims[k]; return h('div', { class: 'syl-row' }, h('span', null, d.t), U.bar(x.v || 0, '', d.t), h('span', { class: 'small' }, x.v == null ? 'none' : x.v + '%')); })), h('p', { class: 'small muted' }, 'A figure appears once three questions of that kind have been attempted.')),
          h('section', { class: 'card' }, h('h2', null, 'Reading'), h('ul', { class: 'biblio' }, (u.books || []).map(function (b) { return U.mdEl('li', b); })), (u.ignou || []).length ? h('p', { class: 'small muted' }, 'IGNOU, MA in History: ' + u.ignou.join('; ') + '. The course material is available at egyankosh.ac.in.') : null,
            h('div', { class: 'row' }, h('a', { class: 'btn small', href: '#library-' + id }, 'Sources for this unit'), h('a', { class: 'btn small', href: '#videos' }, 'Lectures'))))));
    }
  };

  /* ---------------- topic page ---------------- */
  var MODES = [['read', 'Read'], ['points', 'Main points'], ['recall', 'Recall'], ['teach', 'Explain it back'], ['quiz', 'Practise']];
  J.V.learn = function (root, id) {
    if (!id) { U.go('syllabus'); return; }
    var t = J.topic(id), S = J.S();
    if (!t) { root.appendChild(U.empty('This topic does not exist', 'The address may be out of date.', h('a', { class: 'btn', href: '#syllabus' }, 'Open the syllabus'))); return; }
    if (J.V.learnReady !== noteKey(t) && J.bundleNames && J.bundleNames().indexOf(noteKey(t)) >= 0 && !J.ready([noteKey(t)])) {
      root.appendChild(U.loading()); J.need([noteKey(t)]).then(U.route, function () { J.V.learnReady = noteKey(t); U.route(); }); return;
    }
    J.markStarted(id); S.now = { id: id };
    var u = J.unit(t.u), s = st(id), note = J.NOTES[id], ts = J.unitTopics(t.u), mode = S.learnMode, state = S.topics[id] || {};
    if (mode === 'cards' || mode === 'page') mode = 'points';
    if (!mode || (mode === 'read' && !(note && note.s))) mode = note && note.s ? 'read' : 'points';
    var modes = MODES.filter(function (m) { return m[0] !== 'read' || (note && note.s); });
    U.crumbs([[u.paper === 1 ? 'Paper 1' : 'Paper 2', 'syllabus'], [u.extra ? 'World history' : 'Unit ' + u.n, 'unit-' + u.id], [t.t]]);
    root.appendChild(h('header', { class: 'page-head' }, h('h1', null, t.t), note && note.sc ? U.mdEl('p', note.sc) : null));
    root.appendChild(U.meta4([['Topic', (ts.indexOf(t) + 1) + ' of ' + ts.length + ' in ' + (u.extra ? 'the strand' : 'Unit ' + u.n)], ['Time', U.mins(t.h * 60)], ['State', U.ST[s] + (s === 1 && (S.read[id] || {}).p ? ', ' + S.read[id].p + '% read' : '')], ['Next revision', state.next ? (state.next <= D.today() ? 'Due today' : U.date(state.next)) : 'Set once studied']]));
    root.appendChild(U.seg(modes, mode, function (m) { if (m === 'quiz') { topicQuiz(t)(); return; } S.learnMode = m; J.save(); U.route(); }, 'Way of studying'));
    var body = h('div', { class: 'lesson' }); root.appendChild(body);
    if (mode === 'read') readView(body, t, note); else if (mode === 'recall') recallView(body, t); else if (mode === 'teach') teachView(body, t, note); else pointsView(body, t);
    root.appendChild(finish(t));
    root.appendChild(more(t, u, note));
    var all = J.topics, i = all.indexOf(t), prev = all[i - 1], next = all[i + 1];
    root.appendChild(h('nav', { class: 'row between', 'aria-label': 'Neighbouring topics' }, prev ? h('a', { class: 'btn ghost', href: '#learn-' + prev.id }, U.icon('arrowL', 18), prev.t) : h('span'), next ? h('a', { class: 'btn ghost', href: '#learn-' + next.id }, next.t, U.icon('arrowR', 18)) : h('span')));
    reading(t);
  };
  function topicQuiz(t) { return quiz({ ids: function (G) { return G.topicQuestions(t.id, 8); }, title: 'Practice: ' + t.t, topic: t.id }); }

  /* Study minutes are counted only while the page is visible and the reader has been active in the last 90 seconds */
  function reading(t) {
    var last = Date.now(), old = U.cleanup, touch = function () { last = Date.now(); };
    ['scroll', 'pointerdown', 'keydown', 'pointermove'].forEach(function (e) { window.addEventListener(e, touch, { passive: true }); });
    var id = setInterval(function () { if (!document.hidden && Date.now() - last < 90000) { J.activity('read', 0.5, t.u); J.save(); } }, 30000);
    U.cleanup = function () { clearInterval(id); ['scroll', 'pointerdown', 'keydown', 'pointermove'].forEach(function (e) { window.removeEventListener(e, touch); }); U.stopSpeaking(); if (old) old(); };
  }

  /* ---------- reading view: developed note, highlights, margin notes, paragraph bookmarks ---------- */
  function readView(body, t, note) {
    var S = J.S(), id = t.id, art = h('article', { class: 'prose w-' + (S.prefs.width || 'medium') }), all = [];
    var hl = S.hl[id] || (S.hl[id] = {}), bm = S.bm[id] || (S.bm[id] = {});
    function para(text, pid) {
      var p = U.withCites(U.mdEl('p', text, { 'data-pid': pid, id: 'p-' + pid }), note.refs), box = h('div', { class: 'para' });
      var b = h('button', { class: 'iconbtn pbm', 'aria-pressed': String(!!bm[pid]), 'aria-label': bm[pid] ? 'Remove the bookmark from this paragraph' : 'Bookmark this paragraph', title: 'Bookmark this paragraph', onclick: function () { if (bm[pid]) delete bm[pid]; else bm[pid] = 1; J.save(); b.setAttribute('aria-pressed', String(!!bm[pid])); } }, U.icon('bookmark', 18));
      U.add(box, [b, p]); all.push(p); U.paintMarks(p, hl[pid]); margins(box, hl[pid]); return box;
    }
    function section(title, items, key) { if (!items || !items.length) return; art.appendChild(h('h2', null, title)); items.forEach(function (x, k) { art.appendChild(para(x, key + '.' + k)); }); }
    (note.s || []).forEach(function (sec, i) { art.appendChild(h('h2', null, sec[0])); sec.slice(1).forEach(function (x, k) { art.appendChild(para(x, i + '.' + k)); }); });
    if (note.ch) { art.appendChild(h('h2', null, 'Chronology')); art.appendChild(h('dl', { class: 'chron' }, note.ch.map(function (c) { return h('div', null, h('dt', null, c[0]), U.mdEl('dd', c[1])); }))); }
    section('Historiography', note.hb, 'hb'); section('Sources for the topic', note.src, 'src');
    section('Where candidates go wrong', note.tr, 'tr');
    if (note.sum) { art.appendChild(h('h2', null, 'Revision summary')); art.appendChild(para(note.sum, 'sum')); }
    if (note.refs && note.refs.length) { var bl = h('ol', { class: 'biblio' }); art.appendChild(h('h2', null, 'Bibliography')); art.appendChild(bl); U.later(bl, ['research'], function (b) { note.refs.forEach(function (r) { var x = U.sourceOf(r); b.appendChild(h('li', null, x ? h('a', { href: '#source-' + x.id }, U.cite(x)) : String(r))); }); }); }

    var bar = h('div', { class: 'row between' }, h('div', { class: 'row' }, U.speaker('Read aloud', function () { return all.map(function (p) { return p.textContent; }); }, function (i) { all.forEach(function (p, k) { p.classList.toggle('speaking', k === i); }); if (i > 0 && all[i]) all[i].scrollIntoView({ block: 'center', behavior: 'smooth' }); }),
      h('button', { class: 'btn small', onclick: U.openSize }, 'Text and width'), h('button', { class: 'btn small', 'aria-pressed': String(!!S.prefs.focus), onclick: function (e) { S.prefs.focus = !S.prefs.focus; J.save(); U.applyPrefs(); e.currentTarget.setAttribute('aria-pressed', String(S.prefs.focus)); } }, 'Distraction-free')), marks());
    function marks() {
      var n = Object.keys(bm).length, k = Object.keys(hl).reduce(function (a, p) { return a + hl[p].length; }, 0);
      return n || k ? h('button', { class: 'linkish small', onclick: listMarks }, U.list([n ? U.n(n, 'bookmark') : '', k ? U.n(k, 'highlight') : ''].filter(Boolean))) : h('span', { class: 'small muted' }, 'Select any passage to highlight it or add a note');
    }
    function listMarks() {
      var rows = []; Object.keys(bm).forEach(function (p) { rows.push([p, 'Bookmark', (all.filter(function (x) { return x.getAttribute('data-pid') === p; })[0] || {}).textContent || '']); });
      Object.keys(hl).forEach(function (p) { hl[p].forEach(function (x) { rows.push([p, x.n ? 'Note: ' + x.n : 'Highlight', x.q]); }); });
      var m = U.modal([h('div', { class: 'row between' }, h('h2', null, 'Marked passages'), U.closeBtn(function () { m.close(); })), h('ul', { class: 'linklist' }, rows.map(function (r) { return h('li', null, h('button', { class: 'linkish', style: { textAlign: 'left' }, onclick: function () { m.close(); var e = document.getElementById('p-' + r[0]); if (e) e.scrollIntoView({ block: 'center' }); } }, h('span', { class: 'small muted' }, r[1]), h('br'), r[2].slice(0, 140) + (r[2].length > 140 ? '\u2026' : ''))); }))], { label: 'Marked passages' });
    }
    U.add(body, [bar, art]);
    var stop1 = U.onSelect(art, function (ps, kind) {
      function store(txt) { ps.forEach(function (x) { var l = hl[x.pid] || (hl[x.pid] = []); l.push({ s: x.s, e: x.e, q: x.q, c: kind === 2 ? 2 : 1, n: txt || '' }); refresh(x.pid); }); J.activity('notes', 0.5, t.u); J.save(); }
      if (kind === 'note') { var ta = h('textarea', { class: 'input', 'aria-label': 'Margin note' }), m = U.modal([h('h2', null, 'Margin note'), h('p', { class: 'muted small' }, '\u201C' + ps[0].q.slice(0, 160) + (ps[0].q.length > 160 ? '\u2026' : '') + '\u201D'), ta, h('div', { class: 'row', style: { justifyContent: 'flex-end' } }, h('button', { class: 'btn', onclick: function () { m.close(); } }, 'Cancel'), h('button', { class: 'btn primary', onclick: function () { m.close(); store(ta.value.trim()); } }, 'Save note'))]); }
      else store('');
    });
    art.addEventListener('click', function (e) {
      var k = e.target.closest('mark'); if (!k) return; var pid = k.closest('[data-pid]').getAttribute('data-pid'), x = (hl[pid] || [])[+k.getAttribute('data-i')]; if (!x) return;
      var ta = h('textarea', { class: 'input', 'aria-label': 'Margin note' }); ta.value = x.n || '';
      var m = U.modal([h('h2', null, 'Highlight'), h('p', { class: 'muted small' }, '\u201C' + x.q.slice(0, 200) + '\u201D'), ta, h('div', { class: 'row between' }, h('button', { class: 'btn bad', onclick: function () { hl[pid].splice(hl[pid].indexOf(x), 1); if (!hl[pid].length) delete hl[pid]; J.save(); m.close(); refresh(pid); } }, 'Remove highlight'), h('button', { class: 'btn primary', onclick: function () { x.n = ta.value.trim(); J.save(); m.close(); refresh(pid); } }, 'Save note'))]);
    });
    function refresh(pid) { var p = all.filter(function (x) { return x.getAttribute('data-pid') === pid; })[0]; if (!p) return; [].forEach.call(p.querySelectorAll('mark'), function (k) { while (k.firstChild) k.parentNode.insertBefore(k.firstChild, k); k.remove(); }); p.normalize(); U.paintMarks(p, hl[pid]); margins(p.parentNode, hl[pid]); bar.lastChild.replaceWith(marks()); }

    /* place in the note */
    var rd = S.read[id] || (S.read[id] = { p: 0 }), tick = null;
    if (rd.pid && rd.p > 3 && rd.p < 97) { var at = document.createElement('div'); at.className = 'notice'; U.add(at, [U.icon('bookmark', 20), h('div', null, h('span', null, 'You had read ' + rd.p + ' per cent of this note.'), h('div', { class: 'row' }, h('button', { class: 'btn small', onclick: function () { at.remove(); var e = document.getElementById('p-' + rd.pid); if (e) e.scrollIntoView({ block: 'start' }); } }, 'Continue from there')))]); body.insertBefore(at, art); }
    function where() {
      tick = null; var line = window.innerHeight * 0.6, k = -1; all.forEach(function (p, i) { if (p.getBoundingClientRect().top < line) k = i; });
      if (k < 0) return; var pc = Math.round((k + 1) / all.length * 100); if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 200) pc = 100;
      if (pc > (rd.p || 0)) { rd.p = pc; rd.at = Date.now(); J.save(); } if (k > 0) rd.pid = all[k].getAttribute('data-pid');
    }
    function onScroll() { if (!tick) tick = setTimeout(where, 400); }
    window.addEventListener('scroll', onScroll, { passive: true });
    U.cleanup = function () { window.removeEventListener('scroll', onScroll); clearTimeout(tick); stop1(); };
  }
  function margins(box, list) { [].forEach.call(box.querySelectorAll('.margin'), function (x) { x.remove(); }); (list || []).forEach(function (x) { if (x.n) box.appendChild(h('div', { class: 'margin' }, x.n)); }); }
  /* ---------- main points ---------- */
  function pointsView(body, t) {
    var S = J.S(), one = S.prefs.cardMode;
    body.appendChild(h('div', { class: 'row' }, U.seg([[false, 'Whole page'], [true, 'One at a time']], !!one, function (v) { S.prefs.cardMode = v; J.save(); U.route(); }, 'Layout'), U.speaker('Read aloud', (t.p || []))));
    if (!one) {
      body.appendChild(h('ul', { class: 'plist prose w-' + (S.prefs.width || 'medium') }, (t.p || []).map(function (p) { return U.mdEl('li', p); })));
      if (t.d) body.appendChild(h('section', { class: 'card' }, h('h2', null, 'Outline'), U.tree(t.d)));
      if ((t.m || []).length) body.appendChild(h('section', { class: 'stack' }, h('h2', null, 'Memory aids'), t.m.map(function (m) { return h('div', { class: 'mnem' }, h('b', null, m[0]), h('span', null, m[1])); })));
      if ((t.f || []).length) body.appendChild(h('section', { class: 'stack' }, h('h2', null, 'Worth knowing'), t.f.map(function (f) { return U.mdEl('p', f, { class: 'fact' }); })));
      return;
    }
    var secs = (t.p || []).map(function (p, i) { return [U.mdEl('div', p), 'Point ' + (i + 1) + ' of ' + t.p.length]; });
    if (t.d) secs.push([U.tree(t.d), 'Outline']); (t.m || []).forEach(function (m) { secs.push([h('div', { class: 'mnem' }, h('b', null, m[0]), h('span', null, m[1])), 'Memory aid']); });
    var pos = S.cardPos || (S.cardPos = {}), idx = Math.min(pos[t.id] || 0, secs.length - 1), prog = h('div'), card = h('div'), ctl = h('div', { class: 'row between' });
    U.add(body, [prog, card, ctl]);
    function go(k) { idx = Math.max(0, Math.min(secs.length - 1, k)); draw(); }
    function draw() {
      pos[t.id] = idx; J.save(); prog.innerHTML = card.innerHTML = ctl.innerHTML = '';
      prog.appendChild(U.bar(U.pct(idx + 1, secs.length), '', 'Position in the topic'));
      card.appendChild(h('div', { class: 'pointer-card', 'aria-live': 'polite' }, h('p', { class: 'small muted' }, secs[idx][1]), secs[idx][0]));
      U.add(ctl, [h('button', { class: 'btn', disabled: idx === 0, onclick: function () { go(idx - 1); } }, U.icon('arrowL', 18), 'Back'), h('span', { class: 'small muted num' }, (idx + 1) + ' of ' + secs.length), h('button', { class: 'btn primary', disabled: idx === secs.length - 1, onclick: function () { go(idx + 1); } }, 'Next', U.icon('arrowR', 18))]);
    }
    draw();
    function key(e) { if (e.target.closest && e.target.closest('input, textarea, select, button, a')) return; if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); go(idx + 1); } else if (e.key === 'ArrowLeft') go(idx - 1); }
    document.addEventListener('keydown', key); U.cleanup = function () { document.removeEventListener('keydown', key); };
  }

  /* ---------- recall: key terms hidden ---------- */
  function recallView(body, t) {
    var total = 0, shown = 0, S = J.S(), counter = h('span', { class: 'pill' }), list = h('ul', { class: 'plist prose w-' + (S.prefs.width || 'medium') });
    function count() { counter.textContent = shown + ' of ' + total + ' shown'; }
    (t.p || []).forEach(function (p) {
      var li = h('li');
      p.split(/(\*\*.+?\*\*)/g).forEach(function (part) {
        var m = part.match(/^\*\*(.+)\*\*$/); if (!m) { li.appendChild(document.createTextNode(U.plain(part))); return; }
        total++; var c = h('span', { class: 'cloze', role: 'button', tabindex: '0', 'aria-label': 'Hidden term; press to show it' }, m[1]);
        var show = function () { if (c.classList.contains('shown')) return; c.classList.add('shown'); c.removeAttribute('aria-label'); c.removeAttribute('role'); shown++; count(); };
        c.addEventListener('click', show); c.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(); } }); li.appendChild(c);
      });
      list.appendChild(li);
    });
    count();
    U.add(body, [h('div', { class: 'row between' }, h('p', { class: 'muted' }, 'State each hidden term before showing it. Attempting recall fixes the material more securely than reading it again.'), counter), list, h('div', { class: 'row' }, h('button', { class: 'btn small', onclick: function () { [].forEach.call(list.querySelectorAll('.cloze'), function (c) { c.click(); }); } }, 'Show every term'))]);
  }

  /* ---------- explaining a topic in one's own words, checked against a rubric drawn from its main points ---------- */
  var RUB = [['core', 'The central claim is stated in the first two sentences'], ['time', 'Dates or the order of events are given'], ['why', 'Causes and consequences are explained, not only listed'], ['ev', 'At least one source, site, inscription or text is named as evidence'], ['view', 'A difference among historians is mentioned where one exists']];
  function teachView(body, t, note) {
    var S = J.S(), past = S.teach[t.id] || [], ta = h('textarea', { class: 'input', style: { minHeight: '220px' }, 'aria-label': 'Your explanation' }), out = h('div', { class: 'stack' }), draft = S.teachDraft && S.teachDraft[0] === t.id ? S.teachDraft[1] : ''; ta.value = draft;
    ta.addEventListener('input', function () { S.teachDraft = [t.id, ta.value]; J.save(); });
    var prompts = (t.k || []).length ? t.k : ['Explain this topic to a student who has not met it before.'];
    U.add(body, [h('section', { class: 'card' }, h('h2', null, 'Explain it back'), h('ul', { class: 'plist' }, prompts.map(function (k) { return U.mdEl('li', k); })), h('p', { class: 'muted small' }, 'Write without looking at the note, as if to a student who has not met the topic. The check afterwards compares your text with the terms of the main points; the judgement on the argument is yours to make.'), ta,
      h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: check }, 'Check my explanation'))), out, past.length ? U.fold('Earlier explanations', past.slice().reverse().map(function (x) { return h('div', { class: 'stack' }, h('b', { class: 'small' }, U.date(x.d, { y: 1 }) + ', ' + x.c + ' of ' + x.of + ' key terms, ' + x.r + ' of ' + RUB.length + ' criteria'), h('p', { class: 'small', style: { whiteSpace: 'pre-line' } }, x.t)); }), false, U.n(past.length, 'attempt')) : null]);
    function check() {
      var txt = ta.value.trim(); if (txt.split(/\s+/).length < 30) { U.toast('Write at least thirty words before checking'); ta.focus(); return; }
      var low = fold(txt), terms = [], seen = {}; (t.p || []).forEach(function (p) { (p.match(/\*\*(.+?)\*\*/g) || []).slice(0, 2).forEach(function (m) { m = m.slice(2, -2); if (m.length > 3 && !seen[m]) { seen[m] = 1; terms.push(m); } }); });
      var has = terms.filter(function (m) { return fold(m).split(/[^a-z0-9]+/).filter(function (w) { return w.length > 3 || /^\d{3,}$/.test(w); }).some(function (w) { return low.indexOf(w) >= 0; }); }), miss = terms.filter(function (m) { return has.indexOf(m) < 0; }), ticks = {};
      if (/\b(\d{3,4}|century|CE|BCE)\b/.test(txt)) ticks.time = 1; if (/\b(because|therefore|led to|result|consequence|owing|caused?|hence|thus)\b/i.test(txt)) ticks.why = 1; if (/\b(argue|argues|argued|historian|according to|interpret|school|view)\b/i.test(txt)) ticks.view = 1;
      out.innerHTML = '';
      out.appendChild(h('section', { class: 'card' }, h('h2', null, has.length + ' of ' + terms.length + ' key terms appear'), miss.length ? h('p', null, 'Not mentioned: ' + U.list(miss.slice(0, 10)) + (miss.length > 10 ? ', among others' : '') + '. Not all of them need to appear, but each is worth being able to place.') : h('p', null, 'Every key term of the main points is present.'),
        h('fieldset', { class: 'stack plain' }, h('legend', null, h('b', null, 'Judge the explanation against these criteria')), RUB.map(function (r) { return h('label', { class: 'row' }, h('input', { type: 'checkbox', checked: ticks[r[0]] ? true : null, onchange: function (e) { ticks[r[0]] = e.target.checked ? 1 : 0; } }), h('span', null, r[1])); })),
        h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: function () { var l = S.teach[t.id] || (S.teach[t.id] = []); l.push({ d: D.today(), t: txt, c: has.length, of: terms.length, r: RUB.filter(function (r) { return ticks[r[0]]; }).length }); if (l.length > 5) l.shift(); S.teachDraft = null; J.activity('notes', Math.min(20, txt.split(/\s+/).length / 25), t.u); J.addXP(20, 'teach'); U.toast('Explanation saved'); U.route(); } }, 'Save this explanation'))));
      out.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }
  function fold(s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); }

  /* ---------- completing or revising a topic ---------- */
  function finish(t) {
    var S = J.S(), s = st(t.id), state = S.topics[t.id] || {}, due = state.next && state.next <= D.today();
    if (s >= 2) return h('section', { class: 'card' }, h('h2', null, due ? 'Record this revision' : 'Studied'), h('p', { class: 'muted' }, due ? 'How much could be recalled before looking? The answer sets the date of the next revision.' : 'The next revision is set for ' + U.date(state.next || D.today()) + '. It can also be recorded early.'),
      h('div', { class: 'row' }, [['Little was recalled', 0], ['Most was recalled', 1], ['Recalled in full', 2]].map(function (r) { return h('button', { class: 'btn', onclick: function () { J.reviseTopic(t.id, r[1]); J.activity('revise', 3, t.u); U.toast('Next revision on ' + U.date(J.S().topics[t.id].next)); U.go(due ? 'revise' : 'learn-' + t.id); } }, r[0]); }), h('button', { class: 'btn primary', onclick: topicQuiz(t) }, 'Practise this topic')));
    return h('section', { class: 'card' }, h('h2', null, 'When the topic is understood'), h('p', { class: 'muted' }, 'Marking it as studied places its cards in your deck and schedules revision after 1, 3, 7, 14, 30 and 60 days, adjusted to how well it is recalled and to the date of the examination.'),
      h('div', { class: 'row' }, h('button', { class: 'btn primary big', onclick: function () { J.markLearned(t.id); U.toast('Marked as studied. The first revision falls tomorrow.'); U.sound('good'); U.route(); } }, U.icon('check', 20), 'Mark as studied'), h('button', { class: 'btn big', onclick: topicQuiz(t) }, 'Practise this topic')));
  }

  /* ---------- notes, diagrams, lectures, sources ---------- */
  function more(t, u, note) {
    var S = J.S(), box = h('div', { class: 'stack' }), ta = h('textarea', { class: 'input', 'data-rec': 'note|' + t.id, 'aria-label': 'Your notes on this topic', style: { minHeight: '140px' } }); ta.value = S.notes[t.id] || '';
    var tm; ta.addEventListener('input', function () { S.notes[t.id] = ta.value; J.save(); clearTimeout(tm); tm = setTimeout(function () { J.activity('notes', 0.5, t.u); }, 4000); });
    box.appendChild(U.fold('Your notes', [ta, h('p', { class: 'small muted' }, 'Saved as you type.')], !!ta.value, ta.value ? U.n(ta.value.trim().split(/\s+/).length, 'word') : 'none yet'));
    if (J.bundleNames().indexOf('diagrams') >= 0 || J.diagramsFor) { var dg = h('div', { class: 'row' }), df = U.fold('Diagrams', dg); df.addEventListener('toggle', function () { if (dg.childNodes.length) return; U.later(dg, ['topics', 'diagrams'], function (b) { var l = J.diagramsFor(t.id); if (!l.length) b.appendChild(h('p', { class: 'muted small' }, 'No diagram is attached to this topic.')); l.forEach(function (d) { b.appendChild(h('a', { class: 'btn small', href: '#diag-' + d.id }, d.t)); }); }); }); box.appendChild(df); }
    if (J.ROUTES['mind-maps']) box.appendChild(h('div', { class: 'row' }, h('a', { class: 'btn small', href: '#mind-maps-explore-' + t.id }, U.icon('mind', 18), 'Mind map of this topic')));
    box.appendChild(U.fold('Further reading', [h('ul', { class: 'biblio' }, (t.r || []).concat(note && note.refs ? [] : u.books || []).map(function (r) { return U.mdEl('li', r); })), (u.ignou || []).length ? h('p', { class: 'small muted' }, 'IGNOU, MA in History: ' + u.ignou.join('; ') + ', at egyankosh.ac.in.') : null]));
    if (S.books2 && Object.keys(S.books2).length || (window.indexedDB && S.hasBooks)) { var bf = h('div', { class: 'stack' }), fo = U.fold('From your own books', bf); fo.addEventListener('toggle', function () { if (bf.childNodes.length) return; U.later(bf, ['topics', 'bank', 'practice', 'study', 'books'], function (b) { (J.booksReady || Promise.resolve()).then(function () { J.topicBooks(b, t); }); }); }); box.appendChild(fo); }
    box.appendChild(h('div', { class: 'row' }, h('button', { class: 'btn small', onclick: function () { U.go('exports-topic-' + t.id); } }, U.icon('print', 18), 'Print or save this note'), h('button', { class: 'btn small ghost', onclick: function () { U.go('corrections-note-' + t.id); } }, U.icon('flag', 18), 'Report an academic error')));
    return box;
  }

  /* ---------------- plan ---------------- */
  J.V.plan = function (root) {
    var S = J.S(), p = J.planEnsure(), t = D.today(), last = p.days[p.days.length - 1];
    root.appendChild(U.pageHead('Study plan', S.profile.examDate ? 'The plan runs to ' + U.date(last.date, { y: 1 }) + ' and is fitted to the examination on ' + U.date(S.profile.examDate, { y: 1 }) + '.' : 'The plan runs for ' + p.days.length + ' days, to ' + U.date(last.date, { y: 1 }) + '. Setting the date of the examination fits it to the time that remains.'));
    var ph = [1, 2, 3].map(function (n) { var d = p.days.filter(function (x) { return x.phase === n; }); return d.length ? [n, d] : null; }).filter(Boolean), W = { 1: 'Every topic is studied once, with a review day each week.', 2: 'Units are revised in turn and tested under time.', 3: 'Full papers on alternate days, each followed by a review of errors.' };
    root.appendChild(h('div', { class: 'grid3' }, ph.map(function (x) { var now = x[1].some(function (d) { return d.date === t; }); return h('section', { class: 'card' }, h('h2', null, J.phaseName(x[0])), h('p', { class: 'num small' }, U.date(x[1][0].date, { short: 1 }) + ' to ' + U.date(x[1][x[1].length - 1].date, { short: 1 }) + ', ' + U.n(x[1].length, 'day')), h('p', { class: 'small muted' }, W[x[0]] + (now ? ' This is the present phase.' : ''))); })));
    var date = h('input', { class: 'input', type: 'date', min: D.add(t, 7), value: S.profile.examDate || '', style: { maxWidth: '12rem' }, onchange: function () { J.planForExam(date.value); U.toast(date.value ? 'The plan now runs to the examination' : 'Examination date removed'); U.route(); } });
    root.appendChild(h('div', { class: 'row' }, h('label', { class: 'row small' }, 'Examination date', date), h('button', { class: 'btn', onclick: function () { U.confirm('Replan from today?', 'Topics not yet studied are spread over the days that remain. The end date and your progress stay as they are.', 'Replan', function () { J.planReplan(); U.route(); }); } }, 'Replan from today'), h('a', { class: 'btn', href: '#calendar' }, 'Send to a calendar'), h('a', { class: 'btn', href: '#exports-plan' }, 'Print the schedule')));
    var weeks = []; p.days.forEach(function (d) { var w = Math.floor(d.d / 7); (weeks[w] = weeks[w] || []).push(d); });
    weeks.forEach(function (ds, w) {
      var now = ds.some(function (d) { return d.date === t; }), past = ds[ds.length - 1].date < t;
      root.appendChild(h('details', { class: 'fold', open: now ? true : null, id: now ? 'plan-now' : null }, h('summary', null, h('span', null, 'Week ' + (w + 1) + (now ? ', this week' : '')), h('span', { class: 'muted small' }, J.phaseName(ds[0].phase) + ', from ' + U.date(ds[0].date, { short: 1 }) + (past ? ', past' : ''))),
        h('div', { class: 'in' }, ds.map(function (d) { return h('div', { class: 'plan-day' + (d.date === t ? ' today' : '') }, h('div', null, h('div', { class: 'dn' }, U.date(d.date, { short: 1 })), h('div', { class: 'small muted' }, U.date(d.date, { wd: 1 }).split(' ')[0].slice(0, 3))),
          h('ul', null, d.tasks.map(function (x, i) { var done = J.taskDone(d, x, i); return h('li', { class: done ? 'muted' : '' }, h('button', { class: 'linkish', style: { textAlign: 'left' }, onclick: J.taskAction(x) }, J.taskLabel(x)), done ? h('span', { class: 'small' }, ' (done)') : null); })), J.calButton ? J.calButton(d) : h('span')); }))));
    });
    var el = document.getElementById('plan-now'); if (el) setTimeout(function () { if (window.scrollY < 40) el.scrollIntoView({ block: 'nearest' }); }, 60);
  };
})(window.JRF);
