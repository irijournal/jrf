/* Reading, listening, revising */
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'preact/hooks';
import { Head, H2, Crumb, Go, Btn, IBtn, Icon, Line, Empty, Note, Rich, Tabs, Wait, useLoad, t, lang, cls, toast } from '../ui/kit.jsx';
import { crumbs, NotReady } from './course.jsx';
import { chapter, load, ready, anyTitle, langOf } from '../lib/content.js';
import { U, D, prog, saveUser, log, touch } from '../lib/store.js';
import { rate, markPart } from '../lib/progress.js';
import { chPath, go } from '../lib/router.js';
import { dayNum, shuffle } from '../lib/util.js';
import { Pic } from '../ui/pic.jsx';
import { Ask, SaveBtn, DoubtBtn } from '../ui/ask.jsx';
import { Compare } from '../explore/compare.jsx';
import { getFile } from '../lib/files.js';
import { plain as bare } from '../lib/marks.js';
import { Draw } from '../explore/draw.jsx';

/* Loads the chapter of the address and shows the page only when it is ready */
export function withChapter(View, mode) {
  return function Page({ route }) {
    const c = chapter(route.cid), l = langOf(route.cid), r = useLoad(() => (c ? load(route.cid, l) : null), [route.cid, l]);
    useEffect(() => { if (c && ready(c.id, l)) touch(c.id, route.path); }, [route.path]);
    if (!c || c.off) return <Empty h={t('notFound')} act={<Go to="home">{t('navHome')}</Go>}>{t('notFoundText')}</Empty>;
    if (!ready(c.id, l)) return <NotReady c={c} />; if (r.wait) return <Wait />; if (!r.d) return <NotReady c={c} />;
    return <View c={c} d={r.d} route={route} l={l} mode={mode} />;
  };
}

/* ---------- the voice of the device ---------- */
export function useVoice() {
  const [on, set] = useState(null), ok = typeof window !== 'undefined' && 'speechSynthesis' in window, [vs, setV] = useState([]);
  useEffect(() => { if (!ok) return undefined; const f = () => setV(speechSynthesis.getVoices()); f(); speechSynthesis.addEventListener && speechSynthesis.addEventListener('voiceschanged', f); return () => { speechSynthesis.cancel(); speechSynthesis.removeEventListener && speechSynthesis.removeEventListener('voiceschanged', f); }; }, []);
  const find = (l) => vs.find((v) => v.lang.toLowerCase() === l + '-in') || vs.find((v) => v.lang.toLowerCase().startsWith(l));
  const say = (id, text, l) => { speechSynthesis.cancel(); if (on === id) { set(null); return; } const parts = bare(text).match(/[^।.!?\n]+[।.!?\n]*/g) || []; set(id); parts.forEach((p, i) => { const u = new SpeechSynthesisUtterance(p); u.lang = l + '-IN'; const v = find(l); if (v) u.voice = v; u.rate = D.rate || 0.95; if (i === parts.length - 1) u.onend = () => set((x) => (x === id ? null : x)); speechSynthesis.speak(u); }); };
  return { ok, has: (l) => ok && !!find(l), ready: vs.length > 0, on, say, stop: () => { if (ok) speechSynthesis.cancel(); set(null); } };
}
const plain = (sec) => [sec.h].concat(sec.p.map((x) => (typeof x === 'string' ? x : x.list ? x.list.join('। ') : x.box ? x.box.t + '. ' + [].concat(x.box.p).join(' ') : x.eq || x.rx ? [].concat(x.eq || x.rx).join('\n') : x.work ? [x.work.t, x.work.q].concat(x.work.s, x.work.a || []).join('\n') : ''))).join('\n');
/* A worked example: the student sees the question first and opens the solution one step at a time */
function Work({ w, l }) {
  const [n, set] = useState(0), all = w.s.length;
  return <section class="work"><h3>{w.t}</h3><p class="wq"><Rich s={w.q} /></p>{w.fig ? <Fig b={w} l={l} /> : null}<ol aria-live="polite">{w.s.slice(0, n).map((x, i) => <li key={i}><Rich s={x} /></li>)}</ol>{n === all && w.a ? <p class="wa"><b>{t('answerIs')}</b> <Rich s={w.a} /></p> : null}
    <div class="row">{n < all ? <><Btn c="line" onClick={() => set(n + 1)}>{n ? t('stepNext') : t('stepFirst')}</Btn><button type="button" class="lnk" onClick={() => set(all)}>{t('stepAll')}</button><span class="soft">{t('ofN', { a: n, b: all })}</span></> : <button type="button" class="lnk" onClick={() => set(0)}>{t('stepHide')}</button>}</div></section>;
}
const Fig = ({ b, l }) => <figure class="fig" style={b.max ? { maxWidth: b.max + 'px' } : null}><Draw n={b.fig} w={b.w || {}} l={l} {...(b.set || {})} />{b.cap ? <figcaption><Rich s={b.cap} /></figcaption> : null}</figure>;

