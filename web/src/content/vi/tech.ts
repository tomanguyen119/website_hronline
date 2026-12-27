// Trang “Bảo mật hệ thống” và “Kiến trúc công nghệ”.
// Nguồn: mã nguồn và tài liệu HrOnline 2.0 (nhánh claude/hronline-unified): docs/RaSoatBaoMat.md, BaoMat-VanHanh.md,
// TrienKhai-NhieuMay.md, SanSangProduction.md, TrungTamAI.md. Chỉ nêu cơ chế đã có trong mã; phần đang làm ghi rõ.
// Không nêu chứng nhận chưa có (ISO, SOC 2), không công bố cấu hình / bí mật / địa chỉ hạ tầng.
import type { ShotId } from '../shots';
export type LayerIcon = 'identity' | 'access' | 'data' | 'app' | 'monitor' | 'ai' | 'workflow' | 'ops';
export interface SecurityLayer { icon: LayerIcon; title: string; summary: string; plain: string; items: string[] }
export interface Stat { value: string; label: string }
export interface Faq { q: string; a: string }

export interface SecurityContent {
  metaTitle: string; metaDescription: string; eyebrow: string; title: string; lead: string;
  principlesTitle: string; principles: { title: string; text: string }[];
  layersEyebrow: string; layersTitle: string; layersLead: string; techDetails: string; layers: SecurityLayer[];
  verifyTitle: string; verifyLead: string; verifyStats: Stat[]; verifyItems: string[]; verifyNote: string;
  openTitle: string; open: string[];
  sharedTitle: string; sharedLead: string; shared: string[];
  architectureLink: string; privacyLink: string; shots: ShotId[];
  faqTitle: string; faq: Faq[];
}

export type ArchIcon = 'users' | 'gate' | 'server' | 'database' | 'log' | 'radar' | 'backup' | 'test' | 'home' | 'eye' | 'key' | 'ai';
export interface ArchBlock { icon: ArchIcon; step: string; title: string; text: string; tech: string }

export interface ArchitectureContent {
  metaTitle: string; metaDescription: string; eyebrow: string; title: string; lead: string;
  diagramTitle: string; diagramLead: string; diagramAria: string;
  blocks: ArchBlock[];
  shieldTitle: string; shield: { icon: ArchIcon; text: string }[];
  connectTitle: string; connects: { title: string; text: string }[];
  assurancesTitle: string; assurancesLead: string; assurances: { icon: ArchIcon; title: string; text: string }[];
  numbersTitle: string; numbersNote: string; numbers: Stat[];
  stackTitle: string; stackLead: string; stack: { label: string; items: string }[];
  notesTitle: string; notes: string[];
  securityLink: string; shots: ShotId[];
  faqTitle: string; faq: Faq[];
}

