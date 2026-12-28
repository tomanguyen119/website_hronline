#!/usr/bin/env node
/**
 * Import real product screenshots for the module pages.
 *
 *   node scripts/import-shots.mjs [--src ../shots] [--quality 82] [--dry]
 *
 * Input:  <src>/manifest.json and <src>/<module>/<feature>/<nn>-<slug>-{desktop|mobile}.png
 * Output: public/images/shots/<module>/<feature>/<nn>-<slug>-{desktop|mobile}.webp
 *         src/content/shots-manifest.ts (typed, regenerated; the gallery shows only status "ready")
 *
 * manifest.json: an array (or { shots: [...] }) of
 *   { module, feature, order, title_vi, title_en, caption_vi?, caption_en?, desktop?, mobile?, status }
 * where desktop / mobile are PNG paths relative to <src> (or just the file name inside <module>/<feature>/).
 *
 * WebP conversion uses `sharp` when it is installed, otherwise headless Chromium (Playwright) as a fallback,
 * so the script needs no new dependency. Desktop images are capped at 1600 px wide, phone images at 780 px.
 */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const arg = (name, def) => { const i = process.argv.indexOf(`--${name}`); return i > 0 ? process.argv[i + 1] : def; };
const src = path.resolve(root, arg('src', '../shots'));
const quality = Number(arg('quality', '82'));
const dry = process.argv.includes('--dry');
const outDir = path.join(root, 'public/images/shots');
const outTs = path.join(root, 'src/content/shots-manifest.ts');
const MAX = { desktop: 1600, mobile: 780 };

const fail = msg => { console.error(`import-shots: ${msg}`); process.exit(1); };
const manifestPath = path.join(src, 'manifest.json');
if (!fs.existsSync(manifestPath)) fail(`no manifest at ${manifestPath} (use --src <dir>)`);
const raw = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const list = Array.isArray(raw) ? raw : raw.shots;
if (!Array.isArray(list)) fail('manifest.json must be an array or { "shots": [...] }');

// Valid module keys, read from the route table so the script never drifts from the site.
const routes = fs.readFileSync(path.join(root, 'src/i18n/routes.ts'), 'utf8');
const keysSrc = routes.match(/export const solutionKeys = \[([\s\S]*?)\] as const/)?.[1] ?? '';
const modules = new Set([...keysSrc.matchAll(/'([^']+)'/g)].map(m => m[1]));

const slug = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '');
const errors = [];
// Module names the capture team uses that live on another module page.
const ALIAS = { onboarding: 'core-hr', offboarding: 'core-hr', leave: 'requests', overtime: 'requests', okr: 'performance', kpi: 'performance', talent: 'performance', projects: 'tasks', letters: 'documents', security: 'nocode', 'insurance': 'insurance-tax', tax: 'insurance-tax' };
// Left off the website on the owner's instructions: any face photo, timesheet screens, and the app home (it shows a Power BI tile).
const EXCLUDE = new Set(['attendance/gps-checkin', 'attendance/summary', 'mobile/attendance', 'mobile/home']);
const READY = new Set(['ready', 'LIVE', 'SETUP', 'live', 'setup']);
const entries = list.filter(e => !EXCLUDE.has(`${e.module}/${e.feature}`)).map((e0, i) => {
  const e = { ...e0, module: ALIAS[e0.module] ?? e0.module };
  // Map screens carry OpenStreetMap tiles: the licence asks for attribution next to the image.
  if (/gps/.test(e.feature) && !/OpenStreetMap/.test(e.caption_vi ?? '')) {
    e.caption_vi = `${e.caption_vi ?? ''} Vị trí trên bản đồ là vị trí mẫu. Bản đồ © OpenStreetMap contributors.`.trim();
    e.caption_en = `${e.caption_en ?? ''} The map location is a sample. Map © OpenStreetMap contributors.`.trim();
  }
  const where = `entry ${i + 1} (${e.module}/${e.feature} #${e.order})`;
  if (!modules.has(e.module)) errors.push(`${where}: unknown module "${e.module}"`);
  for (const f of ['feature', 'title_vi', 'title_en']) if (!e[f]) errors.push(`${where}: missing ${f}`);
  if (!e.desktop && !e.mobile) errors.push(`${where}: needs desktop and/or mobile`);
  if (!Number.isFinite(Number(e.order))) errors.push(`${where}: order must be a number`);
  const file = rel => {
    if (!rel) return undefined;
    const cands = [path.join(src, rel), path.join(src, e.module, e.feature, rel)];
    const hit = cands.find(p => fs.existsSync(p));
    if (!hit) errors.push(`${where}: file not found: ${rel}`);
    return hit;
  };
  return { ...e, feature: slug(e.feature), order: Number(e.order), status: READY.has(e.status) ? 'ready' : 'draft', desktopFile: file(e.desktop), mobileFile: file(e.mobile) };
});
if (errors.length) fail(`\n  ${errors.join('\n  ')}`);

