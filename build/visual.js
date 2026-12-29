
(function (J) {
'use strict';
var U = J.UI, h = U.h; if (U.order) return;
U.order = function (o) {
var right = o.items.slice().sort(function (a, b) { return a.y - b.y; }), cur = J.shuffle(o.items, J.rng(Date.now())), list = h('ol', { class: 'order-list' }), foot = h('div', { class: 'stack' }), say = h('p', { class: 'visually-hidden', role: 'status' }), checked = false, drag = null, hinted = false;
if (cur.length > 2 && cur.every(function (x, i) { return x === right[i]; })) cur.push(cur.shift());
function ok(x, i) { return right[i].y === x.y; }
function draw(focus, cls) {
list.innerHTML = '';
cur.forEach(function (x, i) {
var li = h('li', { class: 'order-item' + (checked ? ok(x, i) ? ' okk' : ' nok' : '') },
checked ? h('span', { class: 'n' }, String(i + 1)) : h('button', { class: 'grip', 'aria-label': 'Move: ' + x.t + '. Position ' + (i + 1) + ' of ' + cur.length + '. Use the arrow keys.', onkeydown: function (e) { var d = e.key === 'ArrowUp' ? -1 : e.key === 'ArrowDown' ? 1 : 0; if (d) { e.preventDefault(); move(i, i + d, 'grip'); } } }, U.icon('grip', 18)), x.p && U.pic ? h('span', { class: 'th' }, U.pic(x.p, { bare: 'mute' })) : null,
h('span', { class: 'tx' }, x.t, hinted && !checked && x.g ? h('span', { class: 'small muted sub' }, x.g) : null, checked ? h('b', { class: 'when num' }, x.l || String(x.y)) : null, checked && x.n ? h('span', { class: 'small muted sub' }, x.n) : null),
checked ? (ok(x, i) ? null : h('span', { class: 'small' }, 'Belongs in place ' + (right.indexOf(x) + 1))) : h('span', { class: 'mv' }, h('button', { class: 'iconbtn up', 'aria-label': 'Move earlier: ' + x.t, disabled: i === 0, onclick: function () { move(i, i - 1, 'up'); } }, U.icon('up', 18)), h('button', { class: 'iconbtn dn', 'aria-label': 'Move later: ' + x.t, disabled: i === cur.length - 1, onclick: function () { move(i, i + 1, 'dn'); } }, U.icon('down', 18))));
var g = li.querySelector('.grip'); if (g) g.addEventListener('pointerdown', function (e) { start(e, x); }); list.appendChild(li);
});
if (focus != null && list.children[focus]) { var b = list.children[focus].querySelector('.' + (cls || 'grip')) || list.children[focus].querySelector('.grip'); if (b && b.disabled) b = list.children[focus].querySelector('.grip'); if (b) b.focus(); }
}
function move(i, k, cls) { if (k < 0 || k >= cur.length || checked) return; var x = cur.splice(i, 1)[0]; cur.splice(k, 0, x); say.textContent = x.t + ', now in position ' + (k + 1); draw(k, cls); }
function start(e, x) {
if (checked || e.button > 0) return; e.preventDefault(); drag = x; list.classList.add('dragging');
function mv(ev) { var kids = [].slice.call(list.children), i = cur.indexOf(drag), k = i; kids.forEach(function (li, n) { var r = li.getBoundingClientRect(), mid = r.top + r.height / 2; if (n < i && ev.clientY < mid && n < k) k = n; if (n > i && ev.clientY > mid) k = n; }); if (k !== i) { cur.splice(i, 1); cur.splice(k, 0, drag); draw(); } list.children[cur.indexOf(drag)].classList.add('held'); }
function up() { document.removeEventListener('pointermove', mv); document.removeEventListener('pointerup', up); document.removeEventListener('pointercancel', up); list.classList.remove('dragging'); var i = cur.indexOf(drag); drag = null; draw(i); }
document.addEventListener('pointermove', mv); document.addEventListener('pointerup', up); document.addEventListener('pointercancel', up); list.children[cur.indexOf(x)].classList.add('held');
}
function check() {
checked = true; var n = cur.filter(ok).length, all = n === cur.length; draw(); foot.innerHTML = '';
U.add(foot, [h('div', { class: 'explain' + (all ? '' : ' no') }, h('p', { class: 'verdict' }, all ? 'The order is correct' : n + ' of ' + cur.length + ' in the right place'), h('p', null, all ? (o.praise || gaps()) : 'The order is: ' + right.map(function (x) { return x.t + ' (' + (x.l || x.y) + ')'; }).join('; ') + '.'), o.why ? h('p', null, o.why) : null), h('div', { class: 'row' }, o.again ? h('button', { class: 'btn primary', onclick: o.again }, 'Another sequence') : null, h('button', { class: 'btn', onclick: function () { checked = false; cur = J.shuffle(o.items, J.rng(Date.now())); draw(0); buttons(); } }, 'Try this one again'))]);
U.sound(all ? 'good' : 'bad'); var note = o.done ? o.done(n, cur.length, hinted) : ''; if (typeof note === 'string' && note) foot.firstChild.appendChild(h('p', { class: 'small' }, note)); var b = foot.querySelector('.btn'); if (b) b.focus({ preventScroll: true });
}
function gaps() { var a = right[0], z = right[right.length - 1]; return typeof a.y === 'number' && Math.abs(a.y) > 31 ? 'The sequence covers ' + U.n(Math.round(z.y - a.y), 'year') + ', from ' + (a.l || a.y) + ' to ' + (z.l || z.y) + '.' : 'Every item is in its place.'; }
function buttons() { foot.innerHTML = ''; foot.appendChild(h('div', { class: 'row' }, o.submit ? h('button', { class: 'btn primary', onclick: function () { checked = true; o.submit(cur.slice(), cur.filter(ok).length); } }, 'Submit this order') : h('button', { class: 'btn primary', onclick: check }, 'Check the order'), o.hint && !hinted ? h('button', { class: 'btn', onclick: function () { hinted = true; draw(); buttons(); } }, o.hint) : null)); }
draw(); buttons();
return h('div', { class: 'stack' }, h('p', { class: 'small muted' }, (o.first || 'Earliest') + ' at the top. Drag an item by its handle, or use the arrows.'), list, h('p', { class: 'small muted' }, (o.last || 'Latest') + ' at the bottom.'), say, foot);
};
J.labResult = function (id, right, total, unit, minutes) {
var S = J.S(), l = S.lab || (S.lab = {}), r = l[id] || (l[id] = { n: 0, s: 0, t: 0 }); r.n++; r.s += right; r.t += total; r.at = J.date.today(); if (id.indexOf('chronology') === 0 && right === total) S.chrono++;
J.activity('lab', minutes || 1.5, unit); J.addXP(right === total ? 10 : 4, 'lab'); J.checkBadges(); J.save();
};
})(window.JRF);


