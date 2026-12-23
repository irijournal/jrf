/* The two interface languages have dictionaries of their own. An examination keeps the language in which it was
   started, so a view can fix the language with withLang(). */
import hi from '../i18n/hi.js';
import en from '../i18n/en.js';
import { D, U, account, saveDevice } from './store.js';
const dict = { hi, en }; let fixed = null;
export const lang = () => fixed || D.lang;
export const other = () => (D.lang === 'hi' ? 'en' : 'hi');
export function fixLang(l) { fixed = l; }
export function setLang(l) { D.lang = l; const a = account(); if (a) a.medium = l; document.documentElement.lang = l; saveDevice(); }
export function t(key, v) { const s = dict[lang()][key]; if (s == null) return '[' + key + ']'; return typeof s === 'function' ? s(v || {}) : v ? s.replace(/\{(\w+)\}/g, (_, k) => (v[k] == null ? '' : v[k])) : s; }
export const pick = (o) => (o == null ? '' : typeof o === 'string' ? o : o[lang()] || '');
export const num = (n) => Number(n).toLocaleString('en-IN');
export const fmtDate = (d, o) => new Intl.DateTimeFormat(lang() === 'hi' ? 'hi-IN' : 'en-IN', o || { day: 'numeric', month: 'long', year: 'numeric' }).format(typeof d === 'number' ? new Date(d) : d);
export const list = (a) => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + (lang() === 'hi' ? ' और ' : ' and ') + a[a.length - 1]);
export const mins = (m) => t('mins', { n: m });
