// End-to-end checks for the HROnline website. Run against a production build:
//   npm run build && node scripts/serve.mjs &   (lead API on :5090, see docs/DEPLOYMENT.md)
//   BASE=http://localhost:4173 ADMIN_EMAIL=... ADMIN_PASSWORD=... node e2e/run-all.mjs
//   ONLY=pages,forms node e2e/run-all.mjs   # run some suites only
// Writes e2e/results/results.json + screenshots. Exit code 1 when any check fails.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
// CommonJS require so a globally installed Playwright (NODE_PATH) also works.
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
let AxeBuilder = null;
try { AxeBuilder = require('@axe-core/playwright').default; } catch { /* a11y suite is skipped without axe */ }

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'e2e', 'results');
fs.mkdirSync(path.join(out, 'screens'), { recursive: true });
const BASE = process.env.BASE || 'http://localhost:4173';
const results = [];
const record = (suite, name, ok, detail = '') => { results.push({ suite, name, ok, detail }); console.log(`${ok ? 'PASS' : 'FAIL'}  [${suite}] ${name}${detail ? ' — ' + detail : ''}`); };
const only = process.env.ONLY ? process.env.ONLY.split(',') : null;
const run = async (suite, fn) => { if (only && !only.includes(suite)) return; try { await fn(); } catch (e) { record(suite, 'suite crashed', false, e.stack?.split('\n').slice(0, 3).join(' | ')); } };

