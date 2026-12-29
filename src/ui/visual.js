/* What the ten workspaces of the visual learning studio share: the record of recall, pictures with their captions and
   sources, the five modes, the staged recall card and the opening page. */
(function (J) {
  'use strict';
  var U = J.UI, h = U.h; if (U.studio) return;

  /* ---------- workspaces and modes ---------- */
  J.MODES = [
    ['explore', 'Explore', 'Images, maps and detailed explanations'],
    ['memorise', 'Memorise', 'Visual associations, staged cards and mnemonics'],
    ['practise', 'Practise', 'Puzzles, matching and reconstruction, with hints'],
    ['examine', 'Examine', 'Examination questions without assistance'],
    ['revise', 'Revise', 'What your own record shows to be weak']
  ];
  J.STUDIO = [
    { id: 'timeline-lab', t: 'Timeline lab', sub: 'Historical chronology', ic: 'clock', d: 'Events, reigns, books and developments elsewhere on one true scale. Each event opens with its causes, people, places, interpretations and past questions.',
      m: { explore: 'Choose a period and move along it. Distances on the line are proportional to the years between events, so long silences and crowded decades are both visible.', memorise: 'Fix a few landmark dates first, then attach lesser events to them, walk through a sequence step by step, or place each theme of a reign in a room of a palace.', practise: 'Place events in relation to the landmarks: between two of them, in the same decade, or outside the period altogether.', examine: 'Ten chronology questions in the examination format. No hint is offered, and the answers are shown only at the end.', revise: 'Events that you have missed, or that are due to be recalled again.' } },
    { id: 'book-library', t: 'Book library', sub: 'Books and authors', ic: 'library', d: 'The books of the syllabus on a shelf, each with its argument, method, school, critics and place in the order of publication.',
      m: { explore: 'Filter the shelf by field, period, school, theme or your own state of reading, and open a book to see its identity card.', memorise: 'Each book keeps one colour and one symbol. Learn the association here; the symbol is taken away as soon as you are tested.', practise: 'Match books with authors, years, arguments, schools, methods and critics in seven levels, or identify a book from clues given one at a time.', examine: 'Examination questions on books, authors and arguments, without hints.', revise: 'Books whose author, date or argument you could not recall.' } },
    { id: 'map-explorer', t: 'Map explorer', sub: 'Historical geography', ic: 'map', d: 'Territory, campaigns and trade shown stage by stage, with a slider for time and questions that follow from what the map shows.',
      m: { explore: 'Move the slider to see how the extent of a power changed. Every stage states who ruled, what was gained or lost, and why.', memorise: 'The same stages with the names covered. Say what the map shows before you uncover it.', practise: 'Identify a territory from its outline, locate a battle, and connect an expansion with the ruler responsible for it.', examine: 'Ten map questions without labels or hints.', revise: 'Places and stages that you could not identify.' } },
    { id: 'memory-cards', t: 'Memory cards', sub: 'Active recall', ic: 'cards', d: 'Cards that reveal their answer in stages and record whether you needed a hint, how long you took and whether you remembered unaided.',
      m: { explore: 'Every deck of the platform, with the number of cards that you have learned from each.', memorise: 'A card asks first, offers a hint second and gives the answer last. Your own mnemonics can be written beside it.', practise: 'A mixed sequence from several fields. Changing the subject between questions is harder than studying one theme, and it is what an examination does.', examine: 'The same cards without hints. Write the answer before you see it.', revise: 'The memory dashboard: what is durable, what is fading and what has never been recalled unaided.' } },
    { id: 'flowcharts', t: 'Flowchart studio', sub: 'Historical processes', ic: 'flow', d: 'Causes, events and consequences drawn as connected steps. The charts distinguish what caused an event from what merely came before it.',
      m: { explore: 'Select any step for its explanation, the historians who have discussed it and the interpretations that dispute it.', memorise: 'The labels are covered. Work out each step from its neighbours, then uncover it.', practise: 'Rebuild a chart, supply a missing connection, or find the one causal link that is false.', examine: 'The chart is withdrawn and turned into questions.', revise: 'Steps that you have not been able to place.' } },
    { id: 'historian-hub', t: 'Historian hub', sub: 'Scholarly profiles', ic: 'portrait', d: 'Historians as people in a conversation: whom they followed, whom they opposed, where they worked and what they wrote.',
      m: { explore: 'Select a scholar to see the lines of influence, association, similarity and disagreement that lead to others.', memorise: 'Two-sided cards. A scholar counts as learned only after you have answered several different kinds of question correctly.', practise: 'Identify a scholar from an argument, a book, an opponent or a decade, with clues that become easier.', examine: 'Examination questions on schools, methods and interpretations.', revise: 'Scholars of whom one kind of knowledge is still missing.' } },
    { id: 'chronology-games', t: 'Chronology games', sub: 'Sequence challenges', ic: 'puzzle', d: 'Ordering puzzles that become harder as you improve, sequences with missing or misplaced parts, and a year to be rebuilt from memory.',
      m: { explore: 'Guided sequences, one event at a time, with the movement on the map and what changed at each step.', memorise: 'Read a sequence through, then cover the dates or the events and say them.', practise: 'Order, restore and rebuild. The level rises after three correct answers without help and falls after two failures.', examine: 'Five sequences against the clock, marked at the end.', revise: 'Sequences in which something was out of place.' } },
    { id: 'revision-vault', t: 'Revision vault', sub: 'Personal collections', ic: 'vault', d: 'Your own notebook of saved events, books, scholars, pictures and maps, with notes, highlighted dates and booklets to print.',
      m: { explore: 'Everything that you have saved, arranged in collections of your own.', memorise: 'Cards made from the material that you have saved.', practise: 'Only the saved material that you have forgotten.', examine: 'Examination questions on the topics of your saved material.', revise: 'Saved material whose recall falls due, and a booklet of it to print.' } },
    { id: 'mind-maps', t: 'Mind map lab', sub: 'Conceptual connections', ic: 'mind', d: 'A map of every major topic with its events, dates, people, books, interpretations and related units, which you can edit.',
      m: { explore: 'Open the branches one by one, or add branches of your own.', memorise: 'The answers are covered. Uncover a branch only after you have said what it holds.', practise: 'Several branches are missing. Put each one back where it belongs.', examine: 'Only the theme is given. Write what you remember, then compare it with the map.', revise: 'Maps that you could not rebuild.' } },
    { id: 'error-review', t: 'Error notebook', sub: 'Mistake correction', ic: 'flag', d: 'Mistakes grouped by cause, turned into correct statements to be learned and then tested again.',
      m: { explore: 'Why marks are being lost, and on what.', memorise: 'The correct statement for each question that you have missed, with the decisive word covered.', practise: 'The missed questions again, with their explanations.', examine: 'The missed questions as a short test without help.', revise: 'Mistakes whose repeat falls due today.' } }
  ];
  J.studioOf = function (id) { return J.STUDIO.filter(function (s) { return s.id === id; })[0]; };

  /* ---------- the record of recall ----------
     An item is durable only when it has been recalled without help on three separate days spread over at least a week,
     with no failure since. A success with a hint is recorded but does not count towards that. */
  var T = { date: 1, order: 2, cause: 4, place: 8, person: 16, author: 32, argument: 64, school: 128, method: 256, critic: 512, quote: 1024, image: 2048, fact: 4096, work: 8192 };
  var MEM = (J.mem = { T: T });
  var ST = MEM.STATES = { fresh: 'Not yet tried', lost: 'Missed last time', due: 'Due to be recalled', building: 'Recalled, not yet durable', durable: 'Durable' };
  MEM.rec = function (id) { return J.S().mem[id] || null; };
  MEM.state = function (id) {
    var r = MEM.rec(id), d = J.date.num(); if (!r) return 'fresh'; if (!r[10]) return 'lost';
    if (r[4] < d && d - r[4] >= J.interval(r[5])) return 'due';
    return r[6] >= 3 && r[11] - r[7] >= 7 ? 'durable' : 'building';
  };
  /* res: 2 recalled unaided, 1 recalled with help, 0 not recalled */
  MEM.put = function (id, res, type, sec, unit, part) {   // part: kinds of question that were known although something else was missed
    var S = J.S(), d = J.date.num(), r = S.mem[id] || [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]; sec = Math.min(180, Math.max(0, Math.round(sec || 0)));
    r[5] = Math.round(J.nextStability(r[0] ? r[5] : 0, r[4], res > 0, res === 2 ? 0 : 1, r[3]) * 100) / 100; r[0]++;
    if (res === 2) { r[1]++; if (!r[6]) { r[6] = 1; r[7] = d; } else if (r[11] !== d) r[6]++; r[11] = d; r[8] |= type || T.fact; }
    else if (res === 1) { r[2]++; r[8] |= part || 0; } else { r[3]++; r[6] = 0; r[7] = 0; }
    r[4] = d; r[9] += sec; r[10] = res; S.mem[id] = r;
    J.activity('visual', Math.max(.15, sec / 60), unit); J.addXP(res === 2 ? 3 : 1, 'visual'); J.save(); return r;
  };
  MEM.next = function (id) { var r = MEM.rec(id), n; if (!r) return ''; if (!r[10]) return 'It will be asked again today.'; n = J.interval(r[5]); return 'It comes back in ' + U.n(n, 'day') + (r[6] >= 3 && r[11] - r[7] >= 7 ? ' and counts as durable.' : r[6] ? '. Recalled unaided on ' + U.n(r[6], 'day') + ' so far.' : '.'); };
  MEM.kinds = function (id) { var r = MEM.rec(id), n = 0, m = r ? r[8] : 0; while (m) { n += m & 1; m >>= 1; } return n; };
  MEM.has = function (id, type) { var r = MEM.rec(id); return !!(r && r[8] & T[type]); };
  MEM.list = function (prefix, states) { return Object.keys(J.S().mem).filter(function (k) { return (!prefix || k.indexOf(prefix) === 0) && (!states || states.indexOf(MEM.state(k)) >= 0); }); };
  MEM.weak = function (prefix) { var m = J.S().mem; return MEM.list(prefix, ['lost', 'due']).sort(function (a, b) { return m[a][10] - m[b][10] || J.recallNow(m[a][5], m[a][4]) - J.recallNow(m[b][5], m[b][4]); }); };
  MEM.pill = function (id) { var s = MEM.state(id); return h('span', { class: 'pill ' + ({ durable: 'good', building: 'accent', due: 'warn', lost: 'bad' }[s] || 'line') }, ST[s]); };
  /* One recall card for any item of the record. Each workspace registers here how its own items are asked; o.strict takes
     away signs, covers and other cues. */
  J.CARDS = {};
  MEM.card = function (id, o) { var k = id.split(':')[0], f = J.CARDS[k], c = f ? f(id.slice(k.length + 1), o || {}) : null, i; if (c && o) for (i in o) c[i] = o[i]; return c; };
  /* What an item is called and where it is studied */
  MEM.about = function (id) {
    var k = id.split(':')[0], x = id.slice(k.length + 1), e, r;
    if (k === 'ev') { e = J.events[+x]; return e ? { t: e.t, href: 'event-' + x, f: J.fieldOf(e.u), kind: 'Event' } : null; }
    if (k === 'wv') { e = J.WORLD[+x]; return e ? { t: e.t, href: 'event-w' + x, f: J.field('wor'), kind: 'Event' } : null; }
    if (k === 'bk') { r = (J.LIB || []).filter(function (b) { return b.id === x; })[0]; return r ? { t: r.title, href: 'book-library-explore-' + x, f: J.bookField(r), kind: 'Book' } : null; }
    if (k === 'wk') { r = J.H.works[+x]; return r ? { t: J.H.show(r.w.t), href: 'histo-' + r.h.id, f: J.field('his'), kind: 'Work' } : null; }
    if (k === 'hi') { r = J.H.byId[x]; return r ? { t: r.n, href: 'historian-hub-explore-' + x, f: J.field('his'), kind: 'Historian' } : null; }
    if (k === 'pl') { r = J.places.filter(function (p) { return p.n === x; })[0]; return r ? { t: r.n, href: 'map-explorer-revise', kind: 'Place' } : null; }
    if (k === 'st') { r = (J.STAGES || []).filter(function (s) { return x.indexOf(s.id + '.') === 0; })[0]; e = r && r.s[+x.split('.')[1]]; return e ? { t: r.t + ', ' + e.w, href: 'map-explorer-explore-' + r.id, f: J.field(r.f), kind: 'Map' } : null; }
    if (k === 'nd') { r = (J.CHARTS || {})[x.split('.')[0]]; e = r && r.n[x.split('.')[1]]; return e ? { t: e.t, href: 'flowcharts-explore-' + x.split('.')[0], f: J.field(r.f), kind: 'Step in ' + r.t } : null; }
    if (k === 'sq') { r = (J.SEQ || []).filter(function (s) { return s.id === x; })[0]; return r ? { t: r.t, href: 'chronology-games-explore-' + x, f: J.field(r.f), kind: 'Sequence' } : null; }
    if (k === 'mm') { r = J.topic(x); return r ? { t: r.t, href: 'mind-maps-explore-' + x, f: J.fieldOf(r.u, x), kind: 'Mind map' } : null; }
    if (k === 'cd') { r = J.getCard ? J.getCard(x) : null; return r ? { t: x.charAt(0) === 'c' ? '“' + U.plain(r.back) + '” (' + r.src + ')' : U.plain(r.front).split('\n')[0].replace(/[?.:]$/, ''), href: 'memory-cards-revise', f: J.fieldOf(r.u, r.tid), kind: 'Card' } : { t: 'A flashcard', href: 'memory-cards-revise', kind: 'Card' }; }
    if (k === 'vo') { r = J.S().vault.filter(function (v) { return v.k === 'own' && v.r === x; })[0]; return r ? { t: r.t, href: 'revision-vault-explore-chart', f: J.field(r.f), kind: 'Your own date' } : null; }
    if (k === 'vq') { r = J.G.get(x); return r ? { t: J.QZ.head(r, 70).replace(/[:?.]$/, ''), href: 'revision-vault-explore', f: J.fieldOf(r.u, r.topic), kind: 'Saved question' } : null; }
    if (k === 'im') { r = (J.PICS || {})[x]; return r ? { t: r.cap.split('. ')[0].replace(/\.$/, ''), href: 'revision-vault-explore', f: J.field(r.fl), kind: 'Picture' } : null; }
    if (k === 'vc') { e = MEM.about(x.split('~')[0]) || {}; r = (J.LIB || []).filter(function (b) { return b.id === x.split('~')[1]; })[0]; return r && e.t ? { t: e.t + ' and ' + r.title, href: 'revision-vault-explore-links', f: e.f, kind: 'Connection' } : null; }
    if (k === 'er') { r = J.G.get(x); if (!r) return null; var X = J.truth && J.truth(r), l0 = X && X.l[0].length > 1 ? X.l[0].map(function (z) { return z.c === undefined ? z : '…'; }).join('').replace(/\.$/, '') : J.QZ.head(r, 70).replace(/[:?.]$/, ''); return r ? { t: l0, href: 'error-review-memorise', f: J.fieldOf(r.u, r.topic), kind: 'Mistake' } : null; }
    return null;
  };

  /* ---------- pictures ----------
     J.PICS[id] = { f file, w, h, alt, cap, by, date, src, page, lic, licurl, kind }. Nothing is shown without these. */
  var KIND = U.PICKIND = { original: ['Work of the period', 'This is a work made in the period that it shows, or very close to it.'], photo: ['Photograph', 'This is a photograph of the site, the building or the object itself.'], later: ['Later depiction', 'This was made long after the event or person that it shows. It is evidence of how a later age imagined the subject, not of how the subject looked.'], reconstruction: ['Modern reconstruction', 'This is a modern reconstruction. It is not a historical source.'], map: ['Map', 'This is a map or a document of the kind described in the caption.'] };
  function base() { return J.BUNDLE.img || 'build/img/'; }
  U.hasPic = function (id) { return !!(J.PICS && J.PICS[id]); };
  U.pic = function (id, o) {
    o = o || {}; var p = (J.PICS || {})[id]; if (!p) return null;
    var im = h('img', { src: base() + p.f, width: String(p.w), height: String(p.h), alt: o.hide ? 'An image to be identified' : o.bare === 'mute' ? '' : p.alt, loading: 'lazy', decoding: 'async' });
    im.addEventListener('error', function () { var t = h('span', { class: 'pic-none' }, o.hide ? 'The image could not be loaded.' : 'The image could not be loaded. It shows: ' + p.alt); if (im.parentNode) im.parentNode.replaceChild(o.bare ? h('span', { class: 'pic-none', 'aria-hidden': 'true' }) : t, im); });
    if (o.bare) return im;
    var fig = h('figure', { class: 'pic' + (o.cls ? ' ' + o.cls : '') }, h('button', { type: 'button', class: 'pic-open', 'aria-label': o.hide ? 'The image to be identified' : 'Enlarge the image and read its record', onclick: function () { if (!o.hide) U.picInfo(id); } }, im));
    if (!o.hide) fig.appendChild(h('figcaption', null, h('b', null, KIND[p.kind][0] + '.'), ' ' + p.cap, h('span', { class: 'cred' }, [p.by, p.src].filter(Boolean).join(', ') + '. ' + p.lic + '.')));
    return fig;
  };
  U.picInfo = function (id) {
    var p = J.PICS[id], m; if (!p) return;
    m = U.modal(h('div', { class: 'stack' }, h('div', { class: 'row between' }, h('h2', null, 'About this image'), U.closeBtn(function () { m.close(); })), h('div', { class: 'pic-big' }, U.pic(id, { bare: 1 })), h('p', null, p.cap), h('p', null, KIND[p.kind][1]),
      h('dl', { class: 'chron rec' }, [['Maker', p.by || 'Not recorded'], ['Date', p.date], ['Collection or source', p.src], ['Licence', p.lic]].filter(function (x) { return x[1]; }).map(function (x) { return h('div', null, h('dt', null, x[0]), h('dd', null, x[1])); })),
      h('p', { class: 'small muted' }, 'The copy shown here has been reduced in size and in some cases trimmed at the edges.'),
      h('div', { class: 'row' }, h('a', { class: 'btn', href: p.page, target: '_blank', rel: 'noopener' }, 'Open the original record'), p.licurl ? h('a', { class: 'btn', href: p.licurl, target: '_blank', rel: 'noopener' }, 'Read the licence') : null, J.vault ? J.vault.button('pic', id) : null, J.vault ? J.vault.write('pic', id, 'Write on this image', function () { m.close(); }) : null)), { label: 'About this image', cls: 'wide' });
  };
  /* A portrait where a free one exists, otherwise the initials; the two are never confused with each other */
  U.portrait = function (hid, name, size) {
    var id = 'h-' + hid, el = h('span', { class: 'face', style: { '--s': (size || 56) + 'px' } });
    if (hid && U.hasPic(id)) el.appendChild(U.pic(id, { bare: 'mute' }));
    else el.appendChild(h('span', { class: 'mono', 'aria-hidden': 'true' }, String(name || '').replace(/\(.*?\)/g, '').replace(/^(Sir|Dr|Lord|King|Sultan) /, '').split(/[\s.\-]+/).filter(function (w) { return /^[A-Z\u00C0-\u00DE]/.test(w); }).map(function (w) { return w.charAt(0); }).filter(function (x, i, l) { return i === 0 || i === l.length - 1; }).join('')));
    return el;
  };

  /* ---------- frame of a workspace ---------- */
  U.studio = function (root, id, param) {
    var M = J.studioOf(id), m = /^(explore|memorise|practise|examine|revise)(?:-(.+))?$/.exec(param || ''), mode = m ? m[1] : 'explore', arg = (m && m[2]) || '', md = J.MODES.filter(function (x) { return x[0] === mode; })[0], box = h('div', { class: 'stack loose vs-box' });
    root.classList.add('wide'); U.crumbs([['Learning studio', 'visual'], [M.t, id + '-explore'], [md[1]]]);
    U.add(root, [h('header', { class: 'vs-head' }, h('h1', null, M.t)),
      h('nav', { class: 'vs-modes', 'aria-label': 'Modes of study' }, J.MODES.map(function (x) { return h('a', { href: '#' + id + '-' + x[0], 'aria-current': x[0] === mode ? 'page' : null }, x[1]); })),
      h('p', { class: 'vs-note' }, M.m[mode]), box]);
    return { id: id, mode: mode, arg: arg, box: box, root: root, go: function (a, other) { U.go(id + '-' + (other || mode) + (a ? '-' + a : '')); } };
  };
  /* A second choice inside a mode, kept in the address so that a page can be bookmarked */
  U.subTabs = function (F, list, cur) { return h('nav', { class: 'subtabs', 'aria-label': 'Exercises' }, list.map(function (x) { return h('a', { href: '#' + F.id + '-' + F.mode + '-' + x[0], 'aria-current': x[0] === cur ? 'true' : null }, x[1]); })); };
  U.fieldBar = function (ids, onPick, none) {
    var V = J.S().vis, cur = ids.indexOf(V.f) >= 0 ? V.f : '';
    return h('div', { class: 'fldbar', role: 'group', 'aria-label': 'Field' }, [h('button', { type: 'button', 'aria-pressed': String(!cur), onclick: function () { V.f = ''; J.save(); onPick(''); } }, none || 'All fields')].concat(ids.map(function (i) { var f = J.field(i); return h('button', { type: 'button', class: 'f-' + i, 'aria-pressed': String(cur === i), onclick: function () { V.f = cur === i ? '' : i; J.save(); onPick(V.f); } }, U.icon(f.ic, 16), f.t); })));
  };
  U.curField = function (ids) { var f = J.S().vis.f; return ids.indexOf(f) >= 0 ? f : ''; };

  /* ---------- levels that follow the reader's proficiency ----------
     Three answers without help and without error raise the level; two failures in succession lower it. */
  U.levelOf = function (key, max) { var l = J.S().vis.lv[key]; return Math.min(max, l ? l.l : 1); };
  U.levelStep = function (key, max, ok, helped) {
    var v = J.S().vis.lv, l = v[key] || (v[key] = { l: 1, w: 0, f: 0 }), was = l.l;
    if (ok && !helped) { l.w++; l.f = 0; if (l.w >= 3 && l.l < max) { l.l++; l.w = 0; } } else if (!ok) { l.f++; l.w = 0; if (l.f >= 2 && l.l > 1) { l.l--; l.f = 0; } }
    J.save(); return l.l === was ? '' : l.l > was ? 'Three answers in succession were right without help, so the level has risen.' : 'Two attempts failed in succession, so the level has been lowered by one.';
  };
  U.levelPick = function (key, names, onPick) { var cur = U.levelOf(key, names.length); return h('label', { class: 'field lvl' }, 'Level', (function () { var s = h('select', { class: 'input', onchange: function () { J.S().vis.lv[key] = { l: +s.value, w: 0, f: 0 }; J.save(); onPick(+s.value); } }, names.map(function (n, i) { return h('option', { value: String(i + 1), selected: i + 1 === cur ? true : null }, (i + 1) + '. ' + n); })); return s; })()); };

  /* ---------- a card that asks, hints and answers in stages ----------
     o: { id, type, ask, sub, pic, hints: [text], say (text or node), more (node), unit, field, after(result), strict (no hints), write (reader types first) } */
  U.recall = function (o) {
    var t0 = Date.now(), used = 0, spent = 0, hs = o.strict ? [] : (o.hints || []).filter(Boolean), clue = h('div', { class: 'rc-hints', 'aria-live': 'polite' }), foot = h('div', { class: 'row' }), ans = h('div', { class: 'rc-ans', 'aria-live': 'polite' }), txt = o.write ? h('input', { class: 'input', 'aria-label': 'Your answer', placeholder: 'Write what you remember' }) : null, done = false;
    var el = h('section', { class: 'rc' + (o.field ? ' f-' + o.field : '') }, o.pic, h('p', { class: 'rc-ask' }, o.ask), o.sub ? h('p', { class: 'muted small' }, o.sub) : null, txt, clue, ans, foot);
    function buttons() {
      foot.innerHTML = ''; U.add(foot, [h('button', { class: 'btn primary', onclick: show }, o.write ? 'Compare with the answer' : 'Show the answer'), used < hs.length ? h('button', { class: 'btn', onclick: hint }, used ? 'Another hint' : 'Give a hint') : null]);
    }
    function hint() { clue.appendChild(h('p', null, h('b', null, 'Hint. '), hs[used++])); buttons(); foot.querySelector('.btn').focus({ preventScroll: true }); }
    function show() {
      spent = (Date.now() - t0) / 1000; if (txt) txt.disabled = true; U.add(ans, [typeof o.say === 'string' ? h('p', null, o.say) : o.say, o.more || null]); foot.innerHTML = '';
      U.add(foot, [used ? h('button', { class: 'btn good', onclick: function () { rate(1); } }, 'Recalled with the hint') : h('button', { class: 'btn good', onclick: function () { rate(2); } }, 'Recalled unaided'), h('button', { class: 'btn bad', onclick: function () { rate(0); } }, 'Not recalled')]);
      if (o.onShow) o.onShow(); foot.querySelector('.btn').focus({ preventScroll: true });
    }
    function rate(r) { if (done) return; done = true; if (o.id) MEM.put(o.id, r, o.type, spent, o.unit); foot.innerHTML = ''; foot.appendChild(h('p', { class: 'small muted' }, (r === 2 ? 'Recorded as recalled without help. ' : r ? 'Recorded as recalled with a hint, which does not yet count as learned. ' : 'Recorded as not recalled. ') + (o.id ? MEM.next(o.id) : ''))); if (o.after) o.after(r, spent, used); }
    buttons(); return el;
  };
  /* A run of such cards. list: options of U.recall or functions that return them */
  U.recallRun = function (box, list, o) {
    o = o || {}; var i = 0, got = [];
    if (!list.length) { box.appendChild(U.empty(o.noneT || 'Nothing to recall yet', o.none || 'Study some material first; it will then be asked here.', o.noneA || null)); return; }
    function draw() {
      box.innerHTML = ''; if (i >= list.length) return end();
      var x = typeof list[i] === 'function' ? list[i]() : list[i]; if (!x) { i++; draw(); return; }
      var nx = h('div', { class: 'row' }), old = x.after; x.after = function (r, s, u) { got.push([x, r, s, u]); if (old) old(r, s, u); U.sound(r ? 'good' : 'bad'); nx.appendChild(h('button', { class: 'btn primary', onclick: function () { i++; draw(); } }, i + 1 < list.length ? 'Next' : 'See the result')); nx.querySelector('.btn').focus({ preventScroll: true }); };
      U.add(box, [h('div', { class: 'row between' }, h('span', { class: 'small muted' }, (o.title ? o.title + ', ' : '') + (i + 1) + ' of ' + list.length), h('button', { class: 'linkish small', onclick: function () { i = list.length; draw(); } }, 'End here')), U.bar(U.pct(i, list.length), 'thin', 'Progress through the cards'), U.recall(x), nx]);
    }
    function end() {
      var a = got.filter(function (g) { return g[1] === 2; }).length, b = got.filter(function (g) { return g[1] === 1; }).length, m = got.filter(function (g) { return !g[1]; }), sec = got.reduce(function (n, g) { return n + g[2]; }, 0); J.emit('visual-run', got);
      if (!got.length) { if (o.back) o.back(); else U.route(); return; }
      U.add(box, [h('section', { class: 'card' }, h('h2', null, a + ' of ' + got.length + ' recalled unaided'), h('p', null, (b ? U.n(b, 'answer') + ' needed a hint. ' : '') + (m.length ? U.n(m.length, 'answer') + ' could not be recalled and will be asked again. ' : 'Nothing was missed. ') + 'The average time before the answer was shown was ' + Math.max(1, Math.round(sec / got.length)) + ' seconds.'),
        m.length ? h('ul', { class: 'flatlist' }, m.map(function (g) { return h('li', null, g[0].ask); })) : null, h('div', { class: 'row' }, m.length ? h('button', { class: 'btn primary', onclick: function () { list = m.map(function (g) { var c = {}; for (var k in g[0]) if (k !== 'after') c[k] = g[0][k]; return c; }); i = 0; got = []; draw(); } }, 'Try the missed ones again') : null, h('button', { class: 'btn' + (m.length ? '' : ' primary'), onclick: o.again || U.route }, o.againT || 'Another set')))]);
    }
    draw();
  };
  /* A test: no hints, a clock, and explanations only at the end.
     items: [{ ask, sub, pic: function, opts: [{ t, ok, l }], why, mem: [[id, type, unit]] }]   o: { limit, lab, again, title } */
  U.examRun = function (box, items, o) {
    o = o || {}; var i = 0, pick = items.map(function () { return null; }), sec = items.map(function () { return 0; }), t0 = Date.now(), left = o.limit || items.length * 60, all = left, clock = h('b', { class: 'num', role: 'timer', 'aria-label': 'Time left' }), over = false, tm = null, LT = 'ABCDEF';
    if (!items.length) { box.appendChild(U.empty('No questions could be formed', 'Choose another field.')); return; }
    function stamp() { if (i < items.length) sec[i] += (Date.now() - t0) / 1000; t0 = Date.now(); }
    function tick() { if (!box.isConnected) { clearInterval(tm); return; } clock.textContent = U.clock(Math.max(0, left)); if (left-- <= 0) end(); }
    function move(k) { stamp(); i = k; draw(); }
    function draw() {
      box.innerHTML = ''; var q = items[i], open = pick.filter(function (p) { return p === null; }).length;
      if (!q) { U.add(box, [h('section', { class: 'card' }, h('h2', null, 'Submit the test?'), h('p', null, open ? U.n(open, 'question') + ' without an answer.' : 'Every question has an answer.'), h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: end }, 'Submit'), h('button', { class: 'btn', onclick: function () { move(open ? pick.indexOf(null) : 0); } }, open ? 'Go to the first open question' : 'Look through the answers'), clock))]); return; }
      var list = h('div', { class: 'opts' }), nx = h('button', { class: 'btn primary', onclick: function () { move(i + 1); } }, i + 1 < items.length ? 'Next question' : 'Finish');
      q.opts.forEach(function (x, k) { list.appendChild(h('button', { type: 'button', class: 'opt', 'aria-pressed': String(pick[i] === k), onclick: function () { pick[i] = pick[i] === k ? null : k; [].forEach.call(list.children, function (b, j) { b.setAttribute('aria-pressed', String(pick[i] === j)); }); } }, h('span', { class: 'k' }, LT.charAt(k)), h('span', { class: 'tx' }, x.t))); });
      U.add(box, [h('div', { class: 'row between' }, h('span', { class: 'small muted' }, 'Question ' + (i + 1) + ' of ' + items.length), clock), h('section', { class: 'rc' + (q.field ? ' f-' + q.field : '') }, q.pic ? q.pic() : null, h('p', { class: 'rc-ask' }, q.ask), q.sub ? h('p', { class: 'muted small' }, q.sub) : null, list), h('div', { class: 'row between' }, h('button', { class: 'btn', disabled: !i, onclick: function () { move(i - 1); } }, 'Previous question'), nx)]);
    }
    function end() {
      if (over) return; over = true; stamp(); clearInterval(tm); box.innerHTML = ''; var good = 0;
      items.forEach(function (q, k) { var ok = pick[k] !== null && !!q.opts[pick[k]].ok; if (ok) good++; (q.mem || []).forEach(function (m) { MEM.put(m[0], ok ? 2 : 0, m[1], sec[k], m[2]); }); });
      if (o.lab) J.labResult(o.lab, good, items.length, o.unit || null, Math.max(1, Math.round((all - left) / 60)));
      U.add(box, [h('section', { class: 'card' }, h('h2', null, good + ' of ' + items.length + ' correct'), h('p', null, 'Time used: ' + U.clock(all - Math.max(0, left)) + ' of ' + U.clock(all) + '. What was missed has been marked for revision.'), h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: o.again || U.route }, 'Take another test'))),
        h('ol', { class: 'examlist' }, items.map(function (q, k) { var r = q.opts.filter(function (x) { return x.ok; })[0], p = pick[k] === null ? null : q.opts[pick[k]], ok = p && p.ok; return h('li', { class: ok ? 'ok' : 'no' }, h('p', null, h('b', null, q.ask)), q.sub ? h('p', { class: 'small muted' }, q.sub) : null, h('p', null, ok ? 'Your answer was right: ' : p ? ['You chose: ', p.t, '. The right answer: '] : 'You gave no answer. The right answer: ', h('b', null, r.t), r.l ? ' (' + r.l + ')' : '', '.'), q.why ? h('p', { class: 'small' }, q.why) : null); }))]); window.scrollTo({ top: 0 });
    }
    tm = setInterval(tick, 1000); tick(); draw();
  };
  /* Any content can be blurred part by part and uncovered by touch or by keyboard */
  U.veil = function (text, label) { var b = h('button', { type: 'button', class: 'veil', 'aria-label': 'Uncover ' + (label || 'this word'), onclick: function () { b.classList.remove('veil'); b.classList.add('unveiled'); b.removeAttribute('aria-label'); b.disabled = true; } }, text); return b; };

  /* ---------- people and books as they appear in every workspace ---------- */
  J.bookField = function (r) { var u = (r.units || [])[0]; return (u && J.fieldOf(u, (r.topics || [])[0])) || J.field('his'); };
  function initials(n) { return n.replace(/\. (?=[A-Z]\.)/g, '.'); }
  J.histoByName = function (n) { var k = initials(n || ''); return J.H && (J.H.byId[n] || J.historians.filter(function (x) { return initials(x.n) === k; })[0]); };
  /* "He explains …" becomes a sentence with the scholar's name; other forms receive the name as a heading */
  U.viewLine = function (v) {
    var H = J.histoByName(v[0]), n = H ? H.n : v[0], name = H ? h('a', { href: '#historian-hub-explore-' + H.id }, h('b', null, n)) : h('b', null, n), m = /^(He|She|They) /.exec(v[1]);
    return m ? [name, ' ' + v[1].slice(m[0].length)] : [name, '. ' + v[1]];
  };

  /* ---------- the vault ----------
     S.vault: [{ k kind, r reference, at, col collection, n note, hl highlighted }]. Any workspace can put an item into it. */
  var V = (J.vault = {});
  V.find = function (k, r) { return J.S().vault.filter(function (x) { return x.k === k && x.r === String(r); })[0] || null; };
  V.add = function (k, r, more) { var x = V.find(k, r); if (!x) { x = { k: k, r: String(r), at: J.date.today() }; J.S().vault.push(x); } for (var i in more || {}) x[i] = more[i]; J.save(true); return x; };
  V.remove = function (k, r) { var S = J.S(); S.vault = S.vault.filter(function (x) { return !(x.k === k && x.r === String(r)); }); J.save(true); };
  V.button = function (k, r) { if (!J.ROUTES['revision-vault']) return document.createTextNode(''); var b = h('button', { type: 'button', class: 'btn', onclick: function () { if (V.find(k, r)) V.remove(k, r); else V.add(k, r); set(); } }); function set() { var on = !!V.find(k, r); b.innerHTML = ''; b.setAttribute('aria-pressed', String(on)); U.add(b, [U.icon('bookmark', 18), on ? 'Saved in your vault' : 'Save to your vault']); } set(); return b; };
  /* Saves an item and opens it for marks and notes */
  V.write = function (k, r, t, before) { return h('button', { type: 'button', class: 'btn', onclick: function () { J.need(['vault']).then(function () { if (before) before(); V.open(V.add(k, r)); }, function (e) { U.toast(e.message); }); } }, U.icon('pen', 18), t); };
  V.note = function (k, r) { if (!J.ROUTES['revision-vault']) return document.createTextNode(''); var x = V.find(k, r), t = h('textarea', { class: 'input', rows: 3, 'data-rec': 'vault|' + k + ':' + r, 'data-part': 'n', 'aria-label': 'Your note' }), s = h('span', { class: 'small muted', role: 'status' }); t.value = (x && x.n) || ''; t.addEventListener('change', function () { var v = t.value.trim(); if (v || V.find(k, r)) V.add(k, r, { n: v }); s.textContent = v ? 'Saved in your vault.' : ''; }); return U.fold('Your note', h('div', { class: 'stack' }, t, s), !!(x && x.n)); };

  /* ---------- what to do next, drawn only from recorded recall ---------- */
  /* The workspace that repeats each kind of item */
  J.RECKEY = { ev: 'timeline-lab', wv: 'timeline-lab', bk: 'book-library', wk: 'book-library', hi: 'historian-hub', nd: 'flowcharts', sq: 'chronology-games', pr: 'timeline-lab', st: 'map-explorer', pl: 'map-explorer', cd: 'memory-cards', mm: 'mind-maps', er: 'error-review', vo: 'revision-vault', vq: 'revision-vault', im: 'revision-vault', vc: 'revision-vault' };
  J.recommend = function () {
    var out = [], S = J.S(), m = S.mem, ks = Object.keys(m), lost = MEM.list('', ['lost']), due = MEM.list('', ['due']), by = {}, best = null;
    var WS = J.RECKEY;
    lost.concat(due).forEach(function (k) { var w = WS[k.split(':')[0]]; if (w && MEM.about(k)) (by[w] = by[w] || []).push(k); });
    Object.keys(by).forEach(function (w) { if (!best || by[w].length > by[best].length) best = w; });
    if (best) { var l = by[best], nm = l.map(MEM.about).slice(0, 2).map(function (a) { return a.t; }); out.push({ t: 'Recall ' + (l.length === 1 ? 'one item' : l.length + ' items') + ' in the ' + J.studioOf(best).t.toLowerCase(), d: 'You missed them on the last attempt or their interval has passed, among them ' + U.list(nm).replace(/\.$/, '') + '.', href: best + '-revise' }); }
    var half = ks.filter(function (k) { return k.indexOf('bk:') === 0 && m[k][8] & T.author && !(m[k][8] & T.argument); }); if (half.length) out.push({ t: 'Learn what ' + (half.length === 1 ? 'one book argues' : half.length + ' books argue'), d: 'You can name the author of ' + U.list(half.slice(0, 2).map(function (k) { var a = MEM.about(k); return a ? a.t : ''; }).filter(Boolean)) + ', but you have not yet stated the argument unaided.', href: 'book-library-practise-3' });
    var ev = ks.filter(function (k) { return k.indexOf('ev:') === 0 && m[k][8] & T.date && !(m[k][8] & T.cause); }); if (ev.length > 2) out.push({ t: 'Connect the dates that you know with their causes', d: 'The dates of ' + ev.length + ' events have been recalled, but not yet why the events happened.', href: 'flowcharts-practise' });
    var near = ks.filter(function (k) { return m[k][10] === 2 && m[k][6] === 2; }); if (near.length) out.push({ t: 'One more day makes ' + U.n(near.length, 'item') + ' durable', d: 'They have been recalled unaided on two separate days.', href: (WS[near[0].split(':')[0]] || 'timeline-lab') + '-revise' });
    if (!ks.some(function (k) { return k.indexOf('ev:') === 0; })) out.push({ t: 'Begin with the landmark dates', d: 'Seven to nine dates for each period hold the rest of the chronology in place.', href: 'timeline-lab-memorise-landmarks' });
    if (!ks.some(function (k) { return k.indexOf('hi:') === 0; })) out.push({ t: 'Meet the historians', d: 'Twelve cards with a portrait where one is available, a signature concept and a principal work.', href: 'historian-hub-memorise' });
    if (!ks.some(function (k) { return k.indexOf('nd:') === 0; })) out.push({ t: 'Follow one process from cause to consequence', d: 'The flowchart of the Revolt of 1857 is a good place to begin.', href: 'flowcharts-explore-revolt' });
    return out.slice(0, 4);
  };
  /* Counts by field for the dashboard */
  MEM.table = function () {
    var g = {}; J.FIELDS.forEach(function (f) { g[f.id] = { durable: 0, building: 0, due: 0, lost: 0 }; });
    Object.keys(J.S().mem).forEach(function (k) { var a = MEM.about(k); if (a && a.f) g[a.f.id][MEM.state(k)]++; }); return g;
  };

  /* ---------- opening page ---------- */
  J.V.visual = function (root) {
    var S = J.S(), n = Object.keys(S.mem).length, rec = J.recommend(), open = J.STUDIO.filter(function (s) { return J.ROUTES[s.id]; }), NUM = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten']; root.classList.add('wide');
    U.add(root, [U.pageHead('Interactive learning studio', NUM[open.length] + ' workspaces in which events, books, historians and places are first seen, then recalled and finally tested. Whatever you recall without help on three separate days counts as learned, and nothing else does.'),
      h('div', { class: 'vs-open' }, riddle(), h('section', { class: 'card' }, h('h2', null, n ? 'What your record suggests' : 'Where to begin'), h('ul', { class: 'linklist reco' }, rec.map(function (r) { return h('li', null, h('a', { href: '#' + r.href }, r.t), h('span', { class: 'small muted sub' }, r.d)); })), n ? h('p', { class: 'small muted' }, 'These suggestions come from ' + U.n(n, 'item') + ' that you have tried to recall. ', J.ROUTES['memory-cards'] ? h('a', { href: '#memory-cards-revise' }, 'See the memory dashboard') : null) : null)),
      h('section', { class: 'stack' }, h('h2', null, 'Workspaces'), h('ul', { class: 'vs-dir' }, open.map(function (s) { return h('li', null, h('span', { class: 'vi' }, U.icon(s.ic, 26)), h('div', null, h('h3', null, h('a', { href: '#' + s.id + '-explore' }, s.t)), h('p', { class: 'small muted' }, s.sub), h('p', null, s.d), h('p', { class: 'vm' }, J.MODES.map(function (x) { return h('a', { href: '#' + s.id + '-' + x[0] }, x[1]); })))); }))),
      h('section', { class: 'stack' }, h('h2', null, 'The six fields'), h('p', { class: 'muted' }, 'Each field keeps the same colour, icon and name on every page, so that a glance tells you where a question belongs.'), h('div', { class: 'row' }, J.FIELDS.map(function (f) { return U.field(f); })))]);
  };
  /* One picture a visit, to be named before its caption is shown */
  function riddle() {
    var ids = Object.keys(J.PICS || {}).filter(function (k) { return J.PICS[k].ask; }); if (!ids.length) return firstCard();
    var id = ids[Math.floor(J.rng(Date.now())() * ids.length)], p = J.PICS[id], f = J.field(p.fl), box = h('section', { class: 'riddle' });
    U.add(box, [h('h2', null, p.ask), U.pic(id, { hide: 1 }), U.recall({ id: p.ev != null ? 'ev:' + p.ev : '', type: T.image, ask: 'Say what the image shows and to which period it belongs, and only then look.', hints: [f ? 'It belongs to ' + f.long + '.' : '', p.hint || ''], say: h('div', { class: 'stack' }, h('p', null, h('b', null, KIND[p.kind][0] + '. '), p.cap), h('p', { class: 'small muted' }, [p.by, p.src].filter(Boolean).join(', ') + '. ' + p.lic + '. ', h('button', { class: 'linkish', onclick: function () { U.picInfo(id); } }, 'About this image'))) })]); return box;
  }
  function firstCard() {
    var k = Object.keys(J.DOSSIER || {}).filter(function (i) { return J.DOSSIER[i].q; }); if (!k.length) return null; var i = k[Math.floor(J.rng(Date.now())() * k.length)], o = J.DOSSIER[i], q = o.q[0], e = J.events[i], f = J.fieldOf(e.u);
    return h('section', { class: 'riddle' }, h('h2', null, 'A question to start with'), U.recall({ id: 'ev:' + i, type: T.fact, field: f && f.id, ask: q[0], hints: ['It concerns ' + e.t + ' (' + o.w + ').'], say: q[1], more: h('p', { class: 'small' }, h('a', { href: '#event-' + i }, 'Open the event')) }));
  }
})(window.JRF);
