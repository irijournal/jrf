/* Laboratories of Mathematics: numbers */
import { useState } from 'preact/hooks';
import { Lab, Slide, Pickers, Tasks, Rich, N } from './base.jsx';
import { gcd, lcm, primes, powers as pow, B, F } from '../../lib/drill.js';
/* Two numbers, their factor trees, and the prime factors sorted into two circles. w: a, b, both, only, hcf, lcm, tree */
export function Factors({ m, w, done }) {
  const [a, setA] = useState(24), [b, setB] = useState(60), pa = primes(a), pb = primes(b), h = gcd(a, b), k = lcm(a, b), com = [], ra = pa.slice(), rb = []; pb.forEach((p) => { const i = ra.indexOf(p); if (i < 0) rb.push(p); else { com.push(p); ra.splice(i, 1); } });
  const tree = (n, x0) => { const l = primes(n), out = [], ln = []; let rest = n, x = x0 + 40, y = 30; const s = Math.min(1.3, 5 / l.length); l.slice(0, -1).forEach((p, i) => { const nx = x + 44 * s, ny = y + 46 * s; ln.push(<path key={'l' + i} class="aw" style={{ strokeWidth: 1.4 }} d={`M${x} ${y}L${x - 26 * s} ${ny}M${x} ${y}L${nx} ${ny}`} />); rest /= p; out.push(<g key={'p' + i}><circle class="o3 edge" cx={x - 26 * s} cy={ny} r={Math.min(16, 15 * s)} /><text x={x - 26 * s} y={ny + 6} text-anchor="middle">{p}</text></g>); x = nx; y = ny; const q = i === l.length - 2; out.push(<g key={'r' + i}>{q ? <circle class="o3 edge" cx={x} cy={y} r={Math.min(16, 15 * s)} /> : <rect class="o0 edge" x={x - 21} y={y - 15} width="42" height="30" rx="5" />}<text x={x} y={y + 6} text-anchor="middle">{rest}</text></g>); }); return <g>{ln}{out}<rect class="o4 edge" x={x0 + 16} y="13" width="48" height="32" rx="5" /><text x={x0 + 40} y="35" text-anchor="middle">{n}</text></g>; };
  const put = (l, cx) => l.map((p, i) => { const c = l.length > 4 ? 3 : 2, r = Math.floor(i / c), q = i % c; return <g key={i}><circle class="o3 edge" cx={cx + (q - (Math.min(c, l.length) - 1) / 2) * 36} cy={390 + (r - (Math.ceil(l.length / c) - 1) / 2) * 36} r="15" /><text x={cx + (q - (Math.min(c, l.length) - 1) / 2) * 36} y={396 + (r - (Math.ceil(l.length / c) - 1) / 2) * 36} text-anchor="middle">{p}</text></g>; });
  return <Lab view={<svg viewBox="0 0 640 490" class="dw wd" role="img" aria-label={`${a}, ${b}`}>{tree(a, 14)}{tree(b, 334)}<ellipse class="edge" cx="235" cy="390" rx="172" ry="86" style={{ fill: 'var(--o1)', fillOpacity: 0.45 }} /><ellipse class="edge" cx="405" cy="390" rx="172" ry="86" style={{ fill: 'var(--o4)', fillOpacity: 0.45 }} />{put(ra, 145)}{put(com, 320)}{put(rb, 495)}<text x="96" y="318" text-anchor="middle">{a}</text><text x="544" y="318" text-anchor="middle">{b}</text></svg>}>
    <Slide n={w.a} v={a} on={setA} a={2} b={120} /><Slide n={w.b} v={b} on={setB} a={2} b={120} />
    <p class="out"><Rich s={`$${a} = ${pow(pa)}$`} /><br /><Rich s={`$${b} = ${pow(pb)}$`} /></p><p class="out" role="status"><b>{w.hcf}</b> <Rich s={`$= ${pow(com)}${com.length > 1 ? ' = ' + h : ''}$`} /> <small>({w.both})</small><br /><b>{w.lcm}</b> <Rich s={`$= ${k}$`} /> <small>({w.all})</small><br /><Rich s={`$${h} × ${k} = ${a} × ${b}$`} /></p>
    <Tasks m={m} now={{ hcf: a !== b && h === 12 && (a !== 24 || b !== 60), cop: h === 1 && pa.length > 1 && pb.length > 1, big: a !== b && k === Math.max(a, b), l180: k === 180 }} done={done} /></Lab>;
}
/* Arithmetic progression as columns; on request the same list upside down is put on top, so that the sum becomes a rectangle.
   w: a, d, n, look, one, two, nth, sum, pair with {h} and {n}, neg */
export function Ap({ m, w, done }) {
  const [v, set] = useState({ a: 2, d: 3, n: 6 }), [two, setTwo] = useState(0), { a, d, n } = v, l = Array.from({ length: n }, (_, i) => a + i * d), z = l[n - 1], sum = (n * (a + z)) / 2, neg = Math.min(...l) < 0, on = !!two && !neg;
  const hi = Math.max(1, on ? a + z : Math.max(...l)), lo = Math.min(0, ...l), k = 262 / (hi - lo), Y = (q) => 44 + (hi - q) * k, bw = 604 / n, X = (i) => 18 + i * bw, put = (name) => (q) => set({ ...v, [name]: q });
  return <Lab view={<svg viewBox="0 0 640 350" class="dw wd" role="img" aria-label={l.map((q) => N(q)).join(', ')}>
    {l.map((q, i) => <g key={i}>{on ? <rect class="o2 edge" x={X(i) + 4} width={bw - 8} y={Y(a + z)} height={(a + z - q) * k} /> : null}<rect class="o7 edge" x={X(i) + 4} width={bw - 8} y={Y(Math.max(q, 0))} height={Math.max(1, Math.abs(q) * k)} />
      <text x={X(i) + bw / 2} y={on || q < 0 ? Y(Math.min(q, 0)) + 26 : Y(q) - 9} text-anchor="middle">{N(q)}</text>{on ? <text x={X(i) + bw / 2} y="34" text-anchor="middle">{N(a + z - q)}</text> : null}</g>)}<path class="aw" d={`M12 ${Y(0)}H628`} /></svg>}>
    <Slide n={w.a} v={a} on={put('a')} a={-10} b={20} /><Slide n={w.d} v={d} on={put('d')} a={-5} b={5} /><Slide n={w.n} v={n} on={put('n')} a={3} b={12} />
    <p class="out"><Rich s={`${w.nth} $a~{${n}} = a + ${n - 1}d = ${B(a)} + ${n - 1} × ${B(d)} = ${N(z)}$`} /></p><p class="out" role="status"><Rich s={`${w.sum} $S~{${n}} = {{${n}//2}}(${B(a)} + ${B(z)}) = ${N(sum)}$`} /></p>
    <Pickers v={two} on={setTwo} label={w.look} items={[[0, w.one], [1, w.two]]} />{two ? <p class="soft"><Rich s={neg ? w.neg : w.pair.replace(/\{(\w)\}/g, (_, c) => ({ h: N(a + z), n, t: N(n * (a + z)) })[c])} /></p> : null}
    <Tasks m={m} now={{ fall: d < 0, flat: d === 0, odd: a === 1 && d === 2, hund: sum === 100, pair: on }} done={done} /></Lab>;
}
