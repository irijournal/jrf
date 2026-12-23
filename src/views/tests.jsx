/* Test centre, instructions and the examination itself */
import { useEffect, useRef, useState } from 'preact/hooks';
import { Head, H2, Go, Btn, IBtn, Icon, Empty, Dialog, Choice, Note, t, pick, lang, cls } from '../ui/kit.jsx';
import { QBody, Options } from '../ui/ask.jsx';
import { spec, begin, remaining, keep, owned, status, tally, submit, settle, tabId } from '../lib/exam.js';
import { U, O, live, account, saveUser, saveLive } from '../lib/store.js';
import { curClass, readyChapters, mySubjects, SUBJECTS, anyTitle, chapter, meta, chapters, defaults } from '../lib/content.js';
import { fixLang } from '../lib/i18n.js';
import { go, replace } from '../lib/router.js';
import { clock, pct } from '../lib/util.js';

const marks = (s) => s.n * s.pos;
function TestCard({ id }) { const s = spec(id); if (!s || !s.n) return null; const c = s.chs.map((x) => anyTitle(chapter(x))), last = U.att.filter((x) => x.from === id).slice(-1)[0]; return <a class="tcardx" href={'#start-' + id}><h3>{s.title}</h3><p>{s.kind === 'ch' ? <>{pick(SUBJECTS[s.subs[0]].t)}, {t('chapterN', { n: chapter(s.chs[0]).no })}</> : c.length > 3 ? t('coverN', { n: c.length }) : c.join(', ')}</p><dl><div><dt>{t('tQuestions')}</dt><dd>{s.n}</dd></div><div><dt>{t('tMinutes')}</dt><dd>{s.min}</dd></div><div><dt>{t('tMarks')}</dt><dd>{marks(s)}</dd></div></dl>{last ? <small>{t('lastTime', { n: pct(Math.max(0, last.score), last.max) })}</small> : <small>{t('notAttempted')}</small>}</a>; }

export function TestsPage() {
  const c = curClass(), l = lang(), chs = c ? readyChapters(c) : [], [open, set] = useState(false), mine = O.exams.filter((e) => e.pub && e.cls === c && e.lang === l), subs = c ? mySubjects(c).filter((s) => readyChapters(c, s.id).length) : [], all = c ? mySubjects(c).reduce((n, s) => n + chapters(c, s.id).length, 0) : 0;
  if (!c) return <><Head note={t('testsNote')}>{t('testsTitle')}</Head><Empty icon="test" h={t('classFirst')} act={<Go to="home">{t('classPick')}</Go>}>{t('classFirstText')}</Empty></>;
  if (!chs.length) return <><Head note={t('testsNote')}>{t('testsTitle')}</Head><Empty icon="test" h={t('noneYet')} act={<Go to={'c' + c}>{t('allSubjects')}</Go>}>{t('testsNone')}</Empty></>;
  return <><Head note={t('testsNote')}>{t('testsTitle')}</Head>
    {mine.length ? <section><H2>{t('testsSet')}</H2><div class="tgrid">{mine.map((e) => <TestCard key={e.id} id={'ex-' + e.id} />)}</div></section> : null}
    <section><H2>{t('testsChapter')}</H2><div class="tgrid">{chs.filter((x) => meta(x.id, l).q >= 10).map((x) => <TestCard key={x.id} id={'ch-' + x.id} />)}</div></section>
    <section><H2>{t('testsSubject')}</H2><div class="tgrid">{subs.map((s) => <TestCard key={s.id} id={`sub-${c}-${s.id}`} />)}</div></section>
    <section><H2>{t('testsFull')}</H2><div class="tgrid"><TestCard id={'full-' + c} /></div><p class="soft">{t('testsFullNote', { a: chs.length, b: all })}</p></section>
    <section><H2>{t('testCustom')}</H2><p>{t('customText')}</p><Btn icon="plus" onClick={() => set(true)}>{t('customMake')}</Btn></section>
    <section class="row wrap"><Go c="line" to="attempts" icon="chart">{t('allResults')}</Go><Go c="line" to="mistakes" icon="note">{t('misTitle')}</Go></section>{open ? <Custom cls={c} on={() => set(false)} /> : null}</>;
}
function Custom({ cls: c, on }) {
  const l = lang(), subs = mySubjects(c).filter((s) => readyChapters(c, s.id).length), [chs, setC] = useState([]), [n, setN] = useState(25), [min, setM] = useState(25), [diff, setD] = useState(0), have = chs.reduce((s, x) => s + meta(x, l).q, 0);
  return <Dialog wide title={t('customMake')} on={on} foot={<><Btn c="line" onClick={on}>{t('cancel')}</Btn><Btn disabled={!chs.length} onClick={() => { U.custom = { cls: c, chs, n: Math.min(n, have), min, diff }; saveUser(); on(); go('start-custom'); }}>{t('goOn')}</Btn></>}>
    {subs.map((s) => <Choice key={s.id} multi name={'c' + s.id} label={pick(s.t)} v={chs} on={setC} items={readyChapters(c, s.id).map((x) => [x.id, anyTitle(x)])} />)}
    <Choice name="n" label={t('tQuestions')} v={n} on={setN} items={[10, 15, 25, 40, 50].map((x) => [x, String(x)])} /><Choice name="m" label={t('tMinutes')} v={min} on={setM} items={[10, 20, 25, 30, 45, 60].map((x) => [x, String(x)])} /><Choice name="d" label={t('difficulty')} v={diff} on={setD} items={[[0, t('mixed')], [1, t('easy')], [2, t('moderate')], [3, t('hard')]]} />{chs.length ? <p class="soft">{t('customHave', { n: have })}</p> : null}</Dialog>;
}

