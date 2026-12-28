/* =====================================================================
   Dari Crypto Academy — Chapter 9: DYOR, Tokenomics & Smart Airdrops
   Modular auto-loaded workspace (10 deep lessons, 4 interactive labs:
   Tokenomics Donut Switcher, Unlock Supply-Shock Sim, DYOR Scorecard,
   Airdrop ROI Calculator; 4 case mockups, 7 pro secrets, 8 missions, 8Q exam).
   Zero emojis — crisp inline SVG vector icons & animated diagrams only.
===================================================================== */
(function () {
  'use strict';

  const CH9_KEYS = {
    lessons: 'crypto_v2_ch9_lessons',
    missions: 'crypto_v2_ch9_missions',
    quizBest: 'crypto_v2_ch9_quiz_best'
  };

  const _toFa = v => (typeof window.toFa === 'function' ? window.toFa(v) : String(v).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]));
  const _toast = msg => (typeof window.toast === 'function' ? window.toast(msg) : console.log(msg));

  const style = document.createElement('style');
  style.textContent = `
    @keyframes ch9Fade {
      from { opacity: 0; transform: translateY(6px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .ch9-anim { animation: ch9Fade 0.28s ease; }
    .ch9-grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; margin-top: 14px; }
    .ch9-grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 13px; margin-top: 14px; }
    .ch9-card {
      background: var(--bg-subtle);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      padding: 18px 20px;
      line-height: 1.76;
    }
    .ch9-card h4 { font-size: 0.95rem; font-weight: 800; margin-bottom: 6px; }
    .ch9-card ul { padding-right: 18px; color: var(--text-secondary); font-size: 0.85rem; }
    .ch9-card li { margin-bottom: 5px; }
    .ch9-table-wrap {
      overflow-x: auto;
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      background: var(--bg-surface);
      margin: 14px 0 18px;
    }
    .ch9-table {
      width: 100%;
      border-collapse: collapse;
      min-width: 680px;
      font-size: 0.84rem;
    }
    .ch9-table th, .ch9-table td {
      padding: 11px 14px;
      text-align: right;
      border-bottom: 1px solid var(--border);
      vertical-align: top;
    }
    .ch9-table thead th {
      background: var(--bg-subtle);
      color: var(--text-muted);
      font-weight: 800;
      font-size: 0.78rem;
    }
    .ch9-table tbody tr:last-child td { border-bottom: none; }
    .ch9-alloc-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 9px 12px;
      border-radius: 10px;
      background: var(--bg-surface);
      border: 1px solid var(--border);
      margin-bottom: 7px;
      font-size: 0.84rem;
    }
    .ch9-dot {
      width: 11px;
      height: 11px;
      border-radius: 3px;
      display: inline-block;
      margin-left: 8px;
      flex-shrink: 0;
    }
    .ch9-slider { width: 100%; accent-color: var(--amber); cursor: pointer; }
    .ch9-stat {
      background: var(--bg-surface);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 14px;
      text-align: center;
    }
    .ch9-stat .lbl { font-size: 0.75rem; color: var(--text-muted); margin-bottom: 4px; }
    .ch9-stat .num { font-family: var(--font-mono); font-size: 1.25rem; font-weight: 900; }
    .ch9-check-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 11px 13px;
      border-radius: 11px;
      background: var(--bg-surface);
      border: 1px solid var(--border);
      cursor: pointer;
      font-size: 0.83rem;
      font-weight: 700;
      transition: all 0.16s ease;
    }
    .ch9-check-row:hover { border-color: var(--amber-border); }
    .ch9-check-row.on { background: var(--emerald-soft); border-color: var(--emerald); color: var(--emerald); }
    .ch9-ring {
      width: 106px;
      height: 106px;
      border-radius: 50%;
      border: 7px solid var(--border);
      display: grid;
      place-items: center;
      margin: 0 auto 10px;
      font-family: var(--font-mono);
      font-size: 1.55rem;
      font-weight: 900;
      background: var(--bg-surface);
      transition: all 0.25s ease;
    }
    .ch9-stage {
      background: var(--bg-surface);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 16px;
      margin-top: 14px;
    }
    .ch9-stage svg { width: 100%; height: auto; display: block; }
    @media (max-width: 740px) {
      .ch9-grid-2, .ch9-grid-3 { grid-template-columns: 1fr; }
    }
  `;
  document.head.appendChild(style);

  // Extra crisp SVG icons for Chapter 9
  const svgSprite = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svgSprite.setAttribute('style', 'display:none');
  svgSprite.innerHTML = `
    <symbol id="i-ch9-filter" viewBox="0 0 24 24"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></symbol>
    <symbol id="i-ch9-pie" viewBox="0 0 24 24"><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/></symbol>
    <symbol id="i-ch9-gift" viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/></symbol>
    <symbol id="i-ch9-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></symbol>
  `;
  document.body.prepend(svgSprite);

  const ch9Lessons = [
    { title: 'قیف واقعی DYOR', icon: 'i-ch9-filter' },
    { title: 'توکنومیکس و نمودار', icon: 'i-ch9-pie' },
    { title: 'شوک آزادسازی (Unlock)', icon: 'i-clock' },
    { title: 'امتیازدهنده DYOR', icon: 'i-ch9-search' },
    { title: 'استراتژی ایردراپ', icon: 'i-ch9-gift' },
    { title: 'قوانین ضد-سیبیل', icon: 'i-shield' },
    { title: 'محاسبه‌گر سود ایردراپ', icon: 'i-coins' },
    { title: '۷ راز تحقیق حرفه‌ای', icon: 'i-sparkles' },
    { title: '۴ کیس واقعی و ۸ تمرین', icon: 'i-target' },
    { title: 'آزمون جامع فصل ۹', icon: 'i-award' }
  ];

  let ch9Current = 0;
  let ch9DoneLessons = new Set(JSON.parse(localStorage.getItem(CH9_KEYS.lessons) || '[]'));
  let ch9DoneMissions = new Set(JSON.parse(localStorage.getItem(CH9_KEYS.missions) || '[]'));

  const contentPad = document.querySelector('.content-pad');
  const view = document.createElement('section');
  view.className = 'view';
  view.id = 'viewChapter9';

  view.innerHTML = `
    <div class="chapter-header-card">
      <div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <span class="chip chip-amber">فصل ۹ از ۱۰ • فیلتر پروژه‌ها و فرصت‌ها</span>
          <span class="chip chip-emerald" id="ch9StatusBadge">تحقیق حرفه‌ای</span>
        </div>
        <h1>تحقیق حرفه‌ای (<span class="ltr mono">DYOR</span>)، توکنومیکس و شکار هوشمند ایردراپ</h1>
      </div>
      <div style="min-width:210px">
        <div style="display:flex;justify-content:space-between;font-size:0.8rem;font-weight:700;margin-bottom:6px">
          <span>پیشرفت فصل نهم</span>
          <span id="ch9ProgressText">۰٪</span>
        </div>
        <div class="bar-track"><div class="bar-fill" id="ch9ProgressBar" style="width:0%"></div></div>
      </div>
    </div>

    <div class="lesson-tabs-strip" id="ch9TabsStrip"></div>

    <!-- ============================================================
         LESSON 9.1: The Real DYOR Funnel
    ============================================================ -->
    <div class="lesson-panel active" data-ch9-panel="0">
      <div class="lesson-head">
        <span class="chip chip-amber">درس ۱ از ۱۰ • چارچوب حرفه‌ای</span>
        <h2>تحقیق واقعی (<span class="ltr mono">DYOR</span>) چیست و چرا دیدن ۲ ویدیوی یوتیوب کافی نیست؟</h2>
        <p><strong>Do Your Own Research</strong> یعنی قبل از گذاشتن پولتان، پروژه را از یک قیف ۵ مرحله‌ای سخت‌گیرانه رد کنید. بیشتر پروژه‌های پرسروصدا دقیقاً روی همین فیلترها رد می‌شوند!</p>
      </div>

      <div class="illustration-box">
        <svg viewBox="0 0 740 205" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="14" width="700" height="32" rx="10" fill="#fff1f2" stroke="#fecdd3"/>
          <text x="370" y="34" text-anchor="middle" font-family="Vazirmatn" font-size="12" font-weight="800" fill="#be123c">۱. هیاهوی تلگرام، X و یوتیوب (۱۰۰ پروژه تبلیغاتی)</text>

          <rect x="75" y="54" width="590" height="32" rx="10" fill="#fffbeb" stroke="#fde68a"/>
          <text x="370" y="74" text-anchor="middle" font-family="Vazirmatn" font-size="12" font-weight="800" fill="#92400e">۲. محصول واقعی و کاربر واقعی در DeFiLlama (حدود ۳۰ پروژه)</text>

          <rect x="135" y="94" width="470" height="32" rx="10" fill="#eff6ff" stroke="#bfdbfe"/>
          <text x="370" y="114" text-anchor="middle" font-family="Vazirmatn" font-size="12" font-weight="800" fill="#1e3a8a">۳. توکنومیکس سالم، Float مناسب و نبود Unlock سنگین (۱۰ پروژه)</text>

          <rect x="205" y="134" width="330" height="32" rx="10" fill="#eef2ff" stroke="#c7d2fe"/>
          <text x="370" y="154" text-anchor="middle" font-family="Vazirmatn" font-size="12" font-weight="800" fill="#3730a3">۴. امنیت، Audit، Bubblemaps و تیم شفاف (۴ پروژه)</text>

          <rect x="275" y="172" width="190" height="28" rx="14" fill="#059669"/>
          <text x="370" y="190" text-anchor="middle" font-family="Vazirmatn" font-size="11.5" font-weight="900" fill="#fff">۵. فرصت باکیفیت (۱-۲ پروژه!)</text>
        </svg>
      </div>

      <div class="ch9-table-wrap">
        <table class="ch9-table">
          <thead>
            <tr><th>ستون تحقیق</th><th>سوال کلیدی که باید بپرسید</th><th>کجا رایگان چک کنیم؟</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>مسئله و محصول</strong></td><td>آیا این پروژه یک مشکل واقعی حل می‌کند یا فقط یک کپی با لوگوی قشنگ است؟</td><td>سایت و اپلیکیشن واقعی پروژه</td></tr>
            <tr><td><strong>درآمد و کشش</strong></td><td>آیا واقعاً کارمزد، کاربر فعال و TVL می‌سازد؟</td><td class="ltr mono">defillama.com</td></tr>
            <tr><td><strong>تیم و سرمایه‌گذاران</strong></td><td>تیم سابقه دارد؟ چه VCهایی پشت پروژه هستند و روی چه قیمتی خریده‌اند؟</td><td class="ltr mono">cryptorank.io / raises</td></tr>
            <tr><td><strong>توکنومیکس و عرضه</strong></td><td>آیا توکن کاربرد واقعی دارد و آزادسازی ماه‌های آینده فشار فروش شدید ندارد؟</td><td class="ltr mono">tokenomist.ai / coingecko</td></tr>
            <tr><td><strong>توزیع و امنیت</strong></td><td>آیا چند کیف پول پنهان عرضه را قبضه نکرده‌اند؟ Audit دارد؟</td><td class="ltr mono">bubblemaps.io / etherscan</td></tr>
          </tbody>
        </table>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 9.2: Tokenomics Visual Donut Switcher (Lab #1)
    ============================================================ -->
    <div class="lesson-panel" data-ch9-panel="1">
      <div class="lesson-head">
        <span class="chip chip-emerald">درس ۲ از ۱۰ • آزمایشگاه زنده #۱</span>
        <h2>کالبدشکافی توکنومیکس (<span class="ltr mono">Tokenomics</span>): چرا یک پروژه خوب هم می‌ریزد؟</h2>
        <p>حتی یک پروژه با تکنولوژی عالی اگر توکنومیکس بد (سهم سنگین تیم و سرمایه‌گذاران اولیه) داشته باشد، پول خریداران خُرد را می‌سوزاند! ۳ مدل پایین را مقایسه کنید.</p>
      </div>

      <div class="segmented" id="ch9TokTabs" style="flex-wrap:wrap">
        <button class="seg-btn active" data-tok="healthy">جامعه‌محور سالم</button>
        <button class="seg-btn" data-tok="vc">تله Low-Float / VC</button>
        <button class="seg-btn" data-tok="rug">میم‌کوین مشکوک</button>
      </div>

      <div class="sub-card" style="background:var(--bg-surface)">
        <div class="ch9-grid-2" style="align-items:center;margin-top:0">
          <div style="display:flex;justify-content:center">
            <svg id="ch9TokDonut" width="214" height="214" viewBox="0 0 214 214"></svg>
          </div>
          <div id="ch9TokDetails"></div>
        </div>
      </div>

      <div class="ch9-grid-2" style="margin-top:16px">
        <div class="ch9-card">
          <h4>تفاوت ۳ عدد حیاتی عرضه:</h4>
          <ul>
            <li><strong><span class="ltr mono">Circulating Supply</span>:</strong> تعدادی که همین الان در بازار دست مردم است.</li>
            <li><strong><span class="ltr mono">Total Supply</span>:</strong> کل توکن‌های ساخته‌شده (آزاد + قفل‌شده).</li>
            <li><strong><span class="ltr mono">Max Supply</span>:</strong> سقف ابدی (مثل ۲۱ میلیون برای بیت‌کوین — بدون تورم بی‌انتها!).</li>
          </ul>
        </div>
        <div class="ch9-card">
          <h4>کاربرد واقعی توکن (<span class="ltr mono">Token Utility</span>):</h4>
          <p style="font-size:0.85rem;color:var(--text-secondary)">
            همیشه بپرسید: «اگر محصول این پروژه موفق شود، چرا کسی باید توکنش را بخرد و نگه دارد؟» اگر توکن فقط برای رای دادن نمایشی (Governance توخالی) و پرداخت پاداش تورمی باشد، تقاضای واقعی پایداری ندارد!
          </p>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 9.3: Vesting & Token Unlock Supply-Shock Lab #2
    ============================================================ -->
    <div class="lesson-panel" data-ch9-panel="2">
      <div class="lesson-head">
        <span class="chip chip-amber">درس ۳ از ۱۰ • آزمایشگاه زنده #۲</span>
        <h2>شبیه‌ساز شوک آزادسازی توکن (<span class="ltr mono">Cliff / Vesting Unlock</span>)</h2>
        <p>یک تله ریاضی که اکثر تازه‌کارها متوجه نمی‌شوند: وقتی فقط <strong>۱۵٪</strong> توکن در بازار آزاد است و <strong>۱۰٪</strong> از کل عرضه آزاد می‌شود، یعنی عرضه موجود در بازار یک‌شبه <strong>+۶۶.۷٪ تورم</strong> می‌بیند!</p>
      </div>

      <div class="sub-card" style="background:var(--bg-surface)">
        <div class="ch9-grid-2" style="margin-top:0">
          <div style="display:flex;flex-direction:column;gap:14px">
            <div>
              <div style="display:flex;justify-content:space-between;font-size:0.84rem;font-weight:800;margin-bottom:5px">
                <label for="ch9Circ">عرضه فعلی آزاد در بازار (% از کل):</label>
                <span class="mono" id="ch9CircVal">15%</span>
              </div>
              <input type="range" id="ch9Circ" class="ch9-slider" min="5" max="80" step="1" value="15" />
            </div>
            <div>
              <div style="display:flex;justify-content:space-between;font-size:0.84rem;font-weight:800;margin-bottom:5px">
                <label for="ch9Unlock">حجم آزادسازی پیش‌رو (% از کل):</label>
                <span class="mono" id="ch9UnlockVal">10%</span>
              </div>
              <input type="range" id="ch9Unlock" class="ch9-slider" min="1" max="25" step="1" value="10" />
            </div>
            <div class="field">
              <label for="ch9Demand">تقاضای فعلی بازار</label>
              <select id="ch9Demand" class="input">
                <option value="weak">ضعیف (بازار خنثی یا نزولی)</option>
                <option value="mid" selected>متوسط</option>
                <option value="strong">بسیار قوی (اوج بازار صعودی)</option>
              </select>
            </div>
          </div>

          <div class="ch9-card" style="background:var(--bg-subtle)">
            <div class="ch9-grid-2" style="margin-top:0;gap:10px">
              <div class="ch9-stat"><div class="lbl">عرضه جدید در بازار</div><div class="num" id="ch9NewCirc" style="color:var(--blue)">25%</div></div>
              <div class="ch9-stat"><div class="lbl">شوک تورمی لحظه‌ای!</div><div class="num" id="ch9ShockPct" style="color:var(--rose)">+66.7%</div></div>
            </div>
            <div id="ch9UnlockSvg" style="margin-top:12px"></div>
            <div id="ch9UnlockVerdict" style="margin-top:10px"></div>
          </div>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 9.4: DYOR Project Scorecard Lab #3
    ============================================================ -->
    <div class="lesson-panel" data-ch9-panel="3">
      <div class="lesson-head">
        <span class="chip chip-blue">درس ۴ از ۱۰ • آزمایشگاه زنده #۳</span>
        <h2>اسکنر امتیازدهی پروژه (<span class="ltr mono">DYOR Scorecard 0–100</span>)</h2>
        <p>قبل از خرید هر آلت‌کوین جدید، این ۸ معیار را تیک بزنید — اگر امتیاز زیر ۶۰ شد، <strong>به احتمال زیاد فقط اسیر تبلیغات شده‌اید!</strong></p>
      </div>

      <div class="sub-card" style="background:var(--bg-surface)">
        <div class="ch9-grid-2" style="align-items:start;margin-top:0">
          <div style="display:flex;flex-direction:column;gap:8px" id="ch9DyorList"></div>
          <div class="ch9-card" style="text-align:center">
            <div class="ch9-ring" id="ch9DyorRing">۰</div>
            <h4 id="ch9DyorTitle">پروژه هنوز بررسی نشده</h4>
            <p id="ch9DyorDesc" style="font-size:0.84rem;color:var(--text-secondary)"></p>
          </div>
        </div>
      </div>

      <div class="ch9-grid-3" style="margin-top:16px">
        <div class="ch9-card" style="border-color:var(--rose-border)">
          <h4>۱. Hard Rug (سخت)</h4>
          <p style="font-size:0.82rem;color:var(--text-secondary)">کشیدن نقدینگی استخر یا کد Honeypot (اجازه خرید هست ولی فروش قفل است!). قیمت در چند ثانیه صفر می‌شود.</p>
        </div>
        <div class="ch9-card" style="border-color:var(--amber-border)">
          <h4>۲. Soft Rug (نرم)</h4>
          <p style="font-size:0.82rem;color:var(--text-secondary)">تیم آرام‌آرام توکن‌هایش را می‌فروشد، آپدیت را متوقف می‌کند و فقط در تلگرام وعده توخالی می‌دهد.</p>
        </div>
        <div class="ch9-card" style="border-color:var(--blue-border)">
          <h4>۳. Influencer Pump</h4>
          <p style="font-size:0.82rem;color:var(--text-secondary)">پرداخت پول به کانال‌های پرمخاطب تا یک ارز بی‌ارزش را تبلیغ کنند و دنبال‌کنندگان سوخت خروج تیم شوند.</p>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 9.5: Smart Airdrop Hunting Strategy
    ============================================================ -->
    <div class="lesson-panel" data-ch9-panel="4">
      <div class="lesson-head">
        <span class="chip chip-emerald">درس ۵ از ۱۰ • واقعیت ایردراپ‌ها</span>
        <h2>شکار هوشمند ایردراپ (<span class="ltr mono">Airdrop</span>): کجا سود واقعی است و کجا هدر دادن وقت؟</h2>
        <p>ایردراپ یعنی پاداش دادن یک پروژه جدید به کاربران واقعی و اولیه‌اش. اما وقت و گس‌فی شما محدود است — پس باید ۳ نوع ایردراپ را درست بشناسید!</p>
      </div>

      <div class="ch9-table-wrap">
        <table class="ch9-table">
          <thead>
            <tr><th>نوع ایردراپ</th><th>سرمایه لازم</th><th>مثال تیپ</th><th>ارزش واقعی / ریسک</th><th>توصیه ما برای افغان‌ها</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>شبکه اصلی و دیفای (<span class="ltr mono">Mainnet</span>)</strong></td>
              <td>کم تا متوسط (۵۰ تا ۵۰۰ دالر گس و گردش)</td>
              <td>استفاده واقعی از L2ها، پل‌ها، DEXهای بدون توکن</td>
              <td class="text-good">بهترین شانس پاداش واقعی؛ رقیبان کمتر از تست‌نت</td>
              <td>عالی اگر روی چند پروژه درجه‌یک تمرکز کنید.</td>
            </tr>
            <tr>
              <td><strong>تست‌نت (<span class="ltr mono">Testnet</span>)</strong></td>
              <td>صفر دالر (فقط اینترنت و زمان!)</td>
              <td>دریافت Faucet و تست ویژگی‌های جدید بلاکچین</td>
              <td style="color:var(--amber)">پاداش کمتر و رقابت بالا — اما بی‌ریسک مالی</td>
              <td>فوق‌العاده برای شروع و یادگیری عملی بدون پول!</td>
            </tr>
            <tr>
              <td><strong>ربات کلیکی تلگرام (<span class="ltr mono">Tap-to-Earn</span>)</strong></td>
              <td>صفر (ولی صدها ساعت وقت!)</td>
              <td>کلیک روی سکه، دیدن تبلیغات و لینک رفرال</td>
              <td class="text-bad">اغلب بسیار رقیق‌شده ($1–$10 پس از ماه‌ها وقت!)</td>
              <td>وقت ارزشمندتان را صرف مهارت و پروژه‌های واقعی کنید.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="callout amber">
        <svg class="icon" style="color:var(--amber);margin-top:2px"><use href="#i-shield-alert"></use></svg>
        <div>
          <h4>قانون امنیتی شماره ۱ در ایردراپ‌ها: فقط کیف پول خط مقدم (<span class="ltr mono">Burner</span>)!</h4>
          <p>هرگز کیف پول گاوصندوق پس‌اندازتان را به هیچ سایت تست‌نت، کوئست یا Claim ایردراپ وصل نکنید. یک کیف پول کاملاً جدا با ۱۲ کلمه مستقل بسازید تا حتی اگر یک سایت مخرب بود، دارایی اصلی شما ۱۰۰٪ امن بماند.</p>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 9.6: Anti-Sybil Rules
    ============================================================ -->
    <div class="lesson-panel" data-ch9-panel="5">
      <div class="lesson-head">
        <span class="chip chip-blue">درس ۶ از ۱۰ • ضد بن شدن در ایردراپ</span>
        <h2>قوانین ضد-سیبیل (<span class="ltr mono">Anti-Sybil</span>): چرا هزاران کیف پول از لیست پاداش حذف می‌شوند؟</h2>
        <p>پروژه‌ها با الگوریتم‌های پیشرفته خوشه‌بندی، افراد طمع‌کاری را که با ۵۰ کیف پول کپی‌شده رفتار رباتی می‌کنند شناسایی کرده و صفر می‌دهند! مقایسه پایین را ببینید.</p>
      </div>

      <div class="illustration-box">
        <svg viewBox="0 0 740 165" fill="none" xmlns="http://www.w3.org/2000/svg">
          <!-- Sybil bot side -->
          <rect x="20" y="18" width="320" height="128" rx="18" fill="#fff1f2" stroke="#e11d48" stroke-width="2"/>
          <text x="180" y="46" text-anchor="middle" font-family="Vazirmatn" font-size="12.5" font-weight="900" fill="#be123c">رفتار رباتی (Sybil — حذف از لیست!)</text>
          <circle cx="80" cy="94" r="18" fill="#e11d48"/><text x="80" y="98" text-anchor="middle" font-family="JetBrains Mono" font-size="8.5" fill="#fff">Main</text>
          <path d="M98 94L155 72M98 94L155 94M98 94L155 116" stroke="#e11d48" stroke-width="2"/>
          <circle cx="168" cy="72" r="10" fill="#fb7185"/><circle cx="168" cy="94" r="10" fill="#fb7185"/><circle cx="168" cy="116" r="10" fill="#fb7185"/>
          <text x="256" y="88" text-anchor="middle" font-family="Vazirmatn" font-size="10.2" fill="#9f1239">شارژ از یک کیف پول</text>
          <text x="256" y="106" text-anchor="middle" font-family="Vazirmatn" font-size="10.2" fill="#9f1239">مبلغ و ساعت دقیقاً یکسان</text>

          <!-- Genuine user side -->
          <rect x="398" y="18" width="322" height="128" rx="18" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
          <text x="559" y="46" text-anchor="middle" font-family="Vazirmatn" font-size="12.5" font-weight="900" fill="#065f46">کاربر واقعی (واجد شرایط!)</text>
          <circle cx="465" cy="94" r="22" fill="#059669"/><text x="465" y="98" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#fff">User</text>
          <text x="598" y="79" text-anchor="middle" font-family="Vazirmatn" font-size="10.4" fill="#047857">فعالیت منظم در ماه‌های مختلف</text>
          <text x="598" y="99" text-anchor="middle" font-family="Vazirmatn" font-size="10.4" fill="#047857">تعامل با چند اپلیکیشن متنوع</text>
          <text x="598" y="119" text-anchor="middle" font-family="Vazirmatn" font-size="10.4" fill="#047857">موجودی واقعی باقی‌مانده در کیف</text>
        </svg>
      </div>

      <div class="ch9-card">
        <h4>چک‌لیست ۶ قانون طلایی برای اینکه مثل یک انسان واقعی شناخته شوید:</h4>
        <ul>
          <li><strong>۱. کیفیت &gt; کمیت:</strong> ۱ یا ۲ کیف پول باسابقه و واقعی خیلی بهتر از ۱۰ کیف پول تازه و کم‌جان است.</li>
          <li><strong>۲. تداوم زمانی:</strong> همه‌ی تراکنش‌ها را در یک شب نزنید! هفته‌ای ۱ تا ۲ تعامل طبیعی در طول چند ماه انجام دهید.</li>
          <li><strong>۳. تنوع قراردادها:</strong> فقط یک Swap تکراری نزنید — پل (Bridge)، تامین نقدینگی کوچک، رای‌گیری حاکمیتی (Governance) یا سواپ در ۲-۳ پلتفرم معتبر.</li>
          <li><strong>۴. موجودی رها نکنید به صفر:</strong> بعد از انجام کار، کمی ETH/SOL/BNB در کیف پول بگذارید تا شبیه حساب خالی‌شده یک‌بارمصرف دیده نشود.</li>
          <li><strong>۵. انتقال زنجیره‌ای مستقیم ممنوع:</strong> بین کیف پول‌هایتان مستقیم به هم پول نفرستید؛ اگر قرار است چند حساب واقعی خانوادگی داشته باشید، هر کدام جداگانه شارژ شوند.</li>
          <li><strong>۶. حواس‌تان به تاریخ Snapshot باشد:</strong> پروژه‌ها معمولاً تاریخ عکس‌برداری از کیف پول‌ها را قبلاً پنهانی گرفته‌اند و بعد اعلام می‌کنند.</li>
        </ul>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 9.7: Airdrop ROI & Time-Value Calculator Lab #4
    ============================================================ -->
    <div class="lesson-panel" data-ch9-panel="6">
      <div class="lesson-head">
        <span class="chip chip-emerald">درس ۷ از ۱۰ • آزمایشگاه زنده #۴</span>
        <h2>محاسبه‌گر واقعی بازده زمان و گس‌فی ایردراپ (<span class="ltr mono">ROI / Hourly Rate</span>)</h2>
        <p>قبل از اینکه ۴ ماه روی یک پروژه وقت و پول بگذارید، با ریاضی ساده ببینید آیا واقعاً می‌ارزد یا بهتر است همان وقت را صرف یادگیری و کار مولد کنید!</p>
      </div>

      <div class="sub-card" style="background:var(--bg-surface)">
        <div class="ch9-grid-3" style="margin-top:0">
          <div class="field">
            <label for="ch9GasCost">کل هزینه گس‌فی و پل ($)</label>
            <input type="number" id="ch9GasCost" class="input mono" value="25" min="0" />
          </div>
          <div class="field">
            <label for="ch9Hours">مجموع ساعات وقت‌گذاشته</label>
            <input type="number" id="ch9Hours" class="input mono" value="15" min="1" />
          </div>
          <div class="field">
            <label for="ch9Reward">ارزش تخمینی پاداش ($)</label>
            <input type="number" id="ch9Reward" class="input mono" value="180" min="0" />
          </div>
        </div>
        <div class="ch9-grid-3" id="ch9RoiStats"></div>
        <div id="ch9RoiNote" style="margin-top:12px"></div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 9.8: 7 Rare Research & Airdrop Secrets
    ============================================================ -->
    <div class="lesson-panel" data-ch9-panel="7">
      <div class="lesson-head">
        <span class="chip chip-amber">درس ۸ از ۱۰ • بخش طلایی فصل نهم</span>
        <h2>۷ راز و ترفند کمیاب تحقیق حرفه‌ای و شکار فرصت‌های زودهنگام</h2>
        <p>این بخش دقیقاً روشی است که تحلیلگران جدی قبل از عموم بازار فرصت‌ها را پیدا می‌کنند و از دام‌ها فرار می‌کنند.</p>
      </div>

      <div id="ch9SecretsWrap"></div>
      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 9.9: 4 Realistic Case Studies + 8 Action Missions
    ============================================================ -->
    <div class="lesson-panel" data-ch9-panel="8">
      <div class="lesson-head">
        <span class="chip chip-rose">درس ۹ از ۱۰ • چالش و مأموریت عملی</span>
        <h2>بخش اول: ۴ کیس‌استادی واقعی (سرمایه‌گذاری هوشمند یا رد کنید؟)</h2>
        <p>با تمام دانش فصل ۹ قضاوت کنید.</p>
      </div>

      <div style="margin-bottom:12px">
        <span class="chip chip-emerald" id="ch9CaseScore">امتیاز شما: ۰ از ۴</span>
      </div>
      <div class="ch9-grid-2" id="ch9CasesGrid" style="margin-bottom:28px"></div>

      <div style="padding-top:20px;border-top:1px solid var(--border)">
        <h3 style="font-size:1.15rem;font-weight:900;margin-bottom:6px">بخش دوم: ۸ مأموریت عملی فصل نهم</h3>
        <div style="margin-bottom:14px">
          <div style="display:flex;justify-content:space-between;font-size:0.82rem;font-weight:700;margin-bottom:6px">
            <span>پیشرفت مأموریت‌ها</span>
            <span id="ch9MissionPct">۰٪</span>
          </div>
          <div class="bar-track" style="height:10px"><div class="bar-fill" id="ch9MissionBar" style="width:0%"></div></div>
        </div>
        <div style="display:flex;flex-direction:column;gap:9px" id="ch9MissionsList"></div>

        <div class="cert-banner" id="ch9MissionBanner">
          <div style="display:flex;align-items:center;gap:16px">
            <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
              <circle cx="32" cy="28" r="22" fill="#d97706"/>
              <path d="M22 28l7 7 13-13" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M22 46l-4 14 14-7 14 7-4-14" fill="#059669"/>
            </svg>
            <div>
              <h3 style="font-size:1.06rem;font-weight:900">آفرین! تمام ۸ مأموریت فصل ۹ تکمیل شد</h3>
              <p style="font-size:0.85rem;color:var(--text-secondary)">حالا فقط یک قدم تا پایان کل مسیر ۰ تا ۱۰۰ (فصل ۱۰) فاصله دارید!</p>
            </div>
          </div>
          <button class="btn btn-primary btn-sm" id="ch9GoQuizBtn">رفتن به آزمون نهایی</button>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 9.10: Comprehensive 8-Question Quiz
    ============================================================ -->
    <div class="lesson-panel" data-ch9-panel="9">
      <div class="lesson-head">
        <span class="chip chip-amber">درس ۱۰ از ۱۰ • آزمون نهایی فصل نهم</span>
        <h2>آزمون جامع تحقیق حرفه‌ای، توکنومیکس و ایردراپ (۸ سوال)</h2>
        <p>هدف قبولی حداقل ۸۰٪ (۷ پاسخ درست از ۸ سوال) است.</p>
      </div>

      <div id="ch9QuizWrap"></div>

      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px">
        <button class="btn btn-primary" id="ch9GradeQuiz"><svg class="icon icon-sm"><use href="#i-check-circle"></use></svg>بررسی پاسخ‌ها و دیدن نمره</button>
        <button class="btn btn-secondary" id="ch9ResetQuiz"><svg class="icon icon-sm"><use href="#i-refresh"></use></svg>شروع مجدد</button>
      </div>

      <div class="cert-banner" id="ch9QuizBanner">
        <div>
          <h3 id="ch9QuizTitle" style="font-size:1.1rem;font-weight:900"></h3>
          <p id="ch9QuizDesc" style="font-size:0.87rem;color:var(--text-secondary)"></p>
        </div>
        <div style="font-size:2rem;font-weight:900;color:var(--emerald)" id="ch9QuizPct"></div>
      </div>

      <div class="lesson-footer"></div>
    </div>
  `;

  contentPad.appendChild(view);

  /* =====================================================================
     Navigation Integration
  ===================================================================== */
  function updateCh9Progress() {
    const pct = Math.round((ch9DoneLessons.size / ch9Lessons.length) * 100);
    document.getElementById('ch9ProgressText').textContent = _toFa(pct) + '٪';
    document.getElementById('ch9ProgressBar').style.width = pct + '%';
    document.getElementById('ch9StatusBadge').textContent = pct === 100 ? 'تکمیل شده' : pct > 0 ? 'در حال یادگیری' : 'تحقیق حرفه‌ای';
    if (view.classList.contains('active')) {
      const sideTitle = document.querySelector('.side-progress-top span:first-child');
      const sidePct = document.getElementById('sideProgressPct');
      const sideBar = document.getElementById('sideProgressBar');
      if (sideTitle) sideTitle.textContent = 'پیشرفت فصل نهم';
      if (sidePct) sidePct.textContent = _toFa(pct) + '٪';
      if (sideBar) sideBar.style.width = pct + '%';
    }
  }

  function renderCh9Tabs() {
    document.getElementById('ch9TabsStrip').innerHTML = ch9Lessons.map((l, i) => `
      <button class="lesson-pill ${i === ch9Current ? 'active' : ''} ${ch9DoneLessons.has(i) ? 'done' : ''}" data-ch9-tab="${i}">
        <svg class="icon icon-sm" style="width:15px;height:15px"><use href="#${ch9DoneLessons.has(i) && i !== ch9Current ? 'i-check-circle' : l.icon}"></use></svg>
        <span>${_toFa(i + 1)}. ${l.title}</span>
      </button>
    `).join('');
    view.querySelectorAll('[data-ch9-tab]').forEach(b => b.addEventListener('click', () => setCh9Lesson(Number(b.dataset.ch9Tab))));
  }

  function renderCh9SidebarLessons() {
    const nav = document.getElementById('sideLessonsNav');
    const title = document.querySelector('#sideLessonsGroup .side-group-title');
    if (title) title.textContent = 'درس‌های فصل نهم';
    if (!nav) return;
    nav.innerHTML = ch9Lessons.map((l, i) => `
      <button class="side-item ${i === ch9Current ? 'active' : ''}" data-ch9-side="${i}">
        <span class="side-item-left">
          <span class="side-check ${ch9DoneLessons.has(i) ? 'done' : ''}">
            <svg class="icon" style="width:11px;height:11px;stroke-width:3"><use href="#i-check"></use></svg>
          </span>
          <span class="side-item-text">${_toFa(i + 1)}. ${l.title}</span>
        </span>
      </button>
    `).join('');
    nav.querySelectorAll('[data-ch9-side]').forEach(b => b.addEventListener('click', () => openChapter9(Number(b.dataset.ch9Side))));
  }

  function renderCh9Footers() {
    view.querySelectorAll('.lesson-panel').forEach((panel, i) => {
      const footer = panel.querySelector('.lesson-footer');
      const isLast = i === ch9Lessons.length - 1;
      footer.innerHTML = `
        <div>
          ${i > 0
            ? `<button class="btn btn-secondary btn-sm" data-ch9-prev="${i - 1}"><svg class="icon icon-sm"><use href="#i-arrow-right"></use></svg>درس قبلی</button>`
            : `<button class="btn btn-secondary btn-sm" data-ch9-home="1"><svg class="icon icon-sm"><use href="#i-home"></use></svg>بازگشت به داشبورد</button>`
          }
        </div>
        <div>
          ${isLast
            ? `<button class="btn btn-emerald btn-sm" data-ch9-finish="1"><svg class="icon icon-sm"><use href="#i-check-circle"></use></svg>تکمیل فصل نهم و بازگشت به داشبورد</button>`
            : `<button class="btn btn-primary btn-sm" data-ch9-next="${i}">تکمیل و درس بعدی<svg class="icon icon-sm"><use href="#i-arrow-left"></use></svg></button>`
          }
        </div>
      `;
    });
    view.querySelectorAll('[data-ch9-prev]').forEach(b => b.addEventListener('click', () => setCh9Lesson(Number(b.dataset.ch9Prev))));
    view.querySelectorAll('[data-ch9-home]').forEach(b => b.addEventListener('click', () => window.openDashboard()));
    view.querySelectorAll('[data-ch9-next]').forEach(b => b.addEventListener('click', () => {
      const i = Number(b.dataset.ch9Next);
      ch9DoneLessons.add(i);
      localStorage.setItem(CH9_KEYS.lessons, JSON.stringify([...ch9DoneLessons]));
      updateCh9Progress();
      setCh9Lesson(i + 1);
      _toast(`درس «${ch9Lessons[i].title}» تکمیل شد`);
    }));
    view.querySelectorAll('[data-ch9-finish]').forEach(b => b.addEventListener('click', () => {
      ch9DoneLessons.add(ch9Lessons.length - 1);
      localStorage.setItem(CH9_KEYS.lessons, JSON.stringify([...ch9DoneLessons]));
      updateCh9Progress();
      window.openDashboard();
      _toast('تبریک! تمام ۱۰ درس فصل نهم تکمیل شد');
    }));
  }

  function setCh9Lesson(idx) {
    ch9Current = Math.max(0, Math.min(ch9Lessons.length - 1, idx));
    view.querySelectorAll('.lesson-panel').forEach((p, i) => p.classList.toggle('active', i === ch9Current));
    const bc = document.getElementById('breadcrumbs');
    if (bc) {
      bc.innerHTML = `<button id="ch9CrumbHome">داشبورد</button><span>/</span><span>فصل ۹</span><span>/</span><strong>${ch9Lessons[ch9Current].title}</strong>`;
      document.getElementById('ch9CrumbHome').addEventListener('click', () => window.openDashboard());
    }
    renderCh9Tabs();
    renderCh9SidebarLessons();
    renderCh9Footers();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openChapter9(lessonIdx = ch9Current) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.querySelectorAll('.sidebar .side-item').forEach(b => b.classList.remove('active'));
    view.classList.add('active');
    document.getElementById('navChapter9')?.classList.add('active');
    const backBtn = document.getElementById('btnBackDashTop');
    if (backBtn) backBtn.style.display = 'inline-flex';
    setCh9Lesson(lessonIdx);
    updateCh9Progress();
    document.getElementById('sidebar')?.classList.remove('open');
    document.getElementById('sidebarBackdrop')?.classList.remove('open');
  }

  if (typeof window.registerChapter === 'function') window.registerChapter(9, openChapter9);
  else window.openChapter9 = openChapter9;

  /* =====================================================================
     LAB #1: Tokenomics Donut Switcher
  ===================================================================== */
  const tokModels = {
    healthy: {
      title: 'توزیع سالم و پایدار', badge: 'chip-emerald', tag: 'قابل بررسی',
      note: 'بیشترین سهم متعلق به جامعه و رشد واقعی اکوسیستم است و سهم تیم روی ۴ سال قفل (Vesting) است.',
      items: [['جامعه و اکوسیستم', 55, '#059669'], ['خزانه توسعه (Treasury)', 18, '#2563eb'], ['تیم (قفل ۴ ساله)', 15, '#4f46e5'], ['سرمایه‌گذاران اولیه', 12, '#d97706']]
    },
    vc: {
      title: 'تله Low-Float / High-FDV', badge: 'chip-amber', tag: 'فشار فروش سنگین',
      note: 'بیش از ۵۵٪ توکن‌ها دست تیم و VC است و فقط ۱۲٪ در بازار آزاد است؛ آزادسازی‌های ماهانه می‌تواند قیمت را طولانی‌مدت سرکوب کند!',
      items: [['سرمایه‌گذاران VC', 35, '#e11d48'], ['تیم و مشاوران', 22, '#d97706'], ['خزانه', 23, '#2563eb'], ['عرضه آزاد جامعه', 20, '#059669']]
    },
    rug: {
      title: 'میم‌کوین مشکوک / تبلیغاتی', badge: 'chip-rose', tag: 'خطر راگ‌پول!',
      note: 'بازاریابی پولی و کیف پول‌های پنهان تیم بیش از نصف عرضه را در اختیار دارند — ریسک تخلیه آنی فوق‌العاده بالاست.',
      items: [['کیف پول‌های مخفی تیم', 42, '#e11d48'], ['بودجه اینفلوئنسرها', 30, '#d97706'], ['استخر نقدینگی قفل‌نشده', 18, '#94a3b8'], ['خریداران واقعی', 10, '#2563eb']]
    }
  };
  function renderTok(key) {
    const m = tokModels[key];
    const r = 74, C = 2 * Math.PI * r;
    let off = 0;
    const arcs = m.items.map(([, pct, col]) => {
      const len = (pct / 100) * C;
      const s = `<circle cx="107" cy="107" r="${r}" fill="none" stroke="${col}" stroke-width="28" stroke-dasharray="${len.toFixed(2)} ${C.toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}"/>`;
      off += len; return s;
    }).join('');
    document.getElementById('ch9TokDonut').innerHTML = `<g transform="rotate(-90 107 107)">${arcs}</g><circle cx="107" cy="107" r="54" fill="var(--bg-surface)"/><text x="107" y="103" text-anchor="middle" font-family="Vazirmatn" font-size="11" font-weight="800" fill="var(--text-primary)">۱۰۰٪</text><text x="107" y="120" text-anchor="middle" font-family="Vazirmatn" font-size="9.5" fill="var(--text-muted)">کل عرضه</text>`;
    document.getElementById('ch9TokDetails').innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:6px">
        <h4 style="margin:0">${m.title}</h4>
        <span class="chip ${m.badge}">${m.tag}</span>
      </div>
      ${m.items.map(([lbl, pct, col]) => `<div class="ch9-alloc-row"><span style="display:flex;align-items:center"><span class="ch9-dot" style="background:${col}"></span>${lbl}</span><strong class="mono">${pct}%</strong></div>`).join('')}
      <p style="font-size:0.83rem;color:var(--text-secondary);margin-top:8px">${m.note}</p>
    `;
  }
  view.querySelectorAll('[data-tok]').forEach(b => b.addEventListener('click', () => {
    view.querySelectorAll('[data-tok]').forEach(x => x.classList.remove('active'));
    b.classList.add('active'); renderTok(b.dataset.tok);
  }));
  renderTok('healthy');

  /* =====================================================================
     LAB #2: Token Unlock Supply-Shock Simulator
  ===================================================================== */
  function updateUnlock() {
    const circ = Number(document.getElementById('ch9Circ').value);
    const unl = Number(document.getElementById('ch9Unlock').value);
    const dem = document.getElementById('ch9Demand').value;
    const newCirc = Math.min(100, circ + unl);
    const shock = (unl / circ) * 100;

    document.getElementById('ch9CircVal').textContent = `${circ}%`;
    document.getElementById('ch9UnlockVal').textContent = `${unl}%`;
    document.getElementById('ch9NewCirc').textContent = `${newCirc}%`;
    document.getElementById('ch9ShockPct').textContent = `+${shock.toFixed(1)}%`;

    document.getElementById('ch9UnlockSvg').innerHTML = `
      <svg viewBox="0 0 420 68" fill="none" style="width:100%">
        <rect x="0" y="14" width="420" height="22" rx="8" fill="var(--bg-muted)"/>
        <rect x="0" y="14" width="${(circ / 100) * 420}" height="22" rx="8" fill="#2563eb"/>
        <rect x="${(circ / 100) * 420}" y="14" width="${(Math.min(unl, 100 - circ) / 100) * 420}" height="22" rx="4" fill="#e11d48"/>
        <text x="0" y="54" font-family="Vazirmatn" font-size="11" fill="#2563eb" font-weight="700">آبی: عرضه فعلی (${circ}%)</text>
        <text x="190" y="54" font-family="Vazirmatn" font-size="11" fill="#e11d48" font-weight="700">قرمز: آزادسازی جدید (+${unl}%)</text>
      </svg>
    `;

    const severe = (shock >= 25 && dem !== 'strong') || shock >= 45;
    const mid = shock >= 10 && !severe;
    document.getElementById('ch9UnlockVerdict').innerHTML = `
      <span class="chip ${severe ? 'chip-rose' : mid ? 'chip-amber' : 'chip-emerald'}">
        ${severe ? 'فشار فروش سنگین و خطر ریزش!' : mid ? 'تورم قابل توجه — احتیاط نزدیک تاریخ Unlock' : 'شوک ملایم و قابل جذب توسط بازار'}
      </span>
    `;
  }
  ['ch9Circ', 'ch9Unlock', 'ch9Demand'].forEach(id => document.getElementById(id).addEventListener('input', updateUnlock));
  updateUnlock();

  /* =====================================================================
     LAB #3: DYOR Project Scorecard (0-100)
  ===================================================================== */
  const dyorChecks = [
    ['d1', 'محصول واقعی و قابل استفاده دارد (نه فقط وایت‌پیپر)', 15],
    ['d2', 'درآمد کارمزد یا کاربر فعال واقعی در DeFiLlama دارد', 15],
    ['d3', 'نسبت عرضه آزاد به کل منطقی است (FDV فضایی ندارد)', 15],
    ['d4', 'در ۶۰ روز آینده Unlock بزرگ (بیش از ۱۰٪ عرضه فعلی) ندارد', 15],
    ['d5', 'توزیع هولدرها در Bubblemaps تمیز و بدون کلاستر نهنگ است', 10],
    ['d6', 'کد قرارداد هوشمند Audit معتبر و نقدینگی قفل شده دارد', 10],
    ['d7', 'تیم شفاف با سابقه کاری واقعی و GitHub فعال دارد', 10],
    ['d8', 'قیمت در نقطه منطقی چارت است (نه بعد از پامپ +200%)', 10]
  ];
  const dyorOn = new Set(['d1', 'd2', 'd6']);
  function renderDyor() {
    document.getElementById('ch9DyorList').innerHTML = dyorChecks.map(([id, lbl, w]) => `
      <div class="ch9-check-row ${dyorOn.has(id) ? 'on' : ''}" data-c9d="${id}">
        <span>${lbl}</span><span class="mono">+${w}</span>
      </div>
    `).join('');
    view.querySelectorAll('[data-c9d]').forEach(el => el.addEventListener('click', () => {
      const id = el.dataset.c9d;
      if (dyorOn.has(id)) dyorOn.delete(id); else dyorOn.add(id);
      renderDyor();
    }));
    const s = dyorChecks.reduce((acc, [id, , w]) => acc + (dyorOn.has(id) ? w : 0), 0);
    const ring = document.getElementById('ch9DyorRing');
    ring.textContent = _toFa(s);
    const col = s >= 80 ? 'var(--emerald)' : s >= 60 ? 'var(--amber)' : 'var(--rose)';
    ring.style.borderColor = col; ring.style.color = col;
    document.getElementById('ch9DyorTitle').textContent =
      s >= 80 ? 'رتبه A+ — پروژه باکیفیت و مناسب پیگیری' :
      s >= 60 ? 'رتبه B — متوسط؛ فقط با حجم کوچک و رصد دقیق' : 'رتبه C / F — رد کنید! ریسک بسیار بالا';
    document.getElementById('ch9DyorDesc').textContent = 'هرگز فقط به‌خاطر تبلیغ یک اینفلوئنسر از چک‌لیست DYOR عبور نکنید.';
  }
  renderDyor();

  /* =====================================================================
     LAB #4: Airdrop ROI & Hourly Value Calculator
  ===================================================================== */
  function updateRoi() {
    const gas = Math.max(0, parseFloat(document.getElementById('ch9GasCost').value) || 0);
    const hrs = Math.max(1, parseFloat(document.getElementById('ch9Hours').value) || 1);
    const rew = Math.max(0, parseFloat(document.getElementById('ch9Reward').value) || 0);
    const net = rew - gas;
    const perHr = net / hrs;
    document.getElementById('ch9RoiStats').innerHTML = `
      <div class="ch9-stat"><div class="lbl">سود/زیان خالص ($)</div><div class="num" style="color:${net >= 0 ? 'var(--emerald)' : 'var(--rose)'}">${net >= 0 ? '+' : ''}$${net.toFixed(0)}</div></div>
      <div class="ch9-stat"><div class="lbl">درآمد به ازای هر ساعت وقت</div><div class="num" style="color:${perHr >= 5 ? 'var(--emerald)' : perHr >= 1 ? 'var(--amber)' : 'var(--rose)'}">$${perHr.toFixed(2)}/h</div></div>
      <div class="ch9-stat"><div class="lbl">نسبت بازگشت هزینه گس</div><div class="num" style="color:var(--blue)">${gas > 0 ? (rew / gas).toFixed(1) + 'x' : 'رایگان'}</div></div>
    `;
    document.getElementById('ch9RoiNote').innerHTML = `
      <span class="chip ${perHr >= 5 ? 'chip-emerald' : perHr >= 1 ? 'chip-amber' : 'chip-rose'}">
        ${perHr >= 5 ? 'ارزش وقت بسیار خوب!' : perHr >= 1 ? 'متوسط — فقط اگر همزمان مهارتی هم یاد می‌گیرید.' : 'ضعیف! احتمالاً وقتتان در یک پروژه بهتر بیشتر می‌ارزد.'}
      </span>
    `;
  }
  ['ch9GasCost', 'ch9Hours', 'ch9Reward'].forEach(id => document.getElementById(id).addEventListener('input', updateRoi));
  updateRoi();

  /* =====================================================================
     7 Rare Research & Airdrop Secrets
  ===================================================================== */
  const ch9Secrets = [
    ['مقایسه با رقیب مستقیم (Valuation Comps)', 'چطور بفهمیم یک پروژه جدید گران است یا ارزان؟', 'اگر یک صرافی غیرمتمرکز جدید حتی بدون نصف حجم Uniswap با FDV برابر ۱۰ میلیارد دالر وارد بازار شود، شانس رشد چندبرابری آن خیلی کمتر از پروژه‌ای است که با محصول مشابه و ارزش بسیار پایین‌تر معامله می‌شود!'],
    ['بررسی قیمت خرید سرمایه‌گذاران اولیه (VC Entry Price)', 'در سایت cryptorank.io ببینید چند برابر گران‌تر از VC می‌خرید!', 'اگر سرمایه‌گذار اولیه در دور Seed یک توکن را $0.05 خریده و الان قیمت آن $1.50 (۳۰ برابر!) است، مطمئن باشید به محض Unlock اولین فروشنده‌ها همین VCها هستند!'],
    ['خطرناک‌ترین روز در ایردراپ: روز Claim!', '۸۰٪ سرقت‌ها دقیقاً این روز اتفاق می‌افتد', 'در روز توزیع ایردراپ، کلاهبرداران با تبلیغات گوگل (Google Ads) و اکانت‌های جعلی تیک‌آبی در X لینک فیشینگ می‌گذارند. لینک Claim را فقط از داخل اکانت رسمی Verified یا DefiLlama/Docs اصلی پروژه باز کنید!'],
    ['تشخیص جامعه واقعی از ربات‌های تلگرامی', 'تعداد ۵۰ هزار عضو یعنی هیچ!', 'در یک گروه تلگرامی ۵۰ هزار نفری اگر همه پیام‌ها فقط «Good project sir / To the moon» است و کسی سوال فنی یا نقدی نمی‌پرسد، ۹۰٪ اعضا ربات پولی هستند!'],
    ['تله Low-Float / High-FDV در لیستینگ صرافی‌ها', 'چرا اکثر ارزهای تازه‌لیست‌شده ماه‌ها می‌ریزند؟', 'پروژه‌ها با عرضه بسیار کم (۵٪–۱۰٪) و تبلیغات سنگین لیست می‌شوند تا قیمت بالا باز شود، اما به مرور که عرضه ۹۰٪ باقی‌مانده آزاد می‌شود، نمودار یک سرسره نزولی طولانی می‌سازد!'],
    ['پروژه‌های Points بدون سقف (Dilution Trap)', 'کی دیگر فارم کردن امتیاز نمی‌ارزد؟', 'اگر می‌بینید TVL یک پروژه امتیازدهی ناگهان به ۵ میلیارد دالر نهنگ‌ها رسیده و شما ۵۰ دالر گذاشته‌اید، سهم شما از پاداش تقریباً صفر خواهد بود — انرژی را روی پروژه‌های خلوت‌تر و باکیفیت‌تر بگذارید.'],
    ['دفترچه تصمیم ۱ صفحه‌ای (One-Page Thesis)', 'پادزهر خریدهای عجولانه', 'قبل از خرید هر آلت‌کوین ۵ خط بنویسید: (۱) مشکل چیست؟ (۲) چرا این پروژه از رقبایش بهتر است؟ (۳) تاریخ Unlock بعدی کی است؟ (۴) در چه قیمتی فرضیه‌ام باطل می‌شود؟ (۵) چند درصد از سبد را می‌گذارم؟']
  ];
  document.getElementById('ch9SecretsWrap').innerHTML = ch9Secrets.map(([t, s, body], i) => `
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
     4 Realistic DYOR & Airdrop Case Mockups
  ===================================================================== */
  const ch9Cases = [
    { who: 'پروژه لیست‌شده جدید', ch: 'تحلیل توکنومیکس', msg: '«فقط ۸٪ عرضه آزاد است، FDV برابر ۴ میلیارد دالر، و ۲ ماه دیگر ۱۲٪ به سرمایه‌گذاران Seed آزاد می‌شود!»', skip: true, exp: 'رد کنید! شوک تورمی +۱۵۰٪ عرضه در راه است و VCها در سود چندبرابری هستند.' },
    { who: 'توییت تبلیغاتی Claim', ch: 'لینک ایردراپ', msg: '«ایردراپ شما آماده است! سریع روی این لینک جدید کلیک کنید و کیف پول اصلی خود را وصل و Permit امضا کنید.»', skip: true, exp: 'فیشینگ قطعی روز Claim! هیچ پروژه معتبری از شما Permit نامحدود و عجله زمانی نمی‌خواهد.' },
    { who: 'پروتکل دیفای باسابقه', ch: 'بررسی DeFiLlama', msg: '«محصول فعال با رشد واقعی درآمد کارمزد، عرضه آزاد ۷۸٪، Audit معتبر، و بدون کلاستر نهنگ در Bubblemaps.»', skip: false, exp: 'فرصت باکیفیت برای بررسی عمیق و ورود پله‌ای روی نقطه مناسب چارت!' },
    { who: 'بازی کلیکی تلگرام', ch: 'ادعای سود بزرگ', msg: '«هر روز ۳ ساعت روی صفحه بزن و ۲۰ نفر را دعوت کن تا ۳ ماه دیگر احتمالاً توکن بگیری!»', skip: true, exp: 'بازده زمانی بسیار ضعیف! همان زمان را روی یادگیری تحلیل تکنیکال، دیفای یا تست‌نت‌های معتبر بگذارید.' }
  ];
  const c9CaseAns = {};
  document.getElementById('ch9CasesGrid').innerHTML = ch9Cases.map((s, i) => `
    <div class="phone-mock">
      <div class="phone-notch"></div>
      <div class="phone-header">
        <div class="phone-avatar"><svg class="icon icon-sm"><use href="#i-ch9-search"></use></svg></div>
        <div><div style="font-size:0.84rem;font-weight:800">${s.who}</div><div style="font-size:0.72rem;color:var(--text-muted)">${s.ch}</div></div>
      </div>
      <div class="chat-bubble">${s.msg}</div>
      <div style="display:flex;gap:8px;margin-top:auto">
        <button class="btn btn-rose btn-sm" style="flex:1" data-c9c="${i}" data-g="true">رد کن / تله</button>
        <button class="btn btn-emerald btn-sm" style="flex:1" data-c9c="${i}" data-g="false">فرصت سالم</button>
      </div>
      <div class="scam-fb" id="c9cfb-${i}"></div>
    </div>
  `).join('');
  view.querySelectorAll('[data-c9c]').forEach(btn => btn.addEventListener('click', () => {
    const i = Number(btn.dataset.c9c), ok = (btn.dataset.g === 'true') === ch9Cases[i].skip;
    c9CaseAns[i] = ok;
    const fb = document.getElementById(`c9cfb-${i}`);
    fb.className = `scam-fb show ${ok ? 'ok' : 'bad'}`;
    fb.textContent = (ok ? 'درست! ' : 'دقت بیشتر! ') + ch9Cases[i].exp;
    document.getElementById('ch9CaseScore').textContent = `امتیاز شما: ${_toFa(Object.values(c9CaseAns).filter(Boolean).length)} از ۴`;
  }));

  /* =====================================================================
     8 Practical Missions
  ===================================================================== */
  const ch9Missions = [
    ['c9m1', 'در نمودار توکنومیکس (درس ۹.۲)، مدل جامعه‌محور را با تله VC مقایسه کنید'],
    ['c9m2', 'در شبیه‌ساز Unlock (درس ۹.۳)، اثر آزادسازی ۱۰٪ روی عرضه فعلی ۱۵٪ را ببینید'],
    ['c9m3', 'یک ارز واقعی را در امتیازدهنده DYOR (درس ۹.۴) بررسی و نمره‌دهی کنید'],
    ['c9m4', 'در سایت cryptorank.io یا defillama.com/raises یک پروژه و قیمت ورود سرمایه‌گذارانش را ببینید'],
    ['c9m5', 'در tokenomist.ai تاریخ آزادسازی بزرگ بعدی یک آلت‌کوین معروف را پیدا کنید'],
    ['c9m6', 'در محاسبه‌گر ایردراپ (درس ۹.۷)، ارزش واقعی ساعتی یک کمپین را محاسبه کنید'],
    ['c9m7', 'یک کیف پول اختصاصی جداگانه فقط برای تست‌نت و ایردراپ (Burner) تعریف کنید'],
    ['c9m8', 'در آزمون جامع فصل نهم حداقل نمره ۸۰٪ (۷ از ۸) بگیرید']
  ];
  function renderCh9Missions() {
    document.getElementById('ch9MissionsList').innerHTML = ch9Missions.map(([id, title]) => `
      <div class="mission-row ${ch9DoneMissions.has(id) ? 'done' : ''}" data-c9mid="${id}">
        <div class="check-box"><svg class="icon icon-sm" style="width:14px;height:14px;stroke-width:3"><use href="#i-check"></use></svg></div>
        <div class="m-title" style="font-size:0.89rem;font-weight:700">${title}</div>
      </div>
    `).join('');
    view.querySelectorAll('[data-c9mid]').forEach(r => r.addEventListener('click', () => {
      const id = r.dataset.c9mid;
      if (ch9DoneMissions.has(id)) ch9DoneMissions.delete(id); else ch9DoneMissions.add(id);
      localStorage.setItem(CH9_KEYS.missions, JSON.stringify([...ch9DoneMissions]));
      renderCh9Missions();
    }));
    const pct = Math.round((ch9DoneMissions.size / ch9Missions.length) * 100);
    document.getElementById('ch9MissionPct').textContent = _toFa(pct) + '٪';
    document.getElementById('ch9MissionBar').style.width = pct + '%';
    document.getElementById('ch9MissionBanner').classList.toggle('show', pct === 100);
  }
  document.getElementById('ch9GoQuizBtn').addEventListener('click', () => setCh9Lesson(9));
  renderCh9Missions();

  /* =====================================================================
     Comprehensive 8-Question Quiz
  ===================================================================== */
  const ch9QuizData = [
    ['اگر فقط ۱۵٪ عرضه یک توکن در بازار باشد و ۱۵٪ دیگر آزاد شود، عرضه موجود در بازار چند درصد رشد می‌کند؟', ['۱۵٪', '۱۰۰٪ (دو برابر می‌شود!)', '۳۰٪', 'صفر درصد'], 1, 'افزودن ۱۵ به ۱۵ یعنی عرضه در گردش یک‌شبه دو برابر (+۱۰۰٪ تورم لحظه‌ای) می‌شود!'],
    ['معنی اصلی «Soft Rug» چیست؟', ['هک شدن کیف پول سرد', 'فروش آرام و تدریجی توکن‌ها توسط تیم و رها کردن پروژه', 'سقوط بیت‌کوین', 'خطای اینترنت'], 1, 'در Soft Rug هیچ باگ کدی لازم نیست؛ تیم فقط با فروش عرضه و بی‌توجهی به نقشه راه سرمایه کاربران را خالی می‌کند.'],
    ['چرا در شکار ایردراپ باید از قوانین ضد-سیبیل (Anti-Sybil) پیروی کرد؟', ['چون کارمزد کم می‌شود', 'برای اینکه پروژه کیف پول شما را به‌عنوان ربات تکراری حذف نکند', 'برای گرفتن تیک آبی', 'برای افزایش سرعت'], 1, 'پروژه‌ها کیف پول‌هایی را که از یک مبدا شارژ شده و رفتار کپی‌شده دارند از لیست پاداش حذف می‌کنند.'],
    ['خطرناک‌ترین زمان برای افتادن در دام فیشینگ ایردراپ کدام روز است؟', ['یک سال بعد', 'روز اعلام و Claim ایردراپ (لینک‌های جعلی در Google Ads و X)', 'روز ساخت کیف پول سرد', 'روز تعطیل'], 1, 'کلاهبرداران دقیقاً از عجله و هیجان روز Claim برای خالی کردن کیف پول‌ها سوءاستفاده می‌کنند.'],
    ['برای محافظت از سرمایه اصلی هنگام تست یک پروژه جدید یا ایردراپ چه باید کرد؟', ['وصل کردن کیف پول گاوصندوق', 'استفاده از کیف پول خط مقدم (Burner) کاملاً جدا با ۱۲ کلمه مستقل', 'دادن کلید خصوصی به ربات', 'خرید با اهرم ۲۰x'], 1, 'حتی اگر سایت کاملاً مخرب باشد، سرمایه اصلی شما در گاوصندوق کاملاً محفوظ می‌ماند.'],
    ['در بررسی یک پروژه جدید در DeFiLlama و CryptoRank، مقایسه قیمت فعلی با قیمت خرید VCها چه کمکی می‌کند؟', ['هیچ کمکی', 'نشان می‌دهد سرمایه‌گذاران اولیه الان چقدر در سود هستند و چقدر انگیزه فروش هنگام Unlock دارند', 'رنگ سایت را نشان می‌دهد', 'کارمزد TRC20 را کم می‌کند'], 1, 'اگر VC روی $0.02 خریده و شما روی $2 می‌خرید، یعنی آن‌ها ۱۰۰ برابر در سود هستند!'],
    ['مهم‌ترین عیب تکیه بر بازی‌های کلیکی تلگرامی (Tap-to-Earn) چیست؟', ['رایگان بودنشان', 'اتلاف صدها ساعت وقت در برابر پاداش بسیار رقیق و کوچک + تبلیغات مخرب', 'نداشتن دکمه', 'نبود ایموجی'], 1, 'سرمایه‌گذاری زمان روی مهارت‌های واقعی یا پروژه‌های تست‌نت/مین‌نت معتبر بازده خیلی بالاتری دارد.'],
    ['کدام معیار واقعی‌تر نشان می‌دهد یک پروژه کریپتو تقاضای سالم دارد؟', ['۵۰ هزار ربات در تلگرام', 'محصول واقعی + کاربر فعال + درآمد کارمزد واقعی + توکنومیکس شفاف', 'تعداد استیکرهای کانال', 'وعده ۱۰ برابر شدن تا فردا'], 1, 'داده واقعی استفاده و اقتصاد شفاف تنها معیار قابل اعتماد در تحقیق حرفه‌ای است.']
  ];
  let c9QAns = {}, c9QGraded = false;
  function renderCh9Quiz() {
    document.getElementById('ch9QuizWrap').innerHTML = ch9QuizData.map(([q, opts, ans, exp], qi) => `
      <div class="quiz-card">
        <div style="font-weight:800;font-size:0.93rem"><span class="chip chip-amber" style="margin-left:8px">${_toFa(qi + 1)}</span>${q}</div>
        <div class="quiz-opts">
          ${opts.map((o, oi) => {
            let c = 'quiz-opt';
            if (!c9QGraded && c9QAns[qi] === oi) c += ' selected';
            if (c9QGraded && oi === ans) c += ' correct';
            else if (c9QGraded && c9QAns[qi] === oi && oi !== ans) c += ' wrong';
            return `<button class="${c}" data-c9qi="${qi}" data-c9oi="${oi}" ${c9QGraded ? 'disabled' : ''}>${o}</button>`;
          }).join('')}
        </div>
        <div class="quiz-exp ${c9QGraded ? 'show' : ''}"><strong>توضیح:</strong> ${exp}</div>
      </div>
    `).join('');
    view.querySelectorAll('.quiz-opt').forEach(b => b.addEventListener('click', () => {
      if (c9QGraded) return;
      c9QAns[Number(b.dataset.c9qi)] = Number(b.dataset.c9oi);
      renderCh9Quiz();
    }));
  }
  document.getElementById('ch9GradeQuiz').addEventListener('click', () => {
    if (Object.keys(c9QAns).length < ch9QuizData.length) return _toast('لطفاً به همه ۸ سوال پاسخ دهید');
    c9QGraded = true; renderCh9Quiz();
    const correct = ch9QuizData.filter((q, i) => c9QAns[i] === q[2]).length;
    const pct = Math.round((correct / ch9QuizData.length) * 100);
    const prev = Number(localStorage.getItem(CH9_KEYS.quizBest) || 0);
    if (pct > prev) localStorage.setItem(CH9_KEYS.quizBest, String(pct));
    if (pct >= 80) {
      ch9DoneMissions.add('c9m8');
      localStorage.setItem(CH9_KEYS.missions, JSON.stringify([...ch9DoneMissions]));
      renderCh9Missions();
    }
    document.getElementById('ch9QuizBanner').classList.add('show');
    document.getElementById('ch9QuizTitle').textContent = pct >= 80 ? 'عالی! فصل نهم را با دیدگاه یک محقق حرفه‌ای قبول شدید' : 'توضیحات را مرور کنید و دوباره امتحان دهید';
    document.getElementById('ch9QuizDesc').textContent = `${_toFa(correct)} پاسخ درست از ${_toFa(ch9QuizData.length)} سوال.`;
    document.getElementById('ch9QuizPct').textContent = _toFa(pct) + '٪';
    document.getElementById('ch9QuizPct').style.color = pct >= 80 ? 'var(--emerald)' : 'var(--amber)';
  });
  document.getElementById('ch9ResetQuiz').addEventListener('click', () => {
    c9QAns = {}; c9QGraded = false;
    document.getElementById('ch9QuizBanner').classList.remove('show');
    renderCh9Quiz();
  });
  renderCh9Quiz();

  // Init
  renderCh9Tabs();
  renderCh9Footers();
  updateCh9Progress();
})();