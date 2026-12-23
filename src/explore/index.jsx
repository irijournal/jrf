/* The interactive page of a chapter, one module, and the collection for a whole class */
import { useState } from 'preact/hooks';
import { Head, H2, Crumb, Go, Empty, Icon, Btn, Rich, t, lang, cls, toast } from '../ui/kit.jsx';
import { withChapter } from '../views/learn.jsx';
import { crumbs } from '../views/course.jsx';
import { chapterFull } from '../ui/cards.jsx';
import { chPath } from '../lib/router.js';
import { U, prog, saveUser, log } from '../lib/store.js';
import { markPart } from '../lib/progress.js';
import { curClass, readyChapters, meta, anyTitle } from '../lib/content.js';
import { Timeline } from './timeline.jsx';
import { MapX } from './mapx.jsx';
import { Concept } from './concept.jsx';
import { Compare } from './compare.jsx';
import { Diagram } from './diagram.jsx';
import { Source, Archive } from './source.jsx';
import { Process } from './process.jsx';
import { Graph } from './graph.jsx';
import { LabX } from './lab.jsx';

export const KIND = { timeline: Timeline, map: MapX, concept: Concept, compare: Compare, diagram: Diagram, source: Source, archive: Archive, process: Process, graph: Graph, lab: LabX };
export const ICON = { timeline: 'timeline', map: 'map', concept: 'concept', compare: 'compare', diagram: 'diagram', source: 'source', archive: 'archive', process: 'process', graph: 'graph', lab: 'lab' };

export const ExplorePage = withChapter(({ c, d, route, l }) => {
  const [id, ...rest] = (route.arg || '').split('-'), m = d.explore.find((x) => x.id === id), p = prog(c.id), n = d.explore.filter((x) => p.x[x.id]).length;
  if (!d.explore.length) return <><Crumb items={crumbs(c, t('m_explore'))} /><Empty h={t('modeSoon')} act={<Go to={chPath(c.id)}>{t('back')}</Go>}>{t('noChapterText')}</Empty></>;
  if (!m) return <><Crumb items={crumbs(c, t('m_explore'))} /><Head p={n / d.explore.length} note={t('exploreNote')}>{t('m_explore')}</Head><div class="mods">{d.explore.map((x) => <a key={x.id} class="mod" href={'#' + chPath(c.id, 'explore', x.id)}><Icon n={ICON[x.kind]} s={28} /><span class="tx"><small>{t('k_' + x.kind)}</small><b lang={l}><Rich s={x.t} /></b><span lang={l}><Rich s={x.d} /></span></span>{p.x[x.id] ? <span class="okk"><Icon n="check" s={18} />{t('doneShort')}</span> : null}</a>)}</div></>;
  const K = KIND[m.kind], i = d.explore.indexOf(m), nx = d.explore[i + 1];
  const done = () => { if (!prog(c.id).x[m.id]) { markPart(c.id, 'x', m.id); log('explore'); saveUser(); toast(t('modDone')); } };
  return <div class="modp"><Crumb items={[...crumbs(c, m.t).slice(0, -1), [t('m_explore'), chPath(c.id, 'explore')], [m.t, null]]} /><header class="top"><h1 class="hd" lang={l}><span>{m.t}</span></h1><p class="lead" lang={l}><Rich s={m.d} /></p></header><K key={m.id + l + (rest[0] || '')} m={m} l={l} done={done} cid={c.id} start={rest[0]} />
    <div class="row endrow"><Go c="line" to={chPath(c.id, 'explore')}>{t('allModules')}</Go><span class="grow" />{p.x[m.id] ? <span class="okk"><Icon n="check" s={18} />{t('doneShort')}</span> : <Btn c="line" onClick={done}>{t('markDone')}</Btn>}{nx ? <Go to={chPath(c.id, 'explore', nx.id)}>{nx.t}</Go> : <Go to={chPath(c.id, 'practise')}>{t('m_practise')}</Go>}</div></div>;
});

export function ExploreAll() {
  const c = curClass(), l = lang(), [k, set] = useState(''), chs = (c ? [c] : [9, 10, 11, 12]).flatMap((x) => readyChapters(x)), all = chs.flatMap((ch) => meta(ch.id, l).m.map((m) => ({ ch, m }))), kinds = [...new Set(all.map((x) => x.m[1]))], list = k ? all.filter((x) => x.m[1] === k) : all;
  return <><Head note={t('exploreAllNote')}>{t('navExplore')}</Head>{all.length ? <><div class="row wrap"><button type="button" class={cls('chip', !k && 'on')} aria-pressed={!k} onClick={() => set('')}>{t('all')}</button>{kinds.map((x) => <button key={x} type="button" class={cls('chip', k === x && 'on')} aria-pressed={k === x} onClick={() => set(x)}><Icon n={ICON[x]} s={17} />{t('k_' + x)}</button>)}</div>
    {chs.filter((ch) => list.some((x) => x.ch === ch)).map((ch) => <section key={ch.id}><H2 more={<a href={'#' + chPath(ch.id)}>{t('chapterOpen')}</a>}>{anyTitle(ch)}</H2><p class="soft">{c ? '' : t('classN', { n: ch.cls }) + ', '}{chapterFull(ch.id)}</p><div class="mods">{list.filter((x) => x.ch === ch).map(({ m }) => <a key={m[0]} class="mod" href={'#' + chPath(ch.id, 'explore', m[0])}><Icon n={ICON[m[1]]} s={28} /><span class="tx"><small>{t('k_' + m[1])}</small><b lang={l}><Rich s={m[2]} /></b><span lang={l}><Rich s={m[3]} /></span></span>{((U.prog[ch.id] || {}).x || {})[m[0]] ? <span class="okk"><Icon n="check" s={18} />{t('doneShort')}</span> : null}</a>)}</div></section>)}</> : <Empty h={t('noneYet')} act={<Go to={c ? 'c' + c : 'home'}>{t('allSubjects')}</Go>}>{t('exploreNone')}</Empty>}</>;
}
