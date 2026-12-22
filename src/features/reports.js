/* Reports for a period and printable booklets. Printing uses the browser, which can also save the page as a PDF:
   each document carries the platform's heading, the content edition, its sources and page numbers. */
(function (J) {
  'use strict';
  var U = J.UI, h = U.h, D = J.date, LN = J.learner;
  function sheet(title, sub) { return [h('div', { class: 'print-head' }, U.brand(), h('div', null, h('b', null, title), h('div', { class: 'small' }, sub || J.BRAND.descriptor))), null]; }
  function foot(src) { return h('div', { class: 'print-foot' }, J.BRAND.name + ', ' + J.BRAND.descriptor + '. Content edition ' + J.BRAND.edition + '. Prepared on ' + U.date(D.today(), { y: 1 }) + '. ' + (src || '') + ' ' + J.BRAND.affiliation); }
  function printBtn(t) { return h('button', { class: 'btn primary', onclick: function () { U.print(t); } }, 'Print or save as PDF'); }
  function unitRows(m) { return J.units.filter(function (u) { return m[u.id]; }).map(function (u) { var x = m[u.id]; return [J.unitLabel(u, 1), x[0], x[1], U.pct(x[1], x[0]) + '%']; }); }

  /* everything recorded between two days, both included */
  function period(from, to) {
    var S = J.S(), t = { q: 0, c: 0, min: 0, cards: 0, rev: 0, days: 0, n: D.diff(from, to) + 1, u: {}, k: {}, learned: [], from: from, to: to }, d;
    for (d in S.log) { if (d < from || d > to) continue; var l = S.log[d], u; t.q += l.q || 0; t.c += l.c || 0; t.min += J.minutesOn(d); t.cards += l.cards || 0; t.rev += l.revised || 0; t.learned = t.learned.concat(l.learned || []); if (l.q || l.min || l.cards || l.revised || (l.learned || []).length || l.act) t.days++; for (u in l.u || {}) { var x = t.u[u] || (t.u[u] = [0, 0]); x[0] += l.u[u][0]; x[1] += l.u[u][1]; } for (u in l.types || {}) { var y = t.k[u] || (t.k[u] = [0, 0]); y[0] += l.types[u][0]; y[1] += l.types[u][1]; } }
    t.acc = t.q ? U.pct(t.c, t.q) : null; return t;
  }
  function planned(from, to) { var p = J.planEnsure(), a = 0, b = 0; p.days.forEach(function (d) { if (d.date >= from && d.date <= to) d.tasks.forEach(function (x, i) { a++; if (J.taskDone(d, x, i)) b++; }); }); return [b, a]; }

  J.V.reports = function (root, param) {
    var S = J.S(), K = [['day', 'Day'], ['week', 'Week'], ['month', 'Month'], ['all', 'Whole record']], tab = K.some(function (k) { return k[0] === param; }) ? param : S.repTab && K.some(function (k) { return k[0] === S.repTab; }) ? S.repTab : 'week', to = S.repTo && S.repTo <= D.today() ? S.repTo : D.today(), first = Object.keys(S.log).sort()[0] || D.today();
    var from = tab === 'day' ? to : tab === 'week' ? D.add(to, -6) : tab === 'month' ? D.add(to, -29) : first; if (tab === 'all') to = D.today();
    var t = period(from, to), len = t.n, pv = tab === 'all' ? null : period(D.add(from, -len), D.add(from, -1)), span = tab === 'day' ? U.date(to, { wd: 1, y: 1 }) : U.date(from) + ' to ' + U.date(to, { y: 1 });
    U.add(root, sheet('Academic progress report', (S.profile.name ? S.profile.name + ', ' : '') + span));
    root.appendChild(U.pageHead('Academic progress report', span, h('div', { class: 'row no-print' }, U.seg(K, tab, function (v) { S.repTab = v; S.repTo = ''; J.save(); if (param) U.go('reports'); else U.route(); }, 'Period'), tab !== 'all' ? h('div', { class: 'row' }, h('button', { class: 'btn small', onclick: function () { S.repTo = D.add(to, -len); J.save(); U.route(); } }, 'Earlier'), h('button', { class: 'btn small', disabled: to >= D.today(), onclick: function () { var n = D.add(to, len); S.repTo = n >= D.today() ? '' : n; J.save(); U.route(); } }, 'Later')) : null, printBtn('Progress report ' + to))));
    if (!t.q && !t.min && !t.learned.length && !t.cards) { root.appendChild(U.empty('Nothing was recorded in this period', 'Reports are assembled from questions, reading, revision and timed study as they are recorded.', h('a', { class: 'btn', href: '#today' }, 'Go to the dashboard'))); return; }
    var row = function (n, a, b) { return pv ? [n, a, b] : [n, a]; }, pl = planned(from, to);
    root.appendChild(U.table(pv ? ['Measure', 'This period', 'The period before'] : ['Measure', 'Total'], [
      row('Questions attempted', t.q, pv && pv.q), row('Accuracy', t.acc == null ? 'None answered' : t.acc + '%', pv && (pv.acc == null ? 'None answered' : pv.acc + '%')), row('Study recorded', U.mins(t.min), pv && U.mins(pv.min)), row('Days with some study', t.days + ' of ' + t.n, pv && pv.days + ' of ' + pv.n),
      row('Topics studied', t.learned.length, pv && pv.learned.length), row('Topics revised', t.rev, pv && pv.rev), row('Cards reviewed', t.cards, pv && pv.cards), row('Planned tasks completed', pl[1] ? pl[0] + ' of ' + pl[1] : 'None planned', pv && (function () { var x = planned(pv.from, pv.to); return x[1] ? x[0] + ' of ' + x[1] : 'None planned'; })())]));
    if (tab === 'week' || tab === 'month') root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Questions answered each day'), U.chart.columns({ label: 'Questions answered and correct on each day', points: LN.days(len, to).map(function (x) { return { l: U.date(x.d, { short: 1 }), d: U.date(x.d, { wd: 1 }), a: x.q, b: x.c }; }), names: ['answered', 'correct'] })));
    if (tab === 'all') { var wk = [], i, n = Math.min(26, Math.ceil(D.diff(first, D.today()) / 7) + 1); for (i = n - 1; i >= 0; i--) { var e = D.add(D.today(), -7 * i), s = LN.span(7, e); wk.push({ l: U.date(e, { short: 1 }), d: 'Week to ' + U.date(e), v: s.q >= 10 ? s.acc : null }); } if (wk.filter(function (x) { return x.v != null; }).length > 1) root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Accuracy, week by week'), U.chart.line({ label: 'Weekly accuracy', points: wk, max: 100, name: 'correct', x: 'Week', fmt: function (v) { return v + '%'; } }), h('p', { class: 'small muted' }, 'Weeks with fewer than ten answers are left out.'))); }
    if (Object.keys(t.u).length) root.appendChild(h('section', { class: 'stack' }, h('h2', null, 'Accuracy by unit'), U.table(['Unit', 'Attempted', 'Correct', 'Accuracy'], unitRows(t.u))));
    if (t.learned.length) root.appendChild(h('section', { class: 'stack' }, h('h2', null, 'Topics studied'), h('ul', null, t.learned.filter(function (id) { return J.topic(id); }).map(function (id) { return h('li', null, h('a', { href: '#learn-' + id }, J.topic(id).t)); }))));
    var w = LN.weak(4), due = J.dueCounts(), er = LN.errors(true).length;
    root.appendChild(h('section', { class: 'stack' }, h('h2', null, 'Recommended intervention'), w.length ? h('p', null, 'The weakest area with enough evidence is ' + w[0].t + ', at ' + w[0].p + ' per cent over ' + w[0].n + ' attempts' + (w.length > 1 ? ', followed by ' + U.list(w.slice(1).map(function (x) { return x.t; })) : '') + '. Read the note first, then answer fifteen questions with rising difficulty.') : h('p', null, 'No area with at least eight attempts falls below 70 per cent, so the plan can be followed as it stands.'), h('p', null, 'At present ' + U.n(due.topics, 'topic') + ', ' + U.n(due.cards, 'card') + ' and ' + U.n(due.questions, 'question') + ' are due for revision, and the error notebook holds ' + U.n(er, 'open entry', 'open entries') + '.')));
    root.appendChild(h('div', { class: 'row no-print' }, h('button', { class: 'btn', onclick: function () { U.copy(text(t, span, w)); } }, 'Copy as text for a mentor'), h('a', { class: 'btn', href: '#exports' }, 'Printable booklets')));
    root.appendChild(foot('Figures are drawn from the reader\u2019s own record on this device.'));
  };
  function text(t, span, w) { return [J.BRAND.name + ': academic progress report', span, '', 'Questions attempted: ' + t.q, 'Accuracy: ' + (t.acc == null ? 'none answered' : t.acc + '%'), 'Study recorded: ' + U.mins(t.min), 'Days with some study: ' + t.days + ' of ' + t.n, 'Topics studied: ' + t.learned.length, 'Topics revised: ' + t.rev, w.length ? 'Weakest areas: ' + w.map(function (x) { return x.t + ' (' + x.p + '%)'; }).join('; ') : ''].filter(function (x, i) { return x || i === 2; }).join('\n'); }

  /* ---------- booklets ---------- */
  var KIND = {
    notes: { t: 'Unit notes', d: 'The essays, chronologies and bibliographies of one unit.', by: 'unit' },
    revision: { t: 'Revision sheet', d: 'Main points, dates and memory aids of one unit on a few pages.', by: 'unit' },
    topic: { t: 'Topic note', d: 'One topic with its chronology, traps and sources.', by: 'topic' },
    historiography: { t: 'Historiography summary', d: 'The debates and interpretations recorded for the syllabus.' },
    errors: { t: 'Error notebook', d: 'Open entries with the correct answer, the cause and your note.' },
    mock: { t: 'Mock examination report', d: 'Marks, timing and errors of one paper.', by: 'mock' },
    plan: { t: 'Study schedule', d: 'The coming four weeks of your plan.' },
    bibliography: { t: 'Bibliography', d: 'Every source in the library, arranged by collection.' },
    formula: { t: 'Your notes and highlights', d: 'Everything you have written or marked in the topic notes.' }
  };
  J.V.exports = function (root, param) {
    var p = String(param || ''), k = p.split('-')[0], arg = p.slice(k.length + 1), S = J.S();
    if (KIND[k] && (!KIND[k].by || arg !== '')) return make(root, k, arg);
    root.appendChild(U.pageHead('Printable booklets', 'Each booklet opens as a page that can be printed or saved as a PDF from the print window. It carries the content edition, its sources and page numbers.'));
    root.appendChild(h('ul', { class: 'linklist exportlist' }, Object.keys(KIND).map(function (k) {
      var x = KIND[k], sel = null, L = x.by === 'unit' ? J.units.filter(function (u) { return J.unitTopics(u.id).length; }).map(function (u) { return [u.id, J.unitLabel(u, 1)]; }) : x.by === 'topic' ? J.topics.map(function (t) { return [t.id, t.t]; }) : x.by === 'mock' ? S.mocks.map(function (m, i) { var z = m.marks == null ? [m.score * 2, m.total * 2] : [m.marks, m.max]; return [i, (m.t ? m.t + ', ' : '') + U.date(m.day, { y: 1 }) + ', ' + z[0] + ' of ' + z[1] + ' marks']; }).reverse() : null;
      if (L) sel = h('select', { class: 'input', 'aria-label': x.t }, L.map(function (o) { return h('option', { value: String(o[0]) }, o[1]); }));
      return h('li', null, h('div', null, h('b', null, x.t), h('div', { class: 'small muted' }, x.by === 'mock' && !L.length ? 'No mock paper has been taken yet.' : x.d)), h('div', { class: 'row exportpick' }, L && L.length ? sel : null, h('button', { class: 'btn small', disabled: L && !L.length, onclick: function () { U.go('exports-' + k + (L ? '-' + sel.value : '')); } }, 'Open')));
    })));
    root.appendChild(h('p', { class: 'small muted' }, 'For a complete copy of your record, which can be restored on another device, use the backup in ', h('a', { href: '#account' }, 'Account'), '.'));
  };
  function make(root, k, arg) {
    var x = KIND[k], S = J.S(), u = J.unit(arg), t = J.topic(arg), box = h('div', { class: 'stack loose booklet' }), title = x.t + (u ? ': ' + J.unitLabel(u, 1) : t ? ': ' + t.t : '');
    U.crumbs([['Printable booklets', 'exports'], [title]]);
    U.add(root, sheet(title)); root.appendChild(U.pageHead(title, null, h('div', { class: 'row no-print' }, printBtn(title), h('a', { class: 'btn', href: '#exports' }, 'All booklets')))); root.appendChild(box);
    var fin = function (src) { root.appendChild(foot(src)); };
    if (k === 'plan') { var td = D.today(), days = J.planEnsure().days.filter(function (d) { var n = D.diff(td, d.date); return n >= 0 && n < 28; }); box.appendChild(days.length ? U.table(['Day', 'Work', 'Time'], days.map(function (d) { return [U.date(d.date, { wd: 1, short: 1 }), h('ul', { class: 'flatlist' }, d.tasks.map(function (z) { return h('li', null, J.taskLabel(z)); })), U.mins(d.tasks.reduce(function (n, z) { return n + J.taskMinutes(z); }, 0))]; })) : h('p', null, 'The plan has no remaining days.')); fin('The schedule is recalculated when the examination date or the hours available change.'); return; }
    if (k === 'errors') { U.later(box, ['topics', 'bank'], function (b) { b.innerHTML = ''; var ids = LN.errors(true).filter(function (id) { return J.G.get(id); }); if (!ids.length) { b.appendChild(h('p', null, 'There is no open entry.')); return; } b.appendChild(h('p', null, U.n(ids.length, 'open entry', 'open entries') + (ids.length > 150 ? ', of which the 150 most recent are printed.' : '.'))); ids.slice(0, 150).forEach(function (id, i) { var q = J.G.get(id), e = S.err[id], w = J.why(q); b.appendChild(h('div', { class: 'errline' }, h('p', { class: 'pre' }, h('b', null, i + 1 + '. '), q.q), h('p', null, h('b', null, 'Answer: '), q.a == null ? 'no key' : q.o[q.a]), w && w.ex ? h('p', { class: 'small' }, U.plain(w.ex)) : null, h('p', { class: 'small muted' }, J.unitLabel(q.u, 1) + '. ' + (LN.ERR[e.t] || LN.ERR.fact).t + (e.by === 'reader' ? '' : ' (inferred)') + '.' + (e.note ? ' Note: ' + e.note : '')))); }); }); fin(); return; }
    if (k === 'mock') { U.later(box, ['topics', 'bank', 'practice'], function (b) { b.innerHTML = ''; var m = S.mocks[+arg]; if (!m) { b.appendChild(h('p', null, 'This paper is no longer stored.')); return; } if (!m.d) { b.appendChild(U.table(['Measure', 'Result'], [['Date', U.date(m.day, { y: 1 })], ['Marks', J.mockMarks(m).join(' of ')], ['Time', U.mins(m.min)]])); return; } J.mockAnalysis(b, { ids: m.d.ids, ans: m.d.ans, sec: m.d.sec, chg: m.d.chg || [], marked: m.d.marked || {}, conf: [], title: J.mockTitle(m), mock: m.kind || 'full', paper: m.paper, ev: m.ev, mk: m.mk, neg: m.neg, mode: 'test', k: +arg, done: true, used: m.min * 60 }, J.QZ.summary({ ids: m.d.ids, ans: m.d.ans, sec: m.d.sec, chg: m.d.chg || [], marked: {}, conf: [], ev: m.ev, mk: m.mk, neg: m.neg })); }); fin(S.mocks[+arg] && S.mocks[+arg].paper ? 'A past question paper, reproduced for practice.' : 'A practice paper assembled by the platform; not an official examination.'); return; }
    if (k === 'formula') { U.later(box, ['topics'], function (b) { b.innerHTML = ''; var any = 0; J.topics.forEach(function (t) { var n = S.notes[t.id], hl = S.hl[t.id] || {}, l = []; Object.keys(hl).forEach(function (p) { (hl[p] || []).forEach(function (z) { l.push(z); }); }); if (!n && !l.length) return; any++; U.add(b, [h('h2', null, t.t), n ? h('p', { class: 'pre' }, n) : null, l.length ? h('ul', null, l.map(function (z) { return h('li', null, z.q || z.x || '', z.n ? h('span', { class: 'muted' }, ' Note: ' + z.n) : null); })) : null]); }); if (!any) b.appendChild(h('p', null, 'No note or highlight has been made yet. Select a passage in a topic note to mark it.')); }); fin(); return; }
    if (k === 'historiography') { U.later(box, ['research'], function (b) { b.innerHTML = ''; (J.DEBATES || []).forEach(function (d) { U.add(b, [h('h2', null, d.t), h('p', null, U.plain(d.intro)), U.table(['Historian', 'Work', 'Interpretation'], d.pos.map(function (z) { return [z.n, z.w + (z.y ? ' (' + z.y + ')' : ''), U.plain(z.claim)]; })), d.open ? h('p', null, U.plain(d.open)) : null]); }); }); fin('Interpretations are summarised from the works named; consult the works themselves before quoting.'); return; }
    if (k === 'bibliography') { U.later(box, ['research'], function (b) { b.innerHTML = ''; J.LIBCATS.forEach(function (c) { var l = J.LIB.filter(function (r) { return J.inCollection(r, c.id); }).sort(function (x, y) { return (x.author || x.title) < (y.author || y.title) ? -1 : 1; }); if (l.length) U.add(b, [h('h2', null, c.t), h('ul', { class: 'biblio' }, l.map(function (r) { return h('li', null, U.cite(r)); }))]); }); }); fin(); return; }
    /* notes, revision sheets and single topics */
    var ts = t ? [t.id] : J.unitTopics(arg).map(function (z) { return z.id; }), uid = t ? t.u : arg; if (!ts.length) { box.appendChild(h('p', null, 'This booklet is not available.')); return; }
    var need = ['topics', 'notes-' + uid.toLowerCase().replace(/^p\d+$/, 'p1')]; if (k !== 'revision') need.push('research');
    U.later(box, need, function (b) {
      b.innerHTML = ''; if (!t && u) b.appendChild(h('p', { class: 'lead' }, u.syl)); var refs = [];
      ts.forEach(function (id) {
        var T = J.topic(id), n = J.NOTES && J.NOTES[id], a = h('section', { class: 'prose booktopic' }, h('h2', null, T.t));
        if (k === 'revision') { if (n && n.sum) a.appendChild(U.mdEl('p', n.sum)); a.appendChild(h('ul', { class: 'plist' }, (T.p || []).map(function (z) { return U.mdEl('li', z); }))); (T.m || []).forEach(function (z) { a.appendChild(h('p', null, h('b', null, z[0] + ': '), U.plain(z[1]))); }); }
        else {
          if (n) { a.appendChild(U.mdEl('p', n.sc)); n.s.forEach(function (z) { a.appendChild(h('h3', null, z[0])); z.slice(1).forEach(function (q) { a.appendChild(U.mdEl('p', renum(q, n.refs))); }); });
            if (n.ch && n.ch.length) { a.appendChild(h('h3', null, 'Chronology')); a.appendChild(U.table(['Date', 'Event'], n.ch)); }
            [['hb', 'Historiography'], ['src', 'Sources'], ['tr', 'Points often confused']].forEach(function (z) { if (n[z[0]] && n[z[0]].length) { a.appendChild(h('h3', null, z[1])); n[z[0]].forEach(function (q) { a.appendChild(U.mdEl('p', renum(q, n.refs))); }); } }); if (n.sum) { a.appendChild(h('h3', null, 'Summary')); a.appendChild(U.mdEl('p', renum(n.sum, n.refs))); } }
          a.appendChild(h('h3', null, 'Main points')); a.appendChild(h('ul', { class: 'plist' }, (T.p || []).map(function (z) { return U.mdEl('li', z); })));
        }
        b.appendChild(a);
      });
      if (refs.length) { b.appendChild(h('h2', null, 'Bibliography')); b.appendChild(h('ol', { class: 'biblio' }, refs.map(function (r) { return h('li', null, U.cite(U.sourceOf(r))); }))); }
      function renum(s, r) { return String(s).replace(/\[(\d+)\]/g, function (_, i) { var id = r && r[i - 1]; if (!id) return ''; var at = refs.indexOf(id); if (at < 0) at = refs.push(id) - 1; return ' [' + (at + 1) + ']'; }).replace(/\s+\[/g, ' ['); }
    });
    fin('Notes have passed automated checks and await academic review.');
  }
})(window.JRF);
