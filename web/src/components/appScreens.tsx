/**
 * Code-built phone screens that mirror the layout of the real HROnline mobile app
 * (GPS check-in, personal timesheet, age & gender analytics). Sample data only: no real people, photos or IDs.
 * Everything is sized in `em`; set the font-size on the wrapper to scale (16px ≈ 218px wide).
 */
import { ArrowLeft, CalendarDays, Camera, CircleCheck, CircleHelp, Crosshair, LogIn, MapPin, MessageSquareText, Navigation, Percent, RefreshCw, SlidersHorizontal, UserRound, Cake } from 'lucide-react';
import type { ReactNode } from 'react';
import { useLocale } from '../i18n/context';

const T = {
  vi: {
    checkinTitle: 'CHẤM CÔNG', who: 'Nguyễn Văn A', role: 'Trưởng phòng', date: 'Thứ Hai, 28/12/2026', hasLoc: 'Đã có vị trí', acc: 'Sai số: ≈ 9 m', anywhere: 'Trong vùng cho phép',
    today: 'Lịch làm việc hôm nay', shift: 'Ca hành chính 8h', shiftTime: '08:30 - 17:30', applying: 'Đang áp dụng', noPhoto: 'Chưa có ảnh', needPhoto: 'Cần có ảnh để chấm công', takePhoto: 'Chụp ảnh',
    tsTitle: 'BẢNG CÔNG CÁ NHÂN', month: 'Tháng 12/2026', days: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'], ok: 'Đủ công', late: 'Đi trễ, về sớm', miss: 'Quên in/out', ua: 'UA: Vắng không lý do', wo: 'WO: Nghỉ tuần',
    info: 'Thông tin công', code: 'Mã chấm công: 0042', rows: [['Ngày vào làm', '02/03/2023'], ['Công thực tế', '19,5'], ['Đi trễ, về sớm', '2 lần']] as [string, string][],
    tabs: ['Dữ liệu', 'Tổng công', 'Chi tiết', 'Tăng ca', 'Phản ánh'],
    agTitle: 'Độ tuổi và giới tính', avg: 'Tuổi bình quân', avgM: 'Tuổi bình quân nam', avgF: 'Tuổi bình quân nữ', u30: 'Tỷ lệ dưới 30 tuổi', pyramid: 'Tháp tuổi', male: 'Nam', female: 'Nữ', from: 'Từ 55', under: 'Dưới 25',
    label: 'Minh hoạ màn hình ứng dụng HROnline với dữ liệu mẫu',
  },
  en: {
    checkinTitle: 'CHECK-IN', who: 'Nguyen Van A', role: 'Team lead', date: 'Monday, 28/12/2026', hasLoc: 'Location found', acc: 'Accuracy: ≈ 9 m', anywhere: 'Inside allowed area',
    today: 'Today’s schedule', shift: 'Office shift 8h', shiftTime: '08:30 - 17:30', applying: 'Active', noPhoto: 'No photo yet', needPhoto: 'A photo is required', takePhoto: 'Take photo',
    tsTitle: 'MY TIMESHEET', month: 'December 2026', days: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'], ok: 'Full day', late: 'Late / early', miss: 'Missed in/out', ua: 'UA: Unexcused absence', wo: 'WO: Weekly off',
    info: 'Attendance info', code: 'Clock ID: 0042', rows: [['Start date', '02/03/2023'], ['Days worked', '19.5'], ['Late / early', '2 times']] as [string, string][],
    tabs: ['Data', 'Summary', 'Details', 'Overtime', 'Feedback'],
    agTitle: 'Age and gender', avg: 'Average age', avgM: 'Average age, men', avgF: 'Average age, women', u30: 'Share under 30', pyramid: 'Age pyramid', male: 'Men', female: 'Women', from: '55+', under: 'Under 25',
    label: 'Illustration of HROnline app screens with sample data',
  },
};
type S = typeof T.vi;
const useT = () => T[useLocale().locale as 'vi' | 'en'] ?? T.vi;

export function PhoneFrame({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`w-[13.6em] shrink-0 rounded-[2.3em] bg-navy-900 p-[0.42em] shadow-[0_2.6em_4em_-1.6em_rgba(3,14,32,.55)] ring-1 ring-white/20 ${className}`}>
      <div className="relative h-[28em] overflow-hidden rounded-[1.95em] bg-[#F3F6FC] text-ink">
        <span className="absolute left-1/2 top-[0.45em] z-20 h-[0.95em] w-[4.2em] -translate-x-1/2 rounded-full bg-navy-900" />
        {children}
      </div>
    </div>
  );
}

