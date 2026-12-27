import type { AgentCode, IndustryKey, SolutionKey } from '../../i18n/routes';

/**
 * Industry page presentation data: the hero scene (one parametrised component, src/components/industry/IndustryScene.tsx),
 * the monthly flow across modules and the related AI agents. Language-neutral codes plus short [vi, en] labels.
 * Scenes are illustrations with SAMPLE data only (no real people, no market statistics). Check-in is GPS plus photo
 * (no face recognition); attendance machines are a SETUP item.
 */
export type T = readonly [vi: string, en: string];
export type Accent = 'brand' | 'teal' | 'amber' | 'violet' | 'rose' | 'emerald' | 'sky';
export type FloatIcon = 'alert' | 'check' | 'gps' | 'wallet' | 'clock' | 'shield' | 'chart' | 'doc' | 'users';
export type Tone = 'ok' | 'wait' | 'warn' | 'info';
export interface SceneFloat { icon: FloatIcon; t: T; s: T; badge?: T; tone?: Tone }

export type SceneSpec =
  /** Rows × 7 days of shift codes (factory shifts board, hospital rotation, guard posts…). */
  | { kind: 'board'; crumb: T; title: T; rows: [T, string][]; legend: [string, T][] }
  /** Production line / output against target (garment piece-rate, harvest quota). */
  | { kind: 'line'; crumb: T; title: T; unit: T; rows: { t: T; done: number; target: number; rate: string }[] }
  /** Multiple sites on a map with crews present vs planned (construction, stores, branches, guard posts). */
  | { kind: 'map'; crumb: T; title: T; sites: { t: T; x: number; y: number; on: number; plan: number }[] }
  /** A route with GPS + photo check-ins at each stop (drivers, delivery, field reps). */
  | { kind: 'route'; crumb: T; title: T; stops: { t: T; time: string; ok: boolean }[] }
  /** Hour timeline with part-time and split shifts (F&B, teaching slots). */
  | { kind: 'hours'; crumb: T; title: T; from: number; to: number; rows: { who: string; role: T; bars: [number, number][] }[] }
  /** Group / entity tree (FDI, multi-entity groups, SOE). */
  | { kind: 'tree'; crumb: T; title: T; root: T; nodes: { t: T; sub: T; n: string }[] }
  /** Targets and variable pay per person or team (sales commission, KPI, projects). */
  | { kind: 'kpi'; crumb: T; title: T; rows: { who: string; t: T; v: number; note: T }[] };

export interface IndustryView {
  accent: Accent;
  scene: SceneSpec;
  floats: [SceneFloat, SceneFloat];
  /** A typical month across modules; each step links to its solution page. */
  flow: { k: SolutionKey; t: T }[];
  agents: AgentCode[];
}

/** Module notes already marked SETUP on the module pages (content/{vi,en}/solutionDetail.ts). */
export const setupNotes: Partial<Record<SolutionKey, T>> = {
  attendance: ['Máy chấm công: kết nối tuỳ dòng máy', 'Attendance machines: depends on the device model'],
  recruitment: ['Đăng tin lên trang tuyển dụng: cần tài khoản với trang đó', 'Posting to job boards: needs an account with that board'],
  esign: ['Ký bằng chứng thư số: cần hợp đồng với nhà cung cấp', 'Signing with a digital certificate: needs a provider contract'],
};
/** Module notes that are available as standard and matter on industry pages. */
export const liveNotes: Partial<Record<SolutionKey, T>> = {
  attendance: ['Chấm công trên điện thoại bằng GPS và ảnh', 'Mobile check-in with GPS and a photo'],
  mobile: ['Đơn từ, phiếu lương, lịch ca trên điện thoại', 'Requests, payslips and rosters on the phone'],
};

const days: T[] = [['T2', 'Mon'], ['T3', 'Tue'], ['T4', 'Wed'], ['T5', 'Thu'], ['T6', 'Fri'], ['T7', 'Sat'], ['CN', 'Sun']];
export const weekDays = days;

const ins = (vi: string, en: string): { k: SolutionKey; t: T } => ({ k: 'insurance-tax', t: [vi, en] });
const step = (k: SolutionKey, vi: string, en: string) => ({ k, t: [vi, en] as T });

