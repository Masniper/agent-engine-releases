'use strict';
const $ = s => document.querySelector(s);
const esc = v => String(v).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
let S, dayIx = 0, sel = null, done = null, error = null;
const form = { band: '', name: '', phone: '', note: '' };
try { Object.assign(form, JSON.parse(localStorage.getItem('who') || '{}'), { note: '' }); } catch {}

const asDate = d => { const [y, m, n] = d.split('-').map(Number); return new Date(y, m - 1, n); };
const fmt = (d, o) => asDate(d).toLocaleDateString('en-GB', o);
const longDay = d => fmt(d, { weekday: 'long', day: 'numeric', month: 'long' });
const hm = h => `${String(h).padStart(2, '0')}:00`;
const money = n => S.currency + (Number.isInteger(n) ? n : n.toFixed(2));
const roomOf = id => S.rooms.find(r => r.id === id);
const hoursOfDay = () => Array.from({ length: S.close - S.open }, (_, i) => S.open + i);
const taken = (date, id) => S.busy[date]?.[id] || [];
const past = (date, h) => date === S.days[0] && h <= S.nowHour;
const isFree = (date, id, h) => h >= S.open && h < S.close && !past(date, h) && !taken(date, id).includes(h);
const freeHours = (date, id) => hoursOfDay().filter(h => isFree(date, id, h));
const picture = (r, cls = '') => r.photo
  ? `<img class="photo ${cls}" src="${r.photo}" alt="Photo of the ${esc(r.name)}">`
  : `<img class="${cls}" src="rehearsal/img/${r.id}.webp" width="1400" height="1050" alt="Cutaway drawing of the ${esc(r.name)}: ${esc(r.gear.join(', '))}">`;

async function api(url, data) {
  let res;
  try { res = await fetch(url, data && { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }); }
  catch { throw new Error('No connection to the shop. Check your network and try again.'); }
  const out = await res.json().catch(() => ({ error: 'Something went wrong. Try again.' }));
  if (!res.ok) throw Object.assign(new Error(out.error), { field: out.field });
  return out;
}

async function load() {
  S = await api('/api/state');
  // A choice that somebody else has taken in the meantime is dropped, with a reason.
  if (sel) {
    const ok = S.days.includes(sel.date) && Array.from({ length: sel.hours }, (_, i) => sel.start + i).every(h => isFree(sel.date, sel.room, h));
    if (!ok) { error = { message: 'The time you had picked is no longer free. Pick another hour.' }; sel = null; }
  }
  render();
}

function render() {
  const focus = document.activeElement?.dataset?.key;
  const date = S.days[dayIx];
  $('#shop').textContent = S.shop;
  document.title = `${S.shop} rehearsal rooms: see what is free`;
  $('#sample').hidden = !S.sample;
  $('#lead').textContent = `Open ${hm(S.open)} to ${hm(S.close)}. Pick a day, then tap an hour to book it.`;
  $('#dayname').textContent = longDay(date);
  const week = dayIx < 7 ? 0 : 1;
  document.querySelectorAll('[data-week]').forEach(b => b.setAttribute('aria-pressed', Number(b.dataset.week) === week));
  $('#days').innerHTML = S.days.slice(week * 7, week * 7 + 7).map((d, i) => {
    const ix = week * 7 + i, total = S.rooms.reduce((n, r) => n + freeHours(d, r.id).length, 0);
    const label = S.rooms.map(r => `${r.name} ${freeHours(d, r.id).length}`).join(', ');
    return `<button data-day="${ix}" data-key="d${ix}" aria-pressed="${ix === dayIx}" aria-label="${esc(longDay(d))}. Free hours: ${esc(label)}">
      <b>${ix === 0 ? 'Today' : fmt(d, { weekday: 'short', day: 'numeric' })}</b><small>${total ? total + ' hrs free' : 'Full'}</small>
      <span class="bars">${S.rooms.map(r => `<i class="${r.id}" style="--f:${100 * freeHours(d, r.id).length / (S.close - S.open)}%"></i>`).join('')}</span></button>`;
  }).join('');
  $('#rooms').innerHTML = S.rooms.map(r => roomHtml(r, date)).join('');
  renderPanel();
  if (focus) document.querySelector(`[data-key="${focus}"]`)?.focus({ preventScroll: true });
}

