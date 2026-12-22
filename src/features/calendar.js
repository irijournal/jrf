/* Calendar: links that open Google Calendar with an event filled in, and a file of the whole plan for any calendar. */
(function (J) {
  'use strict';
  var U = J.UI, h = U.h, D = J.date;
  function tz() { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Kolkata'; } catch (e) { return 'Asia/Kolkata'; } }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function link() { return window.claude && window.claude.use ? J.BRAND.links.app : J.BRAND.links.site; }
  function prefs() { var p = J.S().prefs; return { time: p.calTime || '07:00', mins: +p.calMins || 120, remind: p.calRemind == null ? 15 : +p.calRemind }; }
  function at(date, time, add) { var d = D.parse(date), t = time.split(':'); d.setHours(+t[0], +t[1] + (add || 0), 0, 0); return d; }
  function local(date, time, add) { var d = at(date, time, add); return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + 'T' + pad(d.getHours()) + pad(d.getMinutes()) + '00'; }
  function utc(date, time, add) { return at(date, time, add).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''); }
  function url(ev) { var q = ['action=TEMPLATE', 'text=' + encodeURIComponent(ev.title), 'dates=' + local(ev.date, ev.time, 0) + '/' + local(ev.date, ev.time, ev.mins), 'ctz=' + encodeURIComponent(tz()), 'details=' + encodeURIComponent(ev.details || '')]; if (ev.recur) q.push('recur=' + encodeURIComponent('RRULE:' + ev.recur)); return 'https://calendar.google.com/calendar/render?' + q.join('&'); }
  function dayEvent(day) { var p = prefs(), l = day.tasks.map(J.taskLabel); return { title: 'Study day ' + (day.d + 1) + ': ' + (l[0] || J.phaseName(day.phase)).slice(0, 70), date: day.date, time: p.time, mins: p.mins, details: J.phaseName(day.phase) + '\n\n' + l.map(function (x) { return '* ' + x; }).join('\n') + '\n\n' + J.BRAND.name + ': ' + link() }; }
  function esc(t) { return String(t).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n'); }
  /* lines are folded at 73 bytes and never inside a character */
  function fold(line) { var out = [], cur = '', n = 0; Array.from(line).forEach(function (ch) { var b = new TextEncoder().encode(ch).length; if (n + b > 73) { out.push(cur); cur = ' '; n = 1; } cur += ch; n += b; }); out.push(cur); return out.join('\r\n'); }
  function ics(events) {
    var now = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''), p = prefs(), slug = J.BRAND.slug, L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//' + slug + '//Study plan//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-CALNAME:' + J.BRAND.name + ' study plan'];
    events.forEach(function (ev, i) { L.push('BEGIN:VEVENT', 'UID:day-' + ev.date + '-' + i + '@' + slug, 'DTSTAMP:' + now, 'DTSTART:' + utc(ev.date, ev.time, 0), 'DTEND:' + utc(ev.date, ev.time, ev.mins), 'SUMMARY:' + esc(ev.title), 'DESCRIPTION:' + esc(ev.details || '')); if (p.remind > 0) L.push('BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + esc(ev.title), 'TRIGGER:-PT' + p.remind + 'M', 'END:VALARM'); L.push('END:VEVENT'); });
    L.push('END:VCALENDAR'); return L.map(fold).join('\r\n') + '\r\n';
  }
  function csv(events) {
    function q(v) { return '"' + String(v).replace(/"/g, '""') + '"'; } function md(date) { var p = date.split('-'); return p[1] + '/' + p[2] + '/' + p[0]; }
    function hm(time, add) { var t = time.split(':'), m = Math.min((+t[0]) * 60 + (+t[1]) + (add || 0), 1439), hh = Math.floor(m / 60); return (hh % 12 || 12) + ':' + pad(m % 60) + (hh < 12 ? ' AM' : ' PM'); }
    return ['Subject,Start Date,Start Time,End Date,End Time,All Day Event,Description,Private'].concat(events.map(function (ev) { return [q(ev.title), md(ev.date), hm(ev.time), md(ev.date), hm(ev.time, ev.mins), 'False', q(ev.details || ''), 'True'].join(','); })).join('\r\n') + '\r\n';
  }
  J.gcal = { url: url, dayEvent: dayEvent, ics: ics, csv: csv };
  J.calButton = function (day, label) { return h('a', { class: 'btn small', href: url(dayEvent(day)), target: '_blank', rel: 'noopener' }, label || 'Add to calendar'); };
  J.V.calendar = function (root) {
    var S = J.S(), p = prefs(), plan = J.planEnsure(), t = D.today(), left = plan.days.filter(function (d) { return d.date >= t; }), end = D.add(S.profile.start, S.profile.days - 1), until = end.replace(/-/g, ''), cloud = !!(window.claude && window.claude.use);
    root.appendChild(U.pageHead('Calendar', 'Place the study plan in the calendar you already use. Each button opens Google Calendar with the event filled in, and nothing is saved there until you confirm it.'));
    function field(l, el) { return h('label', { class: 'field' }, l, el); } function opts(list, cur) { return list.map(function (o) { return h('option', { value: String(o[0]), selected: o[0] === cur ? true : null }, o[1]); }); }
    var tm = h('input', { class: 'input', type: 'time', value: p.time }), mn = h('select', { class: 'input' }, opts([[60, '1 hour'], [90, '1 hour 30 minutes'], [120, '2 hours'], [150, '2 hours 30 minutes'], [180, '3 hours'], [240, '4 hours']], p.mins)), rm = h('select', { class: 'input' }, opts([[0, 'No reminder'], [10, '10 minutes before'], [15, '15 minutes before'], [30, '30 minutes before'], [60, '1 hour before']], p.remind));
    [tm, mn, rm].forEach(function (el) { el.addEventListener('change', function () { S.prefs.calTime = tm.value || '07:00'; S.prefs.calMins = +mn.value; S.prefs.calRemind = +rm.value; J.save(); U.route(); }); });
    root.appendChild(h('section', { class: 'stack' }, h('h2', null, 'Study time'), h('div', { class: 'row filters' }, field('Start', tm), field('Length', mn), field('Reminder in the file', rm))));
    root.appendChild(h('section', { class: 'stack' }, h('h2', null, 'The next seven days'), left.length ? h('ul', { class: 'shelf' }, left.slice(0, 7).map(function (d) { return h('li', null, h('div', null, h('span', { class: 'bk' }, d.date === t ? 'Today' : U.date(d.date, { wd: 1 })), h('span', { class: 'by' }, d.tasks.map(J.taskLabel).join('; '))), h('span', { class: 'side' }, J.calButton(d, 'Add'))); })) : h('p', { class: 'muted' }, 'The plan has finished.')));
    root.appendChild(h('section', { class: 'stack' }, h('h2', null, 'The whole plan'), h('p', null, U.n(left.length, 'study day') + ' up to ' + U.date(end) + ', each with its tasks.'), h('div', { class: 'row' }, cloud ? null : h('button', { class: 'btn primary', onclick: function () { J.download(J.BRAND.slug + '-plan.ics', ics(left.map(dayEvent)), 'text/calendar'); } }, 'Save calendar file'), h('button', { class: 'btn' + (cloud ? ' primary' : ''), onclick: function () { J.download(J.BRAND.slug + '-plan.csv', csv(left.map(dayEvent)), 'text/csv'); } }, 'Save as CSV')), U.fold('How to import the file into Google Calendar', h('ol', null, h('li', null, 'Open calendar.google.com on a computer.'), h('li', null, 'Go to Settings, then Import and export, then Import.'), h('li', null, 'Choose the file and the calendar that should receive it.'), h('li', null, 'If you change the plan later, delete the earlier events before importing a new file.')))));
    function row(title, text, ev) { return h('li', null, h('div', null, h('span', { class: 'bk' }, title), h('span', { class: 'by' }, text)), h('span', { class: 'side' }, h('a', { class: 'btn small', href: url(ev), target: '_blank', rel: 'noopener' }, 'Add'))); } var sun = D.add(t, (7 - D.parse(t).getDay()) % 7);
    root.appendChild(h('section', { class: 'stack' }, h('h2', null, 'Repeating events'), h('ul', { class: 'shelf' }, row('Daily study', p.time + ' every day for ' + U.mins(p.mins), { title: 'Study session', date: t, time: p.time, mins: p.mins, recur: 'FREQ=DAILY;UNTIL=' + until, details: link() }), row('Evening revision', '21:30 every day for ten minutes', { title: 'Revise due cards and questions', date: t, time: '21:30', mins: 10, recur: 'FREQ=DAILY;UNTIL=' + until, details: link() }), row('Sunday mock examination', 'Three hours every Sunday at ' + p.time, { title: 'Full mock examination', date: sun, time: p.time, mins: 180, recur: 'FREQ=WEEKLY;BYDAY=SU;UNTIL=' + until, details: link() }))));
  };
})(window.JRF);
