/* =====================================================================
   CryptoPro Academy — Live Crypto News & Market Impact Center (news.js)
   100% Free, Auto-Updating (every 5 min), Zero API Keys:
   - CoinDesk + Cointelegraph + Decrypt RSS via /api/news
   - Live Fear & Greed Gauge + 7d Sparkline via /api/market/pulse
   - Global Market Cap, 24h Volume, BTC.D & ETH.D
   - Auto Bullish/Bearish + High/Med/Low Impact + Dari Explanation per news
   - Source/Topic/Impact Filters, Search, Bookmarks (localStorage)
   - Macro Calendar Guide (CPI, FOMC, ETF, NFP, Token Unlocks)
   - "How to Trade News" Rules Tab
   Zero emojis — crisp inline vector SVG icons only.
===================================================================== */
(function () {
  'use strict';

  const NW_SAVED_KEY = 'crypto_v2_news_saved';
  const _toFa = v => (typeof window.toFa === 'function' ? window.toFa(v) : String(v).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]));
  const _toast = msg => (typeof window.toast === 'function' ? window.toast(msg) : console.log(msg));

  let savedIds = new Set(JSON.parse(localStorage.getItem(NW_SAVED_KEY) || '[]'));
  let allNews = [];
  let autoTimer = null;
  let autoEnabled = true;

  const style = document.createElement('style');
  style.textContent = `
    .nw-hero {
      background: linear-gradient(125deg, #0f172a 0%, #92400e 58%, #1e3a8a 100%);
      border-radius: var(--radius-xl); padding: 26px 30px; color: #fff;
      display: flex; align-items: center; justify-content: space-between; gap: 18px; flex-wrap: wrap;
      margin-bottom: 18px; box-shadow: var(--shadow-md);
    }
    .nw-hero h1 { font-size: clamp(1.36rem, 2.4vw, 1.9rem); font-weight: 900; margin: 8px 0 6px; }
    .nw-hero p { color: rgba(255,255,255,0.88); font-size: 0.91rem; max-width: 640px; }

    .nw-pulse-grid {
      display: grid; grid-template-columns: 1.25fr repeat(4, minmax(0, 1fr)); gap: 12px;
      margin-bottom: 18px;
    }
    .nw-pulse-card {
      background: var(--bg-surface); border: 1px solid var(--border); border-radius: 16px;
      padding: 15px 16px; box-shadow: var(--shadow-xs); display: flex; flex-direction: column; justify-content: center;
    }
    .nw-pulse-lbl { font-size: 0.74rem; color: var(--text-muted); font-weight: 700; margin-bottom: 4px; }
    .nw-pulse-val { font-family: var(--font-mono); font-size: 1.22rem; font-weight: 900; direction: ltr; text-align: right; }
    .nw-pulse-sub { font-family: var(--font-mono); font-size: 0.73rem; font-weight: 700; margin-top: 2px; direction: ltr; text-align: right; }

    .nw-tabs { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 16px; }
    .nw-tab {
      display: inline-flex; align-items: center; gap: 7px; padding: 10px 15px; border-radius: 12px;
      border: 1px solid var(--border); background: var(--bg-surface); color: var(--text-secondary);
      font-family: inherit; font-size: 0.84rem; font-weight: 700; cursor: pointer; transition: all 0.16s ease;
    }
    .nw-tab:hover { border-color: var(--border-strong); color: var(--text-primary); }
    .nw-tab.active { background: var(--amber); color: #fff; border-color: var(--amber); box-shadow: 0 6px 16px -6px rgba(217,119,6,0.48); }

    .nw-panel { display: none; }
    .nw-panel.active { display: block; animation: viewFade 0.24s ease; }

    .nw-toolbar {
      background: var(--bg-surface); border: 1px solid var(--border); border-radius: var(--radius-lg);
      padding: 15px 16px; margin-bottom: 16px; display: flex; flex-direction: column; gap: 11px;
    }
    .nw-top-row { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; }
    .nw-filters { display: flex; gap: 6px; flex-wrap: wrap; }
    .nw-fbtn {
      padding: 6px 12px; border-radius: 999px; border: 1px solid var(--border);
      background: var(--bg-subtle); color: var(--text-secondary);
      font-family: inherit; font-size: 0.77rem; font-weight: 700; cursor: pointer;
    }
    .nw-fbtn.active { background: var(--amber-soft); border-color: var(--amber); color: var(--amber); }

    .nw-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); gap: 15px; }
    .nw-card {
      background: var(--bg-surface); border: 1px solid var(--border); border-radius: 18px;
      overflow: hidden; display: flex; flex-direction: column; box-shadow: var(--shadow-xs);
      transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
    }
    .nw-card:hover { transform: translateY(-3px); border-color: var(--border-strong); box-shadow: var(--shadow-md); }
    .nw-thumb {
      height: 138px; width: 100%; object-fit: cover; background: var(--bg-muted); display: block;
    }
    .nw-thumb-fallback {
      height: 82px; display: flex; align-items: center; justify-content: space-between; padding: 14px 16px;
      background: linear-gradient(125deg, #1e293b, #1d4ed8); color: #fff;
    }
    .nw-thumb-fallback.bullish { background: linear-gradient(125deg, #064e3b, #059669); }
    .nw-thumb-fallback.bearish { background: linear-gradient(125deg, #881337, #e11d48); }
    .nw-body { padding: 15px 16px; display: flex; flex-direction: column; gap: 9px; flex: 1; }
    .nw-meta { display: flex; justify-content: space-between; align-items: center; gap: 6px; font-size: 0.74rem; color: var(--text-muted); flex-wrap: wrap; }
    .nw-title {
      font-family: var(--font-sans); direction: ltr; text-align: left;
      font-size: 0.94rem; font-weight: 800; line-height: 1.45; color: var(--text-primary);
    }
    .nw-desc {
      direction: ltr; text-align: left; font-size: 0.79rem; color: var(--text-secondary); line-height: 1.55;
    }
    .nw-impact-box {
      padding: 10px 12px; border-radius: 11px; font-size: 0.81rem; line-height: 1.6;
      background: var(--blue-soft); border: 1px solid var(--blue-border); color: var(--text-primary);
    }
    .nw-impact-box.bullish { background: var(--emerald-soft); border-color: var(--emerald-border); }
    .nw-impact-box.bearish { background: var(--rose-soft); border-color: var(--rose-border); }
    .nw-foot {
      margin-top: auto; padding-top: 10px; border-top: 1px solid var(--border);
      display: flex; justify-content: space-between; align-items: center; gap: 8px;
    }
    .nw-2col { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 15px; }
    .nw-3col { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
    .nw-info { background: var(--bg-surface); border: 1px solid var(--border); border-radius: 18px; padding: 20px; box-shadow: var(--shadow-xs); }
    .nw-info h3 { font-size: 0.98rem; font-weight: 800; margin-bottom: 6px; }
    .nw-info p { font-size: 0.85rem; color: var(--text-secondary); line-height: 1.7; }

    @media (max-width: 1120px) { .nw-pulse-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    @media (max-width: 780px) {
      .nw-grid, .nw-2col, .nw-3col, .nw-pulse-grid { grid-template-columns: 1fr; }
    }
  `;
  document.head.appendChild(style);

  // Build News View
  const contentPad = document.querySelector('.content-pad');
  const view = document.createElement('section');
  view.className = 'view';
  view.id = 'viewNewsHub';

  view.innerHTML = `
    <div class="nw-hero">
      <div>
        <span class="chip" style="background:rgba(255,255,255,0.16);color:#fff;border:1px solid rgba(255,255,255,0.28)">
          <span class="live-dot"></span>
          خبرهای زنده و رایگان • CoinDesk • Cointelegraph • Decrypt
        </span>
        <h1>اخبار زنده کریپتو و تحلیل تأثیر آن بر بازار</h1>
        <p>خبرها هر ۵ دقیقه خودکار به‌روز می‌شوند و هر تیتر به‌صورت هوشمند از نظر <strong>صعودی / نزولی بودن</strong>، <strong>شدت اثر</strong> و <strong>تأثیر احتمالی روی معاملات شما (به دری)</strong> تحلیل می‌گردد!</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
        <button class="btn btn-white btn-sm" id="nwRefreshBtn"><svg class="icon icon-sm"><use href="#i-refresh"></use></svg>بروزرسانی الان</button>
        <button class="btn btn-sm" id="nwAutoToggle" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.3)">بروزرسانی خودکار: روشن</button>
      </div>
    </div>

    <!-- Live Market Pulse Strip -->
    <div class="nw-pulse-grid" id="nwPulseGrid">
      <div class="nw-pulse-card" style="flex-direction:row;align-items:center;gap:14px">
        <svg id="nwFngGauge" width="112" height="66" viewBox="0 0 120 70"></svg>
        <div>
          <div class="nw-pulse-lbl">شاخص ترس و طمع (Fear & Greed)</div>
          <div class="nw-pulse-val" id="nwFngVal">—</div>
          <div class="nw-pulse-sub" id="nwFngLabel" style="color:var(--text-muted)">در حال دریافت...</div>
        </div>
      </div>
      <div class="nw-pulse-card"><div class="nw-pulse-lbl">ارزش کل بازار (Total Market Cap)</div><div class="nw-pulse-val" id="nwMcap">—</div><div class="nw-pulse-sub" id="nwMcapChg">—</div></div>
      <div class="nw-pulse-card"><div class="nw-pulse-lbl">حجم ۲۴ ساعته (24h Volume)</div><div class="nw-pulse-val" id="nwVol">—</div><div class="nw-pulse-sub" style="color:var(--text-muted)">Global Liquidity</div></div>
      <div class="nw-pulse-card"><div class="nw-pulse-lbl">سلطه بیت‌کوین (BTC Dominance)</div><div class="nw-pulse-val" id="nwBtcD" style="color:var(--amber)">—</div><div class="nw-pulse-sub" style="color:var(--text-muted)">سهم از کل بازار</div></div>
      <div class="nw-pulse-card"><div class="nw-pulse-lbl">سلطه اتریوم (ETH Dominance)</div><div class="nw-pulse-val" id="nwEthD" style="color:var(--indigo)">—</div><div class="nw-pulse-sub" id="nwUpdatedAt" style="color:var(--text-muted)">—</div></div>
    </div>

    <div class="nw-tabs">
      <button class="nw-tab active" data-nwtab="feed"><svg class="icon icon-sm"><use href="#i-news"></use></svg>فید زنده اخبار</button>
      <button class="nw-tab" data-nwtab="macro"><svg class="icon icon-sm"><use href="#i-clock"></use></svg>تقویم رویدادهای مهم کلان</button>
      <button class="nw-tab" data-nwtab="rules"><svg class="icon icon-sm"><use href="#i-shield"></use></svg>چطور روی خبر معامله کنیم؟</button>
    </div>

    <!-- TAB 1: Live News Feed -->
    <div class="nw-panel active" id="nwPanel-feed">
      <div class="nw-toolbar">
        <div class="nw-top-row">
          <input id="nwSearch" class="input" style="max-width:340px" placeholder="جستجو در تیتر یا برچسب (مثلاً: BTC, ETF, Hack, Fed)..." />
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
            <select id="nwSourceSel" class="input" style="width:auto;padding:8px 12px;font-size:0.82rem">
              <option value="all">همه منابع</option>
              <option value="CoinDesk">CoinDesk</option>
              <option value="Cointelegraph">Cointelegraph</option>
              <option value="Decrypt">Decrypt</option>
            </select>
            <span class="chip chip-blue" id="nwCountChip">۰ خبر</span>
          </div>
        </div>
        <div class="nw-filters" id="nwFilters">
          <button class="nw-fbtn active" data-nwf="all">همه خبرها</button>
          <button class="nw-fbtn" data-nwf="high">اثر بالا (High Impact)</button>
          <button class="nw-fbtn" data-nwf="bullish">صعودی (Bullish)</button>
          <button class="nw-fbtn" data-nwf="bearish">نزولی (Bearish)</button>
          <button class="nw-fbtn" data-nwf="BTC">BTC</button>
          <button class="nw-fbtn" data-nwf="ETH">ETH</button>
          <button class="nw-fbtn" data-nwf="Security">Security / Hack</button>
          <button class="nw-fbtn" data-nwf="Regulation">Regulation</button>
          <button class="nw-fbtn" data-nwf="Macro">Macro / Fed</button>
          <button class="nw-fbtn" data-nwf="DeFi">DeFi</button>
          <button class="nw-fbtn" data-nwf="saved">ذخیره‌شده‌ها</button>
        </div>
      </div>

      <div id="nwStatusBanner" style="margin-bottom:12px"></div>
      <div class="nw-grid" id="nwGrid"></div>
    </div>

    <!-- TAB 2: Macro Events Guide -->
    <div class="nw-panel" id="nwPanel-macro">
      <div class="nw-3col">
        <div class="nw-info">
          <span class="chip chip-rose" style="margin-bottom:8px">اثر بسیار بالا</span>
          <h3>گزارش تورم آمریکا (<span class="ltr mono">CPI</span>)</h3>
          <p><strong>زمان:</strong> ماهی یک‌بار.<br/>اگر تورم <strong>کمتر</strong> از پیش‌بینی بیاید معمولاً بازار صعودی می‌شود (شانس کاهش نرخ بهره). اگر <strong>بیشتر</strong> بیاید معمولاً BTC و بورس می‌ریزند!</p>
        </div>
        <div class="nw-info">
          <span class="chip chip-rose" style="margin-bottom:8px">اثر بسیار بالا</span>
          <h3>جلسه نرخ بهره فدرال رزرو (<span class="ltr mono">FOMC</span>)</h3>
          <p><strong>زمان:</strong> هر ۶ هفته.<br/>کاهش نرخ بهره = ورود نقدینگی ارزان و سیگنال مثبت میان‌مدت. لحن سخت‌گیرانه رئیس فدرال رزرو = افزایش نوسان و ریزش سریع!</p>
        </div>
        <div class="nw-info">
          <span class="chip chip-amber" style="margin-bottom:8px">اثر بالا</span>
          <h3>گزارش اشتغال آمریکا (<span class="ltr mono">NFP</span>)</h3>
          <p><strong>زمان:</strong> اولین جمعه هر ماه.<br/>باعث سایه‌های بلند و زدن استاپ‌های دوطرفه در ۱۵ دقیقه اول انتشار می‌شود — اهرم‌ها را قبلش کم کنید!</p>
        </div>
        <div class="nw-info">
          <span class="chip chip-blue" style="margin-bottom:8px">اثر بالا در کریپتو</span>
          <h3>جریان ورودی/خروجی <span class="ltr mono">Spot ETF</span></h3>
          <p>ورود صدها میلیون دالر پیوسته به ETFهای بیت‌کوین و اتریوم یعنی تقاضای واقعی نهادی؛ خروج سنگین چندروزه یعنی احتیاط در کوتاه‌مدت.</p>
        </div>
        <div class="nw-info">
          <span class="chip chip-amber" style="margin-bottom:8px">اثر روی آلت‌کوین‌ها</span>
          <h3>آزادسازی بزرگ توکن (<span class="ltr mono">Token Unlocks</span>)</h3>
          <p>قبل از تاریخ آزادسازی‌های سنگین در <span class="ltr mono">tokenomist.ai</span> معمولاً فشار فروش و ترس شکل می‌گیرد.</p>
        </div>
        <div class="nw-info">
          <span class="chip chip-emerald" style="margin-bottom:8px">چرخه ۴ ساله</span>
          <h3>هاوینگ بیت‌کوین (<span class="ltr mono">Bitcoin Halving</span>)</h3>
          <p>هر ۴ سال پاداش استخراج نصف می‌شود و سرعت عرضه BTC جدید کم می‌گردد — محرک کلان چرخه‌های چندساله.</p>
        </div>
      </div>
    </div>

    <!-- TAB 3: How to Trade News Safely -->
    <div class="nw-panel" id="nwPanel-rules">
      <div class="nw-2col">
        <div class="nw-info">
          <span class="chip chip-emerald" style="margin-bottom:8px">قانون ۱</span>
          <h3>شایعه را بخر، خبر را بفروش (<span class="ltr mono">Buy the Rumor, Sell the News</span>)</h3>
          <p>بسیاری از وقت‌ها وقتی یک خبر مثبت رسمی منتشر می‌شود، نهنگ‌ها از هفته‌ها قبل خریده‌اند و درست لحظه جشن عموم مردم روی سر خریداران عجول سود ذخیره می‌کنند!</p>
        </div>
        <div class="nw-info">
          <span class="chip chip-rose" style="margin-bottom:8px">قانون ۲</span>
          <h3>۵ تا ۱۵ دقیقه اول خبر یک تله است!</h3>
          <p>الگوریتم‌ها در ۰.۰۱ ثانیه خبر را می‌خوانند. پریدن داخل معامله روی اولین کندل سبز یا قرمز بزرگ تقریباً همیشه باعث لیکوییدیشن یا ورود بدترین قیمت می‌شود. صبر کنید ساختار آرام شود.</p>
        </div>
        <div class="nw-info">
          <span class="chip chip-blue" style="margin-bottom:8px">قانون ۳</span>
          <h3>همیشه صحت خبر را از ۲ منبع معتبر چک کنید</h3>
          <p>اکانت‌های جعلی توییتر و کانال‌های تلگرامی گاهی خبر دروغین «بانک ورشکست شد» یا «ETF تایید شد» پخش می‌کنند تا قیمت را تکان دهند. همیشه در CoinDesk / Cointelegraph / Decrypt یا منبع رسمی تایید بگیرید.</p>
        </div>
        <div class="nw-info">
          <span class="chip chip-amber" style="margin-bottom:8px">قانون ۴</span>
          <h3>واکنش قیمت مهم‌تر از خود خبر است</h3>
          <p>اگر یک خبر خیلی بد منتشر شود ولی بیت‌کوین نتواند حمایت را بشکند و سبز بسته شود، یعنی فروشندگان تمام شده‌اند — بازار قوی‌تر از آن است که فکر می‌کنید!</p>
        </div>
      </div>
    </div>
  `;
  contentPad.appendChild(view);

  /* =====================================================================
     Helpers: Relative Time & Market Formatting
  ===================================================================== */
  const fmtBig = n => !n ? '—' : n >= 1e12 ? `$${(n / 1e12).toFixed(2)}T` : n >= 1e9 ? `$${(n / 1e9).toFixed(1)}B` : `$${(n / 1e6).toFixed(0)}M`;

  function relTime(ts) {
    const diffMin = Math.max(1, Math.floor((Date.now() - ts) / 60000));
    if (diffMin < 60) return `${_toFa(diffMin)} دقیقه پیش`;
    const diffHr = Math.floor(diffMin / 60);
    if (diffHr < 24) return `${_toFa(diffHr)} ساعت پیش`;
    return `${_toFa(Math.floor(diffHr / 24))} روز پیش`;
  }

  function renderFngGauge(val, label) {
    const ang = -90 + (val / 100) * 180;
    const rad = (ang - 90) * Math.PI / 180;
    const nx = 60 + 40 * Math.cos(rad);
    const ny = 60 + 40 * Math.sin(rad);
    const col = val <= 25 ? '#e11d48' : val <= 45 ? '#d97706' : val <= 60 ? '#2563eb' : '#059669';
    document.getElementById('nwFngGauge').innerHTML = `
      <path d="M14 60 A46 46 0 0 1 106 60" stroke="var(--bg-muted)" stroke-width="10" fill="none" stroke-linecap="round"/>
      <path d="M14 60 A46 46 0 0 1 40 20" stroke="#e11d48" stroke-width="10" fill="none" stroke-linecap="round"/>
      <path d="M42 18 A46 46 0 0 1 78 18" stroke="#d97706" stroke-width="10" fill="none"/>
      <path d="M80 20 A46 46 0 0 1 106 60" stroke="#059669" stroke-width="10" fill="none" stroke-linecap="round"/>
      <line x1="60" y1="60" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" stroke="${col}" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="60" cy="60" r="5" fill="${col}"/>
    `;
    document.getElementById('nwFngVal').textContent = `${val} / 100`;
    document.getElementById('nwFngVal').style.color = col;
    const faMap = { 'Extreme Fear': 'ترس شدید (فرصت بررسی)', 'Fear': 'ترس', 'Neutral': 'خنثی', 'Greed': 'طمع', 'Extreme Greed': 'طمع شدید (احتیاط!)' };
    document.getElementById('nwFngLabel').textContent = faMap[label] || label;
  }

  /* =====================================================================
     Fetch Market Pulse & Live News
  ===================================================================== */
  async function loadPulse() {
    try {
      const r = await fetch('/api/market/pulse');
      const d = await r.json();
      if (d.fng && d.fng[0]) {
        renderFngGauge(d.fng[0].value, d.fng[0].label);
      }
      if (d.global) {
        document.getElementById('nwMcap').textContent = fmtBig(d.global.marketCap);
        document.getElementById('nwVol').textContent = fmtBig(d.global.volume24h);
        const ch = d.global.mcapChange24h || 0;
        const chEl = document.getElementById('nwMcapChg');
        chEl.textContent = `${ch >= 0 ? '+' : ''}${ch.toFixed(2)}% (24h)`;
        chEl.style.color = ch >= 0 ? 'var(--emerald)' : 'var(--rose)';
        document.getElementById('nwBtcD').textContent = `${d.global.btcDom.toFixed(1)}%`;
        document.getElementById('nwEthD').textContent = `${d.global.ethDom.toFixed(1)}%`;
      }
      document.getElementById('nwUpdatedAt').textContent = `Updated ${new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`;
    } catch {
      document.getElementById('nwFngLabel').textContent = 'در انتظار اینترنت';
    }
  }

  const fallbackNews = [
    {
      id: 'fb1', source: 'Market Brief', title: 'Bitcoin Holds Key Multi-Week Structure Amid Mixed Global Macro Signals',
      desc: 'Live RSS feed is currently offline or unreachable. Check your internet connection or press Refresh once connected to load real-time headlines.',
      link: 'https://www.coindesk.com/', ts: Date.now() - 1200000, img: '',
      sentiment: 'neutral', impact: 'medium', tags: ['BTC', 'Macro'],
      dariImpact: 'نمای آفلاین: به محض اتصال سرور به اینترنت، دکمه «بروزرسانی الان» خبرهای واقعی و لحظه‌ای CoinDesk، Cointelegraph و Decrypt را دریافت می‌کند.'
    }
  ];

  async function loadNews(force = false) {
    const grid = document.getElementById('nwGrid');
    const banner = document.getElementById('nwStatusBanner');
    if (!allNews.length) {
      grid.innerHTML = '<div class="nw-info" style="grid-column:1/-1;text-align:center;color:var(--text-muted)">در حال دریافت تازه‌ترین اخبار بازار از منابع رسمی...</div>';
    }
    try {
      const r = await fetch(`/api/news${force ? '?refresh=1' : ''}`);
      const d = await r.json();
      if (d.items && d.items.length) {
        allNews = d.items;
        banner.innerHTML = `<div class="chip chip-emerald" style="padding:6px 12px"><span class="live-dot"></span>متصل به فید زنده • ${_toFa(allNews.length)} خبر تازه • آخرین دریافت: ${new Date(d.updatedAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</div>`;
      } else {
        throw new Error('empty');
      }
    } catch {
      allNews = fallbackNews;
      banner.innerHTML = `<div class="callout amber" style="margin:0"><svg class="icon" style="color:var(--amber)"><use href="#i-alert"></use></svg><div><h4>عدم دسترسی موقت به فید زنده</h4><p>مطمئن شوید کد <code>/api/news</code> را در <code>index.js</code> اضافه کرده و اینترنت سرور وصل است، سپس دوباره «بروزرسانی الان» را بزنید.</p></div></div>`;
    }
    renderNews();
  }

  /* =====================================================================
     Filter & Render News Cards
  ===================================================================== */
  let curFilter = 'all', curSource = 'all', curSearch = '';

  function renderNews() {
    const q = curSearch.trim().toLowerCase();
    const list = allNews.filter(n => {
      if (curSource !== 'all' && n.source !== curSource) return false;
      if (curFilter === 'saved' && !savedIds.has(n.id)) return false;
      else if (curFilter === 'high' && n.impact !== 'high') return false;
      else if ((curFilter === 'bullish' || curFilter === 'bearish') && n.sentiment !== curFilter) return false;
      else if (!['all', 'saved', 'high', 'bullish', 'bearish'].includes(curFilter) && !(n.tags || []).includes(curFilter)) return false;
      if (q && !(n.title.toLowerCase().includes(q) || n.desc.toLowerCase().includes(q) || (n.tags || []).join(' ').toLowerCase().includes(q))) return false;
      return true;
    });

    document.getElementById('nwCountChip').textContent = `${_toFa(list.length)} خبر`;
    document.getElementById('nwGrid').innerHTML = list.length ? list.map(n => {
      const sentLabel = n.sentiment === 'bullish' ? 'صعودی (Bullish)' : n.sentiment === 'bearish' ? 'نزولی (Bearish)' : 'خنثی / خبری';
      const sentCls = n.sentiment === 'bullish' ? 'chip-emerald' : n.sentiment === 'bearish' ? 'chip-rose' : 'chip-muted';
      const impLabel = n.impact === 'high' ? 'اثر بالا' : n.impact === 'medium' ? 'اثر متوسط' : 'اثر عادی';
      const impCls = n.impact === 'high' ? 'chip-amber' : 'chip-muted';
      const isSaved = savedIds.has(n.id);

      const headerMedia = n.img
        ? `<img class="nw-thumb" src="${n.img}" alt="" loading="lazy" onerror="this.style.display='none'" />`
        : `<div class="nw-thumb-fallback ${n.sentiment}"><span class="mono" style="font-weight:800;font-size:0.86rem">${n.source}</span><span class="chip" style="background:rgba(255,255,255,0.2);color:#fff">${sentLabel}</span></div>`;

      return `
        <article class="nw-card">
          ${headerMedia}
          <div class="nw-body">
            <div class="nw-meta">
              <strong style="color:var(--blue)">${n.source} • ${relTime(n.ts)}</strong>
              <div style="display:flex;gap:5px">
                <span class="chip ${sentCls}">${sentLabel}</span>
                <span class="chip ${impCls}">${impLabel}</span>
              </div>
            </div>
            <div class="nw-title">${n.title}</div>
            ${n.desc ? `<div class="nw-desc">${n.desc}</div>` : ''}
            <div style="display:flex;gap:5px;flex-wrap:wrap">
              ${(n.tags || []).map(t => `<span class="chip chip-muted mono" style="font-size:0.68rem">${t}</span>`).join('')}
            </div>
            <div class="nw-impact-box ${n.sentiment}">
              <strong>تأثیر احتمالی روی بازار:</strong> ${n.dariImpact}
            </div>
            <div class="nw-foot">
              <a href="${n.link}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">مطالعه منبع اصلی<svg class="icon icon-sm"><use href="#i-arrow-left"></use></svg></a>
              <button class="btn ${isSaved ? 'btn-emerald' : 'btn-secondary'} btn-sm" data-nwsave="${n.id}">${isSaved ? 'ذخیره شد' : 'ذخیره'}</button>
            </div>
          </div>
        </article>
      `;
    }).join('') : '<div class="nw-info" style="grid-column:1/-1;text-align:center;color:var(--text-muted)">خبری با این فیلتر پیدا نشد.</div>';

    view.querySelectorAll('[data-nwsave]').forEach(btn => btn.addEventListener('click', () => {
      const id = btn.dataset.nwsave;
      if (savedIds.has(id)) savedIds.delete(id); else savedIds.add(id);
      localStorage.setItem(NW_SAVED_KEY, JSON.stringify([...savedIds]));
      renderNews();
    }));
  }

  /* =====================================================================
     Controls & Auto-Refresh (every 5 min)
  ===================================================================== */
  view.querySelectorAll('[data-nwtab]').forEach(btn => btn.addEventListener('click', () => {
    view.querySelectorAll('[data-nwtab]').forEach(x => x.classList.remove('active'));
    btn.classList.add('active');
    view.querySelectorAll('.nw-panel').forEach(p => p.classList.remove('active'));
    document.getElementById('nwPanel-' + btn.dataset.nwtab).classList.add('active');
  }));
  view.querySelectorAll('[data-nwf]').forEach(btn => btn.addEventListener('click', () => {
    view.querySelectorAll('[data-nwf]').forEach(x => x.classList.remove('active'));
    btn.classList.add('active');
    curFilter = btn.dataset.nwf; renderNews();
  }));
  document.getElementById('nwSourceSel').addEventListener('change', e => { curSource = e.target.value; renderNews(); });
  document.getElementById('nwSearch').addEventListener('input', e => { curSearch = e.target.value; renderNews(); });
  document.getElementById('nwRefreshBtn').addEventListener('click', () => {
    loadNews(true); loadPulse(); _toast('در حال بروزرسانی اخبار زنده...');
  });
  document.getElementById('nwAutoToggle').addEventListener('click', e => {
    autoEnabled = !autoEnabled;
    e.target.textContent = `بروزرسانی خودکار: ${autoEnabled ? 'روشن' : 'خاموش'}`;
  });

  function startAutoRefresh() {
    if (autoTimer) clearInterval(autoTimer);
    autoTimer = setInterval(() => {
      if (autoEnabled && view.classList.contains('active')) { loadNews(false); loadPulse(); }
    }, 5 * 60 * 1000);
  }

  /* =====================================================================
     Hook Directly into Dashboard Hub Card & Sidebar
  ===================================================================== */
  function openNewsHub() {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.querySelectorAll('.sidebar .side-item').forEach(b => b.classList.remove('active'));
    view.classList.add('active');
    document.getElementById('navHub-news')?.classList.add('active');
    const backBtn = document.getElementById('btnBackDashTop');
    if (backBtn) backBtn.style.display = 'inline-flex';
    const bc = document.getElementById('breadcrumbs');
    if (bc) {
      bc.innerHTML = `<button id="nwCrumbHome">داشبورد</button><span>/</span><strong>اخبار زنده کریپتو و تحلیل تأثیر</strong>`;
      document.getElementById('nwCrumbHome').addEventListener('click', () => window.openDashboard());
    }
    if (!allNews.length) { loadNews(false); loadPulse(); }
    startAutoRefresh();
    if (typeof window.closeSidebar === 'function') window.closeSidebar();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  window.openNewsHub = openNewsHub;

  const hubCard = document.querySelector('[data-hub="news"]');
  if (hubCard) {
    hubCard.classList.add('live');
    const chip = hubCard.querySelector('.chip');
    if (chip) { chip.className = 'chip chip-emerald'; chip.textContent = 'زنده و رایگان'; }
    const foot = hubCard.querySelector('.hub-foot');
    if (foot) { foot.style.color = 'var(--emerald)'; foot.querySelector('span').textContent = 'مشاهده اخبار زنده'; }
    hubCard.addEventListener('click', e => { e.stopImmediatePropagation(); openNewsHub(); }, true);
  }
  const sideBtn = document.getElementById('navHub-news');
  if (sideBtn) {
    const chip = sideBtn.querySelector('.chip');
    if (chip) { chip.className = 'chip chip-emerald'; chip.textContent = 'زنده'; }
    sideBtn.addEventListener('click', e => { e.stopImmediatePropagation(); openNewsHub(); }, true);
  }
})();