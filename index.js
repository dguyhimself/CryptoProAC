const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
/* =====================================================================
   Serial Number License System (Zero extra packages — JSON file store)
   Change ADMIN_PASS before deploying online!
===================================================================== */
const fs = require('fs');
const crypto = require('crypto');

const ADMIN_PASS = process.env.ADMIN_PASS || 'admin12345'; // CHANGE THIS!
const LICENSE_FILE = path.join(__dirname, 'licenses.json');
const PROTECTED_JS = new Set([
  '/chapter2.js','/chapter3.js','/chapter4.js','/chapter5.js',
  '/chapter6.js','/chapter7.js','/chapter8.js','/chapter9.js','/chapter10.js',
  '/candles.js','/analysis.js','/tools.js','/news.js',
  '/sim.js','/glossary.js','/resources.js'
]);

function generateSerialCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no confusing 0/O/1/I
  const seg = () => Array.from(crypto.randomBytes(4)).map(b => chars[b % chars.length]).join('');
  return `CPRO-${seg()}-${seg()}-${seg()}`;
}

function loadLicenses() {
  try {
    if (!fs.existsSync(LICENSE_FILE)) {
      const demo = generateSerialCode();
      const seed = [{
        serial: demo,
        buyer: 'Demo Test Key',
        maxDevices: 2,
        devices: [],
        revoked: false,
        createdAt: new Date().toISOString(),
        activatedAt: null
      }];
      fs.writeFileSync(LICENSE_FILE, JSON.stringify(seed, null, 2));
      console.log('----------------------------------------------------');
      console.log('FIRST RUN DEMO SERIAL KEY:', demo);
      console.log('ADMIN PANEL: http://localhost:3000/admin.html');
      console.log('ADMIN PASS:', ADMIN_PASS);
      console.log('----------------------------------------------------');
      return seed;
    }
    return JSON.parse(fs.readFileSync(LICENSE_FILE, 'utf8'));
  } catch {
    return [];
  }
}

function saveLicenses(list) {
  fs.writeFileSync(LICENSE_FILE, JSON.stringify(list, null, 2));
}

function getCookie(req, name) {
  const raw = req.headers.cookie || '';
  const match = raw.split(';').map(s => s.trim()).find(s => s.startsWith(name + '='));
  return match ? decodeURIComponent(match.slice(name.length + 1)) : '';
}

function validateLicense(serial, deviceId, register = false) {
  const clean = String(serial || '').trim().toUpperCase();
  if (!clean) return { valid: false, error: 'لطفاً شماره سریال را وارد کنید.' };
  const list = loadLicenses();
  const entry = list.find(x => x.serial === clean);
  if (!entry) return { valid: false, error: 'این شماره سریال معتبر نیست.' };
  if (entry.revoked) return { valid: false, error: 'این شماره سریال مسدود (Revoked) شده است.' };

  if (deviceId) {
    if (!entry.devices.includes(deviceId)) {
      if (entry.devices.length >= (entry.maxDevices || 2)) {
        return { valid: false, error: `این سریال روی حداکثر ${entry.maxDevices || 2} دستگاه فعال شده است. با پشتیبانی تماس بگیرید.` };
      }
      if (register) {
        entry.devices.push(deviceId);
        if (!entry.activatedAt) entry.activatedAt = new Date().toISOString();
        saveLicenses(list);
      }
    }
  }
  return { valid: true, serial: entry.serial, buyer: entry.buyer || '', devicesUsed: entry.devices.length, maxDevices: entry.maxDevices || 2 };
}

function setLicenseCookie(res, serial, deviceId) {
  const val = encodeURIComponent(`${serial}::${deviceId}`);
  res.setHeader('Set-Cookie', `cp_license=${val}; Path=/; Max-Age=${60 * 60 * 24 * 365}; HttpOnly; SameSite=Lax`);
}

function checkCookieAuth(req) {
  const raw = getCookie(req, 'cp_license');
  if (!raw || !raw.includes('::')) return { valid: false };
  const [serial, deviceId] = raw.split('::');
  return validateLicense(serial, deviceId, false);
}

