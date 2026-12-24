/* Drawings for Biology: the human body and the leaf. Schematic, drawn for this platform. */
import { Sheet, Tube, Flow, Head, Say } from './kit.jsx';

/* alimentary canal. Parts: mouth, glands, gullet, stomach, liver, gall, pancreas, small, large, anus */
export function gut({ part, w }) {
  return <Sheet w={400} h={570} part={part} name={w.name}>{(G) => <>
    <path class="bodyx" d="M172 16C120 14 104 44 112 66L100 92L112 97L108 108L113 113L110 128C116 142 140 138 158 138L160 160C130 176 70 178 52 214C38 260 42 420 34 562L372 562C366 420 368 262 354 214C334 178 278 176 252 160C250 128 280 104 274 66C266 28 220 14 172 16Z" />
    <path class="ld" style={{ strokeDasharray: '5 5' }} d="M66 296C130 252 270 252 334 296" />
    <G id="liver"><path class="o1 edge" d="M80 312C86 282 150 274 236 288C246 298 226 318 190 332C152 348 104 362 86 350C76 342 76 326 80 312Z" /></G>
    <G id="gall"><path class="o3 edge" d="M150 344C146 356 146 370 156 374C166 374 168 360 164 342Z" /><path class="aw" style={{ strokeWidth: 1.6 }} d="M158 344C166 352 176 362 186 378" /></G>
    <G id="gullet"><Tube d="M170 112C190 118 196 140 196 164L200 288" w={11} c={2} /></G>
    <G id="mouth"><path class="o1 edge" d="M111 106C124 96 152 94 172 102C178 110 172 120 160 122C140 124 124 118 111 113Z" /><path class="o0 edge" d="M122 103L122 109M130 101L130 108M138 100L138 107" /></G>
    <G id="glands"><ellipse class="o2 edge" cx="146" cy="130" rx="13" ry="6" /><ellipse class="o2 edge" cx="186" cy="98" rx="7" ry="12" /></G>
    <G id="pancreas"><path class="o2 edge" d="M190 392C214 374 254 384 298 366C300 384 268 402 232 404C210 406 196 402 190 392Z" /></G>
    <G id="stomach"><path class="o6 edge" d="M194 286L206 286C210 296 218 296 230 290C262 276 302 292 300 330C296 372 246 386 206 376C196 374 192 368 194 360C196 354 202 354 210 356C234 360 250 344 240 326C230 314 200 312 194 286Z" /></G>
    <G id="small"><Tube r d="M198 367C172 366 168 392 178 412C190 432 246 414 262 430C270 446 240 448 216 446C186 444 146 438 138 452C134 468 166 466 194 466C224 466 262 462 266 476C264 492 232 488 204 488C176 488 146 484 142 496C142 506 128 506 116 502" w={14} c={1} /></G>
    <G id="large"><Tube r d="M106 512L106 430C104 414 114 408 130 410C180 416 236 416 276 408C292 406 300 414 300 430L300 494C300 514 276 520 246 518C216 516 204 520 204 536L204 544" w={21} c={5} /><path class="aw" d="M104 524C102 534 106 542 112 546" /></G>
    <G id="anus"><path class="aw" style={{ strokeWidth: 3 }} d="M192 552L200 546M216 552L208 546" /></G></>}</Sheet>;
}

/* the heart, cut open, seen from the front. Parts: ra rv la lv sep vc pa pv ao valves */
export function heart({ part, w }) {
  return <Sheet w={460} h={470} part={part} name={w.name}>{(G) => <>
    <G id="ao"><Tube d="M262 262C254 214 250 176 244 128C240 74 262 48 294 48C330 48 344 78 344 118L344 150" w={34} c={6} /><Tube d="M276 54L270 14M298 50L300 12M322 58L332 20" w={12} c={6} /></G>
    <G id="pv"><Tube d="M330 196L436 182M330 224L436 226" w={17} c={6} /></G>
    <G id="vc"><Tube d="M134 210L134 24M124 236L116 452" w={32} c={7} /></G>
    <path class="o1 edge" d="M110 186C78 226 78 306 122 362C160 408 214 436 254 456C308 430 366 368 376 296C382 240 362 190 330 172C296 156 268 164 252 176C214 154 150 156 110 186Z" />
    <G id="ra"><path class="o7 edge" d="M112 196C100 218 100 244 112 262L212 254C220 230 218 200 208 186C176 172 130 176 112 196Z" /></G>
    <G id="rv"><path class="o7 edge" d="M114 276C116 328 156 372 224 404C232 372 232 320 226 268Z" /></G>
    <G id="la"><path class="o6 edge" d="M250 196C270 178 316 178 340 198C352 216 350 238 340 252L254 252C246 236 244 212 250 196Z" /></G>
    <G id="lv"><path class="o6 edge" d="M262 268L334 268C338 318 312 364 268 398C256 366 256 312 262 268Z" /></G>
    <G id="sep"><path class="o1 edge" d="M226 262L250 262L256 404L240 420L230 408Z" /></G>
    <G id="pa"><Tube d="M200 276C204 226 208 186 212 152C214 128 180 122 78 122M212 156C216 126 260 116 420 118" w={26} c={7} /></G>
    <G id="valves"><path class="o0 edge" d="M134 262L156 292L176 258ZM280 254L298 290L320 254Z" /></G></>}</Sheet>;
}

