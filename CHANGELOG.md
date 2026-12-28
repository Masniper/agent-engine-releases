# Agent Engine 1.15.1

[Windows and Linux downloads](https://github.com/Masniper/agent-engine-releases/releases/tag/v1.15.1) · [What changed](https://masniper.github.io/agent-engine-releases/releases/#whats-new)

A patch for people who upgrade or set up Codex. The 60 experts are the same as in 1.15.0.

- **Hooks stay single.** When the installation receipt in the state directory was lost, an upgrade added every hook a second time and `integrate` stopped. Agent Engine now recognizes its earlier build without the receipt. If your project already has doubled hooks, `install` and `integrate --apply` with this version clean them up. Hooks of your own and hooks you changed stay.
- **Where to approve hooks in Codex.** In the desktop app choose **Review hooks** beside the message box, or open **Settings > Hooks**. The program also says what to do when PowerShell does not know `codex`.
- **Approved, but nothing is recorded?** On Windows Codex keeps approval for `C:\` and `c:\` apart. `capture-check` now says so.

**To upgrade**, stop all writers and back up the state directory and every project that shares it. Run `install` with the new program and the approvals it prints, then `integrate --apply` if you use it, and trust the changed hooks in Codex. The ledger stays at schema 16 and can be shared with 1.13.0 to 1.15.0.

**Tested on** Windows and on Ubuntu 24.04 in WSL. macOS and Linux outside WSL were not tested. If the state folder itself was copied to another place, the old hooks still point at the old one and stay. If the receipt is lost and you changed one of the old hooks, it stays beside the new one; remove the one you do not want. The place of the approval in the Codex app comes from its own files and a user’s report. We did not click through it ourselves.

<div dir="rtl">

## تغییرات نسخهٔ ۱٫۱۵٫۱

[دانلود برای ویندوز و لینوکس](https://github.com/Masniper/agent-engine-releases/releases/tag/v1.15.1) · [چه چیزی عوض شده؟](https://masniper.github.io/agent-engine-releases/fa/releases/#whats-new)

این نسخه برای کسانی است که ارتقا می‌دهند یا Codex را راه می‌اندازند. هر ۶۰ متخصص همان نسخهٔ ۱٫۱۵٫۰ هستند.

- **هوک‌ها دیگر دوتایی نمی‌شوند.** اگر رسید نصب در پوشهٔ داده‌ها گم شده بود، ارتقا همهٔ هوک‌ها را یک بار دیگر اضافه می‌کرد و `integrate` متوقف می‌شد. حالا برنامه نسخهٔ قبلی خودش را بدون رسید هم می‌شناسد. اگر هوک‌های پروژه‌ات دوتایی شده، `install` و `integrate --apply` با این نسخه درستش می‌کند. هوک‌های خودت و هوک‌هایی که تغییر داده‌ای می‌مانند.
- **تأیید هوک در Codex کجاست؟** در برنامهٔ دسکتاپ، **Review hooks** کنار جعبهٔ پیام یا **Settings > Hooks**. برنامه این را هم می‌گوید که اگر PowerShell دستور `codex` را نشناخت چه کنی.
- **تأیید کرده‌ای ولی چیزی ثبت نمی‌شود؟** در ویندوز، Codex تأیید `C:\` و `c:\` را جدا نگه می‌دارد. حالا `capture-check` این را می‌گوید.

**برای ارتقا** هر برنامه‌ای را که در دفتر پروژه می‌نویسد ببند و از پوشهٔ داده‌ها و همهٔ پروژه‌هایی که از همان پوشه استفاده می‌کنند پشتیبان بگیر. `install` را با برنامهٔ تازه و تأییدهایی که نشانت می‌دهد اجرا کن، اگر از `integrate` استفاده می‌کنی `integrate --apply` را هم بزن و هوک‌های تغییرکرده را در Codex تأیید کن. ساختار دفتر همان ۱۶ است و با ۱٫۱۳٫۰ تا ۱٫۱۵٫۰ مشترک می‌ماند.

**کجا آزمایش شده؟** ویندوز و Ubuntu 24.04 در WSL. macOS و لینوکسِ بیرون از WSL آزمایش نشده‌اند. اگر خود پوشهٔ داده‌ها را جای دیگری کپی کرده باشی، هوک‌های قدیمی به جای قبلی وصل‌اند و می‌مانند. اگر رسید گم شده و یکی از هوک‌های قدیمی را خودت تغییر داده باشی، آن هوک کنار هوک تازه می‌ماند؛ هرکدام را نمی‌خواهی پاک کن. جای تأیید در برنامهٔ Codex را از فایل‌های خود برنامه و گزارش یک کاربر نوشته‌ایم و خودمان در پنجرهٔ برنامه امتحانش نکرده‌ایم.

</div>