// ---- sitemap: URLs + VI/EN pairs (hreflang alternates)
const sitemap = fs.readFileSync(path.join(root, 'dist', 'sitemap.xml'), 'utf8');
const SITE = (process.env.SITE_URL || sitemap.match(/<loc>(https?:\/\/[^/<]+)/)[1]).replace(/\/$/, '');
const local = u => u.replace(SITE, '') || '/';
const entries = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(m => ({
  loc: local(m[1].match(/<loc>([^<]+)/)[1]),
  vi: local(m[1].match(/hreflang="vi[^"]*" href="([^"]+)"/)?.[1] || ''),
  en: local(m[1].match(/hreflang="en" href="([^"]+)"/)?.[1] || ''),
}));
const sitemapPaths = entries.map(e => e.loc);
const pairs = [...new Map(entries.filter(e => e.vi && e.en).map(e => [e.vi, e.en])).entries()];
const isEn = p => p === '/en' || p.startsWith('/en/');
const pick = (re, n = 1) => pairs.filter(([vi]) => re.test(vi)).slice(0, n);
// Representative pages: home, product, features, one feature, AI agents, industry, pricing, quote, security, technology, blog, articles.
const articlePairs = pairs.filter(([, en]) => en.startsWith('/en/insights/') && !en.includes('/topic/'));
const featurePairs = pairs.filter(([, en]) => en.startsWith('/en/features/'));
const industryPairs = pairs.filter(([, en]) => en.startsWith('/en/solutions/'));
const agentPairs = pairs.filter(([, en]) => en.startsWith('/en/ai-agents/'));
const keyPairs = [['/', '/en'], ['/san-pham', '/en/product'], ['/tinh-nang', '/en/features'], featurePairs[0], ['/agentic-ai', '/en/ai-agents'], agentPairs[0],
  ['/giai-phap', '/en/solutions'], industryPairs[0], ['/bang-gia', '/en/pricing'], ['/bang-gia/nhan-bao-gia', '/en/pricing/request-a-quote'],
  ['/bao-mat-he-thong', '/en/security'], ['/kien-truc-cong-nghe', '/en/technology'], ['/blog', '/en/insights'], articlePairs[0], articlePairs[150],
  ['/lien-he', '/en/contact'], ['/dat-lich-demo', '/en/book-a-demo'], ['/gioi-thieu', '/en/about'], ['/tai-lieu', '/en/resources']].filter(Boolean);
const keyPages = keyPairs.flat();
const allPaths = [...new Set([...sitemapPaths, '/cam-on', '/en/thank-you'])];

const browser = await chromium.launch();

// 1. Every URL: status, single h1, SEO head, JSON-LD, console errors, images with alt, no mixed language.
await run('pages', async () => {
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  const links = new Set();
  const imgUrls = new Set(); // lazy images below the fold are not loaded in the page: verify each URL over HTTP instead
  let checked = 0;
  for (const p of allPaths) {
    const errors = [];
    const onConsole = m => { if (m.type() === 'error') errors.push(m.text()); };
    const onPageError = e => errors.push(e.message);
    page.on('console', onConsole); page.on('pageerror', onPageError);
    const res = await page.goto(BASE + p, { waitUntil: 'networkidle' });
    const info = await page.evaluate(() => ({
      lang: document.documentElement.lang, title: document.title, h1: document.querySelectorAll('h1').length,
      desc: document.querySelector('meta[name=description]')?.getAttribute('content') || '',
      canonical: document.querySelector('link[rel=canonical]')?.getAttribute('href') || '',
      robots: document.querySelector('meta[name=robots]')?.getAttribute('content') || '',
      hreflang: [...document.querySelectorAll('link[rel=alternate][hreflang]')].map(l => l.getAttribute('hreflang')),
      og: !!document.querySelector('meta[property="og:image"]'), twitter: !!document.querySelector('meta[name="twitter:card"]'),
      ld: [...document.querySelectorAll('script[type="application/ld+json"]')].map(s => s.textContent),
      links: [...document.querySelectorAll('a[href]')].map(a => a.getAttribute('href')),
      imgs: [...document.images].map(i => ({ src: i.currentSrc || i.src, alt: i.getAttribute('alt'), ok: i.complete && i.naturalWidth > 0, shot: i.hasAttribute('data-shot') })),
      bodyText: document.body.innerText,
    }));
    page.off('console', onConsole); page.off('pageerror', onPageError);
    info.links.filter(h => h.startsWith('/') && !h.startsWith('//')).forEach(h => links.add(h.split('#')[0].split('?')[0]));
    const noindex = info.robots.includes('noindex');
    const problems = [];
    if (res.status() !== 200) problems.push(`status ${res.status()}`);
    if (info.h1 !== 1) problems.push(`${info.h1} h1`);
    if (!info.title || info.title.length > 110) problems.push(`title length ${info.title.length}`);
    if (info.desc.length < 50 || info.desc.length > 320) problems.push(`description length ${info.desc.length}`);
    const expectLang = isEn(p) ? 'en' : 'vi';
    if (!info.lang.startsWith(expectLang)) problems.push(`lang=${info.lang}`);
    if (!noindex) {
      if (info.canonical !== SITE + p && info.canonical !== SITE + p.replace(/\/$/, '')) problems.push(`canonical ${info.canonical}`);
      if (!info.hreflang.some(h => h.startsWith('vi')) || !info.hreflang.includes('en') || !info.hreflang.includes('x-default')) problems.push(`hreflang ${info.hreflang.join(',')}`);
      if (!info.og || !info.twitter) problems.push('missing OG/Twitter');
      try { const g = info.ld.map(t => JSON.parse(t)); if (!g.length) problems.push('no JSON-LD'); } catch { problems.push('invalid JSON-LD'); }
    }
    if (errors.length) problems.push(`console: ${errors.join(' | ').slice(0, 200)}`);
    const noAlt = info.imgs.filter(i => i.alt === null);
    if (noAlt.length) problems.push(`${noAlt.length} img without alt`);
    info.imgs.filter(i => i.src.includes('/images/')).forEach(i => imgUrls.add(new URL(i.src).pathname));
    if (expectLang === 'en' && /(Đăng ký tư vấn|Đặt lịch demo|Trang chủ|Nhận báo giá)/.test(info.bodyText)) problems.push('Vietnamese UI text on EN page');
    if (expectLang === 'vi' && /\b(Book a Demo|Request a Quote|Request a Consultation)\b/.test(info.bodyText)) problems.push('English UI text on VI page');
    // honesty guards from the brief: no fixed prices, no unverified certifications
    if (/\b\d{1,3}([.,]\d{3})+\s*(đ|₫|VNĐ|VND)\s*\/\s*(tháng|người|user|month)/i.test(info.bodyText)) problems.push('fixed price shown');
    if (/(?<!(chưa|không|not|no)\b[^.]{0,30})(đạt|certified|chứng nhận)\s+(ISO\s*27001|SOC\s*2)/i.test(info.bodyText)) problems.push('certification claim'); // negations ("chưa công bố chứng nhận ISO 27001") are allowed
    checked++;
    if (problems.length) record('pages', p, false, problems.join('; '));
  }
  record('pages', `${checked} URLs: 200, one h1, SEO head, JSON-LD, alt text, no console errors`, results.filter(r => r.suite === 'pages' && !r.ok).length === 0);
  // broken internal links
  const broken = [];
  for (const l of links) { const r = await page.request.get(BASE + l, { maxRedirects: 0 }); if (r.status() !== 200) broken.push(`${l} → ${r.status()}`); }
  record('links', `${links.size} unique internal links return 200`, broken.length === 0, broken.slice(0, 20).join(', '));
  const badImgs = [];
  for (const u of imgUrls) { const r = await page.request.get(BASE + u); if (r.status() !== 200 || !/image\//.test(r.headers()['content-type'] || '')) badImgs.push(`${u} → ${r.status()}`); }
  record('images', `${imgUrls.size} images referenced by pages load (200, image/*)`, badImgs.length === 0, badImgs.slice(0, 10).join(', '));
  // every product screenshot referenced by the content exists and is WebP
  const shots = fs.readFileSync(path.join(root, 'src', 'content', 'shots.ts'), 'utf8');
  const files = [...new Set([...shots.matchAll(/'([a-z-]+\/hronline-[a-z0-9-]+)'/g)].map(m => m[1]))];
  const missing = [];
  for (const f of files) for (const suf of f.startsWith('mobile/') ? [''] : ['', '-800']) {
    const r = await page.request.get(`${BASE}/images/product/${f}${suf}.webp`);
    if (r.status() !== 200 || !(r.headers()['content-type'] || '').includes('webp')) missing.push(f + suf);
  }
  record('images', `${files.length} screenshots (+800w variants) served as WebP`, missing.length === 0, missing.join(', '));
  // every article illustration exists in both sizes
  const figs = Object.keys(JSON.parse(fs.readFileSync(path.join(root, 'src', 'content', 'article-figures.json'), 'utf8')));
  const missingFigs = [];
  for (const f of figs) for (const u of [f, f.replace(/\.webp$/, '-880.webp')]) {
    const r = await page.request.get(BASE + u);
    if (r.status() !== 200 || !(r.headers()['content-type'] || '').includes('webp')) missingFigs.push(u);
  }
  record('images', `${figs.length} article illustrations (+880w variants) served as WebP`, figs.length > 0 && missingFigs.length === 0, missingFigs.slice(0, 10).join(', '));
  // OG image per article and locale
  const articles = fs.readdirSync(path.join(root, 'src', 'content', 'articles')).filter(f => f.endsWith('.json'));
  const noOg = [];
  for (const f of articles) for (const l of ['vi', 'en']) { const r = await page.request.head(`${BASE}/images/og/${f.replace('.json', '')}-${l}.jpg`); if (r.status() !== 200) noOg.push(`${f}-${l}`); }
  record('images', `${articles.length * 2} Open Graph images (200 articles × vi/en)`, articles.length === 200 && noOg.length === 0, noOg.slice(0, 5).join(', '));
  const r404 = await page.request.get(BASE + '/khong-ton-tai-trang-nay');
  record('pages', 'unknown URL returns the 404 page with noindex', r404.status() === 404 && (await r404.text()).includes('noindex'), String(r404.status()));
  await ctx.close();
});

// 2. Language switch keeps the equivalent page.
await run('i18n', async () => {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  for (const [vi, en] of keyPairs) {
    await page.goto(BASE + vi, { waitUntil: 'networkidle' });
    await page.locator('header a[hreflang=en]').first().click();
    await page.waitForURL(BASE + en, { timeout: 8000 }).catch(() => {});
    await page.waitForFunction(() => document.documentElement.lang.startsWith('en'), null, { timeout: 5000 }).catch(() => {});
    const u1 = new URL(page.url()).pathname, lang1 = await page.evaluate(() => document.documentElement.lang);
    await page.locator('header a[hreflang^=vi]').first().click();
    await page.waitForURL(u => new URL(u).pathname === vi, { timeout: 8000 }).catch(() => {});
    await page.waitForFunction(() => document.documentElement.lang.startsWith('vi'), null, { timeout: 5000 }).catch(() => {});
    const u2 = new URL(page.url()).pathname, lang2 = await page.evaluate(() => document.documentElement.lang);
    record('i18n', `${vi} ⇄ ${en}`, u1 === en && u2 === vi && lang1.startsWith('en') && lang2.startsWith('vi'), `${u1} ${lang1} / ${u2} ${lang2}`);
  }
  record('i18n', `sitemap pairs every VI page with an EN page (${pairs.length} pairs)`, pairs.length >= 280, `${pairs.length}`);
  await ctx.close();
});

// 3. Lead forms: validation, submission, thank-you page, data stored.
const leadCodes = [];
const fillLead = async (page, { name, email, quote = false }) => {
  await page.fill('#f-fullName', name);
  await page.fill('#f-companyName', 'Công ty Kiểm thử E2E');
  await page.fill('#f-phone', '0901234567');
  await page.fill('#f-email', email);
  await page.selectOption('#f-industry', { index: 1 });
  await page.selectOption('#f-companySize', { index: 3 });
  if (await page.locator('#f-branches').count()) await page.selectOption('#f-branches', { index: 2 });
  if (quote && !(await page.locator('#f-deployment').inputValue())) await page.selectOption('#f-deployment', { index: 1 });
  if (!(await page.locator('input[name=modules]:checked').count())) await page.locator('input[name=modules]').first().check();
  await page.check('#f-consent');
};
await run('forms', async () => {
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  // consultation: empty submit shows errors, then a valid submit reaches the thank-you page with a lead code
  await page.goto(BASE + '/lien-he?utm_source=e2e&utm_medium=test&utm_campaign=website-qa', { waitUntil: 'networkidle' });
  await page.getByTestId('lead-form').locator('button[type=submit]').click();
  const errCount = await page.locator('[id^=err-]').count();
  const focused = await page.evaluate(() => document.activeElement?.id || document.activeElement?.tagName);
  record('forms', 'empty consultation form shows field errors', errCount >= 6, `${errCount} errors, focus ${focused}`);
  await page.waitForTimeout(3200); // the API rejects submissions faster than a human (elapsedMs)
  await fillLead(page, { name: 'Nguyễn Văn Kiểm Thử', email: 'e2e-consult@example.com' });
  await page.getByTestId('lead-form').locator('button[type=submit]').click();
  await page.waitForURL(u => new URL(u).pathname === '/cam-on', { timeout: 15000 }).catch(() => {});
  const code1 = (await page.getByTestId('lead-code').innerText().catch(() => '')).trim();
  record('forms', 'VI consultation lead submits and shows a lead code on /cam-on', new URL(page.url()).pathname === '/cam-on' && /\w{4,}/.test(code1), code1);
  if (code1) leadCodes.push(code1);
  // demo (EN) from a feature page: module preselected
  const feat = featurePairs.find(([, en]) => /payroll/.test(en)) || featurePairs[0];
  await page.goto(BASE + feat[1], { waitUntil: 'networkidle' });
  const demoHref = await page.locator('main a[href*="/en/book-a-demo"]').first().getAttribute('href').catch(() => null);
  await page.goto(BASE + (demoHref || '/en/book-a-demo'), { waitUntil: 'networkidle' });
  const preChecked = await page.locator('input[name=modules]:checked').count();
  record('forms', `feature page demo CTA preselects its module (${feat[1]})`, !!demoHref && demoHref.includes('module=') && preChecked === 1, demoHref ?? 'no demo link');
  await page.waitForTimeout(3200);
  await fillLead(page, { name: 'E2E Demo Tester', email: 'e2e-demo@example.com' });
  await page.getByTestId('lead-form').locator('button[type=submit]').click();
  await page.waitForURL(u => new URL(u).pathname === '/en/thank-you', { timeout: 15000 }).catch(() => {});
  const code2 = (await page.getByTestId('lead-code').innerText().catch(() => '')).trim();
  record('forms', 'EN demo lead submits and shows a lead code on /en/thank-you', new URL(page.url()).pathname === '/en/thank-you' && !!code2, code2);
  if (code2) leadCodes.push(code2);
  record('forms', 'no page errors during form flows', errors.length === 0, errors.join(' | '));
  await ctx.close();
});

// 4. Pricing: On Cloud + On Premise packages, no fixed prices, keyboard switch, card CTA preselects the package on the quote form.
await run('pricing', async () => {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE + '/bang-gia', { waitUntil: 'networkidle' });
  const quoteLinks = await page.locator('main a[href*="/bang-gia/nhan-bao-gia?package="]').evaluateAll(as => as.map(a => a.getAttribute('href')));
  const pk = quoteLinks.map(h => h.split('package=')[1]);
  record('pricing', 'pricing page lists On Cloud and On Premise packages with quote CTAs', pk.filter(p => p.startsWith('CLOUD_')).length === 4 && pk.filter(p => p.startsWith('ONPREM_')).length === 4, pk.join(', '));
  const tabs = page.getByRole('tab');
  record('pricing', 'deployment switch is labelled On Cloud / On Premise', (await tabs.count()) === 2 && /On Cloud/.test(await tabs.nth(0).innerText()) && /On Premise/.test(await tabs.nth(1).innerText()));
  await tabs.nth(0).focus(); await page.keyboard.press('End');
  const endOk = await tabs.nth(1).getAttribute('aria-selected') === 'true' && await page.locator('[data-panel=onprem]').isVisible();
  await page.keyboard.press('Home');
  const homeOk = await tabs.nth(0).getAttribute('aria-selected') === 'true';
  await page.keyboard.press('ArrowRight');
  record('pricing', 'switch works with Home / End / arrow keys', endOk && homeOk && await tabs.nth(1).getAttribute('aria-selected') === 'true');
  const text = await page.locator('main').innerText();
  record('pricing', 'no fixed prices on the pricing page', !/\d{1,3}([.,]\d{3})+\s*(đ|₫|VNĐ|VND)/.test(text));
  const onprem = quoteLinks.find(h => h.includes('ONPREM')) || quoteLinks[0];
  await page.goto(BASE + onprem, { waitUntil: 'networkidle' });
  const pkg = await page.locator('#f-package').inputValue(), dep = await page.locator('#f-deployment').inputValue();
  record('pricing', 'package CTA preselects package + deployment on the quote form', pkg === onprem.split('package=')[1] && dep === (pkg.startsWith('ONPREM') ? 'ONPREM' : 'SAAS'), `${pkg}/${dep}`);
  await page.goto(BASE + '/bang-gia/nhan-bao-gia?package=BUSINESS', { waitUntil: 'networkidle' });
  record('pricing', 'legacy package code maps to the On Cloud plan', await page.locator('#f-package').inputValue() === 'CLOUD_STANDARD' && await page.locator('#f-deployment').inputValue() === 'SAAS');
  await page.goto(BASE + onprem, { waitUntil: 'networkidle' });
  await page.waitForTimeout(3200);
  await fillLead(page, { name: 'Trần Thị Báo Giá', email: 'e2e-quote@example.com', quote: true });
  await page.getByTestId('lead-form').locator('button[type=submit]').click();
  await page.waitForURL(u => new URL(u).pathname === '/cam-on', { timeout: 15000 }).catch(() => {});
  const code = (await page.getByTestId('lead-code').innerText().catch(() => '')).trim();
  record('pricing', 'quote request submits (package + deployment stored)', !!code, code);
  if (code) leadCodes.push(code);
  await page.goto(BASE + '/en/pricing', { waitUntil: 'networkidle' });
  const enLinks = await page.locator('main a[href*="/en/pricing/request-a-quote?package="]').count();
  record('pricing', 'EN pricing page has quote CTAs per package', enLinks >= 4, String(enLinks));
  await ctx.close();
});

// 5. Admin: login, leads from this run visible, filters, CSV export.
// 4b. Partner programme: page, conditional reseller fields, application submits to our API and shows a code.
await run('partners', async () => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE + '/doi-tac', { waitUntil: 'networkidle' });
  const text = await page.locator('main').innerText();
  record('partners', 'three partner types and the generic commission wording', /Giới thiệu khách hàng/.test(text) && /Cộng tác viên/.test(text) && /Đại lý/.test(text) && /quy định rõ trong hợp đồng đối tác/.test(text));
  record('partners', 'no commission percentages on the page', !/\d+\s?%/.test(await page.getByTestId('partner-commission').innerText()));
  const form = page.getByTestId('partner-form');
  await form.locator('button[type=submit]').click();
  record('partners', 'empty submit shows validation', (await form.locator('[aria-invalid=true]').count()) >= 4);
  await page.locator('#pt-RESELLER').check();
  await form.locator('button[type=submit]').click();
  record('partners', 'reseller requires company name and tax code', (await page.locator('#p-companyName[aria-invalid=true]').count()) === 1 && (await page.locator('#p-taxCode[aria-invalid=true]').count()) === 1);
  await page.locator('#pt-REFERRAL').check();
  await page.fill('#p-fullName', 'Lê Văn Đối Tác'); await page.fill('#p-phone', '0912345678'); await page.fill('#p-email', 'e2e-partner@example.com');
  await page.fill('#p-province', 'Hà Nội'); await page.selectOption('#p-occupation', 'HR'); await page.check('#p-consent');
  await page.waitForTimeout(2200);
  await form.locator('button[type=submit]').click();
  const code = (await page.getByTestId('partner-code').innerText({ timeout: 15000 }).catch(() => '')).trim();
  record('partners', 'application submits and shows a DT- code', /^DT-\d{4}-\d{6}$/.test(code), code);
  await page.goto(BASE + '/en/partners', { waitUntil: 'networkidle' });
  record('partners', 'EN partner page renders', /Partner programme/i.test(await page.locator('main').innerText()));
  await ctx.close();
});

