/* Map explorer: political and economic geography stage by stage. One component draws every map (J.stageMap); the five
   modes use it with or without its names. All outlines are schematic and are described as such on every screen. */
(function (J) {
  'use strict';
  var U = J.UI, h = U.h, MEM = J.mem, T = MEM.T, K = J.MAPKIT, NS = 'http://www.w3.org/2000/svg', FL = ['anc', 'med', 'mod', 'wor'], n0 = 0, STATE = ['maurya', 'gupta', 'chola', 'sultanate', 'vijayanagara', 'mughal', 'maratha', 'company'];   // series that show the territory of one state
  var MK = { b: ['x', 'var(--bad)', 'Battle or rising'], c: ['s', 'var(--ink)', 'Capital'], p: ['r', 'var(--accent)', 'Port'], x: ['c', 'var(--muted)', 'Other place'] };
  function setOf(id) { return J.STAGES.filter(function (s) { return s.id === id; })[0]; }
  function own(st) { return st.z.filter(function (z) { return z[1] === 'm' && z[3]; }); }
  function calm() { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); }

  /* ---------- outlines ---------- */
  function area(p) { var a = 0; p.forEach(function (q, i) { var r = p[(i + 1) % p.length]; a += q[0] * r[1] - r[0] * q[1]; }); return a / 2; }
  /* the same outline with a fixed number of points at equal distances, so that two outlines can be turned into each other */
  function resample(p, n) {
    if (area(p) < 0) p = p.slice().reverse(); var len = [0], i, tot, out = [], k = 0; for (i = 1; i <= p.length; i++) len.push(len[i - 1] + Math.hypot(p[i % p.length][0] - p[i - 1][0], p[i % p.length][1] - p[i - 1][1])); tot = len[p.length];
    for (i = 0; i < n; i++) { var d = tot * i / n; while (len[k + 1] < d) k++; var t = (d - len[k]) / (len[k + 1] - len[k] || 1), a = p[k], b = p[(k + 1) % p.length]; out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); }
    return out;
  }
  function align(a, b) { var n = a.length, best = 0, bd = Infinity; for (var s = 0; s < n; s++) { var d = 0; for (var i = 0; i < n; i += 4) { var q = b[(i + s) % n]; d += (a[i][0] - q[0]) * (a[i][0] - q[0]) + (a[i][1] - q[1]) * (a[i][1] - q[1]); } if (d < bd) { bd = d; best = s; } } return b.map(function (x, i) { return b[(i + best) % n]; }); }
  function inside(p, x, y) { var c = false; for (var i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; }
  /* share of the common area in the whole area of two stages: 1 means the same extent */
  function overlap(a, b) {
    var A = own(a).map(function (z) { return z[3]; }), B = own(b).map(function (z) { return z[3]; }), i = 0, u = 0; if (!A.length || !B.length) return 0;
    for (var x = 60; x < 98; x += .7) for (var y = 5; y < 38; y += .7) { var p = A.some(function (q) { return inside(q, x, y); }), r = B.some(function (q) { return inside(q, x, y); }); if (p && r) i++; if (p || r) u++; }
    return u ? i / u : 0;
  }

  /* ---------- the map ----------
     o: { i first stage, names 1|0, only 1 = the outline of the subject alone, marks [{ n, at, l }] unnamed marks to choose from, pick(k), before 1 = show the earlier extent }
     returns { el, show(i, animate), names(on), mark(k, class), stage() } */
  J.stageMap = function (s, o) {
    o = o || {}; var id = 'ml' + (++n0), i = o.i || 0, names = o.names !== 0, tw = null, svg = document.createElementNS(NS, 'svg'), pins = h('div', { class: 'smap-pins' }), el = h('div', { class: 'smap f-' + s.f + (o.cls ? ' ' + o.cls : '') }, svg, pins), state = {};
    svg.setAttribute('role', 'img'); var vw = (s.v[1] - s.v[0]) * .93 / (s.v[3] - s.v[2]); if (vw > 1.5) el.style.aspectRatio = vw.toFixed(3);
    var land = J.outline.map(function (p) { return '<path d="M' + p.map(function (q) { return K.px(q[0]).toFixed(2) + ' ' + K.py(q[1]).toFixed(2); }).join('L') + 'Z"/>'; }).join('');
    var rivers = Object.keys(J.rivers).map(function (n) { return 'M' + J.rivers[n].map(function (q) { return K.px(q[1]).toFixed(2) + ' ' + K.py(q[0]).toFixed(2); }).join('L'); }).join('');
    function box() { var v = s.s[i].v || s.v, r = el.getBoundingClientRect(), W = r.width || 640, H = r.height || W * .75, b = { x: K.px(v[0]), y: K.py(v[3]), w: K.px(v[1]) - K.px(v[0]), h: v[3] - v[2] }, A = W / H; if (A > b.w / b.h) { var w = b.h * A; b.x -= (w - b.w) / 2; b.w = w; } else { var hh = b.w / A; b.y -= (hh - b.h) / 2; b.h = hh; } var X0 = K.px(36), X1 = K.px(122), Y0 = K.py(52), Y1 = K.py(-8); if (b.w <= X1 - X0) b.x = Math.min(Math.max(b.x, X0), X1 - b.w); if (b.h <= Y1 - Y0) b.y = Math.min(Math.max(b.y, Y0), Y1 - b.h); b.u = b.w / W; return b; }
    function say() { var st = s.s[i], m = own(st).map(function (z) { return z[0]; }); return o.only ? 'An outline to be identified' : !names ? 'Map without names, to be identified' : s.t + ', ' + st.w + '. ' + (m.length ? 'Shaded: ' + U.list(m) + '. ' : '') + (st.k.length ? 'Marked: ' + U.list(st.k.map(function (k) { return k[0]; })) + '.' : ''); }
    function draw(shapes) {
      if (!el.isConnected && !o.size) return; var st = s.s[i], b = box(), u = b.u, fs = Math.max(12, Math.min(15, b.w / u / 52)) * u, r = (o.cls === 'mthumb' ? 3.2 : 5) * u, out = '', taken = [], Z = o.only ? own(st) : st.z, prev = o.before && i > 0 && !o.only ? own(s.s[i - 1]) : [];
      out += '<defs><clipPath id="' + id + '">' + land + '</clipPath><pattern id="' + id + 'h" width="' + 6 * u + '" height="' + 6 * u + '" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="' + 6 * u + '" height="' + 6 * u + '" fill="var(--surface)"/><rect width="' + 2 * u + '" height="' + 6 * u + '" fill="var(--fc)" opacity=".75"/></pattern><marker id="' + id + 'a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4.4" markerHeight="4.4" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--bad)"/></marker></defs><g class="map-land">' + land + '</g><g clip-path="url(#' + id + ')">';
      Z.forEach(function (z) { if (z[1] === 'o' && z[3]) out += '<path class="z-o" d="' + K.blob(z[3]) + '" stroke-width="' + u + '"/>'; });
      (shapes || own(st).map(function (z) { return z[3]; })).forEach(function (p) { out += '<path class="z-m" d="' + K.blob(p) + '" stroke-width="' + 2 * u + '"/>'; });
      Z.forEach(function (z) { if (z[1] === 'a' && z[3]) out += '<path class="z-a" d="' + K.blob(z[3]) + '" fill="url(#' + id + 'h)" stroke-width="' + 1.4 * u + '"/>'; });
      prev.forEach(function (z) { out += '<path class="z-p" d="' + K.blob(z[3]) + '" stroke-width="' + 2.2 * u + '" stroke-dasharray="' + 6 * u + ' ' + 5 * u + '"/>'; });
      out += '</g><path class="map-river" stroke-width="' + 1.1 * u + '" d="' + rivers + '"/>';
      if (!o.only && !o.marks) (st.r || []).forEach(function (p) { out += '<path class="map-track" d="M' + p.map(function (q) { return K.px(q[0]).toFixed(2) + ' ' + K.py(q[1]).toFixed(2); }).join('L') + '" stroke-width="' + 2.6 * u + '" stroke-dasharray="' + 7 * u + ' ' + 4 * u + '"' + (s.sea ? '' : ' marker-end="url(#' + id + 'a)"') + '/>'; });
      function fits(q) { return q[0] > b.x && q[2] < b.x + b.w && q[1] > b.y && q[3] < b.y + b.h && !taken.some(function (k) { return q[0] < k[2] && q[2] > k[0] && q[1] < k[3] && q[3] > k[1]; }); }
      function text(x, y, lines, cls, anchor, f) { lines.forEach(function (t, k) { out += '<text class="map-label ' + cls + '" text-anchor="' + anchor + '" style="font-size:' + f.toFixed(3) + 'px;stroke-width:' + (f * .26).toFixed(3) + 'px" x="' + x.toFixed(2) + '" y="' + (y + f * .35 + (k - (lines.length - 1) / 2) * f * 1.12).toFixed(2) + '">' + U.esc(t) + '</text>'; }); }
      if (!o.only && !o.marks) {
        st.k.forEach(function (k) { var x = K.px(k[1]), y = K.py(k[2]); if (x < b.x || x > b.x + b.w || y < b.y || y > b.y + b.h) return; taken.push([x - r * 1.3, y - r * 1.3, x + r * 1.3, y + r * 1.3]); });
        if (names) {
          st.k.forEach(function (k) {
            var x = K.px(k[1]), y = K.py(k[2]), w = k[0].length * fs * .54, d = r * 1.8, C = [['start', x + d, y], ['end', x - d, y], ['middle', x, y - fs * 1.05], ['middle', x, y + fs * 1.05], ['start', x + d, y - fs * .8], ['start', x + d, y + fs * .8], ['end', x - d, y - fs * .8], ['end', x - d, y + fs * .8]], hit = null;
            C.some(function (c) { var x0 = c[0] === 'start' ? c[1] : c[0] === 'end' ? c[1] - w : c[1] - w / 2, q = [x0, c[2] - fs * .55, x0 + w, c[2] + fs * .55]; if (!fits(q)) return false; taken.push(q); hit = c; return true; });
            if (!hit) [[2.6, -1.6], [2.6, 1.6], [-2.6, -1.6], [-2.6, 1.6], [1.2, -2.6], [1.2, 2.6], [-1.2, -2.6], [-1.2, 2.6], [3.4, -2.8], [3.4, 2.8], [-3.4, -2.8], [-3.4, 2.8]].some(function (c) { var an = c[0] > 0 ? 'start' : 'end', cx = x + c[0] * fs, cy = y + c[1] * fs, x0 = c[0] > 0 ? cx : cx - w, q = [x0, cy - fs * .55, x0 + w, cy + fs * .55]; if (!fits(q)) return false; taken.push(q); hit = [an, cx, cy]; out += '<path class="z-lead" d="M' + x + ' ' + y + 'L' + (cx - (c[0] > 0 ? 1 : -1) * fs * .25) + ' ' + cy + '" stroke-width="' + 1.2 * u + '"/>'; return true; });
            if (hit) text(hit[1], hit[2], [k[0]], 'stop2', hit[0], fs);
          });
          Z.filter(function (z) { return z[1] === 'm'; }).forEach(function (z) { zone(z, 1); });
          Z.filter(function (z) { return z[1] !== 'm'; }).forEach(function (z) { zone(z, 0); });
        }
        st.k.forEach(function (k) { var m = MK[k[3]]; out += K.shape(m[0], K.px(k[1]), K.py(k[2]), r, m[1]); });
      }
      function zone(z, must) {
        var f = fs * (must ? 1.12 : .98), ws = z[0].split(' '), L = [z[0]]; if (z[0].length > 13 && ws.length > 1) { var best = 1, bd = 99; for (var k = 1; k < ws.length; k++) { var df = Math.abs(ws.slice(0, k).join(' ').length - ws.slice(k).join(' ').length); if (df < bd) { bd = df; best = k; } } L = [ws.slice(0, best).join(' '), ws.slice(best).join(' ')]; }
        var w = Math.max.apply(null, L.map(function (t) { return t.length; })) * f * .57, hh = L.length * f * .62, x = K.px(z[2][0]), y = K.py(z[2][1]), ok = [[0, 0], [0, -1.3], [0, 1.3], [1.6, 0], [-1.6, 0], [1.6, 1.3], [-1.6, 1.3], [1.6, -1.3], [-1.6, -1.3], [0, -2.5], [0, 2.5], [3.2, 0], [-3.2, 0], [3.2, 2], [-3.2, 2], [3.2, -2], [-3.2, -2], [0, -3.8], [0, 3.8]].some(function (d) { var cx = Math.min(Math.max(x + d[0] * f, b.x + w / 2 + f * .3), b.x + b.w - w / 2 - f * .3), cy = y + d[1] * f, q = [cx - w / 2, cy - hh, cx + w / 2, cy + hh]; if (Math.abs(cx - x) > w * .6 + f * 3.4 || !fits(q)) return false; taken.push(q); text(cx, cy, L, z[1] === 'm' ? 'zm' : 'zo', 'middle', f); return true; });
        if (!ok && must) { taken.push([x - w / 2, y - hh, x + w / 2, y + hh]); text(x, y, L, 'zm', 'middle', f); }
      }
      svg.innerHTML = out; svg.setAttribute('viewBox', [b.x, b.y, b.w, b.h].map(function (v) { return v.toFixed(3); }).join(' ')); svg.setAttribute('aria-label', say());
      if (o.marks) { if (!pins.children.length) o.marks.forEach(function (m, k) { pins.appendChild(o.pick ? h('button', { type: 'button', class: 'mpin', 'aria-label': 'Mark ' + m.l, onclick: function () { o.pick(k); } }, m.l) : h('span', { class: 'mpin still', role: 'img', 'aria-label': 'Mark ' + m.l }, m.l)); }); o.marks.forEach(function (m, k) { var c = pins.children[k].style; c.left = ((K.px(m.at[0]) - b.x) / b.w * 100).toFixed(2) + '%'; c.top = ((K.py(m.at[1]) - b.y) / b.h * 100).toFixed(2) + '%'; }); }
    }
    function morph(from, to) {
      cancelAnimationFrame(tw); var A = from.slice().sort(big), B = to.slice().sort(big), P = B.map(function (b, k) { var a = A[k] ? resample(A[k], 72) : null, q = resample(b, 72); if (!a) { var c = [0, 1].map(function (d) { return b.reduce(function (n, x) { return n + x[d]; }, 0) / b.length; }); a = q.map(function (x) { return [c[0] + (x[0] - c[0]) * .1, c[1] + (x[1] - c[1]) * .1]; }); return [a, q]; } return [a, align(a, q)]; }), t0 = null;
      function big(a, b) { return Math.abs(area(b)) - Math.abs(area(a)); }
      function step(t) { if (!el.isConnected) return; if (t0 === null) t0 = t; var x = Math.min(1, (t - t0) / 720), e = x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; draw(x < 1 ? P.map(function (p) { return p[0].map(function (a, k) { return [a[0] + (p[1][k][0] - a[0]) * e, a[1] + (p[1][k][1] - a[1]) * e]; }); }) : null); if (x < 1) tw = requestAnimationFrame(step); }
      tw = requestAnimationFrame(step);
    }
    var ro = window.ResizeObserver ? new ResizeObserver(function () { draw(); }) : null; if (ro) ro.observe(el); requestAnimationFrame(function () { draw(); });
    return { el: el, stage: function () { return i; }, names: function (v) { names = !!v; draw(); },
      show: function (k, anim) { var a = own(s.s[i]).map(function (z) { return z[3]; }), b = own(s.s[k]).map(function (z) { return z[3]; }), same = String(s.s[i].v || s.v) === String(s.s[k].v || s.v); i = k; if (anim && a.length && b.length && same && !calm()) morph(a, b); else { cancelAnimationFrame(tw); draw(); } },
      mark: function (k, c) { if (pins.children[k]) pins.children[k].classList.add(c); }, freeze: function () { [].forEach.call(pins.children, function (p) { p.disabled = true; }); } };
  };
  J.stageOf = function (ref) { var a = String(ref).split('.'), s = setOf(a[0]); return s && s.s[+a[1]] ? { s: s, i: +a[1], st: s.s[+a[1]] } : null; };
  function legend(s, st) {
    var has = function (k) { return st.z.some(function (z) { return z[1] === k; }); }, kinds = {}; st.k.forEach(function (k) { kinds[k[3]] = 1; }); var main = own(st).length;
    return h('ul', { class: 'smap-leg f-' + s.f, 'aria-label': 'Legend' }, [main ? li('lm', main > 1 ? 'Subject of the map' : own(st)[0][0]) : null, st.z.some(function (z) { return z[1] === 'a' && z[3]; }) ? li('la', 'Dependent or allied') : null, st.z.some(function (z) { return z[1] === 'o' && z[3]; }) ? li('lo', 'Other powers') : null, st.r ? li('lr', s.sea ? 'Sea route' : 'Route') : null].concat(Object.keys(MK).filter(function (k) { return kinds[k]; }).map(function (k) { var i = h('span', { class: 'lgm', 'aria-hidden': 'true' }); i.innerHTML = '<svg width="16" height="16" viewBox="0 0 16 16">' + K.shape(MK[k][0], 8, 8, 5, MK[k][1]) + '</svg>'; return h('li', null, i, MK[k][2]); })).filter(Boolean));
    function li(c, t) { return h('li', null, h('i', { class: c, 'aria-hidden': 'true' }), t); }
  }
  J.stageLegend = legend;
  var NOTE = 'The outlines are schematic. They show areas of influence, and no modern border is drawn.';

  /* ---------- choosing a series ---------- */
  function series(F, cur, list) { return h('label', { class: 'field' }, 'Map series', (function () { var e = h('select', { class: 'input', onchange: function () { F.go(e.value); } }, (list || J.STAGES).map(function (s) { return h('option', { value: s.id, selected: s === cur ? true : null }, s.t); })); return e; })()); }
  function directory(F) {
    var box = h('div', { class: 'stack loose' });
    function draw() { var f = U.curField(FL); box.innerHTML = ''; J.FIELDS.filter(function (x) { return FL.indexOf(x.id) >= 0 && (!f || f === x.id); }).forEach(function (x) { var l = J.STAGES.filter(function (s) { return s.f === x.id; }); if (l.length) box.appendChild(h('section', { class: 'stack f-' + x.id }, h('h2', { class: 'fh' }, U.icon(x.ic, 24), x.long), h('ul', { class: 'msets' }, l.map(function (s) { var big = s.s.map(function (st, k) { return [k, own(st).reduce(function (n, z) { return n + Math.abs(area(z[3])); }, 0)]; }).sort(function (a, b) { return b[1] - a[1]; })[0][0], m = J.stageMap(s, { i: big, names: 0, cls: 'mthumb' }); m.el.setAttribute('aria-hidden', 'true'); return h('li', null, h('a', { href: '#map-explorer-explore-' + s.id }, m.el, h('b', null, s.t)), h('span', { class: 'small muted' }, (function () { var k = s.s.filter(function (x, i) { return MEM.state('st:' + s.id + '.' + i) !== 'fresh'; }).length; return U.n(s.s.length, 'stage') + (k ? ', ' + k + ' tried' : ''); })())); })))); }); }
    U.add(F.box, [U.fieldBar(FL, draw), box, h('p', { class: 'small muted' }, NOTE)]); draw();
  }

  /* ---------- explore ---------- */
  function explore(F) {
    var a = /^([a-z]+)(?:-(\d+))?$/.exec(F.arg || ''), s = a && setOf(a[1]); if (!s) { directory(F); return; }
    var i = a[2] ? Math.min(s.s.length - 1, +a[2] - 1) : 0, map = J.stageMap(s, { i: i, before: 1 }), play = null, y0 = s.s[0].y, y1 = s.s[s.s.length - 1].y, fine = y1 - y0 < 5 ? .01 : 1, panel = h('div', { class: 'smap-panel f-' + s.f, 'aria-live': 'polite' }), leg = h('div'), below = h('div', { class: 'stack' }), now = h('p', { class: 'small muted smap-now' });
    var range = h('input', { type: 'range', min: String(y0), max: String(y1), step: String(fine), value: String(s.s[i].y), 'aria-label': 'Date', oninput: function () { var y = +range.value, k = 0; s.s.forEach(function (st, n) { if (st.y <= y + 1e-6) k = n; }); stop(); if (k !== i) to(k, 1, 1); else hint(); }, onchange: function () { range.value = String(s.s[i].y); hint(); }, onkeydown: function (e) { var d = /^(ArrowRight|ArrowUp)$/.test(e.key) ? 1 : /^(ArrowLeft|ArrowDown)$/.test(e.key) ? -1 : 0; if (d) { e.preventDefault(); stop(); to(i + d); } } });
    var ticks = h('div', { class: 'smap-ticks', 'aria-hidden': 'true' }, s.s.map(function (st) { return h('i', { style: { left: (y1 > y0 ? (st.y - y0) / (y1 - y0) * 100 : 0).toFixed(2) + '%' } }); }));
    var chips = h('div', { class: 'smap-dates', role: 'group', 'aria-label': 'Stages' }, s.s.map(function (st, k) { return h('button', { type: 'button', onclick: function () { stop(); to(k); } }, st.w); }));
    var prev = h('button', { class: 'btn', onclick: function () { stop(); to(i - 1); } }, U.icon('arrowL', 18), 'Previous'), next = h('button', { class: 'btn', onclick: function () { stop(); to(i + 1); } }, 'Next', U.icon('arrowR', 18)), pb = h('button', { class: 'btn primary', onclick: function () { if (play) stop(); else start(); } });
    F.root.querySelector('.vs-note').classList.add('only-wide'); U.add(F.box, [h('div', { class: 'row between filters' }, series(F, s), h('a', { class: 'linkish', href: '#map-explorer-explore' }, 'All map series')), h('div', { class: 'smap-head f-' + s.f }, h('h2', { class: 'visually-hidden' }, s.t), h('p', null, s.d)),
      h('div', { class: 'smap-wrap' }, h('div', { class: 'smap-col' }, map.el, h('div', { class: 'smap-time f-' + s.f }, h('div', { class: 'smap-range' }, ticks, range), chips, now, h('div', { class: 'row' }, prev, pb, next)), leg), panel), below, h('p', { class: 'small muted' }, NOTE)]);
    function hint() { var y = +range.value, st = s.s[i], nx = s.s[i + 1]; now.textContent = Math.abs(y - st.y) < fine ? '' : 'The map shows the last documented stage before this point, ' + st.w + '.' + (nx ? ' The next stage is ' + nx.w + '.' : ''); }
    function pbl() { pb.innerHTML = ''; U.add(pb, [U.icon(play ? 'pause' : 'play', 18), play ? 'Pause' : 'Play']); }
    function start() { if (i === s.s.length - 1) to(0); play = setInterval(function () { if (!map.el.isConnected) { clearInterval(play); return; } if (i >= s.s.length - 1) { stop(); return; } to(i + 1); if (i === s.s.length - 1) stop(); }, 3400); pbl(); }
    function stop() { if (play) { clearInterval(play); play = null; pbl(); } }
    function to(k, anim, drag) { if (k < 0 || k >= s.s.length) return; i = k; map.show(k, 1); if (!drag) range.value = String(s.s[k].y); fill(); }
    function fill() {
      var st = s.s[i], ref = s.id + '.' + i; range.setAttribute('aria-valuetext', st.w + ', ' + st.t); prev.disabled = i === 0; next.disabled = i === s.s.length - 1; [].forEach.call(chips.children, function (b, n) { b.setAttribute('aria-pressed', String(n === i)); }); hint(); var cc = chips.children[i]; if (cc && chips.scrollWidth > chips.clientWidth) chips.scrollLeft = cc.offsetLeft - (chips.clientWidth - cc.offsetWidth) / 2;
      leg.innerHTML = ''; var L = legend(s, st); if (i && own(s.s[i - 1]).length && own(st).length) L.insertBefore(h('li', null, h('i', { class: 'lp', 'aria-hidden': 'true' }), 'Extent in ' + s.s[i - 1].w), L.children[1] || null); leg.appendChild(L);
      panel.innerHTML = ''; U.add(panel, [h('p', { class: 'smap-date num' }, st.w), h('h3', null, st.t), h('p', { class: 'small muted' }, st.who), h('p', null, st.a), st.g ? h('p', { class: 'gain' }, h('b', null, 'Gained'), st.g + '.') : null, st.l ? h('p', { class: 'gain lost' }, h('b', null, 'Lost'), st.l + '.') : null, st.no ? h('p', { class: 'small doubt' }, h('b', null, 'What is uncertain. '), st.no) : null,
        st.e && st.e.length ? h('div', { class: 'stack' }, h('h4', null, 'Events of this stage'), h('ul', { class: 'flatlist' }, st.e.map(function (n) { var e = J.ev(n); return h('li', null, h('a', { href: '#event-' + n }, e.t), h('span', { class: 'small muted' }, ' ' + e.l)); }))) : null]);
      below.innerHTML = ''; var qb = h('div'); U.add(below, [U.fold('A question on this stage', qb, false), U.fold('What the map contains, as a list', h('div', { class: 'stack' }, st.z.length ? h('ul', { class: 'flatlist' }, st.z.map(function (z) { return h('li', null, h('b', null, z[0]), ', ' + (z[1] === 'm' ? 'the subject of the map' : z[1] === 'a' ? 'dependent or allied' : 'another power') + '.'); })) : null, h('ul', { class: 'flatlist' }, st.k.map(function (k) { return h('li', null, h('b', null, k[0]), ', ' + MK[k[3]][2].toLowerCase() + ', about ' + Math.abs(k[2]).toFixed(1) + '\u00B0 ' + (k[2] < 0 ? 'S' : 'N') + ', ' + k[1].toFixed(1) + '\u00B0 E.'); }))), false),
        J.vault.note('mp', ref), h('div', { class: 'row' }, J.vault.button('mp', ref), J.vault.write('mp', ref, 'Write on this map', null), h('a', { class: 'btn', href: '#map-explorer-practise-series-' + s.id }, 'Questions on this series'), h('a', { class: 'btn', href: '#learn-' + s.tp }, 'Read the topic'))]);
      qb.appendChild(ask(s, i, null, 0));
    }
    pbl(); fill();
  }

  /* ---------- questions ---------- */
  function mix(right, wrong, r) { return J.shuffle([{ t: right, ok: 1 }].concat(wrong.map(function (w) { return Array.isArray(w) ? { t: w[0], l: w[1] } : { t: w }; })), r); }
  function ask(s, i, next, pic) { var st = s.s[i], q = st.q, r = J.rng(J.hash(s.id + i + '|' + J.date.today() + '|' + Math.floor(Date.now() / 6e4))), m = pic ? J.stageMap(s, { i: i }) : null; return U.choose({ field: s.f, pic: m && m.el, ask: q[0], sub: pic ? 'The map shows ' + low(s.t.replace(/, .*$/, '')) + ', ' + st.w + '.' : '', opts: mix(q[1], [q[2], q[3], q[4]], r), hint: 'Look again at the note on ' + st.w + ': ' + st.a.split('. ')[0] + '.', why: q[5], done: function (ok, helped) { MEM.put('st:' + s.id + '.' + i, ok ? helped ? 1 : 2 : 0, T.cause, 15, s.u); }, next: next || null }); }
  var POWER = { maurya: 'The Mauryas', gupta: 'The Guptas', chola: 'The Cholas', sultanate: 'The Delhi Sultanate', vijayanagara: 'Vijayanagara', mughal: 'The Mughals', maratha: 'The Marathas', company: 'The East India Company' };
  /* the power on the map and the date; the last Mauryan map already shows the kingdom of the Shungas */
  function name(s, i) { var st = s.s[i], m = own(st).map(function (z) { return z[0]; }); return (s.id === 'maurya' && i === 4 ? 'The Shungas' : POWER[s.id] || (m.length === 1 ? m[0] : s.t.replace(/, .*$/, ''))) + ', ' + st.w; }
  /* four territories to choose from. Level 1 compares different powers, level 2 different dates of one power, provided that their extents clearly differ */
  function territory(f, lv, seed, four) {
    var r = J.rng(seed), all = [], pick, wrong; J.STAGES.forEach(function (s) { if (f && s.f !== f || STATE.indexOf(s.id) < 0) return; s.s.forEach(function (st, i) { if (own(st).length) all.push([s, i]); }); });
    for (var t = 0; t < 40; t++) {
      pick = all[Math.floor(r() * all.length)]; var s = pick[0], st = s.s[pick[1]];
      if (lv > 1) { wrong = J.shuffle(s.s.map(function (x, i) { return i; }), r).filter(function (i) { return i !== pick[1] && own(s.s[i]).length && overlap(st, s.s[i]) < .66; }); var keep = []; wrong.forEach(function (i) { if (keep.length < 3 && keep.every(function (k) { return overlap(s.s[k], s.s[i]) < .9; })) keep.push(i); }); if (keep.length < (four || t < 30 ? 3 : 2)) continue; return { s: s, i: pick[1], opts: J.shuffle([pick[1]].concat(keep), r).map(function (i) { return { t: s.s[i].w + ', ' + s.s[i].who, ok: i === pick[1] ? 1 : 0 }; }), ask: 'At which stage did ' + low(s.t.replace(/, .*$/, '')) + ' have this extent?' }; }
      var seen = {}; seen[s.id] = 1; wrong = []; J.shuffle(J.STAGES.filter(function (x) { return x !== s && STATE.indexOf(x.id) >= 0 && x.s.some(function (y) { return own(y).length; }); }), r).sort(function (a, b) { return (b.f === s.f) - (a.f === s.f); }).forEach(function (x) { if (wrong.length === 3 || seen[x.id]) return; var c = x.s.map(function (y, i) { return i; }).filter(function (i) { return own(x.s[i]).length && overlap(st, x.s[i]) < .45; }); if (c.length) { seen[x.id] = 1; wrong.push([x, c[Math.floor(r() * c.length)]]); } });
      if (wrong.length === 3) return { s: s, i: pick[1], opts: J.shuffle([pick].concat(wrong), r).map(function (w) { return { t: name(w[0], w[1]), ok: w === pick ? 1 : 0 }; }), ask: 'Whose territory is this, and at what date?' };
    }
    return null;
  }
  function why(s, i) { var st = s.s[i]; return name(s, i) + (POWER[s.id] ? ', under ' + low(st.who) : ': ' + low(st.t)) + '. ' + st.a.split('. ').slice(0, 2).join('. ').replace(/\.?$/, '.'); }
  /* a place to be found among unnamed marks of the same series */
  function locate(f, seed) {
    var r = J.rng(seed), sets = J.STAGES.filter(function (s) { return !f || s.f === f; }), P = {}, s, l;
    for (var t = 0; t < 30; t++) {
      s = sets[Math.floor(r() * sets.length)]; l = []; var seen = {}, i = Math.floor(r() * s.s.length), v = s.s[i].v || s.v;
      s.s[i].k.concat([].concat.apply([], s.s.map(function (x) { return x.k; }))).forEach(function (k) { if (seen[k[0]] || k[1] < v[0] + 1 || k[1] > v[1] - 1 || k[2] < v[2] + .6 || k[2] > v[3] - .6) return; if (l.some(function (m) { return Math.hypot(m[1] - k[1], m[2] - k[2]) < (v[1] - v[0]) * .085; })) return; seen[k[0]] = 1; l.push(k); });
      if (l.length < 6) continue; var target = l[Math.floor(r() * Math.min(l.length, s.s[i].k.length || 1))]; P = J.shuffle(l.filter(function (k) { return k !== target; }), r).slice(0, 5).concat([target]); P = J.shuffle(P, r);
      return { s: s, i: i, k: target, marks: P.map(function (k, n) { return { n: k[0], at: [k[1], k[2]], l: 'ABCDEF'.charAt(n) }; }) };
    }
    return null;
  }
  function placeId(n) { return J.places.some(function (p) { return p.n === n; }) ? 'pl:' + n : ''; }
  function placeNote(n) { var p = J.places.filter(function (p) { return p.n === n; })[0]; return p ? p.note : ''; }
  /* the gains that can be connected with one ruler only; stages in which several rulers had a share are left out */
  var GAIN = { 'maurya.1': 1, 'maurya.3': 1, 'gupta.1': 1, 'gupta.2': 1, 'chola.2': 1, 'chola.3': 1, 'sultanate.1': 1, 'sultanate.3': 1, 'vijayanagara.3': 1, 'mughal.1': 1, 'mughal.4': 1, 'mughal.5': 1, 'mughal.6': 1, 'mughal.7': 1, 'mughal.8': 1, 'maratha.0': 1, 'maratha.1': 1, 'maratha.2': 1, 'maratha.3': 1, 'maratha.4': 1, 'company.0': 1, 'company.1': 1, 'company.3': 1, 'company.4': 1, 'company.6': 'Lord Dalhousie' };
  function rulers(f, seed) {
    var r = J.rng(seed), all = Object.keys(GAIN).map(function (k) { var a = k.split('.'); return [setOf(a[0]), +a[1]]; }).filter(function (p) { return !f || p[0].f === f; }); if (!all.length) return null;
    var p = all[Math.floor(r() * all.length)], s = p[0], st = s.s[p[1]], g = GAIN[s.id + '.' + p[1]], right = g === 1 ? st.who : g, o = {};
    s.s.forEach(function (x) { if (x.who.indexOf(right) < 0 && right.indexOf(x.who) < 0) o[x.who] = x.w; });
    return { s: s, i: p[1], opts: mix(right, J.shuffle(Object.keys(o), r).slice(0, 3).map(function (k) { return [k, o[k]]; }), r), ask: 'In whose time was this gained: ' + low(st.g) + '?' };
  }
  function low(t) { return /^(The|A|An|All|Most|Many|Whole) /.test(t) ? t.charAt(0).toLowerCase() + t.slice(1) : t; }

  function place(n) { var p = J.places.filter(function (x) { return x.n === n; })[0], l; if (!p) return null; l = J.places.filter(function (x) { return x !== p && x.layer === p.layer; }).sort(function (a, b) { return Math.hypot(a.lon - p.lon, a.lat - p.lat) - Math.hypot(b.lon - p.lon, b.lat - p.lat); })[0]; var m = U.miniMap([{ n: '', at: [p.lon, p.lat] }]); return { id: 'pl:' + n, type: T.place, unit: (J.layers.filter(function (y) { return y.id === p.layer; })[0] || {}).unit, pic: h('div', { class: 'evp-map' }, m), ask: 'Which place is marked?', hints: [l ? 'The nearest other place of the same kind is ' + l.n + '.' : '', p.note.split(n.split(' ')[0]).join('it')], say: n + '. ' + p.note, onShow: null }; }
  J.CARDS.st = function (ref) { var r = J.stageOf(ref); return r ? card(r.s, r.i) : null; }; J.CARDS.pl = function (n) { return place(n); };

  /* ---------- memorise, practise, examine, revise ---------- */
  function card(s, i, strict) {
    var st = s.s[i], m = J.stageMap(s, { i: i, names: 0 }), has = own(st).length; return { id: 'st:' + s.id + '.' + i, type: T.place, unit: s.u, field: s.f, pic: m.el, strict: strict, ask: has ? 'Which power is shaded here, under whom, and at about what date?' : 'Which development do these marks recall, and at what date?', sub: s.sea ? 'The lines are sea routes.' : '', hints: ['The series is called “' + s.t.replace(/, .*$/, '') + '”.', 'The time is that of ' + st.who + '.'], say: h('div', { class: 'stack' }, h('p', null, h('b', null, name(s, i) + '. '), st.t + ', ' + st.who + '.'), h('p', null, st.a)), more: h('p', { class: 'small' }, h('a', { href: '#map-explorer-explore-' + s.id + '-' + (i + 1) }, 'Open this stage')), onShow: function () { m.names(1); } };
  }
  function memorise(F) {
    var s = setOf(F.arg), box = h('div', { class: 'stack' }); if (!s) { var f = U.curField(FL); s = J.STAGES.filter(function (x) { return !f || x.f === f; }).sort(function (a, b) { return seen(a) - seen(b); })[0]; }
    function seen(x) { return x.s.filter(function (y, i) { return MEM.state('st:' + x.id + '.' + i) !== 'fresh'; }).length / x.s.length; }
    U.add(F.box, [h('div', { class: 'row filters' }, series(F, s)), box]);
    U.recallRun(box, s.s.map(function (x, i) { return function () { return card(s, i); }; }), { title: s.t, again: function () { U.route(); }, againT: 'Go through the series again' });
  }
  function practise(F) {
    var a = /^(territory|locate|ruler|series)(?:-([a-z]+))?$/.exec(F.arg || ''), k = a ? a[1] : 'territory', s = a && setOf(a[2]), box = h('div', { class: 'stack' }), lv = null, seed = Date.now() % 1e9, left = null;
    U.add(F.box, [U.subTabs(F, [['territory', 'Whose territory?'], ['locate', 'Find the place'], ['ruler', 'Who gained it?'], ['series', 'Questions on a series']], k), k === 'series' ? h('div', { class: 'row filters' }, h('label', { class: 'field' }, 'Map series', (function () { var e = h('select', { class: 'input', onchange: function () { F.go('series-' + e.value); } }, J.STAGES.map(function (x) { return h('option', { value: x.id, selected: x === (s || J.STAGES[0]) ? true : null }, x.t); })); return e; })())) : h('div', { class: 'row filters' }, U.fieldBar(k === 'territory' ? ['anc', 'med', 'mod'] : FL, function () { draw(); }), k === 'territory' ? (lv = U.levelPick('map', ['Different powers', 'One power at different dates'], function () { draw(); })) : null), box]);
    if (k === 'series') { s = s || J.STAGES[0]; left = J.shuffle(s.s.map(function (x, i) { return i; }), J.rng(seed)); }
    function none(t) { box.appendChild(U.empty('No question of this kind here', t || 'Choose another field.')); }
    function draw() {
      box.innerHTML = ''; seed++; var f = U.curField(k === 'territory' ? ['anc', 'med', 'mod'] : FL), q, m;
      if (k === 'series') { if (!left.length) { box.appendChild(U.empty('Every stage of this series has been asked', 'Go through it again later, or take another series.', h('button', { class: 'btn primary', onclick: function () { U.route(); } }, 'Ask them again'))); return; } box.appendChild(ask(s, left.shift(), draw, 1)); return; }
      if (k === 'territory') { var L = U.levelOf('map', 2); q = territory(f, L, seed) || territory('', L, seed) || territory('', 1, seed); m = J.stageMap(q.s, { i: q.i, only: 1 }); box.appendChild(U.choose({ field: L > 1 ? q.s.f : '', pic: m.el, ask: q.ask, opts: q.opts, hint: 'Compare the coast, the rivers and the direction in which the shape extends. It lies in the period of ' + J.field(q.s.f).long + '.', why: why(q.s, q.i), done: function (ok, helped) { MEM.put('st:' + q.s.id + '.' + q.i, ok ? helped ? 1 : 2 : 0, L > 1 ? T.date : T.place, 15, q.s.u); var n = U.levelStep('map', 2, ok, helped); if (n && lv) lv.querySelector('select').value = String(U.levelOf('map', 2)); return n; }, next: draw })); return; }
      if (k === 'ruler') { q = rulers(f, seed); if (!q) { none('The series of this field name too few rulers. Choose another field.'); return; } m = J.stageMap(q.s, { i: q.i, before: 1 }); box.appendChild(U.choose({ field: q.s.f, pic: m.el, ask: 'In whose time was this gained: ' + low(q.s.s[q.i].g) + '?', sub: 'The broken line shows the extent at the stage before.', opts: q.opts, hint: 'The date is ' + q.s.s[q.i].w + '.', why: why(q.s, q.i), done: function (ok, helped) { MEM.put('st:' + q.s.id + '.' + q.i, ok ? helped ? 1 : 2 : 0, T.person, 15, q.s.u); }, next: draw })); return; }
      q = locate(f, seed); if (!q) { none(); return; } find(q);
    }
    function find(q) {
      var note = placeNote(q.k[0]), used = false, over = false, foot = h('div', { class: 'stack' }), clue = h('div', { class: 'rc-hints', 'aria-live': 'polite' }), t0 = Date.now(), m = J.stageMap(q.s, { i: q.i, marks: q.marks, pick: function (n) { tap(n); } }), st = q.s.s[q.i];
      function tap(n) {
        if (over) return; over = true; var w = q.marks.map(function (x) { return x.n; }).indexOf(q.k[0]), ok = n === w, id = placeId(q.k[0]); m.mark(w, 'okk'); if (!ok) m.mark(n, 'nok'); m.freeze(); U.sound(ok ? 'good' : 'bad'); MEM.put(id || 'st:' + q.s.id + '.' + q.i, ok ? used ? 1 : 2 : 0, T.place, (Date.now() - t0) / 1000, q.s.u);
        foot.innerHTML = ''; U.add(foot, [h('div', { class: 'explain' + (ok ? '' : ' no') }, h('p', { class: 'verdict' }, ok ? used ? 'Correct, with a hint' : 'Correct' : 'That mark is ' + q.marks[n].n), h('p', null, q.k[0] + ' is mark ' + q.marks[w].l + '. ' + (note || why(q.s, q.i))), h('p', { class: 'small' }, 'The marks are ' + U.list(q.marks.map(function (x) { return x.l + ' ' + x.n; })) + '.')), h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: draw }, 'Next place'))]); foot.querySelector('.btn').focus({ preventScroll: true });
      }
      function btns() { foot.innerHTML = ''; U.add(foot, [h('div', { class: 'row' }, used ? null : h('button', { class: 'btn', onclick: function () { used = true; clue.appendChild(h('p', null, h('b', null, 'Hint. '), hint())); btns(); } }, 'Give a hint'))]); }
      function hint() { var o = q.marks.filter(function (x) { return x.n !== q.k[0]; }).map(function (x) { return [x, Math.hypot(x.at[0] - q.k[1], x.at[1] - q.k[2])]; }).sort(function (a, b) { return a[1] - b[1]; })[0][0], dx = q.k[1] - o.at[0], dy = q.k[2] - o.at[1], d = Math.abs(dy) > 2.2 * Math.abs(dx) ? dy > 0 ? 'north' : 'south' : Math.abs(dx) > 2.2 * Math.abs(dy) ? dx > 0 ? 'east' : 'west' : (dy > 0 ? 'north-' : 'south-') + (dx > 0 ? 'east' : 'west'); return 'It lies to the ' + d + ' of ' + o.n + ', which is mark ' + o.l + '.'; }
      btns(); box.appendChild(h('section', { class: 'rc f-' + q.s.f }, m.el, h('p', { class: 'rc-ask' }, 'Where is ' + q.k[0] + '?'), h('p', { class: 'muted small' }, 'Choose one of the lettered marks. The shading shows ' + (own(st).length ? low(name(q.s, q.i)) : 'no territory on this map') + '.'), clue, foot));
    }
    draw();
  }
  function examine(F) {
    var box = h('div', { class: 'stack' });
    function run() {
      box.innerHTML = ''; var f = U.curField(FL), seed = Date.now() % 1e9, items = [], had = {}, n = 0;
      function put(id, it) { if (had[id]) return; had[id] = 1; items.push(it); }
      while (items.length < 4 && n++ < 30) { var q = territory(f === 'wor' ? '' : f, 1 + n % 2, seed + n, 1); if (q) (function (q) { put('t' + q.s.id + q.i, { ask: q.ask, opts: q.opts, field: q.s.f, pic: function () { return J.stageMap(q.s, { i: q.i, only: 1 }).el; }, why: why(q.s, q.i), mem: [['st:' + q.s.id + '.' + q.i, T.place, q.s.u]] }); })(q); }
      n = 0; while (items.length < 7 && n++ < 30) { var l = locate(f, seed + 100 + n); if (l) (function (l) { put('l' + l.k[0], { ask: 'Which mark shows ' + l.k[0] + '?', opts: l.marks.map(function (m) { return { t: 'Mark ' + m.l, ok: m.n === l.k[0] ? 1 : 0, l: m.n }; }), field: l.s.f, pic: function () { return J.stageMap(l.s, { i: l.i, marks: l.marks }).el; }, why: 'The marks are ' + U.list(l.marks.map(function (x) { return x.l + ' ' + x.n; })) + '.', mem: [[placeId(l.k[0]) || 'st:' + l.s.id + '.' + l.i, T.place, l.s.u]] }); })(l); }
      var rest = []; J.STAGES.forEach(function (s) { if (!f || s.f === f) s.s.forEach(function (x, i) { rest.push([s, i]); }); });
      J.shuffle(rest, J.rng(seed)).slice(0, 10 - items.length).forEach(function (x, k) { var s = x[0], st = s.s[x[1]], q = st.q; put('q' + s.id + x[1], { ask: q[0], opts: mix(q[1], [q[2], q[3], q[4]], J.rng(seed + k)), field: s.f, pic: function () { return J.stageMap(s, { i: x[1], names: 0 }).el; }, sub: 'The map shows ' + st.w + '.', why: q[5], mem: [['st:' + s.id + '.' + x[1], T.cause, s.u]] }); });
      U.examRun(box, J.shuffle(items, J.rng(seed + 7)), { limit: items.length * 50, lab: 'maps', again: run });
    }
    U.add(F.box, [U.fieldBar(FL, run), box]); run();
  }
  function revise(F) {
    var box = h('div', { class: 'stack' }), ids = MEM.weak('st:').concat(MEM.weak('pl:')).slice(0, 12), near = MEM.list('st:', ['building']).length; F.box.appendChild(box);
    U.recallRun(box, ids.map(function (id) { return function () { return MEM.card(id); }; }), { title: 'Weak places and stages', noneT: near ? 'No map is due today' : 'Nothing to repeat yet', none: near ? U.n(near, 'stage') + ' will come back when the interval has passed.' : 'Stages and places that you miss, or whose interval has passed, will be asked here.', noneA: h('a', { class: 'btn primary', href: '#map-explorer-practise' }, 'Practise with maps') });
  }
  J.V['map-explorer'] = function (root, param) { var F = U.studio(root, 'map-explorer', param); ({ explore: explore, memorise: memorise, practise: practise, examine: examine, revise: revise })[F.mode](F); };
})(window.JRF);
