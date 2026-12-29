// Shared helpers for the quiz sources. Every item is written with the CORRECT option first; the build script
// shuffles (or sorts numeric options) deterministically, so the answer position varies.
// Item tuple: [ref, viQuestion, viOptions[4], viExplain, enQuestion, enOptions[4], enExplain]

/** Short codes of the sources (docs/LEGAL_FACTS_2026-12.md). "HR" = professional practice, not a legal rule. */
export const sources = {
  BLLD: ['Bộ luật Lao động 2019 (45/2019/QH14)', 'Labour Code 2019 (45/2019/QH14)'],
  BHXH: ['Luật Bảo hiểm xã hội 2024 (41/2024/QH15)', 'Law on Social Insurance 2024 (41/2024/QH15)'],
  BHYT: ['Luật Bảo hiểm y tế', 'Law on Health Insurance'],
  VL: ['Luật Việc làm 2025 (74/2025/QH15)', 'Law on Employment 2025 (74/2025/QH15)'],
  CD: ['Luật Công đoàn 2024 (50/2024/QH15)', 'Law on Trade Unions 2024 (50/2024/QH15)'],
  QD61: ['Quyết định 61/QĐ-TLĐ ngày 29/07/2025', 'Decision 61/QĐ-TLĐ of 29 July 2025'],
  TNCN: ['Luật Thuế thu nhập cá nhân 2025 (109/2025/QH15)', 'Personal Income Tax Law 2025 (109/2025/QH15)'],
  NQ110: ['Nghị quyết 110/2025/UBTVQH15', 'Resolution 110/2025/UBTVQH15'],
  ND145: ['Nghị định 145/2020/NĐ-CP', 'Decree 145/2020/ND-CP'],
  ND293: ['Nghị định 293/2025/NĐ-CP', 'Decree 293/2025/ND-CP'],
  ND399: ['Nghị định 399/2026/NĐ-CP', 'Decree 399/2026/ND-CP'],
  ND161: ['Nghị định 161/2026/NĐ-CP', 'Decree 161/2026/ND-CP'],
  ND158: ['Nghị định 158/2025/NĐ-CP', 'Decree 158/2025/ND-CP'],
  ND58: ['Nghị định 58/2020/NĐ-CP', 'Decree 58/2020/ND-CP'],
  ND253: ['Nghị định 253/2026/NĐ-CP', 'Decree 253/2026/ND-CP'],
  ND38: ['Nghị định 38/2022/NĐ-CP', 'Decree 38/2022/ND-CP'],
  ND135: ['Nghị định 135/2020/NĐ-CP', 'Decree 135/2020/ND-CP'],
  ND337: ['Nghị định 337/2025/NĐ-CP', 'Decree 337/2025/ND-CP'],
  ND393: ['Nghị định 393/2026/NĐ-CP', 'Decree 393/2026/ND-CP'],
  ND12: ['Nghị định 12/2022/NĐ-CP', 'Decree 12/2022/ND-CP'],
  TT89: ['Thông tư 89/2026/TT-BTC', 'Circular 89/2026/TT-BTC'],
  QLT: ['Luật Quản lý thuế (quy định về thời hạn nộp hồ sơ quyết toán)', 'Law on Tax Administration (filing deadline rules)'],
  PDP: ['Luật Bảo vệ dữ liệu cá nhân 2025 (91/2025/QH15)', 'Personal Data Protection Law 2025 (91/2025/QH15)'],
  GDDT: ['Luật Giao dịch điện tử 2023 (20/2023/QH15)', 'Law on Electronic Transactions 2023 (20/2023/QH15)'],
  HR: ['Thông lệ nghề nhân sự (không phải quy định pháp luật)', 'HR practice (not a legal requirement)'],
};

/** "BLLD 98.1; ND145 57" → readable VI / EN references. A bare code cites the document only. */
export function refText(code) {
  const parts = code.split(';').map(s => s.trim()).filter(Boolean);
  const one = (p, l) => {
    const [src, art] = p.split(/\s+/);
    const s = sources[src];
    if (!s) throw new Error(`unknown source ${src}`);
    if (!art) return s[l];
    const [a, k] = art.split('.');
    const range = a.replace('-', '–');
    if (l === 0) return `${s[0]}, Điều ${range}${k ? ` khoản ${k}` : ''}`;
    return `${s[1]}, Article ${range}${k ? `(${k})` : ''}`;
  };
  return [parts.map(p => one(p, 0)).join('; '), parts.map(p => one(p, 1)).join('; ')];
}

const vi = n => Math.round(n).toLocaleString('vi-VN');
const en = n => Math.round(n).toLocaleString('en-US');
/** Money as [vi, en]. */
export const money = n => [`${vi(n)} đ`, `VND ${en(n)}`];
export const mv = n => money(n)[0];
export const me = n => money(n)[1];
export const num = { vi, en };

/** Monthly PIT on taxable income (5 brackets, Luật 109/2025). */
export function pit(ti) {
  if (ti <= 0) return 0;
  if (ti <= 10e6) return ti * 0.05;
  if (ti <= 30e6) return ti * 0.10 - 0.5e6;
  if (ti <= 60e6) return ti * 0.20 - 3.5e6;
  if (ti <= 100e6) return ti * 0.30 - 9.5e6;
  return ti * 0.35 - 14.5e6;
}
export const bracketRate = ti => (ti <= 10e6 ? 5 : ti <= 30e6 ? 10 : ti <= 60e6 ? 20 : ti <= 100e6 ? 30 : 35);
export const PERSONAL = 15.5e6, DEPENDANT = 6.2e6;

/** Distinct options (correct first); throws if a distractor equals the answer or another option. */
export function opts4(list) {
  const s = new Set(list);
  if (s.size !== 4 || list.length !== 4) throw new Error(`options not 4 distinct: ${list.join(' | ')}`);
  return list;
}
/** Builds a numeric money item: correct first, three distractor amounts. */
export function moneyItem(ref, qvi, qen, correct, wrong, exvi, exen) {
  const all = [correct, ...wrong].map(Math.round);
  if (new Set(all).size !== 4) throw new Error(`numeric options collide: ${qen} ${all}`);
  return [ref, qvi, all.map(mv), exvi, qen, all.map(me), exen];
}
