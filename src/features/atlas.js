/* The historical atlas: places by layer, schematic extents of states at thirteen dates, roads and campaigns, and an
   exercise in locating places. Everything on the map is also listed beneath it, so the map is never the only way in. */
(function (J) {
  'use strict';
  var U = J.UI, h = U.h, KX = 0.93, NS = 'http://www.w3.org/2000/svg';
  function px(lon) { return (lon - 56) * KX; } function py(lat) { return 42 - lat; }
  /* Shape and colour together identify a layer, so neither has to carry the meaning alone */
  var MARK = { pre: ['c', 'var(--muted)'], hrp: ['c', 'var(--accent)'], mjp: ['s', 'var(--denim)'], ash: ['d', 'var(--accent)'], bud: ['d', 'var(--good)'], port: ['r', 'var(--accent)'], emed: ['s', 'var(--good)'], med: ['s', 'var(--accent)'], bat: ['x', 'var(--bad)'], eur: ['r', 'var(--good)'], r57: ['x', 'var(--warn)'], move: ['t', 'var(--good)'], nat: ['t', 'var(--accent)'] };
  function shape(k, x, y, r, fill, extra) {
    var a = ' fill="' + (k === 'r' ? 'var(--surface)' : fill) + '" stroke="' + (k === 'r' || k === 'x' ? fill : 'var(--surface)') + '" stroke-width="' + (k === 'r' ? r * .5 : k === 'x' ? r * .55 : r * .22) + '"' + (extra || '');
    if (k === 's') return '<rect x="' + (x - r * .88) + '" y="' + (y - r * .88) + '" width="' + r * 1.76 + '" height="' + r * 1.76 + '"' + a + '/>';
    if (k === 'd') return '<path d="M' + x + ' ' + (y - r * 1.2) + 'l' + r * 1.2 + ' ' + r * 1.2 + 'l' + -r * 1.2 + ' ' + r * 1.2 + 'l' + -r * 1.2 + ' ' + -r * 1.2 + 'z"' + a + '/>';
    if (k === 't') return '<path d="M' + x + ' ' + (y - r * 1.15) + 'l' + r * 1.15 + ' ' + r * 2 + 'h' + -r * 2.3 + 'z"' + a + '/>';
    if (k === 'x') return '<path d="M' + (x - r * .85) + ' ' + (y - r * .85) + 'l' + r * 1.7 + ' ' + r * 1.7 + 'm0 ' + -r * 1.7 + 'l' + -r * 1.7 + ' ' + r * 1.7 + '"' + a + '/>';
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '"' + a + '/>';
  }
  function swatch(l) { var s = h('span', { class: 'sw', 'aria-hidden': 'true' }); s.innerHTML = '<svg width="16" height="16" viewBox="0 0 16 16">' + shape(MARK[l][0], 8, 8, 5, MARK[l][1]) + '</svg>'; return s; }
  /* a closed Catmull-Rom curve through the points, so that extents do not look like surveyed borders */
  function blob(p) { var n = p.length, q = p.map(function (a) { return [px(a[0]), py(a[1])]; }), s = 'M' + q[0][0].toFixed(2) + ' ' + q[0][1].toFixed(2); for (var i = 0; i < n; i++) { var a = q[(i - 1 + n) % n], b = q[i], c = q[(i + 1) % n], d = q[(i + 2) % n]; s += 'C' + [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6, c[0], c[1]].map(function (v) { return v.toFixed(2); }).join(' '); } return s + 'Z'; }
  var FILL = ['var(--denim)', 'var(--herb)', 'var(--pist)', 'var(--brand)', 'var(--sky)'];
  J.MAPKIT = { px: px, py: py, blob: blob, shape: shape };   // shared with the map explorer

  J.V.maps = function (root, param) {
    var S = J.S(), lay = J.layers.filter(function (l) { return l.id === param || l.unit === param; }).map(function (l) { return l.id; }), on = lay.length ? lay : S.mapLayers || ['hrp'], quiz = null, sel = null, home = function () { return { x: px(60), y: py(38), w: 38 * KX, h: 33 }; }, vb = home(), pol = null, trk = null;
    if (!lay.length) { pol = J.POLITIES.filter(function (p) { return p.id === S.mapPol; })[0] || null; trk = J.TRACKS.filter(function (t) { return t.id === S.mapTrk; })[0] || null; }
    root.appendChild(U.pageHead('Historical atlas', J.places.length + ' places, ' + J.POLITIES.length + ' maps of political geography, and ' + J.TRACKS.length + ' roads, sea lanes and campaigns. Positions are approximate to about twenty kilometres, and no modern border is drawn.'));
    var legend = h('div', { class: 'legend', role: 'group', 'aria-label': 'Layers of places' }, J.layers.map(function (l) { return h('button', { 'data-l': l.id, 'aria-pressed': String(on.indexOf(l.id) >= 0), onclick: function () { var i = on.indexOf(l.id); if (i >= 0) on.splice(i, 1); else on.push(l.id); S.mapLayers = on; J.save(); quiz = null; sel = null; sync(); draw(); note(); } }, swatch(l.id), l.name); }));
    function pick(label, list, cur, fn) { var s = h('select', { class: 'input', onchange: function () { fn(s.value); } }, [h('option', { value: '' }, 'None')].concat(list.map(function (x) { return h('option', { value: x.id, selected: cur && cur.id === x.id ? true : null }, x.label); }))); return h('label', { class: 'field' }, label, s); }
    root.appendChild(h('div', { class: 'row filters' }, pick('Political geography', J.POLITIES.map(function (p) { return { id: p.id, label: p.y + ': ' + p.t }; }), pol, function (v) { pol = J.POLITIES.filter(function (p) { return p.id === v; })[0] || null; S.mapPol = v; J.save(); sel = null; draw(); note(); }), pick('Roads and campaigns', J.TRACKS.map(function (t) { return { id: t.id, label: t.t + ', ' + t.w }; }), trk, function (v) { trk = J.TRACKS.filter(function (p) { return p.id === v; })[0] || null; S.mapTrk = v; J.save(); sel = null; if (trk) frame(trk.p); draw(); note(); })));
    root.appendChild(U.fold('Layers of places', legend, window.innerWidth > 760));
    var svg = document.createElementNS(NS, 'svg'), info = h('div', { class: 'card mapinfo', 'aria-live': 'polite' }), list = h('div');
    svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', 'Map of South Asia with the chosen places, states and roads. The same places are listed below the map.');
    function tool(label, ic, fn) { return h('button', { 'aria-label': label, title: label, onclick: fn }, U.icon(ic, 20)); }
    U.add(root, [h('div', { class: 'mapwrap' }, h('div', { class: 'mapbox' }, svg, h('div', { class: 'map-tools' }, tool('Zoom in', 'plus', function () { zoom(.72); }), tool('Zoom out', 'minus', function () { zoom(1 / .72); }), tool('Show the whole map', 'reset', function () { vb = home(); draw(); }))), info),
      h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: start }, 'Locate ten places'), check('Labels', 'mapLabels'), check('Rivers', 'mapRivers')), list]);
    function check(t, k) { return h('label', { class: 'row small' }, h('input', { type: 'checkbox', checked: S[k] !== false ? true : null, onchange: function (e) { S[k] = e.target.checked; J.save(); draw(); } }), t); }
    function sync() { [].forEach.call(legend.children, function (b) { b.setAttribute('aria-pressed', String(on.indexOf(b.getAttribute('data-l')) >= 0)); }); }
    function visible() { return J.places.filter(function (p) { return on.indexOf(p.layer) >= 0; }); }
    function zoom(f, cx, cy) { var w = Math.max(3, Math.min(62, vb.w * f)), k = w / vb.w; cx = cx == null ? vb.x + vb.w / 2 : cx; cy = cy == null ? vb.y + vb.h / 2 : cy; vb = { x: cx - (cx - vb.x) * k, y: cy - (cy - vb.y) * k, w: w, h: vb.h * k }; draw(); }
    function frame(p) { var xs = p.map(function (a) { return px(a[0]); }), ys = p.map(function (a) { return py(a[1]); }), a = Math.min.apply(null, xs), b = Math.max.apply(null, xs), c = Math.min.apply(null, ys), d = Math.max.apply(null, ys), m = Math.max(3, (b - a) * .16, (d - c) * .16); vb = { x: a - m, y: c - m, w: b - a + 2 * m, h: d - c + 2 * m }; }

    /* pointer: drag to move, two fingers or Ctrl and the wheel to zoom */
    var pts = {}, last = null;
    function at(e) { var r = svg.getBoundingClientRect(); return [vb.x + (e.clientX - r.left) / r.width * vb.w, vb.y + (e.clientY - r.top) / r.height * vb.h]; }
    svg.addEventListener('wheel', function (e) { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); var p = at(e); zoom(e.deltaY > 0 ? 1.15 : 1 / 1.15, p[0], p[1]); }, { passive: false });
    svg.addEventListener('pointerdown', function (e) { pts[e.pointerId] = [e.clientX, e.clientY]; last = null; });
    svg.addEventListener('pointermove', function (e) {
      if (!pts[e.pointerId]) return; var o = pts[e.pointerId], ids = Object.keys(pts), r = svg.getBoundingClientRect(); if (ids.length === 1 && Math.abs(e.clientX - o[0]) + Math.abs(e.clientY - o[1]) < 4 && !last) return;
      if (ids.length === 2) { pts[e.pointerId] = [e.clientX, e.clientY]; var a = pts[ids[0]], b = pts[ids[1]], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (last && last.d) { var cx = vb.x + ((a[0] + b[0]) / 2 - r.left) / r.width * vb.w, cy = vb.y + ((a[1] + b[1]) / 2 - r.top) / r.height * vb.h; zoom(last.d / d, cx, cy); } last = { d: d }; return; }
      if (!last) { last = { x: 1 }; try { svg.setPointerCapture(e.pointerId); } catch (x) {} } vb.x -= (e.clientX - o[0]) / r.width * vb.w; vb.y -= (e.clientY - o[1]) / r.height * vb.h; pts[e.pointerId] = [e.clientX, e.clientY]; box();
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (n) { svg.addEventListener(n, function (e) { delete pts[e.pointerId]; }); });
    svg.addEventListener('click', function (e) { if (last && last.x) { last = null; return; } var t = e.target.closest && e.target.closest('[data-i]'); if (t) choose(J.places[+t.getAttribute('data-i')]); });
    function box() { svg.setAttribute('viewBox', [vb.x, vb.y, vb.w, vb.h].map(function (v) { return v.toFixed(3); }).join(' ')); }
    function draw() {
      var rc = svg.getBoundingClientRect(); if (!rc.width) return; var A = rc.width / rc.height, a = vb.w / vb.h, cx = vb.x + vb.w / 2, cy = vb.y + vb.h / 2; if (Math.abs(A - a) > .01) { if (A > a) vb.w = vb.h * A; else vb.h = vb.w / A; vb.x = cx - vb.w / 2; vb.y = cy - vb.h / 2; }
      var u = vb.w / rc.width, fs = Math.max(12, (S.prefs.size || 17) * .74) * u, r = 5.2 * u, s = '', taken = [], land = (J.outline || []).map(function (p) { return '<path d="M' + p.map(function (q) { return px(q[0]).toFixed(2) + ' ' + py(q[1]).toFixed(2); }).join('L') + 'Z"/>'; }).join('');
      s += '<defs><clipPath id="landclip">' + land + '</clipPath></defs><g class="map-land">' + land + '</g>';
      if (pol) s += '<g clip-path="url(#landclip)">' + pol.z.map(function (z, i) { return z.p ? '<path class="map-zone" d="' + blob(z.p) + '" fill="' + FILL[i % FILL.length] + '" stroke="var(--ink)" stroke-width="' + u + '"/>' : ''; }).join('') + '</g>';
      if (S.mapRivers !== false) Object.keys(J.rivers).forEach(function (n) { var p = J.rivers[n]; s += '<path class="map-river" stroke-width="' + 1.3 * u + '" d="M' + p.map(function (q) { return px(q[1]).toFixed(2) + ' ' + py(q[0]).toFixed(2); }).join('L') + '"><title>' + U.esc(n) + '</title></path>'; });
      if (trk) { s += '<path class="map-track" d="M' + trk.p.map(function (q) { return px(q[0]).toFixed(2) + ' ' + py(q[1]).toFixed(2); }).join('L') + '" stroke-width="' + 3 * u + '"' + (trk.d ? ' stroke-dasharray="' + 7 * u + ' ' + 5 * u + '"' : '') + '/>'; trk.p.forEach(function (q) { if (q[2]) s += '<circle cx="' + px(q[0]) + '" cy="' + py(q[1]) + '" r="' + 4 * u + '" fill="var(--surface)" stroke="var(--bad)" stroke-width="' + 2 * u + '"/>'; }); }
      function label(x, y, t, cls, mid, force) { var w = t.length * fs * (cls === 'zone' ? .62 : .54), x0 = mid ? x - w / 2 : x + r * 1.7, b = [x0, y - fs * .6, x0 + w, y + fs * .6]; if (!force && taken.some(function (k) { return b[0] < k[2] && b[2] > k[0] && b[1] < k[3] && b[3] > k[1]; })) return; taken.push(b); s += '<text class="map-label ' + cls + '" style="font-size:' + fs.toFixed(3) + 'px;stroke-width:' + (fs * .24).toFixed(3) + 'px"' + (mid ? ' text-anchor="middle"' : '') + ' x="' + (mid ? x : x0).toFixed(2) + '" y="' + (y + fs * .35).toFixed(2) + '">' + U.esc(t) + '</text>'; }
      var L = [], vis = visible();
      vis.forEach(function (p) { var hot = sel === p || (quiz && quiz.shown === p), m = MARK[p.layer]; s += '<g class="map-dot" data-i="' + J.places.indexOf(p) + '"><title>' + U.esc(quiz && !quiz.shown ? 'A place on the map' : p.n) + '</title><circle cx="' + px(p.lon) + '" cy="' + py(p.lat) + '" r="' + 13 * u + '" fill="transparent"/>' + (hot ? '<circle cx="' + px(p.lon) + '" cy="' + py(p.lat) + '" r="' + r * 2.3 + '" fill="var(--herb)" stroke="var(--ink)" stroke-width="' + u + '"/>' : '') + shape(m[0], px(p.lon), py(p.lat), hot ? r * 1.25 : r, m[1]) + '</g>'; });
      if (pol) pol.z.forEach(function (z) { L.push([px(z.at[0]), py(z.at[1]), z.n, 'zone', 1, 1]); });
      if (trk) trk.p.forEach(function (q) { if (q[2]) L.push([px(q[0]), py(q[1]), q[2], 'stop', 0]); });
      if (sel) L.unshift([px(sel.lon), py(sel.lat), sel.n, 'hot', 0, 1]); if (quiz && quiz.shown) L.unshift([px(quiz.shown.lon), py(quiz.shown.lat), quiz.shown.n, 'hot', 0, 1]);
      if (!quiz && S.mapLabels !== false) vis.forEach(function (p) { if (p !== sel) L.push([px(p.lon), py(p.lat), p.n, '', 0]); });
      if (S.mapRivers !== false && !quiz && S.mapLabels !== false) Object.keys(J.rivers).forEach(function (n) { var p = J.rivers[n][Math.floor(J.rivers[n].length / 2)]; L.push([px(p[1]), py(p[0]), n, 'river', 1]); });
      L.forEach(function (l) { label.apply(null, l); }); svg.innerHTML = s; box();
    }
    function record(p) { var l = J.layers.filter(function (x) { return x.id === p.layer; })[0]; return [h('h2', null, p.n), h('p', null, p.note), h('p', { class: 'small muted' }, l.name + (p.st ? '. Now in ' + p.st : '') + '. About ' + p.lat.toFixed(1) + '\u00B0 N, ' + p.lon.toFixed(1) + '\u00B0 E.'), h('div', { class: 'row' }, h('a', { class: 'btn small', href: '#' + (J.CLASS.layers[p.layer] ? 'learn-' + J.CLASS.layers[p.layer] : 'unit-' + l.unit) }, 'Read the topic'), h('button', { class: 'btn small', onclick: function () { U.palette(p.n.replace(/\s*\(.*$/, '')); } }, 'Search for this place'))]; }
    function choose(p) { if (quiz) { answer(p); return; } sel = p; draw(); note(); }
    function note() {
      info.innerHTML = ''; if (sel) U.add(info, record(sel));
      else if (trk) U.add(info, [h('h2', null, trk.t), h('p', { class: 'small muted' }, trk.w + (trk.d ? '. The line is a reconstruction.' : '.')), h('p', null, trk.note), h('p', { class: 'small muted' }, 'Stages: ' + trk.p.filter(function (q) { return q[2]; }).map(function (q) { return q[2]; }).join(', ') + '.')]);
      if (pol && !sel) U.add(info, [h('h2', null, pol.t), h('p', { class: 'small muted' }, pol.y + '. The outlines are schematic.'), h('p', null, pol.note)]);
      if (!sel && !trk && !pol) U.add(info, [h('h2', null, on.length ? U.n(visible().length, 'place') + ' shown' : 'No layer is shown'), h('p', { class: 'muted' }, 'Choose a place on the map or in the list below for its record. A map of political geography, a road or a campaign can be laid over the places.')]);
      list.innerHTML = ''; if (!quiz && on.length) list.appendChild(h('section', { class: 'stack' }, h('h2', null, 'Places on the map'), J.layers.filter(function (l) { return on.indexOf(l.id) >= 0; }).map(function (l) { return U.fold(h('span', { class: 'row' }, swatch(l.id), l.name), h('ul', { class: 'placelist' }, J.places.filter(function (p) { return p.layer === l.id; }).map(function (p) { return h('li', null, h('button', { class: 'linkish', onclick: function () { sel = p; vb = { x: px(p.lon) - 9, y: py(p.lat) - 9, w: 18, h: 18 }; draw(); note(); svg.scrollIntoView({ block: 'center', behavior: 'smooth' }); } }, p.n), h('span', { class: 'small muted' }, ' ' + p.note)); })), on.length === 1); })));
    }
    /* exercise */
    function start() { var p = visible(); if (p.length < 4) { U.toast('Show a layer with at least four places first'); return; } sel = null; trk = null; var few = J.shuffle(p, J.rng(Date.now())).slice(0, 10); quiz = { l: few, i: 0, ok: 0, shown: null, miss: [] }; vb = home(); ask(); info.scrollIntoView({ block: 'nearest' }); }
    function ask() {
      quiz.shown = null; draw(); info.innerHTML = ''; list.innerHTML = '';
      if (quiz.i >= quiz.l.length) { var q = quiz; quiz = null; J.labResult('atlas', q.ok, q.l.length, null, 3); draw(); note(); info.innerHTML = ''; U.add(info, [h('h2', null, q.ok + ' of ' + q.l.length + ' located'), h('p', null, q.miss.length ? 'Return to ' + U.list(q.miss.map(function (p) { return p.n; })) + '. Placing a site in relation to a river or a neighbouring site holds better than its position alone.' : 'Every place was located at the first attempt.'), h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: start }, 'Another ten'))]); return; }
      var p = quiz.l[quiz.i], w = p.n.replace(/\s*\(.*$/, '').split(' ')[0]; U.add(info, [h('p', { class: 'small muted' }, 'Place ' + (quiz.i + 1) + ' of ' + quiz.l.length), h('h2', null, 'Where is ' + p.n + '?'), h('p', null, p.note.split(w).join('it')), h('p', { class: 'small muted' }, 'Choose a mark on the map.'), h('button', { class: 'linkish small', onclick: function () { quiz = null; draw(); note(); } }, 'End the exercise')]);
    }
    function answer(p) {
      if (quiz.shown) return; var w = quiz.l[quiz.i], ok = p === w; quiz.shown = w; if (ok) { quiz.ok++; S.mapHits++; J.save(); } else quiz.miss.push(w); U.sound(ok ? 'good' : 'bad'); draw(); info.innerHTML = '';
      var km = Math.round(Math.hypot((p.lon - w.lon) * 111 * Math.cos(w.lat * Math.PI / 180), (p.lat - w.lat) * 111) / 10) * 10; U.add(info, [h('div', { class: 'explain' + (ok ? '' : ' no') }, h('p', { class: 'verdict' }, ok ? 'Correct' : 'That is ' + p.n), h('p', null, ok ? w.note : w.n + ' is the place now ringed, about ' + U.num(km) + ' km away. ' + w.note)), h('button', { class: 'btn primary', onclick: function () { quiz.i++; ask(); } }, quiz.i + 1 < quiz.l.length ? 'Next place' : 'See the result')]); var b = info.querySelector('.btn'); if (b) b.focus({ preventScroll: true });
    }
    if (trk) frame(trk.p); draw(); note(); requestAnimationFrame(draw);
    var ro = window.ResizeObserver ? new ResizeObserver(function () { draw(); }) : null; if (ro) ro.observe(svg.parentNode); U.cleanup = function () { if (ro) ro.disconnect(); };
  };
})(window.JRF);
