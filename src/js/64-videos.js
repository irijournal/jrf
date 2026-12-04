/* Video lectures tracker: the Paper 1 Video Tracker layout, for History Paper 2 and Paper 1.
   Every lecture is a tile: tap once when watched (10 XP), again when revised (+5 XP and a star), a third time clears it.
   State lives in S.vid = { it: { itemId: { s: 1|2, w: watchedDay, r: revisedDay, x: xpGiven } }, goal, cnt: { sourceId: videos } } */
(function (J) {
  'use strict';
  var U = J.UI, h = U.h, V = J.videos;
  var YT = 'https://www.youtube.com/';
  var PL = function (id) { return YT + 'playlist?list=' + id; };
  var WV = function (v) { return YT + 'watch?v=' + v; };
  var YS = function (q) { return YT + 'results?search_query=' + encodeURIComponent(q); };
  var DOW = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
  var tab = 'p2', openSet = {}, popId = null;

  function st() { var S = J.S(); if (!S.vid) S.vid = { it: {}, goal: 3, cnt: {} }; if (!S.vid.cnt) S.vid.cnt = {}; return S.vid; }
  function countOf(src) { var c = st().cnt[src.id]; return c ? c : (src.vids ? src.vids.length : (src.count || 0)); }
  function itemsOf(src) {
    if (src.vids) return src.vids.map(function (v, i) { return { id: src.id + '-' + (i + 1), n: i + 1, title: v[1], vid: v[0], src: src }; });
    var n = Math.min(300, countOf(src)), out = [];
    for (var i = 1; i <= n; i++) out.push({ id: src.id + '-' + i, n: i, title: null, src: src });
    return out;
  }
  function stOf(id) { var o = st().it[id]; return (o && o.s) || 0; }
  function allSecs() { return V.p2.concat(V.p1); }
  function secItems(sec) { var out = []; sec.src.forEach(function (s) { out = out.concat(itemsOf(s)); }); return out; }

  function calc() {
    var td = J.date.today(), per = {}, watched = 0, revised = 0, xpT = 0, v = st();
    Object.keys(v.it).forEach(function (k) {
      var o = v.it[k]; if (!o || !o.s) return; watched++;
      if (o.w) { per[o.w] = (per[o.w] || 0) + 1; if (o.w === td) xpT += 10; }
      if (o.s === 2) { revised++; if (o.r) { per[o.r] = (per[o.r] || 0) + 1; if (o.r === td) xpT += 5; } }
    });
    var streak = 0, d = per[td] ? td : J.date.add(td, -1); while (per[d]) { streak++; d = J.date.add(d, -1); }
    var best = 0, run = 0, prev = null; Object.keys(per).sort().forEach(function (x) { run = prev && J.date.diff(prev, x) === 1 ? run + 1 : 1; if (run > best) best = run; prev = x; });
    var goalDays = Object.keys(per).filter(function (x) { return per[x] >= (v.goal || 3); }).length;
    var secDone = allSecs().filter(function (s) { var it = secItems(s); return it.length && it.every(function (x) { return stOf(x.id) > 0; }); });
    return { td: td, per: per, watched: watched, revised: revised, xpT: xpT, streak: streak, best: best, goalDays: goalDays, todayN: per[td] || 0, secDone: secDone };
  }

  function tick(id, src) {
    var v = st(), td = J.date.today(), o = v.it[id] || { s: 0 }, before = calc();
    if (!o.s) { o.s = 1; o.w = td; }
    else if (o.s === 1) { o.s = 2; o.r = td; }
    else { delete v.it[id]; o = null; }
    if (o) v.it[id] = o;
    popId = id;
    var gain = 0;
    if (o && o.s === 1 && !(o.x & 1)) { o.x = (o.x || 0) | 1; gain = 10; }
    if (o && o.s === 2 && !(o.x & 2)) { o.x = (o.x || 0) | 2; gain = 5; }
    if (gain) J.addXP(gain, 'video'); else J.save();
    var after = calc(), g = v.goal || 3;
    if (!o) U.toast('Cleared');
    else if (after.secDone.length > before.secDone.length) { U.toast('Section complete. Shabaash!'); U.burst(); U.sound('level'); }
    else if (before.todayN < g && after.todayN >= g) { U.toast('Daily lecture goal met.'); U.burst(); U.sound('good'); }
    else U.toast(o.s === 2 ? 'Revised: +5 XP and a star' : 'Watched: +10 XP');
    draw();
  }

  var root = null;
  function draw() { if (!root) return; var y = window.scrollY; root.innerHTML = ''; render(root); window.scrollTo(0, y); }

  function ring(C) {
    var g = st().goal || 3, f = Math.min(1, C.todayN / g), L = 2 * Math.PI * 52;
    var el = h('div', { class: 'vring' + (C.todayN >= g ? ' met' : ''), 'aria-hidden': 'true' });
    el.innerHTML = '<svg viewBox="0 0 120 120"><circle class="bgc" cx="60" cy="60" r="52"/><circle class="fgc" cx="60" cy="60" r="52" stroke-dasharray="' + L.toFixed(1) + '" stroke-dashoffset="' + (L * (1 - f)).toFixed(1) + '"/></svg><div class="mid"><div><b>' + C.todayN + '</b><small>of ' + g + ' today</small></div></div>';
    return el;
  }

  function band(C) {
    var tot = 0, done = 0;
    allSecs().forEach(function (s) { secItems(s).forEach(function (it) { tot++; if (stOf(it.id)) done++; }); });
    return h('header', { class: 'vband' },
      h('p', { class: 'kick' }, 'UGC NET JRF History · Paper 2 Units I–X + Paper 1 · free lectures on YouTube'),
      h('h1', null, 'Video Lectures Tracker'),
      h('div', { class: 'vscore' }, ring(C),
        h('div', { class: 'vstats' },
          h('div', null, h('b', null, String(C.xpT)), h('span', null, 'XP from lectures today')),
          h('div', { class: 'fl' }, h('b', null, String(C.streak)), h('span', null, 'day lecture streak')),
          h('div', { class: 'lvl' }, h('div', { class: 'row between' }, h('b', { style: { fontSize: '16px' } }, done + ' of ' + tot + ' lectures'), h('span', { style: { font: '500 13px var(--f-body)', color: '#6b5c52' } }, C.revised + ' revised')),
            h('div', { class: 'tr' }, h('i', { style: { width: (tot ? done / tot * 100 : 0) + '%' } }))))));
  }

  function todayCard(C) {
    var v = st(), g = v.goal || 3, rows = [];
    Object.keys(v.it).forEach(function (k) { var o = v.it[k]; if (o.w === C.td) rows.push([k, false]); if (o.s === 2 && o.r === C.td) rows.push([k, true]); });
    var name = function (k) { var it = findItem(k); return it ? label(it) : k; };
    return h('section', { class: 'card', 'aria-labelledby': 'vt-h' },
      h('div', { class: 'row between' }, h('h2', { id: 'vt-h' }, 'Today'), C.todayN >= g ? h('span', { class: 'vstamp full' }, 'Goal met') : C.todayN ? h('span', { class: 'vstamp' }, 'Floor done') : null),
      h('div', { class: 'row between' }, h('span', { class: 'muted small' }, 'Daily goal (lectures)'),
        h('div', { class: 'seg', role: 'group', 'aria-label': 'Daily goal' }, [1, 2, 3, 4, 5, 6].map(function (n) { return h('button', { 'aria-pressed': String(g === n), onclick: function () { v.goal = n; J.save(); draw(); } }, String(n)); }))),
      rows.length ? h('ul', { class: 'vtoday' }, rows.map(function (r) { return h('li', null, h('i', { class: r[1] ? 'rv' : '' }, r[1] ? '★' : '+'), h('span', null, (r[1] ? 'Revised: ' : '') + name(r[0]))); }))
        : h('p', { class: 'muted small' }, 'Nothing ticked yet today. One lecture is the floor; the goal is a good day.'),
      h('p', { class: 'muted small' }, 'On mock or exam days set the goal to 1. Any day with one lecture keeps the streak.'));
  }

  function findItem(k) {
    var cut = k.lastIndexOf('-'), sid = k.slice(0, cut), n = +k.slice(cut + 1), found = null;
    allSecs().forEach(function (s) { s.src.forEach(function (src) { if (src.id === sid) found = { id: k, n: n, src: src, sec: s, title: src.vids && src.vids[n - 1] ? src.vids[n - 1][1] : null, vid: src.vids && src.vids[n - 1] ? src.vids[n - 1][0] : null }; }); });
    return found;
  }
  function label(it) { return it.title ? it.title : it.src.t + ', video ' + it.n; }
  function link(it) { return it.vid ? WV(it.vid) : PL(it.src.pl); }

  function nextCard() {
    var secs = tab === 'p2' ? V.p2 : V.p1, picks = [];
    secs.forEach(function (s) {
      s.src.forEach(function (src) {
        var items = itemsOf(src); if (!items.length) return;
        var d = items.filter(function (x) { return stOf(x.id) > 0; }).length;
        if (d < items.length && (d > 0 || picks.length < 3)) picks.push({ src: src, sec: s, f: d / items.length, it: items.filter(function (x) { return !stOf(x.id); })[0] });
      });
    });
    picks.sort(function (a, b) { return b.f - a.f; });
    picks = picks.filter(function (p) { return p.f > 0; }).concat(picks.filter(function (p) { return p.f === 0; })).slice(0, 3);
    return h('section', { class: 'card', 'aria-labelledby': 'vn-h' }, h('h2', { id: 'vn-h' }, 'Up next'),
      h('p', { class: 'muted small' }, picks.some(function (p) { return p.f > 0; }) ? 'Courses you have started come first: finishing beats starting.' : 'Tap a tile to start. Set the number of videos for a playlist to get its tiles.'),
      picks.length ? picks.map(function (p) {
        return h('div', { class: 'vnx' }, h('span', { class: 'en' }, p.sec.t + ' · ' + Math.round(p.f * 100) + '% done'),
          h('b', null, p.it.title || p.src.t), h('span', { class: 'muted small' }, p.it.title ? p.src.t : 'In the playlist, play video ' + p.it.n),
          h('div', { class: 'row' }, h('a', { class: 'btn ghost small', href: link(p.it), target: '_blank', rel: 'noopener' }, U.icon('play', 16), 'Open on YouTube'),
            h('button', { class: 'btn primary small', onclick: function () { tick(p.it.id, p.src); } }, 'Mark watched')));
      }) : h('p', { class: 'muted' }, 'Everything here is done. Time for PYQs and mocks.'));
  }

  function progCard(C) {
    var bar = function (lb, a, b) { return h('div', null, h('div', { class: 'row between small' }, h('span', null, lb), h('b', { class: 'mono' }, a + ' / ' + b)), U.bar(b ? a / b * 100 : 0)); };
    var p2 = 0, p2t = 0, p1 = 0, p1t = 0;
    V.p2.forEach(function (s) { secItems(s).forEach(function (it) { p2t++; if (stOf(it.id)) p2++; }); });
    V.p1.forEach(function (s) { secItems(s).forEach(function (it) { p1t++; if (stOf(it.id)) p1++; }); });
    return h('section', { class: 'card', 'aria-labelledby': 'vp-h' }, h('h2', { id: 'vp-h' }, 'Progress'),
      bar('History (Paper 2) lectures with known length', p2, p2t), bar('Paper 1 lectures', p1, p1t), bar('Revised', C.revised, Math.max(C.watched, 1)),
      h('p', { class: 'muted small' }, 'Sections finished: ' + C.secDone.length + ' · best streak: ' + C.best + ' day' + (C.best === 1 ? '' : 's')));
  }

  function srcBlock(src) {
    var items = itemsOf(src), d = items.filter(function (x) { return stOf(x.id) > 0; }).length;
    var head = h('div', { class: 'sh' },
      h('div', null, h('b', null, src.t),
        h('div', { class: 'meta' }, h('span', { class: 'vtag' }, src.kind), src.by + ' · ' + src.lang + (items.length ? ' · ' + d + ' of ' + items.length : ''))),
      src.pl ? h('a', { class: 'btn small', href: PL(src.pl), target: '_blank', rel: 'noopener' }, U.icon('play', 16), 'Open playlist') : null);
    var body;
    if (src.vids) {
      body = h('ul', { class: 'vrows' }, items.map(function (it) {
        var s = stOf(it.id);
        return h('li', null, h('button', { class: 'vtick s' + s, 'aria-label': it.title + (s === 2 ? ', revised' : s === 1 ? ', watched' : ', not watched'), onclick: function () { tick(it.id, src); } }, h('i')),
          h('span', { class: 't' + (s ? ' dn' : '') }, it.title), h('a', { class: 'vlink', href: WV(it.vid), target: '_blank', rel: 'noopener' }, 'Watch'));
      }));
    } else if (items.length) {
      body = h('div', { class: 'vtiles' }, items.map(function (it) {
        var s = stOf(it.id);
        return h('button', { class: 'vtile s' + s + (popId === it.id ? ' pop' : ''), 'aria-label': src.t + ', video ' + it.n + (s === 2 ? ', revised' : s === 1 ? ', watched' : ', not watched'), onclick: function () { tick(it.id, src); } }, String(it.n));
      }));
    }
    var cnt = null;
    if (!src.vids) {
      var inp = h('input', { type: 'number', min: '1', max: '300', inputmode: 'numeric', value: items.length || '', 'aria-label': 'Number of videos in ' + src.t, placeholder: 'e.g. 24' });
      cnt = h('form', { class: 'vcount', onsubmit: function (e) { e.preventDefault(); var n = Math.max(0, Math.min(300, parseInt(inp.value, 10) || 0)); st().cnt[src.id] = n; J.save(); U.toast(n ? n + ' tiles ready' : 'Count cleared'); draw(); } },
        h('span', null, items.length ? 'Videos in this playlist:' : 'Open the playlist, then type how many videos it has to get one tile per lecture:'), inp, h('button', { class: 'btn small', type: 'submit' }, items.length ? 'Update' : 'Make tiles'));
    }
    return h('div', { class: 'vsrc' }, head, src.why ? h('p', { class: 'why' }, src.why) : null, body, cnt);
  }

  function secBlock(sec) {
    var items = secItems(sec), d = items.filter(function (x) { return stOf(x.id) > 0; }).length, t = items.length, full = t && d === t;
    var det = h('details', { class: 'vunit' + (full ? ' done' : ''), open: openSet[sec.id] ? true : null, ontoggle: function () { openSet[sec.id] = det.open; } },
      h('summary', null, h('span', { class: 'vun' }, sec.n.length > 3 ? sec.n.slice(0, 3) : sec.n),
        h('span', { class: 'vut' }, h('b', null, sec.t), h('small', null, sec.units + ' · ' + sec.src.length + ' source' + (sec.src.length > 1 ? 's' : '')), h('span', { class: 'trk' }, h('i', { style: { width: (t ? d / t * 100 : 0) + '%' } }))),
        h('span', { class: 'vup' }, t ? d + ' / ' + t : '—')),
      h('div', { class: 'vbody' }, sec.why ? h('p', { class: 'muted small' }, sec.why) : null,
        sec.src.map(srcBlock),
        V.search[sec.id] ? h('div', null, h('p', { class: 'eyebrow' }, 'Quick YouTube searches'), h('div', { class: 'vsearch' }, V.search[sec.id].map(function (q) { return h('a', { href: YS(q), target: '_blank', rel: 'noopener' }, q); }))) : null,
        h('div', { class: 'vlegend' }, h('span', null, h('i', { style: { border: '2px dashed #e8c9ae', background: 'var(--surface-2)' } }), 'Not yet'), h('span', null, h('i', { style: { background: 'var(--or)' } }), 'Watched, 10 XP'), h('span', null, h('i', { style: { background: 'var(--ink)' } }), 'Revised, 5 XP more'), h('span', null, 'A third tap clears it'))));
    return det;
  }

  function badgesCard(C) {
    var B = [['1', 'First lecture', C.watched >= 1], ['3', '3-day streak', C.best >= 3], ['7', '7-day streak', C.best >= 7], ['14', '14-day streak', C.best >= 14], ['G', 'A goal day', C.goalDays >= 1], ['25', '25 lectures', C.watched >= 25], ['50', '50 lectures', C.watched >= 50], ['100', '100 lectures', C.watched >= 100], ['★', '25 revised', C.revised >= 25]]
      .concat(allSecs().map(function (s) { return [s.n.length > 3 ? s.n.slice(0, 3) : s.n, s.t, C.secDone.indexOf(s) >= 0]; }));
    var got = B.filter(function (b) { return b[2]; }).length;
    return h('section', { class: 'card', 'aria-labelledby': 'vb-h' }, h('div', { class: 'row between' }, h('h2', { id: 'vb-h' }, 'Badges'), h('span', { class: 'muted small' }, got + ' of ' + B.length)),
      h('div', { class: 'vbadges' }, B.map(function (b) { return h('div', { class: 'vbd' + (b[2] ? ' on' : '') }, h('div', { class: 'seal' }, b[0]), b[1]); })));
  }

  function histCard(C) {
    var days = []; for (var i = 13; i >= 0; i--) days.push(J.date.add(C.td, -i));
    var mx = Math.max(st().goal || 3, Math.max.apply(null, days.map(function (d) { return C.per[d] || 0; })));
    return h('section', { class: 'card', 'aria-labelledby': 'vh-h' }, h('h2', { id: 'vh-h' }, 'Last 14 days'), h('p', { class: 'muted small' }, 'Lectures watched or revised each day.'),
      h('div', { class: 'vhist' }, days.map(function (d) {
        var n = C.per[d] || 0, dt = J.date.parse(d);
        return h('div', { class: 'vhb' + (d === C.td ? ' td' : '') }, h('b', null, n ? String(n) : ''), h('i', { class: n ? '' : 'z', style: { height: (n ? Math.max(8, n / mx * 90) : 3) + 'px' } }), h('small', null, d === C.td ? 'Today' : DOW[dt.getDay()] + ' ' + dt.getDate()));
      })));
  }

  function methodCard() {
    return h('section', { class: 'card', 'aria-labelledby': 'vm-h' }, h('h2', { id: 'vm-h' }, 'How to study from a lecture'),
      h('ol', { class: 'small', style: { margin: 0, paddingLeft: '20px', display: 'grid', gap: '6px' } },
        h('li', null, h('b', null, 'Before: '), 'open the matching topic in Learn and read the pointers for 5 minutes, so the lecture lands on something.'),
        h('li', null, h('b', null, 'During: '), 'watch at 1.25× to 1.5×. Pause at every list, year or name and write it in your own words.'),
        h('li', null, h('b', null, 'After: '), 'do 15 practice questions of that unit the same day. Mistakes come back in Revise automatically.'),
        h('li', null, h('b', null, 'Revise: '), 'second tap on the tile when you rewatch or read your notes after a week. Stars mean you revised.'),
        h('li', null, h('b', null, 'One course per unit: '), 'finish one playlist; use the others only for topics your first teacher explained badly.')),
      h('p', { class: 'muted small' }, 'Playlists were checked on YouTube in ' + V.checked + '. Creators add or remove videos: if a count looks wrong, change it under the playlist. Lectures belong to their creators.'));
  }

  J.V.videos = function (wrap) {
    root = wrap; wrap.classList.add('wide');
    U.cleanup = function () { root = null; };
    render(wrap);
  };
  function render(wrap) {
    var C = calc();
    if (!Object.keys(openSet).length) { var first = (tab === 'p2' ? V.p2 : V.p1)[tab === 'p2' ? 1 : 0]; if (first) openSet[first.id] = true; }
    wrap.appendChild(band(C));
    wrap.appendChild(h('div', { class: 'vtabs', role: 'group', 'aria-label': 'Paper' },
      h('button', { 'aria-pressed': String(tab === 'p2'), onclick: function () { tab = 'p2'; draw(); } }, 'History · Paper 2'),
      h('button', { 'aria-pressed': String(tab === 'p1'), onclick: function () { tab = 'p1'; draw(); } }, 'Paper 1 (Kumar Bharat)')));
    var secs = tab === 'p2' ? V.p2 : V.p1;
    wrap.appendChild(h('div', { class: 'vgrid' },
      h('div', { class: 'vside' }, todayCard(C), nextCard(), progCard(C), methodCard()),
      h('div', { class: 'vmain' },
        h('div', { class: 'row between' }, h('h2', null, tab === 'p2' ? 'History units and courses' : 'Paper 1 units'), h('span', { class: 'muted small' }, 'Tap a tile once when watched, again when revised')),
        secs.map(secBlock), badgesCard(C), histCard(C))));
    popId = null;
  }
})(window.JRF);