await run('admin', async () => {
  if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD) { record('admin', 'skipped (set ADMIN_EMAIL / ADMIN_PASSWORD)', true); return; }
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, acceptDownloads: true });
  const ap = await ctx.newPage();
  await ap.goto(BASE + '/admin');
  await ap.fill('#a-email', process.env.ADMIN_EMAIL);
  await ap.fill('#a-pass', process.env.ADMIN_PASSWORD);
  await ap.getByRole('button', { name: 'Đăng nhập' }).click();
  await ap.locator('select[aria-label="Loại yêu cầu"]').waitFor({ timeout: 10000 });
  if (leadCodes.length) await ap.getByRole('button', { name: leadCodes[leadCodes.length - 1], exact: true }).waitFor({ timeout: 10000 }).catch(() => {});
  const body = await ap.locator('main, body').first().innerText();
  const seen = leadCodes.filter(c => body.includes(c));
  record('admin', 'leads submitted in this run appear in the admin list', leadCodes.length > 0 && seen.length === leadCodes.length, `${seen.length}/${leadCodes.length}`);
  await ap.locator('select[aria-label="Loại yêu cầu"]').selectOption('QUOTE');
  await ap.waitForTimeout(1200);
  const rows = await ap.locator('tbody tr').count();
  record('admin', 'type filter QUOTE shows quote leads', rows > 0, `${rows} rows`);
  if (leadCodes.length) {
    await ap.locator('select[aria-label="Loại yêu cầu"]').selectOption('');
    await ap.getByRole('button', { name: leadCodes[leadCodes.length - 1] }).first().click().catch(() => {});
    await ap.waitForTimeout(800);
    const detail = await ap.locator('body').innerText();
    record('admin', 'quote lead detail shows deployment and branch count', /Triển khai/.test(detail) && /Số chi nhánh/.test(detail));
  }
  const [download] = await Promise.all([ap.waitForEvent('download', { timeout: 10000 }), ap.getByTestId('export-csv').click()]);
  const csv = fs.readFileSync(await download.path(), 'utf8');
  record('admin', 'CSV export downloads leads with BOM, header incl. Branches + Deployment', csv.charCodeAt(0) === 0xfeff && /Branches/i.test(csv.split('\n')[0]) && /Deployment/i.test(csv.split('\n')[0]), download.suggestedFilename());
  await ctx.close();
});