export function StartPage({ route }) {
  const [l, setL] = useState(lang()), s0 = spec(route.arg, l), s = s0, [min, setM] = useState(s ? s.min : 25), [ok, setOk] = useState(false), [busy, setB] = useState(false), run = live(), langs = s && s.lang ? [s.lang] : ['hi', 'en'].filter((x) => { const y = spec(route.arg, x); return y && y.n; });
  useEffect(() => { if (s && s.lang && s.lang !== l) setL(s.lang); if (s && !s.minutes.includes(min)) setM(s.min); }, [route.arg, l]);
  if (!s) return <Empty icon="test" h={t('testGone')} act={<><Go to="tests">{t('navTests')}</Go>{langs.length && !langs.includes(l) ? <Btn c="line" onClick={() => setL(langs[0])}>{t(langs[0] === 'hi' ? 'inHindi' : 'inEnglish')}</Btn> : null}</>}>{t('testGoneText')}</Empty>;
  if (curClass() && s.cls !== curClass()) return <Gate cls={s.cls} />;
  if (run && !run.done) return <Empty icon="clock" h={t('examOpen')} act={<Go to="exam">{t('examBack')}</Go>}>{t('examOpenText', { t: run.title })}</Empty>;
  const start = async () => { setB(true); const a = await begin(s, l, min); if (a) go('exam'); else setB(false); };
  return <div class="start"><Head>{s.title}</Head><dl class="facts2"><div><dt>{t('class')}</dt><dd>{s.cls}</dd></div><div><dt>{t('subject')}</dt><dd>{s.subs.map((x) => pick(SUBJECTS[x].t)).join(', ')}</dd></div><div class="w"><dt>{t('chaptersIn')}</dt><dd>{s.chs.map((x) => anyTitle(chapter(x), l)).join('; ')}</dd></div><div><dt>{t('tQuestions')}</dt><dd>{s.n}</dd></div><div><dt>{t('tMinutes')}</dt><dd>{min}</dd></div><div><dt>{t('tMarks')}</dt><dd>{marks(s)}</dd></div><div><dt>{t('marking')}</dt><dd>{t('markingText', { p: s.pos, n: s.neg || 0 })}</dd></div></dl>
    {s.note ? <Note>{s.note}</Note> : null}{s.n < defaults().n && s.kind === 'ch' ? <Note>{t('fewQuestions', { n: s.n })}</Note> : null}
    {s.minutes.length > 1 ? <Choice name="min" label={t('timeChoice')} v={min} on={setM} items={s.minutes.map((x) => [x, t('minutes', { n: x })])} /> : null}
    <Choice name="lang" label={t('examLang')} v={l} on={setL} items={langs.map((x) => [x, x === 'hi' ? 'हिंदी' : 'English'])} /><p class="soft">{t('examLangNote')}</p>
    <H2>{t('instructions')}</H2><ol class="ins">{[1, 2, 3, 4, 5, 6].map((i) => <li key={i}>{t('ins' + i, { m: min, p: s.pos, n: s.neg })}</li>)}</ol><Legend />
    <label class="tick big"><input type="checkbox" checked={ok} onChange={(e) => setOk(e.currentTarget.checked)} /><span>{t('insRead')}</span></label><div class="row"><Btn c="big" disabled={!ok || busy} onClick={start}>{t('examStart')}</Btn><Go c="line" to="tests">{t('cancel')}</Go></div></div>;
}
export const Legend = ({ n }) => <ul class="legend2">{['v', 'n', 'a', 'm', 'am'].map((k) => <li key={k}><i class={'pq ' + k}>{n ? n[k] : ''}</i>{t('ps_' + k)}</li>)}</ul>;