/* double circulation. Parts: body vc ra rv pa lungs pv la lv ao */
export function circ({ part, w }) {
  const net = (x, y, c) => <g><path class="tube q0" style={{ strokeWidth: 8.5 }} d={`M${x} ${y}C${x + 40} ${y - 34} ${x + 100} ${y - 34} ${x + 140} ${y}M${x} ${y}C${x + 40} ${y - 10} ${x + 100} ${y - 10} ${x + 140} ${y}M${x} ${y}C${x + 40} ${y + 14} ${x + 100} ${y + 14} ${x + 140} ${y}M${x} ${y}C${x + 40} ${y + 38} ${x + 100} ${y + 38} ${x + 140} ${y}`} /><path class={'tube ' + c[0]} style={{ strokeWidth: 5.4 }} d={`M${x} ${y}C${x + 24} ${y - 24} ${x + 50} ${y - 26} ${x + 70} ${y - 26}M${x} ${y}C${x + 24} ${y - 7} ${x + 50} ${y - 7.5} ${x + 70} ${y - 7.5}M${x} ${y}C${x + 24} ${y + 9} ${x + 50} ${y + 10.5} ${x + 70} ${y + 10.5}M${x} ${y}C${x + 24} ${y + 26} ${x + 50} ${y + 28.5} ${x + 70} ${y + 28.5}`} /><path class={'tube ' + c[1]} style={{ strokeWidth: 5.4 }} d={`M${x + 140} ${y}C${x + 116} ${y - 24} ${x + 90} ${y - 26} ${x + 70} ${y - 26}M${x + 140} ${y}C${x + 116} ${y - 7} ${x + 90} ${y - 7.5} ${x + 70} ${y - 7.5}M${x + 140} ${y}C${x + 116} ${y + 9} ${x + 90} ${y + 10.5} ${x + 70} ${y + 10.5}M${x + 140} ${y}C${x + 116} ${y + 26} ${x + 90} ${y + 28.5} ${x + 70} ${y + 28.5}`} /></g>;
  const P = { vc: 'M150 486L64 486L64 262L152 262', pa: 'M170 330L170 356L30 356L30 84L150 84', pv: 'M290 84L408 84L408 262L292 262', ao: 'M270 330L270 400L376 400L376 486L290 486' };
  return <Sheet w={440} h={560} part={part} name={w.name}>{(G) => <>
    <G id="lungs"><rect class="o4 edge" x="138" y="34" width="164" height="102" rx="26" />{net(150, 84, ['q7', 'q6'])}<Say x={220} y={24}>{w.lungs}</Say></G>
    <G id="body"><rect class="o2 edge" x="138" y="436" width="164" height="102" rx="26" />{net(150, 486, ['q7', 'q6'])}<Say x={220} y={556}>{w.body}</Say></G>
    <G id="vc"><Tube d={P.vc} w={15} c={7} /><Flow d={P.vc} /><Head x={128} y={262} /></G>
    <G id="pa"><Tube d={P.pa} w={15} c={7} /><Flow d={P.pa} /><Head x={120} y={84} /></G>
    <G id="pv"><Tube d={P.pv} w={15} c={6} /><Flow d={P.pv} /><Head x={316} y={262} a={180} /></G>
    <G id="ao"><Tube d={P.ao} w={15} c={6} /><Flow d={P.ao} /><Head x={314} y={486} a={180} /></G>
    <path class="o1 edge" d="M142 214Q142 200 156 200L284 200Q298 200 298 214L298 326Q298 344 282 344L158 344Q142 344 142 326Z" />
    <G id="ra"><rect class="o7 edge" x="152" y="210" width="60" height="54" rx="8" /><Say x={182} y={243}>{w.ra}</Say></G><G id="rv"><rect class="o7 edge" x="152" y="276" width="60" height="56" rx="8" /><Say x={182} y={310}>{w.rv}</Say></G>
    <G id="la"><rect class="o6 edge" x="228" y="210" width="60" height="54" rx="8" /><Say x={258} y={243}>{w.la}</Say></G><G id="lv"><rect class="o6 edge" x="228" y="276" width="60" height="56" rx="8" /><Say x={258} y={310}>{w.lv}</Say></G>
    <path class="aw" d="M182 262L182 280M176 274L182 281L188 274M258 262L258 280M252 274L258 281L264 274" /></>}</Sheet>;
}

