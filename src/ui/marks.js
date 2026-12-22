/* Highlighting and margin notes, shared by the reading view and the question card. */
(function (J) {
  'use strict';
  var U = J.UI, h = U.h; if (U.paintMarks) return;
  /* Highlights are stored with their text as well as their position, so that they survive later edits of the note */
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