function Block({ b, terms, onTerm, l }) {
  if (typeof b === 'string') return <p><Rich s={b} terms={terms} onTerm={onTerm} /></p>;
  if (b.list) return b.n ? <ol>{b.list.map((x, i) => <li key={i}><Rich s={x} terms={terms} onTerm={onTerm} /></li>)}</ol> : <ul>{b.list.map((x, i) => <li key={i}><Rich s={x} terms={terms} onTerm={onTerm} /></li>)}</ul>;
  if (b.h) return <h3>{b.h}</h3>;
  if (b.img) return <Pic id={b.img} cap={b.cap} />;
  if (b.tab) return <div class="tw"><table class="tb"><thead><tr>{b.tab[0].map((x, i) => <th key={i}><Rich s={x} /></th>)}</tr></thead><tbody>{b.tab.slice(1).map((r, i) => <tr key={i}>{r.map((x, j) => (j ? <td key={j}><Rich s={x} terms={terms} onTerm={onTerm} /></td> : <th key={j} scope="row"><Rich s={x} /></th>))}</tr>)}</tbody></table>{b.cap ? <p class="soft">{b.cap}</p> : null}</div>;
  if (b.box) return <aside class={cls('box', b.box.k)}><h3>{b.box.t}</h3>{[].concat(b.box.p).map((x, i) => <p key={i}><Rich s={x} terms={terms} onTerm={onTerm} /></p>)}{b.box.by ? <small>{b.box.by}</small> : null}</aside>;
  if (b.rx) return <div class="eq rxn">{[].concat(b.rx).map((x, i) => <p key={i}><Rich s={'#' + x + '#'} /></p>)}{b.cap ? <small><Rich s={b.cap} /></small> : null}</div>;
  if (b.eq) return <div class="eq">{[].concat(b.eq).map((x, i) => <p key={i}><Rich s={'$' + x + '$'} /></p>)}</div>;
  if (b.work) return <Work w={b.work} l={l} />;
  if (b.fig) return <Fig b={b} l={l} />;
  if (b.more) return <details class="more2"><summary>{b.more.t}</summary>{[].concat(b.more.p).map((x, i) => (typeof x === 'string' ? <p key={i}><Rich s={x} terms={terms} onTerm={onTerm} /></p> : <Block key={i} b={x} terms={terms} onTerm={onTerm} l={l} />))}</details>;
  return null;
}

