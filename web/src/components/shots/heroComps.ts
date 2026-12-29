import type { IndustryKey, SolutionKey } from '../../i18n/routes';
import type { Card, Comp } from './Stage';
import { heroShots, industryShots, productHeroShots } from './heroShots';

/**
 * Catalog-style hero compositions (components/shots/Stage.tsx), built from real screens only.
 * Pages without an entry here fall back to a browser + phone scene made from heroShots.ts / industryShots.
 * Callouts are short HTML chips; they only say what the screen shows or what the product does.
 */
const REPORT = { x: 0.2, y: 0.045, w: 0.8, h: 0.74 };
const APP = { x: 0.035, y: 0.045, w: 0.8, h: 0.8 };

const payslipCard: Card = { shot: 'payroll/payslip/02-chi-tiet', device: 'mobile', zoom: { x: 0.03, y: 0.07, w: 0.94, h: 0.24 }, label: { vi: 'Phiếu lương trên điện thoại', en: 'Payslip on the phone' } };

const pieceCard: Card = { shot: 'payroll/piece-rate/01-luong-san-pham', device: 'mobile', zoom: { x: 0.02, y: 0.065, w: 0.96, h: 0.23 }, label: { vi: 'Lương sản phẩm', en: 'Piece-rate pay' } };

/** Home hero: laptop with the HR overview + the employee app home (catalog cover). */
export const homeComp: Comp = { kind: 'laptop-phone', desktop: 'core-hr/reports/01-tong-quan', mobile: 'mobile/home/01-trang-chu', zoom: REPORT };

/** /san-pham hero (dark). */
export const productComp: Comp = { kind: 'laptop-phone', desktop: productHeroShots.desktop, mobile: 'payroll/payslip/02-chi-tiet', zoom: REPORT,
  callout: { icon: 'check', text: { vi: 'Một dữ liệu từ hồ sơ đến phiếu lương', en: 'One record from profile to payslip' } } };

export const gpsComp: Comp = { kind: 'gps', mobile: 'attendance/gps-checkin/01-cham-cong',
  callout: { icon: 'pin', text: { vi: 'Đúng người, đúng nơi, đúng ca', en: 'Right person, right place, right shift' } } };

export const payrollComp: Comp = { kind: 'browser-card', desktop: 'payroll/payroll/02-chi-tiet-bang-luong', zoom: { x: 0, y: 0.04, w: 0.6, h: 0.52 }, card: payslipCard,
  callout: { icon: 'alert', tone: 'warn', text: { vi: 'Dòng lương bất thường tự được đánh dấu', en: 'Unusual pay lines are flagged' } } };

export const dashboardsComp: Comp = { kind: 'stack', shots: ['attendance/reports/01-tong-quan', 'payroll/reports/01-tong-quan', 'requests/reports/01-tong-quan'], zooms: [REPORT, REPORT, REPORT],
  callout: { icon: 'chart', text: { vi: 'Dashboard tự thiết kế', en: 'Dashboards you design yourself' } } };

export const appTrio: Comp = { kind: 'trio', phones: ['payroll/payslip/02-chi-tiet', 'mobile/home/01-trang-chu', 'requests/approval-inbox/01-can-duyet'] };

