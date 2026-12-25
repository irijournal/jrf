/* The timeline, the register of dynasties and rulers, and the glossary. */
(function (J) {
  'use strict';
  var U = J.UI, h = U.h, G = J.G;
  function yl(e) { return (e.approx ? 'c. ' : '') + G.fmtYear(e.y); }
  function ord(n) { var t = n % 100; return n + (t >= 11 && t <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th'); }
  /* 1800 belongs to the eighteenth century and 1801 to the nineteenth; before the common era the count runs backwards */
  function century(y) { return y < 0 ? -Math.ceil(-y / 100) : Math.ceil(y / 100); }
  function centuryName(c) { return ord(Math.abs(c)) + ' century ' + (c < 0 ? 'BCE' : 'CE'); }
  J.century = century; J.centuryName = centuryName; J.eventYear = yl;
  var KIND = [['', 'Every kind'], ['war', 'Wars, battles and treaties'], ['rule', 'Rulers and dynasties'], ['move', 'Movements and revolts'], ['law', 'Acts, settlements and administration'], ['idea', 'Religion, learning and the arts']];
  function kindOf(e) {
    var t = e.t; if (/Battle|War\b|war\b|captures|capture|sacks|raid|Treaty|annex|defeat|conquers|conquest|invasion|Persians|lose|campaign|sack|attack|repels|Indus$|takes /i.test(t)) return 'war';
    if (/movement|satyagraha|revolt|rebellion|uprising|mutiny|Hul|Ulgulan|March|Quit India|strike|Kisan|Pact|Congress|League|Swaraj|Rule Leagues/i.test(t)) return 'move';
    if (/Act\b|Commission|Settlement|system|Mission|Proclamation|Resolution|abolish|Abolition|jizya|Plan\b|Constitution|resolution|Policy|Emergency|Diwani|introduced|currency|Capital|railway/i.test(t)) return 'law';
    if (/Buddh|Mahavira|council|Aryabhat|Brahmagupta|composed|Composition|writes|temple|mosque|inscription|Guru|Khalsa|College|Samaj|Sabha|founds? the|book|Rajatarangini|History|Muqaddimah|statue|Darwaza|Taj|Char ?minar|Ibadat|Tauhid|Mahzar|Tulsidas|Adi Granth|Gazette|University|Universities|universities|Despatch|Minute|Orientalism|Naoroji|Vivekananda|New Science|Annales|decipher|Tagore/i.test(t) && !/founds the \w+ (dynasty|empire|kingdom)/.test(t)) return 'idea';
    return 'rule';
  }

  J.EVKINDS = KIND; J.kindOf = kindOf;

  /* ---------- timeline ---------- */
  J.V.timeline = function (root, param) {
    var S = J.S(), mode = /^(list|compare|story|test)$/.test(param) ? param : S.tlMode2 || 'list', f = S.tlF || (S.tlF = { u: '', k: '', z: 'century', x: '' });
    root.appendChild(U.pageHead('Timeline', U.num(J.events.length) + ' dated events of the syllabus and ' + (J.WORLD || []).length + ' from the wider world. Dates marked c. are approximate, and early dates follow the chronology used in the notes.'));
    root.appendChild(U.seg([['list', 'Read'], ['compare', 'Compare regions'], ['story', 'One at a time'], ['test', 'Recall the dates']], mode, function (m) { S.tlMode2 = m; J.save(); if (param) U.go('timeline'); else U.route(); }, 'View'));
    var hist = J.units.filter(function (u) { return u.paper === 2 && J.events.some(function (e) { return e.u === u.id; }); }), box = h('div', { class: 'stack loose' });
    function sel(label, list, key) { var s = h('select', { class: 'input', onchange: function () { f[key] = s.value; J.save(); draw(); } }, list.map(function (x) { return h('option', { value: x[0], selected: f[key] === x[0] ? true : null }, x[1]); })); return h('label', { class: 'field' }, label, s); }
    function events() { var q = f.x.trim().toLowerCase(); return J.events.filter(function (e) { return (!f.u || e.u === f.u) && (!f.k || kindOf(e) === f.k) && (!q || e.t.toLowerCase().indexOf(q) >= 0 || String(Math.abs(e.y)).indexOf(q) === 0); }); }
    if (mode !== 'compare') {
      var tx = h('input', { class: 'input', type: 'search', placeholder: 'A ruler, movement, historian or year', value: f.x, oninput: function () { f.x = tx.value; draw(); } });
      root.appendChild(h('div', { class: 'row filters' }, sel('Unit', [['', 'Every unit']].concat(hist.map(function (u) { return [u.id, J.unitLabel(u, 1)]; })), 'u'), sel('Kind of event', KIND, 'k'), mode === 'list' ? sel('Scale', [['century', 'Centuries'], ['decade', 'Decades'], ['year', 'Every event']], 'z') : null, h('label', { class: 'field' }, 'Search', tx)));
    }
    root.appendChild(box);
    function item(e, hide) { var y = h('span', { class: 'y' }, yl(e)); if (hide) { y = h('button', { class: 'y veil', 'aria-label': 'Show the date', onclick: function () { y.classList.remove('veil'); y.setAttribute('aria-label', yl(e)); } }, yl(e)); } return h('div', { class: 'tl-item' }, y, h('span', { class: 't' }, e.t, e.u ? h('a', { class: 'small', href: '#' + (J.CLASS.event(e) ? 'learn-' + J.CLASS.event(e) : 'unit-' + e.u) }, J.unitLabel(e.u, 0)) : null)); }
    function draw() {
      box.innerHTML = ''; var ev = events(); if (mode !== 'compare' && !ev.length) { box.appendChild(h('p', { class: 'muted' }, 'No event matches. Clear the search or choose another unit.')); return; }
      ({ list: list, compare: compare, story: story, test: test })[mode](ev);
    }
    function list(ev) {
      var g = {}, order = [];
      ev.forEach(function (e) { var k = f.z === 'decade' && Math.abs(e.y) >= 100 ? (e.y < 0 ? Math.ceil(-e.y / 10) * 10 + 's BCE' : Math.floor(e.y / 10) * 10 + 's') : e.y < -1000 ? 'Before 1000 BCE' : centuryName(century(e.y)); if (!g[k]) { g[k] = []; order.push(k); } g[k].push(e); });
      if (f.z === 'century' && !f.x) { box.appendChild(h('div', { class: 'stack' }, order.map(function (k) { return U.fold(h('span', null, k, h('span', { class: 'small muted sub' }, g[k].slice(0, 3).map(function (e) { return e.t; }).join('; ') + (g[k].length > 3 ? '; and ' + (g[k].length - 3) + ' more' : ''))), h('div', { class: 'tl' }, g[k].map(function (e) { return item(e); })), order.length < 4); }))); return; }
      box.appendChild(h('div', { class: 'tl' }, order.map(function (k) { return [h('h2', { class: 'tl-cent' }, k)].concat(g[k].map(function (e) { return item(e); })); })));
    }
    function compare() {
      var R = [['in', 'South Asia'], ['wa', 'West and Central Asia'], ['eu', 'Europe'], ['ea', 'East and South-East Asia'], ['af', 'Africa'], ['am', 'The Americas']], on = S.tlR || (S.tlR = ['in', 'wa', 'eu']), from = S.tlC || 16, cs = []; for (var c = -6; c <= 20; c++) if (c) cs.push(c);
      box.appendChild(h('div', { class: 'row filters' }, h('label', { class: 'field' }, 'Century', (function () { var s = h('select', { class: 'input', onchange: function () { S.tlC = +s.value; J.save(); draw(); } }, cs.map(function (c) { return h('option', { value: String(c), selected: c === from ? true : null }, centuryName(c)); })); return s; })()), h('fieldset', { class: 'plain' }, h('legend', null, 'Regions, three at most'), h('div', { class: 'togglechips' }, R.map(function (r) { return h('button', { 'aria-pressed': String(on.indexOf(r[0]) >= 0), onclick: function () { var i = on.indexOf(r[0]); if (i >= 0) { if (on.length > 1) on.splice(i, 1); } else { on.push(r[0]); if (on.length > 3) on.shift(); } J.save(); draw(); } }, r[1]); })))));
      var cols = R.filter(function (r) { return on.indexOf(r[0]) >= 0; }), all = J.events.map(function (e) { return { y: e.y, t: e.t, r: J.regionOf(e), approx: e.approx, u: e.u }; }).concat(J.WORLD || []).filter(function (e) { return century(e.y) === from; }).sort(function (a, b) { return a.y - b.y; });
      box.appendChild(h('div', { class: 'cmp', style: { '--n': cols.length } }, cols.map(function (r) { var l = all.filter(function (e) { return e.r === r[0]; }); return h('section', null, h('h2', null, r[1]), l.length ? h('ul', { class: 'cmpl' }, l.map(function (e) { return h('li', null, h('b', { class: 'num' }, yl(e)), ' ', e.t); })) : h('p', { class: 'muted small' }, 'No event is recorded here for this century.')); })));
      var at = cs.indexOf(from); box.appendChild(h('div', { class: 'row' }, h('button', { class: 'btn', disabled: at <= 0, onclick: function () { S.tlC = cs[at - 1]; J.save(); draw(); } }, 'Earlier century'), h('button', { class: 'btn', disabled: at >= cs.length - 1, onclick: function () { S.tlC = cs[at + 1]; J.save(); draw(); } }, 'Later century'), h('a', { class: 'btn', href: '#lab-concurrent' }, 'Exercise on concurrent events')));
    }
    function story(ev) {
      var i = Math.min(S.tlPos || 0, ev.length - 1);
      function step(d) { i = Math.max(0, Math.min(ev.length - 1, i + d)); S.tlPos = i; J.save(); show(); }
      function show() { box.innerHTML = ''; var e = ev[i], p = ev[i - 1]; U.add(box, [U.bar(U.pct(i + 1, ev.length), 'thin', 'Progress through the events'), h('div', { class: 'story', 'aria-live': 'polite' }, h('div', { class: 'y' }, yl(e)), h('div', { class: 't' }, e.t), h('p', null, p ? 'It follows \u201C' + p.t + '\u201D (' + yl(p) + ') after ' + U.n(Math.abs(e.y - p.y), 'year').replace(/^no years/, 'less than a year') + '.' : 'The selection begins here.')), h('div', { class: 'row between' }, h('button', { class: 'btn', disabled: !i, onclick: function () { step(-1); } }, 'Previous event'), h('span', { class: 'muted num' }, (i + 1) + ' of ' + ev.length), h('button', { class: 'btn primary', disabled: i >= ev.length - 1, onclick: function () { step(1); } }, 'Next event'))]); }
      function key(e) { if (e.target.closest && e.target.closest('input, select')) return; if (e.key === 'ArrowRight') step(1); else if (e.key === 'ArrowLeft') step(-1); }
      document.removeEventListener('keydown', J.V.timeline.key || key); J.V.timeline.key = key; document.addEventListener('keydown', key); U.cleanup = function () { document.removeEventListener('keydown', key); }; show();
    }
    function test(ev) { box.appendChild(h('div', { class: 'row between' }, h('p', { class: 'muted' }, 'The dates are covered. Say the year of each event, then uncover it.'), h('a', { class: 'btn', href: '#lab-chronology' + (f.u ? '-' + f.u : '') }, 'Put events in order'))); box.appendChild(h('div', { class: 'tl' }, ev.slice(0, 120).map(function (e) { return item(e, true); }))); if (ev.length > 120) box.appendChild(h('p', { class: 'muted small' }, 'The first 120 events are shown. Choose a unit to narrow the list.')); }
    draw();
  };

  /* ---------- dynasties ---------- */
  function span(d) { var m = String(d.span).match(/\d{2,4}/g) || [], b = /BCE/.test(d.span), a = +m[0], z = +(m[1] || m[0]); if (!m.length) return null; if (b) { if (/BCE.*CE|BCE.*\d/.test(d.span.replace(/BCE\)?$/, '')) && !/BCE\)?$/.test(d.span)) a = -a; else { a = -a; z = -z; } } if (Math.abs(z) < 100 && a > 100) z = Math.floor(a / 100) * 100 + z; return a <= z ? [a, z] : null; }
  J.dynSpan = span;
  J.V.dynasties = function (root) {
    var S = J.S(), era = S.dynEra || 'all', view = S.dynView || 'cards', q = '', n = J.dyn.reduce(function (s, d) { return s + d.kings.length; }, 0);
    root.appendChild(U.pageHead('Dynasties and rulers', J.dyn.length + ' lines and ' + U.num(n) + ' rulers and office-holders, in order of succession. Open a line to read, recall or reorder it.'));
    var eras = [['all', 'All'], ['Ancient', 'Ancient'], ['Early Medieval', 'Early medieval'], ['Medieval', 'Medieval'], ['Modern', 'Modern'], ['Post-1947', 'After 1947']], inp = h('input', { class: 'input', type: 'search', placeholder: 'A ruler or a dynasty, for example Pulakeshin', oninput: function () { q = inp.value.trim().toLowerCase(); draw(); } }), box = h('div', { class: 'stack' });
    root.appendChild(h('div', { class: 'row' }, U.seg(eras, era, function (v) { S.dynEra = v; J.save(); U.route(); }, 'Period'), U.seg([['cards', 'List'], ['spans', 'Across time']], view, function (v) { S.dynView = v; J.save(); U.route(); }, 'View')));
    U.add(root, [h('label', { class: 'field' }, 'Search', inp), box]);
    function draw() {
      box.innerHTML = ''; var l = J.dyn.filter(function (d) { return (era === 'all' || d.era === era) && (!q || d.name.toLowerCase().indexOf(q) >= 0 || d.kings.some(function (k) { return k.n.toLowerCase().indexOf(q) >= 0; })); });
      if (!l.length) { box.appendChild(h('p', { class: 'muted' }, 'No ruler or dynasty matches this spelling. Try a shorter part of the name.')); return; }
      if (view === 'spans') return spans(l);
      box.appendChild(h('div', { class: 'dyn-grid' }, l.map(function (d) { var m = q ? d.kings.filter(function (k) { return k.n.toLowerCase().indexOf(q) >= 0; }).slice(0, 3).map(function (k) { return k.n; }) : []; return h('a', { class: 'dyn-card', href: '#dyn-' + d.id }, h('b', null, d.name), h('span', { class: 'num small' }, d.span), h('span', { class: 'small muted' }, d.capital + '. ' + U.n(d.kings.length, 'name') + '.'), m.length ? h('span', { class: 'small' }, 'Includes ' + U.list(m)) : S.seen.dyn[d.id] ? h('span', { class: 'small muted' }, 'Opened on ' + U.date(S.seen.dyn[d.id])) : null); })));
    }
    function spans(l) {
      var L = l.map(function (d) { return [d, span(d)]; }).filter(function (x) { return x[1]; }).sort(function (a, b) { return a[1][0] - b[1][0]; }), a = Math.floor(Math.min.apply(null, L.map(function (x) { return x[1][0]; })) / 100) * 100, z = Math.ceil(Math.max.apply(null, L.map(function (x) { return x[1][1]; })) / 100) * 100, w = z - a, tk = [], st = w > 1200 ? 400 : w > 500 ? 200 : 100; for (var y = Math.ceil(a / st) * st; y <= z; y += st) tk.push(y);
      U.add(box, [h('p', { class: 'muted small' }, 'Each bar runs from the first to the last recorded date of the line, so that powers which ruled at the same time can be read down the page.'), h('div', { class: 'spans' }, h('div', { class: 'spanaxis' }, tk.map(function (y) { return h('span', { style: { left: (y - a) / w * 100 + '%' } }, y === 0 ? '1 CE' : G.fmtYear(y)); })), L.map(function (x) { var s = x[1]; return h('a', { class: 'spanrow', href: '#dyn-' + x[0].id, title: x[0].name + ', ' + x[0].span }, h('span', { class: 'l' }, x[0].name), h('span', { class: 't' }, h('i', { style: { left: (s[0] - a) / w * 100 + '%', width: Math.max(.6, (s[1] - s[0]) / w * 100) + '%' } }))); }))]);
    }
    draw();
  };

  /* Records elsewhere in the platform that name a ruler: works, inscriptions, monuments, measures, battles, dated events */
  function norm(s) { return String(s).toLowerCase().replace(/\(.*?\)/g, ' ').replace(/[^a-z\u00C0-\u024F0-9 ]/g, ' ').replace(/\s+/g, ' ').trim(); }
  function linked(k) {
    var n = norm(k.n), re, out = []; if (n.length < 4) return out; re = new RegExp('(^| )' + n.replace(/ (i|ii|iii|iv|v|vi)$/, ' $1') + '( |$)'); var num = / (i|ii|iii|iv|v|vi)$/.test(n);
    function hit(s) { var t = norm(s), m = re.exec(t); if (!m) return false; var after = t.slice(m.index + m[0].length).trim().split(' ')[0]; return num || !/^(i|ii|iii|iv|v|vi|ii?nd|zafar|suri|lodi|tughlaq)$/.test(after); }
    J.pairs.forEach(function (p) { p.items.forEach(function (it) { if (p.year ? hit(it[0]) : hit(it[1])) out.push([G.tableName(p), it[0] + (p.year ? ' (' + G.fmtYear(+it[1] || it[1]) + ')' : /battles/.test(p.id) ? ': ' + it[1] : '')]); }); });
    J.events.forEach(function (e) { if (hit(e.t)) out.push(['Dated event', e.t + ' (' + yl(e) + ')']); }); return out;
  }
  J.V.dyn = function (root, id) {
    var d = G.dynasty(id), S = J.S(); if (!d) { U.go('dynasties'); return; }
    S.seen.dyn[id] = J.date.today(); J.save(); J.checkBadges(); var mode = /^(story|hide|order)$/.test(S.dynMode) ? S.dynMode : 'story', live = d.kings.filter(function (k) { return !k.skip; });
    U.crumbs([['Dynasties and rulers', 'dynasties'], [d.name]]);
    root.appendChild(U.pageHead(d.name, null)); root.appendChild(U.meta4([['Period', d.span], ['Region', d.region], ['Capital', d.capital], ['Unit', J.unitLabel(d.u, 0)]]));
    if (!d.full) root.appendChild(h('p', { class: 'muted small' }, 'This is a selection of the rulers most often examined, in order of rule. It is not a complete list.'));
    var aid = function (t, x) { return h('div', { class: 'mnem' }, h('b', null, t), h('span', null, x)); }; if (d.mn) root.appendChild(aid('Memory aid', d.mn)); S.mnem.forEach(function (m) { if (m.r === 'dyn:' + id) root.appendChild(aid('Your memory aid', m.x)); });
    if (live.length > 2) root.appendChild(h('p', { class: 'small' }, h('a', { href: '#memory-cards-memorise-mnemonics-dyn-' + id }, 'Make a memory aid of your own')));
    root.appendChild(U.seg([['story', 'Read'], ['hide', 'Recall the names'], ['order', 'Put them in order']], mode, function (m) { S.dynMode = m; J.save(); U.route(); }, 'Mode'));
    if (mode === 'order') { var ks = J.shuffle(live, J.rng(Date.now())).slice(0, Math.min(6, live.length)); root.appendChild(U.order({ items: ks.map(function (k) { return { t: k.n, y: d.kings.indexOf(k) + 1, l: k.r }; }), first: 'The first to rule', last: 'The last', praise: 'The order of succession is right.', done: function (a, b) { J.labResult('succession', a, b, d.u); }, again: U.route })); }
    else {
      if (mode === 'hide') root.appendChild(h('p', { class: 'muted small' }, 'The names are covered. Work out each ruler from the reign and the description, then uncover the name.'));
      root.appendChild(h('ol', { class: 'kings' }, live.map(function (k, i) {
        var nm = mode === 'hide' ? h('button', { class: 'nm hidden-name', 'aria-label': 'Uncover the name of ruler ' + (i + 1), onclick: function () { nm.classList.remove('hidden-name'); nm.removeAttribute('aria-label'); } }, k.n) : h('b', { class: 'nm' }, k.n), l = mode === 'hide' ? [] : linked(k), g = {}; l.forEach(function (x) { (g[x[0]] = g[x[0]] || []).push(x[1]); });
        return h('li', { class: 'king' }, h('span', { class: 'no' }, String(i + 1)), h('div', { class: 'stack' }, h('div', { class: 'row' }, nm, h('span', { class: 'rg' }, k.r)), h('p', null, k.f), l.length ? h('details', { class: 'linked' }, h('summary', { class: 'small' }, U.n(l.length, 'linked record')), h('dl', { class: 'small' }, Object.keys(g).map(function (t) { return h('div', null, h('dt', null, t), h('dd', null, g[t].join('; '))); }))) : null));
      })));
    }
    var qids = G.bank().filter(function (b) { return /^(ds|dp|dm|dn|dc)\|/.test(b[0]) && b[0].split('|')[1] === id; }).map(function (b) { return b[0]; }); G.bank().forEach(function (b) { if (b[0].indexOf('df|') === 0) { var q = G.get(b[0]); if (q && q.dyn === d.id) qids.push(b[0]); } });
    var tp = J.CLASS.dyn[d.id];
    root.appendChild(h('div', { class: 'row' }, qids.length ? h('button', { class: 'btn primary', onclick: function () { J.need(['practice']).then(function () { J.startQuiz({ ids: G.sample(qids, Math.min(12, qids.length)), title: d.name }); }); } }, 'Answer questions on this line (' + qids.length + ')') : null, h('button', { class: 'btn', onclick: function () { var dn = J.date.num(), n = 0; live.forEach(function (k) { var c = 'k|' + d.id + '|' + d.kings.indexOf(k); if (!S.cards[c]) { S.cards[c] = [0, dn, 0, 0]; n++; } }); J.save(); U.toast(n ? U.n(n, 'card') + ' added to the deck' : 'These rulers are already in the deck'); } }, 'Add to the flashcards'), tp ? h('a', { class: 'btn', href: '#learn-' + tp }, 'Read the topic') : null));
  };

  /* ---------- glossary and memory aids ---------- */
  J.V.glossary = function (root) {
    var S = J.S(), tab = S.gTab === 'mn' ? 'mn' : 'terms', q = '', inp = h('input', { class: 'input', type: 'search', placeholder: 'A term or part of its meaning', oninput: function () { q = inp.value.trim().toLowerCase(); draw(); } }), box = h('div', { class: 'stack' }), TB = J.pairs.filter(function (p) { return /^(concepts|med-admin|anc-terms|early-terms|p1-teach-terms|p1-res-terms|p1-ict-terms|p1-logic)$/.test(p.id); });
    var terms = []; TB.forEach(function (p) { p.items.forEach(function (it) { terms.push([it[0], it[1], p.id === 'concepts' ? '' : p.u]); }); }); terms.sort(function (a, b) { return a[0].toLowerCase() < b[0].toLowerCase() ? -1 : 1; });
    root.appendChild(U.pageHead('Glossary and memory aids', U.num(terms.length) + ' terms from the syllabus and the notes, with the memory aids attached to topics and dynasties. You can add aids of your own.'));
    root.appendChild(U.seg([['terms', 'Terms'], ['mn', 'Memory aids']], tab, function (v) { S.gTab = v; J.save(); U.route(); }, 'Show')); U.add(root, [h('label', { class: 'field' }, 'Search', inp)]);
    if (tab === 'terms') root.appendChild(h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: function () { J.need(['practice']).then(function () { J.startQuiz({ ids: G.sample(G.pool({}).filter(function (id) { return /^(pf|pr|pm|ps)\|concepts\|/.test(id); }), 20), title: 'Terms of the syllabus' }); }); } }, 'Twenty questions on the terms'), h('button', { class: 'btn', onclick: function () { var dn = J.date.num(), n = 0; G.pairCat('concepts').items.forEach(function (it, i) { var id = 'p|concepts|' + i; if (!S.cards[id]) { S.cards[id] = [0, dn, 0, 0]; n++; } }); J.save(); U.toast(n ? U.n(n, 'card') + ' added to the deck' : 'These terms are already in the deck'); } }, 'Add the syllabus terms to the deck')));
    else root.appendChild(maker());
    root.appendChild(box);
    function maker() { var a = h('input', { class: 'input', maxlength: '90' }), b = h('textarea', { class: 'input', rows: '2' }); return U.fold('Write a memory aid', h('div', { class: 'stack' }, h('label', { class: 'field' }, 'What it helps you to recall', a), h('label', { class: 'field' }, 'The aid', b), h('button', { class: 'btn', onclick: function () { if (!a.value.trim() || !b.value.trim()) { U.toast('Fill in both parts'); return; } S.mnem.push({ t: a.value.trim(), x: b.value.trim(), at: J.date.today() }); J.save(true); U.route(); } }, 'Save the aid'))); }
    function draw() {
      box.innerHTML = ''; var n = 0, has = function (s) { return !q || s.toLowerCase().indexOf(q) >= 0; };
      if (tab === 'terms') { var l = terms.filter(function (x) { return has(x[0] + ' ' + x[1]); }); n = l.length; box.appendChild(h('dl', { class: 'gloss' }, l.map(function (x) { return h('div', null, h('dt', null, x[0]), h('dd', null, x[1], x[2] ? h('span', { class: 'small muted' }, ' ' + J.unitLabel(x[2], 0)) : null)); }))); }
      else {
        S.mnem.forEach(function (m, i) { if (!has(m.t + m.x)) return; n++; box.appendChild(h('div', { class: 'mnem' }, h('b', null, m.t), h('span', null, m.x), h('button', { class: 'linkish small', onclick: function () { S.mnem.splice(i, 1); J.save(true); U.route(); } }, 'Delete'))); });
        J.topics.forEach(function (t) { (t.m || []).forEach(function (m) { if (!has(m[0] + m[1] + t.t)) return; n++; box.appendChild(h('div', { class: 'mnem' }, h('b', null, m[0]), h('span', null, U.plain(m[1])), h('a', { class: 'small', href: '#learn-' + t.id }, t.t))); }); });
        J.dyn.forEach(function (d) { if (!d.mn || !has(d.mn + d.name)) return; n++; box.appendChild(h('div', { class: 'mnem' }, h('b', null, d.name), h('span', null, d.mn), h('a', { class: 'small', href: '#dyn-' + d.id }, 'Open the list'))); });
      }
      if (!n) box.appendChild(h('p', { class: 'muted' }, 'Nothing matches. Try a shorter part of the word.'));
    }
    draw();
  };
})(window.JRF);
