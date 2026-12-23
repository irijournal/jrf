/* Drawings for Mathematics */
const Curve = ({ x, y, up, k }) => { const d = Array.from({ length: 41 }, (_, i) => { const u = -2.4 + (4.8 * i) / 40; return [x + u * 32, y - (up ? 1 : -1) * (u * u * 24 - k)]; }); return <path class="cl" style={{ stroke: 'var(--c1)' }} d={'M' + d.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L')} />; };
/* three positions of a parabola to the x-axis */
export function parabolas({ w }) {
  const A = 118, z = Math.sqrt(48 / 24) * 32;
  return <svg viewBox="0 0 720 230" class="chart" role="img" aria-label={[w.a, w.b, w.c].join(', ')}>{[120, 360, 600].map((x, i) => <g key={x}><line class="axl" x1={x - 105} x2={x + 105} y1={A} y2={A} /><line class="axl" x1={x - 88} x2={x - 88} y1="16" y2="186" /><text class="ax v" x={x + 105} dx="-.6em" y={A} dy="-.4em">x</text><text class="ax v" x={x - 88} dx=".4em" y="16" dy=".6em">y</text><text class="nm" x={x} y="220" text-anchor="middle">{[w.a, w.b, w.c][i]}</text></g>)}
    <Curve x={120} y={A} up k={48} /><circle class="zero" cx={120 - z} cy={A} r="6.500" /><circle class="zero" cx={120 + z} cy={A} r="6.500" /><Curve x={360} y={A} k={0} /><circle class="zero" cx="360" cy={A} r="6.500" /><Curve x={600} y={A - 28} up k={0} /></svg>;
}
export const DRAW = { parabolas };
