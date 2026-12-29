/* =====================================================================
   CryptoPro Academy — Crypto Income Streams & Insider Playbooks (income.js)
   - 10 Complete Real Income Playbooks (Filterable + Full Detail Modal):
     Memecoins (Pump.fun/Solana), Fair Token Launch Mechanics (Bonding Curve),
     Delta-Neutral Funding Rate Farming, Spot Grid Bots, P2P Spread Business,
     Smart Airdrop/Testnet Hunting, Concentrated DeFi LP, Smart-Money Research,
     Freelancing Paid in USDT & Web3 Bounties, Creator/Affiliate Systems
   - 3 Live Interactive Tools:
       1. Pump.fun / DEX Pre-Buy Safety Filter (0-100)
       2. Delta-Neutral Funding Rate Income Calculator
       3. Moonbag 2x Risk-Free Exit Simulator
   - Auto-mounts Section 5 Banner on Dashboard + Sidebar link
   - Ethical, street-smart, honest (NO rug-pull or fraud instructions)
   Zero emojis — crisp inline vector SVG icons only.
===================================================================== */
(function () {
  'use strict';

  const IN_SAVED_KEY = 'crypto_v2_income_saved';
  const _toFa = v => (typeof window.toFa === 'function' ? window.toFa(v) : String(v).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]));
  const _toast = msg => (typeof window.toast === 'function' ? window.toast(msg) : console.log(msg));

  let savedStreams = new Set(JSON.parse(localStorage.getItem(IN_SAVED_KEY) || '[]'));

  // Scoped CSS (Obsidian-Gold luxury aesthetic, Light & Dark mode seamless)
  const style = document.createElement('style');
  style.textContent = `
    .in-dash-sec { margin-top: 34px; }
    .in-banner {
      background: linear-gradient(125deg, #09090b 0%, #1c1917 50%, #78350f 100%);
      border-radius: 24px; padding: 30px 32px; color: #fff;
      display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 28px; align-items: center;
      cursor: pointer; box-shadow: 0 22px 50px -18px rgba(120, 53, 15, 0.55);
      position: relative; overflow: hidden;
      border: 1px solid rgba(245, 158, 11, 0.35);
      transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.24s ease, border-color 0.24s ease;
    }
    .in-banner:hover {
      transform: translateY(-4px);
      border-color: rgba(251, 191, 36, 0.7);
      box-shadow: 0 28px 60px -16px rgba(245, 158, 11, 0.32);
    }
    .in-banner-bg {
      position: absolute; inset: 0; width: 100%; height: 100%;
      object-fit: cover; opacity: 0.27; pointer-events: none; z-index: 0;
      transition: transform 0.6s ease, opacity 0.3s ease;
    }
    .in-banner:hover .in-banner-bg { transform: scale(1.04); opacity: 0.35; }
    .in-banner-scrim {
      position: absolute; inset: 0; z-index: 1; pointer-events: none;
      background:
        linear-gradient(270deg, rgba(9, 9, 11, 0.94) 0%, rgba(28, 25, 23, 0.82) 56%, rgba(120, 53, 15, 0.55) 100%);
    }
    .in-banner-content, .in-banner-visual { position: relative; z-index: 2; }
    .in-banner h3 { font-size: clamp(1.28rem, 2.2vw, 1.56rem); font-weight: 900; line-height: 1.38; margin: 10px 0 8px; }
    .in-banner p { font-size: 0.9rem; color: rgba(241, 245, 249, 0.88); line-height: 1.82; margin-bottom: 14px; max-width: 560px; }
    .in-pills { display: flex; flex-wrap: wrap; gap: 7px; margin-bottom: 18px; }
    .in-pill {
      padding: 4px 10px; border-radius: 999px; font-size: 0.72rem; font-weight: 700;
      background: rgba(255,255,255,0.09); border: 1px solid rgba(255,255,255,0.18);
      color: #fef3c7; white-space: nowrap;
    }
    .in-glass-card {
      background: rgba(9, 9, 11, 0.76); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
      border: 1px solid rgba(251, 191, 36, 0.25); border-radius: 18px; overflow: hidden;
      box-shadow: 0 18px 40px -14px rgba(0,0,0,0.65); direction: ltr;
    }
    .in-glass-head {
      display: flex; justify-content: space-between; align-items: center;
      padding: 9px 14px; border-bottom: 1px solid rgba(148,163,184,0.16);
      font-family: var(--font-mono); font-size: 0.67rem; font-weight: 800; color: #fbbf24;
    }
    .in-glass-list { padding: 11px 13px; display: flex; flex-direction: column; gap: 7px; font-family: var(--font-mono); }
    .in-glass-row {
      display: flex; justify-content: space-between; align-items: center; gap: 8px;
      padding: 8px 11px; border-radius: 10px; background: rgba(255,255,255,0.045);
      border: 1px solid rgba(148,163,184,0.13); font-size: 0.73rem; color: #f8fafc;
    }
    .in-tag { padding: 2px 7px; border-radius: 6px; font-size: 0.64rem; font-weight: 800; }
    .in-tag-hot { background: rgba(244,63,94,0.22); color: #fda4af; }
    .in-tag-mid { background: rgba(245,158,11,0.22); color: #fde68a; }
    .in-tag-low { background: rgba(16,185,129,0.22); color: #6ee7b7; }
    body.cp-locked .in-banner { filter: grayscale(0.95) saturate(0.2); opacity: 0.78; box-shadow: none; }
    body.cp-locked .in-banner:hover { filter: grayscale(0.15) saturate(0.95); opacity: 0.98; box-shadow: var(--shadow-md); }

    /* Workspace */
    .in-hero {
      background: linear-gradient(125deg, #09090b 0%, #451a03 55%, #1e3a8a 100%);
      border-radius: var(--radius-xl); padding: 26px 30px; color: #fff;
      display: flex; align-items: center; justify-content: space-between; gap: 18px; flex-wrap: wrap;
      margin-bottom: 18px; box-shadow: var(--shadow-md);
    }
    .in-hero h1 { font-size: clamp(1.36rem, 2.4vw, 1.9rem); font-weight: 900; margin: 8px 0 6px; }
    .in-hero p { color: rgba(255,255,255,0.88); font-size: 0.91rem; max-width: 650px; }

    .in-tabs { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 16px; }
    .in-tab {
      display: inline-flex; align-items: center; gap: 7px; padding: 10px 15px; border-radius: 12px;
      border: 1px solid var(--border); background: var(--bg-surface); color: var(--text-secondary);
      font-family: inherit; font-size: 0.84rem; font-weight: 800; cursor: pointer;
    }
    .in-tab.active { background: var(--amber); color: #fff; border-color: var(--amber); box-shadow: 0 6px 16px -6px rgba(217,119,6,0.5); }
    .in-panel { display: none; }
    .in-panel.active { display: block; animation: viewFade 0.24s ease; }

    .in-filters { display: flex; gap: 7px; flex-wrap: wrap; margin-bottom: 16px; }
    .in-fbtn {
      padding: 6px 13px; border-radius: 999px; border: 1px solid var(--border);
      background: var(--bg-surface); color: var(--text-secondary);
      font-family: inherit; font-size: 0.79rem; font-weight: 700; cursor: pointer;
    }
    .in-fbtn.active { background: var(--amber-soft); border-color: var(--amber); color: var(--amber); }

    .in-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(310px, 1fr)); gap: 15px; }
    .in-card {
      background: var(--bg-surface); border: 1px solid var(--border); border-radius: 18px;
      padding: 18px; display: flex; flex-direction: column; gap: 10px;
      cursor: pointer; box-shadow: var(--shadow-xs);
      transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
    }
    .in-card:hover { transform: translateY(-4px); border-color: var(--amber-border); box-shadow: var(--shadow-md); }
    .in-card.saved { border-color: var(--emerald-border); }
    .in-card-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
    .in-risk-bars { display: flex; gap: 3px; align-items: center; }
    .in-rbar { width: 10px; height: 5px; border-radius: 99px; background: var(--bg-muted); }
    .in-rbar.on-low { background: var(--emerald); }
    .in-rbar.on-mid { background: var(--amber); }
    .in-rbar.on-high { background: var(--rose); }
    .in-meta-row {
      display: grid; grid-template-columns: 1fr 1fr; gap: 7px;
      background: var(--bg-subtle); border: 1px solid var(--border);
      border-radius: 11px; padding: 9px 10px; font-size: 0.75rem;
    }
    .in-meta-row span { display: block; color: var(--text-muted); font-size: 0.68rem; }

    /* Modal */
    .in-modal-bg {
      display: none; position: fixed; inset: 0; z-index: 190;
      background: rgba(15,23,42,0.74); backdrop-filter: blur(5px);
      padding: 16px; align-items: center; justify-content: center; overflow-y: auto;
    }
    .in-modal-bg.open { display: flex; }
    .in-modal {
      background: var(--bg-surface); border: 1px solid var(--border); border-radius: 24px;
      max-width: 820px; width: 100%; padding: 26px; box-shadow: var(--shadow-lg);
      max-height: 93vh; overflow-y: auto; animation: viewFade 0.22s ease;
    }
    .in-step {
      display: flex; gap: 12px; align-items: flex-start;
      padding: 12px 14px; border-radius: 12px;
      background: var(--bg-subtle); border: 1px solid var(--border);
      margin-bottom: 8px; font-size: 0.86rem; line-height: 1.75;
    }
    .in-snum {
      width: 26px; height: 26px; border-radius: 8px; background: var(--amber-soft);
      color: var(--amber); font-weight: 900; font-size: 0.78rem;
      display: grid; place-items: center; flex-shrink: 0; margin-top: 2px;
    }
    .in-2col { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 15px; }
    .in-3col { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
    .in-box { background: var(--bg-surface); border: 1px solid var(--border); border-radius: 18px; padding: 20px; box-shadow: var(--shadow-xs); }
    .in-check-row {
      display: flex; justify-content: space-between; align-items: center; gap: 10px;
      padding: 11px 13px; border-radius: 11px; background: var(--bg-subtle);
      border: 1px solid var(--border); cursor: pointer; margin-bottom: 8px;
      font-size: 0.84rem; font-weight: 700;
    }
    .in-check-row.on { background: var(--emerald-soft); border-color: var(--emerald); color: var(--emerald); }
    .in-ring {
      width: 104px; height: 104px; border-radius: 50%; border: 7px solid var(--border);
      display: grid; place-items: center; margin: 0 auto 10px;
      font-family: var(--font-mono); font-size: 1.5rem; font-weight: 900; background: var(--bg-surface);
    }
    .in-stat {
      background: var(--bg-subtle); border: 1px solid var(--border);
      border-radius: 13px; padding: 13px; text-align: center;
    }
    .in-stat .lbl { font-size: 0.74rem; color: var(--text-muted); margin-bottom: 4px; }
    .in-stat .val { font-family: var(--font-mono); font-size: 1.24rem; font-weight: 900; direction: ltr; }

    @media (max-width: 900px) { .in-banner, .in-2col, .in-3col { grid-template-columns: 1fr; } .in-modal { padding: 18px; } }
  `;
  document.head.appendChild(style);

  /* =====================================================================
     10 COMPLETE REAL CRYPTO INCOME STREAM PLAYBOOKS
  ===================================================================== */
  const STREAMS = [
    {
      id: 'pumpfun-trade', cat: 'high', risk: 5, capital: '$20 – $300', potential: 'بسیار متغیر (زیاد / صفر)',
      title: 'معامله میم‌کوین روی Pump.fun و Solana (Trench Trading)',
      en: 'Pump.fun / Solana Memecoins',
      short: 'سریع‌ترین و پرریسک‌ترین بازار کریپتو — فیلترهای واقعی قبل از خرید، شکار مومنتوم و قانون خروج ۲x (Moonbag)!',
      tools: ['pump.fun', 'dexscreener.com', 'rugcheck.xyz', 'birdeye.so', 'Phantom Wallet', 'Jupiter / Jito'],
      steps: [
        '<strong>درک مکانیک Pump.fun (<code>Bonding Curve</code>):</strong> توکن‌های تازه اول داخل منحنی قیمت (Bonding Curve) معامله می‌شوند. وقتی ارزش بازار به سقف مهاجرت برسد، نقدینگی به DEX (مثل PumpSwap / Raydium) منتقل می‌شود — بیشترین شکار و نوسان دقیقاً قبل و بعد از این لحظه رخ می‌دهد!',
        '<strong>فیلتر سخت‌گیرانه قبل از خرید (۳۰ ثانیه چک):</strong> (۱) <code>Mint Authority</code> و <code>Freeze Authority</code> باید لغو شده باشند (چک در <code>rugcheck.xyz</code>)، (۲) سهم سازنده (<code>Dev Holdings</code>) ترجیحاً زیر ۳٪–۵٪ باشد، (۳) ۱۰ هولدر اول نباید بالای ۲۵٪–۳۰٪ عرضه را قفل کرده باشند، (۴) در <code>Bubblemaps</code> یا <code>Solscan</code> مطمئن شوید کیف پول‌های تازه به هم متصل (Bundlers) نباشند!',
        '<strong>سایز بسیار کوچک و قانون «Moonbag»:</strong> هرگز بیشتر از <strong>۱٪ تا ۲٪ سرمایه</strong> (مثلاً $5 تا $20) روی یک میم‌کوین نگذارید! اگر توکن ۲ برابر شد، <strong>دقیقاً ۵۰٪ بفروشید</strong> تا پول اصلتان برگردد — باقی ۵۰٪ رایگان (Moonbag) برای سودهای احتمالی بالاتر است.',
        '<strong>تنظیم کارمزد سریع و ضد-MEV:</strong> روی Solana برای جلوگیری از ربات‌های ساندویچ، Slippage منطقی بگذارید و از کیف پول جدا (<code>Burner</code>) استفاده کنید!'
      ],
      example: 'روی $500 سرمایه: فقط $10 روی یک میم‌کوین تاییدشده می‌گذارید. اگر صفر شود فقط ۲٪ ضرر کرده‌اید؛ اما اگر روی 2x نصفش را بفروشید، $10 کامل برمی‌گردد و اگر بقیه ۱۰x شود، +$50 سود بی‌ریسک دارید!',
      trap: 'عاشق شدن روی یک میم‌کوین، خرید پس از پامپ +500% در کانال‌های کال‌گروه تلگرام (اغلب دنبال‌کنندگان سوخت خروج تیم گروه هستند!) و وارد شدن بدون بررسی Bundler.',
      tip: 'بیش از ۹۸٪ توکن‌های Pump.fun در چند ساعت می‌میرند — معامله‌گران موفق در اینجا روی <strong>نظم خروج و سایز کوچک</strong> برنده می‌شوند، نه امید به میلیونر شدن یک‌شبه!'
    },
    {
      id: 'token-launch', cat: 'high', risk: 4, capital: '$5 – $200', potential: 'بستگی به جامعه واقعی',
      title: 'ساخت و راه‌اندازی شفاف توکن / میم‌کوین (Fair Launch)',
      en: 'Fair Launch Token Mechanics',
      short: 'چطور یک توکن روی Pump.fun در ۲ دقیقه ساخته می‌شود، هزینه‌ها و اقتصاد Bonding Curve چیست — و چرا پروژه‌های واقعی می‌مانند.',
      tools: ['pump.fun', 'Solana (Phantom)', 'Canva / Brand Kit', 'X (Twitter)', 'DexScreener'],
      steps: [
        '<strong>هزینه و نحوه کار فنی:</strong> ساخت یک توکن آزمایشی یا جامعه‌محور روی پلتفرم‌هایی مثل Pump.fun نیاز به کدنویسی ندارد (تنها نام، Ticker، لوگو، توضیح و ~0.02 SOL کارمزد شبکه). همه توکن‌ها به صورت <code>Fair Launch</code> (بدون پیش‌فروش پنهان) وارد Bonding Curve می‌شوند.',
        '<strong>تنها راه واقعی و اخلاقی درآمد یک سازنده:</strong> ساخت یک برند/جامعه سرگرم‌کننده یا کاربردی واقعی (محتوای منظم، شفافیت کامل درباره درصد سهم سازنده، کارمزد خالق/Creator Fee شفاف در پلتفرم‌هایی که این ویژگی را ارائه می‌دهند، یا یک ابزار/اپلیکیشن کوچک کنار توکن).',
        '<strong>هشدار شفاف درباره حقوقی و ردپا:</strong> تمام تراکنش‌ها روی Solana تا ابد ثبت عمومی هستند! فریب دادن خریداران (Rug Pull / Honeypot / Bundled Dump / تبلیغ دروغین) هم کلاهبرداری و جرم واقعی است، هم در ۱ دقیقه روی <code>Bubblemaps</code> و <code>Arkham</code> افشا می‌شود و آبرو و امنیت قانونی شما را نابود می‌کند.',
        '<strong>تمرین هوشمند:</strong> قبل از هر چیز، اگر کنجکاوید مکانیزم را یاد بگیرید، فقط یک توکن آموزشی روی <strong>Testnet</strong> بسازید تا عملکرد قرارداد و Bonding Curve را با هزینه صفر بفهمید!'
      ],
      example: 'توکن‌هایی که واقعاً رشد می‌کنند (مثل پروژه‌های جامعه‌محور ماندگار)، نه با تله و دروغ، بلکه با میم قوی، تیم شفاف و فعالیت مستمر هفته‌ها و ماه‌ها زنده می‌مانند.',
      trap: 'فکر کردن اینکه با زدن دکمه «Create Coin» خودبه‌خود پول می‌ریزد! ۹۹٪ توکن‌های بدون ایده و جامعه زیر ۱ ساعت فراموش می‌شوند و حتی هزینه اولیه را برنمی‌گردانند.',
      tip: 'بهترین فرصت واقعی برای سازندگان: ترکیب یک <strong>ابزار مفید کوچک یا کانال محتوای دری/انگلیسی</strong> با جامعه واقعی!'
    },
    {
      id: 'funding-arb', cat: 'neutral', risk: 2, capital: '$300 – $5,000+', potential: '۸٪ تا ۳۰٪+ سالانه (متغیر)',
      title: 'آربیتراژ Funding Rate (استراتژی Delta-Neutral)',
      en: 'Cash & Carry Funding Farming',
      short: 'یکی از رازهای حرفه‌ای صندوق‌های کریپتو: کسب سود دوره‌ای هر ۸ ساعت در بازار داغ بدون اینکه جهت قیمت مهم باشد!',
      tools: ['coinglass.com', 'Binance / Bybit / OKX', 'Spot + 1x Short'],
      steps: [
        '<strong>زمان طلایی:</strong> در بازار صعودی داغ، به <code>coinglass.com</code> بروید و ارزهایی را پیدا کنید که <code>Funding Rate</code> آن‌ها مدام مثبت بالا است (مثلاً <code>+0.05%</code> تا <code>+0.10%</code> در هر ۸ ساعت!).',
        '<strong>ساخت پوزیشن خنثی (Delta-Neutral):</strong> فرض کنید $1,000 دارید. با <strong>$500</strong> ارز را در <strong><code>Spot</code></strong> بخرید، و با <strong>$500</strong> دیگر دقیقاً همان مقدار ارز را در <strong><code>Futures 1x Short</code></strong> باز کنید!',
        '<strong>جادوی ریاضی:</strong> اگر قیمت BTC ۱۰٪ بالا برود، Spot +$50 سود و Short -$50 ضرر می‌کند (جمع ≈ صفر!). اگر ۱۰٪ بریزد باز هم جمع ≈ صفر! اما هر <strong>۸ ساعت (روزی ۳ بار)</strong> معامله‌گران Long باید پول Funding را به حساب Short شما پرداخت کنند!'
      ],
      example: 'روی $1,000 (500 Spot + 500 1x Short) با میانگین <code>+0.04%</code> هر ۸ ساعت: روزی ~<code>$0.60</code> و در یک ماه داغ حدود <strong><code>$18</code></strong> (حدود ۳.۶٪ در ماه روی پوزیشن Short = ~۲۱٪ سالانه کل سرمایه)!',
      trap: 'اگر بازار بریزد و Funding منفی شود، این بار شما پول می‌دهید! همچنین هزینه کارمزد ورود و خروج را همیشه اول در ماشین‌حساب پایین بررسی کنید (اگر کمتر از ۵–۷ روز نگه دارید کارمزد سود را می‌بلعد).',
      tip: 'برای جلوگیری از لیکوییدیشن سمت Short در جهش‌های ناگهانی، فقط با اهرم <strong>1x</strong> (یا 2x با مارجین اضافی) اجرا کنید — هیچ‌وقت روی 10x!'
    },
    {
      id: 'grid-bot', cat: 'passive', risk: 2, capital: '$150 – $2,000', potential: '۳٪ تا ۱۵٪ ماهانه در رنج',
      title: 'ربات‌های Spot Grid (شکار نوسان‌های خسته‌کننده بازار رنج)',
      en: 'Automated Spot Grid Bots',
      short: 'در حالی که بیشتر تریدرها از بازار رنج خسته می‌شوند، ربات گرید ۲۴ ساعته در پله‌های پایین می‌خرد و بالا می‌فروشد!',
      tools: ['Binance Grid Bot', 'Bybit Trading Bot', 'OKX Grid Bot'],
      steps: [
        '<strong>کِی روشنش کنیم؟</strong> فقط زمانی که یک ارز معتبر (مثل <code>BTC/USDT</code>، <code>ETH/USDT</code> یا <code>SOL/USDT</code>) داخل یک کانال افقی واضح (رنج) نوسان می‌کند — نه وسط یک سقوط آزاد!',
        '<strong>تنظیم محدوده:</strong> <code>Lower Price</code> را روی حمایت اصلی و <code>Upper Price</code> را روی مقاومت اصلی بگذارید.',
        '<strong>تعداد خطوط (<code>Grid Count</code>):</strong> تعداد را طوری بگذارید که سود هر گرید بعد از کسر کارمزد حداقل <strong>۰.۵٪ تا ۱.۲٪</strong> باشد (گرید بیش از حد متراکم فقط برای صرافی کارمزد می‌سازد!).',
        '<strong>حالت توصیه‌شده:</strong> فقط <strong><code>Spot Grid</code></strong> (بدون اهرم) تا هیچ خطر لیکوییدیشن وجود نداشته باشد!'
      ],
      example: 'اگر ETH بین $3,000 تا $3,600 نوسان کند و ۲۰ گرید بگذارید، هر بار ۲٪ پایین بیاید ربات می‌خرد و ۲٪ بالا برود می‌فروشد — حتی وقتی خواب هستید!',
      trap: 'گذاشتن Grid روی میم‌کوین‌های بی‌ارزش (اگر ۹۰٪ بریزد، کل پولتان پر از یک ارز مرده می‌شود!).',
      tip: 'وقتی قیمت سقف گرید را شکست و خارج شد، ربات سودتان را کامل به USDT تبدیل کرده است — عجله نکنید و روی سقف جدید گرید نبندید!'
    },
    {
      id: 'p2p-business', cat: 'biz', risk: 3, capital: '$500 – $5,000+', potential: '۰.۸٪ تا ۲.۵٪ در هر چرخش',
      title: 'کسب‌وکار اسپرد و نقدینگی P2P (بسیار محبوب در منطقه!)',
      en: 'Verified P2P Merchant Spread',
      short: 'چگونه صرافان آنلاین از اختلاف بین قیمت خرید و فروش USDT سود منظم می‌سازند — و چطور از بلاک بانکی در امان می‌مانند.',
      tools: ['Binance P2P', 'Bybit P2P', 'OKX P2P', 'Excel Ledger'],
      steps: [
        '<strong>مدل درآمدی:</strong> به‌جای خرید به امید رشد قیمت، با تبدیل شدن به فروشنده/خریدار منظم (و بعد <code>Verified Merchant</code>)، USDT را مثلاً به قیمت خرید پایین‌تر می‌گیرید و با ۱٪ تا ۲٪ حاشیه سود به مشتری واقعی می‌فروشید.',
        '<strong>قانون شماره ۱ بقا (ضدبلاک):</strong> فقط و فقط با حساب بانکی هم‌نام معامله کنید، هیچ‌گاه پول شخص ثالث نپذیرید و کلمات حساس کریپتویی در توضیحات انتقال بانکی ننویسید.',
        '<strong>سریع‌تر کردن چرخش:</strong> هر چقدر نرخ شما منصفانه‌تر و پاسخگویی‌تان سریع‌تر باشد، امتیازتان بالا می‌رود و چرخش روزانه بیشتر سود ماهانه بهتری می‌سازد.'
      ],
      example: 'اگر $1,000 سرمایه با میانگین ۱٪ سود خالص در هر چرخش، هفته‌ای ۳ بار بچرخد = ~$30 در هفته (~$120/ماه) بدون نیاز به پیش‌بینی قیمت بیت‌کوین!',
      trap: 'طمع کردن روی نرخ‌های عجیب یا پذیرش پرداخت از حساب‌های ناشناس برای فروش سریع‌تر — یک حساب مسدودشده کل سود ۳ ماه را قفل می‌کند!',
      tip: 'همیشه قوانین مالی و بانکی محل زندگی خود را رعایت کنید و تمام رسیدهای انتقال را برای حسابداری شفاف نگه دارید.'
    },
    {
      id: 'airdrop-farm', cat: 'high', risk: 2, capital: '$0 – $200', potential: 'نامنظم ($50 تا $2,000+)',
      title: 'شکار هدفمند ایردراپ‌های لایه ۲ و دیفای (با استراتژی ضد-سیبیل)',
      en: 'Targeted Mainnet & Testnet Airdrops',
      short: 'به‌جای تلف کردن وقت در ربات‌های کلیکی تلگرام، روی پروژه‌های بزرگ با سرمایه‌گذاری واقعی (Tier-1 VCs) تمرکز کنید.',
      tools: ['cryptorank.io', 'defillama.com/raises', 'Burner Wallet', 'Arbitrum / Base / Testnets'],
      steps: [
        'در <code>defillama.com/raises</code> پروژه‌هایی را پیدا کنید که بیش از $10M سرمایه جذب کرده‌اند و هنوز توکن ندارند!',
        'یک کیف پول <code>Burner</code> کاملاً مجزا بسازید و هر ماه ۲ تا ۴ تعامل طبیعی و واقعی (Bridge، Swap، Liquidity کوچک) انجام دهید.',
        'با سرمایه کم یا صفر، فقط روی <strong>Testnetهای معتبر</strong> تمرکز کنید تا هم یاد بگیرید و هم گس‌فی نسوزانید.'
      ],
      example: 'تمرکز روی فقط ۴ پروژه درجه‌یک طی ۶ ماه، شانس دریافت پاداش واقعی و غیررقیق‌شده را بسیار بالاتر از ۲۰ پروژه ضعیف می‌برد.',
      trap: 'کلیک روی تبلیغات جعلی گوگل در روز Claim و دادن Permit نامحدود با کیف پول اصلی!',
      tip: 'در فصل ۹ ماشین‌حساب بازده ساعتی (ROI/hr) را برای هر کمپین چک کنید.'
    },
    {
      id: 'defi-lp', cat: 'passive', risk: 3, capital: '$200 – $5,000', potential: '۶٪ تا ۴۰٪ APR (با ریسک IL)',
      title: 'تأمین نقدینگی متمرکز (Concentrated LP Fee Farming)',
      en: 'Uniswap v3 / Raydium / Orca CLMM',
      short: 'دریافت سهم واقعی از کارمزد تمام معامله‌گران در یک بازه قیمتی خاص — سود بیشتر نسبت به استخر ساده!',
      tools: ['app.uniswap.org', 'raydium.io', 'orca.so', 'revert.finance'],
      steps: [
        'به‌جای پخش کردن نقدینگی از $0 تا بی‌نهایت، در استخرهای CLMM بازه قیمتی را دقیق روی محدوده نوسان فعلی (مثلاً ETH بین $3,000 تا $3,600) متمرکز می‌کنید.',
        'این کار باعث می‌شود با همان سرمایه، چند برابر بیشتر از کارمزد معاملات سهم ببرید!',
        '<strong>حالت کم‌ریسک برای شروع:</strong> استخرهای هم‌قیمت مثل <code>USDC/USDT</code> یا <code>stETH/ETH</code> که ضرر ناپایدار نزدیک صفر دارند.'
      ],
      example: 'در روزهای پرحجم بازار، یک استخر متمرکز معتبر روی Solana یا Arbitrum می‌تواند کارمزد روزانه بسیار بالاتری از سپرده‌گذاری ساده بسازد.',
      trap: 'خروج قیمت از بازه (Out of Range) و خوابیدن پول بدون گرفتن کارمزد در حالی که ۱۰۰٪ به ارز ارزان‌تر تبدیل شده‌اید!',
      tip: 'همیشه قبل از ورود، بازده را در ماشین‌حساب Impermanent Loss (فصل ۸) مقایسه کنید.'
    },
    {
      id: 'whale-follow', cat: 'high', risk: 4, capital: '$100 – $2,000', potential: 'وابسته به انضباط و خروج',
      title: 'ردیابی Smart Money و ورود زودتر از هیاهوی شبکه‌ها',
      en: 'Smart Money On-Chain Research',
      short: 'استفاده از ابزارهای عمومی آن‌چین برای دیدن اینکه کیف پول‌های موفق واقعی چه روایت‌هایی را زودتر می‌خرند!',
      tools: ['intel.arkm.com', 'debank.com', 'gmgn.ai', 'dexscreener.com'],
      steps: [
        'در <code>DexScreener</code> (تب Top Traders) یا <code>Arkham</code> به دنبال کیف پول‌هایی بگردید که در چند ارز مختلف سود <strong>واقعی و برداشت‌شده</strong> ساخته‌اند (نه یک شانس تکی!).',
        'لیستی از ۱۰ کیف پول باکیفیت در <code>Arkham Alerts</code> یا <code>DeBank</code> بسازید.',
        'وقتی چند کیف پول مستقل همزمان یک پروژه دارای محصول واقعی را آرام‌آرام خریدند، خودتان روی چارت 4H و <code>Bubblemaps</code> تایید بگیرید — <strong>هرگز کورکورانه کپی نکنید!</strong>'
      ],
      example: 'بسیاری از روایت‌های بزرگ (AI، RWA، L2) هفته‌ها قبل از اینکه در کانال‌های دری و تلگرامی ترند شوند، روی جریان کیف پول‌های هوشمند دیده می‌شوند.',
      trap: 'دنبال کردن کیف پول عمومی اینفلوئنسرها که عمداً خرید نشان می‌دهند تا از یک کیف مخفی دیگر روی سرتان بفروشند!',
      tip: 'همیشه از قانون <code>Stop-Loss</code> و سایز ۲٪ روی این سیگنال‌ها استفاده کنید.'
    },
    {
      id: 'freelance-usdt', cat: 'biz', risk: 1, capital: '$0 (فقط مهارت!)', potential: '$300 تا $3,000+/ماه',
      title: 'فریلنسری بین‌المللی و درآمد دلاری USDT (بدون ریسک ترید!)',
      en: 'Crypto Freelancing & Web3 Careers',
      short: 'مطمئن‌ترین راه درآمد دلاری برای جوانان افغان که PayPal یا Stripe ندارند — فروش مهارت و دریافت آنی در USDT!',
      tools: ['web3.career', 'cryptojobslist.com', 'Upwork / Direct X', 'Immunefi (Bug Bounty)'],
      steps: [
        '<strong>مهارت‌های پرتقاضا در Web3:</strong> تدوین ویدیوی کوتاه (Reels/Shorts)، طراحی گرافیک و تامبنیل، مدیریت جامعه دیسکورد/تلگرام (Community Mod)، ترجمه، برنامه‌نویسی وب/سولانا و امنیت (Bug Bounty روی <code>immunefi.com</code>!).',
        '<strong>دریافت پول بدون بانک بین‌المللی:</strong> هنگام توافق با مشتری خارجی، آدرس <code>USDT (TRC20 / BEP20 / Arbitrum)</code> کیف پول یا صرافی خودتان را بدهید — پول در ۲ دقیقه بدون تحریم بانکی دستتان است!',
        '<strong>قانون ترکیب طلایی:</strong> بخشی از درآمد فریلنسری را به شکل منظم (DCA) روی بیت‌کوین/پس‌انداز دالری بگذارید تا دو موتور ثروت‌سازی همزمان داشته باشید.'
      ],
      example: 'یک تدوینگر ویدیو یا طراح گرافیک در کابل با فقط ۳ مشتری بین‌المللی می‌تواند ماهانه $600–$1,200 درآمد خالص USDT بدون هیچ ریسک لیکوییدیشن بسازد!',
      trap: 'شروع کار با مشتریان ناشناس تلگرامی بدون پیش‌پرداخت (Escrow یا ۵۰٪ پیش‌پرداخت را فراموش نکنید!).',
      tip: 'نمونه‌کارهایتان را روی X (توییتر) و LinkedIn به انگلیسی ساده منتشر کنید — بیشترین پروژه‌های Web3 دقیقاً آنجا پیدا می‌شوند!'
    },
    {
      id: 'creator-aff', cat: 'biz', risk: 1, capital: '$0 – $50', potential: 'پایدار و افزایشی در بلندمدت',
      title: 'محتوای تخصصی، آموزش و درآمد افیلیت شفاف',
      en: 'Content & Affiliate Systems',
      short: 'ساخت اعتماد واقعی از طریق آموزش درست (مثل همین پلتفرم!) و کسب درآمد پایدار از محصول، دوره و لینک‌های افیلیت معتبر.',
      tools: ['Telegram Channel', 'YouTube / TikTok / Reels', 'Referral Programs'],
      steps: [
        'یک نیچ مشخص انتخاب کنید (مثلاً: «آموزش ساده امنیت و اخبار واقعی کریپتو به دری»).',
        'به‌جای قول سود دروغین، محتوای شفاف، تحلیل‌های قبل-و-بعد واقعی و هشدارهای ضدکلاهبرداری بسازید — این تنها راه ماندگاری در بازار است.',
        'درآمد را از ۳ مسیر سالم بچینید: (۱) فروش دوره یا ابزار اختصاصی، (۲) درصد افیلیت شفاف صرافی‌های معتبر، (۳) خدمات مشاوره یا راه‌اندازی.'
      ],
      example: 'یک کانال کوچک اما قابل اعتماد ۵,۰۰۰ نفری با محتوای باکیفیت می‌تواند بسیار بیشتر از یک کانال ۵۰ هزار نفری بی‌اعتماد درآمد پایدار بسازد!',
      trap: 'تبلیغ کردن پروژه‌های اسکم و پانزی برای یک پرداخت سریع $100 — اعتماد مخاطب را برای همیشه نابود می‌کند.',
      tip: 'همیشه از یک قالب بصری تمیز و منظم استفاده کنید تا برندتان حرفه‌ای دیده شود.'
    }
  ];

  /* =====================================================================
     1. Inject Section 5 Dashboard Banner & Sidebar Entry
  ===================================================================== */
  const anchor = document.getElementById('sgDashSection') || document.getElementById('vdDashSection') || document.getElementById('exDashSection') || document.getElementById('chaptersSection');
  if (anchor && !document.getElementById('inDashSection')) {
    const sec = document.createElement('div');
    sec.className = 'in-dash-sec';
    sec.id = 'inDashSection';
    sec.innerHTML = `
      <div class="dash-sec-head">
        <div>
          <h2>بخش پنجم: راه‌های واقعی و کمیاب درآمدزایی از کریپتو</h2>
          <p>۱۰ استراتژی عملی (از میم‌کوین‌های Pump.fun و آربیتراژ Funding تا ربات گرید، P2P و فریلنسری دلاری USDT) + ۳ ابزار زنده!</p>
        </div>
        <span class="chip chip-amber">۱۰ مسیر + ۳ ابزار محاسبه</span>
      </div>
      <div class="in-banner" id="inDashBanner">
        <img class="in-banner-bg" src="https://images.unsplash.com/photo-1605792657660-596af9009e82?w=1000&q=75&auto=format&fit=crop" alt="" loading="lazy" onerror="this.remove()" />
        <div class="in-banner-scrim"></div>
        <div class="in-banner-content">
          <span class="chip" style="background:rgba(245,158,11,0.22);color:#fde68a;border:1px solid rgba(245,158,11,0.45)">
            <svg class="icon icon-sm"><use href="#i-coins"></use></svg>
            استراتژی‌های واقعی تریدرها و کارآفرینان کریپتو
          </span>
          <h3>از Trench Trading روی Pump.fun تا آربیتراژ خنثی و درآمد دلاری USDT</h3>
          <p>تمام راه‌ها و فوت‌وفن‌هایی که تریدرهای واقعی برای پول ساختن استفاده می‌کنند — با <strong>فیلتر ضدراگ میم‌کوین</strong>، <strong>ماشین‌حساب Funding Rate</strong>، <strong>شبیه‌ساز Moonbag</strong> و توضیحات کامل و صادقانه!</p>
          <div class="in-pills">
            <span class="in-pill">Pump.fun &amp; Memecoins</span>
            <span class="in-pill">Funding Arbitrage</span>
            <span class="in-pill">Spot Grid Bots</span>
            <span class="in-pill">USDT Freelancing</span>
          </div>
          <span class="btn btn-white btn-sm">باز کردن ۱۰ مسیر درآمدزایی<svg class="icon icon-sm"><use href="#i-arrow-left"></use></svg></span>
        </div>
        <div class="in-banner-visual">
          <div class="in-glass-card">
            <div class="in-glass-head"><span>INCOME MATRIX</span><span>10 PLAYBOOKS</span></div>
            <div class="in-glass-list">
              <div class="in-glass-row"><span>Pump.fun / Meme</span><span class="in-tag in-tag-hot">HIGH RISK</span></div>
              <div class="in-glass-row"><span>Funding Arbitrage</span><span class="in-tag in-tag-mid">DELTA-NEUTRAL</span></div>
              <div class="in-glass-row"><span>Spot Grid Bots</span><span class="in-tag in-tag-mid">RANGE INCOME</span></div>
              <div class="in-glass-row"><span>Freelance -&gt; USDT</span><span class="in-tag in-tag-low">ZERO RISK</span></div>
            </div>
          </div>
        </div>
      </div>
    `;
    anchor.parentNode.insertBefore(sec, anchor.nextSibling);
    document.getElementById('inDashBanner').addEventListener('click', () => {
      if (document.body.classList.contains('cp-locked') && typeof window.openUnlockModal === 'function') {
        return window.openUnlockModal('unlock', 'راه‌های درآمدزایی از کریپتو');
      }
      openIncomeHub();
    });
  }

  const sideHubsNav = document.getElementById('sideHubsNav');
  if (sideHubsNav && !document.getElementById('navHub-income')) {
    const sb = document.createElement('button');
    sb.className = 'side-item';
    sb.id = 'navHub-income';
    sb.innerHTML = `<span class="side-item-left"><svg class="icon icon-sm"><use href="#i-coins"></use></svg><span class="side-item-text">راه‌های درآمدزایی</span></span><span class="chip chip-amber" style="font-size:0.62rem;padding:2px 6px">۱۰</span>`;
    sb.addEventListener('click', () => {
      if (document.body.classList.contains('cp-locked') && typeof window.openUnlockModal === 'function') {
        return window.openUnlockModal('unlock', 'راه‌های درآمدزایی از کریپتو');
      }
      openIncomeHub();
    });
    sideHubsNav.appendChild(sb);
  }

  /* =====================================================================
     2. Build Dedicated Workspace (#viewIncomeHub)
  ===================================================================== */
  const contentPad = document.querySelector('.content-pad');
  const view = document.createElement('section');
  view.className = 'view';
  view.id = 'viewIncomeHub';

  view.innerHTML = `
    <div class="in-hero">
      <div>
        <span class="chip" style="background:rgba(245,158,11,0.22);color:#fde68a;border:1px solid rgba(245,158,11,0.45)">
          <svg class="icon icon-sm"><use href="#i-coins"></use></svg>
          بخش پنجم • ۱۰ استراتژی واقعی + ۳ ابزار زنده
        </span>
        <h1>راه‌های واقعی و کمیاب درآمدزایی از کریپتو</h1>
        <p>بدون وعده‌های دروغین و بدون آموزش کلاهبرداری — تمام مسیرهای پرریسک، غیرفعال، آربیتراژی و مهارتی که واقعاً در دنیای کریپتو پول می‌سازند، با راهنمای قدم‌به‌قدم!</p>
      </div>
      <div style="background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.2);border-radius:16px;padding:13px 18px;text-align:center">
        <div style="font-size:0.74rem;opacity:0.85">مسیرهای ذخیره‌شده</div>
        <div class="mono" style="font-size:1.55rem;font-weight:900;color:#fde68a" id="inSavedCnt">0 / 10</div>
      </div>
    </div>

    <div class="in-tabs">
      <button class="in-tab active" data-intab="list"><svg class="icon icon-sm"><use href="#i-book"></use></svg>۱۰ مسیر درآمدزایی</button>
      <button class="in-tab" data-intab="rugcheck"><svg class="icon icon-sm"><use href="#i-shield-alert"></use></svg>فیلتر میم‌کوین (Pump.fun)</button>
      <button class="in-tab" data-intab="funding"><svg class="icon icon-sm"><use href="#i-zap"></use></svg>ماشین‌حساب Funding Rate</button>
      <button class="in-tab" data-intab="moonbag"><svg class="icon icon-sm"><use href="#i-target"></use></svg>شبیه‌ساز Moonbag (2x)</button>
    </div>

    <!-- TAB 1: 10 Playbooks -->
    <div class="in-panel active" id="inPanel-list">
      <div class="in-filters" id="inFilters">
        <button class="in-fbtn active" data-inf="all">همه مسیرها (۱۰)</button>
        <button class="in-fbtn" data-inf="high">پرریسک و سریع (۳)</button>
        <button class="in-fbtn" data-inf="neutral">آربیتراژ خنثی (۱)</button>
        <button class="in-fbtn" data-inf="passive">درآمد غیرفعال (۲)</button>
        <button class="in-fbtn" data-inf="biz">کسب‌وکار و مهارت (۳)</button>
        <button class="in-fbtn" data-inf="saved">ذخیره‌شده‌ها</button>
      </div>
      <div class="in-grid" id="inGrid"></div>
    </div>

    <!-- TAB 2: Pump.fun / DEX Pre-Buy Safety Filter -->
    <div class="in-panel" id="inPanel-rugcheck">
      <div class="in-box">
        <h3 style="margin-bottom:6px">فیلتر ۷ مرحله‌ای قبل از خرید میم‌کوین (<span class="ltr mono">Pump.fun / DEX</span>)</h3>
        <p style="font-size:0.84rem;color:var(--text-secondary);margin-bottom:14px">قبل از زدن Buy حتی با $10، این موارد را در <code>rugcheck.xyz</code>، <code>dexscreener.com</code> و <code>bubblemaps.io</code> چک و تیک بزنید!</p>
        <div class="in-2col" style="align-items:start">
          <div id="inRugList"></div>
          <div class="in-box" style="text-align:center;background:var(--bg-subtle)">
            <div class="in-ring" id="inRugRing">۰</div>
            <h4 id="inRugTitle">امتیاز ایمنی توکن</h4>
            <p id="inRugDesc" style="font-size:0.84rem;color:var(--text-secondary)"></p>
          </div>
        </div>
      </div>
    </div>

    <!-- TAB 3: Delta-Neutral Funding Rate Calculator -->
    <div class="in-panel" id="inPanel-funding">
      <div class="in-box">
        <h3 style="margin-bottom:6px">ماشین‌حساب درآمد آربیتراژ <span class="ltr mono">Funding Rate (Delta-Neutral)</span></h3>
        <p style="font-size:0.84rem;color:var(--text-secondary);margin-bottom:14px">نصف سرمایه در <code>Spot Buy</code> و نصف سرمایه در <code>Futures 1x Short</code> — ببینید بدون نگرانی از جهت قیمت چقدر سود می‌گیرید!</p>
        <div class="in-3col">
          <div class="field"><label>کل سرمایه اختصاص‌یافته ($)</label><input id="inFundCap" type="number" class="input mono" value="1000" min="20" /></div>
          <div class="field"><label>میانگین Funding هر ۸ ساعت (%)</label><input id="inFundRate" type="number" step="0.005" class="input mono" value="0.04" /></div>
          <div class="field"><label>تعداد روز نگهداری</label><input id="inFundDays" type="number" class="input mono" value="30" min="1" /></div>
        </div>
        <div class="in-3col" id="inFundOut" style="margin-top:16px"></div>
        <div id="inFundWarn" style="margin-top:12px"></div>
      </div>
    </div>

    <!-- TAB 4: Moonbag 2x Risk-Free Exit Simulator -->
    <div class="in-panel" id="inPanel-moonbag">
      <div class="in-box">
        <h3 style="margin-bottom:6px">شبیه‌ساز استراتژی <span class="ltr mono">Moonbag</span> (درآوردن اصل پول در 2x!)</h3>
        <p style="font-size:0.84rem;color:var(--text-secondary);margin-bottom:14px">ببینید وقتی میم‌کوین دو برابر شد و اصل پولتان را بیرون کشیدید، حتی اگر بقیه صفر شود هیچ ضرری نمی‌کنید!</p>
        <div class="in-3col">
          <div class="field"><label>مبلغ خرید اولیه ($)</label><input id="inMbBuy" type="number" class="input mono" value="50" min="1" /></div>
          <div class="field"><label>درصد فروش در 2x (%)</label><input id="inMbSellPct" type="number" class="input mono" value="50" min="10" max="100" /></div>
          <div class="field"><label>اگر باقی‌مانده برسد به چند برابر؟ (X)</label><input id="inMbMult" type="number" class="input mono" value="10" min="0" /></div>
        </div>
        <div class="in-3col" id="inMbOut" style="margin-top:16px"></div>
      </div>
    </div>
  `;
  contentPad.appendChild(view);

  // Full Detail Modal
  const modalBg = document.createElement('div');
  modalBg.className = 'in-modal-bg';
  modalBg.innerHTML = `<div class="in-modal" id="inModalBody"></div>`;
  document.body.appendChild(modalBg);
  modalBg.addEventListener('click', e => { if (e.target === modalBg) modalBg.classList.remove('open'); });

  /* =====================================================================
     Render Playbook Cards & Modal
  ===================================================================== */
  let curFilter = 'all';

  function catLabel(c) {
    return c === 'high' ? ['پرریسک و سریع', 'chip-rose'] : c === 'neutral' ? ['آربیتراژ خنثی', 'chip-blue'] : c === 'passive' ? ['درآمد غیرفعال', 'chip-emerald'] : ['کسب‌وکار / مهارت', 'chip-amber'];
  }

  function renderGrid() {
    const list = STREAMS.filter(s => {
      if (curFilter === 'saved') return savedStreams.has(s.id);
      if (curFilter === 'all') return true;
      return s.cat === curFilter;
    });
    document.getElementById('inSavedCnt').textContent = `${savedStreams.size} / ${STREAMS.length}`;
    document.getElementById('inGrid').innerHTML = list.map(s => {
      const [cl, cc] = catLabel(s.cat);
      const rc = s.risk >= 4 ? 'on-high' : s.risk >= 2 ? 'on-mid' : 'on-low';
      const bars = [1,2,3,4,5].map(n => `<span class="in-rbar ${n <= s.risk ? rc : ''}"></span>`).join('');
      const isS = savedStreams.has(s.id);
      return `
        <div class="in-card ${isS ? 'saved' : ''}" data-inopen="${s.id}">
          <div class="in-card-top">
            <span class="chip ${cc}">${cl}</span>
            <div class="in-risk-bars" title="سطح ریسک">${bars}</div>
          </div>
          <div>
            <h3 style="font-size:0.98rem;font-weight:800;line-height:1.4">${s.title}</h3>
            <div class="mono" style="font-size:0.72rem;color:var(--text-muted);text-align:right;margin-top:2px">${s.en}</div>
          </div>
          <p style="font-size:0.82rem;color:var(--text-secondary);line-height:1.62;flex:1">${s.short}</p>
          <div class="in-meta-row">
            <div><span>سرمایه لازم</span><strong>${s.capital}</strong></div>
            <div><span>پتانسیل واقع‌بینانه</span><strong>${s.potential}</strong></div>
          </div>
        </div>
      `;
    }).join('') || '<div class="in-box" style="grid-column:1/-1;text-align:center;color:var(--text-muted)">موردی پیدا نشد.</div>';

    view.querySelectorAll('[data-inopen]').forEach(el => {
      el.addEventListener('click', () => {
        const s = STREAMS.find(x => x.id === el.dataset.inopen);
        if (s) openModal(s);
      });
    });
  }

  function openModal(s) {
    const [cl, cc] = catLabel(s.cat);
    const isS = savedStreams.has(s.id);
    document.getElementById('inModalBody').innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:14px">
        <div>
          <div style="display:flex;gap:7px;flex-wrap:wrap;margin-bottom:6px">
            <span class="chip ${cc}">${cl}</span>
            <span class="chip chip-muted">ریسک: ${_toFa(s.risk)} از ۵</span>
            <span class="chip chip-blue">سرمایه: ${s.capital}</span>
          </div>
          <h2 style="font-size:1.3rem;font-weight:900;line-height:1.38">${s.title}</h2>
          <div class="mono" style="font-size:0.78rem;color:var(--text-muted);text-align:right">${s.en}</div>
        </div>
        <button class="icon-btn" id="inCloseModal"><svg class="icon icon-sm"><use href="#i-x"></use></svg></button>
      </div>

      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px">
        <span style="font-size:0.76rem;color:var(--text-muted);font-weight:700">ابزارهای اصلی:</span>
        ${s.tools.map(t => `<span class="chip chip-muted mono" style="font-size:0.71rem">${t}</span>`).join('')}
      </div>

      <h4 style="font-size:0.94rem;font-weight:900;margin-bottom:8px">دستورالعمل کامل قدم‌به‌قدم:</h4>
      ${s.steps.map((st, i) => `<div class="in-step"><span class="in-snum">${_toFa(i + 1)}</span><div>${st}</div></div>`).join('')}

      <div class="callout" style="margin-top:14px"><svg class="icon" style="color:var(--blue)"><use href="#i-info"></use></svg><div><h4>مثال عددی واقعی</h4><p>${s.example}</p></div></div>
      <div class="callout rose" style="margin-top:10px"><svg class="icon" style="color:var(--rose)"><use href="#i-alert"></use></svg><div><h4>تله رایج که پول را می‌سوزاند</h4><p>${s.trap}</p></div></div>
      <div class="callout emerald" style="margin-top:10px"><svg class="icon" style="color:var(--emerald)"><use href="#i-sparkles"></use></svg><div><h4>راز حرفه‌ای‌ها</h4><p>${s.tip}</p></div></div>

      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:16px">
        <button class="btn ${isS ? 'btn-emerald' : 'btn-primary'} btn-sm" id="inSaveModalBtn">${isS ? 'ذخیره شده' : 'ذخیره در مسیرهای من'}</button>
      </div>
    `;
    modalBg.classList.add('open');
    document.getElementById('inCloseModal').addEventListener('click', () => modalBg.classList.remove('open'));
    document.getElementById('inSaveModalBtn').addEventListener('click', () => {
      if (savedStreams.has(s.id)) savedStreams.delete(s.id); else savedStreams.add(s.id);
      localStorage.setItem(IN_SAVED_KEY, JSON.stringify([...savedStreams]));
      openModal(s); renderGrid();
    });
  }
  renderGrid();

  /* =====================================================================
     TOOL 1: Pump.fun / DEX Pre-Buy Safety Filter
  ===================================================================== */
  const rugChecks = [
    ['rc1', 'Mint Authority لغو (Revoked) شده است (امکان چاپ توکن جدید نیست)', 20],
    ['rc2', 'Freeze Authority لغو شده است (امکان قفل کردن فروش نیست)', 20],
    ['rc3', 'نقدینگی استخر قفل یا سوزانده شده (LP Burned / Locked)', 15],
    ['rc4', 'سهم کیف پول سازنده (Dev Holdings) کمتر از ۵٪ است', 15],
    ['rc5', 'مجموع ۱۰ هولدر اول زیر ۲۵٪ تا ۳۰٪ عرضه است', 10],
    ['rc6', 'در Bubblemaps / Solscan کلاستر مشکوک یا Bundler ندارد', 10],
    ['rc7', 'حجم و تعداد خریداران واقعی/ارگانیک است (نه فقط چند ربات)', 10]
  ];
  const rugOn = new Set(['rc1', 'rc2']);
  function renderRug() {
    document.getElementById('inRugList').innerHTML = rugChecks.map(([id, lbl, w]) => `
      <div class="in-check-row ${rugOn.has(id) ? 'on' : ''}" data-inrc="${id}">
        <span>${lbl}</span><span class="mono">+${w}</span>
      </div>
    `).join('');
    view.querySelectorAll('[data-inrc]').forEach(el => el.addEventListener('click', () => {
      const id = el.dataset.inrc;
      if (rugOn.has(id)) rugOn.delete(id); else rugOn.add(id);
      renderRug();
    }));
    const s = rugChecks.reduce((acc, [id, , w]) => acc + (rugOn.has(id) ? w : 0), 0);
    const ring = document.getElementById('inRugRing');
    ring.textContent = _toFa(s);
    const col = s >= 80 ? 'var(--emerald)' : s >= 55 ? 'var(--amber)' : 'var(--rose)';
    ring.style.borderColor = col; ring.style.color = col;
    document.getElementById('inRugTitle').textContent = s >= 80 ? 'تمیزتر از میانگین (فقط با پول خرد!)' : s >= 55 ? 'ریسک بالا — مراقب دامپ باشید' : 'تله قطعی / ریسک شدید — نخرید!';
    document.getElementById('inRugDesc').textContent = 'حتی توکن ۱۰۰ امتیازی هم در بازار میم‌کوین می‌تواند ۵۰٪+ بریزد؛ همیشه حداکثر ۱٪ تا ۲٪ سرمایه بگذارید.';
  }
  renderRug();

  /* =====================================================================
     TOOL 2: Delta-Neutral Funding Rate Calculator
  ===================================================================== */
  function calcFund() {
    const cap = Math.max(10, parseFloat(document.getElementById('inFundCap').value) || 1000);
    const rate = (parseFloat(document.getElementById('inFundRate').value) || 0) / 100;
    const days = Math.max(1, parseInt(document.getElementById('inFundDays').value, 10) || 30);
    const shortSize = cap / 2;
    const daily = shortSize * rate * 3;
    const total = daily * days;
    const fees = (cap * 0.002); // approx open+close both legs
    const net = total - fees;
    const apr = ((daily * 365) / cap) * 100;
    const beDays = daily > 0 ? fees / daily : 0;

    document.getElementById('inFundOut').innerHTML = `
      <div class="in-stat"><div class="lbl">سود خالص در ${days} روز</div><div class="val" style="color:${net >= 0 ? 'var(--emerald)' : 'var(--rose)'}">${net >= 0 ? '+' : ''}$${net.toFixed(2)}</div></div>
      <div class="in-stat"><div class="lbl">نرخ موثر سالانه (APR)</div><div class="val" style="color:var(--blue)">${apr.toFixed(1)}%</div></div>
      <div class="in-stat"><div class="lbl">بازگشت هزینه کارمزد</div><div class="val" style="color:var(--amber)">${daily > 0 ? beDays.toFixed(1) + ' Days' : '—'}</div></div>
    `;
    document.getElementById('inFundWarn').innerHTML = rate <= 0
      ? '<div class="callout rose" style="margin:0"><svg class="icon" style="color:var(--rose)"><use href="#i-alert"></use></svg><div><h4>Funding منفی یا صفر!</h4><p>در نرخ منفی، پوزیشن Short باید به Long پول بدهد — زمان مناسبی برای این استراتژی نیست.</p></div></div>'
      : `<div class="callout emerald" style="margin:0"><svg class="icon" style="color:var(--emerald)"><use href="#i-info"></use></svg><div><h4>تقسیم سرمایه: $${shortSize.toFixed(0)} Spot + $${shortSize.toFixed(0)} Futures 1x Short</h4><p>هر روز حدود <strong>$${daily.toFixed(2)}</strong> دریافت می‌کنید (کارمزد تقریبی ورود و خروج هر دو سمت: ~$${fees.toFixed(2)}).</p></div></div>`;
  }
  ['inFundCap', 'inFundRate', 'inFundDays'].forEach(id => document.getElementById(id).addEventListener('input', calcFund));
  calcFund();

  /* =====================================================================
     TOOL 3: Moonbag 2x Risk-Free Exit Simulator
  ===================================================================== */
  function calcMb() {
    const buy = Math.max(1, parseFloat(document.getElementById('inMbBuy').value) || 50);
    const sellPct = Math.min(100, Math.max(10, parseFloat(document.getElementById('inMbSellPct').value) || 50));
    const mult = Math.max(0, parseFloat(document.getElementById('inMbMult').value) || 10);

    const cashedOut = (buy * 2) * (sellPct / 100);
    const bagValue = (buy * mult) * ((100 - sellPct) / 100);
    const total = cashedOut + bagValue;
    const riskFree = cashedOut >= buy;

    document.getElementById('inMbOut').innerHTML = `
      <div class="in-stat"><div class="lbl">نقدشده در نقطه 2x</div><div class="val" style="color:${riskFree ? 'var(--emerald)' : 'var(--amber)'}">$${cashedOut.toFixed(2)}</div></div>
      <div class="in-stat"><div class="lbl">ارزش Moonbag در ${mult}x</div><div class="val" style="color:var(--blue)">$${bagValue.toFixed(2)}</div></div>
      <div class="in-stat"><div class="lbl">مجموع کل (${riskFree ? 'ریسک صفر!' : 'هنوز ریسک دارد'})</div><div class="val" style="color:var(--emerald)">$${total.toFixed(2)}</div></div>
    `;
  }
  ['inMbBuy', 'inMbSellPct', 'inMbMult'].forEach(id => document.getElementById(id).addEventListener('input', calcMb));
  calcMb();

  /* =====================================================================
     Tabs, Filters & Hub Navigation
  ===================================================================== */
  view.querySelectorAll('[data-intab]').forEach(b => b.addEventListener('click', () => {
    view.querySelectorAll('[data-intab]').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    view.querySelectorAll('.in-panel').forEach(p => p.classList.remove('active'));
    document.getElementById('inPanel-' + b.dataset.intab).classList.add('active');
  }));
  view.querySelectorAll('[data-inf]').forEach(b => b.addEventListener('click', () => {
    view.querySelectorAll('[data-inf]').forEach(x => x.classList.remove('active'));
    b.classList.add('active'); curFilter = b.dataset.inf; renderGrid();
  }));

  function openIncomeHub() {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.querySelectorAll('.sidebar .side-item').forEach(b => b.classList.remove('active'));
    view.classList.add('active');
    document.getElementById('navHub-income')?.classList.add('active');
    const backBtn = document.getElementById('btnBackDashTop');
    if (backBtn) backBtn.style.display = 'inline-flex';
    const bc = document.getElementById('breadcrumbs');
    if (bc) {
      bc.innerHTML = `<button id="inCrumbHome">داشبورد</button><span>/</span><strong>راه‌های درآمدزایی از کریپتو</strong>`;
      document.getElementById('inCrumbHome').addEventListener('click', () => window.openDashboard());
    }
    if (typeof window.closeSidebar === 'function') window.closeSidebar();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  window.openIncomeHub = openIncomeHub;
})();