export const security: SecurityContent = {
  metaTitle: 'Bảo mật dữ liệu nhân sự HROnline – 2FA, phân quyền, RLS, nhật ký | HROnline',
  metaDescription: 'Cách HROnline bảo vệ dữ liệu nhân sự và tiền lương: xác thực hai lớp, SSO, phân quyền theo phạm vi dữ liệu, cách ly doanh nghiệp bằng Row-Level Security, nhật ký xem dữ liệu nhạy cảm, mã hóa bí mật và giới hạn cho AI.',
  eyebrow: 'Bảo mật hệ thống',
  title: 'Dữ liệu nhân sự được bảo vệ nhiều lớp, kiểm tra ở máy chủ và có dấu vết.',
  lead: 'Hồ sơ, hợp đồng, bảng lương và giấy tờ tùy thân là dữ liệu nhạy cảm nhất của doanh nghiệp. HROnline bảo vệ chúng từ đăng nhập, phân quyền, cách ly doanh nghiệp trong cơ sở dữ liệu đến nhật ký và giới hạn cho AI.',

  principlesTitle: 'Bốn nguyên tắc thiết kế',
  principles: [
    { title: 'Máy chủ quyết định', text: 'Quyền theo chức năng và phạm vi dữ liệu được kiểm tra ở máy chủ cho mọi API; ẩn nút trên giao diện chỉ để dễ dùng.' },
    { title: 'Cách ly ở tầng dữ liệu', text: 'Mỗi doanh nghiệp được tách bằng Row-Level Security của SQL Server, nên một lỗi ở tầng ứng dụng cũng không làm lộ dữ liệu công ty khác.' },
    { title: 'Ít quyền nhất có thể', text: 'Nhân viên chỉ thấy dữ liệu của mình, quản lý thấy đơn vị mình phụ trách, HR thấy phạm vi được giao.' },
    { title: 'Có dấu vết', text: 'Xem dữ liệu nhạy cảm, đổi cấu hình, sửa ô lương đều được ghi lại; nhật ký xem dữ liệu chỉ ghi thêm.' },
  ],

  layersEyebrow: 'Các lớp bảo vệ',
  layersTitle: 'Bảy lớp bảo vệ trong HROnline',
  layersLead: 'Các cơ chế dưới đây có trong mã nguồn HrOnline 2.0. Mục nào cần doanh nghiệp bật hoặc cấu hình được ghi rõ.',
  techDetails: 'Chi tiết kỹ thuật (dành cho bộ phận CNTT)',
  layers: [
    { icon: 'identity', title: 'Danh tính & đăng nhập', summary: 'Xác thực hai lớp, SSO, giới hạn nơi và giờ đăng nhập.', plain: 'Có mật khẩu của nhân viên, kẻ gian vẫn khó đăng nhập.', items: [
      'Mật khẩu băm PBKDF2 210.000 vòng; giới hạn tần suất và khóa tài khoản khi đăng nhập sai nhiều lần',
      'Xác thực hai lớp bằng ứng dụng TOTP, có thể bắt buộc theo nhóm người dùng; OTP qua e-mail',
      'Đăng nhập máy tính bằng mã QR quét từ điện thoại: mã dùng một lần, hiệu lực 30–600 giây, máy chủ chỉ lưu mã băm',
      'Đăng nhập một lần (SSO) bằng tài khoản Google hoặc Microsoft',
      'Giới hạn đăng nhập theo địa chỉ IP và khung giờ; quản lý phiên và nhật ký đăng nhập',
      'Mã truy cập sống tối đa 15 phút; mã làm mới nằm trong cookie HttpOnly, SameSite=Strict và được xoay vòng',
      'Khóa tài khoản hoặc cho thôi việc làm mất quyền truy cập trong khoảng 30 giây',
    ] },
    { icon: 'access', title: 'Phân quyền theo phạm vi dữ liệu', summary: 'Đúng người, đúng chức năng, đúng nhân viên.', plain: 'Mỗi người chỉ thấy những nhân viên và chức năng được giao.', items: [
      'Phân quyền theo menu và thao tác (xem, thêm, sửa, xóa, duyệt, xuất…) cho từng nhóm người dùng',
      'Phạm vi dữ liệu: Toàn quyền / Quản lý / Cá nhân, áp dụng thống nhất qua một hàm lọc nhân viên ở cơ sở dữ liệu',
      'Mọi điểm truy cập có mã bản ghi đều lọc theo doanh nghiệp và phạm vi nhân viên',
      'Báo cáo tổng hợp tự che số tiền khi nhóm có dưới 3 người, tránh suy ra lương cá nhân',
      'Quyền thay đổi có hiệu lực ngay nhờ cơ chế phiên bản quyền',
    ] },
    { icon: 'data', title: 'Cách ly doanh nghiệp trong cơ sở dữ liệu', summary: 'Row-Level Security trên mọi bảng có dữ liệu doanh nghiệp.', plain: 'Dữ liệu công ty này không thể đọc hay ghi sang công ty khác.', items: [
      'SQL Server Row-Level Security với cả FILTER và BLOCK predicate trên mọi bảng có mã doanh nghiệp (727 bảng tại lần rà soát gần nhất)',
      'Kiểm thử tự động mỗi lần build bảo đảm bảng mới không quên chính sách RLS',
      'Mã doanh nghiệp lấy từ phiên đăng nhập đã ký, không lấy từ tham số trình duyệt gửi lên',
      'Truy vấn dùng tham số; khóa lạc quan (row version) chống ghi đè khi hai người cùng sửa',
      'Bản On Cloud: mỗi doanh nghiệp truy cập qua tên miền riêng dạng congty.hronline.vn',
    ] },
    { icon: 'monitor', title: 'Nhật ký & kiểm soát', summary: 'Ai xem gì, ai đổi gì đều được ghi lại.', plain: 'Xem bảng lương hay giấy tờ tùy thân đều để lại dấu vết.', items: [
      'Nhật ký xem dữ liệu nhạy cảm, chỉ ghi thêm, không sửa được',
      'Nhật ký thay đổi cấu hình hệ thống',
      'Lịch sử chỉnh sửa từng ô trên bảng lương: ai sửa, lúc nào, giá trị trước và sau',
      'Phê duyệt nhiều cấp cho đơn từ, bảng lương và các nghiệp vụ quan trọng',
    ] },
    { icon: 'app', title: 'Ứng dụng, API & tệp', summary: 'Chặn các lỗi phổ biến của ứng dụng web.', plain: 'Tệp độc hại và các kiểu tấn công web phổ biến bị chặn trước khi vào hệ thống.', items: [
      'Content-Security-Policy và các tiêu đề bảo mật; giới hạn tần suất cho API',
      'Tệp tải lên tối đa 20 MB, chặn SVG và HTML; liên kết tải có chữ ký và hết hạn sau 1 giờ',
      'Quét virus bằng ClamAV cho tệp tải lên (khi doanh nghiệp cài dịch vụ ClamAV)',
      'Chặn gọi ra mạng nội bộ (SSRF) cho các kết nối đi ra',
      'Khóa API của đối tác và nhà cung cấp AI được mã hóa khi lưu',
      'Webhook gửi đi có chữ ký HMAC để hệ thống nhận kiểm tra nguồn gốc',
    ] },
    { icon: 'ai', title: 'Giới hạn cho AI', summary: 'AI đề xuất, con người quyết định.', plain: 'AI không bao giờ tự duyệt, ký, chi tiền hay đổi lương.', items: [
      'Bốn mức chạy cho mỗi Agent: Tắt / Hỗ trợ / Bán tự động / Tự động; mặc định cần người duyệt',
      'Ở mức Tự động, Agent chỉ tự gửi nhắc việc nội bộ rủi ro thấp; đề xuất tạo công việc luôn chờ người duyệt',
      'Phát hiện vấn đề chạy bằng quy tắc, không cần khóa AI; AI chỉ viết tóm tắt (tùy chọn) từ số liệu tổng hợp',
      'Agent chạy bằng phạm vi dữ liệu của người phụ trách; mở lại sau dừng khẩn cấp phải xác thực lại',
      'Agent không phê duyệt, ký, thanh toán, đổi lương hay hợp đồng, xóa dữ liệu hoặc gửi ra bên ngoài',
      'Nút dừng khẩn cấp tắt toàn bộ Agent ngay lập tức',
      'AI Gateway: doanh nghiệp tự chọn nhà cung cấp và dùng khóa riêng (BYOK), đặt ngân sách và hạn mức; nhật ký cuộc gọi không lưu nội dung',
    ] },
    { icon: 'ops', title: 'Vận hành & phát triển an toàn', summary: 'Quét bảo mật tự động, sao lưu có kế hoạch.', plain: 'Mỗi thay đổi mã nguồn được quét bảo mật trước khi phát hành.', items: [
      'Quy trình CI chạy kiểm thử, CodeQL, Semgrep, gitleaks, kiểm tra gói phụ thuộc và ZAP baseline',
      'Khuyến nghị vận hành: sao lưu SQL Server hằng ngày, giữ 35 ngày, mã hóa bản sao lưu và diễn tập khôi phục mỗi quý',
      'Quy trình ứng phó sự cố có tài liệu: khoanh vùng, khóa tài khoản, thu hồi phiên, xoay khóa',
      'Bản On Premise chạy trên Windows Server và IIS của doanh nghiệp; dữ liệu nằm trên máy chủ doanh nghiệp quản lý',
    ] },
  ],

  verifyTitle: 'Đã kiểm chứng như thế nào',
  verifyLead: 'Bảo mật được rà soát bằng đọc mã, công cụ quét tĩnh và kiểm thử hồi quy trên mã nguồn HrOnline 2.0.',
  verifyStats: [
    { value: '727', label: 'bảng có dữ liệu doanh nghiệp, 100% có chính sách Row-Level Security' },
    { value: '4', label: 'mức chạy cho AI Agent, mặc định chờ con người duyệt' },
    { value: '15′', label: 'thời gian sống tối đa của mã truy cập' },
    { value: '6', label: 'công cụ kiểm tra bảo mật trong quy trình CI' },
  ],
  verifyItems: [
    'Rà soát bảo mật theo mô hình STRIDE cho các ranh giới tin cậy: Internet, trình duyệt, API, cơ sở dữ liệu, đối tác',
    'Kiểm thử tự động bảo đảm mọi bảng có mã doanh nghiệp đều có RLS',
    'Quét endpoint thiếu xác thực, chuỗi SQL nội suy và HTML thô',
    'Các phát hiện được xếp mức độ và theo dõi đến khi sửa xong',
  ],
  verifyNote: 'Đây là rà soát nội bộ, không phải chứng nhận của bên thứ ba. HROnline chưa công bố chứng nhận ISO 27001 hay SOC 2.',

  openTitle: 'Những điểm chúng tôi công khai còn hạn chế',
  open: [
    'Chưa có kiểm thử xâm nhập độc lập do bên thứ ba thực hiện.',
    'Quét virus tệp tải lên cần doanh nghiệp cài dịch vụ ClamAV trên máy chủ.',
    'Chat thời gian thực khi chạy nhiều máy chủ cần cấu hình sticky session.',
    'Xác thực hai lớp là tùy chọn theo nhóm; chúng tôi khuyến nghị bắt buộc cho quản trị viên và HR tiền lương.',
  ],

  sharedTitle: 'Trách nhiệm của doanh nghiệp khi chạy On Premise',
  sharedLead: 'Với bản cài trên máy chủ riêng, một số lớp bảo vệ thuộc về đội vận hành của doanh nghiệp. Đội HROnline hướng dẫn và kiểm tra cùng khi triển khai.',
  shared: [
    'Tường lửa, cập nhật hệ điều hành, chứng chỉ TLS và quyền truy cập máy chủ',
    'Lịch sao lưu, nơi lưu bản sao lưu và diễn tập khôi phục định kỳ',
    'Quản lý khóa bí mật của hệ thống và tài khoản quản trị',
    'Chính sách mật khẩu, xác thực hai lớp và rà soát quyền người dùng định kỳ',
  ],
  architectureLink: 'Xem kiến trúc công nghệ',
  privacyLink: 'Chính sách bảo mật thông tin của website',
  shots: ['securitySettings', 'roles', 'auditLog'],

  faqTitle: 'Câu hỏi thường gặp về bảo mật',
  faq: [
    { q: 'Dữ liệu của doanh nghiệp được lưu ở đâu?', a: 'Với On Cloud, dữ liệu nằm trên hạ tầng HROnline và được cách ly theo doanh nghiệp bằng Row-Level Security. Với On Premise, cơ sở dữ liệu và tệp nằm trên máy chủ do doanh nghiệp quản lý.' },
    { q: 'Quản lý có xem được lương của nhân viên ngoài đơn vị mình không?', a: 'Không. Phạm vi dữ liệu Toàn quyền / Quản lý / Cá nhân được áp dụng ở máy chủ; việc xem dữ liệu nhạy cảm được ghi nhật ký.' },
    { q: 'AI có tự duyệt đơn hay đổi lương được không?', a: 'Không. AI Agent chỉ đề xuất; phê duyệt, ký, thanh toán, đổi lương hay hợp đồng luôn do con người. Có nút dừng khẩn cấp cho toàn bộ Agent.' },
    { q: 'HROnline đã có chứng nhận bảo mật chưa?', a: 'Chưa. Các nội dung trên trang này đến từ mã nguồn và rà soát nội bộ. Khi có chứng nhận hoặc kiểm thử độc lập, chúng tôi sẽ công bố tại đây.' },
  ],
};

