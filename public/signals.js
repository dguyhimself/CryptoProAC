/* =====================================================================
   CryptoPro Academy — Live Quantitative Signals Center v2 (signals.js)
   - Search ANY *USDT coin (autocomplete dropdown from Binance Vision!)
   - Pin custom searched coins to your live dashboard grid (localStorage)
   - 4 Synchronized REAL-DATA SVG Charts in Detail Modal:
       1. Candlestick (55 real candles) + toggleable EMA20/50/100 + BB + S/R + SL/TP
       2. Volume Histogram + 20-period Average Volume line
       3. RSI (14) Oscillator with 70/30 Overbought/Oversold zones
       4. MACD (12, 26, 9) Histogram + Signal Lines
   - "Why BUY / SELL / WAIT?" Dari Decision Summary + Flip Conditions
   - Factor-by-Factor Weight Chart (Bull Points vs Bear Points)
   - MTF 4-Timeframe Alignment Matrix + Signal Log + Auto-Refresh (60s)
   Zero emojis — crisp inline vector SVG icons only.
===================================================================== */
(function () {
  'use strict';

  const SG_SAVED_KEY = 'crypto_v2_signals_log';
  const SG_PINNED_KEY = 'crypto_v2_signals_pinned';
  const _toFa = v => (typeof window.toFa === 'function' ? window.toFa(v) : String(v).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]));
  const _toast = msg => (typeof window.toast === 'function' ? window.toast(msg) : console.log(msg));

  let savedLog = JSON.parse(localStorage.getItem(SG_SAVED_KEY) || '[]');
  let pinnedCoins = JSON.parse(localStorage.getItem(SG_PINNED_KEY) || '[]');
  let curTf = '4h', curFilter = 'all', curItems = [], pinnedItems = [], autoRefresh = true, autoTimer = null;
  let overlayEma = true, overlayBB = true, overlaySR = true;
  let activeModalItem = null;

  const COIN_STYLE = {
    BTC: { bg: '#F7931A', sym: '₿' }, ETH: { bg: '#627EEA', sym: 'Ξ' },
    SOL: { bg: '#0f172a', sym: 'S' }, BNB: { bg: '#F3BA2F', sym: 'B' },
    XRP: { bg: '#23292F', sym: 'X' }, TRX: { bg: '#EF0027', sym: 'T' },
    DOGE: { bg: '#C2A633', sym: 'D' }, ADA: { bg: '#0033AD', sym: 'A' }
  };

  const fmtP = v => {
    const n = Number(v || 0);
    if (n >= 1000) return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    if (n >= 10) return '$' + n.toFixed(2);
    if (n >= 1) return '$' + n.toFixed(3);
    if (n >= 0.01) return '$' + n.toFixed(5);
    return '$' + n.toFixed(8);
  };
  const sigClass = s => s.includes('BUY') ? 'buy' : s.includes('SELL') ? 'sell' : 'wait';
  const sigChip = s => s.includes('BUY') ? 'chip-emerald' : s.includes('SELL') ? 'chip-rose' : 'chip-amber';

  const style = document.createElement('style');
  style.textContent = `
    .sg-dash-sec { margin-top: 34px; }
.sg-dash-banner {
      background: linear-gradient(125deg, #060a12 0%, #0b1628 52%, #05392a 100%);
      border-radius: 24px; padding: 30px 32px; color: #fff;
      display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 28px; align-items: center;
      cursor: pointer; box-shadow: 0 22px 50px -18px rgba(5, 57, 42, 0.55);
      position: relative; overflow: hidden;
      border: 1px solid rgba(16, 185, 129, 0.34);
      transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.24s ease, border-color 0.24s ease;
    }
    .sg-dash-banner:hover {
      transform: translateY(-4px);
      border-color: rgba(52, 211, 153, 0.65);
      box-shadow: 0 28px 60px -16px rgba(16, 185, 129, 0.32);
    }
    .sg-banner-bg-img {
      position: absolute; inset: 0; width: 100%; height: 100%;
      object-fit: cover; object-position: left center;
      opacity: 0.28; pointer-events: none; z-index: 0;
      filter: saturate(1.15) contrast(1.08);
      transition: transform 0.6s ease, opacity 0.3s ease;
    }
    .sg-dash-banner:hover .sg-banner-bg-img { transform: scale(1.04); opacity: 0.36; }
    .sg-banner-scrim {
      position: absolute; inset: 0; z-index: 1; pointer-events: none;
      background:
        linear-gradient(270deg, rgba(6, 10, 18, 0.94) 0%, rgba(7, 16, 30, 0.82) 55%, rgba(5, 42, 32, 0.62) 100%),
        radial-gradient(circle at 18% 50%, rgba(16, 185, 129, 0.18), transparent 55%);
    }
    .sg-banner-content, .sg-banner-visual { position: relative; z-index: 2; }
    .sg-dash-banner h3 { font-size: clamp(1.28rem, 2.2vw, 1.56rem); font-weight: 900; line-height: 1.38; margin: 10px 0 8px; }
    .sg-dash-banner p { font-size: 0.9rem; color: rgba(226, 232, 240, 0.88); line-height: 1.82; margin-bottom: 14px; max-width: 560px; }
    .sg-spec-pills { display: flex; flex-wrap: wrap; gap: 7px; margin-bottom: 18px; }
    .sg-spec-pill {
      padding: 4px 10px; border-radius: 999px; font-size: 0.72rem; font-weight: 700;
      background: rgba(255, 255, 255, 0.08); border: 1px solid rgba(255, 255, 255, 0.16);
      color: #e2e8f0; white-space: nowrap;
    }

    /* Glassy Institutional Scanner Preview Card */
    .sg-term {
      background: rgba(8, 13, 24, 0.78);
      backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
      border: 1px solid rgba(148, 163, 184, 0.24);
      border-radius: 18px; overflow: hidden;
      box-shadow: 0 18px 40px -14px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255,255,255,0.08);
      direction: ltr;
    }
    .sg-term-top {
      display: flex; align-items: center; justify-content: space-between;
      padding: 9px 13px; border-bottom: 1px solid rgba(148, 163, 184, 0.15);
      background: rgba(15, 23, 42, 0.65);
      font-family: var(--font-mono); font-size: 0.66rem; font-weight: 800; color: #cbd5e1;
    }
    .sg-term-chart { position: relative; padding: 10px 12px 6px; overflow: hidden; }
    .sg-term-chart svg { width: 100%; height: auto; display: block; }
    @keyframes sgScanSweep {
      0% { transform: translateX(-20px); opacity: 0; }
      15% { opacity: 1; }
      85% { opacity: 1; }
      100% { transform: translateX(350px); opacity: 0; }
    }
    .sg-scan-beam {
      position: absolute; top: 0; bottom: 0; left: 0; width: 34px; pointer-events: none;
      background: linear-gradient(90deg, transparent, rgba(16, 185, 129, 0.34), transparent);
      border-right: 1.5px solid rgba(52, 211, 153, 0.8);
      animation: sgScanSweep 3.4s linear infinite;
    }
    .sg-term-rows {
      display: flex; flex-direction: column; gap: 5px;
      padding: 0 12px 12px; font-family: var(--font-mono);
    }
    .sg-term-row {
      display: flex; align-items: center; justify-content: space-between; gap: 8px;
      padding: 6px 10px; border-radius: 9px;
      background: rgba(255, 255, 255, 0.045); border: 1px solid rgba(148, 163, 184, 0.12);
      font-size: 0.72rem; white-space: nowrap;
    }
    .sg-t-badge {
      padding: 2px 7px; border-radius: 6px; font-size: 0.64rem; font-weight: 800;
    }
    .sg-t-buy { background: rgba(16, 185, 129, 0.2); color: #34d399; border: 1px solid rgba(16, 185, 129, 0.35); }
    .sg-t-wait { background: rgba(245, 158, 11, 0.2); color: #fbbf24; border: 1px solid rgba(245, 158, 11, 0.35); }
    .sg-t-sell { background: rgba(244, 63, 94, 0.2); color: #fb7185; border: 1px solid rgba(244, 63, 94, 0.35); }

    body.cp-locked .sg-dash-banner { filter: grayscale(0.95) saturate(0.2); opacity: 0.78; box-shadow: none; }
    body.cp-locked .sg-dash-banner:hover { filter: grayscale(0.15) saturate(0.95); opacity: 0.98; box-shadow: var(--shadow-md); }
    .sg-dash-banner h3 { font-size: 1.38rem; font-weight: 900; margin: 8px 0 6px; }
    .sg-dash-banner p { font-size: 0.9rem; color: rgba(255,255,255,0.86); margin-bottom: 14px; max-width: 580px; }
    .sg-mini-cards { display: grid; grid-template-columns: 1fr 1fr; gap: 9px; }
    .sg-mini-pill { background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.16); border-radius: 13px; padding: 11px 13px; font-family: var(--font-mono); direction: ltr; }
    body.cp-locked .sg-dash-banner { filter: grayscale(0.95) saturate(0.2); opacity: 0.78; box-shadow: none; }
    body.cp-locked .sg-dash-banner:hover { filter: grayscale(0.15) saturate(0.95); opacity: 0.98; box-shadow: var(--shadow-md); }

    .sg-hero {
      background: linear-gradient(125deg, #0b1120 0%, #1e3a8a 52%, #065f46 100%);
      border-radius: var(--radius-xl); padding: 24px 28px; color: #fff;
      display: flex; align-items: center; justify-content: space-between; gap: 18px; flex-wrap: wrap;
      margin-bottom: 16px; box-shadow: var(--shadow-md);
    }
    .sg-hero h1 { font-size: clamp(1.36rem, 2.4vw, 1.9rem); font-weight: 900; margin: 8px 0 6px; }
    .sg-hero p { color: rgba(255,255,255,0.88); font-size: 0.9rem; max-width: 660px; }

    /* Search Any Coin Bar */
    .sg-search-card {
      background: var(--bg-surface); border: 1.5px solid var(--blue-border);
      border-radius: 18px; padding: 16px 18px; margin-bottom: 14px;
      box-shadow: var(--shadow-xs); position: relative;
    }
    .sg-search-row { display: flex; gap: 9px; flex-wrap: wrap; align-items: center; }
    .sg-search-wrap { position: relative; flex: 1; min-width: 220px; }
    .sg-suggest {
      display: none; position: absolute; top: calc(100% + 5px); right: 0; left: 0; z-index: 40;
      background: var(--bg-surface); border: 1px solid var(--border-strong); border-radius: 12px;
      max-height: 220px; overflow-y: auto; box-shadow: var(--shadow-md); padding: 6px;
    }
    .sg-suggest.open { display: flex; flex-wrap: wrap; gap: 5px; }
    .sg-sug-btn {
      padding: 5px 10px; border-radius: 8px; border: 1px solid var(--border);
      background: var(--bg-subtle); color: var(--text-primary);
      font-family: var(--font-mono); font-size: 0.77rem; font-weight: 800; cursor: pointer;
    }
    .sg-sug-btn:hover { background: var(--blue-soft); border-color: var(--blue); color: var(--blue); }
    .sg-quick-chips { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 10px; align-items: center; }
    .sg-qchip {
      padding: 4px 10px; border-radius: 999px; border: 1px solid var(--border);
      background: var(--bg-subtle); color: var(--text-secondary);
      font-family: var(--font-mono); font-size: 0.72rem; font-weight: 800; cursor: pointer;
    }
    .sg-qchip:hover { border-color: var(--blue); color: var(--blue); }

    .sg-tabs { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 14px; }
    .sg-tab {
      display: inline-flex; align-items: center; gap: 7px; padding: 10px 15px; border-radius: 12px;
      border: 1px solid var(--border); background: var(--bg-surface); color: var(--text-secondary);
      font-family: inherit; font-size: 0.84rem; font-weight: 800; cursor: pointer;
    }
    .sg-tab.active { background: var(--emerald); color: #fff; border-color: var(--emerald); box-shadow: 0 6px 16px -6px rgba(5,150,105,0.5); }
    .sg-panel { display: none; }
    .sg-panel.active { display: block; animation: viewFade 0.24s ease; }

    .sg-toolbar {
      background: var(--bg-surface); border: 1px solid var(--border); border-radius: 16px;
      padding: 13px 16px; margin-bottom: 16px;
      display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap;
    }
    .sg-tf-grp { display: flex; gap: 5px; flex-wrap: wrap; }
    .sg-tf-btn {
      padding: 7px 12px; border-radius: 9px; border: 1px solid var(--border);
      background: var(--bg-subtle); color: var(--text-secondary);
      font-family: var(--font-mono); font-size: 0.79rem; font-weight: 800; cursor: pointer;
    }
    .sg-tf-btn.active { background: var(--blue); color: #fff; border-color: var(--blue); }

    .sg-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(288px, 1fr)); gap: 14px; }
    .sg-card {
      background: var(--bg-surface); border: 1.5px solid var(--border);
      border-radius: 18px; padding: 15px; display: flex; flex-direction: column; gap: 9px;
      cursor: pointer; box-shadow: var(--shadow-xs);
      transition: transform 0.2s ease, box-shadow 0.2s ease; position: relative;
    }
    .sg-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-md); }
    .sg-card.buy { border-color: var(--emerald-border); }
    .sg-card.sell { border-color: var(--rose-border); }
    .sg-card.wait { border-color: var(--amber-border); }
    .sg-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
    .sg-coin-id { display: flex; align-items: center; gap: 10px; }
    .sg-coin-badge {
      width: 38px; height: 38px; border-radius: 12px; display: grid; place-items: center;
      color: #fff; font-family: var(--font-mono); font-size: 1.02rem; font-weight: 900; flex-shrink: 0;
    }
    .sg-price-row { display: flex; justify-content: space-between; align-items: baseline; }
    .sg-price { font-family: var(--font-mono); font-size: 1.2rem; font-weight: 900; direction: ltr; }
    .sg-meter { height: 7px; border-radius: 99px; background: var(--bg-muted); overflow: hidden; }
    .sg-meter-fill { height: 100%; border-radius: 99px; transition: width 0.45s ease; }
    .sg-levels {
      display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px;
      background: var(--bg-subtle); border: 1px solid var(--border);
      border-radius: 11px; padding: 8px; font-family: var(--font-mono); font-size: 0.71rem; direction: ltr; text-align: center;
    }
    .sg-levels span { display: block; color: var(--text-muted); font-size: 0.64rem; font-weight: 700; }
    .sg-ind-pills { display: flex; gap: 5px; flex-wrap: wrap; font-family: var(--font-mono); font-size: 0.68rem; direction: ltr; }
    .sg-ind-pill { padding: 3px 7px; border-radius: 6px; background: var(--bg-muted); color: var(--text-secondary); font-weight: 700; }
    .sg-unpin {
      position: absolute; top: -7px; left: -7px; width: 22px; height: 22px; border-radius: 50%;
      background: var(--rose); color: #fff; border: 2px solid var(--bg-surface);
      font-size: 0.7rem; font-weight: 900; display: grid; place-items: center; cursor: pointer;
    }

    .sg-table-wrap { overflow-x: auto; border: 1px solid var(--border); border-radius: 16px; background: var(--bg-surface); }
    .sg-table { width: 100%; border-collapse: collapse; min-width: 680px; font-size: 0.83rem; }
    .sg-table th, .sg-table td { padding: 11px 13px; text-align: center; border-bottom: 1px solid var(--border); }
    .sg-table th { background: var(--bg-subtle); color: var(--text-muted); font-family: var(--font-mono); font-size: 0.74rem; font-weight: 800; }
    .sg-table td:first-child, .sg-table th:first-child { text-align: right; }
    .sg-table tbody tr:last-child td { border-bottom: none; }

    /* Deep Multi-Chart Modal */
    .sg-modal-bg {
      display: none; position: fixed; inset: 0; z-index: 185;
      background: rgba(15,23,42,0.75); backdrop-filter: blur(5px);
      padding: 14px; align-items: center; justify-content: center; overflow-y: auto;
    }
    .sg-modal-bg.open { display: flex; }
    .sg-modal {
      background: var(--bg-surface); border: 1px solid var(--border);
      border-radius: 22px; max-width: 1080px; width: 100%; padding: 22px;
      box-shadow: var(--shadow-lg); max-height: 94vh; overflow-y: auto; animation: viewFade 0.22s ease;
    }
    .sg-mgrid { display: grid; grid-template-columns: 1.38fr 0.62fr; gap: 16px; align-items: start; }
    .sg-chart-stack { display: flex; flex-direction: column; gap: 8px; }
    .sg-chart-box {
      background: var(--bg-subtle); border: 1px solid var(--border);
      border-radius: 13px; padding: 10px 10px 6px;
    }
    .sg-chart-lbl {
      display: flex; justify-content: space-between; align-items: center;
      font-family: var(--font-mono); font-size: 0.7rem; font-weight: 800; color: var(--text-muted);
      margin-bottom: 4px; direction: ltr;
    }
    .sg-chart-svg { width: 100%; height: auto; display: block; }
    .sg-ov-row { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 8px; }
    .sg-ov-btn {
      padding: 4px 10px; border-radius: 8px; border: 1px solid var(--border);
      background: var(--bg-surface); color: var(--text-secondary);
      font-family: var(--font-mono); font-size: 0.71rem; font-weight: 800; cursor: pointer;
    }
    .sg-ov-btn.active { background: var(--blue-soft); border-color: var(--blue); color: var(--blue); }

    /* Factor Weight Bars */
    .sg-factor-row {
      padding: 9px 11px; border-radius: 10px; background: var(--bg-subtle);
      border: 1px solid var(--border); margin-bottom: 7px; font-size: 0.8rem;
    }
    .sg-factor-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 4px; }
    .sg-factor-bar { height: 5px; border-radius: 99px; background: var(--bg-muted); overflow: hidden; margin-bottom: 5px; }
    .sg-factor-fill { height: 100%; border-radius: 99px; }

    .sg-why-box {
      padding: 14px 16px; border-radius: 14px; margin-bottom: 12px;
      border: 1px solid var(--border); background: var(--bg-subtle);
    }
    .sg-why-box.buy { background: var(--emerald-soft); border-color: var(--emerald-border); }
    .sg-why-box.sell { background: var(--rose-soft); border-color: var(--rose-border); }
    .sg-why-box.wait { background: var(--amber-soft); border-color: var(--amber-border); }
    .sg-why-box ul { padding-right: 17px; font-size: 0.82rem; color: var(--text-primary); line-height: 1.72; margin-top: 6px; }
    .sg-plan-row { display: flex; justify-content: space-between; font-size: 0.81rem; padding: 6px 0; border-bottom: 1px dashed var(--border); }
    .sg-plan-row:last-child { border-bottom: none; }
    .sg-sub-charts { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }

    @media (max-width: 960px) { .sg-dash-banner, .sg-mgrid, .sg-sub-charts { grid-template-columns: 1fr; } }
  `;
  document.head.appendChild(style);

  /* =====================================================================
     1. Dashboard Banner & Sidebar Entry
  ===================================================================== */
  const anchor = document.getElementById('vdDashSection') || document.getElementById('exDashSection') || document.getElementById('chaptersSection');
  if (anchor && !document.getElementById('sgDashSection')) {
    const sec = document.createElement('div');
    sec.className = 'sg-dash-sec';
    sec.id = 'sgDashSection';
sec.innerHTML = `
      <div class="dash-sec-head">
        <div>
          <h2>بخش چهارم: مرکز سیگنال‌های زنده هوشمند (Live Signals)</h2>
          <p>تحلیل کمی و زنده هر ارز دلخواه با ۴ چارت همزمان، امتیاز ۷ شاخص و توضیح شفاف دلیل خرید، فروش یا صبر!</p>
        </div>
        <span class="chip chip-emerald"><span class="live-dot"></span>داده زنده • ۴ تایم‌فریم</span>
      </div>
      <div class="sg-dash-banner" id="sgDashBanner">
        <img class="sg-banner-bg-img" src="https://images.unsplash.com/photo-1718157582118-f04597eaae56?w=1000&q=75&auto=format&fit=crop" alt="" loading="lazy" onerror="this.remove()" />
        <div class="sg-banner-scrim"></div>

        <div class="sg-banner-content">
          <span class="chip" style="background:rgba(16,185,129,0.2);color:#a7f3d0;border:1px solid rgba(16,185,129,0.42)">
            <span class="live-dot"></span>
            اسکنر چندچارت • Binance / Bybit / OKX
          </span>
          <h3>جستجو و تحلیل زنده هر ارز با ۴ چارت و دلیل دقیق تصمیم</h3>
          <p>
            نماد هر ارز دلخواه مثل <span class="ltr mono" style="color:#a7f3d0;font-weight:700">BTC, PEPE, SUI, LINK, AVAX, TON</span> را جستجو کنید تا فوری <strong>چارت کندلی ۵۵ کندله</strong> همراه با <span class="ltr mono">EMA / Bollinger / Volume / RSI / MACD</span>، امتیاز ۷ عامل و <strong>دلیل خرید، فروش یا صبر</strong> را ببینید.
          </p>
          <div class="sg-spec-pills">
            <span class="sg-spec-pill">100+ جفت‌ارز USDT</span>
            <span class="sg-spec-pill">۴ چارت همزمان</span>
            <span class="sg-spec-pill">۷ شاخص ریاضی</span>
            <span class="sg-spec-pill ltr mono">15m • 1H • 4H • 1D</span>
          </div>
          <span class="btn btn-white btn-sm">باز کردن اسکنر سیگنال‌ها<svg class="icon icon-sm"><use href="#i-arrow-left"></use></svg></span>
        </div>

        <div class="sg-banner-visual">
          <div class="sg-term">
            <div class="sg-term-top">
              <span style="display:flex;align-items:center;gap:6px;color:#34d399">
                <span class="live-dot" style="width:6px;height:6px"></span>
                QUANT SCANNER v2.0
              </span>
              <span style="color:#94a3b8">LIVE ENGINE</span>
            </div>
            <div class="sg-term-chart">
              <div class="sg-scan-beam"></div>
              <svg viewBox="0 0 320 96" fill="none">
                <path d="M8 24H312M8 50H312M8 76H312" stroke="rgba(148,163,184,0.12)" stroke-dasharray="3 4"/>
                <!-- Mini candlesticks -->
                <line x1="22" y1="54" x2="22" y2="82" stroke="#10b981" stroke-width="1.5"/><rect x="17" y="60" width="10" height="16" rx="1.5" fill="#10b981"/>
                <line x1="46" y1="48" x2="46" y2="74" stroke="#10b981" stroke-width="1.5"/><rect x="41" y="54" width="10" height="14" rx="1.5" fill="#10b981"/>
                <line x1="70" y1="52" x2="70" y2="78" stroke="#f43f5e" stroke-width="1.5"/><rect x="65" y="58" width="10" height="12" rx="1.5" fill="#f43f5e"/>
                <line x1="94" y1="42" x2="94" y2="70" stroke="#10b981" stroke-width="1.5"/><rect x="89" y="48" width="10" height="16" rx="1.5" fill="#10b981"/>
                <line x1="118" y1="36" x2="118" y2="62" stroke="#10b981" stroke-width="1.5"/><rect x="113" y="42" width="10" height="15" rx="1.5" fill="#10b981"/>
                <line x1="142" y1="40" x2="142" y2="68" stroke="#f43f5e" stroke-width="1.5"/><rect x="137" y="46" width="10" height="14" rx="1.5" fill="#f43f5e"/>
                <line x1="166" y1="34" x2="166" y2="64" stroke="#10b981" stroke-width="1.5"/><rect x="161" y="40" width="10" height="18" rx="1.5" fill="#10b981"/>
                <line x1="190" y1="26" x2="190" y2="54" stroke="#10b981" stroke-width="1.5"/><rect x="185" y="32" width="10" height="15" rx="1.5" fill="#10b981"/>
                <line x1="214" y1="30" x2="214" y2="58" stroke="#f43f5e" stroke-width="1.5"/><rect x="209" y="36" width="10" height="11" rx="1.5" fill="#f43f5e"/>
                <line x1="238" y1="20" x2="238" y2="48" stroke="#10b981" stroke-width="1.5"/><rect x="233" y="25" width="10" height="17" rx="1.5" fill="#10b981"/>
                <line x1="262" y1="16" x2="262" y2="40" stroke="#10b981" stroke-width="1.5"/><rect x="257" y="20" width="10" height="14" rx="1.5" fill="#10b981"/>
                <line x1="286" y1="12" x2="286" y2="34" stroke="#38bdf8" stroke-width="1.5"/><rect x="281" y="16" width="10" height="12" rx="1.5" fill="#38bdf8"/>
                <!-- EMA overlays -->
                <path d="M16 70 Q90 54 166 44 T290 22" stroke="#38bdf8" stroke-width="2" fill="none" stroke-linecap="round"/>
                <path d="M16 78 Q100 66 176 54 T290 36" stroke="#fbbf24" stroke-width="1.5" fill="none" stroke-dasharray="4 3" opacity="0.85"/>
                <!-- Entry / SL guide -->
                <line x1="8" y1="22" x2="312" y2="22" stroke="#34d399" stroke-width="1" stroke-dasharray="3 3" opacity="0.65"/>
              </svg>
            </div>
            <div class="sg-term-rows">
              <div class="sg-term-row">
                <span style="color:#fff;font-weight:800">BTC/USDT <span style="color:#64748b;font-weight:600">4H</span></span>
                <span style="color:#94a3b8">EMA + RSI + MACD</span>
                <span class="sg-t-badge sg-t-buy">ATR PLAN</span>
              </div>
              <div class="sg-term-row">
                <span style="color:#fff;font-weight:800">ETH/USDT <span style="color:#64748b;font-weight:600">1D</span></span>
                <span style="color:#94a3b8">7-Factor Score</span>
                <span class="sg-t-badge sg-t-wait">MTF CHECK</span>
              </div>
              <div class="sg-term-row">
                <span style="color:#fff;font-weight:800">ANY COIN <span style="color:#64748b;font-weight:600">15m–1D</span></span>
                <span style="color:#94a3b8">Live Candles</span>
                <span class="sg-t-badge sg-t-sell">SL / TP</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
    anchor.parentNode.insertBefore(sec, anchor.nextSibling);
    document.getElementById('sgDashBanner').addEventListener('click', () => {
      if (document.body.classList.contains('cp-locked') && typeof window.openUnlockModal === 'function') {
        return window.openUnlockModal('unlock', 'مرکز سیگنال‌های زنده هوشمند');
      }
      openSignalsHub();
    });
  }

  const sideHubsNav = document.getElementById('sideHubsNav');
  if (sideHubsNav && !document.getElementById('navHub-signals')) {
    const sb = document.createElement('button');
    sb.className = 'side-item';
    sb.id = 'navHub-signals';
    sb.innerHTML = `<span class="side-item-left"><svg class="icon icon-sm"><use href="#i-zap"></use></svg><span class="side-item-text">سیگنال‌های زنده</span></span><span class="chip chip-emerald" style="font-size:0.62rem;padding:2px 6px">زنده</span>`;
    sb.addEventListener('click', () => {
      if (document.body.classList.contains('cp-locked') && typeof window.openUnlockModal === 'function') {
        return window.openUnlockModal('unlock', 'مرکز سیگنال‌های زنده هوشمند');
      }
      openSignalsHub();
    });
    sideHubsNav.prepend(sb);
  }

  /* =====================================================================
     2. Build Dedicated #viewSignalsHub Workspace
  ===================================================================== */
  const contentPad = document.querySelector('.content-pad');
  const view = document.createElement('section');
  view.className = 'view';
  view.id = 'viewSignalsHub';

  view.innerHTML = `
    <div class="sg-hero">
      <div>
        <span class="chip" style="background:rgba(16,185,129,0.22);color:#a7f3d0;border:1px solid rgba(16,185,129,0.4)">
          <span class="live-dot"></span>
          Live Multi-Chart Quantitative Scanner
        </span>
        <h1>مرکز سیگنال‌های زنده (تحلیل هر ارز دلخواه!)</h1>
        <p>نام هر ارزی را جستجو کنید تا فوری <strong>۴ چارت زنده</strong> (کندل + EMA/BB، حجم، RSI و MACD)، امتیاز ۷ عامل و <strong>توضیح شفاف دلیل خرید، فروش یا صبر</strong> همراه با سطوح دقیق <strong>Entry / SL / TP</strong> را ببینید.</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button class="btn btn-white btn-sm" id="sgRefreshBtn"><svg class="icon icon-sm"><use href="#i-refresh"></use></svg>اسکن مجدد الان</button>
        <button class="btn btn-sm" id="sgAutoBtn" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.3)">Auto: 60s ON</button>
      </div>
    </div>

    <!-- Search ANY Coin Card -->
    <div class="sg-search-card">
      <div style="font-size:0.84rem;font-weight:800;margin-bottom:8px;display:flex;align-items:center;gap:7px">
        <svg class="icon icon-sm" style="color:var(--blue)"><use href="#i-globe"></use></svg>
        جستجوی زنده سیگنال هر ارز دلخواه (همه جفت‌ارزهای USDT)
      </div>
      <div class="sg-search-row">
        <div class="sg-search-wrap">
          <input id="sgSearchInput" class="input mono" placeholder="نام ارز را بنویسید (مثلاً: PEPE, SUI, AVAX, LINK, TON, ARB, NEAR)..." autocomplete="off" />
          <div class="sg-suggest" id="sgSuggestBox"></div>
        </div>
        <select id="sgSearchTf" class="input mono" style="width:auto;min-width:95px">
          <option value="15m">15m</option>
          <option value="1h">1H</option>
          <option value="4h" selected>4H</option>
          <option value="1d">1D</option>
        </select>
        <button class="btn btn-primary btn-sm" id="sgSearchBtn">تحلیل و نمایش سیگنال</button>
      </div>
      <div class="sg-quick-chips">
        <span style="font-size:0.74rem;color:var(--text-muted);font-weight:700">جستجوی سریع:</span>
        ${['PEPE','SUI','AVAX','LINK','ARB','OP','NEAR','AAVE','LTC','TON','WIF','UNI'].map(c => `<button class="sg-qchip" data-sgq="${c}">${c}</button>`).join('')}
      </div>
    </div>

    <div class="callout amber" style="margin:0 0 14px">
      <svg class="icon" style="color:var(--amber);margin-top:2px"><use href="#i-alert"></use></svg>
      <div>
        <h4>شفافیت کامل و مدیریت ریسک</h4>
        <p>این سیستم آینده را ۱۰۰٪ پیش‌بینی نمی‌کند؛ تمام تصمیم‌ها از روی <strong>داده‌های واقعی کندل‌ها و ۷ شاخص ریاضی</strong> محاسبه می‌شوند. همیشه دلیل <strong>BUY / SELL / WAIT</strong> را بخوانید و با <strong>Stop-Loss و حداکثر ریسک ۱٪–۲٪</strong> معامله کنید.</p>
      </div>
    </div>

    <div class="sg-tabs">
      <button class="sg-tab active" data-sgtab="cards"><svg class="icon icon-sm"><use href="#i-zap"></use></svg>سیگنال‌های زنده</button>
      <button class="sg-tab" data-sgtab="matrix"><svg class="icon icon-sm"><use href="#i-layers"></use></svg>ماتریس هم‌ترازی (4 TF)</button>
      <button class="sg-tab" data-sgtab="log"><svg class="icon icon-sm"><use href="#i-book"></use></svg>تاریخچه ذخیره‌شده (<span id="sgLogCnt">0</span>)</button>
    </div>

    <!-- TAB 1: Cards -->
    <div class="sg-panel active" id="sgPanel-cards">
      <div class="sg-toolbar">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <span style="font-size:0.8rem;font-weight:800;color:var(--text-muted)">Timeframe:</span>
          <div class="sg-tf-grp">
            <button class="sg-tf-btn" data-sgtf="15m">15m</button>
            <button class="sg-tf-btn" data-sgtf="1h">1H</button>
            <button class="sg-tf-btn active" data-sgtf="4h">4H</button>
            <button class="sg-tf-btn" data-sgtf="1d">1D</button>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
          <button class="sg-tf-btn active" data-sgflt="all">All</button>
          <button class="sg-tf-btn" data-sgflt="buy">BUY</button>
          <button class="sg-tf-btn" data-sgflt="sell">SELL</button>
          <button class="sg-tf-btn" data-sgflt="wait">WAIT</button>
          <span class="chip chip-muted mono" id="sgMetaChip">—</span>
        </div>
      </div>
      <div class="sg-grid" id="sgGrid"></div>
    </div>

    <!-- TAB 2: Matrix -->
    <div class="sg-panel" id="sgPanel-matrix">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px">
        <p style="font-size:0.85rem;color:var(--text-secondary)">قوی‌ترین سیگنال‌ها وقتی هستند که <strong>۳ یا ۴ تایم‌فریم همزمان</strong> هم‌جهت باشند!</p>
        <button class="btn btn-secondary btn-sm" id="sgLoadMatrixBtn"><svg class="icon icon-sm"><use href="#i-refresh"></use></svg>بروزرسانی ماتریس</button>
      </div>
      <div class="sg-table-wrap" id="sgMatrixWrap"><div style="padding:24px;text-align:center;color:var(--text-muted)">در حال اسکن ۴ تایم‌فریم...</div></div>
    </div>

    <!-- TAB 3: Log -->
    <div class="sg-panel" id="sgPanel-log">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px">
        <p style="font-size:0.85rem;color:var(--text-secondary)">سیگنال‌های ثبت‌شده جهت بررسی واقعی دقت در روزهای آینده.</p>
        <button class="btn btn-rose btn-sm" id="sgClearLog">پاک کردن تاریخچه</button>
      </div>
      <div class="sg-table-wrap" id="sgLogWrap"></div>
    </div>
  `;
  contentPad.appendChild(view);

  const modalBg = document.createElement('div');
  modalBg.className = 'sg-modal-bg';
  modalBg.innerHTML = `<div class="sg-modal" id="sgModalBody"></div>`;
  document.body.appendChild(modalBg);
  modalBg.addEventListener('click', e => { if (e.target === modalBg) modalBg.classList.remove('open'); });

  /* =====================================================================
     4 Synchronized REAL-DATA SVG Charts Builders
  ===================================================================== */
  function buildMainChartSvg(it) {
    const arr = it.chart || [];
    if (!arr.length) return '';
    const W = 620, H = 250, padL = 10, padR = 76, padT = 16, padB = 18;
    const plotW = W - padL - padR, plotH = H - padT - padB;
    const vals = arr.flatMap(c => [c.h, c.l]);
    if (overlayEma) arr.forEach(c => vals.push(c.e20, c.e50));
    if (overlayBB) arr.forEach(c => vals.push(c.bbU, c.bbL));
    if (overlaySR) vals.push(it.indicators.swingHigh, it.indicators.swingLow);
    if (it.plan.side !== 'WAIT') vals.push(it.plan.sl, it.plan.tp1);
    const hi = Math.max(...vals), lo = Math.min(...vals);
    const span = Math.max(it.price * 0.004, hi - lo);
    const yAt = v => padT + (1 - (v - lo) / span) * plotH;
    const stepX = plotW / arr.length;
    const cw = Math.max(3.5, stepX * 0.56);
    const xAt = i => padL + i * stepX + stepX / 2;

    const grid = [0, 0.25, 0.5, 0.75, 1].map(f => {
      const val = lo + span * f, y = yAt(val);
      return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="var(--border)" stroke-dasharray="3 4"/><text x="${W - padR + 5}" y="${(y + 3).toFixed(1)}" font-family="JetBrains Mono" font-size="8.5" fill="var(--text-muted)">${fmtP(val).replace('$','')}</text>`;
    }).join('');

    let bbSvg = '';
    if (overlayBB) {
      const uPts = arr.map((c, i) => `${xAt(i).toFixed(1)},${yAt(c.bbU).toFixed(1)}`);
      const lPts = arr.map((c, i) => `${xAt(i).toFixed(1)},${yAt(c.bbL).toFixed(1)}`).reverse();
      bbSvg = `<polygon points="${uPts.concat(lPts).join(' ')}" fill="#6366f1" fill-opacity="0.09"/>
        <polyline points="${uPts.join(' ')}" fill="none" stroke="#6366f1" stroke-width="1" opacity="0.55" stroke-dasharray="3 3"/>
        <polyline points="${arr.map((c, i) => `${xAt(i).toFixed(1)},${yAt(c.bbL).toFixed(1)}`).join(' ')}" fill="none" stroke="#6366f1" stroke-width="1" opacity="0.55" stroke-dasharray="3 3"/>`;
    }

    let emaSvg = '';
    if (overlayEma) {
      const mkP = k => arr.map((c, i) => `${i === 0 ? 'M' : 'L'}${xAt(i).toFixed(1)} ${yAt(c[k] ?? c.c).toFixed(1)}`).join(' ');
      emaSvg = `<path d="${mkP('e100')}" fill="none" stroke="#4f46e5" stroke-width="1.3" opacity="0.7" stroke-dasharray="4 3"/>
        <path d="${mkP('e50')}" fill="none" stroke="#d97706" stroke-width="1.6"/>
        <path d="${mkP('e20')}" fill="none" stroke="#2563eb" stroke-width="1.6"/>`;
    }

    const candlesSvg = arr.map((c, i) => {
      const cx = xAt(i), bull = c.c >= c.o, col = bull ? '#059669' : '#e11d48';
      const top = yAt(Math.max(c.o, c.c)), h = Math.max(1.8, Math.abs(yAt(c.o) - yAt(c.c)));
      return `<line x1="${cx.toFixed(1)}" y1="${yAt(c.h).toFixed(1)}" x2="${cx.toFixed(1)}" y2="${yAt(c.l).toFixed(1)}" stroke="${col}" stroke-width="1.2"/><rect x="${(cx - cw/2).toFixed(1)}" y="${top.toFixed(1)}" width="${cw.toFixed(1)}" height="${h.toFixed(1)}" rx="1" fill="${col}"/>`;
    }).join('');

    const mkLine = (p, col, txt) => {
      const y = Math.max(padT + 4, Math.min(padT + plotH - 4, yAt(p)));
      return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="${col}" stroke-width="1.2" stroke-dasharray="5 3"/><rect x="${padL + 2}" y="${(y - 8).toFixed(1)}" width="38" height="13" rx="3" fill="${col}"/><text x="${padL + 21}" y="${(y + 1.5).toFixed(1)}" text-anchor="middle" font-family="JetBrains Mono" font-size="7.5" font-weight="800" fill="#fff">${txt}</text>`;
    };
    let linesSvg = '';
    if (overlaySR) {
      linesSvg += `<line x1="${padL}" y1="${yAt(it.indicators.swingHigh).toFixed(1)}" x2="${W - padR}" y2="${yAt(it.indicators.swingHigh).toFixed(1)}" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2 3"/>`;
      linesSvg += `<line x1="${padL}" y1="${yAt(it.indicators.swingLow).toFixed(1)}" x2="${W - padR}" y2="${yAt(it.indicators.swingLow).toFixed(1)}" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2 3"/>`;
    }
    if (it.plan.side !== 'WAIT') {
      linesSvg += mkLine(it.plan.tp1, '#059669', 'TP1') + mkLine(it.price, '#2563eb', 'NOW') + mkLine(it.plan.sl, '#e11d48', 'SL');
    } else {
      linesSvg += mkLine(it.price, '#d97706', 'NOW');
    }
    return `<svg class="sg-chart-svg" viewBox="0 0 ${W} ${H}">${grid}${bbSvg}${candlesSvg}${emaSvg}${linesSvg}</svg>`;
  }

  function buildVolumeSvg(it) {
    const arr = it.chart || [];
    const W = 620, H = 72, padL = 10, padR = 76, padT = 8, padB = 8;
    const plotW = W - padL - padR, plotH = H - padT - padB;
    const maxV = Math.max(...arr.map(c => c.v), it.indicators.avgVol || 1, 1);
    const stepX = plotW / arr.length, cw = Math.max(3, stepX * 0.62);
    const bars = arr.map((c, i) => {
      const cx = padL + i * stepX + stepX / 2;
      const bh = Math.max(2, (c.v / maxV) * plotH);
      const col = c.c >= c.o ? '#059669' : '#e11d48';
      return `<rect x="${(cx - cw/2).toFixed(1)}" y="${(H - padB - bh).toFixed(1)}" width="${cw.toFixed(1)}" height="${bh.toFixed(1)}" rx="1" fill="${col}" opacity="0.72"/>`;
    }).join('');
    const avgY = H - padB - ((it.indicators.avgVol || 0) / maxV) * plotH;
    return `<svg class="sg-chart-svg" viewBox="0 0 ${W} ${H}">${bars}<line x1="${padL}" y1="${avgY.toFixed(1)}" x2="${W - padR}" y2="${avgY.toFixed(1)}" stroke="#d97706" stroke-width="1.3" stroke-dasharray="4 3"/><text x="${W - padR + 5}" y="${(avgY + 3).toFixed(1)}" font-family="JetBrains Mono" font-size="8" fill="#d97706">AVG</text></svg>`;
  }

  function buildRsiSvg(it) {
    const arr = it.chart || [];
    const W = 300, H = 96, pad = 10, padR = 30;
    const plotW = W - pad - padR, plotH = H - pad * 2;
    const xAt = i => pad + (i / Math.max(1, arr.length - 1)) * plotW;
    const yAt = v => pad + (1 - Math.max(0, Math.min(100, v)) / 100) * plotH;
    const path = arr.map((c, i) => `${i === 0 ? 'M' : 'L'}${xAt(i).toFixed(1)} ${yAt(c.rsi ?? 50).toFixed(1)}`).join(' ');
    const lastRsi = arr[arr.length - 1]?.rsi ?? 50;
    const col = lastRsi >= 68 ? '#e11d48' : lastRsi <= 32 ? '#059669' : '#4f46e5';
    return `<svg class="sg-chart-svg" viewBox="0 0 ${W} ${H}">
      <rect x="${pad}" y="${yAt(100)}" width="${plotW}" height="${yAt(70) - yAt(100)}" fill="#e11d48" fill-opacity="0.08"/>
      <rect x="${pad}" y="${yAt(30)}" width="${plotW}" height="${yAt(0) - yAt(30)}" fill="#059669" fill-opacity="0.08"/>
      <line x1="${pad}" y1="${yAt(70)}" x2="${W - padR}" y2="${yAt(70)}" stroke="#e11d48" stroke-dasharray="3 3" stroke-width="0.9"/>
      <line x1="${pad}" y1="${yAt(50)}" x2="${W - padR}" y2="${yAt(50)}" stroke="var(--border-strong)" stroke-dasharray="2 3" stroke-width="0.8"/>
      <line x1="${pad}" y1="${yAt(30)}" x2="${W - padR}" y2="${yAt(30)}" stroke="#059669" stroke-dasharray="3 3" stroke-width="0.9"/>
      <path d="${path}" fill="none" stroke="${col}" stroke-width="1.9" stroke-linecap="round"/>
      <text x="${W - padR + 4}" y="${yAt(70) + 3}" font-family="JetBrains Mono" font-size="8" fill="#e11d48">70</text>
      <text x="${W - padR + 4}" y="${yAt(50) + 3}" font-family="JetBrains Mono" font-size="8" fill="var(--text-muted)">50</text>
      <text x="${W - padR + 4}" y="${yAt(30) + 3}" font-family="JetBrains Mono" font-size="8" fill="#059669">30</text>
    </svg>`;
  }

  function buildMacdSvg(it) {
    const arr = it.chart || [];
    const W = 300, H = 96, pad = 10, padR = 14;
    const plotW = W - pad - padR, plotH = H - pad * 2;
    const vals = arr.flatMap(c => [c.macd ?? 0, c.macdSig ?? 0, c.macdHist ?? 0]);
    const maxAbs = Math.max(...vals.map(Math.abs), 0.000001);
    const xAt = i => pad + (i / Math.max(1, arr.length - 1)) * plotW;
    const yAt = v => pad + (1 - (v + maxAbs) / (2 * maxAbs)) * plotH;
    const zeroY = yAt(0);
    const stepX = plotW / arr.length, bw = Math.max(2, stepX * 0.55);
    const bars = arr.map((c, i) => {
      const h = c.macdHist ?? 0, y = Math.min(zeroY, yAt(h)), bh = Math.max(1, Math.abs(yAt(h) - zeroY));
      return `<rect x="${(xAt(i) - bw/2).toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" fill="${h >= 0 ? '#059669' : '#e11d48'}" opacity="0.55"/>`;
    }).join('');
    const mPath = arr.map((c, i) => `${i === 0 ? 'M' : 'L'}${xAt(i).toFixed(1)} ${yAt(c.macd ?? 0).toFixed(1)}`).join(' ');
    const sPath = arr.map((c, i) => `${i === 0 ? 'M' : 'L'}${xAt(i).toFixed(1)} ${yAt(c.macdSig ?? 0).toFixed(1)}`).join(' ');
    return `<svg class="sg-chart-svg" viewBox="0 0 ${W} ${H}">
      <line x1="${pad}" y1="${zeroY.toFixed(1)}" x2="${W - padR}" y2="${zeroY.toFixed(1)}" stroke="var(--border-strong)" stroke-width="0.9"/>
      ${bars}
      <path d="${mPath}" fill="none" stroke="#2563eb" stroke-width="1.5"/>
      <path d="${sPath}" fill="none" stroke="#d97706" stroke-width="1.3"/>
    </svg>`;
  }

  /* =====================================================================
     Search ANY Coin + Autocomplete
  ===================================================================== */
  const searchInput = document.getElementById('sgSearchInput');
  const suggestBox = document.getElementById('sgSuggestBox');
  let sugTimer = null;

  async function runCoinSearch(rawCoin, tfOverride = null) {
    const coin = String(rawCoin || searchInput.value || '').toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/USDT$/, '');
    if (!coin || coin.length < 2) return _toast('لطفاً نماد ارز را وارد کنید (مثلاً PEPE یا LINK)');
    const tf = tfOverride || document.getElementById('sgSearchTf').value || curTf;
    suggestBox.classList.remove('open');
    const btn = document.getElementById('sgSearchBtn');
    const oldTxt = btn.textContent;
    btn.disabled = true; btn.textContent = 'در حال تحلیل...';
    try {
      const r = await fetch(`/api/signals/coin?symbol=${encodeURIComponent(coin)}&tf=${encodeURIComponent(tf)}&refresh=1`);
      const d = await r.json();
      if (!r.ok || !d.item) {
        _toast(d.error || `${coin}/USDT پیدا نشد`);
        return;
      }
      openDetail(d.item);
    } catch {
      _toast('خطا در دریافت داده زنده ارز');
    } finally {
      btn.disabled = false; btn.textContent = oldTxt;
    }
  }

  searchInput.addEventListener('input', () => {
    clearTimeout(sugTimer);
    const q = searchInput.value.trim().toUpperCase();
    if (!q) { suggestBox.classList.remove('open'); return; }
    sugTimer = setTimeout(async () => {
      try {
        const r = await fetch(`/api/signals/coins?q=${encodeURIComponent(q)}`);
        const d = await r.json();
        if (!d.coins || !d.coins.length) { suggestBox.classList.remove('open'); return; }
        suggestBox.innerHTML = d.coins.map(c => `<button class="sg-sug-btn" data-sgsug="${c}">${c}/USDT</button>`).join('');
        suggestBox.classList.add('open');
        suggestBox.querySelectorAll('[data-sgsug]').forEach(b => b.addEventListener('click', () => {
          searchInput.value = b.dataset.sgsug;
          runCoinSearch(b.dataset.sgsug);
        }));
      } catch {}
    }, 180);
  });
  searchInput.addEventListener('keydown', e => { if (e.key === 'Enter') runCoinSearch(); });
  document.getElementById('sgSearchBtn').addEventListener('click', () => runCoinSearch());
  document.addEventListener('click', e => { if (!e.target.closest('.sg-search-wrap')) suggestBox.classList.remove('open'); });
  view.querySelectorAll('[data-sgq]').forEach(b => b.addEventListener('click', () => {
    searchInput.value = b.dataset.sgq; runCoinSearch(b.dataset.sgq);
  }));

  /* =====================================================================
     Load Main Signals + Pinned Custom Coins
  ===================================================================== */
  async function loadPinned(tf) {
    if (!pinnedCoins.length) { pinnedItems = []; return; }
    const res = await Promise.allSettled(
      pinnedCoins.map(c => fetch(`/api/signals/coin?symbol=${encodeURIComponent(c)}&tf=${encodeURIComponent(tf)}`).then(r => r.ok ? r.json() : null))
    );
    pinnedItems = res.filter(x => x.status === 'fulfilled' && x.value?.item).map(x => x.value.item);
  }

  async function loadSignals(force = false) {
    const grid = document.getElementById('sgGrid');
    if (!curItems.length) grid.innerHTML = '<div class="sub-card" style="grid-column:1/-1;text-align:center;color:var(--text-muted)">در حال دریافت کندل‌های زنده و محاسبه اندیکاتورها...</div>';
    try {
      const [mainRes] = await Promise.all([
        fetch(`/api/signals?tf=${encodeURIComponent(curTf)}${force ? '&refresh=1' : ''}`).then(r => r.json()),
        loadPinned(curTf)
      ]);
      if (!mainRes.items || !mainRes.items.length) throw new Error('empty');
      curItems = mainRes.items;
      const tStr = new Date(mainRes.updatedAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
      document.getElementById('sgMetaChip').textContent = `${mainRes.items[0].source} • ${tStr}${mainRes.fng ? ' • F&G ' + mainRes.fng : ''}`;
      renderCards();
    } catch {
      grid.innerHTML = `<div class="callout rose" style="grid-column:1/-1;margin:0"><svg class="icon" style="color:var(--rose)"><use href="#i-alert"></use></svg><div><h4>عدم دسترسی موقت به داده زنده صرافی</h4><p>مطمئن شوید کد جدید <code>/api/signals</code> در <code>index.js</code> جایگزین شده و اینترنت سرور وصل است.</p></div></div>`;
    }
  }

  function renderCards() {
    const mergedMap = new Map();
    [...pinnedItems, ...curItems].forEach(it => mergedMap.set(it.coin, it));
    const list = [...mergedMap.values()].filter(it => curFilter === 'all' || sigClass(it.signal) === curFilter);

    document.getElementById('sgGrid').innerHTML = list.length ? list.map(it => {
      const cs = COIN_STYLE[it.coin] || { bg: '#4f46e5', sym: it.coin.slice(0, 2) };
      const cls = sigClass(it.signal);
      const isPin = pinnedCoins.includes(it.coin);
      const fillCol = cls === 'buy' ? '#059669' : cls === 'sell' ? '#e11d48' : '#d97706';
      const ind = it.indicators;
      return `
        <div class="sg-card ${cls}" data-sgopen="${it.coin}">
          ${isPin ? `<button class="sg-unpin" data-sgunpin="${it.coin}" title="حذف از لیست">×</button>` : ''}
          <div class="sg-head">
            <div class="sg-coin-id">
              <span class="sg-coin-badge" style="background:${cs.bg}">${cs.sym}</span>
              <div>
                <strong class="mono" style="font-size:0.95rem">${it.sym}</strong>
                <div style="font-size:0.71rem;color:var(--text-muted)">${it.tf.toUpperCase()} • ${it.source} • ${it.marketRegime || ''}</div>
              </div>
            </div>
            <span class="chip ${sigChip(it.signal)} mono">${it.signal}</span>
          </div>
          <div class="sg-price-row">
            <span class="sg-price">${fmtP(it.price)}</span>
            <span class="mono" style="font-size:0.76rem;font-weight:800;color:${it.chgPct >= 0 ? 'var(--emerald)' : 'var(--rose)'}">${it.chgPct >= 0 ? '+' : ''}${it.chgPct.toFixed(2)}%</span>
          </div>
          <div>
            <div style="display:flex;justify-content:space-between;font-size:0.73rem;margin-bottom:4px">
              <span><strong>${it.signalFa}</strong></span>
              <span class="mono"><strong>${it.confidence}%</strong> (${it.score >= 0 ? '+' : ''}${it.score})</span>
            </div>
            <div class="sg-meter"><div class="sg-meter-fill" style="width:${it.confidence}%;background:${fillCol}"></div></div>
          </div>
          <div class="sg-levels">
            <div><span>ENTRY</span><strong>${fmtP(it.price)}</strong></div>
            <div><span>SL</span><strong style="color:var(--rose)">${fmtP(it.plan.sl)}</strong></div>
            <div><span>TP1</span><strong style="color:var(--emerald)">${fmtP(it.plan.tp1)}</strong></div>
          </div>
          <div class="sg-ind-pills">
            <span class="sg-ind-pill">RSI ${ind.rsi.toFixed(0)}</span>
            <span class="sg-ind-pill">Vol ${ind.volRatio.toFixed(1)}x</span>
            <span class="sg-ind-pill">BB ${ind.bbPos.toFixed(0)}%</span>
            <span class="sg-ind-pill">ATR ${(ind.atrPct || 0).toFixed(1)}%</span>
          </div>
        </div>
      `;
    }).join('') : '<div class="sub-card" style="grid-column:1/-1;text-align:center;color:var(--text-muted)">در حال حاضر سیگنالی در این فیلتر وجود ندارد.</div>';

    view.querySelectorAll('[data-sgunpin]').forEach(btn => btn.addEventListener('click', e => {
      e.stopPropagation();
      const c = btn.dataset.sgunpin;
      pinnedCoins = pinnedCoins.filter(x => x !== c);
      pinnedItems = pinnedItems.filter(x => x.coin !== c);
      localStorage.setItem(SG_PINNED_KEY, JSON.stringify(pinnedCoins));
      renderCards();
    }));
    view.querySelectorAll('[data-sgopen]').forEach(el => el.addEventListener('click', () => {
      const it = mergedMap.get(el.dataset.sgopen);
      if (it) openDetail(it);
    }));
  }

  /* =====================================================================
     Deep Multi-Chart Detail Modal
  ===================================================================== */
  function openDetail(it) {
    activeModalItem = it;
    const ind = it.indicators;
    const cls = sigClass(it.signal);
    const sum = it.decisionSummary || { headline: '', actionBullets: [], conditionsToFlip: [] };
    const isPinned = pinnedCoins.includes(it.coin);

    document.getElementById('sgModalBody').innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:12px;flex-wrap:wrap">
        <div>
          <div style="display:flex;gap:7px;flex-wrap:wrap;margin-bottom:5px">
            <span class="chip ${sigChip(it.signal)} mono">${it.signal} • ${it.confidence}%</span>
            <span class="chip chip-blue mono">${it.tf.toUpperCase()} • ${it.source}</span>
            <span class="chip chip-muted">${it.marketRegime || ''}</span>
            <span class="chip chip-amber">ریسک نوسان: ${it.riskLevel || 'متوسط'}</span>
          </div>
          <h2 class="mono" style="font-size:1.4rem;font-weight:900">${it.sym} — ${fmtP(it.price)}</h2>
          <div style="font-size:0.78rem;color:var(--text-muted)">
            عوامل صعودی: <strong style="color:var(--emerald)">+${it.bullPts ?? 0}</strong> | عوامل نزولی: <strong style="color:var(--rose)">-${it.bearPts ?? 0}</strong> | امتیاز خالص: <strong class="mono">${it.score >= 0 ? '+' : ''}${it.score}</strong>
          </div>
        </div>
        <div style="display:flex;gap:7px;align-items:center">
          <button class="btn ${isPinned ? 'btn-emerald' : 'btn-secondary'} btn-sm" id="sgPinBtn">${isPinned ? 'پین شده در لیست' : '+ پین در شبکه سیگنال'}</button>
          <button class="icon-btn" id="sgCloseModal"><svg class="icon icon-sm"><use href="#i-x"></use></svg></button>
        </div>
      </div>

      <!-- WHY BUY / SELL / WAIT PANEL -->
      <div class="sg-why-box ${cls}">
        <h4 style="font-size:0.96rem;font-weight:900">${sum.headline}</h4>
        <ul>${(sum.actionBullets || []).map(b => `<li>${b}</li>`).join('')}</ul>
        ${(sum.conditionsToFlip || []).length ? `<div style="margin-top:8px;padding-top:8px;border-top:1px dashed var(--border-strong);font-size:0.8rem"><strong>چه چیزی این سیگنال را تغییر می‌دهد؟</strong><ul style="margin-top:3px">${sum.conditionsToFlip.map(c => `<li>${c}</li>`).join('')}</ul></div>` : ''}
      </div>

      <div class="sg-mgrid">
        <!-- LEFT: 4 REAL SYNCHRONIZED CHARTS -->
        <div class="sg-chart-stack">
          <div class="sg-chart-box">
            <div class="sg-chart-lbl">
              <span>${it.sym} (${it.tf.toUpperCase()}) • Last 55 Real Candles</span>
              <span style="color:var(--blue)">EMA20</span>
              <span style="color:var(--amber)">EMA50</span>
              <span style="color:var(--indigo)">EMA100 / BB</span>
            </div>
            <div class="sg-ov-row">
              <button class="sg-ov-btn ${overlayEma ? 'active' : ''}" id="sgTogEma">EMA 20/50/100</button>
              <button class="sg-ov-btn ${overlayBB ? 'active' : ''}" id="sgTogBB">Bollinger Bands</button>
              <button class="sg-ov-btn ${overlaySR ? 'active' : ''}" id="sgTogSR">S/R Levels</button>
            </div>
            <div id="sgMainChartWrap">${buildMainChartSvg(it)}</div>
          </div>

          <div class="sg-chart-box">
            <div class="sg-chart-lbl"><span>Volume (Real)</span><span>Ratio: ${(ind.volRatio || 1).toFixed(2)}x AVG</span></div>
            ${buildVolumeSvg(it)}
          </div>

          <div class="sg-sub-charts">
            <div class="sg-chart-box">
              <div class="sg-chart-lbl"><span>RSI (14)</span><span>${(ind.rsi || 50).toFixed(1)}</span></div>
              ${buildRsiSvg(it)}
            </div>
            <div class="sg-chart-box">
              <div class="sg-chart-lbl"><span>MACD (12, 26, 9)</span><span>Hist: ${(ind.macdHist || 0).toFixed(it.price < 1 ? 6 : 2)}</span></div>
              ${buildMacdSvg(it)}
            </div>
          </div>
        </div>

        <!-- RIGHT: TRADE PLAN + FACTOR BREAKDOWN -->
        <div>
          <div class="sub-card" style="padding:14px;margin-bottom:10px">
            <h4 style="margin-bottom:6px;font-size:0.9rem">نقشه معامله پیشنهادی (ATR 14)</h4>
            <div class="sg-plan-row"><span>Side</span><strong class="mono">${it.plan.side}</strong></div>
            <div class="sg-plan-row"><span>Entry Zone</span><strong class="mono">${fmtP(it.plan.entryLow)} - ${fmtP(it.plan.entryHigh)}</strong></div>
            <div class="sg-plan-row"><span>Stop-Loss (SL)</span><strong class="mono" style="color:var(--rose)">${fmtP(it.plan.sl)} (-${it.plan.riskPctMove.toFixed(2)}%)</strong></div>
            <div class="sg-plan-row"><span>TP1 (1:1.5)</span><strong class="mono" style="color:var(--emerald)">${fmtP(it.plan.tp1)}</strong></div>
            <div class="sg-plan-row"><span>TP2 (1:2.5)</span><strong class="mono" style="color:var(--emerald)">${fmtP(it.plan.tp2)}</strong></div>
            <div class="sg-plan-row"><span>TP3 (1:3.5)</span><strong class="mono" style="color:var(--emerald)">${fmtP(it.plan.tp3)}</strong></div>
            <div class="sg-plan-row"><span>Support / Resist</span><strong class="mono">${fmtP(ind.swingLow)} / ${fmtP(ind.swingHigh)}</strong></div>
          </div>

          <h4 style="font-size:0.88rem;font-weight:800;margin-bottom:7px">وزن و امتیاز هر عامل (۷ شاخص زنده):</h4>
          ${(it.factorBreakdown || []).map(f => {
            const col = f.dir === 'bull' ? '#059669' : f.dir === 'bear' ? '#e11d48' : '#d97706';
            const pct = Math.min(100, Math.max(6, (Math.abs(f.points) / f.maxPoints) * 100));
            return `
              <div class="sg-factor-row">
                <div class="sg-factor-top">
                  <strong>${f.name}</strong>
                  <span class="mono" style="color:${col};font-weight:800">${f.points > 0 ? '+' : ''}${f.points} (${f.value})</span>
                </div>
                <div class="sg-factor-bar"><div class="sg-factor-fill" style="width:${pct}%;background:${col}"></div></div>
                <div style="font-size:0.75rem;color:var(--text-secondary);line-height:1.55">${f.explanation}</div>
              </div>
            `;
          }).join('')}

          <button class="btn btn-primary btn-sm" id="sgSaveBtn" style="width:100%;margin-top:8px"><svg class="icon icon-sm"><use href="#i-book"></use></svg>ثبت در تاریخچه سیگنال‌های من</button>
        </div>
      </div>
    `;
    modalBg.classList.add('open');

    document.getElementById('sgCloseModal').addEventListener('click', () => modalBg.classList.remove('open'));
    document.getElementById('sgTogEma').addEventListener('click', () => { overlayEma = !overlayEma; openDetail(activeModalItem); });
    document.getElementById('sgTogBB').addEventListener('click', () => { overlayBB = !overlayBB; openDetail(activeModalItem); });
    document.getElementById('sgTogSR').addEventListener('click', () => { overlaySR = !overlaySR; openDetail(activeModalItem); });

    document.getElementById('sgPinBtn').addEventListener('click', () => {
      if (pinnedCoins.includes(it.coin)) {
        pinnedCoins = pinnedCoins.filter(c => c !== it.coin);
        pinnedItems = pinnedItems.filter(x => x.coin !== it.coin);
      } else {
        pinnedCoins.unshift(it.coin);
        pinnedItems.unshift(it);
      }
      localStorage.setItem(SG_PINNED_KEY, JSON.stringify(pinnedCoins.slice(0, 12)));
      renderCards(); openDetail(it);
      _toast(pinnedCoins.includes(it.coin) ? `${it.sym} در لیست سیگنال‌ها پین شد` : `${it.sym} از لیست برداشته شد`);
    });

    document.getElementById('sgSaveBtn').addEventListener('click', () => {
      savedLog.unshift({
        ts: new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
        sym: it.sym, tf: it.tf, signal: it.signal, price: it.price, sl: it.plan.sl, tp1: it.plan.tp1, score: it.score
      });
      localStorage.setItem(SG_SAVED_KEY, JSON.stringify(savedLog.slice(0, 60)));
      renderLog(); _toast(`${it.sym} (${it.signal}) در تاریخچه ثبت شد`);
    });
  }

  /* =====================================================================
     Multi-Timeframe Alignment Matrix & Signal Log
  ===================================================================== */
  async function loadMatrix() {
    const wrap = document.getElementById('sgMatrixWrap');
    wrap.innerHTML = '<div style="padding:24px;text-align:center;color:var(--text-muted)">در حال اسکن زنده ۸ ارز در ۴ تایم‌فریم...</div>';
    try {
      const r = await fetch('/api/signals/matrix');
      const d = await r.json();
      if (!d.matrix || !d.matrix.length) throw new Error();
      wrap.innerHTML = `<table class="sg-table"><thead><tr><th>Pair / Price</th><th>15m</th><th>1H</th><th>4H</th><th>1D</th><th>Overall Alignment</th></tr></thead><tbody>
        ${d.matrix.map(row => {
          const cell = tf => { const x = row.tfs[tf]; if (!x) return '<td>—</td>'; return `<td><span class="chip ${sigChip(x.signal)} mono">${x.signal.replace('STRONG ', 'S. ')} (${x.score >= 0 ? '+' : ''}${x.score})</span></td>`; };
          const avgSig = row.avgScore >= 25 ? 'STRONG ALIGN BUY' : row.avgScore >= 10 ? 'BULL BIAS' : row.avgScore <= -25 ? 'STRONG ALIGN SELL' : row.avgScore <= -10 ? 'BEAR BIAS' : 'MIXED / WAIT';
          const avgCls = row.avgScore >= 10 ? 'chip-emerald' : row.avgScore <= -10 ? 'chip-rose' : 'chip-amber';
          return `<tr style="cursor:pointer" data-sgmcoin="${row.coin}"><td><strong class="mono">${row.sym}</strong><div class="mono" style="font-size:0.72rem;color:var(--text-muted)">${fmtP(row.price)}</div></td>${cell('15m')}${cell('1h')}${cell('4h')}${cell('1d')}<td><span class="chip ${avgCls} mono">${avgSig}</span></td></tr>`;
        }).join('')}
      </tbody></table>`;
      wrap.querySelectorAll('[data-sgmcoin]').forEach(tr => tr.addEventListener('click', () => runCoinSearch(tr.dataset.sgmcoin, '4h')));
    } catch {
      wrap.innerHTML = '<div style="padding:20px;text-align:center;color:var(--rose)">دریافت ماتریس زنده انجام نشد.</div>';
    }
  }

  function renderLog() {
    document.getElementById('sgLogCnt').textContent = savedLog.length;
    const wrap = document.getElementById('sgLogWrap');
    if (!savedLog.length) {
      wrap.innerHTML = '<div style="padding:24px;text-align:center;color:var(--text-muted);font-size:0.86rem">هنوز سیگنالی ذخیره نکرده‌اید.</div>';
      return;
    }
    wrap.innerHTML = `<table class="sg-table"><thead><tr><th>Time</th><th>Pair / TF</th><th>Signal</th><th>Entry</th><th>SL</th><th>TP1</th><th>Score</th></tr></thead><tbody>
      ${savedLog.map(l => `<tr><td class="mono">${l.ts}</td><td class="mono"><strong>${l.sym}</strong> (${l.tf})</td><td><span class="chip ${sigChip(l.signal)} mono">${l.signal}</span></td><td class="mono">${fmtP(l.price)}</td><td class="mono" style="color:var(--rose)">${fmtP(l.sl)}</td><td class="mono" style="color:var(--emerald)">${fmtP(l.tp1)}</td><td class="mono">${l.score >= 0 ? '+' : ''}${l.score}</td></tr>`).join('')}
    </tbody></table>`;
  }
  renderLog();

  view.querySelectorAll('[data-sgtab]').forEach(b => b.addEventListener('click', () => {
    view.querySelectorAll('[data-sgtab]').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    view.querySelectorAll('.sg-panel').forEach(p => p.classList.remove('active'));
    document.getElementById('sgPanel-' + b.dataset.sgtab).classList.add('active');
    if (b.dataset.sgtab === 'matrix') loadMatrix();
  }));
  view.querySelectorAll('[data-sgtf]').forEach(b => b.addEventListener('click', () => {
    view.querySelectorAll('[data-sgtf]').forEach(x => x.classList.remove('active'));
    b.classList.add('active'); curTf = b.dataset.sgtf; curItems = []; loadSignals(false);
  }));
  view.querySelectorAll('[data-sgflt]').forEach(b => b.addEventListener('click', () => {
    view.querySelectorAll('[data-sgflt]').forEach(x => x.classList.remove('active'));
    b.classList.add('active'); curFilter = b.dataset.sgflt; renderCards();
  }));
  document.getElementById('sgRefreshBtn').addEventListener('click', () => { loadSignals(true); _toast('در حال اسکن مجدد بازار زنده...'); });
  document.getElementById('sgLoadMatrixBtn').addEventListener('click', loadMatrix);
  document.getElementById('sgClearLog').addEventListener('click', () => { savedLog = []; localStorage.setItem(SG_SAVED_KEY, '[]'); renderLog(); });
  document.getElementById('sgAutoBtn').addEventListener('click', e => {
    autoRefresh = !autoRefresh; e.target.textContent = `Auto: ${autoRefresh ? '60s ON' : 'OFF'}`;
  });

  function startAuto() {
    if (autoTimer) clearInterval(autoTimer);
    autoTimer = setInterval(() => { if (autoRefresh && view.classList.contains('active')) loadSignals(false); }, 60 * 1000);
  }

  function openSignalsHub() {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.querySelectorAll('.sidebar .side-item').forEach(b => b.classList.remove('active'));
    view.classList.add('active');
    document.getElementById('navHub-signals')?.classList.add('active');
    const backBtn = document.getElementById('btnBackDashTop');
    if (backBtn) backBtn.style.display = 'inline-flex';
    const bc = document.getElementById('breadcrumbs');
    if (bc) {
      bc.innerHTML = `<button id="sgCrumbHome">داشبورد</button><span>/</span><strong>مرکز سیگنال‌های زنده هوشمند</strong>`;
      document.getElementById('sgCrumbHome').addEventListener('click', () => window.openDashboard());
    }
    loadSignals(false); startAuto();
    if (typeof window.closeSidebar === 'function') window.closeSidebar();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  window.openSignalsHub = openSignalsHub;
})();