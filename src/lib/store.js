/* Everything a student does is kept on the device and written at once.
   Three kinds of record: the device (language, accounts, edited content), one record for each student, and the
   examination in progress, which has a key of its own because it is written after every action. */
import { uid, dayKey, dayNum } from './util.js';

const MAIN = 'syllabus-v1', OVER = 'syllabus-v1-content', USER = (id) => 'syllabus-v1-u-' + id, LIVE = (id) => 'syllabus-v1-live-' + id;
const mem = {}; let full = false;
export const ls = {
  get(k) { try { const v = localStorage.getItem(k); return v == null ? (k in mem ? mem[k] : null) : v; } catch (e) { return k in mem ? mem[k] : null; } },
  set(k, v) { try { localStorage.setItem(k, v); full = false; return true; } catch (e) { mem[k] = v; full = true; return false; } },
  del(k) { delete mem[k]; try { localStorage.removeItem(k); } catch (e) { /* private mode */ } }
};
export const storageFull = () => full;
const read = (k) => { try { return JSON.parse(ls.get(k)); } catch (e) { return null; } };

const freshDevice = () => ({ v: 1, lang: 'hi', users: [], cur: 'guest', size: 0, motion: 1, admin: null });
export const freshUser = (cls = 0) => ({ v: 1, cls, prog: {}, att: [], q: {}, mis: {}, cards: {}, saved: {}, notes: {}, days: {}, plan: { goal: 20, items: {} }, last: null });
export const freshOver = () => ({ v: 1, syl: { hide: {}, add: [], name: {}, streams: {} }, ch: { hi: {}, en: {} }, q: { hi: {}, en: {} }, exams: [], docs: [], set: {} });

const join = (base, got) => { const o = { ...base, ...(got || {}) }; for (const k in base) if (base[k] && typeof base[k] === 'object' && !Array.isArray(base[k])) o[k] = { ...base[k], ...((got || {})[k] || {}) }; return o; };
export const D = join(freshDevice(), read(MAIN));
export let O = join(freshOver(), read(OVER));
export let U = null;

const subs = new Set();
export const onChange = (f) => { subs.add(f); return () => subs.delete(f); };
export const bump = () => subs.forEach((f) => f());

export const saveDevice = () => { ls.set(MAIN, JSON.stringify(D)); bump(); };
export const saveUser = (quiet) => { ls.set(USER(D.cur), JSON.stringify(U)); if (!quiet) bump(); };
export const saveOver = () => { ls.set(OVER, JSON.stringify(O)); O.rev = (O.rev || 0) + 1; bump(); };
export const replaceOver = (o) => { O = join(freshOver(), o); saveOver(); };

export function openUser(id) {
  D.cur = id; const acc = D.users.find((u) => u.id === id); U = join(freshUser(acc ? acc.cls : 0), read(USER(id)));
  if (acc && acc.cls && !U.cls) U.cls = acc.cls; ls.set(MAIN, JSON.stringify(D));
}
openUser(D.users.some((u) => u.id === D.cur) ? D.cur : 'guest');
export const account = () => D.users.find((u) => u.id === D.cur) || null;
export const peek = (id) => join(freshUser(), read(USER(id)));

