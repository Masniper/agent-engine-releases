'use strict';
let state = null;
const cart = {};
let ticket = null;
let requestKey = null;

const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { /* حالت خصوصی */ } },
};
$('#name').value = store.get('name') || '';
$('#phone').value = store.get('phone') || '';

const byId = (id) => state.breads.find((b) => b.id === id);
const cartCount = () => Object.values(cart).reduce((a, b) => a + b, 0);
const nextText = (b) => (b.nextAt && b.nextAt > tehranNow() ? `پخت بعدی حدود ${digits(b.nextAt)}` : '');

function buildList() {
  $('#breads').innerHTML = state.breads.map((b) => `
    <li class="bread" data-id="${b.id}">
      <img src="bakery/img/${b.id}.webp" width="900" height="675" alt="">
      <div class="what"><h3>${esc(b.name)}</h3><p class="price"></p><p class="when"></p></div>
      <p class="left"></p>
      <div class="pick">
        <div class="stepper" role="group" aria-label="تعداد ${esc(b.name)}">
          <button type="button" data-step="1" aria-label="یک ${esc(b.name)} بیشتر">+</button>
          <output aria-live="polite">۰</output>
          <button type="button" data-step="-1" aria-label="یک ${esc(b.name)} کمتر">−</button>
        </div>
        <button type="button" class="quiet instead" hidden></button>
      </div>
    </li>`).join('');
}

function render() {
  if (!state) return;
  const { shop, breads } = state;
  if (!$('#breads').children.length) buildList();

  // اگر موجودی کم شد، انتخاب را هم کم می‌کنیم و می‌گوییم
  for (const b of breads) if (cart[b.id] > b.ready) {
    cart[b.id] = b.ready;
    $('#formErr').textContent = `موجودیِ ${b.name} عوض شد؛ انتخابتان را ${fa(b.ready)} کردیم.`;
    if (!b.ready) delete cart[b.id];
  }

  document.title = `نانِ الان — ${shop.name}`;
  $('#shopName').textContent = shop.name;
  $('#shopAddress').textContent = shop.address;
  $('#sample').hidden = !shop.sample;

  const available = breads.filter((b) => b.ready > 0);
  const newest = available.filter((b) => b.outAt).sort((a, b) => b.outAt - a.outAt)[0];
  const soon = breads.map(nextText).filter(Boolean).sort()[0];
  $('#headline').textContent = newest ? `${newest.name}، ${now() - newest.outAt < 15 * 60000 ? 'داغ از تنور' : 'روی پیشخوان'}`
    : available.length ? 'نان موجود است' : 'فعلاً نانی نمانده';
  $('#lead').textContent = !shop.open ? 'امروز کنار گذاشتن بسته است؛ حضوری بیایید.'
    : available.length ? `${newest ? ago(newest.outAt) + ' درآمد. ' : ''}از همین‌جا کنار بگذارید و بیایید ببرید.`
      : soon ? `${soon}. همین صفحه خودش خبر می‌دهد.` : 'با پختِ بعدی، همین صفحه خودش به‌روز می‌شود.';

  const count = cartCount();
  for (const b of breads) {
    const li = $(`.bread[data-id="${b.id}"]`), n = cart[b.id] || 0, out = b.ready === 0;
    li.classList.toggle('out', out);
    li.classList.toggle('chosen', n > 0);
    $('.price', li).textContent = toman(b.price);
    $('.when', li).textContent = out ? nextText(b) || 'منتظر پختِ بعدی' : b.outAt ? `از تنور: ${ago(b.outAt)}` : '';
    $('.when', li).classList.toggle('hot', !out && !!b.outAt && now() - b.outAt < 15 * 60000);
    $('.left', li).innerHTML = out ? '<strong class="gone">تمام شد</strong>' : `<strong>${fa(b.ready)}</strong> <span>تا مانده</span>`;
    $('output', li).textContent = fa(n);
    $('.stepper', li).hidden = out || !shop.open;
    $('[data-step="1"]', li).setAttribute('aria-disabled', n >= b.ready || count >= shop.maxPerOrder);
    $('[data-step="-1"]', li).setAttribute('aria-disabled', n === 0);
    const other = [...available].sort((x, y) => y.ready - x.ready)[0];
    const instead = $('.instead', li);
    instead.hidden = !(out && other && shop.open);
    if (!instead.hidden) { instead.dataset.id = other.id; instead.textContent = `به‌جایش ${other.name} بردارم`; }
  }
  renderCart();
}

