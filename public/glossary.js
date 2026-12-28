/* =====================================================================
   CryptoPro Academy — Crypto Dictionary & Quick Reference (glossary.js)
   - 72+ Essential A-Z Crypto Terms (English + simple Dari + Example)
   - Instant Search, A-Z Jump Bar, Category Filters & Bookmarks
   - Interactive Random Flashcard Mode (Flip to Reveal)
   - Verified Official Anti-Phishing Links Vault
   - 1-Minute Emergency Security First-Aid Cards
   Zero emojis — crisp inline vector SVG icons only.
===================================================================== */
(function () {
  'use strict';

  const GL_STORE = 'crypto_v2_glossary_saved';
  const _toFa = v => (typeof window.toFa === 'function' ? window.toFa(v) : String(v).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]));
  const _toast = msg => (typeof window.toast === 'function' ? window.toast(msg) : console.log(msg));

  let saved = new Set(JSON.parse(localStorage.getItem(GL_STORE) || '[]'));

  // Scoped CSS (Light & Dark mode seamless)
  const style = document.createElement('style');
  style.textContent = `
    .gl-hero {
      background: linear-gradient(125deg, #0f172a 0%, #0e7490 56%, #1d4ed8 100%);
      border-radius: var(--radius-xl); padding: 26px 30px; color: #fff;
      display: flex; align-items: center; justify-content: space-between; gap: 18px; flex-wrap: wrap;
      margin-bottom: 18px; box-shadow: var(--shadow-md);
    }
    .gl-hero h1 { font-size: clamp(1.36rem, 2.4vw, 1.92rem); font-weight: 900; margin: 8px 0 6px; }
    .gl-hero p { color: rgba(255,255,255,0.88); font-size: 0.91rem; max-width: 650px; }

    .gl-tabs { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 16px; }
    .gl-tab {
      display: inline-flex; align-items: center; gap: 7px; padding: 10px 15px; border-radius: 12px;
      border: 1px solid var(--border); background: var(--bg-surface); color: var(--text-secondary);
      font-family: inherit; font-size: 0.84rem; font-weight: 700; cursor: pointer; transition: all 0.16s ease;
    }
    .gl-tab:hover { border-color: var(--border-strong); color: var(--text-primary); }
    .gl-tab.active { background: var(--cyan); color: #fff; border-color: var(--cyan); box-shadow: 0 6px 16px -6px rgba(8,145,178,0.45); }

    .gl-panel { display: none; }
    .gl-panel.active { display: block; animation: viewFade 0.24s ease; }

    .gl-toolbar {
      background: var(--bg-surface); border: 1px solid var(--border); border-radius: var(--radius-lg);
      padding: 16px; margin-bottom: 16px; display: flex; flex-direction: column; gap: 11px;
    }
    .gl-filters { display: flex; gap: 6px; flex-wrap: wrap; }
    .gl-fbtn {
      padding: 5px 12px; border-radius: 999px; border: 1px solid var(--border);
      background: var(--bg-subtle); color: var(--text-secondary);
      font-family: inherit; font-size: 0.77rem; font-weight: 700; cursor: pointer; transition: all 0.15s ease;
    }
    .gl-fbtn.active { background: var(--cyan-soft); border-color: var(--cyan); color: var(--cyan); }

    .gl-az { display: flex; gap: 4px; flex-wrap: wrap; direction: ltr; }
    .gl-az-btn {
      min-width: 28px; height: 28px; border-radius: 7px; border: 1px solid var(--border);
      background: var(--bg-subtle); color: var(--text-secondary);
      font-family: var(--font-mono); font-size: 0.74rem; font-weight: 800; cursor: pointer;
    }
    .gl-az-btn:hover { border-color: var(--cyan); color: var(--cyan); }
    .gl-az-btn.active { background: var(--cyan); border-color: var(--cyan); color: #fff; }

    .gl-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 13px; }
    .gl-card {
      background: var(--bg-surface); border: 1px solid var(--border); border-radius: 16px;
      padding: 16px; display: flex; flex-direction: column; gap: 8px;
      box-shadow: var(--shadow-xs); transition: transform 0.18s ease, border-color 0.18s ease;
    }
    .gl-card:hover { transform: translateY(-2px); border-color: var(--border-strong); }
    .gl-card.saved { border-color: var(--cyan); }
    .gl-term-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; }
    .gl-en { font-family: var(--font-mono); font-size: 0.96rem; font-weight: 900; color: var(--blue); direction: ltr; text-align: left; }
    .gl-fa { font-size: 0.88rem; font-weight: 800; color: var(--text-primary); margin-top: 1px; }
    .gl-def { font-size: 0.83rem; color: var(--text-secondary); line-height: 1.65; }
    .gl-ex {
      font-size: 0.78rem; color: var(--text-secondary); background: var(--bg-subtle);
      border-right: 3px solid var(--cyan); padding: 8px 10px; border-radius: 7px; margin-top: auto;
    }
    .gl-actions { display: flex; justify-content: space-between; align-items: center; gap: 6px; padding-top: 8px; border-top: 1px dashed var(--border); }

    /* Flashcard */
    .gl-flash {
      max-width: 620px; margin: 0 auto; background: var(--bg-surface); border: 2px solid var(--cyan);
      border-radius: 24px; padding: 34px 28px; text-align: center; box-shadow: var(--shadow-md);
      cursor: pointer; transition: transform 0.18s ease;
    }
    .gl-flash:hover { transform: translateY(-3px); }
    .gl-flash-en { font-family: var(--font-mono); font-size: 1.85rem; font-weight: 900; color: var(--blue); direction: ltr; margin: 12px 0; }
    .gl-flash-back {
      margin-top: 18px; padding-top: 18px; border-top: 1px dashed var(--border-strong);
      animation: viewFade 0.22s ease;
    }

    /* Official Links & First Aid */
    .gl-2col { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
    .gl-link-group { background: var(--bg-surface); border: 1px solid var(--border); border-radius: 18px; padding: 18px; box-shadow: var(--shadow-xs); }
    .gl-link-group h3 { font-size: 0.96rem; font-weight: 800; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }
    .gl-link-row {
      display: flex; justify-content: space-between; align-items: center; gap: 10px;
      padding: 9px 11px; border-radius: 10px; background: var(--bg-subtle); border: 1px solid var(--border);
      margin-bottom: 7px; text-decoration: none; color: var(--text-primary); transition: border-color 0.15s ease;
    }
    .gl-link-row:hover { border-color: var(--emerald); }
    .gl-aid-card {
      background: var(--bg-surface); border: 1px solid var(--border); border-right: 4px solid var(--rose);
      border-radius: 16px; padding: 18px; box-shadow: var(--shadow-xs);
    }
    .gl-aid-card h4 { font-size: 0.95rem; font-weight: 800; margin-bottom: 6px; color: var(--rose); }
    .gl-aid-card ol { padding-right: 18px; font-size: 0.84rem; color: var(--text-secondary); line-height: 1.72; }

    @media (max-width: 780px) { .gl-2col, .gl-grid { grid-template-columns: 1fr; } }
  `;
  document.head.appendChild(style);

  /* =====================================================================
     72+ ESSENTIAL CRYPTO TERMS DATABASE (A-Z)
     [English, Dari Title, Category, Simple Definition, Example]
  ===================================================================== */
  const CAT_LABELS = {
    basics: 'مبانی',
    security: 'امنیت',
    network: 'شبکه و انتقال',
    trading: 'صرافی و ترید',
    ta: 'تحلیل تکنیکال',
    onchain: 'آن‌چین',
    defi: 'دیفای',
    airdrop: 'ایردراپ و تحقیق'
  };

  const TERMS = [
    ['Address Poisoning', 'مسموم‌سازی آدرس', 'security', 'تله‌ای که هکر آدرسی مشابه اول و آخر آدرس دوستتان می‌سازد تا در تاریخچه شما بنشیند.', 'همیشه علاوه بر اول و آخر، ۴ حرف وسط آدرس را هم چک کنید.'],
    ['Airdrop', 'ایردراپ', 'airdrop', 'توزیع رایگان توکن یک پروژه جدید بین کاربران واقعی و اولیه‌اش.', 'کسانی که از شبکه‌های جدید زودتر استفاده کردند پاداش گرفتند.'],
    ['Altcoin', 'آلت‌کوین', 'basics', 'هر ارز دیجیتالی غیر از بیت‌کوین (مثل ETH, SOL, BNB).', 'در سبد متعادل معمولاً بخش اصلی BTC و بخش کوچک‌تر آلت‌کوین است.'],
    ['AMM', 'بازارساز خودکار', 'defi', 'سیستم صرافی غیرمتمرکز که با فرمول و استخر نقدینگی به جای دفتر سفارشات کار می‌کند.', 'Uniswap و Jupiter بر پایه AMM هستند.'],
    ['Anti-Phishing Code', 'کد ضد‌فیشینگ', 'security', 'کلمه محرمانه‌ای در تنظیمات صرافی که داخل تمام ایمیل‌های واقعی نمایش داده می‌شود.', 'هر ایمیلی از بایننس که این کد را نداشت جعلی است.'],
    ['APR', 'نرخ سود ساده سالانه', 'defi', 'درصد سود سالانه بدون محاسبه سود روی سود (مرکب).', 'سپرده‌گذاری ۱۰٪ APR روی $100 بعد از یک سال دقیقاً $10 سود می‌دهد.'],
    ['APY', 'نرخ سود مرکب سالانه', 'defi', 'درصد سود سالانه با احتساب سرمایه‌گذاری مجدد سود در طول سال.', 'APY معمولاً کمی بالاتر از APR نشان داده می‌شود.'],
    ['ATH (All-Time High)', 'بالاترین قیمت تاریخی', 'trading', 'بیشترین قیمتی که یک ارز از روز تولدش تا به حال دیده است.', 'خرید عجولانه دقیقاً روی ATH اغلب پرریسک است.'],
    ['Bear Market', 'بازار نزولی', 'basics', 'دوره‌ای طولانی که قیمت‌ها عمدتاً رو به پایین و جو بازار ترسناک است.', 'بهترین زمان برای یادگیری و DCA آرام روی بیت‌کوین.'],
    ['Bid / Ask', 'پیشنهاد خرید / فروش', 'trading', 'Bid بالاترین قیمت خریداران است؛ Ask پایین‌ترین قیمت فروشندگان.', 'فاصله بین Bid و Ask را Spread می‌گویند.'],
    ['Blockchain', 'بلاکچین', 'basics', 'دفتر کل دیجیتال عمومی و غیرقابل تغییر که روی هزاران کمپیوتر ذخیره است.', 'هر بلاک با Hash به بلاک قبلی زنجیر می‌شود.'],
    ['BOS (Break of Structure)', 'شکست ساختار', 'ta', 'شکسته شدن سقف قبلی در روند صعودی یا کف قبلی در روند نزولی (تایید ادامه روند).', 'وقتی HH قبلی با بدنه شکسته شود یعنی BOS صعودی.'],
    ['Breakout / Fakeout', 'شکست واقعی / جعلی', 'ta', 'Breakout عبور قدرتمند با حجم از مقاومت است؛ Fakeout برگشت سریع بعد از سایه!', 'همیشه منتظر بسته شدن بدنه کندل بمانید.'],
    ['Bridge', 'پل بلاکچینی', 'network', 'ابزار انتقال توکن بین دو شبکه مختلف (مثلاً از Ethereum به Arbitrum).', 'به خاطر ریسک هک، فقط از پل‌های معتبر استفاده کنید.'],
    ['BTC Dominance (BTC.D)', 'سلطه بیت‌کوین', 'ta', 'درصد سهم بیت‌کوین از کل ارزش بازار ارزهای دیجیتال.', 'کاهش BTC.D همراه با ثبات بیت‌کوین معمولاً به آلت‌کوین‌ها جان می‌دهد.'],
    ['Bull Market', 'بازار صعودی', 'basics', 'دوره‌ای که قیمت‌ها عمدتاً بالا می‌روند و تقاضا و خوش‌بینی بالاست.', 'در اوج طمع بازار صعودی، سیو سود پله‌ای را فراموش نکنید.'],
    ['Burner Wallet', 'کیف پول خط مقدم', 'security', 'کیف پول جدا با مبلغ خیلی کم ($10-$50) فقط برای تست سایت‌ها و ایردراپ‌ها.', 'هیچ وقت گاوصندوق اصلی را به لینک‌های جدید وصل نکنید.'],
    ['CEX', 'صرافی متمرکز', 'trading', 'صرافی تحت مدیریت یک شرکت با حساب کاربری و احراز هویت (مثل Binance).', 'مناسب P2P و معامله، نه نگهداری دائمی کل پس‌انداز.'],
    ['CHoCH', 'تغییر شخصیت بازار', 'ta', 'اولین شکست خلاف روند قبلی که هشدار برگشت جهت بازار را می‌دهد.', 'در روند نزولی، شکست آخرین سقف پایین‌تر (LH) اولین CHoCH است.'],
    ['Circulating Supply', 'عرضه در گردش', 'basics', 'تعداد توکن‌هایی که هم‌اکنون در بازار آزاد و قابل خریدوفروش هستند.', 'برای محاسبه Market Cap همیشه از همین عدد استفاده می‌شود.'],
    ['Cliff / Vesting Unlock', 'آزادسازی توکن قفل‌شده', 'airdrop', 'باز شدن ناگهانی یا تدریجی سهم تیم و سرمایه‌گذاران اولیه (VC).', 'قبل از خرید آلت‌کوین، تاریخ Unlock بعدی را در tokenomist.ai ببینید.'],
    ['Cold Wallet', 'کیف پول سرد', 'security', 'کیف پولی که کلید خصوصی‌اش آفلاین و دور از اینترنت نگهداری می‌شود (مثل Trezor).', 'بهترین امنیت برای پس‌انداز بلندمدت.'],
    ['Confirmations', 'تأییدهای بلاک', 'network', 'تعداد بلاک‌هایی که پس از ثبت تراکنش شما ساخته شده‌اند.', 'صرافی‌ها برای اطمینان از قطعی شدن، مثلاً ۲ تایید BTC می‌خواهند.'],
    ['Consolidation / Range', 'بازار رنج / خنثی', 'ta', 'نوسان قیمت بین یک سقف و کف مشخص بدون روند واضح.', 'وسط رنج معامله نکنید؛ صبر کنید یا روی مرزها کار کنید.'],
    ['Contract Address', 'آدرس قرارداد هوشمند', 'network', 'کد یکتای توکن روی بلاکچین برای تشخیص نسخه اصلی از جعلی.', 'همیشه برای جلوگیری از USDT-Flash، قرارداد رسمی Tether را چک کنید.'],
    ['Custodial / Non-Custodial', 'امانی / غیرامانی', 'security', 'در امانی کلید دست صرافی است؛ در غیرامانی کلید ۱۰۰٪ دست خودتان است.', 'Not your keys, not your coins!'],
    ['DCA', 'میانگین کم کردن پله‌ای', 'trading', 'خرید مبلغ ثابت در بازه‌های منظم (یا پله‌های قیمت) برای کاهش ریسک زمان‌بندی.', 'خرید ماهانه BTC بدون استرس نوسان روزانه.'],
    ['DeFi', 'امور مالی غیرمتمرکز', 'defi', 'خدمات بانکی (تبدیل، وام، سود) روی قرارداد هوشمند بدون بانک مرکزی.', 'Uniswap و Aave معروف‌ترین مثال‌های دیفای هستند.'],
    ['Depeg', 'از دست دادن برابری', 'defi', 'زمانی که یک استیبل‌کوین از قیمت $1.00 فاصله می‌گیرد (مثلاً سقوط به $0.85).', 'علت اصلی سقوط Terra/UST در سال ۲۰۲۲.'],
    ['DEX', 'صرافی غیرمتمرکز', 'defi', 'صرافی بدون ثبت‌نام که مستقیم از کیف پول شخصی به آن وصل می‌شوید.', 'مثل Uniswap، PancakeSwap و Jupiter.'],
    ['Divergence', 'واگرایی', 'ta', 'مخالف بودن جهت حرکت قیمت با اندیکاتوری مثل RSI.', 'کف پایین‌تر قیمت + کف بالاتر RSI = واگرایی صعودی!'],
    ['Drawdown', 'افت سرمایه از اوج', 'trading', 'میزان درصدی کاهش موجودی حساب از بالاترین قله قبلی‌اش.', 'ضرر ۵۰٪ نیازمند +۱۰۰٪ سود برای جبران است!'],
    ['DYOR', 'تحقیق شخصی مستقل', 'airdrop', 'Do Your Own Research — بررسی کامل محصول، تیم، توکنومیکس و ریسک قبل از خرید.', 'فقط به خاطر تبلیغ تلگرامی هرگز خرید نکنید.'],
    ['EMA', 'میانگین متحرک نمایی', 'ta', 'خطی روی چارت که وزن بیشتری به قیمت‌های جدیدتر می‌دهد.', 'EMA 50 و 200 برای تشخیص روند کلان بسیار کاربرد دارند.'],
    ['Engulfing Candle', 'کندل پوشا', 'ta', 'الگوی دوتایی که کندل دوم تمام بدنه کندل اول را در جهت مخالف می‌بلعد.', 'پوشای صعودی روی حمایت یکی از قوی‌ترین سیگنال‌های برگشت است.'],
    ['Escrow', 'سیستم گرو / امانت‌داری', 'trading', 'نگهداری موقت ارز فروشنده توسط صرافی در معامله P2P تا تایید پرداخت.', 'هرگز بیرون از اسکرو در تلگرام معامله نکنید!'],
    ['Exchange Inflow / Outflow', 'ورود / خروج صرافی', 'onchain', 'حجم ارز وارد یا خارج شده از صرافی‌ها روی بلاکچین.', 'خروج مداوم BTC از صرافی معمولاً نشانه انباشت است.'],
    ['FDV', 'ارزش کاملاً رقیق‌شده', 'airdrop', 'ارزش پروژه در صورتی که تمام ۱۰۰٪ توکن‌های آینده هم آزاد شوند.', 'FDV خیلی بزرگ‌تر از Market Cap = هشدار تورم آینده!'],
    ['Fear & Greed Index', 'شاخص ترس و طمع', 'onchain', 'عدد ۰ تا ۱۰۰ برای سنجش احساسات کل بازار (۰ ترس شدید، ۱۰۰ طمع شدید).', 'در Extreme Greed حریص نشوید و سیو سود کنید.'],
    ['FOMO', 'ترس از جا ماندن', 'trading', 'خرید عجولانه و احساسی پس از اینکه یک ارز شدیداً سبز شده است.', 'بیشترین خریدهای قله بازار ناشی از FOMO هستند.'],
    ['FUD', 'ترس، شک و تردید', 'basics', 'اخبار یا شایعات منفی که باعث وحشت و فروش عجولانه کاربران می‌شود.', 'قبل از فروش از ترس، صحت خبر را از ۲ منبع معتبر چک کنید.'],
    ['Funding Rate', 'نرخ تأمین مالی فیوچرز', 'onchain', 'پرداختی دوره‌ای (هر ۸ ساعت) بین Long و Short برای هم‌قیمت ماندن قرارداد.', 'مثبت شدید = هشدار هجوم Long و خطر Long Squeeze.'],
    ['FVG (Fair Value Gap)', 'شکاف ارزش منصفانه', 'ta', 'فضای خالی بین ۳ کندل در یک حرکت انفجاری که قیمت اغلب آن را پر می‌کند.', 'یکی از نواحی مهم در تحلیل SMC.'],
    ['Gas Fee', 'کارمزد پردازش شبکه', 'network', 'هزینه‌ای که با کوین اصلی شبکه (ETH/TRX/BNB/SOL) برای ثبت تراکنش می‌دهید.', 'در ساعات خلوت گس‌فی اتریوم ارزان‌تر می‌شود.'],
    ['Hash / TXID', 'کد رهگیری تراکنش', 'network', 'اثر انگشت یکتای تراکنش در بلاکچین که تنها رسید غیرقابل جعل پرداخت است.', 'در معاملات P2P فقط TXID را در اکسپلورر قبول کنید.'],
    ['Health Factor', 'ضریب سلامت وام', 'defi', 'عدد نشان‌دهنده امنیت وثیقه در پلتفرم وام‌دهی دیفای (مثل Aave).', 'اگر به زیر 1.0 برسد وثیقه شما لیکویید می‌شود!'],
    ['Honeypot', 'تله توکن غیرقابل فروش', 'security', 'توکن کلاهبرداری که می‌توانید بخرید ولی کد اجازه فروش به شما نمی‌دهد!', 'قبل از خرید توکن کوچک روی DEX آن را با GoPlus چک کنید.'],
    ['Hot Wallet', 'کیف پول گرم', 'security', 'کیف پول متصل به اینترنت روی گوشی یا مرورگر (مثل Trust Wallet و Rabby).', 'مناسب مبالغ روزمره، نه کل پس‌انداز زندگی.'],
    ['Impermanent Loss (IL)', 'ضرر ناپایدار', 'defi', 'اختلاف بین ارزش سرمایه در استخر نقدینگی در برابر نگهداری ساده (HODL).', 'هرچه قیمت دو ارز استخر نسبت به هم بیشتر عوض شود، IL بیشتر است.'],
    ['Layer 1 / Layer 2', 'لایه ۱ و لایه ۲', 'network', 'L1 شبکه اصلی (Bitcoin/Ethereum)؛ L2 شبکه سریع و ارزان روی آن (Arbitrum/Base).', 'برای کارمزد کم روی شبکه‌های EVM از L2 استفاده کنید.'],
    ['Leverage', 'اهرم معاملاتی', 'trading', 'قرض گرفتن سرمایه بیشتر از صرافی (مثلاً 5x یا 20x) برای بزرگ کردن معامله.', 'هم سود و هم ضرر را چند برابر می‌کند — خطر لیکوییدیشن!'],
    ['Limit Order', 'سفارش محدود (قیمت دلخواه)', 'trading', 'قرار دادن سفارش در قیمت مشخص داخل Order Book تا وقتی بازار به آنجا برسد.', 'کارمزد Maker کمتری نسبت به Market دارد!'],
    ['Liquidation', 'لیکویید شدن', 'trading', 'بسته شدن اجباری پوزیشن اهرم‌دار و سوختن مارجین وقتی ضرر به آستانه می‌رسد.', 'همیشه Stop-Loss را خیلی قبل از Liq Price بگذارید.'],
    ['Liquidity Sweep', 'شکار نقدینگی', 'ta', 'رفتن سریع قیمت بالای سقف یا زیر کف برای زدن استاپ‌ها و سپس برگشت اصلی.', 'نشانه کلاسیک قبل از چرخش CHoCH.'],
    ['Maker / Taker', 'سفارش‌گذار / سفارش‌گیر', 'trading', 'Maker نقدینگی اضافه می‌کند (Limit)؛ Taker آن را فوری می‌برد (Market).', 'Maker معمولاً کارمزد ارزان‌تری می‌پردازد.'],
    ['Market Cap', 'ارزش بازار', 'basics', 'قیمت فعلی × تعداد عرضه در گردش (معیار واقعی بزرگی یک پروژه).', 'قیمت $0.0001 بدون دیدن Market Cap هیچ معنایی ندارد.'],
    ['Memo / Destination Tag', 'کد شناسایی واریز صرافی', 'network', 'کد عددی اضافه برای تفکیک واریزی کاربران روی شبکه‌هایی مثل TON، XRP و XLM.', 'فراموش کردنش باعث معطل شدن پول در صرافی می‌شود!'],
    ['MVRV Z-Score', 'شاخص ارزش بازار به واقعی', 'onchain', 'مقایسه قیمت فعلی بیت‌کوین با میانگین هزینه خرید کل شبکه.', 'نزدیک صفر = فرصت تاریخی؛ بسیار بالا = حباب سقف.'],
    ['Open Interest (OI)', 'ارزش قراردادهای باز', 'onchain', 'کل پول قفل‌شده در پوزیشن‌های فعال فیوچرز (Long + Short).', 'OI خیلی بالا همراه با Funding داغ = خطر نوسان انفجاری!'],
    ['Order Block (OB)', 'اوردر بلاک', 'ta', 'آخرین کندل مخالف پیش از یک حرکت پرقدرت که ساختار را می‌شکند.', 'ناحیه برگشت و ورود محبوب در سبک SMC.'],
    ['P2P Trading', 'معامله فرد به فرد', 'trading', 'خرید و فروش مستقیم ارز بین دو کاربر تحت ضمانت Escrow صرافی.', 'فقط با حساب بانکی هم‌نام معامله کنید!'],
    ['Passphrase (25th Word)', 'کلمه ۲۵ام مخفی', 'security', 'یک رمز دلخواه اضافه روی Seed Phrase که کیف پول کاملاً مخفی/طعمه می‌سازد.', 'اگر کاغذ ۲۴ کلمه دزدیده شود، کیف پول واقعی مخفی می‌ماند.'],
    ['Permit / Token Approval', 'مجوز برداشت توکن', 'security', 'اجازه‌ای که به قرارداد هوشمند می‌دهید تا توکن شما را جابه‌جا کند.', 'مجوزهای نامحدود خطرناک را در revoke.cash باطل کنید!'],
    ['Private Key', 'کلید خصوصی', 'security', 'کد محرمانه کنترل‌کننده کامل دارایی کیف پول — هرگز با کسی شریک نشوید.', 'افشای آن مساوی است با از دست رفتن تمام پول.'],
    ['Revoke', 'ابطال مجوز قرارداد', 'security', 'قطع کردن دسترسی سایت‌ها و قراردادهای قدیمی به توکن‌های کیف پولتان.', 'ابزار رسمی: revoke.cash (برای EVM) و tronscan.org (برای ترون).'],
    ['Risk : Reward (R:R)', 'نسبت ریسک به سود', 'trading', 'مقایسه میزان سود هدف با حداکثر ضرر احتمالی در یک معامله.', 'مثلاً 1:2 یعنی حاضرید $10 ریسک کنید تا $20 بگیرید.'],
    ['Rug Pull', 'کلاهبرداری کشیدن فرش', 'security', 'تخلیه ناگهانی نقدینگی یا فروش تمام توکن‌ها توسط تیم و فرار با پول مردم.', 'همیشه قبل از خرید توکن جدید Bubblemaps و LP Lock را چک کنید.'],
    ['Seed Phrase', 'عبارت بازیابی ۱۲/۲۴ کلمه', 'security', 'نسخه خوانای کلید خصوصی که تنها راه بازیابی کیف پول است.', 'فقط روی کاغذ یا فلز آفلاین — هرگز اسکرین‌شات یا تلگرام!'],
    ['Slippage', 'لغزش قیمت', 'defi', 'حداکثر درصد اختلاف قیمت مجاز هنگام سواپ روی صرافی غیرمتمرکز.', 'روی ارزهای بزرگ زیر ۰.۵٪ بگذارید تا شکار ربات‌های MEV نشوید.'],
    ['Smart Money', 'پول هوشمند', 'onchain', 'کیف پول‌ها و نهادهایی که به‌صورت مداوم و زودهنگام سود واقعی می‌سازند.', 'در Arkham می‌توانید رفتارشان را بدون کپی کورکورانه رصد کنید.'],
    ['Stablecoin', 'استیبل‌کوین (دالر دیجیتال)', 'basics', 'ارز دیجیتالی که ارزشش به دالر آمریکا متصل است (مثل USDT, USDC, DAI).', 'مناسب حفظ ارزش در برابر تورم و انتقال بین‌المللی.'],
    ['Stop-Loss (SL)', 'حد ضرر خودکار', 'trading', 'سفارش خودکاری که برای جلوگیری از ضرر بزرگ، معامله را می‌بندد.', 'قانون طلایی: هیچ معامله فعالی نباید بدون SL باشد.'],
    ['Sybil Attack', 'رفتار رباتی چندکیف‌پولی', 'airdrop', 'ساخت ده‌ها کیف پول کپی‌شده برای تقلب در ایردراپ که باعث حذف می‌شود.', 'کیف پول واقعی با تعامل طبیعی بسازید.'],
    ['TVL', 'ارزش کل قفل‌شده', 'defi', 'مجموع سرمایه‌ای که کاربران داخل یک پروتکل دیفای سپرده‌گذاری کرده‌اند.', 'شاخص اصلی اعتماد و نقدینگی در DeFiLlama.'],
    ['Watch-Only Wallet', 'کیف پول دیده‌بانی', 'security', 'وارد کردن فقط آدرس عمومی جهت دیدن موجودی بدون داشتن کلید خصوصی.', 'حتی با هک شدن گوشی، هیچ برداشتی ممکن نیست!']
  ];

  /* =====================================================================
     Create View HTML
  ===================================================================== */
  const contentPad = document.querySelector('.content-pad');
  const view = document.createElement('section');
  view.className = 'view';
  view.id = 'viewGlossaryHub';

  view.innerHTML = `
    <div class="gl-hero">
      <div>
        <span class="chip" style="background:rgba(255,255,255,0.16);color:#fff;border:1px solid rgba(255,255,255,0.28)">
          <svg class="icon icon-sm"><use href="#i-globe"></use></svg>
          مرجع سریع A تا Z • ${_toFa(TERMS.length)} اصطلاح کلیدی
        </span>
        <h1>دیکشنری و مرجع سریع کریپتو</h1>
        <p>معنی ساده و دقیق تمام کلمات انگلیسی صرافی‌ها و چارت‌ها همراه با مثال کاربردی، حالت فلش‌کارت تمرینی، بانک لینک‌های ۱۰۰٪ رسمی ضد‌فیشینگ و کارت کمک‌های اولیه امنیتی!</p>
      </div>
      <div style="background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.22);border-radius:16px;padding:13px 18px;text-align:center">
        <div style="font-size:0.74rem;opacity:0.85">اصطلاحات ذخیره‌شده</div>
        <div class="mono" style="font-size:1.6rem;font-weight:900" id="glSavedCnt">0</div>
      </div>
    </div>

    <div class="gl-tabs">
      <button class="gl-tab active" data-gltab="dict"><svg class="icon icon-sm"><use href="#i-book"></use></svg>فرهنگ لغت A–Z</button>
      <button class="gl-tab" data-gltab="flash"><svg class="icon icon-sm"><use href="#i-sparkles"></use></svg>فلش‌کارت مرور سریع</button>
      <button class="gl-tab" data-gltab="links"><svg class="icon icon-sm"><use href="#i-shield"></use></svg>لینک‌های رسمی ضدفیشینگ</button>
      <button class="gl-tab" data-gltab="aid"><svg class="icon icon-sm"><use href="#i-shield-alert"></use></svg>کمک‌های اولیه امنیتی</button>
    </div>

    <!-- TAB 1: A-Z Searchable Glossary -->
    <div class="gl-panel active" id="glPanel-dict">
      <div class="gl-toolbar">
        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;justify-content:space-between">
          <input id="glSearch" class="input" style="max-width:380px" placeholder="جستجو به انگلیسی یا دری (مثلاً: Funding، لیکویید، Seed، FVG)..." />
          <span class="chip chip-cyan" id="glCount">${_toFa(TERMS.length)} اصطلاح</span>
        </div>
        <div class="gl-filters" id="glCatFilters">
          <button class="gl-fbtn active" data-glc="all">همه</button>
          ${Object.entries(CAT_LABELS).map(([k, lbl]) => `<button class="gl-fbtn" data-glc="${k}">${lbl}</button>`).join('')}
          <button class="gl-fbtn" data-glc="saved">ذخیره‌شده‌ها</button>
        </div>
        <div class="gl-az" id="glAzBar"></div>
      </div>
      <div class="gl-grid" id="glGrid"></div>
    </div>

    <!-- TAB 2: Interactive Flashcard Mode -->
    <div class="gl-panel" id="glPanel-flash">
      <div style="text-align:center;margin-bottom:14px;font-size:0.86rem;color:var(--text-muted)">
        برای دیدن معنی و مثال دری، روی کارت کلیک کنید!
      </div>
      <div class="gl-flash" id="glFlashCard"></div>
      <div style="display:flex;justify-content:center;gap:10px;margin-top:16px;flex-wrap:wrap">
        <button class="btn btn-secondary btn-sm" id="glFlashFlip">نمایش / پنهان کردن معنی</button>
        <button class="btn btn-primary btn-sm" id="glFlashNext">اصطلاح تصادفی بعدی<svg class="icon icon-sm"><use href="#i-arrow-left"></use></svg></button>
      </div>
    </div>

    <!-- TAB 3: Verified Official Links Vault -->
    <div class="gl-panel" id="glPanel-links">
      <div class="callout amber" style="margin:0 0 16px">
        <svg class="icon" style="color:var(--amber)"><use href="#i-alert"></use></svg>
        <div><h4>چرا این لیست بسیار مهم است؟</h4><p>هکرها با تبلیغات Google Ads سایت‌های جعلی با آدرس شبیه واقعی می‌سازند. همیشه از همین لینک‌های مستقیم وارد شوید و در مرورگر خود بوکمارک کنید!</p></div>
      </div>
      <div class="gl-2col" id="glLinksGrid"></div>
    </div>

    <!-- TAB 4: 1-Minute Emergency Security First Aid -->
    <div class="gl-panel" id="glPanel-aid">
      <div class="gl-2col" id="glAidGrid"></div>
    </div>
  `;
  contentPad.appendChild(view);

  /* =====================================================================
     Render A-Z Bar & Glossary Cards
  ===================================================================== */
  let curCat = 'all', curLetter = 'ALL', curSearch = '';

  const letters = ['ALL', ...new Set(TERMS.map(t => t[0][0].toUpperCase()))].sort((a, b) => a === 'ALL' ? -1 : b === 'ALL' ? 1 : a.localeCompare(b));
  document.getElementById('glAzBar').innerHTML = letters.map(l => `<button class="gl-az-btn ${l === 'ALL' ? 'active' : ''}" data-gll="${l}">${l === 'ALL' ? '*' : l}</button>`).join('');
  view.querySelectorAll('[data-gll]').forEach(b => b.addEventListener('click', () => {
    view.querySelectorAll('[data-gll]').forEach(x => x.classList.remove('active'));
    b.classList.add('active'); curLetter = b.dataset.gll; renderGlossary();
  }));

  function renderGlossary() {
    const q = curSearch.trim().toLowerCase();
    const list = TERMS.filter(t => {
      if (curCat === 'saved' && !saved.has(t[0])) return false;
      else if (curCat !== 'all' && curCat !== 'saved' && t[2] !== curCat) return false;
      if (curLetter !== 'ALL' && t[0][0].toUpperCase() !== curLetter) return false;
      if (q && !(t[0].toLowerCase().includes(q) || t[1].toLowerCase().includes(q) || t[3].toLowerCase().includes(q) || t[4].toLowerCase().includes(q))) return false;
      return true;
    });

    document.getElementById('glSavedCnt').textContent = saved.size;
    document.getElementById('glCount').textContent = `${_toFa(list.length)} اصطلاح`;
    document.getElementById('glGrid').innerHTML = list.length ? list.map(t => {
      const isS = saved.has(t[0]);
      return `
        <div class="gl-card ${isS ? 'saved' : ''}">
          <div class="gl-term-head">
            <div>
              <div class="gl-en">${t[0]}</div>
              <div class="gl-fa">${t[1]}</div>
            </div>
            <span class="chip chip-muted" style="font-size:0.68rem">${CAT_LABELS[t[2]]}</span>
          </div>
          <div class="gl-def">${t[3]}</div>
          <div class="gl-ex"><strong>مثال:</strong> ${t[4]}</div>
          <div class="gl-actions">
            <button class="btn btn-secondary btn-sm" style="padding:4px 9px;font-size:0.72rem" data-glcopy="${t[0]}"><svg class="icon icon-sm" style="width:12px;height:12px"><use href="#i-copy"></use></svg>کاپی</button>
            <button class="btn ${isS ? 'btn-emerald' : 'btn-secondary'} btn-sm" style="padding:4px 10px;font-size:0.72rem" data-glsave="${t[0]}">${isS ? 'ذخیره شد' : 'ذخیره'}</button>
          </div>
        </div>
      `;
    }).join('') : '<div class="gl-card" style="grid-column:1/-1;text-align:center;color:var(--text-muted)">هیچ اصطلاحی با این جستجو پیدا نشد.</div>';

    view.querySelectorAll('[data-glcopy]').forEach(b => b.addEventListener('click', () => {
      if (navigator.clipboard) navigator.clipboard.writeText(b.dataset.glcopy).catch(() => {});
      _toast(`«${b.dataset.glcopy}» کاپی شد`);
    }));
    view.querySelectorAll('[data-glsave]').forEach(b => b.addEventListener('click', () => {
      const k = b.dataset.glsave;
      if (saved.has(k)) saved.delete(k); else saved.add(k);
      localStorage.setItem(GL_STORE, JSON.stringify([...saved]));
      renderGlossary();
    }));
  }
  renderGlossary();

  /* =====================================================================
     Flashcard Mode
  ===================================================================== */
  let curFlash = TERMS[0], flashRevealed = false;
  function renderFlash() {
    document.getElementById('glFlashCard').innerHTML = `
      <span class="chip chip-cyan">${CAT_LABELS[curFlash[2]]}</span>
      <div class="gl-flash-en">${curFlash[0]}</div>
      ${flashRevealed ? `
        <div class="gl-flash-back">
          <div style="font-size:1.15rem;font-weight:900;color:var(--emerald);margin-bottom:6px">${curFlash[1]}</div>
          <p style="font-size:0.9rem;color:var(--text-secondary);margin-bottom:10px">${curFlash[3]}</p>
          <div class="gl-ex" style="text-align:right"><strong>مثال:</strong> ${curFlash[4]}</div>
        </div>
      ` : '<p style="font-size:0.84rem;color:var(--text-muted)">اول معنی را حدس بزنید، بعد برای دیدن پاسخ کلیک کنید...</p>'}
    `;
  }
  function nextFlash() {
    curFlash = TERMS[Math.floor(Math.random() * TERMS.length)];
    flashRevealed = false;
    renderFlash();
  }
  document.getElementById('glFlashCard').addEventListener('click', () => { flashRevealed = !flashRevealed; renderFlash(); });
  document.getElementById('glFlashFlip').addEventListener('click', () => { flashRevealed = !flashRevealed; renderFlash(); });
  document.getElementById('glFlashNext').addEventListener('click', nextFlash);
  nextFlash();

  /* =====================================================================
     Official Links Vault
  ===================================================================== */
  const linkGroups = [
    ['کیف پول‌های رسمی (Wallets)', 'i-wallet', [
      ['Trust Wallet', 'https://trustwallet.com', 'کیف پول موبایل مالتی‌چین'],
      ['MetaMask', 'https://metamask.io', 'مرورگر و موبایل EVM'],
      ['Rabby Wallet', 'https://rabby.io', 'شبیه‌ساز امنیت تراکنش'],
      ['Phantom', 'https://phantom.app', 'کیف پول اصلی Solana'],
      ['Trezor (Hardware)', 'https://trezor.io', 'کیف پول سرد سخت‌افزاری'],
      ['Ledger (Hardware)', 'https://www.ledger.com', 'کیف پول سرد سخت‌افزاری']
    ]],
    ['بلاک‌اکسپلوررها (TXID Explorers)', 'i-globe', [
      ['Mempool.space', 'https://mempool.space', 'بیت‌کوین زنده و کارمزد'],
      ['Etherscan', 'https://etherscan.io', 'شبکه اتریوم (ERC20)'],
      ['Tronscan', 'https://tronscan.org', 'شبکه ترون (TRC20)'],
      ['BscScan', 'https://bscscan.com', 'شبکه BNB (BEP20)'],
      ['Arbiscan', 'https://arbiscan.io', 'شبکه Arbitrum'],
      ['Solscan', 'https://solscan.io', 'شبکه Solana'],
      ['Tonviewer', 'https://tonviewer.com', 'شبکه TON']
    ]],
    ['تحلیل چارت، آن‌چین و داده', 'i-chart', [
      ['TradingView', 'https://www.tradingview.com', 'بهترین ابزار رسم چارت'],
      ['CoinGecko', 'https://www.coingecko.com', 'قیمت، مارکت‌کپ و صرافی‌ها'],
      ['DeFiLlama', 'https://defillama.com', 'TVL، سود و استیبل‌کوین'],
      ['Coinglass', 'https://www.coinglass.com', 'Funding Rate و OI'],
      ['Arkham Intel', 'https://intel.arkm.com', 'ردیابی نهنگ‌ها'],
      ['Bubblemaps', 'https://bubblemaps.io', 'کشف کلاستر اینسایدرها'],
      ['Tokenomist', 'https://tokenomist.ai', 'تقویم آزادسازی توکن']
    ]],
    ['امنیت و پروتکل‌های معتبر دیفای', 'i-shield', [
      ['Revoke.cash', 'https://revoke.cash', 'ابطال مجوزهای خطرناک EVM'],
      ['DexScreener', 'https://dexscreener.com', 'بررسی توکن‌های جدید DEX'],
      ['GoPlus Security', 'https://gopluslabs.io', 'بررسی Honeypot و قرارداد'],
      ['Aave', 'https://app.aave.com', 'وام‌دهی معتبر دیفای'],
      ['Uniswap', 'https://app.uniswap.org', 'صرافی غیرمتمرکز اصلی'],
      ['Jupiter', 'https://jup.ag', 'تجمیع‌کننده اصلی Solana']
    ]]
  ];
  document.getElementById('glLinksGrid').innerHTML = linkGroups.map(([title, icon, items]) => `
    <div class="gl-link-group">
      <h3><svg class="icon icon-sm" style="color:var(--emerald)"><use href="#${icon}"></use></svg>${title}</h3>
      ${items.map(([name, url, note]) => `
        <a class="gl-link-row" href="${url}" target="_blank" rel="noopener noreferrer">
          <div>
            <strong class="mono" style="font-size:0.84rem;color:var(--blue)">${name}</strong>
            <div style="font-size:0.74rem;color:var(--text-muted)">${note}</div>
          </div>
          <span class="mono" style="font-size:0.72rem;color:var(--emerald)">${url.replace('https://', '')}</span>
        </a>
      `).join('')}
    </div>
  `).join('');

  /* =====================================================================
     1-Minute Emergency Security First-Aid Cards
  ===================================================================== */
  const aidCards = [
    ['۱. مشکوک به لو رفتن ۱۲/۲۴ کلمه هستید!', [
      'همین لحظه بدون معطلی یک کیف پول کاملاً جدید با ۱۲ کلمه تازه بسازید.',
      'تمام ارزهای قابل جابه‌جایی را فوراً به آدرس کیف پول جدید انتقال دهید.',
      'دیگر هیچ‌وقت از کیف پول قبلی استفاده نکنید (چون هکر می‌تواند ربات تخلیه رویش بگذارد).'
    ]],
    ['۲. روی یک سایت مشکوک Sign یا Approve زدید!', [
      'بلافاصله وارد revoke.cash (برای EVM) یا tronscan.org (برای ترون) شوید.',
      'تمام مجوزهای Unlimited یا ناشناس را در همان لحظه Revoke کنید.',
      'اگر هنوز نگرانید، موجودی را به یک کیف پول تازه منتقل نمایید.'
    ]],
    ['۳. ارز را روی شبکه اشتباه (مثلاً BEP20 به ERC20) فرستادید!', [
      'اگر مقصد کیف پول شخصی خودتان است: آرام باشید! فقط شبکه کیف پول را عوض کنید تا نمایش داده شود.',
      'اگر مقصد صرافی است: با TXID داخل اپلیکیشن رسمی صرافی تیکت Recovery باز کنید.',
      'هرگز به پیام‌های «هکر قانونی بازیابی پول» در تلگرام اعتماد نکنید!'
    ]],
    ['۴. پیامک یا دایرکت «پشتیبانی رسمی» گرفتید!', [
      'هیچ صرافی یا کیف پولی در تلگرام، واتس‌اپ یا دایرکت پشتیبانی خصوصی نمی‌دهد.',
      'فوراً بلاک و گزارش کنید — حتی روی لینک داخل پیام کلیک نکنید.',
      'در صورت شک، مستقیم خودتان اپلیکیشن رسمی را باز کرده و وضعیت حساب را ببینید.'
    ]]
  ];
  document.getElementById('glAidGrid').innerHTML = aidCards.map(([title, steps]) => `
    <div class="gl-aid-card">
      <h4>${title}</h4>
      <ol>${steps.map(s => `<li>${s}</li>`).join('')}</ol>
    </div>
  `).join('');

  /* =====================================================================
     Controls & Hook into Dashboard Hub Card + Sidebar
  ===================================================================== */
  view.querySelectorAll('[data-gltab]').forEach(btn => btn.addEventListener('click', () => {
    view.querySelectorAll('[data-gltab]').forEach(x => x.classList.remove('active'));
    btn.classList.add('active');
    view.querySelectorAll('.gl-panel').forEach(p => p.classList.remove('active'));
    document.getElementById('glPanel-' + btn.dataset.gltab).classList.add('active');
  }));
  view.querySelectorAll('[data-glc]').forEach(b => b.addEventListener('click', () => {
    view.querySelectorAll('[data-glc]').forEach(x => x.classList.remove('active'));
    b.classList.add('active'); curCat = b.dataset.glc; renderGlossary();
  }));
  document.getElementById('glSearch').addEventListener('input', e => { curSearch = e.target.value; renderGlossary(); });

  function openGlossaryHub() {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.querySelectorAll('.sidebar .side-item').forEach(b => b.classList.remove('active'));
    view.classList.add('active');
    document.getElementById('navHub-glossary')?.classList.add('active');
    const backBtn = document.getElementById('btnBackDashTop');
    if (backBtn) backBtn.style.display = 'inline-flex';
    const bc = document.getElementById('breadcrumbs');
    if (bc) {
      bc.innerHTML = `<button id="glCrumbHome">داشبورد</button><span>/</span><strong>دیکشنری و مرجع سریع کریپتو</strong>`;
      document.getElementById('glCrumbHome').addEventListener('click', () => window.openDashboard());
    }
    if (typeof window.closeSidebar === 'function') window.closeSidebar();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  window.openGlossaryHub = openGlossaryHub;

  const hubCard = document.querySelector('[data-hub="glossary"]');
  if (hubCard) {
    hubCard.classList.add('live');
    const chip = hubCard.querySelector('.chip');
    if (chip) { chip.className = 'chip chip-emerald'; chip.textContent = `${_toFa(TERMS.length)} اصطلاح فعال`; }
    const foot = hubCard.querySelector('.hub-foot');
    if (foot) { foot.style.color = 'var(--emerald)'; foot.querySelector('span').textContent = 'ورود به دیکشنری'; }
    hubCard.addEventListener('click', e => { e.stopImmediatePropagation(); openGlossaryHub(); }, true);
  }
  const sideBtn = document.getElementById('navHub-glossary');
  if (sideBtn) {
    const chip = sideBtn.querySelector('.chip');
    if (chip) { chip.className = 'chip chip-emerald'; chip.textContent = 'باز'; }
    sideBtn.addEventListener('click', e => { e.stopImmediatePropagation(); openGlossaryHub(); }, true);
  }
})();