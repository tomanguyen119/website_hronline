// Renders 1200×630 Open Graph cards for the HR quizzes (Playwright screenshot → WebP via Python Pillow):
//   public/images/quiz/index-<l>.webp, <quiz>-<l>.webp, <quiz>-<outcome>-<l>.webp   (outcome keys from src/knowledge/quizIndex.json)
// Usage: node scripts/knowledge/render-quiz-og.mjs [--force]
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const out = path.join(root, 'public/images/quiz');
const force = process.argv.includes('--force');
fs.mkdirSync(out, { recursive: true });

const index = JSON.parse(fs.readFileSync(path.join(root, 'src/knowledge/quizIndex.json'), 'utf8'));
const quiz = k => JSON.parse(fs.readFileSync(path.join(root, `src/knowledge/quizzes/${k}.json`), 'utf8'));
const logoSrc = fs.readFileSync(path.join(root, 'src/components/logoPaths.ts'), 'utf8');
const lp = n => logoSrc.match(new RegExp(`export const ${n} = '([^']+)'`))[1];
const logo = `<svg viewBox="14 15 1055 146" height="46"><path fill="#2563EB" d="${lp('hPath')}${lp('rPath')}"/><path fill="#00B3A4" d="${lp('swooshPath')}${lp('onlinePath')}"/></svg>`;
const font = fs.readFileSync(path.join(root, 'src/assets/fonts/inter-vi-wght.woff2')).toString('base64');
const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
const T = {
  vi: { eyebrow: 'Trắc nghiệm nhân sự', result: 'Kết quả', index: 'Trắc nghiệm nhân sự', indexSub: 'Luật lao động · BHXH · Thuế TNCN · C&B · Tuyển dụng · DISC · EQ', cta: 'Làm bài miễn phí tại hronline.vn',
    bands: { 'xuat-sac': 'Xuất sắc', 'vung-vang': 'Vững vàng', 'can-on-them': 'Cần ôn thêm' }, cert: 'Có chứng nhận in được' },
  en: { eyebrow: 'HR quizzes', result: 'Result', index: 'HR quizzes', indexSub: 'Labour law · Social insurance · PIT · C&B · Recruitment · DISC · EQ', cta: 'Take it free at hronline.vn',
    bands: { 'xuat-sac': 'Excellent', 'vung-vang': 'Proficient', 'can-on-them': 'Keep learning' }, cert: 'Printable certificate' },
};
const html = ({ eyebrow, title, big, sub, tag }) => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Inter;font-weight:100 900;src:url(data:font/woff2;base64,${font}) format('woff2')}
*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;font-family:Inter,sans-serif;background:#E8F5FC;position:relative;overflow:hidden}
.card{position:absolute;inset:40px;background:#fff;border:1px solid #DCE7F1;border-radius:28px;padding:56px 64px}
.eb{margin-top:40px;font-size:22px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#007A70}
.t{margin-top:14px;font-size:30px;font-weight:600;color:#45556C;max-width:900px}
.big{margin-top:18px;font-size:${big && big.length > 28 ? 58 : 72}px;line-height:1.08;font-weight:800;color:#2878C8;letter-spacing:-.02em;max-width:1000px}
.sub{margin-top:18px;font-size:26px;color:#0B1F3A;max-width:900px;line-height:1.4}
.tag{position:absolute;right:64px;top:60px;font-size:20px;font-weight:600;color:#007A70;background:#E3F8F3;border:1px solid #93E0D2;border-radius:999px;padding:8px 18px}
.foot{position:absolute;left:64px;bottom:44px;font-size:22px;font-weight:600;color:#1E62A8}
svg.w{position:absolute;left:0;right:0;bottom:0;width:100%;height:150px}
</style></head><body>
<svg class="w" viewBox="0 0 1440 220" preserveAspectRatio="none"><defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#2878C8"/><stop offset="1" stop-color="#00A99D"/></linearGradient></defs>
<path fill="url(#g)" opacity=".08" d="M0 120C180 60 360 40 560 80s400 110 600 80 240-70 280-80v220H0Z"/><path fill="url(#g)" opacity=".12" d="M0 150c200-50 420-70 640-30s380 90 560 70c100-10 180-40 240-60v90H0Z"/><path fill="url(#g)" opacity=".18" d="M0 180c240-40 480-50 720-20s420 50 720 0v60H0Z"/></svg>
<div class="card">${logo}${tag ? `<div class="tag">${esc(tag)}</div>` : ''}<div class="eb">${esc(eyebrow)}</div>${title ? `<div class="t">${esc(title)}</div>` : ''}<div class="big">${esc(big)}</div>${sub ? `<div class="sub">${esc(sub)}</div>` : ''}<div class="foot">${esc(T[cur].cta)}</div></div></body></html>`;
let cur = 'vi';

const jobs = [];
for (const l of ['vi', 'en']) {
  jobs.push([`index-${l}`, l, { eyebrow: T[l].eyebrow, big: T[l].index, sub: T[l].indexSub, tag: T[l].cert }]);
  for (const x of index) {
    const q = quiz(x.key);
    jobs.push([`${x.key}-${l}`, l, { eyebrow: T[l].eyebrow, big: q[l].title, sub: q[l].summary.length > 150 ? q[l].summary.slice(0, q[l].summary.lastIndexOf(' ', 150)) + '…' : q[l].summary, tag: x.kind === 'knowledge' ? T[l].cert : undefined }]);
    for (const o of x.outcomes) {
      const name = x.kind === 'disc' ? q.styles[o.key][l].name : x.kind === 'eq' ? q.dims[o.key][l].name : T[l].bands[o.key];
      const sub = x.kind === 'disc' ? q.styles[o.key][l].short : x.kind === 'eq' ? '' : '';
      jobs.push([`${x.key}-${o.key}-${l}`, l, { eyebrow: `${T[l].eyebrow} · ${T[l].result}`, title: q[l].title, big: name, sub }]);
    }
  }
}
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
const tmp = fs.mkdtempSync(path.join(process.env.TMPDIR || '/tmp', 'quiz-og-'));
let made = 0;
for (const [name, l, d] of jobs) {
  const dest = path.join(out, `${name}.webp`);
  if (!force && fs.existsSync(dest)) continue;
  cur = l;
  await page.setContent(html(d), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const png = path.join(tmp, `${name}.png`);
  await page.screenshot({ path: png });
  execFileSync('python3', ['-I', '-c', 'import sys;from PIL import Image;Image.open(sys.argv[1]).convert("RGB").save(sys.argv[2],"WEBP",quality=82,method=6)', png, dest]);
  made++;
}
await browser.close();
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`quiz OG: ${made} rendered, ${jobs.length - made} kept`);
