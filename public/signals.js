/* =====================================================================
   CryptoPro Academy — Live Quantitative Signals Center v4.0 (signals.js)
   Pure drop-in upgrade (NO backend changes needed!):
   - Expanded Client-Side Quant Engine from REAL OHLCV candles:
     ADX/DI+/DI-, MFI, CCI, Williams %R, Stoch %K/%D, VWAP, OBV & Div,
     Market Structure (HH/HL/LH/LL + BOS), BB Squeeze, Donchian,
     Ichimoku Tenkan/Kijun, LinReg Slope + R², Buy/Sell Vol Pressure,
     S/R Touch Clusters, 13+ Candlestick Patterns, 10-Point Grade (A+-C),
     Expected ATR Move, Return Histogram, & 55-Candle Mini Backtest
   - 7 Clean Workspace Tabs:
     Live Cards (Sparklines + Sort), Screener (Presets), Heatmap &
     Pearson Correlation Matrix, 4-TF Matrix, Compare 2 Coins (Overlay
     Chart), Live Price Alerts (Sound + Toast), Signal Log (Stats + CSV)
   - 5-Tab Signal Detail Modal:
     Charts (VWAP/Donchian/LinReg/EMA/BB/S-R/Fib + RSI/MACD/Stoch/MFI/CCI),
     Deep Analysis (Grade + Checklist + OBV/RSI Div), Quant & Backtest,
     Trade Planner (Leverage/Liq + DCA Ladder + Quick Alerts), 4-TF View
   Zero emojis — crisp inline vector SVG icons only.
===================================================================== */
(function () {
  'use strict';

  const SG_SAVED_KEY = 'crypto_v2_signals_log';
  const SG_PINNED_KEY = 'crypto_v2_signals_pinned';
  const SG_ALERTS_KEY = 'crypto_v2_signals_alerts';
  const _toast = msg => (typeof window.toast === 'function' ? window.toast(msg) : console.log(msg));

  let savedLog = JSON.parse(localStorage.getItem(SG_SAVED_KEY) || '[]');
  let pinnedCoins = JSON.parse(localStorage.getItem(SG_PINNED_KEY) || '[]');
  let priceAlerts = JSON.parse(localStorage.getItem(SG_ALERTS_KEY) || '[]');
  let curTf = '4h', curFilter = 'all', curSort = 'score', scrPreset = 'all';
let curItems = [], pinnedItems = [], extraItems = [], autoRefresh = true, autoTimer = null;
  let coinPack = '24', loadSeq = 0; // '8' | '16' | '24' | '36'
  let overlayEma = true, overlayBB = true, overlaySR = true, overlayFib = false;
  let overlayVwap = true, overlayDonchian = false, overlayLinReg = false;
  let subOscMode = 'rsi_macd'; // 'rsi_macd' | 'stoch_mfi' | 'cci_obv'
  let activeModalItem = null, modalTab = 'charts', activeExtras = null;

  const EXTRA_COINS = [
    'AVAX', 'LINK', 'SUI', 'TON', 'NEAR', 'ARB', 'OP', 'AAVE',
    'LTC', 'UNI', 'DOT', 'ATOM', 'APT', 'INJ', 'PEPE', 'WIF',
    'SHIB', 'BCH', 'ETC', 'FIL', 'HBAR', 'SEI', 'RENDER', 'FET',
    'RUNE', 'STX', 'GRT', 'MKR'
  ];

  const COIN_STYLE = {
    BTC: { bg: '#F7931A', sym: '₿' }, ETH: { bg: '#627EEA', sym: 'Ξ' },
    SOL: { bg: '#0f172a', sym: 'S' }, BNB: { bg: '#F3BA2F', sym: 'B' },
    XRP: { bg: '#23292F', sym: 'X' }, TRX: { bg: '#EF0027', sym: 'T' },
    DOGE: { bg: '#C2A633', sym: 'D' }, ADA: { bg: '#0033AD', sym: 'A' },
    AVAX: { bg: '#E84142', sym: 'AV' }, LINK: { bg: '#2A5ADA', sym: 'LK' },
    SUI: { bg: '#4DA2FF', sym: 'SU' }, TON: { bg: '#0098EA', sym: 'TN' },
    NEAR: { bg: '#111827', sym: 'NR' }, ARB: { bg: '#28A0F0', sym: 'AR' },
    OP: { bg: '#FF0420', sym: 'OP' }, AAVE: { bg: '#8B5CF6', sym: 'AA' },
    LTC: { bg: '#345D9D', sym: 'Ł' }, UNI: { bg: '#FF007A', sym: 'UN' },
    DOT: { bg: '#E6007A', sym: 'DT' }, ATOM: { bg: '#2E3148', sym: 'AT' },
    APT: { bg: '#0EA5E9', sym: 'AP' }, INJ: { bg: '#00B2FF', sym: 'IN' },
    PEPE: { bg: '#16A34A', sym: 'PP' }, WIF: { bg: '#A16207', sym: 'WF' },
    SHIB: { bg: '#F97316', sym: 'SH' }, BCH: { bg: '#0AC18E', sym: 'BC' },
    ETC: { bg: '#3AB83A', sym: 'ET' }, FIL: { bg: '#0090FF', sym: 'FL' },
    HBAR: { bg: '#1E293B', sym: 'HB' }, SEI: { bg: '#B91C1C', sym: 'SE' },
    RENDER: { bg: '#111111', sym: 'RN' }, FET: { bg: '#2563EB', sym: 'FT' },
    RUNE: { bg: '#059669', sym: 'RU' }, STX: { bg: '#5546FF', sym: 'SX' },
    GRT: { bg: '#6747ED', sym: 'GR' }, MKR: { bg: '#1AAB9B', sym: 'MK' }
  };

  const cleanSym = s => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/USDT$/, '');
  const fmtP = v => {
    const n = Number(v || 0);
    if (!isFinite(n)) return '$0';
    if (n >= 1000) return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    if (n >= 10) return '$' + n.toFixed(2);
    if (n >= 1) return '$' + n.toFixed(3);
    if (n >= 0.01) return '$' + n.toFixed(5);
    return '$' + n.toFixed(8);
  };
  const sigClass = s => String(s || '').includes('BUY') ? 'buy' : String(s || '').includes('SELL') ? 'sell' : 'wait';
  const sigChip = s => String(s || '').includes('BUY') ? 'chip-emerald' : String(s || '').includes('SELL') ? 'chip-rose' : 'chip-amber';
  const gradeChip = g => (g === 'A+' || g === 'A') ? 'chip-emerald' : g === 'B' ? 'chip-blue' : 'chip-amber';

  function playAlertTone() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      [660, 880, 1046].forEach((f, i) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine'; o.frequency.value = f;
        g.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.13);
        g.gain.exponentialRampToValueAtTime(0.075, ctx.currentTime + i * 0.13 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.13 + 0.24);
        o.connect(g); g.connect(ctx.destination);
        o.start(ctx.currentTime + i * 0.13); o.stop(ctx.currentTime + i * 0.13 + 0.26);
      });
    } catch {}
  }

  /* =====================================================================
     Quantitative Indicator & Structure Engine (from REAL OHLCV candles)
  ===================================================================== */
  function computeSma(vals, period) {
    if (vals.length < period) return vals[vals.length - 1] ?? 0;
    let sum = 0;
    for (let i = vals.length - period; i < vals.length; i++) sum += vals[i];
    return sum / period;
  }

  function computeExtras(it) {
    const arr = it.chart || [];
    const n = arr.length;
    const empty = {
      pattern: { name: 'نامشخص', dir: 'neutral', note: 'داده کندلی کافی نیست.' },
      stochK: 50, stochD: 50, stochSeries: [], stochCross: null,
      roc10: 0, bullCount: 0, bearCount: 0, rangePos: 50,
      div: null, obvDiv: null, pivots: null, fibs: null,
      adx: 0, plusDI: 0, minusDI: 0, trendLabel: '—',
      vwap: it.price || 0, vwapSeries: [], vwapDist: 0,
      mfi: 50, mfiSeries: [], cci: 0, cciSeries: [], willR: -50,
      obvSeries: [], obvTrend: 'flat',
      bbWidth: 0, bbWidthAvg: 0, squeeze: false, squeezeRatio: 1,
      structure: { label: 'Range', dir: 'neutral', bos: null, swingHighs: [], swingLows: [] },
      donchian: { hi: 0, lo: 0, mid: 0 },
      ichimoku: { tenkan: 0, kijun: 0, dir: 'neutral' },
      linReg: { slopePct: 0, r2: 0, startY: 0, endY: 0, std: 0 },
      volPressure: { buyPct: 50, sellPct: 50 },
      srClusters: { supports: [], resistances: [] },
      atr: 0, atrPct: 0, expectedMove1: 0, expectedMove5: 0,
      returns: [], backtest: { trades: 0, wins: 0, winRate: 0, retPct: 0, maxDd: 0 },
      confluence: [], confluenceScore: 0, confluenceMax: 10, grade: 'C'
    };
    if (n < 16) return empty;

    const closes = arr.map(c => c.c);
    const highs = arr.map(c => c.h);
    const lows = arr.map(c => c.l);
    const vols = arr.map(c => Math.max(0, c.v || 0));
    const lastC = closes[n - 1];

    // 1) Stochastic %K (14) & %D (3) series
    const stochKArr = [];
    for (let i = 0; i < n; i++) {
      const start = Math.max(0, i - 13);
      let hi = -Infinity, lo = Infinity;
      for (let j = start; j <= i; j++) {
        if (highs[j] > hi) hi = highs[j];
        if (lows[j] < lo) lo = lows[j];
      }
      stochKArr.push(hi > lo ? ((closes[i] - lo) / (hi - lo)) * 100 : 50);
    }
    const stochSeries = stochKArr.map((k, i) => {
      const s = Math.max(0, i - 2);
      let sum = 0;
      for (let j = s; j <= i; j++) sum += stochKArr[j];
      return { k, d: sum / (i - s + 1) };
    });
    const stochK = stochSeries[n - 1].k;
    const stochD = stochSeries[n - 1].d;
    const prevS = stochSeries[n - 2];
    let stochCross = null;
    if (prevS && prevS.k <= prevS.d && stochK > stochD) stochCross = { dir: 'bull', text: 'تقاطع صعودی (%K بالای %D)' };
    else if (prevS && prevS.k >= prevS.d && stochK < stochD) stochCross = { dir: 'bear', text: 'تقاطع نزولی (%K زیر %D)' };

    // 2) Williams %R (14)
    const s14h = Math.max(...highs.slice(-14)), s14l = Math.min(...lows.slice(-14));
    const willR = s14h > s14l ? ((s14h - lastC) / (s14h - s14l)) * -100 : -50;

    // 3) ROC (10) & candle balance (20)
    const ref10 = closes[Math.max(0, n - 11)] || closes[0];
    const roc10 = ref10 > 0 ? ((lastC - ref10) / ref10) * 100 : 0;
    const s20 = arr.slice(-20);
    const bullCount = s20.filter(c => c.c >= c.o).length;
    const bearCount = s20.length - bullCount;

    // 4) Range position
    const hiAll = Math.max(...highs), loAll = Math.min(...lows);
    const rangePos = hiAll > loAll ? ((lastC - loAll) / (hiAll - loAll)) * 100 : 50;

    // 5) ATR (14) & ADX / DI+ / DI- (14)
    const tr = [highs[0] - lows[0]];
    const dmPlus = [0], dmMinus = [0];
    for (let i = 1; i < n; i++) {
      const upMove = highs[i] - highs[i - 1];
      const dnMove = lows[i - 1] - lows[i];
      tr.push(Math.max(highs[i] - lows[i], Math.abs(highs[i] - closes[i - 1]), Math.abs(lows[i] - closes[i - 1])));
      dmPlus.push(upMove > dnMove && upMove > 0 ? upMove : 0);
      dmMinus.push(dnMove > upMove && dnMove > 0 ? dnMove : 0);
    }
    const pAdx = Math.min(14, Math.floor(n / 3));
    let smTr = tr.slice(1, pAdx + 1).reduce((a, b) => a + b, 0);
    let smP = dmPlus.slice(1, pAdx + 1).reduce((a, b) => a + b, 0);
    let smM = dmMinus.slice(1, pAdx + 1).reduce((a, b) => a + b, 0);
    const dxArr = [];
    let plusDI = 0, minusDI = 0;
    for (let i = pAdx + 1; i < n; i++) {
      smTr = smTr - smTr / pAdx + tr[i];
      smP = smP - smP / pAdx + dmPlus[i];
      smM = smM - smM / pAdx + dmMinus[i];
      plusDI = smTr > 0 ? (smP / smTr) * 100 : 0;
      minusDI = smTr > 0 ? (smM / smTr) * 100 : 0;
      const dx = (plusDI + minusDI) > 0 ? (Math.abs(plusDI - minusDI) / (plusDI + minusDI)) * 100 : 0;
      dxArr.push(dx);
    }
    let adx = dxArr.length ? dxArr.slice(0, pAdx).reduce((a, b) => a + b, 0) / Math.min(pAdx, dxArr.length) : 0;
    for (let i = pAdx; i < dxArr.length; i++) adx = (adx * (pAdx - 1) + dxArr[i]) / pAdx;
    const atr = smTr / pAdx || (it.indicators?.atr || 0);
    const atrPct = lastC > 0 ? (atr / lastC) * 100 : (it.indicators?.atrPct || 0);
    const trendLabel = adx >= 35 ? 'روند بسیار قوی' : adx >= 25 ? 'روند مشخص' : adx >= 18 ? 'روند ملایم' : 'رنج / خنثی';

    // 6) Rolling VWAP
    let cumPV = 0, cumV = 0;
    const vwapSeries = arr.map(c => {
      const tp = (c.h + c.l + c.c) / 3;
      const v = Math.max(0.00001, c.v || 0);
      cumPV += tp * v; cumV += v;
      return cumV > 0 ? cumPV / cumV : c.c;
    });
    const vwap = vwapSeries[n - 1] || lastC;
    const vwapDist = vwap > 0 ? ((lastC - vwap) / vwap) * 100 : 0;

    // 7) MFI (14) — Money Flow Index
    const tpArr = arr.map(c => (c.h + c.l + c.c) / 3);
    const mfiSeries = [50];
    for (let i = 1; i < n; i++) {
      let posMF = 0, negMF = 0;
      const start = Math.max(1, i - 13);
      for (let j = start; j <= i; j++) {
        const mf = tpArr[j] * vols[j];
        if (tpArr[j] > tpArr[j - 1]) posMF += mf;
        else if (tpArr[j] < tpArr[j - 1]) negMF += mf;
      }
      if (negMF === 0 && posMF === 0) mfiSeries.push(50);
      else if (negMF === 0) mfiSeries.push(100);
      else mfiSeries.push(100 - 100 / (1 + posMF / negMF));
    }
    const mfi = mfiSeries[n - 1] ?? 50;

    // 8) CCI (20) — Commodity Channel Index
    const cciSeries = arr.map((_, i) => {
      const start = Math.max(0, i - 19);
      const sl = tpArr.slice(start, i + 1);
      const mean = sl.reduce((a, b) => a + b, 0) / sl.length;
      const md = sl.reduce((a, b) => a + Math.abs(b - mean), 0) / sl.length;
      return md > 0 ? (tpArr[i] - mean) / (0.015 * md) : 0;
    });
    const cci = cciSeries[n - 1] ?? 0;

    // 9) OBV & Trend
    const obvSeries = [0];
    for (let i = 1; i < n; i++) {
      const prev = obvSeries[i - 1];
      if (closes[i] > closes[i - 1]) obvSeries.push(prev + vols[i]);
      else if (closes[i] < closes[i - 1]) obvSeries.push(prev - vols[i]);
      else obvSeries.push(prev);
    }
    const obvNow = obvSeries[n - 1], obvPrev = obvSeries[Math.max(0, n - 12)];
    const obvRange = Math.max(...obvSeries) - Math.min(...obvSeries) || 1;
    const obvDeltaNorm = (obvNow - obvPrev) / obvRange;
    const obvTrend = obvDeltaNorm > 0.12 ? 'up' : obvDeltaNorm < -0.12 ? 'down' : 'flat';

    // 10) Bollinger Squeeze Detector
    const bbWidths = arr.map(c => {
      const mid = ((c.bbU ?? c.c) + (c.bbL ?? c.c)) / 2;
      return mid > 0 ? ((c.bbU - c.bbL) / mid) * 100 : 0;
    });
    const bbWidth = bbWidths[n - 1] || 0;
    const bbWidthAvg = bbWidths.reduce((a, b) => a + b, 0) / bbWidths.length || 1;
    const squeezeRatio = bbWidthAvg > 0 ? bbWidth / bbWidthAvg : 1;
    const squeeze = squeezeRatio < 0.72 && bbWidth > 0;

    // 11) Donchian (20) & Ichimoku Snapshot (Tenkan 9 / Kijun 26)
    const d20 = arr.slice(-20);
    const dHi = Math.max(...d20.map(c => c.h)), dLo = Math.min(...d20.map(c => c.l));
    const donchian = { hi: dHi, lo: dLo, mid: (dHi + dLo) / 2 };
    const s9 = arr.slice(-9), s26 = arr.slice(-Math.min(26, n));
    const tenkan = (Math.max(...s9.map(c => c.h)) + Math.min(...s9.map(c => c.l))) / 2;
    const kijun = (Math.max(...s26.map(c => c.h)) + Math.min(...s26.map(c => c.l))) / 2;
    const ichimoku = { tenkan, kijun, dir: tenkan > kijun ? 'bull' : tenkan < kijun ? 'bear' : 'neutral' };

    // 12) Linear Regression Channel & R² (last 30 candles)
    const lrLen = Math.min(30, n);
    const lrY = closes.slice(-lrLen);
    let sx = 0, sy = 0, sxy = 0, sxx = 0;
    for (let i = 0; i < lrLen; i++) { sx += i; sy += lrY[i]; sxy += i * lrY[i]; sxx += i * i; }
    const denom = lrLen * sxx - sx * sx || 1;
    const slope = (lrLen * sxy - sx * sy) / denom;
    const intercept = (sy - slope * sx) / lrLen;
    const yMean = sy / lrLen;
    let ssRes = 0, ssTot = 0;
    for (let i = 0; i < lrLen; i++) {
      const pred = intercept + slope * i;
      ssRes += (lrY[i] - pred) ** 2;
      ssTot += (lrY[i] - yMean) ** 2;
    }
    const r2 = ssTot > 0 ? Math.max(0, Math.min(1, 1 - ssRes / ssTot)) : 0;
    const lrStd = Math.sqrt(ssRes / Math.max(1, lrLen));
    const slopePct = yMean > 0 ? (slope / yMean) * 100 : 0;
    const linReg = {
      slopePct, r2, std: lrStd,
      startIdx: n - lrLen, endIdx: n - 1,
      startY: intercept, endY: intercept + slope * (lrLen - 1)
    };

    // 13) Market Structure (Swing Highs / Lows + BOS)
    const swingHighs = [], swingLows = [];
    for (let i = 2; i < n - 2; i++) {
      if (highs[i] > highs[i - 1] && highs[i] >= highs[i - 2] && highs[i] > highs[i + 1] && highs[i] >= highs[i + 2]) swingHighs.push({ i, p: highs[i] });
      if (lows[i] < lows[i - 1] && lows[i] <= lows[i - 2] && lows[i] < lows[i + 1] && lows[i] <= lows[i + 2]) swingLows.push({ i, p: lows[i] });
    }
    let stLabel = 'Range / Consolidation', stDir = 'neutral', bos = null;
    if (swingHighs.length >= 2 && swingLows.length >= 2) {
      const sh1 = swingHighs[swingHighs.length - 2].p, sh2 = swingHighs[swingHighs.length - 1].p;
      const sl1 = swingLows[swingLows.length - 2].p, sl2 = swingLows[swingLows.length - 1].p;
      if (sh2 > sh1 && sl2 > sl1) { stLabel = 'Uptrend (HH + HL)'; stDir = 'bull'; }
      else if (sh2 < sh1 && sl2 < sl1) { stLabel = 'Downtrend (LH + LL)'; stDir = 'bear'; }
      else if (sh2 > sh1 && sl2 < sl1) { stLabel = 'Expanding Range'; stDir = 'neutral'; }
      else if (sh2 < sh1 && sl2 > sl1) { stLabel = 'Triangle / Squeeze'; stDir = 'neutral'; }
      if (lastC > sh2) bos = { dir: 'bull', text: `شکست ساختار صعودی (BOS) بالای ${fmtP(sh2)}` };
      else if (lastC < sl2) bos = { dir: 'bear', text: `شکست ساختار نزولی (BOS) زیر ${fmtP(sl2)}` };
    }
    const structure = { label: stLabel, dir: stDir, bos, swingHighs, swingLows };

    // 14) S/R Touch Clusters
    const clusterLevels = pts => {
      const sorted = pts.map(x => x.p).sort((a, b) => a - b);
      const groups = [];
      const tol = Math.max(atr * 0.65, lastC * 0.008);
      sorted.forEach(p => {
        const g = groups.find(x => Math.abs(x.avg - p) <= tol);
        if (g) { g.sum += p; g.cnt++; g.avg = g.sum / g.cnt; }
        else groups.push({ sum: p, cnt: 1, avg: p });
      });
      return groups.sort((a, b) => b.cnt - a.cnt);
    };
    const allSwings = [...swingHighs, ...swingLows];
    const clusters = clusterLevels(allSwings);
    const srClusters = {
      supports: clusters.filter(g => g.avg <= lastC * 1.002).sort((a, b) => b.avg - a.avg).slice(0, 2),
      resistances: clusters.filter(g => g.avg > lastC * 1.002).sort((a, b) => a.avg - b.avg).slice(0, 2)
    };

    // 15) Buy / Sell Volume Pressure Proxy (14c)
    let buyVol = 0, sellVol = 0;
    arr.slice(-14).forEach(c => {
      const rng = Math.max(1e-12, c.h - c.l);
      const frac = Math.max(0, Math.min(1, (c.c - c.l) / rng));
      buyVol += (c.v || 0) * frac;
      sellVol += (c.v || 0) * (1 - frac);
    });
    const totVol = buyVol + sellVol || 1;
    const volPressure = { buyPct: (buyVol / totVol) * 100, sellPct: (sellVol / totVol) * 100 };

    // 16) Pivot Points & Fibonacci Retracement
    const pSlice = arr.slice(Math.max(0, n - 25), n - 1);
    const pH = Math.max(...pSlice.map(c => c.h)), pL = Math.min(...pSlice.map(c => c.l)), pC = pSlice[pSlice.length - 1].c;
    const pp = (pH + pL + pC) / 3;
    const pivots = { pp, r1: 2 * pp - pL, r2: pp + (pH - pL), s1: 2 * pp - pH, s2: pp - (pH - pL) };
    const fRange = hiAll - loAll;
    const fibs = {
      f0: hiAll, f382: hiAll - fRange * 0.382, f500: hiAll - fRange * 0.5,
      f618: hiAll - fRange * 0.618, f786: hiAll - fRange * 0.786, f100: loAll
    };

    // 17) Expanded Candlestick Pattern Recognition
    const c1 = arr[n - 3], c2 = arr[n - 2], c3 = arr[n - 1];
    const body = c => Math.abs(c.c - c.o);
    const rng = c => Math.max(1e-12, c.h - c.l);
    const upW = c => c.h - Math.max(c.o, c.c);
    const dnW = c => Math.min(c.o, c.c) - c.l;
    let pattern = { name: 'کندل استاندارد', dir: 'neutral', note: 'الگوی برگشتی قوی خاصی در آخرین کندل ثبت نشده است.' };

    if (c1 && c1.c > c1.o && c2.c > c2.o && c3.c > c3.o && c2.c > c1.c && c3.c > c2.c && body(c1) / rng(c1) > 0.55 && body(c2) / rng(c2) > 0.55 && body(c3) / rng(c3) > 0.55) {
      pattern = { name: 'Three White Soldiers (سه سرباز سفید)', dir: 'bull', note: 'سه کندل سبز متوالی و پرقدرت — تسلط کامل خریداران در روند صعودی.' };
    } else if (c1 && c1.c < c1.o && c2.c < c2.o && c3.c < c3.o && c2.c < c1.c && c3.c < c2.c && body(c1) / rng(c1) > 0.55 && body(c2) / rng(c2) > 0.55 && body(c3) / rng(c3) > 0.55) {
      pattern = { name: 'Three Black Crows (سه کلاغ سیاه)', dir: 'bear', note: 'سه کندل قرمز متوالی و پرقدرت — فشار فروش شدید و تداوم نزول.' };
    } else if (c3.c > c3.o && c2.c < c2.o && c3.c > c2.o && c3.o < c2.c && body(c3) > body(c2) * 0.9) {
      pattern = { name: 'Bullish Engulfing (پوشای صعودی)', dir: 'bull', note: 'کندل سبز آخر بدنه قرمز قبلی را بلعیده — قدرت خریداران بالا رفته است.' };
    } else if (c3.c < c3.o && c2.c > c2.o && c3.c < c2.o && c3.o > c2.c && body(c3) > body(c2) * 0.9) {
      pattern = { name: 'Bearish Engulfing (پوشای نزولی)', dir: 'bear', note: 'کندل قرمز آخر بدنه سبز قبلی را بلعیده — هشدار فشار فروش!' };
    } else if (c1 && c1.c < c1.o && body(c2) < body(c1) * 0.45 && c3.c > c3.o && c3.c > (c1.o + c1.c) / 2) {
      pattern = { name: 'Morning Star (ستاره صبحگاهی)', dir: 'bull', note: 'الگوی ۳ کندلی برگشت صعودی — مومنتوم فروش در حال چرخش است.' };
    } else if (c1 && c1.c > c1.o && body(c2) < body(c1) * 0.45 && c3.c < c3.o && c3.c < (c1.o + c1.c) / 2) {
      pattern = { name: 'Evening Star (ستاره شامگاهی)', dir: 'bear', note: 'الگوی ۳ کندلی برگشت نزولی — احتیاط و ذخیره سود!' };
    } else if (c3.h < c2.h && c3.l > c2.l) {
      pattern = { name: 'Inside Bar (فشردگی داخلی)', dir: 'neutral', note: 'کندل آخر کاملاً داخل کندل قبلی است — آماده شکست به یکی از دو سمت باشید.' };
    } else if (Math.abs(c3.l - c2.l) / rng(c2) < 0.08 && c3.c > c3.o && c2.c < c2.o) {
      pattern = { name: 'Tweezer Bottom (انبرک کف)', dir: 'bull', note: 'دو کف تقریباً برابر با برگشت خریداران — نشانه دفاع حمایتی.' };
    } else if (Math.abs(c3.h - c2.h) / rng(c2) < 0.08 && c3.c < c3.o && c2.c > c2.o) {
      pattern = { name: 'Tweezer Top (انبرک سقف)', dir: 'bear', note: 'دو سقف تقریباً برابر با رد قیمت — نشانه مقاومت فعال.' };
    } else if (dnW(c3) >= body(c3) * 2 && upW(c3) <= body(c3) * 0.8 && body(c3) / rng(c3) > 0.1) {
      pattern = { name: 'Hammer / Pin Bar صعودی', dir: 'bull', note: 'سایه پایین بلند — خریداران از قیمت‌های پایین‌تر دفاع کرده‌اند.' };
    } else if (upW(c3) >= body(c3) * 2 && dnW(c3) <= body(c3) * 0.8 && body(c3) / rng(c3) > 0.1) {
      pattern = { name: 'Shooting Star (رد سقف)', dir: 'bear', note: 'سایه بالا بلند — فروشندگان اجازه رشد بالاتر را نداده‌اند.' };
    } else if (body(c3) / rng(c3) < 0.13) {
      pattern = dnW(c3) > upW(c3) * 2.2
        ? { name: 'Dragonfly Doji (دوجی سنجاقک)', dir: 'bull', note: 'دوجی با سایه پایین بلند — رد قیمت پایین و احتمال چرخش صعودی.' }
        : upW(c3) > dnW(c3) * 2.2
          ? { name: 'Gravestone Doji (دوجی سنگ قبر)', dir: 'bear', note: 'دوجی با سایه بالا بلند — فشار فروش در سقف.' }
          : { name: 'Doji (تردید بازار)', dir: 'neutral', note: 'قدرت خریدار و فروشنده برابر بوده — منتظر کندل تاییدی بعدی بمانید.' };
    } else if (body(c3) / rng(c3) > 0.8) {
      pattern = c3.c >= c3.o
        ? { name: 'Bullish Marubozu (قدرت خریدار)', dir: 'bull', note: 'کندل سبز پرقدرت بدون سایه — کنترل کامل خریداران.' }
        : { name: 'Bearish Marubozu (قدرت فروشنده)', dir: 'bear', note: 'کندل قرمز پرقدرت بدون سایه — فشار فروش سنگین.' };
    }

    // 18) Divergences (RSI + OBV)
    let div = null, obvDiv = null;
    const wLen = Math.min(40, n);
    const half = Math.floor(wLen / 2);
    const h1 = arr.slice(n - wLen, n - half), h2 = arr.slice(n - half);
    const pLow1 = Math.min(...h1.map(c => c.l)), pLow2 = Math.min(...h2.map(c => c.l));
    const rLow1 = Math.min(...h1.map(c => c.rsi ?? 50)), rLow2 = Math.min(...h2.map(c => c.rsi ?? 50));
    const pHi1 = Math.max(...h1.map(c => c.h)), pHi2 = Math.max(...h2.map(c => c.h));
    const rHi1 = Math.max(...h1.map(c => c.rsi ?? 50)), rHi2 = Math.max(...h2.map(c => c.rsi ?? 50));
    if (pLow2 < pLow1 * 0.996 && rLow2 > rLow1 + 2.5 && rLow1 < 44) {
      div = { dir: 'bull', text: `واگرایی صعودی RSI: کف قیمت پایین‌تر (${fmtP(pLow2)}) ولی کف RSI بالاتر (${rLow2.toFixed(1)} > ${rLow1.toFixed(1)})` };
    } else if (pHi2 > pHi1 * 1.004 && rHi2 < rHi1 - 2.5 && rHi1 > 56) {
      div = { dir: 'bear', text: `واگرایی نزولی RSI: سقف قیمت بالاتر (${fmtP(pHi2)}) ولی سقف RSI پایین‌تر (${rHi2.toFixed(1)} < ${rHi1.toFixed(1)})` };
    }
    const obv1 = obvSeries.slice(n - wLen, n - half), obv2 = obvSeries.slice(n - half);
    if (pHi2 > pHi1 * 1.005 && Math.max(...obv2) < Math.max(...obv1)) {
      obvDiv = { dir: 'bear', text: 'واگرایی نزولی OBV: سقف جدید قیمت با حجم خرید تایید نشده است.' };
    } else if (pLow2 < pLow1 * 0.995 && Math.min(...obv2) > Math.min(...obv1)) {
      obvDiv = { dir: 'bull', text: 'واگرایی صعودی OBV: کف جدید قیمت ولی جریان حجم تجمعی در حال افزایش است.' };
    }

    // 19) Returns & Expected Move
    const returns = [];
    for (let i = 1; i < n; i++) returns.push(closes[i - 1] > 0 ? ((closes[i] - closes[i - 1]) / closes[i - 1]) * 100 : 0);
    const expectedMove1 = atr;
    const expectedMove5 = atr * Math.sqrt(5);

    // 20) Mini 55-Candle Strategy Backtest (EMA20/50 Cross + RSI filter)
    let btEq = 100, peakEq = 100, maxDd = 0, trades = 0, wins = 0, pos = 0, entryP = 0;
    for (let i = 10; i < n; i++) {
      const c = arr[i], pc = arr[i - 1];
      const bullCross = (pc.e20 <= pc.e50 && c.e20 > c.e50) || (c.e20 > c.e50 && pc.rsi < 45 && c.rsi >= 45);
      const bearCross = (pc.e20 >= pc.e50 && c.e20 < c.e50) || (c.e20 < c.e50 && pc.rsi > 55 && c.rsi <= 55);
      if (pos === 0 && bullCross) { pos = 1; entryP = c.c; }
      else if (pos === 1 && (bearCross || i === n - 1)) {
        const pnl = entryP > 0 ? (c.c - entryP) / entryP : 0;
        btEq *= (1 + pnl);
        trades++; if (pnl > 0) wins++;
        pos = 0;
        if (btEq > peakEq) peakEq = btEq;
        const dd = ((peakEq - btEq) / peakEq) * 100;
        if (dd > maxDd) maxDd = dd;
      }
    }
    const backtest = {
      trades, wins,
      winRate: trades > 0 ? (wins / trades) * 100 : 0,
      retPct: btEq - 100,
      maxDd
    };

    // 21) 10-Point Confluence Checklist & Signal Grade
    const isShortBias = String(it.signal || '').includes('SELL');
    const dir = isShortBias ? -1 : 1;
    const ind = it.indicators || {};
    const emaBull = (arr[n - 1].e20 ?? lastC) > (arr[n - 1].e50 ?? lastC);
    const macdBull = (ind.macdHist ?? 0) > 0;
    const vwapBull = lastC >= vwap;
    const volStrong = (ind.volRatio || 1) >= 1.15;
    const trendStrong = adx >= 22;
    const structOk = dir === 1 ? stDir === 'bull' : stDir === 'bear';
    const mfiOk = dir === 1 ? (mfi > 45 && mfi < 80) : (mfi < 55 && mfi > 20);
    const obvOk = dir === 1 ? obvTrend === 'up' : obvTrend === 'down';
    const rsiOk = dir === 1 ? (ind.rsi >= 32 && ind.rsi <= 68) : (ind.rsi >= 32 && ind.rsi <= 68);
    const ichiOk = dir === 1 ? ichimoku.dir === 'bull' : ichimoku.dir === 'bear';
    const pressOk = dir === 1 ? volPressure.buyPct >= 52 : volPressure.sellPct >= 52;

    const confluence = [
      { label: 'جهت EMA 20/50', ok: dir === 1 ? emaBull : !emaBull, val: emaBull ? 'صعودی' : 'نزولی' },
      { label: 'هیستوگرام MACD', ok: dir === 1 ? macdBull : !macdBull, val: macdBull ? 'مثبت' : 'منفی' },
      { label: 'جایگاه نسبت به VWAP', ok: dir === 1 ? vwapBull : !vwapBull, val: `${vwapDist >= 0 ? '+' : ''}${vwapDist.toFixed(2)}%` },
      { label: 'قدرت روند (ADX ≥ 22)', ok: trendStrong, val: adx.toFixed(1) },
      { label: 'ساختار بازار (HH/HL)', ok: structOk, val: stLabel.split(' ')[0] },
      { label: 'حجم بالای میانگین (≥ 1.15x)', ok: volStrong, val: `${(ind.volRatio || 1).toFixed(2)}x` },
      { label: 'همراهی OBV', ok: obvOk, val: obvTrend.toUpperCase() },
      { label: 'جریان پول (MFI سالم)', ok: mfiOk, val: mfi.toFixed(0) },
      { label: 'فشار خرید/فروش کندلی', ok: pressOk, val: `${(dir === 1 ? volPressure.buyPct : volPressure.sellPct).toFixed(0)}%` },
      { label: 'Tenkan / Kijun (ایچیموکو)', ok: ichiOk && rsiOk, val: ichimoku.dir === 'bull' ? 'صعودی' : 'نزولی' }
    ];
    const confluenceScore = confluence.filter(x => x.ok).length;
    const isWait = it.signal === 'NEUTRAL';
    const grade = isWait ? 'C' : confluenceScore >= 8 ? 'A+' : confluenceScore >= 6 ? 'A' : confluenceScore >= 4 ? 'B' : 'C';

    return {
      pattern, stochK, stochD, stochSeries, stochCross,
      roc10, bullCount, bearCount, rangePos,
      div, obvDiv, pivots, fibs,
      adx, plusDI, minusDI, trendLabel,
      vwap, vwapSeries, vwapDist,
      mfi, mfiSeries, cci, cciSeries, willR,
      obvSeries, obvTrend,
      bbWidth, bbWidthAvg, squeeze, squeezeRatio,
      structure, donchian, ichimoku, linReg,
      volPressure, srClusters, atr, atrPct,
      expectedMove1, expectedMove5, returns, backtest,
      confluence, confluenceScore, confluenceMax: confluence.length, grade
    };
  }

  function computePearson(rA, rB) {
    const len = Math.min(rA.length, rB.length);
    if (len < 6) return 0;
    const a = rA.slice(-len), b = rB.slice(-len);
    const ma = a.reduce((s, x) => s + x, 0) / len;
    const mb = b.reduce((s, x) => s + x, 0) / len;
    let num = 0, da = 0, db = 0;
    for (let i = 0; i < len; i++) {
      const xa = a[i] - ma, xb = b[i] - mb;
      num += xa * xb; da += xa * xa; db += xb * xb;
    }
    const den = Math.sqrt(da * db);
    return den > 0 ? Math.max(-1, Math.min(1, num / den)) : 0;
  }

  /* =====================================================================
     Scoped CSS (v4.0 — Clean, Responsive, Light/Dark Token Safe)
  ===================================================================== */
  const style = document.createElement('style');
  style.textContent = `
    .sg-dash-sec { margin-top: 34px; }
    .sg-dash-banner {
      background: linear-gradient(125deg, #060a12 0%, #0b1628 52%, #05392a 100%);
      border-radius: 24px; padding: 30px 32px; color: #fff;
      display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 28px; align-items: center;
      cursor: pointer; position: relative; overflow: hidden; border: 1px solid rgba(16, 185, 129, 0.34);
      transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.24s ease;
    }
    .sg-dash-banner:hover { transform: translateY(-4px); border-color: rgba(52, 211, 153, 0.65); }
    .sg-banner-bg-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: left center; opacity: 0.28; pointer-events: none; z-index: 0; transition: transform 0.6s ease, opacity 0.3s ease; }
    .sg-dash-banner:hover .sg-banner-bg-img { transform: scale(1.04); opacity: 0.36; }
    .sg-banner-scrim { position: absolute; inset: 0; z-index: 1; pointer-events: none; background: linear-gradient(270deg, rgba(6,10,18,0.94) 0%, rgba(7,16,30,0.82) 55%, rgba(5,42,32,0.62) 100%), radial-gradient(circle at 18% 50%, rgba(16,185,129,0.18), transparent 55%); }
    .sg-banner-content, .sg-banner-visual { position: relative; z-index: 2; }
    .sg-dash-banner h3 { font-size: clamp(1.28rem, 2.2vw, 1.56rem); font-weight: 900; line-height: 1.38; margin: 10px 0 8px; }
    .sg-dash-banner p { font-size: 0.9rem; color: rgba(226, 232, 240, 0.88); line-height: 1.82; margin-bottom: 14px; max-width: 560px; }
    .sg-spec-pills { display: flex; flex-wrap: wrap; gap: 7px; margin-bottom: 18px; }
    .sg-spec-pill { padding: 4px 10px; border-radius: 999px; font-size: 0.72rem; font-weight: 700; background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.16); color: #e2e8f0; white-space: nowrap; }
    .sg-term { background: rgba(8,13,24,0.78); backdrop-filter: blur(14px); border: 1px solid rgba(148,163,184,0.24); border-radius: 18px; overflow: hidden; box-shadow: 0 18px 40px -14px rgba(0,0,0,0.65); direction: ltr; }
    .sg-term-top { display: flex; align-items: center; justify-content: space-between; padding: 9px 13px; border-bottom: 1px solid rgba(148,163,184,0.15); background: rgba(15,23,42,0.65); font-family: var(--font-mono); font-size: 0.66rem; font-weight: 800; color: #cbd5e1; }
    .sg-term-chart { position: relative; padding: 10px 12px 6px; overflow: hidden; }
    .sg-term-chart svg { width: 100%; height: auto; display: block; }
    @keyframes sgScanSweep { 0% { transform: translateX(-20px); opacity: 0; } 15% { opacity: 1; } 85% { opacity: 1; } 100% { transform: translateX(350px); opacity: 0; } }
    .sg-scan-beam { position: absolute; top: 0; bottom: 0; left: 0; width: 34px; pointer-events: none; background: linear-gradient(90deg, transparent, rgba(16,185,129,0.34), transparent); border-right: 1.5px solid rgba(52,211,153,0.8); animation: sgScanSweep 3.4s linear infinite; }
    .sg-term-rows { display: flex; flex-direction: column; gap: 5px; padding: 0 12px 12px; font-family: var(--font-mono); }
    .sg-term-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 6px 10px; border-radius: 9px; background: rgba(255,255,255,0.045); border: 1px solid rgba(148,163,184,0.12); font-size: 0.72rem; white-space: nowrap; }
    .sg-t-badge { padding: 2px 7px; border-radius: 6px; font-size: 0.64rem; font-weight: 800; }
    .sg-t-buy { background: rgba(16,185,129,0.2); color: #34d399; border: 1px solid rgba(16,185,129,0.35); }
    .sg-t-wait { background: rgba(245,158,11,0.2); color: #fbbf24; border: 1px solid rgba(245,158,11,0.35); }
    .sg-t-sell { background: rgba(244,63,94,0.2); color: #fb7185; border: 1px solid rgba(244,63,94,0.35); }
    body.cp-locked .sg-dash-banner { filter: grayscale(0.95) saturate(0.2); opacity: 0.78; }
    body.cp-locked .sg-dash-banner:hover { filter: grayscale(0.15) saturate(0.95); opacity: 0.98; }

    .sg-hero { background: linear-gradient(125deg, #0b1120 0%, #1e3a8a 52%, #065f46 100%); border-radius: var(--radius-xl); padding: 24px 28px; color: #fff; display: flex; align-items: center; justify-content: space-between; gap: 18px; flex-wrap: wrap; margin-bottom: 16px; box-shadow: var(--shadow-md); }
    .sg-hero h1 { font-size: clamp(1.36rem, 2.4vw, 1.9rem); font-weight: 900; margin: 8px 0 6px; }
    .sg-hero p { color: rgba(255,255,255,0.88); font-size: 0.9rem; max-width: 720px; }

    .sg-summary-strip { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 9px; margin-bottom: 14px; }
    .sg-sum-card { background: var(--bg-surface); border: 1px solid var(--border); border-radius: 14px; padding: 11px 12px; text-align: center; box-shadow: var(--shadow-xs); }
    .sg-sum-card.click { cursor: pointer; transition: border-color 0.16s ease, transform 0.16s ease; }
    .sg-sum-card.click:hover { border-color: var(--blue); transform: translateY(-2px); }
    .sg-sum-lbl { font-size: 0.7rem; color: var(--text-muted); font-weight: 700; margin-bottom: 3px; }
    .sg-sum-val { font-family: var(--font-mono); font-size: 1.02rem; font-weight: 900; direction: ltr; }

    .sg-search-card { background: var(--bg-surface); border: 1.5px solid var(--blue-border); border-radius: 18px; padding: 15px 18px; margin-bottom: 14px; box-shadow: var(--shadow-xs); position: relative; }
    .sg-search-row { display: flex; gap: 9px; flex-wrap: wrap; align-items: center; }
    .sg-search-wrap { position: relative; flex: 1; min-width: 220px; }
    .sg-suggest { display: none; position: absolute; top: calc(100% + 5px); right: 0; left: 0; z-index: 40; background: var(--bg-surface); border: 1px solid var(--border-strong); border-radius: 12px; max-height: 220px; overflow-y: auto; box-shadow: var(--shadow-md); padding: 6px; }
    .sg-suggest.open { display: flex; flex-wrap: wrap; gap: 5px; }
    .sg-sug-btn { padding: 5px 10px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg-subtle); color: var(--text-primary); font-family: var(--font-mono); font-size: 0.77rem; font-weight: 800; cursor: pointer; }
    .sg-sug-btn:hover { background: var(--blue-soft); border-color: var(--blue); color: var(--blue); }
    .sg-quick-chips { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 10px; align-items: center; }
    .sg-qchip { padding: 4px 10px; border-radius: 999px; border: 1px solid var(--border); background: var(--bg-subtle); color: var(--text-secondary); font-family: var(--font-mono); font-size: 0.72rem; font-weight: 800; cursor: pointer; }
    .sg-qchip:hover, .sg-qchip.active { border-color: var(--blue); color: var(--blue); background: var(--blue-soft); }

    .sg-tabs { display: flex; gap: 7px; overflow-x: auto; padding-bottom: 6px; margin-bottom: 14px; }
    .sg-tab { display: inline-flex; align-items: center; gap: 6px; white-space: nowrap; padding: 9px 13px; border-radius: 12px; border: 1px solid var(--border); background: var(--bg-surface); color: var(--text-secondary); font-family: inherit; font-size: 0.81rem; font-weight: 800; cursor: pointer; }
    .sg-tab.active { background: var(--emerald); color: #fff; border-color: var(--emerald); box-shadow: 0 6px 16px -6px rgba(5,150,105,0.5); }
    .sg-panel { display: none; }
    .sg-panel.active { display: block; animation: viewFade 0.24s ease; }

    .sg-toolbar { background: var(--bg-surface); border: 1px solid var(--border); border-radius: 16px; padding: 12px 15px; margin-bottom: 15px; display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; }
    .sg-tf-grp { display: flex; gap: 5px; flex-wrap: wrap; align-items: center; }
    .sg-tf-btn { padding: 6px 11px; border-radius: 9px; border: 1px solid var(--border); background: var(--bg-subtle); color: var(--text-secondary); font-family: var(--font-mono); font-size: 0.77rem; font-weight: 800; cursor: pointer; }
    .sg-tf-btn.active { background: var(--blue); color: #fff; border-color: var(--blue); }

    .sg-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(294px, 1fr)); gap: 14px; }
    .sg-card { background: var(--bg-surface); border: 1.5px solid var(--border); border-radius: 18px; padding: 15px; display: flex; flex-direction: column; gap: 8px; cursor: pointer; box-shadow: var(--shadow-xs); transition: transform 0.2s ease, box-shadow 0.2s ease; position: relative; }
    .sg-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-md); }
    .sg-card.buy { border-color: var(--emerald-border); }
    .sg-card.sell { border-color: var(--rose-border); }
    .sg-card.wait { border-color: var(--amber-border); }
    .sg-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
    .sg-coin-id { display: flex; align-items: center; gap: 10px; }
    .sg-coin-badge { width: 38px; height: 38px; border-radius: 12px; display: grid; place-items: center; color: #fff; font-family: var(--font-mono); font-size: 1.02rem; font-weight: 900; flex-shrink: 0; }
    .sg-price-row { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
    .sg-price { font-family: var(--font-mono); font-size: 1.18rem; font-weight: 900; direction: ltr; }
    .sg-spark-wrap { width: 100%; height: 42px; background: var(--bg-subtle); border: 1px solid var(--border); border-radius: 9px; padding: 2px 4px; overflow: hidden; }
    .sg-meter { height: 7px; border-radius: 99px; background: var(--bg-muted); overflow: hidden; }
    .sg-meter-fill { height: 100%; border-radius: 99px; transition: width 0.45s ease; }
    .sg-levels { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; background: var(--bg-subtle); border: 1px solid var(--border); border-radius: 11px; padding: 7px; font-family: var(--font-mono); font-size: 0.7rem; direction: ltr; text-align: center; }
    .sg-levels span { display: block; color: var(--text-muted); font-size: 0.62rem; font-weight: 700; }
    .sg-ind-pills { display: flex; gap: 4px; flex-wrap: wrap; font-family: var(--font-mono); font-size: 0.66rem; direction: ltr; }
    .sg-ind-pill { padding: 3px 6px; border-radius: 6px; background: var(--bg-muted); color: var(--text-secondary); font-weight: 700; }
    .sg-unpin { position: absolute; top: -7px; left: -7px; width: 22px; height: 22px; border-radius: 50%; background: var(--rose); color: #fff; border: 2px solid var(--bg-surface); font-size: 0.7rem; font-weight: 900; display: grid; place-items: center; cursor: pointer; }

    /* Heatmap & Correlation */
    .sg-heatmap { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 9px; margin-bottom: 18px; }
    .sg-heat-tile { border-radius: 14px; padding: 14px 12px; color: #fff; cursor: pointer; transition: transform 0.16s ease; display: flex; flex-direction: column; gap: 4px; direction: ltr; border: 1px solid rgba(255,255,255,0.16); }
    .sg-heat-tile:hover { transform: translateY(-2px); }
    .sg-corr-cell { font-family: var(--font-mono); font-size: 0.73rem; font-weight: 800; padding: 8px 6px !important; border-radius: 6px; }

    .sg-table-wrap { overflow-x: auto; border: 1px solid var(--border); border-radius: 16px; background: var(--bg-surface); }
    .sg-table { width: 100%; border-collapse: collapse; min-width: 720px; font-size: 0.8rem; }
    .sg-table th, .sg-table td { padding: 10px 10px; text-align: center; border-bottom: 1px solid var(--border); white-space: nowrap; }
    .sg-table th { background: var(--bg-subtle); color: var(--text-muted); font-family: var(--font-mono); font-size: 0.71rem; font-weight: 800; }
    .sg-table td:first-child, .sg-table th:first-child { text-align: right; }
    .sg-table tbody tr:last-child td { border-bottom: none; }
    .sg-table tbody tr.click:hover { background: var(--bg-subtle); cursor: pointer; }

    /* Modal */
    .sg-modal-bg { display: none; position: fixed; inset: 0; z-index: 185; background: rgba(15,23,42,0.75); backdrop-filter: blur(5px); padding: 14px; align-items: center; justify-content: center; overflow-y: auto; }
    .sg-modal-bg.open { display: flex; }
    .sg-modal { background: var(--bg-surface); border: 1px solid var(--border); border-radius: 22px; max-width: 1080px; width: 100%; padding: 22px; box-shadow: var(--shadow-lg); max-height: 94vh; overflow-y: auto; animation: viewFade 0.22s ease; }
    .sg-mtabs { display: flex; gap: 6px; border-bottom: 1px solid var(--border); padding-bottom: 10px; margin: 12px 0 14px; flex-wrap: wrap; }
    .sg-mtab { padding: 7px 13px; border-radius: 10px; border: 1px solid var(--border); background: var(--bg-subtle); color: var(--text-secondary); font-family: inherit; font-size: 0.8rem; font-weight: 800; cursor: pointer; }
    .sg-mtab.active { background: var(--blue); color: #fff; border-color: var(--blue); }
    .sg-chart-stack { display: flex; flex-direction: column; gap: 9px; }
    .sg-chart-box { background: var(--bg-subtle); border: 1px solid var(--border); border-radius: 13px; padding: 10px; position: relative; }
    .sg-chart-lbl { display: flex; justify-content: space-between; align-items: center; font-family: var(--font-mono); font-size: 0.7rem; font-weight: 800; color: var(--text-muted); margin-bottom: 5px; direction: ltr; flex-wrap: wrap; gap: 6px; }
    .sg-hover-bar { font-family: var(--font-mono); font-size: 0.71rem; color: var(--text-primary); background: var(--bg-surface); border: 1px solid var(--border); border-radius: 8px; padding: 5px 10px; margin-bottom: 6px; direction: ltr; min-height: 28px; display: flex; gap: 11px; flex-wrap: wrap; align-items: center; }
    .sg-chart-svg { width: 100%; height: auto; display: block; cursor: crosshair; }
    .sg-ov-row { display: flex; gap: 5px; flex-wrap: wrap; }
    .sg-ov-btn { padding: 3px 9px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg-surface); color: var(--text-secondary); font-family: var(--font-mono); font-size: 0.68rem; font-weight: 800; cursor: pointer; }
    .sg-ov-btn.active { background: var(--blue-soft); border-color: var(--blue); color: var(--blue); }
    .sg-sub-charts { display: grid; grid-template-columns: 1fr 1fr; gap: 9px; }
    .sg-2col { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
    .sg-4col { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 9px; }
    .sg-checklist { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; margin: 10px 0 14px; }
    .sg-chk-item { display: flex; justify-content: space-between; align-items: center; padding: 7px 10px; border-radius: 9px; border: 1px solid var(--border); background: var(--bg-subtle); font-size: 0.77rem; gap: 8px; }
    .sg-chk-item.ok { border-color: var(--emerald-border); background: var(--emerald-soft); }
    .sg-chk-item.no { border-color: var(--rose-border); opacity: 0.86; }
    .sg-pressure-bar { height: 12px; border-radius: 99px; overflow: hidden; display: flex; background: var(--bg-muted); margin-top: 6px; }
    .sg-factor-row { padding: 9px 11px; border-radius: 10px; background: var(--bg-subtle); border: 1px solid var(--border); margin-bottom: 7px; font-size: 0.8rem; }
    .sg-factor-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 4px; }
    .sg-factor-bar { height: 5px; border-radius: 99px; background: var(--bg-muted); overflow: hidden; margin-bottom: 5px; }
    .sg-factor-fill { height: 100%; border-radius: 99px; }
    .sg-why-box { padding: 14px 16px; border-radius: 14px; margin-bottom: 12px; border: 1px solid var(--border); background: var(--bg-subtle); }
    .sg-why-box.buy { background: var(--emerald-soft); border-color: var(--emerald-border); }
    .sg-why-box.sell { background: var(--rose-soft); border-color: var(--rose-border); }
    .sg-why-box.wait { background: var(--amber-soft); border-color: var(--amber-border); }
    .sg-why-box ul { padding-right: 17px; font-size: 0.82rem; color: var(--text-primary); line-height: 1.72; margin-top: 6px; }
    .sg-plan-row { display: flex; justify-content: space-between; font-size: 0.81rem; padding: 6px 0; border-bottom: 1px dashed var(--border); gap: 8px; }
    .sg-plan-row:last-child { border-bottom: none; }
    .sg-box { background: var(--bg-surface); border: 1px solid var(--border); border-radius: 16px; padding: 16px; box-shadow: var(--shadow-xs); }
    .sg-mini-stat { background: var(--bg-subtle); border: 1px solid var(--border); border-radius: 11px; padding: 10px 10px; text-align: center; }
    .sg-mini-stat .l { font-size: 0.68rem; color: var(--text-muted); font-weight: 700; }
    .sg-mini-stat .v { font-family: var(--font-mono); font-size: 0.94rem; font-weight: 900; margin-top: 2px; direction: ltr; }
    .sg-alert-row { display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; padding: 11px 14px; border-radius: 12px; background: var(--bg-subtle); border: 1px solid var(--border); margin-bottom: 8px; font-size: 0.84rem; }
    .sg-alert-row.hit { background: var(--emerald-soft); border-color: var(--emerald); }

    @media (max-width: 1024px) {
      .sg-summary-strip { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    }
    @media (max-width: 860px) {
      .sg-dash-banner, .sg-sub-charts, .sg-2col, .sg-checklist { grid-template-columns: 1fr; }
      .sg-summary-strip, .sg-4col { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }
  `;
  document.head.appendChild(style);

  /* =====================================================================
     1. Dashboard Banner & Sidebar Entry
  ===================================================================== */
  const anchor = document.getElementById('vdDashSection') || document.getElementById('exDashSection') || document.getElementById('chaptersSection');
  if (anchor && !document.getElementById('sgDashSection')) {
    const sec = document.createElement('div');
    sec.className = 'sg-dash-sec'; sec.id = 'sgDashSection';
    sec.innerHTML = `
      <div class="dash-sec-head">
        <div>
          <h2>بخش چهارم: مرکز سیگنال‌های زنده هوشمند (Live Signals v4)</h2>
          <p>تحلیل کمی و زنده هر ارز با اسکرینر پیشرفته، ماتریس همبستگی، بک‌تست ۵۵ کندل، ساختار بازار و ماشین‌حساب اهرم!</p>
        </div>
        <span class="chip chip-emerald"><span class="live-dot"></span>داده زنده • ۴ تایم‌فریم</span>
      </div>
      <div class="sg-dash-banner" id="sgDashBanner">
        <img class="sg-banner-bg-img" src="https://images.unsplash.com/photo-1718157582118-f04597eaae56?w=1000&q=75&auto=format&fit=crop" alt="" loading="lazy" onerror="this.remove()" />
        <div class="sg-banner-scrim"></div>
        <div class="sg-banner-content">
          <span class="chip" style="background:rgba(16,185,129,0.2);color:#a7f3d0;border:1px solid rgba(16,185,129,0.42)"><span class="live-dot"></span>ترمینال کمی v4.0 • ADX / MFI / OBV / VWAP</span>
          <h3>اسکنر کمی کامل با ۱۵+ شاخص زنده، بک‌تست، اسکرینر و ماتریس همبستگی</h3>
          <p>هر ارزی را مثل <span class="ltr mono" style="color:#a7f3d0;font-weight:700">BTC, PEPE, SUI, LINK, AVAX, TON</span> جستجو کنید — گریدبندی سیگنال (<strong>A+ تا C</strong>)، <strong>چک‌لیست ۱۰ تاییدیه</strong>، تشخیص <strong>Squeeze / BOS / Divergence</strong>، <strong>DCA پلکانی</strong> و مقایسه زنده!</p>
          <div class="sg-spec-pills">
            <span class="sg-spec-pill">15+ اندیکاتور کمی</span>
            <span class="sg-spec-pill">اسکرینر + فیلتر</span>
            <span class="sg-spec-pill">بک‌تست زنده</span>
            <span class="sg-spec-pill">ماتریس همبستگی</span>
          </div>
          <span class="btn btn-white btn-sm">باز کردن ترمینال سیگنال‌ها<svg class="icon icon-sm"><use href="#i-arrow-left"></use></svg></span>
        </div>
        <div class="sg-banner-visual">
          <div class="sg-term">
            <div class="sg-term-top"><span style="display:flex;align-items:center;gap:6px;color:#34d399"><span class="live-dot" style="width:6px;height:6px"></span>QUANT SCANNER v4.0</span><span style="color:#94a3b8">PRO SUITE</span></div>
            <div class="sg-term-chart">
              <div class="sg-scan-beam"></div>
              <svg viewBox="0 0 320 96" fill="none">
                <path d="M8 24H312M8 50H312M8 76H312" stroke="rgba(148,163,184,0.12)" stroke-dasharray="3 4"/>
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
                <path d="M16 70 Q90 54 166 44 T290 22" stroke="#38bdf8" stroke-width="2" fill="none" stroke-linecap="round"/>
                <path d="M16 78 Q100 66 176 54 T290 36" stroke="#fbbf24" stroke-width="1.5" fill="none" stroke-dasharray="4 3" opacity="0.85"/>
              </svg>
            </div>
            <div class="sg-term-rows">
              <div class="sg-term-row"><span style="color:#fff;font-weight:800">Confluence Grade</span><span style="color:#94a3b8">A+ / A / B / C</span><span class="sg-t-badge sg-t-buy">10-PT</span></div>
              <div class="sg-term-row"><span style="color:#fff;font-weight:800">Quant Screener</span><span style="color:#94a3b8">ADX • MFI • SQZ</span><span class="sg-t-badge sg-t-wait">NEW</span></div>
              <div class="sg-term-row"><span style="color:#fff;font-weight:800">Correlation & BT</span><span style="color:#94a3b8">Pearson + 55c</span><span class="sg-t-badge sg-t-sell">LIVE</span></div>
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
    sb.className = 'side-item'; sb.id = 'navHub-signals';
    sb.innerHTML = `<span class="side-item-left"><svg class="icon icon-sm"><use href="#i-zap"></use></svg><span class="side-item-text">سیگنال‌های زنده</span></span><span class="chip chip-emerald" style="font-size:0.62rem;padding:2px 6px">v4</span>`;
    sb.addEventListener('click', () => {
      if (document.body.classList.contains('cp-locked') && typeof window.openUnlockModal === 'function') {
        return window.openUnlockModal('unlock', 'مرکز سیگنال‌های زنده هوشمند');
      }
      openSignalsHub();
    });
    sideHubsNav.prepend(sb);
  }

  /* =====================================================================
     2. Build Dedicated #viewSignalsHub Workspace (7 Clean Tabs!)
  ===================================================================== */
  const contentPad = document.querySelector('.content-pad');
  const view = document.createElement('section');
  view.className = 'view'; view.id = 'viewSignalsHub';

  view.innerHTML = `
    <div class="sg-hero">
      <div>
        <span class="chip" style="background:rgba(16,185,129,0.22);color:#a7f3d0;border:1px solid rgba(16,185,129,0.4)"><span class="live-dot"></span>Live Quantitative Terminal v4.0</span>
        <h1>مرکز سیگنال‌های زنده، اسکرینر کمی و ابزارهای حرفه‌ای</h1>
        <p>۱۵+ اندیکاتور محاسبه‌شده روی کندل واقعی (<strong>ADX, MFI, CCI, OBV, VWAP, BB Squeeze, Ichimoku, LinReg R²</strong>)، گریدبندی تاییدیه (<strong>A+ تا C</strong>)، <strong>بک‌تست زنده</strong> و <strong>ماتریس همبستگی</strong>.</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button class="btn btn-white btn-sm" id="sgRefreshBtn"><svg class="icon icon-sm"><use href="#i-refresh"></use></svg>اسکن مجدد الان</button>
        <button class="btn btn-sm" id="sgAutoBtn" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.3)">Auto: 60s ON</button>
      </div>
    </div>

    <div class="sg-search-card">
      <div style="font-size:0.84rem;font-weight:800;margin-bottom:8px;display:flex;align-items:center;gap:7px">
        <svg class="icon icon-sm" style="color:var(--blue)"><use href="#i-globe"></use></svg>
        جستجوی زنده هر ارز دلخواه (همه جفت‌ارزهای USDT)
      </div>
      <div class="sg-search-row">
        <div class="sg-search-wrap">
          <input id="sgSearchInput" class="input mono" placeholder="نام ارز (مثلاً: PEPE, SUI, AVAX, LINK, TON, ARB, NEAR)..." autocomplete="off" />
          <div class="sg-suggest" id="sgSuggestBox"></div>
        </div>
        <select id="sgSearchTf" class="input mono" style="width:auto;min-width:95px">
          <option value="15m">15m</option><option value="1h">1H</option><option value="4h" selected>4H</option><option value="1d">1D</option>
        </select>
        <button class="btn btn-primary btn-sm" id="sgSearchBtn">تحلیل و نمایش</button>
      </div>
      <div class="sg-quick-chips">
        <span style="font-size:0.74rem;color:var(--text-muted);font-weight:700">جستجوی سریع:</span>
        ${['PEPE','SUI','AVAX','LINK','ARB','OP','NEAR','AAVE','LTC','TON','WIF','UNI'].map(c => `<button class="sg-qchip" data-sgq="${c}">${c}</button>`).join('')}
      </div>
    </div>

    <div class="sg-tabs">
      <button class="sg-tab active" data-sgtab="cards"><svg class="icon icon-sm"><use href="#i-zap"></use></svg>سیگنال‌های زنده</button>
      <button class="sg-tab" data-sgtab="screener"><svg class="icon icon-sm"><use href="#i-filter"></use></svg>اسکرینر کمی</button>
      <button class="sg-tab" data-sgtab="heatmap"><svg class="icon icon-sm"><use href="#i-grid"></use></svg>هیت‌مپ و همبستگی</button>
      <button class="sg-tab" data-sgtab="matrix"><svg class="icon icon-sm"><use href="#i-layers"></use></svg>ماتریس 4 TF</button>
      <button class="sg-tab" data-sgtab="compare"><svg class="icon icon-sm"><use href="#i-chart"></use></svg>مقایسه ۲ ارز</button>
      <button class="sg-tab" data-sgtab="alerts"><svg class="icon icon-sm"><use href="#i-alert"></use></svg>هشدار قیمت (<span id="sgAlertCnt">0</span>)</button>
      <button class="sg-tab" data-sgtab="log"><svg class="icon icon-sm"><use href="#i-book"></use></svg>تاریخچه (<span id="sgLogCnt">0</span>)</button>
    </div>

    <!-- TAB 1: Live Signals Grid -->
    <div class="sg-panel active" id="sgPanel-cards">
      <div class="sg-summary-strip" id="sgSummaryStrip"></div>
      <div class="sg-toolbar">
        <div class="sg-tf-grp">
          <span style="font-size:0.78rem;font-weight:800;color:var(--text-muted)">TF:</span>
          <button class="sg-tf-btn" data-sgtf="15m">15m</button>
          <button class="sg-tf-btn" data-sgtf="1h">1H</button>
          <button class="sg-tf-btn active" data-sgtf="4h">4H</button>
          <button class="sg-tf-btn" data-sgtf="1d">1D</button>
          <span style="font-size:0.78rem;font-weight:800;color:var(--text-muted);margin-right:8px">Sort:</span>
