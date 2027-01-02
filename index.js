const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
/* =====================================================================
   Persistent Serial Number License System
   - On Render (production): stores permanently in Upstash Redis (free!)
   - Locally (dev): falls back seamlessly to local licenses.json
   - Uses in-memory cache so protected JS files use ZERO extra DB commands
===================================================================== */
const fs = require('fs');
const crypto = require('crypto');

const ADMIN_PASS = process.env.ADMIN_PASS || 'admin12345'; // Set strong password in Render Env Vars!
const UPSTASH_URL = (process.env.UPSTASH_REDIS_REST_URL || '').replace(/\/+$/, '');
const UPSTASH_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || '';
const REDIS_KEY = 'cryptopro:licenses';
const LICENSE_FILE = path.join(__dirname, 'licenses.json');

const PROTECTED_JS = new Set([
  '/chapter2.js','/chapter3.js','/chapter4.js','/chapter5.js',
  '/chapter6.js','/chapter7.js','/chapter8.js','/chapter9.js','/chapter10.js',
  '/candles.js','/analysis.js','/tools.js','/news.js',
  '/sim.js','/glossary.js','/resources.js','/exchanges.js',
  '/videos.js','/signals.js','/income.js','/scam.js'
]);

let licenseCache = null;
let lastSyncTs = 0;
let initPromise = null;

function generateSerialCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const seg = () => Array.from(crypto.randomBytes(4)).map(b => chars[b % chars.length]).join('');
  return `CPRO-${seg()}-${seg()}-${seg()}`;
}

async function upstashCmd(cmdArray) {
  const r = await fetch(UPSTASH_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${UPSTASH_TOKEN}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(cmdArray)
  });
  if (!r.ok) throw new Error('Upstash HTTP ' + r.status);
  return r.json();
}

async function ensureLicenses(force = false) {
  const now = Date.now();
  if (!force && licenseCache && (now - lastSyncTs) < 30 * 1000) return licenseCache;
  if (initPromise && !force) return initPromise;

  initPromise = (async () => {
    try {
      if (UPSTASH_URL && UPSTASH_TOKEN) {
        const res = await upstashCmd(['GET', REDIS_KEY]);
        if (res && res.result) {
          licenseCache = JSON.parse(res.result);
        } else {
          // First ever boot on Upstash: seed with 1 demo key
          const demo = generateSerialCode();
          licenseCache = [{
            serial: demo,
            buyer: 'Demo Test Key',
            maxDevices: 2,
            devices: [],
            revoked: false,
            createdAt: new Date().toISOString(),
            activatedAt: null
          }];
          await upstashCmd(['SET', REDIS_KEY, JSON.stringify(licenseCache)]);
          console.log('FIRST RUN UPSTASH DEMO SERIAL KEY:', demo);
        }
      } else {
        // Local development fallback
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
          console.log('FIRST RUN LOCAL DEMO SERIAL KEY:', demo);
          licenseCache = seed;
        } else {
          licenseCache = JSON.parse(fs.readFileSync(LICENSE_FILE, 'utf8'));
        }
      }
      lastSyncTs = Date.now();
      return licenseCache;
    } catch (err) {
      console.error('License load error:', err.message);
      return licenseCache || [];
    } finally {
      initPromise = null;
    }
  })();

  return initPromise;
}

async function saveLicenses(list) {
  licenseCache = list;
  lastSyncTs = Date.now();
  if (UPSTASH_URL && UPSTASH_TOKEN) {
    await upstashCmd(['SET', REDIS_KEY, JSON.stringify(list)]);
  } else {
    fs.writeFileSync(LICENSE_FILE, JSON.stringify(list, null, 2));
  }
}

function getCookie(req, name) {
  const raw = req.headers.cookie || '';
  const match = raw.split(';').map(s => s.trim()).find(s => s.startsWith(name + '='));
  return match ? decodeURIComponent(match.slice(name.length + 1)) : '';
}

async function validateLicense(serial, deviceId, register = false) {
  const clean = String(serial || '').trim().toUpperCase();
  if (!clean) return { valid: false, error: 'لطفاً شماره سریال را وارد کنید.' };
  const list = await ensureLicenses(register); // fresh read when activating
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
        await saveLicenses(list);
      }
    }
  }
  return { valid: true, serial: entry.serial, buyer: entry.buyer || '', devicesUsed: entry.devices.length, maxDevices: entry.maxDevices || 2 };
}

function setLicenseCookie(req, res, serial, deviceId) {
  const isHttps = req.secure || req.headers['x-forwarded-proto'] === 'https';
  const val = encodeURIComponent(`${serial}::${deviceId}`);
  res.setHeader('Set-Cookie', `cp_license=${val}; Path=/; Max-Age=${60 * 60 * 24 * 365}; HttpOnly; SameSite=Lax${isHttps ? '; Secure' : ''}`);
}

async function checkCookieAuth(req) {
  const raw = getCookie(req, 'cp_license');
  if (!raw || !raw.includes('::')) return { valid: false };
  const [serial, deviceId] = raw.split('::');
  return validateLicense(serial, deviceId, false);
}

// Protect premium course/hub JS files on the server (before express.static!)
app.use(async (req, res, next) => {
  if (PROTECTED_JS.has(req.path)) {
    const auth = await checkCookieAuth(req);
    if (!auth.valid) {
      return res.status(200).type('application/javascript').send('/* CryptoPro: License required */');
    }
  }
  next();
});

app.get('/api/license/status', async (req, res) => {
  res.json(await checkCookieAuth(req));
});

app.post('/api/license/verify', async (req, res) => {
  const { serial, deviceId } = req.body || {};
  const dev = String(deviceId || crypto.randomBytes(8).toString('hex')).slice(0, 64);
  const result = await validateLicense(serial, dev, true);
  if (!result.valid) return res.status(403).json(result);
  setLicenseCookie(req, res, result.serial, dev);
  res.json({ ...result, deviceId: dev });
});

app.post('/api/license/logout', (req, res) => {
  res.setHeader('Set-Cookie', 'cp_license=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax');
  res.json({ ok: true });
});

function requireAdmin(req, res, next) {
  const key = req.headers['x-admin-key'] || '';
  if (key !== ADMIN_PASS) return res.status(401).json({ error: 'رمز مدیریت اشتباه است.' });
  next();
}

