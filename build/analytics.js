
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
var U = J.UI, h = U.h, D = J.date, LN = J.learner;
function drill(o) { return function () { J.need(['topics', 'bank', 'practice']).then(function () { var f = o.topic ? { topic: o.topic } : { units: [o.unit] }; J.startQuiz({ ids: J.QZ.order(J.QZ.take(J.QZ.pool(f), 'n15'), 'rising'), title: o.t }); }); }; }
function band(b) { return LN.BANDS[b].t; }
J.V.analytics = function (root) {
var S = J.S(), hub = U.hub(root, 'analytics'), d14 = LN.days(14), a = LN.span(7), b = LN.span(7, D.add(D.today(), -7)), r = LN.readiness(), weak = LN.weak(5);
root.appendChild(h('section', { class: 'stack' }, h('h2', null, 'This week'), U.table(['Measure', 'Last 7 days', 'The 7 days before'], [
['Questions answered', a.q, b.q], ['Accuracy', a.acc == null ? 'None answered' : a.acc + '%', b.acc == null ? 'None answered' : b.acc + '%'], ['Study recorded', U.mins(a.min), U.mins(b.min)], ['Topics studied', a.learned, b.learned], ['Topics revised', a.rev, b.rev], ['Cards reviewed', a.cards, b.cards], ['Days with some study', a.days + ' of 7', b.days + ' of 7']]), h('p', null, weekText(a, b))));
root.appendChild(h('div', { class: 'today-two' },
h('div', { class: 'stack loose' },
h('section', { class: 'card' }, h('h2', null, 'Questions answered, last 14 days'), a.q || b.q ? U.chart.columns({ label: 'Questions answered and correct on each of the last fourteen days', points: d14.map(function (x) { return { l: U.date(x.d, { short: 1 }), d: U.date(x.d, { wd: 1 }), a: x.q, b: x.c }; }), names: ['answered', 'correct'], goal: S.profile.goalQ }) : h('p', { class: 'muted' }, 'No question has been answered in the last fourteen days.')),
h('section', { class: 'card' }, h('div', { class: 'row between' }, h('h2', null, 'Preparation indicator'), r.enough ? h('b', { class: 'big-num' }, r.v + ' of 100') : null),
r.enough ? U.chart.bars({ label: 'Components of the preparation indicator', max: 100, fmt: function (v) { return v + '%'; }, rows: r.parts.map(function (p) { return { l: p.t, s: 'Weight ' + p.w + '%', v: p.v }; }) }) : h('p', null, 'The indicator appears once there is enough evidence for it: ' + U.list(r.need) + '.'),
h('p', { class: 'small muted' }, 'This is an internal preparation indicator, not a guaranteed prediction of JRF qualification. ', h('a', { href: '#methodology' }, 'How it is calculated'), '.'))),
h('div', { class: 'stack loose' }, h('section', { class: 'stack' }, h('h2', null, 'In this section'), hub.dir))));
root.appendChild(h('section', { class: 'stack' }, h('h2', null, 'Where to work next'), weak.length ? h('ul', { class: 'linklist' }, weak.map(function (w) { return h('li', null, h('div', null, h('b', null, w.t), h('div', { class: 'small muted' }, 'Weighted accuracy ' + w.p + ' per cent over ' + w.n + ' attempts')), h('div', { class: 'row' }, h('a', { class: 'btn small', href: w.topic ? '#learn-' + w.topic : '#unit-' + w.unit }, 'Read'), h('button', { class: 'btn small primary', onclick: drill({ topic: w.topic, unit: w.unit, t: 'Weak area: ' + w.t }) }, 'Practise'))); })) : h('p', { class: 'muted' }, 'No topic or unit with at least eight attempts falls below 70 per cent. Weak areas are named only where the evidence supports it.')));
root.appendChild(papers());
};
function weekText(a, b) {
if (!a.q && !a.min) return 'Nothing has been recorded in the last seven days.';
if (a.q < 20 || b.q < 20) return 'At least twenty questions in each week are needed before a change in accuracy can be read as more than chance.';
var d = a.acc - b.acc, noise = Math.round(100 * 1.4 * Math.sqrt(.24 / Math.min(a.q, b.q)));
return Math.abs(d) <= noise ? 'Accuracy moved by ' + U.n(Math.abs(d), 'point') + ', which is within the range that the choice of questions alone can produce (about ' + noise + ' points at this volume).' : 'Accuracy ' + (d > 0 ? 'rose' : 'fell') + ' by ' + U.n(Math.abs(d), 'point') + ', more than the choice of questions alone would be expected to produce at this volume.';
}
function papers() {
var S = J.S(), p = [[0, 0, 0], [0, 0, 0]]; for (var d in S.log) { var l = S.log[d]; for (var u in l.u || {}) { var i = u.charAt(0) === 'P' ? 0 : 1; p[i][0] += l.u[u][0]; p[i][1] += l.u[u][1]; } if (l.pap) { p[0][2] += l.pap[0]; p[1][2] += l.pap[1]; } }
var q = p[0][0] + p[1][0], sh = q ? Math.round(p[0][0] / q * 100) : 0; if (!q) return null;
return h('section', { class: 'stack' }, h('h2', null, 'The balance between the papers'), U.table(['Paper', 'Questions', 'Accuracy', 'Study recorded'], [['Paper 1', p[0][0], p[0][0] ? U.pct(p[0][1], p[0][0]) + '%' : 'None answered', U.mins(p[0][2])], ['Paper 2, History', p[1][0], p[1][0] ? U.pct(p[1][1], p[1][0]) + '%' : 'None answered', U.mins(p[1][2])]]),
h('p', { class: 'small muted' }, 'Paper 1 carries a third of the marks and has taken ' + sh + ' per cent of your questions so far.' + (sh < 20 && q > 100 ? ' More of it would be worth the time, because its marks are won with fewer facts to retain.' : sh > 50 && q > 100 ? ' Paper 2 carries twice its weight and needs the larger share.' : '')));
}
J.V.mastery = function (root, param) {
root.appendChild(U.pageHead('Syllabus mastery', 'Each square is a topic, coloured by the weighted accuracy of your answers on it. Choose a square to see what the figure rests on and what to do about it.'));
var box = h('div', { class: 'cells' }), detail = h('section', { class: 'stack', 'aria-live': 'polite' });
J.units.forEach(function (u) {
var ts = J.unitTopics(u.id); if (!ts.length) return; var m = LN.unit(u.id), row = h('div', { class: 'cellrow' }, h('a', { href: '#unit-' + u.id, title: J.unitLabel(u, 1) }, J.unitLabel(u, 0)), h('div', { class: 'cellline' }, ts.map(function (t) { var x = LN.topic(t.id); return h('button', { class: 'cell b' + x.band, 'aria-label': t.t + ': ' + band(x.band) + (x.perf != null && x.band ? ', ' + x.perf + ' per cent' : ''), title: t.t, onclick: function () { show(t.id); } }, x.band ? String(x.perf) : (J.S().topics[t.id] || {}).st >= 2 ? '\u2022' : ''); })), h('span', { class: 'num small muted' }, m.band ? m.perf + '%' : m.done + ' of ' + m.of));
box.appendChild(row);
});
root.appendChild(h('div', { class: 'vlegend' }, [['b4', 'Strong, 80% and above'], ['b3', 'Competent, 70 to 79%'], ['b2', 'Developing, 60 to 69%'], ['b1', 'Weak, below 60%'], ['b0', 'Fewer than five attempts; a dot marks a topic already studied']].map(function (x) { return h('span', null, h('i', { class: 'cell ' + x[0], style: { minHeight: 0 } }), x[1]); })));
U.add(root, [box, detail]);
function show(id) {
var t = J.topic(id), x = LN.topic(id); detail.innerHTML = '';
U.add(detail, [h('div', { class: 'card' }, h('div', { class: 'row between' }, h('h2', null, t.t), h('span', { class: 'pill' }, band(x.band))), h('p', { class: 'muted small' }, J.unitLabel(t.u, 1)),
h('div', { class: 'today-two' }, U.chart.bars({ label: 'Mastery by dimension', max: 100, fmt: function (v) { return v + '%'; }, rows: LN.DIMS.map(function (d, i) { return { l: d.t, s: U.n(x.dims[i].n, 'attempt'), v: x.dims[i].v, none: 'Too few' }; }) }),
U.table(['Measure', 'State'], [['Reading', x.read ? x.read + '% of the note' : 'Not begun'], ['Notes or highlights', x.notes ? 'Made' : 'None'], ['Explained in your own words', x.teach ? U.n(x.teach, 'time') : 'Not yet'], ['Questions attempted', x.n ? x.n + ', ' + x.acc + '% correct' : 'None'], ['Revisions completed', x.revs], ['Estimated retention', x.ret == null ? 'Nothing to estimate from' : x.ret + '%'], ['Overall', x.all + ' of 100']])),
h('p', null, advice(id, x)), h('div', { class: 'row' }, h('a', { class: 'btn primary', href: '#learn-' + id }, 'Open the topic'), h('button', { class: 'btn', onclick: drill({ topic: id, t: t.t }) }, 'Practise this topic')))]);
detail.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}
if (J.topic(param)) show(param);
root.appendChild(h('section', { class: 'stack' }, h('h2', null, 'By unit and dimension'), h('p', { class: 'muted small' }, 'A figure appears once three questions of that kind have been attempted in the unit. Previous-paper performance counts only questions of real past papers.'),
U.table(['Unit', 'Topics studied', 'Attempts'].concat(LN.DIMS.map(function (d) { return d.t; })), J.units.map(function (u) { var m = LN.unit(u.id); return [J.unitLabel(u, 1), m.done + ' of ' + m.of, m.n].concat(LN.DIMS.map(function (_, i) { var y = m.dims && m.dims[i]; return y && y.v != null ? y.v + '%' : 'Too few'; })); }))));
};
function advice(id, x) {
var st = (J.S().topics[id] || {}).st || 0; if (st < 2) return x.n ? 'The topic has not been marked as studied, so begin with the note before further practice.' : 'The topic has not been studied yet.';
var low = x.dims.map(function (d, i) { return [d.v, i]; }).filter(function (d) { return d[0] != null; }).sort(function (a, b) { return a[0] - b[0]; })[0];
if (x.n < LN.MIN) return 'The topic has been studied but hardly tested. Ten questions would show whether it has been understood.';
if (x.ret != null && x.ret < 60) return 'The estimated retention is low, so a revision is worth more now than new questions.';
if (low && low[0] < 70) return 'The weakest dimension is ' + LN.DIMS[low[1]].t.toLowerCase() + '. ' + ['Recall cards will repair it fastest.', 'A timeline exercise on the period will help more than further reading.', 'Return to the debates in the note and to the works of the historians named there.', 'Compare your answers with the official key and note how the question was framed.'][low[1]];
return 'The topic is secure. It needs only its scheduled revisions.';
}
J.V.insights = function (root) {
var S = J.S(), from = D.num() - 60, cal = LN.calibration(from), tm = LN.times(from), er = LN.errors(true), by = {}, act = {}, d;
root.appendChild(U.pageHead('Errors, time and confidence', 'Drawn from the last sixty days of practice. Causes are inferred until you confirm them in the error notebook.'));
if (!S.att.length) { root.appendChild(U.empty('No answers have been analysed yet', 'After the first question set, this page shows why marks are lost, how long questions take and whether your confidence matches your results.', h('a', { class: 'btn primary', href: '#practice' }, 'Begin a question set'))); return; }
er.forEach(function (id) { var t = S.err[id].t || 'fact'; by[t] = (by[t] || 0) + 1; });
var ks = Object.keys(LN.ERR).filter(function (k) { return by[k]; }).sort(function (a, b) { return by[b] - by[a]; });
root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Why marks are lost'), ks.length ? U.chart.bars({ label: 'Open errors by cause', rows: ks.map(function (k) { return { l: LN.ERR[k].t, v: by[k], go: 'errors-' + k }; }) }) : h('p', { class: 'muted' }, 'There is no open entry in the error notebook.'), ks.length ? h('p', null, LN.ERR[ks[0]].d + ' This is the most frequent cause at present, and the remedy suggested for it is: ' + LN.ERR[ks[0]].fix.toLowerCase() + '.') : null, h('p', null, h('a', { href: '#errors' }, 'Open the error notebook'))));
var c = cal.by, cs = h('section', { class: 'card' }, h('h2', null, 'Does your confidence match your results?'));
if (cal.stated < 20) cs.appendChild(h('p', { class: 'muted' }, 'State how sure you are before checking an answer. The comparison appears after twenty such answers; ' + cal.stated + ' have been given so far.'));
else U.add(cs, [U.chart.bars({ label: 'Accuracy by stated confidence', max: 100, fmt: function (v) { return v + '%'; }, rows: [3, 2, 1].map(function (i) { return { l: LN.CONF[i], s: U.n(c[i].n, 'answer'), v: c[i].p, none: 'None' }; }) }), h('p', null, calText(c))]);
root.appendChild(cs);
var ts = h('section', { class: 'card' }, h('h2', null, 'How time is spent on questions'));
if (tm.n < 10) ts.appendChild(h('p', { class: 'muted' }, 'Timing is analysed after ten answered questions.'));
else {
U.add(ts, [U.meta4([['Average', Math.round(tm.avg) + ' seconds'], ['When correct', Math.round(tm.avgOk) + ' seconds'], ['When incorrect', Math.round(tm.avgNo) + ' seconds'], ['Over 90 seconds', U.pct(tm.slow, tm.n) + '% of answers']]), h('p', null, timeText(tm))]);
var us = Object.keys(tm.units).filter(function (u) { return tm.units[u][0] >= 5; }); if (us.length > 1) ts.appendChild(U.chart.bars({ label: 'Average seconds per question by unit', fmt: function (v) { return v + ' s'; }, ref: 72, rows: J.units.filter(function (u) { return us.indexOf(u.id) >= 0; }).map(function (u) { var x = tm.units[u.id]; return { l: J.unitLabel(u, 1), s: U.n(x[0], 'answer'), v: Math.round(x[1] / x[0]) }; }) }));
if (us.length > 1) ts.appendChild(h('p', { class: 'small muted' }, 'The dashed line marks the 72 seconds that the examination allows for each question on average.'));
}
root.appendChild(ts);
var N = { read: 'Reading notes', notes: 'Writing notes', practice: 'Practice', revise: 'Revision', mock: 'Mock papers', research: 'Research tools', focus: 'Timed study', lab: 'Learning lab', video: 'Lectures' }; for (d in S.log) if (D.diff(d, D.today()) < 60) for (var k in S.log[d].act || {}) act[k] = (act[k] || 0) + S.log[d].act[k];
var ak = Object.keys(act).filter(function (k) { return act[k] >= 1; }).sort(function (a, b) { return act[b] - act[a]; }), pas = (act.read || 0) + (act.video || 0), tot = ak.reduce(function (s, k) { return s + act[k]; }, 0);
if (ak.length) root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Kinds of study'), U.chart.bars({ label: 'Minutes by kind of study', fmt: function (v) { return U.mins(v); }, rows: ak.map(function (k) { return { l: N[k] || k, v: Math.round(act[k]) }; }) }), h('p', null, tot >= 120 ? 'Reading and lectures make up ' + Math.round(pas / tot * 100) + ' per cent of the time recorded.' + (pas / tot > 0.6 ? ' Moving part of it to recall and practice would test what the reading has left behind.' : ' The larger part is active work, in which something has to be retrieved or written.') : 'The balance between reading and active work is described once two hours have been recorded.')));
root.appendChild(calendar());
};
function calText(c) {
var t = [], s = c[3], u = c[2], g = c[1];
if (s.n >= 8) t.push(s.p >= 85 ? 'Answers given with certainty were right ' + s.p + ' per cent of the time, so your sense of what you know can be relied upon.' : 'Answers given with certainty were right only ' + s.p + ' per cent of the time. The difference is made of misconceptions, which are returned to you first because they do not feel like gaps.');
if (g.n >= 8) t.push(g.p > 40 ? 'Guesses succeeded ' + g.p + ' per cent of the time, well above the quarter that chance would give, which suggests that you know more than you credit.' : 'Guesses succeeded ' + g.p + ' per cent of the time, close to chance.');
if (u.n >= 8 && s.n >= 8 && u.p >= s.p) t.push('Unsure answers did no worse than certain ones, so the distinction you draw between them is not yet informative.');
return t.join(' ') || 'A few more answers at each level of confidence are needed for a reliable reading.';
}
function timeText(tm) {
var t = tm.avg > 72 ? 'The average is above the 72 seconds available in the examination, so a full paper would run out of time.' : 'The average lies within the 72 seconds available in the examination.';
if (tm.avgNo > tm.avgOk * 1.25) t += ' Wrong answers take noticeably longer than right ones: when a question is still unresolved after a minute, further time rarely rescues it.'; else if (tm.avgNo < tm.avgOk * 0.8) t += ' Wrong answers are quicker than right ones, which points to haste and not to difficulty.';
if (tm.chg >= 10) t += ' You changed your choice on ' + tm.chg + ' questions, and the final choice was right on ' + tm.chgOk + ' of them.'; return t;
}
function calendar() {
var S = J.S(), t = D.today(), wd = D.parse(t).getDay(), box = h('div', { class: 'weeks16' }), on = 0, past = 0, w, i;
for (w = 15; w >= 0; w--) { var col = h('div', { class: 'col' }); for (i = 0; i < 7; i++) { var off = w * 7 + wd - i, d = D.add(t, -off), l = S.log[d], m = off < 0 ? 0 : J.minutesOn(d), q = l ? l.q : 0, a = off < 0 ? 0 : m || q || (l && (l.cards || l.revised)); if (off >= 0) { past++; if (a) on++; } col.appendChild(h('i', { class: off < 0 ? 'fut' : a ? (m >= 120 || q >= 60 ? 'l3' : m >= 45 || q >= 25 ? 'l2' : 'l1') : '', title: off < 0 ? null : U.date(d) + ': ' + (a ? U.mins(m) + ', ' + U.n(q, 'question') : 'no study recorded') })); } box.appendChild(col); }
return h('section', { class: 'card' }, h('h2', null, 'Sixteen weeks of study'), h('div', { role: 'img', 'aria-label': 'Study was recorded on ' + on + ' of the last ' + past + ' days' }, box), h('p', { class: 'small muted' }, 'Study was recorded on ' + on + ' of the last ' + past + ' days. Columns are weeks beginning on Sunday, and darker squares are fuller days. Days of rest carry no penalty: what matters over months is the weekly rhythm.'));
}
J.V.badges = function (root) {
var S = J.S(), gs = {}, wk = LN.span(28); J.BADGES.forEach(function (b) { (gs[b.g] = gs[b.g] || []).push(b); });
root.appendChild(U.pageHead('Milestones', 'Points reached in your own preparation, with the date on which each was recorded.'));
root.appendChild(U.meta4([['Days in succession', String(S.streak.cur || 0)], ['Longest run', U.n(S.streak.best || 0, 'day')], ['Active days, last 4 weeks', wk.days + ' of 28'], ['Milestones', Object.keys(S.badges).length + ' of ' + J.BADGES.length]]));
root.appendChild(calendar());
Object.keys(gs).forEach(function (g) { root.appendChild(h('section', { class: 'stack' }, h('h2', null, g), U.table(['Milestone', 'What it records', 'Reached'], gs[g].map(function (b) { return [b.t, b.d, S.badges[b.id] ? U.date(S.badges[b.id], { y: 1 }) : 'Not yet']; })))); });
};
})(window.JRF);


