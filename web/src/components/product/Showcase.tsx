import { useEffect, useId, useState, type KeyboardEvent, type ReactNode } from 'react';
import { BarChart3, Check, Clock3, GitBranch, Inbox, Laptop, Smartphone } from 'lucide-react';
import { shotSrc, type ShotId } from '../../content/shots';
import type { SolutionKey } from '../../i18n/routes';
import { useLocale } from '../../i18n/context';
import { useLightbox } from '../Shot';
import { ProductShot, ShotProvenance } from './ProductShot';
import { Heading } from './blocks';
import { BrandGlow, BrandWaves } from '../brand/Wave';

/*
 * Showcases for the product pages: desktop + phone pairs, the approval workflow end to end, and reports / analytics.
 * Only real screenshots (shots.ts); every claim mirrors the module content (live features only). Text is local to this
 * file so the hub / product pages (core content only, see content/split.ts) can render it.
 */

type Copy = {
  desktop: string; phone: string;
  devicesEyebrow: string; devicesTitle: string; devicesLead: string;
  pairs: Record<PairKey, { title: string; text: string }>;
  apEyebrow: string; apTitle: string; apLead: string;
  apSteps: { title: string; text: string; points: string[] }[];
  tl: { title: string; sub: string; steps: { who: string; what: string; state: 'done' | 'wait' | 'next' | 'end'; note?: string }[]; states: Record<'done' | 'wait' | 'next' | 'end', string>; legend: string };
  anEyebrow: string; anTitle: string; anLead: string; anPoints: string[];
  anTabs: { id: ShotId; title: string; text: string }[];
};
type PairKey = 'attendance' | 'requests' | 'workflow' | 'payroll' | 'analytics';

type Pair = { desktop: ShotId; mobile: ShotId };
/** Desktop screen + matching phone screen per module (only modules where real captures exist). First pair is the main one. */
export const devicePairs: Record<PairKey, Pair[]> = {
  attendance: [{ desktop: 'timesheet', mobile: 'mobileTimesheet' }, { desktop: 'gpsAttendance', mobile: 'mobileCheckin' }],
  requests: [{ desktop: 'leaveRequests', mobile: 'mobileLeave' }, { desktop: 'overtimeRequests', mobile: 'mobileOvertime' }],
  workflow: [{ desktop: 'approvalDetail', mobile: 'mobileApprovalDetail' }, { desktop: 'approvalInbox', mobile: 'mobileApprovals' }],
  payroll: [{ desktop: 'payslip', mobile: 'mobilePayslip' }],
  analytics: [{ desktop: 'home', mobile: 'mobileHome' }],
};
export const pairFor = (k: SolutionKey) => (k in devicePairs ? devicePairs[k as PairKey] : undefined);

/** Captions for screens whose caption is not in the content dictionaries yet. */
const extraCaps: Record<'vi' | 'en', Partial<Record<ShotId, string>>> = {
  vi: {
    approvalDetail: 'Chi tiết phiếu – thông tin đơn, dòng thời gian duyệt nhiều bước, ý kiến từng người duyệt.',
    mobileApprovalDetail: 'Duyệt trên điện thoại – xem chi tiết, dòng thời gian, duyệt / không duyệt / trả lại.',
    mobileTimesheet: 'Bảng công của tôi trên điện thoại – xem từng ngày, bổ sung công, nghỉ phép.',
    mobileOvertime: 'Tăng ca trên điện thoại – tạo phiếu, theo dõi trạng thái duyệt.',
  },
  en: {
    approvalDetail: 'Request detail – request data, multi-step approval timeline, each approver’s comment.',
    mobileApprovalDetail: 'Approve on the phone – detail, timeline, approve / reject / return.',
    mobileTimesheet: 'My timesheet on the phone – day by day, corrections, leave.',
    mobileOvertime: 'Overtime on the phone – create requests, track approval status.',
  },
};

