
(function (J) {
'use strict';
var U = J.UI, h = U.h; if (U.paintMarks) return;
U.paintMarks = function (p, list) {
(list || []).forEach(function (x, i) {
var full = p.textContent, s = x.s, e = x.e; if (full.slice(s, e) !== x.q) { s = full.indexOf(x.q); if (s < 0) return; e = s + x.q.length; }
var w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT), n, pos = 0, todo = [];
while ((n = w.nextNode())) { var a = Math.max(s, pos), b = Math.min(e, pos + n.length); if (a < b) todo.push([n, a - pos, b - pos]); pos += n.length; }
todo.forEach(function (q) { var r = document.createRange(); r.setStart(q[0], q[1]); r.setEnd(q[0], q[2]); var k = h('mark', { class: (x.c === 2 ? 'c2' : '') + (x.n ? ' noted' : ''), 'data-i': String(i), tabindex: '0', role: 'button', 'aria-label': 'Highlight' + (x.n ? ' with a note' : '') }); r.surroundContents(k); });
});
};
U.onSelect = function (art, done) {
var bar = null; function gone() { if (bar) { bar.remove(); bar = null; } }
function check() {
var sel = window.getSelection(); if (!sel || sel.isCollapsed || !sel.rangeCount) { gone(); return; }
var r = sel.getRangeAt(0); if (!art.contains(r.commonAncestorContainer)) { gone(); return; }
var ps = []; [].forEach.call(art.querySelectorAll('[data-pid]'), function (p) {
if (!r.intersectsNode(p)) return; var c = document.createRange(); c.selectNodeContents(p);
if (r.compareBoundaryPoints(Range.START_TO_START, c) > 0) c.setStart(r.startContainer, r.startOffset); if (r.compareBoundaryPoints(Range.END_TO_END, c) < 0) c.setEnd(r.endContainer, r.endOffset);
var q = c.toString(); if (!q.trim()) return; var b = document.createRange(); b.selectNodeContents(p); b.setEnd(c.startContainer, c.startOffset); var s = b.toString().length; ps.push({ pid: p.getAttribute('data-pid'), s: s, e: s + q.length, q: q });
});
if (!ps.length) { gone(); return; } gone();
var box = r.getBoundingClientRect(), act = function (k) { return function () { var p = ps; window.getSelection().removeAllRanges(); gone(); done(p, k); }; };
bar = h('div', { class: 'hl-bar', role: 'toolbar', 'aria-label': 'Selected passage', onmousedown: function (e) { e.preventDefault(); } }, h('button', { onclick: act(1) }, 'Highlight'), h('button', { onclick: act(2) }, 'Second colour'), h('button', { onclick: act('note') }, 'Add note'));
document.body.appendChild(bar); bar.style.left = Math.max(8, Math.min(window.innerWidth - bar.offsetWidth - 8, box.left)) + 'px'; bar.style.top = window.scrollY + box.bottom + 10 + 'px';
}
var tm; function onSel() { clearTimeout(tm); tm = setTimeout(check, 220); }
document.addEventListener('selectionchange', onSel);
return function () { document.removeEventListener('selectionchange', onSel); clearTimeout(tm); gone(); };
};
})(window.JRF);


(function (J) {
'use strict';
var U = J.UI, h = U.h, C = {}; if (U.chart) return; U.chart = C;
var NS = 'http://www.w3.org/2000/svg';
function s(tag, at, kids) { var e = document.createElementNS(NS, tag); for (var k in at || {}) if (at[k] != null) e.setAttribute(k, at[k]); (kids || []).forEach(function (c) { if (c) e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); }); return e; }
function ticks(max) { var p = Math.pow(10, Math.floor(Math.log(max || 1) / Math.LN10)), n = (max || 1) / p, st = (n <= 1 ? .25 : n <= 2 ? .5 : n <= 5 ? 1 : 2) * p; if (st < 1 && max > 1) st = 1; var out = []; for (var v = 0; v < max + st * .999; v += st) out.push(Math.round(v * 100) / 100); return out; }
function figure(label, draw, head, rows) {
var host = h('div', { class: 'plot' }), tip = h('div', { class: 'viz-tip', hidden: true, role: 'status' }), last = 0, fig = h('figure', { class: 'fig' }, h('div', { class: 'plotwrap' }, host, tip));
function show(x, y, title, lines) { tip.innerHTML = ''; U.add(tip, [h('div', { class: 'small muted' }, title), lines.map(function (l) { return h('div', null, l[2] ? h('i', { style: { background: l[2] } }) : null, h('b', null, l[0]), ' ', l[1]); })]); tip.hidden = false; var w = host.clientWidth, tw = tip.offsetWidth; tip.style.left = Math.max(0, Math.min(w - tw, x - tw / 2)) + 'px'; tip.style.top = Math.max(0, y - tip.offsetHeight - 12) + 'px'; }
function hide() { tip.hidden = true; }
function paint() { var w = Math.round(host.clientWidth); if (!w || w === last) return; last = w; host.innerHTML = ''; var g = draw(w, show, hide); g.setAttribute('aria-label', label); g.setAttribute('role', 'img'); host.appendChild(g); }
if (window.ResizeObserver) new ResizeObserver(paint).observe(host); setTimeout(paint, 0); window.addEventListener('beforeprint', paint);
host.addEventListener('pointerleave', hide); host.addEventListener('focusout', hide);
if (rows) fig.appendChild(h('details', { class: 'tableview' }, h('summary', null, 'Show the figures as a table'), U.table(head, rows)));
return fig;
}
function legend(items) { return h('div', { class: 'key' }, items.map(function (x) { return h('span', null, h('i', { class: x[2] || '', style: { background: x[1] } }), x[0]); })); }
C.legend = legend;
C.line = function (o) {
var P = o.points, fmt = o.fmt || String, vals = P.filter(function (p) { return p.v != null; }).map(function (p) { return p.v; }), max = o.max != null ? o.max : Math.max.apply(null, vals.concat([1])), T = ticks(max); max = o.max != null ? o.max : T[T.length - 1];
return figure(o.label, function (w, show, hide) {
var H = 210, l = 40, r = 46, t = 14, b = 28, X = function (i) { return P.length < 2 ? l + (w - l - r) / 2 : l + (w - l - r) * i / (P.length - 1); }, Y = function (v) { return t + (H - t - b) * (1 - v / max); };
var g = s('svg', { class: 'chart', viewBox: '0 0 ' + w + ' ' + H, width: w, height: H }), path = '', pen = 0, lastI = -1;
T.filter(function (v) { return v <= max; }).forEach(function (v) { g.appendChild(s('line', { class: v ? 'grid' : 'axis', x1: l, x2: w - r, y1: Y(v), y2: Y(v) })); g.appendChild(s('text', { x: l - 8, y: Y(v) + 4, 'text-anchor': 'end' }, [fmt(v)])); });
var every = Math.max(1, Math.ceil(P.length / Math.max(2, Math.floor((w - l - r) / 68))));
P.forEach(function (p, i) { if (i % every === 0) g.appendChild(s('text', { x: X(i), y: H - 8, 'text-anchor': 'middle' }, [p.l])); if (p.v == null) { pen = 0; return; } path += (pen ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(p.v).toFixed(1); pen = 1; lastI = i; });
if (o.ref) { g.appendChild(s('line', { class: 'ref', x1: l, x2: w - r, y1: Y(o.ref.v), y2: Y(o.ref.v) })); g.appendChild(s('text', { class: 'reft', x: w - r, y: Y(o.ref.v) - 6, 'text-anchor': 'end' }, [o.ref.t + ' ' + fmt(o.ref.v)])); }
g.appendChild(s('path', { class: 'ln', d: path }));
if (P.length <= 20) P.forEach(function (p, i) { if (p.v != null) g.appendChild(s('circle', { class: 'dot', cx: X(i), cy: Y(p.v), r: 4 })); });
if (lastI >= 0) { g.appendChild(s('circle', { class: 'dot', cx: X(lastI), cy: Y(P[lastI].v), r: 5 })); g.appendChild(s('text', { class: 'end', x: X(lastI) + 9, y: Y(P[lastI].v) + 4 }, [fmt(P[lastI].v)])); }
var cross = s('line', { class: 'cross', y1: t, y2: H - b, visibility: 'hidden' }), cd = s('circle', { class: 'dot big', r: 6, visibility: 'hidden' }); g.appendChild(cross); g.appendChild(cd);
function at(i) { var p = P[i]; if (!p || p.v == null) return; cross.setAttribute('x1', X(i)); cross.setAttribute('x2', X(i)); cross.setAttribute('visibility', 'visible'); cd.setAttribute('cx', X(i)); cd.setAttribute('cy', Y(p.v)); cd.setAttribute('visibility', 'visible'); show(X(i), Y(p.v), p.d || p.l, [[fmt(p.v), o.name || '', 'var(--brand)']]); }
function off() { cross.setAttribute('visibility', 'hidden'); cd.setAttribute('visibility', 'hidden'); hide(); }
g.addEventListener('pointermove', function (e) { var x = e.clientX - g.getBoundingClientRect().left, best = -1, bd = 1e9; P.forEach(function (p, i) { if (p.v == null) return; var d = Math.abs(X(i) - x); if (d < bd) { bd = d; best = i; } }); at(best); });
g.addEventListener('pointerleave', off);
var cur = lastI; g.setAttribute('tabindex', '0'); g.addEventListener('focus', function () { at(cur); }); g.addEventListener('blur', off);
g.addEventListener('keydown', function (e) { var d = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0; if (!d) return; e.preventDefault(); var i = cur + d; while (P[i] && P[i].v == null) i += d; if (P[i]) { cur = i; at(cur); } });
return g;
}, [o.x || 'Date', o.name || 'Value'], P.map(function (p) { return [p.d || p.l, p.v == null ? 'No record' : fmt(p.v)]; }));
};
C.columns = function (o) {
var P = o.points, max = Math.max.apply(null, P.map(function (p) { return p.a; }).concat([1])), T = ticks(max), top = T[T.length - 1], two = o.names.length > 1;
var fig = figure(o.label, function (w, show, hide) {
var H = 210, l = 38, r = 6, t = 14, b = 28, band = (w - l - r) / P.length, bw = Math.max(2, Math.min(24, band - Math.max(2, band * .28))), Y = function (v) { return t + (H - t - b) * (1 - v / top); }, g = s('svg', { class: 'chart', viewBox: '0 0 ' + w + ' ' + H, width: w, height: H });
T.forEach(function (v) { g.appendChild(s('line', { class: v ? 'grid' : 'axis', x1: l, x2: w - r, y1: Y(v), y2: Y(v) })); g.appendChild(s('text', { x: l - 7, y: Y(v) + 4, 'text-anchor': 'end' }, [U.num(v)])); });
function col(x, v, cls) { if (!v) return null; var y = Y(v), base = Y(0), rr = Math.min(4, base - y, bw / 2); return s('path', { class: cls, d: 'M' + x + ' ' + base + 'V' + (y + rr) + 'Q' + x + ' ' + y + ' ' + (x + rr) + ' ' + y + 'H' + (x + bw - rr) + 'Q' + (x + bw) + ' ' + y + ' ' + (x + bw) + ' ' + (y + rr) + 'V' + base + 'Z' }); }
var every = Math.max(1, Math.ceil(P.length / Math.max(2, Math.floor((w - l) / 58))));
P.forEach(function (p, i) {
var x = l + band * i + (band - bw) / 2, a = s('g', { class: 'colg', tabindex: P.length <= 31 ? '0' : null }); [col(x, p.a, two ? 'barq' : 'barc'), two ? col(x, p.b, 'barc') : null, s('rect', { x: l + band * i, y: t, width: band, height: H - t - b, fill: 'transparent' })].forEach(function (n) { if (n) a.appendChild(n); });
function on() { show(l + band * (i + .5), Y(p.a), p.d || p.l, [[U.num(p.a), o.names[0], two ? 'var(--sky)' : 'var(--brand)']].concat(two ? [[U.num(p.b), o.names[1] + (p.a ? ' (' + U.pct(p.b, p.a) + '%)' : ''), 'var(--brand)']] : [])); }
a.addEventListener('pointerenter', on); a.addEventListener('focus', on); a.addEventListener('pointerleave', hide); g.appendChild(a);
if (i % every === 0) g.appendChild(s('text', { x: l + band * (i + .5), y: H - 8, 'text-anchor': 'middle' }, [p.l]));
});
if (o.goal && o.goal <= top) { g.appendChild(s('line', { class: 'ref', x1: l, x2: w - r, y1: Y(o.goal), y2: Y(o.goal) })); g.appendChild(s('text', { class: 'reft', x: w - r, y: Y(o.goal) - 6, 'text-anchor': 'end' }, ['Daily goal ' + o.goal])); }
return g;
}, [o.x || 'Date'].concat(o.names), P.map(function (p) { return [p.d || p.l, p.a].concat(two ? [p.b] : []); }));
if (two) fig.insertBefore(legend([[o.names[0], 'var(--sky)'], [o.names[1], 'var(--brand)']]), fig.firstChild); return fig;
};
C.bars = function (o) {
var max = o.max || Math.max.apply(null, o.rows.map(function (r) { return r.v || 0; }).concat([1])), fmt = o.fmt || String;
return h('ul', { class: 'hbars', 'aria-label': o.label }, o.rows.map(function (r) {
var inner = [h('span', { class: 'l' }, r.l, r.s ? h('small', null, r.s) : null), h('span', { class: 't', 'aria-hidden': 'true' }, r.v == null ? null : h('i', { class: r.cls || '', style: { width: Math.max(0, Math.min(100, r.v / max * 100)) + '%' } }), o.ref != null ? h('u', { style: { left: o.ref / max * 100 + '%' } }) : null), h('b', null, r.v == null ? r.none || 'No data' : fmt(r.v))];
return h('li', null, r.go ? h('a', { href: '#' + r.go }, inner) : r.run ? h('button', { onclick: r.run }, inner) : h('div', null, inner));
}));
};
})(window.JRF);