export const moduleComps: Partial<Record<SolutionKey, Comp>> = {
  attendance: gpsComp,
  /* Module page: the colourful payroll report (KPI tiles + monthly chart) instead of the dense table; the home spot keeps payrollComp. */
  payroll: { kind: 'browser-card', desktop: 'payroll/reports/01-tong-quan', zoom: { x: 0.2, y: 0.03, w: 0.8, h: 0.62 }, card: payslipCard,
    callout: { icon: 'alert', tone: 'warn', text: { vi: 'Dòng lương bất thường tự được đánh dấu', en: 'Unusual pay lines are flagged' } } },
  analytics: dashboardsComp,
  'core-hr': { kind: 'browser-card', desktop: 'core-hr/employee-360/01-toan-canh', zoom: { x: 0, y: 0.045, w: 0.78, h: 0.8 },
    card: { shot: 'core-hr/org-chart/01-so-do-phong-ban', device: 'desktop', zoom: { x: 0.05, y: 0.38, w: 0.93, h: 0.42 }, label: { vi: 'Sơ đồ tổ chức', en: 'Org chart' } } },
  requests: { kind: 'trio', phones: ['requests/leave/02-tao-don', 'requests/approval-inbox/01-can-duyet', 'mobile/attendance/01-bang-cong'],
    callout: { icon: 'check', text: { vi: 'Duyệt xong là vào bảng công', en: 'Approved requests go straight to the timesheet' } } },
  'insurance-tax': { kind: 'pair', back: 'insurance-tax/tax/01-tong-quan', front: 'insurance-tax/reports/01-tong-quan', backZoom: REPORT, frontZoom: REPORT,
    callout: { icon: 'check', text: { vi: 'Xuất file, soát rồi nộp', en: 'Export the file, check it, submit' } } },
  recruitment: { kind: 'browser-card', desktop: 'recruitment/pipeline/01-kanban', zoom: { x: 0.04, y: 0.03, w: 0.78, h: 0.8 },
    card: { shot: 'recruitment/candidates/01-ho-so', device: 'mobile', zoom: { x: 0.03, y: 0.06, w: 0.94, h: 0.3 }, label: { vi: 'Hồ sơ ứng viên', en: 'Candidate profile' } } },
  performance: { kind: 'browser-phone', desktop: 'performance/okr/01-tong-quan-okr', mobile: 'performance/nine-box/02-ma-tran', zoom: APP,
    callout: { icon: 'chart', text: { vi: 'KPI, OKR và ma trận 9 ô cùng dữ liệu', en: 'KPIs, OKRs and the 9-box on one dataset' } } },
  workflow: { kind: 'browser-card', desktop: 'nocode/workflow/01-quy-trinh', zoom: { x: 0.05, y: 0.08, w: 0.56, h: 0.56 },
    card: { shot: 'requests/approval-inbox/01-can-duyet', device: 'mobile', zoom: { x: 0.03, y: 0.065, w: 0.94, h: 0.27 }, label: { vi: 'Duyệt trên điện thoại', en: 'Approve on the phone' } } },
  comms: { kind: 'laptop-phone', desktop: 'comms/news/01-truyen-thong', mobile: 'comms/chat/01-chat', zoom: APP },
  nocode: { kind: 'pair', back: 'nocode/forms/01-ung-dung', front: 'nocode/workflow/01-quy-trinh', backZoom: { x: 0.035, y: 0.02, w: 0.62, h: 0.56 }, frontZoom: { x: 0.05, y: 0.08, w: 0.56, h: 0.56 },
    callout: { icon: 'spark', text: { vi: 'Kéo thả, không cần lập trình', en: 'Drag and drop, no code' } } },
  shifts: { kind: 'browser-phone', desktop: 'shifts/schedule/01-xep-lich-tuan', mobile: 'mobile/schedule/01-lich-lam-viec', zoom: { x: 0.03, y: 0.02, w: 0.64, h: 0.62 },
    callout: { icon: 'clock', text: { vi: 'Lịch công bố thẳng lên điện thoại', en: 'Published straight to phones' } } },
  mobile: { kind: 'trio', phones: ['attendance/gps-checkin/01-cham-cong', 'mobile/home/01-trang-chu', 'payroll/payslip/02-chi-tiet'] },
};

/* Industry heroes (v6): every industry has its own scene, mixing the scene kinds so the 21 pages do not look templated,
   and none repeats a screen already used in that page's "pain → real screen" rows (components/industry/proof.ts). */
const gpsCard: Card = { shot: 'attendance/gps-checkin/01-cham-cong', device: 'mobile', zoom: { x: 0.03, y: 0.075, w: 0.94, h: 0.36 }, label: { vi: 'Chấm công GPS kèm ảnh', en: 'GPS check-in with a photo' } };
const rosterCard: Card = { shot: 'mobile/schedule/01-lich-lam-viec', device: 'mobile', zoom: { x: 0.03, y: 0.06, w: 0.94, h: 0.3 }, label: { vi: 'Lịch trực trên điện thoại', en: 'Rota on the phone' } };
const gridCard: Card = { shot: 'attendance/summary/01-bang-tong-hop', device: 'desktop', zoom: { x: 0.3, y: 0.16, w: 0.62, h: 0.42 }, label: { vi: 'Bảng công tổng hợp', en: 'Monthly timesheet' } };
const indT = (vi: string, en: string) => ({ vi, en });

