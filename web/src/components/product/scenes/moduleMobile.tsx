/**
 * Phone variant (below `sm`) of each module hero scene: the same sample data as moduleHero.tsx,
 * cut down to one panel (a few rows) and one floating card, laid out in px so no text is under 12 px.
 */
import { ShieldCheck, Sparkles, Wallet } from 'lucide-react';
import type { SolutionKey } from '../../../i18n/routes';
import { useLocale } from '../../../i18n/context';
import { MobileScene, type MFloat, type MRow } from './mobileKit';

const NAMES = { vi: ['Nguyễn Văn A', 'Trần Thị B', 'Lê Văn C', 'Phạm Thị D', 'Hoàng Văn E', 'Võ Thị F'], en: ['Nguyen Van A', 'Tran Thi B', 'Le Van C', 'Pham Thi D', 'Hoang Van E', 'Vo Thi F'] };
interface Spec { crumb: string; title: string; tabs?: string[]; action?: string; rows: MRow[]; foot?: string; float?: MFloat }

function spec(k: SolutionKey, L: (a: string, b: string) => string, N: string[]): Spec | null {
  const wait = L('Chờ duyệt', 'Pending'), ok = L('Đã duyệt', 'Approved');
  switch (k) {
    case 'rewards': return {
      crumb: L('Khen thưởng & vi phạm', 'Rewards & violations'), title: L('Phiếu tháng 12/2026', 'December 2026 forms'), tabs: [L('Khen thưởng', 'Rewards'), L('Vi phạm', 'Violations'), L('Trừ KPI', 'KPI deductions')],
      rows: [
        { who: N[1], t: L('Hoàn thành dự án trước hạn', 'Project delivered early'), s: L('Khen thưởng · 2.000.000 đ', 'Reward · 2,000,000 VND'), badge: wait, tone: 'wait' },
        { who: N[2], t: L('Sáng kiến rút ngắn chốt công', 'Idea that shortened timesheet closing'), s: L('Khen thưởng · 1.500.000 đ', 'Reward · 1,500,000 VND'), badge: ok, tone: 'ok' },
        { who: N[4], t: L('Đi trễ nhiều lần trong tháng', 'Repeated lateness this month'), s: L('Vi phạm · lưu hồ sơ 360°', 'Violation · on the 360° record'), badge: ok, tone: 'ok' },
      ],
      float: { icon: <Wallet />, t: L('Chuyển sang bảng lương', 'Sent to payroll'), s: L('Khoản cộng +1.500.000 · chờ duyệt 2.000.000', 'Additions +1,500,000 · pending 2,000,000') },
    };
    case 'work-reports': return {
      crumb: L('Báo cáo công việc', 'Work reports'), title: L('Báo cáo ngày · Phòng kinh doanh', 'Daily reports · Sales'), tabs: [L('Hôm nay', 'Today'), L('Tuần này', 'This week'), L('Vướng mắc', 'Blockers')],
      rows: [
        { who: N[1], t: N[1], s: L('Đã làm: chốt 3 hợp đồng, gọi lại khách cũ', 'Done: 3 deals closed, follow-up calls'), badge: L('Đã nhận xét', 'Reviewed'), tone: 'ok' },
        { who: N[2], t: N[2], s: L('Chưa nhận được báo giá vận chuyển', 'Shipping quote not received'), badge: L('Vướng mắc', 'Blocker'), tone: 'warn' },
        { who: N[4], t: N[4], s: L('Hoàn thành 4 việc được giao', '4 assigned tasks completed') },
      ],
      float: { icon: <Sparkles />, t: L('Báo cáo tuần · bản nháp', 'Weekly report · draft'), s: L('7 việc đã xong, 2 việc đang làm, 1 việc quá hạn', '7 tasks done, 2 in progress, 1 overdue'), badge: L('Gợi ý từ agent', 'Agent draft'), tone: 'info' },
    };
    case 'teams': return {
      crumb: L('Trò chuyện', 'Chat'), title: L('Nhóm Cửa hàng Quận 1', 'Store District 1 group'),
      rows: [
        { who: N[0], t: N[0], s: L('Mọi người kiểm tra lịch ca tuần sau giúp mình nhé.', 'Please check next week’s roster.') },
        { who: N[2], t: N[2], s: L('Mình nhận ca tối thứ Sáu, đơn đổi ca đang chờ duyệt.', 'I took the Friday evening shift; the swap is pending.') },
        { t: L('Bạn', 'You'), s: L('Đã duyệt nhé, cảm ơn em!', 'Approved, thanks!'), badge: ok, tone: 'ok' },
      ],
      float: { icon: <ShieldCheck />, t: L('Thành viên theo hồ sơ', 'Members follow the records'), s: L('Tài khoản bị khoá khi nghỉ việc → dừng truy cập', 'Locked on leaving → access stops') },
    };
    default: return null;
  }
}

export function ModuleMobileScene({ k }: { k: SolutionKey }) {
  const { locale } = useLocale();
  const vi = locale !== 'en';
  const sp = spec(k, (a, b) => (vi ? a : b), vi ? NAMES.vi : NAMES.en);
  if (!sp) return null;
  return <MobileScene {...sp} />;
}