function nextFree(id) {
  for (const d of S.days.slice(dayIx + 1).concat(S.days.slice(0, dayIx))) {
    const h = freeHours(d, id)[0];
    if (h !== undefined) return { date: d, hour: h };
  }
}

function roomHtml(r, date) {
  const free = freeHours(date, r.id);
  let note = `${free.length} of ${S.close - S.open} hours free`;
  if (!free.length) note = date === S.days[0] && S.nowHour >= S.close - 1 ? 'Closed for today' : 'No free hours this day';
  const next = !free.length && nextFree(r.id);
  return `<section class="room ${r.id}">
    <button class="shot" data-view="${r.id}" data-key="v${r.id}" aria-label="Look closer at the ${esc(r.name)}">${picture(r)}<span>Look closer</span></button>
    <div class="info">
      <div class="title"><h2 class="tape">${esc(r.name)}</h2><div class="price">${money(r.price)}<small> an hour</small></div></div>
      <p class="meta">${esc(r.size)} m² · ${esc(r.people)}</p>
      <ul class="gear">${r.gear.map(g => `<li>${esc(g)}</li>`).join('')}</ul>
      <p class="free">${note}</p>
      ${free.length ? `<div class="hours" role="group" aria-label="${esc(r.name)}, start times">${hoursOfDay().map(h => {
        const ok = isFree(date, r.id, h), on = sel && sel.room === r.id && sel.date === date && h >= sel.start && h < sel.start + sel.hours;
        const why = past(date, h) ? 'gone' : 'taken';
        return `<button data-room="${r.id}" data-hour="${h}" data-key="${r.id}${h}" ${ok ? `aria-pressed="${!!on}"` : 'disabled'} aria-label="${hm(h)} ${ok ? 'free' : why}">${hm(h)}${ok ? '' : `<small>${why}</small>`}</button>`;
      }).join('')}</div>`
      : next ? `<p class="none"><button data-jump="${next.date}" data-room="${r.id}" data-hour="${next.hour}">Show ${fmt(next.date, { weekday: 'long', day: 'numeric' })} from ${hm(next.hour)}</button></p>`
      : `<p class="none">Nothing free in the next two weeks. Ring ${esc(S.phone)}.</p>`}
    </div></section>`;
}

function maxLength() {
  let n = 1;
  while (n < S.maxHours && isFree(sel.date, sel.room, sel.start + n)) n++;
  return n;
}

const field = (id, label, type, auto, hint = '') => `<label>${label} <small>${hint}</small><input id="f-${id}" name="${id}" type="${type}" autocomplete="${auto}" maxlength="${id === 'note' ? 200 : 60}" value="${esc(form[id])}" ${error?.field === id ? 'aria-invalid="true" aria-describedby="err"' : ''}></label>${error?.field === id ? `<p class="error" id="err">${esc(error.message)}</p>` : ''}`;

