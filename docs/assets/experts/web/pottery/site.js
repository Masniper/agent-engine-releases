const D = JSON.parse(document.getElementById('data').textContent);
const $ = id => document.getElementById(id);
const fa = n => new Intl.NumberFormat('fa-IR').format(n);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const SHOW = 5;

let sessions = D.sessions, classId = D.classes[0].id, view = 'list', session = null, booked = null, all = false;
let typed = { name: '', phone: '' };

const cls = id => D.classes.find(c => c.id === id);
const of = id => sessions.filter(s => s.classId === id);
const when = s => `${s.weekday} ${s.day} ${s.month}، ساعت ${s.time}`;
const seats = left => `<span class="seats" aria-hidden="true">${Array.from({ length: D.seats }, (_, i) => `<i${i < D.seats - left ? ' class="on"' : ''}></i>`).join('')}</span>`;
const leftText = n => n <= 0 ? 'پر شد' : n === 1 ? 'یک جا مانده' : n === D.seats ? 'هر هشت جا خالی' : `${fa(n)} جا مانده`;

// ---------- seats this browser has taken, so that they can be given back later ----------
const mine = {
  read() { try { return JSON.parse(localStorage.getItem('khak') || '[]').filter(b => b.start > Date.now()); } catch { return []; } },
  write(list) { try { localStorage.setItem('khak', JSON.stringify(list)); } catch { /* private window */ } },
};

async function post(url, body) {
  let res;
  try { res = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) }); }
  catch { return { ok: false, message: 'به کارگاه وصل نشدیم. اینترنتت را نگاه کن و دوباره بزن؛ چیزی که نوشته‌ای سر جایش است.' }; }
  const data = await res.json().catch(() => ({ message: 'یک جای کار گیر کرد. دوباره امتحان کن.' }));
  if (data.sessions) sessions = data.sessions;
  return { ok: res.ok, ...data };
}

// ---------- first picture ----------
function drawNext() {
  const s = sessions.find(x => x.left > 0);
  $('next').innerHTML = s ? `اولین جای خالی، ${cls(s.classId).name}:<br><b>${s.weekday} ${s.day} ${s.month}، ساعت ${s.time}</b><br>${leftText(s.left)}` : 'فعلاً همهٔ جلسه‌ها پر است.';
}

// ---------- the three classes ----------
$('names').innerHTML = D.classes.map(c => `<button type="button" role="radio" data-class="${c.id}"><b>${c.name}</b><small>${c.hint}</small></button>`).join('');
$('picture').innerHTML = D.classes.map((c, i) => `<img src="pottery/img/${c.id}.webp" width="1500" height="1700" alt="${esc(c.alt)}" data-class="${c.id}"${i ? ' loading="lazy"' : ''}>`).join('');
function drawClass() {
  for (const b of $('names').children) { const on = b.dataset.class === classId; b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; }
  for (const i of $('picture').children) { const on = i.dataset.class === classId; i.classList.toggle('on', on); i.setAttribute('aria-hidden', !on); }
}
function pick(id) { classId = id; view = 'list'; session = null; all = false; drawClass(); draw(); }
$('names').addEventListener('click', e => { const b = e.target.closest('button'); if (b) pick(b.dataset.class); });
$('names').addEventListener('keydown', e => {
  const step = { ArrowDown: 1, ArrowLeft: 1, ArrowUp: -1, ArrowRight: -1 }[e.key];
  if (!step) return;
  e.preventDefault();
  const n = D.classes.length, i = (D.classes.findIndex(c => c.id === classId) + step + n) % n;
  pick(D.classes[i].id); $('names').children[i].focus();
});

