/**
 * Module hero scenes for the modules that have no real screenshots yet (rewards, work reports, team chat) and AI.
 * Every module with real screens shows them instead (components/shots/heroShots.ts). Code-built, sample data only.
 */
import type { ReactNode } from 'react';
import { ArrowRight, MessageSquare, ShieldCheck, Sparkles, Wallet } from 'lucide-react';
import type { SolutionKey } from '../../../i18n/routes';
import { useLocale } from '../../../i18n/context';
import { IllustrationNote, ModuleScene } from '../../moduleScenes';
import { ModuleMobileScene } from './moduleMobile';
import { Av, Badge, Float, Phone, PhoneCard, Win, type Tone } from './kit';

const NAMES = { vi: ['Nguyễn Văn A', 'Trần Thị B', 'Lê Văn C', 'Phạm Thị D', 'Hoàng Văn E', 'Võ Thị F'], en: ['Nguyen Van A', 'Tran Thi B', 'Le Van C', 'Pham Thi D', 'Hoang Van E', 'Vo Thi F'] };
function useData() {
  const { locale } = useLocale();
  const vi = locale !== 'en';
  return { vi, N: vi ? NAMES.vi : NAMES.en, L: (a: string, b: string) => (vi ? a : b) };
}
const ic = 'h-[1.05em] w-[1.05em]';

/* ── Bodies ───────────────────────────────────────────────────────────────── */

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

/* ── Scenes per module ────────────────────────────────────────────────────── */

function Body({ k }: { k: SolutionKey }) {
  const { N, L } = useData();
  const wait = L('Chờ duyệt', 'Pending'), ok = L('Đã duyệt', 'Approved');
  switch (k) {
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

    default:
      return null;
  }
}

/** Scene heights (em, scene width = 40em); taller scenes for the ones with a phone. */
const tall: Partial<Record<SolutionKey, number>> = { rewards: 21.5, 'work-reports': 24 };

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

