import { Ban, CircleSlash, FileSignature, KeyRound, OctagonX, PenLine, Send, ShieldCheck, Trash2, UserCheck, Wallet } from 'lucide-react';
import type { AgentMode } from '../../content/types';
import { useLocale } from '../../i18n/context';
import { useCopy } from './copy';

export const modeOrder: AgentMode[] = ['off', 'assist', 'semi', 'auto'];

/**
 * The four real run modes (ai.AgentSetting.Mode 0–3) as a ladder. "Off" is the default and is marked so;
 * the tag under each mode only restates the mode's own text (report only / needs approval / internal reminders only).
 */
export function ModeLadder({ compact = false }: { compact?: boolean }) {
  const { c } = useLocale();
  const t = useCopy();
  const h = c.pages.agentsHub;
  const tag: Record<AgentMode, string> = { off: t.noAction, assist: t.reportOnly, semi: t.needsApproval, auto: t.lowRisk };
  return (
    <ol className={`grid gap-3 ${compact ? 'grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-2 lg:grid-cols-4 lg:items-end'}`}>
      {modeOrder.map((m, i) => (
        <li key={m} className={`relative flex flex-col rounded-2xl p-5 ring-1 ${m === 'off' ? 'bg-white ring-2 ring-navy' : 'bg-white ring-slate-200'} ${compact ? '' : ['lg:min-h-[248px]', 'lg:min-h-[276px]', 'lg:min-h-[304px]', 'lg:min-h-[332px]'][i]}`}>
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-end gap-[3px]" aria-hidden="true">
              {[0, 1, 2].map(j => <span key={j} className={`w-2 rounded-sm ${j < i ? 'bg-accent-600' : 'bg-slate-200'}`} style={{ height: 8 + j * 4 }} />)}
            </span>
            {m === 'off'
              ? <span className="rounded-full bg-navy px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">{t.defaultMode}</span>
              : <span className="font-mono text-[11.5px] text-ink-soft">{t.level} {i}</span>}
          </div>
          <h3 className={`mt-4 font-display font-bold text-ink ${compact ? 'text-[16px]' : 'text-[19px]'}`}>{h.modes[m].name}</h3>
          {!compact && <p className="mt-2 flex-1 text-[14.5px] leading-[1.6] text-ink-muted">{h.modes[m].text}</p>}
          <span className={`mt-4 inline-flex w-fit items-center gap-1.5 rounded-md px-2 py-1 text-[12px] font-semibold ${m === 'semi' ? 'bg-amber-50 text-amber-800 ring-1 ring-amber-200' : 'bg-canvas text-ink-muted ring-1 ring-slate-200'}`}>
            {m === 'semi' && <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />}{tag[m]}
          </span>
        </li>
      ))}
    </ol>
  );
}

/**
 * The 8-step run loop. Desktop: a ring of nodes around a logged core, the approval step marked as the human gate.
 * Mobile: a vertical sequence with a loop-back note. Positions are computed (no window access, SSR-safe).
 */