function Bar({ title, left, right }: { title: string; left?: ReactNode; right?: ReactNode }) {
  return (
    <div className="relative overflow-hidden bg-[#2F6FE4] px-[0.8em] pb-[0.7em] pt-[1.9em] text-white">
      <span className="absolute -right-[2em] -top-[1em] h-[4em] w-[8em] rounded-full bg-white/10" />
      <div className="relative flex items-center gap-[0.5em]">
        <span className="w-[1.6em]">{left}</span>
        <span className="flex-1 whitespace-nowrap text-center text-[0.6em] font-semibold tracking-[0.01em]">{title}</span>
        <span className="flex w-[1.6em] justify-end">{right}</span>
      </div>
    </div>
  );
}

/* ── GPS check-in ─────────────────────────────────────────────────────────── */
export function CheckinScreen() {
  const t = useT();
  return (
    <PhoneFrame>
      <Bar title={t.checkinTitle} left={<ArrowLeft className="h-[1em] w-[1em]" />} right={<CircleHelp className="h-[1em] w-[1em]" />} />
      <div className="bg-[linear-gradient(#2F6FE4,#7FA6F0_70%,#F3F6FC)] px-[0.8em] pb-[1.6em] pt-[0.4em] text-white">
        <div className="flex items-center gap-[0.6em]">
          <span className="flex h-[2.3em] w-[2.3em] items-center justify-center rounded-full bg-white text-[0.8em] font-bold text-brand-700 ring-2 ring-white/70">NA</span>
          <div><p className="text-[0.74em] font-semibold leading-tight">{t.who}</p><p className="text-[0.56em] text-white/90">{t.role}</p></div>
        </div>
      </div>
      <div className="mx-[0.55em] -mt-[1.2em] flex rounded-[0.8em] bg-white p-[0.6em] shadow-[0_0.3em_0.8em_rgba(11,37,69,.08)]">
        <div className="flex-1 border-r border-line pr-[0.5em]">
          <p className="flex items-center gap-[0.3em] text-[0.48em] text-ink-muted"><CalendarDays className="h-[1.3em] w-[1.3em] text-brand-600" />{t.date}</p>
          <p className="mt-[0.1em] text-[1.85em] font-bold leading-none tracking-[-0.04em] tabular-nums">07:56</p>
        </div>
        <ul className="flex-1 space-y-[0.3em] pl-[0.5em] text-[0.46em] font-semibold">
          <li className="flex items-center gap-[0.35em] rounded-[0.6em] bg-[#E6F6EA] px-[0.5em] py-[0.35em] text-[#0E6F2F]"><MapPin className="h-[1.3em] w-[1.3em]" />{t.hasLoc}</li>
          <li className="flex items-center gap-[0.35em] px-[0.5em] text-ink-muted"><Crosshair className="h-[1.3em] w-[1.3em]" />{t.acc}</li>
          <li className="flex items-center gap-[0.35em] rounded-[0.6em] bg-[#E6F6EA] px-[0.5em] py-[0.35em] text-[#0E6F2F]"><CircleCheck className="h-[1.3em] w-[1.3em]" />{t.anywhere}</li>
        </ul>
      </div>
      <div className="relative mx-[0.55em] mt-[0.55em] h-[6em] overflow-hidden rounded-[0.8em] border border-line bg-[#EFEBE3]">
        <svg viewBox="0 0 200 90" className="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden="true">
          <path d="M-5 70 L60 95 M20 -5 Q60 30 50 95 M70 -5 Q95 40 140 60 Q170 72 205 66 M120 -5 L118 95 M150 10 Q170 30 205 28 M0 30 Q40 25 70 35" stroke="#fff" strokeWidth="6" fill="none" />
          <path d="M128 -5 L126 95" stroke="#F2E27D" strokeWidth="5" fill="none" />
          <path d="M-5 55 L45 95" stroke="#F2E27D" strokeWidth="4" fill="none" />
          <rect x="160" y="40" width="22" height="16" rx="2" fill="#D9CFC0" /><rect x="166" y="44" width="8" height="6" fill="#9ED39A" />
        </svg>
        <MapPin className="absolute left-[44%] top-[22%] h-[2em] w-[2em] fill-brand-600 text-white" strokeWidth={1.5} />
        <span className="absolute right-[0.4em] top-[0.4em] flex h-[1.5em] w-[1.5em] items-center justify-center rounded-[0.4em] bg-white shadow"><RefreshCw className="h-[0.9em] w-[0.9em] text-ink" /></span>
        <span className="absolute bottom-[0.4em] right-[0.4em] flex h-[1.5em] w-[1.5em] items-center justify-center rounded-[0.4em] bg-white shadow"><Navigation className="h-[0.9em] w-[0.9em] text-brand-600" /></span>
      </div>
      <p className="mx-[0.8em] mt-[0.6em] flex items-center gap-[0.35em] text-[0.56em] font-semibold"><CalendarDays className="h-[1.2em] w-[1.2em] text-brand-600" />{t.today}</p>
      <div className="mx-[0.55em] mt-[0.35em] flex items-center gap-[0.5em] rounded-[0.7em] border border-brand-500 bg-[#EEF4FD] px-[0.6em] py-[0.45em]">
        <span className="h-[0.8em] w-[0.8em] rounded-full border-[0.22em] border-brand-600 bg-white" />
        <div className="flex-1"><p className="text-[0.52em] font-semibold">{t.shift}</p><p className="text-[0.46em] text-ink-muted">{t.shiftTime}</p></div>
        <span className="rounded-[0.4em] bg-brand-100 px-[0.5em] py-[0.15em] text-[0.44em] font-semibold text-brand-700">{t.applying}</span>
      </div>
      <div className="mx-[0.55em] mt-[0.45em] flex items-center gap-[0.6em] rounded-[0.7em] border border-line bg-white p-[0.5em]">
        <span className="flex h-[2.6em] w-[2.6em] items-center justify-center rounded-[0.5em] border border-dashed border-ink-soft/50"><Camera className="h-[1.1em] w-[1.1em] text-ink-soft" /></span>
        <div className="flex-1"><p className="text-[0.52em] font-semibold">{t.noPhoto}</p><p className="text-[0.44em] text-ink-muted">{t.needPhoto}</p>
          <span className="mt-[0.3em] flex items-center justify-center gap-[0.3em] rounded-[0.5em] border border-line py-[0.25em] text-[0.46em]"><Camera className="h-[1.1em] w-[1.1em]" />{t.takePhoto}</span></div>
      </div>
      <div className="absolute inset-x-[0.55em] bottom-[0.6em] flex items-center justify-center gap-[0.4em] rounded-[0.8em] bg-[#2353D6] py-[0.55em] text-[0.74em] font-semibold text-white"><LogIn className="h-[1.1em] w-[1.1em]" />Check In</div>
    </PhoneFrame>
  );
}