(function (J) {
'use strict';
var U = J.UI, h = U.h, D = J.date, LN = J.learner;
function sheet(title, sub) { return [h('div', { class: 'print-head' }, U.brand(), h('div', null, h('b', null, title), h('div', { class: 'small' }, sub || J.BRAND.descriptor))), null]; }
function foot(src) { return h('div', { class: 'print-foot' }, J.BRAND.name + ', ' + J.BRAND.descriptor + '. Content edition ' + J.BRAND.edition + '. Prepared on ' + U.date(D.today(), { y: 1 }) + '. ' + (src || '') + ' ' + J.BRAND.affiliation); }
function printBtn(t) { return h('button', { class: 'btn primary', onclick: function () { U.print(t); } }, 'Print or save as PDF'); }
function unitRows(m) { return J.units.filter(function (u) { return m[u.id]; }).map(function (u) { var x = m[u.id]; return [J.unitLabel(u, 1), x[0], x[1], U.pct(x[1], x[0]) + '%']; }); }
function period(from, to) {
var S = J.S(), t = { q: 0, c: 0, min: 0, cards: 0, rev: 0, days: 0, n: D.diff(from, to) + 1, u: {}, k: {}, learned: [], from: from, to: to }, d;
for (d in S.log) { if (d < from || d > to) continue; var l = S.log[d], u; t.q += l.q || 0; t.c += l.c || 0; t.min += J.minutesOn(d); t.cards += l.cards || 0; t.rev += l.revised || 0; t.learned = t.learned.concat(l.learned || []); if (l.q || l.min || l.cards || l.revised || (l.learned || []).length || l.act) t.days++; for (u in l.u || {}) { var x = t.u[u] || (t.u[u] = [0, 0]); x[0] += l.u[u][0]; x[1] += l.u[u][1]; } for (u in l.types || {}) { var y = t.k[u] || (t.k[u] = [0, 0]); y[0] += l.types[u][0]; y[1] += l.types[u][1]; } }
t.acc = t.q ? U.pct(t.c, t.q) : null; return t;
}
function planned(from, to) { var p = J.planEnsure(), a = 0, b = 0; p.days.forEach(function (d) { if (d.date >= from && d.date <= to) d.tasks.forEach(function (x, i) { a++; if (J.taskDone(d, x, i)) b++; }); }); return [b, a]; }
J.V.reports = function (root, param) {
var S = J.S(), K = [['day', 'Day'], ['week', 'Week'], ['month', 'Month'], ['all', 'Whole record']], tab = K.some(function (k) { return k[0] === param; }) ? param : S.repTab && K.some(function (k) { return k[0] === S.repTab; }) ? S.repTab : 'week', to = S.repTo && S.repTo <= D.today() ? S.repTo : D.today(), first = Object.keys(S.log).sort()[0] || D.today();
var from = tab === 'day' ? to : tab === 'week' ? D.add(to, -6) : tab === 'month' ? D.add(to, -29) : first; if (tab === 'all') to = D.today();
var t = period(from, to), len = t.n, pv = tab === 'all' ? null : period(D.add(from, -len), D.add(from, -1)), span = tab === 'day' ? U.date(to, { wd: 1, y: 1 }) : U.date(from) + ' to ' + U.date(to, { y: 1 });
U.add(root, sheet('Academic progress report', (S.profile.name ? S.profile.name + ', ' : '') + span));
root.appendChild(U.pageHead('Academic progress report', span, h('div', { class: 'row no-print' }, U.seg(K, tab, function (v) { S.repTab = v; S.repTo = ''; J.save(); if (param) U.go('reports'); else U.route(); }, 'Period'), tab !== 'all' ? h('div', { class: 'row' }, h('button', { class: 'btn small', onclick: function () { S.repTo = D.add(to, -len); J.save(); U.route(); } }, 'Earlier'), h('button', { class: 'btn small', disabled: to >= D.today(), onclick: function () { var n = D.add(to, len); S.repTo = n >= D.today() ? '' : n; J.save(); U.route(); } }, 'Later')) : null, printBtn('Progress report ' + to))));
if (!t.q && !t.min && !t.learned.length && !t.cards) { root.appendChild(U.empty('Nothing was recorded in this period', 'Reports are assembled from questions, reading, revision and timed study as they are recorded.', h('a', { class: 'btn', href: '#today' }, 'Go to the dashboard'))); return; }
var row = function (n, a, b) { return pv ? [n, a, b] : [n, a]; }, pl = planned(from, to);
root.appendChild(U.table(pv ? ['Measure', 'This period', 'The period before'] : ['Measure', 'Total'], [
row('Questions attempted', t.q, pv && pv.q), row('Accuracy', t.acc == null ? 'None answered' : t.acc + '%', pv && (pv.acc == null ? 'None answered' : pv.acc + '%')), row('Study recorded', U.mins(t.min), pv && U.mins(pv.min)), row('Days with some study', t.days + ' of ' + t.n, pv && pv.days + ' of ' + pv.n),
row('Topics studied', t.learned.length, pv && pv.learned.length), row('Topics revised', t.rev, pv && pv.rev), row('Cards reviewed', t.cards, pv && pv.cards), row('Planned tasks completed', pl[1] ? pl[0] + ' of ' + pl[1] : 'None planned', pv && (function () { var x = planned(pv.from, pv.to); return x[1] ? x[0] + ' of ' + x[1] : 'None planned'; })())]));
if (tab === 'week' || tab === 'month') root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Questions answered each day'), U.chart.columns({ label: 'Questions answered and correct on each day', points: LN.days(len, to).map(function (x) { return { l: U.date(x.d, { short: 1 }), d: U.date(x.d, { wd: 1 }), a: x.q, b: x.c }; }), names: ['answered', 'correct'] })));
if (tab === 'all') { var wk = [], i, n = Math.min(26, Math.ceil(D.diff(first, D.today()) / 7) + 1); for (i = n - 1; i >= 0; i--) { var e = D.add(D.today(), -7 * i), s = LN.span(7, e); wk.push({ l: U.date(e, { short: 1 }), d: 'Week to ' + U.date(e), v: s.q >= 10 ? s.acc : null }); } if (wk.filter(function (x) { return x.v != null; }).length > 1) root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Accuracy, week by week'), U.chart.line({ label: 'Weekly accuracy', points: wk, max: 100, name: 'correct', x: 'Week', fmt: function (v) { return v + '%'; } }), h('p', { class: 'small muted' }, 'Weeks with fewer than ten answers are left out.'))); }
if (Object.keys(t.u).length) root.appendChild(h('section', { class: 'stack' }, h('h2', null, 'Accuracy by unit'), U.table(['Unit', 'Attempted', 'Correct', 'Accuracy'], unitRows(t.u))));
if (t.learned.length) root.appendChild(h('section', { class: 'stack' }, h('h2', null, 'Topics studied'), h('ul', null, t.learned.filter(function (id) { return J.topic(id); }).map(function (id) { return h('li', null, h('a', { href: '#learn-' + id }, J.topic(id).t)); }))));
var w = LN.weak(4), due = J.dueCounts(), er = LN.errors(true).length;
root.appendChild(h('section', { class: 'stack' }, h('h2', null, 'Recommended intervention'), w.length ? h('p', null, 'The weakest area with enough evidence is ' + w[0].t + ', at ' + w[0].p + ' per cent over ' + w[0].n + ' attempts' + (w.length > 1 ? ', followed by ' + U.list(w.slice(1).map(function (x) { return x.t; })) : '') + '. Read the note first, then answer fifteen questions with rising difficulty.') : h('p', null, 'No area with at least eight attempts falls below 70 per cent, so the plan can be followed as it stands.'), h('p', null, 'At present ' + U.n(due.topics, 'topic') + ', ' + U.n(due.cards, 'card') + ' and ' + U.n(due.questions, 'question') + ' are due for revision, and the error notebook holds ' + U.n(er, 'open entry', 'open entries') + '.')));
root.appendChild(h('div', { class: 'row no-print' }, h('button', { class: 'btn', onclick: function () { U.copy(text(t, span, w)); } }, 'Copy as text for a mentor'), h('a', { class: 'btn', href: '#exports' }, 'Printable booklets')));
root.appendChild(foot('Figures are drawn from the reader\u2019s own record on this device.'));
};
function text(t, span, w) { return [J.BRAND.name + ': academic progress report', span, '', 'Questions attempted: ' + t.q, 'Accuracy: ' + (t.acc == null ? 'none answered' : t.acc + '%'), 'Study recorded: ' + U.mins(t.min), 'Days with some study: ' + t.days + ' of ' + t.n, 'Topics studied: ' + t.learned.length, 'Topics revised: ' + t.rev, w.length ? 'Weakest areas: ' + w.map(function (x) { return x.t + ' (' + x.p + '%)'; }).join('; ') : ''].filter(function (x, i) { return x || i === 2; }).join('\n'); }
var KIND = {
notes: { t: 'Unit notes', d: 'The essays, chronologies and bibliographies of one unit.', by: 'unit' },
revision: { t: 'Revision sheet', d: 'Main points, dates and memory aids of one unit on a few pages.', by: 'unit' },
topic: { t: 'Topic note', d: 'One topic with its chronology, traps and sources.', by: 'topic' },
historiography: { t: 'Historiography summary', d: 'The debates and interpretations recorded for the syllabus.' },
errors: { t: 'Error notebook', d: 'Open entries with the correct answer, the cause and your note.' },
mock: { t: 'Mock examination report', d: 'Marks, timing and errors of one paper.', by: 'mock' },
plan: { t: 'Study schedule', d: 'The coming four weeks of your plan.' },
bibliography: { t: 'Bibliography', d: 'Every source in the library, arranged by collection.' },
formula: { t: 'Your notes and highlights', d: 'Everything you have written or marked in the topic notes.' }
};
J.V.exports = function (root, param) {
var p = String(param || ''), k = p.split('-')[0], arg = p.slice(k.length + 1), S = J.S();
if (KIND[k] && (!KIND[k].by || arg !== '')) return make(root, k, arg);
root.appendChild(U.pageHead('Printable booklets', 'Each booklet opens as a page that can be printed or saved as a PDF from the print window. It carries the content edition, its sources and page numbers.'));
root.appendChild(h('ul', { class: 'linklist exportlist' }, Object.keys(KIND).map(function (k) {
var x = KIND[k], sel = null, L = x.by === 'unit' ? J.units.filter(function (u) { return J.unitTopics(u.id).length; }).map(function (u) { return [u.id, J.unitLabel(u, 1)]; }) : x.by === 'topic' ? J.topics.map(function (t) { return [t.id, t.t]; }) : x.by === 'mock' ? S.mocks.map(function (m, i) { var z = m.marks == null ? [m.score * 2, m.total * 2] : [m.marks, m.max]; return [i, (m.t ? m.t + ', ' : '') + U.date(m.day, { y: 1 }) + ', ' + z[0] + ' of ' + z[1] + ' marks']; }).reverse() : null;
if (L) sel = h('select', { class: 'input', 'aria-label': x.t }, L.map(function (o) { return h('option', { value: String(o[0]) }, o[1]); }));
return h('li', null, h('div', null, h('b', null, x.t), h('div', { class: 'small muted' }, x.by === 'mock' && !L.length ? 'No mock paper has been taken yet.' : x.d)), h('div', { class: 'row exportpick' }, L && L.length ? sel : null, h('button', { class: 'btn small', disabled: L && !L.length, onclick: function () { U.go('exports-' + k + (L ? '-' + sel.value : '')); } }, 'Open')));
})));
root.appendChild(h('p', { class: 'small muted' }, 'For a complete copy of your record, which can be restored on another device, use the backup in ', h('a', { href: '#account' }, 'Account'), '.'));
};
function make(root, k, arg) {
var x = KIND[k], S = J.S(), u = J.unit(arg), t = J.topic(arg), box = h('div', { class: 'stack loose booklet' }), title = x.t + (u ? ': ' + J.unitLabel(u, 1) : t ? ': ' + t.t : '');
U.crumbs([['Printable booklets', 'exports'], [title]]);
U.add(root, sheet(title)); root.appendChild(U.pageHead(title, null, h('div', { class: 'row no-print' }, printBtn(title), h('a', { class: 'btn', href: '#exports' }, 'All booklets')))); root.appendChild(box);
var fin = function (src) { root.appendChild(foot(src)); };
if (k === 'plan') { var td = D.today(), days = J.planEnsure().days.filter(function (d) { var n = D.diff(td, d.date); return n >= 0 && n < 28; }); box.appendChild(days.length ? U.table(['Day', 'Work', 'Time'], days.map(function (d) { return [U.date(d.date, { wd: 1, short: 1 }), h('ul', { class: 'flatlist' }, d.tasks.map(function (z) { return h('li', null, J.taskLabel(z)); })), U.mins(d.tasks.reduce(function (n, z) { return n + J.taskMinutes(z); }, 0))]; })) : h('p', null, 'The plan has no remaining days.')); fin('The schedule is recalculated when the examination date or the hours available change.'); return; }
if (k === 'errors') { U.later(box, ['topics', 'bank'], function (b) { b.innerHTML = ''; var ids = LN.errors(true).filter(function (id) { return J.G.get(id); }); if (!ids.length) { b.appendChild(h('p', null, 'There is no open entry.')); return; } b.appendChild(h('p', null, U.n(ids.length, 'open entry', 'open entries') + (ids.length > 150 ? ', of which the 150 most recent are printed.' : '.'))); ids.slice(0, 150).forEach(function (id, i) { var q = J.G.get(id), e = S.err[id], w = J.why(q); b.appendChild(h('div', { class: 'errline' }, h('p', { class: 'pre' }, h('b', null, i + 1 + '. '), q.q), h('p', null, h('b', null, 'Answer: '), q.a == null ? 'no key' : q.o[q.a]), w && w.ex ? h('p', { class: 'small' }, U.plain(w.ex)) : null, h('p', { class: 'small muted' }, J.unitLabel(q.u, 1) + '. ' + (LN.ERR[e.t] || LN.ERR.fact).t + (e.by === 'reader' ? '' : ' (inferred)') + '.' + (e.note ? ' Note: ' + e.note : '')))); }); }); fin(); return; }
if (k === 'mock') { U.later(box, ['topics', 'bank', 'practice'], function (b) { b.innerHTML = ''; var m = S.mocks[+arg]; if (!m) { b.appendChild(h('p', null, 'This paper is no longer stored.')); return; } if (!m.d) { b.appendChild(U.table(['Measure', 'Result'], [['Date', U.date(m.day, { y: 1 })], ['Marks', J.mockMarks(m).join(' of ')], ['Time', U.mins(m.min)]])); return; } J.mockAnalysis(b, { ids: m.d.ids, ans: m.d.ans, sec: m.d.sec, chg: m.d.chg || [], marked: m.d.marked || {}, conf: [], title: J.mockTitle(m), mock: m.kind || 'full', paper: m.paper, ev: m.ev, mk: m.mk, neg: m.neg, mode: 'test', k: +arg, done: true, used: m.min * 60 }, J.QZ.summary({ ids: m.d.ids, ans: m.d.ans, sec: m.d.sec, chg: m.d.chg || [], marked: {}, conf: [], ev: m.ev, mk: m.mk, neg: m.neg })); }); fin(S.mocks[+arg] && S.mocks[+arg].paper ? 'A past question paper, reproduced for practice.' : 'A practice paper assembled by the platform; not an official examination.'); return; }
if (k === 'formula') { U.later(box, ['topics'], function (b) { b.innerHTML = ''; var any = 0; J.topics.forEach(function (t) { var n = S.notes[t.id], hl = S.hl[t.id] || {}, l = []; Object.keys(hl).forEach(function (p) { (hl[p] || []).forEach(function (z) { l.push(z); }); }); if (!n && !l.length) return; any++; U.add(b, [h('h2', null, t.t), n ? h('p', { class: 'pre' }, n) : null, l.length ? h('ul', null, l.map(function (z) { return h('li', null, z.q || z.x || '', z.n ? h('span', { class: 'muted' }, ' Note: ' + z.n) : null); })) : null]); }); if (!any) b.appendChild(h('p', null, 'No note or highlight has been made yet. Select a passage in a topic note to mark it.')); }); fin(); return; }
if (k === 'historiography') { U.later(box, ['research'], function (b) { b.innerHTML = ''; (J.DEBATES || []).forEach(function (d) { U.add(b, [h('h2', null, d.t), h('p', null, U.plain(d.intro)), U.table(['Historian', 'Work', 'Interpretation'], d.pos.map(function (z) { return [z.n, z.w + (z.y ? ' (' + z.y + ')' : ''), U.plain(z.claim)]; })), d.open ? h('p', null, U.plain(d.open)) : null]); }); }); fin('Interpretations are summarised from the works named; consult the works themselves before quoting.'); return; }
if (k === 'bibliography') { U.later(box, ['research'], function (b) { b.innerHTML = ''; J.LIBCATS.forEach(function (c) { var l = J.LIB.filter(function (r) { return J.inCollection(r, c.id); }).sort(function (x, y) { return (x.author || x.title) < (y.author || y.title) ? -1 : 1; }); if (l.length) U.add(b, [h('h2', null, c.t), h('ul', { class: 'biblio' }, l.map(function (r) { return h('li', null, U.cite(r)); }))]); }); }); fin(); return; }
var ts = t ? [t.id] : J.unitTopics(arg).map(function (z) { return z.id; }), uid = t ? t.u : arg; if (!ts.length) { box.appendChild(h('p', null, 'This booklet is not available.')); return; }
var need = ['topics', 'notes-' + uid.toLowerCase().replace(/^p\d+$/, 'p1')]; if (k !== 'revision') need.push('research');
U.later(box, need, function (b) {
b.innerHTML = ''; if (!t && u) b.appendChild(h('p', { class: 'lead' }, u.syl)); var refs = [];
ts.forEach(function (id) {
var T = J.topic(id), n = J.NOTES && J.NOTES[id], a = h('section', { class: 'prose booktopic' }, h('h2', null, T.t));
if (k === 'revision') { if (n && n.sum) a.appendChild(U.mdEl('p', n.sum)); a.appendChild(h('ul', { class: 'plist' }, (T.p || []).map(function (z) { return U.mdEl('li', z); }))); (T.m || []).forEach(function (z) { a.appendChild(h('p', null, h('b', null, z[0] + ': '), U.plain(z[1]))); }); }
else {
if (n) { a.appendChild(U.mdEl('p', n.sc)); n.s.forEach(function (z) { a.appendChild(h('h3', null, z[0])); z.slice(1).forEach(function (q) { a.appendChild(U.mdEl('p', renum(q, n.refs))); }); });
if (n.ch && n.ch.length) { a.appendChild(h('h3', null, 'Chronology')); a.appendChild(U.table(['Date', 'Event'], n.ch)); }
[['hb', 'Historiography'], ['src', 'Sources'], ['tr', 'Points often confused']].forEach(function (z) { if (n[z[0]] && n[z[0]].length) { a.appendChild(h('h3', null, z[1])); n[z[0]].forEach(function (q) { a.appendChild(U.mdEl('p', renum(q, n.refs))); }); } }); if (n.sum) { a.appendChild(h('h3', null, 'Summary')); a.appendChild(U.mdEl('p', renum(n.sum, n.refs))); } }
a.appendChild(h('h3', null, 'Main points')); a.appendChild(h('ul', { class: 'plist' }, (T.p || []).map(function (z) { return U.mdEl('li', z); })));
}
b.appendChild(a);
});
if (refs.length) { b.appendChild(h('h2', null, 'Bibliography')); b.appendChild(h('ol', { class: 'biblio' }, refs.map(function (r) { return h('li', null, U.cite(U.sourceOf(r))); }))); }
function renum(s, r) { return String(s).replace(/\[(\d+)\]/g, function (_, i) { var id = r && r[i - 1]; if (!id) return ''; var at = refs.indexOf(id); if (at < 0) at = refs.push(id) - 1; return ' [' + (at + 1) + ']'; }).replace(/\s+\[/g, ' ['); }
});
fin('Notes have passed automated checks and await academic review.');
}
})(window.JRF);
