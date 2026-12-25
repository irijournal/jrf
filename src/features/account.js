/* Introduction for new visitors, accounts on this device, and moving progress between devices. */
(function (J) {
  'use strict';
  var U = J.UI, h = U.h, A = J.accounts, B = J.BRAND;
  function onCloud() { return !!(window.claude && typeof window.claude.use === 'function'); }
  J.onCloud = onCloud;

  function avatar(a, size) {
    var n = (a && a.name || '?').trim(); size = size || 40;
    return h('span', { class: 'avatar', style: { background: A.color(a), width: size + 'px', height: size + 'px', fontSize: Math.round(size * 0.45) + 'px' }, 'aria-hidden': 'true' }, n.charAt(0).toUpperCase());
  }
  U.avatar = avatar;
  function pinInput(label) { return h('input', { class: 'input pin', type: 'password', inputmode: 'numeric', pattern: '[0-9]*', maxlength: '6', autocomplete: 'off', 'aria-label': label || 'PIN' }); }
  function validPin(v) { return !v || /^[0-9]{4,6}$/.test(v); }
  function summary(st) { return (st.learned ? U.n(st.learned, 'topic') + ' studied' : 'No topics studied yet'); }

  U.loginScreen = function (mode, done) {
    var splash = document.getElementById('splash'); if (splash) splash.remove();
    var wrap = h('main', { class: 'login' }); document.body.appendChild(wrap);
    function finish(res) { if (res && res.reload) { location.reload(); return; } wrap.remove(); done(); }

    function createForm(first) {
      var S = J.S(), had = first && (S.xp > 0 || Object.keys(S.log || {}).length > 1);
      var name = h('input', { class: 'input', type: 'text', maxlength: '40', autocomplete: 'name', value: first ? (S.profile.name || '') : '' }), pin = pinInput('PIN'), err = h('p', { class: 'small bad-text', role: 'alert' });
      return h('form', { class: 'login-card', id: 'begin', onsubmit: function (e) {
        e.preventDefault();
        if (!name.value.trim()) { err.textContent = 'Enter a name so that progress can be kept under it.'; name.focus(); return; }
        if (!validPin(pin.value)) { err.textContent = 'A PIN has four to six digits. It can also be left empty.'; pin.focus(); return; }
        finish(A.create(name.value, pin.value));
      } }, h('h2', null, first ? 'Begin' : 'New account'), h('p', { class: 'muted small' }, had ? 'The progress already on this device will be kept in this account.' : first ? 'Progress is kept on this device under the name you give. No email address is asked for.' : 'Progress in this account stays separate from the others on this device.'),
        h('label', { class: 'field' }, 'Name', name), h('label', { class: 'field' }, h('span', null, 'PIN ', h('span', { class: 'hint' }, 'optional, four to six digits, for a shared device')), pin), err,
        h('button', { class: 'btn primary big', type: 'submit' }, first ? 'Start studying' : 'Create account'), first ? null : h('button', { class: 'btn ghost', type: 'button', onclick: pick }, 'Back'));
    }
    function units(paper, title) {
      return h('section', { class: 'stack' }, h('h3', null, title), h('ul', { class: 'linklist' }, J.units.filter(function (u) { return u.paper === paper && /^[HP]/.test(u.id); }).map(function (u) { return h('li', null, h('span', null, 'Unit ' + u.n), h('span', { style: { flex: '1' } }, u.name), h('span', { class: 'muted small' }, U.n(J.unitTopics(u.id).length, 'topic'))); })));
    }
    function landing() {
      var C = J.COUNTS || {}, form = createForm(true), syl = h('section', { class: 'land-in', id: 'land-syllabus', tabindex: '-1' }, h('div', { class: 'stack loose', style: { paddingBlock: '36px' } }, h('h2', null, 'The syllabus'), h('div', { class: 'grid2' }, units(2, 'Paper 2, History'), units(1, 'Paper 1, teaching and research aptitude'))));
      var row = function (n, t) { return n ? h('li', null, h('b', { class: 'num' }, U.num(n)), h('span', { style: { flex: '1' } }, t)) : null; };
      U.add(wrap, h('div', { class: 'land' },
        h('div', { class: 'land-in land-top' }, U.brand(), h('p', { class: 'small muted' }, B.descriptor)),
        h('div', { class: 'land-hero' }, h('div', { class: 'sun', html: U.sun(false) }), h('div', { class: 'land-in' },
          h('p', null, 'UGC NET and JRF, History'), h('h1', null, B.invitation), h('p', null, 'Structured syllabus study, historiographical debates, source-based practice and adaptive revision.'),
          h('div', { class: 'row' }, h('button', { class: 'btn herb big', onclick: function () { form.scrollIntoView({ block: 'center' }); form.querySelector('input').focus(); } }, 'Begin'), h('button', { class: 'btn big', style: { background: 'transparent', color: 'inherit', borderColor: 'currentColor' }, onclick: function () { syl.scrollIntoView(); syl.focus(); } }, 'Explore the syllabus')))),
        h('div', { class: 'land-in land-two' },
          h('div', { class: 'stack loose' }, h('h2', null, 'What it contains'), h('ul', { class: 'linklist' }, row(C.topics, 'topics across the ten units of Paper 2 and the ten units of Paper 1'), row((C.by || {}).editorial, 'editorial questions, most of them with a written explanation'), row((C.by || {}).generated, 'generated practice questions built from checked fact tables, always labelled as such'), row(C.historians, 'historians with their works, methods and schools'), row(C.sources, 'books, primary sources and official documents in the source library')),
            h('p', { class: 'muted' }, 'Question papers of past years are kept apart from the practice repository, and each states whether its answers follow the official key. The other questions and the notes have not been reviewed by an outside academic, and every record shows the state of its review.'), h('p', { class: 'muted small' }, B.affiliation)),
          form), syl));
    }
    function pick() {
      wrap.innerHTML = ''; var card = h('div', { class: 'login-card' }); wrap.appendChild(h('div', { class: 'land-in' }, h('div', { class: 'land-top' }, U.brand(), h('p', { class: 'small muted' }, B.descriptor)), h('div', { style: { display: 'grid', justifyItems: 'center', paddingBlock: '24px' } }, card)));
      card.appendChild(h('h1', null, 'Choose your account'));
      card.appendChild(h('div', { class: 'acc-grid' }, A.list().map(function (a) {
        return h('button', { class: 'acc-tile', type: 'button', onclick: function () {
          if (!a.pin) { finish(A.login(a.id, '')); return; }
          var p = pinInput('PIN for ' + a.name), e2 = h('p', { class: 'small bad-text', role: 'alert' });
          card.innerHTML = '';
          U.add(card, [h('h1', null, a.name), h('form', { class: 'stack', onsubmit: function (ev) { ev.preventDefault(); var r = A.login(a.id, p.value); if (!r) { e2.textContent = 'That PIN does not match this account.'; p.value = ''; p.focus(); return; } finish(r); } }, h('label', { class: 'field' }, 'PIN', p), e2, h('button', { class: 'btn primary big', type: 'submit' }, 'Open account'), h('button', { class: 'btn ghost', type: 'button', onclick: pick }, 'Back'))]);
          p.focus();
        } }, avatar(a, 52), h('b', null, a.name), h('span', { class: 'tiny muted' }, summary(A.peek(a.id) || {}) + (a.pin ? ', PIN set' : '')));
      }), h('button', { class: 'acc-tile', type: 'button', onclick: function () { card.replaceWith(createForm(false)); wrap.querySelector('input').focus(); } }, h('span', { class: 'avatar add', 'aria-hidden': 'true' }, '+'), h('b', null, 'New account'))));
    }
    if (mode === 'create') landing(); else pick();
  };

  /* ---------- account page ---------- */
  J.V.account = function (root) {
    var a = A.active(), S = J.S();
    root.classList.add('narrow');
    if (!a) { root.appendChild(U.empty('Accounts are not available here', 'This browser does not allow the page to store data, so progress lasts only until the page is closed. Turning off private browsing usually restores storage.')); return; }
    root.appendChild(h('header', { class: 'row' }, avatar(a, 56), h('div', null, h('h1', null, a.name), h('p', { class: 'muted small' }, 'Account opened on ' + U.date(a.created, { y: 1 }) + (a.pin ? ', protected by a PIN' : '')))));
    root.appendChild(h('div', { class: 'stat-row' }, U.stat(U.num(J.totalQ()), 'questions answered'), U.stat(J.learnedCount(), 'topics studied'), U.stat(S.streak.best, 'longest run of study days')));
    root.appendChild(h('p', { class: 'muted small' }, J.syncStatus ? 'Progress is stored on this device and in your claude.ai account. ' + J.syncStatus + '.' : 'Progress is stored on this device only. Use a backup to carry it to another device.'));

    var name = h('input', { class: 'input', value: a.name, maxlength: '40' }), pin = pinInput(a.pin ? 'New PIN' : 'PIN');
    root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Name and PIN'),
      h('form', { class: 'row', onsubmit: function (e) { e.preventDefault(); A.rename(a.id, name.value); U.toast('Name saved'); U.route(); } }, h('label', { class: 'field', style: { flex: '1', minWidth: '14rem' } }, 'Name', name), h('button', { class: 'btn', style: { alignSelf: 'end' } }, 'Save name')),
      h('form', { class: 'row', onsubmit: function (e) { e.preventDefault(); if (!/^[0-9]{4,6}$/.test(pin.value)) { U.toast('A PIN has four to six digits'); return; } A.setPin(a.id, pin.value); U.toast('PIN saved'); U.route(); } }, h('label', { class: 'field', style: { flex: '1', minWidth: '14rem' } }, a.pin ? 'New PIN' : 'PIN, four to six digits', pin), h('button', { class: 'btn', style: { alignSelf: 'end' } }, a.pin ? 'Change PIN' : 'Set PIN'), a.pin ? h('button', { class: 'btn ghost', type: 'button', style: { alignSelf: 'end' }, onclick: function () { A.setPin(a.id, ''); U.toast('PIN removed'); U.route(); } }, 'Remove PIN') : null),
      h('p', { class: 'small muted' }, 'The PIN keeps other users of a shared device out of your record. It is a simple lock, not encryption, so do not reuse a PIN that protects anything valuable.')));

    var others = A.list().filter(function (x) { return x.id !== a.id; });
    root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Accounts on this device'),
      others.length ? h('div', null, others.map(function (x) {
        return h('div', { class: 'row between acc-row' }, h('div', { class: 'row' }, avatar(x, 36), h('div', null, h('b', null, x.name), h('div', { class: 'small muted' }, summary(A.peek(x.id) || {})))),
          h('div', { class: 'row' }, h('button', { class: 'btn small', onclick: function () { A.logout(); location.hash = '#today'; location.reload(); } }, 'Switch'),
            h('button', { class: 'btn small ghost', onclick: function () { U.confirm('Delete the account of ' + x.name + '?', 'All progress stored for this account on this device will be removed. This cannot be undone.', 'Delete account', function () { A.remove(x.id); U.route(); }, true); } }, 'Delete')));
      })) : h('p', { class: 'muted' }, 'This is the only account on the device. Another person can study here with a separate record.'),
      h('div', { class: 'row' }, h('button', { class: 'btn', onclick: function () { A.logout(); location.hash = '#today'; location.reload(); } }, others.length ? 'Sign out' : 'Sign out or add an account'))));

    root.appendChild(J.cloudCard());
    root.appendChild(J.backupCard(a));
  };

  /* Email/password cloud account and independent local/cloud workspaces. */
  J.cloudCard = function () {
    var email = h('input', { class: 'input', type: 'email', autocomplete: 'email', required: true, placeholder: 'Email address' });
    var password = h('input', { class: 'input', type: 'password', autocomplete: 'current-password', minlength: '8', required: true, placeholder: 'Password (at least 8 characters)' });
    var message = h('p', { class: 'small muted', role: 'status' }, J.cloud ? J.cloud.status() : 'Cloud sync is unavailable.');
    var workspace = h('select', { class: 'input', onchange: function () {
      try { J.switchWorkspace(workspace.value); message.textContent = 'Opened ' + workspace.value + ' workspace. Checking its cloud copy…'; }
      catch (e) { message.textContent = e.message; }
    } }, h('option', { value: 'personal', selected: J.workspace() === 'personal' }, 'Personal workspace'),
       h('option', { value: 'student', selected: J.workspace() === 'student' }, 'Student workspace'));
    function report(p) { Promise.resolve(p).then(function (r) {
      if (r && r.user && !r.session) message.textContent = 'Account created. Check your email to confirm it, then sign in.';
      else message.textContent = J.cloud.status();
    }).catch(function (e) { message.textContent = e.message || 'Cloud action failed.'; }); }
    var signIn = h('button', { class: 'btn primary', type: 'button', onclick: function () {
      if (!email.value || !password.value) { message.textContent = 'Enter your email and password.'; return; }
      report(J.cloud.signIn(email.value.trim(), password.value));
    } }, 'Sign in');
    var create = h('button', { class: 'btn', type: 'button', onclick: function () {
      if (!email.value || password.value.length < 8) { message.textContent = 'Enter an email and a password of at least 8 characters.'; return; }
      report(J.cloud.signUp(email.value.trim(), password.value));
    } }, 'Create account');
    var sync = h('button', { class: 'btn', type: 'button', onclick: function () { report(J.cloud.syncNow()); } }, 'Sync now');
    var signOut = h('button', { class: 'btn ghost', type: 'button', onclick: function () { report(J.cloud.signOut()); } }, 'Sign out');
    J.on('sync', function (t) { message.textContent = t; });
    return h('section', { class: 'card' }, h('h2', null, 'Cloud account and workspaces'),
      h('p', { class: 'muted' }, 'Use email and password to sync this workspace across your devices. Personal and Student keep separate study records on this device and in the cloud. Google sign-in is not used.'),
      h('label', { class: 'field' }, 'Workspace', workspace),
      h('label', { class: 'field' }, 'Email', email),
      h('label', { class: 'field' }, 'Password', password),
      h('div', { class: 'row' }, signIn, create, sync, signOut), message,
      h('p', { class: 'small muted' }, 'Your study data is saved locally first. Cloud restore keeps a local recovery copy. Your device-only account list and PIN hashes are not uploaded.'));
  };

  /* Backup, restore and moving between devices; shown here and in Settings */
  J.backupCard = function (a) {
    var S = J.S(), ta = h('textarea', { class: 'input', 'aria-label': 'Backup text' });
    function restore(txt) {
      var o; try { o = JSON.parse(txt); if (!o || o.v !== 1 || !o.profile) throw 0; } catch (e) { U.toast('This is not a ' + B.name + ' backup.'); return; }
      var days = Object.keys(o.log || {}).sort(), when = days.length ? U.date(days[days.length - 1], { y: 1 }) : 'an unknown date';
      U.confirm('Restore this backup?', 'It holds ' + U.n(Object.keys(o.topics || {}).filter(function (k) { return o.topics[k].st >= 2; }).length, 'studied topic') + ' and activity up to ' + when + '. It replaces the progress now on this device; a copy of the present record is kept and can be brought back from Settings.', 'Restore', function () {
        J.keepCopy('before restoring a backup'); J.importData(txt); if (a) A.rename(a.id, a.name); U.applyPrefs(); U.toast('The backup has been restored'); U.go('today');
      });
    }
    var file = h('input', { type: 'file', accept: '.json,application/json,text/plain', class: 'visually-hidden', 'aria-label': 'Backup file', onchange: function () { var f = file.files[0]; if (!f) return; var rd = new FileReader(); rd.onload = function () { restore(String(rd.result)); file.value = ''; }; rd.readAsText(f); } });
    return h('section', { class: 'card' }, h('h2', null, 'Backup and transfer'),
      h('p', { class: 'muted' }, 'A backup is one file holding the whole of this record: topics, answers, notes, highlights and settings. Restore it on another device to continue there.'),
      h('div', { class: 'row' },
        h('button', { class: 'btn primary', onclick: function () { S.lastBackup = J.date.today(); J.save(true); J.download(B.slug + '-backup-' + J.date.today() + '.json', J.exportData(), 'application/json'); } }, 'Download a backup'),
        h('button', { class: 'btn', onclick: function () { file.click(); } }, 'Restore from a file'), file),
      h('p', { class: 'small muted' }, S.lastBackup ? 'Last backup: ' + U.date(S.lastBackup, { y: 1 }) + '.' : 'No backup has been made from this device yet.'),
      h('details', { class: 'fold' }, h('summary', null, 'Use text instead of a file'), h('div', { class: 'in' }, h('button', { class: 'btn', style: { justifySelf: 'start' }, onclick: function () { U.copy(J.exportData()); } }, 'Copy the backup as text'), ta, h('button', { class: 'btn', style: { justifySelf: 'start' }, onclick: function () { restore(ta.value); } }, 'Restore from this text'))));
  };

  /* Saves a file. Inside claude.ai the page has to ask through the downloads capability; elsewhere it is an ordinary
     download. If neither is possible the text is copied instead. */
  J.download = function (name, text, type, done) {
    function copied() { if (typeof text !== 'string') return U.toast('This file cannot be saved here. Open the website to save it.'); U.copy(text); U.toast('Files cannot be saved here, so the contents were copied instead'); }
    if (onCloud()) {
      window.claude.use('downloads').then(function (dl) {
        if (!dl) return copied();
        return dl.save({ filename: name, data: text }).then(function () { U.toast(done || 'Saved as ' + name); }, function (e) { var c = e && e.code; if (c === 'declined') U.toast('The file was not saved'); else if (c === 'rate_limited') U.toast('A save request is already open'); else copied(); });
      }, copied);
      return;
    }
    try {
      var url = URL.createObjectURL(new Blob([text], { type: type || 'text/plain' })), a = h('a', { href: url, download: name });
      document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 1500);
      U.toast('Saved as ' + name);
    } catch (e) { copied(); }
  };
})(window.JRF);
