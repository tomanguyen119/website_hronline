import type { ReactNode } from 'react';
import type { FeatureGroup, FeatureStatus } from '../../content/types';
import { useLocale } from '../../i18n/context';
import { useCopy } from './copy';

/** Section heading for the product pages: eyebrow, H2, lead capped at ~65ch. */
export function Heading({ id, eyebrow, title, lead, light = false, center = false, children }: {
  id: string; eyebrow?: string; title: string; lead?: string; light?: boolean; center?: boolean; children?: ReactNode;
}) {
  return (
    <div className={`mb-8 sm:mb-10 ${center ? 'mx-auto text-center' : ''} max-w-[46rem]`}>
      {eyebrow && <p className={`mb-3 text-[12.5px] font-bold uppercase tracking-[0.16em] ${light ? 'text-accent-300' : 'text-accent-700'}`}>{eyebrow}</p>}
      <h2 id={id} className={`font-display text-[26px] font-bold leading-[1.2] tracking-[-0.015em] sm:text-[34px] ${light ? 'text-white' : 'text-ink'}`}>{title}</h2>
      {lead && <p className={`mt-3 max-w-[65ch] text-[16px] leading-[1.65] sm:text-[17px] ${center ? 'mx-auto' : ''} ${light ? 'text-white/70' : 'text-ink-muted'}`}>{lead}</p>}
      {children}
    </div>
  );
}

/** Status glyphs: a filled check (live), a half disc (partial), a dashed ring (roadmap). Shape differs, not only colour. */
export function StatusGlyph({ status, className = 'h-[18px] w-[18px]' }: { status: FeatureStatus; className?: string }) {
  if (status === 'live') return (
    <svg viewBox="0 0 20 20" className={`${className} shrink-0 text-accent-600`} aria-hidden="true"><circle cx="10" cy="10" r="9" fill="currentColor" opacity=".14" /><path d="M6 10.4l2.6 2.6L14 7.6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
  );
  if (status === 'partial') return (
    <svg viewBox="0 0 20 20" className={`${className} shrink-0 text-amber-600`} aria-hidden="true"><circle cx="10" cy="10" r="7.5" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M10 2.5a7.5 7.5 0 0 1 0 15z" fill="currentColor" /></svg>
  );
  return (
    <svg viewBox="0 0 20 20" className={`${className} shrink-0 text-slate-400`} aria-hidden="true"><circle cx="10" cy="10" r="7.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeDasharray="2.6 2.4" /></svg>
  );
}

