// Cover compositions: one scene per article, chosen by category (+ keywords in the key), varied by a seed from the key.
import * as A from './art.mjs';

const { C } = A;
const W = 1600, H = 900;

/** Deterministic PRNG (mulberry32) seeded by a string hash. */
export function rng(str) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
  let a = h >>> 0;
  return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

// Scene = (P, S) => [[svg, x, y, scale, rotation?], ...]; P/S are the main and second brand tones.
const scenes = {
  payslip: (P, S) => [[A.coins(3), 560, 590, 1.05], [A.coinFace(), 548, 360, 0.95], [A.payslip(P), 800, 450, 0.96], [A.calculator(S), 1050, 560, 0.95], [A.pill(180, C.teal), 1080, 290], [A.pill(150, P), 1020, 760]],
  payChart: (P, S) => [[A.barChart(P), 760, 400, 1.15], [A.coins(4), 1060, 600, 1], [A.coinFace(), 540, 590, 0.9], [A.pill(170, S, true), 1000, 230], [A.pill(150, C.teal), 600, 250]],
  gift: (P, S) => [[A.gift(P), 800, 470, 1.05], [A.coinFace(), 560, 560, 0.9], [A.heartBadge(), 1040, 320, 1.2], [A.coins(2), 1060, 640, 0.85], [A.pill(170, S), 580, 300]],
  clockCal: (P, S) => [[A.calendar(S), 990, 470, 0.95], [A.clock(P), 690, 430, 1.02], [A.badgeCheck(C.teal, 30), 860, 650], [A.pill(170, C.teal), 620, 680], [A.plant(), 1220, 690, 0.9]],
  phoneGps: (P, S) => [[A.mapCard(), 960, 480, 1.05], [A.pin(S), 990, 410, 1], [A.phone(C.navy, 'finger'), 700, 450, 0.95], [A.pill(180, C.teal), 1040, 690], [A.pill(140, P, true), 600, 230]],
  finger: (P, S) => [[A.fingerprintPad(C.navy), 760, 450, 1.05], [A.clock(P), 1040, 360, 0.6], [A.calendar(S), 1050, 600, 0.55], [A.pill(170, C.teal), 560, 640]],
  scalesBook: (P, S) => [[A.lawBook(P), 640, 470, 0.95], [A.scales(C.accent), 980, 450, 0.95], [A.pill(170, S), 1010, 720], [A.pill(130, P, true), 960, 220]],
  contract: (P, S) => [[A.contract(P), 790, 450, 0.98], [A.pen(), 1010, 560, 0.85, 32], [A.badgeCheck(S, 34), 600, 300], [A.pill(170, C.teal), 1060, 300], [A.pill(150, P), 580, 680]],
  clipShield: (P, S) => [[A.clipboard(P), 700, 470, 0.95], [A.shield(S, 'check'), 990, 420, 0.8], [A.scales(C.accent), 1040, 680, 0.42], [A.pill(160, C.teal), 520, 300]],
  cvSearch: (P, S) => [[A.cv(S), 640, 490, 0.8, -8], [A.cv(P), 800, 460, 0.95], [A.magnifier(C.navy), 920, 420, 0.9], [A.badgeCheck(C.teal, 32), 980, 260], [A.pill(190, C.teal, true), 820, 730], [A.pill(130, P), 1110, 600]],
  interview: (P, S) => [[A.monitor(C.navy, 'rows'), 780, 470, 0.95], [A.chat(C.teal, 240), 1070, 280, 0.9], [A.chat(P, 180), 520, 300, 0.8], [A.badgeCheck(S, 30), 1060, 650], [A.pill(160, C.teal), 560, 700]],
  screenCap: (P, S) => [[A.monitor(C.navy, 'play'), 780, 470, 1], [A.gradCap(), 1040, 260, 0.8], [A.openBook(S), 520, 660, 0.45], [A.pill(170, C.teal), 1080, 680]],
  book: (P, S) => [[A.openBook(P), 790, 500, 1.05], [A.gradCap(), 800, 250, 0.72], [A.star(), 1060, 360, 0.9], [A.pill(170, S), 1060, 700], [A.pill(130, C.teal, true), 520, 330]],
  stairs: (P, S) => [[A.stairs(P), 820, 520, 1.05], [A.trophy(), 560, 370, 0.8], [A.pill(170, S), 1100, 700], [A.badgeCheck(C.teal, 30), 1000, 240]],
  target: (P, S) => [[A.target(P), 720, 480, 0.95], [A.barChart(S), 1060, 540, 0.85], [A.pill(160, C.teal), 1060, 300], [A.pill(140, P, true), 540, 700]],
  dash: (P, S) => [[A.monitor(C.navy, 'dash'), 780, 440, 1], [A.gauge(S), 1100, 620, 0.7], [A.trophy(), 500, 600, 0.65], [A.pill(170, C.teal), 1060, 230]],
  trophy: (P, S) => [[A.lineChart(S), 980, 450, 1], [A.trophy(), 640, 470, 1.35], [A.star(), 480, 300, 0.6], [A.pill(170, C.teal), 1000, 690]],
  taxForm: (P, S) => [[A.coins(2), 540, 640, 0.85], [A.taxForm(P), 770, 450, 1], [A.percent(C.teal), 1020, 340, 0.85], [A.calculator(S), 1040, 610, 0.75], [A.pill(160, P), 560, 280]],
  percentDonut: (P, S) => [[A.donut(P), 700, 470, 1.15], [A.taxForm(S), 1010, 470, 0.8], [A.percent(C.teal), 520, 300, 0.55], [A.pill(160, C.teal), 1020, 760]],
  shieldHeart: (P, S) => [[A.shield(P, 'heart'), 790, 450, 1], [A.medCard(), 1070, 600, 0.8], [A.coinFace(), 560, 580, 0.95], [A.pill(160, C.teal), 1060, 300], [A.pill(130, S, true), 560, 300]],
  jar: (P, S) => [[A.jar(), 720, 490, 1.1], [A.shield(S, 'check'), 1000, 420, 0.7], [A.medCard(), 1020, 670, 0.55], [A.pill(160, C.teal), 540, 280]],
  cloud: (P, S) => [[A.cloudLock(P), 790, 270, 0.75], [A.laptop(C.navy), 730, 580, 0.85], [A.phone(C.navy, 'profile'), 1060, 590, 0.55], [A.pill(160, C.teal), 1080, 260], [A.pill(140, S), 480, 400]],
  folderFlow: (P, S) => [[A.contract(S), 560, 470, 0.55, -6], [A.folder(P), 950, 480, 0.95], [A.gear(C.teal), 1110, 270, 0.85], [A.gear(S), 1180, 360, 0.45], [A.pill(170, C.teal, true), 920, 720]],
  esign: (P, S) => [[A.contract(P), 760, 450, 0.95], [A.phone(C.navy, 'list'), 1040, 520, 0.6], [A.pen(), 900, 560, 0.7, 30], [A.pill(160, C.teal), 520, 330]],
  chip: (P, S) => [[A.aiChip(P), 780, 450, 1.05], [A.chat(C.teal, 240), 1080, 300, 0.85], [A.chat(S, 190), 520, 620, 0.8], [A.pill(160, C.teal), 1060, 680]],
  network: (P, S, z) => [[A.network(P, z), 800, 450, 1.1], [A.sparkle(2.2, C.accent), 1180, 250], [A.pill(160, C.teal), 1150, 700], [A.pill(130, S, true), 460, 250]],
  horizon: (P, S, z) => [[A.horizon(P, z), 800, 460, 1], [A.star(C.gold), 1100, 220, 0.5], [A.pill(170, C.teal), 1110, 700], [A.badgeCheck(S, 30), 500, 260]],
  org: (P, S) => [[A.orgChart(P), 820, 470, 1.05], [A.pill(160, C.teal), 1150, 300], [A.sparkle(1.6, S), 480, 260]],
  clipPhone: (P, S) => [[A.clipboard(P), 700, 470, 0.95], [A.phone(C.navy, 'profile'), 990, 490, 0.72], [A.badgeCheck(C.teal, 32), 880, 250], [A.pill(160, S), 1110, 720]],
  culture: (P, S) => [[A.chat(P, 300), 720, 360, 1.05], [A.chat(C.teal, 240), 960, 560, 1], [A.heartBadge(), 1110, 330, 1.3], ...[[560, 600, C.blue], [640, 680, C.teal], [500, 470, C.accent]].map(([x, y, t]) => [`<g filter="url(#shs)">${A.avatar(40, t, C.white)}</g>`, x, y]), [A.pill(150, S), 1100, 740]],
};

