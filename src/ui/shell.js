/* Application shell: navigation, breadcrumbs, footer, router and command palette. */
(function (J) {
  'use strict';
  var U = J.UI, h = U.h, shell = {};
  J.V = J.V || {};

  function parse() {
    var hash = decodeURIComponent((location.hash || '#today').slice(1)), name = hash, param = '';
    if (!J.ROUTES[name] && !J.ALIAS[name]) J.PREFIXES.forEach(function (k) { if (hash.indexOf(k + '-') === 0) { name = k; param = hash.slice(k.length + 1); } });
    if (J.ALIAS[name]) { if (name === 'paper1') param = '1'; if (name === 'paper2') param = '2'; name = J.ALIAS[name]; }
    if (!J.ROUTES[name]) { name = 'today'; param = ''; }
    if (J.ROUTES[name].p) param = J.ROUTES[name].p;
    return { name: name, param: param, r: J.ROUTES[name] };
  }

  /* ---------- side navigation: groups collapse, and the tools shown depend on the chosen level ---------- */
  function railBody(onGo) {
    var cur = parse(), lv = U.level(), S = J.S(), openSec = S.navOpen || {};
    var nav = h('nav', { 'aria-label': 'Main' });
    J.SECTIONS.forEach(function (s) {
      var here = cur.r.s === s.id;
      if (s.id === 'today') { nav.appendChild(h('a', { class: 'sec' + (cur.name === 'today' ? ' here' : ''), href: '#today', 'aria-current': cur.name === 'today' ? 'page' : null, onclick: onGo }, U.icon(s.ic, 20), s.t)); return; }
      var kids = J.inSection(s.id, true).filter(function (k) { return (J.ROUTES[k].lv || 1) <= lv || k === cur.name; });
      var open = openSec[s.id] == null ? here : openSec[s.id] || here;
      var det = h('details', { open: open ? true : null }, h('summary', { class: here && cur.r.hub ? 'here' : '' }, U.icon(s.ic, 20), s.t, h('span', { class: 'tw' }, U.icon('chev', 16))),
        h('div', { class: 'sub' }, h('a', { href: '#' + s.id, 'aria-current': cur.name === s.id ? 'page' : null, onclick: onGo }, 'Overview'), kids.map(function (k) {
          var on = cur.name === k || cur.r.up === k;
          return h('a', { href: '#' + k, 'aria-current': on ? 'page' : null, onclick: onGo }, J.ROUTES[k].t);
        })));
      det.addEventListener('toggle', function () { S.navOpen = S.navOpen || {}; S.navOpen[s.id] = det.open; J.save(); });
      nav.appendChild(det);
    });
    var foot = h('div', { class: 'foot' }, (J.cloudOn() ? ['workspace'] : []).concat(['tweaks', 'help']).map(function (k) { return h('a', { class: 'sec' + (cur.name === k || (cur.r.up || '').indexOf(k) === 0 ? ' here' : ''), href: '#' + k, 'aria-current': cur.name === k ? 'page' : null, onclick: onGo }, U.icon(J.ROUTES[k].ic, 20), J.ROUTES[k].t); }));
    return [U.brand({ href: '#today' }), nav, foot];
  }
  U.openMenu = function () {
    var panel = h('div', { class: 'rail', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Menu' }), back = h('div', { class: 'rail-drawer', onmousedown: function (e) { if (e.target === back) shut(); } }, panel);
    U.add(panel, [h('div', { class: 'row between' }, h('b', null, 'Menu'), U.closeBtn(function () { shut(); })), railBody(function () { shut(); })]);
    document.body.appendChild(back);
    var release = U.trap(panel, shut), open = true; function shut() { if (!open) return; open = false; back.remove(); release(); }
    panel.querySelector('button').focus();
  };

  U.buildShell = function () {
    document.body.appendChild(h('a', { class: 'skip', href: '#main', onclick: function (e) { e.preventDefault(); shell.main.focus(); } }, 'Skip to content'));
    shell.root = h('div', { class: 'shell' });
    shell.rail = h('div', { class: 'rail' });
    shell.crumbs = h('nav', { class: 'crumbs', 'aria-label': 'Breadcrumb' });
    var mac = /Mac|iPhone|iPad/.test(navigator.platform || '');
    var top = h('header', { class: 'top' }, h('div', { class: 'top-in' },
      h('button', { class: 'tool menu-btn', 'aria-label': 'Open menu', onclick: U.openMenu }, U.icon('menu', 22)),
      U.brand({ href: '#today' }), shell.crumbs,
      h('div', { class: 'top-tools' },
        h('button', { class: 'tool find', 'aria-label': 'Search and commands', title: 'Search and commands', onclick: function () { U.palette(); } }, U.icon('search', 18), h('span', { class: 'lbl' }, 'Search the platform'), h('span', { class: 'kbd' }, mac ? '⌘ K' : 'Ctrl K')),
        h('button', { class: 'tool hide-in-focus', title: 'Text and reading', 'aria-label': 'Text and reading', onclick: U.openSize }, h('span', { style: { fontWeight: '700', fontSize: '1.08em' } }, 'Aa')),
        h('button', { class: 'tool', title: 'Study timer', 'aria-label': 'Study timer', onclick: U.openTimer }, U.icon('timer', 20), h('span', { class: 'num', id: 'timer-mini' }, U.timerText())),
        h('button', { class: 'tool hide-in-focus phone-off', title: 'Notepad', 'aria-label': 'Notepad', onclick: U.openDump }, U.icon('note', 20)),
        shell.acc = h('a', { class: 'tool', href: '#account', title: 'Account' }))));
    shell.main = h('main', { id: 'main', tabindex: '-1' });
    shell.foot = U.footer();
    U.add(shell.root, [shell.rail, top, shell.main, shell.foot]);
    shell.bottom = h('nav', { class: 'bottom-nav', 'aria-label': 'Main' }, J.SECTIONS.map(function (s) { return h('a', { href: '#' + s.id, 'data-id': s.id }, U.icon(s.ic, 22), s.mob); }));
    U.add(document.body, [shell.root, shell.bottom]);
    U.refreshChips();
    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === 'k') { e.preventDefault(); U.palette(); }
      else if (e.key === '/' && !(e.target.closest && e.target.closest('input, textarea, select, [contenteditable]')) && !document.querySelector('.scrim')) { e.preventDefault(); U.palette(); }
    });
  };
  U.footer = function () {
    var B = J.BRAND, col = function (title, links) { return h('div', null, h('h2', null, title), links.map(function (l) { return /^https/.test(l) ? null : h('a', { href: '#' + l }, J.ROUTES[l].t); })); };
    return h('footer', { class: 'site-foot hide-in-focus' }, h('div', { class: 'in' },
      h('div', { class: 'lead' }, U.brand(), h('p', null, B.descriptor + '. ' + B.summary)),
      col('Study', ['syllabus', 'revise', 'videos', 'plan']), col('Practice', ['practice', 'papers', 'mock', 'errors']), col('Research', ['library', 'studio', 'histo', 'maps']),
      col('The platform', ['about', 'editorial', 'methodology', 'corrections', 'changelog']), col('Your data', (J.cloudOn() ? ['workspace'] : []).concat(['privacy', 'terms', 'account', 'contact'])),
      h('p', { class: 'legal' }, B.affiliation + ' Content edition ' + B.edition + '. ', h('a', { href: B.links.nta, target: '_blank', rel: 'noopener' }, 'Official UGC NET website'), '.')));
  };
  U.refreshChips = function () {
    var acc = J.accounts && J.accounts.active();
    if (!shell.acc) return;
    shell.acc.innerHTML = '';
    U.add(shell.acc, acc && U.avatar ? U.avatar(acc, 28) : U.icon('user', 20)); shell.acc.setAttribute('aria-label', acc ? 'Account: ' + acc.name : 'Account'); if (J.gate) J.gate.mark(shell.acc);
  };

  /* ---------- breadcrumbs ---------- */
  var tail = null;
  /* A view may name its own trail: U.crumbs([['Paper 2', 'syllabus'], ['Unit VIII', 'unit-H8'], ['Revolt of 1857']]) */
  U.crumbs = function (t) { tail = t; drawCrumbs(); };
  function drawCrumbs() {
    var cur = parse(), r = cur.r, trail = [], sec = J.SECTIONS.filter(function (s) { return s.id === r.s; })[0];
    if (cur.name !== 'today') {
      trail.push(['Dashboard', 'today']);
      if (sec && !r.hub) trail.push([sec.t, sec.id]);
      if (tail) trail = trail.concat(tail);
      else { if (r.up) trail.push([J.ROUTES[r.up].t, r.up]); trail.push([r.t]); }
    } else trail.push(['Dashboard']);
    var make = function () { return h('ol', null, trail.map(function (x, i) { var last = i === trail.length - 1; return h('li', null, last || !x[1] ? h('span', { 'aria-current': last ? 'page' : null, title: x[0] }, x[0]) : h('a', { href: '#' + x[1] }, x[0])); })); };
    shell.crumbs.innerHTML = ''; shell.crumbs.appendChild(make());
    var old = shell.main.querySelector(':scope > .crumbs'); if (old) old.remove();
    if (cur.name !== 'today' && trail.length > 1) shell.main.insertBefore(h('nav', { class: 'crumbs', 'aria-label': 'Breadcrumb' }, make()), shell.main.firstChild);
    var t = trail[trail.length - 1][0]; document.title = (cur.name === 'today' ? '' : t + ' | ') + J.BRAND.name;
  }

  /* ---------- router ---------- */
  var seq = 0, scrolls = {}, lastHash = '';
  U.route = function () {
    var cur = parse(), my = ++seq, S = J.S();
    if (lastHash && lastHash !== location.hash) scrolls[lastHash] = window.scrollY;
    var same = lastHash === location.hash, keepY = same ? window.scrollY : 0; lastHash = location.hash;
    if (U.cleanup) { try { U.cleanup(); } catch (e) {} U.cleanup = null; }
    var focusLost = shell.main.contains(document.activeElement);
    tail = null;
    shell.rail.innerHTML = ''; U.add(shell.rail, railBody());
    [].forEach.call(shell.bottom.children, function (a) { if (a.getAttribute('data-id') === (cur.r.s || '')) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    var wrap = h('div', { class: 'wrap' });
    function draw() {
      if (my !== seq) return;
      shell.main.innerHTML = ''; shell.main.appendChild(wrap); drawCrumbs();
      try { J.V[cur.r.v || cur.name](wrap, cur.param); }
      catch (e) { console.error(e); wrap.innerHTML = ''; wrap.appendChild(fault(e)); }
      if (!wrap.querySelector('h1')) wrap.insertBefore(h('h1', { class: 'visually-hidden' }, cur.r.t), wrap.firstChild);
      window.scrollTo(0, keepY);
      if (focusLost && !same) shell.main.focus({ preventScroll: true });
      U.refreshChips();
      J.emit('route', cur.name);
      if (!same) { S.recent = [location.hash.slice(1) || 'today'].concat((S.recent || []).filter(function (x) { return x !== location.hash.slice(1); })).slice(0, 8); }
    }
    /* cards and questions drawn from a reader's own books need the book store before they can be shown */
    var need = S.hasBooks && /^(revise|cards|quiz|practice|errors|collections|memory-cards|error-review|revision-vault)$/.test(cur.name) ? cur.r.need.concat('books') : cur.r.need, books = need !== cur.r.need;
    /* questions of previous papers that the reader has answered are fetched before a screen that may show them */
    var past = /^(revise|quiz|errors|collections|mock|reports|exports|search|learn|insights|papers|practice|memory-cards|error-review|revision-vault)$/.test(cur.name) && J.usesPapers() ? 1 : 0; if (past && need.indexOf('papers') < 0) need = need.concat('papers');
    if (J.ready(need) && !(books && !J.booksLoaded) && !(past && J.papers.missing(J.paperIds()).length)) { draw(); return; }
    var wait = setTimeout(function () { if (my === seq) { shell.main.innerHTML = ''; var w = h('div', { class: 'wrap' }, U.loading()); shell.main.appendChild(w); drawCrumbs(); } }, 120);
    J.need(need).then(function () { return books ? J.booksReady : null; }).then(function () { return past ? J.papers.need(J.paperIds()).catch(function (e) { if (/^(quiz|mock)$/.test(cur.name)) throw e; }) : null; }).then(function () { clearTimeout(wait); draw(); }, function (e) {
      clearTimeout(wait); if (my !== seq) return;
      shell.main.innerHTML = ''; shell.main.appendChild(h('div', { class: 'wrap' }, U.empty('This section did not load', e.message + ' Your progress is safe on this device.', h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: U.route }, 'Try again'), h('a', { class: 'btn', href: '#today' }, 'Return to the dashboard'))))); drawCrumbs();
    });
  };
  function fault(e) {
    return h('div', { class: 'card' }, h('h2', null, 'This page could not be displayed'), h('p', { class: 'muted' }, 'Your saved progress has not been affected. The technical message was: ' + String(e && e.message || e)), h('div', { class: 'row' }, h('a', { class: 'btn primary', href: '#today' }, 'Return to the dashboard'), h('a', { class: 'btn', href: '#contact' }, 'Report the problem')));
  }
  U.go = function (hash) { if (location.hash === '#' + hash) { lastHash = ''; U.route(); } else location.hash = '#' + hash; };

  /* ---------- command palette ---------- */
  function commands() {
    var out = [], lv = 3;
    [['study', 'Open the study plan for today', function () { U.go('plan'); }], ['timer', 'Start the study timer', U.openTimer], ['note', 'Open the notepad', U.openDump], ['sliders', 'Adjust text size and reading width', U.openSize],
      ['eye', 'Turn focus mode on or off', function () { var p = J.S().prefs; p.focus = !p.focus; J.save(); U.applyPrefs(); U.toast(p.focus ? 'Focus mode is on: navigation is hidden. Press Ctrl K to leave it.' : 'Focus mode is off'); }],
      ['target', 'Practise ten mixed questions', function () { J.need(['topics', 'bank', 'practice']).then(function () { J.quickSet(10); }); }]].forEach(function (c) { out.push({ g: 'Actions', ic: c[0] === 'study' ? 'book' : c[0], t: c[1], run: c[2] }); });
    Object.keys(J.ROUTES).forEach(function (k) { var r = J.ROUTES[k]; if ((r.d || r.hub || k === 'today') && (r.lv || 1) <= lv && (!r.cloud || J.cloudOn())) out.push({ g: 'Pages', ic: r.ic || (J.SECTIONS.filter(function (s) { return s.id === r.s; })[0] || {}).ic || 'grid', t: r.t, s: r.d || '', go: k }); });
    return out;
  }
  var openPal = null;
  U.palette = function (initial) {
    if (openPal) { openPal(); return; }
    var input = h('input', { class: 'input', type: 'search', placeholder: 'Search topics, historians, books, events and pages', 'aria-label': 'Search topics, historians, books, events and pages', autocomplete: 'off', role: 'combobox', 'aria-expanded': 'true', 'aria-controls': 'cmdk-list', value: initial || '' });
    var list = h('div', { class: 'hits', id: 'cmdk-list', role: 'listbox', 'aria-label': 'Results' }), sel = 0, items = [], base = commands();
    var scrim = h('div', { class: 'scrim', style: { placeItems: 'start center' }, onmousedown: function (e) { if (e.target === scrim) shut(); } });
    var box = h('div', { class: 'modal cmdk', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Search and commands' }, h('div', { class: 'searchbar' }, U.icon('search', 20), input), list,
      h('div', { class: 'foot' }, h('span', null, h('span', { class: 'kbd' }, 'Enter'), ' open'), h('span', null, h('span', { class: 'kbd' }, 'Up'), ' ', h('span', { class: 'kbd' }, 'Down'), ' move'), h('span', null, h('span', { class: 'kbd' }, 'Esc'), ' close')));
    scrim.appendChild(box); document.body.appendChild(scrim);
    var release = U.trap(box, shut); openPal = shut;
    function shut() { if (!openPal) return; openPal = null; scrim.remove(); release(); }
    function run(it) { shut(); if (it.run) it.run(); else U.go(it.go); }
    function draw() {
      var q = input.value.trim(), words = q.toLowerCase().split(/\s+/).filter(Boolean);
      var hit = function (t) { t = t.toLowerCase(); return words.every(function (w) { return t.indexOf(w) >= 0; }); };
      items = [];
      if (!q) {
        (J.S().recent || []).slice(0, 5).forEach(function (r) { var t = label(r); if (t) items.push({ g: 'Recent', ic: 'clock', t: t, go: r }); });
        items = items.concat(base.filter(function (c) { return c.g === 'Actions' || ['study', 'practice', 'research', 'analytics', 'tweaks', 'help'].indexOf(c.go) >= 0; }));
      } else {
        if (J.search && J.ready(['topics', 'bank', 'atlas', 'diagrams', 'research', 'search'])) J.search(q, 6).forEach(function (r) { items.push({ g: r.g, ic: r.ic, t: r.t, s: r.s, go: r.go }); });
        else J.topics.filter(function (t) { return hit(t.t); }).slice(0, 8).forEach(function (t) { items.push({ g: 'Topics', ic: 'book', t: t.t, s: J.unitLabel(t.u, 1), go: 'learn-' + t.id }); });
        base.filter(function (c) { return hit(c.t + ' ' + (c.s || '')); }).slice(0, 8).forEach(function (c) { items.push(c); });
      }
      items = items.slice(0, 40); sel = 0; list.innerHTML = '';
      if (!items.length) list.appendChild(h('p', { class: 'muted', style: { padding: '14px' } }, J.ready(['topics', 'bank', 'research']) ? 'Nothing matches these words. Try a surname, a title, a dynasty or a year.' : 'The full index is loading.'));
      var g = '';
      items.forEach(function (it, i) {
        if (it.g !== g) { g = it.g; list.appendChild(h('div', { class: 'grp' }, g)); }
        list.appendChild(h('button', { class: 'hit', role: 'option', id: 'hit-' + i, tabindex: '-1', 'aria-selected': String(i === 0), onmousemove: function () { mark(i); }, onclick: function () { run(it); } }, U.icon(it.ic, 18), h('span', null, h('b', null, it.t), it.s ? h('small', null, it.s) : null)));
      });
      if (items.length) input.setAttribute('aria-activedescendant', 'hit-0'); else input.removeAttribute('aria-activedescendant');
    }
    function mark(i) { if (i === sel) return; var a = document.getElementById('hit-' + sel), b = document.getElementById('hit-' + i); if (a) a.setAttribute('aria-selected', 'false'); if (b) { b.setAttribute('aria-selected', 'true'); b.scrollIntoView({ block: 'nearest' }); } sel = i; input.setAttribute('aria-activedescendant', 'hit-' + i); }
    input.addEventListener('input', draw);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); mark(Math.min(items.length - 1, sel + 1)); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); mark(Math.max(0, sel - 1)); }
      else if (e.key === 'Enter' && items[sel]) { e.preventDefault(); run(items[sel]); }
    });
    draw(); input.focus();
    J.need(['topics', 'bank', 'atlas', 'diagrams', 'research', 'search']).then(function () { if (openPal === shut) draw(); }, function () {});
  };
  function label(r) {
    if (J.ROUTES[r]) return J.ROUTES[r].hub || J.ROUTES[r].d || r === 'today' ? J.ROUTES[r].t : '';
    if (r.indexOf('learn-') === 0) { var t = J.topic(r.slice(6)); return t ? t.t : ''; }
    if (r.indexOf('unit-') === 0) { var u = J.unit(r.slice(5)); return u ? J.unitLabel(u, 1) : ''; }
    return '';
  }
  U.routeLabel = label;
})(window.JRF);
