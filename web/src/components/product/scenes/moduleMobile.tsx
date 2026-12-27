/**
 * Phone variant (below `sm`) of each module hero scene: the same sample data as moduleHero.tsx,
 * cut down to one panel (a few rows) and one floating card, laid out in px so no text is under 12 px.
 */
import {
  BarChart3, CalendarClock, CalendarDays, ClipboardList, Download, FileSignature, History, LayoutGrid, MapPin,
  ShieldCheck, Smartphone, Sparkles, Users, Wallet,
} from 'lucide-react';
import type { SolutionKey } from '../../../i18n/routes';
import { useLocale } from '../../../i18n/context';
import { MobileScene, type MFloat, type MRow } from './mobileKit';

const NAMES = { vi: ['Nguyễn Văn A', 'Trần Thị B', 'Lê Văn C', 'Phạm Thị D', 'Hoàng Văn E', 'Võ Thị F'], en: ['Nguyen Van A', 'Tran Thi B', 'Le Van C', 'Pham Thi D', 'Hoang Van E', 'Vo Thi F'] };
const cellTone: Record<string, string> = {
  '✓': 'bg-mint text-accent-800', P: 'bg-amber-100 text-amber-900', O: 'bg-brand-100 text-brand-800', '?': 'bg-rose-100 text-rose-800',
  S: 'bg-brand-100 text-brand-800', C: 'bg-mint text-accent-800', Đ: 'bg-navy text-white', '-': 'bg-slate-50 text-ink-muted',
};
const chips = (cells: string[]) => cells.map(c => ({ c: c === '-' ? '·' : c, cls: cellTone[c] ?? 'bg-slate-100 text-ink' }));

interface Spec { crumb: string; title: string; tabs?: string[]; action?: string; rows: MRow[]; foot?: string; float?: MFloat }

