/* An ordering exercise. Items can be dragged by the handle or moved with the arrow buttons and arrow keys, so that the
   exercise works with a mouse, a finger, a keyboard or a screen reader. */
(function (J) {
  'use strict';
  var U = J.UI, h = U.h; if (U.order) return;
  /* o: { items: [{ t: text, y: value to sort by, l: label shown after checking, n: a sentence of context, g: a hint, p: picture id }], first, last,
     hint: name of the hint button, done(right, total, hinted) which may return a remark, again(), submit(order, right) for a run that is marked at the end } */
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
  /* Results of exercises that are not question sets: tries, full marks and the last date, kept by exercise */
  J.labResult = function (id, right, total, unit, minutes) {
    var S = J.S(), l = S.lab || (S.lab = {}), r = l[id] || (l[id] = { n: 0, s: 0, t: 0 }); r.n++; r.s += right; r.t += total; r.at = J.date.today(); if (id.indexOf('chronology') === 0 && right === total) S.chrono++;
    J.activity('lab', minutes || 1.5, unit); J.addXP(right === total ? 10 : 4, 'lab'); J.checkBadges(); J.save();
  };
})(window.JRF);
