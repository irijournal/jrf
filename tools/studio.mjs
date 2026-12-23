// Checks of the visual material: every name, link and position used by a dossier, a sequence, a flowchart, a book card,
// a relation, a map in stages or a mind map must point to something that exists. The publishing check calls it.
const FIELDS = new Set(['anc', 'med', 'mod', 'wor', 'his', 'res']);
const KINDS = new Set(['ca', 'ev', 'pe', 'te', 'co', 'in', 'bo', 're']);

export function studioProblems(J) {
  const out = [], say = (...a) => out.push(a.join(' ')), low = (s) => String(s).toLowerCase();
  const topic = new Map(J.topics.map((t) => [t.id, t])), unit = new Set([...J.units.map((u) => u.id), 'W1']), lib = new Set(J.LIB.map((r) => r.id));
  const who = new Set(J.historians.map((h) => h.id)), byName = new Map(J.historians.map((h) => [h.n, h.id])), debate = new Set(J.DEBATES.map((d) => d.id)), school = new Set(J.hSchools.map((s) => s.id));
  const place = (at, id, tp, u) => { if (tp && !topic.has(tp)) say(at, id, 'unknown topic', tp); if (u && !unit.has(u)) say(at, id, 'unknown unit', u); if (tp && u && topic.has(tp) && topic.get(tp).u !== u) say(at, id, 'topic and unit disagree', tp, u); };
  const four = (at, q) => { if (!q) return; const o = q.slice(1, 5); if (q.length !== 6 || o.some((x) => !x) || new Set(o.map(low)).size !== 4 || !q[5]) say(at, 'question without four different options or without an explanation'); };

  for (const [name, set, list] of [['event', J.DOSSIER, J.events], ['world event', J.DOSSIERW, J.WORLD]]) for (const i in set || {}) {
    const o = set[i], e = list[i]; if (!e || !low(e.t).startsWith(low(o.t))) say(name, i, 'title does not agree:', o.t);
    (o.b || []).forEach((b) => { if (!lib.has(b)) say(name, i, 'unknown book', b); }); (o.dq || []).forEach((d) => { if (!debate.has(d)) say(name, i, 'unknown debate', d); });
    (o.v || []).forEach((v) => { if (!who.has(v[0]) && !byName.has(v[0]) && !/ /.test(v[0])) say(name, i, 'unknown scholar', v[0]); if (v[2] && !lib.has(v[2])) say(name, i, 'unknown book', v[2]); });
    if (o.ch && !(J.CHARTS || {})[o.ch]) say(name, i, 'unknown flowchart', o.ch);
  }

  const seqs = new Set();
  for (const s of J.SEQ || []) {
    if (seqs.has(s.id)) say('sequence', s.id, 'twice'); seqs.add(s.id); if (!FIELDS.has(s.f)) say('sequence', s.id, 'field'); place('sequence', s.id, s.tp, s.u); let y = -1e9;
    s.s.forEach((x, n) => { const e = x.e !== undefined ? J.events[x.e] : null; if (x.e !== undefined && (!e || (x.k && !low(e.t).includes(low(x.k))))) say('sequence', s.id, n, 'event does not agree', x.e, x.k); const at = x.y !== undefined ? x.y : e ? e.y : NaN; if (!(at >= y)) say('sequence', s.id, n, 'is out of order'); y = at; });
  }
  for (const f in J.LANDMARKS || {}) J.LANDMARKS[f].forEach((x) => { const e = x.w !== undefined ? J.WORLD[x.w] : J.events[x.e]; if (!e || !low(e.t).includes(low(x.k))) say('landmark', f, x.k, 'does not agree with its event'); });
  for (const p of J.PALACES || []) p.rooms.forEach((r) => (r.lib || []).forEach((b) => { if (!lib.has(b)) say('palace', p.id, r.id, 'unknown book', b); }));

  for (const id of J.CHART_IDS || []) {
    const c = J.CHARTS[id], k = new Set(c.o), seen = new Set(); place('flowchart', id, c.tp, c.u); if (k.size !== c.o.length) say('flowchart', id, 'key used twice');
    for (const l of c.l) { if (!k.has(l.a) || !k.has(l.b)) { say('flowchart', id, 'link to a missing step', l.a, l.b); continue; } if (seen.has(l.a + ' ' + l.b)) say('flowchart', id, 'link twice', l.a, l.b); seen.add(l.a + ' ' + l.b); if (l.k !== 's' && c.n[l.a].g > c.n[l.b].g) say('flowchart', id, 'link goes back in time', l.a, l.b); if (l.k !== 'c' && !l.n) say('flowchart', id, 'link without a note', l.a, l.b); }
    for (const x of c.x) { if (!k.has(x[0]) || !k.has(x[1]) || !x[2]) say('flowchart', id, 'false link is incomplete', x[0], x[1]); if (seen.has(x[0] + ' ' + x[1])) say('flowchart', id, 'false link is a true one', x[0], x[1]); }
    for (const v of c.v) { if (!who.has(v[0]) && !/ /.test(v[0])) say('flowchart', id, 'unknown scholar', v[0]); if (byName.has(v[0])) say('flowchart', id, 'use the id of', v[0]); (v[2] || []).forEach((n) => { if (!k.has(n)) say('flowchart', id, 'view on a missing step', n); }); if (v[3] && !lib.has(v[3])) say('flowchart', id, 'unknown book', v[3]); }
    c.o.forEach((n) => { if (!c.l.some((l) => l.a === n || l.b === n)) say('flowchart', id, 'step without a link', n); });
  }

  for (const id of J.BOOK_IDS || []) {
    const b = J.BOOKS[id]; if (!lib.has(id)) say('book card', id, 'unknown book'); if (!J.THEMES[b.k]) say('book card', id, 'unknown theme', b.k); if (/^[a-z-]+$/.test(b.sc) && !school.has(b.sc)) say('book card', id, 'unknown school', b.sc);
    [b.cr, b.ri].forEach((v) => { if (v && v[0] && /^[a-z-]+$/.test(v[0]) && !who.has(v[0]) && !lib.has(v[0])) say('book card', id, 'unknown scholar', v[0]); });
  }
  const pair = new Set();
  for (const r of J.RELATIONS || []) { [r[0], r[1]].forEach((x) => { if (!who.has(x)) say('relation', 'unknown scholar', x); }); const k = [r[0], r[1]].sort().join(' '); if (pair.has(k)) say('relation', 'twice', k); pair.add(k); if (!J.RELK[r[2]] || !r[3]) say('relation', k, 'without kind or sentence'); }
  for (const f of J.FAMILIES || []) { const all = f.g.flat(); all.forEach((x) => { if (!who.has(x)) say('family', f.id, 'unknown scholar', x); }); if (new Set(all).size !== all.length) say('family', f.id, 'one person twice'); }

  for (const m of J.STAGES || []) {
    place('map', m.id, m.tp, m.u); let y = -1e9; const [w, e, s, n] = m.v;
    m.s.forEach((x, i) => {
      const at = `map ${m.id} stage ${i + 1}`; if (x.y < y) say(at, 'is out of order'); y = x.y; four(at, x.q); (x.e || []).forEach((v) => { if (!J.events[v]) say(at, 'unknown event', v); });
      const v = x.v || [w, e, s, n]; (x.k || []).forEach((p) => { if (p[1] < v[0] || p[1] > v[1] || p[2] < v[2] || p[2] > v[3]) say(at, 'mark outside the frame', p[0]); if (!/^[bcpx]$/.test(p[3])) say(at, 'kind of mark', p[0]); });
      const c = String(x.a).split(/\s+/).length; if (c < 25 || c > 110) say(at, 'account of', c, 'words');
    });
  }

  if (J.MIND) {
    for (const t of J.topics) if (!J.MIND[t.id]) say('mind map', 'missing for', t.id);
    for (const id in J.MIND) {
      const L = J.MIND[id].trim().split('\n'), br = new Set(), key = new Set(); let cur = ''; if (!topic.has(id)) say('mind map', id, 'unknown topic'); if (!/[.?]$/.test(L[0])) say('mind map', id, 'theme without a full stop');
      for (const x of L.slice(1)) {
        const m = /^#(\w+)(?::(.+))?$/.exec(x); if (m) { cur = m[1]; if (br.has(cur)) say('mind map', id, 'branch twice', cur); br.add(cur); if (!KINDS.has(cur.slice(0, 2))) say('mind map', id, 'unknown branch', cur); continue; }
        const p = x.split('|'); if (p.length !== 2 || !p[0].trim() || !p[1].trim()) { say('mind map', id, 'entry without two parts', x); continue; }
        if (cur === 're') { if (!topic.has(p[0]) || p[0] === id) say('mind map', id, 'related topic', p[0]); continue; }
        if (key.has(cur + ' ' + p[0])) say('mind map', id, 'entry twice', p[0]); key.add(cur + ' ' + p[0]);
      }
      if (br.size < 5) say('mind map', id, 'has only', br.size, 'branches');
    }
  }
  return out;
}
