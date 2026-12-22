/* Charts: thin marks, one axis, a tooltip on pointer and keyboard focus, and the same figures as a table underneath. */
(function (J) {
  'use strict';
  var U = J.UI, h = U.h, C = {}; if (U.chart) return; U.chart = C;
  var NS = 'http://www.w3.org/2000/svg';
  function s(tag, at, kids) { var e = document.createElementNS(NS, tag); for (var k in at || {}) if (at[k] != null) e.setAttribute(k, at[k]); (kids || []).forEach(function (c) { if (c) e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); }); return e; }
  function ticks(max) { var p = Math.pow(10, Math.floor(Math.log(max || 1) / Math.LN10)), n = (max || 1) / p, st = (n <= 1 ? .25 : n <= 2 ? .5 : n <= 5 ? 1 : 2) * p; if (st < 1 && max > 1) st = 1; var out = []; for (var v = 0; v < max + st * .999; v += st) out.push(Math.round(v * 100) / 100); return out; }
  /* A figure draws itself at the width it is given, so that labels keep their size on a phone */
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

  /* One series over time. o: { points: [{ l, v, d }], fmt, name, min, max, ref: { v, t } } */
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

  /* Totals with the part that counts inside them, for example questions answered and answered correctly */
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

  /* Ranked or ordered bars in ordinary markup: label, bar and one number. rows: [{ l, v, s, go, none }] */
  C.bars = function (o) {
    var max = o.max || Math.max.apply(null, o.rows.map(function (r) { return r.v || 0; }).concat([1])), fmt = o.fmt || String;
    return h('ul', { class: 'hbars', 'aria-label': o.label }, o.rows.map(function (r) {
      var inner = [h('span', { class: 'l' }, r.l, r.s ? h('small', null, r.s) : null), h('span', { class: 't', 'aria-hidden': 'true' }, r.v == null ? null : h('i', { class: r.cls || '', style: { width: Math.max(0, Math.min(100, r.v / max * 100)) + '%' } }), o.ref != null ? h('u', { style: { left: o.ref / max * 100 + '%' } }) : null), h('b', null, r.v == null ? r.none || 'No data' : fmt(r.v))];
      return h('li', null, r.go ? h('a', { href: '#' + r.go }, inner) : r.run ? h('button', { onclick: r.run }, inner) : h('div', null, inner));
    }));
  };
})(window.JRF);
