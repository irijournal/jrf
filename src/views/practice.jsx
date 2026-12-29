/* Practice: questions with instant feedback, exercises, daily quiz, flashcards due today, mistake notebook */
import { useMemo, useState } from 'preact/hooks';
import { Head, H2, Crumb, Go, Btn, IBtn, Icon, Line, Empty, Choice, Tabs, Wait, useLoad, t, pick, lang, Rich, useAsk } from '../ui/kit.jsx';
import { Ask, options, sourceLine } from '../ui/ask.jsx';
import { withChapter, CardRun, cardList } from './learn.jsx';
import { crumbs } from './course.jsx';
import { Match, Order, Sort, Blanks } from '../ui/boards.jsx';
import { DrillX } from '../explore/lab.jsx';
import { chapterName, chapterFull } from '../ui/cards.jsx';
import { U, saveUser, log, prog } from '../lib/store.js';
import { curClass, readyChapters, mySubjects, pool, load, SUBJECTS, anyTitle, chapter, meta, qLang } from '../lib/content.js';
import { dueCards, openMistakes, answered, inLang } from '../lib/progress.js';
import { choose } from '../lib/exam.js';
import { chPath, go } from '../lib/router.js';
import { dayKey, hash, shuffle } from '../lib/util.js';
import { fmtDate } from '../lib/i18n.js';

/* A run of questions: one at a time, then the balance */
export function Run({ list, title, back, onEnd }) {
  const [i, set] = useState(0), [res, setR] = useState([]), [ls, setL] = useState(list), q = ls[i], ok = res.filter((x) => x.ok).length;
  if (!q) { const bad = res.filter((x) => !x.ok).map((x) => x.q); return <div class="fin"><Head p={ls.length ? ok / ls.length : 0}>{t('runEnd')}</Head><p class="lead">{t('runScore', { a: ok, b: ls.length })}</p>{bad.length ? <><H2>{t('runWrong')}</H2><ul class="lines">{bad.map((x) => <li key={x.id}><Icon n="cross" c="r" /><span lang={x.id.split(':')[1]}><Rich s={x.q || x.as} /><small>{t('rightAnswer')} <Rich s={options(x)[x.a]} /></small></span></li>)}</ul></> : null}<div class="row wrap">{bad.length ? <Btn onClick={() => { setL(shuffle(bad)); set(0); setR([]); }}>{t('runRetry')}</Btn> : null}<Btn c={bad.length ? 'line' : ''} onClick={back}>{t('back')}</Btn></div></div>; }
  return <div class="run"><div class="row"><h1 class="rt">{title}</h1><span class="grow" /><span class="soft">{t('ofN', { a: i + 1, b: ls.length })}</span><IBtn icon="cross" label={t('close')} onClick={back} /></div><Line f={i / ls.length} label={title} />
    <Ask key={q.id + i} q={q} n={i + 1} last={i === ls.length - 1} onDone={(k, right) => setR(res.concat({ q, ok: right }))} onNext={() => { set(i + 1); window.scrollTo(0, 0); if (i === ls.length - 1 && onEnd) onEnd(ok); }} /></div>;
}
const TYPES = ['std', 'con', 'fac', 'ar', 'st', 'mt', 'cs', 'src', 'app', 'ana'];
function Setup({ list, topics, on, l }) {
  const [tp, setT] = useState(''), [d, setD] = useState(0), [y, setY] = useState(''), [n, setN] = useState(10), types = TYPES.filter((x) => list.some((q) => q.y === x)), hit = list.filter((q) => (!tp || q.ch + '|' + q.tp === tp) && (!d || (q.d || 1) === d) && (!y || q.y === y));
  return <div class="setup">{topics.length > 1 ? <label class="fld"><span>{t('topic')}</span><select value={tp} lang={l} onChange={(e) => setT(e.currentTarget.value)}><option value="">{t('allTopics')}</option>{topics.map((x) => <option key={x[0]} value={x[0]}>{x[1]}</option>)}</select></label> : null}
    <Choice name="d" label={t('difficulty')} v={d} on={setD} items={[[0, t('mixed')], [1, t('easy')], [2, t('moderate')], [3, t('hard')]]} />
    <label class="fld"><span>{t('qType')}</span><select value={y} onChange={(e) => setY(e.currentTarget.value)}><option value="">{t('allTypes')}</option>{types.map((x) => <option key={x} value={x}>{t('y_' + x)}</option>)}</select></label>
    <Choice name="n" label={t('howMany')} v={n} on={setN} items={[5, 10, 20].map((x) => [x, String(x)]).concat([[999, t('all')]])} /><p class="soft">{t('matchN', { n: hit.length })}</p><Btn c="big" disabled={!hit.length} onClick={() => on(choose(hit, Math.min(n, hit.length), Date.now() >>> 0))}>{t('startPractice')}</Btn></div>;
}
const Ln = ({ to, ic, h, s, ok }) => <a class="mod" href={'#' + to}><Icon n={ic} s={26} /><span class="tx"><b><Rich s={h} /></b><span><Rich s={s} /></span></span>{ok ? <span class="okk"><Icon n="check" s={18} />{t('doneShort')}</span> : null}</a>;
const EX = { match: ['match', Match], order: ['order', Order], sort: ['sort', Sort], blanks: ['blank', Blanks], drill: ['calc', DrillX] };

