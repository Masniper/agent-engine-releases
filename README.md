# Agent Engine releases

**Correct your coding agent once. The next session still knows.** Agent Engine keeps your request, every correction, the open steps and the checks that ran on your computer. Claude Code and Codex both read and write that record, so either one can pick up the work.

This repository hosts [public documentation](https://masniper.github.io/agent-engine-releases/), installers and checksums. The Agent Engine source code is private.

## Agent Engine 1.17.0

Ask for a page or a small app and get one that looks like today. The interface expert starts from one strong picture, gives the desktop its own layout and checks the running app. In a blind trial its sites won 16 of 16 comparisons with the version before, at about a third more cost.

Since 1.15.0 one name installs a whole field. The game expert makes small games you can win and lose, the content expert writes, films and edits your video, and 40 of the 60 offline experts have a new version. [Play seven games](https://masniper.github.io/agent-engine-releases/experts/game/) · [Watch nine films](https://masniper.github.io/agent-engine-releases/experts/content/)

[Start a project](https://masniper.github.io/agent-engine-releases/start/) · [What changed](https://masniper.github.io/agent-engine-releases/releases/#whats-new) · [Compared with Engram, MCP Memory, SpannerCG and Graphify](https://masniper.github.io/agent-engine-releases/benchmarks/) · [Changelog](CHANGELOG.md)

## Download and verify

1. Open the [latest release](https://github.com/Masniper/agent-engine-releases/releases/latest) and download the ZIP for your system together with `SHA256SUMS`.
2. Compare the ZIP with its matching entry in `SHA256SUMS` before extracting it.

   ```sh
   # Linux
   sha256sum --ignore-missing -c SHA256SUMS
   ```

   ```powershell
   # Windows (PowerShell): compare the output with the line for this file in SHA256SUMS
   (Get-FileHash .\agent-engine-windows-x86_64.zip -Algorithm SHA256).Hash.ToLower()
   ```

   If the hash does not match, delete the file and download it again.

3. Extract into a fresh folder. Run `assist --version` and check for `Agent Engine 1.17.0`. Keep the companion files beside the executable.

Before upgrading, stop all writers and back up the state directory and every project that shares it. Update every host that shares it, because 1.12.0 does not fully respect a waiting message.

---

<div dir="rtl">

# فایل‌های نصب Agent Engine

**نظرت عوض شد؟ چت بعدی خبر دارد.** Agent Engine درخواستت، همهٔ اصلاح‌ها، کارهای باز و نتیجهٔ تست‌ها را روی رایانهٔ خودت نگه می‌دارد. Claude Code و Codex هر دو همین سابقه را می‌خوانند و در آن می‌نویسند، پس هر کدام می‌تواند کار را ادامه بدهد.

این مخزن شامل مستندات عمومی، فایل‌های نصب و هش آن‌هاست. کد منبع Agent Engine خصوصی است.

## نسخهٔ ۱٫۱۷٫۰

یک صفحه یا برنامهٔ کوچک بخواه و چیزی بگیر که امروزی به نظر برسد. متخصص رابط کاربری از یک تصویر قوی شروع می‌کند، برای دسکتاپ چیدمان جدا می‌سازد و برنامهٔ در حال اجرا را بررسی می‌کند. در آزمون کور، سایت‌هایش هر ۱۶ مقایسه با نسخهٔ قبل را بردند و حدود یک‌سوم گران‌تر شدند.

از نسخهٔ ۱٫۱۵٫۰: یک نام کل یک حوزه را نصب می‌کند. متخصص بازی، بازی کوچکی می‌سازد که برد و باخت دارد؛ متخصص محتوا سناریو می‌نویسد، فیلم می‌سازد و ویدیویت را تدوین می‌کند. ۴۰ متخصص از ۶۰ متخصص آفلاین هم نسخهٔ تازه دارند. [هفت بازی](https://masniper.github.io/agent-engine-releases/fa/experts/game/) · [نه فیلم](https://masniper.github.io/agent-engine-releases/fa/experts/content/)

[شروع کار](https://masniper.github.io/agent-engine-releases/fa/start/) · [چه چیزی عوض شده؟](https://masniper.github.io/agent-engine-releases/fa/releases/#whats-new) · [مقایسه با Engram، MCP Memory، SpannerCG و Graphify](https://masniper.github.io/agent-engine-releases/fa/benchmarks/) · [تغییرات نسخه](CHANGELOG.md)

## دریافت و بررسی

۱. [آخرین نسخه](https://github.com/Masniper/agent-engine-releases/releases/latest) را باز کن و فایل ZIP مخصوص سیستم خود را همراه با `SHA256SUMS` بگیر.

۲. پیش از باز کردن فایل، هش آن را با خط همان فایل در `SHA256SUMS` مقایسه کن (دستورهای بالا برای لینوکس و ویندوز). اگر یکی نبود، فایل را پاک و دوباره دریافت کن.

۳. فایل را در پوشه‌ای تازه باز کن. با اجرای `assist --version` باید عبارت `Agent Engine 1.17.0` را ببینی. فایل‌های همراه را کنار فایل اجرایی نگه دار.

پیش از ارتقا، همهٔ برنامه‌هایی را که در دفتر پروژه می‌نویسند متوقف کن و از پوشهٔ داده و همهٔ پروژه‌های متصل به آن پشتیبان بگیر. همهٔ دستیارهایی را که به این دفتر وصل‌اند با هم به‌روز کن، چون ۱٫۱۲٫۰ انتظار پیام‌ها را کامل رعایت نمی‌کند.

</div>
