# Agent Engine 1.18.0

[Windows and Linux downloads](https://github.com/Masniper/agent-engine-releases/releases/tag/v1.18.0) · [What changed](https://masniper.github.io/agent-engine-releases/releases/#whats-new)

One command now brings everything for a phone app, and one more for product design.

- **Mobile pack.** `assist init experts --install mobile` installs 8 experts: interface design, the rules of iOS and Android, Android, Swift, Flutter, React Native, Expo and the App Store privacy check. It takes about 110 MB, mostly the offline Android manuals. [Try two apps it made](https://masniper.github.io/agent-engine-releases/experts/mobile/#gallery)
- **Product design pack.** `assist init experts --install design` installs 5 experts that question the problem first, then design the flow and a prototype you can click through. It takes about 5 MB. [Click through two designs](https://masniper.github.io/agent-engine-releases/experts/design/#gallery)

**What we measured.** The rule was written before the first build: a pack counts as better only with at least 6 of 8 blind verdicts. The design pack won 8 of 8 against Claude without it, for about twice the cost. The mobile pack won 5 of 8 for about 22% more, so we do not claim better looking apps. It does know current phone tools better: 33 instead of 21 right answers to 34 questions with Claude Sonnet, chosen where a model had failed before.

The engine and the 60 experts are the same as in 1.17.0. A part that belongs to two packs is installed once.

**To upgrade**, stop all writers and back up the state directory and every project that shares it. Run `install` with the new program and the approvals it prints, then `integrate --apply` if you use it, and trust the changed hooks in Codex. The ledger stays at schema 16 and can be shared with 1.13.0 to 1.17.0.

**Tested on** Windows and on Ubuntu 24.04 in WSL. The judges were two AI models that saw pictures, and each pack was tried on two requests only. No app ran on a real phone. macOS and Linux outside WSL were not tested.

<div dir="rtl">

## تغییرات نسخهٔ ۱٫۱۸٫۰

[دانلود برای ویندوز و لینوکس](https://github.com/Masniper/agent-engine-releases/releases/tag/v1.18.0) · [چه چیزی عوض شده؟](https://masniper.github.io/agent-engine-releases/fa/releases/#whats-new)

حالا یک فرمان همهٔ چیزهای لازم برای اپ موبایل را می‌آورد و یک فرمان دیگر، همهٔ چیزهای لازم برای طراحی محصول را.

- **پک موبایل.** `assist init experts --install mobile` هشت متخصص نصب می‌کند: طراحی رابط، قواعد iOS و Android، ‏Android، ‏Swift، ‏Flutter، ‏React Native، ‏Expo و بررسی حریم خصوصی App Store. حدود ۱۱۰ مگابایت جا می‌گیرد، بیشترش مستندات آفلاین Android. [دو اپی را که ساخته امتحان کن](https://masniper.github.io/agent-engine-releases/fa/experts/mobile/#gallery)
- **پک طراحی محصول.** `assist init experts --install design` پنج متخصص نصب می‌کند که اول خود مسئله را زیر سؤال می‌برند، بعد مسیر کاربر و یک نمونهٔ قابل کلیک طراحی می‌کنند. حدود ۵ مگابایت جا می‌گیرد. [روی دو طرحش کلیک کن](https://masniper.github.io/agent-engine-releases/fa/experts/design/#gallery)

**چه چیزی را اندازه گرفتیم؟** قاعده را پیش از اولین ساخت نوشتیم: یک پک فقط وقتی بهتر حساب می‌شود که در آزمون کور حداقل ۶ رأی از ۸ بگیرد. پک طراحی در برابر Claude بدون پک هر ۸ رأی را گرفت و ساختش حدود دو برابر خرج برداشت. پک موبایل با حدود ۲۲٪ هزینهٔ بیشتر ۵ رأی از ۸ گرفت؛ پس نمی‌گوییم اپ‌هایش قشنگ‌ترند. ولی ابزارهای امروز موبایل را بهتر می‌شناسد: از ۳۴ سؤال، Claude Sonnet با آن به ۳۳ تا درست جواب داد و بدون آن به ۲۱ تا. سؤال‌ها از جاهایی انتخاب شده بودند که قبلاً مدلی اشتباه کرده بود.

خود موتور و ۶۰ متخصص همان‌هایی هستند که در نسخهٔ ۱٫۱۷٫۰ بودند. متخصصی که در دو پک باشد فقط یک بار نصب می‌شود.

**برای ارتقا** هر برنامه‌ای را که در دفتر پروژه می‌نویسد ببند و از پوشهٔ داده‌ها و همهٔ پروژه‌هایی که از همان پوشه استفاده می‌کنند پشتیبان بگیر. `install` را با برنامهٔ تازه و تأییدهایی که نشانت می‌دهد اجرا کن، اگر از `integrate` استفاده می‌کنی `integrate --apply` را هم بزن و هوک‌های تغییرکرده را در Codex تأیید کن. ساختار دفتر همان ۱۶ است و با ۱٫۱۳٫۰ تا ۱٫۱۷٫۰ مشترک می‌ماند.

**کجا آزمایش شده؟** ویندوز و Ubuntu 24.04 در WSL. داورها دو مدل هوش مصنوعی بودند که عکس دیدند و هر پک فقط با دو درخواست امتحان شد. هیچ اپی روی گوشی واقعی اجرا نشده. macOS و لینوکسِ بیرون از WSL آزمایش نشده‌اند.

</div>