// Protect premium course/hub JS files on the server (before express.static!)
app.use((req, res, next) => {
  if (PROTECTED_JS.has(req.path)) {
    const auth = checkCookieAuth(req);
    if (!auth.valid) {
      return res.status(200).type('application/javascript').send('/* CryptoPro: License required */');
    }
  }
  next();
});

app.get('/api/license/status', (req, res) => {
  res.json(checkCookieAuth(req));
});

app.post('/api/license/verify', (req, res) => {
  const { serial, deviceId } = req.body || {};
  const dev = String(deviceId || crypto.randomBytes(8).toString('hex')).slice(0, 64);
  const result = validateLicense(serial, dev, true);
  if (!result.valid) return res.status(403).json(result);
  setLicenseCookie(res, result.serial, dev);
  res.json({ ...result, deviceId: dev });
});

app.post('/api/license/logout', (req, res) => {
  res.setHeader('Set-Cookie', 'cp_license=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax');
  res.json({ ok: true });
});

// Admin endpoints (protected by x-admin-key header)
function requireAdmin(req, res, next) {
  const key = req.headers['x-admin-key'] || '';
  if (key !== ADMIN_PASS) return res.status(401).json({ error: 'رمز مدیریت اشتباه است.' });
  next();
}

app.get('/api/admin/licenses', requireAdmin, (req, res) => {
  res.json({ licenses: loadLicenses() });
});

app.post('/api/admin/licenses/generate', requireAdmin, (req, res) => {
  const count = Math.min(50, Math.max(1, parseInt(req.body?.count, 10) || 1));
  const buyer = String(req.body?.buyer || '').trim().slice(0, 80);
  const maxDevices = Math.min(10, Math.max(1, parseInt(req.body?.maxDevices, 10) || 2));
  const list = loadLicenses();
  const created = [];
  for (let i = 0; i < count; i++) {
    let serial = generateSerialCode();
    while (list.some(x => x.serial === serial)) serial = generateSerialCode();
    const item = { serial, buyer, maxDevices, devices: [], revoked: false, createdAt: new Date().toISOString(), activatedAt: null };
    list.unshift(item);
    created.push(item);
  }
  saveLicenses(list);
  res.json({ created });
});

app.post('/api/admin/licenses/revoke', requireAdmin, (req, res) => {
  const serial = String(req.body?.serial || '').trim().toUpperCase();
  const list = loadLicenses();
  const item = list.find(x => x.serial === serial);
  if (!item) return res.status(404).json({ error: 'سریال پیدا نشد.' });
  item.revoked = !item.revoked;
  saveLicenses(list);
  res.json({ item });
});

app.post('/api/admin/licenses/reset-devices', requireAdmin, (req, res) => {
  const serial = String(req.body?.serial || '').trim().toUpperCase();
  const list = loadLicenses();
  const item = list.find(x => x.serial === serial);
  if (!item) return res.status(404).json({ error: 'سریال پیدا نشد.' });
  item.devices = [];
  saveLicenses(list);
  res.json({ item });
});

app.delete('/api/admin/licenses/:serial', requireAdmin, (req, res) => {
  const serial = String(req.params.serial || '').trim().toUpperCase();
  const list = loadLicenses();
  const next = list.filter(x => x.serial !== serial);
  saveLicenses(next);
  res.json({ deleted: list.length !== next.length });
});

// Initialize first-run demo key on boot
loadLicenses();
app.use(express.static(path.join(__dirname, 'public')));

