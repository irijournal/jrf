/* Laboratories of algebra */
import { useState } from 'preact/hooks';
import { Lab, Slide, Pickers, Tasks, Plane, Rich, trace, zeroes, N, C } from './base.jsx';
import { P, B, F, roots } from '../../lib/drill.js';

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

/* Two lines ax + by + c = 0 and what they have in common. w: line [2 names], one (with {p}), par, same, zero, kinds {one, par, same} */
export function Lines({ m, w, done }) {
  const [v, set] = useState(m.start || [[1, 1, -5], [2, -1, -4]]), [k, setK] = useState(1), [p, q] = v, det = p[0] * q[1] - q[0] * p[1], x = (p[1] * q[2] - q[1] * p[2]) / det, y = (p[2] * q[0] - q[2] * p[0]) / det, kind = det ? 'one' : p[0] * q[2] === q[0] * p[2] ? 'same' : 'par', sub = ['₁', '₂'];
  const put = (i, z) => { const n = v.map((l) => l.slice()); n[k][i] = i < 2 && !z ? (n[k][i] > 0 ? -1 : 1) : z; set(n); }, eq = (l) => P([l[0], 'x'], [l[1], 'y'], [l[2], '']) + ' = 0', near = (a, b) => kind === 'one' && Math.abs(x - a) < 1e-9 && Math.abs(y - b) < 1e-9;
  const now = { meet: near(1, 4), par: kind === 'par', same: kind === 'same', origin: near(0, 0) }, rat = (i) => F(p[i], q[i]), rel = kind === 'one' ? '{{a₁//a₂}} ≠ {{b₁//b₂}}' : kind === 'same' ? '{{a₁//a₂}} = {{b₁//b₂}} = {{c₁//c₂}}' : '{{a₁//a₂}} = {{b₁//b₂}} ≠ {{c₁//c₂}}', side = x > 4;
  return <Lab view={<Plane x0={-8} x1={8} y0={-8} y1={8} u={38} name={eq(p) + ', ' + eq(q)}>{(X, Y, W, H) => <>{v.map((l, i) => <path key={i} class="cl" style={{ stroke: C[i], strokeWidth: !i && kind === 'same' ? 9 : 3, opacity: !i && kind === 'same' ? 0.45 : 1 }} d={trace((t) => -(l[0] * t + l[2]) / l[1], X, Y, -8, 8, H, 160)} />)}{kind === 'one' && Math.abs(x) <= 8 && Math.abs(y) <= 8 ? <><circle class="zero" cx={X(x)} cy={Y(y)} r="8" /><text class="ax b" x={X(x)} y={Y(y)} dx={side ? '-.8em' : '.8em'} dy={y > 7 ? '1.4em' : '-.7em'} text-anchor={side ? 'end' : 'start'}>({N(x)}, {N(y)})</text></> : null}</>}</Plane>}>
    <Pickers label={m.t} v={k} on={setK} items={[[0, w.line[0]], [1, w.line[1]]]} />{v.map((l, i) => <p key={i} class="eqn" style={{ color: C[i] }}><Rich s={'$' + eq(l) + '$'} /></p>)}
    {['a', 'b', 'c'].map((n, i) => <Slide key={n} n={`$${n}${sub[k]}$`} v={v[k][i]} a={-6} b={6} on={(z) => put(i, z)} />)}
    <p class="out" aria-live="polite"><b>{w.kinds[kind]}</b><br />{kind === 'one' ? w.one.replace('{p}', `(${N(x)}, ${N(y)})`) : w[kind]}</p>
    <p><Rich s={`$${[0, 1, 2].slice(0, q[2] ? 3 : 2).map((i) => `{{${'abc'[i]}₁//${'abc'[i]}₂}} = ${rat(i)}`).join(', ')}$${q[2] ? '' : `, ${w.zero}`}`} /></p><p class="soft"><Rich s={`$${rel}$`} /></p>
    <Tasks m={m} now={now} done={done} /></Lab>;
}

/* Quadratic equation ax² + bx + c = 0, its discriminant and its roots. w: disc, kinds [none, one, two], more [3 texts], roots */
export function Disc({ m, w, done }) {
  const [v, set] = useState(m.start || { a: 1, b: -2, c: -3 }), { a, b, c } = v, k = roots(a, b, c), f = (x) => a * x * x + b * x + c, is = (...l) => k.x.length === l.length && k.x.every((x, i) => Math.abs(x - l[i]) < 1e-9), rat = k.n === 2 && !k.both;
  const now = { equal: k.n === 1, none: k.D < 0, two: is(2, 3), surd: !!k.both, neg: k.n === 2 && k.x[1] < 0, zero: k.n === 2 && k.x.some((x) => !x) }, text = P([a, 'x²'], [b, 'x'], [c, '']);
  return <Lab view={<Plane x0={-7} x1={7} y0={-8} y1={8} u={40} name={text + ' = 0'}>{(X, Y, W, H) => <><path class="cl" style={{ stroke: C[k.n === 2 ? 0 : k.n ? 2 : 1] }} d={trace(f, X, Y, -7, 7, H)} />{k.x.filter((x) => Math.abs(x) <= 7).map((x, i) => <circle key={i} class="zero" cx={X(x)} cy={Y(0)} r="8" />)}</>}</Plane>}>
    <p class="eqn"><Rich s={'$' + text + ' = 0$'} /></p>{['a', 'b', 'c'].map((n) => <Slide key={n} n={'$' + n + '$'} v={v[n]} a={n === 'a' ? -3 : -6} b={n === 'a' ? 3 : 6} on={(q) => set({ ...v, [n]: n === 'a' && !q ? (a > 0 ? -1 : 1) : q })} />)}
    <p><Rich s={`${w.disc} $b² − 4ac = ${B(b)}² − 4 × ${B(a)} × ${B(c)} = ${N(k.D)}$`} /></p><p class="out" aria-live="polite"><b>{w.kinds[k.n]}</b><br /><Rich s={k.n ? `$x = ${k.both || k.t.join('$ ' + w.or + ' $')}$` : w.none} /></p><p class="soft">{k.n === 2 ? (rat ? w.more[1] : w.more[2]) : k.n ? w.more[0] : null}</p>
    <Tasks m={m} now={now} done={done} /></Lab>;
}
