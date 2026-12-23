/* The flowchart studio. A chart is drawn from left to right on a desktop and from top to bottom on a phone; every step
   opens its explanation, and the same chart can be covered, rebuilt, tested and read through different historians. */
(function (J) {
  'use strict';
  var U = J.UI, h = U.h, MEM = J.mem, T = MEM.T, FL = ['anc', 'med', 'mod', 'wor'];
  var STG = ['Older conditions', 'Nearer causes', 'The event', 'First results', 'Later results'];
  function rnd(l) { return l[Math.floor(Math.random() * l.length)]; }
  function mix(l) { return J.shuffle(l, J.rng(Math.floor(Math.random() * 1e9))); }
  function q(t) { return '“' + t + '”'; }
  function charts(f) { return J.CHART_IDS.map(function (i) { return J.CHARTS[i]; }).filter(function (c) { return !f || c.f === f; }); }
  function say(c, l) { var a = q(c.n[l.a].t), b = q(c.n[l.b].t); return (l.k === 'c' ? a + ' contributed to ' + b + '.' : l.k === 'd' ? 'Whether ' + a + ' contributed to ' + b + ' is disputed.' : a + ' came before ' + b + ' without causing it.') + (l.n ? ' ' + l.n : ''); }
  function who(v) { var H = J.histoByName(v[0]); return H ? H.n : v[0]; }

  J.CHART_HEADS = STG; J.chartSay = say;
  J.chartBoard = function (c, o) { o = o || {}; o.heads = STG; return U.board(c, o); };
  function legend(c) { var ks = ['c', 'd', 's'].filter(function (k) { return c.l.some(function (l) { return l.k === k; }); }), N = { c: 'contributed to the next step', d: 'a disputed connection', s: 'came earlier without causing it' }; return h('ul', { class: 'fc-leg' }, ks.map(function (k) { return h('li', null, h('i', { class: 'lk-' + k, 'aria-hidden': 'true' }), N[k]); })); }
  function asList(c) { return U.fold('The connections in words', h('ul', { class: 'flatlist' }, c.l.map(function (l) { return h('li', null, say(c, l)); }))); }

  /* ---------- the explanation of one step ---------- */
  function panel(c, k, go) {
    var n = c.n[k], inn = c.l.filter(function (l) { return l.b === k; }), out = c.l.filter(function (l) { return l.a === k; }), vs = c.v.filter(function (v) { return (v[2] || []).indexOf(k) >= 0; });
    function row(l, other) { return h('li', null, h('button', { type: 'button', class: 'linkish', onclick: function () { go(other); } }, c.n[other].t), l.k === 'd' ? h('span', { class: 'small muted' }, ' (disputed)') : l.k === 's' ? h('span', { class: 'small muted' }, ' (only a sequence in time)') : null, l.n ? h('span', { class: 'small sub' }, l.n) : null); }
    return h('section', { class: 'fc-panel', tabindex: '-1', 'aria-live': 'polite' }, h('div', { class: 'row between' }, h('span', { class: 'small muted' }, STG[n.g]), MEM.state('nd:' + c.id + '.' + k) === 'fresh' ? null : MEM.pill('nd:' + c.id + '.' + k)), h('h3', null, n.t), h('p', null, n.d),
      h('div', { class: 'evp-cc' }, inn.length ? h('div', null, h('h4', null, 'What came before it'), h('ul', { class: 'flatlist' }, inn.map(function (l) { return row(l, l.a); }))) : null, out.length ? h('div', null, h('h4', null, 'What followed'), h('ul', { class: 'flatlist' }, out.map(function (l) { return row(l, l.b); }))) : null),
      vs.length ? h('div', null, h('h4', null, 'Historians who stress this step'), vs.map(function (v) { return h('p', { class: 'view' }, U.viewLine(v)); })) : null);
  }
  function readings(c, B) {
    if (!c.v.length) return null; var out = h('div', { class: 'stack', 'aria-live': 'polite' }), bar = h('div', { class: 'togglechips' });
    function pick(i) { [].forEach.call(bar.children, function (b, j) { b.setAttribute('aria-pressed', String(j === i + 1)); }); out.innerHTML = ''; var v = c.v[i]; B.mark(null); B.stress(v ? v[2] : null); if (v) { var r = v[3] && U.sourceOf(v[3]); out.appendChild(h('p', { class: 'view' }, U.viewLine(v), r ? h('span', { class: 'small muted' }, ' ', h('a', { href: '#source-' + r.id }, h('i', null, r.title))) : null)); out.appendChild(h('p', { class: 'small muted' }, 'The steps that this reading stresses are marked in the chart. Other readings give the same steps another weight.')); } }
    bar.appendChild(h('button', { type: 'button', 'aria-pressed': 'true', onclick: function () { pick(-1); } }, 'All steps equally')); c.v.forEach(function (v, i) { bar.appendChild(h('button', { type: 'button', 'aria-pressed': 'false', onclick: function () { pick(i); } }, who(v))); });
    return h('section', { class: 'stack' }, h('h3', null, 'Read the chart through a historian'), bar, out);
  }

  /* ---------- questions drawn from a chart ---------- */
  J.chartQuestions = function (c, kinds) {
    var out = [], K = c.o, mem = function (a) { return ['nd:' + c.id + '.' + a, T.cause, /^W/.test(c.u) ? '' : c.u]; }, pool = charts(c.f), base = { field: c.f };
    function linked(a, b) { return c.l.some(function (l) { return (l.a === a && l.b === b) || (l.a === b && l.b === a); }); }
    function put(x) { for (var i in base) if (x[i] == null) x[i] = base[i]; out.push(x); }
    c.l.filter(function (l) { return l.k === 'c'; }).forEach(function (l) {
      var w1 = mix(K.filter(function (k) { return k !== l.a && !linked(l.a, k) && c.n[k].g >= c.n[l.a].g; })), w2 = mix(K.filter(function (k) { return k !== l.b && !linked(k, l.b) && c.n[k].g <= c.n[l.b].g + 1; }));
      if (w1.length >= 3) put({ k: 'next', ask: 'In the chart ' + q(c.t) + ', which step did ' + q(c.n[l.a].t) + ' lead to directly?', opts: mix([{ t: c.n[l.b].t, ok: 1 }].concat(w1.slice(0, 3).map(function (k) { return { t: c.n[k].t }; }))), hint: c.n[l.a].d, why: say(c, l) + ' ' + c.n[l.b].d, mem: [mem(l.a)], link: l });
      if (w2.length >= 3) put({ k: 'cause', ask: 'In the chart ' + q(c.t) + ', which of these contributed directly to ' + q(c.n[l.b].t) + '?', opts: mix([{ t: c.n[l.a].t, ok: 1 }].concat(w2.slice(0, 3).map(function (k) { return { t: c.n[k].t }; }))), hint: c.n[l.b].d, why: say(c, l) + ' ' + c.n[l.a].d, mem: [mem(l.b)], link: l });
    });
    c.x.forEach(function (x) { var good = mix(c.l.filter(function (l) { return l.k === 'c'; })).slice(0, 3); if (good.length === 3) put({ k: 'wrong', ask: 'Which of these causal statements is wrong?', sub: c.t, opts: mix([{ t: q(c.n[x[0]].t) + ' contributed to ' + q(c.n[x[1]].t), ok: 1 }].concat(good.map(function (l) { return { t: q(c.n[l.a].t) + ' contributed to ' + q(c.n[l.b].t) }; }))), hint: 'Ask for each pair which of the two came first.', why: x[2], mem: [mem(x[1])], bad: x }); });
    c.l.forEach(function (l) { if (l.k === 'c' && Math.random() < .7) return; put({ k: 'kind', ask: 'What is the relation between ' + q(c.n[l.a].t) + ' and ' + q(c.n[l.b].t) + '?', sub: c.t, opts: [{ t: 'The first contributed to the second', ok: l.k === 'c' }, { t: 'The first came earlier, but did not cause the second', ok: l.k === 's' }, { t: 'Whether the first contributed to the second is disputed', ok: l.k === 'd' }], hint: 'To come before something is not yet to cause it. Ask by what means the first could have produced the second.', why: say(c, l), mem: [mem(l.b)], link: l }); });
    K.forEach(function (k) { var o = mix(K.filter(function (z) { return z !== k; })).slice(0, 3); put({ k: 'step', ask: 'Which step is described here?', sub: c.n[k].d, opts: mix([{ t: c.n[k].t, ok: 1 }].concat(o.map(function (z) { return { t: c.n[z].t }; }))), hint: 'It belongs to the group ' + q(STG[c.n[k].g]) + '.', why: say(c, c.l.filter(function (l) { return l.a === k || l.b === k; })[0]), mem: [mem(k)] }); });
    c.v.forEach(function (v) { var me = who(v), o = mix(pool.reduce(function (a, z) { return a.concat(z.v.map(who)); }, []).filter(function (n, i, l) { return n !== me && l.indexOf(n) === i && !c.v.some(function (y) { return who(y) === n; }); })).slice(0, 3); if (o.length === 3) put({ k: 'view', ask: 'Whose reading of ' + q(c.t) + ' is this?', sub: 'This author ' + v[1].replace(/^(He|She) /, ''), opts: mix([{ t: me, ok: 1 }].concat(o.map(function (n) { return { t: n }; }))), hint: 'The first letter of the family name is ' + me.split(' ').pop().charAt(0) + '.', why: me + '. It is one reading among several.', mem: [] }); });
    return kinds ? out.filter(function (x) { return kinds.indexOf(x.k) >= 0; }) : out;
  };

  /* ---------- the workspace ---------- */
  J.V.flowcharts = function (root, param) { var F = U.studio(root, 'flowcharts', param); ({ explore: explore, memorise: memorise, practise: practise, examine: examine, revise: revise })[F.mode](F); };
  function list(F) {
    var f = U.curField(FL); U.add(F.box, [U.fieldBar(FL, U.route), h('ul', { class: 'seqs' }, charts(f).map(function (c) { var n = c.o.filter(function (k) { return MEM.state('nd:' + c.id + '.' + k) !== 'fresh'; }).length; return h('li', { class: 'f-' + c.f }, h('a', { href: '#flowcharts-' + F.mode + '-' + c.id }, h('b', null, c.t)), h('p', { class: 'small' }, c.q), h('span', { class: 'small muted' }, U.n(c.o.length, 'step') + (n ? ', ' + n + ' of them recalled at least once' : ''))); }))]);
  }
  function head(c) { return [h('div', { class: 'row between' }, U.field(c.f), J.vault.button('ch', c.id)), h('h2', null, c.t), h('p', { class: 'lead' }, c.q)]; }
  var tall = U.boardTall;
  /* On a phone the explanation opens beneath the group in which the step stands */
  function place(B, k, p) { var old = B.el.parentNode && B.el.parentNode.querySelector('.fc-panel'); if (old) old.remove(); if (tall(B)) B.cells[k].closest('.fc-col').after(p); else B.el.after(p); B.redraw(); }
  function explore(F) {
    var c = J.CHARTS[F.arg]; if (!c) return list(F); var B = J.chartBoard(c, { pick: open }), first = c.o.filter(function (k) { return c.n[k].g === 2; })[0];
    function open(k) { B.stress(null); B.mark(k); place(B, k, panel(c, k, function (o) { open(o); B.cells[o].focus({ preventScroll: !tall(B) }); })) }
    var near = c.tp && J.topic(c.tp), seqs = Object.keys(J.DOSSIER || {}).filter(function (i) { return J.DOSSIER[i].ch === c.id; });
    U.add(F.box, head(c).concat([legend(c), h('div', { class: 'stack' }, B.el), readings(c, B), h('div', { class: 'row' }, h('a', { class: 'btn primary', href: '#flowcharts-practise-rebuild-' + c.id }, 'Rebuild it from memory'), h('a', { class: 'btn', href: '#flowcharts-memorise-' + c.id }, 'Cover parts of it'), h('a', { class: 'btn', href: '#flowcharts-examine-' + c.id }, 'Take a test on this chart')), asList(c),
      seqs.length || near ? h('p', { class: 'small' }, near ? ['Topic: ', h('a', { href: '#learn-' + c.tp }, near.t), '. '] : null, seqs.length ? ['Events: ', seqs.map(function (i, n) { return [n ? '; ' : '', h('a', { href: '#event-' + i }, J.events[i].t)]; }), '.'] : null) : null, h('a', { class: 'small', href: '#flowcharts-explore' }, 'All flowcharts')]));
    setTimeout(function () { if (B.el.isConnected && !tall(B)) open(first); }, 40);
  }
  function memorise(F) {
    var c = J.CHARTS[F.arg]; if (!c) return list(F); var what = 'before', box = h('div', { class: 'stack' }); U.add(F.box, head(c).concat([box])); draw();
    function draw() {
      box.innerHTML = ''; var n = 0, tot = 0, stat = h('p', { class: 'small muted', role: 'status' }), hid = {}; c.o.forEach(function (k) { var g = c.n[k].g; if (what === 'all' ? g !== 2 : what === 'before' ? g < 2 : what === 'after' ? g > 2 : false) { hid[k] = 1; tot++; } });
      var B = J.chartBoard(c, { cell: function (s, k) { return hid[k] ? h('button', { type: 'button', class: 'fc-n hid', onclick: function () { lift(k); } }, h('span', null, 'Say it, then uncover')) : null; }, pick: function (k) { if (!hid[k]) { B.mark(k); place(B, k, panel(c, k, function (o) { if (!hid[o]) { B.mark(o); place(B, o, panel(c, o, function () {})); } })); } } });
      function lift(k) {
        var nn = h('button', { type: 'button', class: 'fc-n was', onclick: function () { B.mark(k); } }, c.n[k].t); B.set(k, nn); hid[k] = 0; B.mark(k);
        var p = h('section', { class: 'fc-panel' }, h('h3', null, c.n[k].t), h('p', null, c.n[k].d), h('div', { class: 'row' }, h('button', { class: 'btn good', onclick: function () { rate(2); } }, 'I had recalled it'), h('button', { class: 'btn bad', onclick: function () { rate(0); } }, 'I had not')));
        function rate(r) { MEM.put('nd:' + c.id + '.' + k, r, T.cause, 10, c.u); if (r) n++; p.querySelector('.row').replaceWith(h('p', { class: 'small muted' }, MEM.next('nd:' + c.id + '.' + k))); say2(); } place(B, k, p); p.querySelector('.btn').focus({ preventScroll: !tall(B) });
      }
      function say2() { var l = Object.keys(hid).filter(function (k) { return hid[k]; }).length; stat.textContent = l ? U.n(l, 'step') + ' still covered, ' + n + ' recalled.' : tot ? 'Every step is uncovered. ' + n + ' of ' + tot + ' had been recalled.' : ''; }
      U.add(box, [U.seg([['none', 'Read'], ['before', 'Cover the causes'], ['after', 'Cover the results'], ['all', 'Cover both']], what, function (v) { what = v; draw(); }, 'What is covered'), B.el, stat, h('div', { class: 'row' }, h('a', { class: 'btn', href: '#flowcharts-practise-rebuild-' + c.id }, 'Rebuild it from memory'), h('a', { class: 'btn ghost', href: '#flowcharts-memorise' }, 'All flowcharts'))]); say2();
    }
  }
  var TABS = [['rebuild', 'Rebuild a chart'], ['missing', 'Missing connection'], ['wrong', 'Wrong connection'], ['kind', 'Cause or sequence']], LR = ['Three gaps', 'Half of it', 'All but the event'];
  function practise(F) {
    var tab = (/^(rebuild|missing|wrong|kind)/.exec(F.arg) || ['rebuild'])[0], one = J.CHARTS[F.arg.slice(tab.length + 1)], box = h('div', { class: 'stack loose' }); U.add(F.box, [U.subTabs(F, TABS, tab), one ? null : U.fieldBar(FL, run), tab === 'rebuild' ? h('div', { class: 'row' }, U.levelPick('chart', LR, run)) : null, box]); run();
    function run() { var c = one || rnd(charts(U.curField(FL))); box.innerHTML = ''; if (tab === 'rebuild') rebuild(box, c, run); else ask(box, c, tab, run); }
  }
  function ask(box, c, tab, again) {
    var Q = rnd(J.chartQuestions(c, tab === 'missing' ? ['next', 'cause'] : [tab])); if (!Q) { again(); return; }
    var links = tab === 'missing' ? c.l.filter(function (l) { return l !== Q.link; }) : tab === 'wrong' ? c.l.filter(function (l) { return l.k === 'c'; }).concat([{ a: Q.bad[0], b: Q.bad[1], k: 'c' }]) : c.l.filter(function (l) { return l !== Q.link; }), B = J.chartBoard(c, { links: links });
    U.add(box, [h('div', { class: 'row' }, U.field(c.f), h('span', { class: 'small muted' }, c.t)), h('p', { class: 'muted' }, tab === 'missing' ? 'One line has been taken out of the chart.' : tab === 'wrong' ? 'One line in the chart does not belong there.' : 'The line between the two steps has been taken out.'), B.el,
      U.choose({ field: c.f, ask: Q.ask, sub: tab === 'wrong' ? null : Q.sub === c.t ? null : Q.sub, opts: Q.opts, hint: Q.hint, why: Q.why, done: function (ok, hp) { Q.mem.forEach(function (m) { MEM.put(m[0], ok ? hp ? 1 : 2 : 0, m[1], 20, m[2]); }); J.labResult('flow-' + tab, ok ? 1 : 0, 1, c.u, 1); if (Q.link) { var full = J.chartBoard(c, {}); B.el.replaceWith(full.el); full.mark(Q.link.b); } return ''; }, next: again, nextT: 'Next connection' }), h('p', { class: 'small' }, h('a', { href: '#flowcharts-explore-' + c.id }, 'Open the whole chart'))]);
  }
  function rebuild(box, c, again) {
    var lv = U.levelOf('chart', 3), can = c.o.filter(function (k) { return c.n[k].g !== 2; }), n = lv === 1 ? 3 : lv === 2 ? Math.ceil(can.length / 2) : can.length, gap = mix(can).slice(0, n), extra = lv === 3 ? mix(charts(c.f).filter(function (z) { return z !== c; }).reduce(function (a, z) { return a.concat(z.o.map(function (k) { return z.n[k].t; })); }, [])).slice(0, 2) : [];
    U.add(box, [h('div', { class: 'row' }, U.field(c.f), h('span', { class: 'small muted' }, extra.length ? 'Two steps in the list belong to other charts.' : 'Return each step to its place.')), h('h2', null, c.t),
      U.rebuild(c, { heads: STG, gap: gap, extra: extra, about: function (k) { return c.n[k].d; }, item: 'nd:' + c.id + '.', type: T.cause, unit: c.u, lab: 'flow-rebuild', level: ['chart', 3], again: again, againT: 'Another chart', open: ['Open the whole chart', 'flowcharts-explore-' + c.id] })]);
  }
  function examine(F) {
    var one = J.CHARTS[F.arg], box = h('div', { class: 'stack loose' }); F.box.appendChild(box);
    U.add(box, [one ? null : U.fieldBar(FL, U.route), h('section', { class: 'card' }, h('h2', null, one ? 'Eight questions on ' + q(one.t) : 'Ten questions on cause and consequence'), h('p', null, 'There are no hints and no chart to look at. The explanations follow when the test has been submitted.'), h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: start }, 'Begin'), one ? h('a', { class: 'btn', href: '#flowcharts-explore-' + one.id }, 'Return to the chart') : null))]);
    function start() { var L = [], f = U.curField(FL), kinds = ['next', 'cause', 'wrong', 'kind', 'step', 'view']; if (one) { kinds.forEach(function (k) { L = L.concat(mix(J.chartQuestions(one, [k])).slice(0, k === 'cause' || k === 'step' ? 2 : 1)); }); } else mix(charts(f)).slice(0, 10).forEach(function (c, i) { var x = rnd(J.chartQuestions(c, [kinds[i % 6]])) || rnd(J.chartQuestions(c)); if (x) L.push(x); }); while (!one && L.length < 10) L.push(rnd(J.chartQuestions(rnd(charts(f))))); L = mix(L).slice(0, one ? 8 : 10); box.innerHTML = ''; U.examRun(box, L, { limit: L.length * 60, lab: 'flow-test' }); }
  }
  J.CARDS.nd = function (ref) { var id = 'nd:' + ref, a = id.slice(3).split('.'), c = J.CHARTS[a[0]], n = c && c.n[a[1]]; if (!n) return null; var out = c.l.filter(function (l) { return l.a === a[1] && l.k === 'c'; }), inn = c.l.filter(function (l) { return l.b === a[1] && l.k === 'c'; }), back = !inn.length || (out.length && Math.random() < .5); if (!inn.length && !out.length) return { id: id, type: T.fact, unit: c.u, field: c.f, ask: 'What should be said about this step: ' + q(n.t) + '?', sub: c.t, hints: [], say: n.d, more: h('p', { class: 'small' }, h('a', { href: '#flowcharts-explore-' + c.id }, 'Open the chart')) }; return { id: id, type: T.cause, unit: c.u, field: c.f, ask: back ? 'What did ' + q(n.t) + ' lead to?' : 'What contributed to ' + q(n.t) + '?', sub: c.t, hints: [n.d], say: h('ul', { class: 'flatlist' }, (back ? out : inn).map(function (l) { var o = c.n[back ? l.b : l.a]; return h('li', null, h('b', null, o.t), '. ', o.d); })), more: h('p', { class: 'small' }, h('a', { href: '#flowcharts-explore-' + c.id }, 'Open the chart')) }; };
  function revise(F) {
    var w = MEM.weak('nd:'), all = MEM.list('nd:'), box = h('div', { class: 'stack' }); if (!all.length) { F.box.appendChild(U.empty('No chart has been worked on yet', 'Rebuild a chart once. The steps that you miss will return here.', h('a', { class: 'btn primary', href: '#flowcharts-practise-rebuild' }, 'Rebuild a chart'))); return; }
    U.add(F.box, [h('p', null, w.length ? U.n(w.length, 'step') + ' of your charts should be recalled again.' : 'No step is due today. Each one returns on the day on which it is likely to be forgotten.'), box]); if (!w.length) return;
    U.recallRun(box, w.slice(0, 15).map(function (id) { return MEM.card(id); }), { title: 'Weak steps' });
  }
})(window.JRF);
