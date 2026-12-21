// Renders a 1200×630 Open Graph image per article and locale:
//   public/images/og/<article-key>-<locale>.jpg
// Left: brand gradient panel (blue → teal, Brand Identity System) with category + title; right: the article's REAL cover screenshot (content/shots.ts).
// Usage: npm run articles:og [-- <article-key>]   (needs Playwright Chromium). Skips images that already exist unless --force.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = process.env.OG_OUT_DIR ? path.resolve(process.env.OG_OUT_DIR) : path.join(root, 'public/images/og'); // override for previews
const force = process.argv.includes('--force');
const only = process.argv.slice(2).find(a => !a.startsWith('--'));
fs.mkdirSync(outDir, { recursive: true });

const shotsSrc = fs.readFileSync(path.join(root, 'src/content/shots.ts'), 'utf8');
const shotFiles = Object.fromEntries([...shotsSrc.matchAll(/(\w+): '([\w/-]+)'/g)].map(m => [m[1], m[2]]));
const dataUri = (file, mime) => `data:${mime};base64,${fs.readFileSync(file).toString('base64')}`;
const logo = dataUri(path.join(root, 'public/images/branding/hronline-logo-white.png'), 'image/png');
const fontCss = ['@fontsource-variable/inter/index.css', '@fontsource-variable/montserrat/index.css']
  .map(f => {
    // Inline the latin + vietnamese subsets as data URIs (file:// URLs are blocked in setContent pages).
    const p = require.resolve(f);
    return fs.readFileSync(p, 'utf8').split('/*').filter(b => /latin|vietnamese/.test(b)).map(b => '/*' + b)
      .join('').replace(/url\(\.\/files\/([^)]+)\)/g, (_, n) => `url(data:font/woff2;base64,${fs.readFileSync(path.join(path.dirname(p), 'files', n)).toString('base64')})`);
  }).join('\n');
// Category keys → display names, read from the localized pages content (insights.categories).
const catNames = Object.fromEntries(['vi', 'en'].map(l => {
  const src = fs.readFileSync(path.join(root, `src/content/${l}/pages.ts`), 'utf8');
  return [l, Object.fromEntries([...src.matchAll(/'?([a-z-]+)'?: \{ name: '([^']+)'/g)].map(m => [m[1], m[2]]))];
}));
const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));

const dir = path.join(root, 'src/content/articles');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.json')).sort();
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
let made = 0, skipped = 0;
try {
  for (const f of files) {
    const a = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
    if (only && a.key !== only) continue;
    const shot = shotFiles[a.cover];
    if (!shot) throw new Error(`${a.key}: unknown cover shot ${a.cover}`);
    const shotPath = path.join(root, `public/images/product/${shot}${a.cover.startsWith('mobile') ? '' : '-800'}.webp`);
    for (const locale of ['vi', 'en']) {
      const out = path.join(outDir, `${a.key}-${locale}.jpg`);
      if (!force && fs.existsSync(out)) { skipped++; continue; }
      const t = a[locale];
      const len = t.title.length;
      const size = len > 95 ? 40 : len > 70 ? 46 : 52;
      await page.setContent(`<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><style>${fontCss}
        * { margin: 0; box-sizing: border-box; }
        /* Brand gradient #2563EB → teal; the teal end is darkened (#00857A) so white text stays ≥ 4.5:1 everywhere. */
        body { width: 1200px; height: 630px; overflow: hidden; background: linear-gradient(120deg, #1D4ED8 0%, #2563EB 38%, #00857A 100%); font-family: 'Inter Variable', sans-serif; color: #fff; position: relative; }
        .depth { position: absolute; inset: 0; background: radial-gradient(900px 520px at -10% 0%, rgba(15,23,42,.45), transparent 60%), radial-gradient(700px 500px at 105% 110%, rgba(15,23,42,.35), transparent 65%); }
        .glow { position: absolute; right: 120px; top: -180px; width: 560px; height: 560px; border-radius: 50%; background: radial-gradient(circle, rgba(0,179,164,.45), transparent 65%); }
        .waves { position: absolute; left: 0; bottom: 0; width: 1200px; height: 210px; }
        .swoosh { position: absolute; left: -40px; top: 430px; width: 720px; height: 230px; opacity: .16; }
        .left { position: absolute; left: 64px; top: 56px; bottom: 60px; width: 600px; display: flex; flex-direction: column; }
        .logo { height: 46px; width: auto; align-self: flex-start; }
        .cat { margin-top: auto; align-self: flex-start; display: inline-flex; align-items: center; gap: 10px; padding: 8px 16px 8px 12px; border-radius: 999px; background: rgba(15,23,42,.38); border: 1px solid rgba(255,255,255,.22); font-family: 'Montserrat Variable', sans-serif; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; font-size: 17px; }
        .cat i { width: 12px; height: 12px; border-radius: 50%; background: #2DD4BF; box-shadow: 0 0 0 4px rgba(45,212,191,.25); }
        h1 { font-family: 'Montserrat Variable', sans-serif; font-weight: 800; font-size: ${size}px; line-height: 1.16; letter-spacing: -.01em; margin-top: 18px; display: -webkit-box; -webkit-line-clamp: 5; -webkit-box-orient: vertical; overflow: hidden; text-shadow: 0 2px 18px rgba(15,23,42,.25); }
        .site { margin-top: 24px; font-size: 19px; font-weight: 600; color: rgba(255,255,255,.92); display: flex; align-items: center; gap: 12px; }
        .site b { width: 40px; height: 4px; border-radius: 4px; background: linear-gradient(90deg, #fff, #5EEAD4); }
        .shot { position: absolute; left: 712px; top: 70px; width: 760px; border-radius: 16px; box-shadow: 0 36px 70px rgba(15,23,42,.5), 0 0 0 1px rgba(255,255,255,.25); border: 6px solid rgba(255,255,255,.18); }
        .bar { position: absolute; left: 0; right: 0; bottom: 0; height: 8px; background: linear-gradient(90deg, #2563EB, #00B3A4); }
      </style></head><body><div class="depth"></div><div class="glow"></div>
        <svg class="waves" viewBox="0 0 1200 210" preserveAspectRatio="none" aria-hidden="true">
          <path fill="#fff" opacity=".06" d="M0 110C150 55 300 37 467 73s333 100 500 73 200-64 233-73v137H0Z"/>
          <path fill="#fff" opacity=".07" d="M0 137c167-45 350-64 533-27s317 82 467 64c83-9 150-37 200-55v91H0Z"/>
          <path fill="#0F172A" opacity=".18" d="M0 164c200-36 400-45 600-18s350 45 600 0v64H0Z"/>
        </svg>
        <svg class="swoosh" viewBox="0 0 400 140" aria-hidden="true"><path d="M12 96C110 132 250 120 388 54" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/></svg>
        <img class="shot" src="${dataUri(shotPath, 'image/webp')}" alt="">
        <div class="left"><img class="logo" src="${logo}" alt="HROnline">
          <p class="cat"><i></i>${esc(catNames[locale][t.category ?? a.category] ?? t.category ?? a.category ?? '')}</p><h1>${esc(t.title)}</h1><p class="site"><b></b>hronline.vn · ${locale === 'vi' ? 'Kiến thức' : 'Insights'}</p></div>
        <div class="bar"></div></body></html>`, { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: out, type: 'jpeg', quality: 80 });
      made++;
    }
  }
} finally { await browser.close(); }
console.log(`OG images: ${made} rendered, ${skipped} already present → public/images/og/`);
