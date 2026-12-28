import type { IndustryKey, SolutionKey } from '../../i18n/routes';
import type { DuoSpec } from './RealShot';

/**
 * Which real screens each hero shows (keys = paths under /images/shots without "-desktop.webp" / "-mobile.webp").
 * Chosen for information-rich overview, dashboard and detail screens rather than long plain tables.
 * Modules without real screens (rewards, work-reports, teams) and AI keep their illustrated scenes: never add AI here.
 */
export const homeHeroShots: DuoSpec = { desktop: 'core-hr/reports/01-tong-quan', mobile: 'attendance/gps-checkin/01-cham-cong' };

/** /san-pham hero. */
export const productHeroShots: DuoSpec = { desktop: 'payroll/reports/01-tong-quan', mobile: 'mobile/home/01-trang-chu' };

/** Module (feature) page heroes; `band` is the real phone screen of the module's "on mobile" band (defaults to `mobile`). */
export const heroShots: Partial<Record<SolutionKey, DuoSpec & { band?: string }>> = {
  'core-hr': { desktop: 'core-hr/reports/01-tong-quan', mobile: 'core-hr/employee-360/01-toan-canh', band: 'core-hr/employees/01-danh-sach' },
  attendance: { desktop: 'attendance/reports/01-tong-quan', mobile: 'attendance/gps-checkin/01-cham-cong', band: 'mobile/attendance/01-bang-cong' },
  shifts: { desktop: 'shifts/schedule/01-xep-lich-tuan', mobile: 'mobile/schedule/01-lich-lam-viec', band: 'shifts/shift-swap/01-doi-ca' },
  requests: { desktop: 'requests/reports/01-tong-quan', mobile: 'requests/approval-inbox/01-can-duyet', band: 'requests/leave/01-danh-sach' },
  payroll: { desktop: 'payroll/reports/01-tong-quan', mobile: 'payroll/payslip/02-chi-tiet', band: 'payroll/payslip/01-phieu-luong' },
  'insurance-tax': { desktop: 'insurance-tax/tax/01-tong-quan', mobile: 'insurance-tax/tax/05-thue-cua-toi', band: 'insurance-tax/tax/05-thue-cua-toi' },
  recruitment: { desktop: 'recruitment/pipeline/01-kanban', mobile: 'recruitment/candidates/01-ho-so', band: 'recruitment/interviews/01-phong-van' },
  training: { desktop: 'training/reports/01-tong-quan', mobile: 'training/learning/01-trang-hoc', band: 'training/learning/01-trang-hoc' },
  performance: { desktop: 'performance/okr/01-tong-quan-okr', mobile: 'performance/nine-box/02-ma-tran', band: 'performance/kpi/04-ket-qua' },
  workflow: { desktop: 'nocode/workflow/01-quy-trinh', mobile: 'requests/approval-inbox/01-can-duyet', band: 'requests/approval-inbox/01-can-duyet' },
  documents: { desktop: 'documents/reports/01-tong-quan', mobile: 'documents/incoming/01-van-ban-den', band: 'documents/files/01-tai-lieu' },
  esign: { desktop: 'esign/reports/01-tong-quan', mobile: 'esign/signing/01-ho-so-trinh-ky', band: 'esign/signing/01-ho-so-trinh-ky' },
  assets: { desktop: 'assets/reports/01-tong-quan', mobile: 'assets/assets/02-cap-phat', band: 'assets/assets/02-cap-phat' },
  tasks: { desktop: 'tasks/reports/01-tong-quan', mobile: 'tasks/gantt/01-gantt', band: 'tasks/projects/02-chi-tiet' },
  comms: { desktop: 'comms/news/01-truyen-thong', mobile: 'comms/chat/01-chat', band: 'comms/news/01-truyen-thong' },
  calendar: { desktop: 'calendar/calendar/01-lich-bieu', mobile: 'calendar/vehicles/01-dieu-xe', band: 'calendar/calendar/01-lich-bieu' },
  analytics: { desktop: 'analytics/dashboards/01-dashboard', mobile: 'core-hr/reports/02-tuoi-gioi-tinh', band: 'core-hr/reports/02-tuoi-gioi-tinh' },
  nocode: { desktop: 'nocode/permissions/01-nhom-quyen', mobile: 'nocode/forms/02-form-builder', band: 'nocode/forms/01-ung-dung' },
};

/** The mobile-app module page shows phones only. */
export const mobileModuleShots = ['attendance/gps-checkin/01-cham-cong', 'mobile/home/01-trang-chu', 'mobile/schedule/01-lich-lam-viec'];

/** Industry page heroes: the screens that matter most for the way each industry works. */
export const industryShots: Record<IndustryKey, DuoSpec> = {
  fdi: { desktop: 'core-hr/org-chart/01-so-do-phong-ban', mobile: 'payroll/payslip/02-chi-tiet' },
  manufacturing: { desktop: 'shifts/schedule/01-xep-lich-tuan', mobile: 'payroll/piece-rate/01-luong-san-pham' },
  garment: { desktop: 'payroll/piece-rate/01-luong-san-pham', mobile: 'mobile/attendance/01-bang-cong' },
  construction: { desktop: 'attendance/summary/01-bang-tong-hop', mobile: 'attendance/gps-checkin/01-cham-cong' },
  agriculture: { desktop: 'payroll/piece-rate/01-luong-san-pham', mobile: 'attendance/gps-checkin/01-cham-cong' },
  pharma: { desktop: 'requests/business-trip/01-danh-sach', mobile: 'attendance/gps-checkin/01-cham-cong' },
  logistics: { desktop: 'shifts/schedule/01-xep-lich-tuan', mobile: 'attendance/gps-checkin/01-cham-cong' },
  transport: { desktop: 'attendance/reports/01-tong-quan', mobile: 'mobile/attendance/01-bang-cong' },
  retail: { desktop: 'shifts/schedule/01-xep-lich-tuan', mobile: 'attendance/gps-checkin/01-cham-cong' },
  fnb: { desktop: 'shifts/schedule/01-xep-lich-tuan', mobile: 'shifts/shift-swap/01-doi-ca' },
  'multi-branch': { desktop: 'core-hr/reports/01-tong-quan', mobile: 'mobile/home/01-trang-chu' },
  hospitality: { desktop: 'shifts/schedule/01-xep-lich-tuan', mobile: 'mobile/schedule/01-lich-lam-viec' },
  healthcare: { desktop: 'attendance/summary/01-bang-tong-hop', mobile: 'mobile/schedule/01-lich-lam-viec' },
  services: { desktop: 'requests/reports/01-tong-quan', mobile: 'mobile/home/01-trang-chu' },
  bpo: { desktop: 'shifts/schedule/01-xep-lich-tuan', mobile: 'mobile/attendance/01-bang-cong' },
  security: { desktop: 'attendance/summary/01-bang-tong-hop', mobile: 'attendance/gps-checkin/01-cham-cong' },
  'real-estate': { desktop: 'performance/okr/01-tong-quan-okr', mobile: 'performance/kpi/04-ket-qua' },
  finance: { desktop: 'performance/reports/01-tong-quan', mobile: 'training/learning/01-trang-hoc' },
  technology: { desktop: 'tasks/reports/01-tong-quan', mobile: 'tasks/gantt/01-gantt' },
  education: { desktop: 'calendar/calendar/01-lich-bieu', mobile: 'mobile/schedule/01-lich-lam-viec' },
  soe: { desktop: 'payroll/reports/01-tong-quan', mobile: 'core-hr/salary-adjustment/01-danh-sach' },
};