// 6. Responsive: no horizontal overflow, mobile menu & CTA bar.
await run('responsive', async () => {
  for (const [w, h] of [[360, 780], [390, 844], [768, 1024], [1024, 768], [1280, 800], [1440, 900], [1920, 1080]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h } });
    const page = await ctx.newPage();
    const over = [];
    for (const p of keyPages) {
      await page.goto(BASE + p, { waitUntil: 'networkidle' });
      const o = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (o > 0) over.push(`${p} +${o}px`);
    }
    await page.goto(BASE + '/', { waitUntil: 'networkidle' });
    await page.screenshot({ path: path.join(out, 'screens', `home-${w}.png`) });
    record('responsive', `${w}×${h}: no horizontal overflow on ${keyPages.length} pages`, over.length === 0, over.join(', '));
    if (w < 1024) {
      await page.getByRole('button', { name: 'Mở menu' }).click();
      const visible = await page.locator('#mobile-menu').isVisible();
      const target = await page.locator('#mobile-menu a[href="/bang-gia"]').first();
      await target.click();
      await page.waitForURL(BASE + '/bang-gia', { timeout: 8000 }).catch(() => {});
      const bar = await page.locator('aside.fixed.bottom-0 a').first().isVisible().catch(() => false);
      record('responsive', `${w}px: mobile menu opens and navigates, sticky mobile CTA visible`, visible && new URL(page.url()).pathname === '/bang-gia' && bar, page.url());
    }
    await ctx.close();
  }
});

