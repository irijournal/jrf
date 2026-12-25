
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
var U = J.UI, h = U.h, G = J.G, LN = J.learner, D = J.date, QZ = (J.QZ = {});
var CONFKEY = { g: 1, u: 2, c: 3 };
var EST = { mcq: 45, mt: 75, ch: 75, st: 80, s2: 65, ar: 65, math: 90, di: 90, cp: 75, bk: 45 };
var PRI = ['Not yet attempted', 'Lower', 'Moderate', 'High', 'Very high'];
QZ.priority = function (id) {
var r = J.qRecord(id); if (!r || !r[0]) return 0;
if (!r[3]) return r[7] === 3 ? 4 : 3;
return r[7] === 1 ? 3 : r[7] === 2 || r[6] ? 2 : 1;
};
QZ.meta = function (q) {
var lvl = LN.stageOf(q.id, q.k, q), prov = G.provenance(q.id), u = J.unit(q.u);
return { paper: u.paper, unit: J.unitLabel(q.u, 1), topic: q.topic && J.topic(q.topic) ? J.topic(q.topic).t : '', format: G.KIND_NAME[q.k] || 'Single answer', lvl: lvl, cog: LN.COG[lvl], stage: LN.STAGES[lvl], prov: prov, sec: EST[q.k] || 60, src: q.src || '', review: QZ.review(q.id), priority: PRI[QZ.priority(q.id)] };
};
QZ.review = function (id) {
if (J.S().reports.some(function (r) { return r.ref === id && !r.closed; })) return 'Correction pending: you have reported this question';
var p = G.provenance(id), v = id.slice(0, 2) === 'v|' ? G.get(id) : null; if (v) return J.papers.keyText(v);
return p === 'official' ? 'Imported by you; compare it with the official answer key' : p === 'own' ? 'Drawn from a book on this device; not reviewed' : 'Automated checks passed; awaiting academic review';
};
QZ.head = function (q, n) { var l = q.q.split('\n'), t = /:\s*$/.test(l[0]) && l[1] ? l[1] : l[0]; n = n || 120; return t.length > n ? t.slice(0, n).replace(/\s+\S*$/, '') + '\u2026' : t; };
QZ.est = function (ids) { return ids.reduce(function (s, id) { var b = kindOf(id); return s + (EST[b] || 60); }, 0) / 60; };
var kindIx = null;
function kindOf(id) { if (!kindIx) { kindIx = {}; G.bank().concat(J.papers ? J.papers.bank() : []).forEach(function (b) { kindIx[b[0]] = b[2]; }); } return kindIx[id] || (G.get(id) || {}).k || 'mcq'; }
QZ.kindOf = kindOf;
function setOf(a) { if (!a || !a.length) return null; var o = {}; a.forEach(function (x) { o[x] = 1; }); return o; }
QZ.pool = function (f) {
if (f.src === 'mistakes' && !(f.lvl || []).length && !f.topic && !f.prov) return G.pool(f);
var S = J.S(), dn = D.num(), B = f.prov === 'official' ? J.pyqBank().concat(J.papers ? J.papers.bank() : []) : G.bank(), us = setOf(f.units), ks = setOf(f.kinds), lv = setOf(f.lvl), M = S.marks, lu = null, wk = null, src = f.src || 'all', out = [];
if (src === 'hand') { src = 'all'; f = Object.assign({}, f, { prov: 'editorial' }); }
if (src === 'learned') lu = setOf(J.learnedUnits()) || {};
if (src === 'weak') { wk = { t: {}, u: {} }; LN.weak(8).forEach(function (w) { if (w.topic) wk.t[w.topic] = 1; else wk.u[w.unit] = 1; }); }
for (var i = 0; i < B.length; i++) {
var b = B[i], id = b[0], r;
if (us && !us[b[1]]) continue;
if (ks && !ks[b[2]]) continue;
if (f.prov && G.provenance(id) !== f.prov) continue;
if (lv && !lv[LN.stageOf(id, b[2])]) continue;
if (f.topic && G.topicOf(id) !== f.topic) continue;
if (lu && !lu[b[1]]) continue;
if (wk && !wk.u[b[1]] && !wk.t[G.topicOf(id)]) continue;
if (src !== 'all' && src !== 'learned' && src !== 'weak') {
r = S.q[id];
if (src === 'unseen' && r) continue;
if (src === 'mistakes' && !(r && r[0] > r[1])) continue;
if (src === 'due' && !(r && r[4] && r[4] <= dn)) continue;
if (src === 'guess' && !(r && (r[7] === 1 || r[7] === 2))) continue;
if (src === 'marked' && !(M.fav[id] || M.rev[id] || M.later[id])) continue;
}
out.push(id);
}
return out;
};
QZ.order = function (ids, how) {
if (how === 'rising') return ids.map(function (id, i) { return [LN.stageOf(id, kindOf(id)), i, id]; }).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }).map(function (x) { return x[2]; });
if (how === 'interleaved') return LN.interleave(ids, function (id) { return G.topicOf(id) || G.unitOf(id); });
return ids;
};
J.startQuiz = function (o) {
var ids = (o.ids || []).filter(Boolean);
if (!ids.length) { U.toast(o.none || 'No question matches these choices yet. Widen the units or formats and try again.'); return; }
if (J.papers && J.papers.missing(ids).length) { J.papers.need(ids).then(function () { J.startQuiz(o); }, function (e) { U.toast(e.message, 6000); }); return; }
var test = o.mode === 'test';
J.session = { ids: ids, title: o.title || 'Practice', mode: test ? 'test' : 'practice', i: 0, ans: [], conf: [], sec: [], chg: [], struck: {}, marked: {}, seen: {}, recorded: {}, start: Date.now(), limit: o.limit || (test ? Math.round(ids.length * 72) : 0), used: 0, topic: o.topic, mock: o.mock || '', paper: o.paper || '', ev: o.ev || 0, mk: o.mk || 2, neg: o.neg || 0, diag: o.diag || null, adaptive: o.adaptive || null, retest: o.retest || '', origin: (location.hash || '#practice').replace(/^#quiz$/, '#practice') };
if (test && J.S().exam && J.S().exam.ids && !o.replace) {
U.confirm('Replace the paper in progress?', 'A timed paper is already open with ' + U.mins(J.S().exam.left / 60) + ' left. Starting this one discards it.', 'Start the new paper', function () { J.S().exam = null; J.save(); U.go('quiz'); }, true);
return;
}
U.go('quiz');
};
J.startAdaptive = function (uid) {
var st = LN.stage(uid), id = nextAdaptive({ unit: uid, stage: st, used: {} });
if (!id) { U.toast('There are not enough questions for an adaptive sequence in this unit.'); return; }
J.startQuiz({ ids: [id], title: 'Adaptive sequence: ' + (uid ? J.unitLabel(uid, 1) : 'all units studied'), adaptive: { unit: uid || '', stage: st, run: 0, miss: 0, len: 15, path: [st] } });
};
function nextAdaptive(a, s) {
var used = {}, S = J.S(), us = a.unit ? [a.unit] : J.learnedUnits(), d, l, p; if (s) s.ids.forEach(function (x) { used[x] = 1; });
for (d = 0; d < 5; d++) for (var k = 0; k < 2; k++) {
l = a.stage + (k ? -d : d); if (l < 1 || l > 5 || (k && !d)) continue;
p = QZ.pool({ units: us, lvl: [l] }).filter(function (x) { return !used[x]; });
if (!p.length) continue;
var fresh = p.filter(function (x) { return !S.q[x]; }), hand = fresh.filter(function (x) { return G.provenance(x) === 'editorial'; });
return G.sample(hand.length > 2 ? hand : fresh.length ? fresh : p, 1)[0];
}
return null;
}
QZ.body = function (q) {
var out = [];
if (q.passage) out.push(h('details', { class: 'fold', open: true }, h('summary', null, 'Passage: ' + q.passage.t), h('div', { class: 'in' }, q.passage.text ? h('div', { class: 'passage', tabindex: '0' }, q.passage.text) : null, q.passage.grid ? U.table(q.passage.grid.head, q.passage.grid.rows) : null)));
out.push(h('div', { class: 'qtext', 'data-pid': 'q' }, q.q));
if (q.table) out.push(h('div', { class: 'match' },
h('div', { class: 'mcol' }, h('div', { class: 'h' }, 'List I' + (q.table.h[0] ? ': ' + q.table.h[0] : '')), q.table.l.map(function (x) { return h('div', null, x); })),
h('div', { class: 'mcol' }, h('div', { class: 'h' }, 'List II' + (q.table.h[1] ? ': ' + q.table.h[1] : '')), q.table.r.map(function (x) { return h('div', null, x); }))),
h('p', { class: 'small muted' }, 'Choose the correct answer from the options given below:'));
if (q.grid) out.push(U.table(q.grid.head, q.grid.rows));
return out;
};
J.renderQ = function (q, o) {
o = o || {};
var m = QZ.meta(q), box = h('div', { class: 'qcard' }), struck = o.struck || {};
if (!o.bare) {
var like = J.pyqMatches ? J.pyqMatches(q) : null;
box.appendChild(h('div', { class: 'qmeta' }, h('span', { class: 'pill accent wrapok' }, m.unit), h('span', { class: 'pill' }, m.format), h('span', { class: 'pill line', title: 'Stage ' + m.lvl + ' of 5: ' + m.stage }, m.cog), h('span', { class: 'pill ' + (m.prov === 'generated' ? 'line' : 'copper') }, G.PROV[m.prov]),
like && like.length ? h('span', { class: 'pill warn wrapok', title: 'Shares its wording or its subjects with papers you imported' }, 'Resembles ' + U.list(like.slice(0, 3).map(function (x) { return x.year; }))) : null));
}
U.add(box, QZ.body(q));
var why = o.reveal ? J.why(q) : null, opts = h('div', { class: 'opts', role: 'group', 'aria-label': 'Options' });
q.o.forEach(function (t, k) {
var cls = 'opt' + (o.picked === k ? ' sel' : '') + (struck[k] && !o.reveal ? ' struck' : '');
if (o.reveal && q.a != null) cls = 'opt' + (k === q.a ? ' right' : o.picked === k ? ' wrong' : '');
var b = h('button', { class: cls, disabled: o.reveal ? true : null, 'aria-pressed': o.reveal ? null : String(o.picked === k), onclick: function () { if (o.onPick) o.onPick(k); } }, h('span', { class: 'k' }, String(k + 1)), h('span', null, t),
o.reveal && k === q.a ? h('span', { class: 'tag' }, 'Correct answer') : o.reveal && o.picked === k ? h('span', { class: 'tag' }, 'Your answer') : null);
opts.appendChild(o.onStrike && !o.reveal ? h('div', { class: 'optline' }, b, h('button', { class: 'iconbtn', title: (struck[k] ? 'Restore' : 'Rule out') + ' option ' + (k + 1), 'aria-label': (struck[k] ? 'Restore' : 'Rule out') + ' option ' + (k + 1), 'aria-pressed': String(!!struck[k]), onclick: function () { o.onStrike(k); } }, U.icon(struck[k] ? 'reset' : 'strike', 18))) : b);
});
box.appendChild(opts);
if (o.reveal) box.appendChild(QZ.explain(q, o, why));
return box;
};
QZ.explain = function (q, o, why) {
why = why || J.why(q); o = o || {};
var ok = o.picked === q.a, S = J.S(), m = QZ.meta(q), verdict, note = '';
if (q.a == null) { verdict = 'No answer key is saved for this question'; note = q.paper ? 'The question cannot be scored until its key has been found.' : 'Compare your choice with the official key. You can record the key under Import and analyse papers, after which the question can be scored.'; }
else if (o.picked == null) verdict = 'Not answered. The answer is (' + (q.a + 1) + ')';
else verdict = ok ? 'Correct' : 'The answer is (' + (q.a + 1) + '), not (' + (o.picked + 1) + ')';
if (o.picked != null && q.a != null && o.conf) {
if (!ok && o.conf === 3) note = 'You were certain of this answer, which points to a misconception rather than a gap. It returns tomorrow with the highest priority.';
else if (!ok) note = 'It returns tomorrow and then at widening intervals.';
else if (o.conf === 1) note = 'The choice was right, but you described it as a guess, so it stays in the revision queue.';
else if (o.conf === 2) note = 'Right, though you were unsure. It will be asked once more in a few days.';
}
var box = h('div', { class: 'explain ' + (q.a == null ? '' : ok ? 'ok' : 'no') });
box.appendChild(h('p', { class: 'verdict', role: 'status' }, verdict));
if (note) box.appendChild(h('p', { class: 'small muted' }, note));
if (q.paper) box.appendChild(h('p', { class: 'small' }, q.src + '. ' + J.papers.keyText(q) + (q.note ? ' ' + q.note : '')));
if (why.ex) { var ex = U.mdEl('p', why.ex, { 'data-pid': 'e' }); box.appendChild(h('div', { class: 'prose' }, U.withCites(ex, why.src))); }
else if (q.a != null) box.appendChild(h('p', { class: 'muted' }, 'A written explanation for this question has not been added yet. The topic note linked below covers the subject.'));
if (why.st) box.appendChild(h('div', { class: 'stack' }, h('b', null, 'Each statement'), h('dl', { class: 'whynot' }, why.st.map(function (t, i) { return h('div', null, h('dt', null, q.k === 's2' ? J.ROMAN[i] : J.LETTERS[i]), U.mdEl('dd', t)); }))));
if (why.w && why.w.some(Boolean)) box.appendChild(h('div', { class: 'stack' }, h('b', null, 'Why the other options fail'), h('dl', { class: 'whynot' }, why.w.map(function (t, i) { return t && i !== q.a ? h('div', null, h('dt', null, '(' + (i + 1) + ')'), U.mdEl('dd', t)) : null; }))));
if (why.trap) box.appendChild(h('div', { class: 'stack' }, h('b', null, 'Common misconception'), U.mdEl('p', why.trap)));
if (why.src && why.src.length) box.appendChild(h('p', { class: 'small' }, h('b', null, 'Read further: '), why.src.map(function (r, i) { return [i ? '; ' : '', h('button', { class: 'linkish', onclick: function () { U.citePop(r); } }, srcName(r))]; })));
var links = h('div', { class: 'row' });
if (q.topic && J.topic(q.topic)) links.appendChild(h('a', { class: 'btn small', href: '#learn-' + q.topic }, 'Open the topic: ' + J.topic(q.topic).t));
if (o.onMore) links.appendChild(h('button', { class: 'btn small', onclick: o.onMore }, 'Add three related questions'));
if (links.children.length) box.appendChild(links);
box.appendChild(U.fold('Question record', U.table(['Field', 'Entry'], [['Identifier', q.id], ['Paper and unit', 'Paper ' + m.paper + ', ' + m.unit], m.topic ? ['Topic', m.topic] : null, ['Format', m.format], ['Thinking required', m.cog + ' (stage ' + m.lvl + ' of 5, ' + m.stage.toLowerCase() + ')'], ['Expected time', m.sec + ' seconds'], ['Origin', G.PROV[m.prov]], ['Drawn from', m.src || 'Not recorded'], ['Review state', m.review], ['Priority for revision', m.priority], ['Content edition', J.BRAND.edition]].filter(Boolean)), false));
return box;
};
function srcName(r) { var x = U.sourceOf(r); return x ? (x.author ? x.author.split(',')[0] + ', ' : '') + x.title : 'Open the source'; }
QZ.tools = function (q, redraw) {
var S = J.S(), M = S.marks, id = q.id, box = h('div', { class: 'qtools', role: 'toolbar', 'aria-label': 'Question tools' });
function tgl(map, on, off, ic, msg, after) {
var is = !!M[map][id];
return h('button', { class: 'btn small ' + (is ? 'on' : 'ghost'), 'aria-pressed': String(is), onclick: function () { if (is) delete M[map][id]; else M[map][id] = D.num(); if (after) after(!is); J.save(); U.toast(is ? 'Removed' : msg); redraw(); } }, U.icon(ic, 17), is ? off : on);
}
U.add(box, [
tgl('fav', 'Bookmark', 'Bookmarked', 'bookmark', 'Bookmarked. The question is kept in your revision vault'),
tgl('rev', 'Revise', 'In revision', 'repeat', 'Added to tomorrow\u2019s revision', function (on) { if (on) { var r = J.qRecord(id); if (r) r[4] = D.num() + 1; } }),
h('button', { class: 'btn small ' + (M.note[id] ? 'on' : 'ghost'), onclick: function () { noteBox(q, redraw); } }, U.icon('note', 17), M.note[id] ? 'Edit note' : 'Note'),
h('button', { class: 'btn small ghost', onclick: function () { more(q, redraw); } }, U.icon('list', 17), 'More')
]);
return box;
};
function noteBox(q, redraw) {
var M = J.S().marks, ta = h('textarea', { class: 'input', style: { minHeight: '130px' }, 'aria-label': 'Your note' }); ta.value = M.note[q.id] || '';
var m = U.modal([h('h2', null, 'Note on this question'), ta, h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: function () { var v = ta.value.trim(); if (v) M.note[q.id] = v; else delete M.note[q.id]; J.save(); m.close(); U.toast(v ? 'Note saved' : 'Note removed'); redraw(); } }, 'Save note'), h('button', { class: 'btn', onclick: function () { m.close(); } }, 'Cancel'))]);
}
function more(q, redraw) {
var S = J.S(), M = S.marks, id = q.id, m;
function item(label, text, run) { return h('li', null, h('div', null, h('b', null, label), h('div', { class: 'small muted' }, text)), h('button', { class: 'btn small', onclick: run }, 'Choose')); }
function flip(map, on, off) { var is = !!M[map][id]; if (is) delete M[map][id]; else M[map][id] = D.num(); J.save(); m.close(); U.toast(is ? off : on); redraw(); }
m = U.modal([h('div', { class: 'row between' }, h('h2', null, 'More for this question'), U.closeBtn(function () { m.close(); })),
h('ul', { class: 'linklist' },
item(M.later[id] ? 'Remove from attempt later' : 'Attempt again later', 'Kept in Saved questions until you return to it.', function () { flip('later', 'Saved to attempt later', 'Removed'); }),
item('Add to a collection', 'Group questions under a name of your own.', function () { m.close(); collect(q, redraw); }),
item('Make a flashcard', 'The question and its answer enter your card deck, and you can edit both.', function () { m.close(); toCard(q); }),
item(M.amb[id] ? 'Remove the ambiguity flag' : 'Flag as ambiguous', 'Records that more than one option seemed defensible.', function () { flip('amb', 'Flagged as ambiguous', 'Flag removed'); }),
item('Report an academic error', 'A wrong date, attribution, key or explanation.', function () { m.close(); U.report('question', id, q.q.split('\n')[0].slice(0, 120), redraw); }))], { label: 'More for this question' });
}
function collect(q, redraw) {
var C = J.S().marks.col, names = Object.keys(C), inp = h('input', { class: 'input', maxlength: '60', placeholder: 'For example, land revenue', 'aria-label': 'Name of a new collection' });
function put(n) { n = n.trim(); if (!n) return; C[n] = C[n] || []; if (C[n].indexOf(q.id) < 0) C[n].push(q.id); J.save(); m.close(); U.toast('Added to ' + n); redraw(); }
var m = U.modal([h('h2', null, 'Add to a collection'), names.length ? h('div', { class: 'togglechips' }, names.map(function (n) { return h('button', { onclick: function () { put(n); } }, n + ' (' + C[n].length + ')'); })) : null, h('label', { class: 'field' }, 'New collection', inp), h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: function () { put(inp.value); } }, 'Create and add'), h('button', { class: 'btn', onclick: function () { m.close(); } }, 'Cancel'))]);
}
function toCard(q) {
var S = J.S(), own = S.own || (S.own = {}), cur = own[q.id] || { f: q.k === 'mcq' ? q.q : q.q.replace(/\nChoose the correct answer.*$/, ''), b: q.a == null ? '' : q.o[q.a] };
var f = h('textarea', { class: 'input', style: { minHeight: '110px' } }), b = h('textarea', { class: 'input', style: { minHeight: '80px' } }); f.value = cur.f; b.value = cur.b;
var m = U.modal([h('h2', null, 'Flashcard'), h('label', { class: 'field' }, 'Front', f), h('label', { class: 'field' }, 'Back', b), h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: function () { if (!f.value.trim() || !b.value.trim()) { U.toast('Both sides need some text'); return; } own[q.id] = { f: f.value.trim(), b: b.value.trim(), u: q.u }; if (!S.cards['q|' + q.id]) S.cards['q|' + q.id] = [0, D.num(), 0, 0]; J.save(); m.close(); U.toast('Added to your flashcards'); } }, 'Save card'), h('button', { class: 'btn', onclick: function () { m.close(); } }, 'Cancel'))]);
}
J.V.quiz = function (root) {
var s = J.session, S = J.S();
if (!s && S.sess && S.sess.ids) s = J.session = Object.assign({ ans: [], conf: [], sec: [], chg: [], struck: {}, marked: {}, seen: {}, recorded: {} }, S.sess);
if (!s && S.exam && S.exam.ids) { J.resumeExam(); s = J.session; }
if (!s) { U.go('practice'); return; }
if (s.done) { QZ.results(root, s); return; }
if (s.mode === 'test') { J.examView(root, s); return; }
U.crumbs([[s.title]]);
var head = h('div', { class: 'stack' }), body = h('div', { class: 'quizbody' }), foot = h('div', { class: 'quizfoot row between' });
U.add(root, [head, body, foot]);
var t0 = Date.now(), shown = null, unsel = null, askConf = S.prefs.confidence !== false;
function bank() { if (s.recorded[s.i] || document.hidden || !t0) return; s.sec[s.i] = (s.sec[s.i] || 0) + (Date.now() - t0) / 1000; t0 = Date.now(); }
function vis() { if (document.hidden) { if (!s.recorded[s.i] && t0) s.sec[s.i] = (s.sec[s.i] || 0) + (Date.now() - t0) / 1000; t0 = 0; } else t0 = Date.now(); }
document.addEventListener('visibilitychange', vis);
document.addEventListener('keydown', onKey);
U.cleanup = function () { document.removeEventListener('keydown', onKey); document.removeEventListener('visibilitychange', vis); if (unsel) unsel(); keep(); };
function keep() { if (s.done) S.sess = null; else S.sess = { ids: s.ids, title: s.title, mode: 'practice', i: s.i, ans: s.ans, conf: s.conf, sec: s.sec, chg: s.chg, recorded: s.recorded, start: s.start, topic: s.topic, adaptive: s.adaptive, origin: s.origin }; J.save(); }
function onKey(e) {
if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('.scrim') || (e.target.closest && e.target.closest('input, textarea, select'))) return;
var q = G.get(s.ids[s.i]), done = s.recorded[s.i], k = e.key.toLowerCase();
if (/^[1-4]$/.test(k) && !done && q && +k <= q.o.length) { e.preventDefault(); pick(+k - 1); }
else if (CONFKEY[k] && !done && s.ans[s.i] != null) { e.preventDefault(); check(CONFKEY[k]); }
else if ((k === 'enter' || k === 'arrowright') && !(e.target.closest && e.target.closest('button, a, summary') && k === 'enter')) { if (done) { e.preventDefault(); next(); } else if (s.ans[s.i] != null) { e.preventDefault(); check(0); } }
}
function pick(k) {
if (s.recorded[s.i]) return;
if (s.ans[s.i] != null && s.ans[s.i] !== k) s.chg[s.i] = (s.chg[s.i] || 0) + 1;
s.ans[s.i] = k;
if (!askConf) { check(0); return; }
draw('conf');
}
function check(conf) {
var q = G.get(s.ids[s.i]), ok = s.ans[s.i] === q.a; bank();
s.conf[s.i] = conf; s.recorded[s.i] = 1;
if (q.a != null) {
J.recordAnswer(q.id, ok, q.u, q.k, { pick: s.ans[s.i], sec: s.sec[s.i], conf: conf, chg: s.chg[s.i] || 0, mode: s.adaptive ? 'a' : 'p', topic: q.topic || G.topicOf(q.id), lvl: LN.stageOf(q.id, q.k, q) });
U.sound(ok ? 'good' : 'bad');
}
if (s.adaptive) climb(ok);
keep(); draw('next');
}
function climb(ok) {
var a = s.adaptive;
if (ok) { a.run++; a.miss = 0; if (a.run >= 2 && a.stage < 5) { a.stage++; a.run = 0; } } else { a.miss++; a.run = 0; if (a.stage > 1) a.stage--; }
if (s.ids.length < a.len && s.i === s.ids.length - 1) { var id = nextAdaptive(a, s); if (id) { s.ids.push(id); a.path.push(a.stage); } }
}
function next() { if (s.i < s.ids.length - 1) { s.i++; t0 = Date.now(); keep(); draw('q'); window.scrollTo(0, 0); } else finish(); }
function skip() { bank(); if (s.adaptive && s.i === s.ids.length - 1 && s.ids.length < s.adaptive.len) { var id = nextAdaptive(s.adaptive, s); if (id) { s.ids.push(id); s.adaptive.path.push(s.adaptive.stage); } } next(); }
function finish() { s.done = true; s.end = Date.now(); S.sess = null; J.save(true); root.innerHTML = ''; if (U.cleanup) { document.removeEventListener('keydown', onKey); document.removeEventListener('visibilitychange', vis); if (unsel) unsel(); U.cleanup = null; } U.route(); }
function moreLike() { var used = {}; s.ids.forEach(function (x) { used[x] = 1; }); var add = G.related(s.ids[s.i], 3, used); if (!add.length) { U.toast('No related question is left in the repository'); return; } s.ids = s.ids.slice(0, s.i + 1).concat(add, s.ids.slice(s.i + 1)); keep(); U.toast(U.n(add.length, 'related question') + ' added after this one'); draw(); }
function draw(focus) {
if (unsel) { unsel(); unsel = null; }
head.innerHTML = ''; body.innerHTML = ''; foot.innerHTML = '';
var q = G.get(s.ids[s.i]), done = s.recorded[s.i], total = s.adaptive ? s.adaptive.len : s.ids.length, n = Object.keys(s.recorded).length;
if (!q) { s.recorded[s.i] = 1; next(); return; }
U.add(head, [h('div', { class: 'row between' }, h('h1', { class: 'qtitle' }, s.title), h('span', { class: 'muted num' }, 'Question ' + (s.i + 1) + ' of ' + total)), U.bar(U.pct(n, total), 'thin', n + ' of ' + total + ' answered')]);
if (s.adaptive) head.appendChild(h('p', { class: 'small muted' }, 'Stage ' + s.adaptive.path[s.i] + ' of 5: ' + LN.STAGES[s.adaptive.path[s.i]].toLowerCase() + '. Two correct answers in succession raise the stage, and an error lowers it.'));
var card = J.renderQ(q, { picked: s.ans[s.i], conf: s.conf[s.i], reveal: !!done, struck: s.struck[s.i], onPick: pick, onMore: s.adaptive ? null : moreLike, onStrike: function (k) { var x = s.struck[s.i] = s.struck[s.i] || {}; if (x[k]) delete x[k]; else x[k] = 1; draw(); } });
body.appendChild(card);
if (!done && s.ans[s.i] != null) body.appendChild(h('div', { class: 'conf', role: 'group', 'aria-label': 'How sure are you?' }, h('b', null, 'How sure are you?'), h('div', { class: 'row' }, [[3, 'Certain', 'C'], [2, 'Unsure', 'U'], [1, 'Guessing', 'G']].map(function (c, i) { return h('button', { class: 'btn', 'data-conf': String(c[0]), onclick: function () { check(c[0]); } }, c[1], h('span', { class: 'kbd' }, c[2])); }), h('button', { class: 'btn ghost', onclick: function () { check(0); } }, 'Check without saying')), h('p', { class: 'small muted' }, 'The answer is shown next. What you state here decides how soon the question returns.')));
if (done) { body.appendChild(QZ.tools(q, draw)); highlights(card, q); }
if (!done) t0 = Date.now();
U.add(foot, [h('button', { class: 'btn ghost', onclick: function () { if (!n) { S.sess = null; J.session = null; J.save(); U.go((s.origin || '#practice').slice(1)); return; } U.confirm('End this set?', U.n(n, 'answer') + ' recorded so far. The remaining questions are left out of the result.', 'End and see the result', function () { s.ids = s.ids.slice(0, s.i + (done ? 1 : 0)); finish(); }); } }, 'End the set'),
done ? h('button', { class: 'btn primary big', 'data-next': '1', onclick: next }, s.i < s.ids.length - 1 ? 'Next question' : 'See the result') : h('button', { class: 'btn', onclick: skip }, 'Skip this question')]);
if (!done && !S.seenKeys) body.appendChild(h('p', { class: 'tiny muted phone-off' }, 'Keyboard: ', h('span', { class: 'kbd' }, '1'), ' to ', h('span', { class: 'kbd' }, '4'), ' choose an option, ', h('span', { class: 'kbd' }, 'C'), ' ', h('span', { class: 'kbd' }, 'U'), ' ', h('span', { class: 'kbd' }, 'G'), ' state how sure you are, ', h('span', { class: 'kbd' }, 'Enter'), ' continues.'));
if (focus === 'conf') { var c = body.querySelector('.opt.sel'); if (c) c.focus({ preventScroll: true }); var cf = body.querySelector('.conf'); if (cf && cf.getBoundingClientRect().bottom > innerHeight - 70) cf.scrollIntoView({ block: 'end' }); }
if (focus === 'next') { var v = body.querySelector('.explain'); if (v && v.getBoundingClientRect().top > innerHeight - 160) v.scrollIntoView({ block: 'center' }); var nx = foot.querySelector('[data-next]'); if (nx) nx.focus({ preventScroll: true }); }
}
function highlights(card, q) {
var key = 'q|' + q.id, H = S.hl[key] || {}; [].forEach.call(card.querySelectorAll('[data-pid]'), function (p) { U.paintMarks(p, H[p.getAttribute('data-pid')]); });
unsel = U.onSelect(card, function (ps, kind) { if (kind === 'note') { noteBox(q, draw); return; } H = S.hl[key] = S.hl[key] || {}; ps.forEach(function (p) { (H[p.pid] = H[p.pid] || []).push({ s: p.s, e: p.e, q: p.q, c: kind }); }); J.save(); draw(); });
card.addEventListener('click', function (e) { var k = e.target.closest('mark[data-i]'); if (!k) return; var pid = k.closest('[data-pid]').getAttribute('data-pid'); U.confirm('Remove this highlight?', '\u201C' + k.textContent.slice(0, 120) + '\u201D', 'Remove', function () { S.hl[key][pid].splice(+k.getAttribute('data-i'), 1); if (!S.hl[key][pid].length) delete S.hl[key][pid]; if (!Object.keys(S.hl[key]).length) delete S.hl[key]; J.save(); draw(); }); });
}
draw();
};
QZ.summary = function (s) {
var r = { units: {}, paper: { 1: [0, 0], 2: [0, 0] }, kinds: {}, stages: {}, correct: 0, total: 0, tried: 0, sec: 0, conf: [0, 1, 2, 3].map(function () { return [0, 0]; }), wrong: [], blank: [], times: [], chg: [0, 0], causes: {}, keyless: 0, over: 0 }, cnt = 0;
s.ids.forEach(function (id, i) {
var q = G.get(id); if (!q) return; if (q.a == null) { r.keyless++; return; }
if (s.ev && s.ans[i] != null && ++cnt > s.ev) { r.over++; return; }
var a = s.ans[i], ok = a === q.a, lv = LN.stageOf(id, q.k, q); r.total++;
if (ok) r.correct++; if (a != null) r.tried++; else r.blank.push(i);
if (a != null && !ok) { r.wrong.push(i); var e = J.S().err[id]; if (e && e.t) r.causes[e.t] = (r.causes[e.t] || 0) + 1; }
[[r.units, q.u], [r.kinds, q.k], [r.stages, lv]].forEach(function (x) { var c = x[0][x[1]] || (x[0][x[1]] = [0, 0, 0]); c[0]++; if (ok) c[1]++; c[2] += s.sec[i] || 0; });
var pp = r.paper[J.unit(q.u).paper]; pp[0]++; if (ok) pp[1]++;
if (s.sec[i]) { r.sec += s.sec[i]; r.times.push([s.sec[i], i, ok]); }
if (a != null) { var c = r.conf[s.conf[i] || 0]; c[0]++; if (ok) c[1]++; if (s.chg[i]) { r.chg[0]++; if (ok) r.chg[1]++; } }
});
if (s.ev) r.total = Math.min(r.total, s.ev);
r.left = Math.max(0, s.ev ? r.total - r.tried : r.blank.length); r.max = r.total * (s.mk || 2); r.marks = r.correct * (s.mk || 2) - (r.tried - r.correct) * (s.neg || 0);
r.acc = U.pct(r.correct, r.total); r.accTried = U.pct(r.correct, r.tried); return r;
};
QZ.results = function (root, s) {
var r = QZ.summary(s), S = J.S(), timed = s.mode === 'test'; U.crumbs([[s.title]]);
if (s.diag) { J.diagResult(root, s, r); return; }
if (timed && s.mock) { J.mockAnalysis(root, s, r); return; }
if (s.retest && !s.kept) { var rt = S.retest[s.retest] || (S.retest[s.retest] = { h: [] }); s.kept = 1; s.before = rt.n ? [rt.c, rt.n, rt.at] : null; rt.at = D.today(); rt.c = r.correct; rt.n = r.total; (rt.h = rt.h || []).push([D.num(), r.correct, r.total]); J.save(); }
var mins = r.sec / 60;
root.appendChild(U.pageHead('Set completed', s.title));
var lead = r.total ? r.correct + ' of ' + r.total + ' answered correctly, which is ' + r.acc + ' per cent.' : 'No answered question could be scored.';
var certain = r.conf[3], say = '';
if (certain[0] >= 4) { var cp = U.pct(certain[1], certain[0]); say = cp >= 85 ? ' Where you were certain you were right ' + cp + ' per cent of the time, so your judgement of what you know is sound.' : ' Where you were certain you were right only ' + cp + ' per cent of the time. Those errors are the ones to study first, because they will not feel like gaps.'; }
root.appendChild(h('section', { class: 'card hero' }, h('p', { class: 'what' }, lead), say ? h('p', null, say.trim()) : null, U.meta4([['Time', mins >= 1 ? U.mins(mins) : Math.round(r.sec) + ' seconds'], ['Per question', r.times.length ? Math.round(r.sec / r.times.length) + ' seconds' : 'Not recorded'], ['Skipped', String(r.blank.length)], ['To return', String(r.wrong.length)]])));
if (s.retest) root.appendChild(U.notice(r.acc >= 60 ? 'good' : 'warn', (r.acc >= 60 ? 'Most of this topic has been retained since it was studied.' : 'Much of this topic has faded since it was studied, so it is worth reading again before further practice.') + (s.before ? ' The previous retest, on ' + U.date(s.before[2]) + ', gave ' + s.before[0] + ' of ' + s.before[1] + '.' : '') + ' Five questions give an indication and not a measurement.'));
if (r.keyless) root.appendChild(U.notice('warn', U.n(r.keyless, 'question') + ' had no answer key and ' + (r.keyless === 1 ? 'was' : 'were') + ' left out of the score.'));
QZ.nextSteps(root, s, r);
QZ.breakdown(root, s, r);
QZ.reviewList(root, s, r, 'wrong');
root.appendChild(h('div', { class: 'row' },
r.wrong.length ? h('button', { class: 'btn primary', onclick: function () { J.startQuiz({ ids: r.wrong.map(function (i) { return s.ids[i]; }), title: 'Questions missed' }); } }, 'Try the missed questions again') : null,
s.adaptive ? h('button', { class: 'btn', onclick: function () { J.startAdaptive(s.adaptive.unit); } }, 'Continue the adaptive sequence') : null,
s.topic ? h('a', { class: 'btn', href: '#learn-' + s.topic }, 'Return to the topic') : null, h('a', { class: 'btn', href: '#practice' }, 'Another set'), h('a', { class: 'btn ghost', href: '#today' }, 'Dashboard')));
};
QZ.nextSteps = function (root, s, r) {
var ks = Object.keys(r.causes).sort(function (a, b) { return r.causes[b] - r.causes[a]; }); if (!ks.length) return;
root.appendChild(h('section', { class: 'stack' }, h('h2', null, 'What the errors suggest'), h('p', { class: 'muted small' }, 'The cause is inferred from the format, the time taken and what you said about your confidence. You can correct it in the error notebook.'),
h('ul', { class: 'linklist' }, ks.slice(0, 4).map(function (k) { var e = LN.ERR[k], id = s.ids[r.wrong.filter(function (i) { return (J.S().err[s.ids[i]] || {}).t === k; })[0]]; return h('li', null, h('div', null, h('b', null, e.t + ' (' + r.causes[k] + ')'), h('div', { class: 'small muted' }, e.d)), h('button', { class: 'btn small', onclick: function () { J.remedy(k, id); } }, e.fix)); })), h('p', null, h('a', { href: '#errors' }, 'Open the error notebook'))));
};
QZ.breakdown = function (root, s, r) {
var us = Object.keys(r.units); if (us.length < 2 && Object.keys(r.kinds).length < 2) return;
function rows(o, name, ord) { return Object.keys(o).sort(ord || function (a, b) { return U.pct(o[a][1], o[a][0]) - U.pct(o[b][1], o[b][0]); }).map(function (k) { var c = o[k]; return [name(k), c[1] + ' of ' + c[0], U.pct(c[1], c[0]) + '%', c[2] ? Math.round(c[2] / c[0]) + ' s' : 'Not recorded']; }); }
var H = function (t) { return [t, 'Correct', 'Accuracy', 'Average time']; };
root.appendChild(h('section', { class: 'stack' }, h('h2', null, 'Where marks were won and lost'), us.length > 1 ? U.table(H('Unit'), rows(r.units, function (k) { return J.unitLabel(k, 1); })) : null, Object.keys(r.kinds).length > 1 ? U.table(H('Format'), rows(r.kinds, function (k) { return G.KIND_NAME[k] || k; })) : null, Object.keys(r.stages).length > 1 ? U.table(H('Thinking required'), rows(r.stages, function (k) { return LN.COG[k]; }, function (a, b) { return a - b; })) : null));
};
QZ.reviewList = function (root, s, r, start) {
var kinds = [['wrong', 'Incorrect (' + r.wrong.length + ')'], ['blank', 'Unanswered (' + r.blank.length + ')'], ['marked', 'Marked (' + Object.keys(s.marked).filter(function (k) { return s.marked[k]; }).length + ')'], ['all', 'All (' + s.ids.length + ')']], cur = start || 'wrong', box = h('div', { class: 'stack' }), seg = h('div');
function list() { return s.ids.map(function (_, i) { return i; }).filter(function (i) { return cur === 'all' || (cur === 'wrong' ? r.wrong.indexOf(i) >= 0 : cur === 'blank' ? r.blank.indexOf(i) >= 0 : s.marked[i]); }); }
function draw() {
seg.innerHTML = ''; seg.appendChild(U.seg(kinds, cur, function (v) { cur = v; draw(); }, 'Questions to show')); box.innerHTML = ''; var l = list(), at = 0;
if (!l.length) { box.appendChild(h('p', { class: 'muted' }, cur === 'wrong' ? 'Every answered question was correct.' : 'No question falls under this heading.')); return; }
function more() { l.slice(at, at + 25).forEach(function (i) { box.insertBefore(one(i), btn); }); at += 25; if (at >= l.length) btn.remove(); }
var btn = h('button', { class: 'btn', onclick: more }, 'Show more questions'); box.appendChild(btn); more();
}
function one(i) {
var q = G.get(s.ids[i]), ok = s.ans[i] === q.a, d = h('details', { class: 'fold' }, h('summary', null, h('span', null, (i + 1) + '. ' + QZ.head(q)), h('span', { class: 'pill ' + (s.ans[i] == null ? '' : ok ? 'good' : 'bad') }, s.ans[i] == null ? 'Unanswered' : ok ? 'Correct' : 'Incorrect')), h('div', { class: 'in' }));
d.addEventListener('toggle', function () { var b = d.querySelector('.in'); if (d.open && !b.children.length) (function fill() { b.innerHTML = ''; U.add(b, [J.renderQ(q, { picked: s.ans[i], conf: s.conf[i], reveal: true }), QZ.tools(q, fill)]); })(); });
return d;
}
draw(); root.appendChild(h('section', { class: 'stack' }, h('h2', null, 'Review'), seg, box));
};
var SRC = [['all', 'Any question'], ['unseen', 'Not yet attempted'], ['due', 'Due for review'], ['mistakes', 'Previously incorrect'], ['guess', 'Guessed or unsure'], ['weak', 'My weakest areas'], ['learned', 'Units I have studied'], ['marked', 'Bookmarked or marked']];
var LEN = [['n5', '5 questions'], ['n10', '10 questions'], ['n20', '20 questions'], ['n30', '30 questions'], ['n50', '50 questions'], ['n100', '100 questions'], ['m10', 'What fits in 10 minutes'], ['m20', 'What fits in 20 minutes'], ['m40', 'What fits in 40 minutes']];
QZ.take = function (pool, len, seed) {
var n = +String(len).slice(1); if (String(len).charAt(0) !== 'm') return G.sample(pool, n, seed);
var all = G.sample(pool, Math.ceil(n * 60 / 45), seed), t = 0, out = []; for (var i = 0; i < all.length; i++) { var e = EST[kindOf(all[i])] || 60; if (t + e > n * 60 + 20) break; t += e; out.push(all[i]); } return out;
};
function filters() {
var S = J.S(), f = S.pf || (S.pf = {}), d = { units: [], kinds: [], lvl: [], topic: '', prov: '', src: 'all', len: 'n20', order: 'mixed', mode: 'practice' };
if (f.n && !f.len) f.len = 'n' + f.n; for (var k in d) if (f[k] == null) f[k] = d[k];
if (f.src === 'hand') { f.src = 'all'; f.prov = 'editorial'; } if (!SRC.some(function (x) { return x[0] === f.src; })) f.src = 'all'; if (!LEN.some(function (x) { return x[0] === f.len; })) f.len = 'n20'; return f;
}
J.V.practice = function (root) {
var S = J.S(), cnt = QZ.census(), lu = J.learnedUnits(), us = lu.length ? lu : ['H1'], due = J.mistakesDue(), weak = LN.weak(3), hub = U.hub(root, 'practice');
var list = [];
function sug(t, why, n, run, first) { list.push(h('li', null, h('div', null, h('b', null, t), h('div', { class: 'small muted' }, why)), h('button', { class: 'btn small' + (first && !list.length ? ' primary' : ''), onclick: run }, n))); }
function go(pool, len, title, o) { return function () { J.startQuiz(Object.assign({ ids: QZ.order(QZ.take(typeof pool === 'function' ? pool() : pool, len), (o || {}).order), title: title }, o)); }; }
if (S.sess && S.sess.ids) sug('Continue: ' + S.sess.title, 'Question ' + (S.sess.i + 1) + ' of ' + (S.sess.adaptive ? S.sess.adaptive.len : S.sess.ids.length) + ' was open when you left.', 'Continue', function () { J.session = null; U.go('quiz'); }, 1);
if (due.length) sug('Questions due for review', U.n(due.length, 'question') + ' missed or answered without certainty ' + (due.length === 1 ? 'is' : 'are') + ' close to being forgotten.', 'Review ' + Math.min(30, due.length), go(function () { return due; }, 'n30', 'Questions due for review'), 1);
weak.forEach(function (w) { sug('Weak area: ' + w.t, 'Weighted accuracy of ' + w.p + ' per cent over ' + w.n + ' attempts.', '15 questions', go(function () { return QZ.pool(w.topic ? { topic: w.topic } : { units: [w.unit] }); }, 'n15', 'Weak area: ' + w.t, { order: 'rising' }), 1); });
sug('Mixed practice', lu.length ? 'Drawn from the ' + U.n(lu.length, 'unit') + ' you have studied, with neighbouring questions taken from different topics.' : 'Drawn from Unit I until you have studied a topic.', '20 questions', go(function () { return QZ.pool({ units: us }); }, 'n20', 'Mixed practice', { order: 'interleaved' }), 1);
sug('Adaptive sequence', 'Fifteen questions that begin at the stage you have reached (' + LN.STAGES[LN.stage('')].toLowerCase() + ') and move with your answers.', 'Begin', function () { J.startAdaptive(''); });
sug('Chronology', 'Ordering events, reigns and works.', '10 questions', go(function () { return QZ.pool({ units: us, kinds: ['ch'] }); }, 'n10', 'Chronology'));
sug('Statements and reasons', 'Multiple statements, Statement I and II, and Assertion and Reason.', '10 questions', go(function () { return QZ.pool({ units: us, kinds: ['st', 's2', 'ar'] }); }, 'n10', 'Statements and reasons'));
sug('Paper 1: calculation, logic and data', 'Mathematical reasoning, logical reasoning and data interpretation.', '15 questions', go(function () { return QZ.pool({ units: ['P5', 'P6', 'P7'] }); }, 'n15', 'Calculation, logic and data'));
var micro = h('div', { class: 'row' }, h('b', null, 'Short timed tests'), [[5, 6], [10, 12], [20, 24]].map(function (x) { return h('button', { class: 'btn small', onclick: go(function () { return QZ.pool({ units: us }); }, 'n' + x[0], 'Short test, ' + x[0] + ' questions', { mode: 'test' }) }, x[0] + ' questions, ' + x[1] + ' min'); }));
root.appendChild(h('div', { class: 'today-two' }, h('section', { class: 'stack' }, h('h2', null, 'Suggested sets'), h('ul', { class: 'linklist' }, list), micro), h('section', { class: 'stack' }, h('h2', null, 'In this section'), hub.dir)));
root.appendChild(builder());
root.appendChild(QZ.contents(cnt));
};
function builder() {
var f = filters(), S = J.S(), out = h('p', { class: 'num', role: 'status' }), startB, box = h('section', { class: 'card', id: 'build' }), pool = [];
function refresh() { pool = QZ.pool(f); var ids = Math.min(pool.length, f.len.charAt(0) === 'n' ? +f.len.slice(1) : 999); out.textContent = pool.length ? U.n(pool.length, 'question') + ' match these choices.' : 'No question matches these choices. Remove a filter to widen the set.'; startB.disabled = !ids; }
function chips(label, list, key) { return h('fieldset', { class: 'plain' }, h('legend', null, label), h('div', { class: 'togglechips' }, list.map(function (it) { return h('button', { type: 'button', 'aria-pressed': String(f[key].indexOf(it[0]) >= 0), title: it[2] || null, onclick: function (e) { var i = f[key].indexOf(it[0]); if (i >= 0) f[key].splice(i, 1); else f[key].push(it[0]); e.currentTarget.setAttribute('aria-pressed', String(i < 0)); if (key === 'units') topicSel(); J.save(); refresh(); } }, it[1]); }))); }
function sel(label, list, key, hint) { var s = h('select', { class: 'input', onchange: function () { f[key] = s.value; J.save(); refresh(); } }, list.map(function (x) { return h('option', { value: x[0], selected: f[key] === x[0] ? true : null }, x[1]); })); return h('label', { class: 'field' }, label, s, hint ? h('span', { class: 'hint small' }, hint) : null); }
var tb = h('div');
function topicSel() { var us = f.units.length ? f.units : []; tb.innerHTML = ''; if (f.topic && (!us.length || us.indexOf(J.topic(f.topic).u) < 0)) f.topic = ''; if (us.length) tb.appendChild(sel('Topic', [['', 'Every topic in the chosen units']].concat(J.topics.filter(function (t) { return us.indexOf(t.u) >= 0; }).map(function (t) { return [t.id, t.t]; })), 'topic')); }
var h2 = J.units.filter(function (u) { return u.paper === 2; }).map(function (u) { return [u.id, u.extra ? 'World' : 'Unit ' + u.n, u.name]; }), p1 = J.units.filter(function (u) { return u.paper === 1; }).map(function (u) { return [u.id, u.short || u.name.split(' ')[0], u.name]; });
startB = h('button', { class: 'btn primary big', onclick: function () { J.startQuiz({ ids: QZ.order(QZ.take(pool, f.len), f.order), title: 'Set of your own', mode: f.mode }); } }, 'Start the set');
U.add(box, [h('h2', null, 'Build a set'), h('p', { class: 'muted small' }, 'Leave a group untouched to include everything in it.'),
chips('Paper 2 units', h2, 'units'), chips('Paper 1 units', p1, 'units'), tb,
chips('Format', [['mcq', 'Single answer'], ['mt', 'Matching lists'], ['ch', 'Chronology'], ['st', 'Multiple statements'], ['s2', 'Statement I and II'], ['ar', 'Assertion and Reason'], ['math', 'Calculation'], ['di', 'Data interpretation'], ['cp', 'Comprehension'], ['bk', 'From my books']], 'kinds'),
chips('Thinking required', [1, 2, 3, 4, 5].map(function (l) { return [l, LN.COG[l], LN.STAGES[l]]; }), 'lvl'),
h('div', { class: 'grid3' }, sel('Which questions', SRC, 'src'), sel('Origin', [['', 'Editorial and generated'], ['editorial', 'Editorial only'], ['generated', 'Generated only'], ['official', 'Previous papers']], 'prov'), sel('Length', LEN, 'len'), sel('Order', [['mixed', 'Mixed'], ['interleaved', 'Interleaved by topic'], ['rising', 'Rising difficulty']], 'order'), sel('Mode', [['practice', 'Guided, with explanations'], ['test', 'Timed, as in the examination']], 'mode')), out, h('div', { class: 'row' }, startB, h('button', { class: 'btn ghost', onclick: function () { S.pf = null; J.save(); U.route(); } }, 'Clear the choices'))]);
topicSel(); refresh(); return box;
}
QZ.census = function () {
var c = { total: 0, editorial: 0, generated: 0, written: 0, units: {}, kinds: {} };
G.bank().forEach(function (b) { var p = G.provenance(b[0]); if (p !== 'editorial' && p !== 'generated') return; c.total++; c[p]++; if (p === 'editorial' && J.X[b[0]] && J.X[b[0]].ex) c.written++; var u = c.units[b[1]] || (c.units[b[1]] = [0, 0]); u[p === 'editorial' ? 0 : 1]++; c.kinds[b[2]] = (c.kinds[b[2]] || 0) + 1; });
c.official = J.S().pyq.filter(function (x) { return !x.gone; }).length; c.papers = (J.PAPER_COUNT || {}).questions || 0; return c;
};
QZ.contents = function (c) {
return h('section', { class: 'stack' }, h('h2', null, 'What the repository contains'),
h('p', null, 'The figures below are counted from the repository each time this page opens. Generated practice is built from tables of dated events, reigns, works and definitions, so one fact may be tested in several formats; it should be read as drill and not as evidence of what the examination asks. The question papers of past years are kept in a section of their own and are not counted as practice material.'),
U.table(['Origin', 'Questions', 'Review state'], [['Questions from previous papers', c.papers, 'Each paper states the origin of its key'], c.official ? ['Previous-year questions you have imported', c.official, 'Compare with the official key'] : null, ['Editorial questions, written for the platform', c.editorial, 'Automated checks passed; awaiting academic review'], ['Generated practice', c.generated, 'Automated checks passed; awaiting academic review'], ['Reviewed by an outside academic', 0, 'None so far']].filter(Boolean)),
U.fold('Counts by unit', U.table(['Unit', 'Editorial', 'Generated'], J.units.map(function (u) { var x = c.units[u.id] || [0, 0]; return [J.unitLabel(u, 1), x[0], x[1]]; }))));
};
J.V.collections = function (root) {
var S = J.S(), M = S.marks, tabs = [['fav', 'Bookmarked'], ['rev', 'In revision'], ['later', 'Attempt later'], ['note', 'With notes'], ['amb', 'Flagged as ambiguous'], ['col', 'Collections']], cur = S.colTab || 'fav', body = h('div', { class: 'stack' }), bar = h('div');
root.appendChild(U.pageHead('Saved questions', 'Bookmarks, notes and the collections you have made. Every question here can be practised as a set.'));
U.add(root, [bar, body]);
function draw() {
bar.innerHTML = ''; bar.appendChild(U.seg(tabs.map(function (t) { var n = t[0] === 'col' ? Object.keys(M.col).length : Object.keys(M[t[0]]).length; return [t[0], t[1] + ' (' + n + ')']; }), cur, function (v) { cur = S.colTab = v; J.save(); draw(); }, 'Saved questions')); body.innerHTML = '';
if (cur === 'col') {
var names = Object.keys(M.col); if (!names.length) { body.appendChild(U.empty('No collections yet', 'Answer a question, open \u201CMore\u201D beneath it and choose \u201CAdd to a collection\u201D. A collection can gather questions from any unit.', h('a', { class: 'btn', href: '#practice' }, 'Go to practice'))); return; }
names.forEach(function (n) { body.appendChild(U.fold(n, h('div', { class: 'stack' }, h('div', { class: 'row' }, h('button', { class: 'btn small primary', onclick: function () { J.startQuiz({ ids: M.col[n].slice(), title: n }); } }, 'Practise the collection'), h('button', { class: 'btn small ghost', onclick: function () { U.confirm('Delete the collection \u201C' + n + '\u201D?', 'The questions remain in the repository and your record of them is kept.', 'Delete', function () { delete M.col[n]; J.save(); draw(); }, true); } }, 'Delete')), rows(M.col[n], function (id) { M.col[n] = M.col[n].filter(function (x) { return x !== id; }); if (!M.col[n].length) delete M.col[n]; })), names.length === 1, U.n(M.col[n].length, 'question'))); });
return;
}
var ids = Object.keys(M[cur]).filter(function (id) { return G.get(id); }).sort(function (a, b) { return (M[cur][b] > M[cur][a] ? 1 : -1); });
if (!ids.length) { body.appendChild(U.empty('Nothing saved under this heading', { fav: 'Choose \u201CBookmark\u201D beneath an answered question to keep it here.', rev: 'Choose \u201CRevise\u201D beneath an answered question to bring it back tomorrow and keep it here.', later: 'Open \u201CMore\u201D beneath a question and choose \u201CAttempt again later\u201D.', note: 'Notes written beneath a question are collected here.', amb: 'Questions you flag as ambiguous are collected here, so that they can be reported together.' }[cur], h('a', { class: 'btn', href: '#practice' }, 'Go to practice'))); return; }
U.add(body, [h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: function () { J.startQuiz({ ids: ids, title: tabs.filter(function (t) { return t[0] === cur; })[0][1] }); } }, 'Practise ' + (ids.length === 1 ? 'this question' : 'these ' + ids.length + ' questions'))), rows(ids, function (id) { delete M[cur][id]; })]);
}
function rows(ids, drop) {
return h('div', { class: 'stack' }, ids.map(function (id) { var q = G.get(id); if (!q) return null; var d = h('details', { class: 'fold' }, h('summary', null, h('span', null, QZ.head(q), M.note[id] ? h('span', { class: 'small muted', style: { display: 'block', fontWeight: 400 } }, 'Note: ' + M.note[id].slice(0, 160)) : null)), h('div', { class: 'in' }));
d.addEventListener('toggle', function () { var b = d.querySelector('.in'); if (d.open && !b.children.length) (function fill() { b.innerHTML = ''; U.add(b, [J.renderQ(q, { picked: null, reveal: true }), QZ.tools(q, fill), h('button', { class: 'btn small ghost', onclick: function () { drop(id); J.save(); draw(); } }, 'Remove from this list')]); })(); }); return d; }));
}
draw();
};
})(window.JRF);


