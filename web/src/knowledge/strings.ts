import type { L, LawStatus, LawType, TemplateGroup } from './types';

/** UI texts of the knowledge-centre pages (page modules only). */
const vi = {
  eyebrow: 'Trung tâm kiến thức nhân sự',
  updated: 'Cập nhật', asOf: 'Số liệu pháp lý cập nhật đến 12/2026, áp dụng cho năm 2027',
  disclaimer: 'Nội dung mang tính tham khảo nghiệp vụ, được HROnline đối chiếu với văn bản pháp luật hiện hành. Với tình huống cụ thể, hãy đối chiếu văn bản gốc hoặc hỏi ý kiến cơ quan quản lý / luật sư.',
  search: { label: 'Tìm trong kho kiến thức', placeholder: 'Ví dụ: hợp đồng thử việc, tăng ca, NĐ 399, BHTN…', results: '{n} kết quả', none: 'Chưa có kết quả. Thử từ khóa ngắn hơn hoặc xem các mục bên dưới.', types: { template: 'Biểu mẫu', law: 'Văn bản luật', tool: 'Công cụ', term: 'Thuật ngữ' } },
  pillars: 'Các trụ cột kiến thức', popular: 'Được dùng nhiều nhất', latestBlog: 'Bài viết mới về quản trị nhân sự', allArticles: 'Xem tất cả bài viết',
  comingSoon: 'Sắp ra mắt', open: 'Mở', viewAll: 'Xem tất cả',
  hub: {
    title: 'Kiến thức nhân sự cho người làm HR tại Việt Nam',
    lead: 'Biểu mẫu tải về dùng ngay, văn bản luật tóm tắt theo việc doanh nghiệp phải làm, công cụ tính lương – bảo hiểm – thuế theo quy định 2027, từ điển thuật ngữ và lịch hạn pháp lý. Mỗi nội dung đều dẫn điều khoản cụ thể.',
    pillars: {
      blog: ['Bài viết chuyên sâu', 'Hướng dẫn nghiệp vụ từ tình huống thật: lương, BHXH, thuế, tuyển dụng, KPI, luật lao động.'],
      templates: ['Biểu mẫu nhân sự', 'Hợp đồng, quyết định, đơn từ, bảng lương – Word/Excel, giải thích từng trường và lỗi hay gặp.'],
      laws: ['Văn bản luật', 'Văn bản còn hiệu lực, điều khoản HR cần nhớ và việc doanh nghiệp phải làm.'],
      tools: ['Công cụ tính', 'Gross – Net, BHXH, thuế TNCN 5 bậc, tăng ca, thôi việc, phép năm, thai sản.'],
      glossary: ['Từ điển nhân sự', 'Thuật ngữ HR Việt – Anh, định nghĩa ngắn gọn, đúng ngữ cảnh pháp lý Việt Nam.'],
      calendar: ['Lịch pháp lý 2027', 'Hạn khai thuế theo quý, quyết toán, BHXH, báo cáo lao động theo từng tháng.'],
      quizzes: ['Trắc nghiệm & chứng nhận', 'Luật lao động, BHXH, thuế TNCN, C&B, tuyển dụng; DISC và EQ tự đánh giá; thi lấy chứng nhận in được vào hồ sơ.'],
      future: ['Tương lai ngành nhân sự', 'AI trong HR, làm việc hybrid, people analytics và kỹ năng mới của người làm nhân sự.'],
    },
    pains: {
      title: 'Những việc HR hay vướng nhất – và nơi tìm câu trả lời',
      items: [
        ['Lương tối thiểu vùng tăng từ 01/01/2027', 'Rà lại lương ghi trong hợp đồng, mức đóng BHXH sàn và trần BHTN của từng chi nhánh.', 'law:min-wage-2027'],
        ['Thuế TNCN biểu 5 bậc, giảm trừ 15,5 triệu', 'Tính lại thuế tạm khấu trừ và chuẩn bị quyết toán năm 2026 theo luật mới.', 'tool:pit'],
        ['Khai thuế TNCN theo quý từ 01/7/2026', 'Không còn khai tháng với thu nhập tiền lương – lịch nộp tờ khai đã thay đổi.', 'kc-calendar'],
        ['Chấm dứt hợp đồng đúng luật', 'Thời hạn báo trước, trợ cấp thôi việc, chốt sổ BHXH và quyết toán trong 14 ngày làm việc.', 'template:termination-decision'],
      ],
    },
  },
  templates: {
    lead: 'Mỗi biểu mẫu kèm mục đích, căn cứ pháp lý, giải thích từng trường, lỗi thường gặp và bản xem trước. Tải về dùng ngay, dữ liệu mẫu là thông tin giả định.',
    filter: 'Lọc theo nhóm', all: 'Tất cả', count: '{n} biểu mẫu',
    purpose: 'Dùng để làm gì', pain: 'Vấn đề thường gặp', legal: 'Căn cứ pháp lý', fields: 'Giải thích các trường chính', field: 'Trường', note: 'Cách điền / lưu ý',
    mistakes: 'Lỗi thường gặp', preview: 'Xem trước biểu mẫu', previewNote: 'Bản xem trước rút gọn. File tải về có đầy đủ định dạng để chỉnh sửa.',
    download: 'Tải file', docx: 'Word (.docx)', xlsx: 'Excel (.xlsx)', format: 'Định dạng', placeholder: 'Dữ liệu trong file là thông tin giả định, thay bằng thông tin của doanh nghiệp.',
    groups: { recruitment: 'Tuyển dụng', contract: 'Hợp đồng', onboarding: 'Hội nhập', time: 'Chấm công & nghỉ phép', payroll: 'Lương & phúc lợi', performance: 'Đánh giá & đào tạo', discipline: 'Kỷ luật & nội quy', offboarding: 'Nghỉ việc', policy: 'Chính sách' } as Record<TemplateGroup, string>,
  },
  laws: {
    lead: 'Văn bản HR phải nắm, tóm tắt theo việc doanh nghiệp phải làm. Mỗi văn bản ghi số hiệu, ngày ban hành, ngày hiệu lực, tình trạng và điều khoản chính.',
    number: 'Số hiệu', type: 'Loại văn bản', issuer: 'Cơ quan ban hành', issued: 'Ngày ban hành', effective: 'Ngày hiệu lực', status: 'Tình trạng',
    replaces: 'Thay thế', replacedBy: 'Được thay thế bởi', mustDo: 'Doanh nghiệp phải làm gì', keyArticles: 'Điều khoản HR cần nhớ', pain: 'Vì sao HR cần quan tâm',
    medium: 'Một số chi tiết được tổng hợp từ nguồn thứ cấp; hãy đối chiếu văn bản gốc trên Công báo trước khi áp dụng cho hồ sơ cụ thể.',
    types: { code: 'Bộ luật', law: 'Luật', resolution: 'Nghị quyết', decree: 'Nghị định', circular: 'Thông tư', decision: 'Quyết định' } as Record<LawType, string>,
    statuses: { 'in-force': 'Còn hiệu lực', replaced: 'Hết hiệu lực', upcoming: 'Sắp có hiệu lực' } as Record<LawStatus, string>,
    count: '{n} văn bản', filter: 'Lọc theo tình trạng', all: 'Tất cả',
  },
  tools: {
    lead: 'Máy tính chạy ngay trên trình duyệt, không lưu dữ liệu bạn nhập. Mức lương tối thiểu, lương cơ sở, tỷ lệ bảo hiểm và biểu thuế áp dụng từ 01/01/2027.',
    how: 'Cách tính', example: 'Ví dụ', legal: 'Căn cứ', result: 'Kết quả', ratesNote: 'Thông số đang dùng',
    privacy: 'Tính toán thực hiện trên máy của bạn; HROnline không gửi hay lưu số liệu bạn nhập.',
  },
  glossary: { lead: 'Thuật ngữ nhân sự, tiền lương, bảo hiểm, thuế và pháp lý lao động – định nghĩa ngắn gọn bằng tiếng Việt kèm thuật ngữ tiếng Anh tương ứng.', filter: 'Lọc thuật ngữ', count: '{n} thuật ngữ', letters: 'Chữ cái', en: 'Tiếng Anh' },
  calendar: {
    lead: 'Các mốc hạn nhân sự – thuế – bảo hiểm năm 2027, sắp theo tháng. Hạn rơi vào ngày nghỉ được lùi sang ngày làm việc tiếp theo theo Luật Quản lý thuế; với BHXH, hãy kiểm tra thông báo của cơ quan BHXH địa phương.',
    monthly: 'Việc lặp lại hằng tháng', months: ['Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6', 'Tháng 7', 'Tháng 8', 'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12'],
    areas: { tax: 'Thuế', insurance: 'Bảo hiểm', labour: 'Lao động', union: 'Công đoàn', holiday: 'Nghỉ lễ' },
    during: 'Trong tháng',
  },
  related: { laws: 'Văn bản liên quan', tools: 'Công cụ liên quan', templates: 'Biểu mẫu liên quan', articles: 'Bài viết liên quan' },
  faq: 'Câu hỏi thường gặp', onThisPage: 'Trên trang này',
  cta: { title: 'Để phần mềm làm phần việc lặp lại', text: 'HROnline quản lý hồ sơ, hợp đồng, chấm công, tính lương, BHXH và thuế TNCN trên một hệ thống – biểu mẫu sinh từ dữ liệu, không nhập lại.' },
};
type Strings = typeof vi;
const en: Strings = {
  eyebrow: 'HR knowledge centre',
  updated: 'Updated', asOf: 'Legal figures as of 12/2026, applicable in 2027',
  disclaimer: 'Practical guidance checked by HROnline against the legislation in force. For a specific case, check the original text or ask the authority or a lawyer.',
  search: { label: 'Search the knowledge centre', placeholder: 'e.g. probation contract, overtime, Decree 399, unemployment…', results: '{n} results', none: 'No results yet. Try a shorter keyword or browse the sections below.', types: { template: 'Template', law: 'Law', tool: 'Calculator', term: 'Term' } },
  pillars: 'Knowledge pillars', popular: 'Most used', latestBlog: 'Latest HR management articles', allArticles: 'All articles',
  comingSoon: 'Coming soon', open: 'Open', viewAll: 'View all',
  hub: {
    title: 'HR knowledge for people who run HR in Vietnam',
    lead: 'Ready-to-use templates, laws summarised as what the employer must do, payroll, insurance and tax calculators for 2027, an HR glossary and a compliance calendar. Every item cites the article it relies on.',
    pillars: {
      blog: ['In-depth articles', 'Practical guides from real cases: payroll, social insurance, tax, hiring, KPIs, labour law.'],
      templates: ['HR templates', 'Contracts, decisions, requests and payroll sheets in Word/Excel, every field explained.'],
      laws: ['HR laws', 'The documents in force, the articles HR must remember and what the employer has to do.'],
      tools: ['Calculators', 'Gross to net, social insurance, 5-bracket PIT, overtime, severance, annual leave, maternity.'],
      glossary: ['HR glossary', 'Vietnamese–English HR terms with short definitions in Vietnam’s legal context.'],
      calendar: ['Compliance calendar 2027', 'Quarterly PIT returns, finalisation, social insurance and labour reports month by month.'],
      quizzes: ['Quizzes & certificates', 'Labour law, social insurance, PIT, C&B and recruitment; DISC and EQ self-assessments; exams with a printable certificate.'],
      future: ['Future of HR', 'AI in HR, hybrid work, people analytics and the new skills HR needs.'],
    },
    pains: {
      title: 'Where HR teams get stuck most – and where to find the answer',
      items: [
        ['Regional minimum wage rises on 01/01/2027', 'Check contract wages, the insurance floor and the unemployment-insurance ceiling of each branch.', 'law:min-wage-2027'],
        ['5-bracket PIT, 15.5 million personal deduction', 'Recalculate withholding and prepare the 2026 finalisation under the new law.', 'tool:pit'],
        ['Quarterly PIT returns from 01/07/2026', 'Monthly returns for employment income are gone – the filing calendar has changed.', 'kc-calendar'],
        ['Terminating a contract lawfully', 'Notice periods, severance, closing the insurance book and settlement within 14 working days.', 'template:termination-decision'],
      ],
    },
  },
  templates: {
    lead: 'Each template comes with its purpose, legal basis, every field explained, common mistakes and a preview. Download and use; sample data is fictitious.',
    filter: 'Filter by group', all: 'All', count: '{n} templates',
    purpose: 'What it is for', pain: 'The usual problem', legal: 'Legal basis', fields: 'Key fields explained', field: 'Field', note: 'How to fill it / watch out',
    mistakes: 'Common mistakes', preview: 'Template preview', previewNote: 'Shortened preview. The download is fully formatted and editable.',
    download: 'Download', docx: 'Word (.docx)', xlsx: 'Excel (.xlsx)', format: 'Format', placeholder: 'All data in the file is fictitious; replace it with your company’s details.',
    groups: { recruitment: 'Recruitment', contract: 'Contracts', onboarding: 'Onboarding', time: 'Time & leave', payroll: 'Pay & benefits', performance: 'Performance & training', discipline: 'Discipline & rules', offboarding: 'Offboarding', policy: 'Policies' },
  },
  laws: {
    lead: 'The documents every HR team must know, summarised as what the employer must do: number, dates, status and key articles.',
    number: 'Number', type: 'Type', issuer: 'Issued by', issued: 'Issued', effective: 'In force from', status: 'Status',
    replaces: 'Replaces', replacedBy: 'Replaced by', mustDo: 'What the employer must do', keyArticles: 'Articles HR must remember', pain: 'Why HR should care',
    medium: 'Some details are compiled from secondary sources; check the original text in the Official Gazette before relying on them for a specific filing.',
    types: { code: 'Code', law: 'Law', resolution: 'Resolution', decree: 'Decree', circular: 'Circular', decision: 'Decision' },
    statuses: { 'in-force': 'In force', replaced: 'No longer in force', upcoming: 'Upcoming' },
    count: '{n} documents', filter: 'Filter by status', all: 'All',
  },
  tools: {
    lead: 'Calculators run in your browser and store nothing you enter. Minimum wage, base salary, insurance rates and the tax table apply from 01/01/2027.',
    how: 'How it is calculated', example: 'Example', legal: 'Legal basis', result: 'Result', ratesNote: 'Figures used',
    privacy: 'Calculated on your device; HROnline does not send or store the figures you enter.',
  },
  glossary: { lead: 'HR, payroll, insurance, tax and labour-law terms – short definitions with the matching Vietnamese term.', filter: 'Filter terms', count: '{n} terms', letters: 'Letters', en: 'Vietnamese' },
  calendar: {
    lead: 'HR, tax and insurance deadlines in Vietnam for 2027, month by month. A tax deadline that falls on a day off moves to the next working day (Law on Tax Administration); for social insurance, check your local office’s notice.',
    monthly: 'Every month', months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    areas: { tax: 'Tax', insurance: 'Insurance', labour: 'Labour', union: 'Union', holiday: 'Holiday' },
    during: 'During the month',
  },
  related: { laws: 'Related laws', tools: 'Related calculators', templates: 'Related templates', articles: 'Related articles' },
  faq: 'Frequently asked questions', onThisPage: 'On this page',
  cta: { title: 'Let software do the repetitive part', text: 'HROnline keeps records, contracts, attendance, payroll, social insurance and PIT in one system – forms are generated from the data, never re-typed.' },
};
export const kcStrings: Record<L, Strings> = { vi, en };
export const fmt = (s: string, n: number | string) => s.replace('{n}', String(n));
