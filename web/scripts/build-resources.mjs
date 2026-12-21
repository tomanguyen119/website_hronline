// Builds the gated download PDFs (branded checklists) from src/content/{vi,en}/resources.ts:
//   public/resources/hronline-<key>-<locale>.pdf
// Usage: npm run resources:pdf   (needs Playwright Chromium). Re-run after editing the checklist texts.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'public/resources');
fs.mkdirSync(outDir, { recursive: true });

const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
const logo = `data:image/png;base64,${fs.readFileSync(path.join(root, 'public/images/branding/hronline-logo-white.png')).toString('base64')}`;
const fontCss = ['@fontsource-variable/inter/index.css', '@fontsource-variable/montserrat/index.css']
  .map(f => {
    // Inline the latin + vietnamese subsets as data URIs (file:// URLs are blocked in setContent pages).
    const p = require.resolve(f);
    return fs.readFileSync(p, 'utf8').split('/*').filter(b => /latin|vietnamese/.test(b)).map(b => '/*' + b)
      .join('').replace(/url\(\.\/files\/([^)]+)\)/g, (_, n) => `url(data:font/woff2;base64,${fs.readFileSync(path.join(path.dirname(p), 'files', n)).toString('base64')})`);
  }).join('\n');

const server = await createServer({ root, configFile: path.join(root, 'vite.config.ts'), server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
const browser = await chromium.launch();
let n = 0;
try {
  for (const locale of ['vi', 'en']) {
    const { resources } = await server.ssrLoadModule(`/src/content/${locale}/resources.ts`);
    const L = locale === 'vi'
      ? { site: 'hronline.vn', done: 'Đã làm', page: 'Trang', free: 'Tài liệu miễn phí · được phép chia sẻ nội bộ doanh nghiệp' }
      : { site: 'hronline.vn', done: 'Done', page: 'Page', free: 'Free resource · may be shared within your company' };
    for (const [key, r] of Object.entries(resources.items)) {
      const html = `<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><style>${fontCss}
        @page { size: A4; margin: 18mm 16mm 20mm; }
        * { box-sizing: border-box; } body { font-family: 'Inter Variable', sans-serif; color: #0F172A; font-size: 10.5pt; line-height: 1.5; margin: 0; }
        h1, h2, .tag { font-family: 'Montserrat Variable', sans-serif; }
        /* Brand gradient #2563EB → teal, teal end darkened (#00857A) so white text stays ≥ 4.5:1. */
        .cover { background: linear-gradient(120deg, #1D4ED8 0%, #2563EB 45%, #00857A 100%); color: #fff; border-radius: 14px; padding: 26px 28px 34px; position: relative; overflow: hidden; }
        .cover > * { position: relative; z-index: 1; }
        .cover svg { position: absolute; left: 0; right: 0; bottom: 0; width: 100%; height: 60px; z-index: 0; }
        .cover:after { content: ''; position: absolute; right: -60px; top: -70px; width: 240px; height: 240px; border-radius: 50%; background: radial-gradient(circle, rgba(0,179,164,.55), transparent 70%); }
        .logo img { height: 30px; display: block; }
        .tag { display: inline-flex; align-items: center; gap: 6px; color: #fff; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; font-size: 8pt; margin-top: 18px; padding: 3px 10px 3px 7px; border-radius: 99px; background: rgba(15,23,42,.3); border: 1px solid rgba(255,255,255,.25); }
        .tag i { width: 7px; height: 7px; border-radius: 50%; background: #2DD4BF; }
        h1 { font-size: 21pt; font-weight: 800; line-height: 1.2; letter-spacing: -.01em; margin: 8px 0 8px; } .sum { color: rgba(255,255,255,.92); margin: 0; }
        .intro { margin: 18px 0 6px; }
        h2 { color: #1D4ED8; font-weight: 700; font-size: 13pt; margin: 20px 0 6px; padding-bottom: 5px; border-bottom: 2px solid; border-image: linear-gradient(90deg, #2563EB, #00B3A4) 1; break-after: avoid; }
        table { width: 100%; border-collapse: collapse; } tr { break-inside: avoid; }
        td { padding: 6px 4px; border-bottom: 1px solid #E2E8F0; vertical-align: top; }
        td.n { width: 30px; color: #64748B; font-weight: 600; } td.box { width: 52px; text-align: center; }
        .cb { display: inline-block; width: 13px; height: 13px; border: 1.5px solid #2563EB; border-radius: 3px; margin-top: 2px; }
        th { font-size: 8pt; color: #64748B; text-align: center; font-weight: 600; }
        .note { margin-top: 20px; background: #EFF6FF; border-left: 4px solid #00B3A4; padding: 10px 14px; border-radius: 6px; break-inside: avoid; }
        .foot { margin-top: 18px; color: #64748B; font-size: 8.5pt; }
      </style></head><body>
        <div class="cover"><div class="logo"><img src="${logo}" alt="HROnline"></div>
          <div class="tag"><i></i>HROnline · Checklist</div><h1>${esc(r.title)}</h1><p class="sum">${esc(r.summary)}</p>
          <svg viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true"><path fill="#fff" opacity=".08" d="M0 30C200 0 400 0 600 20s400 30 600 0v40H0Z"/><path fill="#0F172A" opacity=".15" d="M0 45c250-20 450-20 700-5s350 15 500 0v20H0Z"/></svg></div>
        <p class="intro">${esc(r.intro)}</p>
        ${r.sections.map((s, si) => `<h2>${esc(s.title)}</h2><table>${si === 0 ? `<tr><th></th><th></th><th>${L.done}</th></tr>` : ''}
          ${s.items.map((it, i) => `<tr><td class="n">${si + 1}.${i + 1}</td><td>${esc(it)}</td><td class="box"><span class="cb"></span></td></tr>`).join('')}</table>`).join('')}
        <div class="note">${esc(r.note)}</div>
        <p class="foot">${L.free} · HROnline – Powered by xFlow AI · ${L.site}</p>
      </body></html>`;
      const page = await browser.newPage();
      await page.setContent(html, { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      const file = path.join(outDir, `hronline-${key}-${locale}.pdf`);
      await page.pdf({
        path: file, format: 'A4', printBackground: true, displayHeaderFooter: true,
        headerTemplate: '<span></span>',
        footerTemplate: `<div style="width:100%;font-size:8px;color:#64748B;padding:0 16mm;display:flex;justify-content:space-between;font-family:sans-serif"><span>HROnline · ${esc(r.title)}</span><span>${L.page} <span class="pageNumber"></span>/<span class="totalPages"></span></span></div>`,
        margin: { top: '18mm', bottom: '20mm', left: '16mm', right: '16mm' },
      });
      await page.close();
      n++;
      console.log(`✓ ${path.relative(root, file)} (${Math.round(fs.statSync(file).size / 1024)} KB)`);
    }
  }
} finally {
  await browser.close();
  await server.close();
}
console.log(`${n} PDF(s) written.`);