export const PractisePage = withChapter(({ c, d, route, l }) => {
  const [run, setRun] = useState(null), arg = route.arg || '', ex = d.practise.find((x) => 'x-' + x.id === arg), p = prog(c.id), a = answered(c.id), mis = openMistakes(c.cls, l).filter((k) => k.startsWith(c.id + ':')), label = d.explore.filter((x) => x.kind === 'diagram'), locate = d.explore.filter((x) => x.kind === 'map' && x.quiz), order = d.explore.filter((x) => x.kind === 'timeline'), kinds = new Set(d.q.map((q) => q.y));
  const topics = Object.keys(d.topics).map((k) => [c.id + '|' + k, d.topics[k]]), pairs = useMemo(() => d.terms.filter((x) => x[1].length < 150).map((x) => [x[0], x[1]]), [d]);
  const done = (id) => () => { if (!p.w['b-' + id]) { p.pr = p.pr || {}; p.pr[id] = 1; log('board'); saveUser(); } };
  if (run) return <><Crumb items={crumbs(c, t('m_practise'))} /><Run list={run} title={anyTitle(c)} back={() => setRun(null)} /></>;
  if (ex || arg === 'x-terms') { const K = arg === 'x-terms' ? Match : EX[ex.kind][1], pr = arg === 'x-terms' ? { pairs, ask: t('termsAsk') } : ex; return <><Crumb items={[...crumbs(c, t('m_practise')).slice(0, -1), [t('m_practise'), chPath(c.id, 'practise')], [ex ? ex.t : t('termsMatch'), null]]} /><Head>{ex ? ex.t : t('termsMatch')}</Head><K {...pr} l={l} onDone={done(ex ? ex.id : 'terms')} /><div class="row endrow"><Go c="line" to={chPath(c.id, 'practise')}>{t('allExercises')}</Go></div></>; }
  if (arg === 'mcq' || TYPES.includes(arg)) { const list = arg === 'mcq' ? d.q : d.q.filter((q) => q.y === arg); return <><Crumb items={[...crumbs(c, 'x').slice(0, -1), [t('m_practise'), chPath(c.id, 'practise')], [arg === 'mcq' ? t('mcq') : t('y_' + arg), null]]} /><Head note={t('mcqNote')}>{arg === 'mcq' ? t('mcq') : t('y_' + arg)}</Head><Setup list={list} topics={topics} on={setRun} l={l} /></>; }
  return <><Crumb items={crumbs(c, t('m_practise'))} /><Head p={d.q.length ? Math.min(1, a.n / Math.min(20, d.q.length)) : null} note={a.t ? t('practiseNote2', { n: a.t, p: a.acc }) : t('practiseNote')}>{t('m_practise')}</Head>
    <section><H2>{t('questions')}</H2><div class="mods"><Ln to={chPath(c.id, 'practise', 'mcq')} ic="list" h={t('mcq')} s={t('mcqText', { n: d.q.length })} />{['ar', 'cs', 'src', 'st'].filter((y) => kinds.has(y)).map((y) => <Ln key={y} to={chPath(c.id, 'practise', y)} ic={y === 'src' ? 'source' : 'read'} h={t('y_' + y)} s={t('questionsN', { n: d.q.filter((q) => q.y === y).length })} />)}{mis.length ? <button type="button" class="mod" onClick={async () => setRun(shuffle(d.q.filter((q) => mis.includes(q.id))))}><Icon n="note" s={26} /><span class="tx"><b>{t('misTitle')}</b><span>{t('misOpen', { n: mis.length })}</span></span></button> : null}</div></section>
    {d.practise.length + pairs.length + label.length + locate.length + order.length ? <section><H2>{t('exercises')}</H2><div class="mods">{d.practise.map((x) => <Ln key={x.id} to={chPath(c.id, 'practise', 'x-' + x.id)} ic={EX[x.kind][0]} h={x.t} s={x.d || t('x_' + x.kind)} ok={(p.pr || {})[x.id]} />)}{pairs.length >= 5 ? <Ln to={chPath(c.id, 'practise', 'x-terms')} ic="match" h={t('termsMatch')} s={t('x_match')} ok={(p.pr || {}).terms} /> : null}{order.map((x) => <Ln key={x.id} to={chPath(c.id, 'explore', x.id + '-order')} ic="order" h={t('x_order')} s={x.t} />)}{locate.map((x) => <Ln key={x.id} to={chPath(c.id, 'explore', x.id + '-practise')} ic="map" h={t('x_locate')} s={x.t} />)}{label.map((x) => <Ln key={x.id} to={chPath(c.id, 'explore', x.id + '-label')} ic="diagram" h={t('x_label')} s={x.t} />)}{d.cards.length ? <Ln to={chPath(c.id, 'revise', 'cards')} ic="cards" h={t('rCards')} s={t('cardsN', { n: d.cards.length })} /> : null}</div></section> : null}</>;
});

