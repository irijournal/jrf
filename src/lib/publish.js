/* Content that an administrator has published. The file data/content.json lies beside the page; when it is newer than
   what the device holds, it replaces the edits of a device that is not used for administration. */
import { O, D, replaceOver, ls } from './store.js';
export async function boot() {
  if (globalThis.__SINGLE || !/^https?:$/.test(location.protocol)) return;
  try { const c = new AbortController(), id = setTimeout(() => c.abort(), 2500), r = await fetch('data/content.json', { cache: 'no-cache', signal: c.signal }); clearTimeout(id); if (!r.ok) return; const j = await r.json(); if (j && j.app === 'syllabus-content' && j.at && j.at !== ls.get('syllabus-v1-pub') && !(D.admin && O.dirty)) { ls.set('syllabus-v1-pub', j.at); replaceOver(j.content); } } catch (e) { /* offline or no package */ }
}
