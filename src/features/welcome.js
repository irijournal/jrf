/* The introduction: aim, examination date, time available and what is already known. Every step can be skipped. */
(function (J) {
  'use strict';
  var U = J.UI, h = U.h, D = J.date;
  var AIMS = [['jrf', 'Junior Research Fellowship'], ['net', 'Eligibility for Assistant Professor'], ['phd', 'Admission to a doctorate'], ['study', 'Study of History without an examination']];
  J.V.welcome = function (root) {
    var S = J.S(), a = { aim: S.profile.aim || 'jrf', date: S.profile.examDate || '', hours: S.profile.hours || 3, known: {} }, i = 0, body = h('section', { class: 'card stack loose' });
    root.classList.add('narrow'); root.appendChild(U.pageHead('Set up your plan', 'Four short questions. Every answer can be changed later under Settings.')); root.appendChild(body);
    var STEPS = [
      ['What are you preparing for?', function (b) { b.appendChild(radios('aim', AIMS)); }],
      ['When is your examination?', function (b) { var inp = h('input', { class: 'input', type: 'date', min: D.add(D.today(), 1), value: a.date, onchange: function () { a.date = inp.value; } }); U.add(b, [h('label', { class: 'field', style: { maxWidth: '16rem' } }, 'Date of the examination', inp), h('p', { class: 'muted' }, 'If the date has not been announced, leave the field empty. The plan then covers ' + S.profile.days + ' days and can be fitted to a date later.')]); }],
      ['How much time can you give on an ordinary day?', function (b) { b.appendChild(radios('hours', [[1, 'About one hour'], [2, 'About two hours'], [3, 'About three hours'], [5, 'Five hours or more']])); }],
      ['What do you know already?', function (b) {
        U.add(b, [h('p', null, 'The diagnostic assessment places you in every area and is the better guide. If you prefer, tick the units you have already studied thoroughly, and their topics will be moved from learning to revision.'), h('fieldset', { class: 'plain stack' }, h('legend', { class: 'visually-hidden' }, 'Units already studied'), J.units.filter(function (u) { return !u.extra; }).map(function (u) { return h('label', { class: 'row small' }, h('input', { type: 'checkbox', checked: a.known[u.id] ? true : null, onchange: function (e) { a.known[u.id] = e.target.checked; } }), J.unitLabel(u.id, 1)); }))]);
      }]];
    function radios(k, l) { return h('div', { class: 'stack', role: 'radiogroup', 'aria-label': STEPS[i][0] }, l.map(function (o) { return h('label', { class: 'row choice' }, h('input', { type: 'radio', name: k, checked: a[k] === o[0] ? true : null, onchange: function () { a[k] = o[0]; } }), o[1]); })); }
    function done(go) {
      var ids = J.topics.filter(function (t) { return a.known[t.u] && (S.topics[t.id] || {}).st !== 2 && (S.topics[t.id] || {}).st !== 3; }).map(function (t) { return t.id; });
      S.profile.aim = a.aim; S.profile.hours = +a.hours; S.profile.goalQ = { 1: 20, 2: 40, 3: 60, 5: 100 }[a.hours] || 60; S.onboarded = 1;
      /* first reviews are spread over a fortnight, so that they do not all fall due on one day */
      ids.forEach(function (id, n) { J.markLearned(id); S.topics[id].next = D.add(D.today(), 1 + n % 14); });
      if (a.date && a.date > D.today()) J.planForExam(a.date); else J.planReplan();
      J.save(true); U.toast('Your plan is ready'); U.go(go);
    }
    function draw() {
      body.innerHTML = ''; var last = i === STEPS.length - 1, hd = h('h2', { tabindex: '-1' }, STEPS[i][0]), b = h('div', { class: 'stack' });
      U.add(body, [h('p', { class: 'small muted' }, 'Question ' + (i + 1) + ' of ' + STEPS.length), hd, b, h('div', { class: 'row' }, last ? [h('button', { class: 'btn primary', onclick: function () { done('diagnostic'); } }, 'Take the diagnostic assessment'), h('button', { class: 'btn', onclick: function () { done('today'); } }, 'Go to the dashboard')] : h('button', { class: 'btn primary', onclick: function () { i++; draw(); } }, 'Continue'), i ? h('button', { class: 'btn ghost', onclick: function () { i--; draw(); } }, 'Back') : null, h('button', { class: 'linkish small', onclick: function () { S.onboarded = 1; J.save(true); U.go('today'); } }, 'Skip the introduction'))]);
      STEPS[i][1](b); if (i) hd.focus({ preventScroll: true });
    }
    draw();
  };
})(window.JRF);
