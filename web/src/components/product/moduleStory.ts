import type { SolutionKey } from '../../i18n/routes';

/**
 * Module page extras (v3.1), kept next to the module template:
 * - `fixes`: the "with HROnline" side of each pain (same order as `pains` in content/{vi,en}/solutionStory|solutionDetail),
 *   written only from capabilities already stated in the module content;
 * - `mobile`: what the module does on the phone, only for modules whose content says so (none → no mobile band);
 * - `articles`: related knowledge articles (keys that do not exist are skipped when rendering);
 * - `kc`: related knowledge-centre hubs (route ids; missing routes are skipped).
 */
export interface ModuleStory { fixes: string[]; mobile?: string[] }

const vi: Record<SolutionKey, ModuleStory> = {
  'core-hr': {
    fixes: [
      'Một hồ sơ nhân viên dùng chung cho HR, kế toán và quản lý; trang 360° chỉ hiện phần dữ liệu mỗi người được phân quyền.',
      'Hợp đồng lập từ mẫu, trình duyệt, ký điện tử và được nhắc trước khi hết hạn.',
      'Điều chuyển, bổ nhiệm, điều chỉnh lương đi qua phiếu có duyệt; hồ sơ và quá trình công tác cập nhật theo phiếu đã duyệt.',
    ],
  },
  attendance: {
    fixes: [
      'Bảng công tháng gom giờ chấm, ca, đơn đã duyệt, ngày lễ và tăng ca trên một hệ thống; công nghi vấn được tách riêng để soát.',
      'Chấm công GPS trên điện thoại có kiểm tra vị trí so với điểm làm việc và chụp ảnh khi doanh nghiệp yêu cầu, hoặc qua WiFi công ty.',
      'Nhân viên tự xem và xác nhận công trên điện thoại trước khi HR khoá kỳ.',
    ],
    mobile: ['Chấm công GPS, chụp ảnh khi doanh nghiệp yêu cầu', 'Xem bảng công cá nhân theo ngày', 'Xác nhận công trước khi khoá kỳ'],
  },
  shifts: {
    fixes: [
      'Lịch ca xếp trên HROnline, nhân viên xem trên điện thoại; đổi ca đi qua đơn có người duyệt.',
      'Ca đêm, ca qua nửa đêm được thiết lập một lần; lịch ca làm chuẩn để tính công.',
      'Lịch ca và tăng ca nằm cùng một nơi với bảng công, nên tổng giờ được theo dõi trong kỳ thay vì cuối kỳ.',
    ],
    mobile: ['Xem lịch ca của mình', 'Đăng ký ca', 'Gửi đơn đổi ca chờ quản lý duyệt'],
  },
  requests: {
    fixes: [
      'Mỗi đơn có người duyệt theo quy trình, có lịch sử và trạng thái; duyệt trên web, ứng dụng hoặc liên kết email có xác nhận.',
      'Nhân viên thấy quỹ phép khi gửi đơn; đơn đã duyệt tự cập nhật quỹ phép và bảng công.',
      'Tăng ca gửi đơn và được duyệt trước; đơn đã duyệt đi thẳng vào chấm công và tính lương.',
    ],
    mobile: ['Gửi đơn nghỉ phép, tăng ca, bổ sung công', 'Theo dõi đơn đang chờ ai duyệt', 'Quản lý duyệt đơn ngay trên điện thoại'],
  },
  payroll: {
    fixes: [
      'Bảng lương và công thức cấu hình một lần trên hệ thống; cảnh báo lương bất thường trước khi duyệt.',
      'Khoản cộng, khoản trừ, phụ cấp và tham số được cấu hình tập trung, sửa một nơi là áp dụng cho kỳ sau.',
      'Bảng lương đi qua bước duyệt và ký; phiếu lương gửi tới điện thoại của từng người để xem và xác nhận.',
    ],
    mobile: ['Nhận phiếu lương trên điện thoại', 'Xem chi tiết khoản cộng, khoản trừ', 'Xác nhận phiếu lương'],
  },
  'insurance-tax': {
    fixes: [
      'Biến động báo tăng, báo giảm lấy từ hồ sơ và quyết định nghỉ việc, không chờ HR nhớ ra.',
      'Mức đóng lấy từ hợp đồng và phiếu điều chỉnh lương đã duyệt, cùng nguồn với bảng lương.',
      'Hồ sơ thuế, người phụ thuộc và số đã khấu trừ theo từng tháng nằm sẵn trên hệ thống; khai và quyết toán xuất ra file để nộp.',
    ],
  },
  recruitment: {
    fixes: [
      'Ứng viên từ mọi kênh vào một danh sách theo vòng; nhập CV và Excel, có trang tuyển dụng công khai.',
      'Phỏng vấn, phiếu đánh giá và email ứng viên theo mẫu nằm trên cùng hồ sơ ứng viên.',
      'Ứng viên trúng tuyển đi tới quyết định tuyển dụng; thông tin chuyển sang hồ sơ nhân viên, không gõ lại.',
    ],
  },
  training: {
    fixes: [
      'Kết quả, chứng chỉ và báo cáo hoàn thành theo từng khoá, từng học viên.',
      'Ngân hàng câu hỏi và kỳ thi dùng chung cho mọi lớp.',
      'Người mới được ghi danh khoá hội nhập ngay từ danh sách việc nhận việc.',
    ],
    mobile: ['Học trên điện thoại', 'Làm bài kiểm tra', 'Xem kết quả của mình'],
  },
  performance: {
    fixes: [
      'Kế hoạch KPI, phiếu và chu kỳ đánh giá đặt từ đầu kỳ; nhiều người chấm trên cùng một mẫu.',
      'OKR theo chu kỳ có mục tiêu và tiến độ, nên mục tiêu của từng người nhìn thấy được trong bức tranh chung.',
      'Kết quả đi tiếp sang hồ sơ nhân tài, ma trận 9 ô, kế hoạch kế nhiệm và kế hoạch phát triển.',
    ],
  },
  rewards: {
    fixes: [
      'Phiếu khen thưởng lập ngay khi có việc tốt, đi qua quy trình duyệt.',
      'Phiếu vi phạm được lưu vào hồ sơ 360° của từng người, có lịch sử đầy đủ.',
      'Khen thưởng và vi phạm đã duyệt chuyển sang khoản cộng – trừ của bảng lương.',
    ],
  },
  workflow: {
    fixes: [
      'Người duyệt nhận phiếu trên web, ứng dụng hoặc liên kết email; ai cũng thấy phiếu đang dừng ở bước nào.',
      'Quy trình đặt theo vai trò và điều kiện, có đơn ủy quyền khi người duyệt vắng mặt.',
      'Mỗi lần duyệt được ghi vào lịch sử: ai, lúc nào, quyết định gì.',
    ],
    mobile: ['Nhận thông báo khi có phiếu chờ duyệt', 'Duyệt hoặc từ chối kèm ý kiến', 'Xem lịch sử duyệt của phiếu'],
  },
  documents: {
    fixes: [
      'Một kho tài liệu có phiên bản; người xem luôn mở bản hiện hành.',
      'Phân quyền theo thư mục và tài liệu, tách tài liệu nhạy cảm khỏi tài liệu phổ biến.',
      'Tài liệu xoá vào thùng rác và có phiên bản cũ để khôi phục.',
    ],
  },
  esign: {
    fixes: [
      'Gửi yêu cầu ký trên HROnline theo mẫu ký; người ký ký từ xa, không in, không chuyển phát.',
      'Thứ tự người ký và báo cáo ký cho biết tài liệu đang chờ ai.',
      'Bản đã ký lưu trên hệ thống, gắn với hồ sơ và tìm lại được ngay.',
    ],
  },
  assets: {
    fixes: [
      'Mỗi người có danh sách tài sản đã cấp; nghỉ việc tạo việc thu hồi từ chính danh sách đó.',
      'Cấp phát và thu hồi được ghi nhận trên hệ thống, biết ai đang giữ tài sản nào.',
      'Tồn kho và báo cáo tài sản cho biết còn gì để cấp trước ngày người mới nhận việc.',
    ],
  },
  tasks: {
    fixes: [
      'Mỗi việc có người thực hiện, người quản lý, người theo dõi, hạn và nhắc việc.',
      'Báo cáo công việc theo nhân viên cho thấy khối lượng của từng người.',
      'Việc nằm trên hệ thống của công ty; khi một người nghỉ, danh sách việc đang giữ vẫn ở đó để bàn giao.',
    ],
    mobile: ['Xem việc được giao và hạn', 'Cập nhật tiến độ, bình luận', 'Xin gia hạn ngay trên việc'],
  },
  'work-reports': {
    fixes: [
      'Mẫu báo cáo thống nhất bằng biểu mẫu kéo thả, gửi theo quy trình của biểu mẫu.',
      'Báo cáo đọc cùng công việc của nhóm; agent Công việc và dự án gợi ý bản nháp báo cáo tuần.',
      'Báo cáo của cả phòng nằm một nơi, quản lý đọc và nhận xét tập trung.',
    ],
    mobile: ['Điền báo cáo ngày, tuần trên điện thoại', 'Gửi theo quy trình của mẫu báo cáo', 'Xem nhận xét của quản lý'],
  },
  teams: {
    fixes: [
      'Trao đổi công việc trong trò chuyện nội bộ của công ty, trên web và điện thoại.',
      'Tài khoản bị khoá khi nghỉ việc thì dừng truy cập trò chuyện.',
      'Bình luận nằm ngay trên công việc, nên lịch sử trao đổi đi cùng việc.',
    ],
    mobile: ['Trò chuyện nhóm và cá nhân', 'Nhận thông báo', 'Bình luận trên công việc'],
  },
  comms: {
    fixes: [
      'Bảng tin nội bộ đến cả người làm ca qua ứng dụng di động.',
      'Bình chọn ngay trên bảng tin, kết quả tự tổng hợp.',
      'Trang chào mừng và danh thiếp điện tử giới thiệu người mới với cả công ty.',
    ],
    mobile: ['Đọc bảng tin, bình luận, thả cảm xúc', 'Tham gia bình chọn', 'Xem sinh nhật và trang chào mừng'],
  },
  calendar: {
    fixes: [
      'Lịch chung của công ty cho họp và sự kiện, xem trên web và điện thoại.',
      'Người tham dự nhận thông báo; giờ, địa điểm, phòng họp nằm trên sự kiện.',
      'Họp, sự kiện và công việc có hạn hiện trên cùng một lịch.',
    ],
    mobile: ['Xem lịch họp và sự kiện', 'Nhận thông báo khi được mời', 'Xem công việc có hạn dạng lịch'],
  },
  analytics: {
    fixes: [
      'Báo cáo có sẵn theo từng phân hệ và dashboard tự thiết kế; bấm biểu đồ để mở chi tiết.',
      'Mọi báo cáo lấy từ cùng một dữ liệu đã chốt trên HROnline.',
      'Báo cáo hiện theo đúng quyền người xem, không cần gửi file tổng hợp.',
    ],
  },
  nocode: {
    fixes: [
      'HR tự tạo biểu mẫu kéo thả và quy trình duyệt, không cần lập trình.',
      'Biểu mẫu nằm trong HROnline nên biết ai là quản lý của ai và lấy dữ liệu từ hồ sơ.',
      'Quy tắc tự động và cảnh báo nhắc đúng người, đúng ngày.',
    ],
  },
  mobile: {
    fixes: [
      'Nhân viên tự xem công, phép và phiếu lương trên điện thoại.',
      'Quản lý duyệt đơn ngay trên ứng dụng, ở bất cứ đâu.',
      'Người không có máy tính vẫn chấm công, gửi đơn và đọc bảng tin trên điện thoại.',
    ],
  },
  ai: {
    fixes: [
      'AI Agent rà soát công, lương, hợp đồng trước kỳ và đưa ra đề xuất kèm đường dẫn về phiếu gốc.',
      'Agent theo dõi các mốc đến hạn và nhắc người phụ trách.',
      'Agent chỉ đề xuất; người có quyền xem và quyết định, mỗi bước được ghi nhật ký.',
    ],
  },
};

