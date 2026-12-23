/* Small drawings that belong to a question with changing numbers */
import { Plane, trace, zeroes, C } from './base.jsx';
/* c: coefficients from the constant upwards */
export function CurveFig({ c, u = 26, x0 = -6, x1 = 6, y0 = -5, y1 = 5 }) { const f = (x) => c.reduceRight((s, k) => s * x + k, 0); return <Plane u={u} x0={x0} x1={x1} y0={y0} y1={y1} name="y = p(x)">{(X, Y, W, H) => <path class="cl" style={{ stroke: C[0] }} d={trace(f, X, Y, x0, x1, H)} />}</Plane>; }
export const FIGS = { curve: CurveFig };
export { zeroes };
