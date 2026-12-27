/**
 * A4-landscape certificate (297 × 210 mm, viewBox 1123 × 794 px) drawn as SVG, following
 * docs/review/reference/certificate-a4-v3.png. Issued by the system only: no signature, no stamp, no named person.
 * The bottom wave is clipped to the outer frame (in the reference it ran past the frame).
 */
import { hPath, logoColors, onlinePath, rPath, swooshPath } from '../logoPaths';
import { encodeQr, qrPath } from '../../lib/qr';
import { quizStrings, fmt } from '../../knowledge/quizStrings';
import type { CertificateInfo } from '../../lib/certifyApi';

export const CERT_W = 1123, CERT_H = 794;
const FONT = "'Inter Variable', Inter, system-ui, sans-serif";

export function certDate(iso: string, l: 'vi' | 'en') {
  const d = new Date(iso);
  const m = quizStrings[l].cert.months[d.getUTCMonth()];
  return l === 'vi' ? `${d.getUTCDate()} ${m}, ${d.getUTCFullYear()}` : `${d.getUTCDate()} ${m} ${d.getUTCFullYear()}`;
}

/** Rough text width for Inter at `size` (used to fit the name and the pill). */
const textWidth = (s: string, size: number, k = 0.56) => s.length * size * k;

export function CertificateSvg({ info, locale: l, verifyUrl, id = 'cert', title }: { info: CertificateInfo; locale: 'vi' | 'en'; verifyUrl: string; id?: string; title?: string }) {
  const t = quizStrings[l].cert;
  const host = verifyUrl.replace(/^https?:\/\//, '').replace(/\?.*$/, '');
  const qr = encodeQr(verifyUrl, 'M');
  const qrBox = 139, qrPad = 13, qrScale = (qrBox - qrPad * 2) / qr.size;
  const nameSize = Math.min(46, 640 / Math.max(1, info.fullName.length * 0.56));
  const exam = info.exam.title[l];
  const examSize = Math.min(21.5, 560 / Math.max(1, exam.length * 0.52));
  const band = quizStrings[l].examBands[info.band] ?? info.band;
  const pill = fmt(t.scoreLine, { b: band, s: info.score, n: info.total, p: info.percent });
  const pillW = Math.max(240, textWidth(pill, 16.5, 0.55) + 56);
  const ring = `M 204 563 m -50 0 a 50 50 0 1 1 100 0 a 50 50 0 1 1 -100 0`;
  const g = `${id}-`;
  return (
    <svg viewBox={`0 0 ${CERT_W} ${CERT_H}`} xmlns="http://www.w3.org/2000/svg" role="img" aria-label={title ?? fmt(t.figure, { n: info.fullName })} fontFamily={FONT} className="block h-auto w-full">
      <defs>
        <linearGradient id={`${g}bg`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F7FBFE" /><stop offset="1" stopColor="#FFFFFF" /></linearGradient>
        <linearGradient id={`${g}wave`} x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#2878C8" /><stop offset="1" stopColor="#00A99D" /></linearGradient>
        <pattern id={`${g}rope`} width="5.5" height="5.5" patternUnits="userSpaceOnUse">
          <rect width="5.5" height="5.5" fill="#F0F8FC" />
          <circle cx="2.75" cy="2.75" r="4.2" fill="none" stroke="#14BBA6" strokeWidth="0.42" />
          <circle cx="0" cy="0" r="4.2" fill="none" stroke="#3A8AD2" strokeWidth="0.32" />
          <circle cx="5.5" cy="5.5" r="4.2" fill="none" stroke="#3A8AD2" strokeWidth="0.32" />
        </pattern>
        <clipPath id={`${g}frame`}><rect x="47" y="47" width="1028" height="699" /></clipPath>
        <path id={`${g}ring`} d={ring} />
      </defs>
      <rect width={CERT_W} height={CERT_H} fill="#FFFFFF" />
      <rect x="47" y="47" width="1028" height="699" fill={`url(#${g}bg)`} />
      {/* soft wave, kept inside the outer frame */}
      <g clipPath={`url(#${g}frame)`}><g transform="translate(47 664) scale(0.714 0.4)">
        <path fill={`url(#${g}wave)`} opacity="0.08" d="M0 120C180 60 360 40 560 80s400 110 600 80 240-70 280-80v220H0Z" />
        <path fill={`url(#${g}wave)`} opacity="0.12" d="M0 150c200-50 420-70 640-30s380 90 560 70c100-10 180-40 240-60v90H0Z" />
        <path fill={`url(#${g}wave)`} opacity="0.16" d="M0 180c240-40 480-50 720-20s420 50 720 0v60H0Z" />
      </g></g>
      <rect x="47" y="47" width="1028" height="699" fill="none" stroke="#14BBA6" strokeWidth="1" />
      {/* guilloche border */}
      <path fillRule="evenodd" fill={`url(#${g}rope)`} d="M70 70h983v654H70Z M92 92v610h939V92Z" />
      <rect x="70" y="70" width="983" height="654" fill="none" stroke="#2878C8" strokeWidth="1" />
      <rect x="92" y="92" width="939" height="610" fill="none" stroke="#14BBA6" strokeWidth="0.8" />
      <rect x="95" y="95" width="933" height="604" fill="#FFFFFF" opacity="0.55" />
      {[[70, 70], [1031, 70], [70, 702], [1031, 702]].map(([x, y]) => <rect key={`${x}${y}`} x={x} y={y} width="22" height="22" fill="none" stroke="#2878C8" strokeWidth="0.8" />)}

      {/* logo, centred */}
      <g transform={`translate(${561.5 - 138} 128) scale(${276 / 1055}) translate(-14 -15)`}>
        <path fill={logoColors.blue} d={hPath + rPath} />
        <path fill={logoColors.teal} d={swooshPath + onlinePath} />
      </g>

      <g textAnchor="middle">
        <text x="561.5" y="243" fontSize="34" fontWeight="700" fill="#0B2545" letterSpacing="4.6">{t.title}</text>
        <text x="561.5" y="272" fontSize="16" fontWeight="500" fill="#00857B">{t.subtitle}</text>
        <path d="M427 289.5h122M575 289.5h122" stroke="#97C6EC" strokeWidth="1" />
        <path d="M561.5 283l6 6.5-6 6.5-6-6.5z" fill="#00A99D" />
        <text x="561.5" y="330" fontSize="15" fill="#45556C">{t.certifies}</text>
        <text x="561.5" y="384" fontSize={nameSize} fontWeight="700" fill="#2878C8">{info.fullName}</text>
        <path d="M273 404.5h577" stroke="#DCE7F1" strokeWidth="1" />
        <text x="561.5" y="430" fontSize="15" fill="#45556C">{t.completed}</text>
        <text x="561.5" y="458" fontSize={examSize} fontWeight="600" fill="#0B1F3A">{exam}</text>
        <rect x={561.5 - pillW / 2} y="477" width={pillW} height="32" rx="16" fill="#EEF8F5" stroke="#93E0D2" strokeWidth="1" />
        <text x="561.5" y="499" fontSize="16.5" fontWeight="600" fill="#007A70">{pill}</text>
      </g>

      {/* system badge: verified by the assessment system (not a seal of any person or authority) */}
      <g>
        <circle cx="204" cy="563" r="61" fill="#FFFFFF" stroke="#2878C8" strokeWidth="1.6" />
        <circle cx="204" cy="563" r="57" fill="none" stroke="#14BBA6" strokeWidth="0.6" strokeDasharray="1.5 1.5" />
        <circle cx="204" cy="563" r="39" fill="none" stroke="#2878C8" strokeWidth="0.9" />
        <text fontSize="6.6" fontWeight="700" fill="#1E62A8"><textPath href={`#${g}ring`} startOffset="0" textLength="306" lengthAdjust="spacing">{t.ring}</textPath></text>
        <path d="M204 536l15 5.5v9.5c0 9-6.4 15.5-15 18.5-8.6-3-15-9.5-15-18.5v-9.5z" fill="#00A99D" />
        <path d="M197 552l5 5 9.5-10" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <text x="204" y="584" textAnchor="middle" fontSize="7.2" fontWeight="700" fill="#0B2545" letterSpacing="0.4">{t.verifiedBadge}</text>
      </g>
      <text x="279" y="552" fontSize="13.5" fontWeight="600" fill="#0B1F3A">{t.issuerLines[0]}</text>
      <text x="279" y="569" fontSize="13.5" fontWeight="600" fill="#0B1F3A">{t.issuerLines[1]}</text>
      <text x="279" y="605" fontSize="12.5" fill="#5A6A80">{t.issued}</text>
      <text x="279" y="623" fontSize="15" fontWeight="600" fill="#0B1F3A">{certDate(info.issuedAt, l)}</text>

      <g textAnchor="end">
        <text x="822" y="541" fontSize="12.5" fill="#5A6A80">{t.code}</text>
        <text x="822" y="562" fontSize="16" fontWeight="700" fill="#0B2545" letterSpacing="1.3">{info.code}</text>
        <text x="822" y="583" fontSize="11.5" fontWeight="500" fill="#1E62A8">{t.verifyAt} {host}</text>
      </g>
      <rect x="839" y="494" width={qrBox} height={qrBox} fill="#FFFFFF" />
      <g transform={`translate(${839 + qrPad} ${494 + qrPad}) scale(${qrScale})`}><path d={qrPath(qr)} fill="#0B2545" shapeRendering="crispEdges" /></g>

      <g textAnchor="middle">
        <text x="561.5" y="660" fontSize="11.5" fontWeight="600" fill="#45556C">{t.verifyAt} {host} · {l === 'vi' ? 'Mã' : 'Code'}: {info.code}</text>
        <text x="561.5" y="677" fontSize={l === 'vi' ? 9.6 : 10} fill="#5A6A80">{t.small}</text>
      </g>
    </svg>
  );
}
