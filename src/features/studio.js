/* The historiography studio: debates, a comparison matrix, contested concepts and the primary-source laboratory. */
(function (J) {
  'use strict';
  var U = J.UI, h = U.h;
  function who(p) { return p.hid ? h('a', { href: '#histo-' + p.hid }, p.n) : p.n; }
  function work(p) { return p.lib ? h('a', { href: '#source-' + p.lib }, h('i', null, p.w)) : h('i', null, p.w); }
  function refs(l) { return h('ul', { class: 'biblio' }, (l || []).map(function (id) { var r = U.sourceOf(id); return r ? h('li', null, U.cite(r), ' ', h('a', { class: 'small', href: '#source-' + id }, 'Record')) : null; })); }
  J.V.studio = function (root, param) {
    var S = J.S(), p = String(param || ''), tab = p.split('-')[0];
    if (tab === 'source' && p.length > 7) return source(root, p.slice(7)); if (tab === 'concept' && p.length > 8) return concept(root, p.slice(8));
    tab = /^(debates|matrix|concepts|sources)$/.test(tab) ? tab : S.studioTab || 'debates';
    root.appendChild(U.pageHead('Historiography studio', 'The same past, read through different questions and different evidence. Schools are treated here as conversations with internal disagreement and not as single voices.'));
    root.appendChild(U.seg([['debates', 'Debates'], ['matrix', 'Comparison matrix'], ['concepts', 'Contested concepts'], ['sources', 'Source laboratory']], tab, function (v) { S.studioTab = v; J.save(); if (param) U.go('studio'); else U.route(); }, 'Part of the studio'));
    ({ debates: debates, matrix: matrix, concepts: concepts, sources: sources })[tab](root);
  };
  function debates(root) {
    var S = J.S(), g = {}, order = []; J.DEBATES.forEach(function (d) { var k = d.u[0]; if (!g[k]) { g[k] = []; order.push(k); } g[k].push(d); });
    order.sort(function (a, b) { return J.units.indexOf(J.unit(a)) - J.units.indexOf(J.unit(b)); }).forEach(function (k) { root.appendChild(h('section', { class: 'stack' }, h('h2', null, J.unitLabel(k, 1)), h('ul', { class: 'shelf' }, g[k].map(function (d) { return h('li', null, h('a', { href: '#debate-' + d.id }, h('span', { class: 'bk' }, d.t), h('span', { class: 'by' }, d.q)), h('span', { class: 'side small muted' }, U.n(d.pos.length, 'position'), S.debates[d.id] ? h('span', { class: 'pill good' }, 'Argued') : null)); })))); });
  }
  function matrix(root) {
    var S = J.S(), f = S.mxF || (S.mxF = { d: '', q: '' }), rows = []; J.DEBATES.forEach(function (d) { d.pos.forEach(function (p) { rows.push([d, p]); }); });
    var sel = h('select', { class: 'input', onchange: function () { f.d = sel.value; J.save(); draw(); } }, [h('option', { value: '' }, 'Every debate')].concat(J.DEBATES.map(function (d) { return h('option', { value: d.id, selected: f.d === d.id ? true : null }, d.t); }))), inp = h('input', { class: 'input', type: 'search', value: f.q, placeholder: 'A historian, method or word', oninput: function () { f.q = inp.value; draw(); } }), box = h('div'), hide = false;
    root.appendChild(h('div', { class: 'row filters' }, h('label', { class: 'field' }, 'Debate', sel), h('label', { class: 'field' }, 'Search', inp), h('label', { class: 'row small' }, h('input', { type: 'checkbox', onchange: function (e) { hide = e.target.checked; draw(); } }), 'Hide the historians for recall'))); root.appendChild(box);
    function draw() { var q = f.q.trim().toLowerCase(), l = rows.filter(function (r) { return (!f.d || r[0].id === f.d) && (!q || (r[1].n + r[1].w + r[1].cq + r[1].m + r[1].claim).toLowerCase().indexOf(q) >= 0); }); box.innerHTML = ''; box.appendChild(l.length ? U.table(['Historian', 'Work', 'Central question', 'Method and evidence', 'Interpretation'], l.map(function (r) { var p = r[1], n = hide ? h('button', { class: 'hidden-name', 'aria-label': 'Uncover the name', onclick: function () { n.classList.remove('hidden-name'); n.removeAttribute('aria-label'); } }, p.n) : who(p); return [n, h('span', null, hide ? '' : work(p), !hide && p.y ? ' (' + p.y + ')' : ''), p.cq, p.m, p.claim]; }), 'matrix') : h('p', { class: 'muted' }, 'Nothing matches.')); }
    draw();
  }
  function concepts(root) { root.appendChild(h('ul', { class: 'shelf' }, J.CONCEPTS.slice().sort(function (a, b) { return a.t < b.t ? -1 : 1; }).map(function (c) { return h('li', null, h('a', { href: '#studio-concept-' + c.id }, h('span', { class: 'bk' }, c.t), h('span', { class: 'by' }, c.def))); }))); }
  function concept(root, id) {
    var c = J.CONCEPTS.filter(function (x) { return x.id === id; })[0]; if (!c) { U.go('studio-concepts'); return; }
    U.crumbs([['Historiography studio', 'studio'], ['Contested concepts', 'studio-concepts'], [c.t]]); root.appendChild(U.pageHead(c.t, c.def));
    root.appendChild(h('div', { class: 'prose' }, h('h2', null, 'Competing explanations'), c.by.map(function (b) { return h('p', null, h('b', null, b.hid ? h('a', { href: '#histo-' + b.hid }, b.n) : b.n), b.lib && U.sourceOf(b.lib) ? [', ', h('a', { href: '#source-' + b.lib }, h('i', null, U.sourceOf(b.lib).title))] : '', '. ', b.d); }), h('h2', null, 'A caution'), h('p', null, c.caution), c.u ? h('p', null, 'Relevant to ', c.u.map(function (u, i) { return [i ? ', ' : '', h('a', { href: '#unit-' + u }, J.unitLabel(u, 1))]; }), '.') : null));
    if (c.see) root.appendChild(h('p', null, 'See also ', c.see.map(function (k, i) { var x = J.CONCEPTS.filter(function (y) { return y.id === k; })[0]; return x ? [i ? ', ' : '', h('a', { href: '#studio-concept-' + k }, x.t)] : null; }), '.'));
    var l = J.CONCEPTS.map(function (x) { return x.id; }), i = l.indexOf(id); root.appendChild(h('div', { class: 'row between' }, i ? h('a', { class: 'btn', href: '#studio-concept-' + l[i - 1] }, 'Previous concept') : h('span'), i < l.length - 1 ? h('a', { class: 'btn', href: '#studio-concept-' + l[i + 1] }, 'Next concept') : null));
  }

  /* ---------- one debate ---------- */
  J.V.debate = function (root, id) {
    var d = J.DEBATES.filter(function (x) { return x.id === id; })[0], S = J.S(); if (!d) { U.go('studio-debates'); return; }
    U.crumbs([['Historiography studio', 'studio'], ['Debates', 'studio-debates'], [d.t]]); root.appendChild(U.pageHead(d.t, d.q));
    root.appendChild(h('div', { class: 'prose' }, [].concat(d.intro).map(function (p) { return U.mdEl('p', p); })));
    root.appendChild(h('section', { class: 'stack' }, h('h2', null, 'Positions'), h('div', { class: 'posgrid' }, d.pos.map(function (p) { return h('article', { class: 'pos' }, h('h3', null, who(p)), h('p', { class: 'small' }, work(p), p.y ? ' (' + p.y + ')' : ''), h('p', null, U.plain(p.claim)), h('dl', { class: 'small' }, h('div', null, h('dt', null, 'Question asked'), h('dd', null, p.cq)), h('div', null, h('dt', null, 'Method and evidence'), h('dd', null, p.m)))); }))));
    root.appendChild(h('div', { class: 'prose' }, d.agree ? [h('h2', null, 'Where they agree'), h('p', null, U.plain(d.agree))] : null, d.open ? [h('h2', null, 'What remains open'), h('p', null, U.plain(d.open))] : null, d.exam ? [h('h2', null, 'In the examination'), h('p', null, U.plain(d.exam))] : null));
    root.appendChild(match(d)); root.appendChild(argue(d));
    root.appendChild(h('section', { class: 'stack' }, h('h2', null, 'References'), refs(d.refs), d.topics && d.topics.length ? h('p', null, 'Topics: ', d.topics.map(function (t, i) { return J.topic(t) ? [i ? '; ' : '', h('a', { href: '#learn-' + t }, J.topic(t).t)] : null; })) : null, h('button', { class: 'linkish small', onclick: function () { U.report('debate', d.id, d.t); } }, 'Report an academic error')));
  };
  /* who said it: each interpretation is shown without its author */
  function match(d) {
    var box = h('section', { class: 'card' }), ps = J.shuffle(d.pos.slice(), J.rng(J.hash(d.id + J.date.today()))), i = 0, ok = 0; box.appendChild(h('h2', null, 'Attribute the interpretation')); var body = h('div', { class: 'stack' }); box.appendChild(body);
    function show() {
      body.innerHTML = ''; if (i >= ps.length) { J.labResult('debate-' + d.id, ok, ps.length, d.u[0], 2); U.add(body, [h('p', null, ok + ' of ' + ps.length + ' attributed correctly.'), h('button', { class: 'btn', onclick: function () { i = ok = 0; show(); } }, 'Try again')]); return; }
      var p = ps[i], o = J.shuffle(d.pos.map(function (x) { return x.n; }).filter(function (n, k, l) { return l.indexOf(n) === k; }), J.rng(J.hash(d.id + i))), names = p.n.split(/ /).slice(-1)[0], hid = U.plain(p.claim).split(new RegExp('\\b' + names + '(?:\u2019s)?\\b')).join('the author'); U.add(body, [h('blockquote', { class: 'extract' }, h('p', null, hid)), h('div', { class: 'row' }, o.map(function (n) { return h('button', { class: 'btn', onclick: function (e) { var r = n === p.n; if (r) ok++; [].forEach.call(e.currentTarget.parentNode.children, function (b) { b.disabled = true; if (b.textContent === p.n) b.classList.add('on'); }); U.add(body, [h('p', { role: 'status' }, r ? 'Correct. ' : 'This is ' + p.n + '. ', 'The argument is made in ', h('i', null, p.w), '.'), h('button', { class: 'btn primary', onclick: function () { i++; show(); } }, i + 1 < ps.length ? 'Next' : 'See the result')]); } }, n); }))]);
    }
    show(); return box;
  }
  /* argue a position, then meet the strongest reply to it */
  function argue(d) {
    var S = J.S(), old = S.debates[d.id], box = h('section', { class: 'card' }), body = h('div', { class: 'stack' }); U.add(box, [h('h2', null, 'Argue a position'), h('p', { class: 'muted' }, 'Choose a side and defend it in a paragraph. You will then be shown a rival interpretation to answer.'), old ? h('p', { class: 'small muted' }, 'Last argued on ' + U.date(old.at) + ' for ' + old.side + '.') : null, body]);
    var CR = ['It names a historian and a work', 'It states the question the historian asked', 'It cites evidence, not only opinion', 'It grants what the other side explains better'];
    function pick() { body.innerHTML = ''; body.appendChild(h('div', { class: 'row' }, d.pos.map(function (p) { return h('button', { class: 'btn', onclick: function () { write(p); } }, p.n); }))); }
    function write(p) {
      var other = J.shuffle(d.pos.filter(function (x) { return x !== p; }), J.rng(Date.now()))[0] || p, a = h('textarea', { class: 'input', rows: 6 }), b = h('textarea', { class: 'input', rows: 5 }); body.innerHTML = '';
      U.add(body, [h('label', { class: 'field' }, 'The case for ' + p.n, a), h('button', { class: 'btn primary', onclick: function (e) { if (a.value.trim().split(/\s+/).length < 25) { U.toast('Develop the case a little further: at least twenty-five words'); a.focus(); return; } e.currentTarget.remove(); a.readOnly = true; reply(); } }, 'Hear the reply')]); a.focus();
      function reply() { U.add(body, [h('blockquote', { class: 'extract' }, h('p', null, h('b', null, other.n + ': '), U.plain(other.claim)), h('p', { class: 'small muted' }, 'Method and evidence: ' + other.m)), h('label', { class: 'field' }, 'Your answer to ' + other.n, b), h('button', { class: 'btn primary', onclick: function (e) { if (b.value.trim().split(/\s+/).length < 15) { U.toast('Answer the objection before you finish'); b.focus(); return; } e.currentTarget.remove(); judge(); } }, 'Assess the argument')]); b.focus(); }
      function judge() { var c = CR.map(function (t) { var i = h('input', { type: 'checkbox' }); return [i, h('label', { class: 'row' }, i, h('span', null, t))]; }); U.add(body, [h('fieldset', { class: 'plain' }, h('legend', null, 'Judge your own answer'), c.map(function (x) { return x[1]; })), h('button', { class: 'btn primary', onclick: function () { var n = c.filter(function (x) { return x[0].checked; }).length; S.debates[d.id] = { at: J.date.today(), side: p.n, a: a.value.trim(), b: b.value.trim(), n: n }; J.labResult('argue-' + d.id, n, CR.length, d.u[0], 8); J.save(true); body.innerHTML = ''; U.add(body, [h('p', null, 'Saved. The answer meets ' + n + ' of ' + CR.length + ' criteria.' + (n < CR.length ? ' Look again at the positions above for what is missing.' : '')), h('button', { class: 'btn', onclick: pick }, 'Argue another side')]); } }, 'Save the argument')]); }
    }
    pick(); return box;
  }

  /* ---------- primary-source laboratory ---------- */
  var ASK = [['who', 'Who produced it?'], ['when', 'When, and how close was it to what it describes?'], ['forwhom', 'For whom was it made?'], ['purpose', 'For what purpose?'], ['can', 'What can it establish?'], ['cannot', 'What can it not establish?']];
  function sources(root) { var S = J.S(); root.appendChild(h('p', { class: 'muted' }, 'Read the extract or description, answer six questions about it, and then compare your answers with the commentary.')); root.appendChild(h('ul', { class: 'shelf' }, J.PRIMARY.map(function (p) { return h('li', null, h('a', { href: '#studio-source-' + p.id }, h('span', { class: 'bk' }, p.t), h('span', { class: 'by' }, p.kind)), S.lab['source-' + p.id] ? h('span', { class: 'side small muted' }, 'Examined on ' + U.date(S.lab['source-' + p.id].at)) : null); }))); }
  function source(root, id) {
    var p = J.PRIMARY.filter(function (x) { return x.id === id; })[0], S = J.S(); if (!p) { U.go('studio-sources'); return; }
    U.crumbs([['Historiography studio', 'studio'], ['Source laboratory', 'studio-sources'], [p.t]]); root.appendChild(U.pageHead(p.t, p.kind + (p.u ? '. ' + J.unitLabel(p.u, 1) : '')));
    if (p.img) root.appendChild(h('figure', { class: 'plate' }, h('img', { src: p.img.src, alt: p.img.alt, loading: 'lazy', width: p.img.w, height: p.img.h }), h('figcaption', { class: 'small muted' }, p.img.cap)));
    if (p.about) root.appendChild(h('div', { class: 'prose' }, h('p', null, p.about)));
    if (p.extract) root.appendChild(h('figure', { class: 'stack' }, h('blockquote', { class: 'extract' }, String(p.extract.text).split('\n').map(function (t) { return h('p', null, t); })), h('figcaption', { class: 'small muted' }, p.extract.cite)));
    var box = h('section', { class: 'stack' }), inp = {}; root.appendChild(box);
    ASK.forEach(function (a) { inp[a[0]] = h('textarea', { class: 'input', rows: 2 }); }); U.add(box, [h('h2', null, 'Examine it'), ASK.map(function (a) { return h('label', { class: 'field' }, a[1], inp[a[0]]); }), h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: show }, 'Compare with the commentary'))]);
    function show() {
      var mine = ASK.filter(function (a) { return inp[a[0]].value.trim(); }).length; box.innerHTML = ''; U.add(box, [h('h2', null, 'Commentary'), ASK.map(function (a) { var v = inp[a[0]].value.trim(); return h('div', { class: 'cmt' }, h('h3', null, a[1]), v ? h('p', { class: 'mine' }, h('b', null, 'You wrote: '), v) : null, h('p', null, U.plain(p[a[0]]))); }), p.debate ? h('p', null, 'The source is used in the debate on ', h('a', { href: '#debate-' + p.debate }, (J.DEBATES.filter(function (d) { return d.id === p.debate; })[0] || { t: 'this subject' }).t), '.') : null, p.lib && U.sourceOf(p.lib) ? h('p', null, 'Edition or translation: ', U.cite(U.sourceOf(p.lib)), ' ', h('a', { href: '#source-' + p.lib }, 'Record')) : null, qs(p), h('div', { class: 'row' }, h('a', { class: 'btn', href: '#studio-sources' }, 'Another source'))]);
      J.labResult('source-' + p.id, mine, ASK.length, p.u, 6); box.scrollIntoView({ block: 'start', behavior: 'smooth' });
    }
  }
  function qs(p) { if (!p.qs || !p.qs.length) return null; return h('div', { class: 'stack' }, h('h3', null, 'Questions on the source'), p.qs.map(function (q) { var out = h('p', { role: 'status' }), row = h('div', { class: 'opts' }, q.o.map(function (o, k) { return h('button', { class: 'opt', onclick: function () { [].forEach.call(row.children, function (b, i) { b.disabled = true; if (i === q.a) b.classList.add('right'); else if (i === k) b.classList.add('wrong'); }); out.textContent = (k === q.a ? 'Correct. ' : 'The answer is \u201C' + q.o[q.a] + '\u201D. ') + q.ex; } }, h('span', { class: 'k' }, String(k + 1)), h('span', null, o)); })); return h('div', { class: 'stack' }, h('p', null, h('b', null, q.q)), row, out); })); }
})(window.JRF);
