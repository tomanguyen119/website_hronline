import { BarChart3, Bell, Briefcase, CalendarCheck, CalendarClock, CalendarDays, Check, CircleDollarSign, ClipboardList, Clock4, Contact, FileClock, FilePlus2, Globe, Home, Layers, LayoutGrid, MapPin, Menu, Plus, ScanLine, Settings, TrendingUp, UserRound, Wallet } from 'lucide-react';
import { useLocale } from '../../i18n/context';

/**
 * Home hero visual: an illustrative product scene composed in code (no screenshot), sample data only.
 * Everything is sized in `em` and the `.scene` font-size is container width / 40, so the whole scene scales with its column.
 */
type Scene = ReturnType<typeof useScene>;
function useScene() { return useLocale().c.pages.home.hero.scene; }

const card = 'rounded-[1.1em] border border-white/70 bg-white text-ink shadow-[0_0.2em_0.5em_rgba(11,37,69,.08),0_2.2em_3.6em_-1.4em_rgba(5,20,45,.55)]';

function PayslipCard({ s, pos = 'absolute left-0 top-[6.2em] w-[20.5em]' }: { s: Scene; pos?: string }) {
  const rows = [
    { label: s.gross, value: s.grossValue, tone: 'text-ink' },
    { label: s.insurance, value: s.insuranceValue, tone: 'text-ink-muted' },
    { label: s.pit, value: s.pitValue, tone: 'text-ink-muted' },
  ];
  return (
    <div className={`${card} ${pos} p-[1.25em]`}>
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

/** Phone: mirrors the layout of the real HROnline mobile home screen (sample person, initials instead of a photo). */
function PhoneCheckin({ s, pos = 'absolute right-[0.4em] top-0' }: { s: Scene; pos?: string }) {
  const a = s.app;
  const quick = [
    { Icon: UserRound, c: 'text-brand-500', t: a.profile },
    { Icon: CalendarClock, c: 'text-amber-500', t: a.timesheet },
    { Icon: CircleDollarSign, c: 'text-emerald-500', t: a.payslip },
    { Icon: Contact, c: 'text-rose-500', t: a.contacts },
  ];
  const apps = [
    { Icon: CalendarCheck, bg: 'bg-[#E3F8F3] text-accent-600', t: a.leave },
    { Icon: FilePlus2, bg: 'bg-[#E8F5FC] text-brand-600', t: a.addTime },
    { Icon: Clock4, bg: 'bg-[#E9F7EC] text-emerald-600', t: a.overtime },
    { Icon: Briefcase, bg: 'bg-[#FDECEC] text-rose-500', t: a.trip },
    { Icon: Layers, bg: 'bg-[#F1ECFD] text-violet-600', t: a.course },
    { Icon: FileClock, bg: 'bg-[#E8F5FC] text-brand-600', t: a.exam },
    { Icon: BarChart3, bg: 'bg-[#E9F7EC] text-emerald-600', t: a.report },
    { Icon: Plus, bg: 'border border-dashed border-line text-ink-soft', t: a.more },
  ];
  return (
    <div className={`${pos} w-[13.6em] rounded-[2.3em] bg-navy-900 p-[0.42em] shadow-[0_2.6em_4em_-1.6em_rgba(3,14,32,.7)] ring-1 ring-white/20`}>
      <div className="relative overflow-hidden rounded-[1.95em] bg-[#F7F9FC] text-ink">
        <span className="absolute left-1/2 top-[0.5em] z-10 h-[1.05em] w-[4.4em] -translate-x-1/2 rounded-full bg-navy-900" />
        <div className="relative overflow-hidden rounded-b-[1.2em] bg-[#2563D6] px-[0.9em] pb-[2.4em] pt-[2.1em] text-white">
          <span className="absolute -bottom-[1.2em] -right-[2em] h-[3.2em] w-[12em] -rotate-12 rounded-full bg-[#6C63F0]/45" />
          <div className="relative flex items-center justify-between">
            <LayoutGrid className="h-[1.1em] w-[1.1em]" />
            <span className="flex gap-[0.7em]"><ScanLine className="h-[1.1em] w-[1.1em]" /><Settings className="h-[1.1em] w-[1.1em]" /></span>
          </div>
          <div className="relative mt-[0.8em] flex items-center gap-[0.7em]">
            <span className="relative flex h-[2.9em] w-[2.9em] shrink-0 items-center justify-center rounded-full bg-white text-[0.95em] font-bold text-brand-700 ring-[0.18em] ring-white/70">NA
              <span className="absolute bottom-[0.05em] right-[0.05em] h-[0.7em] w-[0.7em] rounded-full bg-emerald-500 ring-2 ring-white" /></span>
            <div className="min-w-0 border-l border-white/40 pl-[0.7em]">
              <p className="text-[0.62em] text-white">{a.hello}</p>
              <p className="text-[0.86em] font-semibold leading-tight">{s.employee}</p>
              <span className="mt-[0.25em] inline-block whitespace-nowrap rounded-full bg-white/20 px-[0.6em] py-[0.1em] text-[0.55em]">{a.role}</span>
            </div>
          </div>
        </div>
        <div className="relative mx-[0.6em] -mt-[1.6em] grid grid-cols-4 rounded-[0.8em] bg-white py-[0.55em] shadow-[0_0.3em_0.8em_rgba(11,37,69,.08)]">
          {quick.map(({ Icon, c, t }) => <span key={t} className="flex flex-col items-center gap-[0.25em]"><Icon className={`h-[1.15em] w-[1.15em] ${c}`} /><span className="text-[0.5em] text-ink-muted">{t}</span></span>)}
        </div>
        <div className="mx-[0.6em] mt-[0.55em] flex items-center gap-[0.5em] rounded-[0.7em] border border-brand-100 bg-[#EEF4FD] px-[0.6em] py-[0.5em]">
          <ClipboardList className="h-[1.05em] w-[1.05em] shrink-0 text-brand-600" />
          <span className="flex-1 text-[0.55em] leading-snug">{a.tasksPre} <b className="text-rose-600">5</b> {a.tasksPost}</span>
          <span className="text-[0.5em] font-semibold text-brand-700">{a.seeAll} ›</span>
        </div>
        <div className="mx-[0.6em] mt-[0.55em] flex items-center justify-between rounded-[0.7em] bg-[#0E7A33] px-[0.75em] py-[0.6em] text-white">
          <span className="flex items-center gap-[0.45em] text-[0.78em] font-semibold"><MapPin className="h-[1.1em] w-[1.1em]" />Check In</span>
          <span className="border-l border-white/50 pl-[0.6em] text-[0.7em] font-semibold tabular-nums">{s.checkinTime}</span>
        </div>
        <div className="grid grid-cols-4 gap-x-[0.3em] gap-y-[0.55em] px-[0.6em] pb-[0.7em] pt-[0.7em]">
          {apps.map(({ Icon, bg, t }) => <span key={t} className="flex flex-col items-center gap-[0.25em]"><span className={`flex h-[2.1em] w-[2.1em] items-center justify-center rounded-[0.6em] ${bg}`}><Icon className="h-[1.05em] w-[1.05em]" /></span><span className="text-center text-[0.48em] leading-tight text-ink">{t}</span></span>)}
        </div>
        <div className="flex justify-around border-t border-line bg-white px-[0.4em] pb-[0.6em] pt-[0.45em] text-ink-soft">
          {[Menu, Globe, Home, CalendarDays, Bell].map((I, i) => <I key={i} className={`h-[1em] w-[1em] ${i === 2 ? 'text-brand-600' : ''}`} />)}
        </div>
      </div>
    </div>
  );
}

function ApprovalCard({ s, pos = 'absolute left-[2.6em] top-[25.2em] w-[21.5em]' }: { s: Scene; pos?: string }) {
  return (
    <div className={`${card} ${pos} flex items-center gap-[0.8em] p-[1em]`}>
      <span className="flex h-[2.6em] w-[2.6em] shrink-0 items-center justify-center rounded-[0.75em] bg-mint text-accent-700"><CalendarCheck className="h-[1.35em] w-[1.35em]" /></span>
      <span className="min-w-0 flex-1 leading-tight">
        <span className="block text-[0.9em] font-semibold">{s.leave}</span>
        <span className="mt-[0.2em] block text-[0.74em] font-medium text-ink-muted">{s.leaveWho}</span>
        <span className="block text-[0.74em] text-ink-soft">{s.leaveDetail}</span>
      </span>
      <span className="inline-flex shrink-0 items-center gap-[0.3em] rounded-full bg-accent-50 px-[0.65em] py-[0.32em] text-[0.72em] font-semibold text-accent-700 ring-1 ring-accent-200"><Check className="h-[1.1em] w-[1.1em]" strokeWidth={3} />{s.approved}</span>
    </div>
  );
}

function HeadcountCard({ s }: { s: Scene }) {
  const bars = [52, 58, 63, 70, 82, 100];
  return (
    <div className={`${card} absolute right-0 top-[22.6em] w-[15.2em] p-[1.05em]`}>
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
    <>
    {/* Phones: the full scene would shrink below readable size, so show two cards at a fixed, legible scale instead. */}
    <div className="relative mx-auto w-full max-w-[420px] pb-2 text-[15px] min-[380px]:text-[16px] sm:hidden" role="img" aria-label={s.label}>
      <div aria-hidden="true">
        <PayslipCard s={s} pos="relative w-full" />
        <ApprovalCard s={s} pos="relative -mt-[0.6em] ml-[1.2em] w-[calc(100%-1.2em)]" />
      </div>
    </div>
    <div className="scene-wrap relative mx-auto hidden w-full max-w-[660px] sm:block" role="img" aria-label={s.label}>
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
    </>
  );
}

/** Stand-alone phone check-in (promo band). Font size sets the scale: 16px → about 218px wide. */
export function CheckinPhoneVisual({ className = '' }: { className?: string }) {
  const s = useScene();
  return <div className={`text-[16px] ${className}`} aria-hidden="true"><PhoneCheckin s={s} pos="relative" /></div>;
}
