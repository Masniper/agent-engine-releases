<div dir="rtl">

# حافظهٔ مشترک پروژه برای Claude Code و Codex با Agent Engine

[![Agent Engine](docs/assets/share-fa.png)](https://masniper.github.io/agent-engine-releases/fa/)

**نظرت عوض شد؟ چت بعدی خبر دارد.**

به Claude Code می‌گویی شمارهٔ تیکت‌ها بماند و شماره‌تلفن‌ها پاک شود. فردا Codex یا یک چت تازه را باز می‌کنی و این قاعده از یاد رفته. Agent Engine برنامه‌ای است که روی رایانهٔ خودت اجرا می‌شود و درخواستت، همهٔ اصلاح‌ها، کارهای باز و نتیجهٔ تست‌ها را در یک دفتر SQLite نگه می‌دارد. Claude Code و Codex هر دو همین دفتر را می‌خوانند و در آن می‌نویسند، پس هر کدام می‌تواند کار را ادامه بدهد.

**[شروع کار](https://masniper.github.io/agent-engine-releases/fa/start/)** · [دانلود](https://github.com/Masniper/agent-engine-releases/releases/latest) · [راهنما](https://masniper.github.io/agent-engine-releases/fa/guide/) · [۶۰ متخصص](https://masniper.github.io/agent-engine-releases/fa/experts/) · [مقایسه با ابزارهای دیگر](https://masniper.github.io/agent-engine-releases/fa/benchmarks/) · [تازه‌ها](https://masniper.github.io/agent-engine-releases/fa/releases/#whats-new) · **[English](README.md)**

> این مخزن فایل‌های نصب، هش‌ها و مستندات عمومی را دارد. کد منبع Agent Engine خصوصی است.

## چه کاری برایت می‌کند؟

- **کار را از همان‌جا ادامه بده.** در Claude Code شروع کن و در Codex تمام کن، یا یک هفته بعد برگرد. دستیار بعدی آخرین اصلاح، دلیل تصمیم و قدم باز را می‌گیرد.
- **وسط کار سؤال بپرس.** سؤال تو کاری را که در حال انجام است باطل نمی‌کند. اگر خودِ درخواست را عوض کنی، نتیجهٔ نیمه‌تمام درخواست قبلی پذیرفته نمی‌شود.
- **نتیجهٔ تست‌شده را از ادعا جدا کن.** معلوم است کدام تست روی کدام نسخه از درخواست اجرا شده. پذیرفتن نتیجه فقط با توست.
- **متخصص مناسب را بیاور.** ۶۰ راهنمای آفلاین برای زبان‌های برنامه‌نویسی، پایگاه داده، طراحی، نوشتن، بازی و موضوع‌های دیگر. بگو «از فلانی استفاده نکن» و آن متخصص کنار می‌ماند.
- **فارسی بپرس، یادداشت انگلیسی را پیدا کن.** جست‌وجو روی رایانهٔ خودت و در هر دو جهت انجام می‌شود.

## چطور کار می‌کند؟

سابقهٔ هر کار یک **مأموریت** است. هر اصلاح یک **نسخهٔ** تازه به آن اضافه می‌کند و درخواست اول خواندنی می‌ماند.

۱. پیامت را در Claude Code یا Codex می‌نویسی و موتور پرامپت ثبتش می‌کند.

۲. موتور مأموریت، درخواست و اصلاح‌ها را کنار هم نگه می‌دارد.

۳. موتور انتخاب مهارت، متخصص مناسب را پیشنهاد می‌کند و دستیارت کار را انجام می‌دهد.

۴. موتور تأیید نتیجه نشان می‌دهد کدام نسخه تست را گذرانده. بعد تو می‌پذیری یا اصلاح می‌کنی.

۵. موتور تداوم کار، همین سابقه را به چت یا دستیار بعدی می‌دهد.

مدل و تغییر فایل‌ها کار همان دستیار خودت است. پیام‌ها از راه هوک‌هایی ثبت می‌شوند که خودت تأیید می‌کنی.

## همهٔ موتورها، یکی‌یکی

این برنامه ۱۹ بخش دارد، با ۵۵ فرمان، ۴۰ زیرفرمان و ۲۸ ابزار MCP. اسم هر بخش به فرمان‌هایش لینک شده.

### یادش بماند و ادامه بدهد

| موتور | به چه درد می‌خورد |
| --- | --- |
| [موتور پرامپت](https://masniper.github.io/agent-engine-releases/fa/product/#catalog-prompt) | هر پیام را یک بار و در چت درست ثبت می‌کند، حتی اگر دوباره بفرستی. با `capture-check` می‌بینی چت تازه ثبت می‌شود یا نه. |
| [موتور مأموریت](https://masniper.github.io/agent-engine-releases/fa/product/#catalog-missions) | درخواست اول را کنار همهٔ اصلاح‌ها نگه می‌دارد. پیامی که وسط کار می‌رسد گم نمی‌شود. |
| [موتور تداوم کار](https://masniper.github.io/agent-engine-releases/fa/product/#catalog-continuity) | کار نیمه‌تمام را با آخرین نتیجهٔ تست و قدم بعدی به دستیار یا چت بعدی می‌سپارد. |
| [موتور حافظه](https://masniper.github.io/agent-engine-releases/fa/product/#catalog-memory) | تصمیم را با دلیل و نسخه‌اش نگه می‌دارد. می‌توانی همان تصمیم هفتهٔ پیش را بخوانی. |
| [موتور بازیابی](https://masniper.github.io/agent-engine-releases/fa/product/#catalog-retrieval) | یادداشت، چت قبلی و گزارش را به فارسی و انگلیسی پیدا می‌کند و تا منبع می‌رساند. |
| [حافظهٔ مشترک](https://masniper.github.io/agent-engine-releases/fa/product/#catalog-shared) | یادداشت مرورشده را به پروژهٔ دیگری پیشنهاد می‌دهد. صاحب آن پروژه تصمیم می‌گیرد. |

### متخصص را انتخاب کند و کار را پیش ببرد

| موتور | به چه درد می‌خورد |
| --- | --- |
| [موتور مهارت](https://masniper.github.io/agent-engine-releases/fa/product/#catalog-methods) | چک‌لیست یا راهنما را به یک مهارت تبدیل می‌کند و دقیقاً یک نسخه از آن را تأیید می‌کند. |
| [موتور انتخاب مهارت](https://masniper.github.io/agent-engine-releases/fa/product/#catalog-routing) | نشان می‌دهد کدام مهارت تأییدشده به درخواستت می‌خورد، «نه» گفتنت را رعایت می‌کند و می‌گوید چه چیزی کم است. |
| [موتور وظایف](https://masniper.github.io/agent-engine-releases/fa/product/#catalog-tasks) | کار را به قدم‌هایی تقسیم می‌کند که منتظر هم می‌مانند و نشان می‌دهد هر قدم دست کیست. |
| [اجرای ایجنت‌ها](https://masniper.github.io/agent-engine-releases/fa/product/#catalog-agents) | هر ایجنت را در یک پوشهٔ کاری جدا اجرا می‌کند و تعداد تلاش‌ها را محدود می‌کند. |

### بررسی کند، اجازه بگیرد و بهتر شود

| موتور | به چه درد می‌خورد |
| --- | --- |
| [موتور تأیید نتیجه](https://masniper.github.io/agent-engine-releases/fa/product/#catalog-verification) | هر تست را به همان نسخه‌ای وصل می‌کند که آن را گذرانده. پذیرفتن با خودت می‌ماند. |
| [موتور مجوزها](https://masniper.github.io/agent-engine-releases/fa/product/#catalog-operations) | تغییر را قبل از اجرا نشان می‌دهد، یک بار اجازه می‌گیرد و بعد از قطع شدن می‌گوید چه چیزی انجام شده. |
| [بازخورد و بهبود](https://masniper.github.io/agent-engine-releases/fa/product/#catalog-feedback) | تلاش شکست‌خورده را به راه‌حلش وصل می‌کند و هزینه‌های گزارش‌شده را کنار هم می‌گذارد. |

### وصل کند، نگه دارد و جابه‌جا کند

| موتور | به چه درد می‌خورد |
| --- | --- |
| [موتور نصب](https://masniper.github.io/agent-engine-releases/fa/product/#catalog-setup) | قبل از هر تغییری نشان می‌دهد به کدام فایل‌ها دست می‌زند و موقع حذف فقط فایل‌های خودش را برمی‌دارد. |
| [موتور اتصال](https://masniper.github.io/agent-engine-releases/fa/product/#catalog-hooks) | Claude Code و Codex را با هوک و برنامه‌های دیگر را از راه MCP وصل می‌کند. |
| [موتور پایگاه داده](https://masniper.github.io/agent-engine-releases/fa/product/#catalog-database) | سابقه را در SQLite نگه می‌دارد. اگر بخواهی یک نسخهٔ یک‌طرفه هم به PostgreSQL می‌فرستد. |
| [موتور فضای کار](https://masniper.github.io/agent-engine-releases/fa/product/#catalog-workspace) | سابقهٔ پروژه را به نصب تازه می‌برد یا یک تغییر را جدا از فایل‌هایت امتحان می‌کند. |
| [سایت و مستندات](https://masniper.github.io/agent-engine-releases/fa/product/#catalog-website) | راهنما به هشت زبان، همراه یک تحویل نمونه که می‌توانی دنبالش کنی. |
| [ساخت و انتشار](https://masniper.github.io/agent-engine-releases/fa/product/#catalog-release) | بسته‌های ویندوز و لینوکس همراه هش SHA-256. |

## متخصص‌های آفلاین

متخصص یعنی راهنمایی با منبع، نمونه و روش بررسی که دستیارت فقط وقتی کار لازمش دارد می‌خواندش. هر ۶۰ متخصص داخل فایل دانلود هستند و بدون اینترنت کار می‌کنند. با پنج نام، کل یک حوزه نصب می‌شود:

| حوزه | فرمان | ساخته‌هایش را ببین |
| --- | --- | --- |
| وب: طراحی رابط، React، ‏Next.js، ‏Vue، ‏Node.js، پایتون، Go، پایگاه داده، داکر و بیشتر | `assist init experts --install web` | [پنج سایت](https://masniper.github.io/agent-engine-releases/fa/experts/web/#gallery) |
| بازی: طراحی، گرافیک، جلوه، مبارزه، مرحله، صدا، Godot، ‏Unity و Unreal | `assist init experts --install game` | [هفت بازی](https://masniper.github.io/agent-engine-releases/fa/experts/game/#gallery) |
| محتوا: سناریو، فیلم انیمیشنی، تدوین ویدیو، زیرنویس | `assist init experts --install content` | [چهار فیلم](https://masniper.github.io/agent-engine-releases/fa/experts/content/#gallery) |
| موبایل: طراحی رابط، قواعد iOS و Android، ‏Android، ‏Swift، ‏Flutter، ‏React Native، ‏Expo، حریم خصوصی App Store | `assist init experts --install mobile` | [دو اپ](https://masniper.github.io/agent-engine-releases/fa/experts/mobile/#gallery) |
| طراحی محصول: تحقیق، مسیر کاربر، روان‌شناسی، قواعد هر دستگاه، طراحی رابط | `assist init experts --install design` | [دو طرح](https://masniper.github.io/agent-engine-releases/fa/experts/design/#gallery) |

با فرمان `assist init experts --recommended` فقط چیزهایی می‌آید که به پروژه‌ات می‌خورند. [دیدن هر ۶۰ متخصص](https://masniper.github.io/agent-engine-releases/fa/experts/)

## نصب روی ویندوز یا لینوکس

یک رایانهٔ x86-64 با ویندوز، یا لینوکس با نسخهٔ 2.34 یا تازه‌تر glibc لازم است، به‌همراه Claude Code، ‏Codex یا یک برنامهٔ دیگر با پشتیبانی MCP. برای نصب متخصص‌ها نسخهٔ 3.11 یا تازه‌ترِ پایتون لازم است. هنوز بسته‌ای برای macOS نداریم.

۱. فایل ZIP سیستم خودت و `SHA256SUMS` را از [آخرین نسخه](https://github.com/Masniper/agent-engine-releases/releases/latest) بگیر.

۲. قبل از باز کردن فایل، هش آن را بررسی کن. اگر با خط همان فایل در `SHA256SUMS` یکی نبود، فایل را پاک کن و دوباره بگیر.

</div>

```powershell
# Windows (PowerShell)
(Get-FileHash .\agent-engine-windows-x86_64.zip -Algorithm SHA256).Hash.ToLower()
```

```sh
# Linux
sha256sum --ignore-missing -c SHA256SUMS
```

<div dir="rtl">

۳. فایل را در پوشه‌ای باز کن که می‌ماند، آن پوشه را به `PATH` اضافه کن و فایل‌های همراه را کنار برنامه نگه دار.

۴. این فرمان‌ها را داخل یک مخزن Git بزن. `preview` چیزی را عوض نمی‌کند و تأییدی را که `install` برای هر فایل هوک لازم دارد نشانت می‌دهد.

</div>

```sh
assist --version    # Agent Engine 1.18.0
assist preview
assist install
```

<div dir="rtl">

۵. فرمان `assist capture-check --host claude` یا `assist capture-check --host codex` را بزن و سؤالش را در یک چت تازه بفرست تا ببینی چت‌ها ثبت می‌شوند. Codex قبلش می‌خواهد هوک‌های پروژه را تأیید کنی.

فرمان‌های کامل هر سیستم در [راهنمای قدم‌به‌قدم](https://masniper.github.io/agent-engine-releases/fa/start/) هست.

**نسخهٔ قبلی را داری؟** هر برنامه‌ای را که در دفتر پروژه می‌نویسد ببند و از پوشهٔ داده‌ها و همهٔ پروژه‌هایی که از همان پوشه استفاده می‌کنند پشتیبان بگیر. بعد `preview` و `install` را با برنامهٔ تازه بزن، هوک‌های تغییرکرده را در Codex تأیید کن و `assist init experts --update` را اجرا کن.

## مقایسه با ابزارهای دیگر

این ابزارها را خودمان با آزمون‌های کوچکی که خودمان نوشته‌ایم اجرا کردیم. این عددها فقط همان کار را روی یک رایانه نشان می‌دهند و رتبه‌بندی محصول‌ها نیستند.

| یادداشت درست در جای اول، ۲۵ دسامبر ۲۰۲۶ | هر ۴۶ سؤال | هم‌زبان، ۳۰ | زبان دیگر، ۱۶ |
| --- | ---: | ---: | ---: |
| Agent Engine 1.13، جست‌وجوی پروژه | ۳۸ | ۲۳ | ۱۵ |
| Engram 3.9.0، جست‌وجوی پیش‌فرض | ۲۶ | ۲۶ | ۰ |
| MCP Memory 2.2.4 | ۱۳ | ۱۳ | ۰ |

وقتی سؤال و یادداشت هم‌زبان بودند Engram بهتر بود. همهٔ برتری Agent Engine از سؤال‌هایی است که به زبان دیگر پرسیده شده‌اند. [همهٔ نتیجه‌ها، حتی آن‌هایی که باختیم](https://masniper.github.io/agent-engine-releases/fa/benchmarks/)

## داده‌ها کجا می‌مانند؟

- درخواست‌ها، اصلاح‌ها، یادداشت‌ها و نتیجه‌ها در پوشه‌ای روی رایانهٔ خودت و بیرون از مخزن می‌مانند.
- مدل جست‌وجوی فارسی و انگلیسی همراه برنامه می‌آید و روی پردازندهٔ خودت اجرا می‌شود.
- Agent Engine سرویس مدل ندارد و حساب کاربری نمی‌خواهد. دستیارت همچنان چیزی را که می‌خواند برای سرویس خودش می‌فرستد.
- پروژهٔ دیگر نمی‌تواند یادداشت‌هایت را باز کند، مگر خودت چیزی را به اشتراک بگذاری.

[چه چیزی روی رایانه‌ات می‌ماند؟](https://masniper.github.io/agent-engine-releases/fa/trust/)

## سؤال‌های پرتکرار

**هم Claude Code لازم دارم هم Codex؟** نه، یکی کافی است. اگر بعداً دومی را اضافه کنی، همان سابقه را می‌بیند.

**با Cursor یا برنامهٔ دیگری کار می‌کند؟** هر برنامه‌ای که از سرور MCP محلی پشتیبانی کند می‌تواند از ۲۸ ابزار استفاده کند. ثبت خودکار چت با هوک فقط برای Claude Code و Codex هست.

**جای `CLAUDE.md` و `AGENTS.md` را می‌گیرد؟** نه. آن‌ها قاعده‌های ثابت پروژه‌اند. Agent Engine سیر هر کار را نگه می‌دارد: چه خواستی، چه چیزی را عوض کردی، چه چیزی بررسی شد و چه چیزی باز مانده.

**متن‌باز است؟** نه. کد منبع خصوصی است و این مخزن فقط فایل‌های عمومی را دارد.

**کجا آزمایش شده؟** ویندوز و اوبونتو 24.04 در WSL. چت واقعی Claude Code و Codex فقط روی ویندوز بررسی شده.

**چطور حذفش کنم؟** فرمان `assist remove` فایل‌های خودش را برمی‌دارد، فایلی را که تغییر داده‌ای نگه می‌دارد و سابقه‌ات می‌ماند.

## تازهٔ نسخهٔ ۱٫۱۸٫۰

حالا یک فرمان همهٔ چیزهای لازم برای اپ موبایل را می‌آورد و یک فرمان دیگر، طراحی محصول را. در آزمون کور، پک طراحی هر ۸ مقایسه با Claude بدون پک را برد. پک موبایل ۵ مقایسه از ۸ را برد، کمتر از ۶ تایی که شرط گذاشته بودیم؛ پس نمی‌گوییم اپ‌هایش قشنگ‌ترند، ولی به سؤال‌های مربوط به ابزارهای امروز موبایل خیلی بهتر جواب می‌دهد. داورها دو مدل هوش مصنوعی بودند که عکس دیدند. [تغییرات این نسخه](CHANGELOG.md) · [همهٔ نسخه‌ها](https://github.com/Masniper/agent-engine-releases/releases)

## کمک

مشکلی دیدی یا جمله‌ای نامفهوم بود؟ [یک issue باز کن](https://github.com/Masniper/agent-engine-releases/issues). دادهٔ خصوصی پروژه، کلید و متن چت را در آن نگذار.

</div>
