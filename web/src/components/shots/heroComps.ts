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
  payroll: payrollComp,
  analytics: dashboardsComp,
  'core-hr': { kind: 'browser-card', desktop: 'core-hr/employee-360/01-toan-canh', zoom: { x: 0, y: 0.045, w: 0.78, h: 0.8 },
    card: { shot: 'core-hr/employee-360/01-toan-canh', device: 'desktop', zoom: { x: 0.24, y: 0.155, w: 0.75, h: 0.235 }, label: { vi: 'Toàn cảnh 360', en: '360° view' } } },
  requests: { kind: 'trio', phones: ['requests/leave/02-tao-don', 'requests/approval-inbox/01-can-duyet', 'mobile/attendance/01-bang-cong'],
    callout: { icon: 'check', text: { vi: 'Duyệt xong là vào bảng công', en: 'Approved requests go straight to the timesheet' } } },
  'insurance-tax': { kind: 'pair', back: 'insurance-tax/tax/01-tong-quan', front: 'insurance-tax/reports/01-tong-quan', backZoom: REPORT, frontZoom: REPORT,
    callout: { icon: 'check', text: { vi: 'Xuất file, soát rồi nộp', en: 'Export the file, check it, submit' } } },
  recruitment: { kind: 'browser-card', desktop: 'recruitment/pipeline/01-kanban', zoom: { x: 0.04, y: 0.03, w: 0.78, h: 0.8 },
    card: { shot: 'recruitment/candidates/01-ho-so', device: 'mobile', zoom: { x: 0.03, y: 0.06, w: 0.94, h: 0.3 }, label: { vi: 'Hồ sơ ứng viên', en: 'Candidate profile' } } },
  performance: { kind: 'browser-phone', desktop: 'performance/reports/01-tong-quan', mobile: 'performance/okr/02-muc-tieu', zoom: REPORT,
    callout: { icon: 'chart', text: { vi: 'KPI và OKR trên cùng dữ liệu', en: 'KPI and OKR on the same data' } } },
  comms: { kind: 'laptop-phone', desktop: 'comms/news/01-truyen-thong', mobile: 'comms/chat/01-chat', zoom: APP },
  nocode: { kind: 'pair', back: 'nocode/workflow/01-quy-trinh', front: 'nocode/forms/02-form-builder', backZoom: APP, frontZoom: APP,
    callout: { icon: 'spark', text: { vi: 'Kéo thả, không cần lập trình', en: 'Drag and drop, no code' } } },
  shifts: { kind: 'pair', back: 'shifts/schedule/01-xep-lich-tuan', front: 'shifts/shift-swap/01-doi-ca', backZoom: APP, frontZoom: APP },
  mobile: { kind: 'trio', phones: ['attendance/gps-checkin/01-cham-cong', 'mobile/home/01-trang-chu', 'payroll/payslip/02-chi-tiet'] },
};

export const industryComps: Partial<Record<IndustryKey, Comp>> = {
  manufacturing: { kind: 'browser-card', desktop: 'shifts/schedule/01-xep-lich-tuan', zoom: APP, card: pieceCard,
    callout: { icon: 'clock', text: { vi: 'Ca xoay, lương sản phẩm trên một luồng', en: 'Rotating shifts and piece rates in one flow' } } },
  construction: { kind: 'gps', mobile: 'attendance/gps-checkin/01-cham-cong', callout: { icon: 'pin', text: { vi: 'Chấm công tại công trình', en: 'Check in on site' } } },
  logistics: { kind: 'gps', mobile: 'attendance/gps-checkin/01-cham-cong', callout: { icon: 'pin', text: { vi: 'Chấm công trên tuyến, tại kho', en: 'Check in on the route or at the warehouse' } } },
  garment: { kind: 'browser-card', desktop: 'attendance/summary/01-bang-tong-hop', zoom: APP, card: pieceCard },
  retail: { kind: 'trio', phones: ['mobile/schedule/01-lich-lam-viec', 'attendance/gps-checkin/01-cham-cong', 'shifts/shift-swap/01-doi-ca'] },
  finance: { kind: 'browser-phone', desktop: 'performance/reports/01-tong-quan', mobile: 'training/learning/01-trang-hoc', zoom: REPORT },
};

/** Fallback scene from a DuoSpec (browser + phone). */
const duo = (d: { desktop: string; mobile?: string; zoom?: { x: number; y: number; w: number; h: number } }): Comp => ({ kind: 'browser-phone', desktop: d.desktop, mobile: d.mobile, zoom: d.zoom });
export const moduleComp = (k: SolutionKey): Comp | undefined => moduleComps[k] ?? (heroShots[k] ? duo(heroShots[k]!) : undefined);
export const industryComp = (k: IndustryKey): Comp => industryComps[k] ?? duo(industryShots[k]);
