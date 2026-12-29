/* =====================================================================
   CryptoPro Academy — Premium Visual Polish, Real Images & Lock Theme
   - Automatically updates outdated hero "coming soon" text
   - Adds 18 UNIQUE free Unsplash photos (8 Hub cards + 10 Chapter cards)
   - Graceful offline fallback (zero broken image icons)
   - Tasteful grayscale locked state (until valid serial is entered)
   - Live Coin Market Cards with 7-day SVG Sparkline Charts (CoinGecko)
   - Zero infinite MutationObservers (zero lag), zero emojis
===================================================================== */
(function () {
  'use strict';

  // ==================== 18 UNIQUE FREE UNSPLASH PHOTOS ====================
  const HUB_IMAGES = {
    courses:   'https://images.unsplash.com/photo-1639803812104-7fe5161508a1?w=700&q=75&auto=format&fit=crop',
    candles:   'https://images.unsplash.com/photo-1634542984003-e0fb8e200e91?w=700&q=75&auto=format&fit=crop',
    analysis:  'https://images.unsplash.com/photo-1744782211816-c5224434614f?w=700&q=75&auto=format&fit=crop',
    tools:     'https://images.unsplash.com/photo-1653361860636-36f2fb89eab9?w=700&q=75&auto=format&fit=crop',
    news:      'https://images.unsplash.com/photo-1647511256098-75416d6500d8?w=700&q=75&auto=format&fit=crop',
    sim:       'https://images.unsplash.com/photo-1767424412548-1a1ac7f4b9bc?w=700&q=75&auto=format&fit=crop',
    glossary:  'https://images.unsplash.com/photo-1741795821616-3ccb58c11f6e?w=700&q=75&auto=format&fit=crop',
    resources: 'https://images.unsplash.com/photo-1768055104910-8c8d213835fb?w=700&q=75&auto=format&fit=crop'
  };

  const CHAPTER_IMAGES = {
    1:  'https://images.unsplash.com/photo-1631758236057-0aedf1bc584d?w=700&q=75&auto=format&fit=crop',
    2:  'https://images.unsplash.com/photo-1592933517664-ef7151097c5f?w=700&q=75&auto=format&fit=crop',
    3:  'https://images.unsplash.com/photo-1644088379091-d574269d422f?w=700&q=75&auto=format&fit=crop',
    4:  'https://images.unsplash.com/photo-1643488056768-fe017dc164b6?w=700&q=75&auto=format&fit=crop',
    5:  'https://images.unsplash.com/photo-1617791160536-598cf32026fb?w=700&q=75&auto=format&fit=crop',
    6:  'https://images.unsplash.com/photo-1689732888407-310424e3a372?w=700&q=75&auto=format&fit=crop',
    7:  'https://images.unsplash.com/photo-1737505599162-d9932323a889?w=700&q=75&auto=format&fit=crop',
    8:  'https://images.unsplash.com/photo-1671550877097-e7d17d3c5cbd?w=700&q=75&auto=format&fit=crop',
    9:  'https://images.unsplash.com/photo-1591696205602-2f950c417cb9?w=700&q=75&auto=format&fit=crop',
    10: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=700&q=75&auto=format&fit=crop'
  };
  // ========================================================================

  const style = document.createElement('style');
  style.textContent = `
    /* Glassy Topbar */
    .topbar {
      background: color-mix(in srgb, var(--bg-surface) 84%, transparent) !important;
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      box-shadow: 0 4px 20px -12px rgba(15, 23, 42, 0.14);
    }

    /* Upgraded Hero */
    .dash-hero {
      border: 1px solid rgba(255, 255, 255, 0.16);
      background:
        radial-gradient(circle at 82% 18%, rgba(16, 185, 129, 0.28), transparent 40%),
        radial-gradient(circle at 12% 88%, rgba(56, 189, 248, 0.24), transparent 42%),
        linear-gradient(128deg, #0b1120 0%, #172554 48%, #064e3b 100%) !important;
    }
    .pl-hero-pills { display: flex; flex-wrap: wrap; gap: 7px; margin-top: 16px; }
    .pl-hero-pill {
      display: inline-flex; align-items: center; gap: 6px;
      padding: 5px 11px; border-radius: 999px; font-size: 0.74rem; font-weight: 700;
      background: rgba(255, 255, 255, 0.1); border: 1px solid rgba(255, 255, 255, 0.18);
      color: rgba(255, 255, 255, 0.92);
    }

    /* Sparkline Live Coin Market Cards */
    .ticker-bar {
      display: grid !important;
      grid-template-columns: repeat(6, minmax(158px, 1fr));
      gap: 11px !important;
      overflow-x: auto;
      padding: 4px 2px 10px !important;
      margin-bottom: 18px !important;
    }
    .pl-coin-card {
      background: var(--bg-surface); border: 1px solid var(--border);
      border-radius: 17px; padding: 12px 13px 10px;
      display: flex; flex-direction: column; gap: 6px;
      box-shadow: var(--shadow-xs);
      transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
    }
    .pl-coin-card:hover { transform: translateY(-3px); border-color: var(--border-strong); box-shadow: var(--shadow-md); }
    .pl-coin-top { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
    .pl-coin-id { display: flex; align-items: center; gap: 8px; }
    .pl-coin-icon {
      width: 30px; height: 30px; border-radius: 50%; display: grid; place-items: center;
      box-shadow: 0 4px 12px -4px rgba(15, 23, 42, 0.25); flex-shrink: 0;
    }
    .pl-coin-chg { font-family: var(--font-mono); font-size: 0.69rem; font-weight: 800; padding: 2px 7px; border-radius: 999px; direction: ltr; }
    .pl-coin-chg.up { background: var(--emerald-soft); color: var(--emerald); }
    .pl-coin-chg.dn { background: var(--rose-soft); color: var(--rose); }
    .pl-coin-price { font-family: var(--font-mono); font-size: 1.02rem; font-weight: 900; direction: ltr; text-align: left; color: var(--text-primary); }
    .pl-spark { width: 100%; height: 28px; display: block; margin-top: 2px; }
    .pl-ticker-meta { display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; font-size: 0.78rem; color: var(--text-muted); font-weight: 700; }

    /* Hub Cards with Real Photo Banners */
    .hub-card { padding: 0 !important; gap: 0 !important; }
    .pl-hub-media {
      position: relative; height: 126px; width: 100%; overflow: hidden;
      background: linear-gradient(135deg, #1e293b, #1e3a8a);
    }
    .pl-hub-media img {
      width: 100%; height: 100%; object-fit: cover; display: block;
      transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .hub-card:hover .pl-hub-media img { transform: scale(1.06); }
    .pl-hub-scrim {
      position: absolute; inset: 0;
      background: linear-gradient(180deg, rgba(15, 23, 42, 0.18) 0%, rgba(15, 23, 42, 0.68) 100%);
      pointer-events: none;
    }
    .pl-hub-media .hub-icon-wrap {
      position: absolute; bottom: 10px; right: 12px; z-index: 2;
      width: 38px !important; height: 38px !important; border-radius: 11px !important;
      box-shadow: 0 6px 16px rgba(0, 0, 0, 0.25);
    }
    .pl-hub-media .chip {
      position: absolute; bottom: 12px; left: 12px; z-index: 2;
      background: rgba(255, 255, 255, 0.92) !important; color: #0f172a !important;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
    }
    .pl-hub-body { padding: 15px 16px 14px; display: flex; flex-direction: column; gap: 8px; flex: 1; }
    .pl-hub-body h3 { font-size: 0.95rem; font-weight: 800; line-height: 1.38; margin: 0; }
    .pl-hub-body p { font-size: 0.79rem; color: var(--text-secondary); line-height: 1.56; flex: 1; margin: 0; }

    /* Chapter Cards with Real Full-Bleed Photography */
    .chapter-cover { height: 142px !important; position: relative; }
    .pl-ch-img {
      position: absolute; inset: 0; width: 100%; height: 100%;
      object-fit: cover; z-index: 0;
      transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .chapter-card:hover .pl-ch-img { transform: scale(1.06); }
    .pl-ch-scrim {
      position: absolute; inset: 0; z-index: 1; pointer-events: none;
      background: linear-gradient(180deg, rgba(15, 23, 42, 0.26) 0%, rgba(15, 23, 42, 0.72) 100%);
    }
    .chapter-cover > div, .chapter-cover .cover-art-icon { position: relative; z-index: 2; }
    .chapter-cover .cover-num { background: rgba(255,255,255,0.92) !important; color: #0f172a !important; }
    .chapter-cover > div:first-child > div { color: #f1f5f9 !important; opacity: 0.95 !important; text-shadow: 0 1px 4px rgba(0,0,0,0.45); }
    .chapter-cover .cover-art-icon {
      width: 52px !important; height: 52px !important; border-radius: 15px !important;
      background: rgba(255, 255, 255, 0.88) !important; color: #0f172a !important;
    }

    /* Value Strip */
    .pl-value-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; margin-bottom: 28px; }
    .pl-value-card {
      background: var(--bg-surface); border: 1px solid var(--border);
      border-radius: 20px; padding: 18px 20px;
      display: flex; align-items: center; gap: 14px; box-shadow: var(--shadow-xs);
    }
    .pl-value-card h3 { font-size: 0.94rem; font-weight: 800; margin-bottom: 2px; }
    .pl-value-card p { font-size: 0.79rem; color: var(--text-secondary); line-height: 1.55; }

    /* Branded Footer */
/* Professional Multi-Column SaaS Footer */
    .pl-footer {
      margin-top: 42px;
      background: var(--bg-surface);
      border: 1px solid var(--border);
      border-radius: 24px;
      padding: 32px 28px 22px;
      box-shadow: var(--shadow-sm);
      color: var(--text-secondary);
      position: relative;
      overflow: hidden;
    }
    .pl-footer::before {
      content: "";
      position: absolute; top: 0; left: 0; right: 0; height: 3px;
      background: linear-gradient(90deg, #059669, #2563eb, #4f46e5, #d97706);
      opacity: 0.9;
    }
    .pl-ft-grid {
      display: grid;
      grid-template-columns: 1.45fr 1fr 1fr 1.15fr;
      gap: 28px;
      padding-bottom: 24px;
      border-bottom: 1px solid var(--border);
    }
    .pl-ft-brand-head {
      display: flex; align-items: center; gap: 11px; margin-bottom: 12px;
    }
    .pl-ft-brand-name { font-size: 1.04rem; font-weight: 900; color: var(--text-primary); line-height: 1.2; }
    .pl-ft-brand-sub { font-size: 0.72rem; font-weight: 700; color: var(--blue); }
    .pl-ft-desc { font-size: 0.83rem; line-height: 1.78; color: var(--text-secondary); margin-bottom: 14px; max-width: 310px; }
    .pl-ft-stats { display: flex; flex-wrap: wrap; gap: 6px; }
    .pl-ft-stat {
      padding: 3px 9px; border-radius: 999px; font-size: 0.7rem; font-weight: 700;
      background: var(--bg-subtle); border: 1px solid var(--border); color: var(--text-muted);
    }
    .pl-ft-col h4 {
      font-size: 0.88rem; font-weight: 900; color: var(--text-primary);
      margin-bottom: 12px;
    }
    .pl-ft-links { display: flex; flex-direction: column; gap: 7px; list-style: none; }
    .pl-ft-link {
      background: none; border: none; padding: 3px 0; cursor: pointer;
      color: var(--text-secondary); font-family: inherit; font-size: 0.82rem; font-weight: 600;
      text-align: right; text-decoration: none; display: inline-flex; align-items: center; gap: 7px;
      transition: color 0.16s ease, transform 0.16s ease; width: fit-content;
    }
    .pl-ft-link:hover { color: var(--blue); transform: translateX(-3px); }
    .pl-ft-contact-card {
      display: flex; align-items: center; justify-content: space-between; gap: 8px;
      padding: 9px 12px; border-radius: 12px; background: var(--bg-subtle);
      border: 1px solid var(--border); text-decoration: none; color: var(--text-primary);
      margin-bottom: 8px; font-size: 0.79rem; transition: all 0.16s ease;
    }
    .pl-ft-contact-card:hover { border-color: var(--blue-border); background: var(--blue-soft); }
    .pl-ft-contact-card.tg { border-color: var(--blue-border); background: var(--blue-soft); }
    .pl-ft-disclaimer {
      margin-top: 18px; padding: 11px 14px; border-radius: 12px;
      background: var(--bg-subtle); border: 1px solid var(--border);
      font-size: 0.76rem; color: var(--text-muted); line-height: 1.72;
      display: flex; align-items: flex-start; gap: 9px;
    }
    .pl-ft-bottom {
      margin-top: 16px; padding-top: 14px; border-top: 1px dashed var(--border);
      display: flex; align-items: center; justify-content: space-between;
      gap: 12px; flex-wrap: wrap; font-size: 0.77rem; color: var(--text-muted);
    }
    .pl-ft-copy { font-weight: 700; color: var(--text-secondary); }
    .pl-ft-badges { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    @media (max-width: 1020px) { .pl-ft-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    @media (max-width: 600px) { .pl-ft-grid { grid-template-columns: 1fr; } .pl-footer { padding: 24px 18px 18px; } }

    /* Grayscale Inactive Locked Mode */
    body.cp-locked .chapter-card,
    body.cp-locked .hub-card:not([data-hub="courses"]) {
      filter: grayscale(0.95) saturate(0.2);
      opacity: 0.76;
      border-color: var(--border) !important;
      box-shadow: none !important;
    }
    body.cp-locked .chapter-card:hover,
    body.cp-locked .hub-card:not([data-hub="courses"]):hover {
      filter: grayscale(0.15) saturate(0.95);
      opacity: 0.98;
      border-color: var(--blue-border) !important;
      box-shadow: var(--shadow-md) !important;
    }
    body.cp-locked #sideHubsNav .side-item,
    body.cp-locked #sideUnlockedNav .side-item { opacity: 0.62; filter: grayscale(0.85); }
    body.cp-locked #sideHubsNav .side-item:hover,
    body.cp-locked #sideUnlockedNav .side-item:hover { opacity: 1; filter: grayscale(0); }
    body.cp-locked #sideLessonsGroup { opacity: 0.52; filter: grayscale(0.9); }

    body.cp-locked #lcTopPill { animation: plGlowPulse 2.6s infinite ease-in-out; }
    @keyframes plGlowPulse {
      0%, 100% { box-shadow: 0 0 0 0 rgba(217, 119, 6, 0.28); }
      50% { box-shadow: 0 0 0 6px rgba(217, 119, 6, 0); }
    }

    @media (max-width: 1180px) { .ticker-bar { grid-template-columns: repeat(3, minmax(160px, 1fr)); } }
    @media (max-width: 820px) {
      .pl-value-grid { grid-template-columns: 1fr; }
      .ticker-bar { grid-template-columns: repeat(2, minmax(150px, 1fr)); }
    }
  `;
  document.head.appendChild(style);

/* =====================================================================
     1. Updated Hero Badge, Headline, Subtitle & All-Inclusive Pills
  ===================================================================== */
  const heroBadge = document.querySelector('.dash-hero-badge');
  if (heroBadge) {
    heroBadge.innerHTML = `<svg class="icon icon-sm"><use href="#i-sparkles"></use></svg>آکادمی کریپتو • آموزش، صرافی‌ها، ویدیو، تحلیل، ابزار و اخبار در یک‌جا`;
  }

  const heroP = document.querySelector('.dash-hero p');
  if (heroP) {
    heroP.innerHTML = 'تمام <strong>۱۰ فصل دوره جامع ۰ تا ۱۰۰</strong>، <strong>آموزش کامل Binance / Bybit / OKX (۲۷ درس)</strong>، <strong>۲۵ ویدیوی برتر یوتیوب</strong>، <strong>۳۲ کندل انیمیشن‌دار</strong>، <strong>۲۰ ستاپ تحلیل</strong>، <strong>۸ ماشین‌حساب حرفه‌ای</strong>، <strong>اخبار زنده بازار</strong>، <strong>شبیه‌ساز $10,000</strong>، <strong>دیکشنری A–Z</strong> و <strong>۸ قالب PDF چاپی</strong> همگی کامل و یک‌جا آماده استفاده هستند!';
  }

  const hubsSub = document.querySelector('#platformHubsSection .dash-sec-head p');
  if (hubsSub) {
    hubsSub.textContent = 'تمام بخش‌های تخصصی، مسیر صرافی‌ها و آرشیو ویدیویی پلتفرم کامل و فعال هستند.';
  }

  const heroPillsHost = document.querySelector('.dash-hero > div:first-child');
  if (heroPillsHost) {
    const oldPills = heroPillsHost.querySelector('.pl-hero-pills');
    if (oldPills) oldPills.remove();
    const pills = document.createElement('div');
    pills.className = 'pl-hero-pills';
    pills.innerHTML = [
      ['i-book', '۱۰ فصل کامل ۰ تا ۱۰۰'],
      ['i-wallet', 'صرافی‌ها (۲۷ درس)'],
      ['i-sparkles', '۲۵ ویدیوی برتر'],
      ['i-candle', '۳۲ کندل انیمیشن‌دار'],
      ['i-chart', '۲۰ ستاپ تحلیل'],
      ['i-calc', '۸ ماشین‌حساب حرفه‌ای'],
      ['i-news', 'اخبار زنده رایگان'],
      ['i-gamepad', 'شبیه‌ساز $10,000'],
      ['i-globe', 'دیکشنری ۷۵+ اصطلاح'],
      ['i-download', '۸ قالب PDF چاپی']
    ].map(([ic, txt]) => `<span class="pl-hero-pill"><svg class="icon icon-sm" style="width:13px;height:13px"><use href="#${ic}"></use></svg>${txt}</span>`).join('');
    heroPillsHost.appendChild(pills);
  }
  /* =====================================================================
     2. Upgrade Hub Cards with Real Unique Cover Photography
  ===================================================================== */
  function upgradeHubCards() {
    document.querySelectorAll('#platformHubsGrid .hub-card').forEach(card => {
      if (card.querySelector('.pl-hub-media')) return;
      const id = card.dataset.hub;
      const top = card.querySelector('.hub-top');
      const h3 = card.querySelector('h3');
      const p = card.querySelector('p');
      const foot = card.querySelector('.hub-foot');
      if (!top || !h3 || !p || !foot) return;

      const media = document.createElement('div');
      media.className = 'pl-hub-media';
      const imgUrl = HUB_IMAGES[id] || '';
      if (imgUrl) {
        const img = document.createElement('img');
        img.src = imgUrl;
        img.alt = h3.textContent || '';
        img.loading = 'lazy';
        img.onerror = () => img.remove();
        media.appendChild(img);
      }
      const scrim = document.createElement('div');
      scrim.className = 'pl-hub-scrim';
      media.appendChild(scrim);

      const iconWrap = top.querySelector('.hub-icon-wrap');
      const chip = top.querySelector('.chip');
      if (iconWrap) media.appendChild(iconWrap);
      if (chip) media.appendChild(chip);

      const body = document.createElement('div');
      body.className = 'pl-hub-body';
      body.appendChild(h3);
      body.appendChild(p);
      body.appendChild(foot);

      top.remove();
      card.appendChild(media);
      card.appendChild(body);
    });
  }

  /* =====================================================================
     3. Upgrade Chapter Covers with Real Unique Topic Photography
  ===================================================================== */
  function upgradeChapterCards() {
    document.querySelectorAll('#chaptersGrid .chapter-card').forEach(card => {
      const cov = card.querySelector('.chapter-cover');
      if (!cov || cov.querySelector('.pl-ch-img')) return;
      const id = Number(card.dataset.openCh);
      const url = CHAPTER_IMAGES[id];
      if (!url) return;

      const img = document.createElement('img');
      img.className = 'pl-ch-img';
      img.src = url;
      img.alt = '';
      img.loading = 'lazy';
      img.onerror = () => img.remove();

      const scrim = document.createElement('div');
      scrim.className = 'pl-ch-scrim';

      cov.prepend(scrim);
      cov.prepend(img);
    });
  }

  // Run safely after initial fetch renders cards (no infinite observer!)
  upgradeHubCards();
  setTimeout(() => { upgradeHubCards(); upgradeChapterCards(); }, 280);
  setTimeout(() => { upgradeHubCards(); upgradeChapterCards(); }, 950);
  setTimeout(() => { upgradeHubCards(); upgradeChapterCards(); }, 2000);

  /* =====================================================================
     4. Grayscale Locked Mode Status
  ===================================================================== */
  fetch('/api/license/status')
    .then(r => r.json())
    .then(d => {
      const ok = Boolean(d && d.valid);
      document.body.classList.toggle('cp-locked', !ok);
      document.body.classList.toggle('cp-unlocked', ok);
    })
    .catch(() => {
      document.body.classList.add('cp-locked');
    });

  /* =====================================================================
     5. Glossy Live Coin Cards with 7-Day Sparklines
  ===================================================================== */
  const coins = [
    { id: 'bitcoin', sym: 'BTC', name: 'بیت‌کوین', bg: '#F7931A', price: 94200, chg: 2.14,
      icon: '<text x="16" y="21.5" text-anchor="middle" font-family="JetBrains Mono" font-size="16" font-weight="800" fill="#fff">₿</text>',
      spark: [88,89,88.4,90.1,91.2,90.6,92.4,93.1,92.8,94.2] },
    { id: 'ethereum', sym: 'ETH', name: 'اتریوم', bg: '#627EEA', price: 3320, chg: 1.48,
      icon: '<polygon points="16,6 9.5,16.5 16,20.2 22.5,16.5" fill="#fff"/><polygon points="16,22 9.5,18.2 16,26 22.5,18.2" fill="#e2e8f0"/>',
      spark: [3190,3220,3180,3250,3240,3285,3260,3310,3295,3320] },
    { id: 'solana', sym: 'SOL', name: 'سولانا', bg: '#0f172a', price: 188.4, chg: 4.35,
      icon: '<path d="M9 11h14l-2.4 2.7H6.6zm0 4.2h14l-2.4 2.7H6.6zm0 4.2h14l-2.4 2.7H6.6z" fill="#14F195" transform="scale(0.84) translate(3,2.2)"/>',
      spark: [176,178,177,180,183,181,185,184,187,188.4] },
    { id: 'binancecoin', sym: 'BNB', name: 'بی‌ان‌بی', bg: '#F3BA2F', price: 655.2, chg: -0.62,
      icon: '<path d="M16 7l3.2 3.2L16 13.4l-3.2-3.2zm0 11.6l3.2 3.2L16 25l-3.2-3.2zm-6.8-5.8L12.4 16l-3.2 3.2L6 16zm13.6 0L26 16l-3.2 3.2-3.2-3.2zm-6.8 0.4l2.8 2.8-2.8 2.8-2.8-2.8z" fill="#fff"/>',
      spark: [668,664,666,660,662,658,661,656,657,655.2] },
    { id: 'tron', sym: 'TRX', name: 'ترون', bg: '#EF0027', price: 0.261, chg: 0.92,
      icon: '<path d="M8 9l15.5 3.6L14 25z" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><path d="M8 9l8.5 7.5 7-3.9M16.5 16.5L14 25" stroke="#fff" stroke-width="1.6"/>',
      spark: [0.252,0.254,0.253,0.256,0.255,0.258,0.257,0.259,0.260,0.261] },
    { id: 'tether', sym: 'USDT', name: 'تتر', bg: '#26A17B', price: 1.000, chg: 0.01,
      icon: '<text x="16" y="21.5" text-anchor="middle" font-family="JetBrains Mono" font-size="15" font-weight="800" fill="#fff">₮</text>',
      spark: [0.999,1.0,1.001,1.0,0.999,1.0,1.0,1.001,1.0,1.0] }
  ];

  function buildSpark(arr, isUp, gid) {
    const clean = (arr && arr.length >= 4) ? arr : [1, 1.01, 1.005, 1.02];
    const step = Math.max(1, Math.floor(clean.length / 24));
    const pts = clean.filter((_, i) => i % step === 0);
    const min = Math.min(...pts), max = Math.max(...pts);
    const span = Math.max(min * 0.0005, max - min);
    const W = 136, H = 28;
    const xAt = i => (i / (pts.length - 1)) * W;
    const yAt = v => 3 + (1 - (v - min) / span) * (H - 6);
    const line = pts.map((v, i) => `${i === 0 ? 'M' : 'L'}${xAt(i).toFixed(1)} ${yAt(v).toFixed(1)}`).join(' ');
    const area = `${line} L${W} ${H} L0 ${H} Z`;
    const col = isUp ? '#059669' : '#e11d48';
    return `<svg class="pl-spark" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${col}" stop-opacity="0.28"/><stop offset="100%" stop-color="${col}" stop-opacity="0"/></linearGradient></defs><path d="${area}" fill="url(#${gid})"/><path d="${line}" fill="none" stroke="${col}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }

  function renderPremiumTicker(apiRows, isLive) {
    const bar = document.getElementById('coinTickerBar');
    if (!bar) return;
    let meta = document.getElementById('plTickerMeta');
    if (!meta) {
      meta = document.createElement('div');
      meta.className = 'pl-ticker-meta';
      meta.id = 'plTickerMeta';
      bar.parentNode.insertBefore(meta, bar);
    }
    meta.innerHTML = `<span style="display:flex;align-items:center;gap:7px"><span class="live-dot" style="background:${isLive ? 'var(--emerald)' : 'var(--amber)'}"></span>${isLive ? 'نمای زنده بازار (روند ۷ روزه)' : 'نمای مرجع بازار (روند ۷ روزه)'}</span><span class="mono" style="font-size:0.71rem">CoinGecko Free Feed</span>`;
    bar.innerHTML = coins.map((c, idx) => {
      const row = apiRows?.find(r => r.id === c.id);
      const p = row?.current_price ?? c.price;
      const chg = row?.price_change_percentage_24h ?? c.chg;
      const spark = row?.sparkline_in_7d?.price ?? c.spark;
      const fmt = p >= 1000 ? '$' + Math.round(p).toLocaleString('en-US') : p >= 10 ? '$' + p.toFixed(2) : '$' + p.toFixed(3);
      const isUp = chg >= 0;
      return `<div class="pl-coin-card"><div class="pl-coin-top"><div class="pl-coin-id"><span class="pl-coin-icon" style="background:${c.bg}"><svg width="24" height="24" viewBox="0 0 32 32">${c.icon}</svg></span><div><div class="coin-sym">${c.sym}</div><div class="coin-name">${c.name}</div></div></div><span class="pl-coin-chg ${isUp ? 'up' : 'dn'}">${isUp ? '+' : ''}${chg.toFixed(2)}%</span></div><div class="pl-coin-price">${fmt}</div>${buildSpark(spark, isUp, `plsp${idx}`)}</div>`;
    }).join('');
  }
  renderPremiumTicker(null, false);
  fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=bitcoin,ethereum,solana,binancecoin,tron,tether&sparkline=true&price_change_percentage=24h')
    .then(r => r.ok ? r.json() : Promise.reject())
    .then(rows => { if (Array.isArray(rows) && rows.length) renderPremiumTicker(rows, true); })
    .catch(() => {});

  /* =====================================================================
     6. Value Cards Strip & Branded Dashboard Footer
  ===================================================================== */
  const hubsSec = document.getElementById('platformHubsSection');
  if (hubsSec && !document.getElementById('plValueStrip')) {
    const strip = document.createElement('div');
    strip.className = 'pl-value-grid';
    strip.id = 'plValueStrip';
    strip.innerHTML = `
      <div class="pl-value-card"><svg width="54" height="54" viewBox="0 0 56 56" fill="none" style="flex-shrink:0"><rect width="56" height="56" rx="16" fill="var(--blue-soft)"/><path d="M16 36l8-11 7 7 9-13" stroke="var(--blue)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="40" cy="19" r="3.5" fill="var(--emerald)"/></svg><div><h3>یادگیری تصویری و عملی</h3><p>بدون دیوارهای متن خسته‌کننده — با نمودار، شبیه‌ساز و انیمیشن‌های زنده تمرین می‌کنید.</p></div></div>
      <div class="pl-value-card"><svg width="54" height="54" viewBox="0 0 56 56" fill="none" style="flex-shrink:0"><rect width="56" height="56" rx="16" fill="var(--emerald-soft)"/><path d="M28 13l12 5v10c0 8-5.2 13.5-12 16-6.8-2.5-12-8-12-16V18l12-5z" stroke="var(--emerald)" stroke-width="2.6" fill="none"/><path d="M22.5 28.5l3.8 3.8 7.5-7.8" stroke="var(--emerald)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg><div><h3>ویژه شرایط واقعی افغان‌ها</h3><p>از ترفندهای P2P و کاهش کارمزد ترون تا امنیت کیف پول و ضدکلاهبرداری تلگرامی.</p></div></div>
      <div class="pl-value-card"><svg width="54" height="54" viewBox="0 0 56 56" fill="none" style="flex-shrink:0"><rect width="56" height="56" rx="16" fill="var(--amber-soft)"/><circle cx="28" cy="28" r="12" stroke="var(--amber)" stroke-width="2.6"/><path d="M28 21v14M24 25c0-1.7 1.8-2.8 4-2.8s4 1.1 4 2.8-1.8 2.5-4 3-4 1.3-4 3 1.8 2.8 4 2.8 4-1.1 4-2.8" stroke="var(--amber)" stroke-width="2.3" stroke-linecap="round"/></svg><div><h3>یک‌بار پرداخت، دسترسی کامل</h3><p>تمام ۱۰ فصل، مسیر صرافی‌ها، ۲۵ ویدیو، ۳۲ کندل، ۸ ابزار، اخبار زنده و شبیه‌ساز با یک لایسنس $20.</p></div></div>
    `;
    hubsSec.parentNode.insertBefore(strip, hubsSec);
  }

  const dash = document.getElementById('viewDashboard');
  if (dash) {
    const oldFt = document.getElementById('plDashFooter');
    if (oldFt) oldFt.remove();

    const year = new Date().getFullYear();
    const ft = document.createElement('footer');
    ft.className = 'pl-footer';
    ft.id = 'plDashFooter';
    ft.innerHTML = `
      <div class="pl-ft-grid">
        <!-- Brand Column -->
        <div>
          <div class="pl-ft-brand-head">
            <div class="brand-logo" style="width:40px;height:40px;border-radius:12px">
              <svg width="22" height="22" viewBox="0 0 32 32" fill="none">
                <path d="M16 3L27 9.3V22.7L16 29L5 22.7V9.3L16 3Z" fill="rgba(255,255,255,0.2)" stroke="#fff" stroke-width="2.2"/>
                <path d="M10 19.5l4.2-5.5 3.4 3.4L22 11" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <div>
              <div class="pl-ft-brand-name">آکادمی کریپتو</div>
              <div class="pl-ft-brand-sub ltr mono">CryptoPro Academy</div>
            </div>
          </div>
          <p class="pl-ft-desc">
            جامع‌ترین پلتفرم فارسی و دری‌زبان برای یادگیری عملی، ایمن و بدون اضافه‌گویی ارزهای دیجیتال — از صفر مطلق تا تحلیلگر و معامله‌گر مستقل.
          </p>
          <div class="pl-ft-stats">
            <span class="pl-ft-stat">۱۰ فصل دوره</span>
            <span class="pl-ft-stat">۳۲ کندل</span>
            <span class="pl-ft-stat">سیگنال زنده</span>
            <span class="pl-ft-stat">شبیه‌ساز $10k</span>
          </div>
        </div>

        <!-- Quick Sections -->
        <div class="pl-ft-col">
          <h4>بخش‌های اصلی</h4>
          <ul class="pl-ft-links">
            <li><button class="pl-ft-link" data-ftscroll="chaptersSection">دوره جامع ۰ تا ۱۰۰</button></li>
            <li><button class="pl-ft-link" data-ftscroll="exDashSection">مسیر صرافی‌ها (Binance/Bybit/OKX)</button></li>
            <li><button class="pl-ft-link" data-ftscroll="vdDashSection">آرشیو ۲۵ ویدیوی برتر</button></li>
            <li><button class="pl-ft-link" data-ftscroll="sgDashSection">سیگنال‌های زنده هوشمند</button></li>
            <li><button class="pl-ft-link" data-ftscroll="inDashSection">راه‌های درآمدزایی</button></li>
          </ul>
        </div>

        <!-- Hubs & Tools -->
        <div class="pl-ft-col">
          <h4>ابزارها و منابع</h4>
          <ul class="pl-ft-links">
            <li><button class="pl-ft-link" data-fthub="candles">دایرة‌المعارف ۳۲ کندل</button></li>
            <li><button class="pl-ft-link" data-fthub="analysis">مرکز تحلیل و ۲۰ ستاپ</button></li>
            <li><button class="pl-ft-link" data-fthub="tools">۸ ماشین‌حساب معاملاتی</button></li>
            <li><button class="pl-ft-link" data-fthub="news">اخبار زنده بازار</button></li>
            <li><button class="pl-ft-link" data-fthub="sim">ترمینال مجازی $10,000</button></li>
            <li><button class="pl-ft-link" data-fthub="glossary">دیکشنری A–Z و لینک‌های رسمی</button></li>
          </ul>
        </div>

        <!-- Contact & Support -->
        <div class="pl-ft-col">
          <h4>پشتیبانی و ارتباط</h4>
          <a class="pl-ft-contact-card tg" href="https://t.me/dguyhimselfs" target="_blank" rel="noopener">
            <div>
              <strong style="display:block;color:var(--blue)">تلگرام (پیشنهاد شده)</strong>
              <span class="mono" style="font-size:0.74rem;color:var(--text-secondary)">@dguyhimselfs</span>
            </div>
            <svg class="icon icon-sm" style="color:var(--blue)"><use href="#i-arrow-left"></use></svg>
          </a>
          <a class="pl-ft-contact-card" href="https://wa.me/93782520933" target="_blank" rel="noopener">
            <div>
              <strong style="display:block;color:var(--emerald)">واتس‌اپ</strong>
              <span class="mono" style="font-size:0.74rem;color:var(--text-secondary)" dir="ltr">+93 782 520 933</span>
            </div>
            <svg class="icon icon-sm" style="color:var(--emerald)"><use href="#i-arrow-left"></use></svg>
          </a>
          <button class="pl-ft-link" id="plFtFaqBtn" style="margin-top:4px;color:var(--amber)">
            <svg class="icon icon-sm" style="width:14px;height:14px"><use href="#i-key"></use></svg>
            سوالات متداول و فعال‌سازی لایسنس
          </button>
        </div>
      </div>

      <div class="pl-ft-disclaimer">
        <svg class="icon icon-sm" style="color:var(--amber);margin-top:2px"><use href="#i-info"></use></svg>
        <span>
          <strong>سلب مسئولیت:</strong> تمامی درس‌ها، تحلیل‌ها، سیگنال‌های کمی و ابزارهای این پلتفرم صرفاً جنبه آموزشی و اطلاع‌رسانی دارند و توصیه مالی یا ضمانت سود محسوب نمی‌شوند. بازار ارزهای دیجیتال دارای ریسک نوسان بالاست؛ همیشه با تحقیق شخصی (DYOR) و مدیریت سرمایه تصمیم بگیرید.
        </span>
      </div>

      <div class="pl-ft-bottom">
        <div class="pl-ft-copy">
          © ${year} آکادمی کریپتو (<span class="ltr">CryptoPro</span>). تمامی حقوق این اثر محفوظ است.
        </div>
        <div class="pl-ft-badges">
          <span class="pl-ft-stat">ویژه کاربران فارسی و دری‌زبان</span>
          <span class="pl-ft-stat mono">v2.0</span>
          <button class="pl-ft-link" id="plFtTopBtn" style="font-size:0.76rem">بازگشت به بالا</button>
        </div>
      </div>
    `;
    dash.appendChild(ft);

    // Wire smooth navigation links inside footer
    ft.querySelectorAll('[data-ftscroll]').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = document.getElementById(btn.dataset.ftscroll);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    ft.querySelectorAll('[data-fthub]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.fthub;
        if (document.body.classList.contains('cp-locked') && typeof window.openUnlockModal === 'function') {
          return window.openUnlockModal('unlock', btn.textContent.trim());
        }
        const map = {
          candles: window.openCandlesHub,
          analysis: window.openAnalysisHub,
          tools: window.openToolsHub,
          news: window.openNewsHub,
          sim: window.openSimHub,
          glossary: window.openGlossaryHub,
          resources: window.openResourcesHub
        };
        if (typeof map[id] === 'function') map[id]();
      });
    });

    document.getElementById('plFtFaqBtn')?.addEventListener('click', () => {
      if (typeof window.openUnlockModal === 'function') window.openUnlockModal('faq');
    });
    document.getElementById('plFtTopBtn')?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();
