/* =====================================================================
   Dari Crypto Academy — Chapter 7: On-Chain Analysis & Whale Tracking
   Modular auto-loaded workspace (10 deep lessons, 4 interactive labs,
   4 alert-decoding mockups, 7 rare detective secrets, 8 missions, 8Q exam).
   Zero emojis — crisp inline SVG vector icons & animated diagrams only.
===================================================================== */
(function () {
  'use strict';

  const CH7_KEYS = {
    lessons: 'crypto_v2_ch7_lessons',
    missions: 'crypto_v2_ch7_missions',
    quizBest: 'crypto_v2_ch7_quiz_best'
  };

  const _toFa = v => (typeof window.toFa === 'function' ? window.toFa(v) : String(v).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]));
  const _toast = msg => (typeof window.toast === 'function' ? window.toast(msg) : console.log(msg));

  // Chapter 7 scoped styles & smooth animations
  const style = document.createElement('style');
  style.textContent = `
    @keyframes ch7Flow {
      from { stroke-dashoffset: 40; }
      to { stroke-dashoffset: 0; }
    }
    @keyframes ch7Float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-4px); }
    }
    .ch7-flow-anim {
      stroke-dasharray: 8 6;
      animation: ch7Flow 1.1s linear infinite;
    }
    .ch7-float { animation: ch7Float 3.4s ease-in-out infinite; }
    .ch7-grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; margin-top: 14px; }
    .ch7-grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 13px; margin-top: 14px; }
    .ch7-card {
      background: var(--bg-subtle);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      padding: 18px 20px;
      line-height: 1.76;
    }
    .ch7-card h4 { font-size: 0.95rem; font-weight: 800; margin-bottom: 6px; }
    .ch7-card ul { padding-right: 18px; color: var(--text-secondary); font-size: 0.85rem; }
    .ch7-card li { margin-bottom: 5px; }
    .ch7-table-wrap {
      overflow-x: auto;
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      background: var(--bg-surface);
      margin: 14px 0 18px;
    }
    .ch7-table {
      width: 100%;
      border-collapse: collapse;
      min-width: 680px;
      font-size: 0.84rem;
    }
    .ch7-table th, .ch7-table td {
      padding: 11px 14px;
      text-align: right;
      border-bottom: 1px solid var(--border);
      vertical-align: top;
    }
    .ch7-table thead th {
      background: var(--bg-subtle);
      color: var(--text-muted);
      font-weight: 800;
      font-size: 0.78rem;
    }
    .ch7-table tbody tr:last-child td { border-bottom: none; }
    .ch7-stage {
      background: var(--bg-surface);
      border: 1px solid var(--border);
      border-radius: 18px;
      padding: 18px;
      margin-top: 12px;
    }
    .ch7-stage svg { width: 100%; height: auto; display: block; }
    .ch7-flow-btns { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; margin-bottom: 12px; }
    .ch7-flow-btn {
      padding: 12px 14px;
      border-radius: 12px;
      border: 1px solid var(--border);
      background: var(--bg-subtle);
      color: var(--text-secondary);
      font-family: inherit;
      font-size: 0.84rem;
      font-weight: 700;
      text-align: right;
      cursor: pointer;
      transition: all 0.16s ease;
    }
    .ch7-flow-btn:hover { border-color: var(--indigo); color: var(--text-primary); }
    .ch7-flow-btn.active {
      background: var(--indigo-soft);
      border-color: var(--indigo);
      color: var(--indigo);
    }
    .ch7-slider { width: 100%; accent-color: var(--indigo); cursor: pointer; }
    .ch7-routine-step {
      display: flex;
      gap: 12px;
      align-items: flex-start;
      padding: 12px 14px;
      border-radius: 12px;
      background: var(--bg-surface);
      border: 1px solid var(--border);
      margin-bottom: 8px;
    }
    .ch7-min-pill {
      padding: 3px 9px;
      border-radius: 999px;
      background: var(--indigo-soft);
      color: var(--indigo);
      font-size: 0.74rem;
      font-weight: 800;
      white-space: nowrap;
      flex-shrink: 0;
    }
    @media (max-width: 740px) {
      .ch7-grid-2, .ch7-grid-3, .ch7-flow-btns { grid-template-columns: 1fr; }
    }
  `;
  document.head.appendChild(style);

  // Extra crisp SVG symbols for Chapter 7
  const svgSprite = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svgSprite.setAttribute('style', 'display:none');
  svgSprite.innerHTML = `
    <symbol id="i-ch7-radar" viewBox="0 0 24 24"><path d="M19.07 4.93A10 10 0 0 0 6.99 3.34"/><path d="M4 6h.01"/><path d="M2.29 9.62A10 10 0 1 0 21.31 8.35"/><path d="M16.24 7.76A6 6 0 1 0 8.23 16.67"/><path d="M12 18h.01"/><path d="M17.99 11.66A6 6 0 0 1 15.77 16.67"/><circle cx="12" cy="12" r="2"/><path d="m13.41 10.59 5.66-5.66"/></symbol>
    <symbol id="i-ch7-gauge" viewBox="0 0 24 24"><path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></symbol>
    <symbol id="i-ch7-flow" viewBox="0 0 24 24"><path d="M21 12H3"/><path d="m15 6 6 6-6 6"/><path d="m9 18-6-6 6-6"/></symbol>
    <symbol id="i-ch7-cluster" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><circle cx="5" cy="7" r="2"/><circle cx="19" cy="7" r="2"/><circle cx="5" cy="17" r="2"/><circle cx="19" cy="17" r="2"/><path d="M9.5 10.5 6.8 8.2M14.5 10.5l2.7-2.3M9.5 13.5l-2.7 2.3M14.5 13.5l2.7 2.3"/></symbol>
    <symbol id="i-ch7-flame" viewBox="0 0 24 24"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></symbol>
  `;
  document.body.prepend(svgSprite);

  const ch7Lessons = [
    { title: 'آن‌چین و ابزارهای رایگان', icon: 'i-ch7-radar' },
    { title: 'جریان صرافی‌ها (In/Out)', icon: 'i-ch7-flow' },
    { title: 'دماسنج چرخه (MVRV/SOPR)', icon: 'i-ch7-gauge' },
    { title: 'Funding و Open Interest', icon: 'i-ch7-flame' },
    { title: 'ردیابی نهنگ و Smart Money', icon: 'i-eye' },
    { title: 'اسکنر حباب (Bubblemaps)', icon: 'i-ch7-cluster' },
    { title: 'TVL و استیبل‌کوین‌ها', icon: 'i-coins' },
    { title: '۷ راز کارآگاهی آن‌چین', icon: 'i-sparkles' },
    { title: '۴ هشدار واقعی و ۸ تمرین', icon: 'i-target' },
    { title: 'آزمون جامع فصل ۷', icon: 'i-award' }
  ];

  let ch7Current = 0;
  let ch7DoneLessons = new Set(JSON.parse(localStorage.getItem(CH7_KEYS.lessons) || '[]'));
  let ch7DoneMissions = new Set(JSON.parse(localStorage.getItem(CH7_KEYS.missions) || '[]'));

  const contentPad = document.querySelector('.content-pad');
  const view = document.createElement('section');
  view.className = 'view';
  view.id = 'viewChapter7';

  view.innerHTML = `
    <div class="chapter-header-card">
      <div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <span class="chip" style="background:var(--indigo-soft);color:var(--indigo)">فصل ۷ از ۱۰ • تحلیل کارآگاهی پیشرفته</span>
          <span class="chip chip-emerald" id="ch7StatusBadge">داده‌های واقعی شبکه</span>
        </div>
        <h1>تحلیل آن‌چین (<span class="ltr mono">On-Chain</span>)، ردیابی نهنگ‌ها و داده‌های مخفی</h1>
      </div>
      <div style="min-width:210px">
        <div style="display:flex;justify-content:space-between;font-size:0.8rem;font-weight:700;margin-bottom:6px">
          <span>پیشرفت فصل هفتم</span>
          <span id="ch7ProgressText">۰٪</span>
        </div>
        <div class="bar-track"><div class="bar-fill" id="ch7ProgressBar" style="width:0%"></div></div>
      </div>
    </div>

    <div class="lesson-tabs-strip" id="ch7TabsStrip"></div>

    <!-- ============================================================
         LESSON 7.1: What is On-Chain + Free Tools Directory
    ============================================================ -->
    <div class="lesson-panel active" data-ch7-panel="0">
      <div class="lesson-head">
        <span class="chip" style="background:var(--indigo-soft);color:var(--indigo)">درس ۱ از ۱۰ • مزیت منحصربه‌فرد کریپتو</span>
        <h2>تحلیل آن‌چین چیست و چرا نهنگ‌ها نمی‌توانند کامل پنهان شوند؟</h2>
        <p>در بازار بورس سنتی هیچ کس نمی‌داند یک میلیاردر همین الان چه می‌خرد. اما در کریپتو، بلاکچین مثل یک <strong>دفتر حساب شیشه‌ای</strong> است — هر حرکت بزرگ، قبل از اینکه در اخبار پخش شود، روی شبکه ثبت می‌شود!</p>
      </div>

      <div class="illustration-box">
        <svg viewBox="0 0 760 175" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="24" y="24" width="214" height="126" rx="18" fill="#fff1f2" stroke="#e11d48" stroke-width="2"/>
          <rect x="44" y="42" width="38" height="38" rx="10" fill="#e11d48"/>
          <path d="M55 61h16M63 53v16" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>
          <text x="150" y="59" text-anchor="middle" font-family="Vazirmatn" font-size="12.5" font-weight="900" fill="#9f1239">بورس سنتی</text>
          <text x="131" y="96" text-anchor="middle" font-family="Vazirmatn" font-size="11" fill="#475569">سفارش‌های بزرگ پنهان است</text>
          <text x="131" y="116" text-anchor="middle" font-family="Vazirmatn" font-size="11" fill="#64748b">گزارش‌ها ماه‌ها دیر می‌آیند</text>

          <path d="M238 87H284" stroke="#64748b" stroke-width="2.5" stroke-dasharray="5 4"/>

          <rect x="284" y="18" width="452" height="138" rx="20" fill="#eef2ff" stroke="#4f46e5" stroke-width="2.5"/>
          <text x="510" y="48" text-anchor="middle" font-family="Vazirmatn" font-size="14" font-weight="900" fill="#312e81">بلاکچین (تحلیل آن‌چین — زنده و شفاف!)</text>
          <rect x="308" y="66" width="126" height="66" rx="12" fill="#fff" stroke="#c7d2fe"/>
          <text x="371" y="95" text-anchor="middle" font-family="Vazirmatn" font-size="11.5" font-weight="800" fill="#4f46e5">جریان صرافی‌ها</text>
          <text x="371" y="114" text-anchor="middle" font-family="Vazirmatn" font-size="9.8" fill="#64748b">ورود/خروج BTC و USDT</text>

          <rect x="448" y="66" width="126" height="66" rx="12" fill="#fff" stroke="#c7d2fe"/>
          <text x="511" y="95" text-anchor="middle" font-family="Vazirmatn" font-size="11.5" font-weight="800" fill="#059669">سلامت و ارزش</text>
          <text x="511" y="114" text-anchor="middle" font-family="Vazirmatn" font-size="9.8" fill="#64748b">MVRV • SOPR • NUPL</text>

          <rect x="588" y="66" width="126" height="66" rx="12" fill="#fff" stroke="#c7d2fe"/>
          <text x="651" y="95" text-anchor="middle" font-family="Vazirmatn" font-size="11.5" font-weight="800" fill="#d97706">ردیابی نهنگ</text>
          <text x="651" y="114" text-anchor="middle" font-family="Vazirmatn" font-size="9.8" fill="#64748b">Arkham • Bubblemaps</text>
        </svg>
      </div>

      <h3 style="font-size:1.05rem;font-weight:800;margin-bottom:8px">بهترین ابزارهای رایگان حرفه‌ای‌ها (همین الان بوکمارک کنید):</h3>
      <div class="ch7-table-wrap">
        <table class="ch7-table">
          <thead>
            <tr><th>نام ابزار (وب‌سایت رسمی)</th><th>کاربرد اصلی</th><th>هزینه</th></tr>
          </thead>
          <tbody>
            <tr><td><strong class="ltr mono">defillama.com</strong></td><td>بررسی واقعی TVL، حجم DEXها، کارمزد پروتکل‌ها و ورود/خروج استیبل‌کوین‌ها</td><td><span class="chip chip-emerald">۱۰۰٪ رایگان</span></td></tr>
            <tr><td><strong class="ltr mono">coinglass.com</strong></td><td>داده زنده Funding Rate، Open Interest، نسبت Long/Short و نقشه لیکوییدیشن</td><td><span class="chip chip-emerald">بسیار کامل رایگان</span></td></tr>
            <tr><td><strong class="ltr mono">intel.arkm.com</strong> (Arkham)</td><td>شناختن هویت کیف پول‌های نهنگ‌ها، صندوق‌های ETF، دولت‌ها و صرافی‌ها</td><td><span class="chip chip-emerald">رایگان</span></td></tr>
            <tr><td><strong class="ltr mono">bubblemaps.io</strong></td><td>تشخیص تصویری حباب‌ها و کلاسترهای پنهان نهنگ‌ها در آلت‌کوین‌ها</td><td><span class="chip chip-emerald">رایگان</span></td></tr>
            <tr><td><strong class="ltr mono">dexscreener.com</strong></td><td>بررسی زنده توکن‌های جدید، نقدینگی قفل‌شده، حجم و معاملات نهنگ‌ها</td><td><span class="chip chip-emerald">رایگان</span></td></tr>
            <tr><td><strong class="ltr mono">tokenomist.ai</strong></td><td>تقویم آزادسازی توکن‌ها (Token Unlocks) برای جلوگیری از خرید قبل از دامپ!</td><td><span class="chip chip-blue">نسخه رایگان کافی</span></td></tr>
            <tr><td><strong class="ltr mono">cryptoquant.com</strong></td><td>نمودارهای Exchange Reserves، MVRV، SOPR و رفتار ماینرها</td><td><span class="chip chip-blue">نسخه رایگان کافی</span></td></tr>
          </tbody>
        </table>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 7.2: Exchange Inflow / Outflow Interactive Lab #1
    ============================================================ -->
    <div class="lesson-panel" data-ch7-panel="1">
      <div class="lesson-head">
        <span class="chip chip-emerald">درس ۲ از ۱۰ • آزمایشگاه زنده #۱</span>
        <h2>جریان ورودی و خروجی صرافی‌ها (<span class="ltr mono">Exchange Inflow / Outflow</span>)</h2>
        <p>قانون ساده منطقی: مردم معمولاً <strong>برای فروش</strong> بیت‌کوین را به صرافی می‌فرستند، و <strong>برای نگهداری بلندمدت</strong> آن را از صرافی به کیف پول سرد بیرون می‌برند! روی هر ۴ سناریو بزنید.</p>
      </div>

      <div class="ch7-flow-btns" id="ch7FlowBtns">
        <button class="ch7-flow-btn active" data-flow="btcIn">۱. ورود سنگین BTC به صرافی (Heavy Inflow)</button>
        <button class="ch7-flow-btn" data-flow="btcOut">۲. خروج سنگین BTC از صرافی (Heavy Outflow)</button>
        <button class="ch7-flow-btn" data-flow="usdtIn">۳. ورود سنگین USDT/USDC به صرافی</button>
        <button class="ch7-flow-btn" data-flow="bothOut">۴. خروج همزمان BTC و USDT از صرافی</button>
      </div>

      <div class="ch7-stage" id="ch7FlowStage"></div>
      <div class="ch7-card" id="ch7FlowExplain" style="margin-top:14px"></div>

      <div class="callout amber">
        <svg class="icon" style="color:var(--amber);margin-top:2px"><use href="#i-alert"></use></svg>
        <div>
          <h4>نکته طلایی: هیچ‌وقت روی یک هشدار تک معامله نکنید!</h4>
          <p>گاهی یک صرافی بزرگ صرفاً بین کیف پول گرم و سرد داخلی خودش جابه‌جایی دارد یا یک نهنگ BTC را برای وثیقه وارد می‌کند. همیشه <strong>روند چندروزه (Moving Average)</strong> را ببینید، نه یک پیام لحظه‌ای در توییتر!</p>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 7.3: Valuation Metrics (MVRV, SOPR, NUPL) + Gauge Lab #2
    ============================================================ -->
    <div class="lesson-panel" data-ch7-panel="2">
      <div class="lesson-head">
        <span class="chip chip-emerald">درس ۳ از ۱۰ • آزمایشگاه زنده #۲</span>
        <h2>شاخص‌های کلان ارزش‌گذاری (<span class="ltr mono">MVRV</span>، <span class="ltr mono">SOPR</span>، <span class="ltr mono">NUPL</span>) + دماسنج چرخه</h2>
        <p>این ۳ شاخص به شما می‌گویند آیا الان در <strong>کف تاریخی ترس</strong> هستیم یا در <strong>قله حباب و طمع</strong>!</p>
      </div>

      <div class="ch7-grid-3" style="margin-bottom:18px">
        <div class="ch7-card">
          <h4 class="ltr mono" style="color:var(--blue)">MVRV Z-Score</h4>
          <p style="font-size:0.84rem;color:var(--text-secondary)">مقایسه «قیمت فعلی بازار» با «میانگین قیمتی که کل شبکه واقعاً برای خرید پرداخت کرده». عدد نزدیک صفر یا منفی = زیر ارزش واقعی؛ عدد بسیار بالا = منطقه حباب و خروج!</p>
        </div>
        <div class="ch7-card">
          <h4 class="ltr mono" style="color:var(--emerald)">SOPR</h4>
          <p style="font-size:0.84rem;color:var(--text-secondary)">آیا فروشندگان امروز در <strong>سود</strong> می‌فروشند (بالای ۱) یا در <strong>ضرر</strong> (زیر ۱)؟ در کف‌های بازار نزولی، SOPR مدت‌ها زیر ۱ می‌ماند (تسلیم فروشندگان).</p>
        </div>
        <div class="ch7-card">
          <h4 class="ltr mono" style="color:var(--indigo)">NUPL</h4>
          <p style="font-size:0.84rem;color:var(--text-secondary)">میزان کل سود/ضرر تحقق‌نیافته شبکه: از <strong>Capitulation (قرمز — فرصت)</strong> تا <strong>Euphoria (آبی/طمع شدید — هشدار سقف)</strong>.</p>
        </div>
      </div>

      <div class="sub-card" style="background:var(--bg-surface)">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px">
          <label for="ch7CycleSlider" style="font-weight:800;font-size:0.92rem">دمای چرخه آن‌چین را جابه‌جا کنید:</label>
          <span class="chip chip-blue mono" id="ch7CycleVal">42 / 100</span>
        </div>
        <input type="range" id="ch7CycleSlider" class="ch7-slider" min="0" max="100" value="42" />
        <div class="ch7-grid-2" style="align-items:center">
          <div class="ch7-stage" style="margin-top:10px;display:flex;justify-content:center">
            <svg id="ch7GaugeSvg" viewBox="0 0 320 185" style="max-width:300px"></svg>
          </div>
          <div class="ch7-card" id="ch7CycleDesc" style="margin-top:10px"></div>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 7.4: Derivatives (Funding Rate, OI, Liquidation) Lab #3
    ============================================================ -->
    <div class="lesson-panel" data-ch7-panel="3">
      <div class="lesson-head">
        <span class="chip chip-amber">درس ۴ از ۱۰ • آزمایشگاه زنده #۳ (بسیار قدرتمند!)</span>
        <h2>راز داده‌های مشتقات: <span class="ltr mono">Funding Rate</span>، <span class="ltr mono">Open Interest</span> و شکار لیکوییدیشن‌ها</h2>
        <p>در بازار کریپتو بخش بزرگی از نوسان‌های ناگهانی ۱۰٪، به خاطر خبر نیست — بلکه نتیجه پاکسازی <strong>اهرم‌داران طمع‌کار</strong> است! ترکیب این ۳ داده را در رمزگشای پایین امتحان کنید.</p>
      </div>

      <div class="sub-card" style="background:var(--bg-surface)">
        <h3 style="margin-bottom:12px">رمزگشای هوشمند ترکیب Price + Open Interest + Funding Rate</h3>
        <div class="ch7-grid-3" style="margin-top:0">
          <div class="field">
            <label for="ch7DerPrice">حرکت قیمت (Price)</label>
            <select id="ch7DerPrice" class="input">
              <option value="up" selected>در حال رشد (صعودی)</option>
              <option value="down">در حال ریزش (نزولی)</option>
              <option value="flat">درجا / رنج فشرده</option>
            </select>
          </div>
          <div class="field">
            <label for="ch7DerOI">قراردادهای باز (<span class="ltr mono">Open Interest</span>)</label>
            <select id="ch7DerOI" class="input">
              <option value="up" selected>در حال افزایش شدید</option>
              <option value="down">در حال کاهش (بسته شدن پوزیشن‌ها)</option>
            </select>
          </div>
          <div class="field">
            <label for="ch7DerFund">نرخ تأمین مالی (<span class="ltr mono">Funding Rate</span>)</label>
            <select id="ch7DerFund" class="input">
              <option value="pos" selected>مثبت شدید (+0.05% به بالا — هجوم Long)</option>
              <option value="neutral">خنثی / متعادل (حدود +0.01%)</option>
              <option value="neg">منفی (هجوم Short)</option>
            </select>
          </div>
        </div>

        <div id="ch7DerResult" style="margin-top:16px"></div>
      </div>

      <div class="ch7-grid-2" style="margin-top:16px">
        <div class="ch7-card">
          <h4>لیکوییدیشن هیت‌مپ (<span class="ltr mono">Liquidation Heatmap</span>) چیست؟</h4>
          <p style="font-size:0.85rem;color:var(--text-secondary)">در سایت <span class="ltr mono">coinglass.com</span>، نواحی زرد پررنگ نشان می‌دهد میلیون‌ها دالر سفارش لیکوییدیشن کجا جمع شده‌اند. قیمت اغلب مثل آهنربا به سمت آن نواحی کشیده می‌شود تا آن‌ها را جمع کند!</p>
        </div>
        <div class="ch7-card">
          <h4>چطور از <span class="ltr mono">Funding Rate</span> مثل یک حرفه‌ای استفاده کنیم؟</h4>
          <p style="font-size:0.85rem;color:var(--text-secondary)">وقتی Funding Rate برای چند روز متوالی بیش از حد مثبت شود، معامله‌گران لانگ برای نگه داشتن پوزیشن پول سنگینی می‌دهند — یک جرقه کوچک نزولی می‌تواند موجی از فروش اجباری (Long Squeeze) راه بیندازد!</p>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 7.5: Tracking Smart Money Without Blind Copying
    ============================================================ -->
    <div class="lesson-panel" data-ch7-panel="4">
      <div class="lesson-head">
        <span class="chip chip-blue">درس ۵ از ۱۰ • هنر ردیابی نهنگ‌ها</span>
        <h2>ردیابی کیف پول‌های هوشمند (<span class="ltr mono">Smart Money</span>) بدون افتادن در تله کپی‌ترید!</h2>
        <p>فقط به خاطر اینکه یک کیف پول ۱۰۰ میلیون دالر دارد، به این معنی نیست که خریدهایش را کورکورانه کپی کنید! از این فیلتر ۳ مرحله‌ای استفاده کنید:</p>
      </div>

      <div class="ch7-grid-3">
        <div class="ch7-card" style="border-color:var(--emerald-border)">
          <span class="chip chip-emerald" style="margin-bottom:8px">فیلتر ۱</span>
          <h4>ثبات سود در چند ارز مختلف</h4>
          <p style="font-size:0.84rem;color:var(--text-secondary)">کسی که فقط روی یک میم‌کوین شانسی پولدار شده، قمارباز است نه Smart Money! دنبال کیف پولی باشید که در حداقل ۴-۵ پروژه مختلف سود واقعی و تکرارپذیر ساخته است.</p>
        </div>
        <div class="ch7-card" style="border-color:var(--blue-border)">
          <span class="chip chip-blue" style="margin-bottom:8px">فیلتر ۲</span>
          <h4>سود واقعی (<span class="ltr mono">Realized Profit</span>)</h4>
          <p style="font-size:0.84rem;color:var(--text-secondary)">سود روی کاغذ در یک توکن بی‌نقدینگی واقعی نیست! بررسی کنید آیا این کیف پول توانسته سود را به USDT، ETH یا BTC تبدیل و برداشت کند.</p>
        </div>
        <div class="ch7-card" style="border-color:var(--amber-border)">
          <span class="chip chip-amber" style="margin-bottom:8px">فیلتر ۳</span>
          <h4>ورود زودتر از هیجان توییتر</h4>
          <p style="font-size:0.84rem;color:var(--text-secondary)">کیف پول هوشمند زمانی که حجم کم است و هیچ کس درباره پروژه حرف نمی‌زند آرام‌آرام جمع می‌کند — نه وقتی همه کانال‌ها فریاد می‌زنند!</p>
        </div>
      </div>

      <div class="callout rose">
        <svg class="icon" style="color:var(--rose);margin-top:2px"><use href="#i-shield-alert"></use></svg>
        <div>
          <h4>تله مخفی «کیف پول طعمه اینفلوئنسرها»!</h4>
          <p>برخی چهره‌های معروف عمداً با کیف پول عمومی و شناخته‌شده خود یک ارز کوچک می‌خرند تا هزاران دنبال‌کننده آن را کپی کنند و قیمت بالا برود — در همان لحظه، از یک <strong>کیف پول دوم مخفی</strong> تمام موجودی را روی سر دنبال‌کنندگانشان می‌فروشند! همیشه با تایید چارت و مدیریت ریسک وارد شوید.</p>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 7.6: Bubblemaps Insider Cluster Lab #4 + Token Unlocks
    ============================================================ -->
    <div class="lesson-panel" data-ch7-panel="5">
      <div class="lesson-head">
        <span class="chip chip-rose">درس ۶ از ۱۰ • آزمایشگاه زنده #۴ (اسکنر ضدراگ‌پول!)</span>
        <h2>کشف تمرکز پنهان توکن با <span class="ltr mono">Bubblemaps</span> + تقویم <span class="ltr mono">Token Unlocks</span></h2>
        <p>یک پروژه ممکن است در ظاهر ۱,۰۰۰ هولدر داشته باشد، ولی در واقعیت ۵۰٪ کل توکن‌ها دست یک نفر باشد که آن را بین ۶ کیف پول پخش کرده! دو چارت پایین را مقایسه کنید.</p>
      </div>

      <div class="segmented" id="ch7BubTabs">
        <button class="seg-btn active" data-bub="healthy">پروژه سالم و غیرمتمرکز</button>
        <button class="seg-btn" data-bub="cluster">تله کلاستر مخفی نهنگ‌ها (Rug Cluster!)</button>
      </div>

      <div class="ch7-stage" id="ch7BubStage"></div>
      <div class="ch7-card" id="ch7BubExplain" style="margin-top:14px"></div>

      <div class="callout amber">
        <svg class="icon" style="color:var(--amber);margin-top:2px"><use href="#i-clock"></use></svg>
        <div>
          <h4>فراموش نکنید: آزادسازی توکن (<span class="ltr mono">Token Unlock</span>) در <span class="ltr mono">tokenomist.ai</span></h4>
          <p>قبل از خرید هر آلت‌کوین، حتماً چک کنید آیا ماه آینده ۱۰٪ یا ۲۰٪ از کل عرضه برای سرمایه‌گذاران اولیه (<span class="ltr mono">VCs</span>) آزاد می‌شود یا خیر! بسیاری از ارزها درست قبل و بعد از Cliff Unlock سنگین دچار ریزش شدید می‌شوند.</p>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 7.7: TVL, Stablecoins & Real Adoption vs Hype
    ============================================================ -->
    <div class="lesson-panel" data-ch7-panel="6">
      <div class="lesson-head">
        <span class="chip chip-emerald">درس ۷ از ۱۰ • تحلیل بنیادی آن‌چین</span>
        <h2><span class="ltr mono">TVL</span>، استیبل‌کوین‌ها و تشخیص رشد واقعی از هایپ تبلیغاتی</h2>
        <p>تبلیغات پولی ممکن است قیمت را چند روز بالا ببرد، اما <strong>ارزش کل قفل‌شده (<span class="ltr mono">TVL</span>)</strong> و <strong>جریان استیبل‌کوین‌ها</strong> نشان می‌دهد آیا پول واقعی وارد اکوسیستم می‌شود یا خیر!</p>
      </div>

      <div class="ch7-table-wrap">
        <table class="ch7-table">
          <thead>
            <tr><th>وضعیت در DeFiLlama</th><th>تفسیر واقعی</th><th>واکنش هوشمند</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>قیمت ↑ و TVL ↑</strong></td>
              <td class="text-good">رشد واقعی و ورود نقدینگی تازه به شبکه</td>
              <td>روند بنیادی سالم است — مناسب بررسی برای خرید روی پولبک.</td>
            </tr>
            <tr>
              <td><strong>قیمت ↑ ولی TVL ↓</strong></td>
              <td class="text-bad">قیمت با هیجان بالا رفته اما پول واقعی در حال خروج است!</td>
              <td>هشدار شدید! از خرید FOMO خودداری کنید.</td>
            </tr>
            <tr>
              <td><strong>قیمت رنج ولی TVL و درآمد کارمزد ↑</strong></td>
              <td class="text-good">جمع‌آوری آرام و رشد محصول قبل از توجه عموم!</td>
              <td>یکی از بهترین نشانه‌ها برای تحقیق عمیق و انباشت پله‌ای.</td>
            </tr>
            <tr>
              <td><strong>افزایش عرضه کل استیبل‌کوین‌ها</strong></td>
              <td>افزایش سوخت و نقدینگی کل بازار کریپتو در هفته‌های آینده</td>
              <td>نشانه کلان مثبت برای روند میان‌مدت (نه الزاماً پامپ ۵ دقیقه‌ای!).</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="ch7-card">
        <h4>تفاوت <span class="ltr mono">Market Cap</span> و <span class="ltr mono">FDV</span> (ارزش کاملاً رقیق‌شده) — فوق‌العاده مهم!</h4>
        <p style="font-size:0.86rem;color:var(--text-secondary)">
          فرض کنید یک پروژه جدید فقط ۱۰٪ توکن‌هایش آزاد است و مارکت‌کپش ۲۰۰ میلیون دالر نشان می‌دهد. اما <strong><span class="ltr mono">FDV</span> (اگر ۱۰۰٪ توکن‌ها آزاد شوند) ۲ میلیارد دالر است!</strong> یعنی در ماه‌های آینده حجم عظیمی تورم و فشار فروش وارد بازار خواهد شد. همیشه نسبت <span class="ltr mono">Circulating Supply / Total Supply</span> را چک کنید!
        </p>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 7.8: 7 Rare On-Chain Detective Secrets
    ============================================================ -->
    <div class="lesson-panel" data-ch7-panel="7">
      <div class="lesson-head">
        <span class="chip chip-amber">درس ۸ از ۱۰ • بخش طلایی فصل هفتم</span>
        <h2>۷ راز کارآگاهی آن‌چین + روتین روزانه ۵ دقیقه‌ای رایگان</h2>
        <p>این بخش را مثل یک چک‌لیست دائمی کنار دستتان نگه دارید.</p>
      </div>

      <div id="ch7SecretsWrap" style="margin-bottom:24px"></div>

      <div class="ch7-card" style="background:var(--bg-surface);border-color:var(--indigo)">
        <h4 style="color:var(--indigo);margin-bottom:12px">روتین ۵ دقیقه‌ای روزانه حرفه‌ای‌ها (۱۰۰٪ رایگان):</h4>
        <div class="ch7-routine-step"><span class="ch7-min-pill">دقیقه ۱</span><div style="font-size:0.86rem">باز کردن <strong>defillama.com</strong>: آیا استیبل‌کوین کل بازار و TVL امروز مثبت است یا در حال خروج؟</div></div>
        <div class="ch7-routine-step"><span class="ch7-min-pill">دقیقه ۲</span><div style="font-size:0.86rem">باز کردن <strong>coinglass.com</strong>: چک کردن Funding Rate و Open Interest بیت‌کوین — آیا اهرم بیش از حد داغ شده؟</div></div>
        <div class="ch7-routine-step"><span class="ch7-min-pill">دقیقه ۳</span><div style="font-size:0.86rem">نگاه سریع به <strong>arkm.com</strong> یا فید معتبر آن‌چین: آیا حرکت غیرعادی به سمت صرافی‌ها ثبت شده؟</div></div>
        <div class="ch7-routine-step"><span class="ch7-min-pill">دقیقه ۴</span><div style="font-size:0.86rem">اگر قصد خرید آلت‌کوین جدید دارید: چک سریع <strong>bubblemaps.io</strong> و <strong>tokenomist.ai</strong> (آیا Unlock نزدیک است؟).</div></div>
        <div class="ch7-routine-step"><span class="ch7-min-pill">دقیقه ۵</span><div style="font-size:0.86rem">بازگشت به <strong>TradingView</strong>: تایید نهایی همه داده‌ها روی ساختار قیمت و مدیریت ریسک ۱٪!</div></div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 7.9: 4 Whale Alert Scenarios + 8 Action Missions
    ============================================================ -->
    <div class="lesson-panel" data-ch7-panel="8">
      <div class="lesson-head">
        <span class="chip chip-rose">درس ۹ از ۱۰ • چالش و مأموریت عملی</span>
        <h2>بخش اول: ۴ هشدار آن‌چین واقعی (تحلیل درست کدام است؟)</h2>
        <p>اگر این پیام‌ها را در تلگرام یا X (توییتر) دیدید، چه نتیجه‌ای می‌گیرید؟</p>
      </div>

      <div style="margin-bottom:12px">
        <span class="chip chip-emerald" id="ch7AlertScore">امتیاز شما: ۰ از ۴</span>
      </div>
      <div class="ch7-grid-2" id="ch7AlertsGrid" style="margin-bottom:28px"></div>

      <div style="padding-top:20px;border-top:1px solid var(--border)">
        <h3 style="font-size:1.15rem;font-weight:900;margin-bottom:6px">بخش دوم: ۸ مأموریت عملی فصل هفتم</h3>
        <div style="margin-bottom:14px">
          <div style="display:flex;justify-content:space-between;font-size:0.82rem;font-weight:700;margin-bottom:6px">
            <span>پیشرفت مأموریت‌ها</span>
            <span id="ch7MissionPct">۰٪</span>
          </div>
          <div class="bar-track" style="height:10px"><div class="bar-fill" id="ch7MissionBar" style="width:0%"></div></div>
        </div>
        <div style="display:flex;flex-direction:column;gap:9px" id="ch7MissionsList"></div>

        <div class="cert-banner" id="ch7MissionBanner">
          <div style="display:flex;align-items:center;gap:16px">
            <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
              <circle cx="32" cy="28" r="22" fill="#4f46e5"/>
              <path d="M22 28l7 7 13-13" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M22 46l-4 14 14-7 14 7-4-14" fill="#059669"/>
            </svg>
            <div>
              <h3 style="font-size:1.06rem;font-weight:900">آفرین! تمام ۸ مأموریت آن‌چین فصل ۷ تکمیل شد</h3>
              <p style="font-size:0.85rem;color:var(--text-secondary)">حالا می‌توانید پشت پرده بازار را مثل نهنگ‌ها بخوانید!</p>
            </div>
          </div>
          <button class="btn btn-primary btn-sm" id="ch7GoQuizBtn">رفتن به آزمون نهایی</button>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 7.10: Comprehensive 8-Question Quiz
    ============================================================ -->
    <div class="lesson-panel" data-ch7-panel="9">
      <div class="lesson-head">
        <span class="chip" style="background:var(--indigo-soft);color:var(--indigo)">درس ۱۰ از ۱۰ • آزمون نهایی فصل هفتم</span>
        <h2>آزمون جامع تحلیل آن‌چین و ردیابی نهنگ‌ها (۸ سوال)</h2>
        <p>هدف قبولی حداقل ۸۰٪ (۷ پاسخ درست از ۸ سوال) است.</p>
      </div>

      <div id="ch7QuizWrap"></div>

      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px">
        <button class="btn btn-primary" id="ch7GradeQuiz"><svg class="icon icon-sm"><use href="#i-check-circle"></use></svg>بررسی پاسخ‌ها و دیدن نمره</button>
        <button class="btn btn-secondary" id="ch7ResetQuiz"><svg class="icon icon-sm"><use href="#i-refresh"></use></svg>شروع مجدد</button>
      </div>

      <div class="cert-banner" id="ch7QuizBanner">
        <div>
          <h3 id="ch7QuizTitle" style="font-size:1.1rem;font-weight:900"></h3>
          <p id="ch7QuizDesc" style="font-size:0.87rem;color:var(--text-secondary)"></p>
        </div>
        <div style="font-size:2rem;font-weight:900;color:var(--emerald)" id="ch7QuizPct"></div>
      </div>

      <div class="lesson-footer"></div>
    </div>
  `;

  contentPad.appendChild(view);

  /* =====================================================================
     Navigation Integration
  ===================================================================== */
  function updateCh7Progress() {
    const pct = Math.round((ch7DoneLessons.size / ch7Lessons.length) * 100);
    document.getElementById('ch7ProgressText').textContent = _toFa(pct) + '٪';
    document.getElementById('ch7ProgressBar').style.width = pct + '%';
    document.getElementById('ch7StatusBadge').textContent = pct === 100 ? 'تکمیل شده' : pct > 0 ? 'در حال یادگیری' : 'داده‌های واقعی شبکه';
    if (view.classList.contains('active')) {
      const sideTitle = document.querySelector('.side-progress-top span:first-child');
      const sidePct = document.getElementById('sideProgressPct');
      const sideBar = document.getElementById('sideProgressBar');
      if (sideTitle) sideTitle.textContent = 'پیشرفت فصل هفتم';
      if (sidePct) sidePct.textContent = _toFa(pct) + '٪';
      if (sideBar) sideBar.style.width = pct + '%';
    }
  }

  function renderCh7Tabs() {
    document.getElementById('ch7TabsStrip').innerHTML = ch7Lessons.map((l, i) => `
      <button class="lesson-pill ${i === ch7Current ? 'active' : ''} ${ch7DoneLessons.has(i) ? 'done' : ''}" data-ch7-tab="${i}">
        <svg class="icon icon-sm" style="width:15px;height:15px"><use href="#${ch7DoneLessons.has(i) && i !== ch7Current ? 'i-check-circle' : l.icon}"></use></svg>
        <span>${_toFa(i + 1)}. ${l.title}</span>
      </button>
    `).join('');
    view.querySelectorAll('[data-ch7-tab]').forEach(b => b.addEventListener('click', () => setCh7Lesson(Number(b.dataset.ch7Tab))));
  }

  function renderCh7SidebarLessons() {
    const nav = document.getElementById('sideLessonsNav');
    const title = document.querySelector('#sideLessonsGroup .side-group-title');
    if (title) title.textContent = 'درس‌های فصل هفتم';
    if (!nav) return;
    nav.innerHTML = ch7Lessons.map((l, i) => `
      <button class="side-item ${i === ch7Current ? 'active' : ''}" data-ch7-side="${i}">
        <span class="side-item-left">
          <span class="side-check ${ch7DoneLessons.has(i) ? 'done' : ''}">
            <svg class="icon" style="width:11px;height:11px;stroke-width:3"><use href="#i-check"></use></svg>
          </span>
          <span class="side-item-text">${_toFa(i + 1)}. ${l.title}</span>
        </span>
      </button>
    `).join('');
    nav.querySelectorAll('[data-ch7-side]').forEach(b => b.addEventListener('click', () => openChapter7(Number(b.dataset.ch7Side))));
  }

  function renderCh7Footers() {
    view.querySelectorAll('.lesson-panel').forEach((panel, i) => {
      const footer = panel.querySelector('.lesson-footer');
      const isLast = i === ch7Lessons.length - 1;
      footer.innerHTML = `
        <div>
          ${i > 0
            ? `<button class="btn btn-secondary btn-sm" data-ch7-prev="${i - 1}"><svg class="icon icon-sm"><use href="#i-arrow-right"></use></svg>درس قبلی</button>`
            : `<button class="btn btn-secondary btn-sm" data-ch7-home="1"><svg class="icon icon-sm"><use href="#i-home"></use></svg>بازگشت به داشبورد</button>`
          }
        </div>
        <div>
          ${isLast
            ? `<button class="btn btn-emerald btn-sm" data-ch7-finish="1"><svg class="icon icon-sm"><use href="#i-check-circle"></use></svg>تکمیل فصل هفتم و بازگشت به داشبورد</button>`
            : `<button class="btn btn-primary btn-sm" data-ch7-next="${i}">تکمیل و درس بعدی<svg class="icon icon-sm"><use href="#i-arrow-left"></use></svg></button>`
          }
        </div>
      `;
    });
    view.querySelectorAll('[data-ch7-prev]').forEach(b => b.addEventListener('click', () => setCh7Lesson(Number(b.dataset.ch7Prev))));
    view.querySelectorAll('[data-ch7-home]').forEach(b => b.addEventListener('click', () => window.openDashboard()));
    view.querySelectorAll('[data-ch7-next]').forEach(b => b.addEventListener('click', () => {
      const i = Number(b.dataset.ch7Next);
      ch7DoneLessons.add(i);
      localStorage.setItem(CH7_KEYS.lessons, JSON.stringify([...ch7DoneLessons]));
      updateCh7Progress();
      setCh7Lesson(i + 1);
      _toast(`درس «${ch7Lessons[i].title}» تکمیل شد`);
    }));
    view.querySelectorAll('[data-ch7-finish]').forEach(b => b.addEventListener('click', () => {
      ch7DoneLessons.add(ch7Lessons.length - 1);
      localStorage.setItem(CH7_KEYS.lessons, JSON.stringify([...ch7DoneLessons]));
      updateCh7Progress();
      window.openDashboard();
      _toast('تبریک! تمام ۱۰ درس فصل هفتم تکمیل شد');
    }));
  }

  function setCh7Lesson(idx) {
    ch7Current = Math.max(0, Math.min(ch7Lessons.length - 1, idx));
    view.querySelectorAll('.lesson-panel').forEach((p, i) => p.classList.toggle('active', i === ch7Current));
    const bc = document.getElementById('breadcrumbs');
    if (bc) {
      bc.innerHTML = `<button id="ch7CrumbHome">داشبورد</button><span>/</span><span>فصل ۷</span><span>/</span><strong>${ch7Lessons[ch7Current].title}</strong>`;
      document.getElementById('ch7CrumbHome').addEventListener('click', () => window.openDashboard());
    }
    renderCh7Tabs();
    renderCh7SidebarLessons();
    renderCh7Footers();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openChapter7(lessonIdx = ch7Current) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.querySelectorAll('.sidebar .side-item').forEach(b => b.classList.remove('active'));
    view.classList.add('active');
    document.getElementById('navChapter7')?.classList.add('active');
    const backBtn = document.getElementById('btnBackDashTop');
    if (backBtn) backBtn.style.display = 'inline-flex';
    setCh7Lesson(lessonIdx);
    updateCh7Progress();
    document.getElementById('sidebar')?.classList.remove('open');
    document.getElementById('sidebarBackdrop')?.classList.remove('open');
  }

  if (typeof window.registerChapter === 'function') window.registerChapter(7, openChapter7);
  else window.openChapter7 = openChapter7;

  /* =====================================================================
     LAB #1: Exchange Flow Animated SVG Lab
  ===================================================================== */
  const flowData = {
    btcIn: {
      col: '#e11d48', badge: 'chip-rose', verdict: 'هشدار فشار فروش (Bearish Signal)',
      left: 'کیف پول نهنگ‌ها', right: 'صرافی‌ها (Binance / Coinbase)', label: '5,200 BTC  ->  ورود به صرافی',
      dir: 'M245 78 H485',
      text: 'وقتی حجم بزرگی بیت‌کوین طی چند ساعت وارد صرافی می‌شود، اغلب برای فروش یا وثیقه‌گذاری است. احتمال افزایش نوسان و اصلاح قیمتی بالا می‌رود.'
    },
    btcOut: {
      col: '#059669', badge: 'chip-emerald', verdict: 'انباشت و نگهداری سرد (Bullish Signal)',
      left: 'کیف پول سرد شخصی', right: 'صرافی‌ها', label: 'خروج از صرافی  <-  6,800 BTC',
      dir: 'M485 78 H245',
      text: 'کاهش مداوم موجودی بیت‌کوین در صرافی‌ها (Exchange Reserve) عرضه آماده فروش را کم می‌کند — در صورت وجود تقاضا، فشار صعودی قوی ایجاد می‌شود.'
    },
    usdtIn: {
      col: '#2563eb', badge: 'chip-blue', verdict: 'سوخت تازه خرید (Dry Powder / Bullish)',
      left: 'خزانه / بازار', right: 'صرافی‌ها', label: '240M USDT  ->  ورود نقدینگی',
      dir: 'M245 78 H485',
      text: 'ورود سنگین استیبل‌کوین به صرافی‌ها یعنی سرمایه‌گذاران دالر آماده کرده‌اند تا در اصلاح‌ها یا شکست مقاومت خرید انجام دهند!'
    },
    bothOut: {
      col: '#d97706', badge: 'chip-amber', verdict: 'کاهش نقدینگی و ریسک‌گریزی (احتیاط)',
      left: 'خروج به خارج بازار', right: 'صرافی‌ها', label: 'خروج همزمان BTC و USDT',
      dir: 'M485 78 H245',
      text: 'وقتی هم ارز و هم استیبل‌کوین از صرافی‌ها خارج می‌شوند، حجم نقدینگی کوتاه‌مدت کم می‌شود و بازار معمولاً وارد فاز بی‌حوصله یا نزولی آرام می‌گردد.'
    }
  };
  function renderFlow(k) {
    const f = flowData[k];
    document.getElementById('ch7FlowStage').innerHTML = `
      <svg viewBox="0 0 730 155" fill="none">
        <rect x="28" y="34" width="212" height="88" rx="18" fill="var(--bg-subtle)" stroke="${f.col}" stroke-width="2.2"/>
        <text x="134" y="74" text-anchor="middle" font-family="Vazirmatn" font-size="13" font-weight="800" fill="var(--text-primary)">${f.left}</text>
        <text x="134" y="96" text-anchor="middle" font-family="Vazirmatn" font-size="10.5" fill="var(--text-muted)">Self-Custody / Market</text>

        <path class="ch7-flow-anim" d="${f.dir}" stroke="${f.col}" stroke-width="5" stroke-linecap="round"/>
        <rect x="268" y="34" width="194" height="28" rx="14" fill="${f.col}"/>
        <text x="365" y="52" text-anchor="middle" font-family="JetBrains Mono" font-size="10.5" font-weight="700" fill="#fff">${f.label}</text>

        <rect x="490" y="34" width="212" height="88" rx="18" fill="var(--bg-subtle)" stroke="var(--border-strong)" stroke-width="2.2"/>
        <text x="596" y="74" text-anchor="middle" font-family="Vazirmatn" font-size="13" font-weight="800" fill="var(--text-primary)">${f.right}</text>
        <text x="596" y="96" text-anchor="middle" font-family="Vazirmatn" font-size="10.5" fill="var(--text-muted)">Spot / Derivatives Liquidity</text>
      </svg>
    `;
    document.getElementById('ch7FlowExplain').innerHTML = `
      <span class="chip ${f.badge}" style="margin-bottom:8px">${f.verdict}</span>
      <p style="font-size:0.86rem;color:var(--text-secondary)">${f.text}</p>
    `;
  }
  view.querySelectorAll('[data-flow]').forEach(b => b.addEventListener('click', () => {
    view.querySelectorAll('[data-flow]').forEach(x => x.classList.remove('active'));
    b.classList.add('active'); renderFlow(b.dataset.flow);
  }));
  renderFlow('btcIn');

  /* =====================================================================
     LAB #2: On-Chain Cycle Semicircle Gauge
  ===================================================================== */
  function updateCycleGauge() {
    const val = Number(document.getElementById('ch7CycleSlider').value);
    document.getElementById('ch7CycleVal').textContent = `${val} / 100`;
    const ang = -90 + (val / 100) * 180; // -90 left to +90 right
    const rad = (ang - 90) * Math.PI / 180;
    const nx = 160 + 95 * Math.cos(rad);
    const ny = 152 + 95 * Math.sin(rad);

    let zone, col, badge, desc, mvrv;
    if (val <= 22) {
      zone = 'تسلیم و ترس شدید (فرصت طلایی انباشت)'; col = '#059669'; badge = 'chip-emerald'; mvrv = 'MVRV Z: < 0.3 | SOPR: < 1';
      desc = 'تقریباً تمام فروشندگان کوتاه‌مدت در ضرر فروخته‌اند. تاریخاً بهترین بازه‌های DCA بلندمدت در همین منطقه شکل گرفته‌اند.';
    } else if (val <= 55) {
      zone = 'میانه سالم چرخه صعودی'; col = '#2563eb'; badge = 'chip-blue'; mvrv = 'MVRV Z: 0.8 – 2.2 | SOPR: ~1.02';
      desc = 'بازار نه بیش از حد ترسیده و نه حبابی است. معمولاً بهترین زمان دنبال کردن روند اصلی با مدیریت ریسک است.';
    } else if (val <= 78) {
      zone = 'گرم شدن بازار (احتیاط و برداشت سود پله‌ای)'; col = '#d97706'; badge = 'chip-amber'; mvrv = 'MVRV Z: 2.5 – 4.5 | NUPL: Belief';
      desc = 'سود اکثر هولدرها زیاد شده است؛ زمان خوبی برای شروع سیو سود پله‌ای (۲۵٪ / ۲۵٪) و پرهیز از اهرم بالا.';
    } else {
      zone = 'طمع شدید و حباب سقف (خطر ریزش سنگین!)'; col = '#e11d48'; badge = 'chip-rose'; mvrv = 'MVRV Z: > 5.0 | NUPL: Euphoria';
      desc = 'همه مردم وارد بازار شده‌اند و نهنگ‌ها در حال توزیع (فروش آرام) روی سر خریداران جدید هستند! اولویت اصلی حفظ سود است.';
    }

    document.getElementById('ch7GaugeSvg').innerHTML = `
      <path d="M40 152 A120 120 0 0 1 280 152" stroke="var(--bg-muted)" stroke-width="20" fill="none" stroke-linecap="round"/>
      <path d="M40 152 A120 120 0 0 1 112 42" stroke="#059669" stroke-width="20" fill="none" stroke-linecap="round"/>
      <path d="M118 39 A120 120 0 0 1 202 39" stroke="#2563eb" stroke-width="20" fill="none"/>
      <path d="M208 42 A120 120 0 0 1 255 82" stroke="#d97706" stroke-width="20" fill="none"/>
      <path d="M259 88 A120 120 0 0 1 280 152" stroke="#e11d48" stroke-width="20" fill="none" stroke-linecap="round"/>
      <line x1="160" y1="152" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" stroke="${col}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="160" cy="152" r="10" fill="${col}" stroke="#fff" stroke-width="3"/>
      <text x="160" y="177" text-anchor="middle" font-family="JetBrains Mono" font-size="11.5" font-weight="800" fill="var(--text-secondary)">${mvrv}</text>
    `;
    document.getElementById('ch7CycleDesc').innerHTML = `
      <span class="chip ${badge}" style="margin-bottom:8px">${zone}</span>
      <p style="font-size:0.86rem;color:var(--text-secondary)">${desc}</p>
    `;
  }
  document.getElementById('ch7CycleSlider').addEventListener('input', updateCycleGauge);
  updateCycleGauge();

  /* =====================================================================
     LAB #3: Derivatives Combo Decoder (Price + OI + Funding)
  ===================================================================== */
  function updateDerDecoder() {
    const p = document.getElementById('ch7DerPrice').value;
    const oi = document.getElementById('ch7DerOI').value;
    const f = document.getElementById('ch7DerFund').value;

    let title = 'وضعیت متعادل — به چارت مراجعه کنید', badge = 'chip-blue', desc = 'ترکیب عادی بازار بدون فشار افراطی اهرم.';
    if (p === 'up' && oi === 'up' && f === 'pos') {
      title = 'خطر Long Squeeze! (لانگ‌های بیش از حد داغ)'; badge = 'chip-rose';
      desc = 'همه با اهرم بالا در حال خرید هستند و Funding خیلی مثبت شده است. یک اصلاح کوتاه می‌تواند موجی از لیکویید شدن لانگ‌ها و ریزش تند بسازد!';
    } else if (p === 'up' && oi === 'up' && f === 'neutral') {
      title = 'روند صعودی سالم و پایدار'; badge = 'chip-emerald';
      desc = 'پول تازه وارد می‌شود بدون اینکه طمع اهرمی بیش از حد شده باشد — بهترین نوع صعود!';
    } else if (p === 'up' && oi === 'down' && f === 'neg') {
      title = 'شورت اسکوییز! (Short Squeeze)'; badge = 'chip-amber';
      desc = 'قیمت بالا می‌رود چون شورت‌گیرها مجبور به بستن پوزیشن‌هایشان می‌شوند! معمولاً جهش سریع می‌سازد ولی برای ماندگاری نیاز به خرید Spot واقعی دارد.';
    } else if (p === 'down' && oi === 'up' && f === 'neg') {
      title = 'تهاجم شورت‌ها — مراقب برگشت انفجاری باشید'; badge = 'chip-amber';
      desc = 'فروشندگان اهرمی زیاد شده‌اند؛ اگر حمایت مهمی نگه دارد، یک Short Squeeze سنگین در راه است!';
    } else if (p === 'down' && oi === 'down') {
      title = 'پاکسازی اهرم‌ها (OI Flush / تسلیم لانگ‌ها)'; badge = 'chip-emerald';
      desc = 'پوزیشن‌های اهرمی تخلیه شده‌اند! پس از پایان ریزش، بازار سبک و آماده یک شروع تمیزتر می‌شود.';
    } else if (p === 'flat' && oi === 'up') {
      title = 'انرژی فشرده — انفجار قیمتی نزدیک است!'; badge = 'chip-blue';
      desc = 'قیمت آرام است ولی قراردادهای باز بالا می‌روند؛ یکی از دو طرف (Long یا Short) به‌زودی شکار می‌شود. جهت را از شکست رنج و Funding بخوانید!';
    }

    document.getElementById('ch7DerResult').innerHTML = `
      <div class="callout ${badge === 'chip-emerald' ? 'emerald' : badge === 'chip-rose' ? 'rose' : badge === 'chip-amber' ? 'amber' : ''}" style="margin:0">
        <svg class="icon" style="color:var(--text-primary)"><use href="#i-ch7-flame"></use></svg>
        <div>
          <span class="chip ${badge}" style="margin-bottom:6px">${title}</span>
          <p>${desc}</p>
        </div>
      </div>
    `;
  }
  ['ch7DerPrice', 'ch7DerOI', 'ch7DerFund'].forEach(id => document.getElementById(id).addEventListener('change', updateDerDecoder));
  updateDerDecoder();

  /* =====================================================================
     LAB #4: Bubblemaps Insider Cluster Inspector
  ===================================================================== */
  const bubData = {
    healthy: {
      svg: `<svg viewBox="0 0 700 195" fill="none">
        <circle cx="120" cy="95" r="24" fill="#2563eb" fill-opacity="0.82"/><text x="120" y="99" text-anchor="middle" font-family="JetBrains Mono" font-size="10" fill="#fff">DEX 9%</text>
        <circle cx="215" cy="60" r="19" fill="#059669" fill-opacity="0.85"/><text x="215" y="64" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#fff">CEX</text>
        <circle cx="285" cy="128" r="15" fill="#059669" fill-opacity="0.72"/>
        <circle cx="360" cy="64" r="14" fill="#059669" fill-opacity="0.68"/>
        <circle cx="425" cy="132" r="13" fill="#059669" fill-opacity="0.65"/>
        <circle cx="485" cy="70" r="16" fill="#059669" fill-opacity="0.75"/>
        <circle cx="560" cy="118" r="14" fill="#059669" fill-opacity="0.68"/>
        <circle cx="620" cy="64" r="12" fill="#059669" fill-opacity="0.6"/>
        <text x="350" y="180" text-anchor="middle" font-family="Vazirmatn" font-size="11.5" font-weight="700" fill="#059669">توزیع سالم و مستقل — بدون شبکه پنهان بین کیف پول‌های بزرگ</text>
      </svg>`,
      title: 'پروژه سالم و شفاف',
      body: 'حباب‌های بزرگ متعلق به صرافی‌های معتبر و استخر نقدینگی قفل‌شده است، و بقیه عرضه بین هزاران کیف پول مستقل پخش شده بدون انتقال‌های مشکوک بین هم.'
    },
    cluster: {
      svg: `<svg viewBox="0 0 700 195" fill="none">
        <!-- Connected insider cluster -->
        <line x1="250" y1="92" x2="180" y2="52" stroke="#e11d48" stroke-width="3"/>
        <line x1="250" y1="92" x2="335" y2="48" stroke="#e11d48" stroke-width="3"/>
        <line x1="250" y1="92" x2="178" y2="138" stroke="#e11d48" stroke-width="3"/>
        <line x1="250" y1="92" x2="345" y2="134" stroke="#e11d48" stroke-width="3"/>
        <line x1="335" y1="48" x2="412" y2="88" stroke="#e11d48" stroke-width="3"/>
        <circle cx="250" cy="92" r="32" fill="#e11d48" class="ch7-float"/><text x="250" y="96" text-anchor="middle" font-family="JetBrains Mono" font-size="10.5" font-weight="700" fill="#fff">Main 14%</text>
        <circle cx="180" cy="52" r="20" fill="#fb7185"/><text x="180" y="56" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#fff">7%</text>
        <circle cx="335" cy="48" r="22" fill="#fb7185"/><text x="335" y="52" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#fff">8%</text>
        <circle cx="178" cy="138" r="21" fill="#fb7185"/><text x="178" y="142" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#fff">7%</text>
        <circle cx="345" cy="134" r="19" fill="#fb7185"/><text x="345" y="138" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#fff">6%</text>
        <circle cx="412" cy="88" r="18" fill="#fb7185"/><text x="412" y="92" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#fff">5%</text>
        <!-- Tiny retail bubbles -->
        <circle cx="560" cy="70" r="10" fill="#94a3b8"/><circle cx="605" cy="118" r="8" fill="#94a3b8"/><circle cx="520" cy="132" r="9" fill="#94a3b8"/>
        <text x="350" y="180" text-anchor="middle" font-family="Vazirmatn" font-size="11.5" font-weight="800" fill="#e11d48">خطر بحرانی! ۴۷٪ کل عرضه در ۶ کیف پول متصل دست یک نفر!</text>
      </svg>`,
      title: 'تله راگ‌پول (<span class="ltr mono">Insider Wallet Cluster</span>)',
      body: 'تیم یا نهنگ کلاهبردار عرضه را بین ۶ کیف پول تازه پخش کرده که وانمود کند «توزیع عادلانه است». هر لحظه می‌توانند همه را همزمان بفروشند و قیمت را در ۱۰ ثانیه -۹۵٪ کنند!'
    }
  };
  function renderBub(k) {
    document.getElementById('ch7BubStage').innerHTML = bubData[k].svg;
    document.getElementById('ch7BubExplain').innerHTML = `<h4>${bubData[k].title}</h4><p style="font-size:0.86rem;color:var(--text-secondary)">${bubData[k].body}</p>`;
  }
  view.querySelectorAll('[data-bub]').forEach(b => b.addEventListener('click', () => {
    view.querySelectorAll('[data-bub]').forEach(x => x.classList.remove('active'));
    b.classList.add('active'); renderBub(b.dataset.bub);
  }));
  renderBub('healthy');

  /* =====================================================================
     7 Rare On-Chain Detective Secrets
  ===================================================================== */
  const ch7Secrets = [
    ['چطور فریب پیام‌های Whale Alert در توییتر را نخوریم؟', 'تفاوت انتقال داخلی صرافی با فروش واقعی', 'قبل از اینکه با دیدن پیام «5,000 BTC transferred!» وحشت کنید، روی لینک اکسپلورر یا Arkham بزنید: اگر مبدأ و مقصد هر دو مال همان صرافی (مثلاً Binance Cold → Binance Hot) باشد، هیچ نهنگ فروشی در کار نیست!'],
    ['چک کردن ۵ ثانیه‌ای Honeypot و نقدینگی قفل‌شده (LP)', 'قانون نجات قبل از خرید هر توکن کوچک در DEX', 'روی DexScreener اگر یک توکن جدید می‌بینید، چک کنید: (۱) نقدینگی قفل یا سوزانده شده باشد (Locked/Burned LP)، (۲) قابلیت فروش باز باشد (Honeypot نباشد — با GoPlus Security چک کنید)، (۳) مالکیت قرارداد لغو شده یا شفاف باشد.'],
    ['پاکسازی اهرم‌ها (OI Flush) در کف ریزش‌ها', 'بهترین سیگنال کوتاه‌مدت پایان وحشت', 'وقتی در یک ریزش ناگهانی ۱۰٪، Open Interest ناگهان چند میلیارد دالر سقوط می‌کند و Funding منفی می‌شود، یعنی اهرم‌داران شکار شده‌اند — اغلب درست بعد از این لحظه بازار ثبات می‌یابد!'],
    ['تله Token Unlock مخفی', 'چرا بعضی آلت‌کوین‌ها در بازار صعودی هم نمی‌رشد؟', 'حتی در اوج گاوبازی بازار، اگر یک ارز هر ماه ۵۰ میلیون دالر توکن به سرمایه‌گذاران اولیه آزاد کند، فشار فروش دائمی اجازه رشد نمی‌دهد. قبل از سرمایه‌گذاری همیشه در tokenomist.ai چک کنید.'],
    ['نهنگ‌ها هم ضرر می‌کنند!', 'هیچ وقت بدون Stop-Loss به دنبال یک آدرس نروید', 'بارها دیده شده کیف پول‌های صد میلیون دلاری هم لیکویید یا در ضرر سنگین خارج شده‌اند. آن‌چین «جهت احتمال» می‌دهد، نه ضمانت ۱۰۰٪!'],
    ['تفاوت Volume واقعی با Wash Trading', 'چطور حجم جعلی صرافی‌های کوچک را بفهمیم؟', 'یک توکن می‌تواند ۵ میلیون دالر حجم نشان دهد ولی فقط ۲۰ کیف پول مدام به خودشان بفروشند! در DexScreener تعداد Makers (خریدار/فروشنده یکتا) را با حجم مقایسه کنید.'],
    ['ترکیب طلایی: آن‌چین + تکنیکال + مدیریت ریسک', 'فرمول واقعی تحلیلگر کامل', 'آن‌چین می‌گوید «بازار کجای چرخه است و نهنگ چه می‌کند»، تکنیکال می‌گوید «دقیقاً روی چه قیمتی وارد شوم»، و مدیریت ریسک می‌گوید «چقدر پول بگذارم تا همیشه زنده بمانم»!']
  ];
  document.getElementById('ch7SecretsWrap').innerHTML = ch7Secrets.map(([t, s, body], i) => `
    <div class="secret-card ${i === 0 ? 'open' : ''}">
      <button class="secret-btn">
        <div style="display:flex;align-items:center;gap:12px">
          <span class="secret-num">${_toFa(i + 1)}</span>
          <div><strong style="display:block;font-size:0.95rem">${t}</strong><span style="font-size:0.8rem;color:var(--text-muted)">${s}</span></div>
        </div>
        <svg class="icon icon-sm" style="color:var(--amber)"><use href="#i-chevron-down"></use></svg>
      </button>
      <div class="secret-body"><div class="secret-tip">${body}</div></div>
    </div>
  `).join('');
  view.querySelectorAll('.secret-btn').forEach(b => b.addEventListener('click', () => b.closest('.secret-card').classList.toggle('open')));

  /* =====================================================================
     4 Realistic On-Chain Alert Mockups
  ===================================================================== */
  const ch7Alerts = [
    { who: 'Whale Alert Bot', ch: 'هشدار توییتری', msg: '«4,500 BTC منتقل شد: Binance Cold Wallet -> Binance Hot Wallet» — کل کامنت‌ها نوشته‌اند: الان ریزش می‌شود!', warn: true, exp: 'فریب سطحی! این انتقال داخلی بین دو کیف پول خود بایننس است (مثلاً برای پرداخت برداشت کاربران)، نه فروش یک نهنگ!' },
    { who: 'Coinglass Monitor', ch: 'داده مشتقات', msg: 'قیمت BTC +11% رشد کرده، Open Interest رکورد زده و Funding Rate به +0.09% پریده است.', warn: true, exp: 'خطر جدی Long Squeeze! لانگ‌های اهرم‌دار بیش از حد شلوغ شده‌اند — جای ورود عجولانه نیست.' },
    { who: 'Bubblemaps Alert', ch: 'بررسی توکن جدید', msg: 'توکن جدید ۵۲٪ عرضه خود را در ۷ کیف پول که همه از یک آدرس مبدا شارژ شده‌اند نگه می‌دارد.', warn: true, exp: 'تله راگ‌پول قطعی! این ۷ کیف پول یک تیم یا نهنگ واحد هستند که هر لحظه می‌توانند بازار را خالی کنند.' },
    { who: 'CryptoQuant Flow', ch: 'جریان کلان', msg: 'طی ۲ هفته اخیر موجودی BTC در صرافی‌ها به پایین‌ترین سطح ۳ ساله رسیده و خروجی به کیف پول‌های سرد ادامه دارد.', warn: false, exp: 'نشانه کلان مثبت (انباشت)! عرضه آماده فروش کم می‌شود — اگر با ساختار چارت تایید شود عالی است.' }
  ];
  const c7AlertAns = {};
  document.getElementById('ch7AlertsGrid').innerHTML = ch7Alerts.map((s, i) => `
    <div class="phone-mock">
      <div class="phone-notch"></div>
      <div class="phone-header">
        <div class="phone-avatar"><svg class="icon icon-sm"><use href="#i-ch7-radar"></use></svg></div>
        <div><div style="font-size:0.84rem;font-weight:800">${s.who}</div><div style="font-size:0.72rem;color:var(--text-muted)">${s.ch}</div></div>
      </div>
      <div class="chat-bubble">${s.msg}</div>
      <div style="display:flex;gap:8px;margin-top:auto">
        <button class="btn btn-rose btn-sm" style="flex:1" data-c7a="${i}" data-g="true">هشدار خطر / فریب</button>
        <button class="btn btn-emerald btn-sm" style="flex:1" data-c7a="${i}" data-g="false">سیگنال سالم / مثبت</button>
      </div>
      <div class="scam-fb" id="c7afb-${i}"></div>
    </div>
  `).join('');
  view.querySelectorAll('[data-c7a]').forEach(btn => btn.addEventListener('click', () => {
    const i = Number(btn.dataset.c7a), ok = (btn.dataset.g === 'true') === ch7Alerts[i].warn;
    c7AlertAns[i] = ok;
    const fb = document.getElementById(`c7afb-${i}`);
    fb.className = `scam-fb show ${ok ? 'ok' : 'bad'}`;
    fb.textContent = (ok ? 'درست! ' : 'دقت بیشتر! ') + ch7Alerts[i].exp;
    document.getElementById('ch7AlertScore').textContent = `امتیاز شما: ${_toFa(Object.values(c7AlertAns).filter(Boolean).length)} از ۴`;
  }));

  /* =====================================================================
     8 Practical Missions
  ===================================================================== */
  const ch7Missions = [
    ['c7m1', 'در آزمایشگاه جریان صرافی‌ها (درس ۷.۲)، هر ۴ سناریو را مقایسه کنید'],
    ['c7m2', 'دماسنج چرخه آن‌چین (درس ۷.۳) را بین کف Capitulation تا Euphoria امتحان نمایید'],
    ['c7m3', 'در رمزگشای مشتقات (درس ۷.۴)، ترکیب Long Squeeze و Short Squeeze را پیدا کنید'],
    ['c7m4', 'سایت defillama.com را باز کنید و TVL کل بازار کریپتو را ببینید'],
    ['c7m5', 'در coinglass.com مقدار زنده Funding Rate بیت‌کوین را چک کنید'],
    ['c7m6', 'یک آلت‌کوین محبوبتان را در bubblemaps.io یا tokenomist.ai بررسی کنید'],
    ['c7m7', 'تمام ۴ هشدار آن‌چین در درس ۷.۹ را تشخیص دهید'],
    ['c7m8', 'در آزمون جامع فصل هفتم حداقل نمره ۸۰٪ (۷ از ۸) بگیرید']
  ];
  function renderCh7Missions() {
    document.getElementById('ch7MissionsList').innerHTML = ch7Missions.map(([id, title]) => `
      <div class="mission-row ${ch7DoneMissions.has(id) ? 'done' : ''}" data-c7mid="${id}">
        <div class="check-box"><svg class="icon icon-sm" style="width:14px;height:14px;stroke-width:3"><use href="#i-check"></use></svg></div>
        <div class="m-title" style="font-size:0.89rem;font-weight:700">${title}</div>
      </div>
    `).join('');
    view.querySelectorAll('[data-c7mid]').forEach(r => r.addEventListener('click', () => {
      const id = r.dataset.c7mid;
      if (ch7DoneMissions.has(id)) ch7DoneMissions.delete(id); else ch7DoneMissions.add(id);
      localStorage.setItem(CH7_KEYS.missions, JSON.stringify([...ch7DoneMissions]));
      renderCh7Missions();
    }));
    const pct = Math.round((ch7DoneMissions.size / ch7Missions.length) * 100);
    document.getElementById('ch7MissionPct').textContent = _toFa(pct) + '٪';
    document.getElementById('ch7MissionBar').style.width = pct + '%';
    document.getElementById('ch7MissionBanner').classList.toggle('show', pct === 100);
  }
  document.getElementById('ch7GoQuizBtn').addEventListener('click', () => setCh7Lesson(9));
  renderCh7Missions();

  /* =====================================================================
     Comprehensive 8-Question Quiz
  ===================================================================== */
  const ch7QuizData = [
    ['خروج مداوم بیت‌کوین از صرافی‌ها به سمت کیف پول‌های سرد معمولاً چه مفهومی دارد؟', ['افزایش فشار فروش فوری', 'انباشت و کاهش عرضه آماده فروش در صرافی', 'خراب شدن بلاکچین', 'لغو استیکینگ'], 1, 'وقتی BTC از صرافی خارج می‌شود، یعنی دارندگان فعلاً قصد فروش سریع ندارند.'],
    ['اگر در یک هشدار دیدید ۵۰۰۰ BTC بین Binance Cold و Binance Hot جابه‌جا شده، نتیجه چیست؟', ['نهنگ در حال دامپ است', 'انتقال داخلی خود صرافی است و به تنهایی نشانه فروش نیست', 'قیمت حتماً صفر می‌شود', 'صرافی هک شده'], 1, 'همیشه مبدأ و مقصد را در Arkham یا اکسپلورر چک کنید تا فریب هشدارهای داخلی را نخورید.'],
    ['وقتی قیمت بیت‌کوین رشد می‌کند، Open Interest اوج می‌گیرد و Funding Rate به +0.09% می‌رسد، چه خطری وجود دارد؟', ['هیچ خطری', 'Long Squeeze (ریزش تند بر اثر لیکویید شدن لانگ‌های طمع‌کار)', 'فقط رشد بی‌توقف', 'کاهش کارمزد'], 1, 'شلوغی بیش از حد لانگ‌های اهرم‌دار بازار را برای یک ریزش پاکسازی آسیب‌پذیر می‌کند.'],
    ['ابزار Bubblemaps دقیقاً چه تله‌ای را آشکار می‌کند؟', ['کارمزد TRC20', 'کلاستر و ارتباط پنهان بین چند کیف پول که در ظاهر مجزا هستند اما دست یک نفرند', 'نرخ دلار در کابل', 'رمز کیف پول'], 1, 'نمایش حباب‌ها فوراً نشان می‌دهد آیا عرضه بین مردم پخش شده یا دست چند اینسایدر متصل است!'],
    ['چرا بررسی «FDV در برابر Market Cap» مهم است؟', ['چون نامشان زیباست', 'نشان می‌دهد چه مقدار توکن هنوز قفل است و در آینده ممکن است فشار فروش بسازد', 'ربطی به عرضه ندارد', 'برای چک کردن اینترنت است'], 1, 'اگر فقط ۱۰٪ عرضه آزاد باشد و FDV نجومی باشد، تورم آزادسازی‌های آینده قیمت را سرکوب می‌کند.'],
    ['در DeFiLlama، اگر قیمت یک توکن رشد کند ولی TVL آن همزمان بریزد چه پیامی دارد؟', ['رشد واقعی و عالی', 'هشدار! پول واقعی در حال خروج است و رشد احتمالاً هیجانی است', 'هیچ پیامی ندارد', 'نشانه انباشت نهنگ است'], 1, 'در رشد بنیادی واقعی، نقدینگی و استفاده واقعی (TVL) هم همزمان بالا می‌روند.'],
    ['تفاوت اصلی SOPR بالای ۱ و زیر ۱ چیست؟', ['SOPR بالای ۱ یعنی فروشندگان به طور میانگین در سود می‌فروشند؛ زیر ۱ یعنی در ضرر', 'SOPR سرعت اینترنت را می‌سنجد', 'هر دو یکسانند', 'مربوط به گس‌فی است'], 0, 'در کف‌های شدید، SOPR مدت‌ها زیر ۱ می‌ماند که نشان‌دهنده تسلیم فروشندگان است.'],
    ['کدام روش برای استفاده درست از تحلیل آن‌چین هوشمندانه است؟', ['کپی کردن کورکورانه اولین کیف پول میلیاردر', 'ترکیب روند آن‌چین با ساختار تکنیکال چارت و مدیریت ریسک ۱٪', 'نادیده گرفتن چارت و Stop-Loss', 'خرید فقط بر اساس توییت'], 1, 'آن‌چین یک مزیت آماری است، نه جایگزین مدیریت ریسک و چارت!']
  ];
  let c7QAns = {}, c7QGraded = false;
  function renderCh7Quiz() {
    document.getElementById('ch7QuizWrap').innerHTML = ch7QuizData.map(([q, opts, ans, exp], qi) => `
      <div class="quiz-card">
        <div style="font-weight:800;font-size:0.93rem"><span class="chip" style="background:var(--indigo-soft);color:var(--indigo);margin-left:8px">${_toFa(qi + 1)}</span>${q}</div>
        <div class="quiz-opts">
          ${opts.map((o, oi) => {
            let c = 'quiz-opt';
            if (!c7QGraded && c7QAns[qi] === oi) c += ' selected';
            if (c7QGraded && oi === ans) c += ' correct';
            else if (c7QGraded && c7QAns[qi] === oi && oi !== ans) c += ' wrong';
            return `<button class="${c}" data-c7qi="${qi}" data-c7oi="${oi}" ${c7QGraded ? 'disabled' : ''}>${o}</button>`;
          }).join('')}
        </div>
        <div class="quiz-exp ${c7QGraded ? 'show' : ''}"><strong>توضیح:</strong> ${exp}</div>
      </div>
    `).join('');
    view.querySelectorAll('.quiz-opt').forEach(b => b.addEventListener('click', () => {
      if (c7QGraded) return;
      c7QAns[Number(b.dataset.c7qi)] = Number(b.dataset.c7oi);
      renderCh7Quiz();
    }));
  }
  document.getElementById('ch7GradeQuiz').addEventListener('click', () => {
    if (Object.keys(c7QAns).length < ch7QuizData.length) return _toast('لطفاً به همه ۸ سوال پاسخ دهید');
    c7QGraded = true; renderCh7Quiz();
    const correct = ch7QuizData.filter((q, i) => c7QAns[i] === q[2]).length;
    const pct = Math.round((correct / ch7QuizData.length) * 100);
    const prev = Number(localStorage.getItem(CH7_KEYS.quizBest) || 0);
    if (pct > prev) localStorage.setItem(CH7_KEYS.quizBest, String(pct));
    if (pct >= 80) {
      ch7DoneMissions.add('c7m8');
      localStorage.setItem(CH7_KEYS.missions, JSON.stringify([...ch7DoneMissions]));
      renderCh7Missions();
    }
    document.getElementById('ch7QuizBanner').classList.add('show');
    document.getElementById('ch7QuizTitle').textContent = pct >= 80 ? 'تبریک! فصل هفتم را مثل یک کارآگاه آن‌چین قبول شدید' : 'توضیحات را مرور کنید و دوباره امتحان دهید';
    document.getElementById('ch7QuizDesc').textContent = `${_toFa(correct)} پاسخ درست از ${_toFa(ch7QuizData.length)} سوال.`;
    document.getElementById('ch7QuizPct').textContent = _toFa(pct) + '٪';
    document.getElementById('ch7QuizPct').style.color = pct >= 80 ? 'var(--emerald)' : 'var(--amber)';
  });
  document.getElementById('ch7ResetQuiz').addEventListener('click', () => {
    c7QAns = {}; c7QGraded = false;
    document.getElementById('ch7QuizBanner').classList.remove('show');
    renderCh7Quiz();
  });
  renderCh7Quiz();

  // Init
  renderCh7Tabs();
  renderCh7Footers();
  updateCh7Progress();
})();