const vi: Copy = {
  desktop: 'Trên máy tính', phone: 'Trên điện thoại',
  devicesEyebrow: 'Máy tính & di động',
  devicesTitle: 'Một hệ thống, hai màn hình – dữ liệu là một',
  devicesLead: 'HR và quản lý làm việc trên máy tính; nhân viên chấm công, gửi đơn, xem phiếu lương, quản lý duyệt phiếu ngay trên điện thoại. Cùng dữ liệu, cùng phân quyền.',
  pairs: {
    attendance: { title: 'Bảng công & chấm công', text: 'Nhân viên chấm công GPS và xem bảng công của mình trên điện thoại; HR theo dõi bảng công tổng hợp trên máy tính.' },
    requests: { title: 'Đơn nghỉ phép & tăng ca', text: 'Gửi đơn nghỉ phép, tăng ca trên điện thoại, theo dõi trạng thái; HR quản lý toàn bộ đơn từ trên máy tính.' },
    workflow: { title: 'Duyệt phiếu', text: 'Mở phiếu thấy ngay dòng thời gian duyệt và ý kiến từng bước; duyệt, không duyệt hoặc trả lại – trên máy tính hay điện thoại.' },
    payroll: { title: 'Phiếu lương', text: 'Nhân viên xem phiếu lương của mình trên điện thoại sau khi bảng lương được duyệt và công bố.' },
    analytics: { title: 'Tổng quan', text: 'Trang chủ trên máy tính và trên điện thoại: lối tắt, việc cần làm, thông báo mới.' },
  },
  apEyebrow: 'Quy trình duyệt',
  apTitle: 'Từ sơ đồ quy trình đến phiếu được duyệt – có vết từng bước',
  apLead: 'Quản trị tự thiết kế quy trình bằng kéo thả. Phiếu tự đến đúng người duyệt, theo đúng thứ tự; mỗi bước lưu người duyệt, thời điểm và ý kiến.',
  apSteps: [
    { title: 'Thiết kế quy trình', text: 'Kéo thả bước duyệt, điều kiện, thông báo trên sơ đồ.', points: ['Điều kiện theo mọi trường của phiếu và của nhân viên', 'Người duyệt theo quản lý trực tiếp, chức danh, phòng ban', 'Sơ đồ còn lỗi thì không áp dụng được'] },
    { title: 'Duyệt mọi lúc, mọi nơi', text: 'Hộp “Việc cần duyệt” gom mọi phiếu chờ bạn – trên máy tính và điện thoại.', points: ['Chờ tôi duyệt, đã xử lý, phiếu tôi gửi', 'Duyệt nhiều phiếu một lần, duyệt qua liên kết email', 'Nhắc hạn và chuyển cấp khi quá hạn; ủy quyền khi vắng'] },
    { title: 'Dòng thời gian & nhật ký', text: 'Ai duyệt, lúc nào, ý kiến gì – hiện ngay trên phiếu.', points: ['Phiếu đang duyệt bị khoá sửa', 'Giữ bản chụp quy trình tại thời điểm gửi', 'Duyệt xong, hệ thống tự thực hiện bước tiếp theo'] },
  ],
  tl: {
    title: 'Đơn nghỉ phép', sub: 'Dòng thời gian duyệt',
    steps: [
      { who: 'Người lập phiếu', what: 'Gửi đơn', state: 'done' },
      { who: 'Quản lý trực tiếp', what: 'Bước 1 · Duyệt', state: 'done', note: 'Có ý kiến kèm theo' },
      { who: 'Trưởng phòng', what: 'Bước 2 · Theo điều kiện số ngày nghỉ', state: 'wait', note: 'Nhắc hạn tự động' },
      { who: 'Nhân sự', what: 'Bước 3 · Xác nhận', state: 'next' },
      { who: 'Hệ thống', what: 'Thực hiện bước tiếp theo', state: 'end' },
    ],
    states: { done: 'Đã duyệt', wait: 'Đang chờ', next: 'Chưa tới', end: 'Tự động' },
    legend: 'Sơ đồ minh họa cách dòng thời gian ghi nhận từng bước; không phải ảnh chụp màn hình.',
  },
  anEyebrow: 'Báo cáo & phân tích',
  anTitle: 'Báo cáo, biểu đồ và chỉ số – cho ban lãnh đạo và HR',
  anLead: 'Dashboard quản trị, báo cáo phân tích từng phân hệ và báo cáo động tự dựng – không cần viết SQL, luôn theo đúng quyền dữ liệu của người xem.',
  anPoints: ['So sánh kỳ trước, cùng kỳ, chỉ tiêu', 'Bấm vào số để xem bản ghi nguồn', 'Dashboard kéo thả: KPI, 9 loại biểu đồ, lọc chéo', 'Mặc định chỉ tính số liệu đã chốt / đã duyệt', 'Xuất Excel / CSV / PDF, lịch gửi email theo quyền'],
  anTabs: [
    { id: 'hrDashboard', title: 'Dashboard nhân sự', text: 'Quân số, biến động, tỷ lệ nghỉ việc, cơ cấu.' },
    { id: 'reportCenter', title: 'Trung tâm báo cáo', text: 'Báo cáo theo phân hệ, quyền riêng từng báo cáo.' },
    { id: 'dynamicReport', title: 'Báo cáo động', text: 'Tự chọn nguồn, cột, công thức, nhóm, biểu đồ.' },
    { id: 'kpiIndicators', title: 'Chỉ số nhân sự', text: 'Chỉ số cấu hình có phiên bản, định nghĩa rõ ràng.' },
    { id: 'payrollReport', title: 'Báo cáo tiền lương', text: 'Chi phí lương theo kỳ, phòng ban, khoản mục.' },
  ],
};

