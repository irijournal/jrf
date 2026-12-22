/* Previous-year questions. No official paper is supplied: the reader imports papers, and every count on this screen is taken
   from what has been imported. Year labels come from the import and are never guessed. */
(function (J) {
  'use strict';
  var U = J.UI, h = U.h, G = J.G, QZ = J.QZ;
  var STOP = {}; ('the a an of in on at to for and or is are was were be by with as from which who whom what when where why how this that these those it its into than then their there his her he she they them following given below above choose correct answer option options code codes list match statement statements assertion reason true false both only not all none one two three four order chronological arrange using identify select most likely about has have had been also would could should between during after before under over among such').split(' ').forEach(function (w) { STOP[w] = 1; });
  function toks(s) { return (String(s).toLowerCase().match(/[a-z\u00C0-\u024F][a-z\u00C0-\u024F\-']{2,}|\d{3,4}/g) || []).filter(function (w) { return !STOP[w]; }); }
  function tset(s) { var o = {}; toks(s).forEach(function (w) { o[w] = 1; }); return o; }
  function jac(a, b) { var i = 0, n = 0, k; for (k in a) { n++; if (b[k]) i++; } for (k in b) if (!a[k]) n++; return n ? i / n : 0; }
  function full(p) { return p.q + ' ' + (p.o || []).join(' '); }

  /* ---------- vocabulary for unit tags and themes, drawn from the notes and fact tables ---------- */
  var VOC = null, ENT = null;
  function buildVocab() {
    VOC = {}; ENT = {};
    function addW(text, u, w) { toks(text).forEach(function (t) { var m = VOC[t] || (VOC[t] = {}); m[u] = (m[u] || 0) + w; }); }
    function addE(name, u) { var k = name.toLowerCase().replace(/\s*\(.*?\)\s*/g, ' ').trim(); if (k.length > 3 && !STOP[k]) ENT[k] = u; }
    J.topics.forEach(function (t) {
      addW(t.t, t.u, 2);
      (t.p || []).forEach(function (p) { (p.match(/\*\*(.+?)\*\*/g) || []).forEach(function (b) { addW(b, t.u, 3); addE(b.replace(/\*\*/g, ''), t.u); }); addW(p, t.u, 0.4); });
    });
    J.pairs.forEach(function (p) { p.items.forEach(function (it) { addW(it[0], p.u, 2); if (!p.year) addW(it[1], p.u, 1); addE(it[0], p.u); if (!p.year && it[1].length < 40) addE(it[1], p.u); }); });
    J.dyn.forEach(function (d) { addE(d.name, d.u); d.kings.forEach(function (k) { addW(k.n, d.u, 2); addE(k.n, d.u); }); });
    J.events.forEach(function (e) { addW(e.t, e.u, 1); });
    J.places.forEach(function (p) { addE(p.n, (J.layers.filter(function (l) { return l.id === p.layer; })[0] || {}).unit || 'H1'); });
    J.historians.forEach(function (x) { addE(x.n, 'H10'); });
  }
  J.pyqTag = function (text) {
    if (!VOC) buildVocab(); var sc = {};
    toks(text).forEach(function (t) { var m = VOC[t]; if (!m) return; var tot = 0, k; for (k in m) tot += m[k]; for (k in m) sc[k] = (sc[k] || 0) + m[k] / Math.sqrt(tot); });
    var best = null, bv = 0; for (var u in sc) if (sc[u] > bv) { bv = sc[u]; best = u; } return bv >= 0.8 ? best : '';
  };
  function entities(text) {
    if (!ENT) buildVocab();
    var low = ' ' + String(text).toLowerCase().replace(/[^a-z0-9\u00C0-\u024F\s\-']/g, ' ').replace(/\s+/g, ' ') + ' ', out = [];
    for (var e in ENT) if (low.indexOf(' ' + e + ' ') >= 0) out.push(e); return out;
  }
  J.pyqEntities = entities; J.entityMap = function () { if (!ENT) buildVocab(); return ENT; };
  /* Historians are matched on the full name, or on a surname that belongs to one historian only and is not an ordinary word */
  var SUR = null;
  function historians(text) {
    if (!SUR) { SUR = {}; var n = {}; J.historians.forEach(function (x) { var s = x.n.replace(/\(.*?\)/g, '').trim().split(/[\s,]+/).pop().toLowerCase(); n[s] = (n[s] || 0) + 1; SUR[s] = x; }); for (var k in n) if (n[k] > 1 || k.length < 4 || /^(singh|smith|chandra|mill|white|black|green|grey|bloch|sharma|habib|marx|guha|sarkar|roy)$/.test(k)) delete SUR[k]; }
    var low = ' ' + text.toLowerCase().replace(/[^a-z\u00C0-\u024F\s]/g, ' ').replace(/\s+/g, ' ') + ' ', out = {};
    J.historians.forEach(function (x) { if (low.indexOf(' ' + x.n.toLowerCase().replace(/\(.*?\)/g, '').replace(/[^a-z\u00C0-\u024F\s]/g, ' ').replace(/\s+/g, ' ').trim() + ' ') >= 0) out[x.id] = x; });
    toks(text).forEach(function (w) { if (SUR[w]) out[SUR[w].id] = SUR[w]; }); return Object.keys(out).map(function (k) { return out[k]; });
  }
  /* The format of an imported question, read from its wording */
  function format(p) {
    var t = p.q.toLowerCase();
    return /assertion|reason \(r\)/.test(t) ? 'ar' : /statement[\s-]*(i|1)\b[\s\S]*statement[\s-]*(ii|2)\b/.test(t) ? 's2' : /match[\s\S]{0,40}(list|the following)|list[\s-]*i\b/.test(t) ? 'mt' : /chronolog|arrange|sequence|earliest|in the order/.test(t) ? 'ch' : /which of the following statements|consider the following|\n\s*\(?[a-e]\)?[.):]/.test(t) ? 'st' : 'mcq';
  }

  /* ---------- parser ---------- */
  J.pyqParse = function (raw) {
    raw = String(raw || '').trim(); if (!raw) return [];
    if (raw.charAt(0) === '[') { try { return JSON.parse(raw).map(norm); } catch (e) { /* read it as text */ } }
    var year = '', out = [], cur = null;
    function flush() { if (cur && cur.q.trim()) out.push(norm(cur)); cur = null; }
    raw.split(/\r?\n/).forEach(function (line) {
      var l = line.trim(); if (!l) return;
      var ym = l.match(/^#+\s*(.+)$/); if (ym) { flush(); year = ym[1].trim(); return; }
      var am = l.match(/^(ans(wer)?|key|correct)\s*[:\-.]?\s*\(?([1-4a-dA-D])\)?/i); if (am && cur) { var c = am[3].toUpperCase(); cur.a = /[A-D]/.test(c) ? 'ABCD'.indexOf(c) : +c - 1; return; }
      var om = l.match(/^\(?([1-4]|[A-Da-d])[\).:]\s+(.+)$/);
      if (om && cur && !/^\d+\.\s/.test(l)) {
        var style = /[1-4]/.test(om[1]) ? 'N' : 'L';
        if (style === 'N' && cur.ostyle === 'L') { cur.q += '\n' + cur.o.map(function (o, k) { return 'ABCDEF'.charAt(k) + '. ' + o; }).join('\n'); cur.o = []; }
        if (cur.o.length >= 4 && style === cur.ostyle) { cur.o[3] += ' ' + l; return; }
        cur.ostyle = style;
        var inline = om[2].split(/\s+\(([2-4]|[B-Db-d])\)\s+/);
        if (inline.length > 1) { cur.o.push(inline[0]); for (var i = 2; i < inline.length; i += 2) cur.o.push(inline[i]); } else cur.o.push(om[2]);
        return;
      }
      var inl = l.match(/^\(1\)\s+(.+?)\s+\(2\)\s+(.+?)\s+\(3\)\s+(.+?)\s+\(4\)\s+(.+)$/); if (inl && cur) { cur.o = [inl[1], inl[2], inl[3], inl[4]]; return; }
      var qm = l.match(/^(q\.?\s*)?(\d{1,3})[\).:]\s+(.+)$/i); if (qm) { flush(); cur = { y: year, q: qm[3], o: [], a: null }; return; }
      if (!cur) cur = { y: year, q: l, o: [], a: null }; else if (cur.o.length) cur.o[cur.o.length - 1] += ' ' + l; else cur.q += '\n' + l;
    });
    flush(); return out;
  };
  function norm(x) {
    var y = String(x.y || x.year || '').trim(), yr = (y.match(/(19|20)\d{2}/) || [''])[0], a = x.a != null ? +x.a : x.answer != null ? +x.answer : null, o = (x.o || x.options || []).map(String);
    return { y: y || 'Undated', yr: yr ? +yr : 0, q: String(x.q || x.question || '').trim(), o: o, a: a != null && a >= 0 && a < o.length ? a : null, u: x.u || x.unit || '' };
  }

  /* ---------- what recurs ---------- */
  function live() { return J.S().pyq.map(function (p, i) { return p.gone ? null : { p: p, i: i }; }).filter(Boolean); }
  var memo = null, memoKey = '';
  function analyse() {
    var L = live(), key = J.S().pyq.length + '|' + L.length + '|' + L.map(function (x) { return x.p.u; }).join(''); if (memo && memoKey === key) return memo;
    var sets = L.map(function (x) { return tset(full(x.p)); }), par = L.map(function (_, i) { return i; }), i, j;
    function find(k) { while (par[k] !== k) { par[k] = par[par[k]]; k = par[k]; } return k; }
    for (i = 0; i < L.length; i++) for (j = i + 1; j < L.length; j++) if (L[i].p.y !== L[j].p.y && jac(sets[i], sets[j]) >= 0.5) par[find(j)] = find(i);
    var g = {}, theme = {}, hist = {}, fmt = {}, unit = {}, years = {};
    L.forEach(function (x, k) {
      var p = x.p, r = find(k); (g[r] = g[r] || []).push(x); years[p.y] = (years[p.y] || 0) + 1; var u = p.u || '?', f = format(p);
      (unit[u] = unit[u] || {})[p.y] = (unit[u][p.y] || 0) + 1; (fmt[f] = fmt[f] || {})[p.y] = (fmt[f][p.y] || 0) + 1;
      entities(full(p)).forEach(function (e) { var t = theme[e] || (theme[e] = { t: e, y: {}, l: [] }); t.y[p.y] = 1; t.l.push(x); });
      historians(full(p)).forEach(function (z) { var t = hist[z.id] || (hist[z.id] = { t: z.n, id: z.id, y: {}, l: [] }); t.y[p.y] = 1; t.l.push(x); });
    });
    function rank(o, min) { return Object.keys(o).map(function (k) { return o[k]; }).filter(function (t) { return t.l.length >= min; }).sort(function (a, b) { return Object.keys(b.y).length - Object.keys(a.y).length || b.l.length - a.l.length || (a.t < b.t ? -1 : 1); }); }
    memo = { L: L, years: years, ylist: Object.keys(years).sort(), unit: unit, fmt: fmt, repeats: Object.keys(g).map(function (k) { return g[k]; }).filter(function (x) { return x.length > 1; }).sort(function (a, b) { return b.length - a.length; }), themes: rank(theme, 2), historians: rank(hist, 1) };
    memoKey = key; return memo;
  }
  J.pyqAnalysis = analyse;
  var matchCache = {};
  J.pyqMatches = function (q) {
    var L = live(); if (!L.length || !q) return null; var key = q.id + '|' + L.length; if (matchCache[key]) return matchCache[key];
    var a = tset(full(q)), ea = entities(full(q)), out = {}; L.forEach(function (x) { var s = jac(a, tset(full(x.p))), sh = ea.length ? entities(full(x.p)).filter(function (e) { return ea.indexOf(e) >= 0; }).length : 0; if ((s >= 0.4 || sh >= 2) && 'y|' + x.i !== q.id) out[x.p.y] = Math.max(out[x.p.y] || 0, s); });
    return (matchCache[key] = Object.keys(out).map(function (y) { return { year: y, s: out[y] }; }));
  };

  /* Imported questions in the question engine. The number in an id is the position in the store, which never changes: a deleted entry leaves an empty place. */
  function playable(p) { return !p.gone && p.o.length >= 2; }
  J.pyqBank = function () { var out = []; J.S().pyq.forEach(function (p, i) { if (playable(p)) out.push(['y|' + i, p.u || 'H1', format(p)]); }); return out; };
  var baseGet = G.get;
  G.get = function (id) {
    if (id.indexOf('y|') !== 0) return baseGet(id);
    var p = J.S().pyq[+id.split('|')[1]]; if (!p || !playable(p)) return null;
    return { id: id, k: format(p), q: p.q, o: p.o, a: p.a, ex: p.a == null ? 'No answer key was imported with this question. Check it against the official key and enter the answer in the list of imported questions.' : p.ex || '', u: p.u || J.pyqTag(full(p)) || 'H1', src: 'Imported by you, ' + p.y, topic: p.tp || '' };
  };

  /* ---------- the screen ---------- */
  J.V.pyq = function (root, param) {
    var S = J.S(), A = analyse(), N = A.L.length;
    root.appendChild(U.pageHead('Previous-year questions', 'Import the official papers you hold and study what recurs in them: units, themes, historians and formats, year by year.'));
    if (!N) root.appendChild(U.empty('No previous-year question has been added yet', 'Import an official examination paper to begin analysing recurring themes. Papers and answer keys are published by the National Testing Agency; none is supplied with this platform, and no year is ever attributed to a question that you have not imported.', h('a', { class: 'btn', href: J.BRAND.links.nta, target: '_blank', rel: 'noopener' }, 'Open the official website')));
    else {
      var pl = A.L.filter(function (x) { return playable(x.p); }), keyless = pl.filter(function (x) { return x.p.a == null; }).length;
      root.appendChild(h('section', { class: 'card hero' }, h('p', { class: 'what' }, U.n(N, 'question') + ' from ' + U.n(A.ylist.length, 'paper')), h('p', null, A.repeats.length ? U.n(A.repeats.length, 'question') + ' ' + (A.repeats.length === 1 ? 'has' : 'have') + ' appeared in closely similar wording in more than one paper.' : A.ylist.length > 1 ? 'No question has been repeated in closely similar wording, so recurring themes are the better guide.' : 'Add a second paper to see what recurs between them.'), keyless ? h('p', { class: 'small' }, U.n(keyless, 'question') + ' ' + (keyless === 1 ? 'has' : 'have') + ' no answer key and ' + (keyless === 1 ? 'is' : 'are') + ' left out of every score.') : null,
        h('div', { class: 'row' }, h('button', { class: 'btn herb big', disabled: !pl.length, onclick: function () { run(pl, 'Previous-year questions', 'n20'); } }, 'Practise ' + Math.min(20, pl.length) + ' questions'), h('button', { class: 'btn', disabled: !pl.length, onclick: function () { J.startQuiz({ ids: J.shuffle(pl, J.rng(Date.now())).slice(0, 50).map(id), title: 'Previous-year questions, timed', mode: 'test' }); } }, 'Timed set'))));
      if (N < 100) root.appendChild(U.notice('', 'These figures describe only the ' + U.n(N, 'question') + ' imported so far. With few papers, a theme may recur by chance, and an absent theme may simply not have been imported.'));
      U.add(root, [themes(A), distribution(A), repeats(A)]);
    }
    root.appendChild(importer()); if (N) root.appendChild(manage(A));
    if (param === 'import') { var t = document.getElementById('pyq-input'); if (t) setTimeout(function () { t.scrollIntoView({ block: 'center' }); t.focus(); }, 50); }

    function id(x) { return 'y|' + x.i; }
    function run(l, title) { J.startQuiz({ ids: QZ.order(J.shuffle(l, J.rng(Date.now())).slice(0, 20).map(id), 'interleaved'), title: title }); }
    function cap(t) { return t.replace(/(^|[\s-])([a-z\u00E0-\u024F])/g, function (_, a, b) { return a + b.toUpperCase(); }).replace(/\b(Of|The|And|In)\b/g, function (w) { return w.toLowerCase(); }).replace(/^./, function (c) { return c.toUpperCase(); }); }

    /* theme explorer: choose a theme or historian and read every question on it, by year */
    function themes(A) {
      var kind = 'themes', text = '', box = h('div', { class: 'stack' }), more = 12;
      function draw() {
        box.innerHTML = ''; var l = A[kind].filter(function (t) { return !text || t.t.toLowerCase().indexOf(text.toLowerCase()) >= 0; });
        if (!l.length) { box.appendChild(h('p', { class: 'muted' }, kind === 'historians' ? 'No historian of the register is named in the imported questions.' : 'No name or term occurs in more than one imported question.')); return; }
        l.slice(0, more).forEach(function (t) {
          var ys = Object.keys(t.y).sort(), d = h('details', { class: 'fold' }, h('summary', null, h('span', null, kind === 'historians' ? t.t : cap(t.t), h('span', { class: 'small muted sub' }, ys.join(', '))), h('span', { class: 'pill' }, U.n(t.l.length, 'question'))), h('div', { class: 'in stack' }));
          d.addEventListener('toggle', function () { var b = d.querySelector('.in'); if (!d.open || b.children.length) return; var fm = {}; t.l.forEach(function (x) { fm[format(x.p)] = 1; }); U.add(b, [h('p', { class: 'small' }, Object.keys(fm).length > 1 ? 'Asked in ' + U.n(Object.keys(fm).length, 'format') + ': ' + U.list(Object.keys(fm).map(function (k) { return (G.KIND_NAME[k] || 'Single answer').toLowerCase(); })) + '.' : 'Always asked as ' + (G.KIND_NAME[Object.keys(fm)[0]] || 'single answer').toLowerCase() + '.'), t.l.slice().sort(function (a, b) { return a.p.y < b.p.y ? -1 : 1; }).map(line), h('div', { class: 'row' }, h('button', { class: 'btn small primary', disabled: !t.l.some(function (x) { return playable(x.p); }), onclick: function () { run(t.l.filter(function (x) { return playable(x.p); }), 'Theme: ' + (kind === 'historians' ? t.t : cap(t.t))); } }, 'Practise these questions'), kind === 'historians' ? h('a', { class: 'btn small', href: '#histo-' + t.id }, 'Open the profile') : null)]); });
          box.appendChild(d);
        });
        if (l.length > more) box.appendChild(h('button', { class: 'btn small', onclick: function () { more += 20; draw(); } }, 'Show more'));
      }
      var inp = h('input', { class: 'input', type: 'search', placeholder: 'For example, jagirdari', 'aria-label': 'Find a theme or historian', oninput: function () { text = inp.value; draw(); } }), sg = h('div'); function seg() { sg.innerHTML = ''; sg.appendChild(U.seg([['themes', 'Themes'], ['historians', 'Historians']], kind, function (v) { kind = v; more = 12; seg(); draw(); }, 'Recurrence by')); }
      seg(); draw(); return h('section', { class: 'stack' }, h('h2', null, 'What recurs'), h('p', { class: 'muted' }, 'Names and terms from the notes that occur in more than one imported question, with those found in the most papers first.'), h('div', { class: 'row filters' }, sg, inp), box);
    }
    function distribution(A) {
      function rows(o, name, order) { return Object.keys(o).sort(order).map(function (k) { var t = 0, c = A.ylist.map(function (y) { var v = o[k][y] || 0; t += v; return v || ''; }); return [name(k)].concat(c, [t]); }); }
      var uo = J.units.map(function (u) { return u.id; }).concat('?');
      return h('section', { class: 'stack' }, h('h2', null, 'Distribution by unit and format'), h('p', { class: 'muted small' }, 'Units are assigned from the wording of each question and can be corrected in the list below. Formats are read from the instructions in the stem.'),
        U.table(['Unit'].concat(A.ylist, ['Total']), rows(A.unit, function (k) { return k === '?' ? 'Not assigned' : J.unitLabel(k, 1); }, function (a, b) { return uo.indexOf(a) - uo.indexOf(b); })), U.table(['Format'].concat(A.ylist, ['Total']), rows(A.fmt, function (k) { return G.KIND_NAME[k] || 'Single answer'; }, function (a, b) { return a < b ? -1 : 1; })));
    }
    function repeats(A) {
      if (!A.repeats.length) return null;
      return h('section', { class: 'stack' }, h('h2', null, 'The same fact in different papers'), h('p', { class: 'muted small' }, 'Questions whose wording overlaps by half or more. Compare the versions to see how the same fact is examined in another form.'), A.repeats.slice(0, 40).map(function (g) { return U.fold(h('span', null, g[0].p.q.split('\n')[0].slice(0, 110), h('span', { class: 'small muted sub' }, g.map(function (x) { return x.p.y; }).join(', '))), h('div', { class: 'stack' }, g.map(line))); }));
    }
    function line(x) { return h('div', { class: 'pyqline' }, h('b', { class: 'small' }, x.p.y), h('p', { class: 'pre' }, x.p.q), x.p.o.length ? h('ol', { class: 'small optlist' }, x.p.o.map(function (o, k) { return h('li', { class: x.p.a === k ? 'key' : '' }, o, x.p.a === k ? h('span', { class: 'sr' }, ' (key)') : null); })) : null); }
    function importer() {
      var ta = h('textarea', { class: 'input mono', id: 'pyq-input', rows: '9', spellcheck: 'false', placeholder: '# 2023 June\n1. Text of the question\n(1) First option\n(2) Second option\n(3) Third option\n(4) Fourth option\nAnswer: 1' }), pre = h('div', { class: 'stack' }), btn;
      function read() {
        var n = J.pyqParse(ta.value), wo = n.filter(function (x) { return x.o.length >= 2; }).length, nk = n.filter(function (x) { return x.o.length >= 2 && x.a == null; }).length, und = n.filter(function (x) { return x.y === 'Undated'; }).length, dup = {}; S.pyq.forEach(function (p) { if (!p.gone) dup[p.y + '|' + p.q.slice(0, 80)] = 1; });
        var again = n.filter(function (x) { return dup[x.y + '|' + x.q.slice(0, 80)]; }).length; pre.innerHTML = ''; btn.disabled = !n.length; if (!n.length) return n;
        U.add(pre, [h('p', { role: 'status' }, U.n(n.length, 'question') + ' recognised, ' + wo + ' with options' + (nk ? ', ' + nk + ' without an answer' : '') + '.'), und ? U.notice('warn', 'No paper is named for ' + U.n(und, 'question') + '. Add a line such as \u201C# 2023 June\u201D above them, taken from the paper itself.') : null, again ? U.notice('', U.n(again, 'question') + ' already imported from the same paper will be left out.') : null, h('div', { class: 'small muted' }, 'First question as read: ' + n[0].q.slice(0, 160))]); return n;
      }
      ta.addEventListener('input', read);
      btn = h('button', { class: 'btn primary', disabled: true, onclick: function () {
        var dup = {}; S.pyq.forEach(function (p) { if (!p.gone) dup[p.y + '|' + p.q.slice(0, 80)] = 1; }); var add = read().filter(function (x) { return !dup[x.y + '|' + x.q.slice(0, 80)]; });
        if (!add.length) { U.toast('These questions have already been imported'); return; } add.forEach(function (x) { if (!x.u || !J.unit(x.u)) x.u = J.pyqTag(full(x)); S.pyq.push(x); }); J.save(true); U.toast(U.n(add.length, 'question') + ' imported'); U.route(); window.scrollTo(0, 0);
      } }, 'Import the questions');
      var file = h('input', { type: 'file', class: 'input', accept: '.txt,.json,.md,text/plain,application/json', onchange: function () { var f = file.files[0]; if (!f) return; f.text().then(function (t) { ta.value = t; read(); }); } });
      return h('section', { class: 'card', id: 'import' }, h('h2', null, 'Import a paper'), U.fold('How to prepare the text', h('div', { class: 'stack' }, h('p', null, 'Begin each paper with a heading line such as ', h('code', null, '# 2019 December'), ' or ', h('code', null, '# 2023 June Shift 1'), '. Number the questions, write the options as (1) to (4) or A) to D), and add the key as ', h('code', null, 'Answer: 2'), ' where you have checked it. A question without a key can be read and practised, but it is never scored.'), h('p', null, 'A JSON file is also accepted, as a list of entries of the form ', h('code', null, '{"y": "2022 December", "q": "text", "o": ["", "", "", ""], "a": 2}'), ', in which the options are counted from 0.'), h('p', { class: 'muted' }, 'Imported papers stay in this browser and in your own backup files. They are not published.'))), h('label', { class: 'field' }, 'Text of the paper', ta), h('label', { class: 'field' }, 'Or choose a text file', file), pre, h('div', { class: 'row' }, btn));
    }
    function manage(A) {
      var box = h('div', { class: 'stack' }), at = 0, btn = h('button', { class: 'btn small', onclick: more }, 'Show more');
      function row(x) {
        var p = x.p, us = h('select', { class: 'input', 'aria-label': 'Unit', onchange: function () { p.u = us.value; J.save(); } }, h('option', { value: '' }, 'Not assigned'), J.units.map(function (u) { return h('option', { value: u.id, selected: p.u === u.id ? true : null }, J.unitLabel(u, 1)); }));
        var ks = p.o.length ? h('select', { class: 'input', 'aria-label': 'Answer key', onchange: function () { p.a = ks.value === '' ? null : +ks.value; J.save(); } }, h('option', { value: '' }, 'No key'), p.o.map(function (o, k) { return h('option', { value: String(k), selected: p.a === k ? true : null }, '(' + (k + 1) + ') ' + o.slice(0, 40)); })) : null;
        var r = h('div', { class: 'pyqrow' }, h('div', null, h('b', { class: 'small' }, p.y), h('div', null, p.q.split('\n')[0].slice(0, 150))), h('div', { class: 'row' }, us, ks, h('button', { class: 'btn small ghost', onclick: function () { U.confirm('Delete this question?', 'Its text is removed from this browser. Your record of having answered it is kept.', 'Delete', function () { S.pyq[x.i] = { gone: 1, y: '', yr: 0, q: '', o: [], a: null, u: '' }; J.save(true); r.remove(); }, true); } }, 'Delete'))); return r;
      }
      function more() { A.L.slice(at, at + 20).forEach(function (x) { box.insertBefore(row(x), btn); }); at += 20; if (at >= A.L.length) btn.remove(); }
      box.appendChild(btn); var f = U.fold('Imported questions (' + N + ')', h('div', { class: 'stack' }, box, h('button', { class: 'btn small ghost', onclick: function () { U.confirm('Delete every imported question?', 'The text of all imported papers is removed from this browser. Progress elsewhere is not affected.', 'Delete all', function () { S.pyq = S.pyq.map(function () { return { gone: 1, y: '', yr: 0, q: '', o: [], a: null, u: '' }; }); J.save(true); U.route(); }, true); } }, 'Delete all imported questions'))); more(); return f;
    }
  };
})(window.JRF);
