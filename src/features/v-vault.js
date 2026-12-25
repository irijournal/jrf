/* The revision vault. Everything the reader has saved in the studio and every bookmarked question comes together here, in
   collections of the reader's own. Saved material can be annotated, connected, set out as a chronological chart, turned into
   cards, tested and printed as a revision sheet.
   Record: S.vault = [{ k kind, r reference, at day, n note, col [collections], hl highlighted date, an [[x %, y %, text]] marks on
   an image or a map, ln [[kind:reference of a book, reason]] connections }]; own dates (k 'own') carry t, l, y and f as well.
   Questions are not stored twice: bookmarks, notes and collections of questions stay in S.marks and are read from there.
   S.vis.cols lists the collections, including empty ones. */
(function (J) {
  'use strict';
  var U = J.UI, h = U.h, G = J.G, MEM = J.mem, T = MEM.T, V = J.vault, ID = 'revision-vault', FL = ['anc', 'med', 'mod', 'wor', 'his', 'res'];
  var KD = { ev: ['Events', 'clock', 'event'], sq: ['Timelines', 'layers', 'timeline'], bk: ['Books', 'book', 'book'], hi: ['Historians', 'portrait', 'historian'], ch: ['Flowcharts', 'flow', 'flowchart'], mp: ['Maps', 'map', 'map'], mm: ['Mind maps', 'mind', 'mind map'], pic: ['Pictures', 'eye', 'picture'], q: ['Questions', 'help', 'question'], own: ['Your own dates', 'pen', 'date of your own'] };
  function mix(l) { return J.shuffle(l, J.rng(Math.floor(Math.random() * 1e9))); }
  function lib(id) { return J.LIB.filter(function (b) { return b.id === id; })[0] || null; }
  function kg(x) { return x.k === 'wv' ? 'ev' : x.k; }
  function key(x) { return x.k + ':' + x.r; }
  function cap(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function headOf(q) { var t = J.QZ.head(q, 150); return q.table && /List I with List II:?$/.test(t) ? 'Match: ' + q.table.h.join(' and ').toLowerCase() : t.replace(/:$/, ''); }
  function book(id) { var b = lib(id); return b ? { t: J.BOOKS[id] ? J.bookShort(id) : b.title, a: (b.author || '').split(';')[0], y: J.BOOKS[id] ? J.bookYear(id) : { y: b.publicationYear || null, l: String(b.publicationYear || '') } } : null; }

  /* ---------- what a saved item is ---------- */
  function info(x) {
    var k = x.k, r = x.r, a, e;
    if (k === 'ev' || k === 'wv') { e = J.ev(k === 'wv' ? 'w' + r : r); return e ? { t: e.t, l: e.l, y: e.y, f: e.f && e.f.id, href: 'event-' + e.key, ids: [e.id], tp: e.w ? '' : J.CLASS.event(e.e), u: e.w ? 'W1' : e.e.u, d: e.d } : null; }
    if (k === 'own') return x.t ? { t: x.t, l: x.l, y: x.y, f: x.f || 'his', ids: ['vo:' + r] } : null;
    if (k === 'bk') { a = book(r); e = lib(r); return a ? { t: a.t, l: a.y.l, y: a.y.y, s: a.a, f: J.bookField(e).id, href: (J.BOOKS[r] ? 'book-library-explore-' : 'source-') + r, ids: J.BOOKS[r] ? ['bk:' + r] : [], tp: (e.topics || [])[0], u: (e.units || [])[0] } : null; }
    if (k === 'hi') { a = J.H.byId[r]; if (!a) return null; e = (a.life || '').match(/\d{3,4}/g); return { t: a.n, l: a.life, y: e ? (/BCE/.test(a.life) ? -1 : 1) * +e[0] : null, s: '', f: J.histoField ? J.histoField(a) : 'his', href: 'historian-hub-explore-' + r, ids: ['hi:' + r], tp: J.CLASS.historian(a), u: 'H10' }; }
    if (k === 'ch') { a = J.CHARTS[r]; return a ? { t: a.t, l: '', y: null, s: U.n(a.o.length, 'step'), f: a.f, href: 'flowcharts-explore-' + r, ids: a.o.map(function (n) { return 'nd:' + r + '.' + n; }), tp: a.tp, u: a.u } : null; }
    if (k === 'sq') { a = J.SEQ.filter(function (s) { return s.id === r; })[0]; if (!a) return null; e = J.seqItems(a); return { t: a.t, l: e[0].l + ' to ' + e[e.length - 1].l, y: null, s: U.n(e.length, 'step'), f: a.f, href: 'chronology-games-explore-' + r, ids: ['sq:' + r], tp: a.tp, u: a.u, steps: e }; }
    if (k === 'mp') { a = J.stageOf(r); return a ? { t: a.s.t.split(',')[0] + ': ' + a.st.t, l: a.st.w, y: a.st.y, s: '', f: a.s.f, href: 'map-explorer-explore-' + a.s.id + '-' + (a.i + 1), ids: ['st:' + r], tp: a.s.tp, u: a.s.u, m: a } : null; }
    if (k === 'mm') { a = J.mindMap(r); return a ? { t: a.t, l: '', y: null, s: a.c, f: a.f, href: 'mind-maps-explore-' + r, ids: ['mm:' + r], tp: a.own ? '' : r, u: a.u, mm: a } : null; }
    if (k === 'pic') { a = (J.PICS || {})[r]; if (!a) return null; e = a.ev != null ? J.events[a.ev] : null; return { t: a.cap.split('. ')[0].replace(/\.$/, ''), l: a.date || '', y: e ? e.y : null, s: a.src, f: a.fl || 'his', href: '', ids: ['im:' + r], tp: e ? J.CLASS.event(e) : '', u: e ? e.u : '', p: a }; }
    if (k === 'q') { a = G.get(r); return a ? { t: headOf(a), l: '', y: null, s: '', f: (J.fieldOf(a.u, a.topic) || { id: 'his' }).id, href: '', ids: ['vq:' + r], tp: a.topic || G.topicOf(r), u: a.u, q: a } : null; }
    return null;
  }
  function every() {
    var S = J.S(), M = S.marks, q = {}; Object.keys(M.fav).forEach(function (i) { q[i] = 1; }); Object.keys(M.col).forEach(function (n) { M.col[n].forEach(function (i) { q[i] = 1; }); });
    return S.vault.concat(Object.keys(q).map(function (i) { return { k: 'q', r: i, q: 1 }; })).map(function (x) { var i = info(x); return i ? { x: x, i: i, id: key(x) } : null; }).filter(Boolean);
  }
  function cols(x) { var C = J.S().marks.col; return x.k === 'q' ? Object.keys(C).filter(function (n) { return C[n].indexOf(x.r) >= 0; }) : x.col || []; }
  function names() { var S = J.S(), o = {}; (S.vis.cols || []).concat(Object.keys(S.marks.col)).forEach(function (n) { o[n] = 1; }); S.vault.forEach(function (x) { (x.col || []).forEach(function (n) { o[n] = 1; }); }); return Object.keys(o); }
  function setCol(x, n, on) {
    var S = J.S(), C = S.marks.col; if (x.k === 'q') { C[n] = (C[n] || []).filter(function (i) { return i !== x.r; }); if (on) C[n].push(x.r); if (!C[n].length) delete C[n]; if (!on && !cols(x).length) S.marks.fav[x.r] = S.marks.fav[x.r] || J.date.num(); }
    else { x.col = (x.col || []).filter(function (c) { return c !== n; }); if (on) x.col.push(n); if (!x.col.length) delete x.col; }
    if ((S.vis.cols = S.vis.cols || []).indexOf(n) < 0) S.vis.cols.push(n); J.save(true);
  }
  function note(x, v) { var N = J.S().marks.note; if (v === undefined) return x.k === 'q' ? N[x.r] || '' : x.n || ''; if (x.k === 'q') { if (v) N[x.r] = v; else delete N[x.r]; } else if (v) x.n = v; else delete x.n; J.save(true); }
  function drop(x) { var S = J.S(); if (x.k === 'q') { delete S.marks.fav[x.r]; cols(x).forEach(function (n) { setCol(x, n, false); }); delete S.marks.fav[x.r]; J.save(true); } else V.remove(x.k, x.r); }
  function cur() { var n = J.S().vis.vc || ''; return n && names().indexOf(n) >= 0 ? n : ''; }
  function inside(n) { return every().filter(function (z) { return !n || cols(z.x).indexOf(n) >= 0; }); }
  function state(z) { var s = z.i.ids.map(MEM.state), P = ['lost', 'due', 'building', 'durable']; for (var i = 0; i < P.length; i++) if (s.indexOf(P[i]) >= 0) return P[i]; return 'fresh'; }

  /* connections are kept with the event; a book finds them by looking through the events */
  function links(z) {
    if (z.x.k === 'bk') return J.S().vault.filter(function (e) { return (e.ln || []).some(function (l) { return l[0] === 'bk:' + z.x.r; }); }).map(function (e) { var i = info(e); return i ? { ev: e, i: i, bk: z.x.r, why: e.ln.filter(function (l) { return l[0] === 'bk:' + z.x.r; })[0][1] } : null; }).filter(Boolean);
    return (z.x.ln || []).filter(function (l) { return book(l[0].slice(3)); }).map(function (l) { return { ev: z.x, i: z.i, bk: l[0].slice(3), why: l[1] }; });
  }
  function connect(ev, bk, why) { ev.ln = (ev.ln || []).filter(function (l) { return l[0] !== 'bk:' + bk; }); ev.ln.push(['bk:' + bk, why || '']); V.add('bk', bk); J.save(true); }
  function part(l) { l.ev.ln = l.ev.ln.filter(function (y) { return y[0] !== 'bk:' + l.bk; }); if (!l.ev.ln.length) delete l.ev.ln; J.save(true); }
  function allLinks(L) { var o = []; L.forEach(function (z) { if (z.x.ln) o = o.concat(links(z)); }); return o; }
  function dateable(z) { return ['ev', 'wv', 'own', 'mp'].indexOf(z.x.k) >= 0; }

  /* ---------- cards made from saved material ---------- */
  J.CARDS.vo = function (r) {
    var x = V.find('own', r), m = MEM.rec('vo:' + r); if (!x) return null; var back = m && m[0] % 2;
    return { id: 'vo:' + r, type: back ? T.fact : T.date, field: x.f, ask: back ? 'What did you record for ' + x.l + '?' : 'When did this happen? ' + x.t, hints: [back ? '' : 'It belongs to the ' + J.centuryName(J.century(x.y)) + '.', x.n ? 'Your note begins: ' + x.n.split(/\s+/).slice(0, 6).join(' ') + ' …' : ''], say: (back ? x.t : x.l) + '.', more: x.n ? h('p', { class: 'small' }, x.n) : null };
  };
  J.CARDS.vq = function (id, o) { var c = J.CARDS.er(id, o); if (c) c.id = 'vq:' + id; return c; };
  J.CARDS.im = function (id) { var p = (J.PICS || {})[id]; return p ? { id: 'im:' + id, type: T.image, field: p.fl, pic: U.pic(id, { hide: 1 }), ask: p.ask || 'What does this image show, and to which period does it belong?', hints: [p.fl ? 'It belongs to ' + J.field(p.fl).long + '.' : '', p.hint || ''], say: h('div', null, h('p', null, h('b', null, U.PICKIND[p.kind][0] + '. '), p.cap), h('p', { class: 'small muted' }, [p.by, p.src].filter(Boolean).join(', ') + '. ' + p.lic + '.')) } : null; };
  J.CARDS.vc = function (ref) {
    var a = ref.split('~'), k = a[0].split(':'), ev = V.find(k[0], k.slice(1).join(':')), i = ev && info(ev), b = book(a[1]), l = i && b ? links({ x: ev, i: i }).filter(function (y) { return y.bk === a[1]; })[0] : null; if (!l) return null;
    return { id: 'vc:' + ref, type: T.work, field: i.f, ask: 'Which book did you connect with this event, and why?', sub: i.t + ' (' + i.l + ')', hints: [b.a ? 'It is by ' + b.a + '.' : '', b.y.l ? 'It appeared in ' + b.y.l + '.' : ''], say: h('p', null, h('i', null, b.t), b.a ? ', ' + b.a : '', '. ', l.why || 'You did not write down a reason.') };
  };
  function cardIds(L, linksToo) {
    var out = []; L.forEach(function (z) { var ids = z.i.ids; if (z.x.k === 'ch') ids = ids.slice().sort(function (a, b) { return rank(a) - rank(b); }).slice(0, 3); out = out.concat(ids); });
    if (linksToo) allLinks(L).forEach(function (l) { out.push('vc:' + key(l.ev) + '~' + l.bk); }); return out;
  }
  function rank(id) { return { lost: 0, due: 1, fresh: 2, building: 3, durable: 4 }[MEM.state(id)]; }
  function forgotten(id) { var r = MEM.rec(id); return !!r && r[3] > 0 && MEM.state(id) !== 'durable'; }

  /* ---------- marks on an image or a map ---------- */
  function pad(z, el, fixed) {
    var x = z.x, wrap = h('div', { class: 'anno' + (fixed ? ' still' : '') }, el), list = h('ol', { class: 'anno-l' }), say = h('p', { class: 'small muted' });
    function place(b, m) { b.style.left = m[0] + '%'; b.style.top = m[1] + '%'; }
    function draw(focus) {
      [].slice.call(wrap.querySelectorAll('.anno-m')).forEach(function (b) { b.remove(); }); list.innerHTML = ''; var A = x.an || [];
      A.forEach(function (m, i) {
        var b = h(fixed ? 'span' : 'button', { class: 'anno-m', type: fixed ? null : 'button', 'aria-label': fixed ? null : 'Mark ' + (i + 1) + (m[2] ? ': ' + m[2] : '') + '. Move it with the arrow keys.' }, String(i + 1)); place(b, m); wrap.appendChild(b);
        if (fixed) { list.appendChild(h('li', null, m[2] || 'Without a text')); return; }
        var inp = h('input', { class: 'input', value: m[2], placeholder: 'What stands here?', 'aria-label': 'Text of mark ' + (i + 1), onchange: function () { m[2] = inp.value.trim(); J.save(true); } });
        b.addEventListener('click', function () { inp.focus(); }); b.addEventListener('keydown', function (e) { var d = { ArrowLeft: [-2, 0], ArrowRight: [2, 0], ArrowUp: [0, -2], ArrowDown: [0, 2] }[e.key]; if (!d) return; e.preventDefault(); m[0] = Math.max(1, Math.min(99, m[0] + d[0])); m[1] = Math.max(1, Math.min(99, m[1] + d[1])); place(b, m); J.save(); });
        list.appendChild(h('li', null, h('div', { class: 'row' }, inp, h('button', { type: 'button', class: 'linkish small', onclick: function () { A.splice(i, 1); if (!A.length) delete x.an; J.save(true); draw(); } }, 'Remove')))); if (focus === i) setTimeout(function () { inp.focus(); }, 30);
      });
      say.textContent = fixed ? '' : A.length ? 'Touch the ' + KD[z.x.k][2] + ' to add another mark.' : 'Touch any place on the ' + KD[z.x.k][2] + ' to set a numbered mark and to write what you want to remember there.';
    }
    function add(px, py) { (x.an = x.an || []).push([Math.round(px * 10) / 10, Math.round(py * 10) / 10, '']); J.save(true); draw(x.an.length - 1); }
    if (!fixed) wrap.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('.anno-m')) return; var r = wrap.getBoundingClientRect(); add((e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100); });
    draw(); return h('div', { class: 'stack' }, wrap, fixed ? (x.an && x.an.length ? list : null) : [say, list, h('div', { class: 'row' }, h('button', { type: 'button', class: 'btn small', onclick: function () { add(50, 50); } }, 'Add a mark in the middle'))]);
  }
  function drawing(z) { return z.x.k === 'pic' ? U.pic(z.x.r, { bare: 1 }) : z.x.k === 'mp' ? J.stageMap(z.i.m.s, { i: z.i.m.i }).el : null; }

  /* ---------- one item, opened ---------- */
  function fold(t, el, open) { return U.fold(t, h('div', { class: 'stack' }, el), open); }
  V.open = function (x, after) {
    var i = info(x), z = { x: x, i: i, id: key(x) }, body = h('div', { class: 'stack loose' }), m; if (!i) return;
    m = U.modal(h('div', { class: 'stack' }, h('div', { class: 'row between' }, h('div', { class: 'row' }, U.field(i.f), h('span', { class: 'small muted' }, cap(KD[kg(x)][2]))), U.closeBtn(function () { m.close(); })), h('h2', null, i.t), body), { label: i.t, cls: 'wide', onClose: function () { if (after) after(); } });
    draw();
    function draw() {
      body.innerHTML = ''; var ta = h('textarea', { class: 'input', rows: 3, 'aria-label': 'Your note' }), pic = drawing(z); ta.value = note(x); ta.addEventListener('change', function () { note(x, ta.value.trim()); });
      U.add(body, [i.l || i.s ? h('p', { class: 'muted' }, [i.l, i.s].filter(Boolean).join('. ')) : null, pic ? pad(z, pic) : null, x.k === 'q' ? J.renderQ(i.q, { picked: null, reveal: true }) : null,
        dateable(z) ? h('div', { class: 'row' }, h('button', { type: 'button', class: 'btn', 'aria-pressed': String(!!x.hl), onclick: function () { x.hl = x.hl ? 0 : 1; if (!x.hl) delete x.hl; J.save(true); draw(); } }, U.icon('lamp', 18), x.hl ? 'The date is highlighted' : 'Highlight this date')) : null,
        h('label', { class: 'field' }, 'Your note', ta), shelves(), kg(x) === 'ev' || x.k === 'own' || x.k === 'bk' ? ties() : null,
        h('div', { class: 'row' }, i.href ? h('a', { class: 'btn primary', href: '#' + i.href, onclick: function () { m.close(); } }, 'Open the full ' + KD[kg(x)][2]) : null, x.k === 'own' ? h('button', { type: 'button', class: 'btn', onclick: function () { m.close(); ownDate(x, after); } }, 'Change the entry') : null,
          h('button', { type: 'button', class: 'btn ghost', onclick: function () { U.confirm('Remove this from the vault?', 'Your note, marks and connections on it are deleted as well. What you have recalled so far stays in your record.', 'Remove', function () { drop(x); m.close(); }, true); } }, 'Remove from the vault'))]);
    }
    function shelves() {
      var on = cols(x), inp = h('input', { class: 'input', placeholder: 'Name of a new collection', 'aria-label': 'Name of a new collection', maxlength: '60' });
      function add(e) { e.preventDefault(); var v = inp.value.trim(); if (!v) return; setCol(x, v, true); draw(); }
      return h('section', { class: 'stack' }, h('h3', null, 'Collections'), names().length ? h('div', { class: 'togglechips' }, names().map(function (n) { var is = on.indexOf(n) >= 0; return h('button', { type: 'button', 'aria-pressed': String(is), onclick: function () { setCol(x, n, !is); draw(); } }, n); })) : null, h('form', { class: 'row', onsubmit: add }, inp, h('button', { class: 'btn', type: 'submit' }, 'Add')));
    }
    function ties() {
      var L = links(z), isB = x.k === 'bk', sel = h('select', { class: 'input', 'aria-label': isB ? 'Event' : 'Book' }), why = h('input', { class: 'input', placeholder: 'What does the book say about it?', 'aria-label': 'Reason for the connection' });
      sel.appendChild(h('option', { value: '' }, isB ? 'Choose an event' : 'Choose a book'));
      (isB ? eventGroups(x.r) : bookGroups(z)).forEach(function (g) { if (g[1].length) sel.appendChild(h('optgroup', { label: g[0] }, g[1].map(function (o) { return h('option', { value: o[0] }, o[1]); }))); });
      function add(e) { e.preventDefault(); if (!sel.value) return; var v = why.value.trim(); if (isB) { var a = sel.value.split(':'); connect(V.add(a[0], a.slice(1).join(':')), x.r, v); } else connect(x, sel.value, v); draw(); }
      return h('section', { class: 'stack' }, h('h3', null, isB ? 'Events connected with this book' : 'Books connected with this event'), L.length ? h('ul', { class: 'flatlist' }, L.map(function (l) { var b = book(l.bk); return h('li', null, isB ? [h('b', { class: 'num' }, l.i.l), ' ', l.i.t] : [h('i', null, b.t), b.a ? ', ' + b.a : ''], '. ', l.why, ' ', h('button', { type: 'button', class: 'linkish small', onclick: function () { part(l); draw(); } }, 'Remove')); })) : h('p', { class: 'small muted' }, 'No connection has been made so far. A connection with a reason is asked again among your cards.'), h('form', { class: 'row filters', onsubmit: add }, sel, why, h('button', { class: 'btn', type: 'submit' }, 'Connect')));
    }
  };
  function bookGroups(z) {
    var on = (z.i.d && z.i.d.b) || [], have = links(z).map(function (l) { return l.bk; }), row = function (id) { var b = book(id); return b && have.indexOf(id) < 0 ? [id, b.t + (b.a ? ', ' + b.a : '')] : null; }, sv = J.S().vault.filter(function (x) { return x.k === 'bk'; }).map(function (x) { return x.r; });
    return [['Books on this event', on.map(row).filter(Boolean)], ['Books that you have saved', sv.filter(function (i) { return on.indexOf(i) < 0; }).map(row).filter(Boolean)]].concat(Object.keys(J.THEMES).map(function (k) { return [J.THEMES[k].t || J.THEMES[k], J.BOOK_IDS.filter(function (i) { return J.BOOKS[i].k === k; }).map(row).filter(Boolean)]; }));
  }
  function eventGroups(bk) {
    var sv = J.S().vault.filter(function (x) { return ['ev', 'wv', 'own'].indexOf(x.k) >= 0 && !(x.ln || []).some(function (l) { return l[0] === 'bk:' + bk; }); }), out = [['Events that you have saved', sv.map(function (x) { var i = info(x); return i ? [key(x), i.l + ': ' + i.t] : null; }).filter(Boolean)]];
    ['anc', 'med', 'mod'].forEach(function (f) { out.push([J.field(f).long, J.events.map(function (e, i) { return J.ev(i); }).filter(function (e) { return e.f && e.f.id === f; }).map(function (e) { return ['ev:' + e.i, e.l + ': ' + e.t]; })]); });
    out.push(['World history', J.WORLD.map(function (e, i) { return J.ev('w' + i); }).map(function (e) { return ['wv:' + e.i, e.l + ': ' + e.t]; })]); return out;
  }
  function ownDate(x, after) {
    var y0 = x ? x.y : '', l = h('input', { class: 'input', value: x ? x.l : '', placeholder: '10 May 1857', maxlength: '60' }), y = h('input', { class: 'input', inputmode: 'numeric', value: y0 === '' ? '' : String(Math.abs(y0)), placeholder: '1857' }), era = h('select', { class: 'input' }, [['1', 'CE'], ['-1', 'BCE']].map(function (o) { return h('option', { value: o[0], selected: (y0 < 0 ? '-1' : '1') === o[0] ? true : null }, o[1]); })), t = h('input', { class: 'input', value: x ? x.t : '', maxlength: '160' }), f = h('select', { class: 'input' }, FL.map(function (i) { return h('option', { value: i, selected: x && x.f === i ? true : null }, J.field(i).t); })), n = h('textarea', { class: 'input', rows: 3 }), er = h('p', { class: 'small', role: 'alert' }), m; n.value = x ? x.n || '' : '';
    var chose = !!x; f.addEventListener('change', function () { chose = true; }); function guess() { var v = parseInt(y.value, 10) * +era.value; if (!chose && v) f.value = v < 1206 ? 'anc' : v < 1757 ? 'med' : 'mod'; }
    y.addEventListener('change', guess); era.addEventListener('change', guess);
    l.addEventListener('change', function () { if (!y.value) { var a = /\b(\d{3,4})\b/.exec(l.value); if (a) y.value = a[1]; if (/BCE/i.test(l.value)) era.value = '-1'; guess(); } });
    m = U.modal(h('form', { class: 'stack', onsubmit: function (e) {
      e.preventDefault(); var v = parseInt(y.value, 10); if (!t.value.trim() || !(v > 0 && v < 10000)) { er.textContent = 'Write what happened, and give the year as a number so that the entry finds its place in the order.'; return; }
      var o = { t: t.value.trim(), y: v * +era.value, l: l.value.trim() || v + (era.value === '-1' ? ' BCE' : ''), f: f.value }; if (x) { for (var i in o) x[i] = o[i]; } else { x = V.add('own', String(Date.now().toString(36)), o); if (cur()) setCol(x, cur(), true); } if (n.value.trim()) x.n = n.value.trim(); else delete x.n; J.save(true); m.close(); (after || U.route)();
    } }, h('h2', null, x ? 'Change the entry' : 'Add a date of your own'), h('label', { class: 'field' }, 'What happened?', t), h('div', { class: 'row filters' }, h('label', { class: 'field' }, 'Date as you want to read it', l), h('label', { class: 'field' }, 'Year', y), h('label', { class: 'field' }, 'Era', era), h('label', { class: 'field' }, 'Field', f)), h('label', { class: 'field' }, 'Note and source', n), er, h('p', { class: 'small muted' }, 'Entries of your own are marked as yours wherever they appear. The platform does not check them.'), h('div', { class: 'row' }, h('button', { class: 'btn primary', type: 'submit' }, 'Save'), h('button', { class: 'btn', type: 'button', onclick: function () { m.close(); } }, 'Cancel'))));
  }
  function askName(title, val, ok) { var i = h('input', { class: 'input', value: val || '', maxlength: '60', 'aria-label': 'Name' }), m = U.modal(h('form', { class: 'stack', onsubmit: function (e) { e.preventDefault(); var v = i.value.trim(); if (!v) return; m.close(); ok(v); } }, h('h2', null, title), i, h('div', { class: 'row' }, h('button', { class: 'btn primary', type: 'submit' }, 'Save'), h('button', { class: 'btn', type: 'button', onclick: function () { m.close(); } }, 'Cancel')))); setTimeout(function () { i.focus(); }, 30); }
  function rename(a, b) { var S = J.S(); S.vis.cols = (S.vis.cols || []).map(function (n) { return n === a ? b : n; }).filter(function (n, i, l) { return l.indexOf(n) === i; }); S.vault.forEach(function (x) { if (x.col && x.col.indexOf(a) >= 0) { x.col = x.col.filter(function (n) { return n !== a && n !== b; }); if (b) x.col.push(b); if (!x.col.length) delete x.col; } }); if (S.marks.col[a]) { var l = S.marks.col[a]; delete S.marks.col[a]; if (b) S.marks.col[b] = l.concat(S.marks.col[b] || []).filter(function (v, i, q) { return q.indexOf(v) === i; }); else l.forEach(function (i) { S.marks.fav[i] = S.marks.fav[i] || J.date.num(); }); } if (!b) S.vis.cols = S.vis.cols.filter(function (n) { return n !== a; }); S.vis.vc = b || ''; J.save(true); }

  /* ---------- explore ---------- */
  var TABS = [['items', 'Collections'], ['chart', 'Chronological chart'], ['links', 'Connections'], ['sheet', 'Revision sheet']];
  function chooser(all, redraw) { var n = cur(), s = h('select', { class: 'input', onchange: function () { J.S().vis.vc = s.value; J.save(); redraw(); } }, [h('option', { value: '' }, 'Everything saved (' + all.length + ')')].concat(names().map(function (c) { return h('option', { value: c, selected: c === n ? true : null }, c + ' (' + all.filter(function (z) { return cols(z.x).indexOf(c) >= 0; }).length + ')'); }))); return h('label', { class: 'field' }, 'Collection', s); }
  function explore(F) {
    var tab = (/^(items|chart|links|sheet)/.exec(F.arg) || ['items'])[0]; F.box.appendChild(U.subTabs(F, TABS, tab)); if (!every().length && tab !== 'chart') return start(F);
    ({ items: shelf, chart: chart, links: ties, sheet: sheetPage })[tab](F);
  }
  function start(F) {
    U.add(F.box, [h('section', { class: 'card stack' }, h('h2', null, 'The vault is still empty'), h('p', null, 'Every event, timeline, book, historian, flowchart, map, mind map and picture of the studio has a button named “Save to your vault”, and a question that you bookmark is kept here as well. You can also begin with one of these collections and change it later.'),
      h('div', { class: 'row' }, ['anc', 'med', 'mod', 'wor'].map(function (f) { return h('button', { class: 'btn', onclick: function () { landmarks(f); U.route(); } }, U.icon(J.field(f).ic, 18), 'Landmark dates: ' + J.field(f).t); }))),
      h('div', { class: 'row' }, h('a', { class: 'btn primary', href: '#timeline-lab-explore' }, 'Choose events'), h('a', { class: 'btn', href: '#book-library-explore' }, 'Choose books'), h('a', { class: 'btn', href: '#map-explorer-explore' }, 'Choose maps'), h('button', { class: 'btn', onclick: function () { ownDate(null); } }, 'Add a date of your own'))]);
  }
  function landmarks(f) { var n = 'Landmark dates: ' + J.field(f).t; J.LANDMARKS[f].forEach(function (l) { var x = l.w != null ? V.add('wv', l.w) : V.add('ev', l.e); if (!x.n) x.n = l.b; setCol(x, n, true); }); J.S().vis.vc = n; J.save(true); }

  function shelf(F) {
    var all = every(), n = cur(), VS = J.S().vis, kd = VS.vk || '', L = inside(n), have = Object.keys(KD).filter(function (k) { return L.some(function (z) { return kg(z.x) === k; }); }); if (kd && have.indexOf(kd) < 0) kd = '';
    var side = h('div', { class: 'vlt-side' }, h('h2', { class: 'visually-hidden' }, 'Collections'), h('div', { class: 'vlt-cols', role: 'group', 'aria-label': 'Collections' }, [folder('', 'Everything saved', all.length)].concat(names().map(function (c) { return folder(c, c, all.filter(function (z) { return cols(z.x).indexOf(c) >= 0; }).length); }))), h('button', { class: 'btn small', onclick: function () { askName('New collection', '', function (v) { VS.cols = VS.cols || []; if (VS.cols.indexOf(v) < 0) VS.cols.push(v); VS.vc = v; J.save(true); U.route(); }); } }, U.icon('plus', 16), 'New collection'));
    function folder(v, t, c) { return h('button', { type: 'button', class: 'vlt-c', 'aria-pressed': String(n === v), onclick: function () { VS.vc = v; VS.vk = ''; J.save(); U.route(); } }, h('span', null, t), h('span', { class: 'num' }, String(c))); }
    var main = h('div', { class: 'stack' }), S = L.filter(function (z) { return !kd || kg(z.x) === kd; }), count = { lost: 0, due: 0, building: 0, durable: 0, fresh: 0 }; L.forEach(function (z) { if (z.i.ids.length) count[state(z)]++; });
    U.add(main, [h('div', { class: 'row between' }, h('h2', null, n || 'Everything saved'), n ? h('div', { class: 'row' }, h('button', { class: 'linkish small', onclick: function () { askName('Rename the collection', n, function (v) { rename(n, v); U.route(); }); } }, 'Rename'), h('button', { class: 'linkish small', onclick: function () { U.confirm('Dissolve the collection “' + n + '”?', 'What it holds stays in the vault, only the grouping is removed.', 'Dissolve', function () { rename(n, ''); U.route(); }); } }, 'Dissolve')) : null),
      L.length ? h('p', { class: 'muted' }, sum(count)) : null, have.length > 1 ? h('div', { class: 'togglechips' }, [['', 'All kinds']].concat(have.map(function (k) { return [k, KD[k][0]]; })).map(function (k) { return h('button', { type: 'button', 'aria-pressed': String(kd === k[0]), onclick: function () { VS.vk = k[0]; J.save(); U.route(); } }, k[1]); })) : null,
      S.length ? h('div', { class: 'vt' }, S.slice().reverse().map(tile)) : U.empty('Nothing stands in this collection yet', 'Open a saved item and choose the collection there, or save something new while this collection is selected.', null),
      h('div', { class: 'row' }, L.length ? h('a', { class: 'btn primary', href: '#' + ID + '-memorise' }, 'Recall it with cards') : null, h('button', { class: 'btn', onclick: function () { ownDate(null); } }, 'Add a date of your own'))]);
    F.box.appendChild(h('div', { class: 'vlt' }, side, main));
  }
  function sum(c) { var o = []; if (c.durable) o.push(c.durable + ' durable'); if (c.building) o.push(c.building + ' recalled but not yet durable'); if (c.due) o.push(c.due + ' due'); if (c.lost) o.push(c.lost + ' missed last time'); if (c.fresh) o.push(c.fresh + ' not yet tried'); return o.length ? 'State of recall: ' + U.list(o) + '.' : ''; }
  function tile(z) {
    var x = z.x, i = z.i, k = kg(x), s = state(z), top = null, n = note(x), an = (x.an || []).length, ln = links(z).length;
    if (k === 'ev' || k === 'own') top = h('p', { class: 'vt-d' + (x.hl ? ' hl' : '') }, i.l); else if (k === 'bk') top = J.BOOKS[x.r] ? h('div', { class: 'vt-c' }, J.bookCover(x.r)) : null; else if (k === 'hi') top = U.portrait(x.r, i.t, 72); else if (k === 'mp') top = h('div', { class: 'vt-m' }, J.stageMap(i.m.s, { i: i.m.i, names: 0 }).el); else if (k === 'pic') top = h('div', { class: 'vt-m' }, U.pic(x.r, { bare: 1 })); else if (k === 'sq') top = strip(i.steps.map(function (e) { return { y: e.y, l: e.l }; }), 1);
    return h('article', { class: 'vt-i k-' + k + ' f-' + i.f }, top, h('h3', null, h('button', { type: 'button', onclick: function () { V.open(x, U.route); } }, i.t)), k === 'bk' || k === 'hi' || k === 'mp' || k === 'sq' ? h('p', { class: 'small muted' }, [i.s, i.l].filter(Boolean).join(', ')) : k === 'ch' ? h('p', { class: 'small muted' }, J.CHARTS[x.r].q) : k === 'mm' ? h('p', { class: 'small muted' }, i.s) : null, n ? h('p', { class: 'vt-n' }, n) : null,
      h('p', { class: 'small vt-f' }, h('span', { class: 'vt-k' }, U.icon(KD[k][1], 15), KD[k][2]), s === 'fresh' ? null : MEM.pill(z.i.ids.filter(function (d) { return MEM.state(d) === s; })[0]), an ? h('span', { class: 'muted' }, U.n(an, 'mark')) : null, ln ? h('span', { class: 'muted' }, U.n(ln, 'connection')) : null));
  }

  /* ---------- the chronological chart ---------- */
  /* Dates on one true scale; ends and highlighted dates are named */
  function strip(R, bare) {
    if (R.length < 2) return null; var a = R[0].y, b = R[0].y; R.forEach(function (r) { a = Math.min(a, r.y); b = Math.max(b, r.y); }); if (a === b) return null; var last = -99, at = function (r) { return (r.y - a) / (b - a) * 100; };
    return h('div', { class: 'vstrip' + (bare ? ' bare' : ''), role: 'img', 'aria-label': 'The dates on one scale, from ' + R[0].l + ' to ' + R[R.length - 1].l }, h('span', { class: 'ax' }), R.map(function (r) { return h('i', { class: (r.hl ? 'hl ' : '') + (r.lane ? 'b' : ''), style: { left: at(r).toFixed(2) + '%' } }); }), bare ? null : R.filter(function (r, i) { var p = at(r), ok = i === 0 || (r.hl && p - last > 9 && p < 90) || i === R.length - 1; if (ok) last = p; return ok; }).map(function (r) { var p = at(r); return h('b', { class: 'num' + (p > 92 ? ' e' : p < 6 ? ' s' : ''), style: { left: p.toFixed(2) + '%' } }, r.l); }));
  }
  function rows(L) {
    var out = [], seen = {}; function put(r) { var k = r.k || r.y + r.t; if (seen[k]) { if (r.hl) seen[k].hl = 1; return; } seen[k] = r; out.push(r); }
    L.forEach(function (z) { var x = z.x, i = z.i, k = kg(x); if (i.steps || i.y == null) return; put({ y: i.y, l: i.l, t: i.t, lane: k === 'bk' || k === 'hi' ? 1 : 0, hl: x.hl, f: i.f, z: z, kd: k, k: k === 'ev' ? key(x) : '', n: note(x), own: k === 'own', s: k === 'bk' ? i.s : '' }); });
    L.forEach(function (z) { if (z.i.steps) z.i.steps.forEach(function (e) { put({ y: e.y, l: e.l, t: e.t, lane: 0, f: z.i.f, z: z, kd: 'sq', k: e.key != null ? (String(e.key).charAt(0) === 'w' ? 'wv:' + String(e.key).slice(1) : 'ev:' + e.key) : '', n: '', s: z.i.t }); }); });
    return out.sort(function (a, b) { return a.y - b.y || a.lane - b.lane; });
  }
  function chart(F) {
    var all = every(), VS = J.S().vis, show = VS.vs || '', out = h('div', { class: 'stack' }); if (!all.length) { U.add(F.box, [h('p', null, 'The chart sets out the dates of everything that you save. The left side holds events, the right side the books and historians, so that you can see when a history was written as well as what it describes.')]); return start(F); }
    U.add(F.box, [h('div', { class: 'row filters no-print' }, chooser(all, draw), h('label', { class: 'field' }, 'Shown', (function () { var s = h('select', { class: 'input', onchange: function () { VS.vs = show = s.value; J.save(); draw(); } }, [['', 'Events and books'], ['0', 'Events only'], ['1', 'Books and historians only'], ['h', 'Highlighted dates only']].map(function (o) { return h('option', { value: o[0], selected: o[0] === show ? true : null }, o[1]); })); return s; })())), out]); draw();
    function draw() {
      var L = inside(cur()), R = rows(L).filter(function (r) { return show === '' || (show === 'h' ? r.hl : r.lane === +show); }), prev = null, both = R.some(function (r) { return r.lane; }) && R.some(function (r) { return !r.lane; }); out.innerHTML = '';
      U.add(out, [h('h2', null, cur() || 'Everything saved'), R.length ? null : U.empty(show === 'h' ? 'No date has been highlighted' : 'No dated material in this collection', show === 'h' ? 'Touch a year in the chart, and it is highlighted here and on every sheet that you print.' : 'Flowcharts, mind maps and questions have no single date. Save events, books, maps or timelines, or add a date of your own.'), strip(R)]);
      if (R.length) out.appendChild(h('ol', { class: 'vch' + (both ? ' two' : '') }, R.map(function (r) {
        var gap = prev ? Math.round(r.y - prev.y) : 0, tie = r.kd === 'sq' ? [] : links(r.z), was = prev; prev = r;
        return [was && gap > 1 ? h('li', { class: 'gp', 'aria-hidden': 'true' }, h('span', null, U.n(gap, 'year'))) : null,
          h('li', { class: 'f-' + r.f + (r.lane ? ' b' : '') + (r.hl ? ' hl' : '') }, dateable(r.z) && r.kd !== 'sq' ? h('button', { type: 'button', class: 'vch-y num', 'data-print': '', title: r.hl ? 'Remove the highlight' : 'Highlight this date', 'aria-pressed': String(!!r.hl), onclick: function () { if (r.z.x.hl) delete r.z.x.hl; else r.z.x.hl = 1; J.save(true); var y = window.scrollY; draw(); window.scrollTo(0, y); } }, r.l) : h('span', { class: 'vch-y num' }, r.l),
            h('div', { class: 'vch-t' }, h('b', null, h('button', { type: 'button', class: 'linkish', 'data-print': '', onclick: function () { V.open(r.z.x, draw); } }, r.t)), r.s ? h('span', { class: 'small muted sub' }, r.kd === 'sq' ? 'From the timeline “' + r.s + '”' : r.s) : null, r.own ? h('span', { class: 'small muted sub' }, 'Your own entry') : null, r.n ? h('p', { class: 'small' }, r.n) : null, r.lane ? null : tie.map(function (l) { var b = book(l.bk); return h('p', { class: 'small tie' }, 'Read with ', h('i', null, b.t), b.y.l ? ' (' + b.y.l + ')' : '', l.why ? ': ' + l.why : '.'); })))];
      })));
      out.appendChild(h('div', { class: 'row no-print' }, h('button', { class: 'btn primary', onclick: function () { ownDate(null, draw); } }, 'Add a date of your own'), R.length ? h('button', { class: 'btn', onclick: function () { U.print('Chronological chart: ' + (cur() || 'everything saved')); } }, 'Print or save as PDF') : null));
    }
  }

  /* ---------- connections ---------- */
  function ties(F) {
    var all = every(), L = allLinks(all), box = F.box;
    U.add(box, [h('p', null, 'A book is easier to remember when you know which events it explains, and an event is better understood when you know who has written about it.'),
      L.length ? U.table(['Event', 'Book', 'What the book says about it', ''], L.map(function (l) { var b = book(l.bk); return [h('span', null, h('b', { class: 'num' }, l.i.l), ' ', l.i.t), h('span', null, h('i', null, b.t), b.a ? ', ' + b.a : ''), l.why || 'No reason written', h('button', { class: 'linkish small', onclick: function () { V.open(l.ev, U.route); } }, 'Change')]; })) : U.empty('No connections yet', 'Open a saved event or book and choose what belongs to it.', null),
      h('div', { class: 'row' }, L.length > 2 ? h('a', { class: 'btn primary', href: '#' + ID + '-practise-links' }, 'Match events and books') : null, h('button', { class: 'btn' + (L.length > 2 ? '' : ' primary'), onclick: function () { newTie(); } }, 'Make a connection'))]);
    function newTie() {
      var ev = h('select', { class: 'input' }, [h('option', { value: '' }, 'Choose an event')].concat(eventGroups('').map(function (g) { return g[1].length ? h('optgroup', { label: g[0] }, g[1].map(function (o) { return h('option', { value: o[0] }, o[1]); })) : null; }).filter(Boolean))), bk = h('select', { class: 'input' }), why = h('textarea', { class: 'input', rows: 3 }), m;
      function fill() { bk.innerHTML = ''; bk.appendChild(h('option', { value: '' }, 'Choose a book')); var a = ev.value.split(':'), i = ev.value ? info({ k: a[0], r: a.slice(1).join(':') }) : {}; bookGroups({ x: { k: a[0], r: a[1] }, i: i || {} }).forEach(function (g) { if (g[1].length) bk.appendChild(h('optgroup', { label: g[0] }, g[1].map(function (o) { return h('option', { value: o[0] }, o[1]); }))); }); } ev.addEventListener('change', fill); fill();
      m = U.modal(h('form', { class: 'stack', onsubmit: function (e) { e.preventDefault(); if (!ev.value || !bk.value) return; var a = ev.value.split(':'); connect(V.add(a[0], a.slice(1).join(':')), bk.value, why.value.trim()); m.close(); U.route(); } }, h('h2', null, 'Connect a book with an event'), h('label', { class: 'field' }, 'Event', ev), h('label', { class: 'field' }, 'Book', bk), h('label', { class: 'field' }, 'What does the book say about it?', why), h('div', { class: 'row' }, h('button', { class: 'btn primary', type: 'submit' }, 'Connect'), h('button', { class: 'btn', type: 'button', onclick: function () { m.close(); } }, 'Cancel'))));
    }
  }

  /* ---------- the revision sheet ---------- */
  function sheet(L, title, hide) {
    var el = h('article', { class: 'vsheet' + (hide ? ' hide' : '') }), by = {}, key2 = []; L.forEach(function (z) { var k = kg(z.x); (by[k] = by[k] || []).push(z); });
    function gap(t, w) { return hide ? h('span', { class: 'gapline' + (w ? ' ' + w : '') }, '\u00a0') : t; }
    function sec(t, body) { el.appendChild(h('section', null, h('h3', null, t), body)); }
    el.appendChild(h('header', { class: 'vsheet-h' }, h('h2', null, title), h('p', { class: 'small muted' }, U.n(L.length, 'item') + ', printed on ' + U.date(J.date.today(), { y: 1 }) + '. ' + (hide ? 'Fill in what is missing, then compare it with the last page.' : 'Texts of ' + J.BRAND.name + ', content edition ' + J.BRAND.edition + '. Notes and marks are your own.'))));
    var D = (by.ev || []).concat(by.own || []).sort(function (a, b) { return a.i.y - b.i.y; });
    if (D.length) sec('Chronology', U.table(['Date', 'Event', 'Cause', 'Consequence'], D.map(function (z, n) { var d = z.i.d || {}; key2.push([n + 1 + '. ' + z.i.t, z.i.l + '. ' + ((d.co || [])[0] || '')]); return [h('span', { class: z.x.hl && !hide ? 'hl' : '' }, gap(z.i.l, 'sh')), h('span', null, h('b', null, z.i.t), z.x.k === 'own' ? h('span', { class: 'small muted' }, ' (your own entry)') : null, note(z.x) ? h('span', { class: 'sub small' }, note(z.x)) : null), (d.ca || [])[0] || (z.x.k === 'own' ? '' : 'Not recorded here'), d.co ? gap(d.co[0]) : z.x.k === 'own' ? '' : 'Not recorded here']; })));
    (by.sq || []).forEach(function (z) { sec(z.i.t, h('ol', { class: 'plainol' }, z.i.steps.map(function (e) { return h('li', null, h('b', { class: 'num' }, e.l), ' ', gap(e.t)); }))); if (hide) key2.push([z.i.t, z.i.steps.map(function (e) { return e.l + ' ' + e.t; }).join('; ')]); });
    if (by.bk) sec('Books', U.table(['Book', 'Author and year', 'Argument'], by.bk.map(function (z) { var b = J.BOOKS[z.x.r]; key2.push([z.i.t, z.i.s + ', ' + z.i.l + '. ' + (b ? b.th : '')]); return [h('span', null, h('i', null, z.i.t), note(z.x) ? h('span', { class: 'sub small' }, note(z.x)) : null), gap(z.i.s + (z.i.l ? ', ' + z.i.l : '')), b ? (hide ? h('span', null, h('span', { class: 'small muted' }, b.cue), gap('', '')) : b.th) : 'Not recorded here']; })));
    if (by.hi) sec('Historians', U.table(['Historian', 'School', 'Principal works', 'Argument'], by.hi.map(function (z) { var x = J.H.byId[z.x.r], w = x.w.slice(0, 2).map(function (y) { return J.H.show(y.t); }), a = (x.i || [])[0] || ''; key2.push([x.n, w.join('; ') + '. ' + a]); return [h('span', null, h('b', null, x.n), h('span', { class: 'sub small muted' }, x.life)), x.s.map(function (s) { var d = J.hSchools.filter(function (y) { return y.id === s; })[0]; return d ? d.n : ''; }).filter(Boolean).join('; '), gap(w.join('; ')), gap(a)]; })));
    var ST = J.CHART_HEADS || []; (by.ch || []).forEach(function (z) { var c = J.CHARTS[z.x.r], g = {}; c.o.forEach(function (k, n) { var s = c.n[k], no = hide && n % 3 === 1; (g[s.g] = g[s.g] || []).push(h('li', null, no ? gap('') : h('b', null, s.t))); if (no) key2.push([c.t + ', ' + String(ST[s.g] || '').toLowerCase(), s.t]); }); sec(c.t, h('div', { class: 'stack' }, h('div', { class: 'vsheet-c' }, Object.keys(g).sort().map(function (k) { return h('div', null, h('h4', null, ST[k] || ''), h('ul', { class: 'flatlist' }, g[k])); })), hide ? null : h('ul', { class: 'flatlist small' }, c.l.filter(function (l) { return l.k !== 's'; }).map(function (l) { return h('li', null, J.chartSay(c, l)); })), note(z.x) ? h('p', { class: 'small' }, note(z.x)) : null)); });
    (by.mp || []).forEach(function (z) { var s = z.i.m.st; sec(z.i.l + '. ' + z.i.t, h('div', { class: 'vsheet-p' }, pad(z, drawing(z), 1), h('div', null, h('p', null, hide ? gap('') : s.a), s.g ? h('p', { class: 'small' }, h('b', null, 'Gained: '), gap(s.g + '.')) : null, s.l ? h('p', { class: 'small' }, h('b', null, 'Lost: '), gap(s.l + '.')) : null, note(z.x) ? h('p', { class: 'small' }, note(z.x)) : null))); if (hide) key2.push([z.i.t, s.a]); });
    (by.pic || []).forEach(function (z) { var p = z.i.p; sec(hide ? 'What does this image show?' : z.i.t, h('div', { class: 'vsheet-p' }, pad(z, drawing(z), 1), h('div', null, h('p', null, hide ? gap('') : p.cap), h('p', { class: 'small muted' }, (hide ? '' : U.PICKIND[p.kind][0] + '. ') + [p.by, p.src].filter(Boolean).join(', ') + '. ' + p.lic + '.')))); if (hide) key2.push(['The image', p.cap]); });
    (by.mm || []).forEach(function (z) { var M = z.i.mm; sec(M.t, h('div', { class: 'stack' }, h('p', null, M.c), h('div', { class: 'vsheet-m' }, M.b.map(function (b) { return h('div', null, h('h4', null, b.t), h('ul', { class: 'flatlist small' }, b.n.map(function (n) { return h('li', null, h('b', null, n.k), ' ', gap(n.v)); }))); })))); if (hide) key2.push([M.t, M.b.map(function (b) { return b.n.map(function (n) { return n.k + ': ' + n.v; }).join('; '); }).join('; ')]); });
    if (by.q) sec('Questions', h('ol', { class: 'plainol q' }, by.q.map(function (z, n) { var q = z.i.q, w = J.why(q); if (hide) key2.push(['Question ' + (n + 1), q.o[q.a]]); return h('li', null, J.QZ.body(q), hide ? h('ol', { class: 'abc' }, q.o.map(function (o) { return h('li', null, U.plain(o)); })) : h('p', null, h('b', null, 'Answer: '), U.plain(q.o[q.a]), w && w.ex ? ['. ', h('span', { class: 'small' }, U.plain(w.ex))] : '.'), note(z.x) ? h('p', { class: 'small' }, note(z.x)) : null); })));
    var K = allLinks(L); if (K.length) sec('Connections', h('ul', { class: 'flatlist' }, K.map(function (l) { var b = book(l.bk); if (hide) key2.push([l.i.t, b.t + '. ' + l.why]); return h('li', null, h('b', null, l.i.l + ', ' + l.i.t), '. ', gap([h('i', null, b.t), b.a ? ', ' + b.a : '', '. ', l.why])); })));
    if (hide && key2.length) el.appendChild(h('section', { class: 'answers' }, h('h3', null, 'Answers'), h('ul', { class: 'flatlist small' }, key2.map(function (a) { return h('li', null, h('b', null, a[0]), ' ', a[1]); }))));
    return el;
  }
  function sheetPage(F) {
    var all = every(), VS = J.S().vis, off = {}, out = h('div'), pick = h('div', { class: 'togglechips' }), mode = VS.vm || 'full';
    U.add(F.box, [h('div', { class: 'row filters no-print' }, chooser(all, function () { off = {}; draw(); }), h('label', { class: 'field' }, 'Form', (function () { var s = h('select', { class: 'input', onchange: function () { VS.vm = mode = s.value; J.save(); draw(); } }, [['full', 'For reading'], ['gaps', 'With gaps to fill in, answers at the end']].map(function (o) { return h('option', { value: o[0], selected: o[0] === mode ? true : null }, o[1]); })); return s; })())), h('div', { class: 'no-print' }, pick), h('div', { class: 'row no-print' }, h('button', { class: 'btn primary', onclick: function () { U.print('Revision sheet: ' + (cur() || 'everything saved')); } }, 'Print or save as PDF')), out]); draw();
    function draw() {
      var L = inside(cur()), have = Object.keys(KD).filter(function (k) { return L.some(function (z) { return kg(z.x) === k; }); }); pick.innerHTML = ''; out.innerHTML = '';
      if (have.length > 1) have.forEach(function (k) { pick.appendChild(h('button', { type: 'button', 'aria-pressed': String(!off[k]), onclick: function () { off[k] = !off[k]; draw(); } }, KD[k][0])); });
      L = L.filter(function (z) { return !off[kg(z.x)]; }); out.appendChild(L.length ? sheet(L, cur() || 'Revision sheet', mode === 'gaps') : U.empty('Nothing to print', 'Choose another collection.', null));
    }
  }

  /* ---------- memorise, practise, examine, revise ---------- */
  function none(F) { F.box.appendChild(U.empty('Nothing has been saved yet', 'Save an event, a book, a map or a question, and cards are made from it here.', h('a', { class: 'btn primary', href: '#' + ID + '-explore' }, 'Open the vault'))); }
  function memorise(F) {
    var all = every(); if (!all.length) return none(F); var VS = J.S().vis, n = VS.vn || 10, box = h('div', { class: 'stack' });
    U.add(F.box, [h('div', { class: 'row filters' }, chooser(all, draw), h('label', { class: 'field' }, 'Cards in one run', (function () { var s = h('select', { class: 'input', onchange: function () { VS.vn = n = +s.value; J.save(); draw(); } }, [5, 10, 20, 40].map(function (v) { return h('option', { value: String(v), selected: v === n ? true : null }, String(v)); })); return s; })())), box]); draw();
    function draw() { box.innerHTML = ''; var L = mix(cardIds(inside(cur()), 1)).sort(function (a, b) { return rank(a) - rank(b); }).slice(0, n); U.recallRun(box, L.map(function (id) { return function () { return MEM.card(id); }; }), { again: draw, noneT: 'No cards in this collection', none: 'Choose another collection or save something in this one.' }); }
  }
  function practise(F) {
    var all = every(); if (!all.length) return none(F); var K = allLinks(all), tab = /^links/.test(F.arg) && K.length > 2 ? 'links' : 'forgotten', box = h('div', { class: 'stack' }); if (K.length > 2) F.box.appendChild(U.subTabs(F, [['forgotten', 'Forgotten material'], ['links', 'Match events and books']], tab)); F.box.appendChild(box);
    if (tab === 'links') { match(); return; }
    var L = cardIds(all, 1).concat([]).filter(forgotten), more = []; all.forEach(function (z) { if (z.x.k === 'ch') z.i.ids.forEach(function (id) { if (forgotten(id) && L.indexOf(id) < 0) more.push(id); }); }); L = L.concat(more);
    if (!L.length) { box.appendChild(U.empty('Nothing that you saved has been forgotten', 'Only material that you once failed to recall is asked here, until it has become durable. Material that you have not tried yet is asked under “Memorise”.', h('a', { class: 'btn primary', href: '#' + ID + '-memorise' }, 'Go to the cards'))); return; }
    U.add(box, [h('p', null, L.length === 1 ? 'One card was missed at least once and is not yet durable.' : L.length + ' cards were missed at least once and are not yet durable.'), h('div')]); U.recallRun(box.lastChild, L.sort(function (a, b) { return rank(a) - rank(b); }).slice(0, 20).map(function (id) { return function () { return MEM.card(id); }; }), {});
    function match() {
      box.innerHTML = ''; var used = {}, M = mix(K).filter(function (l) { if (used[l.bk] || used[key(l.ev)]) return false; used[l.bk] = used[key(l.ev)] = 1; return true; }).slice(0, 6); if (M.length < 3) { box.appendChild(U.empty('Three different pairs are needed', 'Connect at least three events with three different books.', null)); return; }
      box.appendChild(U.match({ head: ['Event', 'Book'], left: M.map(function (l, i) { return { id: String(i), t: l.i.l + ': ' + l.i.t }; }), right: M.map(function (l, i) { return { id: String(i), t: book(l.bk).t }; }), done: function (miss, sec) { M.forEach(function (l, i) { MEM.put('vc:' + key(l.ev) + '~' + l.bk, miss[i] ? 0 : 2, T.work, sec / M.length, l.i.u); }); }, why: function (id) { return M[+id].why || ''; }, next: match, nextT: 'Match again' }));
    }
  }
  function examine(F) {
    var all = every(); if (!all.length) return none(F); var VS = J.S().vis, n = VS.vx || 20, out = h('div', { class: 'stack' });
    U.add(F.box, [h('div', { class: 'row filters' }, chooser(all, draw), h('label', { class: 'field' }, 'Number of questions', (function () { var s = h('select', { class: 'input', onchange: function () { VS.vx = n = +s.value; J.save(); draw(); } }, [10, 20, 30, 50].map(function (v) { return h('option', { value: String(v), selected: v === n ? true : null }, String(v)); })); return s; })())), out]); draw();
    function draw() {
      var L = inside(cur()), seen = {}, near = [], wide = [], tp = {}; out.innerHTML = '';
      function put(l, a) { a.forEach(function (id) { if (!seen[id]) { seen[id] = 1; l.push(id); } }); }
      L.forEach(function (z) { if (z.x.k === 'q') put(near, [z.x.r]); else if (z.x.k === 'bk') put(near, G.sample(J.bookQuestions(lib(z.x.r)) || [], 4, Date.now())); else if (z.x.k === 'hi') put(near, G.sample(J.H.idsFor(z.x.r) || [], 4, Date.now())); if (z.i.tp && J.topic(z.i.tp)) tp[z.i.tp] = z.i.tp; });
      var W = L.reduce(function (o, z) { if (kg(z.x) === 'ev' || z.x.k === 'mp') (z.i.t.match(/[A-Z\u00C0-\u00DE][\w\u00C0-\u024F’'-]{4,}/g) || []).forEach(function (w) { if (!/^(Battle|Treaty|Death|Birth|Foundation|Second|First|Third|India|Indian|British|Company|Mughal|Empire|Congress)$/.test(w)) o[w] = 1; }); return o; }, {}), words = Object.keys(W);
      Object.keys(tp).forEach(function (t) { var ids = G.topicQuestions(t, 60) || [], hit = words.length ? ids.filter(function (id) { var q = G.get(id), s = q ? q.q + ' ' + (q.o || []).join(' ') : ''; return words.some(function (w) { return s.indexOf(w) >= 0; }); }) : []; put(near, hit.slice(0, 8)); put(wide, ids.slice(0, 20)); });
      var ids = mix(near).slice(0, n); if (ids.length < n) ids = ids.concat(mix(wide.filter(function (i) { return ids.indexOf(i) < 0; })).slice(0, n - ids.length)); ids = mix(ids);
      if (!ids.length) { out.appendChild(U.empty('No question fits this collection', 'Dates of your own have no questions in the repository. Save events, books or maps, or choose another collection.', null)); return; }
      var tl = Object.keys(tp).map(function (t) { return J.topic(t).t; });
      U.add(out, [h('section', { class: 'card stack' }, h('h2', null, U.n(ids.length, 'question') + ' in ' + Math.round(ids.length * 1.2) + ' minutes'), h('p', null, 'The questions concern what you have saved' + (tl.length ? ' and the topics to which it belongs, among them ' + U.list(tl.slice(0, 3).map(function (t) { return t.split(':')[0]; })) : '') + '. Notes, hints and explanations stay closed until the paper has been submitted.'), h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: function () { J.startQuiz({ ids: ids, title: 'Test on the vault', mode: 'test' }); } }, 'Begin the test')))]);
    }
  }
  function revise(F) {
    var all = every(); if (!all.length) return none(F); var L = all.filter(function (z) { return z.i.ids.some(function (i) { return ['lost', 'due'].indexOf(MEM.state(i)) >= 0; }); }), ids = [], fresh = all.filter(function (z) { return state(z) === 'fresh' && z.i.ids.length; }).length;
    L.forEach(function (z) { z.i.ids.forEach(function (i) { if (['lost', 'due'].indexOf(MEM.state(i)) >= 0) ids.push(i); }); }); ids = ids.concat(MEM.weak('vc:')).sort(function (a, b) { return rank(a) - rank(b); });
    var run = h('div', { class: 'stack' }), book = h('div');
    if (!ids.length) { F.box.appendChild(U.empty('Nothing in the vault is due today', fresh ? U.n(fresh, 'saved item') + ' ' + (fresh === 1 ? 'has' : 'have') + ' not been tried yet and can be learned with cards.' : 'What you have recalled comes back when its interval has passed.', h('a', { class: 'btn primary', href: '#' + ID + '-memorise' }, 'Go to the cards'))); return; }
    U.add(F.box, [h('div', { class: 'row between no-print' }, h('p', null, U.n(ids.length, 'card') + ' from ' + U.n(L.length, 'saved item') + ' ' + (ids.length === 1 ? 'is' : 'are') + ' due.'), h('button', { class: 'btn', onclick: function () { run.innerHTML = ''; book.innerHTML = ''; U.add(book, [h('div', { class: 'row no-print' }, h('button', { class: 'btn primary', onclick: function () { U.print('Revision booklet'); } }, 'Print or save as PDF'), h('button', { class: 'btn', onclick: U.route }, 'Back to the cards')), sheet(L, 'Revision booklet', false)]); } }, 'Make a booklet of it')), run, book]);
    U.recallRun(run, ids.slice(0, 20).map(function (id) { return function () { return MEM.card(id); }; }), { againT: 'Continue' });
  }

  J.V[ID] = function (root, param) { var F = U.studio(root, ID, param); ({ explore: explore, memorise: memorise, practise: practise, examine: examine, revise: revise })[F.mode](F); };
})(window.JRF);