const courseRoadmap = [
  {
    id: 1,
    slug: 'foundations',
    title: 'مبانی کریپتو و درک واقعی بلاکچین',
    subtitle: 'پول دیجیتال، عملکرد بلاکچین، کلید خصوصی، شبکه‌ها، مارکت‌کپ و رازهای ضدکلاهبرداری',
    duration: '۴۵ دقیقه',
    lessons: 9,
    labs: 4,
    accent: 'blue',
    icon: 'cube',
    level: 'شروع از صفر',
    status: 'unlocked'
  },
{
    id: 2,
    slug: 'wallets-security',
    title: 'کیف پول‌ها، کلید خصوصی و امنیت پیشرفته',
    subtitle: 'معماری واقعی کیف پول، سرد و گرم، ساخت بدون اشتباه، استراتژی ۳ کیف پول، ابطال مجوزهای خطرناک (Revoke) و ۷ راز امنیتی',
    duration: '۸۵ دقیقه',
    lessons: 10,
    labs: 5,
    accent: 'emerald',
    icon: 'shield',
    level: 'بسیار حیاتی',
    status: 'unlocked'
  },
{
    id: 3,
    slug: 'networks-transfers',
    title: 'شبکه‌ها، گس‌فی و انتقال بی‌خطا',
    subtitle: 'آناتومی تراکنش، لایه ۱ و ۲، کاهش کارمزد و انرژی ترون، شبیه‌ساز ارسال امن، ردیابی TXID و نجات تراکنش گیرکرده',
    duration: '۹۰ دقیقه',
    lessons: 10,
    labs: 4,
    accent: 'indigo',
    icon: 'layers',
    level: 'بسیار کاربردی',
    status: 'unlocked'
  },
  {
    id: 4,
    slug: 'exchanges-p2p',
    title: 'صرافی‌ها، معامله‌گری اولیه و ترفندهای P2P',
    subtitle: 'CEX در برابر DEX، تله Convert، انواع سفارش (Limit / Stop / OCO)، اسکرو P2P، جلوگیری از بلاک حساب و محاسبه‌گر اسپرد افغانی',
    duration: '۹۵ دقیقه',
    lessons: 10,
    labs: 4,
    accent: 'amber',
    icon: 'wallet',
    level: 'بسیار کاربردی',
    status: 'unlocked'
  },
  {
    id: 5,
    slug: 'risk-psychology',
    title: 'مدیریت سرمایه، روان‌شناسی و فرمول بقا',
    subtitle: 'ریاضی ضرر، حجم معامله و قانون ۱٪، شبیه‌ساز ۲۰ معامله با نمودار، چرخه طمع و ترس، تست شخصیت معامله‌گر و ۷ راز ذهنی',
    duration: '۹۵ دقیقه',
    lessons: 10,
    labs: 5,
    accent: 'rose',
    icon: 'target',
    level: 'بسیار حیاتی',
    status: 'unlocked'
  },
{
    id: 6,
    slug: 'technical-analysis',
    title: 'تحلیل تکنیکال عملی و ساختار بازار',
    subtitle: 'کندل‌شناسی زنده، ۱۰ الگوی کندلی، BOS/CHoCH، شکار نقدینگی، FVG و Order Block، اندیکاتورها، واگرایی، تایم‌فریم‌ها و ۵ چارت تمرینی',
    duration: '۱۳۵ دقیقه',
    lessons: 12,
    labs: 5,
    accent: 'blue',
    icon: 'chart',
    level: 'جامع و تخصصی',
    status: 'unlocked'
  },
{
    id: 7,
    slug: 'onchain-whales',
    title: 'تحلیل آن‌چین و ردیابی نهنگ‌ها',
    subtitle: 'ورودی و خروجی صرافی‌ها، MVRV و SOPR، Funding Rate و Open Interest، کشف کلاستر نهنگ‌ها (Bubblemaps) و ۷ راز کارآگاهی',
    duration: '۱۰۰ دقیقه',
    lessons: 10,
    labs: 4,
    accent: 'indigo',
    icon: 'globe',
    level: 'پیشرفته',
    status: 'unlocked'
  },
{
    id: 8,
    slug: 'defi-passive',
    title: 'دیفای، استیبل‌کوین‌ها و درآمد غیرفعال',
    subtitle: 'انواع استیبل‌کوین و ریسک دی‌پگ، APR در برابر APY، استخر نقدینگی و شبیه‌ساز ضرر ناپایدار (IL)، وام‌دهی (Health Factor) و ارزیابی امنیت پروتکل',
    duration: '۱۰۵ دقیقه',
    lessons: 10,
    labs: 4,
    accent: 'emerald',
    icon: 'coins',
    level: 'پیشرفته',
    status: 'unlocked'
  },
{
    id: 9,
    slug: 'airdrops-research',
    title: 'تحقیق حرفه‌ای (DYOR)، توکنومیکس و ایردراپ',
    subtitle: 'فیلتر پروژه واقعی از اسکم، نمودار توکنومیکس و شوک آزادسازی (Unlock)، امتیازدهنده DYOR، قوانین ضد-سیبیل و محاسبه ارزش واقعی ایردراپ',
    duration: '۱۰۵ دقیقه',
    lessons: 10,
    labs: 4,
    accent: 'amber',
    icon: 'sparkles',
    level: 'تخصصی',
    status: 'unlocked'
  },
{
    id: 10,
    slug: 'mastery-system',
    title: 'سیستم شخصی، ژورنال و گواهی پایان دوره',
    subtitle: 'قانون‌نامه شخصی (Playbook)، ژورنال معاملات با آمار زنده، برنامه ۹۰ روزه، چک‌لیست ضداسکم، آزمون بزرگ و صدور گواهی رسمی PDF',
    duration: '۱۱۰ دقیقه',
    lessons: 10,
    labs: 5,
    accent: 'rose',
    icon: 'award',
    level: 'تسلط کامل',
    status: 'unlocked'
  }
];

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'dari-crypto-academy', version: '2.0' });
});

