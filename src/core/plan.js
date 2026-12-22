/* The study plan. Phase 1 covers every topic with weekly review days, Phase 2 revises unit by unit with unit tests, and
   Phase 3 alternates full mock examinations with analysis. Replanning spreads unfinished topics over the days left. */
(function (J) {
  'use strict';
  var D = J.date;
  var HIST = ['H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'H7', 'H8', 'H9', 'H10'];
  var P1 = ['P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'P7', 'P8', 'P9', 'P10'];

  /* Hours for a topic, weighted by the diagnostic result where one exists */
  function hours(t) {
    var g = J.S().diag, w = g && g.w ? g.w[t.u.charAt(0) === 'P' ? 'gen' : ({ H1: 'anc', H2: 'anc', H3: 'anc', H4: 'med', H5: 'med', H6: 'med', H7: 'mod', H8: 'mod', H9: 'mod', H10: 'his', W1: 'wor' })[t.u]] : 1;
    return t.h * (w || 1);
  }
  function build(start, totalDays, learned) {
    learned = learned || {};
    var hist = J.topics.filter(function (t) { return t.u.charAt(0) === 'H' && !learned[t.id]; });
    var p1 = J.topics.filter(function (t) { return t.u.charAt(0) === 'P' && !learned[t.id]; });
    var n = Math.max(14, totalDays);
    var buildDays = Math.round(n * 0.70), reviseDays = Math.round(n * 0.175), mockDays = n - buildDays - reviseDays;
    var days = [];
    var studyIdx = []; // indexes of build days that are study days (not weekly review)
    for (var d = 0; d < buildDays; d++) {
      var weekly = (d + 1) % 7 === 0;
      days.push({ d: d, date: D.add(start, d), phase: 1, weekly: weekly, tasks: [] });
      if (!weekly) studyIdx.push(d);
    }
    // History topics by cumulative hours
    var totalH = hist.reduce(function (s, t) { return s + hours(t); }, 0) || 1, cum = 0;
    hist.forEach(function (t) {
      var slot = Math.min(studyIdx.length - 1, Math.floor((cum / totalH) * studyIdx.length));
      cum += hours(t);
      var day = days[studyIdx[slot]];
      var lt = day.tasks.filter(function (x) { return x.k === 'learn'; })[0];
      if (!lt) { lt = { k: 'learn', ids: [] }; day.tasks.push(lt); }
      lt.ids.push(t.id);
    });
    // Paper 1 topics spread evenly; other study days get a Paper 1 drill
    var every = Math.max(1, Math.floor(studyIdx.length / Math.max(1, p1.length)));
    var p1i = 0, drillU = 0;
    studyIdx.forEach(function (di, k) {
      var day = days[di];
      if (k % every === 0 && p1i < p1.length) { day.tasks.push({ k: 'p1', id: p1[p1i++].id }); }
      else { day.tasks.push({ k: 'p1drill', u: P1[[4, 5, 6, 7, 8, 9, 3, 0, 1][drillU++ % 9]] }); }
      day.tasks.push({ k: 'revise' });
      day.tasks.push({ k: 'practice', n: 30 });
    });
    days.forEach(function (day) {
      if (day.weekly) day.tasks = [{ k: 'weekly' }, { k: 'revise' }, { k: 'practice', n: 50, scope: 'week' }];
    });
    // Phase 2: unit sprints
    var per = Math.max(1, Math.floor((reviseDays - 1) / HIST.length));
    for (var r = 0; r < reviseDays; r++) {
      var dd = buildDays + r, u = HIST[Math.min(HIST.length - 1, Math.floor(r / per))];
      var last = r === reviseDays - 1;
      days.push({ d: dd, date: D.add(start, dd), phase: 2, tasks: last ? [{ k: 'mock' }, { k: 'analyse' }] : [{ k: 'sprint', u: u }, { k: 'revise' }, { k: 'unittest', u: u, n: 50 }, { k: 'p1drill', u: P1[r % 10] }] });
    }
    // Phase 3: mocks on alternate days
    for (var m = 0; m < mockDays; m++) {
      var d3 = buildDays + reviseDays + m, isLast = m >= mockDays - 2;
      var tasks = isLast ? [{ k: 'light' }, { k: 'revise' }] : (m % 2 === 0 ? [{ k: 'mock' }, { k: 'analyse' }] : [{ k: 'weak' }, { k: 'revise' }, { k: 'practice', n: 60, scope: 'mistakes' }]);
      days.push({ d: d3, date: D.add(start, d3), phase: 3, tasks: tasks });
    }
    return { start: start, n: n, made: D.today(), days: days };
  }

  J.planEnsure = function () {
    var S = J.S();
    if (!S.plan || !S.plan.days || S.plan.start !== S.profile.start && !S.plan.replanned) {
      S.plan = build(S.profile.start, S.profile.days);
      J.save();
    }
    return S.plan;
  };
  J.planRebuild = function () {
    var S = J.S();
    S.plan = build(S.profile.start, S.profile.days); J.save(); return S.plan;
  };
  /* Re-plan: keep the end date, spread what is left from today. */
  J.planReplan = function () {
    var S = J.S(), today = D.today(), end = S.profile.examDate && S.profile.examDate > today ? D.add(S.profile.examDate, -1) : D.add(S.profile.start, S.profile.days - 1);
    var left = Math.max(14, D.diff(today, end) + 1), learned = {};
    for (var k in S.topics) if (S.topics[k].st >= 2) learned[k] = 1;
    S.plan = build(today, left, learned); S.plan.replanned = true; J.save(); return S.plan;
  };
  /* Set the plan from an examination date: it starts today and ends the day before the paper. */
  J.planForExam = function (date) {
    var S = J.S(), today = D.today(); S.profile.examDate = date || '';
    if (date && date > today) { S.profile.start = today; S.profile.days = Math.max(14, D.diff(today, date)); J.planReplan(); } else J.save();
  };
  J.planToday = function () {
    var p = J.planEnsure(), t = D.today();
    for (var i = 0; i < p.days.length; i++) if (p.days[i].date === t) return p.days[i];
    return null;
  };
  J.dayNumber = function () { var S = J.S(); return D.diff(S.profile.start, D.today()) + 1; };
  J.phaseName = function (ph) { return ph === 1 ? 'Coverage' : ph === 2 ? 'Revision' : 'Mock examinations'; };
  /* Topics scheduled up to yesterday that have not been studied */
  J.planBehind = function () {
    var p = J.planEnsure(), t = D.today(), S = J.S(), due = [];
    p.days.forEach(function (day) {
      if (day.date >= t) return;
      day.tasks.forEach(function (x) {
        if (x.k === 'learn') x.ids.forEach(function (id) { if (!(S.topics[id] && S.topics[id].st >= 2)) due.push(id); });
        if (x.k === 'p1' && !(S.topics[x.id] && S.topics[x.id].st >= 2)) due.push(x.id);
      });
    });
    return due;
  };
  function tt(id) { return (J.topic(id) || { t: id }).t; }
  J.taskLabel = function (x) {
    var u = x.u && J.unit(x.u);
    switch (x.k) {
      case 'learn': return 'Study ' + J.UI.list(x.ids.map(tt));
      case 'p1': return 'Paper 1: ' + tt(x.id);
      case 'p1drill': return 'Paper 1 practice: ' + u.name;
      case 'revise': return 'Revise everything that falls due today';
      case 'practice': return x.scope === 'mistakes' ? 'Return to ' + x.n + ' questions from the error notebook' : x.scope === 'week' ? 'Answer ' + x.n + ' questions on this week\u2019s units' : 'Answer ' + x.n + ' questions from the units studied so far';
      case 'weekly': return 'Weekly review of the topics studied since the last review day';
      case 'sprint': return 'Unit revision: ' + J.unitLabel(u, 1);
      case 'unittest': return 'Timed unit test, Unit ' + u.n + ', ' + x.n + ' questions';
      case 'mock': return 'Full mock examination, 150 questions in three hours';
      case 'analyse': return 'Review the mock and return to every question missed';
      case 'weak': return 'Work on the weakest topics first';
      case 'light': return 'A light day: memory aids and the timeline, then rest';
    }
    return x.k;
  };
  /* Minutes a task is expected to take, from the hours set for a topic, the pace of the examination and what is due */
  J.taskMinutes = function (x) {
    var S = J.S();
    switch (x.k) {
      case 'learn': return Math.round(x.ids.reduce(function (s, id) { return s + ((S.topics[id] || {}).st >= 2 ? 0 : (J.topic(id) || { h: 1 }).h * 60); }, 0));
      case 'p1': return Math.round((J.topic(x.id) || { h: 1 }).h * 60);
      case 'p1drill': return 18;
      case 'revise': return J.dueMinutes();
      case 'practice': return Math.round(x.n * 1.2);
      case 'weekly': return 45; case 'sprint': return 60; case 'unittest': return Math.round(x.n * 1.2);
      case 'mock': return 180; case 'analyse': return 60; case 'weak': return 45; case 'light': return 40;
    }
    return 20;
  };
  J.dueReviews = function () { var S = J.S(); return J.cardsDue().filter(function (id) { return S.cards[id][2] > 0; }); };
  J.dueCounts = function () { return { topics: J.topicsDue().length, cards: J.dueReviews().length, fresh: J.cardsDue().length - J.dueReviews().length, questions: J.mistakesDue().length }; };
  J.dueMinutes = function () { var d = J.dueCounts(); return Math.round(d.topics * 5 + Math.min(d.cards, 80) * 0.3 + Math.min(d.fresh, J.S().prefs.newCards) * 0.4 + Math.min(d.questions, 40) * 1); };
  J.learnedUnits = function () { var S = J.S(), u = {}; J.topics.forEach(function (t) { if ((S.topics[t.id] || {}).st >= 2) u[t.u] = 1; }); return Object.keys(u); };

  J.taskDone = function (day, x, i) {
    var S = J.S(), tick = (S.planTicks || {})[day.date] || {};
    if (tick[i]) return true;
    var l = S.log[day.date] || { q: 0, u: {} };
    switch (x.k) {
      case 'learn': return x.ids.every(function (id) { return (S.topics[id] || {}).st >= 2; });
      case 'p1': return (S.topics[x.id] || {}).st >= 2;
      case 'p1drill': return ((l.u || {})[x.u] || [0])[0] >= 15;
      case 'practice': return l.q >= x.n;
      case 'unittest': return ((l.u || {})[x.u] || [0])[0] >= x.n;
      case 'revise': var d = J.dueCounts(); return day.date === D.today() && !d.topics && !d.cards && !d.questions;
      case 'mock': return S.mocks.some(function (m) { return m.day === day.date; });
      case 'weak': return !!(S.did && S.did['weak' + day.date]);
    }
    return false;
  };

  /* Today's priorities in the order they should be done, each with its minutes, fitted to the time available. What the
     record shows (revision due, weak areas) comes first; the plan fills the rest; anything beyond the time is held over. */
  J.agenda = function () {
    var S = J.S(), day = J.planToday(), t = D.today(), out = [], d = J.dueCounts(), used = 0;
    var budget = (S.dayMin && S.dayMin[0] === t ? S.dayMin[1] : 0) || (S.profile.hours ? S.profile.hours * 60 : S.profile.goalMin) || 150;
    var tasks = day ? day.tasks : [{ k: 'revise' }, { k: 'practice', n: 30 }], holder = day || { date: t, tasks: tasks };
    var rank = { revise: 0, mock: 1, learn: 2, sprint: 2, weekly: 2, p1: 3, weak: 4, practice: 5, unittest: 5, analyse: 5, p1drill: 6, light: 7 };
    tasks.forEach(function (x, i) { out.push({ x: x, i: i, t: J.taskLabel(x), done: J.taskDone(holder, x, i), min: J.taskMinutes(x), r: rank[x.k] == null ? 9 : rank[x.k] }); });
    var weak = J.learner.weak(1)[0];
    if (weak && !tasks.some(function (x) { return x.k === 'weak' || x.k === 'mock'; })) out.push({ x: { k: 'weakone', id: weak.topic, u: weak.unit }, i: 'w', t: 'Return to a weak area: ' + weak.t, why: weak.p + ' per cent over ' + weak.n + ' attempts', done: !!(((S.log[t] || {}).u || {})[weak.unit] && S.did && S.did['w' + t] === (weak.topic || weak.unit)), min: 15, r: 4 });
    out = out.filter(function (a) { return !(a.x.k === 'revise' && !a.done && !(d.topics + d.cards + d.questions + d.fresh)); });
    out.sort(function (a, b) { return a.r - b.r; });
    out.forEach(function (a) { if (a.done) return; a.over = used > 0 && used + a.min > budget * 1.15; if (!a.over) used += a.min; });
    return { list: out, day: day, budget: budget, used: used, holder: holder };
  };
})(window.JRF);
