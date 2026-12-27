// Cross-browser smoke test (Firefox / WebKit) for the static build – no API needed.
//   BROWSER=firefox|webkit BASE=http://localhost:4173 node e2e/smoke-browsers.mjs
// Checks: key pages render (one h1, no page errors, no horizontal overflow), mobile menu, form validation, pricing CTAs.
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const pw = require('playwright');
const name = process.env.BROWSER || 'firefox';
const BASE = process.env.BASE || 'http://localhost:4173';
const browser = await pw[name].launch();
let failed = 0;
const record = (label, ok, detail = '') => { if (!ok) failed++; console.log(`${ok ? 'PASS' : 'FAIL'}  [${name}] ${label}${detail ? ' — ' + detail : ''}`); };

const pages = ['/', '/en', '/san-pham', '/en/product', '/tinh-nang', '/en/features/payroll', '/agentic-ai', '/en/ai-agents', '/giai-phap', '/en/solutions/fdi-enterprises',
  '/bang-gia', '/en/pricing', '/bang-gia/nhan-bao-gia', '/bao-mat-he-thong', '/en/technology', '/blog', '/en/insights', '/lien-he', '/en/book-a-demo', '/gioi-thieu', '/tai-lieu'];
for (const vp of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
  const ctx = await browser.newContext({ viewport: vp });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  for (const p of pages) {
    errors.length = 0;
    const res = await page.goto(BASE + p, { waitUntil: 'networkidle' });
    const h1 = await page.locator('h1').count();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    record(`${vp.width}px ${p}`, res.status() === 200 && h1 === 1 && errors.length === 0 && !overflow, `${res.status()} h1=${h1}${overflow ? ' overflow' : ''} ${errors.join(' | ')}`);
  }
  if (vp.width < 768) {
    await page.goto(BASE + '/', { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: 'Mở menu' }).click();
    const link = page.locator('#mobile-menu a[href="/bang-gia"]').first();
    const visible = await link.isVisible().catch(() => false);
    if (visible) { await link.click(); await page.waitForURL(BASE + '/bang-gia').catch(() => {}); }
    record('mobile menu opens and navigates', visible && new URL(page.url()).pathname === '/bang-gia');
  }
  await ctx.close();
}

const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
const page = await ctx.newPage();
await page.goto(BASE + '/lien-he', { waitUntil: 'networkidle' });
await page.getByTestId('lead-form').locator('button[type=submit]').click();
record('lead form: empty submit shows validation', (await page.locator('[aria-invalid=true]').count()) >= 3);
await page.goto(BASE + '/en/pricing', { waitUntil: 'networkidle' });
record('pricing: a quote CTA per On Cloud and On Premise package', (await page.locator('main a[href*="request-a-quote?package=CLOUD_"]').count()) === 4 && (await page.locator('main a[href*="request-a-quote?package=ONPREM_"]').count()) === 4);
await browser.close();
console.log(failed ? `${failed} check(s) failed` : 'all smoke checks passed');
process.exit(failed ? 1 : 0);
