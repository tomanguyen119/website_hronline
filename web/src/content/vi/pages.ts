import type { CategoryKey, SolutionKey, StoryKey } from '../../i18n/routes';
import type { ShotId } from '../shots';
import type { AgentMode } from '../types';

type Item = { title: string; text: string };
type Faq = { q: string; a: string };

export const pages = {
  home: {
    metaTitle: 'HROnline – Phần mềm quản lý nhân sự toàn diện cho doanh nghiệp Việt',
    metaDescription: 'HROnline quản lý hồ sơ, hợp đồng, chấm công, ca, đơn từ, tính lương, BHXH, thuế TNCN, tuyển dụng, đào tạo, KPI trên một nền tảng đúng luật Việt Nam. Triển khai On Cloud hoặc On Premise, có app mobile.',
    hero: {
      eyebrow: 'Made in Vietnam · Powered by xFlow AI',
      title: 'Nền tảng quản lý nhân sự toàn\u00A0diện cho doanh nghiệp Việt',
      accent: 'doanh nghiệp Việt',
      lead: 'Từ hồ sơ, hợp đồng, chấm công, tính lương, BHXH, thuế TNCN đến tuyển dụng, đào tạo và KPI – trên một dữ liệu duy nhất, theo đúng luật lao động Việt Nam. Bộ phận nhân sự bớt việc tay, nhân viên tự phục vụ trên điện thoại, ban lãnh đạo có số liệu thật mỗi ngày.',
      points: ['Tham số BHXH, thuế TNCN, lương tối thiểu vùng có ngày hiệu lực', 'Triển khai On Cloud hoặc On Premise', 'App mobile cho nhân viên và quản lý'],
    },
    trusted: { lead: 'Từ chuỗi F&B, khách sạn đến sản xuất và logistics – logo do khách hàng cho phép sử dụng.', more: 'Xem câu chuyện khách hàng' },
    pains: {
      eyebrow: 'Vì sao doanh nghiệp tìm đến HROnline',
      title: 'Những việc đang lấy hết thời gian của phòng nhân sự',
      lead: 'Không phải vì đội ngũ thiếu năng lực – mà vì dữ liệu nằm rải rác và mỗi kỳ lương là một lần làm lại từ đầu.',
      items: [
        { title: 'Cuối tháng “chạy” bảng công bằng tay', text: 'Dữ liệu máy chấm công, đơn phép, tăng ca nằm ở ba nơi. Mỗi kỳ lương mất nhiều ngày đối chiếu, sai một ô là sai cả dây chuyền.' },
        { title: 'Luật thay đổi, file Excel không đổi theo', text: 'BHXH, thuế TNCN, lương tối thiểu vùng điều chỉnh theo từng văn bản mới. Công thức cũ vẫn chạy và không ai phát hiện cho đến khi bị thanh tra hoặc nhân viên khiếu nại.' },
        { title: 'Hợp đồng hết hạn mà không ai nhắc', text: 'Hợp đồng xác định thời hạn, phụ lục, thử việc… không được theo dõi tập trung, dẫn đến ký trễ và rủi ro tranh chấp lao động.' },
        { title: 'Đơn từ đi đường vòng qua Zalo, email', text: 'Nghỉ phép, tăng ca, công tác được duyệt qua tin nhắn; không có lịch sử, không biết đang chờ ai, cuối tháng phải đi xin lại xác nhận.' },
        { title: 'Nhiều chi nhánh, mỗi nơi một cách làm', text: 'Ca gãy, ca đêm, quy chế lương riêng cho từng cửa hàng hay nhà máy – trụ sở không nhìn thấy số liệu thật cho đến khi tổng hợp xong.' },
        { title: 'Ban lãnh đạo hỏi, nhân sự phải “làm báo cáo”', text: 'Biến động nhân sự, chi phí lương, tỷ lệ nghỉ việc… mỗi câu hỏi là một lần tổng hợp thủ công thay vì xem ngay trên hệ thống.' },
      ] as Item[],
    },
    modules: {
      eyebrow: 'Tính năng',
      title: 'Một nền tảng cho toàn bộ vòng đời nhân sự',
      lead: 'Bắt đầu với những phần cấp thiết nhất – thường là chấm công và tính lương – rồi mở rộng dần mà không phải chuyển dữ liệu sang hệ thống khác.',
      items: [
        { key: 'core-hr', title: 'Hồ sơ & hợp đồng', text: 'Hồ sơ điện tử, hợp đồng, phụ lục, quyết định; nhắc hạn tự động.' },
        { key: 'attendance', title: 'Chấm công', text: 'Máy chấm công, GPS, WiFi, khuôn mặt; bảng công tổng hợp tự động.' },
        { key: 'shifts', title: 'Ca làm việc', text: 'Ca xoay, ca gãy, ca qua đêm; xếp ca theo chi nhánh, bộ phận.' },
        { key: 'requests', title: 'Đơn từ', text: 'Nghỉ phép, tăng ca, công tác, giải trình công – gửi và duyệt trên app.' },
        { key: 'payroll', title: 'Tính lương', text: 'Bảng lương theo công thức riêng của từng công ty; phiếu lương điện tử.' },
        { key: 'insurance-tax', title: 'BHXH & thuế TNCN', text: 'Tăng giảm lao động, khai báo theo đợt, khấu trừ và quyết toán thuế.' },
        { key: 'recruitment', title: 'Tuyển dụng', text: 'Yêu cầu tuyển, nguồn ứng viên, lịch phỏng vấn, thư mời nhận việc.' },
        { key: 'training', title: 'Đào tạo', text: 'Khóa học nội bộ, lộ trình, bài kiểm tra và chứng nhận.' },
        { key: 'performance', title: 'KPI & đánh giá', text: 'Bộ chỉ tiêu, kỳ đánh giá, kết quả gắn với thưởng và phát triển.' },
        { key: 'workflow', title: 'Quy trình duyệt', text: 'Luồng duyệt nhiều cấp theo phòng ban, giá trị, loại đề nghị.' },
        { key: 'analytics', title: 'Báo cáo', text: 'Báo cáo nhân sự, chi phí lương, biến động – xem ngay, xuất Excel.' },
        { key: 'mobile', title: 'Mobile app', text: 'Nhân viên chấm công, gửi đơn, xem phiếu lương trên điện thoại.' },
      ] as { key: SolutionKey; title: string; text: string }[],
    },
    why: {
      eyebrow: 'Vì sao chọn HROnline',
      title: 'Xây cho cách doanh nghiệp Việt Nam thực sự vận hành',
      lead: 'Phần mềm nhân sự nước ngoài cần “Việt hóa” rất nhiều. HROnline được thiết kế từ nghiệp vụ trong nước ngay từ đầu.',
      items: [
        { title: 'Luật Việt Nam có sẵn', text: 'Tham số BHXH, BHYT, BHTN, thuế TNCN, lương tối thiểu vùng là dữ liệu có ngày hiệu lực – khi quy định thay đổi, bảng lương kỳ sau tự dùng mức mới.' },
        { title: 'On Cloud hoặc On Premise', text: 'Thuê theo năm trên hạ tầng HROnline, hoặc cài trên máy chủ của doanh nghiệp để dữ liệu nằm hoàn toàn trong hạ tầng nội bộ.' },
        { title: 'Mobile cho mọi nhân viên', text: 'Công nhân, nhân viên cửa hàng, nhân viên kinh doanh đều chấm công, gửi đơn và xem phiếu lương ngay trên điện thoại.' },
        { title: 'Quy trình duyệt minh bạch', text: 'Mỗi đề nghị có người duyệt, thời hạn và lịch sử rõ ràng; quản lý duyệt nhanh trên app, nhân sự không phải đi hỏi.' },
      ] as Item[],
    },
    knowledge: {
      eyebrow: 'Trung tâm kiến thức',
      title: 'Nơi người làm nhân sự học hỏi mỗi ngày',
      lead: 'Bài viết chuyên sâu, biểu mẫu, văn bản luật, công cụ tính và trắc nghiệm – miễn phí, viết bởi người làm nghề và cập nhật theo quy định hiện hành.',
      cta: 'Vào trung tâm kiến thức',
    },
    promo: {
      eyebrow: 'Ưu đãi',
      title: 'Tặng miễn phí 1 năm sử dụng HROnline',
      text: 'Dành cho doanh nghiệp nhỏ muốn chuẩn hóa chấm công, tính lương và hồ sơ nhân sự ngay từ đầu – không mất phí năm đầu tiên.',
      conditions: ['Áp dụng cho doanh nghiệp dưới 100 nhân viên', 'Đăng ký đến hết ngày 31/03/2027', 'Chuyên viên hỗ trợ thiết lập ban đầu'],
      cta: 'Đăng ký nhận ưu đãi',
      note: 'Điều kiện chi tiết được chuyên viên xác nhận khi tư vấn.',
    },
    founder: { eyebrow: 'Lời từ nhà sáng lập', awardsTitle: 'Giải thưởng đã nhận' },
    stories: { eyebrow: 'Khách hàng', title: 'Doanh nghiệp đã đồng hành cùng HROnline', keys: ['sushi-tei', 'gas-south', 'pi-group'] as StoryKey[] },
    faq: {
      title: 'Câu hỏi thường gặp',
      lead: 'Chưa thấy câu trả lời bạn cần? Chuyên viên HROnline sẽ trả lời theo đúng quy mô và quy trình của doanh nghiệp bạn.',
      items: [
        { q: 'HROnline phù hợp với doanh nghiệp quy mô nào?', a: 'HROnline dùng cho doanh nghiệp từ vài chục đến hàng nghìn nhân viên, nhiều chi nhánh và nhiều pháp nhân. Doanh nghiệp có thể bắt đầu với một nhóm tính năng rồi mở rộng.' },
        { q: 'On Cloud và On Premise khác nhau thế nào?', a: 'On Cloud: doanh nghiệp thuê theo năm, HROnline vận hành hạ tầng, sao lưu và cập nhật. On Premise: hệ thống cài trên máy chủ của doanh nghiệp, dữ liệu nằm hoàn toàn trong hạ tầng nội bộ, phù hợp khi có yêu cầu bảo mật hoặc tích hợp riêng.' },
        { q: 'Khi luật BHXH, thuế TNCN thay đổi thì sao?', a: 'Các mức đóng, giảm trừ, lương tối thiểu vùng được lưu như dữ liệu có ngày hiệu lực. Khi quy định mới có hiệu lực, kỳ lương tương ứng dùng mức mới; các kỳ cũ vẫn giữ nguyên để đối chiếu.' },
        { q: 'Dữ liệu từ hệ thống cũ hoặc Excel có chuyển sang được không?', a: 'Được. HROnline có mẫu nhập Excel cho hồ sơ, hợp đồng và dữ liệu đầu kỳ, kiểm tra thử toàn bộ trước khi nhập; khách hàng HrOnline phiên bản cũ có công cụ chuyển dữ liệu.' },
        { q: 'Bảng lương có theo được cách tính riêng của công ty không?', a: 'Có. Bảng lương dùng cột công thức theo quy chế lương của từng công ty – lương thời gian, lương sản phẩm, phụ cấp, thưởng – và có phiên bản theo tháng.' },
        { q: 'Giá HROnline bao nhiêu?', a: 'Giá được báo theo số nhân viên, tính năng và hình thức triển khai. Gửi yêu cầu báo giá để chuyên viên tư vấn gói phù hợp. Doanh nghiệp dưới 100 nhân viên đăng ký đến hết 31/03/2027 được tặng 1 năm sử dụng.' },
      ] as Faq[],
    },
  },

  product: {
    metaTitle: 'Sản phẩm HROnline – Nền tảng HRM tích hợp AI | HROnline',
    metaDescription: 'Tổng quan HROnline 2.0: nhân sự cốt lõi, chấm công – tiền lương, tuyển dụng – phát triển, cộng tác, dữ liệu và AI trên một nền tảng; chạy On Cloud hoặc On Premise.',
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
      { title: 'On Cloud', text: 'Mỗi công ty một tên miền riêng (congty.hronline.vn), dữ liệu cách ly bằng Row-Level Security, cập nhật phiên bản thường xuyên.' },
      { title: 'On Premise', text: 'Cài trên Windows Server 2016 trở lên với IIS và SQL Server của doanh nghiệp; có tài liệu vận hành, sao lưu và nâng cấp.' },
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
      { q: 'Có dùng được AI tự host trong mạng nội bộ không?', a: 'Có với bản On Premise: quản trị máy chủ khai báo địa chỉ máy AI nội bộ trong danh sách cho phép; mặc định chỉ cho phép địa chỉ HTTPS công cộng.' },
    ] as Faq[],
  },

  industriesHub: {
    metaTitle: 'Giải pháp phần mềm nhân sự theo ngành | HROnline',
    metaDescription: 'Nghiệp vụ nhân sự theo ngành: sản xuất, dệt may – da giày, xây dựng, nông nghiệp, dược, logistics, vận tải, bán lẻ, F&B, khách sạn, y tế, BPO, bảo vệ, tài chính – ngân hàng, công nghệ, giáo dục, FDI, doanh nghiệp nhà nước, tập đoàn nhiều pháp nhân.',
    eyebrow: 'Giải pháp ngành', title: 'Giải pháp quản trị nhân sự theo đặc thù từng ngành',
    lead: 'Mỗi ngành có nỗi đau nhân sự riêng: lương công đoạn ở nhà máy may, ca gãy ở nhà hàng, lịch trực ở bệnh viện, giấy phép lao động ở doanh nghiệp FDI. Chọn ngành để xem đặc điểm lao động, điểm pháp lý, checklist nghiệp vụ và chu trình HR hằng tháng.',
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
    metaDescription: 'HROnline do Công ty Cổ phần Giải pháp Công nghệ Phần mềm SoftOne phát triển từ 2016; giải thưởng Sao Khuê 2022, Thương hiệu hàng đầu Việt Nam 2021. HrOnline 2.0 triển khai On Cloud hoặc On Premise.',
    eyebrow: 'Giới thiệu', title: 'HROnline – nền tảng quản trị nhân sự toàn diện do SoftOne phát triển',
    lead: 'Từ năm 2016, HROnline đồng hành cùng doanh nghiệp Việt Nam số hóa quản trị nhân sự. HrOnline 2.0 là thế hệ mới: viết lại toàn bộ nền tảng, mở rộng nghiệp vụ và giữ những gì khách hàng đã quen dùng.',
    storyTitle: 'Hành trình HROnline',
    timeline: [
      { year: '2016', title: 'Khởi đầu', text: 'HROnline ra đời từ nghiên cứu chuyên sâu về quy trình nghiệp vụ nhân sự đặc thù của doanh nghiệp Việt Nam.' },
      { year: '2018', title: 'Ứng dụng di động', text: 'Ra mắt phiên bản App Mobile để nhân viên chấm công, gửi đơn và tra cứu thông tin trên điện thoại.' },
      { year: '2020', title: 'Top 10 thương hiệu uy tín', text: 'Nhận giải “Top 10 thương hiệu uy tín – sản phẩm chất lượng – dịch vụ tin dùng”.' },
      { year: '2021', title: 'Thương hiệu hàng đầu Việt Nam', text: 'SoftOne nhận giải “Thương hiệu hàng đầu Việt Nam 2021” (Vietnam Top Brand 2021) do Asia Business Center tổ chức.' },
      { year: '2022', title: 'Sao Khuê 2022', text: 'Nền tảng quản lý nhân sự HROnline nhận giải thưởng Sao Khuê 2022 của Hiệp hội Phần mềm và Dịch vụ CNTT Việt Nam (VINASA).' },
      { year: 'Nay', title: 'HrOnline 2.0', text: 'Nền tảng mới trên ASP.NET Core, React, SQL Server; triển khai On Cloud hoặc On Premise.' },
    ],
    visionTitle: 'Tầm nhìn', vision: 'Đưa một nền tảng nhân sự do người Việt xây dựng trở thành lựa chọn tin cậy của doanh nghiệp Việt Nam và vươn ra thế giới.',
    missionTitle: 'Sứ mệnh', mission: ['Mang đến nền móng công nghệ số vững chắc cho sự phát triển của doanh nghiệp', 'Cam kết sản phẩm chất lượng, đáp ứng sự hài lòng của khách hàng', 'Kiến tạo môi trường làm việc văn minh, tạo cơ hội cho mọi cá nhân phát triển'],
    valuesTitle: 'Giá trị cốt lõi',
    values: [
      { title: 'Nhiệt huyết', text: 'Không ngừng nghiên cứu, nắm bắt xu hướng công nghệ để nền tảng ngày càng hữu ích hơn cho khách hàng.' },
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
    aside: ['Khảo sát nhanh quy trình nhân sự hiện tại', 'Đề xuất tính năng và lộ trình triển khai theo giai đoạn', 'Tư vấn On Cloud hay On Premise phù hợp', 'Báo giá theo quy mô nhân sự và phạm vi'],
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
      industry: [['FDI', 'Doanh nghiệp FDI'], ['MANUFACTURING', 'Sản xuất'], ['CONSTRUCTION', 'Xây dựng'], ['REAL_ESTATE', 'Bất động sản'], ['RETAIL', 'Bán lẻ'], ['FNB', 'F&B – Nhà hàng'], ['TECHNOLOGY', 'Công nghệ'], ['EDUCATION', 'Giáo dục'], ['AGRICULTURE', 'Nông nghiệp'], ['HEALTHCARE', 'Y tế'], ['SERVICES', 'Dịch vụ'], ['LOGISTICS', 'Logistics'], ['HOSPITALITY', 'Khách sạn'], ['MULTI_BRANCH', 'Chuỗi nhiều chi nhánh'], ['GARMENT', 'Dệt may – da giày'], ['FINANCE', 'Tài chính – ngân hàng – bảo hiểm'], ['BPO', 'BPO – tổng đài'], ['SECURITY', 'Dịch vụ bảo vệ'], ['PHARMA', 'Dược phẩm'], ['TRANSPORT', 'Vận tải'], ['SOE', 'Doanh nghiệp nhà nước'], ['OTHER', 'Khác']] as [string, string][],
      companySize: [['1-50', 'Dưới 50 nhân viên'], ['51-200', '51 – 200'], ['201-500', '201 – 500'], ['501-1000', '501 – 1.000'], ['1001-3000', '1.001 – 3.000'], ['3000+', 'Trên 3.000']] as [string, string][],
      branches: [['1', '1 địa điểm'], ['2-5', '2 – 5'], ['6-20', '6 – 20'], ['20+', 'Trên 20']] as [string, string][],
      deployment: [['SAAS', 'On Cloud – HROnline vận hành hạ tầng'], ['ONPREM', 'On Premise – Cài trên máy chủ của doanh nghiệp'], ['UNSURE', 'Cần tư vấn']] as [string, string][],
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
      future: {
        name: 'Tương lai ngành nhân sự',
        desc: 'Xu hướng định hình nghề nhân sự 5 năm tới: AI và tự động hóa, làm việc hybrid, phân tích dữ liệu nhân sự, kỹ năng mới của HR.',
        intro: 'Bảng lương vẫn phải đúng hạn, hồ sơ BHXH vẫn phải nộp – nhưng câu hỏi lãnh đạo đặt cho HR đã khác: vì sao người giỏi nghỉ việc, đội nào cần thêm người trước mùa cao điểm, AI thay đổi công việc của ai và đào tạo lại thế nào. Chuyên mục này dành cho HR muốn trả lời được những câu hỏi đó bằng dữ liệu: AI trong tuyển dụng và đánh giá, mô hình làm việc hybrid, people analytics, HRBP và bộ kỹ năng số của người làm nhân sự – viết từ bối cảnh doanh nghiệp Việt Nam, không phải bản dịch xu hướng nước ngoài.',
      },
    } as Record<CategoryKey, { name: string; desc: string; intro?: string }>,
    categoryMeta: 'Bài viết về {name} – Kiến thức HROnline',
  },

  notFoundLinks: ['features', 'pricing', 'insights', 'consultation'],
};
export type PagesContent = typeof pages;
