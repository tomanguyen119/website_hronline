// Illustrated article covers (deterministic SVG per article → webp), generated at build time.
//   public/images/covers/<article-key>.webp        1600×900  (article hero, featured card)
//   public/images/covers/<article-key>-800.webp    800×450   (cards)
//   public/images/covers/og/<article-key>-<vi|en>.jpg  1200×630 (og:image: cover + logo + category chip)
// Usage: npm run articles:covers [-- <article-key>] [--force] [--sheet <out.jpg>]   (Playwright Chromium; no extra deps)
// Art: scripts/covers/art.mjs (flat HR objects, no faces, no title text); scenes: scripts/covers/scenes.mjs (category + seed by key).
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { coverSvg } from './covers/scenes.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'public/images/covers');
const args = process.argv.slice(2);
const force = args.includes('--force');
const sheetAt = args.indexOf('--sheet');
const sheet = sheetAt >= 0 ? path.resolve(args[sheetAt + 1]) : null;
const only = args.find((a, i) => !a.startsWith("--") && (sheetAt < 0 || i !== sheetAt + 1));
fs.mkdirSync(path.join(outDir, 'og'), { recursive: true });

const fontCss = (() => {
  const p = require.resolve('@fontsource-variable/inter/index.css');
  return fs.readFileSync(p, 'utf8').split('/*').filter(b => /latin|vietnamese/.test(b)).map(b => '/*' + b).join('')
    .replace(/url\(\.\/files\/([^)]+)\)/g, (_, n) => `url(data:font/woff2;base64,${fs.readFileSync(path.join(path.dirname(p), 'files', n)).toString('base64')})`);
})();
const logo = `data:image/svg+xml;base64,${fs.readFileSync(path.join(root, 'public/images/branding/hronline-logo.svg')).toString('base64')}`;
const catNames = Object.fromEntries(['vi', 'en'].map(l => {
  const src = fs.readFileSync(path.join(root, `src/content/${l}/pages.ts`), 'utf8');
  return [l, Object.fromEntries([...src.matchAll(/'?([a-z-]+)'?: \{\s*name: '([^']+)'/g)].map(m => [m[1], m[2]]))];
}));
const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));

const dir = path.join(root, 'src/content/articles');
const articles = fs.readdirSync(dir).filter(f => f.endsWith('.json')).sort().map(f => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')));

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 });
await page.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>${fontCss}
  *{margin:0;box-sizing:border-box} body{font-family:'Inter Variable',sans-serif;overflow:hidden}
  #og{position:relative;width:1200px;height:630px;overflow:hidden;display:none}
  #og svg{position:absolute;inset:0;width:1200px;height:630px}
  #og .logo{position:absolute;left:56px;top:48px;height:40px}
  #og .chip{position:absolute;left:56px;bottom:52px;display:inline-flex;align-items:center;gap:12px;padding:12px 24px 12px 18px;border-radius:999px;background:#fff;
    color:#00776E;font-weight:700;font-size:24px;letter-spacing:.06em;text-transform:uppercase;box-shadow:0 8px 24px -10px rgba(11,37,69,.35);border:2px solid #CDEFEA}
  #og .chip i{width:12px;height:12px;border-radius:50%;background:#14BBA6}
</style></head><body><div id="cover"></div><div id="og"><div id="ogart"></div><img class="logo" src="${logo}" alt=""><span class="chip"><i></i><b id="cat"></b></span></div></body></html>`);
await page.evaluate(() => document.fonts.ready);

/** PNG buffer → webp bytes at the given width (canvas encoder of Chromium). */
async function toWebp(png, width, quality) {
  const b64 = await page.evaluate(async ([src, w, q]) => {
    const img = new Image(); img.src = src; await img.decode();
    const cv = document.createElement('canvas'); cv.width = w; cv.height = Math.round(w * img.height / img.width);
    const g = cv.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(img, 0, 0, cv.width, cv.height);
    return cv.toDataURL('image/webp', q).split(',')[1];
  }, [`data:image/png;base64,${png.toString('base64')}`, width, quality]);
  return Buffer.from(b64, 'base64');
}

let made = 0, skipped = 0;
try {
  for (const a of articles) {
    if (only && a.key !== only) continue;
    const big = path.join(outDir, `${a.key}.webp`), small = path.join(outDir, `${a.key}-800.webp`);
    const ogs = ['vi', 'en'].map(l => path.join(outDir, 'og', `${a.key}-${l}.jpg`));
    if (!force && [big, small, ...ogs].every(f => fs.existsSync(f))) { skipped++; continue; }
    const svg = coverSvg(a.key, a.vi.category);
    await page.setViewportSize({ width: 1600, height: 900 });
    await page.evaluate(s => { document.getElementById('og').style.display = 'none'; document.getElementById('ogart').innerHTML = ''; const c = document.getElementById('cover'); c.style.display = 'block'; c.innerHTML = s; }, svg);
    const png = await page.locator('#cover svg').screenshot({ type: 'png' });
    fs.writeFileSync(big, await toWebp(png, 1600, 0.84));
    fs.writeFileSync(small, await toWebp(png, 800, 0.8));
    // OG: same art, cropped to 1.905:1 (viewBox), plus the logo and the localized category chip.
    await page.setViewportSize({ width: 1200, height: 630 });
    const ogSvg = svg.replace(/viewBox="0 0 1600 900" width="1600" height="900"/, 'viewBox="0 30 1600 840" preserveAspectRatio="xMidYMid slice"');
    for (const [i, l] of ['vi', 'en'].entries()) {
      await page.evaluate(([s, cat]) => {
        const cv = document.getElementById('cover'); cv.style.display = 'none'; cv.innerHTML = ''; document.getElementById('og').style.display = 'block'; // ids (#sh, #bg…) must be unique in the page
        document.getElementById('ogart').innerHTML = s; document.getElementById('cat').textContent = cat;
      }, [ogSvg, catNames[l][a[l].category] ?? a[l].category]);
      fs.writeFileSync(ogs[i], await page.locator('#og').screenshot({ type: 'jpeg', quality: 84 }));
    }
    made++;
    if (made % 20 === 0) console.log(`  ${made} covers…`);
  }
  if (sheet) {
    // Contact sheet: 24 covers (6×4) spread across categories, for review.
    const byCat = {};
    for (const a of articles) (byCat[a.vi.category] ??= []).push(a.key);
    const picks = [];
    for (let round = 0; picks.length < 24 && round < 10; round++) for (const ks of Object.values(byCat)) if (ks[round] && picks.length < 24) picks.push(ks[round]);
    const tiles = picks.map(k => `<figure><img src="data:image/webp;base64,${fs.readFileSync(path.join(outDir, `${k}-800.webp`)).toString('base64')}"><figcaption>${esc(k)}</figcaption></figure>`).join('');
    await page.setViewportSize({ width: 2040, height: 1400 });
    await page.setContent(`<!doctype html><style>body{margin:0;padding:20px;background:#fff;font:12px sans-serif;color:#567}div{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
      figure{margin:0}img{width:100%;border-radius:10px;display:block;border:1px solid #DCE9F4}figcaption{margin-top:4px}</style><div>${tiles}</div>`);
    fs.mkdirSync(path.dirname(sheet), { recursive: true });
    fs.writeFileSync(sheet, await page.screenshot({ type: 'jpeg', quality: 72, fullPage: true }));
    console.log(`contact sheet → ${path.relative(process.cwd(), sheet)}`);
  }
} finally {
  await browser.close();
}
console.log(`covers: ${made} rendered, ${skipped} up to date`);