export function RunLoop() {
  const { c } = useLocale();
  const t = useCopy();
  const steps = c.pages.agentsHub.pipeline;
  const gate = 3; // "Phê duyệt / Approval"
  const R = 42; // % radius
  return (
    <div>
      {/* desktop ring */}
      <div className="relative mx-auto hidden aspect-square w-full max-w-[640px] lg:block" aria-hidden="true">
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
          <defs>
            <marker id="rl-arrow" viewBox="0 0 6 6" refX="3" refY="3" markerWidth="3" markerHeight="3" orient="auto"><path d="M0 0 6 3 0 6z" fill="rgba(90,205,192,.9)" /></marker>
          </defs>
          <circle cx="50" cy="50" r={R} fill="none" stroke="rgba(255,255,255,.12)" strokeWidth=".35" />
          {steps.map((_, i) => {
            const a0 = (i / steps.length) * 2 * Math.PI - Math.PI / 2 + 0.2, a1 = ((i + 1) / steps.length) * 2 * Math.PI - Math.PI / 2 - 0.2;
            const p = (a: number) => `${(50 + R * Math.cos(a)).toFixed(2)} ${(50 + R * Math.sin(a)).toFixed(2)}`;
            return <path key={i} d={`M ${p(a0)} A ${R} ${R} 0 0 1 ${p(a1)}`} fill="none" stroke="rgba(90,205,192,.55)" strokeWidth=".45" markerEnd="url(#rl-arrow)" />;
          })}
          <circle cx="50" cy="50" r="19" fill="rgba(255,255,255,.03)" stroke="rgba(255,255,255,.10)" strokeWidth=".3" strokeDasharray="1 1" />
        </svg>
        <div className="absolute left-1/2 top-1/2 w-[34%] -translate-x-1/2 -translate-y-1/2 text-center">
          <ShieldCheck className="mx-auto h-7 w-7 text-accent-300" />
          <p className="mt-2 font-display text-[15px] font-bold leading-snug text-white">{t.loopCenter}</p>
          <p className="mt-1 text-[12.5px] leading-snug text-white/55">{t.loopCenterSub}</p>
        </div>
        {steps.map((s, i) => {
          const a = (i / steps.length) * 2 * Math.PI - Math.PI / 2;
          const x = 50 + R * Math.cos(a), y = 50 + R * Math.sin(a);
          const isGate = i === gate;
          return (
            <div key={s.title} className="absolute w-[25%] -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%`, top: `${y}%` }}>
              <div className={`rounded-xl px-3 py-2.5 text-center backdrop-blur ${isGate ? 'bg-accent-700 ring-2 ring-accent-300/60 shadow-[0_0_0_6px_rgba(0,164,152,.12)]' : 'bg-navy-700/95 ring-1 ring-white/15'}`}>
                <p className={`font-mono text-[10.5px] ${isGate ? 'text-white/80' : 'text-accent-300'}`}>{String(i + 1).padStart(2, '0')}</p>
                <p className="mt-0.5 flex items-center justify-center gap-1.5 font-display text-[14px] font-bold text-white">{isGate && <UserCheck className="h-3.5 w-3.5" />}{s.title}</p>
                <p className={`mt-0.5 text-[11.5px] leading-snug ${isGate ? 'text-white/85' : 'text-white/55'}`}>{s.text}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* list: the accessible version on every screen, the visual version below lg */}
      <ol className="relative space-y-0 lg:sr-only">
        {steps.map((s, i) => {
          const isGate = i === gate;
          return (
            <li key={s.title} className="relative flex gap-4 pb-5 last:pb-0">
              {i < steps.length - 1 && <span className="absolute left-[19px] top-10 h-[calc(100%-36px)] w-px bg-white/15" aria-hidden="true" />}
              <span className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-mono text-[12.5px] ${isGate ? 'bg-accent-700 text-white ring-4 ring-accent-500/20' : 'bg-navy-700 text-accent-300 ring-1 ring-white/15'}`}>
                {isGate ? <UserCheck className="h-4 w-4" aria-hidden="true" /> : String(i + 1).padStart(2, '0')}
              </span>
              <div className={`flex-1 rounded-xl px-4 py-3 ${isGate ? 'bg-accent-700/25 ring-1 ring-accent-300/40' : 'bg-white/[0.04] ring-1 ring-white/10'}`}>
                <p className="font-display text-[15.5px] font-bold text-white">{s.title}{isGate && <span className="ml-2 text-[12px] font-semibold text-accent-300">· {t.humanGate}</span>}</p>
                <p className="mt-0.5 text-[14px] leading-snug text-white/65">{s.text}</p>
              </div>
            </li>
          );
        })}
      </ol>
      <p className="mt-5 flex items-center gap-2 text-[13px] text-white/50 lg:hidden"><span aria-hidden="true">↺</span>{t.loopBack}</p>
    </div>
  );
}

const neverIcons = [UserCheck, FileSignature, Wallet, PenLine, Trash2, Send];

/** Hard limits of every agent + the emergency stop. */
export function SafetyPanel({ extra }: { extra?: string }) {
  const { c } = useLocale();
  const t = useCopy();
  const guards = c.pages.agentsHub.guards;
  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
      <div className="rounded-2xl bg-white/[0.04] p-6 ring-1 ring-white/10 sm:p-8">
        <h3 className="flex items-center gap-2.5 font-display text-[19px] font-bold text-white"><Ban className="h-5 w-5 text-accent-300" aria-hidden="true" />{t.neverTitle}</h3>
        {extra && <p className="mt-3 flex max-w-[65ch] gap-2.5 text-[15px] leading-relaxed text-white/80"><CircleSlash className="mt-1 h-4 w-4 shrink-0 text-accent-300" aria-hidden="true" />{extra}</p>}
        <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {t.never.map((n, i) => {
            const I = neverIcons[i];
            return (
              <li key={n} className="flex items-center gap-3 rounded-xl bg-navy-900/60 px-4 py-3 ring-1 ring-white/10">
                <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 text-white/70">
                  <I className="h-4 w-4" aria-hidden="true" />
                  <span className="absolute h-px w-7 rotate-[-45deg] bg-red-400" aria-hidden="true" />
                </span>
                <span className="text-[14.5px] font-medium text-white/90">{n}</span>
              </li>
            );
          })}
        </ul>
        <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-6">
          {guards.slice(1).map(g => <li key={g} className="flex gap-2.5 text-[14.5px] leading-relaxed text-white/70"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent-300" aria-hidden="true" />{g}</li>)}
        </ul>
      </div>
      <div className="flex flex-col rounded-2xl bg-gradient-to-b from-red-500/[0.10] to-transparent p-6 ring-1 ring-red-300/25 sm:p-8">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-red-600 text-white shadow-[0_0_0_6px_rgba(220,38,38,.18)]"><OctagonX className="h-7 w-7" aria-hidden="true" /></span>
        <h3 className="mt-5 font-display text-[20px] font-bold text-white">{t.stopTitle}</h3>
        <p className="mt-2 max-w-[48ch] text-[15px] leading-relaxed text-white/75">{t.stopText}</p>
        <span className="min-h-6 flex-1" aria-hidden="true" />
        <p className="inline-flex w-fit items-center gap-2 rounded-lg bg-white/[0.06] px-3 py-2 text-[13px] font-semibold text-white/85 ring-1 ring-white/15"><KeyRound className="h-4 w-4 text-accent-300" aria-hidden="true" />{t.reauth}</p>
      </div>
    </div>
  );
}
