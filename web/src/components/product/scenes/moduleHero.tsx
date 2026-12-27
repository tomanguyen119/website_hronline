/**
 * Module hero scenes (v3.1): one code-built product illustration per module, sample data only, no real people.
 * Each scene is composed from a few parametrised bodies (table, kanban, gantt, booking grid, 9-box, builders…)
 * and the kit in ./kit.tsx: a desktop window, an optional floating card and, where the feature exists on mobile, a phone.
 */
import type { ReactNode } from 'react';
import {
  AlertTriangle, ArrowRight, BarChart3, CalendarDays, Car, Check, CheckCircle2, ClipboardList, Download, FileSignature,
  FileText, FolderOpen, GitBranch, GripVertical, Hash, History, ListChecks, MapPin, Megaphone, MessageSquare, MousePointer2, Package, PieChart,
  RotateCcw, ShieldCheck, Sparkles, Table2, Type, Upload, Users, Wallet, CalendarClock, ToggleRight, LineChart,
} from 'lucide-react';
import type { SolutionKey } from '../../../i18n/routes';
import { useLocale } from '../../../i18n/context';
import { CheckinScreen } from '../../appScreens';
import { IllustrationNote, ModuleScene } from '../../moduleScenes';
import { ModuleMobileScene } from './moduleMobile';
import { Av, Badge, Bar, Float, Phone, PhoneCard, Win, fs, type Tone } from './kit';

const NAMES = { vi: ['Nguyễn Văn A', 'Trần Thị B', 'Lê Văn C', 'Phạm Thị D', 'Hoàng Văn E', 'Võ Thị F'], en: ['Nguyen Van A', 'Tran Thi B', 'Le Van C', 'Pham Thi D', 'Hoang Van E', 'Vo Thi F'] };
function useData() {
  const { locale } = useLocale();
  const vi = locale !== 'en';
  return { vi, N: vi ? NAMES.vi : NAMES.en, L: (a: string, b: string) => (vi ? a : b) };
}
const ic = 'h-[1.05em] w-[1.05em]';

/* ── Bodies ───────────────────────────────────────────────────────────────── */

type Col = { t: string; r?: boolean };
type TRow = { cells: ReactNode[]; tone?: 'warn' | 'now'; note?: ReactNode };
/** Data table; a `warn` row is highlighted and can carry a note line underneath. */
function Table({ cols, rows, tmpl, foot }: { cols: Col[]; rows: TRow[]; tmpl: string; foot?: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-[0.6em] border border-line">
      <div className="grid gap-[0.4em] bg-canvas px-[0.6em] py-[0.45em] text-[0.54em] font-semibold uppercase tracking-[0.04em] text-ink-muted" style={{ gridTemplateColumns: tmpl }}>
        {cols.map(c => <span key={c.t} className={`truncate ${c.r ? 'text-right' : ''}`}>{c.t}</span>)}
      </div>
      {rows.map((r, j) => (
        <div key={j} className={`border-t ${r.tone === 'warn' ? 'border-rose-200 bg-rose-50/70' : r.tone === 'now' ? 'border-brand-200 bg-brand-50/60' : 'border-line'}`}>
          <div className="grid items-center gap-[0.4em] px-[0.6em] py-[0.42em] text-[0.62em]" style={{ gridTemplateColumns: tmpl }}>
            {r.cells.map((c, i) => <span key={i} className={`flex min-w-0 items-center ${cols[i]?.r ? 'justify-end tabular-nums' : ''}`}>{c}</span>)}
          </div>
          {r.note && <div className="flex items-center gap-[0.4em] px-[0.6em] pb-[0.45em] text-[0.56em] font-medium text-rose-800"><AlertTriangle className="h-[1.1em] w-[1.1em] shrink-0" />{r.note}</div>}
        </div>
      ))}
      {foot && <div className="border-t border-line bg-canvas px-[0.6em] py-[0.45em] text-[0.6em] font-semibold">{foot}</div>}
    </div>
  );
}
const Who = ({ n, i, sub }: { n: string; i: number; sub?: string }) => (
  <span className="flex min-w-0 items-center gap-[0.45em]"><Av n={n} i={i} size={1.5} /><span className="min-w-0 leading-tight"><span className="block truncate font-medium">{n}</span>{sub && <span className="block truncate text-[0.88em] text-ink-muted">{sub}</span>}</span></span>
);