app.get('/api/course/roadmap', (req, res) => {
  res.json({
    totalChapters: courseRoadmap.length,
    unlockedChapters: courseRoadmap.filter(c => c.status === 'unlocked').length,
    chapters: courseRoadmap
  });
});

/* =====================================================================
   FREE Live Crypto News (RSS) & Market Pulse Proxy (Zero extra packages)
===================================================================== */
const NEWS_FEEDS = [
  { name: 'CoinDesk', url: 'https://www.coindesk.com/arc/outboundfeeds/rss/' },
  { name: 'Cointelegraph', url: 'https://cointelegraph.com/rss' },
  { name: 'Decrypt', url: 'https://decrypt.co/feed' }
];

let newsCache = { ts: 0, items: [] };
let pulseCache = { ts: 0, data: null };

function decodeXml(str = '') {
  return String(str)
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#039;|&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function analyzeHeadlineImpact(title, desc) {
  const txt = (title + ' ' + desc).toLowerCase();

  const bullWords = ['surge','rally','soar','jump','gain','ath','all-time high','approve','approval','etf inflow','inflows','bullish','breakout','adopt','adoption','launch','upgrade','partnership','buy','accumulate','rate cut','record high','milestone','expansion','boost'];
  const bearWords = ['crash','plunge','drop','fall','dump','hack','exploit','stolen','drain','ban','lawsuit','sue','sec ','bankrupt','collapse','liquidation','liquidated','bearish','outflow','outflows','probe','fine','fraud','scam','outage','delay','reject','arrest','tariff'];

  let score = 0;
  bullWords.forEach(w => { if (txt.includes(w)) score += w.length > 6 ? 2 : 1; });
  bearWords.forEach(w => { if (txt.includes(w)) score -= w.length > 6 ? 2 : 1; });

  const sentiment = score >= 2 ? 'bullish' : score <= -2 ? 'bearish' : 'neutral';

  const highImpactWords = ['fed','fomc','cpi','inflation','interest rate','etf','sec','hack','exploit','binance','coinbase','tether','blackrock','halving','ban','lawsuit','bitcoin','ethereum','treasury','trump','rate cut','billion'];
  let hiHits = 0;
  highImpactWords.forEach(w => { if (txt.includes(w)) hiHits++; });
  const impact = hiHits >= 2 || txt.includes('hack') || txt.includes('exploit') || txt.includes('fomc') || txt.includes('cpi') ? 'high' : hiHits >= 1 ? 'medium' : 'low';

  const tags = [];
  if (/\b(bitcoin|btc)\b/.test(txt)) tags.push('BTC');
  if (/\b(ethereum|eth|vitalik)\b/.test(txt)) tags.push('ETH');
  if (/\b(solana|sol)\b/.test(txt)) tags.push('SOL');
  if (/\b(xrp|ripple)\b/.test(txt)) tags.push('XRP');
  if (/\b(usdt|usdc|tether|stablecoin)\b/.test(txt)) tags.push('Stablecoin');
  if (/\b(defi|aave|uniswap|dex|staking|tvl)\b/.test(txt)) tags.push('DeFi');
  if (/\b(hack|exploit|stolen|phishing|scam|drain|security)\b/.test(txt)) tags.push('Security');
  if (/\b(sec|lawsuit|regulation|ban|court|bill|congress|policy)\b/.test(txt)) tags.push('Regulation');
  if (/\b(fed|fomc|cpi|inflation|interest rate|macro|tariff|recession|economy)\b/.test(txt)) tags.push('Macro');
  if (!tags.length) tags.push('Market');

  let dariImpact = 'خبر عمومی اکوسیستم کریپتو؛ احتمالاً نوسان لحظه‌ای شدیدی نمی‌سازد اما برای آگاهی از روند کلی مفید است.';
  if (tags.includes('Security') && sentiment === 'bearish') {
    dariImpact = 'هشدار امنیتی / هک: احتمال فشار فروش کوتاه‌مدت روی توکن مرتبط یا کاهش موقت اعتماد وجود دارد. اگر دارایی روی همان پلتفرم دارید اخبار رسمی را چک کنید!';
  } else if (tags.includes('Macro')) {
    dariImpact = 'خبر اقتصاد کلان (Fed / تورم / نرخ بهره): می‌تواند کل بازارهای مالی و بیت‌کوین را همزمان تکان دهد. قبل از بسته شدن کندل ۱۵ دقیقه وارد معامله عجولانه نشوید!';
  } else if (tags.includes('Regulation')) {
    dariImpact = sentiment === 'bullish'
      ? 'خبر قانونی مثبت: وضوح مقررات معمولاً ورود سرمایه بزرگ و اعتماد بلندمدت مؤسسات را تقویت می‌کند.'
      : 'خبر قانونی حساس: ممکن است نوسان هیجانی کوتاه‌مدت بسازد؛ واکنش بازار روی چارت 4H و حجم معاملات را بررسی کنید.';
  } else if (sentiment === 'bullish' && impact === 'high') {
    dariImpact = 'سیگنال خبری صعودی با اثر بالا: تقاضا و احساسات مثبت تقویت می‌شود، ولی مراقب FOMO روی اولین کندل سبز بلند باشید و منتظر Retest بمانید.';
  } else if (sentiment === 'bearish' && impact === 'high') {
    dariImpact = 'سیگنال خبری نزولی با اثر بالا: ممکن است وحشت کوتاه‌مدت و لیکویید شدن لانگ‌ها ایجاد شود. اول سطح حمایت کلیدی و Funding Rate را بررسی کنید.';
  } else if (sentiment === 'bullish') {
    dariImpact = 'خبر با لحن مثبت؛ در صورت تأیید توسط ساختار چارت و حجم معاملات می‌تواند به روند صعودی کمک کند.';
  } else if (sentiment === 'bearish') {
    dariImpact = 'خبر با لحن منفی یا هشداردهنده؛ قبل از تصمیم‌گیری، میزان واقعی اثر آن را روی حجم و قیمت بسنجید.';
  }

  return { sentiment, impact, tags, dariImpact };
}

