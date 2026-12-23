/* Addresses hold only letters, digits and hyphens: c10 class, c10-his subject, c10-his-1 chapter, c10-his-1-read-s2 mode with a part. */
export const MODES = ['explore', 'read', 'watch', 'revise', 'practise', 'test'];
const PAGES = ['explore', 'practice', 'tests', 'progress', 'attempts', 'mistakes', 'saved', 'planner', 'search', 'prefs', 'help', 'about', 'privacy', 'terms', 'contact', 'signin', 'register', 'exam', 'start', 'result', 'admin', 'daily'];
export function parse(hash) {
  const s = (hash || '').replace(/^#/, ''); if (!s || s === 'home') return { page: 'home', path: '' };
  const m = /^c(9|10|11|12)(?:-([a-z]+)(?:-([a-z]?\d+)(?:-([a-z]+)(?:-(.+))?)?)?)?$/.exec(s);
  if (m) return { page: m[3] ? (m[4] ? m[4] : 'chapter') : m[2] ? 'subject' : 'class', cls: +m[1], sub: m[2] || '', cid: m[3] ? m[1] + '-' + m[2] + '-' + m[3] : '', no: m[3] || '', arg: m[5] || '', path: s, chapter: !!m[3] };
  const i = s.indexOf('-'), p = i < 0 ? s : s.slice(0, i); if (PAGES.includes(p)) return { page: p, arg: i < 0 ? '' : s.slice(i + 1), path: s };
  return { page: 'missing', path: s };
}
export const go = (path) => { if (location.hash === '#' + path) window.dispatchEvent(new HashChangeEvent('hashchange')); else location.hash = '#' + path; };
export const replace = (path) => { history.replaceState(null, '', '#' + path); window.dispatchEvent(new HashChangeEvent('hashchange')); };
export const href = (path) => '#' + path;
export const chPath = (cid, mode, arg) => 'c' + cid + (mode ? '-' + mode : '') + (arg ? '-' + arg : '');