const byCategory = {
  payroll: ['payslip', 'payChart', 'payslip'], attendance: ['clockCal', 'phoneGps', 'finger'], 'labor-law': ['scalesBook', 'contract', 'clipShield'],
  recruitment: ['cvSearch', 'interview', 'cvSearch'], training: ['screenCap', 'book', 'stairs'], performance: ['target', 'dash', 'trophy'],
  pit: ['taxForm', 'percentDonut'], 'social-insurance': ['shieldHeart', 'jar'], digital: ['cloud', 'folderFlow', 'esign'], ai: ['chip', 'network'],
  future: ['network', 'horizon'], hr: ['org', 'clipPhone', 'culture'],
};
// A key keyword picks the closest motif (first match wins); otherwise a seeded pick from the category list.
const keyword = [
  [/benefit|recognition|bonus|thirteenth|commission/, 'gift'], [/scale|structure|3p|survey|competitiveness|increase|equity|transparen/, 'payChart'],
  [/gps|remote|field|mobile/, 'phoneGps'], [/fingerprint|face|time-clock/, 'finger'], [/leave|holiday|shift|overtime|hours|lateness|timesheet|trip/, 'clockCal'],
  [/contract|probation|termination|dismissal|offboarding|outsourcing|severance|work-permit|bond/, 'contract'], [/rules|discipline|compliance|safety|handbook|agreement|mistakes/, 'clipShield'],
  [/interview|offer|rejection|scorecard/, 'interview'], [/elearning|training-management|orientation/, 'screenCap'], [/development|succession|idp|kirkpatrick/, 'stairs'],
  [/okr|kpi|scorecard-hr/, 'target'], [/review|evaluation|360|nine-box|metrics|analytics/, 'dash'],
  [/signature|electronic-contract|e-contract|payslip|electronic/, 'esign'], [/software|saas|pricing|choosing|features|excel|ats/, 'cloud'], [/workflow|automation|approval|no-code/, 'folderFlow'],
  [/org-chart|multi-branch|hrbp|role|manager|management-vs/, 'org'], [/file|records|onboarding|checklist|asset|data/, 'clipPhone'], [/culture|engagement|communication|satisfaction|gen-z|burnout|maslow|turnover/, 'culture'],
  [/finalization|rates|withholding|exempt/, 'taxForm'], [/pension|maternity|sickness|unemployment|accident/, 'shieldHeart'],
];
const sceneFor = (key, category, r) => {
  const list = byCategory[category] ?? byCategory.hr;
  const hit = keyword.find(([re, s]) => re.test(key) && (list.includes(s) || ['hr', 'digital', 'payroll'].includes(category)));
  const pick = list[Math.floor(r() * list.length)];
  // a keyword match wins most of the time; sometimes the category's other motif, so neighbouring topics differ
  return hit && r() < 0.65 ? hit[1] : pick;
};

