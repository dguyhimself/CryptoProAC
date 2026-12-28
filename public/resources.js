/* =====================================================================
   CryptoPro Academy — Printable Templates & Checklists Hub (resources.js)
   - 8 Ready-to-Print A4 Templates (Seed Sheet, Pre-Transfer Card,
     Trading Playbook, Weekly Review, DYOR Worksheet, Family Emergency
     Plan, 3-Wallet Map, and downloadable Excel CSV Trade Journal)
   - Clean @media print A4 PDF mode (prints ONLY the selected sheet)
   - Interactive On-Screen Quick Pre-Flight Checklist Tab
   - Zero external dependencies — 100% offline-friendly
   Zero emojis — crisp inline vector SVG icons only.
===================================================================== */
(function () {
  'use strict';

  const RS_CHECK_KEY = 'crypto_v2_resources_quickcheck';
  const _toFa = v => (typeof window.toFa === 'function' ? window.toFa(v) : String(v).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]));
  const _toast = msg => (typeof window.toast === 'function' ? window.toast(msg) : console.log(msg));

  let quickDone = new Set(JSON.parse(localStorage.getItem(RS_CHECK_KEY) || '[]'));

  // Scoped CSS + crisp A4 print stylesheet
  const style = document.createElement('style');
  style.textContent = `
    .rs-hero {
      background: linear-gradient(125deg, #0f172a 0%, #047857 55%, #1d4ed8 100%);
      border-radius: var(--radius-xl); padding: 26px 30px; color: #fff;
      display: flex; align-items: center; justify-content: space-between; gap: 18px; flex-wrap: wrap;
      margin-bottom: 18px; box-shadow: var(--shadow-md);
    }
    .rs-hero h1 { font-size: clamp(1.36rem, 2.4vw, 1.9rem); font-weight: 900; margin: 8px 0 6px; }
    .rs-hero p { color: rgba(255,255,255,0.88); font-size: 0.91rem; max-width: 650px; }

    .rs-tabs { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 16px; }
    .rs-tab {
      display: inline-flex; align-items: center; gap: 7px; padding: 10px 15px; border-radius: 12px;
      border: 1px solid var(--border); background: var(--bg-surface); color: var(--text-secondary);
      font-family: inherit; font-size: 0.84rem; font-weight: 700; cursor: pointer; transition: all 0.16s ease;
    }
    .rs-tab:hover { border-color: var(--border-strong); color: var(--text-primary); }
    .rs-tab.active { background: var(--emerald); color: #fff; border-color: var(--emerald); box-shadow: 0 6px 16px -6px rgba(5,150,105,0.48); }

    .rs-panel { display: none; }
    .rs-panel.active { display: block; animation: viewFade 0.24s ease; }

    .rs-filters { display: flex; gap: 7px; flex-wrap: wrap; margin-bottom: 16px; }
    .rs-fbtn {
      padding: 6px 13px; border-radius: 999px; border: 1px solid var(--border);
      background: var(--bg-surface); color: var(--text-secondary);
      font-family: inherit; font-size: 0.79rem; font-weight: 700; cursor: pointer;
    }
    .rs-fbtn.active { background: var(--emerald-soft); border-color: var(--emerald); color: var(--emerald); }

    .rs-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(275px, 1fr)); gap: 15px; }
    .rs-card {
      background: var(--bg-surface); border: 1px solid var(--border); border-radius: 18px;
      padding: 18px; display: flex; flex-direction: column; gap: 10px;
      box-shadow: var(--shadow-xs); transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
    }
    .rs-card:hover { transform: translateY(-3px); border-color: var(--emerald-border); box-shadow: var(--shadow-md); }
    .rs-icon-box { width: 44px; height: 44px; border-radius: 13px; display: grid; place-items: center; }
    .rs-card h3 { font-size: 0.96rem; font-weight: 800; line-height: 1.4; }
    .rs-card p { font-size: 0.82rem; color: var(--text-secondary); line-height: 1.6; flex: 1; }
    .rs-card-actions { display: flex; gap: 8px; flex-wrap: wrap; padding-top: 10px; border-top: 1px solid var(--border); }

    .rs-check-row {
      display: flex; align-items: center; gap: 12px; padding: 13px 16px;
      border-radius: 13px; background: var(--bg-surface); border: 1px solid var(--border);
      cursor: pointer; margin-bottom: 8px; font-size: 0.87rem; font-weight: 700;
      transition: all 0.16s ease;
    }
    .rs-check-row:hover { border-color: var(--emerald-border); }
    .rs-check-row.done { background: var(--emerald-soft); border-color: var(--emerald); color: var(--emerald); }

    /* Print Preview Modal */
    .rs-modal-bg {
      display: none; position: fixed; inset: 0; z-index: 165;
      background: rgba(15, 23, 42, 0.65); backdrop-filter: blur(4px);
      padding: 20px; align-items: center; justify-content: center; overflow-y: auto;
    }
    .rs-modal-bg.open { display: flex; }
    .rs-modal {
      background: var(--bg-surface); border: 1px solid var(--border); border-radius: 22px;
      max-width: 860px; width: 100%; padding: 22px; max-height: 92vh; overflow-y: auto;
      box-shadow: var(--shadow-lg); animation: viewFade 0.22s ease;
    }
    .rs-sheet {
      background: #ffffff; color: #0f172a; border: 1.5px solid #cbd5e1;
      border-radius: 14px; padding: 28px 30px; margin-top: 12px; direction: rtl;
    }
    .rs-sheet h2 { font-size: 1.32rem; font-weight: 900; color: #0f172a; margin-bottom: 4px; }
    .rs-sheet .sub { font-size: 0.82rem; color: #475569; margin-bottom: 18px; padding-bottom: 12px; border-bottom: 2px solid #0f172a; }
    .rs-sheet-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; margin: 14px 0; }
    .rs-seed-slot {
      border: 1.5px solid #94a3b8; border-radius: 8px; padding: 9px 11px;
      display: flex; align-items: center; gap: 8px; font-family: var(--font-mono); font-size: 0.8rem; direction: ltr;
    }
    .rs-seed-slot span { color: #64748b; font-weight: 800; min-width: 22px; }
    .rs-blank-line { border-bottom: 1.5px solid #cbd5e1; height: 24px; flex: 1; }
    .rs-form-box { border: 1px solid #cbd5e1; border-radius: 10px; padding: 12px 14px; margin-bottom: 10px; }
    .rs-form-box label { display: block; font-size: 0.78rem; font-weight: 800; color: #334155; margin-bottom: 6px; }
    .rs-check-line { display: flex; align-items: center; gap: 10px; padding: 8px 0; border-bottom: 1px dashed #e2e8f0; font-size: 0.86rem; color: #1e293b; }
    .rs-sq { width: 16px; height: 16px; border: 2px solid #334155; border-radius: 4px; flex-shrink: 0; }
    .rs-sheet-table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 0.82rem; }
    .rs-sheet-table th, .rs-sheet-table td { border: 1px solid #cbd5e1; padding: 10px; text-align: right; color: #0f172a; }
    .rs-sheet-table th { background: #f1f5f9; font-weight: 800; }

    @media print {
      body * { visibility: hidden !important; }
      #rsPrintTarget, #rsPrintTarget * { visibility: visible !important; }
      #rsPrintTarget {
        position: fixed !important; inset: 0 !important; width: 100% !important;
        border: none !important; margin: 0 !important; padding: 18px 24px !important;
        background: #ffffff !important; color: #0f172a !important;
      }
    }
    @media (max-width: 720px) {
      .rs-sheet-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .rs-sheet { padding: 18px 16px; }
    }
  `;
  document.head.appendChild(style);

  /* =====================================================================
     8 READY-TO-PRINT TEMPLATES & CHECKLISTS
  ===================================================================== */
  const seedSlotsHtml = Array.from({ length: 24 }, (_, i) => `
    <div class="rs-seed-slot"><span>${String(i + 1).padStart(2, '0')}</span><div class="rs-blank-line" style="height:18px"></div></div>
  `).join('');

  const TEMPLATES = [
    {
      id: 'seed-sheet', cat: 'security', type: 'PDF / A4 چاپی',
      icon: 'i-key', col: 'var(--rose)', bg: 'var(--rose-soft)',
      title: 'برگه آفلاین نگهداری ۲۴ کلمه بازیابی',
      en: 'Offline Seed Phrase Backup Sheet',
      desc: 'قالب تمیز و بدون علامت حساس برای چاپ و نوشتن دستی با خودکار — هرگز کلمات واقعی را در کامپیوتر تایپ نکنید!',
      html: `
        <h2>برگه نگهداری آفلاین عبارت بازیابی</h2>
        <div class="sub">هشدار: این برگه را خالی چاپ کنید و کلمات را فقط با خودکار بنویسید. هیچ‌وقت عکس یا اسکرین‌شات نگیرید!</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:14px">
          <div class="rs-form-box"><label>نام مستعار کیف پول (Wallet Label):</label><div class="rs-blank-line"></div></div>
          <div class="rs-form-box"><label>تاریخ ساخت (Date):</label><div class="rs-blank-line"></div></div>
        </div>
        <div class="rs-sheet-grid">${seedSlotsHtml}</div>
        <div class="rs-form-box" style="margin-top:12px">
          <label>آیا Passphrase (کلمه ۲۵ام) دارد؟ بله [ ]  خیر [ ] — محل نگهداری جداگانه (خودِ کلمه را اینجا ننویسید!):</label>
          <div class="rs-blank-line"></div>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:0.78rem;color:#64748b;margin-top:16px">
          <span>نسخه ۱ از ۲ (محل امن اول) / نسخه ۲ از ۲ (محل امن دوم)</span>
          <span>تست بازیابی با مبلغ کوچک انجام شد: [ ] بله</span>
        </div>
      `
    },
    {
      id: 'pre-transfer', cat: 'security', type: 'PDF / چک‌لیست میز',
      icon: 'i-shield', col: 'var(--emerald)', bg: 'var(--emerald-soft)',
      title: 'کارت ضدخطا قبل از انتقال و P2P',
      en: 'Pre-Transfer & P2P Safety Card',
      desc: '۱۰ بررسی سریع که قبل از زدن دکمه Send یا Release در صرافی P2P جلوی ۹۹٪ ضررهای انسانی را می‌گیرد.',
      html: `
        <h2>کارت ایمنی ۱۰ مرحله‌ای انتقال و P2P</h2>
        <div class="sub">قبل از تایید هر انتقال بزرگ یا معامله P2P، تمام ۱۰ مربع زیر را تیک بزنید.</div>
        ${[
          '۱. نام شبکه فرستنده و گیرنده ۱۰۰٪ یکسان است (مثلاً هر دو TRC20 یا BEP20).',
          '۲. علاوه بر اول و آخر آدرس، حداقل ۴ حرف از وسط آدرس هم مقایسه شده است.',
          '۳. آدرس از History تراکنش‌های قبلی کاپی نشده (ضد Address Poisoning).',
          '۴. در صورت نیاز شبکه (TON / XRP / XLM / صرافی)، کد Memo / Tag دقیق وارد شده است.',
          '۵. موجودی کافی کوین اصلی شبکه (TRX / BNB / ETH / SOL) برای گس‌فی وجود دارد.',
          '۶. برای اولین ارسال به آدرس جدید، تست کوچک ($5-$10) فرستاده و تایید شده است.',
          '۷. در P2P نام حساب بانکی فرستنده دقیقاً با نام احراز هویت در صرافی یکی است.',
          '۸. کلمه Crypto / USDT / Bitcoin در توضیحات انتقال بانکی نوشته نشده است.',
          '۹. در فروش P2P موجودی واقعی داخل اپلیکیشن بانک (نه اسکرین‌شات/SMS) تایید شده است.',
          '۱۰. TXID رسمی تراکنش در بلاک‌اکسپلورر (Tronscan / Etherscan / Mempool) بررسی و ثبت شد.'
        ].map(t => `<div class="rs-check-line"><span class="rs-sq"></span><span>${t}</span></div>`).join('')}
      `
    },
    {
      id: 'playbook', cat: 'trading', type: 'PDF / A4 چاپی',
      icon: 'i-book', col: 'var(--blue)', bg: 'var(--blue-soft)',
      title: 'قانون‌نامه ۱ صفحه‌ای معامله‌گری',
      en: 'One-Page Trading Playbook',
      desc: 'قوانین شخصی شما در یک صفحه تمیز برای نصب کنار میز یا نگهداری در دفترچه معاملات.',
      html: `
        <h2>قانون‌نامه شخصی معامله‌گری (My Trading Playbook)</h2>
        <div class="sub">آکادمی کریپتو • تعهد شخصی من برای دوری از طمع، ترس و معامله انتقامی</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
          <div class="rs-form-box"><label>نام و تخلص:</label><div class="rs-blank-line"></div></div>
          <div class="rs-form-box"><label>سبک اصلی (DCA / Swing / ترکیبی):</label><div class="rs-blank-line"></div></div>
          <div class="rs-form-box"><label>حداکثر ریسک در هر معامله (پیشنهاد: ۱٪):</label><div class="rs-blank-line"></div></div>
          <div class="rs-form-box"><label>قطع‌کن روزانه (مثلاً ۲ ضرر متوالی):</label><div class="rs-blank-line"></div></div>
          <div class="rs-form-box"><label>تایم‌فریم اصلی و ورود (مثلاً 1D / 4H):</label><div class="rs-blank-line"></div></div>
          <div class="rs-form-box"><label>حداقل نسبت سود به ریسک (R:R):</label><div class="rs-blank-line"></div></div>
        </div>
        <div class="rs-form-box"><label>ارزهای مجاز من (Focus Watchlist):</label><div class="rs-blank-line"></div></div>
        <div class="rs-form-box"><label>شرایط ورود A+ من (حداقل ۳ هم‌گرایی):</label><div class="rs-blank-line"></div><div class="rs-blank-line"></div></div>
        <div class="rs-form-box"><label>قانون خروج پله‌ای (TP1 / TP2 / TP3):</label><div class="rs-blank-line"></div></div>
        <div class="rs-form-box"><label>تعهد شخصی و امضا:</label><div class="rs-blank-line"></div></div>
      `
    },
    {
      id: 'weekly-review', cat: 'review', type: 'PDF / هفتگی',
      icon: 'i-chart', col: 'var(--indigo)', bg: 'var(--indigo-soft)',
      title: 'فرم مرور هفتگی ۳۰ دقیقه‌ای بازار',
      en: 'Weekly Sunday Review Sheet',
      desc: 'قالب استاندارد برای مرور هفتگی بیت‌کوین، BTC.D، داده‌های Coinglass و درس‌های ژورنال.',
      html: `
        <h2>فرم مرور هفتگی بازار (Sunday Review)</h2>
        <div class="sub">هفته‌ای ۳۰ دقیقه با آرامش — بدون استرس چک کردن چارت هر ۵ دقیقه!</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
          <div class="rs-form-box"><label>تاریخ هفته:</label><div class="rs-blank-line"></div></div>
          <div class="rs-form-box"><label>روند هفتگی BTC/USDT:</label><div class="rs-blank-line"></div></div>
          <div class="rs-form-box"><label>جهت BTC.D (دامیننس بیت‌کوین):</label><div class="rs-blank-line"></div></div>
          <div class="rs-form-box"><label>شاخص ترس و طمع (Fear &amp; Greed):</label><div class="rs-blank-line"></div></div>
        </div>
        <div class="rs-form-box"><label>مهم‌ترین نواحی حمایت و مقاومت هفته جدید:</label><div class="rs-blank-line"></div><div class="rs-blank-line"></div></div>
        <div class="rs-form-box"><label>وضعیت Funding Rate و Open Interest (آیا بیش از حد داغ است؟):</label><div class="rs-blank-line"></div></div>
        <div class="rs-form-box"><label>اخبار و رویدادهای مهم هفته پیش‌رو (CPI / FOMC / Unlock):</label><div class="rs-blank-line"></div></div>
        <div class="rs-form-box"><label>بزرگ‌ترین اشتباه یا درس معاملاتی هفته گذشته:</label><div class="rs-blank-line"></div></div>
      `
    },
    {
      id: 'dyor-sheet', cat: 'review', type: 'PDF / تحقیق',
      icon: 'i-sparkles', col: 'var(--amber)', bg: 'var(--amber-soft)',
      title: 'فرم کامل تحقیق پروژه (DYOR Worksheet)',
      en: 'DYOR Project Research Sheet',
      desc: 'قبل از خرید هر آلت‌کوین جدید، این ۱ صفحه را پر کنید تا اسیر تبلیغات و تله VC نشوید.',
      html: `
        <h2>برگه تحقیق حرفه‌ای پروژه (DYOR Worksheet)</h2>
        <div class="sub">اگر در کمتر از ۲ دقیقه نتوانید این موارد را پر کنید، آماده خرید این ارز نیستید!</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
          <div class="rs-form-box"><label>نام ارز / Ticker / شبکه:</label><div class="rs-blank-line"></div></div>
          <div class="rs-form-box"><label>قیمت فعلی / Market Cap / FDV:</label><div class="rs-blank-line"></div></div>
          <div class="rs-form-box"><label>درصد عرضه آزاد (Circulating Float %):</label><div class="rs-blank-line"></div></div>
          <div class="rs-form-box"><label>تاریخ آزادسازی بزرگ بعدی (Tokenomist):</label><div class="rs-blank-line"></div></div>
        </div>
        <div class="rs-form-box"><label>مشکل واقعی و محصول قابل استفاده پروژه چیست؟</label><div class="rs-blank-line"></div></div>
        <div class="rs-form-box"><label>وضعیت TVL و درآمد کارمزد واقعی (DeFiLlama):</label><div class="rs-blank-line"></div></div>
        <div class="rs-form-box"><label>بررسی Bubblemaps (کلاستر نهنگ دارد؟) و Audit:</label><div class="rs-blank-line"></div></div>
        <div class="rs-form-box"><label>امتیاز نهایی (از ۱۰۰) و حکم (بخر / صبر کن / رد کن):</label><div class="rs-blank-line"></div></div>
      `
    },
    {
      id: 'family-plan', cat: 'security', type: 'PDF / اضطراری',
      icon: 'i-shield-alert', col: 'var(--rose)', bg: 'var(--rose-soft)',
      title: 'برگه اضطراری میراث دیجیتال خانواده',
      en: 'Family Emergency Recovery Guide',
      desc: 'راهنمای مهروموم‌شده برای یک فرد کاملاً مورد اعتماد خانواده — بدون نوشتن کلیدها در فایل دیجیتال!',
      html: `
        <h2>راهنمای اضطراری دارایی‌های دیجیتال خانواده</h2>
        <div class="sub">این برگه را در یک پاکت مهروموم‌شده کنار اسناد مهم نگهداری کنید. (هرگز رمز کامل را اینجا ننویسید!)</div>
        <div class="rs-form-box"><label>۱. چه پلتفرم‌ها و کیف پول‌هایی وجود دارد؟ (فقط نام اپلیکیشن/دستگاه، نه رمز!):</label><div class="rs-blank-line"></div><div class="rs-blank-line"></div></div>
        <div class="rs-form-box"><label>۲. محل نگهداری کاغذهای ۲۴ کلمه بازیابی (و در صورت وجود، محل جداگانه Passphrase):</label><div class="rs-blank-line"></div><div class="rs-blank-line"></div></div>
        <div class="rs-form-box"><label>۳. نام فرد مطمئن آشنا به کریپتو که می‌توانید فقط برای مشاوره (بدون دادن ۱۲ کلمه!) بپرسید:</label><div class="rs-blank-line"></div></div>
        <div class="rs-form-box" style="background:#fff1f2;border-color:#fecdd3">
          <label style="color:#be123c">هشدار حیاتی برای خانواده:</label>
          <div style="font-size:0.84rem;color:#881337;line-height:1.7">
            هیچ شرکت، بانک یا «پشتیبانی» هیچ‌گاه اجازه ندارد ۱۲/۲۴ کلمه بازیابی را از شما بخواهد. اگر کسی در تلگرام، واتس‌اپ یا ایمیل درخواست کلمات کرد یا قول کمک در ازای ارسال آن‌ها داد، <strong>۱۰۰٪ کلاهبردار است!</strong>
          </div>
        </div>
      `
    },
    {
      id: 'three-wallet', cat: 'security', type: 'PDF / جدول',
      icon: 'i-layers', col: 'var(--cyan)', bg: 'var(--cyan-soft)',
      title: 'نقشه معماری ۳ کیف پول شخصی',
      en: '3-Wallet Security Architecture',
      desc: 'جدول مرتب برای تفکیک گاوصندوق، کیف پول عملیاتی و کیف پول خط مقدم (هر کدام با Seed مجزا).',
      html: `
        <h2>نقشه ساختار امنیتی ۳ کیف پول مجزا</h2>
        <div class="sub">قانون طلایی: هر ۳ کیف پول باید ۱۲/۲۴ کلمه بازیابی کاملاً جداگانه داشته باشند!</div>
        <table class="rs-sheet-table">
          <thead>
            <tr><th>نوع کیف پول</th><th>نام / اپلیکیشن</th><th>سهم سرمایه</th><th>کارهای مجاز</th><th>محل نگهداری بکاپ</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>۱. گاوصندوق (Vault)</strong></td><td style="height:54px"></td><td>۷۰٪ تا ۸۵٪</td><td>فقط دریافت و ارسال به کیف ۲ — صفر اتصال به سایت!</td><td></td></tr>
            <tr><td><strong>۲. عملیاتی (Warm)</strong></td><td style="height:54px"></td><td>۱۰٪ تا ۲۵٪</td><td>سواپ در Uniswap/Aave، پرداخت‌های روزمره</td><td></td></tr>
            <tr><td><strong>۳. خط مقدم (Burner)</strong></td><td style="height:54px"></td><td>$10 تا $50</td><td>ایردراپ، تست‌نت، لینک‌های جدید و آزمایشی</td><td></td></tr>
          </tbody>
        </table>
      `
    },
    {
      id: 'journal-csv', cat: 'csv', type: 'دانلود فایل Excel CSV',
      icon: 'i-download', col: 'var(--emerald)', bg: 'var(--emerald-soft)',
      title: 'قالب اکسل ژورنال معاملات (CSV)',
      en: 'Trade Journal Spreadsheet (.csv)',
      desc: 'دانلود مستقیم یک فایل استاندارد CSV همراه با ستون‌های حرفه‌ای و ۳ معامله نمونه — آماده باز کردن در Excel و Google Sheets!',
      isCsv: true
    }
  ];

  /* =====================================================================
     Create Resources Hub View & Preview Modal
  ===================================================================== */
  const contentPad = document.querySelector('.content-pad');
  const view = document.createElement('section');
  view.className = 'view';
  view.id = 'viewResourcesHub';

  view.innerHTML = `
    <div class="rs-hero">
      <div>
        <span class="chip" style="background:rgba(255,255,255,0.16);color:#fff;border:1px solid rgba(255,255,255,0.28)">
          <svg class="icon icon-sm"><use href="#i-download"></use></svg>
          منابع آفلاین • ۸ قالب استاندارد A4 و Excel
        </span>
        <h1>مرکز دانلود و چک‌لیست‌های چاپی</h1>
        <p>تمام برگه‌های کاربردی که یک کاربر حرفه‌ای کریپتو کنار میزش نیاز دارد — قابل پیش‌نمایش، <strong>چاپ تمیز یا ذخیره PDF</strong> و دانلود مستقیم فایل CSV ژورنال معاملات!</p>
      </div>
      <div style="background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.22);border-radius:16px;padding:13px 18px;text-align:center">
        <div style="font-size:0.74rem;opacity:0.85">قالب‌های آماده</div>
        <div class="mono" style="font-size:1.6rem;font-weight:900">8 / 8</div>
      </div>
    </div>

    <div class="rs-tabs">
      <button class="rs-tab active" data-rstab="templates"><svg class="icon icon-sm"><use href="#i-download"></use></svg>قالب‌های چاپی و CSV</button>
      <button class="rs-tab" data-rstab="quick"><svg class="icon icon-sm"><use href="#i-check-circle"></use></svg>چک‌لیست سریع تعاملی</button>
    </div>

    <!-- TAB 1: Templates Grid -->
    <div class="rs-panel active" id="rsPanel-templates">
      <div class="rs-filters" id="rsFilters">
        <button class="rs-fbtn active" data-rsf="all">همه (۸)</button>
        <button class="rs-fbtn" data-rsf="security">امنیت و بکاپ (۳)</button>
        <button class="rs-fbtn" data-rsf="trading">معامله‌گری (۱)</button>
        <button class="rs-fbtn" data-rsf="review">تحقیق و مرور (۲)</button>
        <button class="rs-fbtn" data-rsf="csv">فایل Excel / CSV (۱)</button>
      </div>
      <div class="rs-grid" id="rsGrid"></div>
    </div>

    <!-- TAB 2: Interactive On-Screen Quick Checklist -->
    <div class="rs-panel" id="rsPanel-quick">
      <div class="sub-card" style="background:var(--bg-surface)">
        <div class="lab-bar">
          <div>
            <h3 style="margin:0">چک‌لیست سریع قبل از انتقال پول یا ورود به معامله</h3>
            <p style="font-size:0.82rem;color:var(--text-muted)">سریع تیک بزنید و بعد از انجام کار دکمه پاکسازی را بزنید.</p>
          </div>
          <div style="display:flex;gap:8px;align-items:center">
            <span class="chip chip-emerald" id="rsQuickPct">۰٪</span>
            <button class="btn btn-secondary btn-sm" id="rsQuickReset"><svg class="icon icon-sm"><use href="#i-refresh"></use></svg>پاکسازی</button>
          </div>
        </div>
        <div class="bar-track" style="height:10px;margin-bottom:14px"><div class="bar-fill" id="rsQuickBar" style="width:0%"></div></div>
        <div id="rsQuickList"></div>
      </div>
    </div>
  `;
  contentPad.appendChild(view);

  // Printable Preview Modal
  const modalBg = document.createElement('div');
  modalBg.className = 'rs-modal-bg';
  modalBg.innerHTML = `<div class="rs-modal" id="rsModalBody"></div>`;
  document.body.appendChild(modalBg);
  modalBg.addEventListener('click', e => { if (e.target === modalBg) modalBg.classList.remove('open'); });

  function downloadCsvJournal() {
    const rows = [
      ['Date', 'Pair', 'Side', 'Timeframe', 'Setup_Grade', 'Entry_Price', 'Stop_Loss', 'Take_Profit', 'Position_Size_USD', 'PnL_USD', 'R_Multiple', 'Emotion', 'Lesson_Note'],
      ['2026-12-10', 'BTC/USDT', 'Spot Buy', '4H', 'A+', '90000', '87000', '97000', '500', '+38.50', '+2.3', 'Calm', 'Clean S/R Flip retest'],
      ['2026-12-14', 'ETH/USDT', 'Spot Buy', '1D', 'B', '3300', '3150', '3650', '400', '-18.00', '-1.0', 'Calm', 'Respected Stop-Loss'],
      ['2026-12-19', 'SOL/USDT', 'Long', '15m', 'C', '192', '185', '205', '300', '-21.00', '-1.4', 'FOMO', 'Chased green candle - avoid!']
    ];
    const csv = '\uFEFF' + rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'CryptoPro_Trade_Journal.csv';
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 250);
    _toast('فایل Excel / CSV ژورنال معاملات دانلود شد');
  }

  function openPreview(tpl) {
    document.getElementById('rsModalBody').innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">
        <div>
          <strong style="font-size:1.05rem">${tpl.title}</strong>
          <div class="mono" style="font-size:0.75rem;color:var(--text-muted)">${tpl.en}</div>
        </div>
        <div style="display:flex;gap:8px;align-items:center">
          <button class="btn btn-emerald btn-sm" id="rsPrintNow"><svg class="icon icon-sm"><use href="#i-download"></use></svg>چاپ / ذخیره PDF</button>
          <button class="icon-btn" id="rsCloseModal"><svg class="icon icon-sm"><use href="#i-x"></use></svg></button>
        </div>
      </div>
      <div class="rs-sheet" id="rsPrintTarget">${tpl.html}</div>
    `;
    modalBg.classList.add('open');
    document.getElementById('rsCloseModal').addEventListener('click', () => modalBg.classList.remove('open'));
    document.getElementById('rsPrintNow').addEventListener('click', () => window.print());
  }

  let curFilter = 'all';
  function renderTemplates() {
    const list = curFilter === 'all' ? TEMPLATES : TEMPLATES.filter(t => t.cat === curFilter);
    document.getElementById('rsGrid').innerHTML = list.map(t => `
      <div class="rs-card">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <div class="rs-icon-box" style="background:${t.bg};color:${t.col}">
            <svg class="icon icon-lg"><use href="#${t.icon}"></use></svg>
          </div>
          <span class="chip chip-muted">${t.type}</span>
        </div>
        <div>
          <h3>${t.title}</h3>
          <div class="mono" style="font-size:0.72rem;color:var(--text-muted);text-align:right;margin-top:2px">${t.en}</div>
        </div>
        <p>${t.desc}</p>
        <div class="rs-card-actions">
          ${t.isCsv
            ? `<button class="btn btn-emerald btn-sm" style="flex:1" data-rs-csv="1"><svg class="icon icon-sm"><use href="#i-download"></use></svg>دانلود مستقیم CSV</button>`
            : `<button class="btn btn-primary btn-sm" style="flex:1" data-rs-open="${t.id}">پیش‌نمایش و چاپ PDF</button>`
          }
        </div>
      </div>
    `).join('');

    view.querySelectorAll('[data-rs-csv]').forEach(b => b.addEventListener('click', downloadCsvJournal));
    view.querySelectorAll('[data-rs-open]').forEach(b => b.addEventListener('click', () => {
      const tpl = TEMPLATES.find(x => x.id === b.dataset.rsOpen);
      if (tpl) openPreview(tpl);
    }));
  }
  renderTemplates();

  // Quick interactive checklist
  const quickItems = [
    ['rq1', 'آیا شبکه (TRC20 / BEP20 / ERC20 / TON) با مقصد ۱۰۰٪ یکسان است؟'],
    ['rq2', 'آیا ۴ حرف وسط آدرس را علاوه بر اول و آخر چک کرده‌ام؟'],
    ['rq3', 'آیا کد Memo / Tag (اگر لازم است) وارد شده است؟'],
    ['rq4', 'آیا موجودی گس‌فی (TRX / BNB / ETH / SOL) کافی است؟'],
    ['rq5', 'آیا قبل از ارسال بزرگ، تست کوچک انجام داده‌ام؟'],
    ['rq6', 'اگر معامله است: آیا Stop-Loss و حداکثر ریسک ۱٪ مشخص است؟'],
    ['rq7', 'اگر معامله P2P است: آیا نام حساب بانکی هم‌نام و پول داخل بانک چک شده است؟'],
    ['rq8', 'آیا از نظر روحی آرام هستم (بدون FOMO، عجله یا انتقام)؟']
  ];
  function renderQuick() {
    document.getElementById('rsQuickList').innerHTML = quickItems.map(([id, txt]) => `
      <div class="rs-check-row ${quickDone.has(id) ? 'done' : ''}" data-rq="${id}">
        <span class="check-box" style="margin:0;width:22px;height:22px"><svg class="icon icon-sm" style="width:13px;height:13px;stroke-width:3"><use href="#i-check"></use></svg></span>
        <span>${txt}</span>
      </div>
    `).join('');
    view.querySelectorAll('[data-rq]').forEach(r => r.addEventListener('click', () => {
      const id = r.dataset.rq;
      if (quickDone.has(id)) quickDone.delete(id); else quickDone.add(id);
      localStorage.setItem(RS_CHECK_KEY, JSON.stringify([...quickDone]));
      renderQuick();
    }));
    const pct = Math.round((quickDone.size / quickItems.length) * 100);
    document.getElementById('rsQuickPct').textContent = _toFa(pct) + '٪';
    document.getElementById('rsQuickBar').style.width = pct + '%';
  }
  document.getElementById('rsQuickReset').addEventListener('click', () => {
    quickDone.clear(); localStorage.setItem(RS_CHECK_KEY, '[]'); renderQuick(); _toast('چک‌لیست پاک شد');
  });
  renderQuick();

  /* =====================================================================
     Tabs, Filters & Hook into Dashboard Hub Card + Sidebar
  ===================================================================== */
  view.querySelectorAll('[data-rstab]').forEach(b => b.addEventListener('click', () => {
    view.querySelectorAll('[data-rstab]').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    view.querySelectorAll('.rs-panel').forEach(p => p.classList.remove('active'));
    document.getElementById('rsPanel-' + b.dataset.rstab).classList.add('active');
  }));
  view.querySelectorAll('[data-rsf]').forEach(b => b.addEventListener('click', () => {
    view.querySelectorAll('[data-rsf]').forEach(x => x.classList.remove('active'));
    b.classList.add('active'); curFilter = b.dataset.rsf; renderTemplates();
  }));

  function openResourcesHub() {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.querySelectorAll('.sidebar .side-item').forEach(b => b.classList.remove('active'));
    view.classList.add('active');
    document.getElementById('navHub-resources')?.classList.add('active');
    const backBtn = document.getElementById('btnBackDashTop');
    if (backBtn) backBtn.style.display = 'inline-flex';
    const bc = document.getElementById('breadcrumbs');
    if (bc) {
      bc.innerHTML = `<button id="rsCrumbHome">داشبورد</button><span>/</span><strong>مرکز دانلود و چک‌لیست‌های چاپی</strong>`;
      document.getElementById('rsCrumbHome').addEventListener('click', () => window.openDashboard());
    }
    if (typeof window.closeSidebar === 'function') window.closeSidebar();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  window.openResourcesHub = openResourcesHub;

  const hubCard = document.querySelector('[data-hub="resources"]');
  if (hubCard) {
    hubCard.classList.add('live');
    const chip = hubCard.querySelector('.chip');
    if (chip) { chip.className = 'chip chip-emerald'; chip.textContent = '۸ قالب فعال'; }
    const foot = hubCard.querySelector('.hub-foot');
    if (foot) { foot.style.color = 'var(--emerald)'; foot.querySelector('span').textContent = 'مشاهده و دانلود قالب‌ها'; }
    hubCard.addEventListener('click', e => { e.stopImmediatePropagation(); openResourcesHub(); }, true);
  }
  const sideBtn = document.getElementById('navHub-resources');
  if (sideBtn) {
    const chip = sideBtn.querySelector('.chip');
    if (chip) { chip.className = 'chip chip-emerald'; chip.textContent = 'باز'; }
    sideBtn.addEventListener('click', e => { e.stopImmediatePropagation(); openResourcesHub(); }, true);
  }
})();