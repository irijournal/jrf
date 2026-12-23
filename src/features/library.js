/* Research section page, the source library and one page for each source. */
(function (J) {
  'use strict';
  var U = J.UI, h = U.h, ST = [['', 'Not begun'], ['want', 'To read'], ['reading', 'Reading'], ['read', 'Read'], ['understood', 'Understood'], ['applied', 'Applied in answers']];
  function rec(id) { var S = J.S(); return S.lib[id] || {}; }
  function edit(id, fn) { var S = J.S(), r = S.lib[id] || (S.lib[id] = {}); fn(r); r.at = J.date.today(); J.save(); }
  J.READST = ST; J.libEdit = edit;
  function stName(k) { return (ST.filter(function (x) { return x[0] === (k || ''); })[0] || ST[0])[1]; }
  function surname(r) { var a = (r.author || r.title).split(/,| and /)[0].trim().split(' '); return (a[a.length - 1] + ' ' + (r.author || '')).toLowerCase(); }
  J.libSort = function (a, b) { return surname(a) < surname(b) ? -1 : surname(a) > surname(b) ? 1 : (a.publicationYear || 0) - (b.publicationYear || 0); };
  function units(r) { return (r.units || []).filter(function (u) { return J.unit(u); }); }

  J.V.research = function (root) {
    var S = J.S(), hub = U.hub(root, 'research'), rd = J.LIB.filter(function (r) { return rec(r.id).st === 'reading'; }), d = J.DEBATES[J.date.num() % J.DEBATES.length], c = J.CONCEPTS[J.date.num() % J.CONCEPTS.length];
    root.appendChild(h('div', { class: 'today-two' }, h('div', { class: 'stack loose' },
      d ? h('section', { class: 'card hero sq' }, h('p', { class: 'small' }, 'Debate for today'), h('p', { class: 'what' }, d.t), h('p', null, d.q), h('div', { class: 'row' }, h('a', { class: 'btn herb', href: '#debate-' + d.id }, 'Read the debate'))) : null,
      h('section', { class: 'stack' }, h('h2', null, 'Books in progress'), rd.length ? h('ul', { class: 'linklist' }, rd.map(function (r) { return h('li', null, h('div', null, h('a', { href: '#source-' + r.id }, h('i', null, r.title)), h('div', { class: 'small muted' }, r.author || ''))); })) : h('p', { class: 'muted' }, 'No book is marked as being read. Set the state of a book on its page in the library, and it will appear here.')),
      c ? h('section', { class: 'stack' }, h('h2', null, c.t), h('p', null, c.def), h('p', null, h('a', { href: '#studio-concept-' + c.id }, 'Competing explanations of the term'))) : null),
      h('section', { class: 'stack' }, h('h2', null, 'In this section'), hub.dir)));
  };

  /* ---------- the catalogue ---------- */
  J.V.library = function (root, param) {
    var S = J.S(), f = S.libF || (S.libF = { c: 'core', q: '', s: '' }), unit = J.unit(param) ? param : null, cat = !unit && J.LIBCATS.some(function (c) { return c.id === param; }) ? param : unit ? '' : f.c, conf = J.LIB.filter(function (r) { return r.verified; }).length;
    root.appendChild(U.pageHead(unit ? 'Sources for ' + J.unitLabel(unit, 1) : 'Source library', unit ? 'Books, primary sources and documents mapped to this unit.' : U.num(J.LIB.length) + ' sources, of which the bibliographic details of ' + U.num(conf) + ' have been compared with a public catalogue. Details that could not be confirmed are left blank.'));
    if (!unit) root.appendChild(h('div', { class: 'togglechips', role: 'group', 'aria-label': 'Collections' }, [{ id: '', t: 'All' }].concat(J.LIBCATS).map(function (c) { return h('button', { 'aria-pressed': String(cat === c.id), onclick: function () { f.c = c.id; J.save(); if (param) U.go('library'); else U.route(); } }, c.t); })));
    var C = J.LIBCATS.filter(function (c) { return c.id === cat; })[0]; if (C) root.appendChild(h('p', { class: 'muted' }, C.d));
    var inp = h('input', { class: 'input', type: 'search', placeholder: 'Title, author or argument', value: f.q, oninput: function () { f.q = inp.value; J.save(); draw(); } }), sel = h('select', { class: 'input', onchange: function () { f.s = sel.value; J.save(); draw(); } }, [h('option', { value: '' }, 'Any state')].concat(ST.slice(1).map(function (x) { return h('option', { value: x[0], selected: f.s === x[0] ? true : null }, x[1]); }))), box = h('div', { class: 'stack' });
    root.appendChild(h('div', { class: 'row filters' }, h('label', { class: 'field' }, 'Search', inp), h('label', { class: 'field' }, 'Your reading', sel))); root.appendChild(box);
    function draw() {
      box.innerHTML = ''; var q = f.q.trim().toLowerCase(), l = J.LIB.filter(function (r) { return (unit ? units(r).indexOf(unit) >= 0 : J.inCollection(r, cat)) && (!f.s || rec(r.id).st === f.s) && (!q || (r.title + ' ' + (r.author || '') + ' ' + (r.sum || '') + ' ' + (r.args || []).join(' ')).toLowerCase().indexOf(q) >= 0); });
      l.sort(function (a, b) { return a.sourceType - b.sourceType || J.libSort(a, b); }); box.appendChild(h('p', { class: 'small muted', role: 'status' }, U.n(l.length, 'source'))); if (!l.length) { box.appendChild(h('p', { class: 'muted' }, 'No source matches. Clear the search or choose another collection.')); return; }
      var ul = h('ul', { class: 'shelf' }); l.forEach(function (r) { var st = rec(r.id).st; ul.appendChild(h('li', null, h('a', { href: '#source-' + r.id }, h('span', { class: 'bk' }, r.title), h('span', { class: 'by' }, (r.author || J.TIERS[r.sourceType].t) + (r.role ? ', ' + r.role : '') + (r.publicationYear ? ', ' + r.publicationYear : ''))), h('span', { class: 'side small' }, h('span', { class: 'muted' }, J.TIERS[r.sourceType].s), st ? h('span', { class: 'pill' }, stName(st)) : null))); }); box.appendChild(ul);
    }
    draw(); root.appendChild(U.fold('How sources are graded', h('div', { class: 'prose' }, h('p', null, 'The library distinguishes five kinds of source, because a preparation manual and an inscription do not support a statement in the same way.'), h('ol', null, [1, 2, 3, 4, 5].map(function (i) { return h('li', null, h('b', null, J.TIERS[i].t + '. '), J.TIERS[i].d); })), h('p', null, 'Where an official document and a guidebook disagree about the examination, the official document is followed.'))));
  };

  /* ---------- one source ---------- */
  J.V.source = function (root, id) {
    var r = U.sourceOf(id), S = J.S(); if (!r) { root.appendChild(U.empty('This source is not in the library', 'The address may belong to an earlier edition of the catalogue.', h('a', { class: 'btn', href: '#library' }, 'Open the library'))); return; }
    var x = rec(id); U.crumbs([['Source library', 'library'], [r.title]]);
    root.appendChild(U.pageHead(h('i', null, r.title), (r.author || '') + (r.role ? ', ' + r.role : '')));
    root.appendChild(h('div', { class: 'row' }, h('span', { class: 'pill' }, J.TIERS[r.sourceType].t), h('span', { class: 'pill ' + (r.verified ? 'good' : 'warn') }, r.verified ? 'Details confirmed' : 'Details not confirmed'), r.core ? h('span', { class: 'pill accent' }, 'Core textbook') : null));
    root.appendChild(h('div', { class: 'today-two' }, h('div', { class: 'stack loose' },
      h('section', { class: 'prose' }, h('h2', null, 'What it is'), h('p', null, r.sum || 'No summary has been written yet.'), r.args && r.args.length ? [h('h2', null, 'Principal arguments'), r.args.map(function (a) { return h('p', null, a); })] : null, r.crit ? [h('h2', null, 'How it has been received'), h('p', null, r.crit)] : null),
      tracker()),
      h('div', { class: 'stack loose' },
        h('section', { class: 'card' }, h('h2', null, 'Bibliographic record'), h('dl', { class: 'chron rec' }, [['Author', r.author], ['Role', r.role], ['First published', r.publicationYear], ['Publisher', r.publisher], ['Edition', r.edition], ['ISBN', r.isbn], ['Written or compiled', r.period], ['Collections', J.LIBCATS.filter(function (c) { return J.inCollection(r, c.id); }).map(function (c) { return c.t; }).join(', ')]].filter(function (y) { return y[1]; }).map(function (y) { return h('div', null, h('dt', null, y[0]), h('dd', null, String(y[1]))); })), h('p', { class: 'small muted' }, J.LIBREV(r)), h('div', { class: 'row' }, h('button', { class: 'btn small', onclick: function (e) { var s = document.createElement('div'); s.appendChild(U.cite(r)); U.copy(s.textContent, e.currentTarget); } }, 'Copy the reference'), r.url ? h('a', { class: 'btn small', href: r.url, target: '_blank', rel: 'noopener' }, 'Open the document') : null, h('button', { class: 'btn small', onclick: function () { U.report('source', r.id, r.title); } }, 'Report an error'))),
        h('section', { class: 'card' }, h('h2', null, 'In the syllabus'), units(r).length ? h('p', null, units(r).map(function (u, i) { return [i ? ', ' : '', h('a', { href: '#unit-' + u }, J.unitLabel(u, 1))]; })) : null, r.topics && r.topics.length ? h('ul', { class: 'flatlist' }, r.topics.filter(function (t) { return J.topic(t); }).map(function (t) { return h('li', null, h('a', { href: '#learn-' + t }, J.topic(t).t)); })) : h('p', { class: 'small muted' }, 'General reading for the units named above.')),
        links())));
    function links() {
      var ds = J.DEBATES.filter(function (d) { return d.pos.some(function (p) { return p.lib === r.id; }) || (d.refs || []).indexOf(r.id) >= 0; }), pr = J.PRIMARY.filter(function (p) { return p.lib === r.id; });
      if (!ds.length && !(r.relatedHistorians || []).length && !pr.length) return null;
      return h('section', { class: 'card' }, h('h2', null, 'Related material'), ds.length ? h('p', null, 'Debates: ', ds.map(function (d, i) { return [i ? '; ' : '', h('a', { href: '#debate-' + d.id }, d.t)]; })) : null, pr.length ? h('p', null, 'Source laboratory: ', pr.map(function (d, i) { return [i ? '; ' : '', h('a', { href: '#studio-source-' + d.id }, d.t)]; })) : null, (r.relatedHistorians || []).length ? h('p', null, 'Historians: ', (r.relatedHistorians || []).map(function (k, i) { return [i ? ', ' : '', h('a', { href: '#histo-' + k }, (J.HNAMES || {})[k] || k)]; })) : null, h('p', null, h('a', { href: '#graph-b:' + r.id }, 'See its place in the knowledge graph')));
    }
    function tracker() {
      var box = h('section', { class: 'card' }), nt = h('textarea', { class: 'input', rows: 4 }), ar = h('textarea', { class: 'input', rows: 3 }), ch = h('input', { class: 'input', placeholder: 'Chapter or section title' }), qt = h('textarea', { class: 'input', rows: 2 }), pg = h('input', { class: 'input', placeholder: 'Page, with the edition' }); nt.value = x.pos || ''; ar.value = x.arg || '';
      var cl = h('ul', { class: 'flatlist' }), ql = h('div', { class: 'stack' });
      function chapters() { cl.innerHTML = ''; (x.ch || []).forEach(function (c, i) { cl.appendChild(h('li', { class: 'row between' }, h('label', { class: 'row' }, h('input', { type: 'checkbox', checked: c.d ? true : null, onchange: function (e) { edit(id, function (y) { y.ch[i].d = e.target.checked ? J.date.today() : ''; }); x = rec(id); prog(); } }), h('span', null, c.t)), h('button', { class: 'linkish small', 'aria-label': 'Remove ' + c.t, onclick: function () { edit(id, function (y) { y.ch.splice(i, 1); }); x = rec(id); chapters(); prog(); } }, 'Remove'))); }); }
      function quotes() { ql.innerHTML = ''; (x.quo || []).forEach(function (q, i) { ql.appendChild(h('blockquote', { class: 'extract' }, h('p', null, q.t), h('p', { class: 'small muted' }, q.p ? 'Page ' + q.p : 'No page recorded, so do not quote it in an answer', ' ', h('button', { class: 'linkish', onclick: function () { edit(id, function (y) { y.quo.splice(i, 1); }); x = rec(id); quotes(); } }, 'Remove')))); }); }
      var pb = h('div'); function prog() { pb.innerHTML = ''; var l = x.ch || [], d = l.filter(function (c) { return c.d; }).length; if (l.length) U.add(pb, [h('p', { class: 'small muted' }, d + ' of ' + U.n(l.length, 'chapter') + ' finished'), U.bar(U.pct(d, l.length), 'thin', 'Chapters finished')]); }
      chapters(); quotes(); prog();
      U.add(box, [h('h2', null, 'Your reading'), h('p', { class: 'small muted' }, 'A book that has been read has not always been understood, and one that has been understood has not always been used. The states below keep the three apart.'),
        U.seg(ST, x.st || '', function (v) { edit(id, function (y) { y.st = v; y.rv = v === 'read' || v === 'understood' || v === 'applied' ? J.date.add(J.date.today(), v === 'read' ? 7 : 30) : ''; }); if (v === 'reading') J.activity('research', 1, units(r)[0]); U.route(); }, 'State of reading'), x.rv ? h('p', { class: 'small' }, 'Return to it on ' + U.date(x.rv, { wd: 1 }) + ' and see whether you can still state its argument.') : null,
        U.fold('Chapters', h('div', { class: 'stack' }, pb, cl, h('div', { class: 'row' }, ch, h('button', { class: 'btn small', onclick: function () { if (!ch.value.trim()) return; edit(id, function (y) { (y.ch = y.ch || []).push({ t: ch.value.trim(), d: '' }); }); x = rec(id); ch.value = ''; chapters(); prog(); ch.focus(); } }, 'Add the chapter'))), (x.ch || []).length > 0),
        U.fold('The argument in your own words', h('div', { class: 'stack' }, h('label', { class: 'field' }, 'What does the author argue, and on what evidence?', ar), h('label', { class: 'field' }, 'Where does it stand among other interpretations?', nt), h('button', { class: 'btn small', onclick: function () { edit(id, function (y) { y.arg = ar.value.trim(); y.pos = nt.value.trim(); }); J.activity('research', 5, units(r)[0]); J.checkBadges(); U.toast('Saved'); } }, 'Save')), !!(x.arg || x.pos)),
        U.fold('Quotations', h('div', { class: 'stack' }, ql, h('label', { class: 'field' }, 'Passage', qt), h('label', { class: 'field' }, 'Page', pg), h('button', { class: 'btn small', onclick: function () { if (!qt.value.trim()) return; edit(id, function (y) { (y.quo = y.quo || []).push({ t: qt.value.trim(), p: pg.value.trim() }); }); x = rec(id); qt.value = pg.value = ''; quotes(); } }, 'Add the quotation')), (x.quo || []).length > 0),
        h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: function () { J.need(['topics', 'bank', 'practice']).then(function () { var ids = J.bookQuestions(r); if (!ids.length) { U.toast('No question is linked to this source yet'); return; } J.startQuiz({ ids: ids, title: r.title }); }); } }, 'Answer related questions'))]);
      return box;
    }
  };
  /* Questions naming the author or the work, then questions on the topics the source is mapped to */
  J.bookQuestions = function (r) {
    var G = J.G, H = J.H, a = [], k = (r.title || '').toLowerCase().split(/[:,]/)[0]; (r.relatedHistorians || []).slice(0, 2).forEach(function (id) { if (H.byId[id] && (r.author || '').indexOf(H.byId[id].n.split(' ').slice(-1)[0]) >= 0) a = a.concat(H.idsFor(id)); }); H.works.forEach(function (o, i) { if (k.length > 6 && H.show(o.w.t).toLowerCase().indexOf(k) === 0) a.push('rw|' + i + '|0'); });
    var b = []; (r.topics || []).slice(0, 4).forEach(function (t) { var T = J.topic(t); if (T) (T.q || []).forEach(function (_, i) { b.push('h|' + t + '|' + i); }); }); return G.sample(a, 8).concat(G.sample(b, 10)).filter(function (id, i, l) { return l.indexOf(id) === i; }).slice(0, 15);
  };
  J.readingDue = function () { var S = J.S(), t = J.date.today(); return Object.keys(S.lib).filter(function (k) { return S.lib[k].rv && S.lib[k].rv <= t; }); };
})(window.JRF);