/* breathing. Parts: nose throat windpipe rings bronchi small alveoli diaphragm */
export function lungs({ part, w }) {
  const Lung = ({ m }) => <path class="o1 edge" transform={m ? 'translate(400 0) scale(-1 1)' : null} d="M182 236C150 214 112 250 92 306C72 366 66 430 78 452C110 440 154 428 184 436C192 372 194 300 182 236Z" />;
  return <Sheet w={480} h={520} part={part} name={w.name}>{(G) => <>
    <path class="bodyx" d="M196 10C140 6 122 36 128 60L114 88L126 94L122 106L127 112L124 128C130 142 152 138 168 140L168 170C120 186 62 192 44 234L36 512L364 512L356 234C338 192 282 186 240 170C238 132 286 108 282 64C276 26 240 12 196 10Z" />
    <G id="nose"><path class="o4 edge" d="M118 88C140 66 176 62 200 74C212 86 212 100 206 110L196 106C190 94 150 92 126 94Z" /></G>
    <path class="o0 edge" d="M124 104C144 98 170 100 190 108C184 118 150 120 125 114Z" />
    <G id="throat"><path class="o4 edge" d="M194 102L212 98C216 124 216 144 214 160L190 160C190 140 190 122 194 102Z" /></G>
    <Lung /><Lung m />
    <G id="windpipe"><Tube d="M202 156L202 262" w={24} c={4} /></G><G id="rings"><path class="aw" d="M191 172L213 172M191 186L213 186M191 200L213 200M191 214L213 214M191 228L213 228M191 242L213 242" /></G>
    <G id="bronchi"><Tube r d="M200 262C184 278 164 290 146 302M204 262C220 278 240 290 258 302" w={14} c={4} /></G>
    <G id="small"><Tube r d="M146 302C132 320 118 336 112 356M146 302C150 326 150 350 146 374M112 356L102 386M112 356L124 388M146 374L136 404M146 374L160 402M258 302C272 320 286 336 292 356M258 302C254 326 254 350 258 374M292 356L302 386M292 356L280 388M258 374L268 404M258 374L244 402" w={5} c={4} o={3} /></G>
    <G id="diaphragm"><path class="aw" style={{ strokeWidth: 6 }} d="M56 484C110 424 290 424 344 484" /></G>
    <G id="alveoli"><circle class="o0 edge" cx="406" cy="336" r="66" /><path class="ld" d="M304 388L352 372" /><g class="o4 edge"><circle cx="386" cy="318" r="19" /><circle cx="418" cy="308" r="19" /><circle cx="438" cy="336" r="19" /><circle cx="424" cy="366" r="19" /><circle cx="392" cy="360" r="19" /></g><circle class="o4" cx="410" cy="338" r="22" /><path class="tube q7" style={{ strokeWidth: 4 }} d="M372 304C390 288 424 282 440 300" /><path class="tube q6" style={{ strokeWidth: 4 }} d="M440 300C464 326 458 374 432 390" /><Tube d="M350 330L392 338" w={11} c={4} /></G></>}</Sheet>;
}