app.get('/api/admin/licenses', requireAdmin, async (req, res) => {
  res.json({ licenses: await ensureLicenses(true) });
});

app.post('/api/admin/licenses/generate', requireAdmin, async (req, res) => {
  const count = Math.min(50, Math.max(1, parseInt(req.body?.count, 10) || 1));
  const buyer = String(req.body?.buyer || '').trim().slice(0, 80);
  const maxDevices = Math.min(10, Math.max(1, parseInt(req.body?.maxDevices, 10) || 2));
  const list = await ensureLicenses(true);
  const created = [];
  for (let i = 0; i < count; i++) {
    let serial = generateSerialCode();
    while (list.some(x => x.serial === serial)) serial = generateSerialCode();
    const item = { serial, buyer, maxDevices, devices: [], revoked: false, createdAt: new Date().toISOString(), activatedAt: null };
    list.unshift(item);
    created.push(item);
  }
  await saveLicenses(list);
  res.json({ created });
});

app.post('/api/admin/licenses/revoke', requireAdmin, async (req, res) => {
  const serial = String(req.body?.serial || '').trim().toUpperCase();
  const list = await ensureLicenses(true);
  const item = list.find(x => x.serial === serial);
  if (!item) return res.status(404).json({ error: 'سریال پیدا نشد.' });
  item.revoked = !item.revoked;
  await saveLicenses(list);
  res.json({ item });
});

app.post('/api/admin/licenses/reset-devices', requireAdmin, async (req, res) => {
  const serial = String(req.body?.serial || '').trim().toUpperCase();
  const list = await ensureLicenses(true);
  const item = list.find(x => x.serial === serial);
  if (!item) return res.status(404).json({ error: 'سریال پیدا نشد.' });
  item.devices = [];
  await saveLicenses(list);
  res.json({ item });
});

app.delete('/api/admin/licenses/:serial', requireAdmin, async (req, res) => {
  const serial = String(req.params.serial || '').trim().toUpperCase();
  const list = await ensureLicenses(true);
  const next = list.filter(x => x.serial !== serial);
  await saveLicenses(next);
  res.json({ deleted: list.length !== next.length });
});

// Warm cache on boot
ensureLicenses(true);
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
  res.json({
    status: 'ok',
    service: 'dari-crypto-academy',
    storage: (UPSTASH_URL && UPSTASH_TOKEN) ? 'upstash-redis' : 'local-json'
  });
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

/* =====================================================================
   FREE Live Multi-Timeframe Quantitative Signals Engine v2
   - Supports ANY *USDT coin search + live pair autocomplete
   - Failover: Binance Vision -> Bybit -> OKX (zero API keys)
   - Full 55-candle arrays: OHLCV, EMA20/50/100, BB, RSI14, MACD(12,26,9)
   - Structured factorBreakdown & Dari decisionSummary ("Why Buy/Sell/Wait?")
===================================================================== */
const SIG_COINS = ['BTC', 'ETH', 'SOL', 'BNB', 'XRP', 'TRX', 'DOGE', 'ADA'];
const SIG_TF_MAP = {
  '15m': { bn: '15m', by: '15',  ox: '15m', label: 'کوتاه‌مدت (15m)' },
  '1h':  { bn: '1h',  by: '60',  ox: '1H',  label: 'روزانه (1H)' },
  '4h':  { bn: '4h',  by: '240', ox: '4H',  label: 'سوئینگ (4H)' },
  '1d':  { bn: '1d',  by: 'D',   ox: '1D',  label: 'میان‌مدت (1D)' }
};
const sigCache = {};
const singleCoinCache = {};
let pairsCache = {
  ts: 0,
  list: ['BTC','ETH','SOL','BNB','XRP','TRX','DOGE','ADA','AVAX','LINK','SUI','TON','ARB','OP','NEAR','APT','DOT','LTC','UNI','AAVE','ATOM','INJ','PEPE','SHIB','WIF','BONK','FET','RENDER','FIL','MATIC','POL','ICP','BCH','XLM','ETC','HBAR']
};

function sanitizeCoin(raw) {
  return String(raw || '')
    .toUpperCase()
    .trim()
    .replace(/[^A-Z0-9]/g, '')
    .replace(/USDT$/, '')
    .slice(0, 12);
}

async function fetchAvailablePairs() {
  const now = Date.now();
  if (pairsCache.ts && (now - pairsCache.ts) < 6 * 60 * 60 * 1000) return pairsCache.list;
  try {
    const r = await fetchWithTimeout('https://data-api.binance.vision/api/v3/exchangeInfo?permissions=SPOT', 7000);
    if (r.ok) {
      const j = await r.json();
      const syms = (j.symbols || [])
        .filter(s => s.status === 'TRADING' && s.quoteAsset === 'USDT' && !/UP$|DOWN$|BULL$|BEAR$/.test(s.baseAsset))
        .map(s => s.baseAsset);
      if (syms.length > 50) {
        pairsCache = { ts: now, list: [...new Set([...SIG_COINS, ...syms])] };
      }
    }
  } catch {}
  return pairsCache.list;
}

async function fetchLiveCandles(coin, tf, limit = 180) {
  const map = SIG_TF_MAP[tf] || SIG_TF_MAP['4h'];
  const sym = coin + 'USDT';

  // 1) Binance public market-data host (works globally, no geo-block)
  try {
    const r = await fetchWithTimeout(`https://data-api.binance.vision/api/v3/klines?symbol=${sym}&interval=${map.bn}&limit=${limit}`, 6500);
    if (r.ok) {
      const arr = await r.json();
      if (Array.isArray(arr) && arr.length >= 60) {
        return { source: 'Binance', candles: arr.map(k => ({ t: +k[0], o: +k[1], h: +k[2], l: +k[3], c: +k[4], v: +k[5] })) };
      }
    }
  } catch {}

  // 2) Bybit v5 fallback
  try {
    const r = await fetchWithTimeout(`https://api.bybit.com/v5/market/kline?category=spot&symbol=${sym}&interval=${map.by}&limit=${limit}`, 6500);
    if (r.ok) {
      const j = await r.json();
      const arr = j?.result?.list;
      if (Array.isArray(arr) && arr.length >= 60) {
        return { source: 'Bybit', candles: arr.reverse().map(k => ({ t: +k[0], o: +k[1], h: +k[2], l: +k[3], c: +k[4], v: +k[5] })) };
      }
    }
  } catch {}

  // 3) OKX v5 fallback
  try {
    const r = await fetchWithTimeout(`https://www.okx.com/api/v5/market/candles?instId=${coin}-USDT&bar=${map.ox}&limit=${Math.min(limit, 100)}`, 6500);
    if (r.ok) {
      const j = await r.json();
      const arr = j?.data;
      if (Array.isArray(arr) && arr.length >= 60) {
        return { source: 'OKX', candles: arr.reverse().map(k => ({ t: +k[0], o: +k[1], h: +k[2], l: +k[3], c: +k[4], v: +k[5] })) };
      }
    }
  } catch {}

  return null;
}

