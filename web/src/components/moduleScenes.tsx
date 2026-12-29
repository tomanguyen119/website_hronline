/**
 * Illustrative, code-built UI scenes for AI pages (AI agents have no real screens). Not screenshots: sample data only,
 * no real people. Sized in `em`; `.scene` sets 1em = container width / 40 (index.css), so a scene scales with its column.
 * Every scene is one role="img" with a label, and a visible caption says it is an illustration with sample data.
 */
import type { ReactNode } from 'react';
import { BarChart3, Bell, Bot, ChevronRight, ClipboardList, Clock4, Home, LayoutGrid, Search, ShieldCheck, Users, Wallet } from 'lucide-react';
import type { SolutionKey } from '../i18n/routes';
import { useLocale } from '../i18n/context';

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
  const { L } = useData();
  const wait = L('Chờ duyệt', 'Pending');
  switch (k) {
    case 'ai':
      return <>
        <Win crumb={L('AI Agent', 'AI Agent')} title={L('Đề xuất chờ duyệt · trước kỳ lương', 'Proposals to review · before payroll')} className="left-0 top-[1.4em] w-[32em]">
          <List items={[
            { icon: <Bot className="h-[1em] w-[1em]" />, t: L('3 nhân viên thiếu công chưa có đơn', '3 employees with unexplained absences'), s: L('Soát công · nguồn: bảng công 12/2026', 'Timesheet check · source: Dec timesheet'), status: wait, tone: 'wait' },
            { icon: <Bot className="h-[1em] w-[1em]" />, t: L('Phụ cấp tăng bất thường: 1 dòng', 'Unusual allowance increase: 1 line'), s: L('Soát lương trước khi chốt · so với 3 kỳ trước', 'Pre-close payroll check · vs last 3 periods'), status: wait, tone: 'wait' },
            { icon: <Bot className="h-[1em] w-[1em]" />, t: L('2 hợp đồng hết hạn trong 30 ngày', '2 contracts expire in 30 days'), s: L('Hợp đồng và hồ sơ', 'Contracts and records'), status: L('Đã xử lý', 'Handled'), tone: 'ok' },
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

/** Module scene: a code-built desktop scene (kept for AI, which has no real screens). */
export function ModuleScene({ k, caption = true, light = false, className = '' }: { k: SceneKey; caption?: boolean; light?: boolean; className?: string }) {
  const { c, locale } = useLocale();
  const label = sceneLabel[locale === 'en' ? 'en' : 'vi'](c.solutions[k]?.name ?? k);
  return (
    <figure className={className}>
      <div className="scene-wrap relative mx-auto w-full max-w-[640px]" role="img" aria-label={label}>
        <div className="scene relative h-[24em]" aria-hidden="true"><SceneBody k={k} /></div>
      </div>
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