// ---------- list, form, done ----------
function listView() {
  const c = cls(classId), list = of(classId), shown = all ? list : list.slice(0, SHOW);
  const saved = mine.read();
  const other = D.classes.filter(x => x.id !== classId).map(x => of(x.id).find(s => s.left > 0)).filter(Boolean).sort((a, b) => a.start - b.start)[0];
  return `
  ${saved.map(b => `<div class="mine"><p><b>${esc(b.name)}</b>، جایت هست: ${cls(b.classId)?.name ?? ''}، ${when(b)}</p><button type="button" class="plain" data-cancel="${b.id}">لغو</button></div>`).join('')}
  <div class="about"><p>${c.text}</p>
    <dl><div><dt>هزینه</dt><dd>${c.priceText} تومان</dd></div><div><dt>مدت</dt><dd>${c.length}</dd></div><div><dt>حاصلش</dt><dd>${c.take}</dd></div></dl></div>
  <h2 class="ask" tabindex="-1">کی میای؟</h2>
  <ul class="days">${shown.map(s => `<li><button type="button" data-session="${s.id}" ${s.left > 0 ? '' : 'disabled'}>
    <span class="date"><b>${s.day}</b><small>${s.month}</small></span>
    <span class="what"><b>${s.weekday}</b><small>ساعت ${s.time}</small></span>
    <span class="fill">${seats(s.left)}<small${s.left > 0 && s.left < 3 ? ' class="few"' : ''}>${leftText(s.left)}</small></span></button></li>`).join('')}</ul>
  ${list.some(s => s.left > 0) ? '' : `<div class="alt"><p>${list.length ? 'همهٔ جلسه‌های این کلاس پر است.' : 'برای این کلاس فعلاً جلسه‌ای نگذاشته‌ایم.'}</p>${other ? `<button type="button" class="btn" data-session="${other.id}">به‌جایش ${cls(other.classId).name}، ${other.weekday} ${other.day} ${other.month}</button>` : ''}</div>`}
  ${list.length > shown.length ? `<button type="button" class="plain more" data-more>${fa(list.length - shown.length)} جلسهٔ دیگر را نشان بده</button>` : ''}`;
}

function formView() {
  const c = cls(session.classId);
  return `
  <div class="chosen"><span class="date"><b>${session.day}</b><small>${session.month}</small></span>
    <div><h2 class="ask" tabindex="-1">${c.name}، ${session.weekday} ساعت ${session.time}</h2><p>${c.length}، ${c.priceText} تومان، ${leftText(session.left)}</p></div>
    <button type="button" class="plain" data-back>روز دیگر</button></div>
  <form novalidate>
    <div class="alert" role="alert" hidden></div>
    <div class="field"><label for="name">اسم و فامیل</label><input id="name" name="name" autocomplete="name" maxlength="120" value="${esc(typed.name)}"><p class="error" id="name-error" hidden></p></div>
    <div class="field"><label for="phone">موبایل</label><input id="phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" dir="ltr" placeholder="۰۹۱۲ ۱۲۳ ۴۵۶۷" maxlength="24" value="${esc(typed.phone)}"><p class="error" id="phone-error" hidden></p><p class="hint">فقط اگر جلسه جابه‌جا شود یا کارت از کوره دربیاید زنگ می‌زنیم.</p></div>
    <div class="go"><button class="btn">این جا مال من</button><p>پولش را سر کلاس می‌دهی.</p></div>
  </form>`;
}

function doneView() {
  const c = cls(booked.classId), left = sessions.find(s => s.id === booked.sessionId)?.left ?? 0;
  return `
  <div class="ok" role="status"><h2 class="ask" tabindex="-1">${booked.weekday} ${booked.day} ${booked.month}،<br>ساعت ${booked.time} می‌بینیمت</h2>
    <p>یک جای کلاس ${c.name} به اسم <b>${esc(booked.name)}</b> است. ده دقیقه زودتر بیا که پیش‌بند ببندی.</p>
    <p>${esc(D.address)}</p>
    <div class="go">${left > 0 ? '<button type="button" class="btn" data-friend>یک نفر دیگر هم میاد</button>' : ''}<button type="button" class="plain" data-back>برگشت به کلاس‌ها</button></div>
    <p class="undo">نمی‌توانی بیایی؟ <button type="button" class="plain" data-cancel="${booked.id}">جایم را لغو کن</button> تا یکی دیگر بیاید.</p><p class="error" role="alert" hidden></p></div>`;
}

