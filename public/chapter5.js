/* =====================================================================
   Dari Crypto Academy — Chapter 5: Risk Management, Psychology & Survival
   Modular auto-loaded workspace (10 deep lessons, 5 unique interactive
   labs/visualizers, live SVG equity curve, 4 emotion-trap mockups,
   7 mindset secrets, 8 missions, 8-question scenario exam).
   Zero emojis — crisp inline SVG vector icons & illustrations only.
===================================================================== */
(function () {
  'use strict';

  const CH5_KEYS = {
    lessons: 'crypto_v2_ch5_lessons',
    missions: 'crypto_v2_ch5_missions',
    quizBest: 'crypto_v2_ch5_quiz_best'
  };

  const _toFa = v => (typeof window.toFa === 'function' ? window.toFa(v) : String(v).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]));
  const _toast = msg => (typeof window.toast === 'function' ? window.toast(msg) : console.log(msg));

  // Chapter 5 scoped styles (clean in both Light & Dark mode)
  const style = document.createElement('style');
  style.textContent = `
    .ch5-grid-2 {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 14px;
      margin-top: 14px;
    }
    .ch5-grid-3 {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 12px;
      margin-top: 14px;
    }
    .ch5-card {
      background: var(--bg-subtle);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      padding: 18px 20px;
      line-height: 1.76;
    }
    .ch5-card h4 { font-size: 0.96rem; font-weight: 800; margin-bottom: 6px; }
    .ch5-card ul { padding-right: 18px; color: var(--text-secondary); font-size: 0.85rem; }
    .ch5-card li { margin-bottom: 5px; }
    .ch5-slider {
      width: 100%;
      accent-color: var(--blue);
      cursor: pointer;
      height: 6px;
    }
    .ch5-stat-box {
      background: var(--bg-surface);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 14px;
      text-align: center;
    }
    .ch5-stat-box .lbl { font-size: 0.76rem; color: var(--text-muted); margin-bottom: 4px; }
    .ch5-stat-box .num { font-family: var(--font-mono); font-size: 1.32rem; font-weight: 900; }
    .ch5-range-labels {
      display: flex;
      justify-content: space-between;
      font-size: 0.74rem;
      color: var(--text-muted);
      margin-top: 4px;
    }
    .ch5-archetype-q {
      background: var(--bg-surface);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 15px 16px;
      margin-bottom: 12px;
    }
    .ch5-arch-opt {
      display: block;
      width: 100%;
      padding: 9px 12px;
      margin-top: 7px;
      border-radius: 10px;
      border: 1px solid var(--border);
      background: var(--bg-subtle);
      color: var(--text-secondary);
      font-family: inherit;
      font-size: 0.84rem;
      text-align: right;
      cursor: pointer;
      transition: all 0.16s ease;
    }
    .ch5-arch-opt:hover { border-color: var(--blue-border); color: var(--text-primary); }
    .ch5-arch-opt.active {
      border-color: var(--blue);
      background: var(--blue-soft);
      color: var(--blue);
      font-weight: 700;
    }
    .ch5-alloc-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 10px 12px;
      border-radius: 11px;
      background: var(--bg-surface);
      border: 1px solid var(--border);
      margin-bottom: 8px;
      font-size: 0.86rem;
    }
    .ch5-dot {
      width: 12px;
      height: 12px;
      border-radius: 4px;
      display: inline-block;
      margin-left: 8px;
      flex-shrink: 0;
    }
    .ch5-eq-wrap {
      background: var(--bg-surface);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 14px;
      margin-top: 14px;
    }
    .ch5-eq-wrap svg { width: 100%; height: auto; display: block; }
    .ch5-table-wrap {
      overflow-x: auto;
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      background: var(--bg-surface);
      margin-bottom: 16px;
    }
    .ch5-table {
      width: 100%;
      border-collapse: collapse;
      min-width: 560px;
      font-size: 0.84rem;
    }
    .ch5-table th, .ch5-table td {
      padding: 11px 14px;
      text-align: right;
      border-bottom: 1px solid var(--border);
    }
    .ch5-table thead th {
      background: var(--bg-subtle);
      color: var(--text-muted);
      font-weight: 800;
      font-size: 0.78rem;
    }
    .ch5-table tbody tr:last-child td { border-bottom: none; }
    @media (max-width: 720px) {
      .ch5-grid-2, .ch5-grid-3 { grid-template-columns: 1fr; }
    }
  `;
  document.head.appendChild(style);

  // Extra crisp SVG icons for Chapter 5
  const svgSprite = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svgSprite.setAttribute('style', 'display:none');
  svgSprite.innerHTML = `
    <symbol id="i-ch5-brain" viewBox="0 0 24 24"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z"/></symbol>
    <symbol id="i-ch5-pie" viewBox="0 0 24 24"><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/></symbol>
    <symbol id="i-ch5-activity" viewBox="0 0 24 24"><path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/></symbol>
    <symbol id="i-ch5-compass" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></symbol>
    <symbol id="i-ch5-trend-down" viewBox="0 0 24 24"><polyline points="22 17 13.5 8.5 8.5 13.5 2 7"/><polyline points="16 17 22 17 22 11"/></symbol>
  `;
  document.body.prepend(svgSprite);

  const ch5Lessons = [
    { title: 'قانون بقا و چرا ۹۰٪ می‌بازند', icon: 'i-shield' },
    { title: 'ریاضی بی‌رحم ضرر', icon: 'i-ch5-trend-down' },
    { title: 'ماشین‌حساب حجم و اهرم', icon: 'i-target' },
    { title: 'چرخه طمع و ترس بازار', icon: 'i-ch5-brain' },
    { title: 'شبیه‌ساز ۲۰ معامله', icon: 'i-ch5-activity' },
    { title: 'سبدچینی و DCA واقعی', icon: 'i-ch5-pie' },
    { title: 'تست تیپ معامله‌گر شما', icon: 'i-ch5-compass' },
    { title: '۷ راز ذهنی حرفه‌ای‌ها', icon: 'i-sparkles' },
    { title: 'تله‌های احساسی و ۸ تمرین', icon: 'i-alert' },
    { title: 'آزمون جامع فصل ۵', icon: 'i-award' }
  ];

  let ch5Current = 0;
  let ch5DoneLessons = new Set(JSON.parse(localStorage.getItem(CH5_KEYS.lessons) || '[]'));
  let ch5DoneMissions = new Set(JSON.parse(localStorage.getItem(CH5_KEYS.missions) || '[]'));

  const contentPad = document.querySelector('.content-pad');
  const view = document.createElement('section');
  view.className = 'view';
  view.id = 'viewChapter5';

  view.innerHTML = `
    <div class="chapter-header-card">
      <div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <span class="chip chip-rose">فصل ۵ از ۱۰ • ستون اصلی موفقیت</span>
          <span class="chip chip-emerald" id="ch5StatusBadge">فرمول بقا</span>
        </div>
        <h1>مدیریت سرمایه، روان‌شناسی بازار و فرمول بقای حرفه‌ای‌ها</h1>
      </div>
      <div style="min-width:210px">
        <div style="display:flex;justify-content:space-between;font-size:0.8rem;font-weight:700;margin-bottom:6px">
          <span>پیشرفت فصل پنجم</span>
          <span id="ch5ProgressText">۰٪</span>
        </div>
        <div class="bar-track"><div class="bar-fill" id="ch5ProgressBar" style="width:0%"></div></div>
      </div>
    </div>

    <div class="lesson-tabs-strip" id="ch5TabsStrip"></div>

    <!-- ============================================================
         LESSON 5.1: Why 90% Lose Even With Good Analysis
    ============================================================ -->
    <div class="lesson-panel active" data-ch5-panel="0">
      <div class="lesson-head">
        <span class="chip chip-rose">درس ۱ از ۱۰ • حقیقت تلخ اما نجات‌بخش</span>
        <h2>چرا ۹۰٪ تازه‌کارها حتی با سیگنال خوب هم می‌بازند؟</h2>
        <p>اکثر مردم فکر می‌کنند تفاوت برنده و بازنده در «پیش‌بینی جادویی بازار» است. حقیقت کاملاً برعکس است: دو نفر دقیقاً با همان تحلیل می‌توانند یکی سود کند و دیگری کل حسابش را صفر کند — تنها تفاوت در <strong>مدیریت سرمایه</strong> است!</p>
      </div>

      <!-- Bespoke SVG Comparison Chart: Survivor vs Gambler -->
      <div class="illustration-box">
        <svg viewBox="0 0 760 210" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="34" y="20" width="700" height="156" rx="14" fill="var(--bg-surface)" stroke="var(--border)"/>
          <!-- Horizontal gridlines -->
          <path d="M52 58H716M52 98H716M52 138H716" stroke="var(--border)" stroke-dasharray="4 4"/>
          <text x="48" y="62" text-anchor="end" font-family="JetBrains Mono" font-size="10" fill="var(--text-muted)">$1.4k</text>
          <text x="48" y="102" text-anchor="end" font-family="JetBrains Mono" font-size="10" fill="var(--text-muted)">$1.0k</text>
          <text x="48" y="142" text-anchor="end" font-family="JetBrains Mono" font-size="10" fill="var(--text-muted)">$0.4k</text>

          <!-- Trader B (Pro: 1.5% risk, R:R 1:2) -->
          <path d="M62 98 L135 104 L210 110 L285 92 L360 76 L435 82 L510 66 L585 52 L695 44" stroke="#059669" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="695" cy="44" r="5.5" fill="#059669"/>
          <text x="580" y="38" font-family="Vazirmatn" font-size="11.5" font-weight="800" fill="#059669">حرفه‌ای (ریسک ۱.۵٪ در هر معامله)</text>

          <!-- Trader A (Gambler: 25% risk / All-in) -->
          <path d="M62 98 L135 72 L210 118 L285 138 L360 154 L435 164 L510 168 L695 170" stroke="#e11d48" stroke-width="3.5" stroke-dasharray="7 4" stroke-linecap="round"/>
          <circle cx="695" cy="170" r="5.5" fill="#e11d48"/>
          <text x="360" y="162" font-family="Vazirmatn" font-size="11.5" font-weight="800" fill="#e11d48">قمارباز (ریسک ۲۵٪ یا اهرم بالا — صفر شدن!)</text>

          <text x="384" y="198" text-anchor="middle" font-family="Vazirmatn" font-size="11.5" fill="var(--text-muted)">هر دو معامله‌گر دقیقاً ۵۰٪ معاملات را بردند و ۵۰٪ را باختند!</text>
        </svg>
      </div>

      <div class="ch5-grid-2">
        <div class="ch5-card" style="border-color:var(--emerald-border)">
          <h4>قانون اول: «پول زندگی» و «سرمایه ریسک» را جدا کنید</h4>
          <p style="font-size:0.86rem;color:var(--text-secondary)">
            هرگز پول کرایه خانه، قرض، هزینه درمان یا مخارج ماهانه فامیل را وارد کریپتو نکنید! وقتی با پول حیاتی معامله می‌کنید، با اولین افت ۵٪ قلبتان می‌لرزد و درست در کف بازار از ترس می‌فروشید.
          </p>
        </div>
        <div class="ch5-card" style="border-color:var(--rose-border)">
          <h4>قانون دوم: زنده ماندن مهم‌تر از پولدار شدن سریع است</h4>
          <p style="font-size:0.86rem;color:var(--text-secondary)">
            تا وقتی سرمایه شما سالم باشد، بازار هر هفته فرصت جدید می‌دهد. اما وقتی یک شب به خاطر طمع و اهرم ۲۰x حساب صفر شود، حتی بهترین تحلیل‌های فردا هیچ ارزشی برای شما ندارند.
          </p>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 5.2: Brutal Drawdown Recovery Math (Lab #1)
    ============================================================ -->
    <div class="lesson-panel" data-ch5-panel="1">
      <div class="lesson-head">
        <span class="chip chip-amber">درس ۲ از ۱۰ • آزمایشگاه زنده #۱</span>
        <h2>ریاضی بی‌رحم ضرر (<span class="ltr mono">Drawdown</span>): چرا ضرر بزرگ کمر حساب را می‌شکند؟</h2>
        <p>این یکی از مهم‌ترین نمودارهای کل دنیای مالی است: <strong>سود و ضرر متقارن نیستند!</strong> اگر ۵۰٪ پولتان را از دست بدهید، با ۵۰٪ سود برنمی‌گردید — باید <strong>۱۰۰٪</strong> سود کنید!</p>
      </div>

      <div class="sub-card" style="background:var(--bg-surface)">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px">
          <label for="ch5DdSlider" style="font-weight:800;font-size:0.94rem">میزان افت / ضرر حساب را حرکت دهید:</label>
          <span class="chip chip-rose mono" id="ch5DdBadge" style="font-size:0.9rem;padding:5px 14px">-50%</span>
        </div>
        <input type="range" id="ch5DdSlider" class="ch5-slider" min="5" max="90" step="1" value="50" />
        <div class="ch5-range-labels"><span>۵٪ (کنترل‌شده)</span><span>۲۵٪</span><span>۵۰٪</span><span>۷۵٪</span><span>۹۰٪ (فاجعه)</span></div>

        <div class="ch5-grid-3" style="margin-top:18px">
          <div class="ch5-stat-box">
            <div class="lbl">باقی‌مانده از $1,000</div>
            <div class="num" id="ch5DdRemain" style="color:var(--blue)">$500</div>
          </div>
          <div class="ch5-stat-box">
            <div class="lbl">سود لازم برای برگشت به صفر!</div>
            <div class="num" id="ch5DdRecover" style="color:var(--rose)">+100.0%</div>
          </div>
          <div class="ch5-stat-box">
            <div class="lbl">وضعیت روان و حساب</div>
            <div id="ch5DdVerdict" style="font-size:0.88rem;font-weight:800;margin-top:4px"></div>
          </div>
        </div>

        <div class="ch5-eq-wrap" id="ch5DdSvgWrap"></div>
      </div>

      <div class="ch5-table-wrap" style="margin-top:18px">
        <table class="ch5-table">
          <thead>
            <tr><th>میزان ضرر حساب</th><th>باقی‌مانده از ۱,۰۰۰ دالر</th><th>سود لازم فقط برای جبران</th><th>سختی جبران</th></tr>
          </thead>
          <tbody>
            <tr><td class="mono">-10%</td><td class="mono">$900</td><td class="mono text-good">+11.1%</td><td>بسیار آسان</td></tr>
            <tr><td class="mono">-20%</td><td class="mono">$800</td><td class="mono text-good">+25.0%</td><td>قابل کنترل</td></tr>
            <tr><td class="mono">-30%</td><td class="mono">$700</td><td class="mono" style="color:var(--amber)">+42.9%</td><td>دشوار</td></tr>
            <tr><td class="mono">-50%</td><td class="mono">$500</td><td class="mono text-bad">+100.0%</td><td>بسیار سنگین (دو برابر!)</td></tr>
            <tr><td class="mono">-80%</td><td class="mono">$200</td><td class="mono text-bad">+400.0%</td><td>تقریباً غیرممکن بدون شانس</td></tr>
            <tr><td class="mono">-90%</td><td class="mono">$100</td><td class="mono text-bad">+900.0%</td><td>تخریب کامل حساب</td></tr>
          </tbody>
        </table>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 5.3: Position Sizing & Leverage Calculator (Lab #2)
    ============================================================ -->
    <div class="lesson-panel" data-ch5-panel="2">
      <div class="lesson-head">
        <span class="chip chip-emerald">درس ۳ از ۱۰ • آزمایشگاه زنده #۲</span>
        <h2>فرمول حجم معامله (<span class="ltr mono">Position Sizing</span>) و خطر اهرم (<span class="ltr mono">Leverage</span>)</h2>
        <p>معامله‌گران تازه‌کار اول می‌گویند «با ۵۰۰ دالر بخرم!» — معامله‌گران حرفه‌ای اول می‌گویند <strong>«حداکثر حاضر چقدر ضرر کنم؟»</strong> و حجم معامله را از روی حد ضرر محاسبه می‌کنند!</p>
      </div>

      <div class="sub-card" style="background:var(--bg-surface)">
        <div class="ch5-grid-2" style="margin-top:0;align-items:start">
          <div style="display:flex;flex-direction:column;gap:11px">
            <div class="ch5-grid-2" style="margin-top:0;gap:10px">
              <div class="field">
                <label for="ch5Acc">کل سرمایه حساب ($)</label>
                <input type="number" id="ch5Acc" class="input mono" value="1000" min="10" />
              </div>
              <div class="field">
                <label for="ch5RiskPct">درصد ریسک مجاز (%)</label>
                <select id="ch5RiskPct" class="input mono">
                  <option value="0.5">0.5% (فوق‌العاده امن)</option>
                  <option value="1" selected>1% (استاندارد طلایی)</option>
                  <option value="2">2% (حرفه‌ای حداکثری)</option>
                  <option value="5">5% (پرخطر!)</option>
                  <option value="10">10% (بسیار خطرناک!)</option>
                </select>
              </div>
            </div>
            <div class="ch5-grid-2" style="margin-top:0;gap:10px">
              <div class="field">
                <label for="ch5Entry">قیمت ورود ($)</label>
                <input type="number" step="any" id="ch5Entry" class="input mono" value="90000" />
              </div>
              <div class="field">
                <label for="ch5Stop">حد ضرر / Stop-Loss ($)</label>
                <input type="number" step="any" id="ch5Stop" class="input mono" value="86400" />
              </div>
            </div>
            <div class="field">
              <label for="ch5Lev">اهرم (<span class="ltr mono">Leverage</span>) — برای Spot عدد ۱ انتخاب کنید</label>
              <select id="ch5Lev" class="input mono">
                <option value="1" selected>1x — Spot (بدون لیکویید شدن)</option>
                <option value="3">3x (کم‌ریسک نسبی)</option>
                <option value="5">5x (نیاز به دقت بالا)</option>
                <option value="10">10x (خطرناک برای تازه‌کار)</option>
                <option value="20">20x (تله لیکوییدیشن!)</option>
              </select>
            </div>
          </div>

          <div class="ch5-card" id="ch5PosOutput" style="background:var(--bg-subtle)"></div>
        </div>
      </div>

      <div class="callout emerald">
        <svg class="icon" style="color:var(--emerald);margin-top:2px"><use href="#i-info"></use></svg>
        <div>
          <h4>راز ساده: حتی اگر ۱۰ بار پشت سر هم ببازید!</h4>
          <p>با <strong>قانون ۱٪ ریسک</strong>، حتی اگر به صورت نادر ۱۰ معامله پشت سر هم حد ضرر بخورید، هنوز حدود <strong>۹۰٪ سرمایه‌تان سالم است</strong>! با ریسک ۲۰٪ در هر معامله، با فقط ۵ باخت تقریباً حساب تمام می‌شود.</p>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 5.4: Market Psychology Cycle (Euphoria -> Panic)
    ============================================================ -->
    <div class="lesson-panel" data-ch5-panel="3">
      <div class="lesson-head">
        <span class="chip chip-blue">درس ۴ از ۱۰ • روان‌شناسی توده</span>
        <h2>چرخه احساسات بازار: دقیقاً چرا تازه‌کارها بالا می‌خرند و پایین می‌فروشند؟</h2>
        <p>قیمت در بازار کریپتو فقط با اعداد تکان نمی‌خورد؛ بلکه بازتاب مستقیم <strong>طمع و ترس میلیون‌ها انسان</strong> است. این موج را همیشه در ذهنتان داشته باشید:</p>
      </div>

      <div class="illustration-box">
        <svg viewBox="0 0 760 225" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M24 170 C90 165, 130 130, 190 105 C245 82, 285 32, 345 30 C400 28, 435 72, 480 112 C525 152, 560 190, 620 185 C670 182, 700 155, 738 135" stroke="url(#ch5WaveGrad)" stroke-width="5" stroke-linecap="round"/>

          <!-- Peak danger zone -->
          <circle cx="345" cy="30" r="8" fill="#e11d48" stroke="#fff" stroke-width="2.5"/>
          <rect x="255" y="48" width="180" height="40" rx="10" fill="#fff1f2" stroke="#fecdd3"/>
          <text x="345" y="65" text-anchor="middle" font-family="Vazirmatn" font-size="11.5" font-weight="800" fill="#be123c">اوج طمع (Euphoria)</text>
          <text x="345" y="81" text-anchor="middle" font-family="Vazirmatn" font-size="9.8" fill="#9f1239">جایی که تازه‌کار از FOMO می‌خرد!</text>

          <!-- Hope -->
          <circle cx="152" cy="126" r="6" fill="#2563eb"/>
          <text x="150" y="150" text-anchor="middle" font-family="Vazirmatn" font-size="11" font-weight="700" fill="var(--text-secondary)">خوش‌بینی</text>

          <!-- Denial -->
          <circle cx="468" cy="100" r="6" fill="#d97706"/>
          <text x="515" y="96" text-anchor="middle" font-family="Vazirmatn" font-size="11" font-weight="700" fill="#b45309">انکار و ترس</text>

          <!-- Panic Bottom -->
          <circle cx="614" cy="185" r="8" fill="#059669" stroke="#fff" stroke-width="2.5"/>
          <rect x="520" y="128" width="188" height="42" rx="10" fill="#ecfdf5" stroke="#a7f3d0"/>
          <text x="614" y="146" text-anchor="middle" font-family="Vazirmatn" font-size="11.5" font-weight="800" fill="#065f46">اوج وحشت (Panic)</text>
          <text x="614" y="162" text-anchor="middle" font-family="Vazirmatn" font-size="9.8" fill="#047857">جایی که حرفه‌ای پله‌ای می‌خرد!</text>

          <defs>
            <linearGradient id="ch5WaveGrad" x1="24" y1="0" x2="738" y2="0" gradientUnits="userSpaceOnUse">
              <stop stop-color="#2563eb"/>
              <stop offset="0.45" stop-color="#e11d48"/>
              <stop offset="0.82" stop-color="#059669"/>
              <stop offset="1" stop-color="#2563eb"/>
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div class="ch5-grid-2">
        <div class="ch5-card">
          <h4>۱. <span class="ltr mono">FOMO</span> (ترس از جا ماندن)</h4>
          <p style="font-size:0.85rem;color:var(--text-secondary)">وقتی یک ارز ۴۰٪ سبز شده و همه گروه‌ها فریاد می‌زنند «دیگه فرصت نیست!»، مغز دوپامین ترشح می‌کند و باعث خرید روی قله می‌شود. یادتان باشد: همیشه اتوبوس بعدی هم می‌آید!</p>
        </div>
        <div class="ch5-card">
          <h4>۲. <span class="ltr mono">Revenge Trading</span> (معامله انتقامی)</h4>
          <p style="font-size:0.85rem;color:var(--text-secondary)">بدترین حالت ذهن: درست بعد از خوردن یک حد ضرر ۵۰ دلاری، از عصبانیت حجم را ۲ برابر می‌کنید تا «همین الان پسش بگیرید!» — بازار هیچ بدهی‌ای به شما ندارد.</p>
        </div>
        <div class="ch5-card">
          <h4>۳. <span class="ltr mono">FUD</span> (ترس، شک و عدم اطمینان)</h4>
          <p style="font-size:0.85rem;color:var(--text-secondary)">اخبار اغراق‌شده منفی درست وقتی پخش می‌شوند که بازار ریخته است تا دست‌های ضعیف در کف بفروشند.</p>
        </div>
        <div class="ch5-card">
          <h4>۴. دلبستگی به ارز ضررده (<span class="ltr mono">Sunk Cost</span>)</h4>
          <p style="font-size:0.85rem;color:var(--text-secondary)">«روی این میم‌کوین ۶۰٪ ضرر کرده‌ام، نمی‌فروشم تا برگردد سر پول خودم!» — گاهی قبول کردن یک ضرر کنترل‌شده تنها راه نجات باقی‌مانده سرمایه است.</p>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 5.5: LIVE 20-Trade Expectancy Simulator (Unique Lab #3!)
    ============================================================ -->
    <div class="lesson-panel" data-ch5-panel="4">
      <div class="lesson-head">
        <span class="chip chip-emerald">درس ۵ از ۱۰ • آزمایشگاه منحصربه‌فرد #۳</span>
        <h2>شبیه‌ساز زنده ۲۰ معامله: قدرت «ریسک به ریوارد» در برابر «درصد برد»!</h2>
        <p>بیشتر تازه‌کارها دنبال استراتژی ۹۰٪ برد هستند. اما ببینید یک معامله‌گر که فقط <strong>۴۰٪ معاملاتش را می‌برد</strong>، اگر نسبت سود به ضررش <span class="ltr mono">1:2.5</span> باشد چطور سود می‌سازد! دکمه شبیه‌سازی را چند بار بزنید.</p>
      </div>

      <div class="sub-card" style="background:var(--bg-surface)">
        <div class="ch5-grid-3" style="margin-top:0">
          <div class="field">
            <label for="ch5WinRate">نرخ برد (<span class="ltr mono">Win Rate</span>)</label>
            <select id="ch5WinRate" class="input mono">
              <option value="0.35">35%</option>
              <option value="0.40" selected>40% (واقع‌بینانه)</option>
              <option value="0.50">50%</option>
              <option value="0.60">60%</option>
              <option value="0.70">70%</option>
            </select>
          </div>
          <div class="field">
            <label for="ch5RR">نسبت سود به ریسک (<span class="ltr mono">R:R</span>)</label>
            <select id="ch5RR" class="input mono">
              <option value="1">1 : 1</option>
              <option value="1.5">1 : 1.5</option>
              <option value="2">1 : 2</option>
              <option value="2.5" selected>1 : 2.5</option>
              <option value="3">1 : 3</option>
            </select>
          </div>
          <div class="field">
            <label for="ch5SimRisk">ریسک هر معامله</label>
            <select id="ch5SimRisk" class="input mono">
              <option value="0.01">1% (امن)</option>
              <option value="0.02" selected>2% (متعادل)</option>
              <option value="0.05">5% (پرریسک)</option>
              <option value="0.10">10% (بسیار خطرناک)</option>
            </select>
          </div>
        </div>

        <div style="margin-top:14px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px">
          <button class="btn btn-primary btn-sm" id="ch5RunSimBtn"><svg class="icon icon-sm"><use href="#i-ch5-activity"></use></svg>اجرای شبیه‌سازی ۲۰ معامله جدید</button>
          <span class="chip chip-blue mono" id="ch5ExpFormula">Expectancy: ...</span>
        </div>

        <div class="ch5-eq-wrap" id="ch5EquityChart"></div>

        <div class="ch5-grid-3" id="ch5SimStats"></div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 5.6: Smart Portfolio Allocation & Real DCA (Donut Visual)
    ============================================================ -->
    <div class="lesson-panel" data-ch5-panel="5">
      <div class="lesson-head">
        <span class="chip chip-blue">درس ۶ از ۱۰ • سبدچینی و DCA واقعی</span>
        <h2>سبدچینی هوشمند + تفاوت <span class="ltr mono">DCA</span> حرفه‌ای با قمار روی ارز در حال سقوط</h2>
        <p>همه پولتان را روی یک ارز نگذارید و همیشه یک ذخیره نقد (<span class="ltr mono">USDT</span>) برای خرید در ریزش‌های ناگهانی نگه دارید! ۳ مدل سبد استاندارد را مقایسه کنید:</p>
      </div>

      <div class="segmented">
        <button class="seg-btn" data-ch5-pf="conservative">محافظه‌کار</button>
        <button class="seg-btn active" data-ch5-pf="balanced">متعادل (پیشنهادی)</button>
        <button class="seg-btn" data-ch5-pf="aggressive">تهاجمی (پرریسک)</button>
      </div>

      <div class="sub-card" style="background:var(--bg-surface)">
        <div class="ch5-grid-2" style="align-items:center;margin-top:0">
          <div style="display:flex;justify-content:center">
            <svg id="ch5DonutSvg" width="210" height="210" viewBox="0 0 210 210"></svg>
          </div>
          <div id="ch5PfDetails"></div>
        </div>
      </div>

      <div class="ch5-grid-2" style="margin-top:18px">
        <div class="ch5-card" style="border-color:var(--emerald-border)">
          <h4><span class="ltr mono">DCA</span> درست (میانگین کم کردن حرفه‌ای)</h4>
          <p style="font-size:0.85rem;color:var(--text-secondary)">
            یعنی خرید یک مبلغ ثابت در بازه‌های منظم (مثلاً هر دو هفته ۵۰ دالر بیت‌کوین یا اتریوم) بدون توجه به نوسان روزانه و هیجان اخبار. در طول زمان قیمت میانگین شما عالی می‌شود!
          </p>
        </div>
        <div class="ch5-card" style="border-color:var(--rose-border)">
          <h4><span class="ltr mono">Martingale</span> غلط (تله مرگبار!)</h4>
          <p style="font-size:0.85rem;color:var(--text-secondary)">
            وقتی یک میم‌کوین بی‌بنیاد ۵۰٪ می‌ریزد و شما دوباره دو برابر می‌خرید که «زودتر سر‌به‌سر شوید»! اگر آن پروژه بمیرد، تمام پولتان با هم می‌سوزد.
          </p>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 5.7: Trader Personality & Risk Archetype Quiz (Lab #4)
    ============================================================ -->
    <div class="lesson-panel" data-ch5-panel="6">
      <div class="lesson-head">
        <span class="chip chip-amber">درس ۷ از ۱۰ • ابزار منحصربه‌فرد #۴</span>
        <h2>تیپ روانی معامله‌گر خودتان را بشناسید!</h2>
        <p>به این ۴ سوال کوتاه با صداقت جواب دهید تا ببینید نقطه ضعف اصلی شما کجاست و دقیقاً کدام سبک و سقف ریسک برایتان مناسب‌تر است.</p>
      </div>

      <div id="ch5ArchQuiz"></div>
      <button class="btn btn-primary btn-sm" id="ch5CalcArchBtn"><svg class="icon icon-sm"><use href="#i-ch5-compass"></use></svg>مشاهده پروفایل روانی من</button>
      <div id="ch5ArchResult" style="margin-top:16px"></div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 5.8: 7 Rare Mindset & Survival Secrets
    ============================================================ -->
    <div class="lesson-panel" data-ch5-panel="7">
      <div class="lesson-head">
        <span class="chip chip-amber">درس ۸ از ۱۰ • بخش طلایی فصل پنجم</span>
        <h2>۷ راز و ترفند کمیاب ذهنی و مدیریت ریسک حرفه‌ای‌ها</h2>
        <p>این عادت‌ها در کتاب‌های ساده پیدا نمی‌شوند — نتیجه واقعی سال‌ها معامله‌گری و حفظ سرمایه هستند.</p>
      </div>

      <div id="ch5SecretsWrap"></div>
      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 5.9: 4 Emotional Trap Mockups + 8 Action Missions
    ============================================================ -->
    <div class="lesson-panel" data-ch5-panel="8">
      <div class="lesson-head">
        <span class="chip chip-rose">درس ۹ از ۱۰ • چالش و مأموریت عملی</span>
        <h2>بخش اول: ۴ لحظه حساس روانی (تصمیم درست کدام است؟)</h2>
        <p>اگر در این موقعیت واقعی قرار بگیرید، چه کار می‌کنید؟</p>
      </div>

      <div style="margin-bottom:12px">
        <span class="chip chip-emerald" id="ch5TrapScore">امتیاز شما: ۰ از ۴</span>
      </div>
      <div class="ch5-grid-2" id="ch5TrapGrid" style="margin-bottom:28px"></div>

      <div style="padding-top:20px;border-top:1px solid var(--border)">
        <h3 style="font-size:1.15rem;font-weight:900;margin-bottom:6px">بخش دوم: ۸ مأموریت عملی فصل پنجم</h3>
        <div style="margin-bottom:14px">
          <div style="display:flex;justify-content:space-between;font-size:0.82rem;font-weight:700;margin-bottom:6px">
            <span>پیشرفت مأموریت‌ها</span>
            <span id="ch5MissionPct">۰٪</span>
          </div>
          <div class="bar-track" style="height:10px"><div class="bar-fill" id="ch5MissionBar" style="width:0%"></div></div>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px" id="ch5MissionsList"></div>

        <div class="cert-banner" id="ch5MissionBanner">
          <div style="display:flex;align-items:center;gap:16px">
            <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
              <circle cx="32" cy="28" r="22" fill="#e11d48"/>
              <path d="M22 28l7 7 13-13" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M22 46l-4 14 14-7 14 7-4-14" fill="#059669"/>
            </svg>
            <div>
              <h3 style="font-size:1.06rem;font-weight:900">آفرین! تمام ۸ مأموریت فصل ۵ تکمیل شد</h3>
              <p style="font-size:0.85rem;color:var(--text-secondary)">ذهنیت و سیستم مدیریت ریسک شما حالا آماده تحلیل تکنیکال است!</p>
            </div>
          </div>
          <button class="btn btn-primary btn-sm" id="ch5GoQuizBtn">رفتن به آزمون نهایی</button>
        </div>
      </div>

      <div class="lesson-footer"></div>
    </div>

    <!-- ============================================================
         LESSON 5.10: Comprehensive 8-Question Quiz
    ============================================================ -->
    <div class="lesson-panel" data-ch5-panel="9">
      <div class="lesson-head">
        <span class="chip chip-rose">درس ۱۰ از ۱۰ • آزمون نهایی فصل پنجم</span>
        <h2>آزمون جامع مدیریت سرمایه و روان‌شناسی بازار (۸ سوال)</h2>
        <p>هدف قبولی حداقل ۸۰٪ (۷ پاسخ درست از ۸ سوال) است.</p>
      </div>

      <div id="ch5QuizWrap"></div>

      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px">
        <button class="btn btn-primary" id="ch5GradeQuiz"><svg class="icon icon-sm"><use href="#i-check-circle"></use></svg>بررسی پاسخ‌ها و دیدن نمره</button>
        <button class="btn btn-secondary" id="ch5ResetQuiz"><svg class="icon icon-sm"><use href="#i-refresh"></use></svg>شروع مجدد</button>
      </div>

      <div class="cert-banner" id="ch5QuizBanner">
        <div>
          <h3 id="ch5QuizTitle" style="font-size:1.1rem;font-weight:900"></h3>
          <p id="ch5QuizDesc" style="font-size:0.87rem;color:var(--text-secondary)"></p>
        </div>
        <div style="font-size:2rem;font-weight:900;color:var(--emerald)" id="ch5QuizPct"></div>
      </div>

      <div class="lesson-footer"></div>
    </div>
  `;

  contentPad.appendChild(view);

  /* =====================================================================
     Navigation Integration
  ===================================================================== */
  function updateCh5Progress() {
    const pct = Math.round((ch5DoneLessons.size / ch5Lessons.length) * 100);
    document.getElementById('ch5ProgressText').textContent = _toFa(pct) + '٪';
    document.getElementById('ch5ProgressBar').style.width = pct + '%';
    document.getElementById('ch5StatusBadge').textContent = pct === 100 ? 'تکمیل شده' : pct > 0 ? 'در حال یادگیری' : 'فرمول بقا';
    if (view.classList.contains('active')) {
      const sideTitle = document.querySelector('.side-progress-top span:first-child');
      const sidePct = document.getElementById('sideProgressPct');
      const sideBar = document.getElementById('sideProgressBar');
      if (sideTitle) sideTitle.textContent = 'پیشرفت فصل پنجم';
      if (sidePct) sidePct.textContent = _toFa(pct) + '٪';
      if (sideBar) sideBar.style.width = pct + '%';
    }
  }

  function renderCh5Tabs() {
    document.getElementById('ch5TabsStrip').innerHTML = ch5Lessons.map((l, i) => `
      <button class="lesson-pill ${i === ch5Current ? 'active' : ''} ${ch5DoneLessons.has(i) ? 'done' : ''}" data-ch5-tab="${i}">
        <svg class="icon icon-sm" style="width:15px;height:15px"><use href="#${ch5DoneLessons.has(i) && i !== ch5Current ? 'i-check-circle' : l.icon}"></use></svg>
        <span>${_toFa(i + 1)}. ${l.title}</span>
      </button>
    `).join('');
    view.querySelectorAll('[data-ch5-tab]').forEach(b => b.addEventListener('click', () => setCh5Lesson(Number(b.dataset.ch5Tab))));
  }

  function renderCh5SidebarLessons() {
    const nav = document.getElementById('sideLessonsNav');
    const title = document.querySelector('#sideLessonsGroup .side-group-title');
    if (title) title.textContent = 'درس‌های فصل پنجم';
    if (!nav) return;
    nav.innerHTML = ch5Lessons.map((l, i) => `
      <button class="side-item ${i === ch5Current ? 'active' : ''}" data-ch5-side="${i}">
        <span class="side-item-left">
          <span class="side-check ${ch5DoneLessons.has(i) ? 'done' : ''}">
            <svg class="icon" style="width:11px;height:11px;stroke-width:3"><use href="#i-check"></use></svg>
          </span>
          <span class="side-item-text">${_toFa(i + 1)}. ${l.title}</span>
        </span>
      </button>
    `).join('');
    nav.querySelectorAll('[data-ch5-side]').forEach(b => b.addEventListener('click', () => openChapter5(Number(b.dataset.ch5Side))));
  }

  function renderCh5Footers() {
    view.querySelectorAll('.lesson-panel').forEach((panel, i) => {
      const footer = panel.querySelector('.lesson-footer');
      const isLast = i === ch5Lessons.length - 1;
      footer.innerHTML = `
        <div>
          ${i > 0
            ? `<button class="btn btn-secondary btn-sm" data-ch5-prev="${i - 1}"><svg class="icon icon-sm"><use href="#i-arrow-right"></use></svg>درس قبلی</button>`
            : `<button class="btn btn-secondary btn-sm" data-ch5-home="1"><svg class="icon icon-sm"><use href="#i-home"></use></svg>بازگشت به داشبورد</button>`
          }
        </div>
        <div>
          ${isLast
            ? `<button class="btn btn-emerald btn-sm" data-ch5-finish="1"><svg class="icon icon-sm"><use href="#i-check-circle"></use></svg>تکمیل فصل پنجم و بازگشت به داشبورد</button>`
            : `<button class="btn btn-primary btn-sm" data-ch5-next="${i}">تکمیل و درس بعدی<svg class="icon icon-sm"><use href="#i-arrow-left"></use></svg></button>`
          }
        </div>
      `;
    });
    view.querySelectorAll('[data-ch5-prev]').forEach(b => b.addEventListener('click', () => setCh5Lesson(Number(b.dataset.ch5Prev))));
    view.querySelectorAll('[data-ch5-home]').forEach(b => b.addEventListener('click', () => window.openDashboard()));
    view.querySelectorAll('[data-ch5-next]').forEach(b => b.addEventListener('click', () => {
      const i = Number(b.dataset.ch5Next);
      ch5DoneLessons.add(i);
      localStorage.setItem(CH5_KEYS.lessons, JSON.stringify([...ch5DoneLessons]));
      updateCh5Progress();
      setCh5Lesson(i + 1);
      _toast(`درس «${ch5Lessons[i].title}» تکمیل شد`);
    }));
    view.querySelectorAll('[data-ch5-finish]').forEach(b => b.addEventListener('click', () => {
      ch5DoneLessons.add(ch5Lessons.length - 1);
      localStorage.setItem(CH5_KEYS.lessons, JSON.stringify([...ch5DoneLessons]));
      updateCh5Progress();
      window.openDashboard();
      _toast('تبریک! تمام ۱۰ درس فصل پنجم تکمیل شد');
    }));
  }

  function setCh5Lesson(idx) {
    ch5Current = Math.max(0, Math.min(ch5Lessons.length - 1, idx));
    view.querySelectorAll('.lesson-panel').forEach((p, i) => p.classList.toggle('active', i === ch5Current));
    const bc = document.getElementById('breadcrumbs');
    if (bc) {
      bc.innerHTML = `<button id="ch5CrumbHome">داشبورد</button><span>/</span><span>فصل ۵</span><span>/</span><strong>${ch5Lessons[ch5Current].title}</strong>`;
      document.getElementById('ch5CrumbHome').addEventListener('click', () => window.openDashboard());
    }
    renderCh5Tabs();
    renderCh5SidebarLessons();
    renderCh5Footers();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openChapter5(lessonIdx = ch5Current) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.querySelectorAll('.sidebar .side-item').forEach(b => b.classList.remove('active'));
    view.classList.add('active');
    document.getElementById('navChapter5')?.classList.add('active');
    const backBtn = document.getElementById('btnBackDashTop');
    if (backBtn) backBtn.style.display = 'inline-flex';
    setCh5Lesson(lessonIdx);
    updateCh5Progress();
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('sidebarBackdrop');
    if (sidebar) sidebar.classList.remove('open');
    if (backdrop) backdrop.classList.remove('open');
  }

  if (typeof window.registerChapter === 'function') {
    window.registerChapter(5, openChapter5);
  } else {
    window.openChapter5 = openChapter5;
  }

  /* =====================================================================
     LAB #1: Drawdown Recovery Visualizer
  ===================================================================== */
  function updateDrawdown() {
    const dd = Number(document.getElementById('ch5DdSlider').value);
    const remain = 1000 * (1 - dd / 100);
    const req = (dd / (100 - dd)) * 100;

    document.getElementById('ch5DdBadge').textContent = `-${dd}%`;
    document.getElementById('ch5DdRemain').textContent = `$${remain.toFixed(0)}`;
    document.getElementById('ch5DdRecover').textContent = `+${req.toFixed(1)}%`;

    const verdict = document.getElementById('ch5DdVerdict');
    if (dd <= 15) { verdict.textContent = 'سالم و قابل کنترل'; verdict.style.color = 'var(--emerald)'; }
    else if (dd <= 35) { verdict.textContent = 'هشدار جدی — حجم را کم کنید'; verdict.style.color = 'var(--amber)'; }
    else { verdict.textContent = 'منطقه خطر — جبران بسیار سخت!'; verdict.style.color = 'var(--rose)'; }

    const lossH = Math.max(8, (dd / 100) * 120);
    const recH = Math.min(130, Math.max(10, (req / 400) * 130));
    document.getElementById('ch5DdSvgWrap').innerHTML = `
      <svg viewBox="0 0 600 175" fill="none">
        <line x1="60" y1="145" x2="540" y2="145" stroke="var(--border-strong)" stroke-width="2"/>
        <!-- Loss bar -->
        <rect x="135" y="${145 - lossH}" width="96" height="${lossH}" rx="10" fill="#e11d48" fill-opacity="0.88"/>
        <text x="183" y="${138 - lossH}" text-anchor="middle" font-family="JetBrains Mono" font-size="13" font-weight="800" fill="#e11d48">-${dd}%</text>
        <text x="183" y="164" text-anchor="middle" font-family="Vazirmatn" font-size="12" font-weight="700" fill="var(--text-secondary)">مقدار ضرر</text>

        <!-- Recovery bar -->
        <rect x="369" y="${145 - recH}" width="96" height="${recH}" rx="10" fill="#2563eb" fill-opacity="0.9"/>
        <text x="417" y="${138 - recH}" text-anchor="middle" font-family="JetBrains Mono" font-size="13" font-weight="800" fill="#2563eb">+${req.toFixed(0)}%</text>
        <text x="417" y="164" text-anchor="middle" font-family="Vazirmatn" font-size="12" font-weight="700" fill="var(--text-secondary)">سود لازم برای جبران</text>
      </svg>
    `;
  }
  document.getElementById('ch5DdSlider').addEventListener('input', updateDrawdown);
  updateDrawdown();

  /* =====================================================================
     LAB #2: Smart Position Size & Leverage Calculator
  ===================================================================== */
  function updatePosCalc() {
    const acc = Math.max(10, parseFloat(document.getElementById('ch5Acc').value) || 1000);
    const riskPct = parseFloat(document.getElementById('ch5RiskPct').value) || 1;
    const entry = Math.max(0.0001, parseFloat(document.getElementById('ch5Entry').value) || 90000);
    const stop = Math.max(0.0001, parseFloat(document.getElementById('ch5Stop').value) || 86400);
    const lev = Number(document.getElementById('ch5Lev').value) || 1;

    const riskUsd = acc * (riskPct / 100);
    const stopDistPct = Math.abs(entry - stop) / entry;
    const out = document.getElementById('ch5PosOutput');

    if (stopDistPct <= 0.0001 || stop >= entry) {
      out.innerHTML = `<div class="callout rose" style="margin:0"><svg class="icon" style="color:var(--rose)"><use href="#i-alert"></use></svg><div><h4>حد ضرر نامعتبر</h4><p>برای معامله خرید (Long / Spot)، قیمت Stop-Loss باید پایین‌تر از قیمت ورود باشد.</p></div></div>`;
      return;
    }

    const posSize = riskUsd / stopDistPct;
    const qty = posSize / entry;
    const marginReq = posSize / lev;
    const liqDistPct = lev > 1 ? (1 / lev) * 0.92 : 1; // approx
    const liqPrice = lev > 1 ? entry * (1 - liqDistPct) : 0;
    const liqDanger = lev > 1 && liqPrice >= stop;
    const overMargin = marginReq > acc;

    out.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:6px">
        <h4 style="margin:0">خروجی دقیق حجم معامله</h4>
        <span class="chip ${riskPct > 2 || liqDanger ? 'chip-rose' : 'chip-emerald'}">${riskPct > 2 ? 'ریسک بالا!' : liqDanger ? 'خطر لیکویید شدن!' : 'ایمن و استاندارد'}</span>
      </div>
      <div class="ch5-alloc-row"><span>حداکثر ضرر مجاز (اگر SL بخورد)</span><strong class="mono text-bad">-$${riskUsd.toFixed(2)}</strong></div>
      <div class="ch5-alloc-row"><span>فاصله حد ضرر از ورود</span><strong class="mono">${(stopDistPct * 100).toFixed(2)}%</strong></div>
      <div class="ch5-alloc-row"><span>حجم پیشنهادی معامله</span><strong class="mono" style="color:var(--blue)">$${posSize.toFixed(2)}</strong></div>
      <div class="ch5-alloc-row"><span>تعداد ارز برای خرید</span><strong class="mono">${qty.toFixed(5)}</strong></div>
      <div class="ch5-alloc-row"><span>مارجین درگیر (با اهرم ${lev}x)</span><strong class="mono">${overMargin ? 'بیشتر از کل حساب!' : '$' + marginReq.toFixed(2)}</strong></div>
      ${lev > 1 ? `<div class="ch5-alloc-row" style="border-color:${liqDanger ? 'var(--rose)' : 'var(--border)'}"><span>قیمت تقریبی لیکوییدیشن</span><strong class="mono" style="color:${liqDanger ? 'var(--rose)' : 'var(--text-primary)'}">$${liqPrice.toFixed(0)}</strong></div>` : ''}
      ${liqDanger ? `<p style="font-size:0.8rem;color:var(--rose);margin-top:8px"><strong>هشدار مرگبار:</strong> قبل از رسیدن به Stop-Loss لیکویید می‌شوید! اهرم را پایین بیاورید.</p>` : ''}
      ${overMargin ? `<p style="font-size:0.8rem;color:var(--amber);margin-top:8px">حد ضرر بیش از حد نزدیک است؛ برای این مقدار ریسک حجم از کل موجودی بیشتر می‌شود. یا ریسک را کم کنید یا فاصله SL را منطقی نمایید.</p>` : ''}
    `;
  }
  ['ch5Acc', 'ch5RiskPct', 'ch5Entry', 'ch5Stop', 'ch5Lev'].forEach(id => document.getElementById(id).addEventListener('input', updatePosCalc));
  updatePosCalc();

  /* =====================================================================
     LAB #3: Live 20-Trade Expectancy Simulator (Dynamic SVG Equity Curve!)
  ===================================================================== */
  function runEquitySim() {
    const wr = parseFloat(document.getElementById('ch5WinRate').value);
    const rr = parseFloat(document.getElementById('ch5RR').value);
    const risk = parseFloat(document.getElementById('ch5SimRisk').value);

    const expectancyR = (wr * rr) - ((1 - wr) * 1);
    document.getElementById('ch5ExpFormula').textContent = `Expectancy: ${expectancyR >= 0 ? '+' : ''}${expectancyR.toFixed(2)}R / معامله`;

    const pts = [1000];
    let bal = 1000, peak = 1000, maxDd = 0, wins = 0;
    const outcomes = [];
    for (let i = 0; i < 20; i++) {
      const won = Math.random() < wr;
      outcomes.push(won);
      if (won) { wins++; bal *= (1 + risk * rr); }
      else { bal *= (1 - risk); }
      if (bal > peak) peak = bal;
      const curDd = ((peak - bal) / peak) * 100;
      if (curDd > maxDd) maxDd = curDd;
      pts.push(bal);
    }

    const minV = Math.min(...pts) * 0.96;
    const maxV = Math.max(...pts) * 1.04;
    const span = Math.max(10, maxV - minV);
    const W = 720, H = 190, padL = 56, padR = 20, padT = 18, padB = 26;
    const xAt = i => padL + (i / 20) * (W - padL - padR);
    const yAt = v => padT + (1 - (v - minV) / span) * (H - padT - padB);
    const baseLineY = yAt(1000);
    const dPath = pts.map((v, i) => `${i === 0 ? 'M' : 'L'}${xAt(i).toFixed(1)} ${yAt(v).toFixed(1)}`).join(' ');
    const lineCol = bal >= 1000 ? '#059669' : '#e11d48';

    const dots = pts.slice(1).map((v, i) => `
      <circle cx="${xAt(i + 1).toFixed(1)}" cy="${yAt(v).toFixed(1)}" r="4" fill="${outcomes[i] ? '#059669' : '#e11d48'}" stroke="#fff" stroke-width="1.2"/>
    `).join('');

    document.getElementById('ch5EquityChart').innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" fill="none">
        <line x1="${padL}" y1="${baseLineY.toFixed(1)}" x2="${W - padR}" y2="${baseLineY.toFixed(1)}" stroke="var(--border-strong)" stroke-dasharray="5 5"/>
        <text x="${padL - 8}" y="${baseLineY.toFixed(1) + 4}" text-anchor="end" font-family="JetBrains Mono" font-size="10" fill="var(--text-muted)">$1000</text>
        <path d="${dPath}" stroke="${lineCol}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        ${dots}
        <text x="${W / 2}" y="${H - 5}" text-anchor="middle" font-family="Vazirmatn" font-size="10.5" fill="var(--text-muted)">نتیجه ۲۰ معامله (نقطه سبز = برد | نقطه قرمز = حد ضرر)</text>
      </svg>
    `;

    const netPct = ((bal - 1000) / 1000) * 100;
    document.getElementById('ch5SimStats').innerHTML = `
      <div class="ch5-stat-box"><div class="lbl">موجودی نهایی (شروع $1000)</div><div class="num" style="color:${bal >= 1000 ? 'var(--emerald)' : 'var(--rose)'}">$${bal.toFixed(0)} (${netPct >= 0 ? '+' : ''}${netPct.toFixed(1)}%)</div></div>
      <div class="ch5-stat-box"><div class="lbl">تعداد برد در این اجرا</div><div class="num" style="color:var(--blue)">${wins} / 20</div></div>
      <div class="ch5-stat-box"><div class="lbl">بیشترین افت حساب (Max DD)</div><div class="num" style="color:var(--amber)">-${maxDd.toFixed(1)}%</div></div>
    `;
  }
  document.getElementById('ch5RunSimBtn').addEventListener('click', () => {
    runEquitySim();
    ch5DoneMissions.add('c5m3');
    localStorage.setItem(CH5_KEYS.missions, JSON.stringify([...ch5DoneMissions]));
    renderCh5Missions();
  });
  ['ch5WinRate', 'ch5RR', 'ch5SimRisk'].forEach(id => document.getElementById(id).addEventListener('change', runEquitySim));
  runEquitySim();

  /* =====================================================================
     Interactive Portfolio Donut Chart
  ===================================================================== */
  const pfPresets = {
    conservative: {
      title: 'سبد محافظه‌کار (تمرکز روی آرامش و حفظ ارزش)',
      items: [
        ['ذخیره نقد (USDT / USDC)', 45, '#059669'],
        ['بیت‌کوین (BTC)', 40, '#2563eb'],
        ['اتریوم (ETH)', 15, '#4f46e5']
      ]
    },
    balanced: {
      title: 'سبد متعادل (پیشنهاد استاندارد برای اکثر کاربران)',
      items: [
        ['بیت‌کوین (BTC)', 40, '#2563eb'],
        ['اتریوم (ETH)', 25, '#4f46e5'],
        ['ذخیره نقد (USDT — شکار ریزش‌ها)', 20, '#059669'],
        ['آلت‌کوین‌های معتبر و بزرگ', 15, '#d97706']
      ]
    },
    aggressive: {
      title: 'سبد تهاجمی (نوسان شدید — فقط برای پول کاملاً مازاد)',
      items: [
        ['بیت‌کوین و اتریوم', 35, '#2563eb'],
        ['آلت‌کوین‌های میان‌رده', 35, '#d97706'],
        ['فرصت‌های پرریسک / ایردراپ', 20, '#e11d48'],
        ['ذخیره نقد (USDT)', 10, '#059669']
      ]
    }
  };

  function renderDonut(key) {
    const pf = pfPresets[key];
    const r = 74, C = 2 * Math.PI * r;
    let offset = 0;
    const arcs = pf.items.map(([, pct, col]) => {
      const len = (pct / 100) * C;
      const seg = `<circle cx="105" cy="105" r="${r}" fill="none" stroke="${col}" stroke-width="28" stroke-dasharray="${len.toFixed(2)} ${C.toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}"/>`;
      offset += len;
      return seg;
    }).join('');
    document.getElementById('ch5DonutSvg').innerHTML = `<g transform="rotate(-90 105 105)">${arcs}</g><circle cx="105" cy="105" r="54" fill="var(--bg-surface)"/><text x="105" y="102" text-anchor="middle" font-family="Vazirmatn" font-size="11.5" font-weight="800" fill="var(--text-primary)">۱۰۰٪</text><text x="105" y="119" text-anchor="middle" font-family="Vazirmatn" font-size="9.5" fill="var(--text-muted)">سبد هدف</text>`;
    document.getElementById('ch5PfDetails').innerHTML = `
      <h4 style="margin-bottom:12px">${pf.title}</h4>
      ${pf.items.map(([label, pct, col]) => `
        <div class="ch5-alloc-row">
          <span style="display:flex;align-items:center"><span class="ch5-dot" style="background:${col}"></span>${label}</span>
          <strong class="mono">${pct}%</strong>
        </div>
      `).join('')}
    `;
  }
  view.querySelectorAll('[data-ch5-pf]').forEach(b => b.addEventListener('click', () => {
    view.querySelectorAll('[data-ch5-pf]').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    renderDonut(b.dataset.ch5Pf);
  }));
  renderDonut('balanced');

  /* =====================================================================
     LAB #4: Trader Personality & Risk Archetype Assessment
  ===================================================================== */
  const archQs = [
    ['وقتی یک معامله حد ضرر می‌خورد، اولین واکنش شما چیست؟', [['قبول می‌کنم و طبق قانون تا فردا صبر می‌کنم', 0], ['کمی ناراحت می‌شوم ولی دفتر یادداشت را چک می‌کنم', 1], ['فوراً دنبال ورود بعدی برای پس گرفتن ضرر هستم', 3]]],
    ['یک ارز در ۲ ساعت گذشته ۴۵٪ سبز شده و همه در گروه تعریف می‌کنند:', [['نمی‌خرم؛ صبر می‌کنم تا اصلاح یا فرصت بعدی', 0], ['مقدار خیلی کم و فقط با حد ضرر مشخص بررسی می‌کنم', 1], ['همین الان با عجله می‌خرم که جا نمانم!', 3]]],
    ['چقدر با ریزش ۲۰٪ سبد در یک هفته راحت هستید؟', [['اصلاً راحت نیستم — آرامش برایم مهم‌تر است', 0], ['اگر روی بیت‌کوین باشد می‌توانم مدیریت کنم', 1], ['هیجان‌زده می‌شوم و اهرم می‌گیرم!', 3]]],
    ['قبل از کلیک Buy معمولاً چقدر فکر می‌کنید؟', [['نقطه ورود، خروج و حد ضرر را می‌نویسم', 0], ['یک بررسی سریع روی چارت و حجم می‌کنم', 1], ['بر اساس حس و پیام دوستان وارد می‌شوم', 3]]]
  ];
  const archAns = {};

  function renderArchQuiz() {
    document.getElementById('ch5ArchQuiz').innerHTML = archQs.map(([q, opts], qi) => `
      <div class="ch5-archetype-q">
        <strong style="font-size:0.9rem">${_toFa(qi + 1)}. ${q}</strong>
        ${opts.map(([txt, score], oi) => `
          <button class="ch5-arch-opt ${archAns[qi] === oi ? 'active' : ''}" data-aq="${qi}" data-ao="${oi}">${txt}</button>
        `).join('')}
      </div>
    `).join('');
    view.querySelectorAll('[data-aq]').forEach(b => b.addEventListener('click', () => {
      archAns[Number(b.dataset.aq)] = Number(b.dataset.ao);
      renderArchQuiz();
    }));
  }
  renderArchQuiz();

  document.getElementById('ch5CalcArchBtn').addEventListener('click', () => {
    if (Object.keys(archAns).length < archQs.length) return _toast('لطفاً به همه ۴ سوال پاسخ دهید');
    let total = 0;
    archQs.forEach(([, opts], qi) => { total += opts[archAns[qi]][1]; });

    let title, desc, maxRisk, cls;
    if (total <= 2) {
      title = 'محتاط، صبور و سیستم‌محور'; cls = 'chip-emerald'; maxRisk = '۰.۵٪ تا ۱٪ در هر معامله';
      desc = 'بزرگ‌ترین نقطه قوت شما کنترل احساسات است! سبک DCA روی بیت‌کوین/اتریوم و سوئینگ‌ترید با حد ضرر مشخص برای شما ایده‌آل است.';
    } else if (total <= 6) {
      title = 'متعادل ولی نیازمند نظم سخت‌گیرانه‌تر'; cls = 'chip-amber'; maxRisk = 'حداکثر ۱٪ تا ۱.۵٪ در هر معامله';
      desc = 'درک خوبی دارید اما در لحظه‌های هیجانی ممکن است قانونتان را بشکنید. حتماً از سفارش OCO و قانون ۲۴ ساعت صبر استفاده کنید.';
    } else {
      title = 'هیجانی و مستعد FOMO / Revenge Trading!'; cls = 'chip-rose'; maxRisk = 'فعلاً فقط Spot با ریسک ۰.۵٪ — دوری از اهرم!';
      desc = 'هشدار جدی: بزرگ‌ترین دشمن حساب شما الان خود بازار نیست، بلکه عجله و هیجان است! ۳۰ روز آینده فقط روی تمرین با سرمایه کم و ثبت ژورنال تمرکز کنید.';
    }
    document.getElementById('ch5ArchResult').innerHTML = `
      <div class="callout ${cls === 'chip-emerald' ? 'emerald' : cls === 'chip-amber' ? 'amber' : 'rose'}" style="margin:0">
        <svg class="icon" style="color:var(--text-primary)"><use href="#i-ch5-compass"></use></svg>
        <div>
          <span class="chip ${cls}" style="margin-bottom:6px">${title}</span>
          <h4>سقف ریسک مجاز پیشنهادی: ${maxRisk}</h4>
          <p>${desc}</p>
        </div>
      </div>
    `;
    ch5DoneMissions.add('c5m4');
    localStorage.setItem(CH5_KEYS.missions, JSON.stringify([...ch5DoneMissions]));
    renderCh5Missions();
  });

  /* =====================================================================
     7 Rare Mindset & Survival Secrets
  ===================================================================== */
  const ch5Secrets = [
    ['قطع‌کن خودکار روزانه (Circuit Breaker: قانون ۲ ضرر)', 'چطور جلوی نابودی حساب در یک روز بد را بگیریم؟', 'اگر در یک روز ۲ حد ضرر متوالی خوردید، لپ‌تاپ و اپلیکیشن صرافی را تا فردا ببندید! مغز پس از ۲ باخت وارد حالت دفاعی و انتقام می‌شود و ۹۰٪ تخریب حساب‌ها در همین ساعات رخ می‌دهد.'],
    ['تله «پول سود است، مهم نیست!» (House Money Effect)', 'مغز چطور سودهایتان را دوباره به بازار پس می‌دهد؟', 'بسیاری از افراد بعد از یک سود ۵۰۰ دلاری بی‌محابا ریسک را بالا می‌برند چون فکر می‌کنند «این مال خودم نبود». در بازار هر ۱ دالر سود، دقیقاً به همان اندازه دالر اصلی ارزشمند است!'],
    ['قانون خروج پله‌ای (Scaling Out: 25% / 25% / 25% / 25%)', 'حل همیشگی پشیمانی «زود فروختم» یا «دیر فروختم»!', 'هیچ کس دقیقاً قله بازار را نمی‌داند. وقتی ارزتان رشد خوب داشت، در ۴ پله سود ذخیره کنید (مثلاً ۲۵٪ در +30%، ۲۵٪ در +60%، ۲۵٪ در +100% و ۲۵٪ آخر با Stop-Loss متحرک). این‌طوری همیشه برنده خارج می‌شوید!'],
    ['محاسبه معاملات بر اساس واحد R به‌جای دالر', 'چطور با رشد سرمایه دچار استرس نشویم؟', 'به جای گفتن «امروز ۵۰ دالر ضرر کردم»، بگویید «یک معامله -1R بود و دیشب +2.5R گرفتم». این کار فشار روانی عددها را می‌شکند و انضباط ریاضی می‌سازد.'],
    ['قانون ۲۴ ساعت خنک شدن (Cooling Timer)', 'پادزهر فوری ضد FOMO', 'قبل از خرید هر ارزی که در ۲۴ ساعت گذشته بیش از ۲۵٪ پامپ کرده یا در گروهی تبلیغ شده، یک تایمر ۲۴ ساعته بگذارید. در ۸۰٪ مواقع فردا صبح می‌فهمید چقدر تصمیم دیروزتان احساسی بوده!'],
    ['سوگیری بازماندگان (Survivorship Bias)', 'فریب اسکرین‌شات‌های سود اینستاگرام را نخورید!', 'هر کسی در شبکه‌های اجتماعی فقط آن ۱ معامله +300% خود را پست می‌کند، هیچ کس ۱۰ معامله ضررده‌اش را نشان نمی‌دهد! مقایسه خود با دیگران فقط باعث عجله و طمع می‌شود.'],
    ['کارت فرضیه قبل از ورود (Pre-Trade Thesis)', 'چطور معامله‌گری را از قمار جدا کنیم؟', 'قبل از زدن Buy سه خط بنویسید: (۱) دقیقاً چرا وارد می‌شوم؟ (۲) در چه قیمتی فرضیه‌ام باطل می‌شود (SL)؟ (۳) هدفم کجاست؟ اگر نتوانستید این ۳ خط را بنویسید، آن معامله فقط قمار است!']
  ];
  document.getElementById('ch5SecretsWrap').innerHTML = ch5Secrets.map(([t, s, body], i) => `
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
     4 Emotional Trap Scenarios
  ===================================================================== */
  const ch5Traps = [
    { who: 'ذهن شما بعد از حد ضرر', ch: 'لحظه خشم', msg: '«۳۰ دالر ضرر کردم! همین الان با اهرم 15x وارد می‌شوم تا در ۱۰ دقیقه پسش بگیرم!»', bad: true, exp: 'دام معامله انتقامی! این دقیقاً سریع‌ترین راه تبدیل یک ضرر کوچک به صفر شدن کل حساب است.' },
    { who: 'گروه تلگرامی شلوغ', ch: 'پیام پامپ', msg: '«عجله کنید! این ارز همین الان +55% رفته، تا نیم ساعت دیگر ۲ برابر می‌شود — الان بخرید!»', bad: true, exp: 'اوج FOMO! معمولاً خریدارانی که این لحظه می‌خرند سوخت خروج نهنگ‌ها می‌شوند.' },
    { who: 'توهم سر‌به‌سر شدن', ch: 'نگهداری اجباری', msg: '«روی یک میم‌کوین بی‌نام ۶۵٪ ضرر کرده‌ام، ولی تا برنگردد به قیمت خریدم نمی‌فروشم!»', bad: true, exp: 'بسیاری از میم‌کوین‌ها هیچ‌وقت به سقف قبلی برنمی‌گردند؛ نقدینگی باقی‌مانده را در فرصت‌های منطقی‌تر حفظ کنید.' },
    { who: 'معامله‌گر منضبط', ch: 'ژورنال روزانه', msg: '«امروز ۲ معامله حد ضرر خورد (-2R). طبق قانون توقف، سیستم را می‌بندم و فردا با ذهن آرام بررسی می‌کنم.»', bad: false, exp: 'تصمیم یک حرفه‌ای واقعی! حفظ آرامش و سرمایه از هر معامله‌ای مهم‌تر است.' }
  ];
  const c5TrapAns = {};
  document.getElementById('ch5TrapGrid').innerHTML = ch5Traps.map((s, i) => `
    <div class="phone-mock">
      <div class="phone-notch"></div>
      <div class="phone-header">
        <div class="phone-avatar"><svg class="icon icon-sm"><use href="#i-ch5-brain"></use></svg></div>
        <div><div style="font-size:0.84rem;font-weight:800">${s.who}</div><div style="font-size:0.72rem;color:var(--text-muted)">${s.ch}</div></div>
      </div>
      <div class="chat-bubble">${s.msg}</div>
      <div style="display:flex;gap:8px;margin-top:auto">
        <button class="btn btn-rose btn-sm" style="flex:1" data-c5t="${i}" data-g="true">تله احساسی</button>
        <button class="btn btn-emerald btn-sm" style="flex:1" data-c5t="${i}" data-g="false">تصمیم حرفه‌ای</button>
      </div>
      <div class="scam-fb" id="c5tfb-${i}"></div>
    </div>
  `).join('');
  view.querySelectorAll('[data-c5t]').forEach(btn => btn.addEventListener('click', () => {
    const i = Number(btn.dataset.c5t), ok = (btn.dataset.g === 'true') === ch5Traps[i].bad;
    c5TrapAns[i] = ok;
    const fb = document.getElementById(`c5tfb-${i}`);
    fb.className = `scam-fb show ${ok ? 'ok' : 'bad'}`;
    fb.textContent = (ok ? 'درست! ' : 'دقت بیشتر! ') + ch5Traps[i].exp;
    document.getElementById('ch5TrapScore').textContent = `امتیاز شما: ${_toFa(Object.values(c5TrapAns).filter(Boolean).length)} از ۴`;
  }));

  /* =====================================================================
     8 Practical Missions
  ===================================================================== */
  const ch5Missions = [
    ['c5m1', 'در اسلایدر ضرر (درس ۵.۲)، سود لازم برای جبران -50% و -80% را مشاهده کنید'],
    ['c5m2', 'با ماشین‌حساب حجم (درس ۵.۳)، یک معامله با ریسک دقیق ۱٪ و یک معامله با اهرم ۲۰x مقایسه کنید'],
    ['c5m3', 'شبیه‌ساز ۲۰ معامله (درس ۵.۵) را با نرخ برد ۴۰٪ و نسبت 1:2.5 اجرا کنید'],
    ['c5m4', 'تست شخصیت‌شناسی معامله‌گر (درس ۵.۷) را تکمیل کنید'],
    ['c5m5', 'روی کاغذ بنویسید کدام بخش پولتان «پول زندگی» است و نباید وارد بازار شود'],
    ['c5m6', 'سقف ضرر روزانه شخصی خودتان (مثلاً -2R) را تعریف و یادداشت کنید'],
    ['c5m7', 'یک مدل سبدچینی (محافظه‌کار/متعادل/تهاجمی) را برای سرمایه خود انتخاب کنید'],
    ['c5m8', 'در آزمون جامع فصل پنجم حداقل نمره ۸۰٪ (۷ از ۸) بگیرید']
  ];
  function renderCh5Missions() {
    document.getElementById('ch5MissionsList').innerHTML = ch5Missions.map(([id, title]) => `
      <div class="mission-row ${ch5DoneMissions.has(id) ? 'done' : ''}" data-c5mid="${id}">
        <div class="check-box"><svg class="icon icon-sm" style="width:14px;height:14px;stroke-width:3"><use href="#i-check"></use></svg></div>
        <div class="m-title" style="font-size:0.89rem;font-weight:700">${title}</div>
      </div>
    `).join('');
    view.querySelectorAll('[data-c5mid]').forEach(r => r.addEventListener('click', () => {
      const id = r.dataset.c5mid;
      if (ch5DoneMissions.has(id)) ch5DoneMissions.delete(id); else ch5DoneMissions.add(id);
      localStorage.setItem(CH5_KEYS.missions, JSON.stringify([...ch5DoneMissions]));
      renderCh5Missions();
    }));
    const pct = Math.round((ch5DoneMissions.size / ch5Missions.length) * 100);
    document.getElementById('ch5MissionPct').textContent = _toFa(pct) + '٪';
    document.getElementById('ch5MissionBar').style.width = pct + '%';
    document.getElementById('ch5MissionBanner').classList.toggle('show', pct === 100);
  }
  document.getElementById('ch5GoQuizBtn').addEventListener('click', () => setCh5Lesson(9));
  renderCh5Missions();

  /* =====================================================================
     Comprehensive 8-Question Quiz
  ===================================================================== */
  const ch5QuizData = [
    ['اگر حسابی ۵۰٪ ضرر کند، برای برگشت به نقطه صفر چند درصد سود لازم دارد؟', ['۵۰٪', '۷۵٪', '۱۰۰٪', '۲۵٪'], 2, 'از ۱,۰۰۰ به ۵۰۰ رسیده‌اید؛ برای برگشت از ۵۰۰ به ۱,۰۰۰ باید ۵۰۰ تا بسازید که دقیقاً ۱۰۰٪ است!'],
    ['طبق قانون ۱٪ ریسک، اگر سرمایه شما ۱,۰۰۰ دالر باشد، حداکثر ضرر مجاز در یک معامله چقدر است؟', ['۱۰۰ دالر', '۵۰ دالر', '۱۰ دالر', '۲۰۰ دالر'], 2, '۱٪ از ۱,۰۰۰ دالر برابر ۱۰ دالر است؛ به این شکل حتی با چندین باخت پشت‌سرهم حساب سالم می‌ماند.'],
    ['یک معامله‌گر با نرخ برد ۴۰٪ و نسبت سود به ضرر 1:3 در بلندمدت چه وضعیتی دارد؟', ['حتماً ورشکست می‌شود', 'سودآور است (Expectancy مثبت)', 'صفر به صفر', 'فقط در اهرم ۲۰x کار می‌کند'], 1, '(0.40 × 3) - (0.60 × 1) = +0.60R به‌ازای هر معامله؛ مثبت و سودآور!'],
    ['بهترین تعریف «معامله انتقامی (Revenge Trading)» چیست؟', ['خرید بیت‌کوین در کف', 'ورود عجولانه با حجم بیشتر بلافاصله بعد از ضرر برای پس گرفتن پول', 'نوشتن ژورنال', 'استفاده از OCO'], 1, 'معامله انتقامی ناشی از خشم است و اصلی‌ترین دلیل صفر شدن حساب‌هاست.'],
    ['اگر قیمت لیکوییدیشن در معامله اهرم‌دار بالاتر از Stop-Loss (در خرید) باشد چه می‌شود؟', ['خیلی خوب است', 'قبل از اینکه حد ضرر فعال شود، کل مارجین لیکویید و صفر می‌شود', 'کارمزد رایگان می‌شود', 'سود دو برابر می‌شود'], 1, 'همیشه باید حد ضرر خیلی پیش از نقطه لیکوییدیشن قرار بگیرد.'],
    ['مزیت اصلی «خروج پله‌ای» (مثلاً فروش ۲۵٪ در هر هدف) چیست؟', ['افزایش کارمزد', 'ذخیره سود واقعی و حذف فشار حدس زدن دقیق قله بازار', 'لغو مالیات', 'حذف نیاز به بررسی بازار'], 1, 'خروج پله‌ای هم سودتان را قفل می‌کند و هم اجازه می‌دهد با بخشی از سرمایه در روند بزرگ‌تر بمانید.'],
    ['قانون ۲ ضرر متوالی (Circuit Breaker) چه می‌گوید؟', ['حجم را دوبرابر کنید', 'پس از ۲ باخت در یک روز توقف کنید و با ذهن آرام فردا برگردید', 'هرگز معامله نکنید', 'روی میم‌کوین بروید'], 1, 'توقف کوتاه در روز بد جلوی زنجیره تصمیمات احساسی را می‌گیرد.'],
    ['چرا نگه داشتن ۱۰٪ تا ۲۰٪ نقدینگی (USDT) در سبد هوشمند مهم است؟', ['چون سودی ندارد', 'برای خرید آرام در ریزش‌های ناگهانی و کنترل استرس در افت بازار', 'برای هدیه به صرافی', 'قانون اجباری است'], 1, 'نقدینگی آزاد قدرت واکنش در لحظه وحشت بازار را به شما می‌دهد.']
  ];
  let c5QAns = {}, c5QGraded = false;
  function renderCh5Quiz() {
    document.getElementById('ch5QuizWrap').innerHTML = ch5QuizData.map(([q, opts, ans, exp], qi) => `
      <div class="quiz-card">
        <div style="font-weight:800;font-size:0.93rem"><span class="chip chip-rose" style="margin-left:8px">${_toFa(qi + 1)}</span>${q}</div>
        <div class="quiz-opts">
          ${opts.map((o, oi) => {
            let c = 'quiz-opt';
            if (!c5QGraded && c5QAns[qi] === oi) c += ' selected';
            if (c5QGraded && oi === ans) c += ' correct';
            else if (c5QGraded && c5QAns[qi] === oi && oi !== ans) c += ' wrong';
            return `<button class="${c}" data-c5qi="${qi}" data-c5oi="${oi}" ${c5QGraded ? 'disabled' : ''}>${o}</button>`;
          }).join('')}
        </div>
        <div class="quiz-exp ${c5QGraded ? 'show' : ''}"><strong>توضیح:</strong> ${exp}</div>
      </div>
    `).join('');
    view.querySelectorAll('.quiz-opt').forEach(b => b.addEventListener('click', () => {
      if (c5QGraded) return;
      c5QAns[Number(b.dataset.c5qi)] = Number(b.dataset.c5oi);
      renderCh5Quiz();
    }));
  }
  document.getElementById('ch5GradeQuiz').addEventListener('click', () => {
    if (Object.keys(c5QAns).length < ch5QuizData.length) return _toast('لطفاً به همه ۸ سوال پاسخ دهید');
    c5QGraded = true; renderCh5Quiz();
    const correct = ch5QuizData.filter((q, i) => c5QAns[i] === q[2]).length;
    const pct = Math.round((correct / ch5QuizData.length) * 100);
    const prev = Number(localStorage.getItem(CH5_KEYS.quizBest) || 0);
    if (pct > prev) localStorage.setItem(CH5_KEYS.quizBest, String(pct));
    if (pct >= 80) {
      ch5DoneMissions.add('c5m8');
      localStorage.setItem(CH5_KEYS.missions, JSON.stringify([...ch5DoneMissions]));
      renderCh5Missions();
    }
    document.getElementById('ch5QuizBanner').classList.add('show');
    document.getElementById('ch5QuizTitle').textContent = pct >= 80 ? 'تبریک! فصل پنجم را با ذهنیت یک حرفه‌ای قبول شدید' : 'توضیحات را مرور کنید و دوباره امتحان دهید';
    document.getElementById('ch5QuizDesc').textContent = `${_toFa(correct)} پاسخ درست از ${_toFa(ch5QuizData.length)} سوال.`;
    document.getElementById('ch5QuizPct').textContent = _toFa(pct) + '٪';
    document.getElementById('ch5QuizPct').style.color = pct >= 80 ? 'var(--emerald)' : 'var(--amber)';
  });
  document.getElementById('ch5ResetQuiz').addEventListener('click', () => {
    c5QAns = {}; c5QGraded = false;
    document.getElementById('ch5QuizBanner').classList.remove('show');
    renderCh5Quiz();
  });
  renderCh5Quiz();

  // Init
  renderCh5Tabs();
  renderCh5Footers();
  updateCh5Progress();
})();