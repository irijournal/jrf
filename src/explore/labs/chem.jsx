/* Laboratories of Chemistry */
import { useState } from 'preact/hooks';
import { Lab, Tasks, Rich, Slide, Pickers, N, cls } from './base.jsx';
import { look } from '../../lib/chem.js';
import { Btn } from '../../ui/kit.jsx';

/* Balance an equation: every atom is a dot. w: pick, left, right, ok, low, no (with {x}), more, less, again */
const SET = { mg: [['Mg', 'O2'], ['MgO']], h2o: [['H2', 'O2'], ['H2O']], ch4: [['CH4', 'O2'], ['CO2', 'H2O']], fe: [['Fe', 'H2O'], ['Fe3O4', 'H2']], pb: [['Pb(NO3)2'], ['PbO', 'NO2', 'O2']], al: [['Al2(SO4)3', 'BaCl2'], ['AlCl3', 'BaSO4']] };
export function Balance({ m, w, done }) {
  const ids = m.tasks.map((x) => x[0]).filter((k) => SET[k]), [id, setId] = useState(ids[0]), [all, setAll] = useState({}), [got, setGot] = useState({}), [l, r] = SET[id], n = all[id] || l.concat(r).map(() => 1), s = look(l, r, n), good = s.ok && s.low;
  const put = (i, v) => { const x = n.slice(); x[i] = Math.max(1, Math.min(8, v)); setAll({ ...all, [id]: x }); const y = look(l, r, x); if (y.ok && y.low) setGot({ ...got, [id]: true }); };
  const dots = (k, c, side) => Array.from({ length: Math.min(c, 36) }, (_, i) => <circle key={i} class={'edge o' + ((s.el.indexOf(k) % 7) + 1)} cx={320 + side * (44 + (i % 12) * 20)} cy={-20 + Math.floor(i / 12) * 20} r="8.500" />);
  return <Lab wide view={<svg viewBox={`0 0 640 ${40 + s.el.length * 76}`} class="dw wd" role="img" aria-label={s.el.map((k) => `${k}: ${s.a[k]}, ${s.b[k]}`).join('; ')}><text class="sm" x="290" y="22" text-anchor="end">{w.left}</text><text class="sm" x="350" y="22">{w.right}</text>
    {s.el.map((k, i) => <g key={k} transform={`translate(0 ${78 + i * 76})`}><path class="ld" d="M20 -38L620 -38" style={{ opacity: 0.4 }} />{dots(k, s.a[k], -1)}{dots(k, s.b[k], 1)}<rect x="298" y="-31" width="44" height="26" rx="5" class={s.a[k] === s.b[k] ? 'o3' : 'o6'} /><text x="320" y="-12" text-anchor="middle">{k}</text><text x="320" y="16" text-anchor="middle" class="sm">{s.a[k]} | {s.b[k]}</text></g>)}</svg>}>
    <div class="row wrap lgb" role="group" aria-label={w.pick}>{ids.map((k, i) => <button key={k} type="button" class={cls('chip', k === id && 'on')} aria-pressed={k === id} onClick={() => setId(k)}>{i + 1}{got[k] ? ' ✓' : ''}</button>)}</div>
    <div class="bal">{l.concat(r).map((f, i) => <span key={i} class="bs">{i === l.length ? <b class="ar" aria-label={w.right}><Rich s="#-->#" /></b> : i ? <b>+</b> : null}<span class="stp"><button type="button" aria-label={`${w.less}: ${f}`} disabled={n[i] < 2} onClick={() => put(i, n[i] - 1)}>−</button><output>{n[i]}</output><button type="button" aria-label={`${w.more}: ${f}`} disabled={n[i] > 7} onClick={() => put(i, n[i] + 1)}>+</button></span><Rich s={`#${f}#`} /></span>)}</div>
    <p class="out" role="status">{good ? w.ok : s.ok ? w.low : w.no.replace('{x}', s.el.filter((k) => s.a[k] !== s.b[k]).join(', '))}</p>
    {good && ids.indexOf(id) < ids.length - 1 ? <Btn onClick={() => setId(ids[ids.indexOf(id) + 1])}>{w.next}</Btn> : null}<Tasks m={m} now={got} done={done} /></Lab>;
}

