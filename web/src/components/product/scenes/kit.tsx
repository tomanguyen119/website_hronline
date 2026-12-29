/**
 * Building blocks for the code-built module hero scenes (product/scenes/moduleHero.tsx).
 * Sized in `em`: `.scene` sets 1em = container width / 40 (index.css), so a scene scales with its column.
 * Purely decorative markup: the wrapping figure carries role="img" and a label; everything inside is aria-hidden.
 */
import type { CSSProperties, ReactNode } from 'react';
import { BarChart3, Bell, ChevronRight, ClipboardList, Clock4, Home, Search, Users, Wallet } from 'lucide-react';

export type Tone = 'ok' | 'wait' | 'warn' | 'info' | 'muted';
const badgeTone: Record<Tone, string> = {
  ok: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
  wait: 'bg-amber-50 text-amber-800 ring-amber-200',
  warn: 'bg-rose-50 text-rose-800 ring-rose-200',
  info: 'bg-brand-50 text-brand-800 ring-brand-200',
  muted: 'bg-slate-100 text-ink-muted ring-slate-200',
};
/** Absolute size (relative to the scene width), so a badge looks the same inside any text size. */
export const fs = (n: number): CSSProperties => ({ fontSize: `calc(100cqw / 40 * ${n})` });

export const Badge = ({ tone, children }: { tone: Tone; children: ReactNode }) => (
  <span style={fs(0.56)} className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-[0.6em] py-[0.15em] font-semibold ring-1 ring-inset ${badgeTone[tone]}`}>{children}</span>
);

const avatarTone = ['bg-brand-100 text-brand-800', 'bg-mint text-accent-800', 'bg-amber-100 text-amber-900', 'bg-violet-100 text-violet-800', 'bg-rose-100 text-rose-800'];
export const initials = (name: string) => name.split(' ').filter(Boolean).slice(-2).map(w => w[0]).join('').toUpperCase();
export const Av = ({ n, i = 0, size = 1.8 }: { n: string; i?: number; size?: number }) => (
  <span style={{ ...fs(size * 0.34), width: `calc(100cqw / 40 * ${size})`, height: `calc(100cqw / 40 * ${size})` }}
    className={`flex shrink-0 items-center justify-center rounded-full font-bold ${avatarTone[i % avatarTone.length]}`}>{initials(n)}</span>
);

export const cardShadow = 'shadow-[0_0.2em_0.5em_rgba(11,37,69,.06),0_1.6em_3em_-1.2em_rgba(11,37,69,.35)]';

/** Desktop app window: top bar with breadcrumb, left rail, title row with optional tabs and action button. */
export function Win({ crumb, title, tabs, action, children, className = '', pad = true }: {
  crumb: string; title: string; tabs?: string[]; action?: string; children: ReactNode; className?: string; pad?: boolean;
}) {
  const rail = [Home, Users, Clock4, Wallet, ClipboardList, BarChart3];
  return (
    <div className={`absolute overflow-hidden rounded-[1.1em] border border-line bg-white text-ink ${cardShadow} ${className}`}>
      <div className="flex items-center gap-[0.4em] border-b border-line bg-canvas px-[0.9em] py-[0.55em]">
        {['bg-rose-300', 'bg-amber-300', 'bg-emerald-300'].map(c => <span key={c} className={`h-[0.55em] w-[0.55em] rounded-full ${c}`} />)}
        <span className="ml-[0.8em] flex min-w-0 items-center gap-[0.3em] text-[0.6em] text-ink-muted"><span className="font-semibold text-brand-700">HROnline</span><ChevronRight className="h-[1em] w-[1em] shrink-0" /><span className="truncate">{crumb}</span></span>
        <span className="ml-auto flex items-center gap-[0.5em] text-ink-soft"><Search className="h-[0.85em] w-[0.85em]" /><Bell className="h-[0.85em] w-[0.85em]" /></span>
      </div>
      <div className="flex">
        <div className="flex w-[2.5em] shrink-0 flex-col items-center gap-[0.85em] border-r border-line py-[0.9em] text-ink-soft">
          {rail.map((I, i) => <I key={i} className={`h-[0.95em] w-[0.95em] ${i === 0 ? 'text-brand-600' : ''}`} />)}
        </div>
        <div className={`min-w-0 flex-1 ${pad ? 'p-[0.9em]' : ''}`}>
          <div className={`flex items-center gap-[0.6em] ${pad ? '' : 'px-[0.9em] pt-[0.9em]'}`}>
            <p className="min-w-0 flex-1 truncate text-[0.88em] font-bold tracking-[-0.01em]">{title}</p>
            {action && <span className="shrink-0 rounded-[0.5em] bg-brand-600 px-[0.8em] py-[0.35em] text-[0.58em] font-semibold text-white">{action}</span>}
          </div>
          {tabs && <div className={`mt-[0.55em] flex gap-[0.3em] border-b border-line ${pad ? '' : 'px-[0.9em]'}`}>{tabs.map((t, i) => <span key={t} className={`-mb-px whitespace-nowrap border-b-2 px-[0.5em] pb-[0.35em] text-[0.58em] font-semibold ${i === 0 ? 'border-brand-600 text-brand-700' : 'border-transparent text-ink-muted'}`}>{t}</span>)}</div>}
          <div className={pad ? 'mt-[0.7em]' : ''}>{children}</div>
        </div>
      </div>
    </div>
  );
}

/** Floating detail card over the window. */
export function Float({ icon, title, sub, children, className, dark = false }: { icon?: ReactNode; title: string; sub?: string; children?: ReactNode; className: string; dark?: boolean }) {
  return (
    <div className={`absolute rounded-[1em] border p-[0.85em] ${dark ? 'border-white/10 bg-navy text-white' : 'border-line bg-white text-ink'} ${cardShadow} ${className}`}>
      <div className="flex items-start gap-[0.6em]">
        {icon && <span className={`flex h-[2em] w-[2em] shrink-0 items-center justify-center rounded-[0.6em] ${dark ? 'bg-white/10 text-accent-300' : 'bg-mint text-accent-700'}`}>{icon}</span>}
        <span className="min-w-0 leading-tight"><span className="block text-[0.76em] font-semibold">{title}</span>{sub && <span className={`mt-[0.2em] block text-[0.62em] ${dark ? 'text-white/70' : 'text-ink-muted'}`}>{sub}</span>}</span>
      </div>
      {children}
    </div>
  );
}

/** A small phone in the scene (app bar in brand blue, list content). */
export function Phone({ title, sub, children, className = '' }: { title: string; sub?: string; children: ReactNode; className?: string }) {
  return (
    <div className={`absolute w-[11.6em] rounded-[1.9em] bg-navy-900 p-[0.36em] shadow-[0_2em_3em_-1.4em_rgba(3,14,32,.6)] ring-1 ring-white/20 ${className}`}>
      <div className="relative h-[21.5em] overflow-hidden rounded-[1.6em] bg-[#F3F6FC] text-ink">
        <span className="absolute left-1/2 top-[0.4em] z-10 h-[0.8em] w-[3.6em] -translate-x-1/2 rounded-full bg-navy-900" />
        <div className="bg-brand-700 px-[0.8em] pb-[0.7em] pt-[1.7em] text-white">
          <p className="text-[0.7em] font-bold uppercase tracking-[0.04em]">{title}</p>
          {sub && <p className="mt-[0.15em] text-[0.56em] text-white">{sub}</p>}
        </div>
        <div className="space-y-[0.45em] p-[0.6em]">{children}</div>
      </div>
    </div>
  );
}

/** A white card row inside the phone. */
export const PhoneCard = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div className={`rounded-[0.7em] bg-white p-[0.55em] shadow-[0_0.1em_0.3em_rgba(11,37,69,.06)] ${className}`}>{children}</div>
);

/** Progress bar. */
export const Bar = ({ p, tone = 'brand' }: { p: number; tone?: 'brand' | 'accent' | 'amber' | 'rose' }) => {
  const c = { brand: 'bg-brand-500', accent: 'bg-accent-500', amber: 'bg-amber-400', rose: 'bg-rose-400' }[tone];
  return <span className="block h-[0.42em] overflow-hidden rounded-full bg-canvas"><span style={{ width: `${Math.min(p, 100)}%` }} className={`block h-full rounded-full ${c}`} /></span>;
};