export const ReadPage = withChapter(({ c, d, route, l }) => {
  const secs = d.read, ix = Math.max(0, secs.findIndex((s) => s.id === route.arg)), s = secs[ix], p = prog(c.id), [quick, setQ] = useState(!!U.quick), [term, setTerm] = useState(null), end = useRef(), voice = useVoice(), terms = useMemo(() => Object.fromEntries((d.terms || []).flatMap((x) => (x[4] ? [[x[0], x], [x[4], x]] : [[x[0], x]]))), [d]);
  const done = !!p.r[s.id], count = secs.filter((x) => p.r[x.id]).length;
  const mark = (v) => { if (v) { markPart(c.id, 'r', s.id); log('read'); } else delete p.r[s.id]; saveUser(); };
  useEffect(() => { voice.stop(); setTerm(null); }, [s.id, l]);
  /* a section counts as read when its end has been on the screen after a fitting time */
  useEffect(() => { if (done || !('IntersectionObserver' in window)) return undefined; const t0 = Date.now(), need = Math.min(40000, plain(s).length * 14); let id; const io = new IntersectionObserver((e) => { if (e[0].isIntersecting) { id = setTimeout(() => { if (!prog(c.id).r[s.id]) mark(true); }, Math.max(1500, need - (Date.now() - t0))); } else clearTimeout(id); }); if (end.current) io.observe(end.current); return () => { io.disconnect(); clearTimeout(id); }; }, [s.id, done]);
  const note = U.notes[c.id + ':' + s.id] || '', next = secs[ix + 1];
  return <div class="reader"><Crumb items={crumbs(c, t('m_read'))} />
    <div class="rgrid"><nav class="toc" aria-label={t('tocLabel')}><b>{t('inChapter')}</b><Line f={count / secs.length} label={t('m_read')} /><ol lang={l}>{secs.map((x) => <li key={x.id} class={cls(x.id === s.id && 'on', p.r[x.id] && 'done')}><a href={'#' + chPath(c.id, 'read', x.id)} aria-current={x.id === s.id ? 'true' : null}>{x.h}</a></li>)}</ol></nav>
      <article class="prose" lang={l}>
        <div class="tools"><Tabs label={t('layerLabel')} v={quick ? 'q' : 's'} on={(v) => { setQ(v === 'q'); U.quick = v === 'q'; saveUser(); }} items={[['s', t('layerStd')], ['q', t('layerQuick')]]} /><span class="grow" />{voice.ok ? <IBtn icon={voice.on === s.id ? 'stop' : 'listen'} label={voice.on === s.id ? t('stopVoice') : t('readAloud')} onClick={() => (voice.has(l) || !voice.ready ? voice.say(s.id, quick ? s.q.join('\n') : plain(s), l) : toast(t('noVoice')))} /> : null}<SaveBtn k={'s:' + c.id + ':' + l + ':' + s.id} label={s.h} data={{ to: chPath(c.id, 'read', s.id), sub: anyTitle(c) }} /></div>
        <h1 class="rh">{s.h}</h1>{s.pg ? <p class="pg">{t('pageRef', { p: s.pg })}</p> : null}
        {quick ? <><ul class="quick">{s.q.map((x, i) => <li key={i}><Rich s={x} terms={terms} onTerm={(id) => setTerm(id)} /></li>)}</ul><p class="soft">{t('quickNote')}</p></> : s.p.map((b, i) => <Block key={i} b={b} terms={terms} onTerm={(id) => setTerm(id)} l={l} />)}
        <div ref={end} />
        {s.ask ? <div class="inask"><h2 class="h3">{t('checkSelf')}</h2><Ask key={s.id} q={{ y: 'std', ch: c.id, ...s.ask, id: s.ask.id || c.id + ':' + l + ':s-' + s.id }} plain /></div> : null}
        <details class="mynote" open={!!note}><summary><Icon n="note" s={18} />{t('myNote')}</summary><textarea rows="3" value={note} aria-label={t('myNote')} placeholder={t('myNoteHint')} onInput={(e) => { U.notes[c.id + ':' + s.id] = e.currentTarget.value; saveUser(true); }} /></details>
        <div class="rfoot"><label class="tick"><input type="checkbox" checked={done} onChange={(e) => mark(e.currentTarget.checked)} /><span>{t('sectionRead')}</span></label><DoubtBtn about={'s:' + c.id + ':' + s.id} label={s.h} /><span class="grow" />{ix ? <Go c="line" to={chPath(c.id, 'read', secs[ix - 1].id)}>{t('prev')}</Go> : null}{next ? <Go to={chPath(c.id, 'read', next.id)}>{t('nextSection')}</Go> : <Go to={chPath(c.id, d.explore.length ? 'explore' : 'practise')}>{d.explore.length ? t('m_explore') : t('m_practise')}</Go>}</div>
      </article></div>
    {term ? <TermCard x={terms[term]} on={() => setTerm(null)} l={l} cid={c.id} /> : null}</div>;
});
function TermCard({ x, on, l, cid }) { useLayoutEffect(() => { const f = (e) => { if (e.key === 'Escape' || (e.type === 'pointerdown' && !e.target.closest('.tcard,.term'))) on(); }; document.addEventListener('keydown', f); document.addEventListener('pointerdown', f); return () => { document.removeEventListener('keydown', f); document.removeEventListener('pointerdown', f); }; }, []); return <div class="tcard" role="dialog" aria-label={x[0]} lang={l}><div class="row"><b>{x[0]}</b><span class="grow" /><SaveBtn k={'t:' + cid + ':' + l + ':' + x[0]} label={x[0] + ': ' + x[1]} data={{ to: chPath(cid, 'revise', 'terms') }} /><IBtn icon="cross" label={t('close')} onClick={on} /></div><p><Rich s={x[1]} /></p>{x[2] ? <p class="soft"><Rich s={x[2]} /></p> : null}</div>; }