// Sort: module, then feature in order of first appearance, then `order`.
const firstSeen = new Map();
entries.forEach((e, i) => { const k = `${e.module}/${e.feature}`; if (!firstSeen.has(k)) firstSeen.set(k, i); });
entries.sort((a, b) => a.module.localeCompare(b.module) || firstSeen.get(`${a.module}/${a.feature}`) - firstSeen.get(`${b.module}/${b.feature}`) || a.order - b.order);

/* ── Converters ─────────────────────────────────────────────────────────── */
async function sharpConverter() {
  try {
    const { default: sharp } = await import('sharp');
    return {
      name: 'sharp',
      async convert(input, output, max) {
        const info = await sharp(input).resize({ width: max, withoutEnlargement: true }).webp({ quality }).toFile(output);
        return [info.width, info.height];
      },
      async close() {},
    };
  } catch { return null; }
}
async function chromiumConverter() {
  const require = createRequire(import.meta.url);
  let pw;
  for (const id of ['playwright', 'playwright-core', '/opt/node-tools/node_modules/playwright']) { try { pw = require(id); break; } catch { /* next */ } }
  if (!pw) return null;
  const browser = await pw.chromium.launch();
  const page = await browser.newPage();
  return {
    name: 'chromium',
    async convert(input, output, max) {
      const data = `data:image/png;base64,${fs.readFileSync(input).toString('base64')}`;
      const res = await page.evaluate(async ({ data, max, q }) => {
        const img = new Image(); img.src = data; await img.decode();
        const w = Math.min(img.naturalWidth, max), h = Math.round(img.naturalHeight * (w / img.naturalWidth));
        const c = document.createElement('canvas'); c.width = w; c.height = h;
        const ctx = c.getContext('2d'); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(img, 0, 0, w, h);
        return { url: c.toDataURL('image/webp', q), w, h };
      }, { data, max, q: quality / 100 });
      if (!res.url.startsWith('data:image/webp')) throw new Error('this Chromium cannot encode WebP');
      fs.writeFileSync(output, Buffer.from(res.url.split(',')[1], 'base64'));
      return [res.w, res.h];
    },
    async close() { await browser.close(); },
  };
}

const conv = dry ? null : (await sharpConverter()) ?? (await chromiumConverter());
if (!dry && !conv) fail('needs sharp (npm i -D sharp) or Playwright with Chromium');
if (conv) console.log(`import-shots: converting with ${conv.name}`);

const out = [];
for (const e of entries) {
  const o = { module: e.module, feature: e.feature, order: e.order, title_vi: e.title_vi, title_en: e.title_en };
  if (e.caption_vi) o.caption_vi = e.caption_vi;
  if (e.caption_en) o.caption_en = e.caption_en;
  for (const d of ['desktop', 'mobile']) {
    const input = e[`${d}File`];
    if (!input) continue;
    const name = path.basename(input).replace(/\.png$/i, '') + '.webp';
    const target = path.join(outDir, e.module, e.feature, name);
    o[d] = `/images/shots/${e.module}/${e.feature}/${name}`;
    if (conv) {
      fs.mkdirSync(path.dirname(target), { recursive: true });
      o[`${d}Size`] = await conv.convert(input, target, MAX[d]);
    }
  }
  o.status = e.status;
  out.push(o);
}
await conv?.close();

const header = fs.readFileSync(outTs, 'utf8').split('export const shotsManifest')[0];
const tail = `\n/** Ready screenshots of one module, in manifest order (the import script sorts by feature, then \`order\`). */
export const shotsFor = (k: SolutionKey): ShotEntry[] =>
  shotsManifest.filter(s => s.module === k && s.status === 'ready' && (s.desktop || s.mobile));
`;
const body = `export const shotsManifest: ShotEntry[] = ${JSON.stringify(out, null, 2).replace(/"(\w+)":/g, '$1:')};\n`;
if (dry) console.log(body);
else fs.writeFileSync(outTs, header + body + tail);
const ready = out.filter(o => o.status === 'ready').length;
console.log(`import-shots: ${out.length} entries (${ready} ready) across ${new Set(out.map(o => o.module)).size} modules${dry ? ' [dry run]' : ''}`);
