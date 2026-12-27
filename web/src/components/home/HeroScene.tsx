import { CalendarCheck, Check, MapPin, ScanFace, TrendingUp, Wallet } from 'lucide-react';
import { useLocale } from '../../i18n/context';
import { LogoMark } from '../Logo';

/**
 * Home hero visual: an illustrative product scene composed in code (no screenshot), sample data only.
 * Everything is sized in `em` and the `.scene` font-size is container width / 40, so the whole scene scales with its column.
 */
type Scene = ReturnType<typeof useScene>;
function useScene() { return useLocale().c.pages.home.hero.scene; }

const card = 'absolute rounded-[1.1em] border border-white/70 bg-white text-ink shadow-[0_0.2em_0.5em_rgba(11,37,69,.08),0_2.2em_3.6em_-1.4em_rgba(5,20,45,.55)]';

function PayslipCard({ s }: { s: Scene }) {
  const rows = [
    { label: s.gross, value: s.grossValue, tone: 'text-ink' },
    { label: s.insurance, value: s.insuranceValue, tone: 'text-ink-muted' },
    { label: s.pit, value: s.pitValue, tone: 'text-ink-muted' },
  ];
  return (
    <div className={`${card} left-0 top-[6.2em] w-[20.5em] p-[1.25em]`}>
      <div className="flex items-center gap-[0.7em]">
        <span className="flex h-[2.4em] w-[2.4em] items-center justify-center rounded-full bg-brand-100 text-[0.95em] font-semibold text-brand-700">NA</span>
        <span className="min-w-0 flex-1 leading-tight">
          <span className="block text-[0.95em] font-semibold">{s.employee}</span>
          <span className="block text-[0.78em] text-ink-soft">{s.role}</span>
        </span>
        <span className="rounded-full bg-canvas px-[0.6em] py-[0.25em] text-[0.68em] font-medium text-ink-soft ring-1 ring-line">{s.sample}</span>
      </div>
      <p className="mt-[1.1em] flex items-center gap-[0.45em] text-[0.74em] font-semibold uppercase tracking-[0.08em] text-brand-700"><Wallet className="h-[1.15em] w-[1.15em]" />{s.payslip}</p>
      <dl className="mt-[0.6em] space-y-[0.45em] text-[0.84em]">
        {rows.map(r => (
          <div key={r.label} className="flex items-baseline justify-between gap-[1em]">
            <dt className="min-w-0 truncate text-ink-muted">{r.label}</dt><dd className={`shrink-0 font-medium tabular-nums ${r.tone}`}>{r.value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-[0.9em] border-t border-dashed border-line pt-[0.8em]">
        <div className="flex items-end justify-between gap-[1em]">
          <span className="text-[0.84em] font-medium text-ink-muted">{s.net}</span>
          <span className="text-[1.65em] font-bold leading-none tracking-[-0.03em] tabular-nums">{s.netValue}</span>
        </div>
        <div className="mt-[0.85em] flex h-[0.42em] overflow-hidden rounded-full bg-canvas">
          <span className="w-[88.5%] bg-accent-500" /><span className="w-[10.5%] bg-brand-500" /><span className="w-[1%] bg-navy" />
        </div>
      </div>
    </div>
  );
}

function PhoneCheckin({ s }: { s: Scene }) {
  return (
    <div className="absolute right-[0.4em] top-0 w-[13.6em] rounded-[2.3em] bg-navy-900 p-[0.42em] shadow-[0_2.6em_4em_-1.6em_rgba(3,14,32,.7)] ring-1 ring-white/20">
      <div className="relative overflow-hidden rounded-[1.95em] bg-white text-ink">
        <span className="absolute left-1/2 top-[0.5em] z-10 h-[1.05em] w-[4.4em] -translate-x-1/2 rounded-full bg-navy-900" />
        <div className="bg-[linear-gradient(135deg,#1E62A8_0%,#2878C8_55%,#00A99D_120%)] px-[1.05em] pb-[1.3em] pt-[2.1em] text-white">
          <div className="flex items-center justify-between">
            <LogoMark inverted className="h-[1.35em] w-[1.35em]" />
            <span className="text-[0.7em] font-medium text-white/90">07:58</span>
          </div>
          <p className="mt-[0.9em] text-[0.72em] text-white/90">{s.greeting},</p>
          <p className="text-[0.95em] font-semibold leading-tight">{s.employee}</p>
        </div>
        <div className="-mt-[0.8em] rounded-t-[1.1em] bg-white px-[1.05em] pb-[1.1em] pt-[1.3em] text-center">
          <span className="relative mx-auto flex h-[5.2em] w-[5.2em] items-center justify-center rounded-full bg-mint">
            <span className="absolute inset-[0.55em] rounded-full bg-accent-500 shadow-[0_0.6em_1.2em_-0.4em_rgba(0,169,157,.8)]" />
            <Check className="relative h-[2.3em] w-[2.3em] text-white" strokeWidth={3} />
          </span>
          <p className="mt-[0.8em] text-[0.74em] font-medium text-accent-700">{s.checkin}</p>
          <p className="text-[2.2em] font-bold leading-none tracking-[-0.04em] tabular-nums">{s.checkinTime}</p>
          <ul className="mt-[1em] space-y-[0.5em] text-left text-[0.72em] text-ink-muted">
            <li className="flex items-center gap-[0.55em] rounded-[0.7em] bg-canvas px-[0.7em] py-[0.55em]"><MapPin className="h-[1.25em] w-[1.25em] shrink-0 text-brand-600" />{s.place}</li>
            <li className="flex items-center gap-[0.55em] rounded-[0.7em] bg-canvas px-[0.7em] py-[0.55em]"><ScanFace className="h-[1.25em] w-[1.25em] shrink-0 text-brand-600" />{s.face}</li>
          </ul>
          <p className="mt-[0.8em] text-[0.66em] text-ink-soft">{s.shift}</p>
          <div className="mt-[1em] flex justify-around border-t border-line pt-[0.7em]">
            {[0, 1, 2, 3].map(i => <span key={i} className={`h-[0.5em] w-[1.6em] rounded-full ${i === 0 ? 'bg-brand-600' : 'bg-line'}`} />)}
          </div>
        </div>
      </div>
    </div>
  );
}

function ApprovalCard({ s }: { s: Scene }) {
  return (
    <div className={`${card} left-[3.4em] top-[25.4em] flex w-[20em] items-center gap-[0.8em] p-[1em]`}>
      <span className="flex h-[2.6em] w-[2.6em] shrink-0 items-center justify-center rounded-[0.75em] bg-mint text-accent-700"><CalendarCheck className="h-[1.35em] w-[1.35em]" /></span>
      <span className="min-w-0 flex-1 leading-tight">
        <span className="block text-[0.9em] font-semibold">{s.leave} – {s.leaveWho}</span>
        <span className="mt-[0.2em] block truncate text-[0.74em] text-ink-soft">{s.leaveDetail}</span>
      </span>
      <span className="inline-flex shrink-0 items-center gap-[0.3em] rounded-full bg-accent-50 px-[0.65em] py-[0.32em] text-[0.72em] font-semibold text-accent-700 ring-1 ring-accent-200"><Check className="h-[1.1em] w-[1.1em]" strokeWidth={3} />{s.approved}</span>
    </div>
  );
}

function HeadcountCard({ s }: { s: Scene }) {
  const bars = [52, 58, 63, 70, 82, 100];
  return (
    <div className={`${card} right-0 top-[22.6em] w-[15.2em] p-[1.05em]`}>
      <p className="text-[0.74em] font-medium text-ink-soft">{s.headcount}</p>
      <div className="mt-[0.2em] flex items-center gap-[0.6em]">
        <span className="text-[1.75em] font-bold leading-none tracking-[-0.03em] tabular-nums">{s.headcountValue}</span>
        <span className="inline-flex items-center gap-[0.25em] rounded-full bg-brand-50 px-[0.55em] py-[0.2em] text-[0.68em] font-semibold text-brand-700"><TrendingUp className="h-[1.1em] w-[1.1em]" />{s.delta}</span>
      </div>
      <div className="mt-[0.9em] flex h-[4.2em] items-end gap-[0.55em]">
        {bars.map((h, i) => <span key={i} style={{ height: `${h}%` }} className={`flex-1 rounded-t-[0.35em] ${i === bars.length - 1 ? 'bg-brand-600' : 'bg-brand-200'}`} />)}
      </div>
      <div className="mt-[0.35em] flex gap-[0.55em] text-center text-[0.6em] text-ink-soft">{s.months.map(m => <span key={m} className="flex-1">{m}</span>)}</div>
    </div>
  );
}

export function HeroScene() {
  const s = useScene();
  return (
    <div className="scene-wrap relative mx-auto w-full max-w-[600px]" role="img" aria-label={s.label}>
      <div className="scene relative h-[31.6em]" aria-hidden="true">
        {/* App-window silhouette for depth */}
        <div className="absolute left-[2.4em] top-[2.2em] h-[24em] w-[27em] rounded-[1.4em] bg-white/[0.07] ring-1 ring-inset ring-white/15">
          <div className="flex items-center gap-[0.4em] border-b border-white/10 px-[1em] py-[0.8em]">
            {[0, 1, 2].map(i => <span key={i} className="h-[0.55em] w-[0.55em] rounded-full bg-white/25" />)}
            <span className="ml-[1em] h-[0.55em] w-[9em] rounded-full bg-white/10" />
          </div>
          <div className="grid grid-cols-[5em_1fr] gap-[1em] p-[1em]">
            <div className="space-y-[0.7em]">{[70, 90, 60, 80, 55].map((w, i) => <span key={i} style={{ width: `${w}%` }} className="block h-[0.5em] rounded-full bg-white/[0.12]" />)}</div>
            <div className="grid grid-cols-3 gap-[0.6em]">{[0, 1, 2].map(i => <span key={i} className="h-[3em] rounded-[0.6em] bg-white/[0.08]" />)}</div>
          </div>
        </div>
        <div className="float-slower"><PhoneCheckin s={s} /></div>
        <div className="float-slow"><PayslipCard s={s} /></div>
        <div className="float-mid"><HeadcountCard s={s} /></div>
        <div className="float-slow"><ApprovalCard s={s} /></div>
      </div>
    </div>
  );
}

/** Stand-alone phone check-in (used by the promo band). */
export function CheckinPhoneVisual({ className = '' }: { className?: string }) {
  const s = useScene();
  return (
    <div className={`scene-wrap ${className}`} aria-hidden="true">
      <div className="scene relative h-[28.6em]"><div className="absolute inset-0 [&>div]:!right-auto [&>div]:!left-1/2 [&>div]:-translate-x-1/2"><PhoneCheckin s={s} /></div></div>
    </div>
  );
}
