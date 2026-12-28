/* =====================================================================
   CryptoPro Academy — Analysis & Charting Command Center (analysis.js)
   6 interactive tabs:
   1. 20 Pro Chart Setups Library (animated SVGs + Detail Modal + Bookmarks)
   2. Smart Indicator Stack Builder (5 clean TradingView presets + SVG preview)
   3. Live Fibonacci & OTE Retracement / Extension Visualizer
   4. Multi-Timeframe Alignment Simulator (1D x 4H x 15m/1H)
   5. Daily Pre-Trade Analysis Checklist (localStorage + Readiness Meter)
   6. 10 Pro Tips vs Beginner Mistakes
   Zero emojis — crisp inline SVG vector icons & animated charts only.
===================================================================== */
(function () {
  'use strict';

  const AN_KEYS = {
    saved: 'crypto_v2_analysis_saved',
    daily: 'crypto_v2_analysis_daily'
  };

  const _toFa = v => (typeof window.toFa === 'function' ? window.toFa(v) : String(v).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]));
  const _toast = msg => (typeof window.toast === 'function' ? window.toast(msg) : console.log(msg));

  let savedSetups = new Set(JSON.parse(localStorage.getItem(AN_KEYS.saved) || '[]'));
  let dailyChecked = new Set(JSON.parse(localStorage.getItem(AN_KEYS.daily) || '[]'));

  // Scoped CSS with smooth animations (Light & Dark mode seamless)
  const style = document.createElement('style');
  style.textContent = `
    @keyframes anDraw {
      from { stroke-dashoffset: 900; opacity: 0.25; }
      to { stroke-dashoffset: 0; opacity: 1; }
    }
    @keyframes anPulse {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.55; transform: scale(1.22); }
    }
    @keyframes anModal {
      from { opacity: 0; transform: translateY(14px) scale(0.97); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    .an-draw { stroke-dasharray: 900; animation: anDraw 1.15s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
    .an-pulse { transform-box: fill-box; transform-origin: center; animation: anPulse 1.8s infinite ease-in-out; }

    .an-hero {
      background: linear-gradient(125deg, #0f172a 0%, #1d4ed8 55%, #4f46e5 100%);
      border-radius: var(--radius-xl);
      padding: 28px 30px;
      color: #fff;
      display: flex; align-items: center; justify-content: space-between; gap: 20px; flex-wrap: wrap;
      margin-bottom: 20px;
      box-shadow: var(--shadow-md);
    }
    .an-hero h1 { font-size: clamp(1.38rem, 2.5vw, 1.92rem); font-weight: 900; margin: 8px 0 6px; }
    .an-hero p { color: rgba(255,255,255,0.88); font-size: 0.92rem; max-width: 650px; }

    .an-tabs { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 8px; margin-bottom: 18px; scrollbar-width: thin; }
    .an-tab {
      display: inline-flex; align-items: center; gap: 7px; white-space: nowrap;
      padding: 10px 15px; border-radius: 12px;
      border: 1px solid var(--border); background: var(--bg-surface);
      color: var(--text-secondary); font-family: inherit; font-size: 0.84rem; font-weight: 700;
      cursor: pointer; transition: all 0.16s ease;
    }
    .an-tab:hover { border-color: var(--border-strong); color: var(--text-primary); }
    .an-tab.active { background: var(--blue); color: #fff; border-color: var(--blue); box-shadow: 0 6px 16px -6px rgba(37,99,235,0.5); }

    .an-panel { display: none; }
    .an-panel.active { display: block; animation: viewFade 0.25s ease; }

    .an-box {
      background: var(--bg-surface); border: 1px solid var(--border);
      border-radius: var(--radius-lg); padding: 20px; box-shadow: var(--shadow-xs);
    }
    .an-2col { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 15px; }
    .an-3col { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
    .an-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(262px, 1fr)); gap: 15px; }

    .an-setup-card {
      background: var(--bg-surface); border: 1px solid var(--border);
      border-radius: 18px; padding: 14px; display: flex; flex-direction: column; gap: 10px;
      cursor: pointer; transition: all 0.2s cubic-bezier(0.22, 1, 0.36, 1); box-shadow: var(--shadow-xs);
    }
    .an-setup-card:hover { transform: translateY(-4px); border-color: var(--blue-border); box-shadow: var(--shadow-md); }
    .an-setup-card.saved { border-color: var(--emerald-border); }

    .an-svg-stage {
      background: var(--bg-subtle); border: 1px solid var(--border);
      border-radius: 13px; padding: 8px; overflow: hidden;
    }
    .an-svg-stage svg { width: 100%; height: auto; display: block; }

    .an-fbar { display: flex; flex-wrap: wrap; gap: 7px; margin-bottom: 14px; align-items: center; }
    .an-fbtn {
      padding: 6px 13px; border-radius: 999px; border: 1px solid var(--border);
      background: var(--bg-subtle); color: var(--text-secondary);
      font-family: inherit; font-size: 0.79rem; font-weight: 700; cursor: pointer;
    }
    .an-fbtn.active { background: var(--blue-soft); border-color: var(--blue); color: var(--blue); }

    .an-fib-row {
      display: flex; justify-content: space-between; align-items: center;
      padding: 9px 12px; border-radius: 10px; background: var(--bg-subtle);
      border: 1px solid var(--border); font-size: 0.83rem; margin-bottom: 7px;
    }
    .an-fib-row.gold { background: var(--amber-soft); border-color: var(--amber-border); }
    .an-fib-row.tp { background: var(--emerald-soft); border-color: var(--emerald-border); }

    .an-daily-row {
      display: flex; align-items: center; justify-content: space-between; gap: 12px;
      padding: 13px 16px; border-radius: 13px; background: var(--bg-subtle);
      border: 1px solid var(--border); cursor: pointer; transition: all 0.16s ease; margin-bottom: 8px;
    }
    .an-daily-row:hover { border-color: var(--blue-border); }
    .an-daily-row.done { background: var(--emerald-soft); border-color: var(--emerald-border); }

    .an-vs-card {
      background: var(--bg-surface); border: 1px solid var(--border);
      border-radius: 16px; padding: 16px; display: flex; flex-direction: column; gap: 8px;
    }
    .an-vs-bad { background: var(--rose-soft); border-right: 3px solid var(--rose); padding: 9px 12px; border-radius: 8px; font-size: 0.82rem; }
    .an-vs-good { background: var(--emerald-soft); border-right: 3px solid var(--emerald); padding: 9px 12px; border-radius: 8px; font-size: 0.82rem; }

    /* Modal */
    .an-modal-bg {
      display: none; position: fixed; inset: 0; z-index: 155;
      background: rgba(15, 23, 42, 0.62); backdrop-filter: blur(4px);
      padding: 20px; align-items: center; justify-content: center; overflow-y: auto;
    }
    .an-modal-bg.open { display: flex; }
    .an-modal {
      background: var(--bg-surface); border: 1px solid var(--border); border-radius: 24px;
      max-width: 900px; width: 100%; padding: 26px; box-shadow: var(--shadow-lg);
      animation: anModal 0.24s ease; max-height: 92vh; overflow-y: auto;
    }
    .an-plan-row { display: flex; justify-content: space-between; gap: 10px; padding: 8px 0; border-bottom: 1px dashed var(--border); font-size: 0.84rem; }
    .an-plan-row:last-child { border-bottom: none; }

    @media (max-width: 860px) {
      .an-2col, .an-3col { grid-template-columns: 1fr; }
      .an-modal { padding: 18px; }
    }
  `;
  document.head.appendChild(style);

  /* =====================================================================
     20 PRO CHART SETUPS DATABASE (Animated SVGs)
  ===================================================================== */
  const SETUPS = [
    // SMC (6)
    { id: 'liq-choch', name: 'شکار نقدینگی + CHoCH', en: 'Liquidity Sweep + CHoCH', cat: 'smc', dir: 'bull', tf: '15m / 1H / 4H', rr: '1 : 3',
      svg: `<line x1="20" y1="104" x2="210" y2="104" stroke="#e11d48" stroke-dasharray="4 3" stroke-width="1.5"/><line x1="120" y1="68" x2="245" y2="68" stroke="#059669" stroke-dasharray="4 3" stroke-width="1.5"/><path class="an-draw" d="M18 46 L68 104 L120 68 L168 104 L198 134 L240 52 L274 74 L318 22" stroke="#2563eb" stroke-width="2.8" fill="none" stroke-linejoin="round"/><circle cx="198" cy="134" r="5" fill="#e11d48" class="an-pulse"/><circle cx="274" cy="74" r="5" fill="#059669"/>`,
      desc: 'جارو کردن استاپ‌ها زیر کف برابر و شکست سریع آخرین سقف نزولی.', entry: 'پولبک به ناحیه شکست CHoCH یا FVG ایجادشده.', sl: 'زیر سایه Sweep.', tp: 'TP1: نقدینگی سقف قبلی | TP2: 1:3 R:R.', tip: 'تا وقتی CHoCH با بدنه تایید نشده روی صرفاً سایه پایین وارد نشوید!' },
    { id: 'ob-retest', name: 'برگشت به اوردر بلاک صعودی', en: 'Bullish Order Block', cat: 'smc', dir: 'bull', tf: '1H / 4H / 1D', rr: '1 : 2.8',
      svg: `<rect x="76" y="96" width="225" height="28" rx="5" fill="#059669" fill-opacity="0.16" stroke="#059669" stroke-dasharray="4 3"/><path class="an-draw" d="M24 62 L88 112 L152 36 L216 108 L314 20" stroke="#059669" stroke-width="2.8" fill="none" stroke-linejoin="round"/><rect x="80" y="96" width="16" height="28" rx="2" fill="#e11d48"/><circle cx="216" cy="108" r="5" fill="#059669" class="an-pulse"/>`,
      desc: 'آخرین کندل قرمز قبل از انفجار صعودی و BOS، به ناحیه ورود نهادی تبدیل می‌شود.', entry: 'برخورد اول به لبه بالایی OB همراه با کندل تاییدی.', sl: 'کمی زیر کف کندل OB.', tp: 'سقف نوسان جدید (Weak High).', tip: 'اوردر بلاکی که قبلاً یک بار لمس شده (Mitigated)، ضعیف‌تر است.' },
    { id: 'fvg-fill', name: 'پر شدن شکاف FVG در روند', en: 'Fair Value Gap Fill', cat: 'smc', dir: 'bull', tf: '15m / 1H / 4H', rr: '1 : 2.5',
      svg: `<rect x="92" y="76" width="210" height="24" rx="5" fill="#4f46e5" fill-opacity="0.15" stroke="#4f46e5" stroke-dasharray="4 3"/><rect x="80" y="100" width="14" height="24" rx="2" fill="#059669"/><rect x="108" y="44" width="14" height="62" rx="2" fill="#059669"/><rect x="136" y="34" width="14" height="42" rx="2" fill="#059669"/><path class="an-draw" d="M148 38 L210 88 L314 18" stroke="#2563eb" stroke-width="2.6" fill="none" stroke-dasharray="5 3"/><circle cx="210" cy="88" r="5" fill="#4f46e5" class="an-pulse"/>`,
      desc: 'بازگشت آرام قیمت به فضای خالی بین ۳ کندل جهت پر کردن عدم تعادل.', entry: 'میانه ۵۰٪ شکاف FVG (Consequent Encroachment).', sl: 'زیر لبه پایینی FVG یا کف کندل ۱.', tp: 'ادامه روند و سقف قبلی.', tip: 'FVG فقط در جهت روند بزرگ 4H/1D اعتبار بالا دارد.' },
    { id: 'breaker', name: 'بلوک شکن (Breaker Block)', en: 'Breaker Block', cat: 'smc', dir: 'bear', tf: '1H / 4H', rr: '1 : 2.5',
      svg: `<rect x="86" y="58" width="220" height="24" rx="5" fill="#e11d48" fill-opacity="0.15" stroke="#e11d48" stroke-dasharray="4 3"/><path class="an-draw" d="M22 108 L95 66 L146 112 L192 24 L236 72 L316 136" stroke="#e11d48" stroke-width="2.8" fill="none"/><circle cx="236" cy="72" r="5" fill="#e11d48" class="an-pulse"/>`,
      desc: 'یک Order Block شکست‌خورده که نقش خودش را برعکس می‌کند و به مقاومت قوی تبدیل می‌شود.', entry: 'برگشت قیمت به لبه پایینی بلاک شکسته‌شده.', sl: 'بالای سقف Breaker.', tp: 'کف اصلی قبلی.', tip: 'معمولاً سریع‌ترین ریجکشن‌ها را می‌سازد چون خریداران قبلی گیر افتاده‌اند!' },
    { id: 'eqh-sweep', name: 'شکار سقف‌های برابر (Short)', en: 'Equal Highs Sweep', cat: 'smc', dir: 'bear', tf: '1H / 4H', rr: '1 : 3',
      svg: `<line x1="30" y1="54" x2="220" y2="54" stroke="#059669" stroke-dasharray="4 3" stroke-width="1.5"/><path class="an-draw" d="M22 124 L82 54 L132 94 L182 54 L214 22 L254 96 L316 134" stroke="#e11d48" stroke-width="2.8" fill="none"/><circle cx="214" cy="22" r="5" fill="#e11d48" class="an-pulse"/>`,
      desc: 'عبور سریع از بالای دو سقف برابر برای زدن استاپ شورت‌گیرها و ریزش تند!', entry: 'بسته شدن کندل زیر سقف قبلی + CHoCH نزولی.', sl: 'بالای نوک سایه Sweep.', tp: 'کف رنج یا نقدینگی مخالف.', tip: 'روی مقاومت‌های خیلی واضح و تمیز مراقب این دام باشید!' },
    { id: 'judas', name: 'فریب بازگشایی سشن (Judas)', en: 'Judas Swing Fakeout', cat: 'smc', dir: 'bull', tf: '15m / 1H', rr: '1 : 2.5',
      svg: `<rect x="75" y="16" width="76" height="128" fill="#d97706" fill-opacity="0.12"/><path class="an-draw" d="M20 76 L75 72 L114 128 L158 58 L235 42 L316 20" stroke="#2563eb" stroke-width="2.8" fill="none"/><text x="113" y="34" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#b45309">NY Open</text>`,
      desc: 'حرکت فریبنده اولیه هنگام باز شدن بازار لندن یا نیویورک و سپس حرکت اصلی.', entry: 'پس از برگشت قیمت به محدوده قبل از بازگشایی سشن.', sl: 'زیر کف حرکت فریبنده.', tp: 'سمت مقابل رنج روز قبل.', tip: 'در ۱۵ دقیقه اول بازگشایی نیویورک هرگز عجولانه معامله نکنید.' },

    // CLASSIC (6)
    { id: 'double-bot', name: 'دو کف (Double Bottom / W)', en: 'Double Bottom', cat: 'classic', dir: 'bull', tf: '4H / 1D', rr: '1 : 2',
      svg: `<line x1="65" y1="68" x2="295" y2="68" stroke="#2563eb" stroke-dasharray="5 3" stroke-width="1.6"/><path class="an-draw" d="M22 30 L85 122 L152 68 L218 122 L284 26" stroke="#059669" stroke-width="2.8" fill="none"/><circle cx="251" cy="68" r="5" fill="#059669" class="an-pulse"/>`,
      desc: 'دوبار امتحان یک حمایت قوی و شکست خط گردن (Neckline) رو به بالا.', entry: 'شکست خط گردن + پولبک تمیز.', sl: 'زیر کف دوم یا زیر خط گردن در پولبک.', tp: 'فاصله کف تا خط گردن به سمت بالا.', tip: 'اگر کف دوم با واگرایی RSI همراه باشد، اعتبارش دو برابر می‌شود!' },
    { id: 'double-top', name: 'دو سقف (Double Top / M)', en: 'Double Top', cat: 'classic', dir: 'bear', tf: '4H / 1D', rr: '1 : 2',
      svg: `<line x1="65" y1="84" x2="295" y2="84" stroke="#d97706" stroke-dasharray="5 3" stroke-width="1.6"/><path class="an-draw" d="M22 126 L85 30 L152 84 L218 30 L284 128" stroke="#e11d48" stroke-width="2.8" fill="none"/><circle cx="251" cy="84" r="5" fill="#e11d48" class="an-pulse"/>`,
      desc: 'عدم موفقیت خریداران در شکست سقف و فروپاشی خط گردن رو به پایین.', entry: 'شکست و Retest خط گردن به پایین.', sl: 'بالای سقف دوم.', tp: 'فاصله سقف تا خط گردن به سمت پایین.', tip: 'در قله‌های تاریخی بیت‌کوین بسیار رایج و هشداردهنده است.' },
    { id: 'hs', name: 'سر و شانه (Head & Shoulders)', en: 'Head & Shoulders', cat: 'classic', dir: 'bear', tf: '4H / 1D / 1W', rr: '1 : 2.5',
      svg: `<line x1="35" y1="98" x2="305" y2="98" stroke="#d97706" stroke-dasharray="5 3" stroke-width="1.6"/><path class="an-draw" d="M20 124 L68 62 L106 98 L160 18 L214 98 L252 62 L308 134" stroke="#e11d48" stroke-width="2.8" fill="none"/>`,
      desc: 'الگوی کلاسیک پایان روند صعودی و شروع چرخش بزرگ نزولی.', entry: 'شکست و بسته شدن زیر خط گردن (Neckline).', sl: 'بالای شانه راست.', tp: 'ارتفاع سر تا خط گردن پایین‌تر.', tip: 'بدون بسته شدن کندل زیر خط گردن، هرگز پیش‌داوری نکنید!' },
    { id: 'bull-flag', name: 'پرچم صعودی (Bull Flag)', en: 'Bull Flag', cat: 'classic', dir: 'bull', tf: '1H / 4H / 1D', rr: '1 : 2.5',
      svg: `<path d="M126 30L228 54M132 64L232 88" stroke="#94a3b8" stroke-dasharray="4 3" stroke-width="1.5"/><path class="an-draw" d="M36 134 L126 30 L158 70 L182 44 L212 80 L248 44 L310 14" stroke="#059669" stroke-width="2.8" fill="none"/>`,
      desc: 'رالی تند (میله پرچم) + اصلاح آرام نزولی (پرچم) + موج دوم انفجار!', entry: 'شکست سقف کانال اصلاحی همراه با افزایش حجم.', sl: 'زیر کف کانال پرچم.', tp: 'معادل ارتفاع میله پرچم از نقطه شکست.', tip: 'بهترین الگو برای سوار شدن روی موجی که از آن جا مانده‌اید!' },
    { id: 'asc-tri', name: 'مثلث صعودی', en: 'Ascending Triangle', cat: 'classic', dir: 'bull', tf: '4H / 1D', rr: '1 : 2.2',
      svg: `<line x1="36" y1="48" x2="296" y2="48" stroke="#2563eb" stroke-dasharray="5 3" stroke-width="1.8"/><line x1="36" y1="132" x2="258" y2="48" stroke="#059669" stroke-dasharray="5 3" stroke-width="1.8"/><path class="an-draw" d="M36 132 L82 48 L124 98 L168 48 L206 68 L242 48 L308 16" stroke="#2563eb" stroke-width="2.8" fill="none"/>`,
      desc: 'سقف ثابت ولی خریداران با عجله کف‌های بالاتر می‌سازند تا فشار شکست کامل شود.', entry: 'بسته شدن کندل بالای سقف افقی + Retest.', sl: 'زیر آخرین کف داخل مثلث.', tp: 'ارتفاع دهانه مثلث بالاتر از سقف.', tip: 'اگر حجم در طول فشردگی کم و در شکست زیاد شود، عالی است!' },
    { id: 'fall-wedge', name: 'گوه نزولی (Falling Wedge)', en: 'Falling Wedge', cat: 'classic', dir: 'bull', tf: '4H / 1D', rr: '1 : 2.8',
      svg: `<line x1="32" y1="26" x2="262" y2="96" stroke="#64748b" stroke-dasharray="4 3" stroke-width="1.6"/><line x1="28" y1="74" x2="246" y2="122" stroke="#64748b" stroke-dasharray="4 3" stroke-width="1.6"/><path class="an-draw" d="M36 28 L76 84 L126 56 L172 106 L216 84 L244 118 L306 32" stroke="#059669" stroke-width="2.8" fill="none"/>`,
      desc: 'فشرده شدن و خستگی فروشندگان — معمولاً با شکست تند رو به بالا تمام می‌شود!', entry: 'شکست خط روند بالایی گوه.', sl: 'زیر آخرین کف گوه.', tp: 'ابتدای شروع گوه در بالا.', tip: 'وقتی همراه واگرایی صعودی RSI دیده شود احتمال بردش بسیار بالاست.' },

    // TREND & PULLBACK (4)
    { id: 'sr-flip', name: 'تبدیل مقاومت به حمایت (S/R Flip)', en: 'S/R Flip Retest', cat: 'trend', dir: 'bull', tf: '1H / 4H / 1D', rr: '1 : 2.5',
      svg: `<rect x="20" y="76" width="300" height="18" rx="4" fill="#2563eb" fill-opacity="0.14" stroke="#2563eb" stroke-dasharray="4 3"/><path class="an-draw" d="M22 132 L82 88 L128 118 L178 46 L218 82 L314 20" stroke="#059669" stroke-width="2.8" fill="none"/><circle cx="218" cy="82" r="5.5" fill="#059669" class="an-pulse"/>`,
      desc: 'سقف شکسته شده به زمین سفت خریداران تبدیل می‌شود — تمیزترین الگوی جهان!', entry: 'واکنش کندلی سبز روی ناحیه Retest.', sl: 'زیر ناحیه Flip.', tp: 'سقف اخیر و بالاتر.', tip: 'اگر قیمت مستقیم بدون Retest رفت، دنبالش ندوید!' },
    { id: 'ema-pullback', name: 'پولبک به EMA 20 / 50', en: 'Dynamic EMA Pullback', cat: 'trend', dir: 'bull', tf: '1H / 4H / 1D', rr: '1 : 2',
      svg: `<path d="M20 132 Q160 88 318 42" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="5 3" fill="none"/><path class="an-draw" d="M22 122 L82 68 L116 96 L186 42 L222 68 L314 16" stroke="#059669" stroke-width="2.8" fill="none"/><circle cx="116" cy="96" r="4.5" fill="#059669"/><circle cx="222" cy="68" r="5" fill="#059669" class="an-pulse"/>`,
      desc: 'در روند صعودی قوی، قیمت بارها روی میانگین متحرک استراحت می‌کند و می‌پرد.', entry: 'برخورد به EMA 20 یا 50 همراه با کندل چکش یا پوشا.', sl: 'زیر EMA 50 یا کف قبلی.', tp: 'سقف نوسان جدید.', tip: 'در بازار رنج از EMA استفاده نکنید — فقط در روند واضح!' },
    { id: 'fib-ote', name: 'ناحیه طلایی فیبوناچی (OTE)', en: 'Fib 0.618 – 0.786 OTE', cat: 'trend', dir: 'bull', tf: '1H / 4H / 1D', rr: '1 : 3',
      svg: `<rect x="86" y="84" width="218" height="28" rx="4" fill="#d97706" fill-opacity="0.18" stroke="#d97706" stroke-dasharray="4 3"/><text x="278" y="102" font-family="JetBrains Mono" font-size="9" font-weight="700" fill="#b45309">0.618</text><path class="an-draw" d="M26 136 L140 24 L218 98 L314 14" stroke="#2563eb" stroke-width="2.8" fill="none"/><circle cx="218" cy="98" r="5" fill="#d97706" class="an-pulse"/>`,
      desc: 'اصلاح بین ۶۱.۸٪ تا ۷۸.۶٪ موج قبلی — نقطه ورود محبوب مؤسسات.', entry: 'تلاقی 0.618–0.786 با Order Block یا S/R Flip.', sl: 'زیر کف شروع موج (سطح 1.0).', tp: 'TP1: سقف قبلی (0) | TP2: اکستنشن -0.272.', tip: 'در بخش فیبوناچی همین مرکز می‌توانید قیمت دقیق خود را بسازید!' },
    { id: 'channel', name: 'برخورد به کف کانال صعودی', en: 'Channel Trend Bounce', cat: 'trend', dir: 'bull', tf: '4H / 1D', rr: '1 : 2.2',
      svg: `<line x1="20" y1="88" x2="310" y2="18" stroke="#64748b" stroke-dasharray="4 3" stroke-width="1.5"/><line x1="20" y1="138" x2="310" y2="68" stroke="#059669" stroke-dasharray="4 3" stroke-width="1.8"/><path class="an-draw" d="M32 132 L88 72 L134 110 L204 44 L244 84 L312 22" stroke="#2563eb" stroke-width="2.8" fill="none"/>`,
      desc: 'نوسان منظم قیمت درون دو خط روند موازی صعودی.', entry: 'برخورد سوم به خط پایینی کانال با تایید کندلی.', sl: 'شکست با بدنه زیر کانال.', tp: 'خط بالایی کانال.', tip: 'همیشه برخورد خط میانی (Median) را هم به عنوان TP1 در نظر بگیرید.' },

    // REVERSAL & MOMENTUM (4)
    { id: 'rsi-bull-div', name: 'واگرایی صعودی RSI', en: 'RSI Bullish Divergence', cat: 'rev', dir: 'bull', tf: '1H / 4H / 1D', rr: '1 : 2.8',
      svg: `<path class="an-draw" d="M24 38 L108 78 L184 44 L268 92 L316 32" stroke="#0f172a" stroke-width="2.4" fill="none" style="stroke:var(--text-primary)"/><line x1="108" y1="78" x2="268" y2="92" stroke="#e11d48" stroke-dasharray="4 3" stroke-width="1.6"/><path class="an-draw" d="M24 108 L108 138 L184 112 L268 122 L316 96" stroke="#059669" stroke-width="2.4" fill="none"/><line x1="108" y1="138" x2="268" y2="122" stroke="#059669" stroke-dasharray="4 3" stroke-width="1.6"/>`,
      desc: 'قیمت کف پایین‌تر می‌زند اما RSI کف بالاتر می‌سازد — کاهش واقعی قدرت فروش!', entry: 'روی حمایت مهم + شکست ساختار کوچک (CHoCH).', sl: 'زیر آخرین کف قیمتی.', tp: 'میانگین متحرک یا مقاومت میانی.', tip: 'واگرایی در تایم‌فریم 4H و 1D بسیار معتبرتر از ۱۵ دقیقه است.' },
    { id: 'rsi-bear-div', name: 'واگرایی نزولی RSI', en: 'RSI Bearish Divergence', cat: 'rev', dir: 'bear', tf: '1H / 4H / 1D', rr: '1 : 2.5',
      svg: `<path class="an-draw" d="M24 72 L108 38 L184 62 L268 20 L316 78" stroke="#0f172a" stroke-width="2.4" fill="none" style="stroke:var(--text-primary)"/><line x1="108" y1="38" x2="268" y2="20" stroke="#059669" stroke-dasharray="4 3" stroke-width="1.6"/><path class="an-draw" d="M24 134 L108 102 L184 128 L268 118 L316 142" stroke="#e11d48" stroke-width="2.4" fill="none"/><line x1="108" y1="102" x2="268" y2="118" stroke="#e11d48" stroke-dasharray="4 3" stroke-width="1.6"/>`,
      desc: 'قیمت سقف بالاتر می‌زند ولی RSI ضعیف‌تر می‌شود — خستگی شدید خریداران!', entry: 'شکست خط روند صعودی کوچک روی مقاومت.', sl: 'بالای سقف جدید.', tp: 'حمایت اصلی قبلی.', tip: 'اگر روی سقف تاریخی دیده شود، بهترین علامت برای سیو سود است.' },
    { id: 'bb-squeeze', name: 'فشردگی و انفجار بولینگر', en: 'Bollinger Squeeze', cat: 'rev', dir: 'bull', tf: '4H / 1D', rr: '1 : 2.5',
      svg: `<path d="M22 36 Q120 68 210 64 Q265 40 318 16" stroke="#6366f1" stroke-dasharray="4 3" stroke-width="1.8" fill="none"/><path d="M22 122 Q120 84 210 86 Q265 98 318 92" stroke="#6366f1" stroke-dasharray="4 3" stroke-width="1.8" fill="none"/><path class="an-draw" d="M22 78 L80 72 L138 80 L190 74 L228 62 L270 36 L316 20" stroke="#059669" stroke-width="2.8" fill="none"/>`,
      desc: 'باندها به شکل کم‌سابقه تنگ می‌شوند (آرامش قبل از طوفان) و بعد با حجم می‌شکنند.', entry: 'بسته شدن کندل بیرون از باند همراه با افزایش شدید حجم!', sl: 'خط میانی باند (SMA 20).', tp: '۲ برابر پهنای فشردگی.', tip: 'اول جهت شکست را ببینید — Squeeze جهت را نمی‌گوید، فقط بزرگی حرکت را می‌گوید!' },
    { id: 'vol-climax', name: 'حجم اوج و خستگی روند', en: 'Volume Climax Reversal', cat: 'rev', dir: 'bull', tf: '4H / 1D', rr: '1 : 3',
      svg: `<path class="an-draw" d="M24 28 L88 58 L142 82 L188 118 L244 62 L316 34" stroke="#059669" stroke-width="2.8" fill="none"/><rect x="82" y="132" width="12" height="12" fill="#94a3b8"/><rect x="136" y="124" width="12" height="20" fill="#94a3b8"/><rect x="182" y="96" width="16" height="48" fill="#e11d48"/><rect x="238" y="114" width="12" height="30" fill="#059669"/>`,
      desc: 'آخرین موج فروش با حجم عظیم و وحشت (Capitulation) و بازگشت سریع!', entry: 'بسته شدن کندل برگشتی قوی + حفظ کف حجم اوج.', sl: 'زیر سایه کندل تسلیم.', tp: 'EMA 50 یا مقاومت میانی.', tip: 'در کف‌های بزرگ بیت‌کوین، بزرگ‌ترین ستون حجم قرمز اغلب نزدیک به کف است!' }
  ];

  /* =====================================================================
     Create Analysis Hub View & Modal
  ===================================================================== */
  const contentPad = document.querySelector('.content-pad');
  const view = document.createElement('section');
  view.className = 'view';
  view.id = 'viewAnalysisHub';

  view.innerHTML = `
    <div class="an-hero">
      <div>
        <span class="chip" style="background:rgba(255,255,255,0.18);color:#fff;border:1px solid rgba(255,255,255,0.28)">
          <svg class="icon icon-sm"><use href="#i-chart"></use></svg>
          مرکز تخصصی تحلیل • ۶ ابزار حرفه‌ای
        </span>
        <h1>مرکز ابزارهای تحلیل و چارت</h1>
        <p>۲۰ ستاپ انیمیشن‌دار، سازنده ترکیب اندیکاتورها، ماشین‌حساب زنده فیبوناچی (OTE)، تست هم‌ترازی تایم‌فریم‌ها، چک‌لیست روزانه قبل از معامله و ۱۰ ترفند طلایی تحلیل!</p>
      </div>
      <div style="background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.22);border-radius:16px;padding:14px 18px;text-align:center">
        <div style="font-size:0.75rem;opacity:0.85">ستاپ‌های ذخیره‌شده شما</div>
        <div class="mono" style="font-size:1.7rem;font-weight:900" id="anSavedCount">0 / 20</div>
      </div>
    </div>

    <div class="an-tabs" id="anTabs">
      <button class="an-tab active" data-an="setups"><svg class="icon icon-sm"><use href="#i-target"></use></svg>۲۰ ستاپ معاملاتی</button>
      <button class="an-tab" data-an="indicators"><svg class="icon icon-sm"><use href="#i-layers"></use></svg>ترکیب اندیکاتورها</button>
      <button class="an-tab" data-an="fib"><svg class="icon icon-sm"><use href="#i-chart"></use></svg>فیبوناچی زنده (OTE)</button>
      <button class="an-tab" data-an="mtf"><svg class="icon icon-sm"><use href="#i-globe"></use></svg>هم‌ترازی تایم‌فریم‌ها</button>
      <button class="an-tab" data-an="daily"><svg class="icon icon-sm"><use href="#i-check-circle"></use></svg>چک‌لیست روزانه</button>
      <button class="an-tab" data-an="tips"><svg class="icon icon-sm"><use href="#i-sparkles"></use></svg>۱۰ ترفند و اشتباه</button>
    </div>

    <!-- TAB 1: 20 Pro Chart Setups -->
    <div class="an-panel active" id="anPanel-setups">
      <div class="an-box" style="margin-bottom:16px">
        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:10px">
          <input id="anSearch" class="input" style="max-width:340px" placeholder="جستجو (مثلاً: Breaker، پرچم، RSI، OTE)..." />
          <span class="chip chip-blue" id="anSetupsCount">۲۰ ستاپ</span>
        </div>
        <div class="an-fbar" id="anFilters" style="margin:0">
          <button class="an-fbtn active" data-anf="all">همه (۲۰)</button>
          <button class="an-fbtn" data-anf="smc">پول هوشمند / SMC (۶)</button>
          <button class="an-fbtn" data-anf="classic">کلاسیک (۶)</button>
          <button class="an-fbtn" data-anf="trend">روند و پولبک (۴)</button>
          <button class="an-fbtn" data-anf="rev">برگشتی و واگرایی (۴)</button>
          <button class="an-fbtn" data-anf="saved">ذخیره‌شده‌ها</button>
        </div>
      </div>
      <div class="an-grid" id="anSetupsGrid"></div>
    </div>

    <!-- TAB 2: Smart Indicator Stack Builder -->
    <div class="an-panel" id="anPanel-indicators">
      <div class="an-fbar" id="anStackTabs">
        <button class="an-fbtn active" data-st="swing">سوئینگ‌ترید (4H / 1D)</button>
        <button class="an-fbtn" data-st="intraday">روزانه (15m / 1H)</button>
        <button class="an-fbtn" data-st="smc">پرایس اکشن خالص (SMC)</button>
        <button class="an-fbtn" data-st="dca">سرمایه‌گذاری و DCA</button>
        <button class="an-fbtn" data-st="scalp">اسکالپ کنترل‌شده</button>
      </div>
      <div id="anStackContent"></div>
    </div>

    <!-- TAB 3: Live Fibonacci & OTE Visualizer -->
    <div class="an-panel" id="anPanel-fib">
      <div class="an-box">
        <div class="an-2col" style="margin-top:0;align-items:start">
          <div>
            <h3 style="margin-bottom:6px">محاسبه‌گر زنده و تصویری فیبوناچی (<span class="ltr mono">Golden Pocket & OTE</span>)</h3>
            <p style="font-size:0.84rem;color:var(--text-secondary);margin-bottom:14px">کف و سقف موج اصلی چارت خودتان را وارد کنید تا دقیقاً نواحی خرید، حد ضرر و اهداف سود روی چارت ترسیم شوند!</p>
            <div class="an-2col" style="margin-top:0;gap:10px">
              <div class="field"><label for="anFibDir">جهت موج اصلی</label><select id="anFibDir" class="input"><option value="up" selected>صعودی (خرید روی اصلاح)</option><option value="down">نزولی (فروش روی اصلاح)</option></select></div>
              <div class="field"><label for="anFibLow">قیمت کف موج (Swing Low $)</label><input id="anFibLow" type="number" step="any" class="input mono" value="80000" /></div>
              <div class="field"><label for="anFibHigh">قیمت سقف موج (Swing High $)</label><input id="anFibHigh" type="number" step="any" class="input mono" value="96000" /></div>
            </div>
            <div id="anFibTable" style="margin-top:16px"></div>
          </div>
          <div class="an-svg-stage" style="padding:14px" id="anFibSvg"></div>
        </div>
      </div>
    </div>

    <!-- TAB 4: Multi-Timeframe Alignment Simulator -->
    <div class="an-panel" id="anPanel-mtf">
      <div class="an-box">
        <h3 style="margin-bottom:6px">تست هم‌ترازی ۳ تایم‌فریم قبل از ورود به معامله</h3>
        <p style="font-size:0.84rem;color:var(--text-secondary);margin-bottom:16px">روند هر ۳ تایم‌فریم را انتخاب کنید تا ببینید آیا بازار در هم‌سویی کامل است یا در حال جنگ با خودش!</p>
        <div class="an-3col" style="margin-top:0">
          <div class="field"><label for="anMtf1d">تایم‌فریم کلان (1D / 1W)</label><select id="anMtf1d" class="input"><option value="bull" selected>صعودی (HH + HL)</option><option value="bear">نزولی (LH + LL)</option><option value="range">رنج / بی‌روند</option></select></div>
          <div class="field"><label for="anMtf4h">تایم‌فریم ساختار (4H)</label><select id="anMtf4h" class="input"><option value="bull" selected>صعودی (BOS بالا)</option><option value="bear">نزولی (اصلاح به حمایت)</option><option value="range">فشرده / رنج</option></select></div>
          <div class="field"><label for="anMtf15">ماشه ورود (15m / 1H)</label><select id="anMtf15" class="input"><option value="bull" selected>CHoCH صعودی + کندل تاییدی</option><option value="bear">ریجکشن / پوشای نزولی</option><option value="range">بدون سیگنال واضح</option></select></div>
        </div>
        <div class="an-svg-stage" style="margin-top:16px;padding:16px" id="anMtfSvg"></div>
        <div id="anMtfVerdict" style="margin-top:14px"></div>
      </div>
    </div>

    <!-- TAB 5: Daily Pre-Trade Routine -->
    <div class="an-panel" id="anPanel-daily">
      <div class="an-box">
        <div class="lab-bar">
          <div>
            <h3 style="margin:0">چک‌لیست روزانه تحلیل قبل از هر معامله</h3>
            <p style="font-size:0.83rem;color:var(--text-muted)">هر صبح یا قبل از ستاپ تیک بزنید — تا بالای ۸۰٪ نشده معامله باز نکنید!</p>
          </div>
          <div style="display:flex;gap:8px;align-items:center">
            <span class="chip chip-emerald" id="anDailyPct" style="font-size:0.84rem;padding:6px 14px">آمادگی: ۰٪</span>
            <button class="btn btn-secondary btn-sm" id="anDailyReset"><svg class="icon icon-sm"><use href="#i-refresh"></use></svg>پاک کردن برای فردا</button>
          </div>
        </div>
        <div class="bar-track" style="height:10px;margin-bottom:16px"><div class="bar-fill" id="anDailyBar" style="width:0%"></div></div>
        <div id="anDailyList"></div>
      </div>
    </div>

    <!-- TAB 6: 10 Pro Charting Tips vs Mistakes -->
    <div class="an-panel" id="anPanel-tips">
      <div class="an-2col" id="anTipsGrid"></div>
    </div>
  `;
  contentPad.appendChild(view);

  // Detail Modal for Setups
  const modalBg = document.createElement('div');
  modalBg.className = 'an-modal-bg';
  modalBg.innerHTML = `<div class="an-modal" id="anModalBody"></div>`;
  document.body.appendChild(modalBg);
  modalBg.addEventListener('click', e => { if (e.target === modalBg) modalBg.classList.remove('open'); });

  /* =====================================================================
     TAB 1 Logic: 20 Setups Grid + Modal
  ===================================================================== */
  let curFilter = 'all', curSearch = '';

  function updateSavedCount() {
    document.getElementById('anSavedCount').textContent = `${savedSetups.size} / ${SETUPS.length}`;
  }

  function renderSetups() {
    const q = curSearch.trim().toLowerCase();
    const list = SETUPS.filter(s => {
      if (curFilter === 'saved' && !savedSetups.has(s.id)) return false;
      else if (curFilter !== 'all' && curFilter !== 'saved' && s.cat !== curFilter) return false;
      if (q && !(s.name.toLowerCase().includes(q) || s.en.toLowerCase().includes(q) || s.desc.toLowerCase().includes(q))) return false;
      return true;
    });
    document.getElementById('anSetupsCount').textContent = `${_toFa(list.length)} ستاپ`;
    document.getElementById('anSetupsGrid').innerHTML = list.map(s => {
      const idx = SETUPS.indexOf(s);
      const isSaved = savedSetups.has(s.id);
      return `
        <div class="an-setup-card ${isSaved ? 'saved' : ''}" data-an-open="${idx}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
            <span class="chip ${s.dir === 'bull' ? 'chip-emerald' : 'chip-rose'}">${s.dir === 'bull' ? 'خرید / Long' : 'فروش / احتیاط'}</span>
            <span class="chip chip-muted mono">${s.rr}</span>
          </div>
          <div class="an-svg-stage"><svg viewBox="0 0 330 150" fill="none">${s.svg}</svg></div>
          <div>
            <strong style="font-size:0.93rem;display:block">${s.name}</strong>
            <div class="mono" style="font-size:0.71rem;color:var(--text-muted);text-align:right">${s.en} • ${s.tf}</div>
          </div>
          <p style="font-size:0.79rem;color:var(--text-secondary);line-height:1.55;flex:1">${s.desc}</p>
        </div>
      `;
    }).join('') || '<div class="an-box" style="grid-column:1/-1;text-align:center;color:var(--text-muted)">ستاپ موردنظر یافت نشد.</div>';
    view.querySelectorAll('[data-an-open]').forEach(el => el.addEventListener('click', () => openSetupModal(Number(el.dataset.anOpen))));
    updateSavedCount();
  }

  function openSetupModal(idx) {
    const i = (idx + SETUPS.length) % SETUPS.length;
    const s = SETUPS[i];
    const isSaved = savedSetups.has(s.id);
    document.getElementById('anModalBody').innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:14px">
        <div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:6px">
            <span class="chip ${s.dir === 'bull' ? 'chip-emerald' : 'chip-rose'}">${s.dir === 'bull' ? 'ستاپ صعودی' : 'ستاپ نزولی'}</span>
            <span class="chip chip-blue mono">R:R هدف: ${s.rr}</span>
            <span class="chip chip-muted mono">تایم: ${s.tf}</span>
          </div>
          <h2 style="font-size:1.4rem;font-weight:900">${s.name}</h2>
          <div class="mono" style="font-size:0.79rem;color:var(--text-muted);text-align:right">${s.en}</div>
        </div>
        <button class="icon-btn" id="anModalClose"><svg class="icon icon-sm"><use href="#i-x"></use></svg></button>
      </div>
      <div class="an-2col" style="margin-top:0;align-items:start">
        <div>
          <div class="an-svg-stage" style="padding:14px" id="anModalSvgWrap">
            <svg viewBox="0 0 330 150" fill="none">${s.svg}</svg>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
            <button class="btn btn-primary btn-sm" id="anReplaySetup"><svg class="icon icon-sm"><use href="#i-refresh"></use></svg>بازپخش انیمیشن</button>
            <button class="btn ${isSaved ? 'btn-emerald' : 'btn-secondary'} btn-sm" id="anSaveSetup">${isSaved ? 'ذخیره شد در محبوب‌ها' : 'ذخیره این ستاپ'}</button>
          </div>
        </div>
        <div>
          <div class="an-box" style="padding:15px;margin-bottom:10px">
            <div class="an-plan-row"><strong style="color:var(--text-muted)">توضیح</strong><span style="text-align:left">${s.desc}</span></div>
            <div class="an-plan-row"><strong style="color:var(--blue)">نقطه ورود</strong><span style="text-align:left">${s.entry}</span></div>
            <div class="an-plan-row"><strong style="color:var(--rose)">حد ضرر (SL)</strong><span style="text-align:left">${s.sl}</span></div>
            <div class="an-plan-row"><strong style="color:var(--emerald)">اهداف سود</strong><span style="text-align:left">${s.tp}</span></div>
          </div>
          <div class="callout amber" style="margin:0"><svg class="icon" style="color:var(--amber)"><use href="#i-alert"></use></svg><div><h4>ترفند ضدتله:</h4><p>${s.tip}</p></div></div>
          <div style="display:flex;justify-content:space-between;margin-top:12px">
            <button class="btn btn-secondary btn-sm" id="anPrevS"><svg class="icon icon-sm"><use href="#i-arrow-right"></use></svg>قبلی</button>
            <button class="btn btn-secondary btn-sm" id="anNextS">بعدی<svg class="icon icon-sm"><use href="#i-arrow-left"></use></svg></button>
          </div>
        </div>
      </div>
    `;
    modalBg.classList.add('open');
    document.getElementById('anModalClose').addEventListener('click', () => modalBg.classList.remove('open'));
    document.getElementById('anReplaySetup').addEventListener('click', () => {
      document.getElementById('anModalSvgWrap').innerHTML = `<svg viewBox="0 0 330 150" fill="none">${s.svg}</svg>`;
    });
    document.getElementById('anSaveSetup').addEventListener('click', () => {
      if (savedSetups.has(s.id)) savedSetups.delete(s.id); else savedSetups.add(s.id);
      localStorage.setItem(AN_KEYS.saved, JSON.stringify([...savedSetups]));
      openSetupModal(i); renderSetups();
    });
    document.getElementById('anPrevS').addEventListener('click', () => openSetupModal(i - 1));
    document.getElementById('anNextS').addEventListener('click', () => openSetupModal(i + 1));
  }

  view.querySelectorAll('[data-anf]').forEach(b => b.addEventListener('click', () => {
    view.querySelectorAll('[data-anf]').forEach(x => x.classList.remove('active')); b.classList.add('active');
    curFilter = b.dataset.anf; renderSetups();
  }));
  document.getElementById('anSearch').addEventListener('input', e => { curSearch = e.target.value; renderSetups(); });
  renderSetups();

  /* =====================================================================
     TAB 2 Logic: Smart Indicator Stack Builder
  ===================================================================== */
  const stacks = {
    swing: {
      title: 'پکیج سوئینگ‌ترید (بهترین تعادل برای اکثریت)',
      keep: ['EMA 50 & EMA 200 (جهت روند کلان)', 'RSI (14) — فقط برای واگرایی و مومنتوم', 'Volume (تایید شکست واقعی)'],
      drop: 'حذف کنید: Stochastic، ۱۰ تا خط رنگی، اندیکاتورهای سیگنال‌فروش تلگرامی!',
      rule: 'وقتی قیمت بالای EMA 200 روی ناحیه حمایت مهم پولبک زد و حجم برگشتی زیاد شد، به دنبال تایید کندلی وارد شوید.'
    },
    intraday: {
      title: 'پکیج معامله روزانه (15m / 1H)',
      keep: ['EMA 20 (حمایت دینامیک حرکت)', 'VWAP (میانگین وزنی حجم سشن روز)', 'Volume Profile (ناحیه پرمعامله)'],
      drop: 'حذف کنید: اندیکاتورهای کند مثل تقاطع MACD روی تایم ۵ دقیقه!',
      rule: 'فقط زمانی که قیمت بالای VWAP است دنبال Long و پایین‌تر از آن دنبال احتیاط یا Short باشید.'
    },
    smc: {
      title: 'پکیج پرایس اکشن خالص (Smart Money)',
      keep: ['چارت کاملاً تمیز (صفر اندیکاتور شلوغ!)', 'ابزار رسم Box برای Order Block و FVG', 'Session Indicator (لندن و نیویورک)'],
      drop: 'حذف کنید: تمام اسیلاتورهای تکراری که دیدتان را از کندل‌ها می‌پوشانند!',
      rule: 'فقط بر اساس Liquidity Sweep ← CHoCH ← ورود روی OB یا FVG معامله کنید.'
    },
    dca: {
      title: 'پکیج سرمایه‌گذاری بلندمدت (1W / 1M)',
      keep: ['نمودار Logarithmic Scale (ضروری!)', 'SMA 200 هفتگی (کف تاریخی بیت‌کوین)', 'MVRV Z-Score یا Fear & Greed Index'],
      drop: 'حذف کنید: چارت ۱۵ دقیقه و ۱ ساعته — فقط باعث استرس و فروش اشتباه می‌شوند!',
      rule: 'در محدوده نزدیک SMA 200 هفتگی و ترس شدید بازار پله‌ای خرید کنید.'
    },
    scalp: {
      title: 'پکیج اسکالپ کنترل‌شده (فقط افراد باتجربه)',
      keep: ['EMA 9 & EMA 21', 'Order Book / Funding Rate (Coinglass)', 'Volume Spike Alert'],
      drop: 'حذف کنید: اهرم بالای 5x بدون حد ضرر سخت!',
      rule: 'روی تایم‌فریم پایین کارمزد صرافی دشمن اصلی شماست — حتماً سفارش Limit (Maker) بزنید.'
    }
  };
  function renderStack(key) {
    const s = stacks[key];
    document.getElementById('anStackContent').innerHTML = `
      <div class="an-box">
        <div class="an-2col" style="margin-top:0;align-items:center">
          <div>
            <span class="chip chip-emerald" style="margin-bottom:8px">ترکیب استاندارد و خلوت</span>
            <h3 style="margin-bottom:10px">${s.title}</h3>
            <ul style="padding-right:18px;font-size:0.87rem;color:var(--text-primary);margin-bottom:12px">
              ${s.keep.map(x => `<li style="margin-bottom:6px"><strong>${x}</strong></li>`).join('')}
            </ul>
            <div class="callout rose" style="margin:0 0 12px"><svg class="icon" style="color:var(--rose)"><use href="#i-x-circle"></use></svg><div><p style="margin:0">${s.drop}</p></div></div>
            <div class="callout emerald" style="margin:0"><svg class="icon" style="color:var(--emerald)"><use href="#i-check-circle"></use></svg><div><p style="margin:0"><strong>قانون اجرا:</strong> ${s.rule}</p></div></div>
          </div>
          <div class="an-svg-stage" style="padding:16px">
            <svg viewBox="0 0 380 220" fill="none">
              <path d="M20 55H360M20 110H360M20 165H360" stroke="var(--border)" stroke-dasharray="4 4"/>
              <path d="M20 185 Q160 120 360 72" stroke="#2563eb" stroke-width="2" stroke-dasharray="6 4"/>
              <path d="M20 168 Q170 100 360 54" stroke="#059669" stroke-width="2"/>
              <path class="an-draw" d="M24 162 L88 118 L128 136 L192 82 L236 102 L308 46 L354 34" stroke="var(--text-primary)" stroke-width="3" stroke-linejoin="round"/>
              <rect x="30" y="190" width="12" height="16" fill="#059669" opacity=".6"/><rect x="82" y="176" width="12" height="30" fill="#059669" opacity=".8"/><rect x="122" y="192" width="12" height="14" fill="#e11d48" opacity=".6"/><rect x="186" y="168" width="12" height="38" fill="#059669" opacity=".85"/><rect x="230" y="190" width="12" height="16" fill="#e11d48" opacity=".6"/><rect x="302" y="160" width="12" height="46" fill="#059669"/>
            </svg>
            <div style="text-align:center;font-size:0.78rem;color:var(--text-muted);margin-top:8px">نمای تمیز چارت بدون شلوغی اضافه</div>
          </div>
        </div>
      </div>
    `;
  }
  view.querySelectorAll('[data-st]').forEach(b => b.addEventListener('click', () => {
    view.querySelectorAll('[data-st]').forEach(x => x.classList.remove('active')); b.classList.add('active'); renderStack(b.dataset.st);
  }));
  renderStack('swing');

  /* =====================================================================
     TAB 3 Logic: Interactive Fibonacci & OTE Visualizer
  ===================================================================== */
  function updateFib() {
    const dir = document.getElementById('anFibDir').value;
    const low = parseFloat(document.getElementById('anFibLow').value) || 80000;
    const high = parseFloat(document.getElementById('anFibHigh').value) || 96000;
    const range = Math.max(0.01, high - low);
    const valAt = r => dir === 'up' ? high - range * r : low + range * r;

    const lvls = [
      { r: -0.618, lbl: 'TP2 Extension (-0.618)', cls: 'tp', col: '#059669' },
      { r: -0.272, lbl: 'TP1 Extension (-0.272)', cls: 'tp', col: '#059669' },
      { r: 0, lbl: dir === 'up' ? 'سقف موج (0.0)' : 'کف موج (0.0)', cls: '', col: '#2563eb' },
      { r: 0.382, lbl: 'اصلاح کم‌عمق (0.382)', cls: '', col: '#64748b' },
      { r: 0.5, lbl: 'تعادل (0.500 Equilibrium)', cls: '', col: '#4f46e5' },
      { r: 0.618, lbl: 'نقطه طلایی (0.618 OTE)', cls: 'gold', col: '#d97706' },
      { r: 0.786, lbl: 'ورود عمیق (0.786 OTE)', cls: 'gold', col: '#d97706' },
      { r: 1, lbl: dir === 'up' ? 'کف باطل‌کننده (1.0)' : 'سقف باطل‌کننده (1.0)', cls: '', col: '#e11d48' }
    ];

    document.getElementById('anFibTable').innerHTML = lvls.map(l => `
      <div class="an-fib-row ${l.cls}">
        <span style="font-weight:700">${l.lbl}</span>
        <strong class="mono" style="color:${l.col}">$${valAt(l.r).toLocaleString('en-US', { maximumFractionDigits: 2 })}</strong>
      </div>
    `).join('');

    const y = i => 24 + (i / (lvls.length - 1)) * 224;
    const rowsSvg = lvls.map((l, i) => `
      <line x1="20" y1="${y(i)}" x2="360" y2="${y(i)}" stroke="${l.col}" stroke-width="${l.cls === 'gold' ? 2.2 : 1.3}" stroke-dasharray="${l.cls ? 'none' : '4 3'}"/>
      <text x="24" y="${y(i) - 5}" font-family="JetBrains Mono" font-size="9.5" font-weight="700" fill="${l.col}">${l.r}</text>
      <text x="356" y="${y(i) - 5}" text-anchor="end" font-family="JetBrains Mono" font-size="9.5" font-weight="700" fill="var(--text-primary)">$${valAt(l.r).toLocaleString('en-US',{maximumFractionDigits:0})}</text>
    `).join('');
    document.getElementById('anFibSvg').innerHTML = `
      <svg viewBox="0 0 380 272" fill="none">
        <rect x="20" y="${y(5)}" width="340" height="${y(6) - y(5)}" fill="#d97706" fill-opacity="0.16"/>
        ${rowsSvg}
        <path class="an-draw" d="M36 ${y(7)} L145 ${y(2)} L235 ${y(5)+10} L336 ${y(1)}" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>
      </svg>
    `;
  }
  ['anFibDir', 'anFibLow', 'anFibHigh'].forEach(id => document.getElementById(id).addEventListener('input', updateFib));
  updateFib();

  /* =====================================================================
     TAB 4 Logic: Multi-Timeframe Alignment Simulator
  ===================================================================== */
  function updateMtf() {
    const d = document.getElementById('anMtf1d').value;
    const h = document.getElementById('anMtf4h').value;
    const m = document.getElementById('anMtf15').value;
    const col = v => v === 'bull' ? '#059669' : v === 'bear' ? '#e11d48' : '#d97706';
    const txt = v => v === 'bull' ? 'صعودی' : v === 'bear' ? 'نزولی' : 'رنج';

    document.getElementById('anMtfSvg').innerHTML = `
      <svg viewBox="0 0 680 120" fill="none">
        <rect x="24" y="20" width="190" height="80" rx="16" fill="${col(d)}" fill-opacity="0.14" stroke="${col(d)}" stroke-width="2.5"/>
        <text x="119" y="54" text-anchor="middle" font-family="JetBrains Mono" font-size="14" font-weight="900" fill="${col(d)}">1D / 1W</text>
        <text x="119" y="78" text-anchor="middle" font-family="Vazirmatn" font-size="12" font-weight="700" fill="var(--text-primary)">${txt(d)}</text>
        <path d="M214 60H245" stroke="var(--border-strong)" stroke-width="2.5" stroke-dasharray="4 4"/>
        <rect x="245" y="20" width="190" height="80" rx="16" fill="${col(h)}" fill-opacity="0.14" stroke="${col(h)}" stroke-width="2.5"/>
        <text x="340" y="54" text-anchor="middle" font-family="JetBrains Mono" font-size="14" font-weight="900" fill="${col(h)}">4H</text>
        <text x="340" y="78" text-anchor="middle" font-family="Vazirmatn" font-size="12" font-weight="700" fill="var(--text-primary)">${txt(h)}</text>
        <path d="M435 60H466" stroke="var(--border-strong)" stroke-width="2.5" stroke-dasharray="4 4"/>
        <rect x="466" y="20" width="190" height="80" rx="16" fill="${col(m)}" fill-opacity="0.14" stroke="${col(m)}" stroke-width="2.5"/>
        <text x="561" y="54" text-anchor="middle" font-family="JetBrains Mono" font-size="14" font-weight="900" fill="${col(m)}">15m / 1H</text>
        <text x="561" y="78" text-anchor="middle" font-family="Vazirmatn" font-size="12" font-weight="700" fill="var(--text-primary)">${txt(m)}</text>
      </svg>
    `;

    let badge = 'chip-amber', title = 'ناهماهنگ — صبر کنید!', desc = 'تایم‌فریم‌ها با هم هم‌سو نیستند؛ معامله در این وضعیت ریسک اضافی دارد.';
    if (d === 'bull' && h === 'bull' && m === 'bull') { badge = 'chip-emerald'; title = 'هم‌ترازی کامل A+ برای خرید (Long / Spot)!'; desc = 'هر سه لنز صعودی هستند — بهترین شرایط برای معامله با ریسک استاندارد ۱٪.'; }
    else if (d === 'bear' && h === 'bear' && m === 'bear') { badge = 'chip-rose'; title = 'هم‌ترازی کامل نزولی (احتیاط / عدم خرید Spot)'; desc = 'فشار فروش در تمام تایم‌فریم‌ها غالب است؛ یا منتظر کف بمانید یا صرفاً با برنامه Short حرفه‌ای عمل کنید.'; }
    else if (d === 'bull' && h === 'bear' && m === 'bull') { badge = 'chip-blue'; title = 'فرصت کلاسیک «ورود در پایان اصلاح»!'; desc = 'روند بزرگ صعودی است، تایم ۴H روی حمایت اصلاح کرده و تایم ورود اولین چرخش CHoCH صعودی را داده است!'; }
    else if (d === 'range' && h === 'range') { badge = 'chip-amber'; title = 'بازار رنج و بی‌جهت — وسط محدوده معامله نکنید'; desc = 'یا منتظر شکست تمیز سقف/کف رنج بمانید یا فقط با حجم کم روی مرزها کار کنید.'; }

    document.getElementById('anMtfVerdict').innerHTML = `<div class="callout ${badge==='chip-emerald'?'emerald':badge==='chip-rose'?'rose':badge==='chip-amber'?'amber':''}" style="margin:0"><svg class="icon" style="color:var(--text-primary)"><use href="#i-globe"></use></svg><div><span class="chip ${badge}" style="margin-bottom:6px">${title}</span><p>${desc}</p></div></div>`;
  }
  ['anMtf1d', 'anMtf4h', 'anMtf15'].forEach(id => document.getElementById(id).addEventListener('change', updateMtf));
  updateMtf();

  /* =====================================================================
     TAB 5 Logic: Daily Pre-Trade Checklist
  ===================================================================== */
  const dailyItems = [
    ['dl1', 'روند روزانه BTC/USDT و جهت کلی بازار را چک کردم'],
    ['dl2', 'وضعیت BTC Dominance (BTC.D) را برای تصمیم روی آلت‌کوین‌ها دیدم'],
    ['dl3', 'نواحی مهم حمایت، مقاومت، OB یا FVG امروز را علامت زدم'],
    ['dl4', ' Funding Rate و Open Interest را در Coinglass چک کردم'],
    ['dl5', 'مطمئن شدم امروز خبر بزرگ کلان (مثل CPI/FOMC) غافلگیرکننده نیست'],
    ['dl6', 'نسبت سود به ریسک (R:R) حداقل 1:2 و حد ضرر مشخص دارم'],
    ['dl7', 'حجم معامله با قانون ۱٪ ریسک محاسبه شده و اهرم غیرمنطقی ندارم'],
    ['dl8', 'از نظر ذهنی آرام هستم (نه خسته، نه عصبانی، نه FOMO)']
  ];
  function renderDaily() {
    document.getElementById('anDailyList').innerHTML = dailyItems.map(([id, lbl]) => `
      <div class="an-daily-row ${dailyChecked.has(id) ? 'done' : ''}" data-dl="${id}">
        <span style="display:flex;align-items:center;gap:10px"><span class="check-box" style="margin:0;width:22px;height:22px"><svg class="icon icon-sm" style="width:13px;height:13px;stroke-width:3"><use href="#i-check"></use></svg></span>${lbl}</span>
      </div>
    `).join('');
    view.querySelectorAll('[data-dl]').forEach(r => r.addEventListener('click', () => {
      const id = r.dataset.dl; if (dailyChecked.has(id)) dailyChecked.delete(id); else dailyChecked.add(id);
      localStorage.setItem(AN_KEYS.daily, JSON.stringify([...dailyChecked])); renderDaily();
    }));
    const pct = Math.round((dailyChecked.size / dailyItems.length) * 100);
    document.getElementById('anDailyPct').textContent = `آمادگی: ${_toFa(pct)}٪`;
    document.getElementById('anDailyBar').style.width = pct + '%';
  }
  document.getElementById('anDailyReset').addEventListener('click', () => { dailyChecked.clear(); localStorage.setItem(AN_KEYS.daily, '[]'); renderDaily(); _toast('چک‌لیست برای روز جدید پاک شد'); });
  renderDaily();

  /* =====================================================================
     TAB 6 Logic: 10 Pro Tips vs Mistakes
  ===================================================================== */
  const vsTips = [
    ['۱. خط نازک در برابر ناحیه', 'کشیدن یک خط مویی دقیق و استاپ خوردن با ۱ دالر نفوذ!', 'رسم ناحیه (Zone) منطقی از بدنه تا سایه کندل کلیدی.'],
    ['۲. چارت خطی در برابر لگاریتمی', 'تحلیل روند ۳ ساله بیت‌کوین با مقیاس معمولی (Linear).', 'روی تایم‌فریم 1W و 1M همیشه دکمه Log را روشن کنید.'],
    ['۳. ورود وسط کندل باز', 'کلیک Buy فقط چون کندل هنوز ۱۰ دقیقه مانده سبز شده!', 'صبر مطلق تا بسته شدن واقعی بدنه کندل.'],
    ['۴. شلوغی ۱۰ اندیکاتور', 'پر کردن چارت با RSI, MACD, Stoch, ADX, BB تا قیمت دیده نشود.', 'پرایس اکشن + حداکثر ۲ ابزار کمکی تمیز.'],
    ['۵. نادیده گرفتن حجم', 'باور کردن هر شکست مقاومت حتی با حجم ناچیز.', 'تایید Breakout واقعی فقط با افزایش مشهود حجم.'],
    ['۶. معامله در وسط رنج', 'کلیک کردن از بی‌حوصلگی وسط یک محدوده ۵۰/۵۰.', 'فقط روی لبه‌های حمایت و مقاومت یا بعد از شکست تمیز!'],
    ['۷. استاپ‌لاس روی عدد رُند', 'قرار دادن SL دقیقاً روی $90,000 که شکار شود.', 'گذاشتن SL کمی با فاصله منطقی پشت ساختار (مثلاً $89,250).'],
    ['۸. بی‌توجهی به BTC در ترید آلت', 'خرید آلت‌کوین درست وقتی بیت‌کوین در حال شکست حمایت است.', 'اول BTC و BTC.D را تحلیل کنید، بعد آلت‌کوین را!'],
    ['۹. زور زدن برای ترسیم الگو', 'تبدیل کردن هر حرکت تصادفی به سر و شانه یا پرچم!', 'الگوی واقعی باید در ۲ ثانیه به چشم بیاید و واضح باشد.'],
    ['۱۰. بدون ثبت اسکرین‌شات قبل/بعد', 'فراموشی دلیل واقعی ورود پس از ۲ هفته.', 'یک اسکرین‌شات قبل از معامله و یک اسکرین‌شات بعد از نتیجه در ژورنال!']
  ];
  document.getElementById('anTipsGrid').innerHTML = vsTips.map(([t, bad, good]) => `
    <div class="an-vs-card">
      <strong style="font-size:0.92rem">${t}</strong>
      <div class="an-vs-bad"><strong>اشتباه رایج:</strong> ${bad}</div>
      <div class="an-vs-good"><strong>روش حرفه‌ای:</strong> ${good}</div>
    </div>
  `).join('');

  /* =====================================================================
     Tab Switching & Hub Hook
  ===================================================================== */
  view.querySelectorAll('[data-an]').forEach(btn => btn.addEventListener('click', () => {
    view.querySelectorAll('[data-an]').forEach(x => x.classList.remove('active'));
    btn.classList.add('active');
    view.querySelectorAll('.an-panel').forEach(p => p.classList.remove('active'));
    document.getElementById('anPanel-' + btn.dataset.an).classList.add('active');
  }));

  function openAnalysisHub() {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.querySelectorAll('.sidebar .side-item').forEach(b => b.classList.remove('active'));
    view.classList.add('active');
    document.getElementById('navHub-analysis')?.classList.add('active');
    const backBtn = document.getElementById('btnBackDashTop');
    if (backBtn) backBtn.style.display = 'inline-flex';
    const bc = document.getElementById('breadcrumbs');
    if (bc) {
      bc.innerHTML = `<button id="anCrumbHome">داشبورد</button><span>/</span><strong>مرکز ابزارهای تحلیل و چارت</strong>`;
      document.getElementById('anCrumbHome').addEventListener('click', () => window.openDashboard());
    }
    if (typeof window.closeSidebar === 'function') window.closeSidebar();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  window.openAnalysisHub = openAnalysisHub;

  const hubCard = document.querySelector('[data-hub="analysis"]');
  if (hubCard) {
    hubCard.classList.add('live');
    const chip = hubCard.querySelector('.chip');
    if (chip) { chip.className = 'chip chip-emerald'; chip.textContent = '۲۰ ستاپ فعال'; }
    const foot = hubCard.querySelector('.hub-foot');
    if (foot) { foot.style.color = 'var(--emerald)'; foot.querySelector('span').textContent = 'ورود به مرکز تحلیل'; }
    hubCard.addEventListener('click', e => { e.stopImmediatePropagation(); openAnalysisHub(); }, true);
  }
  const sideBtn = document.getElementById('navHub-analysis');
  if (sideBtn) {
    const chip = sideBtn.querySelector('.chip');
    if (chip) { chip.className = 'chip chip-emerald'; chip.textContent = 'باز'; }
    sideBtn.addEventListener('click', e => { e.stopImmediatePropagation(); openAnalysisHub(); }, true);
  }
})();