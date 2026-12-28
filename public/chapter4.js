/* =====================================================================
   Dari Crypto Academy — Chapter 4: Exchanges, Trading Basics & P2P Mastery
   Modular auto-loaded workspace (10 deep lessons, 4 interactive labs,
   4 P2P scam mockups, 7 pro tricks, 8 missions, 8-question exam).
   Zero emojis — crisp inline SVG vector icons & illustrations only.
===================================================================== */
(function () {
  'use strict';

  const CH4_KEYS = {
    lessons: 'crypto_v2_ch4_lessons',
    missions: 'crypto_v2_ch4_missions',
    quizBest: 'crypto_v2_ch4_quiz_best'
  };

  const _toFa = v => (typeof window.toFa === 'function' ? window.toFa(v) : String(v).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]));
  const _toast = msg => (typeof window.toast === 'function' ? window.toast(msg) : console.log(msg));

  // Chapter 4 scoped styles (Light & Dark mode compatible)
  const style = document.createElement('style');
  style.textContent = `
    .ch4-table-wrap {
      overflow-x: auto;
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      background: var(--bg-surface);
      margin-bottom: 18px;
    }
    .ch4-table {
      width: 100%;
      border-collapse: collapse;
      min-width: 680px;
      font-size: 0.84rem;
    }
    .ch4-table th, .ch4-table td {
      padding: 12px 14px;
      text-align: right;
      border-bottom: 1px solid var(--border);
      vertical-align: top;
    }
    .ch4-table thead th {
      background: var(--bg-subtle);
      color: var(--text-muted);
      font-weight: 800;
      font-size: 0.78rem;
    }
    .ch4-table tbody tr:last-child td { border-bottom: none; }
    .ch4-grid-2 {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 14px;
      margin-top: 14px;
    }
    .ch4-card {
      background: var(--bg-subtle);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      padding: 18px 20px;
      line-height: 1.76;
    }
    .ch4-card h4 { font-size: 0.96rem; font-weight: 800; margin-bottom: 6px; }
    .ch4-card ul { padding-right: 18px; color: var(--text-secondary); font-size: 0.85rem; }
    .ch4-card li { margin-bottom: 5px; }
    .ch4-ob {
      background: var(--bg-surface);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 14px;
      font-family: var(--font-mono);
      font-size: 0.78rem;
      direction: ltr;
    }
    .ch4-ob-row {
      display: flex;
      justify-content: space-between;
      padding: 4px 8px;
      border-radius: 6px;
      margin-bottom: 3px;
      position: relative;
      overflow: hidden;
    }
    .ch4-ob-row.ask { color: var(--rose); background: var(--rose-soft); }
    .ch4-ob-row.bid { color: var(--emerald); background: var(--emerald-soft); }
    .ch4-ob-mid {
      text-align: center;
      padding: 7px;
      margin: 6px 0;
      border-radius: 8px;
      background: var(--bg-muted);
      color: var(--text-primary);
      font-weight: 800;
      font-size: 0.82rem;
    }
    .ch4-merchant {
      background: var(--bg-surface);
      border: 1.5px solid var(--border);
      border-radius: 16px;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      cursor: pointer;
      transition: all 0.18s ease;
    }
    .ch4-merchant:hover { border-color: var(--blue-border); transform: translateY(-2px); }
    .ch4-merchant.picked-good { border-color: var(--emerald); background: var(--emerald-soft); }
    .ch4-merchant.picked-bad { border-color: var(--rose); background: var(--rose-soft); }
    .ch4-m-stat {
      display: flex;
      justify-content: space-between;
      font-size: 0.8rem;
      padding-top: 6px;
      border-top: 1px dashed var(--border);
      color: var(--text-secondary);
    }
    .ch4-fee-compare {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 12px;
      margin-top: 14px;
    }
    .ch4-fee-box {
      background: var(--bg-surface);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 16px;
      text-align: center;
    }
    .ch4-fee-box.best { border-color: var(--emerald); background: var(--emerald-soft); }
    .ch4-fee-box.worst { border-color: var(--rose-border); background: var(--rose-soft); }
    .ch4-step-row {
      display: flex;
      gap: 12px;
      align-items: flex-start;
      padding: 13px 15px;
      background: var(--bg-surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      margin-bottom: 9px;
    }
    .ch4-step-num {
      width: 28px;
      height: 28px;
      border-radius: 8px;
      background: var(--amber-soft);
      color: var(--amber);
      font-weight: 900;
      display: grid;
      place-items: center;
      flex-shrink: 0;
      font-size: 0.82rem;
    }
    @media (max-width: 720px) {
      .ch4-grid-2, .ch4-fee-compare { grid-template-columns: 1fr; }
    }
  `;
  document.head.appendChild(style);

  // Extra crisp SVG symbols for Chapter 4
  const svgSprite = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svgSprite.setAttribute('style', 'display:none');
  svgSprite.innerHTML = `
    <symbol id="i-ch4-swap" viewBox="0 0 24 24"><path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/></symbol>
    <symbol id="i-ch4-scale" viewBox="0 0 24 24"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></symbol>
    <symbol id="i-ch4-users" viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></symbol>
    <symbol id="i-ch4-calc" viewBox="0 0 24 24"><rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/></symbol>
  `;
  document.body.prepend(svgSprite);

  const ch4Lessons = [
    { title: 'CEX در برابر DEX', icon: 'i-building' },
    { title: 'دفتر سفارش و تله Convert', icon: 'i-chart' },
    { title: 'شبیه‌ساز سفارش‌ها', icon: 'i-ch4-swap' },
    { title: 'اسکرو (Escrow) در P2P', icon: 'i-ch4-scale' },
    { title: 'انتخاب فروشنده امن', icon: 'i-ch4-users' },
    { title: 'P2P و ضدبلاک برای افغان‌ها', icon: 'i-globe' },
    { title: 'ماشین‌حساب اسپرد افغانی', icon: 'i-ch4-calc' },
    { title: '۷ راز حرفه‌ای صرافی', icon: 'i-sparkles' },
    { title: 'تله‌های P2P و ۸ تمرین', icon: 'i-target' },
    { title: 'آزمون جامع فصل ۴', icon: 'i-award' }
  ];

  let ch4Current = 0;
  let ch4DoneLessons = new Set(JSON.parse(localStorage.getItem(CH4_KEYS.lessons) || '[]'));
  let ch4DoneMissions = new Set(JSON.parse(localStorage.getItem(CH4_KEYS.missions) || '[]'));

  const contentPad = document.querySelector('.content-pad');
  const view = document.createElement('section');
  view.className = 'view';
  view.id = 'viewChapter4';

  view.innerHTML = `
    <div class="chapter-header-card">
      <div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <span class="chip chip-amber">فصل ۴ از ۱۰ • راهنمای عملی بازار</span>
          <span class="chip chip-emerald" id="ch4StatusBadge">صرافی و P2P</span>
        </div>
        <h1>صرافی‌ها، معامله‌گری اولیه و ترفندهای P2P در افغانستان</h1>
      </div>
      <div style="min-width:210px">
        <div style="display:flex;justify-content:space-between;font-size:0.8rem;font-weight:700;margin-bottom:6px">
          <span>پیشرفت فصل چهارم</span>
          <span id="ch4ProgressText">۰٪</span>
        </div>
        <div class="bar-track"><div class="bar-fill" id="ch4ProgressBar" style="width:0%"></div></div>
      </div>
    </div>

    <div class="lesson-tabs-strip" id="ch4TabsStrip"></div>

    <!-- ============================================================
         LESSON 4.1: CEX vs DEX vs Local Sarraf
    ============================================================ -->
    <div class="lesson-panel active" data-ch4-panel="0">
      <div class="lesson-head">
        <span class="chip chip-blue">درس ۱ از ۱۰ • درک ساختار بازار</span>
        <h2>صرافی متمرکز (CEX)، غیرمتمرکز (DEX) و صرافان محلی چه فرقی دارند؟</h2>
        <p>قبل از اینکه پولتان را برای خرید یا فروش وارد صرافی کنید، باید دقیقاً بدانید پشت پرده هر پلتفرم چه می‌گذرد و کدام مسیر برای شرایط شما امن‌تر و ارزان‌تر است.</p>
      </div>

      <div class="illustration-box">
        <svg viewBox="0 0 760 175" fill="none" xmlns="http://www.w3.org/2000/svg">
          <!-- CEX -->
          <rect x="24" y="20" width="218" height="136" rx="20" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5"/>
          <rect x="44" y="38" width="40" height="40" rx="11" fill="#2563eb"/>
          <path d="M56 66V50h16v16M52 66h24" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>
          <text x="156" y="56" text-anchor="middle" font-family="Vazirmatn" font-size="13.5" font-weight="900" fill="#1e3a8a">صرافی متمرکز (CEX)</text>
          <text x="156" y="74" text-anchor="middle" font-family="JetBrains Mono" font-size="10" fill="#2563eb">Binance • Bybit • OKX</text>
          <text x="133" y="106" text-anchor="middle" font-family="Vazirmatn" font-size="11.2" fill="#334155">دفتر سفارشات، P2P و احراز هویت</text>
          <text x="133" y="126" text-anchor="middle" font-family="Vazirmatn" font-size="11" fill="#64748b">کلید خصوصی دست صرافی است</text>

          <!-- DEX -->
          <rect x="271" y="20" width="218" height="136" rx="20" fill="#ecfdf5" stroke="#059669" stroke-width="2.5"/>
          <rect x="291" y="38" width="40" height="40" rx="11" fill="#059669"/>
          <path d="M303 52h16m-4-4 4 4-4 4M319 64h-16m4-4-4 4 4 4" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="404" y="56" text-anchor="middle" font-family="Vazirmatn" font-size="13.5" font-weight="900" fill="#065f46">غیرمتمرکز (DEX)</text>
          <text x="404" y="74" text-anchor="middle" font-family="JetBrains Mono" font-size="10" fill="#059669">Uniswap • Jupiter • Hyperliquid</text>
          <text x="380" y="106" text-anchor="middle" font-family="Vazirmatn" font-size="11.2" fill="#334155">مستقیم با کیف پول شخصی خودتان</text>
          <text x="380" y="126" text-anchor="middle" font-family="Vazirmatn" font-size="11" fill="#64748b">بدون KYC و بدون مدیر مرکزی</text>

          <!-- Local Sarraf -->
          <rect x="518" y="20" width="218" height="136" rx="20" fill="#fffbeb" stroke="#d97706" stroke-width="2.5"/>
          <rect x="538" y="38" width="40" height="40" rx="11" fill="#d97706"/>
          <circle cx="558" cy="58" r="10" stroke="#fff" stroke-width="2.4"/>
          <text x="650" y="56" text-anchor="middle" font-family="Vazirmatn" font-size="13.5" font-weight="900" fill="#92400e">صراف / پل نقدی</text>
          <text x="650" y="74" text-anchor="middle" font-family="JetBrains Mono" font-size="10" fill="#b45309">AFN / USD Cash &lt;-&gt; USDT</text>
          <text x="627" y="106" text-anchor="middle" font-family="Vazirmatn" font-size="11.2" fill="#334155">تبدیل پول نقد محلی به تتر</text>
          <text x="627" y="126" text-anchor="middle" font-family="Vazirmatn" font-size="11" fill="#64748b">نیاز به بررسی TXID و اعتبار</text>
        </svg>
      </div>

      <div class="ch4-table-wrap">
        <table class="ch4-table">
          <thead>
            <tr>
              <th>ویژگی</th>
              <th>صرافی متمرکز (CEX)</th>
              <th>صرافی غیرمتمرکز (DEX)</th>
              <th>صراف / معامله حضوری</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>تبدیل پول نقد ↔ کریپتو</strong></td>
              <td>بله (از طریق P2P یا بانک)</td>
              <td>خیر (فقط کریپتو به کریپتو)</td>
              <td>بله (رایج در افغانستان)</td>
            </tr>
            <tr>
              <td><strong>احراز هویت (KYC)</strong></td>
              <td>معمولاً الزامی</td>
              <td>خیر (فقط اتصال کیف پول)</td>
              <td>بر اساس شناخت و اعتبار صراف</td>
            </tr>
            <tr>
              <td><strong>ریسک مسدودی حساب</strong></td>
              <td class="text-bad">وجود دارد (تحریم/مقررات)</td>
              <td class="text-good">بسیار پایین (کلید دست شماست)</td>
              <td>ندارد (ولی ریسک اعتماد انسانی دارد)</td>
            </tr>
            <tr>
              <td><strong>کارمزد معامله</strong></td>
              <td>۰.۰۴٪ تا ۰.۱٪ (در Spot)</td>
              <td>۰.۰۵٪ تا ۰.۳٪ + گس‌فی شبکه</td>
              <td>معمولاً ۱٪ تا ۳٪ اسپرد</td>
            </tr>
            <tr>
              <td><strong>بهترین کاربرد</strong></td>
              <td>معامله‌گری فعال، P2P و تبدیل شبکه</td>
              <td>حفظ استقلال، خرید توکن‌های جدید</td>
              <td>نقد کردن سریع افغانی/دالر با TXID</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="callout amber">
        <svg class="icon" style="color:var(--amber);margin-top:2px"><use href="#i-alert"></use></svg>
        <div>
          <h4>چطور از معتبر بودن یک صرافی متمرکز مطمئن شویم؟</h4>
          <p>قبل از واریز به هر صرافی جدید، در سایت مستقل <span class="ltr mono">coingecko.com/en/exchanges</span> یا <span class="ltr mono">defillama.com/cexs</span> حجم واقعی، سابقه امنیتی و <strong>Proof of Reserves (اثبات ذخایر)</strong> آن را بررسی کنید. به صرافی‌های بی‌نامی که در تلگرام تبلیغ «۰٪ کارمزد و بونوس ۲۰۰ دلاری» می‌دهند اعتماد نکنید!</p>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 4.2: Order Book, Bid/Ask & Convert Trap Lab #1
    ============================================================ -->
    <div class="lesson-panel" data-ch4-panel="1">
      <div class="lesson-head">
        <span class="chip chip-emerald">درس ۲ از ۱۰ • آزمایشگاه زنده #۱</span>
        <h2>دفتر سفارشات (<span class="ltr mono">Order Book</span>)، اسپرد و تله گران دکمه <span class="ltr mono">Convert</span>!</h2>
        <p>اکثر تازه‌کارها از دکمه وسوسه‌انگیز <strong>«Convert / تبدیل سریع (بدون کارمزد!)»</strong> استفاده می‌کنند — اما در حقیقت روی همان تبدیل «رایگان» ممکن است ۱٪ تا ۲.۵٪ گران‌تر بخرند! بیایید پشت پرده را ببینیم.</p>
      </div>

      <div class="ch4-grid-2" style="margin-bottom:20px;align-items:start">
        <div class="ch4-ob">
          <div style="display:flex;justify-content:space-between;color:var(--text-muted);font-size:0.72rem;margin-bottom:6px">
            <span>Price (USDT)</span><span>Size (BTC)</span><span>Side</span>
          </div>
          <div class="ch4-ob-row ask"><span>90,045.00</span><span>0.420</span><span>ASK (فروش)</span></div>
          <div class="ch4-ob-row ask"><span>90,030.00</span><span>0.185</span><span>ASK</span></div>
          <div class="ch4-ob-row ask"><span>90,012.50</span><span>0.610</span><span>Lowest Ask</span></div>
          <div class="ch4-ob-mid">Spread: $12.50 (0.014%)</div>
          <div class="ch4-ob-row bid"><span>90,000.00</span><span>0.890</span><span>Highest Bid</span></div>
          <div class="ch4-ob-row bid"><span>89,985.00</span><span>0.310</span><span>BID</span></div>
          <div class="ch4-ob-row bid"><span>89,970.00</span><span>1.240</span><span>BID (خرید)</span></div>
        </div>

        <div class="ch4-card">
          <h4>تفاوت <span class="ltr mono">Maker</span> و <span class="ltr mono">Taker</span> در ۵ ثانیه:</h4>
          <ul>
            <li><strong><span class="ltr mono">Maker</span> (سفارش Limit):</strong> وقتی قیمت دلخواهتان را در دفتر می‌گذارید و منتظر می‌مانید تا دیگران با شما معامله کنند. کارمزد <strong>کمتر</strong> می‌پردازید!</li>
            <li><strong><span class="ltr mono">Taker</span> (سفارش Market):</strong> وقتی عجله دارید و همین لحظه به قیمت موجود در دفتر می‌خرید/می‌فروشید. کارمزد <strong>بیشتر</strong> است.</li>
            <li><strong><span class="ltr mono">Spread</span> (اختلاف خرید و فروش):</strong> فاصله بین بهترین خریدار (Bid) و بهترین فروشنده (Ask). در صرافی‌های بزرگ روی BTC بسیار ریز است، ولی در دکمه <strong>Convert</strong> صرافی خودش یک اسپرد چاق به شما می‌دهد!</li>
          </ul>
        </div>
      </div>

      <!-- Interactive Lab #1: Convert vs Spot Fee Calculator -->
      <div class="sub-card" style="background:var(--bg-surface)">
        <h3 style="margin-bottom:6px">ماشین‌حساب اسپرد پنهان: دکمه Convert در برابر Spot واقعی</h3>
        <p style="font-size:0.83rem;color:var(--text-muted);margin-bottom:14px">ببینید اگر در طول سال چند بار معامله کنید، فقط با استفاده نکردن از Convert چقدر پول در جیبتان می‌ماند!</p>

        <div class="ch4-grid-2" style="margin-top:0">
          <div class="field">
            <label for="ch4ConvAmt">مبلغ هر معامله (USDT)</label>
            <input type="number" id="ch4ConvAmt" class="input mono" value="500" min="10" />
          </div>
          <div class="field">
            <label for="ch4ConvCount">تعداد معاملات (خرید + فروش)</label>
            <input type="number" id="ch4ConvCount" class="input mono" value="20" min="1" />
          </div>
        </div>

        <div class="ch4-fee-compare" id="ch4ConvResults"></div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 4.3: Order Types + Interactive Spot Order Simulator Lab #2
    ============================================================ -->
    <div class="lesson-panel" data-ch4-panel="2">
      <div class="lesson-head">
        <span class="chip chip-emerald">درس ۳ از ۱۰ • آزمایشگاه زنده #۲</span>
        <h2>انواع سفارش‌ها (<span class="ltr mono">Market / Limit / Stop-Loss / OCO</span>) + شبیه‌ساز</h2>
        <p>معامله‌گر حرفه‌ای پای گوشی نمی‌نشیند که قیمت را تعقیب کند؛ سفارش را می‌کارد و می‌رود دنبال زندگی‌اش! در شبیه‌ساز پایین یک سفارش بسازید تا محل قرارگیری آن روی نردبان قیمت و ریسک/ریوارد را ببینید.</p>
      </div>

      <div class="ch4-grid-2" style="margin-bottom:18px">
        <div class="ch4-card">
          <h4>۱. <span class="ltr mono">Market</span> (فوری) و ۲. <span class="ltr mono">Limit</span> (قیمت دلخواه)</h4>
          <ul>
            <li><strong>Market:</strong> همین لحظه به قیمت بازار می‌خرد. مناسب زمانی که سرعت حیاتی است (ولی ممکن است کمی Slippage بخورید).</li>
            <li><strong>Limit:</strong> مثلاً BTC الان <span class="ltr mono">$90,000</span> است و شما سفارش خرید در <span class="ltr mono">$86,500</span> می‌گذارید؛ فقط اگر قیمت به آنجا برسد خودکار خرید می‌شود!</li>
          </ul>
        </div>
        <div class="ch4-card">
          <h4>۳. <span class="ltr mono">Stop-Loss</span> (حد ضرر) و ۴. <span class="ltr mono">OCO</span></h4>
          <ul>
            <li><strong>Stop-Loss:</strong> اگر بازار خلاف پیش‌بینی شما بریزد، خودکار می‌فروشد تا کل سرمایه نابود نشود.</li>
            <li><strong>OCO (یکی دیگری را لغو می‌کند):</strong> همزمان هم <strong>حد سود</strong> بالا را می‌گذارید و هم <strong>حد ضرر</strong> پایین را! هر کدام زودتر فعال شود، دیگری خودکار کنسل می‌شود.</li>
          </ul>
        </div>
      </div>

      <!-- Interactive Lab #2: Spot Order Simulator -->
      <div class="sub-card" style="background:var(--bg-surface)">
        <h3 style="margin-bottom:10px">شبیه‌ساز ثبت سفارش حرفه‌ای (BTC/USDT — قیمت فعلی: <span class="ltr mono" style="color:var(--blue)">$90,000</span>)</h3>
        <div class="ch4-grid-2" style="align-items:start;margin-top:0">
          <div style="display:flex;flex-direction:column;gap:12px">
            <div class="field">
              <label for="ch4OrdType">نوع سفارش</label>
              <select id="ch4OrdType" class="input">
                <option value="limit">Limit Buy (خرید پایین‌تر از بازار)</option>
                <option value="market">Market Buy (خرید فوری در $90,000)</option>
                <option value="oco" selected>OCO (همزمان حد سود + حد ضرر بعد از خرید)</option>
              </select>
            </div>
            <div class="field">
              <label for="ch4OrdSize">مبلغ معامله (USDT)</label>
              <input type="number" id="ch4OrdSize" class="input mono" value="500" min="10" />
            </div>
            <div class="field" id="ch4EntryWrap">
              <label for="ch4OrdEntry">قیمت خرید / ورود ($)</label>
              <input type="number" id="ch4OrdEntry" class="input mono" value="90000" />
            </div>
            <div class="field" id="ch4TpWrap">
              <label for="ch4OrdTp">حد سود (Take Profit — $)</label>
              <input type="number" id="ch4OrdTp" class="input mono" value="98000" />
            </div>
            <div class="field" id="ch4SlWrap">
              <label for="ch4OrdSl">حد ضرر (Stop-Loss — $)</label>
              <input type="number" id="ch4OrdSl" class="input mono" value="86500" />
            </div>
          </div>

          <div class="ch4-card" id="ch4OrdOutput" style="background:var(--bg-subtle)"></div>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 4.4: P2P Escrow Flow Explained
    ============================================================ -->
    <div class="lesson-panel" data-ch4-panel="3">
      <div class="lesson-head">
        <span class="chip chip-amber">درس ۴ از ۱۰ • درک سیستم P2P</span>
        <h2>سیستم اسکرو (<span class="ltr mono">Escrow</span>) در P2P دقیقاً چگونه جلوی کلاهبرداری را می‌گیرد؟</h2>
        <p>در بازار P2P (فرد به فرد)، شما مستقیم از یک کاربر دیگر می‌خرید یا به او می‌فروشید. نقش صرافی مثل یک <strong>داور امین</strong> است که تا دو طرف تعهدشان را کامل انجام ندهند، ارز را در گاوصندوق خود قفل نگه می‌دارد.</p>
      </div>

      <div class="illustration-box">
        <svg viewBox="0 0 760 155" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="16" y="28" width="160" height="98" rx="16" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
          <text x="96" y="60" text-anchor="middle" font-family="Vazirmatn" font-size="12.5" font-weight="900" fill="#1e3a8a">۱. ثبت سفارش</text>
          <text x="96" y="82" text-anchor="middle" font-family="Vazirmatn" font-size="10.5" fill="#334155">صرافی USDT فروشنده</text>
          <text x="96" y="99" text-anchor="middle" font-family="Vazirmatn" font-size="10.5" fill="#334155">را موقتاً قفل می‌کند</text>

          <path d="M176 77H204" stroke="#64748b" stroke-width="2.5" stroke-dasharray="4 4"/>

          <rect x="204" y="28" width="166" height="98" rx="16" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
          <text x="287" y="60" text-anchor="middle" font-family="Vazirmatn" font-size="12.5" font-weight="900" fill="#92400e">۲. پرداخت وجه</text>
          <text x="287" y="82" text-anchor="middle" font-family="Vazirmatn" font-size="10.5" fill="#78350f">خریدار مبلغ را به حساب</text>
          <text x="287" y="99" text-anchor="middle" font-family="Vazirmatn" font-size="10.5" fill="#78350f">هم‌نام فروشنده می‌زند</text>

          <path d="M370 77H398" stroke="#64748b" stroke-width="2.5" stroke-dasharray="4 4"/>

          <rect x="398" y="28" width="166" height="98" rx="16" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
          <text x="481" y="60" text-anchor="middle" font-family="Vazirmatn" font-size="12.5" font-weight="900" fill="#3730a3">۳. تایید داخل بانک</text>
          <text x="481" y="82" text-anchor="middle" font-family="Vazirmatn" font-size="10.5" fill="#4338ca">فروشنده موجودی واقعی را</text>
          <text x="481" y="99" text-anchor="middle" font-family="Vazirmatn" font-size="10.5" fill="#4338ca">در اپ بانک چک می‌کند</text>

          <path d="M564 77H592" stroke="#059669" stroke-width="3"/>

          <rect x="592" y="28" width="152" height="98" rx="16" fill="#059669"/>
          <text x="668" y="60" text-anchor="middle" font-family="Vazirmatn" font-size="12.5" font-weight="900" fill="#fff">۴. آزادسازی (Release)</text>
          <text x="668" y="82" text-anchor="middle" font-family="Vazirmatn" font-size="10.5" fill="#d1fae5">USDT به کیف پول</text>
          <text x="668" y="99" text-anchor="middle" font-family="Vazirmatn" font-size="10.5" fill="#d1fae5">خریدار منتقل می‌شود</text>
        </svg>
      </div>

      <div class="ch4-grid-2">
        <div class="ch4-card" style="border-color:var(--emerald-border)">
          <h4>قوانین طلایی وقتی <strong>خریدار</strong> هستید:</h4>
          <ul>
            <li>فقط از حساب بانکی <strong>به نام خودتان</strong> پول بفرستید.</li>
            <li>بلافاصله بعد از واریز، دکمه <strong>Transferred, notify seller</strong> را بزنید.</li>
            <li>اگر فروشنده دیر کرد یا گفت «لغو کن دوباره بزن»، <strong>هرگز لغو نکنید!</strong> مستقیماً روی <strong>Appeal</strong> بزنید و رسید بانکی را آپلود کنید.</li>
          </ul>
        </div>
        <div class="ch4-card" style="border-color:var(--rose-border)">
          <h4>قوانین طلایی وقتی <strong>فروشنده</strong> هستید:</h4>
          <ul>
            <li>هرگز روی اسکرین‌شات یا پیامک (SMS) اعتماد نکنید! اپلیکیشن بانک را باز کنید و نشستن پول را با چشم ببینید.</li>
            <li>نام فرستنده در بانک باید دقیقاً با <strong>نام احراز هویت خریدار در صرافی</strong> یکی باشد (ضدکلاهبرداری مثلثی).</li>
            <li>تا پول ۱۰۰٪ در حسابتان ننشسته، هیچ وقت دکمه <strong>Release</strong> را نزنید!</li>
          </ul>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 4.5: P2P Merchant Vetting Lab #3
    ============================================================ -->
    <div class="lesson-panel" data-ch4-panel="4">
      <div class="lesson-head">
        <span class="chip chip-emerald">درس ۵ از ۱۰ • آزمایشگاه زنده #۳</span>
        <h2>چطور فروشنده معتبر را در P2P انتخاب کنیم؟ (۳ آگهی واقعی را بررسی کنید)</h2>
        <p>به هیچ وجه فقط به دنبال «ارزان‌ترین قیمت» نباشید! روی یکی از این ۳ فروشنده کلیک کنید تا ببینید انتخابتان هوشمندانه است یا یک تله پنهان دارد.</p>
      </div>

      <div class="grid-3" id="ch4MerchantsGrid"></div>
      <div id="ch4MerchantFeedback" style="margin-top:16px"></div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 4.6: P2P & Exchange Safety Realities for Afghans
    ============================================================ -->
    <div class="lesson-panel" data-ch4-panel="5">
      <div class="lesson-head">
        <span class="chip chip-blue">درس ۶ از ۱۰ • ویژه کاربران افغان</span>
        <h2>واقعیت‌های P2P، حساب بانکی، صرافان محلی و جلوگیری از بلاک شدن حساب</h2>
        <p>چه داخل افغانستان باشید و چه در مهاجرت (ایران، پاکستان، ترکیه، اروپا یا امارات)، رعایت این اصول از مسدود شدن حسابتان در بانک و صرافی جلوگیری می‌کند.</p>
      </div>

      <div class="ch4-grid-2">
        <div class="ch4-card">
          <h4>۱. قانون ضدبلاک در یادداشت انتقال بانکی</h4>
          <p style="font-size:0.85rem;color:var(--text-secondary)">
            در بسیاری از بانک‌ها (به‌خصوص منطقه)، نوشتن کلماتی مثل <strong>Bitcoin، Crypto، USDT، Binance یا تتر</strong> در کادر توضیحات حواله می‌تواند حساب بانکی را موقتاً مسدود یا زیر بررسی قرار دهد! همیشه فیلد توضیحات را خالی بگذارید یا دقیقاً مطابق دستور ساده فروشنده بنویسید (مثلاً کد سفارش عددی).
          </p>
        </div>
        <div class="ch4-card">
          <h4>۲. تله VPN و پرش IP در صرافی‌ها</h4>
          <p style="font-size:0.85rem;color:var(--text-secondary)">
            اگر صبحتان با IP آلمان، ظهرتان با آمریکا و شبتان با سنگاپور وارد صرافی شوید، سیستم امنیتی صرافی فکر می‌کند حساب هک شده و ممکن است برداشت‌ها را قفل کند! همیشه از یک منطقه ثابت و مطمئن استفاده کنید و اگر حسابی محدودیت دارد، قبل از واریز مبلغ سنگین قوانینش را بخوانید.
          </p>
        </div>
        <div class="ch4-card">
          <h4>۳. معامله حضوری با صراف در افغانستان (چک‌لیست امن)</h4>
          <ul>
            <li>همیشه در دفتر شناخته‌شده و دارای آدرس ثابت معامله کنید، نه قرار در خیابان یا گروه تلگرامی ناشناس.</li>
            <li>وقتی تتر (TRC20) می‌خرید: <strong>تا موجودی روی Tronscan تایید نشود، پول نقد را تحویل ندهید!</strong></li>
            <li>وقتی تتر می‌فروشید: اول پول نقد (یا انتقال تاییدشده بانکی) را کامل بشمارید و چک کنید، بعد Send بزنید.</li>
          </ul>
        </div>
        <div class="ch4-card">
          <h4>۴. خطر پول شخص ثالث (<span class="ltr mono">Third-Party Payment</span>)</h4>
          <p style="font-size:0.85rem;color:var(--text-secondary)">
            اگر در P2P خریدار بنویسد <em>«پول را از حساب برادرم یا رفیقم می‌فرستم!»</em> فوراً رد کنید! کلاهبردار در این روش از حساب هک‌شده یک قربانی دیگر به شما پول می‌زند؛ بعد آن قربانی از شما شکایت می‌کند و حساب بانکی شما مسدود می‌شود!
          </p>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 4.7: AFN <-> USDT Real Spread Calculator Lab #4
    ============================================================ -->
    <div class="lesson-panel" data-ch4-panel="6">
      <div class="lesson-head">
        <span class="chip chip-emerald">درس ۷ از ۱۰ • آزمایشگاه زنده #۴</span>
        <h2>ماشین‌حساب نرخ واقعی و اسپرد پنهان (افغانی ↔ USDT)</h2>
        <p>قبل از خرید یا فروش در P2P یا نزد صراف، عددها را اینجا بگذارید تا دقیقاً ببینید چند درصد و چند افغانی بابت اسپرد از شما کسر می‌شود!</p>
      </div>

      <div class="sub-card" style="background:var(--bg-surface)">
        <div class="ch4-grid-2" style="margin-top:0;align-items:start">
          <div style="display:flex;flex-direction:column;gap:12px">
            <div class="field">
              <label for="ch4UsdMarket">نرخ دالر نقدی بازار (به افغانی — مثلاً ۷۰)</label>
              <input type="number" step="any" id="ch4UsdMarket" class="input mono" value="70" />
            </div>
            <div class="field">
              <label for="ch4BuyRate">نرخ خرید ۱ USDT از فروشنده (به افغانی)</label>
              <input type="number" step="any" id="ch4BuyRate" class="input mono" value="71.8" />
            </div>
            <div class="field">
              <label for="ch4SellRate">نرخ فروش ۱ USDT به خریدار (به افغانی)</label>
              <input type="number" step="any" id="ch4SellRate" class="input mono" value="69.2" />
            </div>
            <div class="field">
              <label for="ch4SpreadAmt">مبلغ معامله (USDT)</label>
              <input type="number" step="any" id="ch4SpreadAmt" class="input mono" value="500" />
            </div>
          </div>

          <div class="ch4-card" id="ch4SpreadResult" style="background:var(--bg-subtle)"></div>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 4.8: 7 Rare Pro Exchange & P2P Tricks
    ============================================================ -->
    <div class="lesson-panel" data-ch4-panel="7">
      <div class="lesson-head">
        <span class="chip chip-amber">درس ۸ از ۱۰ • بخش طلایی فصل چهارم</span>
        <h2>۷ راز و ترفند مخفی معامله‌گران در صرافی و P2P</h2>
        <p>تجربه‌های واقعی که باعث می‌شود حرفه‌ای‌تر معامله کنید، کمتر کارمزد بدهید و حساب صرافی‌تان همیشه امن بماند.</p>
      </div>

      <div id="ch4SecretsWrap"></div>
      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 4.9: 4 P2P Scam Phone Mockups + 8 Action Missions
    ============================================================ -->
    <div class="lesson-panel" data-ch4-panel="8">
      <div class="lesson-head">
        <span class="chip chip-rose">درس ۹ از ۱۰ • چالش و مأموریت عملی</span>
        <h2>بخش اول: ۴ سناریو واقعی در P2P (بپذیرید یا رد کنید؟)</h2>
        <p>تشخیص دهید کدام معامله امن است و کدام یکی تله!</p>
      </div>

      <div style="margin-bottom:12px">
        <span class="chip chip-emerald" id="ch4ScamScore">امتیاز شما: ۰ از ۴</span>
      </div>
      <div class="ch4-grid-2" id="ch4ScamGrid" style="margin-bottom:28px"></div>

      <div style="padding-top:20px;border-top:1px solid var(--border)">
        <h3 style="font-size:1.15rem;font-weight:900;margin-bottom:6px">بخش دوم: ۸ مأموریت عملی فصل چهارم</h3>
        <p style="font-size:0.86rem;color:var(--text-muted);margin-bottom:14px">هر تمرین را انجام دادید تیک بزنید؛ ذخیره خودکار در مرورگر.</p>
        <div style="margin-bottom:14px">
          <div style="display:flex;justify-content:space-between;font-size:0.82rem;font-weight:700;margin-bottom:6px">
            <span>پیشرفت مأموریت‌ها</span>
            <span id="ch4MissionPct">۰٪</span>
          </div>
          <div class="bar-track" style="height:10px"><div class="bar-fill" id="ch4MissionBar" style="width:0%"></div></div>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px" id="ch4MissionsList"></div>

        <div class="cert-banner" id="ch4MissionBanner">
          <div style="display:flex;align-items:center;gap:16px">
            <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
              <circle cx="32" cy="28" r="22" fill="#d97706"/>
              <path d="M22 28l7 7 13-13" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M22 46l-4 14 14-7 14 7-4-14" fill="#2563eb"/>
            </svg>
            <div>
              <h3 style="font-size:1.06rem;font-weight:900">آفرین! تمام ۸ مأموریت فصل ۴ تکمیل شد</h3>
              <p style="font-size:0.85rem;color:var(--text-secondary)">حالا در صرافی و P2P مثل یک حرفه‌ای عمل می‌کنید!</p>
            </div>
          </div>
          <button class="btn btn-primary btn-sm" id="ch4GoQuizBtn">رفتن به آزمون نهایی</button>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 4.10: Comprehensive 8-Question Quiz
    ============================================================ -->
    <div class="lesson-panel" data-ch4-panel="9">
      <div class="lesson-head">
        <span class="chip chip-blue">درس ۱۰ از ۱۰ • آزمون نهایی فصل چهارم</span>
        <h2>آزمون جامع صرافی‌ها، سفارش‌ها و امنیت P2P (۸ سوال)</h2>
        <p>هدف قبولی حداقل ۸۰٪ (۷ پاسخ درست از ۸ سوال) است.</p>
      </div>

      <div id="ch4QuizWrap"></div>

      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px">
        <button class="btn btn-primary" id="ch4GradeQuiz"><svg class="icon icon-sm"><use href="#i-check-circle"></use></svg>بررسی پاسخ‌ها و دیدن نمره</button>
        <button class="btn btn-secondary" id="ch4ResetQuiz"><svg class="icon icon-sm"><use href="#i-refresh"></use></svg>شروع مجدد</button>
      </div>

      <div class="cert-banner" id="ch4QuizBanner">
        <div>
          <h3 id="ch4QuizTitle" style="font-size:1.1rem;font-weight:900"></h3>
          <p id="ch4QuizDesc" style="font-size:0.87rem;color:var(--text-secondary)"></p>
        </div>
        <div style="font-size:2rem;font-weight:900;color:var(--emerald)" id="ch4QuizPct"></div>
      </div>

      <div class="lesson-footer"></div>
    </div>
  `;

  contentPad.appendChild(view);

  /* =====================================================================
     Navigation Integration
  ===================================================================== */
  function updateCh4Progress() {
    const pct = Math.round((ch4DoneLessons.size / ch4Lessons.length) * 100);
    document.getElementById('ch4ProgressText').textContent = _toFa(pct) + '٪';
    document.getElementById('ch4ProgressBar').style.width = pct + '%';
    document.getElementById('ch4StatusBadge').textContent = pct === 100 ? 'تکمیل شده' : pct > 0 ? 'در حال یادگیری' : 'صرافی و P2P';
    if (view.classList.contains('active')) {
      const sideTitle = document.querySelector('.side-progress-top span:first-child');
      const sidePct = document.getElementById('sideProgressPct');
      const sideBar = document.getElementById('sideProgressBar');
      if (sideTitle) sideTitle.textContent = 'پیشرفت فصل چهارم';
      if (sidePct) sidePct.textContent = _toFa(pct) + '٪';
      if (sideBar) sideBar.style.width = pct + '%';
    }
  }

  function renderCh4Tabs() {
    document.getElementById('ch4TabsStrip').innerHTML = ch4Lessons.map((l, i) => `
      <button class="lesson-pill ${i === ch4Current ? 'active' : ''} ${ch4DoneLessons.has(i) ? 'done' : ''}" data-ch4-tab="${i}">
        <svg class="icon icon-sm" style="width:15px;height:15px"><use href="#${ch4DoneLessons.has(i) && i !== ch4Current ? 'i-check-circle' : l.icon}"></use></svg>
        <span>${_toFa(i + 1)}. ${l.title}</span>
      </button>
    `).join('');
    view.querySelectorAll('[data-ch4-tab]').forEach(b => b.addEventListener('click', () => setCh4Lesson(Number(b.dataset.ch4Tab))));
  }

  function renderCh4SidebarLessons() {
    const nav = document.getElementById('sideLessonsNav');
    const title = document.querySelector('#sideLessonsGroup .side-group-title');
    if (title) title.textContent = 'درس‌های فصل چهارم';
    if (!nav) return;
    nav.innerHTML = ch4Lessons.map((l, i) => `
      <button class="side-item ${i === ch4Current ? 'active' : ''}" data-ch4-side="${i}">
        <span class="side-item-left">
          <span class="side-check ${ch4DoneLessons.has(i) ? 'done' : ''}">
            <svg class="icon" style="width:11px;height:11px;stroke-width:3"><use href="#i-check"></use></svg>
          </span>
          <span class="side-item-text">${_toFa(i + 1)}. ${l.title}</span>
        </span>
      </button>
    `).join('');
    nav.querySelectorAll('[data-ch4-side]').forEach(b => b.addEventListener('click', () => openChapter4(Number(b.dataset.ch4Side))));
  }

  function renderCh4Footers() {
    view.querySelectorAll('.lesson-panel').forEach((panel, i) => {
      const footer = panel.querySelector('.lesson-footer');
      const isLast = i === ch4Lessons.length - 1;
      footer.innerHTML = `
        <div>
          ${i > 0
            ? `<button class="btn btn-secondary btn-sm" data-ch4-prev="${i - 1}"><svg class="icon icon-sm"><use href="#i-arrow-right"></use></svg>درس قبلی</button>`
            : `<button class="btn btn-secondary btn-sm" data-ch4-home="1"><svg class="icon icon-sm"><use href="#i-home"></use></svg>بازگشت به داشبورد</button>`
          }
        </div>
        <div>
          ${isLast
            ? `<button class="btn btn-emerald btn-sm" data-ch4-finish="1"><svg class="icon icon-sm"><use href="#i-check-circle"></use></svg>تکمیل فصل چهارم و بازگشت به داشبورد</button>`
            : `<button class="btn btn-primary btn-sm" data-ch4-next="${i}">تکمیل و درس بعدی<svg class="icon icon-sm"><use href="#i-arrow-left"></use></svg></button>`
          }
        </div>
      `;
    });
    view.querySelectorAll('[data-ch4-prev]').forEach(b => b.addEventListener('click', () => setCh4Lesson(Number(b.dataset.ch4Prev))));
    view.querySelectorAll('[data-ch4-home]').forEach(b => b.addEventListener('click', () => window.openDashboard()));
    view.querySelectorAll('[data-ch4-next]').forEach(b => b.addEventListener('click', () => {
      const i = Number(b.dataset.ch4Next);
      ch4DoneLessons.add(i);
      localStorage.setItem(CH4_KEYS.lessons, JSON.stringify([...ch4DoneLessons]));
      updateCh4Progress();
      setCh4Lesson(i + 1);
      _toast(`درس «${ch4Lessons[i].title}» تکمیل شد`);
    }));
    view.querySelectorAll('[data-ch4-finish]').forEach(b => b.addEventListener('click', () => {
      ch4DoneLessons.add(ch4Lessons.length - 1);
      localStorage.setItem(CH4_KEYS.lessons, JSON.stringify([...ch4DoneLessons]));
      updateCh4Progress();
      window.openDashboard();
      _toast('تبریک! تمام ۱۰ درس فصل چهارم تکمیل شد');
    }));
  }

  function setCh4Lesson(idx) {
    ch4Current = Math.max(0, Math.min(ch4Lessons.length - 1, idx));
    view.querySelectorAll('.lesson-panel').forEach((p, i) => p.classList.toggle('active', i === ch4Current));
    const bc = document.getElementById('breadcrumbs');
    if (bc) {
      bc.innerHTML = `<button id="ch4CrumbHome">داشبورد</button><span>/</span><span>فصل ۴</span><span>/</span><strong>${ch4Lessons[ch4Current].title}</strong>`;
      document.getElementById('ch4CrumbHome').addEventListener('click', () => window.openDashboard());
    }
    renderCh4Tabs();
    renderCh4SidebarLessons();
    renderCh4Footers();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openChapter4(lessonIdx = ch4Current) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.querySelectorAll('.sidebar .side-item').forEach(b => b.classList.remove('active'));
    view.classList.add('active');
    document.getElementById('navChapter4')?.classList.add('active');
    const backBtn = document.getElementById('btnBackDashTop');
    if (backBtn) backBtn.style.display = 'inline-flex';
    setCh4Lesson(lessonIdx);
    updateCh4Progress();
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('sidebarBackdrop');
    if (sidebar) sidebar.classList.remove('open');
    if (backdrop) backdrop.classList.remove('open');
  }

  if (typeof window.registerChapter === 'function') {
    window.registerChapter(4, openChapter4);
  } else {
    window.openChapter4 = openChapter4;
  }

  /* =====================================================================
     LAB #1: Convert Hidden Spread vs Spot Fee Calculator
  ===================================================================== */
  function updateConvertCalc() {
    const amt = Math.max(1, parseFloat(document.getElementById('ch4ConvAmt').value) || 500);
    const cnt = Math.max(1, parseInt(document.getElementById('ch4ConvCount').value, 10) || 20);
    const vol = amt * cnt;
    const convCost = vol * 0.015;   // Typical 1.5% hidden spread
    const takerCost = vol * 0.001;  // 0.1% Spot Taker
    const makerCost = vol * 0.0006; // 0.06% Spot Maker (typical with fee token/tier)

    document.getElementById('ch4ConvResults').innerHTML = `
      <div class="ch4-fee-box worst">
        <span class="chip chip-rose" style="margin-bottom:8px">دکمه Convert (تله پنهان)</span>
        <div class="mono" style="font-size:1.4rem;font-weight:900;color:var(--rose)">$${convCost.toFixed(2)}</div>
        <div style="font-size:0.78rem;color:var(--text-muted);margin-top:4px">حدود ۱.۵٪ اسپرد روی حجم $${vol.toLocaleString()}</div>
      </div>
      <div class="ch4-fee-box">
        <span class="chip chip-blue" style="margin-bottom:8px">Spot Market (Taker)</span>
        <div class="mono" style="font-size:1.4rem;font-weight:900;color:var(--blue)">$${takerCost.toFixed(2)}</div>
        <div style="font-size:0.78rem;color:var(--text-muted);margin-top:4px">کارمزد ۰.۱٪ واقعی</div>
      </div>
      <div class="ch4-fee-box best">
        <span class="chip chip-emerald" style="margin-bottom:8px">Spot Limit (Maker)</span>
        <div class="mono" style="font-size:1.4rem;font-weight:900;color:var(--emerald)">$${makerCost.toFixed(2)}</div>
        <div style="font-size:0.78rem;color:var(--text-muted);margin-top:4px">صرفه‌جویی: <strong>$${(convCost - makerCost).toFixed(2)}</strong>!</div>
      </div>
    `;
  }
  ['ch4ConvAmt', 'ch4ConvCount'].forEach(id => document.getElementById(id).addEventListener('input', updateConvertCalc));
  updateConvertCalc();

  /* =====================================================================
     LAB #2: Interactive Spot Order Simulator (with SVG Price Ladder)
  ===================================================================== */
  function updateOrderSim() {
    const type = document.getElementById('ch4OrdType').value;
    const size = Math.max(10, parseFloat(document.getElementById('ch4OrdSize').value) || 500);
    const entry = Math.max(1, parseFloat(document.getElementById('ch4OrdEntry').value) || 90000);
    const tp = Math.max(1, parseFloat(document.getElementById('ch4OrdTp').value) || 98000);
    const sl = Math.max(1, parseFloat(document.getElementById('ch4OrdSl').value) || 86500);

    document.getElementById('ch4TpWrap').style.display = type === 'oco' ? 'block' : 'none';
    document.getElementById('ch4SlWrap').style.display = type === 'oco' ? 'block' : 'none';
    document.getElementById('ch4EntryWrap').style.display = type === 'market' ? 'none' : 'block';

    const effEntry = type === 'market' ? 90000 : entry;
    const btcQty = size / effEntry;
    const feeRate = type === 'limit' ? 0.0006 : 0.001;
    const fee = size * feeRate;
    const out = document.getElementById('ch4OrdOutput');

    if (type === 'oco') {
      const reward = (tp - effEntry) * btcQty;
      const risk = (effEntry - sl) * btcQty;
      const rr = risk > 0 ? reward / risk : 0;
      const valid = tp > effEntry && sl < effEntry;

      out.innerHTML = valid ? `
        <svg viewBox="0 0 360 120" fill="none" style="width:100%;margin-bottom:10px">
          <rect x="8" y="8" width="344" height="28" rx="8" fill="#ecfdf5" stroke="#059669"/>
          <text x="180" y="26" text-anchor="middle" font-family="JetBrains Mono" font-size="11.5" font-weight="700" fill="#065f46">TP: $${tp.toLocaleString()}  (+$${reward.toFixed(2)})</text>
          <rect x="8" y="46" width="344" height="28" rx="8" fill="#eff6ff" stroke="#2563eb"/>
          <text x="180" y="64" text-anchor="middle" font-family="JetBrains Mono" font-size="11.5" font-weight="700" fill="#1e3a8a">ENTRY: $${effEntry.toLocaleString()}  (${btcQty.toFixed(5)} BTC)</text>
          <rect x="8" y="84" width="344" height="28" rx="8" fill="#fff1f2" stroke="#e11d48"/>
          <text x="180" y="102" text-anchor="middle" font-family="JetBrains Mono" font-size="11.5" font-weight="700" fill="#be123c">SL: $${sl.toLocaleString()}  (-$${risk.toFixed(2)})</text>
        </svg>
        <div style="display:flex;justify-content:space-between;font-size:0.86rem;margin-bottom:6px">
          <span>نسبت سود به ریسک (Risk / Reward):</span>
          <strong class="mono" style="color:${rr >= 2 ? 'var(--emerald)' : 'var(--amber)'}">1 : ${rr.toFixed(2)}</strong>
        </div>
        <p style="font-size:0.82rem;color:var(--text-secondary)">${rr >= 2 ? 'عالی! حتی اگر نیمی از معاملاتتان هم درست باشند، برآیندتان سودآور خواهد بود.' : 'توصیه حرفه‌ای‌ها: معمولاً نسبت سود به ریسک بالای 1:2 انتخاب می‌شود.'}</p>
      ` : `<div class="callout rose" style="margin:0"><svg class="icon" style="color:var(--rose)"><use href="#i-alert"></use></svg><div><h4>خطای منطقی قیمت!</h4><p>برای خرید، حد سود (${tp}) باید <strong>بالاتر</strong> از ورود و حد ضرر (${sl}) باید <strong>پایین‌تر</strong> از ورود باشد.</p></div></div>`;
    } else {
      const warnLimit = type === 'limit' && entry >= 90000;
      out.innerHTML = `
        <h4 style="margin-bottom:8px">${type === 'market' ? 'خرید فوری (Market Buy)' : 'سفارش شرطی (Limit Buy)'}</h4>
        <div class="ch4-m-stat"><span>مقدار BTC دریافتی</span><strong class="mono">${btcQty.toFixed(6)} BTC</strong></div>
        <div class="ch4-m-stat"><span>کارمزد تخمینی</span><strong class="mono">$${fee.toFixed(2)} (${(feeRate*100).toFixed(2)}%)</strong></div>
        <div class="ch4-m-stat"><span>وضعیت سفارش</span><strong style="color:${warnLimit ? 'var(--amber)' : 'var(--emerald)'}">${warnLimit ? 'به دلیل قیمت بالا، فوراً مثل Market پر می‌شود!' : type === 'market' ? 'اجرای فوری' : 'در صف Order Book منتظر می‌ماند'}</strong></div>
      `;
    }
  }
  ['ch4OrdType', 'ch4OrdSize', 'ch4OrdEntry', 'ch4OrdTp', 'ch4OrdSl'].forEach(id => document.getElementById(id).addEventListener('input', updateOrderSim));
  updateOrderSim();

  /* =====================================================================
     LAB #3: P2P Merchant Vetting Simulator
  ===================================================================== */
  const merchants = [
    {
      name: 'FastCheap_Crypto99',
      price: '67.50 AFN',
      badge: 'تایید نشده',
      trades: '19 معامله',
      comp: '48%',
      time: '45 دقیقه',
      note: 'ارزان‌ترین قیمت! فقط به واتس‌اپ پیام بدهید تا خارج از صرافی سریع‌تر تمام کنیم.',
      good: false,
      exp: 'تله مرگبار! قیمت غیرعادی ارزان، درصد تکمیل پایین (۴۸٪)، تعداد کم و درخواست معامله خارج از اسکرو (واتس‌اپ) سه نشانه کلاسیک کلاهبرداری است!'
    },
    {
      name: 'KabulTrust_Merchant',
      price: '71.40 AFN',
      badge: 'تاییدشده (Verified)',
      trades: '1,420 معامله',
      comp: '98.7%',
      time: '3 دقیقه',
      note: 'پرداخت فقط از حساب هم‌نام احراز هویت شده در صرافی. بدون نوشتن کلمه Crypto در یادداشت.',
      good: true,
      exp: 'انتخاب ۱۰۰٪ حرفه‌ای! سابقه عالی، نرخ تکمیل نزدیک به ۹۹٪، آزادسازی ۳ دقیقه‌ای و قوانین دقیق ضدبلاک و هم‌نام بودن حساب.'
    },
    {
      name: 'QuickExchange_Pro',
      price: '70.80 AFN',
      badge: 'تاییدشده',
      trades: '610 معامله',
      comp: '96.2%',
      time: '7 دقیقه',
      note: 'چون سقف بانکم پر است، پول را از حساب دوست یا پسرم برایتان می‌فرستم، مشکلی که نیست؟',
      good: false,
      exp: 'خطر فریز بانکی! آمارش خوب است اما پرداخت شخص ثالث (حساب دوست/فامیل) ریسک کلاهبرداری مثلثی و مسدود شدن حساب بانکی شما را به شدت بالا می‌برد.'
    }
  ];

  function renderMerchants(pickedIdx = -1) {
    document.getElementById('ch4MerchantsGrid').innerHTML = merchants.map((m, i) => {
      const cls = pickedIdx === i ? (m.good ? 'picked-good' : 'picked-bad') : '';
      return `
        <div class="ch4-merchant ${cls}" data-ch4-m="${i}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
            <strong class="mono" style="font-size:0.86rem">${m.name}</strong>
            <span class="chip ${m.badge.includes('تاییدشده') ? 'chip-blue' : 'chip-rose'}" style="font-size:0.68rem">${m.badge}</span>
          </div>
          <div class="mono" style="font-size:1.35rem;font-weight:900;color:var(--text-primary)">${m.price}</div>
          <div class="ch4-m-stat"><span>تعداد معاملات</span><strong>${m.trades}</strong></div>
          <div class="ch4-m-stat"><span>نرخ تکمیل</span><strong class="mono">${m.comp}</strong></div>
          <div class="ch4-m-stat"><span>میانگین آزادسازی</span><strong>${m.time}</strong></div>
          <div style="font-size:0.79rem;color:var(--text-secondary);background:var(--bg-subtle);padding:9px;border-radius:9px">${m.note}</div>
        </div>
      `;
    }).join('');
    view.querySelectorAll('[data-ch4-m]').forEach(el => {
      el.addEventListener('click', () => {
        const i = Number(el.dataset.ch4M);
        const m = merchants[i];
        renderMerchants(i);
        document.getElementById('ch4MerchantFeedback').innerHTML = `
          <div class="callout ${m.good ? 'emerald' : 'rose'}" style="margin:0">
            <svg class="icon" style="color:${m.good ? 'var(--emerald)' : 'var(--rose)'}"><use href="#${m.good ? 'i-check-circle' : 'i-x-circle'}"></use></svg>
            <div><h4>${m.good ? 'تبریک! فروشنده امن را درست شناختید' : 'هشدار! این آگهی ریسک خطرناک دارد'}</h4><p>${m.exp}</p></div>
          </div>
        `;
        if (m.good) {
          ch4DoneMissions.add('c4m3');
          localStorage.setItem(CH4_KEYS.missions, JSON.stringify([...ch4DoneMissions]));
          renderCh4Missions();
          _toast('انتخاب درست فروشنده P2P!');
        }
      });
    });
  }
  renderMerchants();

  /* =====================================================================
     LAB #4: AFN <-> USDT Real Spread Calculator
  ===================================================================== */
  function updateSpreadCalc() {
    const mkt = Math.max(0.1, parseFloat(document.getElementById('ch4UsdMarket').value) || 70);
    const buy = Math.max(0.1, parseFloat(document.getElementById('ch4BuyRate').value) || 71.8);
    const sell = Math.max(0.1, parseFloat(document.getElementById('ch4SellRate').value) || 69.2);
    const amt = Math.max(1, parseFloat(document.getElementById('ch4SpreadAmt').value) || 500);

    const buyPremiumPct = ((buy - mkt) / mkt) * 100;
    const roundTripAfn = (buy - sell) * amt;
    const roundTripPct = ((buy - sell) / buy) * 100;
    const roundTripUsd = roundTripAfn / mkt;

    let verdictCls = 'chip-emerald', verdictTxt = 'نرخ عادلانه و نزدیک به بازار';
    if (buyPremiumPct < -1.5) { verdictCls = 'chip-rose'; verdictTxt = 'مشکوک! قیمت غیرعادی ارزان (خطر اسکم)'; }
    else if (roundTripPct > 4.5) { verdictCls = 'chip-amber'; verdictTxt = 'اسپرد سنگین — بهتر است گزینه ارزان‌تر بیابید'; }

    document.getElementById('ch4SpreadResult').innerHTML = `
      <span class="chip ${verdictCls}" style="margin-bottom:12px">${verdictTxt}</span>
      <div class="ch4-m-stat"><span>اضافه پرداخت خرید نسبت به بازار نقدی</span><strong class="mono">${buyPremiumPct.toFixed(2)}%</strong></div>
      <div class="ch4-m-stat"><span>اسپرد رفت‌وبرگشت (خرید + فروش)</span><strong class="mono">${roundTripPct.toFixed(2)}%</strong></div>
      <div class="ch4-m-stat"><span>هزینه کل اسپرد روی ${amt} USDT</span><strong class="mono" style="color:var(--amber)">${roundTripAfn.toFixed(0)} AFN (~$${roundTripUsd.toFixed(2)})</strong></div>
      <p style="font-size:0.81rem;color:var(--text-secondary);margin-top:12px">
        مقایسه چند فروشنده و زمان‌بندی خرید می‌تواند روی هر ۵۰۰ دالر ۱۰ تا ۲۵ دالر در جیبتان نگه دارد!
      </p>
    `;
  }
  ['ch4UsdMarket', 'ch4BuyRate', 'ch4SellRate', 'ch4SpreadAmt'].forEach(id => document.getElementById(id).addEventListener('input', updateSpreadCalc));
  updateSpreadCalc();

  /* =====================================================================
     7 Rare Pro Exchange & P2P Tricks
  ===================================================================== */
  const ch4Secrets = [
    ['ترفند Post-Only برای پرداخت فقط کارمزد Maker', 'چطور مطمئن شویم اشتباهاً Taker نمی‌شویم؟', 'در صفحه سفارش Limit صرافی‌های حرفه‌ای، گزینه Post-Only تضمین می‌کند سفارش شما در دفتر سفارشات بنشیند و فقط کارمزد پایین Maker بدهد (و اگر قرار بود فوری اجرا شود، لغو گردد).'],
    ['کد ضد‌فیشینگ ایمیل (Anti-Phishing Code)', 'در ۱ ثانیه ایمیل جعلی بایننس/بایبیت را بشناسید', 'در تنظیمات امنیتی صرافی یک کلمه شخصی (مثلاً KABUL2026) تنظیم کنید. از آن روز تمام ایمیل‌های واقعی صرافی این کد را در بالای ایمیل دارند؛ هر ایمیلی که این کد را نداشت ۱۰۰٪ جعلی و فیشینگ است!'],
    ['راز انتقال بین Funding و Spot (وحشت رایج تازه‌کارها!)', 'چرا بعد از خرید P2P موجودی برای ترید صفر نشان می‌دهد؟', 'وقتی در P2P ارز می‌خرید، پول اول وارد کیف پول Funding می‌شود نه Spot! باید داخل صرافی با گزینه Transfer (کاملاً رایگان و فوری) آن را از Funding به Spot منتقل کنید تا بتوانید معامله کنید.'],
    ['تله قیمت ۵٪ ارزان‌تر در P2P', 'هیچ‌کس پول مفت نمی‌دهد!', 'اگر نرخ بازار ۷۰ افغانی است و کسی یک‌باره USDT را ۶۶ افغانی می‌فروشد، در ۹۹٪ مواقع یا می‌خواهد شما را به واتس‌اپ بکشاند یا درگیر پول دزدی/کلاهبرداری مثلثی است.'],
    ['آماده‌سازی مدرک برنده برای Appeal (داوری صرافی)', 'در صورت اختلاف با خریدار یا فروشنده چه کنیم؟', 'برای برنده شدن قطعی در Appeal، یک ویدیوی کوتاه و بدون قطع از لحظه باز کردن اپلیکیشن بانک، نام حساب، تاریخ و شماره پیگیری بگیرید — نه فقط یک عکس ساده که ممکن است رد شود.'],
    ['محدودسازی برداشت با Whitelist آدرس', 'اگر حساب صرافی‌تان هک شد چه جلوی خروج پول را می‌گیرد؟', 'در صرافی‌های بزرگ، ویژگی Address Whitelist را روشن کنید تا برداشت فقط به آدرس‌های تاییدشده خودتان مجاز باشد (و افزودن هر آدرس جدید ۲۴ ساعت قفل امنیتی بخورد!).'],
    ['قانون طلایی: صرافی جای خوابیدن پس‌انداز نیست', 'چطور هم ترید کنیم هم امن بخوابیم؟', 'فقط همان مقدار سرمایه‌ای که این هفته با آن معامله می‌کنید روی صرافی بماند. بقیه پس‌انداز بلندمدت را همیشه در کیف پول شخصی گاوصندوق (فصل ۲) نگهداری کنید.']
  ];
  document.getElementById('ch4SecretsWrap').innerHTML = ch4Secrets.map(([t, s, body], i) => `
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
     4 Realistic P2P Scam Mockups
  ===================================================================== */
  const ch4Scams = [
    { who: 'خریدار ناشناس P2P', ch: 'چت داخل سفارش', msg: '«سلام، من حساب بانکم محدود شده، پول را از حساب همسایه‌ام برایتان زدم! رسیدش را ببینید و سریع Release کنید.»', bad: true, exp: 'رد کنید و به پشتیبانی اطلاع دهید! پرداخت از حساب شخص ثالث (غیر هم‌نام) ریسک شکایت و بلاک بانکی دارد.' },
    { who: 'پیام تلگرامی', ch: 'پیشنهاد ویژه', msg: '«بیا سفارش P2P را لغو کنیم و در تلگرام معامله کنیم تا هیچ کارمزدی ندهیم — من آدم مطمئنی هستم!»', bad: true, exp: 'دام قطعی! بیرون از اسکرو صرافی هیچ محافظتی ندارید و پس از واریز، کلاهبردار شما را بلاک می‌کند.' },
    { who: 'فروشنده عجول', ch: 'فشار روانی', msg: '«من اسکرین‌شات موفق بانکی فرستادم، سریع سفارش را تایید کن وگرنه امتیاز منفی می‌دهم!» (پول در اپ بانک شما دیده نمی‌شود)', bad: true, exp: 'هرگز تحت فشار آزاد نکنید! تا پول واقعی داخل حساب بانکی خودتان قابل برداشت نشده، دکمه Release را نزنید.' },
    { who: 'معامله استاندارد', ch: 'P2P امن', msg: 'خریدار با حساب هم‌نام پرداخت کرده، شما خودتان وارد اپ بانک شدید، مبلغ دقیق نشسته و بعد Release می‌زنید.', bad: false, exp: 'کاملاً امن و طبق استاندارد حرفه‌ای P2P!' }
  ];
  const ch4ScamAns = {};
  document.getElementById('ch4ScamGrid').innerHTML = ch4Scams.map((s, i) => `
    <div class="phone-mock">
      <div class="phone-notch"></div>
      <div class="phone-header">
        <div class="phone-avatar"><svg class="icon icon-sm"><use href="#i-ch4-users"></use></svg></div>
        <div><div style="font-size:0.84rem;font-weight:800">${s.who}</div><div style="font-size:0.72rem;color:var(--text-muted)">${s.ch}</div></div>
      </div>
      <div class="chat-bubble">${s.msg}</div>
      <div style="display:flex;gap:8px;margin-top:auto">
        <button class="btn btn-rose btn-sm" style="flex:1" data-c4sc="${i}" data-g="true">رد کن / تله</button>
        <button class="btn btn-emerald btn-sm" style="flex:1" data-c4sc="${i}" data-g="false">امن / بپذیر</button>
      </div>
      <div class="scam-fb" id="c4scfb-${i}"></div>
    </div>
  `).join('');
  view.querySelectorAll('[data-c4sc]').forEach(btn => btn.addEventListener('click', () => {
    const i = Number(btn.dataset.c4sc), ok = (btn.dataset.g === 'true') === ch4Scams[i].bad;
    ch4ScamAns[i] = ok;
    const fb = document.getElementById(`c4scfb-${i}`);
    fb.className = `scam-fb show ${ok ? 'ok' : 'bad'}`;
    fb.textContent = (ok ? 'درست! ' : 'دقت بیشتر! ') + ch4Scams[i].exp;
    document.getElementById('ch4ScamScore').textContent = `امتیاز شما: ${_toFa(Object.values(ch4ScamAns).filter(Boolean).length)} از ۴`;
  }));

  /* =====================================================================
     8 Practical Missions
  ===================================================================== */
  const ch4Missions = [
    ['c4m1', 'در ماشین‌حساب Convert در برابر Spot (درس ۴.۲)، میزان صرفه‌جویی روی ۲۰ معامله را ببینید'],
    ['c4m2', 'یک سفارش OCO با نسبت سود به ریسک بالای 1:2 در شبیه‌ساز درس ۴.۳ طراحی کنید'],
    ['c4m3', 'در آزمایشگاه فروشندگان P2P (درس ۴.۵)، فروشنده امن و معتبر را انتخاب کنید'],
    ['c4m4', 'در ماشین‌حساب اسپرد افغانی (درس ۴.۷)، نرخ روز بازار خودتان را وارد و بررسی کنید'],
    ['c4m5', 'در حساب صرافی خود گزینه Anti-Phishing Code را فعال کنید'],
    ['c4m6', 'مفهوم انتقال رایگان بین کیف پول Funding و Spot را در صرافی خودتان بررسی کنید'],
    ['c4m7', 'در سایت coingecko.com بخش Proof of Reserves یک صرافی بزرگ را ببینید'],
    ['c4m8', 'آزمون نهایی فصل چهارم را با حداقل نمره ۸۰٪ (۷ از ۸) قبول شوید']
  ];
  function renderCh4Missions() {
    document.getElementById('ch4MissionsList').innerHTML = ch4Missions.map(([id, title]) => `
      <div class="mission-row ${ch4DoneMissions.has(id) ? 'done' : ''}" data-c4mid="${id}">
        <div class="check-box"><svg class="icon icon-sm" style="width:14px;height:14px;stroke-width:3"><use href="#i-check"></use></svg></div>
        <div class="m-title" style="font-size:0.89rem;font-weight:700">${title}</div>
      </div>
    `).join('');
    view.querySelectorAll('[data-c4mid]').forEach(r => r.addEventListener('click', () => {
      const id = r.dataset.c4mid;
      if (ch4DoneMissions.has(id)) ch4DoneMissions.delete(id); else ch4DoneMissions.add(id);
      localStorage.setItem(CH4_KEYS.missions, JSON.stringify([...ch4DoneMissions]));
      renderCh4Missions();
    }));
    const pct = Math.round((ch4DoneMissions.size / ch4Missions.length) * 100);
    document.getElementById('ch4MissionPct').textContent = _toFa(pct) + '٪';
    document.getElementById('ch4MissionBar').style.width = pct + '%';
    document.getElementById('ch4MissionBanner').classList.toggle('show', pct === 100);
  }
  document.getElementById('ch4GoQuizBtn').addEventListener('click', () => setCh4Lesson(9));
  renderCh4Missions();

  /* =====================================================================
     Comprehensive 8-Question Quiz
  ===================================================================== */
  const ch4QuizData = [
    ['چرا حرفه‌ای‌ها به جای دکمه Convert از بخش Spot (Limit) استفاده می‌کنند؟', ['چون رنگش بهتر است', 'چون Convert اسپرد پنهان بسیار گران‌تر از کارمزد ۰.۱٪ اسپات دارد', 'چون Convert بیت‌کوین ندارد', 'چون Limit اینترنت نمی‌خواهد'], 1, 'تبدیل سریع (Convert) معمولاً ۱٪ تا ۲٪ اختلاف قیمت پنهان به شما تحمیل می‌کند.'],
    ['کاربرد اصلی سفارش OCO چیست؟', ['خرید خودکار دو ارز مختلف', 'تعیین همزمان حد سود و حد ضرر به طوری که فعال شدن یکی دیگری را لغو کند', 'لغو احراز هویت', 'انتقال بین دو شبکه'], 1, 'OCO بهترین ابزار مدیریت ریسک برای زمانی است که پای چارت نیستید.'],
    ['نقش صرافی (Escrow) در معاملات P2P چیست؟', ['ضمانت سود روزانه', 'قفل کردن موقت ارز فروشنده تا زمانی که پرداخت کامل تایید شود', 'پرداخت پول نقد در کابل', 'حذف نیاز به بررسی بانک'], 1, 'سیستم اسکرو اجازه نمی‌دهد فروشنده بعد از گرفتن پول فرار کند یا خریدار بدون پرداخت ارز بگیرد.'],
    ['وقتی در P2P فروشنده هستید و خریدار اسکرین‌شات آبی موفق می‌فرستد، چه کار کنید؟', ['فوراً Release کنید', 'اپلیکیشن واقعی بانک را باز کنید و نشستن پول را با چشم ببینید', 'شماره کارتتان را عوض کنید', 'به تلگرام بروید'], 1, 'اسکرین‌شات و پیامک خیلی راحت جعل می‌شوند؛ فقط موجودی تاییدشده داخل بانک معتبر است.'],
    ['چرا باید پرداخت از «حساب بانکی شخص ثالث» (نام متفاوت) را در P2P رد کنید؟', ['چون کارمزد دارد', 'به‌خاطر خطر کلاهبرداری مثلثی و مسدود شدن حساب بانکی شما', 'چون سرعتش پایین است', 'چون صرافی پیامک نمی‌فرستد'], 1, 'ممکن است پول از حساب هک‌شده یک قربانی دیگر به شما واریز شده باشد.'],
    ['اگر بعد از خرید در P2P موجودی برای معامله Spot صفر نشان دهد، مشکل کجاست؟', ['پولتان دزدیده شده', 'ارز داخل کیف پول Funding است و باید رایگان به Spot منتقل (Transfer) شود', 'باید دوباره بخرید', 'VPN خراب است'], 1, 'صرافی‌ها خرید P2P را اول در Funding می‌گذارند؛ با Transfer رایگان به Spot می‌آید.'],
    ['Anti-Phishing Code در تنظیمات صرافی چه کمکی می‌کند؟', ['کارمزد را نصف می‌کند', 'در ۱ ثانیه ایمیل‌های واقعی صرافی را از ایمیل‌های جعلی فیشینگ جدا می‌کند', 'قیمت ارز را بالا می‌برد', 'نیاز به پسورد را حذف می‌کند'], 1, 'هر ایمیلی که کد شخصی شما را نداشته باشد، قطعا جعلی است.'],
    ['تفاوت اصلی کارمزد Maker و Taker چیست؟', ['Maker برای سفارش Limit است و کارمزد کمتری نسبت به Taker (Market) دارد', 'Taker همیشه رایگان است', 'هیچ فرقی ندارند', 'Maker فقط در P2P وجود دارد'], 0, 'Maker به دفتر سفارشات نقدینگی اضافه می‌کند، پس صرافی کارمزد پایین‌تری از او می‌گیرد.']
  ];
  let c4QAns = {}, c4QGraded = false;
  function renderCh4Quiz() {
    document.getElementById('ch4QuizWrap').innerHTML = ch4QuizData.map(([q, opts, ans, exp], qi) => `
      <div class="quiz-card">
        <div style="font-weight:800;font-size:0.93rem"><span class="chip chip-amber" style="margin-left:8px">${_toFa(qi + 1)}</span>${q}</div>
        <div class="quiz-opts">
          ${opts.map((o, oi) => {
            let c = 'quiz-opt';
            if (!c4QGraded && c4QAns[qi] === oi) c += ' selected';
            if (c4QGraded && oi === ans) c += ' correct';
            else if (c4QGraded && c4QAns[qi] === oi && oi !== ans) c += ' wrong';
            return `<button class="${c}" data-c4qi="${qi}" data-c4oi="${oi}" ${c4QGraded ? 'disabled' : ''}>${o}</button>`;
          }).join('')}
        </div>
        <div class="quiz-exp ${c4QGraded ? 'show' : ''}"><strong>توضیح:</strong> ${exp}</div>
      </div>
    `).join('');
    view.querySelectorAll('.quiz-opt').forEach(b => b.addEventListener('click', () => {
      if (c4QGraded) return;
      c4QAns[Number(b.dataset.c4qi)] = Number(b.dataset.c4oi);
      renderCh4Quiz();
    }));
  }
  document.getElementById('ch4GradeQuiz').addEventListener('click', () => {
    if (Object.keys(c4QAns).length < ch4QuizData.length) return _toast('لطفاً به همه ۸ سوال پاسخ دهید');
    c4QGraded = true; renderCh4Quiz();
    const correct = ch4QuizData.filter((q, i) => c4QAns[i] === q[2]).length;
    const pct = Math.round((correct / ch4QuizData.length) * 100);
    const prev = Number(localStorage.getItem(CH4_KEYS.quizBest) || 0);
    if (pct > prev) localStorage.setItem(CH4_KEYS.quizBest, String(pct));
    if (pct >= 80) {
      ch4DoneMissions.add('c4m8');
      localStorage.setItem(CH4_KEYS.missions, JSON.stringify([...ch4DoneMissions]));
      renderCh4Missions();
    }
    document.getElementById('ch4QuizBanner').classList.add('show');
    document.getElementById('ch4QuizTitle').textContent = pct >= 80 ? 'عالی! فصل چهارم را با تسلط کامل قبول شدید' : 'توضیحات را مرور کنید و دوباره امتحان دهید';
    document.getElementById('ch4QuizDesc').textContent = `${_toFa(correct)} پاسخ درست از ${_toFa(ch4QuizData.length)} سوال.`;
    document.getElementById('ch4QuizPct').textContent = _toFa(pct) + '٪';
    document.getElementById('ch4QuizPct').style.color = pct >= 80 ? 'var(--emerald)' : 'var(--amber)';
  });
  document.getElementById('ch4ResetQuiz').addEventListener('click', () => {
    c4QAns = {}; c4QGraded = false;
    document.getElementById('ch4QuizBanner').classList.remove('show');
    renderCh4Quiz();
  });
  renderCh4Quiz();

  // Initialize Chapter 4 tabs & footers cleanly
  renderCh4Tabs();
  renderCh4Footers();
  updateCh4Progress();
})();