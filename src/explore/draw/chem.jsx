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
/* what makes iron rust: three closed test tubes. Parts: a b c */
export function rust({ part, w }) {
  const Nail = ({ x, y, r }) => <g transform={`translate(${x} ${y}) rotate(16)`}><path class={(r ? 'o6' : 'o8') + ' edge'} d="M-9 -50L9 -50L9 -44L3.500 -44L3.500 38L0 48L-3.500 38L-3.500 -44L-9 -44Z" />{r ? [[-3, -30], [3, -12], [-3, 6], [3, 24]].map(([a, b], i) => <circle key={i} class="o2 edge" cx={a} cy={b} r="4" style={{ strokeWidth: 1 }} />) : null}</g>;
  const T = ({ x, id, G, children, cap }) => <G id={id}><path class="o0" d={`M${x - 42} 60L${x - 42} 268C${x - 42} 316 ${x + 42} 316 ${x + 42} 268L${x + 42} 60Z`} />{children}<path class="edge" style={{ fill: 'none' }} d={`M${x - 42} 60L${x - 42} 268C${x - 42} 316 ${x + 42} 316 ${x + 42} 268L${x + 42} 60`} /><path class="o1 edge" d={`M${x - 46} 38L${x + 46} 38L${x + 40} 74L${x - 40} 74Z`} /><text x={x} y="28" text-anchor="middle">{cap}</text></G>;
  const wet = (x, y) => `M${x - 41} ${y}L${x - 41} 268C${x - 41} 314 ${x + 41} 314 ${x + 41} 268L${x + 41} ${y}Z`;
  return <Sheet wd w={640} h={360} part={part} name={w.name}>{(G) => <>
    <T x={110} id="a" G={G} cap="A"><path class="o4" d={wet(110, 214)} /><Nail x={104} y={214} r /></T>
    <T x={320} id="b" G={G} cap="B"><path class="o4" d={wet(320, 150)} /><path class="o2" d="M279 128L361 128L361 150L279 150Z" /><Nail x={314} y={226} /></T>
    <T x={530} id="c" G={G} cap="C"><path class="o8" d={wet(530, 262)} />{[[504, 280], [524, 274], [546, 284], [534, 296], [512, 296], [556, 272]].map(([a, b], i) => <circle key={i} class="o0 edge" cx={a} cy={b} r="8" style={{ strokeWidth: 1.2 }} />)}<Nail x={524} y={200} /></T>
    <Say x={110} y={346}>{w.a}</Say><Say x={320} y={346}>{w.b}</Say><Say x={530} y={346}>{w.c}</Say></>}</Sheet>;
}
/* electrolytic refining of copper. Parts: anode cathode solution mud key */
export function refine({ part, w }) {
  return <Sheet wd w={640} h={380} part={part} name={w.name}>{(G) => <>
    <G id="key"><path class="aw" d="M196 96L196 40L292 40M444 96L444 40L340 40M292 24L292 56M306 32L306 48M320 24L320 56M334 32L334 48" /><text x="280" y="24" text-anchor="end">+</text><text x="350" y="24">−</text></G>
    <G id="solution"><path class="o7" d="M112 134L528 134L528 340L112 340Z" /></G><path class="edge" style={{ fill: 'none' }} d="M104 104L104 344L536 344L536 104" />
    <G id="anode"><path class="o6 edge" d="M172 96L220 96L220 290C208 300 214 280 200 292C190 298 186 284 172 290Z" /><text x="196" y="82" text-anchor="end" dx="-12">{w.anode}</text></G>
    <G id="cathode"><path class="o6 edge" d="M434 96L454 96L454 306L434 306Z" />{[128, 160, 192, 224, 256, 288].map((y) => <g key={y}><circle class="o6 edge" cx="428" cy={y + 18} r="7" style={{ strokeWidth: 1.2 }} /><circle class="o6 edge" cx="460" cy={y + 26} r="7" style={{ strokeWidth: 1.2 }} /></g>)}<text x="444" y="82" dx="12">{w.cathode}</text></G>
    <path class="flow on" d="M236 180L408 180M236 226L408 226" /><text x="322" y="168" text-anchor="middle">Cu²⁺</text>
    <G id="mud"><path class="o8 edge" d="M150 342C156 326 168 334 178 326C190 320 204 330 216 326C230 324 238 334 246 342Z" /></G></>}</Sheet>;
}
export const DRAW = { cell, rust, refine };