/* one nephron. Parts: art glom caps tube duct net vein */
export function nephron({ part, w }) {
  const T = 'M196 150C236 150 226 118 254 112C286 106 296 136 272 150C250 164 246 184 262 200C274 224 262 300 258 372C256 410 214 410 214 372C212 300 220 250 236 220C250 196 300 212 318 186C330 166 300 150 318 126C334 108 352 116 372 122';
  return <Sheet w={460} h={500} part={part} name={w.name}>{(G) => <>
    <G id="net"><path class="tube q0" style={{ strokeWidth: 9 }} d="M112 178C150 236 178 240 188 290C190 340 180 410 236 432C292 424 296 360 296 300C300 262 340 250 336 218M188 290C240 280 262 300 296 300M186 350C230 336 262 352 296 350" /><path class="tube q6" style={{ strokeWidth: 5.6 }} d="M112 178C150 236 178 240 188 290C190 340 180 410 236 432" /><path class="tube q7" style={{ strokeWidth: 5.6 }} d="M188 290C240 280 262 300 296 300M186 350C230 336 262 352 296 350M236 432C292 424 296 360 296 300C300 262 340 250 336 218" /></G>
    <G id="vein"><Tube d="M296 300C330 316 330 420 24 436" w={12} c={7} /></G>
    <G id="tube"><Tube r d={T} w={17} c={2} /><Flow d={T} /></G>
    <G id="duct"><Tube d="M384 40L384 480" w={26} c={2} /><path class="flow" d="M384 60L384 470" /><Head x={384} y={472} a={90} /></G>
    <G id="caps"><path class="o2 edge" d="M200 138C186 92 120 74 82 104C48 134 56 190 100 204C146 216 184 192 200 162L178 156C164 178 134 188 110 178C84 164 86 132 110 118C138 104 170 116 178 144Z" /></G>
    <G id="art"><Tube d="M20 96C46 100 62 112 84 128" w={13} c={6} /><Head x={62} y={108} a={32} s={7} /></G>
    <G id="glom"><path class="tube q0" style={{ strokeWidth: 10 }} d="M84 128C104 112 150 116 156 140C158 162 118 164 114 146C112 128 146 126 148 148C146 172 108 178 98 160C92 142 128 134 134 152C134 168 116 176 108 182" /><path class="tube q6" style={{ strokeWidth: 6.4 }} d="M84 128C104 112 150 116 156 140C158 162 118 164 114 146C112 128 146 126 148 148C146 172 108 178 98 160C92 142 128 134 134 152C134 168 116 176 108 182" /></G></>}</Sheet>;
}

/* excretory system. Parts: kidneys artery vein ureters bladder urethra */
export function kidneys({ part, w }) {
  const K = ({ m }) => <path class="o1 edge" transform={m ? 'translate(400 0) scale(-1 1)' : null} d="M118 118C86 112 62 146 66 188C70 228 98 248 124 236C142 226 134 208 126 194C120 182 124 168 134 158C142 140 138 122 118 118Z" />;
  return <Sheet w={400} h={470} part={part} name={w.name}>{(G) => <>
    <path class="bodyx" d="M58 20C50 120 78 190 60 270C46 330 44 400 54 460L346 460C356 400 354 330 340 270C322 190 350 120 342 20Z" />
    <G id="vein"><Tube d="M182 10L182 330M182 178L132 178M182 172C214 164 246 174 268 178" w={16} c={7} /></G>
    <G id="artery"><Tube d="M216 10L216 330M216 196L268 192M216 198C186 200 160 196 132 192" w={14} c={6} /></G>
    <G id="kidneys"><K /><K m /></G>
    <G id="ureters"><Tube d="M128 204C156 250 150 320 172 368M272 204C244 250 250 320 228 368" w={9} c={2} /></G>
    <G id="bladder"><path class="o2 edge" d="M200 350C160 346 142 374 156 400C166 420 184 424 194 432L206 432C216 424 234 420 244 400C258 374 240 346 200 350Z" /></G>
    <G id="urethra"><Tube d="M200 428L200 462" w={10} c={2} /></G></>}</Sheet>;
}

/* open and closed pore of a leaf. Words: open, shut, guard, pore */
export function stoma({ w }) {
  const Cell = ({ d }) => <path class="o3 edge" d={d} />, dots = (x, y) => [[0, 0], [7, 22], [6, 46], [0, 68]].map(([a, b], i) => <circle key={i} cx={x + a} cy={y + b} r="4.500" style={{ fill: 'var(--c3)' }} />);
  return <Sheet w={520} h={260} name={[w.open, w.shut].join(', ')}>{() => <>
    <Cell d="M130 34C84 34 62 74 62 116C62 158 84 198 130 198C112 170 104 146 104 116C104 86 112 62 130 34Z" /><Cell d="M130 34C176 34 198 74 198 116C198 158 176 198 130 198C148 170 156 146 156 116C156 86 148 62 130 34Z" />{dots(80, 82)}{dots(174, 82).map((x) => x)}
    <Cell d="M382 34C346 34 330 74 330 116C330 158 346 198 382 198C380 170 380 146 380 116C380 86 380 62 382 34Z" /><Cell d="M386 34C422 34 438 74 438 116C438 158 422 198 386 198C388 170 388 146 388 116C388 86 388 62 386 34Z" />{dots(346, 82)}{dots(414, 82)}
    <Say x={130} y={236}>{w.open}</Say><Say x={384} y={236}>{w.shut}</Say><path class="ld" d="M198 100L250 66M130 116L250 150M330 100L280 66" /><Say x={264} y={58} s>{w.guard}</Say><Say x={262} y={170} s>{w.pore}</Say></>}</Sheet>;
}
export const DRAW = { gut, heart, circ, lungs, nephron, kidneys, stoma };