function Kanban({ cols }: { cols: { t: string; tone: string; cards: { a: string; t: string; s?: string; tone?: Tone; score?: number }[] }[] }) {
  return (
    <div className="grid gap-[0.45em]" style={{ gridTemplateColumns: `repeat(${cols.length}, minmax(0,1fr))` }}>
      {cols.map((col, ci) => (
        <div key={col.t} className="rounded-[0.6em] bg-canvas p-[0.4em]">
          <p className="flex items-center gap-[0.35em] px-[0.15em] text-[0.56em] font-semibold text-ink-muted"><span className={`h-[0.6em] w-[0.6em] rounded-full ${col.tone}`} /><span className="truncate">{col.t}</span><span className="ml-auto tabular-nums">{col.cards.length}</span></p>
          <div className="mt-[0.4em] space-y-[0.35em]">
            {col.cards.map((c, i) => (
              <div key={i} className={`rounded-[0.5em] border bg-white p-[0.4em] ${ci === 2 && i === 0 ? 'border-brand-300 ring-[0.15em] ring-brand-100' : 'border-line'}`}>
                <div className="flex items-center gap-[0.35em]"><Av n={c.a} i={i + ci} size={1.35} /><p className="min-w-0 truncate text-[0.56em] font-semibold">{c.a}</p></div>
                <p className="mt-[0.25em] truncate text-[0.52em] text-ink-muted">{c.t}</p>
                <div className="mt-[0.3em] flex items-center justify-between gap-[0.3em]">
                  {c.score !== undefined ? <span className="flex gap-[0.12em]">{[0, 1, 2, 3, 4].map(k => <span key={k} className={`h-[0.42em] w-[0.42em] rounded-full ${k < c.score! ? 'bg-amber-400' : 'bg-slate-200'}`} />)}</span> : <span />}
                  {c.s && <Badge tone={c.tone ?? 'muted'}>{c.s}</Badge>}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/** Gantt chart: label column + day grid, bars, a milestone, a dependency link and the "today" line. */
function Gantt({ days, rows, today }: { days: string[]; rows: { t: string; a: string; s: number; d: number; tone: string; ms?: boolean; dep?: boolean; p?: number }[]; today: number }) {
  const n = days.length;
  return (
    <div className="rounded-[0.6em] border border-line">
      <div className="grid border-b border-line bg-canvas" style={{ gridTemplateColumns: `9.5em repeat(${n}, minmax(0,1fr))` }}>
        <span className="px-[0.6em] py-[0.4em] text-[0.54em] font-semibold uppercase tracking-[0.04em] text-ink-muted">&nbsp;</span>
        {days.map((d, i) => <span key={i} className={`py-[0.4em] text-center text-[0.52em] font-semibold tabular-nums ${i === today ? 'text-brand-700' : 'text-ink-muted'}`}>{d}</span>)}
      </div>
      <div className="relative">
        <span className="pointer-events-none absolute bottom-0 top-0 z-10 w-[0.12em] bg-rose-400" style={{ left: `calc(9.5em + (100% - 9.5em) * ${(today + 0.5) / n})` }} />
        {rows.map((r, j) => (
          <div key={j} className="relative grid items-center border-b border-line last:border-0" style={{ gridTemplateColumns: `9.5em repeat(${n}, minmax(0,1fr))` }}>
            <span className="flex min-w-0 items-center gap-[0.35em] px-[0.6em] py-[0.42em]"><Av n={r.a} i={j} size={1.3} /><span className="truncate text-[0.56em] font-medium">{r.t}</span></span>
            {days.map((_, i) => <span key={i} className={`h-full border-l border-line/60 ${i % 7 >= 5 ? 'bg-canvas/70' : ''}`} />)}
            <span className="absolute top-1/2 -translate-y-1/2" style={{ left: `calc(9.5em + (100% - 9.5em) * ${r.s / n})`, width: r.ms ? undefined : `calc((100% - 9.5em) * ${r.d / n})` }}>
              {r.ms
                ? <span className="block h-[0.8em] w-[0.8em] rotate-45 rounded-[0.12em] bg-navy" />
                : <span className={`relative block h-[0.95em] overflow-hidden rounded-[0.35em] ${r.tone}`}>{r.p !== undefined && <span style={{ width: `${r.p}%` }} className="absolute inset-y-0 left-0 bg-black/15" />}</span>}
              {r.dep && <span className="absolute -left-[0.9em] top-1/2 h-px w-[0.9em] -translate-y-1/2 bg-ink-soft"><span className="absolute -right-[0.05em] -top-[0.18em] border-y-[0.2em] border-l-[0.3em] border-y-transparent border-l-ink-soft" /></span>}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Weekly booking grid: resources (rooms, vehicles) × days. */
function Booking({ days, rows }: { days: string[]; rows: { r: string; car?: boolean; cells: ([string, string, number] | null)[] }[] }) {
  const tone = ['bg-brand-100 text-brand-900 border-brand-300', 'bg-mint text-accent-800 border-accent-300', 'bg-amber-50 text-amber-900 border-amber-300'];
  return (
    <div className="overflow-hidden rounded-[0.6em] border border-line">
      <div className="grid bg-canvas" style={{ gridTemplateColumns: `6.4em repeat(${days.length}, minmax(0,1fr))` }}>
        <span />
        {days.map(d => <span key={d} className="border-l border-line py-[0.4em] text-center text-[0.54em] font-semibold text-ink-muted">{d}</span>)}
      </div>
      {rows.map(r => (
        <div key={r.r} className="grid border-t border-line" style={{ gridTemplateColumns: `6.4em repeat(${days.length}, minmax(0,1fr))` }}>
          <span className="flex min-w-0 items-center gap-[0.35em] px-[0.5em] text-[0.58em] font-semibold">{r.car ? <Car className="h-[1.1em] w-[1.1em] shrink-0 text-accent-700" /> : <Users className="h-[1.1em] w-[1.1em] shrink-0 text-brand-600" />}<span className="truncate">{r.r}</span></span>
          {r.cells.map((c, i) => (
            <span key={i} className="min-h-[2.7em] border-l border-line p-[0.2em]">
              {c && <span className={`block h-full rounded-[0.35em] border-l-[0.2em] px-[0.3em] py-[0.2em] ${tone[c[2]]}`}><span className="block text-[0.48em] font-bold tabular-nums">{c[0]}</span><span className="block truncate text-[0.48em]">{c[1]}</span></span>}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

/** Roster / timesheet grid with coded cells. */
const cellTone: Record<string, string> = {
  S: 'bg-brand-100 text-brand-800', C: 'bg-mint text-accent-800', Đ: 'bg-navy text-white', N: 'bg-navy text-white', P: 'bg-amber-100 text-amber-900', L: 'bg-amber-100 text-amber-900',
  '-': 'bg-slate-50 text-ink-soft', '✓': 'bg-emerald-50 text-emerald-800', '?': 'bg-rose-100 text-rose-800', T: 'bg-violet-100 text-violet-800', O: 'bg-violet-100 text-violet-800',
};
function Grid({ days, rows, legend, hl }: { days: string[]; rows: { who: string; cells: string[] }[]; legend: [string, string][]; hl?: [number, number] }) {
  return (
    <div>
      <div className="grid gap-[0.22em]" style={{ gridTemplateColumns: `7em repeat(${days.length}, minmax(0,1fr))` }}>
        <span />
        {days.map((d, i) => <span key={i} className="text-center text-[0.52em] font-semibold text-ink-muted">{d}</span>)}
        {rows.map((r, j) => (
          <div key={r.who} className="contents">
            <span className="flex min-w-0 items-center gap-[0.35em] text-[0.58em] font-medium"><Av n={r.who} i={j} size={1.4} /><span className="truncate">{r.who}</span></span>
            {r.cells.map((c, i) => <span key={i} className={`flex h-[1.75em] items-center justify-center rounded-[0.3em] text-[0.54em] font-bold ${cellTone[c] ?? cellTone['-']} ${hl && hl[0] === j && hl[1] === i ? 'ring-[0.18em] ring-rose-400' : ''}`}>{c}</span>)}
          </div>
        ))}
      </div>
      <div className="mt-[0.65em] flex flex-wrap gap-x-[0.9em] gap-y-[0.3em] text-[0.54em] text-ink-muted">
        {legend.map(([k, l]) => <span key={k} className="flex items-center gap-[0.35em]"><span className={`flex h-[1.4em] w-[1.4em] items-center justify-center rounded-[0.25em] text-[0.9em] font-bold ${cellTone[k]}`}>{k}</span>{l}</span>)}
      </div>
    </div>
  );
}

function List({ items }: { items: { icon?: ReactNode; who?: string; t: string; s: string; status?: string; tone?: Tone; right?: ReactNode }[] }) {
  return (
    <ul className="space-y-[0.4em]">
      {items.map((it, i) => (
        <li key={i} className="flex items-center gap-[0.55em] rounded-[0.6em] border border-line px-[0.55em] py-[0.45em]">
          {it.who ? <Av n={it.who} i={i} size={1.8} /> : <span className="flex h-[1.8em] w-[1.8em] shrink-0 items-center justify-center rounded-[0.5em] bg-brand-50 text-brand-700">{it.icon}</span>}
          <span className="min-w-0 flex-1 leading-tight"><span className="block truncate text-[0.64em] font-semibold">{it.t}</span><span className="mt-[0.15em] block truncate text-[0.56em] text-ink-muted">{it.s}</span></span>
          {it.right}{it.status && <Badge tone={it.tone ?? 'muted'}>{it.status}</Badge>}
        </li>
      ))}
    </ul>
  );
}

function Steps({ steps }: { steps: { t: string; s: string; st: 'done' | 'now' | 'next' }[] }) {
  return (
    <ol className="mt-[0.6em] space-y-[0.4em]">
      {steps.map((x, i) => (
        <li key={i} className="relative flex items-center gap-[0.5em]">
          <span className={`flex h-[1.6em] w-[1.6em] shrink-0 items-center justify-center rounded-full text-[0.58em] font-bold ${x.st === 'done' ? 'bg-accent-500 text-white' : x.st === 'now' ? 'bg-brand-600 text-white ring-[0.25em] ring-brand-100' : 'bg-canvas text-ink-muted ring-1 ring-line'}`}>{x.st === 'done' ? <Check className="h-[1em] w-[1em]" strokeWidth={3} /> : i + 1}</span>
          <span className="min-w-0 leading-tight"><span className="block truncate text-[0.6em] font-semibold">{x.t}</span><span className="block truncate text-[0.52em] text-ink-muted">{x.s}</span></span>
        </li>
      ))}
    </ol>
  );
}

function Feed({ posts }: { posts: { a: string; t: string; meta: string; tag?: string; tone?: Tone; poll?: [string, number][] }[] }) {
  return (
    <ul className="space-y-[0.45em]">
      {posts.map((p, i) => (
        <li key={i} className="rounded-[0.6em] border border-line p-[0.55em]">
          <div className="flex items-center gap-[0.45em]"><Av n={p.a} i={i} size={1.7} /><span className="min-w-0 flex-1 truncate text-[0.6em] font-semibold">{p.a}</span>{p.tag && <Badge tone={p.tone ?? 'info'}>{p.tag}</Badge>}</div>
          <p className="mt-[0.35em] text-[0.62em] leading-snug">{p.t}</p>
          {p.poll && <div className="mt-[0.4em] space-y-[0.3em]">{p.poll.map(([o, v], k) => <div key={o} className="relative overflow-hidden rounded-[0.4em] border border-line px-[0.5em] py-[0.25em] text-[0.56em]"><span style={{ width: `${v}%` }} className={`absolute inset-y-0 left-0 ${k === 0 ? 'bg-brand-100' : 'bg-canvas'}`} /><span className="relative flex justify-between"><span>{o}</span><b className="tabular-nums">{v}%</b></span></div>)}</div>}
          <p className="mt-[0.3em] text-[0.54em] text-ink-muted">{p.meta}</p>
        </li>
      ))}
    </ul>
  );
}

/** Drag-and-drop builder: palette | canvas | properties. Used by no-code (form fields) and analytics (chart widgets). */
function Builder({ palette, canvas, props }: { palette: { icon: ReactNode; t: string }[]; canvas: ReactNode; props: { t: string; rows: [string, ReactNode][] } }) {
  return (
    <div className="grid grid-cols-[6.4em_minmax(0,1fr)_7.6em] gap-[0.5em]">
      <div className="space-y-[0.3em] rounded-[0.6em] bg-canvas p-[0.4em]">
        {palette.map((p, i) => <div key={i} className="flex items-center gap-[0.35em] rounded-[0.4em] border border-line bg-white px-[0.4em] py-[0.32em] text-[0.54em] font-medium"><span className="text-brand-700">{p.icon}</span><span className="truncate">{p.t}</span><GripVertical className="ml-auto h-[1em] w-[1em] shrink-0 text-ink-soft" /></div>)}
      </div>
      <div className="min-w-0">{canvas}</div>
      <div className="rounded-[0.6em] border border-line p-[0.5em]">
        <p className="text-[0.56em] font-bold uppercase tracking-[0.04em] text-ink-muted">{props.t}</p>
        <dl className="mt-[0.4em] space-y-[0.4em]">{props.rows.map(([k, v]) => <div key={k}><dt className="text-[0.5em] text-ink-muted">{k}</dt><dd className="mt-[0.1em] text-[0.56em] font-medium">{v}</dd></div>)}</dl>
      </div>
    </div>
  );
}
const Field = ({ l, v, sel = false }: { l: string; v: string; sel?: boolean }) => (
  <div className={`rounded-[0.45em] p-[0.35em] ${sel ? 'bg-brand-50 ring-[0.12em] ring-brand-400' : ''}`}>
    <p className="text-[0.52em] font-semibold text-ink-muted">{l}</p>
    <p className="mt-[0.15em] truncate rounded-[0.4em] border border-line bg-white px-[0.5em] py-[0.3em] text-[0.58em]">{v}</p>
  </div>
);

const Toggle = () => <ToggleRight className="h-[1.4em] w-[1.4em] text-accent-600" />;

/* ── Scenes per module ────────────────────────────────────────────────────── */

function Body({ k }: { k: SolutionKey }) {
  const { N, L } = useData();
  const wait = L('Chờ duyệt', 'Pending'), ok = L('Đã duyệt', 'Approved');
  const week = L('T2 T3 T4 T5 T6 T7 CN', 'Mo Tu We Th Fr Sa Su').split(' ');
  switch (k) {
    case 'core-hr':
      return <>
        <Win crumb={L('Hồ sơ nhân sự', 'Core HR')} title={N[1]} tabs={[L('Tổng quan 360°', '360° overview'), L('Hợp đồng', 'Contracts'), L('Quyết định', 'Decisions'), L('Tài sản', 'Assets')]} className="left-0 top-[1em] w-[31em]">
          <div className="grid grid-cols-[1fr_1.1fr] gap-[0.6em]">
            <div className="rounded-[0.6em] border border-line p-[0.6em]">
              <div className="flex items-center gap-[0.55em]"><Av n={N[1]} i={1} size={2.6} /><span className="min-w-0 leading-tight"><span className="block truncate text-[0.7em] font-semibold">{N[1]}</span><span className="block truncate text-[0.56em] text-ink-muted">{L('Trưởng nhóm kinh doanh', 'Sales team lead')}</span></span></div>
              <div className="mt-[0.5em] flex flex-wrap gap-[0.3em]"><Badge tone="ok">{L('Đang làm việc', 'Active')}</Badge><Badge tone="info">{L('HĐ xác định thời hạn', 'Fixed-term')}</Badge></div>
              <dl className="mt-[0.55em] space-y-[0.3em] text-[0.56em]">{[[L('Phòng ban', 'Department'), L('Kinh doanh · HCM', 'Sales · HCMC')], [L('Quản lý trực tiếp', 'Line manager'), N[0]], [L('Ngày vào làm', 'Start date'), '02/03/2023'], [L('Hợp đồng đến', 'Contract until'), '28/02/2027']].map(([a, b]) => <div key={a} className="flex justify-between gap-[0.5em] border-b border-line pb-[0.25em] last:border-0"><dt className="text-ink-muted">{a}</dt><dd className="truncate font-medium">{b}</dd></div>)}</dl>
            </div>
            <div className="rounded-[0.6em] border border-line p-[0.6em]">
              <p className="text-[0.54em] font-bold uppercase tracking-[0.04em] text-ink-muted">{L('Quá trình công tác', 'Work history')}</p>
              <ol className="mt-[0.45em] space-y-[0.5em] border-l border-line pl-[0.6em]">{[['01/01/2027', L('Điều chỉnh lương · chờ hiệu lực', 'Pay change · pending'), 1], ['01/07/2025', L('Bổ nhiệm trưởng nhóm', 'Promoted to team lead'), 0], ['02/03/2024', L('Ký HĐ 24 tháng', '24-month contract'), 0], ['02/03/2023', L('Nhận việc', 'Joined'), 0]].map(([d, t, n], i) => <li key={i} className="relative leading-tight"><span className={`absolute -left-[0.95em] top-[0.2em] h-[0.6em] w-[0.6em] rounded-full ring-[0.15em] ring-white ${n ? 'bg-amber-400' : i === 1 ? 'bg-brand-600' : 'bg-brand-200'}`} /><span className="block text-[0.52em] tabular-nums text-ink-muted">{d}</span><span className="block truncate text-[0.58em] font-medium">{t}</span></li>)}</ol>
            </div>
          </div>
        </Win>
        <Float icon={<CalendarClock className={ic} />} title={L('Hợp đồng sắp hết hạn', 'Contracts expiring')} sub={L('Trong 60 ngày tới · dữ liệu mẫu', 'Next 60 days · sample')} className="right-0 top-[15.6em] w-[15em]">
          <ul className="mt-[0.5em] space-y-[0.3em]">{[N[2], N[4]].map((n, i) => <li key={n} className="flex items-center gap-[0.4em] text-[0.58em]"><Av n={n} i={i + 2} size={1.3} /><span className="flex-1 truncate">{n}</span><Badge tone="wait">{['15/01', '02/02'][i]}</Badge></li>)}</ul>
        </Float>
      </>;

    case 'attendance':
      return <>
        <Win crumb={L('Chấm công', 'Attendance')} title={L('Bảng công tháng 12/2026 · Cửa hàng Q1', 'December 2026 timesheet · Store D1')} tabs={[L('Bảng công', 'Timesheet'), L('Công nghi vấn', 'To review'), L('Tăng ca', 'Overtime'), L('Khoá kỳ', 'Lock')]} className="left-0 top-[1em] w-[28.4em]">
          <Grid days={['21', '22', '23', '24', '25', '26', '27']}
            rows={[{ who: N[0], cells: ['✓', '✓', '✓', 'P', '✓', '✓', '-'] }, { who: N[1], cells: ['✓', '?', '✓', '✓', 'O', '✓', '-'] }, { who: N[2], cells: ['✓', '✓', 'P', 'P', '✓', '✓', '-'] }, { who: N[3], cells: ['✓', '✓', '✓', '✓', '✓', 'O', '-'] }, { who: N[4], cells: ['✓', '✓', '✓', '✓', '?', '✓', '-'] }]}
            legend={[['✓', L('Đủ công', 'Full day')], ['P', L('Nghỉ phép', 'Leave')], ['O', L('Tăng ca', 'Overtime')], ['?', L('Nghi vấn', 'To review')]]} hl={[1, 1]} />
          <div className="mt-[0.6em] flex items-center gap-[0.45em] rounded-[0.5em] bg-rose-50 px-[0.6em] py-[0.4em] text-[0.56em] font-medium text-rose-800 ring-1 ring-inset ring-rose-200"><MapPin className="h-[1.1em] w-[1.1em] shrink-0" />{L('22/12 · Trần Thị B: chấm ngoài vùng cho phép, chờ quản lý xác nhận', '22/12 · Tran Thi B: outside the allowed area, manager to confirm')}</div>
        </Win>
        <div className="absolute right-0 top-0" style={fs(0.74)}><CheckinScreen /></div>
      </>;

    case 'shifts':
      return <>
        <Win crumb={L('Ca làm việc', 'Shifts')} title={L('Lịch ca · Tổ 1 · tuần 52', 'Roster · Team 1 · week 52')} action={L('Công bố lịch', 'Publish')} className="left-0 top-[1em] w-[28.4em]">
          <Grid days={week}
            rows={[{ who: N[0], cells: ['S', 'S', 'C', 'C', 'Đ', '-', 'S'] }, { who: N[1], cells: ['C', 'C', '-', 'S', 'S', 'S', 'C'] }, { who: N[2], cells: ['Đ', 'Đ', 'Đ', '-', '-', 'C', 'C'] }, { who: N[3], cells: ['P', 'P', 'S', 'S', 'C', 'Đ', '-'] }, { who: N[4], cells: ['S', '-', 'S', 'C', 'C', 'S', 'S'] }]}
            legend={[['S', L('Ca sáng', 'Morning')], ['C', L('Ca chiều', 'Afternoon')], ['Đ', L('Ca đêm', 'Night')], ['P', L('Nghỉ phép', 'Leave')]]} />
          <div className="mt-[0.6em] flex items-center gap-[0.45em] rounded-[0.5em] bg-amber-50 px-[0.6em] py-[0.4em] text-[0.56em] font-medium text-amber-900 ring-1 ring-inset ring-amber-200"><AlertTriangle className="h-[1.1em] w-[1.1em] shrink-0" />{L('Lê Văn C: 3 ca đêm liên tiếp · kiểm tra giờ nghỉ', 'Le Van C: 3 nights in a row · check rest time')}</div>
        </Win>
        <Phone title={L('Lịch ca của tôi', 'My roster')} sub={L('Tuần 52 · Tổ 1', 'Week 52 · Team 1')} className="right-0 top-[1.2em]">
          {[['T2 28/12', L('Ca sáng', 'Morning'), '06:00 – 14:00', 'S'], ['T3 29/12', L('Ca sáng', 'Morning'), '06:00 – 14:00', 'S'], ['T4 30/12', L('Ca chiều', 'Afternoon'), '14:00 – 22:00', 'C']].map(([d, t, h, c]) => <PhoneCard key={d} className="flex items-center gap-[0.5em]"><span className={`flex h-[2em] w-[2em] items-center justify-center rounded-[0.45em] text-[0.66em] font-bold ${cellTone[c]}`}>{c}</span><span className="min-w-0 leading-tight"><span className="block text-[0.52em] text-ink-muted">{d}</span><span className="block text-[0.6em] font-semibold">{t} · {h}</span></span></PhoneCard>)}
          <PhoneCard><p className="text-[0.58em] font-semibold">{L('Đổi ca với Phạm Thị D', 'Swap with Pham Thi D')}</p><div className="mt-[0.3em] flex justify-between"><span className="text-[0.52em] text-ink-muted">T4 30/12</span><Badge tone="wait">{wait}</Badge></div></PhoneCard>
        </Phone>
      </>;

    case 'requests':
      return <>
        <Win crumb={L('Đơn từ', 'Requests')} title={L('Đơn chờ tôi duyệt', 'Waiting for my approval')} tabs={[L('Chờ duyệt · 3', 'Pending · 3'), L('Đã duyệt', 'Approved'), L('Tất cả', 'All')]} className="left-0 top-[1em] w-[28.4em]">
          <List items={[
            { who: N[1], t: L('Nghỉ phép năm · 2 ngày', 'Annual leave · 2 days'), s: L('29–30/12 · còn 6 ngày phép', '29–30/12 · 6 days left'), status: wait, tone: 'wait' },
            { who: N[2], t: L('Tăng ca · 3 giờ', 'Overtime · 3 hours'), s: L('Đăng ký trước · 26/12, 18:00–21:00', 'In advance · 26/12, 18:00–21:00'), status: wait, tone: 'wait' },
            { who: N[3], t: L('Bổ sung công', 'Attendance correction'), s: L('22/12 · quên chấm ra', '22/12 · missed clock-out'), status: ok, tone: 'ok' },
            { who: N[4], t: L('Công tác', 'Business trip'), s: L('05–07/01 · Đà Nẵng', '05–07/01 · Da Nang'), status: ok, tone: 'ok' },
          ]} />
          <div className="mt-[0.55em] flex items-center gap-[0.4em] text-[0.56em] text-ink-muted"><CheckCircle2 className="h-[1.1em] w-[1.1em] text-accent-600" />{L('Đơn đã duyệt tự vào bảng công và tính lương', 'Approved requests flow into the timesheet and payroll')}</div>
        </Win>
        <Phone title={L('Tạo đơn nghỉ phép', 'New leave request')} sub={L('Quỹ phép còn 6 ngày', '6 days of leave left')} className="right-0 top-[1.2em]">
          {[[L('Loại nghỉ', 'Type'), L('Phép năm', 'Annual leave')], [L('Từ ngày', 'From'), '29/12/2026'], [L('Đến ngày', 'To'), '30/12/2026'], [L('Người duyệt', 'Approver'), N[0]]].map(([a, b]) => <PhoneCard key={a}><p className="text-[0.5em] text-ink-muted">{a}</p><p className="text-[0.6em] font-semibold">{b}</p></PhoneCard>)}
          <span className="block rounded-[0.6em] bg-brand-600 py-[0.45em] text-center text-[0.62em] font-semibold text-white">{L('Gửi đơn', 'Submit')}</span>
        </Phone>
      </>;

    case 'payroll':
      return <>
        <Win crumb={L('Tính lương', 'Payroll')} title={L('Bảng lương 12/2026 · Văn phòng', 'Payroll Dec 2026 · Head office')} tabs={[L('Bảng lương', 'Payroll'), L('Cảnh báo · 1', 'Alerts · 1'), L('Duyệt & ký', 'Approve & sign')]} className="left-0 top-[1em] w-[28.4em]">
          <Table tmpl="1.7fr 0.5fr 1fr 1fr 0.9fr" cols={[{ t: L('Nhân viên', 'Employee') }, { t: L('Công', 'Days'), r: true }, { t: L('Phụ cấp', 'Allowance'), r: true }, { t: L('Thực lĩnh', 'Net'), r: true }, { t: '', r: true }]}
            rows={[
              { cells: [<Who n={N[0]} i={0} />, '22', '1.200.000', '16.504.000', <Badge tone="ok">{L('Đã kiểm', 'Checked')}</Badge>] },
              { cells: [<Who n={N[1]} i={1} />, '21,5', '800.000', '12.709.000', <Badge tone="ok">{L('Đã kiểm', 'Checked')}</Badge>] },
              { tone: 'warn', cells: [<Who n={N[2]} i={2} />, '19', '3.600.000', '14.256.000', <Badge tone="warn">{L('Cần xem', 'Review')}</Badge>], note: L('Phụ cấp cao bất thường so với 3 kỳ trước', 'Allowance unusually high vs the last 3 periods') },
              { cells: [<Who n={N[3]} i={3} />, '22', '1.500.000', '18.420.000', <Badge tone="ok">{L('Đã kiểm', 'Checked')}</Badge>] },
            ]}
            foot={<span className="flex justify-between"><span>{L('Tổng chi lương (mẫu)', 'Total payroll (sample)')}</span><span className="tabular-nums">61.889.000</span></span>} />
        </Win>
        <Phone title={L('Phiếu lương', 'Payslip')} sub={L('Tháng 12/2026', 'December 2026')} className="right-0 top-[1.6em]">
          <PhoneCard><p className="text-[0.52em] text-ink-muted">{L('Thực lĩnh', 'Net pay')}</p><p className="text-[1.05em] font-bold tabular-nums">16.504.000</p><div className="mt-[0.35em] flex h-[0.4em] overflow-hidden rounded-full"><span className="w-[86%] bg-accent-500" /><span className="w-[10%] bg-brand-500" /><span className="w-[4%] bg-navy" /></div></PhoneCard>
          {[[L('Lương theo công', 'Base by days'), '17.300.000'], [L('Phụ cấp', 'Allowances'), '1.200.000'], [L('BHXH, BHYT, BHTN', 'Social insurance'), '−1.596.000'], [L('Thuế TNCN', 'PIT'), '−400.000']].map(([a, b]) => <div key={a} className="flex justify-between px-[0.3em] text-[0.56em]"><span className="text-ink-muted">{a}</span><span className="font-medium tabular-nums">{b}</span></div>)}
          <span className="block rounded-[0.6em] bg-brand-600 py-[0.45em] text-center text-[0.6em] font-semibold text-white">{L('Xác nhận phiếu lương', 'Confirm payslip')}</span>
        </Phone>
      </>;

    case 'insurance-tax':
      return <>
        <Win crumb={L('Bảo hiểm & Thuế', 'Insurance & tax')} title={L('Biến động BHXH kỳ 12/2026', 'Insurance changes, Dec 2026')} tabs={[L('Báo tăng, giảm', 'Changes'), L('Thuế TNCN', 'PIT'), L('Người phụ thuộc', 'Dependants')]} className="left-0 top-[1em] w-[31em]">
          <List items={[
            { who: N[4], t: L('Báo tăng · nhân viên mới', 'Register · new hire'), s: L('Theo hợp đồng từ 01/12', 'From the contract of 01/12'), status: L('Chờ xuất file', 'To export'), tone: 'wait' },
            { who: N[2], t: L('Điều chỉnh mức đóng', 'Adjust insured salary'), s: L('Theo phiếu điều chỉnh lương 01/12', 'From the pay change of 01/12'), status: L('Chờ xuất file', 'To export'), tone: 'wait' },
            { who: N[1], t: L('Báo giảm · nghỉ việc', 'De-register · leaver'), s: L('Theo quyết định nghỉ việc 30/11', 'From the termination of 30/11'), status: L('Đã xuất file', 'Exported'), tone: 'ok' },
            { who: N[3], t: L('Chế độ thai sản', 'Maternity'), s: L('Từ 15/11', 'From 15/11'), status: L('Theo dõi', 'Tracking'), tone: 'info' },
          ]} />
        </Win>
        <Float icon={<Download className={ic} />} title={L('Xuất file nộp', 'Export files to submit')} sub={L('Lấy từ bảng lương đã chốt', 'From the closed payroll')} className="right-0 top-[19.4em] w-[15.5em]">
          <div className="mt-[0.5em] flex flex-wrap gap-[0.3em]">{[L('Biến động BHXH', 'Insurance changes'), L('Khấu trừ thuế TNCN', 'PIT withholding'), L('Quyết toán năm', 'Annual finalisation')].map(x => <span key={x} className="flex items-center gap-[0.3em] rounded-[0.4em] border border-line bg-canvas px-[0.45em] py-[0.25em] text-[0.54em] font-medium"><FileText className="h-[1em] w-[1em] text-brand-600" />{x}</span>)}</div>
        </Float>
      </>;

    case 'recruitment':
      return <>
        <Win crumb={L('Tuyển dụng', 'Recruitment')} title={L('Nhân viên bán hàng · 3 vị trí', 'Sales associate · 3 openings')} action={L('Thêm ứng viên', 'Add candidate')} className="left-0 top-[1em] w-[33em]">
          <Kanban cols={[
            { t: L('Ứng tuyển', 'Applied'), tone: 'bg-slate-300', cards: [{ a: L('Võ Thị F', 'Vo Thi F'), t: L('2 năm kinh nghiệm', '2 yrs experience'), s: 'Web', tone: 'muted' }, { a: L('Đặng Văn G', 'Dang Van G'), t: L('Mới ra trường', 'Graduate'), s: L('Giới thiệu', 'Referral'), tone: 'info' }, { a: L('Mai Thị Q', 'Mai Thi Q'), t: L('Nhập từ Excel', 'From Excel'), s: 'Excel', tone: 'muted' }] },
            { t: L('Sàng lọc', 'Screening'), tone: 'bg-brand-400', cards: [{ a: L('Bùi Thị H', 'Bui Thi H'), t: L('3 năm kinh nghiệm', '3 yrs experience'), s: L('Phù hợp', 'Fit'), tone: 'ok' }, { a: L('Tạ Văn R', 'Ta Van R'), t: L('Ứng tuyển lại', 'Re-applied'), s: L('Đã có hồ sơ', 'Known'), tone: 'info' }] },
            { t: L('Phỏng vấn', 'Interview'), tone: 'bg-amber-400', cards: [{ a: L('Đỗ Văn K', 'Do Van K'), t: L('Vòng 2 · 28/12', 'Round 2 · 28/12'), score: 4, s: '4/5', tone: 'ok' }, { a: L('Ngô Thị M', 'Ngo Thi M'), t: L('Vòng 1 · 29/12', 'Round 1 · 29/12'), s: '29/12', tone: 'wait' }] },
            { t: 'Offer', tone: 'bg-accent-500', cards: [{ a: L('Lý Văn P', 'Ly Van P'), t: L('Nhận việc 02/01', 'Starts 02/01'), s: wait, tone: 'wait' }] },
          ]} />
        </Win>
        <Float icon={<Users className={ic} />} title={L('Trúng tuyển → hồ sơ nhân viên', 'Hired → employee record')} sub={L('Quyết định tuyển dụng mở danh sách việc hội nhập', 'The hiring decision opens the onboarding checklist')} className="right-[0.5em] top-[18.4em] w-[16.5em]" />
      </>;

    case 'training':
      return <>
        <Win crumb={L('Đào tạo', 'Training')} title={L('Khoá học được giao · Phòng kinh doanh', 'Assigned courses · Sales')} tabs={[L('Khoá học', 'Courses'), L('Kỳ thi', 'Exams'), L('Báo cáo', 'Reports')]} className="left-0 top-[1em] w-[28.4em]">
          <ul className="space-y-[0.5em]">
            {[[L('Hội nhập nhân viên mới', 'New-hire onboarding'), L('12 học viên · online', '12 learners · online'), 100, 'accent'], [L('An toàn lao động định kỳ', 'Periodic safety training'), L('18 học viên · tập trung', '18 learners · classroom'), 83, 'brand'], [L('Kỹ năng tư vấn khách hàng', 'Customer advice skills'), L('9 học viên · online', '9 learners · online'), 56, 'amber']].map(([t, s, p, tone]) => (
              <li key={t as string} className="rounded-[0.6em] border border-line p-[0.55em]">
                <div className="flex items-center gap-[0.5em]"><span className="flex h-[1.8em] w-[1.8em] items-center justify-center rounded-[0.5em] bg-mint text-accent-700"><ListChecks className="h-[1em] w-[1em]" /></span><span className="min-w-0 flex-1 leading-tight"><span className="block truncate text-[0.62em] font-semibold">{t}</span><span className="block truncate text-[0.54em] text-ink-muted">{s}</span></span><b className="text-[0.66em] tabular-nums">{p}%</b></div>
                <div className="mt-[0.4em]"><Bar p={p as number} tone={tone as 'brand'} /></div>
              </li>
            ))}
          </ul>
        </Win>
        <Phone title={L('Bài kiểm tra', 'Quiz')} sub={L('An toàn lao động · câu 4/10', 'Safety training · Q4 of 10')} className="right-0 top-[1.2em]">
          <PhoneCard><p className="text-[0.6em] font-semibold leading-snug">{L('Khi phát hiện nguy cơ mất an toàn, việc đầu tiên cần làm là gì?', 'What do you do first when you spot a safety hazard?')}</p></PhoneCard>
          {[L('Báo ngay cho người phụ trách', 'Report it to the person in charge'), L('Tiếp tục làm việc', 'Keep working'), L('Chờ hết ca', 'Wait for the shift to end')].map((o, i) => <div key={o} className={`flex items-center gap-[0.4em] rounded-[0.6em] px-[0.55em] py-[0.45em] text-[0.56em] ${i === 0 ? 'bg-brand-600 font-semibold text-white' : 'bg-white'}`}><span className={`h-[0.9em] w-[0.9em] shrink-0 rounded-full ${i === 0 ? 'bg-white ring-[0.25em] ring-inset ring-brand-300' : 'ring-1 ring-line'}`} />{o}</div>)}
          <div className="px-[0.3em] pt-[0.2em]"><Bar p={40} tone="accent" /></div>
        </Phone>
      </>;

    case 'performance':
      return <>
        <Win crumb={L('KPI, OKR & nhân tài', 'KPI, OKR & talent')} title={L('OKR quý 1/2027 · Khối kinh doanh', 'Q1 2027 OKRs · Sales')} tabs={['OKR', 'KPI', L('Đánh giá', 'Reviews'), L('Nhân tài', 'Talent')]} className="left-0 top-[1em] w-[27.5em]">
          <div className="rounded-[0.6em] border border-line p-[0.6em]">
            <p className="flex items-center gap-[0.4em] text-[0.64em] font-semibold"><span className="rounded-[0.35em] bg-navy px-[0.4em] py-[0.1em] text-[0.85em] font-bold text-white">O1</span>{L('Mở rộng thị trường miền Trung', 'Grow in the central region')}</p>
            <ul className="mt-[0.5em] space-y-[0.5em]">
              {[[L('KR1 · Mở 2 điểm bán mới', 'KR1 · Open 2 new outlets'), N[0], 75, 'accent'], [L('KR2 · Tuyển đủ đội bán hàng', 'KR2 · Fully staff the sales team'), N[1], 60, 'brand'], [L('KR3 · Hoàn thành đào tạo sản phẩm', 'KR3 · Complete product training'), N[2], 35, 'amber']].map(([t, a, p, tone], i) => (
                <li key={i}><div className="flex items-center gap-[0.4em] text-[0.58em]"><Av n={a as string} i={i} size={1.3} /><span className="min-w-0 flex-1 truncate font-medium">{t}</span><b className="tabular-nums">{p}%</b></div><div className="mt-[0.25em] pl-[1.9em]"><Bar p={p as number} tone={tone as 'brand'} /></div></li>
              ))}
            </ul>
          </div>
          <div className="mt-[0.5em] flex items-center justify-between rounded-[0.6em] bg-canvas px-[0.6em] py-[0.45em] text-[0.58em]"><span className="text-ink-muted">{L('Tiến độ mục tiêu (mẫu)', 'Objective progress (sample)')}</span><b className="text-[1.3em] tabular-nums">57%</b></div>
        </Win>
        <Float icon={<LayoutNine />} title={L('Ma trận 9 ô', '9-box grid')} sub={L('Hiệu suất × tiềm năng', 'Performance × potential')} className="right-0 top-[5.2em] w-[13.6em]">
          <div className="mt-[0.55em] grid grid-cols-3 gap-[0.2em]">
            {[1, 2, 3, 0, 4, 2, 0, 1, 0].map((n, i) => <span key={i} className={`flex h-[2.2em] items-center justify-center rounded-[0.3em] text-[0.6em] font-bold ${i === 2 ? 'bg-accent-500 text-white' : i < 3 || i === 4 || i === 5 ? 'bg-mint text-accent-800' : 'bg-canvas text-ink-muted'}`}>{n}</span>)}
          </div>
          <p className="mt-[0.45em] flex justify-between text-[0.5em] text-ink-muted"><span>{L('Hiệu suất →', 'Performance →')}</span><span>{L('Kế nhiệm: 2 vị trí', 'Succession: 2 roles')}</span></p>
        </Float>
      </>;

    case 'rewards':
      return <>
        <Win crumb={L('Khen thưởng & vi phạm', 'Rewards & violations')} title={L('Phiếu tháng 12/2026', 'December 2026 forms')} tabs={[L('Khen thưởng', 'Rewards'), L('Vi phạm', 'Violations'), L('Trừ KPI', 'KPI deductions')]} className="left-0 top-[1em] w-[31em]">
          <List items={[
            { who: N[1], t: L('Hoàn thành dự án trước hạn', 'Project delivered early'), s: L('Khen thưởng · 2.000.000 đ', 'Reward · 2,000,000 VND'), status: wait, tone: 'wait' },
            { who: N[2], t: L('Sáng kiến rút ngắn thời gian chốt công', 'Idea that shortened timesheet closing'), s: L('Khen thưởng · 1.500.000 đ', 'Reward · 1,500,000 VND'), status: ok, tone: 'ok' },
            { who: N[4], t: L('Đi trễ nhiều lần trong tháng', 'Repeated lateness this month'), s: L('Vi phạm · lưu hồ sơ 360°', 'Violation · on the 360° record'), status: ok, tone: 'ok' },
          ]} />
        </Win>
        <Float icon={<Wallet className={ic} />} title={L('Chuyển sang bảng lương', 'Sent to payroll')} sub={L('Khoản cộng – trừ kỳ 12 · dữ liệu mẫu', 'Dec additions and deductions · sample')} className="right-0 top-[14.6em] w-[15.5em]">
          <div className="mt-[0.5em] space-y-[0.25em] text-[0.58em]"><p className="flex justify-between"><span className="text-ink-muted">{L('Khoản cộng', 'Additions')}</span><b className="tabular-nums text-emerald-700">+1.500.000</b></p><p className="flex justify-between"><span className="text-ink-muted">{L('Chờ duyệt', 'Pending')}</span><b className="tabular-nums">2.000.000</b></p></div>
        </Float>
      </>;

    case 'workflow':
      return <>
        <Win crumb={L('Quy trình phê duyệt', 'Approval workflows')} title={L('Thiết kế quy trình: Nghỉ phép', 'Workflow designer: Leave')} action={L('Lưu', 'Save')} className="left-0 top-[1em] w-[27em]">
          <div className="relative rounded-[0.6em] bg-[radial-gradient(circle,#DCE7F1_1px,transparent_1px)] p-[0.6em] [background-size:1em_1em]">
            {[[L('Nhân viên gửi đơn', 'Employee submits'), L('Kiểm tra quỹ phép', 'Balance checked'), 'done'], [L('Quản lý trực tiếp', 'Line manager'), L('Theo sơ đồ tổ chức', 'From the org chart'), 'done']].map(([t, s], i) => (
              <div key={i}><div className="mx-auto flex w-[15em] items-center gap-[0.45em] rounded-[0.55em] border border-line bg-white px-[0.55em] py-[0.4em]"><span className="flex h-[1.5em] w-[1.5em] items-center justify-center rounded-full bg-accent-500 text-white"><Check className="h-[0.9em] w-[0.9em]" strokeWidth={3} /></span><span className="leading-tight"><span className="block text-[0.6em] font-semibold">{t}</span><span className="block text-[0.52em] text-ink-muted">{s}</span></span></div><span className="mx-auto block h-[0.6em] w-px bg-ink-soft" /></div>
            ))}
            <div className="mx-auto w-fit rounded-[0.4em] bg-amber-50 px-[0.6em] py-[0.25em] text-[0.54em] font-semibold text-amber-900 ring-1 ring-amber-300"><GitBranch className="mr-[0.3em] inline h-[1em] w-[1em]" />{L('Số ngày nghỉ > 3?', 'Days of leave > 3?')}</div>
            <div className="mt-[0.5em] grid grid-cols-2 gap-[0.6em]">
              <div className="rounded-[0.55em] border border-brand-300 bg-brand-50 px-[0.55em] py-[0.4em]"><span className="text-[0.5em] font-bold text-brand-700">{L('CÓ', 'YES')}</span><span className="block text-[0.6em] font-semibold">{L('Trưởng bộ phận', 'Head of department')}</span><span className="block text-[0.52em] text-ink-muted">{L('Đang chờ · hạn 24 giờ', 'Waiting · due in 24h')}</span></div>
              <div className="rounded-[0.55em] border border-line bg-white px-[0.55em] py-[0.4em]"><span className="text-[0.5em] font-bold text-ink-muted">{L('KHÔNG', 'NO')}</span><span className="block text-[0.6em] font-semibold">{L('HR ghi nhận', 'HR records')}</span><span className="block text-[0.52em] text-ink-muted">{L('Cập nhật bảng công', 'Timesheet updated')}</span></div>
            </div>
          </div>
        </Win>
        <Float icon={<History className={ic} />} title={L('Lịch sử duyệt', 'Approval history')} className="right-0 top-[4.4em] w-[14.4em]">
          <Steps steps={[{ t: N[1], s: L('Gửi đơn · 09:12', 'Submitted · 09:12'), st: 'done' }, { t: N[0], s: L('Đồng ý · 10:40', 'Approved · 10:40'), st: 'done' }, { t: L('Trưởng bộ phận', 'Head of dept.'), s: L('Ủy quyền: Phó phòng', 'Delegated: Deputy'), st: 'now' }]} />
        </Float>
      </>;

    case 'documents':
      return <>
        <Win crumb={L('Tài liệu', 'Documents')} title={L('Quy chế & quy trình', 'Policies & procedures')} tabs={[L('Kho tài liệu', 'Library'), L('Văn bản đến, đi', 'In & outgoing'), L('Thùng rác', 'Recycle bin')]} className="left-0 top-[1em] w-[29em]">
          <div className="grid grid-cols-[7em_1fr] gap-[0.5em]">
            <ul className="space-y-[0.3em] rounded-[0.6em] bg-canvas p-[0.4em] text-[0.56em]">{[L('Quy chế', 'Policies'), L('Quy trình', 'Procedures'), L('Biểu mẫu', 'Forms'), L('Hồ sơ mật', 'Confidential')].map((f, i) => <li key={f} className={`flex items-center gap-[0.4em] rounded-[0.4em] px-[0.4em] py-[0.25em] ${i === 0 ? 'bg-white font-semibold text-brand-700' : ''}`}><FolderOpen className="h-[1.1em] w-[1.1em] shrink-0" /><span className="truncate">{f}</span>{i === 3 && <ShieldCheck className="ml-auto h-[1em] w-[1em] text-rose-600" />}</li>)}</ul>
            <List items={[
              { icon: <FileText className="h-[1em] w-[1em]" />, t: L('Nội quy lao động', 'Work rules'), s: L('Phiên bản 3 · toàn công ty', 'Version 3 · company-wide'), status: L('Hiện hành', 'Current'), tone: 'ok' },
              { icon: <FileText className="h-[1em] w-[1em]" />, t: L('Quy chế lương thưởng 2027', 'Pay & bonus policy 2027'), s: L('Bản nháp · chờ duyệt', 'Draft · in approval'), status: wait, tone: 'wait' },
              { icon: <FileText className="h-[1em] w-[1em]" />, t: L('Quy trình tuyển dụng', 'Hiring procedure'), s: L('Chỉ HR và quản lý', 'HR and managers only'), status: L('Giới hạn', 'Restricted'), tone: 'info' },
            ]} />
          </div>
        </Win>
        <Float icon={<History className={ic} />} title={L('Phiên bản · Nội quy lao động', 'Versions · Work rules')} className="right-0 top-[14.2em] w-[15.6em]">
          <ul className="mt-[0.5em] space-y-[0.3em]">{[['v3', '01/12/2026', L('Hiện hành', 'Current')], ['v2', '15/03/2025', ''], ['v1', '02/01/2024', '']].map(([v, d, s], i) => <li key={v} className="flex items-center gap-[0.4em] text-[0.58em]"><span className={`rounded-[0.3em] px-[0.35em] font-bold ${i === 0 ? 'bg-brand-600 text-white' : 'bg-canvas text-ink-muted'}`}>{v}</span><span className="flex-1 tabular-nums text-ink-muted">{d}</span>{s ? <Badge tone="ok">{s}</Badge> : <span className="flex items-center gap-[0.2em] font-semibold text-brand-700"><RotateCcw className="h-[1em] w-[1em]" />{L('Khôi phục', 'Restore')}</span>}</li>)}</ul>
        </Float>
      </>;

    case 'esign':
      return <>
        <Win crumb={L('Ký điện tử', 'E-signature')} title={L('HĐLĐ · Hoàng Văn E', 'Labour contract · Hoang Van E')} action={L('Gửi ký', 'Send')} className="left-0 top-[1em] w-[27em]">
          <div className="rounded-[0.6em] border border-line bg-canvas p-[0.6em]">
            <div className="mx-auto w-[85%] rounded-[0.3em] bg-white p-[0.8em] shadow-[0_0.1em_0.4em_rgba(11,37,69,.08)]">
              <p className="text-center text-[0.56em] font-bold uppercase tracking-[0.04em]">{L('Hợp đồng lao động', 'Labour contract')}</p>
              <div className="mt-[0.5em] space-y-[0.3em]">{[100, 92, 96, 70, 88, 60].map((w, i) => <span key={i} style={{ width: `${w}%` }} className="block h-[0.32em] rounded-full bg-slate-200" />)}</div>
              <div className="mt-[0.8em] grid grid-cols-2 gap-[0.6em]">
                <div className="rounded-[0.35em] border border-emerald-300 bg-emerald-50 p-[0.35em] text-center"><p className="text-[0.5em] text-emerald-800">{L('Người lao động', 'Employee')}</p><p className="font-serif text-[0.85em] italic text-emerald-900">H. V. E</p><p className="text-[0.46em] text-emerald-800">{L('Đã ký 27/12', 'Signed 27/12')}</p></div>
                <div className="rounded-[0.35em] border-2 border-dashed border-brand-400 bg-brand-50 p-[0.35em] text-center"><p className="text-[0.5em] text-brand-800">{L('Giám đốc', 'Director')}</p><p className="py-[0.2em] text-[0.62em] font-bold text-brand-700">{L('Ký tại đây', 'Sign here')}</p><p className="text-[0.46em] text-brand-800">{L('Đang chờ', 'Waiting')}</p></div>
              </div>
            </div>
          </div>
        </Win>
        <Float icon={<FileSignature className={ic} />} title={L('Thứ tự ký', 'Signing order')} sub={L('Người ký lần lượt theo thứ tự đã đặt', 'Signers in the order set')} className="right-0 top-[5.6em] w-[14.8em]">
          <Steps steps={[{ t: L('Trưởng phòng nhân sự', 'HR manager'), s: L('Rà soát · 26/12', 'Reviewed · 26/12'), st: 'done' }, { t: N[4], s: L('Người lao động · 27/12', 'Employee · 27/12'), st: 'done' }, { t: L('Giám đốc', 'Director'), s: L('Đang chờ ký', 'Waiting to sign'), st: 'now' }, { t: L('Lưu hồ sơ', 'Filed'), s: L('Tự gắn vào hồ sơ', 'Linked to the record'), st: 'next' }]} />
        </Float>
      </>;

    case 'assets':
      return <>
        <Win crumb={L('Tài sản', 'Assets')} title={L('Cấp phát và thu hồi', 'Issue and recovery')} tabs={[L('Theo nhân viên', 'By employee'), L('Tồn kho', 'Stock'), L('Báo cáo', 'Reports')]} className="left-0 top-[1em] w-[30em]">
          <Table tmpl="1.6fr 1.3fr 0.9fr 0.9fr" cols={[{ t: L('Tài sản', 'Asset') }, { t: L('Người giữ', 'Holder') }, { t: L('Cấp phát', 'Issued'), r: true }, { t: '', r: true }]}
            rows={[
              { cells: [<span className="flex min-w-0 items-center gap-[0.4em]"><Package className="h-[1.1em] w-[1.1em] shrink-0 text-brand-600" /><span className="truncate">{L('Laptop · TS-0142', 'Laptop · AS-0142')}</span></span>, <Who n={N[4]} i={4} />, '02/03/25', <Badge tone="wait">{L('Cần thu hồi', 'To recover')}</Badge>], tone: 'now' },
              { cells: [<span className="flex min-w-0 items-center gap-[0.4em]"><Package className="h-[1.1em] w-[1.1em] shrink-0 text-brand-600" /><span className="truncate">{L('Điện thoại · TS-0388', 'Phone · AS-0388')}</span></span>, <Who n={N[4]} i={4} />, '10/06/25', <Badge tone="ok">{L('Đã thu hồi', 'Recovered')}</Badge>] },
              { cells: [<span className="flex min-w-0 items-center gap-[0.4em]"><Package className="h-[1.1em] w-[1.1em] shrink-0 text-brand-600" /><span className="truncate">{L('Laptop · TS-0157', 'Laptop · AS-0157')}</span></span>, <Who n={N[5]} i={5} />, '02/01/27', <Badge tone="info">{L('Sẽ cấp', 'To issue')}</Badge>] },
              { cells: [<span className="flex min-w-0 items-center gap-[0.4em]"><Package className="h-[1.1em] w-[1.1em] shrink-0 text-brand-600" /><span className="truncate">{L('Đồng phục · 2 bộ', 'Uniform · 2 sets')}</span></span>, <Who n={N[1]} i={1} />, '15/08/25', <Badge tone="ok">{L('Đang dùng', 'In use')}</Badge>] },
            ]} />
        </Win>
        <Float icon={<ClipboardList className={ic} />} title={L('Thu hồi khi nghỉ việc', 'Recover on exit')} sub={L('Hoàng Văn E · ngày cuối 31/12', 'Hoang Van E · last day 31/12')} className="right-0 top-[17.2em] w-[15em]">
          <ul className="mt-[0.5em] space-y-[0.3em]">{[[L('Điện thoại công ty', 'Company phone'), true], [L('Laptop', 'Laptop'), false], [L('Thẻ ra vào', 'Access card'), false]].map(([t, d]) => <li key={t as string} className="flex items-center gap-[0.4em] text-[0.58em]"><span className={`flex h-[1.2em] w-[1.2em] items-center justify-center rounded-[0.25em] ${d ? 'bg-accent-500 text-white' : 'ring-1 ring-line'}`}>{d && <Check className="h-[0.8em] w-[0.8em]" strokeWidth={3} />}</span><span className={d ? 'text-ink-muted line-through' : ''}>{t}</span></li>)}</ul>
        </Float>
      </>;

    case 'tasks':
      return <>
        <Win crumb={L('Công việc & dự án', 'Tasks & projects')} title={L('Dự án: Khai trương chi nhánh mới', 'Project: New branch opening')} tabs={['Gantt', 'Kanban', L('Danh sách', 'List'), L('Lịch', 'Calendar')]} className="left-0 top-[1em] w-[32em]">
          <Gantt days={['28', '29', '30', '31', '01', '02', '03', '04', '05', '06', '07', '08']} today={2}
            rows={[
              { t: L('Khảo sát địa điểm', 'Site survey'), a: N[3], s: 0, d: 3, tone: 'bg-accent-500', p: 100 },
              { t: L('Hợp đồng mặt bằng', 'Lease contract'), a: N[2], s: 2, d: 3, tone: 'bg-brand-500', p: 40, dep: true },
              { t: L('Tuyển 6 nhân viên', 'Hire 6 staff'), a: N[4], s: 3, d: 7, tone: 'bg-brand-300', p: 15 },
              { t: L('Lập lịch ca tháng 1', 'January roster'), a: N[0], s: 5, d: 3, tone: 'bg-violet-400', dep: true },
              { t: L('Khai trương', 'Opening day'), a: N[1], s: 7.2, d: 1, tone: '', ms: true },
            ]} />
        </Win>
        <Float icon={<BarChart3 className={ic} />} title={L('Báo cáo theo nhân viên', 'Work by employee')} sub={L('Tuần này · dữ liệu mẫu', 'This week · sample')} className="right-0 top-[18.6em] w-[14.6em]">
          <ul className="mt-[0.5em] space-y-[0.35em]">{[[N[0], 9, 90, 'rose'], [N[2], 5, 50, 'brand'], [N[4], 3, 30, 'accent']].map(([n, c, p, t], i) => <li key={n as string}><div className="flex items-center gap-[0.35em] text-[0.56em]"><Av n={n as string} i={i * 2} size={1.2} /><span className="flex-1 truncate">{n}</span><b className="tabular-nums">{c} {L('việc', 'tasks')}</b></div><div className="mt-[0.2em]"><Bar p={p as number} tone={t as 'brand'} /></div></li>)}</ul>
        </Float>
      </>;

    case 'work-reports':
      return <>
        <Win crumb={L('Báo cáo công việc', 'Work reports')} title={L('Báo cáo ngày · Phòng kinh doanh', 'Daily reports · Sales')} tabs={[L('Hôm nay', 'Today'), L('Tuần này', 'This week'), L('Vướng mắc', 'Blockers')]} className="left-0 top-[1em] w-[28.4em]">
          <Feed posts={[
            { a: N[1], t: L('Đã làm: chốt 3 hợp đồng, gọi lại khách cũ. Kế hoạch: demo cho 2 khách mới.', 'Done: 3 deals closed, follow-up calls. Next: 2 demos.'), meta: L('26/12 · quản lý đã nhận xét', '26/12 · manager commented'), tag: L('Đã nhận xét', 'Reviewed'), tone: 'ok' },
            { a: N[2], t: L('Vướng mắc: chưa nhận được báo giá vận chuyển.', 'Blocker: shipping quote not received.'), meta: L('26/12 · gắn với việc “Báo giá vận chuyển”', '26/12 · linked to “Shipping quote”'), tag: L('Vướng mắc', 'Blocker'), tone: 'warn' },
            { a: N[4], t: L('Đã làm: hoàn thành 4 việc được giao.', 'Done: 4 assigned tasks completed.'), meta: L('26/12 · lấy từ công việc', '26/12 · from tasks') },
          ]} />
        </Win>
        <Phone title={L('Báo cáo tuần', 'Weekly report')} sub={L('Bản nháp từ công việc', 'Drafted from tasks')} className="right-0 top-[1.2em]">
          <PhoneCard><p className="flex items-center gap-[0.3em] text-[0.52em] font-semibold text-accent-700"><Sparkles className="h-[1em] w-[1em]" />{L('Gợi ý từ agent', 'Agent draft')}</p><p className="mt-[0.2em] text-[0.56em] leading-snug">{L('7 việc đã xong, 2 việc đang làm, 1 việc quá hạn.', '7 tasks done, 2 in progress, 1 overdue.')}</p></PhoneCard>
          {[[L('Đã làm', 'Done'), L('Chốt 3 hợp đồng…', '3 deals closed…')], [L('Kế hoạch tuần sau', 'Next week'), L('Demo 2 khách mới', '2 new demos')], [L('Vướng mắc', 'Blockers'), L('Báo giá vận chuyển', 'Shipping quote')]].map(([a, b]) => <PhoneCard key={a}><p className="text-[0.5em] text-ink-muted">{a}</p><p className="text-[0.58em] font-medium">{b}</p></PhoneCard>)}
          <span className="block rounded-[0.6em] bg-brand-600 py-[0.45em] text-center text-[0.6em] font-semibold text-white">{L('Gửi báo cáo', 'Send report')}</span>
        </Phone>
      </>;

    case 'teams':
      return <>
        <Win crumb={L('Trò chuyện', 'Chat')} title={L('Nhóm Cửa hàng Quận 1', 'Store District 1 group')} className="left-0 top-[1em] w-[29em]" pad={false}>
          <div className="grid grid-cols-[8em_1fr]">
            <ul className="space-y-[0.2em] border-r border-line p-[0.5em] text-[0.56em]">{[L('Cửa hàng Q1', 'Store D1'), L('Kho tổng', 'Warehouse'), L('Phòng nhân sự', 'HR team'), N[2]].map((g, i) => <li key={g} className={`flex items-center gap-[0.4em] rounded-[0.4em] px-[0.4em] py-[0.3em] ${i === 0 ? 'bg-brand-50 font-semibold text-brand-700' : ''}`}><MessageSquare className="h-[1em] w-[1em] shrink-0" /><span className="truncate">{g}</span>{i === 1 && <span className="ml-auto rounded-full bg-rose-500 px-[0.4em] text-[0.85em] font-bold text-white">2</span>}</li>)}</ul>
            <div className="space-y-[0.45em] p-[0.6em]">
              {[[N[0], L('Mọi người kiểm tra lịch ca tuần sau giúp mình nhé.', 'Please check next week’s roster.'), false], [N[2], L('Mình nhận ca tối thứ Sáu, đơn đổi ca đang chờ duyệt.', 'I took the Friday evening shift; the swap request is pending.'), false], [L('Bạn', 'You'), L('Đã duyệt nhé, cảm ơn em!', 'Approved, thanks!'), true]].map(([a, t, me], i) => (
                <div key={i} className={`flex items-end gap-[0.4em] ${me ? 'flex-row-reverse' : ''}`}>{!me && <Av n={a as string} i={i * 2} size={1.4} />}<p className={`max-w-[80%] rounded-[0.7em] px-[0.6em] py-[0.4em] text-[0.58em] leading-snug ${me ? 'rounded-br-[0.2em] bg-brand-600 text-white' : 'rounded-bl-[0.2em] bg-canvas'}`}>{t}</p></div>
              ))}
              <div className="flex items-center gap-[0.4em] rounded-[0.6em] border border-line px-[0.5em] py-[0.35em] text-[0.56em] text-ink-soft">{L('Nhập tin nhắn…', 'Type a message…')}<ArrowRight className="ml-auto h-[1em] w-[1em] text-brand-600" /></div>
            </div>
          </div>
        </Win>
        <Float icon={<ShieldCheck className={ic} />} title={L('Thành viên theo hồ sơ', 'Members follow the records')} sub={L('Tài khoản bị khoá khi nghỉ việc → dừng truy cập', 'Locked on leaving → access stops')} className="right-0 top-[14.6em] w-[15.5em]" />
      </>;

    case 'comms':
      return <>
        <Win crumb={L('Truyền thông nội bộ', 'Internal comms')} title={L('Bảng tin công ty', 'Company feed')} className="left-0 top-[1em] w-[28.4em]">
          <Feed posts={[
            { a: L('Phòng Nhân sự', 'HR team'), t: L('Bình chọn ngày tổ chức tiệc cuối năm', 'Vote on the year-end party date'), meta: L('Bình chọn · hạn 05/01', 'Poll · closes 05/01'), tag: L('Bình chọn', 'Poll'), tone: 'info', poll: [[L('Thứ Sáu 15/01', 'Friday 15/01'), 64], [L('Thứ Bảy 16/01', 'Saturday 16/01'), 36]] },
            { a: N[0], t: L('Cảm ơn nhóm kho đã hỗ trợ kiểm kê cuối năm!', 'Thanks to the warehouse team for the year-end count!'), meta: L('42 cảm xúc · 8 bình luận', '42 reactions · 8 comments'), tag: L('Ghi nhận', 'Kudos'), tone: 'ok' },
          ]} />
        </Win>
        <Phone title={L('Bảng tin', 'News feed')} sub={L('Trên ứng dụng di động', 'In the mobile app')} className="right-0 top-[1.2em]">
          <PhoneCard><p className="flex items-center gap-[0.35em] text-[0.56em] font-semibold"><Megaphone className="h-[1em] w-[1em] text-amber-600" />{L('Lịch nghỉ Tết 2027', 'Lunar New Year 2027 holidays')}</p><p className="mt-[0.2em] text-[0.5em] text-ink-muted">{L('Phòng Nhân sự · thông báo', 'HR team · notice')}</p></PhoneCard>
          <PhoneCard><p className="text-[0.56em] font-semibold">{L('Sinh nhật tuần này', 'Birthdays this week')}</p><div className="mt-[0.3em] flex -space-x-[0.3em]">{N.slice(1, 4).map((n, i) => <Av key={n} n={n} i={i + 1} size={1.5} />)}</div></PhoneCard>
          <PhoneCard><p className="text-[0.56em] font-semibold">{L('Chào mừng Võ Thị F', 'Welcome, Vo Thi F')}</p><p className="mt-[0.2em] text-[0.5em] text-ink-muted">{L('Nhân viên kinh doanh · Q1', 'Sales associate · D1')}</p></PhoneCard>
        </Phone>
      </>;

    case 'calendar':
      return <>
        <Win crumb={L('Lịch biểu', 'Calendar')} title={L('Đặt phòng họp và xe · tuần 52', 'Rooms and vehicles · week 52')} tabs={[L('Theo phòng họp', 'By room'), L('Theo xe', 'By vehicle'), L('Lịch chung', 'Company')]} action={L('Tạo lịch', 'New event')} className="left-0 top-[1em] w-[32em]">
          <Booking days={L('T2 28 T3 29 T4 30 T5 31 T6 01', 'Mo 28 Tu 29 We 30 Th 31 Fr 01').match(/\S+ \S+/g)!}
            rows={[
              { r: L('Phòng họp A', 'Room A'), cells: [['09:00', L('Giao ban tuần', 'Weekly stand-up'), 0], null, ['14:00', L('Phỏng vấn', 'Interview'), 2], ['10:00', L('Họp quý', 'Quarterly'), 0], null] },
              { r: L('Phòng họp B', 'Room B'), cells: [null, ['13:30', L('Đào tạo', 'Training'), 1], ['09:00', L('Khách hàng', 'Client'), 0], null, ['15:00', L('Tổng kết năm', 'Year review'), 0]] },
              { r: '51K-123.45', car: true, cells: [['08:00', L('Đón khách', 'Pick-up'), 1], ['07:30', L('Công trường', 'Site visit'), 1], null, null, ['08:00', L('Chi nhánh 2', 'Branch 2'), 1]] },
            ]} />
        </Win>
        <Float icon={<CalendarDays className={ic} />} title={L('Họp quý · Phòng họp A', 'Quarterly · Room A')} sub={L('T5 31/12 · 10:00 – 11:30', 'Th 31/12 · 10:00 – 11:30')} className="right-0 top-[17.6em] w-[15.2em]">
          <div className="mt-[0.5em] flex items-center justify-between"><span className="flex -space-x-[0.3em]">{N.slice(0, 4).map((n, i) => <Av key={n} n={n} i={i} size={1.4} />)}</span><Badge tone="info">{L('Đã gửi thông báo', 'Invites sent')}</Badge></div>
        </Float>
      </>;

    case 'analytics':
      return <>
        <Win crumb={L('Báo cáo & phân tích', 'Reports & analytics')} title={L('Dashboard tự thiết kế · Ban giám đốc', 'Custom dashboard · Leadership')} action={L('Lưu dashboard', 'Save')} className="left-0 top-[1em] w-[34em]">
          <Builder palette={[{ icon: <BarChart3 className="h-[1em] w-[1em]" />, t: L('Biểu đồ cột', 'Bar') }, { icon: <LineChart className="h-[1em] w-[1em]" />, t: L('Đường', 'Line') }, { icon: <PieChart className="h-[1em] w-[1em]" />, t: L('Tròn', 'Pie') }, { icon: <Table2 className="h-[1em] w-[1em]" />, t: L('Bảng', 'Table') }, { icon: <Hash className="h-[1em] w-[1em]" />, t: L('Chỉ số', 'KPI') }]}
            canvas={<div className="grid grid-cols-2 gap-[0.4em]">
              <div className="rounded-[0.5em] border border-line p-[0.45em]"><p className="text-[0.5em] text-ink-muted">{L('Nhân sự', 'Headcount')}</p><p className="text-[1em] font-bold tabular-nums">526</p><p className="text-[0.48em] font-semibold text-accent-700">{L('+12 so với T11', '+12 vs Nov')}</p></div>
              <div className="flex items-center gap-[0.45em] rounded-[0.5em] border border-line p-[0.45em]"><span className="h-[2.4em] w-[2.4em] shrink-0 rounded-full" style={{ background: 'conic-gradient(#2878C8 0 58%, #14BBA6 58% 86%, #DCE7F1 86%)', WebkitMask: 'radial-gradient(circle, transparent 42%, #000 43%)', mask: 'radial-gradient(circle, transparent 42%, #000 43%)' }} /><span className="min-w-0 text-[0.48em] leading-tight text-ink-muted">{L('Theo khối', 'By division')}</span></div>
              <div className="col-span-2 rounded-[0.5em] border border-brand-300 p-[0.45em] ring-[0.12em] ring-brand-100"><p className="text-[0.52em] font-semibold">{L('Chi phí lương theo tháng', 'Payroll cost by month')}</p><div className="mt-[0.3em] flex h-[3.4em] items-end gap-[0.3em]">{[55, 60, 58, 66, 72, 100].map((h, i) => <span key={i} style={{ height: `${h}%` }} className={`flex-1 rounded-t-[0.2em] ${i === 5 ? 'bg-brand-600' : 'bg-brand-200'}`} />)}</div></div>
              <div className="relative col-span-2 flex h-[2.2em] items-center justify-center rounded-[0.5em] border-2 border-dashed border-brand-300 bg-brand-50/50 text-[0.5em] font-semibold text-brand-700">{L('Kéo biểu đồ vào đây', 'Drop a chart here')}<MousePointer2 className="absolute right-[18%] top-[30%] h-[1.8em] w-[1.8em] fill-white text-navy" /></div>
            </div>}
            props={{ t: L('Thuộc tính', 'Properties'), rows: [[L('Nguồn dữ liệu', 'Source'), L('Bảng lương đã chốt', 'Closed payroll')], [L('Nhóm theo', 'Group by'), L('Tháng', 'Month')], [L('Quyền xem', 'Visible to'), L('Ban giám đốc', 'Leadership')], [L('Bấm để mở chi tiết', 'Click to drill down'), <Toggle />]] }} />
        </Win>
        <Float icon={<BarChart3 className={ic} />} title={L('Chi tiết · tháng 12/2026', 'Detail · December 2026')} sub={L('Mở từ biểu đồ · theo quyền người xem', 'Opened from the chart · per viewer permissions')} className="right-[1em] top-[15.2em] w-[16.5em]">
          <ul className="mt-[0.5em] space-y-[0.3em]">{[[L('Khối kinh doanh', 'Sales'), 46], [L('Khối vận hành', 'Operations'), 34], [L('Khối văn phòng', 'Back office'), 20]].map(([t, p]) => <li key={t as string}><div className="flex justify-between text-[0.56em]"><span>{t}</span><b className="tabular-nums">{p}%</b></div><div className="mt-[0.15em]"><Bar p={p as number} /></div></li>)}</ul>
        </Float>
      </>;

    case 'nocode':
      return <>
        <Win crumb={L('No-code', 'No-code')} title={L('Biểu mẫu: Đề nghị tạm ứng', 'Form: Salary advance request')} tabs={[L('Biểu mẫu', 'Form'), L('Quy trình', 'Workflow'), L('Quy tắc', 'Rules')]} className="left-0 top-[1em] w-[34em]">
          <Builder palette={[{ icon: <Type className="h-[1em] w-[1em]" />, t: L('Văn bản', 'Text') }, { icon: <Hash className="h-[1em] w-[1em]" />, t: L('Số', 'Number') }, { icon: <CalendarDays className="h-[1em] w-[1em]" />, t: L('Ngày', 'Date') }, { icon: <ListChecks className="h-[1em] w-[1em]" />, t: L('Danh sách chọn', 'Dropdown') }, { icon: <Upload className="h-[1em] w-[1em]" />, t: L('Tệp đính kèm', 'Attachment') }, { icon: <Users className="h-[1em] w-[1em]" />, t: L('Nhân viên', 'Employee') }]}
            canvas={<div className="space-y-[0.2em] rounded-[0.5em] border border-line p-[0.35em]">
              <Field l={L('Người đề nghị', 'Requester')} v={`${N[2]} · ${L('lấy từ hồ sơ', 'from record')}`} />
              <Field l={L('Số tiền', 'Amount')} v="3.000.000" sel />
              <Field l={L('Lý do', 'Reason')} v={L('Việc gia đình', 'Family matter')} />
              <Field l={L('Người duyệt', 'Approver')} v={L('Quản lý trực tiếp → Kế toán', 'Line manager → Finance')} />
            </div>}
            props={{ t: L('Trường: Số tiền', 'Field: Amount'), rows: [[L('Kiểu', 'Type'), L('Số', 'Number')], [L('Bắt buộc', 'Required'), <Toggle />], [L('Giá trị tối đa', 'Maximum'), L('Theo quy chế', 'Per policy')], [L('Điều kiện duyệt', 'Approval rule'), L('> 5 triệu: thêm Giám đốc', '> 5m: add Director')]] }} />
        </Win>
        <Float icon={<Sparkles className={ic} />} title={L('Quy tắc tự động', 'Automatic rule')} sub={L('Khi còn 15 ngày hết thử việc → báo quản lý', '15 days before probation ends → notify manager')} className="right-[1em] top-[18.6em] w-[17em]" />
      </>;

    default:
      return null;
  }
}

function LayoutNine() {
  return <span className="grid h-[1.05em] w-[1.05em] grid-cols-3 gap-[0.08em]">{Array.from({ length: 9 }, (_, i) => <span key={i} className={`rounded-[0.05em] ${i === 2 ? 'bg-accent-700' : 'bg-accent-700/40'}`} />)}</span>;
}

/** Scene heights (em, scene width = 40em); taller scenes for the ones with a phone. */
const tall: Partial<Record<SolutionKey, number>> = { 'insurance-tax': 25.6, esign: 21, assets: 24.4, tasks: 27.6, calendar: 23.8, analytics: 24.4, nocode: 21.6, performance: 20, workflow: 21.5, rewards: 21.5, attendance: 23.5, shifts: 24, requests: 24, payroll: 24, training: 24, 'work-reports': 24, comms: 24 };

const label = {
  vi: (m: string) => `Minh hoạ giao diện phân hệ ${m} với dữ liệu mẫu`,
  en: (m: string) => `Illustration of the ${m} module interface with sample data`,
};

/** Hero illustration of a module page: its own code-built scene, labelled "illustration · sample data". */
export function ModuleHeroScene({ k, className = '' }: { k: SolutionKey; className?: string }) {
  const { c, locale } = useLocale();
  const name = label[locale === 'en' ? 'en' : 'vi'](c.solutions[k]?.name ?? k);
  if (k === 'ai') return <ModuleScene k={k} className={className} />;
  const phone = <div className="sm:hidden" role="img" aria-label={name}><div aria-hidden="true"><ModuleMobileScene k={k} /></div></div>;
  if (k === 'mobile') return (
    <figure className={className}>
      {phone}
      <div className="hidden sm:block"><ModuleScene k={k} /></div>
      <figcaption className="mt-5 flex justify-center sm:hidden"><IllustrationNote /></figcaption>
    </figure>
  );
  return (
    <figure className={className}>
      {phone}
      <div className="scene-wrap relative mx-auto hidden w-full max-w-[660px] sm:block" role="img" aria-label={name}>
        <div className="scene relative" style={{ height: `${tall[k] ?? 23}em` }} aria-hidden="true"><Body k={k} /></div>
      </div>
      <figcaption className="mt-5 flex justify-center"><IllustrationNote /></figcaption>
    </figure>
  );
}