const en: Record<SolutionKey, ModuleStory> = {
  'core-hr': {
    fixes: [
      'One employee record shared by HR, finance and managers; the 360° page shows only the data each viewer is permitted to see.',
      'Contracts are drafted from templates, approved, e-signed and flagged before they expire.',
      'Transfers, promotions and pay changes go through approved forms; the record and work history update from the approved form.',
    ],
  },
  attendance: {
    fixes: [
      'The monthly timesheet brings clock times, shifts, approved requests, holidays and overtime into one system; questionable entries are flagged for review.',
      'GPS check-in on the phone checks the location against the workplace and takes a photo when the company requires it, or uses the office WiFi.',
      'Employees see and confirm their attendance on the phone before HR locks the period.',
    ],
    mobile: ['GPS check-in, with a photo when the company requires it', 'Personal timesheet by day', 'Confirm attendance before the period is locked'],
  },
  shifts: {
    fixes: [
      'Rosters are built in HROnline and seen on the phone; swaps go through a request someone approves.',
      'Night shifts and shifts past midnight are set up once; the roster is the basis for attendance.',
      'Rosters and overtime sit with the timesheet, so hours are followed during the period rather than at its end.',
    ],
    mobile: ['See my roster', 'Sign up for shifts', 'Request a shift swap for approval'],
  },
  requests: {
    fixes: [
      'Each request has approvers from the workflow, a history and a status; approve on the web, in the app or by email link with confirmation.',
      'Employees see their leave balance when they apply; approved requests update the balance and the timesheet.',
      'Overtime is requested and approved in advance; approved requests flow into attendance and payroll.',
    ],
    mobile: ['Apply for leave, overtime, timesheet corrections', 'See who a request is waiting for', 'Managers approve on the phone'],
  },
  payroll: {
    fixes: [
      'Payroll tables and formulas are configured once in the system; unusual pay is flagged before approval.',
      'Additions, deductions, allowances and parameters are configured centrally; change them once and the next period uses them.',
      'Payroll goes through approval and sign-off; payslips go to each person’s phone to view and confirm.',
    ],
    mobile: ['Receive payslips on the phone', 'See additions and deductions in detail', 'Confirm the payslip'],
  },
  'insurance-tax': {
    fixes: [
      'Registrations and de-registrations come from the records and termination decisions, not from HR’s memory.',
      'Insured salaries come from contracts and approved pay changes, the same source as payroll.',
      'Tax records, dependants and monthly withholding are already in the system; returns and finalisation are exported as files to submit.',
    ],
  },
  recruitment: {
    fixes: [
      'Candidates from every channel land in one list by round; import CVs and Excel, with a public careers page.',
      'Interviews, scorecards and template emails sit on the same candidate record.',
      'Hired candidates move to a hiring decision; their details carry over to the employee record without retyping.',
    ],
  },
  training: {
    fixes: [
      'Results, certificates and completion reports per course and per learner.',
      'A shared question bank and exams for every class.',
      'New hires are enrolled in onboarding courses straight from the onboarding checklist.',
    ],
    mobile: ['Learn on the phone', 'Take tests', 'See my results'],
  },
  performance: {
    fixes: [
      'KPI plans, scorecards and review cycles are set at the start of the period; several raters score on the same template.',
      'OKR cycles with objectives and progress make each person’s goals visible in the bigger picture.',
      'Results feed talent profiles, the 9-box grid, succession plans and development plans.',
    ],
  },
  rewards: {
    fixes: [
      'A reward form is raised when the good work happens and goes through approval.',
      'Violation forms are kept on each person’s 360° record with full history.',
      'Approved rewards and violations become payroll additions and deductions.',
    ],
  },
  workflow: {
    fixes: [
      'Approvers get the form on the web, in the app or by email link; everyone sees which step it is waiting at.',
      'Workflows are set by role and condition, with delegation when an approver is away.',
      'Every approval is logged: who, when and what was decided.',
    ],
    mobile: ['Get notified when something waits for you', 'Approve or reject with a comment', 'See a form’s approval history'],
  },
  documents: {
    fixes: [
      'One document store with versions; readers always open the current one.',
      'Permissions by folder and document keep sensitive files apart from shared ones.',
      'Deleted files go to a recycle bin, and older versions can be restored.',
    ],
  },
  esign: {
    fixes: [
      'Send signing requests from templates in HROnline; signers sign remotely, with no printing or courier.',
      'Signing order and signing reports show who a document is waiting for.',
      'Signed copies are stored in the system, linked to the record and found in seconds.',
    ],
  },
  assets: {
    fixes: [
      'Each person has a list of issued assets; leaving creates recovery tasks from that list.',
      'Issue and recovery are recorded in the system, so you know who holds what.',
      'Stock and asset reports show what is available before a new hire starts.',
    ],
  },
  tasks: {
    fixes: [
      'Every task has an assignee, a manager, followers, a due date and reminders.',
      'The per-employee work report shows each person’s workload.',
      'Tasks live in the company system; when someone leaves, their open tasks are there to hand over.',
    ],
    mobile: ['See assigned tasks and due dates', 'Update progress and comment', 'Ask for an extension on the task'],
  },
  'work-reports': {
    fixes: [
      'One report template built with the drag-and-drop form builder, sent through the form’s workflow.',
      'Reports are read alongside the team’s tasks; the Tasks and projects agent drafts the weekly report.',
      'The whole team’s reports sit in one place for managers to read and comment.',
    ],
    mobile: ['Fill in daily and weekly reports on the phone', 'Send through the template’s workflow', 'See your manager’s comments'],
  },
  teams: {
    fixes: [
      'Work conversations happen in the company’s own chat, on the web and phone.',
      'When an account is locked on leaving, chat access stops.',
      'Comments sit on the task itself, so the discussion stays with the work.',
    ],
    mobile: ['Group and one-to-one chat', 'Notifications', 'Comments on tasks'],
  },
  comms: {
    fixes: [
      'The internal news feed reaches shift workers through the mobile app.',
      'Polls run on the feed and count themselves.',
      'Welcome pages and digital business cards introduce new people to the company.',
    ],
    mobile: ['Read the feed, comment and react', 'Vote in polls', 'See birthdays and welcome pages'],
  },
  calendar: {
    fixes: [
      'One company calendar for meetings and events, on the web and phone.',
      'Attendees are notified; time, place and meeting room sit on the event.',
      'Meetings, events and tasks with due dates appear on the same calendar.',
    ],
    mobile: ['See meetings and events', 'Get notified when invited', 'See tasks with due dates in calendar view'],
  },
  analytics: {
    fixes: [
      'Ready-made reports per module and a dashboard you design yourself; click a chart to open the detail.',
      'Every report reads the same closed data in HROnline.',
      'Reports follow each viewer’s permissions, with no summary files to send around.',
    ],
  },
  nocode: {
    fixes: [
      'HR builds drag-and-drop forms and approval workflows without code.',
      'Forms live in HROnline, so they know who reports to whom and read from the records.',
      'Automatic rules and alerts remind the right person on the right day.',
    ],
  },
  mobile: {
    fixes: [
      'Employees check their attendance, leave and payslip on the phone.',
      'Managers approve requests in the app, wherever they are.',
      'People without a computer still check in, send requests and read the feed on the phone.',
    ],
  },
  ai: {
    fixes: [
      'AI Agents review attendance, pay and contracts before the period and propose fixes with a link to the source record.',
      'Agents watch upcoming deadlines and remind the owner.',
      'Agents only propose; an authorised person reviews and decides, and every step is logged.',
    ],
  },
};

