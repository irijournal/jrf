/* The timeline lab: a line drawn to scale with four lanes, the record of one event, landmark dates, guided sequences
   and exercises that place an event in relation to the landmarks. */
(function (J) {
  'use strict';
  var U = J.UI, h = U.h, G = J.G, MEM = J.mem, T = MEM.T;
  var WIN = [['pre', 'Before 600 BCE', -7000, -600, .3], ['early', '600 BCE to 1 CE', -600, 1, 3.2], ['classical', '1 to 600 CE', 1, 600, 2.8], ['regional', '600 to 1200', 600, 1200, 3.4], ['sultanate', '1200 to 1526', 1200, 1526, 7.5], ['mughal', '1526 to 1757', 1526, 1757, 12], ['company', '1757 to 1857', 1757, 1857, 26], ['raj', '1857 to 1947', 1857, 1947, 42], ['republic', '1947 to 2020', 1947, 2021, 30]];
  var REG = { in: 'South Asia', wa: 'West and Central Asia', eu: 'Europe', ea: 'East and South-East Asia', af: 'Africa', am: 'The Americas' };
  var CERT = { e: ['Exact date', 'good'], a: ['Approximate date', 'warn'], d: ['Disputed date', 'bad'] };

  /* ---------- one event, whether of the general list ("12") or of the wider world ("w12") ---------- */
  J.ev = function (key) {
    key = String(key); var w = key.charAt(0) === 'w', i = +key.replace('w', ''), e = (w ? J.WORLD : J.events)[i]; if (!e) return null;
    var d = ((w ? J.DOSSIERW : J.DOSSIER) || {})[i] || {}, f = w ? J.field('wor') : J.fieldOf(e.u);
    return { key: key, w: w, i: i, e: e, d: d, f: f, y: e.y, t: e.t, l: d.w || (e.approx ? 'c. ' : '') + G.fmtYear(e.y), c: d.c || (e.approx ? 'a' : 'e'), id: (w ? 'wv:' : 'ev:') + i, r: w ? e.r : J.regionOf(e) };
  };
  /* A title without the year that would give the answer away */
  J.evMask = function (t) { return t.replace(/\s*\((c\.|\d{1,2} \w+)\)/g, '').replace(/\b(Revolt|Act) (of )?\d{4}\b/g, '$1').replace(/\b(of|in) \d{4}\b/g, '').replace(/ 1892$| 1919$| 1935\b/g, '').replace(/\s+([;,.])/g, '$1').replace(/\s{2,}/g, ' ').trim(); };
  var mask = J.evMask;
  function thumb(x) { var p = (x.d.p || []).filter(U.hasPic)[0]; return p ? h('span', { class: 'th' }, U.pic(p, { bare: 'mute' })) : null; }
  function stem(t) { var S = /^(The|First|Second|Third|Fourth|Battle|Treaty|Death|Birth|Accession|Foundation|Construction|Execution|Annexation|Coronation|Conquest|Capital|Start|End|India|Indian|Company|British|Mughals?|Sultan|King|Act|Movement|Congress|Party|National|Government|Policy|Commission|University|Composition|Decline|New|Great|North|South|War|Empire|Charter|Bengal|Madras|Bombay|Delhi)$/, best = '', run = []; (t + ' .').split(/\s+/).forEach(function (w) { var c = w.replace(/[^A-Za-z\u00C0-\u024F'’-]/g, ''); if (/^[A-Z\u00C0-\u00DE]/.test(c) && !S.test(c)) run.push(c.replace(/['’]s$/, '')); else { if (run.join(' ').length > best.length) best = run.join(' '); run = []; } }); return best.length > 3 ? best : ''; }

  /* ---------- small map ---------- */
  U.miniMap = function (pts, o) {
    o = o || {}; pts = pts.filter(function (p) { return p.at && p.at[0] != null; }); if (!pts.length) return null;
    var X = function (a) { return (a[0] - 56) * .93; }, Y = function (a) { return 42 - a[1]; }, xs = pts.map(function (p) { return X(p.at); }), ys = pts.map(function (p) { return Y(p.at); }), cx = (Math.min.apply(null, xs) + Math.max.apply(null, xs)) / 2, cy = (Math.min.apply(null, ys) + Math.max.apply(null, ys)) / 2, w = Math.max(20, (Math.max.apply(null, xs) - Math.min.apply(null, xs)) * 1.7, (Math.max.apply(null, ys) - Math.min.apply(null, ys)) * 2.1), hh = w * .78, u = w / 340, fs = 13.5 * u;
    var land = (J.outline || []).map(function (p) { return '<path d="M' + p.map(function (q) { return X(q).toFixed(2) + ' ' + Y(q).toFixed(2); }).join('L') + 'Z"/>'; }).join(''), s = '<g class="map-land">' + land + '</g>';
    Object.keys(J.rivers || {}).forEach(function (n) { s += '<path class="map-river" stroke-width="' + u + '" d="M' + J.rivers[n].map(function (q) { return X([q[1]]).toFixed(2) + ' ' + Y([0, q[0]]).toFixed(2); }).join('L') + '"/>'; });
    if (o.line && pts.length > 1) s += '<path class="map-track" d="M' + pts.map(function (p) { return X(p.at).toFixed(2) + ' ' + Y(p.at).toFixed(2); }).join('L') + '" stroke-width="' + 2 * u + '"/>';
    pts.forEach(function (p) { var x = X(p.at), y = Y(p.at), left = x > cx + w * .22; s += '<circle cx="' + x + '" cy="' + y + '" r="' + (p.hot === false ? 3.2 : 5.5) * u + '" fill="' + (p.hot === false ? 'var(--muted)' : 'var(--bad)') + '" stroke="var(--surface)" stroke-width="' + 1.5 * u + '"/>'; if (p.n && p.hot !== false) s += '<text class="map-label hot" text-anchor="' + (left ? 'end' : 'start') + '" style="font-size:' + fs + 'px;stroke-width:' + 3 * u + 'px" x="' + (x + (left ? -9 : 9) * u) + '" y="' + (y + fs * .35) + '">' + U.esc(p.n) + '</text>'; });
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('viewBox', [cx - w / 2, cy - hh / 2, w, hh].map(function (v) { return v.toFixed(2); }).join(' ')); svg.setAttribute('class', 'minimap'); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', o.label || 'Map showing ' + U.list(pts.filter(function (p) { return p.n && p.hot !== false; }).map(function (p) { return p.n; }))); svg.innerHTML = s; return svg;
  };

  /* ---------- questions about one event, staged ---------- */
  function kindOf(q) { return /\b(when|which year|what year|date)\b/i.test(q) ? 'date' : /\b(why|cause|reason|explain|how did|consequence|result|effect)\b/i.test(q) ? 'cause' : /\bwhere\b/i.test(q) ? 'place' : /\b(who|whose|whom)\b/i.test(q) ? 'person' : 'fact'; }
  function around(x) { var L = J.LANDMARKS[x.f ? x.f.id : 'wor'] || [], b = null; L.forEach(function (l) { var y = l.w != null ? J.WORLD[l.w] : J.events[l.e]; if (y.y !== x.y && (!b || Math.abs(y.y - x.y) < Math.abs(b.y - x.y))) b = y; }); return b ? 'The nearest landmark date is ' + J.eventYear(b) + ' (' + mask(b.t) + '), ' + U.n(Math.abs(b.y - x.y), 'year') + (b.y < x.y ? ' earlier.' : ' later.') : ''; }
  J.evQuestions = function (key) {
    var x = J.ev(key), d = x.d, out = [{ type: 'date', ask: 'When did this happen? ' + mask(x.t) + '.', hints: ['It belongs to the ' + J.centuryName(J.century(x.y)) + '.', around(x)], say: x.l + '.' + (d.n && x.c !== 'e' ? ' ' + d.n : '') }];
    (d.q || []).forEach(function (q) { out.push({ type: kindOf(q[0]), ask: q[0], hints: ['It concerns ' + mask(x.t) + '.', x.l !== '' ? 'The date is ' + x.l + '.' : ''], say: q[1] }); });
    return out;
  };
  /* The next card for an event asks for the kind of knowledge that has not yet been shown */
  J.evCard = function (key, o) {
    var x = J.ev(key), qs = J.evQuestions(key), r = MEM.rec(x.id), q = qs.filter(function (q) { return !MEM.has(x.id, q.type); })[0] || qs[(r ? r[0] : 0) % qs.length];
    return Object.assign({ id: x.id, type: T[q.type], field: x.f && x.f.id, unit: x.e.u, ask: q.ask, hints: q.hints, say: q.say, more: h('p', { class: 'small' }, h('a', { href: '#event-' + x.key }, 'Open the event')) }, o || {});
  };

  J.CARDS.ev = function (k) { return J.events[+k] ? J.evCard(k) : null; }; J.CARDS.wv = function (k) { return J.WORLD[+k] ? J.evCard('w' + k) : null; };
  /* A sequence is recited from its first stage to its last */
  J.CARDS.sq = function (id) {
    var s = J.SEQ.filter(function (x) { return x.id === id; })[0], L; if (!s) return null; L = J.seqItems(s);
    return { id: 'sq:' + id, type: T.order, unit: s.u, field: s.f, ask: 'Name the ' + L.length + ' stages of this sequence in order.', sub: s.t, hints: ['It begins with this: ' + L[0].t + ', ' + L[0].l + '.', 'It ends with this: ' + L[L.length - 1].t + ', ' + L[L.length - 1].l + '.'], say: h('ol', null, L.map(function (z) { return h('li', null, h('b', null, z.l), ' ' + z.t); })), more: h('p', { class: 'small' }, h('a', { href: '#chronology-games-explore-' + id }, 'Go through the sequence')) };
  };

  /* ---------- the record of an event ---------- */
  J.eventPanel = function (key, o) {
    o = o || {}; var x = J.ev(key), d = x.d, e = x.e, c = CERT[x.c], el = h('article', { class: 'evp' + (x.f ? ' f-' + x.f.id : '') }), pics = (d.p || []).filter(U.hasPic), tp = x.w ? null : J.CLASS.event(e);
    U.add(el, [h('header', { class: 'evp-head' }, h('div', { class: 'row' }, U.field(x.f), h('span', { class: 'pill ' + c[1] }, c[0]), MEM.state(x.id) === 'fresh' ? null : MEM.pill(x.id)), h('p', { class: 'evp-date' }, x.l), h(o.page ? 'h1' : 'h2', null, x.t), d.n ? h('p', { class: 'small muted' }, d.n) : null)]);
    if (pics.length) el.appendChild(h('div', { class: 'evp-pics n' + Math.min(3, pics.length) }, pics.slice(0, 3).map(function (p) { return U.pic(p); })));
    if (d.s) el.appendChild(h('div', { class: 'prose' }, d.s.split('\n').map(function (p) { return U.mdEl('p', p); })));
    else el.appendChild(h('p', null, 'This event is recorded with its date and its place in the syllabus. ', tp && J.topic(tp) ? ['It is discussed in the topic ', h('a', { href: '#learn-' + tp }, J.topic(tp).t), '. '] : null, around(x)));
    if (d.ca || d.co) el.appendChild(h('section', { class: 'evp-cc' }, d.ca ? h('div', null, h('h3', null, 'Causes'), h('ul', null, d.ca.map(function (t) { return h('li', null, t); }))) : null, d.co ? h('div', null, h('h3', null, 'Consequences'), h('ul', null, d.co.map(function (t) { return h('li', null, t); }))) : null));
    if (d.ch && J.CHART_IDS && J.CHART_IDS.indexOf(d.ch) >= 0) el.appendChild(h('p', null, h('a', { class: 'btn', href: '#flowcharts-explore-' + d.ch }, U.icon('flow', 18), 'See the causes and consequences as a flowchart')));
    if (d.who && d.who.length) el.appendChild(h('section', { class: 'stack' }, h('h3', null, 'People'), h('ul', { class: 'folk' }, d.who.map(function (w) { var hid = w[2] && U.hasPic('h-' + w[2]) ? w[2] : null, H = J.histoByName(w[0]); return h('li', null, w[2] && !hid && U.hasPic(w[2]) ? h('span', { class: 'face', style: { '--s': '52px' } }, U.pic(w[2], { bare: 'mute' })) : U.portrait(hid || (H && H.id), w[0], 52), h('span', null, H ? h('a', { href: '#historian-hub-explore-' + H.id }, h('b', null, w[0])) : h('b', null, w[0]), h('span', { class: 'small muted sub' }, w[1]))); }))));
    if (d.at) { var mp = U.miniMap([{ n: d.at[0], at: [d.at[1], d.at[2]] }]); el.appendChild(h('section', { class: 'stack' }, h('h3', null, 'Place'), mp && d.at[1] >= 60 && d.at[1] <= 100 && d.at[2] >= 4 && d.at[2] <= 38 ? h('div', { class: 'evp-map' }, mp) : h('p', null, d.at[0] + '.'))); }
    el.appendChild(elsewhere(x));
    if (d.v && d.v.length || d.dq && d.dq.length) el.appendChild(h('section', { class: 'stack' }, h('h3', null, 'How historians have read it'), h('p', { class: 'small muted' }, 'These are interpretations. They differ, and none of them is accepted by every historian.'), (d.v || []).map(function (v) { var r = v[2] && U.sourceOf(v[2]); return h('p', { class: 'view' }, U.viewLine(v), r ? h('span', { class: 'small muted' }, ' ', h('a', { href: '#source-' + r.id }, h('i', null, r.title))) : null); }), (d.dq || []).length ? h('p', { class: 'small' }, 'Debates: ', d.dq.map(function (q, i) { var D = (J.DEBATES || []).filter(function (y) { return y.id === q; })[0]; return D ? [i ? '; ' : '', h('a', { href: '#debate-' + q }, D.t)] : null; })) : null));
    if (d.b && d.b.length) el.appendChild(h('section', { class: 'stack' }, h('h3', null, 'Books'), h('ul', { class: 'flatlist' }, d.b.map(function (b) { var r = U.sourceOf(b); return r ? h('li', null, h('a', { href: '#source-' + b }, h('i', null, r.title)), ', ' + (r.author || '').split(';')[0] + (r.publicationYear ? ', ' + r.publicationYear : '')) : null; }))));
    el.appendChild(past(x));
    var rb = h('div', { class: 'stack' }), rs = h('section', { class: 'evp-recall' }, h('h3', null, 'Recall it'), rb); el.appendChild(rs); recall();
    function recall() { rb.innerHTML = ''; rb.appendChild(h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: function () { rb.innerHTML = ''; U.recallRun(rb, J.evQuestions(key).map(function (q) { return { id: x.id, type: T[q.type], unit: e.u, ask: q.ask, hints: q.hints, say: q.say }; }), { again: recall, againT: 'Close the exercise' }); } }, 'Answer ' + U.n(J.evQuestions(key).length, 'question') + ' on this event'), J.vault ? J.vault.button(x.w ? 'wv' : 'ev', String(x.i)) : null)); }
    if (d.hook) el.appendChild(h('aside', { class: 'hook' }, h('h3', null, 'A picture for the memory'), h('p', null, d.hook), h('p', { class: 'small muted' }, 'This is a device for remembering, invented for this platform. It is not evidence.')));
    if (J.vault) el.appendChild(J.vault.note(x.w ? 'wv' : 'ev', String(x.i)));
    return el;
  };
  function elsewhere(x) {
    var r = Math.abs(x.y) >= 1700 ? 5 : Math.abs(x.y) >= 1000 ? 15 : x.y > 0 ? 40 : 90, all = J.events.map(function (e, i) { return J.ev(i); }).concat(J.WORLD.map(function (e, i) { return J.ev('w' + i); })).filter(function (z) { return z.key !== x.key && Math.abs(z.y - x.y) <= r; });
    function near(l) { return l.sort(function (a, b) { return Math.abs(a.y - x.y) - Math.abs(b.y - x.y); }).slice(0, 4).sort(function (a, b) { return a.y - b.y; }); }
    var a = near(all.filter(function (z) { return z.r !== x.r; })), b = near(all.filter(function (z) { return z.r === x.r; })), col = function (t, l, reg) { return l.length ? h('div', null, h('h4', null, t), h('ul', { class: 'flatlist' }, l.map(function (z) { return h('li', null, h('b', { class: 'num' }, z.l.length > 14 ? J.eventYear(z.e) : z.l), ' ', h('a', { href: '#event-' + z.key }, z.t), reg ? h('span', { class: 'small muted' }, ' ' + REG[z.r]) : null); }))) : null; };
    return a.length || b.length ? h('section', { class: 'stack' }, h('h3', null, 'At the same time'), h('div', { class: 'evp-cc' }, col('In the same region', b), col('Elsewhere', a, true))) : h('span', { hidden: true });
  }
  function past(x) {
    var k = x.d.k || stem(x.t), box = h('section', { class: 'stack' }, h('h3', null, 'In previous papers')), b = h('button', { class: 'btn', onclick: find }, 'Search the previous papers for this event'); if (!k) return h('span', { hidden: true }); box.appendChild(h('div', null, b));
    function find() {
      b.disabled = true; b.textContent = 'Searching'; J.need(['papers']).then(function () { var P = J.papers, l = P.list.filter(function (p) { return p.p !== 1; }); return Promise.all(l.map(function (p) { return P.load(p.id); })).then(function () { var re = new RegExp(k, 'i'), hit = []; l.forEach(function (p) { P.ids(p.id).forEach(function (id) { var q = G.get(id); if (re.test([q.q].concat(q.o || [], q.table ? q.table.l.concat(q.table.r) : [], q.grid ? [JSON.stringify(q.grid)] : []).join(' '))) hit.push([id, q]); }); }); show(hit, l.length); }); }).catch(function (e) { b.disabled = false; b.textContent = 'Search again'; box.appendChild(h('p', { class: 'small muted' }, e.message)); });
    }
    function show(hit, n) {
      box.innerHTML = ''; U.add(box, [h('h3', null, 'In previous papers'), hit.length ? h('p', null, 'Named in ' + U.n(hit.length, 'question') + ' of the ' + n + ' History papers held here.') : h('p', { class: 'muted' }, 'It is not named in any of the ' + n + ' History papers held here.'), hit.length ? h('ul', { class: 'flatlist' }, hit.slice(0, 6).map(function (y) { return h('li', null, h('a', { href: '#paper-' + y[1].paper }, y[1].src), h('span', { class: 'small muted sub' }, U.plain(y[1].q).slice(0, 150) + (y[1].q.length > 150 ? ' …' : ''))); })) : null, hit.length ? h('div', null, h('button', { class: 'btn primary', onclick: function () { J.startQuiz({ ids: hit.map(function (y) { return y[0]; }), title: 'Previous questions: ' + x.t }); } }, 'Answer ' + (hit.length === 1 ? 'this question' : 'these questions'))) : null]);
    }
    return box;
  }
  /* The same record as a page of its own, with the neighbouring events of its field */
  J.V.event = function (root, key) {
    var x = J.ev(key); if (!x) { root.appendChild(U.empty('This event is not in the list', 'The address may belong to an earlier edition.', h('a', { class: 'btn', href: '#timeline-lab-explore' }, 'Open the timeline'))); return; }
    U.crumbs([['Learning studio', 'visual'], ['Timeline lab', 'timeline-lab-explore'], [x.t]]); root.appendChild(J.eventPanel(key, { page: 1 }));
    var L = x.w ? J.WORLD.map(function (e, i) { return 'w' + i; }) : J.events.map(function (e, i) { return i; }).filter(function (i) { return J.fieldOf(J.events[i].u) === x.f; }), at = L.indexOf(x.w ? x.key : x.i), a = at > 0 ? J.ev(L[at - 1]) : null, b = at < L.length - 1 ? J.ev(L[at + 1]) : null, sq = J.SEQ.filter(function (s) { return !x.w && s.s.some(function (z) { return z.e === x.i; }); });
    if (sq.length) root.appendChild(h('section', { class: 'stack' }, h('h2', null, 'Sequences that include it'), h('ul', { class: 'linklist' }, sq.map(function (s) { return h('li', null, h('a', { href: '#chronology-games-explore-' + s.id }, s.t)); }))));
    root.appendChild(h('nav', { class: 'evnav', 'aria-label': 'Neighbouring events' }, a ? h('a', { href: '#event-' + a.key }, h('span', { class: 'small muted' }, 'Before it, ' + J.eventYear(a.e)), h('b', null, a.t)) : h('span'), b ? h('a', { href: '#event-' + b.key }, h('span', { class: 'small muted' }, 'After it, ' + J.eventYear(b.e)), h('b', null, b.t)) : h('span')));
  };

  /* ---------- a guided sequence, one event at a time ---------- */
  J.seqItems = function (s) { return s.s.map(function (z) { var x = z.e != null ? J.ev(z.e) : null; return { y: x ? x.y : z.y, l: z.l || (x ? x.l : String(z.y)), t: z.t || x.t, c: z.c, key: x ? x.key : null, d: x ? x.d : {}, at: z.at || (x && x.d.at) || null, approx: x ? x.c !== 'e' : z.approx }; }); };
  U.steps = function (box, s, back) {
    var L = J.seqItems(s), i = 0, w = h('div', { class: 'stack loose' }), f = J.field(s.f); box.appendChild(w);
    function draw(foc) {
      var z = L[i], p = L[i - 1], pic = (z.d.p || []).filter(U.hasPic)[0], pts = L.slice(0, i + 1).filter(function (q) { return q.at && q.at[1] >= 60 && q.at[1] <= 100; }).map(function (q, k, a) { return { n: q.at[0], at: [q.at[1], q.at[2]], hot: k === a.length - 1 && q === z }; }); w.innerHTML = '';
      U.add(w, [h('div', { class: 'steps f-' + s.f }, h('div', { class: 'st-rail', role: 'list', 'aria-label': 'Stages' }, L.map(function (q, k) { return h('button', { type: 'button', class: k < i ? 'past' : k === i ? 'now' : '', 'aria-current': k === i ? 'step' : null, 'aria-label': 'Stage ' + (k + 1) + ': ' + (k <= i ? q.l + ', ' + q.t : 'not yet reached'), onclick: function () { i = k; draw(); } }, h('i')); })),
        h('div', { class: 'st-main', 'aria-live': 'polite' }, h('div', { class: 'row between' }, U.field(f), h('span', { class: 'small muted' }, 'Stage ' + (i + 1) + ' of ' + L.length)), h('p', { class: 'evp-date' }, z.l), h('h3', null, z.t), z.d.s ? h('p', null, z.d.s.split('\n')[0]) : null, h('p', { class: 'st-chg' }, h('b', null, 'What it changed. '), z.c), p ? h('p', { class: 'small muted' }, gap(p, z)) : null, z.key ? h('p', { class: 'small' }, h('a', { href: '#event-' + z.key }, 'Read the full record of this event')) : null),
        h('div', { class: 'st-side' }, pic ? U.pic(pic) : null, pts.length ? U.miniMap(pts, { line: pts.length > 1, label: 'Map of the places reached so far' }) : null)),
        h('div', { class: 'row between' }, h('button', { class: 'btn prev', disabled: !i, onclick: function () { i--; draw('prev'); } }, 'Previous event'), i < L.length - 1 ? h('button', { class: 'btn primary nxt', onclick: function () { i++; draw('nxt'); } }, 'Next event') : h('div', { class: 'row' }, h('a', { class: 'btn primary', href: '#chronology-games-practise-restore-' + s.id }, 'Rebuild it from memory'), back ? h('button', { class: 'btn', onclick: back }, 'Choose another sequence') : null))]);
      if (foc) { var b = w.querySelector('.' + foc) || w.querySelector('.btn.primary'); if (b && !b.disabled) b.focus({ preventScroll: true }); }
    }
    function gap(p, z) { var n = Math.round(z.y) - Math.round(p.y); return n <= 0 ? 'It followed within the same year.' : 'It followed after ' + (p.approx || z.approx ? 'about ' : '') + U.n(n, 'year') + '.'; }
    draw();
  };
  J.seqList = function (href, o) {
    var f = U.curField(['anc', 'med', 'mod', 'wor', 'his']);
    return h('ul', { class: 'seqs' }, J.SEQ.filter(function (s) { return !f || s.f === f; }).map(function (s) { var L = J.seqItems(s), st = MEM.state('sq:' + s.id); return h('li', { class: 'f-' + s.f }, h('a', { href: '#' + href + s.id }, h('b', null, s.t)), h('span', { class: 'small muted' }, U.n(L.length, 'stage') + ', ' + L[0].l + ' to ' + L[L.length - 1].l), h('p', { class: 'small' }, s.intro), st !== 'fresh' && !(o && o.plain) ? MEM.pill('sq:' + s.id) : null); }));
  };

  /* ---------- choosing among options ----------
     o: { ask, sub, opts: [{ t, ok, l: shown afterwards }], n: how many to choose, hint, why, done(ok, helped) } */
  U.choose = function (o) {
    var n = o.n || 1, sel = [], used = false, over = false, list = h('div', { class: 'opts' }), foot = h('div', { class: 'stack' }), clue = h('div', { class: 'rc-hints', 'aria-live': 'polite' });
    o.opts.forEach(function (x, i) { list.appendChild(h('button', { type: 'button', class: 'opt', 'aria-pressed': n > 1 ? 'false' : null, onclick: function () { tap(i); } }, h('span', { class: 'k' }, 'ABCDEF'.charAt(i)), h('span', { class: 'tx' }, x.t, h('span', { class: 'after' })))); });
    function tap(i) { if (over) return; if (n === 1) { sel = [i]; check(); return; } var k = sel.indexOf(i); if (k >= 0) sel.splice(k, 1); else { if (sel.length >= n) sel.shift(); sel.push(i); } [].forEach.call(list.children, function (b, j) { b.setAttribute('aria-pressed', String(sel.indexOf(j) >= 0)); }); buttons(); }
    function buttons() { foot.innerHTML = ''; foot.appendChild(h('div', { class: 'row' }, n > 1 ? h('button', { class: 'btn primary', disabled: sel.length !== n, onclick: check }, 'Check') : null, o.hint && !used ? h('button', { class: 'btn', onclick: function () { used = true; clue.appendChild(h('p', null, h('b', null, 'Hint. '), o.hint)); buttons(); } }, 'Give a hint') : null)); }
    function check() {
      over = true; var good = o.opts.every(function (x, i) { return !!x.ok === (sel.indexOf(i) >= 0); });
      [].forEach.call(list.children, function (b, i) { var x = o.opts[i], s = sel.indexOf(i) >= 0; b.disabled = true; if (x.ok) b.classList.add('right'); else if (s) b.classList.add('wrong'); if (x.l) b.querySelector('.after').textContent = x.l; });
      foot.innerHTML = ''; U.sound(good ? 'good' : 'bad'); var note = o.done ? o.done(good, used, sel) : ''; U.add(foot, [h('div', { class: 'explain' + (good ? '' : ' no') }, h('p', { class: 'verdict' }, good ? used ? 'Correct, with a hint' : 'Correct' : 'Not correct'), h('p', null, o.why), note ? h('p', { class: 'small' }, note) : null), o.next ? h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: o.next }, o.nextT || 'Next question')) : null]); var b = foot.querySelector('.btn'); if (b) b.focus({ preventScroll: true });
    }
    buttons(); return h('section', { class: 'rc' + (o.field ? ' f-' + o.field : '') }, o.pic || null, h('p', { class: 'rc-ask' }, o.ask), o.sub ? h('p', { class: 'muted small' }, o.sub) : null, list, clue, foot);
  };

  /* ---------- the workspace ---------- */
  var FL = ['anc', 'med', 'mod', 'wor', 'his'];
  J.V['timeline-lab'] = function (root, param) { var F = U.studio(root, 'timeline-lab', param); ({ explore: explore, memorise: memorise, practise: practise, examine: examine, revise: revise })[F.mode](F); };

  function explore(F) {
    var S = J.S(), V = S.vis.tl || (S.vis.tl = { w: 'mughal', d: '', z: 1, ev: 1, dy: 1, bk: 1, wo: 1, k: '' }), W = WIN.filter(function (w) { return w[0] === (F.arg || V.w); })[0] || WIN[5], down = V.d ? V.d === 'down' : window.innerWidth < 760, main = h('div', { class: 'stack' }), det = h('div', { class: 'tldet' }), open = null;
    if (F.arg && V.w !== W[0]) { V.w = W[0]; J.save(); }
    var bar = h('div', { class: 'row filters' }, U.seg([['across', 'Across'], ['down', 'Down']], down ? 'down' : 'across', function (v) { V.d = v; J.save(); U.route(); }, 'Direction of the line'),
      h('label', { class: 'field' }, 'Kind of event', (function () { var s = h('select', { class: 'input', onchange: function () { V.k = s.value; J.save(); draw(); } }, J.EVKINDS.map(function (k) { return h('option', { value: k[0], selected: V.k === k[0] ? true : null }, k[1]); })); return s; })()),
      h('fieldset', { class: 'plain' }, h('legend', null, 'Lanes'), h('div', { class: 'togglechips' }, [['ev', 'Events'], ['dy', 'Dynasties'], ['bk', 'Books'], ['wo', 'Elsewhere']].map(function (l) { return h('button', { type: 'button', 'aria-pressed': String(!!V[l[0]]), onclick: function (e) { V[l[0]] = V[l[0]] ? 0 : 1; J.save(); e.currentTarget.setAttribute('aria-pressed', String(!!V[l[0]])); draw(); } }, l[1]); }))),
      h('div', { class: 'row' }, h('button', { class: 'btn small', 'aria-label': 'Show a longer span', onclick: function () { V.z = Math.max(.6, V.z / 1.4); J.save(); draw(); } }, U.icon('minus', 16)), h('button', { class: 'btn small', 'aria-label': 'Show more detail', onclick: function () { V.z = Math.min(4, V.z * 1.4); J.save(); draw(); } }, U.icon('plus', 16))));
    var win = h('nav', { class: 'winbar', 'aria-label': 'Periods' }, WIN.map(function (w) { return h('a', { href: '#timeline-lab-explore-' + w[0], 'aria-current': w === W ? 'true' : null }, w[1]); }));
    U.add(F.box, [win, bar, main, det]); requestAnimationFrame(function () { var c = win.querySelector('[aria-current]'); if (c) win.scrollLeft = c.offsetLeft - (win.clientWidth - c.offsetWidth) / 2; });
    function data() {
      var a = W[2], z = W[3], inn = function (y) { return y >= a && (y < z || z > 2000); };
      return { ev: V.ev ? J.events.map(function (e, i) { return i; }).filter(function (i) { var e = J.events[i]; return inn(e.y) && (!V.k || J.kindOf(e) === V.k); }).map(J.ev) : [], wo: V.wo ? J.WORLD.map(function (e, i) { return i; }).filter(function (i) { return inn(J.WORLD[i].y); }).map(function (i) { return J.ev('w' + i); }) : [],
        dy: V.dy ? J.dyn.map(function (d) { return { d: d, s: J.dynSpan(d) }; }).filter(function (x) { return x.s && x.s[1] > a && x.s[0] < z; }).sort(function (x, y) { return x.s[0] - y.s[0]; }) : [], bk: V.bk ? J.H.works.map(function (o, i) { return { o: o, i: i, y: +o.w.y }; }).filter(function (o) { return o.y && inn(o.y); }).sort(function (x, y) { return x.y - y.y; }) : [] };
    }
    function pick(x, b) { open = x.key; det.innerHTML = ''; U.add(det, [h('div', { class: 'row between' }, h('span', { class: 'small muted' }, 'Selected on the line'), h('span', { class: 'row' }, h('a', { class: 'btn small', href: '#event-' + x.key }, 'Open as a page'), U.closeBtn(function () { det.innerHTML = ''; open = null; mark(); if (b && b.isConnected) b.focus(); }))), J.eventPanel(x.key)]); mark(); det.setAttribute('tabindex', '-1'); det.focus({ preventScroll: true }); det.scrollIntoView({ block: 'start', behavior: S.prefs.motion === 'off' ? 'auto' : 'smooth' }); }
    function mark() { [].forEach.call(main.querySelectorAll('[data-k]'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-k') === String(open))); }); }
    function evb(x, st) { var sv = J.vault.find(x.w ? 'wv' : 'ev', x.i); return h('button', { type: 'button', class: 'evc f-' + (x.f ? x.f.id : 'his') + (x.d.s ? ' full' : '') + (sv && sv.hl ? ' mk' : ''), 'data-k': x.key, 'aria-pressed': 'false', style: st || null, onclick: function (e) { pick(x, e.currentTarget); } }, thumb(x), h('span', { class: 'tx' }, h('b', { class: 'num' }, J.eventYear(x.e)), h('span', null, x.t))); }
    function draw() { main.innerHTML = ''; var D = data(); if (!D.ev.length && !D.wo.length && !D.bk.length && !D.dy.length) { main.appendChild(h('p', { class: 'muted' }, 'Nothing is shown. Switch on a lane or choose every kind of event.')); return; } (down ? vertical : across)(D); mark(); }

    function across(D) {
      var a = W[2], ppy = W[4] * V.z, pad = 18, X = function (y) { return pad + (y - a) * ppy; }, wide = X(W[3]) + pad, inn = h('div', { class: 'tlx-in' }), parts = [];
      function rows(l, cw, max, x0) { var right = [], n = 0; return l.map(function (q) { var x = x0(q), r = -1, k; for (k = 0; k < max; k++) if ((right[k] || 0) <= x) { r = k; break; } if (r < 0) { r = 0; for (k = 1; k < max; k++) if (right[k] < right[r]) r = k; } var at = Math.max(x, right[r] || 0), w = typeof cw === 'function' ? cw(q) : cw; right[r] = at + w + 8; n = Math.max(n, r + 1); wide = Math.max(wide, right[r] + pad); return { q: q, x: at, r: r, w: w, y: x, n: n }; }); }
      function lane(name, l, ht, make, stems) { if (!l.length) return; var n = Math.max.apply(null, l.map(function (p) { return p.r; })) + 1, box = h('div', { class: 'lane', style: { height: n * ht + 30 + 'px' } }, h('span', { class: 'lane-n' }, name)); l.forEach(function (p) { if (stems) box.appendChild(h('i', { class: 'stem', style: { left: p.y + 'px', height: p.r * ht + 34 + 'px' } })); }); l.forEach(function (p) { box.appendChild(make(p, { left: p.x + 'px', top: 28 + p.r * ht + 'px', width: p.w + 'px' })); }); parts.push(box); }
      var ev = rows(D.ev, 200, 4, function (q) { return X(q.y); }), dy = rows(D.dy, function (q) { return Math.max(90, X(Math.min(W[3], q.s[1])) - Math.max(X(a), X(q.s[0]))); }, 6, function (q) { return Math.max(X(a), X(q.s[0])); }), bk = rows(D.bk, 200, 4, function (q) { return X(q.y); }), wo = rows(D.wo, 200, 3, function (q) { return X(q.y); });
      lane('Events', ev, 66, function (p, st) { return evb(p.q, st); }, 1);
      lane('Dynasties and rulers', dy, 34, function (p, st) { return h('a', { class: 'dyb', style: st, href: '#dyn-' + p.q.d.id, title: p.q.d.name + ', ' + p.q.d.span }, p.q.d.name, h('span', { class: 'small' }, ' ' + p.q.d.span)); });
      lane('Books and authors', bk, 52, function (p, st) { var o = p.q.o; return h('a', { class: 'bkc', style: st, href: '#histo-' + o.h.id }, h('b', { class: 'num' }, J.H.yl(o.w)), h('span', null, h('i', null, J.H.show(o.w.t)), ', ' + o.h.n)); }, 1);
      lane('Elsewhere in the world', wo, 66, function (p, st) { return evb(p.q, st); }, 1);
      var st = [1, 2, 5, 10, 20, 25, 50, 100, 200, 500, 1000].filter(function (s) { return s * ppy >= 72; })[0] || 1000, ax = h('div', { class: 'tlx-ax', 'aria-hidden': 'true' }), y; for (y = Math.ceil(a / st) * st; y <= W[3]; y += st) ax.appendChild(h('span', { style: { left: X(y) + 'px' } }, y === 0 ? '1 CE' : G.fmtYear(y)));
      inn.style.width = wide + 'px'; U.add(inn, [ax, parts]);
      var sc = h('div', { class: 'tlx', tabindex: '0', role: 'region', 'aria-label': 'Timeline, ' + W[1] + '. Scroll sideways to move through time.' }, inn), by = function (d) { return function () { sc.scrollBy({ left: d * sc.clientWidth * .8, behavior: 'smooth' }); }; };
      sc.addEventListener('scroll', function () { V.x = sc.scrollLeft; V.xw = W[0] + V.z; }); U.add(main, [h('div', { class: 'row between' }, h('button', { class: 'btn small', onclick: by(-1) }, 'Earlier'), h('span', { class: 'small muted' }, 'One centimetre covers about ' + U.n(Math.max(1, Math.round(38 / ppy)), 'year') + '.'), h('button', { class: 'btn small', onclick: by(1) }, 'Later')), sc]);
      if (V.xw === W[0] + V.z && V.x) sc.scrollLeft = V.x;
    }
    function vertical(D) {
      var L = D.ev.map(function (x) { return { y: x.y, n: evb(x), k: 'ev' }; }).concat(D.wo.map(function (x) { return { y: x.y, n: evb(x), k: 'wo' }; }), D.bk.map(function (q) { return { y: q.y, k: 'bk', n: h('a', { class: 'bkc', href: '#histo-' + q.o.h.id }, h('b', { class: 'num' }, J.H.yl(q.o.w)), h('span', null, h('i', null, J.H.show(q.o.w.t)), ', ' + q.o.h.n)) }; }), D.dy.filter(function (q) { return q.s[0] >= W[2]; }).map(function (q) { return { y: q.s[0], k: 'dy', n: h('a', { class: 'dyb', href: '#dyn-' + q.d.id }, q.d.name, h('span', { class: 'small' }, ' ' + q.d.span)) }; })).sort(function (a, b) { return a.y - b.y; }), last = null;
      main.appendChild(h('ol', { class: 'tlv' }, L.map(function (q) { var g = last == null ? 0 : q.y - last, big = g >= (W[3] - W[2]) / 14; last = q.y; return [big ? h('li', { class: 'gap', 'aria-hidden': 'true', style: { height: Math.min(90, 22 + g * W[4] * .5) + 'px' } }, h('span', null, U.n(g, 'year'))) : null, h('li', { class: 'k-' + q.k }, q.n)]; })));
    }
    draw();
  }

  /* landmarks, guided steps, covered dates, palace */
  function memorise(F) {
    var tab = /^(steps|covered|palace)/.test(F.arg) ? F.arg.split('-')[0] : 'landmarks', rest = F.arg.slice(tab.length + 1); F.box.appendChild(U.subTabs(F, [['landmarks', 'Landmark dates'], ['steps', 'Step by step'], ['covered', 'Covered dates'], ['palace', 'Memory palace']], tab));
    var out = h('div', { class: 'stack loose' });
    if (tab === 'palace') { F.box.appendChild(out); if (J.palace) J.palace(out, rest, F); return; }
    if (tab === 'steps') { var s = J.SEQ.filter(function (q) { return q.id === rest; })[0]; if (s) { U.add(F.box, [h('h2', null, s.t), h('p', null, s.intro), out]); U.steps(out, s, function () { U.go('timeline-lab-memorise-steps'); }); } else U.add(F.box, [U.fieldBar(FL, U.route), J.seqList('timeline-lab-memorise-steps-')]); return; }
    var fs = tab === 'landmarks' ? ['anc', 'med', 'mod', 'wor'] : ['anc', 'med', 'mod', 'wor', 'his'];
    U.add(F.box, [U.fieldBar(fs, U.route, tab === 'covered' ? 'Every field' : null), out]); var f = U.curField(fs);
    if (tab === 'landmarks') { fs.filter(function (i) { return !f || i === f; }).forEach(function (i) { landmarks(out, i, !!f); }); return; }
    var L = (f === 'wor' ? J.WORLD.map(function (e, i) { return J.ev('w' + i); }) : J.events.map(function (e, i) { return J.ev(i); }).filter(function (x) { return !f || x.f && x.f.id === f; })), st = 0, box = h('div', { class: 'stack' }), what = J.S().vis.cover || 'date'; U.add(out, [h('div', { class: 'row between' }, U.seg([['date', 'Cover the dates'], ['event', 'Cover the events']], what, function (v) { J.S().vis.cover = v; J.save(); U.route(); }, 'What is covered'), h('span', { class: 'row' }, h('button', { class: 'btn small', onclick: function () { st = Math.max(0, st - 20); page(); } }, 'Earlier twenty'), h('button', { class: 'btn small', onclick: function () { if (st + 20 < L.length) st += 20; page(); } }, 'Later twenty'))), box]);
    function page() { box.innerHTML = ''; box.appendChild(h('ul', { class: 'covered' }, L.slice(st, st + 20).map(function (x) { return h('li', { class: x.f ? 'f-' + x.f.id : '' }, h('span', { class: 'num' }, what === 'date' ? U.veil(J.eventYear(x.e), 'the date of ' + mask(x.t)) : J.eventYear(x.e)), h('span', null, what === 'event' ? U.veil(x.t, 'the event of ' + J.eventYear(x.e)) : mask(x.t)), h('a', { class: 'small', href: '#event-' + x.key, 'aria-label': 'Open ' + x.t }, 'Open')); }))); box.appendChild(h('p', { class: 'small muted' }, 'Events ' + (st + 1) + ' to ' + Math.min(L.length, st + 20) + ' of ' + L.length + '. Say the answer aloud before you uncover it.')); } page();
  }
  function landmarks(out, f, one) {
    var L = J.LANDMARKS[f].map(function (l) { return { x: J.ev(l.w != null ? 'w' + l.w : l.e), b: l.b }; }), body = h('div', { class: 'stack' }), a = L[0].x.y, z = L[L.length - 1].x.y; out.appendChild(h('section', { class: 'stack marks f-' + f }, h('h2', null, U.field(f)), body)); read();
    function read() { body.innerHTML = ''; U.add(body, [h('ol', { class: 'lmk' }, L.map(function (l, i) { var n = i ? l.x.y - L[i - 1].x.y : 0; return h('li', null, n ? h('span', { class: 'gapn small muted' }, U.n(n, 'year') + ' later') : null, h('a', { href: '#event-' + l.x.key }, thumb(l.x), h('b', { class: 'y' }, J.eventYear(l.x.e)), h('span', { class: 't' }, mask(l.x.t))), h('span', { class: 'small' }, l.b)); })), h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: test }, 'Test me on these ' + L.length + ' dates'), one ? null : h('span', { class: 'small muted' }, 'They cover ' + U.num(z - a) + ' years.'))]); }
    function test() { body.innerHTML = ''; U.recallRun(body, J.shuffle(L, J.rng(Date.now())).map(function (l, i) { var x = l.x; return i % 2 ? { id: x.id, type: T.date, unit: x.e.u, ask: 'In which year? ' + mask(x.t) + '.', hints: [l.b, 'It belongs to the ' + J.centuryName(J.century(x.y)) + '.'], say: x.l + '.' } : { id: x.id, type: T.fact, unit: x.e.u, ask: 'Which landmark belongs to ' + J.eventYear(x.e) + '?', hints: [l.b, x.d.at ? 'It is connected with ' + x.d.at[0] + '.' : ''], say: x.t + '.' }; }), { again: read, againT: 'Return to the list' }); }
  }

  /* placing events in relation to landmarks */
  var NAMES = ['Far apart', 'Within a generation or two', 'Close together'];
  function practise(F) {
    var box = h('div', { class: 'stack loose' }), fs = ['anc', 'med', 'mod', 'wor']; U.add(F.box, [U.fieldBar(fs, next), h('div', { class: 'row' }, U.levelPick('anchor', NAMES, next)), box]); next();
    function next() {
      var f = U.curField(fs) || fs[Math.floor(Math.random() * 4)], lv = U.levelOf('anchor', 3), q = null, i = 0; while (!q && i++ < 60) q = make(f, lv); box.innerHTML = ''; if (!q) { box.appendChild(h('p', { class: 'muted' }, 'No question could be formed at this level. Choose another field.')); return; }
      q.next = next; q.field = f; q.done = function (ok, helped) { q.ids.forEach(function (id) { MEM.put(id, ok ? helped ? 1 : 2 : 0, T.order, 12, null); }); return U.levelStep('anchor', 3, ok, helped); }; box.appendChild(U.choose(q));
    }
  }
  function pool(f) { return (f === 'wor' ? J.WORLD.map(function (e, i) { return J.ev('w' + i); }) : J.events.map(function (e, i) { return J.ev(i); }).filter(function (x) { return x.f && x.f.id === f; })).filter(function (x) { return x.c === 'e' || f === 'anc'; }); }
  function rnd(l) { return l[Math.floor(Math.random() * l.length)]; }
  function take(l, n) { return J.shuffle(l, J.rng(Math.floor(Math.random() * 1e9))).slice(0, n); }
  function make(f, lv) {
    var P = pool(f), L = J.LANDMARKS[f].map(function (l) { return J.ev(l.w != null ? 'w' + l.w : l.e); }), span = { anc: [500, 200, 90], med: [220, 90, 35], mod: [60, 25, 9], wor: [220, 90, 25] }[f][lv - 1], k = Math.floor(Math.random() * 5), op = function (x, ok) { return { t: mask(x.t), ok: ok, l: J.eventYear(x.e) }; }, mix = function (l) { return take(l, l.length); }, dates = function (l) { return l.slice().sort(function (a, b) { return a.y - b.y; }).map(function (x) { return mask(x.t) + ' (' + J.eventYear(x.e) + ')'; }).join('; ') + '.'; };
    var a, b, x, o, i, y;
    if (k === 0) {        // between two landmarks
      i = Math.floor(Math.random() * (L.length - 1)); a = L[i]; b = L[i + 1]; x = rnd(P.filter(function (p) { return p.y > a.y && p.y < b.y && p.key !== a.key && p.key !== b.key; })); o = take(P.filter(function (p) { return (p.y < a.y || p.y > b.y) && Math.min(Math.abs(p.y - a.y), Math.abs(p.y - b.y)) <= span * 1.6; }), 3); if (!x || o.length < 3) return null;
      return { ids: [x.id], ask: 'Which of these falls between “' + mask(a.t) + '” and “' + mask(b.t) + '”?', opts: mix([op(x, 1)].concat(o.map(function (p) { return op(p); }))), hint: 'The two landmarks belong to ' + J.eventYear(a.e) + ' and ' + J.eventYear(b.e) + '.', why: 'The landmarks belong to ' + J.eventYear(a.e) + ' and ' + J.eventYear(b.e) + ', and ' + mask(x.t) + ' to ' + J.eventYear(x.e) + '.' };
    }
    if (k === 1) {        // contemporary developments elsewhere
      var Q = f === 'wor' ? J.events.map(function (e, n) { return J.ev(n); }).filter(function (p) { return p.c === 'e' && p.r === 'in'; }) : J.WORLD.map(function (e, n) { return J.ev('w' + n); }).filter(function (p) { return p.c === 'e'; }); x = rnd(P); if (!x) return null; Q = Q.sort(function (p, q) { return Math.abs(p.y - x.y) - Math.abs(q.y - x.y); }); y = Q[0]; if (!y || Math.abs(y.y - x.y) > span / 6 + 1) return null; o = take(Q.filter(function (p) { var g = Math.abs(p.y - x.y); return g > Math.abs(y.y - x.y) + span / 3 && g < span * 3; }), 3); if (o.length < 3) return null;
      return { ids: [x.id, y.id], ask: 'Which development elsewhere was contemporary with “' + mask(x.t) + '”?', opts: mix([op(y, 1)].concat(o.map(function (p) { return op(p); }))), hint: mask(x.t) + ' belongs to ' + J.eventYear(x.e) + '.', why: mask(x.t) + ' belongs to ' + J.eventYear(x.e) + ' and ' + mask(y.t) + ' to ' + J.eventYear(y.e) + '.' };
    }
    if (k === 2) {        // two events in one decade
      x = rnd(P); if (!x) return null; y = rnd(P.filter(function (p) { return p.key !== x.key && Math.floor(p.y / 10) === Math.floor(x.y / 10); })); o = take(P.filter(function (p) { return Math.floor(p.y / 10) !== Math.floor(x.y / 10) && Math.abs(p.y - x.y) <= span * 1.5 && Math.abs(p.y - x.y) > 5; }), 8).filter(function (p, n, l) { return !l.slice(0, n).some(function (q) { return Math.floor(q.y / 10) === Math.floor(p.y / 10); }); }).slice(0, 2); if (!y || o.length < 2) return null;
      return { ids: [x.id, y.id], n: 2, ask: 'Which two of these events took place in the same decade?', opts: mix([op(x, 1), op(y, 1), op(o[0]), op(o[1])]), hint: 'The decade is the one that begins in ' + G.fmtYear(Math.floor(x.y / 10) * 10) + '.', why: 'In order: ' + dates([x, y, o[0], o[1]]) };
    }
    if (k === 3) {        // shortest interval before
      x = rnd(P); if (!x) return null; o = P.filter(function (p) { return p.y < x.y && x.y - p.y <= span * 2; }).sort(function (p, q) { return q.y - p.y; }).filter(function (p, n, l) { return !n || l[n - 1].y !== p.y; }); if (o.length < 4) return null; o = [o[0]].concat(take(o.slice(1), 3));
      return { ids: [x.id, o[0].id], ask: 'Which of these preceded “' + mask(x.t) + '” by the shortest interval?', opts: mix(o.map(function (p, n) { return op(p, !n); })), hint: 'The event named in the question belongs to ' + J.eventYear(x.e) + '.', why: 'Only ' + U.n(x.y - o[0].y, 'year') + ' separated them. In order: ' + dates(o.concat(x)) };
    }
    i = Math.floor(Math.random() * (L.length - 1)); a = L[i]; b = L[i + 1]; o = take(P.filter(function (p) { return p.y >= a.y && p.y <= b.y; }), 3); x = rnd(P.filter(function (p) { return (p.y < a.y - 1 || p.y > b.y + 1) && Math.min(Math.abs(p.y - a.y), Math.abs(p.y - b.y)) <= span * 1.3; })); if (o.length < 3 || !x) return null;
    return { ids: [x.id], ask: 'Three of these belong to the years from ' + J.eventYear(a.e) + ' to ' + J.eventYear(b.e) + '. Which one does not?', opts: mix([op(x, 1)].concat(o.map(function (p) { return op(p); }))), hint: 'The period is bounded by ' + mask(a.t) + ' and ' + mask(b.t) + '.', why: 'In order: ' + dates(o.concat(x)) };
  }

  J.chronIds = function (f, n) {
    var F = f ? J.field(f) : null, us = F ? F.units : ['H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'H7', 'H8', 'H9', 'H10', 'W1'], S = J.S(), l = G.bank().filter(function (b) { return /^(ec|ef|e2|ey|dn|dc|ry)\|/.test(b[0]) && us.indexOf(b[1]) >= 0; }).map(function (b) { return b[0]; }), fresh = l.filter(function (id) { return !S.q[id]; }); return G.sample(fresh.length >= n ? fresh : l, Math.min(n, l.length));
  };
  function examine(F) {
    var fs = ['anc', 'med', 'mod', 'his']; U.add(F.box, [U.fieldBar(fs, U.route), h('section', { class: 'card' }, h('h2', null, 'Ten questions in twelve minutes'), h('p', null, 'The questions ask for the order of events, for reigns and for years, in the formats used in the examination. They are practice questions written or generated for this platform and are not taken from past papers.'), h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: function () { J.need(['practice']).then(function () { J.startQuiz({ ids: J.chronIds(U.curField(fs), 10), title: 'Chronology: ' + (U.curField(fs) ? J.field(U.curField(fs)).long : 'all fields'), mode: 'test', limit: 720, none: 'No chronology question belongs to this field.' }); }); } }, 'Begin the test'), h('a', { class: 'btn', href: '#papers-units' }, 'Real questions by unit')))]);
  }
  function revise(F) {
    var l = MEM.weak('ev:').concat(MEM.weak('wv:')), all = MEM.list('ev:').length + MEM.list('wv:').length, box = h('div', { class: 'stack' });
    U.recallRun(box, l.slice(0, 15).map(function (id) { return function () { return J.evCard((id.charAt(0) === 'w' ? 'w' : '') + id.split(':')[1]); }; }), { title: 'Events to be recalled', noneT: all ? 'No event is due today' : 'No event has been recalled yet', none: all ? 'Everything that you have tried is either still fresh or durable.' : 'Test yourself on the landmark dates, or answer the questions at the foot of any event. Whatever you miss will return here.', noneA: h('a', { class: 'btn primary', href: '#timeline-lab-memorise-landmarks' }, 'Open the landmark dates') }); F.box.appendChild(box);
    if (all) F.box.appendChild(U.fold('Every event that you have tried to recall', h('ul', { class: 'flatlist' }, MEM.list('ev:').concat(MEM.list('wv:')).map(function (id) { var a = MEM.about(id); return a ? h('li', { class: 'row between' }, h('a', { href: '#' + a.href }, a.t), MEM.pill(id)) : null; })), false, U.n(all, 'event')));
  }
})(window.JRF);
