/* =====================================================================
   CryptoPro Academy — Scam Detector & Security Center (scam.js)
   5 Complete, Functional Tools:
   1. Live Token & Contract Honeypot Scanner (GoPlus + DexScreener APIs)
   2. Address Network Detector + Character-by-Character Poisoning Diff
   3. Suspicious Message & Phishing Link Analyzer (Dari + English NLP)
   4. Official Domain & Anti-Typosquatting Verifier (30+ official domains)
   5. 12 Common Regional Crypto Scams Encyclopedia
   Auto-mounts Section 6 on Dashboard + Sidebar link + respects cp-locked.
   Zero emojis — crisp inline vector SVG icons only.
===================================================================== */
(function () {
  'use strict';

  const _toFa = v => (typeof window.toFa === 'function' ? window.toFa(v) : String(v).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]));
  const _toast = msg => (typeof window.toast === 'function' ? window.toast(msg) : console.log(msg));

  const style = document.createElement('style');
  style.textContent = `
    .sc-dash-sec { margin-top: 34px; }
    .sc-banner {
      background: linear-gradient(125deg, #090d16 0%, #3b0718 52%, #9f1239 100%);
      border-radius: 24px; padding: 30px 32px; color: #fff;
      display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 28px; align-items: center;
      cursor: pointer; box-shadow: 0 22px 50px -18px rgba(159, 18, 57, 0.5);
      position: relative; overflow: hidden;
      border: 1px solid rgba(251, 113, 133, 0.35);
      transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.24s ease, border-color 0.24s ease;
    }
    .sc-banner:hover { transform: translateY(-4px); border-color: rgba(251, 113, 133, 0.7); box-shadow: 0 28px 60px -16px rgba(225, 29, 72, 0.35); }
    .sc-banner-bg {
      position: absolute; inset: 0; width: 100%; height: 100%;
      object-fit: cover; opacity: 0.26; pointer-events: none; z-index: 0;
      transition: transform 0.6s ease, opacity 0.3s ease;
    }
    .sc-banner:hover .sc-banner-bg { transform: scale(1.04); opacity: 0.35; }
    .sc-banner-scrim {
      position: absolute; inset: 0; z-index: 1; pointer-events: none;
      background: linear-gradient(270deg, rgba(9, 13, 22, 0.94) 0%, rgba(30, 12, 24, 0.84) 55%, rgba(136, 19, 55, 0.55) 100%);
    }
    .sc-banner-content, .sc-banner-visual { position: relative; z-index: 2; }
    .sc-banner h3 { font-size: clamp(1.28rem, 2.2vw, 1.56rem); font-weight: 900; line-height: 1.38; margin: 10px 0 8px; }
    .sc-banner p { font-size: 0.9rem; color: rgba(241, 245, 249, 0.88); line-height: 1.82; margin-bottom: 14px; max-width: 560px; }
    .sc-pills { display: flex; flex-wrap: wrap; gap: 7px; margin-bottom: 18px; }
    .sc-pill {
      padding: 4px 10px; border-radius: 999px; font-size: 0.72rem; font-weight: 700;
      background: rgba(255,255,255,0.09); border: 1px solid rgba(255,255,255,0.18);
      color: #ffe4e6; white-space: nowrap;
    }
    .sc-shield-card {
      background: rgba(9, 13, 22, 0.78); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
      border: 1px solid rgba(251, 113, 133, 0.28); border-radius: 18px; overflow: hidden;
      box-shadow: 0 18px 40px -14px rgba(0,0,0,0.65); direction: ltr;
    }
    .sc-shield-head {
      display: flex; justify-content: space-between; align-items: center;
      padding: 9px 14px; border-bottom: 1px solid rgba(148,163,184,0.16);
      font-family: var(--font-mono); font-size: 0.67rem; font-weight: 800; color: #fda4af;
    }
    .sc-shield-rows { padding: 11px 13px; display: flex; flex-direction: column; gap: 7px; font-family: var(--font-mono); }
    .sc-shield-row {
      display: flex; justify-content: space-between; align-items: center; gap: 8px;
      padding: 8px 11px; border-radius: 10px; background: rgba(255,255,255,0.045);
      border: 1px solid rgba(148,163,184,0.13); font-size: 0.73rem; color: #f8fafc;
    }
    .sc-tag-bad { padding: 2px 7px; border-radius: 6px; font-size: 0.64rem; font-weight: 800; background: rgba(244,63,94,0.25); color: #fda4af; }
    .sc-tag-ok  { padding: 2px 7px; border-radius: 6px; font-size: 0.64rem; font-weight: 800; background: rgba(16,185,129,0.22); color: #6ee7b7; }
    body.cp-locked .sc-banner { filter: grayscale(0.95) saturate(0.2); opacity: 0.78; box-shadow: none; }
    body.cp-locked .sc-banner:hover { filter: grayscale(0.15) saturate(0.95); opacity: 0.98; box-shadow: var(--shadow-md); }

    /* Workspace */
    .sc-hero {
      background: linear-gradient(125deg, #0f172a 0%, #881337 56%, #1e3a8a 100%);
      border-radius: var(--radius-xl); padding: 26px 30px; color: #fff;
      display: flex; align-items: center; justify-content: space-between; gap: 18px; flex-wrap: wrap;
      margin-bottom: 18px; box-shadow: var(--shadow-md);
    }
    .sc-hero h1 { font-size: clamp(1.36rem, 2.4vw, 1.9rem); font-weight: 900; margin: 8px 0 6px; }
    .sc-hero p { color: rgba(255,255,255,0.88); font-size: 0.91rem; max-width: 660px; }

    .sc-tabs { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 6px; margin-bottom: 16px; }
    .sc-tab {
      display: inline-flex; align-items: center; gap: 7px; white-space: nowrap;
      padding: 10px 15px; border-radius: 12px; border: 1px solid var(--border);
      background: var(--bg-surface); color: var(--text-secondary);
      font-family: inherit; font-size: 0.84rem; font-weight: 800; cursor: pointer;
    }
    .sc-tab.active { background: var(--rose); color: #fff; border-color: var(--rose); box-shadow: 0 6px 16px -6px rgba(225,29,72,0.5); }
    .sc-panel { display: none; }
    .sc-panel.active { display: block; animation: viewFade 0.24s ease; }

    .sc-box { background: var(--bg-surface); border: 1px solid var(--border); border-radius: 18px; padding: 22px; box-shadow: var(--shadow-xs); }
    .sc-2col { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
    .sc-3col { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }

    .sc-ring {
      width: 106px; height: 106px; border-radius: 50%; border: 7px solid var(--border);
      display: grid; place-items: center; margin: 0 auto 10px;
      font-family: var(--font-mono); font-size: 1.55rem; font-weight: 900; background: var(--bg-subtle);
    }
    .sc-flag-row {
      display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 11px;
      border: 1px solid var(--border); background: var(--bg-subtle); font-size: 0.83rem; margin-bottom: 7px;
    }
    .sc-flag-row.bad { background: var(--rose-soft); border-color: var(--rose-border); color: var(--rose); font-weight: 700; }
    .sc-flag-row.ok  { background: var(--emerald-soft); border-color: var(--emerald-border); color: var(--emerald); }

    /* Address Diff Visual */
    .sc-diff-box {
      font-family: var(--font-mono); font-size: 0.84rem; direction: ltr; text-align: left;
      word-break: break-all; padding: 12px 14px; border-radius: 12px;
      background: var(--bg-subtle); border: 1px solid var(--border-strong); line-height: 1.8;
    }
    .sc-ch-ok { color: var(--emerald); }
    .sc-ch-bad { background: var(--rose); color: #fff; padding: 0 2px; border-radius: 3px; font-weight: 900; }

    /* Scam Encyclopedia Cards */
    .sc-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 14px; }
    .sc-enc-card {
      background: var(--bg-surface); border: 1px solid var(--border); border-radius: 18px;
      padding: 18px; display: flex; flex-direction: column; gap: 8px; box-shadow: var(--shadow-xs);
    }
    .sc-enc-card h4 { font-size: 0.96rem; font-weight: 800; }
    .sc-enc-card p { font-size: 0.82rem; color: var(--text-secondary); line-height: 1.65; }
    .sc-enc-def {
      margin-top: auto; padding: 9px 11px; border-radius: 10px;
      background: var(--emerald-soft); border: 1px solid var(--emerald-border);
      font-size: 0.79rem; color: var(--text-primary);
    }

    @media (max-width: 900px) { .sc-banner, .sc-2col, .sc-3col { grid-template-columns: 1fr; } }
  `;
  document.head.appendChild(style);

  /* =====================================================================
     1. Inject Section 6 Banner on Dashboard + Sidebar Entry
  ===================================================================== */
  const anchor = document.getElementById('inDashSection') || document.getElementById('sgDashSection') || document.getElementById('chaptersSection');
  if (anchor && !document.getElementById('scDashSection')) {
    const sec = document.createElement('div');
    sec.className = 'sc-dash-sec';
    sec.id = 'scDashSection';
    sec.innerHTML = `
      <div class="dash-sec-head">
        <div>
          <h2>بخش ششم: مرکز ضدکلاهبرداری و امنیت زنده (Scam Detector)</h2>
          <p>اسکنر زنده توکن و هانی‌پات (GoPlus + DexScreener)، تشخیص شبکه آدرس، ضدمسموم‌سازی، اسکنر پیام مشکوک و بررسی دامنه!</p>
        </div>
        <span class="chip chip-rose">۵ ابزار حفاظتی زنده</span>
      </div>
      <div class="sc-banner" id="scDashBanner">
        <img class="sc-banner-bg" src="https://images.unsplash.com/photo-1627843240167-b1f9d28f732e?w=1000&q=75&auto=format&fit=crop" alt="" loading="lazy" onerror="this.remove()" />
        <div class="sc-banner-scrim"></div>
        <div class="sc-banner-content">
          <span class="chip" style="background:rgba(244,63,94,0.22);color:#fecdd3;border:1px solid rgba(251,113,133,0.45)">
            <svg class="icon icon-sm"><use href="#i-shield-alert"></use></svg>
            سپر زنده ضدکلاهبرداری و تشخیص هانی‌پات
          </span>
          <h3>قبل از اینکه یک سنت بفرستید یا توکن بخرید، اول اینجا اسکن کنید!</h3>
          <p>
            آدرس قرارداد هر توکن را بدهید تا فوری <strong>تست Honeypot، مالیات خرید/فروش، نقدینگی و ریسک راگ‌پول</strong> را زنده از شبکه بگیرد — به‌علاوه <strong>مقایسه کاراکتر‌به‌کاراکتر آدرس</strong>، <strong>اسکنر پیام تلگرام/لینک</strong> و <strong>بررسی دامنه رسمی</strong>!
          </p>
          <div class="sc-pills">
            <span class="sc-pill">GoPlus + DexScreener زنده</span>
            <span class="sc-pill">تشخیص شبکه آدرس</span>
            <span class="sc-pill">اسکنر پیام و فیشینگ</span>
            <span class="sc-pill">۱۲ تله رایج</span>
          </div>
          <span class="btn btn-white btn-sm">باز کردن مرکز ضدکلاهبرداری<svg class="icon icon-sm"><use href="#i-arrow-left"></use></svg></span>
        </div>
        <div class="sc-banner-visual">
          <div class="sc-shield-card">
            <div class="sc-shield-head"><span>SECURITY SUITE v2</span><span>REAL-TIME AUDIT</span></div>
            <div class="sc-shield-rows">
              <div class="sc-shield-row"><span>Honeypot &amp; Tax Check</span><span class="sc-tag-ok">LIVE API</span></div>
              <div class="sc-shield-row"><span>Address Poisoning Diff</span><span class="sc-tag-bad">CATCH FAKE</span></div>
              <div class="sc-shield-row"><span>Phishing Link &amp; DM Scan</span><span class="sc-tag-bad">0–100 RISK</span></div>
              <div class="sc-shield-row"><span>Official Domain Guard</span><span class="sc-tag-ok">30+ VERIFIED</span></div>
            </div>
          </div>
        </div>
      </div>
    `;
    anchor.parentNode.insertBefore(sec, anchor.nextSibling);
    document.getElementById('scDashBanner').addEventListener('click', () => {
      if (document.body.classList.contains('cp-locked') && typeof window.openUnlockModal === 'function') {
        return window.openUnlockModal('unlock', 'مرکز ضدکلاهبرداری و امنیت زنده');
      }
      openScamHub();
    });
  }

  const sideHubsNav = document.getElementById('sideHubsNav');
  if (sideHubsNav && !document.getElementById('navHub-scam')) {
    const sb = document.createElement('button');
    sb.className = 'side-item';
    sb.id = 'navHub-scam';
    sb.innerHTML = `<span class="side-item-left"><svg class="icon icon-sm"><use href="#i-shield-alert"></use></svg><span class="side-item-text">اسکنر ضدکلاهبرداری</span></span><span class="chip chip-rose" style="font-size:0.62rem;padding:2px 6px">۵ ابزار</span>`;
    sb.addEventListener('click', () => {
      if (document.body.classList.contains('cp-locked') && typeof window.openUnlockModal === 'function') {
        return window.openUnlockModal('unlock', 'مرکز ضدکلاهبرداری و امنیت زنده');
      }
      openScamHub();
    });
    sideHubsNav.appendChild(sb);
  }

  /* =====================================================================
     2. Build Dedicated #viewScamHub Workspace
  ===================================================================== */
  const contentPad = document.querySelector('.content-pad');
  const view = document.createElement('section');
  view.className = 'view';
  view.id = 'viewScamHub';

  view.innerHTML = `
    <div class="sc-hero">
      <div>
        <span class="chip" style="background:rgba(244,63,94,0.22);color:#fecdd3;border:1px solid rgba(251,113,133,0.45)">
          <svg class="icon icon-sm"><use href="#i-shield-alert"></use></svg>
          بخش ششم • سپر محافظتی ۵ در ۱
        </span>
        <h1>مرکز ضدکلاهبرداری و اسکنر زنده امنیت</h1>
        <p>قبل از خرید توکن جدید، کلیک روی لینک ناشناس، پاسخ به پیام تلگرامی یا فرستادن ارز به آدرس جدید، در ۱۰ ثانیه اینجا تست کنید!</p>
      </div>
      <div style="background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.22);border-radius:16px;padding:13px 18px;text-align:center">
        <div style="font-size:0.74rem;opacity:0.85">ابزارهای فعال</div>
        <div class="mono" style="font-size:1.55rem;font-weight:900">5 / 5 LIVE</div>
      </div>
    </div>

    <div class="sc-tabs">
      <button class="sc-tab active" data-sctab="token"><svg class="icon icon-sm"><use href="#i-shield"></use></svg>اسکنر زنده توکن (Honeypot)</button>
      <button class="sc-tab" data-sctab="address"><svg class="icon icon-sm"><use href="#i-key"></use></svg>تشخیص آدرس و ضدمسموم‌سازی</button>
      <button class="sc-tab" data-sctab="message"><svg class="icon icon-sm"><use href="#i-alert"></use></svg>اسکنر پیام و لینک مشکوک</button>
      <button class="sc-tab" data-sctab="domain"><svg class="icon icon-sm"><use href="#i-globe"></use></svg>بررسی دامنه رسمی</button>
      <button class="sc-tab" data-sctab="library"><svg class="icon icon-sm"><use href="#i-book"></use></svg>۱۲ تله رایج کلاهبرداری</button>
    </div>

    <!-- TAB 1: Live Token / Contract Scanner -->
    <div class="sc-panel active" id="scPanel-token">
      <div class="sc-box">
        <h3 style="margin-bottom:4px">اسکنر زنده قرارداد هوشمند توکن (<span class="ltr mono">GoPlus Security + DexScreener</span>)</h3>
        <p style="font-size:0.83rem;color:var(--text-muted);margin-bottom:14px">آدرس قرارداد توکن (<span class="ltr mono">Contract Address</span>) را وارد کنید تا سلامت، مالیات خرید/فروش، هانی‌پات و نقدینگی آن زنده بررسی شود.</p>

        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">
          <select id="scChainSel" class="input mono" style="width:auto;min-width:145px">
            <option value="1" selected>Ethereum (ERC20)</option>
            <option value="56">BNB Chain (BEP20)</option>
            <option value="8453">Base</option>
            <option value="42161">Arbitrum</option>
            <option value="137">Polygon</option>
            <option value="solana">Solana (SPL)</option>
          </select>
          <input id="scTokenAddr" class="input mono" style="flex:1;min-width:240px" placeholder="0x... یا آدرس توکن Solana" />
          <button class="btn btn-primary btn-sm" id="scScanTokenBtn">اسکن زنده توکن</button>
        </div>

        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:16px;align-items:center">
          <span style="font-size:0.75rem;color:var(--text-muted);font-weight:700">تست سریع با آدرس رسمی:</span>
          <button class="btn btn-secondary btn-sm" data-sctok="1:0xdAC17F958D2ee523a2206206994597C13D831ec7">USDT (Ethereum)</button>
          <button class="btn btn-secondary btn-sm" data-sctok="8453:0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913">USDC (Base)</button>
          <button class="btn btn-secondary btn-sm" data-sctok="1:0x6982508145454Ce325dDbE47a25d4ec3d2311933">PEPE (Ethereum)</button>
        </div>

        <div id="scTokenOut"></div>
      </div>
    </div>

    <!-- TAB 2: Address Network Detector & Poisoning Comparator -->
    <div class="sc-panel" id="scPanel-address">
      <div class="sc-2col">
        <div class="sc-box">
          <h3 style="margin-bottom:6px">۱. تشخیص‌دهنده خودکار شبکه آدرس</h3>
          <p style="font-size:0.82rem;color:var(--text-muted);margin-bottom:12px">هر آدرسی که دارید Paste کنید تا فوری ببینید مربوط به کدام شبکه است.</p>
          <div class="field" style="margin-bottom:12px">
            <label for="scAddrDetect">آدرس کیف پول</label>
            <input id="scAddrDetect" class="input mono" placeholder="T..., 0x..., bc1q..., UQ..." />
          </div>
          <div id="scAddrDetectOut"></div>
        </div>

        <div class="sc-box">
          <h3 style="margin-bottom:6px">۲. مقایسه ضدمسموم‌سازی (<span class="ltr mono">Address Diff</span>)</h3>
          <p style="font-size:0.82rem;color:var(--text-muted);margin-bottom:12px">آدرس اصلی دوستتان را با آدرسی که Paste کرده‌اید مقایسه کنید تا اگر ۱ حرف وسط فرق داشت قرمز شود!</p>
          <div class="field" style="margin-bottom:9px">
            <label for="scAddrA">آدرس اصلی و مطمئن</label>
            <input id="scAddrA" class="input mono" value="TQn9Y2khEsLJW1ChVWFMSMeRDow5KcbLSE" />
          </div>
          <div class="field" style="margin-bottom:12px">
            <label for="scAddrB">آدرس کپی‌شده جهت مقایسه</label>
            <input id="scAddrB" class="input mono" value="TQn9Y2khXXXX999999999999Dow5KcbLSE" />
          </div>
          <div id="scAddrDiffOut"></div>
        </div>
      </div>
    </div>

    <!-- TAB 3: Message & Phishing Link Analyzer -->
    <div class="sc-panel" id="scPanel-message">
      <div class="sc-box">
        <div class="sc-2col" style="align-items:start">
          <div>
            <h3 style="margin-bottom:6px">اسکنر هوشمند پیام، ایمیل و لینک مشکوک</h3>
            <p style="font-size:0.82rem;color:var(--text-muted);margin-bottom:10px">متن پیام تلگرام، واتس‌اپ یا لینک پیشنهادی را اینجا Paste کنید (به فارسی، دری یا انگلیسی):</p>
            <textarea id="scMsgInput" class="textarea" style="min-height:135px" placeholder="متن پیام یا لینک مشکوک را اینجا قرار دهید..."></textarea>
            <div style="display:flex;gap:7px;flex-wrap:wrap;margin-top:10px">
              <button class="btn btn-primary btn-sm" id="scScanMsgBtn">بررسی ریسک کلاهبرداری</button>
              <button class="btn btn-secondary btn-sm" data-scsample="seed">نمونه پیام پشتیبانی جعلی</button>
              <button class="btn btn-secondary btn-sm" data-scsample="ponzi">نمونه وعده سود روزانه</button>
              <button class="btn btn-secondary btn-sm" data-scsample="unlock">نمونه واریز برای آزادسازی</button>
            </div>
          </div>
          <div id="scMsgOut" style="background:var(--bg-subtle);border:1px solid var(--border);border-radius:16px;padding:18px;text-align:center"></div>
        </div>
      </div>
    </div>

    <!-- TAB 4: Official Domain & Anti-Typosquatting Check -->
    <div class="sc-panel" id="scPanel-domain">
      <div class="sc-box">
        <h3 style="margin-bottom:6px">بررسی‌کننده دامنه رسمی (<span class="ltr mono">Anti-Phishing Domain Check</span>)</h3>
        <p style="font-size:0.83rem;color:var(--text-muted);margin-bottom:14px">آدرس سایتی که می‌خواهید باز کنید را بنویسید (مثلاً <code>binancc.com</code> یا <code>metamask-sync.vip</code> یا <code>uniswap.org</code>).</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px">
          <input id="scDomainInput" class="input mono" style="max-width:420px" placeholder="https://example.com" />
          <button class="btn btn-primary btn-sm" id="scCheckDomBtn">بررسی اصالت دامنه</button>
        </div>
        <div id="scDomainOut"></div>
      </div>
    </div>

    <!-- TAB 5: 12 Common Scams Encyclopedia -->
    <div class="sc-panel" id="scPanel-library">
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;align-items:center">
        <input id="scLibSearch" class="input" style="max-width:320px" placeholder="جستجو در ۱۲ کلاهبرداری رایج..." />
        <span class="chip chip-rose">۱۲ تله شناخته‌شده در منطقه</span>
      </div>
      <div class="sc-grid" id="scLibGrid"></div>
    </div>
  `;
  contentPad.appendChild(view);

  /* =====================================================================
     TOOL 1: Live Token Scanner (GoPlus + DexScreener)
  ===================================================================== */
  async function scanToken() {
    const chain = document.getElementById('scChainSel').value;
    const addr = document.getElementById('scTokenAddr').value.trim();
    const out = document.getElementById('scTokenOut');
    if (!addr) return _toast('لطفاً آدرس قرارداد توکن را وارد کنید');

    out.innerHTML = '<div style="padding:20px;text-align:center;color:var(--text-muted)">در حال استعلام زنده از GoPlus Security و DexScreener...</div>';
    try {
      const r = await fetch(`/api/scam/token?chain=${encodeURIComponent(chain)}&address=${encodeURIComponent(addr)}`);
      const d = await r.json();
      if (!r.ok || d.error) {
        out.innerHTML = `<div class="callout rose" style="margin:0"><svg class="icon" style="color:var(--rose)"><use href="#i-alert"></use></svg><div><h4>خطا در بررسی</h4><p>${d.error || 'اطلاعات یافت نشد'}</p></div></div>`;
        return;
      }
      const col = d.score >= 80 ? 'var(--emerald)' : d.score >= 50 ? 'var(--amber)' : 'var(--rose)';
      const verdict = d.isHoneypot ? 'تله قطعی Honeypot — نخرید!' : d.score >= 80 ? 'نسبتاً سالم (همچنان DYOR کنید)' : d.score >= 50 ? 'ریسک متوسط / دارای نکات احتیاطی' : 'خطر بالا — دوری کنید!';

      out.innerHTML = `
        <div class="sc-2col" style="margin-top:6px;align-items:start">
          <div style="text-align:center;background:var(--bg-subtle);border:1px solid var(--border);border-radius:16px;padding:18px">
            <div class="sc-ring" style="border-color:${col};color:${col}">${_toFa(d.score)}</div>
            <h4 style="color:${col};margin-bottom:4px">${verdict}</h4>
            <div class="mono" style="font-size:0.85rem;font-weight:800">${d.name} (${d.symbol}) • ${d.chainName}</div>
            ${d.priceUsd !== null ? `<div class="mono" style="font-size:0.8rem;color:var(--text-muted);margin-top:4px">Price: $${d.priceUsd < 0.01 ? d.priceUsd.toFixed(7) : d.priceUsd.toFixed(4)}</div>` : ''}
            <div class="sc-3col" style="margin-top:12px">
              <div style="background:var(--bg-surface);border:1px solid var(--border);border-radius:10px;padding:8px"><div style="font-size:0.68rem;color:var(--text-muted)">Buy / Sell Tax</div><strong class="mono" style="font-size:0.82rem">${d.buyTax.toFixed(1)}% / ${d.sellTax.toFixed(1)}%</strong></div>
              <div style="background:var(--bg-surface);border:1px solid var(--border);border-radius:10px;padding:8px"><div style="font-size:0.68rem;color:var(--text-muted)">Liquidity</div><strong class="mono" style="font-size:0.82rem">$${Math.round(d.liqUsd).toLocaleString()}</strong></div>
              <div style="background:var(--bg-surface);border:1px solid var(--border);border-radius:10px;padding:8px"><div style="font-size:0.68rem;color:var(--text-muted)">24h Vol</div><strong class="mono" style="font-size:0.82rem">$${Math.round(d.vol24h).toLocaleString()}</strong></div>
            </div>
            ${d.dexUrl ? `<a href="${d.dexUrl}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm" style="margin-top:12px">مشاهده چارت در DexScreener</a>` : ''}
          </div>
          <div>
            <h4 style="font-size:0.9rem;font-weight:800;margin-bottom:8px">نتایج بررسی قرارداد هوشمند:</h4>
            ${(d.flags || []).map(f => `
              <div class="sc-flag-row ${f.bad ? 'bad' : 'ok'}">
                <svg class="icon icon-sm"><use href="#${f.bad ? 'i-x-circle' : 'i-check-circle'}"></use></svg>
                <span>${f.text}</span>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } catch {
      out.innerHTML = `<div class="callout rose" style="margin:0"><svg class="icon" style="color:var(--rose)"><use href="#i-alert"></use></svg><div><h4>عدم اتصال به سرور</h4><p>مطمئن شوید کد <code>/api/scam/token</code> در <code>index.js</code> اضافه شده و اینترنت فعال است.</p></div></div>`;
    }
  }
  document.getElementById('scScanTokenBtn').addEventListener('click', scanToken);
  view.querySelectorAll('[data-sctok]').forEach(b => b.addEventListener('click', () => {
    const [ch, ad] = b.dataset.sctok.split(':');
    document.getElementById('scChainSel').value = ch;
    document.getElementById('scTokenAddr').value = ad;
    scanToken();
  }));

  /* =====================================================================
     TOOL 2: Address Network Detector & Poisoning Diff
  ===================================================================== */
  function detectAddress() {
    const a = document.getElementById('scAddrDetect').value.trim();
    const out = document.getElementById('scAddrDetectOut');
    if (!a) { out.innerHTML = '<div style="font-size:0.82rem;color:var(--text-muted)">منتظر وارد کردن آدرس...</div>'; return; }

    let net = 'نامشخص / فرمت نامعتبر', note = 'دقت کنید! آدرس را کامل از کیف پول رسمی کپی کنید و هیچ کاراکتری جا نیندازید.', cls = 'rose';
    if (/^0x[a-fA-F0-9]{40}$/.test(a)) {
      net = 'شبکه‌های EVM (ERC20 / BEP20 / Arbitrum / Base / Polygon)'; cls = 'emerald';
      note = 'همه این شبکه‌ها آدرس 0x مشترک دارند — حتماً بپرسید دقیقاً روی کدام شبکه (مثلاً BEP20 یا ERC20) بفرستید!';
    } else if (/^T[1-9A-HJ-NP-Za-km-z]{33}$/.test(a)) {
      net = 'شبکه ترون — Tron (TRC20)'; cls = 'emerald';
      note = 'برای ارسال USDT روی TRC20 مناسب است (نیاز به TRX برای گس‌فی).';
    } else if (/^(bc1[a-zA-HJ-NP-Z0-9]{25,62}|[13][a-km-zA-HJ-NP-Z1-9]{25,34})$/.test(a)) {
      net = 'شبکه بیت‌کوین — Bitcoin (BTC)'; cls = 'emerald';
      note = 'آدرس رسمی بیت‌کوین (فقط برای ارسال BTC واقعی، نه توکن روی شبکه‌های دیگر!).';
    } else if (/^(UQ|EQ)[A-Za-z0-9_-]{46}$/.test(a)) {
      net = 'شبکه تون — TON Network'; cls = 'amber';
      note = 'توجه: اگر به صرافی واریز می‌کنید حتماً چک کنید آیا نیاز به Memo / Comment دارد یا خیر!';
    } else if (/^r[1-9A-HJ-NP-Za-km-z]{24,34}$/.test(a)) {
      net = 'شبکه ریپل — XRP Ledger'; cls = 'amber';
      note = 'در واریز به صرافی حتماً Destination Tag را وارد کنید!';
    } else if (/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(a)) {
      net = 'احتمالاً Solana (SPL)'; cls = 'blue';
      note = 'آدرس‌های سولانا بین ۳۲ تا ۴۴ کاراکتر Base58 هستند و با 0x شروع نمی‌شوند.';
    }

    out.innerHTML = `<div class="callout ${cls}" style="margin:0"><svg class="icon"><use href="#i-${cls === 'rose' ? 'i-alert' : 'i-check-circle'}"></use></svg><div><h4>${net}</h4><p>${note}</p></div></div>`;
  }
  document.getElementById('scAddrDetect').addEventListener('input', detectAddress);
  detectAddress();

  function diffAddresses() {
    const a = document.getElementById('scAddrA').value.trim();
    const b = document.getElementById('scAddrB').value.trim();
    const out = document.getElementById('scAddrDiffOut');
    if (!a || !b) { out.innerHTML = ''; return; }
    if (a === b) {
      out.innerHTML = `<div class="callout emerald" style="margin:0"><svg class="icon" style="color:var(--emerald)"><use href="#i-check-circle"></use></svg><div><h4>۱۰۰٪ یکسان و امن!</h4><p>هر ${a.length} کاراکتر دقیقاً با هم مطابقت دارند.</p></div></div>`;
      return;
    }
    const maxLen = Math.max(a.length, b.length);
    let htmlB = '', diffs = 0;
    for (let i = 0; i < maxLen; i++) {
      const ca = a[i] || '', cb = b[i] || '';
      if (ca === cb) htmlB += `<span class="sc-ch-ok">${cb}</span>`;
      else { diffs++; htmlB += `<span class="sc-ch-bad">${cb || ' '}</span>`; }
    }
    out.innerHTML = `
      <div class="callout rose" style="margin:0 0 10px"><svg class="icon" style="color:var(--rose)"><use href="#i-shield-alert"></use></svg><div><h4>هشدار! ${diffs} کاراکتر با هم فرق دارند!</h4><p>این احتمالاً حمله <strong>Address Poisoning</strong> یا ویروس کلیپ‌برد است — پول نفرستید!</p></div></div>
      <div class="sc-diff-box">${htmlB}</div>
    `;
  }
  ['scAddrA', 'scAddrB'].forEach(id => document.getElementById(id).addEventListener('input', diffAddresses));
  diffAddresses();

  /* =====================================================================
     TOOL 3: Message & Phishing Link Scam Analyzer (Dari + English)
  ===================================================================== */
  function analyzeMessage() {
    const txt = document.getElementById('scMsgInput').value.trim();
    const out = document.getElementById('scMsgOut');
    if (!txt) {
      out.innerHTML = '<p style="color:var(--text-muted);font-size:0.84rem">متن یا لینک مشکوک را وارد کنید و دکمه «بررسی ریسک» را بزنید.</p>';
      return;
    }
    const low = txt.toLowerCase();
    let risk = 0;
    const hits = [];

    const rules = [
      [/۱۲ کلمه|24 کلمه|۲۴ کلمه|کلید خصوصی|عبارت بازیابی|seed phrase|private key|recovery phrase|secret phrase/i, 60, 'درخواست عبارت بازیابی یا کلید خصوصی! هیچ شرکت/پشتیبانی واقعی حق خواستن آن را ندارد.'],
      [/پشتیبانی|ادمین رسمی|support|helpdesk|wallet sync|synchronize|rectify|validate wallet/i, 25, 'ادعای «پشتیبانی رسمی» یا همگام‌سازی (Sync) کیف پول — شگرد کلاسیک دزدی!'],
      [/دو برابر|تضمینی|سود روزانه|سود ثابت|100% profit|guaranteed|double your|daily profit|2x/i, 38, 'وعده سود ثابت/تضمینی یا دو برابر شدن پول (نشانه قطعی پانزی).'],
      [/آزادسازی|واریز کن|برای برداشت|مالیات|کارمزد باز کردن|unlock withdrawal|pay fee first|deposit to withdraw/i, 42, 'تله «ابتدا مبلغی واریز کنید تا برداشت آزاد شود» (Advance-Fee Scam)!'],
      [/فوراً|فقط تا امشب|تا ۲ ساعت|بلاک می‌شود|مسدود|urgent|suspended|act now|limited time/i, 16, 'ایجاد عجله و ترس کاذب برای جلوگیری از فکر کردن شما.'],
      [/(https?:\/\/[^\s]+)/i, 12, 'وجود لینک داخل پیام — قبل از کلیک دامنه را در تب «بررسی دامنه» تست کنید.'],
      [/\.(xyz|vip|top|click|buzz|icu|gq|tk)\b|claim-|airdrop-|sync-|metamask-|trustwallet-|binance-/i, 42, 'دامنه یا پسوند مشکوک/مشابه برندهای بزرگ (احتمال شدید فیشینگ!).']
    ];
    rules.forEach(([re, pts, msg]) => {
      if (re.test(low)) { risk += pts; hits.push(msg); }
    });

    risk = Math.min(100, risk);
    const col = risk >= 60 ? 'var(--rose)' : risk >= 25 ? 'var(--amber)' : 'var(--emerald)';
    const verdict = risk >= 60 ? 'خطر بحرانی — ۱۰۰٪ کلاهبرداری!' : risk >= 25 ? 'مشکوک — با احتیاط کامل بررسی کنید' : 'علامت واضح کلاهبرداری دیده نشد (همچنان مراقب باشید)';

    out.innerHTML = `
      <div class="sc-ring" style="border-color:${col};color:${col}">${_toFa(risk)}</div>
      <h4 style="color:${col};margin-bottom:8px">${verdict}</h4>
      ${hits.length ? `<div style="text-align:right">${hits.map(h => `<div class="sc-flag-row bad"><svg class="icon icon-sm"><use href="#i-alert"></use></svg><span>${h}</span></div>`).join('')}</div>` : '<p style="font-size:0.82rem;color:var(--text-secondary)">کلمات کلیدی خطرناک دیده نشد؛ اما هرگز بدون تایید مستقل به کسی پول نفرستید یا لینک ناشناس را به کیف پول وصل نکنید.</p>'}
    `;
  }
  const msgSamples = {
    seed: 'سلام دوست عزیز، من از تیم پشتیبانی رسمی Trust Wallet هستم. کیف پول شما در حال مسدود شدن است؛ فوراً ۱۲ کلمه بازیابی خود را وارد لینک زیر کنید تا Sync شود: https://trustwallet-sync.vip',
    ponzi: 'فرصت استثنایی! فقط ۱۰۰ دالر USDT بفرستید و سود روزانه ۵٪ تضمینی دریافت کنید. ظرفیت فقط تا ۲ ساعت دیگر باقی است!',
    unlock: 'تبریک! جایزه ۵۰۰ دالری شما آماده است. برای باز کردن برداشت (Unlock Withdrawal) ابتدا ۵۰ دالر کارمزد واریز کنید.'
  };
  view.querySelectorAll('[data-scsample]').forEach(b => b.addEventListener('click', () => {
    document.getElementById('scMsgInput').value = msgSamples[b.dataset.scsample];
    analyzeMessage();
  }));
  document.getElementById('scScanMsgBtn').addEventListener('click', analyzeMessage);
  analyzeMessage();

  /* =====================================================================
     TOOL 4: Official Domain & Typosquatting Check
  ===================================================================== */
  const OFFICIAL_DOMAINS = [
    'binance.com','bybit.com','okx.com','kucoin.com','coinbase.com','kraken.com',
    'trustwallet.com','metamask.io','rabby.io','phantom.app','trezor.io','ledger.com',
    'mempool.space','etherscan.io','tronscan.org','bscscan.com','arbiscan.io','solscan.io','tonviewer.com',
    'tradingview.com','coingecko.com','coinmarketcap.com','defillama.com','coinglass.com',
    'intel.arkm.com','bubblemaps.io','tokenomist.ai','cryptorank.io','revoke.cash',
    'app.aave.com','app.uniswap.org','jup.ag','dexscreener.com','rugcheck.xyz','pump.fun'
  ];

  function levenshtein(a, b) {
    const dp = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 0; j <= b.length; j++) dp[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
      for (let j = 1; j <= b.length; j++) {
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
    }
    return dp[a.length][b.length];
  }

  function checkDomain() {
    let raw = document.getElementById('scDomainInput').value.trim().toLowerCase();
    const out = document.getElementById('scDomainOut');
    if (!raw) return;
    raw = raw.replace(/^https?:\/\//, '').replace(/^www\./, '').split('/')[0].split('?')[0];

    const exact = OFFICIAL_DOMAINS.find(d => d === raw || raw.endsWith('.' + d));
    if (exact) {
      out.innerHTML = `<div class="callout emerald" style="margin:0"><svg class="icon" style="color:var(--emerald)"><use href="#i-check-circle"></use></svg><div><h4>دامنه رسمی و تأییدشده (<span class="ltr mono">${exact}</span>)</h4><p>این آدرس دقیقاً در لیست دامنه‌های رسمی و معتبر قرار دارد.</p></div></div>`;
      return;
    }

    // Check lookalike / typosquatting
    const closest = OFFICIAL_DOMAINS
      .map(d => ({ d, dist: levenshtein(raw, d), contains: raw.includes(d.split('.')[0]) }))
      .sort((a, b) => a.dist - b.dist)[0];

    if (closest && (closest.dist <= 3 || closest.contains)) {
      out.innerHTML = `<div class="callout rose" style="margin:0"><svg class="icon" style="color:var(--rose)"><use href="#i-shield-alert"></use></svg><div><h4>هشدار شدید فیشینگ / جعل نام!</h4><p>دامنه <code class="ltr mono">${raw}</code> شبیه آدرس رسمی <strong class="ltr mono">${closest.d}</strong> ساخته شده تا شما را فریب دهد — به هیچ وجه کیف پول وصل نکنید!</p></div></div>`;
    } else {
      out.innerHTML = `<div class="callout amber" style="margin:0"><svg class="icon" style="color:var(--amber)"><use href="#i-alert"></use></svg><div><h4>در لیست رسمی شناخته‌شده نیست</h4><p>دامنه <code class="ltr mono">${raw}</code> در فهرست ۳۵ سایت رسمی ما نیست. قبل از اتصال کیف پول، آدرس را از منبع رسمی (مثل CoinGecko یا DeFiLlama) تایید بگیرید.</p></div></div>`;
    }
  }
  document.getElementById('scCheckDomBtn').addEventListener('click', checkDomain);
  document.getElementById('scDomainInput').addEventListener('keydown', e => { if (e.key === 'Enter') checkDomain(); });

  /* =====================================================================
     TOOL 5: 12 Regional Crypto Scams Encyclopedia
  ===================================================================== */
  const SCAMS_LIB = [
    ['۱. پشتیبانی جعلی در تلگرام و واتس‌اپ', 'خودشان را کارمند Trust Wallet، MetaMask یا Binance معرفی کرده و ۱۲ کلمه یا لینک Sync می‌خواهند.', 'هیچ صرافی و کیف پولی پشتیبانی خصوصی در تلگرام ندارد؛ ۱۲ کلمه فقط مال خودتان است.'],
    ['۲. مسموم‌سازی آدرس (Address Poisoning)', 'ارسال تراکنش صفر دلاری با آدرسی که ۴ حرف اول و آخرش مثل آدرس دوستتان است تا از History اشتباه کاپی کنید.', 'همیشه ۴ حرف وسط آدرس را هم چک کنید و از ابزار مقایسه همین بخش استفاده نمایید!'],
    ['۳. کلاهبرداری تتر فلش (USDT-Flash)', 'در معامله حضوری یا P2P یک توکن جعلی به اسم USDT می‌فرستند که قیمت واقعی‌اش صفر است.', 'همیشه در Tronscan / Etherscan آدرس قرارداد رسمی Tether را چک کنید.'],
    ['۴. امضای مخرب (Permit2 / Unlimited Approval)', 'سایت ایردراپ یا NFT جعلی از شما می‌خواهد یک پیام رایگان Sign کنید که اجازه تخلیه کل توکن‌ها را می‌دهد.', 'برای ایردراپ فقط از کیف پول Burner استفاده کنید و مجوزها را در revoke.cash ببندید.'],
    ['۵. کلاهبرداری مثلثی در P2P (پول شخص ثالث)', 'خریدار پول را از حساب دزدی یا حساب فرد دیگری می‌زند؛ قربانی اصلی از شما شکایت می‌کند و حسابتان بلاک می‌شود!', 'هرگز پرداخت از حساب غیرهم‌نام را قبول نکنید و قبل از Release داخل اپ بانک ببینید.'],
    ['۶. اپلیکیشن‌های APK دستکاری‌شده', 'پخش فایل نصب کیف پول یا صرافی در گروه‌های واتس‌اپ/تلگرام که کلمات بازیابی را می‌دزدد.', 'فقط و فقط از Google Play / App Store یا وب‌سایت رسمی دانلود نمایید.'],
    ['۷. کلاهبرداری بازیابی پول (Recovery Scam)', 'بعد از اینکه پولتان سوخت، افرادی در کامنت‌ها می‌گویند «هکر قانونی هستم و پولت را برمی‌گردانم!»', 'هیچ کس نمی‌تواند تراکنش تاییدشده بلاکچین را هک یا برگرداند — این دزدی دوم است!'],
    ['۸. پانزی سود روزانه و Cloud Mining جعلی', 'وعده سود ثابت روزانه ۲٪ تا ۵٪ یا ماینینگ بدون دستگاه؛ با پول نفرات جدید به قدیمی‌ها سود می‌دهند تا ناگهان فرار کنند.', 'در بازار واقعی سود ثابت روزانه وجود ندارد!'],
    ['۹. تله «واریز برای باز کردن برداشت»', 'سایتی نشان می‌دهد $2,000 برنده شده‌اید اما می‌گوید برای برداشت باید اول $100 کارمزد/مالیات بریزید!', 'هر پلتفرم واقعی کارمزد را از خود موجودی کم می‌کند، نه با واریز پول جدید!'],
    ['۱۰. ویروس کلیپ‌برد (Clipboard Hijacker)', 'بدافزاری در ویندوز/اندروید کرک‌شده که هنگام Paste کردن آدرس، آن را در لحظه با آدرس هکر عوض می‌کند.', 'همیشه بعد از Paste و قبل از Send، آدرس را با چشم تطبیق دهید.'],
    ['۱۱. لینک فیشینگ روز Claim ایردراپ', 'خرید تبلیغ Google Ads یا اکانت‌های جعلی X در روز توزیع ایردراپ با لینک خالی‌کننده کیف پول.', 'لینک Claim را فقط از داکیومنت رسمی پروژه یا DeFiLlama باز کنید.'],
    ['۱۲. Pig Butchering (دوستی آنلاین + صرافی جعلی)', 'آشنایی عاطفی یا دوستانه در اینستاگرام/واتس‌اپ که بعد از هفته‌ها شما را تشویق به سرمایه‌گذاری در یک صرافی تقلبی می‌کند.', 'هیچ‌گاه روی صرافی‌های بی‌نامی که در CoinGecko نیستند پول نگذارید!']
  ];

  function renderLib(q = '') {
    const low = q.trim().toLowerCase();
    const list = SCAMS_LIB.filter(([t, h, s]) => !low || t.toLowerCase().includes(low) || h.toLowerCase().includes(low) || s.toLowerCase().includes(low));
    document.getElementById('scLibGrid').innerHTML = list.map(([t, how, safe]) => `
      <div class="sc-enc-card">
        <span class="chip chip-rose" style="width:fit-content">تله شناخته‌شده</span>
        <h4>${t}</h4>
        <p>${how}</p>
        <div class="sc-enc-def"><strong>راه نجات:</strong> ${safe}</div>
      </div>
    `).join('');
  }
  document.getElementById('scLibSearch').addEventListener('input', e => renderLib(e.target.value));
  renderLib();

  /* =====================================================================
     Tabs & Open Hub
  ===================================================================== */
  view.querySelectorAll('[data-sctab]').forEach(b => b.addEventListener('click', () => {
    view.querySelectorAll('[data-sctab]').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    view.querySelectorAll('.sc-panel').forEach(p => p.classList.remove('active'));
    document.getElementById('scPanel-' + b.dataset.sctab).classList.add('active');
  }));

  function openScamHub() {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.querySelectorAll('.sidebar .side-item').forEach(b => b.classList.remove('active'));
    view.classList.add('active');
    document.getElementById('navHub-scam')?.classList.add('active');
    const backBtn = document.getElementById('btnBackDashTop');
    if (backBtn) backBtn.style.display = 'inline-flex';
    const bc = document.getElementById('breadcrumbs');
    if (bc) {
      bc.innerHTML = `<button id="scCrumbHome">داشبورد</button><span>/</span><strong>مرکز ضدکلاهبرداری و امنیت زنده</strong>`;
      document.getElementById('scCrumbHome').addEventListener('click', () => window.openDashboard());
    }
    if (typeof window.closeSidebar === 'function') window.closeSidebar();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  window.openScamHub = openScamHub;
})();