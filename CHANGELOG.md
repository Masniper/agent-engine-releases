# Agent Engine 1.13.0

[Windows and Linux downloads](https://github.com/Masniper/agent-engine-releases/releases/tag/v1.13.0) · [What changed](https://masniper.github.io/agent-engine-releases/releases/#whats-new) · [Compared with other tools](https://masniper.github.io/agent-engine-releases/benchmarks/)

Correct your coding agent once. The next session still knows.

- **Ask while work runs.** Thanks and recognized status questions leave running work alone. Any other message makes it wait until the model in your chat says whether you asked something or changed the task.
- **A refused expert stays out.** "Do not use X" is saved and enforced, in English and Persian. Unclear wording becomes a question for the model.
- **17 new offline experts**, 13 for games and 4 for product design. The library now has 59.
- **Less repeated text in Claude Code.** Guides the chat already has are sent once, and again after a compaction that Claude Code reports. This is not a promise of lower cost: our trials went both ways.
- **Safer merges of agent work.** Files that Git does not list are protected, your signing policy is kept and an interrupted merge can be recovered.

**Before you upgrade.** Stop all writers and back up the state directory and every project that shares it. Then run `install` with the new program and the approvals it prints. Codex asks you to trust its changed hooks. Update every host: 1.12.0 opens the same ledger (schema 16) but does not fully respect a waiting message.

**Tested on** Windows and on Ubuntu 24.04 in WSL. macOS and Linux outside WSL were not tested. A message that arrives in the moment a merge starts does not stop that merge. Of 568 expert checks, ten automatic selections failed, so name the expert when it matters. If you go back to 1.12.0, decide waiting messages first.

<div dir="rtl">

## تغییرات نسخهٔ ۱٫۱۳٫۰

[دانلود برای ویندوز و لینوکس](https://github.com/Masniper/agent-engine-releases/releases/tag/v1.13.0) · [چه چیزی عوض شده؟](https://masniper.github.io/agent-engine-releases/fa/releases/#whats-new) · [مقایسه با ابزارهای دیگر](https://masniper.github.io/agent-engine-releases/fa/benchmarks/)

نظرت عوض شد؟ چت بعدی خبر دارد.

- **وسط کار سؤال بپرس.** تشکر و سؤال‌هایی که معلوم است فقط وضعیت را می‌پرسند، کار در حال اجرا را به هم نمی‌زنند. با هر پیام دیگری کار صبر می‌کند تا مدلِ همان چت بگوید سؤال بوده یا تغییر.
- **متخصصی که رد کردی برنمی‌گردد.** «از فلان متخصص استفاده نکن» ثبت و رعایت می‌شود، چه فارسی بنویسی چه انگلیسی. اگر جمله‌ات روشن نباشد، از مدل پرسیده می‌شود.
- **۱۷ متخصص آفلاین تازه**، ۱۳ تا برای بازی و ۴ تا برای طراحی محصول. حالا ۵۹ متخصص داری.
- **متن تکراری کمتر در Claude Code.** راهنمایی که چت از قبل دارد یک بار فرستاده می‌شود و وقتی Claude Code خبر فشرده شدن چت را بدهد دوباره. قول هزینهٔ کمتر نمی‌دهیم، چون آزمایش‌هایمان هر دو نتیجه را داشت.
- **ادغام امن‌تر کار ایجنت‌ها.** فایل‌هایی که Git در فهرستش ندارد محافظت می‌شوند، تنظیم امضای تو سر جایش می‌ماند و ادغام نیمه‌کاره را می‌شود بازیابی کرد.

**قبل از ارتقا** هر برنامه‌ای را که در دفتر پروژه می‌نویسد ببند و از پوشهٔ داده‌ها و همهٔ پروژه‌هایی که از آن استفاده می‌کنند پشتیبان بگیر. بعد `install` را با برنامهٔ تازه و تأییدهایی که نشانت می‌دهد اجرا کن. Codex یک بار تأیید هوک‌های تغییرکرده را می‌خواهد. همهٔ دستیارها را با هم به‌روز کن، چون ۱٫۱۲٫۰ همان دفتر (ساختار ۱۶) را باز می‌کند ولی انتظار پیام‌ها را کامل رعایت نمی‌کند.

**کجا آزمایش شده؟** ویندوز و Ubuntu 24.04 در WSL. macOS و لینوکسِ بیرون از WSL آزمایش نشده‌اند. پیامی که درست لحظهٔ شروع ادغام برسد، جلوی همان ادغام را نمی‌گیرد. از ۵۶۸ بررسی متخصص‌ها ده انتخاب خودکار هنوز درست نیست، پس وقتی مهم است اسم متخصص را بیاور. اگر خواستی به ۱٫۱۲٫۰ برگردی، اول تکلیف پیام‌های منتظر را روشن کن.

</div>
