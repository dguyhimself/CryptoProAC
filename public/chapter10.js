/* =====================================================================
   Dari Crypto Academy — Chapter 10 (Grand Finale):
   Personal System, Live Trade Journal, 90-Day Plan & Official Certificate
   Modular auto-loaded workspace (10 deep lessons, 5 real working tools,
   10-chapter live progress aggregator, 12Q Grand Final Exam, printable
   PDF certificate with SHA-256 verification ID).
   Zero emojis — crisp inline SVG vector icons & illustrations only.
===================================================================== */
(function () {
  'use strict';

  const CH10_KEYS = {
    lessons: 'crypto_v2_ch10_lessons',
    playbook: 'crypto_v2_ch10_playbook',
    journal: 'crypto_v2_ch10_journal',
    plan90: 'crypto_v2_ch10_plan90',
    shield: 'crypto_v2_ch10_shield',
    quizBest: 'crypto_v2_ch10_quiz_best',
    certName: 'crypto_v2_ch10_cert_name'
  };

  const _toFa = v => (typeof window.toFa === 'function' ? window.toFa(v) : String(v).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]));
  const _toast = msg => (typeof window.toast === 'function' ? window.toast(msg) : console.log(msg));
  const _hash = s => (typeof window.sha256 === 'function'
    ? window.sha256(s)
    : Math.abs(s.split('').reduce((a, c) => ((a << 5) - a + c.charCodeAt(0)) | 0, 0)).toString(16).padStart(16, '0'));

  const style = document.createElement('style');
  style.textContent = `
    .ch10-grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; margin-top: 14px; }
    .ch10-grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; margin-top: 14px; }
    .ch10-grid-4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 11px; margin-top: 12px; }
    .ch10-card {
      background: var(--bg-subtle);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      padding: 18px 20px;
      line-height: 1.76;
    }
    .ch10-card h4 { font-size: 0.95rem; font-weight: 800; margin-bottom: 6px; }
    .ch10-card ul { padding-right: 18px; color: var(--text-secondary); font-size: 0.85rem; }
    .ch10-card li { margin-bottom: 5px; }
    .ch10-stat {
      background: var(--bg-surface);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 13px;
      text-align: center;
    }
    .ch10-stat .lbl { font-size: 0.74rem; color: var(--text-muted); margin-bottom: 4px; }
    .ch10-stat .num { font-family: var(--font-mono); font-size: 1.24rem; font-weight: 900; }
    .ch10-table-wrap {
      overflow-x: auto;
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      background: var(--bg-surface);
      margin-top: 14px;
    }
    .ch10-table {
      width: 100%;
      border-collapse: collapse;
      min-width: 680px;
      font-size: 0.83rem;
    }
    .ch10-table th, .ch10-table td {
      padding: 10px 12px;
      text-align: right;
      border-bottom: 1px solid var(--border);
      vertical-align: middle;
    }
    .ch10-table thead th {
      background: var(--bg-subtle);
      color: var(--text-muted);
      font-weight: 800;
      font-size: 0.77rem;
    }
    .ch10-table tbody tr:last-child td { border-bottom: none; }
    .ch10-shield-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 9px;
      margin-top: 12px;
    }
    .ch10-shield-item {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      padding: 12px 13px;
      border-radius: 12px;
      border: 1px solid var(--border);
      background: var(--bg-surface);
      cursor: pointer;
      font-size: 0.83rem;
      font-weight: 700;
      transition: all 0.16s ease;
    }
    .ch10-shield-item:hover { border-color: var(--emerald-border); }
    .ch10-shield-item.ok { background: var(--emerald-soft); border-color: var(--emerald); color: var(--emerald); }
    .ch10-del-btn {
      background: var(--rose-soft);
      color: var(--rose);
      border: 1px solid var(--rose-border);
      border-radius: 7px;
      padding: 4px 8px;
      font-family: inherit;
      font-size: 0.73rem;
      font-weight: 700;
      cursor: pointer;
    }
    /* Printable Luxury Certificate */
    .ch10-cert {
      background: #ffffff;
      color: #0f172a;
      border: 3px solid #1e3a8a;
      border-radius: 22px;
      padding: 16px;
      box-shadow: var(--shadow-lg);
      max-width: 820px;
      margin: 18px auto 0;
    }
    .ch10-cert-inner {
      border: 2px dashed #d97706;
      border-radius: 14px;
      padding: 36px 32px;
      text-align: center;
      position: relative;
      background: radial-gradient(circle at top right, rgba(37,99,235,0.05), transparent 45%),
                  radial-gradient(circle at bottom left, rgba(5,150,105,0.05), transparent 45%),
                  #ffffff;
    }
    .ch10-cert-title {
      font-size: clamp(1.4rem, 3vw, 2rem);
      font-weight: 900;
      color: #1e3a8a;
      margin: 10px 0 6px;
    }
    .ch10-cert-name {
      font-size: clamp(1.45rem, 3.2vw, 2.2rem);
      font-weight: 900;
      color: #059669;
      margin: 14px auto;
      padding: 8px 24px;
      border-bottom: 2.5px solid #cbd5e1;
      display: inline-block;
      min-width: 240px;
    }
    .ch10-cert-meta {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 12px;
      margin-top: 24px;
      padding-top: 18px;
      border-top: 1px solid #e2e8f0;
      font-size: 0.8rem;
      color: #475569;
    }
    @media print {
      body * { visibility: hidden !important; }
      #ch10PrintableCert, #ch10PrintableCert * { visibility: visible !important; }
      #ch10PrintableCert {
        position: fixed !important;
        inset: 0 !important;
        margin: auto !important;
        width: 96% !important;
        max-width: 900px !important;
        box-shadow: none !important;
      }
    }
    @media (max-width: 780px) {
      .ch10-grid-2, .ch10-grid-3, .ch10-grid-4, .ch10-shield-grid, .ch10-cert-meta { grid-template-columns: 1fr; }
      .ch10-cert-inner { padding: 24px 18px; }
    }
  `;
  document.head.appendChild(style);

  // Extra crisp SVG icons for Chapter 10
  const svgSprite = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svgSprite.setAttribute('style', 'display:none');
  svgSprite.innerHTML = `
    <symbol id="i-ch10-journal" viewBox="0 0 24 24"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/><path d="M8 7h6"/><path d="M8 11h8"/></symbol>
    <symbol id="i-ch10-calendar" viewBox="0 0 24 24"><rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></symbol>
    <symbol id="i-ch10-printer" viewBox="0 0 24 24"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect width="12" height="8" x="6" y="14"/></symbol>
    <symbol id="i-ch10-file" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/></symbol>
    <symbol id="i-ch10-plus" viewBox="0 0 24 24"><line x1="12" x2="12" y1="5" y2="19"/><line x1="5" x2="19" y1="12" y2="12"/></symbol>
  `;
  document.body.prepend(svgSprite);

  const ch10Lessons = [
    { title: 'نقشه کلان ۰ تا ۱۰۰', icon: 'i-layers' },
    { title: 'قانون‌نامه شخصی', icon: 'i-ch10-file' },
    { title: 'ژورنال زنده معاملات', icon: 'i-ch10-journal' },
    { title: 'سبد بر اساس سرمایه', icon: 'i-coins' },
    { title: 'برنامه عملی ۹۰ روزه', icon: 'i-ch10-calendar' },
    { title: 'سپر ضدکلاهبرداری', icon: 'i-shield' },
    { title: '۷ راز ماندگار حرفه‌ای', icon: 'i-sparkles' },
    { title: 'کارنامه کل ۱۰ فصل', icon: 'i-chart' },
    { title: 'آزمون بزرگ پایان دوره', icon: 'i-target' },
    { title: 'گواهی رسمی پایان دوره', icon: 'i-award' }
  ];

  let ch10Current = 0;
  let ch10DoneLessons = new Set(JSON.parse(localStorage.getItem(CH10_KEYS.lessons) || '[]'));
  let ch10PlanDone = new Set(JSON.parse(localStorage.getItem(CH10_KEYS.plan90) || '[]'));
  let ch10ShieldOn = new Set(JSON.parse(localStorage.getItem(CH10_KEYS.shield) || '[]'));
  let ch10Trades = JSON.parse(localStorage.getItem(CH10_KEYS.journal) || '[]');

  const contentPad = document.querySelector('.content-pad');
  const view = document.createElement('section');
  view.className = 'view';
  view.id = 'viewChapter10';

  view.innerHTML = `
    <div class="chapter-header-card">
      <div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <span class="chip chip-rose">فصل ۱۰ از ۱۰ • فصل پایانی و جمع‌بندی کامل</span>
          <span class="chip chip-emerald" id="ch10StatusBadge">تسلط کامل</span>
        </div>
        <h1>سیستم شخصی، ژورنال معاملات، برنامه ۹۰ روزه و گواهی پایان دوره</h1>
      </div>
      <div style="min-width:210px">
        <div style="display:flex;justify-content:space-between;font-size:0.8rem;font-weight:700;margin-bottom:6px">
          <span>پیشرفت فصل دهم</span>
          <span id="ch10ProgressText">۰٪</span>
        </div>
        <div class="bar-track"><div class="bar-fill" id="ch10ProgressBar" style="width:0%"></div></div>
      </div>
    </div>

    <div class="lesson-tabs-strip" id="ch10TabsStrip"></div>

    <!-- ============================================================
         LESSON 10.1: Complete 0-100 Blueprint Synthesis
    ============================================================ -->
    <div class="lesson-panel active" data-ch10-panel="0">
      <div class="lesson-head">
        <span class="chip chip-rose">درس ۱ از ۱۰ • ایستگاه نهایی</span>
        <h2>از صفر مطلق تا یک سیستم مستقل و قابل تکرار</h2>
        <p>به اینجا که رسیدید دیگر مثل ۹۰٪ کاربران تازه‌کار دنبال سیگنال تلگرامی نیستید! این ۵ ستون را با هم ترکیب کنید تا در تمام چرخه‌های بازار (صعودی، نزولی و رنج) زنده و برنده بمانید.</p>
      </div>

      <div class="illustration-box">
        <svg viewBox="0 0 760 190" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="20" width="720" height="50" rx="14" fill="linear-gradient(90deg,#1e3a8a,#059669)" style="fill:#1e3a8a"/>
          <text x="380" y="51" text-anchor="middle" font-family="Vazirmatn" font-size="14.5" font-weight="900" fill="#ffffff">سقف سیستم: استقلال مالی، امنیت بالا و رشد منطقی در بلندمدت</text>

          <!-- 5 Pillars -->
          <rect x="26" y="84" width="132" height="84" rx="13" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
          <text x="92" y="114" text-anchor="middle" font-family="Vazirmatn" font-size="11.5" font-weight="800" fill="#1e3a8a">امنیت</text>
          <text x="92" y="135" text-anchor="middle" font-family="Vazirmatn" font-size="9.8" fill="#475569">فصل ۱ و ۲</text>
          <text x="92" y="152" text-anchor="middle" font-family="Vazirmatn" font-size="9.5" fill="#64748b">گاوصندوق و Revoke</text>

          <rect x="170" y="84" width="132" height="84" rx="13" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
          <text x="236" y="114" text-anchor="middle" font-family="Vazirmatn" font-size="11.5" font-weight="800" fill="#3730a3">اجرای بی‌خطا</text>
          <text x="236" y="135" text-anchor="middle" font-family="Vazirmatn" font-size="9.8" fill="#475569">فصل ۳ و ۴</text>
          <text x="236" y="152" text-anchor="middle" font-family="Vazirmatn" font-size="9.5" fill="#64748b">شبکه، گس و P2P</text>

          <rect x="314" y="84" width="132" height="84" rx="13" fill="#fff1f2" stroke="#e11d48" stroke-width="2"/>
          <text x="380" y="114" text-anchor="middle" font-family="Vazirmatn" font-size="11.5" font-weight="800" fill="#9f1239">بقا و روان</text>
          <text x="380" y="135" text-anchor="middle" font-family="Vazirmatn" font-size="9.8" fill="#475569">فصل ۵</text>
          <text x="380" y="152" text-anchor="middle" font-family="Vazirmatn" font-size="9.5" fill="#64748b">قانون ۱٪ و کنترل ذهن</text>

          <rect x="458" y="84" width="132" height="84" rx="13" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
          <text x="524" y="114" text-anchor="middle" font-family="Vazirmatn" font-size="11.5" font-weight="800" fill="#065f46">تحلیل کامل</text>
          <text x="524" y="135" text-anchor="middle" font-family="Vazirmatn" font-size="9.8" fill="#475569">فصل ۶ و ۷</text>
          <text x="524" y="152" text-anchor="middle" font-family="Vazirmatn" font-size="9.5" fill="#64748b">چارت + آن‌چین</text>

          <rect x="602" y="84" width="132" height="84" rx="13" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
          <text x="668" y="114" text-anchor="middle" font-family="Vazirmatn" font-size="11.5" font-weight="800" fill="#92400e">انتخاب و سود</text>
          <text x="668" y="135" text-anchor="middle" font-family="Vazirmatn" font-size="9.8" fill="#475569">فصل ۸ و ۹</text>
          <text x="668" y="152" text-anchor="middle" font-family="Vazirmatn" font-size="9.5" fill="#64748b">دیفای و DYOR</text>
        </svg>
      </div>

      <div class="callout emerald">
        <svg class="icon" style="color:var(--emerald);margin-top:2px"><use href="#i-award"></use></svg>
        <div>
          <h4>هدف واقعی این فصل پایانی</h4>
          <p>در این فصل می‌توانید <strong>قانون‌نامه شخصی</strong> خودتان را بنویسید، معاملاتتان را در یک <strong>ژورنال زنده با آمار واقعی</strong> ثبت کنید، <strong>برنامه ۹۰ روزه</strong> را تیک بزنید، <strong>آزمون بزرگ ۱۲ سوالی</strong> را بدهید و <strong>گواهی رسمی پایان دوره</strong> خود را پرینت یا PDF بگیرید!</p>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 10.2: Personal Trading Playbook Builder (Tool #1)
    ============================================================ -->
    <div class="lesson-panel" data-ch10-panel="1">
      <div class="lesson-head">
        <span class="chip chip-blue">درس ۲ از ۱۰ • ابزار عملی #۱ (قابل ذخیره و کاپی)</span>
        <h2>قانون‌نامه شخصی معامله‌گری (<span class="ltr mono">Trading Playbook</span>)</h2>
        <p>معامله‌گر بدون قانون‌نامه، وسط طوفان احساسات حتماً تصمیم اشتباه می‌گیرد. فرم پایین را برای خودتان پر کنید و ذخیره نمایید.</p>
      </div>

      <div class="sub-card" style="background:var(--bg-surface)">
        <div class="ch10-grid-2" style="margin-top:0">
          <div class="field">
            <label for="ch10PbName">نام شما</label>
            <input id="ch10PbName" class="input" placeholder="مثلاً: احمد رحیمی" />
          </div>
          <div class="field">
            <label for="ch10PbStyle">سبک اصلی شما</label>
            <select id="ch10PbStyle" class="input">
              <option value="DCA روی BTC/ETH + نگهداری سرد">DCA روی BTC/ETH + نگهداری سرد</option>
              <option value="سوئینگ‌ترید (1D/4H) + DCA">سوئینگ‌ترید (1D/4H) + DCA</option>
              <option value="ترکیبی (Spot + دیفای کم‌ریسک)">ترکیبی (Spot + دیفای کم‌ریسک)</option>
            </select>
          </div>
          <div class="field">
            <label for="ch10PbRisk">حداکثر ریسک مجاز در هر معامله</label>
            <select id="ch10PbRisk" class="input">
              <option value="۰.۵٪">۰.۵٪ (فوق‌العاده محافظه‌کار)</option>
              <option value="۱٪" selected>۱٪ (استاندارد طلایی)</option>
              <option value="۱.۵٪">۱.۵٪ (متعادل)</option>
              <option value="۲٪">۲٪ (سقف مطلق)</option>
            </select>
          </div>
          <div class="field">
            <label for="ch10PbDaily">سقف ضرر روزانه (Circuit Breaker)</label>
            <select id="ch10PbDaily" class="input">
              <option value="۲ ضرر متوالی یا -2R">۲ ضرر متوالی یا -2R</option>
              <option value="۱ ضرر سنگین یا -1.5R">۱ ضرر سنگین یا -1.5R</option>
              <option value="۳٪ افت هفتگی حساب">۳٪ افت هفتگی حساب</option>
            </select>
          </div>
          <div class="field">
            <label for="ch10PbPairs">ارزهای مجاز برای معامله (Focus List)</label>
            <input id="ch10PbPairs" class="input mono" value="BTC, ETH, SOL" />
          </div>
          <div class="field">
            <label for="ch10PbRR">حداقل نسبت سود به ریسک (R:R)</label>
            <select id="ch10PbRR" class="input mono">
              <option value="1 : 2">1 : 2</option>
              <option value="1 : 2.5">1 : 2.5</option>
              <option value="1 : 3">1 : 3</option>
            </select>
          </div>
        </div>
        <div class="field" style="margin-top:12px">
          <label for="ch10PbPromise">تعهد شخصی من (قانونی که هیچ‌وقت نمی‌شکنم):</label>
          <textarea id="ch10PbPromise" class="textarea">هرگز از روی FOMO یا بعد از ضرر معامله انتقامی نمی‌زنم، ۱۲ کلمه را آنلاین ذخیره نمی‌کنم، و قبل از هر ارسال جدید تست کوچک انجام می‌دهم.</textarea>
        </div>

        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px">
          <button class="btn btn-primary btn-sm" id="ch10PbSave"><svg class="icon icon-sm"><use href="#i-check-circle"></use></svg>ذخیره قانون‌نامه</button>
          <button class="btn btn-secondary btn-sm" id="ch10PbCopy"><svg class="icon icon-sm"><use href="#i-copy"></use></svg>کاپی متن کامل</button>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 10.3: Real Working Trade Journal (Tool #2)
    ============================================================ -->
    <div class="lesson-panel" data-ch10-panel="2">
      <div class="lesson-head">
        <span class="chip chip-emerald">درس ۳ از ۱۰ • ابزار عملی #۲ (ذخیره خودکار در مرورگر)</span>
        <h2>ژورنال زنده معاملات (<span class="ltr mono">Real Trade Journal</span>)</h2>
        <p>اگر معاملاتتان را ثبت نکنید، دقیقاً نمی‌دانید سودتان از مهارت است یا شانس و دقیقاً کدام احساس (مثل FOMO) بیشترین ضرر را می‌زند! می‌توانید معاملات واقعی یا تمرینی را اینجا ثبت کنید.</p>
      </div>

      <div class="ch10-grid-4" id="ch10JStats"></div>

      <div class="sub-card" style="background:var(--bg-surface);margin-top:16px">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px">
          <h4 style="margin:0">ثبت معامله جدید</h4>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn btn-secondary btn-sm" id="ch10LoadSample">بارگذاری ۴ نمونه</button>
            <button class="btn btn-rose btn-sm" id="ch10ClearJournal">پاک کردن همه</button>
          </div>
        </div>

        <div class="ch10-grid-4" style="margin-top:0">
          <div class="field">
            <label for="ch10JPair">جفت‌ارز</label>
            <input id="ch10JPair" class="input mono" value="BTC/USDT" />
          </div>
          <div class="field">
            <label for="ch10JSide">جهت / نوع</label>
            <select id="ch10JSide" class="input">
              <option value="Spot Buy">Spot Buy</option>
              <option value="Long">Long</option>
              <option value="Short">Short</option>
            </select>
          </div>
          <div class="field">
            <label for="ch10JGrade">درجه ستاپ</label>
            <select id="ch10JGrade" class="input mono">
              <option value="A+">A+</option>
              <option value="B">B</option>
              <option value="C">C</option>
            </select>
          </div>
          <div class="field">
            <label for="ch10JPnl">نتیجه به دالر ($ — منفی برای ضرر)</label>
            <input type="number" step="any" id="ch10JPnl" class="input mono" value="25" />
          </div>
        </div>
        <div class="ch10-grid-3" style="margin-top:10px">
          <div class="field">
            <label for="ch10JR">نتیجه به واحد R</label>
            <input type="number" step="0.1" id="ch10JR" class="input mono" value="2.0" />
          </div>
          <div class="field">
            <label for="ch10JEmo">حالت روحی هنگام ورود</label>
            <select id="ch10JEmo" class="input">
              <option value="آرام و طبق برنامه">آرام و طبق برنامه</option>
              <option value="FOMO / عجله">FOMO / عجله</option>
              <option value="انتقامی / عصبانیت">انتقامی / عصبانیت</option>
              <option value="خسته / بی‌حوصله">خسته / بی‌حوصله</option>
            </select>
          </div>
          <div class="field">
            <label for="ch10JNote">درس کوتاه از این معامله</label>
            <input id="ch10JNote" class="input" placeholder="مثلاً: Retest تمیز روی 4H" />
          </div>
        </div>
        <button class="btn btn-primary btn-sm" id="ch10AddTradeBtn" style="margin-top:12px">
          <svg class="icon icon-sm"><use href="#i-ch10-plus"></use></svg>
          افزودن به ژورنال
        </button>
      </div>

      <div class="ch10-table-wrap">
        <table class="ch10-table">
          <thead>
            <tr><th>تاریخ</th><th>ارز</th><th>جهت</th><th>ستاپ</th><th>نتیجه ($)</th><th>واحد R</th><th>احساس</th><th>یادداشت</th><th>حذف</th></tr>
          </thead>
          <tbody id="ch10JBody"></tbody>
        </table>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 10.4: Tailored Capital Strategy Builder (Tool #3)
    ============================================================ -->
    <div class="lesson-panel" data-ch10-panel="3">
      <div class="lesson-head">
        <span class="chip chip-amber">درس ۴ از ۱۰ • ابزار عملی #۳</span>
        <h2>نقشه واقعی بر اساس مقدار سرمایه شما (۵۰ دالر تا ۵,۰۰۰+ دالر)</h2>
        <p>یک برنامه واقعی برای ۵۰ دالر با برنامه برای ۵,۰۰۰ دالر کاملاً فرق دارد! شرایط خودتان را انتخاب کنید تا نقشه صادقانه و عملی ببینید.</p>
      </div>

      <div class="sub-card" style="background:var(--bg-surface)">
        <div class="ch10-grid-3" style="margin-top:0">
          <div class="field">
            <label for="ch10CapTier">سرمایه شروع شما (پول مازاد)</label>
            <select id="ch10CapTier" class="input">
              <option value="tiny">۵۰ تا ۲۰۰ دالر (شروع و یادگیری)</option>
              <option value="small" selected>۲۰۰ تا ۱,۰۰۰ دالر (ساخت پایه)</option>
              <option value="mid">۱,۰۰۰ تا ۵,۰۰۰ دالر (رشد جدی)</option>
              <option value="large">بالای ۵,۰۰۰ دالر (حفظ و توسعه ثروت)</option>
            </select>
          </div>
          <div class="field">
            <label for="ch10Monthly">پس‌انداز ماهانه جدید</label>
            <select id="ch10Monthly" class="input">
              <option value="0">تقریباً ۰ دالر فعلاً</option>
              <option value="50" selected>۲۰ تا ۷۰ دالر</option>
              <option value="150">۱۰۰ دالر به بالا</option>
            </select>
          </div>
          <div class="field">
            <label for="ch10Horizon">افق دید زمانی</label>
            <select id="ch10Horizon" class="input">
              <option value="short">زیر ۱ سال</option>
              <option value="mid" selected>۱ تا ۳ سال</option>
              <option value="long">بیشتر از ۳ سال</option>
            </select>
          </div>
        </div>

        <div id="ch10PlanOut" class="ch10-card" style="margin-top:16px"></div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 10.5: 90-Day Action Plan (Interactive Checklists)
    ============================================================ -->
    <div class="lesson-panel" data-ch10-panel="4">
      <div class="lesson-head">
        <span class="chip chip-emerald">درس ۵ از ۱۰ • نقشه اجرایی ۳ ماهه</span>
        <h2>برنامه عملی ۹۰ روزه (تیک بزنید و واقعی اجرا کنید!)</h2>
        <p>به جای عجله یک‌شبه، طی ۹۰ روز منظم به یک معامله‌گر و سرمایه‌گذار باانضباط تبدیل شوید.</p>
      </div>

      <div style="margin-bottom:14px">
        <div style="display:flex;justify-content:space-between;font-size:0.83rem;font-weight:700;margin-bottom:6px">
          <span>پیشرفت برنامه ۹۰ روزه</span>
          <span id="ch10PlanPct">۰٪</span>
        </div>
        <div class="bar-track" style="height:10px"><div class="bar-fill" id="ch10PlanBar" style="width:0%"></div></div>
      </div>

      <div id="ch10Plan90Wrap"></div>
      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 10.6: Master 12-Point Anti-Scam Shield
    ============================================================ -->
    <div class="lesson-panel" data-ch10-panel="5">
      <div class="lesson-head">
        <span class="chip chip-blue">درس ۶ از ۱۰ • سپر دائمی امنیت</span>
        <h2>چک‌لیست ۱۲ قانون طلایی ضدکلاهبرداری (برای همیشه)</h2>
        <p>هر کدام از این قوانین را که الان در زندگی واقعی‌تان رعایت می‌کنید کلیک کنید تا سطح سپر امنیتی خود را ببینید.</p>
      </div>

      <div style="margin-bottom:12px">
        <span class="chip chip-emerald" id="ch10ShieldBadge" style="font-size:0.84rem;padding:6px 14px">آمادگی امنیتی: ۰ از ۱۲</span>
      </div>
      <div class="ch10-shield-grid" id="ch10ShieldGrid"></div>
      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 10.7: 7 Timeless Wisdom Secrets
    ============================================================ -->
    <div class="lesson-panel" data-ch10-panel="6">
      <div class="lesson-head">
        <span class="chip chip-amber">درس ۷ از ۱۰ • بخش طلایی پایانی</span>
        <h2>۷ راز ماندگار برای موفقیت چندساله در بازار کریپتو</h2>
        <p>این اصول هیچ‌وقت قدیمی نمی‌شوند — حتی ۵ یا ۱۰ سال بعد هم درست خواهند ماند.</p>
      </div>

      <div id="ch10SecretsWrap"></div>
      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 10.8: Live 10-Chapter Course Mastery Aggregator
    ============================================================ -->
    <div class="lesson-panel" data-ch10-panel="7">
      <div class="lesson-head">
        <span class="chip chip-blue">درس ۸ از ۱۰ • کارنامه واقعی شما</span>
        <h2>مرور زنده پیشرفت شما در کل ۱۰ فصل دوره ۰ تا ۱۰۰</h2>
        <p>این جدول به صورت خودکار تمام داده‌های ذخیره‌شده شما را از فصل ۱ تا فصل ۱۰ می‌خواند و نمایش می‌دهد!</p>
      </div>

      <div class="ch10-grid-3" id="ch10MasterKpis" style="margin-bottom:14px"></div>
      <div class="ch10-table-wrap">
        <table class="ch10-table">
          <thead>
            <tr><th>فصل</th><th>درس‌های تکمیل‌شده</th><th>مأموریت / تمرین</th><th>بهترین نمره آزمون</th><th>وضعیت</th></tr>
          </thead>
          <tbody id="ch10MasterTableBody"></tbody>
        </table>
      </div>
      <button class="btn btn-secondary btn-sm" id="ch10RefreshMaster" style="margin-top:12px">
        <svg class="icon icon-sm"><use href="#i-refresh"></use></svg>
        به‌روزرسانی کارنامه
      </button>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 10.9: Grand Final Exam (12 Questions covering 0-100)
    ============================================================ -->
    <div class="lesson-panel" data-ch10-panel="8">
      <div class="lesson-head">
        <span class="chip chip-rose">درس ۹ از ۱۰ • آزمون بزرگ نهایی (۰ تا ۱۰۰)</span>
        <h2>آزمون جامع کل دوره (۱۲ سوال کلیدی از تمام ۱۰ فصل)</h2>
        <p>قبولی با حداقل ۸۰٪ (۱۰ پاسخ درست از ۱۲ سوال) آماده گرفتن گواهی پایان دوره شما خواهد بود!</p>
      </div>

      <div id="ch10QuizWrap"></div>

      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px">
        <button class="btn btn-primary" id="ch10GradeQuiz"><svg class="icon icon-sm"><use href="#i-check-circle"></use></svg>ثبت و دیدن نتیجه نهایی</button>
        <button class="btn btn-secondary" id="ch10ResetQuiz"><svg class="icon icon-sm"><use href="#i-refresh"></use></svg>شروع مجدد آزمون</button>
      </div>

      <div class="cert-banner" id="ch10QuizBanner">
        <div>
          <h3 id="ch10QuizTitle" style="font-size:1.12rem;font-weight:900"></h3>
          <p id="ch10QuizDesc" style="font-size:0.88rem;color:var(--text-secondary)"></p>
        </div>
        <div style="font-size:2rem;font-weight:900;color:var(--emerald)" id="ch10QuizPct"></div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 10.10: Personalized Printable / PDF Certificate
    ============================================================ -->
    <div class="lesson-panel" data-ch10-panel="9">
      <div class="lesson-head">
        <span class="chip chip-emerald">درس ۱۰ از ۱۰ • پایان مسیر ۰ تا ۱۰۰</span>
        <h2>گواهی رسمی پایان دوره آکادمی کریپتو (قابل چاپ و ذخیره PDF)</h2>
        <p>نام کامل خود را وارد کنید تا گواهی اختصاصی شما همراه با کد تأیید یکتا ساخته شود!</p>
      </div>

      <div class="sub-card" style="background:var(--bg-surface);max-width:820px;margin:0 auto">
        <div class="ch10-grid-2" style="margin-top:0;align-items:end">
          <div class="field">
            <label for="ch10CertNameInput">نام و تخلص کامل شما (برای درج روی گواهی)</label>
            <input id="ch10CertNameInput" class="input" placeholder="نام کامل خود را بنویسید..." />
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn btn-primary btn-sm" id="ch10GenCertBtn"><svg class="icon icon-sm"><use href="#i-sparkles"></use></svg>به‌روزرسانی گواهی</button>
            <button class="btn btn-emerald btn-sm" id="ch10PrintCertBtn"><svg class="icon icon-sm"><use href="#i-ch10-printer"></use></svg>چاپ / ذخیره PDF</button>
          </div>
        </div>
      </div>

      <div class="ch10-cert" id="ch10PrintableCert">
        <div class="ch10-cert-inner">
          <svg width="64" height="64" viewBox="0 0 64 64" fill="none" style="margin:0 auto">
            <circle cx="32" cy="32" r="28" fill="#eff6ff" stroke="#1e3a8a" stroke-width="2.5"/>
            <path d="M32 14L47 22.5V39.5L32 48L17 39.5V22.5L32 14Z" fill="#2563eb"/>
            <path d="M25 32L30 37L40 27" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <div style="font-size:0.82rem;font-weight:700;color:#64748b;margin-top:10px;letter-spacing:0.04em">آکادمی کریپتو • مسیر جامع ۰ تا ۱۰۰ ارزهای دیجیتال</div>
          <div class="ch10-cert-title">گواهی پایان دوره تخصصی</div>
          <p style="font-size:0.9rem;color:#475569">بدین‌وسیله گواهی می‌شود که</p>
          <div class="ch10-cert-name" id="ch10CertDisplayName">دانشجوی گرامی آکادمی کریپتو</div>
          <p style="font-size:0.89rem;color:#334155;max-width:580px;margin:0 auto;line-height:1.85">
            تمام ۱۰ فصل دوره جامع ارزهای دیجیتال — شامل مبانی بلاکچین، امنیت کیف پول، شبکه‌ها و گس‌فی، صرافی و P2P، مدیریت سرمایه و روان‌شناسی، تحلیل تکنیکال، آن‌چین، دیفای، DYOR و ساخت سیستم شخصی — را با موفقیت مطالعه و تمرین کرده است.
          </p>
          <div class="ch10-cert-meta">
            <div><strong style="display:block;color:#0f172a">تاریخ صدور</strong><span id="ch10CertDate" class="mono"></span></div>
            <div><strong style="display:block;color:#0f172a">نمره آزمون جامع / پیشرفت</strong><span id="ch10CertScore" class="mono" style="color:#059669;font-weight:800"></span></div>
            <div><strong style="display:block;color:#0f172a">کد تأیید دیجیتال</strong><span id="ch10CertId" class="mono" style="color:#1e3a8a;font-weight:800"></span></div>
          </div>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>
  `;

  contentPad.appendChild(view);

  /* =====================================================================
     Navigation Integration
  ===================================================================== */
  function updateCh10Progress() {
    const pct = Math.round((ch10DoneLessons.size / ch10Lessons.length) * 100);
    document.getElementById('ch10ProgressText').textContent = _toFa(pct) + '٪';
    document.getElementById('ch10ProgressBar').style.width = pct + '%';
    document.getElementById('ch10StatusBadge').textContent = pct === 100 ? 'تکمیل شده' : pct > 0 ? 'در حال یادگیری' : 'تسلط کامل';
    if (view.classList.contains('active')) {
      const sideTitle = document.querySelector('.side-progress-top span:first-child');
      const sidePct = document.getElementById('sideProgressPct');
      const sideBar = document.getElementById('sideProgressBar');
      if (sideTitle) sideTitle.textContent = 'پیشرفت فصل دهم';
      if (sidePct) sidePct.textContent = _toFa(pct) + '٪';
      if (sideBar) sideBar.style.width = pct + '%';
    }
  }

  function renderCh10Tabs() {
    document.getElementById('ch10TabsStrip').innerHTML = ch10Lessons.map((l, i) => `
      <button class="lesson-pill ${i === ch10Current ? 'active' : ''} ${ch10DoneLessons.has(i) ? 'done' : ''}" data-ch10-tab="${i}">
        <svg class="icon icon-sm" style="width:15px;height:15px"><use href="#${ch10DoneLessons.has(i) && i !== ch10Current ? 'i-check-circle' : l.icon}"></use></svg>
        <span>${_toFa(i + 1)}. ${l.title}</span>
      </button>
    `).join('');
    view.querySelectorAll('[data-ch10-tab]').forEach(b => b.addEventListener('click', () => setCh10Lesson(Number(b.dataset.ch10Tab))));
  }

  function renderCh10SidebarLessons() {
    const nav = document.getElementById('sideLessonsNav');
    const title = document.querySelector('#sideLessonsGroup .side-group-title');
    if (title) title.textContent = 'درس‌های فصل دهم';
    if (!nav) return;
    nav.innerHTML = ch10Lessons.map((l, i) => `
      <button class="side-item ${i === ch10Current ? 'active' : ''}" data-ch10-side="${i}">
        <span class="side-item-left">
          <span class="side-check ${ch10DoneLessons.has(i) ? 'done' : ''}">
            <svg class="icon" style="width:11px;height:11px;stroke-width:3"><use href="#i-check"></use></svg>
          </span>
          <span class="side-item-text">${_toFa(i + 1)}. ${l.title}</span>
        </span>
      </button>
    `).join('');
    nav.querySelectorAll('[data-ch10-side]').forEach(b => b.addEventListener('click', () => openChapter10(Number(b.dataset.ch10Side))));
  }

  function renderCh10Footers() {
    view.querySelectorAll('.lesson-panel').forEach((panel, i) => {
      const footer = panel.querySelector('.lesson-footer');
      const isLast = i === ch10Lessons.length - 1;
      footer.innerHTML = `
        <div>
          ${i > 0
            ? `<button class="btn btn-secondary btn-sm" data-ch10-prev="${i - 1}"><svg class="icon icon-sm"><use href="#i-arrow-right"></use></svg>درس قبلی</button>`
            : `<button class="btn btn-secondary btn-sm" data-ch10-home="1"><svg class="icon icon-sm"><use href="#i-home"></use></svg>بازگشت به داشبورد</button>`
          }
        </div>
        <div>
          ${isLast
            ? `<button class="btn btn-emerald btn-sm" data-ch10-finish="1"><svg class="icon icon-sm"><use href="#i-award"></use></svg>پایان کامل دوره ۰ تا ۱۰۰ و بازگشت به داشبورد</button>`
            : `<button class="btn btn-primary btn-sm" data-ch10-next="${i}">تکمیل و درس بعدی<svg class="icon icon-sm"><use href="#i-arrow-left"></use></svg></button>`
          }
        </div>
      `;
    });
    view.querySelectorAll('[data-ch10-prev]').forEach(b => b.addEventListener('click', () => setCh10Lesson(Number(b.dataset.ch10Prev))));
    view.querySelectorAll('[data-ch10-home]').forEach(b => b.addEventListener('click', () => window.openDashboard()));
    view.querySelectorAll('[data-ch10-next]').forEach(b => b.addEventListener('click', () => {
      const i = Number(b.dataset.ch10Next);
      ch10DoneLessons.add(i);
      localStorage.setItem(CH10_KEYS.lessons, JSON.stringify([...ch10DoneLessons]));
      updateCh10Progress();
      setCh10Lesson(i + 1);
      _toast(`درس «${ch10Lessons[i].title}» تکمیل شد`);
    }));
    view.querySelectorAll('[data-ch10-finish]').forEach(b => b.addEventListener('click', () => {
      ch10DoneLessons.add(ch10Lessons.length - 1);
      localStorage.setItem(CH10_KEYS.lessons, JSON.stringify([...ch10DoneLessons]));
      updateCh10Progress();
      window.openDashboard();
      _toast('تبریک بزرگ! کل دوره ۰ تا ۱۰۰ آکادمی کریپتو تکمیل شد!');
    }));
  }

  function setCh10Lesson(idx) {
    ch10Current = Math.max(0, Math.min(ch10Lessons.length - 1, idx));
    view.querySelectorAll('.lesson-panel').forEach((p, i) => p.classList.toggle('active', i === ch10Current));
    const bc = document.getElementById('breadcrumbs');
    if (bc) {
      bc.innerHTML = `<button id="ch10CrumbHome">داشبورد</button><span>/</span><span>فصل ۱۰</span><span>/</span><strong>${ch10Lessons[ch10Current].title}</strong>`;
      document.getElementById('ch10CrumbHome').addEventListener('click', () => window.openDashboard());
    }
    if (ch10Current === 7) renderMasterScorecard();
    if (ch10Current === 9) renderCertificate();
    renderCh10Tabs();
    renderCh10SidebarLessons();
    renderCh10Footers();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openChapter10(lessonIdx = ch10Current) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.querySelectorAll('.sidebar .side-item').forEach(b => b.classList.remove('active'));
    view.classList.add('active');
    document.getElementById('navChapter10')?.classList.add('active');
    const backBtn = document.getElementById('btnBackDashTop');
    if (backBtn) backBtn.style.display = 'inline-flex';
    setCh10Lesson(lessonIdx);
    updateCh10Progress();
    document.getElementById('sidebar')?.classList.remove('open');
    document.getElementById('sidebarBackdrop')?.classList.remove('open');
  }

  if (typeof window.registerChapter === 'function') window.registerChapter(10, openChapter10);
  else window.openChapter10 = openChapter10;

  /* =====================================================================
     TOOL #1: Personal Trading Playbook Builder
  ===================================================================== */
  function loadPlaybook() {
    const saved = JSON.parse(localStorage.getItem(CH10_KEYS.playbook) || 'null');
    if (!saved) return;
    document.getElementById('ch10PbName').value = saved.name || '';
    document.getElementById('ch10PbStyle').value = saved.style || 'DCA روی BTC/ETH + نگهداری سرد';
    document.getElementById('ch10PbRisk').value = saved.risk || '۱٪';
    document.getElementById('ch10PbDaily').value = saved.daily || '۲ ضرر متوالی یا -2R';
    document.getElementById('ch10PbPairs').value = saved.pairs || 'BTC, ETH, SOL';
    document.getElementById('ch10PbRR').value = saved.rr || '1 : 2';
    document.getElementById('ch10PbPromise').value = saved.promise || '';
  }
  loadPlaybook();

  function getPlaybookObj() {
    return {
      name: document.getElementById('ch10PbName').value.trim(),
      style: document.getElementById('ch10PbStyle').value,
      risk: document.getElementById('ch10PbRisk').value,
      daily: document.getElementById('ch10PbDaily').value,
      pairs: document.getElementById('ch10PbPairs').value.trim(),
      rr: document.getElementById('ch10PbRR').value,
      promise: document.getElementById('ch10PbPromise').value.trim()
    };
  }
  document.getElementById('ch10PbSave').addEventListener('click', () => {
    const pb = getPlaybookObj();
    localStorage.setItem(CH10_KEYS.playbook, JSON.stringify(pb));
    if (pb.name) {
      localStorage.setItem(CH10_KEYS.certName, pb.name);
      document.getElementById('ch10CertNameInput').value = pb.name;
    }
    _toast('قانون‌نامه شخصی شما با موفقیت ذخیره شد');
  });
  document.getElementById('ch10PbCopy').addEventListener('click', () => {
    const pb = getPlaybookObj();
    const txt = `قانون‌نامه شخصی کریپتو (${pb.name || 'من'})\nسبک: ${pb.style}\nریسک هر معامله: ${pb.risk}\nسقف ضرر روزانه: ${pb.daily}\nارزهای مجاز: ${pb.pairs}\nحداقل R:R: ${pb.rr}\nتعهد شخصی: ${pb.promise}`;
    if (navigator.clipboard) navigator.clipboard.writeText(txt).catch(() => {});
    _toast('متن کامل قانون‌نامه کاپی شد');
  });

  /* =====================================================================
     TOOL #2: Real Working Trade Journal
  ===================================================================== */
  function saveTrades() {
    localStorage.setItem(CH10_KEYS.journal, JSON.stringify(ch10Trades));
  }
  function renderJournal() {
    const total = ch10Trades.length;
    const wins = ch10Trades.filter(t => t.pnl > 0).length;
    const pnl = ch10Trades.reduce((s, t) => s + Number(t.pnl), 0);
    const avgR = total ? ch10Trades.reduce((s, t) => s + Number(t.r), 0) / total : 0;
    const wr = total ? (wins / total) * 100 : 0;

    document.getElementById('ch10JStats').innerHTML = `
      <div class="ch10-stat"><div class="lbl">تعداد کل معاملات</div><div class="num" style="color:var(--blue)">${total}</div></div>
      <div class="ch10-stat"><div class="lbl">نرخ برد (Win Rate)</div><div class="num" style="color:var(--emerald)">${wr.toFixed(1)}%</div></div>
      <div class="ch10-stat"><div class="lbl">برآیند خالص ($)</div><div class="num" style="color:${pnl >= 0 ? 'var(--emerald)' : 'var(--rose)'}">${pnl >= 0 ? '+' : ''}$${pnl.toFixed(2)}</div></div>
      <div class="ch10-stat"><div class="lbl">میانگین واحد R</div><div class="num" style="color:${avgR >= 0 ? 'var(--emerald)' : 'var(--rose)'}">${avgR >= 0 ? '+' : ''}${avgR.toFixed(2)}R</div></div>
    `;

    const body = document.getElementById('ch10JBody');
    if (!total) {
      body.innerHTML = '<tr><td colspan="9" style="text-align:center;color:var(--text-muted);padding:20px">هنوز معامله‌ای ثبت نشده است — یک معامله اضافه کنید یا «بارگذاری ۴ نمونه» را بزنید.</td></tr>';
      return;
    }
    body.innerHTML = ch10Trades.map((t, i) => `
      <tr>
        <td class="mono" style="font-size:0.75rem">${t.date}</td>
        <td class="mono"><strong>${t.pair}</strong></td>
        <td>${t.side}</td>
        <td><span class="chip ${t.grade === 'A+' ? 'chip-emerald' : t.grade === 'B' ? 'chip-blue' : 'chip-rose'}">${t.grade}</span></td>
        <td class="mono" style="color:${t.pnl >= 0 ? 'var(--emerald)' : 'var(--rose)'};font-weight:800">${t.pnl >= 0 ? '+' : ''}$${Number(t.pnl).toFixed(2)}</td>
        <td class="mono">${t.r >= 0 ? '+' : ''}${Number(t.r).toFixed(1)}R</td>
        <td>${t.emo}</td>
        <td style="font-size:0.78rem;color:var(--text-secondary)">${t.note || '—'}</td>
        <td><button class="ch10-del-btn" data-jdel="${i}">حذف</button></td>
      </tr>
    `).join('');
    view.querySelectorAll('[data-jdel]').forEach(b => b.addEventListener('click', () => {
      ch10Trades.splice(Number(b.dataset.jdel), 1);
      saveTrades(); renderJournal();
    }));
  }
  document.getElementById('ch10AddTradeBtn').addEventListener('click', () => {
    const pair = document.getElementById('ch10JPair').value.trim() || 'BTC/USDT';
    const pnl = parseFloat(document.getElementById('ch10JPnl').value);
    const r = parseFloat(document.getElementById('ch10JR').value);
    if (isNaN(pnl) || isNaN(r)) return _toast('لطفاً عدد نتیجه و R را درست وارد کنید');
    ch10Trades.unshift({
      date: new Date().toISOString().slice(0, 10),
      pair,
      side: document.getElementById('ch10JSide').value,
      grade: document.getElementById('ch10JGrade').value,
      pnl, r,
      emo: document.getElementById('ch10JEmo').value,
      note: document.getElementById('ch10JNote').value.trim()
    });
    saveTrades(); renderJournal();
    _toast('معامله با موفقیت در ژورنال ثبت شد');
  });
  document.getElementById('ch10LoadSample').addEventListener('click', () => {
    ch10Trades = [
      { date: '2026-12-10', pair: 'BTC/USDT', side: 'Spot Buy', grade: 'A+', pnl: 42, r: 2.1, emo: 'آرام و طبق برنامه', note: 'S/R Flip تمیز در تایم 4H' },
      { date: '2026-12-14', pair: 'ETH/USDT', side: 'Spot Buy', grade: 'B', pnl: -15, r: -1.0, emo: 'آرام و طبق برنامه', note: 'حد ضرر درست عمل کرد' },
      { date: '2026-12-19', pair: 'SOL/USDT', side: 'Long', grade: 'C', pnl: -28, r: -1.8, emo: 'FOMO / عجله', note: 'ورود دیرهنگام روی سقف!' },
      { date: '2026-12-23', pair: 'BTC/USDT', side: 'Spot Buy', grade: 'A+', pnl: 55, r: 2.7, emo: 'آرام و طبق برنامه', note: 'Sweep زیر کف + CHoCH' }
    ];
    saveTrades(); renderJournal();
    _toast('۴ معامله نمونه بارگذاری شد');
  });
  document.getElementById('ch10ClearJournal').addEventListener('click', () => {
    ch10Trades = []; saveTrades(); renderJournal();
  });
  renderJournal();

  /* =====================================================================
     TOOL #3: Capital-Based Honest Roadmap Generator
  ===================================================================== */
  function updateCapPlan() {
    const tier = document.getElementById('ch10CapTier').value;
    const mon = Number(document.getElementById('ch10Monthly').value);
    const hor = document.getElementById('ch10Horizon').value;

    const plans = {
      tiny: { title: 'استراتژی ۵۰ تا ۲۰۰ دالر: اولویت = حفظ سرمایه + کسب درآمد و یادگیری!', alloc: '۶۵٪ بیت‌کوین/اتریوم • ۳۵٪ USDT ذخیره • ۰٪ اهرم پرریسک', note: 'در این مرحله با ترید عجولانه ثروتمند نمی‌شوید! روی شبکه‌های ارزان (BEP20 / Arbitrum)، تست‌نت‌های معتبر و ساخت مهارت واقعی تمرکز کنید.' },
      small: { title: 'استراتژی ۲۰۰ تا ۱,۰۰۰ دالر: ساخت پایه محکم و انضباط!', alloc: '۵۰٪ BTC • ۲۵٪ ETH • ۲۰٪ USDT • ۵٪ آزمایش/یادگیری', note: 'بهترین فرصت برای تمرین خرید Spot، نوشتن ژورنال واقعی، و دوری کامل از اهرم بالا تا ۶ ماه اول.' },
      mid: { title: 'استراتژی ۱,۰۰۰ تا ۵,۰۰۰ دالر: تقسیم گاوصندوق و معامله!', alloc: '۷۰٪ نگهداری سرد (BTC/ETH) • ۲۰٪ نقد/دیفای معتبر • ۱۰٪ ترید یا آلت‌کوین باکیفیت', note: 'حتماً ساختار ۳ کیف پول (فصل ۲) را اجرا کنید و بکاپ دو نسخه یا فلزی بسازید!' },
      large: { title: 'استراتژی بالای ۵,۰۰۰ دالر: امنیت نظامی و حفظ ثروت!', alloc: '۷۵٪ سرد سخت‌افزاری (Trezor/Ledger + Passphrase) • ۱۵٪ ذخیره استیبل‌کوین • ۱۰٪ فرصت‌های بررسی‌شده', note: 'در این سطح اولویت اول «نباختن» است. هرگز روی یک صرافی متمرکز بیش از ۱۵٪ سرمایه نگذارید و طرح میراث دیجیتال خانوادگی داشته باشید.' }
    };
    const p = plans[tier];
    const yrAdd = mon * 12 * (hor === 'short' ? 1 : hor === 'mid' ? 2 : 3);
    document.getElementById('ch10PlanOut').innerHTML = `
      <span class="chip chip-emerald" style="margin-bottom:8px">${p.title}</span>
      <p style="font-size:0.88rem;font-weight:700;margin-bottom:8px">تقسیم پیشنهادی: ${p.alloc}</p>
      <p style="font-size:0.85rem;color:var(--text-secondary);margin-bottom:8px">${p.note}</p>
      ${mon > 0 ? `<div class="chip chip-blue">اثر پس‌انداز منظم: حدود $${yrAdd.toLocaleString()} سرمایه جدید در افق انتخابی شما (قبل از رشد بازار!)</div>` : ''}
    `;
  }
  ['ch10CapTier', 'ch10Monthly', 'ch10Horizon'].forEach(id => document.getElementById(id).addEventListener('change', updateCapPlan));
  updateCapPlan();

  /* =====================================================================
     TOOL #4: 90-Day Interactive Action Plan
  ===================================================================== */
  const planGroups = [
    ['ماه اول (روز ۱–۳۰): زیرساخت و امنیت ضدضربه', [
      ['p1', 'ساخت کیف پول غیرامانی از سایت رسمی + نوشتن ۲ نسخه کاغذی ۱۲ کلمه'],
      ['p2', 'انجام تست بازیابی با ۵ دالر قبل از واریز مبلغ اصلی'],
      ['p3', 'فعال‌سازی Authenticator (نه SMS) و Anti-Phishing Code روی صرافی'],
      ['p4', 'تفکیک ساختار ۳ کیف پول (گاوصندوق، عملیاتی، خط مقدم)'],
      ['p5', 'تمرین بررسی یک TXID واقعی در tronscan.org و mempool.space']
    ]],
    ['ماه دوم (روز ۳۱–۶۰): تحلیل، آن‌چین و تمرین بدون طمع', [
      ['p6', 'ساخت یک چارت تمیز BTC/USDT در TradingView (بدون شلوغ‌کاری)'],
      ['p7', 'تمرین رسم S/R Zones، BOS/CHoCH و واگرایی RSI به صورت هفتگی'],
      ['p8', 'شروع روتین ۵ دقیقه‌ای رایگان آن‌چین (DeFiLlama + Coinglass)'],
      ['p9', 'پر کردن قانون‌نامه شخصی (Playbook) در درس ۱۰.۲'],
      ['p10', 'انجام حداقل ۱۰ معامله کوچک یا کاغذی و ثبت همه در ژورنال']
    ]],
    ['ماه سوم (روز ۶۱–۹۰): بهینه‌سازی و سیستم پایدار', [
      ['p11', 'مرور آمار ژورنال: بررسی اینکه کدام احساس بیشترین ضرر را زده'],
      ['p12', 'اجرای کامل بررسی مجوزهای قدیمی در revoke.cash'],
      ['p13', 'ارزیابی مجدد ۲ پروژه با امتیازدهنده DYOR و Token Unlocks'],
      ['p14', 'تنظیم و مرور برنامه پس‌انداز DCA ماهانه روی BTC/ETH'],
      ['p15', 'قبولی در آزمون بزرگ نهایی و ذخیره PDF گواهی پایان دوره']
    ]]
  ];
  function renderPlan90() {
    document.getElementById('ch10Plan90Wrap').innerHTML = planGroups.map(([title, items]) => `
      <div class="ch10-card" style="margin-bottom:14px">
        <h4 style="color:var(--blue);margin-bottom:10px">${title}</h4>
        <div style="display:flex;flex-direction:column;gap:8px">
          ${items.map(([id, text]) => `
            <div class="mission-row ${ch10PlanDone.has(id) ? 'done' : ''}" data-p90="${id}">
              <div class="check-box"><svg class="icon icon-sm" style="width:14px;height:14px;stroke-width:3"><use href="#i-check"></use></svg></div>
              <div class="m-title" style="font-size:0.87rem;font-weight:700">${text}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `).join('');
    view.querySelectorAll('[data-p90]').forEach(r => r.addEventListener('click', () => {
      const id = r.dataset.p90;
      if (ch10PlanDone.has(id)) ch10PlanDone.delete(id); else ch10PlanDone.add(id);
      localStorage.setItem(CH10_KEYS.plan90, JSON.stringify([...ch10PlanDone]));
      renderPlan90();
    }));
    const pct = Math.round((ch10PlanDone.size / 15) * 100);
    document.getElementById('ch10PlanPct').textContent = _toFa(pct) + '٪';
    document.getElementById('ch10PlanBar').style.width = pct + '%';
  }
  renderPlan90();

  /* =====================================================================
     12-Point Master Anti-Scam Shield
  ===================================================================== */
  const shieldLaws = [
    ['s1', '۱. ۱۲/۲۴ کلمه بازیابی فقط آفلاین (هرگز گالری/تلگرام)'],
    ['s2', '۲. دانلود کیف پول فقط از سایت یا استور رسمی (نه APK تلگرامی)'],
    ['s3', '۳. تست انتقال کوچک قبل از ارسال مبلغ بزرگ به آدرس جدید'],
    ['s4', '۴. بررسی اول، وسط و آخر آدرس (ضد Address Poisoning)'],
    ['s5', '۵. چک کردن یکسان بودن شبکه + وارد کردن Memo در صورت نیاز'],
    ['s6', '۶. رد کردن هر پرداخت شخص ثالث یا خارج از Escrow در P2P'],
    ['s7', '۷. اعتماد فقط به موجودی واقعی داخل بانک و TXID اکسپلورر'],
    ['s8', '۸. بررسی دوره‌ای و ابطال مجوزهای اضافی در revoke.cash'],
    ['s9', '۹. بی‌اعتمادی ۱۰۰٪ به هر وعده سود تضمینی یا دو برابر شدن پول'],
    ['s10', '۱۰. دوری از کلاهبرداران Recovery Scam پس از خطا یا هک'],
    ['s11', '۱۱. استفاده از کیف پول خط مقدم (Burner) برای ایردراپ و تست'],
    ['s12', '۱۲. فعال بودن Authenticator و Anti-Phishing Code روی صرافی']
  ];
  function renderShield() {
    document.getElementById('ch10ShieldGrid').innerHTML = shieldLaws.map(([id, text]) => `
      <div class="ch10-shield-item ${ch10ShieldOn.has(id) ? 'ok' : ''}" data-sh="${id}">
        <svg class="icon icon-sm" style="margin-top:2px"><use href="#${ch10ShieldOn.has(id) ? 'i-check-circle' : 'i-shield'}"></use></svg>
        <span>${text}</span>
      </div>
    `).join('');
    view.querySelectorAll('[data-sh]').forEach(el => el.addEventListener('click', () => {
      const id = el.dataset.sh;
      if (ch10ShieldOn.has(id)) ch10ShieldOn.delete(id); else ch10ShieldOn.add(id);
      localStorage.setItem(CH10_KEYS.shield, JSON.stringify([...ch10ShieldOn]));
      renderShield();
    }));
    document.getElementById('ch10ShieldBadge').textContent = `آمادگی امنیتی: ${_toFa(ch10ShieldOn.size)} از ۱۲`;
  }
  renderShield();

  /* =====================================================================
     7 Timeless Pro Secrets
  ===================================================================== */
  const ch10Secrets = [
    ['روتین مرور هفتگی یک‌شنبه شب (Sunday Review)', '۳۰ دقیقه آرامش در هفته بهتر از ۶ ساعت نگاه عصبی در روز', 'هفته‌ای یک بار تایم‌فریم 1W و 1D بیت‌کوین، ETH و سبدتان را مرور کنید، نواحی کلیدی هفته را بکشید، ژورنال را آپدیت کنید و کل هفته را با ذهن آرام دنبال کنید.'],
    ['ثروت واقعی در بازار نزولی ساخته می‌شود', 'جایی که همه می‌روند، صبورها جمع می‌کنند', 'کسی که در اوج اخبار مثبت می‌خرد معمولاً دیر می‌رسد. کسانی که در دوره‌های بی‌حوصله و ترسناک آرام‌آرام روی بیت‌کوین و پروژه‌های درجه‌یک DCA می‌کنند، بیشترین آرامش و بازده چرخه بعدی را می‌گیرند.'],
    ['برنامه خروج را در بازار خنثی بنویسید، نه در اوج طمع!', 'چرا خیلی‌ها در اوج سود هم چیزی نقد نمی‌کنند؟', 'وقتی همه دوروبرتان می‌گویند «بیت‌کوین الان ۵۰۰ هزار می‌شود!»، مغز اجازه فروش نمی‌دهد. دقیقاً همین امروز بنویسید در چه پله‌هایی ۲۵٪ / ۲۵٪ سودتان را به استیبل‌کوین یا دارایی واقعی تبدیل می‌کنید.'],
    ['هر ضرر کوچک یک شهریه دانشگاه است', 'وقتی اشتباه را ثبت کنید، دیگر تکرار نمی‌شود', 'اگر یک اشتباه ۵۰ دلاری را در ژورنال تحلیل کنید و ریشه‌اش را برطرف نمایید، آن ۵۰ دالر جلوی ضرر ۵,۰۰۰ دلاری در آینده را می‌گیرد!'],
    ['خواب کافی و دوری از چارت‌های شبانه', 'مغز خسته بزرگ‌ترین دشمن حساب شماست', 'چارت ۲۴ ساعته است؛ هیچ‌وقت نیمه‌شب یا با عصبانیت و خستگی معامله باز نکنید. فرصت‌های بازار هر هفته تکرار می‌شوند.'],
    ['بزرگ‌ترین دارایی شما خودِ مهارت شماست', 'پول ممکن است کم و زیاد شود، مهارت می‌ماند', 'درک بلاکچین، تحلیل داده، امنیت سایبری و مدیریت مالی مهارتی است که در هیچ شرایطی از شما گرفته نمی‌شود.'],
    ['مانور امنیتی سالانه (Annual Security Drill)', 'سالی یک بار کاغذ بکاپ و مجوزها را چک کنید', 'سالی یک بار مطمئن شوید نوشته‌های کاغذ بکاپ خوانا هستند، آدرس‌های قدیمی revoke شده‌اند و طرح اضطراری خانوادگی هنوز معتبر است.']
  ];
  document.getElementById('ch10SecretsWrap').innerHTML = ch10Secrets.map(([t, s, body], i) => `
    <div class="secret-card ${i === 0 ? 'open' : ''}">
      <button class="secret-btn">
        <div style="display:flex;align-items:center;gap:12px">
          <span class="secret-num">${_toFa(i + 1)}</span>
          <div><strong style="display:block;font-size:0.95rem">${t}</strong><span style="font-size:0.8rem;color:var(--text-muted)">${s}</span></div>
        </div>
        <svg class="icon icon-sm" style="color:var(--amber)"><use href="#i-chevron-down"></use></svg>
      </button>
      <div class="secret-body"><div class="secret-tip">${body}</div></div>
    </div>
  `).join('');
  view.querySelectorAll('.secret-btn').forEach(b => b.addEventListener('click', () => b.closest('.secret-card').classList.toggle('open')));

  /* =====================================================================
     Live 10-Chapter Mastery Aggregator
  ===================================================================== */
  const chConfig = [
    { id: 1, name: 'مبانی و بلاکچین', lk: 'crypto_v2_ch1_lessons', lt: 9, mk: 'crypto_v2_ch1_missions', mt: 5, qk: 'crypto_v2_ch1_quiz_best' },
    { id: 2, name: 'کیف پول و امنیت', lk: 'crypto_v2_ch2_lessons', lt: 10, mk: 'crypto_v2_ch2_missions', mt: 8, qk: 'crypto_v2_ch2_quiz_best' },
    { id: 3, name: 'شبکه‌ها و گس‌فی', lk: 'crypto_v2_ch3_lessons', lt: 10, mk: 'crypto_v2_ch3_missions', mt: 8, qk: 'crypto_v2_ch3_quiz_best' },
    { id: 4, name: 'صرافی و P2P', lk: 'crypto_v2_ch4_lessons', lt: 10, mk: 'crypto_v2_ch4_missions', mt: 8, qk: 'crypto_v2_ch4_quiz_best' },
    { id: 5, name: 'مدیریت سرمایه و روان', lk: 'crypto_v2_ch5_lessons', lt: 10, mk: 'crypto_v2_ch5_missions', mt: 8, qk: 'crypto_v2_ch5_quiz_best' },
    { id: 6, name: 'تحلیل تکنیکال عملی', lk: 'crypto_v2_ch6_lessons', lt: 12, mk: 'crypto_v2_ch6_missions', mt: 10, qk: 'crypto_v2_ch6_quiz_best' },
    { id: 7, name: 'تحلیل آن‌چین و نهنگ', lk: 'crypto_v2_ch7_lessons', lt: 10, mk: 'crypto_v2_ch7_missions', mt: 8, qk: 'crypto_v2_ch7_quiz_best' },
    { id: 8, name: 'دیفای و استیبل‌کوین', lk: 'crypto_v2_ch8_lessons', lt: 10, mk: 'crypto_v2_ch8_missions', mt: 8, qk: 'crypto_v2_ch8_quiz_best' },
    { id: 9, name: 'DYOR و ایردراپ', lk: 'crypto_v2_ch9_lessons', lt: 10, mk: 'crypto_v2_ch9_missions', mt: 8, qk: 'crypto_v2_ch9_quiz_best' },
    { id: 10, name: 'سیستم شخصی و گواهی', lk: 'crypto_v2_ch10_lessons', lt: 10, mk: 'crypto_v2_ch10_plan90', mt: 15, qk: 'crypto_v2_ch10_quiz_best' }
  ];

  function calcGlobalStats() {
    let totalL = 0, doneL = 0, qSum = 0, qCnt = 0;
    const rows = chConfig.map(c => {
      const lArr = JSON.parse(localStorage.getItem(c.lk) || '[]');
      const mArr = JSON.parse(localStorage.getItem(c.mk) || '[]');
      const qRaw = localStorage.getItem(c.qk);
      const qNum = qRaw !== null ? Number(qRaw) : null;
      totalL += c.lt; doneL += Math.min(c.lt, lArr.length);
      if (qNum !== null) { qSum += qNum; qCnt++; }
      const pct = Math.round((Math.min(c.lt, lArr.length) / c.lt) * 100);
      return { ...c, lDone: lArr.length, mDone: mArr.length, qNum, pct };
    });
    const overallPct = Math.round((doneL / totalL) * 100);
    const avgQuiz = qCnt ? Math.round(qSum / qCnt) : 0;
    return { rows, overallPct, avgQuiz, qCnt, doneL, totalL };
  }

  function renderMasterScorecard() {
    const { rows, overallPct, avgQuiz, qCnt, doneL, totalL } = calcGlobalStats();
    document.getElementById('ch10MasterKpis').innerHTML = `
      <div class="ch10-stat"><div class="lbl">پیشرفت کل دوره ۰ تا ۱۰۰</div><div class="num" style="color:var(--blue)">${_toFa(overallPct)}٪</div></div>
      <div class="ch10-stat"><div class="lbl">کل درس‌های تکمیل‌شده</div><div class="num" style="color:var(--emerald)">${_toFa(doneL)} / ${_toFa(totalL)}</div></div>
      <div class="ch10-stat"><div class="lbl">میانگین آزمون‌ها (${_toFa(qCnt)} فصل)</div><div class="num" style="color:var(--amber)">${qCnt ? _toFa(avgQuiz) + '٪' : '—'}</div></div>
    `;
    document.getElementById('ch10MasterTableBody').innerHTML = rows.map(r => `
      <tr>
        <td><strong>فصل ${_toFa(r.id)}:</strong> ${r.name}</td>
        <td class="mono">${r.lDone} / ${r.lt} (${r.pct}%)</td>
        <td class="mono">${r.mDone} / ${r.mt}</td>
        <td class="mono">${r.qNum !== null ? r.qNum + '%' : 'ثبت نشده'}</td>
        <td><span class="chip ${r.pct === 100 ? 'chip-emerald' : r.pct > 0 ? 'chip-blue' : 'chip-muted'}">${r.pct === 100 ? 'تکمیل' : r.pct > 0 ? 'در حال انجام' : 'شروع‌نشده'}</span></td>
      </tr>
    `).join('');
  }
  document.getElementById('ch10RefreshMaster').addEventListener('click', () => { renderMasterScorecard(); _toast('کارنامه به‌روزرسانی شد'); });
  renderMasterScorecard();

  /* =====================================================================
     Grand Final Exam (12 Questions covering ALL 10 chapters)
  ===================================================================== */
  const ch10QuizData = [
    ['در بلاکچین، تغییر یک حرف در متن بلاک اول چه اثری دارد؟', ['هیچ اثری', 'هش همان بلاک و زنجیره بلاک‌های بعدی نامعتبر می‌شود', 'کارمزد صفر می‌شود', 'فقط رنگ عوض می‌شود'], 1, 'فصل ۱: پیوند رمزنگاری هش تمام بلاک‌ها را به هم زنجیر می‌کند.'],
    ['اگر اپلیکیشن کیف پول غیرامانی را از گوشی پاک کنید، پولتان چه می‌شود؟', ['پاک می‌شود', 'روی بلاکچین سالم می‌ماند و با ۱۲/۲۴ کلمه برمی‌گردد', 'به بانک می‌رود', 'نصف می‌شود'], 1, 'فصل ۲: ارزها روی بلاکچین هستند، نه داخل گوشی.'],
    ['کدام روش یک کیف پول را بدون لو رفتن ۱۲ کلمه خالی می‌کند؟', ['تایید مجوز نامحدود (Unlimited Approval / Permit) روی سایت مخرب', 'دادن آدرس عمومی', 'استفاده از Watch-Only', 'دیدن قیمت'], 0, 'فصل ۲: همیشه مجوزهای اضافی را در revoke.cash باطل کنید.'],
    ['هنگام واریز USDT روی شبکه TON به یک صرافی، فراموش کردن چه چیزی باعث معطل شدن پول می‌شود؟', ['ایموجی', 'کد Memo / Tag', 'پسورد ایمیل', 'فیلترشکن'], 1, 'فصل ۳: صرافی‌ها از Memo برای شناسایی صاحب واریزی در آدرس مشترک استفاده می‌کنند.'],
    ['چرا دکمه Convert در صرافی برای معاملات مکرر گران‌تر از Spot Limit تمام می‌شود؟', ['چون اسپرد پنهان بسیار بالاتری نسبت به کارمزد ۰.۱٪ اسپات دارد', 'چون کارمزد ندارد', 'چون اینترنت بیشتر می‌خواهد', 'هیچ فرقی ندارد'], 0, 'فصل ۴: همیشه تا جای ممکن از سفارش Limit در بخش Spot استفاده کنید.'],
    ['اگر کسی در P2P پول را از حساب بانکی فرد دیگری (غیر هم‌نام) بفرستد چه کار کنید؟', ['فوراً Release کنید', 'رد کنید و به پشتیبانی اطلاع دهید (خطر فریز و کلاهبرداری مثلثی)', 'تلفن خود را خاموش کنید', 'به تلگرام بروید'], 1, 'فصل ۴: هم‌نام بودن حساب بانکی با نام احراز هویت در صرافی قانون طلایی P2P است.'],
    ['حساب شما ۵۰٪ افت کرده است؛ چند درصد سود برای برگشت به نقطه صفر لازم است؟', ['۵۰٪', '۷۵٪', '۱۰۰٪', '۲۵٪'], 2, 'فصل ۵: ریاضی ضرر نامتقارن است؛ از ۵۰۰ به ۱۰۰۰ دقیقاً ۱۰۰٪ سود لازم است.'],
    ['تفاوت اصلی BOS و CHoCH در تحلیل ساختار بازار چیست؟', ['BOS ادامه روند فعلی را تایید می‌کند؛ CHoCH نشانه اولین تغییر جهت است', 'هر دو یکسانند', 'CHoCH یک اندیکاتور است', 'فقط در ۵ دقیقه کار می‌کنند'], 0, 'فصل ۶: شکست هم‌جهت = BOS؛ شکست مخالف آخرین سقف/کف = CHoCH.'],
    ['رشد همزمان قیمت + رکورد زدن Open Interest + Funding Rate خیلی مثبت (+0.09%) چه هشداری می‌دهد؟', ['صعود بی‌نهایت', 'خطر Long Squeeze و ریزش تند لیکوییدیشن', 'کاهش کارمزد', 'بدون ریسک'], 1, 'فصل ۷: شلوغی اهرم‌های لانگ بازار را بسیار شکننده می‌کند.'],
    ['چه زمانی ضرر ناپایدار (Impermanent Loss) در استخر نقدینگی به حداکثر می‌رسد؟', ['وقتی دو ارز هم‌قیمت بمانند', 'وقتی نسبت قیمت دو ارز داخل استخر شدیداً تغییر کند', 'وقتی هیچ کس معامله نکند', 'در کیف پول سرد'], 1, 'فصل ۸: در جفت‌های هم‌قیمت مثل USDC/USDT ضرر ناپایدار نزدیک صفر است.'],
    ['اگر ۱۵٪ عرضه در گردش باشد و ۱۵٪ دیگر آزاد (Unlock) شود، تورم لحظه‌ای بازار چقدر است؟', ['۱۵٪', '۱۰۰٪ (دو برابر شدن عرضه!)', '۵٪', 'صفر'], 1, 'فصل ۹: همیشه درصد Unlock را با عرضه فعلی در گردش مقایسه کنید، نه فقط عرضه کل.'],
    ['بزرگ‌ترین مزیت داشتن یک «ژورنال معاملات واقعی» چیست؟', ['زیبایی صفحه', 'کشف الگوهای رفتاری و احساسی که سود یا ضرر می‌سازند تا سیستم بهبود یابد', 'حذف نیاز به Stop-Loss', 'تضمین ۱۰۰٪ برد'], 1, 'فصل ۱۰: چیزی را که اندازه‌گیری نکنید نمی‌توانید بهتر کنید!']
  ];
  let c10QAns = {}, c10QGraded = false;
  function renderCh10Quiz() {
    document.getElementById('ch10QuizWrap').innerHTML = ch10QuizData.map(([q, opts, ans, exp], qi) => `
      <div class="quiz-card">
        <div style="font-weight:800;font-size:0.92rem"><span class="chip chip-rose" style="margin-left:8px">${_toFa(qi + 1)}</span>${q}</div>
        <div class="quiz-opts">
          ${opts.map((o, oi) => {
            let c = 'quiz-opt';
            if (!c10QGraded && c10QAns[qi] === oi) c += ' selected';
            if (c10QGraded && oi === ans) c += ' correct';
            else if (c10QGraded && c10QAns[qi] === oi && oi !== ans) c += ' wrong';
            return `<button class="${c}" data-c10qi="${qi}" data-c10oi="${oi}" ${c10QGraded ? 'disabled' : ''}>${o}</button>`;
          }).join('')}
        </div>
        <div class="quiz-exp ${c10QGraded ? 'show' : ''}"><strong>توضیح:</strong> ${exp}</div>
      </div>
    `).join('');
    view.querySelectorAll('.quiz-opt').forEach(b => b.addEventListener('click', () => {
      if (c10QGraded) return;
      c10QAns[Number(b.dataset.c10qi)] = Number(b.dataset.c10oi);
      renderCh10Quiz();
    }));
  }
  document.getElementById('ch10GradeQuiz').addEventListener('click', () => {
    if (Object.keys(c10QAns).length < ch10QuizData.length) return _toast('لطفاً به همه ۱۲ سوال پاسخ دهید');
    c10QGraded = true; renderCh10Quiz();
    const correct = ch10QuizData.filter((q, i) => c10QAns[i] === q[2]).length;
    const pct = Math.round((correct / ch10QuizData.length) * 100);
    const prev = Number(localStorage.getItem(CH10_KEYS.quizBest) || 0);
    if (pct > prev) localStorage.setItem(CH10_KEYS.quizBest, String(pct));
    if (pct >= 80) {
      ch10PlanDone.add('p15');
      localStorage.setItem(CH10_KEYS.plan90, JSON.stringify([...ch10PlanDone]));
      renderPlan90();
    }
    document.getElementById('ch10QuizBanner').classList.add('show');
    document.getElementById('ch10QuizTitle').textContent = pct >= 80 ? 'تبریک بزرگ! آزمون جامع ۰ تا ۱۰۰ را با موفقیت پشت سر گذاشتید' : 'توضیحات را مرور کنید و دوباره امتحان دهید';
    document.getElementById('ch10QuizDesc').textContent = `${_toFa(correct)} پاسخ درست از ${_toFa(ch10QuizData.length)} سوال.`;
    document.getElementById('ch10QuizPct').textContent = _toFa(pct) + '٪';
    document.getElementById('ch10QuizPct').style.color = pct >= 80 ? 'var(--emerald)' : 'var(--amber)';
    renderCertificate();
  });
  document.getElementById('ch10ResetQuiz').addEventListener('click', () => {
    c10QAns = {}; c10QGraded = false;
    document.getElementById('ch10QuizBanner').classList.remove('show');
    renderCh10Quiz();
  });
  renderCh10Quiz();

  /* =====================================================================
     TOOL #5: Printable / PDF Certificate with SHA-256 ID
  ===================================================================== */
  function renderCertificate() {
    const savedName = localStorage.getItem(CH10_KEYS.certName) || '';
    const input = document.getElementById('ch10CertNameInput');
    if (!input.value && savedName) input.value = savedName;
    const name = input.value.trim() || 'دانشجوی گرامی آکادمی کریپتو';
    const today = new Date().toISOString().slice(0, 10);
    const { overallPct, avgQuiz, qCnt } = calcGlobalStats();
    const certId = 'DCA-' + _hash(name + '|' + today + '|' + overallPct).slice(0, 10).toUpperCase();

    document.getElementById('ch10CertDisplayName').textContent = name;
    document.getElementById('ch10CertDate').textContent = today;
    document.getElementById('ch10CertScore').textContent = `${qCnt ? avgQuiz + '% avg' : overallPct + '% done'}`;
    document.getElementById('ch10CertId').textContent = certId;
  }
  document.getElementById('ch10GenCertBtn').addEventListener('click', () => {
    const name = document.getElementById('ch10CertNameInput').value.trim();
    if (name) localStorage.setItem(CH10_KEYS.certName, name);
    renderCertificate();
    _toast('گواهی با نام شما به‌روزرسانی شد');
  });
  document.getElementById('ch10PrintCertBtn').addEventListener('click', () => {
    renderCertificate();
    window.print();
  });
  renderCertificate();

  // Init
  renderCh10Tabs();
  renderCh10Footers();
  updateCh10Progress();
})();