function spec(k: SolutionKey, L: (a: string, b: string) => string, N: string[]): Spec | null {
  const wait = L('Chờ duyệt', 'Pending'), ok = L('Đã duyệt', 'Approved');
  switch (k) {
    case 'core-hr': return {
      crumb: L('Hồ sơ nhân sự', 'Core HR'), title: N[1], tabs: [L('Tổng quan 360°', '360° overview'), L('Hợp đồng', 'Contracts'), L('Quyết định', 'Decisions')],
      rows: [
        { who: N[1], t: N[1], s: L('Trưởng nhóm kinh doanh · Kinh doanh HCM', 'Sales team lead · Sales HCMC'), badge: L('Đang làm việc', 'Active'), tone: 'ok' },
        { t: L('Điều chỉnh lương', 'Pay change'), s: L('01/01/2027 · chờ hiệu lực', '01/01/2027 · pending'), badge: wait, tone: 'wait' },
        { t: L('Bổ nhiệm trưởng nhóm', 'Promoted to team lead'), s: '01/07/2025' },
      ],
      float: { icon: <CalendarClock />, t: L('Hợp đồng sắp hết hạn', 'Contracts expiring'), s: `${N[2]} · 15/01 · ${N[4]} · 02/02`, badge: L('Trong 60 ngày tới', 'Next 60 days'), tone: 'wait' },
    };
    case 'attendance': return {
      crumb: L('Chấm công', 'Attendance'), title: L('Bảng công tháng 12/2026 · Cửa hàng Q1', 'December 2026 timesheet · Store D1'), tabs: [L('Bảng công', 'Timesheet'), L('Công nghi vấn', 'To review'), L('Tăng ca', 'Overtime')],
      rows: [
        { t: N[0], chips: chips(['✓', '✓', '✓', 'P', '✓', '✓', '-']) },
        { t: N[1], chips: chips(['✓', '?', '✓', '✓', 'O', '✓', '-']), hl: true },
        { t: N[2], chips: chips(['✓', '✓', 'P', 'P', '✓', '✓', '-']) },
      ],
      foot: L('✓ Đủ công · P Nghỉ phép · O Tăng ca · ? Nghi vấn', '✓ Full day · P Leave · O Overtime · ? To review'),
      float: { icon: <MapPin />, t: L('22/12 · Trần Thị B', '22/12 · Tran Thi B'), s: L('Chấm ngoài vùng cho phép, chờ quản lý xác nhận', 'Outside the allowed area, manager to confirm'), badge: L('Nghi vấn', 'To review'), tone: 'warn' },
    };
    case 'shifts': return {
      crumb: L('Ca làm việc', 'Shifts'), title: L('Lịch ca · Tổ 1 · tuần 52', 'Roster · Team 1 · week 52'), action: L('Công bố lịch', 'Publish'),
      rows: [
        { t: N[0], chips: chips(['S', 'S', 'C', 'C', 'Đ', '-', 'S']) },
        { t: N[1], chips: chips(['C', 'C', '-', 'S', 'S', 'S', 'C']) },
        { t: N[2], chips: chips(['Đ', 'Đ', 'Đ', '-', '-', 'C', 'C']), hl: true },
      ],
      foot: L('S Ca sáng · C Ca chiều · Đ Ca đêm', 'S Morning · C Afternoon · Đ Night'),
      float: { icon: <Smartphone />, t: L('Đổi ca với Phạm Thị D', 'Swap with Pham Thi D'), s: L('T4 30/12 · ca chiều 14:00 – 22:00', 'We 30/12 · afternoon 14:00 – 22:00'), badge: wait, tone: 'wait' },
    };
    case 'requests': return {
      crumb: L('Đơn từ', 'Requests'), title: L('Đơn chờ tôi duyệt', 'Waiting for my approval'), tabs: [L('Chờ duyệt · 3', 'Pending · 3'), L('Đã duyệt', 'Approved'), L('Tất cả', 'All')],
      rows: [
        { who: N[1], t: L('Nghỉ phép năm · 2 ngày', 'Annual leave · 2 days'), s: L('29–30/12 · còn 6 ngày phép', '29–30/12 · 6 days left'), badge: wait, tone: 'wait' },
        { who: N[2], t: L('Tăng ca · 3 giờ', 'Overtime · 3 hours'), s: L('26/12, 18:00–21:00', '26/12, 18:00–21:00'), badge: wait, tone: 'wait' },
        { who: N[3], t: L('Bổ sung công', 'Attendance correction'), s: L('22/12 · quên chấm ra', '22/12 · missed clock-out'), badge: ok, tone: 'ok' },
      ],
      float: { icon: <Smartphone />, t: L('Tạo đơn nghỉ phép', 'New leave request'), s: L('Phép năm · 29–30/12 · người duyệt: Nguyễn Văn A', 'Annual leave · 29–30/12 · approver: Nguyen Van A'), badge: L('Quỹ phép còn 6 ngày', '6 days of leave left'), tone: 'info' },
    };
    case 'payroll': return {
      crumb: L('Tính lương', 'Payroll'), title: L('Bảng lương 12/2026 · Văn phòng', 'Payroll Dec 2026 · Head office'), tabs: [L('Bảng lương', 'Payroll'), L('Cảnh báo · 1', 'Alerts · 1'), L('Duyệt & ký', 'Approve & sign')],
      rows: [
        { who: N[0], t: N[0], s: L('22 công · thực lĩnh', '22 days · net'), v: '16.504.000', badge: L('Đã kiểm', 'Checked'), tone: 'ok' },
        { who: N[2], t: N[2], s: L('Phụ cấp cao bất thường', 'Allowance unusually high'), v: '14.256.000', badge: L('Cần xem', 'Review'), tone: 'warn', hl: true },
        { who: N[3], t: N[3], s: L('22 công · thực lĩnh', '22 days · net'), v: '18.420.000', badge: L('Đã kiểm', 'Checked'), tone: 'ok' },
      ],
      foot: L('Tổng chi lương (mẫu): 61.889.000', 'Total payroll (sample): 61,889,000'),
      float: { icon: <Wallet />, t: L('Phiếu lương 12/2026', 'Payslip, December 2026'), s: L('Thực lĩnh 16.504.000 · trên ứng dụng di động', 'Net pay 16,504,000 · in the mobile app'), badge: L('Chờ xác nhận', 'To confirm'), tone: 'wait' },
    };
    case 'insurance-tax': return {
      crumb: L('Bảo hiểm & Thuế', 'Insurance & tax'), title: L('Biến động BHXH kỳ 12/2026', 'Insurance changes, Dec 2026'), tabs: [L('Báo tăng, giảm', 'Changes'), L('Thuế TNCN', 'PIT'), L('Người phụ thuộc', 'Dependants')],
      rows: [
        { who: N[4], t: L('Báo tăng · nhân viên mới', 'Register · new hire'), s: L('Theo hợp đồng từ 01/12', 'From the contract of 01/12'), badge: L('Chờ xuất file', 'To export'), tone: 'wait' },
        { who: N[2], t: L('Điều chỉnh mức đóng', 'Adjust insured salary'), s: L('Theo phiếu điều chỉnh lương', 'From the pay change'), badge: L('Chờ xuất file', 'To export'), tone: 'wait' },
        { who: N[1], t: L('Báo giảm · nghỉ việc', 'De-register · leaver'), s: L('Theo quyết định nghỉ việc 30/11', 'From the termination of 30/11'), badge: L('Đã xuất file', 'Exported'), tone: 'ok' },
      ],
      float: { icon: <Download />, t: L('Xuất file nộp', 'Export files to submit'), s: L('Biến động BHXH · khấu trừ thuế TNCN · quyết toán năm', 'Insurance changes · PIT withholding · annual finalisation') },
    };
    case 'recruitment': return {
      crumb: L('Tuyển dụng', 'Recruitment'), title: L('Nhân viên bán hàng · 3 vị trí', 'Sales associate · 3 openings'), action: L('Thêm ứng viên', 'Add candidate'), tabs: [L('Ứng tuyển · 3', 'Applied · 3'), L('Sàng lọc · 2', 'Screening · 2'), L('Phỏng vấn · 2', 'Interview · 2')],
      rows: [
        { who: L('Đỗ Văn K', 'Do Van K'), t: L('Đỗ Văn K', 'Do Van K'), s: L('Phỏng vấn vòng 2 · 28/12', 'Interview round 2 · 28/12'), badge: '4/5', tone: 'ok' },
        { who: L('Bùi Thị H', 'Bui Thi H'), t: L('Bùi Thị H', 'Bui Thi H'), s: L('Sàng lọc · 3 năm kinh nghiệm', 'Screening · 3 yrs experience'), badge: L('Phù hợp', 'Fit'), tone: 'ok' },
        { who: L('Lý Văn P', 'Ly Van P'), t: L('Lý Văn P', 'Ly Van P'), s: L('Offer · nhận việc 02/01', 'Offer · starts 02/01'), badge: wait, tone: 'wait' },
      ],
      float: { icon: <Users />, t: L('Trúng tuyển → hồ sơ nhân viên', 'Hired → employee record'), s: L('Quyết định tuyển dụng mở danh sách việc hội nhập', 'The hiring decision opens the onboarding checklist') },
    };
    case 'training': return {
      crumb: L('Đào tạo', 'Training'), title: L('Khoá học được giao · Phòng kinh doanh', 'Assigned courses · Sales'), tabs: [L('Khoá học', 'Courses'), L('Kỳ thi', 'Exams'), L('Báo cáo', 'Reports')],
      rows: [
        { t: L('Hội nhập nhân viên mới', 'New-hire onboarding'), s: L('12 học viên · online', '12 learners · online'), v: '100%', p: 100, tone: 'ok' },
        { t: L('An toàn lao động định kỳ', 'Periodic safety training'), s: L('18 học viên · tập trung', '18 learners · classroom'), v: '83%', p: 83 },
        { t: L('Kỹ năng tư vấn khách hàng', 'Customer advice skills'), s: L('9 học viên · online', '9 learners · online'), v: '56%', p: 56, tone: 'wait' },
      ],
      float: { icon: <Smartphone />, t: L('Bài kiểm tra trên điện thoại', 'Quiz on the phone'), s: L('An toàn lao động · câu 4/10', 'Safety training · Q4 of 10'), badge: L('Đang làm', 'In progress'), tone: 'info' },
    };
    case 'performance': return {
      crumb: L('KPI, OKR & nhân tài', 'KPI, OKR & talent'), title: L('OKR quý 1/2027 · Khối kinh doanh', 'Q1 2027 OKRs · Sales'), tabs: ['OKR', 'KPI', L('Đánh giá', 'Reviews'), L('Nhân tài', 'Talent')],
      rows: [
        { who: N[0], t: L('KR1 · Mở 2 điểm bán mới', 'KR1 · Open 2 new outlets'), s: N[0], v: '75%', p: 75 },
        { who: N[1], t: L('KR2 · Tuyển đủ đội bán hàng', 'KR2 · Fully staff the sales team'), s: N[1], v: '60%', p: 60 },
        { who: N[2], t: L('KR3 · Hoàn thành đào tạo sản phẩm', 'KR3 · Complete product training'), s: N[2], v: '35%', p: 35, tone: 'wait' },
      ],
      float: { icon: <LayoutGrid />, t: L('Ma trận 9 ô', '9-box grid'), s: L('Hiệu suất × tiềm năng · kế nhiệm: 2 vị trí', 'Performance × potential · succession: 2 roles') },
    };
    case 'rewards': return {
      crumb: L('Khen thưởng & vi phạm', 'Rewards & violations'), title: L('Phiếu tháng 12/2026', 'December 2026 forms'), tabs: [L('Khen thưởng', 'Rewards'), L('Vi phạm', 'Violations'), L('Trừ KPI', 'KPI deductions')],
      rows: [
        { who: N[1], t: L('Hoàn thành dự án trước hạn', 'Project delivered early'), s: L('Khen thưởng · 2.000.000 đ', 'Reward · 2,000,000 VND'), badge: wait, tone: 'wait' },
        { who: N[2], t: L('Sáng kiến rút ngắn chốt công', 'Idea that shortened timesheet closing'), s: L('Khen thưởng · 1.500.000 đ', 'Reward · 1,500,000 VND'), badge: ok, tone: 'ok' },
        { who: N[4], t: L('Đi trễ nhiều lần trong tháng', 'Repeated lateness this month'), s: L('Vi phạm · lưu hồ sơ 360°', 'Violation · on the 360° record'), badge: ok, tone: 'ok' },
      ],
      float: { icon: <Wallet />, t: L('Chuyển sang bảng lương', 'Sent to payroll'), s: L('Khoản cộng +1.500.000 · chờ duyệt 2.000.000', 'Additions +1,500,000 · pending 2,000,000') },
    };
    case 'workflow': return {
      crumb: L('Quy trình phê duyệt', 'Approval workflows'), title: L('Thiết kế quy trình: Nghỉ phép', 'Workflow designer: Leave'), action: L('Lưu', 'Save'),
      rows: [
        { t: L('Nhân viên gửi đơn', 'Employee submits'), s: L('Kiểm tra quỹ phép', 'Balance checked'), badge: L('Xong', 'Done'), tone: 'ok' },
        { t: L('Quản lý trực tiếp', 'Line manager'), s: L('Theo sơ đồ tổ chức', 'From the org chart'), badge: L('Xong', 'Done'), tone: 'ok' },
        { t: L('Số ngày nghỉ > 3? → Trưởng bộ phận', 'Days of leave > 3? → Head of dept.'), s: L('Đang chờ · hạn 24 giờ', 'Waiting · due in 24h'), badge: wait, tone: 'wait' },
      ],
      float: { icon: <History />, t: L('Lịch sử duyệt', 'Approval history'), s: L('Trưởng bộ phận ủy quyền: Phó phòng', 'Head of dept. delegated: Deputy'), badge: L('Đang chờ', 'Waiting'), tone: 'wait' },
    };
    case 'documents': return {
      crumb: L('Tài liệu', 'Documents'), title: L('Quy chế & quy trình', 'Policies & procedures'), tabs: [L('Kho tài liệu', 'Library'), L('Văn bản đến, đi', 'In & outgoing'), L('Thùng rác', 'Recycle bin')],
      rows: [
        { t: L('Nội quy lao động', 'Work rules'), s: L('Phiên bản 3 · toàn công ty', 'Version 3 · company-wide'), badge: L('Hiện hành', 'Current'), tone: 'ok' },
        { t: L('Quy chế lương thưởng 2027', 'Pay & bonus policy 2027'), s: L('Bản nháp · chờ duyệt', 'Draft · in approval'), badge: wait, tone: 'wait' },
        { t: L('Quy trình tuyển dụng', 'Hiring procedure'), s: L('Chỉ HR và quản lý', 'HR and managers only'), badge: L('Giới hạn', 'Restricted'), tone: 'info' },
      ],
      float: { icon: <History />, t: L('Phiên bản · Nội quy lao động', 'Versions · Work rules'), s: L('v3 01/12/2026 · v2 15/03/2025 · khôi phục bản cũ', 'v3 01/12/2026 · v2 15/03/2025 · restore an old one') },
    };
    case 'esign': return {
      crumb: L('Ký điện tử', 'E-signature'), title: L('HĐLĐ · Hoàng Văn E', 'Labour contract · Hoang Van E'), action: L('Gửi ký', 'Send'),
      rows: [
        { t: L('Trưởng phòng nhân sự', 'HR manager'), s: L('Rà soát · 26/12', 'Reviewed · 26/12'), badge: L('Xong', 'Done'), tone: 'ok' },
        { who: N[4], t: N[4], s: L('Người lao động · 27/12', 'Employee · 27/12'), badge: L('Đã ký', 'Signed'), tone: 'ok' },
        { t: L('Giám đốc', 'Director'), s: L('Ký tại đây', 'Sign here'), badge: L('Đang chờ', 'Waiting'), tone: 'wait' },
      ],
      float: { icon: <FileSignature />, t: L('Thứ tự ký', 'Signing order'), s: L('Ký xong tự gắn vào hồ sơ nhân viên', 'Once signed, linked to the employee record') },
    };
    case 'assets': return {
      crumb: L('Tài sản', 'Assets'), title: L('Cấp phát và thu hồi', 'Issue and recovery'), tabs: [L('Theo nhân viên', 'By employee'), L('Tồn kho', 'Stock'), L('Báo cáo', 'Reports')],
      rows: [
        { t: L('Laptop · TS-0142', 'Laptop · AS-0142'), s: `${N[4]} · 02/03/25`, badge: L('Cần thu hồi', 'To recover'), tone: 'wait' },
        { t: L('Điện thoại · TS-0388', 'Phone · AS-0388'), s: `${N[4]} · 10/06/25`, badge: L('Đã thu hồi', 'Recovered'), tone: 'ok' },
        { t: L('Laptop · TS-0157', 'Laptop · AS-0157'), s: `${N[5]} · 02/01/27`, badge: L('Sẽ cấp', 'To issue'), tone: 'info' },
      ],
      float: { icon: <ClipboardList />, t: L('Thu hồi khi nghỉ việc', 'Recover on exit'), s: L('Hoàng Văn E · ngày cuối 31/12 · còn 2 mục', 'Hoang Van E · last day 31/12 · 2 items left'), badge: L('1/3 đã thu', '1 of 3 back'), tone: 'wait' },
    };
    case 'tasks': return {
      crumb: L('Công việc & dự án', 'Tasks & projects'), title: L('Dự án: Khai trương chi nhánh mới', 'Project: New branch opening'), tabs: ['Gantt', 'Kanban', L('Danh sách', 'List'), L('Lịch', 'Calendar')],
      rows: [
        { who: N[3], t: L('Khảo sát địa điểm', 'Site survey'), s: '28/12 – 30/12', v: '100%', p: 100, tone: 'ok' },
        { who: N[2], t: L('Hợp đồng mặt bằng', 'Lease contract'), s: L('30/12 – 01/01 · sau khảo sát', '30/12 – 01/01 · after the survey'), v: '40%', p: 40 },
        { who: N[4], t: L('Tuyển 6 nhân viên', 'Hire 6 staff'), s: '31/12 – 06/01', v: '15%', p: 15, tone: 'wait' },
      ],
      float: { icon: <BarChart3 />, t: L('Báo cáo theo nhân viên', 'Work by employee'), s: L('Tuần này · Nguyễn Văn A: 9 việc', 'This week · Nguyen Van A: 9 tasks') },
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
    case 'comms': return {
      crumb: L('Truyền thông nội bộ', 'Internal comms'), title: L('Bảng tin công ty', 'Company feed'),
      rows: [
        { who: L('Phòng Nhân sự', 'HR team'), t: L('Bình chọn ngày tiệc cuối năm', 'Vote on the year-end party date'), s: L('Thứ Sáu 15/01 · 64%', 'Friday 15/01 · 64%'), p: 64, badge: L('Bình chọn', 'Poll'), tone: 'info' },
        { who: N[0], t: L('Cảm ơn nhóm kho đã hỗ trợ kiểm kê!', 'Thanks to the warehouse team!'), s: L('42 cảm xúc · 8 bình luận', '42 reactions · 8 comments'), badge: L('Ghi nhận', 'Kudos'), tone: 'ok' },
      ],
      float: { icon: <Smartphone />, t: L('Lịch nghỉ Tết 2027', 'Lunar New Year 2027 holidays'), s: L('Phòng Nhân sự · trên ứng dụng di động', 'HR team · in the mobile app'), badge: L('Thông báo', 'Notice'), tone: 'info' },
    };
    case 'calendar': return {
      crumb: L('Lịch biểu', 'Calendar'), title: L('Đặt phòng họp và xe · tuần 52', 'Rooms and vehicles · week 52'), action: L('Tạo lịch', 'New event'),
      rows: [
        { t: L('Phòng họp A', 'Room A'), s: L('T2 09:00 Giao ban · T5 10:00 Họp quý', 'Mo 09:00 Stand-up · Th 10:00 Quarterly') },
        { t: L('Phòng họp B', 'Room B'), s: L('T3 13:30 Đào tạo · T4 09:00 Khách hàng', 'Tu 13:30 Training · We 09:00 Client') },
        { t: '51K-123.45', s: L('T2 08:00 Đón khách · T3 07:30 Công trường', 'Mo 08:00 Pick-up · Tu 07:30 Site visit') },
      ],
      float: { icon: <CalendarDays />, t: L('Họp quý · Phòng họp A', 'Quarterly · Room A'), s: L('T5 31/12 · 10:00 – 11:30', 'Th 31/12 · 10:00 – 11:30'), badge: L('Đã gửi thông báo', 'Invites sent'), tone: 'info' },
    };
    case 'analytics': return {
      crumb: L('Báo cáo & phân tích', 'Reports & analytics'), title: L('Dashboard tự thiết kế · Ban giám đốc', 'Custom dashboard · Leadership'), action: L('Lưu', 'Save'),
      rows: [
        { t: L('Nhân sự', 'Headcount'), s: L('+12 so với T11', '+12 vs Nov'), v: '526' },
        { t: L('Chi phí lương theo tháng', 'Payroll cost by month'), s: L('Nguồn: bảng lương đã chốt', 'Source: closed payroll'), p: 100 },
        { t: L('Theo khối', 'By division'), s: L('Kinh doanh 46% · Vận hành 34% · Văn phòng 20%', 'Sales 46% · Operations 34% · Back office 20%') },
      ],
      float: { icon: <BarChart3 />, t: L('Chi tiết · tháng 12/2026', 'Detail · December 2026'), s: L('Mở từ biểu đồ · theo quyền người xem', 'Opened from the chart · per viewer permissions') },
    };
    case 'nocode': return {
      crumb: 'No-code', title: L('Biểu mẫu: Đề nghị tạm ứng', 'Form: Salary advance request'), tabs: [L('Biểu mẫu', 'Form'), L('Quy trình', 'Workflow'), L('Quy tắc', 'Rules')],
      rows: [
        { t: L('Người đề nghị', 'Requester'), s: `${N[2]} · ${L('lấy từ hồ sơ', 'from record')}` },
        { t: L('Số tiền', 'Amount'), s: L('Bắt buộc · tối đa theo quy chế', 'Required · maximum per policy'), v: '3.000.000', hl: false },
        { t: L('Người duyệt', 'Approver'), s: L('> 5 triệu: thêm Giám đốc', '> 5m: add Director') },
      ],
      float: { icon: <Sparkles />, t: L('Quy tắc tự động', 'Automatic rule'), s: L('Khi còn 15 ngày hết thử việc → báo quản lý', '15 days before probation ends → notify manager') },
    };
    case 'mobile': return {
      crumb: L('Ứng dụng di động', 'Mobile app'), title: L('Trang chủ nhân viên', 'Employee home'),
      rows: [
        { t: L('Chấm công vào ca', 'Clock in'), s: L('07:58 · GPS trong vùng cho phép', '07:58 · GPS inside the allowed area'), badge: L('Hợp lệ', 'Valid'), tone: 'ok' },
        { t: L('Đơn nghỉ phép 29–30/12', 'Leave request 29–30/12'), s: L('Quỹ phép còn 6 ngày', '6 days of leave left'), badge: wait, tone: 'wait' },
        { t: L('Phiếu lương 12/2026', 'Payslip, December 2026'), s: L('Thực lĩnh 16.504.000', 'Net pay 16,504,000') },
      ],
      float: { icon: <Smartphone />, t: L('Lịch ca tuần 52', 'Roster, week 52'), s: L('T2 ca sáng 06:00 – 14:00', 'Mo morning 06:00 – 14:00') },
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
