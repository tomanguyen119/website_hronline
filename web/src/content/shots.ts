/**
 * Registry of the REAL product screenshots captured from HrOnline 2.0 (branch claude/hronline-unified of tomanguyen119/hronlinev2),
 * run locally with FICTIONAL demo data (scripts/capture-screenshots.cjs, docs/screenshot-inventory.md).
 * Files: public/images/product/<folder>/hronline-<name>.webp (1600×1000) + "-800" variant (800×500); mobile: 780×1688.
 * Originals (PNG, full resolution): public/assets/hr-product/<folder>/<name>.png. Manifest: public/assets/hr-product/manifest.json.
 * The value is "<folder>/hronline-<name>"; app route captured is noted in the comment.
 */
export const shotFiles = {
  // dashboard / home
  home: 'dashboard/hronline-home', // /
  employee360: 'dashboard/hronline-employee-360', // nhân viên 360°
  appLauncher: 'dashboard/hronline-app-launcher', // bảng chọn phân hệ
  // core HR
  employees: 'employee/hronline-employee-list', // /nhan-su/ho-so
  employeeProfile: 'employee/hronline-employee-profile', // /nhan-su/ho-so/:id
  employeeForm: 'employee/hronline-employee-form', // /nhan-su/ho-so/:id/sua
  contracts: 'employee/hronline-contracts', // /nhan-su/hop-dong
  salaryAdjust: 'employee/hronline-salary-adjustment', // /nhan-su/dieu-chinh-luong/:id
  decisions: 'employee/hronline-transfer-decisions', // /nhan-su/dieu-chuyen
  onboarding: 'employee/hronline-onboarding', // /nhan-su/hoi-nhap
  offboarding: 'employee/hronline-offboarding', // /nhan-su/thoi-viec
  orgChart: 'organization/hronline-org-chart', // /nhan-su/so-do-to-chuc
  departments: 'organization/hronline-departments', // /nhan-su/phong-ban
  careerPath: 'organization/hronline-career-path', // /nhan-su/lo-trinh-su-nghiep/:id
  // attendance & shifts
  roster: 'attendance/hronline-roster', // /cham-cong/xep-lich
  shiftSetup: 'attendance/hronline-shift-setup', // /cham-cong/quan-ly-ca
  timesheet: 'timesheet/hronline-timesheet', // /cham-cong/bang-cong
  gpsAttendance: 'attendance/hronline-gps-attendance', // /cham-cong/gps
  timeClocks: 'attendance/hronline-time-clocks', // /cham-cong/may-cham-cong
  attendanceAudit: 'attendance/hronline-attendance-audit', // /cham-cong/kiem-toan
  holidays: 'attendance/hronline-holidays', // /cham-cong/nghi-le
  annualLeave: 'attendance/hronline-annual-leave', // /cham-cong/phep-nam
  mealRegistration: 'attendance/hronline-meal-registration', // /cham-cong/phieu-an
  // requests (ESS)
  leaveRequests: 'workflow/hronline-leave-requests', // /don-tu/nghi-phep
  overtimeRequests: 'workflow/hronline-overtime-requests', // /don-tu/tang-ca
  attendanceCorrection: 'workflow/hronline-attendance-correction', // /don-tu/bo-sung-cong
  businessTrip: 'workflow/hronline-business-trip', // /don-tu/cong-tac
  // workflow
  approvalInbox: 'workflow/hronline-approval-inbox', // /viec-can-duyet
  approvalDetail: 'workflow/hronline-approval-detail', // request detail with the multi-step approval timeline
  workflowDesigner: 'workflow/hronline-workflow-designer', // /he-thong/quy-trinh-duyet/:id
  workflowList: 'workflow/hronline-workflow-list', // /he-thong/quy-trinh-duyet
  // payroll
  payrollOverview: 'payroll/hronline-payroll-overview', // /luong
  payrollSheet: 'payroll/hronline-payroll-sheet', // /luong/bang-luong/:id
  payrollList: 'payroll/hronline-payroll-list', // /luong/bang-luong
  payrollConfig: 'payroll/hronline-payroll-formula', // /cau-hinh/luong
  allowances: 'payroll/hronline-allowances', // /luong/phu-cap
  payrollItems: 'payroll/hronline-payroll-items', // /luong/khoan-phat-sinh
  piecework: 'payroll/hronline-piecework', // /luong/san-pham
  payslip: 'payroll/hronline-payslip', // /luong/cua-toi
  payrollReport: 'payroll/hronline-payroll-report', // /luong/bao-cao
  payrollAudit: 'payroll/hronline-payroll-audit', // /luong/kiem-toan
  // insurance & tax
  insuranceOverview: 'insurance-tax/hronline-insurance-overview', // /bao-hiem
  insuranceRecords: 'insurance-tax/hronline-insurance-records', // /bao-hiem/ho-so
  insuranceDeclaration: 'insurance-tax/hronline-insurance-declaration', // /bao-hiem/ke-khai
  insuranceBenefits: 'insurance-tax/hronline-insurance-benefits', // /bao-hiem/che-do
  pitOverview: 'insurance-tax/hronline-pit-overview', // /thue
  dependants: 'insurance-tax/hronline-dependants', // /thue/nguoi-phu-thuoc (or /nhan-su/giam-tru-gia-canh)
  pitDeclaration: 'insurance-tax/hronline-pit-declaration', // /thue/ke-khai/:id
  pitFinalization: 'insurance-tax/hronline-pit-finalization', // /thue/quyet-toan
  // recruitment
  recruitmentOverview: 'recruitment/hronline-recruitment-overview', // /tuyen-dung
  candidates: 'recruitment/hronline-candidates', // /tuyen-dung/ung-vien
  candidateProfile: 'recruitment/hronline-candidate-profile', // /tuyen-dung/ung-vien/:id
  recruitmentPipeline: 'recruitment/hronline-recruitment-pipeline', // /tuyen-dung/chien-dich (kanban/pipeline)
  recruitmentRequests: 'recruitment/hronline-recruitment-requests', // /tuyen-dung/de-xuat
  interviews: 'recruitment/hronline-interviews', // /tuyen-dung/phong-van
  offers: 'recruitment/hronline-offers', // /tuyen-dung/offer
  careersPage: 'recruitment/hronline-careers-page', // /viec-lam (public)
  // training / e-learning
  elearningHome: 'elearning/hronline-elearning-home', // /dao-tao
  courses: 'training/hronline-courses', // /dao-tao/khoa-hoc
  courseDetail: 'training/hronline-course-detail', // /dao-tao/khoa-hoc/:id
  questionBank: 'training/hronline-question-bank', // /dao-tao/ngan-hang
  exams: 'training/hronline-exams', // /dao-tao/ky-thi
  learningPath: 'elearning/hronline-learning-path', // /dao-tao/lo-trinh
  trainingReport: 'training/hronline-training-report', // /dao-tao/bao-cao
  certificate: 'elearning/hronline-certificate', // /dao-tao/chung-nhan/:id
  // performance
  kpiOverview: 'kpi-okr/hronline-kpi-overview', // /kpi
  kpiResults: 'kpi-okr/hronline-kpi-results', // /kpi/ket-qua
  kpiLibrary: 'kpi-okr/hronline-kpi-library', // /kpi/thu-vien
  kpiScorecard: 'kpi-okr/hronline-kpi-scorecard', // /kpi/bo-kpi-nv/:id
  okrOverview: 'kpi-okr/hronline-okr-overview', // /okr
  okrMap: 'kpi-okr/hronline-okr-map', // /okr/ban-do
  okrCheckin: 'kpi-okr/hronline-okr-checkin', // /okr/check-in
  competencyCycle: 'performance/hronline-competency-review', // /nang-luc/dot-danh-gia/:id
  competency360: 'performance/hronline-360-analysis', // /nang-luc/phan-tich-360
  competencyFramework: 'performance/hronline-competency-framework', // /nang-luc/khung/:id
  idp: 'performance/hronline-idp', // /nang-luc/idp
  // rewards
  recognition: 'performance/hronline-recognition', // /khen-thuong/ghi-nhan
  rewardStore: 'performance/hronline-reward-store', // /khen-thuong/cua-hang
  // work & collaboration
  tasks: 'workflow/hronline-tasks', // /cong-viec/quan-ly
  taskKanban: 'workflow/hronline-task-kanban', // /cong-viec/du-an/:id
  projects: 'workflow/hronline-projects', // /cong-viec/du-an
  workload: 'workflow/hronline-workload', // /cong-viec/workload
  weeklyReport: 'workflow/hronline-weekly-report', // /cong-viec/bao-cao-tuan
  dailyReport: 'workflow/hronline-daily-report', // /cong-viec/bao-cao-ngay
  chat: 'workflow/hronline-chat', // /chat
  socialFeed: 'workflow/hronline-social-feed', // /mang-noi-bo
  announcements: 'workflow/hronline-announcements', // /mang-noi-bo/thong-bao
  events: 'workflow/hronline-events', // /mang-noi-bo/su-kien
  calendar: 'workflow/hronline-calendar', // /lich-bieu
  meetingRooms: 'workflow/hronline-meeting-rooms', // /lich-bieu/phong-hop
  // documents, e-sign, assets
  documents: 'document/hronline-documents', // /tai-lieu/kho
  officialLetters: 'document/hronline-official-letters', // /van-ban/den
  signRequests: 'document/hronline-sign-requests', // /ky-so/yeu-cau
  signDocument: 'document/hronline-sign-document', // /ky-so/yeu-cau/:id
  assetsOverview: 'asset/hronline-assets-overview', // /tai-san
  fixedAssets: 'asset/hronline-fixed-assets', // /tai-san/tscd
  assetAllocation: 'asset/hronline-asset-allocation', // /tai-san/cap-phat
  assetCount: 'asset/hronline-asset-count', // /tai-san/kiem-ke
  // reports, BI, no-code, automation
  reportCenter: 'report/hronline-report-center', // /bao-cao/trung-tam
  hrDashboard: 'report/hronline-hr-dashboard', // /bao-cao/dashboard/xem/:id
  dynamicReport: 'report/hronline-dynamic-report', // /bao-cao/xem/:id
  kpiIndicators: 'report/hronline-hr-indicators', // /bao-cao/chi-so
  nocodeBuilder: 'report/hronline-nocode-builder', // /no-code/:id
  automation: 'report/hronline-automation', // /tu-dong-hoa
  // AI
  aiCenter: 'ai-agent/hronline-ai-center', // /ai
  aiAgents: 'ai-agent/hronline-ai-agents', // /ai/agent
  aiProposals: 'ai-agent/hronline-ai-proposals', // /ai/de-xuat
  aiGateway: 'ai-agent/hronline-ai-gateway', // /ai/dinh-tuyen or /ai/model
  aiTaskAssistant: 'ai-agent/hronline-ai-task-assistant', // /cong-viec/tro-ly-ai
  // system & security
  roles: 'dashboard/hronline-roles-permissions', // /he-thong/phan-quyen/:id
  users: 'dashboard/hronline-users', // /he-thong/nguoi-dung
  securitySettings: 'dashboard/hronline-security-settings', // /he-thong/bao-mat
  auditLog: 'dashboard/hronline-audit-log', // /he-thong/nhat-ky-xem-du-lieu
  login: 'dashboard/hronline-login', // /dang-nhap
  // mobile (390×844 @2x → 780×1688)
  mobileHome: 'mobile/hronline-mobile-home',
  mobileCheckin: 'mobile/hronline-mobile-gps-checkin',
  mobileFaceCheckin: 'mobile/hronline-mobile-face-checkin',
  mobileLeave: 'mobile/hronline-mobile-leave-request',
  mobilePayslip: 'mobile/hronline-mobile-payslip',
  mobileApprovals: 'mobile/hronline-mobile-approvals',
  mobileApprovalDetail: 'mobile/hronline-mobile-approval-detail',
  mobileTimesheet: 'mobile/hronline-mobile-timesheet',
  mobileOvertime: 'mobile/hronline-mobile-overtime',
  mobileProfile: 'mobile/hronline-mobile-profile',
  mobileNotifications: 'mobile/hronline-mobile-notifications',
} as const;
export type ShotId = keyof typeof shotFiles;

export const isMobileShot = (id: ShotId) => id.startsWith('mobile');
export const shotSrc = (id: ShotId, small = false) => `/images/product/${shotFiles[id]}${small && !isMobileShot(id) ? '-800' : ''}.webp`;
export const shotSize = (id: ShotId) => (isMobileShot(id) ? { width: 780, height: 1688 } : { width: 1600, height: 1000 });
export const shotSrcSet = (id: ShotId) => (isMobileShot(id) ? undefined : `${shotSrc(id, true)} 800w, ${shotSrc(id)} 1600w`);