function draw(focus) {
  $('panel').innerHTML = { list: listView, form: formView, done: doneView }[view]();
  $('book').dataset.view = view;
  drawNext();
  if (focus) {
    const h = $('panel').querySelector('.ask'); h?.focus({ preventScroll: true });
    $('book').scrollIntoView({ behavior: 'instant' });
  }
}

function showErrors(form, r) {
  for (const k of ['name', 'phone']) {
    const text = r.fields?.[k], p = $(k + '-error');
    p.hidden = !text; p.textContent = text || '';
    if (text) { form[k].setAttribute('aria-invalid', 'true'); form[k].setAttribute('aria-describedby', k + '-error'); }
    else { form[k].removeAttribute('aria-invalid'); form[k].removeAttribute('aria-describedby'); }
  }
  const box = form.querySelector('.alert');
  box.hidden = !!r.fields;
  if (r.fields) return form.querySelector('[aria-invalid]').focus();
  const next = ['full', 'gone'].includes(r.code) && (of(session.classId).find(s => s.left > 0) || sessions.find(s => s.left > 0));
  box.innerHTML = `<p>${esc(r.message)}</p>${next ? `<button type="button" class="btn" data-session="${next.id}">به‌جایش ${next.classId === session.classId ? '' : cls(next.classId).name + '، '}${next.weekday} ${next.day} ${next.month}، ساعت ${next.time}</button>` : ''}`;
}

function openForm(id) {
  session = sessions.find(s => s.id === id); if (!session) return;
  classId = session.classId; view = 'form'; drawClass(); draw(true);
}

$('panel').addEventListener('input', e => { if (e.target.name in typed) typed[e.target.name] = e.target.value; });
$('panel').addEventListener('submit', async e => {
  e.preventDefault();
  const form = e.target, button = form.querySelector('.go .btn');
  if (button.disabled) return;
  button.disabled = true; button.textContent = 'داریم می‌نویسیم…';
  const r = await post('/api/bookings', { sessionId: session.id, ...typed });
  button.disabled = false; button.textContent = 'این جا مال من';
  if (!r.ok) return showErrors(form, r);
  booked = r.booking; mine.write([...mine.read(), booked]);
  typed = { name: '', phone: '' }; view = 'done'; draw(true);
});
$('panel').addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.session) return openForm(b.dataset.session);
  if ('more' in b.dataset) { all = true; draw(); $('panel').querySelectorAll('.days button:not(:disabled)')[Math.min(SHOW, of(classId).filter(s => s.left > 0).length - 1)]?.focus(); return; }
  if ('back' in b.dataset) { view = 'list'; return draw(true); }
  if ('friend' in b.dataset) return openForm(booked.sessionId);
  if (b.dataset.cancel) {
    const saved = mine.read().find(x => x.id === b.dataset.cancel) || booked;
    if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'مطمئنی؟ بله، لغو کن'; return; }
    b.disabled = true;
    const r = await post('/api/cancel', { sessionId: saved.sessionId, id: saved.id, token: saved.token });
    if (!r.ok && r.code !== 'missing') { b.disabled = false; b.textContent = 'نشد، دوباره بزن'; return; }
    mine.write(mine.read().filter(x => x.id !== saved.id));
    view = 'list'; draw(true);
    $('panel').insertAdjacentHTML('afterbegin', '<p class="note-ok" role="status">لغو شد و جایت آزاد است. هر وقت خواستی دوباره بیا.</p>');
  }
});

async function refresh() {
  try { const r = await fetch('/api/sessions'); if (r.ok) sessions = (await r.json()).sessions; } catch { return; }
  if (view === 'list' && !$('panel').contains(document.activeElement)) draw(); else drawNext();
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });
addEventListener('pageshow', e => { if (e.persisted) refresh(); });

drawClass(); draw();