/* ---------- practice for the whole class ---------- */
export function PracticeHome({ route }) {
  const c = curClass(), l = lang(), arg = route.arg || '', [chs, setC] = useState([]), [run, setRun] = useState(null), chl = c ? readyChapters(c) : [], ld = useLoad(async () => { if (arg.startsWith('again-')) { const r = U.att.find((x) => x.id === arg.slice(6)); if (!r) return null; const p = await pool(r.cls, r.chs, r.lang), ids = r.qs.filter((q) => q.p !== q.a).map((q) => q.id); return { again: p.filter((q) => ids.includes(q.id)) }; } if (arg === 'cards') { const due = dueCards(c).filter((k) => k.split(':')[1] === l), cs = [...new Set(due.map((k) => k.split(':')[0]))], got = await Promise.all(cs.map((x) => load(x, l))); return { cards: got.filter(Boolean).flatMap((d) => cardList(d, l)).filter((x) => due.includes(x.key)) }; } if (chs.length) return { list: await pool(c, chs, l), docs: await Promise.all(chs.map((x) => load(x, l))) }; return {}; }, [arg, chs.join(), l]);
  if (!c) return <><Head note={t('practiceNote')}>{t('navPractice')}</Head><Empty icon="pencil" h={t('classFirst')} act={<Go to="home">{t('classPick')}</Go>}>{t('classFirstText')}</Empty></>;
  if (run) return <Run list={run} title={t('navPractice')} back={() => setRun(null)} />;
  if (arg) { if (ld.wait) return <Wait />; const d = ld.d || {}; if (d.again && d.again.length) return <Run list={d.again} title={t('againTitle')} back={() => go('practice')} />; if (d.cards && d.cards.length) return <CardRun list={shuffle(d.cards)} on={() => go('practice')} title={t('rCards')} />; return <Empty icon="check" h={t('nothingDue')} act={<Go to="practice">{t('navPractice')}</Go>}>{t('nothingDueText')}</Empty>; }
  const due = dueCards(c).filter((k) => inLang(k, l)).length, mis = openMistakes(c, l).length, subs = mySubjects(c).filter((s) => readyChapters(c, s.id).length), dq = (U.days[dayKey()] || {}).dq;
  return <><Head note={t('practiceNote')}>{t('navPractice')}</Head>{chl.length ? <><div class="mods q3"><a class="mod" href="#daily"><Icon n="cal" s={26} /><span class="tx"><b>{t('dailyTitle')}</b><span>{dq ? t('dailyDoneN', { n: dq - 1 }) : t('dailyText')}</span></span></a><a class="mod" href="#practice-cards"><Icon n="cards" s={26} /><span class="tx"><b>{t('rCards')}</b><span>{t('cardsDue', { n: due })}</span></span></a><a class="mod" href="#mistakes"><Icon n="note" s={26} /><span class="tx"><b>{t('misTitle')}</b><span>{t('misOpen', { n: mis })}</span></span></a></div>
    <section><H2>{t('buildTitle')}</H2><p class="soft">{t('buildText')}</p>{subs.map((s) => <Choice key={s.id} multi name={'p' + s.id} label={pick(s.t)} v={chs} on={setC} items={readyChapters(c, s.id).map((x) => [x.id, anyTitle(x)])} />)}{chs.length ? ld.d && ld.d.list ? <Setup key={chs.join()} list={ld.d.list} l={l} topics={ld.d.docs.flatMap((d) => Object.keys(d.topics).map((k) => [d.id + '|' + k, d.topics[k]]))} on={setRun} /> : <Wait /> : <p class="soft">{t('pickChapter')}</p>}</section>
    <section><H2>{t('byChapterEx')}</H2><div class="mods">{chl.map((x) => <a key={x.id} class="mod" href={'#' + chPath(x.id, 'practise')}><Icon n={SUBJECTS[x.sub].ic} s={26} /><span class="tx"><b>{anyTitle(x)}</b><span>{chapterFull(x.id)}, {t('questionsN', { n: meta(x.id, l).q })}</span></span></a>)}</div></section></> : <Empty h={t('noneYet')} act={<Go to={'c' + c}>{t('allSubjects')}</Go>}>{t('testsNone')}</Empty>}</>;
}

