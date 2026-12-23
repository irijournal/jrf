/* Laboratories of algebra */
import { useState } from 'preact/hooks';
import { Lab, Slide, Pickers, Tasks, Plane, Rich, trace, zeroes, N, C } from './base.jsx';
import { P, B } from '../../lib/drill.js';

/* Graph of a polynomial of degree 1, 2 or 3 and its zeroes. w: deg [3 names], none, zero (n) => text, sum, prod, open [up, down, line, cubic], big */
export function Curve({ m, w, done }) {
  const [deg, setD] = useState(m.deg || 2), [v, set] = useState(m.start || { a: 1, b: -1, c: -2, d: 0 }), { a, b, c, d } = v, co = deg === 1 ? [b, a] : deg === 2 ? [c, b, a] : [d, c, b, a], z = zeroes(co), f = (x) => co.reduceRight((s, k) => s * x + k, 0), D = b * b - 4 * a * c, X0 = -8, X1 = 8;
  const names = deg === 1 ? [['a', a], ['b', b]] : deg === 2 ? [['a', a], ['b', b], ['c', c]] : [['a', a], ['b', b], ['c', c], ['d', d]], pw = ['', 'x', 'x²', 'x³'], text = P(...names.map(([, k], i) => [k, pw[deg - i]])), is = (l) => z.length === l.length && l.every((x, i) => Math.abs(x - z[i]) < 1e-6);
  const now = { none: deg === 2 && !z.length, touch: deg === 2 && Math.abs(D) < 1e-9, two: deg === 2 && a < 0 && z.length === 2, book: deg === 2 && is([-1, 4]), three: deg === 3 && z.length === 3, one: deg === 1 && is([-1.5]), single: deg === 3 && z.length === 1 };
  const mark = (x) => (Math.abs(x - Math.round(x * 100) / 100) < 1e-6 ? N(x) : N(x) + ' …');
  return <Lab view={<Plane x0={X0} x1={X1} y0={-7} y1={7} u={40} name={'y = ' + text}>{(X, Y, W, H) => <><path class="cl" style={{ stroke: C[0] }} d={trace(f, X, Y, X0, X1, H)} />{z.filter((x) => Math.abs(x) <= 8).map((x, i) => <g key={i}><circle class="zero" cx={X(x)} cy={Y(0)} r="8" /><text class="ax b" x={X(x)} y={Y(0) - 8} dy="-.5em" text-anchor="middle">{N(x)}</text></g>)}</>}</Plane>}>
    <Pickers label={m.t} v={deg} on={(k) => { setD(k); set({ a: 1, b: k === 1 ? 2 : 0, c: k === 2 ? -4 : k === 3 ? -4 : 0, d: 0 }); }} items={[[1, w.deg[0]], [2, w.deg[1]], [3, w.deg[2]]]} />
    <p class="eqn"><Rich s={'$y = ' + text + '$'} /></p>{names.map(([k, x]) => <Slide key={k} n={'$' + k + '$'} v={x} a={k === 'a' ? -2 : -6} b={k === 'a' ? 2 : 6} s={k === 'a' ? 0.5 : 1} on={(q) => set({ ...v, [k]: k === 'a' && !q ? (x > 0 ? -0.5 : 0.5) : q })} />)}
    <p class="out" aria-live="polite"><b>{z.length ? w.zero(z.length) : w.none}</b>{z.length ? ' ' + z.map(mark).join(', ') : ''}</p>{deg === 2 && D >= -1e-9 ? <><p><Rich s={`${w.sum} $= {{−${b < 0 ? B(b) : N(b)}//${N(a)}}} = ${mark(-b / a)}$`} /></p><p><Rich s={`${w.prod} $= {{${N(c)}//${N(a)}}} = ${mark(c / a)}$`} /></p></> : <p class="soft">{deg === 1 ? w.open[2] : deg === 3 ? w.open[3] : a > 0 ? w.open[0] : w.open[1]}</p>}
    <Tasks m={m} now={now} done={done} /></Lab>;
}