(function (J) {
'use strict';
var U = J.UI, h = U.h, G = J.G, LN = J.learner, D = J.date, QZ = J.QZ;
var H10 = ['H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'H7', 'H8', 'H9', 'H10'];
var KINDS = { full: { t: 'Full mock examination', n: 150, min: 180 }, history: { t: 'Paper 2 mock, History', n: 100, min: 120 }, general: { t: 'Paper 1 mock, General', n: 50, min: 60 } };
J.mockTitle = function (m) { return m.t || (KINDS[m.kind || 'full'] || { t: 'Previous paper' }).t; };
J.mockMarks = function (m) { return [m.marks == null ? m.score * 2 : m.marks, m.max || m.total * 2]; };
function pctOf(m) { var x = J.mockMarks(m); return Math.max(0, U.pct(x[0], x[1])); }
J.buildMock = function (seed, kind) {
var r = J.rng(J.hash('mock|' + seed)), ids = [];
['P1', 'P2', 'P4', 'P5', 'P6', 'P8', 'P9', 'P10'].forEach(function (u) { ids = ids.concat(G.sample(G.pool({ units: [u] }), 5, seed + u)); });
var pi = Math.floor(r() * J.passages.length), k; for (k = 0; k < 5; k++) ids.splice(10 + k, 0, 'cp|' + pi + '|' + k);
var set = Math.floor(r() * 800); for (k = 0; k < 5; k++) ids.splice(30 + k, 0, 'di|' + set + '|' + k);
ids = ids.slice(0, 50); if (kind === 'general') return ids;
H10.forEach(function (u) {
var hand = G.pool({ units: [u], src: 'hand' }), gen = G.pool({ units: [u] }).filter(function (x) { return G.provenance(x) === 'generated'; });
ids = ids.concat(G.sample(hand, 4, seed + u + 'h'), G.sample(gen, 6, seed + u + 'g'));
});
return kind === 'history' ? ids.slice(50) : ids;
};
function begin(kind) { var k = KINDS[kind]; J.startQuiz({ ids: J.buildMock(Date.now(), kind), title: k.t, mode: 'test', limit: k.min * 60, mock: kind }); }
J.resumeExam = function () { var e = J.S().exam; if (!e) return false; J.session = Object.assign({ mode: 'test', conf: [], struck: {}, recorded: {}, origin: e.paper ? '#paper-' + e.paper : '#mock' }, e, { used: e.limit - e.left }); return true; };
J.examView = function (root, s) {
var S = J.S(), t0 = Date.now(), q0 = Date.now(), tick = null, lastSave = 0, secs = [], cur = null;
s.ids.forEach(function (id, i) { var p = J.unit((G.get(id) || { u: 'H1' }).u).paper; if (!cur || cur.p !== p) secs.push(cur = { p: p, a: i, b: i, t: p === 1 ? 'Paper 1' : 'Paper 2' }); cur.b = i; });
if (secs.length > 2) secs = [{ a: 0, b: s.ids.length - 1, t: 'All questions' }];
U.crumbs([s.paper ? ['Previous papers', 'papers'] : ['Mock examinations', 'mock'], [s.title]]);
root.appendChild(h('div', { class: 'exam-head' }, U.brand(), h('div', null, h('h1', { class: 'qtitle' }, s.title), h('p', { class: 'small muted' }, J.BRAND.descriptor + (s.paper ? '. A past question paper, reproduced for practice; this sitting is not an official examination.' : '. A practice paper; not an official examination.')))));
var clock = h('b', { class: 'num examclock', role: 'timer' }), main = h('div', { class: 'stack' }), side = h('aside', { class: 'exam-side stack', 'aria-label': 'Question palette' });
root.appendChild(h('div', { class: 'exam-grid' }, main, side));
function left() { return Math.max(0, s.limit - (s.used || 0) - Math.round((Date.now() - t0) / 1000)); }
function keep() { if (s.done) return; S.exam = { ids: s.ids, title: s.title, ans: s.ans, marked: s.marked, sec: s.sec, chg: s.chg, seen: s.seen, i: s.i, limit: s.limit, left: left(), mock: s.mock, paper: s.paper, ev: s.ev, mk: s.mk, neg: s.neg, diag: s.diag, topic: s.topic, retest: s.retest, start: s.start }; lastSave = Date.now(); J.save(); }
function bank() { if (document.hidden && !q0) return; s.sec[s.i] = (s.sec[s.i] || 0) + (Date.now() - q0) / 1000; q0 = Date.now(); }
function vis() { if (document.hidden) { bank(); keep(); q0 = 0; } else q0 = Date.now(); }
function beat() { var l = left(); clock.textContent = U.clock(l); clock.classList.toggle('low', l < 300); if (l === 300) U.toast('Five minutes remain'); if (Date.now() - lastSave > 10000) keep(); if (l <= 0) submit('time'); }
function onKey(e) {
if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('.scrim') || (e.target.closest && e.target.closest('input, textarea, select'))) return;
var q = G.get(s.ids[s.i]); if (/^[1-4]$/.test(e.key) && +e.key <= q.o.length) { e.preventDefault(); pick(+e.key - 1); } else if (e.key === 'ArrowRight') { e.preventDefault(); to(s.i + 1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); to(s.i - 1); } else if (e.key.toLowerCase() === 'm') { s.marked[s.i] = !s.marked[s.i]; keep(); draw(); }
}
document.addEventListener('keydown', onKey); document.addEventListener('visibilitychange', vis); window.addEventListener('pagehide', leave); tick = setInterval(beat, 1000);
function leave() { if (!s.done) { bank(); s.used = s.limit - left(); t0 = Date.now(); keep(); J.save(true); } }
U.cleanup = function () { stop(); leave(); };
function stop() { clearInterval(tick); document.removeEventListener('keydown', onKey); document.removeEventListener('visibilitychange', vis); window.removeEventListener('pagehide', leave); }
function to(i) { if (i < 0 || i >= s.ids.length) { if (i >= s.ids.length) ask(); return; } bank(); s.i = i; keep(); draw(); main.scrollIntoView({ block: 'start' }); }
function pick(k) { if (s.ans[s.i] === k) return; if (s.ans[s.i] != null) s.chg[s.i] = (s.chg[s.i] || 0) + 1; s.ans[s.i] = k; keep(); draw(k); }
function state(i) { return (s.ans[i] != null ? 'ans' : s.seen[i] ? 'seen' : '') + (s.marked[i] ? ' mark' : '') + (i === s.i ? ' cur' : ''); }
function count(a, b) { var c = { ans: 0, un: 0, mk: 0, nv: 0 }; for (var i = a; i <= b; i++) { if (s.ans[i] != null) c.ans++; else if (s.seen[i]) c.un++; else c.nv++; if (s.marked[i]) c.mk++; } return c; }
function ask() {
bank(); keep(); var rows = secs.map(function (x) { var c = count(x.a, x.b); return [x.t, x.b - x.a + 1, c.ans, c.un + c.nv, c.mk]; }), open = rows.reduce(function (n, r) { return n + r[3]; }, 0), first = -1;
for (var i = 0; i < s.ids.length && first < 0; i++) if (s.ans[i] == null) first = i;
var m = U.modal([h('h2', null, 'Submit the paper?'), U.table(['Section', 'Questions', 'Answered', 'Unanswered', 'Marked'], rows), h('p', null, open ? U.n(open, 'question') + ' ' + (open === 1 ? 'has' : 'have') + ' no answer and ' + U.mins(left() / 60) + ' remain. ' + (s.neg ? 'Each wrong answer costs ' + U.n(s.neg, 'mark') + ', so leave a question only when no option can be ruled out.' : s.ev ? 'Only ' + s.ev + ' answers are counted in this paper.' : 'The examination has no negative marking, so an attempt never costs a mark.') : 'Every question has an answer, and ' + U.mins(left() / 60) + ' remain.'),
h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: function () { m.close(); submit(); } }, 'Submit the paper'), h('button', { class: 'btn', 'data-first': '1', onclick: function () { m.close(); if (first >= 0) to(first); } }, first >= 0 ? 'Go to the first unanswered question' : 'Return to the paper'))], { cls: 'wide', label: 'Submit the paper' });
}
function submit(why) {
if (s.done) return; bank(); s.used = s.limit - left(); s.done = true; s.end = Date.now(); stop(); U.cleanup = null;
s.ids.forEach(function (id, i) { var q = G.get(id); if (!q || q.a == null || s.ans[i] == null) return; J.recordAnswer(id, s.ans[i] === q.a, q.u, q.k, { pick: s.ans[i], sec: s.sec[i], chg: s.chg[i] || 0, mode: s.mock ? 'm' : s.diag ? 'd' : 't', topic: q.topic || G.topicOf(id), lvl: LN.stageOf(id, q.k, q) }); });
S.exam = null;
if (s.mock) {
var r = QZ.summary(s), rec = { day: D.today(), kind: s.mock, score: r.correct, total: r.total, tried: r.tried, marks: r.marks, max: r.max, p1: r.paper[1].slice(0, 2), p2: r.paper[2].slice(0, 2), units: {}, min: Math.round(s.used / 60), sec: r.times.length ? Math.round(r.sec / r.times.length) : 0, d: { ids: s.ids, ans: s.ans, sec: s.sec.map(function (x) { return Math.round(x || 0); }), chg: s.chg, marked: s.marked } };
if (s.paper) { rec.paper = s.paper; rec.t = s.title; rec.ev = s.ev || 0; rec.mk = s.mk; rec.neg = s.neg; }
for (var u in r.units) rec.units[u] = r.units[u].slice(0, 2);
S.mocks.push(rec); S.mocks.slice(0, -6).forEach(function (m) { delete m.d; }); s.k = S.mocks.length - 1; J.addXP(100); J.checkBadges();
}
J.save(true); if (why === 'time') U.toast('Time is up. The paper has been submitted.', 6000); root.innerHTML = ''; if (s.mock) U.go('mock-' + s.k); else { QZ.results(root, s); window.scrollTo(0, 0); }
}
function draw(focusOpt) {
var q = G.get(s.ids[s.i]); s.seen[s.i] = 1; main.innerHTML = ''; side.innerHTML = '';
var sec = secs.filter(function (x) { return s.i >= x.a && s.i <= x.b; })[0];
var tabs = secs.length > 1 ? U.seg(secs.map(function (x) { var c = count(x.a, x.b); return [x.t, x.t + ' (' + c.ans + '/' + (x.b - x.a + 1) + ')']; }), sec.t, function (t) { to(secs.filter(function (x) { return x.t === t; })[0].a); }, 'Sections') : null;
U.add(main, [h('div', { class: 'row between examtop' }, tabs, h('span', { class: 'num' }, 'Question ' + (s.i + 1) + ' of ' + s.ids.length), h('span', { class: 'row', style: { gap: '6px' } }, U.icon('clock', 18), clock)),
J.renderQ(q, { picked: s.ans[s.i], struck: s.struck[s.i], bare: true, onPick: pick, onStrike: function (k) { var x = s.struck[s.i] = s.struck[s.i] || {}; if (x[k]) delete x[k]; else x[k] = 1; draw(); } }),
h('div', { class: 'row between' }, h('div', { class: 'row' }, h('button', { class: 'btn', disabled: s.i === 0, onclick: function () { to(s.i - 1); } }, 'Previous'), h('button', { class: 'btn' + (s.marked[s.i] ? ' on' : ''), 'aria-pressed': String(!!s.marked[s.i]), onclick: function () { s.marked[s.i] = !s.marked[s.i]; keep(); draw(); } }, U.icon('flag', 16), s.marked[s.i] ? 'Marked for review' : 'Mark for review'), s.ans[s.i] != null ? h('button', { class: 'btn ghost', onclick: function () { s.ans[s.i] = null; keep(); draw(); } }, 'Clear the answer') : null),
h('button', { class: 'btn primary', onclick: function () { to(s.i + 1); } }, s.i < s.ids.length - 1 ? 'Save and next' : 'Review and submit'))]);
var c = count(0, s.ids.length - 1), pal = secs.map(function (x) { var p = h('div', { class: 'palette' }); for (var i = x.a; i <= x.b; i++) (function (i) { p.appendChild(h('button', { class: state(i), 'aria-label': 'Question ' + (i + 1) + ', ' + (s.ans[i] != null ? 'answered' : s.seen[i] ? 'not answered' : 'not visited') + (s.marked[i] ? ', marked for review' : ''), 'aria-current': i === s.i ? 'true' : null, onclick: function () { to(i); } }, String(i + 1))); })(i); return secs.length > 1 ? h('div', { class: 'stack' }, h('h3', null, x.t), p) : p; });
var pan = h('details', { class: 'fold', open: window.innerWidth >= 1000 || s.palOpen ? true : null }, h('summary', null, 'Question palette', h('span', { class: 'muted small num' }, c.ans + ' of ' + s.ids.length + ' answered')), h('div', { class: 'in' }, h('ul', { class: 'palkey small' }, [['ans', 'Answered', c.ans], ['seen', 'Not answered', c.un], ['', 'Not visited', c.nv], ['mark', 'Marked for review', c.mk]].map(function (k) { return h('li', null, h('span', { class: 'palette' }, h('button', { class: k[0], tabindex: '-1', 'aria-hidden': 'true' }, String(k[2]))), k[1]); })), pal));
pan.addEventListener('toggle', function () { s.palOpen = pan.open; });
U.add(side, [pan, h('button', { class: 'btn block', onclick: ask }, 'Submit the paper'), h('p', { class: 'tiny muted' }, 'The paper is saved as you work. If the page closes, the clock stops and the paper can be continued from the dashboard.')]);
beat(); if (focusOpt != null) { var b = main.querySelectorAll('.opt')[focusOpt]; if (b) b.focus({ preventScroll: true }); }
}
draw(); keep();
};
J.V.mock = function (root, param) {
var S = J.S();
if (param !== '' && S.mocks[+param]) {
var m = S.mocks[+param]; U.crumbs([['Mock examinations', 'mock'], [U.date(m.day)]]);
if (!m.d) { root.appendChild(U.pageHead(J.mockTitle(m), U.date(m.day, { y: 1 }))); root.appendChild(U.table(['Measure', 'Result'], [['Marks', J.mockMarks(m).join(' of ')], ['Paper 1', m.p1 ? m.p1[1] + ' of ' + m.p1[0] : 'Not included'], ['Paper 2', m.p2 ? m.p2[1] + ' of ' + m.p2[0] : 'Not included'], ['Time', U.mins(m.min)]])); root.appendChild(h('p', { class: 'muted' }, 'The answers to this paper are no longer stored. The six most recent papers are kept in full.')); return; }
var s = { ids: m.d.ids, ans: m.d.ans, sec: m.d.sec, chg: m.d.chg || [], marked: m.d.marked || {}, conf: [], title: J.mockTitle(m), mock: m.kind || 'full', paper: m.paper, ev: m.ev, mk: m.mk, neg: m.neg, mode: 'test', k: +param, done: true, used: m.min * 60 };
J.mockAnalysis(root, s, QZ.summary(s)); return;
}
root.appendChild(U.pageHead('Mock examinations', 'Papers in the format of the examination: 50 questions on teaching and research aptitude and 100 on History, in one sitting of three hours, two marks for each correct answer and no negative marking.'));
if (S.exam && S.exam.ids) root.appendChild(h('section', { class: 'card hero' }, h('h2', null, 'A paper is in progress'), h('p', null, S.exam.title + ': ' + S.exam.ans.filter(function (x) { return x != null; }).length + ' of ' + S.exam.ids.length + ' answered, ' + U.mins(S.exam.left / 60) + ' left.'), h('div', { class: 'row' }, h('button', { class: 'btn herb big', onclick: function () { J.resumeExam(); U.go('quiz'); } }, 'Continue the paper'), h('button', { class: 'btn', onclick: function () { U.confirm('Discard this paper?', 'Its answers are deleted and nothing is recorded.', 'Discard', function () { S.exam = null; J.session = null; J.save(true); U.route(); }, true); } }, 'Discard it'))));
root.appendChild(h('div', { class: 'grid3 wide3' }, ['full', 'history', 'general'].map(function (k) { var x = KINDS[k]; return h('section', { class: 'card' }, h('h2', null, x.t), h('p', { class: 'muted' }, x.n + ' questions, ' + U.mins(x.min) + ', ' + x.n * 2 + ' marks.'), h('p', { class: 'small' }, k === 'full' ? 'The complete sitting. Best taken without interruption, at the hour of your examination.' : k === 'history' ? 'Ten questions from each unit of the History syllabus, four of them editorial.' : 'Five questions from each Paper 1 unit, with one passage and one data set.'), h('button', { class: 'btn ' + (k === 'full' ? 'primary' : ''), onclick: function () { begin(k); } }, 'Begin')); })));
root.appendChild(h('p', null, 'To sit a paper that was actually set in an earlier year, open ', h('a', { href: '#papers' }, 'Previous papers'), '.'));
root.appendChild(U.fold('How a paper is assembled', h('div', { class: 'stack' }, h('p', null, 'Questions are drawn at random from the repository within fixed quotas for each unit, so no two papers are alike and difficulty varies a little from one to the next. The paper is not an official one, and a score here is a record of practice and not a prediction of a result.'), h('p', null, 'During the paper you can move freely between questions, mark them for review and change answers. The clock stops if the page is closed and resumes when you return.'))));
var L = S.mocks.map(function (m, k) { return [m, k]; });
if (!L.length) { root.appendChild(U.empty('No mock has been taken yet', 'After a paper is submitted, its marks, timing and errors are analysed here and compared with the papers before it.')); return; }
if (L.length > 1) root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Marks as a percentage, paper by paper'), U.chart.line({ label: 'Percentage of marks in each mock', name: 'of marks', max: 100, fmt: function (v) { return v + '%'; }, points: L.slice(-14).map(function (x) { return { l: U.date(x[0].day, { short: 1 }), d: U.date(x[0].day, { y: 1 }) + ', ' + J.mockTitle(x[0]), v: pctOf(x[0]) }; }), x: 'Paper' })));
root.appendChild(h('section', { class: 'stack' }, h('h2', null, 'Papers taken'), U.table(['Date', 'Paper', 'Marks', 'Paper 1', 'Paper 2', 'Time', ''], L.slice().reverse().map(function (x) { var m = x[0]; return [U.date(m.day, { y: 1 }), J.mockTitle(m), J.mockMarks(m).join('/'), m.p1 && m.p1[0] ? m.p1[1] + '/' + m.p1[0] : 'None', m.p2 && m.p2[0] ? m.p2[1] + '/' + m.p2[0] : 'None', U.mins(m.min), h('a', { href: '#mock-' + x[1] }, 'Analysis')]; }))));
};
J.mockAnalysis = function (root, s, r) {
var S = J.S(), me = S.mocks[s.k] || {}, prev = null, i; for (i = s.k - 1; i >= 0 && !prev; i--) if ((S.mocks[i].kind || 'full') === s.mock && (S.mocks[i].paper || '') === (s.paper || '')) prev = S.mocks[i];
U.crumbs(s.paper ? [['Previous papers', 'papers'], [s.title, 'paper-' + s.paper], [me.day ? U.date(me.day) : 'Analysis']] : [['Mock examinations', 'mock'], [me.day ? U.date(me.day) : 'Analysis']]);
root.appendChild(h('div', { class: 'exam-head' }, U.brand(), h('div', null, h('h1', { class: 'qtitle' }, s.title + ': analysis'), h('p', { class: 'small muted' }, (me.day ? U.date(me.day, { y: 1, wd: 1 }) : '') + '. Content edition ' + J.BRAND.edition + '.'))));
root.appendChild(h('section', { class: 'card hero' }, h('p', { class: 'what' }, r.marks + ' of ' + r.max + ' marks'), h('p', null, r.correct + ' of ' + r.total + ' questions were correct (' + r.acc + ' per cent), and ' + (r.left ? U.n(r.left, 'question') + ' went unanswered.' : 'none went unanswered.') + (r.tried && r.tried < r.total ? ' Accuracy on the questions attempted was ' + r.accTried + ' per cent.' : '')), U.meta4([['Time used', U.mins(me.min || s.used / 60)], ['Per question', me.sec ? me.sec + ' seconds' : 'Not recorded'], ['Paper 1', r.paper[1][0] ? r.paper[1][1] + ' of ' + r.paper[1][0] : 'Not included'], ['Paper 2', r.paper[2][0] ? r.paper[2][1] + ' of ' + r.paper[2][0] : 'Not included']])));
if (prev) root.appendChild(h('section', { class: 'stack' }, h('h2', null, 'Compared with the paper before'), h('p', null, compare(me, prev))));
QZ.nextSteps(root, s, r);
var us = Object.keys(r.units);
root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Accuracy by unit'), U.chart.bars({ label: 'Accuracy by unit', max: 100, fmt: function (v) { return v + '%'; }, rows: J.units.filter(function (u) { return us.indexOf(u.id) >= 0; }).map(function (u) { var c = r.units[u.id]; return { l: J.unitLabel(u, 1), s: c[1] + ' of ' + c[0], v: U.pct(c[1], c[0]), go: 'unit-' + u.id }; }) })));
var slow = r.times.slice().sort(function (a, b) { return b[0] - a[0]; }).slice(0, 5), ok = r.times.filter(function (x) { return x[2]; }), no = r.times.filter(function (x) { return !x[2]; }), avg = function (l) { return l.length ? Math.round(l.reduce(function (n, x) { return n + x[0]; }, 0) / l.length) + ' seconds' : 'None'; }, allowed = s.paper && s.ids.length ? Math.round((J.papers.meta(s.paper).min * 60) / (s.ev || J.papers.meta(s.paper).no.length)) : 72;
if (r.times.length) root.appendChild(h('section', { class: 'stack' }, h('h2', null, 'Use of time'), h('p', null, pace(r, s, allowed)), U.table(['Measure', 'Result'], [['Average on questions answered correctly', avg(ok)], ['Average on questions answered incorrectly or left', avg(no)], ['Questions that took more than two minutes', r.times.filter(function (x) { return x[0] > 120; }).length], ['Answers changed before submission', r.chg[0] ? r.chg[0] + ', of which ' + r.chg[1] + ' ended correct' : 'None']]), slow.length ? U.fold('The five slowest questions', h('ul', { class: 'linklist' }, slow.map(function (x) { var q = G.get(s.ids[x[1]]); return h('li', null, h('span', null, (x[1] + 1) + '. ' + QZ.head(q, 100)), h('span', { class: 'num small' }, Math.round(x[0]) + ' s, ' + (x[2] ? 'correct' : 'not correct'))); }))) : null));
QZ.breakdown(root, s, { units: {}, kinds: r.kinds, stages: r.stages });
QZ.reviewList(root, s, r, r.wrong.length ? 'wrong' : 'all');
root.appendChild(h('div', { class: 'row' }, r.wrong.length ? h('button', { class: 'btn primary', onclick: function () { J.startQuiz({ ids: r.wrong.concat(r.blank).slice(0, 60).map(function (i) { return s.ids[i]; }), title: 'Questions missed in the mock' }); } }, 'Work through the missed questions') : null, h('a', { class: 'btn', href: '#exports-mock-' + s.k }, 'Printable report'), h('a', { class: 'btn ghost', href: '#mock' }, 'All papers')));
};
function pace(r, s, allowed) {
var a = Math.max(1, Math.round(r.sec / r.times.length)), t = 'You spent ' + U.n(a, 'second') + ' on each question on average, against the ' + allowed + ' seconds the examination allows. ';
if (a > allowed) return t + 'At this pace a full paper would not be finished. Leave a question after ninety seconds, mark it, and return to it with the time saved elsewhere.';
if (r.acc < 60 && a < 45) return t + 'The pace left time unused while accuracy stayed low, so slower reading of the stem and options would be worth more than speed.';
return t + 'The pace is within the limit, and the time in hand is best given to questions marked for review.';
}
function compare(a, b) {
var d = (a.score / a.total - b.score / b.total) * 100, pts = Math.round(Math.abs(d)), up = [], dn = [], p = a.score / a.total, noise = Math.round(100 * 1.4 * Math.sqrt(Math.max(.02, p * (1 - p)) / a.total));
for (var u in a.units) if (b.units && b.units[u] && b.units[u][0]) { var x = a.units[u][1] - Math.round(b.units[u][1] / b.units[u][0] * a.units[u][0]); if (x >= 2) up.push([x, u]); if (x <= -2) dn.push([-x, u]); }
up.sort(function (x, y) { return y[0] - x[0]; }); dn.sort(function (x, y) { return y[0] - x[0]; }); var nm = function (l) { return U.list(l.slice(0, 3).map(function (x) { return J.unitLabel(x[1], 1) + ' (' + U.n(x[0], 'question') + ')'; })); };
var t = pts < 1 ? 'The result matches the previous paper. ' : 'The result is ' + pts + ' percentage ' + (pts === 1 ? 'point ' : 'points ') + (d > 0 ? 'higher' : 'lower') + ' than on ' + U.date(b.day) + '. ';
if (up.length) t += 'The largest gains came in ' + nm(up) + '. '; if (dn.length) t += (up.length ? 'Ground was lost in ' : 'The losses fell in ') + nm(dn) + '. ';
if (a.tried != null && b.tried != null && Math.abs((a.total - a.tried) - (b.total - b.tried)) >= 3) t += (a.total - a.tried > b.total - b.tried ? 'More' : 'Fewer') + ' questions were left unanswered this time, which accounts for part of the difference. ';
return t + 'Each paper draws different questions, so a change of up to about ' + noise + ' points can arise from the selection alone' + (pts > noise ? ', and this one is larger than that.' : ', and this one falls within that range.');
}
var AREAS = [
{ id: 'chron', t: 'Chronology', f: { units: H10.slice(0, 9), kinds: ['ch'] } },
{ id: 'anc', t: 'Ancient and early medieval India', f: { units: ['H1', 'H2', 'H3'] } }, { id: 'med', t: 'Medieval India', f: { units: ['H4', 'H5', 'H6'] } },
{ id: 'mod', t: 'Modern India', f: { units: ['H7', 'H8', 'H9'] } }, { id: 'wor', t: 'World history', f: { units: ['W1'] } },
{ id: 'his', t: 'Historiography and method', f: { units: ['H10'] } }, { id: 'gen', t: 'Paper 1', f: { units: ['P1', 'P2', 'P4', 'P5', 'P6', 'P8', 'P9', 'P10'] } }
];
function buildDiag(per) {
var ids = [], map = {}, S = J.S(), seed = 'diag' + Date.now();
AREAS.forEach(function (a) { var p = QZ.pool(Object.assign({ prov: a.id === 'chron' ? '' : 'editorial' }, a.f)), fresh = p.filter(function (x) { return !S.q[x]; }); if (a.id !== 'chron') fresh = fresh.filter(function (x) { return QZ.kindOf(x) !== 'ch'; }); var l = QZ.order(G.sample(fresh.length >= per ? fresh : p, per, seed + a.id), 'rising'); l.forEach(function (x) { map[x] = a.id; ids.push(x); }); });
return { ids: ids, map: map };
}
J.V.diagnostic = function (root) {
var S = J.S(), dg = S.diag;
root.appendChild(U.pageHead('Diagnostic assessment', 'A short paper across chronology, the four periods of history, historiography and Paper 1. Its result decides how the hours of your plan are divided, and it can be retaken at any time.'));
function go(per) { return function () { var b = buildDiag(per); J.startQuiz({ ids: b.ids, title: 'Diagnostic assessment', mode: 'test', limit: b.ids.length * 72, diag: b.map }); }; }
root.appendChild(h('div', { class: 'grid2' }, h('section', { class: 'card' }, h('h2', null, 'Standard form'), h('p', { class: 'muted' }, 'Four questions in each area, about half an hour. The estimate for each area is still rough, and later practice refines it.'), h('button', { class: 'btn primary', onclick: go(4) }, 'Begin the standard form')), h('section', { class: 'card' }, h('h2', null, 'Short form'), h('p', { class: 'muted' }, 'Two questions in each area, about a quarter of an hour. It gives an order of priority and little more.'), h('button', { class: 'btn', onclick: go(2) }, 'Begin the short form'))));
if (dg && dg.areas) { root.appendChild(h('section', { class: 'stack' }, h('h2', null, 'Last result, ' + U.date(dg.at, { y: 1 })), diagTable(dg))); }
else root.appendChild(h('p', { class: 'muted' }, 'If you would rather not be tested yet, the plan begins with equal weight on every unit. ', h('a', { href: '#plan' }, 'Open the study plan'), '.'));
};
function diagTable(dg) { return U.table(['Area', 'Correct', 'Weight in the plan'], AREAS.filter(function (a) { return dg.areas[a.id]; }).map(function (a) { var x = dg.areas[a.id], w = (dg.w || {})[a.id]; return [a.t, x[0] + ' of ' + x[1], w > 1 ? 'More time' : w < 1 ? 'Less time' : 'Standard']; })); }
J.diagResult = function (root, s, r) {
var S = J.S(), ar = {}, w = {}; s.ids.forEach(function (id, i) { var a = s.diag[id], q = G.get(id); if (!a || !q) return; var x = ar[a] || (ar[a] = [0, 0]); x[1]++; if (s.ans[i] === q.a) x[0]++; });
for (var k in ar) { var p = ar[k][0] / ar[k][1]; w[k] = p < 0.4 ? 1.35 : p < 0.7 ? 1 : 0.8; }
if (!s.kept) { S.diag = { at: D.today(), areas: ar, w: w, n: r.total }; s.kept = 1; J.save(true); }
var names = AREAS.filter(function (a) { return ar[a.id]; }), low = names.filter(function (a) { return w[a.id] > 1; }), high = names.filter(function (a) { return w[a.id] < 1; }), nm = function (l) { return U.list(l.map(function (a) { return a.t; })); };
root.appendChild(U.pageHead('Diagnostic result', r.correct + ' of ' + r.total + ' answered correctly.'));
root.appendChild(h('section', { class: 'card hero' }, h('p', { class: 'what' }, low.length ? 'Begin with ' + nm(low.slice(0, 2)) : high.length === names.length ? 'An even and strong foundation' : 'No area falls far behind the others'), h('p', null, (low.length ? nm(low) + (low.length === 1 ? ' receives' : ' receive') + ' more hours in the plan. ' : 'The hours of the plan stay evenly divided. ') + (high.length && high.length < names.length ? nm(high) + (high.length === 1 ? ' needs' : ' need') + ' fewer. ' : '') + 'With ' + Math.round(r.total / names.length) + ' questions in each area this is a first estimate, which your practice will correct.'), h('div', { class: 'row' }, h('button', { class: 'btn herb big', onclick: function () { J.planReplan(); U.toast('The plan now follows this result'); U.go('plan'); } }, 'Build my plan from this result'), h('a', { class: 'btn', href: '#today' }, 'Leave the plan as it is'))));
root.appendChild(diagTable(S.diag)); QZ.reviewList(root, s, r, 'wrong');
};
})(window.JRF);


