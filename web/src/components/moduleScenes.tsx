/**
 * Illustrative, code-built UI scenes for module, industry and agent pages. Not screenshots: sample data only,
 * no real people. Sized in `em`; `.scene` sets 1em = container width / 40 (index.css), so a scene scales with its column.
 * Every scene is one role="img" with a label, and a visible caption says it is an illustration with sample data.
 */
import type { ReactNode } from 'react';
import { BarChart3, Bell, Bot, CalendarDays, Check, CheckCircle2, ChevronRight, CircleDollarSign, ClipboardList, Clock4, FileSignature, FileText, FolderOpen, GitBranch, Home, LayoutGrid, ListChecks, Megaphone, MessageSquare, Package, Search, ShieldCheck, Sparkles, Users, Wallet } from 'lucide-react';
import type { SolutionKey } from '../i18n/routes';
import { useLocale } from '../i18n/context';
import { CheckinScreen, TimesheetScreen, AgeGenderScreen } from './appScreens';

type Tone = 'ok' | 'wait' | 'warn' | 'info' | 'muted';
const badge: Record<Tone, string> = {
  ok: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
  wait: 'bg-amber-50 text-amber-800 ring-amber-200',
  warn: 'bg-rose-50 text-rose-800 ring-rose-200',
  info: 'bg-brand-50 text-brand-800 ring-brand-200',
  muted: 'bg-slate-100 text-ink-muted ring-slate-200',
};
const Badge = ({ tone, children }: { tone: Tone; children: ReactNode }) => (
  <span style={{ fontSize: 'calc(100cqw / 40 * 0.6)' }} className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-[0.6em] py-[0.15em] font-semibold ring-1 ring-inset ${badge[tone]}`}>{children}</span>
);
const avatarTone = ['bg-brand-100 text-brand-800', 'bg-mint text-accent-800', 'bg-amber-100 text-amber-900', 'bg-violet-100 text-violet-800', 'bg-rose-100 text-rose-800'];
const Av = ({ n, i = 0, size = '1.9em' }: { n: string; i?: number; size?: string }) => (
  <span style={{ width: size, height: size }} className={`flex shrink-0 items-center justify-center rounded-full text-[0.62em] font-bold ${avatarTone[i % avatarTone.length]}`}>{n}</span>
);
const initials = (name: string) => name.split(' ').filter(Boolean).slice(-2).map(w => w[0]).join('').toUpperCase();

const cardShadow = 'shadow-[0_0.2em_0.5em_rgba(11,37,69,.06),0_1.6em_3em_-1.2em_rgba(11,37,69,.35)]';

/** Desktop app window: top bar, left rail, content. */
function Win({ crumb, title, children, className = '' }: { crumb: string; title: string; children: ReactNode; className?: string }) {
  const rail = [Home, Users, Clock4, Wallet, ClipboardList, BarChart3];
  return (
    <div className={`absolute overflow-hidden rounded-[1.1em] border border-line bg-white text-ink ${cardShadow} ${className}`}>
      <div className="flex items-center gap-[0.4em] border-b border-line bg-canvas px-[0.9em] py-[0.6em]">
        {['bg-rose-300', 'bg-amber-300', 'bg-emerald-300'].map(c => <span key={c} className={`h-[0.55em] w-[0.55em] rounded-full ${c}`} />)}
        <span className="ml-[0.8em] flex items-center gap-[0.3em] text-[0.62em] text-ink-muted">HROnline<ChevronRight className="h-[1em] w-[1em]" />{crumb}</span>
        <span className="ml-auto flex items-center gap-[0.5em] text-ink-soft"><Search className="h-[0.85em] w-[0.85em]" /><Bell className="h-[0.85em] w-[0.85em]" /></span>
      </div>
      <div className="flex">
        <div className="flex w-[2.6em] shrink-0 flex-col items-center gap-[0.85em] border-r border-line py-[0.9em] text-ink-soft">
          {rail.map((I, i) => <I key={i} className={`h-[0.95em] w-[0.95em] ${i === 0 ? 'text-brand-600' : ''}`} />)}
        </div>
        <div className="min-w-0 flex-1 p-[1em]">
          <p className="text-[0.92em] font-bold tracking-[-0.01em]">{title}</p>
          <div className="mt-[0.7em]">{children}</div>
        </div>
      </div>
    </div>
  );
}

/** Floating detail card over the window. */
function Float({ icon, title, sub, children, className }: { icon: ReactNode; title: string; sub?: string; children?: ReactNode; className: string }) {
  return (
    <div className={`absolute rounded-[1em] border border-line bg-white p-[0.9em] text-ink ${cardShadow} ${className}`}>
      <div className="flex items-start gap-[0.6em]">
        <span className="flex h-[2.1em] w-[2.1em] shrink-0 items-center justify-center rounded-[0.6em] bg-mint text-accent-700">{icon}</span>
        <span className="min-w-0 leading-tight"><span className="block text-[0.8em] font-semibold">{title}</span>{sub && <span className="mt-[0.2em] block text-[0.66em] text-ink-muted">{sub}</span>}</span>
      </div>
      {children}
    </div>
  );
}

/* ── Scene bodies ─────────────────────────────────────────────────────────── */
type Row = { cells: string[]; tone?: Tone; status?: string };
function Table({ cols, rows, foot }: { cols: string[]; rows: Row[]; foot?: [string, string] }) {
  return (
    <div className="overflow-hidden rounded-[0.6em] border border-line">
      <div className="grid bg-canvas px-[0.6em] py-[0.45em] text-[0.58em] font-semibold uppercase tracking-[0.04em] text-ink-muted" style={{ gridTemplateColumns: `1.6fr repeat(${cols.length - 1}, 1fr)` }}>
        {cols.map((c, i) => <span key={c} className={i ? 'text-right' : ''}>{c}</span>)}
      </div>
      {rows.map((r, j) => (
        <div key={j} className="grid items-center border-t border-line px-[0.6em] py-[0.5em] text-[0.66em]" style={{ gridTemplateColumns: `1.6fr repeat(${cols.length - 1}, 1fr)` }}>
          {r.cells.map((c, i) => i === 0
            ? <span key={i} className="flex min-w-0 items-center gap-[0.5em] font-medium"><Av n={initials(c)} i={j} size="1.7em" /><span className="truncate">{c}</span></span>
            : i === r.cells.length - 1 && r.status ? <span key={i} className="flex justify-end"><Badge tone={r.tone ?? 'muted'}>{r.status}</Badge></span>
            : <span key={i} className="text-right tabular-nums">{c}</span>)}
        </div>
      ))}
      {foot && <div className="flex justify-between border-t border-line bg-canvas px-[0.6em] py-[0.5em] text-[0.66em] font-semibold"><span>{foot[0]}</span><span className="tabular-nums">{foot[1]}</span></div>}
    </div>
  );
}

function Kanban({ cols }: { cols: { t: string; cards: { a: string; t: string; s?: string; tone?: Tone }[] }[] }) {
  return (
    <div className="grid grid-cols-4 gap-[0.5em]">
      {cols.map(col => (
        <div key={col.t} className="rounded-[0.6em] bg-canvas p-[0.45em]">
          <p className="flex items-center justify-between px-[0.2em] text-[0.58em] font-semibold text-ink-muted"><span className="truncate">{col.t}</span><span className="tabular-nums">{col.cards.length}</span></p>
          <div className="mt-[0.4em] space-y-[0.4em]">
            {col.cards.map((c, i) => (
              <div key={i} className="rounded-[0.5em] border border-line bg-white p-[0.45em]">
                <p className="text-[0.6em] font-semibold leading-snug">{c.t}</p>
                <div className="mt-[0.35em] flex items-center justify-between gap-[0.3em]"><Av n={initials(c.a)} i={i + col.t.length} size="1.5em" />{c.s && <Badge tone={c.tone ?? 'muted'}>{c.s}</Badge>}</div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

const rosterTone: Record<string, string> = { S: 'bg-brand-100 text-brand-800', C: 'bg-mint text-accent-800', Đ: 'bg-navy text-white', N: 'bg-navy text-white', P: 'bg-amber-100 text-amber-900', L: 'bg-amber-100 text-amber-900', '-': 'bg-slate-50 text-ink-soft', H: 'bg-violet-100 text-violet-800', I: 'bg-rose-100 text-rose-800', T: 'bg-emerald-100 text-emerald-900' };
function Roster({ days, rows, legend }: { days: string[]; rows: { who: string; cells: string[] }[]; legend: [string, string][] }) {
  return (
    <div>
      <div className="grid gap-[0.25em]" style={{ gridTemplateColumns: `6.2em repeat(${days.length}, minmax(0,1fr))` }}>
        <span />
        {days.map(d => <span key={d} className="text-center text-[0.56em] font-semibold text-ink-muted">{d}</span>)}
        {rows.map((r, j) => (
          <div key={r.who} className="contents">
            <span className="flex min-w-0 items-center gap-[0.35em] text-[0.62em] font-medium"><Av n={initials(r.who)} i={j} size="1.6em" /><span className="truncate">{r.who}</span></span>
            {r.cells.map((c, i) => <span key={i} className={`flex h-[1.9em] items-center justify-center rounded-[0.35em] text-[0.58em] font-semibold ${rosterTone[c] ?? rosterTone['-']}`}>{c}</span>)}
          </div>
        ))}
      </div>
      <div className="mt-[0.7em] flex flex-wrap gap-x-[0.9em] gap-y-[0.3em] text-[0.56em] text-ink-muted">
        {legend.map(([k, l]) => <span key={k} className="flex items-center gap-[0.35em]"><span className={`flex h-[1.3em] w-[1.3em] items-center justify-center rounded-[0.25em] text-[0.9em] font-semibold ${rosterTone[k]}`}>{k}</span>{l}</span>)}
      </div>
    </div>
  );
}

function List({ items }: { items: { icon?: ReactNode; t: string; s: string; status: string; tone: Tone; who?: string }[] }) {
  return (
    <ul className="space-y-[0.45em]">
      {items.map((it, i) => (
        <li key={i} className="flex items-center gap-[0.6em] rounded-[0.6em] border border-line px-[0.6em] py-[0.5em]">
          {it.who ? <Av n={initials(it.who)} i={i} size="1.9em" /> : <span className="flex h-[1.9em] w-[1.9em] shrink-0 items-center justify-center rounded-[0.5em] bg-brand-50 text-brand-700">{it.icon}</span>}
          <span className="min-w-0 flex-1 leading-tight"><span className="block truncate text-[0.68em] font-semibold">{it.t}</span><span className="mt-[0.15em] block truncate text-[0.58em] text-ink-muted">{it.s}</span></span>
          <Badge tone={it.tone}>{it.status}</Badge>
        </li>
      ))}
    </ul>
  );
}

function Score({ rows, total }: { rows: { t: string; w: string; p: number }[]; total: [string, string] }) {
  return (
    <div className="space-y-[0.55em]">
      {rows.map(r => (
        <div key={r.t}>
          <div className="flex justify-between gap-[0.5em] text-[0.64em]"><span className="truncate font-medium">{r.t}</span><span className="shrink-0 tabular-nums text-ink-muted">{r.w} · <b className="text-ink">{r.p}%</b></span></div>
          <div className="mt-[0.25em] h-[0.45em] overflow-hidden rounded-full bg-canvas"><span style={{ width: `${Math.min(r.p, 100)}%` }} className={`block h-full rounded-full ${r.p >= 100 ? 'bg-accent-500' : r.p >= 80 ? 'bg-brand-500' : 'bg-amber-400'}`} /></div>
        </div>
      ))}
      <div className="flex items-end justify-between border-t border-dashed border-line pt-[0.5em]"><span className="text-[0.64em] text-ink-muted">{total[0]}</span><span className="text-[1.3em] font-bold leading-none tabular-nums">{total[1]}</span></div>
    </div>
  );
}

function Flow({ nodes, cond }: { nodes: { t: string; s: string; done?: boolean; now?: boolean }[]; cond: string }) {
  return (
    <div className="relative">
      <ol className="space-y-[0.5em]">
        {nodes.map((n, i) => (
          <li key={i} className="relative flex items-center gap-[0.6em]">
            <span className={`relative z-10 flex h-[1.8em] w-[1.8em] shrink-0 items-center justify-center rounded-full text-[0.62em] font-bold ${n.done ? 'bg-accent-500 text-white' : n.now ? 'bg-brand-600 text-white ring-[0.25em] ring-brand-100' : 'bg-canvas text-ink-muted ring-1 ring-line'}`}>{n.done ? <Check className="h-[1em] w-[1em]" strokeWidth={3} /> : i + 1}</span>
            {i < nodes.length - 1 && <span className="absolute left-[0.55em] top-[1.6em] h-[1.4em] w-px bg-line" />}
            <span className={`flex min-w-0 flex-1 items-center justify-between gap-[0.5em] rounded-[0.6em] border px-[0.6em] py-[0.4em] ${n.now ? 'border-brand-300 bg-brand-50' : 'border-line'}`}>
              <span className="min-w-0 leading-tight"><span className="block truncate text-[0.66em] font-semibold">{n.t}</span><span className="block truncate text-[0.56em] text-ink-muted">{n.s}</span></span>
            </span>
          </li>
        ))}
      </ol>
      <p className="mt-[0.6em] flex items-center gap-[0.4em] rounded-[0.5em] bg-amber-50 px-[0.6em] py-[0.4em] text-[0.58em] font-medium text-amber-900 ring-1 ring-inset ring-amber-200"><GitBranch className="h-[1.2em] w-[1.2em] shrink-0" />{cond}</p>
    </div>
  );
}

function Dash({ kpis, bars, months, chart }: { kpis: [string, string, string][]; bars: number[]; months: string[]; chart: string }) {
  return (
    <div>
      <div className="grid grid-cols-3 gap-[0.5em]">
        {kpis.map(([l, v, d]) => <div key={l} className="rounded-[0.6em] border border-line p-[0.55em]"><p className="truncate text-[0.56em] text-ink-muted">{l}</p><p className="mt-[0.15em] text-[1.1em] font-bold leading-none tabular-nums">{v}</p><p className="mt-[0.3em] text-[0.54em] font-semibold text-accent-700">{d}</p></div>)}
      </div>
      <div className="mt-[0.6em] rounded-[0.6em] border border-line p-[0.6em]">
        <p className="text-[0.6em] font-semibold">{chart}</p>
        <div className="mt-[0.5em] flex h-[5.2em] items-end gap-[0.45em]">{bars.map((h, i) => <span key={i} style={{ height: `${h}%` }} className={`flex-1 rounded-t-[0.3em] ${i === bars.length - 1 ? 'bg-brand-600' : 'bg-brand-200'}`} />)}</div>
        <div className="mt-[0.3em] flex gap-[0.45em] text-center text-[0.52em] text-ink-soft">{months.map(m => <span key={m} className="flex-1">{m}</span>)}</div>
      </div>
    </div>
  );
}

function Profile({ name, role, tags, rows, timeline }: { name: string; role: string; tags: string[]; rows: [string, string][]; timeline: [string, string][] }) {
  return (
    <div className="grid grid-cols-[1fr_1fr] gap-[0.7em]">
      <div className="rounded-[0.6em] border border-line p-[0.7em]">
        <div className="flex items-center gap-[0.6em]"><Av n={initials(name)} size="2.6em" /><span className="min-w-0 leading-tight"><span className="block truncate text-[0.74em] font-semibold">{name}</span><span className="block truncate text-[0.58em] text-ink-muted">{role}</span></span></div>
        <div className="mt-[0.55em] flex flex-wrap gap-[0.3em]">{tags.map((t, i) => <Badge key={t} tone={i === 0 ? 'ok' : 'info'}>{t}</Badge>)}</div>
        <dl className="mt-[0.6em] space-y-[0.35em] text-[0.6em]">{rows.map(([k, v]) => <div key={k} className="flex justify-between gap-[0.5em] border-b border-line pb-[0.3em] last:border-0"><dt className="text-ink-muted">{k}</dt><dd className="truncate font-medium">{v}</dd></div>)}</dl>
      </div>
      <div className="rounded-[0.6em] border border-line p-[0.7em]">
        <ol className="space-y-[0.55em]">{timeline.map(([d, t], i) => <li key={i} className="flex gap-[0.5em]"><span className={`mt-[0.25em] h-[0.55em] w-[0.55em] shrink-0 rounded-full ${i === 0 ? 'bg-brand-600' : 'bg-brand-200'}`} /><span className="leading-tight"><span className="block text-[0.56em] text-ink-muted tabular-nums">{d}</span><span className="block text-[0.62em] font-medium">{t}</span></span></li>)}</ol>
      </div>
    </div>
  );
}

function Feed({ posts }: { posts: { a: string; t: string; meta: string; tone?: Tone; tag?: string }[] }) {
  return (
    <ul className="space-y-[0.5em]">
      {posts.map((p, i) => (
        <li key={i} className="rounded-[0.6em] border border-line p-[0.6em]">
          <div className="flex items-center gap-[0.5em]"><Av n={initials(p.a)} i={i} size="1.8em" /><span className="min-w-0 flex-1 truncate text-[0.62em] font-semibold">{p.a}</span>{p.tag && <Badge tone={p.tone ?? 'info'}>{p.tag}</Badge>}</div>
          <p className="mt-[0.4em] text-[0.64em] leading-snug">{p.t}</p>
          <p className="mt-[0.3em] text-[0.56em] text-ink-muted">{p.meta}</p>
        </li>
      ))}
    </ul>
  );
}

function Form({ fields, submit }: { fields: [string, string][]; submit: string }) {
  return (
    <div className="grid grid-cols-[1fr_0.75fr] gap-[0.7em]">
      <div className="space-y-[0.45em]">{fields.map(([l, v]) => <div key={l}><p className="text-[0.56em] font-semibold text-ink-muted">{l}</p><p className="mt-[0.15em] rounded-[0.45em] border border-line px-[0.55em] py-[0.35em] text-[0.62em]">{v}</p></div>)}
        <span className="mt-[0.3em] inline-flex rounded-[0.5em] bg-brand-600 px-[0.9em] py-[0.4em] text-[0.62em] font-semibold text-white">{submit}</span></div>
      <div className="space-y-[0.35em] rounded-[0.6em] bg-canvas p-[0.5em]">{['Aa', '123', '31', '▾', '⇪', '✓'].map((x, i) => <div key={i} className="flex items-center gap-[0.4em] rounded-[0.4em] border border-dashed border-ink-soft/40 bg-white px-[0.5em] py-[0.3em] text-[0.58em] text-ink-muted"><span className="w-[1.6em] font-semibold text-brand-700">{x}</span><span className="h-[0.4em] flex-1 rounded-full bg-slate-100" /></div>)}</div>
    </div>
  );
}

/* ── Copy and data per module (sample data) ───────────────────────────────── */
const NAMES = { vi: ['Nguyễn Văn A', 'Trần Thị B', 'Lê Văn C', 'Phạm Thị D', 'Hoàng Văn E'], en: ['Nguyen Van A', 'Tran Thi B', 'Le Van C', 'Pham Thi D', 'Hoang Van E'] };
function useData() {
  const { locale } = useLocale();
  const vi = locale !== 'en';
  const N = vi ? NAMES.vi : NAMES.en;
  const L = (a: string, b: string) => (vi ? a : b);
  return { vi, N, L };
}

export type SceneKey = SolutionKey;

function SceneBody({ k }: { k: SceneKey }) {
  const { N, L } = useData();
  const ok = L('Đã duyệt', 'Approved'), wait = L('Chờ duyệt', 'Pending');
  switch (k) {
    case 'payroll':
      return <>
        <Win crumb={L('Tính lương', 'Payroll')} title={L('Bảng lương tháng 12/2026 · Văn phòng', 'Payroll December 2026 · Head office')} className="left-0 top-[1.4em] w-[33em]">
          <Table cols={[L('Nhân viên', 'Employee'), L('Công', 'Days'), L('Tổng thu nhập', 'Gross'), L('Thực lĩnh', 'Net'), '']}
            rows={[
              { cells: [N[0], '22', '18.500.000', '16.504.000', ''], status: L('Đã kiểm', 'Checked'), tone: 'ok' },
              { cells: [N[1], '21,5', '14.200.000', '12.709.000', ''], status: L('Đã kiểm', 'Checked'), tone: 'ok' },
              { cells: [N[2], '19', '12.800.000', '11.456.000', ''], status: L('Cần xem', 'Review'), tone: 'warn' },
              { cells: [N[3], '22', '21.000.000', '18.420.000', ''], status: L('Đã kiểm', 'Checked'), tone: 'ok' },
            ]}
            foot={[L('Tổng chi lương (mẫu)', 'Total payroll (sample)'), '59.089.000']} />
        </Win>
        <Float icon={<ShieldCheck className="h-[1.1em] w-[1.1em]" />} title={L('Duyệt bảng lương', 'Payroll approval')} sub={L('Kế toán → Giám đốc', 'Finance → Director')} className="right-0 top-[17.2em] w-[15em]">
          <div className="mt-[0.6em] flex items-center justify-between text-[0.64em]"><span className="text-ink-muted">{L('Bước 2/2', 'Step 2/2')}</span><Badge tone="wait">{wait}</Badge></div>
        </Float>
      </>;
    case 'insurance-tax':
      return <>
        <Win crumb={L('Bảo hiểm & Thuế', 'Insurance & tax')} title={L('Biến động BHXH kỳ 12/2026', 'Insurance changes, December 2026')} className="left-0 top-[1.4em] w-[33em]">
          <List items={[
            { who: N[4], t: L('Báo tăng · nhân viên mới', 'Register · new hire'), s: L('Hợp đồng từ 01/12', 'Contract from 01/12'), status: L('Chờ nộp', 'To submit'), tone: 'wait' },
            { who: N[2], t: L('Điều chỉnh mức đóng', 'Adjust insured salary'), s: L('Phụ lục tăng lương 01/12', 'Pay-rise annex 01/12'), status: L('Chờ nộp', 'To submit'), tone: 'wait' },
            { who: N[1], t: L('Báo giảm · nghỉ việc', 'De-register · leaver'), s: L('Nghỉ việc 30/11', 'Left 30/11'), status: L('Đã nộp', 'Submitted'), tone: 'ok' },
            { who: N[3], t: L('Thai sản', 'Maternity'), s: L('Từ 15/11', 'From 15/11'), status: L('Theo dõi', 'Tracking'), tone: 'info' },
          ]} />
        </Win>
        <Float icon={<CircleDollarSign className="h-[1.1em] w-[1.1em]" />} title={L('Thuế TNCN đã khấu trừ', 'PIT withheld')} sub={L('Lấy từ bảng lương đã chốt', 'From the closed payroll')} className="right-0 top-[18.4em] w-[15em]">
          <p className="mt-[0.5em] text-[1.25em] font-bold tabular-nums">4.316.000</p><p className="text-[0.58em] text-ink-muted">{L('Tháng 12/2026 · dữ liệu mẫu', 'December 2026 · sample')}</p>
        </Float>
      </>;
    case 'requests':
      return <>
        <Win crumb={L('Đơn từ', 'Requests')} title={L('Đơn chờ tôi duyệt', 'Waiting for my approval')} className="left-0 top-[1.4em] w-[32em]">
          <List items={[
            { who: N[1], t: L('Nghỉ phép năm · 2 ngày', 'Annual leave · 2 days'), s: L('29–30/12 · còn 6 ngày phép', '29–30/12 · 6 days left'), status: wait, tone: 'wait' },
            { who: N[2], t: L('Tăng ca · 3 giờ', 'Overtime · 3 hours'), s: L('26/12 · 18:00–21:00', '26/12 · 18:00–21:00'), status: wait, tone: 'wait' },
            { who: N[3], t: L('Bổ sung công', 'Attendance correction'), s: L('22/12 · quên chấm ra', '22/12 · missed clock-out'), status: ok, tone: 'ok' },
            { who: N[4], t: L('Công tác', 'Business travel'), s: L('05–07/01 · Đà Nẵng', '05–07/01 · Da Nang'), status: ok, tone: 'ok' },
          ]} />
        </Win>
        <Float icon={<CheckCircle2 className="h-[1.1em] w-[1.1em]" />} title={L('Đã vào bảng công', 'Added to timesheet')} sub={L('Quỹ phép cập nhật: còn 4 ngày', 'Balance updated: 4 days left')} className="right-0 top-[19em] w-[15em]" />
      </>;
    case 'workflow':
      return <>
        <Win crumb={L('Quy trình duyệt', 'Approval workflows')} title={L('Quy trình: Nghỉ phép', 'Workflow: Leave')} className="left-0 top-[1em] w-[27em]">
          <Flow nodes={[
            { t: L('Nhân viên gửi đơn', 'Employee submits'), s: L('Kiểm tra quỹ phép', 'Balance checked'), done: true },
            { t: L('Quản lý trực tiếp', 'Line manager'), s: L('Theo sơ đồ tổ chức', 'From the org chart'), done: true },
            { t: L('Trưởng bộ phận', 'Head of department'), s: L('Chỉ khi nghỉ trên 3 ngày', 'Only over 3 days'), now: true },
            { t: L('HR ghi nhận', 'HR records'), s: L('Cập nhật bảng công', 'Timesheet updated') },
          ]} cond={L('Điều kiện: số ngày nghỉ > 3', 'Condition: days of leave > 3')} />
        </Win>
        <Float icon={<GitBranch className="h-[1.1em] w-[1.1em]" />} title={L('Ủy quyền duyệt', 'Delegation')} sub={L('26/12 – 02/01 → Phó phòng', '26/12 – 02/01 → Deputy')} className="right-0 top-[6em] w-[14.5em]">
          <div className="mt-[0.6em] space-y-[0.3em] text-[0.6em]">
            <p className="flex justify-between"><span className="text-ink-muted">{L('Đang chờ', 'Waiting')}</span><b className="tabular-nums">3</b></p>
            <p className="flex justify-between"><span className="text-ink-muted">{L('Quá hạn', 'Overdue')}</span><b className="tabular-nums text-rose-700">1</b></p>
          </div>
        </Float>
      </>;
    case 'shifts':
    case 'calendar': {
      const days = L('T2 T3 T4 T5 T6 T7 CN', 'Mo Tu We Th Fr Sa Su').split(' ');
      const cal = k === 'calendar';
      return <>
        <Win crumb={cal ? L('Lịch biểu', 'Calendar') : L('Xếp ca', 'Rostering')} title={cal ? L('Lịch nhóm · tuần 52', 'Team calendar · week 52') : L('Lịch ca · Tổ 1 · tuần 52', 'Roster · Team 1 · week 52')} className="left-0 top-[1.4em] w-[33em]">
          <Roster days={days}
            rows={cal
              ? [{ who: N[0], cells: ['H', 'S', 'S', 'I', 'S', '-', '-'] }, { who: N[1], cells: ['L', 'L', 'S', 'S', 'T', '-', '-'] }, { who: N[2], cells: ['S', 'H', 'S', 'S', 'S', '-', '-'] }, { who: N[3], cells: ['S', 'S', 'T', 'T', 'S', '-', '-'] }]
              : [{ who: N[0], cells: ['S', 'S', 'C', 'C', 'Đ', '-', 'S'] }, { who: N[1], cells: ['C', 'C', '-', 'S', 'S', 'S', 'C'] }, { who: N[2], cells: ['Đ', 'Đ', 'Đ', '-', '-', 'C', 'C'] }, { who: N[3], cells: ['P', 'P', 'S', 'S', 'C', 'Đ', '-'] }]}
            legend={cal
              ? [['S', L('Ca làm', 'Shift')], ['L', L('Nghỉ phép', 'Leave')], ['H', L('Họp', 'Meeting')], ['I', L('Phỏng vấn', 'Interview')], ['T', L('Đào tạo', 'Training')]]
              : [['S', L('Ca sáng', 'Morning')], ['C', L('Ca chiều', 'Afternoon')], ['Đ', L('Ca đêm', 'Night')], ['P', L('Nghỉ phép', 'Leave')]]} />
        </Win>
        <Float icon={cal ? <CalendarDays className="h-[1.1em] w-[1.1em]" /> : <Bell className="h-[1.1em] w-[1.1em]" />} title={cal ? L('Phòng họp A · 14:00', 'Room A · 2 pm') : L('Cảnh báo trước khi lưu', 'Warning before saving')} sub={cal ? L('Trùng lịch: 1 người đang nghỉ phép', 'Clash: 1 attendee on leave') : L('Lê Văn C: ca đêm liên tiếp, kiểm tra giờ nghỉ', 'Le Van C: consecutive nights, check rest')} className="right-0 top-[18.2em] w-[16em]" />
      </>;
    }
    case 'recruitment':
      return <>
        <Win crumb={L('Tuyển dụng', 'Recruitment')} title={L('Nhân viên bán hàng · 3 vị trí', 'Sales associate · 3 openings')} className="left-0 top-[1.4em] w-[34em]">
          <Kanban cols={[
            { t: L('Ứng tuyển', 'Applied'), cards: [{ a: L('Võ Thị F', 'Vo Thi F'), t: L('Võ Thị F · 2 năm KN', 'Vo Thi F · 2 yrs exp.'), s: 'Web', tone: 'muted' }, { a: L('Đặng Văn G', 'Dang Van G'), t: L('Đặng Văn G · mới ra trường', 'Dang Van G · graduate'), s: L('Giới thiệu', 'Referral'), tone: 'info' }] },
            { t: L('Sàng lọc', 'Screening'), cards: [{ a: L('Bùi Thị H', 'Bui Thi H'), t: L('Bùi Thị H · 3 năm KN', 'Bui Thi H · 3 yrs exp.'), s: L('Phù hợp', 'Fit'), tone: 'ok' }] },
            { t: L('Phỏng vấn', 'Interview'), cards: [{ a: L('Đỗ Văn K', 'Do Van K'), t: L('Đỗ Văn K · vòng 1', 'Do Van K · round 1'), s: '28/12', tone: 'wait' }, { a: L('Ngô Thị M', 'Ngo Thi M'), t: L('Ngô Thị M · vòng 2', 'Ngo Thi M · round 2'), s: '29/12', tone: 'wait' }] },
            { t: 'Offer', cards: [{ a: L('Lý Văn P', 'Ly Van P'), t: L('Lý Văn P · offer', 'Ly Van P · offer'), s: wait, tone: 'wait' }] },
          ]} />
        </Win>
        <Float icon={<Users className="h-[1.1em] w-[1.1em]" />} title={L('Nhận việc 02/01', 'Starts 02/01')} sub={L('Chuyển thành hồ sơ nhân viên', 'Becomes an employee record')} className="right-0 top-[18.6em] w-[15em]" />
      </>;
    case 'tasks':
      return <>
        <Win crumb={L('Công việc', 'Tasks')} title={L('Dự án: Khai trương chi nhánh mới', 'Project: New branch opening')} className="left-0 top-[1.4em] w-[34em]">
          <Kanban cols={[
            { t: L('Cần làm', 'To do'), cards: [{ a: N[4], t: L('Tuyển 6 nhân viên', 'Hire 6 staff'), s: '10/01', tone: 'muted' }, { a: N[1], t: L('Đặt đồng phục', 'Order uniforms'), s: '08/01', tone: 'muted' }] },
            { t: L('Đang làm', 'Doing'), cards: [{ a: N[0], t: L('Lập lịch ca tháng 1', 'January roster'), s: '30/12', tone: 'wait' }] },
            { t: L('Chờ nghiệm thu', 'Review'), cards: [{ a: N[2], t: L('Hợp đồng thuê mặt bằng', 'Lease contract'), s: '27/12', tone: 'info' }] },
            { t: L('Xong', 'Done'), cards: [{ a: N[3], t: L('Khảo sát địa điểm', 'Site survey'), s: ok, tone: 'ok' }] },
          ]} />
        </Win>
        <Float icon={<ListChecks className="h-[1.1em] w-[1.1em]" />} title={L('Khối lượng tuần này', 'Workload this week')} sub={L('Nguyễn Văn A: 9 việc · cao', 'Nguyen Van A: 9 tasks · high')} className="right-0 top-[18.6em] w-[15em]" />
      </>;
    case 'performance':
      return <>
        <Win crumb={L('Đánh giá', 'Performance')} title={L('KPI quý 4/2026 · Trần Thị B', 'Q4 2026 KPIs · Tran Thi B')} className="left-0 top-[1.4em] w-[30em]">
          <Score rows={[
            { t: L('Doanh số cửa hàng', 'Store sales'), w: '40%', p: 104 },
            { t: L('Tỷ lệ giữ chân nhân viên', 'Staff retention'), w: '25%', p: 92 },
            { t: L('Điểm đánh giá khách hàng', 'Customer rating'), w: '20%', p: 88 },
            { t: L('Hoàn thành đào tạo', 'Training completion'), w: '15%', p: 75 },
          ]} total={[L('Điểm tổng (mẫu)', 'Total score (sample)'), '94,6']} />
        </Win>
        <Float icon={<Check className="h-[1.1em] w-[1.1em]" />} title={L('Quy trình đánh giá', 'Review steps')} className="right-0 top-[13.5em] w-[15em]">
          <ol className="mt-[0.6em] space-y-[0.35em] text-[0.62em]">
            {[[L('Tự đánh giá', 'Self-review'), 'ok'], [L('Quản lý chấm', 'Manager score'), 'ok'], [L('Hiệu chỉnh', 'Calibration'), 'wait']].map(([t, s]) => <li key={t} className="flex items-center justify-between gap-[0.5em]"><span>{t}</span><Badge tone={s as Tone}>{s === 'ok' ? L('Xong', 'Done') : L('Đang chờ', 'Waiting')}</Badge></li>)}
          </ol>
        </Float>
      </>;
    case 'training':
      return <>
        <Win crumb={L('Đào tạo', 'Training')} title={L('Khoá được giao · Phòng kinh doanh', 'Assigned courses · Sales team')} className="left-0 top-[1.4em] w-[30em]">
          <Score rows={[
            { t: L('Hội nhập nhân viên mới', 'New-hire onboarding'), w: L('12 người', '12 people'), p: 100 },
            { t: L('An toàn lao động định kỳ', 'Periodic safety training'), w: L('18 người', '18 people'), p: 83 },
            { t: L('Kỹ năng tư vấn khách hàng', 'Customer advice skills'), w: L('9 người', '9 people'), p: 56 },
          ]} total={[L('Tỷ lệ hoàn thành (mẫu)', 'Completion (sample)'), '81%']} />
        </Win>
        <Float icon={<ShieldCheck className="h-[1.1em] w-[1.1em]" />} title={L('Chứng nhận sắp hết hạn', 'Certificates expiring')} sub={L('3 người trong 30 ngày tới', '3 people in the next 30 days')} className="right-0 top-[15em] w-[15em]">
          <div className="mt-[0.5em]"><Badge tone="wait">{L('Đã nhắc', 'Reminded')}</Badge></div>
        </Float>
      </>;
    case 'rewards':
      return <>
        <Win crumb={L('Khen thưởng', 'Rewards')} title={L('Đề xuất khen thưởng tháng 12', 'December reward proposals')} className="left-0 top-[1.4em] w-[32em]">
          <List items={[
            { who: N[1], t: L('Hoàn thành dự án trước hạn', 'Project delivered early'), s: L('2.000.000 đ · ngân sách phòng', '2,000,000 VND · team budget'), status: wait, tone: 'wait' },
            { who: N[2], t: L('Sáng kiến giảm thời gian chốt công', 'Idea that cut close time'), s: L('1.500.000 đ', '1,500,000 VND'), status: ok, tone: 'ok' },
            { who: N[4], t: L('Khách hàng khen ngợi', 'Customer praise'), s: L('Ghi nhận công khai', 'Public recognition'), status: L('Đã đăng', 'Posted'), tone: 'info' },
          ]} />
        </Win>
        <Float icon={<Wallet className="h-[1.1em] w-[1.1em]" />} title={L('Ngân sách quý 4', 'Q4 budget')} sub={L('Đã dùng 68% · dữ liệu mẫu', '68% used · sample')} className="right-0 top-[16.6em] w-[15em]">
          <div className="mt-[0.6em] h-[0.45em] overflow-hidden rounded-full bg-canvas"><span className="block h-full w-[68%] rounded-full bg-accent-500" /></div>
        </Float>
      </>;
    case 'documents':
    case 'esign': {
      const sign = k === 'esign';
      return <>
        <Win crumb={sign ? L('Trình ký', 'E-signature') : L('Tài liệu', 'Documents')} title={sign ? L('Tài liệu đang trình ký', 'Out for signature') : L('Quy chế & quy trình', 'Policies & procedures')} className="left-0 top-[1.4em] w-[32em]">
          <List items={sign ? [
            { icon: <FileSignature className="h-[1em] w-[1em]" />, t: L('HĐLĐ · Hoàng Văn E', 'Labour contract · Hoang Van E'), s: L('Người lao động → Giám đốc', 'Employee → Director'), status: L('Chờ ký 1/2', 'Signing 1/2'), tone: 'wait' },
            { icon: <FileSignature className="h-[1em] w-[1em]" />, t: L('Phụ lục tăng lương · Lê Văn C', 'Pay annex · Le Van C'), s: L('Đã ký đủ 24/12', 'Fully signed 24/12'), status: L('Đã ký', 'Signed'), tone: 'ok' },
            { icon: <FileSignature className="h-[1em] w-[1em]" />, t: L('Quyết định điều chuyển', 'Transfer decision'), s: L('Hạn ký 30/12', 'Due 30/12'), status: L('Đang chờ', 'Waiting'), tone: 'info' },
          ] : [
            { icon: <FileText className="h-[1em] w-[1em]" />, t: L('Nội quy lao động', 'Work rules'), s: L('Phiên bản 3 · áp dụng toàn công ty', 'Version 3 · company-wide'), status: L('Đã ban hành', 'Published'), tone: 'ok' },
            { icon: <FileText className="h-[1em] w-[1em]" />, t: L('Quy chế lương thưởng 2027', 'Pay & bonus policy 2027'), s: L('Bản nháp · chờ duyệt', 'Draft · in approval'), status: wait, tone: 'wait' },
            { icon: <FolderOpen className="h-[1em] w-[1em]" />, t: L('Biểu mẫu nhân viên', 'Employee forms'), s: L('Chỉ xem · tải về', 'View · download'), status: L('Công khai', 'Shared'), tone: 'info' },
          ]} />
        </Win>
        <Float icon={sign ? <ShieldCheck className="h-[1.1em] w-[1.1em]" /> : <CheckCircle2 className="h-[1.1em] w-[1.1em]" />} title={sign ? L('Nhật ký ký', 'Signing log') : L('Xác nhận đã đọc', 'Read confirmations')} sub={sign ? L('Ai ký · lúc nào · từ thiết bị nào', 'Who signed · when · from which device') : L('412 / 450 nhân viên · dữ liệu mẫu', '412 / 450 employees · sample')} className="right-0 top-[16.4em] w-[15.5em]" />
      </>;
    }
    case 'assets':
      return <>
        <Win crumb={L('Tài sản', 'Assets')} title={L('Cấp phát · Hoàng Văn E', 'Issued · Hoang Van E')} className="left-0 top-[1.4em] w-[32em]">
          <List items={[
            { icon: <Package className="h-[1em] w-[1em]" />, t: L('Laptop · TS-0142', 'Laptop · AS-0142'), s: L('Bàn giao 02/03/2025', 'Issued 02/03/2025'), status: L('Đã xác nhận', 'Confirmed'), tone: 'ok' },
            { icon: <Package className="h-[1em] w-[1em]" />, t: L('Điện thoại công ty · TS-0388', 'Company phone · AS-0388'), s: L('Bàn giao 10/06/2025', 'Issued 10/06/2025'), status: L('Đã xác nhận', 'Confirmed'), tone: 'ok' },
            { icon: <Package className="h-[1em] w-[1em]" />, t: L('Đồng phục · 2 bộ', 'Uniform · 2 sets'), s: L('Bàn giao 02/03/2025', 'Issued 02/03/2025'), status: L('Đã xác nhận', 'Confirmed'), tone: 'ok' },
          ]} />
        </Win>
        <Float icon={<ClipboardList className="h-[1.1em] w-[1.1em]" />} title={L('Thu hồi khi nghỉ việc', 'Recover on exit')} sub={L('Quyết định thôi việc 31/12 → 3 mục', 'Termination 31/12 → 3 items')} className="right-0 top-[16.4em] w-[15.5em]"><div className="mt-[0.5em]"><Badge tone="wait">{L('Cần thu hồi', 'To recover')}</Badge></div></Float>
      </>;
    case 'core-hr':
      return <>
        <Win crumb={L('Hồ sơ nhân sự', 'Core HR')} title={L('Hồ sơ nhân viên', 'Employee record')} className="left-0 top-[1.4em] w-[33em]">
          <Profile name={N[1]} role={L('Trưởng nhóm kinh doanh · Chi nhánh HCM', 'Sales team lead · HCMC branch')} tags={[L('Đang làm việc', 'Active'), L('HĐ xác định thời hạn', 'Fixed-term contract')]}
            rows={[[L('Ngày vào làm', 'Start date'), '02/03/2023'], [L('Quản lý trực tiếp', 'Line manager'), N[0]], [L('Hợp đồng đến', 'Contract until'), '28/02/2027']]}
            timeline={[['01/01/2027', L('Điều chỉnh lương · chờ hiệu lực', 'Pay adjustment · pending')], ['01/07/2025', L('Bổ nhiệm trưởng nhóm', 'Promoted to team lead')], ['02/03/2024', L('Ký HĐ 24 tháng', '24-month contract')], ['02/03/2023', L('Nhận việc', 'Joined')]]} />
        </Win>
        <Float icon={<Bell className="h-[1.1em] w-[1.1em]" />} title={L('Hợp đồng sắp hết hạn', 'Contracts expiring')} sub={L('7 hợp đồng trong 60 ngày · mẫu', '7 contracts in 60 days · sample')} className="right-0 top-[18.2em] w-[15em]" />
      </>;
    case 'analytics':
      return <>
        <Win crumb={L('Báo cáo', 'Reports')} title={L('Tổng quan nhân sự · 12/2026', 'Workforce overview · Dec 2026')} className="left-0 top-[1.4em] w-[30em]">
          <Dash kpis={[[L('Nhân sự', 'Headcount'), '526', L('+12 so với T11', '+12 vs Nov')], [L('Nghỉ việc', 'Turnover'), '1,9%', L('−0,4 điểm', '−0.4 pts')], [L('Chi phí lương', 'Payroll cost'), '8,4 tỷ', L('đã chốt', 'closed')]]}
            bars={[62, 66, 70, 74, 81, 100]} months={['07', '08', '09', '10', '11', '12']} chart={L('Quy mô nhân sự theo tháng', 'Headcount by month')} />
        </Win>
        <div className="absolute right-0 top-[0.4em] text-[0.8em]"><AgeGenderScreen /></div>
      </>;
    case 'comms':
    case 'teams':
    case 'work-reports': {
      const posts = k === 'comms'
        ? [{ a: L('Phòng Nhân sự', 'HR team'), t: L('Lịch nghỉ Tết Nguyên đán 2027 và lịch làm bù', 'Lunar New Year 2027 holiday schedule'), meta: L('Bắt buộc xác nhận · 380 đã đọc', 'Read confirmation required · 380 read'), tag: L('Thông báo', 'Notice'), tone: 'wait' as Tone },
           { a: N[0], t: L('Cảm ơn nhóm kho đã hỗ trợ kiểm kê cuối năm!', 'Thanks to the warehouse team for the year-end count!'), meta: L('Ghi nhận · 42 lượt thích', 'Recognition · 42 likes'), tag: L('Ghi nhận', 'Kudos'), tone: 'ok' as Tone },
           { a: L('Ban Giám đốc', 'Leadership'), t: L('Khảo sát mức độ hài lòng cuối năm', 'Year-end satisfaction survey'), meta: L('Ẩn danh · hạn 05/01', 'Anonymous · closes 05/01'), tag: L('Khảo sát', 'Survey'), tone: 'info' as Tone }]
        : k === 'teams'
        ? [{ a: N[0], t: L('Mọi người kiểm tra lịch ca tuần sau giúp mình nhé.', 'Please check next week’s roster.'), meta: L('Nhóm Cửa hàng Quận 1 · 09:12', 'Store District 1 group · 09:12') },
           { a: N[2], t: L('Đã nhận ca tối thứ Sáu, chờ quản lý duyệt.', 'Took the Friday evening shift, waiting for approval.'), meta: L('Gắn với yêu cầu đổi ca', 'Linked to swap request'), tag: L('Đổi ca', 'Swap'), tone: 'wait' as Tone },
           { a: N[3], t: L('Tài liệu hướng dẫn quầy mới mình để trong thư mục nhóm.', 'The new counter guide is in the team folder.'), meta: L('Tệp đính kèm · 1', 'Attachment · 1') }]
        : [{ a: N[1], t: L('Đã làm: chốt 3 hợp đồng, gọi lại 12 khách. Kế hoạch: demo cho 2 khách mới.', 'Done: 3 deals closed, 12 call-backs. Next: 2 demos.'), meta: L('Báo cáo ngày 26/12', 'Daily report 26/12'), tag: L('Đã nhận xét', 'Reviewed'), tone: 'ok' as Tone },
           { a: N[2], t: L('Vướng mắc: chưa nhận được báo giá vận chuyển.', 'Blocker: shipping quote not received.'), meta: L('Báo cáo ngày 26/12', 'Daily report 26/12'), tag: L('Vướng mắc', 'Blocker'), tone: 'warn' as Tone },
           { a: N[4], t: L('Đã làm: hoàn thành 4 việc được giao (gợi ý tự động).', 'Done: 4 assigned tasks completed (suggested).'), meta: L('Báo cáo ngày 26/12', 'Daily report 26/12') }];
      return <>
        <Win crumb={k === 'comms' ? L('Truyền thông nội bộ', 'Internal comms') : k === 'teams' ? L('Trò chuyện', 'Chat') : L('Báo cáo công việc', 'Work reports')} title={k === 'comms' ? L('Bảng tin công ty', 'Company feed') : k === 'teams' ? L('Nhóm Cửa hàng Quận 1', 'Store District 1 group') : L('Báo cáo phòng Kinh doanh', 'Sales team reports')} className="left-0 top-[1.4em] w-[31em]">
          <Feed posts={posts} />
        </Win>
        <Float icon={k === 'comms' ? <Megaphone className="h-[1.1em] w-[1.1em]" /> : k === 'teams' ? <MessageSquare className="h-[1.1em] w-[1.1em]" /> : <ClipboardList className="h-[1.1em] w-[1.1em]" />}
          title={k === 'comms' ? L('Tỷ lệ đã đọc', 'Read rate') : k === 'teams' ? L('Nhóm theo phòng ban', 'Groups by department') : L('Chưa nộp hôm nay', 'Not submitted today')}
          sub={k === 'comms' ? L('84% · nhắc lại người chưa đọc', '84% · reminding the rest') : k === 'teams' ? L('Thành viên cập nhật theo hồ sơ', 'Members follow the records') : L('2 người · đã nhắc', '2 people · reminded')} className="right-0 top-[19em] w-[15em]" />
      </>;
    }
    case 'nocode':
      return <>
        <Win crumb={L('No-code', 'No-code')} title={L('Biểu mẫu: Đề nghị tạm ứng', 'Form: Salary advance request')} className="left-0 top-[1.4em] w-[31em]">
          <Form fields={[[L('Người đề nghị', 'Requester'), `${N[2]} · ${L('lấy từ hồ sơ', 'from record')}`], [L('Số tiền', 'Amount'), '3.000.000'], [L('Lý do', 'Reason'), L('Việc gia đình', 'Family matter')], [L('Quy trình duyệt', 'Approval workflow'), L('Quản lý → Kế toán', 'Manager → Finance')]]} submit={L('Gửi duyệt', 'Submit')} />
        </Win>
        <Float icon={<Sparkles className="h-[1.1em] w-[1.1em]" />} title={L('Quy tắc nhắc việc', 'Reminder rule')} sub={L('Khi: còn 15 ngày hết thử việc → báo quản lý', 'When: 15 days before probation ends → notify manager')} className="right-0 top-[17.6em] w-[16em]" />
      </>;
    case 'ai':
      return <>
        <Win crumb={L('AI Agent', 'AI Agent')} title={L('Đề xuất chờ duyệt · trước kỳ lương', 'Proposals to review · before payroll')} className="left-0 top-[1.4em] w-[32em]">
          <List items={[
            { icon: <Bot className="h-[1em] w-[1em]" />, t: L('3 nhân viên thiếu công chưa có đơn', '3 employees with unexplained absences'), s: L('Agent Chấm công · nguồn: bảng công 12/2026', 'Attendance agent · source: Dec timesheet'), status: wait, tone: 'wait' },
            { icon: <Bot className="h-[1em] w-[1em]" />, t: L('Phụ cấp tăng bất thường: 1 dòng', 'Unusual allowance increase: 1 line'), s: L('Agent Lương · so với 3 kỳ trước', 'Payroll agent · vs last 3 periods'), status: wait, tone: 'wait' },
            { icon: <Bot className="h-[1em] w-[1em]" />, t: L('2 hợp đồng hết hạn trong 30 ngày', '2 contracts expire in 30 days'), s: L('Agent Hợp đồng', 'Contract agent'), status: L('Đã xử lý', 'Handled'), tone: 'ok' },
          ]} />
        </Win>
        <Float icon={<ShieldCheck className="h-[1.1em] w-[1.1em]" />} title={L('Con người quyết định', 'A person decides')} sub={L('Agent không tự duyệt, ký hay sửa lương', 'Agents never approve, sign or change pay')} className="right-0 top-[17em] w-[15.5em]" />
      </>;
    default:
      return null;
  }
}

const sceneLabel = {
  vi: (m: string) => `Minh hoạ giao diện phân hệ ${m} với dữ liệu mẫu`,
  en: (m: string) => `Illustration of the ${m} module interface with sample data`,
};
export const illustrationNote = { vi: 'Minh hoạ giao diện · dữ liệu mẫu, không phải ảnh chụp màn hình', en: 'Interface illustration · sample data, not a screenshot' };

/** Illustration caption shown under every scene. */
export function IllustrationNote({ light = false, className = '' }: { light?: boolean; className?: string }) {
  const { locale } = useLocale();
  return <p className={`flex items-center gap-2 text-[13px] ${light ? 'text-white/75' : 'text-ink-muted'} ${className}`}><LayoutGrid className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />{illustrationNote[locale === 'en' ? 'en' : 'vi']}</p>;
}

/** Module scene: phones for attendance / mobile, a code-built desktop scene for the rest. */
export function ModuleScene({ k, caption = true, light = false, single = false, className = '' }: { k: SceneKey; caption?: boolean; light?: boolean; single?: boolean; className?: string }) {
  const { c, locale } = useLocale();
  const label = sceneLabel[locale === 'en' ? 'en' : 'vi'](c.solutions[k]?.name ?? k);
  const phones = k === 'attendance' || k === 'mobile';
  return (
    <figure className={className}>
      {phones ? (
        <div role="img" aria-label={label} className={`flex justify-center gap-[1em] ${single ? 'text-[11px]' : 'text-[12px] sm:text-[15px]'}`}>
          <div aria-hidden="true" className="contents"><CheckinScreen />{!single && <div className="hidden translate-y-[1.5em] min-[420px]:block"><TimesheetScreen /></div>}</div>
        </div>
      ) : (
        <div className="scene-wrap relative mx-auto w-full max-w-[640px]" role="img" aria-label={label}>
          <div className="scene relative h-[24em]" aria-hidden="true"><SceneBody k={k} /></div>
        </div>
      )}
      {caption && <figcaption className="mt-5 flex justify-center"><IllustrationNote light={light} /></figcaption>}
    </figure>
  );
}

/** Agent page scene: the agent's findings as proposals waiting for a person (texts from the agent's own content). */
export function AgentScene({ name, findings, who }: { name: string; findings: string[]; who: string }) {
  const { L } = useData();
  const { locale } = useLocale();
  const label = locale === 'en' ? `Illustration: proposals from ${name} waiting for approval, sample data` : `Minh hoạ: đề xuất của ${name} chờ duyệt, dữ liệu mẫu`;
  return (
    <figure>
      <div className="scene-wrap relative mx-auto w-full max-w-[640px]" role="img" aria-label={label}>
        <div className="scene relative h-[24em]" aria-hidden="true">
          <Win crumb="AI Agent" title={`${name} · ${L('đề xuất chờ duyệt', 'proposals to review')}`} className="left-0 top-[1.4em] w-[32em]">
            <List items={findings.slice(0, 3).map((f, i) => ({ icon: <Bot className="h-[1em] w-[1em]" />, t: f, s: L('Nguồn: dữ liệu trong phạm vi được phép', 'Source: data within permitted scope'), status: i === 2 ? L('Đã xử lý', 'Handled') : L('Chờ duyệt', 'Pending'), tone: (i === 2 ? 'ok' : 'wait') as Tone }))} />
          </Win>
          <Float icon={<ShieldCheck className="h-[1.1em] w-[1.1em]" />} title={L('Người xem và duyệt', 'Who reviews and approves')} sub={who} className="right-0 top-[16.6em] w-[16em]" />
        </div>
      </div>
      <figcaption className="mt-5 flex justify-center"><IllustrationNote light /></figcaption>
    </figure>
  );
}
