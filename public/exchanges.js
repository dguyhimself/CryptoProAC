/* =====================================================================
   CryptoPro Academy — Exchange Mastery Track (exchanges.js) — v2 Deep Edition
   - Authentic vector logos for Binance, Bybit & OKX
   - Clean focused Lesson Reader (NO confusing fake mock screenshots!)
   - 27 FULL step-by-step walkthroughs (12 Binance + 8 Bybit + 7 OKX):
     exact menu path chips, numbered steps, real numerical examples,
     common mistakes & pro tips (official English UI terms + clear Dari)
   - Side-by-side comparison matrix, 5 detailed troubleshooting guides,
     and an 8-question scenario quiz.
   Zero emojis — crisp inline vector SVG icons & official logos only.
===================================================================== */
(function () {
  'use strict';

  const EX_KEYS = {
    done: 'crypto_v2_exchanges_done_v2',
    quiz: 'crypto_v2_exchanges_quiz_v2'
  };

  const _toFa = v => (typeof window.toFa === 'function' ? window.toFa(v) : String(v).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]));
  const _toast = msg => (typeof window.toast === 'function' ? window.toast(msg) : console.log(msg));

  let exDone = new Set(JSON.parse(localStorage.getItem(EX_KEYS.done) || '[]'));

  // Authentic clean vector logos
  const LOGOS = {
    binance: (sz = 34) => `<svg width="${sz}" height="${sz}" viewBox="0 0 64 64" fill="none"><rect width="64" height="64" rx="16" fill="#0B0E11"/><path d="M32 12L42.2 22.2L37.4 27L32 21.6L26.6 27L21.8 22.2L32 12ZM12 32L16.8 27.2L21.6 32L16.8 36.8L12 32ZM32 52L21.8 41.8L26.6 37L32 42.4L37.4 37L42.2 41.8L32 52ZM52 32L47.2 36.8L42.4 32L47.2 27.2L52 32ZM32 27.2L36.8 32L32 36.8L27.2 32L32 27.2Z" fill="#F0B90B"/></svg>`,
    bybit: (sz = 34) => `<svg width="${sz}" height="${sz}" viewBox="0 0 64 64" fill="none"><rect width="64" height="64" rx="16" fill="#17181E"/><text x="15" y="42" font-family="JetBrains Mono, sans-serif" font-size="21" font-weight="900" fill="#FFFFFF">B</text><rect x="31" y="18" width="6" height="28" rx="2.5" fill="#F7A600"/><text x="40" y="42" font-family="JetBrains Mono, sans-serif" font-size="21" font-weight="900" fill="#FFFFFF">B</text></svg>`,
    okx: (sz = 34) => `<svg width="${sz}" height="${sz}" viewBox="0 0 64 64" fill="none"><rect width="64" height="64" rx="16" fill="#000000" stroke="#334155" stroke-width="1.5"/><rect x="14" y="14" width="11.5" height="11.5" rx="2.5" fill="#FFFFFF"/><rect x="38.5" y="14" width="11.5" height="11.5" rx="2.5" fill="#FFFFFF"/><rect x="26.25" y="26.25" width="11.5" height="11.5" rx="2.5" fill="#FFFFFF"/><rect x="14" y="38.5" width="11.5" height="11.5" rx="2.5" fill="#FFFFFF"/><rect x="38.5" y="38.5" width="11.5" height="11.5" rx="2.5" fill="#FFFFFF"/></svg>`
  };

  // Clean, spacious, textbook-grade typography CSS
  const style = document.createElement('style');
  style.textContent = `
    .ex-dash-section { margin-top: 34px; }
    .ex-track-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; }
    .ex-track-card {
      background: var(--bg-surface); border: 1px solid var(--border);
      border-radius: var(--radius-lg); overflow: hidden;
      display: flex; flex-direction: column; cursor: pointer;
      box-shadow: var(--shadow-xs); transition: all 0.22s cubic-bezier(0.22, 1, 0.36, 1);
      position: relative;
    }
    .ex-track-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-md); border-color: var(--amber-border); }
    .ex-track-cover {
      height: 122px; padding: 18px 20px; position: relative;
      display: flex; align-items: center; justify-content: space-between; overflow: hidden; color: #fff;
    }
    .ex-cov-binance { background: linear-gradient(135deg, #0b0e11 0%, #241d0b 60%, #926800 100%); }
    .ex-cov-bybit   { background: linear-gradient(135deg, #0f172a 0%, #1f2430 60%, #b45309 100%); }
    .ex-cov-okx     { background: linear-gradient(135deg, #09090b 0%, #1e293b 62%, #475569 100%); }
    .ex-track-body { padding: 16px 18px; display: flex; flex-direction: column; gap: 8px; flex: 1; }
    .ex-track-body h3 { font-size: 1rem; font-weight: 800; }
    .ex-track-body p { font-size: 0.82rem; color: var(--text-secondary); line-height: 1.62; flex: 1; }
    .ex-track-foot {
      display: flex; justify-content: space-between; align-items: center;
      padding-top: 10px; border-top: 1px solid var(--border); font-size: 0.77rem; font-weight: 700;
    }
    body.cp-locked .ex-track-card { filter: grayscale(0.95) saturate(0.2); opacity: 0.76; box-shadow: none !important; }
    body.cp-locked .ex-track-card:hover { filter: grayscale(0.15) saturate(0.95); opacity: 0.98; box-shadow: var(--shadow-md) !important; }

    /* Workspace Hero */
    .ex-hero {
      background: linear-gradient(125deg, #0b0e11 0%, #1e293b 58%, #926800 100%);
      border-radius: var(--radius-xl); padding: 26px 30px; color: #fff;
      display: flex; align-items: center; justify-content: space-between; gap: 18px; flex-wrap: wrap;
      margin-bottom: 18px; box-shadow: var(--shadow-md);
    }
    .ex-hero h1 { font-size: clamp(1.36rem, 2.4vw, 1.9rem); font-weight: 900; margin: 8px 0 6px; }
    .ex-hero p { color: rgba(255,255,255,0.88); font-size: 0.91rem; max-width: 660px; }

    .ex-tabs { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 6px; margin-bottom: 18px; }
    .ex-tab {
      display: inline-flex; align-items: center; gap: 9px; white-space: nowrap;
      padding: 9px 15px; border-radius: 13px; border: 1px solid var(--border);
      background: var(--bg-surface); color: var(--text-secondary);
      font-family: inherit; font-size: 0.85rem; font-weight: 800; cursor: pointer; transition: all 0.16s ease;
    }
    .ex-tab:hover { border-color: var(--border-strong); color: var(--text-primary); }
    .ex-tab.active { background: var(--text-primary); color: var(--bg-surface); border-color: var(--text-primary); box-shadow: var(--shadow-sm); }
    .ex-panel { display: none; }
    .ex-panel.active { display: block; animation: viewFade 0.24s ease; }

    /* Focused 2-Column Textbook Lesson Reader */
    .ex-reader {
      display: grid;
      grid-template-columns: 300px minmax(0, 1fr);
      gap: 18px;
      align-items: start;
    }
    .ex-toc {
      background: var(--bg-surface); border: 1px solid var(--border);
      border-radius: 18px; padding: 14px; box-shadow: var(--shadow-xs);
      position: sticky; top: 82px; max-height: calc(100vh - 104px); overflow-y: auto;
    }
    .ex-toc-head {
      display: flex; align-items: center; justify-content: space-between; gap: 10px;
      padding: 4px 6px 12px; border-bottom: 1px solid var(--border); margin-bottom: 10px;
    }
    .ex-toc-btn {
      width: 100%; display: flex; align-items: center; gap: 10px;
      padding: 10px 11px; border-radius: 11px; border: 1px solid transparent;
      background: transparent; color: var(--text-secondary);
      font-family: inherit; font-size: 0.82rem; font-weight: 600; text-align: right;
      cursor: pointer; margin-bottom: 4px; transition: all 0.15s ease; line-height: 1.45;
    }
    .ex-toc-btn:hover { background: var(--bg-muted); color: var(--text-primary); }
    .ex-toc-btn.active { background: var(--blue-soft); border-color: var(--blue-border); color: var(--blue); font-weight: 800; }
    .ex-toc-num {
      width: 24px; height: 24px; border-radius: 7px; flex-shrink: 0;
      background: var(--bg-muted); color: var(--text-muted); font-size: 0.75rem; font-weight: 800;
      display: grid; place-items: center;
    }
    .ex-toc-btn.active .ex-toc-num { background: var(--blue); color: #fff; }
    .ex-toc-btn.done .ex-toc-num { background: var(--emerald); color: #fff; }

    /* Article Content Area */
    .ex-article {
      background: var(--bg-surface); border: 1px solid var(--border);
      border-radius: 20px; padding: 28px 30px; box-shadow: var(--shadow-xs);
    }
    .ex-article-head {
      padding-bottom: 18px; border-bottom: 1px solid var(--border); margin-bottom: 20px;
    }
    .ex-article-head h2 { font-size: 1.38rem; font-weight: 900; line-height: 1.4; margin: 10px 0 8px; }
    .ex-article-lead { font-size: 0.94rem; color: var(--text-secondary); line-height: 1.85; }

    .ex-path {
      display: flex; flex-wrap: wrap; align-items: center; gap: 6px;
      padding: 10px 14px; border-radius: 12px; background: var(--bg-subtle);
      border: 1px solid var(--border); margin-bottom: 20px; direction: ltr;
    }
    .ex-path-label { font-family: var(--font-sans); font-size: 0.76rem; font-weight: 800; color: var(--text-muted); margin-left: auto; direction: rtl; }
    .ex-path code {
      font-family: var(--font-mono); font-size: 0.77rem; font-weight: 700;
      background: var(--bg-surface); border: 1px solid var(--border-strong);
      color: var(--blue); padding: 3px 9px; border-radius: 7px;
    }
    .ex-path .sep { color: var(--text-muted); font-family: var(--font-mono); font-size: 0.8rem; }

    .ex-sec-title {
      font-size: 0.98rem; font-weight: 900; color: var(--text-primary);
      margin: 20px 0 10px; display: flex; align-items: center; gap: 8px;
    }
    .ex-steps { display: flex; flex-direction: column; gap: 10px; }
    .ex-step {
      display: flex; gap: 13px; align-items: flex-start;
      padding: 13px 16px; border-radius: 13px;
      background: var(--bg-subtle); border: 1px solid var(--border);
      font-size: 0.88rem; color: var(--text-primary); line-height: 1.8;
    }
    .ex-step-num {
      width: 26px; height: 26px; border-radius: 8px; background: var(--blue);
      color: #fff; font-weight: 900; font-size: 0.78rem; display: grid; place-items: center;
      flex-shrink: 0; margin-top: 2px;
    }
    .ex-step code {
      font-family: var(--font-mono); font-size: 0.8em; background: var(--bg-surface);
      border: 1px solid var(--border-strong); padding: 1px 6px; border-radius: 5px; direction: ltr; display: inline-block;
    }
    .ex-example-box {
      margin-top: 18px; padding: 15px 18px; border-radius: 14px;
      background: var(--blue-soft); border: 1px solid var(--blue-border);
      font-size: 0.87rem; line-height: 1.8; color: var(--text-primary);
    }
    .ex-example-box h4 { font-size: 0.89rem; font-weight: 900; color: var(--blue); margin-bottom: 5px; }
    .ex-warn-box {
      margin-top: 14px; padding: 15px 18px; border-radius: 14px;
      background: var(--rose-soft); border: 1px solid var(--rose-border);
      font-size: 0.87rem; line-height: 1.8; color: var(--text-primary);
    }
    .ex-warn-box h4 { font-size: 0.89rem; font-weight: 900; color: var(--rose); margin-bottom: 5px; }
    .ex-tip-box {
      margin-top: 14px; padding: 15px 18px; border-radius: 14px;
      background: var(--emerald-soft); border: 1px solid var(--emerald-border);
      font-size: 0.87rem; line-height: 1.8; color: var(--text-primary);
    }
    .ex-tip-box h4 { font-size: 0.89rem; font-weight: 900; color: var(--emerald); margin-bottom: 5px; }
    .ex-art-foot {
      margin-top: 24px; padding-top: 18px; border-top: 1px solid var(--border);
      display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap;
    }

    .ex-table-wrap { overflow-x: auto; border: 1px solid var(--border); border-radius: 16px; background: var(--bg-surface); margin-bottom: 18px; }
    .ex-table { width: 100%; border-collapse: collapse; min-width: 680px; font-size: 0.84rem; }
    .ex-table th, .ex-table td { padding: 12px 14px; text-align: right; border-bottom: 1px solid var(--border); vertical-align: top; }
    .ex-table thead th { background: var(--bg-subtle); color: var(--text-muted); font-weight: 800; font-size: 0.78rem; }
    .ex-table tbody tr:last-child td { border-bottom: none; }
    .ex-2col { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
    .ex-box { background: var(--bg-surface); border: 1px solid var(--border); border-radius: 18px; padding: 20px; box-shadow: var(--shadow-xs); }

    @media (max-width: 980px) {
      .ex-reader { grid-template-columns: 1fr; }
      .ex-toc { position: static; max-height: 290px; }
      .ex-track-grid { grid-template-columns: 1fr; }
    }
    @media (max-width: 720px) {
      .ex-2col { grid-template-columns: 1fr; }
      .ex-article { padding: 20px 16px; }
    }
  `;
  document.head.appendChild(style);

  /* =====================================================================
     FULL DEEP WALKTHROUGH DATA: 12 Binance + 8 Bybit + 7 OKX Lessons
  ===================================================================== */
  const DATA = {
    binance: {
      name: 'Binance', fa: 'بایننس ۰ تا ۱۰۰', time: 'حدود ۶۰ دقیقه',
      lessons: [
        {
          id: 'bn1', title: 'ساخت حساب رسمی و تشخیص اپلیکیشن جعلی', min: '۵ دقیقه',
          path: ['binance.com', 'Register', 'Sign up with Email', 'Verify Code'],
          lead: 'اولین و مهم‌ترین قدم این است که مطمئن شوید روی نسخه اصلی و رسمی بایننس ثبت‌نام می‌کنید. بسیاری از سرقت‌ها در همان روز اول به خاطر دانلود فایل‌های جعلی APK از تلگرام اتفاق می‌افتد.',
          steps: [
            'آدرس <code>binance.com</code> را خودتان دستی در مرورگر تایپ کنید (هرگز روی لینک تبلیغاتی اول گوگل یا لینک داخل گروه‌های تلگرام کلیک نکنید) و بلافاصله بوکمارک نمایید.',
            'برای موبایل: اپلیکیشن را فقط از <strong>Google Play</strong> یا <strong>App Store</strong> رسمی با نام سازنده <code>Binance Inc.</code> و بیش از ۱۰۰ میلیون دانلود نصب کنید.',
            'روی <code>Sign Up</code> بزنید و از یک <strong>ایمیل اختصاصی</strong> (مثلاً یک جیمیل تمیز که هیچ جا پخش نشده و روی خودش 2FA دارد) استفاده نمایید.',
            'یک رمز عبور طولانی (حداقل ۱۲ حرف، ترکیبی از حروف بزرگ، کوچک، عدد و علامت) بسازید که در هیچ سایت دیگری استفاده نکرده‌اید.',
            'کد ۶ رقمی تایید ارسال‌شده به ایمیل را وارد کنید و در همان لحظه رمز را در یک دفترچه کاغذی امن یادداشت نمایید.'
          ],
          example: 'اگر ایمیل شخصی اصلی‌تان در ده‌ها سایت دیگر ثبت شده، بهتر است یک جیمیل جدید فقط برای صرافی‌های کریپتو بسازید و نامش را هیچ‌جا منتشر نکنید.',
          mistake: 'نصب فایل <code>Binance_Pro.apk</code> از کانال‌های تلگرام یا واتس‌اپ! این فایل‌ها ظاهر دقیقاً مشابه دارند اما رمز و کدهای تایید شما را مستقیم برای هکر می‌فرستند.',
          tip: 'قبل از واریز حتی ۱۰ دالر، اول تمام تنظیمات امنیتی درس ۳ را کامل روشن کنید!'
        },
        {
          id: 'bn2', title: 'احراز هویت (KYC) و قوانین حیاتی IP / VPN',
          min: '۵ دقیقه',
          path: ['Profile Icon', 'Identification', 'Start Now', 'Document + Liveness'],
          lead: 'برای استفاده از P2P، برداشت کامل و دسترسی به تمام بخش‌های بایننس، تکمیل احراز هویت (<code>Identity Verification / KYC</code>) لازم است. همچنین رفتار شبکه و IP شما مستقیماً روی امنیت حساب اثر می‌گذارد.',
          steps: [
            'قبل از شروع KYC، نور محیط را خوب تنظیم کنید تا عکس کارت هویت یا پاسپورت کاملاً شفاف، بدون انعکاس نور و با تمام ۴ گوشه داخل کادر باشد.',
            'نام و تاریخ تولد را دقیقاً حرف‌به‌حرف مطابق مدرک انگلیسی (پاسپورت یا مدرک رسمی) وارد کنید؛ این نام بعداً برای <strong>تطابق حساب بانکی در P2P</strong> استفاده می‌شود.',
            'مرحله <code>Liveness Check</code> (چرخاندن سر یا پلک زدن مقابل دوربین) را با اینترنت پایدار انجام دهید.',
            'پس از تایید حساب (<code>Verified</code>)، روی قوانین دسترسی منطقه‌ای حساس باشید: اگر از VPN استفاده می‌کنید، از VPNهای رایگان بی‌نام که هر دقیقه IP را بین ۵ کشور می‌پراند استفاده نکنید.'
          ],
          example: 'اگر ساعت ۹ صبح با IP آلمان، ساعت ۱۲ با IP آمریکا و شب با IP سنگاپور وارد حساب شوید، سیستم ضدتقلب بایننس ممکن است آن را «دسترسی هکر» تشخیص دهد و برداشت را ۲۴ تا ۷۲ ساعت قفل کند!',
          mistake: 'استفاده از مدرک هویتی یا عکس فرد دیگر برای KYC. اگر بعداً حساب دچار <code>Risk Review</code> شود و تایید چهره مجدد بخواهد، پولتان برای همیشه قفل خواهد شد.',
          tip: 'همیشه قوانین جاری دسترسی منطقه خود را بررسی کنید و بخش پس‌انداز بلندمدتتان را همیشه در کیف پول شخصی سرد (فصل ۲) نگهداری کنید.'
        },
        {
          id: 'bn3', title: 'امنیت نظامی حساب بایننس (۴ لایه ضروری)',
          min: '۶ دقیقه',
          path: ['Profile Icon', 'Account', 'Security', '2FA / Passkey / Anti-Phishing'],
          lead: 'با روشن کردن این ۴ گزینه، حتی اگر کسی رمز عبور و ایمیل شما را هم به دست آورد، نمی‌تواند یک سنت از حسابتان خارج کند!',
          steps: [
            '<strong>لایه ۱ — <code>Authenticator App</code> (به‌جای SMS):</strong> برنامه <code>Google Authenticator</code> یا <code>2FAS</code> را نصب کنید. هنگام فعال‌سازی در بایننس، یک <strong>کد متنی پشتیبان (Setup Key)</strong> نمایش داده می‌شود — حتماً آن را روی کاغذ بنویسید تا اگر گوشی گم شد دسترسی‌تان نسوزد.',
            '<strong>لایه ۲ — <code>Passkeys</code>:</strong> کلید عبور بیومتریک (اثر انگشت / FaceID گوشی) را فعال کنید. ورود و تایید برداشت را هم سریع‌تر و هم کاملاً ضد‌فیشینگ می‌کند.',
            '<strong>لایه ۳ — <code>Anti-Phishing Code</code>:</strong> یک کلمه اختصاصی کوتاه (مثلاً <code>KBL2026</code>) تعریف کنید. از این پس تمام ایمیل‌های واقعی بایننس دقیقاً این کد را در گوشه بالا نمایش می‌دهند.',
            '<strong>لایه ۴ — <code>Withdrawal Whitelist</code>:</strong> از بخش <code>Security → Withdrawal</code> این گزینه را روشن کنید و <code>24-hour Lock</code> را فعال نگه دارید تا هیچ آدرس جدیدی بدون صبر ۲۴ ساعته اجازه برداشت نداشته باشد.'
          ],
          example: 'اگر ایمیلی گرفتید که نوشت «حساب شما معلق شد، سریع کلیک کنید!» و بالای آن کد <code>KBL2026</code> نبود، در ۱ ثانیه می‌فهمید ۱۰۰٪ جعلی و فیشینگ است!',
          mistake: 'تکیه صرف روی پیامک (<code>SMS 2FA</code>). در حملات SIM-Swap یا اختلال مخابراتی هم ناامن است و هم ممکن است پیامک اصلاً نرسد.',
          tip: 'در همین صفحه <code>Device Management</code> را ماهی یک بار چک کنید و هر گوشی یا مرورگر ناشناس را فوری Delete نمایید.'
        },
        {
          id: 'bn4', title: 'درک کامل تمام کیف پول‌های داخلی و Transfer رایگان',
          min: '۵ دقیقه',
          path: ['Wallets (Bottom Tab)', 'Overview', 'Funding / Spot / Earn / Futures', 'Transfer'],
          lead: 'یکی از رایج‌ترین سوال‌های تازه‌کارها این است: «همین الان ۲۰۰ دالر در P2P خریدم، چرا در صفحه خرید بیت‌کوین موجودی صفر نشان می‌دهد؟» پاسخ فقط درک تفکیک کیف پول‌های داخلی بایننس است.',
          steps: [
            '<strong><code>Overview</code>:</strong> فقط صفحه جمع کل دارایی شما در تمام بخش‌ها است (موجودی قابل خرج مستقیم در خودش نیست).',
            '<strong><code>Funding</code>:</strong> محل نشستن تمام خریدهای <strong>P2P</strong>، <code>Binance Pay</code> و کارت هدیه.',
            '<strong><code>Spot</code>:</strong> تنها کیف پولی که برای خریدوفروش عادی ارزها (مثل <code>BTC/USDT</code>) و واریز/برداشت معمولی استفاده می‌شود.',
            '<strong><code>Earn</code>:</strong> محل نگهداری ارزهایی که در <code>Simple Earn</code> یا <code>Launchpool</code> سود می‌گیرند.',
            '<strong><code>Futures</code> (USDⓈ-M / COIN-M):</strong> فقط برای معاملات اهرم‌دار (با ریسک لیکوییدیشن).',
            'برای جابه‌جایی بین هر کدام: وارد <code>Wallets → Transfer</code> شوید، <code>From: Funding</code> و <code>To: Spot</code> را انتخاب کنید، کوین و مبلغ را بزنید و <code>Confirm Transfer</code> — <strong>آنی و با کارمزد ۰.۰۰ دالر!</strong>'
          ],
          example: 'اگر در P2P مبلغ ۳۰۰ USDT خریدید، آن ۳۰۰ دالر در <code>Funding</code> می‌نشیند. بعد از ۱۰ ثانیه زدن <code>Transfer</code> به <code>Spot</code>، آماده خرید بیت‌کوین هستید.',
          mistake: 'سعی در Withdraw کردن از Spot وقتی پولتان در Earn یا Funding قفل است — ابتدا Transfer به Spot لازم است.',
          tip: 'تا وقتی تجربه کافی ندارید، موجودی کیف پول <code>Futures</code> را صفر نگه دارید!'
        },
        {
          id: 'bn5', title: 'واریز امن کریپتو (Deposit) بدون گم شدن پول',
          min: '۵ دقیقه',
          path: ['Wallets', 'Spot', 'Deposit', 'Crypto', 'Select Coin & Network'],
          lead: 'قبل از اینکه حتی یک بار آدرس واریز بایننس را برای صراف یا کیف پول شخصی بفرستید، این ۴ جزئیات دقیق را روی صفحه چک کنید.',
          steps: [
            'وارد <code>Deposit → Crypto</code> شوید و دقیقاً نام ارز (مثلاً <code>USDT</code>) را جستجو و انتخاب کنید.',
            'از لیست <code>Choose Network</code> شبکه‌ای را بزنید که <strong>۱۰۰٪ با فرستنده یکسان</strong> است (مثلاً <code>TRX (TRC20)</code> یا <code>BSC (BEP20)</code> یا <code>Arbitrum One</code>).',
            'خط کوچک پایین صفحه به نام <strong><code>Minimum Deposit</code></strong> را بخوانید (مثلاً <code>0.01 USDT</code> یا <code>0.00001 BTC</code>). مبلغ کمتر از این عدد در حساب نمایش داده نمی‌شود!',
            'اگر ارزی مثل <code>TON</code>، <code>XRP</code> یا <code>XLM</code> واریز می‌کنید، یک کادر دوم به نام <strong><code>MEMO / Tag</code></strong> ظاهر می‌شود — حتماً هم آدرس و هم Memo را دقیق برای فرستنده بفرستید.'
          ],
          example: 'اگر می‌خواهید از Trust Wallet مبلغ ۵۰ دالر USDT روی BEP20 به بایننس بفرستید، در بایننس حتماً <code>BNB Smart Chain (BEP20)</code> را بزنید (آدرس <code>0x...</code> می‌دهد، کارمزد فقط حدود چند سنت!).',
          mistake: 'گرفتن آدرس <code>ERC20</code> و دادن به فرستنده <code>TRC20</code> یا فراموش کردن <code>Memo</code> در شبکه <code>TON</code>!',
          tip: 'گزینه <code>Set Deposit Wallet</code> را اگر می‌خواهید برای پرداخت‌های P2P سریع‌تر باشد روی Funding و اگر برای ترید است روی Spot بگذارید.'
        },
        {
          id: 'bn6', title: 'برداشت امن (Withdraw)، Address Book و کاهش کارمزد',
          min: '۶ دقیقه',
          path: ['Wallets', 'Spot', 'Withdraw', 'Send via Crypto Network'],
          lead: 'برداشت از صرافی لحظه نهایی و غیرقابل برگشت است. از این روش دقیق برای صفر کردن خطای انسانی و پرداخت کمترین کارمزد استفاده کنید.',
          steps: [
            'وارد <code>Withdraw → Send via Crypto Network</code> شوید و کوین را انتخاب کنید.',
            'آدرس مقصد را از کیف پول گیرنده کپی کرده و اینجا Paste نمایید. بلافاصله <strong>۴ حرف اول، ۴ حرف وسط و ۴ حرف آخر</strong> را با چشم تطبیق دهید.',
            'در فیلد <code>Network</code>، شبکه‌ای مطابق مقصد انتخاب کنید و به عدد <code>Network Fee</code> کنار هر شبکه دقت نمایید.',
            'مبلغ برداشت را وارد کنید و عدد نهایی <strong><code>Receive Amount</code></strong> (مبلغ واقعی پس از کسر کارمزد) را پایین صفحه ببینید.',
            'اگر به یک آدرس دائماً برداشت می‌زنید، آن را در <code>Address Book</code> با یک نام واضح (مثلاً <code>My-Vault-BEP20</code>) ذخیره کنید تا دیگر هیچ‌وقت اشتباه Paste نکنید!'
          ],
          example: 'اگر روی شبکه <code>TRC20</code> کارمزد برداشت بایننس مثلاً ~$1 تا $1.5 است ولی روی <code>BEP20</code> یا <code>Arbitrum</code> حدود ~$0.01 تا $0.3 است — برای انتقال به کیف پول شخصی که هر دو را پشتیبانی می‌کند، صدها بار به‌صرفه‌تر است!',
          mistake: 'زدن کل موجودی در اولین انتقال به یک آدرس جدید. همیشه اول یک تست کوچک ($5 تا $10) بزنید و پس از رسیدن، بقیه را برداشت کنید.',
          tip: 'اگر برداشت در حالت <code>Processing</code> بیش از ۵ دقیقه ماند، نترسید — ممکن است صرافی در حال بررسی روتین امنیتی یا تجمیع تراکنش باشد.'
        },
        {
          id: 'bn7', title: 'تله گران Convert در برابر معامله واقعی Spot (با ریاضی دقیق)',
          min: '۴ دقیقه',
          path: ['Trade', 'Spot (NOT Convert!)'],
          lead: 'دکمه <code>Convert</code> به‌خاطر سادگی و شعار «Zero Fee» جذاب است، اما در باطن از طریق <strong>اسپرد پنهان (اختلاف قیمت خرید و فروش)</strong> معمولاً خیلی گران‌تر از صفحه <code>Spot</code> تمام می‌شود!',
          steps: [
            'در صفحه <code>Convert</code>، بایننس یک قیمت اختصاصی به شما پیشنهاد می‌دهد که اغلب ۰.۸٪ تا ۲٪ بدتر از قیمت واقعی داخل دفتر سفارشات (<code>Order Book</code>) است.',
            'در صفحه <code>Trade → Spot</code>، مستقیم به قیمت واقعی بازار معامله می‌کنید و کارمزد پایه فقط <strong><code>0.10%</code></strong> (و با تخفیف BNB فقط <strong><code>0.075%</code></strong>!) است.',
            'در <code>Spot</code> ابتدا جفت‌ارز را از بالا چپ انتخاب کنید (مثلاً <code>BTC/USDT</code>)، سپس روی <code>Buy</code> یا <code>Sell</code> بروید و ترجیحاً از <code>Limit</code> استفاده کنید.'
          ],
          example: 'روی $1,000 تبدیل USDT به BTC: در Convert با ۱.۵٪ اسپرد حدود <strong>$15</strong> از دست می‌دهید؛ اما در Spot با تخفیف BNB فقط <strong>$0.75</strong> کارمزد می‌دهید — دقیقاً ۲۰ برابر ارزان‌تر!',
          mistake: 'استفاده روزمره از <code>Convert</code> برای مبالغ بالا یا چند معامله در هفته به تصور اینکه «رایگان است».',
          tip: 'تنها زمانی Convert کاربرد دارد که «گرد و خاک» (Dust بسیار کوچک مثل $1.20) دارید که پایین‌تر از حداقل سفارش $5 در Spot است!'
        },
        {
          id: 'bn8', title: 'آموزش کامل تمام سفارش‌های Spot (با مثال واقعی روی BTC = $90,000)',
          min: '۸ دقیقه',
          path: ['Trade', 'Spot', 'Order Type Dropdown'],
          lead: 'با یادگیری این ۵ سفارش، دیگر مجبور نیستید نصف شب بیدار بمانید تا قیمت را چک کنید — بایننس دقیقاً طبق نقشه شما معامله را انجام می‌دهد.',
          steps: [
            '<strong><code>Limit</code> (سفارش در قیمت دلخواه):</strong> BTC الان <code>$90,000</code> است. سفارش <code>Buy Limit</code> روی <code>$86,000</code> به مبلغ $500 می‌گذارید. فقط اگر بازار به $86,000 برسد خودکار خرید می‌شود.',
            '<strong><code>Market</code> (خرید/فروش فوری):</strong> همین لحظه به بهترین قیمت دفتر سفارشات اجرا می‌شود. مناسب زمانی که سرعت حیاتی است (ولی کارمزد Taker و کمی Slippage دارد).',
            '<strong><code>Stop-Limit</code> (سفارش شرطی):</strong> دو عدد دارد: <code>Stop</code> (قیمت زنگ هشدار، مثلاً <code>$85,500</code>) و <code>Limit</code> (قیمتی که سفارش فروش ثبت شود، مثلاً <code>$85,200</code>). نکته حیاتی: در فروش، <code>Limit</code> را کمی <strong>پایین‌تر</strong> از <code>Stop</code> بگذارید تا در ریزش تند جا نماند!',
            '<strong><code>OCO</code> (One-Cancels-the-Other — بهترین دوست شما!):</strong> پس از خرید BTC روی $90,000، همزمان می‌گذارید: <code>Limit TP = $98,000</code>، <code>Stop = $86,200</code>، <code>Stop-Limit = $86,000</code>. هر کدام زودتر برسد اجرا می‌شود و دیگری خودکار لغو می‌گردد!',
            '<strong><code>Trailing Stop</code> (حد ضرر متحرک):</strong> مثلاً <code>Callback Rate = 2%</code> تنظیم می‌کنید. اگر BTC تا $100,000 بالا برود حد فروش هم همراهش تا $98,000 بالا می‌آید؛ اگر از قله ۲٪ بریزد خودکار می‌فروشد و سودتان را قفل می‌کند!'
          ],
          example: 'در معامله <code>BTC/USDT</code> به قیمت $90,000 با خرید $500: اگر <code>OCO</code> را با <code>TP=$98,000 (+$44.4)</code> و <code>SL=$86,000 (-$22.2)</code> بگذارید، نسبت <code>R:R = 1:2</code> دارید و می‌توانید لپ‌تاپ را ببندید!',
          mistake: 'گذاشتن <code>Stop</code> و <code>Limit</code> دقیقاً هم‌قیمت (مثلاً هر دو $86,000) در ریزش شدید — ممکن است قیمت پرش کند و سفارش فروش پر نشود! همیشه کمی فاصله (۰.۲٪ تا ۰.۵٪) بگذارید.',
          tip: 'هنگام خرید در <code>Spot</code>، مطمئن شوید حداقل ارزش سفارش از حداقل صرافی (معمولاً $5 در USDT) بیشتر است.'
        },
        {
          id: 'bn9', title: 'ترفند تخفیف ۲۵٪ کارمزد با BNB + درک Maker و Taker',
          min: '۳ دقیقه',
          path: ['Profile Icon', 'Dashboard', 'Fee Level', 'Use BNB to pay fees'],
          lead: 'یک تنظیم ۱۰ ثانیه‌ای وجود دارد که کارمزد تمام معاملات Spot شما را یک‌چهارم ارزان‌تر می‌کند!',
          steps: [
            'مقدار بسیار کمی <code>BNB</code> (مثلاً معادل <strong>$5 تا $15</strong>) داخل کیف پول <code>Spot</code> خریداری و نگه دارید.',
            'وارد <code>Profile Icon → Dashboard</code> (یا صفحه <code>Fee Rate</code>) شوید.',
            'سوییچ <strong><code>Using BNB Deduction (25% Discount)</code></strong> را روشن (ON) کنید.',
            'از آن لحظه، به جای کسر <code>0.10%</code> از ارزی که می‌خرید، فقط معادل <strong><code>0.075%</code></strong> از BNB کسر می‌شود.'
          ],
          example: 'اگر طی یک سال $20,000 حجم معامله Spot بزنید (خرید و فروش)، کارمزد عادی $20 می‌شود اما با BNB حدود $15 — یعنی $5 صرفه‌جویی کاملاً رایگان و خودکار!',
          mistake: 'تبدیل کردن $500 به BNB فقط برای تخفیف کارمزد — این ریسک نوسان غیرضروری می‌سازد؛ فقط معادل نیاز چند ماه کارمزد کافی است.',
          tip: 'برای کاهش بیشتر هزینه، همیشه با سفارش <code>Limit</code> (نقش <code>Maker</code>) وارد شوید نه <code>Market</code>.'
        },
        {
          id: 'bn10', title: 'آموزش صفر تا صد P2P بایننس + برنده شدن در Appeal',
          min: '۷ دقیقه',
          path: ['Trade', 'P2P', 'Buy / Sell', 'Filter (Only Merchant)'],
          lead: 'بازار P2P حساس‌ترین بخش کار برای کاربران افغان و منطقه‌ای است. با اجرای دقیق این مراحل از کلاهبرداری مثلثی و فریز شدن حساب بانکی صددرصد دور می‌مانید.',
          steps: [
            '<strong>فیلتر هوشمند قبل از انتخاب:</strong> روی آیکون قیف <code>Filter</code> بزنید و <code>Only Merchant Ads</code> را روشن کنید. ارز محلی (مثلاً AFN / PKR / TRY / AED / USD) و روش پرداخت را انتخاب نمایید.',
            '<strong>اعتبارسنجی آگهی:</strong> فقط با فروشنده‌ای کار کنید که <code>Trades > 200</code>، <code>Completion Rate > 97%</code> و <code>Avg. Release Time < 10 min</code> دارد و قیمتش نزدیک میانگین بازار است.',
            '<strong>اگر خریدار هستید:</strong> سفارش را ثبت کنید، مبلغ دقیق را <strong>فقط از حساب بانکی به نام خودتان</strong> بفرستید، در توضیحات بانک هیچ کلمه‌ای مثل <code>Crypto / USDT / Binance</code> ننویسید، و بلافاصله روی <code>Transferred, notify seller</code> بزنید.',
            '<strong>اگر فروشنده هستید:</strong> هیچ‌وقت روی SMS یا اسکرین‌شات اعتماد نکنید! اپلیکیشن بانک را باز کرده، نام هم‌نام فرستنده و نشستن واقعی مبلغ را چک کنید و فقط آن لحظه دکمه <code>Release</code> را بزنید.',
            '<strong>در صورت اختلاف (<code>Appeal</code>):</strong> اگر پول را فرستاده‌اید و فروشنده جواب نمی‌دهد یا می‌گوید «Cancel بزن دوباره بفرست»، <strong>هرگز Cancel نزنید!</strong> صبر کنید تایمر تمام شود، دکمه <code>Appeal</code> را بزنید و یک <strong>ویدیوی کوتاه و بدون قطع</strong> از ورود به اپ بانک، نام حساب، تاریخ و شماره پیگیری ارسال نمایید.'
          ],
          example: 'اگر دو فروشنده می‌بینید: یکی <code>67 AFN</code> با ۴۵٪ تکمیل و درخواست واتس‌اپ، و دیگری <code>71.2 AFN</code> Verified با ۹۸.۵٪ تکمیل — همیشه دومی را انتخاب کنید تا سرمایه‌تان در امان باشد.',
          mistake: 'قبول کردن پرداخت از «حساب دوست/برادر» خریدار (شخص ثالث). این رایج‌ترین علت مسدود شدن حساب‌های بانکی در P2P است!',
          tip: 'همیشه قبل از خروج از چت سفارش، صفحه چت داخلی بایننس را تنها محل صحبت نگه دارید تا تیم داوری در صورت نیاز همه چیز را ببیند.'
        },
        {
          id: 'bn11', title: 'بخش Earn: تفاوت Simple Earn (Flexible/Locked) و Launchpool',
          min: '۵ دقیقه',
          path: ['Earn', 'Simple Earn', 'Flexible / Locked', 'Launchpool'],
          lead: 'اگر بخشی از دالر دیجیتال یا بیت‌کوین شما موقتاً در بایننس است و قصد ترید امروزش را ندارید، در این درس یاد می‌گیرید چطور بدون افتادن در محصولات پیچیده، سود منطقی آن را بشناسید.',
          steps: [
            '<strong><code>Simple Earn — Flexible</code>:</strong> سود روزانه کوچک اما <strong>قابل برداشت در هر لحظه</strong> (معمولاً طی چند ثانیه به Spot برمی‌گردد). مناسب نقدینگی آماده خرید.',
            '<strong><code>Simple Earn — Locked</code>:</strong> پول برای ۱۵، ۳۰، ۶۰ یا ۱۲۰ روز قفل می‌شود و سود کمی بالاتر می‌دهد. <strong>هشدار:</strong> اگر زودتر از موعد برداشت بزنید، سودهای انباشته‌شده ممکن است پس گرفته شوند و برداشت ۲۴-۴۸ ساعت طول بکشد!',
            '<strong><code>Launchpool</code>:</strong> با قفل موقت BNB یا استیبل‌کوین‌های مجاز در یک بازه ۳ تا ۷ روزه، توکن رایگان پروژه‌های جدید پیش از لیست شدن دریافت می‌کنید (اصل سرمایه قابل بازگشت است).',
            '<strong>محصولات خطرناک برای تازه‌کار (<code>Dual Investment</code>):</strong> این‌ها سود ظاهر بالا نشان می‌دهند اما در عمل به شما الزام خرید/فروش در قیمت خاص می‌دهند و ممکن است در نوسان بازار ارزتان در قیمت بد فروخته شود!'
          ],
          example: 'اگر $200 USDT در <code>Simple Earn Flexible</code> با نرخ 5% بگذارید، هر لحظه خواستید BTC بخرید می‌توانید فوری Redeem بزنید.',
          mistake: 'قفل کردن BNB گران در اوج بازار فقط برای گرفتن $10 پاداش Launchpool و بعد خوردن -20% افت قیمت خود BNB!',
          tip: 'قبل از زدن Confirm، همیشه گزینه <code>Auto-Subscribe</code> را ببینید تا اگر نمی‌خواهید دوباره خودکار قفل شود، خاموشش کنید.'
        },
        {
          id: 'bn12', title: 'Sub-Accounts، کنترل API و خروج پس‌انداز به کیف پول سرد',
          min: '۴ دقیقه',
          path: ['Profile Icon', 'Sub Accounts', 'API Management'],
          lead: 'در پایان مسیر بایننس، یاد می‌گیرید چطور مثل یک حساب حرفه‌ای، بخش‌های مختلف سرمایه را جدا نگه دارید و ریسک صرافی را به حداقل برسانید.',
          steps: [
            '<strong><code>Sub-Accounts</code>:</strong> اگر سرمایه جدی دارید می‌توانید حساب‌های فرعی مستقل بسازید (مثلاً یکی برای سرمایه‌گذاری آرام، یکی برای تست استراتژی) تا یک اشتباه همه موجودی را درگیر نکند.',
            '<strong>امنیت <code>API</code>:</strong> اگر به هر دلیلی کلید API ساختید (مثلاً برای اتصال به ردیاب پورتفولیو یا ژورنال)، تیک <code>Enable Reading</code> را فقط بزنید و <strong><code>Enable Withdrawals</code> را ۱۰۰٪ خاموش نگه دارید!</strong>',
            '<strong>قانون نگهداری پس‌انداز:</strong> هر مقدار سرمایه‌ای که قصد معامله در این هفته رویش ندارید را به کیف پول شخصی سرد خود (فصل ۲) منتقل کنید — صرافی جای تجارت است، نه گاوصندوق ابدی!'
          ],
          example: 'به‌جای نگه داشتن $3,000 روی بایننس، مثلاً $500 برای معامله و P2P بگذارید و $2,500 را در کیف پول شخصی با ۲ نسخه بکاپ آفلاین نگه دارید.',
          mistake: 'دادن کلید API با دسترسی معامله یا برداشت به سایت‌ها و ربات‌های «سیگنال خودکار» ناشناس.',
          tip: 'ماهی یک بار <code>Profile → Security → My Devices</code> و <code>Account Activity</code> را مرور کنید.'
        }
      ]
    },
    bybit: {
      name: 'Bybit', fa: 'بایبیت ۰ تا ۱۰۰', time: 'حدود ۴۰ دقیقه',
      lessons: [
        {
          id: 'by1', title: 'چرا داشتن حساب دوم در Bybit برای هر حرفه‌ای ضروری است؟', min: '۴ دقیقه',
          path: ['bybit.com', 'Sign Up', 'Identity Verification'],
          lead: 'هیچ حرفه‌ای کل تخم‌مرغ‌هایش را در یک صرافی نمی‌گذارد! اگر صرافی اول دچار تعمیرات، کندی برداشت یا تغییر ناگهانی سیاست منطقه‌ای شود، Bybit یکی از بهترین پشتیبان‌های دنیاست.',
          steps: [
            'فقط از دامنه رسمی <code>bybit.com</code> یا اپلیکیشن تاییدشده فروشگاه رسمی دانلود و ثبت‌نام کنید.',
            'از همان ساختار ایمیل اختصاصی و رمز عبور منحصر‌به‌فرد (متفاوت از بایننس!) استفاده نمایید.',
            'در صورت دسترسی منطقه‌ای مجاز، احراز هویت (KYC) را با همان دقت مدرک رسمی انجام دهید.'
          ],
          example: 'تقسیم نقدینگی ترید (مثلاً ۶۰٪ بایننس / ۴۰٪ بایبیت) علاوه بر کاهش ریسک صرافی واحد، اجازه مقایسه نرخ‌های P2P را هم می‌دهد!',
          mistake: 'استفاده از همان رمز عبور و ایمیل یکسان روی تمام صرافی‌ها و سایت‌ها.',
          tip: 'همیشه قبل از واریز مبلغ بالا به صرافی دوم، یک چرخه کوچک واریز و برداشت تستی بزنید.'
        },
        {
          id: 'by2', title: 'تفاوت طلایی Bybit: حساب یکپارچه Unified Trading Account (UTA)', min: '۵ دقیقه',
          path: ['Assets', 'Funding', 'Unified Trading (UTA)', 'Transfer'],
          lead: 'برخلاف بایننس که Spot و Futures جدا هستند، بایبیت جدید همه معاملات را داخل یک حساب واحد به نام <strong><code>Unified Trading Account (UTA)</code></strong> جمع کرده است.',
          steps: [
            '<strong><code>Funding Account</code>:</strong> دقیقاً مثل بایننس، محل نشستن خریدهای P2P و واریزهای ورودی است.',
            '<strong><code>Unified Trading (UTA)</code>:</strong> محل انجام همزمان معاملات Spot و Derivatives با یک موجودی یکپارچه.',
            'برای معامله پس از خرید P2P، روی <code>Assets → Transfer</code> بزنید، <code>Funding → Unified Trading</code> را انتخاب و تایید کنید (آنی و بدون کارمزد!).'
          ],
          example: 'اگر در UTA معامله Cross Margin باز کنید، تمام ارزهای داخل UTA می‌توانند پشتوانه هم شوند — پس برای امنیت همیشه از حالت <code>Isolated</code> یا Spot ساده استفاده کنید!',
          mistake: 'سردرگم شدن هنگام پیدا نکردن تب «Spot Wallet» جداگانه — همه در UTA هستند!',
          tip: 'در صفحه <code>Assets</code> تیک <code>Hide Small Balances</code> را بزنید تا لیست کیف پولتان همیشه تمیز بماند.'
        },
        {
          id: 'by3', title: 'امنیت کامل Bybit (Google 2FA + Fund Password + New Address Lock)', min: '۵ دقیقه',
          path: ['Profile', 'Account & Security', '2FA / Fund Password / Withdrawal Security'],
          lead: 'بایبیت یک لایه امنیتی بسیار کاربردی به نام <code>Fund Password</code> و <code>New Address Withdrawal Lock</code> دارد که باید همین امروز فعال شود.',
          steps: [
            '<code>Google Authenticator (2FA)</code> را فعال و کلید پشتیبانش را روی کاغذ آفلاین یادداشت کنید.',
            '<code>Anti-Phishing Code</code> را برای تشخیص فوری ایمیل‌های جعلی بایبیت تنظیم نمایید.',
            'یک <strong><code>Fund Password</code></strong> (رمز دوم مخصوص برداشت و P2P) کاملاً متفاوت از رمز ورود بسازید.',
            'گزینه <strong><code>New Address Withdrawal Lock</code></strong> و <code>Address Whitelist</code> را روشن کنید تا آدرس جدید ۲۴ ساعت قفل امنیتی داشته باشد.'
          ],
          example: 'وقتی <code>New Address Lock</code> روشن است، حتی اگر کسی رمز شما را بدزدد نمی‌تواند به سرعت آدرس خودش را اضافه کرده و پول را بکشد.',
          mistake: 'انتخاب <code>Fund Password</code> دقیقاً مشابه رمز ورود (Login Password)!',
          tip: 'از بخش <code>My Devices</code> تمام کامپیوترها و مرورگرهای قدیمی را حذف کنید.'
        },
        {
          id: 'by4', title: 'واریز و برداشت کم‌کارمزد در Bybit', min: '۵ دقیقه',
          path: ['Assets', 'Deposit / Withdraw', 'Choose Chain'],
          lead: 'در بایبیت هنگام برداشت، کارمزد و حداقل برداشت هر شبکه کاملاً شفاف زیر اسم همان شبکه نمایش داده می‌شود.',
          steps: [
            'در <code>Deposit</code> اول کوین (مثلاً USDT) و سپس شبکه دقیق را انتخاب کنید؛ حتماً <code>Min Deposit</code> و نیاز به <code>Memo</code> را بخوانید.',
            'در <code>Withdraw</code> بین شبکه‌های ارزان مثل <code>BEP20 (BSC)</code>، <code>Arbitrum One</code> یا <code>TRC20</code> مقایسه کنید تا کارمزد اضافی ندهید.',
            'قبل از ارسال به یک آدرس جدید، تست کوچک انجام داده و TXID را چک کنید.'
          ],
          example: 'انتقال $100 USDT از بایننس به بایبیت روی شبکه <code>Arbitrum</code> یا <code>BEP20</code> معمولاً بسیار سریع و با کارمزد ناچیز است.',
          mistake: 'رها کردن دکمه انتخاب شبکه روی پیش‌فرض <code>ERC20</code> و پرداخت چند دالر کارمزد اضافه روی انتقال کوچک!',
          tip: 'آدرس‌های اصلی خودتان را در <code>Manage Withdrawal Addresses</code> ذخیره و تایید کنید.'
        },
        {
          id: 'by5', title: 'معامله Spot همراه با تنظیم مستقیم TP/SL و Conditional', min: '۵ دقیقه',
          path: ['Trade', 'Spot', 'Limit / Market / TP/SL / Conditional'],
          lead: 'بایبیت یکی از راحت‌ترین رابط‌های کاربری برای تنظیم مستقیم <strong>حد سود (TP)</strong> و <strong>حد ضرر (SL)</strong> حتی روی معاملات عادی Spot دارد.',
          steps: [
            'جفت‌ارز را از بالا انتخاب کنید (مثلاً <code>BTC/USDT</code>) و همیشه از سفارش <code>Limit</code> به جای Convert استفاده نمایید.',
            'تیک گزینه <strong><code>TP/SL</code></strong> را فعال کنید و دقیقاً قیمت هدف و حد ضرر خود را پیش از خرید وارد کنید!',
            'در بخش <code>Conditional</code> می‌توانید سفارش شرطی بگذارید تا مثلاً «اگر BTC مقاومت $95,000 را شکست، آن موقع بخر!»'
          ],
          example: 'روی خرید $300 SOL در قیمت $180: تنظیم <code>TP = $210</code> و <code>SL = $168</code> به شما نسبت <code>R:R = 1:2.5</code> می‌دهد بدون نیاز به پایش دائمی صفحه!',
          mistake: 'زدن دکمه <code>One-Click Buy</code> (خرید با کارمزد/اسپرد بیشتر) به جای صفحه <code>Spot</code>!',
          tip: 'حواستان به درصد <code>Post-Only</code> در سفارش Limit باشد تا فقط کارمزد Maker بپردازید.'
        },
        {
          id: 'by6', title: 'بازار Bybit P2P — خرید و فروش امن و Appeal', min: '۵ دقیقه',
          path: ['Buy Crypto', 'P2P Trading', 'Filter: Verified Advertiser'],
          lead: 'تمام قوانین ضدکلاهبرداری P2P در بایبیت هم دقیقاً برقرار است.',
          steps: [
            'در بالای لیست، فقط آگهی‌های دارای تیک <code>Verified Advertiser</code> را با فیلتر فعال کنید.',
            'میزان تکمیل بالای ۹۵٪ و سرعت آزادسازی زیر ۱۰ دقیقه را انتخاب نمایید.',
            'همیشه با حساب بانکی هم‌نام معامله کنید، توضیحات بانکی را تمیز بگذارید، و تا پول واقعی داخل اپ بانک ننشسته <code>Release Now</code> را نزنید.',
            'در صورت مشکل، بدون Cancel کردن سفارش، مستقیماً <code>Submit Appeal</code> بزنید.'
          ],
          example: 'قبل از پرداخت، همیشه پیام‌های کوتاه چت فروشنده را بخوانید تا اگر شرط خاصی (مثلاً عدم پذیرش نوع خاصی از انتقال) دارد، زودتر مطلع شوید.',
          mistake: 'اعتماد به پیامک بانکی جعلی یا اسکرین‌شات آبی فرستاده‌شده در چت.',
          tip: 'اگر با یک فروشنده تجربه عالی داشتید، نامش را یادداشت کنید تا دفعات بعدی هم راحت‌تر معامله نمایید.'
        },
        {
          id: 'by7', title: 'بخش Earn: تفاوت Easy Earn با محصولات پرخطر Dual Asset', min: '۴ دقیقه',
          path: ['Finance', 'Earn', 'Easy Earn (Flexible / Fixed)'],
          lead: 'بایبیت محصولات سودده متنوعی دارد اما همه آن‌ها برای افراد تازه‌کار مناسب نیستند.',
          steps: [
            '<strong><code>Easy Earn Flexible</code>:</strong> ساده‌ترین و شفاف‌ترین گزینه؛ سود متغیر واقعی با قابلیت برداشت سریع در هر لحظه.',
            '<strong><code>Easy Earn Fixed</code>:</strong> سود کمی بالاتر ولی قفل‌شده برای دوره مشخص.',
            '<strong>پرهیز از <code>Dual Asset</code> و <code>Double Win</code>:</strong> این محصولات در حقیقت معامله آپشن/مشتقات هستند و در نوسان شدید می‌توانند سرمایه شما را به ارزی که نمی‌خواستید تبدیل کنند!'
          ],
          example: 'قبل از تایید هر طرح Earn، حتماً نرخ پایه (<code>Standard APR</code>) را از بونوس‌های تبلیغاتی کوتاه‌مدت جدا کنید.',
          mistake: 'فریب خوردن با تیتر «200% APR!» روی محصول ۲ روزه Dual Asset!',
          tip: 'بخش عمده پس‌انداز همیشه در کیف پول شخصی سرد بماند.'
        },
        {
          id: 'by8', title: 'ساب‌اکانت‌ها، Device History و امنیت کلیدهای API', min: '۴ دقیقه',
          path: ['Profile', 'Subaccount', 'API'],
          lead: 'نگهداری منظم حساب جلوی دسترسی‌های قدیمی و خطاهای انسانی را می‌گیرد.',
          steps: [
            'با <code>Subaccount</code> می‌توانید پول تمرین و سرمایه اصلی را از هم جدا کنید.',
            'هیچ‌وقت کلید <code>API</code> را در گروه‌های تلگرامی یا ربات‌های ناشناس کپی نکنید.',
            'اگر برای ردیابی پورتفولیو API ساختید، فقط دسترسی <code>Read-Only</code> فعال باشد و تیک <code>Withdrawal</code> خاموش بماند.'
          ],
          example: 'اگر با ربات یا وب‌سایت قدیمی دیگر کار نمی‌کنید، کلید API آن را بلافاصله Delete نمایید.',
          mistake: 'فراموش کردن یک API قدیمی با دسترسی Trade روی یک پلتفرم متفرقه.',
          tip: 'ماهی یک بار یک مرور ۲ دقیقه‌ای روی صفحه Security انجام دهید.'
        }
      ]
    },
    okx: {
      name: 'OKX', fa: 'اوکی‌ایکس ۰ تا ۱۰۰', time: 'حدود ۳۵ دقیقه',
      lessons: [
        {
          id: 'ok1', title: 'آشنایی با OKX و چرا یکی از شفاف‌ترین صرافی‌هاست؟', min: '۴ دقیقه',
          path: ['okx.com', 'Sign Up', 'Verify Account'],
          lead: 'صرافی OKX به خاطر شفافیت بالای <strong>Proof of Reserves (اثبات ذخایر)</strong>، رابط کاربری بسیار مدرن و داشتن یکی از قوی‌ترین کیف پول‌های Web3 داخلی بین کاربران حرفه‌ای بسیار محبوب است.',
          steps: [
            'فقط از دامنه رسمی <code>okx.com</code> یا فروشگاه رسمی موبایل نصب کنید.',
            'ثبت‌نام با ایمیل اختصاصی، رمز یکتا و بررسی قوانین منطقه دسترسی پیش از واریز مبلغ بالا.',
            'بهترین کاربرد: صرافی پشتیبان قدرتمند و دروازه بسیار تمیز برای کار با دنیای Web3 و دیفای.'
          ],
          example: 'با داشتن حساب OKX کنار بایننس یا بایبیت، هم ریسک صرافی واحد را نصف می‌کنید و هم به بهترین تجمیع‌کننده سواپ Web3 دسترسی دارید.',
          mistake: 'کلیک روی لینک‌های تبلیغاتی جعلی در موتورهای جستجو یا گروه‌های تلگرام.',
          tip: 'سایت رسمی را یک بار بررسی و فوراً بوکمارک نمایید.'
        },
        {
          id: 'ok2', title: 'تفاوت Funding Account و Trading Account در OKX', min: '۴ دقیقه',
          path: ['Assets', 'Funding', 'Trading', 'Transfer'],
          lead: 'در OKX تمام پول‌ها در ۲ بخش اصلی سازماندهی می‌شوند (علاوه بر بخش مجزای <code>Grow / Earn</code>).',
          steps: [
            '<strong><code>Funding Account</code>:</strong> محل نشستن خریدهای P2P، واریزی‌ها و برداشت‌های مستقیم.',
            '<strong><code>Trading Account</code>:</strong> محل اجرای سفارش‌های Spot و سایر معاملات.',
            'برای جابه‌جایی: روی <code>Assets → Transfer</code> بزنید — کاملاً آنی و رایگان!'
          ],
          example: 'پس از خرید $150 USDT از P2P، اگر در بخش Trade موجودی صفر بود، فقط آن را از Funding به Trading منتقل کنید.',
          mistake: 'فکر کردن اینکه موجودی ناپدید شده در حالی که صرفاً در Funding نشسته است!',
          tip: 'از بخش <code>Assets → Overview</code> همیشه جمع کل واقعی حساب را یک‌جا می‌بینید.'
        },
        {
          id: 'ok3', title: 'برگ برنده OKX: آموزش کامل بخش OKX Web3 Wallet', min: '۶ دقیقه',
          path: ['Top Switch', 'Wallet (Web3)', 'Create / Back Up Wallet'],
          lead: 'یکی از بهترین ویژگی‌های OKX این است که داخل همان اپلیکیشن یک <strong>کیف پول غیرامانی کامل (Non-Custodial)</strong> با پشتیبانی از ده‌ها شبکه و تجمیع‌کننده DEX/Bridge دارد!',
          steps: [
            'از دکمه بالای صفحه، از حالت <code>Exchange</code> به حالت <strong><code>Wallet</code></strong> سوئیچ کنید.',
            'یک کیف پول جدید بسازید و ۱۲ کلمه بازیابی آن را <strong>کاملاً آفلاین روی کاغذ</strong> یادداشت نمایید (یادتان باشد این بخش امانی نیست — OKX به کلماتتان دسترسی ندارد!).',
            'در تب <code>DEX</code> داخل OKX Web3 Wallet می‌توانید بهترین نرخ تبدیل را بین ده‌ها صرافی غیرمتمرکز و پل بین‌زنجیره‌ای در یک کلیک ببینید.'
          ],
          example: 'اگر می‌خواهید در شبکه‌های Arbitrum، Base یا Solana توکن سواپ کنید و کارمزد اضافی ندهید، بخش DEX در OKX Web3 یکی از سریع‌ترین و تمیزترین ابزارهاست.',
          mistake: 'تصور کردن اینکه رمز ورود صرافی (Exchange) کیف پول Web3 را هم بازیابی می‌کند — خیر! ۱۲ کلمه بازیابی کاملاً مستقل است.',
          tip: 'مثل فصل ۲، برای سایت‌های تست‌نت یا ایردراپ از یک آدرس Burner جدا داخل Wallet استفاده کنید.'
        },
        {
          id: 'ok4', title: 'راستی‌آزمایی شفافیت صرافی در Proof of Reserves (PoR)', min: '۴ دقیقه',
          path: ['More / Menu', 'Proof of Reserves', 'Audit Your Balance'],
          lead: 'پس از ورشکستگی صرافی‌هایی مثل FTX، بررسی Proof of Reserves برای هر کاربر هوشمند ضروری شده است.',
          steps: [
            'در منوی رسمی OKX وارد صفحه <code>Proof of Reserves</code> شوید.',
            'نسبت ذخیره (<code>Reserve Ratio</code>) ارزهای اصلی مثل <code>BTC</code>، <code>ETH</code> و <code>USDT</code> را ببینید — باید همیشه <strong>۱۰۰٪ یا بالاتر</strong> باشد!',
            'می‌توانید با کد هش حساب خودتان (<code>Merkle Tree Proof</code>) به صورت ریاضی تایید کنید که موجودی شما واقعاً در آمار ذخایر صرافی شمرده شده است.'
          ],
          example: 'اگر نسبت ذخیره BTC برابر <code>104%</code> باشد یعنی صرافی به ازای هر ۱۰۰ بیت‌کوین کاربران، ۱۰۴ بیت‌کوین واقعی در کیف پول‌های عمومی قابل ردیابی نگه می‌دارد.',
          mistake: 'اعتماد به صرافی‌های کوچک و گمنام بدون هیچ Proof of Reserves عمومی و آدرس‌های شفاف آن‌چین.',
          tip: 'لینک آدرس کیف پول‌های عمومی صرافی را می‌توانید مستقل در Arkham یا DeFiLlama نیز مشاهده کنید.'
        },
        {
          id: 'ok5', title: 'معاملات Spot، سفارش Limit و Trailing Stop در OKX', min: '۵ دقیقه',
          path: ['Trade', 'Spot', 'Limit / Market / TP/SL / Trailing Stop'],
          lead: 'در OKX ابزارهای کنترل ریسک درست داخل صفحه اصلی خریدوفروش قرار گرفته‌اند.',
          steps: [
            'از دکمه <code>Convert</code> پرهیز کرده و وارد <code>Trade → Spot</code> شوید.',
            'برای کارمزد کمتر (<code>Maker</code>)، نوع سفارش را روی <code>Limit</code> قرار دهید.',
            'تیک <code>TP/SL</code> را هنگام سفارش بزنید تا بلافاصله پس از خرید، حد سود و حد ضرر خودکار ثبت شود.',
            'برای حفظ سود در روندهای قوی می‌توانید از <code>Trailing Stop</code> استفاده کنید.'
          ],
          example: 'در خرید $400 ETH با Limit، کارمزد Maker در OKX معمولاً تنها حدود <code>$0.32</code> است!',
          mistake: 'گذاشتن سفارش Market روی جفت‌ارزهای کم‌حجم و خوردن Slippage سنگین.',
          tip: 'همیشه قبل از Confirm، مقدار نهایی و حداقل حجم معامله را یک بار مرور کنید.'
        },
        {
          id: 'ok6', title: 'بازار OKX P2P: تفاوت مهم Express و Marketplace', min: '۵ دقیقه',
          path: ['Buy Crypto', 'P2P Trading', 'P2P Marketplace'],
          lead: 'در OKX دو حالت وجود دارد: <code>Express</code> (انتخاب خودکار توسط سیستم) و <code>Marketplace</code> (انتخاب دستی فروشنده توسط شما).',
          steps: [
            'همیشه وارد <strong><code>P2P Marketplace</code></strong> شوید تا خودتان فروشنده را با چشم ببینید و فیلتر کنید — نه <code>Express</code>!',
            'سابقه معاملات بالا، نرخ تکمیل بالای ۹۵٪ و تیک تایید (Verified) را بررسی کنید.',
            'تمام قوانین P2P (پرداخت هم‌نام، نداشتن کلمه Crypto در یادداشت بانکی، تایید فقط در اپلیکیشن بانک، و Appeal به جای Cancel) را دقیق اجرا نمایید.'
          ],
          example: 'در Marketplace ممکن است چند فروشنده مختلف با نرخ‌ها و روش‌های پرداخت خیلی بهتر از نرخ پیش‌فرض Express پیدا کنید.',
          mistake: 'استفاده از Express بدون بررسی سابقه و قوانین خاص فروشنده‌ای که سیستم انتخاب کرده است.',
          tip: 'پیام‌ها و رسیدها را فقط داخل چت داخلی سفارش نگه دارید.'
        },
        {
          id: 'ok7', title: 'امنیت پیشرفته در OKX Security Center', min: '۴ دقیقه',
          path: ['Profile', 'Security', 'Authenticator / Passkey / Anti-Phishing'],
          lead: 'تکمیل این ۴ تنظیم در ۵ دقیقه امنیت حساب شما را به بالاترین سطح می‌رساند.',
          steps: [
            'فعال کردن <code>Authenticator App</code> و ذخیره کاغذی Setup Key.',
            'فعال کردن <code>Passkey</code> و <code>Anti-Phishing Code</code> برای ایمیل‌ها.',
            'فعال‌سازی <code>Withdrawal Allowlist</code> تا برداشت فقط به آدرس‌های ذخیره و تاییدشده خودتان مجاز باشد.',
            'بررسی دوره‌ای <code>Device Management</code> و حذف دستگاه‌های قدیمی.'
          ],
          example: 'با روشن بودن Allowlist، حتی اگر یک روز رمز عبور و ایمیل شما لو برود، برداشت به آدرس غریبه کاملاً قفل است.',
          mistake: 'نگهداری کل سرمایه بلندمدت در حساب صرافی به جای کیف پول سرد شخصی.',
          tip: 'با اتمام هر ۳ مسیر Binance، Bybit و OKX یک بار آزمون تب چهارم را بدهید!'
        }
      ]
    }
  };

  /* =====================================================================
     1. Inject New Major Dashboard Track Section (with Official Logos!)
  ===================================================================== */
  const chaptersSec = document.getElementById('chaptersSection');
  if (chaptersSec && !document.getElementById('exDashSection')) {
    const sec = document.createElement('div');
    sec.className = 'ex-dash-section';
    sec.id = 'exDashSection';
    sec.innerHTML = `
      <div class="dash-sec-head">
        <div>
          <h2>بخش دوم: مسیر ۰ تا ۱۰۰ صرافی‌ها (Binance • Bybit • OKX)</h2>
          <p>آموزش کامل، عمیق و قدم‌به‌قدم تمام تنظیمات، کیف پول‌ها، سفارش‌ها، امنیت و P2P — همراه با نام‌های واقعی انگلیسی و مثال‌های عددی!</p>
        </div>
        <span class="chip chip-amber">۳ صرافی • ۲۷ درس جامع</span>
      </div>
      <div class="ex-track-grid">
        <div class="ex-track-card" data-ex-open="binance">
          <div class="ex-track-cover ex-cov-binance">
            <div><span class="cover-num">مسیر ۱</span><div style="font-family:var(--font-mono);font-size:1.3rem;font-weight:900;color:#F0B90B;margin-top:4px">BINANCE</div><div style="font-size:0.75rem;opacity:0.85">۱۲ درس کامل و عمیق</div></div>
            ${LOGOS.binance(56)}
          </div>
          <div class="ex-track-body">
            <h3>بایننس ۰ تا ۱۰۰ (راهنمای کامل و کاربردی)</h3>
            <p>از ساخت حساب، KYC و امنیت Passkey تا Transfer بین ۵ کیف پول، تمام سفارش‌های Spot/OCO، تخفیف ۲۵٪ BNB، P2P و Appeal.</p>
            <div class="ex-track-foot" style="color:var(--amber)"><span>ورود به ۱۲ درس Binance</span><svg class="icon icon-sm"><use href="#i-arrow-left"></use></svg></div>
          </div>
        </div>
        <div class="ex-track-card" data-ex-open="bybit">
          <div class="ex-track-cover ex-cov-bybit">
            <div><span class="cover-num">مسیر ۲</span><div style="font-family:var(--font-mono);font-size:1.3rem;font-weight:900;color:#F7A600;margin-top:4px">BYBIT</div><div style="font-size:0.75rem;opacity:0.85">۸ درس کامل و عمیق</div></div>
            ${LOGOS.bybit(56)}
          </div>
          <div class="ex-track-body">
            <h3>بایبیت ۰ تا ۱۰۰ (حساب یکپارچه UTA)</h3>
            <p>صرافی پشتیبان ضروری: درک Unified Trading Account، Fund Password، Spot TP/SL، Bybit P2P، Earn و امنیت API.</p>
            <div class="ex-track-foot" style="color:var(--blue)"><span>ورود به ۸ درس Bybit</span><svg class="icon icon-sm"><use href="#i-arrow-left"></use></svg></div>
          </div>
        </div>
        <div class="ex-track-card" data-ex-open="okx">
          <div class="ex-track-cover ex-cov-okx">
            <div><span class="cover-num">مسیر ۳</span><div style="font-family:var(--font-mono);font-size:1.3rem;font-weight:900;color:#FFFFFF;margin-top:4px">OKX</div><div style="font-size:0.75rem;opacity:0.85">۷ درس کامل + Web3</div></div>
            ${LOGOS.okx(56)}
          </div>
          <div class="ex-track-body">
            <h3>اوکی‌ایکس ۰ تا ۱۰۰ و Web3 Wallet</h3>
            <p>سوئیچ بین Exchange و کیف پول غیرامانی Web3 داخلی، بررسی Proof of Reserves، مقایسه Express با Marketplace در P2P و امنیت.</p>
            <div class="ex-track-foot" style="color:var(--emerald)"><span>ورود به ۷ درس OKX</span><svg class="icon icon-sm"><use href="#i-arrow-left"></use></svg></div>
          </div>
        </div>
      </div>
    `;
    chaptersSec.parentNode.insertBefore(sec, chaptersSec.nextSibling);
    sec.querySelectorAll('[data-ex-open]').forEach(c => {
      c.addEventListener('click', () => {
        if (document.body.classList.contains('cp-locked') && typeof window.openUnlockModal === 'function') {
          return window.openUnlockModal('unlock', c.querySelector('h3')?.textContent || 'مسیر صرافی‌ها');
        }
        openExchangesHub(c.dataset.exOpen);
      });
    });
  }

  // Sidebar entry
  const sideHubsNav = document.getElementById('sideHubsNav');
  if (sideHubsNav && !document.getElementById('navHub-exchanges')) {
    const sb = document.createElement('button');
    sb.className = 'side-item';
    sb.id = 'navHub-exchanges';
    sb.innerHTML = `<span class="side-item-left"><svg class="icon icon-sm"><use href="#i-wallet"></use></svg><span class="side-item-text">صرافی‌ها ۰ تا ۱۰۰</span></span><span class="chip chip-amber" style="font-size:0.62rem;padding:2px 6px">۲۷ درس</span>`;
    sb.addEventListener('click', () => {
      if (document.body.classList.contains('cp-locked') && typeof window.openUnlockModal === 'function') {
        return window.openUnlockModal('unlock', 'مسیر ۰ تا ۱۰۰ صرافی‌ها');
      }
      openExchangesHub('binance');
    });
    sideHubsNav.prepend(sb);
  }

  /* =====================================================================
     2. Build Clean Focused Workspace (#viewExchangesHub)
  ===================================================================== */
  const contentPad = document.querySelector('.content-pad');
  const view = document.createElement('section');
  view.className = 'view';
  view.id = 'viewExchangesHub';

  view.innerHTML = `
    <div class="ex-hero">
      <div>
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px">
          ${LOGOS.binance(32)}${LOGOS.bybit(32)}${LOGOS.okx(32)}
          <span class="chip" style="background:rgba(240,185,11,0.2);color:#fde68a;border:1px solid rgba(240,185,11,0.4)">۲۷ درس کامل و تشریحی</span>
        </div>
        <h1>مسیر ۰ تا ۱۰۰ صرافی‌ها (Binance • Bybit • OKX)</h1>
        <p>آموزش دقیق، مرتب و قدم‌به‌قدم تمام بخش‌های اصلی با <strong>مسیر واقعی منوها به انگلیسی</strong>، مثال عددی، اشتباهات رایج و ترفندهای حرفه‌ای — بدون هیچ شلوغی اضافه!</p>
      </div>
      <div style="background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.2);border-radius:16px;padding:13px 18px;text-align:center;min-width:170px">
        <div style="font-size:0.74rem;opacity:0.85">پیشرفت کل مسیر</div>
        <div class="mono" style="font-size:1.6rem;font-weight:900;color:#fde68a" id="exProgPct">0%</div>
        <div style="font-size:0.72rem;opacity:0.8" id="exProgTxt">۰ از ۲۷ درس</div>
      </div>
    </div>

    <div class="ex-tabs">
      <button class="ex-tab active" data-extab="binance">${LOGOS.binance(22)}<span>Binance ۰–۱۰۰ (۱۲)</span></button>
      <button class="ex-tab" data-extab="bybit">${LOGOS.bybit(22)}<span>Bybit ۰–۱۰۰ (۸)</span></button>
      <button class="ex-tab" data-extab="okx">${LOGOS.okx(22)}<span>OKX ۰–۱۰۰ (۷)</span></button>
      <button class="ex-tab" data-extab="compare"><svg class="icon icon-sm"><use href="#i-shield"></use></svg><span>مقایسه + نجات حساب و آزمون</span></button>
    </div>

    <div class="ex-panel active" id="exPanel-binance"><div class="ex-reader" id="exReader-binance"></div></div>
    <div class="ex-panel" id="exPanel-bybit"><div class="ex-reader" id="exReader-bybit"></div></div>
    <div class="ex-panel" id="exPanel-okx"><div class="ex-reader" id="exReader-okx"></div></div>

    <div class="ex-panel" id="exPanel-compare">
      <h3 style="font-size:1.08rem;font-weight:900;margin-bottom:10px">مقایسه مستقیم Binance، Bybit و OKX</h3>
      <div class="ex-table-wrap">
        <table class="ex-table">
          <thead><tr><th>معیار</th><th>Binance</th><th>Bybit</th><th>OKX</th></tr></thead>
          <tbody>
            <tr><td><strong>ساختار کیف پول</strong></td><td>Overview / Funding / Spot / Earn / Futures</td><td>Funding + Unified Trading (UTA)</td><td>Funding + Trading (+ Web3 Wallet)</td></tr>
            <tr><td><strong>کارمزد پایه Spot</strong></td><td class="mono">0.10% (0.075% w/ BNB)</td><td class="mono">0.10% Maker/Taker</td><td class="mono">0.08% – 0.10%</td></tr>
            <tr><td><strong>عمق بازار P2P</strong></td><td class="text-good">بسیار بالا</td><td class="text-good">بالا و روان</td><td>خوب (انتخاب از Marketplace)</td></tr>
            <tr><td><strong>تفاوت کلیدی</strong></td><td>بیشترین نقدینگی، Launchpool و تنوع</td><td>سادگی رابط و حساب یکپارچه UTA</td><td>گزارش PoR شفاف و بهترین Web3 Wallet</td></tr>
            <tr><td><strong>استفاده پیشنهادی</strong></td><td>صرافی اصلی یا پشتیبان</td><td>بهترین جایگزین کنار بایننس</td><td>دروازه امن Web3 و صرافی دوم/سوم</td></tr>
          </tbody>
        </table>
      </div>

      <h3 style="font-size:1.08rem;font-weight:900;margin-bottom:10px">۵ راهنمای قدم‌به‌قدم رفع مشکلات اضطراری صرافی</h3>
      <div class="ex-2col" style="margin-bottom:20px">
        <div class="ex-box"><h4 style="color:var(--rose);margin-bottom:6px">۱. حساب یا برداشت دچار Risk Review شد</h4><p style="font-size:0.85rem;color:var(--text-secondary);line-height:1.8">هرگز روی لینک داخل ایمیل یا SMS کلیک نکنید. مستقیم داخل اپلیکیشن رسمی وارد Live Support شوید، تغییر IP یا دلیل برداشت بزرگ را شفاف توضیح دهید و صرفاً از طریق همان تیکت مدارک خواسته‌شده را بفرستید.</p></div>
        <div class="ex-box"><h4 style="color:var(--amber);margin-bottom:6px">۲. گوشی گم شد یا Google 2FA از دست رفت</h4><p style="font-size:0.85rem;color:var(--text-secondary);line-height:1.8">اگر <code>Setup Key</code> را روی کاغذ دارید در ۳۰ ثانیه روی گوشی جدید بازیابی می‌شود. در غیر این صورت، از گزینه رسمی <code>Security Verification Unavailable / Reset 2FA</code> استفاده کنید (برداشت پس از ریست ۲۴ تا ۴۸ ساعت قفل امنیتی می‌خورد).</p></div>
        <div class="ex-box"><h4 style="color:var(--blue);margin-bottom:6px">۳. واریز کردید اما Memo / Tag را فراموش کردید</h4><p style="font-size:0.85rem;color:var(--text-secondary);line-height:1.8">در چت رسمی صرافی گزینه <code>Missing Memo / Tag Recovery</code> را انتخاب کنید و <code>TXID</code> + مبلغ دقیق + شبکه + اسکرین‌شات صفحه ارسال از کیف پول مبدا را بفرستید. اغلب طی چند روز بازیابی می‌شود.</p></div>
        <div class="ex-box"><h4 style="color:var(--emerald);margin-bottom:6px">۴. اختلاف در معامله P2P (خریدار یا فروشنده)</h4><p style="font-size:0.85rem;color:var(--text-secondary);line-height:1.8">اگر پرداخت انجام داده‌اید هرگز <code>Cancel</code> نزنید! فوراً <code>Appeal</code> باز کنید و یک ویدیوی بدون قطع از لحظه باز کردن اپلیکیشن بانک، نام حساب، تاریخ و شماره پیگیری ارسال نمایید.</p></div>
        <div class="ex-box" style="grid-column:1/-1"><h4 style="color:var(--indigo);margin-bottom:6px">۵. برداشت طولانی‌مدت در وضعیت Processing مانده است</h4><p style="font-size:0.85rem;color:var(--text-secondary);line-height:1.8">ابتدا ببینید آیا <code>TXID</code> ساخته شده یا خیر. اگر <code>TXID</code> هنوز ایجاد نشده، تراکنش هنوز داخل صف داخلی صرافی است (عادی در ساعات شلوغ یا بررسی امنیتی). اگر <code>TXID</code> ساخته شده، آن را در بلاک‌اکسپلورر رسمی (Tronscan / Etherscan / BscScan / Mempool) بررسی کنید.</p></div>
      </div>

      <div class="ex-box">
        <h3 style="margin-bottom:10px">آزمون نهایی مسیر صرافی‌ها (۸ سوال کاربردی)</h3>
        <div id="exQuizWrap"></div>
        <div style="display:flex;gap:10px;margin-top:14px;flex-wrap:wrap">
          <button class="btn btn-primary btn-sm" id="exGradeQuiz">بررسی پاسخ‌ها و دیدن نمره</button>
          <button class="btn btn-secondary btn-sm" id="exResetQuiz">شروع مجدد</button>
          <span class="chip chip-emerald" id="exQuizBadge" style="display:none;padding:7px 14px"></span>
        </div>
      </div>
    </div>
  `;
  contentPad.appendChild(view);

  /* =====================================================================
     Render Deep Textbook Lesson Reader per Exchange
  ===================================================================== */
  const TOTAL_EX = DATA.binance.lessons.length + DATA.bybit.lessons.length + DATA.okx.lessons.length;
  const activeIdx = { binance: 0, bybit: 0, okx: 0 };

  function updateExProg() {
    const pct = Math.round((exDone.size / TOTAL_EX) * 100);
    document.getElementById('exProgPct').textContent = `${pct}%`;
    document.getElementById('exProgTxt').textContent = `${_toFa(exDone.size)} از ${_toFa(TOTAL_EX)} درس`;
  }

  function renderReader(exKey) {
    const ex = DATA[exKey];
    const idx = activeIdx[exKey];
    const l = ex.lessons[idx];
    const isDone = exDone.has(l.id);
    const exDoneCount = ex.lessons.filter(x => exDone.has(x.id)).length;
    const exPct = Math.round((exDoneCount / ex.lessons.length) * 100);

    const pathHtml = l.path.map((p, i) => `<code>${p}</code>${i < l.path.length - 1 ? '<span class="sep">-&gt;</span>' : ''}`).join('');

    document.getElementById(`exReader-${exKey}`).innerHTML = `
      <!-- Left/Right Sticky Table of Contents -->
      <aside class="ex-toc">
        <div class="ex-toc-head">
          <div style="display:flex;align-items:center;gap:9px">
            ${LOGOS[exKey](30)}
            <div>
              <strong style="font-size:0.9rem;display:block">${ex.fa}</strong>
              <span style="font-size:0.72rem;color:var(--text-muted)">${_toFa(exDoneCount)} از ${_toFa(ex.lessons.length)} تکمیل</span>
            </div>
          </div>
          <span class="mono" style="font-size:0.76rem;font-weight:800;color:var(--emerald)">${exPct}%</span>
        </div>
        <div class="bar-track" style="height:6px;margin-bottom:12px"><div class="bar-fill" style="width:${exPct}%"></div></div>
        ${ex.lessons.map((item, i) => `
          <button class="ex-toc-btn ${i === idx ? 'active' : ''} ${exDone.has(item.id) ? 'done' : ''}" data-exjump="${exKey}:${i}">
            <span class="ex-toc-num">${exDone.has(item.id) ? '✓' : _toFa(i + 1)}</span>
            <span>${item.title}</span>
          </button>
        `).join('')}
      </aside>

      <!-- Clean Spacious Walkthrough Article -->
      <article class="ex-article">
        <div class="ex-article-head">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <span class="chip chip-blue">${ex.name} • درس ${_toFa(idx + 1)} از ${_toFa(ex.lessons.length)}</span>
            <span class="chip chip-muted"><svg class="icon icon-sm" style="width:12px;height:12px"><use href="#i-clock"></use></svg>${l.min}</span>
            ${isDone ? '<span class="chip chip-emerald">تکمیل شده</span>' : ''}
          </div>
          <h2>${l.title}</h2>
          <p class="ex-article-lead">${l.lead}</p>
        </div>

        <div class="ex-path">
          ${pathHtml}
          <span class="ex-path-label">مسیر دقیق در اپلیکیشن رسمی:</span>
        </div>

        <div class="ex-sec-title">
          <svg class="icon icon-sm" style="color:var(--blue)"><use href="#i-book"></use></svg>
          مراحل دقیق قدم‌به‌قدم
        </div>
        <div class="ex-steps">
          ${l.steps.map((s, si) => `<div class="ex-step"><span class="ex-step-num">${_toFa(si + 1)}</span><div>${s}</div></div>`).join('')}
        </div>

        <div class="ex-example-box">
          <h4>مثال عددی و واقعی</h4>
          <p>${l.example}</p>
        </div>

        <div class="ex-warn-box">
          <h4>اشتباه رایج که باید از آن دوری کنید</h4>
          <p>${l.mistake}</p>
        </div>

        <div class="ex-tip-box">
          <h4>نکته طلایی حرفه‌ای‌ها</h4>
          <p>${l.tip}</p>
        </div>

        <div class="ex-art-foot">
          <div>
            ${idx > 0
              ? `<button class="btn btn-secondary btn-sm" data-exprev="${exKey}"><svg class="icon icon-sm"><use href="#i-arrow-right"></use></svg>درس قبلی</button>`
              : `<button class="btn btn-secondary btn-sm" data-exhome="1"><svg class="icon icon-sm"><use href="#i-home"></use></svg>بازگشت به داشبورد</button>`
            }
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn ${isDone ? 'btn-emerald' : 'btn-secondary'} btn-sm" data-extoggle="${exKey}:${l.id}">
              <svg class="icon icon-sm"><use href="#i-check-circle"></use></svg>
              ${isDone ? 'تکمیل شده' : 'علامت‌گذاری تکمیل'}
            </button>
            ${idx < ex.lessons.length - 1
              ? `<button class="btn btn-primary btn-sm" data-exnext="${exKey}:${l.id}">تکمیل و درس بعدی<svg class="icon icon-sm"><use href="#i-arrow-left"></use></svg></button>`
              : ''
            }
          </div>
        </div>
      </article>
    `;

    const host = document.getElementById(`exReader-${exKey}`);
    host.querySelectorAll('[data-exjump]').forEach(b => b.addEventListener('click', () => {
      const [k, i] = b.dataset.exjump.split(':');
      activeIdx[k] = Number(i); renderReader(k); window.scrollTo({ top: 0, behavior: 'smooth' });
    }));
    host.querySelectorAll('[data-exprev]').forEach(b => b.addEventListener('click', () => {
      activeIdx[b.dataset.exprev] = Math.max(0, activeIdx[b.dataset.exprev] - 1);
      renderReader(b.dataset.exprev); window.scrollTo({ top: 0, behavior: 'smooth' });
    }));
    host.querySelectorAll('[data-exhome]').forEach(b => b.addEventListener('click', () => window.openDashboard()));
    host.querySelectorAll('[data-extoggle]').forEach(b => b.addEventListener('click', () => {
      const [k, id] = b.dataset.extoggle.split(':');
      if (exDone.has(id)) exDone.delete(id); else exDone.add(id);
      localStorage.setItem(EX_KEYS.done, JSON.stringify([...exDone]));
      renderReader(k); updateExProg();
    }));
    host.querySelectorAll('[data-exnext]').forEach(b => b.addEventListener('click', () => {
      const [k, id] = b.dataset.exnext.split(':');
      exDone.add(id); localStorage.setItem(EX_KEYS.done, JSON.stringify([...exDone]));
      activeIdx[k] = Math.min(DATA[k].lessons.length - 1, activeIdx[k] + 1);
      renderReader(k); updateExProg(); window.scrollTo({ top: 0, behavior: 'smooth' });
    }));
  }

  renderReader('binance');
  renderReader('bybit');
  renderReader('okx');
  updateExProg();

  /* =====================================================================
     8-Question Exchange Mastery Quiz
  ===================================================================== */
  const exQuiz = [
    ['بعد از خرید USDT در بایننس P2P، اگر در صفحه Spot موجودی صفر نشان داد دلیل چیست؟', ['پول دزدیده شده', 'موجودی در کیف پول Funding است و باید رایگان به Spot منتقل (Transfer) شود', 'باید دوباره بخرید', 'اکانت قفل شده'], 1, 'تمام خریدهای P2P در Funding می‌نشینند.'],
    ['در سفارش Stop-Limit برای فروش در ریزش، چرا قیمت Limit را کمی پایین‌تر از Stop می‌گذارند؟', ['چون قانون اجباری است', 'تا در ریزش سریع سفارش فروش پر شود و جا نماند', 'برای افزایش کارمزد', 'هیچ فرقی ندارد'], 1, 'اگر هر دو هم‌قیمت باشند ممکن است قیمت از روی آن پرش کند و سفارش پر نشود!'],
    ['چرا دکمه Convert در صرافی برای معاملات مکرر به صرفه نیست؟', ['چون اینترنت بیشتر می‌خواهد', 'چون اسپرد پنهان آن معمولاً بسیار گران‌تر از کارمزد ۰.۱٪ اسپات است', 'چون بیت‌کوین ندارد', 'چون تایم‌فریم ندارد'], 1, 'روی $1,000 تبدیل، Convert ممکن است تا $15 اختلاف قیمت پنهان بگیرد!'],
    ['در بایننس روشن کردن گزینه Use BNB to pay fees چه مزیتی دارد؟', ['۲۵٪ تخفیف روی کارمزد معاملات Spot', 'حذف KYC', 'تضمین سود', 'آزادسازی اهرم'], 0, 'فقط چند دالر BNB برای ماه‌ها تخفیف ۲۵٪ کافی است.'],
    ['در صرافی Bybit، حساب Unified Trading Account (UTA) چه ویژگی خاصی دارد؟', ['کارمزد صفر', 'یکپارچه کردن معاملات Spot و Derivatives در یک حساب واحد', 'نبود P2P', 'بدون نیاز به رمز'], 1, 'در UTA دیگر انتقال جدا بین Spot و Futures لازم نیست.'],
    ['در OKX، تفاوت اصلی P2P Marketplace با Express چیست؟', ['در Marketplace خودتان دستی فروشنده معتبر را بررسی و انتخاب می‌کنید', 'Express امن‌تر است', 'هر دو یکسانند', 'Marketplace فقط BTC دارد'], 0, 'همیشه برای امنیت در Marketplace فروشنده با نرخ تکمیل بالا و سابقه زیاد انتخاب کنید.'],
    ['تنظیم Anti-Phishing Code در تمام صرافی‌ها چه فایده‌ای دارد؟', ['افزایش سرعت انتقال', 'تشخیص در ۱ ثانیه ایمیل‌های واقعی صرافی از ایمیل‌های جعلی فیشینگ', 'تغییر آدرس کیف پول', 'کاهش اسپرد P2P'], 1, 'ایمیلی که کد شخصی شما را در بالای خود نداشته باشد ۱۰۰٪ جعلی است.'],
    ['اگر در P2P پول را پرداخت کردید و فروشنده پاسخ نمی‌دهد یا می‌گوید Cancel بزن، چه کار کنید؟', ['فوراً Cancel بزنید', 'هرگز Cancel نزنید — دکمه Appeal را همراه با ویدیوی پیوسته اپ بانک بزنید', 'به تلگرام او بروید', 'حساب را ببندید'], 1, 'Cancel کردن بعد از پرداخت باعث از دست رفتن محافظت Escrow صرافی می‌شود!']
  ];
  let qAns = {}, qGraded = false;
  function renderExQuiz() {
    document.getElementById('exQuizWrap').innerHTML = exQuiz.map(([q, opts, ans, exp], qi) => `
      <div class="quiz-card">
        <div style="font-weight:800;font-size:0.9rem"><span class="chip chip-amber" style="margin-left:8px">${_toFa(qi + 1)}</span>${q}</div>
        <div class="quiz-opts">
          ${opts.map((o, oi) => {
            let c = 'quiz-opt';
            if (!qGraded && qAns[qi] === oi) c += ' selected';
            if (qGraded && oi === ans) c += ' correct';
            else if (qGraded && qAns[qi] === oi && oi !== ans) c += ' wrong';
            return `<button class="${c}" data-exqi="${qi}" data-exoi="${oi}" ${qGraded ? 'disabled' : ''}>${o}</button>`;
          }).join('')}
        </div>
        <div class="quiz-exp ${qGraded ? 'show' : ''}"><strong>توضیح:</strong> ${exp}</div>
      </div>
    `).join('');
    view.querySelectorAll('[data-exqi]').forEach(b => b.addEventListener('click', () => {
      if (qGraded) return;
      qAns[Number(b.dataset.exqi)] = Number(b.dataset.exoi); renderExQuiz();
    }));
  }
  document.getElementById('exGradeQuiz').addEventListener('click', () => {
    if (Object.keys(qAns).length < exQuiz.length) return _toast('لطفاً به همه ۸ سوال پاسخ دهید');
    qGraded = true; renderExQuiz();
    const ok = exQuiz.filter((q, i) => qAns[i] === q[2]).length;
    const pct = Math.round((ok / exQuiz.length) * 100);
    localStorage.setItem(EX_KEYS.quiz, String(Math.max(pct, Number(localStorage.getItem(EX_KEYS.quiz) || 0))));
    const badge = document.getElementById('exQuizBadge');
    badge.style.display = 'inline-flex';
    badge.textContent = `نمره شما: ${_toFa(ok)} از ۸ (${_toFa(pct)}٪)`;
  });
  document.getElementById('exResetQuiz').addEventListener('click', () => {
    qAns = {}; qGraded = false;
    document.getElementById('exQuizBadge').style.display = 'none';
    renderExQuiz();
  });
  renderExQuiz();

  /* =====================================================================
     Tab Switching & Open Hub
  ===================================================================== */
  function setExTab(tab) {
    view.querySelectorAll('[data-extab]').forEach(b => b.classList.toggle('active', b.dataset.extab === tab));
    view.querySelectorAll('.ex-panel').forEach(p => p.classList.remove('active'));
    document.getElementById('exPanel-' + tab)?.classList.add('active');
  }
  view.querySelectorAll('[data-extab]').forEach(b => b.addEventListener('click', () => setExTab(b.dataset.extab)));

  function openExchangesHub(tab = 'binance') {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.querySelectorAll('.sidebar .side-item').forEach(b => b.classList.remove('active'));
    view.classList.add('active');
    document.getElementById('navHub-exchanges')?.classList.add('active');
    const backBtn = document.getElementById('btnBackDashTop');
    if (backBtn) backBtn.style.display = 'inline-flex';
    const bc = document.getElementById('breadcrumbs');
    if (bc) {
      bc.innerHTML = `<button id="exCrumbHome">داشبورد</button><span>/</span><strong>مسیر ۰ تا ۱۰۰ صرافی‌ها</strong>`;
      document.getElementById('exCrumbHome').addEventListener('click', () => window.openDashboard());
    }
    setExTab(tab);
    if (typeof window.closeSidebar === 'function') window.closeSidebar();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  window.openExchangesHub = openExchangesHub;
})();