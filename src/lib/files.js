/* PDF, audio and image files that an administrator adds. They stay in the browser's database on this device. */
const NAME = 'syllabus-files'; let dbp = null; const mem = new Map();
function db() { return (dbp = dbp || new Promise((ok, no) => { try { const r = indexedDB.open(NAME, 1); r.onupgradeneeded = () => r.result.createObjectStore('f'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); } catch (e) { no(e); } })); }
function run(mode, f) { return db().then((d) => new Promise((ok, no) => { const tx = d.transaction('f', mode), q = f(tx.objectStore('f')); tx.oncomplete = () => ok(q && q.result); tx.onerror = () => no(tx.error); tx.onabort = () => no(tx.error); })); }
export const putFile = (k, blob) => run('readwrite', (s) => s.put(blob, k)).catch(() => { mem.set(k, blob); });
export const getFile = (k) => run('readonly', (s) => s.get(k)).then((v) => v || mem.get(k) || null).catch(() => mem.get(k) || null);
export const delFile = (k) => { mem.delete(k); return run('readwrite', (s) => s.delete(k)).catch(() => {}); };
