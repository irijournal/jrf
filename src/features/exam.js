/* Timed papers: the examination screen, mock papers with their analysis, and the diagnostic assessment. */
(function (J) {
  'use strict';
  var U = J.UI, h = U.h, G = J.G, LN = J.learner, D = J.date, QZ = J.QZ;
  var H10 = ['H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'H7', 'H8', 'H9', 'H10'];
  var KINDS = { full: { t: 'Full mock examination', n: 150, min: 180 }, history: { t: 'Paper 2 mock, History', n: 100, min: 120 }, general: { t: 'Paper 1 mock, General', n: 50, min: 60 } };
  J.mockTitle = function (m) { return m.t || (KINDS[m.kind || 'full'] || { t: 'Previous paper' }).t; };
  /* marks obtained and available; earlier records hold only the number of correct answers */
  J.mockMarks = function (m) { return [m.marks == null ? m.score * 2 : m.marks, m.max || m.total * 2]; };
  function pctOf(m) { var x = J.mockMarks(m); return Math.max(0, U.pct(x[0], x[1])); }

  /* ---------- assembling a paper ----------
     Paper 1: five questions per unit with one passage and one data set. Paper 2: ten per unit, four of them editorial. */
  J.buildMock = function (seed, kind) {
    var r = J.rng(J.hash('mock|' + seed)), ids = [];
    ['P1', 'P2', 'P4', 'P5', 'P6', 'P8', 'P9', 'P10'].forEach(function (u) { ids = ids.concat(G.sample(G.pool({ units: [u] }), 5, seed + u)); });
    var pi = Math.floor(r() * J.passages.length), k; for (k = 0; k < 5; k++) ids.splice(10 + k, 0, 'cp|' + pi + '|' + k);
    var set = Math.floor(r() * 800); for (k = 0; k < 5; k++) ids.splice(30 + k, 0, 'di|' + set + '|' + k);
    ids = ids.slice(0, 50); if (kind === 'general') return ids;
    H10.forEach(function (u) {
      var hand = G.pool({ units: [u], src: 'hand' }), gen = G.pool({ units: [u] }).filter(function (x) { return G.provenance(x) === 'generated'; });
      ids = ids.concat(G.sample(hand, 4, seed + u + 'h'), G.sample(gen, 6, seed + u + 'g'));
    });
    return kind === 'history' ? ids.slice(50) : ids;
  };
  function begin(kind) { var k = KINDS[kind]; J.startQuiz({ ids: J.buildMock(Date.now(), kind), title: k.t, mode: 'test', limit: k.min * 60, mock: kind }); }
  J.resumeExam = function () { var e = J.S().exam; if (!e) return false; J.session = Object.assign({ mode: 'test', conf: [], struck: {}, recorded: {}, origin: e.paper ? '#paper-' + e.paper : '#mock' }, e, { used: e.limit - e.left }); return true; };

  /* ---------- the examination screen ---------- */
  J.examView = function (root, s) {
    var S = J.S(), t0 = Date.now(), q0 = Date.now(), tick = null, lastSave = 0, secs = [], cur = null;
    s.ids.forEach(function (id, i) { var p = J.unit((G.get(id) || { u: 'H1' }).u).paper; if (!cur || cur.p !== p) secs.push(cur = { p: p, a: i, b: i, t: p === 1 ? 'Paper 1' : 'Paper 2' }); cur.b = i; });
    if (secs.length > 2) secs = [{ a: 0, b: s.ids.length - 1, t: 'All questions' }];
    U.crumbs([s.paper ? ['Previous papers', 'papers'] : ['Mock examinations', 'mock'], [s.title]]);
    root.appendChild(h('div', { class: 'exam-head' }, U.brand(), h('div', null, h('h1', { class: 'qtitle' }, s.title), h('p', { class: 'small muted' }, J.BRAND.descriptor + (s.paper ? '. A past question paper, reproduced for practice; this sitting is not an official examination.' : '. A practice paper; not an official examination.')))));
    var clock = h('b', { class: 'num examclock', role: 'timer' }), main = h('div', { class: 'stack' }), side = h('aside', { class: 'exam-side stack', 'aria-label': 'Question palette' });
    root.appendChild(h('div', { class: 'exam-grid' }, main, side));
    function left() { return Math.max(0, s.limit - (s.used || 0) - Math.round((Date.now() - t0) / 1000)); }
    function keep() { if (s.done) return; S.exam = { ids: s.ids, title: s.title, ans: s.ans, marked: s.marked, sec: s.sec, chg: s.chg, seen: s.seen, i: s.i, limit: s.limit, left: left(), mock: s.mock, paper: s.paper, ev: s.ev, mk: s.mk, neg: s.neg, diag: s.diag, topic: s.topic, retest: s.retest, start: s.start }; lastSave = Date.now(); J.save(); }
    function bank() { if (document.hidden && !q0) return; s.sec[s.i] = (s.sec[s.i] || 0) + (Date.now() - q0) / 1000; q0 = Date.now(); }
    function vis() { if (document.hidden) { bank(); keep(); q0 = 0; } else q0 = Date.now(); }
    function beat() { var l = left(); clock.textContent = U.clock(l); clock.classList.toggle('low', l < 300); if (l === 300) U.toast('Five minutes remain'); if (Date.now() - lastSave > 10000) keep(); if (l <= 0) submit('time'); }
    function onKey(e) {
      if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('.scrim') || (e.target.closest && e.target.closest('input, textarea, select'))) return;
      var q = G.get(s.ids[s.i]); if (/^[1-4]$/.test(e.key) && +e.key <= q.o.length) { e.preventDefault(); pick(+e.key - 1); } else if (e.key === 'ArrowRight') { e.preventDefault(); to(s.i + 1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); to(s.i - 1); } else if (e.key.toLowerCase() === 'm') { s.marked[s.i] = !s.marked[s.i]; keep(); draw(); }
    }
    document.addEventListener('keydown', onKey); document.addEventListener('visibilitychange', vis); window.addEventListener('pagehide', leave); tick = setInterval(beat, 1000);
    function leave() { if (!s.done) { bank(); s.used = s.limit - left(); t0 = Date.now(); keep(); J.save(true); } }
    U.cleanup = function () { stop(); leave(); };
    function stop() { clearInterval(tick); document.removeEventListener('keydown', onKey); document.removeEventListener('visibilitychange', vis); window.removeEventListener('pagehide', leave); }
    function to(i) { if (i < 0 || i >= s.ids.length) { if (i >= s.ids.length) ask(); return; } bank(); s.i = i; keep(); draw(); main.scrollIntoView({ block: 'start' }); }
    function pick(k) { if (s.ans[s.i] === k) return; if (s.ans[s.i] != null) s.chg[s.i] = (s.chg[s.i] || 0) + 1; s.ans[s.i] = k; keep(); draw(k); }
    function state(i) { return (s.ans[i] != null ? 'ans' : s.seen[i] ? 'seen' : '') + (s.marked[i] ? ' mark' : '') + (i === s.i ? ' cur' : ''); }
    function count(a, b) { var c = { ans: 0, un: 0, mk: 0, nv: 0 }; for (var i = a; i <= b; i++) { if (s.ans[i] != null) c.ans++; else if (s.seen[i]) c.un++; else c.nv++; if (s.marked[i]) c.mk++; } return c; }
    function ask() {
      bank(); keep(); var rows = secs.map(function (x) { var c = count(x.a, x.b); return [x.t, x.b - x.a + 1, c.ans, c.un + c.nv, c.mk]; }), open = rows.reduce(function (n, r) { return n + r[3]; }, 0), first = -1;
      for (var i = 0; i < s.ids.length && first < 0; i++) if (s.ans[i] == null) first = i;
      var m = U.modal([h('h2', null, 'Submit the paper?'), U.table(['Section', 'Questions', 'Answered', 'Unanswered', 'Marked'], rows), h('p', null, open ? U.n(open, 'question') + ' ' + (open === 1 ? 'has' : 'have') + ' no answer and ' + U.mins(left() / 60) + ' remain. ' + (s.neg ? 'Each wrong answer costs ' + U.n(s.neg, 'mark') + ', so leave a question only when no option can be ruled out.' : s.ev ? 'Only ' + s.ev + ' answers are counted in this paper.' : 'The examination has no negative marking, so an attempt never costs a mark.') : 'Every question has an answer, and ' + U.mins(left() / 60) + ' remain.'),
        h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: function () { m.close(); submit(); } }, 'Submit the paper'), h('button', { class: 'btn', 'data-first': '1', onclick: function () { m.close(); if (first >= 0) to(first); } }, first >= 0 ? 'Go to the first unanswered question' : 'Return to the paper'))], { cls: 'wide', label: 'Submit the paper' });
    }
    function submit(why) {
      if (s.done) return; bank(); s.used = s.limit - left(); s.done = true; s.end = Date.now(); stop(); U.cleanup = null;
      s.ids.forEach(function (id, i) { var q = G.get(id); if (!q || q.a == null || s.ans[i] == null) return; J.recordAnswer(id, s.ans[i] === q.a, q.u, q.k, { pick: s.ans[i], sec: s.sec[i], chg: s.chg[i] || 0, mode: s.mock ? 'm' : s.diag ? 'd' : 't', topic: q.topic || G.topicOf(id), lvl: LN.stageOf(id, q.k, q) }); });
      S.exam = null;
      if (s.mock) {
        var r = QZ.summary(s), rec = { day: D.today(), kind: s.mock, score: r.correct, total: r.total, tried: r.tried, marks: r.marks, max: r.max, p1: r.paper[1].slice(0, 2), p2: r.paper[2].slice(0, 2), units: {}, min: Math.round(s.used / 60), sec: r.times.length ? Math.round(r.sec / r.times.length) : 0, d: { ids: s.ids, ans: s.ans, sec: s.sec.map(function (x) { return Math.round(x || 0); }), chg: s.chg, marked: s.marked } };
        if (s.paper) { rec.paper = s.paper; rec.t = s.title; rec.ev = s.ev || 0; rec.mk = s.mk; rec.neg = s.neg; }
        for (var u in r.units) rec.units[u] = r.units[u].slice(0, 2);
        S.mocks.push(rec); S.mocks.slice(0, -6).forEach(function (m) { delete m.d; }); s.k = S.mocks.length - 1; J.addXP(100); J.checkBadges();
      }
      J.save(true); if (why === 'time') U.toast('Time is up. The paper has been submitted.', 6000); root.innerHTML = ''; if (s.mock) U.go('mock-' + s.k); else { QZ.results(root, s); window.scrollTo(0, 0); }
    }
    function draw(focusOpt) {
      var q = G.get(s.ids[s.i]); s.seen[s.i] = 1; main.innerHTML = ''; side.innerHTML = '';
      var sec = secs.filter(function (x) { return s.i >= x.a && s.i <= x.b; })[0];
      var tabs = secs.length > 1 ? U.seg(secs.map(function (x) { var c = count(x.a, x.b); return [x.t, x.t + ' (' + c.ans + '/' + (x.b - x.a + 1) + ')']; }), sec.t, function (t) { to(secs.filter(function (x) { return x.t === t; })[0].a); }, 'Sections') : null;
      U.add(main, [h('div', { class: 'row between examtop' }, tabs, h('span', { class: 'num' }, 'Question ' + (s.i + 1) + ' of ' + s.ids.length), h('span', { class: 'row', style: { gap: '6px' } }, U.icon('clock', 18), clock)),
        J.renderQ(q, { picked: s.ans[s.i], struck: s.struck[s.i], bare: true, onPick: pick, onStrike: function (k) { var x = s.struck[s.i] = s.struck[s.i] || {}; if (x[k]) delete x[k]; else x[k] = 1; draw(); } }),
        h('div', { class: 'row between' }, h('div', { class: 'row' }, h('button', { class: 'btn', disabled: s.i === 0, onclick: function () { to(s.i - 1); } }, 'Previous'), h('button', { class: 'btn' + (s.marked[s.i] ? ' on' : ''), 'aria-pressed': String(!!s.marked[s.i]), onclick: function () { s.marked[s.i] = !s.marked[s.i]; keep(); draw(); } }, U.icon('flag', 16), s.marked[s.i] ? 'Marked for review' : 'Mark for review'), s.ans[s.i] != null ? h('button', { class: 'btn ghost', onclick: function () { s.ans[s.i] = null; keep(); draw(); } }, 'Clear the answer') : null),
          h('button', { class: 'btn primary', onclick: function () { to(s.i + 1); } }, s.i < s.ids.length - 1 ? 'Save and next' : 'Review and submit'))]);
      var c = count(0, s.ids.length - 1), pal = secs.map(function (x) { var p = h('div', { class: 'palette' }); for (var i = x.a; i <= x.b; i++) (function (i) { p.appendChild(h('button', { class: state(i), 'aria-label': 'Question ' + (i + 1) + ', ' + (s.ans[i] != null ? 'answered' : s.seen[i] ? 'not answered' : 'not visited') + (s.marked[i] ? ', marked for review' : ''), 'aria-current': i === s.i ? 'true' : null, onclick: function () { to(i); } }, String(i + 1))); })(i); return secs.length > 1 ? h('div', { class: 'stack' }, h('h3', null, x.t), p) : p; });
      var pan = h('details', { class: 'fold', open: window.innerWidth >= 1000 || s.palOpen ? true : null }, h('summary', null, 'Question palette', h('span', { class: 'muted small num' }, c.ans + ' of ' + s.ids.length + ' answered')), h('div', { class: 'in' }, h('ul', { class: 'palkey small' }, [['ans', 'Answered', c.ans], ['seen', 'Not answered', c.un], ['', 'Not visited', c.nv], ['mark', 'Marked for review', c.mk]].map(function (k) { return h('li', null, h('span', { class: 'palette' }, h('button', { class: k[0], tabindex: '-1', 'aria-hidden': 'true' }, String(k[2]))), k[1]); })), pal));
      pan.addEventListener('toggle', function () { s.palOpen = pan.open; });
      U.add(side, [pan, h('button', { class: 'btn block', onclick: ask }, 'Submit the paper'), h('p', { class: 'tiny muted' }, 'The paper is saved as you work. If the page closes, the clock stops and the paper can be continued from the dashboard.')]);
      beat(); if (focusOpt != null) { var b = main.querySelectorAll('.opt')[focusOpt]; if (b) b.focus({ preventScroll: true }); }
    }
    draw(); keep();
  };

  /* ---------- mock papers ---------- */
  J.V.mock = function (root, param) {
    var S = J.S();
    if (param !== '' && S.mocks[+param]) {
      var m = S.mocks[+param]; U.crumbs([['Mock examinations', 'mock'], [U.date(m.day)]]);
      if (!m.d) { root.appendChild(U.pageHead(J.mockTitle(m), U.date(m.day, { y: 1 }))); root.appendChild(U.table(['Measure', 'Result'], [['Marks', J.mockMarks(m).join(' of ')], ['Paper 1', m.p1 ? m.p1[1] + ' of ' + m.p1[0] : 'Not included'], ['Paper 2', m.p2 ? m.p2[1] + ' of ' + m.p2[0] : 'Not included'], ['Time', U.mins(m.min)]])); root.appendChild(h('p', { class: 'muted' }, 'The answers to this paper are no longer stored. The six most recent papers are kept in full.')); return; }
      var s = { ids: m.d.ids, ans: m.d.ans, sec: m.d.sec, chg: m.d.chg || [], marked: m.d.marked || {}, conf: [], title: J.mockTitle(m), mock: m.kind || 'full', paper: m.paper, ev: m.ev, mk: m.mk, neg: m.neg, mode: 'test', k: +param, done: true, used: m.min * 60 };
      J.mockAnalysis(root, s, QZ.summary(s)); return;
    }
    root.appendChild(U.pageHead('Mock examinations', 'Papers in the format of the examination: 50 questions on teaching and research aptitude and 100 on History, in one sitting of three hours, two marks for each correct answer and no negative marking.'));
    if (S.exam && S.exam.ids) root.appendChild(h('section', { class: 'card hero' }, h('h2', null, 'A paper is in progress'), h('p', null, S.exam.title + ': ' + S.exam.ans.filter(function (x) { return x != null; }).length + ' of ' + S.exam.ids.length + ' answered, ' + U.mins(S.exam.left / 60) + ' left.'), h('div', { class: 'row' }, h('button', { class: 'btn herb big', onclick: function () { J.resumeExam(); U.go('quiz'); } }, 'Continue the paper'), h('button', { class: 'btn', onclick: function () { U.confirm('Discard this paper?', 'Its answers are deleted and nothing is recorded.', 'Discard', function () { S.exam = null; J.session = null; J.save(true); U.route(); }, true); } }, 'Discard it'))));
    root.appendChild(h('div', { class: 'grid3 wide3' }, ['full', 'history', 'general'].map(function (k) { var x = KINDS[k]; return h('section', { class: 'card' }, h('h2', null, x.t), h('p', { class: 'muted' }, x.n + ' questions, ' + U.mins(x.min) + ', ' + x.n * 2 + ' marks.'), h('p', { class: 'small' }, k === 'full' ? 'The complete sitting. Best taken without interruption, at the hour of your examination.' : k === 'history' ? 'Ten questions from each unit of the History syllabus, four of them editorial.' : 'Five questions from each Paper 1 unit, with one passage and one data set.'), h('button', { class: 'btn ' + (k === 'full' ? 'primary' : ''), onclick: function () { begin(k); } }, 'Begin')); })));
    root.appendChild(h('p', null, 'To sit a paper that was actually set in an earlier year, open ', h('a', { href: '#papers' }, 'Previous papers'), '.'));
    root.appendChild(U.fold('How a paper is assembled', h('div', { class: 'stack' }, h('p', null, 'Questions are drawn at random from the repository within fixed quotas for each unit, so no two papers are alike and difficulty varies a little from one to the next. The paper is not an official one, and a score here is a record of practice and not a prediction of a result.'), h('p', null, 'During the paper you can move freely between questions, mark them for review and change answers. The clock stops if the page is closed and resumes when you return.'))));
    var L = S.mocks.map(function (m, k) { return [m, k]; });
    if (!L.length) { root.appendChild(U.empty('No mock has been taken yet', 'After a paper is submitted, its marks, timing and errors are analysed here and compared with the papers before it.')); return; }
    if (L.length > 1) root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Marks as a percentage, paper by paper'), U.chart.line({ label: 'Percentage of marks in each mock', name: 'of marks', max: 100, fmt: function (v) { return v + '%'; }, points: L.slice(-14).map(function (x) { return { l: U.date(x[0].day, { short: 1 }), d: U.date(x[0].day, { y: 1 }) + ', ' + J.mockTitle(x[0]), v: pctOf(x[0]) }; }), x: 'Paper' })));
    root.appendChild(h('section', { class: 'stack' }, h('h2', null, 'Papers taken'), U.table(['Date', 'Paper', 'Marks', 'Paper 1', 'Paper 2', 'Time', ''], L.slice().reverse().map(function (x) { var m = x[0]; return [U.date(m.day, { y: 1 }), J.mockTitle(m), J.mockMarks(m).join('/'), m.p1 && m.p1[0] ? m.p1[1] + '/' + m.p1[0] : 'None', m.p2 && m.p2[0] ? m.p2[1] + '/' + m.p2[0] : 'None', U.mins(m.min), h('a', { href: '#mock-' + x[1] }, 'Analysis')]; }))));
  };

  J.mockAnalysis = function (root, s, r) {
    var S = J.S(), me = S.mocks[s.k] || {}, prev = null, i; for (i = s.k - 1; i >= 0 && !prev; i--) if ((S.mocks[i].kind || 'full') === s.mock && (S.mocks[i].paper || '') === (s.paper || '')) prev = S.mocks[i];
    U.crumbs(s.paper ? [['Previous papers', 'papers'], [s.title, 'paper-' + s.paper], [me.day ? U.date(me.day) : 'Analysis']] : [['Mock examinations', 'mock'], [me.day ? U.date(me.day) : 'Analysis']]);
    root.appendChild(h('div', { class: 'exam-head' }, U.brand(), h('div', null, h('h1', { class: 'qtitle' }, s.title + ': analysis'), h('p', { class: 'small muted' }, (me.day ? U.date(me.day, { y: 1, wd: 1 }) : '') + '. Content edition ' + J.BRAND.edition + '.'))));
    root.appendChild(h('section', { class: 'card hero' }, h('p', { class: 'what' }, r.marks + ' of ' + r.max + ' marks'), h('p', null, r.correct + ' of ' + r.total + ' questions were correct (' + r.acc + ' per cent), and ' + (r.left ? U.n(r.left, 'question') + ' went unanswered.' : 'none went unanswered.') + (r.tried && r.tried < r.total ? ' Accuracy on the questions attempted was ' + r.accTried + ' per cent.' : '')), U.meta4([['Time used', U.mins(me.min || s.used / 60)], ['Per question', me.sec ? me.sec + ' seconds' : 'Not recorded'], ['Paper 1', r.paper[1][0] ? r.paper[1][1] + ' of ' + r.paper[1][0] : 'Not included'], ['Paper 2', r.paper[2][0] ? r.paper[2][1] + ' of ' + r.paper[2][0] : 'Not included']])));
    if (prev) root.appendChild(h('section', { class: 'stack' }, h('h2', null, 'Compared with the paper before'), h('p', null, compare(me, prev))));
    QZ.nextSteps(root, s, r);
    var us = Object.keys(r.units);
    root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Accuracy by unit'), U.chart.bars({ label: 'Accuracy by unit', max: 100, fmt: function (v) { return v + '%'; }, rows: J.units.filter(function (u) { return us.indexOf(u.id) >= 0; }).map(function (u) { var c = r.units[u.id]; return { l: J.unitLabel(u, 1), s: c[1] + ' of ' + c[0], v: U.pct(c[1], c[0]), go: 'unit-' + u.id }; }) })));
    var slow = r.times.slice().sort(function (a, b) { return b[0] - a[0]; }).slice(0, 5), ok = r.times.filter(function (x) { return x[2]; }), no = r.times.filter(function (x) { return !x[2]; }), avg = function (l) { return l.length ? Math.round(l.reduce(function (n, x) { return n + x[0]; }, 0) / l.length) + ' seconds' : 'None'; }, allowed = s.paper && s.ids.length ? Math.round((J.papers.meta(s.paper).min * 60) / (s.ev || J.papers.meta(s.paper).no.length)) : 72;
    if (r.times.length) root.appendChild(h('section', { class: 'stack' }, h('h2', null, 'Use of time'), h('p', null, pace(r, s, allowed)), U.table(['Measure', 'Result'], [['Average on questions answered correctly', avg(ok)], ['Average on questions answered incorrectly or left', avg(no)], ['Questions that took more than two minutes', r.times.filter(function (x) { return x[0] > 120; }).length], ['Answers changed before submission', r.chg[0] ? r.chg[0] + ', of which ' + r.chg[1] + ' ended correct' : 'None']]), slow.length ? U.fold('The five slowest questions', h('ul', { class: 'linklist' }, slow.map(function (x) { var q = G.get(s.ids[x[1]]); return h('li', null, h('span', null, (x[1] + 1) + '. ' + QZ.head(q, 100)), h('span', { class: 'num small' }, Math.round(x[0]) + ' s, ' + (x[2] ? 'correct' : 'not correct'))); }))) : null));
    QZ.breakdown(root, s, { units: {}, kinds: r.kinds, stages: r.stages });
    QZ.reviewList(root, s, r, r.wrong.length ? 'wrong' : 'all');
    root.appendChild(h('div', { class: 'row' }, r.wrong.length ? h('button', { class: 'btn primary', onclick: function () { J.startQuiz({ ids: r.wrong.concat(r.blank).slice(0, 60).map(function (i) { return s.ids[i]; }), title: 'Questions missed in the mock' }); } }, 'Work through the missed questions') : null, h('a', { class: 'btn', href: '#exports-mock-' + s.k }, 'Printable report'), h('a', { class: 'btn ghost', href: '#mock' }, 'All papers')));
  };
  function pace(r, s, allowed) {
    var a = Math.max(1, Math.round(r.sec / r.times.length)), t = 'You spent ' + U.n(a, 'second') + ' on each question on average, against the ' + allowed + ' seconds the examination allows. ';
    if (a > allowed) return t + 'At this pace a full paper would not be finished. Leave a question after ninety seconds, mark it, and return to it with the time saved elsewhere.';
    if (r.acc < 60 && a < 45) return t + 'The pace left time unused while accuracy stayed low, so slower reading of the stem and options would be worth more than speed.';
    return t + 'The pace is within the limit, and the time in hand is best given to questions marked for review.';
  }
  function compare(a, b) {
    var d = (a.score / a.total - b.score / b.total) * 100, pts = Math.round(Math.abs(d)), up = [], dn = [], p = a.score / a.total, noise = Math.round(100 * 1.4 * Math.sqrt(Math.max(.02, p * (1 - p)) / a.total));
    for (var u in a.units) if (b.units && b.units[u] && b.units[u][0]) { var x = a.units[u][1] - Math.round(b.units[u][1] / b.units[u][0] * a.units[u][0]); if (x >= 2) up.push([x, u]); if (x <= -2) dn.push([-x, u]); }
    up.sort(function (x, y) { return y[0] - x[0]; }); dn.sort(function (x, y) { return y[0] - x[0]; }); var nm = function (l) { return U.list(l.slice(0, 3).map(function (x) { return J.unitLabel(x[1], 1) + ' (' + U.n(x[0], 'question') + ')'; })); };
    var t = pts < 1 ? 'The result matches the previous paper. ' : 'The result is ' + pts + ' percentage ' + (pts === 1 ? 'point ' : 'points ') + (d > 0 ? 'higher' : 'lower') + ' than on ' + U.date(b.day) + '. ';
    if (up.length) t += 'The largest gains came in ' + nm(up) + '. '; if (dn.length) t += (up.length ? 'Ground was lost in ' : 'The losses fell in ') + nm(dn) + '. ';
    if (a.tried != null && b.tried != null && Math.abs((a.total - a.tried) - (b.total - b.tried)) >= 3) t += (a.total - a.tried > b.total - b.tried ? 'More' : 'Fewer') + ' questions were left unanswered this time, which accounts for part of the difference. ';
    return t + 'Each paper draws different questions, so a change of up to about ' + noise + ' points can arise from the selection alone' + (pts > noise ? ', and this one is larger than that.' : ', and this one falls within that range.');
  }

  /* ---------- diagnostic assessment ---------- */
  var AREAS = [
    { id: 'chron', t: 'Chronology', f: { units: H10.slice(0, 9), kinds: ['ch'] } },
    { id: 'anc', t: 'Ancient and early medieval India', f: { units: ['H1', 'H2', 'H3'] } }, { id: 'med', t: 'Medieval India', f: { units: ['H4', 'H5', 'H6'] } },
    { id: 'mod', t: 'Modern India', f: { units: ['H7', 'H8', 'H9'] } }, { id: 'wor', t: 'World history', f: { units: ['W1'] } },
    { id: 'his', t: 'Historiography and method', f: { units: ['H10'] } }, { id: 'gen', t: 'Paper 1', f: { units: ['P1', 'P2', 'P4', 'P5', 'P6', 'P8', 'P9', 'P10'] } }
  ];
  function buildDiag(per) {
    var ids = [], map = {}, S = J.S(), seed = 'diag' + Date.now();
    AREAS.forEach(function (a) { var p = QZ.pool(Object.assign({ prov: a.id === 'chron' ? '' : 'editorial' }, a.f)), fresh = p.filter(function (x) { return !S.q[x]; }); if (a.id !== 'chron') fresh = fresh.filter(function (x) { return QZ.kindOf(x) !== 'ch'; }); var l = QZ.order(G.sample(fresh.length >= per ? fresh : p, per, seed + a.id), 'rising'); l.forEach(function (x) { map[x] = a.id; ids.push(x); }); });
    return { ids: ids, map: map };
  }
  J.V.diagnostic = function (root) {
    var S = J.S(), dg = S.diag;
    root.appendChild(U.pageHead('Diagnostic assessment', 'A short paper across chronology, the four periods of history, historiography and Paper 1. Its result decides how the hours of your plan are divided, and it can be retaken at any time.'));
    function go(per) { return function () { var b = buildDiag(per); J.startQuiz({ ids: b.ids, title: 'Diagnostic assessment', mode: 'test', limit: b.ids.length * 72, diag: b.map }); }; }
    root.appendChild(h('div', { class: 'grid2' }, h('section', { class: 'card' }, h('h2', null, 'Standard form'), h('p', { class: 'muted' }, 'Four questions in each area, about half an hour. The estimate for each area is still rough, and later practice refines it.'), h('button', { class: 'btn primary', onclick: go(4) }, 'Begin the standard form')), h('section', { class: 'card' }, h('h2', null, 'Short form'), h('p', { class: 'muted' }, 'Two questions in each area, about a quarter of an hour. It gives an order of priority and little more.'), h('button', { class: 'btn', onclick: go(2) }, 'Begin the short form'))));
    if (dg && dg.areas) { root.appendChild(h('section', { class: 'stack' }, h('h2', null, 'Last result, ' + U.date(dg.at, { y: 1 })), diagTable(dg))); }
    else root.appendChild(h('p', { class: 'muted' }, 'If you would rather not be tested yet, the plan begins with equal weight on every unit. ', h('a', { href: '#plan' }, 'Open the study plan'), '.'));
  };
  function diagTable(dg) { return U.table(['Area', 'Correct', 'Weight in the plan'], AREAS.filter(function (a) { return dg.areas[a.id]; }).map(function (a) { var x = dg.areas[a.id], w = (dg.w || {})[a.id]; return [a.t, x[0] + ' of ' + x[1], w > 1 ? 'More time' : w < 1 ? 'Less time' : 'Standard']; })); }
  J.diagResult = function (root, s, r) {
    var S = J.S(), ar = {}, w = {}; s.ids.forEach(function (id, i) { var a = s.diag[id], q = G.get(id); if (!a || !q) return; var x = ar[a] || (ar[a] = [0, 0]); x[1]++; if (s.ans[i] === q.a) x[0]++; });
    for (var k in ar) { var p = ar[k][0] / ar[k][1]; w[k] = p < 0.4 ? 1.35 : p < 0.7 ? 1 : 0.8; }
    if (!s.kept) { S.diag = { at: D.today(), areas: ar, w: w, n: r.total }; s.kept = 1; J.save(true); }
    var names = AREAS.filter(function (a) { return ar[a.id]; }), low = names.filter(function (a) { return w[a.id] > 1; }), high = names.filter(function (a) { return w[a.id] < 1; }), nm = function (l) { return U.list(l.map(function (a) { return a.t; })); };
    root.appendChild(U.pageHead('Diagnostic result', r.correct + ' of ' + r.total + ' answered correctly.'));
    root.appendChild(h('section', { class: 'card hero' }, h('p', { class: 'what' }, low.length ? 'Begin with ' + nm(low.slice(0, 2)) : high.length === names.length ? 'An even and strong foundation' : 'No area falls far behind the others'), h('p', null, (low.length ? nm(low) + (low.length === 1 ? ' receives' : ' receive') + ' more hours in the plan. ' : 'The hours of the plan stay evenly divided. ') + (high.length && high.length < names.length ? nm(high) + (high.length === 1 ? ' needs' : ' need') + ' fewer. ' : '') + 'With ' + Math.round(r.total / names.length) + ' questions in each area this is a first estimate, which your practice will correct.'), h('div', { class: 'row' }, h('button', { class: 'btn herb big', onclick: function () { J.planReplan(); U.toast('The plan now follows this result'); U.go('plan'); } }, 'Build my plan from this result'), h('a', { class: 'btn', href: '#today' }, 'Leave the plan as it is'))));
    root.appendChild(diagTable(S.diag)); QZ.reviewList(root, s, r, 'wrong');
  };
})(window.JRF);
