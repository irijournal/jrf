/* Class, subject and chapter pages */
import { Head, H2, Crumb, Go, Btn, Icon, Line, Empty, Note, Rich, useLoad, Wait, t, pick, lang, cls } from '../ui/kit.jsx';
import { SubjectCard, ChapterRow, resources } from '../ui/cards.jsx';
import { GROUPS, SUBJECTS, STREAMS, books, chapter, chapters, load, meta, mySubjects, subjects, ready, anyTitle, titleOf, oneLang, curClass } from '../lib/content.js';
import { classProgress, subjectProgress, chapterProgress } from '../lib/progress.js';
import { U, saveUser, touch } from '../lib/store.js';
import { setLang } from '../lib/i18n.js';
import { chPath } from '../lib/router.js';
import { useEffect } from 'preact/hooks';

export const crumbs = (c, extra) => [[t('classN', { n: c.cls }), 'c' + c.cls], [pick(SUBJECTS[c.sub].t), `c${c.cls}-${c.sub}`], [t('chapterN', { n: c.no }), extra ? chPath(c.id) : null]].concat(extra ? [[extra, null]] : []);

export function ClassPage({ route }) {
  const c = route.cls, mine = mySubjects(c), all = subjects(c), rest = all.filter((s) => !mine.some((x) => x.id === s.id)), p = classProgress(c);
  const groups = Object.keys(GROUPS).map((g) => [g, mine.filter((s) => s.g === g)]).filter((x) => x[1].length), st = (U.stream || {})[c];
  return <><Head p={p.f} note={t('classNote', { s: mine.length, r: p.ready, c: p.all })}>{t('classN', { n: c })}</Head>
    {c > 10 ? <div class="row wrap"><span class="soft">{t('stream')}</span>{Object.keys(STREAMS).map((k) => <button key={k} type="button" class={cls('chip', st === k && 'on')} aria-pressed={st === k} onClick={() => { U.stream = { ...(U.stream || {}), [c]: st === k ? '' : k }; saveUser(); }}>{pick(STREAMS[k].t)}</button>)}</div> : null}
    {groups.map(([g, l]) => <section key={g}><H2>{pick(GROUPS[g])}</H2><div class="grid">{l.map((s) => <SubjectCard key={s.id} cls={c} s={s} />)}</div></section>)}
    {rest.length ? <section><H2>{t('otherSubjects')}</H2><div class="grid">{rest.map((s) => <SubjectCard key={s.id} cls={c} s={s} />)}</div></section> : null}
    {c === 9 ? <Note>{t('nine')}</Note> : null}</>;
}

export function SubjectPage({ route }) {
  const { cls: c, sub } = route, s = SUBJECTS[sub], bs = books(c, sub), p = subjectProgress(c, sub), l = lang();
  if (!s || !bs.length) return <Empty h={t('notFound')} act={<Go to={'c' + c}>{t('allSubjects')}</Go>}>{t('notFoundText')}</Empty>;
  return <><Crumb items={[[t('classN', { n: c }), 'c' + c], [pick(s.t), null]]} /><Head p={p.f} note={p.ready ? t('subNote', { a: p.done, r: p.ready, c: p.all }) : t('subNone', { c: p.all })}>{pick(s.t)}</Head>
    {bs.map((b) => { const list = chapters(c, sub).filter((x) => x.book === b.id), name = b.t[l] || b.t[l === 'hi' ? 'en' : 'hi']; return <section key={b.id}><H2 more={<span class="soft">{b.year ? t('bookYear', { y: b.year }) : t('chaptersN', { n: list.length })}</span>}><span lang={b.t[l] ? (b.one || l) : l === 'hi' ? 'en' : 'hi'}>{name}</span></H2><div class="chlist">{list.map((x) => <ChapterRow key={x.id} c={x} />)}</div></section>; })}
    <p class="soft">{t('listNote')}</p></>;
}

/* The chapter is not ready in this language */
export function NotReady({ c }) {
  const l = lang(), o = l === 'hi' ? 'en' : 'hi', other = ready(c.id, o), next = subjects(c.cls).flatMap((s) => chapters(c.cls, s.id)).find((x) => ready(x.id, l));
  return <><Crumb items={crumbs(c)} /><Head>{anyTitle(c)}</Head><Empty icon="read" h={other ? t('noLang') : t('noChapter')} act={<>{other ? <Btn onClick={() => setLang(o)}>{t('openOther')}</Btn> : null}{next ? <Go to={chPath(next.id)} c="line">{t('openReady', { c: anyTitle(next) })}</Go> : null}</>}>{other ? t('noLangText') : t('noChapterText')}</Empty></>;
}