/** Full 1600×900 cover SVG for one article (deterministic). */
export function coverSvg(key, category) {
  A.resetIds();
  const r = rng(key);
  const swap = r() < 0.45;
  const P = swap ? C.teal : C.blue, S = swap ? C.blue : C.teal;
  const name = sceneFor(key, category, r);
  const mirror = r() < 0.5;
  const dx = (r() - 0.5) * 60, dy = (r() - 0.5) * 24, k = 1.14 + r() * 0.08;
  const list = scenes[name](P, S, Math.floor(r() * 1000));
  // One extra accessory in a free corner (seeded), so articles sharing a motif still differ.
  const pool = [A.coinFace(), A.badgeCheck(C.teal, 30), A.heartBadge(), A.star(C.gold), A.gear(S), A.plant(), A.chat(S, 160), A.pill(150, P, true), A.sparkle(2, C.accent)];
  const slots = [[470, 240], [1150, 230], [1190, 700], [430, 690], [1240, 450], [360, 460]].filter(([x, y]) => list.every(([, ix, iy]) => Math.hypot(ix - x, iy - y) > 170));
  if (slots.length) { const [x, y] = slots[Math.floor(r() * slots.length)]; list.push([pool[Math.floor(r() * pool.length)], x, y, 0.75 + r() * 0.3]); }
  const items = list.map(([svg, x, y, s = 1, rot = 0]) => {
    const jx = (r() - 0.5) * 40, jy = (r() - 0.5) * 30, js = 0.95 + r() * 0.1;
    const X = (mirror ? W - x : x) - 800 + jx, Y = y - 450 + jy;
    return A.place(800 + dx + X * k, 450 + dy + Y * k, s * k * js, svg, mirror ? -rot : rot);
  }).join('');
  const bx = 800 + dx + (r() - 0.5) * 80, by = 450 + (r() - 0.5) * 40;
  const tint = r() < 0.5 ? C.sky : C.mint;
  const ph = r() * 240;
  const sparkles = Array.from({ length: 3 }, (_, i) => {
    const x = [380, 1240, 1300][i] + (r() - 0.5) * 80, y = [200, 170, 520][i] + (r() - 0.5) * 80;
    return A.place(mirror ? W - x : x, y, 0.7 + r() * 0.5, A.sparkle(1, i === 1 ? C.blue : C.accent));
  }).join('') + Array.from({ length: 4 }, () => A.place(260 + r() * 1080, 120 + r() * 660, 1, A.dot(5 + r() * 5, r() < 0.5 ? C.accent : C.blueSoft, 0.7))).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<defs>
  <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F7FBFE"/><stop offset="1" stop-color="${tint}"/></linearGradient>
  <linearGradient id="wv1" x1="0" x2="1"><stop offset="0" stop-color="${C.teal}" stop-opacity=".22"/><stop offset="1" stop-color="${C.blue}" stop-opacity=".16"/></linearGradient>
  <linearGradient id="wv2" x1="0" x2="1"><stop offset="0" stop-color="${C.accent}" stop-opacity=".16"/><stop offset="1" stop-color="${C.teal}" stop-opacity=".28"/></linearGradient>
  <radialGradient id="blob"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".7" stop-color="#FFFFFF" stop-opacity=".9"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient>
  <filter id="sh" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="16" stdDeviation="20" flood-color="${C.navy}" flood-opacity=".13"/></filter>
  <filter id="shs" x="-40%" y="-40%" width="180%" height="190%"><feDropShadow dx="0" dy="6" stdDeviation="8" flood-color="${C.navy}" flood-opacity=".12"/></filter>
</defs>
<rect width="${W}" height="${H}" fill="url(#bg)"/>
<circle cx="${bx}" cy="${by}" r="470" fill="url(#blob)"/>
<circle cx="${bx}" cy="${by}" r="${330 + r() * 30}" fill="#FFFFFF" fill-opacity=".72" stroke="#FFFFFF" stroke-width="2"/>
<circle cx="${mirror ? 260 : 1340}" cy="${mirror ? 180 : 160}" r="${150 + r() * 60}" fill="${C.white}" opacity=".55"/>
<path d="M${-40 + ph / 4} 0 C 300 120 520 40 760 -10" fill="none" stroke="${C.blue}" stroke-opacity=".08" stroke-width="3"/>
<path d="M0 ${760 - ph / 6} C ${260 + ph} ${700 - ph / 5}, ${620 + ph / 2} 860, 1000 790 S 1460 ${700 + ph / 8} 1600 ${740 - ph / 10} V900 H0Z" fill="url(#wv1)"/>
<path d="M0 ${830 - ph / 10} C 340 ${780 + ph / 6}, 700 900, 1060 850 S 1450 ${790 - ph / 12} 1600 820 V900 H0Z" fill="url(#wv2)"/>
<path d="M0 ${700 - ph / 5} C 400 ${640 + ph / 4}, 900 800, 1600 ${640 + ph / 6}" fill="none" stroke="${C.white}" stroke-opacity=".9" stroke-width="3"/>
${sparkles}
${items}
</svg>`;
}
