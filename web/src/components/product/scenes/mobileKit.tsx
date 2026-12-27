/**
 * Phone variant (below `sm`) of the code-built hero scenes (module and industry pages).
 * The desktop scenes scale with their column (1em = width / 40), which makes their text 4–6 px on a phone.
 * This variant is laid out in px instead: one app panel with a few rows and one floating card, all text >= 12 px.
 * Decorative markup only: the wrapping element carries role="img" and the label.
 */
import type { ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';

export type MTone = 'ok' | 'wait' | 'warn' | 'info' | 'muted';
export interface MRow { t: string; s?: string; who?: string; v?: string; p?: number; tone?: MTone; badge?: string; chips?: { c: string; cls: string }[]; hl?: boolean }
export interface MFloat { icon: ReactNode; t: string; s?: string; badge?: string; tone?: MTone }

const badgeTone: Record<MTone, string> = {
  ok: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
  wait: 'bg-amber-50 text-amber-900 ring-amber-200',
  warn: 'bg-rose-50 text-rose-800 ring-rose-200',
  info: 'bg-brand-50 text-brand-800 ring-brand-200',
  muted: 'bg-slate-100 text-ink-muted ring-slate-200',
};
const barTone: Record<MTone, string> = { ok: 'bg-emerald-500', wait: 'bg-amber-500', warn: 'bg-rose-500', info: 'bg-brand-500', muted: 'bg-slate-400' };
const avTone = ['bg-brand-100 text-brand-800', 'bg-mint text-accent-800', 'bg-amber-100 text-amber-900', 'bg-violet-100 text-violet-800', 'bg-rose-100 text-rose-800'];
const initials = (n: string) => n.split(' ').filter(Boolean).slice(-2).map(w => w[0]).join('').toUpperCase();
const shadow = 'shadow-[0_2px_6px_rgba(11,37,69,.06),0_22px_40px_-18px_rgba(11,37,69,.35)]';

export const MBadge = ({ tone = 'info', children }: { tone?: MTone; children: ReactNode }) => (
  <span className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-2 py-0.5 text-[12px] font-semibold leading-[1.35] ring-1 ring-inset ${badgeTone[tone]}`}>{children}</span>
);

export function MobileScene({ crumb, title, tabs, action, rows, foot, float, glow = 'bg-brand-50', bar = 'bg-brand-500' }: {
  crumb: string; title: string; tabs?: string[]; action?: string; rows: MRow[]; foot?: ReactNode; float?: MFloat; glow?: string; bar?: string;
}) {
  return (
    <div className="relative px-1 pb-1 pt-1">
      <div className={`pointer-events-none absolute -right-6 top-6 h-56 w-56 rounded-full opacity-70 blur-3xl ${glow}`} />
      <div className={`relative overflow-hidden rounded-2xl border border-line bg-white text-ink ${shadow}`}>
        <div className="flex items-center gap-1.5 border-b border-line bg-canvas px-3.5 py-2.5">
          {['bg-rose-300', 'bg-amber-300', 'bg-emerald-300'].map(c => <span key={c} className={`h-2 w-2 shrink-0 rounded-full ${c}`} />)}
          <span className="ml-2 flex min-w-0 items-center gap-1 text-[12px] text-ink-muted"><span className="font-semibold text-brand-700">HROnline</span><ChevronRight className="h-3 w-3 shrink-0" /><span className="truncate">{crumb}</span></span>
        </div>
        <div className={`p-3.5 ${float ? 'pb-12' : ''}`}>
          <div className="flex items-start gap-2">
            <p className="min-w-0 flex-1 text-[15px] font-bold leading-snug tracking-[-0.01em]">{title}</p>
            {action && <span className="shrink-0 rounded-lg bg-brand-600 px-2.5 py-1 text-[12px] font-semibold text-white">{action}</span>}
          </div>
          {tabs && <div className="mt-2.5 flex gap-1.5 overflow-hidden">{tabs.map((t, i) => <span key={t} className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-[12px] font-semibold ${i === 0 ? 'bg-brand-600 text-white' : 'bg-canvas text-ink-muted'}`}>{t}</span>)}</div>}
          <ul className="mt-3 space-y-2">
            {rows.map((r, i) => (
              <li key={i} className={`rounded-xl border px-3 py-2.5 ${r.hl ? 'border-rose-200 bg-rose-50/70' : 'border-line'}`}>
                <div className="flex items-center gap-2.5">
                  {r.who && <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[12px] font-bold ${avTone[i % avTone.length]}`}>{initials(r.who)}</span>}
                  <span className="min-w-0 flex-1 leading-tight">
                    <span className="block truncate text-[13.5px] font-semibold">{r.t}</span>
                    {r.s && <span className="mt-0.5 block truncate text-[12px] text-ink-muted">{r.s}</span>}
                  </span>
                  {(r.v || r.badge) && <span className={`flex shrink-0 items-end gap-1 ${r.v && r.badge ? 'flex-col' : 'items-center'}`}>
                    {r.v && <span className="text-[13px] font-semibold tabular-nums">{r.v}</span>}
                    {r.badge && <MBadge tone={r.tone}>{r.badge}</MBadge>}
                  </span>}
                </div>
                {r.chips && <div className="mt-2 flex gap-1">{r.chips.map((c, j) => <span key={j} className={`flex h-6 min-w-0 flex-1 items-center justify-center rounded-md text-[12px] font-semibold ${c.cls}`}>{c.c}</span>)}</div>}
                {r.p !== undefined && <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-canvas"><span style={{ width: `${Math.min(100, r.p)}%` }} className={`block h-full rounded-full ${r.tone ? barTone[r.tone] : bar}`} /></span>}
              </li>
            ))}
          </ul>
          {foot && <div className="mt-2.5 text-[12px] text-ink-muted">{foot}</div>}
        </div>
      </div>
      {float && (
        <div className="float-slow relative z-10 -mt-9 ml-auto mr-1 w-[84%]">
          <div className={`rounded-2xl border border-line bg-white p-3 text-ink ${shadow}`}>
            <div className="flex items-start gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-mint text-accent-700 [&>svg]:h-[18px] [&>svg]:w-[18px]">{float.icon}</span>
              <span className="min-w-0 flex-1 leading-tight">
                <span className="block text-[13.5px] font-semibold">{float.t}</span>
                {float.s && <span className="mt-1 block text-[12px] leading-snug text-ink-muted">{float.s}</span>}
                {float.badge && <span className="mt-1.5 block"><MBadge tone={float.tone}>{float.badge}</MBadge></span>}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