function calcEMASeries(values, period) {
  const out = new Array(values.length).fill(null);
  if (values.length < period) return out;
  const k = 2 / (period + 1);
  let ema = values.slice(0, period).reduce((a, b) => a + b, 0) / period;
  out[period - 1] = ema;
  for (let i = period; i < values.length; i++) {
    ema = values[i] * k + ema * (1 - k);
    out[i] = ema;
  }
  return out;
}

function calcRSISeries(closes, period = 14) {
  const out = new Array(closes.length).fill(50);
  if (closes.length <= period) return out;
  let gains = 0, losses = 0;
  for (let i = 1; i <= period; i++) {
    const d = closes[i] - closes[i - 1];
    if (d >= 0) gains += d; else losses -= d;
  }
  let avgG = gains / period, avgL = losses / period;
  out[period] = avgL === 0 ? 100 : 100 - 100 / (1 + avgG / avgL);
  for (let i = period + 1; i < closes.length; i++) {
    const d = closes[i] - closes[i - 1];
    avgG = (avgG * (period - 1) + (d > 0 ? d : 0)) / period;
    avgL = (avgL * (period - 1) + (d < 0 ? -d : 0)) / period;
    out[i] = avgL === 0 ? 100 : 100 - 100 / (1 + avgG / avgL);
  }
  return out;
}

function calcMACDSeries(closes) {
  const e12 = calcEMASeries(closes, 12);
  const e26 = calcEMASeries(closes, 26);
  const macdLine = closes.map((_, i) => (e12[i] !== null && e26[i] !== null ? e12[i] - e26[i] : 0));
  const firstValid = Math.max(0, closes.findIndex((_, i) => e26[i] !== null));
  const validSlice = macdLine.slice(firstValid);
  const sigSlice = calcEMASeries(validSlice, 9);
  const sigLine = new Array(closes.length).fill(0);
  const histLine = new Array(closes.length).fill(0);
  for (let i = 0; i < validSlice.length; i++) {
    const s = sigSlice[i] ?? 0;
    sigLine[firstValid + i] = s;
    histLine[firstValid + i] = validSlice[i] - s;
  }
  return { macdLine, sigLine, histLine };
}

function calcBBSeries(closes, period = 20, mult = 2) {
  const upper = new Array(closes.length).fill(null);
  const mid = new Array(closes.length).fill(null);
  const lower = new Array(closes.length).fill(null);
  const bw = new Array(closes.length).fill(0);
  for (let i = period - 1; i < closes.length; i++) {
    const slice = closes.slice(i - period + 1, i + 1);
    const mean = slice.reduce((a, b) => a + b, 0) / period;
    const variance = slice.reduce((s, v) => s + Math.pow(v - mean, 2), 0) / period;
    const std = Math.sqrt(variance);
    mid[i] = mean;
    upper[i] = mean + mult * std;
    lower[i] = mean - mult * std;
    bw[i] = mean > 0 ? ((upper[i] - lower[i]) / mean) * 100 : 0;
  }
  return { upper, mid, lower, bw };
}

function calcATR(candles, period = 14) {
  if (candles.length <= period) return candles[candles.length - 1].c * 0.02;
  const trs = [];
  for (let i = 1; i < candles.length; i++) {
    const c = candles[i], p = candles[i - 1];
    trs.push(Math.max(c.h - c.l, Math.abs(c.h - p.c), Math.abs(c.l - p.c)));
  }
  let atr = trs.slice(0, period).reduce((a, b) => a + b, 0) / period;
  for (let i = period; i < trs.length; i++) atr = (atr * (period - 1) + trs[i]) / period;
  return atr;
}

function fmtPriceSimple(n) {
  if (n >= 1000) return '$' + n.toLocaleString('en-US', { maximumFractionDigits: 1 });
  if (n >= 10) return '$' + n.toFixed(2);
  if (n >= 1) return '$' + n.toFixed(3);
  if (n >= 0.01) return '$' + n.toFixed(5);
  return '$' + n.toFixed(8);
}