(function (J) {
'use strict';
var U = J.UI, h = U.h, G = J.G, QZ = J.QZ;
var STOP = {}; ('the a an of in on at to for and or is are was were be by with as from which who whom what when where why how this that these those it its into than then their there his her he she they them following given below above choose correct answer option options code codes list match statement statements assertion reason true false both only not all none one two three four order chronological arrange using identify select most likely about has have had been also would could should between during after before under over among such').split(' ').forEach(function (w) { STOP[w] = 1; });
function toks(s) { return (String(s).toLowerCase().match(/[a-z\u00C0-\u024F][a-z\u00C0-\u024F\-']{2,}|\d{3,4}/g) || []).filter(function (w) { return !STOP[w]; }); }
function tset(s) { var o = {}; toks(s).forEach(function (w) { o[w] = 1; }); return o; }
function jac(a, b) { var i = 0, n = 0, k; for (k in a) { n++; if (b[k]) i++; } for (k in b) if (!a[k]) n++; return n ? i / n : 0; }
function full(p) { return p.q + ' ' + (p.o || []).join(' '); }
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
var SUR = null;
function historians(text) {
if (!SUR) { SUR = {}; var n = {}; J.historians.forEach(function (x) { var s = x.n.replace(/\(.*?\)/g, '').trim().split(/[\s,]+/).pop().toLowerCase(); n[s] = (n[s] || 0) + 1; SUR[s] = x; }); for (var k in n) if (n[k] > 1 || k.length < 4 || /^(singh|smith|chandra|mill|white|black|green|grey|bloch|sharma|habib|marx|guha|sarkar|roy)$/.test(k)) delete SUR[k]; }
var low = ' ' + text.toLowerCase().replace(/[^a-z\u00C0-\u024F\s]/g, ' ').replace(/\s+/g, ' ') + ' ', out = {};
J.historians.forEach(function (x) { if (low.indexOf(' ' + x.n.toLowerCase().replace(/\(.*?\)/g, '').replace(/[^a-z\u00C0-\u024F\s]/g, ' ').replace(/\s+/g, ' ').trim() + ' ') >= 0) out[x.id] = x; });
toks(text).forEach(function (w) { if (SUR[w]) out[SUR[w].id] = SUR[w]; }); return Object.keys(out).map(function (k) { return out[k]; });
}
function format(p) {
var t = p.q.toLowerCase();
return /assertion|reason \(r\)/.test(t) ? 'ar' : /statement[\s-]*(i|1)\b[\s\S]*statement[\s-]*(ii|2)\b/.test(t) ? 's2' : /match[\s\S]{0,40}(list|the following)|list[\s-]*i\b/.test(t) ? 'mt' : /chronolog|arrange|sequence|earliest|in the order/.test(t) ? 'ch' : /which of the following statements|consider the following|\n\s*\(?[a-e]\)?[.):]/.test(t) ? 'st' : 'mcq';
}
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
function playable(p) { return !p.gone && p.o.length >= 2; }
J.pyqBank = function () { var out = []; J.S().pyq.forEach(function (p, i) { if (playable(p)) out.push(['y|' + i, p.u || 'H1', format(p)]); }); return out; };
var baseGet = G.get;
G.get = function (id) {
if (id.indexOf('y|') !== 0) return baseGet(id);
var p = J.S().pyq[+id.split('|')[1]]; if (!p || !playable(p)) return null;
return { id: id, k: format(p), q: p.q, o: p.o, a: p.a, ex: p.a == null ? 'No answer key was imported with this question. Check it against the official key and enter the answer in the list of imported questions.' : p.ex || '', u: p.u || J.pyqTag(full(p)) || 'H1', src: 'Imported by you, ' + p.y, topic: p.tp || '' };
};
J.V.pyq = function (root, param) {
var S = J.S(), A = analyse(), N = A.L.length;
root.appendChild(U.pageHead('Import and analyse papers', 'Add papers that are not in the collection and study what recurs in them: units, themes, historians and formats, year by year.'));
if (!N) root.appendChild(U.empty('You have not imported a paper yet', 'The papers supplied with the platform are listed under Previous papers. If you hold another one, its text can be added here and is then analysed by theme, format and unit.', h('a', { class: 'btn primary', href: '#papers' }, 'Previous papers'), h('a', { class: 'btn', href: J.BRAND.links.nta, target: '_blank', rel: 'noopener' }, 'Open the official website')));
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


(function (J) {
'use strict';
var U = J.UI, h = U.h, G = J.G, LN = J.learner, D = J.date, QZ = J.QZ;
var CAUSES = ['fact', 'chron', 'concept', 'histo', 'careless', 'guess'];
J.remedy = function (cause, id) {
var q = G.get(id), u = q ? q.u : 'H1', t = q && (q.topic || G.topicOf(id));
if (cause === 'chron') return U.go('lab-chronology' + (/^[HW]/.test(u) ? '-' + u : ''));
if (cause === 'histo') return U.go('lab-attribution');
if (cause === 'careless') return U.go('lab-stems');
if (cause === 'concept' && t) return U.go('learn-' + t);
if (cause === 'guess') return J.startQuiz({ ids: QZ.order(G.sample(QZ.pool({ units: [u] }), 12, 'calib' + Date.now()), 'interleaved'), title: 'Stating confidence: ' + J.unitLabel(u, 1) });
J.need(['study']).then(function () {
var ids = J.recallIds(t, u);
if (ids.length) J.startCardSession(ids, 'Recall cards: ' + (t ? J.topic(t).t : J.unitLabel(u, 1))); else if (t) U.go('learn-' + t); else U.go('unit-' + u);
});
};
J.V.errors = function (root, param) {
var S = J.S(), f = { cause: CAUSES.indexOf(param) >= 0 ? param : '', unit: J.unit(param) ? param : '', state: 'open', text: '' }, shown = 20;
root.appendChild(U.pageHead('Error notebook', 'Every question answered incorrectly is kept here with the cause that seems most likely. Confirm or correct the cause, follow the remedy, and an entry closes itself after correct answers on two later days.'));
var all = LN.errors().filter(function (id) { return G.get(id); });
if (!all.length) { root.appendChild(U.empty('No errors have been recorded', 'When a question is answered incorrectly in practice, a timed test or a mock paper, it appears here with a suggested cause and a remedy.', h('a', { class: 'btn primary', href: '#practice' }, 'Begin a question set'))); return; }
var sum = h('div'), bar = h('div', { class: 'filters row' }), box = h('div', { class: 'stack' }); U.add(root, [sum, bar, box]);
function open() { return all.filter(function (id) { return !S.err[id].res; }); }
function overview() {
sum.innerHTML = ''; var op = open(), by = {}; op.forEach(function (id) { var t = S.err[id].t || 'fact'; by[t] = (by[t] || 0) + 1; }); var conf = op.filter(function (id) { return S.err[id].c === 3; }).length;
sum.appendChild(h('section', { class: 'card' }, h('div', { class: 'row between' }, h('h2', null, U.n(op.length, 'open entry', 'open entries')), h('span', { class: 'muted' }, all.length - op.length + ' settled')),
op.length ? U.chart.bars({ label: 'Open entries by cause', rows: CAUSES.map(function (c) { return { l: LN.ERR[c].t, v: by[c] || 0, run: function () { f.cause = f.cause === c ? '' : c; f.state = 'open'; filters(); draw(); } }; }) }) : h('p', null, 'Everything recorded so far has been settled.'),
conf ? h('p', { class: 'small' }, U.n(conf, 'entry', 'entries') + ' ' + (conf === 1 ? 'was' : 'were') + ' answered with certainty. These are misconceptions and not gaps, and they come first in the list.') : null,
op.length ? h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: function () { J.startQuiz({ ids: sorted(op).slice(0, 30), title: 'Error notebook' }); } }, 'Practise ' + Math.min(30, op.length) + ' open ' + (op.length === 1 ? 'entry' : 'entries')), J.ROUTES['error-review'] ? h('a', { class: 'btn', href: '#error-review-memorise' }, 'Learn the correct statements') : null, h('a', { class: 'btn', href: '#exports-errors' }, 'Print the notebook')) : null));
}
function sorted(l) { return l.slice().sort(function (a, b) { var x = S.err[a], y = S.err[b]; return (y.c === 3) - (x.c === 3) || (y.n || 0) - (x.n || 0) || (y.last || 0) - (x.last || 0); }); }
function sel(label, list, key) { var s = h('select', { class: 'input', onchange: function () { f[key] = s.value; shown = 20; draw(); } }, list.map(function (x) { return h('option', { value: x[0], selected: f[key] === x[0] ? true : null }, x[1]); })); return h('label', { class: 'field' }, label, s); }
function filters() {
var us = {}; all.forEach(function (id) { us[S.err[id].u || G.get(id).u] = 1; }); bar.innerHTML = '';
var tx = h('input', { class: 'input', type: 'search', value: f.text, placeholder: 'A name, place or term', oninput: function () { f.text = tx.value; shown = 20; draw(); } });
U.add(bar, [sel('State', [['open', 'Open'], ['closed', 'Settled'], ['', 'Open and settled']], 'state'), sel('Cause', [['', 'Every cause']].concat(CAUSES.map(function (c) { return [c, LN.ERR[c].t]; })), 'cause'), sel('Unit', [['', 'Every unit']].concat(J.units.filter(function (u) { return us[u.id]; }).map(function (u) { return [u.id, J.unitLabel(u, 1)]; })), 'unit'), h('label', { class: 'field' }, 'Search the entries', tx)]);
}
function match(id) { var e = S.err[id], q = G.get(id); if (f.state === 'open' && e.res || f.state === 'closed' && !e.res) return false; if (f.cause && e.t !== f.cause) return false; if (f.unit && q.u !== f.unit) return false; return !f.text || (q.q + ' ' + q.o.join(' ') + ' ' + (e.note || '')).toLowerCase().indexOf(f.text.toLowerCase()) >= 0; }
function draw() {
box.innerHTML = ''; var l = sorted(all.filter(match));
box.appendChild(h('p', { class: 'muted small', role: 'status' }, l.length ? U.n(l.length, 'entry', 'entries') + ' match.' : 'No entry matches these choices.'));
l.slice(0, shown).forEach(function (id) { box.appendChild(entry(id)); });
if (l.length > shown) box.appendChild(h('button', { class: 'btn', onclick: function () { shown += 20; draw(); } }, 'Show more entries'));
}
function entry(id) {
var e = S.err[id], q = G.get(id), c = LN.ERR[e.t] || LN.ERR.fact, d = h('details', { class: 'fold' }, h('summary', null, h('span', null, QZ.head(q, 130), h('span', { class: 'small muted sub' }, J.unitLabel(q.u, 1) + ', missed ' + (e.n === 1 ? 'once' : (e.n || 1) + ' times') + (e.last ? ', last on ' + U.date(D.add(D.today(), e.last - D.num())) : ''))), h('span', { class: 'pill ' + (e.res ? 'good' : e.c === 3 ? 'bad' : 'warn') }, e.res ? 'Settled' : e.c === 3 ? 'Misconception' : c.t)), h('div', { class: 'in stack' }));
d.addEventListener('toggle', function () { var b = d.querySelector('.in'); if (d.open && !b.children.length) fill(b); });
function fill(b) {
b.innerHTML = ''; c = LN.ERR[e.t] || LN.ERR.fact;
var cs = h('select', { class: 'input', onchange: function () { e.t = cs.value; e.by = 'reader'; J.save(); overview(); fill(b); } }, CAUSES.map(function (k) { return h('option', { value: k, selected: e.t === k ? true : null }, LN.ERR[k].t); }));
var nt = h('textarea', { class: 'input', rows: '2', placeholder: 'For example: Buxar gave the Company the Diwani; Plassey did not.', onchange: function () { e.note = nt.value.trim(); J.save(); U.toast('Note saved'); } }); nt.value = e.note || '';
U.add(b, [J.renderQ(q, { picked: e.p, conf: e.c, reveal: true }),
h('div', { class: 'grid2' }, h('div', { class: 'stack' }, h('label', { class: 'field' }, 'Cause of the error', cs), h('p', { class: 'small muted' }, c.d + ' ' + (e.by === 'reader' ? 'You have set this cause.' : 'This cause is inferred from the format, your stated confidence and the time taken.')), e.by === 'reader' ? null : h('button', { class: 'btn small', onclick: function () { e.by = 'reader'; J.save(); fill(b); } }, 'Confirm this cause')), h('label', { class: 'field' }, 'What went wrong, in your own words', nt)),
h('div', { class: 'row' }, h('button', { class: 'btn primary small', onclick: function () { J.remedy(e.t, id); } }, c.fix), h('button', { class: 'btn small', onclick: function () { J.startQuiz({ ids: [id].concat(G.related(id, 5)), title: 'This question and related ones' }); } }, 'Practise with related questions'), h('button', { class: 'btn small ghost', onclick: function () { e.res = e.res ? 0 : D.num(); e.okd = []; J.save(); overview(); draw(); } }, e.res ? 'Reopen the entry' : 'Mark as settled')), QZ.tools(q, function () { fill(b); })]);
}
return d;
}
overview(); filters(); draw();
};
})(window.JRF);
