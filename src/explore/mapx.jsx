/* Map explorer. Outlines are shared between the languages; names and explanations belong to one language.
   m.base: name of the outline file, m.layers [{id, t, d, fill: {region: key}, names: {region: text}}], m.key {key: [colour, text]},
   m.reg {region: {t, d}}, m.pl {place: {t, d, only?}}, m.quiz [{q, at, ex, layer}] */
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { Btn, Icon, Rich, Tabs, Wait, useLoad, t, cls } from '../ui/kit.jsx';
import { Zoom } from '../ui/zoom.jsx';
import { MAPS } from '../content/gen.js';
import { shuffle } from '../lib/util.js';
import { place } from './labels.js';

export function MapX({ m, l, done, start }) {
  const r = useLoad(() => MAPS[m.base]().then((x) => x.default), [m.base]); if (r.wait) return <Wait />; return <MapIn m={m} l={l} done={done} g={r.d} start={start} />;
}
function MapIn({ m, l, done, g, start }) {
  const [mode, setMode] = useState(start || 'learn'), [li, setL] = useState(0), [sel, setSel] = useState(null), [names, setN] = useState(true), seen = useRef(new Set()), all = Object.keys(m.reg || {}).length + Object.keys(m.pl || {}).length;
  const [qs, setQs] = useState(null), [qi, setQi] = useState(0), [got, setGot] = useState([]), [foc, setFoc] = useState(null);
  const q = qs && qs[qi], exam = mode === 'exam', quiz = mode !== 'learn', L = m.layers ? m.layers[quiz && q && q.layer != null ? m.layers.findIndex((x) => x.id === q.layer) : li] : null;
  const begin = (md) => { setMode(md); setSel(null); setFoc(null); if (md === 'learn') { setQs(null); return; } setQs(shuffle(m.quiz).slice(0, md === 'exam' ? 8 : m.quiz.length)); setQi(0); setGot([]); };
  useEffect(() => { if (start && start !== 'learn') begin(start); }, []);
  const label = (id) => (L && L.names && L.names[id]) || (m.reg && m.reg[id] && m.reg[id].t) || (m.pl && m.pl[id] && m.pl[id].t) || '';
  const hit = (id) => { if (quiz) { if (!q || got[qi] != null) return; const ok = [].concat(q.at).includes(id); const n = got.slice(); n[qi] = { id, ok }; setGot(n); if (exam) setTimeout(() => next(n), 350); return; } if (!info(id)) return; setSel(id); seen.current.add(id); if (seen.current.size >= Math.min(all, Math.max(4, Math.ceil(all * 0.6)))) done(); };
  const next = (n) => { if (qi + 1 >= qs.length) { setQi(qs.length); if ((n || got).filter((x) => x && x.ok).length >= qs.length * 0.6) done(); } else setQi(qi + 1); };
  const info = (id) => (L && L.info && L.info[id]) || (m.reg && m.reg[id]) || (m.pl && m.pl[id]), x = sel && info(sel), a = quiz && got[qi], end = quiz && qs && qi >= qs.length, key = m.key || {};
  const col = (id) => { const k = L && L.fill && L.fill[id]; return k && key[k] ? key[k][0] : null; }, used = useMemo(() => (L && L.fill ? [...new Set(Object.values(L.fill))].filter((k) => key[k]) : []), [L]);
  const spot = (id) => (g.reg[id] ? g.reg[id].c : g.pl && g.pl[id]), places = Object.keys(m.pl || {}).filter((p) => g.pl[p] && (!m.pl[p].only || (L && [].concat(m.pl[p].only).includes(L.id))));
  const act = (id) => ({ tabIndex: 0, role: 'button', 'aria-label': quiz ? t('mapSpot') : label(id), onClick: () => hit(id), onKeyDown: (e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), hit(id)) });
  const regs = Object.keys(g.reg), live = (id) => (quiz ? !!(m.reg && m.reg[id]) || (q && [].concat(q.at).includes(id)) : !!info(id));
  return <div class="mapx" lang={l}>
    <Tabs label={m.t} v={mode} on={begin} items={[['learn', t('mapLearn')]].concat(m.quiz && m.quiz.length ? [['practise', t('mapPractise')], ['exam', t('mapExam')]] : [])} />
    {!quiz && m.layers && m.layers.length > 1 ? <div class="row wrap lay" role="group" aria-label={t('mapStages')}>{m.layers.map((y, i) => <button key={y.id} type="button" class={cls('chip', i === li && 'on')} aria-pressed={i === li} onClick={() => { setL(i); setSel(null); }}>{y.t}</button>)}</div> : null}
    {quiz && !end ? <div class="mq" aria-live="polite"><b>{t('ofN', { a: qi + 1, b: qs.length })}</b><p><Rich s={q.q} /></p></div> : null}
    {end ? <MapEnd got={got} qs={qs} label={label} again={() => begin(mode)} back={() => begin('learn')} /> : <div class="mgrid"><Zoom w={g.w} h={g.h} label={m.t} max={7} focus={foc} c={quiz ? 'quiz' : ''}>{(k, u) => { const nm = names && !quiz && u ? place(g, u * k, regs.filter((id) => label(id) && live(id) && !(L && L.hide && L.hide.includes(id) && k < 1.6)).map((id) => ({ id, t: k >= 1.6 && m.reg[id] && !(L && L.names && L.names[id]) ? m.reg[id].t : label(id) })), places.map((id) => ({ id, t: label(id), big: m.pl[id].big })), sel) : {}; return <>
      <rect class="sea" x={-g.w} y={-g.h} width={g.w * 3} height={g.h * 3} />{(g.back || []).map((d, i) => <path key={'b' + i} class="back" d={d} />)}
      {regs.map((id) => { const f = quiz && !(L && q && q.show) ? null : col(id), hot = live(id); return <path key={id} d={g.reg[id].d} class={cls('reg', hot && 'hot', sel === id && 'on', a && !exam && [].concat(q.at).includes(id) && 'ok', a && !exam && a.id === id && !a.ok && 'bad')} style={f ? { fill: f } : null} {...(hot ? act(id) : {})} />; })}
      {(g.riv || []).map((rv, i) => <path key={'r' + i} class={cls('riv', m.reg && m.reg[rv.id] && 'hot', sel === rv.id && 'on', a && !exam && [].concat(q.at).includes(rv.id) && 'ok')} d={rv.d} {...(m.reg && m.reg[rv.id] ? act(rv.id) : {})} />)}
      {(L && L.lines ? L.lines : g.lines || []).map((ln, i) => <path key={'l' + i} class={'gl ' + (ln.c || '')} d={g.path && g.path[ln.id] ? g.path[ln.id] : ln.d} />)}
      {regs.filter((id) => nm[id]).map((id) => <text key={'t' + id} class={cls('rn', sel === id && 'on')} x={nm[id].x} y={nm[id].y} font-size={nm[id].fs}>{nm[id].lines.map((s, i) => <tspan key={i} x={nm[id].x} dy={i ? '1.15em' : 0}>{s}</tspan>)}</text>)}
      {places.map((id) => { const p = g.pl[id], s = Math.max(0.4, u || 1) * k; return <g key={id} class={cls('pl hot', sel === id && 'on', a && !exam && [].concat(q.at).includes(id) && 'ok', a && !exam && a.id === id && !a.ok && 'bad')} {...act(id)}><circle class="hitc" cx={p[0]} cy={p[1]} r={15 / s} /><circle cx={p[0]} cy={p[1]} r={(sel === id ? 6.5 : 4.5) / s} />{nm[id] ? <text x={nm[id].x} y={nm[id].y} text-anchor={nm[id].a} font-size={nm[id].fs}>{label(id)}</text> : null}</g>; })}
    </>; }}</Zoom>
      <div class="minfo" aria-live="polite">{quiz ? (a && !exam ? <div class={cls('fb', a.ok ? 'ok' : 'bad')}><p class="v"><Icon n={a.ok ? 'check' : 'cross'} s={20} /><b>{a.ok ? t('right') : t('wrong')}</b></p><p>{!a.ok ? <>{t('mapWas', { a: label(a.id) || t('mapOther') })} </> : null}<Rich s={q.ex || ''} /></p><div class="row"><Btn onClick={() => next()}>{qi + 1 < qs.length ? t('nextQ') : t('finish')}</Btn>{!a.ok ? <Btn c="line" onClick={() => { const n = got.slice(); n[qi] = null; setGot(n); }}>{t('tryAgain')}</Btn> : null}</div></div> : <p class="soft">{t('mapTouch')}</p>) : x ? <><h2>{x.t || label(sel)}</h2>{[].concat(x.d).map((p, i) => <p key={i}><Rich s={p} /></p>)}{x.pg ? <p class="soft">{t('pageRef', { p: x.pg })}</p> : null}</> : <><h2>{L ? L.h || L.t : m.t}</h2>{[].concat((L && L.d) || m.d2 || t('mapTouch2')).map((p, i) => <p key={i}><Rich s={p} /></p>)}<p class="soft">{t('mapTouch2')}</p></>}
        {!quiz ? <><div class="lg">{used.map((k) => <span key={k}><i style={{ background: key[k][0] }} />{key[k][1]}</span>)}</div><label class="tick"><input type="checkbox" checked={names} onChange={(e) => setN(e.currentTarget.checked)} /><span>{t('mapNames')}</span></label><details class="mlist"><summary>{t('mapList')}</summary><div>{Object.keys(m.reg || {}).filter((id) => spot(id) || (g.riv || []).some((v) => v.id === id)).concat(places).map((id) => <button key={id} type="button" class="lnk" onClick={() => { hit(id); const c = spot(id); if (c) setFoc({ x: c[0], y: c[1], n: Date.now(), k: 2.200 }); }}>{label(id)}</button>)}</div></details></> : null}</div></div>}
    <p class="soft small">{m.note || t('mapNote')}</p></div>;
}
function MapEnd({ got, qs, label, again, back }) { const n = got.filter((x) => x && x.ok).length; return <div class="fb ok"><p class="v"><Icon n="check" s={22} /><b>{t('mapScore', { a: n, b: qs.length })}</b></p><ul class="lines">{qs.map((q, i) => <li key={i}><Icon n={got[i] && got[i].ok ? 'check' : 'cross'} c={got[i] && got[i].ok ? 'g' : 'r'} /><span><Rich s={q.q} /><small>{label([].concat(q.at)[0])}{q.ex ? <>. <Rich s={q.ex} /></> : null}</small></span></li>)}</ul><div class="row"><Btn onClick={again}>{t('again')}</Btn><Btn c="line" onClick={back}>{t('mapLearn')}</Btn></div></div>; }
