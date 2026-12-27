// Flat HR illustrations for article covers (pure SVG strings, no people's faces, no title text).
// Every primitive is drawn centred on (0,0); place() positions and scales it. Used by scripts/render-covers.mjs.

export const C = {
  blue: '#2878C8', teal: '#00A99D', accent: '#14BBA6', sky: '#E8F5FC', mint: '#E3F8F3', navy: '#0B2545',
  blueDark: '#1F5FA3', blueSoft: '#9CC6EE', tealSoft: '#8FDCD3', line: '#DCE9F4', lineSoft: '#EDF4FA', white: '#FFFFFF',
  gold: '#F2BE4E', goldDark: '#D9962B', goldDeep: '#B9771A', coral: '#F5B7AE',
};

let uid = 0;
const id = p => `${p}${++uid}`;
export const resetIds = () => { uid = 0; };

export const place = (x, y, s, svg, rot = 0) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot}) scale(${s.toFixed(3)})">${svg}</g>`;
const bar = (x, y, w, h, fill, r = h / 2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const card = (w, h, { r = 22, fill = C.white, stroke = C.line, shadow = true } = {}) =>
  `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"${shadow ? ' filter="url(#sh)"' : ''}/>`;
/** Rounded-top header band for a card of width w whose top edge is at y0. */
const head = (w, y0, h, fill, r = 22) =>
  `<path d="M${-w / 2} ${y0 + r} a${r} ${r} 0 0 1 ${r} ${-r} h${w - 2 * r} a${r} ${r} 0 0 1 ${r} ${r} v${h - r} h${-w} z" fill="${fill}"/>`;
const check = (x, y, s = 1, color = C.white, sw = 5) => `<path d="M${x - 9 * s} ${y} l${6 * s} ${6 * s} l${12 * s} ${-13 * s}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`;
/** Faceless avatar: a head circle and shoulders, inside a round badge. */
export const avatar = (r = 30, tone = C.blue, bg = C.mint) => {
  const k = id('av');
  return `<clipPath id="${k}"><circle r="${r}"/></clipPath><circle r="${r}" fill="${bg}"/><g clip-path="url(#${k})"><circle cy="${-r * 0.2}" r="${r * 0.36}" fill="${tone}"/><ellipse cy="${r * 0.86}" rx="${r * 0.7}" ry="${r * 0.55}" fill="${tone}"/></g>`;
};
export const sparkle = (s = 1, fill = C.accent) => `<path transform="scale(${s})" d="M0 -16 C2 -4 4 -2 16 0 C4 2 2 4 0 16 C-2 4 -4 2 -16 0 C-4 -2 -2 -4 0 -16Z" fill="${fill}"/>`;
export const dot = (r, fill, o = 1) => `<circle r="${r}" fill="${fill}" opacity="${o}"/>`;
/** Small floating label pill: an icon dot + two bars (no text). */
export const pill = (w = 170, tone = C.blue, filled = false) => {
  const h = 44;
  return `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="22" fill="${filled ? tone : C.white}" stroke="${filled ? tone : C.line}" stroke-width="2" filter="url(#shs)"/>` +
    `<circle cx="${-w / 2 + 24}" cy="0" r="10" fill="${filled ? C.white : tone}" opacity="${filled ? 0.9 : 1}"/>` +
    (filled ? '' : check(-w / 2 + 24, 1, 0.42, C.white, 3)) +
    bar(-w / 2 + 44, -5, w - 70, 10, filled ? 'rgba(255,255,255,.85)' : C.line);
};

/* ───────────── objects ───────────── */

export function payslip(tone = C.blue) {
  const w = 380, h = 460, y0 = -h / 2;
  const rows = [0, 1, 2, 3].map(i => {
    const y = y0 + 168 + i * 50;
    return bar(-150, y, 110 + (i % 2) * 30, 12, C.line) + bar(60, y, 90, 12, i === 3 ? C.coral : C.lineSoft) + `<line x1="-150" x2="150" y1="${y + 30}" y2="${y + 30}" stroke="${C.lineSoft}" stroke-width="2"/>`;
  }).join('');
  return card(w, h) + head(w, y0, 58, tone) + bar(-160, y0 + 23, 120, 12, 'rgba(255,255,255,.9)') +
    place(-128, y0 + 108, 1, avatar(26, tone)) + bar(-88, y0 + 94, 170, 13, C.navy) + bar(-88, y0 + 116, 110, 10, C.blueSoft) + rows +
    `<rect x="-160" y="${y0 + 378}" width="320" height="58" rx="14" fill="${C.mint}"/>` + bar(-138, y0 + 401, 80, 12, C.teal) + bar(30, y0 + 398, 108, 18, C.teal);
}
export function calculator(tone = C.blue) {
  const keys = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) keys.push(`<rect x="${-58 + c * 42}" y="${-16 + r * 34}" width="32" height="26" rx="7" fill="${r === 3 && c === 2 ? C.accent : 'rgba(255,255,255,.28)'}"/>`);
  return `<rect x="-80" y="-112" width="160" height="224" rx="22" fill="${tone}" filter="url(#sh)"/><rect x="-80" y="-112" width="160" height="224" rx="22" fill="none" stroke="${C.navy}" stroke-opacity=".15" stroke-width="2"/>` +
    `<rect x="-58" y="-90" width="116" height="56" rx="10" fill="${C.white}"/>` + bar(-8, -70, 50, 16, C.navy, 5) + keys.join('');
}
export function coins(n = 3) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const y = 60 - i * 26;
    s += `<rect x="-58" y="${y - 16}" width="116" height="32" fill="${C.goldDark}"/><ellipse cy="${y + 16}" rx="58" ry="17" fill="${C.goldDark}" stroke="${C.goldDeep}" stroke-opacity=".45" stroke-width="2"/><path d="M-58 ${y} a58 17 0 0 0 116 0" fill="none" stroke="${C.goldDeep}" stroke-opacity=".35" stroke-width="2"/><ellipse cy="${y - 16}" rx="58" ry="17" fill="${C.gold}" stroke="${C.goldDark}" stroke-width="2"/>`;
  }
  return `<g filter="url(#shs)">${s}</g>`;
}
export function coinFace(glyph = '₫') {
  return `<g filter="url(#shs)"><circle r="44" fill="${C.goldDark}"/><circle cy="-4" r="44" fill="${C.gold}"/><circle cy="-4" r="31" fill="none" stroke="${C.goldDark}" stroke-width="4"/>` +
    `<text y="12" text-anchor="middle" font-family="Inter Variable, Inter, sans-serif" font-weight="800" font-size="44" fill="${C.goldDeep}">${glyph}</text></g>`;
}
export function clock(tone = C.blue) {
  const ticks = Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; const r1 = i % 3 ? 104 : 96; return `<line x1="${Math.sin(a) * r1}" y1="${-Math.cos(a) * r1}" x2="${Math.sin(a) * 114}" y2="${-Math.cos(a) * 114}" stroke="${C.navy}" stroke-width="${i % 3 ? 4 : 7}" stroke-linecap="round"/>`; }).join('');
  return `<circle r="150" fill="${tone}" filter="url(#sh)"/><circle r="128" fill="${C.white}"/>` + ticks +
    `<line x1="0" y1="0" x2="0" y2="-82" stroke="${C.navy}" stroke-width="11" stroke-linecap="round"/><line x1="0" y1="0" x2="62" y2="22" stroke="${C.navy}" stroke-width="9" stroke-linecap="round"/>` +
    `<circle r="14" fill="${C.teal}"/><circle r="5" fill="${C.white}"/><rect x="-22" y="-176" width="44" height="22" rx="8" fill="${tone}"/>`;
}
export function calendar(tone = C.teal, marks = [0, 1, 2, 5, 6, 8, 9]) {
  const w = 400, h = 320, y0 = -h / 2;
  let cells = '';
  for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) {
    const i = r * 5 + c, x = -165 + c * 68, y = y0 + 102 + r * 66;
    const hot = i === 11;
    cells += `<rect x="${x}" y="${y}" width="56" height="52" rx="12" fill="${hot ? C.blue : marks.includes(i) ? C.mint : C.lineSoft}"/>` + (marks.includes(i) && !hot ? check(x + 28, y + 25, 0.9, C.teal, 5) : '') + (hot ? check(x + 28, y + 25, 0.9, C.white, 5) : '');
  }
  return card(w, h) + head(w, y0, 70, tone) + bar(-170, y0 + 28, 140, 14, 'rgba(255,255,255,.9)') +
    `<rect x="-130" y="${y0 - 18}" width="14" height="40" rx="7" fill="${C.navy}"/><rect x="116" y="${y0 - 18}" width="14" height="40" rx="7" fill="${C.navy}"/>` + cells;
}
export function pin(tone = C.teal) {
  return `<g filter="url(#shs)"><path d="M0 70 C-18 40 -56 8 -56 -24 a56 56 0 0 1 112 0 C56 8 18 40 0 70Z" fill="${tone}"/><circle cy="-24" r="22" fill="${C.white}"/></g>`;
}
export function mapCard() {
  const w = 360, h = 260;
  return card(w, h) + `<path d="M-180 40 C-80 10 -40 90 60 50 S160 0 180 20" stroke="${C.mint}" stroke-width="26" fill="none"/>` +
    `<path d="M-60 -130 C-40 -40 -90 40 -40 130" stroke="${C.lineSoft}" stroke-width="20" fill="none"/><path d="M80 -130 L120 130" stroke="${C.lineSoft}" stroke-width="16"/>` +
    `<circle cx="10" cy="-10" r="70" fill="${C.teal}" opacity=".12"/><circle cx="10" cy="-10" r="40" fill="${C.teal}" opacity=".16"/>`;
}
export function phone(tone = C.navy, screen = 'finger') {
  let inner = '';
  if (screen === 'finger') inner = [70, 54, 38, 22].map((r, i) => `<path d="M${-r} 10 a${r} ${r} 0 0 1 ${2 * r} 0" fill="none" stroke="${i % 2 ? C.accent : C.teal}" stroke-width="7" stroke-linecap="round"/>`).join('') + `<circle cy="0" r="92" fill="none" stroke="${C.mint}" stroke-width="10"/>` + bar(-50, 120, 100, 14, C.line);
  else if (screen === 'list') inner = [0, 1, 2, 3].map(i => `<rect x="-62" y="${-110 + i * 62}" width="124" height="48" rx="12" fill="${i === 1 ? C.mint : C.lineSoft}"/>` + `<circle cx="-40" cy="${-86 + i * 62}" r="11" fill="${i === 1 ? C.teal : C.blueSoft}"/>` + bar(-20, -92 + i * 62, 62, 10, C.line)).join('');
  else inner = place(0, -40, 1, avatar(42, C.blue)) + bar(-55, 30, 110, 14, C.navy) + bar(-40, 56, 80, 10, C.line) + `<rect x="-60" y="100" width="120" height="40" rx="14" fill="${C.teal}"/>`;
  return `<rect x="-100" y="-200" width="200" height="400" rx="34" fill="${tone}" filter="url(#sh)"/><rect x="-86" y="-184" width="172" height="368" rx="24" fill="${C.white}"/>` +
    bar(-28, -176, 56, 10, tone) + inner;
}
export function scales(pan = C.accent) {
  const side = (x, d) => `<path d="M${x} -120 L${x - 62} ${10 + d} M${x} -120 L${x + 62} ${10 + d}" stroke="${C.navy}" stroke-width="4" opacity=".6"/><path d="M${x - 86} ${10 + d} h172 a86 54 0 0 1 -172 0z" fill="${pan}" filter="url(#shs)"/>`;
  return `<rect x="-14" y="-160" width="28" height="300" rx="10" fill="${C.navy}"/><path d="M-100 160 L-70 128 H70 L100 160Z" fill="${C.navy}"/><rect x="-120" y="156" width="240" height="20" rx="8" fill="${C.blueDark}"/>` +
    `<rect x="-200" y="-132" width="400" height="22" rx="11" fill="${C.navy}"/><circle cy="-160" r="22" fill="${C.teal}"/>` + side(-176, 0) + side(176, 20);
}
export function lawBook(tone = C.blue) {
  return `<g filter="url(#sh)"><rect x="-140" y="-190" width="280" height="380" rx="16" fill="${C.blueDark}"/><rect x="-124" y="-190" width="264" height="380" rx="16" fill="${tone}"/></g>` +
    `<rect x="-140" y="-190" width="30" height="380" rx="12" fill="${C.navy}" opacity=".35"/>` +
    `<rect x="-76" y="-140" width="180" height="86" rx="10" fill="${C.white}" opacity=".95"/>` + bar(-56, -118, 140, 12, C.navy) + bar(-56, -92, 96, 12, C.blueSoft) +
    `<circle cx="14" cy="50" r="52" fill="none" stroke="${C.white}" stroke-width="6" opacity=".9"/><text x="14" y="72" text-anchor="middle" font-family="Inter Variable, Inter, sans-serif" font-weight="700" font-size="62" fill="${C.white}">§</text>` +
    `<rect x="-150" y="176" width="300" height="34" rx="10" fill="${C.teal}"/>`;
}
export function contract(tone = C.blue) {
  const w = 360, h = 460, y0 = -h / 2;
  return card(w, h) + head(w, y0, 54, tone) + bar(-150, y0 + 21, 140, 12, 'rgba(255,255,255,.9)') +
    [0, 1, 2, 3, 4].map(i => bar(-145, y0 + 92 + i * 34, i === 4 ? 170 : 290 - (i % 2) * 40, 12, i === 0 ? C.navy : C.line)).join('') +
    `<path d="M-140 ${y0 + 370} c20 -40 40 -40 50 0 s30 30 50 -10 s20 -20 40 10" fill="none" stroke="${C.navy}" stroke-width="5" stroke-linecap="round"/>` +
    `<line x1="-145" x2="20" y1="${y0 + 395}" y2="${y0 + 395}" stroke="${C.line}" stroke-width="3"/>` +
    `<circle cx="105" cy="${y0 + 360}" r="46" fill="none" stroke="${C.teal}" stroke-width="6"/><circle cx="105" cy="${y0 + 360}" r="34" fill="none" stroke="${C.teal}" stroke-width="2" stroke-dasharray="5 6"/>` + check(105, y0 + 360, 1.2, C.teal, 6);
}
export function pen() {
  return `<g filter="url(#shs)"><rect x="-16" y="-150" width="32" height="250" rx="12" fill="${C.navy}"/><rect x="-16" y="-150" width="32" height="56" rx="12" fill="${C.blue}"/><path d="M-16 100 L0 150 L16 100Z" fill="${C.gold}"/><path d="M-5 132 L0 150 L5 132Z" fill="${C.navy}"/></g>`;
}
export function cv(tone = C.blue) {
  const w = 330, h = 420, y0 = -h / 2;
  return card(w, h) + place(-92, y0 + 82, 1, avatar(44, tone)) + bar(-34, y0 + 60, 150, 16, C.navy) + bar(-34, y0 + 90, 100, 12, C.blueSoft) +
    `<line x1="-135" x2="135" y1="${y0 + 150}" y2="${y0 + 150}" stroke="${C.lineSoft}" stroke-width="3"/>` +
    [0, 1, 2, 3, 4].map(i => bar(-135, y0 + 176 + i * 34, i % 3 === 2 ? 170 : 260, 12, C.line)).join('') +
    `<rect x="-135" y="${y0 + 350}" width="84" height="30" rx="15" fill="${C.mint}"/><rect x="-40" y="${y0 + 350}" width="96" height="30" rx="15" fill="${C.sky}"/>`;
}
export function magnifier(tone = C.navy) {
  return `<g filter="url(#shs)"><rect x="70" y="58" width="34" height="140" rx="16" transform="rotate(-45 87 128)" fill="${tone}"/>` +
    `<circle r="104" fill="${C.sky}" fill-opacity=".55" stroke="${tone}" stroke-width="22"/></g><path d="M-60 -40 a72 72 0 0 1 48 -34" fill="none" stroke="${C.white}" stroke-width="10" stroke-linecap="round"/>`;
}
export function badgeCheck(tone = C.teal, r = 34) {
  return `<g filter="url(#shs)"><circle r="${r}" fill="${tone}"/></g>` + check(0, 0, r / 30, C.white, Math.max(4, r / 6));
}
export function monitor(tone = C.navy, screen = 'play') {
  let inner = '';
  if (screen === 'play') inner = `<circle cx="-40" cy="-30" r="54" fill="${C.blue}"/><path d="M-58 -58 L-12 -30 L-58 -2Z" fill="${C.white}"/>` + [0, 1, 2].map(i => bar(50, -70 + i * 34, 130 - i * 22, 14, i ? C.line : C.teal)).join('') + bar(-170, 70, 340, 10, C.lineSoft) + bar(-170, 70, 210, 10, C.accent);
  else if (screen === 'dash') inner = [0, 1, 2, 3].map(i => `<rect x="${-170 + i * 88}" y="-80" width="76" height="60" rx="10" fill="${i === 1 ? C.mint : C.lineSoft}"/>`).join('') +
    `<polyline points="-160,70 -100,40 -40,52 20,10 80,24 160,-10" fill="none" stroke="${C.blue}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="160" cy="-10" r="10" fill="${C.teal}"/>`;
  else inner = [0, 1, 2, 3].map(i => `<circle cx="-150" cy="${-78 + i * 46}" r="12" fill="${i === 2 ? C.teal : C.blueSoft}"/>` + bar(-126, -84 + i * 46, 160, 12, C.line) + bar(60, -84 + i * 46, 100, 12, i === 2 ? C.tealSoft : C.lineSoft)).join('');
  return `<rect x="-230" y="-150" width="460" height="290" rx="22" fill="${tone}" filter="url(#sh)"/><rect x="-210" y="-130" width="420" height="250" rx="12" fill="${C.white}"/>` + inner +
    `<rect x="-26" y="140" width="52" height="50" fill="${tone}"/><rect x="-100" y="186" width="200" height="18" rx="9" fill="${tone}"/>`;
}
export function laptop(tone = C.navy) {
  return `<rect x="-190" y="-130" width="380" height="240" rx="18" fill="${tone}" filter="url(#sh)"/><rect x="-172" y="-112" width="344" height="204" rx="8" fill="${C.white}"/>` +
    `<rect x="-160" y="-100" width="80" height="180" rx="8" fill="${C.sky}"/>` + [0, 1, 2, 3].map(i => bar(-150, -86 + i * 30, 56, 10, i === 1 ? C.blue : C.blueSoft)).join('') +
    [0, 1, 2].map(i => bar(-64, -86 + i * 34, 210 - i * 40, 14, i ? C.line : C.navy)).join('') + `<rect x="-64" y="20" width="220" height="56" rx="10" fill="${C.mint}"/>` + bar(-48, 42, 120, 12, C.teal) +
    `<path d="M-230 110 H230 L210 140 H-210Z" fill="${C.blueDark}"/>`;
}
export function openBook(tone = C.blue) {
  const lines = side => [0, 1, 2, 3, 4].map(i => `<line x1="${side * 30}" y1="${-70 + i * 30}" x2="${side * (i === 4 ? 110 : 150)}" y2="${-74 + i * 30}" stroke="${C.line}" stroke-width="7" stroke-linecap="round"/>`).join('');
  return `<path d="M0 -80 C-60 -120 -150 -120 -200 -100 V150 C-150 130 -60 130 0 170 C60 130 150 130 200 150 V-100 C150 -120 60 -120 0 -80Z" fill="${tone}" filter="url(#sh)"/>` +
    `<path d="M0 -96 C-60 -136 -140 -136 -184 -118 V128 C-140 112 -60 112 0 150Z" fill="${C.white}"/><path d="M0 -96 C60 -136 140 -136 184 -118 V128 C140 112 60 112 0 150Z" fill="${C.lineSoft}"/>` + lines(-1) + lines(1);
}
export function gradCap() {
  return `<g filter="url(#shs)"><path d="M-80 10 V70 C-40 100 40 100 80 70 V10Z" fill="${C.navy}"/><path d="M0 -70 L170 0 L0 70 L-170 0Z" fill="${C.navy}"/><path d="M0 -70 L170 0 L0 70 L-170 0Z" fill="${C.blue}" opacity=".35"/></g>` +
    `<path d="M120 20 V100" stroke="${C.gold}" stroke-width="6"/><circle cx="120" cy="108" r="12" fill="${C.gold}"/>`;
}
export function target(tone = C.blue) {
  return `<g filter="url(#sh)"><circle r="170" fill="${tone}"/></g><circle r="134" fill="${C.white}"/><circle r="100" fill="${tone}"/><circle r="66" fill="${C.white}"/><circle r="34" fill="${C.teal}"/>` +
    `<line x1="6" y1="-6" x2="200" y2="-200" stroke="${C.navy}" stroke-width="12" stroke-linecap="round"/><path d="M180 -236 L214 -214 L236 -180 L200 -200Z" fill="${C.accent}"/><path d="M196 -226 L226 -196" stroke="${C.teal}" stroke-width="10"/>`;
}
export function barChart(tone = C.blue) {
  const w = 340, h = 260;
  const hs = [70, 104, 90, 140, 170];
  return card(w, h) + bar(-140, -100, 120, 14, C.navy) + hs.map((v, i) => `<rect x="${-130 + i * 56}" y="${100 - v}" width="36" height="${v}" rx="8" fill="${i === 4 ? C.teal : i % 2 ? tone : C.blueSoft}"/>`).join('') +
    `<line x1="-150" x2="150" y1="104" y2="104" stroke="${C.line}" stroke-width="3"/>`;
}
export function lineChart(tone = C.blue) {
  const w = 380, h = 250;
  return card(w, h) + bar(-160, -96, 130, 14, C.navy) + bar(96, -98, 64, 20, C.mint, 10) +
    `<path d="M-160 90 L-100 50 L-40 66 L20 10 L80 26 L160 -40 V100 H-160Z" fill="${C.sky}"/>` +
    `<polyline points="-160,90 -100,50 -40,66 20,10 80,26 160,-40" fill="none" stroke="${tone}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>` +
    [[-100, 50], [20, 10], [160, -40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="${C.white}" stroke="${C.teal}" stroke-width="5"/>`).join('');
}
export function donut(tone = C.blue) {
  const r = 90, c = 2 * Math.PI * r;
  return `<g filter="url(#shs)"><circle r="130" fill="${C.white}" stroke="${C.line}" stroke-width="2"/></g><circle r="${r}" fill="none" stroke="${C.lineSoft}" stroke-width="34"/>` +
    `<circle r="${r}" fill="none" stroke="${tone}" stroke-width="34" stroke-dasharray="${c * 0.55} ${c}" transform="rotate(-90)"/>` +
    `<circle r="${r}" fill="none" stroke="${C.teal}" stroke-width="34" stroke-dasharray="${c * 0.25} ${c}" stroke-dashoffset="${-c * 0.57}" transform="rotate(-90)"/>` + bar(-34, -8, 68, 16, C.navy);
}
export function gauge(tone = C.blue) {
  return card(300, 220) + `<path d="M-100 50 a100 100 0 0 1 200 0" fill="none" stroke="${C.lineSoft}" stroke-width="28" stroke-linecap="round"/>` +
    `<path d="M-100 50 a100 100 0 0 1 150 -86" fill="none" stroke="${tone}" stroke-width="28" stroke-linecap="round"/><line x1="0" y1="50" x2="54" y2="-20" stroke="${C.navy}" stroke-width="9" stroke-linecap="round"/><circle cy="50" r="13" fill="${C.teal}"/>` + bar(-50, 78, 100, 12, C.line);
}
export function trophy() {
  return `<g filter="url(#shs)"><path d="M-70 -110 H70 V-40 a70 70 0 0 1 -140 0Z" fill="${C.gold}"/><path d="M-70 -90 h-36 a36 40 0 0 0 40 60 M70 -90 h36 a36 40 0 0 1 -40 60" fill="none" stroke="${C.goldDark}" stroke-width="12"/>` +
    `<rect x="-16" y="28" width="32" height="44" fill="${C.goldDark}"/><rect x="-66" y="70" width="132" height="34" rx="8" fill="${C.navy}"/></g><path d="M-30 -86 v40" stroke="${C.white}" stroke-width="10" stroke-linecap="round" opacity=".6"/>`;
}
export function network(tone = C.blue, seed = 0) {
  const j = i => Math.sin((i + 1) * 12.9898 + seed * 78.233) * 30;
  const nodes = [[0, 0, 46], [-190, -110, 26], [180, -130, 30], [-210, 110, 30], [200, 100, 26], [-20, -200, 22], [20, 200, 22], [-330, -10, 18], [330, 0, 18]].map(([x, y, r], i) => i ? [x + j(i), y + j(i + 9), r] : [x, y, r]);
  const edges = [[0, 1], [0, 2], [0, 3], [0, 4], [1, 5], [2, 5], [3, 6], [4, 6], [1, 7], [3, 7], [2, 8], [4, 8]];
  return edges.map(([a, b]) => `<line x1="${nodes[a][0]}" y1="${nodes[a][1]}" x2="${nodes[b][0]}" y2="${nodes[b][1]}" stroke="${tone}" stroke-opacity=".35" stroke-width="5"/>`).join('') +
    nodes.map(([x, y, r], i) => `<g filter="url(#shs)"><circle cx="${x}" cy="${y}" r="${r}" fill="${i === 0 ? tone : i % 3 === 0 ? C.teal : C.white}" stroke="${i === 0 ? 'none' : i % 3 === 0 ? 'none' : tone}" stroke-width="6"/></g>` + (i === 0 ? `<circle cx="0" cy="0" r="18" fill="${C.white}"/>` : '')).join('');
}
export function horizon(tone = C.blue, seed = 0) {
  const k = id('hz');
  const sx = -120 + (seed % 5) * 60, sun = seed % 2 ? C.gold : C.tealSoft;
  return `<clipPath id="${k}"><rect x="-300" y="-220" width="600" height="400" rx="34"/></clipPath><g filter="url(#sh)"><rect x="-300" y="-220" width="600" height="400" rx="34" fill="${C.white}"/></g><g clip-path="url(#${k})">` +
    `<rect x="-300" y="-220" width="600" height="400" fill="${C.sky}"/><circle cx="${sx}" cy="40" r="110" fill="${sun}" opacity=".85"/>` +
    `<path d="M-300 60 C-200 20 -120 30 -40 60 S140 90 300 30 V180 H-300Z" fill="${C.tealSoft}"/><path d="M-300 110 C-180 70 -60 100 40 120 S220 120 300 90 V180 H-300Z" fill="${C.teal}"/>` +
    `<path d="M-300 150 C-150 120 0 160 300 140 V180 H-300Z" fill="${tone}"/><path d="M-40 180 C-10 140 30 110 60 96" stroke="${C.white}" stroke-width="10" stroke-dasharray="18 14" fill="none" stroke-linecap="round"/></g>` +
    `<rect x="-300" y="-220" width="600" height="400" rx="34" fill="none" stroke="${C.line}" stroke-width="2"/>`;
}
export function shield(tone = C.blue, mark = 'check') {
  const m = mark === 'heart' ? `<path d="M0 46 C-70 0 -64 -56 -26 -56 C-10 -56 0 -44 0 -36 C0 -44 10 -56 26 -56 C64 -56 70 0 0 46Z" fill="${C.white}"/>` : check(0, -4, 3, C.white, 18);
  return `<g filter="url(#sh)"><path d="M0 -190 L160 -130 V-10 C160 90 90 160 0 200 C-90 160 -160 90 -160 -10 V-130Z" fill="${tone}"/></g>` +
    `<path d="M0 -190 L160 -130 V-10 C160 90 90 160 0 200Z" fill="${C.navy}" opacity=".14"/>` + m;
}
export function jar() {
  return `<rect x="-110" y="-120" width="220" height="250" rx="34" fill="${C.white}" fill-opacity=".6" stroke="${C.blueSoft}" stroke-width="4" filter="url(#shs)"/><rect x="-80" y="-150" width="160" height="40" rx="12" fill="${C.teal}"/>` +
    place(-40, 60, 0.7, coins(2)) + place(40, 70, 0.7, coins(1)) + place(0, -20, 0.7, coinFace());
}
export function medCard() {
  return card(260, 200) + `<rect x="-100" y="-70" width="80" height="80" rx="16" fill="${C.coral}" opacity=".5"/><path d="M-60 -52 v44 M-82 -30 h44" stroke="#E0675A" stroke-width="12" stroke-linecap="round"/>` +
    bar(0, -60, 100, 14, C.navy) + bar(0, -32, 70, 12, C.line) + bar(-100, 40, 200, 12, C.line) + bar(-100, 64, 140, 12, C.lineSoft);
}
export function cloudLock(tone = C.blue) {
  return `<g filter="url(#sh)"><path d="M-170 80 a70 70 0 0 1 10 -140 a100 100 0 0 1 190 -30 a80 80 0 0 1 130 90 a60 60 0 0 1 -20 80Z" fill="${tone}"/></g>` +
    `<rect x="-40" y="-10" width="80" height="64" rx="12" fill="${C.white}"/><path d="M-24 -10 v-18 a24 24 0 0 1 48 0 v18" fill="none" stroke="${C.white}" stroke-width="10"/><circle cy="20" r="9" fill="${tone}"/>`;
}
export function folder(tone = C.blue) {
  return `<g filter="url(#sh)"><path d="M-180 -110 h120 l30 30 h210 a20 20 0 0 1 20 20 v190 a20 20 0 0 1 -20 20 h-340 a20 20 0 0 1 -20 -20 v-220 a20 20 0 0 1 20 -20Z" fill="${C.blueDark}"/></g>` +
    `<rect x="-150" y="-60" width="280" height="80" rx="8" fill="${C.white}"/>` + bar(-130, -40, 150, 10, C.line) +
    `<path d="M-200 -30 h400 v150 a20 20 0 0 1 -20 20 h-360 a20 20 0 0 1 -20 -20Z" fill="${tone}"/>`;
}
export function gear(tone = C.teal) {
  const teeth = Array.from({ length: 8 }, (_, i) => `<rect x="-14" y="-74" width="28" height="30" rx="6" fill="${tone}" transform="rotate(${i * 45})"/>`).join('');
  return `<g filter="url(#shs)">${teeth}<circle r="54" fill="${tone}"/></g><circle r="22" fill="${C.white}"/>`;
}
export function chat(tone = C.teal, w = 220) {
  return `<g filter="url(#shs)"><path d="M${-w / 2 + 20} -50 h${w - 40} a20 20 0 0 1 20 20 v60 a20 20 0 0 1 -20 20 h${-(w - 80)} l-30 26 v-26 h-10 a20 20 0 0 1 -20 -20 v-60 a20 20 0 0 1 20 -20Z" fill="${tone}"/></g>` +
    bar(-w / 2 + 28, -24, w - 70, 12, 'rgba(255,255,255,.9)') + bar(-w / 2 + 28, 4, w - 120, 12, 'rgba(255,255,255,.6)');
}
export function aiChip(tone = C.blue) {
  const pins = [-60, -20, 20, 60].map(p => `<rect x="${p - 7}" y="-150" width="14" height="40" rx="5" fill="${C.navy}"/><rect x="${p - 7}" y="110" width="14" height="40" rx="5" fill="${C.navy}"/><rect x="-150" y="${p - 7}" width="40" height="14" rx="5" fill="${C.navy}"/><rect x="110" y="${p - 7}" width="40" height="14" rx="5" fill="${C.navy}"/>`).join('');
  return pins + `<rect x="-120" y="-120" width="240" height="240" rx="34" fill="${C.navy}" filter="url(#sh)"/><rect x="-86" y="-86" width="172" height="172" rx="22" fill="${tone}"/>` + place(0, 0, 3.2, sparkle(1, C.white)) + place(44, -44, 1.2, sparkle(1, C.accent));
}
export function orgChart(tone = C.blue) {
  const box = (x, y, t) => place(x, y, 1, `<rect x="-78" y="-36" width="156" height="72" rx="16" fill="${C.white}" stroke="${C.line}" stroke-width="2" filter="url(#shs)"/>` + place(-44, 0, 1, avatar(22, t)) + bar(-14, -12, 70, 10, C.navy) + bar(-14, 6, 50, 8, C.line));
  return `<path d="M0 -110 V-40 M-200 -40 H200 M-200 -40 V40 M0 -40 V40 M200 -40 V40 M-200 76 V130 M-280 130 H-120 M-280 130 V170 M-120 130 V170" stroke="${tone}" stroke-opacity=".45" stroke-width="5" fill="none"/>` +
    box(0, -150, tone) + box(-200, 76, C.teal) + box(0, 76, tone) + box(200, 76, C.accent) + box(-280, 206, C.blueSoft) + box(-120, 206, C.tealSoft);
}
export function clipboard(tone = C.blue) {
  return card(320, 420) + `<rect x="-70" y="-232" width="140" height="44" rx="14" fill="${C.navy}"/>` +
    [0, 1, 2, 3, 4].map(i => `<rect x="-120" y="${-150 + i * 62}" width="34" height="34" rx="9" fill="${i < 3 ? tone : C.lineSoft}"/>` + (i < 3 ? check(-103, -133 + i * 62, 0.8, C.white, 4) : '') + bar(-66, -140 + i * 62, i % 2 ? 140 : 180, 13, C.line)).join('');
}
export function taxForm(tone = C.blue) {
  const w = 360, h = 420, y0 = -h / 2;
  return card(w, h) + head(w, y0, 54, tone) + bar(-150, y0 + 21, 150, 12, 'rgba(255,255,255,.9)') +
    [0, 1, 2, 3, 4, 5].map(i => `<rect x="-145" y="${y0 + 86 + i * 50}" width="28" height="28" rx="7" fill="${i < 4 ? C.mint : C.white}" stroke="${i < 4 ? C.teal : C.line}" stroke-width="3"/>` + (i < 4 ? check(-131, y0 + 100 + i * 50, 0.7, C.teal, 4) : '') + bar(-100, y0 + 94 + i * 50, i % 2 ? 160 : 220, 12, C.line)).join('');
}
export function percent(tone = C.teal) {
  return `<g filter="url(#sh)"><circle r="100" fill="${tone}"/></g><text y="34" text-anchor="middle" font-family="Inter Variable, Inter, sans-serif" font-weight="700" font-size="104" fill="${C.white}">%</text>`;
}
export function gift(tone = C.blue) {
  return `<g filter="url(#sh)"><rect x="-130" y="-40" width="260" height="190" rx="14" fill="${tone}"/></g><rect x="-150" y="-90" width="300" height="64" rx="12" fill="${C.blueDark}"/><rect x="-20" y="-90" width="40" height="240" fill="${C.accent}"/>` +
    `<path d="M0 -90 C-40 -150 -110 -130 -70 -96Z M0 -90 C40 -150 110 -130 70 -96Z" fill="${C.accent}"/>`;
}
export function heartBadge() {
  return `<g filter="url(#shs)"><circle r="40" fill="${C.white}" stroke="${C.line}" stroke-width="2"/></g><path d="M0 18 C-30 -2 -26 -26 -10 -26 C-4 -26 0 -20 0 -16 C0 -20 4 -26 10 -26 C26 -26 30 -2 0 18Z" fill="#E0675A"/>`;
}
export function star(tone = C.gold) {
  return `<path d="M0 -60 L17 -20 L60 -18 L26 10 L37 52 L0 28 L-37 52 L-26 10 L-60 -18 L-17 -20Z" fill="${tone}" filter="url(#shs)"/>`;
}
export function plant() {
  return `<path d="M0 0 C-10 -40 -40 -60 -60 -60 C-50 -30 -30 -10 0 0Z M0 0 C10 -50 40 -70 60 -70 C50 -36 30 -10 0 0Z M0 0 C-4 -50 0 -80 6 -96 C14 -70 10 -30 0 0Z" fill="${C.teal}"/><path d="M-30 0 H30 L22 40 H-22Z" fill="${C.blue}"/>`;
}
export function stairs(tone = C.blue) {
  return [0, 1, 2, 3].map(i => `<rect x="${-200 + i * 100}" y="${80 - i * 70}" width="100" height="${100 + i * 70}" rx="10" fill="${i === 3 ? C.teal : i % 2 ? tone : C.blueSoft}" filter="url(#shs)"/>`).join('') +
    `<path d="M-150 40 L-50 -30 L50 -100 L150 -170" stroke="${C.navy}" stroke-width="6" stroke-dasharray="4 14" stroke-linecap="round" fill="none"/>` + place(150, -200, 1, `<path d="M0 0 V-70" stroke="${C.navy}" stroke-width="6"/><path d="M0 -70 L54 -54 L0 -36Z" fill="${C.accent}"/>`);
}
export function fingerprintPad(tone = C.navy) {
  return `<rect x="-120" y="-170" width="240" height="340" rx="30" fill="${tone}" filter="url(#sh)"/><rect x="-92" y="-140" width="184" height="80" rx="12" fill="${C.sky}"/>` + bar(-70, -112, 90, 16, C.navy, 5) +
    `<circle cy="60" r="74" fill="${C.white}" opacity=".1"/>` + [56, 42, 28, 14].map((r, i) => `<path d="M${-r} 66 a${r} ${r} 0 0 1 ${2 * r} 0" fill="none" stroke="${i % 2 ? C.accent : C.tealSoft}" stroke-width="6" stroke-linecap="round"/>`).join('');
}