export function Gate({ cls: c }) {
  const now = curClass(), acc = account();
  return <Empty icon="lock" h={t('gateTitle', { a: now, b: c })} act={<><Btn onClick={() => { U.cls = c; if (acc) { acc.cls = c; acc.subs = null; } saveUser(); }}>{t('gateGo', { c })}</Btn><Go c="line" to={'c' + now}>{t('gateStay', { c: now })}</Go></>}>{t('gateText', { a: now })}</Empty>;
}

/* ---------- the examination ---------- */
export function ExamPage() {
  const [a, setA] = useState(live), [, tick] = useState(0), [ask, setAsk] = useState(false), [pal, setPal] = useState(false), [lost, setLost] = useState(false), [say, setSay] = useState(''), ref = useRef(a), sent = useRef(false), qbox = useRef();
  ref.current = a; if (a) fixLang(a.lang);
  const finish = (auto) => { if (sent.current) return; sent.current = true; const r = submit(ref.current, auto); fixLang(null); replace(r ? 'result-' + r.id : 'tests'); };
  useEffect(() => { document.body.classList.add('inexam'); const s = settle(); if (s) { sent.current = true; fixLang(null); replace('result-' + s.id); return undefined; } if (a && a.tab !== tabId()) { a.since = Date.now(); keep(a); }
    let said = 9; const id = setInterval(() => { const x = ref.current; if (!x || sent.current) return; if (!owned(x)) { const s2 = live(); if (!s2) { sent.current = true; fixLang(null); replace('tests'); } else setLost(true); return; } const left = remaining(x); if (left <= 0) { finish(true); return; } if (left <= 300 && said > 5) { said = 5; setSay(t('left5')); } if (left <= 60 && said > 1) { said = 1; setSay(t('left1')); } if (Math.floor(left) % 10 === 0) keep(x); tick((n) => n + 1); }, 1000);
    const bye = (e) => { if (ref.current && !sent.current) { if (owned(ref.current)) keep(ref.current); e.preventDefault(); e.returnValue = ''; } }, hide = () => { if (document.visibilityState === 'hidden' && ref.current && !sent.current && owned(ref.current)) keep(ref.current); };
    window.addEventListener('beforeunload', bye); document.addEventListener('visibilitychange', hide);
    return () => { clearInterval(id); window.removeEventListener('beforeunload', bye); document.removeEventListener('visibilitychange', hide); document.body.classList.remove('inexam'); if (ref.current && !sent.current && owned(ref.current)) keep(ref.current); fixLang(null); }; }, []);
  if (!a) return <Empty icon="test" h={t('noExam')} act={<Go to="tests">{t('navTests')}</Go>}>{t('noExamText')}</Empty>;
  if (lost) return <Empty icon="lock" h={t('otherTab')} act={<Btn onClick={() => { const s = live(); if (!s) { replace('tests'); return; } s.since = Date.now(); keep(s); setA({ ...s }); setLost(false); }}>{t('takeOver')}</Btn>}>{t('otherTabText')}</Empty>;
  const i = a.cur, { q, o } = a.qs[i], n = a.qs.length, left = remaining(a), acc = account(), sum = tally(a);
  const change = (f) => { if (!owned(ref.current)) { setLost(true); return; } const x = { ...ref.current, ans: { ...ref.current.ans }, mk: { ...ref.current.mk }, vis: { ...ref.current.vis }, sec: ref.current.sec.slice() }; keep(x); f(x); x.since = Date.now(); saveLive(x); ref.current = x; setA(x); };
  const to = (k) => { change((x) => { x.cur = Math.max(0, Math.min(n - 1, k)); x.vis[x.cur] = 1; }); setPal(false); if (qbox.current) { qbox.current.scrollTop = 0; qbox.current.focus({ preventScroll: true }); } window.scrollTo(0, 0); };
  const pickIt = (k) => change((x) => { x.ans[i] = k; });
  const palette = () => <div class="pal"><Legend n={sum} /><div class="pgr" role="group" aria-label={t('palette')}>{a.qs.map((_, k) => <button key={k} type="button" class={cls('pq', status(a, k), k === i && 'cur')} aria-label={t('questionN', { n: k + 1 }) + ', ' + t('ps_' + status(a, k))} aria-current={k === i ? 'true' : null} onClick={() => to(k)}>{k + 1}</button>)}</div><Btn c="wide" onClick={() => setAsk(true)}>{t('submitTest')}</Btn></div>;
  return <div class="exam" lang={a.lang}><header class="xh"><div><b>{a.title}</b><span>{acc ? acc.name : t('guest')}</span></div><p class={cls('clk', left <= 300 && 'low')}><Icon n="clock" s={20} /><span role="timer" aria-label={t('timeLeft')}>{clock(left)}</span></p><button type="button" class="btn line pbtn" onClick={() => setPal(!pal)} aria-expanded={pal}>{i + 1}/{n}</button></header><span class="sr" role="alert">{say}</span>{say && left <= 300 ? <p class="xsay">{say}</p> : null}
    <div class="xg"><section class="xq" ref={qbox} tabIndex={-1} aria-label={t('questionN', { n: i + 1 })}><p class="xn"><b>{t('questionOf', { a: i + 1, b: n })}</b><span>{t('markingShort', { p: a.pos, n: a.neg })}</span></p><QBody q={q} /><Options q={q} order={o} picked={a.ans[i]} on={pickIt} name={'q' + i} /></section><aside class={cls('xp', pal && 'open')}>{pal ? <div class="row"><b>{t('palette')}</b><span class="grow" /><IBtn icon="cross" label={t('close')} onClick={() => setPal(false)} /></div> : null}{palette()}</aside></div>
    <footer class="xf"><Btn c="line" onClick={() => change((x) => { if (x.mk[i]) delete x.mk[i]; else x.mk[i] = 1; })} aria-pressed={!!a.mk[i]}>{a.mk[i] ? t('unmark') : t('markReview')}</Btn><Btn c="line" disabled={a.ans[i] == null} onClick={() => change((x) => { delete x.ans[i]; })}>{t('clearAns')}</Btn><span class="grow" /><Btn c="line" disabled={!i} onClick={() => to(i - 1)}>{t('prev')}</Btn>{i < n - 1 ? <Btn onClick={() => to(i + 1)}>{t('saveNext')}</Btn> : <Btn onClick={() => setAsk(true)}>{t('submitTest')}</Btn>}</footer>
    {ask ? <Dialog title={t('submitAsk')} on={() => setAsk(false)} foot={<><Btn c="line" onClick={() => setAsk(false)}>{t('examGoOn')}</Btn><Btn onClick={() => { setAsk(false); finish(false); }}>{t('submitNow')}</Btn></>}><Legend n={sum} /><p>{t('submitText', { a: sum.v + sum.n + sum.m, t: clock(left) })}</p></Dialog> : null}</div>;
}