(function (J) {
'use strict';
var U = J.UI, h = U.h; if (U.studio) return;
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
var T = { date: 1, order: 2, cause: 4, place: 8, person: 16, author: 32, argument: 64, school: 128, method: 256, critic: 512, quote: 1024, image: 2048, fact: 4096, work: 8192 };
var MEM = (J.mem = { T: T });
var ST = MEM.STATES = { fresh: 'Not yet tried', lost: 'Missed last time', due: 'Due to be recalled', building: 'Recalled, not yet durable', durable: 'Durable' };
MEM.rec = function (id) { return J.S().mem[id] || null; };
MEM.state = function (id) {
var r = MEM.rec(id), d = J.date.num(); if (!r) return 'fresh'; if (!r[10]) return 'lost';
if (r[4] < d && d - r[4] >= J.interval(r[5])) return 'due';
return r[6] >= 3 && r[11] - r[7] >= 7 ? 'durable' : 'building';
};
MEM.put = function (id, res, type, sec, unit, part) {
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
J.CARDS = {};
MEM.card = function (id, o) { var k = id.split(':')[0], f = J.CARDS[k], c = f ? f(id.slice(k.length + 1), o || {}) : null, i; if (c && o) for (i in o) c[i] = o[i]; return c; };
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
U.portrait = function (hid, name, size) {
var id = 'h-' + hid, el = h('span', { class: 'face', style: { '--s': (size || 56) + 'px' } });
if (hid && U.hasPic(id)) el.appendChild(U.pic(id, { bare: 'mute' }));
else el.appendChild(h('span', { class: 'mono', 'aria-hidden': 'true' }, String(name || '').replace(/\(.*?\)/g, '').replace(/^(Sir|Dr|Lord|King|Sultan) /, '').split(/[\s.\-]+/).filter(function (w) { return /^[A-Z\u00C0-\u00DE]/.test(w); }).map(function (w) { return w.charAt(0); }).filter(function (x, i, l) { return i === 0 || i === l.length - 1; }).join('')));
return el;
};
U.studio = function (root, id, param) {
var M = J.studioOf(id), m = /^(explore|memorise|practise|examine|revise)(?:-(.+))?$/.exec(param || ''), mode = m ? m[1] : 'explore', arg = (m && m[2]) || '', md = J.MODES.filter(function (x) { return x[0] === mode; })[0], box = h('div', { class: 'stack loose vs-box' });
root.classList.add('wide'); U.crumbs([['Learning studio', 'visual'], [M.t, id + '-explore'], [md[1]]]);
U.add(root, [h('header', { class: 'vs-head' }, h('h1', null, M.t)),
h('nav', { class: 'vs-modes', 'aria-label': 'Modes of study' }, J.MODES.map(function (x) { return h('a', { href: '#' + id + '-' + x[0], 'aria-current': x[0] === mode ? 'page' : null }, x[1]); })),
h('p', { class: 'vs-note' }, M.m[mode]), box]);
return { id: id, mode: mode, arg: arg, box: box, root: root, go: function (a, other) { U.go(id + '-' + (other || mode) + (a ? '-' + a : '')); } };
};
U.subTabs = function (F, list, cur) { return h('nav', { class: 'subtabs', 'aria-label': 'Exercises' }, list.map(function (x) { return h('a', { href: '#' + F.id + '-' + F.mode + '-' + x[0], 'aria-current': x[0] === cur ? 'true' : null }, x[1]); })); };
U.fieldBar = function (ids, onPick, none) {
var V = J.S().vis, cur = ids.indexOf(V.f) >= 0 ? V.f : '';
return h('div', { class: 'fldbar', role: 'group', 'aria-label': 'Field' }, [h('button', { type: 'button', 'aria-pressed': String(!cur), onclick: function () { V.f = ''; J.save(); onPick(''); } }, none || 'All fields')].concat(ids.map(function (i) { var f = J.field(i); return h('button', { type: 'button', class: 'f-' + i, 'aria-pressed': String(cur === i), onclick: function () { V.f = cur === i ? '' : i; J.save(); onPick(V.f); } }, U.icon(f.ic, 16), f.t); })));
};
U.curField = function (ids) { var f = J.S().vis.f; return ids.indexOf(f) >= 0 ? f : ''; };
U.levelOf = function (key, max) { var l = J.S().vis.lv[key]; return Math.min(max, l ? l.l : 1); };
U.levelStep = function (key, max, ok, helped) {
var v = J.S().vis.lv, l = v[key] || (v[key] = { l: 1, w: 0, f: 0 }), was = l.l;
if (ok && !helped) { l.w++; l.f = 0; if (l.w >= 3 && l.l < max) { l.l++; l.w = 0; } } else if (!ok) { l.f++; l.w = 0; if (l.f >= 2 && l.l > 1) { l.l--; l.f = 0; } }
J.save(); return l.l === was ? '' : l.l > was ? 'Three answers in succession were right without help, so the level has risen.' : 'Two attempts failed in succession, so the level has been lowered by one.';
};
U.levelPick = function (key, names, onPick) { var cur = U.levelOf(key, names.length); return h('label', { class: 'field lvl' }, 'Level', (function () { var s = h('select', { class: 'input', onchange: function () { J.S().vis.lv[key] = { l: +s.value, w: 0, f: 0 }; J.save(); onPick(+s.value); } }, names.map(function (n, i) { return h('option', { value: String(i + 1), selected: i + 1 === cur ? true : null }, (i + 1) + '. ' + n); })); return s; })()); };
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
U.veil = function (text, label) { var b = h('button', { type: 'button', class: 'veil', 'aria-label': 'Uncover ' + (label || 'this word'), onclick: function () { b.classList.remove('veil'); b.classList.add('unveiled'); b.removeAttribute('aria-label'); b.disabled = true; } }, text); return b; };
J.bookField = function (r) { var u = (r.units || [])[0]; return (u && J.fieldOf(u, (r.topics || [])[0])) || J.field('his'); };
function initials(n) { return n.replace(/\. (?=[A-Z]\.)/g, '.'); }
J.histoByName = function (n) { var k = initials(n || ''); return J.H && (J.H.byId[n] || J.historians.filter(function (x) { return initials(x.n) === k; })[0]); };
U.viewLine = function (v) {
var H = J.histoByName(v[0]), n = H ? H.n : v[0], name = H ? h('a', { href: '#historian-hub-explore-' + H.id }, h('b', null, n)) : h('b', null, n), m = /^(He|She|They) /.exec(v[1]);
return m ? [name, ' ' + v[1].slice(m[0].length)] : [name, '. ' + v[1]];
};
var V = (J.vault = {});
V.find = function (k, r) { return J.S().vault.filter(function (x) { return x.k === k && x.r === String(r); })[0] || null; };
V.add = function (k, r, more) { var x = V.find(k, r); if (!x) { x = { k: k, r: String(r), at: J.date.today() }; J.S().vault.push(x); } for (var i in more || {}) x[i] = more[i]; J.save(true); return x; };
V.remove = function (k, r) { var S = J.S(); S.vault = S.vault.filter(function (x) { return !(x.k === k && x.r === String(r)); }); J.save(true); };
V.button = function (k, r) { if (!J.ROUTES['revision-vault']) return document.createTextNode(''); var b = h('button', { type: 'button', class: 'btn', onclick: function () { if (V.find(k, r)) V.remove(k, r); else V.add(k, r); set(); } }); function set() { var on = !!V.find(k, r); b.innerHTML = ''; b.setAttribute('aria-pressed', String(on)); U.add(b, [U.icon('bookmark', 18), on ? 'Saved in your vault' : 'Save to your vault']); } set(); return b; };
V.write = function (k, r, t, before) { return h('button', { type: 'button', class: 'btn', onclick: function () { J.need(['vault']).then(function () { if (before) before(); V.open(V.add(k, r)); }, function (e) { U.toast(e.message); }); } }, U.icon('pen', 18), t); };
V.note = function (k, r) { if (!J.ROUTES['revision-vault']) return document.createTextNode(''); var x = V.find(k, r), t = h('textarea', { class: 'input', rows: 3, 'data-rec': 'vault|' + k + ':' + r, 'data-part': 'n', 'aria-label': 'Your note' }), s = h('span', { class: 'small muted', role: 'status' }); t.value = (x && x.n) || ''; t.addEventListener('change', function () { var v = t.value.trim(); if (v || V.find(k, r)) V.add(k, r, { n: v }); s.textContent = v ? 'Saved in your vault.' : ''; }); return U.fold('Your note', h('div', { class: 'stack' }, t, s), !!(x && x.n)); };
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
MEM.table = function () {
var g = {}; J.FIELDS.forEach(function (f) { g[f.id] = { durable: 0, building: 0, due: 0, lost: 0 }; });
Object.keys(J.S().mem).forEach(function (k) { var a = MEM.about(k); if (a && a.f) g[a.f.id][MEM.state(k)]++; }); return g;
};
J.V.visual = function (root) {
var S = J.S(), n = Object.keys(S.mem).length, rec = J.recommend(), open = J.STUDIO.filter(function (s) { return J.ROUTES[s.id]; }), NUM = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten']; root.classList.add('wide');
U.add(root, [U.pageHead('Interactive learning studio', NUM[open.length] + ' workspaces in which events, books, historians and places are first seen, then recalled and finally tested. Whatever you recall without help on three separate days counts as learned, and nothing else does.'),
h('div', { class: 'vs-open' }, riddle(), h('section', { class: 'card' }, h('h2', null, n ? 'What your record suggests' : 'Where to begin'), h('ul', { class: 'linklist reco' }, rec.map(function (r) { return h('li', null, h('a', { href: '#' + r.href }, r.t), h('span', { class: 'small muted sub' }, r.d)); })), n ? h('p', { class: 'small muted' }, 'These suggestions come from ' + U.n(n, 'item') + ' that you have tried to recall. ', J.ROUTES['memory-cards'] ? h('a', { href: '#memory-cards-revise' }, 'See the memory dashboard') : null) : null)),
h('section', { class: 'stack' }, h('h2', null, 'Workspaces'), h('ul', { class: 'vs-dir' }, open.map(function (s) { return h('li', null, h('span', { class: 'vi' }, U.icon(s.ic, 26)), h('div', null, h('h3', null, h('a', { href: '#' + s.id + '-explore' }, s.t)), h('p', { class: 'small muted' }, s.sub), h('p', null, s.d), h('p', { class: 'vm' }, J.MODES.map(function (x) { return h('a', { href: '#' + s.id + '-' + x[0] }, x[1]); })))); }))),
h('section', { class: 'stack' }, h('h2', null, 'The six fields'), h('p', { class: 'muted' }, 'Each field keeps the same colour, icon and name on every page, so that a glance tells you where a question belongs.'), h('div', { class: 'row' }, J.FIELDS.map(function (f) { return U.field(f); })))]);
};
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


(function (J) {
'use strict';
var U = J.UI, h = U.h, NS = 'http://www.w3.org/2000/svg', uid = 0; if (U.board) return;
function mix(l) { return J.shuffle(l, J.rng(Math.floor(Math.random() * 1e9))); }
U.board = function (c, o) {
o = o || {}; var id = 'fc' + (++uid), svg = document.createElementNS(NS, 'svg'), cols = h('div', { class: 'fc-cols' }), cells = {}, links = o.links || c.l, el = h('div', { class: 'fc f-' + c.f + (o.cls ? ' ' + o.cls : '') }, cols), ro = null;
svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('class', 'fc-svg'); cols.appendChild(svg);
(o.heads || []).forEach(function (t, g) { var L = c.o.filter(function (k) { return c.n[k].g === g; }); if (!L.length) return; var col = h('div', { class: 'fc-col g' + g }, h('p', { class: 'fc-h' }, t)); L.forEach(function (k) { var n = c.n[k]; cells[k] = (o.cell && o.cell(n, k)) || h(o.pick ? 'button' : 'div', { type: o.pick ? 'button' : null, class: 'fc-n', onclick: o.pick ? function () { o.pick(k); } : null }, n.t); cells[k].setAttribute('data-k', k); col.appendChild(cells[k]); }); cols.appendChild(col); });
function box(k, R) { var e = (cells[k] || cols.querySelector('[data-k="' + k + '"]')); var r = e.getBoundingClientRect(); return { x: r.left - R.left, y: r.top - R.top, w: r.width, h: r.height, r: r.right - R.left, b: r.bottom - R.top, cx: r.left - R.left + r.width / 2, cy: r.top - R.top + r.height / 2 }; }
function lines() {
if (!cols.isConnected) { if (ro) ro.disconnect(); return; } var R = cols.getBoundingClientRect(), B = {}, out = {}, inn = {}; if (!R.width) return; c.o.forEach(function (k) { B[k] = box(k, R); out[k] = []; inn[k] = []; });
links.forEach(function (l, i) { out[l.a].push(i); inn[l.b].push(i); }); var tall = getComputedStyle(cols).display !== 'grid';
function port(list, i, key, end) { list.sort(function (p, s) { var a = B[links[p][end]], b = B[links[s][end]]; return tall ? a.cx - b.cx : a.cy - b.cy; }); var n = list.length, k = list.indexOf(i), room = tall ? B[key].w - 26 : B[key].h - 14, st = Math.min(11, n > 1 ? room / (n - 1) : 0); return (k - (n - 1) / 2) * st; }
var s = '<defs>' + ['c', 'd', 'i'].map(function (k) { return '<marker id="' + id + k + '" class="mk-' + k + '" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 .6L8 4L0 7.4z"/></marker>'; }).join('') + '<marker id="' + id + 's" class="mk-s" viewBox="0 0 8 8" refX="4" refY="4" markerWidth="6" markerHeight="6"><circle cx="4" cy="4" r="3"/></marker><marker id="' + id + 'o" class="mk-o" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M4 0V8M6.5 0V8"/></marker></defs>';
links.forEach(function (l, i) {
var a = B[l.a], b = B[l.b], po = port(out[l.a], i, l.a, 'b'), pi = port(inn[l.b], i, l.b, 'a'), p, d;
if (tall) { if (b.y > a.b) { d = Math.min(60, Math.max(14, (b.y - a.b) / 2)); p = 'M' + (a.cx + po) + ' ' + a.b + 'C' + (a.cx + po) + ' ' + (a.b + d) + ' ' + (b.cx + pi) + ' ' + (b.y - d) + ' ' + (b.cx + pi) + ' ' + (b.y - 2); } else if (Math.abs(a.cx - b.cx) < 8) p = 'M' + a.r + ' ' + a.cy + 'C' + (a.r + 14) + ' ' + a.cy + ' ' + (b.r + 14) + ' ' + b.cy + ' ' + b.r + ' ' + b.cy; else { var L = a.cx < b.cx; p = 'M' + (L ? a.r : a.x) + ' ' + a.cy + 'L' + (L ? b.x - 2 : b.r + 2) + ' ' + b.cy; } }
else if (b.x > a.r) { d = Math.max(18, (b.x - a.r) / 2); p = 'M' + a.r + ' ' + (a.cy + po) + 'C' + (a.r + d) + ' ' + (a.cy + po) + ' ' + (b.x - d) + ' ' + (b.cy + pi) + ' ' + (b.x - 2) + ' ' + (b.cy + pi); }
else if (a.x > b.r) { p = 'M' + a.x + ' ' + a.cy + 'C' + (a.x - 24) + ' ' + a.cy + ' ' + (b.r + 24) + ' ' + b.cy + ' ' + (b.r + 2) + ' ' + b.cy; }
else { var dn = b.y > a.y; if (Math.abs(b.y - a.b) < 40 || Math.abs(a.y - b.b) < 40) p = 'M' + (a.cx + 10) + ' ' + (dn ? a.b : a.y) + 'L' + (b.cx + 10) + ' ' + (dn ? b.y - 2 : b.b + 2); else p = 'M' + a.r + ' ' + (a.cy + po) + 'C' + (a.r + 20) + ' ' + (a.cy + po) + ' ' + (b.r + 20) + ' ' + (b.cy + pi) + ' ' + (b.r + 2) + ' ' + (b.cy + pi); }
s += '<path class="ln k-' + l.k + (l.x ? ' bad' : '') + '" data-a="' + l.a + '" data-b="' + l.b + '" d="' + p + '" ' + (l.k === 'a' || l.k === 'm' ? '' : 'marker-end="url(#' + id + l.k + ')"') + '/>';
});
svg.setAttribute('width', R.width); svg.setAttribute('height', R.height); svg.setAttribute('viewBox', '0 0 ' + R.width + ' ' + R.height); svg.innerHTML = s; if (cur) mark(cur);
}
var cur = null;
function mark(k) { cur = k; el.classList.toggle('sel', !!k); [].forEach.call(svg.querySelectorAll('.ln'), function (p) { p.classList.toggle('on', !!k && (p.getAttribute('data-a') === k || p.getAttribute('data-b') === k)); }); c.o.forEach(function (x) { var e = cells[x]; if (!e.classList) return; e.classList.toggle('cur', x === k); e.classList.toggle('near', !!k && (x === k || links.some(function (l) { return (l.a === k && l.b === x) || (l.b === k && l.a === x); }))); if (e.tagName === 'BUTTON' && o.pick) e.setAttribute('aria-pressed', String(x === k)); }); }
function stress(keys) { el.classList.toggle('read', !!(keys && keys.length)); c.o.forEach(function (x) { cells[x].classList.toggle('strong', !!keys && keys.indexOf(x) >= 0); }); }
if (window.ResizeObserver) { ro = new ResizeObserver(function () { requestAnimationFrame(lines); }); ro.observe(cols); } requestAnimationFrame(lines); setTimeout(lines, 260);
return { el: el, cells: cells, mark: mark, stress: stress, redraw: lines, svg: svg, set: function (k, node) { node.setAttribute('data-k', k); cells[k].replaceWith(node); cells[k] = node; lines(); } };
};
U.boardTall = function (B) { return getComputedStyle(B.el.firstChild).display !== 'grid'; };
U.rebuild = function (c, o) {
var M = J.mem, got = {}, act = null, helped = false, order = c.o.filter(function (k) { return o.gap.indexOf(k) >= 0; }), name = o.label || function (k) { return c.n[k].t; }, pool = mix(order.map(name).concat(o.extra || [])), box = h('div', { class: 'stack' });
var chips = h('div', { class: 'fill-pool fc-pool', role: 'group', 'aria-label': 'What has to be placed' }), foot = h('div', { class: 'stack' }), clue = h('div', { class: 'rc-hints', 'aria-live': 'polite' }); act = order[0];
var B = U.board(c, { cls: o.cls, heads: o.heads, cell: function (s, k) { return order.indexOf(k) >= 0 ? slot(k) : o.cell ? o.cell(s, k) : null; } });
function slot(k) { return h('button', { type: 'button', class: 'fc-n gap' + (got[k] ? ' has' : '') + (k === act ? ' act' : ''), 'aria-label': got[k] ? 'Placed here: ' + got[k] + '. Press to take it back.' : 'Empty place under ' + o.heads[c.n[k].g] + (k === act ? ', selected' : ''), onclick: function () { var was = act; if (got[k]) got[k] = null; act = k; if (was) B.set(was, slot(was)); B.set(k, slot(k)); draw(); } }, got[k] || (k === act ? 'Choose what belongs here' : '\u00a0')); }
function draw(foc) {
chips.innerHTML = ''; pool.forEach(function (t) { var used = order.some(function (k) { return got[k] === t; }); chips.appendChild(h('button', { type: 'button', disabled: used, onclick: function () { var k = act; got[k] = t; var rest = order.filter(function (z) { return !got[z]; }); act = rest[0] || k; B.set(k, slot(k)); if (act !== k) B.set(act, slot(act)); draw(1); } }, t)); });
foot.innerHTML = ''; foot.appendChild(h('div', { class: 'row' }, h('button', { class: 'btn primary', disabled: order.some(function (k) { return !got[k]; }), onclick: check }, 'Check'), helped || !o.about ? null : h('button', { class: 'btn', onclick: function () { helped = true; clue.appendChild(h('p', null, h('b', null, 'Hint. '), 'The selected place is described like this: ', o.about(act))); draw(); } }, 'Describe the selected place')));
if (foc) { var e = chips.querySelector('button:not([disabled])') || foot.querySelector('.btn'); if (e) e.focus({ preventScroll: true }); }
}
function check() {
var ok = 0; order.forEach(function (k) { var r = got[k] === name(k); if (r) ok++; if (o.item) M.put(o.item + k, r ? helped ? 1 : 2 : 0, o.type, 12, o.unit); B.set(k, h('div', { class: 'fc-n ' + (r ? 'okk' : 'nok') }, r ? name(k) : [h('s', null, got[k]), h('b', null, name(k))])); });
chips.remove(); foot.innerHTML = ''; var all = ok === order.length, note = o.level ? U.levelStep(o.level[0], o.level[1], all, helped) : ''; if (o.lab) J.labResult(o.lab, ok, order.length, o.unit, 3); U.sound(all ? 'good' : 'bad'); if (o.done) o.done(ok, order.length, helped);
U.add(foot, [h('div', { class: 'explain' + (all ? '' : ' no') }, h('p', { class: 'verdict' }, all ? helped ? 'Rebuilt, with a hint' : 'Rebuilt' : ok + ' of ' + order.length + ' in the right place'), all ? null : h('ul', { class: 'flatlist' }, order.filter(function (k) { return got[k] !== name(k); }).map(function (k) { return h('li', null, h('b', null, name(k)), o.about ? [': ', o.about(k)] : null); })), note ? h('p', { class: 'small' }, note) : null), h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: o.again }, o.againT || 'Another one'), o.open ? h('a', { class: 'btn', href: '#' + o.open[1] }, o.open[0]) : null)]);
}
U.add(box, [B.el, chips, clue, foot]); draw(); return box;
};
U.match = function (o) {
var L = o.left, R = mix(o.right), pick = null, miss = {}, open = L.length, t0 = Date.now(), box = h('div', { class: 'mt' + (o.right.every(function (x) { return x.t.length < 46; }) ? ' even' : '') }), say = h('p', { class: 'mt-say', role: 'status' }, 'Choose on the left, then on the right.'), lc = h('div', { class: 'mt-l', role: 'group', 'aria-label': o.head[0] }), rc = h('div', { class: 'mt-r', role: 'group', 'aria-label': o.head[1] }), end = h('div', { class: 'stack' }), LB = {}, RB = {};
L.forEach(function (x) { miss[x.id] = 0; LB[x.id] = h('button', { type: 'button', class: 'mt-b', 'aria-pressed': 'false', onclick: function () { pick = x.id; for (var i in LB) LB[i].setAttribute('aria-pressed', String(i === pick)); } }, x.el || x.t); lc.appendChild(LB[x.id]); });
R.forEach(function (x) { RB[x.id] = h('button', { type: 'button', class: 'mt-b', onclick: function () { hit(x); } }, x.t); rc.appendChild(RB[x.id]); });
function hit(x) {
if (!pick) { say.textContent = 'First choose on the left.'; return; } var l = L.filter(function (y) { return y.id === pick; })[0];
if (x.id === pick) { var n = L.length - open + 1; [LB[pick], RB[pick]].forEach(function (b) { b.disabled = true; b.removeAttribute('aria-pressed'); b.classList.remove('no'); b.classList.add('ok'); b.appendChild(h('i', { class: 'mt-n', 'aria-hidden': 'true' }, String(n))); }); open--; say.textContent = l.t + ': right.'; U.sound('good'); pick = null; if (!open) fin(); else { var nx = L.filter(function (y) { return !LB[y.id].disabled; })[0]; LB[nx.id].click(); LB[nx.id].focus({ preventScroll: true }); } }
else { miss[pick]++; RB[x.id].classList.remove('no'); void RB[x.id].offsetWidth; RB[x.id].classList.add('no'); setTimeout(function () { RB[x.id].classList.remove('no'); }, 900); say.textContent = 'That does not belong to ' + l.t + '. Try another.'; U.sound('bad'); }
}
function fin() { var clean = L.filter(function (x) { return !miss[x.id]; }).length, note = o.done(miss, (Date.now() - t0) / 1000), all = clean === L.length; U.add(end, [h('div', { class: 'explain' + (all ? '' : ' no') }, h('p', { class: 'verdict' }, all ? 'All matched at the first attempt' : clean + ' of ' + L.length + ' matched at the first attempt'), o.why ? h('ul', { class: 'flatlist' }, L.map(function (x) { return h('li', null, o.why(x.id)); })) : null, note ? h('p', { class: 'small' }, note) : null), h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: o.next }, o.nextT || 'Another set'))]); end.querySelector('.btn').focus({ preventScroll: true }); }
U.add(box, [h('div', { class: 'mt-c' }, h('p', { class: 'mt-h' }, o.head[0]), lc), h('div', { class: 'mt-c' }, h('p', { class: 'mt-h' }, o.head[1]), rc)]); LB[L[0].id].click(); return h('div', { class: 'stack' }, say, box, end);
};
U.detect = function (box, o) {
var n = 1, list = h('ol', { class: 'clues' }), row = h('div', { class: 'opts' }), foot = h('div', { class: 'stack' }), more = h('button', { class: 'btn', onclick: function () { n++; draw(); } }, 'Another clue');
function draw() { list.innerHTML = ''; o.clues.slice(0, n).forEach(function (c) { list.appendChild(h('li', null, c)); }); more.disabled = n >= o.clues.length; }
o.opts.forEach(function (y) { row.appendChild(h('button', { type: 'button', class: 'opt', onclick: function () { end(y); } }, h('span', { class: 'tx' }, y.t, y.l ? h('span', { class: 'small sub' }, y.l) : null))); });
function end(y) {
var ok = !!y.ok; [].forEach.call(row.children, function (b, i) { b.disabled = true; if (o.opts[i].ok) b.classList.add('right'); else if (o.opts[i] === y) b.classList.add('wrong'); }); more.remove(); U.sound(ok ? 'good' : 'bad'); var note = o.done(ok, n);
U.add(foot, [h('div', { class: 'explain' + (ok ? '' : ' no') }, h('p', { class: 'verdict' }, ok ? n === 1 ? 'Recognised at the first clue' : 'Recognised after ' + n + ' clues' : 'It was ' + o.name), h('p', null, o.why), note ? h('p', { class: 'small' }, note) : null), h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: o.again }, o.againT || 'Another one'), o.open ? h('a', { class: 'btn', href: '#' + o.open[1] }, o.open[0]) : null)]); foot.querySelector('.btn').focus({ preventScroll: true });
}
U.add(box, [h('section', { class: 'rc f-' + o.field }, h('p', { class: 'rc-ask' }, o.ask), list, h('div', { class: 'row' }, more), row), foot]); draw();
};
})(window.JRF);


