/* =====================================================================
   Dari Crypto Academy — Chapter 3: Networks, Gas Fees & Zero-Mistake Transfers
   Modular auto-loaded workspace (10 deep lessons, 4 interactive labs,
   4 trap scenarios, 7 insider tricks, 8 missions, 8-question exam).
   Zero emojis — crisp inline SVG vector icons & illustrations only.
===================================================================== */
(function () {
  'use strict';

  const CH3_KEYS = {
    lessons: 'crypto_v2_ch3_lessons',
    missions: 'crypto_v2_ch3_missions',
    quizBest: 'crypto_v2_ch3_quiz_best'
  };

  // Safe fallbacks if globals exist
  const _toFa = v => (typeof window.toFa === 'function' ? window.toFa(v) : String(v).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]));
  const _toast = msg => (typeof window.toast === 'function' ? window.toast(msg) : console.log(msg));
  const _hash = s => (typeof window.sha256 === 'function' ? window.sha256(s) : Math.abs(s.split('').reduce((a, c) => ((a << 5) - a + c.charCodeAt(0)) | 0, 0)).toString(16).padStart(64, 'a'));

  // Scoped styles for Chapter 3 (matches both Light & Dark mode seamlessly)
  const style = document.createElement('style');
  style.textContent = `
    .ch3-table-wrap {
      overflow-x: auto;
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      background: var(--bg-surface);
      margin-bottom: 18px;
    }
    .ch3-table {
      width: 100%;
      border-collapse: collapse;
      min-width: 720px;
      font-size: 0.84rem;
    }
    .ch3-table th, .ch3-table td {
      padding: 12px 14px;
      text-align: right;
      border-bottom: 1px solid var(--border);
      vertical-align: top;
    }
    .ch3-table thead th {
      background: var(--bg-subtle);
      color: var(--text-muted);
      font-weight: 800;
      font-size: 0.78rem;
    }
    .ch3-table tbody tr:last-child td { border-bottom: none; }
    .ch3-detail-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 14px;
      margin-top: 14px;
    }
    .ch3-card {
      background: var(--bg-subtle);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      padding: 18px 20px;
      line-height: 1.76;
    }
    .ch3-card h4 { font-size: 0.96rem; font-weight: 800; margin-bottom: 6px; }
    .ch3-card ul { padding-right: 18px; color: var(--text-secondary); font-size: 0.85rem; }
    .ch3-card li { margin-bottom: 5px; }
    .ch3-fee-row {
      display: grid;
      grid-template-columns: 145px 1fr 110px;
      gap: 12px;
      align-items: center;
      padding: 10px 12px;
      border-radius: 12px;
      background: var(--bg-surface);
      border: 1px solid var(--border);
      margin-bottom: 8px;
    }
    .ch3-fee-row.best {
      border-color: var(--emerald-border);
      background: var(--emerald-soft);
    }
    .ch3-fee-row.bad {
      border-color: var(--rose-border);
    }
    .ch3-explorer {
      background: var(--bg-surface);
      border: 1.5px solid var(--border-strong);
      border-radius: 18px;
      padding: 20px;
      box-shadow: var(--shadow-xs);
    }
    .ch3-exp-row {
      display: grid;
      grid-template-columns: 180px 1fr;
      gap: 12px;
      padding: 10px 0;
      border-bottom: 1px solid var(--border);
      font-size: 0.85rem;
      align-items: center;
    }
    .ch3-exp-row:last-child { border-bottom: none; }
    .ch3-exp-key { color: var(--text-muted); font-weight: 700; }
    .ch3-rescue-tab {
      padding: 12px 14px;
      border-radius: 12px;
      border: 1px solid var(--border);
      background: var(--bg-surface);
      color: var(--text-secondary);
      font-family: inherit;
      font-size: 0.84rem;
      font-weight: 700;
      text-align: right;
      cursor: pointer;
      transition: all 0.16s ease;
    }
    .ch3-rescue-tab:hover { border-color: var(--blue-border); color: var(--text-primary); }
    .ch3-rescue-tab.active {
      background: var(--blue-soft);
      border-color: var(--blue);
      color: var(--blue);
    }
    .ch3-check-pill {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 10px 13px;
      border-radius: 11px;
      background: var(--bg-surface);
      border: 1px solid var(--border);
      font-size: 0.83rem;
      margin-bottom: 8px;
    }
    .ch3-check-pill.ok { border-color: var(--emerald-border); background: var(--emerald-soft); }
    .ch3-check-pill.err { border-color: var(--rose-border); background: var(--rose-soft); }
    .ch3-step-row {
      display: flex;
      gap: 13px;
      align-items: flex-start;
      padding: 14px 16px;
      background: var(--bg-surface);
      border: 1px solid var(--border);
      border-radius: 13px;
      margin-bottom: 10px;
    }
    .ch3-step-badge {
      width: 30px;
      height: 30px;
      border-radius: 9px;
      background: var(--indigo-soft);
      color: var(--indigo);
      font-weight: 900;
      display: grid;
      place-items: center;
      flex-shrink: 0;
      font-size: 0.84rem;
    }
    @media (max-width: 720px) {
      .ch3-detail-grid { grid-template-columns: 1fr; }
      .ch3-fee-row { grid-template-columns: 1fr; gap: 6px; }
      .ch3-exp-row { grid-template-columns: 1fr; gap: 4px; }
    }
  `;
  document.head.appendChild(style);

  // Extra crisp SVG icons for Chapter 3
  const svgSprite = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svgSprite.setAttribute('style', 'display:none');
  svgSprite.innerHTML = `
    <symbol id="i-ch3-send" viewBox="0 0 24 24"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></symbol>
    <symbol id="i-ch3-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></symbol>
    <symbol id="i-ch3-life" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><path d="m4.93 4.93 4.24 4.24"/><path d="m14.83 9.17 4.24-4.24"/><path d="m14.83 14.83 4.24 4.24"/><path d="m9.17 14.83-4.24 4.24"/></symbol>
    <symbol id="i-ch3-bridge" viewBox="0 0 24 24"><path d="M2 18h20"/><path d="M4 18V9"/><path d="M20 18V9"/><path d="M4 12c4-5 12-5 16 0"/><path d="M8 10v8"/><path d="M12 8.5V18"/><path d="M16 10v8"/></symbol>
    <symbol id="i-ch3-fuel" viewBox="0 0 24 24"><line x1="3" x2="15" y1="22" y2="22"/><line x1="4" x2="14" y1="9" y2="9"/><path d="M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18"/><path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2a2 2 0 0 0 2-2V9.83a2 2 0 0 0-.59-1.42L18 5"/></symbol>
  `;
  document.body.prepend(svgSprite);

  const ch3Lessons = [
    { title: 'آناتومی واقعی تراکنش', icon: 'i-ch3-send' },
    { title: 'نقشه شبکه‌ها (L1 و L2)', icon: 'i-layers' },
    { title: 'گس‌فی و انرژی ترون', icon: 'i-ch3-fuel' },
    { title: 'شبیه‌ساز ارسال امن', icon: 'i-shield' },
    { title: 'بلاک‌اکسپلورر و TXID', icon: 'i-ch3-search' },
    { title: 'پل‌ها (Bridges) و Wrapped', icon: 'i-ch3-bridge' },
    { title: 'نجات تراکنش گیرکرده', icon: 'i-ch3-life' },
    { title: '۷ راز کاهش کارمزد', icon: 'i-sparkles' },
    { title: 'تله‌های ارسال و ۸ تمرین', icon: 'i-target' },
    { title: 'آزمون جامع فصل ۳', icon: 'i-award' }
  ];

  let ch3Current = 0;
  let ch3DoneLessons = new Set(JSON.parse(localStorage.getItem(CH3_KEYS.lessons) || '[]'));
  let ch3DoneMissions = new Set(JSON.parse(localStorage.getItem(CH3_KEYS.missions) || '[]'));

  const contentPad = document.querySelector('.content-pad');
  const view = document.createElement('section');
  view.className = 'view';
  view.id = 'viewChapter3';

  view.innerHTML = `
    <div class="chapter-header-card">
      <div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <span class="chip chip-blue">فصل ۳ از ۱۰ • نسخه جامع و عملی</span>
          <span class="chip chip-emerald" id="ch3StatusBadge">انتقال بی‌خطا</span>
        </div>
        <h1>شبکه‌ها، گس‌فی (Gas Fee) و انتقال بدون اشتباه</h1>
      </div>
      <div style="min-width:210px">
        <div style="display:flex;justify-content:space-between;font-size:0.8rem;font-weight:700;margin-bottom:6px">
          <span>پیشرفت فصل سوم</span>
          <span id="ch3ProgressText">۰٪</span>
        </div>
        <div class="bar-track"><div class="bar-fill" id="ch3ProgressBar" style="width:0%"></div></div>
      </div>
    </div>

    <div class="lesson-tabs-strip" id="ch3TabsStrip"></div>

    <!-- ============================================================
         LESSON 3.1: Anatomy of a Crypto Transaction
    ============================================================ -->
    <div class="lesson-panel active" data-ch3-panel="0">
      <div class="lesson-head">
        <span class="chip chip-blue">درس ۱ از ۱۰ • درک عمیق</span>
        <h2>آناتومی واقعی یک تراکنش: از کلیک Send تا رسیدن پول!</h2>
        <p>وقتی روی دکمه <strong>Send</strong> می‌زنید، پول در یک مسیر ۵ مرحله‌ای شفاف و رمزنگاری‌شده حرکت می‌کند. شناخت همین ۵ مرحله باعث می‌شود هرگز با دیدن کلمه <span class="ltr mono">Pending</span> نترسید و هیچ‌وقت فریب اسکرین‌شات جعلی را نخورید!</p>
      </div>

      <div class="illustration-box">
        <svg viewBox="0 0 780 155" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="16" y="34" width="132" height="82" rx="16" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
          <text x="82" y="68" text-anchor="middle" font-family="Vazirmatn" font-size="12.5" font-weight="900" fill="#1e3a8a">۱. امضای تراکنش</text>
          <text x="82" y="88" text-anchor="middle" font-family="Vazirmatn" font-size="10.5" fill="#475569">تایید با کلید خصوصی</text>
          <text x="82" y="103" text-anchor="middle" font-family="JetBrains Mono" font-size="9.5" fill="#2563eb">Sign Locally</text>

          <path d="M148 75H174" stroke="#64748b" stroke-width="2.5" stroke-dasharray="4 4"/>

          <rect x="174" y="34" width="132" height="82" rx="16" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
          <text x="240" y="68" text-anchor="middle" font-family="Vazirmatn" font-size="12.5" font-weight="900" fill="#92400e">۲. صف انتظار</text>
          <text x="240" y="88" text-anchor="middle" font-family="Vazirmatn" font-size="10.5" fill="#78350f">وضعیت: در انتظار</text>
          <text x="240" y="103" text-anchor="middle" font-family="JetBrains Mono" font-size="9.5" fill="#d97706">Mempool / Pending</text>

          <path d="M306 75H332" stroke="#64748b" stroke-width="2.5" stroke-dasharray="4 4"/>

          <rect x="332" y="34" width="132" height="82" rx="16" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
          <text x="398" y="68" text-anchor="middle" font-family="Vazirmatn" font-size="12.5" font-weight="900" fill="#3730a3">۳. قرار در بلاک</text>
          <text x="398" y="88" text-anchor="middle" font-family="Vazirmatn" font-size="10.5" fill="#4338ca">توسط ماینر/ولیدیتور</text>
          <text x="398" y="103" text-anchor="middle" font-family="JetBrains Mono" font-size="9.5" fill="#4f46e5">1st Confirmation</text>

          <path d="M464 75H490" stroke="#64748b" stroke-width="2.5" stroke-dasharray="4 4"/>

          <rect x="490" y="34" width="132" height="82" rx="16" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
          <text x="556" y="68" text-anchor="middle" font-family="Vazirmatn" font-size="12.5" font-weight="900" fill="#065f46">۴. تأییدهای بعدی</text>
          <text x="556" y="88" text-anchor="middle" font-family="Vazirmatn" font-size="10.5" fill="#047857">افزایش امنیت ثبت</text>
          <text x="556" y="103" text-anchor="middle" font-family="JetBrains Mono" font-size="9.5" fill="#059669">Confirmations</text>

          <path d="M622 75H648" stroke="#059669" stroke-width="3"/>

          <rect x="648" y="34" width="116" height="82" rx="16" fill="#059669"/>
          <text x="706" y="68" text-anchor="middle" font-family="Vazirmatn" font-size="12.5" font-weight="900" fill="#fff">۵. قطعی شد</text>
          <text x="706" y="88" text-anchor="middle" font-family="Vazirmatn" font-size="10.5" fill="#d1fae5">غیرقابل برگشت</text>
          <text x="706" y="103" text-anchor="middle" font-family="JetBrains Mono" font-size="9.5" fill="#ecfdf5">Finalized</text>
        </svg>
      </div>

      <div class="ch3-table-wrap">
        <table class="ch3-table">
          <thead>
            <tr>
              <th>اصطلاح فنی</th>
              <th>معنی ساده به دری</th>
              <th>چرا دانستنش برای شما ضروری است؟</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong class="ltr mono">TXID / TxHash</strong></td>
              <td>کد رهگیری و رسید یکتای تراکنش</td>
              <td>تنها مدرک واقعی ارسال پول! در معامله با صراف یا P2P فقط <span class="ltr mono">TXID</span> را قبول کنید، نه اسکرین‌شات.</td>
            </tr>
            <tr>
              <td><strong class="ltr mono">Pending</strong></td>
              <td>در صف انتظار تایید شبکه</td>
              <td>یعنی پول هنوز نه گم شده و نه قطعی رسیده. معمولاً اگر کارمزد کم باشد طولانی‌تر می‌شود.</td>
            </tr>
            <tr>
              <td><strong class="ltr mono">Confirmations</strong></td>
              <td>تعداد بلاک‌هایی که روی تراکنش شما ساخته شده</td>
              <td>مثلاً صرافی برای بیت‌کوین ۲ تایید (حدود ۲۰ دقیقه) و برای TRC20 حدود ۲۰ تایید (حدود ۱ دقیقه) می‌خواهد تا موجودی را قابل برداشت کند.</td>
            </tr>
            <tr>
              <td><strong class="ltr mono">Nonce</strong></td>
              <td>شماره نوبت تراکنش‌های آدرس شما</td>
              <td>اگر تراکنش شماره ۵ گیر کند، تراکنش شماره ۶ و ۷ هم منتظر می‌مانند تا شماره ۵ تایید یا لغو شود!</td>
            </tr>
            <tr>
              <td><strong class="ltr mono">Failed / Reverted</strong></td>
              <td>تراکنش رد شده یا لغو شده توسط قرارداد هوشمند</td>
              <td><strong>پول اصلی شما داخل کیف پول می‌ماند</strong>، ولی کارمزد (گس‌فی) شبکه برای تلاش انجام‌شده کسر می‌شود.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="callout">
        <svg class="icon" style="color:var(--blue);margin-top:2px"><use href="#i-info"></use></svg>
        <div>
          <h4>نکته حیاتی در بازار حواله و P2P افغانستان</h4>
          <p>در کریپتو دکمه «برگشت زدن پرداخت» (مثل کارت بانکی) وجود ندارد! وقتی یک تراکنش <span class="ltr mono">Confirmed / Finalized</span> شد، حتی رئیس بایننس یا سازنده شبکه هم نمی‌تواند آن را برگرداند. پس همیشه <strong>قبل از امضا</strong> چک کنید، نه بعد از آن.</p>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 3.2: Complete Networks Map (Layer 1 vs Layer 2)
    ============================================================ -->
    <div class="lesson-panel" data-ch3-panel="1">
      <div class="lesson-head">
        <span class="chip chip-blue">درس ۲ از ۱۰ • نقشه کامل شبکه‌ها</span>
        <h2>تفاوت لایه ۱ (<span class="ltr mono">Layer 1</span>) و لایه ۲ (<span class="ltr mono">Layer 2</span>) و تمام شبکه‌های مهم</h2>
        <p>اگر این جدول را یک بار درست یاد بگیرید، دیگر هیچ‌وقت بین شبکه‌هایی مثل <span class="ltr mono">ERC20</span>، <span class="ltr mono">TRC20</span>، <span class="ltr mono">BEP20</span>، <span class="ltr mono">Arbitrum</span> و <span class="ltr mono">Solana</span> گیج نمی‌شوید.</p>
      </div>

      <div class="illustration-box">
        <svg viewBox="0 0 740 165" fill="none" xmlns="http://www.w3.org/2000/svg">
          <!-- Layer 2 expressways -->
          <rect x="40" y="14" width="196" height="52" rx="14" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
          <text x="138" y="38" text-anchor="middle" font-family="JetBrains Mono" font-size="12" font-weight="700" fill="#3730a3">Arbitrum (Layer 2)</text>
          <text x="138" y="55" text-anchor="middle" font-family="Vazirmatn" font-size="10.5" fill="#4338ca">سریع • حدود $0.02</text>

          <rect x="272" y="14" width="196" height="52" rx="14" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
          <text x="370" y="38" text-anchor="middle" font-family="JetBrains Mono" font-size="12" font-weight="700" fill="#1d4ed8">Base (Layer 2)</text>
          <text x="370" y="55" text-anchor="middle" font-family="Vazirmatn" font-size="10.5" fill="#1e40af">سریع • حدود $0.01</text>

          <rect x="504" y="14" width="196" height="52" rx="14" fill="#fff1f2" stroke="#e11d48" stroke-width="2"/>
          <text x="602" y="38" text-anchor="middle" font-family="JetBrains Mono" font-size="12" font-weight="700" fill="#be123c">Optimism (Layer 2)</text>
          <text x="602" y="55" text-anchor="middle" font-family="Vazirmatn" font-size="10.5" fill="#9f1239">سریع • حدود $0.02</text>

          <!-- Pillars connecting to L1 -->
          <path d="M138 66V96M370 66V96M602 66V96" stroke="#475569" stroke-width="3" stroke-dasharray="4 4"/>

          <!-- Layer 1 highway -->
          <rect x="40" y="96" width="660" height="54" rx="16" fill="#0f172a"/>
          <text x="370" y="122" text-anchor="middle" font-family="Vazirmatn" font-size="13.5" font-weight="900" fill="#fff">لایه ۱: شبکه اصلی اتریوم (Ethereum Mainnet — ERC20)</text>
          <text x="370" y="140" text-anchor="middle" font-family="Vazirmatn" font-size="10.5" fill="#cbd5e1">امنیت نهایی بالا • اما شلوغ‌تر و گران‌تر — لایه دوم‌ها تراکنش‌ها را دسته‌ای اینجا ثبت می‌کنند</text>
        </svg>
      </div>

      <div class="ch3-table-wrap">
        <table class="ch3-table">
          <thead>
            <tr>
              <th>نام شبکه / استاندارد</th>
              <th>نوع</th>
              <th>کوین گس‌فی</th>
              <th>شکل آدرس</th>
              <th>کارمزد معمول</th>
              <th>نکته مهم (Memo / ویژگی)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Bitcoin (<span class="ltr mono">BTC</span>)</strong></td>
              <td>لایه ۱</td>
              <td class="ltr mono">BTC</td>
              <td class="ltr mono">bc1q... / 1... / 3...</td>
              <td>۱ تا ۱۰+ دالر</td>
              <td>امن‌ترین شبکه؛ برای پرداخت خرد از <span class="ltr mono">Lightning</span> استفاده می‌شود.</td>
            </tr>
            <tr>
              <td><strong>Ethereum (<span class="ltr mono">ERC20</span>)</strong></td>
              <td>لایه ۱</td>
              <td class="ltr mono">ETH</td>
              <td class="ltr mono">0x...</td>
              <td>۲ تا ۲۰+ دالر</td>
              <td>مادر دیفای؛ مناسب مبالغ بزرگ و نگهداری امن.</td>
            </tr>
            <tr>
              <td><strong>Tron (<span class="ltr mono">TRC20</span>)</strong></td>
              <td>لایه ۱</td>
              <td class="ltr mono">TRX</td>
              <td class="ltr mono">T...</td>
              <td>۱.۵ تا ۴ دالر (یا کمتر با Energy)</td>
              <td>رایج‌ترین شبکه انتقال <span class="ltr mono">USDT</span> بین صرافان و کاربران افغان.</td>
            </tr>
            <tr>
              <td><strong>BNB Chain (<span class="ltr mono">BEP20</span>)</strong></td>
              <td>لایه ۱</td>
              <td class="ltr mono">BNB</td>
              <td class="ltr mono">0x...</td>
              <td>۰.۰۳ تا ۰.۲۰ دالر</td>
              <td>آدرسش شبیه اتریوم است! فقط در انتخاب شبکه دقت کنید.</td>
            </tr>
            <tr>
              <td><strong>Arbitrum / Base / OP</strong></td>
              <td>لایه ۲ اتریوم</td>
              <td class="ltr mono">ETH</td>
              <td class="ltr mono">0x...</td>
              <td>۰.۰۰۵ تا ۰.۱۰ دالر</td>
              <td>بسیار ارزان و سریع با امنیت پشتوانه اتریوم.</td>
            </tr>
            <tr>
              <td><strong>Solana (<span class="ltr mono">SPL</span>)</strong></td>
              <td>لایه ۱</td>
              <td class="ltr mono">SOL</td>
              <td class="ltr mono">حروف تصادفی (بدون 0x)</td>
              <td>کمتر از ۰.۰۱ دالر</td>
              <td>فوق‌العاده سریع؛ همیشه حداقل ۰.۰۲ SOL برای گس و Rent نگه دارید.</td>
            </tr>
            <tr>
              <td><strong>TON (<span class="ltr mono">Jetton</span>)</strong></td>
              <td>لایه ۱</td>
              <td class="ltr mono">TON</td>
              <td class="ltr mono">UQ... / EQ...</td>
              <td>۰.۰۵ تا ۰.۲۰ دالر</td>
              <td><strong>هشدار:</strong> در واریز به صرافی معمولاً به <span class="ltr mono">Memo / Comment</span> نیاز دارد!</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="ch3-detail-grid">
        <div class="ch3-card">
          <h4>تفاوت <span class="ltr mono">ERC20</span> با <span class="ltr mono">BEP20</span> در یک جمله:</h4>
          <p style="font-size:0.86rem;color:var(--text-secondary)">هر دو از کد <span class="ltr mono">0x...</span> استفاده می‌کنند چون هر دو EVM-Compatible هستند؛ اما دفتر حسابشان کاملاً جداست! مثل دو خانه با شماره پلاک مشابه در دو شهر مختلف.</p>
        </div>
        <div class="ch3-card">
          <h4>تفاوت <span class="ltr mono">TRC20</span> با <span class="ltr mono">ERC20</span>:</h4>
          <p style="font-size:0.86rem;color:var(--text-secondary)">آدرس <span class="ltr mono">TRC20</span> همیشه با <strong>T</strong> شروع می‌شود و برای گس نیاز به <strong>TRX</strong> دارد؛ آدرس <span class="ltr mono">ERC20</span> با <strong>0x</strong> شروع می‌شود و نیاز به <strong>ETH</strong> دارد.</p>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 3.3: Gas Fee Mastery + Tron Energy + Calculator Lab #1
    ============================================================ -->
    <div class="lesson-panel" data-ch3-panel="2">
      <div class="lesson-head">
        <span class="chip chip-emerald">درس ۳ از ۱۰ • آزمایشگاه زنده #۱</span>
        <h2>درک واقعی گس‌فی (<span class="ltr mono">Gas Fee</span>) و انرژی ترون + ماشین‌حساب هوشمند</h2>
        <p>چرا وقتی ۲۰۰ دالر <span class="ltr mono">USDT</span> داخل کیف پول دارید باز هم پیام <em>«موجودی کافی نیست»</em> می‌دهد؟ چون کارمزد شبکه با <strong>کوین اصلی آن شبکه</strong> (TRX، ETH، BNB، SOL) پرداخت می‌شود، نه با خود USDT!</p>
      </div>

      <div class="ch3-detail-grid" style="margin-bottom:20px">
        <div class="ch3-card">
          <h4>فرمول ساده گس‌فی (مثال موتر و بنزین)</h4>
          <p style="font-size:0.85rem;color:var(--text-secondary);margin-bottom:8px">
            <strong><span class="ltr mono">Fee = Gas Units × Gas Price</span></strong>
          </p>
          <ul>
            <li><strong><span class="ltr mono">Gas Limit / Units</span>:</strong> مقدار انرژی لازم برای یک کار (مثلاً ارسال ETH ساده = ۲۱,۰۰۰ واحد؛ ارسال توکن USDT یا سواپ = بیشتر!).</li>
            <li><strong><span class="ltr mono">Gas Price (Gwei)</span>:</strong> قیمت هر واحد بنزین در آن ساعت! در شلوغی بازار قیمت بنزین بالا می‌رود.</li>
          </ul>
        </div>
        <div class="ch3-card">
          <h4>نکته طلایی ترون: <span class="ltr mono">Energy & Bandwidth</span></h4>
          <ul>
            <li>در شبکه ترون (TRC20)، ارسال <span class="ltr mono">USDT</span> به <strong>حدود ۶۵,۰۰۰ تا ۱۳۰,۰۰۰ Energy</strong> نیاز دارد (اگر گیرنده تا به حال USDT نداشته باشد، دوبرابر مصرف می‌شود!).</li>
            <li>اگر Energy نداشته باشید، شبکه از موجودی <strong>TRX</strong> شما می‌سوزاند (معمولاً چند دالر).</li>
            <li><strong>راه‌حل حرفه‌ای:</strong> اگر دائماً USDT روی ترون می‌فرستید، با استیک TRX یا اجاره Energy از سرویس‌های معتبر می‌توانید کارمزد را <strong>۵۰٪ تا ۷۵٪ کاهش دهید</strong> (جزئیات امنیتی در درس ۳.۸).</li>
          </ul>
        </div>
      </div>

      <!-- Interactive Lab #1: Smart Fee & Network Optimizer -->
      <div class="sub-card" style="background:var(--bg-surface)">
        <div class="lab-bar">
          <div>
            <h3 style="margin:0">ماشین‌حساب هوشمند مقایسه کارمزد شبکه‌ها</h3>
            <p style="font-size:0.82rem;color:var(--text-muted)">مبلغ و وضعیت شلوغی شبکه را انتخاب کنید تا ببینید چه درصدی از پولتان صرف کارمزد می‌شود و کدام شبکه به‌صرفه‌تر است.</p>
          </div>
          <span class="chip chip-emerald" id="ch3BestNetChip">بهترین انتخاب: ...</span>
        </div>

        <div class="grid-3" style="margin-bottom:18px">
          <div class="field">
            <label for="ch3FeeAmount">مبلغ انتقال (دالر)</label>
            <input type="number" min="1" step="any" id="ch3FeeAmount" class="input mono" value="50" />
          </div>
          <div class="field">
            <label for="ch3FeeTraffic">وضعیت ترافیک شبکه</label>
            <select id="ch3FeeTraffic" class="input">
              <option value="low">خلوت (صبح زود / آخر هفته)</option>
              <option value="normal" selected>عادی (میانگین روزانه)</option>
              <option value="high">شلوغ (نوسان شدید بازار)</option>
            </select>
          </div>
          <div class="field">
            <label for="ch3FeeFrom">نوع مبدأ</label>
            <select id="ch3FeeFrom" class="input">
              <option value="wallet" selected>کیف پول شخصی (کارمزد شبکه)</option>
              <option value="exchange">برداشت از صرافی (کارمزد ثابت صرافی)</option>
            </select>
          </div>
        </div>

        <div id="ch3FeeResults"></div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 3.4: Anti-Mistake Transfer Simulator (Lab #2)
    ============================================================ -->
    <div class="lesson-panel" data-ch3-panel="3">
      <div class="lesson-head">
        <span class="chip chip-emerald">درس ۴ از ۱۰ • آزمایشگاه زنده #۲</span>
        <h2>شبیه‌ساز کامل «قبل از ارسال تایید کن!» (Zero-Mistake Transfer Lab)</h2>
        <p>دستورالعمل گیرنده را دقیق بخوانید، فرم انتقال را درست پر کنید و دکمه ارسال را بزنید. اگر حتی یک اشتباه کوچک (مثل شبکه ناهمسان، آدرس مسموم‌شده یا نبود <span class="ltr mono">Memo</span>) باشد، شبیه‌ساز دقیقاً می‌گوید چه بلایی سر پولتان می‌آمد!</p>
      </div>

      <div class="grid-2" style="align-items:start">
        <!-- Recipient Instructions Card -->
        <div class="ch3-card" style="background:var(--bg-surface);border:1.5px solid var(--blue-border)">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px">
            <h4 style="margin:0;color:var(--blue)">درخواست واقعی گیرنده</h4>
            <button class="btn btn-secondary btn-sm" id="ch3SimNextCase"><svg class="icon icon-sm"><use href="#i-refresh"></use></svg>سناریو جدید</button>
          </div>
          <div id="ch3SimPrompt" style="font-size:0.87rem;line-height:1.85"></div>
        </div>

        <!-- Sender Form -->
        <div class="ch3-card" style="background:var(--bg-surface)">
          <h4 style="margin-bottom:12px">فرم ارسال از کیف پول شما</h4>
          <div class="grid-2" style="gap:10px;margin-bottom:10px">
            <div class="field">
              <label for="ch3SimNet">انتخاب شبکه</label>
              <select id="ch3SimNet" class="input mono">
                <option value="TRC20">TRC20 (Tron)</option>
                <option value="BEP20">BEP20 (BNB)</option>
                <option value="ERC20">ERC20 (Ethereum)</option>
                <option value="TON">TON Network</option>
              </select>
            </div>
            <div class="field">
              <label for="ch3SimAmt">مبلغ ارسال (USDT)</label>
              <input type="number" id="ch3SimAmt" class="input mono" value="10" />
            </div>
          </div>

          <div class="field" style="margin-bottom:10px">
            <label for="ch3SimAddr">انتخاب آدرس مقصد (دقت کنید — آدرس تله‌ای هم هست!)</label>
            <select id="ch3SimAddr" class="input mono" style="font-size:0.78rem"></select>
          </div>

          <div class="field" style="margin-bottom:12px">
            <label for="ch3SimMemo">کد Memo / Tag (در صورت نیاز شبکه)</label>
            <input type="text" id="ch3SimMemo" class="input mono" placeholder="مثلاً: 482910 (یا خالی بگذارید)" />
          </div>

          <div class="ch3-check-pill" style="cursor:pointer" id="ch3SimTestToggle">
            <span style="font-weight:700">آیا قبل از مبلغ اصلی، اول یک تست کوچک می‌فرستید؟</span>
            <input type="checkbox" id="ch3SimTestCheck" style="width:18px;height:18px;cursor:pointer" />
          </div>

          <button class="btn btn-primary" id="ch3SimSendBtn" style="width:100%;margin-top:8px">
            <svg class="icon icon-sm"><use href="#i-ch3-send"></use></svg>
            بررسی و ارسال تراکنش آزمایشی
          </button>

          <div id="ch3SimFeedback" style="margin-top:14px"></div>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 3.5: Block Explorers & Real vs Fake Receipt (Lab #3)
    ============================================================ -->
    <div class="lesson-panel" data-ch3-panel="4">
      <div class="lesson-head">
        <span class="chip chip-blue">درس ۵ از ۱۰ • آزمایشگاه زنده #۳</span>
        <h2>بلاک‌اکسپلوررها و ردیابی <span class="ltr mono">TXID</span> (مچ کلاهبردار را بگیرید!)</h2>
        <p>بلاک‌اکسپلورر مثل گوگلِ بلاکچین است: هر تراکنش در تاریخ دنیا به صورت عمومی و غیرقابل جعل آنجاست. یاد بگیرید چطور در ۵ ثانیه یک رسید واقعی را از رسید جعلی تشخیص دهید!</p>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px">
        <span class="chip chip-blue ltr mono">mempool.space (BTC)</span>
        <span class="chip chip-blue ltr mono">etherscan.io (ETH)</span>
        <span class="chip chip-blue ltr mono">tronscan.org (TRC20)</span>
        <span class="chip chip-blue ltr mono">bscscan.com (BEP20)</span>
        <span class="chip chip-blue ltr mono">arbiscan.io (ARB)</span>
        <span class="chip chip-blue ltr mono">solscan.io (SOL)</span>
        <span class="chip chip-blue ltr mono">tonviewer.com (TON)</span>
      </div>

      <div class="segmented">
        <button class="seg-btn active" data-ch3-exp="real">نمونه رسید واقعی و معتبر</button>
        <button class="seg-btn" data-ch3-exp="fake">نمونه تله «USDT جعلی / ناقص»</button>
      </div>

      <div class="ch3-explorer" id="ch3ExplorerView"></div>

      <div class="callout emerald">
        <svg class="icon" style="color:var(--emerald);margin-top:2px"><use href="#i-shield"></use></svg>
        <div>
          <h4>فرمول ۴ ثانیه‌ای بررسی هر <span class="ltr mono">TXID</span> که برایتان می‌فرستند:</h4>
          <p><strong>(۱)</strong> وضعیت باید <span class="ltr mono">Success / Confirmed</span> باشد. <strong>(۲)</strong> آدرس <span class="ltr mono">To</span> دقیقاً با آدرس شما برابر باشد. <strong>(۳)</strong> نام و <strong>قرارداد هوشمند (Contract)</strong> توکن رسمی باشد. <strong>(۴)</strong> عدد <span class="ltr mono">Amount</span> دقیقاً مطابق معامله باشد.</p>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 3.6: Bridges & Wrapped Tokens
    ============================================================ -->
    <div class="lesson-panel" data-ch3-panel="5">
      <div class="lesson-head">
        <span class="chip chip-blue">درس ۶ از ۱۰ • انتقال بین شبکه‌ها</span>
        <h2>پل‌های بلاکچین (<span class="ltr mono">Bridges</span>) و توکن‌های <span class="ltr mono">Wrapped</span></h2>
        <p>فرض کنید <span class="ltr mono">USDT</span> شما روی شبکه <span class="ltr mono">BEP20</span> است ولی فروشنده فقط <span class="ltr mono">TRC20</span> قبول می‌کند! دو راه درست برای جابه‌جایی بین شبکه‌ها وجود دارد:</p>
      </div>

      <div class="ch3-detail-grid" style="margin-bottom:20px">
        <div class="ch3-card" style="border-color:var(--emerald-border)">
          <span class="chip chip-emerald" style="margin-bottom:8px">روش ۱: ساده‌ترین برای تازه‌کارها</span>
          <h4>تبدیل شبکه از طریق صرافی معتبر</h4>
          <ul>
            <li><span class="ltr mono">USDT</span> را روی شبکه <span class="ltr mono">BEP20</span> به حساب خودتان در یک صرافی معتبر (مثل Binance یا Bybit) واریز کنید.</li>
            <li>وقتی نشست، هیچ تبدیل اضافه لازم نیست! فقط هنگام <strong>Withdraw</strong> شبکه مقصد را <span class="ltr mono">TRC20</span> انتخاب کنید.</li>
            <li><strong>مزیت:</strong> فوق‌العاده ساده، کم‌ریسک و قابل اعتماد برای انتقال بین شبکه‌های غیرمشابه (مثل BEP20 به TRC20).</li>
          </ul>
        </div>

        <div class="ch3-card" style="border-color:var(--blue-border)">
          <span class="chip chip-blue" style="margin-bottom:8px">روش ۲: بدون صرافی متمرکز (DeFi)</span>
          <h4>استفاده از پل بلاکچین (<span class="ltr mono">Bridge</span>)</h4>
          <ul>
            <li>ابزارهایی مثل <strong>Across</strong>، <strong>Stargate</strong>، <strong>Jumper (Li.Fi)</strong> و پل رسمی <strong>Arbitrum/Base</strong> ارز را بین شبکه‌های مختلف منتقل می‌کنند.</li>
            <li><strong>نحوه کار ساده:</strong> توکن را در شبکه اول قفل می‌کند و معادلش را در شبکه دوم آزاد می‌سازد.</li>
            <li><strong>هشدار:</strong> پل‌ها به دلیل حجم بالای نقدینگی، در تاریخ کریپتو یکی از بزرگ‌ترین اهداف هکرها بوده‌اند. فقط از پل‌های بزرگ و رسمی استفاده کنید و لینک را از Google نه، بلکه از <span class="ltr mono">defillama.com</span> یا بوکمارک خودتان باز کنید!</li>
          </ul>
        </div>
      </div>

      <div class="ch3-card">
        <h4>توکن <span class="ltr mono">Wrapped</span> (مثل <span class="ltr mono">WBTC</span> و <span class="ltr mono">WETH</span>) دقیقاً چیست؟</h4>
        <p style="font-size:0.86rem;color:var(--text-secondary)">
          بیت‌کوین اصلی روی شبکه اتریوم کار نمی‌کند؛ پس یک نسخه «رسید ۱ به ۱» از آن به نام <strong><span class="ltr mono">WBTC</span> (Wrapped Bitcoin)</strong> روی اتریوم می‌سازند که قیمتش دقیقاً برابر ۱ بیت‌کوین است و می‌توانید در دیفای از آن استفاده کنید. هر زمان هم بخواهید می‌توانید آن را دوباره به بیت‌کوین واقعی تبدیل کنید. <strong>تفاوت مهم:</strong> <span class="ltr mono">BTC</span> هیچ ریسک شرکت یا پل ندارد؛ اما <span class="ltr mono">WBTC</span> وابسته به سلامت قرارداد و نگهدارنده پشتوانه است!
        </p>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 3.7: Emergency Rescue Helper (Lab #4)
    ============================================================ -->
    <div class="lesson-panel" data-ch3-panel="6">
      <div class="lesson-head">
        <span class="chip chip-amber">درس ۷ از ۱۰ • آزمایشگاه زنده #۴ (جعبه کمک‌های اولیه)</span>
        <h2>تراکنش گیر کرده یا اشتباه رفت؟ راهنمای نجات واقعی!</h2>
        <p>اگر روزی اتفاق بدی افتاد، دستپاچه نشوید! دقیقاً مشکل خودتان را پایین انتخاب کنید تا ببینید <strong>قابل بازیابی هست یا نه</strong> و قدم اول شما چه باید باشد.</p>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin-bottom:18px" id="ch3RescueTabs"></div>
      <div class="ch3-card" style="background:var(--bg-surface)" id="ch3RescueBody"></div>

      <div class="callout rose">
        <svg class="icon" style="color:var(--rose);margin-top:2px"><use href="#i-shield-alert"></use></svg>
        <div>
          <h4>هشدار مرگبار درباره «سرویس‌های ریکاوری» در تلگرام و اینستاگرام</h4>
          <p>هر وقت کسی در کامنت یا دایرکت نوشت <em>«من هکر قانونی هستم و پول از دست رفته‌ات را برمی‌گردانم!»</em> بدانید <strong>۱۰۰٪ کلاهبرداری دوم</strong> است (<span class="ltr mono">Recovery Scam</span>). هیچ کس در دنیا نمی‌تواند یک تراکنش تأییدشده بلاکچین را هک کند یا برگرداند!</p>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 3.8: 7 Rare Pro Tricks
    ============================================================ -->
    <div class="lesson-panel" data-ch3-panel="7">
      <div class="lesson-head">
        <span class="chip chip-amber">درس ۸ از ۱۰ • بخش طلایی فصل سوم</span>
        <h2>۷ راز و ترفند مخفی انتقال حرفه‌ای و کاهش کارمزد</h2>
        <p>این نکات می‌تواند در طول یک سال ده‌ها تا صدها دالر کارمزد اضافی برایتان ذخیره کند و از ضررهای پنهان جلوگیری نماید.</p>
      </div>

      <div id="ch3SecretsWrap"></div>
      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 3.9: 4 Transfer Traps + 8 Practical Missions
    ============================================================ -->
    <div class="lesson-panel" data-ch3-panel="8">
      <div class="lesson-head">
        <span class="chip chip-emerald">درس ۹ از ۱۰ • چالش و مأموریت عملی</span>
        <h2>بخش اول: ۴ تله ارسال (ارسال کن یا متوقف شو؟)</h2>
        <p>قبل از انجام ۸ مأموریت عملی پایین، این ۴ موقعیت واقعی را سریع امتحان کنید.</p>
      </div>

      <div style="margin-bottom:12px">
        <span class="chip chip-emerald" id="ch3TrapScore">امتیاز تله‌ها: ۰ از ۴</span>
      </div>
      <div class="grid-2" id="ch3TrapsGrid" style="margin-bottom:28px"></div>

      <div style="padding-top:20px;border-top:1px solid var(--border)">
        <h3 style="font-size:1.15rem;font-weight:900;margin-bottom:6px">بخش دوم: ۸ مأموریت عملی فصل سوم</h3>
        <p style="font-size:0.86rem;color:var(--text-muted);margin-bottom:14px">هر تمرینی که انجام دادید تیک بزنید؛ ذخیره خودکار در مرورگر.</p>
        <div style="margin-bottom:14px">
          <div style="display:flex;justify-content:space-between;font-size:0.82rem;font-weight:700;margin-bottom:6px">
            <span>پیشرفت مأموریت‌ها</span>
            <span id="ch3MissionPct">۰٪</span>
          </div>
          <div class="bar-track" style="height:10px"><div class="bar-fill" id="ch3MissionBar" style="width:0%"></div></div>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px" id="ch3MissionsList"></div>

        <div class="cert-banner" id="ch3MissionBanner">
          <div style="display:flex;align-items:center;gap:16px">
            <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
              <circle cx="32" cy="28" r="22" fill="#4f46e5"/>
              <path d="M22 28l7 7 13-13" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M22 46l-4 14 14-7 14 7-4-14" fill="#059669"/>
            </svg>
            <div>
              <h3 style="font-size:1.06rem;font-weight:900">آفرین! تمام ۸ مأموریت فصل ۳ تکمیل شد</h3>
              <p style="font-size:0.85rem;color:var(--text-secondary)">حالا مثل یک حرفه‌ای انتقال‌ها را انجام می‌دهید و کارمزد اضافی نمی‌دهید!</p>
            </div>
          </div>
          <button class="btn btn-primary btn-sm" id="ch3GoQuizBtn">رفتن به آزمون نهایی</button>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 3.10: Comprehensive 8-Question Quiz
    ============================================================ -->
    <div class="lesson-panel" data-ch3-panel="9">
      <div class="lesson-head">
        <span class="chip chip-blue">درس ۱۰ از ۱۰ • آزمون نهایی فصل سوم</span>
        <h2>آزمون جامع شبکه‌ها، گس‌فی و انتقال بی‌خطا (۸ سوال)</h2>
        <p>هدف قبولی حداقل ۸۰٪ (۷ پاسخ درست از ۸ سوال) است. توضیح کامل هر پاسخ پس از بررسی نمایش داده می‌شود.</p>
      </div>

      <div id="ch3QuizWrap"></div>

      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px">
        <button class="btn btn-primary" id="ch3GradeQuiz"><svg class="icon icon-sm"><use href="#i-check-circle"></use></svg>بررسی پاسخ‌ها و دیدن نمره</button>
        <button class="btn btn-secondary" id="ch3ResetQuiz"><svg class="icon icon-sm"><use href="#i-refresh"></use></svg>شروع مجدد</button>
      </div>

      <div class="cert-banner" id="ch3QuizBanner">
        <div>
          <h3 id="ch3QuizTitle" style="font-size:1.1rem;font-weight:900"></h3>
          <p id="ch3QuizDesc" style="font-size:0.87rem;color:var(--text-secondary)"></p>
        </div>
        <div style="font-size:2rem;font-weight:900;color:var(--emerald)" id="ch3QuizPct"></div>
      </div>

      <div class="lesson-footer"></div>
    </div>
  `;

  contentPad.appendChild(view);

  /* =====================================================================
     Chapter Navigation Integration (Compatible with auto-loader)
  ===================================================================== */
  function updateCh3Progress() {
    const pct = Math.round((ch3DoneLessons.size / ch3Lessons.length) * 100);
    document.getElementById('ch3ProgressText').textContent = _toFa(pct) + '٪';
    document.getElementById('ch3ProgressBar').style.width = pct + '%';
    document.getElementById('ch3StatusBadge').textContent = pct === 100 ? 'تکمیل شده' : pct > 0 ? 'در حال یادگیری' : 'انتقال بی‌خطا';
    if (view.classList.contains('active')) {
      const sideTitle = document.querySelector('.side-progress-top span:first-child');
      const sidePct = document.getElementById('sideProgressPct');
      const sideBar = document.getElementById('sideProgressBar');
      if (sideTitle) sideTitle.textContent = 'پیشرفت فصل سوم';
      if (sidePct) sidePct.textContent = _toFa(pct) + '٪';
      if (sideBar) sideBar.style.width = pct + '%';
    }
  }

  function renderCh3Tabs() {
    document.getElementById('ch3TabsStrip').innerHTML = ch3Lessons.map((l, i) => `
      <button class="lesson-pill ${i === ch3Current ? 'active' : ''} ${ch3DoneLessons.has(i) ? 'done' : ''}" data-ch3-tab="${i}">
        <svg class="icon icon-sm" style="width:15px;height:15px"><use href="#${ch3DoneLessons.has(i) && i !== ch3Current ? 'i-check-circle' : l.icon}"></use></svg>
        <span>${_toFa(i + 1)}. ${l.title}</span>
      </button>
    `).join('');
    view.querySelectorAll('[data-ch3-tab]').forEach(b => b.addEventListener('click', () => setCh3Lesson(Number(b.dataset.ch3Tab))));
  }

  function renderCh3SidebarLessons() {
    const nav = document.getElementById('sideLessonsNav');
    const title = document.querySelector('#sideLessonsGroup .side-group-title');
    if (title) title.textContent = 'درس‌های فصل سوم';
    if (!nav) return;
    nav.innerHTML = ch3Lessons.map((l, i) => `
      <button class="side-item ${i === ch3Current ? 'active' : ''}" data-ch3-side="${i}">
        <span class="side-item-left">
          <span class="side-check ${ch3DoneLessons.has(i) ? 'done' : ''}">
            <svg class="icon" style="width:11px;height:11px;stroke-width:3"><use href="#i-check"></use></svg>
          </span>
          <span class="side-item-text">${_toFa(i + 1)}. ${l.title}</span>
        </span>
      </button>
    `).join('');
    nav.querySelectorAll('[data-ch3-side]').forEach(b => b.addEventListener('click', () => openChapter3(Number(b.dataset.ch3Side))));
  }

  function renderCh3Footers() {
    view.querySelectorAll('.lesson-panel').forEach((panel, i) => {
      const footer = panel.querySelector('.lesson-footer');
      const isLast = i === ch3Lessons.length - 1;
      footer.innerHTML = `
        <div>
          ${i > 0
            ? `<button class="btn btn-secondary btn-sm" data-ch3-prev="${i - 1}"><svg class="icon icon-sm"><use href="#i-arrow-right"></use></svg>درس قبلی</button>`
            : `<button class="btn btn-secondary btn-sm" data-ch3-home="1"><svg class="icon icon-sm"><use href="#i-home"></use></svg>بازگشت به داشبورد</button>`
          }
        </div>
        <div>
          ${isLast
            ? `<button class="btn btn-emerald btn-sm" data-ch3-finish="1"><svg class="icon icon-sm"><use href="#i-check-circle"></use></svg>تکمیل فصل سوم و بازگشت به داشبورد</button>`
            : `<button class="btn btn-primary btn-sm" data-ch3-next="${i}">تکمیل و درس بعدی<svg class="icon icon-sm"><use href="#i-arrow-left"></use></svg></button>`
          }
        </div>
      `;
    });
    view.querySelectorAll('[data-ch3-prev]').forEach(b => b.addEventListener('click', () => setCh3Lesson(Number(b.dataset.ch3Prev))));
    view.querySelectorAll('[data-ch3-home]').forEach(b => b.addEventListener('click', () => window.openDashboard()));
    view.querySelectorAll('[data-ch3-next]').forEach(b => b.addEventListener('click', () => {
      const i = Number(b.dataset.ch3Next);
      ch3DoneLessons.add(i);
      localStorage.setItem(CH3_KEYS.lessons, JSON.stringify([...ch3DoneLessons]));
      updateCh3Progress();
      setCh3Lesson(i + 1);
      _toast(`درس «${ch3Lessons[i].title}» تکمیل شد`);
    }));
    view.querySelectorAll('[data-ch3-finish]').forEach(b => b.addEventListener('click', () => {
      ch3DoneLessons.add(ch3Lessons.length - 1);
      localStorage.setItem(CH3_KEYS.lessons, JSON.stringify([...ch3DoneLessons]));
      updateCh3Progress();
      window.openDashboard();
      _toast('تبریک! تمام ۱۰ درس فصل سوم تکمیل شد');
    }));
  }

  function setCh3Lesson(idx) {
    ch3Current = Math.max(0, Math.min(ch3Lessons.length - 1, idx));
    view.querySelectorAll('.lesson-panel').forEach((p, i) => p.classList.toggle('active', i === ch3Current));
    const bc = document.getElementById('breadcrumbs');
    if (bc) {
      bc.innerHTML = `<button id="ch3CrumbHome">داشبورد</button><span>/</span><span>فصل ۳</span><span>/</span><strong>${ch3Lessons[ch3Current].title}</strong>`;
      document.getElementById('ch3CrumbHome').addEventListener('click', () => window.openDashboard());
    }
    renderCh3Tabs();
    renderCh3SidebarLessons();
    renderCh3Footers();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openChapter3(lessonIdx = ch3Current) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.querySelectorAll('.sidebar .side-item').forEach(b => b.classList.remove('active'));
    view.classList.add('active');
    document.getElementById('navChapter3')?.classList.add('active');
    const backBtn = document.getElementById('btnBackDashTop');
    if (backBtn) backBtn.style.display = 'inline-flex';
    setCh3Lesson(lessonIdx);
    updateCh3Progress();
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('sidebarBackdrop');
    if (sidebar) sidebar.classList.remove('open');
    if (backdrop) backdrop.classList.remove('open');
  }

  if (typeof window.registerChapter === 'function') {
    window.registerChapter(3, openChapter3);
  } else {
    window.openChapter3 = openChapter3;
  }

  /* =====================================================================
     LAB #1: Gas Fee & Network Cost Optimizer
  ===================================================================== */
  function updateFeeCalc() {
    const amount = Math.max(1, parseFloat(document.getElementById('ch3FeeAmount').value) || 50);
    const traffic = document.getElementById('ch3FeeTraffic').value;
    const from = document.getElementById('ch3FeeFrom').value;
    const mult = traffic === 'low' ? 0.55 : traffic === 'high' ? 2.4 : 1;

    const data = from === 'wallet'
      ? [
          { name: 'Arbitrum (L2)', fee: 0.03 * mult, speed: '۲ ثانیه' },
          { name: 'Solana (SPL)', fee: 0.005 * mult, speed: '۱ ثانیه' },
          { name: 'BEP20 (BNB)', fee: 0.08 * mult, speed: '۵ ثانیه' },
          { name: 'TON Network', fee: 0.12 * mult, speed: '۶ ثانیه' },
          { name: 'TRC20 (عادی)', fee: 2.2 * (traffic === 'high' ? 1.4 : 1), speed: '۲۰ ثانیه' },
          { name: 'Ethereum (ERC20)', fee: 4.5 * mult, speed: '۱ تا ۲ دقیقه' }
        ]
      : [
          { name: 'BEP20 (BNB)', fee: 0.25, speed: '۱ دقیقه' },
          { name: 'Arbitrum (L2)', fee: 0.20, speed: '۱ دقیقه' },
          { name: 'TON Network', fee: 0.30, speed: '۲ دقیقه' },
          { name: 'Solana (SPL)', fee: 0.50, speed: '۱ دقیقه' },
          { name: 'TRC20 (Tron)', fee: 1.50, speed: '۲ دقیقه' },
          { name: 'Ethereum (ERC20)', fee: 5.50 * (traffic === 'high' ? 1.8 : 1), speed: '۳ دقیقه' }
        ];

    data.sort((a, b) => a.fee - b.fee);
    const maxFee = Math.max(...data.map(d => d.fee), 1);
    document.getElementById('ch3BestNetChip').textContent = `به‌صرفه‌ترین: ${data[0].name}`;

    document.getElementById('ch3FeeResults').innerHTML = data.map((d, idx) => {
      const pctLost = (d.fee / amount) * 100;
      const cls = idx === 0 ? 'best' : pctLost > 5 ? 'bad' : '';
      return `
        <div class="ch3-fee-row ${cls}">
          <div>
            <strong style="font-size:0.86rem;display:block">${d.name}</strong>
            <span style="font-size:0.73rem;color:var(--text-muted)">سرعت: ${d.speed}</span>
          </div>
          <div>
            <div class="bar-track" style="height:9px"><div class="bar-fill ${pctLost > 5 ? 'rose' : idx === 0 ? '' : 'amber'}" style="width:${Math.max(4, Math.min(100, (d.fee / maxFee) * 100))}%"></div></div>
          </div>
          <div style="text-align:left">
            <strong class="mono" style="font-size:0.86rem">$${d.fee < 0.01 ? d.fee.toFixed(4) : d.fee.toFixed(2)}</strong>
            <div style="font-size:0.73rem;color:${pctLost > 5 ? 'var(--rose)' : 'var(--text-muted)'}">${pctLost.toFixed(pctLost < 1 ? 2 : 1)}٪ از مبلغ</div>
          </div>
        </div>
      `;
    }).join('');
  }
  ['ch3FeeAmount', 'ch3FeeTraffic', 'ch3FeeFrom'].forEach(id => document.getElementById(id).addEventListener('input', updateFeeCalc));
  updateFeeCalc();

  /* =====================================================================
     LAB #2: Anti-Mistake Transfer Simulator
  ===================================================================== */
  const simCases = [
    {
      title: 'انتقال USDT به صرافی دوستتان (TRC20)',
      net: 'TRC20',
      asset: 'USDT',
      fullAmount: 400,
      realAddr: 'TQn9Y2khEsLJW1ChVWFMSMeRDow5KcbLSE',
      fakeAddr: 'TQn9Y2khXXXX999999999999Dow5KcbLSE',
      needsMemo: false,
      memo: '',
      gasNote: 'موجودی گس شما: 35 TRX (کافی)',
      prompt: `
        <p>دوستتان می‌خواهد <strong>400 USDT</strong> دریافت کند:</p>
        <div class="hash-box" style="margin:10px 0;color:var(--emerald)">شبکه: TRC20 (Tron)<br/>آدرس: TQn9Y2khEsLJW1ChVWFMSMeRDow5KcbLSE<br/>Memo: لازم نیست</div>
        <p style="font-size:0.8rem;color:var(--text-muted)">دقت کنید! یک آدرس مشابه در لیست تاریخچه (Address Poisoning) هم وجود دارد — وسط آدرس را چک کنید!</p>
      `
    },
    {
      title: 'واریز USDT به یک صرافی روی شبکه TON (دارای Memo)',
      net: 'TON',
      asset: 'USDT',
      fullAmount: 250,
      realAddr: 'UQBc9Kp3xL8mN2vR5tY7wZ1aB4cD6eF8gH0j',
      fakeAddr: 'UQBc9Kp3xL8mN2vR00000000B4cD6eF8gH0j',
      needsMemo: true,
      memo: '482910',
      gasNote: 'موجودی گس شما: 0.5 TON (کافی)',
      prompt: `
        <p>می‌خواهید <strong>250 USDT</strong> به صرافی واریز کنید:</p>
        <div class="hash-box" style="margin:10px 0;color:var(--blue)">شبکه: TON Network<br/>آدرس: UQBc9Kp3xL8mN2vR5tY7wZ1aB4cD6eF8gH0j<br/>Memo / Comment: 482910</div>
        <p style="font-size:0.8rem;color:var(--text-muted)">اگر Memo را فراموش کنید یا اشتباه بزنید، پول در حساب مشترک صرافی معطل می‌شود!</p>
      `
    }
  ];
  let simIdx = 0;

  function loadSimCase() {
    const c = simCases[simIdx];
    document.getElementById('ch3SimPrompt').innerHTML = `<strong>${c.title}</strong>${c.prompt}<span class="chip chip-emerald" style="margin-top:6px">${c.gasNote}</span>`;
    document.getElementById('ch3SimAddr').innerHTML = `
      <option value="fake">${c.fakeAddr} (از تاریخچه قبلی)</option>
      <option value="real">${c.realAddr}</option>
    `;
    document.getElementById('ch3SimNet').value = 'ERC20';
    document.getElementById('ch3SimMemo').value = '';
    document.getElementById('ch3SimAmt').value = c.fullAmount;
    document.getElementById('ch3SimTestCheck').checked = false;
    document.getElementById('ch3SimFeedback').innerHTML = '';
  }

  document.getElementById('ch3SimNextCase').addEventListener('click', () => {
    simIdx = (simIdx + 1) % simCases.length;
    loadSimCase();
  });

  document.getElementById('ch3SimSendBtn').addEventListener('click', () => {
    const c = simCases[simIdx];
    const net = document.getElementById('ch3SimNet').value;
    const addrChoice = document.getElementById('ch3SimAddr').value;
    const memo = document.getElementById('ch3SimMemo').value.trim();
    const tested = document.getElementById('ch3SimTestCheck').checked;
    const errors = [];

    if (net !== c.net) errors.push(`شبکه اشتباه است! شما ${net} انتخاب کردید ولی گیرنده ${c.net} می‌خواست.`);
    if (addrChoice !== 'real') errors.push('آدرس تله‌ای (Address Poisoning) را انتخاب کردید! حروف وسط آدرس با درخواست گیرنده فرق دارد.');
    if (c.needsMemo && memo !== c.memo) errors.push(`کد Memo اشتباه یا خالی است! برای این صرافی حتماً باید ${c.memo} وارد می‌شد.`);

    const fb = document.getElementById('ch3SimFeedback');
    if (errors.length) {
      fb.innerHTML = `
        <div class="callout rose" style="margin:0">
          <svg class="icon" style="color:var(--rose)"><use href="#i-x-circle"></use></svg>
          <div>
            <h4>توقف! این انتقال در دنیای واقعی به فاجعه می‌انجامید:</h4>
            <ul style="padding-right:18px;font-size:0.83rem;margin-top:4px">${errors.map(e => `<li>${e}</li>`).join('')}</ul>
          </div>
        </div>
      `;
    } else {
      const txid = '0x' + _hash(c.realAddr + Date.now()).slice(0, 44);
      fb.innerHTML = `
        <div class="callout emerald" style="margin:0">
          <svg class="icon" style="color:var(--emerald)"><use href="#i-check-circle"></use></svg>
          <div>
            <h4>انتقال ۱۰۰٪ بی‌نقص انجام شد! ${tested ? '(همراه با تست هوشمند کوچک)' : '(توصیه: دفعه بعد تیک تست کوچک را هم بزنید)'}</h4>
            <p class="mono" style="margin-top:6px;font-size:0.75rem;word-break:break-all">TXID: ${txid}</p>
          </div>
        </div>
      `;
      ch3DoneMissions.add('c3m2');
      localStorage.setItem(CH3_KEYS.missions, JSON.stringify([...ch3DoneMissions]));
      renderCh3Missions();
      _toast('انتقال آزمایشی با موفقیت و بدون خطا ثبت شد!');
    }
  });
  loadSimCase();

  /* =====================================================================
     LAB #3: Block Explorer Receipt Inspector (Real vs Fake Token)
  ===================================================================== */
  const explorerViews = {
    real: `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:14px">
        <strong class="mono" style="font-size:0.88rem">TRONSCAN — Transaction Details</strong>
        <span class="chip chip-emerald"><svg class="icon icon-sm"><use href="#i-check-circle"></use></svg>CONFIRMED / SUCCESS</span>
      </div>
      <div class="ch3-exp-row"><span class="ch3-exp-key">TxHash (TXID)</span><span class="mono" style="font-size:0.77rem;word-break:break-all">9f8e7d6c5b4a392817263544a1b2c3d4e5f60718293a4b5c6d7e8f9a0b1c2d3e</span></div>
      <div class="ch3-exp-row"><span class="ch3-exp-key">وضعیت تایید</span><span style="color:var(--emerald);font-weight:800">24 Confirmations (قطعی و غیرقابل برگشت)</span></div>
      <div class="ch3-exp-row"><span class="ch3-exp-key">فرستنده (From)</span><span class="mono" style="font-size:0.79rem">TLyqzVGLV1srkB7dToTAEqgDSfPtXRJZYH</span></div>
      <div class="ch3-exp-row"><span class="ch3-exp-key">گیرنده (To — آدرس شما)</span><span class="mono" style="font-size:0.79rem;color:var(--emerald);font-weight:700">TQn9Y2khEsLJW1ChVWFMSMeRDow5KcbLSE</span></div>
      <div class="ch3-exp-row"><span class="ch3-exp-key">مبلغ و قرارداد توکن</span><span><strong>300.00 USDT</strong> • قرارداد رسمی Tether: <span class="ltr mono" style="font-size:0.75rem;color:var(--blue)">TR7NHqje...jLj6t</span></span></div>
      <div class="ch3-exp-row"><span class="ch3-exp-key">کارمزد پرداخت‌شده</span><span class="mono">13.4 TRX (~$1.90)</span></div>
    `,
    fake: `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:14px">
        <strong class="mono" style="font-size:0.88rem">TRONSCAN — Warning Inspection</strong>
        <span class="chip chip-rose"><svg class="icon icon-sm"><use href="#i-alert"></use></svg>تراکنش مشکوک / توکن جعلی!</span>
      </div>
      <div class="ch3-exp-row"><span class="ch3-exp-key">TxHash (TXID)</span><span class="mono" style="font-size:0.77rem;word-break:break-all">00a1b2c3d4e5f6... (یک توکن ناشناس ارسال شده)</span></div>
      <div class="ch3-exp-row"><span class="ch3-exp-key">وضعیت تایید</span><span style="color:var(--amber);font-weight:800">Confirmed — اما خود توکن بی‌ارزش است!</span></div>
      <div class="ch3-exp-row"><span class="ch3-exp-key">مبلغ و نام توکن</span><span style="color:var(--rose);font-weight:800">300.00 "USDT-Flash" (تقلبی — ارزش واقعی: $0.00)</span></div>
      <div class="ch3-exp-row"><span class="ch3-exp-key">قرارداد هوشمند (Contract)</span><span class="mono" style="font-size:0.77rem;color:var(--rose)">TFAKE999...zzzz — غیررسمی و بدون تیک تایید!</span></div>
      <div class="ch3-exp-row"><span class="ch3-exp-key">نشانه اصلی کلاهبرداری</span><span>فقط اسم «USDT» را کپی کرده‌اند ولی قرارداد رسمی <span class="ltr mono">TR7NHqje...</span> نیست!</span></div>
    `
  };
  function renderExplorer(mode) {
    document.getElementById('ch3ExplorerView').innerHTML = explorerViews[mode];
  }
  view.querySelectorAll('[data-ch3-exp]').forEach(b => b.addEventListener('click', () => {
    view.querySelectorAll('[data-ch3-exp]').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    renderExplorer(b.dataset.ch3Exp);
  }));
  renderExplorer('real');

  /* =====================================================================
     LAB #4: Emergency Rescue Helper
  ===================================================================== */
  const rescueCases = [
    {
      id: 'pending',
      tab: 'تراکنش گیر کرده (Pending)',
      status: 'قابل حل',
      cls: 'chip-emerald',
      steps: [
        'اول خونسرد باشید — پول در هوا گم نشده است! TXID را در mempool.space یا etherscan.io باز کنید.',
        'روی اتریوم/BNB/Arbitrum (MetaMask/Rabby): دکمه «Speed Up» را بزنید تا همان تراکنش با کارمزد بیشتر و همان Nonce دوباره ارسال شود.',
        'برای لغو تراکنش Pending: از گزینه «Cancel» استفاده کنید (یک تراکنش 0 ETH با همان Nonce به آدرس خودتان می‌فرستد).',
        'روی بیت‌کوین: اگر کیف پولتان از RBF (Replace-By-Fee) پشتیبانی می‌کند (مثل BlueWallet/Electrum)، گزینه Increase Fee را بزنید.'
      ]
    },
    {
      id: 'wrongNet',
      tab: 'شبکه اشتباه (BEP20 به ERC20)',
      status: 'اغلب قابل بازیابی در کیف پول شخصی',
      cls: 'chip-amber',
      steps: [
        'اگر مقصد کیف پول شخصی خودتان است (Trust Wallet / MetaMask / Rabby): خبر خوب! چون آدرس 0x مشترک است، کلید خصوصی شما روی هر دو شبکه کار می‌کند.',
        'فقط شبکه کیف پول را به شبکه‌ای که پول رویش فرستاده شده (مثلاً BNB Smart Chain) تغییر دهید و توکن USDT را فعال (Import) کنید.',
        'اگر مقصد یک صرافی بوده: بلافاصله با TXID تیکت پشتیبانی باز کنید؛ برخی صرافی‌ها با دریافت هزینه ریکاوری برمی‌گردانند (اما تضمینی نیست).'
      ]
    },
    {
      id: 'noMemo',
      tab: 'فراموشی Memo / Tag صرافی',
      status: 'معمولاً قابل بازیابی با پشتیبانی صرافی',
      cls: 'chip-amber',
      steps: [
        'پول شما به حساب مشترک صرافی رسیده اما صرافی نمی‌داند مال کدام کاربر است!',
        'وارد چت رسمی پشتیبانی صرافی (فقط داخل اپلیکیشن رسمی!) شوید و گزینه Missing Memo / Tag Recovery را انتخاب کنید.',
        'کد TXID، مبلغ دقیق، شبکه و مدرک واریز از کیف پول مبدا را بفرستید. معمولاً طی چند روز (گاهی با کارمزد کوچک) به حسابتان اضافه می‌شود.'
      ]
    },
    {
      id: 'failed',
      tab: 'تراکنش Failed ولی گس کم شد',
      status: 'پول اصلی شما سالم است',
      cls: 'chip-blue',
      steps: [
        'وقتی یک تراکنش Failed / Reverted می‌شود، اصل پول (مثلاً USDT یا ETH) هیچ‌وقت از کیف پولتان خارج نشده است.',
        'مقدار کمی که کسر شده فقط کارمزد محاسبه شبکه برای بررسی تراکنش بوده و غیرقابل برگشت است.',
        'دلیل رایج: Gas Limit خیلی کم یا تغییر سریع قیمت در سواپ (Slippage). با گس کافی و Slippage منطقی دوباره امتحان کنید.'
      ]
    },
    {
      id: 'wrongPerson',
      tab: 'ارسال به آدرس شخص ناشناس',
      status: 'غیرقابل برگشت',
      cls: 'chip-rose',
      steps: [
        'صادقانه بدانید: هیچ تکنولوژی یا پشتیبانی در دنیا نمی‌تواند یک تراکنش تاییدشده به آدرس یک شخص دیگر را برگرداند.',
        'اگر آدرس متعلق به یک صرافی شناخته شده است می‌توانید پیام بدهید، اما روی شبکه هیچ دکمه بازگشت وجود ندارد.',
        'مراقب کلاهبرداران Recovery Scam باشید که قول برگرداندن پول می‌دهند — فقط پول بیشتری از شما می‌دزدند!'
      ]
    }
  ];

  function renderRescue(id) {
    const r = rescueCases.find(x => x.id === id);
    document.getElementById('ch3RescueTabs').innerHTML = rescueCases.map(c => `
      <button class="ch3-rescue-tab ${c.id === id ? 'active' : ''}" data-res-id="${c.id}">${c.tab}</button>
    `).join('');
    document.getElementById('ch3RescueBody').innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:14px">
        <h4 style="margin:0">${r.tab}</h4>
        <span class="chip ${r.cls}">${r.status}</span>
      </div>
      ${r.steps.map((s, i) => `
        <div class="ch3-step-row">
          <span class="ch3-step-badge">${_toFa(i + 1)}</span>
          <div style="font-size:0.87rem;color:var(--text-secondary)">${s}</div>
        </div>
      `).join('')}
    `;
    view.querySelectorAll('[data-res-id]').forEach(b => b.addEventListener('click', () => renderRescue(b.dataset.resId)));
  }
  renderRescue('pending');

  /* =====================================================================
     7 Rare Pro Tricks
  ===================================================================== */
  const ch3Secrets = [
    ['راز اجاره Energy در ترون (تا ۷۰٪ کارمزد کمتر روی TRC20!)', 'بهترین ترفند برای کسانی که زیاد USDT TRC20 می‌فرستند', 'در شبکه ترون اگر فقط TRX بسوزانید هر انتقال USDT حدود ۲ تا ۴ دالر خرج برمی‌دارد. معامله‌گران پرکار با استیک TRX یا اجاره Energy از مارکت‌های شناخته‌شده (مثل Feee یا TronSave) کارمزد همان انتقال را خیلی پایین‌تر می‌آورند. هشدار: هرگز کلید خصوصی یا مجوز نامحدود ندهید — فقط سفارش ساده Energy با آدرس عمومی!'],
    ['ساعت طلایی انتقال (Fee Arbitrage)', 'چه ساعتی گس‌فی ارزان‌تر است؟', 'در شبکه‌های بیت‌کوین و اتریوم، وقتی بازار آمریکا و اروپا خواب است (صبح زود به وقت کابل و روزهای شنبه/یکشنبه)، تراکم صف Mempool شدیداً پایین می‌آید و همان انتقال ممکن است تا ۳ برابر ارزان‌تر تمام شود.'],
    ['کلاهبرداری «تتر فلش» و توکن جعلی (Fake USDT)', 'چرا برخی افراد در معامله حضوری سرتان کلاه می‌گذارند؟', 'هر برنامه‌نویسی می‌تواند در ۵ دقیقه توکنی با نام «USDT» بسازد که ظاهرش در کیف پول مشابه تتر است اما قیمتش صفر است! همیشه در Tronscan یا Etherscan آدرس قرارداد رسمی و لوگوی تاییدشده توکن را چک کنید.'],
    ['راز آدرس جدید در بیت‌کوین (Privacy & Change Address)', 'چرا Trust Wallet یا BlueWallet هر بار آدرس BTC را عوض می‌کند؟', 'آدرس‌های قبلی همچنان برای همیشه معتبر می‌مانند! اما کیف پول‌های استاندارد برای حفظ حریم خصوصی (تا یک غریبه تمام موجودی شما را نبیند) برای هر دریافت جدید یک آدرس تازه پیشنهاد می‌دهند.'],
    ['تله حداقل واریز صرافی (Minimum Deposit)', 'چرا واریز ۲ دالری در صرافی دیده نمی‌شود؟', 'هر صرافی یک حداقل مقدار واریز دارد (مثلاً 0.0001 BTC یا 5 USDT). اگر کمتر از آن بفرستید، موجودی قفل یا مخفی می‌ماند تا دوباره حداقل مقدار را واریز کنید.'],
    ['ترفند تجمیع برداشت‌ها (Consolidation)', 'چطور کارمزد صرافی را به یک‌دهم برسانید؟', 'به‌جای ۵ بار برداشت ۲۰ دلاری و پرداخت ۵ بار کارمزد، همه را یک‌جا برداشت کنید (مثلاً یک بار ۱۰۰ دلاری). همچنین در بیت‌کوین وقتی کارمزد پایین است، UTXOهای ریز را یک‌جا جمع کنید تا در آینده هنگام گرانی گس‌فی غافلگیر نشوید!'],
    ['قانون بررسی دو برابر روی آدرس‌های Copy/Paste', 'ضدبدافزار Clipboard Hijacker', 'بعضی ویروس‌های کامپیوتری وقتی یک آدرس کریپتو را Copy می‌کنید، در یک میلی‌ثانیه آن را با آدرس هکر در حافظه Paste جایگزین می‌کنند! همیشه بعد از Paste کردن، نه تنها اول و آخر، بلکه وسط آدرس را هم قبل از Send ببینید.']
  ];
  document.getElementById('ch3SecretsWrap').innerHTML = ch3Secrets.map(([t, s, body], i) => `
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
     4 Transfer Trap Mini-Scenarios
  ===================================================================== */
  const traps = [
    { who: 'فروشنده P2P', ch: 'پیام تلگرام', msg: '«داداش پول را زدم، این هم اسکرین‌شات آبی موفق! لطفاً سریع ارز را آزاد کن.» (بدون دادن TXID)', danger: true, exp: 'متوقف شوید! ساختن اسکرین‌شات جعلی ۳۰ ثانیه کار دارد. فقط وقتی موجودی داخل کیف پول/صرافی خودتان تایید شد آزاد کنید.' },
    { who: 'واریز TON بدون Memo', ch: 'صفحه برداشت', msg: 'قصد دارید ۵۰ دالر به صرافی روی شبکه TON بفرستید و کادر Memo را خالی گذاشته‌اید.', danger: true, exp: 'متوقف شوید! اکثر صرافی‌ها برای TON نیاز به Memo دارند تا واریزی را به حساب شما متصل کنند.' },
    { who: 'انتقال تستی ۵ دلاری', ch: 'قبل از مبلغ اصلی', msg: 'آدرس، شبکه (BEP20) و وسط آدرس را چک کردید و اول ۵ دالر تست می‌فرستید تا تایید شود.', danger: false, exp: 'کاملاً امن و حرفه‌ای! این بهترین عادت کل صنعت کریپتو است.' },
    { who: 'ایمیل ریکاوری رایگان', ch: 'اینستاگرام', msg: '«من متخصص بلاکچین هستم، پول گم‌شده روی شبکه اشتباه را در ۱ ساعت با ۲۰ دالر برمی‌گردانم!»', danger: true, exp: 'صددرصد کلاهبرداری دوم (Recovery Scam)! هیچ کس به تراکنش‌های تاییدشده دسترسی ندارد.' }
  ];
  const trapAns = {};
  document.getElementById('ch3TrapsGrid').innerHTML = traps.map((s, i) => `
    <div class="phone-mock">
      <div class="phone-notch"></div>
      <div class="phone-header">
        <div class="phone-avatar"><svg class="icon icon-sm"><use href="#i-ch3-send"></use></svg></div>
        <div><div style="font-size:0.84rem;font-weight:800">${s.who}</div><div style="font-size:0.72rem;color:var(--text-muted)">${s.ch}</div></div>
      </div>
      <div class="chat-bubble">${s.msg}</div>
      <div style="display:flex;gap:8px;margin-top:auto">
        <button class="btn btn-rose btn-sm" style="flex:1" data-c3trap="${i}" data-g="true">متوقف شو (خطر)</button>
        <button class="btn btn-emerald btn-sm" style="flex:1" data-c3trap="${i}" data-g="false">امن / ارسال کن</button>
      </div>
      <div class="scam-fb" id="c3tfb-${i}"></div>
    </div>
  `).join('');
  view.querySelectorAll('[data-c3trap]').forEach(btn => btn.addEventListener('click', () => {
    const i = Number(btn.dataset.c3trap), ok = (btn.dataset.g === 'true') === traps[i].danger;
    trapAns[i] = ok;
    const fb = document.getElementById(`c3tfb-${i}`);
    fb.className = `scam-fb show ${ok ? 'ok' : 'bad'}`;
    fb.textContent = (ok ? 'درست! ' : 'اشتباه! ') + traps[i].exp;
    document.getElementById('ch3TrapScore').textContent = `امتیاز تله‌ها: ${_toFa(Object.values(trapAns).filter(Boolean).length)} از ۴`;
  }));

  /* =====================================================================
     8 Practical Action Missions
  ===================================================================== */
  const ch3Missions = [
    ['c3m1', 'در ماشین‌حساب کارمزد (درس ۳.۳)، یک انتقال ۵۰ دلاری و یک انتقال ۱۰۰۰ دلاری را مقایسه کنید'],
    ['c3m2', 'شبیه‌ساز ارسال امن (درس ۳.۴) را بدون حتی یک خطا تکمیل کنید'],
    ['c3m3', 'هر دو تب واقعی و جعلی را در بازرس بلاک‌اکسپلورر (درس ۳.۵) مقایسه نمایید'],
    ['c3m4', 'آدرس سایت‌های رسمی tronscan.org، etherscan.io و mempool.space را بوکمارک کنید'],
    ['c3m5', 'در یک انتقال آزمایشی واقعی یا بررسی یک TXID عمومی، بخش Contract و Confirmations را پیدا کنید'],
    ['c3m6', 'مقدار حداقل مقدار TRX / BNB / ETH لازم برای گس‌فی کیف پولتان را یادداشت کنید'],
    ['c3m7', 'تمام ۵ وضعیت اضطراری در جعبه کمک‌های اولیه (درس ۳.۷) را مرور کنید'],
    ['c3m8', 'در آزمون نهایی فصل سوم حداقل نمره ۸۰٪ (۷ از ۸) بگیرید']
  ];
  function renderCh3Missions() {
    document.getElementById('ch3MissionsList').innerHTML = ch3Missions.map(([id, title]) => `
      <div class="mission-row ${ch3DoneMissions.has(id) ? 'done' : ''}" data-c3mid="${id}">
        <div class="check-box"><svg class="icon icon-sm" style="width:14px;height:14px;stroke-width:3"><use href="#i-check"></use></svg></div>
        <div class="m-title" style="font-size:0.89rem;font-weight:700">${title}</div>
      </div>
    `).join('');
    view.querySelectorAll('[data-c3mid]').forEach(r => r.addEventListener('click', () => {
      const id = r.dataset.c3mid;
      if (ch3DoneMissions.has(id)) ch3DoneMissions.delete(id); else ch3DoneMissions.add(id);
      localStorage.setItem(CH3_KEYS.missions, JSON.stringify([...ch3DoneMissions]));
      renderCh3Missions();
    }));
    const pct = Math.round((ch3DoneMissions.size / ch3Missions.length) * 100);
    document.getElementById('ch3MissionPct').textContent = _toFa(pct) + '٪';
    document.getElementById('ch3MissionBar').style.width = pct + '%';
    document.getElementById('ch3MissionBanner').classList.toggle('show', pct === 100);
  }
  document.getElementById('ch3GoQuizBtn').addEventListener('click', () => setCh3Lesson(9));
  renderCh3Missions();

  /* =====================================================================
     Comprehensive 8-Question Quiz
  ===================================================================== */
  const ch3QuizData = [
    ['وقتی کسی ادعا می‌کند پول را فرستاده، تنها مدرک غیرقابل جعل کدام است؟', ['اسکرین‌شات آبی تلگرام', 'پیام صوتی', 'کد رهگیری TXID قابل بررسی روی بلاک‌اکسپلورر', 'فقط عدد ساعت'], 2, 'اسکرین‌شات خیلی ساده جعل می‌شود؛ فقط TXID تاییدشده در اکسپلورر رسمی معتبر است.'],
    ['چرا با وجود داشتن ۲۰۰ دالر USDT در Trust Wallet، گاهی اجازه ارسال نمی‌دهد؟', ['کیف پول خراب شده', 'برای پرداخت گس‌فی نیاز به کوین اصلی شبکه (مثل TRX یا ETH یا BNB) است', 'باید ۲۰۰۰ دالر داشته باشید', 'باید فیلترشکن خاموش باشد'], 1, 'گس‌فی همیشه با ارز بومی آن شبکه پرداخت می‌شود، نه با توکن USDT.'],
    ['اگر در واریز USDT به صرافی روی شبکه TON یا XRP کد Memo را فراموش کنید چه می‌شود؟', ['پول به حساب خودکار برمی‌گردد', 'پول به آدرس مشترک صرافی می‌رود و باید با TXID به پشتیبانی تیکت بزنید', 'قیمت ارز صفر می‌شود', 'اتفاقی نمی‌افتد'], 1, 'صرافی‌ها از Memo برای شناختن صاحب هر واریز در یک آدرس مشترک استفاده می‌کنند.'],
    ['در شبکه ترون (TRC20) هدف از استیک یا اجاره Energy چیست؟', ['تغییر رنگ کیف پول', 'کاهش چشمگیر کارمزد انتقال USDT نسبت به سوزاندن TRX', 'افزایش قیمت بیت‌کوین', 'بازیابی کلید خصوصی'], 1, 'داشتن Energy کافی مصرف TRX را برای انتقال توکن TRC20 شدیداً کاهش می‌دهد.'],
    ['تفاوت اصلی بین لایه ۲ (مثل Arbitrum) و لایه ۱ (Ethereum) چیست؟', ['لایه ۲ آدرس متفاوت دارد', 'لایه ۲ بسیار سریع‌تر و ارزان‌تر است و امنیت نهایی را از اتریوم می‌گیرد', 'لایه ۲ کارمزد ندارد', 'لایه ۲ فقط برای بیت‌کوین است'], 1, 'لایه دوم‌ها برای حل شلوغی و گرانی شبکه اصلی اتریوم ساخته شده‌اند.'],
    ['اگر یک تراکنش در بلاکچین Failed / Reverted شود، چه اتفاقی برای اصل پولتان می‌افتد؟', ['اصل پول می‌سوزد', 'اصل پول در کیف پول می‌ماند ولی گس‌فی شبکه کسر می‌شود', 'پول دو برابر می‌شود', 'به هکر می‌رسد'], 1, 'تراکنش ناموفق اصل مبلغ را منتقل نمی‌کند، فقط هزینه پردازش شبکه کم می‌شود.'],
    ['وقتی کسی در توکن‌سواپ یا حواله نام «USDT-Flash» را می‌فرستد، چطور بفهمیم جعلی است؟', ['از رنگ لوگو', 'از بررسی قرارداد هوشمند رسمی (Contract) و تیک تایید در اکسپلورر', 'از تعداد کلمات اسم', 'از ایمیل فرستنده'], 1, 'هر کسی می‌تواند توکنی با نام تکراری بسازد؛ فقط آدرس قرارداد رسمی معتبر است.'],
    ['اگر روی BEP20 به آدرس 0x کیف پول شخصی خودتان (نه صرافی) اشتباهاً پول فرستادید چه کار کنید؟', ['به هکرهای ریکاوری تلگرام پول بدهید', 'شبکه کیف پول را به BNB Smart Chain تغییر دهید تا موجودی نمایش داده شود', 'کیف پول را برای همیشه ببندید', 'دوباره همان‌قدر بفرستید'], 1, 'در کیف پول‌های شخصی EVM آدرس 0x مشترک است؛ تغییر شبکه مشکل را حل می‌کند.']
  ];
  let c3QAns = {}, c3QGraded = false;
  function renderCh3Quiz() {
    document.getElementById('ch3QuizWrap').innerHTML = ch3QuizData.map(([q, opts, ans, exp], qi) => `
      <div class="quiz-card">
        <div style="font-weight:800;font-size:0.93rem"><span class="chip chip-blue" style="margin-left:8px">${_toFa(qi + 1)}</span>${q}</div>
        <div class="quiz-opts">
          ${opts.map((o, oi) => {
            let c = 'quiz-opt';
            if (!c3QGraded && c3QAns[qi] === oi) c += ' selected';
            if (c3QGraded && oi === ans) c += ' correct';
            else if (c3QGraded && c3QAns[qi] === oi && oi !== ans) c += ' wrong';
            return `<button class="${c}" data-c3qi="${qi}" data-c3oi="${oi}" ${c3QGraded ? 'disabled' : ''}>${o}</button>`;
          }).join('')}
        </div>
        <div class="quiz-exp ${c3QGraded ? 'show' : ''}"><strong>توضیح:</strong> ${exp}</div>
      </div>
    `).join('');
    view.querySelectorAll('.quiz-opt').forEach(b => b.addEventListener('click', () => {
      if (c3QGraded) return;
      c3QAns[Number(b.dataset.c3qi)] = Number(b.dataset.c3oi);
      renderCh3Quiz();
    }));
  }
  document.getElementById('ch3GradeQuiz').addEventListener('click', () => {
    if (Object.keys(c3QAns).length < ch3QuizData.length) return _toast('لطفاً به همه ۸ سوال پاسخ دهید');
    c3QGraded = true; renderCh3Quiz();
    const correct = ch3QuizData.filter((q, i) => c3QAns[i] === q[2]).length;
    const pct = Math.round((correct / ch3QuizData.length) * 100);
    const prev = Number(localStorage.getItem(CH3_KEYS.quizBest) || 0);
    if (pct > prev) localStorage.setItem(CH3_KEYS.quizBest, String(pct));
    if (pct >= 80) {
      ch3DoneMissions.add('c3m8');
      localStorage.setItem(CH3_KEYS.missions, JSON.stringify([...ch3DoneMissions]));
      renderCh3Missions();
    }
    document.getElementById('ch3QuizBanner').classList.add('show');
    document.getElementById('ch3QuizTitle').textContent = pct >= 80 ? 'عالی! فصل سوم را با تسلط کامل قبول شدید' : 'توضیحات را مرور کنید و دوباره امتحان دهید';
    document.getElementById('ch3QuizDesc').textContent = `${_toFa(correct)} پاسخ درست از ${_toFa(ch3QuizData.length)} سوال.`;
    document.getElementById('ch3QuizPct').textContent = _toFa(pct) + '٪';
    document.getElementById('ch3QuizPct').style.color = pct >= 80 ? 'var(--emerald)' : 'var(--amber)';
  });
  document.getElementById('ch3ResetQuiz').addEventListener('click', () => {
    c3QAns = {}; c3QGraded = false;
    document.getElementById('ch3QuizBanner').classList.remove('show');
    renderCh3Quiz();
  });
  renderCh3Quiz();

  // Initialize tabs & footers cleanly
  renderCh3Tabs();
  renderCh3Footers();
  updateCh3Progress();
})();