/* First page: choice of class for a new visitor, dashboard for a returning student */
import { Head, H2, Go, Icon, Line, t, lang, cls, useLoad } from '../ui/kit.jsx';
import { Ask } from '../ui/ask.jsx';
import { SubjectCard, chapterName, chapterFull } from '../ui/cards.jsx';
import { CLASSES, curClass, subjects, readyChapters, mySubjects, chapter, load } from '../lib/content.js';
import { U, account, saveUser, saveDevice } from '../lib/store.js';
import { nextStep, classProgress, dueCards, openMistakes, weakChapters, chapterProgress } from '../lib/progress.js';
import { chPath, go } from '../lib/router.js';
import { dayKey, pct } from '../lib/util.js';
import { fmtDate } from '../lib/i18n.js';

export function enter(c) { const a = account(); U.cls = c; if (a && a.cls !== c) { a.cls = c; a.subs = null; saveDevice(); } saveUser(); go('c' + c); }

/* A real question from the bank of the shown language, so the first page already does what the platform does */
export function Landing() {
  const l = lang(), demo = useLoad(() => load('10-his-1', l), [l]), q = demo.d && demo.d.q.find((x) => x.show) || (demo.d && demo.d.q[0]);
  return <div class="land">
    <section class="hero"><h1 class="hd xl"><span>{t('heroTitle')}</span></h1><p class="lead">{t('heroText')}</p>
      <div class="hang" role="list">{CLASSES.map((c) => { const n = readyChapters(c).length; return <button key={c} type="button" role="listitem" onClick={() => enter(c)} aria-label={t('classN', { n: c }) + '. ' + t('classLine' + c)}><b class="dg">{c}</b><span class="cl"><strong>{t('classN', { n: c })}</strong><span>{t('classLine' + c)}</span><small>{subjects(c).length ? t('landCount', { s: subjects(c).length, r: n }) : ''}</small></span></button>; })}</div>
    </section>
    <section class="three"><a href="#explore"><Icon n="map" s={26} /><h3>{t('landExplore')}</h3><p>{t('landExploreText')}</p></a><a href="#practice"><Icon n="pencil" s={26} /><h3>{t('landPractise')}</h3><p>{t('landPractiseText')}</p></a><a href="#tests"><Icon n="test" s={26} /><h3>{t('landTest')}</h3><p>{t('landTestText')}</p></a></section>
    <section class="split"><div><H2>{t('howTitle')}</H2><ol class="how">{[1, 2, 3, 4].map((i) => <li key={i}><b>{t('how' + i)}</b><span>{t('how' + i + 't')}</span></li>)}</ol></div>
      <div class="demo"><h2 class="h3">{t('demoTitle')}</h2>{q ? <Ask q={q} mode="practice" plain /> : null}<p class="soft">{t('demoFrom')}</p></div></section>
    <section class="twolang"><H2>{t('bothTitle')}</H2><p>{t('bothText')}</p></section>
  </div>;
}

export function StepRow({ s, first }) {
  const c = s.cid && chapter(s.cid);
  const x = s.kind === 'go' ? [t('stepGo'), chapterName(s.cid), chapterFull(s.cid) + ', ' + t('stepMode_' + s.mode), chPath(s.cid, s.mode), t('continue')]
    : s.kind === 'start' ? [t('stepStart'), chapterName(s.cid), chapterFull(s.cid), chPath(s.cid), t('chapterOpen')]
      : s.kind === 'cards' ? [t('stepCards'), t('stepCardsN', { n: s.n }), t('stepCardsText'), 'practice-cards', t('revise')]
        : s.kind === 'weak' ? [t('stepWeak'), t('stepWeakText', { c: chapterName(s.cid) }), t('stepWeakAcc', { n: s.acc }), chPath(s.cid, 'revise'), t('revise')]
          : [t('stepMis'), t('stepMisN', { n: s.n }), t('stepMisText'), 'mistakes', t('open')];
  return <li class={cls('step', first && 'first')}><div><small>{x[0]}</small><b>{x[1]}</b><span>{x[2]}</span>{first && s.cid && c ? <Line f={chapterProgress(s.cid).f} label={x[1]} /> : null}</div><Go to={x[3]} c={first ? '' : 'line'}>{x[4]}</Go></li>;
}

export function Dashboard() {
  const c = curClass(), a = account(), p = classProgress(c), steps = nextStep(c).slice(0, 3), subs = mySubjects(c), today = U.days[dayKey()] || {}, goal = U.plan.goal || 20, res = U.att.filter((x) => x.cls === c).slice(-3).reverse(), weak = weakChapters(c).slice(0, 3), due = dueCards(c).length, mis = openMistakes(c).length;
  const saved = Object.values(U.saved).length;
  return <>
    <Head p={p.f} note={p.ready ? t('dashNote', { a: p.done, b: p.ready, c: p.all }) : t('dashNone')}>{a ? t('hello', { n: a.name.split(' ')[0] }) : t('classN', { n: c })}</Head>
    {steps.length ? <section><H2>{t('nextTitle')}</H2><ul class="steps">{steps.map((s, i) => <StepRow key={s.kind + s.cid} s={s} first={!i} />)}</ul></section> : null}
    <section><H2 more={<a href={'#c' + c}>{t('allSubjects')}</a>}>{t('mySubjects')}</H2><div class="grid">{subs.map((s) => <SubjectCard key={s.id} cls={c} s={s} />)}</div></section>
    <section class="split"><div><H2>{t('today')}</H2><ul class="lines">
      <li><Icon n="pencil" /><span>{t('todayGoal', { a: today.q || 0, b: goal })}</span><Line f={Math.min(1, (today.q || 0) / goal)} label={t('todayGoalShort')} /></li>
      <li><Icon n="check" /><span>{U.days[dayKey()] && U.days[dayKey()].dq ? t('dailyDone') : t('dailyOpen')}</span><a href="#daily">{U.days[dayKey()] && U.days[dayKey()].dq ? t('again') : t('start')}</a></li>
      <li><Icon n="cards" /><span>{t('cardsDue', { n: due })}</span>{due ? <a href="#practice-cards">{t('revise')}</a> : null}</li>
      <li><Icon n="note" /><span>{t('misOpen', { n: mis })}</span>{mis ? <a href="#mistakes">{t('open')}</a> : null}</li>
      <li><Icon n="bookmark" /><span>{t('savedN', { n: saved })}</span>{saved ? <a href="#saved">{t('open')}</a> : null}</li></ul></div>
      <div><H2 more={res.length ? <a href="#attempts">{t('allResults')}</a> : null}>{t('recentResults')}</H2>{res.length ? <ul class="lines">{res.map((r) => <li key={r.id}><b class="sc">{pct(Math.max(0, r.score), r.max)}%</b><span>{r.title}<small>{fmtDate(r.at)}</small></span><a href={'#result-' + r.id}>{t('see')}</a></li>)}</ul> : <p class="soft">{t('noResults')} <a href="#tests">{t('testPick')}</a></p>}
        {weak.length ? <><h3 class="mt">{t('weakAreas')}</h3><ul class="lines">{weak.map((w) => <li key={w.cid}><Icon n="flag" /><span>{chapterName(w.cid)}<small>{t('accN', { n: w.acc })}</small></span><a href={'#' + chPath(w.cid, 'practise')}>{t('practise')}</a></li>)}</ul></> : null}</div></section>
  </>;
}
export const Home = () => (curClass() ? <Dashboard /> : <Landing />);
