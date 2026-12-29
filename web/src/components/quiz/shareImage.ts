/** Square (1080×1080) and story (1080×1920) result images drawn on a canvas, with a QR code to the quiz. Browser only. */
import { hPath, logoColors, onlinePath, rPath, swooshPath } from '../logoPaths';
import { drawQr, encodeQr } from '../../lib/qr';

export interface ShareCard { eyebrow: string; title: string; headline: string; sub: string; bars: { label: string; value: number }[]; url: string; scan: string; footer: string }

const FONT = "'Inter Variable', Inter, system-ui, sans-serif";

function wrap(ctx: CanvasRenderingContext2D, text: string, max: number): string[] {
  const out: string[] = []; let line = '';
  for (const w of text.split(/\s+/)) {
    const next = line ? `${line} ${w}` : w;
    if (ctx.measureText(next).width > max && line) { out.push(line); line = w; } else line = next;
  }
  if (line) out.push(line);
  return out;
}
function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
function logo(ctx: CanvasRenderingContext2D, x: number, y: number, h: number) {
  const s = h / 146;
  ctx.save(); ctx.translate(x - 14 * s, y - 15 * s); ctx.scale(s, s);
  ctx.fillStyle = logoColors.blue; ctx.fill(new Path2D(hPath + rPath));
  ctx.fillStyle = logoColors.teal; ctx.fill(new Path2D(swooshPath + onlinePath));
  ctx.restore();
}
function waves(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const g = ctx.createLinearGradient(0, 0, w, 0); g.addColorStop(0, '#2878C8'); g.addColorStop(1, '#00A99D');
  ctx.save(); ctx.fillStyle = g;
  const k = w / 1440, top = h - 220 * k;
  ctx.translate(0, top); ctx.scale(k, k);
  for (const [o, d] of [[0.08, 'M0 120C180 60 360 40 560 80s400 110 600 80 240-70 280-80v220H0Z'], [0.12, 'M0 150c200-50 420-70 640-30s380 90 560 70c100-10 180-40 240-60v90H0Z'], [0.18, 'M0 180c240-40 480-50 720-20s420 50 720 0v60H0Z']] as const) {
    ctx.globalAlpha = o; ctx.fill(new Path2D(d));
  }
  ctx.restore();
}

export async function renderShareImage(card: ShareCard, format: 'square' | 'story'): Promise<Blob> {
  if (document.fonts?.load) await Promise.all([document.fonts.load(`700 40px ${FONT}`), document.fonts.load(`500 40px ${FONT}`)]).catch(() => undefined);
  const W = 1080, H = format === 'square' ? 1080 : 1920, story = format === 'story';
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#E8F5FC'; ctx.fillRect(0, 0, W, H);
  waves(ctx, W, H);
  const pad = 64, cardX = pad, cardY = story ? 200 : pad, cardW = W - pad * 2, cardH = H - cardY - (story ? 200 : pad);
  ctx.fillStyle = '#FFFFFF'; roundRect(ctx, cardX, cardY, cardW, cardH, 36); ctx.fill();
  ctx.strokeStyle = '#DCE7F1'; ctx.lineWidth = 2; ctx.stroke();
  const x = cardX + 64, inner = cardW - 128;
  let y = cardY + 64;
  logo(ctx, x, y, 44); y += 44 + (story ? 90 : 48);
  ctx.textBaseline = 'top';
  ctx.fillStyle = '#007A70'; ctx.font = `700 26px ${FONT}`; ctx.fillText(card.eyebrow.toUpperCase(), x, y); y += 46;
  ctx.fillStyle = '#45556C'; ctx.font = `600 32px ${FONT}`;
  for (const l of wrap(ctx, card.title, inner).slice(0, 2)) { ctx.fillText(l, x, y); y += 44; }
  y += story ? 40 : 16;
  ctx.fillStyle = '#2878C8'; ctx.font = `800 ${story ? 84 : 66}px ${FONT}`;
  for (const l of wrap(ctx, card.headline, inner).slice(0, 2)) { ctx.fillText(l, x, y); y += story ? 98 : 78; }
  ctx.fillStyle = '#0B1F3A'; ctx.font = `500 ${story ? 34 : 29}px ${FONT}`;
  for (const l of wrap(ctx, card.sub, inner).slice(0, story ? 4 : 2)) { ctx.fillText(l, x, y); y += story ? 48 : 40; }
  y += story ? 60 : 28;
  const qrSize = story ? 260 : 200;
  const barsBottom = story ? cardY + cardH - qrSize - 150 : cardY + cardH - 64;
  const barsW = story ? inner : inner - qrSize - 48;
  const rows = card.bars.slice(0, 5), rowH = Math.min(story ? 110 : 76, (barsBottom - y) / Math.max(rows.length, 1));
  for (const b of rows) {
    ctx.fillStyle = '#0B1F3A'; ctx.font = `600 ${story ? 30 : 25}px ${FONT}`;
    const label = wrap(ctx, b.label, barsW - 90)[0];
    ctx.fillText(label, x, y);
    ctx.textAlign = 'right'; ctx.fillText(`${Math.round(b.value)}%`, x + barsW, y); ctx.textAlign = 'left';
    const by = y + (story ? 44 : 36), bh = story ? 22 : 18;
    ctx.fillStyle = '#E8F5FC'; roundRect(ctx, x, by, barsW, bh, bh / 2); ctx.fill();
    ctx.fillStyle = '#2878C8'; roundRect(ctx, x, by, Math.max(bh, barsW * Math.min(1, b.value / 100)), bh, bh / 2); ctx.fill();
    y += rowH;
  }
  const q = encodeQr(card.url, 'M');
  const qx = story ? x : cardX + cardW - 64 - qrSize, qy = story ? cardY + cardH - qrSize - 110 : cardY + cardH - 64 - qrSize - 40;
  drawQr(ctx, q, qx, qy, qrSize);
  ctx.fillStyle = '#45556C'; ctx.font = `600 22px ${FONT}`;
  if (story) { ctx.fillText(card.scan, qx + qrSize + 40, qy + qrSize / 2 - 30); ctx.fillStyle = '#2878C8'; ctx.font = `600 24px ${FONT}`; ctx.fillText(card.footer, qx + qrSize + 40, qy + qrSize / 2 + 8); }
  else { ctx.textAlign = 'center'; ctx.fillText(card.scan, qx + qrSize / 2, qy + qrSize + 12); ctx.textAlign = 'left'; }
  if (!story) { ctx.fillStyle = '#2878C8'; ctx.font = `600 22px ${FONT}`; ctx.fillText(card.footer, x, cardY + cardH - 64 - 22); }
  return new Promise((res, rej) => c.toBlob(b => (b ? res(b) : rej(new Error('canvas'))), 'image/png'));
}

export function downloadBlob(blob: Blob, name: string) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
