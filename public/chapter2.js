/* =====================================================================
   Dari Crypto Academy — Chapter 2: Wallets, Private Keys & Deep Security
   Modular workspace (10 deep lessons, 4 interactive labs, 4 scam mockups,
   7 insider tricks, 8 practical missions, 8-question scenario exam)
   Zero emojis — crisp inline SVG vector icons & illustrations only.
===================================================================== */
(function () {
  'use strict';

  const CH2_KEYS = {
    lessons: 'crypto_v2_ch2_lessons',
    missions: 'crypto_v2_ch2_missions',
    quizBest: 'crypto_v2_ch2_quiz_best'
  };

  // Inject Chapter 2 scoped styles & extra SVG icons (matching light & dark mode seamlessly)
  const extraStyle = document.createElement('style');
  extraStyle.textContent = `
    .ch2-table-wrap {
      overflow-x: auto;
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      background: var(--bg-surface);
      margin-bottom: 18px;
    }
    .ch2-table {
      width: 100%;
      border-collapse: collapse;
      min-width: 640px;
      font-size: 0.86rem;
    }
    .ch2-table th, .ch2-table td {
      padding: 13px 15px;
      text-align: right;
      border-bottom: 1px solid var(--border);
      vertical-align: top;
    }
    .ch2-table thead th {
      background: var(--bg-subtle);
      font-weight: 800;
      font-size: 0.8rem;
      color: var(--text-muted);
    }
    .ch2-table tbody tr:last-child td { border-bottom: none; }
    .ch2-step-list { display: flex; flex-direction: column; gap: 12px; }
    .ch2-step-card {
      display: flex;
      gap: 14px;
      align-items: flex-start;
      background: var(--bg-subtle);
      border: 1px solid var(--border);
      border-radius: var(--radius-md);
      padding: 16px 18px;
    }
    .ch2-step-num {
      width: 34px;
      height: 34px;
      border-radius: 10px;
      background: var(--blue-soft);
      color: var(--blue);
      font-weight: 900;
      display: grid;
      place-items: center;
      flex-shrink: 0;
      font-size: 0.9rem;
    }
    .ch2-step-card h4 { font-size: 0.96rem; font-weight: 800; margin-bottom: 4px; }
    .ch2-step-card p { font-size: 0.86rem; color: var(--text-secondary); line-height: 1.72; }
    .ch2-pill-btn {
      padding: 9px 14px;
      border-radius: 10px;
      border: 1px solid var(--border-strong);
      background: var(--bg-surface);
      color: var(--text-primary);
      font-family: var(--font-mono);
      font-size: 0.82rem;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.16s ease;
    }
    .ch2-pill-btn:hover:not(:disabled) {
      border-color: var(--blue);
      background: var(--blue-soft);
      color: var(--blue);
    }
    .ch2-pill-btn:disabled { opacity: 0.35; cursor: default; }
    .ch2-pill-btn.wrong {
      border-color: var(--rose);
      background: var(--rose-soft);
      color: var(--rose);
    }
    .ch2-slots {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 8px;
      margin: 12px 0 16px;
    }
    .ch2-slot {
      min-height: 38px;
      padding: 7px 10px;
      border-radius: 9px;
      border: 1.5px dashed var(--border-strong);
      background: var(--bg-surface);
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-family: var(--font-mono);
      font-size: 0.78rem;
      direction: ltr;
    }
    .ch2-slot.filled {
      border-style: solid;
      border-color: var(--emerald-border);
      background: var(--emerald-soft);
      color: var(--emerald);
      font-weight: 700;
    }
    .ch2-toggle-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 13px 15px;
      background: var(--bg-surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      cursor: pointer;
      transition: all 0.16s ease;
    }
    .ch2-toggle-row:hover { border-color: var(--blue-border); }
    .ch2-toggle-row.active-good { background: var(--emerald-soft); border-color: var(--emerald-border); }
    .ch2-toggle-row.active-bad { background: var(--rose-soft); border-color: var(--rose-border); }
    .ch2-risk-chip {
      font-size: 0.74rem;
      font-weight: 800;
      padding: 3px 9px;
      border-radius: 999px;
      white-space: nowrap;
    }
    .ch2-split-bar {
      display: flex;
      height: 18px;
      border-radius: 99px;
      overflow: hidden;
      margin: 12px 0;
      border: 1px solid var(--border);
    }
    .ch2-approval-card {
      background: var(--bg-surface);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      flex-wrap: wrap;
      margin-bottom: 10px;
    }
    .ch2-approval-card.danger { border-color: var(--rose-border); background: var(--rose-soft); }
    .ch2-approval-card.revoked { border-color: var(--emerald-border); background: var(--emerald-soft); opacity: 0.86; }
    .ch2-detail-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 14px;
      margin-top: 14px;
    }
    .ch2-rich-card {
      background: var(--bg-subtle);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      padding: 20px;
      line-height: 1.78;
    }
    .ch2-rich-card h4 { font-size: 0.96rem; font-weight: 800; margin-bottom: 6px; }
    .ch2-rich-card ul { padding-right: 18px; color: var(--text-secondary); font-size: 0.86rem; }
    .ch2-rich-card li { margin-bottom: 6px; }
    .ch2-score-circle {
      width: 96px;
      height: 96px;
      border-radius: 50%;
      display: grid;
      place-items: center;
      font-size: 1.6rem;
      font-weight: 900;
      border: 6px solid var(--emerald);
      margin: 0 auto 12px;
      background: var(--bg-surface);
    }
    @media (max-width: 720px) {
      .ch2-slots { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .ch2-detail-grid { grid-template-columns: 1fr; }
    }
  `;
  document.head.appendChild(extraStyle);

  // Add extra crisp SVG symbols used in Chapter 2
  const extraSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  extraSvg.setAttribute('style', 'display:none');
  extraSvg.innerHTML = `
    <symbol id="i-ch2-phone" viewBox="0 0 24 24"><rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/></symbol>
    <symbol id="i-ch2-harddrive" viewBox="0 0 24 24"><line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" x2="6.01" y1="16" y2="16"/><line x1="10" x2="10.01" y1="16" y2="16"/></symbol>
    <symbol id="i-ch2-wifi-off" viewBox="0 0 24 24"><path d="M12 20h.01"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/><path d="M5 12.859a10 10 0 0 1 5.17-2.69"/><path d="M19 12.859a10 10 0 0 0-2.007-1.523"/><path d="M2 8.82a15 15 0 0 1 4.177-2.643"/><path d="M22 8.82a15 15 0 0 0-11.288-3.764"/><path d="m2 2 20 20"/></symbol>
    <symbol id="i-ch2-file" viewBox="0 0 24 24"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></symbol>
    <symbol id="i-ch2-trash" viewBox="0 0 24 24"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></symbol>
  `;
  document.body.prepend(extraSvg);

  const ch2Lessons = [
    { title: 'معماری واقعی کیف پول', icon: 'i-wallet' },
    { title: 'گرم در برابر سرد + پیشنهادگر', icon: 'i-ch2-harddrive' },
    { title: 'ساخت امن قدم‌به‌قدم', icon: 'i-ch2-phone' },
    { title: 'بکاپ نظامی و کلمه ۲۵ام', icon: 'i-lock' },
    { title: 'استراتژی ۳ کیف پول', icon: 'i-layers' },
    { title: 'مجوزها و Revoke', icon: 'i-shield-alert' },
    { title: '۷ راز امنیتی پیشرفته', icon: 'i-sparkles' },
    { title: 'تشخیص تله‌های کیف پول', icon: 'i-alert' },
    { title: '۸ مأموریت عملی', icon: 'i-target' },
    { title: 'آزمون جامع فصل ۲', icon: 'i-award' }
  ];

  let ch2Current = 0;
  let ch2DoneLessons = new Set(JSON.parse(localStorage.getItem(CH2_KEYS.lessons) || '[]'));
  let ch2DoneMissions = new Set(JSON.parse(localStorage.getItem(CH2_KEYS.missions) || '[]'));

  // Build Chapter 2 View Container dynamically inside .content-pad
  const contentPad = document.querySelector('.content-pad');
  const view = document.createElement('section');
  view.className = 'view';
  view.id = 'viewChapter2';

  view.innerHTML = `
    <div class="chapter-header-card">
      <div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <span class="chip chip-emerald">فصل ۲ از ۱۰ • نسخه جامع و عمیق</span>
          <span class="chip chip-blue" id="ch2StatusBadge">امنیت سرمایه</span>
        </div>
        <h1>کیف پول‌ها (Wallets)، کلید خصوصی و امنیت پیشرفته</h1>
      </div>
      <div style="min-width:210px">
        <div style="display:flex;justify-content:space-between;font-size:0.8rem;font-weight:700;margin-bottom:6px">
          <span>پیشرفت فصل دوم</span>
          <span id="ch2ProgressText">۰٪</span>
        </div>
        <div class="bar-track"><div class="bar-fill" id="ch2ProgressBar" style="width:0%"></div></div>
      </div>
    </div>

    <div class="lesson-tabs-strip" id="ch2TabsStrip"></div>

    <!-- ============================================================
         LESSON 2.1: Real Wallet Architecture (Coins live on-chain!)
    ============================================================ -->
    <div class="lesson-panel active" data-ch2-panel="0">
      <div class="lesson-head">
        <span class="chip chip-blue">درس ۱ از ۱۰ • درک عمیق</span>
        <h2>معماری واقعی کیف پول: پول شما اصلاً داخل گوشی نیست!</h2>
        <p>اگر فقط همین یک حقیقت را کاملاً درک کنید، از ۹۰٪ استرس‌ها و اشتباه‌های مرگبار در کریپتو نجات پیدا می‌کنید. کیف پول کریپتو برعکس کیف پول جیبی شما، <strong>محل نگهداری پول نیست</strong> — بلکه فقط «کلید و پنجره نمایش» دارایی روی بلاکچین است.</p>
      </div>

      <div class="illustration-box">
        <svg viewBox="0 0 760 190" fill="none" xmlns="http://www.w3.org/2000/svg">
          <!-- Blockchain Vault Cloud -->
          <rect x="24" y="28" width="235" height="130" rx="22" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5"/>
          <rect x="46" y="48" width="44" height="36" rx="10" fill="#2563eb"/>
          <path d="M58 66h20M68 56v20" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
          <text x="145" y="64" text-anchor="middle" font-family="Vazirmatn" font-size="14" font-weight="900" fill="#1e3a8a">بلاکچین (خزانه اصلی)</text>
          <text x="142" y="88" text-anchor="middle" font-family="Vazirmatn" font-size="11.5" fill="#334155">ارزهای شما اینجاست — همیشه!</text>
          <rect x="48" y="106" width="186" height="32" rx="10" fill="#dbeafe"/>
          <text x="141" y="126" text-anchor="middle" font-family="JetBrains Mono" font-size="11" font-weight="700" fill="#1d4ed8">0x8aF...32c  |  1,250 USDT</text>

          <!-- Key Bridge -->
          <path d="M259 93H346" stroke="#059669" stroke-width="3.5" stroke-dasharray="6 5"/>
          <rect x="346" y="54" width="128" height="78" rx="18" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
          <circle cx="386" cy="93" r="14" fill="#d97706"/>
          <circle cx="386" cy="93" r="4.5" fill="#fff"/>
          <path d="M400 93h36M424 93v9M414 93v6" stroke="#d97706" stroke-width="3.5" stroke-linecap="round"/>
          <text x="410" y="156" text-anchor="middle" font-family="Vazirmatn" font-size="12" font-weight="800" fill="#b45309">۱۲/۲۴ کلمه (کلید)</text>
          <path d="M474 93H554" stroke="#059669" stroke-width="3.5" stroke-dasharray="6 5"/>

          <!-- Wallet Apps -->
          <rect x="554" y="20" width="184" height="44" rx="12" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
          <text x="646" y="47" text-anchor="middle" font-family="Vazirmatn" font-size="12" font-weight="800" fill="#065f46">Trust Wallet (گوشی ۱)</text>

          <rect x="554" y="72" width="184" height="44" rx="12" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
          <text x="646" y="99" text-anchor="middle" font-family="Vazirmatn" font-size="12" font-weight="800" fill="#3730a3">MetaMask (کمپیوتر)</text>

          <rect x="554" y="124" width="184" height="44" rx="12" fill="#f8fafc" stroke="#64748b" stroke-width="2"/>
          <text x="646" y="151" text-anchor="middle" font-family="Vazirmatn" font-size="12" font-weight="800" fill="#334155">Rabby / Ledger (جدید)</text>
        </svg>
        <div style="font-size:0.83rem;color:var(--text-muted);margin-top:8px;text-align:center">
          اگر گوشی شما بشکند، دزدیده شود یا اپلیکیشن را حذف کنید، پولتان هیچ آسیبی نمی‌بیند! کافی است همان ۱۲/۲۴ کلمه را در یک اپلیکیشن معتبر دیگر وارد کنید.
        </div>
      </div>

      <h3 style="font-size:1.08rem;font-weight:800;margin-bottom:12px">۴ نوع اصلی کیف پول در دنیای کریپتو (مقایسه کامل):</h3>
      <div class="ch2-table-wrap">
        <table class="ch2-table">
          <thead>
            <tr>
              <th>نوع کیف پول</th>
              <th>کلید خصوصی دست کیست؟</th>
              <th>مثال‌های مشهور</th>
              <th>مزیت اصلی</th>
              <th>ریسک مهم</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>امانی (Custodial)</strong></td>
              <td>دست صرافی یا شرکت</td>
              <td>Binance، Bybit، KuCoin، OKX</td>
              <td>راحت برای شروع، خرید و فروش و بازیابی با ایمیل</td>
              <td class="text-bad">امکان مسدودی حساب، تحریم یا ورشکستگی صرافی</td>
            </tr>
            <tr>
              <td><strong>غیرامانی گرم (Hot Wallet)</strong></td>
              <td>۱۰۰٪ دست شما (روی گوشی/مرورگر)</td>
              <td>Trust Wallet، MetaMask، Rabby، Phantom</td>
              <td>رایگان، سریع، کنترل کامل بدون اجازه هیچ نهاد</td>
              <td class="text-bad">اگر گوشی ویروسی شود یا روی لینک مخرب امضا بزنید، هک می‌شود</td>
            </tr>
            <tr>
              <td><strong>سخت‌افزاری سرد (Cold Wallet)</strong></td>
              <td>۱۰۰٪ دست شما (آفلاین روی چیپ)</td>
              <td>Ledger، Trezor، Keystone، Tangem</td>
              <td>کلید خصوصی هیچ‌وقت اینترنت را نمی‌بیند — بالاترین امنیت</td>
              <td>نیاز به خرید فیزیکی و نگهداری دقیق کلمات بازیابی</td>
            </tr>
            <tr>
              <td><strong>چندامضایی (Multisig)</strong></td>
              <td>بین ۲ یا چند کلید تقسیم می‌شود</td>
              <td>Safe (Gnosis Safe)</td>
              <td>حتی اگر یک کلید دزدیده شود، دزد بدون کلید دوم پول نمی‌برد</td>
              <td>کمی پیچیده‌تر و مناسب مبالغ بالا یا شرکت‌ها</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="ch2-detail-grid">
        <div class="ch2-rich-card">
          <h4>یک مثال بسیار ساده برای فهم بهتر:</h4>
          <p style="font-size:0.86rem;color:var(--text-secondary)">
            فرض کنید حساب جیمیل شما روی سه دستگاه باز است: گوشی، لپ‌تاپ و تبلت. اگر گوشی‌تان در آب بیفتد، آیا ایمیل‌هایتان پاک می‌شود؟ <strong>نه!</strong> ایمیل‌ها روی سرور هستند. در کریپتو هم ارزها روی <strong>بلاکچین</strong> هستند؛ اپلیکیشن کیف پول فقط مثل مرورگری است که با ۱۲/۲۴ کلمه قفل آن را باز می‌کند.
          </p>
        </div>
        <div class="ch2-rich-card">
          <h4>چرا برای کاربران افغان این درک دو برابر مهم است؟</h4>
          <ul>
            <li>بسیاری از صرافی‌های بزرگ به دلیل سیاست‌های جهانی ممکن است ناگهان حساب یا برداشت کاربران را محدود یا نیازمند احراز هویت پیچیده کنند.</li>
            <li>در کیف پول غیرامانی، <strong>هیچ کس</strong> نمی‌تواند روی حساب شما دکمه Freeze بزند (البته درباره استیبل‌کوین‌هایی مثل USDT نکته مهم پایین را بخوانید).</li>
            <li>وقتی خودتان کلید را دارید، مسئولیت امنیت هم ۱۰۰٪ با خودتان است — نه «پشتیبانی» وجود دارد نه دکمه «فراموشی رمز عبور»!</li>
          </ul>
        </div>
      </div>

      <div class="callout amber">
        <svg class="icon" style="color:var(--amber);margin-top:2px"><use href="#i-alert"></use></svg>
        <div>
          <h4>نکته پیشرفته‌ای که کمتر کسی می‌گوید (درباره USDT روی کیف پول شخصی)</h4>
          <p>ارزهایی مثل بیت‌کوین (<span class="ltr mono">BTC</span>) و اتریوم (<span class="ltr mono">ETH</span>) کاملاً غیرمتمرکز و غیرقابل فریز هستند. اما شرکت صادرکننده <span class="ltr mono">USDT</span> (Tether) در قرارداد هوشمند خود قابلیت مسدودسازی آدرس‌های مشکوک به پولشویی یا هک را دارد؛ بنابراین هرگز پول خود را از منابع مشکوک یا ناشناس قبول نکنید!</p>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 2.2: Hot vs Cold + Smart Wallet Architecture Wizard
    ============================================================ -->
    <div class="lesson-panel" data-ch2-panel="1">
      <div class="lesson-head">
        <span class="chip chip-emerald">درس ۲ از ۱۰ • آزمایشگاه زنده #۱</span>
        <h2>کیف پول گرم در برابر سرد + طراح هوشمند خزانه شخصی شما</h2>
        <p>همه نباید یک مدل کیف پول داشته باشند! کسی که ۱۰۰ دالر دارد با کسی که ۲۰ هزار دالر پس‌انداز دارد نباید یک تصمیم بگیرد. شرایط خودتان را انتخاب کنید تا دقیقاً نشان دهیم پولتان را چطور تقسیم و محافظت کنید.</p>
      </div>

      <div class="grid-2" style="margin-bottom:20px">
        <div class="ch2-rich-card">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">
            <span class="kpi-icon amber" style="width:40px;height:40px"><svg class="icon icon-sm"><use href="#i-zap"></use></svg></span>
            <div>
              <h4 style="margin:0">کیف پول گرم (<span class="ltr mono">Hot Wallet</span>)</h4>
              <span style="font-size:0.76rem;color:var(--text-muted)">متصل به اینترنت — مثل کیف پول جیب شما</span>
            </div>
          </div>
          <ul>
            <li>همیشه آنلاین است؛ مناسب برای پرداخت‌های سریع، سواپ، دیفای و ایردراپ.</li>
            <li>رایگان است و روی گوشی یا مرورگر در ۲ دقیقه ساخته می‌شود.</li>
            <li><strong>بهترین گزینه‌ها:</strong> Rabby (برای دسکتاپ و امنیت تراکنش)، MetaMask، Trust Wallet (مالتی‌چین ساده)، Phantom (برای Solana).</li>
            <li><strong>قانون حرفه‌ای:</strong> هرگز بیشتر از مقدار «هزینه و معامله روزمره» در کیف پول گرم نگذارید.</li>
          </ul>
        </div>
        <div class="ch2-rich-card">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">
            <span class="kpi-icon blue" style="width:40px;height:40px"><svg class="icon icon-sm"><use href="#i-ch2-harddrive"></use></svg></span>
            <div>
              <h4 style="margin:0">کیف پول سرد (<span class="ltr mono">Cold Wallet</span>)</h4>
              <span style="font-size:0.76rem;color:var(--text-muted)">آفلاین و ایزوله — مثل گاوصندوق خانه</span>
            </div>
          </div>
          <ul>
            <li>کلید خصوصی در یک چیپ جداگانه بدون اینترنت تولید و ذخیره می‌شود.</li>
            <li>برای ارسال پول باید دکمه فیزیکی دستگاه را با دستتان فشار دهید؛ یعنی هکر از آن سر دنیا هیچ کاری نمی‌تواند بکند.</li>
            <li><strong>بهترین گزینه‌ها:</strong> Trezor Safe 3/5، Ledger Flex/Nano S Plus، Keystone (کاملاً Air-Gapped با QR)، Tangem.</li>
            <li><strong>راهکار ارزان برای افغانستان:</strong> اگر دسترسی به دستگاه سخت‌افزاری ندارید، می‌توانید با یک گوشی ساده دوم که سیم‌کارت و وای‌فای ندارد یک خزانه شبه‌سرد بسازید (جزئیات در درس ۲.۷).</li>
          </ul>
        </div>
      </div>

      <!-- Interactive Lab #1: Smart Wallet Architecture Wizard -->
      <div class="sub-card" style="background:var(--bg-surface)">
        <h3 style="margin-bottom:6px">پیشنهاددهنده هوشمند ساختار کیف پول شما</h3>
        <p style="font-size:0.84rem;color:var(--text-muted);margin-bottom:16px">۳ گزینه زیر را انتخاب کنید تا نقشه امن و واقعی تقسیم سرمایه برایتان ساخته شود:</p>

        <div class="grid-3" style="margin-bottom:18px">
          <div class="field">
            <label for="ch2Capital">مقدار تقریبی سرمایه کریپتو</label>
            <select id="ch2Capital" class="input">
              <option value="small">زیر ۵۰۰ دالر (شروع و یادگیری)</option>
              <option value="mid" selected>۵۰۰ تا ۳,۰۰۰ دالر (در حال رشد)</option>
              <option value="large">بیشتر از ۳,۰۰۰ دالر (سرمایه جدی)</option>
            </select>
          </div>
          <div class="field">
            <label for="ch2Style">هدف اصلی شما</label>
            <select id="ch2Style" class="input">
              <option value="hold">نگهداری بلندمدت (HODL / پس‌انداز)</option>
              <option value="active" selected>ترکیبی (پس‌انداز + ترید و استفاده)</option>
              <option value="defi">فعال در دیفای، ایردراپ و تست سایت‌ها</option>
            </select>
          </div>
          <div class="field">
            <label for="ch2Device">امکانات سخت‌افزاری شما</label>
            <select id="ch2Device" class="input">
              <option value="one" selected>فقط یک گوشی هوشمند</option>
              <option value="two">یک گوشی اصلی + یک گوشی قدیمی دوم</option>
              <option value="hw">توانایی خرید هاردویرولت (Trezor / Ledger)</option>
            </select>
          </div>
        </div>

        <div id="ch2WizardOutput" class="ch2-rich-card" style="background:var(--bg-subtle)"></div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 2.3: Step-by-Step Wallet Setup + Seed Verification Lab
    ============================================================ -->
    <div class="lesson-panel" data-ch2-panel="2">
      <div class="lesson-head">
        <span class="chip chip-blue">درس ۳ از ۱۰ • آزمایشگاه زنده #۲</span>
        <h2>آموزش قدم‌به‌قدم ساخت امن کیف پول + تمرین واقعی ترتیب ۱۲ کلمه</h2>
        <p>بیش از نصف افرادی که در اولین هفته سرمایه‌شان را از دست می‌دهند، دقیقاً در مرحله «دانلود یا بکاپ اولیه» اشتباه کرده‌اند. این ۶ قدم را دقیق اجرا کنید و بعد در تمرین پایین ترتیب کلمات را مثل یک کیف پول واقعی تایید نمایید.</p>
      </div>

      <div class="ch2-step-list" style="margin-bottom:22px">
        <div class="ch2-step-card">
          <span class="ch2-step-num">۱</span>
          <div>
            <h4>دانلود فقط از منبع رسمی (مرگبارترین تله در افغانستان!)</h4>
            <p>هرگز فایل <span class="ltr mono">APK</span> کیف پول را از کانال تلگرام، واتس‌اپ یا دوستتان نگیرید! اپلیکیشن‌های دستکاری‌شده ظاهر ۱۰۰٪ مشابه دارند اما ۱۲ کلمه شما را همان لحظه به سرور هکر می‌فرستند. فقط از Google Play / App Store رسمی یا لینک داخل سایت اصلی (مثلاً <span class="ltr mono">trustwallet.com</span> یا <span class="ltr mono">metamask.io</span> یا <span class="ltr mono">rabby.io</span>) دانلود کنید و تعداد دانلودها و نام سازنده را چک کنید.</p>
          </div>
        </div>
        <div class="ch2-step-card">
          <span class="ch2-step-num">۲</span>
          <div>
            <h4>قطع اینترنت هنگام نوشتن ۱۲/۲۴ کلمه (یک عادت طلایی)</h4>
            <p>وقتی اپلیکیشن روی صفحه کلمات بازیابی می‌رسد، قبل از زدن دکمه «نمایش کلمات»، اینترنت گوشی را موقتاً خاموش کنید (حالت هواپیما). مطمئن شوید کسی پشت سرتان نیست و کمره‌ یا اسکرین‌رکوردر فعال نیست. این عادت ساده ریسک افشای لحظه‌ای را شدیداً کم می‌کند.</p>
          </div>
        </div>
        <div class="ch2-step-card">
          <span class="ch2-step-num">۳</span>
          <div>
            <h4>نوشتن دقیق روی کاغذ با شماره‌گذاری (املای انگلیسی ۱۰۰٪ دقیق)</h4>
            <p>کلمات را <strong>با ترتیب شماره ۱ تا ۱۲</strong> (یا ۲۴) بنویسید. حتی اگر یک حرف اشتباه باشد (مثلاً <span class="ltr mono">angel</span> به جای <span class="ltr mono">angle</span>)، کیف پول بازیابی نمی‌شود! همه کلمات BIP-39 به حروف کوچک انگلیسی هستند.</p>
          </div>
        </div>
        <div class="ch2-step-card">
          <span class="ch2-step-num">۴</span>
          <div>
            <h4>چطور یک ۱۲ کلمه همزمان بیت‌کوین، اتریوم، ترون و سولانا دارد؟</h4>
            <p>این کلمات از یک الگوریتم استاندارد جهانی (<span class="ltr mono">BIP-39 / BIP-44</span>) استفاده می‌کنند؛ یعنی از همان یک عبارت ۱۲ کلمه‌ای، کلید خصوصی جداگانه برای هر شبکه ساخته می‌شود (با مفهومی به نام <span class="ltr mono">Derivation Path</span>). پس لازم نیست برای هر ارز یک کاغذ جدا نگه دارید.</p>
          </div>
        </div>
        <div class="ch2-step-card">
          <span class="ch2-step-num">۵</span>
          <div>
            <h4>فعال‌سازی رمز عبور و قفل بیومتریک (ولی بدانید فرقش چیست!)</h4>
            <p>پین‌کد ۶ رقمی یا اثر انگشت اپلیکیشن، فقط از گوشی شما در برابر کسی که گوشی را قرض می‌گیرد محافظت می‌کند. اگر کسی ۱۲ کلمه را داشته باشد، حتی بدون پین‌کد گوشی شما تمام پولتان را از گوشی خودش برمی‌دارد!</p>
          </div>
        </div>
        <div class="ch2-step-card">
          <span class="ch2-step-num">۶</span>
          <div>
            <h4>قانون حرفه‌ای‌ها: تست بازیابی قبل از واریز مبلغ بزرگ</h4>
            <p>یک بار که کیف پول را ساختید، قبل از اینکه ۵۰۰ یا ۵۰۰۰ دالر بریزید، فقط ۵ دالر بریزید. بعد یک بار اپلیکیشن را پاک کنید و با کلماتی که روی کاغذ نوشته‌اید بازیابی نمایید. وقتی موجودی ۵ دلاری دوباره ظاهر شد، یعنی کاغذ شما ۱۰۰٪ سالم و بی‌غلط است!</p>
          </div>
        </div>
      </div>

      <!-- Interactive Lab #2: Seed Verification Order Drill -->
      <div class="sub-card" style="background:var(--bg-surface)">
        <div class="lab-bar">
          <div>
            <h3 style="margin:0">آزمایشگاه تایید عبارت بازیابی (مثل Trust Wallet و MetaMask)</h3>
            <p style="font-size:0.82rem;color:var(--text-muted)">اول ۱۲ کلمه را به خاطر بسپارید یا یادداشت کنید، بعد «پنهان کردن و شروع تست» را بزنید و کلمات را به ترتیب درست بچینید.</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn btn-secondary btn-sm" id="ch2DrillNew"><svg class="icon icon-sm"><use href="#i-refresh"></use></svg>عبارت جدید</button>
            <button class="btn btn-primary btn-sm" id="ch2DrillStart"><svg class="icon icon-sm"><use href="#i-eye-off"></use></svg>پنهان کردن و شروع تست</button>
          </div>
        </div>

        <div id="ch2DrillShowArea">
          <div style="font-size:0.8rem;font-weight:700;color:var(--amber);margin-bottom:6px">مرحله ۱ — این ۱۲ کلمه آزمایشی را با ترتیب شماره یادداشت کنید:</div>
          <div class="seed-grid" id="ch2DrillSeedView"></div>
        </div>

        <div id="ch2DrillTestArea" style="display:none">
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.82rem;flex-wrap:wrap;gap:8px">
            <strong>مرحله ۲ — روی کلمات پایین به ترتیب شماره ۱ تا ۱۲ کلیک کنید:</strong>
            <span class="chip chip-rose" id="ch2DrillMistakes">اشتباهات: ۰</span>
          </div>
          <div class="ch2-slots" id="ch2DrillSlots"></div>
          <div style="display:flex;flex-wrap:wrap;gap:8px" id="ch2DrillPool"></div>
          <div id="ch2DrillResult" style="margin-top:14px"></div>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 2.4: Military-Grade Backup + 25th Word + Stress Test
    ============================================================ -->
    <div class="lesson-panel" data-ch2-panel="3">
      <div class="lesson-head">
        <span class="chip chip-amber">درس ۴ از ۱۰ • آزمایشگاه زنده #۳</span>
        <h2>نگهداری نظامی ۱۲/۲۴ کلمه + راز «کلمه ۲۵ام (Passphrase)»</h2>
        <p>اگر کلمات را روی کاغذ نوشتید ولی کاغذ در آتش بسوزد یا گم شود، باز هم کل پول رفته است! در این درس تمام روش‌های واقعی بکاپ را با هم مقایسه می‌کنیم و یک <strong>راز امنیتی کمیاب</strong> به نام کیف پول طعمه (<span class="ltr mono">Decoy Wallet</span>) را یاد می‌گیرید.</p>
      </div>

      <div class="ch2-table-wrap">
        <table class="ch2-table">
          <thead>
            <tr>
              <th>روش نگهداری</th>
              <th>مقاومت در برابر هک</th>
              <th>مقاومت در برابر آتش و آب</th>
              <th>هزینه تقریبی</th>
              <th>حکم نهایی</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>اسکرین‌شات / گالری / گوگل فوتو</strong></td>
              <td class="text-bad">صفر (بسیار خطرناک)</td>
              <td>خوب</td>
              <td>رایگان</td>
              <td class="text-bad"><strong>ممنوع!</strong> ده‌ها هزار کیف پول از همین راه خالی شده‌اند.</td>
            </tr>
            <tr>
              <td><strong>تلگرام Saved Messages / واتس‌اپ</strong></td>
              <td class="text-bad">بسیار ضعیف</td>
              <td>خوب</td>
              <td>رایگان</td>
              <td class="text-bad"><strong>ممنوع!</strong> با هک یک اکانت تلگرام کل سرمایه‌تان می‌رود.</td>
            </tr>
            <tr>
              <td><strong>کاغذ معمولی (۱ نسخه)</strong></td>
              <td class="text-good">عالی (آفلاین)</td>
              <td class="text-bad">ضعیف (آتش/رطوبت)</td>
              <td>رایگان</td>
              <td>قابل قبول برای زیر ۵۰۰ دالر؛ حتماً در پاکت ضدآب.</td>
            </tr>
            <tr>
              <td><strong>دو نسخه کاغذ در دو مکان مختلف</strong></td>
              <td class="text-good">عالی</td>
              <td>متوسط تا خوب</td>
              <td>رایگان</td>
              <td class="text-good"><strong>بهترین گزینه رایگان</strong> (مثلاً خانه + محل امن دوم).</td>
            </tr>
            <tr>
              <td><strong>حکاکی روی فلز / واشر استیل</strong></td>
              <td class="text-good">عالی</td>
              <td class="text-good">فوق‌العاده (ضدآتش تا ۱۲۰۰ درجه)</td>
              <td>۵ تا ۱۵ دالر (DIY)</td>
              <td class="text-good"><strong>سطح حرفه‌ای!</strong> مناسب مبالغ بالا و پس‌انداز چندساله.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Secret Concept: 25th Word Passphrase -->
      <div class="callout" style="margin-top:0;margin-bottom:22px">
        <svg class="icon" style="color:var(--blue);margin-top:2px"><use href="#i-key"></use></svg>
        <div>
          <h4>راز حرفه‌ای: کلمه ۲۵ام (<span class="ltr mono">BIP-39 Passphrase</span>) و کیف پول طعمه!</h4>
          <p style="margin-bottom:8px">
            در کیف پول‌های حرفه‌ای (مثل Trezor، Ledger و برخی کیف پول‌های نرم‌افزاری)، می‌توانید علاوه بر ۱۲/۲۴ کلمه، یک <strong>کلمه یا رمز اضافه دلخواه</strong> تعریف کنید که یک کیف پول کاملاً جدید و مخفی می‌سازد!
          </p>
          <p>
            <strong>کاربرد واقعی:</strong> (۱) اگر کسی کاغذ ۱۲ کلمه شما را دزدید و در کیف پول وارد کرد، فقط کیف پول طعمه را می‌بیند که تویش مثلاً ۳۰ دالر گذاشته‌اید و اصلاً نمی‌فهمد یک کیف پول مخفی با ۵۰۰۰ دالر پشت کلمه ۲۵ام وجود دارد! (۲) حتی در شرایط فشار فیزیکی یا سرقت گوشی، می‌توانید با خیال راحت کیف پول طعمه را نشان دهید. <strong>هشدار مهم:</strong> اگر کلمه ۲۵ام را فراموش کنید، حتی با داشتن ۲۴ کلمه اصلی هم به پول دسترسی ندارید — پس آن را جداگانه در یک مکان کاملاً مجزا نگه دارید!
          </p>
        </div>
      </div>

      <!-- Interactive Lab #3: Backup Survival Stress Test -->
      <div class="sub-card" style="background:var(--bg-surface)">
        <div class="lab-bar">
          <div>
            <h3 style="margin:0">تست استحکام سیستم نگهداری شما (Stress Test)</h3>
            <p style="font-size:0.82rem;color:var(--text-muted)">روی هر عادتی که انجام می‌دهید کلیک کنید تا ببینید سیستم شما در برابر آتش، هک و سرقت چقدر مقاوم است.</p>
          </div>
          <span class="chip chip-blue" id="ch2BackupBadge" style="font-size:0.86rem;padding:6px 14px">امتیاز امنیت: ۰ از ۱۰۰</span>
        </div>

        <div class="grid-2" style="align-items:start">
          <div style="display:flex;flex-direction:column;gap:9px" id="ch2BackupToggles"></div>
          <div class="ch2-rich-card" style="text-align:center">
            <div class="ch2-score-circle" id="ch2BackupCircle">۰</div>
            <h4 id="ch2BackupVerdict">وضعیت امنیتی هنوز بررسی نشده</h4>
            <p id="ch2BackupSummary" style="font-size:0.84rem;color:var(--text-secondary);margin-bottom:14px"></p>
            <div style="text-align:right;display:flex;flex-direction:column;gap:8px" id="ch2ScenarioChecks"></div>
          </div>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 2.5: The 3-Wallet Strategy
    ============================================================ -->
    <div class="lesson-panel" data-ch2-panel="4">
      <div class="lesson-head">
        <span class="chip chip-emerald">درس ۵ از ۱۰ • استراتژی طلایی</span>
        <h2>قانون چندلایه: چرا حرفه‌ای‌ها همیشه ۳ کیف پول جدا دارند؟</h2>
        <p>اگر تمام پس‌اندازتان در همان کیف پولی باشد که به سایت‌های سواپ، ایردراپ یا لینک‌های تلگرامی وصل می‌کنید، فقط یک کلیک اشتباه تا صفر شدن موجودی فاصله دارید! ببینید افراد حرفه‌ای چطور ریسک را به حداقل می‌رسانند.</p>
      </div>

      <div class="illustration-box">
        <svg viewBox="0 0 760 220" fill="none" xmlns="http://www.w3.org/2000/svg">
          <!-- Tier 1: Vault -->
          <rect x="24" y="28" width="218" height="164" rx="20" fill="#ecfdf5" stroke="#059669" stroke-width="2.5"/>
          <rect x="46" y="48" width="44" height="44" rx="12" fill="#059669"/>
          <rect x="59" y="67" width="18" height="13" rx="3" fill="#fff"/>
          <path d="M62 67v-4a6 6 0 0 1 12 0v4" stroke="#fff" stroke-width="2.5"/>
          <text x="164" y="66" text-anchor="middle" font-family="Vazirmatn" font-size="14" font-weight="900" fill="#065f46">۱. گاوصندوق</text>
          <text x="164" y="85" text-anchor="middle" font-family="JetBrains Mono" font-size="10.5" fill="#047857">70% - 85% سرمایه</text>
          <text x="133" y="122" text-anchor="middle" font-family="Vazirmatn" font-size="11.5" fill="#334155">هیچ‌وقت به هیچ سایتی</text>
          <text x="133" y="140" text-anchor="middle" font-family="Vazirmatn" font-size="11.5" fill="#334155">وصل نمی‌شود! فقط واریز و</text>
          <text x="133" y="158" text-anchor="middle" font-family="Vazirmatn" font-size="11.5" fill="#334155">برداشت به کیف پول دوم</text>

          <path d="M242 110H272" stroke="#64748b" stroke-width="2.5" stroke-dasharray="5 4"/>

          <!-- Tier 2: Warm -->
          <rect x="272" y="28" width="218" height="164" rx="20" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5"/>
          <rect x="294" y="48" width="44" height="44" rx="12" fill="#2563eb"/>
          <path d="M306 70h20M316 60v20" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
          <text x="412" y="66" text-anchor="middle" font-family="Vazirmatn" font-size="14" font-weight="900" fill="#1e3a8a">۲. عملیاتی</text>
          <text x="412" y="85" text-anchor="middle" font-family="JetBrains Mono" font-size="10.5" fill="#1d4ed8">10% - 25% سرمایه</text>
          <text x="381" y="122" text-anchor="middle" font-family="Vazirmatn" font-size="11.5" fill="#334155">برای سواپ در صرافی‌های</text>
          <text x="381" y="140" text-anchor="middle" font-family="Vazirmatn" font-size="11.5" fill="#334155">معتبر (مثل Uniswap) و</text>
          <text x="381" y="158" text-anchor="middle" font-family="Vazirmatn" font-size="11.5" fill="#334155">پرداخت‌های معمول روزمره</text>

          <path d="M490 110H520" stroke="#64748b" stroke-width="2.5" stroke-dasharray="5 4"/>

          <!-- Tier 3: Burner -->
          <rect x="520" y="28" width="216" height="164" rx="20" fill="#fff1f2" stroke="#e11d48" stroke-width="2.5"/>
          <rect x="542" y="48" width="44" height="44" rx="12" fill="#e11d48"/>
          <path d="M564 58v13M564 78h.01" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/>
          <text x="658" y="66" text-anchor="middle" font-family="Vazirmatn" font-size="14" font-weight="900" fill="#be123c">۳. خط مقدم</text>
          <text x="658" y="85" text-anchor="middle" font-family="JetBrains Mono" font-size="10.5" fill="#e11d48">حداکثر $10 - $50</text>
          <text x="628" y="122" text-anchor="middle" font-family="Vazirmatn" font-size="11.5" fill="#334155">فقط برای ایردراپ، لینک‌های</text>
          <text x="628" y="140" text-anchor="middle" font-family="Vazirmatn" font-size="11.5" fill="#334155">جدید و تست پروژه‌ها؛</text>
          <text x="628" y="158" text-anchor="middle" font-family="Vazirmatn" font-size="11.5" fill="#334155">قابل تعویض و یک‌بارمصرف</text>
        </svg>
      </div>

      <div class="grid-2">
        <div class="ch2-rich-card">
          <h4>چطور بدون هزینه زیاد این ۳ کیف پول را بسازیم؟</h4>
          <ul>
            <li>هر ۳ کیف پول باید <strong>عبارت بازیابی ۱۲ کلمه‌ای کاملاً جداگانه</strong> داشته باشند! (نه فقط ساخت Account 1 و Account 2 داخل یک Seed Phrase واحد.)</li>
            <li>نام‌گذاری واضح بگذارید: <span class="ltr mono">VAULT-DO-NOT-CONNECT</span>، <span class="ltr mono">MAIN-SWAP</span>، <span class="ltr mono">BURNER-TEST</span>.</li>
            <li>حتی در یک مرورگر می‌توانید ۲ پروفایل کروم/بریو جدا داشته باشید تا هیچ وقت اشتباهاً کیف پول گاوصندوق را به یک سایت وصل نکنید.</li>
          </ul>
        </div>
        <div class="ch2-rich-card">
          <h4>چرا ساختن «Account 2» در همان کیف پول کافی نیست؟</h4>
          <p style="font-size:0.86rem;color:var(--text-secondary)">
            اگر کلمات بازیابی <span class="ltr mono">Account 2</span> هک شود، چون از همان ۱۲ کلمه <span class="ltr mono">Account 1</span> ساخته شده است، <strong>هر دو حساب همزمان خالی می‌شوند!</strong> فقط اگر دو کیف پول عبارت بازیابی جداگانه داشته باشند، دیوار امنیتی واقعی بین آن‌ها وجود دارد.
          </p>
        </div>
      </div>

      <div class="callout emerald">
        <svg class="icon" style="color:var(--emerald);margin-top:2px"><use href="#i-shield"></use></svg>
        <div>
          <h4>اثر واقعی این استراتژی</h4>
          <p>فرض کنید ۲۰۰۰ دالر سرمایه دارید و یک لینک ایردراپ جعلی را با کیف پول خط مقدم (<span class="ltr mono">Burner</span>) که فقط ۱۵ دالر داخلش بوده امضا می‌کنید. حتی در بدترین حالت ممکن، <strong>۱۹۸۵ دالر دیگر شما ۱۰۰٪ دست‌نخورده باقی می‌ماند!</strong></p>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 2.6: Token Approvals & Wallet Drainers + Revoke Lab
    ============================================================ -->
    <div class="lesson-panel" data-ch2-panel="5">
      <div class="lesson-head">
        <span class="chip chip-rose">درس ۶ از ۱۰ • آزمایشگاه زنده #۴ (فوق‌العاده مهم!)</span>
        <h2>قاتل خاموش کریپتو: مجوزهای هوشمند (<span class="ltr mono">Token Approvals</span>) و <span class="ltr mono">Revoke</span></h2>
        <p>شاید در تلگرام شنیده باشید: «قسم می‌خورم ۱۲ کلمه را به هیچ کس ندادم، اما خودبه‌خود تمام USDT من رفت!» این راز همان <strong>مجوز نامحدود (<span class="ltr mono">Unlimited Approval</span>)</strong> است.</p>
      </div>

      <div class="ch2-detail-grid" style="margin-bottom:20px">
        <div class="ch2-rich-card">
          <h4>مجوز (<span class="ltr mono">Approval / Allowance</span>) دقیقاً چیست؟</h4>
          <p style="font-size:0.86rem;color:var(--text-secondary)">
            وقتی می‌خواهید در یک سایت غیرمتمرکز (مثل Uniswap یا PancakeSwap) توکن تبدیل کنید، اول یک دکمه <strong>Approve</strong> می‌زنید؛ یعنی به آن قرارداد اجازه می‌دهید از کیف پولتان توکن بردارد. بعضی سایت‌ها به‌جای مقدار دقیق (مثلاً <span class="ltr mono">50 USDT</span>)، اجازه <strong>نامحدود (<span class="ltr mono">Unlimited</span>)</strong> می‌گیرند — درست مثل اینکه یک چک سفید امضا به یک فروشگاه بدهید!
          </p>
        </div>
        <div class="ch2-rich-card">
          <h4>چطور مجوزها را واقعی بررسی و باطل (<span class="ltr mono">Revoke</span>) کنیم؟</h4>
          <ul>
            <li>برای شبکه‌های EVM (اتریوم، BNB، Arbitrum، Polygon): سایت رسمی <strong><span class="ltr mono">revoke.cash</span></strong> را باز کنید (فقط با آدرس عمومی هم می‌توانید بدون اتصال ببینید!).</li>
            <li>برای شبکه ترون (<span class="ltr mono">TRC20</span>): از سایت <strong><span class="ltr mono">tronscan.org</span></strong> وارد بخش Approvals شوید.</li>
            <li>یادتان باشد: باطل کردن هر مجوز به مقدار بسیار کمی کارمزد شبکه نیاز دارد (معمولاً چند سنت روی لایه دوم یا BNB).</li>
          </ul>
        </div>
      </div>

      <!-- Interactive Lab #4: Revoke Approvals Simulator -->
      <div class="sub-card" style="background:var(--bg-surface)">
        <div class="lab-bar">
          <div>
            <h3 style="margin:0">شبیه‌ساز بازرسی و ابطال مجوزها (Revoke Simulator)</h3>
            <p style="font-size:0.82rem;color:var(--text-muted)">کیف پول آزمایشی شما ۴ مجوز فعال دارد. مجوزهای پرخطر و نامحدود را شناسایی و باطل کنید تا ریسک کیف پول پایین بیاید!</p>
          </div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
            <span class="chip chip-rose" id="ch2RiskBadge" style="font-size:0.84rem;padding:6px 13px">ریسک کیف پول: ۹۲٪ بحرانی</span>
            <button class="btn btn-secondary btn-sm" id="ch2ResetApprovals"><svg class="icon icon-sm"><use href="#i-refresh"></use></svg>بازنشانی</button>
          </div>
        </div>
        <div class="bar-track" style="height:10px;margin-bottom:16px"><div class="bar-fill rose" id="ch2RiskBar" style="width:92%"></div></div>

        <div id="ch2ApprovalsList"></div>
      </div>

      <div class="callout amber">
        <svg class="icon" style="color:var(--amber);margin-top:2px"><use href="#i-alert"></use></svg>
        <div>
          <h4>یک نوع امضای بسیار مرموز دیگر: امضای <span class="ltr mono">Permit / Permit2</span></h4>
          <p>در کلاهبرداری‌های جدید، سایت جعلی حتی گس‌فی هم از شما نمی‌خواهد! فقط یک پنجره متنی امضا باز می‌کند (که روی کیف پول رایگان دیده می‌شود). اما همان امضا می‌تواند بدون هیچ هشداری به هکر اجازه دهد توکن‌هایتان را جابه‌جا کند. <strong>هیچ‌وقت امضایی که معنایش را نمی‌فهمید تایید نکنید!</strong></p>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 2.7: 7 Rare Pro Security Tricks
    ============================================================ -->
    <div class="lesson-panel" data-ch2-panel="6">
      <div class="lesson-head">
        <span class="chip chip-amber">درس ۷ از ۱۰ • بخش طلایی فصل دوم</span>
        <h2>۷ ترفند امنیتی کمیاب و سطح حرفه‌ای</h2>
        <p>این بخش دقیقاً تفاوت یک کاربر تازه‌کار با یک معامله‌گر آگاه و ضدضربه را می‌سازد. هر مورد را باز کنید و یادداشت بردارید.</p>
      </div>

      <div id="ch2SecretsWrap"></div>
      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 2.8: Realistic Wallet Scam Detection (4 Phone Mockups)
    ============================================================ -->
    <div class="lesson-panel" data-ch2-panel="7">
      <div class="lesson-head">
        <span class="chip chip-rose">درس ۸ از ۱۰ • چالش سناریومحور</span>
        <h2>آیا می‌توانید ۴ تله واقعی کیف پول را تشخیص دهید؟</h2>
        <p>تصمیم بگیرید هر پیام یا درخواست واقعی امن است یا کلاهبرداری — بعد توضیح فنی آن را بخوانید.</p>
      </div>

      <div style="margin-bottom:14px">
        <span class="chip chip-emerald" id="ch2ScamScore" style="font-size:0.84rem;padding:6px 14px">امتیاز شما: ۰ از ۴</span>
      </div>
      <div class="grid-2" id="ch2ScamGrid"></div>
      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 2.9: 8 Practical Action Missions
    ============================================================ -->
    <div class="lesson-panel" data-ch2-panel="8">
      <div class="lesson-head">
        <span class="chip chip-emerald">درس ۹ از ۱۰ • تمرین واقعی و ساخت سیستم</span>
        <h2>۸ مأموریت عملی فصل دوم (امنیت واقعی بسازید)</h2>
        <p>هر کار را که انجام دادید تیک بزنید؛ تمام تیک‌ها در مرورگر شما ذخیره می‌شوند.</p>
      </div>

      <div style="margin-bottom:16px">
        <div style="display:flex;justify-content:space-between;font-size:0.83rem;font-weight:700;margin-bottom:6px">
          <span>پیشرفت مأموریت‌های امنیتی</span>
          <span id="ch2MissionPct">۰٪</span>
        </div>
        <div class="bar-track" style="height:10px"><div class="bar-fill" id="ch2MissionBar" style="width:0%"></div></div>
      </div>

      <div style="display:flex;flex-direction:column;gap:10px" id="ch2MissionsList"></div>

      <div class="cert-banner" id="ch2MissionBanner">
        <div style="display:flex;align-items:center;gap:16px">
          <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
            <circle cx="32" cy="28" r="22" fill="#059669"/>
            <path d="M22 28l7 7 13-13" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M22 46l-4 14 14-7 14 7-4-14" fill="#2563eb"/>
          </svg>
          <div>
            <h3 style="font-size:1.08rem;font-weight:900">فوق‌العاده! تمام ۸ مأموریت امنیتی فصل ۲ تکمیل شد</h3>
            <p style="font-size:0.86rem;color:var(--text-secondary)">حالا سیستم کیف پول شما از ۹۵٪ کاربران کریپتو امن‌تر است. آماده آزمون نهایی هستید!</p>
          </div>
        </div>
        <button class="btn btn-emerald btn-sm" id="ch2GoQuizBtn">شروع آزمون نهایی</button>
      </div>
      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 2.10: Comprehensive 8-Question Quiz
    ============================================================ -->
    <div class="lesson-panel" data-ch2-panel="9">
      <div class="lesson-head">
        <span class="chip chip-blue">درس ۱۰ از ۱۰ • آزمون جامع فصل دوم</span>
        <h2>آزمون سناریومحور فصل دوم (۸ سوال عمیق)</h2>
        <p>هدف قبولی حداقل ۸۰٪ (حداقل ۷ پاسخ درست از ۸ سوال) است. پس از بررسی، توضیح کامل هر سوال باز می‌شود.</p>
      </div>

      <div id="ch2QuizWrap"></div>

      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px">
        <button class="btn btn-primary" id="ch2GradeQuiz"><svg class="icon icon-sm"><use href="#i-check-circle"></use></svg>بررسی پاسخ‌ها و دیدن نمره</button>
        <button class="btn btn-secondary" id="ch2ResetQuiz"><svg class="icon icon-sm"><use href="#i-refresh"></use></svg>شروع مجدد</button>
      </div>

      <div class="cert-banner" id="ch2QuizBanner">
        <div>
          <h3 id="ch2QuizTitle" style="font-size:1.12rem;font-weight:900"></h3>
          <p id="ch2QuizDesc" style="font-size:0.88rem;color:var(--text-secondary)"></p>
        </div>
        <div style="font-size:2rem;font-weight:900;color:var(--emerald)" id="ch2QuizPct"></div>
      </div>

      <div class="lesson-footer"></div>
    </div>
  `;

  contentPad.appendChild(view);

  /* =====================================================================
     Navigation Wiring (Integrates seamlessly with index.html)
  ===================================================================== */
  function setCh2Lesson(idx) {
    ch2Current = Math.max(0, Math.min(ch2Lessons.length - 1, idx));
    view.querySelectorAll('.lesson-panel').forEach((p, i) => p.classList.toggle('active', i === ch2Current));
    const bc = document.getElementById('breadcrumbs');
    if (bc) {
      bc.innerHTML = `<button id="ch2CrumbHome">داشبورد</button><span>/</span><span>فصل ۲</span><span>/</span><strong>${ch2Lessons[ch2Current].title}</strong>`;
      document.getElementById('ch2CrumbHome').addEventListener('click', () => window.openDashboard());
    }
    renderCh2Tabs();
    renderCh2SidebarLessons();
    renderCh2Footers();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderCh2Tabs() {
    document.getElementById('ch2TabsStrip').innerHTML = ch2Lessons.map((l, i) => `
      <button class="lesson-pill ${i === ch2Current ? 'active' : ''} ${ch2DoneLessons.has(i) ? 'done' : ''}" data-ch2-tab="${i}">
        <svg class="icon icon-sm" style="width:15px;height:15px"><use href="#${ch2DoneLessons.has(i) && i !== ch2Current ? 'i-check-circle' : l.icon}"></use></svg>
        <span>${toFa(i + 1)}. ${l.title}</span>
      </button>
    `).join('');
    view.querySelectorAll('[data-ch2-tab]').forEach(b => b.addEventListener('click', () => setCh2Lesson(Number(b.dataset.ch2Tab))));
  }

  function renderCh2SidebarLessons() {
    const nav = document.getElementById('sideLessonsNav');
    const title = document.querySelector('#sideLessonsGroup .side-group-title');
    if (title) title.textContent = 'درس‌های فصل دوم';
    if (!nav) return;
    nav.innerHTML = ch2Lessons.map((l, i) => `
      <button class="side-item ${i === ch2Current ? 'active' : ''}" data-ch2-side="${i}">
        <span class="side-item-left">
          <span class="side-check ${ch2DoneLessons.has(i) ? 'done' : ''}">
            <svg class="icon" style="width:11px;height:11px;stroke-width:3"><use href="#i-check"></use></svg>
          </span>
          <span class="side-item-text">${toFa(i + 1)}. ${l.title}</span>
        </span>
      </button>
    `).join('');
    nav.querySelectorAll('[data-ch2-side]').forEach(b => b.addEventListener('click', () => {
      window.openChapter2(Number(b.dataset.ch2Side));
    }));
  }

  function renderCh2Footers() {
    view.querySelectorAll('.lesson-panel').forEach((panel, i) => {
      const footer = panel.querySelector('.lesson-footer');
      const isLast = i === ch2Lessons.length - 1;
      footer.innerHTML = `
        <div>
          ${i > 0
            ? `<button class="btn btn-secondary btn-sm" data-ch2-prev="${i - 1}"><svg class="icon icon-sm"><use href="#i-arrow-right"></use></svg>درس قبلی</button>`
            : `<button class="btn btn-secondary btn-sm" data-ch2-home="1"><svg class="icon icon-sm"><use href="#i-home"></use></svg>بازگشت به داشبورد</button>`
          }
        </div>
        <div>
          ${isLast
            ? `<button class="btn btn-emerald btn-sm" data-ch2-finish="1"><svg class="icon icon-sm"><use href="#i-check-circle"></use></svg>تکمیل فصل دوم و بازگشت به داشبورد</button>`
            : `<button class="btn btn-primary btn-sm" data-ch2-next="${i}">تکمیل و درس بعدی<svg class="icon icon-sm"><use href="#i-arrow-left"></use></svg></button>`
          }
        </div>
      `;
    });
    view.querySelectorAll('[data-ch2-prev]').forEach(b => b.addEventListener('click', () => setCh2Lesson(Number(b.dataset.ch2Prev))));
    view.querySelectorAll('[data-ch2-home]').forEach(b => b.addEventListener('click', () => window.openDashboard()));
    view.querySelectorAll('[data-ch2-next]').forEach(b => b.addEventListener('click', () => {
      const i = Number(b.dataset.ch2Next);
      ch2DoneLessons.add(i);
      localStorage.setItem(CH2_KEYS.lessons, JSON.stringify([...ch2DoneLessons]));
      updateCh2Progress();
      setCh2Lesson(i + 1);
      toast(`درس «${ch2Lessons[i].title}» تکمیل شد`);
    }));
    view.querySelectorAll('[data-ch2-finish]').forEach(b => b.addEventListener('click', () => {
      ch2DoneLessons.add(ch2Lessons.length - 1);
      localStorage.setItem(CH2_KEYS.lessons, JSON.stringify([...ch2DoneLessons]));
      updateCh2Progress();
      window.openDashboard();
      toast('تبریک! تمام ۱۰ درس فصل دوم تکمیل شد');
    }));
  }

  function updateCh2Progress() {
    const pct = Math.round((ch2DoneLessons.size / ch2Lessons.length) * 100);
    document.getElementById('ch2ProgressText').textContent = toFa(pct) + '٪';
    document.getElementById('ch2ProgressBar').style.width = pct + '%';
    document.getElementById('ch2StatusBadge').textContent = pct === 100 ? 'تکمیل شده' : pct > 0 ? 'در حال یادگیری' : 'امنیت سرمایه';
    if (view.classList.contains('active')) {
      const sidePct = document.getElementById('sideProgressPct');
      const sideBar = document.getElementById('sideProgressBar');
      const sideTitle = document.querySelector('.side-progress-top span:first-child');
      if (sideTitle) sideTitle.textContent = 'پیشرفت فصل دوم';
      if (sidePct) sidePct.textContent = toFa(pct) + '٪';
      if (sideBar) sideBar.style.width = pct + '%';
    }
  }

  // Safely wrap existing navigation functions so switching views hides Chapter 2 cleanly
  const origOpenDashboard = window.openDashboard;
  const origOpenChapter1 = window.openChapter1;

  window.openDashboard = function () {
    view.classList.remove('active');
    const n2 = document.getElementById('navChapter2');
    if (n2) n2.classList.remove('active');
    const st = document.querySelector('#sideLessonsGroup .side-group-title');
    if (st) st.textContent = 'درس‌های فصل اول';
    const sideTitle = document.querySelector('.side-progress-top span:first-child');
    if (sideTitle) sideTitle.textContent = 'پیشرفت فصل اول';
    if (typeof origOpenDashboard === 'function') origOpenDashboard();
    if (typeof updateAllProgress === 'function') updateAllProgress();
  };

  window.openChapter1 = function (idx) {
    view.classList.remove('active');
    const n2 = document.getElementById('navChapter2');
    if (n2) n2.classList.remove('active');
    const st = document.querySelector('#sideLessonsGroup .side-group-title');
    if (st) st.textContent = 'درس‌های فصل اول';
    const sideTitle = document.querySelector('.side-progress-top span:first-child');
    if (sideTitle) sideTitle.textContent = 'پیشرفت فصل اول';
    if (typeof origOpenChapter1 === 'function') origOpenChapter1(idx);
    if (typeof updateAllProgress === 'function') updateAllProgress();
  };

  window.openChapter2 = function (lessonIdx = ch2Current) {
    document.getElementById('viewDashboard').classList.remove('active');
    document.getElementById('viewChapter1').classList.remove('active');
    view.classList.add('active');
    document.getElementById('navDashboard').classList.remove('active');
    document.getElementById('navChapter1').classList.remove('active');
    const n2 = document.getElementById('navChapter2');
    if (n2) n2.classList.add('active');
    document.getElementById('btnBackDashTop').style.display = 'inline-flex';
    setCh2Lesson(lessonIdx);
    updateCh2Progress();
    if (typeof closeSidebar === 'function') closeSidebar();
  };

  const navBtn2 = document.getElementById('navChapter2');
  if (navBtn2) navBtn2.addEventListener('click', () => window.openChapter2(ch2Current));

  /* =====================================================================
     LAB #1: Smart Wallet Architecture Wizard
  ===================================================================== */
  function updateWizard() {
    const cap = document.getElementById('ch2Capital').value;
    const style = document.getElementById('ch2Style').value;
    const dev = document.getElementById('ch2Device').value;

    let vault = 60, warm = 30, burner = 10;
    if (style === 'hold') { vault = 85; warm = 15; burner = 0; }
    if (style === 'defi') { vault = 50; warm = 35; burner = 15; }
    if (cap === 'small' && style !== 'hold') { vault = 45; warm = 40; burner = 15; }

    let vaultTool = 'کیف پول مجزا با بکاپ دو نسخه کاغذی (Rabby / Trust Wallet)';
    if (dev === 'two') vaultTool = 'گوشی قدیمی آفلاین (بدون سیم‌کارت و وای‌فای) + Watch-Only روی گوشی اصلی';
    if (dev === 'hw' || cap === 'large') vaultTool = 'کیف پول سخت‌افزاری (Trezor Safe 3 یا Ledger Nano S Plus) + Passphrase';

    let capNote = 'برای زیر ۵۰۰ دالر لازم نیست ۱۰۰ دالر صرف خرید هاردویرولت کنید؛ روی آموزش و امنیت درست گوشی تمرکز نمایید.';
    if (cap === 'mid') capNote = 'در محدوده ۵۰۰ تا ۳,۰۰۰ دالر، حتماً کیف پول پس‌انداز را از کیف پول روزمره جدا کنید و بکاپ دو نسخه در دو مکان داشته باشید.';
    if (cap === 'large') capNote = 'بالای ۳,۰۰۰ دالر دیگر زمان خرید کیف پول سخت‌افزاری واقعی و حتی بکاپ فلزی (واشر استیل) است.';

    document.getElementById('ch2WizardOutput').innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:4px">
        <h4 style="margin:0">نقشه اختصاصی امنیت سرمایه شما</h4>
        <span class="chip chip-emerald">ساختار پیشنهادی</span>
      </div>
      <div class="ch2-split-bar">
        <div style="width:${vault}%;background:#059669" title="گاوصندوق"></div>
        <div style="width:${warm}%;background:#2563eb" title="عملیاتی"></div>
        ${burner > 0 ? `<div style="width:${burner}%;background:#e11d48" title="خط مقدم"></div>` : ''}
      </div>
      <div style="display:flex;gap:16px;flex-wrap:wrap;font-size:0.82rem;margin-bottom:14px">
        <span><strong style="color:var(--emerald)">گاوصندوق:</strong> ${toFa(vault)}٪</span>
        <span><strong style="color:var(--blue)">عملیاتی / صرافی:</strong> ${toFa(warm)}٪</span>
        ${burner > 0 ? `<span><strong style="color:var(--rose)">خط مقدم (Burner):</strong> ${toFa(burner)}٪</span>` : ''}
      </div>
      <ul style="padding-right:18px;font-size:0.86rem;color:var(--text-secondary)">
        <li><strong>ابزار پیشنهادی گاوصندوق:</strong> ${vaultTool}</li>
        <li><strong>توصیه تخصصی:</strong> ${capNote}</li>
        <li><strong>قانون ثابت:</strong> کیف پول گاوصندوق هیچ‌وقت نباید به هیچ لینک تلگرامی یا سایت ایردراپ وصل شود.</li>
      </ul>
    `;
  }
  ['ch2Capital', 'ch2Style', 'ch2Device'].forEach(id => document.getElementById(id).addEventListener('change', updateWizard));
  updateWizard();

  /* =====================================================================
     LAB #2: Seed Phrase Order Verification Drill
  ===================================================================== */
  const drillWordBank = [
    'apple','bridge','candle','desert','eagle','falcon','garden','harbor','island','jacket',
    'kettle','lantern','marble','nature','orange','planet','quartz','rabbit','silver','temple',
    'valley','window','yellow','zebra','copper','forest','anchor','mirror','summit','timber'
  ];
  let drillTarget = [];
  let drillShuffled = [];
  let drillSelected = [];
  let drillMistakes = 0;

  function initDrill() {
    const copy = [...drillWordBank];
    drillTarget = [];
    for (let i = 0; i < 12; i++) drillTarget.push(copy.splice(Math.floor(Math.random() * copy.length), 1)[0]);
    drillSelected = [];
    drillMistakes = 0;
    document.getElementById('ch2DrillShowArea').style.display = 'block';
    document.getElementById('ch2DrillTestArea').style.display = 'none';
    document.getElementById('ch2DrillResult').innerHTML = '';
    document.getElementById('ch2DrillSeedView').innerHTML = drillTarget.map((w, i) => `
      <div class="seed-pill"><span>${String(i + 1).padStart(2, '0')}</span><span>${w}</span></div>
    `).join('');
  }

  function renderDrillTest() {
    document.getElementById('ch2DrillMistakes').textContent = `اشتباهات: ${toFa(drillMistakes)}`;
    document.getElementById('ch2DrillSlots').innerHTML = drillTarget.map((_, i) => {
      const w = drillSelected[i];
      return `<div class="ch2-slot ${w ? 'filled' : ''}"><span>${String(i + 1).padStart(2, '0')}</span><span>${w || '---'}</span></div>`;
    }).join('');
    document.getElementById('ch2DrillPool').innerHTML = drillShuffled.map((w, idx) => `
      <button class="ch2-pill-btn" data-dpool="${idx}" ${drillSelected.includes(w) ? 'disabled' : ''}>${w}</button>
    `).join('');
    view.querySelectorAll('[data-dpool]').forEach(btn => {
      btn.addEventListener('click', () => {
        const w = drillShuffled[Number(btn.dataset.dpool)];
        const expected = drillTarget[drillSelected.length];
        if (w === expected) {
          drillSelected.push(w);
          renderDrillTest();
          if (drillSelected.length === drillTarget.length) {
            document.getElementById('ch2DrillResult').innerHTML = `
              <div class="callout emerald" style="margin:0">
                <svg class="icon" style="color:var(--emerald)"><use href="#i-check-circle"></use></svg>
                <div>
                  <h4>آفرین! تمام ۱۲ کلمه با ترتیب دقیق تایید شد</h4>
                  <p>تعداد اشتباهات: ${toFa(drillMistakes)}. دقیقاً همین فرآیند را هنگام ساخت کیف پول واقعی روی کاغذ انجام خواهید داد.</p>
                </div>
              </div>
            `;
            ch2DoneMissions.add('c2m2');
            localStorage.setItem(CH2_KEYS.missions, JSON.stringify([...ch2DoneMissions]));
            renderCh2Missions();
            toast('تمرین تایید ۱۲ کلمه با موفقیت تمام شد!');
          }
        } else {
          drillMistakes++;
          btn.classList.add('wrong');
          document.getElementById('ch2DrillMistakes').textContent = `اشتباهات: ${toFa(drillMistakes)}`;
          setTimeout(() => btn.classList.remove('wrong'), 450);
          toast(`کلمه شماره ${toFa(drillSelected.length + 1)} این نیست — دوباره دقت کنید!`);
        }
      });
    });
  }

  document.getElementById('ch2DrillNew').addEventListener('click', initDrill);
  document.getElementById('ch2DrillStart').addEventListener('click', () => {
    drillShuffled = [...drillTarget].sort(() => Math.random() - 0.5);
    drillSelected = [];
    drillMistakes = 0;
    document.getElementById('ch2DrillShowArea').style.display = 'none';
    document.getElementById('ch2DrillTestArea').style.display = 'block';
    document.getElementById('ch2DrillResult').innerHTML = '';
    renderDrillTest();
  });
  initDrill();

  /* =====================================================================
     LAB #3: Backup Survival Stress Test
  ===================================================================== */
  const backupHabits = [
    { id: 'paper', label: 'نوشتن ۱۲/۲۴ کلمه روی کاغذ با ترتیب دقیق', weight: 25, type: 'good' },
    { id: 'twoPlaces', label: 'نگهداری دو نسخه فیزیکی در دو مکان جداگانه', weight: 22, type: 'good' },
    { id: 'metal', label: 'بکاپ فلزی / واشر استیل (ضدآتش و ضدآب)', weight: 18, type: 'good' },
    { id: 'passphrase', label: 'استفاده از کلمه ۲۵ام (Passphrase) با بکاپ جدا', weight: 15, type: 'good' },
    { id: 'testRestore', label: 'انجام یک تست واقعی بازیابی قبل از واریز مبلغ بالا', weight: 12, type: 'good' },
    { id: 'family', label: 'طرح اضطراری مطمئن برای خانواده (بدون افشای آنی)', weight: 8, type: 'good' },
    { id: 'screenshot', label: 'اسکرین‌شات گرفتن در گالری یا فضای ابری (Cloud)', weight: -35, type: 'bad' },
    { id: 'telegram', label: 'ذخیره کردن کلمات در تلگرام Saved Messages یا واتس‌اپ', weight: -40, type: 'bad' }
  ];
  const activeHabits = new Set(['paper']);

  function renderBackupTest() {
    document.getElementById('ch2BackupToggles').innerHTML = backupHabits.map(h => {
      const on = activeHabits.has(h.id);
      const cls = on ? (h.type === 'good' ? 'active-good' : 'active-bad') : '';
      return `
        <div class="ch2-toggle-row ${cls}" data-bhabit="${h.id}">
          <span style="font-size:0.85rem;font-weight:700">${h.label}</span>
          <span class="ch2-risk-chip" style="background:${h.type === 'good' ? 'var(--emerald-soft)' : 'var(--rose-soft)'};color:${h.type === 'good' ? 'var(--emerald)' : 'var(--rose)'}">
            ${h.weight > 0 ? '+' : ''}${toFa(h.weight)}
          </span>
        </div>
      `;
    }).join('');

    view.querySelectorAll('[data-bhabit]').forEach(el => {
      el.addEventListener('click', () => {
        const id = el.dataset.bhabit;
        if (activeHabits.has(id)) activeHabits.delete(id); else activeHabits.add(id);
        renderBackupTest();
      });
    });

    let score = 0;
    backupHabits.forEach(h => { if (activeHabits.has(h.id)) score += h.weight; });
    score = Math.max(0, Math.min(100, score));

    const circle = document.getElementById('ch2BackupCircle');
    circle.textContent = toFa(score);
    const color = score >= 80 ? 'var(--emerald)' : score >= 45 ? 'var(--amber)' : 'var(--rose)';
    circle.style.borderColor = color;
    circle.style.color = color;
    document.getElementById('ch2BackupBadge').textContent = `امتیاز امنیت: ${toFa(score)} از ۱۰۰`;
    document.getElementById('ch2BackupVerdict').textContent =
      score >= 80 ? 'سیستم مقاوم در سطح حرفه‌ای' :
      score >= 45 ? 'متوسط — هنوز نقاط ضعف جدی وجود دارد' : 'خطرناک — یک حادثه می‌تواند کل پول را ببرد';
    document.getElementById('ch2BackupSummary').textContent =
      (activeHabits.has('screenshot') || activeHabits.has('telegram'))
        ? 'هشدار فوری! ذخیره دیجیتال (اسکرین‌شات یا تلگرام) تمام تلاش‌های امنیتی دیگر شما را خنثی می‌کند.'
        : 'هرچه روی عادت‌های آفلاین و چندلایه بیشتر سرمایه‌گذاری کنید، امنیت بلندمدت شما بالاتر می‌رود.';

    const scenarios = [
      ['در صورت هک شدن اکانت تلگرام / گوگل', !activeHabits.has('screenshot') && !activeHabits.has('telegram')],
      ['در صورت آتش‌سوزی یا سیل در خانه', activeHabits.has('twoPlaces') || activeHabits.has('metal')],
      ['در صورت دزدیده شدن یک برگه کاغذ', activeHabits.has('passphrase')],
      ['در صورت گم شدن ناگهانی گوشی', activeHabits.has('paper') && activeHabits.has('testRestore')]
    ];
    document.getElementById('ch2ScenarioChecks').innerHTML = scenarios.map(([label, safe]) => `
      <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.81rem;padding:7px 10px;border-radius:9px;background:var(--bg-surface);border:1px solid var(--border)">
        <span>${label}</span>
        <strong style="color:${safe ? 'var(--emerald)' : 'var(--rose)'}">${safe ? 'ایمن' : 'آسیب‌پذیر'}</strong>
      </div>
    `).join('');

    if (score >= 80) {
      ch2DoneMissions.add('c2m3');
      localStorage.setItem(CH2_KEYS.missions, JSON.stringify([...ch2DoneMissions]));
      renderCh2Missions();
    }
  }
  renderBackupTest();

  /* =====================================================================
     LAB #4: Token Approvals & Revoke Simulator
  ===================================================================== */
  const initialApprovals = [
    { id: 'a1', app: 'Uniswap v3 Router', chain: 'Ethereum / Arbitrum', token: 'USDT', allowance: '50 USDT (محدود)', danger: false, note: 'مجوز محدود و معتبر از یک صرافی غیرمتمرکز اصلی.' },
    { id: 'a2', app: 'claim-airdrop-bonus-2026.xyz', chain: 'BNB Chain (BEP20)', token: 'USDT', allowance: 'UNLIMITED (نامحدود)', danger: true, note: 'دامنه ناشناس! با این مجوز می‌تواند تمام USDT شما را هر لحظه بردارد.' },
    { id: 'a3', app: 'unknown-nft-mint.vip', chain: 'Ethereum (ERC20)', token: 'USDC + NFT', allowance: 'SetApprovalForAll (نامحدود)', danger: true, note: 'مجوز فوق‌العاده خطرناک روی کل مجموعه NFT و موجودی شما.' },
    { id: 'a4', app: 'PancakeSwap Smart Router', chain: 'BNB Chain (BEP20)', token: 'BUSD', allowance: '100 BUSD (محدود)', danger: false, note: 'معتبر و محدود؛ در صورت عدم استفاده می‌توانید برای تمیزی ابطال کنید.' }
  ];
  let revokedIds = new Set();

  function renderApprovals() {
    document.getElementById('ch2ApprovalsList').innerHTML = initialApprovals.map(a => {
      const revoked = revokedIds.has(a.id);
      const cls = revoked ? 'revoked' : (a.danger ? 'danger' : '');
      return `
        <div class="ch2-approval-card ${cls}">
          <div style="flex:1;min-width:240px">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px">
              <strong class="mono" style="font-size:0.9rem">${a.app}</strong>
              <span class="chip ${revoked ? 'chip-emerald' : a.danger ? 'chip-rose' : 'chip-blue'}">${revoked ? 'باطل شده' : a.danger ? 'خطر بحرانی' : 'معتبر و محدود'}</span>
            </div>
            <div style="font-size:0.79rem;color:var(--text-muted);margin-bottom:3px">${a.chain} • توکن: <strong>${a.token}</strong> • سقف: <strong class="ltr mono">${a.allowance}</strong></div>
            <div style="font-size:0.82rem;color:var(--text-secondary)">${a.note}</div>
          </div>
          <div>
            ${revoked
              ? `<span class="chip chip-emerald"><svg class="icon icon-sm"><use href="#i-check"></use></svg>دسترسی قطع شد</span>`
              : `<button class="btn ${a.danger ? 'btn-rose' : 'btn-secondary'} btn-sm" data-revoke="${a.id}"><svg class="icon icon-sm"><use href="#i-ch2-trash"></use></svg>Revoke (ابطال مجوز)</button>`
            }
          </div>
        </div>
      `;
    }).join('');

    view.querySelectorAll('[data-revoke]').forEach(btn => {
      btn.addEventListener('click', () => {
        revokedIds.add(btn.dataset.revoke);
        renderApprovals();
        toast('مجوز قرارداد هوشمند با موفقیت باطل شد');
      });
    });

    const activeDanger = initialApprovals.filter(a => a.danger && !revokedIds.has(a.id)).length;
    const risk = activeDanger === 2 ? 92 : activeDanger === 1 ? 52 : 5;
    const bar = document.getElementById('ch2RiskBar');
    const badge = document.getElementById('ch2RiskBadge');
    bar.style.width = risk + '%';
    bar.className = 'bar-fill ' + (risk > 70 ? 'rose' : risk > 30 ? 'amber' : '');
    badge.className = 'chip ' + (risk > 70 ? 'chip-rose' : risk > 30 ? 'chip-amber' : 'chip-emerald');
    badge.textContent = risk > 70 ? 'ریسک کیف پول: ۹۲٪ بحرانی' : risk > 30 ? 'ریسک کیف پول: ۵۲٪ متوسط' : 'ریسک کیف پول: ۵٪ بسیار ایمن';

    if (activeDanger === 0) {
      ch2DoneMissions.add('c2m4');
      localStorage.setItem(CH2_KEYS.missions, JSON.stringify([...ch2DoneMissions]));
      renderCh2Missions();
    }
  }
  document.getElementById('ch2ResetApprovals').addEventListener('click', () => { revokedIds.clear(); renderApprovals(); });
  renderApprovals();

  /* =====================================================================
     7 Rare Pro Security Tricks
  ===================================================================== */
  const ch2Secrets = [
    ['ترفند گوشی دوم آفلاین (Air-Gapped DIY Cold Wallet)', 'خزانه شبه‌سخت‌افزاری با کمترین هزینه', 'یک گوشی اندروید قدیمی را کامل ریست فکتوری کنید، سیم‌کارت نگذارید، وای‌فای و بلوتوث را خاموش نگه دارید، کیف پول رسمی را نصب کرده و آفلاین بسازید. فقط آدرس عمومی را بردارید و بقیه را داخل گاوصندوق خانه نگه دارید.'],
    ['راز Watch-Only Wallet (دیده‌بانی بدون ریسک)', 'چطور موجودی پس‌انداز را هر روز بدون دست زدن به کلید ببینیم؟', 'در Trust Wallet یا BlueWallet فقط «آدرس عمومی» یا xPub گاوصندوق خود را به حالت Watch-Only وارد کنید. هر روز موجودی و واریزی‌ها را می‌بینید ولی حتی اگر گوشی اصلی‌تان هک شود، یک سنت هم قابل برداشت نیست!'],
    ['چرا ۲FA با پیامک (SMS) ضعیف است؟', 'استفاده از Authenticator به‌جای پیامک', 'در حملات SIM-Swap کلاهبردار سیم‌کارت شما را شبیه‌سازی می‌کند. روی تمام صرافی‌ها و ایمیل اصلی‌تان به‌جای SMS از Google Authenticator یا 2FAS استفاده کنید و کلید پشتیبانش را روی کاغذ بنویسید.'],
    ['راز آدرس مشترک شبکه‌های EVM (وحشت الکی تازه‌کارها!)', 'چرا توکن من در MetaMask دیده نمی‌شود؟', 'روی شبکه‌های اتریوم، BNB، Arbitrum، Polygon و Base آدرس عمومی شما دقیقاً یکسان است (با 0x شروع می‌شود). اگر پولی روی Arbitrum فرستادید و داخل کیف پول نمی‌بینید، پول نسوخته — فقط شبکه را از Ethereum به Arbitrum تغییر دهید!'],
    ['قانون ضدجاسوسی و ضدکیلاگر روی ویندوز و موبایل', 'بزرگ‌ترین نقطه کور کاربران افغان', 'هرگز روی کمپیوتری که برنامه‌های کرک‌شده، بازی‌های دانلودی از سایت‌های ناشناس یا VPNهای تلگرامی ناشناس رویش نصب است، کیف پول اصلی خود را باز نکنید. یک مرورگر تمیز مثل Brave فقط برای کریپتو کنار بگذارید.'],
    ['طرح میراث دیجیتال (Emergency Family Plan)', 'اگر برای من اتفاقی بیفتد چه می‌شود؟', 'اگر تمام کلمات فقط در ذهن یا مخفیگاه خودتان باشد، پس از شما برای همیشه می‌سوزد. یک راهنمای ساده (بدون پول نقد داخلش) همراه با محل کاغذ بکاپ را در یک پاکت مهروموم‌شده برای یک فرد صددرصد مورد اعتماد خانواده آماده کنید.'],
    ['ترفند پیش‌نمایش تراکنش با Rabby Wallet', 'قبل از کلیک Sign دقیقاً ببینید چه چیزی می‌رود و چه می‌آید', 'برخلاف بعضی کیف پول‌های قدیمی که فقط کدهای نامفهوم نشان می‌دهند، Rabby Wallet قبل از تایید هر تراکنش شبیه‌سازی می‌کند و شفاف می‌نویسد: مثلاً «شما ۱۰۰۰ USDT از دست می‌دهید و ۰ توکن می‌گیرید!» — این ابزار جلوی ده‌ها کلاهبرداری را می‌گیرد.']
  ];
  document.getElementById('ch2SecretsWrap').innerHTML = ch2Secrets.map(([t, s, body], i) => `
    <div class="secret-card ${i === 0 ? 'open' : ''}">
      <button class="secret-btn">
        <div style="display:flex;align-items:center;gap:12px">
          <span class="secret-num">${toFa(i + 1)}</span>
          <div><strong style="display:block;font-size:0.96rem">${t}</strong><span style="font-size:0.8rem;color:var(--text-muted)">${s}</span></div>
        </div>
        <svg class="icon icon-sm" style="color:var(--amber)"><use href="#i-chevron-down"></use></svg>
      </button>
      <div class="secret-body"><div class="secret-tip">${body}</div></div>
    </div>
  `).join('');
  view.querySelectorAll('.secret-btn').forEach(b => b.addEventListener('click', () => b.closest('.secret-card').classList.toggle('open')));

  /* =====================================================================
     4 Realistic Wallet Scam Mockups
  ===================================================================== */
  const ch2Scams = [
    { who: 'پاپ‌آپ MetaMask-Sync', ch: 'سایت ناشناس در مرورگر', msg: 'برای رفع خطای شبکه و آزادسازی برداشت، لطفاً ۱۲ کلمه بازیابی خود را در فرم زیر وارد کنید تا کیف پول همگام شود.', scam: true, exp: 'صددرصد فیشینگ! کیف پول واقعی فقط هنگام نصب مجدد روی دستگاه خودتان کلمات را می‌خواهد، نه در هیچ وب‌سایتی.' },
    { who: 'Airdrop-Claim.vip', ch: 'پنجره امضای کیف پول', msg: 'تبریک! شما برنده ۴۵۰ دالر جایزه شدید. روی Sign کلیک کنید (Permit2 — Unlimited USDT Allowance — کارمزد صفر).', scam: true, exp: 'تله Drainer! حتی اگر کارمزد صفر بنویسد، امضای Permit نامحدود اجازه خالی کردن کل موجودی را می‌دهد.' },
    { who: 'فایل TrustWallet_Pro.apk', ch: 'گروه واتس‌اپ', msg: 'دوستان نسخه جدید و بدون فیلتر تراست‌ولت را گذاشتم، سریع دانلود و کیف پولتان را وارد کنید!', scam: true, exp: 'فوق‌العاده خطرناک! اپلیکیشن‌های APK اشتراکی در تلگرام و واتس‌اپ اغلب بدافزار سرقت کلمات بازیابی هستند.' },
    { who: 'ساخت Watch-Only', ch: 'تنظیمات امن شما', msg: 'روی گوشی اصلی فقط آدرس عمومی (0x...) گاوصندوق خود را وارد می‌کنید تا بدون نیاز به کلید خصوصی موجودی را چک کنید.', scam: false, exp: 'کاملاً امن و هوشمندانه! با آدرس عمومی هیچ کس نمی‌تواند تراکنش برداشت امضا کند.' }
  ];
  const ch2ScamAnswers = {};
  document.getElementById('ch2ScamGrid').innerHTML = ch2Scams.map((s, i) => `
    <div class="phone-mock">
      <div class="phone-notch"></div>
      <div class="phone-header">
        <div class="phone-avatar"><svg class="icon icon-sm"><use href="#i-ch2-phone"></use></svg></div>
        <div><div style="font-size:0.84rem;font-weight:800">${s.who}</div><div style="font-size:0.72rem;color:var(--text-muted)">${s.ch}</div></div>
      </div>
      <div class="chat-bubble">${s.msg}</div>
      <div style="display:flex;gap:8px;margin-top:auto">
        <button class="btn btn-rose btn-sm" style="flex:1" data-c2scam="${i}" data-g="true">کلاهبرداری / خطر</button>
        <button class="btn btn-emerald btn-sm" style="flex:1" data-c2scam="${i}" data-g="false">امن است</button>
      </div>
      <div class="scam-fb" id="c2scfb-${i}"></div>
    </div>
  `).join('');
  view.querySelectorAll('[data-c2scam]').forEach(btn => btn.addEventListener('click', () => {
    const i = Number(btn.dataset.c2scam), ok = (btn.dataset.g === 'true') === ch2Scams[i].scam;
    ch2ScamAnswers[i] = ok;
    const fb = document.getElementById(`c2scfb-${i}`);
    fb.className = `scam-fb show ${ok ? 'ok' : 'bad'}`;
    fb.textContent = (ok ? 'درست! ' : 'دقت بیشتر! ') + ch2Scams[i].exp;
    document.getElementById('ch2ScamScore').textContent = `امتیاز شما: ${toFa(Object.values(ch2ScamAnswers).filter(Boolean).length)} از ۴`;
  }));

  /* =====================================================================
     8 Practical Missions
  ===================================================================== */
  const ch2Missions = [
    ['c2m1', 'در ابزار پیشنهاددهنده (درس ۲.۲)، نقشه تقسیم سرمایه خودتان را بررسی و یادداشت کنید'],
    ['c2m2', 'آزمایشگاه ترتیب ۱۲ کلمه (درس ۲.۳) را با موفقیت تکمیل کنید'],
    ['c2m3', 'امتیاز تست استحکام بکاپ (درس ۲.۴) را به بالای ۸۰ از ۱۰۰ برسانید'],
    ['c2m4', 'در شبیه‌ساز Revoke (درس ۲.۶) تمام مجوزهای خطرناک را باطل کنید'],
    ['c2m5', 'وب‌سایت رسمی کیف پول خود (trustwallet.com / metamask.io / rabby.io) را چک و بوکمارک کنید'],
    ['c2m6', 'ساختار ۳ کیف پول (گاوصندوق، عملیاتی، خط مقدم) را با کلمات بازیابی جداگانه طراحی کنید'],
    ['c2m7', 'به جای SMS، روی ایمیل اصلی و صرافی خود Authenticator فعال کنید'],
    ['c2m8', 'در آزمون جامع فصل دوم حداقل نمره ۸۰٪ (۷ از ۸) بگیرید']
  ];
  function renderCh2Missions() {
    document.getElementById('ch2MissionsList').innerHTML = ch2Missions.map(([id, title]) => `
      <div class="mission-row ${ch2DoneMissions.has(id) ? 'done' : ''}" data-c2mid="${id}">
        <div class="check-box"><svg class="icon icon-sm" style="width:14px;height:14px;stroke-width:3"><use href="#i-check"></use></svg></div>
        <div class="m-title" style="font-size:0.89rem;font-weight:700">${title}</div>
      </div>
    `).join('');
    view.querySelectorAll('[data-c2mid]').forEach(r => r.addEventListener('click', () => {
      const id = r.dataset.c2mid;
      if (ch2DoneMissions.has(id)) ch2DoneMissions.delete(id); else ch2DoneMissions.add(id);
      localStorage.setItem(CH2_KEYS.missions, JSON.stringify([...ch2DoneMissions]));
      renderCh2Missions();
    }));
    const pct = Math.round((ch2DoneMissions.size / ch2Missions.length) * 100);
    document.getElementById('ch2MissionPct').textContent = toFa(pct) + '٪';
    document.getElementById('ch2MissionBar').style.width = pct + '%';
    document.getElementById('ch2MissionBanner').classList.toggle('show', pct === 100);
  }
  document.getElementById('ch2GoQuizBtn').addEventListener('click', () => setCh2Lesson(9));
  renderCh2Missions();

  /* =====================================================================
     Comprehensive 8-Question Quiz
  ===================================================================== */
  const ch2QuizData = [
    ['اگر گوشی‌تان گم شود یا اپلیکیشن Trust Wallet را پاک کنید، آیا ارزهایتان از بین می‌رود؟', ['بله، همگی پاک می‌شوند', 'خیر، ارزها روی بلاکچین هستند و با ۱۲/۲۴ کلمه برمی‌گردند', 'فقط نصفش برمی‌گردد', 'باید به بانک مراجعه کرد'], 1, 'کیف پول فقط کلید و پنجره نمایش است؛ ارزهای واقعی همیشه روی بلاکچین ذخیره هستند.'],
    ['کدام روش ذخیره عبارت بازیابی بیشترین خطر هک را دارد؟', ['دو نسخه کاغذی در دو مکان', 'حکاکی روی واشر استیل', 'اسکرین‌شات در گالری یا ارسال در تلگرام Saved Messages', 'کیف پول سخت‌افزاری'], 2, 'ذخیره دیجیتال در گالری، گوگل فوتو یا تلگرام اصلی‌ترین دلیل خالی شدن کیف پول‌هاست.'],
    ['کاربرد اصلی «کلمه ۲۵ام (Passphrase)» چیست؟', ['تغییر رنگ اپلیکیشن', 'ساخت یک کیف پول مخفی و مجزا (کیف پول طعمه) برای امنیت مضاعف', 'حذف کارمزد انتقال', 'افزایش سرعت اینترنت'], 1, 'حتی اگر کسی ۲۴ کلمه روی کاغذ را بدزدد، بدون کلمه ۲۵ام به کیف پول واقعی شما دسترسی ندارد.'],
    ['چرا ساختن «Account 2» داخل همان کیف پول جایگزین استراتژی ۳ کیف پول واقعی نیست؟', ['چون کارمزدش زیاد است', 'چون هر دو از یک عبارت بازیابی واحد ساخته شده‌اند و با هک آن، هر دو خالی می‌شوند', 'چون رنگش فرق دارد', 'هیچ فرقی ندارد'], 1, 'دیوار امنیتی واقعی فقط زمانی ایجاد می‌شود که کیف پول‌ها ۱۲/۲۴ کلمه کاملاً جداگانه داشته باشند.'],
    ['اگر کسی ۱۲ کلمه را به هیچ کس نداده ولی USDT او ناگهان برداشت شده، محتمل‌ترین دلیل چیست؟', ['مشکل اینترنت', 'تایید مجوز نامحدود (Unlimited Approval / Permit) روی یک سایت جعلی', 'خاموش بودن بلوتوث', 'تغییر قیمت بیت‌کوین'], 1, 'قراردادهای مخرب با گرفتن مجوز برداشت، بدون نیاز به ۱۲ کلمه می‌توانند توکن شما را تخلیه کنند.'],
    ['برای بررسی و قطع مجوزهای خطرناک روی شبکه‌های اتریوم و BNB از کدام ابزار رسمی استفاده می‌شود؟', ['گروه‌های تلگرامی ناشناس', 'revoke.cash', 'فایل‌های APK ارسالی در واتس‌اپ', 'ایمیل به پشتیبانی'], 1, 'در revoke.cash می‌توانید تمام مجوزهای فعال را بررسی و موارد پرخطر را باطل کنید.'],
    ['روی شبکه‌های EVM (اتریوم، BNB، Arbitrum) اگر توکنی ارسال شده ولی در کیف پول دیده نمی‌شود، اولین کار چیست؟', ['کیف پول را برای همیشه حذف کنید', 'بررسی کنید آیا روی شبکه صحیح هستید و آدرس مشترک 0x را در اکسپلورر ببینید', 'دوباره پول بفرستید', '۱۲ کلمه را در یک سایت دیگر وارد کنید'], 1, 'بسیاری از شبکه‌های EVM آدرس 0x یکسان دارند؛ تغییر شبکه نمایش‌داده‌شده مشکل را حل می‌کند.'],
    ['هدف اصلی استفاده از حالت «Watch-Only Wallet» چیست؟', ['امضای سریع‌تر تراکنش', 'مشاهده موجودی و واریزی‌ها بدون قرار دادن کلید خصوصی روی گوشی روزمره', 'ارسال پول بدون کارمزد', 'بازیابی کلمه گم‌شده'], 1, 'Watch-Only فقط آدرس عمومی را دارد؛ پس حتی در صورت هک گوشی، هیچ برداشتی ممکن نیست.']
  ];
  let c2QAns = {}, c2QGraded = false;
  function renderCh2Quiz() {
    document.getElementById('ch2QuizWrap').innerHTML = ch2QuizData.map(([q, opts, ans, exp], qi) => `
      <div class="quiz-card">
        <div style="font-weight:800;font-size:0.93rem"><span class="chip chip-emerald" style="margin-left:8px">${toFa(qi + 1)}</span>${q}</div>
        <div class="quiz-opts">
          ${opts.map((o, oi) => {
            let c = 'quiz-opt';
            if (!c2QGraded && c2QAns[qi] === oi) c += ' selected';
            if (c2QGraded && oi === ans) c += ' correct';
            else if (c2QGraded && c2QAns[qi] === oi && oi !== ans) c += ' wrong';
            return `<button class="${c}" data-c2qi="${qi}" data-c2oi="${oi}" ${c2QGraded ? 'disabled' : ''}>${o}</button>`;
          }).join('')}
        </div>
        <div class="quiz-exp ${c2QGraded ? 'show' : ''}"><strong>توضیح:</strong> ${exp}</div>
      </div>
    `).join('');
    view.querySelectorAll('.quiz-opt').forEach(b => b.addEventListener('click', () => {
      if (c2QGraded) return;
      c2QAns[Number(b.dataset.c2qi)] = Number(b.dataset.c2oi);
      renderCh2Quiz();
    }));
  }
  document.getElementById('ch2GradeQuiz').addEventListener('click', () => {
    if (Object.keys(c2QAns).length < ch2QuizData.length) return toast('لطفاً به همه ۸ سوال پاسخ دهید');
    c2QGraded = true; renderCh2Quiz();
    const correct = ch2QuizData.filter((q, i) => c2QAns[i] === q[2]).length;
    const pct = Math.round((correct / ch2QuizData.length) * 100);
    const prev = Number(localStorage.getItem(CH2_KEYS.quizBest) || 0);
    if (pct > prev) localStorage.setItem(CH2_KEYS.quizBest, String(pct));
    if (pct >= 80) {
      ch2DoneMissions.add('c2m8');
      localStorage.setItem(CH2_KEYS.missions, JSON.stringify([...ch2DoneMissions]));
      renderCh2Missions();
    }
    document.getElementById('ch2QuizBanner').classList.add('show');
    document.getElementById('ch2QuizTitle').textContent = pct >= 80 ? 'عالی! فصل دوم را با تسلط کامل قبول شدید' : 'توضیحات را مرور کنید و دوباره امتحان دهید';
    document.getElementById('ch2QuizDesc').textContent = `${toFa(correct)} پاسخ درست از ${toFa(ch2QuizData.length)} سوال.`;
    document.getElementById('ch2QuizPct').textContent = toFa(pct) + '٪';
    document.getElementById('ch2QuizPct').style.color = pct >= 80 ? 'var(--emerald)' : 'var(--amber)';
  });
  document.getElementById('ch2ResetQuiz').addEventListener('click', () => {
    c2QAns = {}; c2QGraded = false;
    document.getElementById('ch2QuizBanner').classList.remove('show');
    renderCh2Quiz();
  });
  renderCh2Quiz();

  // Initialize Chapter 2 tabs/footers quietly on load
  renderCh2Tabs();
  renderCh2Footers();
  updateCh2Progress();
})();