/* The pH scale with four indicators. w: subs [[name, pH]], lit, phe, meth, uni, red, blue, violet, none, pink, orange, yellow, acid, base, neutral, more, less, same ({n}: number) */
const HUE = ['#c9202f', '#d63a2f', '#e2572f', '#ec7a2f', '#f3a02f', '#f2c233', '#d9cf3c', '#58b04b', '#2f9c74', '#2a87a3', '#2d66b4', '#3d4fa8', '#4f3d9c', '#5a2f8c', '#46206c'];
export function Ph({ m, w, done }) {
  const [v, set] = useState(2.2), lit = v < 6.5 ? 'red' : v > 7.5 ? 'blue' : 'violet', phe = v > 8.2 ? 'pink' : 'none', met = v < 3.1 ? 'red' : v > 4.4 ? 'yellow' : 'orange', COL = { red: '#d8473f', blue: '#3f66bd', violet: '#8a62a8', none: 'transparent', pink: '#e2559c', yellow: '#f0c93a', orange: '#ee8f3a' }, big = 10 ** Math.abs(7 - v), two = +big.toPrecision(2), num = two >= 10000 ? two.toLocaleString('en-IN') : N(two, 1);
  const tube = (x, c, name, word) => <g key={name} transform={`translate(${x} 0)`}><path class="o0 edge" d="M-22 150L-22 262C-22 292 22 292 22 262L22 150" /><path d="M-20.500 188L-20.500 262C-20.500 290 20.500 290 20.500 262L20.500 188Z" style={{ fill: c === 'transparent' ? 'var(--o4)' : c, opacity: c === 'transparent' ? 0.35 : 1 }} /><path class="aw" d="M-28 150L28 150" /><text x="0" y="322" text-anchor="middle">{name}</text><text x="0" y="346" text-anchor="middle" class="sm">{word}</text></g>;
  return <Lab view={<svg viewBox="0 0 640 360" class="dw wd" role="img" aria-label={`pH ${N(v)}`}>{HUE.map((c, i) => <g key={i}><rect x={20 + i * 40} y="46" width="40" height="40" style={{ fill: c }} /><text x={40 + i * 40} y="112" text-anchor="middle" class="sm">{i}</text></g>)}<path class="aw" d={`M${40 + v * 40} 42L${32 + v * 40} 26L${48 + v * 40} 26Z`} style={{ fill: 'var(--ink)' }} /><text x="20" y="20" class="sm">{w.acid}</text><text x="620" y="20" class="sm" text-anchor="end">{w.base}</text>
    {tube(95, COL[lit], w.lit, w[lit])}{tube(245, COL[phe], w.phe, w[phe])}{tube(395, COL[met], w.meth, w[met])}{tube(545, HUE[Math.round(v)], w.uni, `pH ${N(v)}`)}</svg>}>
    <Slide n="pH" v={v} on={set} a={0} b={14} s={0.1} /><div class="row wrap lgb">{w.subs.map(([n, p]) => <button key={n} type="button" class={cls('chip', Math.abs(p - v) < 0.01 && 'on')} onClick={() => set(p)}>{n}</button>)}</div>
    <p class="out" role="status"><b>pH {N(v)}</b>, {v < 6.95 ? w.acid : v > 7.05 ? w.base : w.neutral}<br />{Math.abs(v - 7) < 0.05 ? w.same : (v < 7 ? w.more : w.less).replace('{n}', num)}</p>
    <Tasks m={m} now={{ neutral: Math.abs(v - 7) < 0.05, pink: phe === 'pink', apart: met === 'yellow' && lit === 'red', ten: Math.abs(v - 6) < 0.05 }} done={done} /></Lab>;
}