/* ── Personal timesheet ───────────────────────────────────────────────────── */
type Cell = { d: number; k: 'ok' | 'late' | 'miss' | 'ua' | 'wo' | 'none'; a?: string; b?: string };
function month(): Cell[] {
  const late = new Set([14, 19]); const miss = new Set([23]);
  const ins = ['08:09', '08:10', '08:18', '08:22', '08:05', '08:15', '08:12', '08:20', '08:17', '08:09', '08:19', '08:11'];
  const outs = ['17:45', '17:51', '17:36', '17:50', '17:42', '17:46', '17:35', '17:40', '17:49', '17:46', '17:38', '17:42'];
  const cells: Cell[] = [{ d: 0, k: 'none' }];
  for (let d = 1; d <= 31; d++) {
    const dow = (d + 0) % 7; // 1 Dec 2026 is a Tuesday: index 1 in a Monday-first week
    if (dow === 6) { cells.push({ d, k: 'wo' }); continue; }
    if (d >= 26) { cells.push({ d, k: 'ua' }); continue; }
    if (miss.has(d)) { cells.push({ d, k: 'miss', a: '08:14' }); continue; }
    if (late.has(d)) { cells.push({ d, k: 'late', a: d === 14 ? '08:41' : '08:17', b: d === 14 ? '17:40' : '17:05' }); continue; }
    cells.push({ d, k: 'ok', a: ins[d % 12], b: outs[d % 12] });
  }
  return cells;
}
const tone: Record<Cell['k'], string> = { ok: 'bg-[#2DC463] text-ink', late: 'bg-[#F7B53B] text-ink', miss: 'bg-[#F79B9B] text-ink', ua: 'bg-[#E9EBEF] text-ink', wo: 'bg-[#E9EBEF] text-ink', none: '' };