function renderPanel() {
  const p = $('#panel'), bar = $('#bar');
  const close = '<button class="close" data-close>Back to the rooms</button>';
  const problem = error && !error.field ? `<p class="error" role="alert">${esc(error.message)}</p>` : '';
  const facts = `<ul class="facts"><li>Pay at the shop counter when you arrive.</li><li>Cancel online up to ${S.cancelHours} hours before.</li><li>${esc(S.address)}</li><li>Questions: ${esc(S.phone)}</li></ul>`;
  if (done) {
    const r = roomOf(done.room);
    p.className = `panel ${r.id}` + (p.classList.contains('open') ? ' open' : '');
    p.innerHTML = `${close}<h2 role="status">${done.cancelled ? 'Booking cancelled' : 'Booked. See you upstairs.'}</h2>
      <p class="when">${esc(r.name)}<br>${longDay(done.date)}<br>${hm(done.start)} to ${hm(done.start + done.hours)}</p>
      <p>${esc(done.band)} · ${money(done.price)}${done.cancelled ? '' : ', paid at the counter'}</p>
      ${done.cancelled ? '<p>The hours are free again.</p>' : `<p>Keep this code. You need it to cancel:</p><div class="code">${done.code}</div>
      ${done.canCancel ? '<button class="wide" data-cancel>Cancel this booking</button>' : `<p>It starts in less than ${S.cancelHours} hours, so ring ${esc(S.phone)} to cancel.</p>`}`}
      ${problem}<p><button class="primary wide" data-again>Book another time</button></p>`;
    bar.innerHTML = `<div>${done.cancelled ? 'Cancelled' : 'Booked'}<small>${esc(r.name)}, ${hm(done.start)}</small></div><button class="primary" data-open>See details</button>`;
    return;
  }
  if (!sel) {
    p.className = 'panel';
    p.innerHTML = `<h2>Your booking</h2><p>Tap a free hour in any room. You can then make it longer.</p>${problem}<h3>Soonest free</h3><div class="soon">${S.rooms.map(r => {
      const d = S.days.find(x => freeHours(x, r.id).length);
      if (!d) return '';
      const h = freeHours(d, r.id)[0];
      return `<button class="${r.id}" data-jump="${d}" data-room="${r.id}" data-hour="${h}" data-key="s${r.id}"><b>${esc(r.name)}</b><span>${d === S.days[0] ? 'Today' : fmt(d, { weekday: 'short', day: 'numeric' })}, ${hm(h)}</span></button>`;
    }).join('')}</div>${facts}`;
    bar.innerHTML = `<div${error ? ' class="error" role="alert"' : ''}>${error ? esc(error.message) : 'Tap a free hour to book it'}</div>`;
    return;
  }
  const r = roomOf(sel.room), max = maxLength(), when = `${hm(sel.start)} to ${hm(sel.start + sel.hours)}`;
  p.className = `panel ${r.id}` + (p.classList.contains('open') ? ' open' : '');
  p.innerHTML = `${close}<div class="art">${picture(r)}</div><h2 class="tape">${esc(r.name)}</h2>
    <p class="when">${longDay(sel.date)}<br>${when}</p>
    <div class="length"><button data-len="-1" data-key="less" aria-label="One hour less" ${sel.hours <= 1 ? 'disabled' : ''}>−</button>
      <b aria-live="polite">${sel.hours} ${sel.hours > 1 ? 'hours' : 'hour'}</b>
      <button data-len="1" data-key="more" aria-label="One hour more" ${sel.hours >= max ? 'disabled' : ''}>+</button>
      <button class="link" data-clear>Change</button></div>
    <div class="total"><span>To pay at the counter</span><b>${money(r.price * sel.hours)}</b></div>
    <form id="book" novalidate>${field('band', 'Band name', 'text', 'organization')}${field('name', 'Your name', 'text', 'name')}${field('phone', 'Phone', 'tel', 'tel')}${field('note', 'Anything we should know', 'text', 'off', '(optional)')}
    ${problem}<button class="primary wide" type="submit">Book ${esc(r.name)}, ${money(r.price * sel.hours)}</button></form>${facts}`;
  bar.innerHTML = `<div class="${r.id}">${esc(r.name)} · ${money(r.price * sel.hours)}<small>${fmt(sel.date, { weekday: 'short', day: 'numeric' })}, ${when}</small></div><button class="primary" data-open>Continue</button>`;
}

function pick(room, hour) {
  const date = S.days[dayIx];
  done = null; error = null;
  if (sel && sel.room === room && sel.date === date) {
    const end = sel.start + sel.hours;
    if (hour === end && sel.hours < S.maxHours) sel.hours++;
    else if (hour === sel.start - 1 && sel.hours < S.maxHours) { sel.start--; sel.hours++; }
    else if (sel.hours === 1 && hour === sel.start) sel = null;
    else if (hour === end - 1) sel.hours--;
    else sel = { room, date, start: hour, hours: 1 };
  } else sel = { room, date, start: hour, hours: 1 };
  render();
}

const dialog = $('#dialog');
function show(html, cls = '') {
  dialog.className = cls; dialog.innerHTML = html;
  if (!dialog.open) dialog.showModal();
}
function lookupDialog(message = '') {
  show(`<header><h2>Find your booking</h2><button data-shut>Close</button></header>
    <form id="lookup" novalidate><p>Enter the 8-character code you got when you booked.</p>
    <label>Booking code<input id="f-code" autocomplete="off" autocapitalize="characters" maxlength="12" ${message ? 'aria-invalid="true"' : ''}></label>
    ${message ? `<p class="error" role="alert">${esc(message)}</p>` : ''}<button class="primary wide">Show booking</button></form>`);
}

