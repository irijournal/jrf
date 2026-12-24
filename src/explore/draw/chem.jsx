/* Drawings for Chemistry */
import { Sheet, Tube, Say } from './kit.jsx';
/* electrolysis of water. Parts: battery cathode anode hydrogen oxygen water */
export function cell({ part, w }) {
  const Bub = ({ x, y }) => [[0, 0], [9, 26], [-6, 48], [5, 74], [-8, 98], [8, 120]].map(([a, b], i) => <circle key={i} class="o0 edge" cx={x + a} cy={y + b} r={4 + (i % 2)} style={{ strokeWidth: 1.2 }} />);
  return <Sheet w={440} h={400} part={part} name={w.name}>{(G) => <>
    <G id="water"><path class="o4 edge" d="M60 150L380 150L350 300L90 300Z" /></G>
    <G id="hydrogen"><path class="o0 edge" d="M130 262L130 44C130 20 178 20 178 44L178 262Z" /><path class="o4" d="M131.500 150L176.500 150L176.500 262L131.500 262Z" /><path class="aw" style={{ strokeWidth: 1.4 }} d="M131 150L177 150" /><Bub x={154} y={158} /></G>
    <G id="oxygen"><path class="o0 edge" d="M262 262L262 44C262 20 310 20 310 44L310 262Z" /><path class="o4" d="M263.500 92L308.500 92L308.500 262L263.500 262Z" /><path class="aw" style={{ strokeWidth: 1.4 }} d="M263 92L309 92" /><Bub x={286} y={158} /></G>
    <G id="cathode"><path class="o8 edge" d="M146 226L162 226L162 314L146 314Z" /><text x="154" y="340" text-anchor="middle">−</text></G><G id="anode"><path class="o8 edge" d="M278 226L294 226L294 314L278 314Z" /><text x="286" y="340" text-anchor="middle">+</text></G>
    <G id="battery"><path class="aw" d="M154 314L154 372L196 372M286 314L286 372L244 372M196 356L196 388M208 364L208 380M232 356L232 388M244 364L244 380M208 372L232 372" /></G>
    <Say x={106} y={62} a="end">{w.h}</Say><Say x={334} y={62} a="start">{w.o}</Say></>}</Sheet>;
}
export const DRAW = { cell };
