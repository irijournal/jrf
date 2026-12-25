/* Drawings made for this platform. Each set is loaded when one of its drawings is shown for the first time.
   A drawing gets w (its words in the language of the chapter), part or step (what is to be highlighted) and l (language). */
import { useEffect, useState } from 'preact/hooks';
const mat = () => import('./draw/mat.jsx'), body = () => import('./draw/body.jsx'), chem = () => import('./draw/chem.jsx'), carbon = () => import('./draw/carbon.jsx'), nerve = () => import('./draw/nerve.jsx');
const WHERE = { parabolas: mat, gut: body, heart: body, circ: body, lungs: body, nephron: body, kidneys: body, stoma: body, cell: chem, rust: chem, refine: chem, methane: carbon, micelle: carbon, neuron: nerve, reflex: nerve, brain: nerve, glands: nerve };
const got = {};
export const hasDraw = (n) => !!WHERE[n];
export function Draw({ n, ...p }) {
  const [, set] = useState(0), D = got[n];
  useEffect(() => { let on = true; if (!got[n] && WHERE[n]) WHERE[n]().then((m) => { Object.assign(got, m.DRAW); if (on) set((x) => x + 1); }); return () => { on = false; }; }, [n]);
  return D ? <D w={{}} {...p} /> : <svg viewBox="0 0 720 400" class="blank" aria-hidden="true" />;
}
