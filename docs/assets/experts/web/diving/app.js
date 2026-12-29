const $ = (id) => document.getElementById(id);
const form = $('form');
const fa = (n) => Number(n).toLocaleString('fa-IR');
const faTime = (t) => t.replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]);
const el = (tag, props = {}, ...children) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
};
let data = null;
let pick = { date: null, time: null, people: 1 };
let saved = null;
try { saved = JSON.parse(localStorage.getItem('booking')); } catch {}

const day = () => data.days.find((d) => d.date === pick.date);
const chosen = () => day()?.sessions.find((s) => s.time === pick.time);
const free = (d) => d.sessions.reduce((n, s) => n + s.left, 0);

function nearest(from, people) {
  const list = [...data.days.filter((d) => d.date >= from), ...data.days.filter((d) => d.date < from)];
  for (const d of list) {
    const s = d.sessions.find((x) => x.left >= people && !(d.date === pick.date && x.time === pick.time));
    if (s) return { d, s };
  }
}

function why(s) {
  if (s.closed !== null) return s.closed ? `لغو شده: ${s.closed}` : 'لغو شده';
  if (s.past) return 'وقتش گذشته';
  if (!s.left) return 'پر شد';
  return s.left === 1 ? 'فقط یک جا' : `${fa(s.left)} جای خالی`;
}

function radio(name, value, checked, disabled, ...content) {
  const input = el('input', { type: 'radio', name, value, checked, disabled });
  return el('label', { className: 'choice' }, input, el('span', {}, ...content));
}

function render() {
  $('days').replaceChildren(...data.days.map((d) => {
    const n = free(d);
    return radio('date', d.date, d.date === pick.date, false,
      el('small', {}, d.weekday), el('b', {}, d.day), el('small', {}, d.month),
      el('i', { className: n ? '' : 'none' }, n ? `${fa(n)} جا` : 'جا نیست'));
  }));
  const d = day();
  $('times').replaceChildren(...d.sessions.map((s) =>
    radio('time', s.time, s.time === pick.time, !s.left, el('b', {}, faTime(s.time)), el('small', {}, why(s)))));

  const s = chosen();
  const left = s?.left ?? 0;
  if (left && pick.people > left) {
    pick.people = left;
    $('e-people').textContent = `این سانس ${left === 1 ? 'فقط یک جا' : `${fa(left)} جا`} دارد؛ تعداد را کم کردیم.`;
  } else $('e-people').textContent = '';
  $('people').replaceChildren(...Array.from({ length: data.capacity }, (_, i) =>
    radio('people', i + 1, left > 0 && i + 1 === pick.people, i + 1 > left, fa(i + 1))));

  $('nearest').replaceChildren();
  if (!s || !s.left) {
    const next = nearest(pick.date, pick.people);
    const text = el('p', {}, free(d) ? 'برای ادامه یکی از ساعت‌های خالی را بزنید.' : 'این روز جای خالی ندارد.');
    $('nearest').append(text);
    if (next && !free(d)) {
      const button = el('button', { type: 'button', className: 'ghost' }, `برو به ${next.d.weekday} ${next.d.day} ${next.d.month}، ساعت ${faTime(next.s.time)}`);
      button.onclick = () => { pick.date = next.d.date; pick.time = next.s.time; render(); showDay(); };
      $('nearest').append(button);
    }
  }

  const line = s?.left ? `${d.weekday} ${d.day} ${d.month}، ساعت ${faTime(s.time)} · ${fa(pick.people)} نفر` : 'هنوز ساعتی انتخاب نشده';
  const total = s?.left ? `${fa(data.price * pick.people)} تومان` : '';
  $('summary').replaceChildren(el('span', {}, line), el('b', {}, total));
  $('dock').replaceChildren(el('span', {}, line), el('b', {}, total || 'انتخاب ساعت'));
  $('submit').disabled = !s?.left;
}

function showDay() {
  const strip = $('days');
  const checked = strip.querySelector('input:checked')?.parentElement;
  if (checked) strip.scrollBy({ left: checked.getBoundingClientRect().right - strip.getBoundingClientRect().right });
}

function errors(field, message) {
  for (const node of form.querySelectorAll('.error')) if (node.id !== 'e-people') node.textContent = '';
  for (const node of form.querySelectorAll('[aria-invalid]')) node.removeAttribute('aria-invalid');
  if (!message) return;
  const slot = $(`e-${field}`) ?? $('e-form');
  slot.textContent = message;
  const input = field === 'time' ? form.querySelector('input[name=time]:not(:disabled)') : form.elements[field];
  if (input instanceof HTMLInputElement) { input.setAttribute('aria-invalid', 'true'); input.focus(); }
  else slot.scrollIntoView({ block: 'center' });
}

