/* The memory palace: a plan whose rooms hold objects, and the facts that the objects stand for. */
(function (J) {
  'use strict';
  var U = J.UI, h = U.h, MEM = J.mem, T = MEM.T;
  J.palace = function (out, arg, F) {
    var P = J.PALACES.filter(function (p) { return arg.indexOf(p.id) === 0; })[0] || J.PALACES[0], rid = arg.slice(P.id.length + 1), i = P.rooms.findIndex(function (r) { return r.id === rid; }), base = '#timeline-lab-memorise-palace-', seen = J.S().vis.pal || (J.S().vis.pal = {});
    U.add(out, [h('div', { class: 'togglechips' }, J.PALACES.map(function (p) { return h('a', { class: 'chipa f-' + p.f, href: base + p.id, 'aria-current': p === P ? 'true' : null }, p.t); })), i < 0 ? plan() : room(P.rooms[i])]);
    function plan() {
      return h('div', { class: 'stack' }, h('h2', null, P.t), h('p', null, P.intro), h('div', { class: 'plan f-' + P.f, role: 'list', 'aria-label': 'Plan of the building' }, P.rooms.map(function (r, k) { return h('a', { class: 'rm r' + (k + 1), role: 'listitem', href: base + P.id + '-' + r.id }, h('span', { class: 'no num' }, String(k + 1)), U.icon(r.ic, 30), h('b', null, r.n), h('span', { class: 'small' }, r.th), seen[P.id + r.id] ? h('span', { class: 'small muted' }, 'Last walked on ' + U.date(seen[P.id + r.id], { short: 1 })) : null); })),
        h('p', { class: 'small muted' }, 'The plan is an invention for the memory and does not show a real building. The numbers give the order of the walk, which should never change.'), h('div', { class: 'row' }, h('a', { class: 'btn primary', href: base + P.id + '-' + P.rooms[0].id }, 'Begin the walk'), h('button', { class: 'btn', onclick: function () { walk(); } }, 'Walk through it from memory')));
    }
    function room(r) {
      seen[P.id + r.id] = J.date.today(); J.save(); var pics = (r.p || []).filter(U.hasPic).slice(0, 2), all = [], ul = h('ul', { class: 'objs' }, r.see.map(function (o) { var v = U.veil(o[1], 'what this object stands for'); all.push(v); return h('li', null, h('b', null, o[0]), v); })), rb = h('div', { class: 'stack' });
      rb.appendChild(h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: function () { rb.innerHTML = ''; U.recallRun(rb, r.q.map(function (q, n) { return { id: 'pr:' + P.id + '.' + r.id + '.' + n, type: T.fact, unit: P.u, field: P.f, ask: q[0], hints: ['Think of the objects in ' + r.n.toLowerCase() + '.', (r.see[n] || r.see[0])[0]], say: q[1] }; }), { again: U.route, againT: 'Return to the room' }); } }, 'Answer the questions of this room')));
      return h('div', { class: 'stack loose room f-' + P.f }, h('div', { class: 'row between' }, h('span', { class: 'small muted' }, 'Room ' + (i + 1) + ' of ' + P.rooms.length + ', ' + r.th.toLowerCase()), h('a', { class: 'small', href: base + P.id }, 'Return to the plan')), h('h2', null, r.n), h('p', null, r.tx), pics.length ? h('div', { class: 'evp-pics n' + pics.length }, pics.map(function (p) { return U.pic(p); })) : null,
        h('p', { class: 'small muted' }, 'Look at each object and say what it stands for before you uncover the fact. The objects are invented; the facts are not.'), ul, h('div', { class: 'row' }, h('button', { class: 'btn', onclick: function () { all.forEach(function (v) { if (v.classList.contains('veil')) v.click(); }); } }, 'Uncover them all')), rb,
        r.lib && r.lib.length ? h('p', { class: 'small' }, 'Read further: ', r.lib.map(U.sourceOf).filter(Boolean).map(function (b, k) { return [k ? '; ' : '', h('a', { href: '#source-' + b.id }, h('i', null, b.title)), ', ' + b.author]; })) : null,
        h('div', { class: 'row between' }, i ? h('a', { class: 'btn', href: base + P.id + '-' + P.rooms[i - 1].id }, 'Back to ' + P.rooms[i - 1].n.toLowerCase()) : h('span'), i < P.rooms.length - 1 ? h('a', { class: 'btn primary', href: base + P.id + '-' + P.rooms[i + 1].id }, 'Go on to ' + P.rooms[i + 1].n.toLowerCase()) : h('a', { class: 'btn primary', href: base + P.id }, 'Leave the building')));
    }
    function walk() {
      var list = []; P.rooms.forEach(function (r) { r.see.slice(0, 3).forEach(function (o, n) { list.push({ id: 'pr:' + P.id + '.' + r.id + '.o' + n, type: T.fact, unit: P.u, field: P.f, ask: 'In ' + r.n.toLowerCase() + ': ' + o[0] + ' What does it stand for?', hints: ['The room is devoted to ' + r.th.toLowerCase() + '.'], say: o[1] }); }); });
      out.innerHTML = ''; out.appendChild(h('h2', null, P.t)); var b = h('div', { class: 'stack' }); out.appendChild(b); U.recallRun(b, list, { title: 'The walk', again: U.route, againT: 'Return to the plan' });
    }
  };
  /* <palace>.<room>.<question> or <palace>.<room>.o<object> */
  J.CARDS.pr = function (ref) {
    var a = ref.split('.'), P = J.PALACES.filter(function (p) { return p.id === a[0]; })[0], r = P && P.rooms.filter(function (q) { return q.id === a[1]; })[0], o = r && a[2].charAt(0) === 'o' ? r.see[+a[2].slice(1)] : null, q = r && !o ? r.q[+a[2]] : null; if (!o && !q) return null;
    return { id: 'pr:' + ref, type: T.fact, unit: P.u, field: P.f, ask: o ? 'In ' + r.n.toLowerCase() + ': ' + o[0] + ' What does it stand for?' : q[0], hints: o ? ['The room is devoted to ' + r.th.toLowerCase() + '.'] : ['Think of the objects in ' + r.n.toLowerCase() + '.', (r.see[+a[2]] || r.see[0])[0]], say: o ? o[1] : q[1], more: h('p', { class: 'small' }, h('a', { href: '#timeline-lab-memorise-palace-' + P.id + '-' + r.id }, 'Go to the room')) };
  };
  var about = MEM.about; MEM.about = function (id) { if (id.slice(0, 3) !== 'pr:') return about(id); var x = id.slice(3).split('.'), P = J.PALACES.filter(function (p) { return p.id === x[0]; })[0], r = P && P.rooms.filter(function (q) { return q.id === x[1]; })[0]; return r ? { t: r.n + ', ' + r.th.toLowerCase(), href: 'timeline-lab-memorise-palace-' + P.id + '-' + r.id, f: J.field(P.f), kind: 'Memory palace' } : null; };
})(window.JRF);
