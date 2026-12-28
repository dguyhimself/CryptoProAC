/* =====================================================================
   CryptoPro Academy — Preview-to-Unlock Serial Gate + 50% OFF ($10) Offer
   - Strikethrough $20 -> $10 (50% OFF badge)
   - Persistent 3-Day Rolling Countdown Timer
   - Lifetime Free Future Updates & New Features Guarantee
   - 3-Tab Sleek Modal: Enter Serial | Buy 50% OFF ($10) | Interactive FAQ
   - Direct Telegram (@dguyhimselfs recommended) & WhatsApp (+93 782 520 933)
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

  let deviceId = localStorage.getItem(DEV_KEY);
  if (!deviceId) {
    deviceId = 'dev_' + Math.random().toString(36).slice(2) + '_' + Date.now().toString(36);
    localStorage.setItem(DEV_KEY, deviceId);
  }

  // Persistent 3-day (72h) rolling countdown timestamp
  function getOfferEndTs() {
    let end = Number(localStorage.getItem(OFFER_END_KEY) || 0);
    const now = Date.now();
    if (!end || end <= now) {
      end = now + (3 * 24 * 60 * 60 * 1000) - 42000; // 2d 23h 59m 18s feel
      localStorage.setItem(OFFER_END_KEY, String(end));
    }
    return end;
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
    .lc-old-big {
      font-family: var(--font-mono); font-size: 1.08rem; font-weight: 800;
      color: var(--rose); text-decoration: line-through; opacity: 0.85;
    }
    .lc-new-big {
      font-family: var(--font-mono); font-size: 1.65rem; font-weight: 900;
      color: var(--emerald); line-height: 1;
    }
    .lc-countdown {
      display: flex; align-items: center; gap: 5px; direction: ltr;
    }
    .lc-cd-box {
      background: var(--bg-surface); border: 1px solid var(--border-strong);
      border-radius: 8px; padding: 4px 7px; text-align: center; min-width: 40px;
    }
    .lc-cd-num { font-family: var(--font-mono); font-size: 0.86rem; font-weight: 900; color: var(--text-primary); display: block; line-height: 1.1; }
    .lc-cd-lbl { font-size: 0.62rem; color: var(--text-muted); font-weight: 700; display: block; }

    .lc-modal-tabs {
      display: grid; grid-template-columns: repeat(3, 1fr); gap: 5px;
      background: var(--bg-muted); border: 1px solid var(--border);
      border-radius: 12px; padding: 4px; margin: 14px 0;
    }
    .lc-mtab {
      padding: 8px 6px; border-radius: 9px; border: none; background: transparent;
      color: var(--text-secondary); font-family: inherit; font-size: 0.78rem; font-weight: 800; cursor: pointer;
      white-space: nowrap;
    }
    .lc-mtab.active { background: var(--bg-surface); color: var(--blue); box-shadow: var(--shadow-xs); }

    .lc-serial-input {
      width: 100%; padding: 13px 14px; border-radius: 12px;
      border: 1.5px solid var(--border-strong); background: var(--bg-subtle);
      color: var(--text-primary); font-family: var(--font-mono); font-size: 1rem;
      font-weight: 700; letter-spacing: 0.08em; text-align: center; text-transform: uppercase;
      direction: ltr; outline: none; transition: border-color 0.16s ease;
    }
    .lc-serial-input:focus { border-color: var(--blue); box-shadow: 0 0 0 3px var(--blue-soft); }
    .lc-err {
      margin-top: 9px; padding: 9px 12px; border-radius: 10px;
      background: var(--rose-soft); border: 1px solid var(--rose-border);
      color: var(--rose); font-size: 0.82rem; font-weight: 700; display: none;
    }
    .lc-err.show { display: block; }
    .lc-ok {
      margin-top: 9px; padding: 9px 12px; border-radius: 10px;
      background: var(--emerald-soft); border: 1px solid var(--emerald-border);
      color: var(--emerald); font-size: 0.82rem; font-weight: 700; display: none;
    }
    .lc-ok.show { display: block; }

    .lc-vip-box {
      background: var(--emerald-soft); border: 1px solid var(--emerald-border);
      border-radius: 13px; padding: 12px 14px; margin-bottom: 12px;
      display: flex; gap: 10px; align-items: flex-start;
    }
    .lc-vip-box strong { font-size: 0.84rem; color: var(--emerald); display: block; margin-bottom: 2px; }
    .lc-vip-box p { font-size: 0.79rem; color: var(--text-secondary); margin: 0; line-height: 1.6; }

    .lc-contact-card {
      display: flex; justify-content: space-between; align-items: center; gap: 10px;
      padding: 12px 14px; border-radius: 13px; background: var(--bg-subtle);
      border: 1px solid var(--border); margin-bottom: 9px;
    }
    .lc-contact-card.recommended { background: var(--blue-soft); border: 1.5px solid var(--blue); }
    .lc-contact-val {
      font-family: var(--font-mono); font-size: 0.83rem; font-weight: 700;
      direction: ltr; text-align: right; color: var(--text-primary); margin-top: 2px;
    }
    .lc-perks {
      display: grid; grid-template-columns: 1fr 1fr; gap: 7px; margin: 12px 0;
      font-size: 0.77rem; color: var(--text-secondary);
    }
    .lc-perks div { display: flex; align-items: center; gap: 6px; }
    .lc-buy-steps {
      margin-top: 10px; padding: 11px 14px; border-radius: 12px;
      background: var(--bg-subtle); border: 1px solid var(--border);
      font-size: 0.79rem; color: var(--text-secondary); line-height: 1.85;
    }

    /* FAQ Accordion inside Modal */
    .lc-faq-item {
      background: var(--bg-subtle); border: 1px solid var(--border);
      border-radius: 12px; margin-bottom: 8px; overflow: hidden;
    }
    .lc-faq-btn {
      width: 100%; background: transparent; border: none; padding: 12px 14px;
      display: flex; justify-content: space-between; align-items: center; gap: 10px;
      font-family: inherit; font-size: 0.83rem; font-weight: 800;
      color: var(--text-primary); text-align: right; cursor: pointer;
    }
    .lc-faq-body {
      display: none; padding: 0 14px 12px;
      font-size: 0.8rem; color: var(--text-secondary); line-height: 1.72;
    }
    .lc-faq-item.open { border-color: var(--blue-border); background: var(--blue-soft); }
    .lc-faq-item.open .lc-faq-body { display: block; }

    @media (max-width: 560px) {
      .lc-perks { grid-template-columns: 1fr; }
      .lc-modal { padding: 18px 15px; }
      .lc-mtab { font-size: 0.73rem; }
    }
  `;
  document.head.appendChild(style);

  // Subtle status pill in Topbar
  const topLeft = document.querySelector('.topbar-left');
  const topPill = document.createElement('button');
  topPill.className = 'lc-top-pill';
  topPill.id = 'lcTopPill';
  topPill.innerHTML = `<svg class="icon icon-sm" style="width:14px;height:14px"><use href="#i-lock"></use></svg><span>۵۰٪ تخفیف: <del>$20</del> $10</span>`;
  if (topLeft) topLeft.prepend(topPill);

  // Clean preview banner inside Dashboard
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
      </p>
    </div>
    <div style="display:flex;gap:8px;flex-wrap:wrap">
      <button class="btn btn-white btn-sm" id="lcBannerBuy">خرید با ۵۰٪ تخفیف (${SALES_CONFIG.salePrice})</button>
      <button class="btn btn-sm" id="lcBannerUnlock" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.3)">ورود سریال</button>
    </div>
  `;
  if (dashView) dashView.prepend(banner);

  // FAQs Data
  const FAQS = [
    ['آیا پرداخت ۱۰ دالر یک‌بار است یا ماهانه؟', 'کاملاً یک‌بار پرداخت مادام‌العمر است! هیچ اشتراک ماهانه یا هزینه پنهانی وجود ندارد. با یک‌بار پرداخت ۱۰ دالر، دسترسی همیشگی دارید.'],
    ['آیا فصل‌ها و ابزارهای جدید آینده هم برای من باز می‌شود؟', 'بله! کسانی که همین الان در زمان تخفیف ۵۰٪ ثبت‌نام می‌کنند، تمام بخش‌ها، آپدیت‌ها و ابزارهای جدیدی که در آینده اضافه می‌شوند را ۱۰۰٪ رایگان و بدون پرداخت اضافی دریافت خواهند کرد.'],
    ['چطور از داخل افغانستان یا خارج پرداخت کنم؟', 'کافیست در تلگرام (@dguyhimselfs) یا واتس‌اپ پیام بدهید؛ روش پرداخت راحت و متناسب با محل زندگی شما (نقدی/حواله یا آنلاین) در چند دقیقه هماهنگ می‌شود و سریال فوراً برایتان ارسال می‌گردد.'],
    ['آیا می‌توانم هم در گوشی و هم در لپ‌تاپ استفاده کنم؟', 'بله! هر شماره سریال قابلیت فعال‌سازی همزمان روی ۲ دستگاه شخصی (مثلاً یک گوشی و یک کمپیوتر) را دارد. اگر گوشی خود را عوض کردید هم رایگان برایتان ریست می‌کنیم.'],
    ['من هیچ تجربه‌ای از کریپتو ندارم، آیا یاد می‌گیرم؟', 'صددرصد. دوره دقیقاً از صفر مطلق (پول چیست؟) با زبان ساده دری، تصاویر آموزشی، ۳۲ کندل انیمیشن‌دار و شبیه‌ساز $10,000 بدون ریسک شروع می‌شود تا قدم‌به‌قدم مسلط شوید.'],
    ['چرا ارزش واقعی دوره خیلی بیشتر از ۱۰ دالر است؟', 'فقط آموزش کامل Binance / Bybit / OKX، آرشیو ۲۵ ویدیو، ترمینال مجازی و ۱۰ فصل دوره ۰ تا ۱۰۰ به‌صورت جداگانه ده‌ها دالر ارزش دارند؛ این تخفیف ۵۰٪ موقت برای دسترسی راحت‌تر کاربران افغان در نظر گرفته شده است.']
  ];

  // Serial Unlock + 50% OFF + FAQ Modal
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

      <!-- 50% OFF Pricing + 3-Day Countdown Bar -->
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
        <div class="lc-countdown" id="lcModalCd">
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

      <!-- TAB 1: Enter Serial -->
      <div id="lcPaneUnlock">
        <div class="field">
          <label for="lcSerialInput">شماره سریال خود را وارد کنید</label>
          <input id="lcSerialInput" class="lc-serial-input" placeholder="CPRO-XXXX-XXXX-XXXX" autocomplete="off" />
        </div>
        <div class="lc-err" id="lcErrBox"></div>
        <div class="lc-ok" id="lcOkBox"></div>

        <div class="lc-perks">
          <div><svg class="icon icon-sm" style="color:var(--emerald)"><use href="#i-check-circle"></use></svg>۱۰ فصل دوره ۰ تا ۱۰۰</div>
          <div><svg class="icon icon-sm" style="color:var(--emerald)"><use href="#i-check-circle"></use></svg>صرافی‌ها (۲۷ درس) + ۲۵ ویدیو</div>
          <div><svg class="icon icon-sm" style="color:var(--emerald)"><use href="#i-check-circle"></use></svg>۳۲ کندل + ۲۰ ستاپ تحلیل</div>
          <div><svg class="icon icon-sm" style="color:var(--emerald)"><use href="#i-check-circle"></use></svg>همه آپدیت‌های آینده رایگان!</div>
        </div>

        <button class="btn btn-primary" id="lcSubmitBtn" style="width:100%;margin-top:4px">
          <svg class="icon icon-sm"><use href="#i-unlock"></use></svg>
          تأیید سریال و باز کردن کامل پلتفرم
        </button>
        <div style="text-align:center;font-size:0.75rem;color:var(--text-muted);margin-top:10px">
          هنوز سریال ندارید؟ <button id="lcQuickToBuy" style="background:none;border:none;color:var(--blue);font-family:inherit;font-weight:800;cursor:pointer;text-decoration:underline">همین الان با ۵۰٪ تخفیف ($10) تهیه کنید</button>
        </div>
      </div>

      <!-- TAB 2: Buy with 50% OFF ($10) -->
      <div id="lcPaneBuy" style="display:none">
        <div class="lc-vip-box">
          <svg class="icon" style="color:var(--emerald);margin-top:2px"><use href="#i-award"></use></svg>
          <div>
            <strong>امتیاز ویژه خریداران فعلی (قفل قیمت $10 + آپدیت مادام‌العمر):</strong>
            <p>با ثبت‌نام در زمان این تخفیف ۵۰٪، نه‌تنها به‌جای $20 فقط $10 می‌پردازید، بلکه <strong>تمام فصل‌ها، ابزارها و ویژگی‌های جدیدی که در آینده اضافه می‌شوند را نیز کاملاً رایگان دریافت می‌کنید!</strong></p>
          </div>
        </div>

        <p style="font-size:0.83rem;color:var(--text-secondary);margin-bottom:10px;line-height:1.7">
          ${SALES_CONFIG.paymentNote}
        </p>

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

      <!-- TAB 3: Interactive FAQs -->
      <div id="lcPaneFaq" style="display:none">
        ${FAQS.map(([q, a], i) => `
          <div class="lc-faq-item ${i === 0 ? 'open' : ''}">
            <button class="lc-faq-btn">
              <span>${_toFa(i + 1)}. ${q}</span>
              <svg class="icon icon-sm" style="color:var(--blue)"><use href="#i-chevron-down"></use></svg>
            </button>
            <div class="lc-faq-body">${a}</div>
          </div>
        `).join('')}
        <button class="btn btn-primary btn-sm" id="lcFaqToBuy" style="width:100%;margin-top:6px">دریافت لایسنس با ۵۰٪ تخفیف (${SALES_CONFIG.salePrice})</button>
      </div>
    </div>
  `;
  document.body.appendChild(modalBg);

  // Live 3-day Countdown Ticker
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
      elD.textContent = pad(d);
      document.getElementById('cdH').textContent = pad(h);
      document.getElementById('cdM').textContent = pad(m);
      document.getElementById('cdS').textContent = pad(s);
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
    document.getElementById('lcOkBox').classList.remove('show');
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

  async function verifySerial() {
    const serial = serialInput.value.trim().toUpperCase();
    const errBox = document.getElementById('lcErrBox');
    const okBox = document.getElementById('lcOkBox');
    const btn = document.getElementById('lcSubmitBtn');
    errBox.classList.remove('show');
    okBox.classList.remove('show');
    if (!serial) {
      errBox.textContent = 'لطفاً شماره سریال را وارد کنید.';
      errBox.classList.add('show');
      return;
    }
    btn.disabled = true;
    try {
      const r = await fetch('/api/license/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ serial, deviceId })
      });
      const d = await r.json();
      if (!r.ok || !d.valid) {
        errBox.textContent = d.error || 'شماره سریال نامعتبر است.';
        errBox.classList.add('show');
        btn.disabled = false;
        return;
      }
      isLicensed = true;
      licenseInfo = d;
      okBox.textContent = 'تأیید شد! در حال باز کردن دسترسی کامل پلتفرم...';
      okBox.classList.add('show');
      setTimeout(() => window.location.reload(), 650);
    } catch {
      errBox.textContent = 'خطا در ارتباط با سرور. مطمئن شوید node index.js در حال اجرا است.';
      errBox.classList.add('show');
      btn.disabled = false;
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
    } else {
      topPill.classList.remove('active');
      topPill.innerHTML = `<svg class="icon icon-sm" style="width:14px;height:14px"><use href="#i-lock"></use></svg><span>۵۰٪ تخفیف: <del style="opacity:0.7">$20</del> $10</span>`;
    }
    addMissingLockBadges();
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

  // Capture-phase click gate on window (blocks locked content cleanly)
  window.addEventListener('click', (e) => {
    if (isLicensed) return;
    const t = e.target;
    if (!t || !t.closest) return;
    if (t.closest('#lcModalBg') || t.closest('#lcTopPill') || t.closest('#lcDashBanner') || t.closest('#themeToggle') || t.closest('#menuToggle') || t.closest('#sidebarClose')) return;

    const lockedTarget = t.closest('[data-open-ch], [data-side-ch], [data-hub], [data-hub-side], [data-ex-open], #vdDashBanner, [data-slesson], #heroStartBtn, #navChapter1');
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