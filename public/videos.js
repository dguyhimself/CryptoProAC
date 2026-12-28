/* =====================================================================
   CryptoPro Academy — Curated Free YouTube Video Archive (videos.js)
   25 REAL, verified, top-ranked educational YouTube videos organized
   into 6 focused categories with built-in Cinema Player Modal,
   real YouTube thumbnails, auto-translate subtitle tip, watched/saved
   progress tracking (localStorage), instant search & custom video adder.
   Automatically mounts Section 3 on the Dashboard & Sidebar.
   Zero emojis — crisp inline vector SVG icons only.
===================================================================== */
(function () {
  'use strict';

  const VD_KEYS = {
    watched: 'crypto_v2_videos_watched',
    saved: 'crypto_v2_videos_saved',
    custom: 'crypto_v2_videos_custom'
  };

  const _toFa = v => (typeof window.toFa === 'function' ? window.toFa(v) : String(v).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]));
  const _toast = msg => (typeof window.toast === 'function' ? window.toast(msg) : console.log(msg));

  let watched = new Set(JSON.parse(localStorage.getItem(VD_KEYS.watched) || '[]'));
  let saved = new Set(JSON.parse(localStorage.getItem(VD_KEYS.saved) || '[]'));
  let customVideos = JSON.parse(localStorage.getItem(VD_KEYS.custom) || '[]');

  const CATS = {
    basics:   { label: 'مبانی بلاکچین', color: 'var(--blue)', bg: 'var(--blue-soft)' },
    candles:  { label: 'کندل و پرایس اکشن', color: 'var(--emerald)', bg: 'var(--emerald-soft)' },
    ta:       { label: 'تحلیل تکنیکال', color: 'var(--indigo)', bg: 'var(--indigo-soft)' },
    risk:     { label: 'ریسک و ترفندها', color: 'var(--rose)', bg: 'var(--rose-soft)' },
    defi:     { label: 'دیفای', color: 'var(--cyan)', bg: 'var(--cyan-soft)' },
    research: { label: 'توکنومیکس و DYOR', color: 'var(--amber)', bg: 'var(--amber-soft)' }
  };

  // 25 REAL, VERIFIED, HIGHLY-RANKED YOUTUBE VIDEO IDs
  const BASE_VIDEOS = [
    // Basics & Blockchain (5)
    { id: 'bBC-nXj3Ng4', cat: 'basics', lvl: 'شروع', ch: '3Blue1Brown', en: 'But how does bitcoin actually work?', fa: 'بیت‌کوین واقعاً چگونه کار می‌کند؟ (شاهکار تصویری ۱۸ میلیون بازدید)', why: 'بهترین ویدیوی ریاضی و بصری تاریخ درباره بلاکچین، امضای دیجیتال و Proof of Work.' },
    { id: 'S9JGmA5_unY', cat: 'basics', lvl: 'متوسط', ch: '3Blue1Brown', en: 'How secure is 256-bit security?', fa: 'امنیت رمزنگاری ۲۵۶ بیتی (SHA-256) چقدر غیرقابل هک است؟', why: 'نشان می‌دهد چرا حدس زدن یک کلید خصوصی از نظر ریاضی تقریباً ناممکن است!' },
    { id: '_160oMzblY8', cat: 'basics', lvl: 'شروع', ch: 'Anders Brownworth', en: 'Blockchain 101 - A Visual Demo', fa: 'دموی زنده و تصویری بلاکچین (قسمت ۱)', why: 'دستکاری بلاک، هش و ماینینگ را روی یک دمو واقعی با چشم می‌بینید.' },
    { id: 'xIDL_akeras', cat: 'basics', lvl: 'متوسط', ch: 'Anders Brownworth', en: 'Blockchain 101 - Part 2 (Keys & Signatures)', fa: 'کلید عمومی، خصوصی و امضای دیجیتال (قسمت ۲)', why: 'ادامه بی‌نظیر برای درک دقیق امضای تراکنش‌ها بدون افشای کلید.' },
    { id: 'Lx9zgZCMqXE', cat: 'basics', lvl: 'متوسط', ch: 'CuriousInventor', en: 'How Bitcoin Works Under the Hood', fa: 'بیت‌کوین زیر کاپوت چگونه عمل می‌کند؟', why: 'نگاه فنی، تمیز و دقیق به ساختار تراکنش‌ها و ماینینگ.' },

    // Candlesticks & Price Action (5)
    { id: 'C3KRwfj9F8Q', cat: 'candles', lvl: 'شروع', ch: 'Rayner Teo', en: 'The Ultimate Candlestick Pattern Trading Course', fa: 'دوره کامل الگوهای کندل‌استیک (از صفر تا معامله)', why: 'یکی از پربازدیدترین آموزش‌های کندل‌شناسی جهان — ساده، کاربردی و بدون شلوغ‌کاری.' },
    { id: 'PuboYnBc0t8', cat: 'candles', lvl: 'متوسط', ch: 'Rayner Teo', en: 'Support and Resistance Secrets', fa: 'رازهای حمایت و مقاومت واقعی (مکان > الگو)', why: 'می‌آموزد چرا کشیدن ناحیه درست مهم‌تر از حفظ کردن ده‌ها الگوی کندلی است.' },
    { id: 'eddj9v1CfA4', cat: 'candles', lvl: 'متوسط', ch: 'Rayner Teo', en: 'Price Action Trading Secrets', fa: 'ترفندها و اسرار معامله با پرایس اکشن', why: 'خواندن رفتار خریدار و فروشنده مستقیم از روی کندل‌ها.' },
    { id: 'tWiErAItlpY', cat: 'candles', lvl: 'حرفه‌ای', ch: 'Mind Math Money', en: 'Complete Price Action Trading Course', fa: 'دوره جامع پرایس اکشن (مثال‌های چارت زنده)', why: 'بسیار تمیز و مرحله‌به‌مرحله برای ترکیب روند، ناحیه و کندل ورود.' },
    { id: 'RqwTcg0EuJU', cat: 'candles', lvl: 'متوسط', ch: 'Rayner Teo', en: 'The Truth About Support and Resistance', fa: 'حقیقت حمایت و مقاومت (چرا اغلب اشتباه می‌کشند؟)', why: 'اشتباه‌های رایج در رسم خط‌های حمایتی را سریع برطرف می‌کند.' },

    // Technical Analysis Series (5)
    { id: 'lW3eWIj3Q04', cat: 'ta', lvl: 'شروع', ch: 'Coin Bureau', en: 'Cryptocurrency Technical Analysis Part 1', fa: 'آموزش تحلیل تکنیکال کریپتو — قسمت ۱', why: 'ورود بسیار روان به تفاوت تحلیل تکنیکال و بنیادی و خواندن چارت کریپتو.' },
    { id: '9_Bs5R66NxY', cat: 'ta', lvl: 'شروع', ch: 'Coin Bureau', en: 'Cryptocurrency Technical Analysis Part 2', fa: 'آموزش تحلیل تکنیکال کریپتو — قسمت ۲', why: 'ادامه عالی درباره حجم، کندل‌ها و شاخص‌های کلیدی.' },
    { id: 'DW6sifXTJGA', cat: 'ta', lvl: 'متوسط', ch: 'Coin Bureau', en: 'Technical Analysis Part 3: Patterns & Indicators', fa: 'تحلیل تکنیکال — قسمت ۳: الگوها، فیبوناچی و BTC.D', why: 'الگوهای کلاسیک (پرچم، گوه، دو سقف) همراه با دامیننس بیت‌کوین.' },
    { id: 'v7LyUzKWGfQ', cat: 'ta', lvl: 'متوسط', ch: 'Coin Bureau', en: 'Technical Analysis Part 4: Top Tips', fa: 'تحلیل تکنیکال — قسمت ۴: تایم‌فریم‌ها و شکست‌ها', why: 'نکات کلیدی تشخیص Breakout واقعی و مدیریت تایم‌فریم در کریپتو.' },
    { id: '1wO9NPZ5t8s', cat: 'ta', lvl: 'حرفه‌ای', ch: 'Coin Bureau', en: 'Practical Crypto Trading Strategy', fa: 'استراتژی عملی معامله‌گری کریپتو', why: 'ترکیب تمام درس‌های قبلی در یک برنامه اجرایی منظم.' },

    // Risk, Leverage & Tricks (4)
    { id: 'q5UiDAk1740', cat: 'risk', lvl: 'ضروری', ch: 'Rayner Teo', en: 'Risk Management & Position Sizing', fa: 'مدیریت ریسک و محاسبه دقیق حجم معامله', why: 'مهم‌ترین ویدیویی که جلوی صفر شدن حساب شما را می‌گیرد!' },
    { id: 'RE9tk78ALd0', cat: 'risk', lvl: 'ضروری', ch: 'Rayner Teo', en: 'How to Calculate Your Position Size', fa: 'آموزش عملی محاسبه Position Size روی چارت', why: 'مثال‌های ساده و ریاضی واضح برای قانون ۱٪ ریسک.' },
    { id: 'z4_8xVYGvks', cat: 'risk', lvl: 'حرفه‌ای', ch: 'Coin Bureau', en: 'Leveraged Trading Explained In-Depth', fa: 'معامله اهرم‌دار (Leverage) — واقعیت‌ها و خطر لیکوییدیشن', why: 'قبل از دست زدن به اهرم بالای 3x، حتماً این ویدیو را ببینید!' },
    { id: 'rNI166nMAFw', cat: 'risk', lvl: 'متوسط', ch: 'Rayner Teo', en: 'Technical Analysis Secrets', fa: 'ترفندهای کاربردی تحلیل تکنیکال و مدیریت ورود', why: 'چطور با هم‌گرایی چند عامل ساده، نرخ خطا را پایین بیاوریم.' },

    // DeFi (2)
    { id: '8XJ1MSTEuU0', cat: 'defi', lvl: 'متوسط', ch: 'Finematics', en: 'What is Impermanent Loss? (DeFi Explained)', fa: 'ضرر ناپایدار (Impermanent Loss) با انیمیشن ساده', why: 'معروف‌ترین توضیح بصری دنیا درباره استخرهای نقدینگی و ریسک LP.' },
    { id: 'tLWx2upCdkU', cat: 'defi', lvl: 'متوسط', ch: 'Coin Bureau', en: 'DeFi Borrowing and Lending Explained', fa: 'وام‌دهی و وام‌گیری غیرمتمرکز (Lending & Borrowing)', why: 'توضیح شفاف وثیقه‌گذاری، بهره و ریسک لیکوییدیشن در دیفای.' },

    // Tokenomics & Research (4)
    { id: 'ftCaqG7wckg', cat: 'research', lvl: 'ضروری', ch: 'Coin Bureau', en: 'Cryptocurrency Tokenomics Explained', fa: 'توکنومیکس کامل (عرضه، توزیع، تورم و FDV)', why: 'بهترین ویدیوی پایه برای اینکه دیگر فریب قیمت ظاهراً ارزان را نخورید!' },
    { id: 'bw1piBAOG9s', cat: 'research', lvl: 'حرفه‌ای', ch: 'Coin Bureau', en: 'Fundamental Analysis / DYOR Guide', fa: 'راهنمای کامل تحقیق بنیادی و DYOR قبل از خرید', why: 'چطور یک پروژه واقعی را از تبلیغات پرزرق‌وبرق جدا کنیم.' },
    { id: 'W5MCQJR-yWA', cat: 'research', lvl: 'حرفه‌ای', ch: 'Coin Bureau', en: 'How To Sell The Top (Exit Strategy)', fa: 'چطور در سقف بازار سود ذخیره کنیم؟ (استراتژی خروج)', why: 'خرید آسان است؛ هنر واقعی دانستن زمان برداشت سود است!' },
    { id: 'rnKdpf-P1TI', cat: 'research', lvl: 'شروع', ch: 'Coin Bureau', en: 'Bitcoin Supply Limit Explained', fa: 'چرا سقف ۲۱ میلیون بیت‌کوین مهم‌ترین راز ارزش آن است؟', why: 'فلسفه کمیابی دیجیتال و تفاوت بیت‌کوین با پول چاپ‌شده دولتی.' }
  ];

  const getAllVideos = () => [...customVideos, ...BASE_VIDEOS];

  // Scoped CSS (Light & Dark mode seamless)
  const style = document.createElement('style');
  style.textContent = `
    .vd-dash-sec { margin-top: 34px; }
    .vd-banner {
      background: linear-gradient(125deg, #0f172a 0%, #7f1d1d 55%, #dc2626 100%);
      border-radius: 22px; padding: 26px 28px; color: #fff;
      display: grid; grid-template-columns: 1.25fr 0.75fr; gap: 22px; align-items: center;
      cursor: pointer; box-shadow: var(--shadow-md); position: relative; overflow: hidden;
      transition: transform 0.22s ease, box-shadow 0.22s ease;
    }
    .vd-banner:hover { transform: translateY(-4px); box-shadow: var(--shadow-lg); }
    .vd-banner h3 { font-size: 1.38rem; font-weight: 900; margin: 8px 0 6px; }
    .vd-banner p { font-size: 0.9rem; color: rgba(255,255,255,0.88); margin-bottom: 14px; max-width: 560px; }
    .vd-banner-thumbs { display: grid; grid-template-columns: 1fr 1fr; gap: 9px; }
    .vd-mini-th {
      position: relative; border-radius: 12px; overflow: hidden; aspect-ratio: 16/9;
      background: #0f172a; border: 1.5px solid rgba(255,255,255,0.22);
    }
    .vd-mini-th img { width: 100%; height: 100%; object-fit: cover; display: block; opacity: 0.88; }
    .vd-mini-play {
      position: absolute; inset: 0; display: grid; place-items: center;
      background: rgba(0,0,0,0.24);
    }
    body.cp-locked .vd-banner { filter: grayscale(0.95) saturate(0.2); opacity: 0.78; box-shadow: none; }
    body.cp-locked .vd-banner:hover { filter: grayscale(0.15) saturate(0.95); opacity: 0.98; box-shadow: var(--shadow-md); }

    /* Workspace Hero */
    .vd-hero {
      background: linear-gradient(125deg, #0f172a 0%, #991b1b 58%, #1e3a8a 100%);
      border-radius: var(--radius-xl); padding: 26px 30px; color: #fff;
      display: flex; align-items: center; justify-content: space-between; gap: 18px; flex-wrap: wrap;
      margin-bottom: 18px; box-shadow: var(--shadow-md);
    }
    .vd-hero h1 { font-size: clamp(1.36rem, 2.4vw, 1.9rem); font-weight: 900; margin: 8px 0 6px; }
    .vd-hero p { color: rgba(255,255,255,0.88); font-size: 0.91rem; max-width: 650px; }

    .vd-toolbar {
      background: var(--bg-surface); border: 1px solid var(--border);
      border-radius: var(--radius-lg); padding: 15px 16px; margin-bottom: 18px;
      display: flex; flex-direction: column; gap: 11px;
    }
    .vd-top-row { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; }
    .vd-filters { display: flex; gap: 6px; flex-wrap: wrap; }
    .vd-fbtn {
      padding: 6px 13px; border-radius: 999px; border: 1px solid var(--border);
      background: var(--bg-subtle); color: var(--text-secondary);
      font-family: inherit; font-size: 0.78rem; font-weight: 700; cursor: pointer;
    }
    .vd-fbtn.active { background: var(--rose-soft); border-color: var(--rose); color: var(--rose); }

    .vd-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(290px, 1fr)); gap: 16px; }
    .vd-card {
      background: var(--bg-surface); border: 1px solid var(--border);
      border-radius: 18px; overflow: hidden; display: flex; flex-direction: column;
      cursor: pointer; box-shadow: var(--shadow-xs);
      transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.2s ease, box-shadow 0.2s ease;
    }
    .vd-card:hover { transform: translateY(-4px); border-color: var(--rose-border); box-shadow: var(--shadow-md); }
    .vd-card.watched { border-color: var(--emerald-border); }
    .vd-thumb-wrap {
      position: relative; aspect-ratio: 16/9; background: #0f172a; overflow: hidden;
    }
    .vd-thumb-wrap img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.38s ease; }
    .vd-card:hover .vd-thumb-wrap img { transform: scale(1.05); }
    .vd-play-overlay {
      position: absolute; inset: 0; display: grid; place-items: center;
      background: linear-gradient(180deg, rgba(15,23,42,0.08) 0%, rgba(15,23,42,0.45) 100%);
    }
    .vd-play-circle {
      width: 50px; height: 50px; border-radius: 50%; background: rgba(220, 38, 38, 0.94);
      display: grid; place-items: center; color: #fff;
      box-shadow: 0 8px 20px rgba(0,0,0,0.35); transition: transform 0.2s ease;
    }
    .vd-card:hover .vd-play-circle { transform: scale(1.1); }
    .vd-badge-tl { position: absolute; top: 10px; right: 10px; z-index: 2; }
    .vd-badge-tr { position: absolute; top: 10px; left: 10px; z-index: 2; }
    .vd-body { padding: 14px 16px; display: flex; flex-direction: column; gap: 6px; flex: 1; }
    .vd-ch { font-family: var(--font-mono); font-size: 0.72rem; color: var(--blue); font-weight: 800; direction: ltr; text-align: right; }
    .vd-title { font-size: 0.92rem; font-weight: 800; line-height: 1.48; }
    .vd-why { font-size: 0.79rem; color: var(--text-secondary); line-height: 1.56; flex: 1; }
    .vd-foot {
      display: flex; justify-content: space-between; align-items: center; gap: 8px;
      padding-top: 9px; border-top: 1px solid var(--border); font-size: 0.74rem; color: var(--text-muted);
    }

    /* Cinema Player Modal */
    .vd-modal-bg {
      display: none; position: fixed; inset: 0; z-index: 175;
      background: rgba(15, 23, 42, 0.78); backdrop-filter: blur(5px);
      padding: 18px; align-items: center; justify-content: center; overflow-y: auto;
    }
    .vd-modal-bg.open { display: flex; }
    .vd-modal {
      background: var(--bg-surface); border: 1px solid var(--border);
      border-radius: 22px; max-width: 900px; width: 100%; padding: 20px;
      box-shadow: var(--shadow-lg); max-height: 94vh; overflow-y: auto;
      animation: viewFade 0.22s ease;
    }
    .vd-iframe-wrap {
      position: relative; width: 100%; aspect-ratio: 16/9;
      background: #000; border-radius: 14px; overflow: hidden; margin-bottom: 14px;
    }
    .vd-iframe-wrap iframe { width: 100%; height: 100%; border: 0; }
    .vd-add-box {
      display: none; background: var(--bg-subtle); border: 1px solid var(--border);
      border-radius: 14px; padding: 14px; margin-top: 4px;
    }
    .vd-add-box.open { display: block; }
    .vd-add-grid { display: grid; grid-template-columns: 1.3fr 1fr 0.8fr auto; gap: 8px; align-items: end; }

    @media (max-width: 900px) {
      .vd-banner { grid-template-columns: 1fr; }
      .vd-add-grid { grid-template-columns: 1fr; }
    }
  `;
  document.head.appendChild(style);

  /* =====================================================================
     1. Inject Section 3 Banner on Dashboard + Sidebar Link
  ===================================================================== */
  const anchor = document.getElementById('exDashSection') || document.getElementById('chaptersSection');
  if (anchor && !document.getElementById('vdDashSection')) {
    const sec = document.createElement('div');
    sec.className = 'vd-dash-sec';
    sec.id = 'vdDashSection';
    sec.innerHTML = `
      <div class="dash-sec-head">
        <div>
          <h2>بخش سوم: آرشیو ویدیوهای برتر یوتیوب (رایگان)</h2>
          <p>مجموعه دست‌چین‌شده بهترین ویدیوهای آموزشی دنیا — پخش مستقیم داخل سایت همراه با زیرنویس فارسی!</p>
        </div>
        <span class="chip chip-rose">۲۵ ویدیوی برگزیده</span>
      </div>
      <div class="vd-banner" id="vdDashBanner">
        <div>
          <span class="chip" style="background:rgba(255,255,255,0.18);color:#fff">پخش‌کننده داخلی + دسته‌بندی هوشمند</span>
          <h3>بهترین ویدیوهای کندل، پرایس اکشن، ریسک، بلاکچین و دیفای</h3>
          <p>به‌جای گشتن بین هزاران ویدیوی بی‌کیفیت، بهترین ویدیوهای آموزشی <strong>3Blue1Brown، Rayner Teo، Coin Bureau، Finematics</strong> و <strong>Anders Brownworth</strong> یک‌جا جمع شده است — به‌علاوه امکان افزودن ویدیوهای دلخواه خودتان!</p>
          <span class="btn btn-white btn-sm">باز کردن آرشیو ویدیوها<svg class="icon icon-sm"><use href="#i-arrow-left"></use></svg></span>
        </div>
        <div class="vd-banner-thumbs">
          ${['bBC-nXj3Ng4', 'C3KRwfj9F8Q', 'ftCaqG7wckg', '8XJ1MSTEuU0'].map(id => `
            <div class="vd-mini-th">
              <img src="https://i.ytimg.com/vi/${id}/mqdefault.jpg" alt="" loading="lazy" />
              <div class="vd-mini-play"><svg width="26" height="26" viewBox="0 0 24 24" fill="#fff"><polygon points="6 4 20 12 6 20 6 4"/></svg></div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    anchor.parentNode.insertBefore(sec, anchor.nextSibling);
    document.getElementById('vdDashBanner').addEventListener('click', () => {
      if (document.body.classList.contains('cp-locked') && typeof window.openUnlockModal === 'function') {
        return window.openUnlockModal('unlock', 'آرشیو ویدیوهای برتر یوتیوب');
      }
      openVideosHub();
    });
  }

  const sideHubsNav = document.getElementById('sideHubsNav');
  if (sideHubsNav && !document.getElementById('navHub-videos')) {
    const sb = document.createElement('button');
    sb.className = 'side-item';
    sb.id = 'navHub-videos';
    sb.innerHTML = `<span class="side-item-left"><svg class="icon icon-sm"><use href="#i-sparkles"></use></svg><span class="side-item-text">آرشیو ویدیوهای یوتیوب</span></span><span class="chip chip-rose" style="font-size:0.62rem;padding:2px 6px">۲۵</span>`;
    sb.addEventListener('click', () => {
      if (document.body.classList.contains('cp-locked') && typeof window.openUnlockModal === 'function') {
        return window.openUnlockModal('unlock', 'آرشیو ویدیوهای برتر یوتیوب');
      }
      openVideosHub();
    });
    sideHubsNav.appendChild(sb);
  }

  /* =====================================================================
     2. Build Dedicated Video Archive View (#viewVideosHub)
  ===================================================================== */
  const contentPad = document.querySelector('.content-pad');
  const view = document.createElement('section');
  view.className = 'view';
  view.id = 'viewVideosHub';

  view.innerHTML = `
    <div class="vd-hero">
      <div>
        <span class="chip" style="background:rgba(255,255,255,0.16);color:#fff;border:1px solid rgba(255,255,255,0.28)">
          <svg class="icon icon-sm"><use href="#i-sparkles"></use></svg>
          آرشیو دست‌چین‌شده رایگان • YouTube Cinema
        </span>
        <h1>آرشیو ویدیوهای برتر دنیای کریپتو و ترید</h1>
        <p>بهترین آموزش‌های پربازدید و باکیفیت جهان در ۶ موضوع اصلی. روی هر ویدیو کلیک کنید تا مستقیم داخل سایت پخش شود!</p>
      </div>
      <div style="background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.22);border-radius:16px;padding:13px 18px;text-align:center;min-width:170px">
        <div style="font-size:0.74rem;opacity:0.85">تماشاشده توسط شما</div>
        <div class="mono" style="font-size:1.55rem;font-weight:900" id="vdWatchedStat">0 / 25</div>
      </div>
    </div>

    <div class="callout" style="margin:0 0 14px">
      <svg class="icon" style="color:var(--blue);margin-top:2px"><use href="#i-info"></use></svg>
      <div>
        <h4>ترفند تماشا با زیرنویس فارسی (دری):</h4>
        <p>داخل پخش‌کننده یوتیوب، روی آیکون <strong><code>CC</code></strong> بزنید، سپس <strong><code>Settings (چرخ‌دنده) → Subtitles → Auto-translate → Persian (فارسی)</code></strong> را انتخاب کنید تا تمام ویدیوها را با زیرنویس روان فارسی ببینید!</p>
      </div>
    </div>

    <div class="vd-toolbar">
      <div class="vd-top-row">
        <input id="vdSearch" class="input" style="max-width:360px" placeholder="جستجو در عنوان، کانال (Rayner, Coin Bureau, 3Blue1Brown)..." />
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
          <span class="chip chip-rose" id="vdCountChip">۲۵ ویدیو</span>
          <button class="btn btn-primary btn-sm" id="vdToggleAdd">+ افزودن ویدیو دلخواه</button>
        </div>
      </div>
      <div class="vd-filters" id="vdFilters">
        <button class="vd-fbtn active" data-vdf="all">همه ویدیوها</button>
        ${Object.entries(CATS).map(([k, v]) => `<button class="vd-fbtn" data-vdf="${k}">${v.label}</button>`).join('')}
        <button class="vd-fbtn" data-vdf="saved">ذخیره‌شده‌ها</button>
        <button class="vd-fbtn" data-vdf="todo">دیده‌نشده</button>
      </div>
      <div class="vd-add-box" id="vdAddBox">
        <div class="vd-add-grid">
          <div class="field"><label for="vdNewUrl">لینک یوتیوب (youtube.com/watch?v=... یا youtu.be/...)</label><input id="vdNewUrl" class="input mono" placeholder="https://youtu.be/..." /></div>
          <div class="field"><label for="vdNewTitle">عنوان فارسی/دری</label><input id="vdNewTitle" class="input" placeholder="مثلاً: آموزش کندل‌ها به دری" /></div>
          <div class="field"><label for="vdNewCat">دسته‌بندی</label>
            <select id="vdNewCat" class="input">
              ${Object.entries(CATS).map(([k, v]) => `<option value="${k}">${v.label}</option>`).join('')}
            </select>
          </div>
          <button class="btn btn-emerald btn-sm" id="vdSaveNewBtn">افزودن</button>
        </div>
      </div>
    </div>

    <div class="vd-grid" id="vdGrid"></div>
  `;
  contentPad.appendChild(view);

  // Cinema Player Modal
  const modalBg = document.createElement('div');
  modalBg.className = 'vd-modal-bg';
  modalBg.id = 'vdModalBg';
  modalBg.innerHTML = `<div class="vd-modal" id="vdModalBody"></div>`;
  document.body.appendChild(modalBg);
  const closeModal = () => {
    modalBg.classList.remove('open');
    document.getElementById('vdModalBody').innerHTML = ''; // stop audio cleanly
  };
  modalBg.addEventListener('click', e => { if (e.target === modalBg) closeModal(); });

  /* =====================================================================
     Render Grid & Cinema Modal
  ===================================================================== */
  let curFilter = 'all', curQuery = '', filteredList = [];

  function extractYtId(url) {
    const m = String(url || '').match(/(?:v=|youtu\.be\/|embed\/)([A-Za-z0-9_-]{11})/);
    return m ? m[1] : null;
  }

  function renderGrid() {
    const all = getAllVideos();
    const q = curQuery.trim().toLowerCase();
    filteredList = all.filter(v => {
      if (curFilter === 'saved' && !saved.has(v.id)) return false;
      else if (curFilter === 'todo' && watched.has(v.id)) return false;
      else if (!['all', 'saved', 'todo'].includes(curFilter) && v.cat !== curFilter) return false;
      if (q && !(v.fa.toLowerCase().includes(q) || (v.en || '').toLowerCase().includes(q) || (v.ch || '').toLowerCase().includes(q) || (v.why || '').toLowerCase().includes(q))) return false;
      return true;
    });

    document.getElementById('vdWatchedStat').textContent = `${watched.size} / ${all.length}`;
    document.getElementById('vdCountChip').textContent = `${_toFa(filteredList.length)} ویدیو`;

    document.getElementById('vdGrid').innerHTML = filteredList.length ? filteredList.map((v, idx) => {
      const cat = CATS[v.cat] || CATS.basics;
      const isW = watched.has(v.id);
      const isS = saved.has(v.id);
      return `
        <div class="vd-card ${isW ? 'watched' : ''}" data-vd-open="${idx}">
          <div class="vd-thumb-wrap">
            <img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="${v.fa}" loading="lazy" />
            <div class="vd-play-overlay">
              <div class="vd-play-circle"><svg width="20" height="20" viewBox="0 0 24 24" fill="#fff"><polygon points="6 4 20 12 6 20 6 4"/></svg></div>
            </div>
            <span class="chip vd-badge-tl" style="background:rgba(15,23,42,0.82);color:#fff">${cat.label}</span>
            ${isW ? '<span class="chip chip-emerald vd-badge-tr" style="background:#059669;color:#fff">دیده‌شده</span>' : `<span class="chip vd-badge-tr" style="background:rgba(255,255,255,0.9);color:#0f172a">${v.lvl || 'منتخب'}</span>`}
          </div>
          <div class="vd-body">
            <div class="vd-ch">${v.ch || 'Custom Video'}</div>
            <div class="vd-title">${v.fa}</div>
            <div class="vd-why">${v.why || ''}</div>
            <div class="vd-foot">
              <span>${isS ? 'ذخیره‌شده' : 'کلیک برای پخش'}</span>
              <span class="mono">YouTube HD</span>
            </div>
          </div>
        </div>
      `;
    }).join('') : '<div class="sub-card" style="grid-column:1/-1;text-align:center;color:var(--text-muted)">ویدیویی با این فیلتر پیدا نشد.</div>';

    view.querySelectorAll('[data-vd-open]').forEach(el => {
      el.addEventListener('click', () => openPlayer(Number(el.dataset.vdOpen)));
    });
  }

  function openPlayer(idx) {
    const i = (idx + filteredList.length) % filteredList.length;
    const v = filteredList[i];
    if (!v) return;
    const isW = watched.has(v.id);
    const isS = saved.has(v.id);
    const ytUrl = `https://www.youtube.com/watch?v=${v.id}`;

    document.getElementById('vdModalBody').innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:12px">
        <div>
          <div style="display:flex;gap:7px;flex-wrap:wrap;margin-bottom:5px">
            <span class="chip chip-rose">${CATS[v.cat]?.label || 'ویدیو'}</span>
            <span class="chip chip-blue mono">${v.ch || 'YouTube'}</span>
          </div>
          <h2 style="font-size:1.18rem;font-weight:900;line-height:1.4">${v.fa}</h2>
          ${v.en ? `<div class="mono" style="font-size:0.74rem;color:var(--text-muted);text-align:right">${v.en}</div>` : ''}
        </div>
        <button class="icon-btn" id="vdCloseBtn" aria-label="بستن"><svg class="icon icon-sm"><use href="#i-x"></use></svg></button>
      </div>

      <div class="vd-iframe-wrap">
        <iframe src="https://www.youtube-nocookie.com/embed/${v.id}?rel=0&modestbranding=1" title="${v.fa}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
      </div>

      <p style="font-size:0.86rem;color:var(--text-secondary);margin-bottom:12px">${v.why || ''}</p>

      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn ${isW ? 'btn-emerald' : 'btn-secondary'} btn-sm" id="vdMarkW"><svg class="icon icon-sm"><use href="#i-check-circle"></use></svg>${isW ? 'دیده شده' : 'علامت: تماشا کردم'}</button>
          <button class="btn ${isS ? 'btn-primary' : 'btn-secondary'} btn-sm" id="vdMarkS">${isS ? 'ذخیره شد' : 'ذخیره'}</button>
          <a class="btn btn-secondary btn-sm" href="${ytUrl}" target="_blank" rel="noopener noreferrer">باز کردن در YouTube</a>
        </div>
        <div style="display:flex;gap:6px">
          <button class="btn btn-secondary btn-sm" id="vdPrevBtn"><svg class="icon icon-sm"><use href="#i-arrow-right"></use></svg>قبلی</button>
          <button class="btn btn-secondary btn-sm" id="vdNextBtn">بعدی<svg class="icon icon-sm"><use href="#i-arrow-left"></use></svg></button>
        </div>
      </div>
    `;
    modalBg.classList.add('open');

    document.getElementById('vdCloseBtn').addEventListener('click', closeModal);
    document.getElementById('vdMarkW').addEventListener('click', () => {
      if (watched.has(v.id)) watched.delete(v.id); else watched.add(v.id);
      localStorage.setItem(VD_KEYS.watched, JSON.stringify([...watched]));
      renderGrid(); openPlayer(i);
    });
    document.getElementById('vdMarkS').addEventListener('click', () => {
      if (saved.has(v.id)) saved.delete(v.id); else saved.add(v.id);
      localStorage.setItem(VD_KEYS.saved, JSON.stringify([...saved]));
      renderGrid(); openPlayer(i);
    });
    document.getElementById('vdPrevBtn').addEventListener('click', () => openPlayer(i - 1));
    document.getElementById('vdNextBtn').addEventListener('click', () => openPlayer(i + 1));
  }

  /* =====================================================================
     Controls & Custom Video Adder
  ===================================================================== */
  view.querySelectorAll('[data-vdf]').forEach(b => b.addEventListener('click', () => {
    view.querySelectorAll('[data-vdf]').forEach(x => x.classList.remove('active'));
    b.classList.add('active'); curFilter = b.dataset.vdf; renderGrid();
  }));
  document.getElementById('vdSearch').addEventListener('input', e => { curQuery = e.target.value; renderGrid(); });
  document.getElementById('vdToggleAdd').addEventListener('click', () => {
    document.getElementById('vdAddBox').classList.toggle('open');
  });
  document.getElementById('vdSaveNewBtn').addEventListener('click', () => {
    const id = extractYtId(document.getElementById('vdNewUrl').value);
    const fa = document.getElementById('vdNewTitle').value.trim();
    const cat = document.getElementById('vdNewCat').value;
    if (!id) return _toast('لینک یوتیوب معتبر نیست!');
    if (!fa) return _toast('لطفاً عنوان ویدیو را وارد کنید!');
    customVideos.unshift({ id, cat, lvl: 'دلخواه', ch: 'Added by You', en: '', fa, why: 'ویدیوی اضافه‌شده به آرشیو شخصی شما.' });
    localStorage.setItem(VD_KEYS.custom, JSON.stringify(customVideos));
    document.getElementById('vdNewUrl').value = '';
    document.getElementById('vdNewTitle').value = '';
    document.getElementById('vdAddBox').classList.remove('open');
    renderGrid(); _toast('ویدیو جدید به آرشیو اضافه شد!');
  });

  function openVideosHub() {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.querySelectorAll('.sidebar .side-item').forEach(b => b.classList.remove('active'));
    view.classList.add('active');
    document.getElementById('navHub-videos')?.classList.add('active');
    const backBtn = document.getElementById('btnBackDashTop');
    if (backBtn) backBtn.style.display = 'inline-flex';
    const bc = document.getElementById('breadcrumbs');
    if (bc) {
      bc.innerHTML = `<button id="vdCrumbHome">داشبورد</button><span>/</span><strong>آرشیو ویدیوهای برتر یوتیوب</strong>`;
      document.getElementById('vdCrumbHome').addEventListener('click', () => window.openDashboard());
    }
    if (typeof window.closeSidebar === 'function') window.closeSidebar();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  window.openVideosHub = openVideosHub;

  renderGrid();
})();