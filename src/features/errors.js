/* The error notebook: every question missed, the likely cause, a remedy that fits the cause and whether it is settled. */
(function (J) {
  'use strict';
  var U = J.UI, h = U.h, G = J.G, LN = J.learner, D = J.date, QZ = J.QZ;
  var CAUSES = ['fact', 'chron', 'concept', 'histo', 'careless', 'guess'];

  /* What to do about an error depends on its cause */
  J.remedy = function (cause, id) {
    var q = G.get(id), u = q ? q.u : 'H1', t = q && (q.topic || G.topicOf(id));
    if (cause === 'chron') return U.go('lab-chronology' + (/^[HW]/.test(u) ? '-' + u : ''));
    if (cause === 'histo') return U.go('lab-attribution');
    if (cause === 'careless') return U.go('lab-stems');
    if (cause === 'concept' && t) return U.go('learn-' + t);
    if (cause === 'guess') return J.startQuiz({ ids: QZ.order(G.sample(QZ.pool({ units: [u] }), 12, 'calib' + Date.now()), 'interleaved'), title: 'Stating confidence: ' + J.unitLabel(u, 1) });
    /* factual confusion, or a conceptual error outside any topic */
    J.need(['study']).then(function () {
      var ids = J.recallIds(t, u);
      if (ids.length) J.startCardSession(ids, 'Recall cards: ' + (t ? J.topic(t).t : J.unitLabel(u, 1))); else if (t) U.go('learn-' + t); else U.go('unit-' + u);
    });
  };

  J.V.errors = function (root, param) {
    var S = J.S(), f = { cause: CAUSES.indexOf(param) >= 0 ? param : '', unit: J.unit(param) ? param : '', state: 'open', text: '' }, shown = 20;
    root.appendChild(U.pageHead('Error notebook', 'Every question answered incorrectly is kept here with the cause that seems most likely. Confirm or correct the cause, follow the remedy, and an entry closes itself after correct answers on two later days.'));
    var all = LN.errors().filter(function (id) { return G.get(id); });
    if (!all.length) { root.appendChild(U.empty('No errors have been recorded', 'When a question is answered incorrectly in practice, a timed test or a mock paper, it appears here with a suggested cause and a remedy.', h('a', { class: 'btn primary', href: '#practice' }, 'Begin a question set'))); return; }
    var sum = h('div'), bar = h('div', { class: 'filters row' }), box = h('div', { class: 'stack' }); U.add(root, [sum, bar, box]);
    function open() { return all.filter(function (id) { return !S.err[id].res; }); }
    function overview() {
      sum.innerHTML = ''; var op = open(), by = {}; op.forEach(function (id) { var t = S.err[id].t || 'fact'; by[t] = (by[t] || 0) + 1; }); var conf = op.filter(function (id) { return S.err[id].c === 3; }).length;
      sum.appendChild(h('section', { class: 'card' }, h('div', { class: 'row between' }, h('h2', null, U.n(op.length, 'open entry', 'open entries')), h('span', { class: 'muted' }, all.length - op.length + ' settled')),
        op.length ? U.chart.bars({ label: 'Open entries by cause', rows: CAUSES.map(function (c) { return { l: LN.ERR[c].t, v: by[c] || 0, run: function () { f.cause = f.cause === c ? '' : c; f.state = 'open'; filters(); draw(); } }; }) }) : h('p', null, 'Everything recorded so far has been settled.'),
        conf ? h('p', { class: 'small' }, U.n(conf, 'entry', 'entries') + ' ' + (conf === 1 ? 'was' : 'were') + ' answered with certainty. These are misconceptions and not gaps, and they come first in the list.') : null,
        op.length ? h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: function () { J.startQuiz({ ids: sorted(op).slice(0, 30), title: 'Error notebook' }); } }, 'Practise ' + Math.min(30, op.length) + ' open ' + (op.length === 1 ? 'entry' : 'entries')), J.ROUTES['error-review'] ? h('a', { class: 'btn', href: '#error-review-memorise' }, 'Learn the correct statements') : null, h('a', { class: 'btn', href: '#exports-errors' }, 'Print the notebook')) : null));
    }
    function sorted(l) { return l.slice().sort(function (a, b) { var x = S.err[a], y = S.err[b]; return (y.c === 3) - (x.c === 3) || (y.n || 0) - (x.n || 0) || (y.last || 0) - (x.last || 0); }); }
    function sel(label, list, key) { var s = h('select', { class: 'input', onchange: function () { f[key] = s.value; shown = 20; draw(); } }, list.map(function (x) { return h('option', { value: x[0], selected: f[key] === x[0] ? true : null }, x[1]); })); return h('label', { class: 'field' }, label, s); }
    function filters() {
      var us = {}; all.forEach(function (id) { us[S.err[id].u || G.get(id).u] = 1; }); bar.innerHTML = '';
      var tx = h('input', { class: 'input', type: 'search', value: f.text, placeholder: 'A name, place or term', oninput: function () { f.text = tx.value; shown = 20; draw(); } });
      U.add(bar, [sel('State', [['open', 'Open'], ['closed', 'Settled'], ['', 'Open and settled']], 'state'), sel('Cause', [['', 'Every cause']].concat(CAUSES.map(function (c) { return [c, LN.ERR[c].t]; })), 'cause'), sel('Unit', [['', 'Every unit']].concat(J.units.filter(function (u) { return us[u.id]; }).map(function (u) { return [u.id, J.unitLabel(u, 1)]; })), 'unit'), h('label', { class: 'field' }, 'Search the entries', tx)]);
    }
    function match(id) { var e = S.err[id], q = G.get(id); if (f.state === 'open' && e.res || f.state === 'closed' && !e.res) return false; if (f.cause && e.t !== f.cause) return false; if (f.unit && q.u !== f.unit) return false; return !f.text || (q.q + ' ' + q.o.join(' ') + ' ' + (e.note || '')).toLowerCase().indexOf(f.text.toLowerCase()) >= 0; }
    function draw() {
      box.innerHTML = ''; var l = sorted(all.filter(match));
      box.appendChild(h('p', { class: 'muted small', role: 'status' }, l.length ? U.n(l.length, 'entry', 'entries') + ' match.' : 'No entry matches these choices.'));
      l.slice(0, shown).forEach(function (id) { box.appendChild(entry(id)); });
      if (l.length > shown) box.appendChild(h('button', { class: 'btn', onclick: function () { shown += 20; draw(); } }, 'Show more entries'));
    }
    function entry(id) {
      var e = S.err[id], q = G.get(id), c = LN.ERR[e.t] || LN.ERR.fact, d = h('details', { class: 'fold' }, h('summary', null, h('span', null, QZ.head(q, 130), h('span', { class: 'small muted sub' }, J.unitLabel(q.u, 1) + ', missed ' + (e.n === 1 ? 'once' : (e.n || 1) + ' times') + (e.last ? ', last on ' + U.date(D.add(D.today(), e.last - D.num())) : ''))), h('span', { class: 'pill ' + (e.res ? 'good' : e.c === 3 ? 'bad' : 'warn') }, e.res ? 'Settled' : e.c === 3 ? 'Misconception' : c.t)), h('div', { class: 'in stack' }));
      d.addEventListener('toggle', function () { var b = d.querySelector('.in'); if (d.open && !b.children.length) fill(b); });
      function fill(b) {
        b.innerHTML = ''; c = LN.ERR[e.t] || LN.ERR.fact;
        var cs = h('select', { class: 'input', onchange: function () { e.t = cs.value; e.by = 'reader'; J.save(); overview(); fill(b); } }, CAUSES.map(function (k) { return h('option', { value: k, selected: e.t === k ? true : null }, LN.ERR[k].t); }));
        var nt = h('textarea', { class: 'input', rows: '2', placeholder: 'For example: Buxar gave the Company the Diwani; Plassey did not.', onchange: function () { e.note = nt.value.trim(); J.save(); U.toast('Note saved'); } }); nt.value = e.note || '';
        U.add(b, [J.renderQ(q, { picked: e.p, conf: e.c, reveal: true }),
          h('div', { class: 'grid2' }, h('div', { class: 'stack' }, h('label', { class: 'field' }, 'Cause of the error', cs), h('p', { class: 'small muted' }, c.d + ' ' + (e.by === 'reader' ? 'You have set this cause.' : 'This cause is inferred from the format, your stated confidence and the time taken.')), e.by === 'reader' ? null : h('button', { class: 'btn small', onclick: function () { e.by = 'reader'; J.save(); fill(b); } }, 'Confirm this cause')), h('label', { class: 'field' }, 'What went wrong, in your own words', nt)),
          h('div', { class: 'row' }, h('button', { class: 'btn primary small', onclick: function () { J.remedy(e.t, id); } }, c.fix), h('button', { class: 'btn small', onclick: function () { J.startQuiz({ ids: [id].concat(G.related(id, 5)), title: 'This question and related ones' }); } }, 'Practise with related questions'), h('button', { class: 'btn small ghost', onclick: function () { e.res = e.res ? 0 : D.num(); e.okd = []; J.save(); overview(); draw(); } }, e.res ? 'Reopen the entry' : 'Mark as settled')), QZ.tools(q, function () { fill(b); })]);
      }
      return d;
    }
    overview(); filters(); draw();
  };
})(window.JRF);
