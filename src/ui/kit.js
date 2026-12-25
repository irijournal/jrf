/* Interface toolkit: element builder, icons, formatting, dialogs, timer, small widgets. */
(function (J) {
  'use strict';
  var U = (J.UI = {});

  function h(tag, attrs) {
    var el = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      var v = attrs[k];
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'html') el.innerHTML = v;
      else if (k === 'text') el.textContent = v;
      else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), v);
      else if (k === 'style' && typeof v === 'object') { for (var p in v) { if (p.slice(0, 2) === '--') el.style.setProperty(p, v[p]); else el.style[p] = v[p]; } }
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (var i = 2; i < arguments.length; i++) add(el, arguments[i]);
    return el;
  }
  function add(el, c) {
    if (c == null || c === false || c === true) return;
    if (Array.isArray(c)) { c.forEach(function (x) { add(el, x); }); return; }
    if (typeof c === 'string' || typeof c === 'number') { el.appendChild(document.createTextNode(String(c))); return; }
    el.appendChild(c);
  }
  U.h = h; U.add = add;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  U.esc = esc;
  /* Light markup used in the content files: **term**, *title of a work* and [n] for a reference */
  U.md = function (s) {
    return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|[^*\w])\*([^*\n]+?)\*(?![*\w])/g, '$1<i>$2</i>').replace(/\n/g, '<br>');
  };
  U.mdEl = function (tag, s, attrs) { var e = h(tag, attrs); e.innerHTML = U.md(s); return e; };
  U.plain = function (s) { return String(s).replace(/\*\*(.+?)\*\*/g, '$1').replace(/(^|[^*\w])\*([^*\n]+?)\*(?![*\w])/g, '$1$2'); };
  /* "3 topics", "1 topic", "no topics" */
  U.n = function (n, one, many) { return (n ? n.toLocaleString('en-IN') : 'no') + ' ' + (n === 1 ? one : many || one + 's'); };
  U.num = function (n) { return Number(n || 0).toLocaleString('en-IN'); };
  U.mins = function (m) { m = Math.round(m); return m < 60 ? m + ' min' : Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + m % 60 + ' min' : ''); };
  U.list = function (a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]; };
  var MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], WD = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  U.date = function (s, o) { o = o || {}; var d = s instanceof Date ? s : J.date.parse(s); return (o.wd ? WD[d.getDay()] + ' ' : '') + d.getDate() + ' ' + (o.short ? MON[d.getMonth()].slice(0, 3) : MON[d.getMonth()]) + (o.y ? ' ' + d.getFullYear() : ''); };

  /* ---------- icons: one family, 24 px grid, 1.8 px stroke, round joins ---------- */
  var P = {
    home: '<path d="M4 11.2 12 4.5l8 6.7V19a1 1 0 0 1-1 1h-4.6v-5.4H9.6V20H5a1 1 0 0 1-1-1z"/>',
    book: '<path d="M12 6.3C10.3 5 7.8 4.5 4 4.5v13.7c3.8 0 6.3.5 8 1.8 1.7-1.3 4.2-1.8 8-1.8V4.5c-3.8 0-6.3.5-8 1.8z"/><path d="M12 6.3V20"/>',
    library: '<path d="M4.5 20V6M8.5 20V4M12.5 20V6"/><path d="m15.7 6.8 4.3 12.7"/><path d="M3 20h18"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".8"/>',
    repeat: '<path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.7"/><path d="M20 4.2v4.5h-4.5"/><path d="M20 12a8 8 0 0 1-13.7 5.6L4 15.3"/><path d="M4 19.8v-4.5h4.5"/>',
    grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1"/>',
    timer: '<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.5 1.7M9.5 3h5"/>',
    note: '<path d="M6 3.5h8.5L19 8v12.5H6z"/><path d="M14.5 3.5V8H19M9 12.5h7M9 16.2h5"/>',
    map: '<path d="M9 4.5 3.5 6.7v13L9 17.5l6 2.2 5.5-2.2v-13L15 6.7z"/><path d="M9 4.5v13M15 6.7v13"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.2V12l3.2 2"/>',
    crown: '<path d="M4 18.5 3 8l5 3.5L12 5l4 6.5L21 8l-1 10.5z"/>',
    chart: '<path d="M4 20h16M6.5 20v-7M12 20V5M17.5 20v-10"/>',
    sliders: '<path d="M4 7h9M17 7h3M4 12h3M11 12h9M4 17h11M19 17h1"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="17" r="2"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    x: '<path d="m6 6 12 12M18 6 6 18"/>',
    star: '<path d="m12 4 2.4 5 5.5.8-4 3.9.9 5.5L12 16.6l-4.8 2.6.9-5.5-4-3.9 5.5-.8z"/>',
    arrowR: '<path d="M5 12h14M13 6l6 6-6 6"/>', arrowL: '<path d="M19 12H5M11 6l-6 6 6 6"/>', arrowD: '<path d="M7 7l10 10M17 8.5V17H8.5"/>', up: '<path d="m6 14 6-6 6 6"/>', down: '<path d="m6 10 6 6 6-6"/>', chev: '<path d="m9 6 6 6-6 6"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
    eyeoff: '<path d="M4 4l16 16M9.9 5.9A9.7 9.7 0 0112 5.7c6 0 9.5 6.3 9.5 6.3a16 16 0 01-3.2 3.7M6.2 7.6C3.8 9.3 2.5 12 2.5 12S6 18.3 12 18.3a9.6 9.6 0 004.3-1M10 10.2a2.8 2.8 0 003.8 3.9"/>',
    list: '<path d="M8.5 6.5H20M8.5 12H20M8.5 17.5H20M4.2 6.5h.1M4.2 12h.1M4.2 17.5h.1"/>',
    layers: '<path d="m12 4 8.5 4.5L12 13 3.5 8.5z"/><path d="m3.5 13 8.5 4.5 8.5-4.5"/>',
    play: '<path d="M7.5 5v14l11-7z"/>', pause: '<path d="M8.5 5v14M15.5 5v14"/>', reset: '<path d="M4 12a8 8 0 1 0 2.7-6"/><path d="M4 4.5V9h4.5"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>',
    flag: '<path d="M5.5 21V4.5M5.5 5H18l-2.2 4L18 13H5.5"/>',
    lamp: '<path d="M9 17.5h6M10 20.5h4M12 3.5a6 6 0 0 0-3.8 10.6c.6.6.8 1.2.8 2h6c0-.8.2-1.4.8-2A6 6 0 0 0 12 3.5z"/>',
    scroll: '<path d="M7 4.5h11.5v10.3"/><path d="M7 4.5A2.5 2.5 0 0 0 4.5 7v1.5H9V7a2 2 0 0 0-2-2.5z"/><path d="M9 7v10.5a2.2 2.2 0 0 0 2.2 2.2h7.6A2.2 2.2 0 0 0 21 17.5v-1.2h-7.6v1.2a2.2 2.2 0 0 1-2.2 2.2"/><path d="M12 9h3.5M12 12h3.5"/>',
    bookmark: '<path d="M6.5 4h11v16L12 15.8 6.5 20z"/>',
    pen: '<path d="M4 20l1-4.5L16 4.5 19.5 8 8.5 19z"/><path d="m13.5 7 3.5 3.5"/>',
    help: '<circle cx="12" cy="12" r="8.5"/><path d="M9.7 9.5a2.4 2.4 0 1 1 3.5 2.1c-.8.5-1.2 1-1.2 1.9M12 16.6v.1"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', grip: '<path d="M9 6v.01M9 12v.01M9 18v.01M15 6v.01M15 12v.01M15 18v.01" stroke-width="2.6"/>', strike: '<path d="M4.5 12h15"/><path d="M16.5 8.2C15.8 6.4 14.2 5.5 12 5.5c-2.7 0-4.3 1.3-4.3 3.2 0 .7.2 1.3.6 1.8M7.3 15.4c.6 2 2.3 3.1 4.8 3.1 2.7 0 4.5-1.3 4.5-3.4 0-.4-.1-.8-.2-1.1"/>',
    graph: '<circle cx="6" cy="7" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="m8.3 6.8 7.2-.6M7.3 9.2l3.5 6.6M16.7 8.2l-3.5 7.6"/>',
    lab: '<path d="M9.5 3.5h5M10.5 3.5v6L5 18.3A1.5 1.5 0 0 0 6.3 20.5h11.4a1.5 1.5 0 0 0 1.3-2.2L13.5 9.5v-6"/><path d="M8 14.5h8"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3A4 4 0 1 0 13 5.3l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 1 0 11 18.7l1-1"/>',
    print: '<path d="M7 9V4h10v5M7 17H4.5v-6A1.5 1.5 0 0 1 6 9.5h12a1.5 1.5 0 0 1 1.5 1.5v6H17"/><path d="M7 14.5h10V20H7z"/>',
    down2: '<path d="M12 4v11M7.5 11l4.5 4.5L16.5 11M5 19.5h14"/>',
    sound: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>',
    alert: '<path d="M12 4 2.8 19.5h18.4z"/><path d="M12 10v4M12 16.8v.1"/>',
    stupa: '<path d="M4.5 16.5a7.5 7.5 0 0 1 15 0z"/><path d="M3 20h18M5 16.5V20M19 16.5V20M12 9V4M9.5 6.5h5"/>',
    dome: '<path d="M6 20v-7.5c0-3 3-4.4 6-7.5 3 3.1 6 4.5 6 7.5V20z"/><path d="M3 20h18M10 20v-4a2 2 0 0 1 4 0v4M12 5V3"/>',
    rail: '<rect x="6" y="4" width="12" height="12.5" rx="2.5"/><path d="M6 10.5h12M9 13.5h.1M15 13.5h.1M8.5 16.5 6.5 20.5M15.5 16.5l2 4M7.5 18.5h9"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.4 3.7 5.2 3.7 8.5s-1.2 6.1-3.7 8.5c-2.5-2.4-3.7-5.2-3.7-8.5S9.5 5.9 12 3.5z"/>',
    quill: '<path d="M5 20c1.5-7.5 5.5-13 14.5-15.5C19 11.5 15.5 15.5 9 16"/><path d="M5 20c2-5 5-8.5 9-11M12 20h7.5"/>',
    lens: '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5M8 10.5h5M10.5 8v5"/>',
    flow: '<rect x="3.5" y="4" width="7" height="5" rx="1"/><rect x="13.5" y="9.5" width="7" height="5" rx="1"/><rect x="3.5" y="15" width="7" height="5" rx="1"/><path d="M10.5 6.5H17v3M10.5 17.5H17v-3"/>',
    mind: '<circle cx="12" cy="12" r="2.8"/><path d="M9.5 10.5 6 7.5M14.5 10.5 18 7.5M9.5 13.5 6 16.5M14.5 13.5l3.5 3"/><circle cx="4.7" cy="6.4" r="1.7"/><circle cx="19.3" cy="6.4" r="1.7"/><circle cx="4.7" cy="17.6" r="1.7"/><circle cx="19.3" cy="17.6" r="1.7"/>',
    cards: '<rect x="4" y="7" width="12" height="13" rx="1.5"/><path d="M8.5 4H18.5A1.5 1.5 0 0 1 20 5.5V16.5M7.5 11.5h5M7.5 15h3.5"/>',
    puzzle: '<path d="M5 8h4.2a2 2 0 1 1 3.6 0H17v4.2a2 2 0 1 1 0 3.6V20H5v-4.2a2 2 0 1 0 0-3.6z"/>',
    vault: '<rect x="3.5" y="4.5" width="17" height="14" rx="1.5"/><circle cx="12" cy="11.5" r="3.2"/><path d="M12 8.3V6.5M12 16.5v-1.8M15.2 11.5H17M7 11.5h1.8M6 18.5v2M18 18.5v2"/>',
    portrait: '<rect x="4.5" y="3.5" width="15" height="17" rx="1"/><circle cx="12" cy="10" r="2.8"/><path d="M7.5 17c.7-2.4 2.3-3.5 4.5-3.5s3.8 1.1 4.5 3.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>', user: '<circle cx="12" cy="8" r="3.8"/><path d="M4.5 20c.8-3.8 3.7-5.7 7.5-5.7s6.7 1.9 7.5 5.7"/>', board: '<rect x="3.5" y="5" width="17" height="12" rx="1.5"/><path d="M8 21l4-4 4 4M7.5 13l2.5-3 2 2 4-4"/>'
  };
  ['flame', 'bolt', 'crownSm'].forEach(function (k) { P[k] = P.chart; });
  U.icon = function (name, size) {
    var s = size || 20, span = document.createElement('span');
    span.className = 'ic'; span.setAttribute('aria-hidden', 'true');
    span.innerHTML = '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (P[name] || P.grid) + '</svg>';
    return span;
  };
  /* The six fields of study. Each keeps one colour, one icon and one name wherever it appears; the colours were tested
     for readers with deficient colour vision, and the icon and the name never leave the colour to speak alone. */
  J.FIELDS = [
    { id: 'anc', t: 'Ancient', long: 'Ancient and early medieval India', ic: 'stupa', units: ['H1', 'H2', 'H3'] },
    { id: 'med', t: 'Medieval', long: 'Medieval India', ic: 'dome', units: ['H4', 'H5', 'H6'] },
    { id: 'mod', t: 'Modern', long: 'Modern India', ic: 'rail', units: ['H7', 'H8', 'H9'] },
    { id: 'wor', t: 'World', long: 'World history', ic: 'globe', units: ['W1'] },
    { id: 'his', t: 'Historiography', long: 'Historiography', ic: 'quill', units: ['H10'] },
    { id: 'res', t: 'Research methodology', long: 'Research methodology', ic: 'lens', units: ['P2'], topics: ['h10-meth', 'h10-res'] }
  ];
  J.field = function (id) { return J.FIELDS.filter(function (f) { return f.id === id; })[0]; };
  J.fieldOf = function (unit, topic) { return J.FIELDS.filter(function (f) { return topic && (f.topics || []).indexOf(topic) >= 0; })[0] || J.FIELDS.filter(function (f) { return f.units.indexOf(unit) >= 0; })[0] || null; };
  U.field = function (f, cls) { f = typeof f === 'string' ? J.field(f) : f; return f ? h('span', { class: 'fld f-' + f.id + (cls ? ' ' + cls : '') }, U.icon(f.ic, 16), f.t) : null; };
  /* The name in letters: swash lettering, a plain plus sign, heavy grotesque */
  U.brand = function (o) {
    o = o || {}; var B = J.BRAND, el = h(o.href ? 'a' : 'span', { class: 'brand' + (o.big ? ' big' : ''), href: o.href, 'aria-label': B.name + (o.href ? ', dashboard' : ''), role: o.href ? null : 'img' });
    el.innerHTML = '<span class="w-lead" aria-hidden="true">' + esc(B.words[0]) + '</span><span class="w-plus" aria-hidden="true">' + esc(B.words[1]) + '</span><span class="w-tail" aria-hidden="true">' + esc(B.words[2]) + '</span>';
    return el;
  };
  /* The mark in the corner of the blue panels: a sun by day, a crescent at night */
  U.sun = function (night) {
    var s = '<svg viewBox="0 0 100 100" aria-hidden="true">', i, pts = [];
    if (night) return s + '<path fill="currentColor" d="M62 14a38 38 0 1 0 24 56A32 32 0 0 1 62 14z"/></svg>';
    for (i = 0; i < 40; i++) { var r = i % 2 ? 27 : 49, a = Math.PI * 2 * i / 40; pts.push((50 + r * Math.cos(a)).toFixed(1) + ',' + (50 + r * Math.sin(a)).toFixed(1)); }
    return s + '<polygon fill="currentColor" points="' + pts.join(' ') + '"/></svg>';
  };

  /* ---------- preferences ---------- */
  var FONTS = {
    inter: "'Inter', 'Segoe UI', system-ui, -apple-system, Roboto, sans-serif",
    lexend: "'Lexend', 'Segoe UI', system-ui, sans-serif",
    atkinson: "'Atkinson Hyperlegible', 'Segoe UI', system-ui, sans-serif",
    system: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
    serif: "'Source Serif 4', Georgia, 'Times New Roman', serif"
  };
  var WEB = { lexend: 'Lexend:wght@400;500;600;700', atkinson: 'Atkinson+Hyperlegible:wght@400;700' }, fetched = {};
  U.applyPrefs = function () {
    var p = J.S().prefs, root = document.documentElement;
    if (p.skin && p.skin !== 'auto') root.setAttribute('data-skin', p.skin); else root.removeAttribute('data-skin');
    root.style.setProperty('--f-body', FONTS[p.font] || FONTS.inter);
    root.style.setProperty('--f-read', p.read === 'sans' ? (FONTS[p.font] || FONTS.inter) : FONTS.serif);
    root.style.setProperty('--fs', p.size + 'px');
    root.style.setProperty('--lh', p.lh);
    root.style.setProperty('--rlh', Math.max(1.5, +p.lh + .03));
    root.style.setProperty('--ls', (p.ls || 0) + 'em');
    document.body.classList.toggle('focus-mode', !!p.focus);
    document.body.classList.toggle('reduce-motion', p.motion === 'reduce');
    if (WEB[p.font] && !fetched[p.font]) { // optional reading faces are fetched only when chosen
      fetched[p.font] = 1;
      document.head.appendChild(h('link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=' + WEB[p.font] + '&display=swap' }));
    }
  };
  U.level = function () { return J.LEVELS[J.S().prefs.level] || 1; };

  /* ---------- toasts and dialogs ---------- */
  var toastHost;
  U.toast = function (msg, ms) {
    if (!toastHost) { toastHost = h('div', { class: 'toast-host', role: 'status', 'aria-live': 'polite' }); document.body.appendChild(toastHost); }
    var t = h('div', { class: 'toast' }, msg);
    toastHost.appendChild(t);
    setTimeout(function () { t.remove(); }, ms || 3200);
  };
  var FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), textarea, select, summary, [tabindex="0"]';
  function trap(box, close, sticky) {
    var back = document.activeElement;
    function onKey(e) {
      if (e.key === 'Escape' && !sticky) { e.stopPropagation(); close(); return; }
      if (e.key !== 'Tab') return;
      var f = Array.prototype.filter.call(box.querySelectorAll(FOCUSABLE), function (x) { return x.offsetParent !== null; });
      if (!f.length) { e.preventDefault(); return; }
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
    document.addEventListener('keydown', onKey, true);
    return function () { document.removeEventListener('keydown', onKey, true); if (back && back.focus && document.contains(back)) back.focus(); };
  }
  U.trap = trap;
  U.modal = function (content, opts) {
    opts = opts || {};
    var scrim = h('div', { class: 'scrim', onmousedown: function (e) { if (e.target === scrim && !opts.sticky) close(); } });
    var box = h('div', { class: 'modal ' + (opts.cls || ''), role: 'dialog', 'aria-modal': 'true', 'aria-label': opts.label || null, tabindex: '-1' });
    add(box, content); scrim.appendChild(box); document.body.appendChild(scrim);
    var head = box.querySelector('h1, h2'); if (head && !opts.label) { head.id = head.id || 'dlg-' + Date.now(); box.setAttribute('aria-labelledby', head.id); }
    var release = trap(box, close, opts.sticky), open = true;
    function close() { if (!open) return; open = false; scrim.remove(); release(); if (opts.onClose) opts.onClose(); }
    setTimeout(function () { var f = box.querySelector('[data-first]') || box.querySelector('input, textarea, select') || box.querySelector('button') || box; f.focus(); }, 30);
    return { close: close, box: box };
  };
  U.closeBtn = function (fn) { return h('button', { class: 'iconbtn', onclick: fn, 'aria-label': 'Close' }, U.icon('x', 20)); };
  U.confirm = function (title, body, yesText, onYes, danger) {
    var m = U.modal([
      h('h2', null, title), h('p', { class: 'muted' }, body),
      h('div', { class: 'row', style: { justifyContent: 'flex-end' } },
        h('button', { class: 'btn', 'data-first': '1', onclick: function () { m.close(); } }, 'Cancel'),
        h('button', { class: 'btn ' + (danger ? 'bad' : 'primary'), onclick: function () { m.close(); onYes(); } }, yesText))
    ]);
  };

  /* ---------- sound (off by default) ---------- */
  var actx = null;
  U.sound = function (kind) {
    if (!J.S().prefs.sound) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      var o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime, f = kind === 'good' ? [660, 880] : kind === 'bad' ? [300, 220] : [520];
      o.type = 'sine'; o.connect(g); g.connect(actx.destination);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.1, t + 0.02);
      f.forEach(function (fr, i) { o.frequency.setValueAtTime(fr, t + i * 0.09); });
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12 + f.length * 0.09);
      o.start(t); o.stop(t + 0.15 + f.length * 0.09);
    } catch (e) { /* audio unavailable */ }
  };

  /* ---------- focus timer ---------- */
  var T = { mode: 'focus', left: 0, total: 0, running: false, id: null, started: 0 };
  U.timerText = function () { return T.running ? fmt(T.left) : ''; };
  function tick() {
    if (!T.running) return;
    T.left = Math.max(0, T.total - Math.round((Date.now() - T.started) / 1000));
    mini();
    if (T.left <= 0) {
      T.running = false; clearInterval(T.id);
      if (T.mode === 'focus') { J.addMinutes(Math.round(T.total / 60)); U.toast('Session complete. ' + Math.round(T.total / 60) + ' minutes recorded; a short break is due.'); U.sound('good'); T.mode = 'break'; }
      else { U.toast('The break is over. Start the next session when you are ready.'); U.sound('good'); T.mode = 'focus'; }
      resetT(); if (U._timerRender) U._timerRender();
    }
    if (U._timerRender) U._timerRender();
  }
  function resetT() { var p = J.S().prefs; T.total = (T.mode === 'focus' ? p.tFocus : p.tBreak) * 60; T.left = T.total; mini(); }
  function fmt(s) { var hh = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), ss = s % 60; return (hh ? hh + ':' : '') + (m < 10 ? '0' : '') + m + ':' + (ss < 10 ? '0' : '') + ss; }
  U.clock = fmt;
  function mini() { var e = document.getElementById('timer-mini'); if (e) e.textContent = T.running ? fmt(T.left) : ''; }
  U.openTimer = function () {
    if (!T.total) resetT();
    var ringC = 2 * Math.PI * 64, body = h('div', { class: 'stack loose' });
    var m = U.modal(body, { label: 'Study timer', onClose: function () { U._timerRender = null; } });
    U._timerRender = function () {
      body.innerHTML = '';
      var ring = h('div', { html: '<svg class="timer-ring" viewBox="0 0 150 150" role="img" aria-label="' + fmt(T.left) + ' remaining"><circle class="track" cx="75" cy="75" r="64"/><circle class="prog" cx="75" cy="75" r="64" stroke-dasharray="' + ringC + '" stroke-dashoffset="' + ringC * (1 - (T.total ? T.left / T.total : 1)) + '"/><text x="75" y="85" text-anchor="middle">' + fmt(T.left) + '</text></svg>' });
      add(body, [
        h('div', { class: 'row between' }, h('h2', null, T.mode === 'focus' ? 'Study session' : 'Break'), U.closeBtn(m.close)),
        h('p', { class: 'muted small' }, T.mode === 'focus' ? 'Keep to one task until the timer ends. A stray thought can be parked in the notepad and dealt with later.' : 'Leave the screen for a few minutes before the next session.'),
        ring,
        h('div', { class: 'row', style: { justifyContent: 'center' } },
          h('button', { class: 'btn primary big', 'data-first': '1', onclick: function () { if (T.running) { T.running = false; clearInterval(T.id); T.total = T.left; } else { T.running = true; T.started = Date.now(); T.id = setInterval(tick, 1000); } U._timerRender(); } }, U.icon(T.running ? 'pause' : 'play', 20), T.running ? 'Pause' : 'Start'),
          h('button', { class: 'btn', onclick: function () { T.running = false; clearInterval(T.id); resetT(); U._timerRender(); } }, U.icon('reset', 18), 'Reset')),
        h('div', { class: 'row', style: { justifyContent: 'center' } }, U.seg([['focus', 'Study, ' + J.S().prefs.tFocus + ' min'], ['break', 'Break, ' + J.S().prefs.tBreak + ' min']], T.mode, function (md) { if (T.running) return; T.mode = md; resetT(); U._timerRender(); }, 'Timer mode'))
      ]);
    };
    U._timerRender();
  };

  /* ---------- text size, face and reading width ---------- */
  U.SIZE_MIN = 14; U.SIZE_MAX = 30;
  U.openSize = function () {
    var p = J.S().prefs, body = h('div', { class: 'size-pop' }), m = U.modal(body, { label: 'Text and reading' });
    function set(k, v) { p[k] = v; J.save(); U.applyPrefs(); draw(); }
    function draw() {
      body.innerHTML = '';
      var lbl = h('b', null, 'Text size: ' + p.size + ' px');
      var range = h('input', { type: 'range', id: 'size-range', min: String(U.SIZE_MIN), max: String(U.SIZE_MAX), step: '1', value: String(p.size), 'aria-label': 'Text size in pixels' });
      range.addEventListener('input', function () { p.size = +range.value; J.save(); U.applyPrefs(); lbl.textContent = 'Text size: ' + p.size + ' px'; });
      add(body, [
        h('div', { class: 'row between' }, h('h2', null, 'Text and reading'), U.closeBtn(m.close)), lbl,
        h('div', { class: 'size-row' }, h('button', { 'aria-label': 'Smaller text', onclick: function () { set('size', Math.max(U.SIZE_MIN, p.size - 1)); } }, 'A'), range, h('button', { 'aria-label': 'Larger text', style: { fontSize: '22px' }, onclick: function () { set('size', Math.min(U.SIZE_MAX, p.size + 1)); } }, 'A')),
        h('div', { class: 'field' }, 'Notes and essays', U.seg([['serif', 'Serif'], ['sans', 'Interface face']], p.read, function (v) { set('read', v); }, 'Reading face')),
        h('div', { class: 'field' }, 'Interface face', U.seg([['inter', 'Inter'], ['lexend', 'Lexend'], ['atkinson', 'Atkinson Hyperlegible'], ['system', 'Device default'], ['serif', 'Serif']], p.font, function (v) { set('font', v); }, 'Interface face')),
        h('div', { class: 'field' }, 'Line spacing', U.seg([[1.5, 'Close'], [1.65, 'Standard'], [1.85, 'Open'], [2.05, 'Very open']], p.lh, function (v) { set('lh', v); }, 'Line spacing')),
        h('div', { class: 'field' }, 'Reading width', U.seg([['narrow', 'Narrow'], ['medium', 'Medium'], ['wide', 'Wide']], p.width, function (v) { set('width', v); }, 'Reading width')),
        U.mdEl('div', 'The *Ain-i-Akbari* records the **mansabdari** system as Abu\u2019l-Fazl wished it to be understood, which is itself a fact about the late sixteenth-century court.', { class: 'size-preview' })
      ]);
    }
    draw();
  };

  /* ---------- notepad for passing thoughts ---------- */
  U.openDump = function () {
    var S = J.S(), scrim = h('div', { class: 'scrim', style: { placeItems: 'stretch end', padding: 0 }, onmousedown: function (e) { if (e.target === scrim) shut(); } });
    var list = h('div', { class: 'stack', style: { overflow: 'auto', alignContent: 'start' } }), ta = h('textarea', { class: 'input', id: 'dump-input', 'aria-label': 'New note', placeholder: 'Write it down and return to your work', style: { minHeight: '90px' } });
    function render() {
      list.innerHTML = '';
      if (!S.dump.length) list.appendChild(h('p', { class: 'muted small' }, 'Nothing is parked here at the moment.'));
      S.dump.slice().reverse().forEach(function (d) { list.appendChild(h('button', { class: 'check' + (d.done ? ' done' : ''), 'aria-pressed': String(!!d.done), onclick: function () { d.done = !d.done; J.save(); render(); } }, h('span', { class: 'box' }, d.done ? U.icon('check', 14) : null), h('span', { class: 'lbl' }, d.t, h('br'), h('span', { class: 'tiny muted' }, U.date(d.day))))); });
    }
    var dr = h('aside', { class: 'drawer', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Notepad' },
      h('div', { class: 'stack' }, h('div', { class: 'row between' }, h('h2', null, 'Notepad'), U.closeBtn(function () { shut(); })),
        h('p', { class: 'muted small' }, 'A place to set aside a passing thought so that it does not interrupt the session.'), ta,
        h('div', { class: 'row' },
          h('button', { class: 'btn primary', onclick: function () { var v = ta.value.trim(); if (!v) return; S.dump.push({ t: v, day: J.date.today(), done: false }); ta.value = ''; J.save(); render(); } }, 'Save note'),
          h('button', { class: 'btn ghost', onclick: function () { S.dump = S.dump.filter(function (d) { return !d.done; }); J.save(); render(); } }, 'Clear finished'))), list);
    scrim.appendChild(dr); document.body.appendChild(scrim); render();
    var release = trap(dr, shut); function shut() { scrim.remove(); release(); }
    setTimeout(function () { ta.focus(); }, 30);
  };

  /* ---------- small widgets ---------- */
  U.bar = function (pct, cls, label) { var b = h('div', { class: 'bar ' + (cls || ''), role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': String(Math.round(pct)), 'aria-label': label || 'Progress' }), i = h('i'); i.style.width = Math.max(0, Math.min(100, pct)) + '%'; b.appendChild(i); return b; };
  U.stat = function (v, l) { return h('div', { class: 'stat' }, h('b', null, String(v)), h('span', null, l)); };
  U.meta4 = function (rows) { return h('dl', { class: 'meta4' }, rows.filter(Boolean).map(function (r) { return h('div', null, h('dt', null, r[0]), h('dd', null, r[1])); })); };
  U.seg = function (opts, cur, onPick, label) {
    return h('div', { class: 'seg', role: 'group', 'aria-label': label || '' }, opts.map(function (o) {
      return h('button', { type: 'button', 'aria-pressed': String(o[0] === cur), onclick: function () { onPick(o[0]); } }, o[1]);
    }));
  };
  U.tabs = function (opts, cur, href) { return h('nav', { class: 'tabs', 'aria-label': 'Views' }, opts.map(function (o) { return h('a', { href: href(o[0]), 'aria-current': o[0] === cur ? 'page' : null }, o[1]); })); };
  U.pct = function (a, b) { return b ? Math.round(a / b * 100) : 0; };
  U.empty = function (title, text, action) { return h('div', { class: 'empty' }, h('h3', null, title), h('p', null, text), action || null); };
  U.notice = function (kind, text, action) { return h('div', { class: 'notice ' + kind }, U.icon(kind === 'bad' || kind === 'warn' ? 'alert' : 'check', 20), h('div', null, typeof text === 'string' ? h('span', null, text) : text, action || null)); };
  U.copy = function (text) {
    function fallback() { var ta = h('textarea', { class: 'input' }); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} ta.remove(); }
    var done = function () { U.toast('Copied to the clipboard'); };
    try { navigator.clipboard.writeText(text).then(done, function () { fallback(); done(); }); } catch (e) { fallback(); done(); }
  };
  U.loading = function () { return h('div', { class: 'loading', role: 'status', 'aria-label': 'Loading' }, h('i'), h('i'), h('i'), h('i')); };
  U.masthead = function (sec, title, text, extra) {
    return h('header', { class: 'mast c-' + sec }, h('h1', { class: 'swash' }, title), text ? h('p', null, text) : null, extra || null);
  };
  U.pageHead = function (title, text, extra) { return h('header', { class: 'page-head' }, h('h1', null, title), text ? h('p', null, text) : null, extra || null); };
})(window.JRF);
/* Pieces shared by several sections: deferred content, spoken text and citations. */
(function (J) {
  'use strict';
  var U = J.UI, h = U.h;
  /* Shows a placeholder until the named bundles have arrived, then draws */
  U.later = function (box, needs, draw) {
    if (J.ready(needs)) { draw(box); return box; }
    var w = U.loading(); box.appendChild(w);
    J.need(needs).then(function () { w.remove(); if (document.contains(box)) draw(box); }, function (e) { w.remove(); box.appendChild(h('p', { class: 'muted small' }, 'This part did not load. ' + e.message)); });
    return box;
  };
  U.ST = ['Not started', 'In progress', 'Studied', 'Secure'];
  U.status = function (st) { return h('span', { class: 'pill st' + (st || 0) }, U.ST[st || 0]); };
  U.fold = function (title, body, open, side) { return h('details', { class: 'fold', open: open ? true : null }, h('summary', null, h('span', null, title), side ? h('span', { class: 'muted small' }, side) : null), h('div', { class: 'in' }, body)); };
  /* Prints the present screen with every fold opened. The frame of claude.ai does not allow printing, so there the
     screen is saved as a page that opens its own print window. */
  U.print = function (title) {
    var name = title + ' - ' + J.BRAND.name, main = document.querySelector('main'), shut = [].slice.call(main.querySelectorAll('details:not([open])'));
    shut.forEach(function (d) { d.open = true; });
    function back() { shut.forEach(function (d) { d.open = false; }); }
    if (!(window.claude && typeof window.claude.use === 'function')) { var old = document.title; document.title = name; setTimeout(function () { window.print(); document.title = old; back(); }, 60); return; }
    var copy = main.cloneNode(true), css = [].map.call(document.querySelectorAll('style'), function (s) { return s.textContent; }).join('\n'), boards = main.querySelectorAll('canvas');
    [].forEach.call(copy.querySelectorAll('canvas'), function (c, i) { var im = document.createElement('img'); im.src = boards[i].toDataURL(); im.alt = 'Drawing'; im.style.width = '100%'; c.replaceWith(im); });
    /* a button that carries a heading keeps its text on paper */
    [].forEach.call(copy.querySelectorAll('button[data-print]'), function (e) { var sp = document.createElement('span'); while (e.firstChild) sp.appendChild(e.firstChild); e.replaceWith(sp); });
    [].forEach.call(copy.querySelectorAll('.no-print, button, input, select, textarea, .site-foot'), function (e) { e.remove(); }); back();
    [].forEach.call(copy.querySelectorAll('a[href^="#"]'), function (a) { a.removeAttribute('href'); });
    J.download(title.replace(/[^\w]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) + '.html', '<!doctype html><html lang="en" data-skin="light"><head><meta charset="utf-8"><title>' + U.esc(name) + '</title><style>' + css + '</style></head><body>' + copy.outerHTML + '<script>addEventListener("load",function(){setTimeout(function(){print()},300)})<\/script></body></html>', 'text/html', 'The page has been saved. Open the file, then print it or save it as a PDF.');
  };
  U.table = function (head, rows, cls) {
    /* a column is set as figures only when every entry in it is a figure, and its heading follows it */
    var fig = head.map(function (_, i) { return i > 0 && rows.length > 0 && rows.every(function (r) { return r[i] == null || r[i] === '' || typeof r[i] === 'number' || /^[\d.,]+( ?%| s)?$/.test(r[i]); }); });
    return h('div', { class: 'scrollx', tabindex: '0', role: 'region', 'aria-label': 'Table: ' + head.filter(function (x) { return typeof x === 'string' && x; }).slice(0, 3).join(', ') }, h('table', { class: 'tbl ' + (cls || '') },
      h('thead', null, h('tr', null, head.map(function (x, i) { return h('th', { scope: 'col', class: fig[i] ? 'num' : null }, x); }))),
      h('tbody', null, rows.map(function (r) { return h('tr', null, r.map(function (c, i) { return i ? h('td', { class: fig[i] ? 'num' : null }, typeof c === 'number' ? U.num(c) : c) : h('th', { scope: 'row' }, c); })); }))));
  };

  /* ---------- reading aloud with the voices of the device ---------- */
  var sp = window.speechSynthesis, now = null;
  U.canSpeak = !!(sp && window.SpeechSynthesisUtterance);
  U.stopSpeaking = function () { if (now) { var n = now; now = null; sp.cancel(); if (n.done) n.done(); } };
  /* parts: a list of short passages; on(i) is told which one is being read, and receives -1 at the end */
  U.speak = function (parts, on, rate) {
    U.stopSpeaking();
    var me = now = { done: function () { if (on) on(-1); } }, i = 0, S = J.S();
    parts = parts.map(function (p) { return U.plain(p).replace(/\[\d+\]/g, '').replace(/\s+/g, ' ').trim(); });
    function voice() { var v = sp.getVoices(), en = v.filter(function (x) { return /^en[-_]IN/i.test(x.lang); })[0] || v.filter(function (x) { return /^en[-_]GB/i.test(x.lang); })[0] || v.filter(function (x) { return /^en/i.test(x.lang); })[0]; return en; }
    function say() {
      if (now !== me) return;
      if (i >= parts.length) { U.stopSpeaking(); return; }
      if (on) on(i);
      var list = parts[i].match(/[^.;:?!]+[.;:?!]*\s*/g) || [parts[i]], k = 0;
      (function piece() {
        if (now !== me) return; if (k >= list.length) { i++; say(); return; }
        var u = new SpeechSynthesisUtterance(list[k++]), v = voice(); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-IN';
        u.rate = rate || S.prefs.rate || 0.95; u.onend = piece; u.onerror = function (e) { if (e.error !== 'interrupted' && e.error !== 'canceled') { U.toast('Reading aloud is not available on this device'); U.stopSpeaking(); } }; sp.speak(u);
      })();
    }
    say();
    return { pause: function () { sp.pause(); }, resume: function () { sp.resume(); }, stop: U.stopSpeaking, skip: function () { sp.cancel(); i++; say(); } };
  };
  U.speaker = function (label, parts, on) {
    if (!U.canSpeak) return null;
    var b, playing = false;
    function set(p) { playing = p; b.innerHTML = ''; U.add(b, [U.icon(p ? 'pause' : 'sound', 18), p ? 'Stop reading' : label]); b.setAttribute('aria-pressed', String(p)); }
    b = h('button', { class: 'btn small', onclick: function () { if (playing) { U.stopSpeaking(); return; } set(true); U.speak(typeof parts === 'function' ? parts() : parts, function (i) { if (i < 0) set(false); if (on) on(i); }); } });
    set(false); return b;
  };

  /* ---------- citations ---------- */
  U.cite = function (r) {           // r: a library record; returns a formatted reference
    if (!r) return h('span', null, 'Source not found');
    var who = r.author || '', rest = [], el = h('span');
    if (who) el.appendChild(document.createTextNode(who + (r.role ? ' (' + r.role + ')' : '') + ', '));
    el.appendChild(h('i', null, r.title));
    if (r.edition) rest.push(r.edition);
    if (r.publisher) rest.push(r.publisher);
    if (r.publicationYear) rest.push(String(r.publicationYear));
    el.appendChild(document.createTextNode((rest.length ? ' (' + rest.join(', ') + ')' : '') + '.'));
    return el;
  };
  U.sourceOf = function (id) { id = String(id).split('@')[0]; return (J.LIB || []).filter(function (x) { return x.id === id; })[0]; };
  U.citePop = function (ref) {
    J.need(['research']).then(function () {
      var id = String(ref).split('@'), r = U.sourceOf(id[0]); if (!r) { U.toast('That source is not in the library'); return; }
      var m = U.modal([h('div', { class: 'row between' }, h('h2', null, 'Source'), U.closeBtn(function () { m.close(); })), h('p', null, U.cite(r)), id[1] ? h('p', { class: 'small' }, 'Page ' + id[1]) : null, r.sum ? h('p', { class: 'muted' }, r.sum) : null, h('p', { class: 'small muted' }, J.LIBREV ? J.LIBREV(r) : ''), h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: function () { m.close(); U.go('source-' + r.id); } }, 'Open the full record'))], { label: 'Source' });
    }, function () { U.toast('The source library did not load'); });
  };
  /* ---------- reporting an academic error ----------
     The report is kept on this device. It becomes public only if the reader chooses to open it in the public log. */
  U.reportText = function (r) { return ['Kind: ' + r.kind, 'Reference: ' + r.ref, r.label ? 'Concerning: ' + r.label : '', 'Content edition: ' + J.BRAND.edition, '', 'Alleged error', r.what, '', 'Suggested correction', r.fix || 'Not given', '', 'Supporting source', r.src || 'Not given'].filter(function (x, i) { return x || i > 3; }).join('\n'); };
  U.reportUrl = function (r) { return J.BRAND.links.issues + '/new?title=' + encodeURIComponent('Correction: ' + (r.label || r.ref).slice(0, 90)) + '&body=' + encodeURIComponent(U.reportText(r)); };
  U.report = function (kind, ref, label, done) {
    var S = J.S(), what = h('textarea', { class: 'input', required: true, style: { minHeight: '84px' } }), fix = h('textarea', { class: 'input', style: { minHeight: '60px' } }), src = h('input', { class: 'input', placeholder: 'Author, title, edition and page, if you have them' }), m;
    function save() { if (!what.value.trim()) { U.toast('Describe the error first'); what.focus(); return null; } var r = { id: 'r' + Date.now().toString(36), kind: kind, ref: ref, label: label || '', what: what.value.trim(), fix: fix.value.trim(), src: src.value.trim(), at: J.date.today() }; S.reports.push(r); J.save(true); m.close(); if (done) done(); return r; }
    m = U.modal([h('div', { class: 'row between' }, h('h2', null, 'Report an academic error'), U.closeBtn(function () { m.close(); })), h('p', { class: 'small muted' }, label || ref),
      h('label', { class: 'field' }, 'What appears to be wrong', what), h('label', { class: 'field' }, 'Suggested correction', fix), h('label', { class: 'field' }, 'Supporting source', src),
      h('p', { class: 'small muted' }, 'The public log is the issue list of the project on GitHub. Opening a report there needs a GitHub account, and the text will be visible to everyone.'),
      h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: function () { var r = save(); if (r) { r.sent = J.date.today(); J.save(); window.open(U.reportUrl(r), '_blank', 'noopener'); } } }, 'Open it in the public log'), h('button', { class: 'btn', onclick: function () { if (save()) U.toast('Saved on this device'); } }, 'Keep it on this device'))], { cls: 'wide', label: 'Report an academic error' });
  };
  /* "[2]" in a note becomes a button that opens the second source of that note */
  U.withCites = function (el, refs) {
    if (!refs || !refs.length) return el;
    el.innerHTML = el.innerHTML.replace(/\[(\d+)\]/g, function (m, n) { return refs[n - 1] ? '<button type="button" class="cite" data-ref="' + U.esc(refs[n - 1]) + '" aria-label="Source ' + n + '">' + n + '</button>' : ''; });
    el.addEventListener('click', function (e) { var b = e.target.closest('.cite'); if (b) { e.preventDefault(); U.citePop(b.getAttribute('data-ref')); } });
    return el;
  };
})(window.JRF);
