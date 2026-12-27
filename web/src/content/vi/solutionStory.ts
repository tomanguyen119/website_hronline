import type { SolutionKey } from '../../i18n/routes';
import type { SolutionStory } from '../types';

/**
 * Trang phân hệ v3: nỗi đau thật, quy trình 4 bước (đầu vào → xử lý → phê duyệt → đầu ra), năng lực ở mức phân hệ
 * và quan hệ dữ liệu với các phân hệ khác. Không nêu số màn hình, số mẫu, số agent; không nêu chức năng chi tiết chưa xác minh.
 * Ghép vào content/vi/solutions.ts (ghi đè short, metaDescription, heroTitle, heroLead, faq).
 */
export const solutionStory: Record<SolutionKey, SolutionStory> = {
  'core-hr': {
    short: 'Hồ sơ nhân viên, hợp đồng, quyết định nhân sự và cơ cấu tổ chức trên một nguồn dữ liệu cho mọi phân hệ khác.',
    metaDescription: 'Quản lý hồ sơ nhân viên, hợp đồng lao động, quyết định điều chuyển – bổ nhiệm – thôi việc có phê duyệt và sơ đồ tổ chức trên một nguồn dữ liệu.',
    heroTitle: 'Một hồ sơ nhân viên đúng và đủ – từ ngày nhận việc đến ngày nghỉ việc',
    heroLead: 'Thông tin cá nhân, hợp đồng, quyết định và quá trình công tác nằm ở một nơi. Chấm công, tính lương, bảo hiểm và đánh giá cùng đọc từ hồ sơ này, nên một thay đổi chỉ cần nhập một lần.',
    pains: [
      { title: 'Mỗi phòng giữ một bản hồ sơ', text: 'HR có file Excel, kế toán có danh sách lương, quản lý có danh bạ riêng. Đến khi cần số liệu cho thanh tra hay ban giám đốc, ba nguồn cho ba con số.' },
      { title: 'Hợp đồng hết hạn mà không ai biết', text: 'Hợp đồng xác định thời hạn, thử việc, phụ lục được theo dõi bằng trí nhớ. Hết hạn mà vẫn làm việc thì hợp đồng có thể trở thành không xác định thời hạn theo Điều 20 Bộ luật Lao động 2019.' },
      { title: 'Quyết định ký rồi nhưng hồ sơ chưa đổi', text: 'Điều chuyển, bổ nhiệm, tăng lương có hiệu lực từ ngày 1 nhưng hồ sơ cập nhật vào ngày 20, kéo theo sai người duyệt đơn và sai mức lương.' },
    ],
  },

  attendance: {
    short: 'Chấm công trên điện thoại, máy chấm công hoặc WiFi văn phòng; bảng công tổng hợp từ ca, giờ quét và đơn đã duyệt.',
    metaDescription: 'Chấm công trên điện thoại có định vị, kết nối máy chấm công, tổng hợp bảng công từ ca làm việc và đơn đã duyệt, chốt công để tính lương trên HROnline.',
    heroTitle: 'Bảng công đúng từ dữ liệu gốc, không phải từ ba file Excel',
    heroLead: 'Giờ quét từ điện thoại hoặc máy chấm công, ca làm việc đã xếp và đơn nghỉ – tăng ca đã duyệt gặp nhau ở một bảng công. HR xử lý ngoại lệ, chốt công một lần và chuyển thẳng sang tính lương.',
    pains: [
      { title: 'Cuối tháng dò bảng công bằng tay', text: 'Dữ liệu máy chấm công, đơn phép giấy và lịch ca nằm ở ba nơi. Mỗi kỳ, HR mất nhiều ngày đối chiếu, và một ô sai kéo theo sai phiếu lương.' },
      { title: 'Chấm công hộ, chấm sai địa điểm', text: 'Nhân viên ở cửa hàng, công trường hay đi thị trường không có máy chấm công; chấm qua tin nhắn thì không kiểm chứng được.' },
      { title: 'Nhân viên khiếu nại giờ công', text: 'Người lao động không tự xem được công của mình, chỉ biết khi nhận lương. Mỗi khiếu nại là một lần lục lại dữ liệu gốc.' },
    ],
  },

  shifts: {
    short: 'Khai báo ca, xếp lịch theo tuần / tháng, công bố lịch cho nhân viên, đổi ca có duyệt và cảnh báo vượt giờ.',
    metaDescription: 'Khai báo ca làm việc, ca gãy, ca đêm; xếp lịch theo tuần hoặc tháng, công bố lịch, đổi ca có duyệt và cảnh báo giờ làm vượt quy định trên HROnline.',
    heroTitle: 'Xếp ca cho cả chuỗi mà không trùng người, thiếu người hay vượt giờ',
    heroLead: 'Quản lý xếp lịch theo nhu cầu từng địa điểm, công bố cho nhân viên trên điện thoại và nhận yêu cầu đổi ca có duyệt. Lịch đã công bố là chuẩn để bảng công tính đi muộn, về sớm và tăng ca.',
    pains: [
      { title: 'Lịch ca gửi qua ảnh chụp nhóm chat', text: 'Quản lý cửa hàng xếp lịch trên giấy hoặc Excel, chụp gửi nhóm. Nhân viên đổi ca với nhau mà quản lý không biết, bảng công thì không khớp.' },
      { title: 'Ca đêm, ca gãy tính sai công', text: 'Ca qua nửa đêm, ca chia hai buổi hay ca 12 tiếng làm công thức Excel rối, dẫn tới tính sai giờ làm đêm và tăng ca.' },
      { title: 'Vượt giờ mà không ai cảnh báo', text: 'Mùa cao điểm, một người bị xếp liên tục nhiều ca dài. Doanh nghiệp chỉ biết khi tổng giờ tăng ca vượt giới hạn tại Điều 107 Bộ luật Lao động 2019.' },
    ],
  },

  requests: {
    short: 'Nghỉ phép, tăng ca, công tác, bổ sung công gửi trên điện thoại, kiểm tra quỹ phép ngay khi tạo, duyệt xong tự vào bảng công.',
    metaDescription: 'Đơn nghỉ phép, tăng ca, công tác, bổ sung công trực tuyến: kiểm tra quỹ phép khi tạo, duyệt theo quy trình trên điện thoại và tự cập nhật bảng công trên HROnline.',
    heroTitle: 'Đơn từ gửi trên điện thoại, duyệt đúng người và tự vào bảng công',
    heroLead: 'Nhân viên tạo đơn trong vài chạm, hệ thống kiểm tra quỹ phép và quy định ngay lúc tạo. Đơn đi theo quy trình duyệt của doanh nghiệp; duyệt xong, bảng công và quỹ phép được cập nhật mà HR không phải nhập lại.',
    pains: [
      { title: 'Đơn đi đường vòng qua Zalo, email', text: 'Xin nghỉ qua tin nhắn, duyệt bằng một biểu tượng cảm xúc. Không có lịch sử, không biết đơn đang chờ ai, cuối tháng HR phải đi xin xác nhận lại.' },
      { title: 'Không ai nhớ còn bao nhiêu ngày phép', text: 'Nhân viên hỏi HR, HR mở file tính lại. Đơn vượt quỹ phép chỉ bị phát hiện khi đã nghỉ xong.' },
      { title: 'Tăng ca không có duyệt trước', text: 'Giờ làm thêm được khai sau, không có người duyệt trước, dẫn tới tranh cãi khi tính lương và khó kiểm soát giới hạn giờ làm thêm.' },
    ],
  },

  payroll: {
    short: 'Bảng lương theo cấu trúc của doanh nghiệp, lấy công đã chốt, khấu trừ BHXH và thuế TNCN; chốt có duyệt, phiếu lương điện tử.',
    metaDescription: 'Tính lương tự động từ công đã chốt, phụ cấp, khoản phát sinh; khấu trừ BHXH, thuế TNCN; chốt lương có duyệt và gửi phiếu lương điện tử trên HROnline.',
    heroTitle: 'Kỳ lương chạy từ công đã chốt đến phiếu lương, có duyệt ở từng bước',
    heroLead: 'Doanh nghiệp tự định nghĩa cấu trúc lương: lương cơ bản, phụ cấp, lương sản phẩm, thưởng, khấu trừ. HROnline lấy công đã chốt, áp tham số bảo hiểm và thuế theo ngày hiệu lực, cho kế toán kiểm tra, cấp quản lý duyệt, rồi gửi phiếu lương cho từng người.',
    pains: [
      { title: 'Một công thức sai, cả bảng lương sai', text: 'File Excel lương chuyền tay qua nhiều người, công thức bị kéo lệch hoặc ghi đè. Sai sót chỉ lộ ra khi nhân viên thắc mắc phiếu lương.' },
      { title: 'Luật đổi, file không đổi theo', text: 'Lương tối thiểu vùng, mức đóng BHXH, giảm trừ gia cảnh thay đổi theo văn bản mới. Công thức cũ vẫn chạy cho đến khi bị thanh tra phát hiện.' },
      { title: 'Lương lộ ra ngoài', text: 'Bảng lương gửi qua email, in ra để ký. Ai cũng có thể chuyển tiếp; không ai biết ai đã xem.' },
    ],
  },

  'insurance-tax': {
    short: 'Theo dõi quá trình tham gia BHXH, lập báo tăng / giảm, quản lý người phụ thuộc, khấu trừ và quyết toán thuế TNCN.',
    metaDescription: 'Quản lý BHXH, BHYT, BHTN và thuế TNCN từ dữ liệu nhân sự và bảng lương đã chốt: báo tăng giảm, người phụ thuộc, khấu trừ và quyết toán thuế trên HROnline.',
    heroTitle: 'Bảo hiểm và thuế TNCN dựa trên chính hồ sơ và bảng lương đã chốt',
    heroLead: 'Mỗi thay đổi về hợp đồng, mức lương hay nghỉ việc trở thành danh sách cần báo tăng, giảm, điều chỉnh. Thuế TNCN được khấu trừ từ bảng lương đã chốt và gom lại cho kỳ kê khai, quyết toán.',
    pains: [
      { title: 'Quên báo giảm khi nhân viên nghỉ', text: 'Người nghỉ việc vẫn còn trên danh sách đóng bảo hiểm thêm một hai tháng; doanh nghiệp đóng thừa và phải làm thủ tục thu hồi.' },
      { title: 'Số đóng không khớp bảng lương', text: 'Mức lương đóng bảo hiểm được cập nhật tay, lệch với hợp đồng mới; đến kỳ đối chiếu với cơ quan BHXH mới phát hiện.' },
      { title: 'Quyết toán thuế dồn vào tháng 3', text: 'Người phụ thuộc, thu nhập từng tháng, số đã khấu trừ nằm rải rác. Mùa quyết toán, HR phải dựng lại cả năm từ file lương.' },
    ],
  },

  recruitment: {
    short: 'Từ đề xuất tuyển dụng, đăng tin, sàng lọc, phỏng vấn đến offer và chuyển ứng viên thành hồ sơ nhân viên.',
    metaDescription: 'Quản lý tuyển dụng: đề xuất có duyệt, đăng tin, sàng lọc hồ sơ, lịch phỏng vấn, đánh giá ứng viên, offer và chuyển thành nhân viên trên HROnline.',
    heroTitle: 'Từ đề xuất tuyển dụng đến ngày nhận việc trên một luồng dữ liệu',
    heroLead: 'Bộ phận đề xuất nhu cầu, cấp trên duyệt định biên, HR đăng tin và nhận hồ sơ vào một nơi. Lịch phỏng vấn, phiếu đánh giá và offer đi cùng ứng viên; khi nhận việc, dữ liệu chuyển thẳng thành hồ sơ nhân viên.',
    pains: [
      { title: 'Hồ sơ ứng viên nằm trong hộp thư', text: 'CV đến từ nhiều kênh, lưu ở email và máy cá nhân. Ứng viên tốt bị bỏ lỡ, ứng viên cũ nộp lại cũng không ai nhận ra.' },
      { title: 'Lịch phỏng vấn phải gọi điện xếp', text: 'HR gọi từng người để chốt giờ với hội đồng; quản lý quên lịch, ứng viên chờ, phiếu đánh giá viết tay rồi thất lạc.' },
      { title: 'Nhập lại hồ sơ khi nhận việc', text: 'Thông tin đã có từ lúc ứng tuyển nhưng ngày nhận việc HR vẫn phải gõ lại vào hồ sơ nhân sự và hợp đồng.' },
    ],
  },

  training: {
    short: 'Kế hoạch đào tạo, khoá học online và tập trung, giao khoá theo chức danh, kiểm tra, chứng nhận và báo cáo hoàn thành.',
    metaDescription: 'Quản lý đào tạo nội bộ: kế hoạch, khoá học online và tập trung, giao khoá theo chức danh, bài kiểm tra, chứng nhận và báo cáo hoàn thành theo phòng ban trên HROnline.',
    heroTitle: 'Đào tạo nội bộ có kế hoạch, có kiểm tra và có báo cáo hoàn thành',
    heroLead: 'Lập kế hoạch đào tạo theo năm, giao khoá học cho đúng chức danh, cho nhân viên học trên điện thoại và kiểm tra cuối khoá. Quản lý thấy ai đã hoàn thành, ai sắp hết hạn chứng nhận bắt buộc.',
    pains: [
      { title: 'Đào tạo xong không biết ai đã học', text: 'Danh sách điểm danh trên giấy, bài kiểm tra chấm tay. Khi kiểm tra nội bộ hay đánh giá năng lực, không chứng minh được ai đã đạt.' },
      { title: 'Chứng nhận bắt buộc hết hạn', text: 'Huấn luyện an toàn, chứng chỉ nghề có thời hạn; doanh nghiệp chỉ biết đã hết hạn khi có đoàn kiểm tra.' },
      { title: 'Người mới học lại từ đầu bằng truyền miệng', text: 'Mỗi đợt tuyển, quản lý phải hướng dẫn lại những nội dung giống nhau vì không có khoá hội nhập chuẩn.' },
    ],
  },

  performance: {
    short: 'KPI và mục tiêu theo kỳ, tự đánh giá, quản lý đánh giá, hiệu chỉnh và kết quả dùng cho thưởng, đào tạo.',
    metaDescription: 'Đánh giá hiệu suất theo KPI và mục tiêu: giao chỉ tiêu, cập nhật kết quả, tự đánh giá, quản lý đánh giá, hiệu chỉnh và chuyển kết quả sang thưởng, đào tạo trên HROnline.',
    heroTitle: 'Đánh giá có dữ liệu – từ mục tiêu công ty đến kết quả của từng người',
    heroLead: 'Mục tiêu được giao theo kỳ, kết quả cập nhật trong kỳ chứ không chỉ cuối năm. Nhân viên tự đánh giá, quản lý chấm và nhận xét, hội đồng hiệu chỉnh; kết quả đã duyệt đi tiếp sang thưởng và kế hoạch đào tạo.',
    pains: [
      { title: 'Cuối năm mới nhớ ra đánh giá', text: 'Biểu mẫu đánh giá gửi qua email, mỗi phòng một kiểu. Quản lý chấm theo cảm nhận vì không có số liệu trong kỳ.' },
      { title: 'Mục tiêu không nối với chiến lược', text: 'KPI của nhân viên được đặt riêng lẻ, không ai thấy mục tiêu phòng và công ty được chia xuống thế nào.' },
      { title: 'Kết quả không dùng được', text: 'Điểm đánh giá nằm trong file, không chuyển được sang thưởng, tăng lương hay đào tạo, nên nhân viên thấy đánh giá là hình thức.' },
    ],
  },

  rewards: {
    short: 'Ghi nhận đồng nghiệp, đề xuất khen thưởng có duyệt, theo dõi ngân sách thưởng và chuyển khoản thưởng tiền sang kỳ lương.',
    metaDescription: 'Ghi nhận và khen thưởng nhân viên: lời cảm ơn công khai, đề xuất khen thưởng có phê duyệt, ngân sách thưởng và chuyển thưởng tiền sang bảng lương trên HROnline.',
    heroTitle: 'Ghi nhận kịp lúc, khen thưởng minh bạch, ngân sách không vượt',
    heroLead: 'Đồng nghiệp gửi lời ghi nhận ngay khi có việc tốt; quản lý đề xuất khen thưởng có lý do, đi qua duyệt và trừ vào ngân sách. Thưởng tiền đã duyệt được chuyển sang kỳ lương thay vì một danh sách gửi kế toán.',
    pains: [
      { title: 'Khen thưởng dồn vào cuối năm', text: 'Việc tốt trong tháng 3 đến tháng 12 mới được nhắc, khi người làm đã quên – hoặc đã nghỉ việc.' },
      { title: 'Không biết đã chi bao nhiêu', text: 'Mỗi phòng tự thưởng theo cách riêng, không có ngân sách chung; cuối năm tài chính mới cộng lại.' },
      { title: 'Danh sách thưởng nhập tay vào lương', text: 'Quyết định thưởng ở một nơi, bảng lương ở nơi khác; kế toán nhập lại và dễ sót người.' },
    ],
  },

  workflow: {
    short: 'Quy trình duyệt dùng chung cho đơn từ, quyết định, tuyển dụng, bảng lương: người duyệt, thứ tự, điều kiện, ủy quyền, nhắc hạn.',
    metaDescription: 'Thiết kế quy trình phê duyệt dùng chung: người duyệt theo chức danh, phòng ban, điều kiện theo giá trị phiếu, duyệt nhiều cấp, ủy quyền và nhắc hạn trên HROnline.',
    heroTitle: 'Mỗi phiếu đến đúng người duyệt, đúng thứ tự, đúng hạn',
    heroLead: 'Một bộ quy trình duyệt dùng cho mọi phân hệ: đơn nghỉ, tăng ca, quyết định nhân sự, đề xuất tuyển dụng, bảng lương. Người duyệt được xác định theo chức danh và phòng ban, nên khi người đổi vị trí, quy trình không phải sửa.',
    pains: [
      { title: 'Chạy theo sếp xin chữ ký', text: 'Phiếu giấy chờ trên bàn khi người duyệt đi công tác; không ai biết phiếu đang dừng ở đâu.' },
      { title: 'Quy trình thay đổi theo người', text: 'Quy trình gắn với tên người cụ thể; khi một quản lý nghỉ việc, hàng loạt phiếu bị treo và phải sửa tay.' },
      { title: 'Không có vết duyệt', text: 'Duyệt qua tin nhắn hoặc lời nói, khi có tranh chấp không chứng minh được ai đã đồng ý, vào lúc nào.' },
    ],
  },

  documents: {
    short: 'Kho tài liệu nhân sự có phân quyền và phiên bản: quy chế, quy trình, văn bản nội bộ, biểu mẫu cho nhân viên.',
    metaDescription: 'Quản lý tài liệu và văn bản nội bộ: thư mục phân quyền, phiên bản, ban hành quy chế, xác nhận đã đọc và tìm kiếm tài liệu nhân sự trên HROnline.',
    heroTitle: 'Quy chế, quy trình và biểu mẫu ở một nơi – đúng người xem, đúng phiên bản',
    heroLead: 'Tài liệu nhân sự được lưu theo thư mục có phân quyền, mỗi lần sửa là một phiên bản. Văn bản ban hành có thể yêu cầu nhân viên xác nhận đã đọc, để doanh nghiệp biết quy chế mới đã đến đúng người.',
    pains: [
      { title: 'Ba bản quy chế, không biết bản nào đúng', text: 'Quy chế lương, nội quy lao động được gửi qua email nhiều lần; nhân viên mở bản cũ và áp sai.' },
      { title: 'Tài liệu nhạy cảm ai cũng mở được', text: 'Ổ đĩa chung không phân quyền rõ; hợp đồng, quyết định kỷ luật nằm cạnh tài liệu phổ biến.' },
      { title: 'Không chứng minh được đã phổ biến', text: 'Khi có tranh chấp, doanh nghiệp không có bằng chứng nhân viên đã được thông báo nội quy hay quy chế mới.' },
    ],
  },

  esign: {
    short: 'Trình ký hợp đồng, quyết định nhân sự trực tuyến: thứ tự người ký, vị trí ký, nhắc ký và lưu bản đã ký cùng nhật ký.',
    metaDescription: 'Ký hợp đồng lao động và chứng từ nhân sự trực tuyến: thứ tự người ký, nhắc ký, lưu bản đã ký và nhật ký ký trên HROnline; tuân thủ Luật Giao dịch điện tử.',
    heroTitle: 'Ký hợp đồng và chứng từ nhân sự không cần in, không cần chuyển phát',
    heroLead: 'Hợp đồng sinh ra từ hồ sơ được gửi tới đúng người ký theo thứ tự. Người lao động ký trên điện thoại, doanh nghiệp ký bằng chữ ký số; bản đã ký và nhật ký lưu lại cùng hồ sơ nhân viên.',
    pains: [
      { title: 'In – ký – scan – gửi', text: 'Mỗi hợp đồng in nhiều bản, gửi chi nhánh, chờ ký rồi gửi về. Nhân viên ở xa có khi đi làm cả tháng mới có hợp đồng ký đủ.' },
      { title: 'Không biết hợp đồng đang ở đâu', text: 'Bản giấy nằm trên bàn ai đó; HR phải gọi hỏi từng người.' },
      { title: 'Bản ký thất lạc', text: 'Bản gốc lưu tủ hồ sơ; khi cần đối chiếu, mất cả buổi để tìm.' },
    ],
  },

  assets: {
    short: 'Danh mục tài sản, cấp phát cho nhân viên có biên bản xác nhận, thu hồi khi nghỉ việc và kiểm kê định kỳ.',
    metaDescription: 'Quản lý tài sản và cấp phát thiết bị cho nhân viên: biên bản bàn giao có xác nhận, thu hồi khi nghỉ việc, kiểm kê và báo cáo tài sản theo phòng ban trên HROnline.',
    heroTitle: 'Cấp phát đủ, thu hồi đủ – nhất là khi nhân viên nghỉ việc',
    heroLead: 'Mỗi máy tính, điện thoại, đồng phục hay thẻ ra vào được ghi nhận khi cấp cho ai và khi nào. Khi có quyết định thôi việc, danh sách cần thu hồi có sẵn cho người phụ trách.',
    pains: [
      { title: 'Người nghỉ, tài sản không về', text: 'Laptop, sim, đồng phục không được thu hồi vì không ai có danh sách đầy đủ đã cấp cho người đó.' },
      { title: 'Bàn giao không có xác nhận', text: 'Cấp thiết bị bằng lời nói; khi hỏng hay mất, không xác định được trách nhiệm.' },
      { title: 'Kiểm kê mất cả tuần', text: 'Đi từng phòng đối chiếu với file Excel đã lỗi thời.' },
    ],
  },

  tasks: {
    short: 'Giao việc rõ người, rõ hạn; theo dõi tiến độ theo dự án và phòng ban; bàn giao việc khi nhân viên nghỉ hoặc điều chuyển.',
    metaDescription: 'Quản lý công việc và dự án: giao việc rõ người và hạn, theo dõi tiến độ, nhắc hạn, bàn giao việc khi nghỉ việc và báo cáo khối lượng công việc trên HROnline.',
    heroTitle: 'Giao việc rõ người, rõ hạn – và biết ai đang quá tải',
    heroLead: 'Công việc được giao với người thực hiện, người phối hợp và hạn hoàn thành. Quản lý nhìn tiến độ theo dự án, theo phòng ban; khi nhân viên nghỉ việc, việc dở dang được bàn giao thay vì biến mất.',
    pains: [
      { title: 'Giao việc qua nhóm chat', text: 'Việc được giao trong tin nhắn, trôi đi sau vài giờ; đến hạn mới hỏi ai đang làm.' },
      { title: 'Không biết ai đang quá tải', text: 'Người giỏi nhận thêm việc liên tục, người khác thì rảnh; quản lý không có bức tranh khối lượng công việc.' },
      { title: 'Nghỉ việc mang theo việc dở dang', text: 'Khi một người nghỉ, không ai biết họ đang giữ những việc gì.' },
    ],
  },

  'work-reports': {
    short: 'Báo cáo ngày, báo cáo tuần theo mẫu: việc đã làm, kế hoạch, vướng mắc; quản lý nhận xét và tổng hợp theo phòng ban.',
    metaDescription: 'Báo cáo công việc ngày và tuần theo mẫu: việc đã làm, kế hoạch, khó khăn; gợi ý từ công việc đã hoàn thành, quản lý nhận xét và tổng hợp trên HROnline.',
    heroTitle: 'Báo cáo ngày, báo cáo tuần trong vài phút – lấy từ công việc thật',
    heroLead: 'Nhân viên điền báo cáo theo mẫu thống nhất, việc đã hoàn thành được gợi ý sẵn. Quản lý đọc, nhận xét và xem tổng hợp của cả phòng thay vì hàng chục email.',
    pains: [
      { title: 'Báo cáo qua email không ai đọc hết', text: 'Mỗi người một định dạng, quản lý nhận hàng chục email mỗi tuần và bỏ sót vướng mắc quan trọng.' },
      { title: 'Viết lại những gì đã làm', text: 'Nhân viên mất thời gian nhớ lại và gõ lại những việc đã ghi ở nơi khác.' },
      { title: 'Không tổng hợp được', text: 'Muốn biết cả phòng đang vướng gì phải đọc từng báo cáo.' },
    ],
  },

  teams: {
    short: 'Trao đổi công việc trong hệ thống của công ty: nhóm theo phòng ban, trao đổi gắn với phiếu và công việc.',
    metaDescription: 'Trò chuyện nội bộ trong hệ thống của doanh nghiệp: nhóm theo phòng ban, trao đổi gắn với phiếu và công việc, khoá truy cập khi nhân viên nghỉ việc trên HROnline.',
    heroTitle: 'Trao đổi công việc trong hệ thống của công ty, không phải trên ứng dụng cá nhân',
    heroLead: 'Nhóm trò chuyện được tạo theo phòng ban; trao đổi về một đơn, một hồ sơ hay một việc nằm ngay trên đối tượng đó. Khi nhân viên nghỉ việc, quyền truy cập dừng cùng tài khoản.',
    pains: [
      { title: 'Dữ liệu công việc trên ứng dụng cá nhân', text: 'Tài liệu nội bộ, bảng lương, thông tin khách hàng được gửi trong nhóm chat cá nhân mà doanh nghiệp không kiểm soát.' },
      { title: 'Người nghỉ vẫn ở trong nhóm', text: 'Không ai nhớ xoá người đã nghỉ khỏi các nhóm, thông tin vẫn tiếp tục đến tay họ.' },
      { title: 'Trao đổi tách rời khỏi việc', text: 'Bàn về một đơn hay một việc trong chat, nhưng khi mở đơn ra thì không thấy lịch sử trao đổi.' },
    ],
  },

  comms: {
    short: 'Bảng tin nội bộ, thông báo có xác nhận đã đọc, khảo sát nhân viên và sự kiện; báo cáo mức độ tham gia.',
    metaDescription: 'Truyền thông nội bộ: bảng tin công ty, thông báo yêu cầu xác nhận đã đọc, khảo sát nhân viên, sự kiện và báo cáo mức độ tham gia theo phòng ban trên HROnline.',
    heroTitle: 'Thông báo đến đúng người, biết ai đã đọc',
    heroLead: 'Ban lãnh đạo và HR đăng tin tới toàn công ty hoặc từng nhóm; thông báo quan trọng yêu cầu xác nhận đã đọc. Khảo sát giúp nghe ý kiến nhân viên, kể cả những người không ngồi văn phòng.',
    pains: [
      { title: 'Công nhân, nhân viên cửa hàng không nhận được tin', text: 'Thông báo qua email chỉ đến khối văn phòng; người làm ca, làm hiện trường biết tin qua truyền miệng.' },
      { title: 'Không biết ai đã đọc', text: 'Thay đổi chính sách được thông báo nhưng không có cách biết ai đã đọc, ai chưa.' },
      { title: 'Khảo sát bằng giấy', text: 'Khảo sát mức độ hài lòng làm trên giấy, tổng hợp mất hàng tuần và nhân viên ngại trả lời thật.' },
    ],
  },

  calendar: {
    short: 'Lịch chung cho ca làm, nghỉ phép, họp, phỏng vấn, đào tạo; đặt phòng họp và tài nguyên dùng chung.',
    metaDescription: 'Lịch biểu và đặt phòng: lịch cá nhân và nhóm, lịch nghỉ phép, ca làm, họp, phỏng vấn, đào tạo; đặt phòng họp và tài nguyên dùng chung có kiểm tra trùng trên HROnline.',
    heroTitle: 'Một lịch cho ca làm, nghỉ phép, họp, phỏng vấn và đào tạo',
    heroLead: 'Lịch lấy dữ liệu từ các phân hệ khác: ai đang nghỉ, ai đang làm ca nào, khi nào có lịch phỏng vấn hay lớp học. Đặt phòng họp và tài nguyên dùng chung có kiểm tra trùng.',
    pains: [
      { title: 'Đặt họp rồi mới biết người vắng', text: 'Không có lịch chung, cuộc họp được xếp vào ngày nhân sự chủ chốt đã xin nghỉ.' },
      { title: 'Phòng họp bị đặt trùng', text: 'Đặt phòng bằng sổ hoặc nhóm chat, hai nhóm cùng đến một phòng.' },
      { title: 'Lịch nằm ở nhiều nơi', text: 'Lịch ca ở file này, lịch nghỉ ở file kia, lịch đào tạo ở email.' },
    ],
  },

  analytics: {
    short: 'Báo cáo và dashboard nhân sự: biến động, chi phí lương, chấm công, tuyển dụng – theo đúng quyền và kỳ đã chốt.',
    metaDescription: 'Báo cáo nhân sự và dashboard cho ban lãnh đạo: biến động nhân sự, chi phí lương, nghỉ việc, chấm công, tuyển dụng theo quyền xem và kỳ đã chốt trên HROnline.',
    heroTitle: 'Số liệu nhân sự cho ban lãnh đạo – đúng quyền, đúng kỳ đã chốt',
    heroLead: 'Báo cáo đọc trực tiếp từ dữ liệu của các phân hệ, nên không còn bước tổng hợp tay. Mỗi người chỉ thấy phạm vi được phép; số liệu lương và công lấy từ kỳ đã chốt.',
    pains: [
      { title: 'Lãnh đạo hỏi, HR phải "làm báo cáo"', text: 'Biến động nhân sự, chi phí lương, tỷ lệ nghỉ việc – mỗi câu hỏi là một lần tổng hợp thủ công kéo dài vài ngày.' },
      { title: 'Mỗi báo cáo một con số', text: 'Báo cáo lấy từ file khác nhau, chốt ở thời điểm khác nhau, nên số nhân sự của HR và kế toán không khớp.' },
      { title: 'Báo cáo gửi đi là lộ dữ liệu', text: 'File tổng hợp có cả lương từng người được gửi qua email cho nhiều cấp.' },
    ],
  },

  nocode: {
    short: 'Tự tạo biểu mẫu nội bộ, gắn quy trình duyệt và nhắc việc tự động mà không cần lập trình.',
    metaDescription: 'Công cụ no-code cho HR: tự tạo biểu mẫu nội bộ, gắn quy trình phê duyệt, thiết lập nhắc việc và tự động hoá theo sự kiện nhân sự trên HROnline.',
    heroTitle: 'Tự tạo biểu mẫu, quy trình và nhắc việc – không cần lập trình',
    heroLead: 'Khi doanh nghiệp có một loại phiếu riêng – đề nghị tạm ứng, đăng ký đồng phục, đề xuất cải tiến – HR tự dựng biểu mẫu, gắn quy trình duyệt và nhắc việc. Dữ liệu nằm trong hệ thống thay vì trong Google Form rời rạc.',
    pains: [
      { title: 'Mỗi nhu cầu mới là một yêu cầu lập trình', text: 'Một biểu mẫu nội bộ nhỏ phải chờ nhà cung cấp phát triển, hoặc làm tạm bằng công cụ bên ngoài.' },
      { title: 'Biểu mẫu rời rạc, dữ liệu rời rạc', text: 'Form bên ngoài không biết ai là quản lý của ai, không nối với hồ sơ, phải duyệt bằng email.' },
      { title: 'Nhắc việc bằng trí nhớ', text: 'Sinh nhật, hết thử việc, hết hạn giấy tờ – HR tự đặt nhắc trên điện thoại cá nhân.' },
    ],
  },

  mobile: {
    short: 'Ứng dụng cho nhân viên và quản lý: chấm công, gửi và duyệt đơn, xem bảng công, phiếu lương, lịch làm và thông báo.',
    metaDescription: 'Ứng dụng di động HROnline cho nhân viên và quản lý: chấm công, gửi và duyệt đơn, xem bảng công, phiếu lương, lịch làm việc và thông báo nội bộ trên điện thoại.',
    heroTitle: 'Chấm công, xin nghỉ, duyệt đơn, xem lương – trên điện thoại',
    heroLead: 'Nhân viên tự làm những việc trước đây phải hỏi HR; quản lý duyệt đơn ngay khi đang ở hiện trường. Ứng dụng dùng cùng dữ liệu với hệ thống trên máy tính, nên không có bản sao nào phải đồng bộ tay.',
    pains: [
      { title: 'HR thành tổng đài hỏi đáp', text: 'Còn bao nhiêu ngày phép, tháng này bao nhiêu công, lương sao lại thế – mỗi câu hỏi là một tin nhắn cho HR.' },
      { title: 'Quản lý ở hiện trường không duyệt được', text: 'Đơn chờ đến khi quản lý về văn phòng mở máy tính.' },
      { title: 'Người không có máy tính bị bỏ lại', text: 'Công nhân, nhân viên cửa hàng, lái xe không dùng email nên không tham gia được quy trình số.' },
    ],
  },

  ai: {
    short: 'AI Agent tích hợp trong từng phân hệ: rà soát dữ liệu, phát hiện bất thường và tạo đề xuất để con người duyệt.',
    metaDescription: 'AI trong quản trị nhân sự trên HROnline: AI Agent rà soát hồ sơ, chấm công, bảng lương, phát hiện bất thường và tạo đề xuất chờ con người duyệt; không tự quyết định.',
    heroTitle: 'AI làm phần rà soát, con người giữ phần quyết định',
    heroLead: 'HROnline tích hợp AI Agent vào từng nghiệp vụ: đọc dữ liệu trong phạm vi được phép, tìm chỗ thiếu, chỗ lệch, chỗ sắp đến hạn, rồi tạo đề xuất cho người phụ trách. Không agent nào tự duyệt, ký, trả lương hay sửa hợp đồng.',
    pains: [
      { title: 'Rà soát thủ công tốn nhiều ngày', text: 'Trước kỳ lương, HR dò từng dòng tìm thiếu công, sai phụ cấp, người mới chưa có hợp đồng. Việc lặp lại mỗi tháng nhưng vẫn sót.' },
      { title: 'Thông tin đến hạn bị bỏ quên', text: 'Hợp đồng, thử việc, giấy tờ, chứng nhận đào tạo hết hạn rải rác trong năm; không ai có đủ thời gian để nhìn tất cả.' },
      { title: 'Lo ngại AI tự ý quyết định', text: 'Doanh nghiệp muốn dùng AI nhưng không chấp nhận một hệ thống tự thay đổi lương hay hợp đồng.' },
    ],
  },
};
