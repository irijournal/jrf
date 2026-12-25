/* The historian hub: family trees, profiles with every known relation, two-sided cards and questions that ask for a scholar
   in several ways. */
(function (J) {
  'use strict';
  var U = J.UI, h = U.h, MEM = J.mem, T = MEM.T, KD = ['i', 'a', 'm', 'o'];
  /* the kinds of question that together make a scholar known */
  var NEED = [['work', T.author | T.work, 'principal work'], ['arg', T.argument, 'argument'], ['school', T.school, 'school'], ['date', T.date, 'dates'], ['side', T.critic, 'supporters and opponents']];
  function rnd(l) { return l[Math.floor(Math.random() * l.length)]; }
  function mix(l) { return J.shuffle(l, J.rng(Math.floor(Math.random() * 1e9))); }
  function H(id) { return J.H.byId[id]; }
  function plural(x) { return / and /.test(x.n); }
  function last(x) { return x.n.split(/\s+and\s+/).map(function (s) { return s.split(' ').pop(); }); }
  function hide(x, t) { last(x).forEach(function (s) { if (s.length > 3) t = t.replace(new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(’s)?', 'g'), function (_, p) { return p ? 'the author’s' : 'the author'; }); }); return t; }
  function schools(x) { return x.s.filter(function (s) { return J.H.school[s]; }).map(function (s) { return J.H.schoolName(J.H.school[s].n); }); }
  function tags(x) { return x.s.filter(function (s) { return J.H.school[s]; }).map(function (s) { return J.H.school[s].n.replace(' / ', ' or '); }); }
  function field(x) { return x.r === 'W' ? 'his' : /indopersian|aligarh/.test(x.s.join()) ? 'med' : /itihasa|state-i/.test(x.s.join()) || /^(kosambi|rssharma|thapar|dnjha|bns-yadava|basham|dcsircar|upinder|raychaudhuri|jayaswal|mookerji|altekar|kumkum-roy|uma-chakravarti)$/.test(x.id) ? 'anc' : 'mod'; }
  J.histoField = field;
  function works(x) { return x.w.filter(function (w) { return w.y !== null; }); }
  function era(x) { var y = (x.life.match(/\d+/g) || []).map(Number), b = /BCE/.test(x.life), c; if (!y.length) return works(x).length ? 'a scholar whose works appeared from ' + Math.min.apply(null, works(x).map(function (w) { return w.y; })) + ' onwards' : 'a modern scholar'; c = /th c\./.test(x.life) ? y[0] : Math.ceil(((b ? y[0] : (y[y.length - 1] || y[0])) - (b ? 0 : y.length > 1 ? 30 : -30)) / 100); return 'a writer of the ' + J.centuryName(b ? -c : c); }
  if (!J.centuryName) J.centuryName = function (c) { return c + 'th century'; };
  function rels(id) { return J.RELATIONS.filter(function (r) { return r[0] === id || r[1] === id; }); }
  function need(id) { var x = H(id); return NEED.filter(function (n) { return n[0] === 'work' ? x.w.length : n[0] === 'arg' ? x.i.length + x.c.length : n[0] === 'school' ? schools(x).length : n[0] === 'date' ? works(x).some(function (w) { return !w.approx && w.y > 1700; }) : rels(id).some(function (r) { return r[2] === 'o' || r[2] === 'i'; }); }); }
  function known(id) { var b = (MEM.rec('hi:' + id) || [])[8] || 0; return need(id).filter(function (n) { return b & n[1]; }); }
  function put(id, res, type, sec) { MEM.put('hi:' + id, res, type, sec || 15, 'H10'); }
  function link(id, txt) { return h('a', { href: '#historian-hub-explore-' + id }, txt || H(id).n); }

  J.V['historian-hub'] = function (root, param) { var F = U.studio(root, 'historian-hub', param); ({ explore: explore, memorise: memorise, practise: practise, examine: examine, revise: revise })[F.mode](F); };

  /* ---------- family trees ---------- */
  function tree(f) {
    var n = {}, o = [], l; f.g.forEach(function (g, i) { g.forEach(function (id) { n[id] = { t: H(id).n, g: i }; o.push(id); }); });
    l = J.RELATIONS.filter(function (r) { return n[r[0]] && n[r[1]]; }).map(function (r) { var sw = r[2] !== 'i' && n[r[0]].g > n[r[1]].g; return { a: sw ? r[1] : r[0], b: sw ? r[0] : r[1], k: r[2], n: r[3] }; }); return { f: f.f, n: n, o: o, l: l, id: f.id };
  }
  var HEADS = ['Forerunners', 'Founders', 'Second generation', 'Third generation', 'Heirs and critics'];
  function face(id) { return function (k) { return [U.portrait(k, H(k).n, 38), h('span', null, H(k).n)]; }(id); }
  function legend() { return h('ul', { class: 'fc-leg' }, KD.map(function (k) { return h('li', null, h('i', { class: 'lk-' + k, 'aria-hidden': 'true' }), J.RELK[k][0]); })); }
  function find() {
    var id = 'hh-names', inp = h('input', { class: 'input', type: 'search', list: id, placeholder: 'Name of a historian', 'aria-label': 'Find a historian', onchange: go }), dl = h('datalist', { id: id }, J.historians.map(function (x) { return h('option', { value: x.n }); }));
    function go() { var v = inp.value.trim().toLowerCase(), x = J.historians.filter(function (y) { return y.n.toLowerCase() === v; })[0] || (v.length > 3 && J.historians.filter(function (y) { return y.n.toLowerCase().indexOf(v) >= 0; })[0]); if (x) U.go('historian-hub-explore-' + x.id); }
    return h('form', { class: 'findrow', onsubmit: function (e) { e.preventDefault(); go(); } }, inp, dl, h('button', { class: 'btn' }, 'Open'));
  }
  function pickFam(cur, on) { var s = h('select', { class: 'input', onchange: function () { J.S().vis.fam = s.value; J.save(); on(s.value); } }, J.FAMILIES.map(function (f) { return h('option', { value: f.id, selected: f.id === cur ? true : null }, f.t); })); return h('label', { class: 'field' }, 'Family tree', s); }
  function fam(id) { return J.FAMILIES.filter(function (f) { return f.id === id; })[0]; }
  function explore(F) {
    if (H(F.arg)) return profile(F, H(F.arg)); var f = fam(F.arg) || fam(J.S().vis.fam) || fam('early'), c = tree(f), B = U.board(c, { cls: 'tree', heads: HEADS, pick: open, cell: function (n, k) { return h('button', { type: 'button', class: 'fc-n hc', onclick: function () { open(k); } }, face(k)); } });
    U.add(F.box, [h('div', { class: 'row filters' }, pickFam(f.id, function (v) { U.go('historian-hub-explore-' + v); }), h('div', { class: 'field' }, 'Any of the ' + J.historians.length + ' scholars', find())), h('h2', null, f.t), h('p', { class: 'lead' }, f.d), legend(), h('div', { class: 'stack' }, B.el),
      h('div', { class: 'row' }, h('a', { class: 'btn primary', href: '#historian-hub-practise-tree-' + f.id }, 'Rebuild this tree'), h('a', { class: 'btn', href: '#historian-hub-memorise-' + f.id }, 'Learn these scholars'))]);
    function open(k) { B.mark(k); var p = brief(H(k), open, c.n), old = B.el.parentNode.querySelector('.fc-panel'); if (old) old.remove(); if (U.boardTall(B)) B.cells[k].closest('.fc-col').after(p); else B.el.after(p); B.redraw(); }
    setTimeout(function () { if (B.el.isConnected && !U.boardTall(B)) open(f.g[1][0]); }, 40);
  }
  function relList(x, go, inTree) {
    var R = rels(x.id), G = [['Influenced by', R.filter(function (r) { return r[2] === 'i' && r[1] === x.id; })], ['Influenced', R.filter(function (r) { return r[2] === 'i' && r[0] === x.id; })], ['Worked with', R.filter(function (r) { return r[2] === 'a'; })], ['Similar in method', R.filter(function (r) { return r[2] === 'm'; })], ['Disagreed with', R.filter(function (r) { return r[2] === 'o'; })]].filter(function (g) { return g[1].length; });
    return h('div', { class: 'rels' }, G.map(function (g) { return h('div', { class: 'rel' + (g[0] === 'Disagreed with' ? ' opp' : '') }, h('h4', null, g[0]), h('ul', { class: 'flatlist' }, g[1].map(function (r) { var o = r[0] === x.id ? r[1] : r[0]; return h('li', null, inTree && inTree[o] ? h('button', { type: 'button', class: 'linkish', onclick: function () { go(o); } }, H(o).n) : link(o), h('span', { class: 'small sub' }, r[3])); }))); }));
  }
  function brief(x, go, inTree) { return h('section', { class: 'fc-panel' }, h('div', { class: 'hb' }, U.portrait(x.id, x.n, 84), h('div', { class: 'stack' }, h('h3', null, x.n), h('p', { class: 'small muted' }, [x.life, tags(x).join(', ')].filter(Boolean).join('. ')), x.i[0] ? h('p', null, x.i[0]) : null)), relList(x, go, inTree), h('p', null, h('a', { href: '#historian-hub-explore-' + x.id }, 'Open the full profile'))); }

  /* ---------- a profile ---------- */
  function bookOf(x, w) { var t = w.t.replace(/\s*\([^)]*\)/g, '').toLowerCase().split(/[:,]/)[0]; return J.LIB.filter(function (r) { return t.length > 5 && r.title.toLowerCase().split(/[:,]/)[0] === t && last(x).some(function (s) { return (r.author || '').indexOf(s) >= 0; }); })[0]; }
  function chips(id) { var k = known(id); return h('div', { class: 'need' }, h('span', { class: 'small muted' }, 'Answered without help:'), need(id).map(function (n) { var on = k.indexOf(n) >= 0; return h('span', { class: 'nk' + (on ? ' on' : '') }, on ? U.icon('check', 14) : null, n[2], on ? null : h('span', { class: 'visually-hidden' }, ' not yet')); })); }
  function profile(F, x) {
    U.crumbs([['Learning studio', 'visual'], ['Historian hub', 'historian-hub-explore'], [x.n]]); var c = ego(x), deb = J.DEBATES.filter(function (d) { return d.pos.some(function (p) { return p.hid === x.id; }); }), bk = J.BOOK_IDS.filter(function (i) { var b = J.BOOKS[i]; return (b.cr && b.cr[0] === x.id) || (b.ri && b.ri[0] === x.id); }), own = {}, box = h('div', { class: 'stack' });
    var B = c.o.length > 1 ? U.board(c, { cls: 'tree', heads: c.h, cell: function (n, k) { return k === x.id ? h('div', { class: 'fc-n hc me' }, face(k)) : h('a', { class: 'fc-n hc', href: '#historian-hub-explore-' + k }, face(k)); } }) : null;
    U.add(F.box, [h('section', { class: 'prof f-' + field(x) }, U.portrait(x.id, x.n, 168), h('div', { class: 'stack' }, h('div', { class: 'row between' }, U.field(field(x)), J.vault.button('hi', x.id)), h('h2', null, x.n), h('p', { class: 'muted' }, [x.life, U.list(tags(x))].filter(Boolean).join('. ') + '.'), x.i.map(function (t) { return h('p', null, t); }), chips(x.id))),
      h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: function () { box.innerHTML = ''; quiz(box, x); box.scrollIntoView({ block: 'nearest' }); } }, 'Ask me about ' + (plural(x) ? 'these scholars' : 'this scholar')), h('button', { class: 'btn', onclick: function () { J.need(['practice']).then(function () { J.startQuiz({ ids: J.H.idsFor(x.id), title: x.n }); }); } }, 'Questions in the examination format')), box,
      B ? h('section', { class: 'stack' }, h('h3', null, 'Influences, colleagues and opponents'), legend(), B.el, relList(x)) : null,
      h('div', { class: 'today-two' }, h('section', { class: 'card' }, h('h3', null, 'Publications'), h('p', { class: 'small muted' }, 'Dates refer to the first publication of the original works.'), h('ul', { class: 'flatlist pubs' }, x.w.slice().sort(function (a, b) { return (a.y === null ? 1e9 : a.y) - (b.y === null ? 1e9 : b.y); }).map(function (w) { var r = bookOf(x, w); if (r) own[r.id] = 1; return h('li', null, h('b', { class: 'num' }, w.y === null ? 'no date' : (w.approx ? 'c. ' : '') + J.G.fmtYear(w.y)), ' ', r ? h('a', { href: '#book-library-explore-' + r.id }, h('i', null, J.H.show(w.t))) : h('i', null, J.H.show(w.t))); }))),
        h('section', { class: 'card' }, h('h3', null, 'Terms and debates'), x.c.length ? h('dl', { class: 'chron rec' }, x.c.map(function (k) { return h('div', null, h('dt', null, k[0]), h('dd', null, k[1])); })) : null, deb.length ? h('p', null, 'Takes part in: ', deb.map(function (d, i) { return [i ? '; ' : '', h('a', { href: '#debate-' + d.id }, d.t)]; }), '.') : null, bk.filter(function (i) { return !own[i]; }).length ? h('p', null, 'Appears as critic or rival of: ', bk.map(function (i, n) { return [n ? '; ' : '', h('a', { href: '#book-library-explore-' + i }, h('i', null, U.sourceOf(i).title.split(':')[0]))]; }), '.') : null, h('p', null, h('a', { href: '#histo-' + x.id }, 'Entry in the register of historians')))), J.vault.note('hi', x.id), h('p', null, h('a', { href: '#historian-hub-explore' }, 'All family trees'))]);
  }
  function ego(x) {
    var n = {}, o = [], l = [], R = rels(x.id); n[x.id] = { g: 1, t: x.n }; function add(id, g) { if (!n[id]) { n[id] = { g: g, t: H(id).n }; o.push(id); } }
    R.filter(function (r) { return r[2] === 'i' && r[1] === x.id; }).forEach(function (r) { add(r[0], 0); }); o.push(x.id); R.filter(function (r) { return r[2] === 'a' || r[2] === 'm'; }).slice(0, 5).forEach(function (r) { add(r[0] === x.id ? r[1] : r[0], 1); }); R.filter(function (r) { return r[2] === 'i' && r[0] === x.id; }).slice(0, 7).forEach(function (r) { add(r[1], 2); }); R.filter(function (r) { return r[2] === 'o'; }).slice(0, 7).forEach(function (r) { add(r[0] === x.id ? r[1] : r[0], 3); });
    R.forEach(function (r) { var y = r[0] === x.id ? r[1] : r[0]; if (!n[y]) return; var before = n[y].g === 0; l.push({ a: before ? y : x.id, b: before ? x.id : y, k: r[2], n: r[3] }); }); return { f: field(x), n: n, o: o, l: l, h: ['Influenced by', 'Side by side', 'Influenced', 'Opposite side'] };
  }

  /* ---------- questions ---------- */
  function near(x, n, test) { var l = J.historians.filter(function (y) { return y.id !== x.id && y.r === x.r && Math.abs(y.ix - x.ix) < 45 && (!test || test(y)); }); if (l.length < n) l = J.historians.filter(function (y) { return y.id !== x.id && (!test || test(y)); }); return mix(l).slice(0, n); }
  function share(x, y) { return x.s.some(function (s) { return s !== 'other' && y.s.some(function (z) { return J.H.related(s).indexOf(z) >= 0; }); }); }
  /* kind: work, arg, con, school, date, side, odd. Returns a question for U.choose and U.examRun, or null */
  J.histoAsk = function (x, kind) {
    var o, w, r, why = J.UI.plain(J.H.about(x)), me = ['hi:' + x.id], names = function (l) { return l.map(function (y) { return { t: y.n }; }); }, base = { field: field(x), why: why };
    function out(q) { for (var i in base) if (q[i] == null) q[i] = base[i]; q.x = x; q.mem = [[me[0], q.type, 'H10']]; return q; }
    if (kind === 'work') { w = mix(x.w.filter(function (z) { return !last(x).some(function (s) { return z.t.indexOf(s) >= 0; }) && !/\(/.test(z.t); }))[0]; if (!w) return null; return out({ k: 'work', type: T.author | T.work, ask: 'Who wrote “' + J.H.show(w.t) + '”' + (w.y !== null ? ' (' + (w.approx ? 'c. ' : '') + J.G.fmtYear(w.y) + ')' : '') + '?', opts: mix([{ t: x.n, ok: 1 }].concat(names(near(x, 3)))), hint: schools(x)[0] ? 'The author is connected with ' + schools(x)[0] + '.' : 'It is ' + era(x) + '.' }); }
    if (kind === 'arg') { if (!x.i.length) return null; return out({ k: 'arg', type: T.argument, ask: 'Of whom is this said?', sub: hide(x, rnd(x.i)), opts: mix([{ t: x.n, ok: 1 }].concat(names(near(x, 3, function (y) { return !share(x, y); })))), hint: x.w[0] ? 'A work of the same author is ' + J.H.show(x.w[0].t) + '.' : 'It is ' + era(x) + '.' }); }
    if (kind === 'con') { if (!x.c.length) return null; w = rnd(x.c); return out({ k: 'con', type: T.argument, ask: 'With whom is the term “' + w[0] + '” connected?', opts: mix([{ t: x.n, ok: 1 }].concat(names(near(x, 3, function (y) { return !share(x, y); })))), hint: w[1] + '.' }); }
    if (kind === 'school') { r = x.s.filter(function (s) { return J.H.school[s]; })[0]; if (!r) return null; o = mix(J.hSchools.filter(function (s) { return s.r === x.r && x.s.indexOf(s.id) < 0 && J.H.related(r).indexOf(s.id) < 0; })).slice(0, 3); return out({ k: 'school', type: T.school, ask: 'With which school or tendency ' + (plural(x) ? 'are ' : 'is ') + x.n + ' usually connected?', opts: mix([{ t: J.H.school[r].n, ok: 1 }].concat(o.map(function (s) { return { t: s.n }; }))), hint: x.i[0] ? hide(x, x.i[0]) : '', why: J.H.school[r].core + ' ' + why }); }
    if (kind === 'date') { o = works(x).filter(function (z) { return !z.approx && z.y > 1700; }); if (o.length < 1) return null; w = rnd(o); r = [w.y]; mix([-31, -22, -14, 13, 21, 33]).forEach(function (d) { if (r.length < 4 && w.y + d < 2021) r.push(w.y + d); }); if (r.length < 4) return null; return out({ k: 'date', type: T.date, ask: 'When did “' + J.H.show(w.t) + '” by ' + x.n + ' first appear?', opts: r.sort(function (a, b) { return a - b; }).map(function (y) { return { t: String(y), ok: y === w.y ? 1 : 0 }; }), hint: x.life ? 'The author lived ' + (/^b\. /.test(x.life) ? 'from ' + x.life.slice(3) : 'from ' + x.life) + '.' : 'It appeared in the ' + (Math.floor(w.y / 10) * 10) + 's.' }); }
    if (kind === 'side') { o = rels(x.id).filter(function (z) { return z[2] === 'o' || z[2] === 'i'; }); if (!o.length) return null; r = rnd(o); w = H(r[0] === x.id ? r[1] : r[0]); var all = rels(x.id).map(function (z) { return z[0] === x.id ? z[1] : z[0]; }); return out({ k: 'side', type: T.critic, ask: r[2] === 'o' ? 'Who disagreed directly with ' + x.n + '?' : r[0] === x.id ? 'Whose work was influenced by ' + x.n + '?' : 'Who influenced ' + x.n + '?', opts: mix([{ t: w.n, ok: 1 }].concat(names(near(w, 3, function (y) { return y.id !== x.id && all.indexOf(y.id) < 0; })))), hint: hide(w, hide(x, r[3])), why: r[3] }); }
    if (kind === 'odd') { r = x.s.filter(function (s) { return J.H.school[s] && J.H.school[s].members.length > 3; })[0]; if (!r) return null; o = mix(J.H.school[r].members).slice(0, 3); w = near(x, 1, function (y) { return !o.some(function (z) { return share(z, y); }); })[0]; if (!w) return null; return out({ k: 'odd', type: T.school, ask: 'Three of these belong to one school. Who does not?', opts: mix([{ t: w.n, ok: 1 }].concat(names(o))), hint: J.H.school[r].core, why: 'The other three are connected with ' + J.H.schoolName(J.H.school[r].n) + '. ' + J.UI.plain(J.H.about(w)) }); }
    return null;
  };
  function askInto(box, q, next, nextT) { box.appendChild(U.choose({ field: q.field, ask: q.ask, sub: q.sub, opts: q.opts, hint: q.hint, why: q.why, done: function (ok, hp) { put(q.x.id, ok ? hp ? 1 : 2 : 0, q.type); return MEM.next('hi:' + q.x.id); }, next: next, nextT: nextT })); }
  /* First the kinds that have not yet been answered without help */
  function quiz(box, x, after) {
    var k = known(x.id).map(function (n) { return n[0]; }), L = ['work', 'arg', 'school', 'side', 'date'].sort(function (a, b) { return (k.indexOf(a) >= 0) - (k.indexOf(b) >= 0); }).map(function (z) { return J.histoAsk(x, z) || (z === 'arg' ? J.histoAsk(x, 'con') : null); }).filter(Boolean).slice(0, 4), i = 0; step();
    function step() { box.innerHTML = ''; if (i >= L.length) { box.appendChild(h('div', { class: 'card stack' }, h('p', null, h('b', null, x.n), ': ', known(x.id).length + ' of ' + need(x.id).length + ' kinds of question answered without help.'), chips(x.id), h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: after || function () { box.innerHTML = ''; } }, after ? 'Next card' : 'Close')))); return; } var q = L[i++]; askInto(box, q, step, i < L.length ? 'Next question' : 'See the record'); }
  }

  J.CARDS.hi = function (hid) {
    var x = H(hid); if (!x) return null; var r = MEM.rec('hi:' + hid), w = works(x)[0] || x.w[0], c = x.c[0], s = schools(x), about = J.UI.plain(J.H.about(x)), L = x.w.slice(0, 5), K = [
      [T.person, 'Which scholar is meant?', [c ? 'Signature concept: ' + c[0] + '.' : '', w ? 'Principal work: ' + J.H.show(w.t) + '.' : '', !c && !w ? hide(x, x.i[0] || '') : ''].filter(Boolean).join(' '), [s[0] ? 'The scholar is connected with ' + s[0] + '.' : 'It is ' + era(x) + '.', 'The name begins with “' + x.n.charAt(0) + '”.'], x.n + '. ' + about],
      x.w.length ? [T.work, 'Which works is ' + x.n + ' known for?', '', [c ? 'A concept of the author is “' + c[0] + '”.' : '', 'One of them begins with “' + J.H.show(L[0].t).split(' ').slice(0, 2).join(' ') + '”.'], h('ul', { class: 'flatlist' }, L.map(function (z) { return h('li', null, h('i', null, J.H.show(z.t)), z.y !== null ? ', ' + (z.approx ? 'c. ' : '') + J.G.fmtYear(z.y) : ''); }))] : null,
      x.i.length ? [T.argument, 'What is ' + x.n + ' known for arguing?', '', [w ? 'Think of “' + J.H.show(w.t) + '”.' : '', c ? 'The key term is “' + c[0] + '”.' : ''], h('div', { class: 'stack' }, x.i.map(function (t) { return h('p', null, t); }))] : null,
      s.length ? [T.school, 'With which school or tendency is ' + x.n + ' connected, and what does it hold?', '', [w ? 'Think of “' + J.H.show(w.t) + '”.' : ''], s[0].charAt(0).toUpperCase() + s[0].slice(1) + '. ' + J.H.school[x.s.filter(function (z) { return J.H.school[z]; })[0]].core] : null].filter(Boolean), k = K.filter(function (z) { return !((r || [])[8] & z[0]); })[0] || K[(r ? r[0] : 0) % K.length];
    return { id: 'hi:' + hid, type: k[0], unit: 'H10', field: field(x), ask: k[1], sub: k[2], hints: k[3], say: k[4], more: h('p', { class: 'small' }, h('a', { href: '#historian-hub-explore-' + hid }, 'Open the profile')) };
  };

  /* ---------- two-sided cards ---------- */
  var CORE = ['ranke', 'marx', 'bloch', 'braudel', 'carr', 'collingwood', 'thompson', 'foucault', 'herodotus', 'thucydides', 'ibn-khaldun', 'gibbon', 'kalhana', 'alberuni', 'barani', 'abul-fazl', 'jones', 'mill', 'naoroji', 'rcdutt', 'jsarkar', 'majumdar', 'kosambi', 'rssharma', 'thapar', 'ihabib', 'bipan', 'sumit-sarkar', 'rguha', 'pchatterjee', 'seal', 'bayly', 'said', 'ambedkar', 'uma-chakravarti', 'stein'];
  function memorise(F) {
    var f = fam(F.arg), set = (f ? [].concat.apply([], f.g) : CORE).slice(), box = h('div', { class: 'stack' }), i = 0; set.sort(function (a, b) { return known(a).length - known(b).length; });
    var s = h('select', { class: 'input', onchange: function () { U.go('historian-hub-memorise' + (s.value ? '-' + s.value : '')); } }, h('option', { value: '' }, 'Thirty-six names to begin with'), J.FAMILIES.map(function (y) { return h('option', { value: y.id, selected: f && f.id === y.id ? true : null }, y.t); }));
    U.add(F.box, [h('label', { class: 'field' }, 'Set of cards', s), box]); draw();
    function draw() {
      box.innerHTML = ''; var x = H(set[i]), side = 0, card = h('section', { class: 'hs2 f-' + field(x) }), q = h('div', { class: 'stack' }), row = h('div', { class: 'row' }); U.add(box, [h('p', { class: 'small muted' }, 'Card ' + (i + 1) + ' of ' + set.length), card, row, q]); face1();
      function face1() { side = 0; card.innerHTML = ''; card.className = 'hs2 f-' + field(x); var c = x.c[0], w = works(x)[0] || x.w[0]; U.add(card, [U.portrait(x.id, x.n, 190), h('div', { class: 'stack' }, h('h2', null, x.n), c ? h('p', null, h('span', { class: 'small muted' }, 'Signature concept'), h('b', { class: 'sigc' }, c[0])) : schools(x)[0] ? h('p', null, h('span', { class: 'small muted' }, 'School'), h('b', { class: 'sigc' }, J.H.school[x.s[0]].n)) : null, w ? h('p', null, h('span', { class: 'small muted' }, 'Principal work'), h('i', { class: 'sigw' }, J.H.show(w.t))) : null)]); foot(); }
      function face2() {
        side = 1; card.innerHTML = ''; card.className = 'hs2 back f-' + field(x); var R = rels(x.id).filter(function (r) { return r[2] === 'o'; });
        U.add(card, [h('div', { class: 'stack' }, h('h2', null, x.n), h('p', { class: 'muted' }, [x.life, U.list(tags(x))].filter(Boolean).join('. ') + '.'), h('h3', null, 'Argument and method'), x.i.map(function (t) { return h('p', null, t); }), x.c.map(function (c) { return h('p', { class: 'small' }, h('b', null, c[0] + ': '), c[1] + '.'); })), h('div', { class: 'stack' }, h('h3', null, 'Publications'), h('ul', { class: 'flatlist pubs' }, x.w.slice(0, 6).map(function (w) { return h('li', null, h('b', { class: 'num' }, w.y === null ? 'no date' : (w.approx ? 'c. ' : '') + J.G.fmtYear(w.y)), ' ', h('i', null, J.H.show(w.t))); })), R.length ? [h('h3', null, 'Criticism and disagreement'), h('ul', { class: 'flatlist' }, R.slice(0, 4).map(function (r) { return h('li', { class: 'small' }, r[3]); }))] : null)]); foot();
      }
      function foot() { row.innerHTML = ''; U.add(row, [h('button', { class: 'btn' + (side ? '' : ' primary'), onclick: side ? face1 : face2 }, side ? 'Front of the card' : 'Turn the card'), h('button', { class: 'btn' + (side ? ' primary' : ''), onclick: function () { card.remove(); row.remove(); quiz(q, x, next); } }, 'Test me on this scholar'), h('button', { class: 'btn ghost', onclick: next }, 'Next card')]); if (!q.childNodes.length) q.appendChild(chips(x.id)); }
      function next() { i = (i + 1) % set.length; draw(); }
    }
  }

  /* ---------- practise ---------- */
  var TABS = [['who', 'Who is it?'], ['side', 'Influence and opposition'], ['tree', 'Rebuild a family tree']];
  function practise(F) {
    var tab = (/^(who|side|tree)/.exec(F.arg) || ['who'])[0], f = fam(F.arg.slice(tab.length + 1)), box = h('div', { class: 'stack loose' }), reg = J.S().vis.hr || 'all';
    U.add(F.box, [U.subTabs(F, TABS, tab), tab === 'tree' ? pickFam((f = f || fam(J.S().vis.fam) || fam('early')).id, function (v) { U.go('historian-hub-practise-tree-' + v); }) : U.seg([['all', 'All'], ['I', 'India'], ['W', 'World']], reg, function (v) { reg = J.S().vis.hr = v; J.save(); run(); }, 'Region'), box]); run();
    function pool(test) { return J.historians.filter(function (x) { return (reg === 'all' || x.r === reg) && test(x); }); }
    function run() { box.innerHTML = ''; if (tab === 'tree') rebuild(box, f, run); else if (tab === 'side') { var q = null; for (var i = 0; i < 40 && !q; i++) q = J.histoAsk(rnd(pool(function (x) { return rels(x.id).length; })), 'side'); askInto(box, q, run, 'Next question'); } else detect(box, rnd(pool(function (x) { return x.i.length && x.w.length; })), run); }
  }
  function detect(box, x, again) {
    var D = rels(x.id).filter(function (r) { return r[2] === 'o'; }), w = rnd(x.w), clues = ['It is ' + era(x) + (x.r === 'I' ? ', writing on India.' : '.'), D.length ? 'A disagreement: ' + hide(x, rnd(D)[3]) : null, hide(x, x.i[0]), x.c[0] ? 'A term connected with the name: ' + x.c[0][0] + '.' : null, schools(x)[0] ? 'The name is usually connected with ' + schools(x)[0] + '.' : null, 'One of the works is ' + J.H.show(w.t) + (w.y !== null ? ', ' + (w.approx ? 'c. ' : '') + J.G.fmtYear(w.y) : '') + '.', 'The family name begins with ' + last(x)[0].charAt(0) + '.'].filter(Boolean);
    U.detect(box, { field: field(x), ask: 'Who is described here?', clues: clues, opts: mix([x].concat(near(x, 5))).map(function (y) { return { t: y.n, ok: y === x }; }), name: x.n, why: U.plain(J.H.about(x)), open: ['Open the profile', 'historian-hub-explore-' + x.id], again: again, againT: 'Another scholar', done: function (ok, n) { put(x.id, ok ? n <= 3 ? 2 : 1 : 0, T.argument, 25); J.labResult('who-is-it', ok ? 1 : 0, 1, 'H10', 1); return ok && n > 3 ? 'More than three clues were needed, so this counts as an answer with help.' : ''; } });
  }
  function rebuild(box, f, again) { var c = tree(f), lv = U.levelOf('tree', 3), n = lv === 1 ? 3 : lv === 2 ? 6 : c.o.length - 1; U.add(box, [h('div', { class: 'row' }, U.levelPick('tree', ['Three names', 'Six names', 'Nearly all'], again)), h('h2', null, f.t), legend(), U.rebuild(c, { cls: 'tree', heads: HEADS, gap: mix(c.o).slice(0, n), cell: function (_, k) { return h('div', { class: 'fc-n hc' }, face(k)); }, about: function (k) { return hide(H(k), H(k).i[0] || U.plain(J.H.about(H(k)))); }, item: 'hi:', type: T.critic, unit: 'H10', lab: 'tree', level: ['tree', 3], again: again, againT: 'Again', open: ['Open the tree', 'historian-hub-explore-' + f.id] })]); }

  /* ---------- examine and revise ---------- */
  function examine(F) {
    var box = h('div', { class: 'stack loose' }), reg = 'all'; U.add(F.box, [box]); U.add(box, [h('section', { class: 'card stack' }, h('h2', null, 'Ten questions on historians'), h('p', null, 'Works, dates, arguments, schools and disagreements are mixed. There are no hints.'), U.seg([['all', 'All'], ['I', 'India'], ['W', 'World']], reg, function (v) { reg = v; }, 'Region'), h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: start }, 'Begin')))]);
    function start() { var L = [], P = J.historians.filter(function (x) { return reg === 'all' || x.r === reg; }), ks = ['work', 'arg', 'school', 'date', 'side', 'odd', 'con', 'arg', 'side', 'work'], used = {}; ks.forEach(function (k) { for (var i = 0; i < 60; i++) { var x = rnd(P), q = used[x.id] ? null : J.histoAsk(x, k); if (q) { used[x.id] = 1; L.push(q); return; } } }); box.innerHTML = ''; U.examRun(box, L, { limit: 600, lab: 'histo-test', unit: 'H10' }); }
  }
  function revise(F) {
    var all = MEM.list('hi:'), weak = MEM.weak('hi:'), half = all.filter(function (i) { return weak.indexOf(i) < 0 && H(i.slice(3)) && known(i.slice(3)).length < need(i.slice(3)).length; }), L = weak.concat(half).slice(0, 12), box = h('div', { class: 'stack' });
    if (!all.length) { F.box.appendChild(U.empty('No scholar has been asked yet', 'Turn a few cards and answer the questions about them. What is missing will be asked here.', h('a', { class: 'btn primary', href: '#historian-hub-memorise' }, 'Open the cards'))); return; }
    U.add(F.box, [h('p', null, (weak.length ? U.n(weak.length, 'scholar') + ' should be recalled again. ' : 'No scholar is due today. ') + (half.length ? U.n(half.length, 'scholar') + ' can be recognised in one way only and will be asked for in another.' : '')), box]); if (!L.length) return; var i = 0; step();
    function step() { box.innerHTML = ''; if (i >= L.length) { box.appendChild(U.empty('This round is finished', 'Every scholar of the list has been asked once.', h('button', { class: 'btn primary', onclick: U.route }, 'Another round'))); return; } var x = H(L[i++].slice(3)); if (!x) return step(); var k = known(x.id).map(function (n) { return n[0]; }), miss = need(x.id).map(function (n) { return n[0]; }).filter(function (n) { return k.indexOf(n) < 0; }), q = null; mix(miss).concat(mix(need(x.id).map(function (n) { return n[0]; }))).some(function (n) { q = J.histoAsk(x, n); return q; }); if (!q) return step(); box.appendChild(h('p', { class: 'small muted' }, i + ' of ' + L.length)); askInto(box, q, step, i < L.length ? 'Next question' : 'Finish'); }
  }
})(window.JRF);