const en: Copy = {
  desktop: 'On desktop', phone: 'On mobile',
  devicesEyebrow: 'Desktop & mobile',
  devicesTitle: 'One system, two screens – one set of data',
  devicesLead: 'HR and managers work on desktop; employees clock in, submit requests and view payslips, and managers approve, right on their phones. Same data, same permissions.',
  pairs: {
    attendance: { title: 'Timesheet & clock-in', text: 'Employees clock in by GPS and see their own timesheet on the phone; HR follows the consolidated timesheet on desktop.' },
    requests: { title: 'Leave & overtime', text: 'Submit and track leave and overtime requests on the phone; HR manages every request on desktop.' },
    workflow: { title: 'Approvals', text: 'Open a request to see its approval timeline and every comment; approve, reject or return – on desktop or on the phone.' },
    payroll: { title: 'Payslips', text: 'Employees see their own payslip on the phone once payroll is approved and published.' },
    analytics: { title: 'Overview', text: 'Home on desktop and on the phone: shortcuts, to-dos, new notifications.' },
  },
  apEyebrow: 'Approval workflows',
  apTitle: 'From workflow diagram to approved request – with a trail at every step',
  apLead: 'Admins design workflows by drag and drop. Requests reach the right approver in the right order; every step records who approved, when and with what comment.',
  apSteps: [
    { title: 'Design the workflow', text: 'Drag and drop approval steps, conditions and notifications.', points: ['Conditions on any field of the request or the employee', 'Approvers by line manager, job title or department', 'A diagram with errors cannot be activated'] },
    { title: 'Approve anywhere', text: 'The approval inbox gathers everything waiting for you – on desktop and on the phone.', points: ['Waiting for me, handled by me, sent by me', 'Bulk approval, approval from an email link', 'Due-date reminders and escalation; delegation while away'] },
    { title: 'Timeline & audit trail', text: 'Who approved, when and why – right on the request.', points: ['Requests in approval are locked from editing', 'A snapshot of the workflow is kept at submission', 'Once approved, the system runs the next step'] },
  ],
  tl: {
    title: 'Leave request', sub: 'Approval timeline',
    steps: [
      { who: 'Requester', what: 'Submitted', state: 'done' },
      { who: 'Line manager', what: 'Step 1 · Approve', state: 'done', note: 'With a comment' },
      { who: 'Head of department', what: 'Step 2 · Condition on days of leave', state: 'wait', note: 'Automatic reminder' },
      { who: 'HR', what: 'Step 3 · Confirm', state: 'next' },
      { who: 'System', what: 'Runs the next step', state: 'end' },
    ],
    states: { done: 'Approved', wait: 'Waiting', next: 'Not reached', end: 'Automatic' },
    legend: 'Illustrative diagram of how the timeline records each step; not a screenshot.',
  },
  anEyebrow: 'Reports & analytics',
  anTitle: 'Reports, charts and indicators – for leadership and HR',
  anLead: 'Management dashboards, analytical reports per module and self-built dynamic reports – no SQL, always within the viewer’s data permissions.',
  anPoints: ['Compare with previous period, same period, target', 'Click a number to see the source records', 'Drag-and-drop dashboards: KPIs, 9 chart types, cross-filtering', 'Only closed / approved figures by default', 'Export Excel / CSV / PDF, scheduled e-mail by permission'],
  anTabs: [
    { id: 'hrDashboard', title: 'HR dashboard', text: 'Headcount, movements, attrition, structure.' },
    { id: 'reportCenter', title: 'Report centre', text: 'Reports by module with per-report permissions.' },
    { id: 'dynamicReport', title: 'Dynamic report', text: 'Pick sources, columns, formulas, groups, charts.' },
    { id: 'kpiIndicators', title: 'HR indicators', text: 'Versioned indicator definitions, clearly documented.' },
    { id: 'payrollReport', title: 'Payroll report', text: 'Payroll cost by period, department and item.' },
  ],
};