export const moduleStory = { vi, en };

export const moduleArticles: Record<SolutionKey, string[]> = {
  'core-hr': ['employee-records-software', 'labour-contract-guide', 'employee-file-checklist', 'onboarding-offboarding-guide'],
  attendance: ['gps-attendance', 'monthly-timesheet-reconciliation', 'attendance-fraud-prevention', 'attendance-payroll-integration'],
  shifts: ['employee-shift-scheduling', 'shift-attendance-design-guide', 'night-shift-pay-calculation', 'overtime-limits-management'],
  requests: ['leave-and-business-trip-requests', 'annual-leave-rules-2026', 'overtime-pay-calculation', 'digital-approval-workflows'],
  payroll: ['payroll-vietnam-guide', 'monthly-payroll-closing-process', 'manual-payroll-mistakes', 'gross-to-net-salary'],
  'insurance-tax': ['social-insurance-contribution-rates', 'insurance-enrollment-changes', 'pit-finalization', 'family-deductions-dependants'],
  recruitment: ['recruitment-process-guide', 'recruitment-software-ats', 'interview-scorecard', 'offer-letter-guide'],
  training: ['training-needs-analysis', 'training-effectiveness-kirkpatrick', 'building-internal-elearning', 'training-management-software'],
  performance: ['kpi-guide', 'okr-guide', 'nine-box-talent-matrix', 'succession-planning'],
  rewards: ['employee-recognition-program', 'labor-discipline-procedure', 'linking-performance-and-pay', 'work-rules-guide'],
  workflow: ['digital-approval-workflows', 'no-code-hr-automation', 'leave-and-business-trip-requests', 'hr-digital-transformation'],
  documents: ['hr-records-retention', 'employee-handbook', 'work-rules-registration', 'employee-personal-data-protection'],
  esign: ['digital-signatures-in-hr', 'electronic-labor-contract-decree-337', 'electronic-contract-benefits', 'employment-contract-template'],
  assets: ['employee-asset-management', 'employee-offboarding', 'onboarding-offboarding-guide', 'employee-file-checklist'],
  tasks: ['task-management-software', 'project-management-kpi', 'remote-employee-management', 'hybrid-work-performance'],
  'work-reports': ['task-management-software', 'employee-performance-metrics', 'remote-employee-management', 'hybrid-work-performance'],
  teams: ['internal-communications-process', 'digital-company-culture', 'employee-personal-data-protection', 'remote-employee-management'],
  comms: ['internal-communications-importance', 'internal-communications-process', 'employee-engagement-models', 'employee-satisfaction-survey'],
  calendar: ['working-hours-and-rest-rules', 'public-holidays-paid-leave', 'remote-employee-management', 'internal-communications-process'],
  analytics: ['hr-analytics-dashboard', 'employee-turnover-rate', 'recruitment-metrics', 'hr-department-kpi'],
  nocode: ['no-code-hr-automation', 'digital-approval-workflows', 'hr-digital-roadmap-guide', 'hr-excel-vs-software'],
  mobile: ['employee-self-service-mobile', 'gps-attendance', 'electronic-payslips', 'leave-and-business-trip-requests'],
  ai: ['ai-agents-in-hr', 'responsible-ai-in-hr', 'ai-attendance-payroll-anomalies', 'ai-cv-screening'],
};

/** Knowledge-centre hubs per module (route ids; the first ones that exist are shown). */
export const moduleKc: Partial<Record<SolutionKey, string[]>> = {
  payroll: ['kc-tools', 'kc-laws'], 'insurance-tax': ['kc-tools', 'kc-calendar'], attendance: ['kc-tools', 'kc-templates'],
  shifts: ['kc-laws', 'kc-tools'], requests: ['kc-templates', 'kc-tools'], 'core-hr': ['kc-templates', 'kc-laws'],
  esign: ['kc-templates', 'kc-laws'], documents: ['kc-templates', 'kc-laws'], recruitment: ['kc-templates', 'quizzes'],
  rewards: ['kc-templates', 'kc-laws'], performance: ['kc-templates', 'quizzes'], training: ['quizzes', 'kc-templates'],
};
export const defaultKc = ['kc-hub', 'kc-glossary'];