function analyzeSignal(coin, tf, candles, source, fngValue) {
  const closes = candles.map(c => c.c);
  const last = candles[candles.length - 1];
  const price = last.c;
  const n = candles.length;

  const ema20Arr = calcEMASeries(closes, 20);
  const ema50Arr = calcEMASeries(closes, 50);
  const ema100Arr = calcEMASeries(closes, Math.min(100, Math.max(50, Math.floor(n * 0.6))));
  const rsiArr = calcRSISeries(closes, 14);
  const macdObj = calcMACDSeries(closes);
  const bbObj = calcBBSeries(closes, 20, 2);
  const atr = calcATR(candles, 14);

  const ema20 = ema20Arr[n - 1] ?? price;
  const ema50 = ema50Arr[n - 1] ?? price;
  const ema100 = ema100Arr[n - 1] ?? ema50;
  const rsi = rsiArr[n - 1] ?? 50;
  const prevRsi = rsiArr[n - 2] ?? rsi;
  const macd = macdObj.macdLine[n - 1] ?? 0;
  const macdSig = macdObj.sigLine[n - 1] ?? 0;
  const macdHist = macdObj.histLine[n - 1] ?? 0;
  const prevMacdHist = macdObj.histLine[n - 2] ?? 0;
  const bbUpper = bbObj.upper[n - 1] ?? price * 1.03;
  const bbLower = bbObj.lower[n - 1] ?? price * 0.97;
  const bbWidth = bbObj.bw[n - 1] ?? 0;
  const bbPos = bbUpper > bbLower ? (price - bbLower) / (bbUpper - bbLower) : 0.5;

  const avgVol = candles.slice(-21, -1).reduce((s, c) => s + c.v, 0) / 20;
  const volRatio = avgVol > 0 ? last.v / avgVol : 1;

  const recent = candles.slice(-32, -1);
  const swingHigh = Math.max(...recent.map(c => c.h));
  const swingLow = Math.min(...recent.map(c => c.l));
  const distToResPct = price > 0 ? ((swingHigh - price) / price) * 100 : 0;
  const distToSupPct = price > 0 ? ((price - swingLow) / price) * 100 : 0;
  const atrPct = price > 0 ? (atr / price) * 100 : 0;
  const prevClose = candles[n - 2]?.c ?? price;
  const chgPct = prevClose > 0 ? ((price - prevClose) / prevClose) * 100 : 0;

  // 7 transparent quantitative factor objects
  const factorBreakdown = [];
  let score = 0;

  // 1) EMA Trend Structure (max 28)
  let p1 = 0, d1 = 'neutral', e1 = 'میانگین‌های متحرک درهم‌تنیده هستند — بازار هنوز روند روشنی ندارد.';
  if (price > ema20 && ema20 > ema50 && ema50 > ema100) {
    p1 = 28; d1 = 'bull'; e1 = `قیمت بالای هر سه میانگین EMA20 (${fmtPriceSimple(ema20)}) > EMA50 > EMA100 قرار دارد (روند صعودی کامل).`;
  } else if (price < ema20 && ema20 < ema50 && ema50 < ema100) {
    p1 = -28; d1 = 'bear'; e1 = `قیمت زیر هر سه میانگین EMA20 (${fmtPriceSimple(ema20)}) < EMA50 < EMA100 است (فشار نزولی کامل).`;
  } else if (price > ema50 && ema20 >= ema50) {
    p1 = 15; d1 = 'bull'; e1 = `ساختار میان‌مدت صعودی است و قیمت بالای EMA50 (${fmtPriceSimple(ema50)}) معامله می‌شود.`;
  } else if (price < ema50 && ema20 <= ema50) {
    p1 = -15; d1 = 'bear'; e1 = `قیمت پایین‌تر از EMA50 (${fmtPriceSimple(ema50)}) است و خریداران کنترل کامل ندارند.`;
  }
  score += p1;
  factorBreakdown.push({ name: 'ساختار روند (EMA)', nameEn: 'EMA Trend', value: price >= ema50 ? 'Above EMA50' : 'Below EMA50', points: p1, maxPoints: 28, dir: d1, explanation: e1 });

  // 2) RSI 14 (max 22)
  let p2 = 0, d2 = 'neutral', e2 = `RSI روی ${rsi.toFixed(1)} متعادل است؛ نه اشباع خرید و نه اشباع فروش.`;
  if (rsi <= 32) {
    p2 = 22; d2 = 'bull'; e2 = `RSI وارد اشباع فروش (${rsi.toFixed(1)}) شده — احتمال جهش اصلاحی از کف زیاد است.`;
  } else if (rsi >= 68) {
    p2 = -20; d2 = 'bear'; e2 = `RSI در اشباع خرید (${rsi.toFixed(1)}) داغ شده — خرید در این نقطه ریسک اصلاح دارد!`;
  } else if (rsi > 52 && rsi >= prevRsi) {
    p2 = 10; d2 = 'bull'; e2 = `مومنتوم خرید سالم و رو به افزایش است (${prevRsi.toFixed(1)} -> ${rsi.toFixed(1)}).`;
  } else if (rsi < 48 && rsi <= prevRsi) {
    p2 = -10; d2 = 'bear'; e2 = `مومنتوم زیر خط ۵۰ و رو به ضعف است (${prevRsi.toFixed(1)} -> ${rsi.toFixed(1)}).`;
  }
  score += p2;
  factorBreakdown.push({ name: 'مومنتوم RSI (14)', nameEn: 'RSI (14)', value: rsi.toFixed(1), points: p2, maxPoints: 22, dir: d2, explanation: e2 });

  // 3) MACD (max 18)
  let p3 = 0, d3 = 'neutral', e3 = 'هیستوگرام MACD تغییر جهت قاطعی ندارد.';
  if (macdHist > 0 && macdHist >= prevMacdHist) {
    p3 = 18; d3 = 'bull'; e3 = 'هیستوگرام MACD مثبت و در حال بزرگ شدن است — شتاب خریداران فعال است.';
  } else if (macdHist < 0 && macdHist <= prevMacdHist) {
    p3 = -18; d3 = 'bear'; e3 = 'هیستوگرام MACD منفی و در حال عمیق‌تر شدن است — فروشندگان مسلط‌اند.';
  } else if (macdHist > 0) {
    p3 = 6; d3 = 'neutral'; e3 = 'MACD هنوز مثبت است ولی شتاب صعودی کمی خسته شده است.';
  } else if (macdHist < 0) {
    p3 = -6; d3 = 'neutral'; e3 = 'MACD منفی است اما فشار فروش در حال سبک شدن است.';
  }
  score += p3;
  factorBreakdown.push({ name: 'شتاب MACD', nameEn: 'MACD Hist', value: macdHist.toFixed(price < 1 ? 6 : 2), points: p3, maxPoints: 18, dir: d3, explanation: e3 });

  // 4) Bollinger Bands (max 14)
  let p4 = 0, d4 = 'neutral', e4 = `قیمت در میانه کانال بولینگر (${(bbPos * 100).toFixed(0)}%) قرار دارد.`;
  if (bbPos <= 0.14) {
    p4 = 14; d4 = 'bull'; e4 = `برخورد به کف باند بولینگر (${fmtPriceSimple(bbLower)}) — احتمال برگشت به میانه زیاد است.`;
  } else if (bbPos >= 0.86) {
    p4 = -14; d4 = 'bear'; e4 = `چسبیدن به سقف باند بولینگر (${fmtPriceSimple(bbUpper)}) — خرید تعقیبی پرخطر است.`;
  } else if (bbWidth < 3.5) {
    e4 = `فشردگی شدید بولینگر (Width: ${bbWidth.toFixed(2)}%) — آرامش قبل از یک انفجار قیمتی بزرگ!`;
  }
  score += p4;
  factorBreakdown.push({ name: 'نوسان Bollinger', nameEn: 'BB Pos / BW', value: `${(bbPos * 100).toFixed(0)}% / ${bbWidth.toFixed(1)}%`, points: p4, maxPoints: 14, dir: d4, explanation: e4 });

  // 5) Volume Surge (max 12)
  let p5 = 0, d5 = 'neutral', e5 = `حجم معاملات عادی است (${volRatio.toFixed(2)}x میانگین ۲۰ کندل).`;
  if (volRatio >= 1.35) {
    p5 = last.c >= last.o ? 12 : -12;
    d5 = p5 > 0 ? 'bull' : 'bear';
    e5 = p5 > 0
      ? `جهش حجم خرید (${volRatio.toFixed(2)}x میانگین) — حرکت فعلی تایید واقعی پول دارد!`
      : `جهش حجم فروش (${volRatio.toFixed(2)}x میانگین) — عرضه سنگین وارد بازار شده است.`;
  } else if (volRatio < 0.6) {
    e5 = `حجم بسیار ضعیف (${volRatio.toFixed(2)}x میانگین) — مراقب شکست جعلی (Fakeout) باشید!`;
  }
  score += p5;
  factorBreakdown.push({ name: 'تأیید حجم معاملات', nameEn: 'Volume Ratio', value: `${volRatio.toFixed(2)}x`, points: p5, maxPoints: 12, dir: d5, explanation: e5 });

  // 6) Support / Resistance Room (max 10)
  let p6 = 0, d6 = 'neutral', e6 = `فاصله تا حمایت: ${distToSupPct.toFixed(1)}% | فاصله تا مقاومت: ${distToResPct.toFixed(1)}%.`;
  if (distToSupPct <= 1.6 && distToResPct >= 3.5) {
    p6 = 10; d6 = 'bull'; e6 = `نزدیک حمایت کلیدی (${fmtPriceSimple(swingLow)}) با فضای رشد ${distToResPct.toFixed(1)}% تا مقاومت!`;
  } else if (distToResPct <= 1.5 && distToSupPct >= 3.5) {
    p6 = -10; d6 = 'bear'; e6 = `چسبیده به مقاومت (${fmtPriceSimple(swingHigh)}) — فضای رشد محدود و ریسک برگشت زیاد است.`;
  }
  score += p6;
  factorBreakdown.push({ name: 'فاصله حمایت/مقاومت', nameEn: 'S/R Room', value: `S -${distToSupPct.toFixed(1)}% / R +${distToResPct.toFixed(1)}%`, points: p6, maxPoints: 10, dir: d6, explanation: e6 });

  // 7) Macro Fear & Greed (max 6)
  let p7 = 0, d7 = 'neutral', e7 = 'داده احساسات کلان در وضعیت خنثی یا نامشخص است.';
  if (typeof fngValue === 'number') {
    if (fngValue <= 25) { p7 = 6; d7 = 'bull'; e7 = `ترس شدید کل بازار (${fngValue}/100) — تاریخاً مناسب رصد فرصت‌های خرید پله‌ای.`; }
    else if (fngValue >= 76) { p7 = -6; d7 = 'bear'; e7 = `طمع شدید کل بازار (${fngValue}/100) — احتیاط و ذخیره سود پله‌ای!`; }
    else { e7 = `شاخص ترس و طمع متعادل (${fngValue}/100).`; }
  }
  score += p7;
  factorBreakdown.push({ name: 'احساسات کلان (F&G)', nameEn: 'Fear & Greed', value: typeof fngValue === 'number' ? `${fngValue}/100` : 'N/A', points: p7, maxPoints: 6, dir: d7, explanation: e7 });

  score = Math.max(-100, Math.min(100, Math.round(score)));
  const bullPts = factorBreakdown.reduce((s, f) => s + (f.points > 0 ? f.points : 0), 0);
  const bearPts = factorBreakdown.reduce((s, f) => s + (f.points < 0 ? Math.abs(f.points) : 0), 0);
  const confidence = Math.min(96, Math.max(20, Math.round(Math.abs(score) * 0.68 + 24)));

  let signal = 'NEUTRAL', signalFa = 'صبر / بی‌جهت';
  if (score >= 42) { signal = 'STRONG BUY'; signalFa = 'خرید قوی'; }
  else if (score >= 18) { signal = 'BUY'; signalFa = 'مایل به خرید'; }
  else if (score <= -42) { signal = 'STRONG SELL'; signalFa = 'فروش / خروج قوی'; }
  else if (score <= -18) { signal = 'SELL'; signalFa = 'مایل به فروش'; }

  const isShort = signal.includes('SELL');
  const riskDist = Math.max(price * 0.006, atr * 1.5);
  const sl = isShort ? price + riskDist : Math.max(0.0000001, price - riskDist);
  const tp1 = isShort ? Math.max(0.0000001, price - riskDist * 1.5) : price + riskDist * 1.5;
  const tp2 = isShort ? Math.max(0.0000001, price - riskDist * 2.5) : price + riskDist * 2.5;
  const tp3 = isShort ? Math.max(0.0000001, price - riskDist * 3.5) : price + riskDist * 3.5;

  // Market Regime & Risk Level
  let marketRegime = 'بازار رنج / خنثی';
  if (bbWidth < 3.5) marketRegime = 'فشردگی نوسان (آماده انفجار)';
  else if (price > ema20 && ema20 > ema50) marketRegime = 'روند صعودی';
  else if (price < ema20 && ema20 < ema50) marketRegime = 'روند نزولی';

  const riskLevel = atrPct >= 4.2 ? 'بالا (نوسان شدید)' : atrPct >= 1.8 ? 'متوسط' : 'ملایم';

  // Crystal-clear "Why Buy / Sell / Wait?" Dari Decision Summary
  let headline, actionBullets, conditionsToFlip;
  if (signal.includes('BUY')) {
    headline = `چرا داده‌های زنده ${coin} الان متمایل به خرید (${signal}) هستند؟`;
    actionBullets = [
      `جمع امتیاز عوامل صعودی (+${bullPts}) از فشار نزولی (-${bearPts}) به وضوح بیشتر است.`,
      `حجم معاملات فعلی ${volRatio.toFixed(2)}x میانگین و RSI روی ${rsi.toFixed(1)} است — فضای حرکت تا مقاومت (${fmtPriceSimple(swingHigh)}) حدود ${distToResPct.toFixed(1)}% است.`,
      `ورود منطقی با ریسک حداکثر ۱٪ تا ۲٪ سرمایه و Stop-Loss اجباری روی ${fmtPriceSimple(sl)}.`,
      `در TP1 (${fmtPriceSimple(tp1)}) نیمی از سود را ذخیره کرده و Stop-Loss باقی را روی نقطه ورود بگذارید.`
    ];
    conditionsToFlip = [
      `اگر کندل کامل زیر EMA50 (${fmtPriceSimple(ema50)}) بسته شود، برتری صعودی ضعیف می‌شود.`,
      `اگر قیمت حمایت ${fmtPriceSimple(swingLow)} را با حجم بالا بشکند، فرضیه خرید باطل است.`
    ];
  } else if (signal.includes('SELL')) {
    headline = `چرا داده‌های زنده ${coin} الان هشدار فروش یا عدم خرید (${signal}) می‌دهند؟`;
    actionBullets = [
      `جمع فشار نزولی (-${bearPts}) از عوامل صعودی (+${bullPts}) سنگین‌تر است.`,
      `RSI روی ${rsi.toFixed(1)} و فاصله تا حمایت پایین (${fmtPriceSimple(swingLow)}) برابر ${distToSupPct.toFixed(1)}% است.`,
      `اگر در Spot خرید دارید، از خرید هیجانی جدید خودداری کرده یا بخشی از سود را در مقاومت (${fmtPriceSimple(swingHigh)}) ذخیره کنید.`,
      `اگر معامله Short باز می‌کنید، حتماً Stop-Loss را بالای ${fmtPriceSimple(sl)} و اهرم را پایین نگه دارید.`
    ];
    conditionsToFlip = [
      `بازگشت و تثبیت بدنه کندل بالای EMA50 (${fmtPriceSimple(ema50)}) می‌تواند فشار نزولی را خنثی کند.`,
      `شکست سقف ${fmtPriceSimple(swingHigh)} همراه با جهش حجم، سیگنال را به سمت خرید برمی‌گرداند.`
    ];
  } else {
    headline = `چرا الان بهترین تصمیم برای ${coin} صبر کردن (WAIT / NEUTRAL) است؟`;
    actionBullets = [
      `عوامل صعودی (+${bullPts}) و نزولی (-${bearPts}) با هم در تعادل یا درگیری هستند — هیچ برتری آماری واضحی وجود ندارد!`,
      `RSI روی ${rsi.toFixed(1)} و وضعیت بازار «${marketRegime}» است؛ ورود وسط محدوده معمولاً نرخ برد را به ۵۰/۵۰ می‌رساند.`,
      `به‌جای معامله از روی بی‌حوصلگی، یک Alert روی مقاومت ${fmtPriceSimple(swingHigh)} و حمایت ${fmtPriceSimple(swingLow)} بگذارید.`,
      `حرفه‌ای‌ها ۸۰٪ وقتشان را صرف صبر برای ستاپ A+ می‌کنند.`
    ];
    conditionsToFlip = [
      `برای تبدیل به BUY: شکست تمیز مقاومت ${fmtPriceSimple(swingHigh)} با حجم بالای 1.3x یا برگشت قدرتمند از حمایت ${fmtPriceSimple(swingLow)}.`,
      `برای تبدیل به SELL: شکست حمایت ${fmtPriceSimple(swingLow)} همراه با بسته شدن بدنه زیر آن.`
    ];
  }

  // Last 55 real candles with aligned indicator series for 4 live charts
  const chartCount = Math.min(55, n);
  const start = n - chartCount;
  const chart = [];
  for (let i = start; i < n; i++) {
    const c = candles[i];
    chart.push({
      t: c.t, o: c.o, h: c.h, l: c.l, c: c.c, v: c.v,
      e20: ema20Arr[i] ?? c.c,
      e50: ema50Arr[i] ?? c.c,
      e100: ema100Arr[i] ?? ema50Arr[i] ?? c.c,
      bbU: bbObj.upper[i] ?? c.h,
      bbL: bbObj.lower[i] ?? c.l,
      rsi: rsiArr[i] ?? 50,
      macd: macdObj.macdLine[i] ?? 0,
      macdSig: macdObj.sigLine[i] ?? 0,
      macdHist: macdObj.histLine[i] ?? 0
    });
  }

  return {
    coin, sym: `${coin}/USDT`, tf, source,
    price, chgPct, score, bullPts, bearPts, confidence,
    signal, signalFa, marketRegime, riskLevel,
    plan: {
      side: isShort ? 'SHORT' : signal.includes('BUY') ? 'LONG' : 'WAIT',
      entryLow: price * (isShort ? 0.998 : 0.996),
      entryHigh: price * (isShort ? 1.004 : 1.002),
      sl, tp1, tp2, tp3,
      rr: '1 : 2.5',
      riskPctMove: (riskDist / price) * 100
    },
    indicators: {
      ema20, ema50, ema100, rsi,
      macd, macdSig, macdHist,
      bbUpper, bbLower, bbWidth, bbPos: bbPos * 100,
      atr, atrPct, volRatio, avgVol, swingHigh, swingLow,
      distToResPct, distToSupPct
    },
    factorBreakdown,
    decisionSummary: { headline, actionBullets, conditionsToFlip },
    reasons: factorBreakdown.map(f => ({ dir: f.dir, text: f.explanation })),
    chart
  };
}