function parseRssXml(xml, sourceName) {
  const items = [];
  const itemMatches = xml.match(/<item[\s\S]*?<\/item>/gi) || [];
  for (const raw of itemMatches.slice(0, 14)) {
    const pick = (tag) => {
      const m = raw.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i'));
      return m ? decodeXml(m[1]) : '';
    };
    const title = pick('title');
    const linkMatch = raw.match(/<link[^>]*>([\s\S]*?)<\/link>/i);
    const link = linkMatch ? linkMatch[1].replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').trim() : '';
    const pubDate = pick('pubDate');
    const rawDesc = (raw.match(/<description[^>]*>([\s\S]*?)<\/description>/i) || [])[1] || '';
    const desc = decodeXml(rawDesc).slice(0, 190);

    let img = '';
    const mediaM = raw.match(/(?:media:content|media:thumbnail|enclosure)[^>]+url=["']([^"']+)["']/i);
    if (mediaM) img = mediaM[1];
    else {
      const imgM = rawDesc.match(/<img[^>]+src=["']([^"']+)["']/i);
      if (imgM) img = imgM[1];
    }

    if (!title || !link) continue;
    const analysis = analyzeHeadlineImpact(title, desc);
    items.push({
      id: Buffer.from(link).toString('base64').slice(0, 18),
      source: sourceName,
      title,
      link,
      desc: desc ? desc + (desc.length >= 188 ? '...' : '') : '',
      pubDate,
      ts: pubDate ? (Date.parse(pubDate) || Date.now()) : Date.now(),
      img: img.startsWith('http') ? img : '',
      ...analysis
    });
  }
  return items;
}

