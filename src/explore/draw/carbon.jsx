/* Drawings for the chapter on carbon compounds */
import { Sheet } from './kit.jsx';
const ring = (n, r, f) => Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * Math.PI - Math.PI / 2; return f(Math.cos(a) * r, Math.sin(a) * r, (a * 180) / Math.PI, i); });
/* electron dot picture of methane. Parts: carbon hydrogen pair. Dots belong to carbon, crosses to hydrogen */
export function methane({ part, w }) {
  const P = [[320, 82], [448, 210], [320, 338], [192, 210]];
  return <Sheet wd w={640} h={420} part={part} name={w.name}>{(G) => <>
    <G id="hydrogen">{P.map(([x, y], i) => <circle key={i} class="o4 edge" cx={x} cy={y} r="66" style={{ fillOpacity: 0.75 }} />)}</G>
    <G id="carbon"><circle class="o2 edge" cx="320" cy="210" r="94" style={{ fillOpacity: 0.65 }} /><circle class="o8 edge" cx="320" cy="210" r="26" /><text x="320" y="216" text-anchor="middle">C</text></G>
    {P.map(([x, y], i) => <text key={i} x={x + (x - 320) * 0.18} y={y + (y - 210) * 0.18 + 6} text-anchor="middle">H</text>)}
    <G id="pair">{P.map(([x, y], i) => { const a = 320 + (x - 320) * 0.6, b = 210 + (y - 210) * 0.6, v = x === 320, p = v ? [-9, 0] : [0, -9], q = v ? [9, 0] : [0, 9]; return <g key={i}><circle class="ink1" cx={a + p[0]} cy={b + p[1]} r="5.500" /><path class="aw" style={{ strokeWidth: 2.6 }} d={`M${a + q[0] - 5} ${b + q[1] - 5}l10 10m0 -10l-10 10`} /></g>; })}</G></>}</Sheet>;
}
/* how soap lifts dirt out of cloth: a drop of oil inside a micelle. Parts: head tail oil water */
export function micelle({ part, w }) {
  const n = 16;
  return <Sheet wd w={640} h={440} part={part} name={w.name}>{(G) => <>
    <G id="water"><path class="o4" d="M4 4L636 4L636 436L4 436Z" />{[[70, 70], [560, 90], [90, 360], [566, 350], [130, 210], [520, 220]].map(([x, y], i) => <path key={i} class="ld" d={`M${x - 18} ${y}q9 -10 18 0t18 0`} />)}</G>
    <g transform="translate(320 220)"><G id="oil"><circle class="o2 edge" cx="0" cy="0" r="82" /></G>
      <G id="tail">{ring(n, 1, (x, y, a, i) => <path key={i} class="aw" style={{ strokeWidth: 2.4 }} transform={`rotate(${a})`} d="M52 0l10 -6l10 12l10 -12l10 12l10 -12l10 12l10 -6" />)}</G>
      <G id="head">{ring(n, 146, (x, y, a, i) => <g key={i}><circle class="o7 edge" cx={x} cy={y} r="17" /><text x={x} y={y + 6} text-anchor="middle">−</text></g>)}</G></g></>}</Sheet>;
}
export const DRAW = { methane, micelle };