export /** Client-only probe: which of these screenshots exist. Server HTML keeps all of them (img-guard hides broken ones). */
function useAvailable(ids: ShotId[]) {
  const [ok, setOk] = useState<ShotId[] | null>(null);
  const key = ids.join(',');
  useEffect(() => {
    let alive = true;
    Promise.all(ids.map(id => new Promise<boolean>(res => { const im = new Image(); im.onload = () => res(true); im.onerror = () => res(false); im.src = shotSrc(id, true); })))
      .then(r => { if (alive) setOk(ids.filter((_, i) => r[i])); });
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return ok;
}

export const useShowcaseCopy = () => (useLocale().locale === 'vi' ? vi : en);

/** Browser frame with a phone overlapping its lower right corner (desktop); stacked with overlap on small screens. */
export function DevicePair({ desktop, mobile, dark = false, priority = false, caption = true }: { desktop: ShotId; mobile: ShotId; dark?: boolean; priority?: boolean; caption?: boolean }) {
  const { c, locale } = useLocale();
  const s = useShowcaseCopy();
  const { openAt, node } = useLightbox([desktop, mobile]);
  const cap = (id: ShotId) => c.shots[id]?.caption || extraCaps[locale][id] || '';
  const tag = `inline-flex items-center gap-1.5 text-[11.5px] font-bold uppercase tracking-[0.12em] ${dark ? 'text-accent-300' : 'text-accent-700'}`;
  return (
    <figure>
      <div className="relative sm:pr-[13%] sm:pb-14">
        <ProductShot id={desktop} dark={dark} soft priority={priority} onOpen={() => openAt(0)} sizes="(min-width: 1024px) 760px, 100vw" />
        <div className="relative z-10 -mt-20 ml-auto mr-1 w-[44%] max-w-[210px] sm:absolute sm:bottom-0 sm:right-0 sm:mr-0 sm:mt-0 sm:w-[27%] sm:max-w-[250px]">
          <div className="rounded-[2.6rem] shadow-float"><ProductShot id={mobile} onOpen={() => openAt(1)} /></div>
        </div>
      </div>
      {caption && (
        <figcaption className={`mt-5 grid gap-3 text-[13.5px] leading-relaxed sm:grid-cols-2 sm:gap-6 ${dark ? 'text-white/65' : 'text-ink-muted'}`}>
          <span><span className={tag}><Laptop className="h-3.5 w-3.5" aria-hidden="true" />{s.desktop}</span><span className="mt-1 block">{cap(desktop)}</span></span>
          <span><span className={tag}><Smartphone className="h-3.5 w-3.5" aria-hidden="true" />{s.phone}</span><span className="mt-1 block">{cap(mobile)}</span></span>
        </figcaption>
      )}
      {node}
    </figure>
  );
}

/** Accessible tab row (arrow keys, Home/End); renders every panel in the HTML, hides the inactive ones. */
function Tabs<T extends { title: string; text: string }>({ items, label, dark = false, render, side = false }: {
  items: T[]; label: string; dark?: boolean; side?: boolean; render: (item: T, i: number) => ReactNode;
}) {
  const uid = useId();
  const [i, setI] = useState(0);
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const map: Record<string, number> = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: items.length - 1 };
    if (!(e.key in map)) return;
    e.preventDefault();
    const k = (map[e.key] + items.length) % items.length;
    setI(k);
    (e.currentTarget.querySelectorAll('[role=tab]')[k] as HTMLElement | undefined)?.focus();
  };
  const tabCls = (on: boolean) => side
    ? `relative w-full overflow-hidden rounded-xl px-4 py-3.5 text-left transition lg:min-h-[76px] lg:pl-5 lg:before:absolute lg:before:inset-y-3 lg:before:left-0 lg:before:w-[3px] lg:before:rounded-full ${on ? (dark ? 'bg-white/10 ring-1 ring-white/20 lg:before:bg-accent-300' : 'bg-white shadow-card ring-1 ring-brand-200 lg:before:bg-brand-gradient-vivid') : (dark ? 'ring-1 ring-transparent hover:bg-white/5' : 'ring-1 ring-transparent hover:bg-white hover:ring-brand-100')}`
    : `min-h-[44px] shrink-0 rounded-full px-4 font-display text-[13.5px] font-semibold transition ${on ? (dark ? 'bg-white text-navy' : 'bg-brand-gradient text-white shadow-[0_6px_16px_-8px_rgba(37,99,235,.6)]') : (dark ? 'text-white/75 ring-1 ring-white/15 hover:bg-white/10' : 'bg-white text-ink-muted ring-1 ring-brand-100 hover:bg-brand-50 hover:text-brand-700')}`;
  return (
    <div className={side ? 'grid gap-6 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-10' : ''}>
      <div role="tablist" aria-label={label} aria-orientation={side ? 'vertical' : 'horizontal'} onKeyDown={onKey}
        className={side ? '-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 pt-1 [scrollbar-width:none] sm:mx-0 sm:px-0 lg:flex-col lg:overflow-visible' : '-mx-5 mb-6 flex gap-2 overflow-x-auto px-5 pb-3 pt-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0'}>
        {items.map((it, k) => (
          <button key={it.title} type="button" role="tab" id={`${uid}-t${k}`} aria-selected={k === i} aria-controls={`${uid}-p${k}`} tabIndex={k === i ? 0 : -1} onClick={() => setI(k)}
            className={`${tabCls(k === i)} ${side ? 'shrink-0 max-lg:min-h-[44px] max-lg:w-auto max-lg:rounded-full max-lg:py-2.5' : ''}`}>
            {side ? (
              <>
                <span className={`block whitespace-nowrap font-display text-[14.5px] font-semibold lg:whitespace-normal ${dark ? 'text-white' : (k === i ? 'text-brand-700' : 'text-ink')}`}>{it.title}</span>
                <span className={`mt-1 hidden text-[13px] leading-snug lg:block ${dark ? 'text-white/60' : 'text-ink-muted'}`}>{it.text}</span>
              </>
            ) : it.title}
          </button>
        ))}
      </div>
      <div className="min-w-0">
        {items.map((it, k) => (
          <div key={it.title} role="tabpanel" id={`${uid}-p${k}`} aria-labelledby={`${uid}-t${k}`} hidden={k !== i}>{render(it, k)}</div>
        ))}
      </div>
    </div>
  );
}

