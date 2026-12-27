// Trang “Bảo mật hệ thống” và “Kiến trúc công nghệ”.
// Chỉ mô tả ở mức nguyên tắc và phân hệ (BRIEF_V3: danh mục tính năng của hệ thống thật đang được rà soát lại).
// Không nêu chứng nhận (ISO, SOC 2), không nêu con số kỹ thuật, không công bố cấu hình / hạ tầng.
import type { FeatureItem, FeatureStatus } from '../types';
export type ControlIcon = 'login' | 'scope' | 'approval' | 'history' | 'files' | 'ai';
export interface Faq { q: string; a: string }
export interface TitledText { title: string; text: string }
export interface StatusText extends TitledText { status?: FeatureStatus }

export interface SecurityContent {
  metaTitle: string; metaDescription: string; eyebrow: string; title: string; lead: string; note: string;
  risksEyebrow: string; risksTitle: string; risksLead: string; risks: TitledText[];
  controlsEyebrow: string; controlsTitle: string; controlsLead: string; controls: { icon: ControlIcon; title: string; text: string; points: (string | FeatureItem)[] }[];
  scopeEyebrow: string; scopeTitle: string; scopeLead: string; scope: { role: string; sees: string; not: string }[];
  lawEyebrow: string; lawTitle: string; lawText: string; lawPoints: string[]; lawNote: string;
  sharedTitle: string; sharedLead: string; vendorTitle: string; vendor: string[]; customerTitle: string; customer: string[];
  checklistEyebrow: string; checklistTitle: string; checklistLead: string; checklist: string[];
  architectureLink: string; privacyLink: string; faqTitle: string; faq: Faq[];
}

export interface ArchitectureContent {
  metaTitle: string; metaDescription: string; eyebrow: string; title: string; lead: string;
  flowEyebrow: string; flowTitle: string; flowLead: string; flow: TitledText[];
  dataEyebrow: string; dataTitle: string; dataLead: string; data: TitledText[];
  deployEyebrow: string; deployTitle: string; deployLead: string; compareHead: [string, string, string]; compare: { label: string; cloud: string; prem: string }[];
  connectEyebrow: string; connectTitle: string; connectLead: string; connects: StatusText[]; connectNote: string;
  evalEyebrow: string; evalTitle: string; evalLead: string; evalSteps: TitledText[];
  securityLink: string; faqTitle: string; faq: Faq[];
}

