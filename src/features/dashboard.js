/* The dashboard: one dominant module, "Continue studying", and quiet supporting information beneath it. */
(function (J) {
  'use strict';
  var U = J.UI, h = U.h, D = J.date, LN = J.learner;

  function quiz(o) { return J.need(['topics', 'bank', 'practice']).then(function () { var G = J.G; o.ids = o.ids || G.sample(G.pool(o.pool || {}), o.n || 10); delete o.pool; J.startQuiz(o); }); }
  function units(list) { return list.length ? list : null; }
  J.quickSet = function (n) { return quiz({ pool: { units: units(J.learnedUnits()) }, n: n || 10, title: 'Mixed practice, ' + (n || 10) + ' questions' }); };

  J.taskAction = function (x) {
    switch (x.k) {
      case 'learn': var first = x.ids.filter(function (id) { return (J.S().topics[id] || {}).st < 2 || !J.S().topics[id]; })[0] || x.ids[0]; return function () { U.go('learn-' + first); };
      case 'p1': return function () { U.go('learn-' + x.id); };
      case 'p1drill': return function () { quiz({ pool: { units: [x.u] }, n: 15, title: 'Paper 1 practice: ' + J.unit(x.u).name }); };
      case 'practice': return function () {
        var us = x.scope === 'week' ? weekUnits() : J.learnedUnits();
        J.need(['topics', 'bank', 'practice']).then(function () { var G = J.G, pool = G.pool({ units: units(us), src: x.scope === 'mistakes' ? 'mistakes' : 'all' }); if (!pool.length) pool = G.pool({ units: us.length ? us : ['H1'] }); quiz({ ids: G.sample(pool, x.n), title: x.scope === 'mistakes' ? 'Error notebook practice' : 'Daily practice' }); });
      };
      case 'sprint': return function () { U.go('unit-' + x.u); };
      case 'unittest': return function () { quiz({ pool: { units: [x.u] }, n: x.n, title: 'Unit test, Unit ' + J.unit(x.u).n, mode: 'test' }); };
      case 'mock': return function () { U.go('mock'); };
      case 'analyse': return function () { U.go('errors'); };
      case 'weak': return function () { mark('weak' + D.today(), 1); U.go('insights'); };
      case 'weakone': return function () { mark('w' + D.today(), x.id || x.u); if (x.id) U.go('learn-' + x.id); else quiz({ pool: { units: [x.u] }, n: 15, title: 'Weak area: ' + J.unitLabel(x.u, 1) }); };
      case 'light': return function () { U.go('glossary'); };
      default: return function () { U.go('revise'); };
    }
  };
  function mark(k, v) { var S = J.S(); S.did = S.did || {}; S.did[k] = v; J.save(); }
  function weekUnits() {
    var p = J.planEnsure(), t = D.today(), u = {};
    p.days.forEach(function (d) { if (d.date <= t && D.diff(d.date, t) < 7) d.tasks.forEach(function (x) { if (x.k === 'learn') x.ids.forEach(function (id) { u[J.topic(id).u] = 1; }); }); });
    return Object.keys(u);
  }

  /* What the main module offers: an unfinished examination, then the topic being read, then the plan, then revision */
  function next() {
    var S = J.S(), ag = J.agenda(), t = null, due = J.dueCounts(), dueN = due.topics + due.cards + due.questions;
    if (S.exam && S.exam.ids) return { kind: 'exam', head: 'Finish the examination in progress', text: 'Your answers and the time remaining were saved. The paper continues from the question you had reached.', meta: [['Answered', S.exam.ans.filter(function (x) { return x != null; }).length + ' of ' + S.exam.ids.length], ['Time left', U.mins(S.exam.left / 60)]], go: function () { U.go('mock'); }, verb: 'Return to the paper' };
    if (S.now && J.topic(S.now.id) && (S.topics[S.now.id] || {}).st !== 2 && (S.topics[S.now.id] || {}).st !== 3) t = S.now.id;
    if (!t) { var l = ag.list.filter(function (a) { return !a.done && (a.x.k === 'learn' || a.x.k === 'p1'); })[0]; if (l) t = l.x.k === 'p1' ? l.x.id : l.x.ids.filter(function (id) { return !((S.topics[id] || {}).st >= 2); })[0]; }
    if (!t) { var b = J.planBehind()[0]; if (b) t = b; }
    if (t) {
      var tp = J.topic(t), u = J.unit(tp.u), rd = S.read[t] || {}, p = rd.p || 0, mins = Math.max(5, Math.round(tp.h * 60 * (1 - p / 100)));
      return { kind: 'topic', id: t, head: tp.t, text: tp.sc || 'The main points, chronology and debates of this topic, followed by practice questions drawn from it.',
        meta: [['Unit', J.unitLabel(u)], ['Time', U.mins(mins)], [p ? 'Read so far' : 'Main points', p ? p + '%' : String(tp.np || (tp.p || []).length)], ['Revision due', dueN ? U.n(dueN, 'item') : 'None']], go: function () { U.go('learn-' + t); }, verb: p || (S.topics[t] || {}).st === 1 ? 'Resume' : 'Begin' };
    }
    if (dueN) return { kind: 'due', head: 'Revise what falls due today', text: 'Every topic in the syllabus has been studied. The remaining work is to keep it: these items are close to being forgotten.', meta: [['Topics', String(due.topics)], ['Cards', String(due.cards)], ['Questions', String(due.questions)], ['Time', U.mins(J.dueMinutes())]], go: function () { U.go('revise'); }, verb: 'Begin revision' };
    return { kind: 'set', head: 'Today\u2019s plan is complete', text: 'Nothing further is due. A short mixed set keeps earlier units in circulation, though rest is also part of the schedule.', meta: [['Questions', '10'], ['Time', '12 min']], go: function () { J.quickSet(10); }, verb: 'Answer ten questions' };
  }

  /* The poster word for the time of day. The numbers are the widths of each half in ems, measured in Inter Tight Black. */
  var WORDS = { m: { a: 'morn', b: 'ing.', ka: 2.4, kb: 1.72, sa: 2.84, sb: 1.8, desc: 1, hi: 'Good morning' }, a: { a: 'after', b: 'noon.', ka: 2.13, kb: 2.61, sa: 2.29, sb: 2.84, hi: 'Good afternoon' }, e: { a: 'even', b: 'ing.', ka: 2.19, kb: 1.72, sa: 2.33, sb: 1.8, desc: 1, hi: 'Good evening' } };
  function poster(n) {
    var S = J.S(), hr = new Date().getHours(), w = hr >= 4 && hr < 12 ? WORDS.m : hr >= 12 && hr < 17 ? WORDS.a : WORDS.e, night = hr >= 20 || hr < 4, name = (S.profile.name || '').split(' ')[0], left = J.daysToExam(), dn = J.dayNumber();
    var when = left > 0 ? 'Exam in ' + U.n(left, 'day') : left === 0 && S.profile.examDate ? 'Examination day' : dn >= 1 && dn <= S.profile.days ? 'Day ' + dn + ' of ' + S.profile.days : 'No exam date set';
    var strip = h('div', { class: 'strip' }, h('span', { html: U.sun(night) }), h('div', { class: 'lines' }, h('span', null, name || w.hi), h('span', null, U.date(new Date(), { wd: 1, short: 1 })), h('span', null, when)));
    var word = h('div', { class: 'poster-word', 'aria-hidden': 'true', style: { '--ka': w.ka, '--kb': w.kb, '--sa': w.sa, '--sb': w.sb } }, h('div', { class: 'l1' }, h('b', null, w.a)), h('div', { class: 'l2' + (w.desc ? ' desc' : '') }, strip, h('b', null, w.b)));
    var hello = h('h1', { class: 'visually-hidden' }, w.hi + (name ? ', ' + name : '') + '. ' + U.date(new Date(), { wd: 1, y: 1 }) + '. ' + when);
    var panel = h('section', { class: 'poster-panel', 'aria-labelledby': 'cont-h' }, h('div', { class: 'sun', html: U.sun(night) }),
      h('div', { class: 'stack' }, h('p', { class: 'top-line' }, n.kind === 'topic' ? 'Continue studying' : n.kind === 'exam' ? 'Examination in progress' : 'Next'), h('h2', { id: 'cont-h' }, n.head), h('p', null, n.text)),
      h('div', { class: 'stack loose' }, h('div', { class: 'actions' }, h('button', { class: 'btn primary big', onclick: n.go }, n.verb), h('button', { class: 'btn big', onclick: U.openTimer }, U.icon('timer', 20), 'Set a timer')), U.meta4(n.meta)));
    return h('div', { class: 'poster' }, h('div', { class: 'poster-side' }, hello, word, weekStrip()), panel);
  }
  function weekStrip() {
    var ds = LN.days(7), goal = J.S().profile.goalQ || 40, wk = LN.span(7), L = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return h('section', { class: 'stack', 'aria-label': 'The last seven days' },
      h('div', { class: 'week7', role: 'img', 'aria-label': ds.map(function (d) { return U.date(d.d) + ', ' + U.n(d.q, 'question'); }).join('; ') }, ds.map(function (d, i) { var v = Math.min(100, Math.round(d.q / goal * 100)); return h('div', { class: i === 6 ? 'now' : '', title: U.date(d.d) + ': ' + U.n(d.q, 'question') + ', ' + U.mins(d.min) }, h('i', { class: d.on ? 'on' : '', style: { '--v': Math.max(d.on ? 12 : 0, v) + '%' } }), h('span', null, L[D.parse(d.d).getDay()])); })),
      h('p', { class: 'small muted' }, wk.q || wk.min ? 'Last seven days: ' + U.n(wk.q, 'question') + (wk.acc != null ? ' at ' + wk.acc + ' per cent' : '') + ' and ' + U.mins(wk.min) + ' of study on ' + U.n(wk.days, 'day') + '.' : 'Nothing has been recorded in the last seven days. Questions, reading and revision appear here as you work.'));
  }

  function agendaCard() {
    var S = J.S(), ag = J.agenda(), open = ag.list.filter(function (a) { return !a.done; });
    var card = h('section', { class: 'stack', 'aria-labelledby': 'ag-h' }, h('div', { class: 'row between' }, h('h2', { id: 'ag-h' }, 'Today\u2019s priorities'), h('a', { class: 'small', href: '#plan' }, 'Full plan')));
    card.appendChild(h('ul', { class: 'agenda' }, ag.list.map(function (a) {
      return h('li', { class: a.done ? 'done' : '' },
        a.i === 'w' ? h('span', { class: 'muted', 'aria-hidden': 'true' }, U.icon('flag', 20)) : h('button', { class: 'tick', 'aria-pressed': String(!!a.done), 'aria-label': (a.done ? 'Completed: ' : 'Mark as completed: ') + a.t, onclick: function () { S.planTicks = S.planTicks || {}; var t = S.planTicks[ag.holder.date] = S.planTicks[ag.holder.date] || {}; t[a.i] = !t[a.i]; J.save(); U.route(); } }, a.done ? U.icon('check', 16) : null),
        h('div', null, h('button', { class: 'go', onclick: J.taskAction(a.x) }, a.t), a.why || a.over ? h('div', { class: 'small muted' }, a.over ? 'Held over: it does not fit in the time set for today' : a.why) : null),
        h('span', { class: 'mins' }, a.done ? 'done' : U.mins(a.min)));
    })));
    var set = function (v) { S.dayMin = [D.today(), v]; J.save(); U.route(); };
    card.appendChild(h('div', { class: 'row between' }, h('p', { class: 'small muted' }, open.length ? U.mins(ag.used) + ' of work fitted to ' + U.mins(ag.budget) : 'Everything set for today has been completed.'),
      h('div', { class: 'row' }, h('button', { class: 'btn small', 'aria-label': 'Less time today', onclick: function () { set(Math.max(30, ag.budget - 30)); } }, 'Less time'), h('button', { class: 'btn small', 'aria-label': 'More time today', onclick: function () { set(Math.min(720, ag.budget + 30)); } }, 'More time'))));
    return card;
  }

  function dueCard() {
    var d = J.dueCounts(), n = d.topics + d.cards + d.questions;
    return h('section', { class: 'card', 'aria-labelledby': 'due-h' }, h('div', { class: 'row between' }, h('h3', { id: 'due-h' }, 'Revision due'), h('a', { class: 'small', href: '#revise' }, 'Revision centre')),
      n ? h('div', { class: 'stat-row' }, U.stat(d.topics, 'topics'), U.stat(d.cards, 'cards'), U.stat(d.questions, 'questions')) : h('p', { class: 'muted' }, J.learnedCount() || J.totalQ() ? 'Nothing is due today. The next items return when they are close to being forgotten.' : 'Revision begins the day after a topic is studied or a question is missed.'),
      n ? h('button', { class: 'btn', onclick: function () { U.go('revise'); } }, 'Revise for about ' + U.mins(J.dueMinutes())) : null);
  }
  function behindCard() {
    var b = J.planBehind(); if (b.length < 2) return null;
    return U.notice('warn', b.length + ' topics from earlier days have not been studied. Replanning spreads them over the days that remain and leaves completed work unchanged.', h('div', { class: 'row' }, h('button', { class: 'btn small', onclick: function () { J.planReplan(); U.toast('The plan has been recalculated'); U.route(); } }, 'Replan from today')));
  }
  function syllabusCard() {
    return h('section', { class: 'card', 'aria-labelledby': 'syl-h' }, h('div', { class: 'row between' }, h('h3', { id: 'syl-h' }, 'Syllabus progress'), h('a', { class: 'small', href: '#syllabus' }, 'All topics')),
      h('div', { class: 'syl-rows' }, LN.STRANDS.map(function (s) { var m = LN.strand(s); if (!m.of) return null; return h('a', { class: 'syl-row', href: '#syllabus', title: m.done + ' of ' + m.of + ' topics studied' }, h('span', null, s.t), U.bar(m.cover, '', s.long + ', topics studied'), h('span', null, m.cover + '%')); })));
  }
  function accuracyCard() {
    var a = LN.span(7), p = LN.span(7, D.add(D.today(), -7));
    return h('section', { class: 'card', 'aria-labelledby': 'acc-h' }, h('div', { class: 'row between' }, h('h3', { id: 'acc-h' }, 'Practice accuracy, last 7 days'), h('a', { class: 'small', href: '#analytics' }, 'Analytics')),
      a.q ? h('div', { class: 'row', style: { alignItems: 'baseline' } }, U.stat(a.acc + '%', U.n(a.q, 'question')), p.q >= 10 && a.q >= 10 ? h('p', { class: 'small muted' }, a.acc === p.acc ? 'The same as the week before.' : Math.abs(a.acc - p.acc) + ' points ' + (a.acc > p.acc ? 'above' : 'below') + ' the week before, over ' + U.n(p.q, 'question') + '.') : null) : h('p', { class: 'muted' }, 'No questions have been answered in the last seven days.'),
      a.q ? null : h('button', { class: 'btn', onclick: function () { J.quickSet(10); } }, 'Answer ten questions'));
  }
  function blocks() {
    return h('nav', { class: 'blocks', 'aria-label': 'Sections' }, J.SECTIONS.slice(1).map(function (s) { return h('a', { class: 'block c-' + s.id, href: '#' + s.id }, h('b', null, s.t), h('span', null, s.d)); }));
  }

  J.V.today = function (root) {
    var S = J.S();
    root.classList.add('wide');
    J.planEnsure();
    if (J.migrated && !S.told) { root.appendChild(U.notice('good', 'Your earlier progress has been carried over in full. The platform has a new name, ' + J.BRAND.name + ', and a new layout.', h('button', { class: 'btn small', onclick: function () { S.told = 1; J.save(); U.route(); } }, 'Continue'))); }
    var lost = J.lostNotice(); if (lost) root.appendChild(lost);
    root.appendChild(poster(next()));
    if (!S.onboarded && !J.learnedCount() && !J.totalQ()) root.appendChild(U.notice('', h('span', null, 'Set your examination date and take the diagnostic assessment to receive a plan based on what you already know.'), h('div', { class: 'row' }, h('a', { class: 'btn small primary', href: '#welcome' }, 'Set up the plan'), h('button', { class: 'btn small', onclick: function () { S.onboarded = 1; J.save(); U.route(); } }, 'Not now'))));
    var bh = behindCard(); if (bh) root.appendChild(bh);
    root.appendChild(h('div', { class: 'today-two' }, agendaCard(), blocks()));
    root.appendChild(h('div', { class: 'grid3 wide3' }, dueCard(), accuracyCard(), syllabusCard()));
    J.prefetch(['topics', 'bank', 'study', 'practice']);
  };

  /* A section page: masthead plus the tools that belong to it */
  U.hub = function (root, id, extra) {
    var s = J.SECTIONS.filter(function (x) { return x.id === id; })[0], lv = U.level(), all = J.inSection(id), rest = 0;
    root.appendChild(U.masthead(id, s.t, s.d, extra));
    var list = all.filter(function (k) { var ok = (J.ROUTES[k].lv || 1) <= lv; if (!ok) rest++; return ok; });
    return { dir: h('div', { class: 'stack' }, h('ul', { class: 'dir' }, list.map(function (k) { return h('li', null, h('a', { href: '#' + k }, h('b', null, J.ROUTES[k].t), h('span', null, J.ROUTES[k].d))); })),
      rest ? h('p', { class: 'small muted' }, U.n(rest, 'further tool') + ' in this section ' + (rest === 1 ? 'is' : 'are') + ' hidden at the present level. ', h('button', { class: 'linkish', onclick: function () { J.S().prefs.level = 'research'; J.save(); U.route(); } }, 'Show every tool')) : null) };
  };
})(window.JRF);
