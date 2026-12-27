# Agent Engine 1.15.0

[Windows and Linux downloads](https://github.com/Masniper/agent-engine-releases/releases/tag/v1.15.0) · [What changed](https://masniper.github.io/agent-engine-releases/releases/#whats-new) · [Six games it made](https://masniper.github.io/agent-engine-releases/experts/game/) · [Six films it made](https://masniper.github.io/agent-engine-releases/experts/content/)

Ask once for a game, a film or a page. The first result should look as if somebody cared.

- **40 of the 60 experts have a new version.** New guides for design, films, scripts and games had to win a blind trial, and every new fact needed a source. Seven guides lost and stayed out.
- **One name for a whole field.** `init experts --install game` brings all 16 parts, `--install content` its four. A second run adds only what is missing or outdated.
- **Small games from start to end**, with a win, a loss and another round. Two scripted players try the game before you see it.
- **Editing of recorded video** with FFmpeg: wrong takes and dead air out, Persian or English captions in, loudness set, the export measured. It never replaces a file it did not write.
- **Facts about current versions** for web, backend, mobile and game engine work that models still get wrong.
- **The default limit of 16 worker attempts** can be extended by the owner.

**To upgrade**, stop all writers and back up the state directory and every project that shares it. Run `install` with the new program and the approvals it prints, trust the changed hooks in Codex, then run `init experts --update`. The ledger stays at schema 16 and can be shared with 1.13.0 and 1.14.0.

**Tested on** Windows and on Ubuntu 24.04 in WSL. macOS and Linux outside WSL were not tested. The judges of the trials were AI models that saw still pictures. No person has judged the new games and films yet. In the editing test Claude did as well without the guide: there it saves work and proves the result.

<div dir="rtl">

## تغییرات نسخهٔ ۱٫۱۵٫۰

[دانلود برای ویندوز و لینوکس](https://github.com/Masniper/agent-engine-releases/releases/tag/v1.15.0) · [چه چیزی عوض شده؟](https://masniper.github.io/agent-engine-releases/fa/releases/#whats-new) · [شش بازی نمونه](https://masniper.github.io/agent-engine-releases/fa/experts/game/) · [شش فیلم نمونه](https://masniper.github.io/agent-engine-releases/fa/experts/content/)

یک بار بازی، فیلم یا صفحه‌ای بخواه؛ همان نتیجهٔ اول باید نشان بدهد که کسی برایش وقت گذاشته.

- **۴۰ متخصص از ۶۰ متخصص نسخهٔ تازه دارند.** راهنماهای تازهٔ طراحی، فیلم، سناریو و بازی باید آزمون کور را می‌بردند و هر نکتهٔ تازه باید منبع می‌داشت. هفت راهنما باختند و بیرون ماندند.
- **یک نام برای کل یک حوزه.** ‏`init experts --install game` هر ۱۶ بخش بازی را می‌آورد و `--install content` هر چهار بخش محتوا را. بار دوم فقط چیزهای جامانده یا قدیمی را اضافه می‌کند.
- **بازی کوچک از اول تا آخر**، با برد، باخت و دور بعد. دو بازیکن خودکار قبل از تو امتحانش می‌کنند.
- **تدوین ویدیوی ضبط‌شده** با FFmpeg: برداشت خراب و سکوت اضافه بیرون، زیرنویس فارسی یا انگلیسی داخل، صدا تنظیم و خروجی اندازه‌گیری‌شده. فایلی را که خودش نساخته هیچ‌وقت جایگزین نمی‌کند.
- **نکته‌های نسخه‌های امروز** برای وب، بک‌اند، موبایل و موتورهای بازی که مدل‌ها هنوز اشتباه می‌گویند.
- **سقف پیش‌فرض ۱۶ اجرای دستیار** را صاحب پروژه می‌تواند بالا ببرد.

**برای ارتقا** هر برنامه‌ای را که در دفتر پروژه می‌نویسد ببند و از پوشهٔ داده‌ها و پروژه‌ها پشتیبان بگیر. `install` را با برنامهٔ تازه و تأییدهایی که نشانت می‌دهد اجرا کن، هوک‌های تغییرکرده را در Codex تأیید کن و بعد `init experts --update` را بزن. ساختار دفتر همان ۱۶ است و با ۱٫۱۳ و ۱٫۱۴ مشترک می‌ماند.

**کجا آزمایش شده؟** ویندوز و Ubuntu 24.04 در WSL. macOS و لینوکسِ بیرون از WSL آزمایش نشده‌اند. داورهای آزمون‌ها مدل هوش مصنوعی بودند و عکس دیدند. هنوز هیچ آدمی بازی‌ها و فیلم‌های تازه را داوری نکرده. در آزمون تدوین، Claude بدون راهنما هم همان‌قدر خوب کار کرد؛ آن‌جا راهنما کار را راحت‌تر می‌کند و نتیجه را ثابت می‌کند.

</div>
