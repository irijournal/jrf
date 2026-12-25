// A record in which every field is in use, for the tests of synchronisation and backup. The content is invented for the
// tests. `variant` gives a second reader's worth of differences while the two still share their origin.
const day = (n) => { const d = new Date(Date.UTC(2026, 10, 1) + n * 864e5); return d.toISOString().slice(0, 10); };
const num = (s) => { const [y, m, d] = s.split('-').map(Number); return Math.round(new Date(y, m - 1, d).getTime() / 864e5); };

export function rich({ days = 12, perDay = 8, variant = '' } = {}) {
  const S = {
    v: 1, created: day(0), profile: { name: 'Reader One', start: day(0), days: 120, goalQ: 40, goalMin: 150, purpose: 'JRF', target: '', examDate: '2027-06-20', hours: 3, aim: '' },
    prefs: { skin: 'sepia', font: 'inter', size: 18, lh: 1.65, ls: 0, motion: 'auto', read: 'serif', width: 'medium', level: 'essential', confidence: true, focus: false, sound: false, voice: 'english', cardMode: false, tFocus: 25, tBreak: 5, keys: true, newCards: 25, calTime: '07:00', calMins: 120, calRemind: 15 },
    topics: {}, q: {}, cards: {}, log: {}, xp: 0, streak: { cur: 0, best: 0, last: '' }, freeze: 2, badges: { first: day(1) }, pyq: [], dump: [], mocks: [], quests: { day: '', list: [] }, notes: {}, plan: { days: [{ date: day(0), tasks: [{ k: 'learn', ids: ['h1-src'] }] }], start: day(0) }, planTicks: { [day(1)]: { 0: true } },
    recent: ['today', 'learn-h1-src'], navOpen: { study: true }, now: { id: 'h1-src' }, seen: { dyn: { maurya: 1 } }, vid: { it: { abc: { s: 2, w: day(2), r: day(5) } }, goal: 4, cnt: { [day(2)]: 1 } }, combo: 2, bestCombo: 6, chrono: 3, mapHits: 4,
    att: [], err: {}, marks: { fav: {}, rev: {}, amb: {}, later: {}, note: {}, col: {} }, hl: {}, bm: {}, read: {}, act: {}, diag: { at: day(3), areas: [['H1', 5, 4]], w: ['H4'], n: 40 }, lib: { thapar: { st: 2, rv: day(20), at: day(2) } }, lab: { 'chronology-1': { n: 2, s: 9, t: 12, at: day(4) } }, books2: {},
    cmaps: [{ t: 'First map', n: [[10, 20, 'Harappa'], [40, 60, 'Lothal']], l: [[0, 1, 'trade']] }], boards: [{ s: [[1, 2, 3, 4], [5, 6, 7, 8]] }], mnem: [{ t: 'Order of the Vedas', x: 'Really Your Subject Awaits', at: day(3), r: 'wv:vedas', k: 'sentence' }], teach: { 'h1-src': [{ at: day(3), s: 4, of: 5, t: 'Sources are of two kinds.' }] }, teachDraft: ['h2-ind', 'The cities had drains'],
    debates: { aryan: { at: day(4), side: 'indigenous', a: 'Evidence one', b: 'Evidence two', n: 'Open question' } }, reports: [{ id: 'r1', kind: 'question', ref: 'h|h1-src|2', label: '', what: 'Wrong date', fix: '', src: '', at: day(5), closed: '' }], desk: [{ id: 'd1', q: 'Draft question?', o: ['a', 'b', 'c', 'd'], a: 1, w: ['', '', '', ''] }],
    exam: { ids: ['h|h1-src|0', 'h|h1-src|1'], title: 'Paper 1 mock', ans: [1, null], sec: [12, 0], i: 1, limit: 3600, left: 3000, start: 1766000000000 }, sess: { ids: ['h|h1-src|2'], title: 'Practice', mode: 'practice', i: 0, ans: [], start: 1766000100000 }, retest: { 'h1-src': { h: [[num(day(5)), 3, 5]], at: day(5), c: 3, n: 5 } },
    mem: { 'ev:1526a': [4, 2, 1, 1, num(day(6)), 3.5, 1, num(day(5)), 3, 40, 1, num(day(6))] }, vis: { lv: { match: { l: 2, w: 0, f: 0 } }, f: 'pol', cues: true, cols: ['Mughal period'], pal: { fortgate: day(4) }, tl: { w: 'mughal', d: '', z: 2, ev: 1, dy: 1, bk: 1, wo: 1 }, hook: { w: 'my aunt', p: 'the station' }, route: ['gate', 'stairs'] },
    vault: [{ k: 'ev', r: '1526a', at: day(4), n: 'Remember the river', col: ['Mughal period'], hl: 1, an: [[10, 20, 'Here']] }], mmaps: { 'h1-src': { a: [['root', 'x1', 'Added by me']], x: ['h1-src.3'], w: [] } }, own: { 'h|h1-src|2': { f: 'Front', b: 'Back', u: 'H1' } }, did: { ['weak' + day(3)]: 1 }, dayMin: [day(11), 90],
    onboarded: 1, told: 1, seenKeys: 1, lastBackup: day(6), copyAt: day(7), savedAt: 1766000200000, activeAt: 1766000200000, hasBooks: 0, pf: { units: ['H1'], n: 20 }, tlPos: 3, tlF: 'pol', diagUnit: 'H1', mapLayers: ['rivers']
  };
  ['h1-src', 'h1-pre', 'h2-ind', 'h4-del'].forEach((id, i) => { S.topics[id] = { st: 2 + (i % 2), stage: i, next: day(10 + i), learnedAt: day(i), revs: i, h: i ? [[num(day(i + 2)), 1]] : undefined }; if (!i) delete S.topics[id].h; S.read[id] = { p: 40 + 20 * i, at: day(i + 1) }; S.notes[id] = `Note on ${id}\nSecond line\nThird line`; S.bm[id] = { p2: 1 }; S.hl[id] = { p1: [{ s: 3, e: 9, q: 'words', c: 1 }] }; });
  for (let d = 0; d < days; d++) {
    const l = S.log[day(d)] = { q: 0, c: 0, xp: 0, min: 5, learned: d < 4 ? [['h1-src', 'h1-pre', 'h2-ind', 'h4-del'][d]] : [], revised: d % 3 ? 1 : 0, cards: d, u: {}, types: {}, act: { read: 10 + d, practice: 12.5 }, pap: [2, 20.5] };
    for (let k = 0; k < perDay; k++) {
      const id = `h|h${1 + (k % 4)}-x|${d * 3 + k}`, ok = (d + k) % 3 ? 1 : 0, r = S.q[id] || (S.q[id] = [0, 0, 0, 0, 0, 0, 0, 0]);
      r[0]++; if (ok) r[1]++; r[2] = num(day(d)); r[3] = ok ? Math.min(5, r[3] + 1) : 0; r[4] = ok ? 0 : r[2] + 1; r[5] = ok ? 3 : 0.5; r[6] = r[0] - r[1]; r[7] = k % 4;
      S.att.push([id, r[2], ok, k % 4, 10 + k * 7 + d, k % 4, 0, 'p', 'H' + (1 + (k % 4)), 0, '', 1]); l.q++; l.c += ok; l.xp += ok ? 10 : 2; const u = l.u['H' + (1 + (k % 4))] || (l.u['H' + (1 + (k % 4))] = [0, 0]); u[0]++; u[1] += ok; const t = l.types.mc || (l.types.mc = [0, 0]); t[0]++; t[1] += ok;
      if (!ok) S.err[id] = { t: 'fact', by: 'inferred', note: '', res: '', n: 1, last: r[2], p: 2, u: 'H1', tp: '' };
    }
    S.xp += l.xp; S.streak = { cur: d + 1, best: d + 1, last: day(d) };
  }
  for (let i = 0; i < 40; i++) { S.cards['c|h1-src|' + i] = i % 2 ? [2, num(day(12)), 3, 1, 4.5, num(day(5))] : [0, num(day(1)), 0, 0]; }
  for (let i = 0; i < 30; i++) S.marks.fav[`h|h1-src|${i}`] = day(i % 10);
  S.marks.rev['h|h1-src|1'] = day(2); S.marks.later['h|h1-src|4'] = day(2); S.marks.amb['h|h1-src|5'] = day(2); S.marks.note['h|h1-src|1'] = 'Compare with the pillar edict'; S.marks.col['Land revenue'] = ['h|h1-src|1', 'h|h1-src|7'];
  S.dump.push({ t: 'Read about Bhimbetka', day: day(2), done: false }, { t: 'Ask about Lothal', day: day(3), done: true });
  S.pyq.push({ y: '2018', yr: 2018, q: 'Imported question one?', o: ['a', 'b', 'c', 'd'], a: 1, u: 'H1' }, { y: '2018', yr: 2018, q: 'Imported question two?', o: ['e', 'f', 'g', 'h'], a: 2, u: 'H2' });
  S.q['y|1'] = [1, 1, num(day(4)), 1, 0, 3, 0, 0]; S.marks.fav['y|1'] = day(4);
  for (let i = 0; i < 8; i++) S.mocks.push({ day: day(2 + i), kind: 'full', score: 60 + i, total: 100, tried: 98, marks: 120 + 2 * i, max: 200, p1: [20, 50], p2: [40 + i, 50], units: { H1: [5, 4] }, min: 170, sec: 60, ...(i > 1 ? { d: { ids: ['h|h1-src|0'], ans: [1], sec: [20], chg: [], marked: [] } } : {}) });
  if (variant) {
    S.notes['h9-new'] = 'Written on the ' + variant; S.notes['h1-src'] += '\nAdded on the ' + variant; S.marks.fav['h|only-' + variant + '|1'] = day(9); S.dump.push({ t: 'Thought on the ' + variant, day: day(9), done: false });
  }
  return S;
}
export { day, num };
