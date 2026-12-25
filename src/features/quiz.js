/* Question sets: the question card, guided practice with stated confidence, results, the set builder and saved questions.
   Timed papers use the same card; their screen is in exam.js. */
(function (J) {
  'use strict';
  var U = J.UI, h = U.h, G = J.G, LN = J.learner, D = J.date, QZ = (J.QZ = {});
  var CONFKEY = { g: 1, u: 2, c: 3 };
  var EST = { mcq: 45, mt: 75, ch: 75, st: 80, s2: 65, ar: 65, math: 90, di: 90, cp: 75, bk: 45 };
  var PRI = ['Not yet attempted', 'Lower', 'Moderate', 'High', 'Very high'];

  /* ---------- what is known about a question ---------- */
  QZ.priority = function (id) {
    var r = J.qRecord(id); if (!r || !r[0]) return 0;
    if (!r[3]) return r[7] === 3 ? 4 : 3;                  // last answer wrong: a certain error is a misconception
    return r[7] === 1 ? 3 : r[7] === 2 || r[6] ? 2 : 1;
  };
  QZ.meta = function (q) {
    var lvl = LN.stageOf(q.id, q.k, q), prov = G.provenance(q.id), u = J.unit(q.u);
    return { paper: u.paper, unit: J.unitLabel(q.u, 1), topic: q.topic && J.topic(q.topic) ? J.topic(q.topic).t : '', format: G.KIND_NAME[q.k] || 'Single answer', lvl: lvl, cog: LN.COG[lvl], stage: LN.STAGES[lvl], prov: prov, sec: EST[q.k] || 60, src: q.src || '', review: QZ.review(q.id), priority: PRI[QZ.priority(q.id)] };
  };
  QZ.review = function (id) {
    if (J.S().reports.some(function (r) { return r.ref === id && !r.closed; })) return 'Correction pending: you have reported this question';
    var p = G.provenance(id), v = id.slice(0, 2) === 'v|' ? G.get(id) : null; if (v) return J.papers.keyText(v);
    return p === 'official' ? 'Imported by you; compare it with the official answer key' : p === 'own' ? 'Drawn from a book on this device; not reviewed' : 'Automated checks passed; awaiting academic review';
  };
  /* One line that identifies a question in a list: the stem, or its first statement when the stem only introduces them */
  QZ.head = function (q, n) { var l = q.q.split('\n'), t = /:\s*$/.test(l[0]) && l[1] ? l[1] : l[0]; n = n || 120; return t.length > n ? t.slice(0, n).replace(/\s+\S*$/, '') + '\u2026' : t; };
  QZ.est = function (ids) { return ids.reduce(function (s, id) { var b = kindOf(id); return s + (EST[b] || 60); }, 0) / 60; };
  var kindIx = null;
  function kindOf(id) { if (!kindIx) { kindIx = {}; G.bank().concat(J.papers ? J.papers.bank() : []).forEach(function (b) { kindIx[b[0]] = b[2]; }); } return kindIx[id] || (G.get(id) || {}).k || 'mcq'; }
  QZ.kindOf = kindOf;

  /* ---------- selecting questions ----------
     f: { units, kinds, lvl: [stages], topic, prov: '' | 'editorial' | 'generated' | 'official', src: 'all' | 'unseen' | 'mistakes' | 'learned' | 'due' | 'weak' | 'marked' | 'guess' } */
  function setOf(a) { if (!a || !a.length) return null; var o = {}; a.forEach(function (x) { o[x] = 1; }); return o; }
  QZ.pool = function (f) {
    if (f.src === 'mistakes' && !(f.lvl || []).length && !f.topic && !f.prov) return G.pool(f);     // includes questions later removed as repeats
    var S = J.S(), dn = D.num(), B = f.prov === 'official' ? J.pyqBank().concat(J.papers ? J.papers.bank() : []) : G.bank(), us = setOf(f.units), ks = setOf(f.kinds), lv = setOf(f.lvl), M = S.marks, lu = null, wk = null, src = f.src || 'all', out = [];
    if (src === 'hand') { src = 'all'; f = Object.assign({}, f, { prov: 'editorial' }); }
    if (src === 'learned') lu = setOf(J.learnedUnits()) || {};
    if (src === 'weak') { wk = { t: {}, u: {} }; LN.weak(8).forEach(function (w) { if (w.topic) wk.t[w.topic] = 1; else wk.u[w.unit] = 1; }); }
    for (var i = 0; i < B.length; i++) {
      var b = B[i], id = b[0], r;
      if (us && !us[b[1]]) continue;
      if (ks && !ks[b[2]]) continue;
      if (f.prov && G.provenance(id) !== f.prov) continue;
      if (lv && !lv[LN.stageOf(id, b[2])]) continue;
      if (f.topic && G.topicOf(id) !== f.topic) continue;
      if (lu && !lu[b[1]]) continue;
      if (wk && !wk.u[b[1]] && !wk.t[G.topicOf(id)]) continue;
      if (src !== 'all' && src !== 'learned' && src !== 'weak') {
        r = S.q[id];
        if (src === 'unseen' && r) continue;
        if (src === 'mistakes' && !(r && r[0] > r[1])) continue;
        if (src === 'due' && !(r && r[4] && r[4] <= dn)) continue;
        if (src === 'guess' && !(r && (r[7] === 1 || r[7] === 2))) continue;
        if (src === 'marked' && !(M.fav[id] || M.rev[id] || M.later[id])) continue;
      }
      out.push(id);
    }
    return out;
  };
  QZ.order = function (ids, how) {
    if (how === 'rising') return ids.map(function (id, i) { return [LN.stageOf(id, kindOf(id)), i, id]; }).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }).map(function (x) { return x[2]; });
    if (how === 'interleaved') return LN.interleave(ids, function (id) { return G.topicOf(id) || G.unitOf(id); });
    return ids;
  };

  /* ---------- starting a set ---------- */
  J.startQuiz = function (o) {
    var ids = (o.ids || []).filter(Boolean);
    if (!ids.length) { U.toast(o.none || 'No question matches these choices yet. Widen the units or formats and try again.'); return; }
    if (J.papers && J.papers.missing(ids).length) { J.papers.need(ids).then(function () { J.startQuiz(o); }, function (e) { U.toast(e.message, 6000); }); return; }
    var test = o.mode === 'test';
    J.session = { ids: ids, title: o.title || 'Practice', mode: test ? 'test' : 'practice', i: 0, ans: [], conf: [], sec: [], chg: [], struck: {}, marked: {}, seen: {}, recorded: {}, start: Date.now(), limit: o.limit || (test ? Math.round(ids.length * 72) : 0), used: 0, topic: o.topic, mock: o.mock || '', paper: o.paper || '', ev: o.ev || 0, mk: o.mk || 2, neg: o.neg || 0, diag: o.diag || null, adaptive: o.adaptive || null, retest: o.retest || '', origin: (location.hash || '#practice').replace(/^#quiz$/, '#practice') };
    if (test && J.S().exam && J.S().exam.ids && !o.replace) {
      U.confirm('Replace the paper in progress?', 'A timed paper is already open with ' + U.mins(J.S().exam.left / 60) + ' left. Starting this one discards it.', 'Start the new paper', function () { J.S().exam = null; J.save(); U.go('quiz'); }, true);
      return;
    }
    U.go('quiz');
  };
  /* A sequence that climbs one stage of difficulty after two correct answers and steps back after an error */
  J.startAdaptive = function (uid) {
    var st = LN.stage(uid), id = nextAdaptive({ unit: uid, stage: st, used: {} });
    if (!id) { U.toast('There are not enough questions for an adaptive sequence in this unit.'); return; }
    J.startQuiz({ ids: [id], title: 'Adaptive sequence: ' + (uid ? J.unitLabel(uid, 1) : 'all units studied'), adaptive: { unit: uid || '', stage: st, run: 0, miss: 0, len: 15, path: [st] } });
  };
  function nextAdaptive(a, s) {
    var used = {}, S = J.S(), us = a.unit ? [a.unit] : J.learnedUnits(), d, l, p; if (s) s.ids.forEach(function (x) { used[x] = 1; });
    for (d = 0; d < 5; d++) for (var k = 0; k < 2; k++) {         // the wanted stage first, then its neighbours
      l = a.stage + (k ? -d : d); if (l < 1 || l > 5 || (k && !d)) continue;
      p = QZ.pool({ units: us, lvl: [l] }).filter(function (x) { return !used[x]; });
      if (!p.length) continue;
      var fresh = p.filter(function (x) { return !S.q[x]; }), hand = fresh.filter(function (x) { return G.provenance(x) === 'editorial'; });
      return G.sample(hand.length > 2 ? hand : fresh.length ? fresh : p, 1)[0];
    }
    return null;
  }

  /* ---------- the question card ----------
     o: { n, picked, reveal, struck, onPick, onStrike, bare } */
  QZ.body = function (q) {
    var out = [];
    if (q.passage) out.push(h('details', { class: 'fold', open: true }, h('summary', null, 'Passage: ' + q.passage.t), h('div', { class: 'in' }, q.passage.text ? h('div', { class: 'passage', tabindex: '0' }, q.passage.text) : null, q.passage.grid ? U.table(q.passage.grid.head, q.passage.grid.rows) : null)));
    out.push(h('div', { class: 'qtext', 'data-pid': 'q' }, q.q));
    if (q.table) out.push(h('div', { class: 'match' },
      h('div', { class: 'mcol' }, h('div', { class: 'h' }, 'List I' + (q.table.h[0] ? ': ' + q.table.h[0] : '')), q.table.l.map(function (x) { return h('div', null, x); })),
      h('div', { class: 'mcol' }, h('div', { class: 'h' }, 'List II' + (q.table.h[1] ? ': ' + q.table.h[1] : '')), q.table.r.map(function (x) { return h('div', null, x); }))),
    h('p', { class: 'small muted' }, 'Choose the correct answer from the options given below:'));
    if (q.grid) out.push(U.table(q.grid.head, q.grid.rows));
    return out;
  };
  J.renderQ = function (q, o) {
    o = o || {};
    var m = QZ.meta(q), box = h('div', { class: 'qcard' }), struck = o.struck || {};
    if (!o.bare) {
      var like = J.pyqMatches ? J.pyqMatches(q) : null;
      box.appendChild(h('div', { class: 'qmeta' }, h('span', { class: 'pill accent wrapok' }, m.unit), h('span', { class: 'pill' }, m.format), h('span', { class: 'pill line', title: 'Stage ' + m.lvl + ' of 5: ' + m.stage }, m.cog), h('span', { class: 'pill ' + (m.prov === 'generated' ? 'line' : 'copper') }, G.PROV[m.prov]),
        like && like.length ? h('span', { class: 'pill warn wrapok', title: 'Shares its wording or its subjects with papers you imported' }, 'Resembles ' + U.list(like.slice(0, 3).map(function (x) { return x.year; }))) : null));
    }
    U.add(box, QZ.body(q));
    var why = o.reveal ? J.why(q) : null, opts = h('div', { class: 'opts', role: 'group', 'aria-label': 'Options' });
    q.o.forEach(function (t, k) {
      var cls = 'opt' + (o.picked === k ? ' sel' : '') + (struck[k] && !o.reveal ? ' struck' : '');
      if (o.reveal && q.a != null) cls = 'opt' + (k === q.a ? ' right' : o.picked === k ? ' wrong' : '');
      var b = h('button', { class: cls, disabled: o.reveal ? true : null, 'aria-pressed': o.reveal ? null : String(o.picked === k), onclick: function () { if (o.onPick) o.onPick(k); } }, h('span', { class: 'k' }, String(k + 1)), h('span', null, t),
        o.reveal && k === q.a ? h('span', { class: 'tag' }, 'Correct answer') : o.reveal && o.picked === k ? h('span', { class: 'tag' }, 'Your answer') : null);
      opts.appendChild(o.onStrike && !o.reveal ? h('div', { class: 'optline' }, b, h('button', { class: 'iconbtn', title: (struck[k] ? 'Restore' : 'Rule out') + ' option ' + (k + 1), 'aria-label': (struck[k] ? 'Restore' : 'Rule out') + ' option ' + (k + 1), 'aria-pressed': String(!!struck[k]), onclick: function () { o.onStrike(k); } }, U.icon(struck[k] ? 'reset' : 'strike', 18))) : b);
    });
    box.appendChild(opts);
    if (o.reveal) box.appendChild(QZ.explain(q, o, why));
    return box;
  };

  /* ---------- the explanation ---------- */
  QZ.explain = function (q, o, why) {
    why = why || J.why(q); o = o || {};
    var ok = o.picked === q.a, S = J.S(), m = QZ.meta(q), verdict, note = '';
    if (q.a == null) { verdict = 'No answer key is saved for this question'; note = q.paper ? 'The question cannot be scored until its key has been found.' : 'Compare your choice with the official key. You can record the key under Import and analyse papers, after which the question can be scored.'; }
    else if (o.picked == null) verdict = 'Not answered. The answer is (' + (q.a + 1) + ')';
    else verdict = ok ? 'Correct' : 'The answer is (' + (q.a + 1) + '), not (' + (o.picked + 1) + ')';
    if (o.picked != null && q.a != null && o.conf) {
      if (!ok && o.conf === 3) note = 'You were certain of this answer, which points to a misconception rather than a gap. It returns tomorrow with the highest priority.';
      else if (!ok) note = 'It returns tomorrow and then at widening intervals.';
      else if (o.conf === 1) note = 'The choice was right, but you described it as a guess, so it stays in the revision queue.';
      else if (o.conf === 2) note = 'Right, though you were unsure. It will be asked once more in a few days.';
    }
    var box = h('div', { class: 'explain ' + (q.a == null ? '' : ok ? 'ok' : 'no') });
    box.appendChild(h('p', { class: 'verdict', role: 'status' }, verdict));
    if (note) box.appendChild(h('p', { class: 'small muted' }, note));
    if (q.paper) box.appendChild(h('p', { class: 'small' }, q.src + '. ' + J.papers.keyText(q) + (q.note ? ' ' + q.note : '')));
    if (why.ex) { var ex = U.mdEl('p', why.ex, { 'data-pid': 'e' }); box.appendChild(h('div', { class: 'prose' }, U.withCites(ex, why.src))); }
    else if (q.a != null) box.appendChild(h('p', { class: 'muted' }, 'A written explanation for this question has not been added yet. The topic note linked below covers the subject.'));
    if (why.st) box.appendChild(h('div', { class: 'stack' }, h('b', null, 'Each statement'), h('dl', { class: 'whynot' }, why.st.map(function (t, i) { return h('div', null, h('dt', null, q.k === 's2' ? J.ROMAN[i] : J.LETTERS[i]), U.mdEl('dd', t)); }))));
    if (why.w && why.w.some(Boolean)) box.appendChild(h('div', { class: 'stack' }, h('b', null, 'Why the other options fail'), h('dl', { class: 'whynot' }, why.w.map(function (t, i) { return t && i !== q.a ? h('div', null, h('dt', null, '(' + (i + 1) + ')'), U.mdEl('dd', t)) : null; }))));
    if (why.trap) box.appendChild(h('div', { class: 'stack' }, h('b', null, 'Common misconception'), U.mdEl('p', why.trap)));
    if (why.src && why.src.length) box.appendChild(h('p', { class: 'small' }, h('b', null, 'Read further: '), why.src.map(function (r, i) { return [i ? '; ' : '', h('button', { class: 'linkish', onclick: function () { U.citePop(r); } }, srcName(r))]; })));
    var links = h('div', { class: 'row' });
    if (q.topic && J.topic(q.topic)) links.appendChild(h('a', { class: 'btn small', href: '#learn-' + q.topic }, 'Open the topic: ' + J.topic(q.topic).t));
    if (o.onMore) links.appendChild(h('button', { class: 'btn small', onclick: o.onMore }, 'Add three related questions'));
    if (links.children.length) box.appendChild(links);
    box.appendChild(U.fold('Question record', U.table(['Field', 'Entry'], [['Identifier', q.id], ['Paper and unit', 'Paper ' + m.paper + ', ' + m.unit], m.topic ? ['Topic', m.topic] : null, ['Format', m.format], ['Thinking required', m.cog + ' (stage ' + m.lvl + ' of 5, ' + m.stage.toLowerCase() + ')'], ['Expected time', m.sec + ' seconds'], ['Origin', G.PROV[m.prov]], ['Drawn from', m.src || 'Not recorded'], ['Review state', m.review], ['Priority for revision', m.priority], ['Content edition', J.BRAND.edition]].filter(Boolean)), false));
    return box;
  };
  function srcName(r) { var x = U.sourceOf(r); return x ? (x.author ? x.author.split(',')[0] + ', ' : '') + x.title : 'Open the source'; }

  /* ---------- tools attached to every question ---------- */
  QZ.tools = function (q, redraw) {
    var S = J.S(), M = S.marks, id = q.id, box = h('div', { class: 'qtools', role: 'toolbar', 'aria-label': 'Question tools' });
    function tgl(map, on, off, ic, msg, after) {
      var is = !!M[map][id];
      return h('button', { class: 'btn small ' + (is ? 'on' : 'ghost'), 'aria-pressed': String(is), onclick: function () { if (is) delete M[map][id]; else M[map][id] = D.num(); if (after) after(!is); J.save(); U.toast(is ? 'Removed' : msg); redraw(); } }, U.icon(ic, 17), is ? off : on);
    }
    U.add(box, [
      tgl('fav', 'Bookmark', 'Bookmarked', 'bookmark', 'Bookmarked. The question is kept in your revision vault'),
      tgl('rev', 'Revise', 'In revision', 'repeat', 'Added to tomorrow\u2019s revision', function (on) { if (on) { var r = J.qRecord(id); if (r) r[4] = D.num() + 1; } }),
      h('button', { class: 'btn small ' + (M.note[id] ? 'on' : 'ghost'), onclick: function () { noteBox(q, redraw); } }, U.icon('note', 17), M.note[id] ? 'Edit note' : 'Note'),
      h('button', { class: 'btn small ghost', onclick: function () { more(q, redraw); } }, U.icon('list', 17), 'More')
    ]);
    return box;
  };
  function noteBox(q, redraw) {
    var M = J.S().marks, ta = h('textarea', { class: 'input', style: { minHeight: '130px' }, 'aria-label': 'Your note' }); ta.value = M.note[q.id] || '';
    var m = U.modal([h('h2', null, 'Note on this question'), ta, h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: function () { var v = ta.value.trim(); if (v) M.note[q.id] = v; else delete M.note[q.id]; J.save(); m.close(); U.toast(v ? 'Note saved' : 'Note removed'); redraw(); } }, 'Save note'), h('button', { class: 'btn', onclick: function () { m.close(); } }, 'Cancel'))]);
  }
  function more(q, redraw) {
    var S = J.S(), M = S.marks, id = q.id, m;
    function item(label, text, run) { return h('li', null, h('div', null, h('b', null, label), h('div', { class: 'small muted' }, text)), h('button', { class: 'btn small', onclick: run }, 'Choose')); }
    function flip(map, on, off) { var is = !!M[map][id]; if (is) delete M[map][id]; else M[map][id] = D.num(); J.save(); m.close(); U.toast(is ? off : on); redraw(); }
    m = U.modal([h('div', { class: 'row between' }, h('h2', null, 'More for this question'), U.closeBtn(function () { m.close(); })),
      h('ul', { class: 'linklist' },
        item(M.later[id] ? 'Remove from attempt later' : 'Attempt again later', 'Kept in Saved questions until you return to it.', function () { flip('later', 'Saved to attempt later', 'Removed'); }),
        item('Add to a collection', 'Group questions under a name of your own.', function () { m.close(); collect(q, redraw); }),
        item('Make a flashcard', 'The question and its answer enter your card deck, and you can edit both.', function () { m.close(); toCard(q); }),
        item(M.amb[id] ? 'Remove the ambiguity flag' : 'Flag as ambiguous', 'Records that more than one option seemed defensible.', function () { flip('amb', 'Flagged as ambiguous', 'Flag removed'); }),
        item('Report an academic error', 'A wrong date, attribution, key or explanation.', function () { m.close(); U.report('question', id, q.q.split('\n')[0].slice(0, 120), redraw); }))], { label: 'More for this question' });
  }
  function collect(q, redraw) {
    var C = J.S().marks.col, names = Object.keys(C), inp = h('input', { class: 'input', maxlength: '60', placeholder: 'For example, land revenue', 'aria-label': 'Name of a new collection' });
    function put(n) { n = n.trim(); if (!n) return; C[n] = C[n] || []; if (C[n].indexOf(q.id) < 0) C[n].push(q.id); J.save(); m.close(); U.toast('Added to ' + n); redraw(); }
    var m = U.modal([h('h2', null, 'Add to a collection'), names.length ? h('div', { class: 'togglechips' }, names.map(function (n) { return h('button', { onclick: function () { put(n); } }, n + ' (' + C[n].length + ')'); })) : null, h('label', { class: 'field' }, 'New collection', inp), h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: function () { put(inp.value); } }, 'Create and add'), h('button', { class: 'btn', onclick: function () { m.close(); } }, 'Cancel'))]);
  }
  function toCard(q) {
    var S = J.S(), own = S.own || (S.own = {}), cur = own[q.id] || { f: q.k === 'mcq' ? q.q : q.q.replace(/\nChoose the correct answer.*$/, ''), b: q.a == null ? '' : q.o[q.a] };
    var f = h('textarea', { class: 'input', style: { minHeight: '110px' } }), b = h('textarea', { class: 'input', style: { minHeight: '80px' } }); f.value = cur.f; b.value = cur.b;
    var m = U.modal([h('h2', null, 'Flashcard'), h('label', { class: 'field' }, 'Front', f), h('label', { class: 'field' }, 'Back', b), h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: function () { if (!f.value.trim() || !b.value.trim()) { U.toast('Both sides need some text'); return; } own[q.id] = { f: f.value.trim(), b: b.value.trim(), u: q.u }; if (!S.cards['q|' + q.id]) S.cards['q|' + q.id] = [0, D.num(), 0, 0]; J.save(); m.close(); U.toast('Added to your flashcards'); } }, 'Save card'), h('button', { class: 'btn', onclick: function () { m.close(); } }, 'Cancel'))]);
  }

  /* ---------- running a set ---------- */
  J.V.quiz = function (root) {
    var s = J.session, S = J.S();
    if (!s && S.sess && S.sess.ids) s = J.session = Object.assign({ ans: [], conf: [], sec: [], chg: [], struck: {}, marked: {}, seen: {}, recorded: {} }, S.sess);
    if (!s && S.exam && S.exam.ids) { J.resumeExam(); s = J.session; }
    if (!s) { U.go('practice'); return; }
    if (s.done) { QZ.results(root, s); return; }
    if (s.mode === 'test') { J.examView(root, s); return; }
    U.crumbs([[s.title]]);
    var head = h('div', { class: 'stack' }), body = h('div', { class: 'quizbody' }), foot = h('div', { class: 'quizfoot row between' });
    U.add(root, [head, body, foot]);
    var t0 = Date.now(), shown = null, unsel = null, askConf = S.prefs.confidence !== false;
    function bank() { if (s.recorded[s.i] || document.hidden || !t0) return; s.sec[s.i] = (s.sec[s.i] || 0) + (Date.now() - t0) / 1000; t0 = Date.now(); }
    function vis() { if (document.hidden) { if (!s.recorded[s.i] && t0) s.sec[s.i] = (s.sec[s.i] || 0) + (Date.now() - t0) / 1000; t0 = 0; } else t0 = Date.now(); }
    document.addEventListener('visibilitychange', vis);
    document.addEventListener('keydown', onKey);
    U.cleanup = function () { document.removeEventListener('keydown', onKey); document.removeEventListener('visibilitychange', vis); if (unsel) unsel(); keep(); };
    function keep() { if (s.done) S.sess = null; else S.sess = { ids: s.ids, title: s.title, mode: 'practice', i: s.i, ans: s.ans, conf: s.conf, sec: s.sec, chg: s.chg, recorded: s.recorded, start: s.start, topic: s.topic, adaptive: s.adaptive, origin: s.origin }; J.save(); }
    function onKey(e) {
      if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('.scrim') || (e.target.closest && e.target.closest('input, textarea, select'))) return;
      var q = G.get(s.ids[s.i]), done = s.recorded[s.i], k = e.key.toLowerCase();
      if (/^[1-4]$/.test(k) && !done && q && +k <= q.o.length) { e.preventDefault(); pick(+k - 1); }
      else if (CONFKEY[k] && !done && s.ans[s.i] != null) { e.preventDefault(); check(CONFKEY[k]); }
      else if ((k === 'enter' || k === 'arrowright') && !(e.target.closest && e.target.closest('button, a, summary') && k === 'enter')) { if (done) { e.preventDefault(); next(); } else if (s.ans[s.i] != null) { e.preventDefault(); check(0); } }
    }
    function pick(k) {
      if (s.recorded[s.i]) return;
      if (s.ans[s.i] != null && s.ans[s.i] !== k) s.chg[s.i] = (s.chg[s.i] || 0) + 1;
      s.ans[s.i] = k;
      if (!askConf) { check(0); return; }
      draw('conf');
    }
    function check(conf) {
      var q = G.get(s.ids[s.i]), ok = s.ans[s.i] === q.a; bank();
      s.conf[s.i] = conf; s.recorded[s.i] = 1;
      if (q.a != null) {
        J.recordAnswer(q.id, ok, q.u, q.k, { pick: s.ans[s.i], sec: s.sec[s.i], conf: conf, chg: s.chg[s.i] || 0, mode: s.adaptive ? 'a' : 'p', topic: q.topic || G.topicOf(q.id), lvl: LN.stageOf(q.id, q.k, q) });
        U.sound(ok ? 'good' : 'bad');
      }
      if (s.adaptive) climb(ok);
      keep(); draw('next');
    }
    function climb(ok) {
      var a = s.adaptive;
      if (ok) { a.run++; a.miss = 0; if (a.run >= 2 && a.stage < 5) { a.stage++; a.run = 0; } } else { a.miss++; a.run = 0; if (a.stage > 1) a.stage--; }
      if (s.ids.length < a.len && s.i === s.ids.length - 1) { var id = nextAdaptive(a, s); if (id) { s.ids.push(id); a.path.push(a.stage); } }
    }
    function next() { if (s.i < s.ids.length - 1) { s.i++; t0 = Date.now(); keep(); draw('q'); window.scrollTo(0, 0); } else finish(); }
    function skip() { bank(); if (s.adaptive && s.i === s.ids.length - 1 && s.ids.length < s.adaptive.len) { var id = nextAdaptive(s.adaptive, s); if (id) { s.ids.push(id); s.adaptive.path.push(s.adaptive.stage); } } next(); }
    function finish() { s.done = true; s.end = Date.now(); S.sess = null; J.save(true); root.innerHTML = ''; if (U.cleanup) { document.removeEventListener('keydown', onKey); document.removeEventListener('visibilitychange', vis); if (unsel) unsel(); U.cleanup = null; } U.route(); }
    function moreLike() { var used = {}; s.ids.forEach(function (x) { used[x] = 1; }); var add = G.related(s.ids[s.i], 3, used); if (!add.length) { U.toast('No related question is left in the repository'); return; } s.ids = s.ids.slice(0, s.i + 1).concat(add, s.ids.slice(s.i + 1)); keep(); U.toast(U.n(add.length, 'related question') + ' added after this one'); draw(); }
    function draw(focus) {
      if (unsel) { unsel(); unsel = null; }
      head.innerHTML = ''; body.innerHTML = ''; foot.innerHTML = '';
      var q = G.get(s.ids[s.i]), done = s.recorded[s.i], total = s.adaptive ? s.adaptive.len : s.ids.length, n = Object.keys(s.recorded).length;
      if (!q) { s.recorded[s.i] = 1; next(); return; }
      U.add(head, [h('div', { class: 'row between' }, h('h1', { class: 'qtitle' }, s.title), h('span', { class: 'muted num' }, 'Question ' + (s.i + 1) + ' of ' + total)), U.bar(U.pct(n, total), 'thin', n + ' of ' + total + ' answered')]);
      if (s.adaptive) head.appendChild(h('p', { class: 'small muted' }, 'Stage ' + s.adaptive.path[s.i] + ' of 5: ' + LN.STAGES[s.adaptive.path[s.i]].toLowerCase() + '. Two correct answers in succession raise the stage, and an error lowers it.'));
      var card = J.renderQ(q, { picked: s.ans[s.i], conf: s.conf[s.i], reveal: !!done, struck: s.struck[s.i], onPick: pick, onMore: s.adaptive ? null : moreLike, onStrike: function (k) { var x = s.struck[s.i] = s.struck[s.i] || {}; if (x[k]) delete x[k]; else x[k] = 1; draw(); } });
      body.appendChild(card);
      if (!done && s.ans[s.i] != null) body.appendChild(h('div', { class: 'conf', role: 'group', 'aria-label': 'How sure are you?' }, h('b', null, 'How sure are you?'), h('div', { class: 'row' }, [[3, 'Certain', 'C'], [2, 'Unsure', 'U'], [1, 'Guessing', 'G']].map(function (c, i) { return h('button', { class: 'btn', 'data-conf': String(c[0]), onclick: function () { check(c[0]); } }, c[1], h('span', { class: 'kbd' }, c[2])); }), h('button', { class: 'btn ghost', onclick: function () { check(0); } }, 'Check without saying')), h('p', { class: 'small muted' }, 'The answer is shown next. What you state here decides how soon the question returns.')));
      if (done) { body.appendChild(QZ.tools(q, draw)); highlights(card, q); }
      if (!done) t0 = Date.now();
      U.add(foot, [h('button', { class: 'btn ghost', onclick: function () { if (!n) { S.sess = null; J.session = null; J.save(); U.go((s.origin || '#practice').slice(1)); return; } U.confirm('End this set?', U.n(n, 'answer') + ' recorded so far. The remaining questions are left out of the result.', 'End and see the result', function () { s.ids = s.ids.slice(0, s.i + (done ? 1 : 0)); finish(); }); } }, 'End the set'),
        done ? h('button', { class: 'btn primary big', 'data-next': '1', onclick: next }, s.i < s.ids.length - 1 ? 'Next question' : 'See the result') : h('button', { class: 'btn', onclick: skip }, 'Skip this question')]);
      if (!done && !S.seenKeys) body.appendChild(h('p', { class: 'tiny muted phone-off' }, 'Keyboard: ', h('span', { class: 'kbd' }, '1'), ' to ', h('span', { class: 'kbd' }, '4'), ' choose an option, ', h('span', { class: 'kbd' }, 'C'), ' ', h('span', { class: 'kbd' }, 'U'), ' ', h('span', { class: 'kbd' }, 'G'), ' state how sure you are, ', h('span', { class: 'kbd' }, 'Enter'), ' continues.'));
      if (focus === 'conf') { var c = body.querySelector('.opt.sel'); if (c) c.focus({ preventScroll: true }); var cf = body.querySelector('.conf'); if (cf && cf.getBoundingClientRect().bottom > innerHeight - 70) cf.scrollIntoView({ block: 'end' }); }
      if (focus === 'next') { var v = body.querySelector('.explain'); if (v && v.getBoundingClientRect().top > innerHeight - 160) v.scrollIntoView({ block: 'center' }); var nx = foot.querySelector('[data-next]'); if (nx) nx.focus({ preventScroll: true }); }
    }
    function highlights(card, q) {
      var key = 'q|' + q.id, H = S.hl[key] || {}; [].forEach.call(card.querySelectorAll('[data-pid]'), function (p) { U.paintMarks(p, H[p.getAttribute('data-pid')]); });
      unsel = U.onSelect(card, function (ps, kind) { if (kind === 'note') { noteBox(q, draw); return; } H = S.hl[key] = S.hl[key] || {}; ps.forEach(function (p) { (H[p.pid] = H[p.pid] || []).push({ s: p.s, e: p.e, q: p.q, c: kind }); }); J.save(); draw(); });
      card.addEventListener('click', function (e) { var k = e.target.closest('mark[data-i]'); if (!k) return; var pid = k.closest('[data-pid]').getAttribute('data-pid'); U.confirm('Remove this highlight?', '\u201C' + k.textContent.slice(0, 120) + '\u201D', 'Remove', function () { S.hl[key][pid].splice(+k.getAttribute('data-i'), 1); if (!S.hl[key][pid].length) delete S.hl[key][pid]; if (!Object.keys(S.hl[key]).length) delete S.hl[key]; J.save(); draw(); }); });
    }
    draw();
  };

  /* ---------- the result of a set ---------- */
  QZ.summary = function (s) {
    var r = { units: {}, paper: { 1: [0, 0], 2: [0, 0] }, kinds: {}, stages: {}, correct: 0, total: 0, tried: 0, sec: 0, conf: [0, 1, 2, 3].map(function () { return [0, 0]; }), wrong: [], blank: [], times: [], chg: [0, 0], causes: {}, keyless: 0, over: 0 }, cnt = 0;
    s.ids.forEach(function (id, i) {
      var q = G.get(id); if (!q) return; if (q.a == null) { r.keyless++; return; }
      if (s.ev && s.ans[i] != null && ++cnt > s.ev) { r.over++; return; }                         // only the first answers up to the prescribed number are counted
      var a = s.ans[i], ok = a === q.a, lv = LN.stageOf(id, q.k, q); r.total++;
      if (ok) r.correct++; if (a != null) r.tried++; else r.blank.push(i);
      if (a != null && !ok) { r.wrong.push(i); var e = J.S().err[id]; if (e && e.t) r.causes[e.t] = (r.causes[e.t] || 0) + 1; }
      [[r.units, q.u], [r.kinds, q.k], [r.stages, lv]].forEach(function (x) { var c = x[0][x[1]] || (x[0][x[1]] = [0, 0, 0]); c[0]++; if (ok) c[1]++; c[2] += s.sec[i] || 0; });
      var pp = r.paper[J.unit(q.u).paper]; pp[0]++; if (ok) pp[1]++;
      if (s.sec[i]) { r.sec += s.sec[i]; r.times.push([s.sec[i], i, ok]); }
      if (a != null) { var c = r.conf[s.conf[i] || 0]; c[0]++; if (ok) c[1]++; if (s.chg[i]) { r.chg[0]++; if (ok) r.chg[1]++; } }
    });
    if (s.ev) r.total = Math.min(r.total, s.ev);
    r.left = Math.max(0, s.ev ? r.total - r.tried : r.blank.length); r.max = r.total * (s.mk || 2); r.marks = r.correct * (s.mk || 2) - (r.tried - r.correct) * (s.neg || 0);
    r.acc = U.pct(r.correct, r.total); r.accTried = U.pct(r.correct, r.tried); return r;
  };
  QZ.results = function (root, s) {
    var r = QZ.summary(s), S = J.S(), timed = s.mode === 'test'; U.crumbs([[s.title]]);
    if (s.diag) { J.diagResult(root, s, r); return; }
    if (timed && s.mock) { J.mockAnalysis(root, s, r); return; }
    if (s.retest && !s.kept) { var rt = S.retest[s.retest] || (S.retest[s.retest] = { h: [] }); s.kept = 1; s.before = rt.n ? [rt.c, rt.n, rt.at] : null; rt.at = D.today(); rt.c = r.correct; rt.n = r.total; (rt.h = rt.h || []).push([D.num(), r.correct, r.total]); J.save(); }
    var mins = r.sec / 60;
    root.appendChild(U.pageHead('Set completed', s.title));
    var lead = r.total ? r.correct + ' of ' + r.total + ' answered correctly, which is ' + r.acc + ' per cent.' : 'No answered question could be scored.';
    var certain = r.conf[3], say = '';
    if (certain[0] >= 4) { var cp = U.pct(certain[1], certain[0]); say = cp >= 85 ? ' Where you were certain you were right ' + cp + ' per cent of the time, so your judgement of what you know is sound.' : ' Where you were certain you were right only ' + cp + ' per cent of the time. Those errors are the ones to study first, because they will not feel like gaps.'; }
    root.appendChild(h('section', { class: 'card hero' }, h('p', { class: 'what' }, lead), say ? h('p', null, say.trim()) : null, U.meta4([['Time', mins >= 1 ? U.mins(mins) : Math.round(r.sec) + ' seconds'], ['Per question', r.times.length ? Math.round(r.sec / r.times.length) + ' seconds' : 'Not recorded'], ['Skipped', String(r.blank.length)], ['To return', String(r.wrong.length)]])));
    if (s.retest) root.appendChild(U.notice(r.acc >= 60 ? 'good' : 'warn', (r.acc >= 60 ? 'Most of this topic has been retained since it was studied.' : 'Much of this topic has faded since it was studied, so it is worth reading again before further practice.') + (s.before ? ' The previous retest, on ' + U.date(s.before[2]) + ', gave ' + s.before[0] + ' of ' + s.before[1] + '.' : '') + ' Five questions give an indication and not a measurement.'));
    if (r.keyless) root.appendChild(U.notice('warn', U.n(r.keyless, 'question') + ' had no answer key and ' + (r.keyless === 1 ? 'was' : 'were') + ' left out of the score.'));
    QZ.nextSteps(root, s, r);
    QZ.breakdown(root, s, r);
    QZ.reviewList(root, s, r, 'wrong');
    root.appendChild(h('div', { class: 'row' },
      r.wrong.length ? h('button', { class: 'btn primary', onclick: function () { J.startQuiz({ ids: r.wrong.map(function (i) { return s.ids[i]; }), title: 'Questions missed' }); } }, 'Try the missed questions again') : null,
      s.adaptive ? h('button', { class: 'btn', onclick: function () { J.startAdaptive(s.adaptive.unit); } }, 'Continue the adaptive sequence') : null,
      s.topic ? h('a', { class: 'btn', href: '#learn-' + s.topic }, 'Return to the topic') : null, h('a', { class: 'btn', href: '#practice' }, 'Another set'), h('a', { class: 'btn ghost', href: '#today' }, 'Dashboard')));
  };
  /* Remedies follow from the inferred cause of each error */
  QZ.nextSteps = function (root, s, r) {
    var ks = Object.keys(r.causes).sort(function (a, b) { return r.causes[b] - r.causes[a]; }); if (!ks.length) return;
    root.appendChild(h('section', { class: 'stack' }, h('h2', null, 'What the errors suggest'), h('p', { class: 'muted small' }, 'The cause is inferred from the format, the time taken and what you said about your confidence. You can correct it in the error notebook.'),
      h('ul', { class: 'linklist' }, ks.slice(0, 4).map(function (k) { var e = LN.ERR[k], id = s.ids[r.wrong.filter(function (i) { return (J.S().err[s.ids[i]] || {}).t === k; })[0]]; return h('li', null, h('div', null, h('b', null, e.t + ' (' + r.causes[k] + ')'), h('div', { class: 'small muted' }, e.d)), h('button', { class: 'btn small', onclick: function () { J.remedy(k, id); } }, e.fix)); })), h('p', null, h('a', { href: '#errors' }, 'Open the error notebook'))));
  };
  QZ.breakdown = function (root, s, r) {
    var us = Object.keys(r.units); if (us.length < 2 && Object.keys(r.kinds).length < 2) return;
    function rows(o, name, ord) { return Object.keys(o).sort(ord || function (a, b) { return U.pct(o[a][1], o[a][0]) - U.pct(o[b][1], o[b][0]); }).map(function (k) { var c = o[k]; return [name(k), c[1] + ' of ' + c[0], U.pct(c[1], c[0]) + '%', c[2] ? Math.round(c[2] / c[0]) + ' s' : 'Not recorded']; }); }
    var H = function (t) { return [t, 'Correct', 'Accuracy', 'Average time']; };
    root.appendChild(h('section', { class: 'stack' }, h('h2', null, 'Where marks were won and lost'), us.length > 1 ? U.table(H('Unit'), rows(r.units, function (k) { return J.unitLabel(k, 1); })) : null, Object.keys(r.kinds).length > 1 ? U.table(H('Format'), rows(r.kinds, function (k) { return G.KIND_NAME[k] || k; })) : null, Object.keys(r.stages).length > 1 ? U.table(H('Thinking required'), rows(r.stages, function (k) { return LN.COG[k]; }, function (a, b) { return a - b; })) : null));
  };
  QZ.reviewList = function (root, s, r, start) {
    var kinds = [['wrong', 'Incorrect (' + r.wrong.length + ')'], ['blank', 'Unanswered (' + r.blank.length + ')'], ['marked', 'Marked (' + Object.keys(s.marked).filter(function (k) { return s.marked[k]; }).length + ')'], ['all', 'All (' + s.ids.length + ')']], cur = start || 'wrong', box = h('div', { class: 'stack' }), seg = h('div');
    function list() { return s.ids.map(function (_, i) { return i; }).filter(function (i) { return cur === 'all' || (cur === 'wrong' ? r.wrong.indexOf(i) >= 0 : cur === 'blank' ? r.blank.indexOf(i) >= 0 : s.marked[i]); }); }
    function draw() {
      seg.innerHTML = ''; seg.appendChild(U.seg(kinds, cur, function (v) { cur = v; draw(); }, 'Questions to show')); box.innerHTML = ''; var l = list(), at = 0;
      if (!l.length) { box.appendChild(h('p', { class: 'muted' }, cur === 'wrong' ? 'Every answered question was correct.' : 'No question falls under this heading.')); return; }
      function more() { l.slice(at, at + 25).forEach(function (i) { box.insertBefore(one(i), btn); }); at += 25; if (at >= l.length) btn.remove(); }
      var btn = h('button', { class: 'btn', onclick: more }, 'Show more questions'); box.appendChild(btn); more();
    }
    function one(i) {
      var q = G.get(s.ids[i]), ok = s.ans[i] === q.a, d = h('details', { class: 'fold' }, h('summary', null, h('span', null, (i + 1) + '. ' + QZ.head(q)), h('span', { class: 'pill ' + (s.ans[i] == null ? '' : ok ? 'good' : 'bad') }, s.ans[i] == null ? 'Unanswered' : ok ? 'Correct' : 'Incorrect')), h('div', { class: 'in' }));
      d.addEventListener('toggle', function () { var b = d.querySelector('.in'); if (d.open && !b.children.length) (function fill() { b.innerHTML = ''; U.add(b, [J.renderQ(q, { picked: s.ans[i], conf: s.conf[i], reveal: true }), QZ.tools(q, fill)]); })(); });
      return d;
    }
    draw(); root.appendChild(h('section', { class: 'stack' }, h('h2', null, 'Review'), seg, box));
  };

  /* ---------- the practice section: suggested sets, a set builder and what the repository holds ---------- */
  var SRC = [['all', 'Any question'], ['unseen', 'Not yet attempted'], ['due', 'Due for review'], ['mistakes', 'Previously incorrect'], ['guess', 'Guessed or unsure'], ['weak', 'My weakest areas'], ['learned', 'Units I have studied'], ['marked', 'Bookmarked or marked']];
  var LEN = [['n5', '5 questions'], ['n10', '10 questions'], ['n20', '20 questions'], ['n30', '30 questions'], ['n50', '50 questions'], ['n100', '100 questions'], ['m10', 'What fits in 10 minutes'], ['m20', 'What fits in 20 minutes'], ['m40', 'What fits in 40 minutes']];
  QZ.take = function (pool, len, seed) {
    var n = +String(len).slice(1); if (String(len).charAt(0) !== 'm') return G.sample(pool, n, seed);
    var all = G.sample(pool, Math.ceil(n * 60 / 45), seed), t = 0, out = []; for (var i = 0; i < all.length; i++) { var e = EST[kindOf(all[i])] || 60; if (t + e > n * 60 + 20) break; t += e; out.push(all[i]); } return out;
  };
  function filters() {
    var S = J.S(), f = S.pf || (S.pf = {}), d = { units: [], kinds: [], lvl: [], topic: '', prov: '', src: 'all', len: 'n20', order: 'mixed', mode: 'practice' };
    if (f.n && !f.len) f.len = 'n' + f.n; for (var k in d) if (f[k] == null) f[k] = d[k];
    if (f.src === 'hand') { f.src = 'all'; f.prov = 'editorial'; } if (!SRC.some(function (x) { return x[0] === f.src; })) f.src = 'all'; if (!LEN.some(function (x) { return x[0] === f.len; })) f.len = 'n20'; return f;
  }
  J.V.practice = function (root) {
    var S = J.S(), cnt = QZ.census(), lu = J.learnedUnits(), us = lu.length ? lu : ['H1'], due = J.mistakesDue(), weak = LN.weak(3), hub = U.hub(root, 'practice');
    /* suggested sets, each with its reason */
    var list = [];
    function sug(t, why, n, run, first) { list.push(h('li', null, h('div', null, h('b', null, t), h('div', { class: 'small muted' }, why)), h('button', { class: 'btn small' + (first && !list.length ? ' primary' : ''), onclick: run }, n))); }
    function go(pool, len, title, o) { return function () { J.startQuiz(Object.assign({ ids: QZ.order(QZ.take(typeof pool === 'function' ? pool() : pool, len), (o || {}).order), title: title }, o)); }; }
    if (S.sess && S.sess.ids) sug('Continue: ' + S.sess.title, 'Question ' + (S.sess.i + 1) + ' of ' + (S.sess.adaptive ? S.sess.adaptive.len : S.sess.ids.length) + ' was open when you left.', 'Continue', function () { J.session = null; U.go('quiz'); }, 1);
    if (due.length) sug('Questions due for review', U.n(due.length, 'question') + ' missed or answered without certainty ' + (due.length === 1 ? 'is' : 'are') + ' close to being forgotten.', 'Review ' + Math.min(30, due.length), go(function () { return due; }, 'n30', 'Questions due for review'), 1);
    weak.forEach(function (w) { sug('Weak area: ' + w.t, 'Weighted accuracy of ' + w.p + ' per cent over ' + w.n + ' attempts.', '15 questions', go(function () { return QZ.pool(w.topic ? { topic: w.topic } : { units: [w.unit] }); }, 'n15', 'Weak area: ' + w.t, { order: 'rising' }), 1); });
    sug('Mixed practice', lu.length ? 'Drawn from the ' + U.n(lu.length, 'unit') + ' you have studied, with neighbouring questions taken from different topics.' : 'Drawn from Unit I until you have studied a topic.', '20 questions', go(function () { return QZ.pool({ units: us }); }, 'n20', 'Mixed practice', { order: 'interleaved' }), 1);
    sug('Adaptive sequence', 'Fifteen questions that begin at the stage you have reached (' + LN.STAGES[LN.stage('')].toLowerCase() + ') and move with your answers.', 'Begin', function () { J.startAdaptive(''); });
    sug('Chronology', 'Ordering events, reigns and works.', '10 questions', go(function () { return QZ.pool({ units: us, kinds: ['ch'] }); }, 'n10', 'Chronology'));
    sug('Statements and reasons', 'Multiple statements, Statement I and II, and Assertion and Reason.', '10 questions', go(function () { return QZ.pool({ units: us, kinds: ['st', 's2', 'ar'] }); }, 'n10', 'Statements and reasons'));
    sug('Paper 1: calculation, logic and data', 'Mathematical reasoning, logical reasoning and data interpretation.', '15 questions', go(function () { return QZ.pool({ units: ['P5', 'P6', 'P7'] }); }, 'n15', 'Calculation, logic and data'));
    var micro = h('div', { class: 'row' }, h('b', null, 'Short timed tests'), [[5, 6], [10, 12], [20, 24]].map(function (x) { return h('button', { class: 'btn small', onclick: go(function () { return QZ.pool({ units: us }); }, 'n' + x[0], 'Short test, ' + x[0] + ' questions', { mode: 'test' }) }, x[0] + ' questions, ' + x[1] + ' min'); }));
    root.appendChild(h('div', { class: 'today-two' }, h('section', { class: 'stack' }, h('h2', null, 'Suggested sets'), h('ul', { class: 'linklist' }, list), micro), h('section', { class: 'stack' }, h('h2', null, 'In this section'), hub.dir)));
    root.appendChild(builder());
    root.appendChild(QZ.contents(cnt));
  };
  function builder() {
    var f = filters(), S = J.S(), out = h('p', { class: 'num', role: 'status' }), startB, box = h('section', { class: 'card', id: 'build' }), pool = [];
    function refresh() { pool = QZ.pool(f); var ids = Math.min(pool.length, f.len.charAt(0) === 'n' ? +f.len.slice(1) : 999); out.textContent = pool.length ? U.n(pool.length, 'question') + ' match these choices.' : 'No question matches these choices. Remove a filter to widen the set.'; startB.disabled = !ids; }
    function chips(label, list, key) { return h('fieldset', { class: 'plain' }, h('legend', null, label), h('div', { class: 'togglechips' }, list.map(function (it) { return h('button', { type: 'button', 'aria-pressed': String(f[key].indexOf(it[0]) >= 0), title: it[2] || null, onclick: function (e) { var i = f[key].indexOf(it[0]); if (i >= 0) f[key].splice(i, 1); else f[key].push(it[0]); e.currentTarget.setAttribute('aria-pressed', String(i < 0)); if (key === 'units') topicSel(); J.save(); refresh(); } }, it[1]); }))); }
    function sel(label, list, key, hint) { var s = h('select', { class: 'input', onchange: function () { f[key] = s.value; J.save(); refresh(); } }, list.map(function (x) { return h('option', { value: x[0], selected: f[key] === x[0] ? true : null }, x[1]); })); return h('label', { class: 'field' }, label, s, hint ? h('span', { class: 'hint small' }, hint) : null); }
    var tb = h('div');
    function topicSel() { var us = f.units.length ? f.units : []; tb.innerHTML = ''; if (f.topic && (!us.length || us.indexOf(J.topic(f.topic).u) < 0)) f.topic = ''; if (us.length) tb.appendChild(sel('Topic', [['', 'Every topic in the chosen units']].concat(J.topics.filter(function (t) { return us.indexOf(t.u) >= 0; }).map(function (t) { return [t.id, t.t]; })), 'topic')); }
    var h2 = J.units.filter(function (u) { return u.paper === 2; }).map(function (u) { return [u.id, u.extra ? 'World' : 'Unit ' + u.n, u.name]; }), p1 = J.units.filter(function (u) { return u.paper === 1; }).map(function (u) { return [u.id, u.short || u.name.split(' ')[0], u.name]; });
    startB = h('button', { class: 'btn primary big', onclick: function () { J.startQuiz({ ids: QZ.order(QZ.take(pool, f.len), f.order), title: 'Set of your own', mode: f.mode }); } }, 'Start the set');
    U.add(box, [h('h2', null, 'Build a set'), h('p', { class: 'muted small' }, 'Leave a group untouched to include everything in it.'),
      chips('Paper 2 units', h2, 'units'), chips('Paper 1 units', p1, 'units'), tb,
      chips('Format', [['mcq', 'Single answer'], ['mt', 'Matching lists'], ['ch', 'Chronology'], ['st', 'Multiple statements'], ['s2', 'Statement I and II'], ['ar', 'Assertion and Reason'], ['math', 'Calculation'], ['di', 'Data interpretation'], ['cp', 'Comprehension'], ['bk', 'From my books']], 'kinds'),
      chips('Thinking required', [1, 2, 3, 4, 5].map(function (l) { return [l, LN.COG[l], LN.STAGES[l]]; }), 'lvl'),
      h('div', { class: 'grid3' }, sel('Which questions', SRC, 'src'), sel('Origin', [['', 'Editorial and generated'], ['editorial', 'Editorial only'], ['generated', 'Generated only'], ['official', 'Previous papers']], 'prov'), sel('Length', LEN, 'len'), sel('Order', [['mixed', 'Mixed'], ['interleaved', 'Interleaved by topic'], ['rising', 'Rising difficulty']], 'order'), sel('Mode', [['practice', 'Guided, with explanations'], ['test', 'Timed, as in the examination']], 'mode')), out, h('div', { class: 'row' }, startB, h('button', { class: 'btn ghost', onclick: function () { S.pf = null; J.save(); U.route(); } }, 'Clear the choices'))]);
    topicSel(); refresh(); return box;
  }
  /* Counts are taken from the repository itself each time, never typed in */
  QZ.census = function () {
    var c = { total: 0, editorial: 0, generated: 0, written: 0, units: {}, kinds: {} };
    G.bank().forEach(function (b) { var p = G.provenance(b[0]); if (p !== 'editorial' && p !== 'generated') return; c.total++; c[p]++; if (p === 'editorial' && J.X[b[0]] && J.X[b[0]].ex) c.written++; var u = c.units[b[1]] || (c.units[b[1]] = [0, 0]); u[p === 'editorial' ? 0 : 1]++; c.kinds[b[2]] = (c.kinds[b[2]] || 0) + 1; });
    c.official = J.S().pyq.filter(function (x) { return !x.gone; }).length; c.papers = (J.PAPER_COUNT || {}).questions || 0; return c;
  };
  QZ.contents = function (c) {
    return h('section', { class: 'stack' }, h('h2', null, 'What the repository contains'),
      h('p', null, 'The figures below are counted from the repository each time this page opens. Generated practice is built from tables of dated events, reigns, works and definitions, so one fact may be tested in several formats; it should be read as drill and not as evidence of what the examination asks. The question papers of past years are kept in a section of their own and are not counted as practice material.'),
      U.table(['Origin', 'Questions', 'Review state'], [['Questions from previous papers', c.papers, 'Each paper states the origin of its key'], c.official ? ['Previous-year questions you have imported', c.official, 'Compare with the official key'] : null, ['Editorial questions, written for the platform', c.editorial, 'Automated checks passed; awaiting academic review'], ['Generated practice', c.generated, 'Automated checks passed; awaiting academic review'], ['Reviewed by an outside academic', 0, 'None so far']].filter(Boolean)),
      U.fold('Counts by unit', U.table(['Unit', 'Editorial', 'Generated'], J.units.map(function (u) { var x = c.units[u.id] || [0, 0]; return [J.unitLabel(u, 1), x[0], x[1]]; }))));
  };

  /* ---------- saved questions ---------- */
  J.V.collections = function (root) {
    var S = J.S(), M = S.marks, tabs = [['fav', 'Bookmarked'], ['rev', 'In revision'], ['later', 'Attempt later'], ['note', 'With notes'], ['amb', 'Flagged as ambiguous'], ['col', 'Collections']], cur = S.colTab || 'fav', body = h('div', { class: 'stack' }), bar = h('div');
    root.appendChild(U.pageHead('Saved questions', 'Bookmarks, notes and the collections you have made. Every question here can be practised as a set.'));
    U.add(root, [bar, body]);
    function draw() {
      bar.innerHTML = ''; bar.appendChild(U.seg(tabs.map(function (t) { var n = t[0] === 'col' ? Object.keys(M.col).length : Object.keys(M[t[0]]).length; return [t[0], t[1] + ' (' + n + ')']; }), cur, function (v) { cur = S.colTab = v; J.save(); draw(); }, 'Saved questions')); body.innerHTML = '';
      if (cur === 'col') {
        var names = Object.keys(M.col); if (!names.length) { body.appendChild(U.empty('No collections yet', 'Answer a question, open \u201CMore\u201D beneath it and choose \u201CAdd to a collection\u201D. A collection can gather questions from any unit.', h('a', { class: 'btn', href: '#practice' }, 'Go to practice'))); return; }
        names.forEach(function (n) { body.appendChild(U.fold(n, h('div', { class: 'stack' }, h('div', { class: 'row' }, h('button', { class: 'btn small primary', onclick: function () { J.startQuiz({ ids: M.col[n].slice(), title: n }); } }, 'Practise the collection'), h('button', { class: 'btn small ghost', onclick: function () { U.confirm('Delete the collection \u201C' + n + '\u201D?', 'The questions remain in the repository and your record of them is kept.', 'Delete', function () { delete M.col[n]; J.save(); draw(); }, true); } }, 'Delete')), rows(M.col[n], function (id) { M.col[n] = M.col[n].filter(function (x) { return x !== id; }); if (!M.col[n].length) delete M.col[n]; })), names.length === 1, U.n(M.col[n].length, 'question'))); });
        return;
      }
      var ids = Object.keys(M[cur]).filter(function (id) { return G.get(id); }).sort(function (a, b) { return (M[cur][b] > M[cur][a] ? 1 : -1); });
      if (!ids.length) { body.appendChild(U.empty('Nothing saved under this heading', { fav: 'Choose \u201CBookmark\u201D beneath an answered question to keep it here.', rev: 'Choose \u201CRevise\u201D beneath an answered question to bring it back tomorrow and keep it here.', later: 'Open \u201CMore\u201D beneath a question and choose \u201CAttempt again later\u201D.', note: 'Notes written beneath a question are collected here.', amb: 'Questions you flag as ambiguous are collected here, so that they can be reported together.' }[cur], h('a', { class: 'btn', href: '#practice' }, 'Go to practice'))); return; }
      U.add(body, [h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: function () { J.startQuiz({ ids: ids, title: tabs.filter(function (t) { return t[0] === cur; })[0][1] }); } }, 'Practise ' + (ids.length === 1 ? 'this question' : 'these ' + ids.length + ' questions'))), rows(ids, function (id) { delete M[cur][id]; })]);
    }
    function rows(ids, drop) {
      return h('div', { class: 'stack' }, ids.map(function (id) { var q = G.get(id); if (!q) return null; var d = h('details', { class: 'fold' }, h('summary', null, h('span', null, QZ.head(q), M.note[id] ? h('span', { class: 'small muted', style: { display: 'block', fontWeight: 400 } }, 'Note: ' + M.note[id].slice(0, 160)) : null)), h('div', { class: 'in' }));
        d.addEventListener('toggle', function () { var b = d.querySelector('.in'); if (d.open && !b.children.length) (function fill() { b.innerHTML = ''; U.add(b, [J.renderQ(q, { picked: null, reveal: true }), QZ.tools(q, fill), h('button', { class: 'btn small ghost', onclick: function () { drop(id); J.save(); draw(); } }, 'Remove from this list')]); })(); }); return d; }));
    }
    draw();
  };
})(window.JRF);