(function (J) {
'use strict';
var C = 'M12 3a9 9 0 100 18 9 9 0 000-18z';
var S = (J.SIGNS = {
lens: 'M10 3a7 7 0 100 14 7 7 0 000-14zM15 15l6 6M7 9c.5-1.500 1.500-2.500 3-3', plough: 'M2 6h5l7 9h7M7 6l5-3M14 15l-4 5-5-2 3-5M16 15v4', tree: 'M12 21v-9M12 12c-4 0-8-1-8-5 0-3 4-5 8-5s8 2 8 5c0 4-4 5-8 5zM12 18c-2 0-4 1-5 3M12 18c2 0 4 1 5 3M12 16c-3 0-6 1-8 3M12 16c3 0 6 1 8 3',
lamp: 'M3 12h18c-1 5-4 8-9 8s-8-3-9-8zM12 12c-2.500-2.500-1.500-6 0-9 1.500 3 2.500 6.500 0 9M8 20h8', plate: 'M3 6h15v13H3zM18 10h1a2.500 2.500 0 010 5h-1M6 9.500h9M6 12.500h9M6 15.500h6', ladder: 'M8 2v20M16 2v20M8 6h8M8 10h8M8 14h8M8 18h8', speech: 'M3 4h18v12H11l-5 5v-5H3zM7 8.500h10M7 12h6',
spade: 'M12 3v9M8.500 3h7M7.500 12h9v3.500a4.500 4.500 0 01-9 0z', chain: 'M9 8H7a4 4 0 000 8h2M15 8h2a4 4 0 010 8h-2M8.500 12h7', puzzle: 'M4 8h4.500a2.200 2.200 0 114 0H17v4.500a2.200 2.200 0 110 4V21h-4.500a2.200 2.200 0 10-4 0H4z', scales: 'M12 4v16M8 20h8M4.500 7h15M4.500 7L2 14h5zM19.500 7L17 14h5zM2 14a2.500 2.500 0 005 0M17 14a2.500 2.500 0 005 0',
gopuram: 'M3 21h18M5 21l1.500-6h11L19 21M7.200 15l1.200-5h7.200l1.200 5M9 10l1-4.500h4L15 10M10 5.500c0-1.500 1-2 2-3 1 1 2 1.500 2 3M10.500 21v-3h3v3', coin: C + 'M8 8h.1M12 7v10M7 12h10M8.500 15.500l7-7', pot: 'M8 4h8M9.500 4c0 2-5 4-5 9a7.500 7.500 0 0015 0c0-5-5-7-5-9M5 11h14M6 15h12',
pillar: 'M8 21h8M10 21V10h4v11M8.500 10h7M9.500 10c0-1.700 1-2.300 2.500-2.300s2.500.6 2.500 2.300M9.500 7.700h5M10 7.700V5.500a2 2 0 014 0v2.200M12 3.500V2.500', road: 'M8 21L11 3M16 21L13 3M12 6v1.500M12 10.500v2M12 16v3', gate: 'M4 21V5h16v16M8 21v-7a4 4 0 018 0v7M4 9h16M12 10v11', scroll: 'M6 3h11a2 2 0 012 2v11M6 3a2 2 0 00-2 2v2.500h4V5a2 2 0 00-2-2zM8 7.500V19a2 2 0 002 2h9a2 2 0 002-2v-2H12v2a2 2 0 01-2 2M11 8h5M11 11.500h5',
ruin: 'M3 21h18M5 21V9l1.500 1.500L8 8v13M10.500 21v-7l1.500 1 1.500-2v8M16 21V5l1.500 1.500L19 4v17', anvil: 'M3 7h12c1.500 0 3-.5 6-2v5c-2 0-4 1-5 3v2l3 4H7l3-4v-2C6 13 4 11 3 7z', seal: 'M4 4h16v16H4zM7 17v-4.500h7.500l2-3.500.8 1-1 3.500V17M9.500 12.500V17M14 12.500V17M7 7h1.500M10.500 7H12M14 7h2', beads: 'M4 3c0 7 2 11 5 13M20 3c0 7-2 11-5 13M4.300 7h.1M5.500 11h.1M19.600 7h.1M18.500 11h.1M12 14a3 3 0 100 6 3 3 0 000-6zM12 20v2',
grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6zM12 2v20M2 12h20', lotus: 'M12 20c-4 0-9-2.500-10-8 3 0 5 1 6 2.500C7.500 11 9.500 6 12 4c2.500 2 4.500 7 4 10.500C17 13 19 12 22 12c-1 5.500-6 8-10 8zM12 20c-2-2-3-4-4-5.500M12 20c2-2 3-4 4-5.500', temple: 'M4 21h16M6 21v-6h12v6M7 15C7 9 9 5 12 2c3 3 5 7 5 13M8 11h8M9.500 7h5M10.500 21v-3h3v3', chess: 'M4 4h16v16H4zM4 9.300h16M4 14.600h16M9.300 4v16M14.600 4v16M4 4l5.300 5.300M14.600 9.300L20 4M9.300 14.600L4 20M14.600 14.600L20 20',
segments: 'M12 3L2 21h20zM7 12h10M12 21L7 12M12 21l5-9', parasol: 'M12 2v2M12 4c-5 0-9 3.500-10 8 2-1.300 4.500-1.300 6.700 0 2-1.300 4.600-1.300 6.600 0 2.200-1.300 4.700-1.300 6.700 0-1-4.500-5-8-10-8zM12 11v10', river: 'M2 7c3.500-3.500 6.500 3.500 10 0s6.500 3.500 10 0M2 12c3.500-3.500 6.500 3.500 10 0s6.500 3.500 10 0M2 17c3.500-3.500 6.500 3.500 10 0s6.500 3.500 10 0', compass: C + 'M16 8l-2.300 5.700L8 16l2.300-5.700zM12 3v1.500M12 19.500V21M3 12h1.500M19.500 12H21', ship: 'M2 16h20l-3 5H6zM12 16V3M12 4c5 2 7 5.500 7 9.500h-7M12 6C8.500 7.500 6 10 6 13.500h6',
rock: 'M5 21C3 16 4 7 8 4c3-2 8-1.500 10 1 3 4 3 11 1.500 16zM8.500 9h7M8 12h8.500M8 15h8.500', helmet: 'M4 18c0-9 3-13 8-13s8 4 8 13M2 18h20M12 5V2M9 18v-4h6v4M12 14v4', rice: 'M12 22V9M12 9c0-2-1-3-1-4.500S12 2 12 2s1 1 1 2.500S12 7 12 9zM12 11C9.500 11 8 9.500 8 7c2.500 0 4 1.500 4 4zM12 11c2.500 0 4-1.500 4-4-2.500 0-4 1.500-4 4zM12 15c-2.500 0-4-1.500-4-4 2.500 0 4 1.500 4 4zM12 15c2.500 0 4-1.500 4-4-2.500 0-4 1.500-4 4zM12 19c-2.500 0-4-1.500-4-4 2.500 0 4 1.500 4 4zM12 19c2.500 0 4-1.500 4-4-2.500 0-4 1.500-4 4z',
bridge: 'M2 17h20M4 17V8M20 17V8M4 9c4 6 12 6 16 0M8 12.500V17M12 13.500V17M16 12.500V17M2 20.500c2-1.500 4 1.500 6.500 0s4.500 1.500 7 0 4.500 1.500 6.500 0', patch: 'M4 4h16v16H4zM4 12h16M12 4v16M6 8h4M8 6v4M14.500 6.500l3 3M17.500 6.500l-3 3M6 14.500h4M6 17.500h4M16 14v4', fort: 'M3 21V7h3v3h3V7h6v3h3V7h3v14zM10 21v-4a2 2 0 014 0v4M12 7V3h4l-1 1.500L16 6h-4', hourglass: 'M6 3h12M6 21h12M7.500 3c0 5 2.500 6 4 9-1.500 3-4 4-4 9M16.500 3c0 5-2.500 6-4 9 1.500 3 4 4 4 9M9.500 18.500h5',
arch: 'M3 21V11a9 9 0 0118 0v10M7 21V11a5 5 0 0110 0v10M12 2v4M5.500 5l2.700 2.700M18.500 5l-2.700 2.700M3 21h4M17 21h4', crack: C + 'M14 3.300l-4 5.700 4.500 2.500-4 4 1.500 5.300', elephant: 'M5 20v-7a6 6 0 016-6h3.500A5.500 5.500 0 0120 12.500V17a1.500 1.500 0 01-3 0v-2.500M9 20v-4.500h4V20M5 20h4M13 20h2.500v-3M15.500 10.500h.1M5 13c-1.500 1-2 2.500-2 4M11.500 7c-1 2.500 0 4.500 2 5', sword: 'M21 3L9 15M21 3l-1 4.500L10.500 17 7 13.500 16.500 4zM5.500 12.500l6 6M8 16l-5 5',
minaret: 'M8 21h8M9.500 21L10 9h4l.5 12M8.500 9h7M10 9V6.500h4V9M10 6.500c0-1.500 1-2.500 2-4 1 1.500 2 2.500 2 4M9.800 13h4.400M9.600 17h4.800', dome: 'M2 21h20M5 21v-7h14v7M7 14c-1-6 2-7 5-10 3 3 6 4 5 10M12 4V2M10 21v-3a2 2 0 014 0v3M3 21V9M21 21V9M3 9V7M21 9V7', register: 'M5 3h14v18H5zM8 7h.1M10.500 7H16M8 10.500h.1M10.500 10.500H16M8 14h.1M10.500 14H16M8 17.500h.1M10.500 17.500H16', abacus: 'M3 4h18v16H3zM3 9.300h18M3 14.600h18M7 7.800v3M10 7.800v3M17 7.800v3M7 13.100v3M14 13.100v3M17 13.100v3',
bars: 'M3 21h18M5 21v-6h3v6M10.500 21v-9h3v9M16 21V6h3v15M5 11l5-4 3 2 6-6', axe: 'M13 3c4 0 7 2 8 6-3 0-5 1-6.500 3.500L9 7c1.500-1 3-2.500 4-4zM11.500 9.500L3 20l1.500 1L13 11', lute: 'M15.500 3.500l5 5M18 6l-7.500 7.500M10.500 13.500a4.500 4.500 0 10-1 5.500 3 3 0 002.500-3M14 7l3 3M6.500 16.500h.1', damaru: 'M5 4h14l-5 8 5 8H5l5-8zM5 4l3.500 8L5 20M19 4l-3.500 8 3.500 8M8.500 12h7M20 12h2',
openbook: 'M12 6C10 4.500 7 4 3 4v14c4 0 7 .5 9 2 2-1.500 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14M6 8c1.500 0 2.500.2 3.500.6M6 11.500c1.500 0 2.500.2 3.500.6M18 8c-1.500 0-2.500.2-3.500.6M18 11.500c-1.500 0-2.500.2-3.500.6', pavilion: 'M3 21h18M5 21v-8M19 21v-8M9.500 21v-8M14.500 21v-8M4 13h16M6.500 13c0-4.500 2.500-6 5.500-8 3 2 5.500 3.500 5.500 8M12 5V2.500', beam: 'M3 5h18v3H3zM6 8v2h4V8M14 8v2h4V8M7 10v11M9 10v11M15 10v11M17 10v11M4 21h16', anchor: 'M12 7.500a2.300 2.300 0 100-4.600 2.300 2.300 0 000 4.600zM12 7.500V21M8 11h8M4 13c0 5 4 8 8 8s8-3 8-8M4 13l-2 2.500M4 13l2.500 1.500M20 13l2 2.500M20 13l-2.500 1.500',
dhow: 'M2 17h20l-3 4H6zM9 17V8M5 15L18 3c1 5 1 9-1 12zM9 8V4', ledger: 'M4 3h16v18H4zM4 7h16M9 3v18M14.500 3v18M6 10.500h1.500M11 10.500h1.500M16.500 10.500H18M6 14h1.500M11 14h1.500M16.500 14H18M6 17.500h1.500M11 17.500h1.500M16.500 17.500H18', sun: 'M12 7.500a4.500 4.500 0 100 9 4.500 4.500 0 000-9zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2', garden: 'M3 3h18v18H3zM12 3v7M12 14v7M3 12h7M14 12h7M12 10a2 2 0 100 4 2 2 0 000-4zM7.500 6v3M6 7.500h3M16.500 6v3M15 7.500h3M7.500 15v3M6 16.500h3M16.500 15v3M15 16.500h3',
bird: 'M3 15c5 0 7-2 9-6 1-2 3-3.500 5-3.500S20 6.500 22 7l-3 1.500C19 14 16 18 9.500 18H5zM10 18v3.500M13 17.500v4M17 8h.1M9 13.500c2 0 4-.5 5.500-2.500', volumes: 'M3 4h4v16H3zM7 4h3.500v16H7zM10.500 6H14v14h-3.500zM14.500 6.500l3.500-1 3.500 14-3.500 1zM3 8h4M7 8h3.500M10.500 10H14',
hand: 'M8 13V5.500a1.500 1.500 0 013 0V11M11 11V4a1.500 1.500 0 013 0v7M14 11V5.500a1.500 1.500 0 013 0V15c0 4-2 6.500-5.500 6.500-3 0-4.700-1.500-6-4.300L3.700 13.500a1.500 1.500 0 012.600-1.400L8 14.500', prism: 'M12 4L4 18h16zM1 13l7-2M15.500 10.500L23 8M16.300 12.300L23 12M17.200 14.200L23 16', wave: 'M2 15c3 0 4-9 8-9 3 0 4 3 3 5-1-1-3-1-3 1 0 3 4 4 12 4M2 20h20', layers: 'M12 2l10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5', bolt: 'M13.500 2L4 14h7l-1.500 8L20 9.500h-7.500z', cage: 'M4 21V11a8 8 0 0116 0v10zM8 21V4.500M12 21V3M16 21V4.500M4 13h16M12 3V1.500M10 16.500c1.500 0 2-1 3-1.500l1.500.5c0 1.500-1 2-2.500 2z',
door: 'M4 21h16M6 21V3h12v18M6 3l8 3v15M11.500 13v1.500', bread: C + 'M8 9h.1M12 7.500h.1M16 10h.1M9 14h.1M13 12.500h.1M15.500 15h.1M11.500 17h.1', furrow: 'M2 20h20M4 20l5-14M9.500 20l1.500-14M14.500 20L13 6M20 20L15 6M8 6h8M12 2v2M7 3l1 1.500M17 3l-1 1.500', torch: 'M12 2c3 3 4.500 5 4.500 7.500a4.500 4.500 0 01-9 0C7.500 8 8.500 7 9 5.500c1 .5 1.500 1 2 1.500 1-1.500 1-3 1-5zM9 14h6l-1.500 8h-3z', roots: 'M2 10h20M12 10V3M12 6c2.500 0 4-1.500 4.500-4M12 7.500C9.500 7.500 8 6 7.500 4M12 10v11M12 13c-3 1-4.500 4-5 7M12 13c3 1 4.500 4 5 7M9 15c-2 0-3.500 1-4.500 3M15 15c2 0 3.500 1 4.500 3',
deed: 'M4 3h16v12H4zM7 7h10M7 10.500h6M15 15a3 3 0 100 6 3 3 0 000-6zM13.500 20.500L12.500 23M16.500 20.500l1 2.500', podium: 'M2 21h20M3 21v-6h6v6M9 21V9h6v12M15 21v-9h6v9M12 3v3M10.500 4.500L12 3l1.500 1.500', glasses: 'M6.500 8.500a4 4 0 100 8 4 4 0 000-8zM17.500 8.500a4 4 0 100 8 4 4 0 000-8zM10.500 12c1-.8 2-.8 3 0M2.500 12L1 7.500M21.500 12L23 7.500', candle: 'M9 22h6V11H9zM12 11V9M12 9c-2-2-1.500-4 0-7 1.500 3 2 5 0 7M9 14c1 1 2 1 3 0M7 22h10',
mask: 'M4 4h16v7c0 6-4 9-8 10-4-1-8-4-8-10zM7.500 9.500c1-1 2.500-1 3.500 0M13 9.500c1-1 2.500-1 3.500 0M9 15c2 1.500 4 1.500 6 0', mic: 'M9 4.500a3 3 0 016 0V11a3 3 0 01-6 0zM5.500 10.500a6.500 6.500 0 0013 0M12 17v4M8 21h8M9 7h2M9 10h2', ear: 'M7 10a5.500 5.500 0 0111 0c0 4.500-4.500 5-4.500 9a3 3 0 01-6 1M10 10a2.500 2.500 0 015 0c0 2.500-3 2.500-3 5M4 6.500C3.200 9 3.200 11 4 13.500', ballot: 'M3 11h18v10H3zM7 11l1-8h8l1 8M9.500 11h5M10 7l1.500 1.500L14.500 5.500', charter: 'M5 2h10l4 4v16H5zM15 2v4h4M8 9h8M8 12.500h8M8 18c1.500-2.500 2.500-2.500 3 0 .5 1 1.500-1 2.500-1s1 1 2.500 1',
palimpsest: 'M4 2h11v14H4zM9 7h11v15H9zM12 11h5M12 14.500h5M12 18h3M6.500 5.500H12M6.500 9H9', drain: 'M2 5h11a4 4 0 014 4v2M2 10h9a1.500 1.500 0 011.500 1.500M10.500 11.500h9M15 14.500c-2 2.500-2.700 3.700-2.700 4.800a2.700 2.700 0 005.400 0c0-1.100-.7-2.300-2.700-4.800z', charkha: 'M8.500 4a7 7 0 100 14 7 7 0 000-14zM8.500 4v14M1.500 11h14M3.500 6l10 10M13.500 6l-10 10M15.500 11l5.500 1M21 9v7M2 21h20M8.500 18v3M21 16v5', desk: 'M2 11h20M4 11v10M20 11v10M12 11V6h6v5M20 14h-6v4h6M6 11l3-8M9 3c-1.500.5-2.500 2-3 4',
banner: 'M6 22V2M6 3h13l-3 4.500 3 4.500H6M4 22h4', obelisk: 'M4 21h16M7 21v-3h10v3M9.500 18L10.500 5 12 2l1.500 3 1 13M10 11h4', denied: C + 'M5.600 5.600l12.800 12.800M18.400 5.600L5.600 18.400', ruler: 'M2 16L16 2l6 6L8 22zM6 12l2.500 2.500M9.500 8.500l3.500 3.500M13 5l2.500 2.500', bowl: 'M2 10h20a10 9 0 01-20 0zM8 20.500h8M8 6c0-1.500 1-1.500 1-3M12 6c0-1.500 1-1.500 1-3M16 6c0-1.500 1-1.500 1-3', newspaper: 'M3 4h14v16H5a2 2 0 01-2-2zM17 9h4v9a2 2 0 01-4 0M6 7.500h8v3.500H6zM6 14h8M6 17h5',
loom: 'M3 3h18M3 21h18M5 3v18M19 3v18M8.500 3v11M12 3v11M15.500 3v11M5 14h14M5 17h14M5 7h14', rail: 'M7 2v20M17 2v20M4 5h16M4 9.700h16M4 14.400h16M4 19h16', bell: 'M5 17h14c-2-2-2-4.500-2-7.500a5 5 0 00-10 0c0 3 0 5.500-2 7.500zM10 20a2 2 0 004 0M12 4.500V2', slate: 'M3 3h18v14H3zM5.500 5.500h13v9h-13zM8 12l2-4 2 4M8.700 10.700h2.600M14.500 8v4M14.500 10c2 0 2 2 0 2M8 21h8', chair: 'M7 2v20M17 12v10M7 12h10M7 17h10M7 3h2v9M7 6h2', broken: 'M8 8H7a4 4 0 000 8h2M16 8h1a4 4 0 010 8h-2M9 12h1.500M13.500 12H15M11 8l-1-3M14 8l1-3M11 16l-1 3M14 16l1 3',
form: 'M4 2h16v20H4zM7 6h2.500v2.500H7zM12 7h5M7 11h2.500v2.500H7zM12 12h5M7 16h2.500v2.500H7zM12 17h5M7.500 7.200l.8.800 1.500-2.500', stairs: 'M2 21h4v-4h4v-4h4V9h4V5h4M2 21h20V5', bazaar: 'M3 9l2-6h14l2 6M3 9a3 3 0 006 0 3 3 0 006 0 3 3 0 006 0M5 12.500V21h14v-8.500M5 17h14M9 17v4M15 17v4', shake: 'M2 7l5-1 4 2.500M22 7l-5-1-5 2-3.500 3.500c1.500 1.500 3 1 4.500-.5l5.500 5-1.500 1.500-1.500-1M14.500 18l-1.500 1-2.500-1M2 16h2.500L9.500 20l1.500-1M22 15h-2.500', ghat: 'M2 5h6v4h4v4h4v4h6M2 21c2-1.500 4 1.500 6.500 0s4.500 1.500 7 0 4.500 1.500 6.500 0M2 5v12h5',
voices: 'M2 3h13v9H8l-3 3v-3H2zM17.500 8H22v9h-3v3.500L15.500 17H10v-2.500M5 6.500h7M5 9h4', column: 'M4 3h16M5.500 6h13M4 3v3M20 3v3M8 6v12M12 6v12M16 6v12M5.500 18h13M4 21h16', question: 'M8 8.500a4 4 0 118 0c0 3-4 3.500-4 7M12 19.500v.5', hammer: 'M13 3l8 8-3 3-8-8zM11.500 8.500L2.500 17.500l4 4 9-9', scissors: 'M6 3l9.500 13.500M18 3L8.500 16.500M6.500 16a3 3 0 100 6 3 3 0 000-6zM17.500 16a3 3 0 100 6 3 3 0 000-6z', frame: 'M2 3h20v18H2zM5.500 6.500h13v11h-13zM7 16l3.500-5 2.500 3 2-2.500 2.500 4.500M16 8.500h.1',
clock: C + 'M12 7v5l4 2', signpost: 'M12 2v20M12 4h7l2.500 2.500L19 9h-7M12 11H5l-2.500 2.500L5 16h7M9 22h6', rings: C + 'M12 6a6 6 0 100 12 6 6 0 000-12zM12 9.300a2.700 2.700 0 100 5.400 2.700 2.700 0 000-5.400z', shield: 'M12 2l9 3v7c0 5-4 9-9 10-5-1-9-5-9-10V5zM12 2v20M3 11h18', stage: 'M2 3h20M3 3c0 7 0 12-1 18M21 3c0 7 0 12 1 18M3 3c7 1 8 8 2 12M21 3c-7 1-8 8-2 12M1 21h22', calendar: 'M3 5h18v16H3zM3 10h18M8 2.500V7M16 2.500V7M7 14h2M11 14h2M15 14h2M7 17.500h2M11 17.500h2',
twin: 'M9 5.500a6.500 6.500 0 100 13 6.500 6.500 0 000-13zM15 5.500a6.500 6.500 0 100 13 6.500 6.500 0 000-13z', factory: 'M2 21V11l6 4v-4l6 4v-4l5 3.500V21zM17 13.300V3h3v18M2 21h20M6 18h2M11 18h2', crown: 'M3 18h18M3 21h18M3 18L2 7l5.500 4.500L12 4l4.500 7.500L22 7l-1 11', triptych: 'M2 6l5-2v16l-5-2zM7 3h10v18H7zM17 4l5 2v12l-5 2z', globe: C + 'M3 12h18M12 3c3 2.500 4 5.500 4 9s-1 6.500-4 9c-3-2.500-4-5.500-4-9s1-6.500 4-9z',
gear: 'M12 8.500a3.500 3.500 0 100 7 3.500 3.500 0 000-7zM10 2h4l.6 2.700 2.300 1 2.400-1.500 2.500 2.800-1.500 2.300 1 2.700 2.200.5M10 2l-.6 2.700-2.300 1L4.700 4.200 2.200 7l1.500 2.300-1 2.700L.5 12.500M14 22h-4l-.6-2.700-2.300-1-2.400 1.500L2.200 17l1.500-2.300-1-2.200M14 22l.6-2.700 2.300-1 2.400 1.500 2.500-2.800-1.500-2.300 1-2.200', map: 'M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3zM9 3v15M15 6v15', cap: 'M1.500 9L12 4l10.500 5L12 14zM6 11.500V17c3.500 3 8.500 3 12 0v-5.500M21 9.700V16', fork: 'M12 22v-8M12 14C12 9 8 8 4 4M12 14c0-5 4-6 8-10M4 4v4.500M4 4h4.500M20 4v4.500M20 4h-4.500',
three: 'M12 2.500a4.300 4.300 0 100 8.600 4.300 4.300 0 000-8.600zM6 12.500a4.300 4.300 0 100 8.600 4.300 4.300 0 000-8.600zM18 12.500a4.300 4.300 0 100 8.600 4.300 4.300 0 000-8.600z', panes: 'M3 3h18v18H3zM12 3v18M3 12h18', star: 'M12 2l3 6.500 7 .9-5.200 4.900 1.400 7L12 17.800l-6.200 3.500 1.400-7L2 9.400l7-.9z', wall: 'M2 21V9h3v2.500h3V9h3v2.500h3V9h3v2.500h2V9h3v12zM2 16h20M7 16v5M13 11.500V16M17 16v5', torii: 'M2 4c6.500 2 13.500 2 20 0M4 9h16M7 5.300V22M17 5.300V22M12 5.500V9'
});
J.sign = function (n, size) { var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('width', size || 24); s.setAttribute('height', size || 24); s.setAttribute('class', 'sign'); s.setAttribute('aria-hidden', 'true'); s.innerHTML = '<path d="' + (S[n] || '') + '"/>'; return s; };
})(window.JRF);
