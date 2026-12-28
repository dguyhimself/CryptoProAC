/* =====================================================================
   CryptoPro Academy — Complete Animated Candlestick Encyclopedia
   32 authentic patterns (12 Single, 12 Double, 8 Triple/Multi):
   - Live animated Before -> During -> After SVG charts
   - Detail modal with Entry / Stop-Loss / TP lines + Replay button
   - Live Candle Blending Lab (merging LTF patterns into 1 HTF candle)
   - Interactive Pattern Spotter Drill (with streak & score)
   - Pro Profit-Taking & Fakeout Defense Guide
   - Mastered tracking saved in localStorage
   Zero emojis — crisp inline SVG vector icons & charts only.
===================================================================== */
(function () {
  'use strict';

  const CN_STORE = 'crypto_v2_candles_mastered';
  const _toFa = v => (typeof window.toFa === 'function' ? window.toFa(v) : String(v).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]));
  const _toast = msg => (typeof window.toast === 'function' ? window.toast(msg) : console.log(msg));

  let mastered = new Set(JSON.parse(localStorage.getItem(CN_STORE) || '[]'));

  // Scoped CSS with smooth chart animations (Light & Dark compatible)
  const style = document.createElement('style');
  style.textContent = `
    @keyframes cnDraw {
      from { stroke-dashoffset: 650; opacity: 0.2; }
      to { stroke-dashoffset: 0; opacity: 1; }
    }
    @keyframes cnGrow {
      from { opacity: 0; transform: scaleY(0.15); }
      to { opacity: 1; transform: scaleY(1); }
    }
    @keyframes cnPulseDot {
      0%, 100% { r: 5; opacity: 1; }
      50% { r: 8; opacity: 0.55; }
    }
    @keyframes cnModalIn {
      from { opacity: 0; transform: translateY(16px) scale(0.97); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    .cn-path-anim {
      stroke-dasharray: 650;
      animation: cnDraw 1.25s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }
    .cn-candle-anim {
      transform-box: fill-box;
      transform-origin: center;
      animation: cnGrow 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
    }
    .cn-pulse { animation: cnPulseDot 1.7s infinite ease-in-out; }

    .cn-hero {
      background: linear-gradient(125deg, #0f172a 0%, #065f46 58%, #1e3a8a 100%);
      border-radius: var(--radius-xl);
      padding: 28px 30px;
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
      flex-wrap: wrap;
      margin-bottom: 20px;
      box-shadow: var(--shadow-md);
    }
    .cn-hero h1 { font-size: clamp(1.38rem, 2.5vw, 1.95rem); font-weight: 900; margin: 8px 0 6px; }
    .cn-hero p { color: rgba(255,255,255,0.86); font-size: 0.92rem; max-width: 650px; }

    .cn-mode-bar {
      display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 18px;
    }
    .cn-mode-btn {
      display: inline-flex; align-items: center; gap: 8px;
      padding: 10px 16px; border-radius: 12px;
      border: 1px solid var(--border); background: var(--bg-surface);
      color: var(--text-secondary); font-family: inherit; font-size: 0.85rem; font-weight: 700;
      cursor: pointer; transition: all 0.18s ease;
    }
    .cn-mode-btn:hover { border-color: var(--border-strong); color: var(--text-primary); }
    .cn-mode-btn.active { background: var(--emerald); color: #fff; border-color: var(--emerald); box-shadow: 0 6px 16px -6px rgba(5,150,105,0.5); }

    .cn-toolbar {
      background: var(--bg-surface); border: 1px solid var(--border);
      border-radius: var(--radius-lg); padding: 16px; margin-bottom: 18px;
      display: flex; flex-direction: column; gap: 12px;
    }
    .cn-search-row { display: flex; gap: 10px; flex-wrap: wrap; align-items: center; }
    .cn-filters { display: flex; gap: 6px; flex-wrap: wrap; }
    .cn-fbtn {
      padding: 6px 13px; border-radius: 999px;
      border: 1px solid var(--border); background: var(--bg-subtle);
      color: var(--text-secondary); font-family: inherit; font-size: 0.79rem; font-weight: 700;
      cursor: pointer; transition: all 0.16s ease;
    }
    .cn-fbtn:hover { border-color: var(--blue-border); color: var(--text-primary); }
    .cn-fbtn.active { background: var(--blue-soft); border-color: var(--blue); color: var(--blue); }

    .cn-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(252px, 1fr));
      gap: 15px;
    }
    .cn-card {
      background: var(--bg-surface); border: 1px solid var(--border);
      border-radius: 18px; padding: 14px;
      display: flex; flex-direction: column; gap: 10px;
      cursor: pointer; transition: all 0.2s cubic-bezier(0.22, 1, 0.36, 1);
      box-shadow: var(--shadow-xs);
    }
    .cn-card:hover { transform: translateY(-4px); border-color: var(--blue-border); box-shadow: var(--shadow-md); }
    .cn-card.mastered { border-color: var(--emerald-border); }
    .cn-svg-box {
      background: var(--bg-subtle); border: 1px solid var(--border);
      border-radius: 13px; overflow: hidden; padding: 6px;
    }
    .cn-svg-box svg { width: 100%; height: auto; display: block; }
    .cn-card-title { font-size: 0.94rem; font-weight: 800; line-height: 1.35; }
    .cn-card-en { font-family: var(--font-mono); font-size: 0.72rem; color: var(--text-muted); direction: ltr; text-align: right; }
    .cn-card-desc { font-size: 0.79rem; color: var(--text-secondary); line-height: 1.55; flex: 1; }
    .cn-stars { display: flex; gap: 3px; align-items: center; }
    .cn-sbar { width: 11px; height: 5px; border-radius: 99px; background: var(--bg-muted); }
    .cn-sbar.on { background: var(--emerald); }
    .cn-sbar.on.bear { background: var(--rose); }
    .cn-sbar.on.ind { background: var(--amber); }

    /* Detail Modal */
    .cn-modal-bg {
      display: none; position: fixed; inset: 0; z-index: 150;
      background: rgba(15, 23, 42, 0.62); backdrop-filter: blur(4px);
      padding: 20px; overflow-y: auto; align-items: center; justify-content: center;
    }
    .cn-modal-bg.open { display: flex; }
    .cn-modal {
      background: var(--bg-surface); border: 1px solid var(--border);
      border-radius: 24px; max-width: 920px; width: 100%;
      padding: 26px; box-shadow: var(--shadow-lg);
      animation: cnModalIn 0.25s cubic-bezier(0.22, 1, 0.36, 1);
      max-height: 92vh; overflow-y: auto;
    }
    .cn-m-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 14px; margin-bottom: 16px; }
    .cn-m-grid { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 18px; align-items: start; }
    .cn-plan-box {
      background: var(--bg-subtle); border: 1px solid var(--border);
      border-radius: 15px; padding: 14px 16px; margin-bottom: 10px;
    }
    .cn-plan-row { display: flex; justify-content: space-between; gap: 10px; padding: 7px 0; border-bottom: 1px dashed var(--border); font-size: 0.83rem; }
    .cn-plan-row:last-child { border-bottom: none; }
    .cn-plan-key { color: var(--text-muted); font-weight: 700; white-space: nowrap; }

    /* Blender & Guide & Quiz */
    .cn-panel { display: none; }
    .cn-panel.active { display: block; animation: viewFade 0.25s ease; }
    .cn-2col { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
    .cn-3col { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
    .cn-info-card { background: var(--bg-surface); border: 1px solid var(--border); border-radius: 18px; padding: 20px; box-shadow: var(--shadow-xs); }
    .cn-info-card h3 { font-size: 1rem; font-weight: 800; margin-bottom: 8px; }
    .cn-info-card p, .cn-info-card li { font-size: 0.86rem; color: var(--text-secondary); line-height: 1.72; }
    .cn-info-card ul { padding-right: 18px; }

    @media (max-width: 860px) {
      .cn-m-grid, .cn-2col, .cn-3col { grid-template-columns: 1fr; }
      .cn-modal { padding: 18px; }
    }
  `;
  document.head.appendChild(style);

  /* =====================================================================
     COMPLETE 32 CANDLESTICK PATTERNS DATABASE
     Each candle: { o, h, l, c, pat?: true (highlighted pattern candle) }
     Scale: 0 (bottom) to 100 (top).
     outcome: array of future prices after the pattern (animated!)
  ===================================================================== */
  const C = (o, h, l, c, pat = false) => ({ o, h, l, c, pat });

  const PATTERNS = [
    // ================= 12 SINGLE CANDLE PATTERNS =================
    {
      id: 'hammer', name: 'چکش صعودی', en: 'Hammer', cat: 'single', dir: 'bull', str: 4,
      short: 'سایه پایین بسیار بلند پس از ریزش — دفاع شدید خریداران.',
      story: 'فروشندگان قیمت را با قدرت پایین کشیدند، اما قبل از بسته شدن کندل، خریداران کل فروش را بلعیدند و قیمت را دوباره به نزدیکی نقطه باز شدن برگرداندند!',
      where: 'دقیقاً روی حمایت مهم، کف کانال یا پس از جمع کردن استاپ‌ها (Liquidity Sweep).',
      entry: 'پس از بسته شدن کندل چکش یا شکست سقف سایه بالایی آن.',
      sl: 'کمی پایین‌تر از نوک سایه پایینی چکش.',
      tp: 'TP1: نزدیک‌ترین مقاومت (R:R 1:1.5) | TP2: سقف قبلی (نصف سود را سیو و SL را روی ورود بگذارید).',
      trick: 'اگر سایه بالایی بلند شود یا در وسط رنج باشد، اعتبارش شدیداً افت می‌کند! سایه پایین باید حداقل ۲ برابر بدنه باشد.',
      candles: [C(76,79,62,65), C(65,67,50,53), C(53,55,40,42), C(41,45,14,44,true)],
      outcome: [44, 52, 49, 64, 72, 84],
      levels: { entry: 46, sl: 12, tp: 76 }
    },
    {
      id: 'inv-hammer', name: 'چکش معکوس', en: 'Inverted Hammer', cat: 'single', dir: 'bull', str: 3,
      short: 'سایه بالایی بلند در کف نزولی — تست اولیه قدرت خریداران.',
      story: 'در انتهای ریزش، خریداران برای اولین بار قیمت را خیلی بالا بردند؛ حتی اگر فروشندگان کمی پس زدند، نشان می‌دهد فشار فروش در حال تمام شدن است.',
      where: 'فقط پس از یک موج نزولی واضح روی حمایت قوی.',
      entry: 'حتماً منتظر کندل تاییدی سبز بعدی بمانید (بالای سقف چکش معکوس بسته شود)!',
      sl: 'زیر کف کندل چکش معکوس.',
      tp: 'TP1: مقاومت میان‌مدت | TP2: ناحیه عرضه قبلی.',
      trick: 'تازه‌کارها این را با Shooting Star اشتباه می‌گیرند! فرقش فقط در «مکان» است: در کف = صعودی؛ در سقف = نزولی.',
      candles: [C(78,80,64,66), C(66,68,50,52), C(52,54,36,38), C(36,62,33,40,true)],
      outcome: [40, 50, 48, 60, 74, 82],
      levels: { entry: 48, sl: 31, tp: 76 }
    },
    {
      id: 'hanging-man', name: 'مرد به‌دارآویخته', en: 'Hanging Man', cat: 'single', dir: 'bear', str: 3,
      short: 'ظاهر شبیه چکش، اما در قله روند صعودی — هشدار ضعف خریداران!',
      story: 'با اینکه خریداران دوباره قیمت را بالا کشیدند، وجود آن فروش ناگهانی و سایه پایین بلند نشان می‌دهد فروشندگان بزرگ در قله شروع به عرضه کرده‌اند.',
      where: 'بالای یک روند صعودی طولانی یا روی مقاومت هفتگی/روزانه.',
      entry: 'فقط پس از بسته شدن یک کندل قرمز زیر بدنه آن (تاییدیه الزامی!).',
      sl: 'بالای سقف سایه بالایی.',
      tp: 'TP1: حمایت کوتاه‌مدت | TP2: کف نوسان قبلی.',
      trick: 'تا کندل قرمز بعدی بسته نشود هرگز روی آن Short نگیرید — در روند قوی می‌تواند فقط یک مکث کوتاه باشد!',
      candles: [C(24,40,22,38), C(38,54,35,51), C(51,68,48,66), C(68,72,38,70,true)],
      outcome: [70, 56, 60, 45, 34, 24],
      levels: { entry: 58, sl: 74, tp: 28 }
    },
    {
      id: 'shooting-star', name: 'ستاره دنباله‌دار', en: 'Shooting Star', cat: 'single', dir: 'bear', str: 4,
      short: 'سایه بالایی خیلی بلند روی مقاومت — رد شدن شدید قیمت.',
      story: 'خریداران تلاش کردند سقف را بشکنند (FOMO)، اما فروشندگان قدرتمند همه سفارش‌های خرید را با شدت به پایین کوبیدند و کندل پایین بسته شد.',
      where: 'روی مقاومت مهم، سقف دوگانه یا بعد از پامپ هیجانی و RSI بالای ۷۰.',
      entry: 'پس از بسته شدن کندل قرمز زیر آن یا شکست کف بدنه.',
      sl: 'کمی بالای نوک سایه بالایی.',
      tp: 'TP1: حمایت اول | TP2: ناحیه FVG یا کف موج قبلی.',
      trick: 'روی تایم‌فریم 4H و 1D فوق‌العاده قوی است؛ اگر با حجم بالا همراه باشد نشانه‌ی توزیع نهنگ‌هاست.',
      candles: [C(22,38,20,36), C(36,52,33,49), C(49,64,46,61), C(63,89,58,59,true)],
      outcome: [59, 48, 52, 38, 28, 18],
      levels: { entry: 56, sl: 91, tp: 24 }
    },
    {
      id: 'bull-maru', name: 'ماروبوزو صعودی', en: 'Bullish Marubozu', cat: 'single', dir: 'bull', str: 4,
      short: 'بدنه سبز عظیم تقریباً بدون سایه — کنترل مطلق خریداران.',
      story: 'از ثانیه اول باز شدن تا لحظه بسته شدن، خریداران بدون لحظه‌ای عقب‌نشینی قیمت را بالا بردند. قدرت مومنتوم بسیار بالاست!',
      where: 'در شکست مقاومت (Breakout واقعی) یا خروج از فشردگی رنج.',
      entry: 'تله نگیرید! مستقیم روی قله نپرید — در پولبک به ۵۰٪ بدنه ماروبوزو یا تایم پایین‌تر وارد شوید.',
      sl: 'زیر کف (Open) کندل ماروبوزو.',
      tp: 'TP1: ۱ برابر طول کندل بالاتر | TP2: مقاومت اصلی بعدی.',
      trick: 'اگر بعد از یک روند صعودی طولانی ظاهر شود، گاهی نشانه «آخرین نفس خریداران (Climax)» است، نه شروع!',
      candles: [C(32,36,24,28), C(28,35,25,31), C(31,37,27,33), C(33,73,32,72,true)],
      outcome: [72, 58, 66, 78, 86, 92],
      levels: { entry: 54, sl: 30, tp: 88 }
    },
    {
      id: 'bear-maru', name: 'ماروبوزو نزولی', en: 'Bearish Marubozu', cat: 'single', dir: 'bear', str: 4,
      short: 'بدنه قرمز عظیم تقریباً بدون سایه — تسلط کامل فروشندگان.',
      story: 'فشار فروش از اول تا آخر کندل شدید و پیوسته بوده و هیچ خریداری جرأت دفاع نکرده است.',
      where: 'در شکست حمایت کلیدی رو به پایین یا اخبار منفی ناگهانی.',
      entry: 'در پولبک به میانه بدنه یا روی شکست ادامه.',
      sl: 'بالای سقف (Open) کندل ماروبوزو.',
      tp: 'TP1: حمایت بعدی | TP2: اندازه طول کندل به سمت پایین.',
      trick: 'وسط یک ماروبوزو قرمز بزرگ هرگز چاقو نگیرید! منتظر کاهش حجم و الگوی برگشتی باشید.',
      candles: [C(70,76,65,73), C(73,77,67,71), C(71,74,64,68), C(68,69,26,27,true)],
      outcome: [27, 42, 34, 22, 16, 12],
      levels: { entry: 45, sl: 71, tp: 15 }
    },
    {
      id: 'doji', name: 'دوجی معمولی', en: 'Standard Doji', cat: 'single', dir: 'ind', str: 2,
      short: 'باز و بسته شدن تقریباً هم‌قیمت — تساوی و تردید کامل بازار.',
      story: 'قیمت بالا و پایین رفت ولی در نهایت در همان نقطه شروع بسته شد. نه خریدار برد و نه فروشنده!',
      where: 'روی حمایت/مقاومت قوی هشدار تغییر ریتم بازار است.',
      entry: 'به تنهایی سیگنال ورود نیست! منتظر شکست سقف یا کف دوجی توسط کندل بعدی باشید.',
      sl: 'طرف مخالف سایه دوجی.',
      tp: 'متناسب با جهت شکست و ساختار تایم‌فریم بالا.',
      trick: 'در تایم‌فریم رنج و بی‌حجم دوجی‌ها دائماً ظاهر می‌شوند و کاملاً بی‌ارزشند.',
      candles: [C(30,44,28,42), C(42,56,40,54), C(54,68,51,65), C(65,79,51,66,true)],
      outcome: [66, 58, 62, 48, 38, 32],
      levels: { entry: 51, sl: 80, tp: 30 }
    },
    {
      id: 'dragonfly', name: 'دوجی سنجاقک', en: 'Dragonfly Doji', cat: 'single', dir: 'bull', str: 4,
      short: 'شکل T در کف بازار — فروش شدید و بازگشت ۱۰۰٪ تا سقف!',
      story: 'فروشندگان قیمت را تا کف کوبیدند اما خریداران چنان قدرتمند برگشتند که کندل دقیقاً روی بالاترین قیمت خودش بسته شد.',
      where: 'در انتهای ریزش روی ناحیه تقاضا یا کف کانال.',
      entry: 'شکست سقف دوجی سنجاقک با تایید کندل سبز بعدی.',
      sl: 'کمی پایین‌تر از نوک سایه پایین.',
      tp: 'TP1: مقاومت نزدیک | TP2: خط روند یا OB بالایی.',
      trick: 'همراه با حجم بالا و واگرایی RSI یکی از تمیزترین سیگنال‌های بازگشت کف است.',
      candles: [C(78,80,62,64), C(64,66,48,50), C(50,53,36,40), C(44,47,13,46,true)],
      outcome: [46, 56, 54, 66, 75, 84],
      levels: { entry: 48, sl: 11, tp: 78 }
    },
    {
      id: 'gravestone', name: 'دوجی سنگ قبر', en: 'Gravestone Doji', cat: 'single', dir: 'bear', str: 4,
      short: 'شکل T معکوس در سقف — رد شدن کامل صعود تا نقطه شروع!',
      story: 'خریدارها قیمت را تا بالا بردند اما فروشندگان اجازه ندادند حتی یک سنت بالاتر بسته شود و قیمت را روی کف نشاندند.',
      where: 'روی مقاومت‌های اصلی و سقف‌های تاریخی.',
      entry: 'پس از بسته شدن کندل قرمز بعدی زیر سطح کف آن.',
      sl: 'کمی بالای نوک سایه بالایی.',
      tp: 'TP1: حمایت اول | TP2: کف موج قبلی.',
      trick: 'اسم ترسناکش بی‌دلیل نیست — در قله‌های هیجانی اغلب شروع یک اصلاح سریع است.',
      candles: [C(22,38,20,36), C(36,52,34,50), C(50,64,47,62), C(60,91,58,60,true)],
      outcome: [60, 46, 50, 36, 26, 18],
      levels: { entry: 56, sl: 93, tp: 24 }
    },
    {
      id: 'long-doji', name: 'دوجی پا بلند', en: 'Long-Legged Doji', cat: 'single', dir: 'ind', str: 3,
      short: 'دو سایه بسیار بلند در هر دو جهت — جنگ وحشیانه و نوسان شدید!',
      story: 'هم استاپ لانگ‌ها و هم استاپ شورت‌ها زده شده و قیمت وسط کار تمام شده است. معمولاً قبل از خبر یا تغییر روند بزرگ دیده می‌شود.',
      where: 'نزدیک سطوح حیاتی یا همزمان با اخبار CPI / FOMC.',
      entry: 'هرگز داخل محدوده سایه‌هایش معامله نکنید — منتظر بسته شدن بیرون محدوده بمانید.',
      sl: 'در سمت مخالف شکست.',
      tp: 'حداقل ۱ برابر طول کل محدوده دوجی.',
      trick: 'این کندل یک تله عالی برای شکار اهرم‌داران است — صبوری برنده بازی است.',
      candles: [C(42,50,38,48), C(48,56,44,53), C(53,58,46,50), C(51,86,16,50,true)],
      outcome: [50, 62, 58, 72, 80, 86],
      levels: { entry: 62, sl: 36, tp: 84 }
    },
    {
      id: 'spinning-top', name: 'فرفره (Spinning Top)', en: 'Spinning Top', cat: 'single', dir: 'ind', str: 2,
      short: 'بدنه کوچک وسط دو سایه متوسط — کم شدن شتاب روند قبلی.',
      story: 'روند قبلی دیگر آن انرژی تند قبلی را ندارد و بازار در حال نفس کشیدن یا آماده شدن برای چرخش است.',
      where: 'در پایان یک حرکت تند چندروزه.',
      entry: 'منتظر کندل بزرگ بعدی بمانید تا جهت واقعی را نشان دهد.',
      sl: 'خارج از محدوده کندل فرفره.',
      tp: 'بر اساس ساختار تایم بالاتر.',
      trick: 'اگر سه فرفره پشت سر هم دیدید، یعنی بازار وارد فشردگی (Squeeze) شده و یک حرکت بزرگ نزدیک است!',
      candles: [C(25,40,22,38), C(38,54,36,52), C(52,66,50,64), C(64,77,52,66,true)],
      outcome: [66, 62, 58, 48, 40, 34],
      levels: { entry: 52, sl: 78, tp: 34 }
    },
    {
      id: 'bull-belt', name: 'کمربند صعودی', en: 'Bullish Belt Hold', cat: 'single', dir: 'bull', str: 3,
      short: 'باز شدن دقیقاً در کف با شکاف نزولی و صعود بدون سایه پایین.',
      story: 'در اوج ترس و گپ منفی، خریداران بزرگ یک‌جا وارد می‌شوند و تمام عرضه را می‌بلعند تا قیمت بالا بسته شود.',
      where: 'کف موج نزولی یا نزدیک حمایت روزانه.',
      entry: 'پس از بسته شدن یا در پولبک کوتاه به نیمه بدنه.',
      sl: 'زیر کف باز شدن کندل.',
      tp: 'TP1: مقاومت قبلی | TP2: خط روند نزولی.',
      trick: 'در کریپتو چون ۲۴ ساعته است گپ کم داریم؛ همان شکل بدون سایه پایین در کف مهم معتبر است.',
      candles: [C(72,74,56,58), C(58,60,42,45), C(45,48,30,33), C(22,60,22,57,true)],
      outcome: [57, 50, 62, 72, 80, 86],
      levels: { entry: 52, sl: 20, tp: 82 }
    },

    // ================= 12 DOUBLE CANDLE PATTERNS =================
    {
      id: 'bull-engulf', name: 'پوشای صعودی', en: 'Bullish Engulfing', cat: 'double', dir: 'bull', str: 5,
      short: 'کندل سبز بزرگ کل بدنه قرمز قبلی را می‌بلعد — یکی از قوی‌ترین سیگنال‌های برگشت!',
      story: 'دیروز فروشندگان مسلط بودند؛ امروز خریداران با قدرت چندبرابری وارد شدند و تمام تلاش دیروز فروشندگان را کامل پاک کردند!',
      where: 'روی حمایت کلیدی، S/R Flip یا بعد از شکار نقدینگی کف.',
      entry: 'بسته شدن کندل سبز یا پولبک به ۵۰٪ آن (برای R:R عالی!).',
      sl: 'کمی پایین‌تر از کف دو کندل.',
      tp: 'TP1: مقاومت نزدیک | TP2: سقف قبلی (حداقل 1:2).',
      trick: 'هر چه کندل سبز بزرگ‌تر و حجم آن بالاتر باشد، قدرت شکست و احتمال رشد بیشتر است!',
      candles: [C(74,77,58,60), C(60,63,46,48), C(48,51,34,37,true), C(32,68,30,66,true)],
      outcome: [66, 56, 68, 78, 86, 92],
      levels: { entry: 54, sl: 28, tp: 86 }
    },
    {
      id: 'bear-engulf', name: 'پوشای نزولی', en: 'Bearish Engulfing', cat: 'double', dir: 'bear', str: 5,
      short: 'کندل قرمز بزرگ کل بدنه سبز قبلی را می‌بلعد — تسلط کامل فروشندگان!',
      story: 'خریدارانی که روی کندل سبز اول وارد شدند همگی ناگهان در ضرر گیر می‌افتند و با فروش استاپ‌هایشان سقوط سریع‌تر می‌شود.',
      where: 'روی مقاومت قوی، سقف رنج یا همزمان با واگرایی نزولی RSI.',
      entry: 'بسته شدن کندل قرمز یا پولبک به میانه بدنه قرمز.',
      sl: 'بالای سقف دو کندل.',
      tp: 'TP1: حمایت اول | TP2: ناحیه تقاضای پایین.',
      trick: 'اگر روی چارت 4H یا 1D دیده شود، یکی از معتبرترین الگوهای سیو سود یا Short در کریپتو است.',
      candles: [C(24,40,22,38), C(38,54,35,51), C(51,66,48,63,true), C(68,70,30,32,true)],
      outcome: [32, 46, 36, 24, 16, 10],
      levels: { entry: 48, sl: 72, tp: 16 }
    },
    {
      id: 'bull-harami', name: 'هارامی صعودی', en: 'Bullish Harami', cat: 'double', dir: 'bull', str: 3,
      short: 'یک کندل سبز کوچک کاملاً داخل بدنه قرمز بزرگ قبلی — ترمز ریزش!',
      story: 'فشار فروش ناگهان خشک شده است و بازار دیگر نتوانست کف پایین‌تری بسازد.',
      where: 'در انتهای یک روند نزولی تند.',
      entry: 'منتظر شکست سقف کندل بزرگ قرمز قبلی (یا تاییدیه Three Inside Up) باشید.',
      sl: 'زیر کف کندل قرمز بزرگ.',
      tp: 'TP1: مقاومت میان‌مدت | TP2: شروع موج نزولی.',
      trick: 'هارامی به تنهایی متوسط است — همیشه منتظر کندل تاییدی سوم بمانید تا درصد برد دو برابر شود!',
      candles: [C(80,82,66,68), C(68,70,52,54), C(58,60,24,26,true), C(34,46,32,44,true)],
      outcome: [44, 58, 54, 68, 76, 82],
      levels: { entry: 54, sl: 22, tp: 78 }
    },
    {
      id: 'bear-harami', name: 'هارامی نزولی', en: 'Bearish Harami', cat: 'double', dir: 'bear', str: 3,
      short: 'یک کندل قرمز کوچک کاملاً داخل بدنه سبز بزرگ قبلی — ترمز صعود!',
      story: 'خریدارانی که دیروز بازار را منفجر کردند امروز دیگر انرژی ادامه دادن ندارند.',
      where: 'نزدیک مقاومت سنگین بعد از رشد تند.',
      entry: 'زیر کف کندل قرمز کوچک با تایید کندل بعدی.',
      sl: 'بالای سقف کندل سبز بزرگ.',
      tp: 'TP1: حمایت اول | TP2: کف موج صعودی.',
      trick: 'اگر کندل دوم یک دوجی باشد (Harami Cross)، قدرت هشدارش خیلی بیشتر می‌شود!',
      candles: [C(22,36,20,34), C(34,50,32,48), C(44,78,42,76,true), C(66,68,54,56,true)],
      outcome: [56, 44, 48, 34, 24, 18],
      levels: { entry: 48, sl: 80, tp: 22 }
    },
    {
      id: 'piercing', name: 'خط نفوذی صعودی', en: 'Piercing Line', cat: 'double', dir: 'bull', str: 4,
      short: 'کندل سبز با قدرت تا بالای ۵۰٪ بدنه قرمز قبلی نفوذ می‌کند.',
      story: 'مشابه پوشای صعودی ولی کمی ملایم‌تر؛ خریداران توانستند بیش از نیمی از ضرر کندل قبل را پس بگیرند.',
      where: 'روی حمایت قوی یا کف کانال نزولی.',
      entry: 'پس از بسته شدن کندل سبز و تایید حفظ میانه آن.',
      sl: 'زیر کف کندل سبز.',
      tp: 'TP1: سقف کندل قرمز | TP2: مقاومت بالاتر.',
      trick: 'اگر کندل سبز کمتر از ۵۰٪ بدنه قرمز را پر کند، الگو ضعیف و نامعتبر است!',
      candles: [C(76,78,60,62), C(62,65,48,50), C(56,58,28,30,true), C(24,52,22,49,true)],
      outcome: [49, 44, 58, 68, 76, 84],
      levels: { entry: 49, sl: 20, tp: 78 }
    },
    {
      id: 'dark-cloud', name: 'ابر سیاه نزولی', en: 'Dark Cloud Cover', cat: 'double', dir: 'bear', str: 4,
      short: 'کندل قرمز تا پایین‌تر از ۵۰٪ بدنه سبز قبلی فرو می‌ریزد.',
      story: 'خریداران خوش‌بین سقف جدید زدند ولی فروشندگان ورق را برگرداندند و زیر نیمه روز قبل بستند.',
      where: 'روی مقاومت مهم پس از یک رالی صعودی.',
      entry: 'شکست کف کندل قرمز با حجم مناسب.',
      sl: 'بالای سقف کندل قرمز.',
      tp: 'TP1: حمایت اول | TP2: کف نوسان قبلی.',
      trick: 'نقطه ۵۰٪ بدنه سبز قبلی کلید تشخیص این الگو از یک اصلاح معمولی است!',
      candles: [C(24,40,22,38), C(38,54,36,52), C(46,72,44,70,true), C(76,78,48,50,true)],
      outcome: [50, 56, 42, 32, 22, 16],
      levels: { entry: 48, sl: 80, tp: 20 }
    },
    {
      id: 'tweezer-bot', name: 'انبرک کف', en: 'Tweezer Bottom', cat: 'double', dir: 'bull', str: 4,
      short: 'دو کندل متوالی با کف دقیقاً هم‌سطح — دیوار دفاعی خریداران.',
      story: 'فروشندگان دو بار تلاش کردند قیمت را زیر یک سطح خاص بشکنند و هر دو بار با شکست مواجه شدند.',
      where: 'روی حمایت مهم روزانه یا ۴ ساعته.',
      entry: 'شکست سقف کندل دوم.',
      sl: 'کمی پایین‌تر از کف برابر دو کندل.',
      tp: 'TP1: مقاومت نزدیک | TP2: نسبت 1:2.5.',
      trick: 'وقتی کندل اول قرمز و دوم سبز با سایه‌های پایینی هم‌سطح باشد، اعتبارش دو برابر است!',
      candles: [C(72,74,56,58), C(58,60,42,46), C(46,50,24,28,true), C(28,54,24,52,true)],
      outcome: [52, 60, 58, 70, 78, 86],
      levels: { entry: 54, sl: 21, tp: 82 }
    },
    {
      id: 'tweezer-top', name: 'انبرک سقف', en: 'Tweezer Top', cat: 'double', dir: 'bear', str: 4,
      short: 'دو کندل متوالی با سقف دقیقاً هم‌سطح — سقف بتنی فروشندگان.',
      story: 'خریداران دو بار به همان سقف کوبیدند و رد شدند؛ معمولاً یک اصلاح قوی به سمت پایین آغاز می‌شود.',
      where: 'روی مقاومت کلیدی یا سقف تاریخی.',
      entry: 'شکست کف کندل دوم.',
      sl: 'بالای سقف مشترک دو کندل.',
      tp: 'TP1: حمایت کوتاه‌مدت | TP2: کف رنج.',
      trick: 'دقت کنید استاپتان را خیلی چسبیده نگذارید تا یک Sweep کوچک شما را بیرون نیندازد.',
      candles: [C(26,42,24,40), C(40,56,38,54), C(54,78,50,74,true), C(74,78,48,50,true)],
      outcome: [50, 42, 45, 32, 24, 16],
      levels: { entry: 48, sl: 81, tp: 22 }
    },
    {
      id: 'bull-kicker', name: 'لگد صعودی', en: 'Bullish Kicker', cat: 'double', dir: 'bull', str: 5,
      short: 'تغییر جهت ناگهانی و شدید از قرمز به سبز پرقدرت!',
      story: 'یک خبر مثبت یا ورود نقدینگی عظیم همه فروشندگان را کاملاً غافلگیر می‌کند و روند را به شدت برمی‌گرداند.',
      where: 'کف بازار یا بعد از پاکسازی اهرم‌ها.',
      entry: 'پولبک کوتاه در تایم‌فریم پایین‌تر (با کنترل ریسک!).',
      sl: 'زیر کف کندل سبز دوم.',
      tp: 'TP1: مقاومت بعدی | TP2: تارگت سوئینگ.',
      trick: 'بسیار کمیاب اما یکی از پرقدرت‌ترین الگوهای احساسی بازار است.',
      candles: [C(68,70,54,56), C(56,58,42,44), C(46,48,26,28,true), C(42,78,40,76,true)],
      outcome: [76, 68, 78, 86, 92, 96],
      levels: { entry: 62, sl: 38, tp: 92 }
    },
    {
      id: 'bear-kicker', name: 'لگد نزولی', en: 'Bearish Kicker', cat: 'double', dir: 'bear', str: 5,
      short: 'تغییر جهت انفجاری از سبز به قرمز — غافلگیری خریداران!',
      story: 'وقتی همه در حال جشن گرفتن صعود بودند، یک خبر منفی یا دامپ نهنگ ورق را یک‌شبه برمی‌گرداند.',
      where: 'نزدیک سقف‌ها یا هنگام Funding خیلی مثبت.',
      entry: 'در پولبک اول رو به بالا.',
      sl: 'بالای سقف کندل قرمز دوم.',
      tp: 'TP1: حمایت اول | TP2: ناحیه تقاضای اصلی.',
      trick: 'اگر روی چارت خودتان دیدید، هرگز از روی لجبازی روی خریدتان نمانید!',
      candles: [C(30,44,28,42), C(42,56,40,54), C(52,72,50,70,true), C(58,60,22,24,true)],
      outcome: [24, 34, 24, 16, 12, 8],
      levels: { entry: 38, sl: 62, tp: 10 }
    },
    {
      id: 'inside-bull', name: 'اینساید بار صعودی', en: 'Inside Bar Breakout', cat: 'double', dir: 'cont', str: 3,
      short: 'کندل دوم کامل داخل سقف و کف کندل مادر (Mother Bar) — فشردگی قبل از انفجار!',
      story: 'در دل یک روند صعودی، بازار فقط چند ساعت استراحت می‌کند و سفارش‌های تازه جمع می‌نماید.',
      where: 'وسط یک روند صعودی تمیز روی EMA 20 یا پس از شکست مقاومت.',
      entry: 'شکست سقف کندل مادر با بدنه کامل.',
      sl: 'زیر کف کندل داخلی (یا کندل مادر برای امنیت بیشتر).',
      tp: 'TP1: ۱.۵ برابر اندازه کندل مادر بالاتر.',
      trick: 'نسبت ریسک به ریوارد (R:R) فوق‌العاده‌ای می‌دهد چون استاپ‌لاس بسیار کوچک است!',
      candles: [C(22,36,20,34), C(34,50,32,48), C(46,72,42,68,true), C(60,66,52,63,true)],
      outcome: [63, 74, 72, 82, 88, 94],
      levels: { entry: 72, sl: 50, tp: 92 }
    },
    {
      id: 'inside-bear', name: 'اینساید بار نزولی', en: 'Bearish Inside Bar', cat: 'double', dir: 'cont', str: 3,
      short: 'توقف کوتاه داخل کندل قرمز مادر در روند نزولی — ادامه ریزش.',
      story: 'خریداران فقط یک مکث ضعیف ایجاد کردند و بلافاصله موج بعدی فروش فعال می‌شود.',
      where: 'در یک روند نزولی स्पष्ट زیر EMA 50.',
      entry: 'شکست کف کندل مادر رو به پایین.',
      sl: 'بالای سقف کندل داخلی.',
      tp: 'TP1: ۱.۵ تا ۲ برابر طول کندل مادر پایین‌تر.',
      trick: 'داخل رنج شلوغ از Inside Bar استفاده نکنید — فقط در روندهای تمیز عالی است!',
      candles: [C(78,80,64,66), C(66,68,52,54), C(56,58,28,32,true), C(38,48,34,36,true)],
      outcome: [36, 26, 28, 18, 12, 8],
      levels: { entry: 28, sl: 49, tp: 10 }
    },

    // ================= 8 TRIPLE & MULTI-CANDLE PATTERNS =================
    {
      id: 'morning-star', name: 'ستاره صبحگاهی', en: 'Morning Star', cat: 'triple', dir: 'bull', str: 5,
      short: '۳ کندل افسانه‌ای برگشت کف: قرمز بزرگ + کندل کوچک تردید + سبز قدرتمند!',
      story: 'کندل ۱ قدرت فروشندگان، کندل ۲ پایان نفس فروش و تردید، و کندل ۳ هجوم تمام‌عیار خریداران را نشان می‌دهد!',
      where: 'روی حمایت قوی روزانه/هفتگی یا کف الگوی W.',
      entry: 'پس از بسته شدن کندل سبز سوم یا پولبک کوچک.',
      sl: 'کمی زیر کف کندل کوچک میانی.',
      tp: 'TP1: مقاومت قبلی | TP2: ناحیه شروع ریزش.',
      trick: 'اگر کندل سوم بالای ۵۰٪ کندل قرمز اول بسته شود و حجم بالا باشد، احتمال موفقیت بسیار بالاست.',
      candles: [C(78,80,62,64), C(64,68,38,40,true), C(34,38,24,36,true), C(38,68,36,66,true)],
      outcome: [66, 62, 74, 82, 90, 95],
      levels: { entry: 62, sl: 22, tp: 88 }
    },
    {
      id: 'evening-star', name: 'ستاره شامگاهی', en: 'Evening Star', cat: 'triple', dir: 'bear', str: 5,
      short: '۳ کندل کلاسیک برگشت سقف: سبز بزرگ + کندل کوچک تردید + قرمز قدرتمند!',
      story: 'پایان رالی صعودی و شروع تسلط فروشندگان — یکی از مهم‌ترین الگوهای خروج از بازار صعودی!',
      where: 'روی مقاومت مهم، سقف دوگانه یا بعد از رشد چندروزه.',
      entry: 'بسته شدن کندل قرمز سوم زیر میانه کندل اول.',
      sl: 'بالای سقف ستاره کوچک میانی.',
      tp: 'TP1: حمایت نزدیک | TP2: ناحیه تقاضای پایین.',
      trick: 'وقتی این الگو روی چارت 1D بیت‌کوین شکل می‌گیرد، وقت ذخیره سود و کاهش اهرم است!',
      candles: [C(22,38,20,36), C(36,66,34,64,true), C(66,78,62,68,true), C(64,66,34,36,true)],
      outcome: [36, 40, 28, 20, 14, 10],
      levels: { entry: 38, sl: 80, tp: 14 }
    },
    {
      id: 'morning-doji', name: 'ستاره صبحگاهی دوجی', en: 'Morning Doji Star', cat: 'triple', dir: 'bull', str: 5,
      short: 'نسخه قوی‌تر ستاره صبحگاهی که کندل وسطی یک دوجی کامل است!',
      story: 'وجود دوجی در کف نشان‌دهنده توقف ۱۰۰ درصدی مومنتوم فروش قبل از چرخش شدید به بالا است.',
      where: 'حمایت‌های بزرگ و نقاط تغییر ساختار CHoCH.',
      entry: 'بسته شدن کندل سبز سوم.',
      sl: 'زیر سایه پایین دوجی.',
      tp: 'TP1: مقاومت میان‌مدت | TP2: سقف قبلی.',
      trick: 'روی چارت‌های روزانه و هفتگی بسیار نادر اما فوق‌العاده مطمئن است.',
      candles: [C(76,78,60,62), C(62,64,34,36,true), C(28,36,20,28,true), C(34,68,32,66,true)],
      outcome: [66, 62, 74, 84, 90, 96],
      levels: { entry: 62, sl: 18, tp: 90 }
    },
    {
      id: 'three-soldiers', name: 'سه سرباز سفید', en: 'Three White Soldiers', cat: 'triple', dir: 'bull', str: 5,
      short: 'سه کندل سبز بلند و متوالی با سقف و کف بالاتر — آغاز قدرتمند صعود!',
      story: 'خریداران نهادی به‌صورت پیوسته و منظم سه دوره متوالی کنترل را در دست گرفته‌اند.',
      where: 'پس از کف یا شکست یک محدوده رنج طولانی.',
      entry: 'هشدار FOMO! بالای کندل سوم نپرید — منتظر اصلاح کوتاه به سقف کندل ۱ یا ۲ بمانید.',
      sl: 'زیر کف کندل اول یا دوم.',
      tp: 'TP1: مقاومت بعدی | TP2: تارگت روند.',
      trick: 'اگر کندل‌ها سایه بالای خیلی بلند داشته باشند، قدرت الگو کم است و نشانه خستگی می‌شود.',
      candles: [C(42,46,32,34), C(26,48,24,46,true), C(44,64,42,62,true), C(60,80,58,78,true)],
      outcome: [78, 66, 74, 84, 92, 96],
      levels: { entry: 64, sl: 40, tp: 92 }
    },
    {
      id: 'three-crows', name: 'سه کلاغ سیاه', en: 'Three Black Crows', cat: 'triple', dir: 'bear', str: 5,
      short: 'سه کندل قرمز بزرگ و متوالی — فشار فروش سنگین و مستمر!',
      story: 'فروشندگان هر بار اجازه برگشت قیمت را نمی‌دهند و موج نزولی جدیدی شکل گرفته است.',
      where: 'پس از شکست مقاومت، در سقف یا خروج از فاز توزیع.',
      entry: 'روی پولبک کوتاه پس از کندل سوم.',
      sl: 'بالای سقف کندل اول.',
      tp: 'TP1: حمایت اصلی بعدی | TP2: کف تاریخی رنج.',
      trick: 'هرگز وسط سه کلاغ سیاه با گفتن «خیلی ارزان شده!» خرید نکنید!',
      candles: [C(60,68,56,64), C(76,78,54,56,true), C(58,60,38,40,true), C(42,44,20,22,true)],
      outcome: [22, 34, 24, 16, 10, 6],
      levels: { entry: 34, sl: 62, tp: 10 }
    },
    {
      id: 'three-inside-up', name: 'سه کندل داخلی صعودی', en: 'Three Inside Up', cat: 'triple', dir: 'bull', str: 4,
      short: 'یک هارامی صعودی که با بسته شدن کندل سبز سوم بالای سقف آن تایید شده است!',
      story: 'تاییدیه کامل الگوی هارامی — تردید رفع شده و خریداران کنترل واقعی را گرفته‌اند.',
      where: 'در انتهای موج نزولی روی حمایت.',
      entry: 'بسته شدن کندل سوم.',
      sl: 'زیر کف کندل قرمز اول.',
      tp: 'TP1: مقاومت قبلی | TP2: نسبت 1:2.5.',
      trick: 'این دقیقاً همان «هارامی تاییدشده» است که معامله‌گران محافظه‌کار عاشقش هستند!',
      candles: [C(78,80,62,64), C(64,66,30,32,true), C(38,50,36,48,true), C(48,70,46,68,true)],
      outcome: [68, 62, 74, 82, 88, 94],
      levels: { entry: 66, sl: 28, tp: 88 }
    },
    {
      id: 'three-inside-down', name: 'سه کندل داخلی نزولی', en: 'Three Inside Down', cat: 'triple', dir: 'bear', str: 4,
      short: 'یک هارامی نزولی که با شکست کندل قرمز سوم تایید شده است.',
      story: 'تایید قطعی ضعف خریداران در قله و آغاز اصلاح رو به پایین.',
      where: 'روی مقاومت مهم پس از یک صعود قوی.',
      entry: 'بسته شدن کندل قرمز سوم.',
      sl: 'بالای سقف کندل سبز اول.',
      tp: 'TP1: حمایت اول | TP2: کف نوسان قبلی.',
      trick: 'اگر با واگرایی نزولی RSI همزمان شود، یکی از مطمئن‌ترین هشدارهای خروج است.',
      candles: [C(22,38,20,36), C(36,72,34,70,true), C(62,64,50,52,true), C(52,54,28,30,true)],
      outcome: [30, 38, 24, 16, 12, 8],
      levels: { entry: 32, sl: 74, tp: 12 }
    },
    {
      id: 'rising-three', name: 'سه روش صعودی', en: 'Rising Three Methods', cat: 'triple', dir: 'cont', str: 4,
      short: 'کندل سبز بزرگ + ۳ کندل اصلاح ریز قرمز داخل آن + شکست صعودی جدید!',
      story: 'بهترین الگوی ادامه‌دهنده روند: خریداران فقط یک استراحت آرام می‌دهند تا سود کوتاه‌مدت تخلیه شود و بعد موج دوم صعود منفجر می‌شود.',
      where: 'وسط یک روند صعودی سالم.',
      entry: 'بسته شدن کندل سبز شکست بالای سقف کندل بزرگ اول.',
      sl: 'زیر کف کندل بزرگ اول.',
      tp: 'TP1: ۱ برابر طول کندل اول بالاتر.',
      trick: 'شرط کلیدی: هیچ‌کدام از کندل‌های قرمز میانی نباید زیر کف کندل اول بسته شوند!',
      candles: [C(24,58,22,56,true), C(52,54,44,46,true), C(48,50,38,40,true), C(42,46,35,38,true), C(40,78,38,76,true)],
      outcome: [76, 82, 80, 88, 92, 96],
      levels: { entry: 76, sl: 22, tp: 94 }
    }
  ];

  /* =====================================================================
     SVG Chart Engine (Animated Before -> During -> After + Optional Levels)
  ===================================================================== */
  function buildPatternSvg(p, opts = {}) {
    const { showOutcome = true, showLevels = false, width = 340, height = 175, animKey = 0 } = opts;
    const totalCols = p.candles.length + (showOutcome ? 3.2 : 0.6);
    const padX = 24, padY = 18;
    const plotW = width - padX * 2;
    const plotH = height - padY * 2;
    const stepX = plotW / totalCols;
    const cw = Math.max(8, Math.min(24, stepX * 0.58));
    const yAt = v => padY + (1 - Math.max(0, Math.min(100, v)) / 100) * plotH;

    // Highlight box around pattern candles
    const patIdxs = p.candles.map((c, i) => (c.pat ? i : -1)).filter(i => i >= 0);
    let hlBox = '';
    if (patIdxs.length) {
      const x1 = padX + patIdxs[0] * stepX + stepX * 0.1;
      const x2 = padX + patIdxs[patIdxs.length - 1] * stepX + stepX * 0.9;
      const hi = Math.max(...patIdxs.map(i => p.candles[i].h));
      const lo = Math.min(...patIdxs.map(i => p.candles[i].l));
      const boxCol = p.dir === 'bull' ? '#10b981' : p.dir === 'bear' ? '#f43f5e' : p.dir === 'cont' ? '#2563eb' : '#d97706';
      hlBox = `<rect x="${x1.toFixed(1)}" y="${(yAt(hi) - 5).toFixed(1)}" width="${(x2 - x1).toFixed(1)}" height="${(yAt(lo) - yAt(hi) + 10).toFixed(1)}" rx="7" fill="${boxCol}" fill-opacity="0.11" stroke="${boxCol}" stroke-opacity="0.45" stroke-dasharray="4 3"/>`;
    }

    // Subtle gridlines
    const grid = [25, 50, 75].map(v => `<line x1="${padX}" y1="${yAt(v).toFixed(1)}" x2="${width - padX}" y2="${yAt(v).toFixed(1)}" stroke="var(--border)" stroke-dasharray="3 4"/>`).join('');

    // Render Candles
    const candlesSvg = p.candles.map((c, i) => {
      const cx = padX + i * stepX + stepX / 2;
      const bull = c.c >= c.o;
      const col = bull ? '#059669' : '#e11d48';
      const op = c.pat ? 1 : 0.42;
      const top = yAt(Math.max(c.o, c.c));
      const h = Math.max(2.5, Math.abs(yAt(c.o) - yAt(c.c)));
      const delay = (i * 0.08).toFixed(2);
      return `
        <g opacity="${op}" class="cn-candle-anim" style="animation-delay:${delay}s">
          <line x1="${cx.toFixed(1)}" y1="${yAt(c.h).toFixed(1)}" x2="${cx.toFixed(1)}" y2="${yAt(c.l).toFixed(1)}" stroke="${col}" stroke-width="${c.pat ? 2.4 : 1.7}" stroke-linecap="round"/>
          <rect x="${(cx - cw / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${cw.toFixed(1)}" height="${h.toFixed(1)}" rx="2.5" fill="${col}"/>
        </g>
      `;
    }).join('');

    // Animated Future Outcome Path ("After")
    let outSvg = '';
    if (showOutcome && p.outcome && p.outcome.length) {
      const startX = padX + (p.candles.length - 1) * stepX + stepX / 2;
      const endX = width - padX;
      const dx = (endX - startX) / (p.outcome.length - 1);
      const d = p.outcome.map((val, i) => `${i === 0 ? 'M' : 'L'}${(startX + i * dx).toFixed(1)} ${yAt(val).toFixed(1)}`).join(' ');
      const col = p.dir === 'bear' ? '#e11d48' : p.dir === 'ind' ? '#d97706' : '#059669';
      const lastY = yAt(p.outcome[p.outcome.length - 1]);
      outSvg = `
        <path key="${animKey}" class="cn-path-anim" d="${d}" fill="none" stroke="${col}" stroke-width="2.6" stroke-dasharray="6 4" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="${endX.toFixed(1)}" cy="${lastY.toFixed(1)}" r="4.5" fill="${col}" class="cn-pulse"/>
      `;
    }

    // Optional Entry / SL / TP lines
    let lvlSvg = '';
    if (showLevels && p.levels) {
      const mkLine = (v, col, txt) => `
        <line x1="${padX}" y1="${yAt(v).toFixed(1)}" x2="${width - padX}" y2="${yAt(v).toFixed(1)}" stroke="${col}" stroke-width="1.4" stroke-dasharray="4 3" opacity="0.85"/>
        <rect x="${padX + 2}" y="${(yAt(v) - 10).toFixed(1)}" width="44" height="15" rx="4" fill="${col}"/>
        <text x="${padX + 24}" y="${(yAt(v) + 1).toFixed(1)}" text-anchor="middle" font-family="JetBrains Mono" font-size="8.5" font-weight="700" fill="#fff">${txt}</text>
      `;
      lvlSvg = mkLine(p.levels.tp, '#059669', 'TP') + mkLine(p.levels.entry, '#2563eb', 'ENTRY') + mkLine(p.levels.sl, '#e11d48', 'SL');
    }

    return `<svg viewBox="0 0 ${width} ${height}" fill="none" xmlns="http://www.w3.org/2000/svg">${grid}${hlBox}${lvlSvg}${candlesSvg}${outSvg}</svg>`;
  }

  /* =====================================================================
     Create Candles View Container & Detail Modal
  ===================================================================== */
  const contentPad = document.querySelector('.content-pad');
  const view = document.createElement('section');
  view.className = 'view';
  view.id = 'viewCandlesHub';

  view.innerHTML = `
    <div class="cn-hero">
      <div>
        <span class="chip" style="background:rgba(16,185,129,0.22);color:#a7f3d0;border:1px solid rgba(16,185,129,0.4)">
          <svg class="icon icon-sm"><use href="#i-candle"></use></svg>
          کتابخانه کامل • ۳۲ الگوی انیمیشن‌دار
        </span>
        <h1>دایرة‌المعارف کامل کندل‌استیک‌ها</h1>
        <p>تمام الگوهای تک‌کندلی، دوتایی و سه‌تایی همراه با انیمیشن <strong>قبل ← حین ← بعد</strong>، نقاط دقیق ورود، حد ضرر، سیو سود، آزمایشگاه ترکیب کندل‌ها و مسابقه تمرین چشم!</p>
      </div>
      <div style="min-width:190px;background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.18);border-radius:16px;padding:14px 16px">
        <div style="display:flex;justify-content:space-between;font-size:0.8rem;font-weight:700;margin-bottom:6px">
          <span>تسلط شما</span>
          <span id="cnMasterPct">۰٪</span>
        </div>
        <div class="bar-track" style="background:rgba(255,255,255,0.2)"><div class="bar-fill" id="cnMasterBar" style="width:0%"></div></div>
        <div style="font-size:0.74rem;opacity:0.82;margin-top:6px" id="cnMasterTxt">۰ از ۳۲ الگو یادگرفته‌شده</div>
      </div>
    </div>

    <div class="cn-mode-bar">
      <button class="cn-mode-btn active" data-cnmode="library"><svg class="icon icon-sm"><use href="#i-book"></use></svg>کتابخانه ۳۲ الگو</button>
      <button class="cn-mode-btn" data-cnmode="blender"><svg class="icon icon-sm"><use href="#i-layers"></use></svg>راز ترکیب کندل‌ها (HTF)</button>
      <button class="cn-mode-btn" data-cnmode="guide"><svg class="icon icon-sm"><use href="#i-sparkles"></use></svg>ترفندهای طلایی سود</button>
      <button class="cn-mode-btn" data-cnmode="quiz"><svg class="icon icon-sm"><use href="#i-target"></use></svg>مسابقه تشخیص الگو</button>
    </div>

    <!-- PANEL 1: Full 32-Pattern Library -->
    <div class="cn-panel active" id="cnPanel-library">
      <div class="cn-toolbar">
        <div class="cn-search-row">
          <input id="cnSearch" class="input" style="max-width:340px" placeholder="جستجو (مثلاً: چکش، Engulfing، Star، Doji)..." />
          <span class="chip chip-blue" id="cnCountBadge">۳۲ الگو</span>
        </div>
        <div class="cn-filters" id="cnFilters">
          <button class="cn-fbtn active" data-cnf="all">همه (۳۲)</button>
          <button class="cn-fbtn" data-cnf="single">تک‌کندلی (۱۲)</button>
          <button class="cn-fbtn" data-cnf="double">دوتایی (۱۲)</button>
          <button class="cn-fbtn" data-cnf="triple">سه‌تایی و چندکندلی (۸)</button>
          <button class="cn-fbtn" data-cnf="bull">صعودی</button>
          <button class="cn-fbtn" data-cnf="bear">نزولی</button>
          <button class="cn-fbtn" data-cnf="cont">ادامه‌دهنده</button>
          <button class="cn-fbtn" data-cnf="ind">تردید</button>
          <button class="cn-fbtn" data-cnf="todo">یادگرفته‌نشده</button>
        </div>
      </div>
      <div class="cn-grid" id="cnGrid"></div>
    </div>

    <!-- PANEL 2: Interactive Candle Blending Visualizer -->
    <div class="cn-panel" id="cnPanel-blender">
      <div class="cn-info-card">
        <h3>راز بزرگ حرفه‌ای‌ها: چطور ۲ یا ۳ کندل با هم تبدیل به ۱ کندل تایم‌فریم بالاتر می‌شوند؟</h3>
        <p style="margin-bottom:14px">به جای حفظ کردن کورکورانه صدها اسم، این فرمول را بفهمید: <strong>Open اولین کندل + Close آخرین کندل + بیشترین High + کمترین Low!</strong> روی ۳ مثال زیر بزنید.</p>
        <div class="cn-filters" style="margin-bottom:16px" id="cnBlendTabs">
          <button class="cn-fbtn active" data-blend="engulf">Bullish Engulfing -> یک Hammer!</button>
          <button class="cn-fbtn" data-blend="cloud">Dark Cloud -> یک Shooting Star!</button>
          <button class="cn-fbtn" data-blend="morning">Morning Star -> یک چکش قدرتمند!</button>
        </div>
        <div id="cnBlendStage" class="cn-svg-box" style="padding:16px"></div>
        <div id="cnBlendText" class="callout emerald" style="margin-top:14px"></div>
      </div>
    </div>

    <!-- PANEL 3: Pro Profit & Trap Tricks -->
    <div class="cn-panel" id="cnPanel-guide">
      <div class="cn-3col">
        <div class="cn-info-card">
          <span class="chip chip-emerald" style="margin-bottom:8px">قانون ۱</span>
          <h3>مکان ۱۰ برابر مهم‌تر از شکل است</h3>
          <p>یک چکش وسط رنج تقریباً بی‌ارزش است. دقیقاً همان چکش بعد از جارو کردن یک کف مهم (Liquidity Sweep) روی چارت 4H یا 1D طلا است!</p>
        </div>
        <div class="cn-info-card">
          <span class="chip chip-blue" style="margin-bottom:8px">قانون ۲</span>
          <h3>تا کندل بسته نشود، وجود ندارد!</h3>
          <p>بسیاری از کندل‌ها در ۵ دقیقه آخر شکلشان کاملاً عوض می‌شود. همیشه منتظر شمارش معکوس پایان کندل (Candle Close) بمانید.</p>
        </div>
        <div class="cn-info-card">
          <span class="chip chip-amber" style="margin-bottom:8px">قانون ۳</span>
          <h3>سیو سود دوقسمتی (TP1 / TP2)</h3>
          <p>روی TP1 (معمولاً R:R برابر 1:1.5) نیمی از معامله را ببندید و Stop-Loss بقیه را به نقطه ورود (Breakeven) بیاورید — این‌طوری معامله دیگر ریسک ندارد!</p>
        </div>
        <div class="cn-info-card">
          <span class="chip chip-rose" style="margin-bottom:8px">قانون ۴</span>
          <h3>تأیید حجم (ضد Fakeout)</h3>
          <p>یک پوشای صعودی با حجم بالا نشان‌دهنده ورود پول بزرگ است. همان الگو با حجم بسیار کم اغلب یک برگشت موقت و تله است.</p>
        </div>
        <div class="cn-info-card">
          <span class="chip chip-indigo" style="margin-bottom:8px">قانون ۵</span>
          <h3>همیشه هم‌جهت با تایم بالاتر</h3>
          <p>اگر 1D و 4H نزولی هستند، دنبال هر الگوی صعودی ۵ دقیقه‌ای نروید. قوی‌ترین کندل‌ها آن‌هایی هستند که در جهت روند اصلی ظاهر می‌شوند.</p>
        </div>
        <div class="cn-info-card">
          <span class="chip chip-cyan" style="margin-bottom:8px">قانون ۶</span>
          <h3>نقطه باطل شدن فرضیه (Invalidation)</h3>
          <p>هر الگوی کندلی یک مرز واضح دارد (نوک سایه بالا یا پایین). اگر قیمت آن را رد کرد، سریعاً با ضرر کوچک خارج شوید — لجبازی نکنید!</p>
        </div>
      </div>
    </div>

    <!-- PANEL 4: Interactive Pattern Spotter Drill -->
    <div class="cn-panel" id="cnPanel-quiz">
      <div class="cn-info-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px">
          <div>
            <h3 style="margin:0">مسابقه زنده تشخیص کندل (چشمتان را حرفه‌ای کنید!)</h3>
            <p style="font-size:0.83rem;color:var(--text-muted)">نام الگو مخفی است — از روی شکل و روند قبلی نام درست را پیدا کنید و بعد انیمیشن «بعد از الگو» را ببینید.</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <span class="chip chip-emerald" id="cnQScore">امتیاز: ۰</span>
            <span class="chip chip-amber" id="cnQStreak">رکورد پیاپی: ۰</span>
          </div>
        </div>
        <div id="cnQStage" class="cn-svg-box" style="max-width:560px;margin:0 auto 14px;padding:14px"></div>
        <div id="cnQOpts" class="cn-2col" style="max-width:640px;margin:0 auto"></div>
        <div id="cnQFb" style="max-width:640px;margin:14px auto 0"></div>
        <div style="text-align:center;margin-top:14px">
          <button class="btn btn-primary btn-sm" id="cnQNext">سوال تصادفی جدید<svg class="icon icon-sm"><use href="#i-arrow-left"></use></svg></button>
        </div>
      </div>
    </div>
  `;
  contentPad.appendChild(view);

  // Full Detail Modal
  const modalBg = document.createElement('div');
  modalBg.className = 'cn-modal-bg';
  modalBg.id = 'cnModalBg';
  modalBg.innerHTML = `<div class="cn-modal" id="cnModalContent"></div>`;
  document.body.appendChild(modalBg);
  modalBg.addEventListener('click', e => { if (e.target === modalBg) modalBg.classList.remove('open'); });

  /* =====================================================================
     Render Progress & Pattern Grid
  ===================================================================== */
  let curFilter = 'all', curQuery = '', activeModalIdx = 0, showLevels = true;

  function updateMasteryUI() {
    const pct = Math.round((mastered.size / PATTERNS.length) * 100);
    document.getElementById('cnMasterPct').textContent = _toFa(pct) + '٪';
    document.getElementById('cnMasterBar').style.width = pct + '%';
    document.getElementById('cnMasterTxt').textContent = `${_toFa(mastered.size)} از ${_toFa(PATTERNS.length)} الگو یادگرفته‌شده`;
  }

  function dirMeta(d) {
    if (d === 'bull') return ['صعودی', 'chip-emerald', ''];
    if (d === 'bear') return ['نزولی', 'chip-rose', 'bear'];
    if (d === 'cont') return ['ادامه‌دهنده', 'chip-blue', ''];
    return ['تردید / کلیدی', 'chip-amber', 'ind'];
  }

  function renderGrid() {
    const q = curQuery.trim().toLowerCase();
    const list = PATTERNS.filter(p => {
      if (curFilter === 'todo' && mastered.has(p.id)) return false;
      else if (['single', 'double', 'triple'].includes(curFilter) && p.cat !== curFilter) return false;
      else if (['bull', 'bear', 'cont', 'ind'].includes(curFilter) && p.dir !== curFilter) return false;
      if (q && !(p.name.toLowerCase().includes(q) || p.en.toLowerCase().includes(q) || p.short.toLowerCase().includes(q))) return false;
      return true;
    });

    document.getElementById('cnCountBadge').textContent = `${_toFa(list.length)} الگو`;
    document.getElementById('cnGrid').innerHTML = list.length ? list.map(p => {
      const idx = PATTERNS.indexOf(p);
      const [dl, dc, sc] = dirMeta(p.dir);
      const bars = [1,2,3,4,5].map(n => `<span class="cn-sbar ${n <= p.str ? 'on ' + sc : ''}"></span>`).join('');
      const isM = mastered.has(p.id);
      return `
        <div class="cn-card ${isM ? 'mastered' : ''}" data-cn-open="${idx}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
            <span class="chip ${dc}">${dl}</span>
            ${isM ? '<span class="chip chip-emerald" style="font-size:0.68rem">یادگرفته</span>' : `<div class="cn-stars" title="قدرت الگو">${bars}</div>`}
          </div>
          <div class="cn-svg-box">${buildPatternSvg(p, { width: 260, height: 124 })}</div>
          <div>
            <div class="cn-card-title">${p.name}</div>
            <div class="cn-card-en">${p.en}</div>
          </div>
          <div class="cn-card-desc">${p.short}</div>
        </div>
      `;
    }).join('') : '<div class="cn-info-card" style="grid-column:1/-1;text-align:center;color:var(--text-muted)">هیچ الگویی با این جستجو یافت نشد.</div>';

    view.querySelectorAll('[data-cn-open]').forEach(el => {
      el.addEventListener('click', () => openModal(Number(el.dataset.cnOpen)));
    });
    updateMasteryUI();
  }

  /* =====================================================================
     Detail Modal (Big Animated Chart + Replay + Entry/SL/TP + Trick!)
  ===================================================================== */
  let animCounter = 1;
  function openModal(idx) {
    activeModalIdx = (idx + PATTERNS.length) % PATTERNS.length;
    const p = PATTERNS[activeModalIdx];
    const [dl, dc, sc] = dirMeta(p.dir);
    const isM = mastered.has(p.id);
    const bars = [1,2,3,4,5].map(n => `<span class="cn-sbar ${n <= p.str ? 'on ' + sc : ''}"></span>`).join('');
    animCounter++;

    document.getElementById('cnModalContent').innerHTML = `
      <div class="cn-m-head">
        <div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px">
            <span class="chip ${dc}">${dl}</span>
            <span class="chip chip-muted">${p.cat === 'single' ? 'تک‌کندلی' : p.cat === 'double' ? 'دوتایی' : 'سه‌تایی / چندکندلی'}</span>
            <div class="cn-stars" style="margin-right:4px">${bars}</div>
          </div>
          <h2 style="font-size:1.45rem;font-weight:900">${p.name}</h2>
          <div class="mono" style="font-size:0.8rem;color:var(--text-muted);text-align:right">${p.en}</div>
        </div>
        <button class="icon-btn" id="cnModalClose" aria-label="بستن"><svg class="icon icon-sm"><use href="#i-x"></use></svg></button>
      </div>

      <div class="cn-m-grid">
        <div>
          <div class="cn-svg-box" style="padding:12px" id="cnModalSvgBox">
            ${buildPatternSvg(p, { width: 460, height: 245, showOutcome: true, showLevels, animKey: animCounter })}
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
            <button class="btn btn-primary btn-sm" id="cnReplayBtn"><svg class="icon icon-sm"><use href="#i-refresh"></use></svg>بازپخش انیمیشن</button>
            <button class="btn btn-secondary btn-sm" id="cnToggleLvlsBtn">${showLevels ? 'مخفی کردن خطوط TP/SL' : 'نمایش خطوط Entry/SL/TP'}</button>
            <button class="btn ${isM ? 'btn-emerald' : 'btn-secondary'} btn-sm" id="cnToggleMasterBtn">
              <svg class="icon icon-sm"><use href="#i-check-circle"></use></svg>
              ${isM ? 'یادگرفته شد' : 'علامت‌گذاری: یاد گرفتم'}
            </button>
          </div>
          <div class="callout amber" style="margin-top:14px">
            <svg class="icon" style="color:var(--amber);margin-top:2px"><use href="#i-alert"></use></svg>
            <div><h4>ترفند و هشدار تله (Fakeout):</h4><p>${p.trick}</p></div>
          </div>
        </div>

        <div>
          <div class="cn-plan-box">
            <h4 style="font-size:0.93rem;font-weight:800;margin-bottom:6px">داستان ساده پشت این الگو</h4>
            <p style="font-size:0.86rem;color:var(--text-secondary);line-height:1.72">${p.story}</p>
          </div>

          <div class="cn-plan-box">
            <h4 style="font-size:0.93rem;font-weight:800;margin-bottom:6px">نقشه دقیق معامله و برداشت سود</h4>
            <div class="cn-plan-row"><span class="cn-plan-key">کجا معتبر است؟</span><span style="text-align:left">${p.where}</span></div>
            <div class="cn-plan-row"><span class="cn-plan-key" style="color:var(--blue)">نقطه ورود</span><span style="text-align:left">${p.entry}</span></div>
            <div class="cn-plan-row"><span class="cn-plan-key" style="color:var(--rose)">حد ضرر (SL)</span><span style="text-align:left">${p.sl}</span></div>
            <div class="cn-plan-row"><span class="cn-plan-key" style="color:var(--emerald)">برداشت سود (TP)</span><span style="text-align:left">${p.tp}</span></div>
          </div>

          <div style="display:flex;justify-content:space-between;gap:10px;margin-top:12px">
            <button class="btn btn-secondary btn-sm" id="cnPrevPat"><svg class="icon icon-sm"><use href="#i-arrow-right"></use></svg>الگوی قبلی</button>
            <button class="btn btn-secondary btn-sm" id="cnNextPat">الگوی بعدی<svg class="icon icon-sm"><use href="#i-arrow-left"></use></svg></button>
          </div>
        </div>
      </div>
    `;
    modalBg.classList.add('open');

    document.getElementById('cnModalClose').addEventListener('click', () => modalBg.classList.remove('open'));
    document.getElementById('cnReplayBtn').addEventListener('click', () => {
      animCounter++;
      document.getElementById('cnModalSvgBox').innerHTML = buildPatternSvg(p, { width: 460, height: 245, showOutcome: true, showLevels, animKey: animCounter });
    });
    document.getElementById('cnToggleLvlsBtn').addEventListener('click', () => { showLevels = !showLevels; openModal(activeModalIdx); });
    document.getElementById('cnToggleMasterBtn').addEventListener('click', () => {
      if (mastered.has(p.id)) mastered.delete(p.id); else mastered.add(p.id);
      localStorage.setItem(CN_STORE, JSON.stringify([...mastered]));
      openModal(activeModalIdx); renderGrid();
      _toast(mastered.has(p.id) ? `«${p.name}» به لیست یادگرفته‌ها اضافه شد` : 'از لیست یادگرفته‌ها برداشته شد');
    });
    document.getElementById('cnPrevPat').addEventListener('click', () => openModal(activeModalIdx - 1));
    document.getElementById('cnNextPat').addEventListener('click', () => openModal(activeModalIdx + 1));
  }

  /* =====================================================================
     Interactive Candle Blender Lab
  ===================================================================== */
  const blends = {
    engulf: {
      c1: { o: 62, h: 66, l: 42, c: 44, col: '#e11d48', lbl: 'کندل ۱ (قرمز)' },
      c2: { o: 38, h: 78, l: 34, c: 76, col: '#059669', lbl: 'کندل ۲ (سبز)' },
      res: { o: 62, h: 78, l: 34, c: 76, col: '#059669', lbl: 'نتیجه در تایم ۲ برابر!' },
      msg: 'این ۲ کندل (Bullish Engulfing) در تایم‌فریم دو برابر دقیقاً تبدیل به یک <strong>کندل صعودی قدرتمند با سایه پایین بلند (Hammer)</strong> می‌شوند!'
    },
    cloud: {
      c1: { o: 32, h: 70, l: 28, c: 68, col: '#059669', lbl: 'کندل ۱ (سبز)' },
      c2: { o: 74, h: 86, l: 40, c: 42, col: '#e11d48', lbl: 'کندل ۲ (قرمز)' },
      res: { o: 32, h: 86, l: 28, c: 42, col: '#e11d48', lbl: 'نتیجه در تایم ۲ برابر!' },
      msg: 'وقتی ابر سیاه (Dark Cloud Cover) را ترکیب کنید، دقیقاً یک <strong>ستاره دنباله‌دار (Shooting Star)</strong> روی مقاومت می‌بینید!'
    },
    morning: {
      c1: { o: 78, h: 80, l: 40, c: 42, col: '#e11d48', lbl: 'کندل ۱' },
      c2: { o: 32, h: 42, l: 18, c: 34, col: '#d97706', lbl: 'کندل ۲' },
      c3: { o: 38, h: 74, l: 36, c: 72, col: '#059669', lbl: 'کندل ۳' },
      res: { o: 78, h: 80, l: 18, c: 72, col: '#059669', lbl: 'نتیجه ۳ کندل در HTF!' },
      msg: 'تمام ۳ کندل ستاره صبحگاهی در تایم‌فریم بالاتر تبدیل به یک <strong>دوجی سنجاقک / چکش غول‌پیکر</strong> در کف می‌شوند!'
    }
  };
  function renderBlend(key) {
    const b = blends[key];
    const list = b.c3 ? [b.c1, b.c2, b.c3] : [b.c1, b.c2];
    const y = v => 155 - (v / 100) * 130;
    const drawC = (c, x) => {
      const top = Math.min(y(c.o), y(c.c));
      const h = Math.max(4, Math.abs(y(c.o) - y(c.c)));
      return `<line x1="${x}" y1="${y(c.h)}" x2="${x}" y2="${y(c.l)}" stroke="${c.col}" stroke-width="3.2"/><rect x="${x-18}" y="${top}" width="36" height="${h}" rx="5" fill="${c.col}"/><text x="${x}" y="176" text-anchor="middle" font-family="Vazirmatn" font-size="11" font-weight="700" fill="var(--text-secondary)">${c.lbl}</text>`;
    };
    const leftSvg = list.map((c, i) => drawC(c, 80 + i * 90)).join('');
    document.getElementById('cnBlendStage').innerHTML = `
      <svg viewBox="0 0 640 190" fill="none" style="max-width:640px;margin:0 auto">
        ${leftSvg}
        <text x="${list.length === 3 ? 360 : 310}" y="98" text-anchor="middle" font-family="JetBrains Mono" font-size="30" font-weight="900" fill="var(--blue)">=</text>
        <rect x="440" y="12" width="150" height="172" rx="16" fill="#10b981" fill-opacity="0.1" stroke="#059669" stroke-dasharray="5 4"/>
        ${drawC(b.res, 515)}
      </svg>
    `;
    document.getElementById('cnBlendText').innerHTML = `<svg class="icon" style="color:var(--emerald);margin-top:2px"><use href="#i-check-circle"></use></svg><div><h4>تفسیر ریاضی:</h4><p>${b.msg}</p></div>`;
  }
  view.querySelectorAll('[data-blend]').forEach(b => b.addEventListener('click', () => {
    view.querySelectorAll('[data-blend]').forEach(x => x.classList.remove('active'));
    b.classList.add('active'); renderBlend(b.dataset.blend);
  }));
  renderBlend('engulf');

  /* =====================================================================
     Interactive Pattern Spotter Quiz
  ===================================================================== */
  let qScore = 0, qStreak = 0, qCur = null;
  function loadCandleQuestion() {
    qCur = PATTERNS[Math.floor(Math.random() * PATTERNS.length)];
    const pool = [qCur];
    while (pool.length < 4) {
      const r = PATTERNS[Math.floor(Math.random() * PATTERNS.length)];
      if (!pool.includes(r)) pool.push(r);
    }
    pool.sort(() => Math.random() - 0.5);
    document.getElementById('cnQStage').innerHTML = buildPatternSvg(qCur, { width: 460, height: 220, showOutcome: false });
    document.getElementById('cnQFb').innerHTML = '';
    document.getElementById('cnQOpts').innerHTML = pool.map(o => `<button class="quiz-opt" data-cnq="${o.id}">${o.name} <span class="mono" style="opacity:0.65;font-size:0.74rem">(${o.en})</span></button>`).join('');
    view.querySelectorAll('[data-cnq]').forEach(btn => btn.addEventListener('click', () => {
      const ok = btn.dataset.cnq === qCur.id;
      view.querySelectorAll('[data-cnq]').forEach(b => {
        b.disabled = true;
        if (b.dataset.cnq === qCur.id) b.classList.add('correct');
        else if (b === btn && !ok) b.classList.add('wrong');
      });
      if (ok) { qScore++; qStreak++; } else { qStreak = 0; }
      document.getElementById('cnQScore').textContent = `امتیاز: ${_toFa(qScore)}`;
      document.getElementById('cnQStreak').textContent = `رکورد پیاپی: ${_toFa(qStreak)}`;
      // Reveal animated outcome!
      document.getElementById('cnQStage').innerHTML = buildPatternSvg(qCur, { width: 460, height: 220, showOutcome: true, showLevels: true, animKey: Date.now() });
      document.getElementById('cnQFb').innerHTML = `<div class="callout ${ok ? 'emerald' : 'rose'}" style="margin:0"><svg class="icon" style="color:${ok ? 'var(--emerald)' : 'var(--rose)'}"><use href="#${ok ? 'i-check-circle' : 'i-x-circle'}"></use></svg><div><h4>${ok ? 'آفرین! کاملاً درست شناختید' : `پاسخ درست: ${qCur.name}`}</h4><p>${qCur.story}</p></div></div>`;
    }));
  }
  document.getElementById('cnQNext').addEventListener('click', loadCandleQuestion);
  loadCandleQuestion();

  /* =====================================================================
     Toolbar & Mode Switching
  ===================================================================== */
  view.querySelectorAll('[data-cnmode]').forEach(btn => btn.addEventListener('click', () => {
    view.querySelectorAll('[data-cnmode]').forEach(x => x.classList.remove('active'));
    btn.classList.add('active');
    view.querySelectorAll('.cn-panel').forEach(p => p.classList.remove('active'));
    document.getElementById('cnPanel-' + btn.dataset.cnmode).classList.add('active');
  }));
  view.querySelectorAll('[data-cnf]').forEach(btn => btn.addEventListener('click', () => {
    view.querySelectorAll('[data-cnf]').forEach(x => x.classList.remove('active'));
    btn.classList.add('active');
    curFilter = btn.dataset.cnf;
    renderGrid();
  }));
  document.getElementById('cnSearch').addEventListener('input', e => { curQuery = e.target.value; renderGrid(); });
  renderGrid();

  /* =====================================================================
     Hook Directly into Dashboard Hub Card & Sidebar ("به‌زودی" -> "۳۲ الگو فعال")
  ===================================================================== */
  function openCandlesHub() {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.querySelectorAll('.sidebar .side-item').forEach(b => b.classList.remove('active'));
    view.classList.add('active');
    document.getElementById('navHub-candles')?.classList.add('active');
    const backBtn = document.getElementById('btnBackDashTop');
    if (backBtn) backBtn.style.display = 'inline-flex';
    const bc = document.getElementById('breadcrumbs');
    if (bc) {
      bc.innerHTML = `<button id="cnCrumbHome">داشبورد</button><span>/</span><strong>دایرة‌المعارف کامل کندل‌ها (۳۲ الگو)</strong>`;
      document.getElementById('cnCrumbHome').addEventListener('click', () => window.openDashboard());
    }
    if (typeof window.closeSidebar === 'function') window.closeSidebar();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  window.openCandlesHub = openCandlesHub;

  // Upgrade the placeholder card & sidebar badge cleanly
  const hubCard = document.querySelector('[data-hub="candles"]');
  if (hubCard) {
    hubCard.classList.add('live');
    const chip = hubCard.querySelector('.chip');
    if (chip) { chip.className = 'chip chip-emerald'; chip.textContent = '۳۲ الگو فعال'; }
    const foot = hubCard.querySelector('.hub-foot');
    if (foot) {
      foot.style.color = 'var(--emerald)';
      foot.querySelector('span').textContent = 'ورود به کتابخانه انیمیشن‌دار';
    }
    hubCard.addEventListener('click', e => { e.stopImmediatePropagation(); openCandlesHub(); }, true);
  }
  const sideHubBtn = document.getElementById('navHub-candles');
  if (sideHubBtn) {
    const chip = sideHubBtn.querySelector('.chip');
    if (chip) { chip.className = 'chip chip-emerald'; chip.textContent = 'باز'; }
    sideHubBtn.addEventListener('click', e => { e.stopImmediatePropagation(); openCandlesHub(); }, true);
  }
})();