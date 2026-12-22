/* The learner model. Every figure shown to the reader comes from the attempt log, the revision record or the study log;
   nothing is estimated for a topic until there is enough evidence. The same formulas are printed on the Methodology page. */
(function (J) {
  'use strict';
  var D = J.date, LN = (J.learner = {});

  LN.DIMS = [
    { id: 'recall', t: 'Factual recall', w: 4 },
    { id: 'chron', t: 'Chronology', w: 2 },
    { id: 'histo', t: 'Historiographical understanding', w: 3 },
    { id: 'pyq', t: 'Previous-paper performance', w: 2 }
  ];
  LN.STAGES = ['', 'Factual recognition', 'Chronology and sequence', 'Conceptual relationships', 'Historiographical interpretation', 'Close discrimination'];
  LN.COG = ['', 'Recall', 'Comprehension', 'Application', 'Analysis', 'Synthesis'];
  LN.CONF = ['Not stated', 'Guessing', 'Unsure', 'Certain'];
  LN.BANDS = [{ id: 0, t: 'Not yet assessed' }, { id: 1, t: 'Weak', to: 60 }, { id: 2, t: 'Developing', to: 70 }, { id: 3, t: 'Competent', to: 80 }, { id: 4, t: 'Strong', to: 101 }];
  LN.STRANDS = [
    { id: 'anc', t: 'Ancient', long: 'Ancient and early medieval India', units: ['H1', 'H2', 'H3'] },
    { id: 'med', t: 'Medieval', long: 'Medieval India', units: ['H4', 'H5', 'H6'] },
    { id: 'mod', t: 'Modern', long: 'Modern India', units: ['H7', 'H8', 'H9'] },
    { id: 'wor', t: 'World', long: 'World history (supplementary)', units: ['W1'] },
    { id: 'his', t: 'Historiography', long: 'Historical method and historiography', units: ['H10'] },
    { id: 'gen', t: 'Paper 1', long: 'Paper 1: teaching and research aptitude', units: ['P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'P7', 'P8', 'P9', 'P10'] }
  ];
  LN.ERR = {
    fact: { t: 'Factual confusion', fix: 'Recall cards for the topic', d: 'A name, date or attribution was not remembered.' },
    chron: { t: 'Chronological error', fix: 'A timeline exercise on the same period', d: 'Events, reigns or works were placed in the wrong order or period.' },
    concept: { t: 'Conceptual misunderstanding', fix: 'The explanatory note on the topic', d: 'The facts were known but the relation between them was misjudged.' },
    histo: { t: 'Historian or work confused', fix: 'A drill on historians and their works', d: 'An argument, book or school was attributed to the wrong scholar.' },
    careless: { t: 'Misread or careless', fix: 'Practice in reading the stem closely', d: 'The question had been answered correctly before and was missed at speed.' },
    guess: { t: 'Guesswork', fix: 'Confidence calibration on this unit', d: 'The answer was a guess, so the material still has to be learned.' }
  };

  /* Which of the four dimensions a question belongs to: 0 recall, 1 chronology, 2 historiography, 3 previous papers */
  LN.dimOf = function (id, kind, unit) {
    var p = id.split('|')[0];
    if (p === 'y' || p === 'v') return 3;
    if (kind === 'ch' || /^(ec|ef|e2|ey|dn|dc|ry|lt)$/.test(p)) return 1;
    if (/^r[a-z0-9]*$/.test(p) || unit === 'H10' || /-src\|/.test(id) || p === 'sd') return 2;
    return 0;
  };
  /* Stage of difficulty by the thinking required, 1 to 5 */
  LN.stageOf = function (id, kind, q) {
    var x = J.X[id]; if (x && x.lvl) return x.lvl;
    if (q && q.lvl) return q.lvl;
    var p = id.split('|')[0];
    if (/^r[a-z0-9]*$/.test(p)) return kind === 'mt' || p === 'ry' ? 2 : 4;
    if (kind === 'ch') return 2;
    if (kind === 'st') return q && q.stmts && q.stmts.length > 3 ? 5 : 3;
    if (kind === 'ar' || kind === 's2') return 3;
    if (p === 'cp') return 4;
    if (kind === 'mt') return 2;
    return 1;
  };

  /* ---------- index over the attempt log ----------
     An attempt is [question id, day number, correct, option, seconds, confidence, answer changes, mode, unit, dimension, topic, stage] */
  var cache = null, cacheKey = '';
  function cell() { return { n: 0, ok: 0, w: 0, s: 0, last: 0, dims: [null, null, null, null] }; }
  function put(c, a, w) {
    var v = a[2] ? (a[5] === 1 ? 0.5 : 1) : 0;
    c.n++; if (a[2]) c.ok++; c.w += w; c.s += w * v; if (a[1] > c.last) c.last = a[1];
  }
  LN.index = function () {
    var S = J.S(), dn = D.num(), key = S.att.length + '|' + dn + '|' + (S.att.length ? S.att[S.att.length - 1][0] : '') + '|' + (S.savedAt && S.att.length === 6000 ? S.savedAt : '');
    if (cache && cacheKey === key) return cache;
    var ix = { topics: {}, units: {}, dims: [cell(), cell(), cell(), cell()], all: cell() };
    S.att.forEach(function (a) {
      var w = Math.pow(0.5, (dn - a[1]) / 45), u = a[8] || (a[0].slice(0, 2) === 'h|' && (J.topic(a[0].split('|')[1]) || {}).u) || '', t = a[10] || (a[0].slice(0, 2) === 'h|' ? a[0].split('|')[1] : ''), d = a[9] == null ? LN.dimOf(a[0], '', u) : a[9];
      [[ix.units, u], [ix.topics, t]].forEach(function (x) {
        if (!x[1]) return;
        var c = x[0][x[1]] || (x[0][x[1]] = cell());
        put(c, a, w); put(c.dims[d] || (c.dims[d] = cell()), a, w);
      });
      put(ix.dims[d], a, w); put(ix.all, a, w);
    });
    cache = ix; cacheKey = key; return ix;
  };
  /* Weighted accuracy with a prior of three attempts at chance level, so that two lucky answers do not read as mastery */
  function score(c) { return c && c.w ? (c.s + 3 * 0.25) / (c.w + 3) : 0; }
  function perf(c) {
    if (!c) return null;
    var tw = 0, ts = 0;
    c.dims.forEach(function (d, i) { if (d && d.n >= 3) { tw += LN.DIMS[i].w; ts += LN.DIMS[i].w * score(d); } });
    return tw ? ts / tw : c.n >= 3 ? score(c) : null;
  }
  LN.MIN = 5;                       // attempts needed before a band is shown
  LN.band = function (pct, n) { if (n < LN.MIN || pct == null) return 0; for (var i = 1; i < 5; i++) if (pct < LN.BANDS[i].to) return i; return 4; };

  /* Estimated present recall over everything studied in a topic (questions and cards), 0 to 1 */
  function retention(test) {
    var S = J.S(), n = 0, s = 0, id, r;
    for (id in S.q) if (test(id)) { r = J.qRecord(id); if (r[1]) { n++; s += J.recallNow(r[5], r[2]); } }
    for (id in S.cards) if (S.cards[id][2] && test(id)) { r = S.cards[id]; n++; s += J.recallNow(r[4] || 1, r[5] || D.num()); }
    return { n: n, v: n ? s / n : 0 };
  }
  LN.retention = function (topicId) { return retention(topicId ? function (id) { return id.split('|')[1] === topicId; } : function () { return true; }); };

  LN.topic = function (id) {
    var S = J.S(), st = S.topics[id] || {}, c = LN.index().topics[id], p = perf(c), n = c ? c.n : 0, ret = LN.retention(id);
    var study = [0, 0.4, 0.8, 1][st.st || 0], ev = Math.min(1, n / 10), rd = S.read[id];
    return {
      id: id, n: n, ok: c ? c.ok : 0, acc: n ? Math.round(c.ok / n * 100) : null,
      dims: LN.DIMS.map(function (d, i) { var x = c && c.dims[i]; return { n: x ? x.n : 0, v: x && x.n >= 3 ? Math.round(score(x) * 100) : null }; }),
      read: rd ? rd.p || 0 : (st.st >= 2 ? 100 : 0), notes: !!(S.notes[id] || Object.keys(S.hl[id] || {}).length), revs: st.revs || 0, teach: (S.teach[id] || []).length,
      ret: ret.n ? Math.round(ret.v * 100) : null, perf: p == null ? null : Math.round(p * 100), band: LN.band(p == null ? null : p * 100, n),
      all: Math.round(100 * (0.35 * study + 0.65 * ev * (p || 0) * (0.7 + 0.3 * ret.v)))
    };
  };
  LN.unit = function (uid) {
    var S = J.S(), c = LN.index().units[uid], p = perf(c), n = 0, ok = 0, ts = J.unitTopics(uid);
    for (var d in S.log) { var u = (S.log[d].u || {})[uid]; if (u) { n += u[0]; ok += u[1]; } }
    if (c && c.n > n) { n = c.n; ok = c.ok; }
    if (p == null && n >= 8) p = (ok + 0.75) / (n + 3);
    var done = ts.filter(function (t) { return (S.topics[t.id] || {}).st >= 2; }).length, all = ts.length ? ts.reduce(function (s, t) { return s + LN.topic(t.id).all; }, 0) / ts.length : 0;
    return { id: uid, n: n, ok: ok, acc: n ? Math.round(ok / n * 100) : null, perf: p == null ? null : Math.round(p * 100), band: LN.band(p == null ? null : p * 100, n), done: done, of: ts.length, cover: ts.length ? Math.round(done / ts.length * 100) : 0, all: Math.round(all), dims: LN.DIMS.map(function (x, i) { var y = c && c.dims[i]; return { n: y ? y.n : 0, v: y && y.n >= 3 ? Math.round(score(y) * 100) : null }; }) };
  };
  LN.strand = function (s) {
    var us = s.units.filter(function (u) { return J.unit(u); }).map(LN.unit), of = 0, done = 0, n = 0, ok = 0;
    us.forEach(function (u) { of += u.of; done += u.done; n += u.n; ok += u.ok; });
    return { of: of, done: done, cover: of ? Math.round(done / of * 100) : 0, n: n, acc: n ? Math.round(ok / n * 100) : null, units: us };
  };

  /* Weak areas are named only where at least eight attempts support the judgement */
  LN.weak = function (k) {
    var out = [];
    J.topics.forEach(function (t) { var m = LN.index().topics[t.id]; if (m && m.n >= 8) { var p = perf(m) * 100; if (p < 70) out.push({ topic: t.id, unit: t.u, t: t.t, p: Math.round(p), n: m.n }); } });
    var seen = {}; out.forEach(function (x) { seen[x.unit] = 1; });
    J.units.forEach(function (u) { var m = LN.unit(u.id); if (!seen[u.id] && m.n >= 8 && m.perf != null && m.perf < 70) out.push({ unit: u.id, t: J.unitLabel(u, 1), p: m.perf, n: m.n }); });
    return out.sort(function (a, b) { return a.p - b.p; }).slice(0, k || 5);
  };

  /* ---------- activity ---------- */
  LN.days = function (n, end) {
    var S = J.S(), out = [], e = end || D.today();
    for (var i = n - 1; i >= 0; i--) { var d = D.add(e, -i), l = S.log[d]; out.push({ d: d, q: l ? l.q : 0, c: l ? l.c : 0, min: J.minutesOn(d), cards: l ? l.cards : 0, rev: l ? l.revised : 0, learned: l ? (l.learned || []).length : 0, on: !!(l && (l.q || l.min || l.cards || l.revised || (l.learned || []).length || l.vid || (l.act && Object.keys(l.act).length))) }); }
    return out;
  };
  LN.span = function (n, end) {
    var t = { q: 0, c: 0, min: 0, cards: 0, rev: 0, learned: 0, days: 0 };
    LN.days(n, end).forEach(function (x) { t.q += x.q; t.c += x.c; t.min += x.min; t.cards += x.cards; t.rev += x.rev; t.learned += x.learned; if (x.on) t.days++; });
    t.acc = t.q ? Math.round(t.c / t.q * 100) : null; return t;
  };

  /* ---------- confidence and time ---------- */
  LN.calibration = function (from) {
    var b = [0, 1, 2, 3].map(function () { return { n: 0, ok: 0 }; });
    J.S().att.forEach(function (a) { if (from && a[1] < from) return; b[a[5] || 0].n++; if (a[2]) b[a[5] || 0].ok++; });
    b.forEach(function (x) { x.p = x.n ? Math.round(x.ok / x.n * 100) : null; });
    return { by: b, stated: b[1].n + b[2].n + b[3].n };
  };
  LN.times = function (from) {
    var r = { n: 0, s: 0, okN: 0, okS: 0, noN: 0, noS: 0, slow: 0, fast: 0, chg: 0, chgOk: 0, units: {}, modes: {} };
    J.S().att.forEach(function (a) {
      if (!(a[4] > 0) || (from && a[1] < from)) return;
      var t = Math.min(a[4], 600); r.n++; r.s += t;
      if (a[2]) { r.okN++; r.okS += t; } else { r.noN++; r.noS += t; }
      if (t > 90) r.slow++; if (t < 10) r.fast++;
      if (a[6]) { r.chg++; if (a[2]) r.chgOk++; }
      var u = a[8] || ''; if (u) { var x = r.units[u] || (r.units[u] = [0, 0]); x[0]++; x[1] += t; }
      var m = r.modes[a[7] || 'p'] || (r.modes[a[7] || 'p'] = [0, 0]); m[0]++; m[1] += t;
    });
    r.avg = r.n ? r.s / r.n : 0; r.avgOk = r.okN ? r.okS / r.okN : 0; r.avgNo = r.noN ? r.noS / r.noN : 0; return r;
  };

  /* ---------- preparation indicator ---------- */
  LN.readiness = function () {
    var S = J.S(), h1 = 0, d1 = 0, h2 = 0, d2 = 0;
    J.topics.forEach(function (t) { var st = (S.topics[t.id] || {}).st >= 2; if (t.u.charAt(0) === 'P') { h1 += t.h; if (st) d1 += t.h; } else if (t.u.charAt(0) === 'H') { h2 += t.h; if (st) d2 += t.h; } });
    var core = J.units.filter(function (u) { return /^[HP]/.test(u.id); }), mast = 0;
    core.forEach(function (u) { var m = LN.unit(u.id); mast += (m.perf || 0) * Math.min(1, m.n / 40) * (u.paper === 1 ? 1 : 2); });
    mast = mast / core.reduce(function (s, u) { return s + (u.paper === 1 ? 1 : 2); }, 0);
    var m30 = LN.span(30), m28 = LN.span(28), tm = LN.times(D.num() - 60), ret = LN.retention(), total = J.totalQ(), learned = J.learnedCount();
    var parts = [
      { t: 'Coverage of the syllabus', w: 25, v: Math.round(100 * ((h1 ? d1 / h1 : 0) + 2 * (h2 ? d2 / h2 : 0)) / 3), d: 'Hours of topics studied, with Paper 2 counted twice as heavily as Paper 1, as in the examination.' },
      { t: 'Mastery of units', w: 25, v: Math.round(mast), d: 'Weighted accuracy in each unit, discounted until forty questions have been attempted in it.' },
      { t: 'Accuracy, last 30 days', w: 20, v: m30.q >= 30 ? m30.acc : 0, d: 'Counted once thirty questions have been answered in the period.' },
      { t: 'Estimated retention', w: 15, v: ret.n >= 20 ? Math.round(ret.v * 100) : 0, d: 'Present recall estimated from the revision schedule, counted from twenty items.' },
      { t: 'Consistency, last 28 days', w: 7.5, v: Math.min(100, Math.round(m28.days / 24 * 100)), d: 'Active days, with four rest days allowed.' },
      { t: 'Pace', w: 7.5, v: tm.n >= 30 ? Math.round(100 * Math.min(1, 72 / Math.max(30, tm.avg))) : 0, d: 'Average time per question against the 72 seconds the examination allows.' }
    ];
    var need = []; if (total < 100) need.push(100 - total + ' more questions'); if (learned < 10) need.push(10 - learned + ' more topics studied');
    return { parts: parts, v: Math.round(parts.reduce(function (s, p) { return s + p.v * p.w; }, 0) / 100), enough: !need.length, need: need };
  };

  /* ---------- error notebook ----------
     The cause of an error is inferred from the format, the stated confidence and the time taken. It is a suggestion:
     the reader confirms or corrects it, and a correction is never overwritten. */
  LN.inferError = function (id, kind, dim, conf, sec, before) {
    if (conf === 1) return 'guess';
    if (before && before.ok && sec && sec < 12) return 'careless';
    if (dim === 1) return 'chron';
    if (dim === 2) return 'histo';
    if (/^(ar|s2|st|ma)$/.test(kind || '')) return 'concept';
    return 'fact';
  };
  J.on('answer', function (a) {
    var S = J.S(), e = S.err[a.id], dn = D.num();
    if (!a.ok) {
      if (!e) e = S.err[a.id] = { n: 0 };
      e.n++; e.last = dn; e.res = 0; e.okd = []; e.p = a.pick; e.c = a.conf;
      if (e.by !== 'reader') { e.t = LN.inferError(a.id, a.kind, a.dim, a.conf, a.sec, a.before); e.by = 'inferred'; }
      e.u = a.unit || e.u; e.tp = a.topic || e.tp;
    } else if (e && !e.res) {              // closed after correct answers on two later days
      e.okd = e.okd || []; if (dn > e.last && e.okd.indexOf(dn) < 0) e.okd.push(dn);
      if (e.okd.length >= 2) e.res = dn;
    }
  });
  LN.errors = function (open) { var S = J.S(), out = []; for (var id in S.err) if (!open || !S.err[id].res) out.push(id); return out.sort(function (a, b) { return (S.err[b].last || 0) - (S.err[a].last || 0); }); };

  /* Stage of the adaptive sequence a reader has reached in a unit: a stage is passed with 75 per cent over the last eight attempts at it */
  LN.stage = function (uid) {
    var by = {};
    J.S().att.forEach(function (a) { if (uid && a[8] !== uid) return; var l = a[11] || 1; (by[l] = by[l] || []).push(a[2]); });
    for (var l = 1; l < 5; l++) { var x = (by[l] || []).slice(-8); if (x.length < 6 || x.reduce(function (s, v) { return s + v; }, 0) / x.length < 0.75) return l; }
    return 5;
  };
  /* Order a set so that neighbouring questions come from different topics or units */
  LN.interleave = function (ids, keyOf) {
    var g = {}, order = []; ids.forEach(function (id) { var k = keyOf(id) || ''; if (!g[k]) { g[k] = []; order.push(k); } g[k].push(id); });
    var out = []; while (out.length < ids.length) { order.sort(function (a, b) { return g[b].length - g[a].length; }); for (var i = 0; i < order.length; i++) if (g[order[i]].length) out.push(g[order[i]].shift()); }
    return out;
  };
})(window.JRF);
