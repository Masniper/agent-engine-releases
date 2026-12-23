# Agent Engine releases

Agent Engine keeps a project's decisions, corrections and test results in one shared memory, so work started with one AI assistant can continue in another chat, model or host.

This repository hosts [public documentation](https://masniper.github.io/agent-engine-releases/), installers and checksums. The Agent Engine source code is private.

## Agent Engine 1.12.0

Ask a second agent to review a migration while you edit a file. Agent Execution checks the review checkout before it uses an attempt. The Verification Engine can require the decision, the check, an open question and a next step in one line.

[Start a project](https://masniper.github.io/agent-engine-releases/start/) · [Follow the review](https://masniper.github.io/agent-engine-releases/guide/#review-112) · [Explore 19 areas](https://masniper.github.io/agent-engine-releases/product/#feature-catalog) · [Changelog](CHANGELOG.md)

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

3. Extract into a fresh folder. Run `assist --version` and check for `Agent Engine 1.12.0`. Keep the companion files beside the executable.

Before upgrading, stop all writers and back up the state directory and every project that shares it. Update all writers before you require one-line review results.

---

<div dir="rtl">

# فایل‌های نصب Agent Engine

Agent Engine تصمیم‌ها، اصلاح‌ها و نتیجهٔ آزمون‌های یک پروژه را در یک حافظهٔ مشترک نگه می‌دارد تا کاری که با یک دستیار هوش مصنوعی شروع شده، در چت، مدل یا میزبان دیگری ادامه پیدا کند.

این مخزن شامل مستندات عمومی، فایل‌های نصب و هش آن‌هاست. کد منبع Agent Engine خصوصی است.

## نسخهٔ ۱٫۱۲٫۰

فرض کن داری فایلی را تغییر می‌دهی و از ایجنت دیگری می‌خواهی انتقال داده‌ها را بازبینی کند. بخش اجرای ایجنت‌ها پیش از مصرف سهمیهٔ تلاش، پوشهٔ بازبینی را بررسی می‌کند. می‌توانی از موتور تأیید نتیجه بخواهی فقط پاسخی را بپذیرد که تصمیم، بررسی انجام‌شده، پرسش باز و قدم بعدی را در یک خط بیاورد.

[شروع کار](https://masniper.github.io/agent-engine-releases/fa/start/) · [تمرین بازبینی](https://masniper.github.io/agent-engine-releases/fa/guide/#review-112) · [آشنایی با ۱۹ بخش](https://masniper.github.io/agent-engine-releases/fa/product/#feature-catalog) · [تغییرات نسخه](CHANGELOG.md)

## دریافت و بررسی

۱. [آخرین نسخه](https://github.com/Masniper/agent-engine-releases/releases/latest) را باز کن و فایل ZIP مخصوص سیستم خود را همراه با `SHA256SUMS` بگیر.

۲. پیش از باز کردن فایل، هش آن را با خط همان فایل در `SHA256SUMS` مقایسه کن (دستورهای بالا برای لینوکس و ویندوز). اگر یکی نبود، فایل را پاک و دوباره دریافت کن.

۳. فایل را در پوشه‌ای تازه باز کن. با اجرای `assist --version` باید عبارت `Agent Engine 1.12.0` را ببینی. فایل‌های همراه را کنار فایل اجرایی نگه دار.

پیش از ارتقا، همهٔ برنامه‌هایی را که در دفتر پروژه می‌نویسند متوقف کن و از پوشهٔ داده و همهٔ پروژه‌های متصل به آن پشتیبان بگیر. پیش از اجباری کردن نتیجهٔ یک‌خطی، همهٔ این برنامه‌ها را به‌روز کن.

</div>
