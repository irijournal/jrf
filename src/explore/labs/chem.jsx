/* Laboratories of Chemistry */
import { useState } from 'preact/hooks';
import { Lab, Tasks, Rich, cls } from './base.jsx';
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
