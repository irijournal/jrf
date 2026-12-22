/* Explanations. Editorial questions carry a written explanation and a reason against each wrong option (J.X, filled from
   the note files). For generated questions the reasons are derived from the same fact tables that produced them, so an
   option is refuted by saying what it does belong to. Nothing is said about an option when no reason can be given. */
(function (J) {
  'use strict';
  var G = J.G, H = J.H || {}, L = J.LETTERS, R = J.ROMAN, dynByName = {}, kings = {}, evByText = {}, evByYear = {}, placeBySt = {}, hist = {}, works = {}, schools = {}, terms = {};
  J.dyn.forEach(function (d) { dynByName[d.name] = d; d.kings.forEach(function (k) { (kings[k.n] = kings[k.n] || []).push({ d: d, k: k }); }); });
  J.events.forEach(function (e) { evByText[e.t] = e; var y = G.fmtYear(e.y); (evByYear[y] = evByYear[y] || []).push(e); });
  J.places.forEach(function (p) { if (p.st) (placeBySt[p.st] = placeBySt[p.st] || []).push(p); });
  (J.historians || []).forEach(function (x) { hist[x.n] = x; });
  ((H.works) || []).forEach(function (o) { works[(H.wdisp ? H.wdisp(o) : o.w.t)] = o; works[o.w.t] = works[o.w.t] || o; });
  (J.hSchools || []).forEach(function (s) { schools[s.n] = s; });
  (J.hConcepts || []).forEach(function (c) { terms[c.t] = c; });

  function lc(t) { return /^[A-Z][a-z]+ [a-z]/.test(t) && !kings[t.split(' ')[0]] ? t.charAt(0).toLowerCase() + t.slice(1) : t; }
  function kingLine(n, prefer) { var l = kings[n]; if (!l) return ''; var x = l.filter(function (y) { return y.d === prefer; })[0] || l[0]; return n + ' (' + x.k.r + ')' + (x.d === prefer ? '' : ' belonged to the ' + x.d.name) + (x.k.f ? (x.d === prefer ? ' is known for the following: ' : ' and is known for the following: ') + lc(x.k.f).replace(/\.$/, '') : '') + '.'; }
  function yl(e) { return (e.approx ? 'c. ' : '') + G.fmtYear(e.y); }
  function workLine(o) { return '*' + (H.show ? H.show(o.w.t) : o.w.t) + '* is by ' + o.h.n + (o.w.y !== null ? ' (' + (o.w.approx ? 'c. ' : '') + G.fmtYear(o.w.y) + ')' : '') + '.'; }

  /* ---------- formats whose options are codes ---------- */
  function codeReasons(q) {
    if (q.k === 'st' && q.truth) return q.o.map(function (o, i) {
      if (i === q.a) return null; var set = /^None/.test(o) ? [] : o.replace(' only', '').split(', '), bad = [], miss = [];
      q.truth.forEach(function (t, k) { var inn = set.indexOf(L[k]) >= 0; if (inn && !t) bad.push(L[k]); if (!inn && t) miss.push(L[k]); });
      return (bad.length ? 'It includes ' + list(bad) + ', which ' + (bad.length > 1 ? 'are' : 'is') + ' not correct' : '') + (miss.length ? (bad.length ? ', and leaves out ' : 'It leaves out ') + list(miss) + ', which ' + (miss.length > 1 ? 'are' : 'is') + ' correct' : '') + '.';
    });
    if (q.k === 's2' && q.truth) { var a = q.truth[0], b = q.truth[1], n = function (i, t) { return 'Statement ' + (i ? 'II' : 'I') + ' is ' + (t ? 'correct' : 'not correct'); };
      return q.o.map(function (o, i) { if (i === q.a) return null; var c = i === 0 ? [1, 1] : i === 1 ? [0, 0] : i === 2 ? [1, 0] : [0, 1], w = []; if (!!c[0] !== a) w.push(n(0, a)); if (!!c[1] !== b) w.push(n(1, b)); return list(w) + '.'; }); }
    if (q.k === 'ch' && q.letters && q.order) {
      var pos = {}; q.letters.forEach(function (l, i) { pos[l] = i; }); var when = {};
      q.order.forEach(function (t, i) { var e = evByText[t]; when[i] = e ? yl(e) : kings[t] ? kings[t][0].k.r : works[t] && works[t].w.y !== null ? G.fmtYear(works[t].w.y) : ''; });
      return q.o.map(function (o, i) { if (i === q.a) return null; var s = o.split(', '), k; for (k = 0; k < s.length - 1; k++) if (pos[s[k]] > pos[s[k + 1]]) { var x = pos[s[k]], y = pos[s[k + 1]]; return 'It places ' + s[k] + (when[x] ? ' (' + when[x] + ')' : '') + ' before ' + s[k + 1] + (when[y] ? ' (' + when[y] + ')' : '') + ', which reverses their order.'; } return ''; });
    }
    if (q.k === 'mt' && q.pairs && q.codes) return q.o.map(function (o, i) {
      if (i === q.a) return null; var wrong = []; o.split(', ').forEach(function (c, k) { var r = R.indexOf(c.split('-')[1]); if (r !== q.codes[k]) wrong.push(k); });
      var k0 = wrong[0]; return 'It breaks ' + U_n(wrong.length) + ' of the pairs, beginning with ' + L[k0] + ' (' + q.pairs[k0][0] + '), which goes with ' + R[q.codes[k0]] + ' (' + q.pairs[k0][1] + ').';
    });
    if (q.k === 'ar' && q.parts) { var key = q.parts.key;
      return q.o.map(function (o, i) { if (i === q.a) return null;
        var At = key === 0 || key === 1 || key === 2, Rt = key === 0 || key === 1 || key === 3;
        if (i === 0) return !At || !Rt ? 'The ' + (At ? 'reason' : Rt ? 'assertion' : 'assertion, like the reason,') + ' is not correct.' : 'Both statements are correct, but the reason does not account for the assertion.';
        if (i === 1) return !At || !Rt ? 'The ' + (At ? 'reason' : Rt ? 'assertion' : 'assertion, like the reason,') + ' is not correct.' : 'The reason does explain the assertion.';
        if (i === 2) return Rt ? 'The reason is correct' + (At ? '.' : ', and it is the assertion that fails.') : 'The assertion is not correct either.';
        return /Both/.test(o) ? 'The ' + (At ? 'assertion' : 'reason') + ' is correct.' : At ? 'The assertion is correct' + (Rt ? '.' : ', and it is the reason that fails.') : 'The reason is not correct either.'; }); }
    return null;
  }
  function U_n(n) { return ['no', 'one', 'two', 'three', 'four'][n] || n; }
  function list(a) { return J.UI_list(a); }

  /* ---------- formats whose options are names, works, places or years ---------- */
  function lineFor(o, q, p) {
    var c = p[0], t;
    if (c === 'pf' || c === 'pr') {
      t = G.pairCat(p[1]); var side = c === 'pf' ? 1 : 0, own = t.items[+p[2]], hits = t.items.filter(function (x) { return (side ? G.disp(t, x[1]) : x[0]) === o; });
      if (!hits.length) return t.year ? 'No entry of this table falls in ' + o + '; the year is offered because it lies close to the correct one.' : '';
      return hits.slice(0, 2).map(function (x) { return G.fact(t, x); }).join(' ');
    }
    if (c === 'pn') { t = G.pairCat(p[1]); var k = q.o.indexOf(o), it = t.items[q.ix[k]], neg = /NOT/.test(q.q); return neg ? 'This pair is correct. ' + G.fact(t, it) : 'This pair is not correct. ' + G.fact(t, it); }
    if (c === 'ds' || c === 'dp' || c === 'df' || c === 'dn') return kingLine(o, G.dynasty(c === 'df' ? '' : p[1]) || (kings[q.o[q.a]] || [{}])[0].d);
    if (c === 'dm') { var d = dynByName[o]; return d ? 'The ' + d.name + (d.span ? ' (' + d.span + ')' : '') + ' ruled from ' + (d.capital || d.region) + '.' : ''; }
    if (c === 'ef') { var e = evByText[o]; return e ? 'This is dated ' + yl(e) + '.' : ''; }
    if (c === 'ey') { var l = evByYear[o]; return l ? 'To ' + o + ' belongs a different event: ' + l[0].t + '.' : ''; }
    if (c === 'mz') { var ps = placeBySt[o]; return ps ? 'Places marked in ' + o + ' include ' + list(ps.slice(0, 3).map(function (x) { return x.n; })) + '.' : ''; }
    if (/^r/.test(c)) {
      if (hist[o]) return H.about ? H.about(hist[o]) : '';
      if (works[o]) return workLine(works[o]);
      if (schools[o]) return 'The register places ' + list(schools[o].members.slice(0, 3).map(function (x) { return x.n; })) + ' here.';
      if (terms[o]) return 'This term, associated with ' + (H.byId[terms[o].h] || {}).n + ', means ' + lc(terms[o].m).replace(/\.$/, '') + '.';
      if (c === 'ry') { var w = (H.works || []).filter(function (x) { return x.w.y !== null && G.fmtYear(x.w.y) === o; })[0]; return w ? 'To ' + o + ' belongs a different work. ' + workLine(w) : ''; }
    }
    return '';
  }
  /* For hand-written questions without a stated reason, a name that the registers know is still identified */
  function known(o) { if (hist[o]) return H.about ? H.about(hist[o]) : ''; if (kings[o]) return kingLine(o); if (works[o]) return workLine(works[o]); if (evByText[o]) return 'This is dated ' + yl(evByText[o]) + '.'; return ''; }

  /* { ex, w: [four reasons, '' or null for the answer], trap, src, by } */
  var memo = {};
  J.why = function (q) {
    if (memo[q.id]) return memo[q.id];
    var x = J.X[q.id] || {}, p = q.id.split('|'), w = null, out;
    if (x.w) w = x.w.slice(); else {
      w = codeReasons(q);
      if (!w && q.o.length === 4 && !q.math && !q.di && p[0] !== 'cp') w = q.o.map(function (o, i) { return i === q.a ? null : q.gen ? lineFor(o, q, p) : known(o); });
      if (w && !w.some(Boolean)) w = null;
    }
    out = { ex: x.ex || q.ex || '', w: w, trap: x.trap || '', src: x.src || [], st: x.st || null, by: x.ex ? 'editorial' : q.gen ? 'derived' : 'short' };
    if (p[0] === 'm' || p[0] === 'di') out.trap = 'The other figures lie close to the answer, so an arithmetic slip leads directly to one of them. Checking the working once is quicker than choosing by estimation.';
    if (p[0] === 'lg') out.trap = 'A proposition cannot be both true and false, and \u201Cundetermined\u201D is correct only where the square of opposition leaves the value open.';
    return (memo[q.id] = out);
  };
})(window.JRF);
