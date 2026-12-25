/* Drawings for Biology: nerve cell, reflex arc, brain, glands. Schematic, drawn for this platform. */
import { Sheet, Tube, Flow, Head } from './kit.jsx';

/* nerve cell with the beginning of the next one. Parts: dendrite soma axon ending synapse */
export function neuron({ part, w }) {
  return <Sheet wd w={640} h={300} part={part} name={w.name}>{(G) => <>
    <G id="dendrite"><Tube c={7} w={9} d="M108 132C84 112 70 92 38 84M80 108C74 84 78 64 66 44M100 142C70 146 48 140 22 148M66 146C52 162 38 168 24 184M108 166C88 186 78 206 58 226M88 188C92 208 92 224 100 244M134 124C136 100 150 84 148 56M145 86C160 76 170 72 180 56" /></G>
    <G id="axon"><Tube c={7} w={15} d="M180 150C260 140 340 162 452 150" /></G>
    <G id="soma"><path class="o7 edge" d="M92 126C112 104 150 106 168 128C178 140 190 146 206 148L206 156C186 158 176 166 164 178C144 198 110 194 94 174C80 158 80 140 92 126Z" /><circle class="o5 edge" cx="130" cy="150" r="17" /></G>
    <G id="ending"><Tube c={7} w={8} d="M448 150C476 146 484 118 512 104M448 150C478 152 490 156 518 154M448 150C470 156 484 186 510 202" /><circle class="o7 edge" cx="520" cy="100" r="11" /><circle class="o7 edge" cx="528" cy="154" r="11" /><circle class="o7 edge" cx="518" cy="208" r="11" /></G>
    <Tube c={3} w={10} d="M640 118C608 124 588 128 560 122M600 126C590 140 580 150 562 152M640 232C606 224 590 216 552 212" />
    <G id="synapse">{[[536, 104], [541, 112], [534, 114], [545, 148], [543, 157], [548, 153], [534, 205], [540, 212], [536, 214]].map(([x, y], i) => <circle key={i} class="o6" cx={x} cy={y} r="3" />)}</G>
    <Flow d="M222 122C290 114 350 136 420 126" on /><Head x={426} y={125} a={-8} s={10} /></>}</Sheet>;
}

const Arm = () => { const l = [[74, 'M466 20L586 246'], [54, 'M586 246L426 330'], [20, 'M432 326L352 346']]; return <>{l.map(([k, d]) => <path key={d} class="tube q0 rd" style={{ strokeWidth: k + 3.4 }} d={d} />)}{l.map(([k, d]) => <path key={'f' + d} class="tube q1 rd" style={{ strokeWidth: k }} d={d} />)}</>; };
/* reflex arc: finger above a flame, spinal cord cut across. Parts: heat receptor sensory relay motor effector brain cord */
export function reflex({ part, w, step }) {
  const on = (i) => step === i;
  return <Sheet wd w={640} h={440} part={part} name={w.name}>{(G) => <>
    <G id="effector"><Arm /><path class="o6 edge" d="M462 58C500 78 540 146 558 214C526 192 478 116 462 58Z" /></G>
    <G id="cord"><ellipse class="o2 edge" cx="150" cy="150" rx="122" ry="98" /><path class="o8 edge" d="M150 128C134 92 104 84 92 98C100 124 104 140 104 152C104 166 98 184 92 206C108 216 132 204 150 174C168 204 192 216 208 206C202 184 196 166 196 152C196 140 200 124 208 98C196 84 166 92 150 128Z" /></G>
    <G id="heat"><path class="o6 edge" d="M330 430C308 416 306 396 320 380C322 390 328 392 330 384C332 372 330 366 338 356C338 374 358 384 356 406C354 420 344 428 330 430Z" /><path class="o2 edge" d="M331 426C320 418 322 406 331 396C340 404 344 416 331 426Z" /></G>
    <G id="sensory"><Tube c={3} w={9} d="M352 344C300 330 270 306 256 268C246 240 226 214 194 196" /><circle class="o3 edge" cx="254" cy="262" r="14" /></G>
    <G id="motor"><Tube c={7} w={9} d="M190 106C230 74 300 62 372 78C430 90 470 102 506 124" /><circle class="o7 edge" cx="188" cy="108" r="11" /></G>
    <G id="relay"><Tube c={5} w={9} d="M192 194C176 170 176 140 186 118" /></G>
    <G id="brain"><Tube c={4} w={9} d="M178 156C150 150 150 120 150 24" /><Head x={150} y={12} a={-90} s={13} /></G>
    <G id="receptor"><circle class="o5 edge" cx="352" cy="345" r="9" /></G>
    <Flow on={on(1)} d="M330 326C296 310 276 290 264 262" /><Flow on={on(3)} d="M236 62C290 48 350 56 410 74" /><Head x={280} y={291} a={-130} s={10} /><Head x={414} y={75} a={16} s={10} /></>}</Sheet>;
}