function renderCart() {
  const count = cartCount();
  const ids = state.breads.map((b) => b.id).filter((id) => cart[id]);
  const total = ids.reduce((s, id) => s + cart[id] * byId(id).price, 0);
  $('#lines').innerHTML = ids.map((id) => `<li><span>${fa(cart[id])} ${esc(byId(id).name)}</span><span>${toman(cart[id] * byId(id).price)}</span></li>`).join('');
  $('#emptyCart').hidden = count > 0;
  $('#emptyCart').textContent = !state.shop.open ? 'کنار گذاشتن فعلاً بسته است.'
    : state.breads.every((b) => !b.ready) ? 'وقتی نان از تنور درآمد، از همین‌جا کنار بگذارید.' : 'با دکمهٔ «+» کنار هر نان، تعداد را انتخاب کنید.';
  $('#totalRow').hidden = !count;
  $('#total').textContent = toman(total);
  $('#holdHint').textContent = `${fa(state.shop.holdMinutes)} دقیقه نگه می‌داریم. هر نوبت حداکثر ${fa(state.shop.maxPerOrder)} نان.`;
  $('#submit').textContent = count ? `${fa(count)} نان کنار بگذار` : 'کنار بگذار';
  $('#barCount').textContent = `${fa(count)} نان`;
  $('#barTotal').textContent = toman(total);
  updateBar();
  renderTicket();
}

let formVisible = false;
function updateBar() { $('#bar').hidden = !cartCount() || formVisible || !!held(); }
new IntersectionObserver(([e]) => { formVisible = e.isIntersecting; if (state) updateBar(); }, { threshold: 0.15 }).observe($('#order'));
const held = () => ticket && ticket.status === 'held';

function renderTicket() {
  const el = $('#ticket');
  el.hidden = !ticket;
  $('#order').hidden = held();
  $('#side').classList.toggle('has-ticket', !!held());
  if (!ticket) return;
  const items = state.breads.filter((b) => ticket.items[b.id]).map((b) => `${fa(ticket.items[b.id])} ${b.name}`).join('، ');
  const mins = Math.max(0, Math.ceil((ticket.expiresAt - now()) / 60000));
  const html = ticket.status === 'held' ? `
    <h2>کنار گذاشتیم، ${esc(ticket.name)}</h2>
    <p>دم دخل این کد را بگویید:</p>
    <p class="code">${digits(ticket.code)}</p>
    <p class="items">${esc(items)} <strong>${toman(ticket.total)}</strong></p>
    <p class="deadline">تا ساعت <strong>${clock(ticket.expiresAt)}</strong> بیایید (${fa(mins)} دقیقه مانده).</p>
    <button type="button" class="quiet" data-cancel>${confirming ? 'بله، لغو شود' : 'نمی‌آیم، لغو کن'}</button>
    ${confirming ? '<button type="button" class="quiet" data-keep>نه، نگه دار</button>' : ''}
    <p class="err" role="alert">${esc(ticketError)}</p>`
    : `<p class="done">${{ picked: 'نان را تحویل گرفتید. نوشِ جان.', cancelled: 'نوبت لغو شد و نان‌ها به پیشخوان برگشت.', expired: 'مهلتِ نوبت تمام شد و نان‌ها به پیشخوان برگشت.' }[ticket.status]}</p>
       <button type="button" class="quiet" data-dismiss>باشه</button>`;
  if (el.dataset.html !== html) { el.innerHTML = html; el.dataset.html = html; }
}
let confirming = false;
let ticketError = '';

