/* =====================================================================
   Dari Crypto Academy — Chapter 8: DeFi, Stablecoins & Smart Passive Yield
   Modular auto-loaded workspace (10 deep lessons, 4 interactive labs:
   APR/APY Calc, Impermanent Loss Sim, Health Factor Sim, Protocol Grader;
   4 trap mockups, 7 insider DeFi secrets, 8 missions, 8-question exam).
   Zero emojis — crisp inline SVG vector icons & animated diagrams only.
===================================================================== */
(function () {
  'use strict';

  const CH8_KEYS = {
    lessons: 'crypto_v2_ch8_lessons',
    missions: 'crypto_v2_ch8_missions',
    quizBest: 'crypto_v2_ch8_quiz_best'
  };

  const _toFa = v => (typeof window.toFa === 'function' ? window.toFa(v) : String(v).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]));
  const _toast = msg => (typeof window.toast === 'function' ? window.toast(msg) : console.log(msg));

  // Scoped styles matching both Light & Dark mode seamlessly
  const style = document.createElement('style');
  style.textContent = `
    @keyframes ch8PulseLine {
      from { stroke-dashoffset: 36; }
      to { stroke-dashoffset: 0; }
    }
    .ch8-flow { stroke-dasharray: 7 5; animation: ch8PulseLine 1.1s linear infinite; }
    .ch8-grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; margin-top: 14px; }
    .ch8-grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 13px; margin-top: 14px; }
    .ch8-card {
      background: var(--bg-subtle);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      padding: 18px 20px;
      line-height: 1.76;
    }
    .ch8-card h4 { font-size: 0.95rem; font-weight: 800; margin-bottom: 6px; }
    .ch8-card ul { padding-right: 18px; color: var(--text-secondary); font-size: 0.85rem; }
    .ch8-card li { margin-bottom: 5px; }
    .ch8-table-wrap {
      overflow-x: auto;
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      background: var(--bg-surface);
      margin: 14px 0 18px;
    }
    .ch8-table {
      width: 100%;
      border-collapse: collapse;
      min-width: 680px;
      font-size: 0.84rem;
    }
    .ch8-table th, .ch8-table td {
      padding: 11px 14px;
      text-align: right;
      border-bottom: 1px solid var(--border);
      vertical-align: top;
    }
    .ch8-table thead th {
      background: var(--bg-subtle);
      color: var(--text-muted);
      font-weight: 800;
      font-size: 0.78rem;
    }
    .ch8-table tbody tr:last-child td { border-bottom: none; }
    .ch8-slider { width: 100%; accent-color: var(--emerald); cursor: pointer; }
    .ch8-stat {
      background: var(--bg-surface);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 14px;
      text-align: center;
    }
    .ch8-stat .lbl { font-size: 0.75rem; color: var(--text-muted); margin-bottom: 4px; }
    .ch8-stat .num { font-family: var(--font-mono); font-size: 1.28rem; font-weight: 900; }
    .ch8-stage {
      background: var(--bg-surface);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 16px;
      margin-top: 14px;
    }
    .ch8-stage svg { width: 100%; height: auto; display: block; }
    .ch8-check-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 12px 14px;
      border-radius: 12px;
      background: var(--bg-surface);
      border: 1px solid var(--border);
      cursor: pointer;
      font-size: 0.84rem;
      font-weight: 700;
      transition: all 0.16s ease;
    }
    .ch8-check-row:hover { border-color: var(--emerald-border); }
    .ch8-check-row.on { background: var(--emerald-soft); border-color: var(--emerald); color: var(--emerald); }
    .ch8-ring {
      width: 104px;
      height: 104px;
      border-radius: 50%;
      border: 7px solid var(--border);
      display: grid;
      place-items: center;
      margin: 0 auto 10px;
      font-family: var(--font-mono);
      font-size: 1.5rem;
      font-weight: 900;
      background: var(--bg-surface);
    }
    @media (max-width: 740px) {
      .ch8-grid-2, .ch8-grid-3 { grid-template-columns: 1fr; }
    }
  `;
  document.head.appendChild(style);

  // Extra crisp SVG icons for Chapter 8
  const svgSprite = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svgSprite.setAttribute('style', 'display:none');
  svgSprite.innerHTML = `
    <symbol id="i-ch8-percent" viewBox="0 0 24 24"><line x1="19" x2="5" y1="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></symbol>
    <symbol id="i-ch8-droplet" viewBox="0 0 24 24"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/></symbol>
    <symbol id="i-ch8-bank" viewBox="0 0 24 24"><path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 21v-6h6v6"/></symbol>
    <symbol id="i-ch8-scale" viewBox="0 0 24 24"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/></symbol>
  `;
  document.body.prepend(svgSprite);

  const ch8Lessons = [
    { title: 'دیفای چیست؟ (کد به‌جای بانک)', icon: 'i-ch8-bank' },
    { title: 'استیبل‌کوین‌ها و خطر دی‌پگ', icon: 'i-coins' },
    { title: 'استیکینگ و APR / APY', icon: 'i-ch8-percent' },
    { title: 'AMM و استخر نقدینگی', icon: 'i-ch8-droplet' },
    { title: 'ضرر ناپایدار (IL Lab)', icon: 'i-ch8-scale' },
    { title: 'وام‌دهی و Health Factor', icon: 'i-shield' },
    { title: 'ارزیابی امنیت پروتکل', icon: 'i-shield-alert' },
    { title: '۷ راز حرفه‌ای دیفای', icon: 'i-sparkles' },
    { title: '۴ تله سود و ۸ تمرین', icon: 'i-target' },
    { title: 'آزمون جامع فصل ۸', icon: 'i-award' }
  ];

  let ch8Current = 0;
  let ch8DoneLessons = new Set(JSON.parse(localStorage.getItem(CH8_KEYS.lessons) || '[]'));
  let ch8DoneMissions = new Set(JSON.parse(localStorage.getItem(CH8_KEYS.missions) || '[]'));

  const contentPad = document.querySelector('.content-pad');
  const view = document.createElement('section');
  view.className = 'view';
  view.id = 'viewChapter8';

  view.innerHTML = `
    <div class="chapter-header-card">
      <div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <span class="chip chip-emerald">فصل ۸ از ۱۰ • امور مالی غیرمتمرکز</span>
          <span class="chip chip-blue" id="ch8StatusBadge">درآمد هوشمند</span>
        </div>
        <h1>دیفای (<span class="ltr mono">DeFi</span>)، استیبل‌کوین‌ها، استیکینگ و درآمد غیرفعال</h1>
      </div>
      <div style="min-width:210px">
        <div style="display:flex;justify-content:space-between;font-size:0.8rem;font-weight:700;margin-bottom:6px">
          <span>پیشرفت فصل هشتم</span>
          <span id="ch8ProgressText">۰٪</span>
        </div>
        <div class="bar-track"><div class="bar-fill" id="ch8ProgressBar" style="width:0%"></div></div>
      </div>
    </div>

    <div class="lesson-tabs-strip" id="ch8TabsStrip"></div>

    <!-- ============================================================
         LESSON 8.1: What is DeFi?
    ============================================================ -->
    <div class="lesson-panel active" data-ch8-panel="0">
      <div class="lesson-head">
        <span class="chip chip-emerald">درس ۱ از ۱۰ • درک ساختار دیفای</span>
        <h2>دیفای (<span class="ltr mono">DeFi</span>) چیست و چطور بدون بانک کار می‌کند؟</h2>
        <p>دیفای یعنی <strong>امور مالی غیرمتمرکز</strong>: تبدیل خدمات بانکی (تبدیل ارز، سپرده‌گذاری سودده و وام‌گیری) به <strong>کدهای شفاف قرارداد هوشمند</strong> روی بلاکچین که ۲۴ ساعته بدون مدیر و کارمند کار می‌کنند!</p>
      </div>

      <div class="illustration-box">
        <svg viewBox="0 0 760 172" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="24" y="24" width="220" height="122" rx="18" fill="#fff1f2" stroke="#e11d48" stroke-width="2"/>
          <text x="134" y="60" text-anchor="middle" font-family="Vazirmatn" font-size="13.5" font-weight="900" fill="#9f1239">بانک سنتی (CeFi)</text>
          <text x="134" y="84" text-anchor="middle" font-family="Vazirmatn" font-size="11" fill="#475569">نیاز به اجازه، شعبه و مدرک</text>
          <text x="134" y="104" text-anchor="middle" font-family="Vazirmatn" font-size="11" fill="#64748b">تعطیل در آخر هفته و شب</text>
          <text x="134" y="124" text-anchor="middle" font-family="Vazirmatn" font-size="10.5" fill="#be123c">دفاتر حساب پنهان و متمرکز</text>

          <path class="ch8-flow" d="M244 85H304" stroke="#059669" stroke-width="4" stroke-linecap="round"/>

          <rect x="304" y="18" width="432" height="134" rx="20" fill="#ecfdf5" stroke="#059669" stroke-width="2.5"/>
          <text x="520" y="47" text-anchor="middle" font-family="Vazirmatn" font-size="14" font-weight="900" fill="#065f46">اکوسیستم دیفای (کد شفاف، بدون اجازه!)</text>
          <rect x="322" y="64" width="94" height="68" rx="12" fill="#fff" stroke="#a7f3d0"/>
          <text x="369" y="92" text-anchor="middle" font-family="JetBrains Mono" font-size="11" font-weight="800" fill="#059669">DEX</text>
          <text x="369" y="112" text-anchor="middle" font-family="Vazirmatn" font-size="10" fill="#475569">Uniswap/Jupiter</text>

          <rect x="424" y="64" width="94" height="68" rx="12" fill="#fff" stroke="#a7f3d0"/>
          <text x="471" y="92" text-anchor="middle" font-family="JetBrains Mono" font-size="11" font-weight="800" fill="#2563eb">Lending</text>
          <text x="471" y="112" text-anchor="middle" font-family="Vazirmatn" font-size="10" fill="#475569">Aave / Spark</text>

          <rect x="526" y="64" width="94" height="68" rx="12" fill="#fff" stroke="#a7f3d0"/>
          <text x="573" y="92" text-anchor="middle" font-family="JetBrains Mono" font-size="11" font-weight="800" fill="#4f46e5">Staking</text>
          <text x="573" y="112" text-anchor="middle" font-family="Vazirmatn" font-size="10" fill="#475569">Lido / Jito</text>

          <rect x="628" y="64" width="94" height="68" rx="12" fill="#fff" stroke="#a7f3d0"/>
          <text x="675" y="92" text-anchor="middle" font-family="JetBrains Mono" font-size="11" font-weight="800" fill="#d97706">Stable</text>
          <text x="675" y="112" text-anchor="middle" font-family="Vazirmatn" font-size="10" fill="#475569">USDC / DAI</text>
        </svg>
      </div>

      <div class="ch8-grid-2">
        <div class="ch8-card" style="border-color:var(--emerald-border)">
          <h4>مزیت‌های واقعی دیفای برای کاربران مستقل:</h4>
          <ul>
            <li>بدون نیاز به حساب بانکی بین‌المللی یا اجازه دولت‌ها.</li>
            <li>دارایی تا لحظه تعامل با قرارداد داخل کیف پول خودتان می‌ماند.</li>
            <li>تمام نقدینگی و عملکرد پروتکل لحظه‌به‌لحظه در <span class="ltr mono">DeFiLlama</span> قابل بررسی است.</li>
          </ul>
        </div>
        <div class="ch8-card" style="border-color:var(--rose-border)">
          <h4>روی دیگر سکه (صداقتی که دوره‌های زرق‌وبرق‌دار پنهان می‌کنند):</h4>
          <ul>
            <li>در دیفای «دکمه پشتیبانی» وجود ندارد؛ یک باگ در کد یا کلیک روی سایت فیشینگ می‌تواند کل سپرده را بسوزاند.</li>
            <li>سود واقعی منطقی در دیفای معمولاً <strong>۳٪ تا ۱۲٪ سالانه</strong> است — هر وعده «۱۰٪ در روز» یک پانزی است!</li>
          </ul>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 8.2: Stablecoins & Depeg Risk
    ============================================================ -->
    <div class="lesson-panel" data-ch8-panel="1">
      <div class="lesson-head">
        <span class="chip chip-blue">درس ۲ از ۱۰ • حفظ ارزش</span>
        <h2>انواع استیبل‌کوین‌ها و خطر دی‌پگ (<span class="ltr mono">Depeg</span>)</h2>
        <p>همه دالرهای دیجیتال به یک اندازه امن نیستند! فاجعه سقوط ۴۰ میلیارد دلاری <strong>UST (Terra Luna)</strong> ثابت کرد که اگر پشتوانه یک استیبل‌کوین را نفهمید، ممکن است «دالر» داخل جیبتان یک‌شبه به ۱ سنت سقوط کند.</p>
      </div>

      <div class="ch8-table-wrap">
        <table class="ch8-table">
          <thead>
            <tr><th>نوع استیبل‌کوین</th><th>مثال‌های اصلی</th><th>پشتوانه واقعی</th><th>ریسک اصلی</th><th>سطح اطمینان</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>با پشتوانه فیات (<span class="ltr mono">Fiat-Backed</span>)</strong></td>
              <td class="ltr mono">USDC, USDT, FDUSD</td>
              <td>دالر واقعی و اوراق خزانه کوتاه‌مدت آمریکا</td>
              <td>متمرکز بودن شرکت صادرکننده و امکان مسدودسازی آدرس مشکوک</td>
              <td><span class="chip chip-emerald">بالا (مناسب روزمره)</span></td>
            </tr>
            <tr>
              <td><strong>با وثیقه کریپتویی (<span class="ltr mono">Over-Collateralized</span>)</strong></td>
              <td class="ltr mono">DAI / USDS, LUSD</td>
              <td>قفل کردن بیش از ۱۵۰٪ ارزهایی مثل ETH و خزانه در قرارداد هوشمند</td>
              <td>ریسک باگ قرارداد هوشمند یا ریزش خیلی شدید وثیقه</td>
              <td><span class="chip chip-blue">خوب و غیرمتمرکزتر</span></td>
            </tr>
            <tr>
              <td><strong>الگوریتمی / استراتژی‌محور</strong></td>
              <td class="ltr mono">UST (ورشکست شد!)، مدل‌های سنتتیک</td>
              <td>بدون پشتوانه ۱:۱ مستقیم دالر — وابسته به فرمول یا ترید مشتقات</td>
              <td class="text-bad">دی‌پگ مرگبار و از بین رفتن قیمت در چند روز در بحران بازار!</td>
              <td><span class="chip chip-rose">پرخطر برای پس‌انداز</span></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="callout emerald">
        <svg class="icon" style="color:var(--emerald);margin-top:2px"><use href="#i-shield"></use></svg>
        <div>
          <h4>ترفند هوشمند نگهداری ذخیره دالری:</h4>
          <p>اگر مبلغ بالایی در استیبل‌کوین نگه می‌دارید، همه را روی یک صادرکننده واحد نگذارید — می‌توانید مثلاً بین <span class="ltr mono">USDC</span> و <span class="ltr mono">USDT</span> (و حتی <span class="ltr mono">DAI</span> برای کیف پول دیفای) تقسیم کنید تا ریسک دی‌پگ یا شرکت واحد کم شود.</p>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 8.3: Staking + APR vs APY Calculator Lab #1
    ============================================================ -->
    <div class="lesson-panel" data-ch8-panel="2">
      <div class="lesson-head">
        <span class="chip chip-emerald">درس ۳ از ۱۰ • آزمایشگاه زنده #۱</span>
        <h2>استیکینگ (<span class="ltr mono">Staking</span>) و تفاوت واقعی <span class="ltr mono">APR</span> با <span class="ltr mono">APY</span></h2>
        <p>بسیاری از پلتفرم‌ها برای جذاب‌تر دیده شدن، عدد <strong>APY</strong> (با فرض سود مرکب روزانه) را درشت می‌نویسند! در ماشین‌حساب پایین فرق سود ساده و مرکب را ببینید.</p>
      </div>

      <div class="ch8-grid-2" style="margin-bottom:18px">
        <div class="ch8-card">
          <h4>استیکینگ بومی در برابر لیکویید استیکینگ:</h4>
          <ul>
            <li><strong>Native Staking:</strong> قفل کردن کوین‌هایی مثل ETH، SOL یا ATOM برای امنیت شبکه (معمولاً ۳٪ تا ۷٪ سالانه).</li>
            <li><strong>Liquid Staking (<span class="ltr mono">stETH / jitoSOL</span>):</strong> ارزتان را استیک می‌کنید و یک رسید قابل استفاده در دیفای می‌گیرید تا نقدینگی‌تان قفل نماند (ریسک قرارداد هوشمند اضافه می‌شود!).</li>
          </ul>
        </div>
        <div class="ch8-card">
          <h4>فرق ساده <span class="ltr mono">APR</span> و <span class="ltr mono">APY</span>:</h4>
          <ul>
            <li><strong><span class="ltr mono">APR</span>:</strong> نرخ سالانه <strong>ساده</strong> — سودتان دوباره روی اصل اضافه نمی‌شود.</li>
            <li><strong><span class="ltr mono">APY</span>:</strong> نرخ سالانه <strong>مرکب</strong> — سود هر دوره به اصل اضافه می‌شود و سود روی سود می‌سازد!</li>
          </ul>
        </div>
      </div>

      <div class="sub-card" style="background:var(--bg-surface)">
        <h3 style="margin-bottom:12px">ماشین‌حساب واقعی رشد سود ساده (<span class="ltr mono">APR</span>) در برابر مرکب (<span class="ltr mono">APY</span>)</h3>
        <div class="ch8-grid-3" style="margin-top:0">
          <div class="field">
            <label for="ch8Prin">سرمایه اولیه ($)</label>
            <input type="number" id="ch8Prin" class="input mono" value="1000" min="10" />
          </div>
          <div class="field">
            <label for="ch8Apr">نرخ سود سالانه APR (%)</label>
            <input type="number" step="0.5" id="ch8Apr" class="input mono" value="10" min="1" max="200" />
          </div>
          <div class="field">
            <label for="ch8Years">مدت زمان (سال)</label>
            <select id="ch8Years" class="input mono">
              <option value="1">1 Year</option>
              <option value="2" selected>2 Years</option>
              <option value="3">3 Years</option>
              <option value="5">5 Years</option>
            </select>
          </div>
        </div>

        <div class="ch8-grid-3" id="ch8YieldStats"></div>
        <div id="ch8YieldWarn" style="margin-top:12px"></div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 8.4: AMM, Liquidity Pools & Slippage
    ============================================================ -->
    <div class="lesson-panel" data-ch8-panel="3">
      <div class="lesson-head">
        <span class="chip chip-blue">درس ۴ از ۱۰ • قلب صرافی‌های غیرمتمرکز</span>
        <h2><span class="ltr mono">AMM</span>، استخر نقدینگی و تنظیم درست <span class="ltr mono">Slippage</span></h2>
        <p>در Uniswap یا Jupiter هیچ دفتر سفارشات کلاسیکی وجود ندارد! معامله شما با یک <strong>استخر دوتایی از توکن‌ها</strong> (مثلاً <span class="ltr mono">ETH / USDT</span>) و یک فرمول ریاضی بسیار ساده انجام می‌شود.</p>
      </div>

      <div class="illustration-box">
        <svg viewBox="0 0 740 165" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="26" y="42" width="170" height="80" rx="16" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
          <text x="111" y="78" text-anchor="middle" font-family="Vazirmatn" font-size="12.5" font-weight="800" fill="#1e3a8a">کاربر (معامله‌گر)</text>
          <text x="111" y="98" text-anchor="middle" font-family="JetBrains Mono" font-size="10.5" fill="#2563eb">+ USDT وارد می‌کند</text>

          <path class="ch8-flow" d="M196 82H256" stroke="#2563eb" stroke-width="4" stroke-linecap="round"/>

          <rect x="256" y="18" width="228" height="128" rx="22" fill="#ecfdf5" stroke="#059669" stroke-width="2.5"/>
          <text x="370" y="48" text-anchor="middle" font-family="Vazirmatn" font-size="13.5" font-weight="900" fill="#065f46">استخر نقدینگی (LP Pool)</text>
          <circle cx="330" cy="86" r="24" fill="#2563eb"/><text x="330" y="90" text-anchor="middle" font-family="JetBrains Mono" font-size="10" font-weight="700" fill="#fff">ETH</text>
          <circle cx="410" cy="86" r="24" fill="#059669"/><text x="410" y="90" text-anchor="middle" font-family="JetBrains Mono" font-size="10" font-weight="700" fill="#fff">USDT</text>
          <text x="370" y="132" text-anchor="middle" font-family="JetBrains Mono" font-size="11" font-weight="700" fill="#065f46">x × y = k  |  0.3% Fee -> LP</text>

          <path class="ch8-flow" d="M484 82H544" stroke="#059669" stroke-width="4" stroke-linecap="round"/>

          <rect x="544" y="42" width="170" height="80" rx="16" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
          <text x="629" y="78" text-anchor="middle" font-family="Vazirmatn" font-size="12.5" font-weight="800" fill="#065f46">دریافت توکن</text>
          <text x="629" y="98" text-anchor="middle" font-family="JetBrains Mono" font-size="10.5" fill="#059669">ETH -> کیف پول شما</text>
        </svg>
      </div>

      <div class="ch8-grid-2">
        <div class="ch8-card">
          <h4>تنظیم درست <span class="ltr mono">Slippage Tolerance</span> (ضدربات!):</h4>
          <ul>
            <li>برای ارزهای بزرگ (ETH, BTC, USDC): <strong>۰.۱٪ تا ۰.۵٪</strong>.</li>
            <li>هرگز روی <strong>۵٪ یا ۱۰٪</strong> نگذارید! ربات‌های ساندویچ (<span class="ltr mono">MEV Bots</span>) قبل و بعد از تراکنش شما می‌خرند/می‌فروشند و همان اختلاف ۵٪ را از جیبتان می‌دزدند!</li>
          </ul>
        </div>
        <div class="ch8-card">
          <h4>تفاوت <span class="ltr mono">Price Impact</span> با <span class="ltr mono">Fee</span>:</h4>
          <p style="font-size:0.85rem;color:var(--text-secondary)">
            اگر استخر یک میم‌کوین فقط ۲۰ هزار دالر نقدینگی داشته باشد و شما ۵ هزار دالر خرید بزنید، خود خرید شما قیمت را شدیداً خراب می‌کند (<span class="ltr mono">Price Impact &gt; 15%</span>!). همیشه قبل از Confirm، عدد Price Impact را نگاه کنید.
          </p>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 8.5: Impermanent Loss (IL) Live Simulator Lab #2
    ============================================================ -->
    <div class="lesson-panel" data-ch8-panel="4">
      <div class="lesson-head">
        <span class="chip chip-amber">درس ۵ از ۱۰ • آزمایشگاه منحصربه‌فرد #۲</span>
        <h2>قاتل پنهان استخرهای نقدینگی: ضرر ناپایدار (<span class="ltr mono">Impermanent Loss</span>)</h2>
        <p>قبل از اینکه دو ارز (مثلاً <span class="ltr mono">ETH + USDT</span>) را در یک استخر بگذارید، اسلایدر پایین را تکان دهید تا ببینید وقتی قیمت ETH دو یا سه برابر شود، چرا ممکن است <strong>پول داخل استخر از نگهداری ساده کمتر باشد!</strong></p>
      </div>

      <div class="sub-card" style="background:var(--bg-surface)">
        <div class="ch8-grid-2" style="margin-top:0;align-items:end">
          <div>
            <div style="display:flex;justify-content:space-between;font-size:0.86rem;font-weight:800;margin-bottom:6px">
              <label for="ch8IlSlider">تغییر قیمت ارز اول (مثلاً ETH):</label>
              <span class="chip chip-blue mono" id="ch8IlChangeBadge">+100% (2x)</span>
            </div>
            <input type="range" id="ch8IlSlider" class="ch8-slider" min="-75" max="400" step="5" value="100" />
          </div>
          <div class="field">
            <label for="ch8IlFees">کارمزد تخمینی دریافت‌شده از استخر ($ روی سرمایه $1,000)</label>
            <input type="number" id="ch8IlFees" class="input mono" value="40" min="0" />
          </div>
        </div>

        <div class="ch8-grid-3" id="ch8IlStats"></div>
        <div class="ch8-stage" id="ch8IlSvgWrap"></div>
      </div>

      <div class="callout emerald">
        <svg class="icon" style="color:var(--emerald);margin-top:2px"><use href="#i-info"></use></svg>
        <div>
          <h4>کی ضرر ناپایدار تقریباً صفر است؟</h4>
          <p>در استخرهای هم‌قیمت — مثل <strong><span class="ltr mono">USDC / USDT</span></strong> یا <strong><span class="ltr mono">stETH / ETH</span></strong> — چون نسبت قیمت دو ارز تقریباً ثابت می‌ماند، IL نزدیک صفر است! (فقط ریسک باگ قرارداد هوشمند و دی‌پگ باقی می‌ماند.)</p>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 8.6: Lending & Borrowing + Health Factor Lab #3
    ============================================================ -->
    <div class="lesson-panel" data-ch8-panel="5">
      <div class="lesson-head">
        <span class="chip chip-blue">درس ۶ از ۱۰ • آزمایشگاه زنده #۳</span>
        <h2>وام‌دهی و وام‌گیری (<span class="ltr mono">Aave</span>) + شبیه‌ساز <span class="ltr mono">Health Factor</span></h2>
        <p>اگر <span class="ltr mono">ETH</span> دارید ولی دالر نیاز دارید و نمی‌خواهید اتریومتان را بفروشید، می‌توانید آن را وثیقه بگذارید و USDT قرض بگیرید! ولی مراقب <strong>ضریب سلامت (<span class="ltr mono">Health Factor</span>)</strong> باشید:</p>
      </div>

      <div class="sub-card" style="background:var(--bg-surface)">
        <div style="margin-bottom:14px">
          <div style="display:flex;justify-content:space-between;font-size:0.86rem;font-weight:800;margin-bottom:6px">
            <span>فرض: وثیقه اولیه = <strong>$1,000 ETH</strong> | وام گرفته‌شده = <strong>$450 USDT</strong> (آستانه لیکوییدیشن: 80%)</span>
            <span class="chip chip-blue mono" id="ch8HfDropBadge">افت ETH: -20%</span>
          </div>
          <input type="range" id="ch8HfSlider" class="ch8-slider" min="0" max="60" step="1" value="20" />
        </div>

        <div class="ch8-grid-3">
          <div class="ch8-stat"><div class="lbl">ارزش فعلی وثیقه ETH</div><div class="num" id="ch8HfCollat">$800</div></div>
          <div class="ch8-stat"><div class="lbl">Health Factor</div><div class="num" id="ch8HfVal">1.42</div></div>
          <div class="ch8-stat"><div class="lbl">وضعیت وام</div><div id="ch8HfStatus" style="font-size:0.9rem;font-weight:800;margin-top:6px"></div></div>
        </div>
        <div class="bar-track" style="height:12px;margin-top:16px"><div class="bar-fill" id="ch8HfBar" style="width:65%"></div></div>
      </div>

      <div class="ch8-card" style="margin-top:16px">
        <h4>قانون امن وام‌گیری در دیفای:</h4>
        <p style="font-size:0.86rem;color:var(--text-secondary)">
          چون بازار کریپتو می‌تواند یک‌شبه ۲۰٪ تا ۳۰٪ بریزد، حرفه‌ای‌ها معمولاً <strong><span class="ltr mono">Health Factor</span> را بالای ۲.۰</strong> نگه می‌دارند (یعنی روی $1,000 وثیقه، بیشتر از $350–$400 وام نمی‌گیرند!) تا در خواب لیکویید نشوند.
        </p>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 8.7: DeFi Protocol Safety Grader Lab #4
    ============================================================ -->
    <div class="lesson-panel" data-ch8-panel="6">
      <div class="lesson-head">
        <span class="chip chip-rose">درس ۷ از ۱۰ • آزمایشگاه زنده #۴</span>
        <h2>ماتریس ۵ ریسک دیفای + ارزیاب امنیت پروتکل (0 تا 100)</h2>
        <p>قبل از گذاشتن حتی ۵۰ دالر در یک پروتکل دیفای جدید، این ۶ معیار را تیک بزنید تا نمره امنیت آن محاسبه شود!</p>
      </div>

      <div class="sub-card" style="background:var(--bg-surface)">
        <div class="ch8-grid-2" style="align-items:start;margin-top:0">
          <div style="display:flex;flex-direction:column;gap:8px" id="ch8AuditList"></div>
          <div class="ch8-card" style="text-align:center">
            <div class="ch8-ring" id="ch8AuditRing">۰</div>
            <h4 id="ch8AuditTitle">پروتکل هنوز بررسی نشده</h4>
            <p id="ch8AuditDesc" style="font-size:0.84rem;color:var(--text-secondary)"></p>
          </div>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 8.8: 7 Rare Pro DeFi Secrets
    ============================================================ -->
    <div class="lesson-panel" data-ch8-panel="7">
      <div class="lesson-head">
        <span class="chip chip-amber">درس ۸ از ۱۰ • بخش طلایی فصل هشتم</span>
        <h2>۷ راز و ترفند مخفی دیفای که تازه‌کارها نمی‌دانند</h2>
        <p>این بخش می‌تواند بارها پولتان را از تله‌های سود جعلی، کارمزد بالا و حملات MEV نجات دهد.</p>
      </div>

      <div id="ch8SecretsWrap"></div>
      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 8.9: 4 DeFi Yield Traps + 8 Practical Missions
    ============================================================ -->
    <div class="lesson-panel" data-ch8-panel="8">
      <div class="lesson-head">
        <span class="chip chip-rose">درس ۹ از ۱۰ • چالش و مأموریت عملی</span>
        <h2>بخش اول: ۴ پیشنهاد واقعی دیفای (امن است یا تله؟)</h2>
        <p>با دانش این فصل تصمیم بگیرید کدام فرصت منطقی است و کدام یکی دام!</p>
      </div>

      <div style="margin-bottom:12px">
        <span class="chip chip-emerald" id="ch8TrapScore">امتیاز شما: ۰ از ۴</span>
      </div>
      <div class="ch8-grid-2" id="ch8TrapsGrid" style="margin-bottom:28px"></div>

      <div style="padding-top:20px;border-top:1px solid var(--border)">
        <h3 style="font-size:1.15rem;font-weight:900;margin-bottom:6px">بخش دوم: ۸ مأموریت عملی فصل هشتم</h3>
        <div style="margin-bottom:14px">
          <div style="display:flex;justify-content:space-between;font-size:0.82rem;font-weight:700;margin-bottom:6px">
            <span>پیشرفت مأموریت‌ها</span>
            <span id="ch8MissionPct">۰٪</span>
          </div>
          <div class="bar-track" style="height:10px"><div class="bar-fill" id="ch8MissionBar" style="width:0%"></div></div>
        </div>
        <div style="display:flex;flex-direction:column;gap:9px" id="ch8MissionsList"></div>

        <div class="cert-banner" id="ch8MissionBanner">
          <div style="display:flex;align-items:center;gap:16px">
            <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
              <circle cx="32" cy="28" r="22" fill="#059669"/>
              <path d="M22 28l7 7 13-13" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M22 46l-4 14 14-7 14 7-4-14" fill="#2563eb"/>
            </svg>
            <div>
              <h3 style="font-size:1.06rem;font-weight:900">آفرین! تمام ۸ مأموریت دیفای فصل ۸ تکمیل شد</h3>
              <p style="font-size:0.85rem;color:var(--text-secondary)">حالا سود واقعی و منطقی را از وعده‌های توخالی می‌شناسید!</p>
            </div>
          </div>
          <button class="btn btn-emerald btn-sm" id="ch8GoQuizBtn">رفتن به آزمون نهایی</button>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 8.10: Comprehensive 8-Question Quiz
    ============================================================ -->
    <div class="lesson-panel" data-ch8-panel="9">
      <div class="lesson-head">
        <span class="chip chip-emerald">درس ۱۰ از ۱۰ • آزمون نهایی فصل هشتم</span>
        <h2>آزمون جامع دیفای، استیبل‌کوین و درآمد غیرفعال (۸ سوال)</h2>
        <p>هدف قبولی حداقل ۸۰٪ (۷ پاسخ درست از ۸ سوال) است.</p>
      </div>

      <div id="ch8QuizWrap"></div>

      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px">
        <button class="btn btn-primary" id="ch8GradeQuiz"><svg class="icon icon-sm"><use href="#i-check-circle"></use></svg>بررسی پاسخ‌ها و دیدن نمره</button>
        <button class="btn btn-secondary" id="ch8ResetQuiz"><svg class="icon icon-sm"><use href="#i-refresh"></use></svg>شروع مجدد</button>
      </div>

      <div class="cert-banner" id="ch8QuizBanner">
        <div>
          <h3 id="ch8QuizTitle" style="font-size:1.1rem;font-weight:900"></h3>
          <p id="ch8QuizDesc" style="font-size:0.87rem;color:var(--text-secondary)"></p>
        </div>
        <div style="font-size:2rem;font-weight:900;color:var(--emerald)" id="ch8QuizPct"></div>
      </div>

      <div class="lesson-footer"></div>
    </div>
  `;

  contentPad.appendChild(view);

  /* =====================================================================
     Navigation Integration
  ===================================================================== */
  function updateCh8Progress() {
    const pct = Math.round((ch8DoneLessons.size / ch8Lessons.length) * 100);
    document.getElementById('ch8ProgressText').textContent = _toFa(pct) + '٪';
    document.getElementById('ch8ProgressBar').style.width = pct + '%';
    document.getElementById('ch8StatusBadge').textContent = pct === 100 ? 'تکمیل شده' : pct > 0 ? 'در حال یادگیری' : 'درآمد هوشمند';
    if (view.classList.contains('active')) {
      const sideTitle = document.querySelector('.side-progress-top span:first-child');
      const sidePct = document.getElementById('sideProgressPct');
      const sideBar = document.getElementById('sideProgressBar');
      if (sideTitle) sideTitle.textContent = 'پیشرفت فصل هشتم';
      if (sidePct) sidePct.textContent = _toFa(pct) + '٪';
      if (sideBar) sideBar.style.width = pct + '%';
    }
  }

  function renderCh8Tabs() {
    document.getElementById('ch8TabsStrip').innerHTML = ch8Lessons.map((l, i) => `
      <button class="lesson-pill ${i === ch8Current ? 'active' : ''} ${ch8DoneLessons.has(i) ? 'done' : ''}" data-ch8-tab="${i}">
        <svg class="icon icon-sm" style="width:15px;height:15px"><use href="#${ch8DoneLessons.has(i) && i !== ch8Current ? 'i-check-circle' : l.icon}"></use></svg>
        <span>${_toFa(i + 1)}. ${l.title}</span>
      </button>
    `).join('');
    view.querySelectorAll('[data-ch8-tab]').forEach(b => b.addEventListener('click', () => setCh8Lesson(Number(b.dataset.ch8Tab))));
  }

  function renderCh8SidebarLessons() {
    const nav = document.getElementById('sideLessonsNav');
    const title = document.querySelector('#sideLessonsGroup .side-group-title');
    if (title) title.textContent = 'درس‌های فصل هشتم';
    if (!nav) return;
    nav.innerHTML = ch8Lessons.map((l, i) => `
      <button class="side-item ${i === ch8Current ? 'active' : ''}" data-ch8-side="${i}">
        <span class="side-item-left">
          <span class="side-check ${ch8DoneLessons.has(i) ? 'done' : ''}">
            <svg class="icon" style="width:11px;height:11px;stroke-width:3"><use href="#i-check"></use></svg>
          </span>
          <span class="side-item-text">${_toFa(i + 1)}. ${l.title}</span>
        </span>
      </button>
    `).join('');
    nav.querySelectorAll('[data-ch8-side]').forEach(b => b.addEventListener('click', () => openChapter8(Number(b.dataset.ch8Side))));
  }

  function renderCh8Footers() {
    view.querySelectorAll('.lesson-panel').forEach((panel, i) => {
      const footer = panel.querySelector('.lesson-footer');
      const isLast = i === ch8Lessons.length - 1;
      footer.innerHTML = `
        <div>
          ${i > 0
            ? `<button class="btn btn-secondary btn-sm" data-ch8-prev="${i - 1}"><svg class="icon icon-sm"><use href="#i-arrow-right"></use></svg>درس قبلی</button>`
            : `<button class="btn btn-secondary btn-sm" data-ch8-home="1"><svg class="icon icon-sm"><use href="#i-home"></use></svg>بازگشت به داشبورد</button>`
          }
        </div>
        <div>
          ${isLast
            ? `<button class="btn btn-emerald btn-sm" data-ch8-finish="1"><svg class="icon icon-sm"><use href="#i-check-circle"></use></svg>تکمیل فصل هشتم و بازگشت به داشبورد</button>`
            : `<button class="btn btn-primary btn-sm" data-ch8-next="${i}">تکمیل و درس بعدی<svg class="icon icon-sm"><use href="#i-arrow-left"></use></svg></button>`
          }
        </div>
      `;
    });
    view.querySelectorAll('[data-ch8-prev]').forEach(b => b.addEventListener('click', () => setCh8Lesson(Number(b.dataset.ch8Prev))));
    view.querySelectorAll('[data-ch8-home]').forEach(b => b.addEventListener('click', () => window.openDashboard()));
    view.querySelectorAll('[data-ch8-next]').forEach(b => b.addEventListener('click', () => {
      const i = Number(b.dataset.ch8Next);
      ch8DoneLessons.add(i);
      localStorage.setItem(CH8_KEYS.lessons, JSON.stringify([...ch8DoneLessons]));
      updateCh8Progress();
      setCh8Lesson(i + 1);
      _toast(`درس «${ch8Lessons[i].title}» تکمیل شد`);
    }));
    view.querySelectorAll('[data-ch8-finish]').forEach(b => b.addEventListener('click', () => {
      ch8DoneLessons.add(ch8Lessons.length - 1);
      localStorage.setItem(CH8_KEYS.lessons, JSON.stringify([...ch8DoneLessons]));
      updateCh8Progress();
      window.openDashboard();
      _toast('تبریک! تمام ۱۰ درس فصل هشتم تکمیل شد');
    }));
  }

  function setCh8Lesson(idx) {
    ch8Current = Math.max(0, Math.min(ch8Lessons.length - 1, idx));
    view.querySelectorAll('.lesson-panel').forEach((p, i) => p.classList.toggle('active', i === ch8Current));
    const bc = document.getElementById('breadcrumbs');
    if (bc) {
      bc.innerHTML = `<button id="ch8CrumbHome">داشبورد</button><span>/</span><span>فصل ۸</span><span>/</span><strong>${ch8Lessons[ch8Current].title}</strong>`;
      document.getElementById('ch8CrumbHome').addEventListener('click', () => window.openDashboard());
    }
    renderCh8Tabs();
    renderCh8SidebarLessons();
    renderCh8Footers();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openChapter8(lessonIdx = ch8Current) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.querySelectorAll('.sidebar .side-item').forEach(b => b.classList.remove('active'));
    view.classList.add('active');
    document.getElementById('navChapter8')?.classList.add('active');
    const backBtn = document.getElementById('btnBackDashTop');
    if (backBtn) backBtn.style.display = 'inline-flex';
    setCh8Lesson(lessonIdx);
    updateCh8Progress();
    document.getElementById('sidebar')?.classList.remove('open');
    document.getElementById('sidebarBackdrop')?.classList.remove('open');
  }

  if (typeof window.registerChapter === 'function') window.registerChapter(8, openChapter8);
  else window.openChapter8 = openChapter8;

  /* =====================================================================
     LAB #1: APR vs APY Calculator
  ===================================================================== */
  function updateYieldCalc() {
    const p = Math.max(10, parseFloat(document.getElementById('ch8Prin').value) || 1000);
    const apr = Math.max(0.1, parseFloat(document.getElementById('ch8Apr').value) || 10) / 100;
    const yrs = Number(document.getElementById('ch8Years').value) || 2;

    const simpleFinal = p * (1 + apr * yrs);
    const compoundFinal = p * Math.pow(1 + apr / 12, 12 * yrs);
    const apyPct = (Math.pow(1 + apr / 12, 12) - 1) * 100;

    document.getElementById('ch8YieldStats').innerHTML = `
      <div class="ch8-stat"><div class="lbl">سود ساده (APR)</div><div class="num" style="color:var(--blue)">$${simpleFinal.toFixed(0)}</div></div>
      <div class="ch8-stat"><div class="lbl">سود مرکب ماهانه (APY: ${apyPct.toFixed(1)}%)</div><div class="num" style="color:var(--emerald)">$${compoundFinal.toFixed(0)}</div></div>
      <div class="ch8-stat"><div class="lbl">برتری سود مرکب</div><div class="num" style="color:var(--amber)">+$${(compoundFinal - simpleFinal).toFixed(0)}</div></div>
    `;
    const warn = document.getElementById('ch8YieldWarn');
    if (apr * 100 > 18) {
      warn.innerHTML = `<div class="callout rose" style="margin:0"><svg class="icon" style="color:var(--rose)"><use href="#i-alert"></use></svg><div><h4>هشدار پایداری سود!</h4><p>سود سالانه بالای ۱۸٪ معمولاً از «چاپ توکن جدید» یا ریسک بسیار بالا تأمین می‌شود. همیشه بپرسید: <strong>دقیقاً چه کسی این سود را پرداخت می‌کند؟</strong></p></div></div>`;
    } else {
      warn.innerHTML = `<div class="callout emerald" style="margin:0"><svg class="icon" style="color:var(--emerald)"><use href="#i-check-circle"></use></svg><div><h4>نرخ در محدوده منطقی بازار</h4><p>در پروتکل‌های معتبر (مثل Aave یا استیکینگ بومی)، نرخ‌های ۳٪ تا ۱۲٪ معمولاً پشتوانه واقعی از تقاضای وام یا امنیت شبکه دارند.</p></div></div>`;
    }
  }
  ['ch8Prin', 'ch8Apr', 'ch8Years'].forEach(id => document.getElementById(id).addEventListener('input', updateYieldCalc));
  updateYieldCalc();

  /* =====================================================================
     LAB #2: Impermanent Loss (IL) Live Simulator
  ===================================================================== */
  function updateIL() {
    const chg = Number(document.getElementById('ch8IlSlider').value);
    const fees = Math.max(0, parseFloat(document.getElementById('ch8IlFees').value) || 0);
    const r = Math.max(0.05, 1 + chg / 100);
    document.getElementById('ch8IlChangeBadge').textContent = `${chg >= 0 ? '+' : ''}${chg}% (${r.toFixed(2)}x)`;

    // Standard constant product x*y=k starting with $500 Token A + $500 USDT = $1000
    const hodlVal = 500 * r + 500;
    const ilRatio = (2 * Math.sqrt(r)) / (1 + r) - 1; // negative
    const lpVal = hodlVal * (1 + ilRatio);
    const lpPlusFees = lpVal + fees;
    const netDiff = lpPlusFees - hodlVal;

    document.getElementById('ch8IlStats').innerHTML = `
      <div class="ch8-stat"><div class="lbl">ارزش اگر فقط HODL می‌کردید</div><div class="num" style="color:var(--blue)">$${hodlVal.toFixed(0)}</div></div>
      <div class="ch8-stat"><div class="lbl">ضرر ناپایدار (IL)</div><div class="num" style="color:var(--rose)">${(ilRatio * 100).toFixed(2)}%</div></div>
      <div class="ch8-stat"><div class="lbl">LP + کارمزد (نتیجه نهایی)</div><div class="num" style="color:${netDiff >= 0 ? 'var(--emerald)' : 'var(--rose)'}">$${lpPlusFees.toFixed(0)}</div></div>
    `;

    const maxV = Math.max(hodlVal, lpPlusFees, 1000);
    const hW = (hodlVal / maxV) * 440;
    const lW = (lpPlusFees / maxV) * 440;
    document.getElementById('ch8IlSvgWrap').innerHTML = `
      <svg viewBox="0 0 640 120" fill="none">
        <text x="16" y="40" font-family="Vazirmatn" font-size="12" font-weight="800" fill="var(--text-primary)">فقط HODL</text>
        <rect x="115" y="22" width="${hW.toFixed(1)}" height="28" rx="8" fill="#2563eb"/>
        <text x="${(124 + hW).toFixed(1)}" y="41" font-family="JetBrains Mono" font-size="12" font-weight="800" fill="#2563eb">$${hodlVal.toFixed(0)}</text>

        <text x="16" y="86" font-family="Vazirmatn" font-size="12" font-weight="800" fill="var(--text-primary)">LP + کارمزد</text>
        <rect x="115" y="68" width="${lW.toFixed(1)}" height="28" rx="8" fill="${netDiff >= 0 ? '#059669' : '#e11d48'}"/>
        <text x="${(124 + lW).toFixed(1)}" y="87" font-family="JetBrains Mono" font-size="12" font-weight="800" fill="${netDiff >= 0 ? '#059669' : '#e11d48'}">$${lpPlusFees.toFixed(0)}</text>
      </svg>
      <div style="font-size:0.82rem;color:${netDiff >= 0 ? 'var(--emerald)' : 'var(--rose)'};font-weight:700;margin-top:6px">
        ${netDiff >= 0 ? `کارمزد استخر از ضرر ناپایدار جلو زده (+$${netDiff.toFixed(1)} سود خالص بیشتر از HODL)!` : `حتی با کارمزد $${fees}، از HODL ساده $${Math.abs(netDiff).toFixed(1)} کمتر دارید!`}
      </div>
    `;
  }
  ['ch8IlSlider', 'ch8IlFees'].forEach(id => document.getElementById(id).addEventListener('input', updateIL));
  updateIL();

  /* =====================================================================
     LAB #3: Health Factor Simulator (Lending)
  ===================================================================== */
  function updateHF() {
    const drop = Number(document.getElementById('ch8HfSlider').value);
    const collat = 1000 * (1 - drop / 100);
    const debt = 450;
    const liqThreshold = 0.8;
    const hf = (collat * liqThreshold) / debt;

    document.getElementById('ch8HfDropBadge').textContent = `افت ETH: -${drop}%`;
    document.getElementById('ch8HfCollat').textContent = `$${collat.toFixed(0)}`;
    const hfEl = document.getElementById('ch8HfVal');
    hfEl.textContent = hf.toFixed(2);
    const status = document.getElementById('ch8HfStatus');
    const bar = document.getElementById('ch8HfBar');
    bar.style.width = Math.min(100, Math.max(4, (hf / 2.2) * 100)) + '%';

    if (hf >= 1.5) {
      hfEl.style.color = 'var(--emerald)'; status.style.color = 'var(--emerald)'; status.textContent = 'امن و سالم'; bar.className = 'bar-fill';
    } else if (hf > 1.0) {
      hfEl.style.color = 'var(--amber)'; status.style.color = 'var(--amber)'; status.textContent = 'هشدار! وثیقه اضافه کنید'; bar.className = 'bar-fill amber';
    } else {
      hfEl.style.color = 'var(--rose)'; status.style.color = 'var(--rose)'; status.textContent = 'لیکویید شد! (Liquidated)'; bar.className = 'bar-fill rose';
    }
  }
  document.getElementById('ch8HfSlider').addEventListener('input', updateHF);
  updateHF();

  /* =====================================================================
     LAB #4: DeFi Protocol Safety Grader (0-100)
  ===================================================================== */
  const auditChecks = [
    ['a1', 'بیش از ۱ سال سابقه فعال بدون هک بزرگ (Battle-Tested)', 25],
    ['a2', 'ممیزی امنیتی (Audit) معتبر توسط شرکت‌های شناخته‌شده', 20],
    ['a3', 'نقدینگی واقعی (TVL) بالای ۵۰ میلیون دالر در DeFiLlama', 15],
    ['a4', 'کلید مدیریت (Admin) تحت Multisig و Timelock است', 15],
    ['a5', 'منبع سود کاملاً واقعی (Real Yield) و نرخ منطقی است', 15],
    ['a6', 'متن قرارداد شفاف و Open-Source است', 10]
  ];
  const auditOn = new Set(['a1', 'a2']);
  function renderAudit() {
    document.getElementById('ch8AuditList').innerHTML = auditChecks.map(([id, label, w]) => `
      <div class="ch8-check-row ${auditOn.has(id) ? 'on' : ''}" data-c8a="${id}">
        <span>${label}</span>
        <span class="mono">+${w}</span>
      </div>
    `).join('');
    view.querySelectorAll('[data-c8a]').forEach(el => el.addEventListener('click', () => {
      const id = el.dataset.c8a;
      if (auditOn.has(id)) auditOn.delete(id); else auditOn.add(id);
      renderAudit();
    }));
    const score = auditChecks.reduce((sum, [id, , w]) => sum + (auditOn.has(id) ? w : 0), 0);
    const ring = document.getElementById('ch8AuditRing');
    ring.textContent = _toFa(score);
    const col = score >= 80 ? 'var(--emerald)' : score >= 50 ? 'var(--amber)' : 'var(--rose)';
    ring.style.borderColor = col; ring.style.color = col;
    document.getElementById('ch8AuditTitle').textContent =
      score >= 80 ? 'پروتکل درجه‌یک (مناسب بررسی با سقف سرمایه)' :
      score >= 50 ? 'ریسک متوسط — فقط مبلغ کوچک و قابل چشم‌پوشی' : 'پرریسک / مشکوک — پولتان را اینجا نگذارید!';
    document.getElementById('ch8AuditDesc').textContent = 'حتی پروتکل‌های ۹۵ امتیازی هم صفر درصد ریسک نیستند؛ همیشه سرمایه را تقسیم کنید.';
  }
  renderAudit();

  /* =====================================================================
     7 Rare Pro DeFi Secrets
  ===================================================================== */
  const ch8Secrets = [
    ['قانون طلایی سود واقعی (Real Yield vs Ponzinomics)', 'اگر نفهمی سود از کجا می‌آید، خودت منبع سود هستی!', 'در دیفای فقط ۲ نوع سود وجود دارد: (۱) سود واقعی از کارمزد کاربران یا بهره وام‌گیرندگان (پایدار)، (۲) چاپ بی‌رویه توکن پروژه (که با تورم سقوط می‌کند!).'],
    ['فرار از ربات‌های ساندویچ (MEV Protection)', 'چطور Slippage بالا پولتان را می‌بلعد؟', 'روی DEX همیشه Slippage را پایین (۰.۱٪–۰.۵٪) نگه دارید و در شبکه‌هایی مثل اتریوم می‌توانید از RPC ضد-MEV (مثل Flashbots Protect داخل Rabby/MetaMask) استفاده کنید.'],
    ['استفاده از DEX Aggregator به‌جای یک صرافی تکی', 'قیمت بهتر در ۱ کلیک', 'سایت‌هایی مثل 1inch، Matcha، ParaSwap و Jupiter (روی Solana) همزمان قیمت ده‌ها استخر را مقایسه می‌کنند و بهترین مسیر تبدیل را به شما می‌دهند.'],
    ['تله دوره قفل استیکینگ (Unbonding Period)', 'وقتی بازار می‌ریزد، می‌توانید خارج شوید؟', 'در بعضی شبکه‌ها وقتی Unstake می‌زنید، پولتان ۱۴ تا ۲۸ روز قفل می‌ماند! اگر وسط یک ریزش شدید نیاز به فروش فوری داشتید، دستتان بسته است.'],
    ['ریاضی کارمزد روی مبالغ کوچک (Gas Eats Yield)', 'چرا ۵۰ دالر را در اتریوم اصلی استیک نکنیم؟', 'اگر روی ۵۰ دالر سالانه ۲.۵ دالر سود بگیرید ولی کارمزد ورود و خروجش ۱۵ دالر باشد، خالص ضرر کرده‌اید! برای مبالغ کوچک فقط روی لایه دوم‌ها (Arbitrum / Base) یا Solana یا BNB کار کنید.'],
    ['سقف ریسک روی هر پروتکل (Protocol Cap)', 'حتی بهترین قرارداد هم ممکن است هک شود', 'حرفه‌ای‌ها معمولاً روی هیچ پروتکل دیفای واحدی (حتی غول‌های بازار) بیش از ۱۵٪ تا ۲۵٪ کل سبد دیفای خود را قفل نمی‌کنند.'],
    ['تله نرخ مصرف ۱۰۰٪ در استخرهای وام (Utilization Lockup)', 'چرا بعضی وقت‌ها دکمه Withdraw کار نمی‌کند؟', 'اگر تمام موجودی نقد USDT یک استخر وام قرض داده شده باشد (Utilization نزدیک ۱۰۰٪)، شما تا زمانی که وام‌گیرندگان تسویه نکنند یا سپرده‌گذار جدید نیاید نمی‌توانید برداشت بزنید!']
  ];
  document.getElementById('ch8SecretsWrap').innerHTML = ch8Secrets.map(([t, s, body], i) => `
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
     4 DeFi Yield Trap Mockups
  ===================================================================== */
  const ch8Traps = [
    { who: 'NewYieldFarm.xyz', ch: 'تبلیغ تلگرامی', msg: '«روی استیبل‌کوین USDT سود روزانه ۲٪ (سالانه بیش از ۷۰۰٪ APY!) بدون هیچ ریسکی بگیرید!»', bad: true, exp: 'پانزی کلاسیک! هیچ فعالیت اقتصادی قانونی و پایداری سود روزانه ۲٪ روی دالر نمی‌دهد.' },
    { who: 'Aave v3 (Arbitrum)', ch: 'پروتکل باسابقه', msg: '«واریز USDC با سود متغیر ۵.۴٪ سالانه ناشی از تقاضای واقعی وام‌گیرندگان — با سابقه چندساله و بدون قفل.»', bad: false, exp: 'نمونه استاندارد Real Yield منطقی در دیفای (همچنان سقف ریسک پروتکل را رعایت کنید).' },
    { who: 'DEX Swap Popup', ch: 'تنظیمات سواپ', msg: 'برای انجام سریع‌تر خرید یک میم‌کوین کوچک، گزینه Slippage را روی ۱۲٪ قرار داده‌اید.', bad: true, exp: 'دعوتنامه مستقیم برای ربات‌های MEV Sandwich تا بخش بزرگی از خریدتان را بدزدند!' },
    { who: 'استخر ETH / USDT', ch: 'وعده APR ۴۵٪', msg: '«۵۰۰ دالر ETH + ۵۰۰ دالر USDT بگذار، حتی اگر ETH ۳ برابر شود پولت تضمین‌شده بیشتر از HODL است!»', bad: true, exp: 'دروغ! در رشد شدید ETH، ضرر ناپایدار (Impermanent Loss) می‌تواند کل کارمزدها را ببلعد.' }
  ];
  const c8TrapAns = {};
  document.getElementById('ch8TrapsGrid').innerHTML = ch8Traps.map((s, i) => `
    <div class="phone-mock">
      <div class="phone-notch"></div>
      <div class="phone-header">
        <div class="phone-avatar"><svg class="icon icon-sm"><use href="#i-coins"></use></svg></div>
        <div><div style="font-size:0.84rem;font-weight:800">${s.who}</div><div style="font-size:0.72rem;color:var(--text-muted)">${s.ch}</div></div>
      </div>
      <div class="chat-bubble">${s.msg}</div>
      <div style="display:flex;gap:8px;margin-top:auto">
        <button class="btn btn-rose btn-sm" style="flex:1" data-c8t="${i}" data-g="true">تله / پرخطر</button>
        <button class="btn btn-emerald btn-sm" style="flex:1" data-c8t="${i}" data-g="false">منطقی و سالم</button>
      </div>
      <div class="scam-fb" id="c8tfb-${i}"></div>
    </div>
  `).join('');
  view.querySelectorAll('[data-c8t]').forEach(btn => btn.addEventListener('click', () => {
    const i = Number(btn.dataset.c8t), ok = (btn.dataset.g === 'true') === ch8Traps[i].bad;
    c8TrapAns[i] = ok;
    const fb = document.getElementById(`c8tfb-${i}`);
    fb.className = `scam-fb show ${ok ? 'ok' : 'bad'}`;
    fb.textContent = (ok ? 'درست! ' : 'دقت بیشتر! ') + ch8Traps[i].exp;
    document.getElementById('ch8TrapScore').textContent = `امتیاز شما: ${_toFa(Object.values(c8TrapAns).filter(Boolean).length)} از ۴`;
  }));

  /* =====================================================================
     8 Practical Missions
  ===================================================================== */
  const ch8Missions = [
    ['c8m1', 'در ماشین‌حساب APR/APY (درس ۸.۳)، نرخ ۱۰٪ و ۴۰٪ را مقایسه کنید'],
    ['c8m2', 'در شبیه‌ساز ضرر ناپایدار (درس ۸.۵)، اثر رشد +200% را روی سرمایه استخر ببینید'],
    ['c8m3', 'در شبیه‌ساز Health Factor (درس ۸.۶)، نقطه دقیق لیکوییدیشن را پیدا کنید'],
    ['c8m4', 'در سایت defillama.com/yields نرخ واقعی سود USDC روی Arbitrum یا Aave را چک کنید'],
    ['c8m5', 'با ارزیاب امنیت (درس ۸.۷)، یک پروتکل معروف را امتیازدهی کنید'],
    ['c8m6', 'آدرس رسمی app.aave.com و app.uniswap.org را چک و بوکمارک کنید'],
    ['c8m7', 'تمام ۴ تله دیفای در درس ۸.۹ را با موفقیت تشخیص دهید'],
    ['c8m8', 'در آزمون جامع فصل هشتم حداقل نمره ۸۰٪ (۷ از ۸) بگیرید']
  ];
  function renderCh8Missions() {
    document.getElementById('ch8MissionsList').innerHTML = ch8Missions.map(([id, title]) => `
      <div class="mission-row ${ch8DoneMissions.has(id) ? 'done' : ''}" data-c8mid="${id}">
        <div class="check-box"><svg class="icon icon-sm" style="width:14px;height:14px;stroke-width:3"><use href="#i-check"></use></svg></div>
        <div class="m-title" style="font-size:0.89rem;font-weight:700">${title}</div>
      </div>
    `).join('');
    view.querySelectorAll('[data-c8mid]').forEach(r => r.addEventListener('click', () => {
      const id = r.dataset.c8mid;
      if (ch8DoneMissions.has(id)) ch8DoneMissions.delete(id); else ch8DoneMissions.add(id);
      localStorage.setItem(CH8_KEYS.missions, JSON.stringify([...ch8DoneMissions]));
      renderCh8Missions();
    }));
    const pct = Math.round((ch8DoneMissions.size / ch8Missions.length) * 100);
    document.getElementById('ch8MissionPct').textContent = _toFa(pct) + '٪';
    document.getElementById('ch8MissionBar').style.width = pct + '%';
    document.getElementById('ch8MissionBanner').classList.toggle('show', pct === 100);
  }
  document.getElementById('ch8GoQuizBtn').addEventListener('click', () => setCh8Lesson(9));
  renderCh8Missions();

  /* =====================================================================
     Comprehensive 8-Question Quiz
  ===================================================================== */
  const ch8QuizData = [
    ['تفاوت اصلی APR و APY چیست؟', ['هیچ فرقی ندارند', 'APR سود سالانه ساده است؛ APY سود مرکب (سود روی سود) را حساب می‌کند', 'APY همیشه کمتر است', 'APR فقط برای بیت‌کوین است'], 1, 'APY اثر سرمایه‌گذاری مجدد سودها را لحاظ می‌کند.'],
    ['کدام نوع استیبل‌کوین در تاریخ بیشترین ریسک فروپاشی کامل را نشان داده است؟', ['USDC', 'استیبل‌کوین‌های الگوریتمی بدون پشتوانه کامل ۱:۱ (مثل UST)', 'USDT', 'اوراق خزانه'], 1, 'فروپاشی Terra/UST نشان داد استیبل‌کوین الگوریتمی بدون پشتوانه واقعی می‌تواند یک‌شبه سقوط کند.'],
    ['«ضرر ناپایدار (Impermanent Loss)» چه زمانی رخ می‌دهد؟', ['وقتی قیمت دو ارز داخل استخر نقدینگی نسبت به هم شدیداً تغییر کند', 'وقتی کیف پول را ببندید', 'وقتی فقط USDT بخرید', 'در انتقال TRC20'], 0, 'تغییر نسبت قیمت باعث می‌شود استخر ارز رشدکرده را ارزان‌تر بفروشد و از HODL ساده عقب بمانید.'],
    ['در کدام استخر نقدینگی ضرر ناپایدار تقریباً صفر است؟', ['میم‌کوین / ETH', 'USDC / USDT (جفت‌های هم‌قیمت)', 'BTC / میم‌کوین', 'SOL / DOGE'], 1, 'چون قیمت دو استیبل‌کوین تقریباً همیشه نزدیک ۱ دالر می‌ماند.'],
    ['در یک وام دیفای (مثل Aave)، وقتی Health Factor به زیر ۱.۰۰ سقوط کند چه اتفاقی می‌افتد؟', ['سود دو برابر می‌شود', 'بخشی از وثیقه شما به صورت خودکار لیکویید (فروخته) می‌شود', 'وام بخشیده می‌شود', 'اتفاقی نمی‌افتد'], 1, 'همیشه Health Factor را با حاشیه امن (مثلاً بالای ۲.۰) نگه دارید.'],
    ['خطر قرار دادن Slippage روی ۱۲٪ هنگام سواپ در DEX چیست؟', ['سرعت کم می‌شود', 'ربات‌های MEV Sandwich می‌توانند بخش بزرگی از معامله شما را به ضررتان بخورند', 'کارمزد صفر می‌شود', 'حساب بلاک می‌شود'], 1, 'روی جفت‌های بزرگ از Slippage کوچک مثل ۰.۱٪ تا ۰.۵٪ استفاده کنید.'],
    ['اگر یک سایت جدید روی استیبل‌کوین سود ۵۰۰٪ سالانه وعده دهد، بهترین سوال اول چیست؟', ['چطور سریع‌تر وام بگیرم؟', 'دقیقاً چه کسی این سود واقعی را پرداخت می‌کند و از چه درآمدی می‌آید؟', 'چند تا ایموجی دارد؟', 'آیا لوگویش سبز است؟'], 1, 'اگر منبع واقعی سود مشخص نیست، معمولاً فقط پول کاربران جدید یا چاپ توکن بی‌ارزش است.'],
    ['چرا برای سرمایه ۵۰ دلاری نباید روی شبکه اصلی اتریوم (L1) استیک و جابه‌جایی زیاد انجام داد؟', ['چون سود ندارد', 'چون کارمزد گس‌فی ورود و خروج ممکن است از کل سود یک سال بیشتر شود', 'چون غیرقانونی است', 'چون کیف پول باز نمی‌شود'], 1, 'روی مبالغ کوچک همیشه به سراغ لایه دوم‌ها یا شبکه‌های کم‌کارمزد بروید.']
  ];
  let c8QAns = {}, c8QGraded = false;
  function renderCh8Quiz() {
    document.getElementById('ch8QuizWrap').innerHTML = ch8QuizData.map(([q, opts, ans, exp], qi) => `
      <div class="quiz-card">
        <div style="font-weight:800;font-size:0.93rem"><span class="chip chip-emerald" style="margin-left:8px">${_toFa(qi + 1)}</span>${q}</div>
        <div class="quiz-opts">
          ${opts.map((o, oi) => {
            let c = 'quiz-opt';
            if (!c8QGraded && c8QAns[qi] === oi) c += ' selected';
            if (c8QGraded && oi === ans) c += ' correct';
            else if (c8QGraded && c8QAns[qi] === oi && oi !== ans) c += ' wrong';
            return `<button class="${c}" data-c8qi="${qi}" data-c8oi="${oi}" ${c8QGraded ? 'disabled' : ''}>${o}</button>`;
          }).join('')}
        </div>
        <div class="quiz-exp ${c8QGraded ? 'show' : ''}"><strong>توضیح:</strong> ${exp}</div>
      </div>
    `).join('');
    view.querySelectorAll('.quiz-opt').forEach(b => b.addEventListener('click', () => {
      if (c8QGraded) return;
      c8QAns[Number(b.dataset.c8qi)] = Number(b.dataset.c8oi);
      renderCh8Quiz();
    }));
  }
  document.getElementById('ch8GradeQuiz').addEventListener('click', () => {
    if (Object.keys(c8QAns).length < ch8QuizData.length) return _toast('لطفاً به همه ۸ سوال پاسخ دهید');
    c8QGraded = true; renderCh8Quiz();
    const correct = ch8QuizData.filter((q, i) => c8QAns[i] === q[2]).length;
    const pct = Math.round((correct / ch8QuizData.length) * 100);
    const prev = Number(localStorage.getItem(CH8_KEYS.quizBest) || 0);
    if (pct > prev) localStorage.setItem(CH8_KEYS.quizBest, String(pct));
    if (pct >= 80) {
      ch8DoneMissions.add('c8m8');
      localStorage.setItem(CH8_KEYS.missions, JSON.stringify([...ch8DoneMissions]));
      renderCh8Missions();
    }
    document.getElementById('ch8QuizBanner').classList.add('show');
    document.getElementById('ch8QuizTitle').textContent = pct >= 80 ? 'تبریک! فصل هشتم را با دیدگاه یک حرفه‌ای قبول شدید' : 'توضیحات را مرور کنید و دوباره امتحان دهید';
    document.getElementById('ch8QuizDesc').textContent = `${_toFa(correct)} پاسخ درست از ${_toFa(ch8QuizData.length)} سوال.`;
    document.getElementById('ch8QuizPct').textContent = _toFa(pct) + '٪';
    document.getElementById('ch8QuizPct').style.color = pct >= 80 ? 'var(--emerald)' : 'var(--amber)';
  });
  document.getElementById('ch8ResetQuiz').addEventListener('click', () => {
    c8QAns = {}; c8QGraded = false;
    document.getElementById('ch8QuizBanner').classList.remove('show');
    renderCh8Quiz();
  });
  renderCh8Quiz();

  // Init
  renderCh8Tabs();
  renderCh8Footers();
  updateCh8Progress();
})();