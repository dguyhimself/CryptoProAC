/* =====================================================================
   CryptoPro Academy — Pro Trading Calculators & Tools Suite (tools.js)
   8 complete live calculators with real official English exchange terms
   + simple Dari explanations, live SVG visuals & Light/Dark mode support:
   1. Position Size & Risk Calculator (Long/Short + SVG Price Ladder)
   2. PnL, ROE% & Liquidation Calculator (Futures / Spot)
   3. DCA & Average Entry Calculator (dynamic rows + SVG chart)
   4. AFN <-> USD <-> USDT & P2P Spread Converter
   5. Trading Fee & 8h Funding Rate Calculator
   6. Compound & Staking Calculator (APR / APY + Monthly Deposit SVG)
   7. Market Cap, FDV & Target Price Comparator (vs BTC/ETH/SOL/BNB)
   8. Drawdown Recovery & Scaling-Out TP1-TP4 Split Planner
   Zero emojis — crisp inline vector SVG icons & diagrams only.
===================================================================== */
(function () {
  'use strict';

  const _toFa = v => (typeof window.toFa === 'function' ? window.toFa(v) : String(v).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]));
  const _toast = msg => (typeof window.toast === 'function' ? window.toast(msg) : console.log(msg));
  const fmtMoney = (n, dec = 2) => {
    if (!isFinite(n)) return '$0';
    return (n < 0 ? '-' : '') + '$' + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
  };
  const fmtShort = n => {
    if (!isFinite(n) || n <= 0) return '$0';
    if (n >= 1e12) return '$' + (n / 1e12).toFixed(2) + 'T';
    if (n >= 1e9) return '$' + (n / 1e9).toFixed(2) + 'B';
    if (n >= 1e6) return '$' + (n / 1e6).toFixed(2) + 'M';
    return '$' + n.toLocaleString('en-US', { maximumFractionDigits: 2 });
  };

  // Scoped CSS (Light & Dark mode seamless)
  const style = document.createElement('style');
  style.textContent = `
    .tl-hero {
      background: linear-gradient(125deg, #0f172a 0%, #3730a3 55%, #1d4ed8 100%);
      border-radius: var(--radius-xl);
      padding: 28px 30px; color: #fff;
      display: flex; align-items: center; justify-content: space-between; gap: 20px; flex-wrap: wrap;
      margin-bottom: 20px; box-shadow: var(--shadow-md);
    }
    .tl-hero h1 { font-size: clamp(1.38rem, 2.5vw, 1.92rem); font-weight: 900; margin: 8px 0 6px; }
    .tl-hero p { color: rgba(255,255,255,0.88); font-size: 0.92rem; max-width: 660px; }

    .tl-tabs { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 8px; margin-bottom: 18px; scrollbar-width: thin; }
    .tl-tab {
      display: inline-flex; align-items: center; gap: 7px; white-space: nowrap;
      padding: 10px 14px; border-radius: 12px;
      border: 1px solid var(--border); background: var(--bg-surface);
      color: var(--text-secondary); font-family: inherit; font-size: 0.82rem; font-weight: 700;
      cursor: pointer; transition: all 0.16s ease;
    }
    .tl-tab:hover { border-color: var(--border-strong); color: var(--text-primary); }
    .tl-tab.active { background: var(--indigo); color: #fff; border-color: var(--indigo); box-shadow: 0 6px 16px -6px rgba(79,70,229,0.5); }

    .tl-panel { display: none; }
    .tl-panel.active { display: block; animation: viewFade 0.24s ease; }

    .tl-box {
      background: var(--bg-surface); border: 1px solid var(--border);
      border-radius: var(--radius-lg); padding: 22px; box-shadow: var(--shadow-xs);
    }
    .tl-2col { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
    .tl-3col { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
    .tl-4col { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 11px; }

    .tl-stat {
      background: var(--bg-subtle); border: 1px solid var(--border);
      border-radius: 14px; padding: 13px 14px; text-align: center;
    }
    .tl-stat .en { font-family: var(--font-mono); font-size: 0.72rem; color: var(--text-muted); font-weight: 700; direction: ltr; }
    .tl-stat .fa { font-size: 0.71rem; color: var(--text-muted); margin-bottom: 4px; }
    .tl-stat .val { font-family: var(--font-mono); font-size: 1.24rem; font-weight: 900; direction: ltr; }

    .tl-row {
      display: flex; justify-content: space-between; align-items: center; gap: 10px;
      padding: 10px 12px; border-radius: 10px; background: var(--bg-subtle);
      border: 1px solid var(--border); font-size: 0.84rem; margin-bottom: 8px;
    }
    .tl-row-lbl { display: flex; flex-direction: column; }
    .tl-row-lbl .en { font-family: var(--font-mono); font-size: 0.73rem; color: var(--text-muted); direction: ltr; text-align: right; }

    .tl-side-toggle {
      display: grid; grid-template-columns: 1fr 1fr; gap: 6px;
      background: var(--bg-muted); border: 1px solid var(--border);
      border-radius: 12px; padding: 4px; margin-bottom: 14px;
    }
    .tl-side-btn {
      padding: 9px 12px; border-radius: 9px; border: none; background: transparent;
      color: var(--text-secondary); font-family: var(--font-mono); font-size: 0.84rem; font-weight: 800;
      cursor: pointer; transition: all 0.16s ease;
    }
    .tl-side-btn.long.active { background: var(--emerald); color: #fff; }
    .tl-side-btn.short.active { background: var(--rose); color: #fff; }

    .tl-dca-row {
      display: grid; grid-template-columns: 1fr 1fr auto; gap: 8px; align-items: end;
      background: var(--bg-subtle); border: 1px solid var(--border);
      border-radius: 12px; padding: 10px 12px; margin-bottom: 8px;
    }
    .tl-svg-box {
      background: var(--bg-subtle); border: 1px solid var(--border);
      border-radius: 14px; padding: 14px; margin-top: 12px;
    }
    .tl-svg-box svg { width: 100%; height: auto; display: block; }
    .tl-hint {
      font-size: 0.8rem; color: var(--text-secondary); margin-top: 10px;
      padding: 10px 13px; border-radius: 10px; background: var(--blue-soft); border: 1px solid var(--blue-border);
    }
    .tl-field-en {
      display: flex; justify-content: space-between; align-items: center;
      font-size: 0.75rem; font-weight: 700; color: var(--text-muted); margin-bottom: 4px;
    }
    .tl-field-en code { font-family: var(--font-mono); font-size: 0.72rem; color: var(--text-primary); direction: ltr; }
    .tl-tp-row {
      display: grid; grid-template-columns: 60px 1fr 1fr auto; gap: 8px; align-items: center;
      padding: 9px 10px; border-radius: 10px; background: var(--bg-subtle);
      border: 1px solid var(--border); margin-bottom: 7px; font-size: 0.82rem;
    }
    @media (max-width: 860px) {
      .tl-2col, .tl-3col, .tl-4col { grid-template-columns: 1fr; }
      .tl-tp-row { grid-template-columns: 1fr 1fr; }
    }
  `;
  document.head.appendChild(style);

  // Create View Container
  const contentPad = document.querySelector('.content-pad');
  const view = document.createElement('section');
  view.className = 'view';
  view.id = 'viewToolsHub';

  view.innerHTML = `
    <div class="tl-hero">
      <div>
        <span class="chip" style="background:rgba(255,255,255,0.16);color:#fff;border:1px solid rgba(255,255,255,0.28)">
          <svg class="icon icon-sm"><use href="#i-calc"></use></svg>
          Pro Calculators Suite • ۸ ماشین‌حساب زنده
        </span>
        <h1>ماشین‌حساب‌ها و ابزارهای ترید</h1>
        <p>تمام اصطلاحات اصلی صرافی‌ها به <strong>انگلیسی رسمی</strong> (<span class="ltr mono">Entry, SL, TP, ROE%, Leverage, DCA, FDV</span>) نگه داشته شده‌اند تا در Binance، Bybit و TradingView دقیقاً همان کلمات را ببینید و گیج نشوید — همراه با توضیح ساده دری!</p>
      </div>
      <div style="background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.22);border-radius:16px;padding:13px 18px;text-align:center">
        <div style="font-size:0.74rem;opacity:0.85">محاسبه‌گرهای فعال</div>
        <div class="mono" style="font-size:1.65rem;font-weight:900">8 / 8 LIVE</div>
      </div>
    </div>

    <div class="tl-tabs" id="tlTabs">
      <button class="tl-tab active" data-tl="pos"><svg class="icon icon-sm"><use href="#i-target"></use></svg><span class="mono">Position Size</span></button>
      <button class="tl-tab" data-tl="pnl"><svg class="icon icon-sm"><use href="#i-chart"></use></svg><span class="mono">PnL / ROE% / Liq</span></button>
      <button class="tl-tab" data-tl="dca"><svg class="icon icon-sm"><use href="#i-layers"></use></svg><span class="mono">DCA Average</span></button>
      <button class="tl-tab" data-tl="afn"><svg class="icon icon-sm"><use href="#i-coins"></use></svg>مبدل <span class="mono">AFN / USDT</span></button>
      <button class="tl-tab" data-tl="fee"><svg class="icon icon-sm"><use href="#i-zap"></use></svg><span class="mono">Fee & Funding</span></button>
      <button class="tl-tab" data-tl="apr"><svg class="icon icon-sm"><use href="#i-sparkles"></use></svg><span class="mono">APR / APY</span></button>
      <button class="tl-tab" data-tl="mcap"><svg class="icon icon-sm"><use href="#i-globe"></use></svg><span class="mono">Market Cap / FDV</span></button>
      <button class="tl-tab" data-tl="tp"><svg class="icon icon-sm"><use href="#i-shield"></use></svg><span class="mono">Drawdown & TP</span></button>
    </div>

    <!-- ============================================================
         TOOL 1: Position Size & Risk Calculator (Long / Short)
    ============================================================ -->
    <div class="tl-panel active" id="tlPanel-pos">
      <div class="tl-box">
        <div class="tl-2col" style="align-items:start">
          <div>
            <h3 style="margin-bottom:4px">محاسبه‌گر حجم معامله (<span class="ltr mono">Position Size & Risk</span>)</h3>
            <p style="font-size:0.82rem;color:var(--text-muted);margin-bottom:12px">قبل از هر معامله این اعداد را وارد کنید تا دقیقاً بدانید چند دالر وارد شوید.</p>

            <div class="tl-side-toggle" id="tlPosSide">
              <button class="tl-side-btn long active" data-side="long">LONG / Buy</button>
              <button class="tl-side-btn short" data-side="short">SHORT / Sell</button>
            </div>

            <div class="tl-2col" style="gap:10px">
              <div class="field"><div class="tl-field-en"><span>سرمایه کل</span><code>Balance (USDT)</code></div><input id="tlPosBal" type="number" class="input mono" value="1000" min="1" /></div>
              <div class="field"><div class="tl-field-en"><span>ریسک مجاز</span><code>Risk %</code></div><input id="tlPosRisk" type="number" step="0.1" class="input mono" value="1" min="0.1" max="50" /></div>
              <div class="field"><div class="tl-field-en"><span>نقطه ورود</span><code>Entry Price</code></div><input id="tlPosEntry" type="number" step="any" class="input mono" value="90000" /></div>
              <div class="field"><div class="tl-field-en"><span>حد ضرر</span><code>Stop-Loss (SL)</code></div><input id="tlPosSl" type="number" step="any" class="input mono" value="87000" /></div>
              <div class="field"><div class="tl-field-en"><span>حد سود</span><code>Take Profit (TP)</code></div><input id="tlPosTp" type="number" step="any" class="input mono" value="97500" /></div>
              <div class="field"><div class="tl-field-en"><span>اهرم</span><code>Leverage</code></div>
                <select id="tlPosLev" class="input mono">
                  <option value="1" selected>1x (Spot)</option><option value="2">2x</option><option value="3">3x</option>
                  <option value="5">5x</option><option value="10">10x</option><option value="20">20x</option><option value="50">50x</option>
                </select>
              </div>
            </div>
            <div class="tl-hint"><strong>توضیح ساده:</strong> در صرافی‌ها فقط <code>Quantity</code> یا <code>Position Size</code> را وارد کنید؛ اگر حد ضرر بخورد دقیقاً به اندازه <code>Max Loss</code> کم می‌شود.</div>
          </div>

          <div id="tlPosOut"></div>
        </div>
      </div>
    </div>

    <!-- ============================================================
         TOOL 2: PnL, ROE% & Liquidation Calculator
    ============================================================ -->
    <div class="tl-panel" id="tlPanel-pnl">
      <div class="tl-box">
        <div class="tl-2col" style="align-items:start">
          <div>
            <h3 style="margin-bottom:4px">محاسبه‌گر سود و زیان (<span class="ltr mono">PnL, ROE% & Liquidation</span>)</h3>
            <p style="font-size:0.82rem;color:var(--text-muted);margin-bottom:12px">دقیقاً مشابه ماشین‌حساب رسمی <span class="ltr mono">Binance / Bybit Futures</span>.</p>

            <div class="tl-side-toggle" id="tlPnlSide">
              <button class="tl-side-btn long active" data-pside="long">LONG</button>
              <button class="tl-side-btn short" data-pside="short">SHORT</button>
            </div>

            <div class="tl-2col" style="gap:10px">
              <div class="field"><div class="tl-field-en"><span>مارجین</span><code>Initial Margin ($)</code></div><input id="tlPnlMargin" type="number" class="input mono" value="200" min="1" /></div>
              <div class="field"><div class="tl-field-en"><span>اهرم</span><code>Leverage</code></div>
                <select id="tlPnlLev" class="input mono">
                  <option value="1">1x (Spot)</option><option value="2">2x</option><option value="5" selected>5x</option>
                  <option value="10">10x</option><option value="20">20x</option><option value="25">25x</option><option value="50">50x</option>
                </select>
              </div>
              <div class="field"><div class="tl-field-en"><span>قیمت ورود</span><code>Entry Price</code></div><input id="tlPnlEntry" type="number" step="any" class="input mono" value="90000" /></div>
              <div class="field"><div class="tl-field-en"><span>قیمت خروج</span><code>Exit Price</code></div><input id="tlPnlExit" type="number" step="any" class="input mono" value="94500" /></div>
              <div class="field"><div class="tl-field-en"><span>کارمزد رفت‌وبرگشت</span><code>Round-Trip Fee %</code></div><input id="tlPnlFee" type="number" step="0.01" class="input mono" value="0.10" /></div>
              <div class="field"><div class="tl-field-en"><span>نوع مارجین</span><code>Margin Mode</code></div>
                <select id="tlPnlMode" class="input mono"><option value="isolated" selected>Isolated</option><option value="cross">Cross</option></select>
              </div>
            </div>
            <div class="tl-hint"><strong>تفاوت Isolated و Cross:</strong> در <code>Isolated</code> فقط همان مارجین معامله در خطر است؛ در <code>Cross</code> کل موجودی Futures شما می‌تواند درگیر لیکوییدیشن شود!</div>
          </div>

          <div id="tlPnlOut"></div>
        </div>
      </div>
    </div>

    <!-- ============================================================
         TOOL 3: DCA & Average Entry Calculator
    ============================================================ -->
    <div class="tl-panel" id="tlPanel-dca">
      <div class="tl-box">
        <div class="tl-2col" style="align-items:start">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px">
              <div>
                <h3 style="margin:0">میانگین خرید پله‌ای (<span class="ltr mono">DCA Average Entry</span>)</h3>
                <p style="font-size:0.81rem;color:var(--text-muted)">پله‌های خریدتان را وارد کنید تا قیمت میانگین واقعی را ببینید.</p>
              </div>
              <button class="btn btn-primary btn-sm" id="tlDcaAdd">+ Add Buy</button>
            </div>

            <div class="field" style="margin-bottom:12px">
              <div class="tl-field-en"><span>قیمت فعلی بازار (برای محاسبه سود/زیان)</span><code>Current Market Price</code></div>
              <input id="tlDcaCur" type="number" step="any" class="input mono" value="88000" />
            </div>

            <div id="tlDcaRows"></div>
          </div>

          <div id="tlDcaOut"></div>
        </div>
      </div>
    </div>

    <!-- ============================================================
         TOOL 4: AFN <-> USD <-> USDT & P2P Spread Converter
    ============================================================ -->
    <div class="tl-panel" id="tlPanel-afn">
      <div class="tl-box">
        <div class="tl-2col" style="align-items:start">
          <div>
            <h3 style="margin-bottom:4px">مبدل <span class="ltr mono">AFN / USD / USDT</span> و اسپرد P2P</h3>
            <p style="font-size:0.82rem;color:var(--text-muted);margin-bottom:12px">قبل از معامله در صرافی P2P یا نزد صراف، ببینید دقیقاً چقدر اسپرد می‌پردازید.</p>

            <div class="tl-side-toggle" id="tlAfnDir">
              <button class="tl-side-btn long active" data-adir="afn2usdt">AFN -&gt; USDT</button>
              <button class="tl-side-btn short" data-adir="usdt2afn">USDT -&gt; AFN</button>
            </div>

            <div class="tl-2col" style="gap:10px">
              <div class="field"><div class="tl-field-en"><span>مبلغ</span><code id="tlAfnAmtCode">Amount (AFN)</code></div><input id="tlAfnAmt" type="number" step="any" class="input mono" value="50000" /></div>
              <div class="field"><div class="tl-field-en"><span>نرخ دالر نقدی بازار</span><code>Market USD (AFN)</code></div><input id="tlAfnUsd" type="number" step="any" class="input mono" value="70" /></div>
              <div class="field"><div class="tl-field-en"><span>نرخ P2P (خرید یا فروش)</span><code>P2P Rate (AFN)</code></div><input id="tlAfnP2p" type="number" step="any" class="input mono" value="71.6" /></div>
              <div class="field"><div class="tl-field-en"><span>کارمزد انتقال شبکه</span><code>Network Fee (USDT)</code></div><input id="tlAfnFee" type="number" step="any" class="input mono" value="1.5" /></div>
            </div>
            <div class="tl-hint"><strong>نکته مهم:</strong> همیشه نرخ <code>P2P</code> را با نرخ نقدی بازار مقایسه کنید. اگر قیمت P2P غیرعادی ارزان‌تر از بازار باشد، مراقب تله شخص ثالث باشید!</div>
          </div>

          <div id="tlAfnOut"></div>
        </div>
      </div>
    </div>

    <!-- ============================================================
         TOOL 5: Trading Fee & Funding Rate Calculator
    ============================================================ -->
    <div class="tl-panel" id="tlPanel-fee">
      <div class="tl-box">
        <div class="tl-2col" style="align-items:start">
          <div>
            <h3 style="margin-bottom:4px">کارمزد صرافی و <span class="ltr mono">Funding Rate</span></h3>
            <p style="font-size:0.82rem;color:var(--text-muted);margin-bottom:12px">مقایسه واقعی هزینه <code>Convert</code>، <code>Spot</code> و نگهداری پوزیشن <code>Futures</code>.</p>
            <div class="tl-2col" style="gap:10px">
              <div class="field"><div class="tl-field-en"><span>ارزش کل پوزیشن</span><code>Notional Size ($)</code></div><input id="tlFeeSize" type="number" class="input mono" value="1000" min="1" /></div>
              <div class="field"><div class="tl-field-en"><span>نرخ Funding هر ۸ ساعت</span><code>Funding Rate % (8h)</code></div><input id="tlFeeFund" type="number" step="0.005" class="input mono" value="0.03" /></div>
              <div class="field"><div class="tl-field-en"><span>مدت نگهداری</span><code>Holding Days</code></div><input id="tlFeeDays" type="number" class="input mono" value="7" min="1" /></div>
              <div class="field"><div class="tl-field-en"><span>تعداد معاملات</span><code>Total Trades</code></div><input id="tlFeeTrades" type="number" class="input mono" value="10" min="1" /></div>
            </div>
            <div class="tl-hint"><strong>قانون 8h Funding:</strong> در Futures روزی <strong>۳ بار</strong> (هر ۸ ساعت) Funding تسویه می‌شود. در نرخ‌های مثبت، <code>Long</code> به <code>Short</code> پول پرداخت می‌کند!</div>
          </div>

          <div id="tlFeeOut"></div>
        </div>
      </div>
    </div>

    <!-- ============================================================
         TOOL 6: Compound & Staking Calculator (APR / APY)
    ============================================================ -->
    <div class="tl-panel" id="tlPanel-apr">
      <div class="tl-box">
        <div class="tl-2col" style="align-items:start">
          <div>
            <h3 style="margin-bottom:4px">سود مرکب و استیکینگ (<span class="ltr mono">APR / APY & DCA</span>)</h3>
            <p style="font-size:0.82rem;color:var(--text-muted);margin-bottom:12px">قدرت ترکیب سرمایه اولیه + پس‌انداز ماهانه + سود مرکب را ببینید.</p>
            <div class="tl-2col" style="gap:10px">
              <div class="field"><div class="tl-field-en"><span>سرمایه اولیه</span><code>Initial Capital ($)</code></div><input id="tlAprInit" type="number" class="input mono" value="500" min="0" /></div>
              <div class="field"><div class="tl-field-en"><span>اضافه ماهانه</span><code>Monthly Deposit ($)</code></div><input id="tlAprMon" type="number" class="input mono" value="50" min="0" /></div>
              <div class="field"><div class="tl-field-en"><span>نرخ سالانه</span><code>Annual APR %</code></div><input id="tlAprRate" type="number" step="0.5" class="input mono" value="10" min="0" /></div>
              <div class="field"><div class="tl-field-en"><span>مدت</span><code>Duration (Years)</code></div><input id="tlAprYrs" type="number" class="input mono" value="3" min="1" max="20" /></div>
              <div class="field"><div class="tl-field-en"><span>دوره ترکیب</span><code>Compounding</code></div>
                <select id="tlAprComp" class="input mono">
                  <option value="365">Daily</option>
                  <option value="12" selected>Monthly</option>
                  <option value="1">Yearly</option>
                </select>
              </div>
            </div>
          </div>

          <div id="tlAprOut"></div>
        </div>
      </div>
    </div>

    <!-- ============================================================
         TOOL 7: Market Cap, FDV & Target Price Comparator
    ============================================================ -->
    <div class="tl-panel" id="tlPanel-mcap">
      <div class="tl-box">
        <div class="tl-2col" style="align-items:start">
          <div>
            <h3 style="margin-bottom:4px">مارکت‌کپ، <span class="ltr mono">FDV</span> و مقایسه با غول‌های بازار</h3>
            <p style="font-size:0.82rem;color:var(--text-muted);margin-bottom:12px">ببینید اگر یک ارز به اندازه <code>BTC / ETH / SOL / BNB</code> ارزش بگیرد، قیمت هر واحدش چقدر می‌شود!</p>
            <div class="tl-2col" style="gap:10px">
              <div class="field"><div class="tl-field-en"><span>قیمت فعلی</span><code>Current Price ($)</code></div><input id="tlMcPrice" type="number" step="any" class="input mono" value="0.5" /></div>
              <div class="field"><div class="tl-field-en"><span>عرضه در گردش</span><code>Circulating Supply</code></div><input id="tlMcCirc" type="number" step="any" class="input mono" value="500000000" /></div>
              <div class="field"><div class="tl-field-en"><span>عرضه کل</span><code>Total / Max Supply</code></div><input id="tlMcTotal" type="number" step="any" class="input mono" value="2000000000" /></div>
              <div class="field"><div class="tl-field-en"><span>مقایسه با</span><code>Benchmark</code></div>
                <select id="tlMcBench" class="input mono">
                  <option value="1850000000000">Bitcoin (~$1.85T)</option>
                  <option value="400000000000" selected>Ethereum (~$400B)</option>
                  <option value="95000000000">BNB (~$95B)</option>
                  <option value="90000000000">Solana (~$90B)</option>
                </select>
              </div>
            </div>
          </div>

          <div id="tlMcOut"></div>
        </div>
      </div>
    </div>

    <!-- ============================================================
         TOOL 8: Drawdown Recovery & Scaling-Out TP1-TP4 Planner
    ============================================================ -->
    <div class="tl-panel" id="tlPanel-tp">
      <div class="tl-2col" style="align-items:start">
        <div class="tl-box">
          <h3 style="margin-bottom:6px">جبران ضرر (<span class="ltr mono">Drawdown Recovery</span>)</h3>
          <p style="font-size:0.82rem;color:var(--text-muted);margin-bottom:12px">ببینید برای جبران یک ضرر درصدی دقیقاً به چند درصد سود نیاز دارید.</p>
          <div class="field"><div class="tl-field-en"><span>درصد افت حساب</span><code>Loss / Drawdown %</code></div><input id="tlDdVal" type="number" class="input mono" value="40" min="1" max="98" /></div>
          <div id="tlDdOut" style="margin-top:14px"></div>
        </div>

        <div class="tl-box">
          <h3 style="margin-bottom:6px">برنامه خروج پله‌ای (<span class="ltr mono">Scaling Out TP1–TP4</span>)</h3>
          <p style="font-size:0.82rem;color:var(--text-muted);margin-bottom:12px">سودتان را در ۴ پله ذخیره کنید تا نه زود بفروشید نه به صفر برگردید!</p>
          <div class="tl-2col" style="gap:10px;margin-bottom:10px">
            <div class="field"><div class="tl-field-en"><span>ارزش معامله</span><code>Position ($)</code></div><input id="tlTpSize" type="number" class="input mono" value="1000" /></div>
            <div class="field"><div class="tl-field-en"><span>قیمت ورود</span><code>Entry Price</code></div><input id="tlTpEntry" type="number" step="any" class="input mono" value="90000" /></div>
          </div>
          <div id="tlTpInputs"></div>
          <div id="tlTpOut" style="margin-top:12px"></div>
        </div>
      </div>
    </div>
  `;
  contentPad.appendChild(view);

  /* =====================================================================
     TOOL 1: Position Size & Risk Calculator
  ===================================================================== */
  let posSide = 'long';
  view.querySelectorAll('#tlPosSide button').forEach(b => b.addEventListener('click', () => {
    view.querySelectorAll('#tlPosSide button').forEach(x => x.classList.remove('active'));
    b.classList.add('active'); posSide = b.dataset.side;
    if (posSide === 'long') { document.getElementById('tlPosSl').value = 87000; document.getElementById('tlPosTp').value = 97500; }
    else { document.getElementById('tlPosSl').value = 93000; document.getElementById('tlPosTp').value = 82500; }
    calcPos();
  }));
  function calcPos() {
    const bal = Math.max(1, parseFloat(document.getElementById('tlPosBal').value) || 0);
    const riskPct = Math.max(0.1, parseFloat(document.getElementById('tlPosRisk').value) || 1);
    const entry = Math.max(0.000001, parseFloat(document.getElementById('tlPosEntry').value) || 1);
    const sl = Math.max(0.000001, parseFloat(document.getElementById('tlPosSl').value) || 1);
    const tp = Math.max(0.000001, parseFloat(document.getElementById('tlPosTp').value) || 1);
    const lev = Number(document.getElementById('tlPosLev').value) || 1;
    const out = document.getElementById('tlPosOut');

    const valid = posSide === 'long' ? (sl < entry && tp > entry) : (sl > entry && tp < entry);
    if (!valid) {
      out.innerHTML = `<div class="callout rose" style="margin:0"><svg class="icon" style="color:var(--rose)"><use href="#i-alert"></use></svg><div><h4>ترتیب قیمت‌ها نامعتبر است</h4><p>در <code>${posSide.toUpperCase()}</code> باید ${posSide === 'long' ? 'Stop-Loss پایین‌تر و Take Profit بالاتر از Entry باشد' : 'Stop-Loss بالاتر و Take Profit پایین‌تر از Entry باشد'}.</p></div></div>`;
      return;
    }
    const maxLoss = bal * (riskPct / 100);
    const slDist = Math.abs(entry - sl) / entry;
    const tpDist = Math.abs(tp - entry) / entry;
    const posSize = maxLoss / slDist;
    const qty = posSize / entry;
    const margin = posSize / lev;
    const profit = posSize * tpDist;
    const rr = tpDist / slDist;
    const liq = lev > 1 ? (posSide === 'long' ? entry * (1 - 0.9 / lev) : entry * (1 + 0.9 / lev)) : null;
    const liqBad = liq !== null && (posSide === 'long' ? liq >= sl : liq <= sl);

    out.innerHTML = `
      <div class="tl-2col" style="margin-top:0;gap:10px;margin-bottom:10px">
        <div class="tl-stat"><div class="en">Position Size</div><div class="fa">حجم کل معامله</div><div class="val" style="color:var(--blue)">${fmtMoney(posSize)}</div></div>
        <div class="tl-stat"><div class="en">Max Loss</div><div class="fa">حداکثر ضرر مجاز</div><div class="val" style="color:var(--rose)">-${fmtMoney(maxLoss)}</div></div>
        <div class="tl-stat"><div class="en">Target Profit</div><div class="fa">سود در TP</div><div class="val" style="color:var(--emerald)">+${fmtMoney(profit)}</div></div>
        <div class="tl-stat"><div class="en">Risk : Reward</div><div class="fa">نسبت سود به ریسک</div><div class="val" style="color:${rr >= 2 ? 'var(--emerald)' : 'var(--amber)'}">1 : ${rr.toFixed(2)}</div></div>
      </div>
      <div class="tl-row"><div class="tl-row-lbl"><strong>مقدار ارز</strong><span class="en">Quantity (Coins)</span></div><strong class="mono">${qty.toFixed(5)}</strong></div>
      <div class="tl-row"><div class="tl-row-lbl"><strong>مارجین درگیر</strong><span class="en">Initial Margin (${lev}x)</span></div><strong class="mono" style="color:${margin > bal ? 'var(--rose)' : 'var(--text-primary)'}">${fmtMoney(margin)}${margin > bal ? ' (> Balance!)' : ''}</strong></div>
      ${liq !== null ? `<div class="tl-row" style="border-color:${liqBad ? 'var(--rose)' : 'var(--border)'}"><div class="tl-row-lbl"><strong>نقطه لیکوییدیشن تقریبی</strong><span class="en">Est. Liquidation Price</span></div><strong class="mono" style="color:${liqBad ? 'var(--rose)' : 'var(--text-primary)'}">${fmtMoney(liq)}</strong></div>` : ''}
      ${liqBad ? `<div class="callout rose" style="margin:8px 0 0"><svg class="icon" style="color:var(--rose)"><use href="#i-alert"></use></svg><div><h4>خطر Liquidation!</h4><p>اهرم بیش از حد بالاست — قبل از رسیدن به SL لیکویید می‌شوید!</p></div></div>` : ''}
      <div class="tl-svg-box">
        <svg viewBox="0 0 360 116" fill="none">
          <rect x="10" y="8" width="340" height="28" rx="8" fill="#ecfdf5" stroke="#059669"/><text x="180" y="26" text-anchor="middle" font-family="JetBrains Mono" font-size="11" font-weight="700" fill="#065f46">TP: $${tp.toLocaleString()} (+$${profit.toFixed(1)})</text>
          <rect x="10" y="44" width="340" height="28" rx="8" fill="#eff6ff" stroke="#2563eb"/><text x="180" y="62" text-anchor="middle" font-family="JetBrains Mono" font-size="11" font-weight="700" fill="#1e3a8a">ENTRY (${posSide.toUpperCase()}): $${entry.toLocaleString()}</text>
          <rect x="10" y="80" width="340" height="28" rx="8" fill="#fff1f2" stroke="#e11d48"/><text x="180" y="98" text-anchor="middle" font-family="JetBrains Mono" font-size="11" font-weight="700" fill="#be123c">SL: $${sl.toLocaleString()} (-$${maxLoss.toFixed(1)})</text>
        </svg>
      </div>
    `;
  }
  ['tlPosBal','tlPosRisk','tlPosEntry','tlPosSl','tlPosTp','tlPosLev'].forEach(id => document.getElementById(id).addEventListener('input', calcPos));
  calcPos();

  /* =====================================================================
     TOOL 2: PnL, ROE% & Liquidation Calculator
  ===================================================================== */
  let pnlSide = 'long';
  view.querySelectorAll('#tlPnlSide button').forEach(b => b.addEventListener('click', () => {
    view.querySelectorAll('#tlPnlSide button').forEach(x => x.classList.remove('active'));
    b.classList.add('active'); pnlSide = b.dataset.pside; calcPnl();
  }));
  function calcPnl() {
    const margin = Math.max(1, parseFloat(document.getElementById('tlPnlMargin').value) || 1);
    const lev = Number(document.getElementById('tlPnlLev').value) || 1;
    const entry = Math.max(0.000001, parseFloat(document.getElementById('tlPnlEntry').value) || 1);
    const exit = Math.max(0.000001, parseFloat(document.getElementById('tlPnlExit').value) || 1);
    const feePct = Math.max(0, parseFloat(document.getElementById('tlPnlFee').value) || 0) / 100;
    const mode = document.getElementById('tlPnlMode').value;

    const notional = margin * lev;
    const qty = notional / entry;
    const rawPnl = pnlSide === 'long' ? (exit - entry) * qty : (entry - exit) * qty;
    const feeUsd = notional * feePct;
    const netPnl = rawPnl - feeUsd;
    const roe = (netPnl / margin) * 100;
    const liq = lev > 1 ? (pnlSide === 'long' ? entry * (1 - 0.9 / lev) : entry * (1 + 0.9 / lev)) : 0;
    const be = pnlSide === 'long' ? entry * (1 + feePct) : entry * (1 - feePct);

    document.getElementById('tlPnlOut').innerHTML = `
      <div class="tl-2col" style="margin-top:0;gap:10px;margin-bottom:10px">
        <div class="tl-stat"><div class="en">Net PnL</div><div class="fa">سود/زیان خالص</div><div class="val" style="color:${netPnl >= 0 ? 'var(--emerald)' : 'var(--rose)'}">${netPnl >= 0 ? '+' : ''}${fmtMoney(netPnl)}</div></div>
        <div class="tl-stat"><div class="en">ROE %</div><div class="fa">بازده روی مارجین</div><div class="val" style="color:${roe >= 0 ? 'var(--emerald)' : 'var(--rose)'}">${roe >= 0 ? '+' : ''}${roe.toFixed(2)}%</div></div>
      </div>
      <div class="tl-row"><div class="tl-row-lbl"><strong>ارزش کل پوزیشن</strong><span class="en">Notional Position Size</span></div><strong class="mono">${fmtMoney(notional)}</strong></div>
      <div class="tl-row"><div class="tl-row-lbl"><strong>تعداد ارز</strong><span class="en">Contract Quantity</span></div><strong class="mono">${qty.toFixed(5)}</strong></div>
      <div class="tl-row"><div class="tl-row-lbl"><strong>کارمزد تخمینی</strong><span class="en">Est. Trading Fee</span></div><strong class="mono" style="color:var(--amber)">-${fmtMoney(feeUsd)}</strong></div>
      <div class="tl-row"><div class="tl-row-lbl"><strong>قیمت سر‌به‌سر</strong><span class="en">Break-Even Price</span></div><strong class="mono">${fmtMoney(be)}</strong></div>
      <div class="tl-row"><div class="tl-row-lbl"><strong>لیکوییدیشن (${mode})</strong><span class="en">Est. Liquidation Price</span></div><strong class="mono" style="color:${lev > 1 ? 'var(--rose)' : 'var(--emerald)'}">${lev > 1 ? fmtMoney(liq) : 'None (1x Spot)'}</strong></div>
    `;
  }
  ['tlPnlMargin','tlPnlLev','tlPnlEntry','tlPnlExit','tlPnlFee','tlPnlMode'].forEach(id => document.getElementById(id).addEventListener('input', calcPnl));
  calcPnl();

  /* =====================================================================
     TOOL 3: DCA & Average Entry Calculator
  ===================================================================== */
  let dcaRows = [
    { price: 92000, usd: 200 },
    { price: 86000, usd: 300 },
    { price: 80000, usd: 500 }
  ];
  function renderDca() {
    document.getElementById('tlDcaRows').innerHTML = dcaRows.map((r, i) => `
      <div class="tl-dca-row">
        <div class="field"><div class="tl-field-en"><span>پله ${i + 1}</span><code>Buy Price ($)</code></div><input type="number" step="any" class="input mono" data-dcp="${i}" value="${r.price}" /></div>
        <div class="field"><div class="tl-field-en"><span>مبلغ</span><code>Amount ($)</code></div><input type="number" step="any" class="input mono" data-dcu="${i}" value="${r.usd}" /></div>
        <button class="btn btn-rose btn-sm" data-dcdel="${i}" ${dcaRows.length <= 1 ? 'disabled' : ''}>حذف</button>
      </div>
    `).join('');
    view.querySelectorAll('[data-dcp]').forEach(el => el.addEventListener('input', e => { dcaRows[Number(e.target.dataset.dcp)].price = parseFloat(e.target.value) || 0; calcDcaOut(); }));
    view.querySelectorAll('[data-dcu]').forEach(el => el.addEventListener('input', e => { dcaRows[Number(e.target.dataset.dcu)].usd = parseFloat(e.target.value) || 0; calcDcaOut(); }));
    view.querySelectorAll('[data-dcdel]').forEach(el => el.addEventListener('click', () => { dcaRows.splice(Number(el.dataset.dcdel), 1); renderDca(); }));
    calcDcaOut();
  }
  function calcDcaOut() {
    const cur = parseFloat(document.getElementById('tlDcaCur').value) || 0;
    let totalUsd = 0, totalCoins = 0;
    dcaRows.forEach(r => { if (r.price > 0 && r.usd > 0) { totalUsd += r.usd; totalCoins += r.usd / r.price; } });
    const avg = totalCoins > 0 ? totalUsd / totalCoins : 0;
    const valNow = totalCoins * cur;
    const pnl = valNow - totalUsd;
    const pnlPct = totalUsd > 0 ? (pnl / totalUsd) * 100 : 0;

    document.getElementById('tlDcaOut').innerHTML = `
      <div class="tl-2col" style="margin-top:0;gap:10px;margin-bottom:10px">
        <div class="tl-stat"><div class="en">Average Entry Price</div><div class="fa">میانگین واقعی خرید</div><div class="val" style="color:var(--blue)">${fmtMoney(avg)}</div></div>
        <div class="tl-stat"><div class="en">Total Coins</div><div class="fa">مقدار کل ارز</div><div class="val" style="color:var(--indigo)">${totalCoins.toFixed(5)}</div></div>
        <div class="tl-stat"><div class="en">Total Invested</div><div class="fa">کل سرمایه خرید</div><div class="val">${fmtMoney(totalUsd)}</div></div>
        <div class="tl-stat"><div class="en">Current PnL</div><div class="fa">سود/زیان فعلی</div><div class="val" style="color:${pnl >= 0 ? 'var(--emerald)' : 'var(--rose)'}">${pnl >= 0 ? '+' : ''}${fmtMoney(pnl)} (${pnlPct.toFixed(1)}%)</div></div>
      </div>
      <div class="tl-row"><div class="tl-row-lbl"><strong>ارزش فعلی سبد</strong><span class="en">Current Portfolio Value</span></div><strong class="mono">${fmtMoney(valNow)}</strong></div>
      <div class="tl-row"><div class="tl-row-lbl"><strong>اختلاف تا نقطه سر‌به‌سر</strong><span class="en">To Break-Even</span></div><strong class="mono">${cur > 0 ? (((avg - cur) / cur) * 100).toFixed(2) + '%' : '—'}</strong></div>
    `;
  }
  document.getElementById('tlDcaAdd').addEventListener('click', () => {
    if (dcaRows.length >= 6) return _toast('حداکثر ۶ پله خرید مجاز است');
    const last = dcaRows[dcaRows.length - 1]?.price || 80000;
    dcaRows.push({ price: Math.round(last * 0.94), usd: 250 });
    renderDca();
  });
  document.getElementById('tlDcaCur').addEventListener('input', calcDcaOut);
  renderDca();

  /* =====================================================================
     TOOL 4: AFN <-> USD <-> USDT & P2P Spread Converter
  ===================================================================== */
  let afnDir = 'afn2usdt';
  view.querySelectorAll('#tlAfnDir button').forEach(b => b.addEventListener('click', () => {
    view.querySelectorAll('#tlAfnDir button').forEach(x => x.classList.remove('active'));
    b.classList.add('active'); afnDir = b.dataset.adir;
    document.getElementById('tlAfnAmtCode').textContent = afnDir === 'afn2usdt' ? 'Amount (AFN)' : 'Amount (USDT)';
    document.getElementById('tlAfnAmt').value = afnDir === 'afn2usdt' ? 50000 : 500;
    document.getElementById('tlAfnP2p').value = afnDir === 'afn2usdt' ? 71.6 : 69.2;
    calcAfn();
  }));
  function calcAfn() {
    const amt = Math.max(0, parseFloat(document.getElementById('tlAfnAmt').value) || 0);
    const usd = Math.max(0.1, parseFloat(document.getElementById('tlAfnUsd').value) || 70);
    const p2p = Math.max(0.1, parseFloat(document.getElementById('tlAfnP2p').value) || 71.6);
    const fee = Math.max(0, parseFloat(document.getElementById('tlAfnFee').value) || 0);

    let receivedTxt, fairValTxt, spreadUsd, spreadPct;
    if (afnDir === 'afn2usdt') {
      const grossUsdt = amt / p2p;
      const netUsdt = Math.max(0, grossUsdt - fee);
      const fairUsdt = amt / usd;
      spreadUsd = fairUsdt - netUsdt;
      spreadPct = fairUsdt > 0 ? (spreadUsd / fairUsdt) * 100 : 0;
      receivedTxt = `${netUsdt.toFixed(2)} USDT`;
      fairValTxt = `${fairUsdt.toFixed(2)} USDT`;
    } else {
      const netAfn = Math.max(0, amt - fee) * p2p;
      const fairAfn = amt * usd;
      spreadUsd = (fairAfn - netAfn) / usd;
      spreadPct = fairAfn > 0 ? ((fairAfn - netAfn) / fairAfn) * 100 : 0;
      receivedTxt = `${Math.round(netAfn).toLocaleString('en-US')} AFN`;
      fairValTxt = `${Math.round(fairAfn).toLocaleString('en-US')} AFN`;
    }
    const badge = spreadPct < -1 ? ['chip-rose', 'نرخ مشکوک! احتمال تله شخص ثالث'] : spreadPct <= 3 ? ['chip-emerald', 'نرخ عادلانه و مناسب'] : ['chip-amber', 'اسپرد بالا — گزینه‌های دیگر را مقایسه کنید'];

    document.getElementById('tlAfnOut').innerHTML = `
      <div class="tl-2col" style="margin-top:0;gap:10px;margin-bottom:10px">
        <div class="tl-stat"><div class="en">You Receive (Net)</div><div class="fa">دریافتی خالص شما</div><div class="val" style="color:var(--emerald)">${receivedTxt}</div></div>
        <div class="tl-stat"><div class="en">Fair Market Value</div><div class="fa">ارزش واقعی نقدی</div><div class="val" style="color:var(--blue)">${fairValTxt}</div></div>
      </div>
      <div class="tl-row"><div class="tl-row-lbl"><strong>کل هزینه اسپرد + کارمزد</strong><span class="en">Hidden Spread + Fee Cost</span></div><strong class="mono" style="color:var(--amber)">${spreadUsd.toFixed(2)} USD (${spreadPct.toFixed(2)}%)</strong></div>
      <div style="margin-top:10px"><span class="chip ${badge[0]}" style="padding:7px 14px;font-size:0.83rem">${badge[1]}</span></div>
    `;
  }
  ['tlAfnAmt','tlAfnUsd','tlAfnP2p','tlAfnFee'].forEach(id => document.getElementById(id).addEventListener('input', calcAfn));
  calcAfn();

  /* =====================================================================
     TOOL 5: Fee & 8h Funding Rate Calculator
  ===================================================================== */
  function calcFee() {
    const size = Math.max(1, parseFloat(document.getElementById('tlFeeSize').value) || 1000);
    const fundRate = (parseFloat(document.getElementById('tlFeeFund').value) || 0) / 100;
    const days = Math.max(1, parseInt(document.getElementById('tlFeeDays').value, 10) || 7);
    const trades = Math.max(1, parseInt(document.getElementById('tlFeeTrades').value, 10) || 10);

    const vol = size * trades;
    const convFee = vol * 0.015;
    const spotTaker = vol * 0.001;
    const spotMaker = vol * 0.0006;
    const futTaker = vol * 0.0005;
    const totalFunding = size * fundRate * (days * 3); // 3x per day (every 8h)

    document.getElementById('tlFeeOut').innerHTML = `
      <div class="tl-row" style="border-color:var(--rose-border);background:var(--rose-soft)"><div class="tl-row-lbl"><strong>تله Convert (اسپرد ~۱.۵٪)</strong><span class="en">Instant Convert (${trades} trades)</span></div><strong class="mono text-bad">${fmtMoney(convFee)}</strong></div>
      <div class="tl-row"><div class="tl-row-lbl"><strong>اسپات Market (۰.۱٪)</strong><span class="en">Spot Taker Fee</span></div><strong class="mono">${fmtMoney(spotTaker)}</strong></div>
      <div class="tl-row" style="border-color:var(--emerald-border);background:var(--emerald-soft)"><div class="tl-row-lbl"><strong>اسپات Limit (۰.۰۶٪)</strong><span class="en">Spot Maker Fee (Best!)</span></div><strong class="mono text-good">${fmtMoney(spotMaker)}</strong></div>
      <div class="tl-row"><div class="tl-row-lbl"><strong>فیوچرز Taker (۰.۰۵٪)</strong><span class="en">Futures Taker Fee</span></div><strong class="mono">${fmtMoney(futTaker)}</strong></div>
      <div class="tl-row" style="border-color:var(--amber-border);background:var(--amber-soft)"><div class="tl-row-lbl"><strong>هزینه Funding در ${days} روز</strong><span class="en">${days * 3} settlements (every 8h)</span></div><strong class="mono" style="color:var(--amber)">${totalFunding >= 0 ? '-' : '+'}${fmtMoney(Math.abs(totalFunding))}</strong></div>
    `;
  }
  ['tlFeeSize','tlFeeFund','tlFeeDays','tlFeeTrades'].forEach(id => document.getElementById(id).addEventListener('input', calcFee));
  calcFee();

  /* =====================================================================
     TOOL 6: Compound & Staking Calculator (APR / APY)
  ===================================================================== */
  function calcApr() {
    const init = Math.max(0, parseFloat(document.getElementById('tlAprInit').value) || 0);
    const mon = Math.max(0, parseFloat(document.getElementById('tlAprMon').value) || 0);
    const apr = Math.max(0, parseFloat(document.getElementById('tlAprRate').value) || 0) / 100;
    const yrs = Math.max(1, parseInt(document.getElementById('tlAprYrs').value, 10) || 1);
    const n = Number(document.getElementById('tlAprComp').value) || 12;

    const effApy = (Math.pow(1 + apr / n, n) - 1) * 100;
    const months = yrs * 12;
    const rMon = Math.pow(1 + effApy / 100, 1 / 12) - 1;
    let bal = init;
    for (let m = 0; m < months; m++) bal = (bal + mon) * (1 + rMon);
    const totalDeposit = mon * months;
    const contrib = init + totalDeposit;
    const yieldEarned = bal - contrib;
    const maxV = Math.max(bal, 1);

    document.getElementById('tlAprOut').innerHTML = `
      <div class="tl-2col" style="margin-top:0;gap:10px;margin-bottom:10px">
        <div class="tl-stat"><div class="en">Final Balance</div><div class="fa">موجودی نهایی</div><div class="val" style="color:var(--emerald)">${fmtMoney(bal, 0)}</div></div>
        <div class="tl-stat"><div class="en">Effective APY</div><div class="fa">نرخ مرکب واقعی</div><div class="val" style="color:var(--blue)">${effApy.toFixed(2)}%</div></div>
      </div>
      <div class="tl-row"><div class="tl-row-lbl"><strong>کل آورده خودتان</strong><span class="en">Initial + Monthly Deposits</span></div><strong class="mono">${fmtMoney(contrib, 0)}</strong></div>
      <div class="tl-row"><div class="tl-row-lbl"><strong>کل سود مرکب ساخته‌شده</strong><span class="en">Compound Yield Earned</span></div><strong class="mono text-good">+${fmtMoney(yieldEarned, 0)}</strong></div>
      <div class="tl-svg-box">
        <svg viewBox="0 0 360 56" fill="none">
          <rect x="0" y="10" width="360" height="22" rx="7" fill="var(--bg-muted)"/>
          <rect x="0" y="10" width="${(init / maxV) * 360}" height="22" rx="5" fill="#2563eb"/>
          <rect x="${(init / maxV) * 360}" y="10" width="${(totalDeposit / maxV) * 360}" height="22" fill="#4f46e5"/>
          <rect x="${(contrib / maxV) * 360}" y="10" width="${(yieldEarned / maxV) * 360}" height="22" rx="5" fill="#059669"/>
          <text x="0" y="48" font-family="Vazirmatn" font-size="10.5" fill="#2563eb" font-weight="700">آبی: سرمایه اولیه</text>
          <text x="115" y="48" font-family="Vazirmatn" font-size="10.5" fill="#4f46e5" font-weight="700">بنفش: واریز ماهانه</text>
          <text x="242" y="48" font-family="Vazirmatn" font-size="10.5" fill="#059669" font-weight="700">سبز: سود مرکب</text>
        </svg>
      </div>
    `;
  }
  ['tlAprInit','tlAprMon','tlAprRate','tlAprYrs','tlAprComp'].forEach(id => document.getElementById(id).addEventListener('input', calcApr));
  calcApr();

  /* =====================================================================
     TOOL 7: Market Cap, FDV & Benchmark Comparator
  ===================================================================== */
  function calcMc() {
    const price = Math.max(0.0000001, parseFloat(document.getElementById('tlMcPrice').value) || 0);
    const circ = Math.max(1, parseFloat(document.getElementById('tlMcCirc').value) || 1);
    const total = Math.max(circ, parseFloat(document.getElementById('tlMcTotal').value) || circ);
    const bench = parseFloat(document.getElementById('tlMcBench').value) || 4e11;

    const mc = price * circ;
    const fdv = price * total;
    const floatPct = (circ / total) * 100;
    const targetPrice = bench / circ;
    const mult = bench / mc;

    document.getElementById('tlMcOut').innerHTML = `
      <div class="tl-2col" style="margin-top:0;gap:10px;margin-bottom:10px">
        <div class="tl-stat"><div class="en">Target Price at Benchmark</div><div class="fa">قیمت در ارزش مرجع</div><div class="val" style="color:var(--emerald)">${fmtMoney(targetPrice, targetPrice < 1 ? 4 : 2)}</div></div>
        <div class="tl-stat"><div class="en">Upside Multiple</div><div class="fa">ضریب رشد</div><div class="val" style="color:var(--blue)">${mult.toFixed(1)}x</div></div>
      </div>
      <div class="tl-row"><div class="tl-row-lbl"><strong>مارکت‌کپ فعلی</strong><span class="en">Current Market Cap</span></div><strong class="mono">${fmtShort(mc)}</strong></div>
      <div class="tl-row"><div class="tl-row-lbl"><strong>ارزش کاملاً رقیق‌شده</strong><span class="en">FDV (Fully Diluted)</span></div><strong class="mono" style="color:${floatPct < 30 ? 'var(--rose)' : 'var(--text-primary)'}">${fmtShort(fdv)}</strong></div>
      <div class="tl-row"><div class="tl-row-lbl"><strong>درصد عرضه آزاد</strong><span class="en">Circulating Float %</span></div><strong class="mono" style="color:${floatPct < 30 ? 'var(--rose)' : 'var(--emerald)'}">${floatPct.toFixed(1)}%</strong></div>
      ${floatPct < 30 ? `<div class="callout amber" style="margin:8px 0 0"><svg class="icon" style="color:var(--amber)"><use href="#i-alert"></use></svg><div><h4>Low Float Warning!</h4><p>بیش از ${(100 - floatPct).toFixed(0)}% توکن‌ها هنوز قفل است و آزادسازی‌های آینده فشار فروش می‌سازد.</p></div></div>` : ''}
    `;
  }
  ['tlMcPrice','tlMcCirc','tlMcTotal','tlMcBench'].forEach(id => document.getElementById(id).addEventListener('input', calcMc));
  calcMc();

  /* =====================================================================
     TOOL 8: Drawdown Recovery & Scaling-Out TP1-TP4 Planner
  ===================================================================== */
  function calcDd() {
    const loss = Math.min(98, Math.max(1, parseFloat(document.getElementById('tlDdVal').value) || 40));
    const req = (loss / (100 - loss)) * 100;
    const rem = 1000 * (1 - loss / 100);
    document.getElementById('tlDdOut').innerHTML = `
      <div class="tl-2col" style="margin-top:0;gap:10px">
        <div class="tl-stat"><div class="en">Remaining ($1,000)</div><div class="fa">باقی‌مانده حساب</div><div class="val" style="color:var(--blue)">${fmtMoney(rem, 0)}</div></div>
        <div class="tl-stat"><div class="en">Gain Needed</div><div class="fa">سود لازم برای جبران</div><div class="val" style="color:var(--rose)">+${req.toFixed(1)}%</div></div>
      </div>
      <div class="tl-hint">اگر با <strong>${loss}%</strong> ضرر مواجه شوید، به <strong>${req.toFixed(1)}%</strong> سود نیاز دارید تا فقط به نقطه اول برگردید!</div>
    `;
  }
  document.getElementById('tlDdVal').addEventListener('input', calcDd);
  calcDd();

  const tpTargets = [
    { name: 'TP1', pct: 25, price: 94500 },
    { name: 'TP2', pct: 25, price: 99000 },
    { name: 'TP3', pct: 25, price: 105000 },
    { name: 'TP4', pct: 25, price: 112000 }
  ];
  function renderTpInputs() {
    document.getElementById('tlTpInputs').innerHTML = tpTargets.map((t, i) => `
      <div class="tl-tp-row">
        <strong class="mono" style="color:var(--emerald)">${t.name}</strong>
        <input type="number" class="input mono" style="padding:6px 8px" data-tpp="${i}" value="${t.pct}" title="Sell %" />
        <input type="number" step="any" class="input mono" style="padding:6px 8px" data-tpr="${i}" value="${t.price}" title="Price $" />
        <span style="font-size:0.74rem;color:var(--text-muted)">% / $</span>
      </div>
    `).join('');
    view.querySelectorAll('[data-tpp]').forEach(el => el.addEventListener('input', e => { tpTargets[Number(e.target.dataset.tpp)].pct = parseFloat(e.target.value) || 0; calcTpOut(); }));
    view.querySelectorAll('[data-tpr]').forEach(el => el.addEventListener('input', e => { tpTargets[Number(e.target.dataset.tpr)].price = parseFloat(e.target.value) || 0; calcTpOut(); }));
    calcTpOut();
  }
  function calcTpOut() {
    const size = Math.max(1, parseFloat(document.getElementById('tlTpSize').value) || 1000);
    const entry = Math.max(0.000001, parseFloat(document.getElementById('tlTpEntry').value) || 90000);
    let totalPct = 0, totalProfit = 0;
    tpTargets.forEach(t => {
      totalPct += t.pct;
      const portion = size * (t.pct / 100);
      totalProfit += portion * ((t.price - entry) / entry);
    });
    const avgGainPct = (totalProfit / size) * 100;
    document.getElementById('tlTpOut').innerHTML = `
      <div class="tl-row" style="border-color:var(--emerald-border);background:var(--emerald-soft)"><div class="tl-row-lbl"><strong>کل سود برنامه‌ریزی‌شده</strong><span class="en">Blended Profit (${totalPct}% closed)</span></div><strong class="mono text-good">${totalProfit >= 0 ? '+' : ''}${fmtMoney(totalProfit)} (${avgGainPct.toFixed(1)}%)</strong></div>
    `;
  }
  ['tlTpSize','tlTpEntry'].forEach(id => document.getElementById(id).addEventListener('input', calcTpOut));
  renderTpInputs();

  /* =====================================================================
     Tab Switch & Hook into Dashboard Hub Card + Sidebar
  ===================================================================== */
  view.querySelectorAll('[data-tl]').forEach(btn => btn.addEventListener('click', () => {
    view.querySelectorAll('[data-tl]').forEach(x => x.classList.remove('active'));
    btn.classList.add('active');
    view.querySelectorAll('.tl-panel').forEach(p => p.classList.remove('active'));
    document.getElementById('tlPanel-' + btn.dataset.tl).classList.add('active');
  }));

  function openToolsHub() {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.querySelectorAll('.sidebar .side-item').forEach(b => b.classList.remove('active'));
    view.classList.add('active');
    document.getElementById('navHub-tools')?.classList.add('active');
    const backBtn = document.getElementById('btnBackDashTop');
    if (backBtn) backBtn.style.display = 'inline-flex';
    const bc = document.getElementById('breadcrumbs');
    if (bc) {
      bc.innerHTML = `<button id="tlCrumbHome">داشبورد</button><span>/</span><strong>ماشین‌حساب‌ها و ابزارهای ترید</strong>`;
      document.getElementById('tlCrumbHome').addEventListener('click', () => window.openDashboard());
    }
    if (typeof window.closeSidebar === 'function') window.closeSidebar();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  window.openToolsHub = openToolsHub;

  const hubCard = document.querySelector('[data-hub="tools"]');
  if (hubCard) {
    hubCard.classList.add('live');
    const chip = hubCard.querySelector('.chip');
    if (chip) { chip.className = 'chip chip-emerald'; chip.textContent = '۸ ابزار فعال'; }
    const foot = hubCard.querySelector('.hub-foot');
    if (foot) { foot.style.color = 'var(--emerald)'; foot.querySelector('span').textContent = 'ورود به ماشین‌حساب‌ها'; }
    hubCard.addEventListener('click', e => { e.stopImmediatePropagation(); openToolsHub(); }, true);
  }
  const sideBtn = document.getElementById('navHub-tools');
  if (sideBtn) {
    const chip = sideBtn.querySelector('.chip');
    if (chip) { chip.className = 'chip chip-emerald'; chip.textContent = 'باز'; }
    sideBtn.addEventListener('click', e => { e.stopImmediatePropagation(); openToolsHub(); }, true);
  }
})();