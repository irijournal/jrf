/* Error notebook of the studio: why marks are lost, the correct statement behind every mistake, and its way back into
   memory. The entries are kept by the learner model (S.err). A statement that is recalled here is recorded as an item of
   its own (er:<question>); an entry is settled only by right answers to the question itself on two later days. */
(function (J) {
  'use strict';
  var U = J.UI, h = U.h, G = J.G, LN = J.learner, MEM = J.mem, T = MEM.T, D = J.date, ID = 'error-review', FL = ['anc', 'med', 'mod', 'wor', 'his', 'res'],
    CA = ['fact', 'chron', 'concept', 'histo', 'careless', 'guess'], HEAD = { fact: 'Fact', chron: 'Order or date', concept: 'Concept', histo: 'Author or work', careless: 'Reading', guess: 'Guess' };
  function mix(l) { return J.shuffle(l, J.rng(Math.floor(Math.random() * 1e9))); }
  function fid(u, t) { var f = J.fieldOf(u, t); return f ? f.id : ''; }

  /* ---------- the correct statement behind a question ----------
     J.truth(q) returns { lead, l: lines, pre: table or passage, same: the explanation would only repeat the lines }. A line is
     a list of texts and of decisive parts { c: text }, which can be covered. A question that cannot be turned into a statement
     keeps its own wording, with the answer below it. */
  var FN = /^(A|An|The|In|On|At|By|To|Of|For|From|With|Without|Only|Just|Because|Before|After|When|Where|While|Both|Neither|Every|All|Any|No|Not|It|Its|They|Their|Through|During|Between|Under|Over|Into|As|If|That|This|These|Those|More|Less|Two|Three|Four|Five) /,
    SHAPE = [
      [/^In which year: (.+)\?$/, function (m, A) { return [m[1] + ' in ', C(A), '.']; }],
      [/^In which year did the following take place: (.+)\?$/, function (m, A) { return [m[1] + ' belongs to the year ', C(A), '.']; }],
      [/^With which school or trend of historiography is (.+) associated\?$/, function (m, A) { return [m[1] + ' is associated with ', C(A), '.']; }],
      [/^Which concept means: (.+)\?$/, function (m, A) { return ['The concept ', C(A), ' means ' + m[1] + '.']; }],
      [/^(.+) belonged to which dynasty\?$/, function (m, A) { var d = J.dyn.filter(function (x) { return x.name === A; })[0], t = d ? G.belongs(d) : 'belonged to the ' + A, k = /^belonged to( the rulers of)? (the )?/.exec(t)[0]; return [m[1] + ' ' + k, C(t.slice(k.length)), '.']; }],
      [/^Which (.+?) is associated with: (.+)\?$/, function (m, A) { return [C(A), ', ' + m[1] + ', is associated with the following: ' + m[2] + '.']; }],
      [/^Who (?:among the following |among these |of the following )?(.+)\?$/, function (m, A) { return [C(A), ' ' + m[1] + '.']; }],
      [/^Which of (?:the following|these)(?: [a-z]+s)? ((?:was|were|is|are|belong|belonged|belongs|has|had|wrote|took|led|became|introduced|ruled|held|lies|lay|means|meant|describes|refers|deals|dealt)\b.+)\?$/, function (m, A) { return [C(A), ' ' + m[1].replace(/\bNOT\b/, 'not') + '.']; }],
      [/^(.+):$/, function (m, A) { return [m[1] + ' ', C(low(A)), /[.!?]”?$/.test(A) ? '' : '.']; }]
    ];
  function C(t) { return { c: String(t) }; }
  function low(t) { return FN.test(t) ? t.charAt(0).toLowerCase() + t.slice(1) : G.inner(t); }
  function fromTable(t, it, side) { return t.st.split(/(\{L\}|\{R\})/).map(function (x) { return x === '{L}' ? (side === 'L' ? C(it[0]) : it[0]) : x === '{R}' ? (side === 'R' ? C(G.right(t, it[1])) : G.right(t, it[1])) : x; }).filter(function (x) { return x !== ''; }); }
  J.truth = function (q) {
    if (!q || q.a == null) return null;
    var p = q.id.split('|'), c = p[0], A = q.o[q.a], t, m, i, l, E;
    if (c === 'pf' || c === 'pr') { t = G.pairCat(p[1]); return { l: [fromTable(t, t.items[+p[2]], c === 'pf' ? 'R' : 'L')], same: 1 }; }
    if (/^(pm|ps|pn|p2)$/.test(c) && q.ix) { t = G.pairCat(p[1]); return { l: q.ix.map(function (k) { return fromTable(t, t.items[k], 'R'); }), same: 1 }; }
    if (/^(ec|ef|e2)$/.test(c) && q.ev) { E = q.ev.map(function (k) { return J.events[k]; }).sort(function (a, b) { return a.y - b.y; }); return { lead: 'These events belong in the following order.', l: E.map(function (e) { return [C(J.eventYear(e)), ' ' + e.t]; }), same: 1 }; }
    if (q.k === 'mt') {
      if (q.pairs) return { l: q.pairs.map(function (x) { return [x[0] + ': ', C(x[1])]; }) };
      if (q.table && /^A-[IVX]+/.test(A)) { l = A.split(/,\s*/).map(function (x) { x = x.split('-'); var a = q.table.l['ABCDE'.indexOf(x[0])], b = q.table.r[J.ROMAN.indexOf(x[1])]; return a && b ? [a + ': ', C(b)] : null; }); if (l.every(Boolean)) return { lead: q.q.split('\n')[0], l: l }; }
    }
    if (q.k === 'ch' && q.order) {
      m = /^The order is /.test(q.ex) ? (q.ex.match(/\([^()]*\d[^()]*\)/g) || []).map(function (x) { return x.slice(1, -1); }) : [];
      if (m.length === q.order.length) return { lead: 'These belong in the following order.', l: q.order.map(function (x, k) { return [C(m[k]), ' ' + x]; }), same: 1 };
      return { lead: 'To be put in order of time: ' + U.list(q.order.slice().sort()) + '.', l: q.order.map(function (x, k) { return [(k ? k === q.order.length - 1 ? 'Last came ' : 'Then came ' : 'First came '), C(x), '.']; }) };
    }
    if (q.k === 'ar' && q.parts) {
      var K = q.parts.key, At = K < 3, Rt = K === 0 || K === 1 || K === 3;
      return { l: [['Assertion: ' + q.parts.A + ' ', C(At ? 'This is correct.' : 'This is not correct.')], ['Reason: ' + q.parts.R + ' ', C(Rt ? 'This is correct.' : 'This is not correct.')]].concat(K < 2 ? [['The reason ', C(K ? 'does not explain' : 'explains'), ' the assertion.']] : []) };
    }
    if (c === 'rt' && (l = (q.ex.match(/\*.+?\* was written by .+?\.(?= \*|$)/g) || [])).length > 1) return { l: l.map(function (x) { m = /^\*(.+)\* was written by (.+)\.$/.exec(x); return ['“' + m[1] + '” was written by ', C(m[2]), '.']; }), same: 1 };
    if ((q.k === 'st' || q.k === 's2') && q.stmts && q.truth) return { lead: q.k === 'st' ? q.q.split('\n')[0] : '', l: q.stmts.map(function (s, k) { return [s + (/[.!?]”?$/.test(s) ? ' ' : ': '), C(q.truth[k] ? 'correct' : 'not correct'), '.']; }) };
    for (i = 0; i < SHAPE.length; i++) if ((m = SHAPE[i][0].exec(q.q))) return { l: [SHAPE[i][1](m, A)], pre: pre(q) };
    return { lead: q.q, l: [[C(A)]], pre: pre(q) };
  };
  function pre(q) { return q.grid ? function () { return U.table(q.grid.head, q.grid.rows); } : q.passage ? function () { return U.fold('Passage: ' + q.passage.t, h('div', { class: 'passage' }, q.passage.text || '')); } : null; }
  /* The statement as text with the decisive parts in bold, or as a page on which they are covered */
  function bold(q) { var X = J.truth(q); return h('div', { class: 'tru' }, X.lead ? h('p', { class: 'small muted trq' }, X.lead) : null, X.l.map(function (l) { return h('p', null, l.map(function (x) { return x.c === undefined ? x : h('b', null, x.c); })); })); }
  function covered(q, touch) {
    var X = J.truth(q), all = [], el = h('div', { class: 'tru' }, X.lead ? h('p', { class: 'trq' }, X.lead) : null, X.pre ? X.pre() : null, X.l.map(function (l) { return h('p', null, l.map(function (x, i) { if (x.c === undefined) return i && /^[.,;]$/.test(x) && l[i - 1].c !== undefined ? '' : x; var end = /^[.,;]$/.test(l[i + 1] || '') ? l[i + 1] : '', b = h('button', { type: 'button', class: 'hw', 'aria-label': 'Uncover the covered words', onclick: function () { if (touch) touch(b, x.c); else open(b, x.c); } }, x.c + end); all.push([b, x.c]); return b; })); }));
    function open(b) { b.className = 'hw on'; b.disabled = true; b.removeAttribute('aria-label'); }
    return { el: el, n: all.length, parts: all, open: function () { all.forEach(function (x) { open(x[0]); }); } };
  }
  J.truthText = function (q) { var X = J.truth(q); return X ? (X.lead ? X.lead + ' ' : '') + X.l.map(function (l) { return l.map(function (x) { return x.c === undefined ? x : x.c; }).join(''); }).join(' ') : ''; };

  /* ---------- entries ---------- */
  function named(x) { return x.q.k === 'mcq' && !x.q.math && !x.q.di && !/^(pn|lg|cp|ef)$/.test(x.id.split('|')[0]); }
  function all() { var S = J.S(); return LN.errors().map(function (id) { var q = G.get(id), e = S.err[id]; return q && q.a != null ? { id: id, e: e, q: q, u: q.u, f: fid(q.u, q.topic || G.topicOf(id)), t: LN.ERR[e.t] ? e.t : 'fact' } : null; }).filter(Boolean); }
  function open(l) { return l.filter(function (x) { return !x.e.res; }); }
  function first(l) { return l.slice().sort(function (a, b) { return (b.e.c === 3) - (a.e.c === 3) || (b.e.n || 0) - (a.e.n || 0) || (b.e.last || 0) - (a.e.last || 0); }); }
  function chosen(x) { return x.e.p != null && x.e.p !== x.q.a ? x.q.o[x.e.p] : ''; }
  function due(x) { var r = J.S().q[x.id]; return r && r[4] ? r[4] - D.num() : null; }
  function ids(l) { return l.map(function (x) { return x.id; }); }
  function none(F) { F.box.appendChild(U.empty('No mistakes have been recorded', 'When a question is answered incorrectly in practice, in a timed test or in a past paper, it is entered here together with the answer that you gave.', h('a', { class: 'btn primary', href: '#practice' }, 'Begin a question set'))); }
  function causeOf(k) { return LN.ERR[k].t; }

  function first3(l) { var b = l.map(function (t) { return t.replace(/^[^\w\u00C0-\u024F]+/, '').charAt(0); }); if (/^(c\. )?\d/.test(l[0])) return 'The first of them is ' + l[0] + '.'; return l.every(function (t) { return /correct\.?$|explain/.test(t); }) ? '' : 'The covered parts begin with ' + U.list(b.map(function (c) { return '“' + c + '”'; })) + ', in this order.'; }
  J.CARDS.er = function (id, o) {
    var q = G.get(id), X = q && J.truth(q), e = J.S().err[id], B, wh, was, A, code, many; if (!X) return null;
    B = covered(q); wh = J.why(q); was = e && e.p != null && e.p !== q.a ? q.o[e.p] : ''; many = B.n > 1; A = B.n === 1 ? B.parts[0][1] : ''; code = q.k !== 'mcq' && q.k !== 'math';
    return { id: 'er:' + id, type: q.k === 'ch' || /^(ey|ry|ef)\|/.test(id) ? T.date : /^(rw|rm|rt|ra)\|/.test(id) ? T.author : T.fact, unit: q.u, field: fid(q.u, q.topic || G.topicOf(id)), pic: B.el, onShow: B.open,
      ask: many ? 'What stands under the ' + ['', '', 'two', 'three', 'four', 'five'][B.n] + ' covers?' : X.lead ? 'What is the answer?' : 'What stands under the cover?',
      hints: [was && !code ? 'You once answered “' + was + '”, and that was wrong.' : '', many ? first3(B.parts.map(function (z) { return z[1]; })) : '', A && !/^\d/.test(A) ? 'The answer begins with “' + A.replace(/^[^\w\u00C0-\u024F]+/, '').charAt(0) + '”' + (A.split(' ').length > 1 ? ' and has ' + A.split(' ').length + ' words' : '') + '.' : /^\d/.test(A) ? 'It lies in the ' + (/BCE/.test(A) || A.length < 4 ? 'years around ' + Math.round(parseInt(A, 10) / 50) * 50 + (/BCE/.test(A) ? ' BCE' : '') : A.slice(0, 2) + '00s') + '.' : ''],
      say: many ? 'Compare each uncovered part with what you said.' : bold(q), more: h('div', { class: 'stack' }, was && wh.w && wh.w[e.p] ? h('p', { class: 'small' }, h('b', null, 'Why your earlier answer failed: '), U.plain(wh.w[e.p])) : null, wh.ex && !X.same ? U.mdEl('p', wh.ex, { class: 'small' }) : null) };
  };

  /* ---------- explore ---------- */
  function yr(t) { var m = /^(?:c\. )?(\d{1,4})( BCE)?$/.exec(t); return m ? (m[2] ? -m[1] : +m[1]) : null; }
  function top(o) { return Object.keys(o).sort(function (a, b) { return o[b] - o[a]; })[0]; }
  function explore(F) {
    var L = all(), op = open(L), S = J.S(); if (!L.length) return none(F);
    var by = {}, bu = {}, grid = {}, sure = op.filter(function (x) { return x.e.c === 3; }).length, rep = op.filter(function (x) { return x.e.n > 1; }).length, sel = { t: '', u: '' }, n0 = 8, out = h('section', { class: 'stack' });
    op.forEach(function (x) { by[x.t] = (by[x.t] || 0) + 1; bu[x.u] = (bu[x.u] || 0) + 1; var k = x.u + x.t; grid[k] = (grid[k] || 0) + 1; });
    var max = Math.max.apply(null, [1].concat(Object.keys(grid).map(function (k) { return grid[k]; }))), a = top(by), b = top(bu);
    U.add(F.box, [h('section', { class: 'card' }, h('h2', null, op.length ? U.n(op.length, 'mistake') + ' still open' : 'Every recorded mistake has been settled'),
      h('p', null, (op.length ? 'The most frequent cause is ' + causeOf(a).toLowerCase() + ', with ' + U.n(by[a], 'entry', 'entries') + ', and most of the entries come from ' + J.unitLabel(b, 1) + '. ' : '') + (sure ? U.n(sure, 'answer') + (sure === 1 ? ' was' : ' were') + ' given with certainty. Something wrong has been learned there, and it has to be replaced before anything is added. ' : '') + (rep ? U.n(rep, 'question') + (rep === 1 ? ' has' : ' have') + ' been missed more than once. ' : '') + (L.length > op.length ? L.length - op.length + ' of ' + L.length + ' entries have been settled by right answers on two later days.' : 'An entry is settled by right answers on two later days.')),
      h('div', { class: 'row' }, h('a', { class: 'btn primary', href: '#' + ID + '-memorise' }, 'Learn the correct statements'), h('a', { class: 'btn', href: '#errors' }, 'Open the notebook with your notes')))]);
    if (op.length) U.add(F.box, [h('section', { class: 'stack' }, h('h2', null, 'Where and why'), h('p', { class: 'muted' }, 'Each number counts open entries. Choose one to read them.'), table()), out]);
    confusions(F, op); formats(F); studio(F);
    function table() {
      var us = J.units.filter(function (u) { return bu[u.id]; });
      return h('div', { class: 'scrollx' }, h('table', { class: 'tbl causetab' }, h('thead', null, h('tr', null, h('th', { scope: 'col' }, 'Unit'), CA.map(function (c) { return h('th', { scope: 'col' }, HEAD[c]); }), h('th', { scope: 'col' }, 'All'))),
        h('tbody', null, us.map(function (u) { return h('tr', null, h('th', { scope: 'row' }, J.unitLabel(u, 1)), CA.map(function (c) { var n = grid[u.id + c]; return h('td', null, n ? cell(n, u.id, c, J.unitLabel(u, 1) + ', ' + causeOf(c).toLowerCase()) : ''); }), h('td', null, cell(bu[u.id], u.id, '', J.unitLabel(u, 1) + ', every cause'))); }),
          h('tr', { class: 'sum' }, h('th', { scope: 'row' }, 'All units'), CA.map(function (c) { return h('td', null, by[c] ? cell(by[c], '', c, 'Every unit, ' + causeOf(c).toLowerCase()) : ''); }), h('td', null, h('b', { class: 'num' }, op.length))))));
    }
    function cell(n, u, c, label) { return h('button', { type: 'button', class: 'hc1', style: u && c ? { '--w': Math.round(8 + 38 * n / max) + '%' } : null, 'aria-label': label + ': ' + n, onclick: function (e) { [].forEach.call(F.box.querySelectorAll('.hc1.on'), function (b) { b.classList.remove('on'); }); e.currentTarget.classList.add('on'); sel = { t: c, u: u, l: label }; n0 = 8; list(); out.scrollIntoView({ block: 'nearest' }); } }, String(n)); }
    function list() {
      var l = first(op.filter(function (x) { return (!sel.t || x.t === sel.t) && (!sel.u || x.u === sel.u); })); out.innerHTML = '';
      U.add(out, [h('h2', null, sel.l), sel.t ? h('p', null, LN.ERR[sel.t].d) : null, h('ul', { class: 'erl' }, l.slice(0, n0).map(line)), h('div', { class: 'row' }, l.length > n0 ? h('button', { class: 'btn', onclick: function () { n0 += 12; list(); } }, 'Show more') : null, h('button', { class: 'btn primary', onclick: function () { J.startQuiz({ ids: ids(l).slice(0, 30), title: 'Mistakes: ' + sel.l }); } }, l.length > 30 ? 'Answer the first thirty again' : 'Answer these again'), sel.t ? h('button', { class: 'btn', onclick: function () { J.remedy(sel.t, l[0].id); } }, LN.ERR[sel.t].fix) : null)]);
    }
  }
  function line(x) { var w = chosen(x), y; if (w && x.q.k !== 'mcq' && x.q.k !== 'math') { y = U.plain((J.why(x.q).w || [])[x.e.p] || ''); w = y ? 'the combination was wrong. ' + y.replace(/\.$/, '') : 'a wrong combination'; } return h('li', { class: x.f ? 'f-' + x.f : '' }, bold(x.q), h('p', { class: 'small muted' }, (w ? 'You answered: ' + w + '. ' : 'No answer was given. ') + (x.e.n > 1 ? 'Missed ' + x.e.n + ' times. ' : '') + (x.e.c === 3 ? 'You were certain of it. ' : '') + (x.e.note ? 'Your note: ' + x.e.note : ''))); }
  /* Which answers were taken for which. Years are treated apart: there the distance matters. */
  function confusions(F, op) {
    var P = {}, dist = [], l;
    op.forEach(function (x) { var w = chosen(x), r = x.q.o[x.q.a], a, b, k; if (!w || !named(x)) return; a = yr(w); b = yr(r); if (a !== null && b !== null) { dist.push(Math.abs(a - b)); return; } k = [w, r].sort().join('|'); (P[k] = P[k] || { w: w, r: r, l: [] }).l.push(x); });
    l = Object.keys(P).map(function (k) { return P[k]; }).sort(function (a, b) { return b.l.length - a.l.length || b.l[0].e.last - a.l[0].e.last; }).slice(0, 8); dist.sort(function (a, b) { return a - b; });
    if (l.length) F.box.appendChild(h('section', { class: 'stack' }, h('h2', null, 'What was taken for what'), h('p', { class: 'muted' }, 'A wrong answer is usually the right answer to another question. When both are learned together, they stop being exchanged.'),
      h('ul', { class: 'took' }, l.map(function (p) { var x = p.l[0]; return h('li', { class: x.f ? 'f-' + x.f : '' }, h('p', null, h('b', null, p.w), ' was taken for ', h('b', null, p.r), p.l.length > 1 ? ', ' + p.l.length + ' times' : ''), h('p', { class: 'small muted' }, J.QZ.head(x.q, 150)), swap(x) ? h('button', { class: 'btn small', onclick: function () { wanted = x.id; F.go('swap', 'practise'); } }, 'Tell them apart') : null); }))));
    if (dist.length > 3) { var md = dist[Math.floor(dist.length / 2)]; F.box.appendChild(h('section', { class: 'stack' }, h('h2', null, 'How far the dates were off'), h('p', null, 'In ' + dist.length + ' questions on dates half of the wrong answers lay within ' + U.n(md, 'year') + ' of the right one. ' + (md <= 5 ? 'Near misses of this kind disappear when a date is tied to a landmark date close to it.' : 'Misses of this size show that the event has not yet found its place in the sequence of the period.')), h('div', { class: 'row' }, h('a', { class: 'btn', href: md <= 5 ? '#timeline-lab-memorise-landmarks' : '#chronology-games' }, md <= 5 ? 'Learn the landmark dates' : 'Practise the order of events')))); }
  }
  var TIP = { mt: 'Settle the pair of which you are certain first, and strike every option that breaks it.', ch: 'Find the earliest and the latest item first. Two fixed ends usually leave a single option.', st: 'Judge every statement on its own before looking at the combinations.', s2: 'The two statements are independent. Decide on each of them separately.', ar: 'Decide first whether both statements are true, and only then whether one explains the other.', mcq: 'Say the answer before reading the options.', math: 'Write the working down, because the wrong figures are chosen to fit common slips.', di: 'Read the units and the headings of the table before the question.', cp: 'Look for the sentence in the passage that supports the option.' };
  function formats(F) {
    var S = J.S(), k = {}, d, l; for (d in S.log) { var t = S.log[d].types || {}; Object.keys(t).forEach(function (x) { var a = k[x] || (k[x] = [0, 0]); a[0] += t[x][0]; a[1] += t[x][1]; }); }
    l = Object.keys(k).filter(function (x) { return G.KIND_NAME[x] && k[x][0] >= 5; }).map(function (x) { return [x, k[x][0], U.pct(k[x][0] - k[x][1], k[x][0])]; }).sort(function (a, b) { return b[2] - a[2]; }); if (l.length < 2) return;
    F.box.appendChild(h('section', { class: 'stack' }, h('h2', null, 'Which form of question costs most'), h('ul', { class: 'fade' }, l.map(function (x) { return h('li', null, h('span', null, G.KIND_NAME[x[0]]), h('span', { class: 'fbar', 'aria-hidden': 'true' }, h('i', { style: { width: x[2] + '%' } })), h('b', { class: 'num' }, x[2] + '%'), h('span', { class: 'small muted' }, 'missed of ' + x[1])); })), h('p', null, G.KIND_NAME[l[0][0]] + ' costs you most. ' + (TIP[l[0][0]] || ''))));
  }
  function studio(F) {
    var by = {}; MEM.list('', ['lost']).forEach(function (k) { var w = J.STUDIO.filter(function (s) { return J.RECKEY[k.split(':')[0]] === s.id; })[0]; if (w && w.id !== ID) by[w.id] = (by[w.id] || 0) + 1; }); var l = Object.keys(by); if (!l.length) return;
    F.box.appendChild(h('section', { class: 'stack' }, h('h2', null, 'Missed in the studio'), h('p', null, 'These items could not be recalled at the last attempt. They are repeated in their own workspaces.'), h('ul', { class: 'linklist' }, l.map(function (w) { return h('li', null, h('a', { href: '#' + w + '-revise' }, J.studioOf(w).t), h('span', { class: 'small muted' }, U.n(by[w], 'item'))); }))));
  }

  /* ---------- memorise ---------- */
  function chooser(L, draw) {
    var V = J.S().vis, cs = {}; open(L).forEach(function (x) { cs[x.t] = 1; }); if (V.erc && !cs[V.erc]) V.erc = '';
    return h('div', { class: 'stack' }, U.fieldBar(FL, draw), h('label', { class: 'field' }, 'Cause', (function () { var s = h('select', { class: 'input', onchange: function () { V.erc = s.value; J.save(); draw(); } }, [['', 'Every cause']].concat(CA.filter(function (c) { return cs[c]; }).map(function (c) { return [c, causeOf(c)]; })).map(function (o) { return h('option', { value: o[0], selected: (V.erc || '') === o[0] ? true : null }, o[1]); })); return s; })()));
  }
  function chosenSet(L) { var f = U.curField(FL), c = J.S().vis.erc; return open(L).filter(function (x) { return (!f || x.f === f) && (!c || x.t === c) && J.truth(x.q); }); }
  function rank(x) { var s = MEM.state('er:' + x.id); return s === 'lost' ? 0 : s === 'due' ? 1 : s === 'fresh' ? 2 : s === 'building' ? 3 : 4; }
  function memorise(F) {
    var L = all(), tab = /^sheet/.test(F.arg) ? 'sheet' : 'one', box = h('div', { class: 'stack' }); if (!open(L).length) return none(F);
    U.add(F.box, [U.subTabs(F, [['one', 'One at a time'], ['sheet', 'As a sheet']], tab), chooser(L, draw), box]); draw();
    function draw() {
      box.innerHTML = ''; var l = first(chosenSet(L)), k = l.map(function (x, i) { return [rank(x), i, x]; }).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }).map(function (z) { return z[2]; });
      if (tab === 'sheet') return sheet(box, k, 0);
      U.recallRun(box, k.slice(0, 12).map(function (x) { return function () { return MEM.card('er:' + x.id); }; }), { title: 'Correct statements', noneT: 'No open mistake of this kind', none: 'Choose another field or cause.', again: draw, againT: 'More statements' });
    }
  }
  function sheet(box, l, at) {
    box.innerHTML = ''; var part = l.slice(at, at + 8), got = {}, t0 = Date.now(), say = h('p', { class: 'small', role: 'status' }), pages = Math.ceil(l.length / 8);
    if (!part.length) { box.appendChild(U.empty('No open mistake of this kind', 'Choose another field or cause.')); return; }
    var all = part.map(function (x) { var w = {}; got[x.id] = w; return { x: x, w: w, b: covered(x.q, function (b, t) { var k = b.getAttribute('data-k'); if (!k) { k = 'w' + Math.random(); b.setAttribute('data-k', k); w[k] = 1; b.className = 'hw on'; b.setAttribute('aria-label', t + ', uncovered. Press again if you had not known it.'); } else { w[k] = w[k] ? 0 : 1; b.className = 'hw on' + (w[k] ? '' : ' miss'); b.setAttribute('aria-label', t + (w[k] ? ', known' : ', missed')); } count(); }) }; });
    function count() { var n = 0, k = 0; all.forEach(function (a) { Object.keys(a.w).forEach(function (z) { n++; k += a.w[z]; }); }); say.textContent = n + ' uncovered, ' + k + ' known, ' + (n - k) + ' missed.'; }
    function record(e) {
      var done = all.filter(function (a) { return Object.keys(a.w).length; }), good = 0; if (!done.length) { say.textContent = 'Uncover at least one entry first.'; return; }
      done.forEach(function (a) { var ok = Object.keys(a.w).every(function (z) { return a.w[z]; }) && Object.keys(a.w).length === a.b.n; if (ok) good++; MEM.put('er:' + a.x.id, ok ? 2 : 0, T.fact, (Date.now() - t0) / 1000 / done.length, a.x.u); });
      J.save(true); all.forEach(function (a) { a.b.parts.forEach(function (p) { p[0].disabled = true; }); }); e.currentTarget.disabled = true; say.textContent = 'Recorded: ' + good + ' of ' + U.n(done.length, 'statement') + ' known completely. The others will be asked again.';
    }
    U.add(box, [h('article', { class: 'hsheet' }, h('h2', null, 'Corrected statements'), h('p', { class: 'small muted' }, 'Say each covered part, then touch it. Touch it a second time if you had not known it.'), h('ul', null, all.map(function (a) { return h('li', null, a.b.el); }))), say,
      h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: record }, 'Record this sheet'), at + 8 < l.length ? h('button', { class: 'btn', onclick: function () { sheet(box, l, at + 8); } }, 'Next sheet') : null, at ? h('button', { class: 'btn', onclick: function () { sheet(box, l, at - 8); } }, 'Previous sheet') : null, h('button', { class: 'btn', onclick: function () { U.print('Corrected statements'); } }, 'Print the sheet with gaps'), pages > 1 ? h('span', { class: 'small muted' }, 'Sheet ' + (at / 8 + 1) + ' of ' + pages) : null)]);
  }

  /* ---------- practise ---------- */
  var wanted = '';
  function practise(F) {
    var L = all(), op = open(L), tab = /^swap/.test(F.arg) ? 'swap' : 'again', box = h('div', { class: 'stack loose' }); if (!op.length) return none(F);
    U.add(F.box, [U.subTabs(F, [['again', 'Answer them again'], ['swap', 'What your answer belongs to']], tab), box]); if (tab === 'swap') return swaps(box, op);
    var V = J.S().vis, n = V.ern || 10, rel = false, ul = h('ul', { class: 'sets' }), sets = [['Answered with certainty, but wrong', 'Misconceptions come first, because they feel like knowledge.', op.filter(function (x) { return x.e.c === 3; })], ['Missed more than once', 'The same question has defeated you on at least two occasions.', op.filter(function (x) { return x.e.n > 1; })], ['Due for repetition', 'The interval since the last answer has passed.', op.filter(function (x) { var d = due(x); return d !== null && d <= 0; })]]
      .concat(CA.map(function (c) { return [causeOf(c), LN.ERR[c].d, op.filter(function (x) { return x.t === c; })]; })).concat([['Every open mistake', 'A mixed set in which neighbouring questions come from different topics.', op]]);
    U.add(box, [h('div', { class: 'row filters' }, U.seg([['5', '5'], ['10', '10'], ['20', '20'], ['40', '40']], String(n), function (v) { n = V.ern = +v; J.save(); }, 'Number of questions'), U.seg([['same', 'The same questions'], ['rel', 'Related questions']], 'same', function (v) { rel = v === 'rel'; note.textContent = rel ? TXT[1] : TXT[0]; }, 'Which questions')), null, ul]);
    var TXT = ['The questions appear with their explanations, and a right answer on two later days settles an entry.', 'Other questions on the same facts are drawn from the repository. They show whether the correction holds when the wording changes.'], note = h('p', { class: 'muted' }, TXT[0]); box.insertBefore(note, ul);
    sets.forEach(function (s) { if (!s[2].length) return; ul.appendChild(h('li', null, h('div', null, h('h3', null, s[0]), h('p', { class: 'small muted' }, s[1])), h('span', { class: 'num' }, U.n(s[2].length, 'entry', 'entries')), h('button', { class: 'btn', 'aria-label': 'Begin: ' + s[0], onclick: function () { begin(s); } }, 'Begin'))); });
    function begin(s) {
      var l = ids(first(s[2])); if (!rel) return J.startQuiz({ ids: LN.interleave(l.slice(0, n), function (id) { return G.topicOf(id) || G.unitOf(id); }), title: 'Mistakes: ' + s[0].charAt(0).toLowerCase() + s[0].slice(1) });
      var used = {}, out = []; l.forEach(function (i) { used[i] = 1; }); l.some(function (i) { if (/^[vy]\|/.test(i)) return false; G.related(i, 2, used).forEach(function (r) { if (out.length < n && !used[r]) { used[r] = 1; out.push(r); } }); return out.length >= n; });
      J.startQuiz({ ids: out, title: 'Related questions: ' + s[0].charAt(0).toLowerCase() + s[0].slice(1), none: 'No related question is available for these entries.' });
    }
  }
  /* A question built from the wrong answer: what is true of it? Only facts of the platform's own tables are used. */
  function swap(x) {
    var w = chosen(x), p = x.id.split('|'), c = p[0], t, own, hit, r, H, k, l; if (!w || !named(x)) return null;
    var was = { field: x.f, sub: 'You gave this answer to the question: ' + J.QZ.head(x.q, 220) };
    function out(o) { for (var i in was) o[i] = was[i]; return o.opts.length === 4 && o.opts.filter(function (z) { return z.ok; }).length === 1 ? o : null; }
    if (c === 'pf') { t = G.pairCat(p[1]); own = t.items[+p[2]]; hit = mix(t.items.filter(function (z) { return G.disp(t, z[1]) === w; }))[0]; if (!hit) return null; r = mix(t.items.filter(function (z) { return G.disp(t, z[1]) !== w && z[0] !== own[0] && !t.items.some(function (y) { return y[0] === z[0] && G.disp(t, y[1]) === w; }); })).slice(0, 2); return out({ ask: 'To which of these does “' + w + '” belong?', opts: mix([{ t: hit[0], ok: 1 }, { t: own[0], l: G.disp(t, own[1]) }].concat(r.map(function (z) { return { t: z[0], l: G.disp(t, z[1]) }; }))), why: G.fact(t, hit) + ' ' + G.fact(t, own) }); }
    if (c === 'pr') { t = G.pairCat(p[1]); own = t.items[+p[2]]; hit = t.items.filter(function (z) { return z[0] === w; })[0]; if (!hit) return null; var ok = t.items.filter(function (z) { return z[0] === w; }).map(function (z) { return z[1]; }), seen = {}; seen[hit[1]] = seen[own[1]] = 1; r = mix(t.items.filter(function (z) { if (ok.indexOf(z[1]) >= 0 || seen[z[1]]) return false; seen[z[1]] = 1; return true; })).slice(0, 2); if (ok.indexOf(own[1]) >= 0) return null; return out({ ask: 'What belongs to “' + w + '”?', opts: mix([{ t: G.disp(t, hit[1]), ok: 1 }, { t: G.disp(t, own[1]) }].concat(r.map(function (z) { return { t: G.disp(t, z[1]) }; }))), why: G.fact(t, hit) + ' ' + G.fact(t, own) }); }
    if (/^(ds|dp|dn|df)$/.test(c)) { l = {}; J.dyn.forEach(function (d) { d.kings.forEach(function (z) { if (z.f && x.q.o.indexOf(z.n) >= 0 && !l[z.n]) l[z.n] = [z, d]; }); }); if (!l[w]) return null; k = Object.keys(l); if (k.length < 4) { J.dyn.some(function (d) { return d.id === l[w][1].id && d.kings.some(function (z) { if (z.f && !l[z.n] && k.length < 4) { l[z.n] = [z, d]; k.push(z.n); } return k.length >= 4; }); }); } if (k.length < 4) return null; return out({ ask: 'What is recorded of ' + w + '?', opts: mix(k.slice(0, 4).indexOf(w) < 0 ? k.slice(0, 3).concat(w) : k.slice(0, 4)).map(function (n) { return { t: l[n][0].f.charAt(0).toUpperCase() + l[n][0].f.slice(1), ok: n === w ? 1 : 0, l: n === w ? '' : n }; }), why: w + ' (' + l[w][0].r + ') belonged to the ' + l[w][1].name + '. ' + J.truthText(x.q) }); }
    if (c === 'dm') { l = J.dyn.filter(function (d) { return d.name === w; })[0]; own = G.dynasty(p[1]); if (!l || !own || !l.live.length) return null; hit = mix(l.live)[0].k; k = own.kings[+p[2]]; r = mix(J.dyn.filter(function (d) { return d.era === l.era && d !== l && d !== own && d.live.length; })).slice(0, 2).map(function (d) { return [mix(d.live)[0].k, d]; }); return out({ ask: 'Which of these rulers ' + G.belongs(l) + '?', opts: mix([{ t: hit.n, ok: 1, l: hit.r }, { t: k.n, l: own.name }].concat(r.map(function (z) { return { t: z[0].n, l: z[1].name }; }))), why: hit.n + ' (' + hit.r + ') ' + G.belongs(l) + ', and ' + k.n + ' (' + k.r + ') ' + G.belongs(own) + '.' }); }
    if (c === 'mz') { l = J.places.filter(function (z) { return z.st; }); hit = mix(l.filter(function (z) { return z.st === w; }))[0]; own = x.q.pl; if (!hit || !own) return null; r = mix(l.filter(function (z) { return z.st !== w && z.st !== own.st; })).slice(0, 2); return out({ ask: 'Which of these places lies in present-day ' + w + '?', opts: mix([{ t: hit.n, ok: 1 }, { t: own.n, l: own.st }].concat(r.map(function (z) { return { t: z.n, l: z.st }; }))), why: hit.n + ' lies in ' + hit.st + ', and ' + own.n + ' lies in ' + own.st + '.' }); }
    H = J.histoByName(w); if (H && J.histoAsk) { k = J.histoAsk(H, 'work') || J.histoAsk(H, 'con') || J.histoAsk(H, 'arg'); if (k) return out({ ask: k.ask, opts: k.opts, hint: k.hint, why: 'Your earlier answer was right here. ' + k.why }); }
    return null;
  }
  function swaps(box, op) {
    var L = mix(op), n = 0, good = 0, t0 = Date.now(), at = h('div', { class: 'stack' }), lead = h('p', { class: 'muted' }, 'Each of your wrong answers would have been right somewhere else. Once you know where, it will no longer mislead you.'); U.add(box, [lead, at]);
    if (wanted) { L = op.filter(function (x) { return x.id === wanted; }).concat(L.filter(function (x) { return x.id !== wanted; })); wanted = ''; } step();
    function step() {
      at.innerHTML = ''; var q = null; while (L.length && !q && n < 8) q = swap(L.shift());
      if (!q) { if (!n) { at.appendChild(U.empty('No answer of this kind has been recorded', 'The exercise needs mistakes in which a name, a work, a place or a ruler was chosen wrongly.')); return; } J.labResult('answer-swap', good, n, null, Math.max(1, Math.round((Date.now() - t0) / 60000))); at.appendChild(h('section', { class: 'card' }, h('h2', null, good + ' of ' + n + ' placed correctly'), h('p', null, good === n ? 'You know where each of these answers belongs.' : 'The ones that you missed will turn up again as long as their questions are open.'), h('button', { class: 'btn primary', onclick: U.route }, 'Another round'))); return; }
      n++; at.appendChild(U.choose({ field: q.field, ask: q.ask, sub: q.sub, opts: q.opts, hint: q.hint, why: q.why, done: function (ok) { if (ok) good++; return ''; }, next: step, nextT: n < 8 && L.length ? 'Next answer' : 'See the result' }));
    }
  }

  /* ---------- examine ---------- */
  function examine(F) {
    var op = first(open(all())); if (!op.length) return none(F); var sizes = [10, 20, 30].filter(function (n, i) { return !i || op.length > [10, 20, 30][i - 1]; }), n = Math.min(op.length, sizes[Math.min(1, sizes.length - 1)]), info = h('p', null);
    function set() { info.textContent = 'The test holds ' + U.n(Math.min(n, op.length), 'question') + ' and lasts ' + U.mins(Math.round(Math.min(n, op.length) * 72 / 60)) + '. Answers given with certainty and repeated mistakes come first in the selection, and the questions are then mixed.'; }
    set(); F.box.appendChild(h('section', { class: 'card' }, h('h2', null, 'A test of your own mistakes'), sizes.length > 1 ? U.seg(sizes.map(function (z) { return [String(z), z + ' questions']; }), String(n), function (v) { n = +v; set(); }, 'Length of the test') : null, info, h('p', { class: 'muted' }, 'There are no hints, and explanations appear only after the paper has been submitted. Each right answer counts towards settling its entry.'),
      h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: function () { var l = ids(op.slice(0, n)); J.startQuiz({ ids: LN.interleave(mix(l), function (id) { return G.topicOf(id) || G.unitOf(id); }), title: 'Test of your mistakes', mode: 'test', limit: l.length * 72 }); } }, 'Begin the test'))));
  }

  /* ---------- revise ---------- */
  function revise(F) {
    var op = open(all()), day = {}, now = [], half = op.filter(function (x) { return (x.e.okd || []).length === 1; }), st = MEM.weak('er:').filter(function (k) { return J.S().err[k.slice(3)]; }); if (!op.length && !st.length) return none(F);
    if (F.arg === 'cards') { U.recallRun(F.box, st.slice(0, 15).map(function (k) { return function () { return MEM.card(k); }; }), { title: 'Statements', back: function () { F.go(''); }, noneT: 'No statement is due', none: 'Statements that you have learned here return at widening intervals.' }); return; }
    op.forEach(function (x) { var d = due(x); if (d === null) return; if (d <= 0) now.push(x); else if (d < 14) day[d] = (day[d] || 0) + 1; });
    var mx = Math.max.apply(null, [1, now.length].concat(Object.keys(day).map(function (k) { return day[k]; }))), rows = []; for (var i = 0; i < 14; i++) rows.push([i, i ? day[i] || 0 : now.length]);
    U.add(F.box, [h('section', { class: 'card' }, h('h2', null, now.length ? U.n(now.length, 'mistake') + (now.length === 1 ? ' falls' : ' fall') + ' due today' : 'No mistake falls due today'), h('p', null, now.length ? 'A question that was missed returns on the next day and then at widening intervals, for as long as it is answered correctly.' : 'The next repeats are shown below. Nothing is gained by asking a question again too early.'),
        h('div', { class: 'row' }, now.length ? h('button', { class: 'btn primary', onclick: function () { J.startQuiz({ ids: LN.interleave(ids(first(now)).slice(0, 25), function (id) { return G.topicOf(id) || G.unitOf(id); }), title: 'Mistakes due today' }); } }, now.length > 25 ? 'Repeat the first 25' : 'Repeat them now') : null, st.length ? h('a', { class: 'btn', href: '#' + ID + '-revise-cards' }, 'Recall ' + U.n(st.length, 'statement') + ' that ' + (st.length === 1 ? 'is' : 'are') + ' due') : null)),
      h('section', { class: 'stack' }, h('h2', null, 'The next two weeks'), h('ol', { class: 'days' }, rows.map(function (r) { return h('li', { 'aria-label': (r[0] ? U.date(D.add(D.today(), r[0]), { short: 1 }) : 'Today') + ': ' + U.n(r[1], 'repeat') }, h('b', { class: 'num' }, r[1] ? String(r[1]) : ''), h('i', { style: { height: Math.round(r[1] / mx * 84) + 'px' } }), h('span', null, r[0] ? String(+D.add(D.today(), r[0]).slice(8)) : 'Today')); }))),
      half.length ? h('section', { class: 'stack' }, h('h2', null, U.n(half.length, 'entry', 'entries') + ' one answer short of being settled'), h('ul', { class: 'erl' }, half.slice(0, 6).map(line)), h('div', { class: 'row' }, h('button', { class: 'btn', onclick: function () { J.startQuiz({ ids: ids(half).slice(0, 25), title: 'Nearly settled' }); } }, 'Answer them once more'))) : null]);
  }

  J.V[ID] = function (root, param) { var F = U.studio(root, ID, param); ({ explore: explore, memorise: memorise, practise: practise, examine: examine, revise: revise })[F.mode](F); };
})(window.JRF);
