/* =====================================================================
   CryptoPro Academy — Realistic Exchange Paper Trading Simulator (sim.js)
   $10,000 Virtual Spot & Futures Terminal (Binance/Bybit-style layout):
   - Official English trading labels + simple Dari micro-hints
   - Live prices via CoinGecko (with smooth simulated tick fallback)
   - Animated 36-candle SVG chart + Volume + live ENTRY/SL/TP/LIQ lines
   - Live Order Book (Bids/Asks/Spread) with depth bars
   - LONG/SHORT, Market/Limit, 1x-20x Isolated Leverage, Auto SL/TP/Liq
   - Open Positions, Open Orders, Trade History (saved in localStorage)
   - 5 Auto-Tracked Discipline Challenges + Reset $10,000 button
   Zero emojis — crisp inline vector SVG icons only.
===================================================================== */
(function () {
  'use strict';

  const SIM_KEY = 'crypto_v2_sim_state_v1';
  const _toFa = v => (typeof window.toFa === 'function' ? window.toFa(v) : String(v).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]));
  const _toast = msg => (typeof window.toast === 'function' ? window.toast(msg) : console.log(msg));

  const PAIRS = {
    BTC: { sym: 'BTC/USDT', cg: 'bitcoin', base: 94200, dec: 1, vol: 0.0022, color: '#F7931A' },
    ETH: { sym: 'ETH/USDT', cg: 'ethereum', base: 3320, dec: 2, vol: 0.0030, color: '#627EEA' },
    SOL: { sym: 'SOL/USDT', cg: 'solana', base: 188, dec: 2, vol: 0.0042, color: '#14F195' },
    BNB: { sym: 'BNB/USDT', cg: 'binancecoin', base: 655, dec: 2, vol: 0.0026, color: '#F3BA2F' },
    TRX: { sym: 'TRX/USDT', cg: 'tron', base: 0.260, dec: 4, vol: 0.0032, color: '#EF0027' }
  };

  const fmtP = (symKey, val) => {
    const d = PAIRS[symKey]?.dec ?? 2;
    return Number(val || 0).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  };
  const fmtU = (val) => (val < 0 ? '-' : '') + '$' + Math.abs(val || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  // Scoped styles (clean Light & Dark mode Binance/Bybit inspired terminal)
  const style = document.createElement('style');
  style.textContent = `
    .sm-acc-bar {
      background: var(--bg-surface); border: 1px solid var(--border);
      border-radius: 18px; padding: 14px 18px; margin-bottom: 14px;
      display: flex; align-items: center; justify-content: space-between; gap: 14px; flex-wrap: wrap;
      box-shadow: var(--shadow-xs);
    }
    .sm-acc-stats { display: flex; align-items: center; gap: 18px; flex-wrap: wrap; }
    .sm-kpi { display: flex; flex-direction: column; }
    .sm-kpi .en { font-family: var(--font-mono); font-size: 0.69rem; color: var(--text-muted); font-weight: 700; direction: ltr; text-align: right; }
    .sm-kpi .v { font-family: var(--font-mono); font-size: 1.08rem; font-weight: 900; direction: ltr; text-align: right; }

    .sm-pair-bar {
      display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;
      background: var(--bg-surface); border: 1px solid var(--border);
      border-radius: 16px; padding: 10px 14px; margin-bottom: 14px;
    }
    .sm-pair-tabs { display: flex; gap: 6px; flex-wrap: wrap; }
    .sm-pair-btn {
      padding: 7px 12px; border-radius: 10px; border: 1px solid var(--border);
      background: var(--bg-subtle); color: var(--text-secondary);
      font-family: var(--font-mono); font-size: 0.8rem; font-weight: 800; cursor: pointer;
    }
    .sm-pair-btn.active { background: var(--blue-soft); border-color: var(--blue); color: var(--blue); }

    .sm-term-grid {
      display: grid;
      grid-template-columns: minmax(0, 1.85fr) 215px 300px;
      gap: 12px;
      align-items: start;
      margin-bottom: 14px;
    }
    .sm-panel {
      background: var(--bg-surface); border: 1px solid var(--border);
      border-radius: 16px; padding: 14px; box-shadow: var(--shadow-xs);
    }
    .sm-chart-head {
      display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;
      margin-bottom: 8px; padding-bottom: 8px; border-bottom: 1px solid var(--border);
    }
    .sm-chart-svg { width: 100%; height: auto; display: block; border-radius: 10px; background: var(--bg-subtle); border: 1px solid var(--border); }

    .sm-speed-grp { display: flex; gap: 4px; align-items: center; }
    .sm-spd-btn {
      padding: 4px 9px; border-radius: 7px; border: 1px solid var(--border);
      background: var(--bg-subtle); color: var(--text-secondary);
      font-family: var(--font-mono); font-size: 0.72rem; font-weight: 700; cursor: pointer;
    }
    .sm-spd-btn.active { background: var(--blue); color: #fff; border-color: var(--blue); }

    /* Order Book */
    .sm-ob { font-family: var(--font-mono); font-size: 0.74rem; direction: ltr; }
    .sm-ob-hdr { display: flex; justify-content: space-between; color: var(--text-muted); font-size: 0.68rem; margin-bottom: 5px; font-weight: 700; }
    .sm-ob-row {
      position: relative; display: flex; justify-content: space-between;
      padding: 3px 6px; border-radius: 4px; margin-bottom: 2px; overflow: hidden;
    }
    .sm-ob-depth { position: absolute; top: 0; bottom: 0; right: 0; opacity: 0.14; pointer-events: none; }
    .sm-ob-row.ask { color: var(--rose); }
    .sm-ob-row.ask .sm-ob-depth { background: var(--rose); }
    .sm-ob-row.bid { color: var(--emerald); }
    .sm-ob-row.bid .sm-ob-depth { background: var(--emerald); }
    .sm-ob-mid {
      text-align: center; padding: 7px 6px; margin: 6px 0; border-radius: 7px;
      background: var(--bg-muted); color: var(--text-primary); font-weight: 900; font-size: 0.86rem;
    }

    /* Order Ticket */
    .sm-side-bar { display: grid; grid-template-columns: 1fr 1fr; gap: 5px; background: var(--bg-muted); border-radius: 10px; padding: 4px; margin-bottom: 10px; }
    .sm-side-btn {
      padding: 8px; border-radius: 7px; border: none; background: transparent;
      color: var(--text-secondary); font-family: var(--font-mono); font-size: 0.8rem; font-weight: 800; cursor: pointer;
    }
    .sm-side-btn.long.active { background: var(--emerald); color: #fff; }
    .sm-side-btn.short.active { background: var(--rose); color: #fff; }
    .sm-type-tabs { display: flex; gap: 14px; border-bottom: 1px solid var(--border); margin-bottom: 10px; padding-bottom: 6px; }
    .sm-type-btn {
      border: none; background: none; font-family: var(--font-mono); font-size: 0.78rem; font-weight: 800;
      color: var(--text-muted); cursor: pointer; padding: 2px 0; border-bottom: 2px solid transparent;
    }
    .sm-type-btn.active { color: var(--blue); border-bottom-color: var(--blue); }
    .sm-lbl { display: flex; justify-content: space-between; font-size: 0.71rem; color: var(--text-muted); font-family: var(--font-mono); font-weight: 700; margin-bottom: 3px; direction: ltr; }
    .sm-pct-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 5px; margin: 7px 0 10px; }
    .sm-pct-btn {
      padding: 4px; border-radius: 6px; border: 1px solid var(--border);
      background: var(--bg-subtle); color: var(--text-secondary);
      font-family: var(--font-mono); font-size: 0.7rem; font-weight: 700; cursor: pointer;
    }
    .sm-pct-btn:hover { border-color: var(--blue); color: var(--blue); }
    .sm-preview {
      font-family: var(--font-mono); font-size: 0.71rem; color: var(--text-secondary);
      background: var(--bg-subtle); border: 1px solid var(--border); border-radius: 9px;
      padding: 8px 10px; margin: 9px 0 10px; direction: ltr;
    }
    .sm-preview div { display: flex; justify-content: space-between; margin-bottom: 2px; }
    .sm-preview div:last-child { margin-bottom: 0; }
    .sm-exec-btn {
      width: 100%; padding: 11px; border-radius: 10px; border: none; color: #fff;
      font-family: var(--font-mono); font-size: 0.85rem; font-weight: 800; cursor: pointer;
      transition: filter 0.16s ease, transform 0.12s ease;
    }
    .sm-exec-btn.long { background: var(--emerald); }
    .sm-exec-btn.short { background: var(--rose); }
    .sm-exec-btn:hover { filter: brightness(1.07); }
    .sm-exec-btn:active { transform: scale(0.985); }

    /* Bottom Positions/Orders/History/Challenges Tabs */
    .sm-btabs { display: flex; gap: 6px; border-bottom: 1px solid var(--border); padding-bottom: 8px; margin-bottom: 12px; flex-wrap: wrap; }
    .sm-btab {
      padding: 7px 12px; border-radius: 9px; border: 1px solid transparent; background: transparent;
      color: var(--text-secondary); font-family: inherit; font-size: 0.8rem; font-weight: 700; cursor: pointer;
    }
    .sm-btab.active { background: var(--blue-soft); border-color: var(--blue-border); color: var(--blue); }
    .sm-table-wrap { overflow-x: auto; }
    .sm-table { width: 100%; border-collapse: collapse; min-width: 720px; font-size: 0.79rem; }
    .sm-table th, .sm-table td { padding: 9px 10px; text-align: right; border-bottom: 1px solid var(--border); }
    .sm-table th { font-family: var(--font-mono); font-size: 0.7rem; color: var(--text-muted); background: var(--bg-subtle); direction: ltr; text-align: left; }
    .sm-table td { font-family: var(--font-mono); direction: ltr; text-align: left; }
    .sm-table tbody tr:last-child td { border-bottom: none; }
    .sm-chal-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 10px; }
    .sm-chal-card {
      padding: 13px 14px; border-radius: 13px; background: var(--bg-subtle);
      border: 1px solid var(--border); display: flex; flex-direction: column; gap: 5px;
    }
    .sm-chal-card.done { background: var(--emerald-soft); border-color: var(--emerald); }

    @media (max-width: 1180px) {
      .sm-term-grid { grid-template-columns: 1fr 290px; }
      .sm-ob-panel { display: none; }
    }
    @media (max-width: 820px) {
      .sm-term-grid { grid-template-columns: 1fr; }
    }
  `;
  document.head.appendChild(style);

  /* =====================================================================
     Simulator State (persisted in localStorage)
  ===================================================================== */
  const defaultState = () => ({
    cash: 10000,
    positions: [], // { id, sym, side, margin, lev, qty, entry, sl, tp, liq, feePaid, openedAt }
    orders: [],    // { id, sym, side, margin, lev, limitPrice, sl, tp, createdAt }
    history: [],   // { sym, side, lev, entry, exit, pnl, fee, reason, closedAt }
    challenges: { usedSl: false, goodRR: false, tpHit: false, safeRisk: false, threeTrades: false }
  });

  let state = defaultState();
  try {
    const raw = JSON.parse(localStorage.getItem(SIM_KEY) || 'null');
    if (raw && typeof raw.cash === 'number') state = { ...defaultState(), ...raw };
  } catch {}
  const saveState = () => localStorage.setItem(SIM_KEY, JSON.stringify(state));

  // Runtime Market Engine
  let activePair = 'BTC';
  let ticketSide = 'long';
  let ticketType = 'market';
  let bottomTab = 'positions';
  let simSpeed = 1; // 0=paused, 1=normal, 3=fast
  let liveFeed = false;
  let tickTimer = null;
  let prices = {};
  let candles = {};

  function seedCandlesFor(symKey, targetPrice) {
    const cfg = PAIRS[symKey];
    const arr = [];
    let p = targetPrice * (1 - (Math.random() - 0.5) * 0.03);
    for (let i = 0; i < 36; i++) {
      const o = p;
      const delta = (Math.random() - 0.49) * cfg.vol * 2.2 * o;
      const c = i === 35 ? targetPrice : Math.max(o * 0.85, o + delta);
      const hi = Math.max(o, c) + Math.random() * cfg.vol * 1.1 * o;
      const lo = Math.min(o, c) - Math.random() * cfg.vol * 1.1 * o;
      const v = 0.25 + Math.random() * 0.75;
      arr.push({ o, h: hi, l: lo, c, v });
      p = c;
    }
    candles[symKey] = arr;
    prices[symKey] = targetPrice;
  }
  Object.keys(PAIRS).forEach(k => seedCandlesFor(k, PAIRS[k].base));

  async function fetchLivePrices() {
    try {
      const ids = Object.values(PAIRS).map(p => p.cg).join(',');
      const r = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd`);
      if (!r.ok) throw new Error();
      const d = await r.json();
      Object.keys(PAIRS).forEach(k => {
        const real = d[PAIRS[k].cg]?.usd;
        if (real && real > 0) {
          const prev = prices[k];
          prices[k] = real;
          // If first real fetch changed base noticeably, smoothly re-seed candles
          if (Math.abs(real - prev) / prev > 0.03) seedCandlesFor(k, real);
        }
      });
      liveFeed = true;
      updateFeedBadge();
    } catch {
      liveFeed = false;
      updateFeedBadge();
    }
  }

  /* =====================================================================
     Create View HTML
  ===================================================================== */
  const contentPad = document.querySelector('.content-pad');
  const view = document.createElement('section');
  view.className = 'view';
  view.id = 'viewSimHub';

  view.innerHTML = `
    <!-- Top Account Summary Strip -->
    <div class="sm-acc-bar">
      <div class="sm-acc-stats">
        <div class="sm-kpi"><span class="en">EQUITY (USD)</span><span class="v" id="smEquity">$10,000.00</span></div>
        <div class="sm-kpi"><span class="en">AVAILABLE MARGIN</span><span class="v" id="smAvail" style="color:var(--blue)">$10,000.00</span></div>
        <div class="sm-kpi"><span class="en">UNREALIZED PnL</span><span class="v" id="smUPnl">$0.00</span></div>
        <div class="sm-kpi"><span class="en">WIN RATE</span><span class="v" id="smWinRate">0%</span></div>
        <div class="sm-kpi"><span class="en">TRADES</span><span class="v" id="smTradesCnt">0</span></div>
      </div>
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
        <span class="chip chip-amber" id="smFeedBadge"><span class="live-dot" style="background:var(--amber)"></span>Paper Mode</span>
        <button class="btn btn-secondary btn-sm" id="smResetBtn"><svg class="icon icon-sm"><use href="#i-refresh"></use></svg>Reset $10,000</button>
      </div>
    </div>

    <!-- Pair Selector Bar -->
    <div class="sm-pair-bar">
      <div class="sm-pair-tabs" id="smPairTabs">
        ${Object.keys(PAIRS).map(k => `<button class="sm-pair-btn ${k === 'BTC' ? 'active' : ''}" data-spair="${k}">${PAIRS[k].sym}</button>`).join('')}
      </div>
      <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap">
        <div class="sm-kpi"><span class="en">MARK PRICE</span><span class="v" id="smTopPrice" style="font-size:1.25rem">—</span></div>
        <div class="sm-speed-grp">
          <button class="sm-spd-btn" data-spd="0">Pause</button>
          <button class="sm-spd-btn active" data-spd="1">1x</button>
          <button class="sm-spd-btn" data-spd="3">3x</button>
          <button class="sm-spd-btn" id="smStepCandle">+1 Candle</button>
        </div>
      </div>
    </div>

    <!-- Main 3-Column Trading Terminal -->
    <div class="sm-term-grid">
      <!-- Column 1: Live Candlestick Chart -->
      <div class="sm-panel">
        <div class="sm-chart-head">
          <div style="display:flex;align-items:center;gap:8px">
            <strong class="mono" id="smChartTitle">BTC/USDT Perpetual • Demo</strong>
            <span class="chip chip-muted mono" style="font-size:0.68rem">Isolated</span>
          </div>
          <span style="font-size:0.74rem;color:var(--text-muted)">پول کاملاً مجازی — بدون هیچ ریسک واقعی تمرین کنید</span>
        </div>
        <svg class="sm-chart-svg" id="smChartSvg" viewBox="0 0 680 305"></svg>
      </div>

      <!-- Column 2: Live Order Book -->
      <div class="sm-panel sm-ob-panel">
        <div style="font-family:var(--font-mono);font-size:0.75rem;font-weight:800;margin-bottom:8px;direction:ltr;text-align:left">Order Book</div>
        <div class="sm-ob">
          <div class="sm-ob-hdr"><span>Price</span><span>Size</span></div>
          <div id="smObAsks"></div>
          <div class="sm-ob-mid" id="smObMid">—</div>
          <div id="smObBids"></div>
        </div>
      </div>

      <!-- Column 3: Order Entry Ticket -->
      <div class="sm-panel">
        <div class="sm-side-bar" id="smSideBar">
          <button class="sm-side-btn long active" data-sside="long">LONG / Buy</button>
          <button class="sm-side-btn short" data-sside="short">SHORT / Sell</button>
        </div>
        <div class="sm-type-tabs" id="smTypeTabs">
          <button class="sm-type-btn active" data-stype="market">Market</button>
          <button class="sm-type-btn" data-stype="limit">Limit</button>
        </div>

        <div class="field" style="margin-bottom:8px">
          <div class="sm-lbl"><span>Leverage</span><span id="smLevLabel" style="color:var(--blue)">Isolated 3x</span></div>
          <select id="smLev" class="input mono" style="padding:7px 10px">
            <option value="1">1x (Spot)</option>
            <option value="2">2x</option>
            <option value="3" selected>3x</option>
            <option value="5">5x</option>
            <option value="10">10x (High Risk)</option>
            <option value="20">20x (Danger)</option>
          </select>
        </div>

        <div class="field" id="smLimitWrap" style="margin-bottom:8px;display:none">
          <div class="sm-lbl"><span>Limit Price (USDT)</span><span>Entry</span></div>
          <input id="smLimitPrice" type="number" step="any" class="input mono" style="padding:7px 10px" />
        </div>

        <div class="field">
          <div class="sm-lbl"><span>Margin (USDT)</span><span id="smAvailSmall">Avail: $10,000</span></div>
          <input id="smMargin" type="number" step="any" class="input mono" style="padding:7px 10px" value="500" min="10" />
        </div>
        <div class="sm-pct-row" id="smPctRow">
          <button class="sm-pct-btn" data-spct="0.25">25%</button>
          <button class="sm-pct-btn" data-spct="0.5">50%</button>
          <button class="sm-pct-btn" data-spct="0.75">75%</button>
          <button class="sm-pct-btn" data-spct="1">100%</button>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:7px">
          <div class="field">
            <div class="sm-lbl"><span>Stop-Loss (SL)</span><span>Optional</span></div>
            <input id="smSl" type="number" step="any" class="input mono" style="padding:7px 8px;font-size:0.78rem" placeholder="Price" />
          </div>
          <div class="field">
            <div class="sm-lbl"><span>Take Profit (TP)</span><span>Optional</span></div>
            <input id="smTp" type="number" step="any" class="input mono" style="padding:7px 8px;font-size:0.78rem" placeholder="Price" />
          </div>
        </div>

        <div class="sm-preview" id="smPreview"></div>
        <button class="sm-exec-btn long" id="smExecBtn">Open LONG • BTC/USDT</button>
      </div>
    </div>

    <!-- Bottom Panel: Positions / Open Orders / History / Challenges -->
    <div class="sm-panel">
      <div class="sm-btabs" id="smBottomTabs">
        <button class="sm-btab active" data-btab="positions">Open Positions (<span id="smPosCnt">0</span>)</button>
        <button class="sm-btab" data-btab="orders">Open Orders (<span id="smOrdCnt">0</span>)</button>
        <button class="sm-btab" data-btab="history">Trade History (<span id="smHistCnt">0</span>)</button>
        <button class="sm-btab" data-btab="challenges">Practice Challenges</button>
      </div>
      <div id="smBottomBody"></div>
    </div>
  `;
  contentPad.appendChild(view);

  /* =====================================================================
     Trading Engine Math
  ===================================================================== */
  function calcLiq(entry, lev, side) {
    if (lev <= 1) return null;
    const dist = 0.9 / lev;
    return side === 'long' ? entry * (1 - dist) : entry * (1 + dist);
  }

  function posUnrealized(pos) {
    const mark = prices[pos.sym] || pos.entry;
    return pos.side === 'long' ? (mark - pos.entry) * pos.qty : (pos.entry - mark) * pos.qty;
  }

  function updateFeedBadge() {
    const b = document.getElementById('smFeedBadge');
    if (!b) return;
    b.className = `chip ${liveFeed ? 'chip-emerald' : 'chip-amber'}`;
    b.innerHTML = `<span class="live-dot" style="background:${liveFeed ? 'var(--emerald)' : 'var(--amber)'}"></span>${liveFeed ? 'Live Price + Sim Ticks' : 'Simulated Market'}`;
  }

  function openPosition({ sym, side, margin, lev, entry, sl, tp, isMaker }) {
    const notional = margin * lev;
    const feeRate = isMaker ? 0.0006 : 0.001;
    const fee = notional * feeRate;
    if (margin + fee > state.cash + 0.01) return _toast('موجودی Available Margin کافی نیست!');
    state.cash -= (margin + fee);
    const qty = notional / entry;
    const liq = calcLiq(entry, lev, side);
    state.positions.unshift({
      id: Date.now() + Math.floor(Math.random() * 999),
      sym, side, margin, lev, qty, entry,
      sl: sl > 0 ? sl : null,
      tp: tp > 0 ? tp : null,
      liq, feePaid: fee,
      openedAt: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    });
    // Track discipline challenges
    if (sl > 0) state.challenges.usedSl = true;
    if (sl > 0 && tp > 0) {
      const risk = Math.abs(entry - sl), rew = Math.abs(tp - entry);
      if (risk > 0 && rew / risk >= 2) state.challenges.goodRR = true;
    }
    if (sl > 0) {
      const estLoss = qty * Math.abs(entry - sl);
      const equity = state.cash + state.positions.reduce((s, p) => s + p.margin, 0);
      if (estLoss <= equity * 0.025) state.challenges.safeRisk = true;
    }
    saveState();
    _toast(`${side.toUpperCase()} ${PAIRS[sym].sym} opened @ $${fmtP(sym, entry)}`);
    renderAll();
  }

  function closePosition(posId, reason = 'Manual', exitOverride = null) {
    const idx = state.positions.findIndex(p => p.id === posId);
    if (idx < 0) return;
    const pos = state.positions[idx];
    const exit = exitOverride || prices[pos.sym] || pos.entry;
    const rawPnl = pos.side === 'long' ? (exit - pos.entry) * pos.qty : (pos.entry - exit) * pos.qty;
    const exitFee = (pos.qty * exit) * 0.001;
    const netReturn = reason === 'Liquidated' ? 0 : Math.max(0, pos.margin + rawPnl - exitFee);
    const realizedPnl = reason === 'Liquidated' ? -pos.margin : (rawPnl - pos.feePaid - exitFee);
    state.cash += netReturn;
    state.positions.splice(idx, 1);
    state.history.unshift({
      sym: pos.sym, side: pos.side, lev: pos.lev,
      entry: pos.entry, exit, pnl: realizedPnl, fee: pos.feePaid + exitFee,
      reason, closedAt: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    });
    if (reason === 'Take Profit') state.challenges.tpHit = true;
    if (state.history.length >= 3 && !state.history.some(h => h.reason === 'Liquidated')) {
      state.challenges.threeTrades = true;
    }
    saveState();
    _toast(`${reason}: ${PAIRS[pos.sym].sym} (${realizedPnl >= 0 ? '+' : ''}${fmtU(realizedPnl)})`);
    renderAll();
  }

  /* =====================================================================
     Price Tick & Auto SL / TP / Limit / Liquidation Engine
  ===================================================================== */
  function stepMarket(forceNewCandle = false) {
    Object.keys(PAIRS).forEach(k => {
      const cfg = PAIRS[k];
      const arr = candles[k];
      const last = arr[arr.length - 1];
      const step = (Math.random() - 0.495) * cfg.vol * last.c;
      const next = Math.max(cfg.base * 0.3, last.c + step);
      prices[k] = next;
      if (forceNewCandle || Math.random() < 0.22) {
        arr.push({ o: last.c, h: Math.max(last.c, next), l: Math.min(last.c, next), c: next, v: 0.2 + Math.random() * 0.8 });
        if (arr.length > 36) arr.shift();
      } else {
        last.c = next;
        if (next > last.h) last.h = next;
        if (next < last.l) last.l = next;
      }
    });

    // Check Open Limit Orders
    for (let i = state.orders.length - 1; i >= 0; i--) {
      const ord = state.orders[i];
      const mk = prices[ord.sym];
      const hit = ord.side === 'long' ? mk <= ord.limitPrice : mk >= ord.limitPrice;
      if (hit) {
        state.orders.splice(i, 1);
        state.cash += ord.margin; // refund reservation, openPosition charges cleanly
        openPosition({ sym: ord.sym, side: ord.side, margin: ord.margin, lev: ord.lev, entry: ord.limitPrice, sl: ord.sl, tp: ord.tp, isMaker: true });
        _toast(`Limit Order Filled: ${PAIRS[ord.sym].sym} @ $${fmtP(ord.sym, ord.limitPrice)}`);
      }
    }

    // Check Open Positions for Liq / SL / TP
    [...state.positions].forEach(pos => {
      const mk = prices[pos.sym];
      if (pos.liq && ((pos.side === 'long' && mk <= pos.liq) || (pos.side === 'short' && mk >= pos.liq))) {
        closePosition(pos.id, 'Liquidated', pos.liq);
      } else if (pos.sl && ((pos.side === 'long' && mk <= pos.sl) || (pos.side === 'short' && mk >= pos.sl))) {
        closePosition(pos.id, 'Stop-Loss', pos.sl);
      } else if (pos.tp && ((pos.side === 'long' && mk >= pos.tp) || (pos.side === 'short' && mk <= pos.tp))) {
        closePosition(pos.id, 'Take Profit', pos.tp);
      }
    });

    if (view.classList.contains('active')) renderAll();
  }

  function startTicker() {
    if (tickTimer) clearInterval(tickTimer);
    if (simSpeed === 0) return;
    tickTimer = setInterval(() => {
      if (view.classList.contains('active')) stepMarket(false);
    }, simSpeed === 3 ? 650 : 1850);
  }

  /* =====================================================================
     Render Chart, Order Book, Account, Preview & Bottom Panel
  ===================================================================== */
  function renderChart() {
    const arr = candles[activePair];
    const mk = prices[activePair];
    const W = 680, H = 305, padL = 12, padR = 78, padT = 16, padB = 22;
    const plotW = W - padL - padR, plotH = H - padT - padB - 38;
    const hiAll = Math.max(...arr.map(c => c.h), mk);
    const loAll = Math.min(...arr.map(c => c.l), mk);
    const span = Math.max(mk * 0.004, hiAll - loAll);
    const yAt = v => padT + (1 - (v - loAll) / span) * plotH;
    const stepX = plotW / arr.length;
    const cw = Math.max(5, stepX * 0.56);

    // Subtle gridlines + right price labels
    let grid = '';
    for (let i = 0; i <= 4; i++) {
      const val = loAll + (span * i) / 4;
      const y = yAt(val);
      grid += `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="var(--border)" stroke-dasharray="3 4"/>`;
      grid += `<text x="${W - padR + 6}" y="${(y + 4).toFixed(1)}" font-family="JetBrains Mono" font-size="9.5" fill="var(--text-muted)">${fmtP(activePair, val)}</text>`;
    }

    // Candles + volume
    const cSvg = arr.map((c, i) => {
      const cx = padL + i * stepX + stepX / 2;
      const bull = c.c >= c.o;
      const col = bull ? '#059669' : '#e11d48';
      const top = yAt(Math.max(c.o, c.c));
      const h = Math.max(2, Math.abs(yAt(c.o) - yAt(c.c)));
      const vh = c.v * 30;
      return `
        <line x1="${cx.toFixed(1)}" y1="${yAt(c.h).toFixed(1)}" x2="${cx.toFixed(1)}" y2="${yAt(c.l).toFixed(1)}" stroke="${col}" stroke-width="1.6"/>
        <rect x="${(cx - cw / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${cw.toFixed(1)}" height="${h.toFixed(1)}" rx="1.8" fill="${col}"/>
        <rect x="${(cx - cw / 2).toFixed(1)}" y="${(H - padB - vh).toFixed(1)}" width="${cw.toFixed(1)}" height="${vh.toFixed(1)}" fill="${col}" opacity="0.22"/>
      `;
    }).join('');

    // Active position lines on chart (ENTRY, SL, TP, LIQ)
    let posLines = '';
    const mkLine = (price, col, lbl) => {
      if (!price || price < loAll - span * 0.1 || price > hiAll + span * 0.1) return '';
      const y = Math.max(padT + 4, Math.min(padT + plotH - 4, yAt(price)));
      return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="${col}" stroke-width="1.3" stroke-dasharray="5 3"/><rect x="${padL + 4}" y="${(y - 9).toFixed(1)}" width="54" height="15" rx="4" fill="${col}"/><text x="${padL + 31}" y="${(y + 2).toFixed(1)}" text-anchor="middle" font-family="JetBrains Mono" font-size="8.5" font-weight="700" fill="#fff">${lbl}</text>`;
    };
    state.positions.filter(p => p.sym === activePair).forEach(p => {
      posLines += mkLine(p.entry, '#2563eb', `ENTRY`);
      if (p.tp) posLines += mkLine(p.tp, '#059669', `TP`);
      if (p.sl) posLines += mkLine(p.sl, '#e11d48', `SL`);
      if (p.liq) posLines += mkLine(p.liq, '#d97706', `LIQ`);
    });

    // Current live Mark price line & badge
    const curY = yAt(mk);
    const liveCol = arr[arr.length - 1].c >= arr[arr.length - 1].o ? '#059669' : '#e11d48';
    const curLine = `
      <line x1="${padL}" y1="${curY.toFixed(1)}" x2="${W - padR}" y2="${curY.toFixed(1)}" stroke="${liveCol}" stroke-width="1.2" stroke-dasharray="3 3"/>
      <rect x="${W - padR + 2}" y="${(curY - 9).toFixed(1)}" width="72" height="18" rx="5" fill="${liveCol}"/>
      <text x="${W - padR + 38}" y="${(curY + 3.5).toFixed(1)}" text-anchor="middle" font-family="JetBrains Mono" font-size="9.5" font-weight="800" fill="#fff">${fmtP(activePair, mk)}</text>
    `;

    document.getElementById('smChartSvg').innerHTML = grid + cSvg + posLines + curLine;
    document.getElementById('smChartTitle').textContent = `${PAIRS[activePair].sym} Perpetual • Demo`;
    document.getElementById('smTopPrice').textContent = `$${fmtP(activePair, mk)}`;
    document.getElementById('smTopPrice').style.color = liveCol;
  }

  function renderOrderBook() {
    const mk = prices[activePair];
    const spreadStep = mk * 0.00035;
    let asks = '', bids = '';
    for (let i = 6; i >= 1; i--) {
      const sz = (0.15 + Math.random() * 1.9).toFixed(3);
      const w = Math.min(100, (Number(sz) / 2.1) * 100).toFixed(0);
      asks += `<div class="sm-ob-row ask"><span class="sm-ob-depth" style="width:${w}%"></span><span>${fmtP(activePair, mk + i * spreadStep)}</span><span>${sz}</span></div>`;
    }
    for (let i = 1; i <= 6; i++) {
      const sz = (0.15 + Math.random() * 1.9).toFixed(3);
      const w = Math.min(100, (Number(sz) / 2.1) * 100).toFixed(0);
      bids += `<div class="sm-ob-row bid"><span class="sm-ob-depth" style="width:${w}%"></span><span>${fmtP(activePair, mk - i * spreadStep)}</span><span>${sz}</span></div>`;
    }
    document.getElementById('smObAsks').innerHTML = asks;
    document.getElementById('smObBids').innerHTML = bids;
    document.getElementById('smObMid').textContent = `$${fmtP(activePair, mk)}`;
  }

  function renderAccountAndPreview() {
    const lockedMargin = state.positions.reduce((s, p) => s + p.margin, 0) + state.orders.reduce((s, o) => s + o.margin, 0);
    const uPnl = state.positions.reduce((s, p) => s + posUnrealized(p), 0);
    const equity = state.cash + lockedMargin + uPnl;
    const wins = state.history.filter(h => h.pnl > 0).length;
    const wr = state.history.length ? (wins / state.history.length) * 100 : 0;

    document.getElementById('smEquity').textContent = fmtU(equity);
    document.getElementById('smAvail').textContent = fmtU(state.cash);
    document.getElementById('smAvailSmall').textContent = `Avail: ${fmtU(state.cash)}`;
    const uEl = document.getElementById('smUPnl');
    uEl.textContent = (uPnl >= 0 ? '+' : '') + fmtU(uPnl);
    uEl.style.color = uPnl > 0 ? 'var(--emerald)' : uPnl < 0 ? 'var(--rose)' : 'var(--text-primary)';
    document.getElementById('smWinRate').textContent = `${wr.toFixed(0)}%`;
    document.getElementById('smTradesCnt').textContent = `${state.history.length}`;

    // Preview box
    const margin = Math.max(0, parseFloat(document.getElementById('smMargin').value) || 0);
    const lev = Number(document.getElementById('smLev').value) || 1;
    const entry = ticketType === 'limit' ? (parseFloat(document.getElementById('smLimitPrice').value) || prices[activePair]) : prices[activePair];
    const notional = margin * lev;
    const fee = notional * (ticketType === 'limit' ? 0.0006 : 0.001);
    const liq = calcLiq(entry, lev, ticketSide);
    document.getElementById('smLevLabel').textContent = lev === 1 ? 'Spot 1x' : `Isolated ${lev}x`;
    document.getElementById('smPreview').innerHTML = `
      <div><span>Position Size</span><strong>${fmtU(notional)}</strong></div>
      <div><span>Est. Fee (${ticketType === 'limit' ? '0.06%' : '0.1%'})</span><strong>${fmtU(fee)}</strong></div>
      <div><span>Est. Liq. Price</span><strong style="color:${liq ? 'var(--amber)' : 'var(--emerald)'}">${liq ? '$' + fmtP(activePair, liq) : 'None (1x)'}</strong></div>
    `;
    const exec = document.getElementById('smExecBtn');
    exec.className = `sm-exec-btn ${ticketSide}`;
    exec.textContent = `${ticketType === 'limit' ? 'Place Limit' : 'Open'} ${ticketSide.toUpperCase()} • ${PAIRS[activePair].sym}`;
  }

  function renderBottom() {
    document.getElementById('smPosCnt').textContent = state.positions.length;
    document.getElementById('smOrdCnt').textContent = state.orders.length;
    document.getElementById('smHistCnt').textContent = state.history.length;
    const body = document.getElementById('smBottomBody');

    if (bottomTab === 'positions') {
      if (!state.positions.length) {
        body.innerHTML = '<div style="text-align:center;color:var(--text-muted);padding:20px;font-size:0.84rem">No Open Positions — place a demo trade on the ticket to start practicing!</div>';
        return;
      }
      body.innerHTML = `<div class="sm-table-wrap"><table class="sm-table"><thead><tr><th>Symbol</th><th>Side</th><th>Margin / Lev</th><th>Entry Price</th><th>Mark Price</th><th>Liq. Price</th><th>SL / TP</th><th>Unrealized PnL (ROE%)</th><th>Action</th></tr></thead><tbody>
        ${state.positions.map(p => {
          const mk = prices[p.sym] || p.entry;
          const pnl = posUnrealized(p);
          const roe = (pnl / p.margin) * 100;
          return `<tr>
            <td><strong>${PAIRS[p.sym].sym}</strong></td>
            <td style="color:${p.side === 'long' ? 'var(--emerald)' : 'var(--rose)'};font-weight:800">${p.side.toUpperCase()}</td>
            <td>${fmtU(p.margin)} / ${p.lev}x</td>
            <td>$${fmtP(p.sym, p.entry)}</td>
            <td>$${fmtP(p.sym, mk)}</td>
            <td style="color:var(--amber)">${p.liq ? '$' + fmtP(p.sym, p.liq) : 'None'}</td>
            <td>${p.sl ? '$' + fmtP(p.sym, p.sl) : '-'} / ${p.tp ? '$' + fmtP(p.sym, p.tp) : '-'}</td>
            <td style="color:${pnl >= 0 ? 'var(--emerald)' : 'var(--rose)'};font-weight:800">${pnl >= 0 ? '+' : ''}${fmtU(pnl)} (${roe >= 0 ? '+' : ''}${roe.toFixed(1)}%)</td>
            <td><button class="btn btn-rose btn-sm" style="padding:4px 9px;font-size:0.72rem" data-smclose="${p.id}">Close</button></td>
          </tr>`;
        }).join('')}
      </tbody></table></div>`;
      body.querySelectorAll('[data-smclose]').forEach(b => b.addEventListener('click', () => closePosition(Number(b.dataset.smclose), 'Manual')));
    } else if (bottomTab === 'orders') {
      if (!state.orders.length) {
        body.innerHTML = '<div style="text-align:center;color:var(--text-muted);padding:20px;font-size:0.84rem">No Open Limit Orders.</div>';
        return;
      }
      body.innerHTML = `<div class="sm-table-wrap"><table class="sm-table"><thead><tr><th>Symbol</th><th>Side</th><th>Limit Price</th><th>Margin / Lev</th><th>SL / TP</th><th>Action</th></tr></thead><tbody>
        ${state.orders.map(o => `<tr>
          <td><strong>${PAIRS[o.sym].sym}</strong></td>
          <td style="color:${o.side === 'long' ? 'var(--emerald)' : 'var(--rose)'};font-weight:800">${o.side.toUpperCase()}</td>
          <td>$${fmtP(o.sym, o.limitPrice)}</td>
          <td>${fmtU(o.margin)} / ${o.lev}x</td>
          <td>${o.sl || '-'} / ${o.tp || '-'}</td>
          <td><button class="btn btn-secondary btn-sm" style="padding:4px 9px;font-size:0.72rem" data-smcancel="${o.id}">Cancel</button></td>
        </tr>`).join('')}
      </tbody></table></div>`;
      body.querySelectorAll('[data-smcancel]').forEach(b => b.addEventListener('click', () => {
        const id = Number(b.dataset.smcancel);
        const idx = state.orders.findIndex(x => x.id === id);
        if (idx >= 0) { state.cash += state.orders[idx].margin; state.orders.splice(idx, 1); saveState(); renderAll(); _toast('Limit Order Cancelled'); }
      }));
    } else if (bottomTab === 'history') {
      if (!state.history.length) {
        body.innerHTML = '<div style="text-align:center;color:var(--text-muted);padding:20px;font-size:0.84rem">No closed trades yet.</div>';
        return;
      }
      body.innerHTML = `<div class="sm-table-wrap"><table class="sm-table"><thead><tr><th>Time</th><th>Symbol</th><th>Side</th><th>Entry -&gt; Exit</th><th>Fee</th><th>Realized PnL</th><th>Status</th></tr></thead><tbody>
        ${state.history.slice(0, 30).map(h => `<tr>
          <td>${h.closedAt}</td>
          <td><strong>${PAIRS[h.sym].sym}</strong></td>
          <td style="color:${h.side === 'long' ? 'var(--emerald)' : 'var(--rose)'}">${h.side.toUpperCase()} ${h.lev}x</td>
          <td>$${fmtP(h.sym, h.entry)} -&gt; $${fmtP(h.sym, h.exit)}</td>
          <td>-${fmtU(h.fee)}</td>
          <td style="color:${h.pnl >= 0 ? 'var(--emerald)' : 'var(--rose)'};font-weight:800">${h.pnl >= 0 ? '+' : ''}${fmtU(h.pnl)}</td>
          <td>${h.reason}</td>
        </tr>`).join('')}
      </tbody></table></div>`;
    } else {
      const chals = [
        ['usedSl', '1. Always Protect', 'یک معامله همراه با Stop-Loss (SL) باز کنید.'],
        ['safeRisk', '2. The 2% Rule', 'حداکثر ضرر تخمینی (SL) زیر ۲.۵٪ کل حساب باشد.'],
        ['goodRR', '3. Smart R:R', 'یک معامله با نسبت TP/SL حداقل 1:2 باز کنید.'],
        ['tpHit', '4. Take Profit Hit', 'اجازه دهید یک معامله با Take Profit بسته شود.'],
        ['threeTrades', '5. No Liquidation', '۳ معامله کامل ببندید بدون اینکه لیکویید شوید!']
      ];
      body.innerHTML = `<div class="sm-chal-grid">${chals.map(([k, en, fa]) => `
        <div class="sm-chal-card ${state.challenges[k] ? 'done' : ''}">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <strong class="mono" style="font-size:0.8rem">${en}</strong>
            <span class="chip ${state.challenges[k] ? 'chip-emerald' : 'chip-muted'}">${state.challenges[k] ? 'Done' : 'Todo'}</span>
          </div>
          <span style="font-size:0.79rem;color:var(--text-secondary)">${fa}</span>
        </div>
      `).join('')}</div>`;
    }
  }

  function renderAll() {
    renderChart();
    renderOrderBook();
    renderAccountAndPreview();
    renderBottom();
  }

  /* =====================================================================
     Controls & Events
  ===================================================================== */
  view.querySelectorAll('[data-spair]').forEach(b => b.addEventListener('click', () => {
    view.querySelectorAll('[data-spair]').forEach(x => x.classList.remove('active'));
    b.classList.add('active'); activePair = b.dataset.spair;
    document.getElementById('smLimitPrice').value = fmtP(activePair, prices[activePair]).replace(/,/g, '');
    document.getElementById('smSl').value = '';
    document.getElementById('smTp').value = '';
    renderAll();
  }));

  view.querySelectorAll('[data-sside]').forEach(b => b.addEventListener('click', () => {
    view.querySelectorAll('[data-sside]').forEach(x => x.classList.remove('active'));
    b.classList.add('active'); ticketSide = b.dataset.sside; renderAccountAndPreview();
  }));

  view.querySelectorAll('[data-stype]').forEach(b => b.addEventListener('click', () => {
    view.querySelectorAll('[data-stype]').forEach(x => x.classList.remove('active'));
    b.classList.add('active'); ticketType = b.dataset.stype;
    document.getElementById('smLimitWrap').style.display = ticketType === 'limit' ? 'block' : 'none';
    if (ticketType === 'limit') document.getElementById('smLimitPrice').value = prices[activePair].toFixed(PAIRS[activePair].dec);
    renderAccountAndPreview();
  }));

  view.querySelectorAll('[data-spct]').forEach(b => b.addEventListener('click', () => {
    document.getElementById('smMargin').value = Math.max(10, Math.floor(state.cash * Number(b.dataset.spct) * 0.99));
    renderAccountAndPreview();
  }));

  ['smLev', 'smMargin', 'smLimitPrice'].forEach(id => document.getElementById(id).addEventListener('input', renderAccountAndPreview));

  document.getElementById('smExecBtn').addEventListener('click', () => {
    const margin = parseFloat(document.getElementById('smMargin').value) || 0;
    const lev = Number(document.getElementById('smLev').value) || 1;
    const sl = parseFloat(document.getElementById('smSl').value) || 0;
    const tp = parseFloat(document.getElementById('smTp').value) || 0;
    if (margin < 10) return _toast('حداقل مارجین $10 است');

    if (ticketType === 'market') {
      openPosition({ sym: activePair, side: ticketSide, margin, lev, entry: prices[activePair], sl, tp, isMaker: false });
    } else {
      const lp = parseFloat(document.getElementById('smLimitPrice').value) || 0;
      if (lp <= 0) return _toast('Limit Price را درست وارد کنید');
      if (margin > state.cash) return _toast('موجودی Available کافی نیست!');
      state.cash -= margin;
      state.orders.unshift({ id: Date.now(), sym: activePair, side: ticketSide, margin, lev, limitPrice: lp, sl: sl > 0 ? sl : null, tp: tp > 0 ? tp : null, createdAt: Date.now() });
      saveState(); renderAll();
      _toast(`Limit Order placed: ${PAIRS[activePair].sym} @ $${fmtP(activePair, lp)}`);
    }
  });

  view.querySelectorAll('[data-spd]').forEach(b => b.addEventListener('click', () => {
    view.querySelectorAll('[data-spd]').forEach(x => x.classList.remove('active'));
    b.classList.add('active'); simSpeed = Number(b.dataset.spd); startTicker();
  }));
  document.getElementById('smStepCandle').addEventListener('click', () => stepMarket(true));

  view.querySelectorAll('[data-btab]').forEach(b => b.addEventListener('click', () => {
    view.querySelectorAll('[data-btab]').forEach(x => x.classList.remove('active'));
    b.classList.add('active'); bottomTab = b.dataset.btab; renderBottom();
  }));

  document.getElementById('smResetBtn').addEventListener('click', () => {
    state = defaultState(); saveState(); renderAll();
    _toast('Demo account reset to $10,000.00');
  });

  /* =====================================================================
     Hook Directly into Dashboard Hub Card & Sidebar
  ===================================================================== */
  function openSimHub() {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.querySelectorAll('.sidebar .side-item').forEach(b => b.classList.remove('active'));
    view.classList.add('active');
    document.getElementById('navHub-sim')?.classList.add('active');
    const backBtn = document.getElementById('btnBackDashTop');
    if (backBtn) backBtn.style.display = 'inline-flex';
    const bc = document.getElementById('breadcrumbs');
    if (bc) {
      bc.innerHTML = `<button id="smCrumbHome">داشبورد</button><span>/</span><strong>آزمایشگاه شبیه‌سازی ترید ($10,000 Demo)</strong>`;
      document.getElementById('smCrumbHome').addEventListener('click', () => window.openDashboard());
    }
    fetchLivePrices();
    renderAll();
    startTicker();
    if (typeof window.closeSidebar === 'function') window.closeSidebar();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  window.openSimHub = openSimHub;

  const hubCard = document.querySelector('[data-hub="sim"]');
  if (hubCard) {
    hubCard.classList.add('live');
    const chip = hubCard.querySelector('.chip');
    if (chip) { chip.className = 'chip chip-emerald'; chip.textContent = '$10,000 فعال'; }
    const foot = hubCard.querySelector('.hub-foot');
    if (foot) { foot.style.color = 'var(--emerald)'; foot.querySelector('span').textContent = 'ورود به ترید مجازی'; }
    hubCard.addEventListener('click', e => { e.stopImmediatePropagation(); openSimHub(); }, true);
  }
  const sideBtn = document.getElementById('navHub-sim');
  if (sideBtn) {
    const chip = sideBtn.querySelector('.chip');
    if (chip) { chip.className = 'chip chip-emerald'; chip.textContent = 'باز'; }
    sideBtn.addEventListener('click', e => { e.stopImmediatePropagation(); openSimHub(); }, true);
  }
})();