export const architecture: ArchitectureContent = {
  metaTitle: 'Kiến trúc công nghệ HROnline – .NET 8, SQL Server, On Cloud & On Premise | HROnline',
  metaDescription: 'Kiến trúc HROnline: React, ASP.NET Core 8, SQL Server với Row-Level Security, triển khai On Cloud đa doanh nghiệp hoặc On Premise trên IIS, AI Gateway và tích hợp qua webhook / API.',
  eyebrow: 'Kiến trúc công nghệ',
  title: 'Một nền tảng, một cơ sở dữ liệu, hai cách triển khai.',
  lead: 'HROnline dùng các công nghệ phổ biến, được hỗ trợ lâu dài của Microsoft và React. Doanh nghiệp chọn On Cloud hoặc cài On Premise trên máy chủ riêng – cùng một mã nguồn, cùng tính năng.',

  diagramTitle: 'Yêu cầu đi qua hệ thống như thế nào',
  diagramLead: 'Bốn chặng, mỗi chặng có kiểm soát riêng.',
  diagramAria: 'Sơ đồ bốn chặng: người dùng, cổng vào, máy chủ ứng dụng, cơ sở dữ liệu',
  blocks: [
    { icon: 'users', step: '1', title: 'Người dùng', text: 'Nhân viên, quản lý, HR trên trình duyệt máy tính hoặc giao diện điện thoại.', tech: 'React, TypeScript' },
    { icon: 'gate', step: '2', title: 'Cổng vào', text: 'Kết nối mã hóa HTTPS, tiêu đề bảo mật, giới hạn tần suất.', tech: 'IIS / reverse proxy, TLS' },
    { icon: 'server', step: '3', title: 'Máy chủ HROnline', text: 'Kiểm tra quyền theo chức năng và phạm vi nhân viên ở mọi thao tác.', tech: 'ASP.NET Core 8, Dapper' },
    { icon: 'database', step: '4', title: 'Dữ liệu', text: 'Một cơ sở dữ liệu thống nhất cho mọi phân hệ, cách ly doanh nghiệp bằng RLS.', tech: 'Microsoft SQL Server' },
  ],
  shieldTitle: 'Lớp bảo vệ bao quanh cả 4 chặng',
  shield: [
    { icon: 'log', text: 'Nhật ký xem dữ liệu nhạy cảm, đổi cấu hình và sửa bảng lương' },
    { icon: 'key', text: 'Xác thực hai lớp, SSO, giới hạn IP và khung giờ' },
    { icon: 'backup', text: 'Kế hoạch sao lưu hằng ngày và diễn tập khôi phục' },
    { icon: 'test', text: 'Kiểm thử và quét bảo mật tự động trong CI' },
  ],
  connectTitle: 'Kết nối với hệ thống khác',
  connects: [
    { title: 'Máy chấm công ZKTeco', text: 'Đẩy dữ liệu tự động (ADMS) hoặc nhập tệp' },
    { title: 'Excel, Word, PDF', text: 'Nhập / xuất dữ liệu, mẫu in, tệp chuyển khoản ngân hàng' },
    { title: 'Google, Microsoft', text: 'Đăng nhập một lần, Google Calendar, e-mail SMTP' },
    { title: 'Webhook & REST API', text: 'Có chữ ký HMAC để hệ thống nhận kiểm tra nguồn gốc' },
    { title: 'AI: OpenAI, Anthropic, Gemini, Azure OpenAI', text: 'Do doanh nghiệp chọn và cấp khóa' },
  ],

  assurancesTitle: '6 điều giúp bạn yên tâm',
  assurancesLead: 'Tóm tắt những gì kiến trúc HROnline đảm bảo – chi tiết ở trang Bảo mật hệ thống.',
  assurances: [
    { icon: 'home', title: 'Chọn nơi đặt dữ liệu', text: 'On Cloud trên hạ tầng HROnline hoặc cài On Premise trên máy chủ của doanh nghiệp.' },
    { icon: 'eye', title: 'Ai thấy gì, đã định rõ', text: 'Quyền theo chức năng và phạm vi Toàn quyền / Quản lý / Cá nhân.' },
    { icon: 'key', title: 'Đăng nhập an toàn', text: 'Xác thực hai lớp, SSO Google / Microsoft, đăng nhập bằng mã QR dùng một lần.' },
    { icon: 'log', title: 'Thay đổi có dấu vết', text: 'Lịch sử sửa từng ô lương, nhật ký cấu hình và nhật ký xem dữ liệu.' },
    { icon: 'radar', title: 'Đa ngôn ngữ, đa pháp nhân', text: 'Giao diện tiếng Việt, Anh, Nhật, Trung, Khmer; nhiều công ty trên một hệ thống.' },
    { icon: 'ai', title: 'AI không tự quyết', text: 'Agent chỉ đề xuất; con người duyệt, ký và chi tiền.' },
  ],

  numbersTitle: 'Nền tảng trong con số',
  numbersNote: 'Đếm trên mã nguồn HrOnline 2.0.',
  numbers: [
    { value: '23', label: 'phân hệ trên một cơ sở dữ liệu' },
    { value: '14', label: 'AI Agent nghiệp vụ nhân sự' },
    { value: '85', label: 'mẫu tự động hóa dựng sẵn' },
    { value: '5', label: 'ngôn ngữ giao diện' },
  ],

  stackTitle: 'Nền tảng công nghệ',
  stackLead: 'Công nghệ phổ biến, được hỗ trợ lâu dài – doanh nghiệp dễ tìm người vận hành.',
  stack: [
    { label: 'Giao diện', items: 'React, TypeScript – trình duyệt máy tính và giao diện điện thoại riêng' },
    { label: 'Máy chủ ứng dụng', items: 'Microsoft ASP.NET Core 8, Dapper' },
    { label: 'Cơ sở dữ liệu', items: 'Microsoft SQL Server, Row-Level Security theo doanh nghiệp' },
    { label: 'On Cloud', items: 'Đa doanh nghiệp, mỗi công ty một tên miền riêng' },
    { label: 'On Premise', items: 'Windows Server 2016 trở lên, IIS; hỗ trợ chạy nhiều máy chủ' },
    { label: 'AI', items: 'AI Gateway: OpenAI, Anthropic, Gemini, Azure OpenAI hoặc máy chủ AI riêng được cho phép' },
  ],

  notesTitle: 'Lưu ý',
  notes: [
    'Thông báo đẩy (FCM) đã có bộ gửi nhưng tắt mặc định.',
    'Ký số hỗ trợ USB token và bộ chuyển đổi ký từ xa; chưa tích hợp sẵn nhà cung cấp chữ ký số (CA).',
    'Nộp hồ sơ BHXH, thuế qua iVAN / T-VAN đang trong lộ trình.',
  ],
  securityLink: 'Xem chi tiết bảo mật hệ thống',
  shots: ['appLauncher', 'aiGateway', 'automation'],

  faqTitle: 'Câu hỏi thường gặp',
  faq: [
    { q: 'Doanh nghiệp cần chuẩn bị hạ tầng gì cho On Premise?', a: 'Máy chủ Windows Server 2016 trở lên với IIS và SQL Server. Đội HROnline khảo sát và đề xuất cấu hình trước khi triển khai.' },
    { q: 'On Cloud và On Premise có khác tính năng không?', a: 'Không. Hai hình thức dùng cùng một mã nguồn; khác nhau ở nơi đặt dữ liệu, cách thanh toán và trách nhiệm vận hành máy chủ.' },
    { q: 'Có kết nối được phần mềm khác không?', a: 'Có, qua REST API và webhook có chữ ký HMAC, cùng nhập / xuất Excel. Phạm vi tích hợp được báo giá theo từng hệ thống.' },
  ],
};
