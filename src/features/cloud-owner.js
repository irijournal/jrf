/* The administration of students, for the owner: registrations, invitations, enrolment, permitted progress, backups and
   export. Every function called here checks the role again in the database, so these screens give no rights by themselves. */
(function (J) {
  'use strict';
  var U = J.UI, h = U.h, X = J.cloudAuth, C = J.cloud, V = J.VC, K = V.kit, when = K.when, cap = K.cap, STATE = { pending: ['Waiting for approval', 'warn'], active: ['Active', 'good'], paused: ['Paused', ''], leaving: ['Being deleted', 'bad'] };
  function pill(s) { var x = STATE[s] || [s, '']; return h('span', { class: 'pill ' + x[1] }, x[0]); }
  function owner(root, draw) { V.ready(root, function (i) { if (i.role !== 'owner') { root.classList.add('narrow'); root.appendChild(U.empty('This page belongs to the owner of the platform', 'Your own record, its backups and your devices are in your workspace.', h('a', { class: 'btn', href: '#workspace' }, 'Open the workspace'))); return; } draw(i); }); }
  function say(e) { K.say(e); }
  function percent(f) { return f.questions ? U.pct(+f.correct, +f.questions) + '%' : ''; }

  /* ---------- the list ---------- */
  var filter = { state: 'all', text: '' };
  V['workspace-students'] = function (root) {
    owner(root, function (i) {
      root.appendChild(U.pageHead('Students', 'Accounts, invitations and progress. You see figures, topics and test results. The text of notes stays with the student.'));
      var box = h('div', { class: 'stack loose' }); root.appendChild(box); root.appendChild(h('p', null, h('a', { href: '#workspace' }, 'Return to the dashboard')));
      K.load(box, function () { return Promise.all([X.rpc('owner_students'), X.rpc('owner_invitations'), X.rpc('owner_overview')]); }, function (r, again) {
        var all = r[0], wait = all.filter(function (s) { return s.status === 'pending'; }), rest = all.filter(function (s) { return s.status !== 'pending'; }); if (i.waiting !== wait.length) { i.waiting = wait.length; }
        if (wait.length) box.appendChild(h('section', { class: 'card' }, h('h2', null, 'Waiting for approval'), h('ul', { class: 'shelf' }, wait.map(function (s) {
          function set(state, done) { return function () { return X.rpc('owner_set_status', { p_user: s.user, p_state: state }).then(function () { U.toast(done); again(); }); }; }
          return h('li', null, h('div', null, h('span', { class: 'bk' }, s.name || s.email), h('span', { class: 'by' }, (s.name ? s.email + ', registered ' : 'Registered ') + when(s.since))), h('span', { class: 'side row' }, K.button('Approve', set('active', 'The account is open'), 'small primary'), h('button', { class: 'btn small ghost', type: 'button', onclick: function () { U.confirm('Refuse this registration?', (s.name || s.email) + ' will not get access, and the registration is deleted after the usual period.', 'Refuse', function () { set('leaving', 'The registration was refused')().catch(say); }, true); } }, 'Refuse')));
        }))));
        table(box, rest); invitations(box, r[1], again); rules(box, r[2].settings || {}, again);
      });
    });
  };
  function table(box, all) {
    var card = h('section', { class: 'card' }), out = h('div'); box.appendChild(card); card.appendChild(h('h2', null, all.length ? cap(U.n(all.length, 'student')) : 'Students'));
    if (!all.length) { card.appendChild(h('p', { class: 'muted' }, 'No student has an account yet. Make an invitation below and send its link.')); return; }
    if (all.length > 6) {
      var find = h('input', { class: 'input', type: 'search', placeholder: 'Name, address or group', 'aria-label': 'Find a student', value: filter.text, oninput: function () { filter.text = find.value; draw(); } }), seg = h('div');
      card.appendChild(h('div', { class: 'row filters' }, find, seg)); draw2();
    } else { filter = { state: 'all', text: '' }; }
    card.appendChild(out); draw();
    function draw2() { seg.innerHTML = ''; seg.appendChild(U.seg([['all', 'All'], ['active', 'Active'], ['paused', 'Paused'], ['leaving', 'Being deleted']], filter.state, function (v) { filter.state = v; draw2(); draw(); }, 'State of the account')); }
    function draw() {
      var x = filter.text.trim().toLowerCase(), l = all.filter(function (s) { return (filter.state === 'all' || s.status === filter.state) && (!x || (s.name + ' ' + s.email + ' ' + (s.cohort || '') + ' ' + (s.student_no || '')).toLowerCase().indexOf(x) >= 0); }); out.innerHTML = '';
      if (!l.length) { out.appendChild(h('p', { class: 'muted' }, 'No student matches this choice.')); return; }
      out.appendChild(U.table(['Student', 'Group', 'State', 'Last sync', 'Topics', 'Questions', 'Correct', 'Minutes in 7 days'], l.map(function (s) {
        var f = s.figures || {}; return [h('a', { href: '#workspace-student-' + s.user }, s.name || s.email), s.cohort || '', pill(s.status), s.sync_at ? cap(when(s.sync_at)) : 'Never', +f.topics || 0, +f.questions || 0, percent(f), +f.week_minutes || 0];
      })));
    }
  }
  function invitations(box, list, again) {
    var mail = K.text('email', 'off', { inputmode: 'email', autocapitalize: 'off', spellcheck: 'false' }), name = K.text('text', 'off', { maxlength: '80' }), group = K.text('text', 'off', { maxlength: '80' }), days = h('select', { class: 'input' }, [[7, '7 days'], [14, '14 days'], [30, '30 days'], [90, '90 days']].map(function (d) { return h('option', { value: String(d[0]), selected: d[0] === 14 ? true : null }, d[1]); })), made = h('div', { 'aria-live': 'polite' }), open = list.filter(function (v) { return v.state === 'open'; }), past = list.filter(function (v) { return v.state !== 'open'; }), W = { used: 'Used', withdrawn: 'Withdrawn', expired: 'Expired' };
    function row(v) {
      return h('li', null, h('div', null, h('span', { class: 'bk' }, v.name || v.email || 'Anyone with the code'), h('span', { class: 'by' }, [v.name && v.email ? v.email : '', v.cohort || '', v.state === 'open' ? 'valid until ' + K.on(v.until) : v.state === 'used' ? 'used by ' + (v.used_by || 'a deleted account') + ' on ' + K.on(v.used_at) : W[v.state].toLowerCase()].filter(Boolean).join(', ') + '.')),
        v.state === 'open' ? h('span', { class: 'side' }, h('button', { class: 'btn small ghost', type: 'button', onclick: function () { U.confirm('Withdraw this invitation?', 'Its link and code stop working at once.', 'Withdraw', function () { X.rpc('owner_withdraw_invitation', { p_id: v.id }).then(function () { U.toast('The invitation is withdrawn'); again(); }, say); }, true); } }, 'Withdraw')) : null);
    }
    box.appendChild(h('section', { class: 'card' }, h('h2', null, 'Invite a student'), h('p', { class: 'muted' }, 'With an address, the account opens as soon as the student registers with it. Without one, anybody who has the link can use the invitation once. The platform sends no message itself: copy the link and send it.'), made,
      K.form({ rows: [h('div', { class: 'grid2' }, K.field('Email address', mail, 'optional'), K.field('Name', name, 'optional'), K.field('Group', group, 'for example, Batch 2027'), K.field('Valid for', days))], verb: 'Make the invitation', doing: 'Making the invitation', big: false, check: function () { return mail.value.trim() && K.wrong(mail) ? [mail, 'Check the address, or leave the field empty.'] : null; },
        run: function () { return X.rpc('owner_invite', { p_email: mail.value, p_name: name.value, p_cohort: group.value, p_days: +days.value }).then(function (r) {
          var url = location.origin + location.pathname + '#join-' + r.code; made.innerHTML = ''; mail.value = name.value = '';
          made.appendChild(U.notice('good', h('div', { class: 'stack' }, h('b', null, 'Invitation ' + r.code), h('p', { class: 'small' }, 'The code is shown only now. Copy the link before you leave this page.'), h('p', { class: 'ws-link' }, url)), h('div', { class: 'row' }, h('button', { class: 'btn small primary', type: 'button', onclick: function () { U.copy(url); } }, 'Copy the link'), h('button', { class: 'btn small', type: 'button', onclick: function () { U.copy(r.code); } }, 'Copy the code'))));
          X.rpc('owner_invitations').then(function (l) { open = l.filter(function (v) { return v.state === 'open'; }); fill(); }, function () {});
        }); } }), h('div', { id: 'ws-open' })));
    function fill() { var el = document.getElementById('ws-open'); if (!el) return; el.innerHTML = ''; if (open.length) U.add(el, [h('h3', null, 'Open invitations'), h('ul', { class: 'shelf' }, open.map(row))]); }
    fill(); if (past.length) document.getElementById('ws-open').parentNode.appendChild(U.fold('Used, expired and withdrawn invitations', h('ul', { class: 'shelf' }, past.map(row)), false, String(past.length)));
  }
  /* Rules that apply to the whole platform */
  function rules(box, s, again) {
    function save(o, done) { X.rpc('owner_save_settings', { p_settings: o }).then(function () { U.toast(done || 'Saved'); again(); }, say); }
    function row(t, d, el) { return h('div', { class: 'setrow' }, h('div', null, h('b', null, t), h('p', { class: 'small muted' }, d)), el); }
    function pick(k, opts, label) { return U.seg(opts, s[k], function (v) { var o = {}; o[k] = v; save(o); }, label); }
    box.appendChild(h('section', { class: 'card' }, h('h2', null, 'Rules of the platform'),
      row('New accounts', { invitation: 'Only people with an invitation can use an account.', approval: 'Everyone can register, and you approve each account. An invitation opens it at once.', open: 'Everyone who confirms an address gets a student account.' }[s.registration] || '', pick('registration', [['invitation', 'By invitation'], ['approval', 'With approval'], ['open', 'Open']], 'New accounts')),
      row('Daily backups', 'How long the backup of every single day is kept. After that, one backup of each week stays for ' + U.n(s.keep_weekly, 'week') + '.', pick('keep_daily', [[14, '14 days'], [30, '30 days'], [60, '60 days']], 'Daily backups')),
      row('Earlier versions of notes', 'How long replaced and deleted notes and saved questions can be brought back.', pick('keep_history', [[30, '30 days'], [90, '90 days'], [180, '180 days']], 'Earlier versions')),
      row('Deletion of accounts', 'The time between a request to delete an account and the deletion.', pick('leave_days', [[7, '7 days'], [30, '30 days'], [60, '60 days']], 'Deletion of accounts'))));
  }

  /* ---------- one student ---------- */
  V['workspace-student'] = function (root, id) {
    owner(root, function () {
      var box = h('div', { class: 'stack loose' }); root.appendChild(box);
      K.load(box, function () { return X.rpc('owner_student', { p_user: id }); }, function (s, again) {
        var f = s.figures || {}, who = s.name || s.email; U.crumbs([['Workspace', 'workspace'], ['Students', 'workspace-students'], [who]]);
        box.appendChild(h('header', { class: 'page-head' }, h('h1', null, who), h('p', null, pill(s.status), ' ', [s.email, s.student_no ? 'student number ' + s.student_no : '', s.cohort || '', 'registered on ' + K.on(s.since)].filter(Boolean).join(', ') + '.')));
        if (s.status === 'leaving') box.appendChild(U.notice('warn', 'The account and its records are deleted on ' + K.on(s.leave_at) + '.'));
        box.appendChild(h('div', { class: 'stat-row' }, U.stat(U.num(f.topics), 'topics studied'), U.stat(U.num(f.questions), 'questions answered'), U.stat(percent(f) || 'None', 'answered correctly'), U.stat(U.num(f.days), 'days of study'), U.stat(U.mins(+f.week_minutes || 0), 'in the last seven days'), U.stat(U.num(f.papers), 'papers taken')));
        progress(box, s); manage(box, s, id, again); backups(box, s, id, again);
        box.appendChild(h('section', { class: 'card' }, h('h2', null, 'Devices'), s.devices.length ? h('ul', { class: 'shelf' }, s.devices.map(function (d) { return h('li', null, h('div', null, h('span', { class: 'bk' }, d.name || d.platform || 'Unnamed device'), h('span', { class: 'by' }, (d.sync_at ? 'Last sync ' + when(d.sync_at) : 'Not synchronised yet') + (d.closed ? ', signed out' : '') + '.'))); })) : h('p', { class: 'muted' }, 'No device has signed in yet.')));
        var act = h('ul', { class: 'shelf' }, s.activity.map(function (a) { return h('li', null, h('div', null, h('span', { class: 'bk' }, V.said(a)), h('span', { class: 'by' }, a.by_owner ? 'By you' : 'By the student or automatically')), h('span', { class: 'side small muted' }, cap(when(a.at)))); })); box.appendChild(U.fold('Activity', act, false, U.n(s.activity.length, 'entry', 'entries')));
        box.appendChild(h('p', null, h('a', { href: '#workspace-students' }, 'All students')));
      });
    });
  };
  function progress(box, s) {
    var by = {}, day = J.date.today(), pts = [], i, d; (s.days || []).forEach(function (x) { by[x[0]] = x; });
    for (i = 29; i >= 0; i--) { d = J.date.add(day, -i); var x = by[d]; pts.push({ l: U.date(d, { short: 1 }).replace(/ \d{4}$/, ''), d: U.date(d, { y: 1 }), a: x ? +x[1] : 0, b: x ? +x[2] : 0 }); }
    var units = J.units.filter(function (u) { return J.unitTopics(u.id).length; }).map(function (u) { var t = J.unitTopics(u.id), n = t.filter(function (y) { return +(s.topics || {})[y.id] >= 2; }).length; return { l: J.unitLabel(u), s: n + ' of ' + U.n(t.length, 'topic'), v: U.pct(n, t.length), n: n }; }).filter(function (u) { return u.n; });
    box.appendChild(h('section', { class: 'card' }, h('h2', null, 'Questions answered, last 30 days'), pts.some(function (p) { return p.a; }) ? U.chart.columns({ label: 'Questions answered and correct on each of the last thirty days', points: pts, names: ['Answered', 'Correct'] }) : h('p', { class: 'muted' }, 'No question has been answered in the last thirty days.')));
    box.appendChild(h('section', { class: 'card' }, h('h2', null, 'Topics studied by unit'), units.length ? U.chart.bars({ label: 'Share of topics studied in each unit', max: 100, fmt: function (v) { return v + '%'; }, rows: units }) : h('p', { class: 'muted' }, 'No topic has been completed yet.')));
    box.appendChild(h('section', { class: 'card' }, h('h2', null, 'Tests'), s.papers.length ? U.table(['Paper', 'Day', 'Correct', 'Marks', 'Minutes'], s.papers.map(function (p) { return [p.title || cap(String(p.kind || 'Mock test')), p.day ? U.date(p.day, { y: 1 }) : '', (p.score == null ? '' : p.score) + ' of ' + (p.total == null ? '' : p.total), p.marks == null ? '' : p.marks + (p.max ? ' of ' + p.max : ''), p.minutes == null ? '' : Math.round(p.minutes)]; })) : h('p', { class: 'muted' }, 'No paper has been taken yet.')));
  }
  function manage(box, s, id, again) {
    var name = K.text('text', 'off', { value: s.name || '', maxlength: '80' }), group = K.text('text', 'off', { value: s.cohort || '', maxlength: '80' }), note = h('textarea', { class: 'input', rows: '3', maxlength: '2000' }); note.value = s.note || '';
    function set(state, done) { return X.rpc('owner_set_status', { p_user: id, p_state: state }).then(function () { U.toast(done); again(); }); }
    function ask(state, title, text, verb, done) { return h('button', { class: 'btn' + (state === 'leaving' ? ' bad' : ''), type: 'button', onclick: function () { U.confirm(title, text, verb, function () { set(state, done).catch(say); }, true); } }, verb); }
    box.appendChild(h('section', { class: 'card' }, h('h2', null, 'Enrolment'), K.form({ rows: [h('div', { class: 'grid2' }, K.field('Name', name), K.field('Group', group)), K.field('Note', note, 'visible only to you')], verb: 'Save the enrolment', big: false, run: function () { return X.rpc('owner_save_enrollment', { p_user: id, p_name: name.value, p_cohort: group.value, p_note: note.value }).then(function () { U.toast('The enrolment is saved'); again(); }); } }),
      h('div', { class: 'row' }, s.status === 'active' ? ask('paused', 'Pause this account?', 'The student can no longer synchronise. Nothing is deleted, and the account can be opened again at any time.', 'Pause the account', 'The account is paused') : K.button(s.status === 'leaving' ? 'Keep the account' : 'Open the account', function () { return set('active', 'The account is open'); }, 'primary'),
        s.status === 'leaving' ? null : ask('leaving', 'Close and delete this account?', 'The student loses access to synchronisation now. After the waiting period the account and all its records are deleted. Until then you can keep it.', 'Close and delete', 'The account will be deleted'))));
  }
  function backups(box, s, id, again) {
    var api = { compare: function (b) { return X.rpc('owner_compare', { p_user: id, p_snapshot: b }); }, restore: function (b, areas, mode) { return X.rpc('owner_restore', { p_user: id, p_snapshot: b, p_collections: areas, p_mode: mode }); } }, open = h('div', { class: 'stack' });
    function rows(at, list) { return X.rpc('owner_export', { p_user: id, p_offset: at, p_limit: 1000 }).then(function (r) { list = list.concat(r.rows); return r.more ? rows(at + r.rows.length, list) : { rows: list, notes: r.notes }; }); }
    box.appendChild(h('section', { class: 'card' }, h('h2', null, 'Backups and export'), h('p', { class: 'muted' }, 'The account holds: ' + K.counts(s.counts) + '.'),
      h('div', { class: 'row' }, K.button('Make a backup', function () { return X.rpc('owner_snapshot', { p_user: id, p_label: 'Made by the owner' }).then(function () { U.toast('The backup is stored'); again(); }); }),
        K.button('Download the records', function () { return rows(0, []).then(function (r) { J.download(J.BRAND.slug + '-student-' + (s.student_no || 'record') + '-' + J.date.today() + '.json', JSON.stringify(C.build(r.rows)), 'application/json', r.notes ? 'Saved. ' + cap(U.n(r.notes, 'note')) + ' of the student ' + (r.notes === 1 ? 'is' : 'are') + ' not part of the file.' : null); }); })),
      h('p', { class: 'small muted' }, 'The file can be restored like any backup. Notes are left out, because only the student can read them; backups in the account contain them.'),
      s.backups.length ? h('ul', { class: 'shelf' }, s.backups.map(function (b) { return h('li', null, h('div', null, h('span', { class: 'bk' }, b.label || V.KIND[b.kind] || 'Backup'), h('span', { class: 'by' }, cap(when(b.at)) + '. ' + K.counts(b.counts) + '.')), h('span', { class: 'side' }, h('button', { class: 'btn small', type: 'button', onclick: function () { open.innerHTML = ''; open.appendChild(h('h3', null, (b.label || V.KIND[b.kind]) + ', ' + when(b.at))); V.panel(open, b, api); open.scrollIntoView({ block: 'nearest' }); } }, 'Compare and restore'))); })) : h('p', { class: 'muted' }, 'No backup has been made yet.'), open));
  }
})(window.JRF);