/* ---------- accounts on this device ---------- */
async function derive(pass, salt) {
  if (!(window.crypto && crypto.subtle)) { let h = salt + pass; for (let i = 0; i < 2000; i++) h = String([...h].reduce((a, c) => (Math.imul(a, 33) ^ c.charCodeAt(0)) >>> 0, 5381)) + salt; return 'x' + h; }
  const te = new TextEncoder(), key = await crypto.subtle.importKey('raw', te.encode(pass), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: te.encode(salt), iterations: 120000, hash: 'SHA-256' }, key, 256);
  return [...new Uint8Array(bits)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
export async function register({ name, login, pass, cls, stream, subs: subj, medium }) {
  if (D.users.some((u) => u.login === login)) return { err: 'taken' };
  const salt = uid('s'), id = uid('u'), guest = peek('guest'), used = Object.keys(guest.prog).length || guest.att.length || Object.keys(guest.q).length;
  D.users.push({ id, name, login, salt, pass: await derive(pass, salt), cls, stream: stream || '', subs: subj || null, medium, at: dayKey() });
  /* what a guest of the same class has done moves into the new account */
  if (used && guest.cls === cls) { ls.set(USER(id), JSON.stringify(guest)); ls.del(USER('guest')); }
  openUser(id); U.cls = cls; saveUser(true); saveDevice(); return { ok: id };
}
export async function signIn(login, pass) { const u = D.users.find((x) => x.login === login); if (!u || (await derive(pass, u.salt)) !== u.pass) return { err: 'wrong' }; openUser(u.id); saveDevice(); return { ok: u.id }; }
export function signOut() { openUser('guest'); saveDevice(); }
export async function changePass(id, pass) { const u = D.users.find((x) => x.id === id); u.salt = uid('s'); u.pass = await derive(pass, u.salt); saveDevice(); }
export function removeUser(id) { D.users = D.users.filter((u) => u.id !== id); ls.del(USER(id)); ls.del(LIVE(id)); if (D.cur === id) openUser('guest'); saveDevice(); }
export async function setAdmin(pass) { const salt = uid('a'); D.admin = { salt, pass: await derive(pass, salt) }; saveDevice(); }
export async function checkAdmin(pass) { return !!D.admin && (await derive(pass, D.admin.salt)) === D.admin.pass; }

/* ---------- the examination in progress ---------- */
export const live = () => read(LIVE(D.cur));
export const saveLive = (a) => { if (a) ls.set(LIVE(D.cur), JSON.stringify(a)); else ls.del(LIVE(D.cur)); };

/* ---------- what happened on a day ---------- */
export function log(kind, n = 1, quiet = true) { const k = dayKey(), d = (U.days[k] = U.days[k] || {}); d[kind] = (d[kind] || 0) + n; saveUser(quiet); }
export function prog(cid) { const p = (U.prog[cid] = U.prog[cid] || {}); ['r', 'x', 'w'].forEach((k) => { p[k] = p[k] || {}; }); return p; }
export function touch(cid, path) { prog(cid).at = Date.now(); U.last = { cid, path, at: Date.now() }; saveUser(true); }

/* One answer, from practice or from an examination */
export function answer(q, picked, ok, sec) {
  const r = U.q[q.id] || [0, 0, 0, 0]; r[0]++; if (ok) r[1]++; r[2] = dayNum(); r[3] = ok ? 1 : 0; U.q[q.id] = r;
  const m = U.mis[q.id]; if (!ok) U.mis[q.id] = { n: (m ? m.n : 0) + 1, d: dayNum(), p: picked, s: 0 }; else if (m) { m.s = (m.s || 0) + 1; m.d = dayNum(); if (m.s >= 2) m.done = 1; }
  if (!ok && U.mis[q.id].done) delete U.mis[q.id].done;
  const k = dayKey(), d = (U.days[k] = U.days[k] || {}); d.q = (d.q || 0) + 1; if (ok) d.ok = (d.ok || 0) + 1; if (sec) d.s = (d.s || 0) + Math.min(300, Math.round(sec));
}

export const exportAll = () => ({ app: 'syllabus', v: 1, at: new Date().toISOString(), device: D, content: O, users: Object.fromEntries(D.users.map((u) => u.id).concat('guest').map((id) => [id, peek(id)])) });
export function importAll(o) {
  if (!o || o.app !== 'syllabus' || !o.device || !o.users) throw new Error('format');
  Object.keys(o.users).forEach((id) => ls.set(USER(id), JSON.stringify(o.users[id]))); Object.assign(D, freshDevice(), o.device); if (o.content) { O = join(freshOver(), o.content); ls.set(OVER, JSON.stringify(O)); } openUser(D.users.some((u) => u.id === D.cur) ? D.cur : 'guest'); saveDevice();
}