const MODES = [['explore', 'explore'], ['read', 'read'], ['watch', 'watch'], ['revise', 'cards'], ['practise', 'pencil'], ['test', 'test']];
export function ChapterPage({ route }) {
  const c = chapter(route.cid), l = lang(), r = useLoad(() => load(route.cid, l), [route.cid, l]);
  useEffect(() => { if (c && ready(c.id, l)) touch(c.id, chPath(c.id)); }, [route.cid]);
  if (!c || c.off) return <Empty h={t('notFound')} act={<Go to={curClass() ? 'c' + curClass() : 'home'}>{t('allSubjects')}</Go>}>{t('notFoundText')}</Empty>;
  if (!ready(c.id, l)) return <NotReady c={c} />;
  if (r.wait) return <Wait />;
  const d = r.d, m = meta(c.id, l), p = chapterProgress(c.id, l), have = resources(c.id, l), by = Object.fromEntries(p.parts.map((x) => [x.id, x])), nxt = ['read', 'explore', 'revise', 'practise', 'test'].find((x) => by[x] && by[x].f < 1);
  const text = { explore: m.m.map((x) => x[2]).slice(0, 3).join(', '), read: t('cRead', { n: m.s.length }), watch: t('cWatch', { n: m.w }), revise: t('cRevise', { n: m.c }), practise: t('cPractise', { n: m.q }), test: t('cTest') };
  const one = oneLang(c);
  return <><Crumb items={crumbs(c)} /><Head p={p.f} lang={one || l}>{titleOf(c, l) || anyTitle(c)}</Head>
    <p class="lead" lang={one || l}><Rich s={d.intro || m.line} /></p>
    <p class="facts"><span><Icon n="clock" s={18} />{t('minutes', { n: m.min })}</span><span><Icon n="check" s={18} />{t('actDone', { p: Math.round(p.f * 100), a: p.done, b: p.all })}</span>{d.src && d.src.pages ? <span><Icon n="read" s={18} />{t('bookPages', { p: d.src.pages })}</span> : null}</p>
    {nxt ? <div class="nextbar"><span>{p.f > 0 ? t('nextIn') : t('beginWith')} <b>{t('m_' + nxt)}</b></span><Go to={chPath(c.id, nxt)}>{p.f > 0 ? t('continue') : t('start')}</Go></div> : <div class="nextbar done"><span>{t('allDone')}</span><Go to={chPath(c.id, 'test')} c="line">{t('testAgain')}</Go></div>}
    <div class="six">{MODES.map(([id, ic]) => { const on = have.includes(id) || id === 'watch', x = by[id]; return on ? <a key={id} class="card mode" href={'#' + chPath(c.id, id)}><Icon n={ic} s={26} /><h3>{t('m_' + id)}</h3><p>{id === 'watch' && !m.w ? t('cListen') : text[id]}</p>{x ? <><Line f={x.f} label={t('m_' + id)} /><small>{id === 'test' ? (x.f ? t('attempted') : t('notAttempted')) : t('ofN', { a: x.a, b: x.b })}</small></> : null}</a> : <div key={id} class="card mode off"><Icon n={ic} s={26} /><h3>{t('m_' + id)}</h3><p>{t('modeSoon')}</p></div>; })}</div>
    {d.goals ? <section class="split"><div><H2>{t('goals')}</H2><ul class="ticks" lang={one || l}>{d.goals.map((x, i) => <li key={i}><Rich s={x} /></li>)}</ul></div>{d.src ? <div><H2>{t('sourceTitle')}</H2><p>{d.plain ? t('sourcePlain', { b: d.src.book }) : t('sourceText', { b: d.src.book, e: d.src.ed, p: d.src.pages })}</p>{d.src.url ? <p><a href={d.src.url} target="_blank" rel="noopener">{t('sourceLink')}</a></p> : null}<p class="soft">{t(d.st === 'approved' ? 'sourceApproved' : 'sourceChecked')}</p></div> : null}</section> : null}
    <Around c={c} /></>;
}
export function Around({ c }) { const l = chapters(c.cls, c.sub), i = l.findIndex((x) => x.id === c.id), a = l[i - 1], b = l[i + 1]; return <nav class="around" aria-label={t('aroundLabel')}>{a ? <a href={'#' + chPath(a.id)}><Icon n="left" s={18} /><span><small>{t('chapterN', { n: a.no })}</small>{anyTitle(a)}</span></a> : <span />}{b ? <a class="r" href={'#' + chPath(b.id)}><span><small>{t('chapterN', { n: b.no })}</small>{anyTitle(b)}</span><Icon n="right" s={18} /></a> : <span />}</nav>; }