export const industryComps: Partial<Record<IndustryKey, Comp>> = {
  fdi: { kind: 'browser-phone', desktop: 'insurance-tax/tax/01-tong-quan', mobile: 'insurance-tax/tax/05-thue-cua-toi', zoom: APP,
    callout: { icon: 'check', text: indT('Thuế TNCN theo tình trạng cư trú', 'PIT by residence status') } },
  manufacturing: { kind: 'browser-card', desktop: 'shifts/schedule/01-xep-lich-tuan', zoom: APP, card: pieceCard,
    callout: { icon: 'clock', text: indT('Ca xoay, lương sản phẩm trên một luồng', 'Rotating shifts and piece rates in one flow') } },
  garment: { kind: 'browser-card', desktop: 'attendance/summary/01-bang-tong-hop', zoom: APP, card: pieceCard,
    callout: { icon: 'check', text: indT('Lương sản phẩm và tăng ca trên cùng bảng công', 'Piece rates and overtime on one timesheet') } },
  construction: { kind: 'browser-card', desktop: 'tasks/reports/01-tong-quan', zoom: REPORT, card: { ...gpsCard, label: indT('Chấm công tại công trình', 'Check in on site') } },
  agriculture: { kind: 'phone-card', mobile: 'attendance/gps-checkin/01-cham-cong', card: pieceCard,
    callout: { icon: 'pin', text: indT('Chấm công tại nông trại, xưởng', 'Check in at the farm or the plant') } },
  pharma: { kind: 'browser-phone', desktop: 'core-hr/employee-360/01-toan-canh', mobile: 'training/learning/01-trang-hoc', zoom: APP,
    callout: { icon: 'check', text: indT('Hồ sơ và đào tạo trên một hệ thống', 'Records and training in one system') } },
  logistics: { kind: 'gps', mobile: 'attendance/gps-checkin/01-cham-cong', callout: { icon: 'pin', text: indT('Chấm công trên tuyến, tại kho', 'Check in on the route or at the warehouse') } },
  transport: { kind: 'browser-phone', desktop: 'attendance/reports/01-tong-quan', mobile: 'calendar/vehicles/01-dieu-xe', zoom: REPORT,
    callout: { icon: 'pin', text: indT('Phiếu điều xe trên điện thoại', 'Vehicle dispatch on the phone') } },
  retail: { kind: 'trio', phones: ['mobile/schedule/01-lich-lam-viec', 'attendance/gps-checkin/01-cham-cong', 'shifts/shift-swap/01-doi-ca'] },
  fnb: { kind: 'pair', back: 'shifts/schedule/01-xep-lich-tuan', front: 'shifts/shift-swap/01-doi-ca', backZoom: APP, frontZoom: APP,
    callout: { icon: 'clock', text: indT('Xếp ca, đổi ca trên cùng một lịch', 'Rostering and shift swaps on one schedule') } },
  'multi-branch': { kind: 'laptop-phone', desktop: 'core-hr/reports/01-tong-quan', mobile: 'mobile/home/01-trang-chu', zoom: REPORT,
    callout: { icon: 'chart', text: indT('Báo cáo nhân sự toàn tập đoàn', 'Group-wide HR reporting') } },
  hospitality: { kind: 'laptop-phone', desktop: 'core-hr/employee-page/01-trang-nguoi-moi', mobile: 'mobile/schedule/01-lich-lam-viec', zoom: APP,
    callout: { icon: 'check', text: indT('Người mới có trang nhận việc riêng', 'New joiners get their own onboarding page') } },
  healthcare: { kind: 'browser-card', desktop: 'attendance/summary/01-bang-tong-hop', zoom: APP, card: rosterCard },
  services: { kind: 'laptop-phone', desktop: 'requests/reports/01-tong-quan', mobile: 'mobile/home/01-trang-chu', zoom: REPORT,
    callout: { icon: 'check', text: indT('Đơn từ duyệt ngay trên điện thoại', 'Requests approved on the phone') } },
  bpo: { kind: 'browser-phone', desktop: 'recruitment/reports/01-tong-quan', mobile: 'recruitment/candidates/01-ho-so', zoom: REPORT,
    callout: { icon: 'chart', text: indT('Tuyển liên tục, theo dõi từng nguồn', 'Continuous hiring, tracked by source') } },
  security: { kind: 'phone-card', mobile: 'attendance/gps-checkin/01-cham-cong', card: gridCard,
    callout: { icon: 'pin', text: indT('Chấm công tại từng mục tiêu', 'Check in at each guarded site') } },
  'real-estate': { kind: 'laptop-phone', desktop: 'performance/okr/01-tong-quan-okr', mobile: 'performance/kpi/04-ket-qua', zoom: APP,
    callout: { icon: 'chart', text: indT('KPI từng đội kinh doanh', 'KPIs for every sales team') } },
  finance: { kind: 'browser-phone', desktop: 'performance/reports/01-tong-quan', mobile: 'performance/nine-box/02-ma-tran', zoom: REPORT,
    callout: { icon: 'chart', text: indT('KPI, năng lực, nhân tài trên một dữ liệu', 'KPIs, competencies and talent on one dataset') } },
  technology: { kind: 'stack', shots: ['performance/okr/01-tong-quan-okr', 'recruitment/pipeline/01-kanban', 'tasks/reports/01-tong-quan'], zooms: [APP, APP, REPORT],
    callout: { icon: 'chart', text: indT('Dự án, OKR, tuyển dụng một nơi', 'Projects, OKRs and hiring in one place') } },
  education: { kind: 'laptop-phone', desktop: 'calendar/calendar/01-lich-bieu', mobile: 'mobile/schedule/01-lich-lam-viec', zoom: APP,
    callout: { icon: 'clock', text: indT('Lịch dạy, phòng học trên lịch biểu', 'Teaching slots and rooms on one calendar') } },
  soe: { kind: 'stack', shots: ['core-hr/reports/01-tong-quan', 'documents/reports/01-tong-quan', 'payroll/reports/01-tong-quan'], zooms: [REPORT, REPORT, REPORT],
    callout: { icon: 'chart', text: indT('Quỹ lương, nhân sự, văn bản một nơi', 'Payroll fund, headcount and documents in one place') } },
};

/** Fallback scene from a DuoSpec (browser + phone). */
const duo = (d: { desktop: string; mobile?: string; zoom?: { x: number; y: number; w: number; h: number } }): Comp => ({ kind: 'browser-phone', desktop: d.desktop, mobile: d.mobile, zoom: d.zoom });
export const moduleComp = (k: SolutionKey): Comp | undefined => moduleComps[k] ?? (heroShots[k] ? duo(heroShots[k]!) : undefined);
export const industryComp = (k: IndustryKey): Comp => industryComps[k] ?? duo(industryShots[k]);
