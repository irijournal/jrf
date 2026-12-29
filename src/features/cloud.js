/* The screens of the account: sign-in and registration, the dashboard, moving a record into the account, backups,
   versions, devices, activity and the reader's own data. The administration of students is in cloud-owner.js.
   What an account may see and do is decided by the database (supabase/migrations), not here.
   In the simple form of the accounts (src/brand.js) only the sign-in, one page for the workspace and one for the account
   itself are used; they are marked with PLAIN. */
(function (J) {
  'use strict';
  var U = J.UI, h = U.h, A = J.accounts, C = J.cloud, X = J.cloudAuth, V = (J.VC = {}), AREA = (V.AREA = {}), KEYS = (V.KEYS = C.COLLECTIONS.map(function (c) { AREA[c[0]] = c[1]; return c[0]; })), PLAIN = J.cloudPlain(), count = 0;

  /* ---------- small parts, shared with cloud-owner.js ---------- */
  function two(n) { return ('0' + n).slice(-2); }
  function day(d) { return d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate()); }
  function when(t) {
    if (!t) return ''; var d = new Date(t), n = J.date.num() - J.date.num(day(d));
    return (n === 0 ? 'today' : n === 1 ? 'yesterday' : U.date(d, { y: 1 })) + ' at ' + d.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });
  }
  function on(t) { return t ? U.date(new Date(t), { y: 1 }) : ''; }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function say(e, out) { var t = X.say(e); if (out) out.textContent = t; else U.toast(t, 7000); }
  /* Runs an order. The button rests until the answer is there, and a failure is explained. */
  function run(b, fn, out) {
    if (b.disabled) return Promise.resolve(); b.disabled = true; b.setAttribute('aria-busy', 'true'); if (out) out.textContent = '';
    function free() { b.disabled = false; b.removeAttribute('aria-busy'); }
    return Promise.resolve().then(fn).then(function (r) { free(); return r; }, function (e) { free(); say(e, out); });
  }
  function button(label, fn, cls) { var b = h('button', { class: 'btn ' + (cls || ''), type: 'button', onclick: function () { run(b, fn); } }, label); return b; }
  /* Fetches something from the account and draws it. draw(result, again) */
  function load(box, get, draw) {
    function again() { load(box, get, draw); } if (!box.firstChild) box.appendChild(U.loading());
    Promise.resolve().then(get).then(function (r) { if (!document.contains(box)) return; box.innerHTML = ''; draw(r, again); }, function (e) {
      if (!document.contains(box)) return; box.innerHTML = ''; box.appendChild(U.notice('warn', X.say(e), h('button', { class: 'btn small', type: 'button', style: { justifySelf: 'start' }, onclick: function () { box.innerHTML = ''; again(); } }, 'Try again')));
    });
    return box;
  }
  /* A table without the columns in which there is nothing but noughts */
  function filled(head, rows) { var use = head.map(function (_, i) { return !i || i === head.length - 1 || rows.some(function (r) { return r[i]; }); }), only = function (r) { return r.filter(function (_, i) { return use[i]; }); }; return [only(head), rows.map(only)]; }
  function counts(c) { return KEYS.filter(function (k) { return (c || {})[k]; }).map(function (k) { return AREA[k] + ' ' + U.num(c[k]); }).join(', ') || 'Empty'; }
  function size(b) { return b > 1048576 ? (b / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB'; }
  function field(label, input, hint) { input.id = input.id || 'fd-' + (++count); return h('div', { class: 'field' }, h('label', { for: input.id }, label, hint ? h('span', { class: 'hint' }, ' ' + hint) : null), input.wrap || input); }
  function text(type, auto, more) { return h('input', Object.assign({ class: 'input', type: type, autocomplete: auto }, more)); }
  function mailField(v, auto) { return text('email', auto || 'username', { inputmode: 'email', autocapitalize: 'off', spellcheck: 'false', required: true, value: v || '' }); }
  /* A password that can be shown while it is typed */
  function passField(auto) {
    var i = text('password', auto, { required: true }), b = h('button', { type: 'button', class: 'iconbtn', 'aria-label': 'Show the password', 'aria-pressed': 'false', onclick: function () { var show = i.type === 'password'; i.type = show ? 'text' : 'password'; b.setAttribute('aria-pressed', String(show)); b.innerHTML = ''; b.appendChild(U.icon(show ? 'eyeoff' : 'eye', 20)); i.focus(); } }, U.icon('eye', 20));
    i.wrap = h('div', { class: 'pass' }, i, b); return i;
  }
  /* o: rows, verb, doing, check() answers [field, sentence] when something is missing, run() */
  function form(o) {
    var err = h('p', { class: 'small bad-text', role: 'alert' }), b = h('button', { class: 'btn primary ' + (o.big === false ? '' : 'big'), type: 'submit', style: o.big === false ? { justifySelf: 'start' } : null }, o.verb);
    return h('form', { class: 'stack', novalidate: true, onsubmit: function (e) {
      e.preventDefault(); if (b.disabled) return; err.textContent = ''; var bad = o.check && o.check(); if (bad) { err.textContent = bad[1]; bad[0].focus(); return; }
      b.disabled = true; b.textContent = o.doing || o.verb; function free() { b.disabled = false; b.textContent = o.verb; }
      Promise.resolve().then(o.run).then(function (r) { if (r !== 'leaving') free(); }, function (x) { free(); err.textContent = X.say(x); });
    } }, o.rows, err, b);
  }
  function link(label, fn) { return h('button', { type: 'button', class: 'linkish', onclick: fn }, label); }
  function wrong(m) { return !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m.value.trim()); }
  function figures(S) {
    var l = Object.keys(S.topics || {}).filter(function (k) { return S.topics[k].st >= 2; }).length, q = 0, n = Object.keys(S.notes || {}).filter(function (k) { return S.notes[k]; }).length + (S.dump || []).length; for (var d in S.log || {}) q += S.log[d].q || 0;
    return U.list([l ? U.n(l, 'topic') + ' studied' : '', q ? U.n(q, 'question') + ' answered' : '', n ? U.n(n, 'note') : '', (S.mocks || []).length ? U.n(S.mocks.length, 'paper') + ' taken' : ''].filter(Boolean)) || 'a few entries';
  }
  V.kit = { when: when, on: on, cap: cap, say: say, run: run, button: button, load: load, counts: counts, size: size, field: field, text: text, form: form, link: link, wrong: wrong };

  /* What has to be drawn again when the state of the synchronisation changes */
  var watched = [], shown = '', moving = null, failed = '';
  function watch(el, fn) { watched.push([el, fn]); fn(); return el; }
  function group() { var s = J.cloudState; return /^(opening|fresh|signed-out|stopped)$/.test(s.state) ? s.state + s.why : X.info ? 'open' : 'waiting'; }
  function mine() { return /^#workspace(-|$)/.test(location.hash); }
  J.on('cloud', function () { watched = watched.filter(function (w) { return document.contains(w[0]); }); if (mine() && !moving && shown !== group()) { U.route(); return; } watched.forEach(function (w) { w[1](); }); });

  /* ---------- signing in ---------- */
  var GOOGLE = '<svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';
  function google(before) { var out = h('p', { class: 'small bad-text', role: 'alert' }), b = h('button', { type: 'button', class: 'btn big', onclick: function () { b.disabled = true; out.textContent = ''; Promise.resolve().then(before).then(X.google).catch(function (e) { b.disabled = false; say(e, out); }); } }, h('span', { html: GOOGLE, style: { display: 'inline-flex' } }), 'Continue with Google'); return [b, out]; }
  function head(line) { return [h('h1', { class: 'sign-name' }, U.brand()), h('p', { class: 'muted' }, line)]; }

  var CARD = {
    'sign-in': function (o, go, after) {
      var m = mailField(o.mail), p = passField('current-password');
      return [head('Your academic workspace, everywhere.'), o.note ? U.notice('warn', o.note) : null, h('h2', null, 'Continue with Email'),
        form({ rows: [field('Email address', m), field('Password', p)], verb: 'Sign in', doing: 'Signing in', check: function () { return wrong(m) ? [m, 'Enter the address of your account.'] : !p.value ? [p, 'Enter your password.'] : null; }, run: function () { return X.signIn(m.value, p.value).then(after); } }),
        PLAIN ? null : [h('div', { class: 'or' }, 'or'), google()], h('div', { class: 'row between' }, link('Forgot password?', function () { o.mail = m.value; go('reset'); }), link('Create account', function () { o.mail = m.value; go('register'); })), o.back ? h('button', { type: 'button', class: 'btn ghost', onclick: o.back }, 'Back') : null];
    },
    register: function (o, go, after) {
      var n = text('text', 'name', { maxlength: '80' }), m = mailField(o.mail, 'email'), p = passField('new-password'), c = text('text', 'off', { value: X.invite(), placeholder: 'XXXX-XXXX-XXXX', autocapitalize: 'characters', spellcheck: 'false' }), way = 'approval', rule = h('p', { class: 'small muted' }), code = field('Invitation code', c, 'if you have received one');
      function ways(w) { way = w; code.hidden = w === 'open'; rule.textContent = w === 'invitation' ? 'New accounts are opened by invitation. Enter the code you have received, or use the address to which it was sent.' : w === 'open' ? '' : 'The owner of the platform approves new accounts. With an invitation the account opens at once.'; }
      if (PLAIN) { ways('open'); c.value = ''; } else { ways(way); X.platform().then(function (i) { ways(i.registration); }, function () {}); }
      return [head('Your academic workspace, everywhere.'), h('h2', null, 'Create account'),
        form({ rows: [field('Name', n), field('Email address', m), field('Password', p, 'at least eight characters'), code, rule], verb: 'Create account', doing: 'Creating the account',
          check: function () { return !n.value.trim() ? [n, 'Enter your name.'] : wrong(m) ? [m, 'Enter an address that you can open. A message is sent to it.'] : p.value.length < 8 ? [p, 'Choose a password with at least eight characters.'] : null; },
          run: function () { X.invite(c.value); return X.register(n.value, m.value, p.value).then(function (r) { if (r.state === 'sent' || r.state === 'known') { o.mail = m.value.trim(); go(r.state); return; } return after(r); }); } }),
        PLAIN ? null : [h('div', { class: 'or' }, 'or'), google(function () { X.invite(c.value); })],
        h('p', { class: 'small muted' }, 'The account stores your name, your address and your study record: topics, answers, notes, saved questions, test results and settings. ' + (PLAIN ? 'Other readers cannot open it. Whoever administers the database could technically read it. You can download the record, or remove it from the account, at any time.' : 'The owner of the platform can see your progress and test results, but not the text of your notes. You can download or delete everything at any time.')),
        h('div', { class: 'row between' }, h('span', { class: 'small muted' }, 'Already registered?'), link('Sign in', function () { o.mail = m.value; go('sign-in'); }))];
    },
    sent: function (o, go) {
      return [h('h1', null, 'Confirm your address'), h('p', null, 'A message has been sent to ', h('b', null, o.mail), '. Open the link in it, on this device or on another one. The account opens after that.'), h('p', { class: 'small muted' }, 'It can take a few minutes. If nothing arrives, look among the unwanted messages before asking for another one.'),
        h('div', { class: 'row' }, h('button', { type: 'button', class: 'btn primary', onclick: function () { go('sign-in'); } }, 'Sign in'), button('Send the message again', function () { return X.resend(o.mail).then(function () { U.toast('Another message is on its way'); }); }))];
    },
    known: function (o, go) {
      return [h('h1', null, 'This address already has an account'), h('p', null, 'There is an account with ', h('b', null, o.mail), PLAIN ? '. Sign in with it, or choose a new password if you have forgotten the old one.' : '. If it was opened with Google, continue with Google. Both ways lead to the same workspace.'),
        h('div', { class: 'row' }, h('button', { type: 'button', class: 'btn primary', onclick: function () { go('sign-in'); } }, 'Sign in'), h('button', { type: 'button', class: 'btn', onclick: function () { go('reset'); } }, 'Set a new password'))];
    },
    reset: function (o, go) {
      var m = mailField(o.mail, 'email'), box = h('div', { class: 'stack' });
      box.appendChild(form({ rows: [field('Email address', m)], verb: 'Send the link', doing: 'Sending', check: function () { return wrong(m) ? [m, 'Enter the address of your account.'] : null; }, run: function () { return X.forgot(m.value).then(function () { o.mail = m.value.trim(); box.innerHTML = ''; box.appendChild(U.notice('good', 'If there is an account with ' + o.mail + ', a message with a link is on its way. The link opens a page on which you choose the new password.')); }); } }));
      return [h('h1', null, 'Set a new password'), h('p', { class: 'muted' }, 'A link is sent to your address. Your record is not affected.'), box, h('div', null, link('Return to the sign-in', function () { o.mail = m.value; go('sign-in'); }))];
    },
    pending: function (o, go, after, r) {
      var c = text('text', 'off', { placeholder: 'XXXX-XXXX-XXXX', autocapitalize: 'characters', spellcheck: 'false' }), bad = r && r.info && r.info.invitation === 'invalid'; if (bad) X.invite('');
      return [h('h1', null, 'Waiting for approval'), h('p', null, 'Your address is confirmed. The owner of the platform now has to approve the account. You can go on studying in this browser until then, and bring that record into the account afterwards.'), bad ? U.notice('warn', 'The invitation code is not valid. It may have expired, been used already, or belong to another address.') : null,
        form({ rows: [field('Invitation code', c, 'opens the account at once')], verb: 'Use the code', doing: 'Checking', big: false, check: function () { return !c.value.trim() ? [c, 'Enter the code you have received.'] : null; }, run: function () { X.invite(c.value); return X.enter().then(after); } }),
        h('div', { class: 'row' }, button('Look again', function () { return X.enter().then(function (x) { if (x.state === 'pending') U.toast('The account has not been approved yet'); return after(x); }); }), h('button', { type: 'button', class: 'btn ghost', onclick: function () { X.giveUp(); go('sign-in'); } }, 'Use another account'))];
    },
    paused: function (o, go) { return [h('h1', null, 'This account is paused'), h('p', null, 'The owner of the platform has paused the account. Nothing in it has been deleted. Write to the owner if you think this is a mistake.'), h('div', null, h('button', { type: 'button', class: 'btn', onclick: function () { X.giveUp(); go('sign-in'); } }, 'Use another account'))]; },
    /* There is a used record in this browser that belongs to no account yet */
    choose: function (o, go, after, r) {
      var S = J.S(), a = A.active(), who = (a && a.name) || S.profile.name || '';
      return [h('h1', null, 'A record is already here'), h('p', null, (who ? 'The record of ' + who + ' in this browser' : 'The record in this browser') + ' holds ' + figures(S) + '. What should happen to it?'),
        h('div', { class: 'choice2' }, h('button', { type: 'button', class: 'btn primary big', onclick: function () { X.keep(r.info); } }, 'Bring it into my account'), h('p', { class: 'small muted' }, PLAIN ? 'It is joined with the record in your account. Nothing is deleted, neither here nor there, and a copy of the present state is kept in this browser.' : 'You first see a summary of both records. Nothing in this browser is deleted.'),
          h('button', { type: 'button', class: 'btn big', onclick: function () { X.separate(r.info); } }, 'Keep it separate'), h('p', { class: 'small muted' }, 'It stays in this browser under its own name, and the account opens beside it. Choose this when the record belongs to somebody else.')),
        h('div', null, link('Cancel and sign out', function () { X.giveUp(); go('sign-in'); }))];
    }
  };
  /* Outside the shell every card shows whose page it is */
  function topline(card) { if (!card.closest('.shell') && !card.querySelector('.sign-name')) card.insertBefore(h('div', { class: 'sign-top' }, U.brand()), card.firstChild); }
  /* Draws one of these cards into a box. o: mail, note, go(mode) to move on, back() */
  V.enter = function (box, mode, o, r) {
    o = o || {}; box.innerHTML = '';
    function go(m, r2) { if (o.go && CARD[m] && /^(sign-in|register|reset)$/.test(m)) { V.mail = o.mail; o.go(m); } else V.enter(box, m, o, r2); }
    function after(x) { if (!x || x.state === 'go') return 'leaving'; V.enter(box, x.state, o, x); return 'leaving'; }
    var card = h('div', { class: 'login-card sign-card' }); U.add(card, CARD[mode](o, go, after, r)); box.appendChild(card); topline(card);
    var f = card.querySelector('input'); if (f && !('ontouchstart' in window)) { if (f.value) f = card.querySelector('input[type=password]') || f; setTimeout(function () { if (document.contains(f) && !card.contains(document.activeElement)) f.focus(); }, 0); }
  };
  ['sign-in', 'register', 'reset'].forEach(function (mode) {
    V[mode] = function (root) {
      var a = A.active(), box = h('div', { class: 'login-mid' }); root.classList.add('narrow');
      if (a && a.cloud && J.cloudState.state !== 'signed-out' && mode !== 'reset') { root.appendChild(U.empty('You are signed in', 'This browser is connected with the account of ' + (a.mail || a.name) + '.', h('div', { class: 'row' }, h('a', { class: 'btn primary', href: '#workspace' }, 'Open the workspace'), h('a', { class: 'btn', href: '#account' }, 'Use another account')))); return; }
      var o = { mail: V.mail || (a && a.mail) || '', go: function (m) { U.go(m); } }; root.appendChild(box); V.mail = '';
      if (mode !== 'sign-in' || (a && a.cloud)) { V.enter(box, mode, o); return; }
      box.appendChild(U.loading()); X.waiting().then(function (r) { if (!document.contains(box)) return; if (r && r.state === 'go') return; V.enter(box, r ? r.state : mode, o, r); }, function () { if (document.contains(box)) V.enter(box, mode, o); });
    };
  });
  /* The page was opened from a link or from Google, and there is no shell around it yet */
  V.alone = function (box, on, e, r) {
    box.innerHTML = ''; var mid = h('div', { class: 'login-mid' }); box.appendChild(mid); function leave() { on(); }
    var o = { back: leave }; if (r) { V.enter(mid, r.state, o, r); mid.appendChild(h('button', { type: 'button', class: 'btn ghost', onclick: leave }, 'Continue without the account')); return; } o.note = X.say(e); V.enter(mid, 'sign-in', o);
  };
  V.newPassword = function (box, next) {
    box.innerHTML = ''; var p = passField('new-password'), mid = h('div', { class: 'login-mid' }, h('div', { class: 'login-card sign-card' }, h('h1', null, 'Choose a new password'), form({ rows: [field('New password', p, 'at least eight characters')], verb: 'Save the password', doing: 'Saving', check: function () { return p.value.length < 8 ? [p, 'Choose a password with at least eight characters.'] : null; }, run: function () { return X.password(p.value).then(function () { U.toast('The new password is saved'); next(); return 'leaving'; }); } }))); box.appendChild(mid); topline(mid.firstChild); p.focus();
  };

  /* ---------- the frame of the workspace screens ---------- */
  function sync() {
    var el = h('section', { class: 'ws-sync', 'aria-label': 'Cloud sync' });
    return watch(el, function () {
      var s = J.cloudState, E = X.engine, n = s.state === 'waiting' && E && E.linked() ? E.waiting() : 0; el.innerHTML = '';
      U.add(el, [J.cloudDot(), h('div', { class: 'ws-sync-t', role: 'status' }, h('b', null, 'Last cloud sync: ' + (s.at ? when(s.at) : 'not yet')), h('span', { class: 'small muted' }, J.cloudWords() + (n ? '. ' + cap(U.n(n, 'entry waits', 'entries wait')) : '') + '.')),
        (E ? E.linked() : s.state === 'waiting') ? h('button', { class: 'btn small', type: 'button', disabled: /working|opening/.test(s.state) ? true : null, onclick: function () { X.now().then(function (E) { U.toast(E.state === 'synced' ? 'Everything is stored in the account' : J.cloudWords()); }, function (e) { U.toast(X.say(e)); }); } }, 'Synchronise now') : null]);
    });
  }
  var WHY = { 'too-large': 'is too large', full: 'does not fit, because the account has reached its limit', 'bad-record': 'could not be read by the account' };
  /* What needs an answer or an action of the reader */
  function open() {
    var el = h('div', { class: 'stack ws-open' });
    return watch(el, function () {
      var s = J.cloudState, E = X.engine, i = X.info || {}, bad = E ? Object.keys(E.refused) : []; el.innerHTML = '';
      if (s.state === 'fresh') el.appendChild(U.notice('warn', 'The record in this browser is not in your account yet.', h('a', { class: 'btn small', style: { justifySelf: 'start' }, href: '#workspace-move' }, 'Look at it and decide')));
      if (s.state === 'ask') el.appendChild(U.notice('bad', h('div', { class: 'stack' }, h('b', null, cap(U.n(E.gone, 'entry is', 'entries are')) + ' missing from this browser'), h('p', null, 'The account still holds them, and nothing is changed there until you answer. Entries disappear like this when data of the browser were cleared.')), h('div', { class: 'row' }, button('Bring them back', function () { return E.answer(false); }, 'primary'), button('I deleted them on purpose', function () { return E.answer(true); }))));
      if (s.state === 'full') el.appendChild(U.notice('bad', 'This browser has no room left for the record. Free some space, for example by removing your own books or an account you no longer use here. Your account is not affected.'));
      if (s.conflicts) el.appendChild(U.notice('warn', cap(U.n(s.conflicts, 'entry has', 'entries have')) + ' two versions, written on different devices. Both are kept until you decide.', h('a', { class: 'btn small', style: { justifySelf: 'start' }, href: '#workspace-versions' }, 'Compare the versions')));
      if (bad.length) el.appendChild(U.notice('warn', h('div', null, h('p', null, cap(U.n(bad.length, 'entry', 'entries')) + ' could not be stored in the account and ' + (bad.length === 1 ? 'exists' : 'exist') + ' only here:'), h('ul', null, bad.slice(0, 5).map(function (id) { var p = C.split(id); return h('li', null, V.title(p.k, p.i) + ' ' + (WHY[E.refused[id].why] || '') + '.'); })))));
      if (i.waiting) el.appendChild(U.notice('', cap(U.n(i.waiting, 'registration waits', 'registrations wait')) + ' for your approval.', h('a', { class: 'btn small', style: { justifySelf: 'start' }, href: '#workspace-students' }, 'Open the students')));
    });
  }
  function closed(root, why, i) {
    if (why === 'account-empty') {
      U.add(root, [h('h1', null, 'Your account holds no record'), h('p', null, 'It was removed there, perhaps from another device. The record in this browser is complete: ' + figures(J.S()) + '.'),
        h('div', { class: 'row' }, button('Store this record in the account', function () { return X.anew(); }, 'primary'), h('button', { class: 'btn', type: 'button', onclick: file }, 'Download the record'), h('button', { class: 'btn ghost', type: 'button', onclick: leave }, 'Sign out'))]); return;
    }
    var own = i && i.leave_own; root.appendChild(h('h1', null, why === 'account-leaving' ? 'This account will be deleted' : why === 'account-paused' ? 'This account is paused' : 'The account is not open'));
    root.appendChild(h('p', null, why === 'account-leaving' ? (own ? 'You asked for the deletion. It is carried out on ' : 'The owner of the platform has closed this account. It is deleted on ') + on(i.leave_at) + ', with everything stored in it. Until then the record can be read and downloaded, but nothing new is stored.' : X.say({ code: why })));
    root.appendChild(h('p', { class: 'muted' }, 'The record in this browser is still here and can be used without the account.'));
    root.appendChild(h('div', { class: 'row' }, why === 'account-leaving' && own ? button('Keep the account', function () { return X.rpc('cancel_deletion').then(function () { return X.start(); }); }, 'primary') : null, h('button', { class: 'btn', type: 'button', onclick: file }, 'Download the record'), button('Try again', function () { return X.start(); }), h('button', { class: 'btn ghost', type: 'button', onclick: leave }, 'Sign out')));
  }
  function file() { J.download(J.BRAND.slug + '-backup-' + J.date.today() + '.json', J.exportData(), 'application/json'); }
  /* A connected account is needed. While it is being opened the screen waits; otherwise it says what can be done. */
  function ready(root, draw) {
    var a = A.active(), s = J.cloudState, i = X.info; shown = group();
    if (!a || !a.cloud) { root.classList.add('narrow'); root.appendChild(U.empty('This record is not connected with an account', 'With an account the same record opens on every device' + (PLAIN ? '' : ' and is backed up') + '. What is stored in this browser stays as it is until you decide.', h('div', { class: 'row' }, h('a', { class: 'btn primary', href: '#sign-in' }, 'Sign in'), h('a', { class: 'btn', href: '#register' }, 'Create account')))); return; }
    if (s.state === 'signed-out') { root.classList.add('narrow'); var box = h('div', { class: 'login-mid' }); root.appendChild(box); V.enter(box, 'sign-in', { mail: a.mail, note: X.say({ code: s.why || 'signed-out' }) }); return; }
    if (s.state === 'stopped') { root.classList.add('narrow'); closed(root, s.why, i); return; }
    if (s.state === 'off') { root.appendChild(U.loading()); X.start(); return; }
    if (s.state === 'opening') { root.appendChild(U.loading()); return; }
    if (!i) { root.appendChild(U.pageHead('Your workspace')); root.appendChild(sync()); root.appendChild(U.notice('warn', 'The account cannot be reached at present. The record in this browser is complete and can be used as usual; what you change is sent as soon as the connection returns.')); return; }
    draw(i);
  }
  V.ready = ready; V.sync = sync; V.notices = open;
  function back(label) { return h('p', null, h('a', { href: '#workspace' }, label || 'Return to the dashboard')); }

  /* ---------- the dashboard ---------- */
  V.workspace = function (root) {
    if (PLAIN) { simple(root); return; }
    ready(root, function (i) {
      var owner = i.role === 'owner', S = J.S(), grid = h('div', { class: 'ws-grid' }), skins = { auto: 'follows the device', light: 'Harbor', dark: 'Night', meadow: 'Meadow', sepia: 'Archive', contrast: 'High contrast' };
      root.appendChild(U.pageHead(owner ? 'Owner dashboard' : 'Your workspace', owner ? 'Your own study record, the accounts of your students, and the protection of both.' : 'The same record on every device you sign in to: topics, answers, notes, saved questions, tests and settings.'));
      root.appendChild(sync()); root.appendChild(open());
      function card(ic, title, line, href, now, get) { var f = h('span', { class: 'ws-fig' }, now || '…'); grid.appendChild(h('a', { class: 'ws-card', href: '#' + href }, h('span', { class: 'ws-ic' }, U.icon(ic, 26)), h('span', { class: 'ws-t' }, h('b', null, title), h('span', { class: 'muted' }, line), f))); if (get) get().then(function (t) { f.textContent = t; }, function () { f.textContent = 'Not available without a connection'; }); }
      card('vault', 'Cloud Backup', 'Back up, compare and restore', 'workspace-backup', i.snapshot_at ? 'Last backup ' + when(i.snapshot_at) : 'No backup yet', function () { return X.rpc('list_snapshots').then(function (l) { return l.length ? 'Last backup ' + when(l[0].at) + ', ' + U.num(l.length) + ' kept' : 'No backup yet'; }); });
      if (owner) card('portrait', 'Students', 'Accounts and records', 'workspace-students', '', function () { return X.rpc('owner_overview').then(function (o) { var a = o.accounts || {}; return U.n(a.active || 0, 'active account') + (a.pending ? ', ' + a.pending + ' waiting' : '') + (o.invitations ? ', ' + U.n(o.invitations, 'open invitation') : ''); }).then(cap); });
      card('book', 'My Workspace', 'Personal JRF study', 'today', cap(U.n(J.learnedCount(), 'topic')) + ' studied, ' + U.n(J.totalQ(), 'answer'));
      card('repeat', 'Device Sync', 'Sync status and devices', 'workspace-devices', '', function () { return X.rpc('list_devices').then(function (l) { return cap(U.n(l.filter(live).length, 'device')) + ' signed in'; }); });
      card('sliders', 'Preferences', 'One-time customisation', 'tweaks', 'Theme ' + (skins[S.prefs.skin] || S.prefs.skin) + ', text ' + S.prefs.size + ' px');
      card('clock', 'Activity History', 'Changes and restoration', 'workspace-activity', '', function () { return X.rpc('list_activity', { p_limit: 1 }).then(function (l) { return l.length ? said(l[0]) + ', ' + when(l[0].at) : 'Nothing recorded yet'; }); });
      root.appendChild(grid);
      root.appendChild(h('p', { class: 'muted' }, 'Signed in as ', h('b', null, i.email), i.student_no ? ', student number ' + i.student_no : '', i.cohort ? ', ' + i.cohort : '', '. ', h('a', { href: '#workspace-profile' }, 'Name, password, signing out and deletion'), '.'));
    });
  };

  /* The same page in the simple form: one record on every device, without backups and devices in the account */
  function simple(root) {
    ready(root, function (i) {
      var S = J.S(), n = Object.keys(S.notes || {}).filter(function (k) { return S.notes[k]; }).length + (S.dump || []).length, lost = J.lostNotice();
      root.classList.add('narrow'); root.appendChild(U.pageHead('Your workspace', 'The same record on every device you sign in to: topics, answers, notes, saved questions, tests and settings.'));
      root.appendChild(sync()); root.appendChild(open()); if (lost) root.appendChild(lost);
      root.appendChild(h('div', { class: 'stat-row' }, U.stat(U.num(J.totalQ()), 'questions answered'), U.stat(J.learnedCount(), 'topics studied'), U.stat(n, n === 1 ? 'note' : 'notes')));
      root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Continue on another device'), h('ol', null, h('li', null, 'Open ', h('b', null, J.BRAND.links.site.replace(/^https?:\/\/|\/$/g, '')), ' on the other device.'), h('li', null, 'Choose Sign in, and enter ', h('b', null, i.email), ' with your password.'), h('li', null, 'Your record opens there. From then on a change made on one device appears on the other within a few minutes, or at once with the button Synchronise now.')),
        h('p', { class: 'small muted' }, 'Work without a connection is kept in the browser and sent later. When the same note was changed on two devices, both texts stay in it.')));
      root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Safety and settings'), h('p', { class: 'muted' }, ['The account holds the newest state of the record. Earlier copies are kept in each browser and listed under ', h('a', { href: '#tweaks' }, 'Settings'), '. For a copy that depends on nobody, download the record as a file now and then.']),
        h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: file }, 'Download the record'), h('a', { class: 'btn ghost', href: '#workspace-profile' }, 'Password, signing out and removal'))));
      root.appendChild(h('section', { class: 'card' }, h('h2', null, 'A second record'), h('p', { class: 'muted' }, 'Beside your own record the account can hold another one, for example to go through the platform as a student would. Each has its own progress, notes and settings.'),
        U.seg([['personal', 'My own record'], ['student', 'The second record']], J.workspace(), function (v) { if (J.switchWorkspace(v)) location.reload(); }, 'Record in use')));
    });
  }

  /* ---------- bringing the record of this browser into the account ---------- */
  var STEPS = [['copy', 'The record of this browser is set aside in the account'], ['join', 'Both records are joined'], ['send', 'The result is stored in the account'], ['test', 'A backup is made, read back and compared']];
  function progress(root) {
    var ol = h('ol', { class: 'ws-steps', role: 'status' }); root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Moving the record'), ol, h('p', { class: 'muted' }, 'Please keep this page open.')));
    watch(ol, function () { if (!moving) return; var at = STEPS.findIndex(function (s) { return s[0] === moving.at; }); ol.innerHTML = ''; STEPS.forEach(function (s, i) { ol.appendChild(h('li', { class: i < at ? 'done' : i === at ? 'here' : '' }, h('span', { class: 'mk', 'aria-hidden': 'true' }, i < at ? U.icon('check', 18) : null), s[1], h('span', { class: 'visually-hidden' }, i < at ? ', done' : i === at ? ', in progress' : ''))); }); });
  }
  function begin() {
    moving = { at: 'copy' }; failed = ''; U.route();
    X.connect(function (s) { if (!moving) return; moving.at = s; watched.forEach(function (w) { if (document.contains(w[0])) w[1](); }); }).then(function () { moving = null; U.route(); }, function (e) { moving = null; failed = X.say(e); U.route(); });
  }
  function tested(r) {
    var c = r.counts || {}, rows = KEYS.filter(function (k) { return c[k]; }).map(function (k) { return [AREA[k], c[k].read, c[k].present, c[k].identical]; });
    return h('section', { class: 'card' }, h('h2', null, r.state === 'verified' ? 'The record is in your account' : 'The record is stored, the test is not finished'),
      h('p', null, r.state === 'verified' ? 'Every entry of this browser was found again in the account, and a backup made from it could be read back completely. Nothing in this browser was deleted.' : 'The account has received the record, but the comparison found differences. The record in this browser stays as it is, and the comparison is repeated the next time the platform is opened.'),
      rows.length ? U.table(['Area', 'Entries of this browser', 'Found in the account', 'Unchanged'], rows) : null, h('p', { class: 'small muted' }, 'Entries that are found but not unchanged were joined with what the account already held.'), h('div', { class: 'row' }, h('a', { class: 'btn primary', href: '#workspace' }, 'Open the dashboard'), J.cloudState.conflicts ? h('a', { class: 'btn', href: '#workspace-versions' }, 'Compare two versions') : null));
  }
  V['workspace-move'] = function (root) {
    ready(root, function () {
      root.appendChild(U.pageHead('Bring this record into the account', 'The record of this browser and the record in the account are joined. Nothing in this browser is deleted.'));
      if (moving) { progress(root); return; } if (failed) root.appendChild(U.notice('bad', failed + ' Nothing was lost. The move can be started again.'));
      if (J.cloudState.state !== 'fresh') { if (X.moved) root.appendChild(tested(X.moved)); else root.appendChild(U.notice('good', 'This browser is connected with the account.')); moves(root); return; }
      var box = h('div', { class: 'stack loose' }); root.appendChild(box);
      load(box, function () { return X.look ? X.look : X.engine.compare(); }, function (x) {
        X.look = x; var rows = KEYS.filter(function (k) { return x.sum[k].total; }).map(function (k) { var s = x.sum[k]; return [AREA[k], s.mine, s.theirs, s.same, s.joined, s.both, s.total]; });
        box.appendChild(h('section', { class: 'card' }, h('h2', null, 'What was found'), h('p', null, 'This browser holds ' + figures(J.S()) + '. The account holds ' + (x.used ? U.n(x.used, 'entry', 'entries') + ' of its own' : 'nothing of its own yet') + '. Nothing has been changed so far.'),
          U.table.apply(null, filled(['Area', 'Only in this browser', 'Only in the account', 'The same in both', 'To be joined', 'Two versions', 'Together'], rows)), h('p', { class: 'small muted' }, 'Figures count single entries, such as one note, one answered question or one day of study. Where the same text was written differently in both places, both versions are kept and you decide later.')));
        box.appendChild(h('section', { class: 'card' }, h('h2', null, 'What happens'), h('ol', null, STEPS.map(function (s) { return h('li', null, s[1] + '.'); })), h('p', { class: 'muted' }, 'The move counts as complete only after the last step. It can be undone afterwards.'),
          h('div', { class: 'row' }, h('button', { class: 'btn primary big', type: 'button', onclick: begin }, 'Join and store'), h('button', { class: 'btn', type: 'button', onclick: file }, 'Save a copy as a file first')),
          h('p', { class: 'small muted' }, 'Does this record belong to somebody else? ', link('Keep it separate', function () { X.apart(); }), '. It then stays in this browser under its own name, and your account opens beside it.')));
      });
    });
  };
  function moves(root) {
    var box = h('section', { class: 'card' }), STATE = { reading: 'not finished', merged: 'stored, not yet tested', verified: 'complete and tested', undone: 'undone' }; root.appendChild(box);
    load(box, function () { return X.rpc('list_moves'); }, function (l) {
      box.appendChild(h('h2', null, 'Records moved into the account')); if (!l.length) { box.appendChild(h('p', { class: 'muted' }, 'No record had to be moved. This browser took over the record of the account.')); return; }
      var first = l.filter(function (m) { return m.state !== 'undone'; })[0];
      box.appendChild(h('ul', { class: 'shelf' }, l.map(function (m) {
        var n = 0; for (var k in m.counts || {}) n += m.counts[k].read || 0;
        return h('li', null, h('div', null, h('span', { class: 'bk' }, cap(when(m.at)) + (m.device ? ', ' + m.device : '')), h('span', { class: 'by' }, cap(STATE[m.state] || m.state) + (n ? ', ' + U.n(n, 'entry', 'entries') : ''))),
          m === first && m.this ? h('span', { class: 'side' }, h('button', { class: 'btn small', type: 'button', onclick: function () { U.confirm('Undo this move?', 'The account returns to the state it had before this browser was connected, and this browser returns to its own record of that time and is signed out. The present state of both is kept as a backup.', 'Undo the move', function () { U.toast('Undoing the move'); X.undoMove(m.id).catch(function (e) { say(e); }); }, true); } }, 'Undo')) : null);
      })));
    });
  }

  /* ---------- backups ---------- */
  var KIND = (V.KIND = { daily: 'Daily backup', manual: 'Backup made by hand', 'before-restore': 'State before a restore', 'before-import': 'State before the record was replaced', 'before-move': 'State before a browser was connected' });
  function named(s) { return s.label || KIND[s.kind] || 'Backup'; }
  function toFile(rows) { return JSON.stringify(C.build(rows)); }
  /* One backup set beside the present state, with the ways to restore it. `api` names the functions, so that the same
     screen serves the reader's own backups and, for the owner, those of a student. */
  V.panel = function (root, s, api) {
    var box = h('div', { class: 'stack loose' }), out = h('div', { class: 'stack', 'aria-live': 'polite' }); root.appendChild(out); root.appendChild(box);
    load(box, function () { return api.compare(s.id); }, function (c, again) {
      var rows = KEYS.filter(function (k) { return c[k]; }), diff = rows.filter(function (k) { return c[k].changed || c[k].lost || c[k].newer; }), pick = {}, mode = 'exact', b; diff.forEach(function (k) { pick[k] = 1; });
      box.appendChild(h('section', { class: 'card' }, h('h2', null, 'Compared with the present state'), rows.length ? U.table(['Area', 'Unchanged', 'Different now', 'Missing now', 'Added since'], rows.map(function (k) { return [AREA[k], c[k].same, c[k].changed, c[k].lost, c[k].newer]; })) : h('p', { class: 'muted' }, 'This backup is empty.')));
      if (!diff.length) { box.appendChild(h('p', { class: 'muted' }, 'The backup and the present state are the same, so there is nothing to restore.')); return; }
      function how(v, t, d) { return h('label', { class: 'checkline' }, h('input', { type: 'radio', name: 'how-' + s.id, checked: mode === v ? true : null, onchange: function () { mode = v; } }), h('span', null, h('b', null, t), h('span', { class: 'small muted', style: { display: 'block' } }, d))); }
      box.appendChild(h('section', { class: 'card' }, h('h2', null, 'Restore'),
        h('fieldset', { class: 'plain stack' }, h('legend', null, h('b', null, 'Which areas')), h('div', { class: 'ws-picks' }, diff.map(function (k) { return h('label', { class: 'checkline' }, h('input', { type: 'checkbox', checked: true, onchange: function (e) { if (e.target.checked) pick[k] = 1; else delete pick[k]; b.disabled = !Object.keys(pick).length; } }), AREA[k]); }))),
        h('fieldset', { class: 'plain stack' }, h('legend', null, h('b', null, 'In what way')), how('exact', 'Return exactly to this backup', 'Entries that were changed receive their earlier content, and entries added since then are removed.'), how('missing', 'Only bring back what is missing', 'Deleted entries return. Everything that exists now stays as it is.')),
        b = h('button', { class: 'btn primary', type: 'button', style: { justifySelf: 'start' }, onclick: function () {
          var areas = Object.keys(pick); U.confirm('Restore this backup?', (areas.length === KEYS.length || areas.length === diff.length ? 'All areas that differ' : U.list(areas.map(function (k) { return AREA[k].toLowerCase(); })).replace(/^./, function (x) { return x.toUpperCase(); })) + ' will be restored from ' + when(s.at) + '. The present state is kept as a backup first, so this can be undone.', 'Restore', function () {
            run(b, function () { return api.restore(s.id, areas, mode); }).then(function (r) { if (!r) return; out.innerHTML = ''; out.appendChild(U.notice('good', cap(U.n(r.changed, 'entry was', 'entries were')) + ' restored. The state before is kept as a backup.', r.changed && r.before ? h('button', { class: 'btn small', type: 'button', style: { justifySelf: 'start' }, onclick: function (e) { run(e.target, function () { return api.restore(r.before, areas, 'exact'); }).then(function (x) { if (!x) return; out.innerHTML = ''; out.appendChild(U.notice('good', 'The restore was undone.')); again(); }); } }, 'Undo the restore') : null)); again(); });
          });
        } }, 'Restore')));
    });
  };
  var api = { compare: function (id) { return X.rpc('compare_snapshot', { p_id: id }); }, restore: function (id, areas, mode) { return X.between(function () { return X.rpc('restore_snapshot', { p_id: id, p_collections: areas, p_mode: mode }); }); } };
  /* Reads a backup back and rebuilds a record from it, without touching the present one */
  function test(id) {
    return X.engine.readSnapshot(id).then(function (rows) { var T = C.records(C.build(rows)), bad = 0; rows.forEach(function (r) { var K = C.KINDS[r[1]], x = T[r[1] + '|' + r[2]]; if (K && !K.grow && (!x || x.s !== C.text(r[3]))) bad++; }); return { n: rows.length, bad: bad }; });
  }
  V['workspace-backup'] = function (root, id) {
    ready(root, function (i) {
      if (id) { one(root, id); return; }
      root.appendChild(U.pageHead('Cloud backup', 'A backup is made on every day on which something changes, and before every restore. Each one can be compared with the present state and restored completely or by area.')); root.appendChild(sync());
      var label = text('text', 'off', { maxlength: '100', placeholder: 'For example, before the mock test' }), list = h('div');
      root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Back up now'), form({ rows: [field('Name of the backup', label, 'optional')], verb: 'Make a backup', doing: 'Making the backup', big: false, run: function () { return X.between(function () { return X.rpc('create_snapshot', { p_label: label.value.trim() }); }).then(function () { label.value = ''; U.toast('The backup is stored in your account'); draw(); }); } })));
      root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Backups in the account'), list)); function draw() { load(list, function () { return X.rpc('list_snapshots'); }, show); }
      function show(l) {
        if (!l.length) { list.appendChild(h('p', { class: 'muted' }, 'The first backup is made with the first change.')); return; } var all = l.length <= 12, ul = h('ul', { class: 'shelf' }); list.appendChild(ul);
        function fill() { ul.innerHTML = ''; l.slice(0, all ? l.length : 10).forEach(function (s) { ul.appendChild(h('li', null, h('a', { href: '#workspace-backup-' + s.id }, h('span', { class: 'bk' }, named(s)), h('span', { class: 'by' }, cap(when(s.at)) + (s.device ? ', ' + s.device : '') + (s.by_owner ? ', made by the owner of the platform' : '') + '. ' + counts(s.counts) + '.')), h('span', { class: 'side muted small' }, size(s.bytes)))); }); }
        fill(); if (!all) { var m = h('button', { class: 'btn small', type: 'button', onclick: function () { all = true; fill(); m.remove(); } }, 'Show all ' + l.length); list.appendChild(m); }
      }
      draw(); if (i.role === 'owner') files(root);
      root.appendChild(h('section', { class: 'card' }, h('h2', null, 'A file of your own'), h('p', { class: 'muted' }, 'The file holds the whole record and can be restored without the account, on this website or in a copy of it. The second one adds what the account knows apart from the record: devices, backups and activity.'),
        h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: file }, 'Download the record'), button('Download everything', function () { return X.now().then(function () { return X.rpc('export_account'); }).then(function (x) { x.record = JSON.parse(J.exportData()); J.download(J.BRAND.slug + '-account-' + J.date.today() + '.json', JSON.stringify(x), 'application/json'); }); }), h('a', { class: 'btn ghost', href: '#account' }, 'Restore from a file'))));
      root.appendChild(h('p', null, h('a', { href: '#workspace-versions' }, 'Earlier and deleted versions of single notes'))); root.appendChild(back());
    });
  };
  function files(root) {
    var box = h('section', { class: 'card' }), ul = h('div'); root.appendChild(box); U.add(box, [h('h2', null, 'Weekly files'), h('p', { class: 'muted' }, 'Once a week your whole record is also stored as a file, apart from the database. The last eight are kept.'), ul]);
    load(ul, X.files, function (l) { ul.appendChild(l.length ? h('ul', { class: 'shelf' }, l.map(function (f) { return h('li', null, h('div', null, h('span', { class: 'bk' }, U.date(f.name.slice(0, 10), { y: 1 }))), h('span', { class: 'side' }, button('Download', function () { return X.file(f.name).then(function (t) { J.download(J.BRAND.slug + '-weekly-' + f.name, t, 'application/json'); }); }, 'small'))); })) : h('p', { class: 'muted small' }, 'No weekly file has been stored yet.')); });
  }
  function one(root, id) {
    var box = h('div', { class: 'stack loose' }); root.appendChild(box);
    load(box, function () { return X.rpc('list_snapshots'); }, function (l) {
      var s = l.filter(function (x) { return x.id === id; })[0]; if (!s) { box.appendChild(U.empty('This backup no longer exists', 'It may have been deleted on another device.', h('a', { class: 'btn', href: '#workspace-backup' }, 'See all backups'))); return; }
      U.crumbs([['Workspace', 'workspace'], ['Cloud backup', 'workspace-backup'], [named(s)]]);
      box.appendChild(U.pageHead(named(s), cap(when(s.at)) + (s.device ? ', ' + s.device : '') + '. ' + counts(s.counts) + ', ' + size(s.bytes) + '.')); V.panel(box, s, api);
      box.appendChild(h('section', { class: 'card' }, h('h2', null, 'Test and download'), h('p', { class: 'muted' }, 'The test reads the backup from the account and rebuilds a complete record from it. The present record is not touched.'), h('div', { class: 'row' },
        button('Test this backup', function () { return test(id).then(function (r) { U.toast(r.bad ? cap(U.n(r.bad, 'entry', 'entries')) + ' of ' + U.num(r.n) + ' could not be rebuilt' : 'The backup can be restored: ' + U.n(r.n, 'entry was', 'entries were') + ' read and rebuilt', 7000); }); }),
        button('Download this backup', function () { return X.engine.readSnapshot(id).then(function (rows) { J.download(J.BRAND.slug + '-backup-' + day(new Date(s.at)) + '.json', toFile(rows), 'application/json'); }); }),
        s.kind === 'manual' ? h('button', { class: 'btn ghost', type: 'button', onclick: function () { U.confirm('Delete this backup?', 'Your present record is not affected. The backup cannot be brought back.', 'Delete the backup', function () { X.rpc('delete_snapshot', { p_id: id }).then(function () { U.toast('The backup is deleted'); U.go('workspace-backup'); }, say); }, true); } }, 'Delete this backup') : null)));
      box.appendChild(h('p', null, h('a', { href: '#workspace-backup' }, 'All backups')));
    });
  }

  /* ---------- two versions, and earlier versions ---------- */
  var NOUN = (V.NOUN = { note: 'Note on a topic', 'question-note': 'Note on a question', quick: 'Quick note', mnemonic: 'Mnemonic', lesson: 'Explanations in your own words', 'lesson-draft': 'Draft of an explanation', debate: 'Notes on a debate', 'own-card': 'Card of your own', mindmap: 'Mind map', conceptmap: 'Concept map', drawing: 'Drawing', highlight: 'Highlights', draft: 'Draft of a question', report: 'Correction report', mark: 'Marked question', collection: 'Collection of questions', error: 'Entry of the error notebook', imported: 'Imported question', page: 'Bookmarks in a topic', source: 'Book in the library', vault: 'Entry of the revision vault', topic: 'Topic', answer: 'Answered question', card: 'Flashcard', day: 'Day of study', mock: 'Test result', prefs: 'Settings', profile: 'Study profile', plan: 'Study plan', paper: 'Running paper', set: 'Open question set' });
  V.title = function (k, i) { var t = J.topic && J.topic(String(i)); return (NOUN[k] || 'Entry') + (t ? ': ' + t.t : k === 'collection' ? ': ' + i : ''); };
  function strings(d, out) { if (typeof d === 'string') { if (d.length > 2 && !/^\d{4}-\d\d-\d\d/.test(d)) out.push(d); } else if (d && typeof d === 'object') for (var k in d) if (!/^(k|r|id|at|day|kind|col|_i|u|y)$/.test(k)) strings(d[k], out); return out; }
  function words(k, d) {
    if (d === null || d === undefined) return 'Deleted'; if (typeof d === 'string') return d; var J2 = function (l) { return l.filter(Boolean).join('\n\n'); };
    switch (k) {
      case 'quick': return d.t || ''; case 'mnemonic': return J2([d.t, d.x]); case 'lesson': return J2(d.map(function (x) { return x.t; })); case 'lesson-draft': return d[1] || ''; case 'debate': return J2([d.side, d.a, d.b]); case 'own-card': return J2([d.f, d.b]);
      case 'drawing': return U.n((d.s || []).length, 'stroke'); case 'collection': return U.n(d.length, 'question'); case 'mark': return U.list([d.fav && 'favourite', d.rev && 'for revision', d.amb && 'ambiguous', d.later && 'for later'].filter(Boolean)); case 'error': return J2([d.note, d.res && 'Settled']) || 'Cause: ' + (d.t || 'not chosen'); case 'imported': return J2([d.q].concat(d.o || []));
      default: return strings(d, []).join('\n').slice(0, 4000) || 'No text';
    }
  }
  /* The text of one version; lines that the other version does not contain are marked */
  function shownText(t, other) { var has = {}; String(other || '').split('\n').forEach(function (l) { has[l.trim()] = 1; }); return h('div', { class: 'ws-text' }, t.split('\n').map(function (l) { return h('p', null, l.trim() && !has[l.trim()] ? h('mark', null, l) : l || '\u00a0'); })); }
  V['workspace-versions'] = function (root) {
    ready(root, function () {
      root.appendChild(U.pageHead('Versions', 'Nothing is overwritten silently. When one text was changed on two devices at the same time, both versions stand here until you decide.'));
      var a = h('section', { class: 'card' }), b = h('section', { class: 'card' }); root.appendChild(a); root.appendChild(b); root.appendChild(back());
      load(a, function () { return X.rpc('list_conflicts'); }, function (l, again) {
        J.cloudSet(J.cloudState.state, J.cloudState.why, { conflicts: l.length }); a.appendChild(h('h2', null, 'Two versions of one entry')); if (!l.length) { a.appendChild(h('p', { class: 'muted' }, 'There is nothing to decide.')); return; }
        l.forEach(function (c) {
          var now = words(c.k, c.now), other = words(c.k, c.other), plain = typeof c.now === 'string' && typeof c.other === 'string';
          function settle(choice, data) { return function () { return X.between(function () { return X.rpc('resolve_conflict', { p_id: c.id, p_choice: choice, p_data: data === undefined ? null : data }); }).then(function () { U.toast('Settled'); again(); }); }; }
          a.appendChild(h('article', { class: 'ws-two' }, h('h3', null, V.title(c.k, c.i)), h('div', { class: 'grid2' },
            h('div', { class: 'stack' }, h('p', { class: 'small muted' }, 'In use now' + (c.now_device ? ', written on ' + c.now_device : '') + (c.now_at ? ', ' + when(c.now_at) : '')), shownText(now, other), button('Keep this version', settle('kept'))),
            h('div', { class: 'stack' }, h('p', { class: 'small muted' }, 'The other version' + (c.other_device ? ', written on ' + c.other_device : '')), shownText(other, now), button('Use this version', settle('other')))),
            plain ? button('Keep both, one after the other', settle('both', c.now + '\n\n' + c.other)) : null));
        });
      });
      load(b, function () { return X.rpc('list_versions'); }, function (l) {
        U.add(b, [h('h2', null, 'Earlier and deleted notes'), h('p', { class: 'muted' }, 'Earlier versions of notes and saved questions are kept for ninety days, deleted ones as well.')]); if (!l.length) { b.appendChild(h('p', { class: 'muted small' }, 'No earlier version has been kept yet.')); return; }
        b.appendChild(h('ul', { class: 'shelf' }, l.map(function (v) {
          var open = h('div', { class: 'stack' }), t = words(v.k, v.data).replace(/\s+/g, ' ');
          return h('li', { class: 'ws-ver' }, h('div', null, h('span', { class: 'bk' }, V.title(v.k, v.i), v.deleted ? h('span', { class: 'pill warn', style: { marginLeft: '8px' } }, 'Deleted') : null), h('span', { class: 'by' }, t.length > 140 ? t.slice(0, 140).replace(/\s\S*$/, '') + ' …' : t)),
            h('span', { class: 'side' }, h('button', { class: 'btn small', type: 'button', 'aria-expanded': 'false', onclick: function (e) { var x = e.target, on = x.getAttribute('aria-expanded') === 'true'; x.setAttribute('aria-expanded', String(!on)); open.innerHTML = ''; if (!on) history(open, v); } }, U.n(v.versions, 'earlier version'))), open);
        })));
      });
    });
  };
  function history(box, v) {
    load(box, function () { return X.rpc('record_history', { p_collection: v.c, p_kind: v.k, p_key: v.i }); }, function (l) {
      var cur = l.filter(function (x) { return x.now; })[0] || {}, now = words(v.k, cur.data);
      l.forEach(function (x) { box.appendChild(h('div', { class: 'ws-one' }, h('p', { class: 'small muted' }, (x.now ? 'Now' : cap(when(x.at))) + (x.device ? ', ' + x.device : '')), shownText(words(v.k, x.data), x.now ? null : now), x.now || x.data === null ? null : button('Return to this version', function () { return X.between(function () { return X.rpc('restore_record', { p_collection: v.c, p_kind: v.k, p_key: v.i, p_rev: x.rev }); }).then(function () { U.toast('The earlier version is in use again'); U.route(); }); }, 'small'))); });
    });
  }

  /* ---------- devices ---------- */
  function live(d) { return !d.signed_out_at && !d.revoked_at; }
  V['workspace-devices'] = function (root) {
    ready(root, function () {
      root.appendChild(U.pageHead('Device sync', 'Every device signed in to your account holds the same record. A change is sent a few seconds after it was made, and work without a connection is sent later.')); root.appendChild(sync());
      var box = h('section', { class: 'card' }); root.appendChild(box); root.appendChild(back());
      load(box, function () { return X.rpc('list_devices'); }, function (l, again) {
        var on = l.filter(live), off = l.filter(function (d) { return !live(d); }), rest = on.filter(function (d) { return !d.this; });
        function name(d) { var i = text('text', 'off', { value: d.name, maxlength: '80' }), m = U.modal([h('h2', null, 'Name of the device'), form({ rows: [field('Name', i)], verb: 'Save the name', big: false, check: function () { return !i.value.trim() ? [i, 'Enter a name.'] : null; }, run: function () { return X.rpc('rename_device', { p_target: d.id, p_name: i.value }).then(function () { m.close(); again(); }); } })]); }
        function row(d) {
          return h('li', null, h('div', null, h('span', { class: 'bk' }, d.name || 'Unnamed device', d.this ? h('span', { class: 'pill accent', style: { marginLeft: '8px' } }, 'This device') : null), h('span', { class: 'by' }, live(d) ? (d.sync_at ? 'Last sync ' + when(d.sync_at) : 'Not synchronised yet') + '. Signed in since ' + when(d.since) + '.' : (d.revoked_at ? 'Signed out from another device ' + when(d.revoked_at) : 'Signed out ' + when(d.signed_out_at)) + '.')),
            live(d) ? h('span', { class: 'side row' }, h('button', { class: 'btn small ghost', type: 'button', onclick: function () { name(d); } }, 'Rename'), d.this ? h('button', { class: 'btn small', type: 'button', onclick: leave }, 'Sign out') : h('button', { class: 'btn small', type: 'button', onclick: function () { U.confirm('Sign out this device?', (d.name || 'The device') + ' can no longer open the account and stops synchronising at once. The copy of the record on it is locked, but only removed when it is deleted there. If the device was lost, also change your password.', 'Sign out the device', function () { X.rpc('revoke_device', { p_target: d.id }).then(function () { U.toast('The device is signed out'); again(); }, say); }, true); } }, 'Sign out')) : null);
        }
        box.appendChild(h('h2', null, U.n(on.length, 'active device').replace(/^./, function (x) { return x.toUpperCase(); }))); box.appendChild(h('ul', { class: 'shelf' }, on.map(row)));
        if (rest.length > 1) box.appendChild(h('button', { class: 'btn bad', type: 'button', style: { justifySelf: 'start' }, onclick: function () { U.confirm('Sign out all other devices?', cap(U.n(rest.length, 'device')) + ' will be signed out. Only this one stays connected.', 'Sign out the others', function () { X.rpc('revoke_other_devices').then(function () { U.toast('All other devices are signed out'); again(); }, say); }, true); } }, 'Sign out all other devices'));
        if (off.length) box.appendChild(U.fold('Signed-out devices', h('ul', { class: 'shelf' }, off.map(row)), false, String(off.length)));
      });
    });
  };

  /* ---------- activity ---------- */
  function said(a) {
    var d = a.detail || {}, what = (NOUN[d.kind] || 'entry').toLowerCase(), n;
    switch (a.action) {
      case 'owner-appointed': return 'The account became the owner of the platform';
      case 'owner-removed': return 'The account is no longer the owner of the platform';
      case 'invitation-accepted': return 'An invitation was accepted';
      case 'account-created': return 'The account was created';
      case 'device-added': return 'A new device signed in' + (d.device ? ': ' + d.device : '');
      case 'device-signed-out': return 'A device was signed out' + (d.device ? ': ' + d.device : '');
      case 'deletion-requested': return 'The deletion of the account was requested for ' + on(d.on);
      case 'deletion-cancelled': return 'The request to delete the account was taken back';
      case 'backup-restored': n = (d.areas || []).length; return 'The backup of ' + when(d.from) + ' was restored' + (n && n < KEYS.length ? ' (' + U.list(d.areas.map(function (k) { return (AREA[k] || k).toLowerCase(); })) + ')' : '') + ', ' + U.n(d.changed, 'entry', 'entries') + ' changed';
      case 'versions-settled': return 'Two versions were settled: ' + what;
      case 'version-restored': return 'An earlier version came back into use: ' + what;
      case 'backup-made': return 'A backup was made' + (d.label ? ': ' + d.label : '');
      case 'backup-deleted': return 'A backup was deleted';
      case 'browser-data-moved': return 'The record of a browser was moved into the account' + (d.state === 'verified' ? ' and tested' : '');
      case 'move-undone': return 'The move of a browser record was undone';
      case 'invitation-made': return 'An invitation was made' + (d.email ? ' for ' + d.email : '') + (d.cohort ? ', ' + d.cohort : '');
      case 'invitation-withdrawn': return 'An invitation was withdrawn';
      case 'account-active': return 'The account was opened by the owner';
      case 'account-paused': return 'The account was paused by the owner';
      case 'account-leaving': return 'The account was closed by the owner';
      case 'enrolment-changed': return 'The enrolment was changed' + (d.cohort ? ': ' + d.cohort : '');
      case 'records-exported': return 'The records were downloaded by the owner, without notes';
      case 'platform-settings-changed': return 'The rules of the platform were changed';
      case 'account-deleted': return 'The account was deleted';
      default: return cap(String(a.action || 'change').replace(/-/g, ' '));
    }
  }
  V.said = said;
  /* get(before) fetches a page of fifty entries */
  V.feed = function (box, get, line) {
    var ul = h('ul', { class: 'shelf' }), more = h('div'); box.appendChild(ul); box.appendChild(more);
    function next(before) { load(more, function () { return get(before); }, function (l) { if (!l.length && !before) { more.appendChild(h('p', { class: 'muted' }, 'Nothing has been recorded yet.')); return; } l.forEach(function (a) { ul.appendChild(h('li', null, h('div', null, h('span', { class: 'bk' }, said(a)), h('span', { class: 'by' }, line(a))), h('span', { class: 'side small muted' }, cap(when(a.at))))); }); if (l.length === 50) more.appendChild(h('button', { class: 'btn small', type: 'button', onclick: function () { more.innerHTML = ''; next(l[l.length - 1].id); } }, 'Show earlier entries')); }); }
    next(null);
  };
  V['workspace-activity'] = function (root, param) {
    ready(root, function (i) {
      var all = i.role === 'owner' && param === 'all'; root.appendChild(U.pageHead('Activity history', 'Sign-ins, backups, restorations and decisions of the owner. Single answers and notes are not listed here.'));
      if (i.role === 'owner') root.appendChild(U.tabs([['', 'My account'], ['all', 'Whole platform']], all ? 'all' : '', function (k) { return '#workspace-activity' + (k ? '-' + k : ''); }));
      var box = h('section', { class: 'card' }); root.appendChild(box); root.appendChild(back());
      if (all) V.feed(box, function (b) { return X.rpc('owner_activity', { p_before: b }); }, function (a) { return (a.subject ? 'Account of ' + a.subject : 'Platform') + (a.actor && a.actor !== a.subject ? ', by ' + a.actor : ''); });
      else V.feed(box, function (b) { return X.rpc('list_activity', { p_before: b }); }, function (a) { return a.by_owner ? 'By the owner of the platform' : 'By you or automatically'; });
    });
  };

  /* ---------- the account itself ---------- */
  /* Signing out: the copy in this browser can stay, locked until the next sign-in, or be removed */
  function leave() {
    var ws = J.S().ws || {}, can = X.engine && X.engine.linked() && ws.ok && !ws.move, m = U.modal([h('h2', null, 'Sign out of this device'), h('p', { class: 'muted' }, 'Your account keeps everything. Decide what happens to the copy in this browser.'), h('div', { class: 'choice2' },
      button('Sign out and keep the copy', function () { return X.signOut(false); }, 'primary big'), h('p', { class: 'small muted' }, 'It can be opened again after signing in. Choose this on your own device.'),
      can ? button('Sign out and remove the copy', function () { return X.signOut(true); }, 'big') : null, h('p', { class: 'small muted' }, can ? 'Choose this on a device that others use. The copy is removed only after everything in it has been stored in the account.' : 'The copy can be removed as soon as everything in it is stored in the account. At present something is still open.')),
      h('div', null, h('button', { class: 'btn ghost', type: 'button', onclick: function () { m.close(); } }, 'Cancel'))], { label: 'Sign out of this device' });
  }
  V.leave = leave;
  /* The page of the account in the simple form */
  function own(root, i) {
    var p = passField('new-password'); root.appendChild(U.pageHead('Your account', i.email));
    root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Password'), form({ rows: [field('New password', p, 'at least eight characters')], verb: 'Save the password', big: false, check: function () { return p.value.length < 8 ? [p, 'Choose a password with at least eight characters.'] : null; }, run: function () { return X.password(p.value).then(function () { p.value = ''; U.toast('The new password is saved'); }); } }), h('p', { class: 'small muted' }, ['The name of the record is changed on the page ', h('a', { href: '#account' }, 'Account'), '.'])));
    root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Signing out'), h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: leave }, 'Sign out of this device'),
      h('button', { class: 'btn ghost', type: 'button', onclick: function (e) { var b = e.target; U.confirm('Sign out all other devices?', 'They lose the connection with your account within an hour. The copies of the record on them stay. If a device was lost, also choose a new password.', 'Sign out the others', function () { run(b, function () { return X.others().then(function () { U.toast('All other devices are signed out'); }); }); }, true); } }, 'Sign out all other devices'))));
    root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Removing the record from the account'), h('p', { class: 'muted' }, 'Everything stored in the account is deleted there at once, the second record included. This browser keeps its record and is no longer connected. Your address stays with the account service until the maintainer deletes it there.'),
      h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: file }, 'Download the record'), h('button', { class: 'btn bad', type: 'button', onclick: function (e) { var b = e.target; U.confirm('Remove the record from the account?', 'It is deleted in the account and cannot be brought back from there. The copies in your browsers stay.', 'Remove it', function () { run(b, function () { return X.clear(); }); }, true); } }, 'Remove it from the account'))));
    root.appendChild(back());
  }
  V['workspace-profile'] = function (root) {
    root.classList.add('narrow');
    ready(root, function (i) {
      if (PLAIN) { own(root, i); return; }
      root.appendChild(U.pageHead('Your account', i.email + (i.role === 'owner' ? ', owner of the platform' : '')));
      var n = text('text', 'name', { value: i.name || '', maxlength: '80' }), p = passField('new-password'), ways = h('p', { class: 'muted' }, '…');
      root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Name'), form({ rows: [field('Name', n)], verb: 'Save the name', big: false, check: function () { return !n.value.trim() ? [n, 'Enter a name.'] : null; }, run: function () { return X.rpc('update_profile', { p_name: n.value }).then(function () { var a = A.active(); i.name = n.value.trim(); if (a) A.rename(a.id, i.name); U.refreshChips(); U.toast('Name saved'); }); } })));
      root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Ways to sign in'), ways, form({ rows: [field('New password', p, 'at least eight characters')], verb: 'Save the password', big: false, check: function () { return p.value.length < 8 ? [p, 'Choose a password with at least eight characters.'] : null; }, run: function () { return X.password(p.value).then(function () { p.value = ''; U.toast('The new password is saved'); }); } }), h('p', { class: 'small muted' }, 'Google and a password lead to the same workspace when both use this address.')));
      X.methods().then(function (l) { ways.textContent = l.length ? 'At present: ' + U.list(l.map(function (x) { return x === 'email' ? 'address and password' : cap(x); })) + '.' : 'Not available without a connection.'; });
      root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Signing out'), h('p', { class: 'muted' }, 'Other devices are managed under ', h('a', { href: '#workspace-devices' }, 'Device sync'), '.'), h('button', { class: 'btn', type: 'button', style: { justifySelf: 'start' }, onclick: leave }, 'Sign out of this device')));
      if (i.role !== 'owner') root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Deleting the account'), h('p', { class: 'muted' }, 'The account and everything stored in it are deleted after ' + U.n(i.leave_days || 0, 'day') + '. Until then the request can be taken back. Download your record first if you want to keep it.'), h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: file }, 'Download the record'), h('button', { class: 'btn bad', type: 'button', onclick: function () { U.confirm('Delete the account?', 'Nothing new is stored from now on, and after ' + U.n(i.leave_days || 0, 'day') + ' the account is deleted with all records and backups.', 'Request the deletion', function () { X.rpc('request_deletion').then(function (x) { X.info = x; X.engine.stop('account-leaving'); U.route(); }, say); }, true); } }, 'Delete the account'))));
      root.appendChild(back());
    });
  };
})(window.JRF);