export function TimesheetScreen() {
  const t = useT();
  return (
    <PhoneFrame>
      <Bar title={t.tsTitle} left={<span className="block h-[1em] w-[1em] rounded-[0.35em] border-[0.14em] border-white" />} right={<MessageSquareText className="h-[1em] w-[1em]" />} />
      <div className="mx-[0.5em] mt-[0.5em] flex items-center justify-between rounded-[0.7em] bg-white px-[0.6em] py-[0.4em] text-brand-600 shadow-sm">
        <span className="text-[0.7em]">‹</span><span className="flex items-center gap-[0.3em] text-[0.62em] font-semibold text-ink"><CalendarDays className="h-[1.2em] w-[1.2em] text-brand-600" />{t.month}</span><span className="text-[0.7em]">›</span>
      </div>
      <div className="mx-[0.5em] mt-[0.4em] rounded-[0.7em] bg-white p-[0.4em] shadow-sm">
        <div className="grid grid-cols-7 gap-[0.18em] text-center text-[0.42em] font-medium text-ink-muted">{t.days.map(d => <span key={d}>{d}</span>)}</div>
        <div className="mt-[0.2em] grid grid-cols-7 gap-[0.18em]">
          {month().map((c, i) => c.k === 'none' ? <span key={i} /> : (
            <span key={i} className="flex flex-col items-center">
              <span className="text-[0.36em] text-ink-muted">{String(c.d).padStart(2, '0')}</span>
              <span className={`flex h-[2.5em] w-full flex-col items-center justify-center rounded-[0.3em] text-[0.36em] font-semibold leading-[1.15] tabular-nums ${tone[c.k]}`}>
                {c.k === 'ua' ? 'UA' : c.k === 'wo' ? 'WO' : <>{c.a}{c.b && <span>{c.b}</span>}</>}
              </span>
            </span>
          ))}
        </div>
      </div>
      <ul className="mx-[0.7em] mt-[0.45em] flex flex-wrap gap-x-[0.7em] gap-y-[0.2em] text-[0.42em] text-ink-muted">
        {[['bg-[#2DC463]', t.ok], ['bg-[#F7B53B]', t.late], ['bg-[#F79B9B]', t.miss], ['bg-[#E9EBEF]', t.ua], ['bg-[#E9EBEF]', t.wo]].map(([c, l]) => <li key={l} className="flex items-center gap-[0.3em]"><span className={`h-[0.9em] w-[0.9em] rounded-[0.2em] ${c}`} />{l}</li>)}
      </ul>
      <div className="mx-[0.5em] mt-[0.45em] rounded-[0.7em] bg-white px-[0.6em] py-[0.35em] text-[0.46em] shadow-sm">
        <p className="flex items-center justify-between border-b border-line pb-[0.3em] font-semibold"><span>{t.info}</span><span className="rounded-[0.4em] bg-brand-50 px-[0.5em] font-normal text-ink-muted">{t.code}</span></p>
        {t.rows.map(([k, v]) => <p key={k} className="flex justify-between border-b border-line/70 py-[0.3em] last:border-0"><span className="text-ink-muted">{k}</span><span className="font-semibold tabular-nums">{v}</span></p>)}
      </div>
      <div className="absolute inset-x-0 bottom-0 flex justify-around border-t border-line bg-white px-[0.3em] pb-[0.7em] pt-[0.4em]">
        {t.tabs.map((x, i) => <span key={x} className={`rounded-[0.5em] px-[0.35em] py-[0.15em] text-[0.4em] ${i === 1 ? 'bg-brand-50 font-semibold text-brand-700' : 'text-ink-soft'}`}>{x}</span>)}
      </div>
    </PhoneFrame>
  );
}

