# Agent Engine releases

Agent Engine keeps a project's decisions, corrections and test results in one shared memory, so work started with one AI assistant can continue in another chat, model or host.

This repository hosts [public documentation](https://masniper.github.io/agent-engine-releases/), installers and checksums. The Agent Engine source code is private.

## Download and verify

1. Open the [latest release](https://github.com/Masniper/agent-engine-releases/releases/latest) and download the ZIP for your system together with `SHA256SUMS`.
2. Check the file before you unpack it:

   ```sh
   # Linux
   sha256sum --ignore-missing -c SHA256SUMS
   ```

   ```powershell
   # Windows (PowerShell): compare the output with the line for this file in SHA256SUMS
   (Get-FileHash .\agent-engine-windows-x86_64.zip -Algorithm SHA256).Hash.ToLower()
   ```

   If the hash does not match, delete the file and download it again.

Setup steps and release notes are on the [Agent Engine site](https://masniper.github.io/agent-engine-releases/).

---

<div dir="rtl">

# فایل‌های نصب Agent Engine

Agent Engine تصمیم‌ها، اصلاح‌ها و نتیجهٔ آزمون‌های یک پروژه را در یک حافظهٔ مشترک نگه می‌دارد تا کاری که با یک دستیار هوش مصنوعی شروع شده، در چت، مدل یا میزبان دیگری ادامه پیدا کند.

این مخزن شامل مستندات عمومی، فایل‌های نصب و هش آن‌هاست. کد منبع Agent Engine خصوصی است.

## دریافت و بررسی

۱. [آخرین نسخه](https://github.com/Masniper/agent-engine-releases/releases/latest) را باز کنید و فایل ZIP مخصوص سیستم خود را همراه با `SHA256SUMS` دریافت کنید.

۲. پیش از باز کردن فایل، هش آن را با خط همان فایل در `SHA256SUMS` مقایسه کنید (دستورهای بالا برای لینوکس و ویندوز). اگر یکی نبود، فایل را پاک و دوباره دریافت کنید.

راهنمای نصب و یادداشت‌های هر نسخه در [سایت Agent Engine](https://masniper.github.io/agent-engine-releases/) است.

</div>
