import type { OnPremPlanKey, PlanContent, SaasPlanKey } from '../pricing-keys';

type Item = { title: string; text: string };

export const pricing = {
  metaTitle: 'Bảng giá phần mềm quản lý nhân sự HROnline – SaaS & On-Premise',
  metaDescription: 'Bảng giá HROnline: gói SaaS Starter, Business, Professional, Enterprise và On-Premise Standard, Professional, Enterprise, Custom Enterprise. Liên hệ báo giá theo quy mô.',
  eyebrow: 'Bảng giá', title: 'Chọn hình thức triển khai phù hợp với doanh nghiệp',
  lead: 'HROnline có hai hình thức: thuê theo năm (SaaS) hoặc mua bản quyền cài trên máy chủ riêng (On-Premise). Giá được báo theo số nhân viên, tính năng và yêu cầu tùy chỉnh.',
  priceLabel: 'Liên hệ báo giá',
  tabs: { saas: 'SaaS – Thuê theo năm', onprem: 'On-Premise – Bản quyền vĩnh viễn' },
  tabLead: {
    saas: 'Chạy trên hạ tầng HROnline, mỗi công ty một tên miền riêng, cập nhật phiên bản liên tục, không cần đội ngũ IT vận hành máy chủ.',
    onprem: 'Cài trên Windows Server và SQL Server của doanh nghiệp. Mỗi gói đã gồm bản quyền, triển khai, tùy chỉnh, đào tạo, bảo trì năm đầu và tích hợp theo phạm vi.',
  },
  recommended: 'Phổ biến',
  notes: { live: 'Có trong sản phẩm', service: 'Dịch vụ triển khai', roadmap: 'Lộ trình' },
  saas: {
    starter: {
      name: 'Starter', tagline: 'Bắt đầu số hóa nhân sự', audience: 'Doanh nghiệp nhỏ cần thay Excel cho hồ sơ, chấm công và đơn từ.',
      items: [
        { text: 'Hồ sơ nhân sự, hợp đồng, sơ đồ tổ chức' }, { text: 'Chấm công GPS / Wifi, máy chấm công' }, { text: 'Đơn nghỉ phép, tăng ca, bổ sung công' },
        { text: 'Giao diện điện thoại cho nhân viên' }, { text: 'Nhập / xuất Excel, báo cáo cơ bản' },
      ],
      cta: 'Nhận báo giá Starter',
    },
    business: {
      name: 'Business', tagline: 'Chấm công – tiền lương liên thông', audience: 'Doanh nghiệp nhiều ca, nhiều chi nhánh cần tính lương, BHXH, thuế trên hệ thống.', includesPrev: 'Mọi tính năng Starter, cộng thêm:',
      items: [
        { text: 'Xếp ca, ca gãy, ca qua đêm, công bố lịch' }, { text: 'Bảng lương động, phiếu lương, đề nghị chi lương' }, { text: 'Bảo hiểm xã hội và thuế TNCN' },
        { text: 'Thiết kế quy trình duyệt kéo thả' }, { text: 'Tài liệu, truyền thông nội bộ, lịch biểu' },
      ],
      cta: 'Nhận báo giá Business', recommended: true,
    },
    professional: {
      name: 'Professional', tagline: 'Quản trị nhân tài và hiệu suất', audience: 'Doanh nghiệp phát triển nhanh cần tuyển dụng, đào tạo, KPI – OKR trên cùng nền tảng.', includesPrev: 'Mọi tính năng Business, cộng thêm:',
      items: [
        { text: 'Tuyển dụng (ATS), trang việc làm' }, { text: 'Đào tạo E-learning, kỳ thi, lộ trình' }, { text: 'KPI, OKR, năng lực 360°, IDP' },
        { text: 'Khen thưởng, công việc & dự án, chat nội bộ' }, { text: 'Ký số, quản lý tài sản, báo cáo & dashboard động' },
      ],
      cta: 'Nhận báo giá Professional',
    },
    enterprise: {
      name: 'Enterprise', tagline: 'AI, tự động hóa và quy mô lớn', audience: 'Tập đoàn, doanh nghiệp nhiều pháp nhân cần AI Agent, No-code và tích hợp.', includesPrev: 'Mọi tính năng Professional, cộng thêm:',
      items: [
        { text: '14 AI Agent và AI Gateway (dùng khóa AI của doanh nghiệp)' }, { text: 'No-code Form Builder, Automation Center' }, { text: 'SSO Google / Microsoft, webhook, API' },
        { text: 'Đa pháp nhân, đa ngôn ngữ, chủ đề giao diện riêng' }, { text: 'Chuyên viên phụ trách triển khai riêng', note: 'service' },
      ],
      cta: 'Liên hệ tư vấn Enterprise',
    },
  } as Record<SaasPlanKey, PlanContent>,
  onprem: {
    standard: {
      name: 'Standard', tagline: 'Bản quyền nhân sự cốt lõi', audience: 'Doanh nghiệp cần dữ liệu nhân sự nằm trên máy chủ nội bộ.',
      items: [
        { text: 'Bản quyền: hồ sơ, chấm công, ca, đơn từ, tiền lương, BHXH, thuế' }, { text: 'Cài đặt trên máy chủ của doanh nghiệp', note: 'service' },
        { text: 'Cấu hình mẫu in, mẫu bảng lương theo quy chế', note: 'service' }, { text: 'Đào tạo nhóm HR và quản trị hệ thống', note: 'service' },
        { text: 'Bảo trì, cập nhật năm đầu', note: 'service' }, { text: 'Tích hợp máy chấm công, Excel, email', note: 'service' },
      ],
      cta: 'Nhận báo giá Standard',
    },
    professional: {
      name: 'Professional', tagline: 'Thêm nhân tài và cộng tác', audience: 'Doanh nghiệp vừa và lớn muốn đưa toàn bộ nghiệp vụ nhân sự vào hệ thống nội bộ.', includesPrev: 'Mọi hạng mục Standard, cộng thêm:',
      items: [
        { text: 'Bản quyền: tuyển dụng, đào tạo, KPI – OKR, khen thưởng, công việc, tài liệu, ký số, tài sản' }, { text: 'Tùy chỉnh báo cáo, quy trình duyệt, trường dữ liệu', note: 'service' },
        { text: 'Đào tạo người dùng cuối theo phòng ban', note: 'service' }, { text: 'Tích hợp SSO, SMTP, Google Calendar', note: 'service' },
      ],
      cta: 'Nhận báo giá Professional', recommended: true,
    },
    enterprise: {
      name: 'Enterprise', tagline: 'Toàn bộ nền tảng, kể cả AI', audience: 'Tập đoàn cần AI Agent, No-code, triển khai nhiều máy chủ.', includesPrev: 'Mọi hạng mục Professional, cộng thêm:',
      items: [
        { text: 'Bản quyền: AI Gateway & 14 AI Agent, No-code, Automation, báo cáo động' }, { text: 'Triển khai IIS nhiều máy chủ, sao lưu mã hóa', note: 'service' },
        { text: 'Kết nối AI tự host trong mạng nội bộ (nếu có)', note: 'service' }, { text: 'Tích hợp webhook / API với hệ thống nội bộ', note: 'service' },
      ],
      cta: 'Nhận báo giá Enterprise',
    },
    custom: {
      name: 'Custom Enterprise', tagline: 'Thiết kế theo yêu cầu riêng', audience: 'Doanh nghiệp có quy chế, tích hợp hoặc dữ liệu cũ phức tạp.', includesPrev: 'Phạm vi Enterprise, cộng thêm:',
      items: [
        { text: 'Phát triển tính năng theo đặc tả riêng', note: 'service' }, { text: 'Tích hợp ERP, kế toán, hệ thống nội bộ', note: 'service' },
        { text: 'Chuyển dữ liệu từ hệ thống cũ, đối chiếu song song', note: 'service' }, { text: 'Cam kết hỗ trợ và bảo trì theo hợp đồng', note: 'service' },
      ],
      cta: 'Trao đổi yêu cầu',
    },
  } as Record<OnPremPlanKey, PlanContent>,
  includedTitle: 'Gói On-Premise gồm những gì?',
  included: [
    { title: 'Bản quyền', text: 'Quyền sử dụng vĩnh viễn các tính năng trong gói, theo số người dùng / nhân viên thỏa thuận.' },
    { title: 'Triển khai', text: 'Cài đặt trên máy chủ của doanh nghiệp, cấu hình công ty, phòng ban, phân quyền, quy trình duyệt.' },
    { title: 'Tùy chỉnh', text: 'Mẫu in, mẫu bảng lương, báo cáo, trường dữ liệu theo quy chế của doanh nghiệp.' },
    { title: 'Đào tạo', text: 'Đào tạo nhóm HR, quản lý, quản trị hệ thống; tài liệu hướng dẫn.' },
    { title: 'Bảo trì năm', text: 'Cập nhật phiên bản, sửa lỗi và hỗ trợ kỹ thuật theo năm.' },
    { title: 'Tích hợp', text: 'Máy chấm công, email, SSO, webhook / API, hệ thống nội bộ theo phạm vi.' },
  ] as Item[],
  compareTitle: 'So sánh tính năng các gói SaaS', compareCriterion: 'Nhóm tính năng',
  compare: [
    { label: 'Hồ sơ, hợp đồng, sơ đồ tổ chức', plans: [true, true, true, true] },
    { label: 'Chấm công GPS, máy chấm công, đơn từ', plans: [true, true, true, true] },
    { label: 'Giao diện điện thoại cho nhân viên', plans: [true, true, true, true] },
    { label: 'Xếp ca nâng cao', plans: [false, true, true, true] },
    { label: 'Tiền lương, BHXH, thuế TNCN', plans: [false, true, true, true] },
    { label: 'Thiết kế quy trình duyệt', plans: [false, true, true, true] },
    { label: 'Tuyển dụng, đào tạo, KPI – OKR', plans: [false, false, true, true] },
    { label: 'Ký số, tài sản, công việc & dự án', plans: [false, false, true, true] },
    { label: 'Báo cáo & dashboard động', plans: [false, false, true, true] },
    { label: 'AI Agent & AI Gateway', plans: [false, false, false, true] },
    { label: 'No-code, Automation, SSO, API', plans: [false, false, false, true] },
  ],
  compareNote: 'Phạm vi chính xác của từng gói được xác nhận trong báo giá và hợp đồng sau khi khảo sát nhu cầu.',
  factorsTitle: 'Giá phụ thuộc vào', factors: ['Số nhân viên và số người dùng', 'Tính năng lựa chọn', 'Số pháp nhân, chi nhánh', 'Hình thức SaaS hay On-Premise', 'Yêu cầu tùy chỉnh, tích hợp, chuyển dữ liệu'],
  faq: [
    { q: 'Vì sao HROnline không công bố giá cố định?', a: 'Chi phí phụ thuộc số nhân viên, tính năng, hình thức triển khai và mức tùy chỉnh. Báo giá theo nhu cầu giúp doanh nghiệp chỉ trả cho phần thực sự dùng.' },
    { q: 'Có thể bắt đầu với gói nhỏ rồi nâng cấp không?', a: 'Có. Dữ liệu nằm trên cùng một nền tảng nên nâng gói chỉ là mở thêm tính năng, không phải chuyển dữ liệu.' },
    { q: 'SaaS và On-Premise khác nhau thế nào?', a: 'SaaS chạy trên hạ tầng HROnline, trả theo năm, không cần vận hành máy chủ. On-Premise cài trên máy chủ của doanh nghiệp, mua bản quyền một lần kèm bảo trì năm.' },
    { q: 'Chi phí triển khai và đào tạo đã gồm trong báo giá chưa?', a: 'Với On-Premise, báo giá gồm bản quyền, triển khai, tùy chỉnh, đào tạo, bảo trì năm và tích hợp theo phạm vi. Với SaaS, chuyên viên tư vấn gói triển khai phù hợp kèm theo.' },
  ],
  quote: {
    metaTitle: 'Nhận báo giá phần mềm nhân sự HROnline | HROnline',
    metaDescription: 'Gửi thông tin quy mô nhân sự, ngành, số chi nhánh, hình thức SaaS hoặc On-Premise và tính năng quan tâm để nhận báo giá HROnline.',
    eyebrow: 'Nhận báo giá', title: 'Nhận báo giá HROnline', lead: 'Điền thông tin dưới đây, chuyên viên HROnline sẽ gửi báo giá và phương án triển khai phù hợp.',
    submit: 'Gửi yêu cầu báo giá', package: 'Gói quan tâm', unsure: 'Chưa chắc – cần tư vấn',
    aside: ['Báo giá theo đúng quy mô và tính năng', 'So sánh phương án SaaS và On-Premise', 'Lộ trình triển khai theo giai đoạn', 'Không ràng buộc khi gửi yêu cầu'],
    thanksTitle: 'Cảm ơn bạn đã gửi yêu cầu báo giá', thanksText: 'Chuyên viên HROnline sẽ liên hệ để làm rõ nhu cầu và gửi báo giá chi tiết.',
  },
};
export type PricingContent = typeof pricing;