async function getLatestFng() {
  try {
    if (pulseCache?.data?.fng?.[0]) return pulseCache.data.fng[0].value;
    const fr = await fetchWithTimeout('https://api.alternative.me/fng/?limit=1', 4000);
    if (fr.ok) { const fd = await fr.json(); return Number(fd?.data?.[0]?.value) || null; }
  } catch {}
  return null;
}

async function getSignalsForTf(tf, force = false) {
  const validTf = SIG_TF_MAP[tf] ? tf : '4h';
  const now = Date.now();
  const cached = sigCache[validTf];
  if (!force && cached && (now - cached.ts) < 60 * 1000) return { ...cached.payload, cached: true };

  const fngVal = await getLatestFng();
  const settled = await Promise.allSettled(
    SIG_COINS.map(async coin => {
      const res = await fetchLiveCandles(coin, validTf, 180);
      if (!res) throw new Error('No candles for ' + coin);
      return analyzeSignal(coin, validTf, res.candles, res.source, fngVal);
    })
  );
  const items = settled.filter(s => s.status === 'fulfilled').map(s => s.value);
  const payload = { live: items.length > 0, tf: validTf, tfLabel: SIG_TF_MAP[validTf].label, fng: fngVal, updatedAt: now, count: items.length, items };
  if (items.length) sigCache[validTf] = { ts: now, payload };
  return payload;
}

