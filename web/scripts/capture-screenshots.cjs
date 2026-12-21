/*
 * A1 – real screenshots of HrOnline 2.0 (people & money modules) for the website.
 * Nothing is mocked: every image is the running HrOnline 2.0 app (branch claude/hronline-unified) filled with FICTIONAL demo data
 * (scripts in /home/user/hronline2-demo-data, see its README). Re-runnable: same data + same ids => same pictures.
 *
 *   HR_WEB=http://localhost:5173 HR_USER=ha.pham HR_PASS=Demo@2026hr node scripts/capture-screenshots.cjs [shotId ...]
 *
 * Output per shot (ids + file names from src/content/shots.ts):
 *   desktop 1600x1000 @2x: public/assets/hr-product/<folder>/<name>.png (3200x2000 master)
 *                          public/images/product/<folder>/hronline-<name>.webp (1600x1000) + -800.webp (800x500)
 *   mobile  390x844  @2x:  png master + .webp 780x1688 (no -800)
 * WebP conversion uses python3 + Pillow (quality 82). Manifest: public/assets/hr-product/manifest-A1.json (merged per run).
 * Host must be localhost (tenant is resolved by domain). Logged-in user: Phạm Thu Hà (TP HCNS, tenant admin of the demo company).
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
const MANIFEST = path.join(ROOT, 'public', 'assets', 'hr-product', 'manifest-A1.json');

// demo ids (database prepared by /home/user/hronline2-demo-data)
const EMP = 9;          // NV0012 Đỗ Thị Hồng Nhung – Kế toán trưởng (contracts, dependents, rewards, insurance, tax)
const EMP360 = 4;       // NV0018 Hoàng Đức Thắng – Giám đốc Kinh doanh
const SALARY_ADJ = 1;   // DCL2026-0001 điều chỉnh lương khối văn phòng 3%
const CAREER = 3;       // Lộ trình Công nghệ thông tin (rẽ nhánh BA / quản trị hệ thống)
const WF = 2;           // quy trình duyệt Nghỉ phép (điều kiện > 3 ngày / không lương)
const RUN = 2;          // BL-202611-0001 bảng lương tháng 11/2026 (đã chốt, đã phát hành)
const TAX_RETURN = 2;   // 05/KK-TNCN quý 2/2026 – đã chấp nhận
const GEO = { latitude: 21.0307, longitude: 105.7826, accuracy: 12 }; // Trụ sở Hà Nội (demo)

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function settle(p, extra = 800) {
  await p.waitForLoadState('networkidle').catch(() => {});
  for (let i = 0; i < 40; i++) {
    const busy = await p.locator('.animate-spin:visible, [aria-busy="true"]:visible').count().catch(() => 0);
    if (!busy) break;
    await sleep(250);
  }
  await sleep(extra);
}
async function click(p, text, opt = {}) {
  const loc = typeof text === 'string' ? p.getByText(text, { exact: opt.exact ?? true }) : text;
  try { await loc.first().click({ timeout: 4000 }); await settle(p, opt.wait ?? 600); return true; } catch { console.warn('   ! cannot click', String(text)); return false; }
}
async function selectByLabel(p, label, value) {
  try { await p.locator(`select[aria-label="${label}"]`).first().selectOption(String(value), { timeout: 4000 }); await settle(p); return true; }
  catch { console.warn('   ! cannot select', label, value); return false; }
}
// HrOnline 2.0 (Apple UI): period pickers are <input type="month"> instead of <select>.
async function setMonth(p, mm = '11/2026') {
  try { const t = p.locator('main input[aria-label*="tháng/năm"]:visible').first(); await t.click({ timeout: 4000 }); await t.fill(mm); await t.press('Enter'); await settle(p, 2000); return true; }
  catch { console.warn('   ! cannot set month', mm); return false; }
}
async function selectContaining(p, optionText, value) {
  const sel = p.locator('select', { has: p.locator('option', { hasText: optionText }) }).first();
  try { await sel.selectOption(value ?? { label: optionText }, { timeout: 4000 }); await settle(p); return true; } catch { console.warn('   ! cannot select option', optionText); return false; }
}

/* id: [route, module, title_vi, description_vi, prep?, featureStatus?] */
const S = {
  // ---------------------------------------------------------------- dashboard / system
  appLauncher: ['/nhan-su/ho-so', 'Tổng quan', 'Bảng chọn phân hệ', 'Bảng ô chọn phân hệ: Nhân sự, Chấm công, Lương, Bảo hiểm, Thuế, Tuyển dụng, Đào tạo… theo quyền của người dùng.',
    async (p) => { await p.locator('button[aria-label="Chọn phân hệ"]:visible').first().click(); await settle(p, 1000); }],
  roles: ['/he-thong/phan-quyen/5', 'Hệ thống', 'Vai trò & ma trận phân quyền', 'Ma trận quyền theo chức năng (xem, thêm, sửa, xoá, duyệt, xuất) và phạm vi dữ liệu cho từng vai trò.'],
  users: ['/he-thong/nguoi-dung', 'Hệ thống', 'Quản lý người dùng', 'Danh sách tài khoản gắn hồ sơ nhân viên, vai trò, trạng thái và lần đăng nhập gần nhất.'],
  securitySettings: ['/he-thong/bao-mat', 'Hệ thống', 'Thiết lập bảo mật', 'Chính sách mật khẩu, xác thực hai lớp (OTP), phiên đăng nhập, khoá theo IP và xác thực lại cho thao tác nhạy cảm.'],
  auditLog: ['/he-thong/nhat-ky-xem-du-lieu', 'Hệ thống', 'Nhật ký xem dữ liệu nhạy cảm', 'Ghi lại ai đã xem lương, CCCD, tài khoản ngân hàng… của nhân viên nào, lúc nào.'],
  login: ['/dang-nhap', 'Hệ thống', 'Đăng nhập', 'Màn hình đăng nhập HrOnline 2.0 theo tên miền riêng của doanh nghiệp.', null, 'live', { anon: true }],
  // ---------------------------------------------------------------- core HR
  employees: ['/nhan-su/ho-so', 'Nhân sự', 'Danh sách hồ sơ nhân viên', 'Hồ sơ nhân viên theo phòng ban, chức danh, trạng thái làm việc; lọc, tìm kiếm, xuất Excel.'],
  employeeProfile: [`/nhan-su/ho-so/${EMP}`, 'Nhân sự', 'Hồ sơ nhân viên', 'Hồ sơ đầy đủ: thông tin cá nhân, công việc, hợp đồng, lương, người phụ thuộc, khen thưởng.',
    async (p) => { await click(p, 'Hồ sơ cá nhân', { exact: true }); }],
  employeeForm: [`/nhan-su/ho-so/${EMP}/sua`, 'Nhân sự', 'Cập nhật hồ sơ nhân viên', 'Biểu mẫu hồ sơ nhân viên có kiểm tra dữ liệu, trường tuỳ chỉnh và lịch sử thay đổi.'],
  contracts: ['/nhan-su/hop-dong', 'Nhân sự', 'Hợp đồng lao động', 'Theo dõi hợp đồng thử việc, xác định thời hạn, không xác định thời hạn, phụ lục và hợp đồng sắp hết hạn.'],
  salaryAdjust: [`/nhan-su/dieu-chinh-luong/${SALARY_ADJ}`, 'Nhân sự', 'Phiếu điều chỉnh lương', 'Điều chỉnh lương hàng loạt theo tỷ lệ / số tiền, có hiệu lực theo ngày và tự lập phụ lục hợp đồng.'],
  decisions: ['/nhan-su/dieu-chuyen', 'Nhân sự', 'Quyết định điều chuyển, bổ nhiệm', 'Quyết định điều chuyển, bổ nhiệm, biệt phái có duyệt và tự cập nhật quá trình công tác.'],
  onboarding: ['/nhan-su/hoi-nhap', 'Nhân sự', 'Hội nhập nhân viên mới', 'Danh sách việc cần làm cho người mới (giấy tờ, tài khoản, đào tạo) và tiến độ từng người.'],
  offboarding: ['/nhan-su/thoi-viec', 'Nhân sự', 'Quyết định thôi việc', 'Quyết định thôi việc, bàn giao công việc / tài sản và ngày nghỉ việc chính thức.'],
  orgChart: ['/nhan-su/so-do-to-chuc', 'Tổ chức', 'Sơ đồ tổ chức', 'Sơ đồ tổ chức trực quan theo đơn vị, người quản lý và định biên.',
    async (p) => { for (let i = 0; i < 5; i++) await click(p, p.locator('button[title="Phóng to"]'), { wait: 300 }); }],
  departments: ['/nhan-su/phong-ban', 'Tổ chức', 'Cơ cấu phòng ban', 'Cây đơn vị: công ty, khối, phòng, nhà máy, xưởng, tổ – với số nhân viên và người quản lý.',
    async (p) => { await click(p, 'Nhà máy Bắc Ninh', { exact: true }); }],
  careerPath: [`/nhan-su/lo-trinh-su-nghiep/${CAREER}`, 'Tổ chức', 'Lộ trình sự nghiệp', 'Lộ trình thăng tiến theo chức danh, thời gian tối thiểu và điều kiện cho từng bậc.'],
  // ---------------------------------------------------------------- attendance
  roster: ['/cham-cong/xep-lich', 'Chấm công', 'Xếp lịch ca làm việc', 'Xếp ca theo tuần / tháng cho văn phòng và nhà máy 3 ca, ca gãy, ca đêm.'],
  shiftSetup: ['/cham-cong/quan-ly-ca', 'Chấm công', 'Thiết lập ca làm việc', 'Định nghĩa ca: giờ vào / ra, nghỉ giữa ca, ca qua đêm, cách tính công và đi trễ / về sớm.'],
  timesheet: ['/cham-cong/bang-cong', 'Chấm công', 'Bảng công tháng', 'Bảng công tổng hợp từ máy chấm công, GPS, QR và đơn từ: công, phép, tăng ca, đi trễ.',
    async (p) => { await selectByLabel(p, 'Tháng', 11); await settle(p, 1500); }],
  gpsAttendance: ['/cham-cong/gps', 'Chấm công', 'Chấm công GPS', 'Chấm công theo vị trí GPS trong bán kính văn phòng / nhà máy, kèm ảnh và thiết bị.'],
  timeClocks: ['/cham-cong/may-cham-cong', 'Chấm công', 'Máy chấm công', 'Kết nối máy chấm công vân tay / khuôn mặt (đẩy dữ liệu trực tuyến hoặc nhập file), theo dõi trạng thái.'],
  attendanceAudit: ['/cham-cong/kiem-toan', 'Chấm công', 'Nhật ký kiểm toán bảng công', 'Ghi lại chấm công tay, khoá / mở khoá công và sửa dữ liệu công – ai sửa, lúc nào, lý do.'],
  holidays: ['/cham-cong/nghi-le', 'Chấm công', 'Ngày nghỉ lễ', 'Lịch nghỉ lễ, Tết theo năm và ngày nghỉ riêng của công ty.'],
  annualLeave: ['/cham-cong/phep-nam', 'Chấm công', 'Quỹ phép năm', 'Phép năm theo quy định, thâm niên, phép tồn, đã nghỉ và còn lại của từng nhân viên.'],
  mealRegistration: ['/cham-cong/phieu-an', 'Chấm công', 'Đăng ký suất ăn', 'Đăng ký suất ăn trưa / tối tăng ca theo ngày cho từng bộ phận, tổng hợp cho bếp.'],
  // ---------------------------------------------------------------- requests & workflow
  leaveRequests: ['/don-tu/nghi-phep', 'Đơn từ', 'Đơn nghỉ phép', 'Đơn nghỉ phép theo loại nghỉ, trạng thái duyệt và người duyệt hiện tại.', async (p) => { await click(p, 'Tất cả', { exact: true }); }],
  overtimeRequests: ['/don-tu/tang-ca', 'Đơn từ', 'Đơn đăng ký tăng ca', 'Đăng ký tăng ca theo giờ, loại tăng ca (ngày thường, nghỉ, lễ) và duyệt nhiều cấp.', async (p) => { await click(p, 'Tất cả', { exact: true }); }],
  attendanceCorrection: ['/don-tu/bo-sung-cong', 'Đơn từ', 'Đơn bổ sung / điều chỉnh công', 'Nhân viên xin bổ sung giờ vào / ra khi quên chấm công; quản lý duyệt, bảng công tự cập nhật.', async (p) => { await click(p, 'Tất cả', { exact: true }); }],
  businessTrip: ['/don-tu/cong-tac', 'Đơn từ', 'Đơn công tác', 'Đề nghị công tác với lịch trình, chi phí dự kiến; duyệt theo điều kiện chi phí.', async (p) => { await click(p, 'Tất cả', { exact: true }); }],
  approvalInbox: ['/viec-can-duyet', 'Quy trình duyệt', 'Việc cần duyệt', 'Hộp duyệt tập trung: đơn nghỉ, tăng ca, công tác, bổ sung công, thôi việc, chốt bảng lương – duyệt / từ chối / trả lại, duyệt hàng loạt.'],
  approvalDetail: ['/viec-can-duyet', 'Quy trình duyệt', 'Tiến trình duyệt một phiếu', 'Chi tiết phiếu và tiến trình duyệt nhiều cấp: người gửi, quản lý đã duyệt kèm ý kiến, bước đang chờ và hạn xử lý; duyệt / từ chối / trả lại / thu hồi.',
    async (p) => { await click(p, 'Nghỉ phép pnp261200306 – Nguyễn Thị Phương – Phép năm', { exact: true, wait: 1200 }); }, 'live', { extra: 'workflow/hronline-approval-detail' }],
  workflowList: ['/he-thong/quy-trinh-duyet', 'Quy trình duyệt', 'Danh sách quy trình duyệt', 'Quy trình duyệt tự động cho từng loại đơn / chứng từ, trạng thái áp dụng.'],
  workflowDesigner: [`/he-thong/quy-trinh-duyet/${WF}`, 'Quy trình duyệt', 'Thiết kế quy trình duyệt', 'Thiết kế quy trình kéo thả: bước duyệt, điều kiện rẽ nhánh, thông báo, hạn xử lý.',
    async (p) => { await click(p, p.locator('button[title="Vừa màn hình"]'), { wait: 1000 }); }],
  // ---------------------------------------------------------------- payroll
  payrollOverview: ['/luong', 'Tiền lương', 'Tổng quan tiền lương', 'Quỹ lương theo tháng, cơ cấu thu nhập, bảo hiểm, thuế và trạng thái các bảng lương.',
    async (p) => { if (!(await selectContaining(p, 'Tháng 11', { label: 'Tháng 11' }))) await setMonth(p); }],
  payrollList: ['/luong/bang-luong', 'Tiền lương', 'Danh sách bảng lương', 'Bảng lương theo kỳ: tính, kiểm tra, chốt, phát hành phiếu lương, đánh dấu đã chi.'],
  payrollSheet: [`/luong/bang-luong/${RUN}`, 'Tiền lương', 'Bảng lương chi tiết', 'Bảng lương tháng với công, tăng ca, phụ cấp, thưởng, BHXH, thuế TNCN và thực lĩnh từng người.'],
  payrollConfig: ['/cau-hinh/luong', 'Tiền lương', 'Cấu hình công thức lương', 'Mẫu bảng lương và công thức kiểu Excel cho từng cột, có kiểm tra và phiên bản.',
    async (p) => { await click(p, 'Sửa', { exact: true, wait: 1500 }); }],
  allowances: ['/luong/phu-cap', 'Tiền lương', 'Phụ cấp cố định', 'Phụ cấp ăn trưa, trách nhiệm, điện thoại, xăng xe… theo người hoặc theo chức danh, có thời hạn.'],
  payrollItems: ['/luong/khoan-phat-sinh', 'Tiền lương', 'Khoản phát sinh', 'Thưởng, tạm ứng, khoản cộng / trừ khác trong tháng – nhập tay hoặc Excel, đưa vào bảng lương.'],
  piecework: ['/luong/san-pham', 'Tiền lương', 'Lương sản phẩm', 'Sản lượng theo công đoạn / sản phẩm của công nhân và đơn giá để tính lương khoán.'],
  payslip: ['/luong/cua-toi', 'Tiền lương', 'Phiếu lương cá nhân', 'Nhân viên xem phiếu lương, xác nhận hoặc phản hồi ngay trên hệ thống.',
    async (p) => { await click(p, 'Bảng lương tháng 11/2026', { exact: true, wait: 1500 }); }],
  payrollReport: ['/luong/bao-cao', 'Tiền lương', 'Báo cáo tiền lương', 'Báo cáo quỹ lương theo đơn vị, so sánh các kỳ, chi phí doanh nghiệp.',
    async (p) => { if (!(await selectContaining(p, 'Tháng 11', { label: 'Tháng 11' }))) await setMonth(p); }],
  payrollAudit: ['/luong/kiem-toan', 'Tiền lương', 'Nhật ký kiểm toán bảng lương', 'Mọi thao tác trên bảng lương: tính, sửa ô, chốt, phát hành, xác nhận – có lý do và người thực hiện.'],
  // ---------------------------------------------------------------- insurance
  insuranceOverview: ['/bao-hiem', 'Bảo hiểm', 'Tổng quan bảo hiểm', 'Số người tham gia, số phải đóng, hồ sơ kê khai đang xử lý và gợi ý báo tăng / giảm / điều chỉnh.',
    async (p) => { if (!(await selectContaining(p, 'Tháng 11', { label: 'Tháng 11' }))) await setMonth(p); }],
  insuranceRecords: ['/bao-hiem/ho-so', 'Bảo hiểm', 'Hồ sơ bảo hiểm', 'Hồ sơ BHXH, BHYT, BHTN của người lao động: mã số, mức đóng, quỹ tham gia, tình trạng sổ.'],
  insuranceDeclaration: ['/bao-hiem/ke-khai', 'Bảo hiểm', 'Kê khai bảo hiểm', 'Đợt kê khai báo tăng, báo giảm, điều chỉnh, chế độ: kiểm tra, xuất file nộp qua iVAN, ghi nhận kết quả.',
    async (p) => { await click(p, 'TẤT CẢ', { exact: true }) || await click(p, 'Tất cả', { exact: true }); }],
  insuranceBenefits: ['/bao-hiem/che-do', 'Bảo hiểm', 'Giải quyết chế độ BHXH', 'Hồ sơ ốm đau, thai sản, dưỡng sức, tai nạn lao động: từ đủ hồ sơ đến BHXH giải quyết và chi trả.'],
  // ---------------------------------------------------------------- PIT
  pitOverview: ['/thue', 'Thuế TNCN', 'Tổng quan thuế TNCN', 'Thu nhập chịu thuế, thuế đã khấu trừ theo tháng, tờ khai theo trạng thái và hạn nộp.'],
  dependants: ['/thue/nguoi-phu-thuoc', 'Thuế TNCN', 'Người phụ thuộc', 'Người phụ thuộc giảm trừ gia cảnh: điều kiện, thời gian giảm trừ, hồ sơ chứng minh, đăng ký MST.'],
  pitDeclaration: [`/thue/ke-khai/${TAX_RETURN}`, 'Thuế TNCN', 'Tờ khai 05/KK-TNCN', 'Tờ khai khấu trừ thuế TNCN theo quý lập tự động từ sổ khấu trừ, kiểm tra, xuất file và ghi nhận kết quả.'],
  pitFinalization: ['/thue/quyet-toan/1', 'Thuế TNCN', 'Quyết toán thuế TNCN năm', 'Quyết toán thay cho người lao động ủy quyền: tính thuế năm, số nộp thừa / thiếu, lập 05/QTT-TNCN.'],
  // ---------------------------------------------------------------- mobile (390x844)
  mobileHome: ['/', 'Ứng dụng di động', 'Trang chủ trên điện thoại', 'Trang chủ nhân viên: chấm công, đơn từ, phiếu lương, việc cần duyệt ngay trên điện thoại.', null, 'live', { mobile: true }],
  // Face photo: the browser camera is a simulated feed of an ILLUSTRATED stand-in (scripts/demo-data/stand-in-face.png) – never a real person.
  mobileCheckin: ['/cham-cong/gps', 'Ứng dụng di động', 'Chấm công GPS trên điện thoại', 'Chấm công bằng GPS: xác định vị trí so với văn phòng, chụp ảnh khuôn mặt và gửi trong một chạm.',
    async (p) => { await click(p, p.locator('button:has-text("Chụp ảnh"):visible').first(), { wait: 2500 }); await click(p, p.getByRole('button', { name: 'Chụp', exact: true }), { wait: 1500 }); }, 'live', { mobile: true, at: '2026-12-21T07:56:12+07:00' }],
  mobileFaceCheckin: ['/cham-cong/gps', 'Ứng dụng di động', 'Chụp ảnh khuôn mặt khi chấm công', 'Chấm công GPS kèm ảnh khuôn mặt chụp trực tiếp bằng camera trước – không chọn ảnh có sẵn.',
    async (p) => { await click(p, p.locator('button:has-text("Chụp ảnh"):visible').first(), { wait: 3000 }); }, 'live', { mobile: true, at: '2026-12-21T07:56:12+07:00' }],
  mobileLeave: ['/don-tu/nghi-phep', 'Ứng dụng di động', 'Đơn nghỉ phép trên điện thoại', 'Tạo và theo dõi đơn nghỉ phép, số ngày phép còn lại ngay trên điện thoại.', null, 'live', { mobile: true }],
  mobilePayslip: ['/luong/cua-toi', 'Ứng dụng di động', 'Phiếu lương trên điện thoại', 'Xem phiếu lương chi tiết và xác nhận trên điện thoại.',
    async (p) => { await click(p, 'Bảng lương tháng 11/2026', { exact: true, wait: 1500 }); }, 'live', { mobile: true }],
  mobileApprovals: ['/viec-can-duyet', 'Ứng dụng di động', 'Duyệt đơn trên điện thoại', 'Quản lý duyệt / từ chối đơn của nhân viên mọi lúc, mọi nơi.', null, 'live', { mobile: true }],
  mobileTimesheet: ['/bang-cong-cua-toi', 'Ứng dụng di động', 'Bảng công cá nhân trên điện thoại', 'Nhân viên xem công từng ngày, giờ vào / ra, đi trễ, phép, tăng ca trong tháng.', async (p) => { await click(p, p.locator(':text("Tháng trước"):visible'), { wait: 1200 }); }, 'live', { mobile: true, extra: 'mobile/hronline-mobile-timesheet' }],
  mobileOvertime: ['/don-tu/tang-ca', 'Ứng dụng di động', 'Đơn tăng ca trên điện thoại', 'Đăng ký và theo dõi đơn tăng ca, trạng thái duyệt từng cấp.', null, 'live', { mobile: true, extra: 'mobile/hronline-mobile-overtime' }],
  mobileApprovalDetail: ['/viec-can-duyet', 'Ứng dụng di động', 'Tiến trình duyệt trên điện thoại', 'Xem chi tiết phiếu, các bước đã duyệt kèm ý kiến và duyệt / từ chối ngay trên điện thoại.',
    async (p) => { const t = p.locator('button', { hasText: 'pnp261200306' }).first(); try { await t.waitFor({ timeout: 10000 }); await t.scrollIntoViewIfNeeded(); } catch {} await click(p, t, { wait: 1500 }); }, 'live', { mobile: true, extra: 'mobile/hronline-mobile-approval-detail' }],
  mobileProfile: ['/ca-nhan/ho-so', 'Ứng dụng di động', 'Hồ sơ cá nhân trên điện thoại', 'Nhân viên xem và đề nghị cập nhật hồ sơ, hợp đồng, người phụ thuộc trên điện thoại.', null, 'live', { mobile: true, extra: 'mobile/hronline-mobile-profile' }],
  mobileNotifications: ['/thong-bao-cua-toi', 'Ứng dụng di động', 'Thông báo trên điện thoại', 'Thông báo duyệt đơn, phiếu lương, nhắc việc, hợp đồng sắp hết hạn theo thời gian thực.', null, 'live', { mobile: true, extra: 'mobile/hronline-mobile-notifications' }],
  // ---------------------------------------------------------------- dashboard (last)
  home: ['/', 'Tổng quan', 'Trang chủ HrOnline 2.0', 'Trang chủ: việc cần làm, việc cần duyệt, thông báo, sinh nhật, lối tắt phân hệ.'],
  employee360: [`/nhan-su/ho-so/${EMP360}`, 'Nhân sự', 'Nhân viên 360°', 'Tổng quan 360° một nhân viên: công việc, hợp đồng, lương, chấm công, đánh giá, khen thưởng trên một màn hình.'],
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
    await p.fill('input[autocomplete="username"], input[name="userName"], input[type="text"]', USER);
    await p.fill('input[type="password"]', PASS);
    await p.keyboard.press('Enter');
    for (let i = 0; i < 30 && await p.locator('input[type="password"]').count(); i++) await sleep(500);
    if (!(await p.locator('input[type="password"]').count())) { await settle(p, 1000); return p; }
    console.warn('   login retry', attempt + 1); await sleep(15000);
  }
  throw new Error('login failed for ' + USER);
}

