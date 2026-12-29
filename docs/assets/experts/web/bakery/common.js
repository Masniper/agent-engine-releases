'use strict';
const $ = (s, el = document) => el.querySelector(s);
const fa = (n) => Number(n).toLocaleString('fa-IR');
const toman = (n) => `${fa(n)} تومان`;
const latin = (s) => String(s).replace(/[۰-۹]/g, (d) => d.charCodeAt(0) - 1776).replace(/[٠-٩]/g, (d) => d.charCodeAt(0) - 1632);
const digits = (s) => String(s).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const clock = (ms) => new Date(ms).toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Tehran' });
const tehranNow = () => new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Tehran' });

/** اختلاف ساعت گوشی با سرور را حساب می‌کنیم تا «چند دقیقه پیش» غلط نشود. */
let skew = 0;
const now = () => Date.now() + skew;
function ago(ms) {
  const m = Math.floor((now() - ms) / 60000);
  if (m < 1) return 'همین الان';
  if (m < 60) return `${fa(m)} دقیقه پیش`;
  return `ساعت ${clock(ms)}`;
}

async function call(path, body, method = body ? 'POST' : 'GET') {
  let res;
  try {
    res = await fetch(path, { method, headers: body ? { 'content-type': 'application/json' } : {}, body: body && JSON.stringify(body), signal: AbortSignal.timeout(10000) });
  } catch {
    throw Object.assign(new Error('به نانوایی وصل نشدیم. اینترنت را ببینید و دوباره بزنید.'), { status: 0 });
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(data.error || 'مشکلی پیش آمد.'), { status: res.status, data });
  if (data.now) skew = data.now - Date.now();
  return data;
}

/** خبرِ زنده از سرور، به‌علاوهٔ نگاهِ دوره‌ای اگر اتصال زنده قطع شد. */
function live(refresh) {
  const es = new EventSource('/api/events');
  es.onmessage = refresh;
  es.onopen = refresh;
  setInterval(refresh, 20000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });
}