app.get('/api/signals/coins', async (req, res) => {
  const q = sanitizeCoin(req.query.q || '');
  const list = await fetchAvailablePairs();
  const filtered = q ? list.filter(s => s.includes(q)).slice(0, 24) : list.slice(0, 40);
  res.json({ total: list.length, coins: filtered });
});

app.get('/api/signals/coin', async (req, res) => {
  try {
    const coin = sanitizeCoin(req.query.symbol || '');
    const tf = SIG_TF_MAP[req.query.tf] ? String(req.query.tf) : '4h';
    if (!coin || coin.length < 2) return res.status(400).json({ error: 'نام ارز نامعتبر است (مثلاً BTC یا PEPE).' });

    const key = `${coin}:${tf}`;
    const now = Date.now();
    if (req.query.refresh !== '1' && singleCoinCache[key] && (now - singleCoinCache[key].ts) < 45 * 1000) {
      return res.json({ live: true, cached: true, updatedAt: singleCoinCache[key].ts, item: singleCoinCache[key].item });
    }
    const fngVal = await getLatestFng();
    const fetched = await fetchLiveCandles(coin, tf, 180);
    if (!fetched) return res.status(404).json({ error: `جفت‌ارز ${coin}/USDT در Binance، Bybit یا OKX پیدا نشد.` });

    const item = analyzeSignal(coin, tf, fetched.candles, fetched.source, fngVal);
    singleCoinCache[key] = { ts: now, item };
    res.json({ live: true, cached: false, updatedAt: now, item });
  } catch {
    res.status(500).json({ error: 'خطا در تحلیل زنده ارز.' });
  }
});