document.addEventListener('click', async e => {
  const b = e.target.closest('button');
  if (!b || b.disabled) return;
  const d = b.dataset;
  if (b.id === 'mine') return lookupDialog();
  if ('shut' in d) return dialog.close();
  if (d.week !== undefined) { dayIx = Number(d.week) * 7; return render(); }
  if (d.day !== undefined) { dayIx = Number(d.day); return render(); }
  if (d.jump) { dayIx = S.days.indexOf(d.jump); sel = null; return pick(d.room, Number(d.hour)); }
  if (d.hour !== undefined) return pick(d.room, Number(d.hour));
  if (d.len) { sel.hours += Number(d.len); return render(); }
  if ('clear' in d) { sel = null; $('#panel').classList.remove('open'); return render(); }
  if ('open' in d) { $('#panel').classList.add('open'); return $('#panel [data-close]').focus(); }
  if ('close' in d) return $('#panel').classList.remove('open');
  if ('again' in d) { done = null; error = null; $('#panel').classList.remove('open'); return load(); }
  if ('cancel' in d) {
    if (!d.sure) { d.sure = '1'; b.textContent = 'Tap again to cancel it'; return; }
    try { done = await api('/api/cancel', { code: done.code }); error = null; } catch (err) { error = { message: err.message }; }
    return load();
  }
  if (d.view) {
    const r = roomOf(d.view);
    show(`<header><h2>${esc(r.name)}</h2><button data-shut>Close</button></header>${picture(r, 'view')}<p>${esc(r.size)} m² · ${esc(r.people)} · ${money(r.price)} an hour</p><ul class="gear">${r.gear.map(g => `<li>${esc(g)}</li>`).join('')}</ul>`, `big ${r.id}`);
  }
});

document.addEventListener('input', e => { if (e.target.closest('#book')) form[e.target.name] = e.target.value; });
document.addEventListener('keydown', e => { if (e.key === 'Escape') $('#panel').classList.remove('open'); });

document.addEventListener('submit', async e => {
  e.preventDefault();
  if (e.target.id === 'lookup') {
    try {
      done = await api('/api/lookup', { code: $('#f-code').value });
      sel = null; error = null; dialog.close(); $('#panel').classList.add('open'); render();
    } catch (err) { lookupDialog(err.message); }
    return;
  }
  const button = e.target.querySelector('[type=submit]');
  button.disabled = true; button.textContent = 'Booking…';
  try {
    done = await api('/api/bookings', { ...sel, ...form });
    sel = null; error = null;
    try { localStorage.setItem('who', JSON.stringify({ band: form.band, name: form.name, phone: form.phone })); } catch {}
    await load();
  } catch (err) {
    error = { message: err.message, field: err.field };
    await load().catch(() => renderPanel());
    if (err.field) $(`#f-${err.field}`)?.focus();
  }
});

load().then(demo).catch(err => { $('#rooms').innerHTML = `<p class="error">${esc(err.message)}</p><button onclick="location.reload()">Try again</button>`; });
// Keep the board fresh, without pulling the page from under someone who is typing.
setInterval(() => { if (S && !dialog.open && !document.activeElement?.closest('#book')) load().catch(() => {}); }, 30000);

// Named states for the screenshot check.
function demo() {
  window.demoStates = {
  chosen: () => { for (let i = 1; i < 7; i++) { const h = freeHours(S.days[i], 'blue')[0]; if (h !== undefined) { dayIx = i; return pick('blue', h); } } },
  sheet: () => { window.demoStates.chosen(); $('#panel').classList.add('open'); },
  invalid: () => { window.demoStates.sheet(); error = { field: 'phone', message: 'Enter a phone number we can ring, with at least 7 digits.' }; render(); },
  lookup: () => { $('#panel').classList.remove('open'); lookupDialog('No booking has that code. Check the 8 letters and numbers.'); },
};
}
