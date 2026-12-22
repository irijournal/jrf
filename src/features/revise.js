/* The revision centre: topics, flashcards and questions brought back when recall is estimated to have faded. */
(function (J) {
  'use strict';
  var U = J.UI, h = U.h, G = J.G, D = J.date;
  function cap() { return J.S().prefs.newCards || 25; }

  /* Cards due now: reviews first, in a shuffled order that is fixed for the day, then new cards up to the daily limit */
  function dueQueue(unit) {
    var S = J.S(), dn = D.num(), rev = [], fresh = [];
    for (var id in S.cards) { var c = S.cards[id]; if (c[1] > dn) continue; if (unit) { var cd = J.getCard(id); if (!cd || (cd.u !== unit && cd.tid !== unit)) continue; } if (c[2] > 0) rev.push(id); else fresh.push(id); }
    return J.shuffle(rev, J.rng(dn)).concat(fresh.slice(0, unit ? 60 : Math.max(0, cap() - (J.dayLog().newCards || 0))));
  }
  J.dueQueue = dueQueue;

  /* Recall cards for one topic: its own key terms, then the fact tables that belong to it */
  J.recallIds = function (topic, unit) {
    var T = topic && J.topic(topic), own = T ? J.cardsForTopic(topic).map(function (c) { return c.id; }) : [], more = [];
    J.pairs.forEach(function (p) { if (topic ? J.CLASS.pairs[p.id] === topic : p.u === unit) p.items.forEach(function (_, i) { more.push('p|' + p.id + '|' + i); }); });
    J.dyn.forEach(function (d) { if (topic ? J.CLASS.dyn[d.id] === topic : d.u === unit) d.kings.forEach(function (_, i) { more.push('k|' + d.id + '|' + i); }); });
    return own.concat(J.shuffle(more, J.rng(Date.now()))).filter(function (id) { return J.getCard(id); }).slice(0, 25);
  };

  J.V.revise = function (root) {
    var S = J.S(), topics = J.topicsDue(), queue = dueQueue(), qs = J.mistakesDue(), mins = Math.round(topics.length * 5 + queue.length * 0.35 + Math.min(40, qs.length) * 1);
    root.appendChild(U.pageHead('Revision centre', 'Reviews are spaced by how firmly each item has been held: every successful recall lengthens the interval, and every lapse shortens it.'));
    root.appendChild(h('section', { class: 'card hero' }, h('p', { class: 'what' }, topics.length + queue.length + qs.length ? 'About ' + U.mins(Math.max(1, mins)) + ' of revision is due today' : 'Nothing is due today'), U.meta4([['Topics', String(topics.length)], ['Flashcards', String(queue.length)], ['Questions', String(qs.length)], ['Estimated retention', (function () { var r = J.learner.retention(); return r.n >= 20 ? Math.round(r.v * 100) + '%' : 'Too few items'; })()]]),
      h('div', { class: 'row' }, queue.length ? h('a', { class: 'btn herb big', href: '#cards' }, 'Review the flashcards') : null, qs.length ? h('button', { class: 'btn' + (queue.length ? '' : ' herb big'), onclick: function () { J.startQuiz({ ids: J.shuffle(qs, J.rng(Date.now())).slice(0, 30), title: 'Questions due for review' }); } }, 'Answer the questions') : null, !queue.length && !qs.length && !topics.length ? h('a', { class: 'btn herb big', href: '#today' }, 'Return to today\u2019s plan') : null)));

    var ts = h('section', { class: 'stack' }, h('h2', null, 'Topics due'));
    if (!topics.length) ts.appendChild(h('p', { class: 'muted' }, J.learnedCount() ? 'No topic is due today.' : 'When a topic has been studied, it returns here after 1, 3, 7, 14, 30 and 60 days.'));
    else ts.appendChild(h('ul', { class: 'linklist' }, topics.map(function (id) {
      var t = J.topic(id), st = S.topics[id], late = D.diff(st.next, D.today());
      return h('li', null, h('div', null, h('b', null, t.t), h('div', { class: 'small muted' }, 'Revision ' + ((st.revs || 0) + 1) + (late > 0 ? ', ' + U.n(late, 'day') + ' overdue' : ', due today'))), h('button', { class: 'btn small primary', onclick: function () { S.learnMode = 'recall'; J.save(); U.go('learn-' + id); } }, 'Recall and check'));
    })));
    root.appendChild(ts);

    /* what the coming week holds */
    var dn = D.num(), week = [], k;
    for (k = 0; k < 7; k++) week.push({ l: k ? U.date(D.add(D.today(), k), { short: 1 }) : 'Today', d: U.date(D.add(D.today(), k), { wd: 1 }), a: 0 });
    Object.keys(S.cards).forEach(function (id) { var c = S.cards[id]; if (!c[2]) return; var x = Math.max(0, c[1] - dn); if (x < 7) week[x].a++; });
    Object.keys(S.q).forEach(function (id) { var r = S.q[id]; if (!r[4]) return; var x = Math.max(0, r[4] - dn); if (x < 7) week[x].a++; });
    Object.keys(S.topics).forEach(function (id) { var t = S.topics[id]; if (t.st < 2 || !t.next) return; var x = Math.max(0, D.diff(D.today(), t.next)); if (x < 7) week[x].a++; });
    if (week.some(function (x) { return x.a; })) root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Reviews over the next seven days'), h('p', { class: 'muted small' }, 'Topics, cards and questions already scheduled. Work added today will add to these figures.'), U.chart.columns({ label: 'Reviews scheduled for each of the next seven days', points: week, names: ['reviews'] })));

    /* retention retests */
    var old = Object.keys(S.topics).filter(function (id) { var t = S.topics[id]; return t.st >= 2 && t.learnedAt && D.diff(t.learnedAt, D.today()) >= 14 && J.topic(id); });
    if (old.length) {
      root.appendChild(h('section', { class: 'stack' }, h('h2', null, 'Retention retests'), h('p', { class: 'muted' }, 'A retest puts five unseen questions on a topic studied at least two weeks ago, so that its score measures what has been retained and not what was just read.'),
        h('ul', { class: 'linklist' }, old.sort(function (a, b) { return ((S.retest[a] || {}).at || '') < ((S.retest[b] || {}).at || '') ? -1 : 1; }).slice(0, 6).map(function (id) {
          var r = S.retest[id]; return h('li', null, h('div', null, h('b', null, J.topic(id).t), h('div', { class: 'small muted' }, 'Studied on ' + U.date(S.topics[id].learnedAt) + (r ? '. Last retest: ' + r.c + ' of ' + r.n + ' on ' + U.date(r.at) : '. Not retested yet'))),
            h('button', { class: 'btn small', onclick: function () { J.need(['practice']).then(function () { var p = J.QZ.pool({ topic: id }), un = p.filter(function (x) { return !S.q[x]; }); if (p.length < 5) p = un = J.QZ.pool({ units: [J.topic(id).u] }); J.startQuiz({ ids: G.sample(un.length >= 5 ? un : p, 5, 'rt' + Date.now()), title: 'Retest: ' + J.topic(id).t, mode: 'test', topic: id, retest: id }); }); } }, 'Retest'));
        }))));
    }

    var n = Object.keys(S.cards).length;
    root.appendChild(h('section', { class: 'stack' }, h('h2', null, 'The card deck'), h('p', null, (n ? 'The deck holds ' + U.num(n) + ' cards. ' : 'Cards enter the deck when a topic is marked as studied. ') + 'Up to ' + cap() + ' new cards are introduced each day, a limit that can be changed in ', h('a', { href: '#tweaks' }, 'Settings'), '.'),
      U.fold('Add the fact cards of a unit', h('div', { class: 'stack' }, h('p', { class: 'muted small' }, 'Fact cards cover authors and works, sites, reigns, Acts and dates. They can be added before the unit has been read.'), h('div', { class: 'togglechips' }, J.units.map(function (u) { return h('button', { onclick: function () { var k = J.unlockUnitCards(u.id); U.toast(k ? U.n(k, 'card') + ' added from ' + J.unitLabel(u, 1) : 'This unit\u2019s cards are already in the deck'); U.route(); } }, J.unitLabel(u, 0)); }))))));
  };

  /* ---------- flashcards ---------- */
  var RATE = [['Forgotten', 0, 'bad'], ['Difficult', 1, ''], ['Remembered', 2, 'good'], ['Immediate', 3, 'primary']];
  J.startCardSession = function (ids, title, back) { J.cardSession = { ids: ids.slice(), title: title, back: back || (location.hash.slice(1) || 'revise') }; if (location.hash === '#cards-session') U.route(); else U.go('cards-session'); };
  J.V.cards = function (root, param) {
    var S = J.S(), sess = param === 'session' ? J.cardSession : null, T = !sess && param && J.topic(param), un = !sess && param && J.unit(param), q = sess ? sess.ids.slice() : param === 'session' ? [] : dueQueue(param || ''), i = 0, flipped = false, n = [0, 0, 0, 0], total = q.length;
    U.crumbs([['Revision centre', 'revise'], [sess ? sess.title : T ? T.t : un ? J.unitLabel(un, 1) : 'Flashcards']]);
    var box = h('div', { class: 'stack cardrun' }); root.appendChild(h('h1', { class: 'qtitle' }, sess ? sess.title : T ? 'Cards: ' + T.t : un ? 'Cards: ' + J.unitLabel(un, 1) : 'Flashcards')); root.appendChild(box);
    function draw() {
      box.innerHTML = '';
      while (i < q.length && !J.getCard(q[i])) i++;
      if (i >= q.length) {
        var done = n[0] + n[1] + n[2] + n[3], c = J.dueCounts();
        box.appendChild(h('section', { class: 'card hero' }, h('p', { class: 'what' }, done ? U.n(done, 'card') + ' reviewed' : 'No card is due here'), done ? U.meta4(RATE.map(function (r) { return [r[0], String(n[r[1]])]; })) : h('p', null, 'Cards enter the deck as topics are marked as studied, and return when recall is estimated to have faded.'), h('div', { class: 'row' }, h('a', { class: 'btn herb big', href: '#' + (sess ? sess.back : 'revise') }, sess ? 'Return' : 'Back to the revision centre'), c.cards && done ? h('button', { class: 'btn', onclick: U.route }, 'Review more cards') : null)));
        return;
      }
      var id = q[i], c = J.getCard(id), r = S.cards[id];
      box.appendChild(h('div', { class: 'row between small muted' }, h('span', null, 'Card ' + (i + 1) + ' of ' + q.length), h('span', null, !r || !r[2] ? 'New' : r[6] ? 'Forgotten ' + (r[6] === 1 ? 'once' : r[6] + ' times') : 'Under review')));
      box.appendChild(U.bar(U.pct(i, q.length), 'thin', 'Progress through the cards'));
      var fl = h('button', { class: 'flash' + (flipped ? ' flipped' : ''), 'aria-live': 'polite', onclick: flip }, h('span', { class: 'small muted' }, c.src), h('span', { class: 'front' }, U.mdEl('span', c.front)), flipped ? h('span', { class: 'back' }, U.mdEl('span', c.back)) : h('span', { class: 'small muted' }, 'Say the answer to yourself, then turn the card'));
      box.appendChild(fl);
      if (flipped) box.appendChild(h('div', { class: 'rate', role: 'group', 'aria-label': 'How well did you remember it?' }, RATE.map(function (x) { return h('button', { class: 'btn ' + x[2], onclick: function () { rate(x[1]); } }, x[0], h('span', { class: 'small' }, J.nextGap(id, x[1]))); })));
      else box.appendChild(h('button', { class: 'btn primary big block', onclick: flip }, 'Turn the card'));
      box.appendChild(h('div', { class: 'row between small' }, S.prefs.keys ? h('span', { class: 'muted hide-phone' }, 'Space turns the card; keys 1 to 4 rate it.') : h('span'), h('span', { class: 'row' }, U.speaker('Read aloud', function () { return [U.plain(c.front)].concat(flipped ? [U.plain(c.back)] : []); }), c.tid ? h('a', { href: '#learn-' + c.tid }, 'Open the topic') : null)));
      if (flipped) { var b = box.querySelector('.rate button:nth-child(3)'); if (b) b.focus({ preventScroll: true }); } else fl.focus({ preventScroll: true });
    }
    function flip() { flipped = !flipped; draw(); }
    function rate(r) {
      var id = q[i]; if (S.cards[id] && S.cards[id][2] === 0) { var l = J.dayLog(); l.newCards = (l.newCards || 0) + 1; }
      J.rateCard(id, r); U.sound(r ? 'good' : 'bad'); n[r]++; if (!r && q.length < total + 40) q.push(id); i++; flipped = false; draw();     // a forgotten card returns within the session
    }
    function key(e) { if (e.ctrlKey || e.metaKey || e.altKey || !S.prefs.keys || document.querySelector('.scrim') || (e.target.closest && e.target.closest('input, textarea, a'))) return; if ((e.key === ' ' || e.key === 'Enter') && !(flipped && e.target.closest && e.target.closest('.rate'))) { e.preventDefault(); if (i < q.length) flip(); } else if (flipped && /^[1-4]$/.test(e.key)) rate(+e.key - 1); }
    document.addEventListener('keydown', key); U.cleanup = function () { document.removeEventListener('keydown', key); }; draw();
  };
})(window.JRF);