app.get('/api/signals', async (req, res) => {
  try {
    const data = await getSignalsForTf(String(req.query.tf || '4h'), req.query.refresh === '1');
    res.json(data);
  } catch {
    res.status(500).json({ live: false, error: 'Failed to compute live signals', items: [] });
  }
});

app.get('/api/signals/matrix', async (req, res) => {
  try {
    const tfs = ['15m', '1h', '4h', '1d'];
    const results = await Promise.all(tfs.map(tf => getSignalsForTf(tf, false)));
    const matrix = SIG_COINS.map(coin => {
      const row = { coin, sym: `${coin}/USDT`, tfs: {}, alignedScore: 0 };
      results.forEach(r => {
        const it = r.items.find(x => x.coin === coin);
        if (it) {
          row.tfs[r.tf] = { signal: it.signal, score: it.score, price: it.price };
          row.alignedScore += it.score;
          row.price = it.price;
        }
      });
      row.avgScore = Math.round(row.alignedScore / 4);
      return row;
    });
    res.json({ live: results.some(r => r.live), updatedAt: Date.now(), matrix });
  } catch {
    res.status(500).json({ live: false, matrix: [] });
  }
});

/* =====================================================================
   FREE Live Token & Honeypot Security Scanner (GoPlus + DexScreener)
===================================================================== */
const scamTokenCache = {};
const SCAM_CHAINS = {
  '1':      { name: 'Ethereum',  gp: '1' },
  '56':     { name: 'BNB Chain', gp: '56' },
  '8453':   { name: 'Base',      gp: '8453' },
  '42161':  { name: 'Arbitrum',  gp: '42161' },
  '137':    { name: 'Polygon',   gp: '137' },
  'solana': { name: 'Solana',    gp: 'solana' }
};