/** Desktop + mobile pairs for several modules, as tabs. */
export function DeviceShowcase({ keys = ['attendance', 'requests', 'workflow', 'payroll', 'analytics'], tone = 'white' }: { keys?: PairKey[]; tone?: 'white' | 'canvas' }) {
  const s = useShowcaseCopy();
  const items = keys.map(k => ({ k, ...s.pairs[k] }));
  return (
    <section aria-labelledby="h-devices" className={`relative overflow-hidden py-16 sm:py-24 ${tone === 'canvas' ? 'bg-brand-gradient-soft' : 'bg-white'}`}>
      <div className="relative mx-auto max-w-site px-5 sm:px-8">
        <Heading id="h-devices" eyebrow={s.devicesEyebrow} title={s.devicesTitle} lead={s.devicesLead} />
        <Tabs items={items} label={s.devicesEyebrow} render={it => (
          <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-12">
            <DevicePair {...devicePairs[it.k][0]} caption={false} />
            <div>
              <h3 className="font-display text-[20px] font-bold text-ink">{it.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{it.text}</p>
              <ShotProvenance className="mt-4" />
            </div>
          </div>
        )} />
      </div>
    </section>
  );
}

const stepIcons = [GitBranch, Inbox, Clock3];

/** The approval workflow, end to end: designer → inbox (desktop + phone) → timeline. */
export function ApprovalShowcase({ tone = 'canvas', embedded = false }: { tone?: 'white' | 'canvas'; embedded?: boolean }) {
  const s = useShowcaseCopy();
  const designer = useLightbox(['workflowDesigner']);
  const body = (
    <>
      <Heading id="h-approval" eyebrow={s.apEyebrow} title={s.apTitle} lead={s.apLead} />
      <ol className="space-y-14 sm:space-y-20">
        {s.apSteps.map((st, i) => {
          const Icon = stepIcons[i];
          const visual = i === 0
            ? <><ProductShot id="workflowDesigner" soft onOpen={() => designer.openAt(0)} sizes="(min-width: 1024px) 720px, 100vw" />{designer.node}</>
            : <DevicePair {...devicePairs.workflow[i === 1 ? 1 : 0]} caption={false} />;
          return (
            <li key={st.title} className={`grid items-center gap-8 ${embedded ? '2xl:grid-cols-[320px_minmax(0,1fr)]' : `lg:gap-14 ${i % 2 ? 'lg:grid-cols-[minmax(0,1fr)_340px]' : 'lg:grid-cols-[340px_minmax(0,1fr)]'}`}`}>
              <div className={!embedded && i % 2 ? 'lg:order-2' : ''}>
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gradient-vivid text-white shadow-glow"><Icon className="h-5 w-5" aria-hidden="true" /></span>
                  <span className="font-display text-[13px] font-bold tracking-[0.08em] text-accent-700">{String(i + 1).padStart(2, '0')} <span className="font-medium text-ink-soft">/ {String(s.apSteps.length).padStart(2, '0')}</span></span>
                </div>
                <h3 className="mt-4 font-display text-[22px] font-bold leading-snug text-ink sm:text-[24px]">{st.title}</h3>
                <p className="mt-2 text-[15.5px] leading-relaxed text-ink-muted">{st.text}</p>
                <ul className="mt-5 space-y-2.5">
                  {st.points.map(p => <li key={p} className="flex gap-2.5 text-[14.5px] leading-snug text-ink"><span className="mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-accent-50 text-accent-700 ring-1 ring-accent-600/20"><Check className="h-3 w-3" aria-hidden="true" /></span>{p}</li>)}
                </ul>
              </div>
              <div className={`min-w-0 ${!embedded && i % 2 ? 'lg:order-1' : ''}`}>{visual}</div>
            </li>
          );
        })}
      </ol>
      <ShotProvenance className="mt-10" />
    </>
  );
  if (embedded) return body;
  return (
    <section aria-labelledby="h-approval" className={`py-16 sm:py-24 ${tone === 'canvas' ? 'bg-canvas' : 'bg-white'}`}>
      <div className="mx-auto max-w-site px-5 sm:px-8">{body}</div>
    </section>
  );
}

/** Reports, charts and analytics: tabs over the real report screens + what the module does (live features only). */
export function AnalyticsShowcase({ dark = false }: { dark?: boolean }) {
  const s = useShowcaseCopy();
  const ok = useAvailable(s.anTabs.map(x => x.id));
  // once we know which report screens exist, show only those (all of them if none is captured yet)
  const tabs = ok && ok.length ? s.anTabs.filter(x => ok.includes(x.id)) : s.anTabs;
  const ids = tabs.map(x => x.id);
  const { openAt, node } = useLightbox(ids);
  return (
    <section aria-labelledby="h-analytics" className={`relative overflow-hidden py-16 sm:py-24 ${dark ? 'bg-navy text-white' : 'bg-white'}`}>
      {dark && <><div className="pointer-events-none absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_65%)]" aria-hidden="true" /><BrandGlow className="opacity-50" /><BrandWaves tone="dark" className="absolute inset-x-0 bottom-0 h-24 sm:h-32" /></>}
      <div className="relative mx-auto max-w-site px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-14">
          <Heading id="h-analytics" eyebrow={s.anEyebrow} title={s.anTitle} lead={s.anLead} light={dark} />
          <ul className="mb-8 grid gap-x-6 gap-y-2.5 sm:mb-10 sm:grid-cols-2">
            {s.anPoints.map(p => <li key={p} className={`flex gap-2.5 text-[14.5px] leading-snug ${dark ? 'text-white/85' : 'text-ink'}`}><span className={`mt-px flex h-5 w-5 shrink-0 items-center justify-center rounded-md ${dark ? 'bg-accent-400/15 text-accent-300' : 'bg-brand-gradient-vivid text-white'}`}><BarChart3 className="h-3 w-3" aria-hidden="true" /></span>{p}</li>)}
          </ul>
        </div>
        {tabs.length > 1 ? (
          <Tabs key={ids.join()} items={tabs} label={s.anEyebrow} dark={dark} side render={(it, k) => (
            <figure>
              <ProductShot id={it.id} dark={dark} onOpen={() => openAt(k)} sizes="(min-width: 1024px) 860px, 100vw" />
              <figcaption className={`mt-4 text-[13.5px] lg:hidden ${dark ? 'text-white/65' : 'text-ink-muted'}`}>{it.text}</figcaption>
            </figure>
          )} />
        ) : (
          <figure className="mx-auto max-w-[1040px]">
            <ProductShot id={tabs[0].id} dark={dark} onOpen={() => openAt(0)} sizes="(min-width: 1024px) 1040px, 100vw" />
            <figcaption className={`mt-4 text-[14px] ${dark ? 'text-white/70' : 'text-ink-muted'}`}><strong className={dark ? 'text-white' : 'text-ink'}>{tabs[0].title}</strong> – {tabs[0].text}</figcaption>
          </figure>
        )}
        <ShotProvenance light={dark} className="mt-6" />
        {node}
      </div>
    </section>
  );
}

/** Module-page section: the desktop + phone pair(s) for this module (tabs when there are several). */
export function ModuleDevices({ k }: { k: SolutionKey }) {
  const { c, locale } = useLocale();
  const s = useShowcaseCopy();
  const pairs = pairFor(k);
  if (!pairs) return null;
  const txt = s.pairs[k as PairKey];
  const items = pairs.map(p => ({ ...p, title: (c.shots[p.mobile]?.caption || extraCaps[locale][p.mobile] || '').split(/\s[–-]\s/)[0].replace(/\s+(trên điện thoại|on (the|a) phone)$/i, ''), text: '' }));
  return (
    <>
      <Heading id="h-devices" eyebrow={s.devicesEyebrow} title={txt.title} lead={txt.text} />
      {items.length > 1
        ? <Tabs items={items} label={txt.title} render={p => <DevicePair desktop={p.desktop} mobile={p.mobile} />} />
        : <DevicePair {...pairs[0]} />}
      <ShotProvenance className="mt-5" />
    </>
  );
}
