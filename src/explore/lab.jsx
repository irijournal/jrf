/* A laboratory: something to change, and the consequences at once. The drawings are loaded only when a student opens one.
   m.g names the laboratory, m.w holds its words in the language of the chapter, m.tasks [[id, text]] tick themselves. */
import { useLoad, Wait, t } from '../ui/kit.jsx';
import { Ask } from '../ui/ask.jsx';
const algebra = () => import('./labs/algebra.jsx'), life = () => import('./labs/life.jsx'), chem = () => import('./labs/chem.jsx'), numbers = () => import('./labs/numbers.jsx');
export const LABS = { Curve: algebra, Lines: algebra, Disc: algebra, Leaf: life, Shoot: life, Balance: chem, Ph: chem, Displace: chem, Chain: chem, Factors: numbers, Ap: numbers };
export function LabX({ m, l, done, cid }) {
  const r = useLoad(() => LABS[m.g](), [m.g]); if (r.wait || !r.d) return <Wait />; const K = r.d[m.g];
  return <div lang={l}><K m={m} w={m.w || {}} l={l} done={done} />{m.qs ? <><h2 class="h3 labq">{t('checkSelf')}</h2>{m.qs.map((q, j) => <Ask key={j} q={{ y: 'app', ch: cid, ...q, id: `${cid}:${l}:x-${m.id}-${j}` }} n={j + 1} plain />)}</> : null}</div>;
}
const drill = () => import('./labs/drill.jsx');
export function DrillX(p) { const r = useLoad(drill, []); if (r.wait || !r.d) return <Wait />; const K = r.d.Drill; return <K {...p} />; }
