import type { L } from './types';

/**
 * Names and meta texts of the knowledge-centre hub and list pages. Small on purpose: seo/head.ts imports it (main bundle)
 * for breadcrumbs and titles; everything else lives in the page modules.
 */
export const kcPages = {
  vi: {
    'kc-hub': { name: 'Kiến thức nhân sự', title: 'Kiến thức nhân sự: biểu mẫu, luật, công cụ tính – HROnline', description: 'Trung tâm kiến thức nhân sự: biểu mẫu tải về, luật lao động, BHXH, thuế TNCN cập nhật 2027, công cụ tính lương, từ điển HR và lịch pháp lý.' },
    'kc-templates': { name: 'Biểu mẫu nhân sự', title: 'Biểu mẫu nhân sự miễn phí (Word, Excel) 2027 – HROnline', description: 'Hợp đồng lao động, thử việc, offer, mô tả công việc, chấm dứt, nội quy, thang bảng lương, bảng lương: giải thích từng trường, căn cứ pháp lý, lỗi thường gặp.' },
    'kc-laws': { name: 'Văn bản luật nhân sự', title: 'Văn bản luật nhân sự 2027: BLLĐ, BHXH, thuế TNCN – HROnline', description: 'Các văn bản HR phải nắm: hiệu lực, tình trạng, điều khoản chính và việc doanh nghiệp phải làm – tóm tắt bởi HROnline, đối chiếu với văn bản gốc.' },
    'kc-tools': { name: 'Công cụ tính nhân sự', title: 'Công cụ tính lương Gross – Net, BHXH, thuế TNCN – HROnline', description: 'Máy tính miễn phí cho HR: lương Gross sang Net và ngược lại, bảo hiểm, thuế TNCN 5 bậc, tiền tăng ca, trợ cấp thôi việc, phép năm, thai sản.' },
    'kc-glossary': { name: 'Từ điển nhân sự', title: 'Từ điển thuật ngữ nhân sự Việt – Anh (HR Glossary) – HROnline', description: 'Hơn 150 thuật ngữ nhân sự, tiền lương, bảo hiểm, thuế và pháp lý lao động, giải thích ngắn gọn bằng tiếng Việt và tiếng Anh, tra cứu theo A–Z.' },
    'kc-quizzes': { name: 'Trắc nghiệm nhân sự', title: 'Trắc nghiệm nhân sự: luật lao động, BHXH, DISC – HROnline', description: 'Trắc nghiệm miễn phí cho HR: luật lao động 2026, BHXH, thuế TNCN, C&B, tuyển dụng; DISC và EQ tự đánh giá; thi lấy chứng nhận in được vào hồ sơ.' },
    'kc-certificate': { name: 'Chứng nhận', title: 'Chứng nhận hoàn thành bài đánh giá – HROnline', description: 'Chứng nhận do Hệ thống đánh giá HROnline cấp tự động khi hoàn thành bài đánh giá kiến thức nhân sự.' },
    'kc-verify': { name: 'Xác thực chứng nhận', title: 'Xác thực chứng nhận HROnline', description: 'Nhập mã chứng nhận để kiểm tra chứng nhận do Hệ thống đánh giá HROnline cấp.' },
    'kc-calendar': { name: 'Lịch pháp lý nhân sự 2027', title: 'Lịch pháp lý nhân sự 2027: hạn thuế TNCN, BHXH, báo cáo', description: 'Toàn bộ mốc hạn HR năm 2027 theo tháng và quý: khai thuế TNCN theo quý, quyết toán, đóng BHXH, kinh phí công đoàn, báo cáo sử dụng lao động, ngày nghỉ lễ.' },
  },
  en: {
    'kc-hub': { name: 'HR knowledge centre', title: 'HR knowledge centre: templates, laws, calculators – HROnline', description: 'What HR teams in Vietnam use every day: templates, labour, social insurance and PIT law updated for 2027, payroll calculators, a glossary and a calendar.' },
    'kc-templates': { name: 'HR templates', title: 'Free HR templates for Vietnam (Word, Excel) – HROnline', description: 'Labour contracts, probation, offers, job descriptions, termination, work rules, pay scales and payroll – each field explained with legal basis and pitfalls.' },
    'kc-laws': { name: 'HR laws', title: 'Vietnam HR laws 2027: Labour Code, insurance, PIT – HROnline', description: 'The legal documents every HR team in Vietnam must know: dates, status, key articles and employer duties – summarised by HROnline, checked against source.' },
    'kc-tools': { name: 'HR calculators', title: 'Vietnam salary calculators: gross to net, PIT – HROnline', description: 'Free calculators for HR and staff in Vietnam: gross to net and back, social insurance, 5-bracket PIT, overtime, severance, annual leave and maternity.' },
    'kc-glossary': { name: 'HR glossary', title: 'Vietnamese–English HR glossary – HROnline', description: 'More than 150 HR, payroll, insurance, tax and labour-law terms, defined briefly in Vietnamese and English, A–Z.' },
    'kc-quizzes': { name: 'HR quizzes', title: 'HR quizzes: labour law, insurance, PIT, DISC, EQ – HROnline', description: 'Free quizzes for HR: Vietnam labour law 2026, social insurance, PIT, C&B and recruitment; DISC and EQ self-assessments; exams with a printable certificate.' },
    'kc-certificate': { name: 'Certificate', title: 'Assessment completion certificate – HROnline', description: 'A certificate issued automatically by the HROnline Assessment System on completing an HR knowledge assessment.' },
    'kc-verify': { name: 'Verify a certificate', title: 'Verify an HROnline certificate', description: 'Enter a certificate code to check a certificate issued by the HROnline Assessment System.' },
    'kc-calendar': { name: 'HR compliance calendar 2027', title: 'Vietnam HR compliance calendar 2027: PIT, insurance, reports', description: 'Every HR deadline in Vietnam for 2027 by month and quarter: PIT returns and finalisation, social insurance, union fund, labour reports and public holidays.' },
  },
} satisfies Record<L, Record<string, { name: string; title: string; description: string }>>;
export type KcStaticKind = keyof (typeof kcPages)['vi'];