/* ---------- watch and listen ---------- */
export const yt = (u) => { const m = /(?:youtu\.be\/|v=|embed\/)([\w-]{11})/.exec(u || ''); return m ? m[1] : null; };
function AudioFile({ a }) { const [u, set] = useState(''); useEffect(() => { let x; getFile(a.file).then((b) => { if (b) { x = URL.createObjectURL(b); set(x); } }); return () => x && URL.revokeObjectURL(x); }, []); return u ? <audio controls src={u} /> : <p class="soft">{t('audioGone')}</p>; }
export const WatchPage = withChapter(({ c, d, l }) => {
  const voice = useVoice(), p = prog(c.id), list = d.watch || [];
  return <><Crumb items={crumbs(c, t('m_watch'))} /><Head p={list.length ? Math.min(1, Object.keys(p.w).length / list.length) : null} note={t('watchNote')}>{t('m_watch')}</Head>
    <section><H2>{t('videos')}</H2>{list.length ? <ul class="vids">{list.map((v, i) => { const k = l + i, seen = !!p.w[k]; return <li key={k} class="card"><Icon n={v.file ? 'listen' : 'watch'} s={26} /><div><b lang={v.l || l}>{v.t}</b><p>{v.by}{v.len ? ', ' + v.len : ''}</p>{v.d ? <p lang={l}>{v.d}</p> : null}{v.file ? <AudioFile a={v} /> : null}<div class="row">{v.u ? <a class="btn line" href={v.u} target="_blank" rel="noopener"><Icon n="out" s={18} />{t('openVideo')}</a> : null}<label class="tick"><input type="checkbox" checked={seen} onChange={(e) => { if (e.currentTarget.checked) { p.w[k] = dayNum(); log('watch'); } else delete p.w[k]; saveUser(); }} /><span>{t('watched')}</span></label></div></div></li>; })}</ul> : <Note>{t('noVideos')}</Note>}{list.length ? <p class="soft">{t('videoNote')}</p> : null}</section>
    <section><H2>{t('listenTitle')}</H2>{!voice.ok ? <Note>{t('voiceNone')}</Note> : <><p>{t('listenText')}</p>{voice.ready && !voice.has(l) ? <Note kind="warn">{t('noVoice')}</Note> : null}<ul class="lines">{d.read.map((s) => <li key={s.id} lang={l}><IBtn icon={voice.on === s.id ? 'stop' : 'play'} label={(voice.on === s.id ? t('stopVoice') : t('readAloud')) + ': ' + s.h} onClick={() => voice.say(s.id, plain(s), l)} /><span>{s.h}</span><a href={'#' + chPath(c.id, 'read', s.id)}>{t('m_read')}</a></li>)}</ul><div class="row"><label>{t('speed')} <select value={D.rate || 0.95} onChange={(e) => { D.rate = +e.currentTarget.value; }}><option value="0.75">0.75</option><option value="0.95">1</option><option value="1.15">1.2</option></select></label></div></>}</section></>;
});