export const industryView: Record<IndustryKey, IndustryView> = {
  fdi: {
    accent: 'brand',
    scene: { kind: 'tree', crumb: ['Tổ chức', 'Organisation'], title: ['Pháp nhân và trung tâm chi phí', 'Entities and cost centres'], root: ['Công ty mẹ · báo cáo hợp nhất', 'Parent company · consolidated'],
      nodes: [
        { t: ['Nhà máy Bình Dương', 'Binh Duong plant'], sub: ['3 ca · sản xuất', '3 shifts · production'], n: '1.240' },
        { t: ['Văn phòng TP.HCM', 'HCMC office'], sub: ['Hành chính · chuyên gia', 'Office · expatriates'], n: '86' },
        { t: ['Kho Hải Phòng', 'Hai Phong warehouse'], sub: ['2 ca · kho vận', '2 shifts · warehouse'], n: '140' },
      ] },
    floats: [
      { icon: 'doc', t: ['Giấy phép lao động sắp hết hạn', 'Work permits expiring'], s: ['3 chuyên gia · trong 90 ngày', '3 expatriates · within 90 days'], badge: ['Đã nhắc', 'Reminded'], tone: 'wait' },
      { icon: 'wallet', t: ['Lương net → gross', 'Net → gross pay'], s: ['Thuế theo tình trạng cư trú', 'Tax by residence status'], badge: ['Đã duyệt', 'Approved'], tone: 'ok' },
    ],
    flow: [step('core-hr', 'Hồ sơ, giấy phép, thẻ tạm trú', 'Records, permits, residence cards'), step('attendance', 'Ca văn phòng và ca nhà máy', 'Office and plant shifts'), step('workflow', 'Duyệt nhiều cấp, lưu vết', 'Multi-level approval with trail'), step('payroll', 'Net sang gross, trung tâm chi phí', 'Net to gross, cost centres'), ins('Thuế cư trú / không cư trú, BHXH', 'Resident / non-resident PIT, insurance')],
    agents: ['hr.contract', 'ins.taxins', 'req.approval', 'rpt.executive'],
  },
  manufacturing: {
    accent: 'brand',
    scene: { kind: 'board', crumb: ['Ca làm việc', 'Shifts'], title: ['Lịch ca tuần · Xưởng lắp ráp', 'Weekly roster · Assembly hall'],
      rows: [[['Tổ 1 · Chuyền A', 'Team 1 · Line A'], 'SSSSSS-'], [['Tổ 2 · Chuyền A', 'Team 2 · Line A'], 'CCCCCC-'], [['Tổ 3 · Chuyền B', 'Team 3 · Line B'], 'ĐĐĐĐĐ-T'], [['Tổ 4 · Chuyền B', 'Team 4 · Line B'], 'SSCCĐĐ-'], [['Kho · QC', 'Warehouse · QC'], 'SSSSST-']],
      legend: [['S', ['Ca sáng', 'Morning']], ['C', ['Ca chiều', 'Afternoon']], ['Đ', ['Ca đêm', 'Night']], ['T', ['Tăng ca', 'Overtime']]] },
    floats: [
      { icon: 'alert', t: ['Tăng ca gần giới hạn tháng', 'Overtime near the monthly cap'], s: ['Tổ 3 · 6 người · cần xem trước khi duyệt', 'Team 3 · 6 people · review before approving'], badge: ['Cảnh báo', 'Warning'], tone: 'warn' },
      { icon: 'clock', t: ['Ngoại lệ chấm công', 'Time exceptions'], s: ['Quên chấm · lệch ca · chờ tổ trưởng', 'Missed punch · wrong shift · with leaders'], badge: ['12 dòng', '12 rows'], tone: 'wait' },
    ],
    flow: [step('shifts', 'Lịch ca 2–3 kíp theo tổ', '2–3 shift roster by team'), step('attendance', 'Máy chấm công cổng và xưởng', 'Gate and floor time clocks'), step('requests', 'Đơn tăng ca theo nhóm', 'Group overtime requests'), step('payroll', 'Hệ số ca đêm, tăng ca, chuyên cần', 'Night, overtime, attendance pay'), ins('Báo tăng giảm BHXH theo biến động', 'Insurance changes by movement')],
    agents: ['att.timesheet', 'att.roster', 'pay.payroll', 'el.training'],
  },
  garment: {
    accent: 'violet',
    scene: { kind: 'line', crumb: ['Lương sản phẩm', 'Piece-rate pay'], title: ['Sản lượng theo công đoạn · Chuyền may 2', 'Output by operation · Sewing line 2'], unit: ['sp', 'pcs'],
      rows: [
        { t: ['Cắt thân trước', 'Cut front panel'], done: 1840, target: 2000, rate: '320' },
        { t: ['May vai', 'Sew shoulder'], done: 1720, target: 2000, rate: '410' },
        { t: ['Tra tay áo', 'Set sleeves'], done: 1510, target: 2000, rate: '560' },
        { t: ['Đính nút', 'Attach buttons'], done: 1960, target: 2000, rate: '180' },
        { t: ['Kiểm hàng · đóng gói', 'QC · packing'], done: 1380, target: 2000, rate: '240' },
      ] },
    floats: [
      { icon: 'wallet', t: ['Bù lương tối thiểu vùng', 'Regional minimum top-up'], s: ['Lương sản phẩm thấp hơn mức sàn · tự tính phần bù', 'Below the floor · top-up calculated'], badge: ['2 người', '2 people'], tone: 'info' },
      { icon: 'shield', t: ['Lao động nữ nuôi con nhỏ', 'Women with young children'], s: ['Không xếp tăng ca, làm đêm', 'No overtime or night shifts'], badge: ['Đã chặn', 'Blocked'], tone: 'ok' },
    ],
    flow: [step('shifts', 'Ca chính và tăng ca mùa hàng', 'Main shift and peak overtime'), step('attendance', 'Công, ngừng việc có lý do', 'Time and stoppages with reason'), step('payroll', 'Sản lượng × đơn giá công đoạn', 'Output × operation rate'), step('requests', 'Đơn tăng ca có đồng ý', 'Overtime requests with consent'), ins('BHXH, thai sản, nuôi con nhỏ', 'Insurance, maternity, childcare')],
    agents: ['pay.payroll', 'att.timesheet', 'pay.payslip', 'att.roster'],
  },
  construction: {
    accent: 'amber',
    scene: { kind: 'map', crumb: ['Chấm công', 'Attendance'], title: ['Quân số theo công trường · hôm nay', 'Crew on site · today'],
      sites: [
        { t: ['CT Thủ Đức · khối A', 'Thu Duc · block A'], x: 24, y: 30, on: 46, plan: 50 },
        { t: ['CT Long An · nhà xưởng', 'Long An · factory'], x: 62, y: 22, on: 28, plan: 28 },
        { t: ['CT Bình Dương · cầu', 'Binh Duong · bridge'], x: 44, y: 64, on: 31, plan: 38 },
        { t: ['CT Đồng Nai · hạ tầng', 'Dong Nai · roads'], x: 78, y: 58, on: 18, plan: 20 },
      ] },
    floats: [
      { icon: 'gps', t: ['Chấm công GPS + ảnh tại công trường', 'GPS + photo check-in on site'], s: ['Trong bán kính công trường đã khai báo', 'Within the declared site radius'], badge: ['Hợp lệ', 'Valid'], tone: 'ok' },
      { icon: 'shield', t: ['Thẻ an toàn sắp hết hạn', 'Safety cards expiring'], s: ['Tổ cốp pha · 4 người', 'Formwork crew · 4 people'], badge: ['Nhắc', 'Remind'], tone: 'wait' },
    ],
    flow: [step('core-hr', 'Tổ đội, thời vụ theo công trình', 'Crews and seasonal hires by project'), step('attendance', 'GPS + ảnh theo công trường', 'GPS + photo by site'), step('requests', 'Công tác, làm thêm ngày nghỉ', 'Travel and rest-day work'), step('payroll', 'Ngày công, phụ cấp, khoán', 'Day rates, allowances, lump sums'), ins('BHXH cho hợp đồng từ 1 tháng', 'Insurance for contracts from 1 month')],
    agents: ['att.timesheet', 'hr.contract', 'el.training', 'pay.payroll'],
  },
  agriculture: {
    accent: 'emerald',
    scene: { kind: 'line', crumb: ['Lương khoán', 'Output pay'], title: ['Sản lượng khoán theo tổ · Vụ thu hoạch', 'Output by crew · Harvest season'], unit: ['kg', 'kg'],
      rows: [
        { t: ['Tổ hái 1 · Lô A', 'Picking crew 1 · Plot A'], done: 4200, target: 5000, rate: '1.200' },
        { t: ['Tổ hái 2 · Lô B', 'Picking crew 2 · Plot B'], done: 4780, target: 5000, rate: '1.200' },
        { t: ['Sơ chế · ca 1', 'Pre-processing · shift 1'], done: 3100, target: 4000, rate: '900' },
        { t: ['Kho lạnh · đóng thùng', 'Cold store · packing'], done: 2650, target: 3000, rate: '850' },
      ] },
    floats: [
      { icon: 'users', t: ['Lao động mùa vụ quay lại', 'Returning seasonal workers'], s: ['Hồ sơ vụ trước · không nhập lại', 'Last season\u2019s records · no re-entry'], badge: ['38 người', '38 people'], tone: 'info' },
      { icon: 'gps', t: ['Chấm công GPS + ảnh tại nông trường', 'GPS + photo check-in at the farm'], s: ['Ca sớm 5:30 · Lô A', 'Early shift 5:30 · Plot A'], badge: ['Hợp lệ', 'Valid'], tone: 'ok' },
    ],
    flow: [step('recruitment', 'Tuyển mùa vụ theo đợt', 'Seasonal hiring in waves'), step('shifts', 'Ca sớm nông trường, 2 ca xưởng', 'Early farm shift, 2 plant shifts'), step('attendance', 'GPS + ảnh, máy chấm công xưởng', 'GPS + photo, plant time clocks'), step('payroll', 'Ngày công, khoán theo sản lượng', 'Day rates, output pay'), ins('Thuế TNCN thời vụ, cam kết', 'Seasonal PIT and commitments')],
    agents: ['att.timesheet', 'rec.recruitment', 'pay.payroll', 'ins.taxins'],
  },
  pharma: {
    accent: 'teal',
    scene: { kind: 'route', crumb: ['Chấm công', 'Attendance'], title: ['Lịch viếng thăm · Trình dược viên địa bàn Q.3', 'Visit plan · Medical rep, District 3'],
      stops: [
        { t: ['Nhà thuốc Minh Châu', 'Minh Chau pharmacy'], time: '08:40', ok: true },
        { t: ['Phòng khám đa khoa số 2', 'General clinic no. 2'], time: '10:15', ok: true },
        { t: ['Nhà thuốc An Bình', 'An Binh pharmacy'], time: '13:30', ok: true },
        { t: ['Bệnh viện quận', 'District hospital'], time: '15:00', ok: false },
      ] },
    floats: [
      { icon: 'doc', t: ['Chứng chỉ hành nghề dược', 'Pharmacy practising licence'], s: ['Người phụ trách chuyên môn · 2 nhà thuốc', 'Responsible pharmacist · 2 stores'], badge: ['Còn hạn', 'Valid'], tone: 'ok' },
      { icon: 'chart', t: ['Thưởng doanh số theo địa bàn', 'Sales bonus by territory'], s: ['Chỉ tiêu tháng · dữ liệu mẫu', 'Monthly target · sample'], badge: ['86%', '86%'], tone: 'info' },
    ],
    flow: [step('core-hr', 'Chứng chỉ, người phụ trách chuyên môn', 'Licences, responsible pharmacists'), step('shifts', 'Ca kho và nhà thuốc', 'Warehouse and pharmacy shifts'), step('attendance', 'GPS + ảnh khi viếng thăm', 'GPS + photo on visits'), step('payroll', 'Cố định + thưởng doanh số', 'Fixed pay + sales bonus'), step('training', 'Đào tạo GSP, GPP, sản phẩm', 'GSP, GPP and product training')],
    agents: ['el.training', 'kpi.scorecard', 'att.roster', 'hr.contract'],
  },
  logistics: {
    accent: 'sky',
    scene: { kind: 'route', crumb: ['Chấm công', 'Attendance'], title: ['Tuyến giao hàng · Xe 51C · ca sáng', 'Delivery route · Truck 51C · morning'],
      stops: [
        { t: ['Kho tổng Tân Uyên · nhận hàng', 'Tan Uyen hub · pick-up'], time: '05:50', ok: true },
        { t: ['Điểm giao KCN Sóng Thần', 'Song Than IP drop'], time: '07:20', ok: true },
        { t: ['Điểm giao Dĩ An', 'Di An drop'], time: '09:05', ok: true },
        { t: ['Quay về kho · bàn giao', 'Back to hub · hand-over'], time: '11:40', ok: false },
      ] },
    floats: [
      { icon: 'gps', t: ['Check-in GPS + ảnh tại điểm giao', 'GPS + photo check-in at drops'], s: ['Ảnh chụp kèm vị trí và giờ', 'Photo with location and time'], badge: ['Hợp lệ', 'Valid'], tone: 'ok' },
      { icon: 'clock', t: ['Ca đêm nhận hàng', 'Night receiving shift'], s: ['Kho B · thiếu 3 người · cần bổ sung', 'Warehouse B · 3 short · needs cover'], badge: ['Thiếu người', 'Short'], tone: 'warn' },
    ],
    flow: [step('shifts', 'Ba ca, ca 12 giờ, cao điểm', '3 shifts, 12-hour, peak periods'), step('attendance', 'GPS + ảnh cho giao nhận', 'GPS + photo for drivers'), step('requests', 'Tăng ca, đổi ca theo đợt', 'Overtime and swaps by wave'), step('payroll', 'Lương ca + sản lượng', 'Shift pay + output'), ins('BHXH lao động thời vụ', 'Insurance for seasonal staff')],
    agents: ['att.roster', 'att.timesheet', 'pay.payroll', 'el.training'],
  },
  transport: {
    accent: 'sky',
    scene: { kind: 'route', crumb: ['Chấm công', 'Attendance'], title: ['Chuyến xe · Tài xế tuyến TP.HCM – Cần Thơ', 'Trip · Driver, HCMC – Can Tho'],
      stops: [
        { t: ['Bến xe miền Tây · xuất bến', 'Western bus station · depart'], time: '06:00', ok: true },
        { t: ['Trạm dừng nghỉ Trung Lương', 'Trung Luong rest stop'], time: '07:35', ok: true },
        { t: ['Bến xe Cần Thơ · đến bến', 'Can Tho station · arrive'], time: '09:50', ok: true },
        { t: ['Chuyến về · chờ điều độ', 'Return trip · awaiting dispatch'], time: '13:00', ok: false },
      ] },
    floats: [
      { icon: 'shield', t: ['Giờ lái liên tục', 'Continuous driving time'], s: ['Đã nghỉ tại trạm · đúng quy định nội bộ', 'Rested at stop · within company rule'], badge: ['Đạt', 'OK'], tone: 'ok' },
      { icon: 'doc', t: ['Giấy phép lái xe sắp hết hạn', 'Driving licences expiring'], s: ['2 tài xế · trong 60 ngày', '2 drivers · within 60 days'], badge: ['Nhắc', 'Remind'], tone: 'wait' },
    ],
    flow: [step('core-hr', 'Bằng lái, khám sức khỏe', 'Licences, health checks'), step('attendance', 'GPS + ảnh theo chuyến', 'GPS + photo by trip'), step('requests', 'Nghỉ bù sau chuyến dài', 'Rest days after long trips'), step('payroll', 'Lương chuyến, km, phụ cấp', 'Trip pay, km, allowances'), ins('BHXH, thuế TNCN tài xế', 'Driver insurance and PIT')],
    agents: ['att.timesheet', 'hr.contract', 'pay.payslip', 'el.training'],
  },
  retail: {
    accent: 'rose',
    scene: { kind: 'map', crumb: ['Ca làm việc', 'Shifts'], title: ['Phủ ca chuỗi cửa hàng · ca chiều', 'Store chain coverage · afternoon shift'],
      sites: [
        { t: ['CH Quận 1', 'District 1 store'], x: 30, y: 28, on: 6, plan: 6 },
        { t: ['CH Quận 7', 'District 7 store'], x: 58, y: 62, on: 4, plan: 5 },
        { t: ['CH Thủ Đức', 'Thu Duc store'], x: 74, y: 24, on: 5, plan: 5 },
        { t: ['CH Gò Vấp', 'Go Vap store'], x: 20, y: 66, on: 3, plan: 4 },
      ] },
    floats: [
      { icon: 'users', t: ['Nhân viên bán thời gian', 'Part-time staff'], s: ['Đăng ký ca tuần tới trên điện thoại', 'Next week\u2019s shift picks on the phone'], badge: ['18 đăng ký', '18 picks'], tone: 'info' },
      { icon: 'gps', t: ['Chấm công GPS + ảnh tại cửa hàng', 'GPS + photo check-in at the store'], s: ['CH Quận 7 · 13:58', 'District 7 store · 13:58'], badge: ['Hợp lệ', 'Valid'], tone: 'ok' },
    ],
    flow: [step('shifts', 'Ca sáng, chiều, tối, ca gãy', 'Morning, afternoon, evening, split'), step('attendance', 'GPS + ảnh theo cửa hàng', 'GPS + photo per store'), step('requests', 'Đổi ca, nghỉ, đăng ký ca', 'Swaps, leave, shift picks'), step('payroll', 'Lương giờ, hoa hồng, chỉ tiêu', 'Hourly pay, commission, targets'), ins('BHXH theo loại hợp đồng', 'Insurance by contract type')],
    agents: ['att.roster', 'att.timesheet', 'pay.payslip', 'rec.recruitment'],
  },
  fnb: {
    accent: 'amber',
    scene: { kind: 'hours', crumb: ['Ca làm việc', 'Shifts'], title: ['Ca hôm nay · Nhà hàng chi nhánh 2', 'Today\u2019s shifts · Restaurant branch 2'], from: 8, to: 23,
      rows: [
        { who: 'Trần Minh Khoa', role: ['Phục vụ · bán thời gian', 'Server · part-time'], bars: [[10, 14], [17, 22]] },
        { who: 'Lê Thu Hà', role: ['Thu ngân', 'Cashier'], bars: [[9, 17]] },
        { who: 'Phạm Quốc Bảo', role: ['Bếp chính', 'Line cook'], bars: [[10, 14], [16, 22]] },
        { who: 'Võ Ngọc Lan', role: ['Pha chế · bán thời gian', 'Barista · part-time'], bars: [[15, 23]] },
        { who: 'Đỗ Anh Tuấn', role: ['Quản lý ca', 'Shift lead'], bars: [[14, 23]] },
      ] },
    floats: [
      { icon: 'wallet', t: ['Phí phục vụ chia theo giờ công', 'Service charge split by hours'], s: ['Kỳ 1–15 · dữ liệu mẫu', 'Days 1–15 · sample'], badge: ['Đã tính', 'Calculated'], tone: 'ok' },
      { icon: 'clock', t: ['Ca gãy trưa – tối', 'Split lunch–dinner shift'], s: ['Giờ nghỉ giữa ca không tính công', 'Break between parts unpaid'], badge: ['Ca gãy', 'Split'], tone: 'info' },
    ],
    flow: [step('recruitment', 'Tuyển liên tục quanh năm', 'Hiring all year round'), step('shifts', 'Ca gãy, ca xoay, cuối tuần', 'Split, rotating, weekend shifts'), step('attendance', 'GPS + ảnh theo chi nhánh', 'GPS + photo per branch'), step('payroll', 'Lương giờ, phí phục vụ, suất ăn', 'Hourly pay, service charge, meals'), ins('BHXH, thuế TNCN bán thời gian', 'Part-time insurance and PIT')],
    agents: ['att.roster', 'rec.recruitment', 'pay.payslip', 'att.timesheet'],
  },
  'multi-branch': {
    accent: 'brand',
    scene: { kind: 'tree', crumb: ['Tổ chức', 'Organisation'], title: ['Cây pháp nhân · báo cáo theo quyền', 'Entity tree · reports by permission'], root: ['Tập đoàn · hợp nhất quân số và quỹ lương', 'Group · consolidated headcount and payroll'],
      nodes: [
        { t: ['Công ty sản xuất', 'Manufacturing co.'], sub: ['Vùng I · 3 ca', 'Region I · 3 shifts'], n: '860' },
        { t: ['Công ty bán lẻ', 'Retail co.'], sub: ['42 cửa hàng · Vùng II', '42 stores · Region II'], n: '510' },
        { t: ['Công ty dịch vụ', 'Services co.'], sub: ['Văn phòng · Vùng I', 'Office · Region I'], n: '120' },
      ] },
    floats: [
      { icon: 'users', t: ['Điều chuyển nội bộ', 'Internal transfer'], s: ['Giữ nguyên lịch sử công tác, phép, thâm niên', 'History, leave and seniority carried over'], badge: ['Chờ duyệt', 'Pending'], tone: 'wait' },
      { icon: 'chart', t: ['Quỹ lương theo pháp nhân', 'Payroll by entity'], s: ['Tháng 12 · dữ liệu mẫu', 'December · sample'], badge: ['Hợp nhất', 'Consolidated'], tone: 'info' },
    ],
    flow: [step('core-hr', 'Cây pháp nhân, khung chức danh', 'Entity tree, job framework'), step('workflow', 'Duyệt theo đơn vị và cấp', 'Approval by unit and level'), step('payroll', 'Bảng lương riêng từng pháp nhân', 'Separate payroll per entity'), ins('Đơn vị BHXH riêng, vùng lương', 'Own insurance units, wage regions'), step('analytics', 'Báo cáo hợp nhất theo quyền', 'Consolidated reports by permission')],
    agents: ['rpt.executive', 'req.approval', 'hr.lifecycle', 'ins.taxins'],
  },
  hospitality: {
    accent: 'teal',
    scene: { kind: 'board', crumb: ['Ca làm việc', 'Shifts'], title: ['Lịch ca 24/7 · theo bộ phận', '24/7 roster · by department'],
      rows: [[['Lễ tân', 'Front office'], 'SCĐSCĐ-'], [['Buồng phòng', 'Housekeeping'], 'SSSSSS-'], [['Nhà hàng', 'Restaurant'], 'GGGGG-G'], [['An ninh', 'Security'], 'ĐĐSSCC-'], [['Kỹ thuật', 'Engineering'], 'CCĐĐSS-']],
      legend: [['S', ['Ca sáng', 'Morning']], ['C', ['Ca chiều', 'Afternoon']], ['Đ', ['Ca đêm', 'Night']], ['G', ['Ca gãy', 'Split']]] },
    floats: [
      { icon: 'wallet', t: ['Phí phục vụ tháng', 'Monthly service charge'], s: ['Chia theo điểm và ngày công', 'Split by points and days worked'], badge: ['Đã tính', 'Calculated'], tone: 'ok' },
      { icon: 'users', t: ['Mùa cao điểm', 'Peak season'], s: ['Buồng phòng cần thêm 6 thời vụ', 'Housekeeping needs 6 seasonal staff'], badge: ['Tuyển', 'Hiring'], tone: 'wait' },
    ],
    flow: [step('recruitment', 'Thời vụ theo mùa du lịch', 'Seasonal hires for peak season'), step('shifts', 'Ba ca 24/7, ca gãy nhà hàng', '24/7 shifts, split restaurant shifts'), step('attendance', 'Chấm công theo bộ phận', 'Time by department'), step('payroll', 'Phí phục vụ, phụ cấp ca đêm', 'Service charge, night allowance'), step('training', 'Chuẩn dịch vụ, ngoại ngữ', 'Service standards, languages')],
    agents: ['att.roster', 'pay.payroll', 'el.training', 'rec.recruitment'],
  },
  healthcare: {
    accent: 'teal',
    scene: { kind: 'board', crumb: ['Ca làm việc', 'Shifts'], title: ['Lịch trực tuần · Khối lâm sàng', 'Weekly on-call roster · Clinical'],
      rows: [[['Khoa Nội', 'Internal medicine'], 'HHTHH-T'], [['Khoa Ngoại', 'Surgery'], 'HTHHT-H'], [['Cấp cứu', 'Emergency'], 'TĐTĐTĐT'], [['Điều dưỡng · Nhi', 'Nursing · Paediatrics'], 'SCĐSCĐ-'], [['Xét nghiệm', 'Laboratory'], 'SSSSSC-']],
      legend: [['H', ['Hành chính', 'Day']], ['T', ['Trực 24h', '24h on-call']], ['Đ', ['Trực đêm', 'Night']], ['S', ['Ca sáng', 'Morning']]] },
    floats: [
      { icon: 'doc', t: ['Chứng chỉ hành nghề', 'Practising licences'], s: ['Cập nhật kiến thức y khoa liên tục · 5 người', 'CME credits due · 5 people'], badge: ['Nhắc', 'Remind'], tone: 'wait' },
      { icon: 'clock', t: ['Nghỉ sau trực 24 giờ', 'Rest after 24h on-call'], s: ['Lịch tự chừa ngày nghỉ bù', 'Roster keeps the rest day'], badge: ['Đã xếp', 'Scheduled'], tone: 'ok' },
    ],
    flow: [step('core-hr', 'Chứng chỉ hành nghề, cộng tác viên', 'Licences, visiting doctors'), step('shifts', 'Ca trực 24h, trực đêm, ngày nghỉ', '24h on-call, nights, rest days'), step('attendance', 'Chấm công theo khoa', 'Time by department'), step('payroll', 'Phụ cấp trực, lương theo ca khám', 'On-call allowance, per-session pay'), ins('BHXH, thuế TNCN cộng tác viên', 'Insurance, PIT for visiting doctors')],
    agents: ['att.roster', 'hr.contract', 'el.training', 'pay.payroll'],
  },
  services: {
    accent: 'emerald',
    scene: { kind: 'map', crumb: ['Chấm công', 'Attendance'], title: ['Quân số theo địa điểm · ca sáng', 'Headcount by location · morning'],
      sites: [
        { t: ['Tòa nhà A · Quận 1', 'Tower A · District 1'], x: 28, y: 26, on: 14, plan: 14 },
        { t: ['Trung tâm thương mại', 'Shopping mall'], x: 64, y: 34, on: 22, plan: 24 },
        { t: ['Khu vui chơi', 'Amusement park'], x: 46, y: 68, on: 17, plan: 18 },
        { t: ['Bệnh viện · vệ sinh', 'Hospital · cleaning'], x: 82, y: 66, on: 9, plan: 9 },
      ] },
    floats: [
      { icon: 'gps', t: ['Chấm công GPS + ảnh tại địa điểm', 'GPS + photo check-in on location'], s: ['Ca 6:00 · Tòa nhà A', '6:00 shift · Tower A'], badge: ['Hợp lệ', 'Valid'], tone: 'ok' },
      { icon: 'users', t: ['Điều chuyển theo hợp đồng mới', 'Transfers for a new contract'], s: ['8 người · từ TTTM sang bệnh viện', '8 people · mall to hospital'], badge: ['Chờ duyệt', 'Pending'], tone: 'wait' },
    ],
    flow: [step('recruitment', 'Tuyển theo hợp đồng dịch vụ', 'Hiring per service contract'), step('shifts', 'Ca theo giờ hoạt động địa điểm', 'Shifts by site opening hours'), step('attendance', 'GPS + ảnh theo địa điểm', 'GPS + photo by location'), step('payroll', 'Phụ cấp địa điểm, độc hại', 'Site and hazard allowances'), ins('BHXH theo biến động', 'Insurance by movement')],
    agents: ['att.timesheet', 'rec.recruitment', 'att.roster', 'hr.lifecycle'],
  },
  bpo: {
    accent: 'violet',
    scene: { kind: 'board', crumb: ['Ca làm việc', 'Shifts'], title: ['Lịch ca 24/7 · theo dự án', '24/7 roster · by project'],
      rows: [[['Dự án A · tiếng Anh', 'Project A · English'], 'ĐĐĐĐĐ--'], [['Dự án A · tiếng Nhật', 'Project A · Japanese'], 'SSSSS--'], [['Dự án B · nội địa', 'Project B · domestic'], 'SCSCSCS'], [['Dự án B · cao điểm', 'Project B · peak'], 'BBBBBB-'], [['Chất lượng · QA', 'Quality · QA'], 'SSSSS--']],
      legend: [['S', ['Ca sáng', 'Morning']], ['C', ['Ca chiều', 'Afternoon']], ['Đ', ['Ca đêm', 'Night']], ['B', ['Bán thời gian', 'Part-time']]] },
    floats: [
      { icon: 'chart', t: ['KPI chất lượng và năng suất', 'Quality and productivity KPIs'], s: ['Dự án A · tháng 12 · dữ liệu mẫu', 'Project A · December · sample'], badge: ['Đạt', 'On target'], tone: 'ok' },
      { icon: 'users', t: ['90 ngày đầu', 'First 90 days'], s: ['Lớp đào tạo đầu vào · 14 người', 'Induction class · 14 people'], badge: ['Đang học', 'In training'], tone: 'info' },
    ],
    flow: [step('recruitment', 'Tuyển theo lớp, theo dự án', 'Hiring in classes per project'), step('shifts', 'Ca 24/7, ca đêm nước ngoài', '24/7, overseas night shifts'), step('attendance', 'Chấm công theo dự án', 'Time by project'), step('performance', 'KPI chất lượng, năng suất', 'Quality and productivity KPIs'), step('payroll', 'Phụ cấp ngoại ngữ, ca đêm, thưởng', 'Language, night pay, bonuses')],
    agents: ['att.roster', 'kpi.scorecard', 'el.training', 'rec.recruitment'],
  },
  security: {
    accent: 'brand',
    scene: { kind: 'map', crumb: ['Chấm công', 'Attendance'], title: ['Quân số theo mục tiêu · ca đêm', 'Guards by post · night shift'],
      sites: [
        { t: ['Mục tiêu KCN Tân Bình', 'Tan Binh IP post'], x: 26, y: 30, on: 6, plan: 6 },
        { t: ['Mục tiêu tòa văn phòng', 'Office tower post'], x: 60, y: 22, on: 3, plan: 4 },
        { t: ['Mục tiêu kho Bình Chánh', 'Binh Chanh warehouse'], x: 40, y: 66, on: 4, plan: 4 },
        { t: ['Mục tiêu chung cư', 'Apartment complex'], x: 80, y: 58, on: 5, plan: 5 },
      ] },
    floats: [
      { icon: 'gps', t: ['Chấm công GPS + ảnh tại mục tiêu', 'GPS + photo check-in at the post'], s: ['Ca 18:00 – 6:00', '18:00 – 6:00 shift'], badge: ['Hợp lệ', 'Valid'], tone: 'ok' },
      { icon: 'alert', t: ['Thiếu người tại mục tiêu', 'Post under-staffed'], s: ['Tòa văn phòng · cần đội cơ động', 'Office tower · send mobile team'], badge: ['Thiếu 1', '1 short'], tone: 'warn' },
    ],
    flow: [step('core-hr', 'Hồ sơ, chứng chỉ nghiệp vụ', 'Records, guard certificates'), step('shifts', 'Ca 12 giờ ngày, đêm theo mục tiêu', '12-hour day/night shifts by post'), step('attendance', 'GPS + ảnh tại mục tiêu', 'GPS + photo at the post'), step('payroll', 'Lương theo mục tiêu, ca đêm', 'Pay by post, night allowance'), ins('BHXH theo biến động lớn', 'Insurance for high turnover')],
    agents: ['att.timesheet', 'att.roster', 'hr.contract', 'pay.payslip'],
  },
  'real-estate': {
    accent: 'amber',
    scene: { kind: 'kpi', crumb: ['Đánh giá & KPI', 'Performance & KPIs'], title: ['Hoa hồng theo đợt thanh toán · Sàn 1', 'Commission by payment stage · Floor 1'],
      rows: [
        { who: 'Nguyễn Hải Đăng', t: ['Căn B12-08 · đợt 2/4', 'Unit B12-08 · stage 2/4'], v: 50, note: ['Chờ khách thanh toán', 'Awaiting payment'] },
        { who: 'Trần Thu Trang', t: ['Căn A05-11 · đợt 4/4', 'Unit A05-11 · stage 4/4'], v: 100, note: ['Đủ điều kiện chi', 'Ready to pay'] },
        { who: 'Lý Gia Huy', t: ['Căn C21-02 · đợt 1/4', 'Unit C21-02 · stage 1/4'], v: 25, note: ['Đã ghi nhận', 'Recorded'] },
        { who: 'Phan Mỹ Linh', t: ['Căn A09-03 · đợt 3/4', 'Unit A09-03 · stage 3/4'], v: 75, note: ['Chờ duyệt', 'Pending'] },
      ] },
    floats: [
      { icon: 'wallet', t: ['Hoa hồng nhiều tầng', 'Multi-tier commission'], s: ['Chuyên viên · trưởng nhóm · giám đốc sàn', 'Agent · team lead · floor director'], badge: ['Đã chia', 'Split'], tone: 'ok' },
      { icon: 'users', t: ['Cộng tác viên', 'Collaborators'], s: ['Khấu trừ thuế TNCN 10% theo lần chi', '10% PIT withheld per payment'], badge: ['Theo luật', 'By law'], tone: 'info' },
    ],
    flow: [step('recruitment', 'Tuyển chuyên viên, cộng tác viên', 'Hiring agents and collaborators'), step('training', 'Đào tạo dự án, pháp lý', 'Project and legal training'), step('performance', 'Chỉ tiêu, giao dịch theo đợt', 'Targets, deals by stage'), step('payroll', 'Hoa hồng nhiều tầng theo đợt', 'Multi-tier commission by stage'), ins('Thuế TNCN cộng tác viên', 'Collaborator PIT')],
    agents: ['kpi.scorecard', 'pay.payroll', 'rec.recruitment', 'el.training'],
  },
  finance: {
    accent: 'brand',
    scene: { kind: 'kpi', crumb: ['Đánh giá & KPI', 'Performance & KPIs'], title: ['KPI theo sản phẩm · Chi nhánh Quận 3', 'Product KPIs · District 3 branch'],
      rows: [
        { who: 'Võ Thanh Tâm', t: ['Huy động vốn', 'Deposits'], v: 92, note: ['Đạt chỉ tiêu quý', 'Quarter target met'] },
        { who: 'Ngô Bảo Châu', t: ['Cho vay cá nhân', 'Personal loans'], v: 78, note: ['Theo dõi', 'On watch'] },
        { who: 'Hồ Minh Thư', t: ['Thẻ tín dụng', 'Credit cards'], v: 105, note: ['Vượt chỉ tiêu', 'Above target'] },
        { who: 'Đặng Quang Vinh', t: ['Bảo hiểm liên kết', 'Bancassurance'], v: 64, note: ['Cần hỗ trợ', 'Needs support'] },
      ] },
    floats: [
      { icon: 'doc', t: ['Chứng chỉ bắt buộc', 'Mandatory certificates'], s: ['Đại lý bảo hiểm · 6 người sắp hết hạn', 'Insurance agents · 6 expiring'], badge: ['Nhắc', 'Remind'], tone: 'wait' },
      { icon: 'check', t: ['Phân quyền dữ liệu lương', 'Payroll data permissions'], s: ['Theo chi nhánh và chức danh', 'By branch and title'], badge: ['Có lưu vết', 'Audited'], tone: 'ok' },
    ],
    flow: [step('core-hr', 'Chức danh, bậc, chi nhánh', 'Titles, grades, branches'), step('training', 'Chứng chỉ bắt buộc, tuân thủ', 'Mandatory certificates, compliance'), step('performance', 'KPI theo sản phẩm', 'KPIs by product'), step('workflow', 'Duyệt nhiều cấp, phân quyền', 'Multi-level approval, permissions'), step('payroll', 'Thưởng KPI, hoa hồng đại lý', 'KPI bonuses, agent commission')],
    agents: ['kpi.scorecard', 'el.training', 'req.approval', 'rpt.executive'],
  },
  technology: {
    accent: 'violet',
    scene: { kind: 'kpi', crumb: ['Công việc & dự án', 'Tasks & projects'], title: ['Phân bổ nguồn lực theo dự án · Sprint 24', 'Allocation by project · Sprint 24'],
      rows: [
        { who: 'Bùi Đức Anh', t: ['Dự án Fintech · Backend', 'Fintech project · Backend'], v: 80, note: ['On-call tuần này', 'On-call this week'] },
        { who: 'Mai Phương Thảo', t: ['Dự án Retail · QA', 'Retail project · QA'], v: 100, note: ['Release thứ Sáu', 'Release on Friday'] },
        { who: 'Tạ Quang Minh', t: ['Dự án Nhật · BrSE', 'Japan project · BrSE'], v: 60, note: ['Lệch múi giờ', 'Time-zone shift'] },
        { who: 'Lâm Hoàng Yến', t: ['Nội bộ · DevOps', 'Internal · DevOps'], v: 40, note: ['Còn trống 60%', '60% available'] },
      ] },
    floats: [
      { icon: 'clock', t: ['OT khi release', 'Release overtime'], s: ['Đơn OT gắn mã dự án', 'OT requests tagged to project'], badge: ['Chờ duyệt', 'Pending'], tone: 'wait' },
      { icon: 'chart', t: ['Kỳ đánh giá năng lực', 'Competency review'], s: ['Khung bậc · tự đánh giá · quản lý', 'Levels · self review · manager'], badge: ['Đang mở', 'Open'], tone: 'info' },
    ],
    flow: [step('requests', 'Làm từ xa, OT, on-call', 'Remote work, OT, on-call'), step('tasks', 'Dự án, phân bổ nguồn lực', 'Projects, allocation'), step('performance', 'Khung năng lực, đánh giá', 'Competency levels, reviews'), step('payroll', 'Phụ cấp dự án, OT, thưởng', 'Project allowances, OT, bonuses'), ins('Thuế TNCN, nhà thầu cá nhân', 'PIT, individual contractors')],
    agents: ['kpi.scorecard', 'wrk.hrtask', 'req.compose', 'tal.succession'],
  },
  education: {
    accent: 'sky',
    scene: { kind: 'hours', crumb: ['Ca làm việc', 'Shifts'], title: ['Lịch dạy hôm nay · Trung tâm cơ sở 1', 'Today\u2019s classes · Centre campus 1'], from: 7, to: 22,
      rows: [
        { who: 'Nguyễn Thanh Bình', role: ['Giáo viên cơ hữu', 'Full-time teacher'], bars: [[8, 11], [14, 16]] },
        { who: 'Emily Carter', role: ['Giáo viên nước ngoài', 'Foreign teacher'], bars: [[17, 19], [19, 21]] },
        { who: 'Trương Gia Hân', role: ['Thỉnh giảng', 'Visiting teacher'], bars: [[18, 20]] },
        { who: 'Lê Hoàng Nam', role: ['Trợ giảng', 'Teaching assistant'], bars: [[17, 21]] },
        { who: 'Phạm Khánh Vy', role: ['Tư vấn tuyển sinh', 'Admissions advisor'], bars: [[9, 18]] },
      ] },
    floats: [
      { icon: 'wallet', t: ['Tiết vượt định mức', 'Lessons above quota'], s: ['Tự cộng vào bảng lương tháng', 'Added to monthly payroll'], badge: ['+12 tiết', '+12 lessons'], tone: 'info' },
      { icon: 'doc', t: ['Giấy phép lao động giáo viên nước ngoài', 'Foreign teacher work permits'], s: ['2 người · trong 90 ngày', '2 people · within 90 days'], badge: ['Nhắc', 'Remind'], tone: 'wait' },
    ],
    flow: [step('core-hr', 'Cơ hữu, thỉnh giảng, nước ngoài', 'Full-time, visiting, foreign staff'), step('shifts', 'Thời khóa biểu, ca tối, cuối tuần', 'Timetables, evenings, weekends'), step('payroll', 'Định mức tiết, tiết vượt', 'Lesson quotas, extra lessons'), step('training', 'Bồi dưỡng chuyên môn', 'Professional development'), ins('Thuế TNCN thỉnh giảng', 'Visiting teacher PIT')],
    agents: ['att.roster', 'hr.contract', 'el.training', 'pay.payroll'],
  },
  soe: {
    accent: 'teal',
    scene: { kind: 'tree', crumb: ['Tổ chức', 'Organisation'], title: ['Đơn vị trực thuộc · quỹ lương kế hoạch', 'Subsidiary units · planned wage fund'], root: ['Tổng công ty · thang bảng lương chung', 'Corporation · common pay scale'],
      nodes: [
        { t: ['Xí nghiệp sản xuất', 'Production unit'], sub: ['Theo ca · hệ số', 'Shifts · coefficients'], n: '640' },
        { t: ['Chi nhánh miền Trung', 'Central branch'], sub: ['Hành chính', 'Office hours'], n: '180' },
        { t: ['Trung tâm dịch vụ', 'Service centre'], sub: ['Vận hành', 'Operations'], n: '95' },
      ] },
    floats: [
      { icon: 'users', t: ['Nâng bậc lương định kỳ', 'Scheduled grade increases'], s: ['Đủ niên hạn · 27 người', 'Due by seniority · 27 people'], badge: ['Chờ duyệt', 'Pending'], tone: 'wait' },
      { icon: 'chart', t: ['Quỹ lương thực hiện so kế hoạch', 'Actual vs planned wage fund'], s: ['Lũy kế quý · dữ liệu mẫu', 'Quarter to date · sample'], badge: ['Theo dõi', 'Tracking'], tone: 'info' },
    ],
    flow: [step('core-hr', 'Thang bảng lương, hệ số, niên hạn', 'Pay scales, coefficients, seniority'), step('workflow', 'Quyết định qua nhiều cấp', 'Decisions through several levels'), step('payroll', 'Phụ cấp chức vụ, thâm niên', 'Position and seniority allowances'), step('analytics', 'Quỹ lương kế hoạch, thực hiện', 'Planned vs actual wage fund'), step('training', 'Quy hoạch, bồi dưỡng', 'Succession and development')],
    agents: ['rpt.executive', 'req.approval', 'kpi.scorecard', 'dms.knowledge'],
  },
};