/* the brain, cut in the middle, face to the left. Parts: cranium cerebrum midbrain pituitary pons medulla cerebellum cord */
export function brain({ part, w }) {
  return <Sheet w={460} h={440} part={part} name={w.name}>{(G) => <>
    <path class="bodyx" d="M66 438C70 404 74 380 62 360C46 352 40 340 48 326C34 320 30 312 40 296C24 288 22 278 42 250C22 120 104 14 236 14C366 14 444 110 436 216C430 292 396 330 392 438Z" />
    <G id="cranium"><path class="tube q0" style={{ strokeWidth: 17 }} d="M70 250C54 128 126 42 236 42C346 42 412 124 408 214C404 262 390 292 372 312" /><path class="tube q8" style={{ strokeWidth: 12.5 }} d="M70 250C54 128 126 42 236 42C346 42 412 124 408 214C404 262 390 292 372 312" /></G>
    <G id="cord"><Tube c={8} w={22} d="M266 340C276 372 280 400 280 440" /></G>
    <G id="cerebellum"><path class="o3 edge" d="M288 262C316 244 366 244 380 270C386 304 350 330 312 322C290 316 280 288 288 262Z" /><path class="aw" d="M294 290C318 288 340 286 366 272M322 288C330 300 340 306 354 308M330 286C338 276 344 268 346 256" /></G>
    <G id="midbrain"><path class="o5 edge" d="M222 196C246 192 276 206 286 234L262 270L226 262C214 244 212 214 222 196Z" /></G>
    <G id="cerebrum"><path class="o1 edge" d="M88 214C76 132 140 66 232 64C330 62 392 128 384 200C378 236 350 246 312 240C286 236 270 216 240 214C200 210 176 226 152 248C122 262 94 250 88 214Z" /><path class="aw" d="M112 190C126 176 144 184 142 200M120 136C140 130 156 140 150 158C146 172 166 178 178 166M168 92C178 108 170 122 184 130C200 136 212 124 208 110M236 82C228 100 244 110 256 104C272 98 282 112 272 126M308 88C300 106 314 116 328 112M344 146C328 146 318 158 328 172C338 184 354 178 362 186M230 160C250 148 276 154 284 172M192 194C204 184 222 188 230 196" /></G>
    <G id="pituitary"><path class="aw" d="M206 214L190 262" /><ellipse class="o6 edge" cx="184" cy="272" rx="13" ry="11" /></G>
    <G id="pons"><path class="o2 edge" d="M224 264C250 258 280 268 286 290C276 312 250 318 230 306C214 294 212 276 224 264Z" /></G>
    <G id="medulla"><path class="o7 edge" d="M240 310C256 316 272 310 284 298C294 316 292 334 286 350L260 352C252 338 244 326 240 310Z" /></G></>}</Sheet>;
}

/* endocrine glands. Parts: pituitary thyroid adrenal pancreas gonads */
export function glands({ part, w }) {
  return <Sheet w={400} h={560} part={part} name={w.name}>{(G) => <>
    <path class="bodyx" d="M200 12C154 12 140 48 146 86C150 112 164 126 172 134L172 162C132 176 84 182 62 218C44 260 36 340 26 420L62 426C74 370 84 320 96 288C104 340 100 380 92 430C86 476 88 520 90 556L310 556C312 520 314 476 308 430C300 380 296 340 304 288C316 320 326 370 338 426L374 420C364 340 356 260 338 218C316 182 268 176 228 162L228 134C236 126 250 112 254 86C260 48 246 12 200 12Z" />
    <path class="ld" style={{ strokeDasharray: '5 5' }} d="M158 66C166 34 234 34 242 66C244 92 226 96 200 96C174 96 156 92 158 66Z" />
    <G id="pituitary"><path class="aw" d="M200 72L200 84" /><circle class="o6 edge" cx="200" cy="92" r="9" /></G>
    <G id="thyroid"><path class="o6 edge" d="M182 146C172 146 172 172 184 176C192 176 194 166 200 166C206 166 208 176 216 176C228 172 228 146 218 146C210 146 210 158 200 158C190 158 190 146 182 146Z" /></G>
    <path class="o1 edge" style={{ opacity: 0.55 }} d="M150 338C136 344 134 380 148 388C160 390 164 372 160 362C158 350 160 338 150 338ZM250 338C264 344 266 380 252 388C240 390 236 372 240 362C242 350 240 338 250 338Z" />
    <G id="adrenal"><path class="o2 edge" d="M134 338C138 322 156 318 166 334C156 336 146 340 134 338ZM266 338C262 322 244 318 234 334C244 336 254 340 266 338Z" /></G>
    <G id="pancreas"><path class="o3 edge" d="M164 316C172 302 188 306 204 306C222 306 236 298 252 296C256 306 240 316 222 320C200 324 176 330 164 316Z" /></G>
    <G id="gonads"><ellipse class="o5 edge" cx="162" cy="478" rx="13" ry="10" /><ellipse class="o5 edge" cx="238" cy="478" rx="13" ry="10" /></G></>}</Sheet>;
}
export const DRAW = { neuron, reflex, brain, glands };
