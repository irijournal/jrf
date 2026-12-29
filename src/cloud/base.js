/* The storage of the base, for both ways of synchronising (engine.js, mirror.js). */
(function (J) {
  'use strict';
  var C = J.cloud = J.cloud || {};
  /* ---------- the base in this browser ----------
     One entry per record and one per base. Without this storage the engine still works, but joins without a base at every start. */
  C.baseStore = function () {
    var DB = 'ctrl-jrf-cloud', opened = null;
    function open() {
      if (!opened) opened = new Promise(function (ok, no) {
        if (!window.indexedDB) return no(new Error('no storage')); var q = indexedDB.open(DB, 1);
        q.onupgradeneeded = function () { q.result.createObjectStore('rows', { keyPath: ['g', 'id'] }); q.result.createObjectStore('meta', { keyPath: 'g' }); };
        q.onsuccess = function () { q.result.onversionchange = function () { q.result.close(); opened = null; }; ok(q.result); }; q.onerror = function () { no(q.error); }; q.onblocked = function () { no(new Error('blocked')); };
      }).catch(function (e) { opened = null; throw e; });
      return opened;
    }
    function range(g) { return IDBKeyRange.bound([g], [g, []]); }
    function work(mode, fn) { return open().then(function (db) { return new Promise(function (ok, no) { var t = db.transaction(['rows', 'meta'], mode), out = {}; t.oncomplete = function () { ok(out); }; t.onerror = t.onabort = function () { no(t.error || new Error('storage')); }; fn(t.objectStore('rows'), t.objectStore('meta'), out); }); }); }
    return {
      load: function (g) {
        return work('readonly', function (R, M, out) { var a = M.get(g), b = R.getAll(range(g)); a.onsuccess = function () { out.meta = a.result && a.result.m; }; b.onsuccess = function () { out.rows = {}; b.result.forEach(function (x) { out.rows[x.id] = [x.v, x.s, x.l]; }); }; });
      },
      save: function (g, meta, rows, whole) {
        return work('readwrite', function (R, M) { if (whole) R.delete(range(g)); for (var id in rows) { var r = rows[id]; if (r) R.put({ g: g, id: id, v: r[0], s: r[1], l: r[2] }); else if (!whole) R.delete([g, id]); } M.put({ g: g, m: JSON.parse(JSON.stringify(meta)) }); });
      },
      drop: function (g) { return work('readwrite', function (R, M) { R.delete(range(g)); M.delete(g); }).catch(function () {}); },
      /* bases that no window has used for thirty days */
      tidy: function (now, keep) { return work('readonly', function (R, M, out) { var q = M.getAll(); q.onsuccess = function () { out.old = q.result.filter(function (x) { return x.g !== keep && now - (x.m.at || 0) > 30 * 86400000; }).map(function (x) { return x.g; }); }; }).then(function (r) { return work('readwrite', function (R, M) { r.old.forEach(function (g) { R.delete(range(g)); M.delete(g); }); }); }).catch(function () {}); }
    };
  };
})(window.JRF);
