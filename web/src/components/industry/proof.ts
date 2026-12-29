import type { IndustryKey } from '../../i18n/routes';

/**
 * "Pain → real screen" pairs for the industry pages: for each industry, three of its pains (index into
 * content/{vi,en}/industries.ts `pains`) and the real HROnline screen that handles it (key under /images/shots, desktop).
 * `fx`/`fy` (0..1) choose the visible area once zoomed by `z` (default 1.3), like object-position. Sample data only.
 * Never add AI screens here: AI agents have no real screens.
 */
export interface ProofShot { pain: number; shot: string; z?: number; fx?: number; fy?: number }

const p = (pain: number, shot: string, z?: number, fx?: number, fy?: number): ProofShot => ({ pain, shot, z, fx, fy });

export const industryProof: Record<IndustryKey, ProofShot[]> = {
  fdi: [p(0, 'core-hr/employee-360/01-toan-canh', 1.25, 0.15, 0.08), p(1, 'payroll/payslip/02-chi-tiet', 1.3, 0.15, 0.08), p(4, 'nocode/workflow/01-quy-trinh', 1.15, 0.6, 0.4)],
  manufacturing: [p(0, 'attendance/summary/01-bang-tong-hop', 1.3, 0.15, 0.1), p(1, 'requests/overtime/02-chi-tiet', 1.3, 0.15, 0.3), p(5, 'recruitment/pipeline/01-kanban', 1.3, 0.15, 0.1)],
  garment: [p(0, 'payroll/reports/01-tong-quan', 1.3, 0.87, 0.08), p(2, 'requests/overtime/02-chi-tiet', 1.3, 0.15, 0.3), p(5, 'payroll/approval/01-ky-bang-luong', 1.3, 0.15, 0.08)],
  construction: [p(0, 'attendance/reports/01-tong-quan', 1.3, 0.87, 0.08), p(1, 'tasks/projects/02-chi-tiet', 1.3, 0.15, 0.1), p(3, 'training/reports/01-tong-quan', 1.3, 0.87, 0.08)],
  agriculture: [p(0, 'core-hr/tracker/01-nhan-viec', 1.3, 0.15, 0.08), p(1, 'payroll/piece-rate/01-luong-san-pham', 1.35, 0.15, 0.08), p(4, 'attendance/devices/01-may-cham-cong', 1.3, 0.15, 0.08)],
  pharma: [p(1, 'training/reports/01-tong-quan', 1.3, 0.87, 0.08), p(2, 'performance/kpi/03-cham-diem', 1.3, 0.15, 0.08), p(4, 'shifts/schedule/01-xep-lich-tuan', 1.3, 0.15, 0.1)],
  logistics: [p(0, 'shifts/schedule/02-xep-ca', 1.4, 0.15, 0.3), p(2, 'payroll/piece-rate/01-luong-san-pham', 1.35, 0.15, 0.08), p(3, 'training/exams/02-ket-qua', 1.3, 0.15, 0.08)],
  transport: [p(0, 'payroll/payroll/02-chi-tiet-bang-luong', 1.3, 0.15, 0.08), p(1, 'core-hr/employee-360/01-toan-canh', 1.25, 0.15, 0.08), p(3, 'payroll/advance/01-ung-luong', 1.3, 0.15, 0.08)],
  retail: [p(0, 'shifts/schedule/02-xep-ca', 1.4, 0.15, 0.3), p(2, 'payroll/payslip/02-chi-tiet', 1.3, 0.15, 0.08), p(5, 'training/learning/01-trang-hoc', 1.25, 0.15, 0.08)],
  fnb: [p(0, 'shifts/shift-setup/01-danh-muc-ca', 1.3, 0.15, 0.08), p(1, 'payroll/payslip/02-chi-tiet', 1.3, 0.15, 0.08), p(4, 'core-hr/employee-page/01-trang-nguoi-moi', 1.2, 0.15, 0.1)],
  'multi-branch': [p(0, 'analytics/dashboards/01-dashboard', 1.25, 0.87, 0.08), p(1, 'core-hr/decisions/02-dieu-chuyen-chi-tiet', 1.3, 0.15, 0.08), p(3, 'nocode/permissions/01-nhom-quyen', 1.3, 0.15, 0.08)],
  hospitality: [p(0, 'payroll/allowances/02-cong-tru', 1.3, 0.15, 0.08), p(1, 'shifts/schedule/02-xep-ca', 1.4, 0.15, 0.3), p(4, 'training/reports/01-tong-quan', 1.3, 0.87, 0.08)],
  healthcare: [p(0, 'shifts/schedule/01-xep-lich-tuan', 1.3, 0.15, 0.1), p(1, 'core-hr/employee-360/01-toan-canh', 1.25, 0.15, 0.08), p(4, 'payroll/payroll/03-cong-thuc', 1.3, 0.15, 0.08)],
  services: [p(0, 'attendance/anomalies/01-nghi-van', 1.3, 0.15, 0.1), p(1, 'recruitment/headcount/01-dinh-bien', 1.3, 0.15, 0.08), p(2, 'payroll/reports/01-tong-quan', 1.3, 0.87, 0.08)],
  bpo: [p(0, 'shifts/shift-registration/01-dang-ky-ca', 1.3, 0.15, 0.08), p(2, 'performance/kpi/03-cham-diem', 1.3, 0.15, 0.08), p(3, 'training/reports/01-tong-quan', 1.3, 0.87, 0.08)],
  security: [p(0, 'requests/overtime/02-chi-tiet', 1.3, 0.15, 0.3), p(1, 'attendance/anomalies/01-nghi-van', 1.3, 0.15, 0.1), p(4, 'payroll/advance/01-ung-luong', 1.3, 0.15, 0.08)],
  'real-estate': [p(0, 'payroll/payroll/02-chi-tiet-bang-luong', 1.3, 0.15, 0.08), p(2, 'core-hr/contracts/01-danh-sach', 1.3, 0.15, 0.08), p(4, 'performance/nine-box/02-ma-tran', 1.35, 0.15, 0.2)],
  finance: [p(0, 'performance/kpi/03-cham-diem', 1.3, 0.15, 0.08), p(1, 'nocode/permissions/01-nhom-quyen', 1.3, 0.15, 0.08), p(2, 'training/reports/01-tong-quan', 1.3, 0.87, 0.08)],
  technology: [p(0, 'tasks/projects/02-chi-tiet', 1.3, 0.15, 0.1), p(2, 'performance/ask/02-ket-qua-ask', 1.3, 0.15, 0.08), p(4, 'performance/talent-pool/01-tong-quan', 1.25, 0.15, 0.08)],
  education: [p(0, 'attendance/summary/02-bang-cong-chi-tiet', 1.3, 0.15, 0.08), p(2, 'core-hr/contracts/02-chi-tiet', 1.3, 0.15, 0.08), p(4, 'performance/reports/01-tong-quan', 1.25, 0.87, 0.08)],
  soe: [p(0, 'analytics/dashboards/01-dashboard', 1.25, 0.87, 0.08), p(1, 'core-hr/salary-adjustment/01-danh-sach', 1.3, 0.15, 0.08), p(2, 'performance/succession/01-ke-thua', 1.3, 0.15, 0.08)],
};
