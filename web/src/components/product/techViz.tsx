import type { ReactNode } from 'react';
import { ArrowDown, ArrowRight, Building2, Database, Filter, KeyRound, ServerCog, ShieldCheck, type LucideIcon } from 'lucide-react';
import { useCopy } from './copy';

/**
 * Concentric "defence in depth" figure: each security layer wraps the next, HR data at the core.
 * Pure CSS (nested boxes). Every ring links to its layer card on the page.
 */
export function LayerRings({ layers, label }: { layers: { title: string }[]; label: string }) {
  const t = useCopy();
  const ring = (i: number): ReactNode => {
    if (i === layers.length) return (
      <div className="flex min-h-[88px] flex-col items-center justify-center rounded-xl bg-brand-gradient px-3 py-4 text-center text-white shadow-[0_0_0_6px_rgba(0,179,164,.18),0_0_40px_-6px_rgba(0,179,164,.65)]">
        <Database className="h-5 w-5" aria-hidden="true" />
        <span className="mt-1.5 font-display text-[14px] font-bold">{t.core}</span>
      </div>
    );
    return (
      <div className={`rounded-[14px] p-1.5 pt-0 ring-1 sm:p-2 sm:pt-0 ${i % 2 ? 'bg-navy-800/70 ring-brand-400/25' : 'bg-navy-700/60 ring-accent-300/25'}`}>
        <a href={`#layer-${i + 1}`} className="flex h-8 items-center gap-2 px-2 text-[12.5px] font-semibold text-white hover:text-accent-200 sm:text-[13px]">
          <span className="font-display text-[11px] font-bold text-accent-300">{String(i + 1).padStart(2, '0')}</span><span className="truncate">{layers[i].title}</span>
        </a>
        {ring(i + 1)}
      </div>
    );
  };
  return <figure aria-label={label} className="mx-auto w-full max-w-[520px]">{ring(0)}</figure>;
}

function Node({ icon: I, title, sub, tone = 'light', className = '' }: { icon: LucideIcon; title: string; sub?: string; tone?: 'light' | 'navy' | 'teal'; className?: string }) {
  const cls = tone === 'navy' ? 'bg-navy text-white ring-navy' : tone === 'teal' ? 'bg-accent-700 text-white ring-accent-700' : 'bg-white text-ink ring-brand-100';
  return (
    <div className={`rounded-2xl p-4 shadow-card ring-1 sm:p-5 ${cls} ${className}`}>
      <div className="flex items-center gap-3">
        <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${tone === 'light' ? 'bg-brand-50 text-brand' : 'bg-brand-gradient-vivid text-white'}`}><I className="h-5 w-5" aria-hidden="true" /></span>
        <p className="font-display text-[15.5px] font-bold leading-snug">{title}</p>
      </div>
      {sub && <p className={`mt-2.5 text-[13.5px] leading-snug ${tone === 'light' ? 'text-ink-muted' : 'text-white/75'}`}>{sub}</p>}
    </div>
  );
}

const Arrow = () => (
  <div className="flex items-center justify-center py-2 text-brand-500 lg:px-1 lg:py-0" aria-hidden="true">
    <ArrowDown className="h-5 w-5 lg:hidden" /><ArrowRight className="hidden h-5 w-5 lg:block" />
  </div>
);

/** Tenant isolation: companies → signed session → server checks → SQL Server RLS → only own rows. */
export function TenancyDiagram() {
  const t = useCopy();
  const tenants = [
    { n: t.tenantA, c: 'bg-brand', on: true },
    { n: t.tenantB, c: 'bg-amber-500', on: false },
    { n: t.tenantC, c: 'bg-violet-500', on: false },
  ];
  const rows = [0, 1, 2, 0, 2, 1, 0, 1];
  return (
    <figure aria-label={t.tenancyTitle} className="rounded-3xl bg-brand-gradient-soft p-4 ring-1 ring-brand-100 sm:p-8">
      <div className="grid items-center lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1.1fr)_auto_minmax(0,1fr)]">
        <div className="space-y-2">
          {tenants.map(x => (
            <div key={x.n} className={`flex items-center gap-2.5 rounded-xl bg-white px-3.5 py-2.5 ring-1 ${x.on ? 'shadow-card ring-2 ring-brand-400' : 'opacity-60 ring-slate-200'}`}>
              <span className={`h-2.5 w-2.5 rounded-full ${x.c}`} aria-hidden="true" />
              <Building2 className="h-4 w-4 text-ink-soft" aria-hidden="true" />
              <span className="text-[14px] font-semibold text-ink">{x.n}</span>
            </div>
          ))}
          <p className="flex items-center gap-1.5 pt-1 text-[12.5px] text-ink-muted"><KeyRound className="h-3.5 w-3.5 text-brand" aria-hidden="true" />{t.signedSession}</p>
        </div>
        <Arrow />
        <Node icon={ServerCog} title={t.appServer} sub={t.appServerSub} />
        <Arrow />
        <Node icon={Filter} title={t.rls} sub={t.rlsSub} tone="navy" />
        <Arrow />
        <div className="rounded-2xl bg-white p-4 shadow-card ring-1 ring-brand-100 sm:p-5">
          <p className="flex items-center gap-2 text-[13px] font-semibold text-ink"><Database className="h-4 w-4 text-brand" aria-hidden="true" />SQL Server</p>
          <ul className="mt-3 space-y-1" aria-hidden="true">
            {rows.map((r, i) => (
              <li key={i} className={`flex h-[18px] items-center gap-2 rounded px-2 ${r === 0 ? 'bg-brand-50 ring-1 ring-brand/30' : 'bg-slate-50'}`}>
                <span className={`h-1.5 w-1.5 rounded-full ${tenants[r].c} ${r ? 'opacity-40' : ''}`} />
                <span className={`h-1 flex-1 rounded ${r === 0 ? 'bg-brand-gradient-vivid' : 'bg-slate-200'}`} />
                {r !== 0 && <span className="text-[9px] font-bold text-slate-400">✕</span>}
              </li>
            ))}
          </ul>
          <p className="mt-3 flex items-start gap-1.5 text-[12.5px] font-semibold leading-snug text-accent-800"><ShieldCheck className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden="true" />{t.onlyOwn}</p>
        </div>
      </div>
    </figure>
  );
}

/** Data scope as nested levels: Full ⊃ Manager ⊃ Personal. */
export function ScopeNest() {
  const t = useCopy();
  const [a, b, c] = t.scopes;
  return (
    <figure aria-label={t.scopeLadder} className="rounded-3xl bg-white p-3 shadow-card ring-1 ring-brand-100 sm:p-4">
      <div className="rounded-2xl bg-brand-gradient-soft p-4 ring-1 ring-brand-200 sm:p-5">
        <p className="font-display text-[15px] font-bold text-brand-800">{a.t}</p><p className="text-[13px] text-ink-muted">{a.d}</p>
        <div className="mt-4 rounded-xl bg-white p-4 shadow-card ring-1 ring-brand-200 sm:p-5">
          <p className="font-display text-[15px] font-bold text-ink">{b.t}</p><p className="text-[13px] text-ink-muted">{b.d}</p>
          <div className="mt-4 rounded-lg bg-brand-gradient p-4 text-white shadow-glow">
            <p className="font-display text-[15px] font-bold">{c.t}</p><p className="text-[13px] text-white">{c.d}</p>
          </div>
        </div>
      </div>
    </figure>
  );
}
