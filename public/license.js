/* =====================================================================
   CryptoPro Academy — Preview-to-Unlock Serial Gate + Celebration FX
   - 50% OFF ($20 -> $10) + Persistent 3-Day Countdown Timer
   - Slow-growing Social Proof badge (visible ONLY to unlicensed visitors)
   - Direct Telegram (@dguyhimselfs recommended) & WhatsApp (+93 782 520 933)
   - Interactive FAQ Tab + VIP Free Future Updates Highlight
   - Fullscreen Unlock Celebration Overlay (animated opening padlock,
     60fps Canvas Confetti burst, subtle Web Audio chime, live module
     unlock progress bar & post-reload full-color welcome sweep)
   Zero emojis — crisp inline vector SVG icons only.
===================================================================== */
(function () {
  'use strict';

  // ==================== EDIT YOUR SALES DETAILS HERE ====================
  const SALES_CONFIG = {
    originalPrice: '$20',
    salePrice: '$10',
    discountLabel: '۵۰٪ تخفیف ویژه',
    telegramHandle: '@dguyhimselfs',
    telegramUrl: 'https://t.me/dguyhimselfs',
    whatsappNumber: '+93 782 520 933',
    whatsappUrl: 'https://wa.me/93782520933',
    paymentNote: 'برای استفاده از تخفیف ۵۰ درصدی ($10 به‌جای $20) و دریافت فوری شماره سریال مادام‌العمر، مستقیماً در تلگرام (پیشنهاد شده) یا واتس‌اپ پیام بدهید.'
  };
  // ======================================================================

  const DEV_KEY = 'crypto_v2_device_id';
  const OFFER_END_KEY = 'crypto_v2_offer_end_ts';
  const JUST_UNLOCKED_KEY = 'crypto_v2_just_unlocked';
  const PROOF_FLOOR_KEY = 'crypto_v2_proof_floor';
  const PROOF_ANCHOR_MS = Date.UTC(2026, 11, 29, 0, 0, 0); // Dec 29, 2026
  const PROOF_BASE = 284;

  let deviceId = localStorage.getItem(DEV_KEY);
  if (!deviceId) {
    deviceId = 'dev_' + Math.random().toString(36).slice(2) + '_' + Date.now().toString(36);
    localStorage.setItem(DEV_KEY, deviceId);
  }

  function getOfferEndTs() {
    let end = Number(localStorage.getItem(OFFER_END_KEY) || 0);
    const now = Date.now();
    if (!end || end <= now) {
      end = now + (3 * 24 * 60 * 60 * 1000) - 42000;
      localStorage.setItem(OFFER_END_KEY, String(end));
    }
    return end;
  }

  function getBuyerCount() {
    const hoursElapsed = Math.max(0, (Date.now() - PROOF_ANCHOR_MS) / 3600000);
    // Slow realistic pace: ~1 new buyer every ~3.8 hours (~5-6/day)
    const computed = PROOF_BASE + Math.floor(hoursElapsed / 3.8);
    const savedFloor = Number(localStorage.getItem(PROOF_FLOOR_KEY) || 0);
    const finalVal = Math.max(savedFloor, computed);
    if (finalVal > savedFloor) localStorage.setItem(PROOF_FLOOR_KEY, String(finalVal));
    return finalVal;
  }

  let isLicensed = false;
  let licenseInfo = null;
  let lockTimer = null;

  const _toFa = v => (typeof window.toFa === 'function' ? window.toFa(v) : String(v).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]));
  const _toast = msg => (typeof window.toast === 'function' ? window.toast(msg) : console.log(msg));

  const style = document.createElement('style');
  style.textContent = `
    .lc-banner {
      display: none; align-items: center; justify-content: space-between; gap: 14px; flex-wrap: wrap;
      background: linear-gradient(122deg, #0f172a 0%, #1e3a8a 58%, #065f46 100%);
      color: #fff; border-radius: 16px; padding: 14px 18px; margin-bottom: 14px;
      border: 1px solid rgba(59,130,246,0.4); box-shadow: var(--shadow-sm);
    }
    .lc-banner.show { display: flex; }
    .lc-banner p { font-size: 0.84rem; color: rgba(255,255,255,0.92); margin: 0; }
    .lc-strike { text-decoration: line-through; opacity: 0.65; font-family: var(--font-mono); margin: 0 4px; color: #fda4af; }
    .lc-new-price { font-family: var(--font-mono); font-weight: 900; color: #34d399; font-size: 1.08em; }
    .lc-top-pill {
      display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px;
      border-radius: 999px; font-size: 0.76rem; font-weight: 800; cursor: pointer;
      border: 1px solid var(--rose-border); background: var(--rose-soft); color: var(--rose);
      font-family: inherit; transition: all 0.16s ease;
    }
    .lc-top-pill.active {
      border-color: var(--emerald-border); background: var(--emerald-soft); color: var(--emerald);
    }
    .lc-proof-pill {
      display: none; align-items: center; gap: 6px; padding: 6px 11px;
      border-radius: 999px; font-size: 0.74rem; font-weight: 700; cursor: pointer;
      border: 1px solid var(--emerald-border); background: var(--emerald-soft); color: var(--emerald);
      font-family: inherit; white-space: nowrap; transition: all 0.16s ease;
    }
    .lc-proof-pill.show { display: inline-flex; }
    .lc-proof-pill:hover { filter: brightness(0.96); transform: translateY(-1px); }
    .lc-proof-dot {
      width: 6px; height: 6px; border-radius: 50%; background: var(--emerald);
      animation: liveBlink 2.2s infinite; flex-shrink: 0;
    }
    .lc-banner-proof {
      display: inline-flex; align-items: center; gap: 5px;
      padding: 2px 9px; border-radius: 999px; font-size: 0.72rem; font-weight: 700;
      background: rgba(16,185,129,0.2); border: 1px solid rgba(52,211,153,0.35); color: #a7f3d0;
      margin-right: 6px; white-space: nowrap;
    }
    .lc-lock-badge {
      position: absolute; top: 12px; left: 12px; z-index: 4;
      display: inline-flex; align-items: center; gap: 4px;
      background: rgba(15, 23, 42, 0.8); color: #fff;
      border: 1px solid rgba(255,255,255,0.22); backdrop-filter: blur(4px);
      padding: 3px 9px; border-radius: 999px; font-size: 0.68rem; font-weight: 700;
    }
    .lc-modal-bg {
      display: none; position: fixed; inset: 0; z-index: 220;
      background: rgba(15, 23, 42, 0.7); backdrop-filter: blur(5px);
      padding: 16px; align-items: center; justify-content: center; overflow-y: auto;
    }
    .lc-modal-bg.open { display: flex; }
    .lc-modal {
      background: var(--bg-surface); border: 1px solid var(--border);
      border-radius: 24px; max-width: 575px; width: 100%; padding: 24px;
      box-shadow: var(--shadow-lg); animation: viewFade 0.22s ease;
      max-height: 94vh; overflow-y: auto;
    }
    .lc-offer-strip {
      margin-top: 14px; border-radius: 15px; padding: 13px 15px;
      background: linear-gradient(135deg, rgba(225,29,72,0.1), rgba(245,158,11,0.1));
      border: 1.5px solid var(--rose-border);
      display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap;
    }
    .lc-price-box { display: flex; align-items: center; gap: 9px; }
    .lc-old-big { font-family: var(--font-mono); font-size: 1.08rem; font-weight: 800; color: var(--rose); text-decoration: line-through; opacity: 0.85; }
    .lc-new-big { font-family: var(--font-mono); font-size: 1.65rem; font-weight: 900; color: var(--emerald); line-height: 1; }
    .lc-countdown { display: flex; align-items: center; gap: 5px; direction: ltr; }
    .lc-cd-box { background: var(--bg-surface); border: 1px solid var(--border-strong); border-radius: 8px; padding: 4px 7px; text-align: center; min-width: 40px; }
    .lc-cd-num { font-family: var(--font-mono); font-size: 0.86rem; font-weight: 900; color: var(--text-primary); display: block; line-height: 1.1; }
    .lc-cd-lbl { font-size: 0.62rem; color: var(--text-muted); font-weight: 700; display: block; }

    .lc-modal-tabs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5px; background: var(--bg-muted); border: 1px solid var(--border); border-radius: 12px; padding: 4px; margin: 14px 0; }
    .lc-mtab { padding: 8px 6px; border-radius: 9px; border: none; background: transparent; color: var(--text-secondary); font-family: inherit; font-size: 0.78rem; font-weight: 800; cursor: pointer; white-space: nowrap; }
    .lc-mtab.active { background: var(--bg-surface); color: var(--blue); box-shadow: var(--shadow-xs); }

    @keyframes lcShake {
      0%, 100% { transform: translateX(0); }
      20%, 60% { transform: translateX(-7px); }
      40%, 80% { transform: translateX(7px); }
    }
    .lc-shake { animation: lcShake 0.38s ease; }

    @keyframes lcSpin { to { transform: rotate(360deg); } }
    .lc-spinner {
      width: 16px; height: 16px; border: 2.5px solid rgba(255,255,255,0.35);
      border-top-color: #fff; border-radius: 50%; animation: lcSpin 0.7s linear infinite; display: inline-block;
    }

    .lc-serial-input {
      width: 100%; padding: 13px 14px; border-radius: 12px;
      border: 1.5px solid var(--border-strong); background: var(--bg-subtle);
      color: var(--text-primary); font-family: var(--font-mono); font-size: 1rem;
      font-weight: 700; letter-spacing: 0.08em; text-align: center; text-transform: uppercase;
      direction: ltr; outline: none; transition: border-color 0.16s ease;
    }
    .lc-serial-input:focus { border-color: var(--blue); box-shadow: 0 0 0 3px var(--blue-soft); }
    .lc-err { margin-top: 9px; padding: 9px 12px; border-radius: 10px; background: var(--rose-soft); border: 1px solid var(--rose-border); color: var(--rose); font-size: 0.82rem; font-weight: 700; display: none; }
    .lc-err.show { display: block; }
    .lc-vip-box { background: var(--emerald-soft); border: 1px solid var(--emerald-border); border-radius: 13px; padding: 12px 14px; margin-bottom: 12px; display: flex; gap: 10px; align-items: flex-start; }
    .lc-vip-box strong { font-size: 0.84rem; color: var(--emerald); display: block; margin-bottom: 2px; }
    .lc-vip-box p { font-size: 0.79rem; color: var(--text-secondary); margin: 0; line-height: 1.6; }
    .lc-contact-card { display: flex; justify-content: space-between; align-items: center; gap: 10px; padding: 12px 14px; border-radius: 13px; background: var(--bg-subtle); border: 1px solid var(--border); margin-bottom: 9px; }
    .lc-contact-card.recommended { background: var(--blue-soft); border: 1.5px solid var(--blue); }
    .lc-contact-val { font-family: var(--font-mono); font-size: 0.83rem; font-weight: 700; direction: ltr; text-align: right; color: var(--text-primary); margin-top: 2px; }
    .lc-perks { display: grid; grid-template-columns: 1fr 1fr; gap: 7px; margin: 12px 0; font-size: 0.77rem; color: var(--text-secondary); }
    .lc-perks div { display: flex; align-items: center; gap: 6px; }
    .lc-buy-steps { margin-top: 10px; padding: 11px 14px; border-radius: 12px; background: var(--bg-subtle); border: 1px solid var(--border); font-size: 0.79rem; color: var(--text-secondary); line-height: 1.85; }
    .lc-faq-item { background: var(--bg-subtle); border: 1px solid var(--border); border-radius: 12px; margin-bottom: 8px; overflow: hidden; }
    .lc-faq-btn { width: 100%; background: transparent; border: none; padding: 12px 14px; display: flex; justify-content: space-between; align-items: center; gap: 10px; font-family: inherit; font-size: 0.83rem; font-weight: 800; color: var(--text-primary); text-align: right; cursor: pointer; }
    .lc-faq-body { display: none; padding: 0 14px 12px; font-size: 0.8rem; color: var(--text-secondary); line-height: 1.72; }
    .lc-faq-item.open { border-color: var(--blue-border); background: var(--blue-soft); }
    .lc-faq-item.open .lc-faq-body { display: block; }

    /* ==================== FULLSCREEN CELEBRATION OVERLAY ==================== */
    .lc-cel-overlay {
      position: fixed; inset: 0; z-index: 320;
      background: radial-gradient(circle at center, rgba(6, 78, 59, 0.94) 0%, rgba(9, 13, 24, 0.97) 68%);
      backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
      display: none; align-items: center; justify-content: center; padding: 20px;
      color: #fff;
    }
    .lc-cel-overlay.open { display: flex; animation: lcFadeIn 0.3s ease; }
    @keyframes lcFadeIn { from { opacity: 0; } to { opacity: 1; } }

    .lc-confetti-canvas {
      position: fixed; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 321;
    }
    .lc-cel-card {
      position: relative; z-index: 322; max-width: 500px; width: 100%;
      background: rgba(15, 23, 42, 0.82); border: 1.5px solid rgba(52, 211, 153, 0.48);
      border-radius: 28px; padding: 34px 28px; text-align: center;
      box-shadow: 0 30px 90px -15px rgba(16, 185, 129, 0.45);
      animation: lcCardPop 0.55s cubic-bezier(0.17, 0.89, 0.32, 1.28);
    }
    @keyframes lcCardPop {
      from { opacity: 0; transform: scale(0.82) translateY(24px); }
      to { opacity: 1; transform: scale(1) translateY(0); }
    }
    .lc-lock-stage { position: relative; width: 112px; height: 112px; margin: 0 auto 18px; display: grid; place-items: center; }
    .lc-ring { position: absolute; inset: 0; border-radius: 50%; border: 2px solid rgba(52, 211, 153, 0.65); animation: lcRipple 2.1s ease-out infinite; }
    .lc-ring.r2 { animation-delay: 0.7s; }
    @keyframes lcRipple {
      0% { transform: scale(0.75); opacity: 0.9; }
      100% { transform: scale(1.65); opacity: 0; }
    }
    .lc-lock-circle {
      width: 92px; height: 92px; border-radius: 50%;
      background: linear-gradient(135deg, #059669, #10b981 60%, #34d399);
      display: grid; place-items: center; position: relative; z-index: 2;
      box-shadow: 0 12px 34px rgba(16, 185, 129, 0.55);
    }
    .lc-shackle { transform-origin: 40px 28px; animation: lcUnlockShackle 0.85s 0.18s cubic-bezier(0.22, 1.4, 0.36, 1) forwards; }
    @keyframes lcUnlockShackle {
      0% { transform: translateY(0) rotate(0deg); }
      45% { transform: translateY(-6px) rotate(0deg); }
      100% { transform: translateY(-6px) rotate(24deg); }
    }
    .lc-check-draw { stroke-dasharray: 40; stroke-dashoffset: 40; animation: lcDrawCheck 0.5s 0.55s ease forwards; }
    @keyframes lcDrawCheck { to { stroke-dashoffset: 0; } }

    .lc-cel-title {
      font-size: clamp(1.38rem, 3.2vw, 1.75rem); font-weight: 900; line-height: 1.35;
      background: linear-gradient(120deg, #ffffff 0%, #a7f3d0 55%, #fde68a 100%);
      -webkit-background-clip: text; background-clip: text; color: transparent;
      margin-bottom: 8px;
    }
    .lc-cel-sub { font-size: 0.9rem; color: #cbd5e1; line-height: 1.7; margin-bottom: 16px; }
    .lc-cel-key {
      display: inline-flex; align-items: center; gap: 8px; padding: 7px 15px;
      border-radius: 999px; background: rgba(16, 185, 129, 0.16);
      border: 1px solid rgba(52, 211, 153, 0.4);
      font-family: var(--font-mono); font-size: 0.82rem; font-weight: 800; color: #6ee7b7;
      margin-bottom: 18px; direction: ltr;
    }
    .lc-cel-prog-track { width: 100%; height: 9px; border-radius: 99px; background: rgba(255,255,255,0.12); overflow: hidden; margin-bottom: 9px; }
    .lc-cel-prog-fill { height: 100%; width: 0%; border-radius: 99px; background: linear-gradient(90deg, #38bdf8, #10b981, #fbbf24); transition: width 0.35s ease; }
    .lc-cel-status { font-size: 0.8rem; color: #94a3b8; min-height: 22px; margin-bottom: 16px; }
    .lc-enter-btn {
      display: inline-flex; align-items: center; justify-content: center; gap: 8px;
      padding: 12px 24px; border-radius: 12px; border: none;
      background: linear-gradient(135deg, #10b981, #059669); color: #fff;
      font-family: inherit; font-size: 0.92rem; font-weight: 800; cursor: pointer;
      box-shadow: 0 10px 26px -6px rgba(16, 185, 129, 0.65);
      transition: transform 0.16s ease, filter 0.16s ease;
    }
    .lc-enter-btn:hover { transform: translateY(-2px); filter: brightness(1.06); }

    @keyframes lcTopSweep {
      0% { transform: scaleX(0); opacity: 1; }
      70% { transform: scaleX(1); opacity: 1; }
      100% { transform: scaleX(1); opacity: 0; }
    }
    .lc-top-sweep {
      position: fixed; top: 0; left: 0; right: 0; height: 4px; z-index: 300;
      background: linear-gradient(90deg, #38bdf8, #10b981, #fbbf24);
      transform-origin: right; animation: lcTopSweep 1.8s ease forwards; pointer-events: none;
    }

    @media (max-width: 780px) {
      .lc-proof-pill.show { display: none; }
    }
    @media (max-width: 560px) {
      .lc-perks { grid-template-columns: 1fr; }
      .lc-modal { padding: 18px 15px; }
      .lc-mtab { font-size: 0.73rem; }
      .lc-cel-card { padding: 26px 18px; }
    }
  `;
  document.head.appendChild(style);

  /* =====================================================================
     Subtle Victory Chime + 60fps Canvas Confetti Engine (Zero dependencies)
  ===================================================================== */
  function playUnlockChime() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.value = freq;
        const start = ctx.currentTime + idx * 0.095;
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.exponentialRampToValueAtTime(0.08, start + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.48);
      });
    } catch {}
  }

  function launchConfetti(canvas) {
    const ctx = canvas.getContext('2d');
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    const colors = ['#10b981', '#34d399', '#fbbf24', '#38bdf8', '#6366f1', '#f43f5e', '#ffffff'];
    const pieces = Array.from({ length: 120 }, () => ({
      x: canvas.width / 2 + (Math.random() - 0.5) * 160,
      y: canvas.height * 0.45 + (Math.random() - 0.5) * 40,
      vx: (Math.random() - 0.5) * 15,
      vy: -7 - Math.random() * 11,
      w: 6 + Math.random() * 7,
      h: 4 + Math.random() * 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.28,
      gravity: 0.28 + Math.random() * 0.1
    }));

    let frame = 0;
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach(p => {
        p.vy += p.gravity;
        p.vx *= 0.99;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = Math.max(0, 1 - frame / 190);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      frame++;
      if (frame < 190) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(tick);
  }

  function showCelebrationOverlay(data) {
    modalBg.classList.remove('open');

    const overlay = document.createElement('div');
    overlay.className = 'lc-cel-overlay open';
    overlay.innerHTML = `
      <canvas class="lc-confetti-canvas" id="lcConfetti"></canvas>
      <div class="lc-cel-card">
        <div class="lc-lock-stage">
          <div class="lc-ring"></div>
          <div class="lc-ring r2"></div>
          <div class="lc-lock-circle">
            <svg width="48" height="48" viewBox="0 0 64 64" fill="none">
              <path class="lc-shackle" d="M21 28V20a11 11 0 0 1 22 0v6" stroke="#ffffff" stroke-width="5.2" stroke-linecap="round"/>
              <rect x="14" y="28" width="36" height="26" rx="7" fill="#ffffff"/>
              <path class="lc-check-draw" d="M24 41l5.5 5.5L41 35" stroke="#059669" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
        </div>
        <div class="lc-cel-title">تبریک! پلتفرم کامل باز شد</div>
        <p class="lc-cel-sub">
          ${data.buyer && data.buyer !== 'Demo Test Key' ? `<strong>${data.buyer} عزیز،</strong> ` : ''}
          لایسنس شما با موفقیت تأیید شد. دسترسی مادام‌العمر به تمام بخش‌ها و تمام آپدیت‌های آینده رایگان برای شما فعال است!
        </p>
        <div class="lc-cel-key">
          <svg class="icon icon-sm" style="width:14px;height:14px"><use href="#i-check-circle"></use></svg>
          <span>${data.serial || 'ACTIVE'}</span>
        </div>
        <div class="lc-cel-prog-track"><div class="lc-cel-prog-fill" id="lcCelBar"></div></div>
        <div class="lc-cel-status" id="lcCelStatus">در حال آماده‌سازی حساب کاربری...</div>
        <button class="lc-enter-btn" id="lcEnterNowBtn">
          ورود به پلتفرم کامل
          <svg class="icon icon-sm"><use href="#i-arrow-left"></use></svg>
        </button>
      </div>
    `;
    document.body.appendChild(overlay);

    playUnlockChime();
    launchConfetti(document.getElementById('lcConfetti'));

    const statusSteps = [
      [25, 'در حال باز کردن ۱۰ فصل دوره جامع ۰ تا ۱۰۰...'],
      [55, 'در حال فعال‌سازی مسیر Binance • Bybit • OKX و ۲۵ ویدیو...'],
      [82, 'در حال اتصال سیگنال‌های زنده و شبیه‌ساز $10,000...'],
      [100, 'همه‌چیز آماده است! خوش آمدید به آکادمی کریپتو']
    ];
    let stepIdx = 0;
    const bar = document.getElementById('lcCelBar');
    const txt = document.getElementById('lcCelStatus');

    const goEnter = () => {
      sessionStorage.setItem(JUST_UNLOCKED_KEY, '1');
      window.location.reload();
    };
    document.getElementById('lcEnterNowBtn').addEventListener('click', goEnter);

    const stepTimer = setInterval(() => {
      if (stepIdx < statusSteps.length) {
        const [pct, msg] = statusSteps[stepIdx++];
        bar.style.width = pct + '%';
        txt.textContent = msg;
        if (pct === 100) {
          clearInterval(stepTimer);
          setTimeout(goEnter, 900);
        }
      }
    }, 680);
  }

  /* =====================================================================
     UI Elements (Topbar Pill, Social Proof Pill, Banner, 3-Tab Modal)
  ===================================================================== */
  const topLeft = document.querySelector('.topbar-left');

  const topPill = document.createElement('button');
  topPill.className = 'lc-top-pill';
  topPill.id = 'lcTopPill';
  topPill.innerHTML = `<svg class="icon icon-sm" style="width:14px;height:14px"><use href="#i-lock"></use></svg><span>۵۰٪ تخفیف: <del>$20</del> $10</span>`;
  if (topLeft) topLeft.prepend(topPill);

  const proofPill = document.createElement('button');
  proofPill.className = 'lc-proof-pill';
  proofPill.id = 'lcProofPill';
  proofPill.type = 'button';
  proofPill.title = 'مشاهده جزئیات خرید و تخفیف ۵۰٪';
  if (topLeft) topLeft.prepend(proofPill);

  const dashView = document.getElementById('viewDashboard');
  const banner = document.createElement('div');
  banner.className = 'lc-banner';
  banner.id = 'lcDashBanner';
  banner.innerHTML = `
    <div style="display:flex;align-items:center;gap:11px;flex:1;min-width:260px">
      <svg class="icon" style="color:#fbbf24"><use href="#i-sparkles"></use></svg>
      <p>
        <span class="chip chip-rose" style="margin-left:6px;background:rgba(244,63,94,0.28);color:#fecdd3">${SALES_CONFIG.discountLabel}</span>
        قیمت اصلی <span class="lc-strike">${SALES_CONFIG.originalPrice}</span> <strong>اکنون فقط <span class="lc-new-price">${SALES_CONFIG.salePrice}</span></strong> (همراه با تمام آپدیت‌های آینده رایگان!)
        <span id="lcBannerCd" class="mono" style="font-size:0.78rem;color:#fde68a;margin-right:8px"></span>
        <span id="lcBannerProof" class="lc-banner-proof" style="display:none"></span>
      </p>
    </div>
    <div style="display:flex;gap:8px;flex-wrap:wrap">
      <button class="btn btn-white btn-sm" id="lcBannerBuy">خرید با ۵۰٪ تخفیف (${SALES_CONFIG.salePrice})</button>
      <button class="btn btn-sm" id="lcBannerUnlock" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.3)">ورود سریال</button>
    </div>
  `;
  if (dashView) dashView.prepend(banner);

  function updateProofUI() {
    if (isLicensed) {
      proofPill.classList.remove('show');
      const bp = document.getElementById('lcBannerProof');
      if (bp) bp.style.display = 'none';
      return;
    }
    const countFa = _toFa(getBuyerCount().toLocaleString('en-US'));
    proofPill.innerHTML = `
      <span class="lc-proof-dot"></span>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
        <path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
      <span>بیش از ${countFa} نفر خریداری کردند</span>
    `;
    proofPill.classList.add('show');

    const bp = document.getElementById('lcBannerProof');
    if (bp) {
      bp.style.display = 'inline-flex';
      bp.textContent = `بیش از ${countFa} خریدار`;
    }
  }

  proofPill.addEventListener('click', () => openUnlockModal('buy'));
  setInterval(() => { if (!isLicensed) updateProofUI(); }, 10 * 60 * 1000);

  const FAQS = [
    ['آیا پرداخت ۱۰ دالر یک‌بار است یا ماهانه؟', 'کاملاً یک‌بار پرداخت مادام‌العمر است! هیچ اشتراک ماهانه یا هزینه پنهانی وجود ندارد. با یک‌بار پرداخت ۱۰ دالر، دسترسی همیشگی دارید.'],
    ['آیا فصل‌ها و ابزارهای جدید آینده هم برای من باز می‌شود؟', 'بله! کسانی که همین الان در زمان تخفیف ۵۰٪ ثبت‌نام می‌کنند، تمام بخش‌ها، آپدیت‌ها و ابزارهای جدیدی که در آینده اضافه می‌شوند را ۱۰۰٪ رایگان و بدون پرداخت اضافی دریافت خواهند کرد.'],
    ['چطور از داخل افغانستان یا خارج پرداخت کنم؟', 'کافیست در تلگرام (@dguyhimselfs) یا واتس‌اپ پیام بدهید؛ روش پرداخت راحت و متناسب با محل زندگی شما (نقدی/حواله یا آنلاین) در چند دقیقه هماهنگ می‌شود و سریال فوراً برایتان ارسال می‌گردد.'],
    ['آیا می‌توانم هم در گوشی و هم در لپ‌تاپ استفاده کنم؟', 'بله! هر شماره سریال قابلیت فعال‌سازی همزمان روی ۲ دستگاه شخصی (مثلاً یک گوشی و یک کمپیوتر) را دارد. اگر گوشی خود را عوض کردید هم رایگان برایتان ریست می‌کنیم.'],
    ['من هیچ تجربه‌ای از کریپتو ندارم، آیا یاد می‌گیرم؟', 'صددرصد. دوره دقیقاً از صفر مطلق با زبان ساده دری، تصاویر آموزشی، ۳۲ کندل انیمیشن‌دار و شبیه‌ساز $10,000 بدون ریسک شروع می‌شود تا قدم‌به‌قدم مسلط شوید.'],
    ['چرا ارزش واقعی دوره خیلی بیشتر از ۱۰ دالر است؟', 'فقط آموزش کامل Binance / Bybit / OKX، آرشیو ۲۵ ویدیو، سیگنال‌های زنده، ترمینال مجازی و ۱۰ فصل دوره ۰ تا ۱۰۰ به‌صورت جداگانه ده‌ها دالر ارزش دارند؛ این تخفیف ۵۰٪ موقت برای دسترسی راحت‌تر کاربران افغان در نظر گرفته شده است.']
  ];

  const modalBg = document.createElement('div');
  modalBg.className = 'lc-modal-bg';
  modalBg.id = 'lcModalBg';
  modalBg.innerHTML = `
    <div class="lc-modal">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px">
        <div style="display:flex;align-items:center;gap:11px">
          <div class="brand-logo" style="width:44px;height:44px"><svg class="icon"><use href="#i-key"></use></svg></div>
          <div>
            <h2 style="font-size:1.18rem;font-weight:900;line-height:1.3">دسترسی کامل آکادمی کریپتو</h2>
            <div style="font-size:0.77rem;color:var(--text-muted)" id="lcTargetHint">پیشنهاد محدود با ۵۰٪ تخفیف + آپدیت‌های رایگان همیشگی</div>
          </div>
        </div>
        <button class="icon-btn" id="lcCloseModal" aria-label="بستن"><svg class="icon icon-sm"><use href="#i-x"></use></svg></button>
      </div>

      <div class="lc-offer-strip">
        <div>
          <div style="display:flex;align-items:center;gap:7px;margin-bottom:4px">
            <span class="chip chip-rose" style="font-size:0.69rem">${SALES_CONFIG.discountLabel}</span>
            <span style="font-size:0.73rem;font-weight:700;color:var(--text-secondary)">تا برگشت قیمت به $20:</span>
          </div>
          <div class="lc-price-box">
            <span class="lc-old-big">${SALES_CONFIG.originalPrice}</span>
            <span class="lc-new-big">${SALES_CONFIG.salePrice}</span>
            <span style="font-size:0.75rem;color:var(--emerald);font-weight:800">یک‌بار پرداخت</span>
          </div>
        </div>
        <div class="lc-countdown">
          <div class="lc-cd-box"><span class="lc-cd-num" id="cdD">02</span><span class="lc-cd-lbl">روز</span></div>
          <div class="lc-cd-box"><span class="lc-cd-num" id="cdH">23</span><span class="lc-cd-lbl">ساعت</span></div>
          <div class="lc-cd-box"><span class="lc-cd-num" id="cdM">59</span><span class="lc-cd-lbl">دقیقه</span></div>
          <div class="lc-cd-box"><span class="lc-cd-num" id="cdS">59</span><span class="lc-cd-lbl">ثانیه</span></div>
        </div>
      </div>

      <div class="lc-modal-tabs">
        <button class="lc-mtab active" data-lctab="unlock">دارای سریال هستم</button>
        <button class="lc-mtab" data-lctab="buy">خرید (${SALES_CONFIG.salePrice} به جای ${SALES_CONFIG.originalPrice})</button>
        <button class="lc-mtab" data-lctab="faq">سوالات متداول (FAQ)</button>
      </div>

      <div id="lcPaneUnlock">
        <div class="field">
          <label for="lcSerialInput">شماره سریال خود را وارد کنید</label>
          <input id="lcSerialInput" class="lc-serial-input" placeholder="CPRO-XXXX-XXXX-XXXX" autocomplete="off" />
        </div>
        <div class="lc-err" id="lcErrBox"></div>

        <div class="lc-perks">
          <div><svg class="icon icon-sm" style="color:var(--emerald)"><use href="#i-check-circle"></use></svg>۱۰ فصل دوره ۰ تا ۱۰۰</div>
          <div><svg class="icon icon-sm" style="color:var(--emerald)"><use href="#i-check-circle"></use></svg>صرافی‌ها (۲۷ درس) + ۲۵ ویدیو</div>
          <div><svg class="icon icon-sm" style="color:var(--emerald)"><use href="#i-check-circle"></use></svg>سیگنال زنده + ۳۲ کندل</div>
          <div><svg class="icon icon-sm" style="color:var(--emerald)"><use href="#i-check-circle"></use></svg>همه آپدیت‌های آینده رایگان!</div>
        </div>

        <button class="btn btn-primary" id="lcSubmitBtn" style="width:100%;margin-top:4px">
          <svg class="icon icon-sm"><use href="#i-unlock"></use></svg>
          <span>تأیید سریال و باز کردن کامل پلتفرم</span>
        </button>
        <div style="text-align:center;font-size:0.75rem;color:var(--text-muted);margin-top:10px">
          هنوز سریال ندارید؟ <button id="lcQuickToBuy" style="background:none;border:none;color:var(--blue);font-family:inherit;font-weight:800;cursor:pointer;text-decoration:underline">همین الان با ۵۰٪ تخفیف ($10) تهیه کنید</button>
        </div>
      </div>

      <div id="lcPaneBuy" style="display:none">
        <div class="lc-vip-box">
          <svg class="icon" style="color:var(--emerald);margin-top:2px"><use href="#i-award"></use></svg>
          <div>
            <strong>امتیاز ویژه خریداران فعلی (قفل قیمت $10 + آپدیت مادام‌العمر):</strong>
            <p>با ثبت‌نام در زمان این تخفیف ۵۰٪، نه‌تنها به‌جای $20 فقط $10 می‌پردازید، بلکه <strong>تمام فصل‌ها، ابزارها و ویژگی‌های جدیدی که در آینده اضافه می‌شوند را نیز کاملاً رایگان دریافت می‌کنید!</strong></p>
          </div>
        </div>

        <p style="font-size:0.83rem;color:var(--text-secondary);margin-bottom:10px;line-height:1.7">${SALES_CONFIG.paymentNote}</p>

        <div class="lc-contact-card recommended">
          <div style="flex:1;min-width:0">
            <div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap">
              <strong style="font-size:0.85rem;color:var(--blue)">تلگرام (پاسخ‌گویی سریع‌تر)</strong>
              <span class="chip chip-blue" style="font-size:0.65rem;padding:2px 8px">پیشنهاد شده</span>
            </div>
            <div class="lc-contact-val">${SALES_CONFIG.telegramHandle}</div>
          </div>
          <div style="display:flex;gap:6px;flex-shrink:0">
            <button class="btn btn-secondary btn-sm" data-lccopy="${SALES_CONFIG.telegramHandle}">کاپی</button>
            <a class="btn btn-primary btn-sm" href="${SALES_CONFIG.telegramUrl}" target="_blank" rel="noopener">پیام در تلگرام</a>
          </div>
        </div>

        <div class="lc-contact-card">
          <div style="flex:1;min-width:0">
            <strong style="display:block;font-size:0.84rem">واتس‌اپ</strong>
            <div class="lc-contact-val">${SALES_CONFIG.whatsappNumber}</div>
          </div>
          <div style="display:flex;gap:6px;flex-shrink:0">
            <button class="btn btn-secondary btn-sm" data-lccopy="${SALES_CONFIG.whatsappNumber}">کاپی</button>
            <a class="btn btn-emerald btn-sm" href="${SALES_CONFIG.whatsappUrl}" target="_blank" rel="noopener">پیام در واتس‌اپ</a>
          </div>
        </div>

        <div class="lc-buy-steps">
          <strong>چطور در ۲ دقیقه فعال کنید؟</strong><br/>
          ۱. در تلگرام یا واتس‌اپ پیام بدهید (برای قیمت تخفیف‌خورده <strong style="color:var(--emerald)">$10</strong>).<br/>
          ۲. هماهنگی پرداخت بسیار ساده انجام می‌شود.<br/>
          ۳. کد سریال اختصاصی شما فوری ارسال شده و کل پلتفرم + آپدیت‌های آینده باز می‌شود!
        </div>
      </div>

      <div id="lcPaneFaq" style="display:none">
        ${FAQS.map(([q, a], i) => `
          <div class="lc-faq-item ${i === 0 ? 'open' : ''}">
            <button class="lc-faq-btn"><span>${_toFa(i + 1)}. ${q}</span><svg class="icon icon-sm" style="color:var(--blue)"><use href="#i-chevron-down"></use></svg></button>
            <div class="lc-faq-body">${a}</div>
          </div>
        `).join('')}
        <button class="btn btn-primary btn-sm" id="lcFaqToBuy" style="width:100%;margin-top:6px">دریافت لایسنس با ۵۰٪ تخفیف (${SALES_CONFIG.salePrice})</button>
      </div>
    </div>
  `;
  document.body.appendChild(modalBg);

  function updateCountdown() {
    if (isLicensed) return;
    const diff = Math.max(0, getOfferEndTs() - Date.now());
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    const pad = n => String(n).padStart(2, '0');
    const elD = document.getElementById('cdD');
    if (elD) {
      elD.textContent = pad(d); document.getElementById('cdH').textContent = pad(h);
      document.getElementById('cdM').textContent = pad(m); document.getElementById('cdS').textContent = pad(s);
    }
    const bCd = document.getElementById('lcBannerCd');
    if (bCd) bCd.textContent = `[${pad(d)}d : ${pad(h)}h : ${pad(m)}m : ${pad(s)}s]`;
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  function setModalTab(tab) {
    modalBg.querySelectorAll('[data-lctab]').forEach(b => b.classList.toggle('active', b.dataset.lctab === tab));
    document.getElementById('lcPaneUnlock').style.display = tab === 'unlock' ? 'block' : 'none';
    document.getElementById('lcPaneBuy').style.display = tab === 'buy' ? 'block' : 'none';
    document.getElementById('lcPaneFaq').style.display = tab === 'faq' ? 'block' : 'none';
  }

  function openUnlockModal(tab = 'unlock', targetLabel = '') {
    document.getElementById('lcErrBox').classList.remove('show');
    document.getElementById('lcTargetHint').textContent = targetLabel
      ? `برای باز کردن «${targetLabel}» سریال خود را وارد کنید`
      : 'پیشنهاد محدود ۵۰٪ تخفیف + تمام آپدیت‌های آینده رایگان';
    setModalTab(tab);
    modalBg.classList.add('open');
    if (tab === 'unlock') setTimeout(() => document.getElementById('lcSerialInput').focus(), 120);
  }
  window.openUnlockModal = openUnlockModal;

  modalBg.addEventListener('click', e => { if (e.target === modalBg) modalBg.classList.remove('open'); });
  document.getElementById('lcCloseModal').addEventListener('click', () => modalBg.classList.remove('open'));
  modalBg.querySelectorAll('[data-lctab]').forEach(b => b.addEventListener('click', () => setModalTab(b.dataset.lctab)));
  modalBg.querySelectorAll('.lc-faq-btn').forEach(b => b.addEventListener('click', () => b.closest('.lc-faq-item').classList.toggle('open')));
  document.getElementById('lcQuickToBuy').addEventListener('click', () => setModalTab('buy'));
  document.getElementById('lcFaqToBuy').addEventListener('click', () => setModalTab('buy'));
  modalBg.querySelectorAll('[data-lccopy]').forEach(b => b.addEventListener('click', () => {
    if (navigator.clipboard) navigator.clipboard.writeText(b.dataset.lccopy).catch(() => {});
    _toast('کاپی شد!');
  }));

  topPill.addEventListener('click', () => {
    if (isLicensed) _toast(`لایسنس فعال است: ${licenseInfo?.serial || ''}`);
    else openUnlockModal('buy');
  });
  document.getElementById('lcBannerUnlock').addEventListener('click', () => openUnlockModal('unlock'));
  document.getElementById('lcBannerBuy').addEventListener('click', () => openUnlockModal('buy'));

  const serialInput = document.getElementById('lcSerialInput');
  serialInput.addEventListener('input', () => {
    serialInput.value = serialInput.value.toUpperCase().replace(/[^A-Z0-9-]/g, '');
  });
  serialInput.addEventListener('keydown', e => { if (e.key === 'Enter') verifySerial(); });
  document.getElementById('lcSubmitBtn').addEventListener('click', verifySerial);

  function shakeError(msg) {
    const errBox = document.getElementById('lcErrBox');
    errBox.textContent = msg;
    errBox.classList.add('show');
    serialInput.classList.remove('lc-shake');
    void serialInput.offsetWidth;
    serialInput.classList.add('lc-shake');
  }

  async function verifySerial() {
    const serial = serialInput.value.trim().toUpperCase();
    const errBox = document.getElementById('lcErrBox');
    const btn = document.getElementById('lcSubmitBtn');
    const origHtml = btn.innerHTML;
    errBox.classList.remove('show');
    if (!serial) return shakeError('لطفاً شماره سریال را وارد کنید.');

    btn.disabled = true;
    btn.innerHTML = `<span class="lc-spinner"></span><span>در حال بررسی شماره سریال...</span>`;

    try {
      const r = await fetch('/api/license/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ serial, deviceId })
      });
      const d = await r.json();
      if (!r.ok || !d.valid) {
        btn.disabled = false;
        btn.innerHTML = origHtml;
        return shakeError(d.error || 'شماره سریال نامعتبر است.');
      }
      isLicensed = true;
      licenseInfo = d;
      showCelebrationOverlay(d);
    } catch {
      btn.disabled = false;
      btn.innerHTML = origHtml;
      shakeError('خطا در ارتباط با سرور. مطمئن شوید node index.js در حال اجرا است.');
    }
  }

  // SAFE lock badge updater (no infinite observer loop!)
  function addMissingLockBadges() {
    if (isLicensed) {
      document.querySelectorAll('.lc-lock-badge').forEach(el => el.remove());
      return;
    }
    document.querySelectorAll('.chapter-card, .hub-card, .ex-track-card').forEach(card => {
      if (card.dataset.hub === 'courses') return;
      if (card.querySelector('.lc-lock-badge')) return;
      const b = document.createElement('span');
      b.className = 'lc-lock-badge';
      b.innerHTML = `<svg class="icon" style="width:11px;height:11px"><use href="#i-lock"></use></svg>نیاز به سریال`;
      card.style.position = 'relative';
      card.appendChild(b);
    });
  }

  function applyHeaderState() {
    window.__CRYPTOPRO_UNLOCKED__ = isLicensed;
    banner.classList.toggle('show', !isLicensed);
    if (isLicensed) {
      topPill.classList.add('active');
      topPill.innerHTML = `<svg class="icon icon-sm" style="width:14px;height:14px"><use href="#i-check-circle"></use></svg><span>لایسنس فعال</span>`;
      if (sessionStorage.getItem(JUST_UNLOCKED_KEY) === '1') {
        sessionStorage.removeItem(JUST_UNLOCKED_KEY);
        const sweep = document.createElement('div');
        sweep.className = 'lc-top-sweep';
        document.body.appendChild(sweep);
        setTimeout(() => sweep.remove(), 2000);
        setTimeout(() => _toast('خوش آمدید! دسترسی کامل و مادام‌العمر آکادمی کریپتو برای شما باز شد'), 350);
      }
    } else {
      topPill.classList.remove('active');
      topPill.innerHTML = `<svg class="icon icon-sm" style="width:14px;height:14px"><use href="#i-lock"></use></svg><span>۵۰٪ تخفیف: <del style="opacity:0.7">$20</del> $10</span>`;
    }
    addMissingLockBadges();
    updateProofUI();
  }

  function watchGridsSafely() {
    const grids = [document.getElementById('chaptersGrid'), document.getElementById('platformHubsGrid')].filter(Boolean);
    if (!grids.length) return;
    const mo = new MutationObserver(() => {
      if (isLicensed) { mo.disconnect(); return; }
      clearTimeout(lockTimer);
      lockTimer = setTimeout(() => {
        mo.disconnect();
        addMissingLockBadges();
        grids.forEach(g => mo.observe(g, { childList: true }));
      }, 60);
    });
    grids.forEach(g => mo.observe(g, { childList: true }));
  }

  window.addEventListener('click', (e) => {
    if (isLicensed) return;
    const t = e.target;
    if (!t || !t.closest) return;
    if (t.closest('#lcModalBg') || t.closest('#lcTopPill') || t.closest('#lcProofPill') || t.closest('#lcDashBanner') || t.closest('#themeToggle') || t.closest('#menuToggle') || t.closest('#sidebarClose')) return;

    const lockedTarget = t.closest('[data-open-ch], [data-side-ch], [data-hub], [data-hub-side], [data-ex-open], #vdDashBanner, #sgDashBanner, #inDashBanner, [data-slesson], #heroStartBtn, #navChapter1');
    if (!lockedTarget) return;
    if (lockedTarget.dataset && lockedTarget.dataset.hub === 'courses') return;

    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();

    const titleEl = lockedTarget.querySelector('h3, .side-item-text');
    const label = titleEl ? titleEl.textContent.trim() : '';
    openUnlockModal('unlock', label);
  }, true);

  fetch('/api/license/status')
    .then(r => r.json())
    .then(d => {
      isLicensed = Boolean(d && d.valid);
      licenseInfo = d;
      applyHeaderState();
      if (!isLicensed) watchGridsSafely();
    })
    .catch(() => {
      isLicensed = false;
      applyHeaderState();
      watchGridsSafely();
    });
})();
