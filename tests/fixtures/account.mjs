// A small stand-in for the account in the database, for the tests of the engine that run without PostgreSQL.
// It follows the functions sync_pull, sync_push, create_snapshot, snapshot_records, restore_snapshot, begin_move, put_move,
// finish_move and undo_move in supabase/migrations. The real functions are tested by supabase/tests/rules.sql.
export function account(canon) {
  const A = { rev: 0, epoch: 1, recs: new Map(), old: [], conflicts: [], snaps: [], moves: [], pushes: new Map(), calls: [], devices: {}, clock: () => Date.now(), max: 1e6 };
  const fail = (code) => { throw Object.assign(new Error(code), { code }); };
  const keep = (r, until) => A.old.push({ ...r, until });
  const at = (rev) => { const out = new Map(); for (const r of [...A.old.filter((x) => x.rev <= rev && x.until > rev), ...[...A.recs.values()].filter((x) => x.rev <= rev)]) if (r.s !== 'null') out.set(r.id, r); return out; };
  const snap = (kind, label) => { const s = { id: 's' + (A.snaps.length + 1), kind, label, rev: A.rev, at: A.clock() }; A.snaps.push(s); return s.id; };
  const write = (c, k, i, s, dev) => { const id = [c, k, i].join('|'), cur = A.recs.get(id); if (cur) keep(cur, A.rev + 1); A.rev++; A.recs.set(id, { id, c, k, i, s, v: cur ? cur.v + 1 : 1, rev: A.rev, ms: A.clock(), dev }); return A.recs.get(id); };
  const restore = (id, dev, areas, mode) => { const s = A.snaps.find((x) => x.id === id) || fail('snapshot-unknown'), T = at(s.rev), before = snap('before-restore', ''); let n = 0;
    for (const key of new Set([...T.keys(), ...A.recs.keys()])) { const r = T.get(key), cur = A.recs.get(key), c = (r || cur).c; if (areas && !areas.includes(c)) continue; const want = r ? r.s : 'null', have = cur ? cur.s : 'null'; if (want === have || (mode === 'missing' && have !== 'null')) continue; write(c, (r || cur).k, (r || cur).i, want, dev); n++; }
    return { changed: n, before, rev: A.rev }; };
  const F = {
    sync_pull(dev, { p_since = 0, p_limit = 1000 }) {
      const rows = [...A.recs.values()].filter((r) => r.rev > p_since && (p_since > 0 || r.s !== 'null')).sort((a, b) => a.rev - b.rev).slice(0, p_limit);
      return { rows: rows.map((r) => [r.c, r.k, r.i, r.v, r.rev, JSON.parse(r.s), r.ms, r.dev]), rev: rows.length < p_limit ? A.rev : rows[rows.length - 1].rev, more: rows.length === p_limit, epoch: A.epoch, conflicts: A.conflicts.filter((c) => !c.done).length };
    },
    sync_push(dev, { p_changes, p_push }) {
      const out = [], conflicts = () => A.conflicts.filter((c) => !c.done).length; if (p_push && A.pushes.has(p_push)) return { results: A.pushes.get(p_push), rev: A.rev, epoch: A.epoch, conflicts: conflicts() };
      p_changes.forEach((x, n) => {
        const s = canon(x.d === undefined ? null : x.d), id = [x.c, x.k, x.i].join('|'), cur = A.recs.get(id); let v, rev = A.rev;
        if (!/^[a-z][a-z0-9-]{0,39}$/.test(x.k) || !x.i || x.i.length > 300) return out.push([n, 'refused', 'bad-record']); if (Buffer.byteLength(s) > A.max) return out.push([n, 'refused', 'too-large']);
        if (!cur) { if (s === 'null') return out.push([n, 'ok', 0, A.rev]); const r = write(x.c, x.k, x.i, s, dev); v = r.v; rev = r.rev; }
        else if (cur.s === s) { v = cur.v; if (!x.x) return out.push([n, 'ok', cur.v, cur.rev, cur.dev]); }
        else if (cur.v !== (x.b || 0)) return out.push([n, 'conflict', cur.v, cur.rev, JSON.parse(cur.s), cur.ms, cur.dev]);
        else { const r = write(x.c, x.k, x.i, s, dev); v = r.v; rev = r.rev; }
        if (x.x && x.x.d !== null) { const o = canon(x.x.d); if (!A.conflicts.some((c) => c.id === id && c.other === o && !c.done)) A.conflicts.push({ id, other: o, dev: x.x.v }); }
        out.push([n, 'ok', v, A.rev]);
      });
      if (p_push) A.pushes.set(p_push, out.map((r) => (r[1] === 'conflict' ? r.slice(0, 2) : r))); return { results: out, rev: A.rev, epoch: A.epoch, conflicts: conflicts() };
    },
    create_snapshot: (dev, { p_kind = 'manual', p_label = '' }) => snap(p_kind, p_label),
    snapshot_records(dev, { p_id, p_offset = 0, p_limit = 1000 }) { const s = A.snaps.find((x) => x.id === p_id) || fail('snapshot-unknown'), l = [...at(s.rev).values()].sort((a, b) => (a.id < b.id ? -1 : 1)).slice(p_offset, p_offset + p_limit); return { rows: l.map((r) => [r.c, r.k, r.i, JSON.parse(r.s)]), more: l.length === p_limit }; },
    restore_snapshot: (dev, { p_id, p_collections = null, p_mode = 'exact' }) => restore(p_id, dev, p_collections, p_mode),
    begin_move(dev) { const m = { id: 'm' + (A.moves.length + 1), snapshot: snap('before-move', ''), rows: new Map(), state: 'reading' }; A.moves.push(m); return { batch: m.id, snapshot: m.snapshot }; },
    put_move(dev, { p_batch, p_rows }) { const m = A.moves.find((x) => x.id === p_batch) || fail('move-unknown'); p_rows.forEach((r) => m.rows.set(r.slice(0, 3).join('|'), r)); return p_rows.length; },
    finish_move(dev, { p_batch, p_result }) { const m = A.moves.find((x) => x.id === p_batch) || fail('move-unknown'), counts = {}, missing = []; for (const [id, r] of m.rows) { const c = (counts[r[0]] = counts[r[0]] || { read: 0, present: 0, identical: 0 }), cur = A.recs.get(id); c.read++; if (cur && cur.s !== 'null') c.present++; else missing.push(r.slice(0, 3)); if (cur && cur.s === canon(r[3])) c.identical++; } m.state = !missing.length && p_result.test ? 'verified' : 'merged'; return { state: m.state, counts, missing }; },
    undo_move(dev, { p_batch }) { const m = A.moves.find((x) => x.id === p_batch) || fail('move-unknown'); m.state = 'undone'; return restore(m.snapshot, dev, null, 'exact'); }
  };
  /* One line to the account. net.down: nothing arrives; net.lose: the request arrives and the answer is lost */
  A.line = (dev, net) => async (name, args = {}) => {
    await null; if (net.down) throw Object.assign(new Error('network'), { code: 'network' }); if (A.devices[dev]) fail(A.devices[dev]);
    A.calls.push(name); const r = JSON.parse(JSON.stringify(F[name](dev, JSON.parse(JSON.stringify(args))) ?? null)); if (net.lose && net.lose(name)) throw Object.assign(new Error('network'), { code: 'network' }); return r;
  };
  A.live = () => [...A.recs.values()].filter((r) => r.s !== 'null'); A.text = (c, k, i) => { const r = A.recs.get([c, k, i].join('|')); return r ? JSON.parse(r.s) : undefined; };
  A.at = at; return A;
}