// 7. Accessibility (axe-core, WCAG 2.1 A/AA) + keyboard.
await run('a11y', async () => {
  if (!AxeBuilder) { record('a11y', 'skipped (@axe-core/playwright not installed)', true); return; }
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  for (const p of keyPages) {
    await page.goto(BASE + p, { waitUntil: 'networkidle' });
    const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    const serious = r.violations.filter(v => v.impact === 'serious' || v.impact === 'critical');
    record('a11y', `${p}: no serious/critical WCAG violations`, serious.length === 0, r.violations.map(v => `${v.id}(${v.impact},${v.nodes.length})`).join(' '));
  }
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.keyboard.press('Tab');
  const skip = await page.evaluate(() => document.activeElement?.getAttribute('href'));
  record('a11y', 'first Tab focuses the skip link', skip === '#main', String(skip));
  const opener = page.getByRole('button', { name: 'Phóng to ảnh' }).first();
  if (await opener.count()) {
    await opener.click();
    const dialog = await page.getByRole('dialog').isVisible();
    await page.keyboard.press('Escape');
    const closed = !(await page.getByRole('dialog').isVisible().catch(() => false));
    record('a11y', 'screenshot lightbox opens and closes with Escape', dialog && closed);
  }
  await ctx.close();
});

// 8. Performance (lab): LCP, CLS, transfer size on a throttled mobile profile.
await run('performance', async () => {
  for (const p of ['/', '/bang-gia', articlePairs[0][0], featurePairs[0][1]]) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true });
    const page = await ctx.newPage();
    const cdp = await ctx.newCDPSession(page);
    await cdp.send('Network.enable');
    await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6 * 1024 * 1024 / 8, uploadThroughput: 750 * 1024 / 8 });
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    let bytes = 0;
    cdp.on('Network.loadingFinished', e => { bytes += e.encodedDataLength; });
    await page.addInitScript(() => {
      window.__lcp = 0; window.__cls = 0;
      new PerformanceObserver(l => { for (const e of l.getEntries()) window.__lcp = e.startTime; }).observe({ type: 'largest-contentful-paint', buffered: true });
      new PerformanceObserver(l => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: 'layout-shift', buffered: true });
    });
    await page.goto(BASE + p, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1000);
    const m = await page.evaluate(() => ({ lcp: Math.round(window.__lcp), cls: +window.__cls.toFixed(3), fcp: Math.round(performance.getEntriesByName('first-contentful-paint')[0]?.startTime || 0) }));
    record('performance', `${p} (slow 4G, 4× CPU): LCP ${m.lcp} ms, FCP ${m.fcp} ms, CLS ${m.cls}`, m.lcp < 4000 && m.cls < 0.1, `~${Math.round(bytes / 1024)} KB`);
    await ctx.close();
  }
});

