/* Historians and schools: a searchable register, the schools in order of appearance, works by date, concepts and lines. */
(function (J) {
  'use strict';
  var U = J.UI, h = U.h, G = J.G, H = J.H;
  function schools(x) { return x.s.filter(function (z) { return H.school[z]; }); }
  function region(v) { return v === 'world' ? 'W' : 'I'; }
  function regFilter(reg) {
    if (reg === 'all') return null; var R = region(reg);
    return function (id) {
      var p = id.split('|');
      if (p[0] === 'rw' || p[0] === 'ry') { var o = p[0] === 'rw' ? H.works[+p[1]] : null; if (o) return o.h.r === R; }
      if (p[0] === 'ra' || p[0] === 'rs') { var x = H.byId[p[1]]; return x && x.r === R; }
      if (p[0] === 'rc' || p[0] === 'rt') return p[1] === R;
      if (p[0] === 'rm') return /W$/.test(p[1]) ? R === 'W' : /I$/.test(p[1]) ? R === 'I' : true;
      if (p[0] === 'rn') { var s = H.school[p[1]]; return s && s.r === R; }
      return true;
    };
  }
  function fresh(ids, n) { var S = J.S(); return ids.filter(function (id) { var c = S.cards[id]; return !(c && c[2] > 0); }).slice(0, n); }
  function century(y) { return y <= 0 ? 'Before the Common Era' : y <= 1000 ? 'First millennium' : (function (n) { return n + (n === 21 ? 'st' : 'th') + ' century'; })(Math.ceil(y / 100)); }
  function hidden(name, on, href) {
    if (!on) return href ? h('a', { href: href }, name) : h('span', null, name);
    var b = h('button', { class: 'hidden-name', 'aria-label': 'Uncover the name', onclick: function () { b.classList.remove('hidden-name'); b.removeAttribute('aria-label'); } }, name); return b;
  }

  J.V.histo = function (root, param) {
    if (param && H.byId[param]) return detail(root, param);
    var S = J.S(), school = param && H.school[param], tab = school ? 'schools' : S.histoTab || 'people', reg = S.histoReg || 'all'; if (tab === 'hooks') tab = 'people';
    root.appendChild(U.pageHead('Historians and schools', U.n(J.historians.length, 'historian') + ', ' + H.works.length + ' works and ' + U.n(J.hSchools.length, 'school or tendency', 'schools and tendencies') + '. A label such as Marxist or subaltern describes a family resemblance; members of a school often disagree with one another.'));
    root.appendChild(h('div', { class: 'row between' }, U.seg([['people', 'Historians'], ['schools', 'Schools'], ['works', 'Works by date'], ['concepts', 'Concepts and lines']], tab, function (v) { S.histoTab = v; J.save(); if (param) U.go('histo'); else U.route(); }, 'View'), U.seg([['all', 'All'], ['world', 'World'], ['india', 'India']], reg, function (v) { S.histoReg = v; J.save(); U.route(); }, 'Region')));
    var box = h('div', { class: 'stack' }); root.appendChild(box); ({ people: people, schools: schoolsView, works: works, concepts: concepts })[tab](box, reg, param);
    root.appendChild(practice(reg)); if (school) setTimeout(function () { var el = document.getElementById('sch-' + param); if (el) el.scrollIntoView({ block: 'start' }); }, 30);
  };
  function practice(reg) {
    var f = regFilter(reg), who = reg === 'all' ? null : function (x) { return x.r === region(reg); };
    function set(kind, n, title, plain) { return function () { J.startQuiz({ ids: G.sample(H.ids(kind, plain ? null : f), n, kind + Date.now()), title: title }); }; }
    return h('section', { class: 'card' }, h('h2', null, 'Practise this material'), h('div', { class: 'row' },
      h('button', { class: 'btn primary', onclick: set('who', 15, 'Works and their authors') }, 'Works and authors'), h('button', { class: 'btn', onclick: set('school', 15, 'Schools of history') }, 'Schools'), h('button', { class: 'btn', onclick: set('concept', 15, 'Concepts and statements', 1) }, 'Concepts'), h('button', { class: 'btn', onclick: set('year', 15, 'Dates of publication') }, 'Dates of publication'), h('button', { class: 'btn', onclick: set('match', 10, 'Matching and statements') }, 'Matching')),
      h('div', { class: 'row' }, h('button', { class: 'btn small', onclick: function () { J.startCardSession(fresh(H.cardIds('hist', who), 15), 'Historians'); } }, 'Historian flashcards'), h('button', { class: 'btn small', onclick: function () { J.startCardSession(fresh(H.cardIds('works', who ? function (o) { return who(o.h); } : null), 20), 'Works and authors'); } }, 'Work and author flashcards'), h('button', { class: 'btn small', onclick: function () { J.startCardSession(fresh(H.cardIds('concepts'), 20), 'Concepts'); } }, 'Concept flashcards')));
  }
  function people(box, reg) {
    var S = J.S(), inp = h('input', { class: 'input', type: 'search', placeholder: 'A name, book or idea', value: S.histoQ || '' }), sel = h('select', { class: 'input' }, h('option', { value: '' }, 'Every school'), J.hSchools.filter(function (s) { return reg === 'all' || s.r === region(reg); }).map(function (s) { return h('option', { value: s.id, selected: S.histoSch === s.id ? true : null }, s.n); })), out = h('div', { class: 'stack' }), max = 40;
    function draw() {
      out.innerHTML = ''; var t = inp.value.trim().toLowerCase(), sv = sel.value, list = J.historians.filter(function (x) { return (reg === 'all' || x.r === region(reg)) && (!sv || x.s.indexOf(sv) >= 0) && (!t || (x.n + ' ' + x.w.map(function (w) { return w.t; }).join(' ') + ' ' + x.i.join(' ') + ' ' + x.c.map(function (c) { return c[0]; }).join(' ')).toLowerCase().indexOf(t) >= 0); }).sort(function (a, b) { var p = a.n.split(' ').slice(-1)[0], q = b.n.split(' ').slice(-1)[0]; return p < q ? -1 : 1; });
      out.appendChild(h('p', { class: 'small muted', role: 'status' }, U.n(list.length, 'historian')));
      out.appendChild(h('ul', { class: 'shelf' }, list.slice(0, max).map(function (x) { return h('li', null, h('a', { href: '#histo-' + x.id }, h('span', { class: 'bk' }, x.n), h('span', { class: 'by' }, x.w.length ? x.w.slice(0, 2).map(function (w) { return H.show(w.t) + (w.y !== null ? ' (' + H.yl(w) + ')' : ''); }).join('; ') : x.i[0] || '')), h('span', { class: 'side small muted' }, schools(x).slice(0, 1).map(function (z) { return H.school[z].n; }))); })));
      if (list.length > max) out.appendChild(h('button', { class: 'btn', onclick: function () { max += 80; draw(); } }, 'Show more'));
    }
    inp.addEventListener('input', function () { S.histoQ = inp.value; max = 40; draw(); }); sel.addEventListener('change', function () { S.histoSch = sel.value; J.save(); draw(); });
    U.add(box, [h('div', { class: 'row filters' }, h('label', { class: 'field' }, 'Search', inp), h('label', { class: 'field' }, 'School', sel)), out]); draw();
  }
  function schoolsView(box, reg) {
    [['W', 'Historical writing in the world'], ['I', 'Historical writing on India']].forEach(function (R) {
      if (reg !== 'all' && region(reg) !== R[0]) return; box.appendChild(h('h2', null, R[1]));
      box.appendChild(h('div', { class: 'sflow' }, J.hSchools.filter(function (s) { return s.r === R[0]; }).map(function (s) {
        return h('div', { class: 'sflow-item', id: 'sch-' + s.id }, h('div', { class: 'sflow-era' }, s.era), h('div', { class: 'sflow-card' }, h('h3', null, s.n), h('p', null, U.plain(s.core)), h('div', { class: 'hs-chips' }, s.members.map(function (x) { return h('a', { class: 'hs-chip', href: '#histo-' + x.id }, x.n); })), s.members.length >= 3 ? h('button', { class: 'linkish small', onclick: function () { J.startQuiz({ ids: G.sample(H.ids('all', function (id) { var p = id.split('|'); return (p[0] === 'rn' && p[1] === s.id) || ((p[0] === 'rs' || p[0] === 'ra') && s.members.indexOf(H.byId[p[1]]) >= 0); }), 12, s.id + Date.now()), title: s.n }); } }, 'Practise this school') : null));
      })));
    });
  }
  function hideSwitch() { var S = J.S(); return h('label', { class: 'row small' }, h('input', { type: 'checkbox', checked: S.histoHide ? true : null, onchange: function (e) { S.histoHide = e.target.checked; J.save(); U.route(); } }), 'Hide the historians for recall'); }
  function works(box, reg) {
    var S = J.S(), tl = h('div', { class: 'tl' }), cent = null; box.appendChild(hideSwitch());
    H.works.filter(function (o) { return o.w.y !== null && (reg === 'all' || o.h.r === region(reg)); }).sort(function (a, b) { return a.w.y - b.w.y; }).forEach(function (o) { var c = century(o.w.y); if (c !== cent) { cent = c; tl.appendChild(h('h2', { class: 'tl-cent' }, c)); } tl.appendChild(h('div', { class: 'tl-item' }, h('span', { class: 'y' }, H.yl(o.w)), h('span', { class: 't' }, h('i', null, H.wdisp(o)), ', ', hidden(o.h.n, S.histoHide, '#histo-' + o.h.id)))); });
    box.appendChild(tl);
  }
  function concepts(box, reg) {
    var S = J.S(), ok = function (id) { return reg === 'all' || H.byId[id].r === region(reg); }; box.appendChild(hideSwitch());
    box.appendChild(U.table(['Concept', 'Meaning', 'Associated with'], J.hConcepts.filter(function (c) { return ok(c.h); }).sort(function (a, b) { return a.t < b.t ? -1 : 1; }).map(function (c) { return [h('b', null, c.t), c.m, hidden(H.byId[c.h].n, S.histoHide, '#histo-' + c.h)]; })));
    box.appendChild(h('h2', null, 'Lines worth recognising')); box.appendChild(h('p', { class: 'muted' }, 'These are the wordings under which the ideas usually appear in examination papers. Several are translations or paraphrases, so consult the original before quoting them in written work.'));
    box.appendChild(h('ul', { class: 'flatlist' }, J.historians.filter(function (x) { return ok(x.id) && x.q.length; }).map(function (x) { return x.q.map(function (q) { return h('li', null, '\u201C' + q + '\u201D ', h('span', { class: 'small' }, hidden(x.n, S.histoHide, '#histo-' + x.id))); }); })));
  }
  function detail(root, id) {
    var x = H.byId[id], sc = schools(x), S = J.S(), bk = (J.LIB || []).filter(function (r) { return r.relatedHistorians.indexOf(id) >= 0; }), db = (J.DEBATES || []).filter(function (d) { return d.pos.some(function (p) { return p.hid === id; }); }), cc = (J.CONCEPTS || []).filter(function (c) { return c.by.some(function (b) { return b.hid === id; }); }), tp = J.CLASS.historian(x), same = J.historians.filter(function (y) { return y.r === x.r && y !== x && y.s.some(function (z) { return x.s.indexOf(z) >= 0; }); }).slice(0, 12);
    U.crumbs([['Historians and schools', 'histo'], [x.n]]);
    root.appendChild(U.pageHead(x.n, [x.life ? x.life.replace(/^b\. /, 'born ') : '', sc.map(function (z) { return H.school[z].n; }).join('; ')].filter(Boolean).join('. ') + '.'));
    root.appendChild(h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: function () { J.startQuiz({ ids: H.idsFor(x.id), title: x.n }); } }, 'Practise'), h('button', { class: 'btn', onclick: function () { var ids = ['rch|' + x.id]; H.works.forEach(function (o, k) { if (o.h === x) ids.push('rcw|' + k); }); J.hConcepts.forEach(function (c, k) { if (c.h === x.id) ids.push('rcc|' + k); }); J.startCardSession(ids, x.n, 'histo-' + x.id); } }, 'Flashcards'), h('a', { class: 'btn', href: '#graph-h:' + x.id }, 'Connections')));
    root.appendChild(h('div', { class: 'prose' },
      x.i.length ? [h('h2', null, 'Approach and arguments'), h('ul', null, x.i.map(function (t) { return h('li', null, U.plain(t)); }))] : null,
      x.w.length ? [h('h2', null, 'Works'), h('ul', null, x.w.map(function (w) { return h('li', null, h('i', null, H.show(w.t)), w.y !== null ? ' (' + H.yl(w) + ')' : ''); }))] : null,
      x.c.length ? [h('h2', null, 'Concepts'), h('ul', null, x.c.map(function (c) { return h('li', null, h('b', null, c[0]), ': ' + c[1]); }))] : null,
      x.q.length ? [h('h2', null, 'A line to recognise'), x.q.map(function (q) { return h('blockquote', { class: 'extract' }, h('p', null, '\u201C' + q + '\u201D')); }), h('p', { class: 'small muted' }, 'Wording as it circulates in textbooks. Check the original before quoting.')] : null,
      sc.map(function (z) { var s = H.school[z]; return [h('h2', null, s.n), h('p', null, U.plain(s.core), ' ', h('a', { href: '#histo-' + s.id }, 'Members of this group'))]; })));
    root.appendChild(h('div', { class: 'gridlist' }, bk.length ? h('section', null, h('h3', null, 'In the source library'), h('ul', { class: 'flatlist' }, bk.map(function (r) { return h('li', null, h('a', { href: '#source-' + r.id }, r.title)); }))) : null, db.length ? h('section', null, h('h3', null, 'Debates'), h('ul', { class: 'flatlist' }, db.map(function (d) { return h('li', null, h('a', { href: '#debate-' + d.id }, d.t)); }))) : null, cc.length ? h('section', null, h('h3', null, 'Contested concepts'), h('ul', { class: 'flatlist' }, cc.map(function (c) { return h('li', null, h('a', { href: '#studio-concept-' + c.id }, c.t)); }))) : null, same.length ? h('section', null, h('h3', null, 'Read alongside'), h('div', { class: 'hs-chips' }, same.map(function (y) { return h('a', { class: 'hs-chip', href: '#histo-' + y.id }, y.n); }))) : null));
    if (tp && J.topic(tp)) root.appendChild(h('p', null, 'Studied in ', h('a', { href: '#learn-' + tp }, J.topic(tp).t), '.'));
    if (x.hk && /^[\x00-\x7F\u2018-\u201D\u2026]*$/.test(x.hk)) root.appendChild(h('p', { class: 'small muted' }, 'Memory aid: ' + x.hk));
    root.appendChild(h('button', { class: 'linkish small', onclick: function () { U.report('historian', x.id, x.n); } }, 'Report an academic error'));
  }
})(window.JRF);