(function (J) {
'use strict';
var U = J.UI, h = U.h, LN = J.learner, D = J.date;
U.tree = function (text) {
var root = { kids: [], lvl: -1 }, stack = [root];
text.split('\n').filter(function (l) { return l.trim(); }).forEach(function (l) {
var lvl = l.match(/^ */)[0].length, node = { t: l.trim(), lvl: lvl, kids: [] };
while (stack.length > 1 && stack[stack.length - 1].lvl >= lvl) stack.pop();
stack[stack.length - 1].kids.push(node); stack.push(node);
});
function render(n, depth) {
var el = h('div', { class: 'stack', style: { gap: '4px' } }, h('div', { class: 'node l' + Math.min(depth, 4) }, h('span', { class: 'dot' }), h('span', null, n.t)));
if (n.kids.length) el.appendChild(h('div', { class: 'kids' }, n.kids.map(function (k) { return render(k, depth + 1); })));
return el;
}
return h('div', { class: 'tree' }, root.kids.map(function (k) { return render(k, 0); }));
};
function quiz(o) { return function () { J.need(['topics', 'bank', 'practice']).then(function () { var ids = typeof o.ids === 'function' ? o.ids(J.G) : o.ids; J.startQuiz(Object.assign({}, o, { ids: ids })); }); }; }
function st(id) { return (J.S().topics[id] || {}).st || 0; }
function noteKey(t) { return 'notes-' + (t.u.charAt(0) === 'P' ? 'p1' : t.u.toLowerCase()); }
J.V.study = function (root) {
var hub = U.hub(root, 'study'), S = J.S(), rec = (S.recent || []).filter(function (r) { return /^learn-/.test(r); }).slice(0, 4), due = J.dueCounts();
var cur = J.topics.filter(function (t) { return st(t.id) === 1; }).sort(function (a, b) { return ((S.read[b.id] || {}).at || 0) - ((S.read[a.id] || {}).at || 0); }).slice(0, 4);
root.appendChild(h('div', { class: 'grid2' }, hub.dir, h('div', { class: 'stack loose' },
h('section', { class: 'card' }, h('h2', null, 'Being studied'), cur.length ? h('ul', { class: 'linklist' }, cur.map(function (t) { var p = (S.read[t.id] || {}).p || 0; return h('li', null, h('a', { href: '#learn-' + t.id, style: { flex: '1' } }, t.t), h('span', { class: 'small muted' }, p ? p + '% read' : 'opened')); })) : h('p', { class: 'muted' }, 'No topic is open. Begin with the first unit, or take the topic your plan sets for today.'),
h('div', { class: 'row' }, h('a', { class: 'btn primary', href: '#syllabus' }, 'Open the syllabus'), h('a', { class: 'btn', href: '#plan' }, 'See the plan'))),
h('section', { class: 'card' }, h('h2', null, 'Coverage'), strands(), h('p', { class: 'small muted' }, due.topics + due.cards + due.questions ? U.n(due.topics + due.cards + due.questions, 'item') + ' due for revision today.' : 'Nothing is due for revision today.')),
rec.length ? h('section', { class: 'card' }, h('h2', null, 'Opened recently'), h('ul', { class: 'linklist' }, rec.map(function (r) { return h('li', null, h('a', { href: '#' + r }, U.routeLabel(r))); }))) : null)));
};
function strands() {
return h('div', { class: 'syl-rows' }, LN.STRANDS.map(function (s) { var m = LN.strand(s); return m.of ? h('div', { class: 'syl-row' }, h('span', null, s.t), U.bar(m.cover, '', s.long + ', topics studied'), h('span', null, m.done + '/' + m.of)) : null; }));
}
J.V.syllabus = function (root, param) {
var S = J.S(); if (param) S.sylPaper = +param;
var paper = S.sylPaper || 2, all = J.topics.filter(function (t) { return J.unit(t.u).paper === paper && !J.unit(t.u).extra; }), done = all.filter(function (t) { return st(t.id) >= 2; }).length;
root.appendChild(U.pageHead('Syllabus and topics', paper === 2 ? 'The ten units of Paper 2, History, as listed by the UGC for subject code 06, with a supplementary strand on world history.' : 'The ten units of Paper 1, the general paper on teaching and research aptitude taken by every candidate.'));
root.appendChild(U.seg([[2, 'Paper 2, History'], [1, 'Paper 1, General']], paper, function (p) { S.sylPaper = p; J.save(); U.route(); }, 'Paper'));
root.appendChild(h('div', { class: 'stack' }, U.bar(U.pct(done, all.length), '', 'Topics studied'), h('p', { class: 'small muted' }, done + ' of ' + all.length + ' topics studied')));
J.units.filter(function (u) { return u.paper === paper; }).forEach(function (u) {
var ts = J.unitTopics(u.id), ln = ts.filter(function (t) { return st(t.id) >= 2; }).length, m = LN.unit(u.id); if (!ts.length) return;
root.appendChild(h('details', { class: 'fold', open: ts.some(function (t) { return st(t.id) === 1; }) ? true : null },
h('summary', null, h('span', null, (u.extra ? 'Supplementary: ' : 'Unit ' + u.n + ': ') + u.name), h('span', { class: 'muted small' }, ln + ' of ' + ts.length)),
h('div', { class: 'in' }, h('p', { class: 'small muted' }, u.syl), h('div', null, ts.map(topicRow)),
h('div', { class: 'row' }, h('a', { class: 'btn small', href: '#unit-' + u.id }, 'Open the unit workspace'), m.perf != null ? h('span', { class: 'small muted' }, 'Weighted accuracy ' + m.perf + '% over ' + U.n(m.n, 'attempt')) : null))));
});
if (paper === 2) root.appendChild(h('p', { class: 'small muted' }, 'World history does not form a unit of the official Paper 2 syllabus. It is offered here because Units VII to X assume an acquaintance with it, and it is kept out of the coverage and readiness figures.'));
};
function topicRow(t) {
var s = st(t.id), S = J.S();
return h('div', { class: 'topic-row' }, h('span', { class: 'status-dot s' + s, role: 'img', 'aria-label': U.ST[s] }), h('a', { class: 'nm', href: '#learn-' + t.id }, t.t), h('span', { class: 'small muted' }, s === 1 && (S.read[t.id] || {}).p ? S.read[t.id].p + '% read' : U.mins(t.h * 60)));
}
var UT = [['', 'Overview'], ['chronology', 'Chronology'], ['debates', 'Debates'], ['papers', 'Previous papers'], ['test', 'Practice test'], ['cards', 'Revision cards']];
J.V.unit = function (root, param) {
var i = param.indexOf('-'), id = i < 0 ? param : param.slice(0, i), tab = i < 0 ? '' : param.slice(i + 1), u = J.unit(id);
if (!u) { root.appendChild(U.empty('This unit does not exist', 'The address may be out of date.', h('a', { class: 'btn', href: '#syllabus' }, 'Open the syllabus'))); return; }
var ts = J.unitTopics(id), m = LN.unit(id), S = J.S(), hours = ts.reduce(function (s, t) { return s + (st(t.id) >= 2 ? 0 : t.h); }, 0);
U.crumbs([[u.paper === 1 ? 'Paper 1' : 'Paper 2', 'syllabus'], [u.extra ? u.name : 'Unit ' + u.n]]);
root.appendChild(U.pageHead(u.extra ? u.name : 'Unit ' + u.n + '. ' + u.name, u.syl));
root.appendChild(U.meta4([['Studied', m.done + ' of ' + m.of + ' topics'], ['Mastery', m.perf == null ? 'Not yet assessed' : m.perf + '%, ' + LN.BANDS[m.band].t.toLowerCase()], ['Attempts', U.num(m.n)], ['Time to finish', hours ? U.mins(hours * 60) : 'Complete']]));
root.appendChild(U.tabs(UT, tab, function (x) { return '#unit-' + id + (x ? '-' + x : ''); }));
var box = h('div', { class: 'stack loose' }); root.appendChild(box);
if (tab === 'chronology') U.later(box, ['topics', 'bank'], function (b) {
var ev = J.events.filter(function (e) { return e.u === id; }).sort(function (a, c) { return a.y - c.y; });
if (!ev.length) { b.appendChild(U.empty('No dated events belong to this unit', 'Chronology for this unit is carried by its topic notes.')); return; }
b.appendChild(h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: quiz({ ids: function (G) { return G.sample(G.pool({ units: [id], kinds: ['ch'] }), 10); }, title: 'Chronology, ' + J.unitLabel(u) }) }, 'Practise the order'), h('a', { class: 'btn', href: '#timeline' }, 'Open the full timeline')));
b.appendChild(h('dl', { class: 'chron' }, ev.map(function (e) { return h('div', null, h('dt', null, (e.approx ? 'c. ' : '') + J.fmtYear(e.y)), h('dd', null, e.t)); })));
});
else if (tab === 'debates') U.later(box, ['research'], function (b) {
var ds = (J.DEBATES || []).filter(function (d) { return (d.u || []).indexOf(id) >= 0; });
if (!ds.length) { b.appendChild(U.empty('No separate debate is recorded for this unit', 'Differences of interpretation are discussed inside the topic notes and in the historiography studio.', h('a', { class: 'btn', href: '#studio' }, 'Open the studio'))); return; }
b.appendChild(h('ul', { class: 'dir' }, ds.map(function (d) { return h('li', null, h('a', { href: '#debate-' + d.id }, h('b', null, d.t), h('span', null, d.q))); })));
});
else if (tab === 'papers') U.later(box, ['topics', 'bank', 'practice', 'papers'], function (b) {
var own = S.pyq.map(function (q, k) { return [q, k]; }).filter(function (x) { return x[0].u === id && !x[0].gone; }), set = J.papers.bank().filter(function (x) { return x[1] === id; }), by = {};
set.forEach(function (x) { (by[x[3].id] = by[x[3].id] || []).push(x[0]); });
if (!own.length && !set.length) { b.appendChild(U.empty('No question of this unit has been found in the papers yet', 'The collection grows as further papers are added. You can also import a paper that you hold.', h('a', { class: 'btn primary', href: '#papers' }, 'Previous papers'))); return; }
if (set.length) U.add(b, [h('p', null, U.n(set.length, 'question') + ' of this unit in ' + U.n(Object.keys(by).length, 'question paper') + ' of past sessions.'),
h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: function () { J.papers.practise(set.map(function (x) { return x[0]; }), 'Previous papers: ' + J.unitLabel(u, 1)); } }, 'Practise ' + Math.min(20, set.length) + ' of them'), h('a', { class: 'btn', href: '#papers-units' }, 'Topics that recur')),
U.table(['Paper', 'Questions', ''], J.papers.list.filter(function (m) { return by[m.id]; }).sort(function (x, y) { return (y.d || y.s) < (x.d || x.s) ? -1 : 1; }).slice(0, 40).map(function (m) { return [h('a', { href: '#paper-' + m.id }, J.papers.title(m)), by[m.id].length, h('button', { class: 'btn small', onclick: function () { J.papers.practise(by[m.id], J.papers.title(m) + ': ' + J.unitLabel(u, 1), 50); } }, 'Practise')]; }))]);
if (own.length) U.add(b, [h('h3', null, 'Questions you have imported'), h('div', { class: 'row' }, h('button', { class: 'btn', onclick: quiz({ ids: own.map(function (x) { return 'y|' + x[1]; }), title: 'Imported questions, ' + J.unitLabel(u) }) }, 'Practise these ' + U.n(own.length, 'question'))), h('ol', { class: 'plist' }, own.map(function (x) { return h('li', null, x[0].q, h('div', { class: 'small muted' }, x[0].y || '')); }))]);
});
else if (tab === 'test') {
box.appendChild(h('p', { class: 'prose' }, 'A unit test is timed at the pace of the examination, 72 seconds a question. Its questions are drawn from every topic of the unit, and the result is added to your record of the unit.'));
box.appendChild(h('div', { class: 'grid3' }, [[15, 'Short test'], [30, 'Unit test'], [50, 'Full unit paper']].map(function (x) { return h('button', { class: 'btn big', onclick: quiz({ ids: function (G) { return LN.interleave(G.sample(G.pool({ units: [id] }), x[0]), function (q) { return (G.get(q) || {}).topic || (G.get(q) || {}).src; }); }, title: x[1] + ', ' + J.unitLabel(u), mode: 'test' }) }, x[1] + ', ' + x[0] + ' questions, ' + U.mins(x[0] * 1.2)); })));
box.appendChild(h('div', { class: 'row' }, h('button', { class: 'btn', onclick: function () { J.need(['topics', 'bank', 'practice']).then(function () { J.startAdaptive(id); }); } }, 'Adaptive sequence for this unit'), h('span', { class: 'small muted' }, 'Present stage: ' + LN.STAGES[LN.stage(id)].toLowerCase() + '.')));
}
else if (tab === 'cards') {
var due = 0, all = 0; box.appendChild(U.loading());
J.need(['topics', 'bank']).then(function () {
box.innerHTML = ''; var deck = J.cardsForUnit(id); ts.forEach(function (t) { deck = deck.concat(J.cardsForTopic(t.id)); });
var seen = {}; deck = deck.filter(function (c) { return !seen[c.id] && (seen[c.id] = 1); }); all = deck.length;
deck.forEach(function (c) { var r = S.cards[c.id]; if (r && r[1] <= D.num()) due++; });
var inn = deck.filter(function (c) { return S.cards[c.id]; }).length;
U.add(box, [h('div', { class: 'stat-row' }, U.stat(all, 'cards in the unit'), U.stat(inn, 'in your deck'), U.stat(due, 'due now')),
h('div', { class: 'row' }, due ? h('a', { class: 'btn primary', href: '#cards-' + id }, 'Review ' + U.n(due, 'card')) : null, inn < all ? h('button', { class: 'btn', onclick: function () { var n = J.unlockUnitCards(id); U.toast(n ? U.n(n, 'card') + ' added to the deck' : 'Study a topic to add the rest'); U.route(); } }, 'Add the fact cards of this unit') : null),
h('p', { class: 'muted small' }, 'Cards drawn from a topic enter the deck when that topic is marked as studied. Fact cards, on authors, sites, reigns and dates, can be added at once.')]);
});
}
else {
box.appendChild(h('div', { class: 'grid2' }, h('section', { class: 'card' }, h('h2', null, 'Topics'), h('div', null, ts.map(topicRow))),
h('div', { class: 'stack loose' },
h('section', { class: 'card' }, h('h2', null, 'Mastery'), h('div', { class: 'syl-rows' }, LN.DIMS.map(function (d, k) { var x = m.dims[k]; return h('div', { class: 'syl-row' }, h('span', null, d.t), U.bar(x.v || 0, '', d.t), h('span', { class: 'small' }, x.v == null ? 'none' : x.v + '%')); })), h('p', { class: 'small muted' }, 'A figure appears once three questions of that kind have been attempted.')),
h('section', { class: 'card' }, h('h2', null, 'Reading'), h('ul', { class: 'biblio' }, (u.books || []).map(function (b) { return U.mdEl('li', b); })), (u.ignou || []).length ? h('p', { class: 'small muted' }, 'IGNOU, MA in History: ' + u.ignou.join('; ') + '. The course material is available at egyankosh.ac.in.') : null,
h('div', { class: 'row' }, h('a', { class: 'btn small', href: '#library-' + id }, 'Sources for this unit'), h('a', { class: 'btn small', href: '#videos' }, 'Lectures'))))));
}
};
var MODES = [['read', 'Read'], ['points', 'Main points'], ['recall', 'Recall'], ['teach', 'Explain it back'], ['quiz', 'Practise']];
J.V.learn = function (root, id) {
if (!id) { U.go('syllabus'); return; }
var t = J.topic(id), S = J.S();
if (!t) { root.appendChild(U.empty('This topic does not exist', 'The address may be out of date.', h('a', { class: 'btn', href: '#syllabus' }, 'Open the syllabus'))); return; }
if (J.V.learnReady !== noteKey(t) && J.bundleNames && J.bundleNames().indexOf(noteKey(t)) >= 0 && !J.ready([noteKey(t)])) {
root.appendChild(U.loading()); J.need([noteKey(t)]).then(U.route, function () { J.V.learnReady = noteKey(t); U.route(); }); return;
}
J.markStarted(id); S.now = { id: id };
var u = J.unit(t.u), s = st(id), note = J.NOTES[id], ts = J.unitTopics(t.u), mode = S.learnMode, state = S.topics[id] || {};
if (mode === 'cards' || mode === 'page') mode = 'points';
if (!mode || (mode === 'read' && !(note && note.s))) mode = note && note.s ? 'read' : 'points';
var modes = MODES.filter(function (m) { return m[0] !== 'read' || (note && note.s); });
U.crumbs([[u.paper === 1 ? 'Paper 1' : 'Paper 2', 'syllabus'], [u.extra ? 'World history' : 'Unit ' + u.n, 'unit-' + u.id], [t.t]]);
root.appendChild(h('header', { class: 'page-head' }, h('h1', null, t.t), note && note.sc ? U.mdEl('p', note.sc) : null));
root.appendChild(U.meta4([['Topic', (ts.indexOf(t) + 1) + ' of ' + ts.length + ' in ' + (u.extra ? 'the strand' : 'Unit ' + u.n)], ['Time', U.mins(t.h * 60)], ['State', U.ST[s] + (s === 1 && (S.read[id] || {}).p ? ', ' + S.read[id].p + '% read' : '')], ['Next revision', state.next ? (state.next <= D.today() ? 'Due today' : U.date(state.next)) : 'Set once studied']]));
root.appendChild(U.seg(modes, mode, function (m) { if (m === 'quiz') { topicQuiz(t)(); return; } S.learnMode = m; J.save(); U.route(); }, 'Way of studying'));
var body = h('div', { class: 'lesson' }); root.appendChild(body);
if (mode === 'read') readView(body, t, note); else if (mode === 'recall') recallView(body, t); else if (mode === 'teach') teachView(body, t, note); else pointsView(body, t);
root.appendChild(finish(t));
root.appendChild(more(t, u, note));
var all = J.topics, i = all.indexOf(t), prev = all[i - 1], next = all[i + 1];
root.appendChild(h('nav', { class: 'row between', 'aria-label': 'Neighbouring topics' }, prev ? h('a', { class: 'btn ghost', href: '#learn-' + prev.id }, U.icon('arrowL', 18), prev.t) : h('span'), next ? h('a', { class: 'btn ghost', href: '#learn-' + next.id }, next.t, U.icon('arrowR', 18)) : h('span')));
reading(t);
};
function topicQuiz(t) { return quiz({ ids: function (G) { return G.topicQuestions(t.id, 8); }, title: 'Practice: ' + t.t, topic: t.id }); }
function reading(t) {
var last = Date.now(), old = U.cleanup, touch = function () { last = Date.now(); };
['scroll', 'pointerdown', 'keydown', 'pointermove'].forEach(function (e) { window.addEventListener(e, touch, { passive: true }); });
var id = setInterval(function () { if (!document.hidden && Date.now() - last < 90000) { J.activity('read', 0.5, t.u); J.save(); } }, 30000);
U.cleanup = function () { clearInterval(id); ['scroll', 'pointerdown', 'keydown', 'pointermove'].forEach(function (e) { window.removeEventListener(e, touch); }); U.stopSpeaking(); if (old) old(); };
}
function readView(body, t, note) {
var S = J.S(), id = t.id, art = h('article', { class: 'prose w-' + (S.prefs.width || 'medium') }), all = [];
var hl = S.hl[id] || (S.hl[id] = {}), bm = S.bm[id] || (S.bm[id] = {});
function para(text, pid) {
var p = U.withCites(U.mdEl('p', text, { 'data-pid': pid, id: 'p-' + pid }), note.refs), box = h('div', { class: 'para' });
var b = h('button', { class: 'iconbtn pbm', 'aria-pressed': String(!!bm[pid]), 'aria-label': bm[pid] ? 'Remove the bookmark from this paragraph' : 'Bookmark this paragraph', title: 'Bookmark this paragraph', onclick: function () { if (bm[pid]) delete bm[pid]; else bm[pid] = 1; J.save(); b.setAttribute('aria-pressed', String(!!bm[pid])); } }, U.icon('bookmark', 18));
U.add(box, [b, p]); all.push(p); U.paintMarks(p, hl[pid]); margins(box, hl[pid]); return box;
}
function section(title, items, key) { if (!items || !items.length) return; art.appendChild(h('h2', null, title)); items.forEach(function (x, k) { art.appendChild(para(x, key + '.' + k)); }); }
(note.s || []).forEach(function (sec, i) { art.appendChild(h('h2', null, sec[0])); sec.slice(1).forEach(function (x, k) { art.appendChild(para(x, i + '.' + k)); }); });
if (note.ch) { art.appendChild(h('h2', null, 'Chronology')); art.appendChild(h('dl', { class: 'chron' }, note.ch.map(function (c) { return h('div', null, h('dt', null, c[0]), U.mdEl('dd', c[1])); }))); }
section('Historiography', note.hb, 'hb'); section('Sources for the topic', note.src, 'src');
section('Where candidates go wrong', note.tr, 'tr');
if (note.sum) { art.appendChild(h('h2', null, 'Revision summary')); art.appendChild(para(note.sum, 'sum')); }
if (note.refs && note.refs.length) { var bl = h('ol', { class: 'biblio' }); art.appendChild(h('h2', null, 'Bibliography')); art.appendChild(bl); U.later(bl, ['research'], function (b) { note.refs.forEach(function (r) { var x = U.sourceOf(r); b.appendChild(h('li', null, x ? h('a', { href: '#source-' + x.id }, U.cite(x)) : String(r))); }); }); }
var bar = h('div', { class: 'row between' }, h('div', { class: 'row' }, U.speaker('Read aloud', function () { return all.map(function (p) { return p.textContent; }); }, function (i) { all.forEach(function (p, k) { p.classList.toggle('speaking', k === i); }); if (i > 0 && all[i]) all[i].scrollIntoView({ block: 'center', behavior: 'smooth' }); }),
h('button', { class: 'btn small', onclick: U.openSize }, 'Text and width'), h('button', { class: 'btn small', 'aria-pressed': String(!!S.prefs.focus), onclick: function (e) { S.prefs.focus = !S.prefs.focus; J.save(); U.applyPrefs(); e.currentTarget.setAttribute('aria-pressed', String(S.prefs.focus)); } }, 'Distraction-free')), marks());
function marks() {
var n = Object.keys(bm).length, k = Object.keys(hl).reduce(function (a, p) { return a + hl[p].length; }, 0);
return n || k ? h('button', { class: 'linkish small', onclick: listMarks }, U.list([n ? U.n(n, 'bookmark') : '', k ? U.n(k, 'highlight') : ''].filter(Boolean))) : h('span', { class: 'small muted' }, 'Select any passage to highlight it or add a note');
}
function listMarks() {
var rows = []; Object.keys(bm).forEach(function (p) { rows.push([p, 'Bookmark', (all.filter(function (x) { return x.getAttribute('data-pid') === p; })[0] || {}).textContent || '']); });
Object.keys(hl).forEach(function (p) { hl[p].forEach(function (x) { rows.push([p, x.n ? 'Note: ' + x.n : 'Highlight', x.q]); }); });
var m = U.modal([h('div', { class: 'row between' }, h('h2', null, 'Marked passages'), U.closeBtn(function () { m.close(); })), h('ul', { class: 'linklist' }, rows.map(function (r) { return h('li', null, h('button', { class: 'linkish', style: { textAlign: 'left' }, onclick: function () { m.close(); var e = document.getElementById('p-' + r[0]); if (e) e.scrollIntoView({ block: 'center' }); } }, h('span', { class: 'small muted' }, r[1]), h('br'), r[2].slice(0, 140) + (r[2].length > 140 ? '\u2026' : ''))); }))], { label: 'Marked passages' });
}
U.add(body, [bar, art]);
var stop1 = U.onSelect(art, function (ps, kind) {
function store(txt) { ps.forEach(function (x) { var l = hl[x.pid] || (hl[x.pid] = []); l.push({ s: x.s, e: x.e, q: x.q, c: kind === 2 ? 2 : 1, n: txt || '' }); refresh(x.pid); }); J.activity('notes', 0.5, t.u); J.save(); }
if (kind === 'note') { var ta = h('textarea', { class: 'input', 'aria-label': 'Margin note' }), m = U.modal([h('h2', null, 'Margin note'), h('p', { class: 'muted small' }, '\u201C' + ps[0].q.slice(0, 160) + (ps[0].q.length > 160 ? '\u2026' : '') + '\u201D'), ta, h('div', { class: 'row', style: { justifyContent: 'flex-end' } }, h('button', { class: 'btn', onclick: function () { m.close(); } }, 'Cancel'), h('button', { class: 'btn primary', onclick: function () { m.close(); store(ta.value.trim()); } }, 'Save note'))]); }
else store('');
});
art.addEventListener('click', function (e) {
var k = e.target.closest('mark'); if (!k) return; var pid = k.closest('[data-pid]').getAttribute('data-pid'), x = (hl[pid] || [])[+k.getAttribute('data-i')]; if (!x) return;
var ta = h('textarea', { class: 'input', 'aria-label': 'Margin note' }); ta.value = x.n || '';
var m = U.modal([h('h2', null, 'Highlight'), h('p', { class: 'muted small' }, '\u201C' + x.q.slice(0, 200) + '\u201D'), ta, h('div', { class: 'row between' }, h('button', { class: 'btn bad', onclick: function () { hl[pid].splice(hl[pid].indexOf(x), 1); if (!hl[pid].length) delete hl[pid]; J.save(); m.close(); refresh(pid); } }, 'Remove highlight'), h('button', { class: 'btn primary', onclick: function () { x.n = ta.value.trim(); J.save(); m.close(); refresh(pid); } }, 'Save note'))]);
});
function refresh(pid) { var p = all.filter(function (x) { return x.getAttribute('data-pid') === pid; })[0]; if (!p) return; [].forEach.call(p.querySelectorAll('mark'), function (k) { while (k.firstChild) k.parentNode.insertBefore(k.firstChild, k); k.remove(); }); p.normalize(); U.paintMarks(p, hl[pid]); margins(p.parentNode, hl[pid]); bar.lastChild.replaceWith(marks()); }
var rd = S.read[id] || (S.read[id] = { p: 0 }), tick = null;
if (rd.pid && rd.p > 3 && rd.p < 97) { var at = document.createElement('div'); at.className = 'notice'; U.add(at, [U.icon('bookmark', 20), h('div', null, h('span', null, 'You had read ' + rd.p + ' per cent of this note.'), h('div', { class: 'row' }, h('button', { class: 'btn small', onclick: function () { at.remove(); var e = document.getElementById('p-' + rd.pid); if (e) e.scrollIntoView({ block: 'start' }); } }, 'Continue from there')))]); body.insertBefore(at, art); }
function where() {
tick = null; var line = window.innerHeight * 0.6, k = -1; all.forEach(function (p, i) { if (p.getBoundingClientRect().top < line) k = i; });
if (k < 0) return; var pc = Math.round((k + 1) / all.length * 100); if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 200) pc = 100;
if (pc > (rd.p || 0)) { rd.p = pc; rd.at = Date.now(); J.save(); } if (k > 0) rd.pid = all[k].getAttribute('data-pid');
}
function onScroll() { if (!tick) tick = setTimeout(where, 400); }
window.addEventListener('scroll', onScroll, { passive: true });
U.cleanup = function () { window.removeEventListener('scroll', onScroll); clearTimeout(tick); stop1(); };
}
function margins(box, list) { [].forEach.call(box.querySelectorAll('.margin'), function (x) { x.remove(); }); (list || []).forEach(function (x) { if (x.n) box.appendChild(h('div', { class: 'margin' }, x.n)); }); }
function pointsView(body, t) {
var S = J.S(), one = S.prefs.cardMode;
body.appendChild(h('div', { class: 'row' }, U.seg([[false, 'Whole page'], [true, 'One at a time']], !!one, function (v) { S.prefs.cardMode = v; J.save(); U.route(); }, 'Layout'), U.speaker('Read aloud', (t.p || []))));
if (!one) {
body.appendChild(h('ul', { class: 'plist prose w-' + (S.prefs.width || 'medium') }, (t.p || []).map(function (p) { return U.mdEl('li', p); })));
if (t.d) body.appendChild(h('section', { class: 'card' }, h('h2', null, 'Outline'), U.tree(t.d)));
if ((t.m || []).length) body.appendChild(h('section', { class: 'stack' }, h('h2', null, 'Memory aids'), t.m.map(function (m) { return h('div', { class: 'mnem' }, h('b', null, m[0]), h('span', null, m[1])); })));
if ((t.f || []).length) body.appendChild(h('section', { class: 'stack' }, h('h2', null, 'Worth knowing'), t.f.map(function (f) { return U.mdEl('p', f, { class: 'fact' }); })));
return;
}
var secs = (t.p || []).map(function (p, i) { return [U.mdEl('div', p), 'Point ' + (i + 1) + ' of ' + t.p.length]; });
if (t.d) secs.push([U.tree(t.d), 'Outline']); (t.m || []).forEach(function (m) { secs.push([h('div', { class: 'mnem' }, h('b', null, m[0]), h('span', null, m[1])), 'Memory aid']); });
var pos = S.cardPos || (S.cardPos = {}), idx = Math.min(pos[t.id] || 0, secs.length - 1), prog = h('div'), card = h('div'), ctl = h('div', { class: 'row between' });
U.add(body, [prog, card, ctl]);
function go(k) { idx = Math.max(0, Math.min(secs.length - 1, k)); draw(); }
function draw() {
pos[t.id] = idx; J.save(); prog.innerHTML = card.innerHTML = ctl.innerHTML = '';
prog.appendChild(U.bar(U.pct(idx + 1, secs.length), '', 'Position in the topic'));
card.appendChild(h('div', { class: 'pointer-card', 'aria-live': 'polite' }, h('p', { class: 'small muted' }, secs[idx][1]), secs[idx][0]));
U.add(ctl, [h('button', { class: 'btn', disabled: idx === 0, onclick: function () { go(idx - 1); } }, U.icon('arrowL', 18), 'Back'), h('span', { class: 'small muted num' }, (idx + 1) + ' of ' + secs.length), h('button', { class: 'btn primary', disabled: idx === secs.length - 1, onclick: function () { go(idx + 1); } }, 'Next', U.icon('arrowR', 18))]);
}
draw();
function key(e) { if (e.target.closest && e.target.closest('input, textarea, select, button, a')) return; if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); go(idx + 1); } else if (e.key === 'ArrowLeft') go(idx - 1); }
document.addEventListener('keydown', key); U.cleanup = function () { document.removeEventListener('keydown', key); };
}
function recallView(body, t) {
var total = 0, shown = 0, S = J.S(), counter = h('span', { class: 'pill' }), list = h('ul', { class: 'plist prose w-' + (S.prefs.width || 'medium') });
function count() { counter.textContent = shown + ' of ' + total + ' shown'; }
(t.p || []).forEach(function (p) {
var li = h('li');
p.split(/(\*\*.+?\*\*)/g).forEach(function (part) {
var m = part.match(/^\*\*(.+)\*\*$/); if (!m) { li.appendChild(document.createTextNode(U.plain(part))); return; }
total++; var c = h('span', { class: 'cloze', role: 'button', tabindex: '0', 'aria-label': 'Hidden term; press to show it' }, m[1]);
var show = function () { if (c.classList.contains('shown')) return; c.classList.add('shown'); c.removeAttribute('aria-label'); c.removeAttribute('role'); shown++; count(); };
c.addEventListener('click', show); c.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(); } }); li.appendChild(c);
});
list.appendChild(li);
});
count();
U.add(body, [h('div', { class: 'row between' }, h('p', { class: 'muted' }, 'State each hidden term before showing it. Attempting recall fixes the material more securely than reading it again.'), counter), list, h('div', { class: 'row' }, h('button', { class: 'btn small', onclick: function () { [].forEach.call(list.querySelectorAll('.cloze'), function (c) { c.click(); }); } }, 'Show every term'))]);
}
var RUB = [['core', 'The central claim is stated in the first two sentences'], ['time', 'Dates or the order of events are given'], ['why', 'Causes and consequences are explained, not only listed'], ['ev', 'At least one source, site, inscription or text is named as evidence'], ['view', 'A difference among historians is mentioned where one exists']];
function teachView(body, t, note) {
var S = J.S(), past = S.teach[t.id] || [], ta = h('textarea', { class: 'input', style: { minHeight: '220px' }, 'aria-label': 'Your explanation' }), out = h('div', { class: 'stack' }), draft = S.teachDraft && S.teachDraft[0] === t.id ? S.teachDraft[1] : ''; ta.value = draft;
ta.addEventListener('input', function () { S.teachDraft = [t.id, ta.value]; J.save(); });
var prompts = (t.k || []).length ? t.k : ['Explain this topic to a student who has not met it before.'];
U.add(body, [h('section', { class: 'card' }, h('h2', null, 'Explain it back'), h('ul', { class: 'plist' }, prompts.map(function (k) { return U.mdEl('li', k); })), h('p', { class: 'muted small' }, 'Write without looking at the note, as if to a student who has not met the topic. The check afterwards compares your text with the terms of the main points; the judgement on the argument is yours to make.'), ta,
h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: check }, 'Check my explanation'))), out, past.length ? U.fold('Earlier explanations', past.slice().reverse().map(function (x) { return h('div', { class: 'stack' }, h('b', { class: 'small' }, U.date(x.d, { y: 1 }) + ', ' + x.c + ' of ' + x.of + ' key terms, ' + x.r + ' of ' + RUB.length + ' criteria'), h('p', { class: 'small', style: { whiteSpace: 'pre-line' } }, x.t)); }), false, U.n(past.length, 'attempt')) : null]);
function check() {
var txt = ta.value.trim(); if (txt.split(/\s+/).length < 30) { U.toast('Write at least thirty words before checking'); ta.focus(); return; }
var low = fold(txt), terms = [], seen = {}; (t.p || []).forEach(function (p) { (p.match(/\*\*(.+?)\*\*/g) || []).slice(0, 2).forEach(function (m) { m = m.slice(2, -2); if (m.length > 3 && !seen[m]) { seen[m] = 1; terms.push(m); } }); });
var has = terms.filter(function (m) { return fold(m).split(/[^a-z0-9]+/).filter(function (w) { return w.length > 3 || /^\d{3,}$/.test(w); }).some(function (w) { return low.indexOf(w) >= 0; }); }), miss = terms.filter(function (m) { return has.indexOf(m) < 0; }), ticks = {};
if (/\b(\d{3,4}|century|CE|BCE)\b/.test(txt)) ticks.time = 1; if (/\b(because|therefore|led to|result|consequence|owing|caused?|hence|thus)\b/i.test(txt)) ticks.why = 1; if (/\b(argue|argues|argued|historian|according to|interpret|school|view)\b/i.test(txt)) ticks.view = 1;
out.innerHTML = '';
out.appendChild(h('section', { class: 'card' }, h('h2', null, has.length + ' of ' + terms.length + ' key terms appear'), miss.length ? h('p', null, 'Not mentioned: ' + U.list(miss.slice(0, 10)) + (miss.length > 10 ? ', among others' : '') + '. Not all of them need to appear, but each is worth being able to place.') : h('p', null, 'Every key term of the main points is present.'),
h('fieldset', { class: 'stack plain' }, h('legend', null, h('b', null, 'Judge the explanation against these criteria')), RUB.map(function (r) { return h('label', { class: 'row' }, h('input', { type: 'checkbox', checked: ticks[r[0]] ? true : null, onchange: function (e) { ticks[r[0]] = e.target.checked ? 1 : 0; } }), h('span', null, r[1])); })),
h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: function () { var l = S.teach[t.id] || (S.teach[t.id] = []); l.push({ d: D.today(), t: txt, c: has.length, of: terms.length, r: RUB.filter(function (r) { return ticks[r[0]]; }).length }); if (l.length > 5) l.shift(); S.teachDraft = null; J.activity('notes', Math.min(20, txt.split(/\s+/).length / 25), t.u); J.addXP(20, 'teach'); U.toast('Explanation saved'); U.route(); } }, 'Save this explanation'))));
out.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}
}
function fold(s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); }
function finish(t) {
var S = J.S(), s = st(t.id), state = S.topics[t.id] || {}, due = state.next && state.next <= D.today();
if (s >= 2) return h('section', { class: 'card' }, h('h2', null, due ? 'Record this revision' : 'Studied'), h('p', { class: 'muted' }, due ? 'How much could be recalled before looking? The answer sets the date of the next revision.' : 'The next revision is set for ' + U.date(state.next || D.today()) + '. It can also be recorded early.'),
h('div', { class: 'row' }, [['Little was recalled', 0], ['Most was recalled', 1], ['Recalled in full', 2]].map(function (r) { return h('button', { class: 'btn', onclick: function () { J.reviseTopic(t.id, r[1]); J.activity('revise', 3, t.u); U.toast('Next revision on ' + U.date(J.S().topics[t.id].next)); U.go(due ? 'revise' : 'learn-' + t.id); } }, r[0]); }), h('button', { class: 'btn primary', onclick: topicQuiz(t) }, 'Practise this topic')));
return h('section', { class: 'card' }, h('h2', null, 'When the topic is understood'), h('p', { class: 'muted' }, 'Marking it as studied places its cards in your deck and schedules revision after 1, 3, 7, 14, 30 and 60 days, adjusted to how well it is recalled and to the date of the examination.'),
h('div', { class: 'row' }, h('button', { class: 'btn primary big', onclick: function () { J.markLearned(t.id); U.toast('Marked as studied. The first revision falls tomorrow.'); U.sound('good'); U.route(); } }, U.icon('check', 20), 'Mark as studied'), h('button', { class: 'btn big', onclick: topicQuiz(t) }, 'Practise this topic')));
}
function more(t, u, note) {
var S = J.S(), box = h('div', { class: 'stack' }), ta = h('textarea', { class: 'input', 'data-rec': 'note|' + t.id, 'aria-label': 'Your notes on this topic', style: { minHeight: '140px' } }); ta.value = S.notes[t.id] || '';
var tm; ta.addEventListener('input', function () { S.notes[t.id] = ta.value; J.save(); clearTimeout(tm); tm = setTimeout(function () { J.activity('notes', 0.5, t.u); }, 4000); });
box.appendChild(U.fold('Your notes', [ta, h('p', { class: 'small muted' }, 'Saved as you type.')], !!ta.value, ta.value ? U.n(ta.value.trim().split(/\s+/).length, 'word') : 'none yet'));
if (J.bundleNames().indexOf('diagrams') >= 0 || J.diagramsFor) { var dg = h('div', { class: 'row' }), df = U.fold('Diagrams', dg); df.addEventListener('toggle', function () { if (dg.childNodes.length) return; U.later(dg, ['topics', 'diagrams'], function (b) { var l = J.diagramsFor(t.id); if (!l.length) b.appendChild(h('p', { class: 'muted small' }, 'No diagram is attached to this topic.')); l.forEach(function (d) { b.appendChild(h('a', { class: 'btn small', href: '#diag-' + d.id }, d.t)); }); }); }); box.appendChild(df); }
if (J.ROUTES['mind-maps']) box.appendChild(h('div', { class: 'row' }, h('a', { class: 'btn small', href: '#mind-maps-explore-' + t.id }, U.icon('mind', 18), 'Mind map of this topic')));
box.appendChild(U.fold('Further reading', [h('ul', { class: 'biblio' }, (t.r || []).concat(note && note.refs ? [] : u.books || []).map(function (r) { return U.mdEl('li', r); })), (u.ignou || []).length ? h('p', { class: 'small muted' }, 'IGNOU, MA in History: ' + u.ignou.join('; ') + ', at egyankosh.ac.in.') : null]));
if (S.books2 && Object.keys(S.books2).length || (window.indexedDB && S.hasBooks)) { var bf = h('div', { class: 'stack' }), fo = U.fold('From your own books', bf); fo.addEventListener('toggle', function () { if (bf.childNodes.length) return; U.later(bf, ['topics', 'bank', 'practice', 'study', 'books'], function (b) { (J.booksReady || Promise.resolve()).then(function () { J.topicBooks(b, t); }); }); }); box.appendChild(fo); }
box.appendChild(h('div', { class: 'row' }, h('button', { class: 'btn small', onclick: function () { U.go('exports-topic-' + t.id); } }, U.icon('print', 18), 'Print or save this note'), h('button', { class: 'btn small ghost', onclick: function () { U.go('corrections-note-' + t.id); } }, U.icon('flag', 18), 'Report an academic error')));
return box;
}
J.V.plan = function (root) {
var S = J.S(), p = J.planEnsure(), t = D.today(), last = p.days[p.days.length - 1];
root.appendChild(U.pageHead('Study plan', S.profile.examDate ? 'The plan runs to ' + U.date(last.date, { y: 1 }) + ' and is fitted to the examination on ' + U.date(S.profile.examDate, { y: 1 }) + '.' : 'The plan runs for ' + p.days.length + ' days, to ' + U.date(last.date, { y: 1 }) + '. Setting the date of the examination fits it to the time that remains.'));
var ph = [1, 2, 3].map(function (n) { var d = p.days.filter(function (x) { return x.phase === n; }); return d.length ? [n, d] : null; }).filter(Boolean), W = { 1: 'Every topic is studied once, with a review day each week.', 2: 'Units are revised in turn and tested under time.', 3: 'Full papers on alternate days, each followed by a review of errors.' };
root.appendChild(h('div', { class: 'grid3' }, ph.map(function (x) { var now = x[1].some(function (d) { return d.date === t; }); return h('section', { class: 'card' }, h('h2', null, J.phaseName(x[0])), h('p', { class: 'num small' }, U.date(x[1][0].date, { short: 1 }) + ' to ' + U.date(x[1][x[1].length - 1].date, { short: 1 }) + ', ' + U.n(x[1].length, 'day')), h('p', { class: 'small muted' }, W[x[0]] + (now ? ' This is the present phase.' : ''))); })));
var date = h('input', { class: 'input', type: 'date', min: D.add(t, 7), value: S.profile.examDate || '', style: { maxWidth: '12rem' }, onchange: function () { J.planForExam(date.value); U.toast(date.value ? 'The plan now runs to the examination' : 'Examination date removed'); U.route(); } });
root.appendChild(h('div', { class: 'row' }, h('label', { class: 'row small' }, 'Examination date', date), h('button', { class: 'btn', onclick: function () { U.confirm('Replan from today?', 'Topics not yet studied are spread over the days that remain. The end date and your progress stay as they are.', 'Replan', function () { J.planReplan(); U.route(); }); } }, 'Replan from today'), h('a', { class: 'btn', href: '#calendar' }, 'Send to a calendar'), h('a', { class: 'btn', href: '#exports-plan' }, 'Print the schedule')));
var weeks = []; p.days.forEach(function (d) { var w = Math.floor(d.d / 7); (weeks[w] = weeks[w] || []).push(d); });
weeks.forEach(function (ds, w) {
var now = ds.some(function (d) { return d.date === t; }), past = ds[ds.length - 1].date < t;
root.appendChild(h('details', { class: 'fold', open: now ? true : null, id: now ? 'plan-now' : null }, h('summary', null, h('span', null, 'Week ' + (w + 1) + (now ? ', this week' : '')), h('span', { class: 'muted small' }, J.phaseName(ds[0].phase) + ', from ' + U.date(ds[0].date, { short: 1 }) + (past ? ', past' : ''))),
h('div', { class: 'in' }, ds.map(function (d) { return h('div', { class: 'plan-day' + (d.date === t ? ' today' : '') }, h('div', null, h('div', { class: 'dn' }, U.date(d.date, { short: 1 })), h('div', { class: 'small muted' }, U.date(d.date, { wd: 1 }).split(' ')[0].slice(0, 3))),
h('ul', null, d.tasks.map(function (x, i) { var done = J.taskDone(d, x, i); return h('li', { class: done ? 'muted' : '' }, h('button', { class: 'linkish', style: { textAlign: 'left' }, onclick: J.taskAction(x) }, J.taskLabel(x)), done ? h('span', { class: 'small' }, ' (done)') : null); })), J.calButton ? J.calButton(d) : h('span')); }))));
});
var el = document.getElementById('plan-now'); if (el) setTimeout(function () { if (window.scrollY < 40) el.scrollIntoView({ block: 'nearest' }); }, 60);
};
})(window.JRF);