// 9. Security & SEO plumbing.
await run('security', async () => {
  const page = await browser.newPage();
  const r = await page.request.get(BASE + '/');
  const h = r.headers();
  record('security', 'static pages send CSP, X-Frame-Options, nosniff, Referrer-Policy', !!h['content-security-policy'] && h['x-frame-options'] === 'DENY' && h['x-content-type-options'] === 'nosniff' && !!h['referrer-policy']);
  const locs = [];
  for (const u of ['/%2F%2Fevil.example/', '/%5Cevil.example/', '/bang-gia/']) { const rr = await page.request.get(BASE + u, { maxRedirects: 0 }); locs.push(rr.headers()['location'] || ''); }
  const sameSite = l => { if (!l) return true; if (/^[/\\]{2}/.test(l)) return false; const u = new URL(l, BASE); return u.origin === new URL(BASE).origin && !/^\/[/\\]/.test(u.pathname); };
  record('security', 'trailing-slash redirect stays on this site (no //host open redirect)', locs.every(sameSite), locs.join(' '));
  const bad = await page.request.get(BASE + '/%E0%A4%A');
  const alive = await page.request.get(BASE + '/');
  record('security', 'malformed URL → 400, server stays up', bad.status() === 400 && alive.status() === 200, `${bad.status()} / ${alive.status()}`);
  const robots = await (await page.request.get(BASE + '/robots.txt')).text();
  record('seo', 'robots.txt disallows /admin and /api, links sitemap', robots.includes('Disallow: /admin') && robots.includes('Disallow: /api/') && robots.includes('Sitemap:'));
  record('seo', `sitemap.xml lists ${sitemapPaths.length} URLs with hreflang alternates`, sitemapPaths.length >= 500 && sitemap.includes('hreflang="x-default"'));
  const distFiles = [];
  const walk = d => fs.readdirSync(d, { withFileTypes: true }).forEach(e => e.isDirectory() ? walk(path.join(d, e.name)) : /\.(js|html|css)$/.test(e.name) && distFiles.push(path.join(d, e.name)));
  walk(path.join(root, 'dist'));
  const leaks = distFiles.filter(f => /Password=|ConnectionString|User Id=|SmtpPassword|IpHashSalt|Demo@2026hr/i.test(fs.readFileSync(f, 'utf8')));
  record('security', `no secrets, connection strings or demo passwords in ${distFiles.length} built files`, leaks.length === 0, leaks.slice(0, 5).join(', '));
  const xss = await page.request.post(BASE + '/api/leads', { data: { type: 'CONSULTATION', fullName: '<script>alert(1)</script>', website: '', elapsedMs: 5000 } });
  record('security', 'API rejects incomplete payload (400)', xss.status() === 400, String(xss.status()));
  const form = await page.request.post(BASE + '/api/leads', { form: { fullName: 'x' } });
  record('security', 'API refuses form-encoded (CSRF-style) posts', form.status() >= 400, String(form.status()));
  const csrf = await page.request.patch(BASE + '/api/admin/leads/1', { data: { status: 'WON' } });
  record('security', 'admin mutation without session/CSRF header refused', csrf.status() === 401 || csrf.status() === 403, String(csrf.status()));
  const api = await page.request.get(BASE + '/api/articles?locale=vi&pageSize=1');
  const total = api.ok() ? (await api.json()).data?.total : 0;
  record('seo', 'articles API serves the 200 SQL Server articles', total === 200, String(total));
  await page.close();
});

await browser.close();
fs.writeFileSync(path.join(out, 'results.json'), JSON.stringify({ base: BASE, at: new Date().toISOString(), browser: 'Chromium (Playwright)', results }, null, 2));
const failed = results.filter(r => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
process.exit(failed.length ? 1 : 0);