async function load() {
  try {
    const res = await fetch('/api/days', { cache: 'no-store' });
    if (!res.ok) throw new Error();
    data = await res.json();
  } catch {
    $('load').hidden = false;
    $('load').replaceChildren('روزهای خالی دریافت نشد. ', el('button', { type: 'button', className: 'ghost', onclick: load }, 'دوباره امتحان کن'));
    return;
  }
  if (saved && saved.date < data.days[0].date) forget();
  if (!day()) pick.date = (data.days.find((d) => free(d)) ?? data.days[0]).date;
  if (!chosen()?.left) pick.time = day().sessions.find((s) => s.left)?.time ?? null;
  $('load').hidden = true;
  form.hidden = Boolean(saved);
  $('done').hidden = !saved;
  render();
  showDay();
  if (saved) showDone(saved);
  watchDock();
}

function showDone(b) {
  $('d-when').textContent = `${b.label}، ساعت ${faTime(b.time)} · ${fa(b.people)} نفر`;
  $('d-code').textContent = b.code;
  $('d-total').textContent = `${fa(b.total)} تومان، حضوری`;
  $('d-error').textContent = '';
  $('cancel').textContent = 'لغو این رزرو';
  $('cancel').dataset.sure = '';
  form.hidden = true;
  $('done').hidden = false;
}

form.addEventListener('change', (event) => {
  const { name, value } = event.target;
  if (name === 'date') {
    pick.date = value;
    if (!chosen()?.left) pick.time = day().sessions.find((s) => s.left)?.time ?? null;
  } else if (name === 'time') pick.time = value;
  else if (name === 'people') pick.people = Number(value);
  else return;
  errors();
  render();
  form.querySelector(`input[name=${name}][value="${value}"]`)?.focus({ preventScroll: true });
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  errors();
  const button = $('submit');
  button.disabled = true;
  button.textContent = 'در حال ثبت…';
  try {
    const res = await fetch('/api/bookings', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...pick, name: form.elements.name.value, phone: form.elements.phone.value, health: form.elements.health.checked }),
    });
    const body = await res.json();
    if (!res.ok) {
      if (res.status === 409) await load();
      errors(body.field, body.error);
    } else {
      saved = body;
      try { localStorage.setItem('booking', JSON.stringify(body)); } catch {}
      showDone(body);
      $('done').focus();
    }
  } catch {
    errors('form', 'ارتباط برقرار نشد. نوشته‌هایتان سر جایش است؛ دوباره «ثبت رزرو» را بزنید.');
  }
  button.textContent = 'ثبت رزرو';
  button.disabled = !chosen()?.left;
});

function forget() {
  saved = null;
  try { localStorage.removeItem('booking'); } catch {}
}

$('again').onclick = () => { forget(); $('done').hidden = true; form.hidden = false; load(); };

$('cancel').onclick = async () => {
  const button = $('cancel');
  if (!button.dataset.sure) {
    button.dataset.sure = '1';
    button.textContent = 'مطمئنم، لغو شود';
    return;
  }
  try {
    const res = await fetch('/api/cancel', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code: saved.code, token: saved.token }) });
    if (!res.ok) throw new Error((await res.json()).error);
    forget();
    $('done').hidden = true;
    await load();
    $('load').hidden = false;
    $('load').textContent = 'رزرو لغو شد. هر وقت خواستید روز دیگری انتخاب کنید.';
  } catch (error) {
    $('d-error').textContent = error instanceof TypeError ? 'ارتباط برقرار نشد. دوباره امتحان کنید.' : error.message;
  }
};

// نوار پایین گوشی: وقتی روزها دیده می‌شوند ولی دکمهٔ ثبت هنوز نه.
let watching = false;
function watchDock() {
  if (watching) return;
  watching = true;
  const update = () => {
    const box = form.getBoundingClientRect();
    const button = $('submit').getBoundingClientRect();
    $('dock').hidden = form.hidden || box.top > innerHeight * 0.6 || button.top < innerHeight;
  };
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  form.addEventListener('change', update);
}

// حالت‌هایی برای عکس‌گرفتن و بازبینی؛ چیزی ذخیره نمی‌کنند.
window.demoStates = {
  invalid: () => { errors('phone', 'شمارهٔ موبایل ۱۱ رقم است و با ۰۹ شروع می‌شود.'); $('book').scrollIntoView(); },
  fullDay: async () => {
    await ready;
    const d = data.days.find((x) => !free(x));
    if (d) { pick.date = d.date; pick.time = null; render(); showDay(); }
    $('book').scrollIntoView();
  },
  success: async () => { await ready; showDone({ label: 'پنجشنبه ۱۰ دی', time: '09:00', people: 2, code: 'GH-4821', total: 7000000 }); $('book').scrollIntoView(); },
};

const ready = load();
