import type { CategoryKey, SolutionKey, StoryKey } from '../../i18n/routes';
import type { FeatureStatus } from '../types';
import type { ShotId } from '../shots';
import type { AgentMode } from '../types';

type Item = { title: string; text: string };
type Faq = { q: string; a: string };

export const pages = {
  home: {
    metaTitle: 'HROnline – Phần mềm quản lý nhân sự tích hợp AI cho doanh nghiệp',
    metaDescription: 'HROnline quản lý toàn bộ vòng đời nhân sự: tuyển dụng, hồ sơ, chấm công, tiền lương, BHXH, thuế TNCN, đào tạo, KPI – OKR trên một nền tảng, có 14 AI Agent. SaaS hoặc On-Premise.',
    hero: {
      eyebrow: 'The Intelligent HR Management Platform',
      title: 'Quản trị nhân sự thông minh. Vận hành doanh nghiệp hiệu quả.',
      lead: 'HROnline là nền tảng HRM tích hợp AI, quản lý toàn bộ vòng đời nhân sự – từ tuyển dụng, hồ sơ, chấm công, tiền lương, đào tạo đến đánh giá hiệu suất – trên một hệ thống thống nhất.',
      proof: ['23 nhóm tính năng trên một dữ liệu', '14 AI Agent – con người phê duyệt', 'SaaS hoặc On-Premise'],
      cards: { ai: 'AI Agent đề xuất', aiText: '3 đề xuất chờ duyệt', payroll: 'Bảng lương động', payrollText: 'Công thức như Excel', attendance: 'Chấm công GPS', attendanceText: 'Đúng vị trí, đúng người' },
    },
    trusted: { title: '5.000+ doanh nghiệp đã tin dùng HROnline', lead: 'Một số doanh nghiệp đã chia sẻ câu chuyện triển khai HROnline', more: 'Xem câu chuyện khách hàng' },
    challenges: {
      eyebrow: 'Bài toán của phòng nhân sự', title: 'Khi nhân sự lớn lên, Excel và giấy tờ không theo kịp',
      lead: 'Những vấn đề HROnline được xây dựng để giải quyết – từ doanh nghiệp vài chục đến hàng nghìn nhân viên.',
      items: [
        { title: 'Dữ liệu nằm rải rác', text: 'Hồ sơ, hợp đồng, bảng công, bảng lương ở nhiều file và nhiều người giữ; số liệu không khớp, khó tra cứu lịch sử.' },
        { title: 'Chấm công – tính lương thủ công', text: 'Ca kíp, tăng ca, phép, phụ cấp, khấu trừ tính tay mỗi tháng; một ô công thức sai là cả bảng lương phải làm lại.' },
        { title: 'Quy định thay đổi liên tục', text: 'BHXH, thuế TNCN, lương tối thiểu vùng có hiệu lực theo từng thời điểm; cập nhật chậm là sai số và rủi ro pháp lý.' },
        { title: 'Phê duyệt chạy theo giấy', text: 'Đơn nghỉ phép, tăng ca, điều chuyển phải chờ chữ ký; người duyệt đi công tác là quy trình dừng lại.' },
        { title: 'Khó đo hiệu suất', text: 'KPI, OKR, năng lực đánh giá rời rạc, không gắn với đào tạo và đãi ngộ; kết quả phụ thuộc cảm tính.' },
        { title: 'Lãnh đạo thiếu số liệu', text: 'Biến động nhân sự, quỹ lương, tỷ lệ nghỉ việc chỉ có khi HR tổng hợp xong – thường là quá muộn.' },
      ] as Item[],
    },
    platform: {
      eyebrow: 'Tổng quan nền tảng', title: 'Một nền tảng cho toàn bộ vòng đời nhân sự',
      lead: 'Mỗi bước dùng chung một hồ sơ nhân viên, một quy trình duyệt, một phân quyền – dữ liệu nhập một lần, dùng ở mọi nơi.',
      stages: [
        { title: 'Tuyển dụng', text: 'Đề xuất, ứng viên, phỏng vấn, offer', key: 'recruitment' },
        { title: 'Hội nhập & hồ sơ', text: 'Hồ sơ, hợp đồng, quyết định', key: 'core-hr' },
        { title: 'Ca & chấm công', text: 'Xếp ca, GPS, máy chấm công', key: 'attendance' },
        { title: 'Lương, BHXH, thuế', text: 'Bảng lương động, kê khai', key: 'payroll' },
        { title: 'Đào tạo', text: 'E-learning, lộ trình, kỳ thi', key: 'training' },
        { title: 'Đánh giá', text: 'KPI, OKR, năng lực 360°', key: 'performance' },
        { title: 'Ghi nhận', text: 'Khen thưởng, điểm, quà', key: 'rewards' },
        { title: 'Thôi việc & bàn giao', text: 'Bàn giao việc, thu hồi tài sản', key: 'core-hr' },
      ] as { title: string; text: string; key: SolutionKey }[],
    },
    ecosystem: { eyebrow: 'Hệ sinh thái HR hoàn chỉnh', title: '23 nhóm tính năng, 5 trụ cột, một dữ liệu', lead: 'Doanh nghiệp bắt đầu với các tính năng cần nhất và mở rộng dần – không phải chuyển dữ liệu sang hệ thống khác.' },
    ai: {
      eyebrow: 'AI-first HRM · Powered by xFlow AI', title: 'AI làm phần việc kiểm tra. Con người ra quyết định.',
      lead: '14 AI Agent theo dõi hồ sơ, hợp đồng, chấm công, phép, lương, bảo hiểm, thuế, tuyển dụng, đào tạo, KPI, OKR, công việc và tài liệu – phát hiện vấn đề và tạo đề xuất chờ người có thẩm quyền duyệt.',
      points: [
        { title: 'Chỉ đề xuất, không tự quyết', text: 'Không agent nào được tự duyệt, ký, trả tiền, sửa lương – hợp đồng, xóa dữ liệu hay gửi ra ngoài.' },
        { title: 'Chạy bằng quyền của người phụ trách', text: 'Agent chỉ thấy dữ liệu trong phạm vi của người được giao phụ trách nó; có nút dừng khẩn cấp cho cả công ty.' },
        { title: 'Khóa AI của chính doanh nghiệp', text: 'AI Gateway kết nối OpenAI, Anthropic, Google Gemini, Azure OpenAI bằng khóa riêng, có ngân sách, hạn mức và nhật ký gọi.' },
      ] as Item[],
      stats: [{ value: '14', label: 'AI Agent nghiệp vụ' }, { value: '4', label: 'chế độ tự chủ' }, { value: '8', label: 'bước có nhật ký mỗi lần chạy' }],
      cta: 'Khám phá Agentic AI',
    },
    showcase: {
      eyebrow: 'Sản phẩm thật', title: 'Xem HrOnline 2.0 hoạt động', lead: 'Ảnh chụp trực tiếp từ hệ thống với dữ liệu demo giả lập. Chọn một tab để xem từng nghiệp vụ, bấm ảnh để phóng to.',
      tabs: [
        { id: 'home', label: 'Trang chủ', title: 'Mọi việc của ngày hôm nay trên một màn hình', text: 'Lối tắt, ứng dụng, lịch tuần, việc cần làm, sinh nhật và thông báo – mỗi người thấy đúng phần việc của mình.' },
        { id: 'employee360', label: 'Nhân viên 360°', title: 'Toàn bộ thông tin một nhân viên, theo quyền người xem', text: 'Hồ sơ, hợp đồng, lương – phúc lợi, chấm công – nghỉ phép, đánh giá, đào tạo, tài sản và lịch sử trong 9 tab.' },
        { id: 'payrollSheet', label: 'Tiền lương', title: 'Bảng lương động, công thức như Excel', text: 'Từ khóa và cột công thức theo mẫu, lấy công, phụ cấp, khoản phát sinh; sửa ô có lý do và lịch sử; chốt và gửi phiếu.' },
        { id: 'roster', label: 'Xếp ca', title: 'Xếp lịch ca có kiểm tra trước khi lưu', text: 'Chặn trùng giờ, ca đã đóng, kỳ công đã chốt; cảnh báo giờ làm ngày / tuần; xác nhận và công bố lịch cho nhân viên.' },
        { id: 'recruitmentPipeline', label: 'Tuyển dụng', title: 'Pipeline tuyển dụng trực quan', text: 'Đề xuất tuyển dụng có duyệt, ứng viên theo vòng, lịch phỏng vấn, phiếu đánh giá và offer.' },
        { id: 'kpiResults', label: 'KPI – OKR', title: 'Đánh giá nhiều cấp, minh bạch', text: 'Tự đánh giá, quản lý, cấp trên, 360°; xếp loại theo thang chụp lúc mở kỳ; phê duyệt và công bố.' },
        { id: 'aiAgents', label: 'AI Agent', title: 'AI Agent có chế độ và người phụ trách', text: 'Bật từng agent ở chế độ hỗ trợ, bán tự động hoặc tự động; xem lần chạy, vấn đề phát hiện và đề xuất chờ duyệt.' },
        { id: 'workflowDesigner', label: 'Quy trình duyệt', title: 'Thiết kế quy trình duyệt bằng kéo thả', text: 'Bước duyệt theo vai trò, điều kiện theo mọi trường của phiếu, ủy quyền, thông báo; kiểm tra lỗi trước khi áp dụng.' },
      ] as { id: ShotId; label: string; title: string; text: string }[],
      mobileTitle: 'Ứng dụng cho mọi nhân viên', mobileText: 'Chấm công GPS, đơn từ, phiếu lương, duyệt đơn – trên điện thoại, với cùng phân quyền và quy trình.',
    },
    workflow: {
      eyebrow: 'Trước và sau HROnline', title: 'Một đơn nghỉ phép – hai cách làm',
      beforeTitle: 'Cách làm thủ công', afterTitle: 'Trên HROnline',
      before: ['Nhân viên viết đơn giấy, hỏi HR còn bao nhiêu ngày phép', 'Đơn chờ quản lý ký; người duyệt đi công tác thì chờ tiếp', 'HR nhập tay vào file chấm công, cập nhật bảng phép', 'Cuối tháng đối chiếu lại khi tính lương – dễ sót, dễ lệch'],
      after: ['Nhân viên tạo đơn trên điện thoại, thấy ngay số dư phép', 'Quy trình duyệt tự chọn đúng người duyệt, có ủy quyền khi vắng', 'Duyệt xong, bảng công và phép năm tự cập nhật', 'Bảng lương đọc trực tiếp dữ liệu công đã chốt'],
    },
    modules: { eyebrow: 'Tính năng cốt lõi', title: 'Đủ sâu cho nghiệp vụ nhân sự Việt Nam', lead: 'Mỗi tính năng được xây trên nghiệp vụ thực tế: ca gãy, ca qua đêm, lương sản phẩm, kê khai BHXH theo đợt, thuế lũy tiến cộng dồn, quyết toán năm.',
      keys: ['core-hr', 'attendance', 'payroll', 'insurance-tax', 'recruitment', 'performance', 'workflow', 'analytics'] as SolutionKey[] },
    industries: { eyebrow: 'Giải pháp theo ngành', title: 'Cấu hình sẵn cho đặc thù từng ngành', lead: 'Sản xuất nhiều ca, chuỗi bán lẻ – F&B nhiều chi nhánh, doanh nghiệp FDI đa ngôn ngữ, xây dựng nhiều công trường…' },
    benefits: {
      eyebrow: 'Giá trị cho từng vai trò', title: 'Mỗi người trong doanh nghiệp đều nhẹ việc hơn',
      items: [
        { title: 'Ban lãnh đạo', text: 'Biến động nhân sự, quỹ lương, hiệu suất theo phòng ban trên dashboard; duyệt việc ngay trên điện thoại khi đi công tác.' },
        { title: 'Phòng nhân sự', text: 'Bớt nhập liệu và đối chiếu: công, phép, lương, BHXH, thuế liên thông; AI Agent nhắc trước khi hợp đồng hết hạn hay hồ sơ thiếu.' },
        { title: 'Quản lý trực tiếp', text: 'Xếp ca, duyệt đơn, giao việc, đánh giá KPI cho đội của mình – chỉ thấy dữ liệu trong phạm vi quản lý.' },
        { title: 'Nhân viên', text: 'Tự xem hợp đồng, phiếu lương, số dư phép; gửi đơn, chấm công, học và nhận ghi nhận trên một ứng dụng.' },
      ] as Item[],
    },
    integrations: {
      eyebrow: 'Kết nối & tích hợp', title: 'Kết nối với công cụ doanh nghiệp đang dùng',
      lead: 'Chỉ liệt kê tích hợp có trong mã nguồn HrOnline 2.0. Nhãn “Một phần” nghĩa là cần cấu hình hoặc đối tác; không có kết nối nào được giả lập.',
      items: [
        { title: 'Excel', text: 'Nhập hồ sơ, hợp đồng, dữ liệu đầu kỳ có kiểm tra thử; xuất mọi danh sách và báo cáo.', status: 'live' },
        { title: 'Mẫu Word & PDF', text: 'In hợp đồng, quyết định, hồ sơ theo mẫu Word của doanh nghiệp.', status: 'live' },
        { title: 'Máy chấm công', text: 'Máy ZKTeco và máy cùng giao thức ADMS / iclock tự đẩy dữ liệu; hoặc nhập file từ máy.', status: 'live' },
        { title: 'Email SMTP', text: 'Gửi email qua máy chủ SMTP riêng, có hàng đợi và gửi lại.', status: 'live' },
        { title: 'Google & Microsoft', text: 'Đăng nhập một lần (SSO) và đồng bộ Google Calendar.', status: 'live' },
        { title: 'Webhook & API', text: 'Webhook HTTPS ký HMAC từ Automation; API REST cho hệ thống nội bộ.', status: 'live' },
        { title: 'Nhà cung cấp AI', text: 'OpenAI, Anthropic, Google Gemini, Azure OpenAI bằng khóa API của doanh nghiệp.', status: 'live' },
        { title: 'Ngân hàng', text: 'Xuất file chuyển khoản lương từ đề nghị chi lương đã duyệt.', status: 'live' },
        { title: 'Thông báo đẩy (FCM)', text: 'Bộ gửi Firebase Cloud Messaging có sẵn, bật khi doanh nghiệp cấu hình tài khoản Firebase.', status: 'partial' },
        { title: 'Chữ ký số', text: 'Ký bằng USB Token (tải tệp đã ký) và adapter ký số từ xa; nhà cung cấp CA cần tích hợp theo dự án.', status: 'partial' },
        { title: 'BHXH & Thuế điện tử', text: 'Xuất hồ sơ kê khai để nộp; kết nối iVAN / T-VAN trực tiếp đang trong lộ trình.', status: 'roadmap' },
      ] as { title: string; text: string; status: FeatureStatus }[],
    },
    security: {
      eyebrow: 'Bảo mật & tuân thủ', title: 'Dữ liệu nhân sự là dữ liệu nhạy cảm nhất của doanh nghiệp',
      lead: 'Bảo mật nằm trong kiến trúc của HrOnline 2.0, không phải lớp phủ bên ngoài.',
      items: [
        { title: 'Phân quyền 2 chiều', text: 'Theo chức năng – thao tác và theo phạm vi dữ liệu: toàn quyền, quản lý, cá nhân.' },
        { title: 'Cách ly từng công ty', text: 'Row-Level Security của SQL Server lọc và chặn dữ liệu theo công ty ngay trong cơ sở dữ liệu.' },
        { title: 'Đăng nhập an toàn', text: 'Xác thực 2 lớp (ứng dụng TOTP), OTP email, đăng nhập QR, SSO, giới hạn IP và khung giờ.' },
        { title: 'Nhật ký đầy đủ', text: 'Nhật ký đăng nhập, cấu hình, sửa bảng lương và nhật ký xem dữ liệu nhạy cảm chỉ ghi thêm.' },
      ] as Item[],
      cta: 'Xem chi tiết bảo mật',
    },
    stories: { eyebrow: 'Khách hàng', title: 'Doanh nghiệp đã đồng hành cùng HROnline', keys: ['sushi-tei', 'gas-south', 'pi-group'] as StoryKey[] },
    pricing: {
      eyebrow: 'Bảng giá', title: 'Hai hình thức triển khai, báo giá theo quy mô',
      saas: { title: 'SaaS – Thuê theo năm', text: 'Chạy trên hạ tầng HROnline theo tên miền riêng của công ty. Gói Starter, Business, Professional, Enterprise.' },
      onprem: { title: 'On-Premise – Bản quyền', text: 'Cài trên máy chủ của doanh nghiệp. Gồm bản quyền, triển khai, tùy chỉnh, đào tạo, bảo trì năm, tích hợp.' },
      cta: 'Xem bảng giá', note: 'Giá phụ thuộc số nhân viên, tính năng và yêu cầu tùy chỉnh – liên hệ để nhận báo giá.',
    },
    faq: {
      title: 'Câu hỏi thường gặp',
      lead: 'Chưa thấy câu trả lời bạn cần? Chuyên viên HROnline sẽ trả lời theo đúng quy mô và quy trình của doanh nghiệp bạn.',
      items: [
        { q: 'HROnline phù hợp với doanh nghiệp quy mô nào?', a: 'HROnline dùng cho doanh nghiệp từ vài chục đến hàng nghìn nhân viên, nhiều chi nhánh và nhiều pháp nhân. Doanh nghiệp có thể bắt đầu với một nhóm tính năng rồi mở rộng.' },
        { q: 'Có thể cài trên máy chủ riêng của doanh nghiệp không?', a: 'Có. Ngoài SaaS, HROnline có bản On-Premise cài trên Windows Server và IIS của doanh nghiệp, dữ liệu nằm hoàn toàn trong hạ tầng nội bộ.' },
        { q: 'AI Agent có tự thay đổi dữ liệu nhân sự không?', a: 'Không. Agent chỉ phát hiện vấn đề và tạo đề xuất trong danh mục hành động nội bộ cố định; mọi đề xuất cần người có thẩm quyền duyệt. Agent không bao giờ tự duyệt, ký, trả tiền, sửa lương hay hợp đồng.' },
        { q: 'Dữ liệu từ hệ thống cũ hoặc Excel có chuyển sang được không?', a: 'Được. HROnline có mẫu nhập Excel cho hồ sơ, hợp đồng và dữ liệu đầu kỳ, kiểm tra thử toàn bộ trước khi nhập; khách hàng HrOnline phiên bản cũ có công cụ chuyển dữ liệu.' },
        { q: 'Bảng lương có theo được cách tính riêng của công ty không?', a: 'Có. Bảng lương động dùng từ khóa và cột công thức theo mẫu của từng công ty, có phiên bản theo tháng; tham số thuế, bảo hiểm, lương tối thiểu vùng là dữ liệu có ngày hiệu lực.' },
        { q: 'Giá HROnline bao nhiêu?', a: 'Giá được báo theo số nhân viên, tính năng và hình thức triển khai. Gửi yêu cầu báo giá để chuyên viên tư vấn gói phù hợp.' },
      ] as Faq[],
    },
  },

  product: {
    metaTitle: 'Sản phẩm HROnline – Nền tảng HRM tích hợp AI | HROnline',
    metaDescription: 'Tổng quan HROnline 2.0: nhân sự cốt lõi, chấm công – tiền lương, tuyển dụng – phát triển, cộng tác, dữ liệu và AI trên một nền tảng; chạy SaaS hoặc On-Premise.',
    eyebrow: 'Sản phẩm', title: 'HROnline – một nền tảng, toàn bộ nghiệp vụ nhân sự',
    lead: 'HrOnline 2.0 được viết lại hoàn toàn trên ASP.NET Core, React và SQL Server: nhanh hơn, bảo mật hơn, cấu hình sâu hơn – và có AI Agent làm việc cùng phòng nhân sự.',
    pillarsTitle: 'Năm trụ cột của nền tảng', pillarsLead: 'Mỗi trụ cột là một nhóm tính năng dùng chung hồ sơ nhân viên, phân quyền và quy trình duyệt.',
    foundationTitle: 'Nền móng dùng chung cho mọi tính năng',
    foundation: [
      { title: 'Quy trình duyệt dùng chung', text: 'Một bộ máy duyệt cho hợp đồng, điều chỉnh lương, quyết định, đơn từ, form No-code – điều kiện theo mọi trường của phiếu.' },
      { title: 'Trường dữ liệu động', text: 'Thêm trường riêng cho hồ sơ và phiếu mà không cần sửa mã; dùng được trong điều kiện duyệt và báo cáo.' },
      { title: 'Mẫu in, mẫu Excel, mẫu email', text: 'Doanh nghiệp tự soạn mẫu Word theo từ khóa, mẫu Excel và email theo từng phân hệ.' },
      { title: 'Đa ngôn ngữ', text: 'Giao diện tiếng Việt, English, 日本語, 中文, ភាសាខ្មែរ; doanh nghiệp sửa lại câu chữ theo cách gọi riêng.' },
      { title: 'Đa pháp nhân, đa chi nhánh', text: 'Pháp nhân, chi nhánh, phòng ban nhiều cấp; phạm vi dữ liệu theo phòng ban kể cả phòng con.' },
      { title: 'Tự động hóa', text: '85 mẫu quy tắc HR: nhắc hạn hợp đồng, sinh nhật, đánh giá; gửi thông báo, email, giao việc, webhook.' },
    ] as Item[],
    deployTitle: 'Triển khai theo cách của doanh nghiệp',
    deploy: [
      { title: 'SaaS', text: 'Mỗi công ty một tên miền riêng (congty.hronline.vn), dữ liệu cách ly bằng Row-Level Security, cập nhật phiên bản thường xuyên.' },
      { title: 'On-Premise', text: 'Cài trên Windows Server 2016 trở lên với IIS và SQL Server của doanh nghiệp; có tài liệu vận hành, sao lưu và nâng cấp.' },
    ] as Item[],
    tourTitle: 'Một vòng sản phẩm', tourLead: 'Ảnh chụp thật từ HrOnline 2.0 với dữ liệu demo giả lập.',
    tour: ['home', 'employee360', 'timesheet', 'payrollSheet', 'kpiResults', 'hrDashboard'] as ShotId[],
  },

  features: {
    metaTitle: 'Tính năng phần mềm quản lý nhân sự HROnline | HROnline',
    metaDescription: 'Toàn bộ tính năng HROnline: hồ sơ nhân sự, chấm công, xếp ca, đơn từ, tiền lương, BHXH, thuế TNCN, tuyển dụng, đào tạo, KPI – OKR, quy trình duyệt, báo cáo, No-code và AI.',
    eyebrow: 'Tính năng', title: 'Tất cả tính năng HROnline',
    lead: '23 nhóm tính năng chia theo 5 trụ cột. Mỗi trang mô tả chức năng có thật trong HrOnline 2.0, kèm ảnh chụp giao diện và trạng thái đã có / một phần / lộ trình.',
    aiTitle: 'Mỗi trụ cột đều có AI Agent đi kèm', aiText: 'Agent hồ sơ, hợp đồng, chấm công, phép, lương, bảo hiểm, thuế, tuyển dụng, đào tạo, KPI, OKR, công việc, tài liệu và Giám đốc nhân sự AI.',
  },

  agentsHub: {
    metaTitle: 'Agentic AI cho quản trị nhân sự – 14 AI Agent | HROnline',
    metaDescription: '14 AI Agent của HROnline theo dõi hồ sơ, hợp đồng, chấm công, lương, BHXH, thuế, tuyển dụng, KPI… và tạo đề xuất chờ duyệt. Agent không tự duyệt, ký hay trả tiền.',
    eyebrow: 'Agentic AI', title: 'AI Agent cho phòng nhân sự: phát hiện sớm, đề xuất rõ, con người quyết định',
    lead: 'Mỗi agent phụ trách một mảng nghiệp vụ, chạy theo lịch hoặc khi được gọi, đọc dữ liệu trong phạm vi của người phụ trách, ghi lại từng bước và chỉ tạo đề xuất chờ duyệt.',
    providers: 'Chạy trên khóa API riêng của doanh nghiệp: OpenAI · Anthropic · Google Gemini · Azure OpenAI',
    modesTitle: 'Bốn chế độ – doanh nghiệp quyết định agent được làm đến đâu',
    modesLead: 'Agent mới mặc định ở chế độ Tắt. Nâng chế độ, đổi người phụ trách hay mở lại sau dừng khẩn cấp đều phải xác thực lại.',
    modes: {
      off: { name: 'Tắt', text: 'Agent không chạy.' },
      assist: { name: 'Hỗ trợ', text: 'Phân tích và báo cáo vấn đề cho người phụ trách; không tạo đề xuất.' },
      semi: { name: 'Bán tự động', text: 'Tạo đề xuất hành động nội bộ, chờ người có thẩm quyền duyệt rồi mới thực hiện.' },
      auto: { name: 'Tự động', text: 'Chỉ tự gửi nhắc việc nội bộ rủi ro thấp; đề xuất tạo công việc và mọi hành động khác vẫn chờ người duyệt.' },
    } as Record<AgentMode, { name: string; text: string }>,
    pipelineTitle: 'Mỗi lần chạy đi qua 8 bước, có nhật ký đầy đủ',
    pipeline: [
      { title: 'Sự kiện', text: 'Lịch chạy hằng ngày hoặc người dùng gọi' }, { title: 'Phân tích', text: 'Đọc dữ liệu trong phạm vi được phép' },
      { title: 'Lập kế hoạch', text: 'Chọn hành động trong danh mục cố định' }, { title: 'Phê duyệt', text: 'Đề xuất chờ người có thẩm quyền' },
      { title: 'Thực hiện', text: 'Chỉ sau khi được duyệt (hoặc hành động an toàn)' }, { title: 'Kiểm tra', text: 'Xác nhận kết quả đúng như đề xuất' },
      { title: 'Báo cáo', text: 'Tóm tắt cho người phụ trách' }, { title: 'Ghi nhớ', text: '“Bỏ qua” được nhớ tới khi dữ liệu đổi' },
    ] as Item[],
    guards: [
      'Không tự duyệt, ký, trả tiền, sửa lương hay hợp đồng, xóa dữ liệu, gửi ra ngoài doanh nghiệp',
      'Chạy bằng quyền và phạm vi dữ liệu của người phụ trách agent',
      'Nút dừng khẩn cấp dừng mọi lần chạy và mọi thực thi của cả công ty',
      'Khi dùng AI viết báo cáo, chỉ gửi số liệu tổng hợp; không lưu nội dung câu hỏi / trả lời trong nhật ký chi phí',
    ],
    groupsTitle: '14 AI Agent theo nghiệp vụ', groupsLead: 'Chọn một agent để xem dữ liệu nó đọc, vấn đề nó phát hiện và đề xuất nó có thể tạo.',
    gatewayTitle: 'AI Gateway: kiểm soát chi phí và nhà cung cấp',
    gateway: [
      { title: 'Khóa riêng, mã hóa', text: 'Khóa API của doanh nghiệp được mã hóa, chỉ giải mã lúc gửi, không ghi vào nhật ký.' },
      { title: 'Định tuyến & dự phòng', text: 'Chọn model theo tính năng, rẻ nhất đủ năng lực hoặc mạnh nhất; có model dự phòng.' },
      { title: 'Ngân sách & hạn mức', text: 'Ngân sách tháng, cảnh báo 50 / 80 / 100%, hạn mức lượt và token theo người dùng.' },
    ] as Item[],
    faq: [
      { q: 'AI Agent có cần kết nối Internet hay khóa AI không?', a: 'Phần phát hiện vấn đề chạy bằng quy tắc trên dữ liệu HROnline. Chỉ khi bật “viết báo cáo bằng AI” mới cần khóa API của nhà cung cấp AI do doanh nghiệp tự đăng ký.' },
      { q: 'Agent có xem được lương của mọi người không?', a: 'Agent chạy bằng quyền và phạm vi dữ liệu của người phụ trách nó. Người phụ trách không xem được lương phòng nào thì agent cũng không đọc được.' },
      { q: 'Nếu agent đề xuất sai thì sao?', a: 'Đề xuất chỉ được thực hiện khi có người duyệt. Người duyệt có thể từ chối; vấn đề được “bỏ qua” sẽ không bị báo lại cho tới khi dữ liệu thay đổi.' },
      { q: 'Có dùng được AI tự host trong mạng nội bộ không?', a: 'Có với bản On-Premise: quản trị máy chủ khai báo địa chỉ máy AI nội bộ trong danh sách cho phép; mặc định chỉ cho phép địa chỉ HTTPS công cộng.' },
    ] as Faq[],
  },

  industriesHub: {
    metaTitle: 'Giải pháp phần mềm nhân sự theo ngành | HROnline',
    metaDescription: 'Giải pháp HROnline cho doanh nghiệp FDI, sản xuất, xây dựng, bất động sản, bán lẻ, F&B, công nghệ, giáo dục, nông nghiệp, y tế, dịch vụ, logistics, khách sạn, chuỗi nhiều chi nhánh.',
    eyebrow: 'Giải pháp ngành', title: 'Giải pháp quản trị nhân sự theo đặc thù từng ngành',
    lead: 'Cùng một nền tảng, cấu hình khác nhau: ca kíp và lương sản phẩm cho nhà máy, xếp ca theo cửa hàng cho chuỗi bán lẻ, đa ngôn ngữ cho doanh nghiệp FDI, chấm công GPS cho công trường.',
  },

  customers: {
    metaTitle: 'Khách hàng & chuyển đổi số nhân sự cùng HROnline | HROnline',
    metaDescription: 'Câu chuyện triển khai HROnline tại Sushi Tei, Gas South, VT Healthcare, PI Group, White Palace, Jumbo Seafood, TTCL Việt Nam, QL Vietnam và tin tức từ SoftOne.',
    eyebrow: 'Khách hàng', title: 'Chuyển đổi số nhân sự cùng HROnline',
    lead: 'Hơn 5.000 doanh nghiệp đã tin dùng HROnline. Dưới đây là những câu chuyện khách hàng và tin tức đã được chia sẻ trên website HROnline.',
    logosTitle: 'Một số khách hàng tiêu biểu',
    logos: [
      { file: 'gocafe.webp', name: 'Gờ Cà Phê' }, { file: 'tanthanh.webp', name: 'Tân Thanh Container' }, { file: 'takako.webp', name: 'Takako Việt Nam' },
      { file: 'tenpao.webp', name: 'TenPao' }, { file: 'a25hotel.webp', name: 'A25 Hotel' }, { file: 'angia.webp', name: 'An Gia' },
    ],
    names: ['Sushi Tei', 'Gas South', 'VT Healthcare', 'PI Group', 'White Palace', 'Jumbo Seafood', 'Lucky Zone', 'TTCL Việt Nam', 'QL Vietnam', 'Phin Deli', 'Vissan', 'TenPao', 'AnyMind Group', 'Karaoke Pattaya'],
    casesTitle: 'Câu chuyện khách hàng', newsTitle: 'Tin tức & sự kiện', filterAll: 'Tất cả',
  },

  about: {
    metaTitle: 'Giới thiệu HROnline – SoftOne | HROnline',
    metaDescription: 'HROnline do Công ty Cổ phần Giải pháp Công nghệ Phần mềm SoftOne phát triển từ 2016; giải thưởng Sao Khuê 2022, Thương hiệu hàng đầu Việt Nam 2021. HrOnline 2.0 tích hợp AI.',
    eyebrow: 'Giới thiệu', title: 'HROnline – nền tảng quản trị nhân sự toàn diện do SoftOne phát triển',
    lead: 'Từ năm 2016, HROnline đồng hành cùng doanh nghiệp Việt Nam số hóa quản trị nhân sự. HrOnline 2.0 là thế hệ mới: viết lại toàn bộ nền tảng, bổ sung AI Agent và giữ những gì khách hàng đã quen dùng.',
    storyTitle: 'Hành trình HROnline',
    timeline: [
      { year: '2016', title: 'Khởi đầu', text: 'HROnline ra đời từ nghiên cứu chuyên sâu về quy trình nghiệp vụ nhân sự đặc thù của doanh nghiệp Việt Nam.' },
      { year: '2018', title: 'Ứng dụng di động', text: 'Ra mắt phiên bản App Mobile để nhân viên chấm công, gửi đơn và tra cứu thông tin trên điện thoại.' },
      { year: '2020', title: 'Top 10 thương hiệu uy tín', text: 'Nhận giải “Top 10 thương hiệu uy tín – sản phẩm chất lượng – dịch vụ tin dùng”.' },
      { year: '2021', title: 'Thương hiệu hàng đầu Việt Nam', text: 'SoftOne nhận giải “Thương hiệu hàng đầu Việt Nam 2021” (Vietnam Top Brand 2021) do Asia Business Center tổ chức.' },
      { year: '2022', title: 'Sao Khuê 2022', text: 'Nền tảng quản lý nhân sự HROnline nhận giải thưởng Sao Khuê 2022 của Hiệp hội Phần mềm và Dịch vụ CNTT Việt Nam (VINASA).' },
      { year: 'Nay', title: 'HrOnline 2.0', text: 'Nền tảng mới trên ASP.NET Core, React, SQL Server với AI Gateway và 14 AI Agent; chạy SaaS hoặc On-Premise.' },
    ],
    visionTitle: 'Tầm nhìn', vision: 'Trở thành doanh nghiệp hàng đầu trong lĩnh vực cung cấp nền tảng chuyển đổi số cho doanh nghiệp.',
    missionTitle: 'Sứ mệnh', mission: ['Mang đến nền móng công nghệ số vững chắc cho sự phát triển của doanh nghiệp', 'Cam kết sản phẩm chất lượng, đáp ứng sự hài lòng của khách hàng', 'Kiến tạo môi trường làm việc văn minh, tạo cơ hội cho mọi cá nhân phát triển'],
    valuesTitle: 'Giá trị cốt lõi',
    values: [
      { title: 'Nhiệt huyết', text: 'Không ngừng nghiên cứu, nắm bắt xu hướng công nghệ để mang đến nền tảng tốt nhất.' },
      { title: 'Trách nhiệm', text: 'Đề cao trách nhiệm với khách hàng, đối tác, nhân viên và cộng đồng.' },
      { title: 'Thanh liêm', text: 'Hành động có đạo đức, tuân thủ pháp luật, minh bạch trong mọi giao dịch.' },
      { title: 'Sáng tạo', text: 'Liên tục cải tiến sản phẩm để đáp ứng nhu cầu của khách hàng.' },
    ] as Item[],
    awardsTitle: 'Giải thưởng',
    awards: ['Sao Khuê 2022 – VINASA', 'Thương hiệu hàng đầu Việt Nam 2021', 'Top 10 thương hiệu uy tín – sản phẩm chất lượng – dịch vụ tin dùng 2020'],
    companyTitle: 'Thông tin công ty',
  },

  form: {
    consultation: {
      metaTitle: 'Liên hệ & đăng ký tư vấn phần mềm nhân sự | HROnline',
      metaDescription: 'Liên hệ HROnline: hotline 0988 849 119, email danh.nguyen@hronline.vn hoặc đăng ký tư vấn. Chuyên viên khảo sát quy trình nhân sự và đề xuất giải pháp phù hợp.',
      eyebrow: 'Liên hệ', title: 'Đăng ký tư vấn giải pháp nhân sự', lead: 'Cho chúng tôi biết quy mô và nhu cầu của doanh nghiệp. Chuyên viên HROnline sẽ liên hệ để tư vấn phạm vi, hình thức triển khai và lộ trình phù hợp.',
      submit: 'Gửi yêu cầu tư vấn',
    },
    demo: {
      metaTitle: 'Đặt lịch demo phần mềm quản lý nhân sự HROnline | HROnline',
      metaDescription: 'Đặt lịch demo HrOnline 2.0: xem trực tiếp chấm công, tiền lương, tuyển dụng, KPI và AI Agent trên kịch bản gần với doanh nghiệp của bạn.',
      eyebrow: 'Trải nghiệm Demo', title: 'Đặt lịch demo HROnline', lead: 'Buổi demo trực tuyến 45–60 phút, theo đúng các tính năng doanh nghiệp quan tâm, trên dữ liệu demo gần với ngành của bạn.',
      submit: 'Đặt lịch demo',
    },
    contactTitle: 'Liên hệ trực tiếp', contactLead: 'Đội ngũ tư vấn HROnline làm việc giờ hành chính, thứ Hai – thứ Sáu.',
    asideTitle: 'Bạn sẽ nhận được',
    aside: ['Khảo sát nhanh quy trình nhân sự hiện tại', 'Đề xuất tính năng và lộ trình triển khai theo giai đoạn', 'Tư vấn SaaS hay On-Premise phù hợp', 'Báo giá theo quy mô nhân sự và phạm vi'],
    privacyNote: 'Thông tin chỉ dùng để liên hệ tư vấn, không chia sẻ cho bên thứ ba vì mục đích quảng cáo.',
    sending: 'Đang gửi…',
    fields: {
      fullName: 'Họ và tên', companyName: 'Tên công ty', jobTitle: 'Chức vụ', phone: 'Số điện thoại', email: 'Email công việc',
      industry: 'Ngành nghề', companySize: 'Quy mô nhân sự', branches: 'Số chi nhánh / địa điểm', deployment: 'Hình thức triển khai', contactTime: 'Thời gian liên hệ thuận tiện',
      modules: 'Tính năng quan tâm', requirements: 'Nhu cầu cụ thể', quoteRequirements: 'Yêu cầu đặc thù (tùy chỉnh, tích hợp, chuyển dữ liệu…)',
      requirementsPlaceholder: 'Ví dụ: 3 nhà máy, 1.200 công nhân làm 3 ca, cần tính lương sản phẩm và chấm công bằng máy vân tay…',
      preferredDate: 'Ngày demo mong muốn', select: '– Chọn –', requiredHint: 'Thông tin bắt buộc', honeypot: 'Để trống ô này',
      consent: 'Tôi đồng ý để SoftOne lưu và sử dụng thông tin trên để liên hệ tư vấn theo', consentLink: 'Chính sách bảo mật',
    },
    options: {
      industry: [['FDI', 'Doanh nghiệp FDI'], ['MANUFACTURING', 'Sản xuất'], ['CONSTRUCTION', 'Xây dựng'], ['REAL_ESTATE', 'Bất động sản'], ['RETAIL', 'Bán lẻ'], ['FNB', 'F&B – Nhà hàng'], ['TECHNOLOGY', 'Công nghệ'], ['EDUCATION', 'Giáo dục'], ['AGRICULTURE', 'Nông nghiệp'], ['HEALTHCARE', 'Y tế'], ['SERVICES', 'Dịch vụ'], ['LOGISTICS', 'Logistics'], ['HOSPITALITY', 'Khách sạn'], ['MULTI_BRANCH', 'Chuỗi nhiều chi nhánh'], ['OTHER', 'Khác']] as [string, string][],
      companySize: [['1-50', 'Dưới 50 nhân viên'], ['51-200', '51 – 200'], ['201-500', '201 – 500'], ['501-1000', '501 – 1.000'], ['1001-3000', '1.001 – 3.000'], ['3000+', 'Trên 3.000']] as [string, string][],
      branches: [['1', '1 địa điểm'], ['2-5', '2 – 5'], ['6-20', '6 – 20'], ['20+', 'Trên 20']] as [string, string][],
      deployment: [['SAAS', 'SaaS – Thuê theo năm'], ['ONPREM', 'On-Premise – Cài máy chủ riêng'], ['UNSURE', 'Cần tư vấn']] as [string, string][],
      contactTime: [['ANY', 'Bất kỳ lúc nào'], ['MORNING', 'Buổi sáng'], ['AFTERNOON', 'Buổi chiều'], ['EVENING', 'Buổi tối']] as [string, string][],
    },
    errors: {
      required: 'Vui lòng nhập thông tin này.', email: 'Email chưa đúng định dạng.', phone: 'Số điện thoại cần 9–15 chữ số.', modules: 'Chọn ít nhất một tính năng.',
      consent: 'Vui lòng đồng ý với chính sách bảo mật.', tooLong: 'Nội dung quá dài.', summary: 'Vui lòng kiểm tra lại các ô được đánh dấu.',
      rateLimited: 'Bạn đã gửi quá nhiều yêu cầu. Vui lòng thử lại sau ít phút hoặc gọi hotline.', network: 'Không kết nối được máy chủ. Vui lòng kiểm tra mạng hoặc gọi hotline.', server: 'Hệ thống đang bận. Vui lòng thử lại hoặc gọi hotline.',
    },
  },

  thanks: {
    metaTitle: 'Cảm ơn bạn đã liên hệ | HROnline', title: 'Cảm ơn bạn đã liên hệ HROnline',
    text: 'Yêu cầu của bạn đã được ghi nhận. Chuyên viên HROnline sẽ liên hệ trong giờ làm việc gần nhất.',
    code: 'Mã yêu cầu', emailNote: 'Email xác nhận đã được gửi tới địa chỉ bạn cung cấp (nếu có).', next: 'Trong lúc chờ, bạn có thể', demoCta: 'Đặt lịch demo',
    explore: 'Hoặc tìm hiểu các tính năng HROnline:',
  },

  insights: {
    metaTitle: 'Kiến thức quản trị nhân sự – Blog HROnline',
    metaDescription: 'Kiến thức nhân sự cho doanh nghiệp: luật lao động, tính lương, BHXH, thuế TNCN, chấm công, tuyển dụng, đào tạo, KPI – OKR, chuyển đổi số và AI trong HR.',
    eyebrow: 'Kiến thức', title: 'Kiến thức quản trị nhân sự', lead: 'Bài viết thực tế cho HR và lãnh đạo doanh nghiệp: pháp lý lao động, tiền lương – bảo hiểm – thuế, hiệu suất và chuyển đổi số.',
    allTopics: 'Tất cả chủ đề',
    categories: {
      hr: { name: 'Quản trị nhân sự', desc: 'Hồ sơ nhân sự, cơ cấu tổ chức, văn hóa doanh nghiệp, gắn kết nhân viên và cách vận hành phòng nhân sự hiệu quả.' },
      payroll: { name: 'Tiền lương & phúc lợi', desc: 'Cách tính lương, xây dựng thang bảng lương, phụ cấp, thưởng, phúc lợi và chính sách đãi ngộ đúng quy định.' },
      attendance: { name: 'Chấm công & ca làm', desc: 'Hình thức chấm công, xếp ca, tăng ca, nghỉ phép, đối soát bảng công hằng tháng và quản lý giờ làm việc.' },
      recruitment: { name: 'Tuyển dụng', desc: 'Quy trình tuyển dụng, sàng lọc hồ sơ, phỏng vấn, offer, onboarding và xây dựng thương hiệu nhà tuyển dụng.' },
      training: { name: 'Đào tạo & phát triển', desc: 'Đào tạo nội bộ, E-learning, đánh giá nhu cầu đào tạo, lộ trình phát triển và đội ngũ kế thừa cho doanh nghiệp.' },
      performance: { name: 'KPI – OKR – Hiệu suất', desc: 'Thiết lập và đánh giá KPI, OKR, khung năng lực, đánh giá 360 độ và gắn kết quả hiệu suất với lương thưởng.' },
      'labor-law': { name: 'Luật lao động', desc: 'Bộ luật Lao động, hợp đồng, thử việc, kỷ luật, chấm dứt hợp đồng và các thay đổi pháp lý doanh nghiệp cần biết.' },
      pit: { name: 'Thuế TNCN', desc: 'Khấu trừ thuế thu nhập cá nhân, giảm trừ gia cảnh, chứng từ khấu trừ và quyết toán thuế TNCN cho người lao động.' },
      'social-insurance': { name: 'Bảo hiểm xã hội', desc: 'Mức đóng, chế độ ốm đau, thai sản, hưu trí, kê khai và đối chiếu BHXH, BHYT, BHTN cho doanh nghiệp.' },
      digital: { name: 'Chuyển đổi số nhân sự', desc: 'Số hóa quy trình nhân sự, phần mềm HRM, chữ ký số, hợp đồng điện tử và tự động hóa không cần lập trình.' },
      ai: { name: 'AI trong quản trị nhân sự', desc: 'Ứng dụng AI và tự động hóa trong HR: AI Agent, sàng lọc CV, phát hiện bất thường chấm công, AI có trách nhiệm.' },
    } as Record<CategoryKey, { name: string; desc: string }>,
    categoryMeta: 'Bài viết về {name} – Kiến thức HROnline',
  },

  notFoundLinks: ['features', 'pricing', 'insights', 'consultation'],
};
export type PagesContent = typeof pages;