$('#ticket').addEventListener('click', async (e) => {
  const t = e.target;
  if (t.matches('[data-dismiss]')) { ticket = null; store.set('token', null); render(); }
  if (t.matches('[data-keep]')) { confirming = false; renderCart(); }
  if (t.matches('[data-cancel]')) {
    if (!confirming) { confirming = true; renderCart(); $('[data-cancel]').focus(); return; }
    try { ticket = await call(`/api/orders/${ticket.token}`, null, 'DELETE'); ticketError = ''; } catch (err) { ticketError = err.message; }
    confirming = false;
    refresh();
  }
});

$('#breads').addEventListener('click', (e) => {
  const button = e.target.closest('button');
  if (!button || button.getAttribute('aria-disabled') === 'true') return;
  const id = button.classList.contains('instead') ? button.dataset.id : button.closest('.bread').dataset.id;
  const step = Number(button.dataset.step || 1);
  if (step > 0 && (cartCount() >= state.shop.maxPerOrder || (cart[id] || 0) >= byId(id).ready)) return;
  cart[id] = Math.max(0, (cart[id] || 0) + step);
  if (!cart[id]) delete cart[id];
  requestKey = null;
  $('#formErr').textContent = '';
  render();
});

$('#barGo').addEventListener('click', () => {
  $('#order').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  if (!$('#name').value) $('#name').focus({ preventScroll: true });
});

function fieldError(name, message) {
  $(`#${name}Err`).textContent = message || '';
  $(`#${name}`).setAttribute('aria-invalid', !!message);
}

$('#order').addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = $('#name').value.trim(), phone = latin($('#phone').value).replace(/[\s-]/g, '').replace(/^(\+98|0098)/, '0');
  fieldError('name', name.length < 2 ? 'نامتان را بنویسید.' : '');
  fieldError('phone', /^09\d{9}$/.test(phone) ? '' : 'شمارهٔ موبایل ۱۱ رقمی است و با ۰۹ شروع می‌شود.');
  $('#formErr').textContent = cartCount() ? '' : 'اول با دکمهٔ «+» تعداد نان را انتخاب کنید.';
  const bad = $('[aria-invalid="true"]');
  if (bad) return bad.focus();
  if (!cartCount()) return;
  $('#submit').disabled = true;
  requestKey ||= Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-'); // دوبار زدن = یک نوبت
  try {
    ticket = await call('/api/orders', { name, phone, items: cart, key: requestKey });
    store.set('name', name); store.set('phone', phone); store.set('token', ticket.token);
    for (const id of Object.keys(cart)) delete cart[id];
    requestKey = null;
    await refresh();
    $('#ticket').focus();
  } catch (err) {
    $('#formErr').textContent = err.message;
    for (const [k, v] of Object.entries(err.data?.fields || {})) fieldError(k, v);
    await refresh(false);
  } finally {
    $('#submit').disabled = false;
  }
});

async function refresh() {
  try {
    state = await call('/api/state');
    const token = store.get('token');
    if (token) {
      try { ticket = await call(`/api/orders/${token}`); } catch (e) { if (e.status === 404) { ticket = null; store.set('token', null); } }
    }
    $('#offline').hidden = true;
  } catch {
    $('#offline').hidden = false;
  }
  render();
}

window.demoStates = {
  chosen: () => { const b = state.breads.find((x) => x.ready); if (b) cart[b.id] = Math.min(3, b.ready); render(); },
  errors: () => { $('#name').value = ''; $('#phone').value = '۰۹۱۲'; $('#order').requestSubmit(); },
  ticket: () => { ticket = { code: '482', name: 'مریم', items: { barbari: 3, sangak: 1 }, total: 70000, status: 'held', expiresAt: now() + 28 * 60000 }; render(); },
};

refresh();
live(refresh);
setInterval(render, 15000);
