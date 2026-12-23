# Agent Engine 1.12.0

[Windows and Linux downloads](https://github.com/Masniper/agent-engine-releases/releases/tag/v1.12.0) · [Guide](https://masniper.github.io/agent-engine-releases/guide/#review-112) · [Earlier releases](https://masniper.github.io/agent-engine-releases/releases/#whats-new)

This release includes the changes developed for 1.11. The previous public version was 1.10.0.

- **Mission Engine** keeps the current assignment when the prompt hook recognizes a progress question. A correction starts a new revision.
- **Continuity Engine** shows what is ready, claimed or blocked. Use `assist resume MISSION_ID --host codex --context` to recover the current instructions.
- **Agent Execution** checks a planned read before reserving an attempt. A dirty checkout without a valid pinned worktree stops the reservation.
- **Verification Engine** can require four meaningful fields on a single line. A rejected reply can be corrected while the claim is valid.
- **Skill Engine** includes 42 offline experts. The Kubernetes expert adds a K3s guide for a single Linux x86-64 node.

The ledger stays at schema 16. Stop all writers and back up the state and related projects before upgrading. Keep the same version across all writers on constrained steps.

**Known search limits**. In the local comparison, both 1.10 and 1.12 found the expected note in the first three results for 25 of 27 cases. Both missed a Japanese question about a Persian note and a partial English query with a typo.

<div dir="rtl">

## تغییرات نسخهٔ ۱٫۱۲٫۰

[دانلود برای ویندوز و لینوکس](https://github.com/Masniper/agent-engine-releases/releases/tag/v1.12.0) · [راهنما](https://masniper.github.io/agent-engine-releases/fa/guide/#review-112) · [نسخه‌های پیشین](https://masniper.github.io/agent-engine-releases/fa/releases/#whats-new)

این نسخه تغییرات ۱٫۱۱ را هم دارد. نسخهٔ عمومی قبلی ۱٫۱۰٫۰ بود.

- **موتور مأموریت** وقتی هوک تشخیص می‌دهد که فقط وضعیت را پرسیده‌ای، کار را در اختیار همان ایجنت نگه می‌دارد. با تغییر درخواست، بازبینی تازه‌ای ثبت می‌شود.
- **موتور تداوم کار** نشان می‌دهد کدام قدم آماده است، کدام را ایجنت گرفته و کدام متوقف شده است. با `assist resume MISSION_ID --host codex --context` آخرین دستورها را بازیابی کن.
- **بخش اجرای ایجنت‌ها** پیش از مصرف سهمیهٔ تلاش، پوشهٔ کار را برای بازبینی برنامه‌دار بررسی می‌کند. اگر تغییر ثبت‌نشده داشته باشی و پوشهٔ تمیزی روی کامیت تعیین‌شده معرفی نکرده باشی، رزرو انجام نمی‌شود.
- **موتور تأیید نتیجه** می‌تواند پاسخ یک‌خطی با چهار بخش معنادار را الزامی کند. اگر پاسخ رد شود، ایجنت تا پایان مهلت می‌تواند آن را اصلاح کند.
- **موتور مهارت** ۴۲ متخصص آفلاین دارد. راهنمای K3s برای یک گرهٔ لینوکسی x86-64 به متخصص Kubernetes اضافه شده است.

ساختار دفتر همچنان نسخهٔ ۱۶ است. پیش از ارتقا، برنامه‌هایی را که در دفتر می‌نویسند متوقف کن و از پوشهٔ داده و پروژه‌های مرتبط پشتیبان بگیر. برای قدم‌هایی که قالب پاسخ مشخص دارند، همهٔ این برنامه‌ها باید از یک نسخه استفاده کنند.

**محدودیت جست‌وجو**. در آزمون محلی، هر دو نسخهٔ ۱٫۱۰ و ۱٫۱۲ در ۲۵ مورد از ۲۷ مورد، یادداشت موردنظر را بین سه نتیجهٔ اول پیدا کردند. در دو مورد هر دو نسخه جا ماندند. یکی پرسشی ژاپنی دربارهٔ یک یادداشت فارسی بود و دیگری جست‌وجوی انگلیسی ناقص با غلط تایپی.

</div>
