// Builds the quiz data from scripts/knowledge/quiz-src/*.mjs:
//  - web/src/knowledge/quizzes/<key>.json   practice questions (scored in the browser) + DISC + EQ
//  - api/src/HrOnlineWeb.Api/Certify/bank/<key>.json   certification banks (graded on the server, never shipped to the browser)
// Checks: ≥15 practice and ≥40 bank questions per exam, 4 distinct options, no practice/bank overlap, no "chứng chỉ".
// Run: node scripts/knowledge/build-quizzes.mjs
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { refText } from './quiz-src/common.mjs';
import { disc, eq } from './quiz-src/personality.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const web = path.resolve(here, '../..');
const outWeb = path.join(web, 'src/knowledge/quizzes');
const outApi = path.resolve(web, '../api/src/HrOnlineWeb.Api/Certify/bank');
fs.mkdirSync(outApi, { recursive: true });
const UPDATED = '2026-12-27';
const exams = ['labour-law', 'insurance', 'pit', 'cb', 'recruitment'];

const seedOf = s => crypto.createHash('sha256').update(s).digest().readUInt32LE(0);
const lead = s => { const m = /^[^\d]*?([\d][\d.,]*)/.exec(s); if (!m || /^[A-Za-zÀ-ỹ"“]{3,}/.test(s.trim()) && !/^(VND|Khoảng|About)\b/.test(s.trim())) return null; return Number(m[1].replace(/[.,](?=\d{3}\b)/g, '').replace(',', '.')); };
/** Order: ascending when every option is a number/amount, otherwise a deterministic shuffle. Returns [order, answerIndex]. */
function arrange(id, vi, en) {
  const idx = [0, 1, 2, 3];
  const nv = vi.map(lead), ne = en.map(lead);
  let order;
  if (nv.every(n => n !== null && !Number.isNaN(n)) && ne.every(n => n !== null && !Number.isNaN(n))) order = idx.sort((a, b) => nv[a] - nv[b]);
  else order = idx.map(i => [seedOf(`${id}:${i}`), i]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  return [order, order.indexOf(0)];
}
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, ' ').trim();

function build(item, id) {
  if (item.length !== 7) throw new Error(`${id}: expected 7 fields, got ${item.length}`);
  const [ref, q, o, ex, qe, oe, exe] = item;
  for (const [l, opts] of [['vi', o], ['en', oe]]) if (opts.length !== 4 || new Set(opts).size !== 4) throw new Error(`${id} ${l}: need 4 distinct options`);
  const [order, answer] = arrange(id, o, oe);
  const [rv, re] = refText(ref);
  return { id, answer, vi: { q, options: order.map(i => o[i]), explain: ex, ref: rv }, en: { q: qe, options: order.map(i => oe[i]), explain: exe, ref: re } };
}

const allPractice = [], allBank = [];
const index = [];
const bands = [{ key: 'xuat-sac', vi: 'xuat-sac', en: 'excellent' }, { key: 'vung-vang', vi: 'vung-vang', en: 'proficient' }, { key: 'can-on-them', vi: 'can-on-them', en: 'keep-learning' }];
const problems = [];
for (const key of exams) {
  const { meta, practice, bank } = await import(`./quiz-src/${key}.mjs`);
  const p = practice.map((it, i) => build(it, `${meta.prefix}-p${String(i + 1).padStart(2, '0')}`));
  const b = bank.map((it, i) => build(it, `${meta.prefix}-b${String(i + 1).padStart(2, '0')}`));
  if (p.length < 15) problems.push(`${key}: only ${p.length} practice questions`);
  if (b.length < 40) problems.push(`${key}: only ${b.length} bank questions`);
  allPractice.push(...p.map(x => ({ key, x }))); allBank.push(...b.map(x => ({ key, x })));
  const practiceJson = { key, kind: 'knowledge', order: meta.order, updated: UPDATED, vi: meta.vi, en: meta.en, questions: p };
  fs.writeFileSync(path.join(outWeb, `${key}.json`), JSON.stringify(practiceJson, null, 1) + '\n');
  index.push({ key, kind: 'knowledge', order: meta.order, count: p.length, vi: { slug: meta.vi.slug, title: meta.vi.title }, en: { slug: meta.en.slug, title: meta.en.title }, outcomes: bands });
  const body = JSON.stringify(b);
  const version = `${UPDATED}.${crypto.createHash('sha256').update(body).digest('hex').slice(0, 8)}`;
  const bankJson = { key, version, title: { vi: meta.vi.title, en: meta.en.title }, passPercent: 80, questionsPerAttempt: 20, minutes: 30, questions: b };
  fs.writeFileSync(path.join(outApi, `${key}.json`), JSON.stringify(bankJson, null, 1) + '\n');
  console.log(`${key}: ${p.length} practice, ${b.length} bank (v${version})`);
}
// No overlap: a bank question must not repeat any practice question stem (any exam, either language).
const stems = new Map();
for (const { key, x } of allPractice) for (const l of ['vi', 'en']) stems.set(norm(x[l].q), `${key}/${x.id}`);
for (const { key, x } of allBank) for (const l of ['vi', 'en']) { const s = stems.get(norm(x[l].q)); if (s) problems.push(`overlap: ${key}/${x.id} repeats ${s}`); }
const seen = new Set();
for (const { x } of [...allPractice, ...allBank]) for (const l of ['vi', 'en']) { const s = norm(x[l].q); if (seen.has(s + l)) problems.push(`duplicate stem ${x.id}`); seen.add(s + l); }
const text = JSON.stringify([allPractice, allBank, disc, eq]);
if (/chứng chỉ/i.test(text)) problems.push('the word "chứng chỉ" appears in quiz content');

// DISC + EQ (scored in the browser).
if (disc.items.length < 20) problems.push('disc: too few items');
fs.writeFileSync(path.join(outWeb, 'disc.json'), JSON.stringify({ key: 'disc', kind: 'disc', order: disc.order, updated: UPDATED, vi: disc.vi, en: disc.en, styles: disc.styles,
  items: disc.items.map(([v, e, o], i) => ({ id: `disc-${String(i + 1).padStart(2, '0')}`, vi: v, en: e, options: (['D', 'I', 'S', 'C'].map(k => ({ k, vi: o[k][0], en: o[k][1] })))
    .map((x, j, arr) => arr[(j + i) % 4]) })) }, null, 1) + '\n');
const dims = Object.keys(eq.dims);
for (const d of dims) if (eq.items.filter(x => x[0] === d).length !== 5) problems.push(`eq: dimension ${d} needs 5 items`);
fs.writeFileSync(path.join(outWeb, 'eq.json'), JSON.stringify({ key: 'eq', kind: 'eq', order: eq.order, updated: UPDATED, vi: eq.vi, en: eq.en, scale: eq.scale, dims: eq.dims,
  items: eq.items.map(([d, r, v, e], i) => ({ id: `eq-${String(i + 1).padStart(2, '0')}`, dim: d, reverse: !!r, vi: v, en: e })) }, null, 1) + '\n');

index.push({ key: 'disc', kind: 'disc', order: disc.order, count: disc.items.length, vi: { slug: disc.vi.slug, title: disc.vi.title }, en: { slug: disc.en.slug, title: disc.en.title },
  outcomes: Object.entries(disc.styles).map(([k, x]) => ({ key: k, vi: x.vi.slug, en: x.en.slug })) });
index.push({ key: 'eq', kind: 'eq', order: eq.order, count: eq.items.length, vi: { slug: eq.vi.slug, title: eq.vi.title }, en: { slug: eq.en.slug, title: eq.en.title },
  outcomes: Object.entries(eq.dims).map(([k, x]) => ({ key: k, vi: x.vi.slug, en: x.en.slug })) });
// Small index for the router (main bundle): keys, slugs and outcome slugs only.
fs.writeFileSync(path.join(web, 'src/knowledge/quizIndex.json'), JSON.stringify(index) + '\n');
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log('quizzes OK');
