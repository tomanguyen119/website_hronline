/**
 * Industry accents and the small decorative glyph of each industry (index cards). The industry page heroes show real
 * HROnline screens (components/shots/heroShots.ts).
 */
import type { IndustryKey } from '../../i18n/routes';
import { industryView, type Accent } from './data';

export const accentCls: Record<Accent, { soft: string; solid: string; text: string; tint: string; hex: string; ring: string }> = {
  brand: { soft: 'bg-brand-100 text-brand-800', solid: 'bg-brand-600', text: 'text-brand-700', tint: 'bg-brand-50', hex: '#2878C8', ring: 'ring-brand-200' },
  teal: { soft: 'bg-accent-50 text-accent-800', solid: 'bg-accent-600', text: 'text-accent-700', tint: 'bg-mint', hex: '#00968B', ring: 'ring-accent-200' },
  amber: { soft: 'bg-amber-100 text-amber-900', solid: 'bg-amber-500', text: 'text-amber-800', tint: 'bg-amber-50', hex: '#D97706', ring: 'ring-amber-200' },
  violet: { soft: 'bg-violet-100 text-violet-800', solid: 'bg-violet-600', text: 'text-violet-700', tint: 'bg-violet-50', hex: '#7C3AED', ring: 'ring-violet-200' },
  rose: { soft: 'bg-rose-100 text-rose-800', solid: 'bg-rose-500', text: 'text-rose-700', tint: 'bg-rose-50', hex: '#E11D48', ring: 'ring-rose-200' },
  emerald: { soft: 'bg-emerald-100 text-emerald-900', solid: 'bg-emerald-600', text: 'text-emerald-700', tint: 'bg-emerald-50', hex: '#059669', ring: 'ring-emerald-200' },
  sky: { soft: 'bg-sky-100 text-sky-900', solid: 'bg-sky-600', text: 'text-sky-700', tint: 'bg-sky-50', hex: '#0284C7', ring: 'ring-sky-200' },
};
/** Small decorative glyph of the industry's scene kind (index cards). */
export function IndustryGlyph({ k }: { k: IndustryKey }) {
  const v = industryView[k];
  const c = accentCls[v.accent].hex;
  const kind = v.scene.kind;
  const soft = `${c}22`;
  return (
    <svg viewBox="0 0 120 64" className="h-full w-full" aria-hidden="true" focusable="false">
      <rect x="0" y="0" width="120" height="64" rx="10" fill={soft} />
      {kind === 'board' && Array.from({ length: 4 }).map((_, r) => Array.from({ length: 7 }).map((__, d) => (
        <rect key={`${r}-${d}`} x={12 + d * 14} y={10 + r * 12} width="11" height="9" rx="2" fill={(r + d) % 3 === 0 ? c : (r + d) % 3 === 1 ? '#0B2545' : '#ffffff'} opacity={(r + d) % 3 === 1 ? 0.75 : 1} />
      )))}
      {kind === 'line' && [0.9, 0.7, 0.8, 0.55].map((w, i) => (
        <g key={i}><rect x="12" y={11 + i * 12} width="96" height="6" rx="3" fill="#ffffff" /><rect x="12" y={11 + i * 12} width={96 * w} height="6" rx="3" fill={c} /></g>
      ))}
      {kind === 'map' && (<g>
        <path d="M0 30 C 30 26, 60 44, 120 34" stroke="#ffffff" strokeWidth="6" fill="none" />
        <path d="M44 0 C 50 30, 38 50, 52 64" stroke="#ffffff" strokeWidth="4" fill="none" />
        {[[24, 20], [70, 16], [56, 46], [96, 44]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r="6" fill={i === 2 ? '#E11D48' : c} stroke="#fff" strokeWidth="2" /><rect x={x - 1} y={y + 5} width="2" height="5" fill={i === 2 ? '#E11D48' : c} /></g>)}
      </g>)}
      {kind === 'route' && (<g>
        <polyline points="12,46 44,20 76,42 108,16" stroke={c} strokeWidth="2.5" strokeDasharray="5 4" fill="none" />
        {[[12, 46], [44, 20], [76, 42], [108, 16]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="5.5" fill={i < 3 ? c : '#ffffff'} stroke={i < 3 ? '#fff' : c} strokeWidth="2" />)}
      </g>)}
      {kind === 'hours' && [[10, 40, 60, 92], [20, 70], [14, 44, 66, 96], [50, 104]].map((b, i) => (
        <g key={i}><rect x="8" y={10 + i * 12} width="104" height="8" rx="3" fill="#ffffff" />{[0, 2].filter(j => b[j + 1] !== undefined).map(j => <rect key={j} x={b[j]} y={10 + i * 12} width={b[j + 1] - b[j]} height="8" rx="3" fill={j ? '#0B2545' : c} />)}</g>
      ))}
      {kind === 'tree' && (<g>
        <rect x="40" y="8" width="40" height="14" rx="4" fill={c} />
        <path d="M60 22 V30 M22 30 H98 M22 30 V38 M60 30 V38 M98 30 V38" stroke={c} strokeWidth="1.6" fill="none" />
        {[8, 46, 84].map(x => <rect key={x} x={x} y="38" width="28" height="16" rx="4" fill="#ffffff" stroke={c} strokeWidth="1.4" />)}
      </g>)}
      {kind === 'kpi' && [0.85, 1, 0.6, 0.75].map((w, i) => (
        <g key={i}><circle cx="16" cy={14 + i * 12} r="4.5" fill="#ffffff" stroke={c} strokeWidth="1.4" /><rect x="26" y={11 + i * 12} width="84" height="6" rx="3" fill="#ffffff" /><rect x="26" y={11 + i * 12} width={84 * w} height="6" rx="3" fill={w >= 1 ? '#10B981' : c} /></g>
      ))}
    </svg>
  );
}