/* ── Age & gender analytics ───────────────────────────────────────────────── */
const PYR: [string, number, number][] = [['from', 2, 1], ['50 - 54', 9, 7], ['45 - 49', 38, 31], ['40 - 44', 62, 58], ['35 - 39', 55, 60], ['30 - 34', 51, 47], ['25 - 29', 44, 40], ['under', 9, 12]];
function Kpi({ icon, tint, label, value }: { icon: ReactNode; tint: string; label: string; value: string }) {
  return (
    <div className="rounded-[0.7em] bg-white p-[0.5em] shadow-sm">
      <div className="flex items-center gap-[0.35em]"><span className={`flex h-[1.5em] w-[1.5em] shrink-0 items-center justify-center rounded-full ${tint}`}>{icon}</span><span className="text-[0.42em] leading-tight text-ink-muted">{label}</span></div>
      <p className="mt-[0.15em] text-[1.05em] font-bold tabular-nums">{value}</p>
    </div>
  );
}
export function AgeGenderScreen() {
  const t = useT();
  const max = 65;
  return (
    <PhoneFrame>
      <div className="relative overflow-hidden bg-[#2F6FE4] px-[0.8em] pb-[0.7em] pt-[1.9em] text-white">
        <div className="flex items-center gap-[0.5em]"><ArrowLeft className="h-[1em] w-[1em]" /><span className="flex-1 whitespace-nowrap text-[0.58em] font-semibold">{t.agTitle}</span><CircleHelp className="h-[0.9em] w-[0.9em]" /><SlidersHorizontal className="h-[0.9em] w-[0.9em]" /><RefreshCw className="h-[0.9em] w-[0.9em]" /></div>
      </div>
      <div className="grid grid-cols-2 gap-[0.35em] p-[0.5em]">
        <Kpi icon={<Cake className="h-[0.8em] w-[0.8em] text-brand-600" />} tint="bg-brand-50" label={t.avg} value="35,8" />
        <Kpi icon={<UserRound className="h-[0.8em] w-[0.8em] text-emerald-600" />} tint="bg-emerald-50" label={t.avgM} value="36,2" />
        <Kpi icon={<UserRound className="h-[0.8em] w-[0.8em] text-rose-500" />} tint="bg-rose-50" label={t.avgF} value="35,3" />
        <Kpi icon={<Percent className="h-[0.8em] w-[0.8em] text-violet-600" />} tint="bg-violet-50" label={t.u30} value="20,6%" />
      </div>
      <div className="mx-[0.5em] rounded-[0.7em] bg-white p-[0.55em] shadow-sm">
        <p className="border-b border-line pb-[0.35em] text-[0.56em] font-semibold">{t.pyramid}</p>
        <div className="mt-[0.45em] space-y-[0.22em]">
          {PYR.map(([k, m, f]) => (
            <div key={k} className="grid grid-cols-[2.6em_1fr_1fr] items-center">
              <span className="text-right text-[0.4em] text-ink-muted" style={{ paddingRight: '0.8em' }}>{k === 'from' ? t.from : k === 'under' ? t.under : k}</span>
              <span className="flex justify-end"><span className="flex h-[0.95em] items-center rounded-l-[0.2em] bg-[#2C7BE5] pl-[0.25em] text-[0.36em] font-semibold text-white" style={{ width: `${(m / max) * 100}%` }}>{m > 30 ? m : ''}</span></span>
              <span className="flex"><span className="flex h-[0.95em] items-center justify-end rounded-r-[0.2em] bg-[#F37A33] pr-[0.25em] text-[0.36em] font-semibold text-white" style={{ width: `${(f / max) * 100}%` }}>{f > 30 ? f : ''}</span></span>
            </div>
          ))}
        </div>
        <div className="mt-[0.45em] flex gap-[0.9em] text-[0.42em] text-ink-muted"><span className="flex items-center gap-[0.3em]"><span className="h-[0.9em] w-[0.9em] rounded-[0.2em] bg-[#2C7BE5]" />{t.male}</span><span className="flex items-center gap-[0.3em]"><span className="h-[0.9em] w-[0.9em] rounded-[0.2em] bg-[#F37A33]" />{t.female}</span></div>
      </div>
      <div className="mx-[0.5em] mt-[0.4em] flex h-[4.4em] items-end justify-center overflow-hidden rounded-t-[0.7em] bg-white pt-[0.5em]">
        <svg viewBox="0 0 100 50" className="h-[3.6em]" aria-hidden="true"><path d="M10 50 A40 40 0 0 1 50 10" stroke="#F37A33" strokeWidth="14" fill="none" /><path d="M50 10 A40 40 0 0 1 90 50" stroke="#2C7BE5" strokeWidth="14" fill="none" /><text x="50" y="47" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0B2545">526</text></svg>
      </div>
    </PhoneFrame>
  );
}

/** Three app screens side by side; one accessible label for the group. */
export function AppScreensTrio({ className = '' }: { className?: string }) {
  const t = useT();
  return (
    <div role="img" aria-label={t.label} className={className}>
      <div aria-hidden="true" className="flex items-end justify-center gap-[1.2em]">
        <div className="hidden translate-y-[1.5em] sm:block"><TimesheetScreen /></div>
        <CheckinScreen />
        <div className="hidden translate-y-[1.5em] sm:block"><AgeGenderScreen /></div>
      </div>
    </div>
  );
}
export type { S as AppScreenStrings };
