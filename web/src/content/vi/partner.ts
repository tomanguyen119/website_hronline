// Partner programme page (/doi-tac). Loaded with the "pricing" content section.
// No commission figures here: they come only from site.partner.commission once the owner sets them.

export type PartnerType = 'REFERRAL' | 'COLLABORATOR' | 'RESELLER';
type Opt = [string, string];

export const partner = {
  metaTitle: 'Chương trình đối tác HROnline – Giới thiệu khách hàng, cộng tác viên, đại lý',
  metaDescription: 'Đăng ký trở thành đối tác HROnline: giới thiệu khách hàng, cộng tác viên tư vấn hoặc đại lý triển khai phần mềm nhân sự On Cloud và On Premise. Có đào tạo, tài khoản demo và bộ tài liệu bán hàng.',
  eyebrow: 'Chương trình đối tác',
  title: 'Cùng HROnline đưa nền tảng nhân sự đến doanh nghiệp Việt',
  lead: 'Bạn làm nhân sự, kế toán, tư vấn hay phần mềm và thường được doanh nghiệp hỏi nên dùng phần mềm nhân sự nào? Hãy trở thành đối tác: giới thiệu, tư vấn hoặc triển khai HROnline, có đội ngũ HROnline hỗ trợ ở từng bước.',
  heroCta: 'Đăng ký làm đối tác', heroSecondary: 'Xem cách hoạt động',
  typesTitle: 'Ba hình thức hợp tác', typesLead: 'Chọn hình thức phù hợp với thời gian và nguồn lực của bạn. Có thể bắt đầu từ giới thiệu rồi chuyển sang hình thức cao hơn.',
  typeLabels: { suits: 'Phù hợp với', you: 'Bạn làm gì', we: 'HROnline hỗ trợ', commitment: 'Cam kết' },
  types: {
    REFERRAL: {
      name: 'Giới thiệu khách hàng', short: 'Giới thiệu',
      suits: 'Bất kỳ ai có mối quan hệ với doanh nghiệp: người làm nhân sự, kế toán, luật sư, chủ doanh nghiệp, khách hàng hiện tại.',
      you: 'Giới thiệu doanh nghiệp có nhu cầu và đăng ký thông tin khách hàng với HROnline.',
      we: 'HROnline tư vấn, demo, báo giá, ký hợp đồng và triển khai cho khách hàng.',
      commitment: 'Không yêu cầu doanh số tối thiểu. Ký thỏa thuận giới thiệu đơn giản.',
    },
    COLLABORATOR: {
      name: 'Cộng tác viên', short: 'Cộng tác viên',
      suits: 'Cá nhân hoặc nhóm tư vấn nhân sự, kế toán, chuyển đổi số muốn chủ động tư vấn khách hàng.',
      you: 'Tìm hiểu nhu cầu, giới thiệu sản phẩm, cùng HROnline demo và chốt hợp đồng với khách hàng.',
      we: 'Đào tạo sản phẩm, tài khoản demo, bộ tài liệu bán hàng, chuyên viên hỗ trợ demo và báo giá.',
      commitment: 'Hoàn thành buổi đào tạo sản phẩm. Ký hợp đồng cộng tác viên.',
    },
    RESELLER: {
      name: 'Đại lý / Đối tác triển khai', short: 'Đại lý',
      suits: 'Công ty phần mềm, công ty tư vấn, dịch vụ kế toán – nhân sự có đội ngũ bán hàng và kỹ thuật.',
      you: 'Bán, triển khai, đào tạo và hỗ trợ khách hàng theo tiêu chuẩn HROnline.',
      we: 'Đào tạo chuyên sâu về triển khai, tài liệu kỹ thuật, tài liệu đồng thương hiệu, hỗ trợ cấp 2 từ đội HROnline.',
      commitment: 'Là doanh nghiệp có pháp nhân. Có nhân sự được đào tạo triển khai. Ký hợp đồng đại lý.',
    },
  } as Record<PartnerType, { name: string; short: string; suits: string; you: string; we: string; commitment: string }>,
  stepsTitle: 'Cách hoạt động',
  steps: [
    { title: 'Đăng ký', text: 'Điền biểu mẫu đăng ký đối tác trên trang này.' },
    { title: 'HROnline liên hệ', text: 'Trong vòng 2 ngày làm việc, chuyên viên phụ trách đối tác liên hệ để trao đổi.' },
    { title: 'Bắt đầu', text: 'Ký thỏa thuận, đào tạo sản phẩm, nhận tài khoản demo và bộ tài liệu bán hàng.' },
    { title: 'Đăng ký khách hàng', text: 'Gửi thông tin doanh nghiệp bạn giới thiệu hoặc đang tư vấn.' },
    { title: 'Xác nhận khách hàng mới', text: 'HROnline kiểm tra trên CRM và xác nhận khách hàng chưa có người phụ trách, tránh trùng giữa các đối tác.' },
    { title: 'Chốt hợp đồng', text: 'Khách hàng ký hợp đồng với HROnline hoặc với đại lý, tùy hình thức hợp tác.' },
    { title: 'Nhận thanh toán', text: 'Hoa hồng hoặc chiết khấu được chi trả theo hợp đồng đối tác.' },
  ],
  supportTitle: 'HROnline hỗ trợ đối tác',
  support: [
    { title: 'Đào tạo sản phẩm', text: 'Buổi đào tạo về các phân hệ, cách tìm hiểu nhu cầu và các câu hỏi thường gặp của khách hàng.' },
    { title: 'Demo cùng đối tác', text: 'Chuyên viên HROnline tham gia demo với khách hàng của bạn khi cần.' },
    { title: 'Tài liệu đồng thương hiệu', text: 'Bộ giới thiệu, tài liệu sản phẩm có thể dùng cùng thương hiệu của đối tác theo thỏa thuận.' },
    { title: 'Trung tâm kiến thức', text: 'Bài viết, biểu mẫu, văn bản luật và công cụ tính nhân sự để chia sẻ với khách hàng.' },
  ],
  benefitsTitle: 'Quyền lợi của đối tác',
  benefitsDefault: 'Hoa hồng/chiết khấu cạnh tranh theo từng loại hình đối tác và gói dịch vụ (On Cloud / On Premise), quy định rõ trong hợp đồng đối tác.',
  benefitLabels: { referral: 'Giới thiệu khách hàng', collaborator: 'Cộng tác viên', reseller: 'Đại lý / Đối tác triển khai', paymentTerms: 'Thanh toán' },
  benefits: [
    'Sản phẩm có cả On Cloud và On Premise, phù hợp nhiều quy mô doanh nghiệp',
    'Quy tắc ghi nhận khách hàng rõ ràng: khách hàng được xác nhận trên CRM trước khi tư vấn',
    'Đội ngũ HROnline đảm nhận phần tư vấn chuyên sâu, demo và triển khai khi cần',
  ],
  promoTitle: 'Ưu đãi mở đầu cho khách hàng của đối tác',
  faqTitle: 'Câu hỏi thường gặp',
  faq: [
    { q: 'Cá nhân có đăng ký làm đối tác được không?', a: 'Được, với hình thức Giới thiệu khách hàng và Cộng tác viên. Hình thức Đại lý / Đối tác triển khai cần doanh nghiệp có pháp nhân và mã số thuế.' },
    { q: 'Hoa hồng của cá nhân có bị khấu trừ thuế không?', a: 'Có thể. Với cá nhân, khoản hoa hồng là thu nhập chịu thuế TNCN; HROnline khấu trừ thuế theo quy định hiện hành (nếu thuộc diện khấu trừ) trước khi chi trả và cung cấp chứng từ khấu trừ khi được yêu cầu. Mức khấu trừ cụ thể áp dụng theo quy định tại thời điểm chi trả.' },
    { q: 'Có cần ký hợp đồng không?', a: 'Có. Mỗi hình thức có thỏa thuận hoặc hợp đồng riêng, quy định quyền lợi, trách nhiệm, cách ghi nhận khách hàng và thanh toán.' },
    { q: 'Nếu khách hàng tôi giới thiệu đã được người khác giới thiệu thì sao?', a: 'HROnline kiểm tra trên CRM khi bạn đăng ký khách hàng. Khách hàng được ghi nhận cho đối tác đăng ký hợp lệ trước; trường hợp trùng được thông báo ngay để bạn không mất công tư vấn.' },
    { q: 'Khi nào tôi nhận được hoa hồng?', a: 'Theo hợp đồng đối tác. Điều kiện và thời hạn chi trả được ghi rõ trong hợp đồng, thường gắn với việc khách hàng ký hợp đồng và thanh toán.' },
    { q: 'Tôi đang là khách hàng HROnline, có làm đối tác được không?', a: 'Được. Khách hàng hiện tại hiểu sản phẩm vì đã trực tiếp sử dụng. Hãy chọn hình thức Giới thiệu khách hàng khi đăng ký.' },
    { q: 'Tôi chưa có kinh nghiệm bán phần mềm, có tham gia được không?', a: 'Được. Hình thức Giới thiệu khách hàng không cần kinh nghiệm bán hàng; HROnline đảm nhận tư vấn và triển khai.' },
  ],
  form: {
    title: 'Đăng ký làm đối tác HROnline', lead: 'Điền thông tin dưới đây. Chuyên viên phụ trách đối tác sẽ liên hệ trong vòng 2 ngày làm việc.',
    contactTitle: 'Liên hệ chương trình đối tác', contactLead: 'Cần trao đổi trước khi đăng ký? Gọi hoặc gửi email cho HROnline.',
    fields: {
      type: 'Hình thức hợp tác', fullName: 'Họ và tên', phone: 'Số điện thoại', email: 'Email', province: 'Tỉnh / thành phố',
      companyName: 'Tên doanh nghiệp', taxCode: 'Mã số thuế', occupation: 'Nghề nghiệp / lĩnh vực', experience: 'Kinh nghiệm bán phần mềm cho doanh nghiệp',
      expectedCustomers: 'Số khách hàng dự kiến mỗi năm', targets: 'Ngành hoặc khu vực khách hàng mục tiêu', source: 'Bạn biết đến chương trình qua', note: 'Ghi chú',
      companyHint: 'Bắt buộc với hình thức Đại lý / Đối tác triển khai.', notePlaceholder: 'Ví dụ: tôi đang tư vấn nhân sự cho một số doanh nghiệp sản xuất tại Bình Dương…',
      targetsPlaceholder: 'Ví dụ: sản xuất, bán lẻ; TP. Hồ Chí Minh, Đồng Nai',
      consent: 'Tôi đồng ý để HROnline xử lý thông tin trên nhằm liên hệ về chương trình đối tác, theo', consentLink: 'chính sách bảo mật',
    },
    options: {
      occupation: [['HR', 'Nhân sự'], ['ACCOUNTING', 'Kế toán'], ['CONSULTING', 'Tư vấn'], ['IT', 'Phần mềm / IT'], ['OTHER', 'Khác']] as Opt[],
      experience: [['NONE', 'Chưa có'], ['LT1', 'Dưới 1 năm'], ['Y1_3', '1 – 3 năm'], ['GT3', 'Trên 3 năm']] as Opt[],
      expectedCustomers: [['1-5', '1 – 5'], ['6-20', '6 – 20'], ['21-50', '21 – 50'], ['50+', 'Trên 50'], ['UNSURE', 'Chưa xác định']] as Opt[],
      source: [['SEARCH', 'Tìm kiếm Google'], ['SOCIAL', 'Mạng xã hội'], ['FRIEND', 'Người quen giới thiệu'], ['EVENT', 'Hội thảo, sự kiện'], ['CUSTOMER', 'Đang là khách hàng HROnline'], ['OTHER', 'Khác']] as Opt[],
    },
    errors: { taxCode: 'Mã số thuế gồm 10 hoặc 13 chữ số (có thể có dấu gạch).' },
    submit: 'Gửi đăng ký', sending: 'Đang gửi…',
    successTitle: 'Đã nhận đăng ký của bạn', successText: 'Cảm ơn bạn đã quan tâm đến chương trình đối tác HROnline. Chuyên viên phụ trách sẽ liên hệ trong vòng 2 ngày làm việc.',
    successCode: 'Mã đăng ký', successBack: 'Về trang chủ',
  },
};
export type PartnerContent = typeof partner;
