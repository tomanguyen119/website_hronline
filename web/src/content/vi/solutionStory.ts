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
    process: [
      { title: 'Tiếp nhận thông tin', text: 'Ứng viên trúng tuyển chuyển sang thành hồ sơ, hoặc HR nhập / nhập từ Excel. Nhân viên tự bổ sung giấy tờ, người phụ thuộc, tài khoản ngân hàng.' },
      { title: 'Lập hợp đồng và quyết định', text: 'Sinh hợp đồng, phụ lục, quyết định từ mẫu của doanh nghiệp với dữ liệu lấy từ hồ sơ; không gõ lại tên, chức danh, mức lương.' },
      { title: 'Duyệt thay đổi', text: 'Mọi thay đổi quan trọng – điều chuyển, bổ nhiệm, điều chỉnh lương, thôi việc – đi qua quy trình duyệt và có ngày hiệu lực.' },
      { title: 'Cập nhật và báo cáo', text: 'Đến ngày hiệu lực, hồ sơ và quá trình công tác được cập nhật; danh sách hợp đồng sắp hết hạn và biến động nhân sự luôn sẵn.' },
    ],
    capabilities: [
      'Hồ sơ nhân viên: thông tin cá nhân, công việc, giấy tờ, học vấn, người phụ thuộc',
      'Hợp đồng lao động, phụ lục và cảnh báo hợp đồng sắp hết hạn',
      'Quyết định nhân sự có phê duyệt và ngày hiệu lực',
      'Cơ cấu tổ chức: pháp nhân, chi nhánh, phòng ban, chức danh',
      'Phân quyền xem hồ sơ theo phạm vi quản lý',
      'Lịch sử thay đổi và quá trình công tác của từng người',
    ],
    connections: [
      { k: 'attendance', text: 'Phòng ban, nơi làm việc và ngày vào làm quyết định ai chấm công ở đâu và tính phép năm từ khi nào.' },
      { k: 'payroll', text: 'Hợp đồng, mức lương và phụ cấp đang hiệu lực là đầu vào của bảng lương mỗi kỳ.' },
      { k: 'insurance-tax', text: 'Thay đổi hợp đồng, mức lương, nghỉ việc là căn cứ để lập báo tăng / giảm / điều chỉnh BHXH.' },
      { k: 'workflow', text: 'Quyết định và yêu cầu sửa hồ sơ đi qua quy trình duyệt dùng chung.' },
    ],
    faq: [
      { q: 'Quản lý có xem được hồ sơ của phòng khác không?', a: 'Chỉ khi được cấp quyền. Quyền xem hồ sơ được cấp theo phạm vi: toàn công ty, phòng ban mình quản lý hoặc chỉ hồ sơ của chính mình.' },
      { q: 'Có chuyển dữ liệu từ Excel đang dùng được không?', a: 'Có. Khi triển khai, dữ liệu hồ sơ và hợp đồng được nhập từ file của doanh nghiệp, kiểm tra lỗi trước khi ghi và đối chiếu lại số lượng với HR.' },
      { q: 'Mẫu hợp đồng là của HROnline hay của doanh nghiệp?', a: 'Của doanh nghiệp. HROnline điền dữ liệu vào mẫu bạn đang dùng; nội dung pháp lý của mẫu do doanh nghiệp chịu trách nhiệm.' },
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
    process: [
      { title: 'Ghi nhận giờ vào / ra', text: 'Nhân viên chấm trên ứng dụng di động trong vùng cho phép, qua WiFi văn phòng hoặc máy chấm công tại chỗ.' },
      { title: 'Đối chiếu ca và đơn', text: 'Hệ thống so giờ quét với ca đã xếp, ngày lễ và đơn nghỉ / tăng ca / công tác đã duyệt để ra công từng ngày và danh sách ngoại lệ.' },
      { title: 'Xử lý và chốt công', text: 'Nhân viên giải trình ngày thiếu công, quản lý xác nhận, HR xử lý ngoại lệ rồi chốt công theo kỳ; mở lại kỳ đã chốt cần quyền và lý do.' },
      { title: 'Chuyển sang lương', text: 'Bảng công đã chốt là đầu vào của bảng lương; báo cáo đi muộn, vắng mặt, tăng ca theo phòng ban có ngay.' },
    ],
    capabilities: [
      'Chấm công trên ứng dụng di động có định vị và ảnh',
      'Kết nối hoặc nhập dữ liệu từ máy chấm công',
      'Bảng công tổng hợp và chi tiết theo ngày',
      'Danh sách ngoại lệ: thiếu giờ quét, vắng không đơn, đi muộn',
      'Chốt công theo kỳ, theo phòng ban; lịch sử mở chốt',
      'Nhân viên tự xem bảng công và gửi phản ánh',
    ],
    connections: [
      { k: 'shifts', text: 'Ca làm việc đã công bố cho biết mỗi người phải có mặt lúc nào, là chuẩn để tính đi muộn, về sớm, tăng ca.' },
      { k: 'requests', text: 'Đơn nghỉ, tăng ca, công tác, bổ sung công đã duyệt tự vào bảng công, không nhập lại.' },
      { k: 'payroll', text: 'Công đã chốt, giờ tăng ca và ngày nghỉ có lương là số liệu đầu vào của bảng lương.' },
      { k: 'mobile', text: 'Nhân viên chấm công, xem công và gửi giải trình trên điện thoại.' },
    ],
    faq: [
      { q: 'HROnline có dùng được với máy chấm công đang có không?', a: 'Có thể kết nối hoặc nhập dữ liệu từ máy chấm công. Cách kết nối phụ thuộc dòng máy; đội triển khai kiểm tra máy của bạn trước khi báo phương án.' },
      { q: 'Nhân viên làm ngoài văn phòng chấm công thế nào?', a: 'Chấm trên ứng dụng di động trong vùng địa điểm được cho phép, có thể yêu cầu chụp ảnh. Lần chấm ngoài vùng được đánh dấu để quản lý xem xét.' },
      { q: 'Đã chốt công rồi có sửa được không?', a: 'Kỳ đã chốt được giữ nguyên. Muốn sửa, người có quyền mở lại kỳ, ghi lý do; thao tác được lưu lịch sử.' },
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
    process: [
      { title: 'Khai báo ca và nhu cầu', text: 'HR khai báo ca chuẩn (giờ vào, ra, nghỉ giữa ca, ca đêm); quản lý địa điểm xác định cần bao nhiêu người mỗi ca.' },
      { title: 'Xếp lịch', text: 'Quản lý xếp theo tuần hoặc tháng, sao chép tuần trước, xếp theo nhóm. Hệ thống cảnh báo trùng ca, thiếu nghỉ giữa ca và tổng giờ vượt ngưỡng.' },
      { title: 'Công bố và đổi ca', text: 'Lịch được công bố tới điện thoại nhân viên; yêu cầu đổi / nhận ca đi qua quản lý duyệt, người bị ảnh hưởng được báo.' },
      { title: 'Đối chiếu công', text: 'Lịch đã công bố là chuẩn để bảng công tính công; báo cáo giờ làm theo người, theo địa điểm có ngay.' },
    ],
    capabilities: [
      'Khai báo ca: ca hành chính, ca xoay, ca gãy, ca qua đêm',
      'Xếp lịch theo tuần / tháng, theo phòng ban hoặc địa điểm',
      'Cảnh báo trùng ca, thiếu nghỉ, vượt giờ trước khi lưu',
      'Công bố lịch cho nhân viên trên ứng dụng di động',
      'Yêu cầu đổi ca, nhận ca có phê duyệt',
      'Báo cáo giờ làm theo người và địa điểm',
    ],
    connections: [
      { k: 'attendance', text: 'Ca đã công bố là chuẩn để xác định đi muộn, về sớm, vắng mặt và giờ làm thêm.' },
      { k: 'requests', text: 'Đơn nghỉ đã duyệt hiện trên lịch để quản lý không xếp nhầm người đang nghỉ.' },
      { k: 'payroll', text: 'Giờ làm đêm, ca lễ và tăng ca theo ca là cơ sở cho các khoản phụ cấp ca trên bảng lương.' },
      { k: 'mobile', text: 'Nhân viên xem lịch, nhận nhắc ca và gửi yêu cầu đổi ca trên điện thoại.' },
    ],
    faq: [
      { q: 'Có xếp được ca qua nửa đêm không?', a: 'Có. Ca qua đêm được tính công cho đúng ngày bắt đầu ca theo quy tắc doanh nghiệp chọn, và giờ làm đêm được tách riêng để tính phụ cấp.' },
      { q: 'Nhân viên tự đổi ca với nhau được không?', a: 'Nhân viên gửi yêu cầu đổi ca trên điện thoại; yêu cầu chỉ có hiệu lực khi quản lý duyệt, để lịch và bảng công luôn khớp.' },
      { q: 'Mỗi cửa hàng có cách xếp riêng thì sao?', a: 'Mỗi địa điểm có bộ ca và người xếp lịch riêng; trụ sở vẫn xem được lịch và giờ làm của toàn chuỗi.' },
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
    process: [
      { title: 'Nhân viên tạo đơn', text: 'Chọn loại đơn (nghỉ phép, tăng ca, công tác, bổ sung công…), ngày giờ và lý do trên điện thoại hoặc máy tính, đính kèm chứng từ nếu cần.' },
      { title: 'Kiểm tra tự động', text: 'Hệ thống kiểm tra quỹ phép còn lại, trùng đơn, ca làm việc trong ngày và quy định báo trước của doanh nghiệp trước khi cho gửi.' },
      { title: 'Duyệt theo quy trình', text: 'Đơn đến đúng người duyệt theo quy trình (quản lý trực tiếp, trưởng bộ phận, HR); người duyệt xem lịch nhóm, duyệt hoặc trả lại có lý do.' },
      { title: 'Cập nhật công và phép', text: 'Đơn đã duyệt tự vào bảng công và trừ quỹ phép; báo cáo nghỉ phép, tăng ca theo phòng ban luôn cập nhật.' },
    ],
    capabilities: [
      'Các loại đơn: nghỉ phép, nghỉ không lương, tăng ca, công tác, bổ sung công',
      'Kiểm tra quỹ phép và trùng đơn ngay khi tạo',
      'Duyệt nhiều cấp theo quy trình của doanh nghiệp',
      'Gửi và duyệt đơn trên ứng dụng di động',
      'Lịch nghỉ của nhóm để người duyệt cân nhắc',
      'Báo cáo nghỉ phép, tăng ca theo người và phòng ban',
    ],
    connections: [
      { k: 'workflow', text: 'Mỗi loại đơn dùng một quy trình duyệt: người duyệt, thứ tự, điều kiện theo số ngày hay số giờ.' },
      { k: 'attendance', text: 'Đơn đã duyệt cập nhật bảng công và quỹ phép năm, nên bảng công không còn ô trống không giải thích.' },
      { k: 'payroll', text: 'Giờ tăng ca và ngày nghỉ không lương đã duyệt đi thẳng vào kỳ lương.' },
      { k: 'mobile', text: 'Tạo, theo dõi và duyệt đơn trên điện thoại, có thông báo khi đơn đổi trạng thái.' },
    ],
    faq: [
      { q: 'Người duyệt đi vắng thì đơn có bị treo không?', a: 'Quy trình có thể khai báo người duyệt thay hoặc ủy quyền trong thời gian vắng, và nhắc khi đơn chờ quá lâu.' },
      { q: 'Có tự thêm loại đơn riêng của công ty không?', a: 'Các loại đơn phổ biến có sẵn; loại đơn đặc thù được cấu hình khi triển khai cùng quy trình duyệt tương ứng.' },
      { q: 'Quỹ phép được tính thế nào?', a: 'Theo chính sách phép doanh nghiệp khai báo, mặc định bám theo Điều 113 và 114 Bộ luật Lao động 2019 (phép năm và ngày phép tăng theo thâm niên).' },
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
    process: [
      { title: 'Gom dữ liệu kỳ lương', text: 'Công đã chốt, giờ tăng ca, hợp đồng và mức lương đang hiệu lực, phụ cấp, thưởng – phạt, khoản phát sinh trong kỳ.' },
      { title: 'Tính lương', text: 'Áp cấu trúc lương của doanh nghiệp, tính BHXH phần người lao động, thuế TNCN và thực lĩnh; hệ thống đánh dấu dòng bất thường để kiểm tra.' },
      { title: 'Kiểm tra và duyệt', text: 'Kế toán / C&B rà soát, so sánh với kỳ trước; cấp có thẩm quyền duyệt bảng lương, sau đó kỳ lương được chốt. Mở chốt cần lý do.' },
      { title: 'Phiếu lương và chi trả', text: 'Nhân viên nhận phiếu lương điện tử trên điện thoại; xuất file chi trả, báo cáo chi phí lương theo phòng ban, dự án.' },
    ],
    capabilities: [
      'Cấu trúc lương và công thức theo quy chế của doanh nghiệp',
      'Lương thời gian, lương sản phẩm, phụ cấp, thưởng, khấu trừ',
      'Tham số BHXH, thuế TNCN, lương tối thiểu theo ngày hiệu lực',
      'Kiểm tra, duyệt và chốt kỳ lương; lịch sử mở chốt',
      'Phiếu lương điện tử, nhân viên xem trên điện thoại',
      'Báo cáo chi phí lương, so sánh giữa các kỳ',
    ],
    connections: [
      { k: 'attendance', text: 'Bảng công đã chốt là số ngày công, giờ tăng ca và ngày nghỉ có lương của kỳ.' },
      { k: 'core-hr', text: 'Hợp đồng, mức lương và phụ cấp đang hiệu lực quyết định mỗi người được tính theo cấu trúc nào.' },
      { k: 'insurance-tax', text: 'Bảng lương đã chốt là căn cứ để tính số đóng BHXH và số thuế TNCN đã khấu trừ.' },
      { k: 'performance', text: 'Kết quả KPI đã duyệt có thể chuyển thành khoản thưởng trong kỳ lương.' },
    ],
    faq: [
      { q: 'Công thức lương đặc thù của công ty có làm được không?', a: 'Cấu trúc lương và công thức được dựng theo quy chế lương của doanh nghiệp khi triển khai; đội triển khai chạy thử song song với cách tính hiện tại trước khi dùng thật.' },
      { q: 'Khi lương tối thiểu vùng thay đổi thì sao?', a: 'Tham số được khai báo kèm ngày hiệu lực. Kỳ lương nào thì dùng tham số đang hiệu lực cho kỳ đó, kỳ cũ không bị tính lại.' },
      { q: 'Ai được xem bảng lương?', a: 'Chỉ người được cấp quyền. Nhân viên chỉ xem phiếu lương của chính mình.' },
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
    process: [
      { title: 'Ghi nhận biến động', text: 'Hồ sơ nhân viên mới, thay đổi lương, tạm hoãn hợp đồng, thai sản, nghỉ việc được ghi nhận từ phân hệ Hồ sơ.' },
      { title: 'Lập danh sách', text: 'Hệ thống gợi ý danh sách báo tăng, giảm, điều chỉnh mức đóng của kỳ; HR kiểm tra và bổ sung thông tin còn thiếu.' },
      { title: 'Duyệt và nộp', text: 'Người phụ trách duyệt danh sách, xuất dữ liệu để nộp qua kênh của doanh nghiệp. HROnline không tự gửi hồ sơ tới cơ quan nhà nước.' },
      { title: 'Theo dõi và quyết toán', text: 'Quá trình tham gia của từng người, số thuế đã khấu trừ theo tháng và người phụ thuộc được gom cho kỳ kê khai và quyết toán năm.' },
    ],
    capabilities: [
      'Quá trình tham gia BHXH, BHYT, BHTN của từng người',
      'Danh sách báo tăng, giảm, điều chỉnh theo kỳ',
      'Theo dõi chế độ ốm đau, thai sản',
      'Hồ sơ thuế TNCN và người phụ thuộc',
      'Số thuế khấu trừ lấy từ bảng lương đã chốt',
      'Dữ liệu cho kê khai và quyết toán thuế năm',
    ],
    connections: [
      { k: 'core-hr', text: 'Biến động hợp đồng, mức lương, nghỉ việc là nguồn để lập danh sách báo tăng, giảm.' },
      { k: 'payroll', text: 'Phần đóng của người lao động và số thuế khấu trừ được tính trên bảng lương; số liệu đã chốt là chỉ đọc.' },
      { k: 'requests', text: 'Đơn nghỉ ốm, thai sản đã duyệt là căn cứ theo dõi chế độ bảo hiểm.' },
      { k: 'analytics', text: 'Báo cáo chi phí bảo hiểm của doanh nghiệp theo phòng ban, theo kỳ.' },
    ],
    faq: [
      { q: 'HROnline có tự nộp hồ sơ BHXH không?', a: 'Không. HROnline lập danh sách và dữ liệu cần nộp; doanh nghiệp nộp qua kênh mình đang dùng, sau đó cập nhật kết quả.' },
      { q: 'Mức đóng có tự cập nhật khi luật thay đổi không?', a: 'Tỷ lệ và mức trần được khai báo như tham số có ngày hiệu lực; khi có văn bản mới, tham số mới được thêm vào và chỉ áp cho kỳ từ ngày hiệu lực.' },
      { q: 'Người phụ thuộc được quản lý ở đâu?', a: 'Trong hồ sơ thuế của nhân viên, có thời gian bắt đầu – kết thúc giảm trừ, để bảng lương tính đúng từng tháng.' },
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
    process: [
      { title: 'Đề xuất và đăng tin', text: 'Trưởng bộ phận đề xuất vị trí, số lượng, lý do; đề xuất được duyệt rồi HR mở tin tuyển dụng.' },
      { title: 'Nhận và sàng lọc', text: 'Hồ sơ từ các kênh về một danh sách ứng viên theo vị trí; HR sàng lọc, chuyển trạng thái theo từng vòng.' },
      { title: 'Phỏng vấn và quyết định', text: 'Hội đồng nhận lịch phỏng vấn, chấm phiếu đánh giá; quyết định tuyển và offer đi qua người có thẩm quyền duyệt.' },
      { title: 'Nhận việc và báo cáo', text: 'Ứng viên nhận offer được chuyển thành hồ sơ nhân viên; báo cáo nguồn tuyển, thời gian tuyển và tỷ lệ qua từng vòng.' },
    ],
    capabilities: [
      'Đề xuất tuyển dụng có phê duyệt',
      'Tin tuyển dụng và nhận hồ sơ từ nhiều kênh',
      'Danh sách ứng viên theo vòng tuyển',
      'Lịch phỏng vấn và phiếu đánh giá',
      'Offer có phê duyệt, chuyển ứng viên thành nhân viên',
      'Báo cáo nguồn tuyển, thời gian và tỷ lệ qua vòng',
    ],
    connections: [
      { k: 'workflow', text: 'Đề xuất tuyển dụng và offer đi qua quy trình duyệt dùng chung.' },
      { k: 'core-hr', text: 'Ứng viên nhận việc trở thành hồ sơ nhân viên, mang theo thông tin đã khai khi ứng tuyển.' },
      { k: 'training', text: 'Nhân viên mới được giao khoá hội nhập theo chức danh.' },
      { k: 'calendar', text: 'Lịch phỏng vấn hiện trên lịch của người phỏng vấn.' },
    ],
    faq: [
      { q: 'Có đăng tin lên các trang tuyển dụng bên ngoài không?', a: 'Tin tuyển dụng có thể được chia sẻ ra các kênh của doanh nghiệp; việc kết nối với từng trang tuyển dụng cụ thể được xác nhận khi triển khai.' },
      { q: 'Quản lý bộ phận tham gia thế nào?', a: 'Quản lý tạo đề xuất, xem ứng viên của vị trí mình, nhận lịch và chấm phiếu đánh giá phỏng vấn.' },
      { q: 'Dữ liệu ứng viên không trúng tuyển được giữ thế nào?', a: 'Lưu trong kho ứng viên theo chính sách lưu trữ dữ liệu cá nhân của doanh nghiệp và được phép tìm lại cho vị trí sau.' },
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
    process: [
      { title: 'Lập kế hoạch và khoá học', text: 'HR lập kế hoạch đào tạo năm, tạo khoá học online (video, tài liệu) hoặc lớp tập trung, ngân sách theo phòng ban.' },
      { title: 'Giao và học', text: 'Khoá được giao theo chức danh, phòng ban hoặc cho nhân viên mới; nhân viên học trên điện thoại, lớp tập trung có điểm danh.' },
      { title: 'Kiểm tra và xác nhận', text: 'Bài kiểm tra cuối khoá, kết quả được ghi nhận; đăng ký học ngoài kế hoạch đi qua quản lý duyệt.' },
      { title: 'Chứng nhận và báo cáo', text: 'Chứng nhận lưu vào hồ sơ, nhắc trước khi hết hạn; báo cáo tỷ lệ hoàn thành và chi phí đào tạo theo phòng ban.' },
    ],
    capabilities: [
      'Kế hoạch và ngân sách đào tạo theo năm',
      'Khoá học online và lớp tập trung',
      'Giao khoá theo chức danh, phòng ban, nhân viên mới',
      'Ngân hàng câu hỏi và bài kiểm tra',
      'Chứng nhận và nhắc hạn chứng nhận bắt buộc',
      'Báo cáo hoàn thành và chi phí đào tạo',
    ],
    connections: [
      { k: 'core-hr', text: 'Chức danh và phòng ban quyết định khoá nào được giao; kết quả và chứng nhận lưu vào hồ sơ.' },
      { k: 'performance', text: 'Khoảng trống năng lực sau kỳ đánh giá trở thành đề xuất khoá học.' },
      { k: 'recruitment', text: 'Nhân viên mới nhận khoá hội nhập ngay khi hồ sơ được tạo.' },
      { k: 'mobile', text: 'Nhân viên học và làm bài kiểm tra trên điện thoại.' },
    ],
    faq: [
      { q: 'Có quản lý được huấn luyện an toàn lao động không?', a: 'Có thể theo dõi khoá huấn luyện, kết quả và hạn chứng nhận theo nhóm đối tượng; nội dung huấn luyện theo Luật An toàn, vệ sinh lao động do doanh nghiệp hoặc đơn vị huấn luyện cung cấp.' },
      { q: 'Học trên điện thoại được không?', a: 'Được. Nhân viên mở khoá được giao, xem bài học và làm bài kiểm tra trên ứng dụng di động.' },
      { q: 'Có dùng nội dung đào tạo sẵn có của công ty không?', a: 'Có. Video, tài liệu và bộ câu hỏi doanh nghiệp đang có được đưa lên làm khoá học.' },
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
    process: [
      { title: 'Giao mục tiêu', text: 'Mục tiêu công ty được chia xuống phòng ban và cá nhân; mỗi chỉ tiêu có trọng số, chỉ tiêu và cách đo.' },
      { title: 'Cập nhật kết quả', text: 'Kết quả được cập nhật trong kỳ, từ số liệu nhập tay hoặc từ phân hệ khác; quản lý và nhân viên trao đổi định kỳ.' },
      { title: 'Đánh giá và hiệu chỉnh', text: 'Nhân viên tự đánh giá, quản lý trực tiếp chấm và nhận xét, cấp trên hoặc hội đồng hiệu chỉnh rồi duyệt kết quả.' },
      { title: 'Dùng kết quả', text: 'Kết quả đã duyệt là căn cứ cho thưởng, tăng lương, kế hoạch phát triển; báo cáo phân bố xếp loại theo phòng ban.' },
    ],
    capabilities: [
      'Bộ chỉ tiêu KPI và mục tiêu theo kỳ',
      'Giao mục tiêu từ công ty xuống phòng ban và cá nhân',
      'Cập nhật kết quả trong kỳ',
      'Tự đánh giá, quản lý đánh giá, hiệu chỉnh',
      'Phê duyệt và công bố kết quả',
      'Báo cáo xếp loại và lịch sử đánh giá',
    ],
    connections: [
      { k: 'tasks', text: 'Mức độ hoàn thành công việc được giao là một nguồn dữ liệu cho kết quả trong kỳ.' },
      { k: 'payroll', text: 'Kết quả đã duyệt chuyển thành khoản thưởng hiệu suất trong kỳ lương.' },
      { k: 'training', text: 'Năng lực cần cải thiện trở thành khoá học đề xuất cho từng người.' },
      { k: 'analytics', text: 'Phân bố xếp loại và xu hướng hiệu suất cho ban lãnh đạo.' },
    ],
    faq: [
      { q: 'Có dùng được bộ KPI hiện tại của công ty không?', a: 'Có. Bộ chỉ tiêu, trọng số và thang điểm hiện có được đưa vào khi triển khai; HROnline không áp một khung đánh giá cố định.' },
      { q: 'Kỳ đánh giá là năm hay quý?', a: 'Doanh nghiệp chọn: tháng, quý, nửa năm hoặc năm; có thể chạy nhiều kỳ song song cho nhóm khác nhau.' },
      { q: 'Nhân viên có thấy kết quả của người khác không?', a: 'Không. Nhân viên thấy kết quả của mình; quản lý thấy nhân viên trong phạm vi quản lý.' },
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
    process: [
      { title: 'Ghi nhận hoặc đề xuất', text: 'Nhân viên gửi lời ghi nhận cho đồng nghiệp; quản lý đề xuất khen thưởng kèm lý do, hình thức và mức thưởng.' },
      { title: 'Kiểm tra ngân sách', text: 'Đề xuất được đối chiếu với ngân sách khen thưởng còn lại của phòng ban hoặc chương trình.' },
      { title: 'Duyệt', text: 'Đề xuất đi qua cấp có thẩm quyền; quyết định khen thưởng được lưu vào hồ sơ nhân viên.' },
      { title: 'Chi trả và báo cáo', text: 'Thưởng tiền đã duyệt được chuyển sang kỳ lương; báo cáo khen thưởng theo phòng ban, theo chương trình.' },
    ],
    capabilities: [
      'Lời ghi nhận giữa đồng nghiệp, hiển thị trên bảng tin',
      'Đề xuất khen thưởng có phê duyệt',
      'Ngân sách khen thưởng theo phòng ban, chương trình',
      'Lưu khen thưởng vào hồ sơ nhân viên',
      'Chuyển thưởng tiền đã duyệt sang bảng lương',
      'Báo cáo khen thưởng theo kỳ',
    ],
    connections: [
      { k: 'comms', text: 'Lời ghi nhận và vinh danh hiển thị trên bảng tin nội bộ.' },
      { k: 'payroll', text: 'Thưởng tiền đã duyệt vào kỳ lương như một khoản thu nhập, chịu thuế theo quy định.' },
      { k: 'performance', text: 'Kết quả đánh giá là căn cứ cho khen thưởng định kỳ.' },
      { k: 'core-hr', text: 'Quyết định khen thưởng lưu trong quá trình công tác của nhân viên.' },
    ],
    faq: [
      { q: 'Thưởng có tự trả qua lương không?', a: 'Thưởng tiền đã duyệt được đưa vào kỳ lương được chọn; việc tính và chốt vẫn theo quy trình duyệt lương.' },
      { q: 'Có giới hạn ai được đề xuất khen thưởng không?', a: 'Có. Quyền đề xuất, mức thưởng và cấp duyệt được cấu hình theo quy chế khen thưởng của doanh nghiệp.' },
      { q: 'Ghi nhận giữa đồng nghiệp có bắt buộc không?', a: 'Không. Doanh nghiệp chọn bật hay không và ai được gửi ghi nhận.' },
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
    process: [
      { title: 'Thiết kế quy trình', text: 'Quản trị viên khai báo các bước duyệt, người duyệt theo vai trò (quản lý trực tiếp, trưởng bộ phận, HR, giám đốc) và điều kiện rẽ nhánh.' },
      { title: 'Phiếu được gửi', text: 'Khi nhân viên gửi phiếu, hệ thống xác định người duyệt của từng bước dựa trên hồ sơ và giá trị của phiếu.' },
      { title: 'Duyệt từng bước', text: 'Người duyệt nhận thông báo, duyệt hoặc trả lại có lý do, trên máy tính hoặc điện thoại; vắng mặt thì ủy quyền.' },
      { title: 'Kết quả và nhật ký', text: 'Phiếu duyệt xong cập nhật phân hệ nguồn; mỗi bước được ghi người, thời điểm và ý kiến; báo cáo phiếu quá hạn.' },
    ],
    capabilities: [
      'Quy trình nhiều bước, tuần tự hoặc song song',
      'Người duyệt theo vai trò, chức danh, phòng ban',
      'Điều kiện rẽ nhánh theo dữ liệu của phiếu',
      'Ủy quyền duyệt và người duyệt thay',
      'Nhắc phiếu chờ quá hạn',
      'Nhật ký từng bước duyệt',
    ],
    connections: [
      { k: 'requests', text: 'Mỗi loại đơn từ gắn với một quy trình duyệt.' },
      { k: 'core-hr', text: 'Sơ đồ tổ chức và quản lý trực tiếp trong hồ sơ cho biết ai là người duyệt.' },
      { k: 'payroll', text: 'Bảng lương được duyệt trước khi chốt.' },
      { k: 'mobile', text: 'Người duyệt xem và xử lý phiếu trên điện thoại.' },
    ],
    faq: [
      { q: 'Quy trình có điều kiện được không, ví dụ nghỉ trên 3 ngày thì cần giám đốc duyệt?', a: 'Được. Bước duyệt có thể chỉ xuất hiện khi dữ liệu của phiếu thoả điều kiện, như số ngày nghỉ, số giờ tăng ca hay phòng ban.' },
      { q: 'Người duyệt nghỉ phép thì sao?', a: 'Người duyệt ủy quyền cho người khác trong khoảng thời gian vắng, hoặc quy trình chuyển tới người duyệt thay đã khai báo.' },
      { q: 'Có xem được phiếu đang chờ ai không?', a: 'Có. Người gửi và HR thấy phiếu đang ở bước nào, chờ ai và đã chờ bao lâu.' },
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
    process: [
      { title: 'Soạn và tải lên', text: 'Người phụ trách tải tài liệu vào thư mục, gắn loại văn bản, phòng ban áp dụng.' },
      { title: 'Phân quyền và phiên bản', text: 'Quyền xem kế thừa theo thư mục; mỗi lần cập nhật tạo phiên bản mới, phiên bản cũ vẫn tra cứu được.' },
      { title: 'Duyệt ban hành', text: 'Văn bản cần ban hành đi qua quy trình duyệt trước khi công bố cho nhân viên.' },
      { title: 'Phổ biến và xác nhận', text: 'Nhân viên nhận thông báo, đọc và xác nhận; HR xem danh sách đã đọc / chưa đọc.' },
    ],
    capabilities: [
      'Thư mục tài liệu có phân quyền',
      'Phiên bản và lịch sử thay đổi',
      'Duyệt trước khi ban hành',
      'Xác nhận đã đọc cho văn bản bắt buộc',
      'Tìm kiếm theo tên và nội dung',
      'Biểu mẫu cho nhân viên tải về',
    ],
    connections: [
      { k: 'workflow', text: 'Văn bản ban hành đi qua quy trình duyệt dùng chung.' },
      { k: 'comms', text: 'Văn bản mới được thông báo trên bảng tin và yêu cầu xác nhận.' },
      { k: 'esign', text: 'Văn bản cần chữ ký được chuyển sang trình ký.' },
      { k: 'core-hr', text: 'Tài liệu của từng nhân viên gắn vào hồ sơ của người đó.' },
    ],
    faq: [
      { q: 'Có giới hạn dung lượng lưu trữ không?', a: 'Dung lượng phụ thuộc gói và hình thức triển khai (cloud hay máy chủ riêng), được xác nhận trong báo giá.' },
      { q: 'Nhân viên đã nghỉ việc có còn xem được không?', a: 'Không. Khi tài khoản bị khoá, mọi quyền xem tài liệu cũng chấm dứt.' },
      { q: 'Phân hệ này có trong mọi gói không?', a: 'Phân hệ có sẵn trên HROnline. Gói áp dụng xem tại trang Bảng giá; chuyên viên tư vấn sẽ gợi ý gói phù hợp với quy mô và cách vận hành của doanh nghiệp.' },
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
    process: [
      { title: 'Tạo tài liệu cần ký', text: 'Hợp đồng, phụ lục, quyết định được sinh từ mẫu và dữ liệu hồ sơ, hoặc tải lên file có sẵn.' },
      { title: 'Thiết lập người ký', text: 'Chọn người ký, thứ tự ký, vị trí ký và hạn ký.' },
      { title: 'Ký', text: 'Người ký nhận thông báo, xem và ký; hệ thống nhắc khi gần hạn, người ký có thể từ chối kèm lý do.' },
      { title: 'Lưu và tra cứu', text: 'Bản đã ký và nhật ký (ai ký, lúc nào) được lưu vào hồ sơ nhân viên và kho tài liệu.' },
    ],
    capabilities: [
      'Trình ký nhiều người, theo thứ tự',
      'Đặt vị trí ký trên tài liệu',
      'Nhắc ký và hạn ký',
      'Ký trên điện thoại cho người lao động',
      'Lưu bản đã ký và nhật ký ký',
      'Theo dõi trạng thái tài liệu đang trình ký',
    ],
    connections: [
      { k: 'core-hr', text: 'Hợp đồng và quyết định được sinh từ hồ sơ, bản đã ký lưu lại vào hồ sơ.' },
      { k: 'documents', text: 'Tài liệu đã ký được lưu trong kho tài liệu có phân quyền.' },
      { k: 'workflow', text: 'Tài liệu có thể cần duyệt nội bộ trước khi trình ký.' },
    ],
    faq: [
      { q: 'Hợp đồng lao động ký điện tử có giá trị không?', a: 'Bộ luật Lao động 2019 (Điều 14) cho phép giao kết hợp đồng lao động bằng phương tiện điện tử dưới hình thức thông điệp dữ liệu theo pháp luật giao dịch điện tử. Loại chữ ký cần dùng cho từng loại văn bản do doanh nghiệp quyết định cùng tư vấn pháp lý.' },
      { q: 'Chữ ký số của doanh nghiệp dùng nhà cung cấp nào?', a: 'Việc kết nối với nhà cung cấp chữ ký số mà doanh nghiệp đang dùng được xác nhận khi triển khai.' },
      { q: 'Phân hệ này có trong mọi gói không?', a: 'Phân hệ có sẵn trên HROnline. Gói áp dụng xem tại trang Bảng giá; chuyên viên tư vấn sẽ gợi ý gói phù hợp với quy mô và cách vận hành của doanh nghiệp.' },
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
    process: [
      { title: 'Khai báo tài sản', text: 'Tài sản được nhập theo loại, mã, nơi đặt, giá trị và tình trạng.' },
      { title: 'Đề nghị và cấp phát', text: 'Nhân viên hoặc quản lý đề nghị cấp; người phụ trách cấp phát và lập biên bản bàn giao.' },
      { title: 'Xác nhận', text: 'Người nhận xác nhận trên hệ thống; đề nghị vượt định mức đi qua duyệt.' },
      { title: 'Thu hồi và kiểm kê', text: 'Khi điều chuyển hay nghỉ việc, danh sách thu hồi được lập; kiểm kê định kỳ và báo cáo tài sản theo phòng ban.' },
    ],
    capabilities: [
      'Danh mục tài sản và thiết bị',
      'Cấp phát có biên bản bàn giao',
      'Người nhận xác nhận trên hệ thống',
      'Thu hồi khi điều chuyển, nghỉ việc',
      'Kiểm kê định kỳ',
      'Báo cáo tài sản theo người, phòng ban',
    ],
    connections: [
      { k: 'core-hr', text: 'Quyết định thôi việc trong hồ sơ tạo danh sách tài sản cần thu hồi.' },
      { k: 'workflow', text: 'Đề nghị cấp phát vượt định mức đi qua quy trình duyệt.' },
      { k: 'requests', text: 'Nhân viên gửi đề nghị cấp hoặc báo hỏng như một loại đơn.' },
    ],
    faq: [
      { q: 'Có quản lý được đồng phục, bảo hộ lao động không?', a: 'Có. Mọi vật phẩm cấp cho nhân viên có thể được khai báo và theo dõi như tài sản cấp phát.' },
      { q: 'Có tính khấu hao không?', a: 'Phân hệ tập trung vào cấp phát và thu hồi; việc hạch toán khấu hao vẫn thuộc phần mềm kế toán của doanh nghiệp.' },
      { q: 'Phân hệ này có trong mọi gói không?', a: 'Phân hệ có sẵn trên HROnline. Gói áp dụng xem tại trang Bảng giá; chuyên viên tư vấn sẽ gợi ý gói phù hợp với quy mô và cách vận hành của doanh nghiệp.' },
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
    process: [
      { title: 'Tạo và giao việc', text: 'Quản lý tạo việc hoặc dự án, chọn người thực hiện, người phối hợp, hạn và mức ưu tiên.' },
      { title: 'Thực hiện và cập nhật', text: 'Người thực hiện cập nhật tiến độ, trao đổi và đính kèm kết quả ngay trên việc.' },
      { title: 'Nghiệm thu', text: 'Người giao xác nhận hoàn thành hoặc trả lại kèm nhận xét.' },
      { title: 'Báo cáo và bàn giao', text: 'Báo cáo việc quá hạn, khối lượng theo người; việc của người nghỉ việc được bàn giao cho người khác.' },
    ],
    capabilities: [
      'Giao việc với người thực hiện, phối hợp và hạn',
      'Dự án với giai đoạn và mốc',
      'Bảng theo trạng thái và danh sách theo hạn',
      'Nhắc hạn và việc quá hạn',
      'Bàn giao việc khi điều chuyển hoặc nghỉ việc',
      'Báo cáo khối lượng công việc theo người',
    ],
    connections: [
      { k: 'work-reports', text: 'Việc đã hoàn thành được gợi ý vào báo cáo ngày và tuần.' },
      { k: 'performance', text: 'Tỷ lệ hoàn thành đúng hạn là một nguồn dữ liệu cho đánh giá.' },
      { k: 'core-hr', text: 'Khi có quyết định thôi việc, danh sách việc cần bàn giao được lập.' },
      { k: 'requests', text: 'Ngày nghỉ đã duyệt giúp quản lý không giao việc vào lúc người đó vắng.' },
    ],
    faq: [
      { q: 'Có thay thế được công cụ quản lý dự án chuyên dụng không?', a: 'Phân hệ tập trung vào giao việc và theo dõi trong nội bộ, gắn với dữ liệu nhân sự. Với dự án kỹ thuật phức tạp, doanh nghiệp có thể vẫn dùng công cụ chuyên dụng.' },
      { q: 'Nhân viên có thấy việc của người khác không?', a: 'Nhân viên thấy việc mình tham gia; quản lý thấy việc trong phạm vi quản lý.' },
      { q: 'Phân hệ này có trong mọi gói không?', a: 'Phân hệ có sẵn trên HROnline. Gói áp dụng xem tại trang Bảng giá; chuyên viên tư vấn sẽ gợi ý gói phù hợp với quy mô và cách vận hành của doanh nghiệp.' },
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
    process: [
      { title: 'Chọn mẫu báo cáo', text: 'Doanh nghiệp khai báo mẫu báo cáo ngày / tuần cho từng phòng ban.' },
      { title: 'Điền báo cáo', text: 'Nhân viên điền việc đã làm (gợi ý từ công việc đã hoàn thành), kế hoạch tiếp theo và vướng mắc.' },
      { title: 'Quản lý nhận xét', text: 'Quản lý đọc, nhận xét, đánh giá; báo cáo đã nhận xét được khoá.' },
      { title: 'Tổng hợp', text: 'Tổng hợp báo cáo theo phòng ban và danh sách ai chưa nộp.' },
    ],
    capabilities: [
      'Mẫu báo cáo ngày và tuần theo phòng ban',
      'Gợi ý từ công việc đã hoàn thành',
      'Nhận xét và đánh giá của quản lý',
      'Nhắc người chưa nộp',
      'Tổng hợp theo phòng ban',
      'Lịch sử báo cáo của từng người',
    ],
    connections: [
      { k: 'tasks', text: 'Việc đã hoàn thành trong ngày, tuần được đưa vào báo cáo.' },
      { k: 'performance', text: 'Nhận xét của quản lý là tư liệu cho kỳ đánh giá.' },
      { k: 'mobile', text: 'Nhân viên làm việc ngoài hiện trường nộp báo cáo trên điện thoại.' },
    ],
    faq: [
      { q: 'Mỗi phòng có mẫu báo cáo khác nhau được không?', a: 'Được. Mẫu được khai báo theo phòng ban hoặc nhóm công việc.' },
      { q: 'Báo cáo có dùng cho đánh giá không?', a: 'Doanh nghiệp quyết định. Nhận xét của quản lý có thể được xem lại trong kỳ đánh giá.' },
      { q: 'Phân hệ này có trong mọi gói không?', a: 'Phân hệ có sẵn trên HROnline. Gói áp dụng xem tại trang Bảng giá; chuyên viên tư vấn sẽ gợi ý gói phù hợp với quy mô và cách vận hành của doanh nghiệp.' },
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
    process: [
      { title: 'Tạo nhóm', text: 'Nhóm được tạo theo phòng ban, dự án hoặc theo nhu cầu; thành viên lấy từ cơ cấu tổ chức.' },
      { title: 'Trao đổi', text: 'Nhắn tin, chia sẻ tệp, trao đổi ngay trên phiếu hoặc công việc liên quan.' },
      { title: 'Quản trị', text: 'Quản trị viên đặt chính sách lưu trữ, quyền tạo nhóm; việc truy xuất nội dung cần quyền và có nhật ký.' },
      { title: 'Ra khỏi nhóm', text: 'Khi điều chuyển hay nghỉ việc, thành viên được cập nhật theo hồ sơ.' },
    ],
    capabilities: [
      'Trò chuyện 1-1 và nhóm',
      'Nhóm theo phòng ban, dự án',
      'Trao đổi gắn với phiếu và công việc',
      'Chia sẻ tệp trong hệ thống',
      'Chính sách quản trị và lưu trữ',
      'Khoá truy cập khi nghỉ việc',
    ],
    connections: [
      { k: 'core-hr', text: 'Thành viên nhóm cập nhật theo phòng ban và trạng thái làm việc trong hồ sơ.' },
      { k: 'tasks', text: 'Trao đổi về một việc nằm ngay trên việc đó.' },
      { k: 'mobile', text: 'Nhắn tin và nhận thông báo trên điện thoại.' },
    ],
    faq: [
      { q: 'Có thay thế hoàn toàn ứng dụng chat đang dùng không?', a: 'Phân hệ dành cho trao đổi công việc nội bộ gắn với dữ liệu HR; doanh nghiệp tự quyết định phạm vi sử dụng.' },
      { q: 'Ai đọc được nội dung trò chuyện?', a: 'Chỉ thành viên của cuộc trò chuyện. Việc truy xuất phục vụ kiểm tra nội bộ cần quyền riêng và được ghi nhật ký.' },
      { q: 'Phân hệ này có trong mọi gói không?', a: 'Phân hệ có sẵn trên HROnline. Gói áp dụng xem tại trang Bảng giá; chuyên viên tư vấn sẽ gợi ý gói phù hợp với quy mô và cách vận hành của doanh nghiệp.' },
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
    process: [
      { title: 'Soạn tin', text: 'HR hoặc truyền thông soạn tin, chọn đối tượng nhận theo phòng ban, địa điểm, chức danh.' },
      { title: 'Duyệt đăng', text: 'Tin cần duyệt được gửi qua người phụ trách trước khi đăng.' },
      { title: 'Đăng và xác nhận', text: 'Nhân viên nhận thông báo trên điện thoại; tin bắt buộc yêu cầu xác nhận đã đọc và được nhắc lại.' },
      { title: 'Đo lường', text: 'Báo cáo tỷ lệ đọc, xác nhận và trả lời khảo sát theo phòng ban.' },
    ],
    capabilities: [
      'Bảng tin công ty và theo nhóm',
      'Thông báo yêu cầu xác nhận đã đọc',
      'Khảo sát nhân viên, có lựa chọn ẩn danh',
      'Sự kiện và đăng ký tham gia',
      'Vinh danh, chúc mừng sinh nhật, kỷ niệm',
      'Báo cáo mức độ tham gia',
    ],
    connections: [
      { k: 'rewards', text: 'Ghi nhận và vinh danh xuất hiện trên bảng tin.' },
      { k: 'documents', text: 'Quy chế mới được ban hành kèm yêu cầu xác nhận đã đọc.' },
      { k: 'mobile', text: 'Người không dùng máy tính nhận tin và trả lời khảo sát trên điện thoại.' },
    ],
    faq: [
      { q: 'Khảo sát ẩn danh có thật sự ẩn danh không?', a: 'Với khảo sát ẩn danh, kết quả chỉ hiển thị dạng tổng hợp; doanh nghiệp đặt ngưỡng tối thiểu để không suy ra được người trả lời.' },
      { q: 'Có gửi tin theo từng chi nhánh không?', a: 'Có. Đối tượng nhận được chọn theo pháp nhân, chi nhánh, phòng ban, chức danh.' },
      { q: 'Phân hệ này có trong mọi gói không?', a: 'Phân hệ có sẵn trên HROnline. Gói áp dụng xem tại trang Bảng giá; chuyên viên tư vấn sẽ gợi ý gói phù hợp với quy mô và cách vận hành của doanh nghiệp.' },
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
    process: [
      { title: 'Gom lịch', text: 'Ca làm, đơn nghỉ đã duyệt, lịch phỏng vấn, lớp đào tạo được đưa lên lịch.' },
      { title: 'Tạo sự kiện', text: 'Người dùng tạo cuộc họp, mời người tham dự, chọn phòng hoặc tài nguyên.' },
      { title: 'Kiểm tra trùng và duyệt', text: 'Hệ thống kiểm tra trùng phòng và người; tài nguyên cần duyệt (xe, hội trường) được gửi người phụ trách.' },
      { title: 'Nhắc và tổng hợp', text: 'Người tham dự được nhắc; báo cáo mức sử dụng phòng và tài nguyên.' },
    ],
    capabilities: [
      'Lịch cá nhân và lịch nhóm',
      'Lớp lịch ca, nghỉ phép, phỏng vấn, đào tạo',
      'Đặt phòng họp, kiểm tra trùng',
      'Tài nguyên dùng chung có duyệt',
      'Mời họp và nhắc lịch',
      'Báo cáo sử dụng phòng',
    ],
    connections: [
      { k: 'shifts', text: 'Ca làm việc đã công bố hiện trên lịch.' },
      { k: 'requests', text: 'Đơn nghỉ đã duyệt hiện trên lịch nhóm.' },
      { k: 'recruitment', text: 'Lịch phỏng vấn hiện trên lịch người phỏng vấn.' },
      { k: 'training', text: 'Lớp học tập trung hiện trên lịch học viên.' },
    ],
    faq: [
      { q: 'Có đồng bộ với lịch Google hay Outlook không?', a: 'Khả năng đồng bộ với lịch bên ngoài được xác nhận theo môi trường của doanh nghiệp khi triển khai.' },
      { q: 'Ai được thấy lịch nghỉ của người khác?', a: 'Theo phân quyền: thường là quản lý và thành viên cùng nhóm, không hiển thị lý do nghỉ.' },
      { q: 'Phân hệ này có trong mọi gói không?', a: 'Phân hệ có sẵn trên HROnline. Gói áp dụng xem tại trang Bảng giá; chuyên viên tư vấn sẽ gợi ý gói phù hợp với quy mô và cách vận hành của doanh nghiệp.' },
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
    process: [
      { title: 'Dữ liệu từ các phân hệ', text: 'Hồ sơ, chấm công, lương, tuyển dụng, đào tạo, đánh giá cùng nằm trên một cơ sở dữ liệu.' },
      { title: 'Tổng hợp theo kỳ', text: 'Báo cáo tính theo kỳ đã chốt, có so sánh với kỳ trước và cùng kỳ.' },
      { title: 'Phân quyền xem', text: 'Mỗi người chỉ thấy phạm vi được cấp: toàn công ty, chi nhánh hay phòng ban; số liệu nhạy cảm như lương có quyền riêng.' },
      { title: 'Chia sẻ và theo dõi', text: 'Dashboard cho ban lãnh đạo, xuất file khi cần, gửi định kỳ cho đúng người.' },
    ],
    capabilities: [
      'Dashboard nhân sự cho ban lãnh đạo',
      'Báo cáo biến động, nghỉ việc, cơ cấu nhân sự',
      'Báo cáo chi phí lương và bảo hiểm',
      'Báo cáo chấm công, tăng ca, nghỉ phép',
      'So sánh theo kỳ, theo phòng ban, chi nhánh',
      'Phân quyền xem và xuất báo cáo',
    ],
    connections: [
      { k: 'core-hr', text: 'Số nhân sự, cơ cấu, biến động lấy từ hồ sơ.' },
      { k: 'payroll', text: 'Chi phí lương lấy từ bảng lương đã chốt.' },
      { k: 'attendance', text: 'Đi muộn, vắng mặt, tăng ca lấy từ bảng công.' },
      { k: 'recruitment', text: 'Thời gian và nguồn tuyển lấy từ dữ liệu tuyển dụng.' },
    ],
    faq: [
      { q: 'Có tự tạo báo cáo riêng được không?', a: 'Có các báo cáo chuẩn; báo cáo đặc thù được dựng khi triển khai hoặc bằng công cụ báo cáo trong hệ thống theo quyền được cấp.' },
      { q: 'Số liệu có cập nhật theo thời gian thực không?', a: 'Số liệu nhân sự cập nhật ngay; số liệu lương và công theo kỳ đã chốt để báo cáo ổn định.' },
      { q: 'Có xuất ra Excel không?', a: 'Có, theo quyền xuất dữ liệu của người dùng; thao tác xuất được ghi nhật ký.' },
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
    process: [
      { title: 'Dựng biểu mẫu', text: 'HR kéo thả các trường cần thiết, chọn trường lấy sẵn từ hồ sơ nhân viên.' },
      { title: 'Gắn quy trình', text: 'Chọn quy trình duyệt cho biểu mẫu và điều kiện rẽ nhánh.' },
      { title: 'Thử và kích hoạt', text: 'Chạy thử với một nhóm, người có quyền kích hoạt cho toàn công ty.' },
      { title: 'Theo dõi và tự động hoá', text: 'Dữ liệu biểu mẫu có báo cáo; quy tắc nhắc việc chạy theo sự kiện như sắp hết thử việc, sắp hết hạn hợp đồng.' },
    ],
    capabilities: [
      'Dựng biểu mẫu bằng kéo thả',
      'Trường dữ liệu lấy từ hồ sơ nhân viên',
      'Gắn quy trình phê duyệt',
      'Quy tắc nhắc việc theo sự kiện nhân sự',
      'Kích hoạt có phân quyền',
      'Báo cáo dữ liệu biểu mẫu',
    ],
    connections: [
      { k: 'workflow', text: 'Biểu mẫu tự tạo dùng chung bộ quy trình duyệt.' },
      { k: 'core-hr', text: 'Trường dữ liệu và sự kiện nhắc việc lấy từ hồ sơ nhân viên.' },
      { k: 'analytics', text: 'Dữ liệu biểu mẫu được đưa vào báo cáo.' },
    ],
    faq: [
      { q: 'Người không biết lập trình dùng được không?', a: 'Được. Công cụ dành cho HR và quản trị viên nghiệp vụ; đội triển khai hướng dẫn trong buổi đào tạo.' },
      { q: 'Biểu mẫu tự tạo có dùng trên điện thoại không?', a: 'Biểu mẫu đã kích hoạt hiển thị cho nhân viên trên ứng dụng di động theo quyền.' },
      { q: 'Phân hệ này có trong mọi gói không?', a: 'Phân hệ có sẵn trên HROnline. Gói áp dụng xem tại trang Bảng giá; chuyên viên tư vấn sẽ gợi ý gói phù hợp với quy mô và cách vận hành của doanh nghiệp.' },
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
    process: [
      { title: 'Đăng nhập', text: 'Nhân viên đăng nhập bằng tài khoản công ty; quyền và chức năng hiển thị theo vai trò.' },
      { title: 'Tự phục vụ', text: 'Chấm công, gửi đơn, xem bảng công, phiếu lương, lịch làm, học khoá được giao.' },
      { title: 'Duyệt trên điện thoại', text: 'Quản lý nhận thông báo, xem chi tiết và duyệt hoặc trả lại đơn ngay trên điện thoại.' },
      { title: 'Thông báo', text: 'Nhân viên nhận thông báo khi đơn được duyệt, khi có phiếu lương mới hay thông báo của công ty.' },
    ],
    capabilities: [
      'Chấm công có định vị và ảnh',
      'Gửi và theo dõi đơn từ',
      'Duyệt đơn cho quản lý',
      'Bảng công cá nhân và phiếu lương',
      'Lịch làm việc và nhắc ca',
      'Thông báo nội bộ và học trực tuyến',
    ],
    connections: [
      { k: 'attendance', text: 'Lần chấm trên điện thoại vào thẳng dữ liệu chấm công.' },
      { k: 'requests', text: 'Đơn gửi từ điện thoại đi qua cùng quy trình duyệt như trên máy tính.' },
      { k: 'payroll', text: 'Phiếu lương đã duyệt hiển thị cho từng người trên ứng dụng.' },
      { k: 'comms', text: 'Thông báo của công ty đến cả những người không dùng máy tính.' },
    ],
    faq: [
      { q: 'Ứng dụng có trên iOS và Android không?', a: 'Có. Nhân viên cài từ kho ứng dụng và đăng nhập bằng tài khoản do doanh nghiệp cấp.' },
      { q: 'Nhân viên dùng điện thoại cá nhân có an toàn không?', a: 'Dữ liệu hiển thị theo quyền của từng người; khi nhân viên nghỉ việc, tài khoản bị khoá và không truy cập được nữa.' },
      { q: 'Có cần mạng để chấm công không?', a: 'Chấm công cần kết nối mạng để máy chủ ghi nhận thời điểm và vị trí.' },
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
    process: [
      { title: 'Đọc dữ liệu trong phạm vi', text: 'Agent đọc dữ liệu của phân hệ mình phụ trách, theo đúng quyền được cấp, theo lịch hoặc khi người dùng yêu cầu.' },
      { title: 'Phân tích và phát hiện', text: 'Agent tìm dữ liệu thiếu, giá trị bất thường, mục sắp đến hạn và giải thích lý do bằng ngôn ngữ dễ hiểu.' },
      { title: 'Con người duyệt', text: 'Kết quả là đề xuất chờ duyệt. Người phụ trách xem, sửa, chấp nhận hoặc bỏ qua; không có thao tác nào tự chạy.' },
      { title: 'Ghi nhận và báo cáo', text: 'Mỗi lần chạy, đề xuất và quyết định của con người được ghi nhật ký để kiểm tra lại.' },
    ],
    capabilities: [
      'AI Agent gắn với từng phân hệ nghiệp vụ',
      'Rà soát dữ liệu thiếu và bất thường',
      'Nhắc mục sắp đến hạn',
      'Đề xuất chờ con người duyệt',
      'Phân quyền dữ liệu agent được đọc',
      'Nhật ký mỗi lần chạy và quyết định',
    ],
    connections: [
      { k: 'core-hr', text: 'Agent hồ sơ và hợp đồng rà soát thông tin thiếu, hợp đồng sắp hết hạn.' },
      { k: 'attendance', text: 'Agent chấm công tìm ngày thiếu công, đơn chưa duyệt trước kỳ chốt.' },
      { k: 'payroll', text: 'Agent lương đánh dấu dòng biến động bất thường trước khi duyệt bảng lương.' },
      { k: 'analytics', text: 'Tổng hợp tình hình nhân sự cho ban lãnh đạo theo quyền xem.' },
    ],
    faq: [
      { q: 'AI có tự thay đổi dữ liệu không?', a: 'Không. Agent chỉ tạo đề xuất; mọi thay đổi do con người có thẩm quyền chấp nhận và thực hiện.' },
      { q: 'Dữ liệu nhân sự có bị dùng để huấn luyện AI không?', a: 'Cách xử lý dữ liệu với nhà cung cấp mô hình AI được nêu rõ trong hợp đồng và cấu hình theo yêu cầu của doanh nghiệp; doanh nghiệp có thể tắt AI.' },
      { q: 'Agent nào có sẵn cho doanh nghiệp của tôi?', a: 'Phạm vi agent và thời điểm bật được xác nhận theo gói và kế hoạch triển khai trong buổi tư vấn.' },
    ],
  },
};
