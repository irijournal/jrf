/* Mind map lab. Every major topic has a map: the central theme stands in the middle, what led to it, the events, the people
   and the terms on the left, what followed, the interpretations, the books and the related topics on the right. A map is read,
   covered, rebuilt, written from memory and changed by the reader.
   Texts: J.MIND[topic] (src/content/visual/minds-*.js). First line: the theme. '#ev' or '#te:Label' opens a branch, 'key|text' is an entry.
   Record of the reader: S.mmaps[topic] = { a: [[branch, key, text]] added, x: [entries left out], w: [entries missed last time] };
   maps of the reader's own have the id own-<n> and also { t title, c theme, f field }. */
(function (J) {
  'use strict';
  var U = J.UI, h = U.h, MEM = J.mem, T = MEM.T, ID = 'mind-maps', FL = ['anc', 'med', 'mod', 'wor', 'his', 'res'], NS = 'http://www.w3.org/2000/svg',
    KIND = { ca: ['What led to it', 'flow', 0], ev: ['Events and dates', 'clock', 0], pe: ['People', 'portrait', 0], te: ['Terms', 'book', 0], co: ['What followed', 'flow', 1], in: ['Interpretations', 'quill', 1], bo: ['Books and sources', 'library', 1], re: ['Related topics', 'link', 1] };
  function mix(l) { return J.shuffle(l, J.rng(Math.floor(Math.random() * 1e9))); }
  function nid(b, n) { return b.id + '|' + n.k; }
  function mine(id) { var m = J.S().mmaps; return m[id] || (m[id] = {}); }
  function rec(id) { return J.S().mmaps[id] || {}; }
  function has(id) { return !!J.MIND[id]; }

  /* ---------- a map ---------- */
  var CACHE = {};
  function parse(id) {
    if (CACHE[id]) return CACHE[id]; var t = J.topic(id), L = J.MIND[id].trim().split('\n'), M = { id: id, t: t.t, u: t.u, f: (J.fieldOf(t.u, id) || { id: 'his' }).id, c: L[0].trim(), b: [] }, cur = null;
    L.slice(1).forEach(function (x) {
      x = x.trim(); if (!x) return; var m = /^#(\w+)(?::(.+))?$/.exec(x), p;
      if (m) { var k = m[1].slice(0, 2); cur = { id: m[1], k: k, t: m[2] || KIND[k][0], n: [] }; M.b.push(cur); return; }
      p = x.split('|'); if (cur.k === 're') { var z = J.topic(p[0]); if (z) cur.n.push({ k: z.t, v: p[1], tp: p[0] }); } else cur.n.push({ k: p[0], v: p[1] || '' });
    });
    return (CACHE[id] = M);
  }
  function build(id) {
    var P = rec(id), own = id.slice(0, 4) === 'own-', M; if (own ? !P.t : !has(id)) return null;
    if (own) M = { id: id, t: P.t, u: '', f: P.f || 'his', c: P.c || '', own: 1, b: [] };
    else { var o = parse(id); M = { id: id, t: o.t, u: o.u, f: o.f, c: o.c, b: o.b.map(function (b) { return { id: b.id, k: b.k, t: b.t, n: b.n.filter(function (n) { return (P.x || []).indexOf(nid(b, n)) < 0; }) }; }) }; }
    (P.a || []).forEach(function (e, i) { var b = M.b.filter(function (z) { return z.id === e[0]; })[0]; if (!b) M.b.push(b = { id: e[0], k: KIND[e[0]] ? e[0] : 'my', t: KIND[e[0]] ? KIND[e[0]][0] : e[0].replace(/^\+/, ''), n: [] }); b.n.push({ k: e[1], v: e[2], own: i + 1 }); });
    M.b = M.b.filter(function (b) { return b.n.length; }); return M;
  }
  function ownIds() { return Object.keys(J.S().mmaps).filter(function (k) { return /^own-/.test(k) && J.S().mmaps[k].t; }); }
  function topics() { return J.topics.filter(function (t) { return has(t.id); }); }
  function count(M) { return M.b.reduce(function (s, b) { return s + b.n.length; }, 0); }
  function every(M, fn) { M.b.forEach(function (b) { b.n.forEach(function (n) { fn(b, n); }); }); }
  J.mindMap = build;

  /* Where an entry leads: the record of an event, a scholar, a book or a topic */
  var EDITION = { Arthashastra: 'King, Governance, and Law', Rajatarangini: 'Kalhana’s Rajatarangini', 'Kitab-ul-Hind': 'Alberuni’s India', Baburnama: 'Babur-nama in English' };
  function linkOf(b, n) {
    if (n.own) return ''; if (n.tp) return has(n.tp) ? ID + '-explore-' + n.tp : 'learn-' + n.tp; if (n.go !== undefined) return n.go; var r = '', x, y, w;
    if (b.k === 'bo') { x = (EDITION[n.k] || n.k).replace(/^The /, '').toLowerCase(); r = J.LIB.filter(function (s) { return s.title.replace(/^The /, '').toLowerCase().indexOf(x) === 0; })[0]; r = r ? (J.BOOKS && J.BOOKS[r.id] ? 'book-library-explore-' : 'source-') + r.id : ''; }
    else if (b.k === 'pe' || b.k === 'in') { x = J.histoByName(n.k); r = x ? 'historian-hub-explore-' + x.id : ''; }
    else if (b.k === 'ev' && J.DOSSIER) {
      y = /(\d{3,4})( BCE)?/.exec(n.k); if (y) { y = y[2] ? -y[1] : +y[1]; w = (n.v.match(/[A-Z\u00C0-\u00DE][\w\u00C0-\u024F’'-]{3,}/g) || []); J.events.some(function (e, i) { if (J.DOSSIER[i] && e.y === y && w.some(function (z) { return e.t.indexOf(z) >= 0; })) { r = 'event-' + i; return true; } return false; }); }
    }
    n.go = r; return r;
  }

  /* ---------- drawing ----------
     o: { node(branch, entry) giving the content of an entry, shut: all branches closed, fixed: branches cannot be closed, head(branch) more content beside a branch name } */
  function draw(M, o) {
    o = o || {}; var svg = document.createElementNS(NS, 'svg'), f = J.field(M.f), side = [h('div', { class: 'mm-s l' }), h('div', { class: 'mm-s r' })], centre = h('div', { class: 'mm-c' }, f ? U.field(f) : null, h('h2', null, M.t), M.c ? h('p', null, M.c) : null), el = h('div', { class: 'mm f-' + M.f }), heads = [], cells = {}, load = [0, 0], secs = [];
    svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('class', 'mm-svg'); el.appendChild(svg); U.add(el, [centre, side[0], side[1]]);
    M.b.forEach(function (b) { if (KIND[b.id]) load[KIND[b.id][2]] += b.n.length + 1; });
    M.b.forEach(function (b, i) {
      var s = KIND[b.id] ? KIND[b.id][2] : load[0] <= load[1] ? 0 : 1; if (!KIND[b.id]) load[s] += b.n.length + 1;
      var ul = h('ul', { class: 'mm-ns', id: 'mm-' + i }, b.n.map(function (n) { return (cells[nid(b, n)] = h('li', { class: 'mm-n' + (n.own ? ' own' : '') }, o.node ? o.node(b, n) : plain(b, n))); })), open = !o.shut, sec, ic = U.icon((KIND[b.k] || ['', 'pen'])[1], 18), btn;
      if (o.fixed) btn = h('span', null, ic, h('span', null, b.t));
      else btn = h('button', { type: 'button', 'data-print': '', 'aria-expanded': String(open), 'aria-controls': 'mm-' + i, onclick: function () { flip(sec, sec.classList.contains('shut')); lines(); } }, ic, h('span', null, b.t), h('span', { class: 'num mm-q' }, String(b.n.length)));
      sec = h('section', { class: 'mm-b k-' + b.k + (open ? '' : ' shut') }, h('h3', { class: 'mm-h' }, btn, o.head ? o.head(b) : null), ul); side[s].appendChild(sec); heads.push([btn, s]); secs.push(sec);
    });
    function flip(sec, on) { sec.classList.toggle('shut', !on); var b = sec.querySelector('.mm-h button'); if (b) b.setAttribute('aria-expanded', String(on)); }
    function lines() {
      if (!el.isConnected) { if (ro) ro.disconnect(); document.removeEventListener('scroll', soon, true); return; } if (getComputedStyle(svg).display === 'none') return;
      el.classList.toggle('tall', Math.max(side[0].offsetHeight, side[1].offsetHeight) > centre.offsetHeight + 60); var R = el.getBoundingClientRect(), c = centre.getBoundingClientRect(), s = '';
      var n = [heads.filter(function (z) { return !z[1]; }).length, heads.filter(function (z) { return z[1]; }).length], at = [0, 0];
      heads.forEach(function (z) { var r = z[0].getBoundingClientRect(), k = at[z[1]]++, x0 = z[1] ? c.right - R.left : c.left - R.left, y0 = c.top - R.top + c.height * (k + 1) / (n[z[1]] + 1), x1 = z[1] ? r.left - R.left : r.right - R.left, y1 = r.top - R.top + r.height / 2, m = (x0 + x1) / 2; s += '<path d="M' + x0 + ' ' + y0 + 'C' + m + ' ' + y0 + ' ' + m + ' ' + y1 + ' ' + x1 + ' ' + y1 + '"/>'; });
      svg.setAttribute('width', R.width); svg.setAttribute('height', R.height); svg.innerHTML = s;
    }
    /* The theme stays in view beside a long map, so the lines are drawn again while the page moves */
    var wait = 0; function soon() { if (!wait) wait = requestAnimationFrame(function () { wait = 0; lines(); }); }
    var ro = window.ResizeObserver ? new ResizeObserver(soon) : null; if (ro) { ro.observe(el); ro.observe(centre); } soon(); setTimeout(function () { lines(); if (el.isConnected) document.addEventListener('scroll', soon, { passive: true, capture: true }); }, 260);
    return { el: el, cells: cells, all: function (on) { secs.forEach(function (s) { flip(s, on); }); lines(); }, lines: lines };
  }
  function plain(b, n) { var g = linkOf(b, n); return [h('b', null, g ? h('a', { href: '#' + g }, n.k) : n.k), n.v ? h('span', null, n.v) : null]; }

  /* ---------- choosing a map ---------- */
  function pick(F, id, note) {
    var V = J.S().vis, f = U.curField(FL), sel = h('select', { class: 'input', onchange: function () { if (sel.value === '+') { sel.value = id; fresh(F); return; } V.mm = sel.value; J.save(); F.go(sel.value); } }), g = {}, own = ownIds();
    topics().forEach(function (t) { if (f && (J.fieldOf(t.u, t.id) || {}).id !== f && t.id !== id) return; var o = g[t.u] || (g[t.u] = sel.appendChild(h('optgroup', { label: J.unitLabel(t.u, 1) }))); o.appendChild(h('option', { value: t.id, selected: t.id === id ? true : null }, t.t)); });
    if (own.length || F.mode === 'explore') { var og = sel.appendChild(h('optgroup', { label: 'Maps of your own' })); own.forEach(function (k) { og.appendChild(h('option', { value: k, selected: k === id ? true : null }, rec(k).t)); }); if (F.mode === 'explore') og.appendChild(h('option', { value: '+' }, 'Make a new map')); }
    return h('div', { class: 'stack' }, U.fieldBar(FL, function (v) { var l = topics().filter(function (t) { return !v || (J.fieldOf(t.u, t.id) || {}).id === v; }); V.mm = v && l.length && !l.some(function (t) { return t.id === V.mm; }) ? l[0].id : V.mm; J.save(); F.go(V.mm || ''); if (F.arg === V.mm || !V.mm) U.route(); }), h('label', { class: 'field' }, 'Map', sel), note || null);
  }
  function current(F) { var V = J.S().vis, id = F.arg && build(F.arg) ? F.arg : V.mm && build(V.mm) ? V.mm : has('h4-mug1') ? 'h4-mug1' : (topics()[0] || {}).id; if (F.arg && id === F.arg && V.mm !== id) { V.mm = id; J.save(); } return id; }

  /* ---------- explore ---------- */
  var editing = false;
  function explore(F) {
    var id = current(F), M = build(id), P = rec(id), was = id.slice(0, 4) !== 'own-'; if (!M) { F.box.appendChild(U.empty('No map is available', 'The maps could not be loaded.')); return; }
    var D = draw(M, { shut: !editing && !!was, node: editing ? change : null, head: editing ? function (b) { return h('button', { type: 'button', class: 'linkish small', onclick: function () { form(id, { b: b.id }); } }, 'Add an entry'); } : null }), open = false, all = h('button', { class: 'btn', onclick: function () { open = !open; D.all(open); all.textContent = open ? 'Close every branch' : 'Open every branch'; } }, 'Open every branch');
    function change(b, n) { return [h('b', null, n.k), h('span', null, n.v), h('span', { class: 'mm-ed' }, h('button', { type: 'button', class: 'linkish small', 'aria-label': 'Change ' + n.k, onclick: function () { form(id, { b: b.id, n: n }); } }, 'Change'), h('button', { type: 'button', class: 'linkish small', 'aria-label': (n.own ? 'Delete ' : 'Leave out ') + n.k, onclick: function () { drop(id, b, n); U.route(); } }, n.own ? 'Delete' : 'Leave out'))]; }
    U.add(F.box, [pick(F, id), h('div', { class: 'row' }, was && !editing ? all : null, h('button', { class: 'btn', 'aria-pressed': String(editing), onclick: function () { editing = !editing; U.route(); } }, U.icon('pen', 18), editing ? 'Finish editing' : 'Edit this map'), editing ? h('button', { class: 'btn', onclick: function () { form(id, { b: '+' }); } }, 'Add a branch') : null,
      editing && was && ((P.a || []).length || (P.x || []).length) ? h('button', { class: 'btn', onclick: function () { U.confirm('Restore the original map?', 'Your own entries of this map will be deleted and the entries that you left out will return.', 'Restore the map', function () { delete P.a; delete P.x; J.save(true); U.route(); }, true); } }, 'Restore the original') : null,
      editing && !was ? h('button', { class: 'btn bad', onclick: function () { U.confirm('Delete this map?', '“' + P.t + '” and its entries will be deleted from this record.', 'Delete the map', function () { delete J.S().mmaps[id]; J.S().vis.mm = ''; editing = false; J.save(true); F.go(''); }, true); } }, 'Delete the map') : null),
      D.el, M.b.length ? null : h('p', { class: 'muted' }, 'This map is still empty. Choose “Edit this map” and add the first branch.'),
      h('div', { class: 'row' }, h('a', { class: 'btn primary', href: '#' + ID + '-memorise-' + id }, 'Cover the answers'), h('a', { class: 'btn', href: '#' + ID + '-practise-' + id }, 'Rebuild it'), h('a', { class: 'btn', href: '#' + ID + '-examine-' + id }, 'Write it from memory'), was ? h('a', { class: 'btn', href: '#learn-' + id }, 'Read the topic') : null, J.vault.button('mm', id)),
      U.fold('Take the map with you', h('div', { class: 'stack' }, h('p', null, 'The file holds the map as you see it, with your own entries marked and without the entries that you left out.'), h('div', { class: 'row' }, h('button', { class: 'btn', onclick: function () { picture(M); } }, 'Save as a picture'), h('button', { class: 'btn', onclick: function () { J.download(name(M) + '.txt', outline(M), 'text/plain'); } }, 'Save as an outline'), h('button', { class: 'btn', onclick: function () { D.all(true); setTimeout(function () { U.print('Mind map: ' + M.t); }, 80); } }, 'Print or save as PDF')))),
      J.vault.note('mm', id)]);
  }
  function name(M) { return 'mind-map-' + M.t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50); }
  function drop(id, b, n) { var P = mine(id); if (n.own) P.a.splice(n.own - 1, 1); else (P.x = P.x || []).push(nid(b, n)); J.save(true); }
  function form(id, o) {
    var M = build(id), n = o.n, br = h('select', { class: 'input', onchange: function () { nw.hidden = br.value !== '+'; } }), nb = h('input', { class: 'input', maxlength: 40 }), nw = h('label', { class: 'field' }, 'Name of the new branch', nb), k = h('input', { class: 'input', maxlength: 80, value: n ? n.k : '' }), v = h('textarea', { class: 'input', rows: 3, maxlength: 400 }), say = h('p', { class: 'small', role: 'alert' }), box; v.value = n ? n.v : '';
    var ks = M.b.map(function (b) { return [b.id, b.t]; }); Object.keys(KIND).forEach(function (z) { if (z !== 're' && !ks.some(function (y) { return y[0] === z; })) ks.push([z, KIND[z][0]]); }); ks.filter(function (z) { return z[0] !== 're' || o.b === 're'; }).concat([['+', 'A new branch']]).forEach(function (z) { br.appendChild(h('option', { value: z[0], selected: z[0] === o.b ? true : null }, z[1])); }); nw.hidden = o.b !== '+';
    box = U.modal(h('form', { class: 'stack', onsubmit: function (e) { e.preventDefault(); save(); } }, h('label', { class: 'field' }, 'Branch', br), nw, h('label', { class: 'field' }, 'Short entry, such as a date, a name or a term', k), h('label', { class: 'field' }, 'What belongs to it', v), say, h('div', { class: 'row' }, h('button', { class: 'btn primary', type: 'submit' }, n ? 'Save the change' : 'Add the entry'))), { label: n ? 'Change an entry' : 'Add to the map' });
    function save() {
      var b = br.value === '+' ? '+' + nb.value.trim() : br.value, a = k.value.trim(), t = v.value.trim(); if (b === '+') { say.textContent = 'Give the new branch a name.'; nb.focus(); return; } if (!a) { say.textContent = 'Write a short entry.'; k.focus(); return; }
      var P = mine(id); if (n) drop(id, { id: o.b }, n); P.a = P.a || []; if (M.b.some(function (z) { return z.id === b && z.n.some(function (y) { return y.k === a && y !== n; }); })) a += ' (2)'; P.a.push([b, a, t]); J.save(true); box.close(); U.route();
    }
  }
  function fresh(F) {
    var t = h('input', { class: 'input', maxlength: 80 }), c = h('textarea', { class: 'input', rows: 2, maxlength: 240 }), fl = h('select', { class: 'input' }, FL.map(function (f) { return h('option', { value: f }, J.field(f).long.replace(/^./, function (x) { return x.toUpperCase(); })); })), say = h('p', { class: 'small', role: 'alert' }), box;
    box = U.modal(h('form', { class: 'stack', onsubmit: function (e) { e.preventDefault(); var x = t.value.trim(); if (!x) { say.textContent = 'Give the map a title.'; t.focus(); return; } var n = 1; while (J.S().mmaps['own-' + n]) n++; J.S().mmaps['own-' + n] = { t: x, c: c.value.trim(), f: fl.value, a: [] }; J.S().vis.mm = 'own-' + n; J.save(true); editing = true; box.close(); F.go('own-' + n); } }, h('label', { class: 'field' }, 'Title', t), h('label', { class: 'field' }, 'Central theme in one sentence', c), h('label', { class: 'field' }, 'Field', fl), say, h('div', { class: 'row' }, h('button', { class: 'btn primary', type: 'submit' }, 'Make the map'))), { label: 'A map of your own' });
  }

  /* ---------- taking a map away ---------- */
  function foot(M) { var P = rec(M.id), own = (P.a || []).length; return J.BRAND.name + ', content edition ' + J.BRAND.edition + '.' + (M.own ? ' This map was made by the reader.' : own ? ' Entries marked with an asterisk were added by the reader.' : ''); }
  function outline(M) { return M.t + '\n' + M.c + '\n' + M.b.map(function (b) { return '\n' + b.t + '\n' + b.n.map(function (n) { return '  ' + (n.own && !M.own ? '* ' : '') + n.k + (n.v ? ': ' + n.v : ''); }).join('\n'); }).join('\n') + '\n\n' + foot(M) + '\n'; }
  function picture(M) {
    var c = document.createElement('canvas'), x = c.getContext('2d'), F = getComputedStyle(document.body).fontFamily, W = 1560, SW = 540, CW = 300, pad = 40, S = [[], []], load = [0, 0], INK = '#0B1E3A', BLUE = '#3770BF', LINE = '#8DC2FF';
    function font(s) { x.font = s + ' ' + F; }
    function wrap(t, w) { var o = [], l = ''; t.split(/\s+/).forEach(function (y) { if (l && x.measureText(l + ' ' + y).width > w) { o.push(l); l = y; } else l = l ? l + ' ' + y : y; }); if (l) o.push(l); return o; }
    M.b.forEach(function (b) { if (KIND[b.id]) load[KIND[b.id][2]] += b.n.length + 1; });
    M.b.forEach(function (b) { var s = KIND[b.id] ? KIND[b.id][2] : load[0] <= load[1] ? 0 : 1, B = { t: b.t, n: [], h: 40 }; if (!KIND[b.id]) load[s] += b.n.length + 1; b.n.forEach(function (n) { font('700 15px'); var k = wrap((n.own && !M.own ? '* ' : '') + n.k, SW - 24); font('400 15px'); var v = n.v ? wrap(n.v, SW - 24) : []; B.n.push([k, v]); B.h += (k.length + v.length) * 20 + 9; }); B.h += 14; S[s].push(B); });
    var H = Math.max.apply(null, [420].concat(S.map(function (l) { return l.reduce(function (a, b) { return a + b.h; }, 0); }))) + pad * 2 + 40; c.width = W * 2; c.height = H * 2; x.scale(2, 2); x.fillStyle = '#FFFFFF'; x.fillRect(0, 0, W, H); x.textBaseline = 'top';
    font('800 25px'); var ct = wrap(M.t, CW - 40); font('400 15px'); var cc = wrap(M.c, CW - 40), ch = ct.length * 30 + cc.length * 21 + 56, cx = (W - CW) / 2, cy = (H - 40 - ch) / 2;
    S.forEach(function (l, s) { var hh = l.reduce(function (a, b) { return a + b.h; }, 0), y = (H - 40 - hh) / 2, X = s ? W - pad - SW : pad; l.forEach(function (b, i) {
      var y0 = cy + ch * (i + 1) / (l.length + 1), x0 = s ? cx + CW : cx, x1 = s ? X : X + SW, y1 = y + 15; x.strokeStyle = LINE; x.lineWidth = 3; x.beginPath(); x.moveTo(x0, y0); x.bezierCurveTo((x0 + x1) / 2, y0, (x0 + x1) / 2, y1, x1, y1); x.stroke();
      x.fillStyle = BLUE; x.fillRect(X, y, SW, 30); x.fillStyle = '#FFFFFF'; font('700 16px'); x.fillText(b.t, X + 12, y + 7); y += 40; b.n.forEach(function (n) { x.fillStyle = INK; font('700 15px'); n[0].forEach(function (t) { x.fillText(t, X + 12, y); y += 20; }); x.fillStyle = '#33475F'; font('400 15px'); n[1].forEach(function (t) { x.fillText(t, X + 12, y); y += 20; }); y += 9; }); y += 14; }); });
    x.fillStyle = '#F3F6FF'; x.strokeStyle = BLUE; x.lineWidth = 4; x.beginPath(); if (x.roundRect) x.roundRect(cx, cy, CW, ch, 26); else x.rect(cx, cy, CW, ch); x.fill(); x.stroke(); var yy = cy + 24; x.fillStyle = INK; font('800 25px'); ct.forEach(function (t) { x.fillText(t, cx + 20, yy); yy += 30; }); yy += 8; font('400 15px'); cc.forEach(function (t) { x.fillText(t, cx + 20, yy); yy += 21; });
    x.fillStyle = '#455873'; font('400 13px'); x.fillText(foot(M), pad, H - 34);
    c.toBlob(function (b) { if (b) J.download(name(M) + '.png', b, 'image/png'); else U.toast('The picture could not be made on this device'); }, 'image/png');
  }

  /* ---------- memorise ---------- */
  function memorise(F) {
    var id = current(F), M = build(id), P = rec(id), V = J.S().vis, what = V.mmc || 'v', only = false, box = h('div', { class: 'stack' }); if (!M) return explore(F);
    U.add(F.box, [pick(F, id), h('div', { class: 'row filters' }, U.seg([['v', 'Cover the explanations'], ['k', 'Cover the names and dates']], what, function (v) { what = V.mmc = v; J.save(); show(); }, 'What is covered'), (P.w || []).length ? h('label', { class: 'check' }, h('input', { type: 'checkbox', onchange: function (e) { only = e.currentTarget.checked; show(); } }), 'Only what was missed last time (' + P.w.length + ')') : null), box]); show();
    function show() {
      box.innerHTML = ''; var word = {}, t0 = Date.now(), say = h('p', { class: 'small', role: 'status' }), D, all = 0;
      D = draw(M, { shut: true, node: function (b, n) {
        var i = nid(b, n), skip = !n.v || b.k === 're' || (only && P.w.indexOf(i) < 0), c = what === 'v' ? n.v : n.k; if (skip) return plain(b, n); all++;
        var t = h('button', { type: 'button', class: 'hw', 'aria-label': what === 'v' ? 'Uncover what belongs to ' + n.k : 'Uncover the name or date', onclick: function () { word[i] = word[i] == null ? 1 : word[i] ? 0 : 1; t.className = 'hw on' + (word[i] ? '' : ' miss'); t.setAttribute('aria-label', c + (word[i] ? ', known. Press again if you had not known it.' : ', missed')); tell(); } }, c);
        return what === 'v' ? [h('b', null, n.k), t] : [h('b', null, t), h('span', null, n.v)];
      } });
      if (only) D.all(true);
      function tell() { var k = Object.keys(word), g = k.filter(function (z) { return word[z]; }).length; say.textContent = k.length + ' of ' + all + ' uncovered, ' + g + ' known, ' + (k.length - g) + ' missed.'; }
      function record(e) {
        var k = Object.keys(word), miss = k.filter(function (z) { return !word[z]; }), ok; if (k.length < Math.min(6, all)) { say.textContent = 'Uncover at least ' + Math.min(6, all) + ' entries first, and say each one before you touch it.'; return; }
        ok = miss.length <= k.length / 5; MEM.put('mm:' + id, ok ? 2 : 0, T.fact, (Date.now() - t0) / 1000, M.u); var m = mine(id); m.w = (m.w || []).filter(function (z) { return word[z] == null; }).concat(miss); P = m; J.save(true); e.currentTarget.disabled = true; [].forEach.call(D.el.querySelectorAll('.hw'), function (b) { b.disabled = true; });
        say.textContent = 'Recorded: ' + (k.length - miss.length) + ' of ' + k.length + ' entries known. ' + (ok ? MEM.next('mm:' + id) : 'The map counts as recalled when four of five entries are known, so it will be asked again tomorrow.');
      }
      U.add(box, [h('p', { class: 'muted' }, 'Open a branch, say each covered part, then touch it. Touch it a second time if you had not known it.'), D.el, say, h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: record }, 'Record this map'), h('button', { class: 'btn', onclick: show }, 'Begin again'))]);
    }
  }

  /* ---------- practise: entries are missing ---------- */
  var LV = ['Explanations are missing', 'Names and dates are missing', 'Whole entries are missing'];
  function practise(F) {
    var id = current(F), M = build(id), box = h('div', { class: 'stack' }); if (!M) return explore(F); U.add(F.box, [pick(F, id, U.levelPick('mind', LV, function () { play(); })), box]); play();
    function play() {
      box.innerHTML = ''; var lv = U.levelOf('mind', 3), L = [], gap = {}, got = {}, act = '', pool, D, foot = h('div', { class: 'stack' }), chips = h('div', { class: 'fill-pool', role: 'group', 'aria-label': 'What has to be placed' }), helped = false, t0 = Date.now(), order = [];
      every(M, function (b, n) { if (n.v && (lv === 3 || lv === 2 ? n.k.length < 60 : n.v.length < 110)) L.push([b, n]); }); L = mix(L).slice(0, lv === 3 ? 8 : lv === 2 ? 7 : 6); if (L.length < 3) { box.appendChild(U.empty('This map is too small to be taken apart', 'Add more entries to it first.')); return; }
      L.forEach(function (z) { gap[nid(z[0], z[1])] = z; }); every(M, function (b, n) { if (gap[nid(b, n)]) order.push(nid(b, n)); }); act = order[0];
      function face(z) { return lv === 1 ? z[1].v : lv === 2 ? z[1].k : z[1].k + ': ' + z[1].v; }
      pool = L.map(face); if (lv > 1) { var more = []; mix(topics().filter(function (t) { return t.id !== id && (J.fieldOf(t.u, t.id) || {}).id === M.f; })).slice(0, 4).forEach(function (t) { every(parse(t.id), function (b, n) { if (b.k !== 're' && L.some(function (z) { return z[0].k === b.k; }) && n.v) more.push(face([b, n])); }); }); more = mix(more.filter(function (t) { return pool.indexOf(t) < 0; })); pool = pool.concat(more.slice(0, lv === 2 ? 2 : 1)); } pool = mix(pool);
      D = draw(M, { fixed: true, node: function (b, n) { return gap[nid(b, n)] ? inner(nid(b, n)) : plain(b, n); } }); U.add(box, [h('p', { class: 'muted' }, lv === 3 ? 'Eight entries have been taken out. Put each of them on the branch to which it belongs. One entry comes from another map.' : lv === 2 ? 'Choose a place in the map, then the name or date that belongs there. Two of them come from other maps.' : 'Choose a place in the map, then the explanation that belongs there.'), D.el, chips, foot]); paint();
      function inner(i) {
        var z = gap[i], s = h('button', { type: 'button', class: 'mm-slot' + (got[i] ? ' has' : '') + (i === act ? ' act' : ''), 'aria-label': (got[i] ? 'Placed here: ' + got[i] + '. Press to take it back.' : 'Empty place on the branch ' + z[0].t + (lv === 1 ? ' for ' + z[1].k : '')) + (i === act ? ' Selected.' : ''), onclick: function () { got[i] = null; act = i; paint(); } }, got[i] || (i === act ? 'Selected place' : 'Empty place'));
        return lv === 1 ? [h('b', null, z[1].k), s] : lv === 2 ? [h('b', null, s), h('span', null, z[1].v)] : [s];
      }
      function paint(focus) {
        order.forEach(function (i) { D.cells[i].innerHTML = ''; U.add(D.cells[i], inner(i)); }); D.lines(); chips.innerHTML = '';
        pool.forEach(function (t) { var used = order.some(function (i) { return got[i] === t; }); chips.appendChild(h('button', { type: 'button', disabled: used, onclick: function () { got[act] = t; act = order.filter(function (i) { return !got[i]; })[0] || act; paint(1); } }, t)); });
        foot.innerHTML = ''; U.add(foot, [h('div', { class: 'row' }, h('button', { class: 'btn primary', disabled: order.some(function (i) { return !got[i]; }), onclick: check }, 'Check'), helped ? null : h('button', { class: 'btn', onclick: hint }, 'Place one for me'))]); if (focus) { var e = chips.querySelector('button:not([disabled])') || foot.querySelector('.btn'); if (e) e.focus({ preventScroll: true }); }
      }
      function hint() { helped = true; order.forEach(function (i) { if (got[i] === face(gap[act])) got[i] = null; }); got[act] = face(gap[act]); act = order.filter(function (i) { return !got[i]; })[0] || act; paint(); }
      function right(i) { if (lv < 3) return got[i] === face(gap[i]); return order.some(function (j) { return gap[j][0].id === gap[i][0].id && got[i] === face(gap[j]); }); }
      function check() {
        var ok = 0, miss = []; order.forEach(function (i) { var r = right(i), z = gap[i], c = D.cells[i]; if (r) ok++; else miss.push(i); c.className += r ? ' okk' : ' nok'; c.innerHTML = ''; U.add(c, [h('b', null, z[1].k), h('span', null, z[1].v), r ? null : h('s', { class: 'small' }, got[i])]); }); D.lines(); chips.remove(); foot.innerHTML = '';
        var whole = ok === order.length, note = U.levelStep('mind', 3, whole, helped); MEM.put('mm:' + id, whole ? helped ? 1 : 2 : 0, T.fact, (Date.now() - t0) / 1000, M.u); if (miss.length && lv < 3) { var m = mine(id); m.w = (m.w || []).filter(function (z) { return miss.indexOf(z) < 0; }).concat(miss); } J.labResult('mind-map', ok, order.length, M.u, Math.max(1, Math.round((Date.now() - t0) / 60000))); J.save(true); U.sound(whole ? 'good' : 'bad');
        U.add(foot, [h('div', { class: 'explain' + (whole ? '' : ' no') }, h('p', { class: 'verdict' }, whole ? helped ? 'Rebuilt, with help' : 'Rebuilt' : ok + ' of ' + order.length + ' in the right place'), whole ? null : h('p', null, 'The map now shows the right entry in every place, and what you had put there is struck through.'), h('p', { class: 'small' }, note || MEM.next('mm:' + id))), h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: play }, 'Other entries'), h('a', { class: 'btn', href: '#' + ID + '-explore-' + id }, 'Open the whole map'))]); foot.querySelector('.btn').focus({ preventScroll: true });
      }
    }
  }

  /* ---------- examine: the map is written from memory ---------- */
  var STOP = {}; 'with from that this into were their there which when what have been also other over under after before between against about them they than then only most more some such until while where through first last'.split(' ').forEach(function (w) { STOP[w] = 1; });
  function norm(t) { return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim(); }
  function words(t) { return norm(t).split(' ').filter(function (w) { return /^\d{3,}$/.test(w) || (w.length > 3 && !STOP[w]); }); }
  function near(a, b) { if (a === b) return true; if (/^\d/.test(a) || a.length < 6 || Math.abs(a.length - b.length) > 2) return false; var m = a.length > 8 ? 2 : 1, p = [], i, j; for (j = 0; j <= b.length; j++) p[j] = j; for (i = 1; i <= a.length; i++) { var d = p[0]; p[0] = i; for (j = 1; j <= b.length; j++) { var t = p[j]; p[j] = Math.min(p[j] + 1, p[j - 1] + 1, d + (a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1)); d = t; } } return p[b.length] <= m; }
  function found(n, W) { function part(t) { var l = words(t); return l.length ? l.filter(function (w) { return W.some(function (x) { return near(w, x); }); }).length / l.length : 0; } return part(n.k) >= 0.5 || part(n.v) >= 0.6; }
  J.mindFound = function (n, text) { return found(n, words(text)); };
  function examine(F) {
    var id = current(F), M = build(id), box = h('div', { class: 'stack' }), P = rec(id); if (!M) return explore(F); U.add(F.box, [pick(F, id), box]); var tx = h('textarea', { class: 'input', rows: 12, 'aria-label': 'What you remember of the map', placeholder: 'One entry on each line' }), t0 = Date.now(), n = count(M);
    U.add(box, [h('section', { class: 'mm-solo f-' + M.f }, h('h2', null, M.t), h('p', null, M.c)), h('p', null, 'Write down everything that belongs to this theme: ' + U.list(M.b.filter(function (b) { return b.k !== 're'; }).map(function (b) { return b.t.toLowerCase(); })) + '. The map holds ' + n + ' entries, and names, dates and catchwords are enough.'), tx, h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: compare }, 'Compare with the map'))]);
    function compare() {
      if (words(tx.value).length < 3) { U.toast('Write a few entries first'); tx.focus(); return; } var W = words(tx.value), got = {}, tot = 0, D, say = h('p', { role: 'status' }), sec = (Date.now() - t0) / 1000; box.innerHTML = '';
      D = draw(M, { fixed: true, node: function (b, z) { if (b.k === 're') return plain(b, z); var i = nid(b, z); tot++; got[i] = found(z, W) ? 1 : 0; return [h('button', { type: 'button', class: 'mm-mark', 'aria-pressed': String(!!got[i]), onclick: function (e) { got[i] = got[i] ? 0 : 1; e.currentTarget.setAttribute('aria-pressed', String(!!got[i])); D.cells[i].classList.toggle('okk', !!got[i]); D.cells[i].classList.toggle('off', !got[i]); tell(); } }, h('b', null, z.k), h('span', null, z.v))]; } });
      Object.keys(got).forEach(function (i) { D.cells[i].classList.add(got[i] ? 'okk' : 'off'); });
      function good() { return Object.keys(got).filter(function (i) { return got[i]; }).length; }
      function tell() { say.textContent = good() + ' of ' + tot + ' entries were found in your text.'; }
      function record(e) { var g = good(), ok = g >= tot * 0.6; MEM.put('mm:' + id, ok ? 2 : 0, T.fact, sec, M.u); var m = mine(id); m.w = Object.keys(got).filter(function (i) { return !got[i]; }); m.r = [J.date.num(), g, tot]; J.labResult('mind-map-recall', g, tot, M.u, Math.max(1, Math.round(sec / 60))); J.save(true); e.currentTarget.disabled = true; say.textContent = 'Recorded: ' + g + ' of ' + tot + '. ' + (ok ? MEM.next('mm:' + id) : 'A map counts as recalled when three of five entries are written down without help.'); }
      tell(); var last = P.r; U.add(box, [h('p', null, 'What you wrote has been looked up in the map. The search recognises names, dates and catchwords, so correct it where it is wrong: touch an entry to change its mark.'), last ? h('p', { class: 'small muted' }, 'Last time you found ' + last[1] + ' of ' + last[2] + ' entries.') : null, say, D.el, h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: record }, 'Record the result'), h('button', { class: 'btn', onclick: U.route }, 'Write it again')), U.fold('Your text', h('p', { class: 'mm-own' }, tx.value))]); say.scrollIntoView({ block: 'nearest' });
    }
  }

  /* ---------- revise ---------- */
  J.CARDS.mm = function (id) {
    var M = build(id), P = rec(id), L = [], w, z; if (!M) return null; every(M, function (b, n) { if (n.v && b.k !== 're') L.push([b, n]); }); w = L.filter(function (x) { return (P.w || []).indexOf(nid(x[0], x[1])) >= 0; }); z = mix(w.length ? w : L)[0]; if (!z) return null;
    return { id: 'mm:' + id, type: T.fact, unit: M.u, field: M.f, ask: 'What belongs to “' + z[1].k + '”?', sub: 'Map: ' + M.t + '. Branch: ' + z[0].t.charAt(0).toLowerCase() + z[0].t.slice(1) + '.', hints: ['The answer begins like this: “' + z[1].v.split(' ').slice(0, 2).join(' ') + ' …”'], say: z[1].k + ': ' + z[1].v, more: h('a', { href: '#' + ID + '-explore-' + id }, 'Open the map'), after: function (r) { var m = mine(id), i = nid(z[0], z[1]); m.w = (m.w || []).filter(function (y) { return y !== i; }); if (!r) m.w.push(i); } };
  };
  function revise(F) {
    var S = J.S(), weak = MEM.weak('mm:').map(function (k) { return k.slice(3); }).filter(build), miss = Object.keys(S.mmaps).filter(function (k) { return (S.mmaps[k].w || []).length && build(k); });
    if (F.arg === 'entries') { var L = []; miss.forEach(function (k) { for (var i = 0; i < Math.min(3, S.mmaps[k].w.length); i++) L.push(k); }); U.recallRun(F.box, mix(L).slice(0, 12).map(function (k) { return function () { return MEM.card('mm:' + k); }; }), { title: 'Missed entries', back: function () { F.go(''); }, noneT: 'No entry is waiting', none: 'Entries that you miss in a map are collected here.' }); return; }
    if (!weak.length && !miss.length) { F.box.appendChild(U.empty('No map is waiting to be revised', 'A map comes here when it could not be rebuilt, or when the interval since its last recall has passed.', h('a', { class: 'btn primary', href: '#' + ID + '-memorise' }, 'Cover the answers of a map'))); return; }
    var n = miss.reduce(function (s, k) { return s + S.mmaps[k].w.length; }, 0);
    U.add(F.box, [n ? h('section', { class: 'card' }, h('h2', null, U.n(n, 'entry', 'entries') + ' missed in ' + U.n(miss.length, 'map')), h('p', null, 'They are asked one by one, from different maps, until each has been recalled.'), h('div', { class: 'row' }, h('a', { class: 'btn primary', href: '#' + ID + '-revise-entries' }, 'Recall the missed entries'))) : null,
      weak.length ? h('section', { class: 'stack' }, h('h2', null, 'Maps to be rebuilt'), h('ul', { class: 'linklist' }, weak.map(function (k) { var M = build(k); return h('li', null, h('a', { href: '#' + ID + '-practise-' + k }, M.t), MEM.pill('mm:' + k)); }))) : null]);
  }

  J.V[ID] = function (root, param) { var F = U.studio(root, ID, param); if (F.mode !== 'explore') editing = false; ({ explore: explore, memorise: memorise, practise: practise, examine: examine, revise: revise })[F.mode](F); };
})(window.JRF);
