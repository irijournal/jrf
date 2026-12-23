/* Items in columns with lines between them. The flowcharts, the family trees of historians and the mind maps are drawn with it,
   from left to right on a wide screen and from top to bottom on a phone. */
(function (J) {
  'use strict';
  var U = J.UI, h = U.h, NS = 'http://www.w3.org/2000/svg', uid = 0; if (U.board) return;
  function mix(l) { return J.shuffle(l, J.rng(Math.floor(Math.random() * 1e9))); }

  /* c: { f field, o keys, n { key: { t text, g column } }, l [{ a, b, k kind of line }] }
     o: { cell: function (step, key) giving a node or null, links, pick: function (key), label }.  Returns { el, mark(key), stress(keys), redraw, cells } */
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

  /* Labels are taken out of a board and put back.
     o: { heads, gap: [keys], extra: [labels that belong elsewhere], label(k), cell(step, key), about(k) for a hint, item prefix of the record,
          type, unit, lab, level: [key, max], done(ok, total, helped), again, againT, open: [text, route] } */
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

  /* Two columns to be matched. o: { left: [{ id, el or t, t }], right: [{ id, t }], head: [left, right], done({ id: wrong attempts }, seconds) may return a remark, why(id), next, nextT } */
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

  /* Clues that are uncovered one after another. o: { field, ask, clues, opts: [{ t, l, ok }], name of the solution, why, done(ok, clues used) may return a remark, open: [text, route], again, againT } */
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
