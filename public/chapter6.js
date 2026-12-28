/* =====================================================================
   Dari Crypto Academy — Chapter 6: Complete Practical Technical Analysis
   Flagship 12-lesson visual workspace:
   - Live Candlestick Builder Lab
   - 10-Pattern Filterable Candlestick Encyclopedia (custom SVGs)
   - Animated Market Structure Switcher (Uptrend/Downtrend/CHoCH/Range)
   - S/R Zones & S/R Flip Visual Guide
   - Smart Money Concepts Lab (Liquidity Sweep, Order Block, FVG)
   - 6 Classic Chart Patterns with Entry/SL/Target
   - Indicators & Interactive Divergence Visualizer (EMA/RSI/MACD/Vol)
   - Top-Down Multi-Timeframe Funnel + A+ Setup Grader (0-100)
   - 5 Interactive Practice Charts Simulator (Buy/Sell/Wait + annotations)
   - 7 Rare Analytical Secrets + 10 Missions + 10-Question Final Exam
   Zero emojis — crisp inline vector SVG icons & animated diagrams only.
===================================================================== */
(function () {
  'use strict';

  const CH6_KEYS = {
    lessons: 'crypto_v2_ch6_lessons',
    missions: 'crypto_v2_ch6_missions',
    quizBest: 'crypto_v2_ch6_quiz_best'
  };

  const _toFa = v => (typeof window.toFa === 'function' ? window.toFa(v) : String(v).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]));
  const _toast = msg => (typeof window.toast === 'function' ? window.toast(msg) : console.log(msg));

  // Chapter 6 scoped styles & smooth SVG animations
  const style = document.createElement('style');
  style.textContent = `
    @keyframes ch6DrawPath {
      from { stroke-dashoffset: 1200; opacity: 0.4; }
      to { stroke-dashoffset: 0; opacity: 1; }
    }
    @keyframes ch6PopIn {
      from { opacity: 0; transform: translateY(10px) scale(0.98); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    @keyframes ch6PulseSoft {
      0%, 100% { opacity: 0.45; }
      50% { opacity: 0.95; }
    }
    .ch6-draw {
      stroke-dasharray: 1200;
      animation: ch6DrawPath 1.05s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }
    .ch6-pop { animation: ch6PopIn 0.32s cubic-bezier(0.22, 1, 0.36, 1); }
    .ch6-pulse { animation: ch6PulseSoft 2.1s infinite ease-in-out; }
    .ch6-grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; margin-top: 14px; }
    .ch6-grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; margin-top: 14px; }
    .ch6-grid-5 { display: grid; grid-template-columns: repeat(auto-fill, minmax(196px, 1fr)); gap: 13px; margin-top: 14px; }
    .ch6-card {
      background: var(--bg-subtle);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      padding: 18px 20px;
      line-height: 1.76;
    }
    .ch6-card h4 { font-size: 0.95rem; font-weight: 800; margin-bottom: 6px; }
    .ch6-card ul { padding-right: 18px; color: var(--text-secondary); font-size: 0.85rem; }
    .ch6-card li { margin-bottom: 5px; }
    .ch6-pat-card {
      background: var(--bg-surface);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 14px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
    }
    .ch6-pat-card:hover {
      transform: translateY(-3px);
      border-color: var(--blue-border);
      box-shadow: var(--shadow-sm);
    }
    .ch6-pat-svg {
      background: var(--bg-subtle);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 8px;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 108px;
    }
    .ch6-slider { width: 100%; accent-color: var(--blue); cursor: pointer; }
    .ch6-slider-row { margin-bottom: 12px; }
    .ch6-slider-head { display: flex; justify-content: space-between; font-size: 0.81rem; font-weight: 700; margin-bottom: 4px; }
    .ch6-chart-stage {
      background: var(--bg-surface);
      border: 1px solid var(--border);
      border-radius: 18px;
      padding: 16px;
      margin-top: 12px;
    }
    .ch6-chart-stage svg { width: 100%; height: auto; display: block; }
    .ch6-table-wrap {
      overflow-x: auto;
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      background: var(--bg-surface);
      margin: 14px 0 18px;
    }
    .ch6-table {
      width: 100%;
      border-collapse: collapse;
      min-width: 660px;
      font-size: 0.84rem;
    }
    .ch6-table th, .ch6-table td {
      padding: 11px 14px;
      text-align: right;
      border-bottom: 1px solid var(--border);
      vertical-align: top;
    }
    .ch6-table thead th {
      background: var(--bg-subtle);
      color: var(--text-muted);
      font-weight: 800;
      font-size: 0.78rem;
    }
    .ch6-table tbody tr:last-child td { border-bottom: none; }
    .ch6-conf-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 12px 14px;
      border-radius: 12px;
      background: var(--bg-surface);
      border: 1px solid var(--border);
      cursor: pointer;
      transition: all 0.16s ease;
      font-size: 0.85rem;
      font-weight: 700;
    }
    .ch6-conf-item:hover { border-color: var(--blue-border); }
    .ch6-conf-item.on { border-color: var(--emerald); background: var(--emerald-soft); color: var(--emerald); }
    .ch6-sim-nav { display: flex; flex-wrap: wrap; gap: 7px; margin-bottom: 12px; }
    .ch6-sim-dot {
      padding: 7px 13px;
      border-radius: 10px;
      border: 1px solid var(--border);
      background: var(--bg-subtle);
      color: var(--text-secondary);
      font-family: inherit;
      font-size: 0.8rem;
      font-weight: 700;
      cursor: pointer;
    }
    .ch6-sim-dot.active { background: var(--blue); color: #fff; border-color: var(--blue); }
    .ch6-sim-dot.ok { border-color: var(--emerald); background: var(--emerald-soft); color: var(--emerald); }
    .ch6-sim-dot.bad { border-color: var(--rose); background: var(--rose-soft); color: var(--rose); }
    .ch6-filter-row { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 10px; }
    .ch6-filter-btn {
      padding: 7px 14px;
      border-radius: 999px;
      border: 1px solid var(--border);
      background: var(--bg-subtle);
      color: var(--text-secondary);
      font-family: inherit;
      font-size: 0.81rem;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.16s ease;
    }
    .ch6-filter-btn.active { background: var(--blue-soft); border-color: var(--blue); color: var(--blue); }
    .ch6-grade-ring {
      width: 108px;
      height: 108px;
      border-radius: 50%;
      border: 7px solid var(--border);
      display: grid;
      place-items: center;
      margin: 0 auto 10px;
      font-family: var(--font-mono);
      font-size: 1.55rem;
      font-weight: 900;
      background: var(--bg-surface);
      transition: border-color 0.25s ease, color 0.25s ease;
    }
    @media (max-width: 760px) {
      .ch6-grid-2, .ch6-grid-3 { grid-template-columns: 1fr; }
    }
  `;
  document.head.appendChild(style);

  // Extra crisp SVG symbols for Chapter 6
  const svgSprite = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svgSprite.setAttribute('style', 'display:none');
  svgSprite.innerHTML = `
    <symbol id="i-ch6-candle" viewBox="0 0 24 24"><path d="M9 5v4"/><rect width="4" height="6" x="7" y="9" rx="1"/><path d="M9 15v4"/><path d="M17 3v2"/><rect width="4" height="8" x="15" y="5" rx="1"/><path d="M17 13v6"/></symbol>
    <symbol id="i-ch6-grid" viewBox="0 0 24 24"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></symbol>
    <symbol id="i-ch6-waves" viewBox="0 0 24 24"><path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/></symbol>
    <symbol id="i-ch6-zap" viewBox="0 0 24 24"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/></symbol>
    <symbol id="i-ch6-play" viewBox="0 0 24 24"><polygon points="6 3 20 12 6 21 6 3"/></symbol>
  `;
  document.body.prepend(svgSprite);

  const ch6Lessons = [
    { title: 'مبانی و تایم‌فریم‌ها', icon: 'i-chart' },
    { title: 'سازنده زنده کندل', icon: 'i-ch6-candle' },
    { title: '۱۰ الگوی کندلی', icon: 'i-ch6-grid' },
    { title: 'ساختار بازار (BOS/CHoCH)', icon: 'i-ch6-waves' },
    { title: 'حمایت، مقاومت و Flip', icon: 'i-layers' },
    { title: 'نقدینگی، OB و FVG', icon: 'i-ch6-zap' },
    { title: 'الگوهای کلاسیک چارت', icon: 'i-target' },
    { title: 'اندیکاتورها و واگرایی', icon: 'i-globe' },
    { title: 'تحلیل چندتایم‌فریمی و A+', icon: 'i-shield' },
    { title: 'شبیه‌ساز ۵ چارت واقعی', icon: 'i-ch6-play' },
    { title: '۷ راز و ۱۰ مأموریت', icon: 'i-sparkles' },
    { title: 'آزمون جامع فصل ۶', icon: 'i-award' }
  ];

  let ch6Current = 0;
  let ch6DoneLessons = new Set(JSON.parse(localStorage.getItem(CH6_KEYS.lessons) || '[]'));
  let ch6DoneMissions = new Set(JSON.parse(localStorage.getItem(CH6_KEYS.missions) || '[]'));

  const contentPad = document.querySelector('.content-pad');
  const view = document.createElement('section');
  view.className = 'view';
  view.id = 'viewChapter6';

  view.innerHTML = `
    <div class="chapter-header-card">
      <div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <span class="chip chip-blue">فصل ۶ از ۱۰ • دایرة‌المعارف کامل تحلیل</span>
          <span class="chip chip-emerald" id="ch6StatusBadge">۱۲ درس جامع</span>
        </div>
        <h1>تحلیل تکنیکال عملی (کندل، ساختار بازار، نقدینگی و ستاپ‌های ورود)</h1>
      </div>
      <div style="min-width:210px">
        <div style="display:flex;justify-content:space-between;font-size:0.8rem;font-weight:700;margin-bottom:6px">
          <span>پیشرفت فصل ششم</span>
          <span id="ch6ProgressText">۰٪</span>
        </div>
        <div class="bar-track"><div class="bar-fill" id="ch6ProgressBar" style="width:0%"></div></div>
      </div>
    </div>

    <div class="lesson-tabs-strip" id="ch6TabsStrip"></div>

    <!-- ============================================================
         LESSON 6.1: Philosophy of TA & Timeframe Matrix
    ============================================================ -->
    <div class="lesson-panel active" data-ch6-panel="0">
      <div class="lesson-head">
        <span class="chip chip-blue">درس ۱ از ۱۲ • نقشه راه تحلیل</span>
        <h2>فلسفه واقعی تحلیل تکنیکال + انتخاب بهترین تایم‌فریم برای شما</h2>
        <p>تحلیل تکنیکال «پیش‌بینی ۱۰۰٪ آینده» نیست! علم <strong>مدیریت احتمالات و پیدا کردن نقاط با برتری آماری</strong> است. قبل از یادگیری الگوها، باید بدانید در کدام تایم‌فریم و با چه ابزار تمیزی کار کنید.</p>
      </div>

      <div class="illustration-box">
        <svg viewBox="0 0 760 185" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="18" width="720" height="148" rx="16" fill="var(--bg-surface)" stroke="var(--border)"/>
          <path d="M40 60H720M40 100H720M40 140H720" stroke="var(--border)" stroke-dasharray="4 4"/>
          <path class="ch6-draw" d="M48 138 L108 118 L156 126 L216 92 L262 106 L334 74 L388 84 L452 54 L510 66 L588 38 L645 48 L708 26" stroke="#2563eb" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Support zone highlight -->
          <rect x="120" y="114" width="120" height="18" rx="5" fill="#10b981" fill-opacity="0.18"/>
          <rect x="305" y="72" width="115" height="18" rx="5" fill="#2563eb" fill-opacity="0.14"/>
          <circle cx="216" cy="92" r="5" fill="#059669"/>
          <circle cx="452" cy="54" r="5" fill="#059669"/>
          <circle cx="708" cy="26" r="6" fill="#2563eb" class="ch6-pulse"/>
          <text x="380" y="156" text-anchor="middle" font-family="Vazirmatn" font-size="11.5" fill="var(--text-muted)">چارت واقعی = داستان نبرد خریداران و فروشندگان در قالب قیمت و زمان</text>
        </svg>
      </div>

      <div class="ch6-table-wrap">
        <table class="ch6-table">
          <thead>
            <tr>
              <th>سبک معامله</th>
              <th>تایم‌فریم اصلی</th>
              <th>تایم‌فریم ورود</th>
              <th>میزان نویز و فریب</th>
              <th>مناسب چه کسانی؟</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>اسکالپینگ (<span class="ltr mono">Scalping</span>)</strong></td>
              <td class="ltr mono">15m / 1H</td>
              <td class="ltr mono">1m / 5m</td>
              <td class="text-bad">بسیار زیاد (کارمزد بالا!)</td>
              <td>افراد تمام‌وقت و بسیار باتجربه — به تازه‌کار پیشنهاد نمی‌شود.</td>
            </tr>
            <tr>
              <td><strong>روزانه (<span class="ltr mono">Intraday</span>)</strong></td>
              <td class="ltr mono">4H / 1H</td>
              <td class="ltr mono">15m / 5m</td>
              <td style="color:var(--amber)">متوسط</td>
              <td>کسانی که روزانه ۲ تا ۳ ساعت وقت تمرکز دارند.</td>
            </tr>
            <tr>
              <td><strong>سوئینگ (<span class="ltr mono">Swing</span>)</strong></td>
              <td class="ltr mono">1D / 1W</td>
              <td class="ltr mono">4H / 1H</td>
              <td class="text-good">کم و قابل اعتماد</td>
              <td><strong>بهترین گزینه برای اکثریت!</strong> سازگار با کار، درس و زندگی روزمره.</td>
            </tr>
            <tr>
              <td><strong>سرمایه‌گذاری (<span class="ltr mono">Position</span>)</strong></td>
              <td class="ltr mono">1W / 1M</td>
              <td class="ltr mono">1D</td>
              <td class="text-good">بسیار کم</td>
              <td>نگهداری چندماهه تا چندساله با روش DCA و چرخه‌های بزرگ بازار.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="ch6-grid-2">
        <div class="ch6-card">
          <h4>۳ اصل طلایی خواندن چارت تمیز (TradingView Setup):</h4>
          <ul>
            <li>از چارت خلوت استفاده کنید؛ ۱۰ اندیکاتور همزمان فقط ذهنتان را فلج می‌کند!</li>
            <li>در کریپتو روی چارت <strong>Logarithmic (<span class="ltr mono">Log</span>)</strong> در تایم‌فریم هفتگی و ماهانه کار کنید تا رشد درصدی واقعی دیده شود.</li>
            <li>اول روند <strong>BTC/USDT</strong> را چک کنید — وقتی بیت‌کوین سقوط می‌کند، بیشتر آلت‌کوین‌ها دو برابر بیشتر می‌ریزند!</li>
          </ul>
        </div>
        <div class="ch6-card">
          <h4>۳ اصل بنیادی داو (<span class="ltr mono">Dow Theory</span>):</h4>
          <ul>
            <li><strong>۱.</strong> قیمت همه اخبار و اطلاعات موجود را در خود هضم کرده است.</li>
            <li><strong>۲.</strong> بازار در روندها حرکت می‌کند (صعودی، نزولی، رنج) — با روند دوست باشید!</li>
            <li><strong>۳.</strong> رفتار انسان‌ها (طمع و ترس) تکرار می‌شود؛ به همین دلیل الگوها کار می‌کنند.</li>
          </ul>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 6.2: Interactive Live Candlestick Builder Lab #1
    ============================================================ -->
    <div class="lesson-panel" data-ch6-panel="1">
      <div class="lesson-head">
        <span class="chip chip-emerald">درس ۲ از ۱۲ • آزمایشگاه زنده #۱</span>
        <h2>کالبدشکافی و سازنده زنده کندل‌استیک (<span class="ltr mono">OHLC</span>)</h2>
        <p>هر کندل داستان یک نبرد کامل در یک بازه زمانی است! ۴ اسلایدر <strong>Open، High، Low و Close</strong> را تکان دهید تا کندل زنده تغییر شکل دهد و اسم و معنی روانی آن فوراً تشخیص داده شود.</p>
      </div>

      <div class="sub-card" style="background:var(--bg-surface)">
        <div class="ch6-grid-2" style="margin-top:0;align-items:center">
          <div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px">
              <button class="btn btn-secondary btn-sm" data-c6preset="hammer">چکش (Hammer)</button>
              <button class="btn btn-secondary btn-sm" data-c6preset="star">ستاره دنباله‌دار</button>
              <button class="btn btn-secondary btn-sm" data-c6preset="doji">دوجی (Doji)</button>
              <button class="btn btn-secondary btn-sm" data-c6preset="maru">ماروبوزو صعودی</button>
            </div>

            <div class="ch6-slider-row">
              <div class="ch6-slider-head"><span>بالاترین قیمت (High)</span><strong class="mono" id="ch6CHighVal">85</strong></div>
              <input type="range" id="ch6CHigh" class="ch6-slider" min="10" max="100" value="82" />
            </div>
            <div class="ch6-slider-row">
              <div class="ch6-slider-head"><span>قیمت باز شدن (Open)</span><strong class="mono" id="ch6COpenVal">62</strong></div>
              <input type="range" id="ch6COpen" class="ch6-slider" min="10" max="100" value="62" />
            </div>
            <div class="ch6-slider-row">
              <div class="ch6-slider-head"><span>قیمت بسته شدن (Close)</span><strong class="mono" id="ch6CCloseVal">74</strong></div>
              <input type="range" id="ch6CClose" class="ch6-slider" min="10" max="100" value="74" />
            </div>
            <div class="ch6-slider-row">
              <div class="ch6-slider-head"><span>پایین‌ترین قیمت (Low)</span><strong class="mono" id="ch6CLowVal">20</strong></div>
              <input type="range" id="ch6CLow" class="ch6-slider" min="5" max="95" value="20" />
            </div>

            <div class="ch6-card" id="ch6CandleInfo" style="margin-top:12px"></div>
          </div>

          <div class="ch6-chart-stage" style="display:flex;flex-direction:column;align-items:center">
            <svg id="ch6CandleSvg" viewBox="0 0 320 280" style="max-width:300px"></svg>
          </div>
        </div>
      </div>

      <div class="callout amber">
        <svg class="icon" style="color:var(--amber);margin-top:2px"><use href="#i-alert"></use></svg>
        <div>
          <h4>مهم‌ترین قانونی که ۹۰٪ کتاب‌ها نمی‌گویند: «مکان > شکل کندل!»</h4>
          <p>یک کندل <strong>چکش (Hammer)</strong> وسط ناکجاآباد تقریباً هیچ اعتباری ندارد. اما دقیقاً همان کندل چکش وقتی که یک کف حمایتی بزرگ را جارو کرده باشد (<span class="ltr mono">Liquidity Sweep</span>)، یکی از قوی‌ترین نشانه‌های ورود خریداران است!</p>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 6.3: 10 Essential Candlestick Patterns Encyclopedia
    ============================================================ -->
    <div class="lesson-panel" data-ch6-panel="2">
      <div class="lesson-head">
        <span class="chip chip-blue">درس ۳ از ۱۲ • دایرة‌المعارف تصویری</span>
        <h2>۱۰ الگوی کندلی طلایی (با SVG اختصاصی و فیلتر دسته‌بندی)</h2>
        <p>لازم نیست ۶۰ الگوی قدیمی را حفظ کنید! همین ۱۰ الگو ۹۰٪ داستان واقعی بازار را پوشش می‌دهند.</p>
      </div>

      <div class="ch6-filter-row" id="ch6PatFilters">
        <button class="ch6-filter-btn active" data-pfilter="all">همه الگوها (۱۰)</button>
        <button class="ch6-filter-btn" data-pfilter="bull">صعودی / خرید</button>
        <button class="ch6-filter-btn" data-pfilter="bear">نزولی / فروش</button>
        <button class="ch6-filter-btn" data-pfilter="ind">تردید / کلیدی</button>
      </div>

      <div class="ch6-grid-5" id="ch6PatternsGrid"></div>
      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 6.4: Market Structure (BOS / CHoCH / Range) Lab #2
    ============================================================ -->
    <div class="lesson-panel" data-ch6-panel="3">
      <div class="lesson-head">
        <span class="chip chip-emerald">درس ۴ از ۱۲ • آزمایشگاه زنده #۲ (قلب تحلیل مدرن!)</span>
        <h2>ساختار بازار (<span class="ltr mono">Market Structure</span>): درک دقیق <span class="ltr mono">HH/HL</span>، <span class="ltr mono">BOS</span> و <span class="ltr mono">CHoCH</span></h2>
        <p>اگر قرار باشد فقط <strong>یک مفهوم</strong> از کل تحلیل تکنیکال را حفظ کنید، همین درس است! روی ۴ حالت زیر بزنید تا حرکت قیمت را زنده ببینید.</p>
      </div>

      <div class="segmented" id="ch6MsTabs" style="flex-wrap:wrap">
        <button class="seg-btn active" data-ms="up">صعودی (HH + HL + BOS)</button>
        <button class="seg-btn" data-ms="down">نزولی (LH + LL + BOS)</button>
        <button class="seg-btn" data-ms="choch">برگشت روند (CHoCH)</button>
        <button class="seg-btn" data-ms="range">بازار رنج (Range)</button>
      </div>

      <div class="ch6-chart-stage" id="ch6MsStage"></div>
      <div class="ch6-card" id="ch6MsExplain" style="margin-top:14px"></div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 6.5: Support, Resistance Zones & S/R Flip
    ============================================================ -->
    <div class="lesson-panel" data-ch6-panel="4">
      <div class="lesson-head">
        <span class="chip chip-blue">درس ۵ از ۱۲ • سطوح کلیدی و Retest</span>
        <h2>حمایت و مقاومت واقعی (ناحیه نه خط نازک!) + تکنیک <span class="ltr mono">S/R Flip</span></h2>
        <p>تازه‌کارها یک خط مویی می‌کشند و وقتی قیمت ۲ دالر ردش می‌کند گیج می‌شوند. حرفه‌ای‌ها <strong>ناحیه (Zone)</strong> می‌کشند و منتظر <strong>پولبک (<span class="ltr mono">Retest</span>)</strong> می‌مانند!</p>
      </div>

      <div class="illustration-box">
        <svg viewBox="0 0 760 205" fill="none" xmlns="http://www.w3.org/2000/svg">
          <!-- Resistance Zone turned Support Zone -->
          <rect x="26" y="88" width="708" height="28" rx="6" fill="#2563eb" fill-opacity="0.14" stroke="#2563eb" stroke-dasharray="6 4"/>
          <text x="58" y="80" font-family="Vazirmatn" font-size="11.5" font-weight="800" fill="#2563eb">ناحیه مقاومت قبلی (Resistance Zone)</text>
          <text x="550" y="80" font-family="Vazirmatn" font-size="11.5" font-weight="800" fill="#059669">تبدیل شده به حمایت جدید (S/R Flip!)</text>

          <!-- Price action path -->
          <path class="ch6-draw" d="M40 165 L105 112 L155 148 L225 104 L280 144 L365 66 L418 46 L465 92 L525 60 L602 36 L685 22" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" style="stroke:var(--text-primary)"/>

          <!-- Rejection dots -->
          <circle cx="105" cy="112" r="5.5" fill="#e11d48"/>
          <circle cx="225" cy="104" r="5.5" fill="#e11d48"/>
          <!-- Breakout label -->
          <circle cx="332" cy="96" r="5.5" fill="#2563eb"/>
          <text x="325" y="138" text-anchor="middle" font-family="Vazirmatn" font-size="10.5" font-weight="700" fill="#2563eb">شکست با بدنه</text>
          <!-- Golden Retest Entry -->
          <circle cx="465" cy="92" r="8" fill="#059669" stroke="#fff" stroke-width="2.5" class="ch6-pulse"/>
          <rect x="405" y="128" width="142" height="36" rx="9" fill="#ecfdf5" stroke="#a7f3d0"/>
          <text x="476" y="145" text-anchor="middle" font-family="Vazirmatn" font-size="10.5" font-weight="800" fill="#065f46">بهترین ورود (Retest)</text>
          <text x="476" y="159" text-anchor="middle" font-family="Vazirmatn" font-size="9.5" fill="#047857">حد ضرر زیر ناحیه</text>
        </svg>
      </div>

      <div class="ch6-grid-2">
        <div class="ch6-card">
          <h4>۴ معیار قدرت یک ناحیه حمایت یا مقاومت:</h4>
          <ul>
            <li><strong>۱. تایم‌فریم بالاتر:</strong> حمایت در چارت روزانه (<span class="ltr mono">1D</span>) ده‌ها برابر قوی‌تر از حمایت در چارت ۱۵ دقیقه‌ای است.</li>
            <li><strong>۲. قدرت واکنش:</strong> هرچه قیمت سریع‌تر و با کندل‌های بزرگ‌تر از آن ناحیه پرتاب شده باشد، سفارش‌های بانکی/نهادی آن قوی‌تر است.</li>
            <li><strong>۳. قانون برخورد چهارم:</strong> برخورد اول و دوم معمولاً نگه می‌دارد؛ ولی وقتی یک سطح ۳-۴ بار کوبیده می‌شود، نقدینگی‌اش تمام شده و احتمال شکست آن شدیداً بالا می‌رود!</li>
            <li><strong>۴. اعداد رُند روانی:</strong> مثل <span class="ltr mono">$80,000</span>، <span class="ltr mono">$90,000</span>، <span class="ltr mono">$100,000</span> در بیت‌کوین.</li>
          </ul>
        </div>
        <div class="ch6-card">
          <h4>تفاوت شکست واقعی (<span class="ltr mono">Breakout</span>) با شکست جعلی (<span class="ltr mono">Fakeout</span>):</h4>
          <ul>
            <li><strong>شکست واقعی:</strong> کندل با <strong>بدنه کامل</strong> بالای مقاومت بسته می‌شود + حجم بالا است + هنگام برگشت روی همان ناحیه حمایت می‌شود (<span class="ltr mono">Retest</span>).</li>
            <li><strong>شکست جعلی (Fakeout):</strong> فقط <strong>سایه کندل</strong> بالا می‌رود و قیمت دوباره زیر مقاومت بسته می‌شود — یعنی خریداران عجول به دام افتاده‌اند!</li>
          </ul>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 6.6: Smart Money Concepts (Liquidity Sweep / OB / FVG) Lab #3
    ============================================================ -->
    <div class="lesson-panel" data-ch6-panel="5">
      <div class="lesson-head">
        <span class="chip chip-amber">درس ۶ از ۱۲ • آزمایشگاه زنده #۳ (مفاهیم پول هوشمند / SMC)</span>
        <h2>شکار نقدینگی (<span class="ltr mono">Liquidity Sweep</span>)، <span class="ltr mono">Order Block</span> و <span class="ltr mono">FVG</span></h2>
        <p>تا حالا شده حد ضررتان بخورد و دقیقاً ۲ دقیقه بعد قیمت به سمت هدفتان پرواز کند؟ این اتفاقی نیست! پول بزرگ دقیقاً برای جمع کردن سفارش‌های Stop-Loss حرکت می‌کند.</p>
      </div>

      <div class="segmented" id="ch6SmcTabs" style="flex-wrap:wrap">
        <button class="seg-btn active" data-smc="sweep">شکار نقدینگی (Stop Hunt)</button>
        <button class="seg-btn" data-smc="ob">اوردر بلاک (Order Block)</button>
        <button class="seg-btn" data-smc="fvg">شکاف ارزش منصفانه (FVG)</button>
      </div>

      <div class="ch6-chart-stage" id="ch6SmcStage"></div>
      <div class="ch6-card" id="ch6SmcExplain" style="margin-top:14px"></div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 6.7: 6 Classic Chart Patterns
    ============================================================ -->
    <div class="lesson-panel" data-ch6-panel="6">
      <div class="lesson-head">
        <span class="chip chip-blue">درس ۷ از ۱۲ • الگوهای کلاسیک</span>
        <h2>۶ الگوی کلاسیک پربازده چارت (با محل دقیق ورود، حد ضرر و هدف)</h2>
        <p>این الگوها زمانی بهترین نتیجه را می‌دهند که با ساختار بزرگ بازار و حجم معاملات تایید شوند.</p>
      </div>

      <div class="ch6-grid-3" id="ch6ClassicGrid"></div>
      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 6.8: Indicators Without Clutter + Interactive Divergence
    ============================================================ -->
    <div class="lesson-panel" data-ch6-panel="7">
      <div class="lesson-head">
        <span class="chip chip-emerald">درس ۸ از ۱۲ • اندیکاتورها و واگرایی</span>
        <h2>اندیکاتورها بدون شلوغ‌کاری (<span class="ltr mono">EMA / RSI / Volume / MACD</span>) + جادوی واگرایی!</h2>
        <p>قانون طلایی: <strong>پرایس اکشن پادشاه است و اندیکاتور فقط خدمتگزار تایید!</strong> حداکثر ۲ یا ۳ ابزار تمیز روی چارت نگه دارید.</p>
      </div>

      <div class="ch6-table-wrap">
        <table class="ch6-table">
          <thead>
            <tr><th>اندیکاتور</th><th>تنظیم استاندارد</th><th>کاربرد اصلی و ساده</th><th>اشتباه رایج تازه‌کارها</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong class="ltr mono">EMA (20 / 50 / 200)</strong></td>
              <td class="ltr mono">20, 50, 200</td>
              <td>تشخیص جهت روند؛ قیمت بالای EMA 200 = صعودی. EMA 20/50 = حمایت دینامیک در پولبک.</td>
              <td>استفاده از آن در بازار رنج (سیگنال‌های اشتباه پشت‌سرهم!).</td>
            </tr>
            <tr>
              <td><strong class="ltr mono">RSI</strong></td>
              <td class="ltr mono">14</td>
              <td>سنجش مومنتوم و قدرت حرکت؛ بهترین کاربرد: <strong>شکار واگرایی (Divergence)</strong>!</td>
              <td>فروختن یک ارز فقط چون RSI به ۷۰ رسید (در روند قوی ممکن است هفته ها بالای ۷۰ بماند!).</td>
            </tr>
            <tr>
              <td><strong class="ltr mono">Volume (حجم)</strong></td>
              <td>پیش‌فرض</td>
              <td>تأیید شکست واقعی مقاومت؛ شکست بدون حجم بالا یعنی تله و Fakeout!</td>
              <td>بی‌توجهی کامل به ستون‌های حجم در پایین چارت.</td>
            </tr>
            <tr>
              <td><strong class="ltr mono">MACD</strong></td>
              <td class="ltr mono">12, 26, 9</td>
              <td>سنجش تغییر شتاب و تقاطع روند در تایم‌فریم‌های بالا (4H / 1D).</td>
              <td>معامله کردن صرفاً روی تقاطع خط‌ها با تاخیر زیاد.</td>
            </tr>
            <tr>
              <td><strong class="ltr mono">Bollinger Bands</strong></td>
              <td class="ltr mono">20, 2</td>
              <td>تشخیص فشردگی نوسان (Squeeze) قبل از یک انفجار قیمتی بزرگ.</td>
              <td>فکر کردن اینکه برخورد به باند بالا همیشه یعنی ریزش قطعی.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 style="font-size:1.05rem;font-weight:800;margin-bottom:10px">آزمایشگاه بصری واگرایی (<span class="ltr mono">Divergence</span>) — یکی از دقیق‌ترین سیگنال‌های برگشت!</h3>
      <div class="segmented" id="ch6DivTabs">
        <button class="seg-btn active" data-div="bull">واگرایی صعودی (Bullish Div)</button>
        <button class="seg-btn" data-div="bear">واگرایی نزولی (Bearish Div)</button>
      </div>
      <div class="ch6-chart-stage" id="ch6DivStage"></div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 6.9: Top-Down Multi-Timeframe + A+ Setup Grader Lab #4
    ============================================================ -->
    <div class="lesson-panel" data-ch6-panel="8">
      <div class="lesson-head">
        <span class="chip chip-blue">درس ۹ از ۱۲ • آزمایشگاه زنده #۴ (سیستم حرفه‌ای‌ها)</span>
        <h2>تحلیل چندتایم‌فریمی (<span class="ltr mono">Top-Down</span>) + امتیازدهی ستاپ <span class="ltr mono">A+</span></h2>
        <p>قبل از هر معامله واقعی، سه لنز را به ترتیب چک کنید (بزرگ ← متوسط ← کوچک) و بعد ستاپ خودتان را در ابزار پایین امتیازدهی نمایید!</p>
      </div>

      <div class="ch6-grid-3" style="margin-bottom:20px">
        <div class="ch6-card" style="border-color:var(--blue-border)">
          <span class="chip chip-blue" style="margin-bottom:6px">لنز ۱ • نقشه کلان</span>
          <h4 class="ltr mono">1W / 1D</h4>
          <p style="font-size:0.84rem;color:var(--text-secondary)">جهت کلی روند کجاست؟ حمایت و مقاومت‌های اصلی روی چه قیمت‌هایی هستند؟ فقط به دنبال معاملات هم‌جهت با روند بزرگ باشید.</p>
        </div>
        <div class="ch6-card" style="border-color:var(--indigo)">
          <span class="chip" style="background:var(--indigo-soft);color:var(--indigo);margin-bottom:6px">لنز ۲ • ناحیه معامله</span>
          <h4 class="ltr mono">4H / 1H</h4>
          <p style="font-size:0.84rem;color:var(--text-secondary)">کجا Order Block، FVG یا ناحیه S/R Flip داریم؟ اینجا فقط صبر می‌کنیم تا قیمت به ناحیه موردنظر برسد!</p>
        </div>
        <div class="ch6-card" style="border-color:var(--emerald-border)">
          <span class="chip chip-emerald" style="margin-bottom:6px">لنز ۳ • ماشه ورود</span>
          <h4 class="ltr mono">15m / 1H</h4>
          <p style="font-size:0.84rem;color:var(--text-secondary)">پس از برخورد به ناحیه: آیا CHoCH، کندل تاییدی یا Liquidity Sweep دیدیم؟ فقط این لحظه Stop-Loss دقیق گذاشته و وارد می‌شویم.</p>
        </div>
      </div>

      <!-- Interactive Lab #4: A+ Setup Confluence Grader -->
      <div class="sub-card" style="background:var(--bg-surface)">
        <h3 style="margin-bottom:6px">ابزار امتیازدهی ستاپ (<span class="ltr mono">A+ Setup Grader</span>)</h3>
        <p style="font-size:0.83rem;color:var(--text-muted);margin-bottom:14px">هر موردی که در چارت شما وجود دارد کلیک کنید — اگر امتیازتان زیر ۷۰ بود، <strong>وارد نشوید!</strong></p>
        <div class="ch6-grid-2" style="align-items:start;margin-top:0">
          <div style="display:flex;flex-direction:column;gap:8px" id="ch6ConfList"></div>
          <div class="ch6-card" style="text-align:center">
            <div class="ch6-grade-ring" id="ch6GradeRing">۰</div>
            <h4 id="ch6GradeTitle">ستاپ هنوز بررسی نشده</h4>
            <p id="ch6GradeDesc" style="font-size:0.84rem;color:var(--text-secondary)"></p>
          </div>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 6.10: 5 Interactive Chart Practice Simulator (Lab #5!)
    ============================================================ -->
    <div class="lesson-panel" data-ch6-panel="9">
      <div class="lesson-head">
        <span class="chip chip-emerald">درس ۱۰ از ۱۲ • آزمایشگاه منحصربه‌فرد #۵</span>
        <h2>شبیه‌ساز ۵ چارت تمرینی: خرید، فروش یا صبر؟</h2>
        <p>دقیقاً مثل معامله واقعی! هر ۵ چارت را بررسی کنید، تصمیمتان را بگیرید و بلافاصله توضیح حرفه‌ای را همراه با علامت‌گذاری روی چارت ببینید.</p>
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:10px">
        <div class="ch6-sim-nav" id="ch6SimDots"></div>
        <span class="chip chip-emerald" id="ch6SimScore">امتیاز: ۰ از ۵</span>
      </div>

      <div class="ch6-chart-stage" id="ch6SimStage"></div>
      <div id="ch6SimControls" style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px"></div>
      <div id="ch6SimFeedback" style="margin-top:14px"></div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 6.11: 7 Rare Pro Secrets + 10 Practical Missions
    ============================================================ -->
    <div class="lesson-panel" data-ch6-panel="10">
      <div class="lesson-head">
        <span class="chip chip-amber">درس ۱۱ از ۱۲ • بخش طلایی و مأموریت‌های عملی</span>
        <h2>۷ راز و ترفند مخفی تحلیل تکنیکال در کریپتو</h2>
        <p>این نکات مخصوص بازار کریپتو است و در دوره‌های عمومی بورس و فارکس آموزش داده نمی‌شود.</p>
      </div>

      <div id="ch6SecretsWrap" style="margin-bottom:28px"></div>

      <div style="padding-top:20px;border-top:1px solid var(--border)">
        <h3 style="font-size:1.15rem;font-weight:900;margin-bottom:6px">۱۰ مأموریت عملی فصل ششم</h3>
        <div style="margin-bottom:14px">
          <div style="display:flex;justify-content:space-between;font-size:0.82rem;font-weight:700;margin-bottom:6px">
            <span>پیشرفت مأموریت‌ها</span>
            <span id="ch6MissionPct">۰٪</span>
          </div>
          <div class="bar-track" style="height:10px"><div class="bar-fill" id="ch6MissionBar" style="width:0%"></div></div>
        </div>
        <div style="display:flex;flex-direction:column;gap:9px" id="ch6MissionsList"></div>

        <div class="cert-banner" id="ch6MissionBanner">
          <div style="display:flex;align-items:center;gap:16px">
            <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
              <circle cx="32" cy="28" r="22" fill="#2563eb"/>
              <path d="M22 28l7 7 13-13" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M22 46l-4 14 14-7 14 7-4-14" fill="#059669"/>
            </svg>
            <div>
              <h3 style="font-size:1.06rem;font-weight:900">فوق‌العاده! تمام ۱۰ مأموریت تحلیل فصل ۶ تکمیل شد</h3>
              <p style="font-size:0.85rem;color:var(--text-secondary)">حالا می‌توانید چارت را مثل یک تحلیلگر مستقل بخوانید!</p>
            </div>
          </div>
          <button class="btn btn-primary btn-sm" id="ch6GoQuizBtn">رفتن به آزمون نهایی</button>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 6.12: Comprehensive 10-Question Final Exam
    ============================================================ -->
    <div class="lesson-panel" data-ch6-panel="11">
      <div class="lesson-head">
        <span class="chip chip-blue">درس ۱۲ از ۱۲ • آزمون جامع فصل ششم</span>
        <h2>آزمون کامل تحلیل تکنیکال عملی (۱۰ سوال تخصصی)</h2>
        <p>هدف قبولی حداقل ۸۰٪ (۸ پاسخ درست از ۱۰ سوال) است. توضیح کامل هر پاسخ بلافاصله باز می‌شود.</p>
      </div>

      <div id="ch6QuizWrap"></div>

      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px">
        <button class="btn btn-primary" id="ch6GradeQuiz"><svg class="icon icon-sm"><use href="#i-check-circle"></use></svg>بررسی پاسخ‌ها و دیدن نمره</button>
        <button class="btn btn-secondary" id="ch6ResetQuiz"><svg class="icon icon-sm"><use href="#i-refresh"></use></svg>شروع مجدد</button>
      </div>

      <div class="cert-banner" id="ch6QuizBanner">
        <div>
          <h3 id="ch6QuizTitle" style="font-size:1.1rem;font-weight:900"></h3>
          <p id="ch6QuizDesc" style="font-size:0.87rem;color:var(--text-secondary)"></p>
        </div>
        <div style="font-size:2rem;font-weight:900;color:var(--emerald)" id="ch6QuizPct"></div>
      </div>

      <div class="lesson-footer"></div>
    </div>
  `;

  contentPad.appendChild(view);

  /* =====================================================================
     Navigation Integration
  ===================================================================== */
  function updateCh6Progress() {
    const pct = Math.round((ch6DoneLessons.size / ch6Lessons.length) * 100);
    document.getElementById('ch6ProgressText').textContent = _toFa(pct) + '٪';
    document.getElementById('ch6ProgressBar').style.width = pct + '%';
    document.getElementById('ch6StatusBadge').textContent = pct === 100 ? 'تکمیل شده' : pct > 0 ? 'در حال یادگیری' : '۱۲ درس جامع';
    if (view.classList.contains('active')) {
      const sideTitle = document.querySelector('.side-progress-top span:first-child');
      const sidePct = document.getElementById('sideProgressPct');
      const sideBar = document.getElementById('sideProgressBar');
      if (sideTitle) sideTitle.textContent = 'پیشرفت فصل ششم';
      if (sidePct) sidePct.textContent = _toFa(pct) + '٪';
      if (sideBar) sideBar.style.width = pct + '%';
    }
  }

  function renderCh6Tabs() {
    document.getElementById('ch6TabsStrip').innerHTML = ch6Lessons.map((l, i) => `
      <button class="lesson-pill ${i === ch6Current ? 'active' : ''} ${ch6DoneLessons.has(i) ? 'done' : ''}" data-ch6-tab="${i}">
        <svg class="icon icon-sm" style="width:15px;height:15px"><use href="#${ch6DoneLessons.has(i) && i !== ch6Current ? 'i-check-circle' : l.icon}"></use></svg>
        <span>${_toFa(i + 1)}. ${l.title}</span>
      </button>
    `).join('');
    view.querySelectorAll('[data-ch6-tab]').forEach(b => b.addEventListener('click', () => setCh6Lesson(Number(b.dataset.ch6Tab))));
  }

  function renderCh6SidebarLessons() {
    const nav = document.getElementById('sideLessonsNav');
    const title = document.querySelector('#sideLessonsGroup .side-group-title');
    if (title) title.textContent = 'درس‌های فصل ششم';
    if (!nav) return;
    nav.innerHTML = ch6Lessons.map((l, i) => `
      <button class="side-item ${i === ch6Current ? 'active' : ''}" data-ch6-side="${i}">
        <span class="side-item-left">
          <span class="side-check ${ch6DoneLessons.has(i) ? 'done' : ''}">
            <svg class="icon" style="width:11px;height:11px;stroke-width:3"><use href="#i-check"></use></svg>
          </span>
          <span class="side-item-text">${_toFa(i + 1)}. ${l.title}</span>
        </span>
      </button>
    `).join('');
    nav.querySelectorAll('[data-ch6-side]').forEach(b => b.addEventListener('click', () => openChapter6(Number(b.dataset.ch6Side))));
  }

  function renderCh6Footers() {
    view.querySelectorAll('.lesson-panel').forEach((panel, i) => {
      const footer = panel.querySelector('.lesson-footer');
      const isLast = i === ch6Lessons.length - 1;
      footer.innerHTML = `
        <div>
          ${i > 0
            ? `<button class="btn btn-secondary btn-sm" data-ch6-prev="${i - 1}"><svg class="icon icon-sm"><use href="#i-arrow-right"></use></svg>درس قبلی</button>`
            : `<button class="btn btn-secondary btn-sm" data-ch6-home="1"><svg class="icon icon-sm"><use href="#i-home"></use></svg>بازگشت به داشبورد</button>`
          }
        </div>
        <div>
          ${isLast
            ? `<button class="btn btn-emerald btn-sm" data-ch6-finish="1"><svg class="icon icon-sm"><use href="#i-check-circle"></use></svg>تکمیل فصل ششم و بازگشت به داشبورد</button>`
            : `<button class="btn btn-primary btn-sm" data-ch6-next="${i}">تکمیل و درس بعدی<svg class="icon icon-sm"><use href="#i-arrow-left"></use></svg></button>`
          }
        </div>
      `;
    });
    view.querySelectorAll('[data-ch6-prev]').forEach(b => b.addEventListener('click', () => setCh6Lesson(Number(b.dataset.ch6Prev))));
    view.querySelectorAll('[data-ch6-home]').forEach(b => b.addEventListener('click', () => window.openDashboard()));
    view.querySelectorAll('[data-ch6-next]').forEach(b => b.addEventListener('click', () => {
      const i = Number(b.dataset.ch6Next);
      ch6DoneLessons.add(i);
      localStorage.setItem(CH6_KEYS.lessons, JSON.stringify([...ch6DoneLessons]));
      updateCh6Progress();
      setCh6Lesson(i + 1);
      _toast(`درس «${ch6Lessons[i].title}» تکمیل شد`);
    }));
    view.querySelectorAll('[data-ch6-finish]').forEach(b => b.addEventListener('click', () => {
      ch6DoneLessons.add(ch6Lessons.length - 1);
      localStorage.setItem(CH6_KEYS.lessons, JSON.stringify([...ch6DoneLessons]));
      updateCh6Progress();
      window.openDashboard();
      _toast('تبریک! تمام ۱۲ درس فصل ششم تکمیل شد');
    }));
  }

  function setCh6Lesson(idx) {
    ch6Current = Math.max(0, Math.min(ch6Lessons.length - 1, idx));
    view.querySelectorAll('.lesson-panel').forEach((p, i) => p.classList.toggle('active', i === ch6Current));
    const bc = document.getElementById('breadcrumbs');
    if (bc) {
      bc.innerHTML = `<button id="ch6CrumbHome">داشبورد</button><span>/</span><span>فصل ۶</span><span>/</span><strong>${ch6Lessons[ch6Current].title}</strong>`;
      document.getElementById('ch6CrumbHome').addEventListener('click', () => window.openDashboard());
    }
    renderCh6Tabs();
    renderCh6SidebarLessons();
    renderCh6Footers();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openChapter6(lessonIdx = ch6Current) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.querySelectorAll('.sidebar .side-item').forEach(b => b.classList.remove('active'));
    view.classList.add('active');
    document.getElementById('navChapter6')?.classList.add('active');
    const backBtn = document.getElementById('btnBackDashTop');
    if (backBtn) backBtn.style.display = 'inline-flex';
    setCh6Lesson(lessonIdx);
    updateCh6Progress();
    document.getElementById('sidebar')?.classList.remove('open');
    document.getElementById('sidebarBackdrop')?.classList.remove('open');
  }

  if (typeof window.registerChapter === 'function') window.registerChapter(6, openChapter6);
  else window.openChapter6 = openChapter6;

  /* =====================================================================
     LAB #1: Live Candlestick Builder
  ===================================================================== */
  function drawLiveCandle() {
    let o = Number(document.getElementById('ch6COpen').value);
    let c = Number(document.getElementById('ch6CClose').value);
    let h = Number(document.getElementById('ch6CHigh').value);
    let l = Number(document.getElementById('ch6CLow').value);
    // Keep OHLC mathematically valid
    h = Math.max(h, o, c);
    l = Math.min(l, o, c);
    document.getElementById('ch6CHigh').value = h;
    document.getElementById('ch6CLow').value = l;
    document.getElementById('ch6CHighVal').textContent = h;
    document.getElementById('ch6COpenVal').textContent = o;
    document.getElementById('ch6CCloseVal').textContent = c;
    document.getElementById('ch6CLowVal').textContent = l;

    const bull = c >= o;
    const col = bull ? '#059669' : '#e11d48';
    const y = v => 250 - (v / 100) * 220;
    const bodyTop = Math.min(y(o), y(c));
    const bodyH = Math.max(4, Math.abs(y(o) - y(c)));

    document.getElementById('ch6CandleSvg').innerHTML = `
      <rect x="10" y="10" width="300" height="260" rx="14" fill="var(--bg-subtle)" stroke="var(--border)"/>
      <!-- High/Low dashed guide lines -->
      <line x1="65" y1="${y(h)}" x2="215" y2="${y(h)}" stroke="var(--border-strong)" stroke-dasharray="4 4"/>
      <line x1="65" y1="${y(l)}" x2="215" y2="${y(l)}" stroke="var(--border-strong)" stroke-dasharray="4 4"/>
      <!-- Wick -->
      <line x1="145" y1="${y(h)}" x2="145" y2="${y(l)}" stroke="${col}" stroke-width="4" stroke-linecap="round"/>
      <!-- Body -->
      <rect x="108" y="${bodyTop}" width="74" height="${bodyH}" rx="7" fill="${col}" style="transition:all 0.16s ease"/>
      <!-- Dynamic labels -->
      <text x="225" y="${y(h) + 4}" font-family="JetBrains Mono" font-size="11" font-weight="700" fill="var(--text-secondary)">High: ${h}</text>
      <text x="225" y="${y(l) + 4}" font-family="JetBrains Mono" font-size="11" font-weight="700" fill="var(--text-secondary)">Low: ${l}</text>
      <text x="16" y="${y(o) + 4}" font-family="JetBrains Mono" font-size="10.5" fill="var(--text-muted)">O: ${o}</text>
      <text x="16" y="${y(c) + 4}" font-family="JetBrains Mono" font-size="10.5" fill="${col}" font-weight="700">C: ${c}</text>
    `;

    const range = Math.max(1, h - l);
    const body = Math.abs(c - o);
    const upperWick = h - Math.max(o, c);
    const lowerWick = Math.min(o, c) - l;

    let name = bull ? 'کندل صعودی استاندارد' : 'کندل نزولی استاندارد';
    let desc = bull ? 'خریداران موفق شدند قیمت را بالاتر از نقطه باز شدن ببندند.' : 'فروشندگان موفق شدند قیمت را پایین‌تر از نقطه باز شدن ببندند.';
    let badge = bull ? 'chip-emerald' : 'chip-rose';

    if (body / range < 0.12) {
      name = 'دوجی (Doji — تردید کامل)'; badge = 'chip-amber';
      desc = 'قدرت خریداران و فروشندگان برابر بوده است؛ در نزدیکی حمایت/مقاومت نشانه هشدار تغییر جهت است.';
    } else if (lowerWick >= body * 2 && upperWick <= body * 0.7) {
      name = 'چکش / پین‌بار صعودی (Hammer)'; badge = 'chip-emerald';
      desc = 'فروشندگان قیمت را پایین بردند ولی خریداران با قدرت شدید دفاع کردند! در کف حمایتی سیگنال قدرتمندی است.';
    } else if (upperWick >= body * 2 && lowerWick <= body * 0.7) {
      name = 'ستاره دنباله‌دار (Shooting Star)'; badge = 'chip-rose';
      desc = 'قیمت بالا رفت ولی فروشندگان شدیداً آن را رد کردند! در نزدیکی مقاومت علامت خطر ریزش است.';
    } else if (body / range > 0.82) {
      name = bull ? 'ماروبوزو صعودی (قدرت خالص خریدار)' : 'ماروبوزو نزولی (قدرت خالص فروشنده)';
      desc = 'تقریباً بدون سایه؛ یکی از دو طرف کاملاً کنترل بازار را در دست داشته است.';
    }

    document.getElementById('ch6CandleInfo').innerHTML = `
      <span class="chip ${badge}" style="margin-bottom:6px">${name}</span>
      <p style="font-size:0.84rem;color:var(--text-secondary)">${desc}</p>
    `;
  }
  const c6Presets = { hammer: [82, 68, 78, 18], star: [90, 32, 22, 16], doji: [80, 50, 52, 20], maru: [90, 18, 88, 16] };
  view.querySelectorAll('[data-c6preset]').forEach(b => b.addEventListener('click', () => {
    const [h, o, c, l] = c6Presets[b.dataset.c6preset];
    document.getElementById('ch6CHigh').value = h;
    document.getElementById('ch6COpen').value = o;
    document.getElementById('ch6CClose').value = c;
    document.getElementById('ch6CLow').value = l;
    drawLiveCandle();
  }));
  ['ch6CHigh', 'ch6COpen', 'ch6CClose', 'ch6CLow'].forEach(id => document.getElementById(id).addEventListener('input', drawLiveCandle));
  drawLiveCandle();

  /* =====================================================================
     10-Pattern Candlestick Encyclopedia (Filterable)
  ===================================================================== */
  const cRect = (x, y, h, col, wy1, wy2) =>
    `<line x1="${x+9}" y1="${wy1}" x2="${x+9}" y2="${wy2}" stroke="${col}" stroke-width="2.2"/><rect x="${x}" y="${y}" width="18" height="${Math.max(3,h)}" rx="2.5" fill="${col}"/>`;

  const patterns = [
    { name: 'چکش (Hammer)', type: 'bull', tag: 'صعودی', svg: cRect(41, 24, 18, '#059669', 18, 84), desc: 'سایه پایین بلند در کف حمایتی؛ دفاع شدید خریداران.' },
    { name: 'پوشای صعودی (Bullish Engulfing)', type: 'bull', tag: 'صعودی', svg: cRect(26, 36, 28, '#e11d48', 28, 72) + cRect(52, 22, 52, '#059669', 16, 80), desc: 'کندل سبز بزرگ تمام بدنه قرمز قبلی را می‌بلعد.' },
    { name: 'ستاره صبحگاهی (Morning Star)', type: 'bull', tag: 'صعودی', svg: cRect(14, 22, 36, '#e11d48', 16, 64) + cRect(41, 66, 9, '#d97706', 58, 82) + cRect(68, 28, 34, '#059669', 20, 68), desc: 'الگوی سه‌کندلی کلاسیک چرخش از نزول به صعود.' },
    { name: 'انبرک کف (Tweezer Bottom)', type: 'bull', tag: 'صعودی', svg: cRect(26, 30, 32, '#e11d48', 22, 78) + cRect(52, 34, 28, '#059669', 24, 78), desc: 'دو کف کاملاً هم‌سطح؛ مقاومت جدی در برابر ریزش بیشتر.' },
    { name: 'سه سرباز سفید (3 White Soldiers)', type: 'bull', tag: 'صعودی', svg: cRect(14, 58, 24, '#059669', 54, 86) + cRect(41, 38, 24, '#059669', 34, 66) + cRect(68, 18, 24, '#059669', 12, 46), desc: 'سه کندل سبز متوالی؛ شروع قدرتمند مومنتوم خرید.' },
    { name: 'ستاره دنباله‌دار (Shooting Star)', type: 'bear', tag: 'نزولی', svg: cRect(41, 56, 18, '#e11d48', 12, 80), desc: 'سایه بالا بلند روی مقاومت؛ رد شدید قیمت توسط فروشندگان.' },
    { name: 'پوشای نزولی (Bearish Engulfing)', type: 'bear', tag: 'نزولی', svg: cRect(26, 34, 26, '#059669', 26, 66) + cRect(52, 20, 52, '#e11d48', 14, 78), desc: 'کندل قرمز بزرگ تمام بدنه سبز قبلی را می‌بلعد.' },
    { name: 'ماروبوزو نزولی (Bearish Marubozu)', type: 'bear', tag: 'نزولی', svg: cRect(41, 14, 68, '#e11d48', 12, 84), desc: 'قدرت خالص فروشنده بدون سایه بالا یا پایین.' },
    { name: 'دوجی (Doji)', type: 'ind', tag: 'تردید', svg: cRect(41, 46, 3, '#d97706', 14, 82), desc: 'توازن خریدار و فروشنده؛ منتظر کندل تاییدی بعدی بمانید!' },
    { name: 'دوجی سنجاقک (Dragonfly Doji)', type: 'ind', tag: 'تردید / دفاع', svg: cRect(41, 22, 3, '#059669', 20, 82), desc: 'قیمت فرو ریخت اما کامل تا نقطه باز شدن برگشت.' }
  ];

  function renderPatterns(filter = 'all') {
    const list = filter === 'all' ? patterns : patterns.filter(p => p.type === filter);
    document.getElementById('ch6PatternsGrid').innerHTML = list.map(p => `
      <div class="ch6-pat-card ch6-pop">
        <div class="ch6-pat-svg"><svg width="100" height="94" viewBox="0 0 100 94">${p.svg}</svg></div>
        <span class="chip ${p.type === 'bull' ? 'chip-emerald' : p.type === 'bear' ? 'chip-rose' : 'chip-amber'}" style="width:fit-content">${p.tag}</span>
        <strong style="font-size:0.87rem">${p.name}</strong>
        <p style="font-size:0.79rem;color:var(--text-secondary);line-height:1.58">${p.desc}</p>
      </div>
    `).join('');
  }
  view.querySelectorAll('[data-pfilter]').forEach(b => b.addEventListener('click', () => {
    view.querySelectorAll('[data-pfilter]').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    renderPatterns(b.dataset.pfilter);
  }));
  renderPatterns('all');

  /* =====================================================================
     LAB #2: Market Structure Visualizer (HH/HL, BOS, CHoCH, Range)
  ===================================================================== */
  const msData = {
    up: {
      svg: `<svg viewBox="0 0 740 205" fill="none">
        <path class="ch6-draw" d="M40 165 L150 112 L225 140 L345 78 L425 110 L565 40 L685 72" stroke="#059669" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
        <line x1="150" y1="112" x2="290" y2="112" stroke="#2563eb" stroke-dasharray="5 4" stroke-width="1.8"/>
        <line x1="345" y1="78" x2="500" y2="78" stroke="#2563eb" stroke-dasharray="5 4" stroke-width="1.8"/>
        <text x="235" y="106" font-family="JetBrains Mono" font-size="11" font-weight="800" fill="#2563eb">BOS</text>
        <text x="442" y="72" font-family="JetBrains Mono" font-size="11" font-weight="800" fill="#2563eb">BOS</text>
        <text x="150" y="99" text-anchor="middle" font-family="JetBrains Mono" font-size="11" font-weight="700" fill="#059669">HH</text>
        <text x="225" y="159" text-anchor="middle" font-family="JetBrains Mono" font-size="11" font-weight="700" fill="#059669">HL</text>
        <text x="345" y="66" text-anchor="middle" font-family="JetBrains Mono" font-size="11" font-weight="700" fill="#059669">HH</text>
        <text x="425" y="129" text-anchor="middle" font-family="JetBrains Mono" font-size="11" font-weight="700" fill="#059669">HL</text>
        <text x="565" y="28" text-anchor="middle" font-family="JetBrains Mono" font-size="11" font-weight="700" fill="#059669">HH</text>
      </svg>`,
      title: 'روند صعودی (Uptrend)',
      body: 'قیمت پشت‌سرهم <strong>سقف بالاتر (HH)</strong> و <strong>کف بالاتر (HL)</strong> می‌سازد. هر بار سقف قبلی با بدنه شکسته شود، یک <strong>BOS (Break of Structure)</strong> تایید می‌شود. در این بازار فقط دنبال خرید در پولبک به HL باشید!'
    },
    down: {
      svg: `<svg viewBox="0 0 740 205" fill="none">
        <path class="ch6-draw" d="M40 42 L150 96 L225 68 L355 132 L435 102 L575 170 L685 138" stroke="#e11d48" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
        <line x1="150" y1="96" x2="292" y2="96" stroke="#d97706" stroke-dasharray="5 4" stroke-width="1.8"/>
        <line x1="355" y1="132" x2="505" y2="132" stroke="#d97706" stroke-dasharray="5 4" stroke-width="1.8"/>
        <text x="235" y="90" font-family="JetBrains Mono" font-size="11" font-weight="800" fill="#d97706">BOS</text>
        <text x="450" y="126" font-family="JetBrains Mono" font-size="11" font-weight="800" fill="#d97706">BOS</text>
        <text x="150" y="114" text-anchor="middle" font-family="JetBrains Mono" font-size="11" font-weight="700" fill="#e11d48">LL</text>
        <text x="225" y="57" text-anchor="middle" font-family="JetBrains Mono" font-size="11" font-weight="700" fill="#e11d48">LH</text>
        <text x="355" y="150" text-anchor="middle" font-family="JetBrains Mono" font-size="11" font-weight="700" fill="#e11d48">LL</text>
        <text x="435" y="90" text-anchor="middle" font-family="JetBrains Mono" font-size="11" font-weight="700" fill="#e11d48">LH</text>
        <text x="575" y="188" text-anchor="middle" font-family="JetBrains Mono" font-size="11" font-weight="700" fill="#e11d48">LL</text>
      </svg>`,
      title: 'روند نزولی (Downtrend)',
      body: 'قیمت <strong>سقف پایین‌تر (LH)</strong> و <strong>کف پایین‌تر (LL)</strong> می‌سازد. قانون نجات‌بخش: هرگز وسط یک روند نزولی «چاقوی در حال سقوط» نگیرید! تا اولین CHoCH تایید نشود خرید پرخطر است.'
    },
    choch: {
      svg: `<svg viewBox="0 0 740 205" fill="none">
        <path class="ch6-draw" d="M40 42 L150 95 L230 66 L345 148 L435 112 L525 162 L630 50 L690 88" stroke="#4f46e5" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>
        <line x1="435" y1="112" x2="610" y2="112" stroke="#059669" stroke-width="2.2" stroke-dasharray="6 4"/>
        <circle cx="574" cy="112" r="7" fill="#059669" stroke="#fff" stroke-width="2" class="ch6-pulse"/>
        <text x="520" y="102" text-anchor="middle" font-family="JetBrains Mono" font-size="11.5" font-weight="900" fill="#059669">CHoCH! (اولین تغییر شخصیت)</text>
        <text x="435" y="96" text-anchor="middle" font-family="JetBrains Mono" font-size="10.5" fill="#e11d48">آخرین LH</text>
        <text x="525" y="180" text-anchor="middle" font-family="JetBrains Mono" font-size="10.5" fill="#e11d48">LL</text>
        <text x="690" y="107" text-anchor="middle" font-family="Vazirmatn" font-size="11" font-weight="800" fill="#059669">ورود روی پولبک</text>
      </svg>`,
      title: 'تغییر شخصیت بازار (CHoCH — Change of Character)',
      body: 'مهم‌ترین علامت برگشت روند! در روند نزولی، وقتی قیمت <strong>آخرین سقف پایین‌تر (LH)</strong> را با قدرت می‌شکند، اولین CHoCH صعودی شکل می‌گیرد و نشان می‌دهد خریداران کنترل را پس گرفته‌اند.'
    },
    range: {
      svg: `<svg viewBox="0 0 740 205" fill="none">
        <rect x="60" y="54" width="620" height="96" rx="10" fill="#d97706" fill-opacity="0.08" stroke="#d97706" stroke-dasharray="6 4"/>
        <path class="ch6-draw" d="M65 138 L155 62 L245 142 L345 60 L445 144 L545 64 L640 136" stroke="#d97706" stroke-width="3.2" stroke-linejoin="round"/>
        <text x="370" y="42" text-anchor="middle" font-family="Vazirmatn" font-size="11.5" font-weight="800" fill="#b45309">سقف رنج (فروش / برداشت سود)</text>
        <text x="370" y="168" text-anchor="middle" font-family="Vazirmatn" font-size="11.5" font-weight="800" fill="#b45309">کف رنج (خرید با تاییدیه)</text>
        <text x="370" y="106" text-anchor="middle" font-family="Vazirmatn" font-size="11" font-weight="700" fill="var(--text-muted)">وسط رنج = منطقه ممنوعه معامله!</text>
      </svg>`,
      title: 'بازار رنج / خنثی (Consolidation Range)',
      body: 'وقتی قیمت بین یک سقف و کف مشخص در نوسان است، اندیکاتورهای روند مثل EMA گیج می‌شوند! حرفه‌ای‌ها یا فقط در کف/سقف رنج معامله می‌کنند یا صبر می‌کنند تا یک شکست تمیز اتفاق بیفتد.'
    }
  };
  function renderMs(k) {
    document.getElementById('ch6MsStage').innerHTML = msData[k].svg;
    document.getElementById('ch6MsExplain').innerHTML = `<h4>${msData[k].title}</h4><p style="font-size:0.86rem;color:var(--text-secondary)">${msData[k].body}</p>`;
  }
  view.querySelectorAll('[data-ms]').forEach(b => b.addEventListener('click', () => {
    view.querySelectorAll('[data-ms]').forEach(x => x.classList.remove('active'));
    b.classList.add('active'); renderMs(b.dataset.ms);
  }));
  renderMs('up');

  /* =====================================================================
     LAB #3: Smart Money Concepts (Sweep, Order Block, FVG)
  ===================================================================== */
  const smcData = {
    sweep: {
      svg: `<svg viewBox="0 0 740 205" fill="none">
        <line x1="60" y1="136" x2="680" y2="136" stroke="#e11d48" stroke-dasharray="6 4" stroke-width="1.8"/>
        <text x="150" y="152" font-family="Vazirmatn" font-size="10.5" font-weight="700" fill="#e11d48">کف‌های برابر (Equal Lows = انباشت Stop-Loss)</text>
        <path class="ch6-draw" d="M60 72 L150 136 L220 96 L305 136 L375 94 L445 178 L515 70 L665 34" stroke="#2563eb" stroke-width="3.2" stroke-linejoin="round"/>
        <circle cx="445" cy="178" r="8" fill="#e11d48" fill-opacity="0.2" stroke="#e11d48" stroke-width="2" class="ch6-pulse"/>
        <text x="445" y="198" text-anchor="middle" font-family="Vazirmatn" font-size="11" font-weight="800" fill="#e11d48">شکار نقدینگی (Sweep)</text>
        <text x="580" y="42" font-family="Vazirmatn" font-size="11.5" font-weight="800" fill="#059669">پرواز بعد از جمع شدن استاپ‌ها!</text>
      </svg>`,
      title: 'شکار نقدینگی (<span class="ltr mono">Liquidity Sweep / Stop Hunt</span>)',
      body: 'وقتی همه تازه‌کارها استاپ‌لاس خود را دقیقاً زیر دو کف برابر می‌گذارند، پول بزرگ قیمت را لحظه‌ای پایین می‌کشد تا سفارش‌ها را جمع کند و بلافاصله با شتاب به سمت بالا حرکت می‌کند!'
    },
    ob: {
      svg: `<svg viewBox="0 0 740 205" fill="none">
        <rect x="200" y="108" width="440" height="40" rx="8" fill="#059669" fill-opacity="0.14" stroke="#059669" stroke-dasharray="5 4"/>
        <text x="585" y="133" text-anchor="middle" font-family="JetBrains Mono" font-size="10.5" font-weight="800" fill="#059669">Order Block (ناحیه تقاضا)</text>
        <!-- Candles -->
        <rect x="160" y="92" width="22" height="34" rx="3" fill="#059669"/>
        <rect x="198" y="108" width="26" height="40" rx="3" fill="#e11d48"/>
        <rect x="242" y="56" width="26" height="82" rx="3" fill="#059669"/>
        <rect x="286" y="34" width="26" height="44" rx="3" fill="#059669"/>
        <!-- Retest arrow -->
        <path class="ch6-draw" d="M312 46 L420 112 L520 50 L620 26" stroke="#2563eb" stroke-width="3" stroke-dasharray="4 4"/>
        <circle cx="420" cy="112" r="7" fill="#059669" stroke="#fff" stroke-width="2" class="ch6-pulse"/>
        <text x="420" y="168" text-anchor="middle" font-family="Vazirmatn" font-size="11" font-weight="800" fill="#059669">بازگشت به OB = ورود بهینه</text>
      </svg>`,
      title: 'اوردر بلاک (<span class="ltr mono">Order Block</span>)',
      body: 'آخرین کندل قرمز (مخالف) درست قبل از یک حرکت انفجاری سبز که ساختار بازار را می‌شکند (<span class="ltr mono">BOS</span>). در بسیاری از موارد، قیمت یک بار برای پر کردن سفارش‌های باقی‌مانده به آن برمی‌گردد!'
    },
    fvg: {
      svg: `<svg viewBox="0 0 740 205" fill="none">
        <!-- 3-candle impulse -->
        <line x1="210" y1="118" x2="210" y2="168" stroke="#059669" stroke-width="2.5"/>
        <rect x="194" y="128" width="32" height="30" rx="4" fill="#059669"/>
        <rect x="256" y="58" width="32" height="88" rx="4" fill="#059669"/>
        <line x1="334" y1="22" x2="334" y2="80" stroke="#059669" stroke-width="2.5"/>
        <rect x="318" y="34" width="32" height="36" rx="4" fill="#059669"/>
        <!-- Highlight Gap -->
        <rect x="226" y="80" width="390" height="38" rx="7" fill="#4f46e5" fill-opacity="0.16" stroke="#4f46e5" stroke-dasharray="5 4"/>
        <text x="480" y="103" text-anchor="middle" font-family="JetBrains Mono" font-size="11" font-weight="800" fill="#4f46e5">Fair Value Gap (FVG / عدم تعادل)</text>
        <path class="ch6-draw" d="M350 40 L430 98 L545 36 L635 18" stroke="#2563eb" stroke-width="2.8" stroke-dasharray="4 4"/>
      </svg>`,
      title: 'شکاف ارزش منصفانه (<span class="ltr mono">Fair Value Gap / FVG</span>)',
      body: 'وقتی کندل وسطی آنقدر پرقدرت و سریع حرکت می‌کند که بین سایه بالای کندل ۱ و سایه پایین کندل ۳ یک فضای خالی می‌ماند، بازار اغلب مثل آهنربا برمی‌گردد تا آن فضا را پر کند.'
    }
  };
  function renderSmc(k) {
    document.getElementById('ch6SmcStage').innerHTML = smcData[k].svg;
    document.getElementById('ch6SmcExplain').innerHTML = `<h4>${smcData[k].title}</h4><p style="font-size:0.86rem;color:var(--text-secondary)">${smcData[k].body}</p>`;
  }
  view.querySelectorAll('[data-smc]').forEach(b => b.addEventListener('click', () => {
    view.querySelectorAll('[data-smc]').forEach(x => x.classList.remove('active'));
    b.classList.add('active'); renderSmc(b.dataset.smc);
  }));
  renderSmc('sweep');

  /* =====================================================================
     6 Classic Chart Patterns Grid
  ===================================================================== */
  const classics = [
    { name: 'دو کف (Double Bottom / W)', tag: 'برگشتی صعودی', cls: 'chip-emerald', path: 'M12 24 L38 78 L62 46 L86 78 L112 26', line: 'M24 46 H122', col: '#059669', tip: 'ورود: شکست خط گردن | SL: زیر کف دوم' },
    { name: 'دو سقف (Double Top / M)', tag: 'برگشتی نزولی', cls: 'chip-rose', path: 'M12 80 L38 24 L62 56 L86 24 L112 78', line: 'M24 56 H122', col: '#e11d48', tip: 'ورود: شکست خط گردن رو به پایین | SL: بالای سقف دوم' },
    { name: 'سر و شانه (Head & Shoulders)', tag: 'برگشتی نزولی', cls: 'chip-rose', path: 'M10 78 L28 48 L44 68 L64 16 L84 68 L100 48 L118 82', line: 'M18 68 H118', col: '#e11d48', tip: 'هدف ریزش: فاصله سر تا خط گردن' },
    { name: 'پرچم صعودی (Bull Flag)', tag: 'ادامه‌دهنده صعودی', cls: 'chip-emerald', path: 'M14 82 L44 24 L62 44 L76 30 L92 50 L118 14', line: 'M42 22 L94 42 M46 38 L94 56', col: '#059669', tip: 'ورود: شکست کانال اصلاحی به سمت بالا' },
    { name: 'مثلث صعودی (Ascending Triangle)', tag: 'ادامه‌دهنده صعودی', cls: 'chip-blue', path: 'M12 80 L32 34 L54 68 L74 34 L90 54 L112 18', line: 'M22 34 H108 M12 80 L94 52', col: '#2563eb', tip: 'خریداران کف‌ها را بالاتر می‌آورند تا سقف بشکند' },
    { name: 'گوه نزولی (Falling Wedge)', tag: 'برگشتی صعودی', cls: 'chip-emerald', path: 'M14 22 L38 66 L54 34 L76 74 L88 50 L114 20', line: 'M14 22 L96 54 M28 62 L92 78', col: '#059669', tip: 'فشردگی فروشندگان؛ معمولاً با شکست پرقدرت صعودی همراه است' }
  ];
  document.getElementById('ch6ClassicGrid').innerHTML = classics.map(p => `
    <div class="ch6-pat-card">
      <div class="ch6-pat-svg">
        <svg width="132" height="96" viewBox="0 0 132 96" fill="none">
          <path d="${p.line}" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
          <path d="${p.path}" stroke="${p.col}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
        </svg>
      </div>
      <span class="chip ${p.cls}" style="width:fit-content">${p.tag}</span>
      <strong style="font-size:0.88rem">${p.name}</strong>
      <p style="font-size:0.79rem;color:var(--text-secondary)">${p.tip}</p>
    </div>
  `).join('');

  /* =====================================================================
     Interactive Divergence Visualizer
  ===================================================================== */
  const divData = {
    bull: `<svg viewBox="0 0 720 205" fill="none">
      <text x="20" y="24" font-family="Vazirmatn" font-size="11.5" font-weight="800" fill="var(--text-primary)">قیمت (Price): کف پایین‌تر (Lower Low)</text>
      <path class="ch6-draw" d="M60 40 L210 86 L340 48 L510 100 L640 34" stroke="#0f172a" stroke-width="3" style="stroke:var(--text-primary)"/>
      <line x1="210" y1="86" x2="510" y2="100" stroke="#e11d48" stroke-width="2.2" stroke-dasharray="5 4"/>
      <text x="20" y="130" font-family="Vazirmatn" font-size="11.5" font-weight="800" fill="#059669">RSI: کف بالاتر (Higher Low) — ضعف فروشندگان!</text>
      <path class="ch6-draw" d="M60 144 L210 184 L340 150 L510 166 L640 132" stroke="#059669" stroke-width="3"/>
      <line x1="210" y1="184" x2="510" y2="166" stroke="#059669" stroke-width="2.2" stroke-dasharray="5 4"/>
    </svg>`,
    bear: `<svg viewBox="0 0 720 205" fill="none">
      <text x="20" y="24" font-family="Vazirmatn" font-size="11.5" font-weight="800" fill="var(--text-primary)">قیمت (Price): سقف بالاتر (Higher High)</text>
      <path class="ch6-draw" d="M60 94 L210 52 L340 82 L510 34 L640 96" stroke="#0f172a" stroke-width="3" style="stroke:var(--text-primary)"/>
      <line x1="210" y1="52" x2="510" y2="34" stroke="#059669" stroke-width="2.2" stroke-dasharray="5 4"/>
      <text x="20" y="130" font-family="Vazirmatn" font-size="11.5" font-weight="800" fill="#e11d48">RSI: سقف پایین‌تر (Lower High) — خستگی خریداران!</text>
      <path class="ch6-draw" d="M60 182 L210 142 L340 174 L510 158 L640 190" stroke="#e11d48" stroke-width="3"/>
      <line x1="210" y1="142" x2="510" y2="158" stroke="#e11d48" stroke-width="2.2" stroke-dasharray="5 4"/>
    </svg>`
  };
  document.getElementById('ch6DivStage').innerHTML = divData.bull;
  view.querySelectorAll('[data-div]').forEach(b => b.addEventListener('click', () => {
    view.querySelectorAll('[data-div]').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    document.getElementById('ch6DivStage').innerHTML = divData[b.dataset.div];
  }));

  /* =====================================================================
     LAB #4: A+ Setup Confluence Grader (0-100)
  ===================================================================== */
  const confItems = [
    ['c1', 'معامله هم‌جهت با روند اصلی (1D / 4H)', 20],
    ['c2', 'برخورد قیمت به یک ناحیه مهم حمایت/مقاومت یا OB/FVG', 20],
    ['c3', 'وقوع Liquidity Sweep یا واگرایی RSI روی ناحیه', 15],
    ['c4', 'تأیید کندلی واضح یا CHoCH در تایم‌فریم ورود', 20],
    ['c5', 'حجم معاملات بالاتر از میانگین در شکست/برگشت', 10],
    ['c6', 'نسبت سود به ریسک (R:R) حداقل 1:2 یا بالاتر', 15]
  ];
  const confOn = new Set(['c1', 'c2']);
  function renderConfGrader() {
    document.getElementById('ch6ConfList').innerHTML = confItems.map(([id, label, w]) => `
      <div class="ch6-conf-item ${confOn.has(id) ? 'on' : ''}" data-conf="${id}">
        <span>${label}</span>
        <span class="mono">+${w}</span>
      </div>
    `).join('');
    view.querySelectorAll('[data-conf]').forEach(el => el.addEventListener('click', () => {
      const id = el.dataset.conf;
      if (confOn.has(id)) confOn.delete(id); else confOn.add(id);
      renderConfGrader();
    }));
    const score = confItems.reduce((sum, [id, , w]) => sum + (confOn.has(id) ? w : 0), 0);
    const ring = document.getElementById('ch6GradeRing');
    ring.textContent = _toFa(score);
    const col = score >= 80 ? 'var(--emerald)' : score >= 55 ? 'var(--amber)' : 'var(--rose)';
    ring.style.borderColor = col; ring.style.color = col;
    document.getElementById('ch6GradeTitle').textContent =
      score >= 80 ? 'ستاپ طلایی A+ — آماده اجرا با ریسک استاندارد' :
      score >= 55 ? 'ستاپ متوسط B — فقط با نصف حجم یا صبر برای تایید بیشتر' : 'درجه C — ورود ممنوع! نویز بازار است';
    document.getElementById('ch6GradeDesc').textContent =
      score >= 80 ? 'هم‌گرایی عالی بین ساختار، ناحیه، تایید و R:R وجود دارد.' : 'حرفه‌ای‌ها به جای ۱۰ معامله ضعیف، فقط منتظر ۲ ستاپ بالای ۸۰ امتیاز می‌مانند!';
  }
  renderConfGrader();

  /* =====================================================================
     LAB #5: 5 Interactive Chart Practice Simulator
  ===================================================================== */
  const simCharts = [
    {
      title: 'چارت ۱: شکست مقاومت، پولبک و پوشای صعودی در روند صعودی',
      correct: 'buy',
      svg: `<svg viewBox="0 0 720 190" fill="none">
        <rect x="20" y="96" width="680" height="22" fill="#2563eb" fill-opacity="0.14"/>
        <text x="58" y="90" font-family="Vazirmatn" font-size="10.5" font-weight="700" fill="#2563eb">S/R Flip (حمایت جدید)</text>
        <path d="M35 165 L125 108 L195 148 L275 106 L345 142 L430 48 L495 98 L545 88" stroke="var(--text-primary)" stroke-width="2.5"/>
        <rect x="480" y="94" width="16" height="16" fill="#e11d48"/>
        <rect x="506" y="76" width="20" height="36" fill="#059669"/>
        <text x="610" y="54" font-family="Vazirmatn" font-size="11" font-weight="800" fill="#059669">Bullish Engulfing روی حمایت!</text>
      </svg>`,
      exp: 'خرید (Long) کاملاً منطقی است! هم روند اصلی صعودی است، هم مقاومت به حمایت تبدیل شده (S/R Flip) و هم پوشای صعودی تایید داده است.'
    },
    {
      title: 'چارت ۲: برخورد به سقف تاریخی با واگرایی نزولی RSI و ستاره دنباله‌دار',
      correct: 'sell',
      svg: `<svg viewBox="0 0 720 190" fill="none">
        <rect x="20" y="28" width="680" height="22" fill="#e11d48" fill-opacity="0.14"/>
        <path d="M40 120 L180 50 L290 88 L470 32 L540 60" stroke="var(--text-primary)" stroke-width="2.5"/>
        <line x1="470" y1="14" x2="470" y2="54" stroke="#e11d48" stroke-width="3"/>
        <rect x="460" y="42" width="20" height="12" fill="#e11d48"/>
        <text x="580" y="138" font-family="Vazirmatn" font-size="11" font-weight="800" fill="#e11d48">RSI: سقف پایین‌تر (Bearish Div)</text>
        <path d="M180 144 L470 166" stroke="#e11d48" stroke-width="2.5" stroke-dasharray="5 4"/>
      </svg>`,
      exp: 'فروش / عدم خرید! واگرایی نزولی روی مقاومت مهم همراه با سایه بلند بالایی (رد قیمت) نشان می‌دهد احتمال اصلاح شدید بالاست.'
    },
    {
      title: 'چارت ۳: شکست مقاومت فقط با یک سایه و حجم بسیار پایین',
      correct: 'wait',
      svg: `<svg viewBox="0 0 720 190" fill="none">
        <line x1="30" y1="78" x2="690" y2="78" stroke="#d97706" stroke-width="2" stroke-dasharray="6 4"/>
        <path d="M40 142 L180 86 L310 126 L435 84 L500 106 L530 48 L560 94" stroke="var(--text-primary)" stroke-width="2.5"/>
        <line x1="530" y1="42" x2="530" y2="96" stroke="#e11d48" stroke-width="3"/>
        <text x="530" y="34" text-anchor="middle" font-family="Vazirmatn" font-size="11" font-weight="800" fill="#d97706">سایه بدون بسته شدن بدنه + حجم کم</text>
        <rect x="522" y="156" width="16" height="14" fill="#94a3b8"/>
        <text x="530" y="182" text-anchor="middle" font-family="Vazirmatn" font-size="10" fill="var(--text-muted)">حجم ضعیف</text>
      </svg>`,
      exp: 'صبر کنید (Wait)! این یک تله شکست جعلی (Fakeout) کلاسیک است. تا کندل با بدنه و حجم بالا بسته نشود ورود خطرناک است.'
    },
    {
      title: 'چارت ۴: Liquidity Sweep زیر کف‌های برابر + CHoCH صعودی تمیز',
      correct: 'buy',
      svg: `<svg viewBox="0 0 720 190" fill="none">
        <line x1="40" y1="128" x2="520" y2="128" stroke="#e11d48" stroke-dasharray="5 4"/>
        <path d="M50 76 L150 128 L250 88 L350 128 L420 168 L510 74 L560 94" stroke="#2563eb" stroke-width="3"/>
        <line x1="250" y1="88" x2="525" y2="88" stroke="#059669" stroke-dasharray="5 4"/>
        <text x="420" y="185" text-anchor="middle" font-family="Vazirmatn" font-size="10.5" font-weight="800" fill="#e11d48">Sweep!</text>
        <text x="550" y="64" font-family="JetBrains Mono" font-size="11" font-weight="900" fill="#059669">CHoCH</text>
      </svg>`,
      exp: 'خرید (Long) عالی! شکار نقدینگی زیر Equal Lows و شکست سریع آخرین سقف (CHoCH) یکی از تمیزترین ستاپ‌های SMC است.'
    },
    {
      title: 'چارت ۵: قیمت دقیقاً در وسط یک محدوده رنج شلوغ و بی‌روند',
      correct: 'wait',
      svg: `<svg viewBox="0 0 720 190" fill="none">
        <rect x="40" y="34" width="640" height="122" rx="10" fill="#d97706" fill-opacity="0.08" stroke="#d97706" stroke-dasharray="5 4"/>
        <path d="M55 144 L140 44 L235 142 L335 46 L420 100 L480 94 L535 104 L605 90" stroke="var(--text-primary)" stroke-width="2.6"/>
        <circle cx="535" cy="98" r="10" fill="#d97706" fill-opacity="0.35" stroke="#d97706" stroke-width="2"/>
        <text x="535" y="128" text-anchor="middle" font-family="Vazirmatn" font-size="11" font-weight="800" fill="#b45309">وسط رنج (No-Man's Land)</text>
      </svg>`,
      exp: 'صبر کنید (Wait)! وسط رنج احتمال بالا یا پایین رفتن ۵۰/۵۰ است و هیچ برتری آماری یا نسبت R:R خوبی ندارید.'
    }
  ];
  let simCur = 0;
  const simResults = {};

  function renderSim() {
    const sc = simCharts[simCur];
    document.getElementById('ch6SimDots').innerHTML = simCharts.map((_, i) => {
      const cls = i === simCur ? 'active' : simResults[i] === true ? 'ok' : simResults[i] === false ? 'bad' : '';
      return `<button class="ch6-sim-dot ${cls}" data-c6sim="${i}">چارت ${_toFa(i + 1)}</button>`;
    }).join('');
    view.querySelectorAll('[data-c6sim]').forEach(b => b.addEventListener('click', () => { simCur = Number(b.dataset.c6sim); renderSim(); }));

    document.getElementById('ch6SimStage').innerHTML = `<div style="font-weight:800;font-size:0.95rem;margin-bottom:10px">${sc.title}</div>${sc.svg}`;
    document.getElementById('ch6SimControls').innerHTML = `
      <button class="btn btn-emerald btn-sm" data-c6guess="buy">خرید (Long / Buy)</button>
      <button class="btn btn-rose btn-sm" data-c6guess="sell">فروش / احتیاط (Sell)</button>
      <button class="btn btn-secondary btn-sm" data-c6guess="wait">صبر (Wait / No Setup)</button>
    `;
    document.getElementById('ch6SimFeedback').innerHTML = '';
    view.querySelectorAll('[data-c6guess]').forEach(btn => btn.addEventListener('click', () => {
      const ok = btn.dataset.c6guess === sc.correct;
      simResults[simCur] = ok;
      const score = Object.values(simResults).filter(Boolean).length;
      document.getElementById('ch6SimScore').textContent = `امتیاز: ${_toFa(score)} از ۵`;
      document.getElementById('ch6SimFeedback').innerHTML = `
        <div class="callout ${ok ? 'emerald' : 'rose'}" style="margin:0">
          <svg class="icon" style="color:${ok ? 'var(--emerald)' : 'var(--rose)'}"><use href="#${ok ? 'i-check-circle' : 'i-x-circle'}"></use></svg>
          <div><h4>${ok ? 'تحلیل کاملاً درست!' : 'دوباره چارت را ببینید'}</h4><p>${sc.exp}</p></div>
        </div>
      `;
      if (Object.keys(simResults).length >= 5) {
        ch6DoneMissions.add('c6m5');
        localStorage.setItem(CH6_KEYS.missions, JSON.stringify([...ch6DoneMissions]));
        renderCh6Missions();
      }
      renderSimDotsOnly();
    }));
  }
  function renderSimDotsOnly() {
    document.getElementById('ch6SimDots').innerHTML = simCharts.map((_, i) => {
      const cls = i === simCur ? 'active' : simResults[i] === true ? 'ok' : simResults[i] === false ? 'bad' : '';
      return `<button class="ch6-sim-dot ${cls}" data-c6sim="${i}">چارت ${_toFa(i + 1)}</button>`;
    }).join('');
    view.querySelectorAll('[data-c6sim]').forEach(b => b.addEventListener('click', () => { simCur = Number(b.dataset.c6sim); renderSim(); }));
  }
  renderSim();

  /* =====================================================================
     7 Rare Analytical Secrets
  ===================================================================== */
  const ch6Secrets = [
    ['راز BTC Dominance و TOTAL3 (چرا آلت‌کوین‌ها می‌ریزند؟)', 'مهم‌ترین ابزار مخصوص بازار کریپتو', 'وقتی بیت‌کوین رشد می‌کند ولی BTC.D (سهم بیت‌کوین از کل بازار) هم بالا می‌رود، نقدینگی از آلت‌کوین‌ها خارج شده و وارد بیت‌کوین می‌شود! بهترین زمان رشد آلت‌کوین‌ها (Altseason) وقتی است که بیت‌کوین باثبات یا صعودی است و BTC.D شروع به ریزش می‌کند.'],
    ['قانون «برخورد چهارم» (The 4th Touch Rule)', 'برخلاف تصور عامه، مقاومت با ضربه‌های زیاد قوی‌تر نمی‌شود!', 'هر بار که قیمت به یک مقاومت می‌کوبد، بخشی از سفارش‌های فروش خورده می‌شود. در برخورد ۳ یا ۴ احتمال شکست واقعی بسیار بیشتر از برگشت است!'],
    ['ناحیه طلایی فیبوناچی (0.618 – 0.786 OTE)', 'جایی که اصلاح‌ها معمولاً تمام می‌شوند', 'بعد از یک موج صعودی قوی، ابزار Fibonacci Retracement را از کف تا سقف بکشید. ناحیه 0.618 تا 0.786 (Optimal Trade Entry) اگر با Order Block یا S/R Flip هم‌زمان شود، یکی از دقیق‌ترین نقاط ورود است!'],
    ['تله چارت‌های تایم‌فریم پایین (Noise Trap)', 'چرا ۵ دقیقه حساب‌ها را خالی می‌کند؟', 'در تایم ۱ یا ۵ دقیقه، فقط یک سفارش چندمیلیون دلاری یک نهنگ می‌تواند تمام الگوها و خطوط را بشکند. تحلیل واقعی همیشه از 4H و 1D شروع می‌شود.'],
    ['جاذبه اعداد رُند روانی (Round Numbers)', 'چرا $90k و $100k دیوارهای بزرگ دارند؟', 'بانک‌ها، الگوریتم‌ها و هزاران انسان سفارش‌های خرید و فروششان را روی عددهای رُند قرار می‌دهند. همیشه TP را کمی قبل از عدد رُند (مثلاً $99,400 نه $100,000) بگذارید!'],
    ['قانون «وسط رنج معامله نکن!» (No-Man’s Land)', 'حفظ ۵۰٪ از سرمایه در روزهای بی‌تصمیمی', 'اگر قیمت بین حمایت و مقاومت معلق است، هیچ مزیتی ندارید. بهترین معامله‌گران ۸۰٪ وقت خود را صرف صبر کردن می‌کنند، نه کلیک کردن!'],
    ['چطور چارت واقعی را از فیک‌های اینستاگرام تشخیص دهیم؟', 'چشم تیز تحلیلگر حرفه‌ای', 'کلاهبرداران همیشه یک اسکرین‌شات بعد از حرکت بازار می‌گیرند و روی گذشته خط می‌کشند! یک تحلیل واقعی قبل از حرکت بازار سه چیز دارد: (۱) شرط ورود، (۲) نقطه باطل شدن فرضیه (SL)، و (۳) مدیریت ریسک.']
  ];
  document.getElementById('ch6SecretsWrap').innerHTML = ch6Secrets.map(([t, s, body], i) => `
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
     10 Practical Missions
  ===================================================================== */
  const ch6Missions = [
    ['c6m1', 'در سازنده زنده کندل (درس ۶.۲)، هر ۴ الگوی آماده را بسازید و تفاوت سایه و بدنه را لمس کنید'],
    ['c6m2', 'تمام ۴ حالت ساختار بازار (صعودی، نزولی، CHoCH، رنج) را در درس ۶.۴ مقایسه نمایید'],
    ['c6m3', 'یک حساب رایگان در TradingView باز کنید و یک چارت تمیز BTC/USDT با EMA 50 و 200 بسازید'],
    ['c6m4', 'روی چارت روزانه بیت‌کوین یک ناحیه حمایت مهم و یک مقاومت (Zone) رسم کنید'],
    ['c6m5', 'تمام ۵ چارت تمرینی در شبیه‌ساز درس ۶.۱۰ را بررسی و امتیاز بگیرید'],
    ['c6m6', 'یک نمونه واقعی واگرایی صعودی یا نزولی روی RSI در چارت 4H یا 1D پیدا کنید'],
    ['c6m7', 'یک Order Block و یک Fair Value Gap واقعی در چارت اتریوم یا بیت‌کوین علامت بزنید'],
    ['c6m8', 'در TradingView چارت BTC.D (دامیننس بیت‌کوین) را باز و حرکت آن را ببینید'],
    ['c6m9', 'قبل از هر معامله آزمایشی بعدی، امتیاز آن را در ابزار A+ Grader (درس ۶.۹) بسنجید'],
    ['c6m10', 'در آزمون جامع فصل ششم حداقل نمره ۸۰٪ (۸ از ۱۰) بگیرید']
  ];
  function renderCh6Missions() {
    document.getElementById('ch6MissionsList').innerHTML = ch6Missions.map(([id, title]) => `
      <div class="mission-row ${ch6DoneMissions.has(id) ? 'done' : ''}" data-c6mid="${id}">
        <div class="check-box"><svg class="icon icon-sm" style="width:14px;height:14px;stroke-width:3"><use href="#i-check"></use></svg></div>
        <div class="m-title" style="font-size:0.88rem;font-weight:700">${title}</div>
      </div>
    `).join('');
    view.querySelectorAll('[data-c6mid]').forEach(r => r.addEventListener('click', () => {
      const id = r.dataset.c6mid;
      if (ch6DoneMissions.has(id)) ch6DoneMissions.delete(id); else ch6DoneMissions.add(id);
      localStorage.setItem(CH6_KEYS.missions, JSON.stringify([...ch6DoneMissions]));
      renderCh6Missions();
    }));
    const pct = Math.round((ch6DoneMissions.size / ch6Missions.length) * 100);
    document.getElementById('ch6MissionPct').textContent = _toFa(pct) + '٪';
    document.getElementById('ch6MissionBar').style.width = pct + '%';
    document.getElementById('ch6MissionBanner').classList.toggle('show', pct === 100);
  }
  document.getElementById('ch6GoQuizBtn').addEventListener('click', () => setCh6Lesson(11));
  renderCh6Missions();

  /* =====================================================================
     Comprehensive 10-Question Final Exam
  ===================================================================== */
  const ch6QuizData = [
    ['یک کندل «چکش (Hammer)» دقیقاً چه پیامی درباره نبرد خریداران و فروشندگان می‌دهد؟', ['فروشندگان کاملاً پیروز شدند', 'قیمت پایین رفت ولی خریداران با قدرت دفاع کردند و قیمت را بالا بستند', 'بازار بسته است', 'حجم صفر شده'], 1, 'سایه پایین بلند نشان‌دهنده رد شدید قیمت‌های پایین‌تر توسط خریداران است.'],
    ['در چه حالتی یک روند نزولی اولین نشانه برگشت به صعود را می‌دهد؟', ['وقتی RSI فقط یک بار ۳۰ شود', 'وقتی اولین CHoCH (شکست آخرین سقف پایین‌تر LH) با قدرت شکل بگیرد', 'وقتی کسی در تلگرام بگوید', 'در برخورد اول به وسط رنج'], 1, 'CHoCH یا تغییر شخصیت بازار مهم‌ترین علامت فنی چرخش کنترل از فروشنده به خریدار است.'],
    ['تفاوت اصلی BOS و CHoCH چیست؟', ['هیچ فرقی ندارند', 'BOS ادامه روند فعلی را تایید می‌کند؛ CHoCH اولین هشدار تغییر جهت روند است', 'BOS فقط روی بیت‌کوین کار می‌کند', 'CHoCH یک اندیکاتور است'], 1, 'شکست ساختار هم‌جهت با روند = BOS؛ شکست مخالف روند = CHoCH.'],
    ['چه زمانی می‌توان گفت یک شکست مقاومت (Breakout) واقعی‌تر است و احتمال Fakeout کمتر دارد؟', ['فقط یک سایه کوتاه بالا برود', 'کندل با بدنه کامل + حجم بالا بسته شود و روی ناحیه Retest بزند', 'در تایم‌فریم ۱ دقیقه', 'بدون بررسی حجم'], 1, 'بسته شدن بدنه همراه با افزایش حجم و Retest تمیز بهترین فیلتر ضدتله است.'],
    ['«Fair Value Gap (FVG)» چیست؟', ['یک کارمزد صرافی', 'فضای خالی قیمتی بین ۳ کندل در یک حرکت انفجاری که اغلب مثل آهنربا پر می‌شود', 'یک مدل کیف پول', 'نام یک ارز جدید'], 1, 'عدم تعادل سریع قیمتی معمولاً دوباره توسط بازار لمس و پر می‌شود.'],
    ['وقتی قیمت یک کف پایین‌تر (LL) می‌زند اما RSI یک کف بالاتر (HL) می‌سازد، چه رخ داده است؟', ['واگرایی نزولی', 'واگرایی صعودی (Bullish Divergence — ضعف فروشندگان)', 'روند رنج', 'Fakeout قطعی'], 1, 'نشان می‌دهد با اینکه قیمت پایین رفته، قدرت فروشندگان نسبت به موج قبل ضعیف‌تر شده است.'],
    ['چرا فروختن بیت‌کوین صرفاً به خاطر «RSI بالای ۷۰» یک اشتباه رایج است؟', ['چون RSI اشتباه کار می‌کند', 'در یک روند صعودی قوی، RSI می‌تواند هفته‌ها بالای ۷۰ بماند در حالی که قیمت هنوز می‌تازد', 'RSI باید روی ۵۰۰ باشد', 'چون حجم صفر می‌شود'], 1, 'اشباع خرید در روندهای قوی یعنی مومنتوم شدید، نه حتماً ریزش فوری!'],
    ['ترتیب درست تحلیل چندتایم‌فریمی (Top-Down) کدام است؟', ['اول ۱m بعد ۱D', 'اول تایم‌فریم بالا (1D/1W) برای جهت، بعد 4H برای ناحیه، بعد 15m/1H برای ورود', 'فقط ۵m', 'تایم‌فریم هیچ اهمیتی ندارد'], 1, 'تایم‌فریم بزرگ نقشه راه را می‌دهد و تایم‌فریم کوچک ورود دقیق با حد ضرر کوچک می‌سازد.'],
    ['وقتی BTC.D (دامیننس بیت‌کوین) همزمان با رشد بیت‌کوین بالا می‌رود، معمولاً چه اثری روی آلت‌کوین‌ها دارد؟', ['آلت‌کوین‌ها ۱۰ برابر می‌روند', 'پول به سمت بیت‌کوین متمرکز می‌شود و بیشتر آلت‌کوین‌ها عقب می‌مانند یا می‌ریزند', 'هیچ اثری ندارد', 'کارمزد صفر می‌شود'], 1, 'رشد BTC.D یعنی سهم بیت‌کوین از کل بازار در حال افزایش است.'],
    ['چرا در ابزار A+ Grader نباید وارد ستاپ‌های زیر ۷۰ امتیاز شد؟', ['چون سودشان زیاد است', 'حرفه‌ای‌ها فقط منتظر هم‌گرایی (Confluence) چند دلیل قوی می‌مانند نه معاملات متوسط', 'چون صرافی اجازه نمی‌دهد', 'چون کارمزد بیشتر است'], 1, 'کیفیت ستاپ بسیار مهم‌تر از تعداد معاملات است.']
  ];
  let c6QAns = {}, c6QGraded = false;
  function renderCh6Quiz() {
    document.getElementById('ch6QuizWrap').innerHTML = ch6QuizData.map(([q, opts, ans, exp], qi) => `
      <div class="quiz-card">
        <div style="font-weight:800;font-size:0.93rem"><span class="chip chip-blue" style="margin-left:8px">${_toFa(qi + 1)}</span>${q}</div>
        <div class="quiz-opts">
          ${opts.map((o, oi) => {
            let c = 'quiz-opt';
            if (!c6QGraded && c6QAns[qi] === oi) c += ' selected';
            if (c6QGraded && oi === ans) c += ' correct';
            else if (c6QGraded && c6QAns[qi] === oi && oi !== ans) c += ' wrong';
            return `<button class="${c}" data-c6qi="${qi}" data-c6oi="${oi}" ${c6QGraded ? 'disabled' : ''}>${o}</button>`;
          }).join('')}
        </div>
        <div class="quiz-exp ${c6QGraded ? 'show' : ''}"><strong>توضیح:</strong> ${exp}</div>
      </div>
    `).join('');
    view.querySelectorAll('.quiz-opt').forEach(b => b.addEventListener('click', () => {
      if (c6QGraded) return;
      c6QAns[Number(b.dataset.c6qi)] = Number(b.dataset.c6oi);
      renderCh6Quiz();
    }));
  }
  document.getElementById('ch6GradeQuiz').addEventListener('click', () => {
    if (Object.keys(c6QAns).length < ch6QuizData.length) return _toast('لطفاً به همه ۱۰ سوال پاسخ دهید');
    c6QGraded = true; renderCh6Quiz();
    const correct = ch6QuizData.filter((q, i) => c6QAns[i] === q[2]).length;
    const pct = Math.round((correct / ch6QuizData.length) * 100);
    const prev = Number(localStorage.getItem(CH6_KEYS.quizBest) || 0);
    if (pct > prev) localStorage.setItem(CH6_KEYS.quizBest, String(pct));
    if (pct >= 80) {
      ch6DoneMissions.add('c6m10');
      localStorage.setItem(CH6_KEYS.missions, JSON.stringify([...ch6DoneMissions]));
      renderCh6Missions();
    }
    document.getElementById('ch6QuizBanner').classList.add('show');
    document.getElementById('ch6QuizTitle').textContent = pct >= 80 ? 'عالی! به سطح تحلیلگر مستقل در فصل ۶ رسیدید' : 'توضیحات را مرور کنید و دوباره امتحان دهید';
    document.getElementById('ch6QuizDesc').textContent = `${_toFa(correct)} پاسخ درست از ${_toFa(ch6QuizData.length)} سوال.`;
    document.getElementById('ch6QuizPct').textContent = _toFa(pct) + '٪';
    document.getElementById('ch6QuizPct').style.color = pct >= 80 ? 'var(--emerald)' : 'var(--amber)';
  });
  document.getElementById('ch6ResetQuiz').addEventListener('click', () => {
    c6QAns = {}; c6QGraded = false;
    document.getElementById('ch6QuizBanner').classList.remove('show');
    renderCh6Quiz();
  });
  renderCh6Quiz();

  // Initialize Chapter 6
  renderCh6Tabs();
  renderCh6Footers();
  updateCh6Progress();
})();