(async () => {
  const want = process.argv.slice(2);
  const ids = Object.keys(S).filter((id) => !want.length || want.includes(id));
  const unknown = want.filter((id) => !S[id]); if (unknown.length) console.warn('unknown ids', unknown);
  const browser = await chromium.launch();
  const mk = (mobile) => browser.newContext({
    viewport: mobile ? { width: 390, height: 844 } : { width: 1600, height: 1000 }, deviceScaleFactor: 2, locale: 'vi-VN', timezoneId: 'Asia/Ho_Chi_Minh',
    isMobile: mobile, hasTouch: mobile, geolocation: GEO, permissions: ['geolocation'],
  });
  const ctxs = {};
  const page = async (kind) => {
    if (!ctxs[kind]) {
      const ctx = await mk(kind === 'mobile');
      // HrOnline 2.0 presentation mode (?demo=1): no seasonal effects, 99+ badges; light mode for consistent shots.
      await ctx.addInitScript(() => { try { sessionStorage.setItem('hr.demo', '1'); localStorage.setItem('hr.mode', 'light'); } catch {} });
      // Simulated front camera: canvas stream of the illustrated stand-in face (no real personal data).
      await ctx.addInitScript((src) => {
        if (!navigator.mediaDevices) return;
        navigator.mediaDevices.getUserMedia = async () => {
          const img = new Image(); img.src = src; await img.decode();
          const cv = document.createElement('canvas'); cv.width = 480; cv.height = 640;
          const g = cv.getContext('2d');
          const draw = () => { g.drawImage(img, 0, 0, 480, 640); requestAnimationFrame(draw); }; draw();
          return cv.captureStream(15);
        };
      }, 'data:image/png;base64,' + fs.readFileSync(path.join(__dirname, 'demo-data', 'stand-in-face.png')).toString('base64'));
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
    if (opt.at) {   // presentation time for check-in shots (device clock + the API's serverTime field), e.g. 07:56 morning check-in
      await p.clock.setFixedTime(new Date(opt.at));
      await p.route('**/api/**', async (r) => {
        const res = await r.fetch(); const ct = res.headers()['content-type'] || '';
        if (!ct.includes('json')) return r.fulfill({ response: res });
        const body = (await res.text()).replace(/"serverTime":"[^"]*"/g, `"serverTime":"${new Date(opt.at).toISOString()}"`);
        return r.fulfill({ response: res, body });
      });
    }
    await p.goto(WEB + route); await settle(p, 1500);
    if (prep) await prep(p);
    await p.mouse.move(5, 995).catch(() => {});
    await settle(p, 500);
    if (opt.at) await p.unrouteAll({ behavior: 'ignoreErrors' }).catch(() => {});
    const [folder, base] = file.split('/');
    const pngDir = path.join(ROOT, 'public', 'assets', 'hr-product', folder);
    const webDir = path.join(ROOT, 'public', 'images', 'product', folder);
    fs.mkdirSync(pngDir, { recursive: true }); fs.mkdirSync(webDir, { recursive: true });
    const png = path.join(pngDir, base.replace(/^hronline-/, '') + '.png');
    await p.screenshot({ path: png });
    const webp = path.join(webDir, base + '.webp');
    if (opt.mobile) convert(png, webp, 780, 1688); else convert(png, webp, 1600, 1000, 800, 500);
    const entry = { id, file: `images/product/${file}.webp`, module, title_vi: title, description_vi: desc, appRoute: route, capturedAt: now, featureStatus: status, ...(FILES[id] ? {} : { inShotsTs: false }) };
    const i = manifest.findIndex((m) => m.id === id); if (i >= 0) manifest[i] = entry; else manifest.push(entry);
  }
  const order = Object.keys(S);
  manifest.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
  fs.mkdirSync(path.dirname(MANIFEST), { recursive: true });
  fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');
  await browser.close();
  console.log('done', ids.length);
})().catch((e) => { console.error(e); process.exit(1); });
