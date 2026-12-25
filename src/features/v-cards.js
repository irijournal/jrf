/* Memory cards: every deck of the platform as staged cards, covered cards and revision sheets, mixed sequences, and the
   dashboard that shows what is durable. Cards of the revision centre keep their own schedule and are moved on as well. */
(function (J) {
  'use strict';
  var U = J.UI, h = U.h, MEM = J.mem, T = MEM.T, FL = ['anc', 'med', 'mod', 'wor', 'his', 'res'], ST = ['durable', 'building', 'due', 'lost'], ID = 'memory-cards';
  function mix(l) { return J.shuffle(l, J.rng(Math.floor(Math.random() * 1e9))); }
  function fid(u, t) { var f = J.fieldOf(u, t); return f ? f.id : ''; }
  function link(href, t) { return h('p', { class: 'small' }, h('a', { href: '#' + href }, t)); }

  /* ---------- a card of the revision centre, asked in stages ---------- */
  /* The tables of facts in complete questions; # stands for the entry on the left */
  var ASK = {}, QW = {
    'Who wrote “#”?': 'anc-books med-books rcw', 'During whose reign did # visit India?': 'travellers', 'On which river did # stand?': 'hrp-river', 'For which find is # known?': 'hrp-feature', 'Who excavated #?': 'hrp-excav', 'To which ruler does this inscription belong: #?': 'inscriptions', 'Which capital belongs to this dynasty: #?': 'capitals',
    'Who built or patronised this monument: #?': 'monuments monuments2', 'With which place is # connected?': 'sufi-place', 'To which silsila did # belong?': 'sufi-order', 'With which region is # connected?': 'bhakti-region', 'Which doctrine or sect is connected with #?': 'doctrine', 'Who founded this organisation: #?': 'orgs', 'Who founded or edited “#”?': 'papers', 'When was this passed: #?': 'acts-year',
    'What did this body deal with: #?': 'commissions', 'Who led this movement: #?': 'rebels rebels2', 'Who led the revolt at #?': 'rev1857', 'Who presided over this session of the Congress: #?': 'inc', 'When was this battle fought: #?': 'battles-year', 'Between whom was this battle fought: #?': 'battles-who', 'What does “#” mean?': 'concepts med-admin anc-terms early-terms p1-teach-terms p1-res-terms p1-logic p1-ict-terms',
    'Which work is # known for?': 'historians ind-historians', 'What does # stand for?': 'p1-abbr', 'To which year does this belong: #?': 'p1-env-year p1-he-year mod-year post47-year', 'What does this convention concern: #?': 'p1-env-subject', 'Who proposed this model or theory: #?': 'p1-theory', 'Who is connected with this idea: #?': 'p1-learning', 'Who introduced this measure: #?': 'med-reform', 'Which European company held #?': 'factories', 'What does this edict deal with: #?': 'edicts',
    'Who presided over this council: #?': 'councils', 'Under whose patronage was this council held: #?': 'council-kings', 'Which symbol belongs to #?': 'tirthankara', 'Who is the traditional founder of #?': 'darshana', 'Which landscape does “#” denote?': 'tinai', 'Which dynasty built this monument: #?': 'temple-dyn', 'When was this treaty concluded: #?': 'treaties-year', 'Which conflict did this treaty end: #?': 'treaty-war', 'What was the focus of this plan: #?': 'plans',
    'Who chaired this committee of the Constituent Assembly: #?': 'ca-committees', 'What is # known for?': 'painters music women', 'What does this provision concern: #?': 'p1-polity', 'What causes this: #?': 'p1-pollution', 'What does “#” mean, and who used the term?': 'rcc'
  }; Object.keys(QW).forEach(function (q) { QW[q].split(' ').forEach(function (k) { ASK[k] = q; }); });
  J.CARDS.cd = function (cid) {
    var c = J.getCard(cid), k = cid.split('|')[0], L, back, hint = [], sub, pc, tab = k === 'p' ? cid.split('|')[1] : k, type = T.fact; if (!c) return null;
    L = U.plain(c.front).split('\n').filter(function (x) { if (/^Hint: /.test(x)) { if (x.length > 7) hint.push(x.slice(6)); return false; } return true; }); back = U.plain(c.back).split('\n').filter(Boolean); sub = L.slice(1).join(' ');
    if (k === 'p') { pc = J.G.pairCat(cid.split('|')[1]); type = /year/i.test(pc.rh) ? T.date : /author|work/i.test(pc.rh) ? T.author : /river|region|capital|centre|land/i.test(pc.rh) ? T.place : /ruler|leader|founder|patron|president|chairman/i.test(pc.rh) ? T.person : T.fact; }
    if (k === 'k') type = T.person; if (k === 'rcw') type = T.author; if (k === 'rcc') type = T.argument;
    var w = back[0].split(/\s+/), first = back[0].replace(/^[^\w\u00C0-\u024F]+/, '').charAt(0); hint.push(c.src && k === 'c' ? 'It belongs to “' + c.src + '”.' : ''); if (first && k !== 'n') hint.push('The answer begins with “' + first + '”' + (w.length > 1 && w.length < 8 ? ' and has ' + w.length + ' words' : '') + '.');
    return { id: 'cd:' + cid, type: type, unit: c.u, field: fid(c.u, c.tid), pic: k === 'c' || k === 'f' ? h('p', { class: 'rc-text' }, L[0]) : null, ask: k === 'c' || k === 'f' ? 'Which words are missing?' : k === 'n' ? L[0].replace(/^Memory aid: /, 'What is the memory aid for this: ') + '?' : ASK[tab] ? ASK[tab].replace('#', L[0].replace(ASK[tab].indexOf('“#”') < 0 ? /^$/ : /^“|”$/g, '')) : L[0], sub: k === 'c' || k === 'f' || ASK[tab] ? '' : sub, hints: hint, say: back.length > 1 ? h('div', { class: 'stack' }, back.map(function (x, i) { return h('p', null, i ? x : h('b', null, x)); })) : back[0], more: c.tid ? link('learn-' + c.tid, 'Open the topic') : null, after: function (r) { var S = J.S(), l = J.dayLog(); if (S.cards[cid] && !S.cards[cid][2]) l.newCards = (l.newCards || 0) + 1; J.rateCard(cid, r); } };
  };

  /* ---------- decks: [item, field, part] ---------- */
  function topicsOf(u) { return J.topics.filter(function (t) { return t.u === u; }); }
  var DK = [
    { id: 'events', t: 'Events', ic: 'clock', d: 'Date, place, people, causes and consequences of the events that carry the chronology.', all: function () { return Object.keys(J.DOSSIER).map(function (i) { return ['ev:' + i, fid(J.events[i].u), '']; }); } },
    { id: 'sequences', t: 'Sequences', ic: 'list', d: 'Whole chains of events to be recited from the first stage to the last.', all: function () { return J.SEQ.map(function (s) { return ['sq:' + s.id, s.f, '']; }); } },
    { id: 'books', t: 'Books', ic: 'library', d: 'Author, first publication, argument, method and critics.', all: function () { return J.BOOK_IDS.map(function (i) { return ['bk:' + i, J.bookField(U.sourceOf(i)).id, J.BOOKS[i].k]; }); }, parts: function () { return Object.keys(J.THEMES).map(function (k) { return [k, J.THEMES[k]]; }); }, pt: 'Theme' },
    { id: 'historians', t: 'Historians', ic: 'portrait', d: 'The scholar behind a concept, the works, the argument and the school.', all: function () { return J.historians.map(function (x) { return ['hi:' + x.id, 'his', x.s[0] || '']; }); }, parts: function () { return J.hSchools.map(function (s) { return [s.id, s.n]; }); }, pt: 'School' },
    { id: 'maps', t: 'Maps', ic: 'map', d: 'Maps without names: which power, under whom, at what date?', all: function () { return [].concat.apply([], J.STAGES.map(function (s) { return s.s.map(function (_, i) { return ['st:' + s.id + '.' + i, s.f, s.id]; }); })); }, parts: function () { return J.STAGES.map(function (s) { return [s.id, s.t]; }); }, pt: 'Map series' },
    { id: 'causes', t: 'Causes and consequences', ic: 'flow', d: 'What a step in a historical process grew out of, and what it led to.', all: function () { return [].concat.apply([], J.CHART_IDS.map(function (i) { var c = J.CHARTS[i]; return c.o.filter(function (k) { return c.l.some(function (l) { return l.k === 'c' && (l.a === k || l.b === k); }); }).map(function (k) { return ['nd:' + i + '.' + k, c.f, i]; }); })); }, parts: function () { return J.CHART_IDS.map(function (i) { return [i, J.CHARTS[i].t]; }); }, pt: 'Flowchart' },
    { id: 'palaces', t: 'Memory palaces', ic: 'vault', d: 'The objects placed in the rooms of three imaginary buildings.', all: function () { return [].concat.apply([], J.PALACES.map(function (P) { return [].concat.apply([], P.rooms.map(function (r) { return r.see.map(function (_, n) { return ['pr:' + P.id + '.' + r.id + '.o' + n, P.f, P.id]; }); })); })); }, parts: function () { return J.PALACES.map(function (p) { return [p.id, p.t]; }); }, pt: 'Building' },
    { id: 'terms', t: 'Key terms of the topics', ic: 'book', d: 'The decisive words of every topic, each covered in its own sentence.', all: function () { return [].concat.apply([], J.topics.map(function (t) { var f = fid(t.u, t.id); return J.cardsForTopic(t.id).filter(function (c) { return c.id.charAt(0) === 'c'; }).map(function (c) { return ['cd:' + c.id, f, t.id]; }); })); }, parts: function () { return J.topics.map(function (t) { return [t.id, t.t, t.u]; }); }, pt: 'Topic' },
    { id: 'rulers', t: 'Rulers', ic: 'crown', d: 'Orders of succession: who ruled between two dates, and what he or she is known for.', all: function () { return [].concat.apply([], J.dyn.map(function (d) { return d.kings.map(function (k, i) { return k.skip ? null : ['cd:k|' + d.id + '|' + i, fid(d.u), d.id]; }).filter(Boolean); })); }, parts: function () { return J.dyn.map(function (d) { return [d.id, d.name]; }); }, pt: 'Dynasty' },
    { id: 'facts', t: 'Tables of facts', ic: 'grid', d: 'Works and authors, inscriptions, monuments, acts, treaties, commissions and newspapers.', all: function () { return [].concat.apply([], J.pairs.map(function (p) { var f = fid(p.u); return p.items.map(function (_, i) { return ['cd:p|' + p.id + '|' + i, f, p.id]; }); })); }, parts: function () { return J.pairs.map(function (p) { return [p.id, p.lh + ' and ' + p.rh.charAt(0).toLowerCase() + p.rh.slice(1)]; }); }, pt: 'Table' },
    { id: 'concepts', t: 'Concepts of historiography', ic: 'quill', d: 'What a term means and who gave it that meaning.', all: function () { return J.hConcepts.map(function (_, i) { return ['cd:rcc|' + i, 'his', '']; }); } },
    { id: 'own', t: 'Your own cards', ic: 'pen', d: 'Cards that you made from questions or from your own books.', all: function () { return Object.keys(J.S().cards).filter(function (k) { return /^[qf]\|/.test(k) && J.getCard(k); }).map(function (k) { var c = J.getCard(k); return ['cd:' + k, fid(c.u, c.tid), '']; }); } }
  ], CACHE = {};
  function deck(id) { return DK.filter(function (d) { return d.id === id; })[0]; }
  function cards(d) { return d.id === 'own' ? d.all() : CACHE[d.id] || (CACHE[d.id] = d.all()); }
  J.DECKS = DK;
  /* A card that was only met in the revision centre has a state as well */
  function state(id) { var s = MEM.state(id), c; if (s !== 'fresh' || id.slice(0, 3) !== 'cd:') return s; c = J.S().cards[id.slice(3)]; return c && c[2] ? c[0] ? 'building' : 'lost' : 'fresh'; }
  function stack(ids) {
    var n = { durable: 0, building: 0, due: 0, lost: 0, fresh: 0 }; ids.forEach(function (i) { n[state(i)]++; });
    var el = h('span', { class: 'stk', role: 'img', 'aria-label': ST.map(function (s) { return n[s] + ' ' + MEM.STATES[s].toLowerCase(); }).join(', ') + ', ' + n.fresh + ' not yet tried' }, ST.map(function (s) { return n[s] ? h('i', { class: 'is-' + s, style: { flex: n[s] + ' 0 0' } }) : null; }), n.fresh ? h('i', { style: { flex: n.fresh + ' 0 0' } }) : null);
    el.count = n; return el;
  }
  function key() { return h('ul', { class: 'stk-key' }, ST.map(function (s) { return h('li', null, h('i', { class: 'is-' + s, 'aria-hidden': 'true' }), MEM.STATES[s]); })); }

  /* ---------- explore ---------- */
  function explore(F) {
    var list = h('ul', { class: 'decks' }); U.add(F.box, [U.fieldBar(FL, draw), key(), list, h('p', { class: 'small muted' }, 'A card is durable when it has been recalled without help on three separate days spread over at least a week. The next failure puts it back to the beginning.')]); draw();
    function draw() {
      var f = U.curField(FL); list.innerHTML = '';
      DK.forEach(function (d) {
        var L = cards(d).filter(function (x) { return !f || x[1] === f; }), s, n, tried; if (!L.length) return; s = stack(L.map(function (x) { return x[0]; })); n = s.count; tried = L.length - n.fresh;
        list.appendChild(h('li', null, h('span', { class: 'vi' }, U.icon(d.ic, 24)), h('div', null, h('h3', null, h('a', { href: '#' + ID + '-memorise-cards-' + d.id }, d.t)), h('p', null, d.d), s, h('p', { class: 'small muted' }, U.n(L.length, 'card') + (tried ? ', ' + tried + ' tried, ' + n.durable + ' durable' : ', none tried yet')), d.parts ? parts(d, L) : null)));
      });
    }
    function parts(d, L) {
      var b = h('div'), fo = U.fold('Choose by ' + d.pt.toLowerCase(), b, false); fo.addEventListener('toggle', function () { if (!fo.open || b.firstChild) return; var by = {}; L.forEach(function (x) { (by[x[2]] = by[x[2]] || []).push(x[0]); }); b.appendChild(h('ul', { class: 'dk-parts' }, d.parts().filter(function (p) { return by[p[0]]; }).map(function (p) { return h('li', null, h('a', { href: '#' + ID + '-memorise-cards-' + d.id + '-' + p[0] }, p[1]), stack(by[p[0]]), h('span', { class: 'small muted num' }, String(by[p[0]].length))); }))); }); return fo;
    }
  }

  /* ---------- memorise ---------- */
  function memorise(F) {
    var m = /^(cards|reveal|mnemonics|stories)(?:-(.+))?$/.exec(F.arg) || [0, 'cards', ''], tabs = [['cards', 'Staged cards'], ['reveal', 'Cover and reveal'], ['mnemonics', 'Mnemonics']]; if (J.storyMode) tabs.push(['stories', 'Stories']);
    F.box.appendChild(U.subTabs(F, tabs, m[1])); ({ cards: staged, reveal: reveal, mnemonics: J.mnemonics, stories: J.storyMode || staged })[m[1]](F, m[2] || '');
  }
  /* The reader's own aids beside a card; a saved aid becomes the first hint */
  function aids(ref) { return J.S().mnem.filter(function (m) { return m.r === ref; }); }
  J.memAid = function (ref, title) {
    var box = h('div', { class: 'stack' }), t = h('textarea', { class: 'input', rows: 2, 'aria-label': 'Your memory aid' }); draw();
    function draw() { box.innerHTML = ''; aids(ref).forEach(function (m) { box.appendChild(h('p', { class: 'mnem' }, h('b', null, 'Your memory aid'), h('span', null, m.x))); }); U.add(box, [t, h('div', { class: 'row' }, h('button', { class: 'btn small', onclick: function () { var v = t.value.trim(); if (!v) { t.focus(); return; } J.S().mnem.push({ t: title, x: v, at: J.date.today(), r: ref }); J.save(true); t.value = ''; draw(); } }, 'Save the aid'))]); }
    return U.fold(aids(ref).length ? 'Your memory aid' : 'Write a memory aid', box, false);
  };
  function dress(id, o) {
    var c = MEM.card(id, o), a = aids(id), x; if (!c) return null; if (o && o.strict) { c.pic = c.type === T.place || (c.pic && c.pic.className === 'rc-text') ? c.pic : null; return c; }
    if (a.length) c.hints = ['Your memory aid: ' + a[a.length - 1].x].concat(c.hints || []); x = MEM.about(id); c.more = h('div', { class: 'stack' }, c.more, J.memAid(id, x ? x.t : c.ask)); return c;
  }
  function order(L) { var w = { lost: 0, due: 1, fresh: 2, building: 3, durable: 4 }; return L.map(function (x, i) { return [w[state(x[0])], i, x]; }).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }).map(function (z) { return z[2]; }); }
  function staged(F, rest) {
    var at = rest.indexOf('-'), d = deck(at < 0 ? rest : rest.slice(0, at)) || DK[0], part = at < 0 ? '' : rest.slice(at + 1), f = part ? '' : U.curField(FL), L = cards(d).filter(function (x) { return part ? x[2] === part : !f || x[1] === f; }), box = h('div', { class: 'stack' }), go = function (a) { F.go('cards-' + a); };
    U.add(F.box, [h('div', { class: 'row filters' }, sel('Deck', DK.filter(function (x) { return x.id !== 'own' || cards(x).length; }).map(function (x) { return [x.id, x.t]; }), d.id, go), d.parts ? sel(d.pt, [['', 'All']].concat(d.parts().map(function (p) { return [p[0], (p[2] ? J.unitLabel(p[2], 0) + ': ' : '') + p[1]]; })), part, function (v) { go(d.id + (v ? '-' + v : '')); }) : null), part ? null : U.fieldBar(FL, U.route), box]);
    L = order(part || d.id === 'terms' || d.id === 'sequences' ? L : mix(L)).slice(0, 10);
    U.recallRun(box, L.map(function (x) { return function () { return dress(x[0]); }; }), { title: d.t, noneT: 'No card of this kind', none: 'Choose another field or another deck.' });
  }
  function sel(label, list, cur, on) { var s = h('select', { class: 'input', onchange: function () { on(s.value); } }, list.map(function (x) { return h('option', { value: x[0], selected: x[0] === cur ? true : null }, x[1]); })); return h('label', { class: 'field' }, label, s); }

  /* ---------- cover and reveal ----------
     o: { id, t, sub, pic, field, unit, rows: [[label, value, type, own item]] } */
  function cover(o, next) {
    var res = o.rows.map(function () { return null; }), foot = h('div', { class: 'stack', 'aria-live': 'polite' }), t0 = Date.now(), done = false;
    var list = h('dl', { class: 'cvr' }, o.rows.map(function (r, i) {
      var dd = h('dd'), b = h('button', { type: 'button', class: 'cvr-b', 'aria-label': 'Uncover: ' + r[0], onclick: open }, h('span', { class: 'cvr-t', 'aria-hidden': 'true' }, r[1]), h('span', { class: 'cvr-o' }, U.icon('eye', 16), 'Uncover')); dd.appendChild(b);
      function open() { dd.innerHTML = ''; var y = h('button', { type: 'button', class: 'btn small good', onclick: function () { judge(1); } }, 'I knew it'), n = h('button', { type: 'button', class: 'btn small bad', onclick: function () { judge(0); } }, 'I did not'), row = h('div', { class: 'row' }, y, n); U.add(dd, [h('p', null, r[1]), row]); y.focus({ preventScroll: true }); function judge(v) { res[i] = v; dd.className = v ? 'ok' : 'no'; row.innerHTML = ''; row.appendChild(h('span', { class: 'small' }, v ? 'Known' : 'Missed')); if (res.indexOf(null) < 0) finish(); else { var nx = list.querySelector('.cvr-b'); if (nx) nx.focus({ preventScroll: true }); } } }
      return h('div', null, h('dt', null, r[0]), dd);
    }));
    function finish() {
      if (done) return; done = true; var sec = (Date.now() - t0) / 1000, k = res.filter(Boolean).length, bits = 0; o.rows.forEach(function (r, i) { if (r[3]) { MEM.put(r[3], res[i] ? 2 : 0, r[2], sec / res.length, o.unit); if (r[3].slice(0, 3) === 'cd:') J.rateCard(r[3].slice(3), res[i] ? 2 : 0); } else if (res[i]) bits |= r[2]; });
      if (o.id) MEM.put(o.id, k === res.length ? 2 : k ? 1 : 0, bits, sec, o.unit, bits); foot.innerHTML = ''; U.add(foot, [h('p', null, h('b', null, k + ' of ' + res.length + ' known. '), k === res.length ? 'The card counts as recalled without help today.' : 'What was missed will be asked again.'), h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: next }, 'Next'))]); foot.querySelector('.btn').focus({ preventScroll: true });
    }
    return h('section', { class: 'rc cvr-card' + (o.field ? ' f-' + o.field : '') }, h('div', { class: 'cvr-h' }, o.pic || null, h('div', { class: 'stack' }, h('h2', null, o.t), o.sub ? h('p', { class: 'muted' }, o.sub) : null, h('p', { class: 'small muted' }, 'Say each entry before you uncover it.'))), list, foot);
  }
  var RV = { books: 'Books', historians: 'Historians', events: 'Events', rulers: 'Rulers', sheets: 'Revision sheets' };
  function reveal(F, rest) {
    var at = rest.indexOf('-'), k = at < 0 ? rest : rest.slice(0, at), id = at < 0 ? '' : rest.slice(at + 1), f = U.curField(FL), box = h('div', { class: 'stack' }); if (!RV[k]) k = 'books';
    U.add(F.box, [U.seg(Object.keys(RV).map(function (x) { return [x, RV[x]]; }), k, function (v) { F.go('reveal-' + v); }, 'What is covered'), k === 'historians' ? null : U.fieldBar(FL, U.route), box, h('p', { class: 'small muted' }, 'Maps, timelines and flowcharts are covered in their own workspaces: ', h('a', { href: '#map-explorer-memorise' }, 'maps without names'), ', ', h('a', { href: '#timeline-lab-memorise-covered' }, 'the covered timeline'), ' and ', h('a', { href: '#flowcharts-memorise' }, 'flowcharts without labels'), '.')]);
    if (k === 'sheets') return sheets(F, box, id, f);
    var L = ({ books: function () { return J.BOOK_IDS.filter(function (i) { return !f || J.bookField(U.sourceOf(i)).id === f; }).map(function (i) { return ['bk:' + i, 0, i]; }); }, historians: function () { return J.historians.filter(function (x) { return x.w.length && x.i.length; }).map(function (x) { return ['hi:' + x.id, 0, x.id]; }); }, events: function () { return Object.keys(J.DOSSIER).filter(function (i) { return !f || fid(J.events[i].u) === f; }).map(function (i) { return ['ev:' + i, 0, i]; }); }, rulers: function () { return J.dyn.filter(function (d) { return d.live.length > 3 && (!f || fid(d.u) === f); }).map(function (d) { return ['', 0, d.id]; }); } })[k](), i = 0;
    L = k === 'rulers' ? mix(L) : order(mix(L)); if (id) L = L.filter(function (x) { return x[2] === id; }).concat(L.filter(function (x) { return x[2] !== id; })); step();
    function step() { box.innerHTML = ''; if (!L.length) { box.appendChild(U.empty('Nothing of this kind in this field', 'Choose another field.')); return; } box.appendChild(cover(make[k](L[i++ % L.length][2]), step)); }
  }
  var make = {
    books: function (i) { var r = U.sourceOf(i), b = J.BOOKS[i], y = J.bookYear(i), s = J.H.school[b.sc]; return { id: 'bk:' + i, t: r.title.split(':')[0], pic: h('span', { class: 'cw' }, J.bookCover(i, { noAuthor: 1 })), field: J.bookField(r).id, unit: (r.units || [])[0], rows: [['Author', r.author.replace(/^(.*?), (translated|edited) by .*$/, '$1'), T.author], ['First published', y.l, T.date], s ? ['School or tradition', s.n, T.school] : null, ['Central argument', b.th, T.argument], ['Method and sources', b.me, T.method], b.cr && b.cr[1] ? ['Criticism', b.cr[1], T.critic] : null].filter(Boolean) }; },
    historians: function (i) { var x = J.H.byId[i], s = x.s.filter(function (z) { return J.H.school[z]; })[0]; return { id: 'hi:' + i, t: x.n, pic: U.portrait(i, x.n, 96), field: 'his', unit: 'H10', rows: [['Life', x.life, T.date], s ? ['School', J.H.school[s].n, T.school] : null, ['Principal works', U.list(x.w.slice(0, 3).map(function (w) { return J.H.show(w.t); })), T.work], ['Argument', x.i[0], T.argument], x.c[0] ? ['Key term', x.c[0][0] + ': ' + x.c[0][1], T.argument] : null].filter(function (r) { return r && r[1]; }) }; },
    events: function (i) { var x = J.ev(i), d = x.d, p = (d.p || []).filter(U.hasPic)[0]; return { id: x.id, t: x.t, pic: p ? h('span', { class: 'cw' }, U.pic(p, { bare: 'mute' })) : null, field: x.f && x.f.id, unit: x.e.u, rows: [['Date', x.l, T.date], d.at ? ['Place', d.at[0], T.place] : null, d.who && d.who.length ? ['People', U.list(d.who.slice(0, 3).map(function (w) { return w[0]; })), T.person] : null, d.ca && d.ca[0] ? ['One cause', d.ca[0], T.cause] : null, d.co && d.co[0] ? ['One consequence', d.co[0], T.cause] : null].filter(Boolean) }; },
    rulers: function (i) { var d = J.G.dynasty(i); return { t: d.name, sub: d.span + '. ' + d.region + '.', field: fid(d.u), unit: d.u, rows: d.kings.map(function (k, n) { return k.skip ? null : [k.r, k.n + (k.f ? '. ' + k.f : ''), T.person, 'cd:k|' + i + '|' + n]; }).filter(Boolean).slice(0, 10) }; }
  };
  /* A page of ruled paper with the decisive words covered. The first touch uncovers a word, the second marks it as missed. */
  function sheets(F, box, id, f) {
    var t = J.topic(id) || (f && J.topics.filter(function (x) { return fid(x.u, x.id) === f; })[0]) || J.topics[0], word = {}, cards0 = {}, u = '', s = h('select', { class: 'input', onchange: function () { F.go('reveal-sheets-' + s.value); } }), g = null, t0 = Date.now(), say = h('p', { class: 'small', role: 'status' });
    J.topics.forEach(function (x) { if (f && fid(x.u, x.id) !== f && x !== t) return; if (x.u !== u) { u = x.u; g = h('optgroup', { label: J.unitLabel(u, 1) }); s.appendChild(g); } g.appendChild(h('option', { value: x.id, selected: x === t ? true : null }, x.t)); }); J.cardsForTopic(t.id).forEach(function (c) { cards0[c.id] = 1; });
    var ul = h('ul', null, t.p.map(function (p, pi) { var bi = -1; return h('li', null, p.split(/(\*\*.+?\*\*)/).map(function (x) { var m = /^\*\*(.+)\*\*$/.exec(x), cid; if (!m) return U.mdEl('span', x); bi++; cid = 'c|' + t.id + '|' + pi + '|' + bi; return blank(m[1], cards0[cid] ? cid : 'x' + pi + '.' + bi); })); }));
    function blank(x, k) { var b = h('button', { type: 'button', class: 'hw', 'aria-label': 'Uncover the covered words', onclick: function () { if (word[k] == null) { word[k] = 1; b.className = 'hw on'; b.setAttribute('aria-label', x + ', uncovered. Press again if you had not known it.'); } else { word[k] = word[k] ? 0 : 1; b.className = 'hw on' + (word[k] ? '' : ' miss'); b.setAttribute('aria-label', x + (word[k] ? ', known' : ', missed')); } count(); } }, x); return b; }
    function count() { var k = Object.keys(word), n = k.filter(function (z) { return word[z]; }).length; say.textContent = k.length + ' uncovered, ' + n + ' known, ' + (k.length - n) + ' missed.'; }
    function record() { var k = Object.keys(word).filter(function (z) { return z.charAt(0) === 'c'; }), sec = (Date.now() - t0) / 1000 / Math.max(1, k.length), n; if (!Object.keys(word).length) { say.textContent = 'Uncover at least one word first.'; return; } k.forEach(function (c) { MEM.put('cd:' + c, word[c] ? 2 : 0, T.fact, sec, t.u); J.rateCard(c, word[c] ? 2 : 0); }); n = k.filter(function (z) { return word[z]; }).length; J.save(true); word = {}; [].forEach.call(ul.querySelectorAll('.hw'), function (b) { b.disabled = true; }); say.textContent = 'Recorded: ' + n + ' of ' + k.length + ' key terms known. The missed ones will be asked again as cards.'; }
    U.add(box, [h('label', { class: 'field' }, 'Topic', s), h('article', { class: 'hsheet f-' + (fid(t.u, t.id) || 'his') }, h('h2', null, t.t), h('p', { class: 'small muted' }, 'Say each covered word, then touch it. Touch it a second time if you had not known it.'), ul), say, h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: record }, 'Record this sheet'), h('button', { class: 'btn', onclick: function () { [].forEach.call(ul.querySelectorAll('.hw:not(.on)'), function (b) { b.className = 'hw on'; }); } }, 'Uncover everything without recording'), h('a', { class: 'btn', href: '#learn-' + t.id }, 'Read the topic'))]);
  }

  /* ---------- practise ---------- */
  function practise(F) {
    var tab = F.arg.indexOf('apart') === 0 ? 'apart' : 'mixed'; F.box.appendChild(U.subTabs(F, [['mixed', 'Mixed sequence'], ['apart', 'Tell them apart']], tab)); (tab === 'apart' ? apart : mixed)(F, F.arg.slice(6));
  }
  /* No two neighbouring cards share a field or a kind; what is due or was missed comes first within each field */
  function sequence(n, fields) {
    var by = {}, out = [], lf = '', ld = '', used = {}; DK.forEach(function (d) { if (/^(sequences|palaces|own)$/.test(d.id)) return; order(mix(cards(d))).forEach(function (x) { if (!x[1] || fields.indexOf(x[1]) < 0) return; var a = by[x[1]] = by[x[1]] || {}; (a[d.id] = a[d.id] || []).push(x[0]); }); });
    var fs = Object.keys(by); if (!fs.length) return []; for (var g = 0; out.length < n && g < n * 6; g++) { var c = mix(fs.filter(function (f) { return fs.length < 2 || f !== lf; }))[0], ks = Object.keys(by[c]).filter(function (k) { return by[c][k].length; }), k = mix(ks.filter(function (z) { return ks.length < 2 || z !== ld; }))[0], id; if (!k) continue; id = by[c][k].shift(); if (used[id]) continue; used[id] = 1; lf = c; ld = k; out.push(id); } return out;
  }
  function mixed(F) {
    var V = J.S().vis, set = V.mix || (V.mix = { f: FL.slice(), n: 10 }), box = h('div', { class: 'stack' }); start();
    function start() {
      box.innerHTML = ''; U.add(box, [h('section', { class: 'card stack' }, h('h2', null, 'A sequence in which the subject changes with every card'), h('p', null, 'Studying one chapter at a time feels easier, because each question announces its subject. Here a map may follow a historian, and a ruler may follow a cause, so that you first have to recognise what is being asked.'), h('div', { class: 'fldbar', role: 'group', 'aria-label': 'Fields to be mixed' }, FL.map(function (i) { var f = J.field(i); return h('button', { type: 'button', class: 'f-' + i, 'aria-pressed': String(set.f.indexOf(i) >= 0), onclick: function () { var k = set.f.indexOf(i); if (k >= 0) { if (set.f.length > 2) set.f.splice(k, 1); else { U.toast('At least two fields are needed'); return; } } else set.f.push(i); J.save(); start(); } }, U.icon(f.ic, 16), f.t); })), U.seg([['10', '10 cards'], ['20', '20 cards'], ['30', '30 cards']], String(set.n), function (v) { set.n = +v; J.save(); }, 'Length'), h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: go }, 'Begin')))]);
    }
    function go() { box.innerHTML = ''; U.recallRun(box, sequence(set.n, set.f).map(function (id) { return function () { return dress(id); }; }), { title: 'Mixed sequence', again: start }); }
    F.box.appendChild(box);
  }

  /* ---------- two things that are easily confused ----------
     set: { a: { id, t, s }, b: …, l: [[text, 0 or 1]], type, why } */
  function hideIn(t, names) { names.forEach(function (n) { n.split(/[\s.]+/).filter(function (w) { return w.length > 3; }).forEach(function (w) { t = t.replace(new RegExp('\\b' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(’s)?\\b', 'g'), 'this scholar$1'); }); }); return t; }
  var AP = {
    historians: function () {
      var R = mix(J.RELATIONS.filter(function (r) { return r[2] === 'm' || r[2] === 'o'; })), out = null; R.some(function (r) { var P = [J.H.byId[r[0]], J.H.byId[r[1]]], S; if (!P[0] || !P[1]) return false; S = P.map(function (x) { var last = x.n.split(' ').pop(); return mix(x.i.map(function (t) { return hideIn(t, [P[0].n, P[1].n]); }).concat(x.w.slice(0, 4).filter(function (w) { return w.t.indexOf(last) < 0; }).map(function (w) { return 'Wrote “' + J.H.show(w.t) + '”' + (w.y !== null ? ' (' + (w.approx ? 'c. ' : '') + J.G.fmtYear(w.y) + ').' : '.'); }), x.c.slice(0, 2).map(function (c) { return 'Is connected with the term “' + c[0] + '”.'; }))).slice(0, 3); }); if (S[0].length < 3 || S[1].length < 3) return false; out = { a: { id: 'hi:' + P[0].id, t: P[0].n, s: P[0].life }, b: { id: 'hi:' + P[1].id, t: P[1].n, s: P[1].life }, l: S[0].map(function (t) { return [t, 0]; }).concat(S[1].map(function (t) { return [t, 1]; })), type: T.argument, unit: 'H10', why: r[3], again: 'historians' }; return true; }); return out;
    },
    books: function () {
      var out = null; mix(J.BOOK_IDS).some(function (i) { var A = J.BOOKS[i], j = mix(J.BOOK_IDS.filter(function (k) { return k !== i && J.BOOKS[k].k === A.k && U.sourceOf(k).author !== U.sourceOf(i).author && J.bookField(U.sourceOf(k)) === J.bookField(U.sourceOf(i)); }))[0], P; if (!j) return false; P = [i, j]; function st(k) { var b = J.BOOKS[k]; return [b.th, b.me, b.cr && b.cr[1] ? 'An objection to it: ' + b.cr[1] : b.cx]; } function t(k) { return U.sourceOf(k).title.split(':')[0]; } out = { a: { id: 'bk:' + i, t: t(i), s: U.sourceOf(i).author }, b: { id: 'bk:' + j, t: t(j), s: U.sourceOf(j).author }, l: st(i).map(function (x) { return [x, 0]; }).concat(st(j).map(function (x) { return [x, 1]; })), type: T.argument, unit: (U.sourceOf(i).units || [])[0], why: 'Both books belong to the theme “' + J.THEMES[A.k] + '”. The first argues: ' + A.th + ' The second argues: ' + J.BOOKS[j].th }; return P.length === 2; }); return out;
    },
    rulers: function () {
      var f = U.curField(['anc', 'med', 'mod']), D = mix(J.dyn.filter(function (d) { return d.live.length > 3 && (!f || fid(d.u) === f); })), out = null; D.some(function (d) { var K = mix(d.kings.map(function (k, i) { return [k, i]; }).filter(function (x) { return !x[0].skip && x[0].f.split(';').length > 1; })).slice(0, 2); if (K.length < 2) return false; function st(k) { return ['Ruled ' + k.r + '.'].concat(k.f.split(';').map(function (z) { z = z.trim(); return z.charAt(0).toUpperCase() + z.slice(1) + '.'; })).slice(0, 4); } out = { a: { id: 'cd:k|' + d.id + '|' + K[0][1], t: K[0][0].n, s: d.name }, b: { id: 'cd:k|' + d.id + '|' + K[1][1], t: K[1][0].n, s: d.name }, l: st(K[0][0]).map(function (x) { return [x, 0]; }).concat(st(K[1][0]).map(function (x) { return [x, 1]; })), type: T.person, unit: d.u, why: K[0][0].n + ' ruled ' + K[0][0].r + ', and ' + K[1][0].n + ' ruled ' + K[1][0].r + '.' }; return true; }); return out;
    },
    events: function () {
      var f = U.curField(['anc', 'med', 'mod']), E = mix(Object.keys(J.DOSSIER).filter(function (i) { return !f || fid(J.events[i].u) === f; })), out = null; function words(t) { return t.split(/[^A-Za-z]+/).filter(function (w) { return w.length > 4 && !/^(Battle|Treaty|First|Second|Third|Foundation|founded|begins|becomes)$/.test(w); }); } function st(i) { var d = J.DOSSIER[i], w = words(J.events[i].t); return (d.ca || []).concat(d.co || []).filter(function (t) { return !w.some(function (x) { return t.indexOf(x) >= 0; }); }).slice(0, 3); }
      E.some(function (i) { var A = st(i), e = J.events[i], j; if (A.length < 2) return false; j = E.filter(function (k) { return k !== i && fid(J.events[k].u) === fid(e.u) && J.kindOf(J.events[k]) === J.kindOf(e) && Math.abs(J.events[k].y - e.y) < 90 && J.events[k].y !== e.y && st(k).length > 1; }).sort(function (a, b) { return Math.abs(J.events[a].y - e.y) - Math.abs(J.events[b].y - e.y); })[0]; if (!j) return false; out = { a: { id: 'ev:' + i, t: e.t, s: J.eventYear(e) }, b: { id: 'ev:' + j, t: J.events[j].t, s: J.eventYear(J.events[j]) }, l: A.map(function (x) { return [x, 0]; }).concat(st(j).map(function (x) { return [x, 1]; })), type: T.cause, unit: e.u, why: 'The statements are causes and consequences of the two events. ' + (e.y < J.events[j].y ? e.t : J.events[j].t) + ' came first.' }; return true; }); return out;
    }
  };
  function apart(F, k) {
    var NM = { historians: 'Two scholars', books: 'Two books', rulers: 'Two rulers', events: 'Two events' }, box = h('div', { class: 'stack' }); if (!AP[k]) k = 'historians';
    U.add(F.box, [U.seg(Object.keys(NM).map(function (x) { return [x, NM[x]]; }), k, function (v) { F.go('apart-' + v); }, 'What is compared'), k === 'rulers' || k === 'events' ? U.fieldBar(['anc', 'med', 'mod'], U.route) : null, box]); step();
    function step() {
      box.innerHTML = ''; var s = AP[k](), L, pick, list, foot, t0 = Date.now(), chk; if (!s) { box.appendChild(U.empty('No pair could be formed', 'Choose another field.')); return; } L = mix(s.l); pick = L.map(function () { return -1; }); foot = h('div', { class: 'stack', 'aria-live': 'polite' }); chk = h('button', { class: 'btn primary', disabled: true, onclick: check }, 'Check');
      list = h('ul', { class: 'sort2' }, L.map(function (x, i) { return h('li', null, h('p', null, x[0]), h('div', { class: 'two', role: 'group', 'aria-label': 'Belongs to' }, [s.a, s.b].map(function (y, n) { return h('button', { type: 'button', class: 'ab' + n, 'aria-pressed': 'false', onclick: function () { pick[i] = n; [].forEach.call(this.parentNode.children, function (b, z) { b.setAttribute('aria-pressed', String(z === n)); }); chk.disabled = pick.indexOf(-1) >= 0; } }, y.t); }))); })); foot.appendChild(h('div', { class: 'row' }, chk));
      function check() { var sec = (Date.now() - t0) / 2000, bad = [0, 0], ok = 0; L.forEach(function (x, i) { var li = list.children[i], g = pick[i] === x[1]; li.className = g ? 'ok' : 'no'; if (g) ok++; else { bad[x[1]]++; li.firstChild.appendChild(h('b', null, ' It belongs to ' + (x[1] ? s.b : s.a).t + '.')); } [].forEach.call(li.querySelectorAll('button'), function (b) { b.disabled = true; }); }); [s.a, s.b].forEach(function (y, n) { MEM.put(y.id, bad[n] ? 0 : 2, s.type, sec, s.unit); if (y.id.slice(0, 3) === 'cd:') J.rateCard(y.id.slice(3), bad[n] ? 0 : 2); }); U.sound(ok === L.length ? 'good' : 'bad'); foot.innerHTML = ''; U.add(foot, [h('div', { class: 'explain' + (ok === L.length ? '' : ' no') }, h('p', { class: 'verdict' }, ok + ' of ' + L.length + ' in the right place'), h('p', null, s.why)), h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: step }, 'Another pair'))]); foot.querySelector('.btn').focus({ preventScroll: true }); }
      U.add(box, [h('section', { class: 'rc' }, h('p', { class: 'rc-ask' }, 'Which statement belongs to which?'), h('div', { class: 'vs2' }, [s.a, s.b].map(function (y, n) { return h('div', { class: 'ab' + n }, h('b', null, y.t), h('span', { class: 'small' }, y.s || '')); })), list, foot)]);
    }
  }

  /* ---------- examine ---------- */
  function examine(F) {
    var box = h('div', { class: 'stack' }); U.add(F.box, [box]); start();
    function start() { box.innerHTML = ''; U.add(box, [h('section', { class: 'card stack' }, h('h2', null, 'Twelve cards without help'), h('p', null, 'There are no hints, covers or signs. Write what you remember, compare it with the answer and judge it strictly. Only an answer that would have earned the mark counts as recalled.'), U.fieldBar(FL, U.route), h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: go }, 'Begin')))]); }
    function go() { var f = U.curField(FL); box.innerHTML = ''; J.on && J.on('visual-run', keep); U.recallRun(box, sequence(12, f ? [f] : FL).map(function (id) { return function () { return dress(id, { strict: 1, write: 1, more: null }); }; }), { title: 'Without help', again: start, againT: 'Another test' }); }
    function keep(got) { if (!box.isConnected || !got.length) return; J.labResult('memory-test', got.filter(function (g) { return g[1] === 2; }).length, got.length, null, Math.max(1, Math.round(got.reduce(function (n, g) { return n + g[2]; }, 0) / 60))); }
  }

  /* ---------- the dashboard ---------- */
  function group(id) {
    var k = id.split(':')[0], x = id.slice(k.length + 1), a, t, c; if (k === 'ev') { a = J.events[+x]; t = a && J.topic(J.CLASS.event(a)); return t ? [t.id, t.t, 'learn-' + t.id] : null; }
    if (k === 'bk') return J.BOOKS[x] ? ['b' + J.BOOKS[x].k, 'Books: ' + J.THEMES[J.BOOKS[x].k].toLowerCase(), 'memory-cards-memorise-cards-books-' + J.BOOKS[x].k] : null;
    if (k === 'hi') { a = J.H.byId[x]; t = a && J.H.school[a.s[0]]; return t ? ['s' + t.id, 'Historians: ' + J.H.schoolName(t.n), 'memory-cards-memorise-cards-historians-' + t.id] : null; }
    if (k === 'st') { a = J.stageOf(x); return a ? ['m' + a.s.id, a.s.t, 'map-explorer-memorise-' + a.s.id] : null; }
    if (k === 'nd') { a = J.CHARTS[x.split('.')[0]]; return a ? ['c' + a.id, a.t, 'flowcharts-memorise-' + a.id] : null; }
    if (k === 'cd') { c = J.getCard(x); if (!c) return null; a = x.split('|'); return c.tid ? [c.tid, J.topic(c.tid) ? J.topic(c.tid).t : c.src, 'learn-' + c.tid] : ['t' + a[1], c.src, 'memory-cards-memorise-cards-' + (a[0] === 'k' ? 'rulers-' : 'facts-') + a[1]]; }
    if (k === 'sq') return ['sq', 'Sequences of events', 'chronology-games-revise']; if (k === 'pl') return ['pl', 'Places on the map', 'map-explorer-revise']; if (k === 'pr') return ['pr', 'Memory palaces', 'timeline-lab-memorise-palace']; if (k === 'wv') return ['wv', 'Events of world history', 'timeline-lab-revise']; return null;
  }
  function chance(r) { return !r[10] ? 0 : J.recallNow(r[5], r[4]); }
  function fading() {
    var m = J.S().mem, g = {}; Object.keys(m).forEach(function (id) { var r = m[id], x; if (r[0] < 2) return; x = group(id); if (!x) return; var y = g[x[0]] || (g[x[0]] = { t: x[1], href: x[2], n: 0, s: 0, a: 0 }); y.n++; y.s += chance(r); y.a += r[0]; });
    return Object.keys(g).map(function (k) { return g[k]; }).filter(function (y) { return y.n >= 3; }).sort(function (a, b) { return a.s / a.n - b.s / b.n; });
  }
  function revise(F) {
    var m = J.S().mem, all = Object.keys(m).filter(function (k) { return J.CARDS[k.split(':')[0]]; }), run = F.arg.indexOf('run') === 0, f = run ? '' : U.curField(FL), weak = MEM.weak('').filter(function (id) { var a; if (!J.CARDS[id.split(':')[0]]) return false; if (!f) return true; a = MEM.about(id); return a && a.f && a.f.id === f; }), box = h('div', { class: 'stack' });
    if (!all.length) { F.box.appendChild(U.empty('Nothing has been recalled yet', 'The dashboard fills with your own answers. Begin with any deck, and each card will be counted here by whether you knew it without help.', h('a', { class: 'btn primary', href: '#' + ID + '-explore' }, 'Choose a deck'))); return; }
    function start() { F.box.innerHTML = ''; F.box.appendChild(box); U.recallRun(box, separate(weak).slice(0, 15).map(function (id) { return function () { return dress(id); }; }), { title: 'What is fading', noneT: 'Nothing is due', none: 'Every item that you have tried is still within its interval.', again: function () { U.go(ID + '-revise'); U.route(); }, againT: 'Return to the dashboard' }); }
    if (run) return start();
    var n = { durable: 0, building: 0, due: 0, lost: 0 }, by = {}; all.forEach(function (id) { var s = MEM.state(id), a = MEM.about(id), k = a && a.f ? a.f.id : 'gen'; n[s]++; (by[k] = by[k] || []).push(id); });
    var tried = all.reduce(function (z, id) { return z + m[id][0]; }, 0), alone = all.reduce(function (z, id) { return z + m[id][1]; }, 0), sec = all.reduce(function (z, id) { return z + m[id][9]; }, 0), G = fading();
    U.add(F.box, [h('section', { class: 'card stack' }, h('h2', null, weak.length ? U.n(weak.length, 'item') + ' should be recalled today' : 'Nothing is due today'), h('p', null, 'You have tried to recall ' + U.n(all.length, 'item') + ' in ' + U.n(tried, 'attempt') + '. ' + U.pct(alone, tried) + ' per cent of the attempts succeeded without a hint, after ' + Math.max(1, Math.round(sec / tried)) + ' seconds on average.'), h('div', { class: 'row' }, weak.length ? h('button', { class: 'btn primary', onclick: start }, 'Recall ' + (weak.length > 15 ? 'the weakest fifteen' : weak.length === 1 ? 'it now' : 'them now')) : null, h('a', { class: 'btn', href: '#' + ID + '-practise-mixed' }, 'Take a mixed sequence'))),
      h('section', { class: 'stack' }, h('h2', null, 'Recall by field'), key(), h('div', { class: 'scrollx' }, h('table', { class: 'tbl memtbl' }, h('thead', null, h('tr', null, ['Field', 'State of the items', 'Durable', 'Not yet', 'Due', 'Missed'].map(function (x) { return h('th', { scope: 'col' }, x); }))), h('tbody', null, J.FIELDS.map(function (x) { return x.id; }).concat('gen').filter(function (k) { return by[k]; }).map(function (k) { var s = stack(by[k]), c = s.count; return h('tr', null, h('th', { scope: 'row' }, k === 'gen' ? 'General paper' : U.field(k)), h('td', null, s), h('td', { class: 'num' }, String(c.durable)), h('td', { class: 'num' }, String(c.building)), h('td', { class: 'num' }, String(c.due)), h('td', { class: 'num' }, String(c.lost))); }))))),
      h('section', { class: 'stack' }, h('h2', null, 'What is most likely to have faded'), G.length ? h('ul', { class: 'fade' }, G.slice(0, 8).map(function (g) { var p = Math.round(g.s / g.n * 100); return h('li', null, h('a', { href: '#' + g.href }, g.t), h('span', { class: 'fbar', role: 'img', 'aria-label': p + ' per cent' }, h('i', { style: { width: Math.max(1.5, p) + '%' } })), h('b', { class: 'num' }, p + '%'), h('span', { class: 'small muted' }, U.n(g.a, 'attempt') + ' on ' + U.n(g.n, 'item'))); })) : h('p', { class: 'muted' }, 'An estimate is given for a subject as soon as three of its items have been asked at least twice. Until then a percentage would mean nothing.'),
        U.fold('How the estimate is made', h('div', { class: 'stack' }, h('p', null, 'Each success after an interval lengthens the time over which an item is likely to be remembered, and each failure shortens it. The estimate is the chance of recalling the item today, given that time and the days since your last attempt. An item missed at the last attempt counts as nought, whatever its history.'), h('p', null, 'The figure for a subject is the average of its items. It rests only on your own attempts to recall them, and it says nothing about items that you have never tried.')))),
      h('section', { class: 'stack' }, h('h2', null, 'Recommended next'), h('ul', { class: 'linklist reco' }, J.recommend().map(function (r) { return h('li', null, h('a', { href: '#' + r.href }, r.t), h('span', { class: 'small muted sub' }, r.d)); }))),
      U.fold('Every item with its state', h('div', { class: 'scrollx' }, U.table(['Item', 'Kind', 'State', 'Attempts', 'Without help'], all.map(function (id) { var a = MEM.about(id); return a ? [h('a', { href: '#' + a.href }, a.t.length > 90 ? a.t.slice(0, 88) + '…' : a.t), a.kind, MEM.pill(id), String(m[id][0]), String(m[id][1])] : null; }).filter(Boolean).slice(0, 300))), false, U.n(all.length, 'item'))]);
  }
  /* Neighbouring cards of one kind are pulled apart as far as possible */
  function separate(ids) { return J.learner.interleave ? J.learner.interleave(ids, function (id) { var a = MEM.about(id); return (a && a.f ? a.f.id : '') + id.split(':')[0]; }) : ids; }

  J.V[ID] = function (root, param) { var F = U.studio(root, ID, param); ({ explore: explore, memorise: memorise, practise: practise, examine: examine, revise: revise })[F.mode](F); };
})(window.JRF);