export const security: SecurityContent = {
  metaTitle: 'Bảo mật dữ liệu nhân sự – phân quyền, phê duyệt, lịch sử thay đổi | HROnline',
  metaDescription: 'Cách HROnline bảo vệ hồ sơ, hợp đồng và bảng lương: phân quyền theo vai trò và phạm vi dữ liệu, quy trình duyệt, lịch sử thay đổi, AI chỉ đề xuất. Kèm danh sách câu hỏi bộ phận CNTT nên hỏi.',
  eyebrow: 'Bảo mật hệ thống',
  title: 'Dữ liệu nhân sự chỉ đến đúng người, mỗi thay đổi đều có dấu vết',
  lead: 'Bảng lương, hợp đồng và giấy tờ tùy thân là dữ liệu nhạy cảm nhất của doanh nghiệp. HROnline giới hạn ai được xem, ai được sửa, ai được duyệt – và ghi lại những gì đã xảy ra.',
  note: 'Trang này mô tả nguyên tắc và cơ chế ở mức phân hệ. Tài liệu kỹ thuật chi tiết được cung cấp cho bộ phận CNTT của doanh nghiệp trong quá trình đánh giá. HROnline không công bố chứng nhận bảo mật của bên thứ ba trên trang này.',

  risksEyebrow: 'Rủi ro thường gặp', risksTitle: 'Dữ liệu nhân sự thường lộ ở những chỗ rất đời thường',
  risksLead: 'Phần lớn sự cố không đến từ tấn công phức tạp mà từ cách dữ liệu được chia sẻ hằng ngày.',
  risks: [
    { title: 'Bảng lương gửi qua e-mail và Excel', text: 'Một tệp lương gửi nhầm người hoặc lưu trên máy cá nhân là đủ để cả công ty biết thu nhập của nhau.' },
    { title: 'Quyền rộng hơn công việc', text: 'Quản lý xem được hồ sơ của phòng khác, nhân viên đã nghỉ vẫn đăng nhập được vì không ai thu hồi tài khoản.' },
    { title: 'Không biết ai đã sửa', text: 'Một ô lương, một ngày công bị đổi mà không có lịch sử – khi có khiếu nại, không ai chứng minh được điều gì.' },
  ],

  controlsEyebrow: 'Cơ chế bảo vệ', controlsTitle: 'Sáu lớp kiểm soát trong vận hành hằng ngày',
  controlsLead: 'Mỗi lớp trả lời một câu hỏi: ai đang đăng nhập, người đó được thấy gì, ai quyết định và chuyện gì đã xảy ra.',
  controls: [
    { icon: 'login', title: 'Đăng nhập có kiểm soát', text: 'Mỗi người một tài khoản; tài khoản của người nghỉ việc được khóa theo quy trình thôi việc.', points: ['Chính sách mật khẩu do doanh nghiệp đặt', 'OTP qua email (tùy chọn)', 'Đăng nhập bằng QR từ điện thoại', 'Đăng nhập bằng Google (tùy chọn)', { text: 'Đăng nhập bằng Microsoft', status: 'setup' }, 'Nhật ký hoạt động và quản lý thiết bị'] },
    { icon: 'scope', title: 'Phân quyền theo vai trò và phạm vi', text: 'Quyền gồm hai phần: được làm chức năng gì và được thấy những nhân viên nào.', points: ['Quyền theo chức năng: xem, thêm, sửa, duyệt, xuất', 'Phạm vi dữ liệu: bản thân, đơn vị phụ trách, toàn công ty', 'Quyền xem lương tách riêng khỏi quyền xem hồ sơ'] },
    { icon: 'approval', title: 'Quyết định đi qua quy trình duyệt', text: 'Đơn từ, bảng công, bảng lương và thay đổi hồ sơ quan trọng cần người có thẩm quyền duyệt.', points: ['Quy trình duyệt nhiều cấp theo sơ đồ tổ chức', 'Không tự duyệt cho chính mình', 'Bảng lương được khóa sau khi chốt'] },
    { icon: 'history', title: 'Lịch sử thay đổi', text: 'Thay đổi trên hồ sơ, công, lương và cấu hình được ghi lại: ai, lúc nào, trước và sau.', points: ['Truy vết khi có khiếu nại', 'Dữ liệu chứng minh khi kiểm tra, thanh tra', 'Bảng giám sát có cảnh báo theo tài khoản và IP', 'Chặn IP (tùy chọn, mặc định tắt)'] },
    { icon: 'files', title: 'Giấy tờ và tệp đính kèm', text: 'CCCD, bằng cấp, hợp đồng nằm trong hồ sơ nhân viên với cùng quy tắc phân quyền, thay vì thư mục dùng chung.', points: ['Phiếu lương xem trên ứng dụng, không cần gửi tệp', 'Xuất dữ liệu theo quyền', 'Tệp tải lên được kiểm tra tệp nguy hiểm'] },
    { icon: 'ai', title: 'AI chỉ đề xuất', text: '20 AI Agent đọc dữ liệu trong quyền của người dùng và tạo đề xuất; con người quyết định. Không agent nào tự duyệt, ký, chi tiền hay sửa lương.', points: ['Bật, tắt theo từng công ty; mặc định tắt', 'Mỗi đề xuất dẫn về phiếu gốc và được ghi nhật ký', 'Phép tính do hệ thống làm, AI chỉ diễn giải', 'Số CCCD và số tài khoản được che trước khi gửi ra dịch vụ AI'] },
  ],

  scopeEyebrow: 'Ai thấy gì', scopeTitle: 'Cùng một hệ thống, mỗi vai trò một góc nhìn',
  scopeLead: 'Ví dụ một cấu hình phổ biến; doanh nghiệp tự điều chỉnh theo sơ đồ tổ chức của mình.',
  scope: [
    { role: 'Nhân viên', sees: 'Hồ sơ, công, phép và phiếu lương của chính mình', not: 'Dữ liệu của đồng nghiệp' },
    { role: 'Quản lý trực tiếp', sees: 'Công, đơn từ, đánh giá của đơn vị mình phụ trách', not: 'Lương của nhân viên, trừ khi được cấp riêng' },
    { role: 'Chuyên viên nhân sự', sees: 'Hồ sơ, hợp đồng, bảo hiểm trong phạm vi được giao', not: 'Đơn vị ngoài phạm vi, cấu hình hệ thống' },
    { role: 'Phụ trách tiền lương', sees: 'Bảng lương và báo cáo lương được giao', not: 'Thay đổi bảng lương đã khóa' },
  ],

  lawEyebrow: 'Dữ liệu cá nhân', lawTitle: 'Dữ liệu người lao động là dữ liệu cá nhân',
  lawText: 'Luật Bảo vệ dữ liệu cá nhân 2025 (Luật số 91/2025/QH15) có hiệu lực từ 01/01/2026. Doanh nghiệp – bên quyết định mục đích xử lý dữ liệu nhân viên – cần biết dữ liệu nằm ở đâu, ai được tiếp cận và vì sao.',
  lawPoints: [
    'Gom dữ liệu nhân sự về một nơi thay vì nhiều tệp và hộp thư',
    'Giới hạn tiếp cận theo vai trò, đúng mục đích công việc',
    'Có lịch sử để trả lời câu hỏi “ai đã xem, ai đã sửa”',
  ],
  lawNote: 'Thông tin tham khảo, không thay thế tư vấn pháp lý. Nghĩa vụ cụ thể của doanh nghiệp cần đối chiếu văn bản hướng dẫn hiện hành.',

  sharedTitle: 'Trách nhiệm hai bên',
  sharedLead: 'Bảo mật là việc của cả nhà cung cấp và doanh nghiệp. Phân chia cụ thể khác nhau giữa On Cloud và On Premise và được ghi trong hợp đồng.',
  vendorTitle: 'HROnline',
  vendor: ['Phát triển và cập nhật phần mềm, sửa lỗi bảo mật', 'Vận hành hạ tầng và sao lưu với bản On Cloud', 'Hướng dẫn cấu hình phân quyền khi triển khai', 'Hỗ trợ khi có sự cố'],
  customerTitle: 'Doanh nghiệp',
  customer: ['Cấp và thu hồi tài khoản đúng người, đúng lúc', 'Rà soát quyền định kỳ, nhất là quyền xem lương', 'Bảo vệ thiết bị và mật khẩu của người dùng', 'Với On Premise: máy chủ, mạng, sao lưu và cập nhật hệ điều hành'],

  checklistEyebrow: 'Dành cho bộ phận CNTT', checklistTitle: 'Những câu nên hỏi bất kỳ nhà cung cấp phần mềm nhân sự nào',
  checklistLead: 'Chúng tôi trả lời từng câu bằng văn bản trong quá trình đánh giá. Bạn cũng có thể dùng danh sách này để so sánh các nhà cung cấp.',
  checklist: [
    'Dữ liệu được lưu ở đâu, ai trong phía nhà cung cấp được tiếp cận?',
    'Phân quyền có tách được “thấy chức năng” và “thấy nhân viên nào” không?',
    'Quyền xem lương có tách riêng được không?',
    'Thay đổi nào được ghi lịch sử, lưu bao lâu, ai xem được?',
    'Sao lưu bao lâu một lần, khôi phục thế nào, đã diễn tập chưa?',
    'Khi chấm dứt hợp đồng, dữ liệu được xuất trả và xoá thế nào?',
    'AI (nếu có) đọc dữ liệu gì, gửi đi đâu, có tắt được không?',
    'Quy trình thông báo và xử lý khi có sự cố là gì?',
  ],
  architectureLink: 'Xem kiến trúc và cách triển khai',
  privacyLink: 'Chính sách bảo mật thông tin của website',
  faqTitle: 'Câu hỏi thường gặp về bảo mật',
  faq: [
    { q: 'Quản lý có xem được lương của nhân viên không?', a: 'Chỉ khi được cấp quyền. Quyền xem lương được cấu hình riêng với quyền xem hồ sơ hay duyệt đơn, và giới hạn theo phạm vi đơn vị.' },
    { q: 'Dữ liệu của doanh nghiệp được lưu ở đâu?', a: 'Với On Cloud, dữ liệu nằm trên hạ tầng do HROnline vận hành. Với On Premise, dữ liệu nằm trên máy chủ do doanh nghiệp quản lý. Chi tiết được trình bày trong buổi đánh giá kỹ thuật.' },
    { q: 'AI có tự đổi dữ liệu nhân sự không?', a: 'Không. AI Agent chỉ tạo đề xuất; phê duyệt, ký, thanh toán, đổi lương hay hợp đồng luôn do con người. Doanh nghiệp có thể không bật AI.' },
    { q: 'HROnline có chứng nhận bảo mật không?', a: 'Trang này không công bố chứng nhận của bên thứ ba. Bộ phận CNTT của bạn có thể yêu cầu tài liệu kỹ thuật và trao đổi trực tiếp với đội kỹ thuật trong quá trình đánh giá.' },
  ],
};

