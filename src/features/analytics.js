/* Analytics: the overview, mastery by topic, errors with time and confidence, and milestones. Every figure is computed in
   src/core/learner.js from the attempt log, and a figure without enough evidence is shown as missing, never as zero. */
(function (J) {
  'use strict';
  var U = J.UI, h = U.h, D = J.date, LN = J.learner;
  function drill(o) { return function () { J.need(['topics', 'bank', 'practice']).then(function () { var f = o.topic ? { topic: o.topic } : { units: [o.unit] }; J.startQuiz({ ids: J.QZ.order(J.QZ.take(J.QZ.pool(f), 'n15'), 'rising'), title: o.t }); }); }; }
  function band(b) { return LN.BANDS[b].t; }

  /* ---------- overview ---------- */
  J.V.analytics = function (root) {
    var S = J.S(), hub = U.hub(root, 'analytics'), d14 = LN.days(14), a = LN.span(7), b = LN.span(7, D.add(D.today(), -7)), r = LN.readiness(), weak = LN.weak(5);
    root.appendChild(h('section', { class: 'stack' }, h('h2', null, 'This week'), U.table(['Measure', 'Last 7 days', 'The 7 days before'], [
      ['Questions answered', a.q, b.q], ['Accuracy', a.acc == null ? 'None answered' : a.acc + '%', b.acc == null ? 'None answered' : b.acc + '%'], ['Study recorded', U.mins(a.min), U.mins(b.min)], ['Topics studied', a.learned, b.learned], ['Topics revised', a.rev, b.rev], ['Cards reviewed', a.cards, b.cards], ['Days with some study', a.days + ' of 7', b.days + ' of 7']]), h('p', null, weekText(a, b))));
    root.appendChild(h('div', { class: 'today-two' },
      h('div', { class: 'stack loose' },
        h('section', { class: 'card' }, h('h2', null, 'Questions answered, last 14 days'), a.q || b.q ? U.chart.columns({ label: 'Questions answered and correct on each of the last fourteen days', points: d14.map(function (x) { return { l: U.date(x.d, { short: 1 }), d: U.date(x.d, { wd: 1 }), a: x.q, b: x.c }; }), names: ['answered', 'correct'], goal: S.profile.goalQ }) : h('p', { class: 'muted' }, 'No question has been answered in the last fourteen days.')),
        h('section', { class: 'card' }, h('div', { class: 'row between' }, h('h2', null, 'Preparation indicator'), r.enough ? h('b', { class: 'big-num' }, r.v + ' of 100') : null),
          r.enough ? U.chart.bars({ label: 'Components of the preparation indicator', max: 100, fmt: function (v) { return v + '%'; }, rows: r.parts.map(function (p) { return { l: p.t, s: 'Weight ' + p.w + '%', v: p.v }; }) }) : h('p', null, 'The indicator appears once there is enough evidence for it: ' + U.list(r.need) + '.'),
          h('p', { class: 'small muted' }, 'This is an internal preparation indicator, not a guaranteed prediction of JRF qualification. ', h('a', { href: '#methodology' }, 'How it is calculated'), '.'))),
      h('div', { class: 'stack loose' }, h('section', { class: 'stack' }, h('h2', null, 'In this section'), hub.dir))));
    root.appendChild(h('section', { class: 'stack' }, h('h2', null, 'Where to work next'), weak.length ? h('ul', { class: 'linklist' }, weak.map(function (w) { return h('li', null, h('div', null, h('b', null, w.t), h('div', { class: 'small muted' }, 'Weighted accuracy ' + w.p + ' per cent over ' + w.n + ' attempts')), h('div', { class: 'row' }, h('a', { class: 'btn small', href: w.topic ? '#learn-' + w.topic : '#unit-' + w.unit }, 'Read'), h('button', { class: 'btn small primary', onclick: drill({ topic: w.topic, unit: w.unit, t: 'Weak area: ' + w.t }) }, 'Practise'))); })) : h('p', { class: 'muted' }, 'No topic or unit with at least eight attempts falls below 70 per cent. Weak areas are named only where the evidence supports it.')));
    root.appendChild(papers());
  };
  function weekText(a, b) {
    if (!a.q && !a.min) return 'Nothing has been recorded in the last seven days.';
    if (a.q < 20 || b.q < 20) return 'At least twenty questions in each week are needed before a change in accuracy can be read as more than chance.';
    var d = a.acc - b.acc, noise = Math.round(100 * 1.4 * Math.sqrt(.24 / Math.min(a.q, b.q)));
    return Math.abs(d) <= noise ? 'Accuracy moved by ' + U.n(Math.abs(d), 'point') + ', which is within the range that the choice of questions alone can produce (about ' + noise + ' points at this volume).' : 'Accuracy ' + (d > 0 ? 'rose' : 'fell') + ' by ' + U.n(Math.abs(d), 'point') + ', more than the choice of questions alone would be expected to produce at this volume.';
  }
  function papers() {
    var S = J.S(), p = [[0, 0, 0], [0, 0, 0]]; for (var d in S.log) { var l = S.log[d]; for (var u in l.u || {}) { var i = u.charAt(0) === 'P' ? 0 : 1; p[i][0] += l.u[u][0]; p[i][1] += l.u[u][1]; } if (l.pap) { p[0][2] += l.pap[0]; p[1][2] += l.pap[1]; } }
    var q = p[0][0] + p[1][0], sh = q ? Math.round(p[0][0] / q * 100) : 0; if (!q) return null;
    return h('section', { class: 'stack' }, h('h2', null, 'The balance between the papers'), U.table(['Paper', 'Questions', 'Accuracy', 'Study recorded'], [['Paper 1', p[0][0], p[0][0] ? U.pct(p[0][1], p[0][0]) + '%' : 'None answered', U.mins(p[0][2])], ['Paper 2, History', p[1][0], p[1][0] ? U.pct(p[1][1], p[1][0]) + '%' : 'None answered', U.mins(p[1][2])]]),
      h('p', { class: 'small muted' }, 'Paper 1 carries a third of the marks and has taken ' + sh + ' per cent of your questions so far.' + (sh < 20 && q > 100 ? ' More of it would be worth the time, because its marks are won with fewer facts to retain.' : sh > 50 && q > 100 ? ' Paper 2 carries twice its weight and needs the larger share.' : '')));
  }

  /* ---------- mastery ---------- */
  J.V.mastery = function (root, param) {
    root.appendChild(U.pageHead('Syllabus mastery', 'Each square is a topic, coloured by the weighted accuracy of your answers on it. Choose a square to see what the figure rests on and what to do about it.'));
    var box = h('div', { class: 'cells' }), detail = h('section', { class: 'stack', 'aria-live': 'polite' });
    J.units.forEach(function (u) {
      var ts = J.unitTopics(u.id); if (!ts.length) return; var m = LN.unit(u.id), row = h('div', { class: 'cellrow' }, h('a', { href: '#unit-' + u.id, title: J.unitLabel(u, 1) }, J.unitLabel(u, 0)), h('div', { class: 'cellline' }, ts.map(function (t) { var x = LN.topic(t.id); return h('button', { class: 'cell b' + x.band, 'aria-label': t.t + ': ' + band(x.band) + (x.perf != null && x.band ? ', ' + x.perf + ' per cent' : ''), title: t.t, onclick: function () { show(t.id); } }, x.band ? String(x.perf) : (J.S().topics[t.id] || {}).st >= 2 ? '\u2022' : ''); })), h('span', { class: 'num small muted' }, m.band ? m.perf + '%' : m.done + ' of ' + m.of));
      box.appendChild(row);
    });
    root.appendChild(h('div', { class: 'vlegend' }, [['b4', 'Strong, 80% and above'], ['b3', 'Competent, 70 to 79%'], ['b2', 'Developing, 60 to 69%'], ['b1', 'Weak, below 60%'], ['b0', 'Fewer than five attempts; a dot marks a topic already studied']].map(function (x) { return h('span', null, h('i', { class: 'cell ' + x[0], style: { minHeight: 0 } }), x[1]); })));
    U.add(root, [box, detail]);
    function show(id) {
      var t = J.topic(id), x = LN.topic(id); detail.innerHTML = '';
      U.add(detail, [h('div', { class: 'card' }, h('div', { class: 'row between' }, h('h2', null, t.t), h('span', { class: 'pill' }, band(x.band))), h('p', { class: 'muted small' }, J.unitLabel(t.u, 1)),
        h('div', { class: 'today-two' }, U.chart.bars({ label: 'Mastery by dimension', max: 100, fmt: function (v) { return v + '%'; }, rows: LN.DIMS.map(function (d, i) { return { l: d.t, s: U.n(x.dims[i].n, 'attempt'), v: x.dims[i].v, none: 'Too few' }; }) }),
          U.table(['Measure', 'State'], [['Reading', x.read ? x.read + '% of the note' : 'Not begun'], ['Notes or highlights', x.notes ? 'Made' : 'None'], ['Explained in your own words', x.teach ? U.n(x.teach, 'time') : 'Not yet'], ['Questions attempted', x.n ? x.n + ', ' + x.acc + '% correct' : 'None'], ['Revisions completed', x.revs], ['Estimated retention', x.ret == null ? 'Nothing to estimate from' : x.ret + '%'], ['Overall', x.all + ' of 100']])),
        h('p', null, advice(id, x)), h('div', { class: 'row' }, h('a', { class: 'btn primary', href: '#learn-' + id }, 'Open the topic'), h('button', { class: 'btn', onclick: drill({ topic: id, t: t.t }) }, 'Practise this topic')))]);
      detail.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    if (J.topic(param)) show(param);
    root.appendChild(h('section', { class: 'stack' }, h('h2', null, 'By unit and dimension'), h('p', { class: 'muted small' }, 'A figure appears once three questions of that kind have been attempted in the unit. Previous-paper performance counts only questions of real past papers.'),
      U.table(['Unit', 'Topics studied', 'Attempts'].concat(LN.DIMS.map(function (d) { return d.t; })), J.units.map(function (u) { var m = LN.unit(u.id); return [J.unitLabel(u, 1), m.done + ' of ' + m.of, m.n].concat(LN.DIMS.map(function (_, i) { var y = m.dims && m.dims[i]; return y && y.v != null ? y.v + '%' : 'Too few'; })); }))));
  };
  function advice(id, x) {
    var st = (J.S().topics[id] || {}).st || 0; if (st < 2) return x.n ? 'The topic has not been marked as studied, so begin with the note before further practice.' : 'The topic has not been studied yet.';
    var low = x.dims.map(function (d, i) { return [d.v, i]; }).filter(function (d) { return d[0] != null; }).sort(function (a, b) { return a[0] - b[0]; })[0];
    if (x.n < LN.MIN) return 'The topic has been studied but hardly tested. Ten questions would show whether it has been understood.';
    if (x.ret != null && x.ret < 60) return 'The estimated retention is low, so a revision is worth more now than new questions.';
    if (low && low[0] < 70) return 'The weakest dimension is ' + LN.DIMS[low[1]].t.toLowerCase() + '. ' + ['Recall cards will repair it fastest.', 'A timeline exercise on the period will help more than further reading.', 'Return to the debates in the note and to the works of the historians named there.', 'Compare your answers with the official key and note how the question was framed.'][low[1]];
    return 'The topic is secure. It needs only its scheduled revisions.';
  }

  /* ---------- errors, time and confidence ---------- */
  J.V.insights = function (root) {
    var S = J.S(), from = D.num() - 60, cal = LN.calibration(from), tm = LN.times(from), er = LN.errors(true), by = {}, act = {}, d;
    root.appendChild(U.pageHead('Errors, time and confidence', 'Drawn from the last sixty days of practice. Causes are inferred until you confirm them in the error notebook.'));
    if (!S.att.length) { root.appendChild(U.empty('No answers have been analysed yet', 'After the first question set, this page shows why marks are lost, how long questions take and whether your confidence matches your results.', h('a', { class: 'btn primary', href: '#practice' }, 'Begin a question set'))); return; }
    er.forEach(function (id) { var t = S.err[id].t || 'fact'; by[t] = (by[t] || 0) + 1; });
    var ks = Object.keys(LN.ERR).filter(function (k) { return by[k]; }).sort(function (a, b) { return by[b] - by[a]; });
    root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Why marks are lost'), ks.length ? U.chart.bars({ label: 'Open errors by cause', rows: ks.map(function (k) { return { l: LN.ERR[k].t, v: by[k], go: 'errors-' + k }; }) }) : h('p', { class: 'muted' }, 'There is no open entry in the error notebook.'), ks.length ? h('p', null, LN.ERR[ks[0]].d + ' This is the most frequent cause at present, and the remedy suggested for it is: ' + LN.ERR[ks[0]].fix.toLowerCase() + '.') : null, h('p', null, h('a', { href: '#errors' }, 'Open the error notebook'))));

    /* confidence */
    var c = cal.by, cs = h('section', { class: 'card' }, h('h2', null, 'Does your confidence match your results?'));
    if (cal.stated < 20) cs.appendChild(h('p', { class: 'muted' }, 'State how sure you are before checking an answer. The comparison appears after twenty such answers; ' + cal.stated + ' have been given so far.'));
    else U.add(cs, [U.chart.bars({ label: 'Accuracy by stated confidence', max: 100, fmt: function (v) { return v + '%'; }, rows: [3, 2, 1].map(function (i) { return { l: LN.CONF[i], s: U.n(c[i].n, 'answer'), v: c[i].p, none: 'None' }; }) }), h('p', null, calText(c))]);
    root.appendChild(cs);

    /* time */
    var ts = h('section', { class: 'card' }, h('h2', null, 'How time is spent on questions'));
    if (tm.n < 10) ts.appendChild(h('p', { class: 'muted' }, 'Timing is analysed after ten answered questions.'));
    else {
      U.add(ts, [U.meta4([['Average', Math.round(tm.avg) + ' seconds'], ['When correct', Math.round(tm.avgOk) + ' seconds'], ['When incorrect', Math.round(tm.avgNo) + ' seconds'], ['Over 90 seconds', U.pct(tm.slow, tm.n) + '% of answers']]), h('p', null, timeText(tm))]);
      var us = Object.keys(tm.units).filter(function (u) { return tm.units[u][0] >= 5; }); if (us.length > 1) ts.appendChild(U.chart.bars({ label: 'Average seconds per question by unit', fmt: function (v) { return v + ' s'; }, ref: 72, rows: J.units.filter(function (u) { return us.indexOf(u.id) >= 0; }).map(function (u) { var x = tm.units[u.id]; return { l: J.unitLabel(u, 1), s: U.n(x[0], 'answer'), v: Math.round(x[1] / x[0]) }; }) }));
      if (us.length > 1) ts.appendChild(h('p', { class: 'small muted' }, 'The dashed line marks the 72 seconds that the examination allows for each question on average.'));
    }
    root.appendChild(ts);

    /* kinds of study */
    var N = { read: 'Reading notes', notes: 'Writing notes', practice: 'Practice', revise: 'Revision', mock: 'Mock papers', research: 'Research tools', focus: 'Timed study', lab: 'Learning lab', video: 'Lectures' }; for (d in S.log) if (D.diff(d, D.today()) < 60) for (var k in S.log[d].act || {}) act[k] = (act[k] || 0) + S.log[d].act[k];
    var ak = Object.keys(act).filter(function (k) { return act[k] >= 1; }).sort(function (a, b) { return act[b] - act[a]; }), pas = (act.read || 0) + (act.video || 0), tot = ak.reduce(function (s, k) { return s + act[k]; }, 0);
    if (ak.length) root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Kinds of study'), U.chart.bars({ label: 'Minutes by kind of study', fmt: function (v) { return U.mins(v); }, rows: ak.map(function (k) { return { l: N[k] || k, v: Math.round(act[k]) }; }) }), h('p', null, tot >= 120 ? 'Reading and lectures make up ' + Math.round(pas / tot * 100) + ' per cent of the time recorded.' + (pas / tot > 0.6 ? ' Moving part of it to recall and practice would test what the reading has left behind.' : ' The larger part is active work, in which something has to be retrieved or written.') : 'The balance between reading and active work is described once two hours have been recorded.')));
    root.appendChild(calendar());
  };
  function calText(c) {
    var t = [], s = c[3], u = c[2], g = c[1];
    if (s.n >= 8) t.push(s.p >= 85 ? 'Answers given with certainty were right ' + s.p + ' per cent of the time, so your sense of what you know can be relied upon.' : 'Answers given with certainty were right only ' + s.p + ' per cent of the time. The difference is made of misconceptions, which are returned to you first because they do not feel like gaps.');
    if (g.n >= 8) t.push(g.p > 40 ? 'Guesses succeeded ' + g.p + ' per cent of the time, well above the quarter that chance would give, which suggests that you know more than you credit.' : 'Guesses succeeded ' + g.p + ' per cent of the time, close to chance.');
    if (u.n >= 8 && s.n >= 8 && u.p >= s.p) t.push('Unsure answers did no worse than certain ones, so the distinction you draw between them is not yet informative.');
    return t.join(' ') || 'A few more answers at each level of confidence are needed for a reliable reading.';
  }
  function timeText(tm) {
    var t = tm.avg > 72 ? 'The average is above the 72 seconds available in the examination, so a full paper would run out of time.' : 'The average lies within the 72 seconds available in the examination.';
    if (tm.avgNo > tm.avgOk * 1.25) t += ' Wrong answers take noticeably longer than right ones: when a question is still unresolved after a minute, further time rarely rescues it.'; else if (tm.avgNo < tm.avgOk * 0.8) t += ' Wrong answers are quicker than right ones, which points to haste and not to difficulty.';
    if (tm.chg >= 10) t += ' You changed your choice on ' + tm.chg + ' questions, and the final choice was right on ' + tm.chgOk + ' of them.'; return t;
  }
  function calendar() {
    var S = J.S(), t = D.today(), wd = D.parse(t).getDay(), box = h('div', { class: 'weeks16' }), on = 0, past = 0, w, i;
    for (w = 15; w >= 0; w--) { var col = h('div', { class: 'col' }); for (i = 0; i < 7; i++) { var off = w * 7 + wd - i, d = D.add(t, -off), l = S.log[d], m = off < 0 ? 0 : J.minutesOn(d), q = l ? l.q : 0, a = off < 0 ? 0 : m || q || (l && (l.cards || l.revised)); if (off >= 0) { past++; if (a) on++; } col.appendChild(h('i', { class: off < 0 ? 'fut' : a ? (m >= 120 || q >= 60 ? 'l3' : m >= 45 || q >= 25 ? 'l2' : 'l1') : '', title: off < 0 ? null : U.date(d) + ': ' + (a ? U.mins(m) + ', ' + U.n(q, 'question') : 'no study recorded') })); } box.appendChild(col); }
    return h('section', { class: 'card' }, h('h2', null, 'Sixteen weeks of study'), h('div', { role: 'img', 'aria-label': 'Study was recorded on ' + on + ' of the last ' + past + ' days' }, box), h('p', { class: 'small muted' }, 'Study was recorded on ' + on + ' of the last ' + past + ' days. Columns are weeks beginning on Sunday, and darker squares are fuller days. Days of rest carry no penalty: what matters over months is the weekly rhythm.'));
  }

  /* ---------- milestones ---------- */
  J.V.badges = function (root) {
    var S = J.S(), gs = {}, wk = LN.span(28); J.BADGES.forEach(function (b) { (gs[b.g] = gs[b.g] || []).push(b); });
    root.appendChild(U.pageHead('Milestones', 'Points reached in your own preparation, with the date on which each was recorded.'));
    root.appendChild(U.meta4([['Days in succession', String(S.streak.cur || 0)], ['Longest run', U.n(S.streak.best || 0, 'day')], ['Active days, last 4 weeks', wk.days + ' of 28'], ['Milestones', Object.keys(S.badges).length + ' of ' + J.BADGES.length]]));
    root.appendChild(calendar());
    Object.keys(gs).forEach(function (g) { root.appendChild(h('section', { class: 'stack' }, h('h2', null, g), U.table(['Milestone', 'What it records', 'Reached'], gs[g].map(function (b) { return [b.t, b.d, S.badges[b.id] ? U.date(S.badges[b.id], { y: 1 }) : 'Not yet']; })))); });
  };
})(window.JRF);
