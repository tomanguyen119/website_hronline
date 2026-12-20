/*
 * A2 – real screenshots of HrOnline 2.0 (talent, workplace, reports & AI modules) for the website.
 * Every image is the running HrOnline 2.0 app (branch claude/hronline-unified) with FICTIONAL demo data
 * (seed scripts: /home/user/hronline2-demo-data/a2/*.py – see the A2 report). No mock-ups, no external AI calls.
 *
 *   HR_WEB=http://localhost:5173 HR_USER=ha.pham HR_PASS=Demo@2026hr node scripts/capture-screenshots-a2.cjs [shotId ...]
 *   (no ids = all shots; "--desktop" / "--mobile" = only that kind)
 *
 * Output per shot (ids + file names from src/content/shots.ts; ids not in shots.ts use opt.extra):
 *   desktop 1600x1000 @2x: public/assets/hr-product/<folder>/<name>.png (3200x2000 master)
 *                          public/images/product/<folder>/hronline-<name>.webp (1600x1000) + -800.webp (800x500)
 *   mobile  390x844  @2x:  png master (780x1688) + .webp 780x1688 (no -800, same convention as shots.ts mobile*)
 * Manifest: public/assets/hr-product/manifest-A2.json (merged per run). Host must be localhost (tenant = domain).
 * Logged-in user: Phạm Thu Hà (Trưởng phòng HCNS, quản trị công ty demo).
 */
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const WEB = process.env.HR_WEB || 'http://localhost:5173';
const USER = process.env.HR_USER || 'ha.pham';
const PASS = process.env.HR_PASS || 'Demo@2026hr';
const ROOT = path.join(__dirname, '..');
const SHOTS_TS = fs.readFileSync(path.join(ROOT, 'src', 'content', 'shots.ts'), 'utf8');
const FILES = Object.fromEntries([...SHOTS_TS.matchAll(/^\s*(\w+):\s*'([^']+)'/gm)].map((m) => [m[1], m[2]]));
const MANIFEST = path.join(ROOT, 'public', 'assets', 'hr-product', 'manifest-A2.json');

// demo ids (database prepared by /home/user/hronline2-demo-data/a2)
const JOB = 1;            // tin tuyển dụng có nhiều ứng viên ở mọi giai đoạn (pipeline)
const APP = 13;           // hồ sơ ứng viên đầy đủ (CV, đánh giá, lịch sử)
const COURSE = 14;        // khoá học có nhiều học viên + tiến độ
const CERT = 18;          // chứng nhận của Phạm Thu Hà
const SCORECARD = 955;    // phiếu KPI tháng 11/2026 – Lý Thành Nam (Trưởng nhóm KD miền Bắc)
const CMP_CAMPAIGN = 4;   // Đánh giá năng lực 2026 (đã công bố)
const FRAMEWORK = 9;      // Khung năng lực Khối Kinh doanh
const PROJECT = 9;        // Dự án "Tổ chức Year End Party 2026" (kanban)
const DASH_HR = 1;        // Dashboard "Báo cáo tổng quan về nhân sự"
const DASH_TALENT = 2;    // Dashboard "Nhân tài & Hiệu suất 2026"
const REPORT = 1;         // Báo cáo động "Ứng viên theo vị trí – giai đoạn"
const NC_APP = 4;         // biểu mẫu no-code "Đề nghị mua hàng" (tạo từ mẫu MUA_HANG – cert_nc.py)
const SIGN_REQ = 6;       // Tờ trình mua sắm máy tính (đã ký 2/3) – trang chi tiết đang lỗi máy chủ (xem báo cáo A2)

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function settle(p, extra = 800) {
  await p.waitForLoadState('networkidle').catch(() => {});
  for (let i = 0; i < 40; i++) {
    const busy = await p.locator('.animate-spin:visible, .animate-pulse:visible, [aria-busy="true"]:visible').count().catch(() => 0);
    if (!busy) break;
    await sleep(250);
  }
  await sleep(extra);
}
async function click(p, text, opt = {}) {
  const loc = typeof text === 'string' ? p.getByText(text, { exact: opt.exact ?? true }) : text;
  try { await loc.first().click({ timeout: 4000 }); await settle(p, opt.wait ?? 700); return true; } catch { console.warn('   ! cannot click', String(text)); return false; }
}
async function selectContaining(p, optionText) {
  const sel = p.locator('select:visible', { has: p.locator('option', { hasText: optionText }) }).first();
  try {
    const label = await sel.locator('option', { hasText: optionText }).first().textContent({ timeout: 3000 });
    await sel.selectOption({ label: label.trim() }, { timeout: 4000 }); await settle(p, 1200); return true;
  } catch { console.warn('   ! cannot select option', optionText); return false; }
}
async function hideToasts(p) {
  await p.addStyleTag({ content: '[data-sonner-toaster],.Toastify,[role="status"][aria-live]{display:none!important}' }).catch(() => {});
}
const prev = (n, label) => async (p) => { for (let i = 0; i < n; i++) await click(p, p.locator(`button[aria-label="${label}"], button[title="${label}"]`).or(p.getByText(label, { exact: true })), { wait: 500 }); await settle(p, 1200); };

const D = (route, module, title, desc, prep, status = 'live', opt = {}) => [route, module, title, desc, prep, status, opt];
const M = (route, module, title, desc, prep, extra) => [route, module, title, desc, prep, 'live', { mobile: true, extra }];

/* id: [route, module, title_vi, description_vi, prep?, featureStatus, opt] */
const S = {
  // ---------------------------------------------------------------- recruitment
  recruitmentOverview: D('/tuyen-dung', 'Tuyển dụng', 'Tổng quan tuyển dụng', 'Phễu tuyển dụng, số hồ sơ theo nguồn, vị trí đang tuyển, thời gian tuyển và tỷ lệ nhận offer.'),
  candidates: D('/tuyen-dung/ung-vien?tab=apps', 'Tuyển dụng', 'Hồ sơ ứng tuyển', 'Danh sách hồ sơ ứng tuyển theo vị trí, giai đoạn, nguồn, điểm phù hợp; lọc và thao tác hàng loạt.'),
  candidateProfile: D(`/tuyen-dung/ung-vien/ho-so/${APP}`, 'Tuyển dụng', 'Hồ sơ ứng viên', 'Hồ sơ ứng viên: CV, kinh nghiệm, kết quả phỏng vấn, đánh giá của hội đồng và lịch sử trao đổi.'),
  recruitmentPipeline: D(`/tuyen-dung/ung-vien?job=${JOB}`, 'Tuyển dụng', 'Pipeline tuyển dụng (kanban)', 'Kéo thả ứng viên qua các giai đoạn: mới tiếp nhận, sàng lọc, phỏng vấn, offer, nhận việc.'),
  recruitmentRequests: D('/tuyen-dung/de-xuat', 'Tuyển dụng', 'Đề xuất tuyển dụng', 'Phòng ban đề xuất nhu cầu tuyển, duyệt nhiều cấp theo định biên và ngân sách.'),
  interviews: D('/tuyen-dung/phong-van', 'Tuyển dụng', 'Lịch phỏng vấn', 'Lịch phỏng vấn theo hội đồng, phòng họp, hình thức online / trực tiếp; phiếu đánh giá sau phỏng vấn.'),
  offers: D('/tuyen-dung/offer', 'Tuyển dụng', 'Thư mời nhận việc (offer)', 'Offer theo mẫu, mức lương đề xuất, duyệt và trạng thái phản hồi của ứng viên.'),
  careersPage: D('/viec-lam', 'Tuyển dụng', 'Trang tuyển dụng công khai', 'Trang việc làm theo thương hiệu doanh nghiệp, ứng viên nộp CV trực tuyến.', null, 'live', { anon: true }),
  // ---------------------------------------------------------------- e-learning
  elearningHome: D('/dao-tao', 'Đào tạo', 'Trang chủ đào tạo', 'Khoá học được giao, tiến độ học, lộ trình và kỳ thi sắp tới của nhân viên.'),
  courses: D('/dao-tao/khoa-hoc', 'Đào tạo', 'Danh mục khoá học', 'Khoá học bắt buộc / tự chọn, số học viên, tỷ lệ hoàn thành và đánh giá.'),
  courseDetail: D(`/dao-tao/khoa-hoc/${COURSE}`, 'Đào tạo', 'Chi tiết khoá học', 'Nội dung bài học (video, tài liệu, bài kiểm tra), học viên và tiến độ từng người.'),
  questionBank: D('/dao-tao/ngan-hang', 'Đào tạo', 'Ngân hàng câu hỏi', 'Câu hỏi trắc nghiệm theo chủ đề, độ khó; dùng chung cho bài kiểm tra và kỳ thi.'),
  exams: D('/dao-tao/ky-thi', 'Đào tạo', 'Kỳ thi', 'Kỳ thi theo đợt, đề ngẫu nhiên từ ngân hàng câu hỏi, chấm tự động và kết quả.'),
  learningPath: D('/dao-tao/lo-trinh', 'Đào tạo', 'Lộ trình học tập', 'Lộ trình đào tạo theo chức danh / năng lực gồm nhiều khoá học nối tiếp.'),
  trainingReport: D('/dao-tao/bao-cao', 'Đào tạo', 'Báo cáo đào tạo', 'Tỷ lệ hoàn thành, giờ học, điểm thi theo phòng ban và khoá học.'),
  certificate: D(`/dao-tao/chung-nhan/${CERT}`, 'Đào tạo', 'Chứng nhận hoàn thành', 'Chứng nhận hoàn thành khoá học có mã xác minh, tải PDF.'),
  // ---------------------------------------------------------------- KPI / OKR / competency
  kpiOverview: D('/kpi', 'KPI', 'Tổng quan KPI', 'Tiến độ đánh giá KPI, phân bố xếp loại, điểm bình quân theo phòng ban trong kỳ.', async (p) => { await selectContaining(p, 'tháng 11/2026'); }),
  kpiResults: D('/kpi/ket-qua', 'KPI', 'Kết quả KPI', 'Kết quả KPI từng nhân viên: điểm, xếp loại, hệ số thưởng – lọc theo kỳ và phòng ban.', async (p) => { await selectContaining(p, 'tháng 11/2026'); }),
  kpiLibrary: D('/kpi/thu-vien', 'KPI', 'Thư viện KPI', 'Thư viện chỉ tiêu KPI theo chức danh / phòng ban: công thức, đơn vị, chiều tốt, nguồn dữ liệu.'),
  kpiScorecard: D(`/kpi/bo-kpi-nv/${SCORECARD}`, 'KPI', 'Phiếu KPI cá nhân', 'Phiếu KPI cá nhân: chỉ tiêu, trọng số, kết quả thực hiện, tự đánh giá, quản lý đánh giá và xếp loại.'),
  okrOverview: D('/okr', 'OKR', 'Tổng quan OKR', 'Mục tiêu công ty – phòng ban – cá nhân, tiến độ và mức độ rủi ro của Key Result.'),
  okrMap: D('/okr/ban-do', 'OKR', 'Bản đồ OKR', 'Cây liên kết mục tiêu từ công ty xuống phòng ban và cá nhân.'),
  okrCheckin: D('/okr/check-in', 'OKR', 'Check-in OKR', 'Cập nhật tiến độ Key Result định kỳ, mức tự tin và ghi chú vướng mắc.'),
  competencyCycle: D(`/nang-luc/dot-danh-gia/${CMP_CAMPAIGN}`, 'Năng lực', 'Đợt đánh giá năng lực 360°', 'Đợt đánh giá 360°: người đánh giá, tiến độ, kết quả và xếp loại năng lực.', async (p) => { await click(p, 'Kết quả', { exact: true, wait: 1200 }); }),
  competency360: D('/nang-luc/phan-tich-360', 'Năng lực', 'Phân tích 360°', 'So sánh tự đánh giá – quản lý – đồng nghiệp – cấp dưới, điểm mạnh và khoảng cách năng lực.'),
  competencyFramework: D(`/nang-luc/khung/${FRAMEWORK}`, 'Năng lực', 'Khung năng lực', 'Khung năng lực theo khối / chức danh: nhóm năng lực, cấp độ và mô tả hành vi.'),
  idp: D('/nang-luc/idp', 'Năng lực', 'Kế hoạch phát triển cá nhân (IDP)', 'IDP gắn với kết quả đánh giá: mục tiêu phát triển, hoạt động, khoá học và tiến độ.'),
  // ---------------------------------------------------------------- rewards
  recognition: D('/khen-thuong/ghi-nhan', 'Ghi nhận & Khen thưởng', 'Ghi nhận đồng nghiệp', 'Ghi nhận theo giá trị cốt lõi kèm điểm thưởng, hiển thị trên bảng tin nội bộ.', async (p) => { await click(p, 'Tất cả', { exact: true }); }),
  rewardStore: D('/khen-thuong/cua-hang', 'Ghi nhận & Khen thưởng', 'Cửa hàng đổi quà', 'Đổi điểm thưởng lấy quà hiện vật, voucher, ngày nghỉ hoặc trải nghiệm.'),
  // ---------------------------------------------------------------- work & collaboration
  tasks: D('/cong-viec/quan-ly', 'Công việc', 'Quản lý công việc', 'Danh sách công việc theo dự án, người phụ trách, hạn, tiến độ, ưu tiên; xem dạng danh sách, kanban, Gantt, lịch.'),
  taskKanban: D(`/cong-viec/du-an/${PROJECT}`, 'Công việc', 'Dự án – bảng kanban', 'Bảng kanban của dự án theo trạng thái, người phụ trách, hạn và việc con.', async (p) => { await click(p, 'Kanban', { exact: false, wait: 1200 }); }),
  projects: D('/cong-viec/du-an', 'Công việc', 'Danh mục dự án', 'Dự án theo phòng ban: tiến độ, số việc, việc quá hạn, rủi ro, thành viên.'),
  workload: D('/cong-viec/workload', 'Công việc', 'Phân bổ nguồn lực', 'Khối lượng việc theo người và ngày so với năng lực, cảnh báo quá tải.', async (p) => { await selectContaining(p, 'Tổ chức Year End Party'); }),
  weeklyReport: D('/cong-viec/bao-cao-tuan?tab=team', 'Công việc', 'Báo cáo công việc tuần', 'Quản lý xem báo cáo tuần của nhân viên, nhận xét và chấm điểm.', prev(1, 'Tuần trước')),
  dailyReport: D('/cong-viec/bao-cao-ngay?tab=team', 'Công việc', 'Báo cáo công việc ngày', 'Báo cáo ngày: việc đã làm, kế hoạch ngày mai, vướng mắc; quản lý nhận xét.', prev(3, 'Ngày trước')),
  chat: D('/chat', 'Cộng tác', 'Trò chuyện nội bộ', 'Chat 1-1 và nhóm theo phòng ban / dự án, gửi tệp, nhắc tên, tìm kiếm.', async (p) => { await click(p, 'Ban tổ chức Year End Party 2026', { exact: true, wait: 1500 }); }),
  socialFeed: D('/mang-noi-bo', 'Mạng nội bộ', 'Bảng tin nội bộ', 'Bảng tin công ty: bài viết, ghi nhận, thông báo, sinh nhật, nhân viên mới.'),
  announcements: D('/mang-noi-bo/thong-bao', 'Mạng nội bộ', 'Thông báo công ty', 'Soạn và phát hành thông báo theo đối tượng, yêu cầu xác nhận đã đọc, theo dõi tỷ lệ đọc.'),
  events: D('/mang-noi-bo/su-kien', 'Mạng nội bộ', 'Sự kiện nội bộ', 'Sự kiện công ty: đăng ký tham gia, giới hạn chỗ, nhắc lịch, phản hồi sau sự kiện.'),
  calendar: D('/lich-bieu', 'Lịch biểu', 'Lịch họp & lịch làm việc', 'Lịch tuần / tháng gồm cuộc họp, phỏng vấn, đào tạo, sự kiện; kiểm tra trùng lịch phòng và người.'),  // tuần hiện tại (dữ liệu cal.py phủ 14–27/12)
  meetingRooms: D('/lich-bieu/phong-hop', 'Lịch biểu', 'Phòng họp', 'Danh mục phòng họp theo địa điểm, sức chứa, thiết bị và người quản lý.'),
  // ---------------------------------------------------------------- documents, e-sign, assets
  documents: D('/tai-lieu/kho', 'Tài liệu', 'Kho tài liệu', 'Kho tài liệu theo thư mục, phân quyền, phiên bản, độ mật, nhãn và tìm kiếm toàn văn.', async (p) => { await click(p, 'Tài liệu công ty', { exact: true, wait: 1200 }); await click(p, 'Quy trình – quy định', { exact: true, wait: 1200 }); }),
  officialLetters: D('/van-ban/den', 'Văn bản', 'Văn bản đến', 'Tiếp nhận, vào sổ, trình lãnh đạo, phân công xử lý và theo dõi hạn văn bản đến.', async (p) => { await click(p, 'Tất cả', { exact: true }) || await click(p, 'TẤT CẢ', { exact: true }); }),
  signRequests: D('/ky-so/yeu-cau', 'Ký số', 'Yêu cầu ký', 'Yêu cầu ký điện tử / ký số theo luồng nhiều bước: ai đã ký, đang chờ ai, từ chối kèm lý do.'),
  signDocument: D('/ky-so/yeu-cau/7', 'Ký số', 'Chi tiết yêu cầu ký', 'Tài liệu PDF với vị trí ký, luồng ký nhiều bước và nhật ký bằng chứng.'),
  signDashboard: D('/ky-so', 'Ký số', 'Tổng quan ký số', 'Tài liệu chờ tôi ký, đang chờ người khác, hoàn tất, từ chối – theo trạng thái và 30 ngày gần nhất.', null, 'live', { extra: 'document/hronline-sign-dashboard' }),
  assetsOverview: D('/tai-san', 'Tài sản', 'Tổng quan tài sản', 'Giá trị tài sản, khấu hao, phân bổ theo loại / phòng ban, tài sản sắp bảo trì.'),
  fixedAssets: D('/tai-san/tscd', 'Tài sản', 'Tài sản cố định', 'Danh sách tài sản cố định: mã, nhóm, nguyên giá, giá trị còn lại, người sử dụng, vị trí.'),
  assetAllocation: D('/tai-san/cap-phat', 'Tài sản', 'Cấp phát tài sản', 'Đề nghị cấp phát và biên bản bàn giao tài sản có xác nhận của người nhận.', async (p) => { await click(p, 'Biên bản bàn giao', { exact: false, wait: 1000 }); }),
  assetCount: D('/tai-san/kiem-ke', 'Tài sản', 'Kiểm kê tài sản', 'Đợt kiểm kê theo địa điểm: quét mã, đối chiếu sổ sách, chênh lệch thừa / thiếu.', async (p) => { await click(p, 'BBKK-202612-0001', { exact: false, wait: 1500 }); }),
  // ---------------------------------------------------------------- reports, BI, no-code, automation
  reportCenter: D('/bao-cao/trung-tam', 'Báo cáo', 'Trung tâm báo cáo', 'Tất cả báo cáo phân tích theo phân hệ, chỉ hiện báo cáo người dùng có quyền.'),
  hrDashboard: D(`/bao-cao/dashboard/xem/${DASH_HR}`, 'Báo cáo', 'Dashboard tổng quan nhân sự', 'Dashboard động: tổng nhân sự, tuyển mới, nghỉ việc, cơ cấu phòng ban / giới tính, biến động 12 tháng.'),
  talentDashboard: D(`/bao-cao/dashboard/xem/${DASH_TALENT}`, 'Báo cáo', 'Dashboard nhân tài & hiệu suất', 'Phễu tuyển dụng, đào tạo, phân bố xếp loại KPI, tiến độ OKR theo phòng ban trên một dashboard tự thiết kế.', null, 'live', { extra: 'report/hronline-talent-dashboard' }),
  dynamicReport: D(`/bao-cao/xem/${REPORT}`, 'Báo cáo', 'Báo cáo động (pivot)', 'Báo cáo tự thiết kế không cần lập trình: ma trận vị trí × giai đoạn tuyển dụng, xuất Excel / PDF.'),
  kpiIndicators: D('/bao-cao/chi-so', 'Báo cáo', 'Cấu hình chỉ số báo cáo', 'Chỉ số HR (tỷ lệ nghỉ việc, đi trễ, hoàn thành đào tạo, điểm KPI…): công thức, chỉ tiêu, ngưỡng cảnh báo.'),
  nocodeBuilder: D(`/no-code/${NC_APP}`, 'No-code', 'Thiết kế biểu mẫu no-code', 'Kéo thả trường, quy tắc, quy trình duyệt để tạo chức năng mới không cần lập trình.'),
  automation: D('/tu-dong-hoa', 'Tự động hoá', 'Tổng quan tự động hoá', 'Quy tắc tự động: nhắc hạn, thông báo, tạo việc theo sự kiện; số lần chạy và kết quả.'),
  // ---------------------------------------------------------------- AI
  aiCenter: D('/ai', 'AI', 'Trung tâm AI', 'AI Gateway: kết nối, model, lượt gọi, token, chi phí, ngân sách và lỗi – khoá API của chính doanh nghiệp.'),
  aiAgents: D('/ai/agent', 'AI', 'AI Agent', '14 agent theo phân hệ (hồ sơ, hợp đồng, chấm công, tuyển dụng, đào tạo, OKR…): chế độ, người phụ trách, vấn đề phát hiện, đề xuất chờ duyệt.'),
  aiProposals: D('/ai/de-xuat', 'AI', 'Đề xuất AI chờ người duyệt', 'Agent chỉ đề xuất; người có quyền duyệt hoặc từ chối từng đề xuất – không có hành động nào tự chạy.'),
  aiProposalsDone: D('/ai/de-xuat', 'AI', 'Đề xuất AI đã xử lý', 'Lịch sử đề xuất đã duyệt / từ chối: ai duyệt, lúc nào, ghi chú và kết quả thực hiện.', async (p) => { await click(p, 'Đã xử lý', { exact: false, wait: 1200 }); }, 'live', { extra: 'ai-agent/hronline-ai-proposals-history' }),
  aiFindings: D('/ai/agent', 'AI', 'Vấn đề AI phát hiện', 'Vấn đề agent phát hiện theo mức độ: hợp đồng sắp hết hạn, khoá học quá hạn, KR chậm tiến độ…', async (p) => { await click(p, 'Vấn đề phát hiện', { exact: false, wait: 1200 }); await p.locator('tbody tr').nth(3).waitFor({ timeout: 20000 }).catch(() => console.log('   ! findings chưa có dòng')); await settle(p); }, 'live', { extra: 'ai-agent/hronline-ai-findings' }),
  aiGateway: D('/ai/model', 'AI', 'AI Gateway – model & định tuyến', 'Model của doanh nghiệp, giá theo token, model mặc định / dự phòng và định tuyến theo tính năng.'),
  aiTaskAssistant: D('/cong-viec/tro-ly-ai', 'AI', 'Trợ lý công việc AI', 'Kế hoạch hôm nay, thứ tự ưu tiên, phân tích tiến độ dự án – AI chỉ gợi ý, người dùng quyết định.'),
  // ---------------------------------------------------------------- mobile (390x844)
  mobileRecruitmentPipeline: M(`/tuyen-dung/ung-vien?job=${JOB}`, 'Ứng dụng di động', 'Pipeline tuyển dụng trên điện thoại', 'Theo dõi ứng viên theo giai đoạn và chuyển bước ngay trên điện thoại.', null, 'mobile/hronline-mobile-recruitment-pipeline'),
  mobileCandidate: M(`/tuyen-dung/ung-vien/ho-so/${APP}`, 'Ứng dụng di động', 'Hồ sơ ứng viên trên điện thoại', 'Xem CV, đánh giá phỏng vấn và lịch sử của ứng viên trên điện thoại.', null, 'mobile/hronline-mobile-candidate'),
  mobileElearning: M('/dao-tao', 'Ứng dụng di động', 'Học trực tuyến trên điện thoại', 'Khoá học được giao, tiến độ và bài học tiếp theo trên điện thoại.', null, 'mobile/hronline-mobile-elearning'),
  mobileCourse: M(`/dao-tao/khoa-hoc/${COURSE}`, 'Ứng dụng di động', 'Khoá học trên điện thoại', 'Nội dung khoá học, bài học và tiến độ trên điện thoại.', null, 'mobile/hronline-mobile-course'),
  mobileKpiScorecard: M(`/kpi/bo-kpi-nv/${SCORECARD}`, 'Ứng dụng di động', 'Phiếu KPI trên điện thoại', 'Xem chỉ tiêu, kết quả và tự đánh giá KPI trên điện thoại.', null, 'mobile/hronline-mobile-kpi-scorecard'),
  mobileOkr: M('/okr', 'Ứng dụng di động', 'OKR trên điện thoại', 'Mục tiêu và tiến độ Key Result trên điện thoại.', null, 'mobile/hronline-mobile-okr'),
  mobileTasks: M('/cong-viec/quan-ly', 'Ứng dụng di động', 'Công việc trên điện thoại', 'Danh sách việc, hạn, tiến độ và cập nhật trạng thái trên điện thoại.', null, 'mobile/hronline-mobile-tasks'),
  mobileAiAssistant: M('/cong-viec/tro-ly-ai', 'Ứng dụng di động', 'Trợ lý công việc AI trên điện thoại', 'Kế hoạch hôm nay và thứ tự ưu tiên do trợ lý gợi ý trên điện thoại.', null, 'mobile/hronline-mobile-ai-assistant'),
  mobileAiProposals: M('/ai/de-xuat', 'Ứng dụng di động', 'Duyệt đề xuất AI trên điện thoại', 'Người phụ trách duyệt / từ chối đề xuất của AI agent ngay trên điện thoại.', null, 'mobile/hronline-mobile-ai-proposals'),
  mobileSignRequests: M('/ky-so/yeu-cau', 'Ứng dụng di động', 'Yêu cầu ký trên điện thoại', 'Theo dõi tài liệu chờ ký, đã ký, bị từ chối trên điện thoại.', null, 'mobile/hronline-mobile-sign-requests'),
  mobileChat: M('/chat', 'Ứng dụng di động', 'Trò chuyện trên điện thoại', 'Chat nhóm dự án và phòng ban trên điện thoại.', async (p) => { await click(p, 'Ban tổ chức Year End Party 2026', { exact: true, wait: 1500 }); }, 'mobile/hronline-mobile-chat'),
  mobileFeed: M('/mang-noi-bo', 'Ứng dụng di động', 'Bảng tin nội bộ trên điện thoại', 'Bảng tin, ghi nhận và thông báo công ty trên điện thoại.', null, 'mobile/hronline-mobile-social-feed'),
  mobileDashboard: M(`/bao-cao/dashboard/xem/${DASH_HR}`, 'Ứng dụng di động', 'Dashboard nhân sự trên điện thoại', 'Biểu đồ và chỉ số nhân sự xem trên điện thoại.', null, 'mobile/hronline-mobile-hr-dashboard'),
};

function convert(png, webp, w, h, w2, h2) {
  const py = `
import sys
from PIL import Image
src, out, w, h = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
im = Image.open(src).convert('RGB')
im.resize((w, h), Image.LANCZOS).save(out, 'WEBP', quality=82, method=6)
if len(sys.argv) > 5:
    im.resize((int(sys.argv[6]), int(sys.argv[7])), Image.LANCZOS).save(sys.argv[5], 'WEBP', quality=82, method=6)
`;
  const args = ['-c', py, png, webp, String(w), String(h)];
  if (w2) args.push(webp.replace(/\.webp$/, '-800.webp'), String(w2), String(h2));
  execFileSync('python3', args);
}

async function login(ctx) {
  const p = await ctx.newPage();
  for (let attempt = 0; attempt < 12; attempt++) {   // the login endpoint is rate-limited: wait and retry
    await p.goto(WEB + '/dang-nhap'); await settle(p, 300);
    await p.fill('#tenDangNhap, input[autocomplete="username"], input[name="userName"]', USER);
    await p.fill('input[type="password"]', PASS);
    await p.keyboard.press('Enter');
    try { await p.waitForURL((u) => !u.pathname.includes('dang-nhap'), { timeout: 15000 }); await settle(p, 1000); return p; } catch { /* retry */ }
    console.warn('   login retry', attempt + 1); await sleep(15000);
  }
  throw new Error('login failed for ' + USER);
}

(async () => {
  const args = process.argv.slice(2);
  const only = args.includes('--mobile') ? 'mobile' : args.includes('--desktop') ? 'desktop' : null;
  const want = args.filter((a) => !a.startsWith('--'));
  const ids = Object.keys(S).filter((id) => (!want.length || want.includes(id)) && (!only || (only === 'mobile') === !!S[id][6].mobile));
  const unknown = want.filter((id) => !S[id]); if (unknown.length) console.warn('unknown ids', unknown);
  const browser = await chromium.launch();
  const mk = (mobile) => browser.newContext({
    viewport: mobile ? { width: 390, height: 844 } : { width: 1600, height: 1000 }, deviceScaleFactor: 2, locale: 'vi-VN', timezoneId: 'Asia/Ho_Chi_Minh',
    isMobile: mobile, hasTouch: mobile,
  });
  const ctxs = {};
  const page = async (kind) => {
    if (!ctxs[kind]) {
      const ctx = await mk(kind === 'mobile');
      // HrOnline 2.0 presentation mode (?demo=1): no seasonal effects, 99+ badges; light mode for consistent shots.
      await ctx.addInitScript(() => { try { sessionStorage.setItem('hr.demo', '1'); localStorage.setItem('hr.mode', 'light'); } catch {} });
      ctxs[kind] = kind === 'anon' ? await ctx.newPage() : await login(ctx);
    }
    return ctxs[kind];
  };
  const manifest = fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST, 'utf8')) : [];
  const now = new Date().toISOString();
  for (const id of ids) {
    const [route, module, title, desc, prep, status = 'live', opt = {}] = S[id];
    const file = FILES[id] || opt.extra; if (!file) { console.warn('no file in shots.ts for', id); continue; }
    const kind = opt.anon ? 'anon' : opt.mobile ? 'mobile' : 'desktop';
    const p = await page(kind);
    console.log('>', id, route);
    try {
      await p.goto(WEB + route); await settle(p, 1800);
      await hideToasts(p);
      if (prep) await prep(p);
      await p.mouse.move(opt.mobile ? 385 : 5, opt.mobile ? 840 : 995).catch(() => {});
      await settle(p, 600);
    } catch (e) { console.warn('   ! navigation problem', String(e).slice(0, 200)); }
    const [folder, base] = file.split('/');
    const pngDir = path.join(ROOT, 'public', 'assets', 'hr-product', folder);
    const webDir = path.join(ROOT, 'public', 'images', 'product', folder);
    fs.mkdirSync(pngDir, { recursive: true }); fs.mkdirSync(webDir, { recursive: true });
    const png = path.join(pngDir, base.replace(/^hronline-/, '') + '.png');
    await p.screenshot({ path: png });
    const webp = path.join(webDir, base + '.webp');
    if (opt.mobile) convert(png, webp, 780, 1688); else convert(png, webp, 1600, 1000, 800, 500);
    const entry = { id, file: `images/product/${file}.webp`, module, title_vi: title, description_vi: desc, appRoute: route, capturedAt: now, featureStatus: status,
      ...(opt.mobile ? { device: 'mobile 390x844' } : {}), ...(FILES[id] ? {} : { inShotsTs: false }) };
    const i = manifest.findIndex((m) => m.id === id); if (i >= 0) manifest[i] = entry; else manifest.push(entry);
  }
  const order = Object.keys(S);
  manifest.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
  fs.mkdirSync(path.dirname(MANIFEST), { recursive: true });
  fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');
  await browser.close();
  console.log('done', ids.length);
})().catch((e) => { console.error(e); process.exit(1); });