/* ---------- revision ---------- */
export function CardRun({ list, on, title }) {
  const [i, set] = useState(0), [flip, setF] = useState(false), [res, setR] = useState([0, 0]), x = list[i];
  const mark = (good) => { rate(x.key, good); log('cards'); setR([res[0] + (good ? 1 : 0), res[1] + 1]); setF(false); set(i + 1); };
  useEffect(() => { const f = (e) => { if (e.target.closest('input,textarea')) return; if (e.key === ' ' && x && !e.target.closest('button,a')) { e.preventDefault(); setF((v) => !v); } if (flip && e.key === '1') mark(false); if (flip && e.key === '2') mark(true); }; window.addEventListener('keydown', f); return () => window.removeEventListener('keydown', f); });
  if (!x) return <Empty icon="check" h={t('cardsEnd')} act={<Btn onClick={on}>{t('back')}</Btn>}>{t('cardsEndText', { a: res[0], b: res[1] })}</Empty>;
  return <div class="run"><div class="row"><span>{t('cardOf', { a: i + 1, b: list.length })}</span><span class="grow" /><IBtn icon="cross" label={t('close')} onClick={on} /></div><Line f={i / list.length} label={title} />
    <button type="button" class={cls('flip', flip && 'on')} aria-pressed={flip} onClick={() => setF(!flip)} lang={x.l}><span class="f" aria-hidden={flip}><b><Rich s={x.c[0]} /></b><small>{t('tapCard')}</small></span><span class="b" aria-hidden={!flip}><span><Rich s={x.c[1]} /></span>{x.c[2] ? <em>{t('example')} <Rich s={x.c[2]} /></em> : null}</span></button>
    {flip ? <div class="row c"><Btn c="line" onClick={() => mark(false)}>{t('notYet')}</Btn><Btn onClick={() => mark(true)}>{t('knewIt')}</Btn></div> : <p class="soft c">{t('recallFirst')}</p>}</div>;
}
export const cardList = (d, l) => (d.cards || []).map((x, i) => ({ key: d.id + ':' + l + ':' + (x[3] || i), c: x, l }));
export const RevisePage = withChapter(({ c, d, route, l }) => {
  const [run, setRun] = useState(null), all = cardList(d, l), due = all.filter((x) => U.cards[x.key] && U.cards[x.key].d <= dayNum()), fresh = all.filter((x) => !U.cards[x.key]);
  const tabs = [['points', t('rPoints')], d.dates && d.dates.length ? ['dates', t('rDates')] : null, d.terms.length ? ['terms', t('rTerms')] : null, d.formulas ? ['formulas', t('rFormulas')] : null, d.tables ? ['tables', t('rTables')] : null, all.length ? ['cards', t('rCards')] : null].filter(Boolean), tab = tabs.some((x) => x[0] === route.arg) ? route.arg : 'points';
  return <><Crumb items={crumbs(c, t('m_revise'))} /><Head p={all.length ? (all.length - fresh.length) / all.length : null} note={t('reviseNote')}>{t('m_revise')}</Head>
    {run ? <CardRun list={run} on={() => setRun(null)} title={t('rCards')} /> : <><Tabs label={t('m_revise')} v={tab} on={(v) => go(chPath(c.id, 'revise', v))} items={tabs} />
      <div lang={l} class="rev">
        {tab === 'points' ? <ol class="points">{d.points.map((x, i) => <li key={i}><Rich s={x} /></li>)}</ol> : null}
        {tab === 'dates' ? <dl class="dates">{d.dates.map((x, i) => <div key={i}><dt>{x[0]}</dt><dd><Rich s={x[1]} /></dd></div>)}</dl> : null}
        {tab === 'terms' ? <dl class="terms">{d.terms.map((x, i) => <div key={i}><dt>{x[0]}</dt><dd><Rich s={x[1]} />{x[2] ? <small><Rich s={x[2]} /></small> : null}</dd></div>)}</dl> : null}
        {tab === 'formulas' ? <dl class="terms">{d.formulas.map((x, i) => <div key={i}><dt class="eq"><Rich s={x[0]} /></dt><dd><Rich s={x[1]} /></dd></div>)}</dl> : null}
        {tab === 'tables' ? d.tables.map((x, i) => <section key={i}><h2 class="h3">{x.t}</h2><Compare m={x} plain /></section>) : null}
      </div>
      {tab === 'cards' ? <div class="deck"><p>{t('cardsText')}</p><div class="three3"><p><b>{fresh.length}</b>{t('cardsNew')}</p><p><b>{due.length}</b>{t('cardsDueShort')}</p><p><b>{all.length}</b>{t('cardsAll')}</p></div><div class="row wrap">{due.length ? <Btn onClick={() => setRun(shuffle(due))}>{t('cardsReviseDue')}</Btn> : null}{fresh.length ? <Btn c={due.length ? 'line' : ''} onClick={() => setRun(fresh.slice(0, 12))}>{t('cardsLearn', { n: Math.min(12, fresh.length) })}</Btn> : null}<Btn c="line" onClick={() => setRun(shuffle(all))}>{t('cardsMix')}</Btn></div></div> : null}
      <div class="row endrow"><Go to={chPath(c.id, 'practise')}>{t('m_practise')}</Go>{window.claude ? null : <Btn c="line" icon="print" onClick={() => window.print()}>{t('print')}</Btn>}</div></>}</>;
});