async function fetchWithTimeout(url, ms = 7500) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  try {
    return await fetch(url, {
      signal: ctrl.signal,
      headers: { 'User-Agent': 'CryptoProAcademy/2.0 RSS Reader' }
    });
  } finally {
    clearTimeout(timer);
  }
}

app.get('/api/news', async (req, res) => {
  const force = req.query.refresh === '1';
  const now = Date.now();
  if (!force && newsCache.items.length && (now - newsCache.ts) < 5 * 60 * 1000) {
    return res.json({ live: true, cached: true, updatedAt: newsCache.ts, count: newsCache.items.length, items: newsCache.items });
  }
  try {
    const settled = await Promise.allSettled(
      NEWS_FEEDS.map(async f => {
        const r = await fetchWithTimeout(f.url, 8000);
        if (!r.ok) throw new Error(f.name + ' HTTP ' + r.status);
        const xml = await r.text();
        return parseRssXml(xml, f.name);
      })
    );
    const seen = new Set();
    let merged = [];
    settled.forEach(s => {
      if (s.status === 'fulfilled') {
        s.value.forEach(it => {
          const key = it.title.toLowerCase().slice(0, 52);
          if (!seen.has(key)) { seen.add(key); merged.push(it); }
        });
      }
    });
    merged.sort((a, b) => b.ts - a.ts);
    if (merged.length) {
      newsCache = { ts: now, items: merged.slice(0, 40) };
      return res.json({ live: true, cached: false, updatedAt: now, count: newsCache.items.length, items: newsCache.items });
    }
    throw new Error('No feeds returned');
  } catch (err) {
    return res.json({
      live: false,
      cached: newsCache.items.length > 0,
      updatedAt: newsCache.ts || now,
      count: newsCache.items.length,
      items: newsCache.items,
      error: 'RSS feeds temporarily unreachable'
    });
  }
});

app.get('/api/market/pulse', async (req, res) => {
  const now = Date.now();
  if (pulseCache.data && (now - pulseCache.ts) < 5 * 60 * 1000) {
    return res.json({ live: true, cached: true, updatedAt: pulseCache.ts, ...pulseCache.data });
  }
  try {
    const [fngRes, globRes] = await Promise.allSettled([
      fetchWithTimeout('https://api.alternative.me/fng/?limit=7', 7000).then(r => r.json()),
      fetchWithTimeout('https://api.coingecko.com/api/v3/global', 7000).then(r => r.json())
    ]);
    const fng = fngRes.status === 'fulfilled' && fngRes.value?.data ? fngRes.value.data : null;
    const glob = globRes.status === 'fulfilled' && globRes.value?.data ? globRes.value.data : null;
    const data = {
      fng: fng ? fng.map(x => ({ value: Number(x.value), label: x.value_classification, ts: Number(x.timestamp) * 1000 })) : null,
      global: glob ? {
        marketCap: glob.total_market_cap?.usd || 0,
        volume24h: glob.total_volume?.usd || 0,
        btcDom: glob.market_cap_percentage?.btc || 0,
        ethDom: glob.market_cap_percentage?.eth || 0,
        mcapChange24h: glob.market_cap_change_percentage_24h_usd || 0
      } : null
    };
    pulseCache = { ts: now, data };
    return res.json({ live: Boolean(fng || glob), updatedAt: now, ...data });
  } catch {
    return res.json({ live: false, updatedAt: now, fng: null, global: null });
  }
});

// Express 4 & 5 compatible fallback
app.use((req, res) => {
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({ error: 'API route not found' });
  }

  if (path.extname(req.path)) {
    return res.status(404).send('Not Found');
  }

  res.sendFile(path.join(__dirname, 'public', 'index.html'), error => {
    if (error && !res.headersSent) {
      res.status(404).send('Page Not Found');
    }
  });
});

app.listen(PORT, () => {
  console.log(`Dari Crypto Academy v2 running at http://localhost:${PORT}`);
});