/* Ten questions a day from the subjects of the student; the same ten all day */
export function DailyPage() {
  const c = curClass(), l = lang(), k = dayKey(), ld = useLoad(async () => { const chs = c ? mySubjects(c).flatMap((s) => readyChapters(c, s.id, l)).map((x) => x.id) : [], p = chs.length ? await pool(c, chs, l) : []; const d = (U.daily || {})[k + l + c]; const old = d && d.map((id) => p.find((q) => q.id === id)).filter(Boolean); if (old && old.length) return old; const s = choose(p, 10, hash(k + c)); U.daily = { [k + l + c]: s.map((q) => q.id) }; saveUser(true); return s; }, [c, l]);
  if (!c) return <PracticeHome route={{ arg: '' }} />; if (ld.wait) return <Wait />; if (!ld.d || !ld.d.length) return <Empty h={t('noneYet')} act={<Go to={'c' + c}>{t('allSubjects')}</Go>}>{t('testsNone')}</Empty>;
  return <Run list={ld.d} title={t('dailyTitle') + ', ' + fmtDate(Date.now())} back={() => go('practice')} onEnd={(ok) => { log('x0', 0); U.days[k].dq = ok + 1; saveUser(); }} />;
}

export function MistakesPage() {
  const c = curClass(), l = lang(), [f, setF] = useState(''), [run, setRun] = useState(null), [ask, box] = useAsk(), keys = openMistakes(c, l), chs = [...new Set(keys.map((k) => k.split(':')[0]))].filter((x) => chapter(x)), ld = useLoad(() => pool(c, chs, l), [chs.join(), l]), done = Object.keys(U.mis).filter((k) => U.mis[k].done && k.startsWith(c + '-')).length;
  if (run) return <Run list={run} title={t('misTitle')} back={() => setRun(null)} />; if (ld.wait) return <Wait />;
  const list = (ld.d || []).filter((q) => keys.includes(q.id) && (!f || q.ch === f)).sort((a, b) => U.mis[b.id].n - U.mis[a.id].n || U.mis[b.id].d - U.mis[a.id].d);
  return <><Crumb items={[[t('navPractice'), 'practice'], [t('misTitle'), null]]} /><Head note={t('misNote', { n: done })}>{t('misTitle')}</Head>{list.length ? <><div class="row wrap">{chs.length > 1 ? <Tabs label={t('chapter')} v={f} on={setF} items={[['', t('all')]].concat(chs.map((x) => [x, chapterName(x)]))} /> : null}<span class="grow" /><Btn onClick={() => setRun(shuffle(list).slice(0, 15))}>{t('misPractise', { n: Math.min(15, list.length) })}</Btn></div>
    <ul class="mis">{list.map((q) => { const m = U.mis[q.id], o = options(q); return <li key={q.id} lang={qLang(q.id)}><p><Rich s={q.q || q.as} /></p>{q.y === 'ar' ? <p class="soft">{t('arR')}: {q.rs}</p> : null}<p class="r">{m.p >= 0 ? <><Icon n="cross" s={17} />{t('youChose')} <Rich s={o[m.p]} /></> : <><Icon n="minus" s={17} />{t('leftOpen')}</>}</p><p class="g"><Icon n="check" s={17} /><Rich s={o[q.a]} /></p><details><summary>{t('explanation')}</summary><p><Rich s={q.ex} /></p><small>{sourceLine(q)}</small></details><p class="soft small">{t('misTimes', { n: m.n })}, {fmtDate(m.d * 86400000, { day: 'numeric', month: 'short' })}. {t('misNeed', { n: Math.max(1, 2 - (m.s || 0)) })} <button type="button" class="lnk" onClick={() => ask(t('misRemove'), t('misRemoveText'), t('remove'), () => { U.mis[q.id].done = 1; saveUser(); })}>{t('remove')}</button></p></li>; })}</ul></> : <Empty icon="check" h={t('misNone')} act={<Go to="practice">{t('navPractice')}</Go>}>{t('misNoneText')}</Empty>}{box}</>;
}
