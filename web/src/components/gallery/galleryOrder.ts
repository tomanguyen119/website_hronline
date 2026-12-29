import type { SolutionKey } from '../../i18n/routes';

/**
 * Curated order of each module's screenshot gallery (keys = "<feature>/<nn-slug>", the path of the shot under
 * /images/shots/<module>/ without "-desktop.webp" / "-mobile.webp"). The first key is the large featured image, so it is
 * the most attractive, legible screen and, where possible, not the one already used in the hero. Shots not listed keep
 * their manifest order after the listed ones; a borrowed (`extra`) shot is listed as "<module>/<feature>/<nn-slug>". `hideDesktop` drops desktop images that look poor as thumbnails (a dark
 * modal overlay, an almost empty table); their phone versions stay. Nothing is deleted: the manifest is unchanged.
 */
export interface GalleryConfig {
  order?: string[];
  hideDesktop?: string[];
  /** Screens borrowed from other modules ("<module>/<feature>/<nn-slug>"), appended after the module's own. */
  extra?: string[];
  /** Phone screens only (the mobile-app page). */
  phoneOnly?: boolean;
}

export const galleryOrder: Partial<Record<SolutionKey, GalleryConfig>> = {
  payroll: { order: ['payslip/02-chi-tiet', 'payroll/02-chi-tiet-bang-luong', 'reports/01-tong-quan', 'payroll/03-cong-thuc', 'piece-rate/01-luong-san-pham', 'approval/01-ky-bang-luong', 'payroll/01-bang-luong', 'payslip/01-phieu-luong', 'allowances/02-cong-tru', 'advance/01-ung-luong', 'allowances/01-phu-cap'] },
  attendance: { order: ['summary/01-bang-tong-hop', 'gps-checkin/01-cham-cong', 'anomalies/01-nghi-van', 'reports/01-tong-quan', 'raw-data/01-gio-cham', 'summary/02-bang-cong-chi-tiet', 'raw-data/02-chot-cong', 'devices/01-may-cham-cong'] },
  shifts: { order: ['schedule/01-xep-lich-tuan', 'schedule/02-xep-ca', 'shift-swap/01-doi-ca', 'shift-registration/01-dang-ky-ca', 'shift-setup/01-danh-muc-ca'], hideDesktop: ['schedule/02-xep-ca'] },
  performance: {
    order: ['reports/01-tong-quan', 'nine-box/02-ma-tran', 'okr/01-tong-quan-okr', 'talent-pool/01-tong-quan', 'kpi/04-ket-qua', 'kpi/03-cham-diem', 'okr/02-muc-tieu', 'succession/01-ke-thua', 'talent-pool/02-ho-so-nhan-tai', 'kpi/02-phieu-kpi', 'kpi/01-ke-hoach', 'ask/02-ket-qua-ask', 'ask/01-ke-hoach-ask', 'nine-box/01-phan-nhom', 'kpi/05-tieu-chi', 'talent-pool/03-nhan-dien'],
    hideDesktop: ['talent-pool/03-nhan-dien'],
  },
  recruitment: { order: ['reports/01-tong-quan', 'pipeline/01-kanban', 'candidates/01-ho-so', 'interviews/01-phong-van', 'requests/02-chi-tiet', 'campaigns/01-chien-dich', 'headcount/01-dinh-bien', 'requests/01-de-xuat', 'evaluation/01-mau-danh-gia'] },
  tasks: { order: ['projects/02-chi-tiet', 'gantt/01-gantt', 'reports/01-tong-quan', 'tasks/01-danh-sach', 'projects/01-danh-sach', 'tasks/02-chi-tiet'], hideDesktop: ['tasks/02-chi-tiet'] },
  'core-hr': {
    order: ['employee-page/01-trang-nguoi-moi', 'employee-360/01-toan-canh', 'org-chart/01-so-do-phong-ban', 'reports/02-tuoi-gioi-tinh', 'employee-page/02-trang-nguoi-nghi', 'reports/01-tong-quan', 'employees/03-ho-so', 'contracts/02-chi-tiet', 'career-path/01-lo-trinh-cua-toi', 'tracker/02-danh-sach-viec', 'decisions/02-dieu-chuyen-chi-tiet', 'employees/01-danh-sach'],
    hideDesktop: ['employees/02-them-nhan-vien'],
  },
  requests: { order: ['approval-inbox/01-can-duyet', 'leave/03-duyet-don', 'reports/01-tong-quan', 'overtime/02-chi-tiet', 'policy/01-quy-trinh-duyet', 'leave/01-danh-sach', 'leave/02-tao-don'] },
  'insurance-tax': { order: ['reports/01-tong-quan', 'tax/05-thue-cua-toi', 'tax/01-tong-quan', 'insurance/01-bao-tang', 'tax/03-nguoi-phu-thuoc', 'insurance/03-che-do'] },
  training: { order: ['learning/01-trang-hoc', 'reports/01-tong-quan', 'courses/02-chi-tiet', 'exams/02-ket-qua', 'courses/01-khoa-hoc', 'content/01-noi-dung', 'exams/01-ky-thi'] },
  documents: { order: ['files/01-tai-lieu', 'incoming/01-van-ban-den', 'reports/01-tong-quan', 'outgoing/01-van-ban-di', 'register/01-so-van-ban'] },
  esign: { order: ['signing/02-chi-tiet', 'signing/01-ho-so-trinh-ky', 'reports/01-tong-quan'] },
  assets: { order: ['assets/02-cap-phat', 'reports/01-tong-quan', 'assets/03-thu-hoi', 'assets/01-danh-sach'] },
  comms: { order: ['news/01-truyen-thong', 'chat/01-chat'] },
  // Reports & analytics has one screen of its own; it also shows the report screen of each module (real screens, sample data).
  analytics: { order: ['core-hr/reports/02-tuoi-gioi-tinh', 'dashboards/01-dashboard'], extra: ['core-hr/reports/02-tuoi-gioi-tinh', 'payroll/reports/01-tong-quan', 'attendance/reports/01-tong-quan', 'performance/reports/01-tong-quan', 'recruitment/reports/01-tong-quan', 'training/reports/01-tong-quan', 'requests/reports/01-tong-quan'] },
  // The mobile-app page: its hero already shows its own three phones, so the gallery opens on the phone screens of the
  // other modules (all in the same HROnline app).
  mobile: {
    phoneOnly: true,
    extra: ['payroll/payslip/02-chi-tiet', 'requests/approval-inbox/01-can-duyet', 'shifts/shift-swap/01-doi-ca', 'performance/okr/01-tong-quan-okr', 'tasks/gantt/01-gantt', 'training/learning/01-trang-hoc', 'recruitment/candidates/01-ho-so', 'comms/chat/01-chat', 'attendance/reports/01-tong-quan', 'esign/signing/01-ho-so-trinh-ky'],
    order: ['payroll/payslip/02-chi-tiet', 'requests/approval-inbox/01-can-duyet', 'shifts/shift-swap/01-doi-ca', 'performance/okr/01-tong-quan-okr', 'tasks/gantt/01-gantt', 'training/learning/01-trang-hoc', 'recruitment/candidates/01-ho-so', 'comms/chat/01-chat', 'attendance/reports/01-tong-quan', 'esign/signing/01-ho-so-trinh-ky'],
  },
  nocode: { order: ['workflow/01-quy-trinh', 'forms/02-form-builder', 'forms/01-ung-dung', 'permissions/01-nhom-quyen'] },
};

/** "<feature>/<nn-slug>" of a manifest entry, from either of its image paths. */
export const shotId = (module: string, path?: string) =>
  path ? path.replace(`/images/shots/${module}/`, '').replace(/-(desktop|mobile)\.webp$/, '') : '';