/* Metal strips in salt solutions. w: strip, sol, before, after, yes, no (with {a}, {b}), done, names {Mg, Zn, Fe, Cu, Ag} */
const RANK = { Mg: 5, Zn: 4, Fe: 3, Cu: 2, Ag: 1 }, SALT = [['ZnSO4', 'Zn'], ['FeSO4', 'Fe'], ['CuSO4', 'Cu'], ['AgNO3', 'Ag']], WET = { Mg: 'o0', Zn: 'o0', Fe: 'o3', Cu: 'o7', Ag: 'o0' }, MET = { Mg: 'o8', Zn: 'o8', Fe: 'o8', Cu: 'o6', Ag: 'o4' };
export function Displace({ m, w, done }) {
  const [a, setA] = useState('Zn'), [i, setI] = useState(0), [log, setLog] = useState({}), [salt, b] = SALT[i], yes = RANK[a] > RANK[b], ag = b === 'Ag', prod = ag ? `${a}(NO3)2` : `${a}SO4`, eq = ag ? `${a} + 2AgNO3 --> ${prod} + 2Ag` : `${a} + ${salt} --> ${prod} + ${b}`;
  const go = (x, j) => { setA(x); setI(j); setLog({ ...log, [x + SALT[j][1]]: RANK[x] > RANK[SALT[j][1]] ? 1 : 2 }); };
  const glass = (x, wet, dep, cap) => <g transform={`translate(${x} 0)`}><path class={wet + ' edge'} d="M-88 96L-80 252C-80 262 80 262 80 252L88 96Z" style={{ strokeWidth: 0 }} /><path class="edge" style={{ fill: 'none' }} d="M-94 52L-81 252C-80 262 80 262 81 252L94 52" /><path class="ld" d="M-90 96L90 96" /><path class={MET[a] + ' edge'} d="M-13 24L13 24L13 226L-13 226Z" />{dep ? [[-17, 112], [-11, 138], [-18, 164], [-12, 192], [-16, 218], [17, 120], [12, 148], [18, 176], [12, 204], [2, 228], [-2, 126], [3, 158], [-3, 186], [4, 212]].map(([p, q], k) => <circle key={k} class={MET[dep] + ' edge'} cx={p} cy={q} r={8 + (k % 3)} style={{ strokeWidth: 1.2 }} />) : null}<text x="0" y="296" text-anchor="middle" class="sm">{cap}</text></g>;
  return <Lab view={<svg viewBox="0 -22 640 332" class="dw wd" role="img" aria-label={`${w.names[a]}, ${salt}`}>{glass(170, WET[b], null, w.before)}{glass(470, yes ? WET[a] : WET[b], yes ? b : null, w.after)}<text x="170" y="8" text-anchor="middle">{w.names[a]}</text><path class="aw" d="M300 160L336 160M326 152L336 160L326 168" /></svg>}>
    <p class="lab1">{w.strip}</p><Pickers v={a} on={(x) => go(x, i)} label={w.strip} items={Object.keys(RANK).map((k) => [k, w.names[k]])} /><p class="lab1">{w.sol}</p><Pickers v={i} on={(j) => go(a, j)} label={w.sol} items={SALT.map(([s], j) => [j, `#${s}#`])} />
    <p class="out" role="status">{(yes ? w.yes : a === b ? w.same : w.no).replace('{a}', w.names[a]).replace('{b}', w.names[b])}{yes ? <><br /><Rich s={`#${eq}#`} /></> : null}</p>
    <table class="mini"><thead><tr><th />{SALT.map(([s]) => <th key={s} scope="col"><Rich s={`#${s}#`} /></th>)}</tr></thead><tbody>{Object.keys(RANK).map((k) => <tr key={k}><th scope="row">{k}</th>{SALT.map(([, z]) => <td key={z} class={log[k + z] === 1 ? 'y' : ''}>{log[k + z] === 1 ? '✓' : log[k + z] ? '×' : ''}</td>)}</tr>)}</tbody></table>
    <Tasks m={m} now={{ blue: !!(log.MgCu === 1 || log.ZnCu || log.FeCu), stay: !!(log.CuFe || log.AgFe), only: !!log.CuAg, zinc: !!log.MgZn }} done={done} /></Lab>;
}

