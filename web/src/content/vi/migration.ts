// Campaign landing page "Hỗ trợ chuyển đổi dữ liệu miễn phí" (/chuyen-doi-du-lieu-mien-phi). Loaded with the "pricing" content section.
// Wording rules: no competitor names, no superlatives, no customer names, no promise of zero data loss or of a fixed turnaround time,
// no encryption or certification claims. The end date (if any) comes only from site.campaigns.dataMigration.endDate.

type Item = { title: string; text: string };
type Faq = { q: string; a: string };

export const migration = {
  metaTitle: 'Chuyển đổi dữ liệu nhân sự miễn phí sang HROnline | HROnline',
  metaDescription: 'Chuyển hồ sơ, hợp đồng, số dư phép, thiết lập lương, BHXH từ phần mềm nhân sự khác, Excel, Google Sheets sang HROnline miễn phí, đối chiếu từng bước.',
  eyebrow: 'Chương trình hỗ trợ',
  title: 'Hỗ trợ chuyển đổi dữ liệu miễn phí sang HROnline',
  titleAccent: 'miễn phí',
  lead: 'Từ phần mềm nhân sự khác, Excel hay Google Sheets: đội triển khai HROnline cùng bạn khảo sát, ghép cột, làm sạch và đối chiếu từng bước. Chi phí chuyển đổi trong phạm vi thống nhất khi khảo sát được miễn phí.',
  heroCta: 'Liên hệ tư vấn',
  heroSecondary: 'Xem quy trình 5 bước',
  asideTitle: 'Điểm chính của chương trình',
  aside: ['Miễn phí chi phí chuyển đổi trong phạm vi thống nhất khi khảo sát', 'Hệ thống cũ vẫn chạy đến khi bạn xác nhận', 'Dữ liệu vẫn thuộc về doanh nghiệp'],
  untilLabel: 'Thời hạn đăng ký',

  forEyebrow: 'Dành cho ai',
  forTitle: 'Dành cho doanh nghiệp đang ở một trong ba tình huống',
  forLead: 'Điểm chung: dữ liệu nhân sự đã có, nhưng nằm ở nơi không còn phù hợp với cách doanh nghiệp vận hành.',
  forItems: [
    { title: 'Đang dùng phần mềm nhân sự khác', text: 'Hệ thống hiện tại không còn theo kịp quy mô, quy trình hoặc quy định mới, nhưng dữ liệu nhiều năm khiến việc đổi hệ thống cứ bị lùi lại.' },
    { title: 'Đang quản lý bằng Excel hoặc Google Sheets', text: 'Hồ sơ, bảng công, bảng lương nằm rải rác ở nhiều file, mỗi người giữ một bản. Bạn muốn đưa về một nơi mà không phải nhập tay lại từ đầu.' },
    { title: 'Đang dùng HROnline phiên bản cũ', text: 'Bạn muốn chuyển lên phiên bản hiện tại hoặc đổi hình thức triển khai On Cloud / On Premise mà vẫn giữ lịch sử dữ liệu đã có.' },
  ] as Item[],

  scopeEyebrow: 'Phạm vi',
  scopeTitle: 'Những dữ liệu được chuyển',
  scopeLead: 'Danh sách dưới đây là các nhóm dữ liệu thường gặp. Phạm vi cụ thể – loại dữ liệu, số năm lịch sử, số pháp nhân và chi nhánh – theo phạm vi thống nhất khi khảo sát, dựa trên dữ liệu doanh nghiệp đang có.',
  scope: [
    { title: 'Hồ sơ nhân viên', text: 'Thông tin cá nhân, liên hệ, trình độ, quá trình công tác.' },
    { title: 'Cơ cấu tổ chức', text: 'Pháp nhân, chi nhánh, phòng ban, chức danh và cấp quản lý.' },
    { title: 'Hợp đồng lao động', text: 'Loại hợp đồng, thời hạn, phụ lục và lịch sử ký.' },
    { title: 'Số dư phép', text: 'Phép năm còn lại, phép tồn và các loại nghỉ đang theo dõi.' },
    { title: 'Thiết lập lương và phụ cấp', text: 'Lương, phụ cấp và các khoản cố định theo từng người.' },
    { title: 'Thông tin bảo hiểm và thuế', text: 'Mức đóng BHXH, mã số thuế, người phụ thuộc giảm trừ gia cảnh.' },
    { title: 'Lịch sử chấm công và ca', text: 'Dữ liệu công và ca của các kỳ trước, khi hệ thống cũ xuất được.' },
    { title: 'Tài liệu', text: 'Hồ sơ scan, quyết định và giấy tờ đính kèm theo nhân viên.' },
  ] as Item[],

  stepsEyebrow: 'Quy trình',
  stepsTitle: 'Quy trình chuyển đổi 5 bước',
  stepsLead: 'Mỗi bước có đầu ra rõ ràng và được doanh nghiệp xác nhận trước khi sang bước tiếp theo.',
  steps: [
    { title: 'Khảo sát dữ liệu hiện có', text: 'Chuyên viên HROnline cùng bạn xem dữ liệu đang nằm ở đâu, gồm những loại nào, bao nhiêu năm lịch sử, rồi thống nhất phạm vi chuyển đổi.' },
    { title: 'Xuất dữ liệu từ hệ thống cũ', text: 'Doanh nghiệp xuất dữ liệu ra Excel/CSV hoặc file xuất của hệ thống đang dùng. HROnline gửi trước danh sách trường cần có để việc xuất gọn hơn.' },
    { title: 'Ghép cột và làm sạch dữ liệu', text: 'Đội triển khai HROnline ghép cột với cấu trúc của HROnline, chuẩn hoá danh mục, tìm dòng trùng, thiếu hoặc sai định dạng và gửi lại danh sách cần bạn xác nhận.' },
    { title: 'Đối chiếu và xác nhận', text: 'Hai bên đối chiếu từng bước: số nhân viên, số hợp đồng, số dư phép, bảng lương mẫu giữa hệ thống cũ và HROnline. Bạn xác nhận từng phần trước khi đi tiếp.' },
    { title: 'Chạy song song và chuyển hẳn', text: 'Hệ thống cũ vẫn chạy trong giai đoạn chạy song song. Doanh nghiệp tự quyết định thời điểm chuyển hẳn sang HROnline.' },
  ] as Item[],
  agentLink: 'Tìm hiểu trợ lý Thiết lập và triển khai',

  commitEyebrow: 'Cam kết',
  commitTitle: 'Cam kết của HROnline',
  commits: [
    { title: 'Dữ liệu là của doanh nghiệp', text: 'Dữ liệu chuyển sang HROnline vẫn thuộc về doanh nghiệp. HROnline chỉ dùng dữ liệu để thực hiện việc chuyển đổi và vận hành hệ thống theo hợp đồng.' },
    { title: 'Trao đổi theo thỏa thuận bảo mật', text: 'Dữ liệu được gửi nhận theo thỏa thuận bảo mật hoặc hợp đồng giữa hai bên, với đầu mối và kênh trao đổi được thống nhất trước.' },
    { title: 'Hệ thống cũ chạy đến khi bạn xác nhận', text: 'Không có thời điểm ngừng bắt buộc: hệ thống cũ tiếp tục chạy cho đến khi doanh nghiệp xác nhận dữ liệu trên HROnline đã đúng.' },
  ] as Item[],

  termsTitle: 'Điều kiện áp dụng',
  terms: [
    'Miễn phí chi phí chuyển đổi trong phạm vi thống nhất khi khảo sát.',
    'Áp dụng khi doanh nghiệp đăng ký sử dụng HROnline.',
    'Chương trình áp dụng lâu dài, không giới hạn thời gian.',
    'Dữ liệu cần ở dạng xuất được (Excel/CSV hoặc file xuất của hệ thống).',
    'Chi tiết trao đổi khi khảo sát.',
  ],

  faqTitle: 'Câu hỏi thường gặp về chuyển đổi dữ liệu',
  faq: [
    { q: 'Chương trình có thực sự miễn phí không?', a: 'Chi phí chuyển đổi dữ liệu trong phạm vi thống nhất khi khảo sát được miễn phí khi doanh nghiệp đăng ký sử dụng HROnline. Phạm vi được ghi rõ trước khi bắt đầu; phần việc ngoài phạm vi (nếu có) được trao đổi và thống nhất trước khi thực hiện.' },
    { q: 'Hệ thống cũ không có chức năng xuất dữ liệu thì sao?', a: 'Điều kiện của chương trình là dữ liệu cần ở dạng xuất được: file Excel/CSV, file xuất của hệ thống hoặc báo cáo tải về được. Khi khảo sát, chuyên viên sẽ cùng bạn xem các cách xuất mà hệ thống cũ đang có.' },
    { q: 'Chuyển đổi mất bao lâu?', a: 'Thời gian phụ thuộc vào khối lượng dữ liệu, số năm lịch sử và mức độ sạch của dữ liệu. HROnline chỉ đưa ra kế hoạch sau khi khảo sát dữ liệu thực tế, thay vì một con số chung cho mọi doanh nghiệp.' },
    { q: 'Làm sao biết dữ liệu chuyển sang là đúng?', a: 'Dữ liệu được đối chiếu từng bước: số lượng bản ghi, các số tổng hợp và một số hồ sơ mẫu do doanh nghiệp chọn. Doanh nghiệp xác nhận từng phần trước khi chạy song song và chuyển hẳn.' },
    { q: 'Công việc nhân sự hằng ngày có bị gián đoạn không?', a: 'Hệ thống cũ vẫn chạy cho đến khi doanh nghiệp xác nhận. Giai đoạn chạy song song giúp đội nhân sự quen với HROnline trước khi chuyển hẳn.' },
    { q: 'Lịch sử chấm công và các kỳ lương trước có chuyển được không?', a: 'Lịch sử chấm công và ca được chuyển khi hệ thống cũ xuất được và nằm trong phạm vi thống nhất khi khảo sát. Với các kỳ lương đã chốt, hai bên thống nhất mức chi tiết cần lưu ngay từ buổi khảo sát.' },
  ] as Faq[],

  midTitle: 'Chưa chắc dữ liệu cũ chuyển được những gì?',
  midText: 'Gửi yêu cầu, chuyên viên HROnline xem cùng bạn hệ thống đang dùng và thống nhất phạm vi chuyển đổi miễn phí.',
  ctaTitle: 'Bắt đầu bằng một buổi khảo sát dữ liệu',
  ctaText: 'Cho chúng tôi biết hệ thống bạn đang dùng và quy mô nhân sự. Chuyên viên HROnline sẽ liên hệ để thống nhất phạm vi chuyển đổi.',
};
export type MigrationContent = typeof migration;