export const architecture: ArchitectureContent = {
  metaTitle: 'Kiến trúc HROnline – một nguồn dữ liệu, On Cloud hoặc On Premise | HROnline',
  metaDescription: 'Cách HROnline tổ chức dữ liệu nhân sự: mọi phân hệ dùng chung một nguồn dữ liệu, kiểm tra quyền ở mọi thao tác, triển khai On Cloud hoặc On Premise, kết nối máy chấm công và hệ thống khác.',
  eyebrow: 'Kiến trúc công nghệ',
  title: 'Một nguồn dữ liệu cho mọi nghiệp vụ nhân sự, hai cách triển khai',
  lead: 'Hồ sơ nhập một lần được dùng cho chấm công, tính lương, bảo hiểm, thuế và báo cáo. Doanh nghiệp chọn dùng On Cloud hoặc cài On Premise trên máy chủ riêng.',

  flowEyebrow: 'Luồng xử lý', flowTitle: 'Một thao tác đi qua hệ thống như thế nào',
  flowLead: 'Ví dụ: nhân viên gửi đơn nghỉ phép trên điện thoại.',
  flow: [
    { title: 'Người dùng thao tác', text: 'Trên trình duyệt máy tính hoặc ứng dụng di động; kết nối được mã hóa.' },
    { title: 'Kiểm tra quyền', text: 'Hệ thống kiểm tra người này được làm thao tác này, trên nhân viên này.' },
    { title: 'Quy trình duyệt', text: 'Đơn đi theo luồng duyệt đã cấu hình; quản lý nhận thông báo và quyết định.' },
    { title: 'Cập nhật dữ liệu chung', text: 'Đơn đã duyệt cập nhật bảng công, số dư phép và dữ liệu tính lương; lịch sử được ghi lại.' },
  ],

  dataEyebrow: 'Một nguồn dữ liệu', dataTitle: 'Nhập một lần, các phân hệ dùng chung',
  dataLead: 'Khi các phân hệ đọc cùng một dữ liệu, con số trên báo cáo khớp với con số trên bảng lương.',
  data: [
    { title: 'Hồ sơ và hợp đồng', text: 'Là gốc cho mọi phân hệ: phòng ban, chức danh, mức lương, người phụ thuộc.' },
    { title: 'Công, ca và đơn từ', text: 'Dữ liệu máy chấm công và đơn đã duyệt cùng đổ vào bảng công.' },
    { title: 'Lương, BHXH và thuế', text: 'Tính từ bảng công đã chốt và hồ sơ, không nhập lại từ Excel.' },
    { title: 'Báo cáo', text: 'Đọc trực tiếp từ dữ liệu vận hành, theo phạm vi quyền của người xem.' },
  ],

  deployEyebrow: 'Triển khai', deployTitle: 'On Cloud hay On Premise',
  deployLead: 'Cùng các phân hệ nghiệp vụ; khác nhau ở nơi đặt dữ liệu và ai vận hành máy chủ.',
  compareHead: ['', 'On Cloud', 'On Premise'],
  compare: [
    { label: 'Dữ liệu nằm ở', cloud: 'Hạ tầng do HROnline vận hành', prem: 'Máy chủ do doanh nghiệp quản lý' },
    { label: 'Vận hành máy chủ, sao lưu', cloud: 'HROnline', prem: 'Đội CNTT doanh nghiệp, HROnline hướng dẫn' },
    { label: 'Cập nhật phiên bản', cloud: 'HROnline cập nhật', prem: 'Theo lịch thống nhất với doanh nghiệp' },
    { label: 'Phù hợp khi', cloud: 'Muốn bắt đầu nhanh, không có đội vận hành máy chủ', prem: 'Có quy định giữ dữ liệu nội bộ hoặc đội CNTT riêng' },
    { label: 'Báo giá', cloud: 'Liên hệ báo giá', prem: 'Liên hệ báo giá' },
  ],

  connectEyebrow: 'Kết nối', connectTitle: 'Kết nối với thiết bị và hệ thống đang dùng',
  connectLead: 'Phạm vi kết nối cụ thể được xác nhận khi khảo sát hiện trạng.',
  connects: [
    { title: 'Máy chấm công', text: 'Lấy dữ liệu từ máy chấm công (tuỳ thiết bị) hoặc nhập tệp.', status: 'setup' },
    { title: 'Excel', text: 'Nhập dữ liệu ban đầu, xuất báo cáo và bảng tính.' },
    { title: 'Ngân hàng', text: 'Xuất tệp chi lương theo mẫu ngân hàng của doanh nghiệp.' },
    { title: 'E-mail và ứng dụng di động', text: 'Thông báo phê duyệt, phiếu lương, nhắc việc.' },
    { title: 'Hệ thống khác', text: 'Kế toán, ERP: trao đổi dữ liệu theo phương án được thống nhất khi triển khai.' },
  ],
  connectNote: 'Danh sách thiết bị và hệ thống tương thích được xác nhận trong buổi khảo sát.',

  evalEyebrow: 'Đánh giá kỹ thuật', evalTitle: 'Đội CNTT của bạn đánh giá thế nào',
  evalLead: 'Một quy trình ngắn để bộ phận CNTT có đủ thông tin trước khi doanh nghiệp quyết định.',
  evalSteps: [
    { title: 'Khảo sát hiện trạng', text: 'Số nhân viên, máy chấm công, hệ thống đang dùng, yêu cầu về nơi đặt dữ liệu.' },
    { title: 'Tài liệu kỹ thuật', text: 'HROnline gửi mô tả kiến trúc, yêu cầu hạ tầng (với On Premise) và trả lời bảng câu hỏi bảo mật.' },
    { title: 'Dùng thử với dữ liệu mẫu', text: 'Cấu hình phân quyền, quy trình duyệt và xem thử báo cáo trên môi trường demo.' },
    { title: 'Kế hoạch triển khai', text: 'Thống nhất phạm vi, lịch chuyển dữ liệu và trách nhiệm hai bên trong hợp đồng.' },
  ],
  securityLink: 'Xem chi tiết bảo mật hệ thống',
  faqTitle: 'Câu hỏi thường gặp',
  faq: [
    { q: 'On Cloud và On Premise có khác tính năng không?', a: 'Hai hình thức dùng cùng các phân hệ nghiệp vụ; khác nhau ở nơi đặt dữ liệu, cách vận hành và cập nhật. Phạm vi cụ thể được ghi trong báo giá.' },
    { q: 'Doanh nghiệp cần chuẩn bị gì cho On Premise?', a: 'Máy chủ và đội vận hành nội bộ. Yêu cầu hạ tầng cụ thể được HROnline gửi sau khảo sát, tùy quy mô nhân sự.' },
    { q: 'Có kết nối được với phần mềm kế toán hoặc ERP không?', a: 'Có thể, theo phương án được thống nhất khi triển khai (tệp trao đổi hoặc kết nối trực tiếp). Phạm vi tích hợp được báo giá theo từng hệ thống.' },
    { q: 'Chuyển dữ liệu từ Excel hoặc phần mềm cũ thế nào?', a: 'Đội triển khai cung cấp mẫu nhập, hỗ trợ làm sạch và đối chiếu dữ liệu trước khi chạy chính thức.' },
  ],
};
