/* One index over the whole platform. The command palette and the search page both use J.search(query, limit). */
(function (J) {
  'use strict';
  var U = J.UI, h = U.h, G = J.G, IDX = null;
  function strip(s) { return String(s || '').replace(/\*\*/g, ''); }
  function year(y) { return G.fmtYear(y); }
  function build() {
    var I = []; function add(g, ic, t, s, go, body, w) { I.push({ g: g, ic: ic, t: t, s: s || '', go: go, w: w || 0, tl: t.toLowerCase(), b: (t + ' ' + (s || '') + ' ' + (body || '')).toLowerCase() }); }
    Object.keys(J.ROUTES).forEach(function (k) { var r = J.ROUTES[k]; if (r.d && (!r.cloud || J.cloudOn())) add('Screens', 'home', r.t, r.d, k, '', 4); });
    J.units.forEach(function (u) { add('Units', 'book', J.unitLabel(u.id, 1), u.syl, 'unit-' + u.id, '', 4); });
    J.topics.forEach(function (t) { add('Topics', 'book', t.t, J.unitLabel(t.u, 1), 'learn-' + t.id, strip((t.p || []).join(' ')) + ' ' + (t.m || []).map(function (m) { return m.join(' '); }).join(' '), 7); });
    J.historians.forEach(function (x) { add('Historians', 'library', x.n, x.w.slice(0, 2).map(function (w) { return J.H.show(w.t) + (w.y !== null ? ' (' + J.H.yl(w) + ')' : ''); }).join('; '), 'histo-' + x.id, x.w.map(function (w) { return w.t; }).join(' ') + ' ' + x.i.join(' '), 6); });
    J.hConcepts.forEach(function (c) { add('Concepts', 'library', c.t, c.m + ' (' + J.H.byId[c.h].n + ')', 'histo-' + c.h, '', 4); }); J.hSchools.forEach(function (s) { add('Schools', 'library', s.n, strip(s.core), 'histo-' + s.id, '', 3); });
    J.CONCEPTS.forEach(function (c) { add('Concepts', 'library', c.t, c.def, 'studio-concept-' + c.id, '', 6); }); J.DEBATES.forEach(function (d) { add('Debates', 'library', d.t, d.q, 'debate-' + d.id, d.pos.map(function (p) { return p.n + ' ' + p.w; }).join(' '), 6); }); J.LIB.forEach(function (r) { add('Sources', 'library', r.title, r.author + (r.publicationYear ? ', ' + r.publicationYear : ''), 'source-' + r.id, r.sum, 5); }); J.PRIMARY.forEach(function (p) { add('Primary sources', 'library', p.t, p.kind, 'studio-source-' + p.id, p.about, 5); });
    J.dyn.forEach(function (d) { add('Dynasties', 'clock', d.name, d.region + ', ' + d.span + (d.capital ? '. Capital: ' + d.capital : ''), 'dyn-' + d.id, '', 5); d.kings.forEach(function (k) { if (!k.skip) add('Rulers', 'clock', k.n, d.name + ', ' + k.r + (k.f ? '. ' + k.f : ''), 'dyn-' + d.id, '', 4); }); });
    J.events.forEach(function (e) { add('Events', 'clock', e.t, (e.approx ? 'about ' : '') + year(e.y), 'timeline', '', 2); });
    J.pairs.forEach(function (p) { p.items.forEach(function (it) { add('Facts', 'target', it[0] + ': ' + (p.year ? year(it[1]) : it[1]), p.lh + ' and ' + p.rh.toLowerCase(), 'glossary', '', 1); }); });
    J.places.forEach(function (pl) { add('Places', 'map', pl.n, [pl.note, pl.st].filter(Boolean).join('. '), 'maps-' + pl.layer, '', 1); }); J.diagrams.forEach(function (d) { add('Diagrams', 'grid', d.t, J.unitLabel(d.u, 1), 'diag-' + d.id, d.body, 4); });
    return I;
  }
  J.search = function (q, limit) {
    IDX = IDX || build(); var ws = String(q || '').toLowerCase().split(/\s+/).filter(function (w) { return w.length > 1; }), ql = ws.join(' '), out = []; if (!ws.length) return [];
    IDX.forEach(function (e) { if (!ws.every(function (w) { return e.b.indexOf(w) >= 0; })) return; var sc = e.w; if (e.tl === ql) sc += 100; else if (e.tl.indexOf(ql) === 0) sc += 60; else if (e.tl.indexOf(ql) >= 0) sc += 40; ws.forEach(function (w) { if (e.tl.indexOf(w) >= 0) sc += 10; }); out.push([sc, e]); });
    return out.sort(function (a, b) { return b[0] - a[0]; }).slice(0, limit || 60).map(function (x) { return x[1]; });
  };
  J.V.search = function (root) {
    var inp = h('input', { class: 'input big-input', type: 'search', placeholder: 'A ruler, book, term, place or year', value: J.searchQ || '', 'aria-label': 'Search the platform', autocomplete: 'off' }), out = h('div', { class: 'stack' }), t = null;
    root.appendChild(U.pageHead('Search', 'Topics, historians, sources, debates, concepts, dynasties, rulers, dated events, places and diagrams.')); U.add(root, [inp, out]);
    function draw() {
      out.innerHTML = ''; J.searchQ = inp.value; if (inp.value.trim().length < 2) return; var res = J.search(inp.value, 80), g = {}, order = []; res.forEach(function (e) { if (!g[e.g]) { g[e.g] = []; order.push(e.g); } g[e.g].push(e); });
      out.appendChild(h('p', { class: 'small muted', role: 'status' }, res.length ? U.n(res.length, 'result') + (res.length === 80 ? ', the closest ones' : '') : 'Nothing was found. Try fewer or shorter words.'));
      order.forEach(function (k) { out.appendChild(h('section', null, h('h2', null, k), h('ul', { class: 'shelf' }, g[k].slice(0, 12).map(function (e) { return h('li', null, h('a', { href: '#' + e.go }, h('span', { class: 'bk' }, e.t), h('span', { class: 'by' }, e.s.length > 200 ? e.s.slice(0, 200).replace(/\s+\S*$/, '') + '\u2026' : e.s))); })))); });
    }
    inp.addEventListener('input', function () { clearTimeout(t); t = setTimeout(draw, 120); }); draw(); if (!inp.value) setTimeout(function () { inp.focus(); }, 30);
  };
})(window.JRF);