/* Build a carbon compound. w: n, kind, stems [6], kinds {ane: [chip, ending], ene, yne, ol, al, one, acid, chloro}, name order: stem + ending, chloro in front; formula, series {kind: general formula} */
export function Chain({ m, w, done }) {
  const [n0, setN] = useState(3), [k, setK] = useState('ane'), low = k === 'one' ? 3 : k === 'ene' || k === 'yne' ? 2 : 1, n = Math.max(n0, low), gap = Math.min(92, 440 / Math.max(1, n - 1)), x0 = 320 - (gap * (n - 1)) / 2 - (/ol|acid|chloro/.test(k) ? 20 : 0), cy = 150, els = [], arm = Math.min(58, gap * 0.72);
  const at = (i) => x0 + i * gap, bond = (x1, y1, x2, y2, c = 1, key) => { const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ox = (-dy / L) * 6, oy = (dx / L) * 6; for (let q = 0; q < c; q++) { const s = c === 1 ? 0 : c === 2 ? q * 2 - 1 : (q - 1) * 1.5; els.push(<path key={key + q} class="aw" d={`M${x1 + ox * s} ${y1 + oy * s}L${x2 + ox * s} ${y2 + oy * s}`} />); } }, dots = [], atom = (x, y, s) => dots.push([x, y, s]);
  for (let i = 0; i < n - 1; i++) bond(at(i), cy, at(i + 1), cy, i === 0 ? (k === 'ene' ? 2 : k === 'yne' ? 3 : 1) : 1, 'c' + i);
  for (let i = 0; i < n; i++) {
    const x = at(i), last = i === n - 1; let left = 4 - (i ? (i === 1 && k === 'ene' ? 2 : i === 1 && k === 'yne' ? 3 : 1) : 0) - (last ? 0 : i === 0 && k === 'ene' ? 2 : i === 0 && k === 'yne' ? 3 : 1); const dir = []; if (!i) dir.push([-1, 0]); if (last) dir.push([1, 0]); dir.push([0, -1], [0, 1]);
    if (last && /^(ol|acid|chloro)$/.test(k)) { const j = dir.findIndex((d) => d[0] === 1), d = dir.splice(j, 1)[0]; bond(x, cy, x + arm * d[0] + 8, cy, 1, 'g'); if (k === 'chloro') atom(x + arm + 8, cy, 'Cl'); else { bond(x + arm + 8, cy, x + 2 * arm + 14, cy, 1, 'h'); atom(x + arm + 8, cy, 'O'); atom(x + 2 * arm + 14, cy, 'H'); } left--; }
    if ((last && /^(al|acid)$/.test(k)) || (i === 1 && k === 'one')) { const j = dir.findIndex((d) => d[1] === -1); dir.splice(j, 1); bond(x, cy, x, cy - 66, 2, 'o'); atom(x, cy - 66, 'O'); left -= 2; }
    dir.slice(0, left).forEach((d, q) => { const s = d[0] ? arm : 60; bond(x, cy, x + d[0] * s, cy + d[1] * s, 1, `h${i}${q}`); atom(x + d[0] * s, cy + d[1] * s, 'H'); }); atom(x, cy, 'C');
  }
  const R = (c) => (c < 1 ? 'H' : `${c === 1 ? 'C' : 'C' + c}H${2 * c + 1}`), f = { ane: `${n === 1 ? 'C' : 'C' + n}H${2 * n + 2}`, ene: `C${n}H${2 * n}`, yne: `C${n}H${2 * n - 2}`, ol: R(n) + 'OH', al: R(n - 1) + 'CHO', acid: R(n - 1) + 'COOH', one: 'CH3CO' + R(n - 2), chloro: R(n) + 'Cl' }[k], name = k === 'chloro' ? w.kinds.chloro[1] + w.stems[n - 1] + w.kinds.ane[1] : w.stems[n - 1] + w.kinds[k][1], T = { C: 'o8', H: 'o0', O: 'o6', Cl: 'o3' };
  return <Lab wide view={<svg viewBox="0 0 640 280" class="dw wd" role="img" aria-label={name}>{els}{dots.map(([x, y, s], i) => <g key={i}><circle class={T[s] + ' edge'} cx={x} cy={y} r={s === 'H' ? 15 : 19} /><text x={x} y={y + 6} text-anchor="middle">{s}</text></g>)}</svg>}>
    <p class="out big" role="status"><b>{name[0].toUpperCase() + name.slice(1)}</b> <Rich s={`#${f}#`} /><br /><small><Rich s={w.kinds[k][2]} /></small></p><Slide n={w.n} v={n} on={setN} a={low} b={6} /><p class="lab1">{w.kind}</p><Pickers v={k} on={setK} label={w.kind} items={Object.keys(w.kinds).map((x) => [x, w.kinds[x][0]])} />
    <Tasks m={m} now={{ ethanol: k === 'ol' && n === 2, acid: k === 'acid' && n === 2, propene: k === 'ene' && n === 3, ketone: k === 'one' && n === 3, butane: k === 'ane' && n === 4 }} done={done} /></Lab>;
}
