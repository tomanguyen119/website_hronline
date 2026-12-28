import type { StoriesContent } from '../types';

/**
 * Câu chuyện khách hàng và tin tức giữ lại từ website cũ. Chỉ dùng thông tin website cũ đã công bố (tên khách hàng,
 * giới thiệu doanh nghiệp, thách thức, phân hệ sử dụng). Không thêm số liệu kết quả hay trích dẫn; `results` để trống
 * khi bài gốc không nêu kết quả cụ thể. Ảnh bìa là ảnh chụp HrOnline 2.0, không dùng ảnh hệ thống cũ.
 */
export const stories: StoriesContent = {
  'sushi-tei': {
    key: 'sushi-tei', kind: 'case',
    title: 'Sushi Tei quản lý ca làm việc, chấm công và tính lương cho chuỗi nhà hàng với HROnline', metaTitle: 'Sushi Tei: ca làm, chấm công và tính lương chuỗi nhà hàng',
    metaDescription: 'Sushi Tei – chuỗi nhà hàng Nhật Bản hơn 80 nhà hàng tại 9 quốc gia – dùng HROnline để quản lý ca làm việc, nghỉ phép, chấm công nhiều hình thức và tính lương.',
    customer: 'Sushi Tei', industry: 'Nhà hàng – F&B', industryKey: 'fnb', date: '2025-03-08', cover: 'roster',
    summary: 'Sushi Tei là thương hiệu nhà hàng Nhật Bản với hơn 80 nhà hàng tại 9 quốc gia. Mở rộng chi nhánh và tính thời vụ của ngành F&B đặt ra yêu cầu cao về quản lý ca làm việc, chấm công và tính lương.',
    challenge: [
      'Mở rộng chi nhánh khiến việc quản lý đồng đều giữa các nhà hàng và theo dõi chấm công tại nhiều địa điểm trở nên phức tạp.',
      'Tính thời vụ: tăng nhân sự dịp lễ, tết và giảm vào mùa thấp điểm, kéo theo quản lý ngày nghỉ, ca làm thêm và chấm công phức tạp.',
    ],
    solution: [
      'Quản lý ca làm việc linh hoạt theo từng nhà hàng.',
      'Tự động hoá quản lý phép năm và đơn nghỉ.',
      'Chấm công bằng nhiều hình thức.',
      'Đánh giá và đào tạo nhân viên; tính lương tự động từ dữ liệu công.',
    ],
    results: [],
    modules: ['shifts', 'attendance', 'requests', 'payroll', 'training'],
  },

  'pi-group': {
    key: 'pi-group', kind: 'case',
    title: 'Pi Group hiện đại hoá quản lý đào tạo cùng HROnline',
    metaDescription: 'Pi Group, doanh nghiệp bất động sản hơn 10 năm, dùng HROnline E-learning để đào tạo trên mọi thiết bị, theo dõi tiến độ, lộ trình học và kiểm tra trực tuyến.',
    customer: 'Pi Group', industry: 'Bất động sản', industryKey: 'real-estate', date: '2025-03-08', cover: 'learningPath',
    summary: 'Pi Group là doanh nghiệp bất động sản với hơn 10 năm hoạt động. Quy mô nhân sự lớn, nhiều chi nhánh đòi hỏi một cách đào tạo hiệu quả và đo lường được.',
    challenge: ['Quản lý nhân sự quy mô lớn trên nhiều chi nhánh.', 'Đào tạo đội ngũ đồng đều và theo dõi được kết quả học tập.'],
    solution: ['Đào tạo trực tuyến trên mọi thiết bị.', 'Theo dõi tiến độ học tập và lộ trình phát triển của từng nhân viên.', 'Bài kiểm tra trực tuyến sau khoá học.'],
    results: ['Nhân viên dễ dàng nắm bắt thông tin về kết quả đào tạo và lộ trình phát triển của mình, chủ động hơn trong việc tự học.'],
    modules: ['training', 'performance'],
  },

  'white-palace': {
    key: 'white-palace', kind: 'case',
    title: 'White Palace quản lý đào tạo hiệu quả với HROnline',
    metaDescription: 'White Palace, trung tâm hội nghị – sự kiện từ năm 2007, dùng HROnline E-learning đào tạo theo từng loại dịch vụ, học trên nhiều thiết bị, kiểm tra và báo cáo.',
    customer: 'White Palace', industry: 'Hội nghị – sự kiện', industryKey: 'hospitality', date: '2025-03-08', cover: 'courses',
    summary: 'White Palace là trung tâm tổ chức hội nghị và sự kiện hoạt động từ năm 2007. Mỗi loại hình dịch vụ cần một chương trình đào tạo riêng cho đội ngũ phục vụ.',
    challenge: ['Đào tạo đội ngũ theo từng loại hình dịch vụ.', 'Tổ chức đào tạo linh hoạt cho nhân viên làm việc theo sự kiện.'],
    solution: ['Khoá học E-learning học trên nhiều thiết bị.', 'Bài kiểm tra trực tuyến.', 'Báo cáo kết quả đào tạo.'],
    results: [],
    modules: ['training'],
  },

  'coffee-chain': {
    key: 'coffee-chain', kind: 'case',
    title: 'Phin Deli tối ưu tính lương cho chuỗi cà phê với HROnline',
    metaDescription: 'Phin Deli dùng HROnline tính lương tự động từ bảng công đã chốt với bảng lương linh hoạt, giảm công sức và rủi ro sai sót khi tính lương thủ công.',
    customer: 'Phin Deli', industry: 'Chuỗi cà phê – F&B', industryKey: 'fnb', date: '2025-03-08', cover: 'payrollSheet',
    summary: 'Chuỗi cà phê có nhiều cửa hàng, nhiều nhân viên theo ca, khiến việc tính lương thủ công tốn nhiều công sức và dễ sai.',
    challenge: ['Tính lương phức tạp với nhiều cửa hàng và nhiều ca.', 'Tốn nguồn lực cho việc tổng hợp và tính toán.', 'Rủi ro sai sót khi tính lương thủ công.'],
    solution: ['Tính lương tự động từ bảng công đã chốt.', 'Bảng lương linh hoạt theo cấu trúc của doanh nghiệp.'],
    results: [],
    modules: ['payroll', 'attendance', 'shifts'],
  },

  'lucky-zone': {
    key: 'lucky-zone', kind: 'case',
    title: 'Lucky Zone quản lý nhân sự ngành giải trí với HROnline',
    metaDescription: 'Lucky Zone, thương hiệu giải trí khởi đầu tại Sài Gòn từ những năm 2000, dùng HROnline quản lý hồ sơ, đào tạo, tuyển dụng tự động và báo cáo nhân sự.',
    customer: 'Lucky Zone', industry: 'Giải trí – dịch vụ', industryKey: 'services', date: '2025-03-08', cover: 'recruitmentPipeline',
    summary: 'Lucky Zone khởi đầu từ một hộp đêm tại Sài Gòn vào những năm 2000 và không ngừng mở rộng. Ngành giải trí có tỷ lệ biến động nhân sự cao và nhu cầu tuyển dụng liên tục.',
    challenge: ['Biến động nhân sự cao.', 'Bộ phận nhân sự quá tải vì tuyển dụng liên tục.'],
    solution: ['Quản lý hồ sơ nhân viên tập trung.', 'Đào tạo nhân viên.', 'Tự động hoá quy trình tuyển dụng.', 'Báo cáo nhân sự.'],
    results: [],
    modules: ['core-hr', 'recruitment', 'training', 'analytics'],
  },

  'jumbo-seafood': {
    key: 'jumbo-seafood', kind: 'case',
    title: 'Jumbo Seafood quản lý ca linh hoạt và tính lương chính xác với HROnline', metaTitle: 'Jumbo Seafood: ca linh hoạt, tính lương chính xác',
    metaDescription: 'Jumbo Seafood, thương hiệu nhà hàng hải sản từ Singapore, dùng HROnline để quản lý ca làm việc linh hoạt, tính lương chính xác và quản lý nhân viên.',
    customer: 'Jumbo Seafood', industry: 'Nhà hàng – F&B', industryKey: 'fnb', date: '2025-03-08', cover: 'shiftSetup',
    summary: 'Jumbo Seafood là thương hiệu nhà hàng hải sản từ Singapore hoạt động tại Việt Nam, cần quản lý ca làm việc linh hoạt và tính lương chính xác cho đội ngũ nhà hàng.',
    challenge: ['Ca làm việc linh hoạt theo hoạt động nhà hàng.', 'Yêu cầu tính lương chính xác.'],
    solution: ['Thiết lập và xếp ca linh hoạt.', 'Tính lương từ dữ liệu công.', 'Quản lý hồ sơ nhân viên.'],
    results: [],
    modules: ['shifts', 'attendance', 'payroll', 'core-hr'],
  },

  'gas-south': {
    key: 'gas-south', kind: 'news',
    title: 'Khởi động dự án phần mềm quản lý nhân sự cho Công ty CP Kinh doanh Khí miền Nam', metaTitle: 'Khởi động dự án phần mềm nhân sự tại Khí miền Nam',
    metaDescription: 'Ngày 01/10/2024, SoftOne và Công ty CP Kinh doanh Khí miền Nam khởi động dự án phần mềm quản lý nhân sự HROnline cho hơn 1.200 nhân sự từ Cà Mau đến Nghệ An.',
    customer: 'Công ty CP Kinh doanh Khí miền Nam', industry: 'Năng lượng – khí', date: '2025-03-24', cover: 'employee360',
    summary: 'Ngày 01/10/2024, Công ty CP Kinh doanh Khí miền Nam và SoftOne khởi động dự án "Phần mềm quản lý nhân sự" (DX07). Doanh nghiệp có hơn 1.200 nhân sự hoạt động từ Cà Mau đến Nghệ An trong các lĩnh vực kinh doanh LPG, CNG / LNG và sản xuất vỏ bình LPG.',
    challenge: [
      'Quy mô hơn 1.200 nhân sự trên địa bàn trải dài từ Cà Mau đến Nghệ An.',
      'Doanh nghiệp đã nghiên cứu hơn 2 năm trước khi lựa chọn giải pháp.',
    ],
    solution: [
      'Phạm vi dự án: hồ sơ nhân sự, tiền lương, thưởng, bảo hiểm, thuế TNCN, chấm công, nghỉ phép, KPI và tuyển dụng.',
      'Ông Nguyễn Thành Danh, Giám đốc SoftOne, cùng đội ngũ triển khai tham dự lễ khởi động.',
    ],
    results: [],
    modules: ['core-hr', 'payroll', 'insurance-tax', 'attendance', 'requests', 'performance', 'recruitment'],
  },

  'vt-healthcare': {
    key: 'vt-healthcare', kind: 'case',
    title: 'Doanh nghiệp phân phối thiết bị y tế chuẩn hoá quản trị nhân sự với HROnline', metaTitle: 'Nhà phân phối thiết bị y tế chuẩn hoá quản trị nhân sự',
    metaDescription: 'Doanh nghiệp hơn 25 năm phân phối thiết bị y tế, kho đạt ISO 9001 / GSP, 4 văn phòng ở ba miền dùng HROnline cho C&B, tuyển dụng, đánh giá và đào tạo.',
    customer: 'VT Healthcare', industry: 'Thiết bị y tế', industryKey: 'healthcare', date: '2025-03-08', cover: 'kpiOverview',
    summary: 'Doanh nghiệp có hơn 25 năm phân phối thiết bị y tế, hệ thống kho đạt chuẩn ISO 9001 / GSP và 4 văn phòng tại TP.HCM, Hà Nội, Đà Nẵng và Cần Thơ.',
    challenge: ['Quản lý nhân sự trên 4 văn phòng ở ba miền.', 'Chuẩn hoá lương thưởng, tuyển dụng, đánh giá và đào tạo.'],
    solution: ['Quản lý lương và phúc lợi (C&B).', 'Tuyển dụng.', 'Đánh giá nhân viên.', 'Đào tạo.'],
    results: [],
    modules: ['payroll', 'recruitment', 'performance', 'training'],
  },

  ttcl: {
    key: 'ttcl', kind: 'case',
    title: 'TTCL Việt Nam quản lý dự án và công việc với HROnline',
    metaDescription: 'TTCL Việt Nam (TVC), doanh nghiệp kỹ thuật, thiết kế và mua sắm, dùng HROnline để phân bổ nguồn lực, phối hợp phòng ban và theo dõi tiến độ dự án.',
    customer: 'TTCL Việt Nam (TVC)', industry: 'Kỹ thuật – thiết kế – mua sắm', industryKey: 'construction', date: '2025-03-08', cover: 'projects',
    summary: 'TTCL Việt Nam (TVC) hoạt động trong lĩnh vực kỹ thuật, thiết kế và mua sắm, triển khai nhiều dự án song song cần phối hợp chặt chẽ giữa các phòng ban.',
    challenge: ['Phân bổ nguồn lực cho nhiều dự án.', 'Phối hợp giữa các phòng ban.', 'Theo dõi tiến độ dự án.'],
    solution: ['Quản lý dự án và công việc.', 'Giao việc, theo dõi tiến độ và khối lượng công việc.'],
    results: [],
    modules: ['tasks', 'work-reports', 'teams'],
  },

  'ql-vietnam': {
    key: 'ql-vietnam', kind: 'case',
    title: 'QL Việt Nam quản trị nhân sự nông nghiệp công nghệ cao với HROnline', metaTitle: 'QL Việt Nam: quản trị nhân sự nông nghiệp công nghệ cao',
    metaDescription: 'QL Việt Nam, thuộc QL Malaysia, có ba công ty 100% vốn nước ngoài và hai trang trại công nghệ cao, dùng HROnline cho tuyển dụng, đào tạo, chấm công, lương.',
    customer: 'QL Việt Nam', industry: 'Nông nghiệp – sản xuất trứng', industryKey: 'agriculture', date: '2025-03-08', cover: 'gpsAttendance',
    summary: 'QL Việt Nam thuộc QL Malaysia, hoạt động trong lĩnh vực nông nghiệp và sản xuất trứng gà với ba công ty 100% vốn nước ngoài và hai trang trại công nghệ cao.',
    challenge: ['Quản lý nhân sự ở nhiều pháp nhân và trang trại.', 'Kết nối và lắng nghe nhân viên làm việc tại trang trại.'],
    solution: ['Tuyển dụng và đào tạo.', 'Chấm công và tính lương.', 'Trò chuyện nội bộ và hộp thư góp ý.'],
    results: [],
    modules: ['recruitment', 'training', 'attendance', 'payroll', 'teams', 'comms'],
  },

  'manufacturing-payroll': {
    key: 'manufacturing-payroll', kind: 'case',
    title: 'TenPao tự động hoá tính lương cho doanh nghiệp sản xuất với HROnline', metaTitle: 'TenPao tự động hoá tính lương cho nhà máy sản xuất',
    metaDescription: 'TenPao, tập đoàn sản xuất bộ nguồn điện thành lập năm 1979 với hàng nghìn nhân viên, dùng HROnline để tự động hoá tính lương và quản lý các khoản phụ cấp.',
    customer: 'TenPao', industry: 'Sản xuất', industryKey: 'manufacturing', date: '2025-03-08', cover: 'payrollConfig', logo: 'tenpao.webp',
    summary: 'TenPao được thành lập năm 1979, có 45 năm kinh nghiệm trong lĩnh vực nguồn điện và hàng nghìn nhân viên. Quy mô lớn khiến việc tính lương và phụ cấp thủ công tốn nhiều thời gian.',
    challenge: ['Tính lương cho hàng nghìn nhân viên.', 'Nhiều loại phụ cấp cần tính chính xác.'],
    solution: ['Tự động hoá tính lương.', 'Quản lý phụ cấp trong bảng lương.'],
    results: [],
    modules: ['payroll', 'attendance', 'shifts'],
  },

  'service-attendance': {
    key: 'service-attendance', kind: 'case',
    title: 'Karaoke Pattaya quản lý chấm công cho ngành dịch vụ với HROnline',
    metaDescription: 'Karaoke Pattaya, điểm đến giải trí tại Hà Nội từ năm 2019, dùng HROnline chấm công để quản lý nhân sự biến động, ca linh hoạt và công chính xác.',
    customer: 'Karaoke Pattaya', industry: 'Giải trí – dịch vụ', industryKey: 'services', date: '2025-03-08', cover: 'attendanceAudit',
    summary: 'Karaoke Pattaya được thành lập năm 2019 tại Hà Nội. Nhân sự biến động và ca làm việc linh hoạt đòi hỏi chấm công chính xác.',
    challenge: ['Nhân sự biến động.', 'Ca làm việc linh hoạt.', 'Đảm bảo dữ liệu chấm công chính xác.'],
    solution: ['Chấm công và bảng công tự động.', 'Xếp ca linh hoạt.'],
    results: [],
    modules: ['attendance', 'shifts', 'requests'],
  },

  'recruitment-digital': {
    key: 'recruitment-digital', kind: 'case',
    title: 'Vissan số hoá quy trình tuyển dụng với HROnline',
    metaDescription: 'Vissan, doanh nghiệp sản xuất thực phẩm, dùng HROnline để số hoá quy trình tuyển dụng, xây dựng bộ câu hỏi phỏng vấn và sắp xếp lịch phỏng vấn ứng viên.',
    customer: 'Vissan', industry: 'Sản xuất thực phẩm', industryKey: 'manufacturing', date: '2025-03-08', cover: 'interviews',
    summary: 'Vissan là doanh nghiệp sản xuất thực phẩm, cần số hoá quy trình tuyển dụng để xử lý nhu cầu tuyển dụng hiệu quả hơn.',
    challenge: ['Quy trình tuyển dụng thủ công.', 'Chuẩn hoá đánh giá ứng viên khi phỏng vấn.'],
    solution: ['Số hoá quy trình tuyển dụng.', 'Bộ câu hỏi phỏng vấn.', 'Sắp xếp lịch phỏng vấn.'],
    results: [],
    modules: ['recruitment', 'calendar'],
  },

  'tech-okr': {
    key: 'tech-okr', kind: 'case',
    title: 'AnyMind Group quản trị mục tiêu với HROnline',
    metaDescription: 'AnyMind Group, doanh nghiệp công nghệ thành lập tại Singapore năm 2016, dùng HROnline để đánh giá hiệu suất, quản trị mục tiêu và đào tạo nhân viên.',
    customer: 'AnyMind Group', industry: 'Công nghệ', industryKey: 'technology', date: '2025-03-08', cover: 'okrOverview',
    summary: 'AnyMind Group thành lập tại Singapore năm 2016, hoạt động trong lĩnh vực thương mại điện tử và D2C với sứ mệnh thúc đẩy chuyển đổi số cho doanh nghiệp.',
    challenge: ['Đánh giá hiệu suất nhất quán.', 'Quản trị mục tiêu xuyên suốt tổ chức.'],
    solution: ['Đánh giá hiệu suất.', 'Quản trị mục tiêu.', 'Đào tạo.'],
    results: [],
    modules: ['performance', 'training'],
  },

  'softone-award-2021': {
    key: 'softone-award-2021', kind: 'news',
    title: 'SoftOne nhận danh hiệu "Thương hiệu hàng đầu Việt Nam 2021"',
    metaDescription: 'Ngày 25/12/2021, SoftOne – đơn vị phát triển HROnline và CRM24 – nhận danh hiệu "Thương hiệu hàng đầu Việt Nam 2021".',
    customer: 'SoftOne', industry: 'Tin tức công ty', date: '2022-01-03',
    summary: 'Ngày 25/12/2021, SoftOne – đơn vị phát triển các sản phẩm HROnline và CRM24 – nhận danh hiệu "Thương hiệu hàng đầu Việt Nam 2021".',
    challenge: [],
    solution: ['Các sản phẩm được giới thiệu: HROnline (quản trị nhân sự) và CRM24 (quản lý khách hàng).'],
    results: ['Theo công bố của SoftOne tại thời điểm nhận giải: hơn 3.000 khách hàng, hơn 150 ngành nghề và hơn 100 dự án.'],
    modules: [],
  },

  'seminar-digital-breakthrough': {
    key: 'seminar-digital-breakthrough', kind: 'news',
    title: 'HROnline tham dự hội thảo về chuyển đổi số cho doanh nghiệp',
    metaDescription: 'Hội thảo do ITPC phối hợp cùng VIAC và VECOM tổ chức về chuyển đổi số cho doanh nghiệp, với sự tham gia của SoftOne (HROnline), Base và Digitech.',
    customer: 'ITPC – VIAC – VECOM', industry: 'Sự kiện', date: '2021-04-23',
    summary: 'Hội thảo về chuyển đổi số cho doanh nghiệp do ITPC phối hợp cùng VIAC và VECOM tổ chức. SoftOne (HROnline), Base và Digitech tham gia chia sẻ giải pháp.',
    challenge: [],
    solution: ['SoftOne giới thiệu giải pháp quản trị nhân sự HROnline cho doanh nghiệp.'],
    results: [],
    modules: [],
  },

  'seminar-hcmc': {
    key: 'seminar-hcmc', kind: 'news',
    title: 'HROnline tại hội thảo "Phát triển năng lực – Chuyển đổi số cho doanh nghiệp"', metaTitle: 'HROnline tại hội thảo Chuyển đổi số cho doanh nghiệp',
    metaDescription: 'Ngày 31/03/2021, Bộ KH&ĐT phối hợp UBND TP.HCM tổ chức hội thảo "Phát triển năng lực – Chuyển đổi số cho doanh nghiệp" với sự tham gia của HROnline.',
    customer: 'Bộ KH&ĐT – UBND TP.HCM', industry: 'Sự kiện', date: '2021-04-01',
    summary: 'Ngày 31/03/2021, Bộ Kế hoạch và Đầu tư phối hợp cùng UBND TP.HCM tổ chức hội thảo "Phát triển năng lực – Chuyển đổi số cho doanh nghiệp". HROnline, Base, Atalink và Digitech tham gia giới thiệu giải pháp.',
    challenge: [],
    solution: ['HROnline giới thiệu giải pháp số hoá quản trị nhân sự cho doanh nghiệp.'],
    results: [],
    modules: [],
  },
};