app.get('/api/scam/token', async (req, res) => {
  try {
    const chain = SCAM_CHAINS[req.query.chain] ? String(req.query.chain) : '1';
    const rawAddr = String(req.query.address || '').trim();
    const isSol = chain === 'solana';
    const validFormat = isSol ? /^[1-9A-HJ-NP-Za-km-z]{32,48}$/.test(rawAddr) : /^0x[a-fA-F0-9]{40}$/.test(rawAddr);
    if (!validFormat) {
      return res.status(400).json({ error: isSol ? 'فرمت آدرس Solana معتبر نیست.' : 'فرمت آدرس قرارداد EVM باید با 0x و ۴۲ کاراکتر باشد.' });
    }

    const cacheKey = `${chain}:${rawAddr.toLowerCase()}`;
    const now = Date.now();
    if (scamTokenCache[cacheKey] && (now - scamTokenCache[cacheKey].ts) < 90 * 1000) {
      return res.json({ cached: true, ...scamTokenCache[cacheKey].data });
    }

    const gpUrl = isSol
      ? `https://api.gopluslabs.io/api/v1/solana/token_security?contract_addresses=${encodeURIComponent(rawAddr)}`
      : `https://api.gopluslabs.io/api/v1/token_security/${SCAM_CHAINS[chain].gp}?contract_addresses=${encodeURIComponent(rawAddr)}`;
    const dexUrl = `https://api.dexscreener.com/latest/dex/tokens/${encodeURIComponent(rawAddr)}`;

    const [gpRes, dexRes] = await Promise.allSettled([
      fetchWithTimeout(gpUrl, 7000).then(r => r.json()),
      fetchWithTimeout(dexUrl, 7000).then(r => r.json())
    ]);

    const gpJson = gpRes.status === 'fulfilled' ? gpRes.value : null;
    const gpMap = gpJson?.result || {};
    const gpObj = gpMap[rawAddr] || gpMap[rawAddr.toLowerCase()] || Object.values(gpMap)[0] || null;

    const dexPairs = (dexRes.status === 'fulfilled' && Array.isArray(dexRes.value?.pairs)) ? dexRes.value.pairs : [];
    dexPairs.sort((a, b) => (b?.liquidity?.usd || 0) - (a?.liquidity?.usd || 0));
    const topPair = dexPairs[0] || null;

    if (!gpObj && !topPair) {
      return res.status(404).json({ error: 'اطلاعاتی برای این آدرس در این شبکه پیدا نشد — شبکه انتخابی را چک کنید.' });
    }

    const isTrue = v => v === '1' || v === 1 || v === true || (v && v.status === 1);
    const buyTax = gpObj?.buy_tax !== undefined ? Number(gpObj.buy_tax) * 100 : 0;
    const sellTax = gpObj?.sell_tax !== undefined ? Number(gpObj.sell_tax) * 100 : 0;
    const isHoneypot = isTrue(gpObj?.is_honeypot);
    const isFake = isTrue(gpObj?.fake_token) || isTrue(gpObj?.is_airdrop_scam);
    const isMintable = isTrue(gpObj?.is_mintable) || isTrue(gpObj?.mintable);
    const isBlacklisted = isTrue(gpObj?.is_blacklisted) || isTrue(gpObj?.freezable);
    const isOpenSource = gpObj?.is_open_source === undefined ? true : isTrue(gpObj?.is_open_source);
    const isProxy = isTrue(gpObj?.is_proxy);
    const holders = Array.isArray(gpObj?.holders) ? gpObj.holders : [];
    const top10Pct = holders.slice(0, 10).reduce((s, h) => s + (Number(h.percent || 0) * 100), 0);
    const liqUsd = Number(topPair?.liquidity?.usd || 0);
    const vol24h = Number(topPair?.volume?.h24 || 0);
    const ageDays = topPair?.pairCreatedAt ? Math.max(0, Math.floor((now - topPair.pairCreatedAt) / 86400000)) : null;

    // Score calculation (0 = dangerous, 100 = clean)
    let score = 100;
    const flags = [];

    if (isHoneypot) { score -= 75; flags.push({ bad: true, text: 'تله Honeypot! امکان فروش توکن پس از خرید قفل یا غیرممکن است!' }); }
    else flags.push({ bad: false, text: 'تست Honeypot منفی است (امکان فروش در قرارداد باز دیده می‌شود).' });

    if (isFake) { score -= 60; flags.push({ bad: true, text: 'هشدار Fake / Airdrop Scam: این توکن تقلبی یا اسپم گزارش شده است!' }); }

    if (sellTax >= 20 || buyTax >= 20) {
      score -= 40; flags.push({ bad: true, text: `مالیات خرید/فروش بسیار سنگین (Buy: ${buyTax.toFixed(1)}% / Sell: ${sellTax.toFixed(1)}%)!` });
    } else if (sellTax > 5 || buyTax > 5) {
      score -= 15; flags.push({ bad: true, text: `مالیات انتقال بالا (Buy: ${buyTax.toFixed(1)}% / Sell: ${sellTax.toFixed(1)}%).` });
    } else {
      flags.push({ bad: false, text: `مالیات خرید و فروش نرمال (Buy: ${buyTax.toFixed(1)}% / Sell: ${sellTax.toFixed(1)}%).` });
    }

    if (isMintable) { score -= 18; flags.push({ bad: true, text: 'قابلیت Mint (چاپ توکن جدید) فعال است — مراقب رقیق شدن ارزش باشید.' }); }
    if (isBlacklisted) { score -= 12; flags.push({ bad: true, text: 'تابع Blacklist / Freeze در قرارداد وجود دارد (سازنده می‌تواند آدرس مسدود کند).' }); }
    if (!isOpenSource) { score -= 22; flags.push({ bad: true, text: 'کد قرارداد هوشمند Open-Source / تاییدشده نیست!' }); }
    else flags.push({ bad: false, text: 'کد قرارداد هوشمند تاییدشده و قابل مشاهده است.' });

    if (isProxy) { score -= 8; flags.push({ bad: true, text: 'قرارداد از نوع Proxy است (کد آن در آینده توسط مالک قابل تغییر است).' }); }

    if (top10Pct > 65) { score -= 18; flags.push({ bad: true, text: `تمرکز شدید عرضه: ۱۰ هولدر اول ${top10Pct.toFixed(1)}% توکن را دارند!` }); }
    else if (top10Pct > 0) { flags.push({ bad: false, text: `تمرکز ۱۰ هولدر اول: ${top10Pct.toFixed(1)}%.` }); }

    if (liqUsd > 0 && liqUsd < 10000) { score -= 20; flags.push({ bad: true, text: `نقدینگی استخر بسیار کم ($${liqUsd.toLocaleString('en-US', { maximumFractionDigits: 0 })}) — خطر شدید اسلیپیج و راگ‌پول!` }); }
    else if (liqUsd >= 10000) { flags.push({ bad: false, text: `نقدینگی DEX: $${liqUsd.toLocaleString('en-US', { maximumFractionDigits: 0 })}.` }); }

    score = Math.max(0, Math.min(100, Math.round(score)));
    const payload = {
      live: true,
      chainName: SCAM_CHAINS[chain].name,
      address: rawAddr,
      name: gpObj?.token_name || topPair?.baseToken?.name || 'Unknown Token',
      symbol: gpObj?.token_symbol || topPair?.baseToken?.symbol || 'TOKEN',
      priceUsd: topPair?.priceUsd ? Number(topPair.priceUsd) : null,
      score,
      isHoneypot, isFake, isMintable, isBlacklisted, isOpenSource, isProxy,
      buyTax, sellTax, top10Pct, liqUsd, vol24h, ageDays,
      dexId: topPair?.dexId || null,
      dexUrl: topPair?.url || null,
      flags
    };
    scamTokenCache[cacheKey] = { ts: now, data: payload };
    res.json(payload);
  } catch {
    res.status(500).json({ error: 'خطا در بررسی زنده توکن.' });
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