(function (J) {
'use strict';
var U = J.UI, h = U.h, G = J.G, D = J.date;
function cap() { return J.S().prefs.newCards || 25; }
function dueQueue(unit) {
var S = J.S(), dn = D.num(), rev = [], fresh = [];
for (var id in S.cards) { var c = S.cards[id]; if (c[1] > dn) continue; if (unit) { var cd = J.getCard(id); if (!cd || (cd.u !== unit && cd.tid !== unit)) continue; } if (c[2] > 0) rev.push(id); else fresh.push(id); }
return J.shuffle(rev, J.rng(dn)).concat(fresh.slice(0, unit ? 60 : Math.max(0, cap() - (J.dayLog().newCards || 0))));
}
J.dueQueue = dueQueue;
J.recallIds = function (topic, unit) {
var T = topic && J.topic(topic), own = T ? J.cardsForTopic(topic).map(function (c) { return c.id; }) : [], more = [];
J.pairs.forEach(function (p) { if (topic ? J.CLASS.pairs[p.id] === topic : p.u === unit) p.items.forEach(function (_, i) { more.push('p|' + p.id + '|' + i); }); });
J.dyn.forEach(function (d) { if (topic ? J.CLASS.dyn[d.id] === topic : d.u === unit) d.kings.forEach(function (_, i) { more.push('k|' + d.id + '|' + i); }); });
return own.concat(J.shuffle(more, J.rng(Date.now()))).filter(function (id) { return J.getCard(id); }).slice(0, 25);
};
J.V.revise = function (root) {
var S = J.S(), topics = J.topicsDue(), queue = dueQueue(), qs = J.mistakesDue(), mins = Math.round(topics.length * 5 + queue.length * 0.35 + Math.min(40, qs.length) * 1);
root.appendChild(U.pageHead('Revision centre', 'Reviews are spaced by how firmly each item has been held: every successful recall lengthens the interval, and every lapse shortens it.'));
root.appendChild(h('section', { class: 'card hero' }, h('p', { class: 'what' }, topics.length + queue.length + qs.length ? 'About ' + U.mins(Math.max(1, mins)) + ' of revision is due today' : 'Nothing is due today'), U.meta4([['Topics', String(topics.length)], ['Flashcards', String(queue.length)], ['Questions', String(qs.length)], ['Estimated retention', (function () { var r = J.learner.retention(); return r.n >= 20 ? Math.round(r.v * 100) + '%' : 'Too few items'; })()]]),
h('div', { class: 'row' }, queue.length ? h('a', { class: 'btn herb big', href: '#cards' }, 'Review the flashcards') : null, qs.length ? h('button', { class: 'btn' + (queue.length ? '' : ' herb big'), onclick: function () { J.startQuiz({ ids: J.shuffle(qs, J.rng(Date.now())).slice(0, 30), title: 'Questions due for review' }); } }, 'Answer the questions') : null, !queue.length && !qs.length && !topics.length ? h('a', { class: 'btn herb big', href: '#today' }, 'Return to today\u2019s plan') : null)));
var ts = h('section', { class: 'stack' }, h('h2', null, 'Topics due'));
if (!topics.length) ts.appendChild(h('p', { class: 'muted' }, J.learnedCount() ? 'No topic is due today.' : 'When a topic has been studied, it returns here after 1, 3, 7, 14, 30 and 60 days.'));
else ts.appendChild(h('ul', { class: 'linklist' }, topics.map(function (id) {
var t = J.topic(id), st = S.topics[id], late = D.diff(st.next, D.today());
return h('li', null, h('div', null, h('b', null, t.t), h('div', { class: 'small muted' }, 'Revision ' + ((st.revs || 0) + 1) + (late > 0 ? ', ' + U.n(late, 'day') + ' overdue' : ', due today'))), h('button', { class: 'btn small primary', onclick: function () { S.learnMode = 'recall'; J.save(); U.go('learn-' + id); } }, 'Recall and check'));
})));
root.appendChild(ts);
var dn = D.num(), week = [], k;
for (k = 0; k < 7; k++) week.push({ l: k ? U.date(D.add(D.today(), k), { short: 1 }) : 'Today', d: U.date(D.add(D.today(), k), { wd: 1 }), a: 0 });
Object.keys(S.cards).forEach(function (id) { var c = S.cards[id]; if (!c[2]) return; var x = Math.max(0, c[1] - dn); if (x < 7) week[x].a++; });
Object.keys(S.q).forEach(function (id) { var r = S.q[id]; if (!r[4]) return; var x = Math.max(0, r[4] - dn); if (x < 7) week[x].a++; });
Object.keys(S.topics).forEach(function (id) { var t = S.topics[id]; if (t.st < 2 || !t.next) return; var x = Math.max(0, D.diff(D.today(), t.next)); if (x < 7) week[x].a++; });
if (week.some(function (x) { return x.a; })) root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Reviews over the next seven days'), h('p', { class: 'muted small' }, 'Topics, cards and questions already scheduled. Work added today will add to these figures.'), U.chart.columns({ label: 'Reviews scheduled for each of the next seven days', points: week, names: ['reviews'] })));
var old = Object.keys(S.topics).filter(function (id) { var t = S.topics[id]; return t.st >= 2 && t.learnedAt && D.diff(t.learnedAt, D.today()) >= 14 && J.topic(id); });
if (old.length) {
root.appendChild(h('section', { class: 'stack' }, h('h2', null, 'Retention retests'), h('p', { class: 'muted' }, 'A retest puts five unseen questions on a topic studied at least two weeks ago, so that its score measures what has been retained and not what was just read.'),
h('ul', { class: 'linklist' }, old.sort(function (a, b) { return ((S.retest[a] || {}).at || '') < ((S.retest[b] || {}).at || '') ? -1 : 1; }).slice(0, 6).map(function (id) {
var r = S.retest[id]; return h('li', null, h('div', null, h('b', null, J.topic(id).t), h('div', { class: 'small muted' }, 'Studied on ' + U.date(S.topics[id].learnedAt) + (r ? '. Last retest: ' + r.c + ' of ' + r.n + ' on ' + U.date(r.at) : '. Not retested yet'))),
h('button', { class: 'btn small', onclick: function () { J.need(['practice']).then(function () { var p = J.QZ.pool({ topic: id }), un = p.filter(function (x) { return !S.q[x]; }); if (p.length < 5) p = un = J.QZ.pool({ units: [J.topic(id).u] }); J.startQuiz({ ids: G.sample(un.length >= 5 ? un : p, 5, 'rt' + Date.now()), title: 'Retest: ' + J.topic(id).t, mode: 'test', topic: id, retest: id }); }); } }, 'Retest'));
}))));
}
var n = Object.keys(S.cards).length;
root.appendChild(h('section', { class: 'stack' }, h('h2', null, 'The card deck'), h('p', null, (n ? 'The deck holds ' + U.num(n) + ' cards. ' : 'Cards enter the deck when a topic is marked as studied. ') + 'Up to ' + cap() + ' new cards are introduced each day, a limit that can be changed in ', h('a', { href: '#tweaks' }, 'Settings'), '.'),
U.fold('Add the fact cards of a unit', h('div', { class: 'stack' }, h('p', { class: 'muted small' }, 'Fact cards cover authors and works, sites, reigns, Acts and dates. They can be added before the unit has been read.'), h('div', { class: 'togglechips' }, J.units.map(function (u) { return h('button', { onclick: function () { var k = J.unlockUnitCards(u.id); U.toast(k ? U.n(k, 'card') + ' added from ' + J.unitLabel(u, 1) : 'This unit\u2019s cards are already in the deck'); U.route(); } }, J.unitLabel(u, 0)); }))))));
};
var RATE = [['Forgotten', 0, 'bad'], ['Difficult', 1, ''], ['Remembered', 2, 'good'], ['Immediate', 3, 'primary']];
J.startCardSession = function (ids, title, back) { J.cardSession = { ids: ids.slice(), title: title, back: back || (location.hash.slice(1) || 'revise') }; if (location.hash === '#cards-session') U.route(); else U.go('cards-session'); };
J.V.cards = function (root, param) {
var S = J.S(), sess = param === 'session' ? J.cardSession : null, T = !sess && param && J.topic(param), un = !sess && param && J.unit(param), q = sess ? sess.ids.slice() : param === 'session' ? [] : dueQueue(param || ''), i = 0, flipped = false, n = [0, 0, 0, 0], total = q.length;
U.crumbs([['Revision centre', 'revise'], [sess ? sess.title : T ? T.t : un ? J.unitLabel(un, 1) : 'Flashcards']]);
var box = h('div', { class: 'stack cardrun' }); root.appendChild(h('h1', { class: 'qtitle' }, sess ? sess.title : T ? 'Cards: ' + T.t : un ? 'Cards: ' + J.unitLabel(un, 1) : 'Flashcards')); root.appendChild(box);
function draw() {
box.innerHTML = '';
while (i < q.length && !J.getCard(q[i])) i++;
if (i >= q.length) {
var done = n[0] + n[1] + n[2] + n[3], c = J.dueCounts();
box.appendChild(h('section', { class: 'card hero' }, h('p', { class: 'what' }, done ? U.n(done, 'card') + ' reviewed' : 'No card is due here'), done ? U.meta4(RATE.map(function (r) { return [r[0], String(n[r[1]])]; })) : h('p', null, 'Cards enter the deck as topics are marked as studied, and return when recall is estimated to have faded.'), h('div', { class: 'row' }, h('a', { class: 'btn herb big', href: '#' + (sess ? sess.back : 'revise') }, sess ? 'Return' : 'Back to the revision centre'), c.cards && done ? h('button', { class: 'btn', onclick: U.route }, 'Review more cards') : null)));
return;
}
var id = q[i], c = J.getCard(id), r = S.cards[id];
box.appendChild(h('div', { class: 'row between small muted' }, h('span', null, 'Card ' + (i + 1) + ' of ' + q.length), h('span', null, !r || !r[2] ? 'New' : r[6] ? 'Forgotten ' + (r[6] === 1 ? 'once' : r[6] + ' times') : 'Under review')));
box.appendChild(U.bar(U.pct(i, q.length), 'thin', 'Progress through the cards'));
var fl = h('button', { class: 'flash' + (flipped ? ' flipped' : ''), 'aria-live': 'polite', onclick: flip }, h('span', { class: 'small muted' }, c.src), h('span', { class: 'front' }, U.mdEl('span', c.front)), flipped ? h('span', { class: 'back' }, U.mdEl('span', c.back)) : h('span', { class: 'small muted' }, 'Say the answer to yourself, then turn the card'));
box.appendChild(fl);
if (flipped) box.appendChild(h('div', { class: 'rate', role: 'group', 'aria-label': 'How well did you remember it?' }, RATE.map(function (x) { return h('button', { class: 'btn ' + x[2], onclick: function () { rate(x[1]); } }, x[0], h('span', { class: 'small' }, J.nextGap(id, x[1]))); })));
else box.appendChild(h('button', { class: 'btn primary big block', onclick: flip }, 'Turn the card'));
box.appendChild(h('div', { class: 'row between small' }, S.prefs.keys ? h('span', { class: 'muted hide-phone' }, 'Space turns the card; keys 1 to 4 rate it.') : h('span'), h('span', { class: 'row' }, U.speaker('Read aloud', function () { return [U.plain(c.front)].concat(flipped ? [U.plain(c.back)] : []); }), c.tid ? h('a', { href: '#learn-' + c.tid }, 'Open the topic') : null)));
if (flipped) { var b = box.querySelector('.rate button:nth-child(3)'); if (b) b.focus({ preventScroll: true }); } else fl.focus({ preventScroll: true });
}
function flip() { flipped = !flipped; draw(); }
function rate(r) {
var id = q[i]; if (S.cards[id] && S.cards[id][2] === 0) { var l = J.dayLog(); l.newCards = (l.newCards || 0) + 1; }
J.rateCard(id, r); U.sound(r ? 'good' : 'bad'); n[r]++; if (!r && q.length < total + 40) q.push(id); i++; flipped = false; draw();
}
function key(e) { if (e.ctrlKey || e.metaKey || e.altKey || !S.prefs.keys || document.querySelector('.scrim') || (e.target.closest && e.target.closest('input, textarea, a'))) return; if ((e.key === ' ' || e.key === 'Enter') && !(flipped && e.target.closest && e.target.closest('.rate'))) { e.preventDefault(); if (i < q.length) flip(); } else if (flipped && /^[1-4]$/.test(e.key)) rate(+e.key - 1); }
document.addEventListener('keydown', key); U.cleanup = function () { document.removeEventListener('keydown', key); }; draw();
};
})(window.JRF);
