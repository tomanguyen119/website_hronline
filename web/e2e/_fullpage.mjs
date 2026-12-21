// Full-page screenshots of every website page (desktop 1440 + mobile 390). Usage: node e2e/_fullpage.mjs <outDir>
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module';
const require = createRequire(import.meta.url); const { chromium } = require('playwright');
const OUT = process.argv[2]; const BASE = 'http://localhost:4173';
const sm = fs.readFileSync('dist/sitemap.xml', 'utf8');
const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].replace(/https?:\/\/[^/]+/, '') || '/');
const arts = new Set(fs.readdirSync('src/content/articles').filter(f => f.endsWith('.json')).map(f => '/' + JSON.parse(fs.readFileSync('src/content/articles/' + f, 'utf8')).vi.slug));
const vi = locs.filter(l => !l.startsWith('/en'));
const enMain = ['/en', '/en/product', '/en/features', '/en/features/payroll', '/en/ai-agents', '/en/solutions', '/en/solutions/fdi-enterprises', '/en/pricing', '/en/pricing/request-a-quote', '/en/security', '/en/technology', '/en/customers', '/en/insights', '/en/about', '/en/contact', '/en/book-a-demo', '/en/resources'];
const jobs = [...vi.filter(l => !arts.has(l)).map(p => ['1-trang', p]), ...enMain.map(p => ['2-english', p]), ...vi.filter(l => arts.has(l)).map(p => ['3-bai-viet', p])];
const name = p => (p === '/' ? 'trang-chu' : p.replace(/^\//, '').replace(/\.html$/, '').replace(/\//g, '__')).slice(0, 120);
const browser = await chromium.launch();
const views = { desktop: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 }, mobile: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } };
let done = 0, fail = [];
async function shoot(ctx, group, p, kind) {
  const dir = path.join(OUT, kind, group); fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, `${String(jobs.findIndex(j => j[1] === p) + 1).padStart(3, '0')}-${name(p)}.jpg`);
  if (fs.existsSync(file)) return;
  const page = await ctx.newPage();
  try {
    await page.goto(BASE + p, { waitUntil: 'networkidle', timeout: 60000 });
    await page.addStyleTag({ content: '*,*::before,*::after{animation-duration:0s!important;transition-duration:0s!important} .fixed.bottom-0{display:none!important}' });
    for (let y = 0, h = await page.evaluate(() => document.body.scrollHeight); y < h; y += 700, h = await page.evaluate(() => document.body.scrollHeight)) { await page.evaluate(v => window.scrollTo(0, v), y); await page.waitForTimeout(90); }
    await page.evaluate(() => Promise.all([...document.images].map(i => i.loading === 'lazy' ? (i.loading = 'eager', i.decode().catch(() => {})) : null)));
    await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForLoadState('networkidle'); await page.waitForTimeout(400);
    await page.screenshot({ path: file, fullPage: true, type: 'jpeg', quality: 78 });
  } catch (e) { fail.push(`${kind} ${p}: ${e.message.split('\n')[0]}`); } finally { await page.close(); }
}
for (const kind of ['desktop', 'mobile']) {
  const ctxs = await Promise.all([0, 1, 2, 3].map(() => browser.newContext(views[kind])));
  for (let i = 0; i < jobs.length; i += 4) {
    await Promise.all(jobs.slice(i, i + 4).map(([g, p], k) => shoot(ctxs[k], g, p, kind)));
    done += Math.min(4, jobs.length - i); if (done % 40 < 4) console.log(kind, done, '/', jobs.length * 2);
  }
  await Promise.all(ctxs.map(c => c.close()));
}
await browser.close();
console.log('done', done, 'failed', fail.length); fail.forEach(f => console.log(' !', f));