<select id="sgSortSel" class="input mono" style="width:auto;padding:5px 9px;font-size:0.75rem">
            <option value="score">Score</option>
            <option value="grade">Confluence Grade</option>
            <option value="adx">Trend (ADX)</option>
            <option value="vol">Volume Ratio</option>
            <option value="chg">24h %</option>
            <option value="rsi">RSI (Low→High)</option>
            <option value="mfi">MFI (Low→High)</option>
          </select>
          <span style="font-size:0.78rem;font-weight:800;color:var(--text-muted);margin-right:8px">Coins:</span>
          <select id="sgPackSel" class="input mono" style="width:auto;padding:5px 9px;font-size:0.75rem">
            <option value="8">Top 8</option>
            <option value="16">Top 16</option>
            <option value="24" selected>Top 24</option>
            <option value="36">All 36</option>
          </select>
        </div>
        <div class="sg-tf-grp">
          <button class="sg-tf-btn active" data-sgflt="all">All</button>
          <button class="sg-tf-btn" data-sgflt="buy">BUY</button>
          <button class="sg-tf-btn" data-sgflt="sell">SELL</button>
          <button class="sg-tf-btn" data-sgflt="wait">WAIT</button>
          <span class="chip chip-muted mono" id="sgMetaChip">—</span>
        </div>
      </div>
      <div class="sg-grid" id="sgGrid"></div>
    </div>

    <!-- TAB 2: Advanced Screener -->
    <div class="sg-panel" id="sgPanel-screener">
      <div class="sg-box" style="margin-bottom:12px">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px">
          <h3 style="font-size:1rem">اسکرینر کمی و فیلترهای آماده (بر اساس داده‌های زنده تایم‌فریم فعلی)</h3>
          <span class="chip chip-blue mono" id="sgScrCnt">0 matches</span>
        </div>
        <div class="sg-quick-chips" style="margin-top:0">
          ${[
            ['all', 'همه ارزها'],
            ['gradeA', 'کیفیت بالا (A+ / A)'],
            ['squeeze', 'فشردگی آماده انفجار (SQZ)'],
            ['trend', 'روند قوی (ADX ≥ 25)'],
            ['oversold', 'اشباع فروش (RSI/MFI < 38)'],
            ['overbought', 'اشباع خرید (RSI/MFI > 65)'],
            ['div', 'دارای واگرایی (RSI/OBV)'],
            ['vol', 'جهش حجم (≥ 1.4x)']
          ].map(([k, lbl]) => `<button class="sg-qchip ${k === 'all' ? 'active' : ''}" data-sgscr="${k}">${lbl}</button>`).join('')}
        </div>
      </div>
      <div class="sg-table-wrap" id="sgScreenerWrap"></div>
    </div>

    <!-- TAB 3: Heatmap & Pearson Correlation -->
    <div class="sg-panel" id="sgPanel-heatmap">
      <div class="sg-box" style="margin-bottom:14px">
        <h3 style="margin-bottom:4px">نقشه حرارتی مومنتوم (Momentum Heatmap)</h3>
        <p style="font-size:0.81rem;color:var(--text-muted);margin-bottom:12px">رنگ کاشی بر اساس تغییرات قیمت و جهت سیگنال؛ با کلیک روی هر ارز وارد تحلیل کامل آن می‌شوید.</p>
        <div class="sg-heatmap" id="sgHeatmapGrid"></div>
      </div>
      <div class="sg-box">
        <h3 style="margin-bottom:4px">ماتریس همبستگی پیرسون (Correlation Matrix)</h3>
        <p style="font-size:0.81rem;color:var(--text-muted);margin-bottom:12px">عدد نزدیک به <strong>+1.00</strong> یعنی دو ارز دقیقاً هم‌جهت حرکت می‌کنند (ریسک متمرکز!). عدد نزدیک به <strong>0</strong> یا منفی یعنی تنوع‌بخشی واقعی.</p>
        <div class="sg-table-wrap" id="sgCorrWrap"></div>
      </div>
    </div>

    <!-- TAB 4: Matrix -->
    <div class="sg-panel" id="sgPanel-matrix">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px">
        <p style="font-size:0.85rem;color:var(--text-secondary)">قوی‌ترین سیگنال‌ها وقتی هستند که <strong>۳ یا ۴ تایم‌فریم همزمان</strong> هم‌جهت باشند!</p>
        <button class="btn btn-secondary btn-sm" id="sgLoadMatrixBtn"><svg class="icon icon-sm"><use href="#i-refresh"></use></svg>بروزرسانی ماتریس</button>
      </div>
      <div class="sg-table-wrap" id="sgMatrixWrap"><div style="padding:24px;text-align:center;color:var(--text-muted)">در حال اسکن ۴ تایم‌فریم...</div></div>
    </div>

    <!-- TAB 5: Compare 2 Coins -->
    <div class="sg-panel" id="sgPanel-compare">
      <div class="sg-box">
        <h3 style="margin-bottom:6px">مقایسه زنده ۲ ارز + نمودار قدرت نسبی (Normalized = 100)</h3>
        <p style="font-size:0.83rem;color:var(--text-muted);margin-bottom:12px">هر دو نماد را بنویسید (مثلاً <code>BTC</code> در برابر <code>ETH</code> یا <code>SOL</code> در برابر <code>SUI</code>):</p>
        <div style="display:flex;gap:9px;flex-wrap:wrap;align-items:center;margin-bottom:16px">
          <input id="sgCmpA" class="input mono" style="max-width:140px" value="BTC" />
          <span style="font-weight:900;color:var(--text-muted)">VS</span>
          <input id="sgCmpB" class="input mono" style="max-width:140px" value="SOL" />
          <select id="sgCmpTf" class="input mono" style="width:auto">
            <option value="15m">15m</option><option value="1h">1H</option><option value="4h" selected>4H</option><option value="1d">1D</option>
          </select>
          <button class="btn btn-primary btn-sm" id="sgCmpRunBtn">مقایسه زنده</button>
        </div>
        <div id="sgCmpOut"></div>
      </div>
    </div>

    <!-- TAB 6: Live Price Alerts -->
    <div class="sg-panel" id="sgPanel-alerts">
      <div class="sg-box">
        <h3 style="margin-bottom:6px">هشدار قیمت زنده داخل مرورگر (با زنگ هشدار!)</h3>
        <p style="font-size:0.82rem;color:var(--text-muted);margin-bottom:12px">تا زمانی که این صفحه باز است، با هر اسکن خودکار (هر ۶۰ ثانیه) قیمت‌ها بررسی می‌شوند و در صورت عبور، زنگ هشدار و پیام نمایش داده می‌شود.</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:end;margin-bottom:16px">
          <div class="field" style="min-width:120px"><label>ارز (Symbol)</label><input id="sgAlCoin" class="input mono" value="BTC" /></div>
          <div class="field" style="min-width:130px"><label>شرط</label><select id="sgAlCond" class="input"><option value="above">بالاتر از (ABOVE)</option><option value="below">پایین‌تر از (BELOW)</option></select></div>
          <div class="field" style="min-width:160px"><label>قیمت هدف ($)</label><input id="sgAlPrice" type="number" step="any" class="input mono" placeholder="مثلاً 100000" /></div>
          <button class="btn btn-emerald btn-sm" id="sgAlAddBtn">+ ثبت هشدار</button>
        </div>
        <div id="sgAlertsList"></div>
      </div>
    </div>

    <!-- TAB 7: Signal Log with Stats & CSV Export -->
    <div class="sg-panel" id="sgPanel-log">
      <div class="sg-4col" id="sgLogStats" style="margin-bottom:12px"></div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px">
        <p style="font-size:0.85rem;color:var(--text-secondary)">نتیجه واقعی سیگنال‌های ذخیره‌شده خودتان را با قیمت لحظه‌ای مقایسه کنید!</p>
        <div style="display:flex;gap:7px;flex-wrap:wrap">
          <button class="btn btn-emerald btn-sm" id="sgCheckLogLive"><svg class="icon icon-sm"><use href="#i-refresh"></use></svg>بررسی نتیجه زنده</button>
          <button class="btn btn-secondary btn-sm" id="sgExportCsvBtn"><svg class="icon icon-sm"><use href="#i-download"></use></svg>خروجی CSV</button>
          <button class="btn btn-rose btn-sm" id="sgClearLog">پاک کردن همه</button>
        </div>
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
     Interactive SVG Chart Builders
  ===================================================================== */
  function buildSparklineSvg(it) {
    const arr = (it.chart || []).slice(-30);
    if (arr.length < 2) return '';
    const W = 260, H = 36, pad = 3;
    const vals = arr.map(c => c.c);
    const hi = Math.max(...vals), lo = Math.min(...vals), span = Math.max(lo * 0.001, hi - lo);
    const xAt = i => pad + (i / (arr.length - 1)) * (W - pad * 2);
    const yAt = v => pad + (1 - (v - lo) / span) * (H - pad * 2);
    const cls = sigClass(it.signal);
    const col = cls === 'buy' ? '#059669' : cls === 'sell' ? '#e11d48' : '#d97706';
    const pts = vals.map((v, i) => `${xAt(i).toFixed(1)},${yAt(v).toFixed(1)}`).join(' ');
    const areaPts = `${pad},${H - pad} ${pts} ${W - pad},${H - pad}`;
    const ly = yAt(vals[vals.length - 1]);
    return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" style="width:100%;height:100%;display:block">
      <polygon points="${areaPts}" fill="${col}" fill-opacity="0.14"/>
      <polyline points="${pts}" fill="none" stroke="${col}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="${xAt(vals.length - 1).toFixed(1)}" cy="${ly.toFixed(1)}" r="2.8" fill="${col}"/>
    </svg>`;
  }

  function buildMainChartSvg(it, ex) {
    const arr = it.chart || [];
    if (!arr.length) return '';
    const W = 680, H = 278, padL = 12, padR = 80, padT = 16, padB = 18;
    const plotW = W - padL - padR, plotH = H - padT - padB;
    const vals = arr.flatMap(c => [c.h, c.l]);
    if (overlayEma) arr.forEach(c => vals.push(c.e20, c.e50));
    if (overlayBB) arr.forEach(c => vals.push(c.bbU, c.bbL));
    if (overlayVwap && ex?.vwapSeries?.length) ex.vwapSeries.forEach(v => vals.push(v));
    if (overlaySR) vals.push(it.indicators.swingHigh, it.indicators.swingLow);
    if (it.plan.side !== 'WAIT') vals.push(it.plan.sl, it.plan.tp1);
    const hi = Math.max(...vals), lo = Math.min(...vals);
    const span = Math.max(it.price * 0.004, hi - lo);
    const yAt = v => padT + (1 - (v - lo) / span) * plotH;
    const stepX = plotW / arr.length;
    const cw = Math.max(3.8, stepX * 0.56);
    const xAt = i => padL + i * stepX + stepX / 2;

    const grid = [0, 0.25, 0.5, 0.75, 1].map(f => {
      const val = lo + span * f, y = yAt(val);
      return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="var(--border)" stroke-dasharray="3 4"/><text x="${W - padR + 5}" y="${(y + 3).toFixed(1)}" font-family="JetBrains Mono" font-size="8.5" fill="var(--text-muted)">${fmtP(val).replace('$','')}</text>`;
    }).join('');

    let bbSvg = '';
    if (overlayBB) {
      const uPts = arr.map((c, i) => `${xAt(i).toFixed(1)},${yAt(c.bbU).toFixed(1)}`);
      const lPts = arr.map((c, i) => `${xAt(i).toFixed(1)},${yAt(c.bbL).toFixed(1)}`).reverse();
      bbSvg = `<polygon points="${uPts.concat(lPts).join(' ')}" fill="#6366f1" fill-opacity="0.08"/>
        <polyline points="${uPts.join(' ')}" fill="none" stroke="#6366f1" stroke-width="0.95" opacity="0.48" stroke-dasharray="3 3"/>
        <polyline points="${arr.map((c, i) => `${xAt(i).toFixed(1)},${yAt(c.bbL).toFixed(1)}`).join(' ')}" fill="none" stroke="#6366f1" stroke-width="0.95" opacity="0.48" stroke-dasharray="3 3"/>`;
    }

    let donchianSvg = '';
    if (overlayDonchian && ex?.donchian) {
      const yh = yAt(ex.donchian.hi), yl = yAt(ex.donchian.lo);
      donchianSvg = `<rect x="${padL}" y="${yh.toFixed(1)}" width="${plotW}" height="${Math.max(1, yl - yh).toFixed(1)}" fill="#0ea5e9" fill-opacity="0.04"/><line x1="${padL}" y1="${yh.toFixed(1)}" x2="${W - padR}" y2="${yh.toFixed(1)}" stroke="#0ea5e9" stroke-width="1" stroke-dasharray="4 3"/><line x1="${padL}" y1="${yl.toFixed(1)}" x2="${W - padR}" y2="${yl.toFixed(1)}" stroke="#0ea5e9" stroke-width="1" stroke-dasharray="4 3"/>`;
    }

    let linRegSvg = '';
    if (overlayLinReg && ex?.linReg) {
      const lr = ex.linReg;
      const x1 = xAt(lr.startIdx), x2 = xAt(lr.endIdx);
      const y1 = yAt(lr.startY), y2 = yAt(lr.endY);
      const dy = (lr.std * 1.5 / span) * plotH;
      linRegSvg = `<polygon points="${x1},${y1 - dy} ${x2},${y2 - dy} ${x2},${y2 + dy} ${x1},${y1 + dy}" fill="#f59e0b" fill-opacity="0.09"/>
        <line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="5 3"/>`;
    }

    let fibSvg = '';
    if (overlayFib && ex?.fibs) {
      fibSvg = [
        [ex.fibs.f382, '#64748b', '0.382'], [ex.fibs.f500, '#4f46e5', '0.500'], [ex.fibs.f618, '#d97706', '0.618']
      ].map(([fv, col, lbl]) => {
        const y = yAt(fv);
        if (y < padT || y > padT + plotH) return '';
        return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="${col}" stroke-width="1.05" stroke-dasharray="6 3"/><text x="${W - padR - 4}" y="${(y - 3).toFixed(1)}" text-anchor="end" font-family="JetBrains Mono" font-size="7.5" font-weight="800" fill="${col}">Fib ${lbl}</text>`;
      }).join('');
    }

    let emaSvg = '';
    if (overlayEma) {
      const mkP = k => arr.map((c, i) => `${i === 0 ? 'M' : 'L'}${xAt(i).toFixed(1)} ${yAt(c[k] ?? c.c).toFixed(1)}`).join(' ');
      emaSvg = `<path d="${mkP('e100')}" fill="none" stroke="#4f46e5" stroke-width="1.2" opacity="0.65" stroke-dasharray="4 3"/><path d="${mkP('e50')}" fill="none" stroke="#d97706" stroke-width="1.5"/><path d="${mkP('e20')}" fill="none" stroke="#2563eb" stroke-width="1.5"/>`;
    }

    let vwapSvg = '';
    if (overlayVwap && ex?.vwapSeries?.length) {
      vwapSvg = `<path d="${ex.vwapSeries.map((v, i) => `${i === 0 ? 'M' : 'L'}${xAt(i).toFixed(1)} ${yAt(v).toFixed(1)}`).join(' ')}" fill="none" stroke="#ec4899" stroke-width="1.6" opacity="0.9"/>`;
    }

    const candlesSvg = arr.map((c, i) => {
      const cx = xAt(i), bull = c.c >= c.o, col = bull ? '#059669' : '#e11d48';
      const top = yAt(Math.max(c.o, c.c)), h = Math.max(1.8, Math.abs(yAt(c.o) - yAt(c.c)));
      return `<line x1="${cx.toFixed(1)}" y1="${yAt(c.h).toFixed(1)}" x2="${cx.toFixed(1)}" y2="${yAt(c.l).toFixed(1)}" stroke="${col}" stroke-width="1.3"/><rect x="${(cx - cw/2).toFixed(1)}" y="${top.toFixed(1)}" width="${cw.toFixed(1)}" height="${h.toFixed(1)}" rx="1" fill="${col}"/>`;
    }).join('');

    const mkLine = (p, col, txt) => {
      const y = Math.max(padT + 4, Math.min(padT + plotH - 4, yAt(p)));
      return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="${col}" stroke-width="1.15" stroke-dasharray="5 3"/><rect x="${padL + 2}" y="${(y - 7.5).toFixed(1)}" width="38" height="13" rx="3" fill="${col}"/><text x="${padL + 21}" y="${(y + 1.8).toFixed(1)}" text-anchor="middle" font-family="JetBrains Mono" font-size="7.2" font-weight="800" fill="#fff">${txt}</text>`;
    };
    let linesSvg = '';
    if (overlaySR) {
      (ex?.srClusters?.supports || []).forEach(s => {
        const y = yAt(s.avg);
        if (y >= padT && y <= padT + plotH) linesSvg += `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="#059669" stroke-width="0.9" stroke-dasharray="2 3" opacity="0.65"/>`;
      });
      (ex?.srClusters?.resistances || []).forEach(r => {
        const y = yAt(r.avg);
        if (y >= padT && y <= padT + plotH) linesSvg += `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="#e11d48" stroke-width="0.9" stroke-dasharray="2 3" opacity="0.65"/>`;
      });
    }
    if (it.plan.side !== 'WAIT') linesSvg += mkLine(it.plan.tp1, '#059669', 'TP1') + mkLine(it.price, '#2563eb', 'NOW') + mkLine(it.plan.sl, '#e11d48', 'SL');
    else linesSvg += mkLine(it.price, '#d97706', 'NOW');

    return `<svg id="sgInteractiveSvg" class="sg-chart-svg" viewBox="0 0 ${W} ${H}">${grid}${bbSvg}${donchianSvg}${linRegSvg}${fibSvg}${candlesSvg}${emaSvg}${vwapSvg}${linesSvg}<line id="sgCrossLine" x1="0" y1="${padT}" x2="0" y2="${H - padB}" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="3 2" visibility="hidden"/></svg>`;
  }

  function buildVolumeSvg(it) {
    const arr = it.chart || [];
    const W = 680, H = 64, padL = 12, padR = 80, padT = 8, padB = 8;
    const plotW = W - padL - padR, plotH = H - padT - padB;
    const maxV = Math.max(...arr.map(c => c.v), it.indicators.avgVol || 1, 1);
    const stepX = plotW / arr.length, cw = Math.max(3, stepX * 0.62);
    const bars = arr.map((c, i) => {
      const cx = padL + i * stepX + stepX / 2, bh = Math.max(2, (c.v / maxV) * plotH);
      return `<rect x="${(cx - cw/2).toFixed(1)}" y="${(H - padB - bh).toFixed(1)}" width="${cw.toFixed(1)}" height="${bh.toFixed(1)}" rx="1" fill="${c.c >= c.o ? '#059669' : '#e11d48'}" opacity="0.72"/>`;
    }).join('');
    const avgY = H - padB - ((it.indicators.avgVol || 0) / maxV) * plotH;
    return `<svg class="sg-chart-svg" viewBox="0 0 ${W} ${H}">${bars}<line x1="${padL}" y1="${avgY.toFixed(1)}" x2="${W - padR}" y2="${avgY.toFixed(1)}" stroke="#d97706" stroke-width="1.3" stroke-dasharray="4 3"/><text x="${W - padR + 5}" y="${(avgY + 3).toFixed(1)}" font-family="JetBrains Mono" font-size="8" fill="#d97706">AVG</text></svg>`;
  }

  function buildOscLineSvg(series, hiBound, loBound, color, labelLo, labelHi, fixedMax = null, fixedMin = null) {
    const W = 320, H = 94, pad = 10, padR = 32;
    const plotW = W - pad - padR, plotH = H - pad * 2;
    const mx = fixedMax !== null ? fixedMax : Math.max(...series, hiBound);
    const mn = fixedMin !== null ? fixedMin : Math.min(...series, loBound);
    const span = Math.max(1e-6, mx - mn);
    const xAt = i => pad + (i / Math.max(1, series.length - 1)) * plotW;
    const yAt = v => pad + (1 - (Math.max(mn, Math.min(mx, v)) - mn) / span) * plotH;
    const path = series.map((v, i) => `${i === 0 ? 'M' : 'L'}${xAt(i).toFixed(1)} ${yAt(v).toFixed(1)}`).join(' ');
    return `<svg class="sg-chart-svg" viewBox="0 0 ${W} ${H}">
      <rect x="${pad}" y="${yAt(mx)}" width="${plotW}" height="${Math.max(0, yAt(hiBound) - yAt(mx))}" fill="#e11d48" fill-opacity="0.08"/>
      <rect x="${pad}" y="${yAt(loBound)}" width="${plotW}" height="${Math.max(0, yAt(mn) - yAt(loBound))}" fill="#059669" fill-opacity="0.08"/>
      <line x1="${pad}" y1="${yAt(hiBound)}" x2="${W - padR}" y2="${yAt(hiBound)}" stroke="#e11d48" stroke-dasharray="3 3" stroke-width="0.9"/>
      <line x1="${pad}" y1="${yAt(loBound)}" x2="${W - padR}" y2="${yAt(loBound)}" stroke="#059669" stroke-dasharray="3 3" stroke-width="0.9"/>
      <path d="${path}" fill="none" stroke="${color}" stroke-width="1.8"/>
      <text x="${W - padR + 4}" y="${yAt(hiBound) + 3}" font-family="JetBrains Mono" font-size="7.8" fill="#e11d48">${labelHi}</text>
      <text x="${W - padR + 4}" y="${yAt(loBound) + 3}" font-family="JetBrains Mono" font-size="7.8" fill="#059669">${labelLo}</text>
    </svg>`;
  }

  function buildStochSvg(ex) {
    const ss = ex.stochSeries || [];
    const W = 320, H = 94, pad = 10, padR = 30;
    const plotW = W - pad - padR, plotH = H - pad * 2;
    const xAt = i => pad + (i / Math.max(1, ss.length - 1)) * plotW;
    const yAt = v => pad + (1 - Math.max(0, Math.min(100, v)) / 100) * plotH;
    const kP = ss.map((s, i) => `${i === 0 ? 'M' : 'L'}${xAt(i).toFixed(1)} ${yAt(s.k).toFixed(1)}`).join(' ');
    const dP = ss.map((s, i) => `${i === 0 ? 'M' : 'L'}${xAt(i).toFixed(1)} ${yAt(s.d).toFixed(1)}`).join(' ');
    return `<svg class="sg-chart-svg" viewBox="0 0 ${W} ${H}">
      <line x1="${pad}" y1="${yAt(80)}" x2="${W - padR}" y2="${yAt(80)}" stroke="#e11d48" stroke-dasharray="3 3" stroke-width="0.8"/>
      <line x1="${pad}" y1="${yAt(20)}" x2="${W - padR}" y2="${yAt(20)}" stroke="#059669" stroke-dasharray="3 3" stroke-width="0.8"/>
      <path d="${dP}" fill="none" stroke="#d97706" stroke-width="1.3"/>
      <path d="${kP}" fill="none" stroke="#2563eb" stroke-width="1.8"/>
      <text x="${W - padR + 4}" y="${yAt(80) + 3}" font-family="JetBrains Mono" font-size="7.8" fill="#e11d48">80</text>
      <text x="${W - padR + 4}" y="${yAt(20) + 3}" font-family="JetBrains Mono" font-size="7.8" fill="#059669">20</text>
    </svg>`;
  }

  function buildMacdSvg(it) {
    const arr = it.chart || [];
    const W = 320, H = 94, pad = 10, padR = 14;
    const plotW = W - pad - padR, plotH = H - pad * 2;
    const vals = arr.flatMap(c => [c.macd ?? 0, c.macdSig ?? 0, c.macdHist ?? 0]);
    const maxAbs = Math.max(...vals.map(Math.abs), 0.000001);
    const xAt = i => pad + (i / Math.max(1, arr.length - 1)) * plotW;
    const yAt = v => pad + (1 - (v + maxAbs) / (2 * maxAbs)) * plotH;
    const zeroY = yAt(0), stepX = plotW / arr.length, bw = Math.max(2, stepX * 0.55);
    const bars = arr.map((c, i) => {
      const h = c.macdHist ?? 0, y = Math.min(zeroY, yAt(h)), bh = Math.max(1, Math.abs(yAt(h) - zeroY));
      return `<rect x="${(xAt(i) - bw/2).toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" fill="${h >= 0 ? '#059669' : '#e11d48'}" opacity="0.55"/>`;
    }).join('');
    return `<svg class="sg-chart-svg" viewBox="0 0 ${W} ${H}"><line x1="${pad}" y1="${zeroY.toFixed(1)}" x2="${W - padR}" y2="${zeroY.toFixed(1)}" stroke="var(--border-strong)" stroke-width="0.9"/>${bars}<path d="${arr.map((c, i) => `${i===0?'M':'L'}${xAt(i).toFixed(1)} ${yAt(c.macd??0).toFixed(1)}`).join(' ')}" fill="none" stroke="#2563eb" stroke-width="1.5"/><path d="${arr.map((c, i) => `${i===0?'M':'L'}${xAt(i).toFixed(1)} ${yAt(c.macdSig??0).toFixed(1)}`).join(' ')}" fill="none" stroke="#d97706" stroke-width="1.3"/></svg>`;
  }

  function buildHistogramSvg(returns) {
    if (!returns.length) return '';
    const W = 520, H = 130, pad = 20, padB = 26;
    const minR = Math.min(...returns), maxR = Math.max(...returns);
    const span = Math.max(0.5, maxR - minR);
    const bins = 12, binW = span / bins;
    const counts = Array(bins).fill(0);
    returns.forEach(r => { const idx = Math.min(bins - 1, Math.max(0, Math.floor((r - minR) / binW))); counts[idx]++; });
    const maxC = Math.max(...counts, 1);
    const plotW = W - pad * 2, plotH = H - pad - padB;
    const bw = plotW / bins;
    const bars = counts.map((cnt, i) => {
      const center = minR + (i + 0.5) * binW;
      const bh = (cnt / maxC) * plotH;
      const x = pad + i * bw, y = H - padB - bh;
      const col = center >= 0 ? '#059669' : '#e11d48';
      return `<rect x="${(x + 2).toFixed(1)}" y="${y.toFixed(1)}" width="${Math.max(4, bw - 4).toFixed(1)}" height="${bh.toFixed(1)}" rx="3" fill="${col}" opacity="0.78"/>
        <text x="${(x + bw / 2).toFixed(1)}" y="${H - 10}" text-anchor="middle" font-family="JetBrains Mono" font-size="7.5" fill="var(--text-muted)">${center.toFixed(1)}%</text>`;
    }).join('');
    return `<svg class="sg-chart-svg" viewBox="0 0 ${W} ${H}">${bars}</svg>`;
  }

  function buildCompareOverlaySvg(A, B) {
    const cA = (A.chart || []).map(x => x.c), cB = (B.chart || []).map(x => x.c);
    const len = Math.min(cA.length, cB.length);
    if (len < 3) return '';
    const nA = cA.slice(-len).map(v => (v / cA[cA.length - len]) * 100);
    const nB = cB.slice(-len).map(v => (v / cB[cB.length - len]) * 100);
    const hi = Math.max(...nA, ...nB), lo = Math.min(...nA, ...nB), span = Math.max(0.5, hi - lo);
    const W = 680, H = 170, padL = 14, padR = 52, padT = 14, padB = 20;
    const plotW = W - padL - padR, plotH = H - padT - padB;
    const xAt = i => padL + (i / (len - 1)) * plotW;
    const yAt = v => padT + (1 - (v - lo) / span) * plotH;
    const pathOf = arr => arr.map((v, i) => `${i === 0 ? 'M' : 'L'}${xAt(i).toFixed(1)} ${yAt(v).toFixed(1)}`).join(' ');
    const y100 = yAt(100);
    return `<svg class="sg-chart-svg" viewBox="0 0 ${W} ${H}">
      <line x1="${padL}" y1="${y100.toFixed(1)}" x2="${W - padR}" y2="${y100.toFixed(1)}" stroke="var(--border-strong)" stroke-dasharray="4 3"/>
      <text x="${W - padR + 5}" y="${(y100 + 3).toFixed(1)}" font-family="JetBrains Mono" font-size="8" fill="var(--text-muted)">100</text>
      <path d="${pathOf(nA)}" fill="none" stroke="#2563eb" stroke-width="2.1"/>
      <path d="${pathOf(nB)}" fill="none" stroke="#059669" stroke-width="2.1"/>
      <text x="${W - padR + 5}" y="${(yAt(nA[len - 1]) + 3).toFixed(1)}" font-family="JetBrains Mono" font-size="8" font-weight="800" fill="#2563eb">${A.coin}</text>
      <text x="${W - padR + 5}" y="${(yAt(nB[len - 1]) + 3).toFixed(1)}" font-family="JetBrains Mono" font-size="8" font-weight="800" fill="#059669">${B.coin}</text>
    </svg>`;
  }

  function wireChartCrosshair(it, ex) {
    const svg = document.getElementById('sgInteractiveSvg');
    const bar = document.getElementById('sgHoverBar');
    const cross = document.getElementById('sgCrossLine');
    if (!svg || !bar || !cross || !it.chart?.length) return;
    const arr = it.chart, W = 680, padL = 12, padR = 80, plotW = W - padL - padR;
    const showAt = idx => {
      const i = Math.max(0, Math.min(arr.length - 1, idx));
      const c = arr[i], bull = c.c >= c.o;
      const dt = c.t ? new Date(c.t).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : '';
      const vw = ex?.vwapSeries?.[i];
      bar.innerHTML = `<span style="color:var(--text-muted)">${dt}</span><span>O:<b>${fmtP(c.o)}</b></span><span>H:<b>${fmtP(c.h)}</b></span><span>L:<b>${fmtP(c.l)}</b></span><span style="color:${bull ? 'var(--emerald)' : 'var(--rose)'}">C:<b>${fmtP(c.c)}</b></span><span>RSI:<b>${(c.rsi||50).toFixed(1)}</b></span>${vw ? `<span style="color:#ec4899">VWAP:<b>${fmtP(vw)}</b></span>` : ''}<span>EMA20:<b>${fmtP(c.e20||c.c)}</b></span>`;
    };
    showAt(arr.length - 1);
    svg.addEventListener('mousemove', e => {
      const rect = svg.getBoundingClientRect();
      const relX = ((e.clientX - rect.left) / rect.width) * W;
      const clamped = Math.max(padL, Math.min(W - padR, relX));
      cross.setAttribute('x1', clamped); cross.setAttribute('x2', clamped); cross.setAttribute('visibility', 'visible');
      showAt(Math.round(((clamped - padL) / plotW) * (arr.length - 1)));
    });
    svg.addEventListener('mouseleave', () => { cross.setAttribute('visibility', 'hidden'); showAt(arr.length - 1); });
  }

  /* =====================================================================
     Merged Items Helper, Summary Strip, Alerts Check
  ===================================================================== */
function getAllMerged() {
    const m = new Map();
    [...pinnedItems, ...curItems, ...extraItems].forEach(it => m.set(it.coin, it));
    return [...m.values()];
  }

function renderSummaryStrip() {
    const list = getAllMerged();
    if (!list.length) return;
    const extras = list.map(it => ({ it, ex: computeExtras(it) }));
    const buyC = list.filter(x => x.signal.includes('BUY')).length;
    const waitC = list.filter(x => x.signal === 'NEUTRAL').length;
    const sellC = list.filter(x => x.signal.includes('SELL')).length;
    const avgAdx = extras.reduce((s, x) => s + x.ex.adx, 0) / extras.length;
    const sqzC = extras.filter(x => x.ex.squeeze).length;
    const strongest = [...list].sort((a, b) => Math.abs(b.score) - Math.abs(a.score))[0];

    document.getElementById('sgSummaryStrip').innerHTML = `
      <div class="sg-sum-card"><div class="sg-sum-lbl">BUY Signals</div><div class="sg-sum-val" style="color:var(--emerald)">${buyC}</div></div>
      <div class="sg-sum-card"><div class="sg-sum-lbl">WAIT / Neutral</div><div class="sg-sum-val" style="color:var(--amber)">${waitC}</div></div>
      <div class="sg-sum-card"><div class="sg-sum-lbl">SELL Signals</div><div class="sg-sum-val" style="color:var(--rose)">${sellC}</div></div>
      <div class="sg-sum-card"><div class="sg-sum-lbl">Avg Trend (ADX)</div><div class="sg-sum-val" style="color:var(--indigo)">${avgAdx.toFixed(1)}</div></div>
      <div class="sg-sum-card"><div class="sg-sum-lbl">Squeeze Ready</div><div class="sg-sum-val" style="color:var(--amber)">${sqzC}</div></div>
      <div class="sg-sum-card click" id="sgSumTop"><div class="sg-sum-lbl">قوی‌ترین سیگنال</div><div class="sg-sum-val" style="color:var(--blue)">${strongest.coin} (${strongest.score >= 0 ? '+' : ''}${strongest.score})</div></div>
    `;
    document.getElementById('sgSumTop')?.addEventListener('click', () => { modalTab = 'charts'; openDetail(strongest); });
  }

  function checkAlertsAgainstLive() {
    if (!priceAlerts.length) return;
    let changed = false;
    const priceMap = {};
    getAllMerged().forEach(it => { priceMap[it.coin] = it.price; });
    priceAlerts.forEach(a => {
      if (a.triggered) return;
      const cur = priceMap[a.coin];
      if (!cur) return;
      if ((a.cond === 'above' && cur >= a.target) || (a.cond === 'below' && cur <= a.target)) {
        a.triggered = true; a.hitPrice = cur; changed = true;
        playAlertTone();
        _toast(`هشدار فعال شد: ${a.coin}/USDT رسید به ${fmtP(cur)}!`);
      }
    });
    if (changed) { localStorage.setItem(SG_ALERTS_KEY, JSON.stringify(priceAlerts)); renderAlerts(); }
  }

  function quickAddAlert(coin, cond, target) {
    const c = cleanSym(coin);
    if (!c || !isFinite(target) || target <= 0) return;
    priceAlerts.unshift({ coin: c, cond, target, triggered: false, hitPrice: null });
    localStorage.setItem(SG_ALERTS_KEY, JSON.stringify(priceAlerts.slice(0, 25)));
    renderAlerts();
    _toast(`هشدار ${c} در ${fmtP(target)} ثبت شد`);
  }

  /* =====================================================================
     Search ANY Coin + Autocomplete
  ===================================================================== */
  const searchInput = document.getElementById('sgSearchInput');
  const suggestBox = document.getElementById('sgSuggestBox');
  let sugTimer = null;

  async function runCoinSearch(rawCoin, tfOverride = null) {
    const coin = cleanSym(rawCoin || searchInput.value);
    if (!coin || coin.length < 2) return _toast('لطفاً نماد ارز را وارد کنید (مثلاً PEPE یا LINK)');
    const tf = tfOverride || document.getElementById('sgSearchTf').value || curTf;
    suggestBox.classList.remove('open');
    const btn = document.getElementById('sgSearchBtn');
    const oldTxt = btn.textContent;
    btn.disabled = true; btn.textContent = 'در حال تحلیل...';
    try {
      const r = await fetch(`/api/signals/coin?symbol=${encodeURIComponent(coin)}&tf=${encodeURIComponent(tf)}&refresh=1`);
      const d = await r.json();
      if (!r.ok || !d.item) return _toast(d.error || `${coin}/USDT پیدا نشد`);
      modalTab = 'charts'; openDetail(d.item);
    } catch { _toast('خطا در دریافت داده زنده ارز'); }
    finally { btn.disabled = false; btn.textContent = oldTxt; }
  }

  searchInput.addEventListener('input', () => {
    clearTimeout(sugTimer);
    const q = searchInput.value.trim().toUpperCase();
    if (!q) { suggestBox.classList.remove('open'); return; }
    sugTimer = setTimeout(async () => {
      try {
        const r = await fetch(`/api/signals/coins?q=${encodeURIComponent(q)}`);
        const d = await r.json();
        if (!d.coins?.length) { suggestBox.classList.remove('open'); return; }
        suggestBox.innerHTML = d.coins.map(c => `<button class="sg-sug-btn" data-sgsug="${cleanSym(c)}">${cleanSym(c)}/USDT</button>`).join('');
        suggestBox.classList.add('open');
        suggestBox.querySelectorAll('[data-sgsug]').forEach(b => b.addEventListener('click', () => { searchInput.value = b.dataset.sgsug; runCoinSearch(b.dataset.sgsug); }));
      } catch {}
    }, 180);
  });
  searchInput.addEventListener('keydown', e => { if (e.key === 'Enter') runCoinSearch(); });
  document.getElementById('sgSearchBtn').addEventListener('click', () => runCoinSearch());
  document.addEventListener('click', e => { if (!e.target.closest('.sg-search-wrap')) suggestBox.classList.remove('open'); });
  view.querySelectorAll('[data-sgq]').forEach(b => b.addEventListener('click', () => { searchInput.value = b.dataset.sgq; runCoinSearch(b.dataset.sgq); }));

  /* =====================================================================
     Load Main Signals + Cards + Screener + Heatmap & Correlation
  ===================================================================== */
  async function loadPinned(tf) {
    if (!pinnedCoins.length) { pinnedItems = []; return; }
    const res = await Promise.allSettled(pinnedCoins.map(c => fetch(`/api/signals/coin?symbol=${encodeURIComponent(c)}&tf=${encodeURIComponent(tf)}`).then(r => r.ok ? r.json() : null)));
    pinnedItems = res.filter(x => x.status === 'fulfilled' && x.value?.item).map(x => x.value.item);
  }

async function loadExtraCoins(tf, force, mySeq) {
    const targetTotal = parseInt(coinPack, 10) || 24;
    const already = new Set([...curItems.map(x => x.coin), ...pinnedItems.map(x => x.coin)]);
    const need = Math.max(0, targetTotal - curItems.length);
    const queue = EXTRA_COINS.filter(c => !already.has(c)).slice(0, need);

    if (!queue.length) {
      extraItems = [];
      return;
    }

    const collected = [];
    const batchSize = 4;
    const meta = document.getElementById('sgMetaChip');
    const baseText = meta.textContent.split(' • Loading')[0];

    for (let i = 0; i < queue.length; i += batchSize) {
      if (mySeq !== loadSeq) return;
      const batch = queue.slice(i, i + batchSize);
      meta.textContent = `${baseText} • Loading ${curItems.length + collected.length}/${curItems.length + queue.length}...`;

      const res = await Promise.allSettled(
        batch.map(c =>
          fetch(`/api/signals/coin?symbol=${encodeURIComponent(c)}&tf=${encodeURIComponent(tf)}${force ? '&refresh=1' : ''}`)
            .then(r => (r.ok ? r.json() : null))
        )
      );

      if (mySeq !== loadSeq) return;
      res.forEach(x => {
        if (x.status === 'fulfilled' && x.value?.item) collected.push(x.value.item);
      });

      extraItems = [...collected];
      renderSummaryStrip();
      renderCards();
      renderScreener();
      renderHeatmapAndCorrelation();
      checkAlertsAgainstLive();
    }

    if (mySeq === loadSeq) {
      meta.textContent = `${baseText} • ${getAllMerged().length} coins`;
    }
  }

  async function loadSignals(force = false) {
    const mySeq = ++loadSeq;
    const grid = document.getElementById('sgGrid');
    if (!curItems.length) {
      grid.innerHTML = '<div class="sub-card" style="grid-column:1/-1;text-align:center;color:var(--text-muted)">در حال دریافت کندل‌های زنده و محاسبه ۱۵+ اندیکاتور کمی...</div>';
    }
    try {
      const [mainRes] = await Promise.all([
        fetch(`/api/signals?tf=${encodeURIComponent(curTf)}${force ? '&refresh=1' : ''}`).then(r => r.json()),
        loadPinned(curTf)
      ]);
      if (mySeq !== loadSeq) return;
      if (!mainRes.items?.length) throw new Error('empty');
      curItems = mainRes.items;
      extraItems = [];
      const tStr = new Date(mainRes.updatedAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
      document.getElementById('sgMetaChip').textContent = `${mainRes.items[0].source} • ${tStr}${mainRes.fng ? ' • F&G ' + mainRes.fng : ''}`;
      renderSummaryStrip();
      renderCards();
      renderScreener();
      renderHeatmapAndCorrelation();
      checkAlertsAgainstLive();

      loadExtraCoins(curTf, force, mySeq);
    } catch {
      if (mySeq !== loadSeq) return;
      grid.innerHTML = `<div class="callout rose" style="grid-column:1/-1;margin:0"><svg class="icon" style="color:var(--rose)"><use href="#i-alert"></use></svg><div><h4>عدم دسترسی موقت به داده زنده صرافی</h4><p>اتصال اینترنت سرور را بررسی کرده و دوباره اسکن بزنید.</p></div></div>`;
    }
  }

  function renderCards() {
    const enriched = getAllMerged()
      .filter(it => curFilter === 'all' || sigClass(it.signal) === curFilter)
      .map(it => ({ it, ex: computeExtras(it) }));

    const gradeRank = { 'A+': 4, A: 3, B: 2, C: 1 };
    enriched.sort((a, b) => {
      if (curSort === 'grade') return (gradeRank[b.ex.grade] - gradeRank[a.ex.grade]) || (Math.abs(b.it.score) - Math.abs(a.it.score));
      if (curSort === 'adx') return b.ex.adx - a.ex.adx;
      if (curSort === 'vol') return (b.it.indicators.volRatio || 0) - (a.it.indicators.volRatio || 0);
      if (curSort === 'chg') return b.it.chgPct - a.it.chgPct;
      if (curSort === 'rsi') return a.it.indicators.rsi - b.it.indicators.rsi;
      if (curSort === 'mfi') return a.ex.mfi - b.ex.mfi;
      return Math.abs(b.it.score) - Math.abs(a.it.score);
    });

    document.getElementById('sgGrid').innerHTML = enriched.length ? enriched.map(({ it, ex }) => {
      const cs = COIN_STYLE[it.coin] || { bg: '#4f46e5', sym: it.coin.slice(0, 2) };
      const cls = sigClass(it.signal), isPin = pinnedCoins.includes(it.coin);
      const fillCol = cls === 'buy' ? '#059669' : cls === 'sell' ? '#e11d48' : '#d97706';
      const ind = it.indicators;
      return `
        <div class="sg-card ${cls}" data-sgopen="${it.coin}">
          ${isPin ? `<button class="sg-unpin" data-sgunpin="${it.coin}" title="حذف">×</button>` : ''}
          <div class="sg-head">
            <div class="sg-coin-id"><span class="sg-coin-badge" style="background:${cs.bg}">${cs.sym}</span><div><strong class="mono" style="font-size:0.95rem">${it.sym}</strong><div style="font-size:0.7rem;color:var(--text-muted)">${it.tf.toUpperCase()} • ${ex.structure.label.split(' ')[0]}</div></div></div>
            <div style="display:flex;gap:4px;align-items:center">
              <span class="chip ${gradeChip(ex.grade)} mono" style="font-size:0.66rem;padding:2px 6px">${ex.grade}</span>
              <span class="chip ${sigChip(it.signal)} mono">${it.signal}</span>
            </div>
          </div>
          <div class="sg-price-row">
            <span class="sg-price">${fmtP(it.price)}</span>
            <span class="mono" style="font-size:0.76rem;font-weight:800;color:${it.chgPct >= 0 ? 'var(--emerald)' : 'var(--rose)'}">${it.chgPct >= 0 ? '+' : ''}${it.chgPct.toFixed(2)}%</span>
          </div>
          <div class="sg-spark-wrap">${buildSparklineSvg(it)}</div>
          <div>
            <div style="display:flex;justify-content:space-between;font-size:0.72rem;margin-bottom:4px"><span><strong>${it.signalFa}</strong> (${ex.confluenceScore}/${ex.confluenceMax})</span><span class="mono"><strong>${it.confidence}%</strong> (${it.score >= 0 ? '+' : ''}${it.score})</span></div>
            <div class="sg-meter"><div class="sg-meter-fill" style="width:${it.confidence}%;background:${fillCol}"></div></div>
          </div>
          <div class="sg-levels"><div><span>ENTRY</span><strong>${fmtP(it.price)}</strong></div><div><span>SL</span><strong style="color:var(--rose)">${fmtP(it.plan.sl)}</strong></div><div><span>TP1</span><strong style="color:var(--emerald)">${fmtP(it.plan.tp1)}</strong></div></div>
          <div class="sg-ind-pills">
            <span class="sg-ind-pill">ADX ${ex.adx.toFixed(0)}</span>
            <span class="sg-ind-pill">RSI ${ind.rsi.toFixed(0)}</span>
            <span class="sg-ind-pill">MFI ${ex.mfi.toFixed(0)}</span>
            <span class="sg-ind-pill">Vol ${ind.volRatio.toFixed(1)}x</span>
            ${ex.squeeze ? `<span class="sg-ind-pill" style="background:var(--amber-soft);color:var(--amber)">SQZ</span>` : ''}
            ${ex.structure.bos ? `<span class="sg-ind-pill" style="background:${ex.structure.bos.dir==='bull'?'var(--emerald-soft)':'var(--rose-soft)'};color:${ex.structure.bos.dir==='bull'?'var(--emerald)':'var(--rose)'}">BOS</span>` : ''}
            ${(ex.div || ex.obvDiv) ? `<span class="sg-ind-pill" style="background:var(--blue-soft);color:var(--blue)">DIV</span>` : ''}
          </div>
        </div>
      `;
    }).join('') : '<div class="sub-card" style="grid-column:1/-1;text-align:center;color:var(--text-muted)">سیگنالی در این فیلتر یافت نشد.</div>';

    const byCoin = new Map(getAllMerged().map(x => [x.coin, x]));
    view.querySelectorAll('[data-sgunpin]').forEach(btn => btn.addEventListener('click', e => {
      e.stopPropagation();
      pinnedCoins = pinnedCoins.filter(x => x !== btn.dataset.sgunpin);
      pinnedItems = pinnedItems.filter(x => x.coin !== btn.dataset.sgunpin);
      localStorage.setItem(SG_PINNED_KEY, JSON.stringify(pinnedCoins));
      renderCards(); renderScreener(); renderHeatmapAndCorrelation();
    }));
    view.querySelectorAll('[data-sgopen]').forEach(el => el.addEventListener('click', () => {
      const it = byCoin.get(el.dataset.sgopen);
      if (it) { modalTab = 'charts'; openDetail(it); }
    }));
  }

  function renderScreener() {
    const wrap = document.getElementById('sgScreenerWrap');
    if (!wrap) return;
    const rows = getAllMerged().map(it => ({ it, ex: computeExtras(it) })).filter(({ it, ex }) => {
      if (scrPreset === 'gradeA') return ex.grade === 'A+' || ex.grade === 'A';
      if (scrPreset === 'squeeze') return ex.squeeze;
      if (scrPreset === 'trend') return ex.adx >= 25;
      if (scrPreset === 'oversold') return it.indicators.rsi < 38 || ex.mfi < 38;
      if (scrPreset === 'overbought') return it.indicators.rsi > 65 || ex.mfi > 65;
      if (scrPreset === 'div') return Boolean(ex.div || ex.obvDiv);
      if (scrPreset === 'vol') return (it.indicators.volRatio || 0) >= 1.4;
      return true;
    });
    document.getElementById('sgScrCnt').textContent = `${rows.length} matches`;
    if (!rows.length) {
      wrap.innerHTML = '<div style="padding:22px;text-align:center;color:var(--text-muted)">هیچ ارزی با این فیلتر هم‌خوانی ندارد.</div>';
      return;
    }
    wrap.innerHTML = `<table class="sg-table"><thead><tr>
      <th>Pair</th><th>Price / 24h</th><th>Signal / Grade</th><th>ADX</th><th>RSI</th><th>MFI</th><th>Stoch</th><th>VWAP %</th><th>BB Squeeze</th><th>Structure</th><th>OBV</th><th>ATR %</th><th>Vol Ratio</th>
    </tr></thead><tbody>${rows.map(({ it, ex }) => `
      <tr class="click" data-sgscrrow="${it.coin}">
        <td><strong class="mono">${it.sym}</strong></td>
        <td class="mono">${fmtP(it.price)} <span style="color:${it.chgPct>=0?'var(--emerald)':'var(--rose)'};font-size:0.72rem">${it.chgPct>=0?'+':''}${it.chgPct.toFixed(1)}%</span></td>
        <td><span class="chip ${sigChip(it.signal)} mono">${it.signal.replace('STRONG ','S. ')}</span> <span class="chip ${gradeChip(ex.grade)} mono">${ex.grade}</span></td>
        <td class="mono" style="color:${ex.adx>=25?'var(--emerald)':'var(--text-secondary)'};font-weight:800">${ex.adx.toFixed(1)}</td>
        <td class="mono">${it.indicators.rsi.toFixed(0)}</td>
        <td class="mono">${ex.mfi.toFixed(0)}</td>
        <td class="mono">${ex.stochK.toFixed(0)}</td>
        <td class="mono" style="color:${ex.vwapDist>=0?'var(--emerald)':'var(--rose)'}">${ex.vwapDist>=0?'+':''}${ex.vwapDist.toFixed(2)}%</td>
        <td>${ex.squeeze ? '<span class="chip chip-amber mono">SQZ</span>' : `<span class="mono" style="color:var(--text-muted)">${ex.bbWidth.toFixed(1)}%</span>`}</td>
        <td class="mono" style="font-size:0.72rem">${ex.structure.label.split(' ')[0]}</td>
        <td><span class="mono" style="color:${ex.obvTrend==='up'?'var(--emerald)':ex.obvTrend==='down'?'var(--rose)':'var(--text-muted)'}">${ex.obvTrend.toUpperCase()}</span></td>
        <td class="mono">${ex.atrPct.toFixed(2)}%</td>
        <td class="mono" style="font-weight:${it.indicators.volRatio>=1.4?'900':'600'}">${it.indicators.volRatio.toFixed(2)}x</td>
      </tr>`).join('')}</tbody></table>`;

    const byCoin = new Map(getAllMerged().map(x => [x.coin, x]));
    wrap.querySelectorAll('[data-sgscrrow]').forEach(tr => tr.addEventListener('click', () => {
      const it = byCoin.get(tr.dataset.sgscrrow);
      if (it) { modalTab = 'why'; openDetail(it); }
    }));
  }

  function renderHeatmapAndCorrelation() {
    const list = getAllMerged();
    const hm = document.getElementById('sgHeatmapGrid');
    const cw = document.getElementById('sgCorrWrap');
    if (!list.length || !hm || !cw) return;

    hm.innerHTML = list.map(it => {
      const ex = computeExtras(it);
      const intensity = Math.min(1, Math.abs(it.chgPct) / 8);
      const bg = it.chgPct >= 0
        ? `linear-gradient(135deg, rgba(5,150,105,${0.55 + intensity * 0.42}), rgba(4,120,87,${0.7 + intensity * 0.28}))`
        : `linear-gradient(135deg, rgba(225,29,72,${0.55 + intensity * 0.42}), rgba(159,18,57,${0.7 + intensity * 0.28}))`;
      return `<div class="sg-heat-tile" style="background:${bg}" data-sgheat="${it.coin}">
        <div style="display:flex;justify-content:space-between;align-items:center"><strong class="mono" style="font-size:0.96rem">${it.coin}</strong><span class="mono" style="font-size:0.68rem;background:rgba(0,0,0,0.22);padding:2px 6px;border-radius:6px">${ex.grade}</span></div>
        <div class="mono" style="font-size:1.12rem;font-weight:900">${it.chgPct >= 0 ? '+' : ''}${it.chgPct.toFixed(2)}%</div>
        <div class="mono" style="font-size:0.69rem;opacity:0.9">RSI ${it.indicators.rsi.toFixed(0)} • ADX ${ex.adx.toFixed(0)}</div>
      </div>`;
    }).join('');
    const byCoin = new Map(list.map(x => [x.coin, x]));
    hm.querySelectorAll('[data-sgheat]').forEach(el => el.addEventListener('click', () => {
      const it = byCoin.get(el.dataset.sgheat);
      if (it) { modalTab = 'charts'; openDetail(it); }
    }));

    const sub = list.slice(0, 10);
    const rets = sub.map(it => computeExtras(it).returns);
    cw.innerHTML = `<table class="sg-table" style="min-width:560px"><thead><tr><th>Pair</th>${sub.map(x => `<th>${x.coin}</th>`).join('')}</tr></thead><tbody>
      ${sub.map((row, r) => `<tr><td><strong class="mono">${row.coin}</strong></td>${sub.map((col, c) => {
        const val = r === c ? 1 : computePearson(rets[r], rets[c]);
        const bg = r === c ? 'var(--bg-muted)' :
          val >= 0.7 ? 'rgba(225,29,72,0.22)' :
          val >= 0.4 ? 'rgba(245,158,11,0.18)' :
          val <= -0.2 ? 'rgba(5,150,105,0.22)' : 'rgba(37,99,235,0.1)';
        return `<td class="sg-corr-cell" style="background:${bg}">${val.toFixed(2)}</td>`;
      }).join('')}</tr>`).join('')}
    </tbody></table>`;
  }

  /* =====================================================================
     5-Tab Signal Detail Modal
  ===================================================================== */
  function openDetail(it) {
    activeModalItem = it;
    const ind = it.indicators, cls = sigClass(it.signal), ex = computeExtras(it);
    activeExtras = ex;
    const sum = it.decisionSummary || { headline: '', actionBullets: [], conditionsToFlip: [] };
    const isPinned = pinnedCoins.includes(it.coin);

    const subOscHtml = subOscMode === 'rsi_macd' ? `
      <div class="sg-chart-box"><div class="sg-chart-lbl"><span>RSI (14)</span><span>${(ind.rsi || 50).toFixed(1)}</span></div>${buildOscLineSvg(it.chart.map(c => c.rsi ?? 50), 70, 30, '#4f46e5', '30', '70', 100, 0)}</div>
      <div class="sg-chart-box"><div class="sg-chart-lbl"><span>MACD (12, 26, 9)</span><span>Hist: ${(ind.macdHist || 0).toFixed(it.price < 1 ? 6 : 2)}</span></div>${buildMacdSvg(it)}</div>
    ` : subOscMode === 'stoch_mfi' ? `
      <div class="sg-chart-box"><div class="sg-chart-lbl"><span>Stochastic %K / %D (14,3)</span><span>${ex.stochK.toFixed(1)} / ${ex.stochD.toFixed(1)}</span></div>${buildStochSvg(ex)}</div>
      <div class="sg-chart-box"><div class="sg-chart-lbl"><span>Money Flow Index (MFI 14)</span><span>${ex.mfi.toFixed(1)}</span></div>${buildOscLineSvg(ex.mfiSeries, 80, 20, '#0ea5e9', '20', '80', 100, 0)}</div>
    ` : `
      <div class="sg-chart-box"><div class="sg-chart-lbl"><span>CCI (20)</span><span>${ex.cci.toFixed(0)}</span></div>${buildOscLineSvg(ex.cciSeries, 100, -100, '#d97706', '-100', '+100')}</div>
      <div class="sg-chart-box"><div class="sg-chart-lbl"><span>OBV (On-Balance Volume)</span><span>Trend: ${ex.obvTrend.toUpperCase()}</span></div>${buildOscLineSvg(ex.obvSeries, Math.max(...ex.obvSeries), Math.min(...ex.obvSeries), '#059669', 'Low', 'High')}</div>
    `;

    document.getElementById('sgModalBody').innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap">
        <div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:5px">
            <span class="chip ${sigChip(it.signal)} mono">${it.signal} • ${it.confidence}%</span>
            <span class="chip ${gradeChip(ex.grade)} mono">Grade ${ex.grade} (${ex.confluenceScore}/${ex.confluenceMax})</span>
            <span class="chip chip-blue mono">${it.tf.toUpperCase()} • ${it.source}</span>
            <span class="chip chip-muted">${ex.trendLabel} (ADX ${ex.adx.toFixed(0)})</span>
            ${ex.squeeze ? '<span class="chip chip-amber mono">BB SQUEEZE</span>' : ''}
          </div>
          <h2 class="mono" style="font-size:1.36rem;font-weight:900">${it.sym} — ${fmtP(it.price)}</h2>
        </div>
        <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
          <button class="btn ${isPinned ? 'btn-emerald' : 'btn-secondary'} btn-sm" id="sgPinBtn">${isPinned ? 'پین شده' : '+ پین'}</button>
          <button class="btn btn-primary btn-sm" id="sgSaveBtn">ذخیره در تاریخچه</button>
          <button class="icon-btn" id="sgCloseModal"><svg class="icon icon-sm"><use href="#i-x"></use></svg></button>
        </div>
      </div>

      <div class="sg-mtabs">
        <button class="sg-mtab ${modalTab === 'charts' ? 'active' : ''}" data-sgmt="charts">نمودارها</button>
        <button class="sg-mtab ${modalTab === 'why' ? 'active' : ''}" data-sgmt="why">تحلیل عمیق و گرید</button>
        <button class="sg-mtab ${modalTab === 'quant' ? 'active' : ''}" data-sgmt="quant">بک‌تست و سطوح کمی</button>
        <button class="sg-mtab ${modalTab === 'calc' ? 'active' : ''}" data-sgmt="calc">برنامه معامله و اهرم</button>
        <button class="sg-mtab ${modalTab === 'mtf' ? 'active' : ''}" data-sgmt="mtf">بررسی ۴ تایم‌فریم</button>
      </div>

      <!-- TAB 1: CHARTS -->
      <div style="display:${modalTab === 'charts' ? 'block' : 'none'}">
        <div class="sg-chart-stack">
          <div class="sg-chart-box">
            <div class="sg-chart-lbl">
              <span>${it.sym} (${it.tf.toUpperCase()}) • ${it.chart.length} Candles</span>
              <div class="sg-ov-row">
                <button class="sg-ov-btn ${overlayEma ? 'active' : ''}" id="sgTogEma">EMA</button>
                <button class="sg-ov-btn ${overlayBB ? 'active' : ''}" id="sgTogBB">BB</button>
                <button class="sg-ov-btn ${overlayVwap ? 'active' : ''}" id="sgTogVwap">VWAP</button>
                <button class="sg-ov-btn ${overlayDonchian ? 'active' : ''}" id="sgTogDon">Donchian</button>
                <button class="sg-ov-btn ${overlayLinReg ? 'active' : ''}" id="sgTogLR">LinReg</button>
                <button class="sg-ov-btn ${overlaySR ? 'active' : ''}" id="sgTogSR">S/R</button>
                <button class="sg-ov-btn ${overlayFib ? 'active' : ''}" id="sgTogFib">Fib</button>
              </div>
            </div>
            <div class="sg-hover-bar" id="sgHoverBar"></div>
            ${buildMainChartSvg(it, ex)}
          </div>
          <div class="sg-chart-box">
            <div class="sg-chart-lbl"><span>Volume (Real)</span><span>Ratio: ${(ind.volRatio || 1).toFixed(2)}x AVG • Buy Flow ${ex.volPressure.buyPct.toFixed(0)}%</span></div>
            ${buildVolumeSvg(it)}
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
            <span style="font-size:0.73rem;font-weight:800;color:var(--text-muted)">Oscillators:</span>
            <button class="sg-ov-btn ${subOscMode === 'rsi_macd' ? 'active' : ''}" data-sgosc="rsi_macd">RSI + MACD</button>
            <button class="sg-ov-btn ${subOscMode === 'stoch_mfi' ? 'active' : ''}" data-sgosc="stoch_mfi">Stoch + MFI</button>
            <button class="sg-ov-btn ${subOscMode === 'cci_obv' ? 'active' : ''}" data-sgosc="cci_obv">CCI + OBV</button>
          </div>
          <div class="sg-sub-charts">${subOscHtml}</div>
        </div>
        <div class="sg-2col" style="margin-top:12px">
          <div class="callout ${ex.pattern.dir==='bull'?'emerald':ex.pattern.dir==='bear'?'rose':''}" style="margin:0">
            <svg class="icon"><use href="#i-candle"></use></svg>
            <div><h4>الگوی آخرین کندل: ${ex.pattern.name}</h4><p>${ex.pattern.note}</p></div>
          </div>
          <div class="callout ${ex.structure.dir==='bull'?'emerald':ex.structure.dir==='bear'?'rose':''}" style="margin:0">
            <svg class="icon"><use href="#i-layers"></use></svg>
            <div><h4>ساختار بازار: ${ex.structure.label}</h4><p>${ex.structure.bos ? ex.structure.bos.text : `محدوده رنج ۵۵ کندل: جایگاه فعلی ${ex.rangePos.toFixed(0)}%`}</p></div>
          </div>
        </div>
      </div>

      <!-- TAB 2: DEEP ANALYSIS -->
      <div style="display:${modalTab === 'why' ? 'block' : 'none'}">
        <div class="sg-why-box ${cls}">
          <h4 style="font-size:0.96rem;font-weight:900">${sum.headline}</h4>
          <ul>${(sum.actionBullets || []).map(b => `<li>${b}</li>`).join('')}</ul>
          ${(sum.conditionsToFlip || []).length ? `<div style="margin-top:8px;padding-top:8px;border-top:1px dashed var(--border-strong);font-size:0.8rem"><strong>چه چیزی این سیگنال را عوض می‌کند؟</strong><ul style="margin-top:3px">${sum.conditionsToFlip.map(c => `<li>${c}</li>`).join('')}</ul></div>` : ''}
        </div>
        ${ex.div ? `<div class="callout ${ex.div.dir==='bull'?'emerald':'rose'}" style="margin:0 0 9px"><svg class="icon"><use href="#i-chart"></use></svg><div><h4>واگرایی RSI</h4><p>${ex.div.text}</p></div></div>` : ''}
        ${ex.obvDiv ? `<div class="callout ${ex.obvDiv.dir==='bull'?'emerald':'rose'}" style="margin:0 0 9px"><svg class="icon"><use href="#i-activity"></use></svg><div><h4>واگرایی حجمی OBV</h4><p>${ex.obvDiv.text}</p></div></div>` : ''}
        ${ex.stochCross ? `<div class="callout ${ex.stochCross.dir==='bull'?'emerald':'rose'}" style="margin:0 0 9px"><svg class="icon"><use href="#i-zap"></use></svg><div><h4>سیگنال تقاطع Stochastic</h4><p>${ex.stochCross.text}</p></div></div>` : ''}

        <h4 style="font-size:0.9rem;font-weight:800;margin:10px 0 4px">چک‌لیست هم‌گرایی ۱۰ عامله (Confluence Score: ${ex.confluenceScore}/${ex.confluenceMax} • Grade ${ex.grade})</h4>
        <div class="sg-checklist">
          ${ex.confluence.map(c => `<div class="sg-chk-item ${c.ok ? 'ok' : 'no'}"><span><strong>${c.ok ? 'PASS' : 'MISS'}</strong> — ${c.label}</span><span class="mono" style="font-weight:800">${c.val}</span></div>`).join('')}
        </div>

        <div class="sg-box" style="margin-bottom:12px">
          <div style="display:flex;justify-content:space-between;font-size:0.79rem;font-weight:800">
            <span style="color:var(--emerald)">فشار خرید کندلی: ${ex.volPressure.buyPct.toFixed(1)}%</span>
            <span style="color:var(--rose)">فشار فروش کندلی: ${ex.volPressure.sellPct.toFixed(1)}%</span>
          </div>
          <div class="sg-pressure-bar">
            <div style="width:${ex.volPressure.buyPct}%;background:#059669"></div>
            <div style="width:${ex.volPressure.sellPct}%;background:#e11d48"></div>
          </div>
        </div>

        <div class="sg-4col" style="margin-bottom:14px">
          <div class="sg-mini-stat"><div class="l">ADX / DI+ / DI-</div><div class="v">${ex.adx.toFixed(0)} <span style="font-size:0.7rem;color:var(--emerald)">${ex.plusDI.toFixed(0)}</span>/<span style="font-size:0.7rem;color:var(--rose)">${ex.minusDI.toFixed(0)}</span></div></div>
          <div class="sg-mini-stat"><div class="l">MFI (14)</div><div class="v" style="color:${ex.mfi>=78?'var(--rose)':ex.mfi<=22?'var(--emerald)':'var(--blue)'}">${ex.mfi.toFixed(1)}</div></div>
          <div class="sg-mini-stat"><div class="l">CCI (20)</div><div class="v">${ex.cci.toFixed(0)}</div></div>
          <div class="sg-mini-stat"><div class="l">Williams %R</div><div class="v">${ex.willR.toFixed(0)}</div></div>
          <div class="sg-mini-stat"><div class="l">VWAP Dist</div><div class="v" style="color:${ex.vwapDist>=0?'var(--emerald)':'var(--rose)'}">${ex.vwapDist>=0?'+':''}${ex.vwapDist.toFixed(2)}%</div></div>
          <div class="sg-mini-stat"><div class="l">BB Width / Avg</div><div class="v">${ex.bbWidth.toFixed(1)}% ${ex.squeeze?'<span style="color:var(--amber)">SQZ</span>':''}</div></div>
          <div class="sg-mini-stat"><div class="l">LinReg Slope / R²</div><div class="v">${ex.linReg.slopePct>=0?'+':''}${ex.linReg.slopePct.toFixed(2)}% (${ex.linReg.r2.toFixed(2)})</div></div>
          <div class="sg-mini-stat"><div class="l">ROC (10c)</div><div class="v" style="color:${ex.roc10>=0?'var(--emerald)':'var(--rose)'}">${ex.roc10>=0?'+':''}${ex.roc10.toFixed(2)}%</div></div>
        </div>

        <h4 style="font-size:0.9rem;font-weight:800;margin-bottom:8px">امتیازدهی شفاف ۷ شاخص اصلی (+${it.bullPts ?? 0} صعودی / -${it.bearPts ?? 0} نزولی):</h4>
        ${(it.factorBreakdown || []).map(f => {
          const col = f.dir === 'bull' ? '#059669' : f.dir === 'bear' ? '#e11d48' : '#d97706';
          const pct = Math.min(100, Math.max(6, (Math.abs(f.points) / f.maxPoints) * 100));
          return `<div class="sg-factor-row"><div class="sg-factor-top"><strong>${f.name}</strong><span class="mono" style="color:${col};font-weight:800">${f.points > 0 ? '+' : ''}${f.points} (${f.value})</span></div><div class="sg-factor-bar"><div class="sg-factor-fill" style="width:${pct}%;background:${col}"></div></div><div style="font-size:0.75rem;color:var(--text-secondary)">${f.explanation}</div></div>`;
        }).join('')}
      </div>

      <!-- TAB 3: QUANT & BACKTEST -->
      <div style="display:${modalTab === 'quant' ? 'block' : 'none'}">
        <div class="sg-4col" style="margin-bottom:12px">
          <div class="sg-mini-stat"><div class="l">BT Trades (${it.chart.length}c)</div><div class="v">${ex.backtest.trades}</div></div>
          <div class="sg-mini-stat"><div class="l">BT Win Rate</div><div class="v" style="color:${ex.backtest.winRate>=50?'var(--emerald)':'var(--amber)'}">${ex.backtest.winRate.toFixed(0)}%</div></div>
          <div class="sg-mini-stat"><div class="l">BT Net Return</div><div class="v" style="color:${ex.backtest.retPct>=0?'var(--emerald)':'var(--rose)'}">${ex.backtest.retPct>=0?'+':''}${ex.backtest.retPct.toFixed(2)}%</div></div>
          <div class="sg-mini-stat"><div class="l">BT Max Drawdown</div><div class="v" style="color:var(--rose)">-${ex.backtest.maxDd.toFixed(2)}%</div></div>
        </div>
        <div class="sg-2col" style="margin-bottom:12px">
          <div class="sg-box">
            <h4 style="margin-bottom:6px">توزیع بازدهی کندل‌ها (Return Histogram)</h4>
            <p style="font-size:0.75rem;color:var(--text-muted);margin-bottom:8px">نوسان واقعی کندل به کندل در ${it.chart.length} کندل اخیر (سبز: مثبت / قرمز: منفی)</p>
            ${buildHistogramSvg(ex.returns)}
          </div>
          <div class="sg-box">
            <h4 style="margin-bottom:8px">محدوده حرکت مورد انتظار (بر اساس ATR ${ex.atrPct.toFixed(2)}%)</h4>
            <div class="sg-plan-row"><span>1-Candle Range (±1 ATR)</span><strong class="mono">${fmtP(it.price - ex.expectedMove1)} — ${fmtP(it.price + ex.expectedMove1)}</strong></div>
            <div class="sg-plan-row"><span>5-Candle Range (±√5 ATR)</span><strong class="mono">${fmtP(it.price - ex.expectedMove5)} — ${fmtP(it.price + ex.expectedMove5)}</strong></div>
            <div class="sg-plan-row"><span>Ichimoku Tenkan (9)</span><strong class="mono">${fmtP(ex.ichimoku.tenkan)}</strong></div>
            <div class="sg-plan-row"><span>Ichimoku Kijun (26)</span><strong class="mono">${fmtP(ex.ichimoku.kijun)}</strong></div>
            <div class="sg-plan-row"><span>Rolling VWAP</span><strong class="mono" style="color:#ec4899">${fmtP(ex.vwap)}</strong></div>
            <div class="sg-plan-row"><span>Donchian High / Low (20)</span><strong class="mono">${fmtP(ex.donchian.hi)} / ${fmtP(ex.donchian.lo)}</strong></div>
          </div>
        </div>
        <div class="sg-2col">
          <div class="sg-box">
            <h4 style="margin-bottom:8px">Pivot Points و سطوح Fibonacci</h4>
            <div class="sg-plan-row"><span>R2 / R1</span><strong class="mono" style="color:var(--rose)">${fmtP(ex.pivots.r2)} / ${fmtP(ex.pivots.r1)}</strong></div>
            <div class="sg-plan-row"><span>Pivot Point (PP)</span><strong class="mono">${fmtP(ex.pivots.pp)}</strong></div>
            <div class="sg-plan-row"><span>S1 / S2</span><strong class="mono" style="color:var(--emerald)">${fmtP(ex.pivots.s1)} / ${fmtP(ex.pivots.s2)}</strong></div>
            <div class="sg-plan-row"><span>Fib 0.382 / 0.500</span><strong class="mono">${fmtP(ex.fibs.f382)} / ${fmtP(ex.fibs.f500)}</strong></div>
            <div class="sg-plan-row"><span>Fib 0.618 / 0.786</span><strong class="mono" style="color:var(--amber)">${fmtP(ex.fibs.f618)} / ${fmtP(ex.fibs.f786)}</strong></div>
          </div>
          <div class="sg-box">
            <h4 style="margin-bottom:8px">خوشه‌های واقعی حمایت و مقاومت (Touch Zones)</h4>
            ${ex.srClusters.resistances.map((r, i) => `<div class="sg-plan-row"><span>مقاومت خوشه‌ای R${i + 1} (${r.cnt} برخورد)</span><strong class="mono" style="color:var(--rose)">${fmtP(r.avg)}</strong></div>`).join('') || '<div class="sg-plan-row"><span>مقاومت نزدیک</span><span class="mono">—</span></div>'}
            <div class="sg-plan-row"><span>قیمت فعلی</span><strong class="mono" style="color:var(--blue)">${fmtP(it.price)}</strong></div>
            ${ex.srClusters.supports.map((s, i) => `<div class="sg-plan-row"><span>حمایت خوشه‌ای S${i + 1} (${s.cnt} برخورد)</span><strong class="mono" style="color:var(--emerald)">${fmtP(s.avg)}</strong></div>`).join('') || '<div class="sg-plan-row"><span>حمایت نزدیک</span><span class="mono">—</span></div>'}
          </div>
        </div>
        <p style="font-size:0.74rem;color:var(--text-muted);margin-top:9px">توجه: بک‌تست روی ۵۵ کندل اخیر با قاعده کراس EMA20/50 و فیلتر RSI صرفاً برای درک رفتار تاریخی اخیر این جفت‌ارز است و تضمینی برای آینده نیست.</p>
      </div>

      <!-- TAB 4: TRADE PLANNER & LEVERAGE -->
      <div style="display:${modalTab === 'calc' ? 'block' : 'none'}">
        <div class="sg-2col">
          <div class="sg-box">
            <h4 style="margin-bottom:8px">ماشین‌حساب حجم، اهرم و لیکوییدیشن (${it.sym})</h4>
            <div class="sg-2col" style="gap:9px;margin-bottom:10px">
              <div class="field"><label>سرمایه حساب ($)</label><input id="sgCalcBal" type="number" class="input mono" value="500" /></div>
              <div class="field"><label>ریسک مجاز (%)</label><input id="sgCalcRisk" type="number" step="0.5" class="input mono" value="1" /></div>
              <div class="field"><label>اهرم (Leverage)</label><input id="sgCalcLev" type="number" min="1" max="50" class="input mono" value="5" /></div>
              <div class="field"><label>جهت پوزیشن</label><select id="sgCalcSide" class="input"><option value="long" ${cls!=='sell'?'selected':''}>LONG</option><option value="short" ${cls==='sell'?'selected':''}>SHORT</option></select></div>
            </div>
            <div id="sgCalcOut"></div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">
              <button class="btn btn-secondary btn-sm" id="sgCopyPlanBtn" style="flex:1"><svg class="icon icon-sm"><use href="#i-copy"></use></svg>کاپی نقشه</button>
              <button class="btn btn-emerald btn-sm" id="sgAlertTpBtn">هشدار TP1</button>
              <button class="btn btn-rose btn-sm" id="sgAlertSlBtn">هشدار SL</button>
            </div>
          </div>
          <div class="sg-box">
            <h4 style="margin-bottom:8px">نردبان ورود پلکانی (3-Step DCA) و خروج</h4>
            <div id="sgDcaOut"></div>
            <h4 style="margin:12px 0 6px;font-size:0.86rem">پیشنهاد تقسیم خروج (Partial TP)</h4>
            <div class="sg-plan-row"><span>TP1 (۴۰٪ پوزیشن • 1:1.5)</span><strong class="mono" style="color:var(--emerald)">${fmtP(it.plan.tp1)}</strong></div>
            <div class="sg-plan-row"><span>TP2 (۴۰٪ پوزیشن • 1:2.5)</span><strong class="mono" style="color:var(--emerald)">${fmtP(it.plan.tp2)}</strong></div>
            <div class="sg-plan-row"><span>TP3 (۲۰٪ پوزیشن • Runner)</span><strong class="mono" style="color:var(--emerald)">${fmtP(it.plan.tp3)}</strong></div>
            <div class="sg-plan-row"><span>Stop Loss (حداکثر خروج)</span><strong class="mono" style="color:var(--rose)">${fmtP(it.plan.sl)}</strong></div>
          </div>
        </div>
      </div>

      <!-- TAB 5: MTF SNAPSHOT -->
      <div style="display:${modalTab === 'mtf' ? 'block' : 'none'}">
        <div id="sgMtfSnapWrap"><div style="padding:22px;text-align:center;color:var(--text-muted)">در حال دریافت تحلیل ۴ تایم‌فریم برای ${it.sym}...</div></div>
      </div>
    `;
    modalBg.classList.add('open');

    if (modalTab === 'charts') wireChartCrosshair(it, ex);
    if (modalTab === 'mtf') loadCoinMtfSnapshot(it.coin);

    document.getElementById('sgCloseModal').addEventListener('click', () => modalBg.classList.remove('open'));
    modalBg.querySelectorAll('[data-sgmt]').forEach(b => b.addEventListener('click', () => { modalTab = b.dataset.sgmt; openDetail(activeModalItem); }));
    modalBg.querySelectorAll('[data-sgosc]').forEach(b => b.addEventListener('click', () => { subOscMode = b.dataset.sgosc; openDetail(activeModalItem); }));

    document.getElementById('sgTogEma')?.addEventListener('click', () => { overlayEma = !overlayEma; openDetail(activeModalItem); });
    document.getElementById('sgTogBB')?.addEventListener('click', () => { overlayBB = !overlayBB; openDetail(activeModalItem); });
    document.getElementById('sgTogVwap')?.addEventListener('click', () => { overlayVwap = !overlayVwap; openDetail(activeModalItem); });
    document.getElementById('sgTogDon')?.addEventListener('click', () => { overlayDonchian = !overlayDonchian; openDetail(activeModalItem); });
    document.getElementById('sgTogLR')?.addEventListener('click', () => { overlayLinReg = !overlayLinReg; openDetail(activeModalItem); });
    document.getElementById('sgTogSR')?.addEventListener('click', () => { overlaySR = !overlaySR; openDetail(activeModalItem); });
    document.getElementById('sgTogFib')?.addEventListener('click', () => { overlayFib = !overlayFib; openDetail(activeModalItem); });

    const runInlineCalc = () => {
      const bal = Math.max(1, parseFloat(document.getElementById('sgCalcBal')?.value) || 500);
      const rPct = Math.max(0.1, parseFloat(document.getElementById('sgCalcRisk')?.value) || 1);
      const lev = Math.max(1, Math.min(50, parseFloat(document.getElementById('sgCalcLev')?.value) || 5));
      const side = document.getElementById('sgCalcSide')?.value || 'long';
      const maxLoss = bal * (rPct / 100);
      const dist = Math.max(0.002, Math.abs(it.price - it.plan.sl) / it.price);
      const posSize = maxLoss / dist;
      const marginReq = posSize / lev;
      const qty = posSize / it.price;
      const liqMove = 0.9 / lev;
      const liqPrice = side === 'long' ? it.price * (1 - liqMove) : it.price * (1 + liqMove);
      const slBeforeLiq = side === 'long' ? it.plan.sl > liqPrice : it.plan.sl < liqPrice;

      const el = document.getElementById('sgCalcOut');
      if (el) el.innerHTML = `
        <div class="sg-plan-row"><span>Max Loss (${rPct}%)</span><strong class="mono" style="color:var(--rose)">-${maxLoss.toFixed(2)} USDT</strong></div>
        <div class="sg-plan-row"><span>Position Size (Notional)</span><strong class="mono" style="color:var(--blue)">${posSize.toFixed(2)} USDT</strong></div>
        <div class="sg-plan-row"><span>Margin Needed (${lev}x)</span><strong class="mono">${marginReq.toFixed(2)} USDT ${marginReq > bal ? '<span style="color:var(--rose)">(بالاتر از موجودی!)</span>' : ''}</strong></div>
        <div class="sg-plan-row"><span>Coins Quantity</span><strong class="mono">${qty.toFixed(5)} ${it.coin}</strong></div>
        <div class="sg-plan-row"><span>Est. Liquidation (~Cross/Isol)</span><strong class="mono" style="color:${slBeforeLiq ? 'var(--emerald)' : 'var(--rose)'}">${fmtP(liqPrice)} ${slBeforeLiq ? '(SL امن‌تر)' : '(خطر لیکویید!)'}</strong></div>
        <div class="sg-plan-row"><span>Est. Profit @ TP1 / TP2</span><strong class="mono" style="color:var(--emerald)">+${(maxLoss * 1.5).toFixed(1)} / +${(maxLoss * 2.5).toFixed(1)}</strong></div>
      `;

      const dcaEl = document.getElementById('sgDcaOut');
      if (dcaEl) {
        const s = side === 'long' ? -1 : 1;
        const step1 = it.price, step2 = it.price + s * ex.atr * 0.55, step3 = it.price + s * ex.atr * 1.1;
        const avg = step1 * 0.4 + step2 * 0.35 + step3 * 0.25;
        dcaEl.innerHTML = `
          <div class="sg-plan-row"><span>پله ۱ (۴۰٪ • بازار)</span><strong class="mono">${fmtP(step1)}</strong></div>
          <div class="sg-plan-row"><span>پله ۲ (۳۵٪ • -0.55 ATR)</span><strong class="mono">${fmtP(step2)}</strong></div>
          <div class="sg-plan-row"><span>پله ۳ (۲۵٪ • -1.10 ATR)</span><strong class="mono">${fmtP(step3)}</strong></div>
          <div class="sg-plan-row"><span>میانگین ورود</span><strong class="mono" style="color:var(--blue)">${fmtP(avg)}</strong></div>
        `;
      }
    };
    ['sgCalcBal', 'sgCalcRisk', 'sgCalcLev', 'sgCalcSide'].forEach(id => {
      document.getElementById(id)?.addEventListener('input', runInlineCalc);
      document.getElementById(id)?.addEventListener('change', runInlineCalc);
    });
    runInlineCalc();

    document.getElementById('sgAlertTpBtn')?.addEventListener('click', () => quickAddAlert(it.coin, cls === 'sell' ? 'below' : 'above', it.plan.tp1));
    document.getElementById('sgAlertSlBtn')?.addEventListener('click', () => quickAddAlert(it.coin, cls === 'sell' ? 'above' : 'below', it.plan.sl));

    document.getElementById('sgCopyPlanBtn')?.addEventListener('click', () => {
      const txt = `${it.sym} (${it.tf.toUpperCase()}) — ${it.signal} | Grade ${ex.grade} (${ex.confluenceScore}/10)\nEntry: ${fmtP(it.price)}\nSL: ${fmtP(it.plan.sl)}\nTP1: ${fmtP(it.plan.tp1)}\nTP2: ${fmtP(it.plan.tp2)}\nTP3: ${fmtP(it.plan.tp3)}\nADX: ${ex.adx.toFixed(1)} | RSI: ${ind.rsi.toFixed(1)} | MFI: ${ex.mfi.toFixed(1)}\nScore: ${it.score}`;
      if (navigator.clipboard) navigator.clipboard.writeText(txt).catch(() => {});
      _toast('نقشه کامل معامله کاپی شد!');
    });

    document.getElementById('sgPinBtn').addEventListener('click', () => {
      if (pinnedCoins.includes(it.coin)) { pinnedCoins = pinnedCoins.filter(c => c !== it.coin); pinnedItems = pinnedItems.filter(x => x.coin !== it.coin); }
      else { pinnedCoins.unshift(it.coin); pinnedItems.unshift(it); }
      localStorage.setItem(SG_PINNED_KEY, JSON.stringify(pinnedCoins.slice(0, 12)));
      renderCards(); renderScreener(); renderHeatmapAndCorrelation(); openDetail(it);
    });
    document.getElementById('sgSaveBtn').addEventListener('click', () => {
      savedLog.unshift({ ts: new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }), coin: it.coin, sym: it.sym, tf: it.tf, signal: it.signal, grade: ex.grade, price: it.price, sl: it.plan.sl, tp1: it.plan.tp1, score: it.score });
      localStorage.setItem(SG_SAVED_KEY, JSON.stringify(savedLog.slice(0, 80)));
      renderLog(); _toast(`${it.sym} در تاریخچه ثبت شد`);
    });
  }

  async function loadCoinMtfSnapshot(coin) {
    const wrap = document.getElementById('sgMtfSnapWrap');
    if (!wrap) return;
    const tfs = ['15m', '1h', '4h', '1d'];
    try {
      const res = await Promise.allSettled(tfs.map(tf => fetch(`/api/signals/coin?symbol=${encodeURIComponent(coin)}&tf=${tf}`).then(r => r.json())));
      const cards = res.map((r, i) => {
        if (r.status !== 'fulfilled' || !r.value?.item) return `<div class="sg-box"><strong class="mono">${tfs[i].toUpperCase()}</strong><div style="color:var(--text-muted)">عدم دریافت</div></div>`;
        const x = r.value.item, ex = computeExtras(x);
        return `<div class="sg-box" style="border-color:${sigClass(x.signal)==='buy'?'var(--emerald-border)':sigClass(x.signal)==='sell'?'var(--rose-border)':'var(--amber-border)'}">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
            <strong class="mono" style="font-size:1rem">${tfs[i].toUpperCase()}</strong>
            <span class="chip ${sigChip(x.signal)} mono">${x.signal}</span>
          </div>
          <div class="sg-plan-row"><span>Grade / Score</span><strong class="mono">${ex.grade} (${x.score>=0?'+':''}${x.score})</strong></div>
          <div class="sg-plan-row"><span>ADX / Trend</span><strong class="mono">${ex.adx.toFixed(1)}</strong></div>
          <div class="sg-plan-row"><span>RSI / MFI</span><strong class="mono">${x.indicators.rsi.toFixed(0)} / ${ex.mfi.toFixed(0)}</strong></div>
          <div class="sg-plan-row"><span>Structure</span><strong class="mono">${ex.structure.label.split(' ')[0]}</strong></div>
          <div class="sg-plan-row"><span>VWAP Dist</span><strong class="mono" style="color:${ex.vwapDist>=0?'var(--emerald)':'var(--rose)'}">${ex.vwapDist>=0?'+':''}${ex.vwapDist.toFixed(2)}%</strong></div>
          <div class="sg-plan-row"><span>BB Squeeze</span><strong class="mono">${ex.squeeze ? 'YES' : 'NO'}</strong></div>
        </div>`;
      }).join('');
      const okItems = res.filter(r => r.status === 'fulfilled' && r.value?.item).map(r => r.value.item);
      const buys = okItems.filter(x => x.signal.includes('BUY')).length;
      const sells = okItems.filter(x => x.signal.includes('SELL')).length;
      const banner = buys >= 3 ? ['emerald', `هم‌جهتی قوی صعودی: ${buys} از ${okItems.length} تایم‌فریم سیگنال BUY دارند.`] :
                     sells >= 3 ? ['rose', `هم‌جهتی قوی نزولی: ${sells} از ${okItems.length} تایم‌فریم سیگنال SELL دارند.`] :
                     ['amber', `عدم اجماع کامل (${buys} صعودی / ${sells} نزولی) — با احتیاط یا منتظر تایید بمانید.`];
      wrap.innerHTML = `<div class="callout ${banner[0]}" style="margin:0 0 12px"><svg class="icon"><use href="#i-layers"></use></svg><div><h4>جمع‌بندی چندتایم‌فریمی ${coin}/USDT</h4><p>${banner[1]}</p></div></div><div class="sg-2col">${cards}</div>`;
    } catch { wrap.innerHTML = '<div style="color:var(--rose);text-align:center;padding:18px">خطا در دریافت داده‌های چندتایم‌فریمی.</div>'; }
  }

  /* =====================================================================
     Compare 2 Coins Live Tool (+ Normalized Overlay Chart & Correlation)
  ===================================================================== */
  document.getElementById('sgCmpRunBtn').addEventListener('click', async () => {
    const a = cleanSym(document.getElementById('sgCmpA').value);
    const b = cleanSym(document.getElementById('sgCmpB').value);
    const tf = document.getElementById('sgCmpTf').value;
    const out = document.getElementById('sgCmpOut');
    out.innerHTML = '<div style="padding:18px;text-align:center;color:var(--text-muted)">در حال دریافت داده زنده هر دو ارز...</div>';
    try {
      const [ra, rb] = await Promise.all([
        fetch(`/api/signals/coin?symbol=${encodeURIComponent(a)}&tf=${tf}`).then(r => r.json()),
        fetch(`/api/signals/coin?symbol=${encodeURIComponent(b)}&tf=${tf}`).then(r => r.json())
      ]);
      if (!ra.item || !rb.item) { out.innerHTML = '<div class="callout rose" style="margin:0"><div><h4>یکی از ارزها پیدا نشد</h4><p>نام نمادها را درست وارد کنید (مثلاً BTC, ETH, SOL, SUI).</p></div></div>'; return; }
      const A = ra.item, B = rb.item, exA = computeExtras(A), exB = computeExtras(B);
      const corr = computePearson(exA.returns, exB.returns);
      const winner = A.score > B.score ? A : B.score > A.score ? B : null;
      out.innerHTML = `
        <div class="callout emerald" style="margin:0 0 12px"><svg class="icon" style="color:var(--emerald)"><use href="#i-award"></use></svg><div><h4>${winner ? `برتری تکنیکال فعلی: ${winner.sym} (${winner.signal} • ${winner.score >= 0 ? '+' : ''}${winner.score})` : 'دو ارز کاملاً هم‌تراز هستند!'}</h4><p>همبستگی پیرسون (Correlation) این دو ارز در ${tf.toUpperCase()}: <strong class="mono">${corr.toFixed(2)}</strong></p></div></div>
        <div class="sg-chart-box" style="margin-bottom:12px">
          <div class="sg-chart-lbl"><span>Relative Performance (Base = 100)</span><span><b style="color:#2563eb">${A.coin}</b> vs <b style="color:#059669">${B.coin}</b></span></div>
          ${buildCompareOverlaySvg(A, B)}
        </div>
        <div class="sg-table-wrap"><table class="sg-table"><thead><tr><th>Metric</th><th>${A.sym}</th><th>${B.sym}</th></tr></thead><tbody>
          <tr><td><strong>Price</strong></td><td class="mono">${fmtP(A.price)}</td><td class="mono">${fmtP(B.price)}</td></tr>
          <tr><td><strong>Signal / Grade</strong></td><td><span class="chip ${sigChip(A.signal)} mono">${A.signal} (${A.score>=0?'+':''}${A.score})</span> <span class="chip ${gradeChip(exA.grade)} mono">${exA.grade}</span></td><td><span class="chip ${sigChip(B.signal)} mono">${B.signal} (${B.score>=0?'+':''}${B.score})</span> <span class="chip ${gradeChip(exB.grade)} mono">${exB.grade}</span></td></tr>
          <tr><td><strong>Confluence Score</strong></td><td class="mono">${exA.confluenceScore}/10</td><td class="mono">${exB.confluenceScore}/10</td></tr>
          <tr><td><strong>ADX / Trend</strong></td><td class="mono">${exA.adx.toFixed(1)}</td><td class="mono">${exB.adx.toFixed(1)}</td></tr>
          <tr><td><strong>RSI / MFI</strong></td><td class="mono">${A.indicators.rsi.toFixed(1)} / ${exA.mfi.toFixed(1)}</td><td class="mono">${B.indicators.rsi.toFixed(1)} / ${exB.mfi.toFixed(1)}</td></tr>
          <tr><td><strong>CCI / Williams %R</strong></td><td class="mono">${exA.cci.toFixed(0)} / ${exA.willR.toFixed(0)}</td><td class="mono">${exB.cci.toFixed(0)} / ${exB.willR.toFixed(0)}</td></tr>
          <tr><td><strong>VWAP Distance</strong></td><td class="mono">${exA.vwapDist>=0?'+':''}${exA.vwapDist.toFixed(2)}%</td><td class="mono">${exB.vwapDist>=0?'+':''}${exB.vwapDist.toFixed(2)}%</td></tr>
          <tr><td><strong>Structure / OBV</strong></td><td class="mono">${exA.structure.label.split(' ')[0]} / ${exA.obvTrend.toUpperCase()}</td><td class="mono">${exB.structure.label.split(' ')[0]} / ${exB.obvTrend.toUpperCase()}</td></tr>
          <tr><td><strong>LinReg Slope (R²)</strong></td><td class="mono">${exA.linReg.slopePct>=0?'+':''}${exA.linReg.slopePct.toFixed(2)}% (${exA.linReg.r2.toFixed(2)})</td><td class="mono">${exB.linReg.slopePct>=0?'+':''}${exB.linReg.slopePct.toFixed(2)}% (${exB.linReg.r2.toFixed(2)})</td></tr>
          <tr><td><strong>BB Squeeze / ATR%</strong></td><td class="mono">${exA.squeeze?'SQZ':'—'} / ${exA.atrPct.toFixed(2)}%</td><td class="mono">${exB.squeeze?'SQZ':'—'} / ${exB.atrPct.toFixed(2)}%</td></tr>
          <tr><td><strong>Last Pattern</strong></td><td>${exA.pattern.name}</td><td>${exB.pattern.name}</td></tr>
        </tbody></table></div>
      `;
    } catch { out.innerHTML = '<div style="color:var(--rose)">خطا در مقایسه زنده.</div>'; }
  });

  /* =====================================================================
     Price Alerts Tool
  ===================================================================== */
  function renderAlerts() {
    document.getElementById('sgAlertCnt').textContent = priceAlerts.length;
    const list = document.getElementById('sgAlertsList');
    if (!priceAlerts.length) { list.innerHTML = '<div style="font-size:0.84rem;color:var(--text-muted);text-align:center;padding:16px">هنوز هشداری ثبت نشده است.</div>'; return; }
    list.innerHTML = priceAlerts.map((a, i) => `
      <div class="sg-alert-row ${a.triggered ? 'hit' : ''}">
        <div><strong class="mono">${a.coin}/USDT</strong> — ${a.cond === 'above' ? 'بالاتر از' : 'پایین‌تر از'} <strong class="mono">${fmtP(a.target)}</strong> ${a.triggered ? `<span class="chip chip-emerald" style="margin-right:6px">فعال شد @ ${fmtP(a.hitPrice)}</span>` : '<span class="chip chip-blue" style="margin-right:6px">در حال پایش</span>'}</div>
        <button class="btn btn-rose btn-sm" style="padding:4px 9px;font-size:0.72rem" data-sgaldel="${i}">حذف</button>
      </div>
    `).join('');
    list.querySelectorAll('[data-sgaldel]').forEach(b => b.addEventListener('click', () => {
      priceAlerts.splice(Number(b.dataset.sgaldel), 1);
      localStorage.setItem(SG_ALERTS_KEY, JSON.stringify(priceAlerts));
      renderAlerts();
    }));
  }
  document.getElementById('sgAlAddBtn').addEventListener('click', () => {
    const coin = cleanSym(document.getElementById('sgAlCoin').value);
    const cond = document.getElementById('sgAlCond').value;
    const target = parseFloat(document.getElementById('sgAlPrice').value);
    if (!coin || isNaN(target) || target <= 0) return _toast('ارز و قیمت هدف معتبر وارد کنید');
    quickAddAlert(coin, cond, target);
    document.getElementById('sgAlPrice').value = '';
    checkAlertsAgainstLive();
  });
  renderAlerts();

  /* =====================================================================
     MTF Matrix & Upgraded Live Signal Log (+ Win Rate Stats & CSV Export)
  ===================================================================== */
  async function loadMatrix() {
    const wrap = document.getElementById('sgMatrixWrap');
    wrap.innerHTML = '<div style="padding:24px;text-align:center;color:var(--text-muted)">در حال اسکن زنده ۸ ارز در ۴ تایم‌فریم...</div>';
    try {
      const r = await fetch('/api/signals/matrix');
      const d = await r.json();
      if (!d.matrix?.length) throw new Error();
      wrap.innerHTML = `<table class="sg-table"><thead><tr><th>Pair / Price</th><th>15m</th><th>1H</th><th>4H</th><th>1D</th><th>Overall Alignment</th></tr></thead><tbody>
        ${d.matrix.map(row => {
          const cell = tf => { const x = row.tfs[tf]; return x ? `<td><span class="chip ${sigChip(x.signal)} mono">${x.signal.replace('STRONG ', 'S. ')} (${x.score>=0?'+':''}${x.score})</span></td>` : '<td>—</td>'; };
          const avgSig = row.avgScore >= 25 ? 'STRONG ALIGN BUY' : row.avgScore >= 10 ? 'BULL BIAS' : row.avgScore <= -25 ? 'STRONG ALIGN SELL' : row.avgScore <= -10 ? 'BEAR BIAS' : 'MIXED / WAIT';
          const avgCls = row.avgScore >= 10 ? 'chip-emerald' : row.avgScore <= -10 ? 'chip-rose' : 'chip-amber';
          return `<tr class="click" data-sgmcoin="${row.coin}"><td><strong class="mono">${row.sym}</strong><div class="mono" style="font-size:0.72rem;color:var(--text-muted)">${fmtP(row.price)}</div></td>${cell('15m')}${cell('1h')}${cell('4h')}${cell('1d')}<td><span class="chip ${avgCls} mono">${avgSig}</span></td></tr>`;
        }).join('')}
      </tbody></table>`;
      wrap.querySelectorAll('[data-sgmcoin]').forEach(tr => tr.addEventListener('click', () => runCoinSearch(tr.dataset.sgmcoin, '4h')));
    } catch { wrap.innerHTML = '<div style="padding:20px;text-align:center;color:var(--rose)">دریافت ماتریس انجام نشد.</div>'; }
  }

  function renderLog(liveMap = {}) {
    document.getElementById('sgLogCnt').textContent = savedLog.length;
    const statsEl = document.getElementById('sgLogStats');
    const wrap = document.getElementById('sgLogWrap');

    let tpHits = 0, slHits = 0, pnlSum = 0, checked = 0;
    const rowsHtml = savedLog.map((l, i) => {
      const coin = cleanSym(l.coin || l.sym);
      const cur = liveMap[coin];
      let status = '—';
      if (cur && l.price > 0) {
        const isWait = l.signal === 'NEUTRAL';
        const isShort = l.signal.includes('SELL');
        const diff = isShort ? ((l.price - cur) / l.price) * 100 : ((cur - l.price) / l.price) * 100;
        if (!isWait) {
          pnlSum += diff; checked++;
          const hitTp = isShort ? cur <= l.tp1 : cur >= l.tp1;
          const hitSl = isShort ? cur >= l.sl : cur <= l.sl;
          if (hitTp) { tpHits++; status = `<span class="chip chip-emerald mono">HIT TP1 (${diff>=0?'+':''}${diff.toFixed(1)}%)</span>`; }
          else if (hitSl) { slHits++; status = `<span class="chip chip-rose mono">HIT SL (${diff.toFixed(1)}%)</span>`; }
          else status = `<span class="chip ${diff>=0?'chip-emerald':'chip-rose'} mono">${diff>=0?'+':''}${diff.toFixed(2)}%</span>`;
        } else {
          status = `<span class="chip chip-muted mono">Δ ${(cur - l.price) / l.price * 100 >= 0 ? '+' : ''}${(((cur - l.price) / l.price) * 100).toFixed(2)}%</span>`;
        }
      }
      return `<tr><td class="mono">${l.ts}</td><td class="mono"><strong>${l.sym}</strong> (${l.tf})</td><td><span class="chip ${sigChip(l.signal)} mono">${l.signal}</span>${l.grade ? ` <span class="chip ${gradeChip(l.grade)} mono">${l.grade}</span>` : ''}</td><td class="mono">${fmtP(l.price)}</td><td class="mono" style="font-size:0.74rem">${fmtP(l.sl)} / ${fmtP(l.tp1)}</td><td>${status}</td><td><button class="btn btn-rose btn-sm" style="padding:3px 7px;font-size:0.7rem" data-sglrm="${i}">×</button></td></tr>`;
    }).join('');

    const resolved = tpHits + slHits;
    const wr = resolved > 0 ? (tpHits / resolved) * 100 : 0;
    const avgPnl = checked > 0 ? pnlSum / checked : 0;
    statsEl.innerHTML = `
      <div class="sg-mini-stat"><div class="l">Saved Signals</div><div class="v">${savedLog.length}</div></div>
      <div class="sg-mini-stat"><div class="l">TP1 / SL Hits</div><div class="v"><span style="color:var(--emerald)">${tpHits}</span> / <span style="color:var(--rose)">${slHits}</span></div></div>
      <div class="sg-mini-stat"><div class="l">Resolved Win Rate</div><div class="v" style="color:${wr>=50?'var(--emerald)':'var(--amber)'}">${resolved ? wr.toFixed(0) + '%' : '—'}</div></div>
      <div class="sg-mini-stat"><div class="l">Avg Open/Closed PnL</div><div class="v" style="color:${avgPnl>=0?'var(--emerald)':'var(--rose)'}">${checked ? (avgPnl>=0?'+':'') + avgPnl.toFixed(2) + '%' : '—'}</div></div>
    `;

    if (!savedLog.length) {
      wrap.innerHTML = '<div style="padding:24px;text-align:center;color:var(--text-muted);font-size:0.86rem">هنوز سیگنالی ذخیره نکرده‌اید.</div>';
      return;
    }
    wrap.innerHTML = `<table class="sg-table"><thead><tr><th>Time</th><th>Pair</th><th>Signal / Grade</th><th>Entry</th><th>SL / TP1</th><th>Live Check</th><th>Del</th></tr></thead><tbody>${rowsHtml}</tbody></table>`;
    wrap.querySelectorAll('[data-sglrm]').forEach(b => b.addEventListener('click', () => {
      savedLog.splice(Number(b.dataset.sglrm), 1);
      localStorage.setItem(SG_SAVED_KEY, JSON.stringify(savedLog)); renderLog(liveMap);
    }));
  }

  document.getElementById('sgCheckLogLive').addEventListener('click', async () => {
    const coins = [...new Set(savedLog.map(l => cleanSym(l.coin || l.sym)))].filter(Boolean);
    if (!coins.length) return;
    _toast('در حال مقایسه تاریخچه با قیمت زنده...');
    const map = {};
    await Promise.allSettled(coins.map(async c => {
      const r = await fetch(`/api/signals/coin?symbol=${encodeURIComponent(c)}&tf=4h`);
      if (r.ok) { const d = await r.json(); if (d.item?.price) map[c] = d.item.price; }
    }));
    renderLog(map);
    _toast('تاریخچه با قیمت زنده به‌روزرسانی شد');
  });

  document.getElementById('sgExportCsvBtn').addEventListener('click', () => {
    if (!savedLog.length) return _toast('تاریخچه خالی است');
    const header = 'Time,Pair,TF,Signal,Grade,Entry,SL,TP1,Score\n';
    const body = savedLog.map(l => `"${l.ts}","${l.sym}","${l.tf}","${l.signal}","${l.grade || ''}",${l.price},${l.sl},${l.tp1},${l.score}`).join('\n');
    const blob = new Blob([header + body], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `cryptopro_signals_${Date.now()}.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
    _toast('فایل CSV دانلود شد');
  });

  renderLog();

  /* =====================================================================
     Controls & Auto-Refresh
  ===================================================================== */
  view.querySelectorAll('[data-sgtab]').forEach(b => b.addEventListener('click', () => {
    view.querySelectorAll('[data-sgtab]').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    view.querySelectorAll('.sg-panel').forEach(p => p.classList.remove('active'));
    document.getElementById('sgPanel-' + b.dataset.sgtab).classList.add('active');
    if (b.dataset.sgtab === 'matrix') loadMatrix();
    if (b.dataset.sgtab === 'screener') renderScreener();
    if (b.dataset.sgtab === 'heatmap') renderHeatmapAndCorrelation();
  }));

view.querySelectorAll('[data-sgtf]').forEach(b => b.addEventListener('click', () => {
    view.querySelectorAll('[data-sgtf]').forEach(x => x.classList.remove('active'));
    b.classList.add('active'); curTf = b.dataset.sgtf; curItems = []; extraItems = []; loadSignals(false);
  }));

  document.getElementById('sgPackSel').addEventListener('change', e => {
    coinPack = e.target.value;
    extraItems = [];
    loadSignals(false);
  });

  view.querySelectorAll('[data-sgflt]').forEach(b => b.addEventListener('click', () => {
    view.querySelectorAll('[data-sgflt]').forEach(x => x.classList.remove('active'));
    b.classList.add('active'); curFilter = b.dataset.sgflt; renderCards();
  }));

  view.querySelectorAll('[data-sgscr]').forEach(b => b.addEventListener('click', () => {
    view.querySelectorAll('[data-sgscr]').forEach(x => x.classList.remove('active'));
    b.classList.add('active'); scrPreset = b.dataset.sgscr; renderScreener();
  }));

  document.getElementById('sgSortSel').addEventListener('change', e => {
    curSort = e.target.value; renderCards();
  });

  document.getElementById('sgRefreshBtn').addEventListener('click', () => {
    loadSignals(true);
    _toast('در حال اسکن مجدد بازار زنده...');
  });

  document.getElementById('sgLoadMatrixBtn').addEventListener('click', loadMatrix);

  document.getElementById('sgClearLog').addEventListener('click', () => {
    savedLog = [];
    localStorage.setItem(SG_SAVED_KEY, '[]');
    renderLog();
  });

  document.getElementById('sgAutoBtn').addEventListener('click', e => {
    autoRefresh = !autoRefresh;
    e.target.textContent = `Auto: ${autoRefresh ? '60s ON' : 'OFF'}`;
  });

  function startAuto() {
    if (autoTimer) clearInterval(autoTimer);
    autoTimer = setInterval(() => {
      if (autoRefresh && view.classList.contains('active')) loadSignals(false);
    }, 60 * 1000);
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
    loadSignals(false);
    startAuto();
    if (typeof window.closeSidebar === 'function') window.closeSidebar();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  window.openSignalsHub = openSignalsHub;
})();
