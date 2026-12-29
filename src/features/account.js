/* Introduction for new visitors, the records kept on this device, and moving progress between devices. A record can be
   connected with an account of the reader; the screens of the account itself are in cloud.js. */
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

  /* The synchronisation of the version of 25 December 2026 could replace a full record by a poorer one. When a better copy is
     still in this browser, it is offered on the dashboard, on the account page and in the workspace. */
  J.lostNotice = function () {
    var c = J.lostCopy(); if (!c) return null;
    function bring(e) {
      e.target.disabled = true;
      J.need(['cloud']).then(function () {
        var d = J.copies()[c.i]; if (!d || d.at !== c.at) { U.route(); return; }
        J.keepCopy('before an earlier copy was brought back'); var n = J.cloud.merge(J.S(), JSON.parse(d.data)); J.leaveCopy(c.at); J.save(true); U.applyPrefs(); U.toast(n ? 'The earlier copy has been joined with your record' : 'Your record already holds everything in this copy', 7000); U.route();
      }).catch(function () { e.target.disabled = false; U.toast('The copy could not be read. Please try again with a connection.'); });
    }
    return U.notice('warn', h('span', null, h('b', null, 'An earlier copy holds more than this record. '), 'It was kept on ' + U.date(new Date(c.at), { y: 1 }) + ' with ' + U.n(c.q, 'answer') + ' and ' + U.n(c.learned, 'studied topic') + '. An earlier version of the synchronisation may have replaced your record by a poorer one. Bringing the copy back only adds; nothing in the present record is lost.'),
      h('div', { class: 'row' }, h('button', { class: 'btn small primary', type: 'button', onclick: bring }, 'Bring it back'), h('button', { class: 'btn small', type: 'button', onclick: function () { J.leaveCopy(c.at); U.route(); } }, 'Leave it')));
  };

  U.loginScreen = function (mode, done) {
    var splash = document.getElementById('splash'); if (splash) splash.remove();
    var wrap = h('main', { class: 'login' }); document.body.appendChild(wrap);
    var on = J.cloudOn();
    function asked() { var m = on && /^#(sign-in|register|reset)$/.exec(location.hash); return m ? m[1] : ''; }
    function moved() { if (asked()) sign(asked()); }          // a link or a hand has changed the address while this screen is open
    window.addEventListener('hashchange', moved);
    function finish(res) { if (res && res.reload) { location.reload(); return; } window.removeEventListener('hashchange', moved); wrap.remove(); done(); }
    function top(more) { return h('div', { class: 'land-in land-top' }, U.brand(), more || h('p', { class: 'small muted' }, B.descriptor)); }
    /* The account: sign-in, registration or a new password, drawn before the application starts */
    function sign(card, o) {
      wrap.innerHTML = ''; var box = h('div', { class: 'login-mid' }), back = h('button', { class: 'btn ghost', type: 'button', style: { justifySelf: 'center' }, onclick: function () { history.replaceState(null, '', location.pathname + '#today'); entrance(); } }, mode === 'create' ? 'Return to the introduction' : 'Choose a record on this device');
      U.add(wrap, [box, h('div', { class: 'login-back' }, back)]); wrap.scrollTop = 0; U.later(box, ['cloud'], function (b) { J.VC.enter(b, card, o || {}); });
    }
    function entrance() { wrap.innerHTML = ''; if (mode === 'create') landing(); else pick(); }

    function createForm(first) {
      var S = J.S(), had = first && (S.xp > 0 || Object.keys(S.log || {}).length > 1);
      var name = h('input', { class: 'input', type: 'text', maxlength: '40', autocomplete: 'name', value: first ? (S.profile.name || '') : '' }), pin = pinInput('PIN'), err = h('p', { class: 'small bad-text', role: 'alert' });
      return h('form', { class: 'login-card', id: 'begin', onsubmit: function (e) {
        e.preventDefault();
        if (!name.value.trim()) { err.textContent = 'Enter a name so that progress can be kept under it.'; name.focus(); return; }
        if (!validPin(pin.value)) { err.textContent = 'A PIN has four to six digits. It can also be left empty.'; pin.focus(); return; }
        finish(A.create(name.value, pin.value));
      } }, h('h2', null, first ? 'Begin' : 'New record'), first && on ? [h('p', { class: 'muted small' }, 'With an account the same record opens on every device' + (J.cloudPlain() ? '.' : ' and is backed up every day.')), h('div', { class: 'row' }, h('button', { class: 'btn primary big', type: 'button', onclick: function () { sign('register'); } }, 'Create account'), h('button', { class: 'btn big', type: 'button', onclick: function () { sign('sign-in'); } }, 'Sign in')), h('div', { class: 'or' }, 'or'), h('h3', null, 'Without an account')] : null,
        h('p', { class: 'muted small' }, had ? 'The progress already on this device will be kept under this name.' : first ? 'Progress is kept on this device under the name you give. No email address is asked for' + (on ? ', and the record can be brought into an account later.' : '.') : 'It stays separate from the other records on this device.'),
        h('label', { class: 'field' }, 'Name', name), h('label', { class: 'field' }, h('span', null, 'PIN ', h('span', { class: 'hint' }, 'optional, four to six digits, for a shared device')), pin), err,
        h('button', { class: 'btn big' + (first && on ? '' : ' primary'), type: 'submit' }, first ? 'Start studying' : 'Create the record'), first ? null : h('button', { class: 'btn ghost', type: 'button', onclick: pick }, 'Back'));
    }
    function units(paper, title) {
      return h('section', { class: 'stack' }, h('h3', null, title), h('ul', { class: 'linklist' }, J.units.filter(function (u) { return u.paper === paper && /^[HP]/.test(u.id); }).map(function (u) { return h('li', null, h('span', null, 'Unit ' + u.n), h('span', { style: { flex: '1' } }, u.name), h('span', { class: 'muted small' }, U.n(J.unitTopics(u.id).length, 'topic'))); })));
    }
    function landing() {
      var C = J.COUNTS || {}, form = createForm(true), syl = h('section', { class: 'land-in', id: 'land-syllabus', tabindex: '-1' }, h('div', { class: 'stack loose', style: { paddingBlock: '36px' } }, h('h2', null, 'The syllabus'), h('div', { class: 'grid2' }, units(2, 'Paper 2, History'), units(1, 'Paper 1, teaching and research aptitude'))));
      var row = function (n, t) { return n ? h('li', null, h('b', { class: 'num' }, U.num(n)), h('span', { style: { flex: '1' } }, t)) : null; };
      U.add(wrap, h('div', { class: 'land' },
        top(on ? h('div', { class: 'row' }, h('button', { class: 'btn', type: 'button', onclick: function () { sign('sign-in'); } }, 'Sign in')) : null),
        h('div', { class: 'land-hero' }, h('div', { class: 'sun', html: U.sun(false) }), h('div', { class: 'land-in' },
          h('p', null, 'UGC NET and JRF, History'), h('h1', null, B.invitation), h('p', null, 'Structured syllabus study, historiographical debates, source-based practice and adaptive revision.'),
          h('div', { class: 'row' }, h('button', { class: 'btn herb big', onclick: function () { form.scrollIntoView({ block: 'center' }); form.querySelector('input').focus(); } }, 'Begin'), h('button', { class: 'btn big', style: { background: 'transparent', color: 'inherit', borderColor: 'currentColor' }, onclick: function () { syl.scrollIntoView(); syl.focus(); } }, 'Explore the syllabus')))),
        h('div', { class: 'land-in land-two' },
          h('div', { class: 'stack loose' }, h('h2', null, 'What it contains'), h('ul', { class: 'linklist' }, row(C.topics, 'topics across the ten units of Paper 2 and the ten units of Paper 1'), row((C.by || {}).editorial, 'editorial questions, most of them with a written explanation'), row((C.by || {}).generated, 'generated practice questions built from checked fact tables, always labelled as such'), row(C.historians, 'historians with their works, methods and schools'), row(C.sources, 'books, primary sources and official documents in the source library')),
            h('p', { class: 'muted' }, 'Question papers of past years are kept apart from the practice repository, and each states whether its answers follow the official key. The other questions and the notes have not been reviewed by an outside academic, and every record shows the state of its review.'), h('p', { class: 'muted small' }, B.affiliation)),
          form), syl));
    }
    function pick() {
      wrap.innerHTML = ''; var card = h('div', { class: 'login-card' }); U.add(wrap, [top(), h('div', { class: 'login-mid' }, card)]);
      card.appendChild(h('h1', null, 'Choose your record'));
      card.appendChild(h('div', { class: 'acc-grid' }, A.list().map(function (a) {
        return h('button', { class: 'acc-tile', type: 'button', onclick: function () {
          if (a.out && on) { sign('sign-in', { mail: a.mail, note: 'The record of ' + a.name + ' is locked until you sign in again.' }); return; }
          if (a.out) A.note(a.id, { out: null });       // a copy without accounts cannot ask for a sign-in
          if (!a.pin) { finish(A.login(a.id, '')); return; }
          var p = pinInput('PIN for ' + a.name), e2 = h('p', { class: 'small bad-text', role: 'alert' });
          card.innerHTML = '';
          U.add(card, [h('h1', null, a.name), h('form', { class: 'stack', onsubmit: function (ev) { ev.preventDefault(); var r = A.login(a.id, p.value); if (!r) { e2.textContent = 'That PIN does not match this account.'; p.value = ''; p.focus(); return; } finish(r); } }, h('label', { class: 'field' }, 'PIN', p), e2, h('button', { class: 'btn primary big', type: 'submit' }, 'Open the record'), h('button', { class: 'btn ghost', type: 'button', onclick: pick }, 'Back'))]);
          p.focus();
        } }, avatar(a, 52), h('b', null, a.name), h('span', { class: 'tiny muted' }, a.out && on ? 'Signed out' : summary(A.peek(a.id) || {}) + (a.pin ? ', PIN set' : '')));
      }), h('button', { class: 'acc-tile', type: 'button', onclick: function () { card.replaceWith(createForm(false)); wrap.querySelector('input').focus(); } }, h('span', { class: 'avatar add', 'aria-hidden': 'true' }, '+'), h('b', null, 'New record'))));
      if (on) card.appendChild(h('button', { class: 'btn', type: 'button', onclick: function () { sign('sign-in'); } }, 'Sign in to an account'));
    }
    if (asked()) sign(asked()); else entrance();
  };

  /* ---------- account page ---------- */
  J.V.account = function (root) {
    var a = A.active(), S = J.S(), on = J.cloudOn();
    root.classList.add('narrow');
    if (!a) { root.appendChild(U.empty('Accounts are not available here', 'This browser does not allow the page to store data, so progress lasts only until the page is closed. Turning off private browsing usually restores storage.')); return; }
    root.appendChild(h('header', { class: 'row' }, avatar(a, 56), h('div', null, h('h1', null, a.name), h('p', { class: 'muted small' }, 'Record begun on ' + U.date(a.created, { y: 1 }) + (a.pin ? ', protected by a PIN' : '')))));
    var lost = J.lostNotice(); if (lost) root.appendChild(lost);
    root.appendChild(h('div', { class: 'stat-row' }, U.stat(U.num(J.totalQ()), 'questions answered'), U.stat(J.learnedCount(), 'topics studied'), U.stat(S.streak.best, 'longest run of study days')));
    if (on && a.cloud) root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Connected with your account'), h('p', null, 'This record is kept on this device and in the account of ', h('b', null, a.mail || a.name), '. ' + J.cloudWords() + '.'), h('div', { class: 'row' }, h('a', { class: 'btn primary', href: '#workspace' }, 'Open the workspace'), h('a', { class: 'btn', href: '#workspace-profile' }, J.cloudPlain() ? 'Password and signing out' : 'Password, signing out and deletion'))));
    else if (on) root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Use this record on all your devices'), h('p', null, 'At present the record exists on this device only. Connected with an account, it opens wherever you sign in' + (J.cloudPlain() ? '. Nothing here is deleted by that.' : ', and it is backed up every day. Nothing here is deleted or changed before you have seen a summary.')), h('div', { class: 'row' }, h('a', { class: 'btn primary', href: '#register' }, 'Create account'), h('a', { class: 'btn', href: '#sign-in' }, 'Sign in'))));
    else root.appendChild(h('p', { class: 'muted small' }, J.syncStatus ? 'Progress is stored on this device and in your claude.ai account. ' + J.syncStatus + '.' : 'Progress is stored on this device only. Use a backup to carry it to another device.'));

    var name = h('input', { class: 'input', value: a.name, maxlength: '40' }), pin = pinInput(a.pin ? 'New PIN' : 'PIN');
    root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Name and PIN'),
      h('form', { class: 'row', onsubmit: function (e) { e.preventDefault(); A.rename(a.id, name.value); U.toast('Name saved'); U.route(); } }, h('label', { class: 'field', style: { flex: '1', minWidth: '14rem' } }, 'Name', name), h('button', { class: 'btn', style: { alignSelf: 'end' } }, 'Save name')),
      h('form', { class: 'row', onsubmit: function (e) { e.preventDefault(); if (!/^[0-9]{4,6}$/.test(pin.value)) { U.toast('A PIN has four to six digits'); return; } A.setPin(a.id, pin.value); U.toast('PIN saved'); U.route(); } }, h('label', { class: 'field', style: { flex: '1', minWidth: '14rem' } }, a.pin ? 'New PIN' : 'PIN, four to six digits', pin), h('button', { class: 'btn', style: { alignSelf: 'end' } }, a.pin ? 'Change PIN' : 'Set PIN'), a.pin ? h('button', { class: 'btn ghost', type: 'button', style: { alignSelf: 'end' }, onclick: function () { A.setPin(a.id, ''); U.toast('PIN removed'); U.route(); } }, 'Remove PIN') : null),
      h('p', { class: 'small muted' }, 'The PIN keeps other users of a shared device out of your record. It is a simple lock, not encryption, so do not reuse a PIN that protects anything valuable.')));

    var others = A.list().filter(function (x) { return x.id !== a.id; });
    root.appendChild(h('section', { class: 'card' }, h('h2', null, 'Records on this device'),
      others.length ? h('div', null, others.map(function (x) {
        return h('div', { class: 'row between acc-row' }, h('div', { class: 'row' }, avatar(x, 36), h('div', null, h('b', null, x.name), h('div', { class: 'small muted' }, x.out && on ? 'Signed out' : summary(A.peek(x.id) || {}) + (x.cloud && on ? ', in the account of ' + x.mail : '')))),
          h('div', { class: 'row' }, h('button', { class: 'btn small', onclick: function () { A.logout(); location.hash = '#today'; location.reload(); } }, 'Switch'),
            h('button', { class: 'btn small ghost', onclick: function () { U.confirm('Delete the record of ' + x.name + '?', x.cloud && on ? 'Only the copy on this device is removed. The account keeps everything that had been synchronised.' : 'All progress stored in this record on this device will be removed. This cannot be undone.', 'Delete the record', function () { A.remove(x.id); U.route(); }, true); } }, 'Delete')));
      })) : h('p', { class: 'muted' }, 'This is the only record on the device. Another person can study here with a separate one.'),
      h('div', { class: 'row' }, h('button', { class: 'btn', onclick: function () { A.logout(); location.hash = '#today'; location.reload(); } }, others.length ? 'Choose another record' : 'Add another record'))));

    root.appendChild(J.backupCard(a));
  };

  /* Backup, restore and moving between devices; shown here and in Settings */
  J.backupCard = function (a) {
    var S = J.S(), ta = h('textarea', { class: 'input', 'aria-label': 'Backup text' });
    function restore(txt) {
      var o; try { o = JSON.parse(txt); if (!o || o.v !== 1 || !o.profile) throw 0; } catch (e) { U.toast('This is not a ' + B.name + ' backup.'); return; }
      var days = Object.keys(o.log || {}).sort(), when = days.length ? U.date(days[days.length - 1], { y: 1 }) : 'an unknown date';
      if (J.cloudOn() && A.active() && A.active().cloud) { both(txt, o, when); return; }
      U.confirm('Restore this backup?', 'It holds ' + U.n(Object.keys(o.topics || {}).filter(function (k) { return o.topics[k].st >= 2; }).length, 'studied topic') + ' and activity up to ' + when + '. It replaces the progress now on this device; a copy of the present record is kept and can be brought back from Settings.', 'Restore', function () {
        J.keepCopy('before restoring a backup'); J.importData(txt); if (a) A.rename(a.id, a.name); U.applyPrefs(); U.toast('The backup has been restored'); U.go('today');
      });
    }
    /* A record that is connected with an account can also take over only what it does not have */
    function both(txt, o, when) {
      var out = h('p', { class: 'small bad-text', role: 'alert' });
      function b(label, fn, cls) { var el = h('button', { class: 'btn big ' + (cls || ''), type: 'button', onclick: function () { el.disabled = true; J.need(['cloud']).then(fn).then(function () { m.close(); }).catch(function (e) { el.disabled = false; out.textContent = e.message; }); } }, label); return el; }
      var m = U.modal([h('h2', null, 'Restore from this file'), h('p', null, 'The file holds ' + U.n(Object.keys(o.topics || {}).filter(function (k) { return o.topics[k].st >= 2; }).length, 'studied topic') + ' and activity up to ' + when + '.'), h('div', { class: 'choice2' },
        b('Only add what is missing', function () { J.keepCopy('before adding a backup'); var n = J.cloud.addMissing(J.S(), J.normalize(o)); J.save(true); U.applyPrefs(); U.toast(n ? U.n(n, 'entry was', 'entries were').replace(/^./, function (c) { return c.toUpperCase(); }) + ' added from the file' : 'The record already holds everything in this file'); U.route(); }, 'primary'), h('p', { class: 'small muted' }, 'Everything in your present record stays as it is.'),
        b('Replace the record', function () { J.keepCopy('before restoring a backup'); J.importData(txt); if (a) A.rename(a.id, a.name); U.applyPrefs(); U.toast('The backup has been restored'); U.go('today'); }), h('p', { class: 'small muted' }, 'The record becomes what it was in the file, here and on your other devices. ' + (J.cloudPlain() ? 'A copy of the present state is kept in this browser.' : 'The account first keeps a backup of the present state.'))), out, h('div', null, h('button', { class: 'btn ghost', type: 'button', onclick: function () { m.close(); } }, 'Cancel'))], { label: 'Restore from this file' });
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