const pill: Record<FeatureStatus, string> = {
  live: 'bg-accent-50 text-accent-800 ring-accent-600/20',
  partial: 'bg-amber-50 text-amber-800 ring-amber-600/25',
  roadmap: 'bg-white text-slate-600 ring-slate-400/50 [background-image:repeating-linear-gradient(135deg,transparent_0_4px,rgba(100,116,139,.08)_4px_8px)]',
};
export function StatusPill({ status }: { status: FeatureStatus }) {
  const { c } = useLocale();
  return <span className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 align-middle text-[11.5px] font-semibold ring-1 ring-inset ${pill[status]}`}><StatusGlyph status={status} className="h-3 w-3" />{c.ui.status[status]}</span>;
}

type Item = { text: string; status: FeatureStatus };
export const flatItems = (g: FeatureGroup): Item[] => g.items.map(it => (typeof it === 'string' ? { text: it, status: g.status ?? 'live' } : it));
export function statusCounts(groups: FeatureGroup[]) {
  const n: Record<FeatureStatus, number> = { live: 0, partial: 0, roadmap: 0 };
  for (const g of groups) for (const it of flatItems(g)) n[it.status]++;
  return n;
}

/** Legend with honest counts per status. */
export function StatusLegend({ groups }: { groups: FeatureGroup[] }) {
  const t = useCopy();
  const n = statusCounts(groups);
  const order: FeatureStatus[] = ['live', 'partial', 'roadmap'];
  return (
    <div className="mb-8 rounded-xl bg-canvas p-1.5 ring-1 ring-slate-200">
      <p className="sr-only">{t.statusTitle}</p>
      <ul className="grid gap-1.5 sm:grid-cols-3">
        {order.map(s => (
          <li key={s} className="flex items-center gap-3 rounded-lg bg-white px-4 py-3 ring-1 ring-slate-200/70">
            <StatusGlyph status={s} className="h-5 w-5" />
            <span className="min-w-0 flex-1 text-[13.5px] leading-snug text-ink-muted">{t.statusLong[s]}</span>
            <span className={`font-display text-[20px] font-bold tabular-nums ${s === 'roadmap' ? 'text-slate-500' : 'text-ink'}`}>{n[s]}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** One feature group: title, count, items with status glyphs; roadmap items are visibly muted and labelled. */
export function FeatureGroupCard({ g, index }: { g: FeatureGroup; index: number }) {
  const t = useCopy();
  const items = flatItems(g);
  return (
    <div className="flex h-full flex-col rounded-2xl bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,.04)] ring-1 ring-slate-200 sm:p-7">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="text-[12.5px] text-ink-soft"><span className="font-mono">{String(index + 1).padStart(2, '0')}</span><span className="mx-1.5" aria-hidden="true">·</span>{items.length} {t.features}</span>
          <h3 className="mt-1.5 font-display text-[18px] font-bold leading-snug text-ink">{g.title}</h3>
        </div>
        {g.status && g.status !== 'live' && <StatusPill status={g.status} />}
      </div>
      <ul className="mt-5 space-y-3 border-t border-slate-100 pt-5">
        {items.map(it => (
          <li key={it.text} className="flex gap-3 text-[15px] leading-[1.6]">
            <StatusGlyph status={it.status} className="mt-[3px] h-[18px] w-[18px]" />
            <span className={it.status === 'roadmap' ? 'text-ink-soft' : 'text-ink'}>
              {it.text}{it.status !== 'live' && <> <StatusPill status={it.status} /></>}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Process flow: vertical timeline on mobile, horizontal stepper with a connecting rail from lg. */
export function Stepper({ steps, stepLabel, dark = false }: { steps: string[]; stepLabel: string; dark?: boolean }) {
  const colsBy: Record<number, string> = { 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4', 5: 'lg:grid-cols-5', 6: 'lg:grid-cols-6', 7: 'lg:grid-cols-7' };
  const cols = colsBy[Math.min(7, Math.max(3, steps.length))];
  return (
    <ol className={`relative grid gap-0 lg:gap-4 ${cols}`}>
      {steps.map((s, i) => {
        const last = i === steps.length - 1;
        return (
          <li key={s} className="relative flex gap-4 pb-7 last:pb-0 lg:flex-col lg:gap-0 lg:pb-0">
            {!last && <span className={`absolute left-[19px] top-10 h-[calc(100%-40px)] w-px lg:left-12 lg:right-[-16px] lg:top-5 lg:h-px lg:w-auto ${dark ? 'bg-white/15' : 'bg-gradient-to-b from-brand-200 to-slate-200 lg:bg-gradient-to-r'}`} aria-hidden="true" />}
            <span className={`relative z-[1] flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-[15px] font-bold ring-4 ${last
              ? 'bg-accent-700 text-white ring-accent-50'
              : dark ? 'bg-navy-700 text-accent-300 ring-navy' : 'bg-white text-brand ring-white shadow-[inset_0_0_0_1.5px_theme(colors.brand.200)]'}`}>{i + 1}</span>
            <div className="pt-1.5 lg:pr-2 lg:pt-5">
              <span className={`text-[12px] font-semibold uppercase tracking-[0.12em] ${dark ? 'text-white/70' : 'text-ink-soft'}`}>{stepLabel} {i + 1}</span>
              <p className={`mt-1 text-[15.5px] font-semibold leading-snug ${dark ? 'text-white' : 'text-ink'}`}>{s}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
