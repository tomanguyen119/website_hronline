import type { SolutionKey } from '../../i18n/routes';
import type { FeatureItem, SolutionDetail } from '../types';

/**
 * Trang phân hệ: chức năng chi tiết, quy trình, quan hệ giữa các phân hệ và hỏi đáp, đối chiếu với danh mục chức năng
 * của hệ thống HROnline (27/12/2026). Mục cần hợp đồng, khoá, thiết bị hoặc cấu hình phía doanh nghiệp gắn 'setup'.
 * Ghép cuối cùng vào content/vi/solutions.ts (ghi đè các trường trùng tên).
 */
const setup = (text: string): FeatureItem => ({ text, status: 'setup' });

export const solutionDetail: Record<SolutionKey, SolutionDetail> = {
  'core-hr': {
    short: 'Hồ sơ nhân viên và trang 360°, hợp đồng, quyết định nhân sự, điều chỉnh lương hàng loạt, sơ đồ tổ chức, hội nhập và nghỉ việc theo danh sách việc.',
    heroLead: 'Hồ sơ, hợp đồng, quyết định và quá trình công tác nằm ở một nơi; trang 360° cho thấy dòng thời gian, lịch sử và biểu đồ của từng người theo đúng quyền người xem. Quyết định tuyển dụng được duyệt tự lập danh sách việc hội nhập; đơn nghỉ việc được duyệt tự khoá tài khoản sau ngày làm việc cuối.',
    process: [
      { title: 'Quyết định tuyển dụng', text: 'Quyết định tuyển dụng được duyệt tạo danh sách việc hội nhập từ mẫu có sẵn (31 việc). Người phụ trách từng việc được thông báo, hạn tính theo ngày bắt đầu làm.' },
      { title: 'Hợp đồng và thay đổi', text: 'Hợp đồng lập từ mẫu, in, trình duyệt và ký điện tử. Điều chuyển, bổ nhiệm, điều chỉnh lương, khen thưởng, vi phạm đi qua phiếu riêng.' },
      { title: 'Duyệt', text: 'Mỗi phiếu đi qua quy trình duyệt. Điều chỉnh lương hàng loạt đi theo bốn bước: chuẩn bị → rà soát → duyệt → xuất.' },
      { title: 'Hồ sơ cập nhật, việc tự đóng', text: 'Việc hội nhập tự đóng khi bản ghi thật đã có, ví dụ hợp đồng đã duyệt; tiến độ hiện ngay trên quyết định. Khi nghỉ việc: 22 việc theo mẫu và tài khoản tự khoá.' },
    ],
    capabilities: [
      'Hồ sơ nhân viên và trang 360°: dòng thời gian, lịch sử, biểu đồ theo quyền dữ liệu',
      'Hợp đồng: mẫu, in, duyệt, ký điện tử, nhắc sắp hết hạn',
      'Điều chuyển, bổ nhiệm, điều chỉnh lương, khen thưởng, vi phạm / phiếu trừ KPI',
      'Điều chỉnh lương hàng loạt: chuẩn bị → rà soát → duyệt → xuất',
      'Quyết định tuyển dụng, nghỉ việc, đi làm lại',
      'Hội nhập 31 việc, nghỉ việc 22 việc theo mẫu',
      'Tự khoá tài khoản sau ngày làm việc cuối của đơn nghỉ việc đã duyệt',
      'Sơ đồ tổ chức và báo cáo nhân sự',
    ],
    groups: [
      { title: 'Hồ sơ và trang 360°', items: [
        'Danh sách hồ sơ nhân viên, tìm và lọc theo phòng ban, chức danh',
        'Trang 360° của từng người: dòng thời gian, lịch sử thay đổi và biểu đồ',
        'Mỗi người xem chỉ thấy phần dữ liệu mình được phân quyền',
        'Sơ đồ tổ chức theo phòng ban',
        'Báo cáo hồ sơ, biến động nhân sự, xuất Excel',
      ] },
      { title: 'Hợp đồng và quyết định', items: [
        'Hợp đồng lao động theo mẫu của doanh nghiệp, in và trình duyệt',
        'Ký điện tử hợp đồng trên HROnline',
        'Nhắc hợp đồng sắp hết hạn',
        'Quyết định tuyển dụng, điều chuyển, bổ nhiệm, nghỉ việc, đi làm lại',
        'Phiếu điều chỉnh lương; điều chỉnh hàng loạt (ví dụ cuối năm): chuẩn bị → rà soát → duyệt → xuất',
        'Khen thưởng, vi phạm và phiếu trừ KPI',
      ] },
      { title: 'Hội nhập (onboarding)', items: [
        'Quyết định tuyển dụng được duyệt tạo danh sách việc từ mẫu có sẵn: 31 việc nhận việc',
        'Người phụ trách được thông báo; hạn từng việc tính theo ngày bắt đầu làm',
        'Việc tự đóng khi bản ghi thật đã có, ví dụ hợp đồng đã duyệt; tiến độ hiện trên quyết định',
        'Trang chào mừng riêng cho người mới',
        'Bình luận và xin gia hạn trên từng việc',
        'Nối với đào tạo (ghi danh khoá học), tài liệu, đánh giá thử việc, tài sản và bảng tin nội bộ',
      ] },
      { title: 'Nghỉ việc (offboarding)', items: [
        'Đơn nghỉ việc đã duyệt tạo danh sách việc từ mẫu: 22 việc nghỉ việc',
        'Bàn giao công việc và thu hồi tài sản',
        'Phỏng vấn nghỉ việc, chỉ nhân sự xem',
        'Trang chia tay',
        'Tài khoản tự khoá sau ngày làm việc cuối cùng',
      ] },
    ],
    connections: [
      { k: 'recruitment', text: 'Ứng viên trúng tuyển đi tới quyết định tuyển dụng; quyết định được duyệt mở danh sách việc hội nhập.' },
      { k: 'training', text: 'Người mới được ghi danh khoá học ngay từ danh sách việc hội nhập.' },
      { k: 'assets', text: 'Hội nhập cấp tài sản, nghỉ việc thu hồi tài sản; cả hai là việc trong danh sách.' },
      { k: 'payroll', text: 'Hợp đồng, phiếu điều chỉnh lương, khen thưởng và vi phạm là đầu vào của bảng lương.' },
    ],
    agents: ['hr.contract', 'hr.lifecycle'],
    faq: [
      { q: 'Trang 360° có cho mọi người xem hết thông tin không?', a: 'Không. Dòng thời gian, lịch sử và biểu đồ chỉ hiện phần dữ liệu người xem được phân quyền.' },
      { q: 'Danh sách việc hội nhập lập thế nào?', a: 'Khi quyết định tuyển dụng được duyệt, HROnline tạo danh sách việc từ mẫu có sẵn (31 việc nhận việc), thông báo người phụ trách và đặt hạn theo ngày bắt đầu làm. Việc tự đóng khi bản ghi thật đã có.' },
      { q: 'Tài khoản của người nghỉ việc được khoá khi nào?', a: 'Tự động, sau ngày làm việc cuối cùng của đơn nghỉ việc đã duyệt.' },
    ],
  },

  attendance: {
    short: 'Chấm công GPS trên điện thoại có kiểm tra vị trí và chụp ảnh, chấm công hộ, WiFi công ty, bảng công tháng, công nghi vấn, suất ăn, xác nhận công và khoá kỳ.',
    metaDescription: 'Chấm công GPS trên điện thoại có kiểm tra vị trí và chụp ảnh, chấm công hộ, WiFi công ty, máy chấm công, bảng công tháng, công nghi vấn, phép, suất ăn, khoá kỳ.',
    heroLead: 'Nhân viên chấm công trên điện thoại bằng GPS có kiểm tra vị trí, chụp ảnh khi doanh nghiệp yêu cầu, hoặc qua mạng WiFi công ty; quản lý chấm công hộ khi cần. Bảng công tháng gom giờ chấm, ca, đơn đã duyệt, ngày lễ và tăng ca; nhân viên xác nhận, HR khoá kỳ rồi chuyển sang tính lương.',
    process: [
      { title: 'Ghi nhận giờ chấm', text: 'GPS trên điện thoại có kiểm tra vị trí và ảnh tuỳ chọn, WiFi công ty, chấm công hộ, hoặc máy chấm công (tuỳ thiết bị).' },
      { title: 'Tổng hợp bảng công', text: 'Giờ chấm đối chiếu ca (kể cả ca đêm, ca qua nửa đêm), đơn đã duyệt, ngày lễ, phép năm; tăng ca chi tiết theo ngày.' },
      { title: 'Kiểm tra và xác nhận', text: 'HR xem danh sách công nghi vấn; nhân viên xác nhận bảng công của mình.' },
      { title: 'Khoá kỳ và tính lương', text: 'HR khoá kỳ công; bảng công đã khoá là đầu vào của bảng lương.' },
    ],
    capabilities: [
      'Chấm công GPS trên điện thoại: kiểm tra vị trí, ảnh tuỳ chọn',
      'Xác thực sinh trắc học trên điện thoại',
      'Chấm công hộ',
      'Chấm công qua mạng WiFi công ty',
      'Bảng công tháng, tăng ca chi tiết, công nghi vấn',
      'Phép năm, ngày lễ, đăng ký suất ăn',
      'Nhân viên xác nhận công, khoá kỳ',
      setup('Máy chấm công (tuỳ thiết bị)'),
    ],
    groups: [
      { title: 'Cách chấm công', items: [
        'GPS trên điện thoại, kiểm tra vị trí so với điểm làm việc',
        'Chụp ảnh khi chấm công (doanh nghiệp bật hay tắt)',
        'Xác thực sinh trắc học có sẵn trên điện thoại',
        'Chấm công hộ cho người không tự chấm được',
        'Chấm công qua mạng WiFi công ty',
        setup('Máy chấm công: kết nối tuỳ dòng máy'),
      ] },
      { title: 'Bảng công', items: [
        'Bảng công tháng tổng hợp từ giờ chấm, ca, đơn đã duyệt và ngày lễ',
        'Tăng ca chi tiết',
        'Danh sách công nghi vấn để HR kiểm tra',
        'Ca đêm và ca qua nửa đêm',
        'Nhân viên xác nhận bảng công của mình',
        'Khoá kỳ công trước khi tính lương',
      ] },
      { title: 'Phép, ngày lễ và suất ăn', items: ['Phép năm của từng người', 'Lịch ngày lễ', 'Đăng ký suất ăn'] },
    ],
    connections: [
      { k: 'shifts', text: 'Ca và lịch đã xếp là chuẩn để tính đi muộn, về sớm, tăng ca.' },
      { k: 'requests', text: 'Đơn nghỉ, bổ sung công, tăng ca, công tác đã duyệt tự vào bảng công.' },
      { k: 'payroll', text: 'Bảng công đã khoá là đầu vào của bảng lương.' },
      { k: 'mobile', text: 'Nhân viên chấm công, xem và xác nhận công trên ứng dụng di động.' },
    ],
    agents: ['att.timesheet'],
    notes: [
      'HROnline không có công cụ nhận diện khuôn mặt. Ứng dụng dùng xác thực sinh trắc học có sẵn trên điện thoại và có thể yêu cầu chụp ảnh khi chấm công.',
      'Kết nối máy chấm công phụ thuộc dòng máy; đội triển khai kiểm tra thiết bị trước khi báo phạm vi.',
    ],
    faq: [
      { q: 'HROnline có nhận diện khuôn mặt không?', a: 'Không. Ứng dụng dùng xác thực sinh trắc học có sẵn trên điện thoại và có thể yêu cầu chụp ảnh khi chấm công; ảnh được lưu cùng lượt chấm để HR đối chiếu.' },
      { q: 'Công nghi vấn là gì?', a: 'Là các lượt chấm hệ thống đánh dấu để HR xem lại trước khi khoá kỳ.' },
      { q: 'Dùng được máy chấm công đang có không?', a: 'Có thể, tuỳ thiết bị. Cách kết nối phụ thuộc dòng máy; đội triển khai kiểm tra máy của bạn trước khi báo phạm vi.' },
    ],
  },

  shifts: {
    short: 'Thiết lập ca, xếp lịch, nhân viên đăng ký ca và đổi ca có duyệt; ca đêm, ca qua nửa đêm; lịch đã xếp là chuẩn để tính công.',
    heroLead: 'Thiết lập ca làm việc, xếp lịch cho từng nhóm, cho nhân viên đăng ký ca và đổi ca qua đơn có duyệt. Ca đêm và ca qua nửa đêm được hỗ trợ; lịch đã xếp là chuẩn để bảng công tính đi muộn, về sớm và tăng ca.',
    process: [
      { title: 'Thiết lập ca', text: 'Khai báo ca hành chính, ca xoay, ca đêm và ca qua nửa đêm.' },
      { title: 'Xếp lịch và đăng ký', text: 'Quản lý xếp lịch ca; nhân viên đăng ký ca trên điện thoại.' },
      { title: 'Đổi ca có duyệt', text: 'Đăng ký ca và đổi ca đi qua đơn từ và quy trình duyệt.' },
      { title: 'Tính công', text: 'Lịch đã xếp đối chiếu với giờ chấm để tính công, đi muộn, về sớm và tăng ca.' },
    ],
    capabilities: ['Thiết lập ca làm việc', 'Xếp lịch ca', 'Nhân viên đăng ký ca', 'Đổi ca qua đơn có duyệt', 'Ca đêm, ca qua nửa đêm', 'Lịch ca làm chuẩn tính công'],
    groups: [
      { title: 'Ca và lịch', items: ['Thiết lập ca: ca hành chính, ca xoay, ca đêm, ca qua nửa đêm', 'Xếp lịch ca cho nhóm, phòng ban', 'Xem lịch ca trên điện thoại'] },
      { title: 'Đăng ký và đổi ca', items: ['Nhân viên đăng ký ca', 'Đổi ca qua đơn từ có duyệt', 'Đơn đã duyệt cập nhật lịch và bảng công'] },
    ],
    connections: [
      { k: 'attendance', text: 'Lịch ca là chuẩn để bảng công tính đi muộn, về sớm, tăng ca.' },
      { k: 'requests', text: 'Đăng ký ca, đổi ca là loại đơn đi qua quy trình duyệt.' },
      { k: 'mobile', text: 'Nhân viên xem lịch, đăng ký và đổi ca trên điện thoại.' },
    ],
    agents: ['att.roster'],
    faq: [
      { q: 'Có hỗ trợ ca qua nửa đêm không?', a: 'Có. HROnline hỗ trợ ca đêm và ca qua nửa đêm; cách quy công theo ngày được cấu hình theo quy chế của doanh nghiệp khi triển khai.' },
      { q: 'Nhân viên tự đổi ca được không?', a: 'Nhân viên gửi đơn đổi ca; đơn đi qua quy trình duyệt, duyệt xong lịch và bảng công được cập nhật.' },
    ],
  },

  requests: {
    short: 'Nghỉ phép, bổ sung công, tăng ca, công tác, tạm ứng, đăng ký và đổi ca, nghỉ chế độ, khấu trừ, nghỉ việc, xe, làm từ xa, ủy quyền và đơn tự tạo.',
    heroLead: 'Nhân viên gửi đơn trên web hoặc điện thoại; đơn đi theo quy trình duyệt đã cấu hình và thông báo tới đúng người. Người duyệt duyệt trên web, ứng dụng hoặc qua liên kết email có bước xác nhận. Đơn đã duyệt tự vào chấm công và tính lương.',
    process: [
      { title: 'Gửi đơn', text: 'Nhân viên chọn loại đơn trên web hoặc điện thoại.' },
      { title: 'Quy trình duyệt', text: 'Đơn đi theo quy trình duyệt doanh nghiệp đã cấu hình.' },
      { title: 'Thông báo và duyệt', text: 'Người duyệt nhận thông báo, duyệt trên web, ứng dụng hoặc qua liên kết email có bước xác nhận.' },
      { title: 'Vào công và lương', text: 'Đơn đã duyệt tự cập nhật chấm công và tính lương.' },
    ],
    capabilities: [
      'Nghỉ phép, nghỉ chế độ',
      'Bổ sung công, tăng ca, công tác, làm từ xa',
      'Tạm ứng lương, khấu trừ',
      'Đăng ký ca, đổi ca',
      'Nghỉ việc, đăng ký xe, ủy quyền',
      'Đơn tự tạo bằng biểu mẫu kéo thả',
      'Duyệt trên web, ứng dụng hoặc liên kết email có xác nhận',
      'Đơn đã duyệt tự vào chấm công và tính lương',
    ],
    groups: [
      { title: 'Loại đơn', items: ['Nghỉ phép', 'Bổ sung công', 'Tăng ca', 'Công tác', 'Tạm ứng lương', 'Đăng ký ca, đổi ca', 'Nghỉ chế độ', 'Khấu trừ', 'Nghỉ việc', 'Đăng ký xe', 'Làm từ xa', 'Ủy quyền', 'Đơn tự tạo theo biểu mẫu của doanh nghiệp'] },
      { title: 'Duyệt và kết quả', items: ['Quy trình duyệt nhiều cấp theo cấu hình', 'Thông báo cho người duyệt và người gửi', 'Duyệt trên web, ứng dụng di động hoặc liên kết email có bước xác nhận', 'Đơn đã duyệt cập nhật chấm công và tính lương'] },
    ],
    connections: [
      { k: 'attendance', text: 'Đơn nghỉ, bổ sung công, tăng ca, công tác đã duyệt tự vào bảng công.' },
      { k: 'payroll', text: 'Tạm ứng, khấu trừ, tăng ca đã duyệt là đầu vào của bảng lương.' },
      { k: 'workflow', text: 'Mỗi loại đơn dùng quy trình duyệt doanh nghiệp đã thiết kế.' },
      { k: 'nocode', text: 'Loại đơn riêng của doanh nghiệp được dựng bằng biểu mẫu kéo thả.' },
    ],
    agents: ['req.compose', 'req.approval'],
    faq: [
      { q: 'Người duyệt không mở ứng dụng thì duyệt thế nào?', a: 'Có thể duyệt qua liên kết trong email; liên kết có bước xác nhận trước khi ghi nhận quyết định.' },
      { q: 'Doanh nghiệp có loại đơn riêng thì sao?', a: 'HR tự dựng biểu mẫu bằng công cụ kéo thả và gắn quy trình duyệt cho biểu mẫu đó.' },
      { q: 'Đơn đã duyệt có phải nhập lại vào bảng công không?', a: 'Không. Đơn đã duyệt tự cập nhật chấm công và tính lương.' },
    ],
  },

  payroll: {
    short: 'Bảng lương và công thức tự cấu hình, khoản cộng – trừ, phụ cấp, lương sản phẩm, cảnh báo lương bất thường, duyệt, ký và phiếu lương trên điện thoại có xác nhận.',
    heroLead: 'Doanh nghiệp tự cấu hình bảng lương và công thức: khoản cộng, khoản trừ, phụ cấp, lương sản phẩm. HROnline lấy công đã khoá, cảnh báo dòng lương bất thường, đưa bảng lương qua duyệt và ký, rồi gửi phiếu lương tới điện thoại để nhân viên xác nhận.',
    process: [
      { title: 'Đầu vào', text: 'Bảng công đã khoá, hợp đồng, phiếu điều chỉnh lương, tạm ứng, khoản cộng – trừ, sản lượng.' },
      { title: 'Tính theo công thức', text: 'Bảng lương và công thức do doanh nghiệp cấu hình; cảnh báo các dòng lương bất thường.' },
      { title: 'Duyệt và ký', text: 'Bảng lương đi qua quy trình duyệt và ký.' },
      { title: 'Phiếu lương', text: 'Phiếu lương gửi tới điện thoại; nhân viên xem và xác nhận.' },
    ],
    capabilities: ['Bảng lương và công thức tự cấu hình', 'Khoản cộng, khoản trừ, phụ cấp', 'Lương sản phẩm', 'Cảnh báo lương bất thường', 'Duyệt và ký bảng lương', 'Phiếu lương trên điện thoại có xác nhận'],
    groups: [
      { title: 'Cấu hình', items: ['Bảng lương theo cấu trúc của doanh nghiệp', 'Công thức tự cấu hình', 'Khoản cộng, khoản trừ', 'Phụ cấp', 'Lương sản phẩm'] },
      { title: 'Kiểm soát', items: ['Cảnh báo dòng lương bất thường', 'Duyệt bảng lương', 'Ký bảng lương'] },
      { title: 'Nhân viên', items: ['Phiếu lương trên điện thoại', 'Nhân viên xác nhận phiếu lương'] },
    ],
    connections: [
      { k: 'attendance', text: 'Bảng công đã khoá là đầu vào của kỳ lương.' },
      { k: 'core-hr', text: 'Hợp đồng và điều chỉnh lương (kể cả điều chỉnh hàng loạt) quyết định mức lương đang áp dụng.' },
      { k: 'insurance-tax', text: 'Bảng lương là căn cứ khấu trừ bảo hiểm và thuế TNCN.' },
      { k: 'mobile', text: 'Phiếu lương gửi tới ứng dụng để nhân viên xem và xác nhận.' },
    ],
    agents: ['pay.payroll', 'pay.payslip'],
    faq: [
      { q: 'Bảng lương có theo được quy chế riêng của công ty không?', a: 'Có. Bảng lương và công thức do doanh nghiệp cấu hình: lương thời gian, lương sản phẩm, phụ cấp, khoản cộng – trừ.' },
      { q: 'HROnline cảnh báo lương bất thường thế nào?', a: 'Hệ thống đánh dấu các dòng lương bất thường để người làm lương xem trước khi duyệt.' },
      { q: 'Nhân viên xem phiếu lương ở đâu?', a: 'Trên ứng dụng di động; nhân viên xem và xác nhận phiếu lương của mình.' },
    ],
  },

  'insurance-tax': {
    short: 'BHXH: người tham gia, báo tăng / giảm, chế độ, lịch sử, báo cáo. Thuế TNCN: hồ sơ, người phụ thuộc, khai, quyết toán, nộp, “Thuế của tôi”. Xuất file để nộp.',
    heroLead: 'Mỗi thay đổi về hợp đồng, mức lương hay nghỉ việc trở thành danh sách báo tăng, báo giảm. Thuế TNCN có hồ sơ, người phụ thuộc, khai, quyết toán và trang “Thuế của tôi” cho nhân viên. HROnline xuất file để doanh nghiệp nộp qua kênh mình đang dùng.',
    process: [
      { title: 'Biến động', text: 'Hợp đồng mới, thay đổi lương, nghỉ việc, chế độ được ghi nhận từ hồ sơ.' },
      { title: 'Lập danh sách', text: 'Danh sách báo tăng, báo giảm BHXH; tờ khai và quyết toán thuế TNCN từ bảng lương.' },
      { title: 'Duyệt', text: 'Người phụ trách kiểm tra và duyệt danh sách.' },
      { title: 'Xuất file nộp', text: 'Xuất file để nộp qua kênh của doanh nghiệp; báo cáo và lịch sử được lưu.' },
    ],
    capabilities: ['Người tham gia BHXH, báo tăng / giảm', 'Chế độ bảo hiểm, lịch sử, báo cáo', 'Hồ sơ thuế, người phụ thuộc', 'Khai, quyết toán, theo dõi nộp thuế TNCN', 'Trang “Thuế của tôi” cho nhân viên', 'Khoản chịu thuế / miễn thuế tự cấu hình', 'Xuất file nộp'],
    groups: [
      { title: 'Bảo hiểm xã hội', items: ['Danh sách người tham gia', 'Báo tăng, báo giảm', 'Chế độ bảo hiểm', 'Lịch sử tham gia', 'Báo cáo', 'Xuất file nộp'] },
      { title: 'Thuế TNCN', items: ['Tổng quan thuế', 'Hồ sơ thuế của nhân viên', 'Người phụ thuộc', 'Khai thuế', 'Quyết toán', 'Theo dõi nộp thuế', 'Báo cáo', 'Trang “Thuế của tôi” cho nhân viên', 'Khoản chịu thuế, miễn thuế tự cấu hình', 'Xuất file nộp'] },
    ],
    connections: [
      { k: 'core-hr', text: 'Hợp đồng, thay đổi lương và nghỉ việc là căn cứ báo tăng, báo giảm.' },
      { k: 'payroll', text: 'Bảo hiểm và thuế TNCN được khấu trừ trên bảng lương.' },
      { k: 'requests', text: 'Đơn nghỉ chế độ đã duyệt là căn cứ theo dõi chế độ bảo hiểm.' },
    ],
    agents: ['ins.taxins'],
    notes: ['HROnline không nộp hồ sơ trực tiếp tới cơ quan bảo hiểm hay thuế; hệ thống xuất file để doanh nghiệp nộp qua kênh mình đang dùng.'],
    faq: [
      { q: 'HROnline có nộp hồ sơ BHXH, thuế thay doanh nghiệp không?', a: 'Không. HROnline lập danh sách, tờ khai và xuất file; doanh nghiệp nộp qua kênh mình đang dùng.' },
      { q: 'Nhân viên xem được thuế của mình không?', a: 'Có, ở trang “Thuế của tôi”.' },
      { q: 'Khoản nào chịu thuế do ai quyết định?', a: 'Doanh nghiệp cấu hình khoản chịu thuế và miễn thuế theo quy chế của mình.' },
    ],
  },

  recruitment: {
    short: 'Kế hoạch định biên, yêu cầu tuyển dụng có tiến độ, chiến dịch, bảng ứng viên, nhập CV, phỏng vấn, đánh giá, chi phí, trang tuyển dụng và email hẹn giờ gửi.',
    heroLead: 'Từ kế hoạch định biên, bộ phận gửi yêu cầu tuyển dụng; yêu cầu được duyệt, ứng viên vào danh sách và bảng theo vòng, rồi phỏng vấn, đánh giá, quyết định tuyển dụng và hội nhập. Doanh nghiệp có trang tuyển dụng công khai và gửi email ứng viên theo mẫu, có hẹn giờ.',
    process: [
      { title: 'Kế hoạch và yêu cầu', text: 'Kế hoạch định biên; yêu cầu tuyển dụng có tiến độ đã tuyển / cần tuyển và lọc yêu cầu quá hạn; yêu cầu đi qua duyệt.' },
      { title: 'Ứng viên', text: 'Chiến dịch, trang tuyển dụng công khai, nhập CV và Excel; danh sách và bảng ứng viên theo vòng.' },
      { title: 'Phỏng vấn và đánh giá', text: 'Lịch phỏng vấn, phiếu đánh giá, email ứng viên theo mẫu có hẹn giờ gửi.' },
      { title: 'Quyết định và hội nhập', text: 'Quyết định tuyển dụng mở danh sách việc hội nhập; chi phí và báo cáo tuyển dụng.' },
    ],
    capabilities: [
      'Kế hoạch định biên',
      'Yêu cầu tuyển dụng: tiến độ đã tuyển / cần tuyển, lọc quá hạn',
      'Chiến dịch tuyển dụng',
      'Danh sách và bảng ứng viên theo vòng, nhập CV và Excel',
      'Phỏng vấn, đánh giá, chi phí, báo cáo',
      'Trang tuyển dụng công khai',
      'Email ứng viên theo mẫu, hẹn giờ gửi',
      setup('Đăng tin lên trang tuyển dụng (cần tài khoản với trang đó)'),
    ],
    groups: [
      { title: 'Kế hoạch và yêu cầu', items: ['Kế hoạch định biên', 'Yêu cầu tuyển dụng có duyệt', 'Tiến độ đã tuyển / cần tuyển trên từng yêu cầu', 'Lọc yêu cầu quá hạn', 'Chiến dịch tuyển dụng'] },
      { title: 'Nguồn ứng viên', items: ['Trang tuyển dụng công khai của doanh nghiệp', 'Nhập CV và nhập Excel', setup('Đăng tin lên trang tuyển dụng bên ngoài (cần tài khoản với trang đó)')] },
      { title: 'Sàng lọc và phỏng vấn', items: ['Danh sách ứng viên và bảng theo vòng', 'Lịch phỏng vấn', 'Phiếu đánh giá ứng viên', 'Email ứng viên theo mẫu, hẹn giờ gửi'] },
      { title: 'Kết quả', items: ['Quyết định tuyển dụng', 'Chuyển sang hội nhập', 'Chi phí tuyển dụng', 'Báo cáo tuyển dụng'] },
    ],
    connections: [
      { k: 'core-hr', text: 'Quyết định tuyển dụng được duyệt mở danh sách việc hội nhập cho người mới.' },
      { k: 'workflow', text: 'Yêu cầu tuyển dụng đi qua quy trình duyệt.' },
      { k: 'training', text: 'Người mới được ghi danh khoá học từ danh sách việc hội nhập.' },
    ],
    agents: ['rec.recruitment'],
    faq: [
      { q: 'Có trang tuyển dụng riêng cho doanh nghiệp không?', a: 'Có. Doanh nghiệp có trang tuyển dụng công khai; ứng viên nộp hồ sơ vào thẳng HROnline.' },
      { q: 'Có đăng tin lên các trang tuyển dụng bên ngoài không?', a: 'Có, khi doanh nghiệp có tài khoản với trang tuyển dụng đó; phần này cần cấu hình.' },
      { q: 'Email cho ứng viên có hẹn giờ được không?', a: 'Có. Email dùng mẫu của doanh nghiệp và có thể hẹn giờ gửi.' },
    ],
  },

  training: {
    short: 'Khoá học online và tập trung, thư viện nội dung, ngân hàng câu hỏi và kỳ thi, trang học viên, kết quả, chứng chỉ, báo cáo; ghi danh người mới từ hội nhập.',
    heroLead: 'Xây khoá học từ thư viện nội dung, tổ chức lớp online hoặc tập trung, kiểm tra bằng ngân hàng câu hỏi và kỳ thi. Học viên có trang riêng; kết quả, chứng chỉ và báo cáo nằm cùng một nơi. Người mới được ghi danh ngay từ danh sách việc hội nhập.',
    pains: [
      { title: 'Đào tạo xong không biết ai đã học', text: 'Danh sách điểm danh trên giấy, bài kiểm tra chấm tay. Khi cần chứng minh ai đã đạt, không có số liệu.' },
      { title: 'Câu hỏi kiểm tra rải rác', text: 'Mỗi người giữ một bộ đề riêng trong máy; mỗi lớp lại soạn lại từ đầu.' },
      { title: 'Người mới học lại từ đầu bằng truyền miệng', text: 'Mỗi đợt tuyển, quản lý phải hướng dẫn lại những nội dung giống nhau vì không có khoá hội nhập chuẩn.' },
    ],
    process: [
      { title: 'Nội dung', text: 'Thư viện nội dung và ngân hàng câu hỏi.' },
      { title: 'Khoá học và lớp', text: 'Khoá học online và lớp tập trung; ghi danh học viên, kể cả người mới từ hội nhập.' },
      { title: 'Kiểm tra', text: 'Kỳ thi từ ngân hàng câu hỏi; học viên làm bài trên trang học viên.' },
      { title: 'Kết quả', text: 'Kết quả, chứng chỉ và báo cáo đào tạo.' },
    ],
    capabilities: ['Khoá học online và tập trung', 'Thư viện nội dung', 'Ngân hàng câu hỏi và kỳ thi', 'Trang học viên', 'Kết quả và chứng chỉ', 'Báo cáo đào tạo', 'Ghi danh người mới từ hội nhập'],
    groups: [
      { title: 'Khoá học', items: ['Khoá học', 'Thư viện nội dung', 'Lớp online và lớp tập trung'] },
      { title: 'Kiểm tra', items: ['Ngân hàng câu hỏi', 'Kỳ thi', 'Kết quả'] },
      { title: 'Học viên và báo cáo', items: ['Trang học viên', 'Chứng chỉ', 'Báo cáo đào tạo', 'Ghi danh người mới từ danh sách việc hội nhập'] },
    ],
    connections: [
      { k: 'core-hr', text: 'Người mới được ghi danh khoá học từ danh sách việc hội nhập.' },
      { k: 'performance', text: 'Khoá đã học là một phần hồ sơ nhân tài và kế nhiệm.' },
      { k: 'mobile', text: 'Học viên học và làm bài trên điện thoại.' },
    ],
    agents: ['el.training'],
    faq: [
      { q: 'Có tổ chức lớp tập trung được không?', a: 'Có. HROnline quản lý cả khoá học online và lớp tập trung.' },
      { q: 'Người mới có được ghi danh khoá học không?', a: 'Có. Người mới được ghi danh khoá học ngay từ danh sách việc hội nhập.' },
    ],
  },

  performance: {
    name: 'KPI, OKR & nhân tài',
    metaTitle: 'Phần mềm KPI, OKR, đánh giá định kỳ và nhân tài | HROnline',
    short: 'Kế hoạch và phiếu KPI, đánh giá định kỳ nhiều người chấm, OKR có tiến độ; hồ sơ nhân tài, ma trận 9 ô, kế hoạch kế nhiệm theo vị trí, kế hoạch phát triển cho nhóm nhân tài.',
    metaDescription: 'Kế hoạch KPI, phiếu KPI; đánh giá định kỳ nhiều người chấm; OKR có tiến độ; hồ sơ nhân tài, ma trận 9 ô, kế hoạch kế nhiệm theo vị trí, kế hoạch phát triển.',
    heroLead: 'KPI có kế hoạch, phiếu, tiêu chí, mẫu và kết quả; đánh giá định kỳ có nhiều người chấm; OKR theo chu kỳ với mục tiêu và tiến độ. Phần nhân tài giữ hồ sơ nhân tài, ma trận 9 ô (9-box), đề cử có duyệt, kế hoạch kế nhiệm theo vị trí, phỏng vấn nội bộ và ghi chú mật có quyền riêng. Với người trong nhóm nhân tài, nhân sự xem khoảng cách năng lực so với yêu cầu vị trí, lập kế hoạch phát triển và ghi danh khoá học.',
    process: [
      { title: 'Đặt mục tiêu', text: 'Kế hoạch KPI theo mẫu và tiêu chí; OKR theo chu kỳ với mục tiêu.' },
      { title: 'Theo dõi', text: 'Phiếu KPI và tiến độ OKR được cập nhật trong kỳ.' },
      { title: 'Đánh giá', text: 'Đánh giá định kỳ với nhiều người chấm.' },
      { title: 'Kết quả và nhân tài', text: 'Kết quả KPI; xếp nhân tài trên ma trận 9 ô, đề cử có duyệt, kế hoạch kế nhiệm theo vị trí và kế hoạch phát triển cho nhóm nhân tài.' },
    ],
    capabilities: ['Kế hoạch KPI, phiếu KPI, tiêu chí, mẫu, kết quả', 'Đánh giá định kỳ nhiều người chấm', 'OKR: chu kỳ, mục tiêu, tiến độ', 'Hồ sơ nhân tài và xác định nhân tài', 'Ma trận 9 ô (9-box)', 'Đề cử có duyệt, kế hoạch kế nhiệm theo vị trí', 'Khoảng cách năng lực, kế hoạch phát triển và ghi danh khoá học cho nhân sự trong nhóm nhân tài', 'Nhóm nhân tài, phỏng vấn nội bộ', 'Ghi chú mật có quyền xem riêng'],
    groups: [
      { title: 'KPI', items: ['Kế hoạch KPI', 'Phiếu KPI', 'Tiêu chí và mẫu', 'Kết quả KPI'] },
      { title: 'Đánh giá và OKR', items: ['Đánh giá định kỳ với nhiều người chấm', 'Chu kỳ OKR', 'Mục tiêu và tiến độ'] },
      { title: 'Nhân tài nội bộ', items: ['Hồ sơ nhân tài', 'Xác định nhân tài', 'Ma trận 9 ô (9-box)', 'Đề cử có duyệt', 'Kế hoạch kế nhiệm theo vị trí', 'Nhóm nhân tài', 'Khoảng cách năng lực, kế hoạch phát triển và ghi danh khoá học cho nhân sự trong nhóm nhân tài', 'Phỏng vấn nội bộ', 'Ghi chú mật có quyền xem riêng'] },
    ],
    connections: [
      { k: 'core-hr', text: 'Phiếu vi phạm / trừ KPI và kết quả đánh giá nằm trong hồ sơ nhân viên.' },
      { k: 'training', text: 'Khoá đã học là một phần hồ sơ nhân tài; khoá trong kế hoạch phát triển được ghi danh từ phân hệ Đào tạo.' },
      { k: 'tasks', text: 'Công việc đã làm là dữ liệu cho buổi đánh giá.' },
    ],
    agents: ['kpi.scorecard', 'tal.succession'],
    shots: ['kpiScorecard', 'kpiOverview', 'okrMap', 'competency360'],
    faq: [
      { q: 'Một nhân viên có được nhiều người chấm không?', a: 'Có. Đánh giá định kỳ hỗ trợ nhiều người chấm.' },
      { q: 'Ghi chú về nhân tài có ai cũng xem được không?', a: 'Không. Ghi chú mật có quyền xem riêng, tách khỏi quyền xem hồ sơ nhân tài.' },
      { q: 'Kế hoạch phát triển có áp dụng cho mọi nhân viên không?', a: 'Không. Kế hoạch phát triển dành cho người trong nhóm nhân tài: nhân sự xem khoảng cách năng lực so với yêu cầu vị trí, nhập các mục kế hoạch và ghi danh khoá học.' },
      { q: 'HROnline có dùng một khung đánh giá cố định không?', a: 'Không. Doanh nghiệp tự đặt tiêu chí, mẫu KPI và chu kỳ OKR.' },
    ],
  },

  rewards: {
    shots: [],
    name: 'Khen thưởng & vi phạm',
    metaTitle: 'Quản lý khen thưởng, vi phạm, phiếu trừ KPI | HROnline',
    short: 'Phiếu khen thưởng, phiếu vi phạm và phiếu trừ KPI có duyệt, lưu vào hồ sơ 360° và chuyển sang khoản cộng – trừ của bảng lương.',
    metaDescription: 'Ghi nhận khen thưởng, vi phạm và phiếu trừ KPI có duyệt trên HROnline; lưu vào hồ sơ 360°, chuyển sang khoản cộng – trừ của bảng lương và đăng ghi nhận lên bảng tin.',
    heroTitle: 'Khen thưởng và vi phạm có phiếu, có duyệt, có dấu vết',
    heroLead: 'Khen thưởng, vi phạm và phiếu trừ KPI được lập thành phiếu, đi qua duyệt và lưu vào dòng thời gian của nhân viên. Khoản tiền đã duyệt chuyển sang khoản cộng – trừ của bảng lương; lời ghi nhận có thể đăng lên bảng tin nội bộ.',
    pains: [
      { title: 'Khen thưởng dồn vào cuối năm', text: 'Việc tốt trong tháng 3 đến tháng 12 mới được nhắc, khi người làm đã quên – hoặc đã nghỉ việc.' },
      { title: 'Vi phạm ghi trong sổ tay', text: 'Biên bản nằm ở từng phòng; khi cần xét thi đua hay xử lý, không ai có đủ lịch sử.' },
      { title: 'Danh sách thưởng phạt nhập tay vào lương', text: 'Quyết định ở một nơi, bảng lương ở nơi khác; kế toán nhập lại và dễ sót người.' },
    ],
    process: [
      { title: 'Lập phiếu', text: 'Phiếu khen thưởng, vi phạm hoặc trừ KPI cho một người.' },
      { title: 'Duyệt', text: 'Phiếu đi qua quy trình duyệt.' },
      { title: 'Ghi vào hồ sơ', text: 'Phiếu đã duyệt hiện trên dòng thời gian của hồ sơ 360°.' },
      { title: 'Lương và bảng tin', text: 'Khoản tiền đã duyệt chuyển sang khoản cộng – trừ của bảng lương; lời ghi nhận có thể đăng lên bảng tin.' },
    ],
    capabilities: ['Phiếu khen thưởng', 'Phiếu vi phạm', 'Phiếu trừ KPI', 'Duyệt theo quy trình', 'Lưu vào hồ sơ 360°', 'Chuyển sang khoản cộng – trừ của bảng lương'],
    groups: [
      { title: 'Phiếu', items: ['Khen thưởng', 'Vi phạm', 'Phiếu trừ KPI', 'Duyệt theo quy trình'] },
      { title: 'Kết quả', items: ['Dòng thời gian của hồ sơ 360°', 'Khoản cộng – trừ trên bảng lương', 'Bài ghi nhận trên bảng tin nội bộ'] },
    ],
    connections: [
      { k: 'core-hr', text: 'Phiếu đã duyệt nằm trong hồ sơ và trang 360° của nhân viên.' },
      { k: 'payroll', text: 'Khoản thưởng, phạt đã duyệt là khoản cộng – trừ của bảng lương.' },
      { k: 'comms', text: 'Lời ghi nhận được đăng lên bảng tin nội bộ.' },
    ],
    agents: ['com.news'],
    faq: [
      { q: 'Thưởng có tự vào bảng lương không?', a: 'Khoản tiền trên phiếu đã duyệt được chuyển sang khoản cộng – trừ của bảng lương, không cần nhập lại.' },
      { q: 'Phiếu trừ KPI là gì?', a: 'Là phiếu ghi nhận việc trừ điểm KPI khi vi phạm, đi qua duyệt và lưu trong hồ sơ.' },
    ],
  },

  workflow: {
    short: 'Thiết kế quy trình duyệt nhiều cấp có điều kiện, gắn quy trình cho từng biểu mẫu, duyệt trên web, ứng dụng hoặc liên kết email có xác nhận.',
    heroLead: 'Một công cụ thiết kế quy trình duyệt nhiều cấp có điều kiện, dùng cho đơn từ, quyết định, yêu cầu tuyển dụng, bảng lương và biểu mẫu tự tạo. Người duyệt nhận thông báo và duyệt trên web, ứng dụng hoặc qua liên kết email có bước xác nhận.',
    process: [
      { title: 'Thiết kế', text: 'Kéo thả các cấp duyệt và điều kiện rẽ nhánh.' },
      { title: 'Gắn vào biểu mẫu', text: 'Mỗi biểu mẫu, loại đơn có quy trình riêng.' },
      { title: 'Duyệt', text: 'Người duyệt nhận thông báo; duyệt trên web, ứng dụng hoặc liên kết email có xác nhận. Đơn ủy quyền chuyển quyền duyệt khi vắng.' },
      { title: 'Kết quả', text: 'Phiếu đã duyệt cập nhật dữ liệu của phân hệ; lịch sử duyệt được lưu.' },
    ],
    capabilities: ['Thiết kế duyệt nhiều cấp có điều kiện', 'Quy trình riêng cho từng biểu mẫu', 'Duyệt trên web, ứng dụng, liên kết email có xác nhận', 'Đơn ủy quyền', 'Quy tắc tự động và cảnh báo', 'Lịch sử duyệt'],
    groups: [
      { title: 'Thiết kế quy trình', items: ['Duyệt nhiều cấp', 'Điều kiện rẽ nhánh', 'Quy trình riêng cho từng biểu mẫu, loại đơn'] },
      { title: 'Vận hành', items: ['Thông báo cho người duyệt', 'Duyệt trên web, ứng dụng di động hoặc liên kết email có bước xác nhận', 'Đơn ủy quyền', 'Quy tắc tự động và cảnh báo', 'Lịch sử duyệt'] },
    ],
    connections: [
      { k: 'requests', text: 'Mọi loại đơn đi qua quy trình duyệt đã thiết kế.' },
      { k: 'nocode', text: 'Biểu mẫu tự tạo được gắn quy trình duyệt riêng.' },
      { k: 'payroll', text: 'Bảng lương đi qua duyệt và ký.' },
    ],
    agents: ['req.approval', 'sys.setup'],
    faq: [
      { q: 'Quy trình có rẽ nhánh theo điều kiện được không?', a: 'Có. Công cụ thiết kế hỗ trợ nhiều cấp duyệt và điều kiện.' },
      { q: 'Người duyệt đi vắng thì sao?', a: 'Người duyệt gửi đơn ủy quyền để chuyển quyền duyệt trong thời gian vắng.' },
    ],
  },

  documents: {
    metaDescription: 'Quản lý văn bản đến, đi, nội bộ và sổ văn bản; kho tài liệu nhân sự có thư mục, phân quyền, phiên bản, thùng rác và kiểm tra tệp nguy hiểm trên HROnline.',
    short: 'Văn bản đến, đi, nội bộ và sổ văn bản; kho tài liệu có thư mục, phân quyền, phiên bản, thùng rác và kiểm tra tệp nguy hiểm.',
    heroLead: 'Văn bản đến, văn bản đi và văn bản nội bộ được vào sổ. Kho tài liệu chia thư mục có phân quyền; mỗi lần sửa là một phiên bản, tài liệu xoá nằm trong thùng rác, tệp tải lên được kiểm tra trước khi lưu.',
    pains: [
      { title: 'Ba bản quy chế, không biết bản nào đúng', text: 'Quy chế lương, nội quy lao động được gửi qua email nhiều lần; nhân viên mở bản cũ và áp sai.' },
      { title: 'Tài liệu nhạy cảm ai cũng mở được', text: 'Ổ đĩa chung không phân quyền rõ; hợp đồng, quyết định kỷ luật nằm cạnh tài liệu phổ biến.' },
      { title: 'Xoá nhầm là mất', text: 'Một lần xoá nhầm thư mục dùng chung là mất tài liệu, không có bản cũ để lấy lại.' },
    ],
    process: [
      { title: 'Tiếp nhận', text: 'Văn bản đến, đi, nội bộ được vào sổ; tài liệu tải vào thư mục.' },
      { title: 'Kiểm tra tệp', text: 'Tệp tải lên được kiểm tra tệp nguy hiểm.' },
      { title: 'Phân quyền', text: 'Thư mục và tài liệu có phân quyền xem, sửa.' },
      { title: 'Phiên bản và khôi phục', text: 'Mỗi lần sửa là một phiên bản; tài liệu xoá vào thùng rác và khôi phục được.' },
    ],
    capabilities: ['Văn bản đến, đi, nội bộ', 'Sổ văn bản', 'Kho tài liệu theo thư mục', 'Phân quyền thư mục và tài liệu', 'Phiên bản tài liệu', 'Thùng rác', 'Kiểm tra tệp nguy hiểm'],
    groups: [
      { title: 'Văn bản', items: ['Văn bản đến', 'Văn bản đi', 'Văn bản nội bộ', 'Sổ văn bản'] },
      { title: 'Kho tài liệu', items: ['Thư mục', 'Phân quyền', 'Phiên bản', 'Thùng rác', 'Kiểm tra tệp nguy hiểm khi tải lên'] },
    ],
    connections: [
      { k: 'core-hr', text: 'Tài liệu cho người mới là một việc trong danh sách hội nhập.' },
      { k: 'ai', text: 'Tài liệu trong kho tri thức là nguồn trả lời của Trợ lý hỏi đáp nội bộ.' },
      { k: 'esign', text: 'Tài liệu cần ký được trình ký điện tử.' },
    ],
    agents: ['dms.knowledge'],
    faq: [
      { q: 'Xoá nhầm tài liệu có lấy lại được không?', a: 'Có. Tài liệu xoá nằm trong thùng rác và khôi phục được.' },
      { q: 'Có xem lại bản cũ của tài liệu không?', a: 'Có. Mỗi lần sửa là một phiên bản.' },
      { q: 'Tệp tải lên có được kiểm tra không?', a: 'Có. Tệp tải lên được kiểm tra tệp nguy hiểm trước khi lưu.' },
    ],
  },

  esign: {
    name: 'Ký điện tử – HROnline Sign',
    metaTitle: 'Phần mềm ký điện tử hợp đồng, trình ký trực tuyến | HROnline',
    short: 'Trình ký hợp đồng, quyết định trực tuyến: mẫu, thứ tự người ký, chữ ký hình ảnh, báo cáo; ký bằng chứng thư số qua nhà cung cấp như Viettel MySign cần hợp đồng.',
    metaDescription: 'Ký điện tử trên HROnline: yêu cầu ký, mẫu, thứ tự người ký, chữ ký hình ảnh, báo cáo. Ký bằng chứng thư số qua nhà cung cấp như Viettel MySign cần hợp đồng.',
    heroLead: 'Hợp đồng sinh ra từ hồ sơ được gửi tới đúng người ký theo thứ tự. Người ký dùng chữ ký hình ảnh trên HROnline; doanh nghiệp có hợp đồng với nhà cung cấp chứng thư số như Viettel MySign thì ký bằng chứng thư số. Báo cáo cho biết phiếu nào đang chờ ai.',
    process: [
      { title: 'Tạo yêu cầu ký', text: 'Từ mẫu hoặc tài liệu đã có.' },
      { title: 'Thứ tự người ký', text: 'Khai báo người ký và thứ tự ký.' },
      { title: 'Ký', text: 'Chữ ký hình ảnh, hoặc chứng thư số qua nhà cung cấp khi doanh nghiệp có hợp đồng.' },
      { title: 'Báo cáo', text: 'Báo cáo trạng thái các yêu cầu ký.' },
    ],
    capabilities: ['Yêu cầu ký', 'Mẫu ký', 'Thứ tự người ký', 'Chữ ký hình ảnh', 'Báo cáo ký', setup('Ký bằng chứng thư số qua nhà cung cấp như Viettel MySign (cần hợp đồng)')],
    groups: [
      { title: 'Trình ký', items: ['Yêu cầu ký', 'Mẫu ký', 'Thứ tự người ký', 'Chữ ký hình ảnh', 'Báo cáo'] },
      { title: 'Chứng thư số', items: [setup('Ký bằng chứng thư số qua nhà cung cấp như Viettel MySign (cần hợp đồng với nhà cung cấp)')] },
    ],
    connections: [
      { k: 'core-hr', text: 'Hợp đồng lao động lập từ hồ sơ được trình ký điện tử.' },
      { k: 'documents', text: 'Tài liệu trong kho được gửi đi ký.' },
      { k: 'workflow', text: 'Ký là bước sau duyệt trong quy trình.' },
    ],
    notes: ['Ký bằng chứng thư số cần hợp đồng giữa doanh nghiệp và nhà cung cấp chứng thư số (ví dụ Viettel MySign).'],
    faq: [
      { q: 'Ký điện tử trên HROnline có cần chứng thư số không?', a: 'Không bắt buộc. HROnline có chữ ký hình ảnh. Ký bằng chứng thư số dùng được khi doanh nghiệp có hợp đồng với nhà cung cấp như Viettel MySign.' },
      { q: 'Có ký theo thứ tự được không?', a: 'Có. Doanh nghiệp khai báo người ký và thứ tự ký cho từng yêu cầu.' },
    ],
  },

  assets: {
    short: 'Danh sách tài sản, cấp phát, thu hồi, tồn kho và báo cáo; cấp phát khi hội nhập, thu hồi khi nghỉ việc.',
    heroLead: 'Mỗi máy tính, điện thoại, đồng phục hay thẻ ra vào được ghi nhận khi cấp cho ai và khi nào. Cấp phát là một việc trong danh sách hội nhập; khi nghỉ việc, thu hồi tài sản là một việc trong danh sách nghỉ việc.',
    pains: [
      { title: 'Người nghỉ, tài sản không về', text: 'Laptop, sim, đồng phục không được thu hồi vì không ai có danh sách đầy đủ đã cấp cho người đó.' },
      { title: 'Cấp phát không có dấu vết', text: 'Cấp thiết bị bằng lời nói; khi hỏng hay mất, không xác định được ai đang giữ.' },
      { title: 'Không biết trong kho còn gì', text: 'Người mới sắp nhận việc mà không ai biết còn máy để cấp hay không.' },
    ],
    process: [
      { title: 'Danh sách tài sản', text: 'Khai báo tài sản và tồn kho.' },
      { title: 'Cấp phát', text: 'Cấp cho nhân viên, kể cả từ danh sách việc hội nhập.' },
      { title: 'Thu hồi', text: 'Thu hồi khi điều chuyển hoặc nghỉ việc.' },
      { title: 'Báo cáo', text: 'Báo cáo tài sản đang cấp và tồn kho.' },
    ],
    capabilities: ['Danh sách tài sản', 'Cấp phát', 'Thu hồi', 'Tồn kho', 'Báo cáo', 'Nối với hội nhập và nghỉ việc'],
    groups: [{ title: 'Tài sản', items: ['Danh sách tài sản', 'Cấp phát cho nhân viên', 'Thu hồi', 'Tồn kho', 'Báo cáo', 'Cấp phát khi hội nhập, thu hồi khi nghỉ việc'] }],
    connections: [
      { k: 'core-hr', text: 'Cấp phát là việc trong danh sách hội nhập; thu hồi là việc trong danh sách nghỉ việc.' },
      { k: 'analytics', text: 'Báo cáo tài sản đang cấp và tồn kho.' },
    ],
    faq: [{ q: 'Khi nhân viên nghỉ việc, ai biết cần thu hồi gì?', a: 'Thu hồi tài sản là một việc trong danh sách nghỉ việc, liệt kê đúng tài sản đang cấp cho người đó.' }],
  },

  tasks: {
    short: 'Giao việc có người thực hiện, người quản lý, người theo dõi, việc con, checklist, bình luận, xin gia hạn, nhắc việc; danh sách, Kanban, lịch, Gantt có phụ thuộc và mốc.',
    heroLead: 'Mỗi việc có người thực hiện, người quản lý, người theo dõi, việc con và checklist; trao đổi bằng bình luận, xin gia hạn ngay trên việc. Xem theo danh sách, Kanban, lịch hoặc Gantt có việc phụ thuộc và mốc; hệ thống cảnh báo khi ngày của các việc liên kết bị chồng và cho phép hoàn tác. Báo cáo công việc theo nhân viên cho thấy số việc và khối lượng việc của từng người.',
    process: [
      { title: 'Giao việc', text: 'Người thực hiện, người quản lý, người theo dõi, hạn hoàn thành.' },
      { title: 'Chia nhỏ', text: 'Việc con và checklist.' },
      { title: 'Theo dõi', text: 'Bình luận, xin gia hạn, nhắc việc; Gantt cảnh báo khi ngày của các việc liên kết bị chồng.' },
      { title: 'Xem tiến độ', text: 'Danh sách, Kanban, lịch, Gantt có phụ thuộc và mốc; báo cáo công việc theo nhân viên.' },
    ],
    capabilities: ['Người thực hiện, người quản lý, người theo dõi', 'Việc con và checklist', 'Bình luận, xin gia hạn, nhắc việc', 'Danh sách, Kanban, lịch', 'Gantt có phụ thuộc và mốc', 'Cảnh báo khi ngày việc liên kết bị chồng, hoàn tác', 'Báo cáo công việc theo nhân viên'],
    groups: [
      { title: 'Công việc', items: ['Người thực hiện, người quản lý, người theo dõi', 'Việc con', 'Checklist', 'Bình luận', 'Xin gia hạn', 'Nhắc việc'] },
      { title: 'Cách xem', items: ['Danh sách', 'Kanban', 'Lịch', 'Gantt có việc phụ thuộc và mốc', 'Cảnh báo khi ngày của việc liên kết bị chồng', 'Hoàn tác'] },
      { title: 'Báo cáo', items: ['Báo cáo công việc theo nhân viên: số việc và khối lượng việc của từng người'] },
    ],
    connections: [
      { k: 'core-hr', text: 'Bàn giao công việc là một việc trong danh sách nghỉ việc.' },
      { k: 'calendar', text: 'Hạn công việc hiện trên lịch.' },
      { k: 'mobile', text: 'Nhân viên xem và cập nhật việc trên điện thoại.' },
    ],
    agents: ['wrk.hrtask'],
    faq: [
      { q: 'Có xem dự án dạng Gantt không?', a: 'Có. Gantt có việc phụ thuộc và mốc; hệ thống cảnh báo khi ngày của các việc liên kết bị chồng.' },
      { q: 'Kéo nhầm việc trên Gantt thì sao?', a: 'Có thể hoàn tác thao tác vừa làm.' },
    ],
  },

  'work-reports': {
    short: 'Báo cáo công việc theo mẫu dựng bằng biểu mẫu kéo thả; quản lý đọc, nhận xét và đối chiếu với công việc của nhóm.',
    heroLead: 'Báo cáo ngày, báo cáo tuần được dựng bằng biểu mẫu kéo thả của HROnline và gửi theo quy trình. Quản lý đọc cùng danh sách công việc, Kanban và Gantt của nhóm; agent Công việc và dự án soạn báo cáo tuần nháp từ chính công việc.',
    process: [
      { title: 'Mẫu báo cáo', text: 'HR hoặc quản lý dựng mẫu báo cáo bằng biểu mẫu kéo thả.' },
      { title: 'Nhân viên điền', text: 'Nhân viên điền báo cáo trên web hoặc điện thoại.' },
      { title: 'Gửi theo quy trình', text: 'Báo cáo đi tới quản lý theo quy trình gắn với biểu mẫu.' },
      { title: 'Đọc và nhận xét', text: 'Quản lý đọc, nhận xét; đối chiếu với công việc của nhóm.' },
    ],
    capabilities: ['Mẫu báo cáo bằng biểu mẫu kéo thả', 'Gửi theo quy trình của biểu mẫu', 'Điền trên web và điện thoại', 'Đọc cùng công việc của nhóm', 'Báo cáo tuần nháp từ agent Công việc và dự án'],
    groups: [{ title: 'Báo cáo công việc', items: ['Mẫu báo cáo bằng biểu mẫu kéo thả', 'Quy trình gửi cho từng mẫu', 'Điền trên web và điện thoại', 'Đối chiếu với danh sách công việc, Kanban, Gantt', 'Báo cáo tuần nháp từ công việc'] }],
    connections: [
      { k: 'tasks', text: 'Công việc của nhóm là căn cứ đọc báo cáo.' },
      { k: 'nocode', text: 'Mẫu báo cáo dựng bằng biểu mẫu kéo thả.' },
      { k: 'mobile', text: 'Nhân viên điền báo cáo trên điện thoại.' },
    ],
    agents: ['wrk.hrtask'],
    faq: [{ q: 'Mẫu báo cáo do ai dựng?', a: 'Doanh nghiệp tự dựng bằng biểu mẫu kéo thả và gắn quy trình gửi cho từng mẫu.' }],
  },

  teams: {
    short: 'Trò chuyện nội bộ trong hệ thống của công ty, trên web và điện thoại; thông báo đi cùng; quyền truy cập dừng khi tài khoản bị khoá.',
    heroLead: 'Nhân viên trò chuyện ngay trong HROnline, trên web và điện thoại, thay vì nhóm chat cá nhân. Thông báo của các phân hệ đến cùng một nơi; khi nhân viên nghỉ việc, tài khoản tự khoá và quyền truy cập dừng theo.',
    process: [
      { title: 'Trò chuyện', text: 'Chat giữa người và nhóm trong hệ thống.' },
      { title: 'Thông báo', text: 'Thông báo từ đơn từ, công việc, bảng tin.' },
      { title: 'Bình luận trên việc', text: 'Trao đổi về một việc nằm ngay trên việc đó.' },
      { title: 'Khoá khi nghỉ việc', text: 'Tài khoản tự khoá sau ngày làm việc cuối; quyền truy cập dừng.' },
    ],
    capabilities: ['Trò chuyện nội bộ', 'Trên web và điện thoại', 'Thông báo', 'Bình luận trên công việc', 'Dừng truy cập khi tài khoản bị khoá'],
    groups: [{ title: 'Trao đổi', items: ['Trò chuyện nội bộ', 'Thông báo', 'Bình luận trên công việc và việc hội nhập', 'Dùng trên web và ứng dụng di động'] }],
    connections: [
      { k: 'core-hr', text: 'Tài khoản tự khoá sau ngày làm việc cuối của người nghỉ việc.' },
      { k: 'tasks', text: 'Bình luận gắn với công việc.' },
      { k: 'comms', text: 'Bảng tin và trò chuyện cùng nằm trong HROnline.' },
    ],
    faq: [{ q: 'Người nghỉ việc còn vào được trò chuyện không?', a: 'Không. Tài khoản tự khoá sau ngày làm việc cuối của đơn nghỉ việc đã duyệt.' }],
  },

  comms: {
    heroTitle: 'Tin nội bộ đến cả người làm ca, và một nơi để cả công ty kết nối',
    short: 'Bảng tin nội bộ có cảm xúc, bình luận và bình chọn, sinh nhật, thông báo, danh thiếp điện tử, trang chào mừng người mới.',
    metaDescription: 'Bảng tin nội bộ trên HROnline: bài viết có cảm xúc, bình luận và bình chọn; sinh nhật, thông báo, trò chuyện, danh thiếp điện tử và trang chào mừng người mới.',
    heroLead: 'Ban lãnh đạo và HR đăng tin lên bảng tin nội bộ; nhân viên bày tỏ cảm xúc, bình luận và tham gia bình chọn, kể cả người làm ca không ngồi văn phòng. Sinh nhật, người mới và khen thưởng có chỗ riêng; mỗi người có danh thiếp điện tử.',
    pains: [
      { title: 'Công nhân, nhân viên cửa hàng không nhận được tin', text: 'Thông báo qua email chỉ đến khối văn phòng; người làm ca, làm hiện trường biết tin qua truyền miệng.' },
      { title: 'Lấy ý kiến bằng giấy', text: 'Muốn hỏi nhân viên chọn ngày tổ chức sự kiện cũng phải phát phiếu rồi đếm tay.' },
      { title: 'Người mới không ai biết', text: 'Người mới đến làm mà các phòng khác không biết là ai, làm gì.' },
    ],
    process: [
      { title: 'Đăng tin', text: 'Bài viết, thông báo, bình chọn trên bảng tin.' },
      { title: 'Tương tác', text: 'Cảm xúc, bình luận, bình chọn trên web và điện thoại.' },
      { title: 'Dịp đặc biệt', text: 'Sinh nhật, trang chào mừng người mới và trang chia tay từ hội nhập, nghỉ việc.' },
      { title: 'Kết nối', text: 'Trò chuyện, thông báo, danh thiếp điện tử của từng người.' },
    ],
    capabilities: ['Bảng tin nội bộ', 'Cảm xúc, bình luận', 'Bình chọn', 'Sinh nhật', 'Thông báo và trò chuyện', 'Danh thiếp điện tử', 'Trang chào mừng, trang chia tay'],
    groups: [
      { title: 'Bảng tin', items: ['Bài viết', 'Cảm xúc', 'Bình luận', 'Bình chọn'] },
      { title: 'Gắn kết', items: ['Sinh nhật', 'Trang chào mừng người mới', 'Trang chia tay', 'Danh thiếp điện tử', 'Thông báo', 'Trò chuyện'] },
    ],
    connections: [
      { k: 'core-hr', text: 'Hội nhập có trang chào mừng, nghỉ việc có trang chia tay.' },
      { k: 'rewards', text: 'Khen thưởng đã duyệt có thể đăng thành bài ghi nhận.' },
      { k: 'mobile', text: 'Bảng tin và trò chuyện dùng được trên điện thoại.' },
    ],
    agents: ['com.news'],
    faq: [
      { q: 'Có làm bình chọn trên bảng tin được không?', a: 'Có. Bài viết có thể kèm bình chọn; nhân viên chọn trên web hoặc điện thoại.' },
      { q: 'Danh thiếp điện tử là gì?', a: 'Mỗi nhân viên có danh thiếp điện tử lấy thông tin công việc từ hồ sơ để chia sẻ.' },
    ],
  },

  calendar: {
    shots: ['calendar'],
    name: 'Lịch biểu & sự kiện',
    metaTitle: 'Lịch họp, sự kiện và lịch làm việc chung | HROnline',
    short: 'Lịch họp và sự kiện của công ty, lịch công việc, đặt phòng họp và xe, dùng trên web và điện thoại; liên kết Google Calendar cần cấu hình.',
    metaDescription: 'Lịch họp và sự kiện trên HROnline: lịch chung của công ty, lịch công việc, đặt phòng họp và xe, lịch tuần theo phòng, theo xe; dùng trên web và điện thoại.',
    heroTitle: 'Một lịch cho họp, sự kiện và công việc',
    heroLead: 'Cuộc họp và sự kiện của công ty nằm trên một lịch chung, xem được trên web và điện thoại. Khi tạo lịch, người tạo chọn phòng họp hoặc xe; phòng và xe được khai báo trước trong danh mục, và mỗi phòng, mỗi xe có lịch tuần riêng. Công việc có hạn hiện trong chế độ xem lịch; doanh nghiệp có thể liên kết Google Calendar khi cấu hình.',
    pains: [
      { title: 'Đặt họp rồi mới biết người vắng', text: 'Không có lịch chung, cuộc họp được xếp vào ngày nhân sự chủ chốt đã xin nghỉ.' },
      { title: 'Sự kiện báo qua nhóm chat', text: 'Thông tin sự kiện trôi trong tin nhắn; đến ngày mới hỏi lại giờ và địa điểm.' },
      { title: 'Lịch nằm ở nhiều nơi', text: 'Lịch họp ở email, hạn công việc ở file, sự kiện ở nhóm chat.' },
    ],
    process: [
      { title: 'Tạo lịch', text: 'Cuộc họp và sự kiện; chọn phòng họp hoặc xe đã khai báo trong danh mục.' },
      { title: 'Mời và thông báo', text: 'Người tham dự nhận thông báo.' },
      { title: 'Xem chung', text: 'Lịch trên web và điện thoại; lịch tuần theo từng phòng họp, từng xe; công việc có hạn xem dạng lịch.' },
      { title: 'Đồng bộ', text: 'Liên kết Google Calendar khi doanh nghiệp cấu hình.' },
    ],
    capabilities: ['Cuộc họp và sự kiện', 'Đặt phòng họp và xe khi tạo lịch', 'Lịch tuần theo phòng họp, theo xe', 'Thông báo cho người tham dự', 'Lịch trên web và điện thoại', 'Công việc xem dạng lịch', setup('Liên kết Google Calendar')],
    groups: [
      { title: 'Lịch', items: ['Cuộc họp', 'Sự kiện', 'Thông báo', 'Xem trên web và điện thoại', 'Công việc xem dạng lịch', setup('Liên kết Google Calendar')] },
      { title: 'Phòng họp và xe', items: ['Danh mục phòng họp và xe', 'Chọn phòng hoặc xe khi tạo lịch', 'Lịch tuần theo từng phòng', 'Lịch tuần theo từng xe'] },
    ],
    connections: [
      { k: 'tasks', text: 'Công việc có hạn xem được dạng lịch.' },
      { k: 'comms', text: 'Sự kiện được thông báo trên bảng tin.' },
      { k: 'mobile', text: 'Lịch xem được trên điện thoại.' },
    ],
    faq: [
      { q: 'Có đặt phòng họp và xe được không?', a: 'Có. Phòng họp và xe được khai báo trong danh mục; khi tạo lịch, người tạo chọn phòng hoặc xe, và có lịch tuần theo từng phòng, từng xe để xem phòng, xe đã được đặt lúc nào.' },
      { q: 'Có đồng bộ với Google Calendar không?', a: 'Có thể liên kết Google Calendar; phần này cần cấu hình phía doanh nghiệp.' },
    ],
  },

  analytics: {
    short: 'Báo cáo theo từng phân hệ, bấm vào biểu đồ để mở chi tiết, dashboard tự thiết kế và xuất Excel – theo đúng quyền người xem.',
    heroLead: 'Mỗi phân hệ có báo cáo riêng; bấm vào một biểu đồ là mở dữ liệu chi tiết phía sau. Người dùng tự thiết kế dashboard từ dữ liệu được phép xem và xuất Excel khi cần.',
    process: [
      { title: 'Dữ liệu phân hệ', text: 'Báo cáo đọc trực tiếp từ dữ liệu của các phân hệ.' },
      { title: 'Báo cáo có sẵn', text: 'Báo cáo theo từng phân hệ.' },
      { title: 'Dashboard tự thiết kế', text: 'Người dùng tự dựng dashboard; bấm biểu đồ để mở chi tiết.' },
      { title: 'Xuất', text: 'Xuất Excel theo quyền.' },
    ],
    capabilities: ['Báo cáo theo từng phân hệ', 'Bấm biểu đồ để mở chi tiết', 'Dashboard tự thiết kế', 'Xuất Excel', 'Theo đúng quyền người xem'],
    groups: [{ title: 'Báo cáo', items: ['Báo cáo theo từng phân hệ', 'Bấm vào biểu đồ để mở chi tiết', 'Dashboard tự thiết kế', 'Xuất Excel', 'Hiển thị theo quyền dữ liệu của người xem'] }],
    connections: [
      { k: 'payroll', text: 'Báo cáo lương đọc từ bảng lương.' },
      { k: 'attendance', text: 'Báo cáo công đọc từ bảng công.' },
      { k: 'recruitment', text: 'Báo cáo tuyển dụng đọc từ yêu cầu và ứng viên.' },
    ],
    agents: ['rpt.executive'],
    faq: [
      { q: 'Có tự dựng dashboard được không?', a: 'Có. HROnline có công cụ dashboard tự thiết kế ngay trong hệ thống; bấm vào biểu đồ để mở dữ liệu chi tiết.' },
      { q: 'Quản lý có thấy số liệu của phòng khác không?', a: 'Chỉ khi được cấp quyền. Báo cáo và dashboard hiển thị theo quyền dữ liệu của người xem.' },
    ],
  },

  nocode: {
    short: 'Biểu mẫu kéo thả có danh sách chọn phụ thuộc, quy trình cho từng biểu mẫu, quy tắc tự động, cảnh báo và thiết kế duyệt nhiều cấp có điều kiện.',
    heroLead: 'Khi doanh nghiệp có một loại phiếu riêng – đề nghị tạm ứng, đăng ký đồng phục, đề xuất cải tiến – HR tự dựng biểu mẫu kéo thả, gắn quy trình duyệt nhiều cấp có điều kiện, đặt quy tắc tự động và cảnh báo. Không cần lập trình.',
    process: [
      { title: 'Dựng biểu mẫu', text: 'Kéo thả trường; danh sách chọn phụ thuộc nhau.' },
      { title: 'Gắn quy trình', text: 'Mỗi biểu mẫu một quy trình duyệt nhiều cấp có điều kiện.' },
      { title: 'Tự động hoá', text: 'Quy tắc tự động và cảnh báo.' },
      { title: 'Dữ liệu', text: 'Phiếu nằm trong hệ thống, vào báo cáo và xuất Excel như các phân hệ khác.' },
    ],
    capabilities: ['Biểu mẫu kéo thả', 'Danh sách chọn phụ thuộc', 'Quy trình cho từng biểu mẫu', 'Quy tắc tự động', 'Cảnh báo', 'Thiết kế duyệt nhiều cấp có điều kiện'],
    groups: [
      { title: 'Biểu mẫu', items: ['Kéo thả trường', 'Danh sách chọn phụ thuộc'] },
      { title: 'Quy trình và tự động hoá', items: ['Quy trình cho từng biểu mẫu', 'Thiết kế duyệt nhiều cấp có điều kiện', 'Quy tắc tự động', 'Cảnh báo'] },
    ],
    connections: [
      { k: 'workflow', text: 'Biểu mẫu dùng công cụ thiết kế quy trình duyệt.' },
      { k: 'requests', text: 'Biểu mẫu tự tạo là một loại đơn.' },
      { k: 'analytics', text: 'Dữ liệu biểu mẫu vào báo cáo và dashboard.' },
    ],
    agents: ['sys.setup'],
    faq: [{ q: 'HR có tự dựng biểu mẫu được không?', a: 'Có. Biểu mẫu kéo thả, danh sách chọn phụ thuộc, quy trình và quy tắc tự động đều do doanh nghiệp tự cấu hình.' }],
  },

  mobile: {
    short: 'Ứng dụng di động và web trên điện thoại: chấm công, đơn từ, duyệt, phiếu lương, lịch, công việc, bảng tin, trò chuyện; tiếng Việt, Anh, Nhật, Trung, Khmer.',
    metaDescription: 'Ứng dụng HROnline: chấm công GPS, đơn từ, duyệt, phiếu lương, lịch, công việc, bảng tin, trò chuyện; đăng nhập bằng QR; tiếng Việt, Anh, Nhật, Trung, Khmer.',
    heroLead: 'Nhân viên tự chấm công, gửi đơn, xem phiếu lương, lịch, công việc, bảng tin và trò chuyện; quản lý duyệt đơn ngay ở hiện trường. Ứng dụng có tiếng Việt, Anh, Nhật, Trung và Khmer, dùng xác thực sinh trắc học của điện thoại và cho phép đăng nhập web bằng QR.',
    process: [
      { title: 'Đăng nhập', text: 'Ứng dụng di động hoặc web trên điện thoại; quét QR từ điện thoại để đăng nhập web.' },
      { title: 'Tự phục vụ', text: 'Chấm công, gửi đơn, xem phiếu lương, lịch, công việc.' },
      { title: 'Duyệt', text: 'Quản lý duyệt đơn trên điện thoại.' },
      { title: 'Kết nối', text: 'Bảng tin, trò chuyện, thông báo.' },
    ],
    capabilities: ['Chấm công GPS', 'Gửi và duyệt đơn', 'Phiếu lương có xác nhận', 'Lịch và công việc', 'Bảng tin và trò chuyện', 'Tiếng Việt, Anh, Nhật, Trung, Khmer', 'Đăng nhập web bằng QR từ điện thoại'],
    groups: [
      { title: 'Nhân viên', items: ['Chấm công GPS, ảnh tuỳ chọn', 'Gửi đơn', 'Phiếu lương có xác nhận', 'Lịch', 'Công việc', 'Bảng tin', 'Trò chuyện'] },
      { title: 'Quản lý', items: ['Duyệt đơn', 'Công việc của nhóm'] },
      { title: 'Ngôn ngữ và đăng nhập', items: ['Tiếng Việt, tiếng Anh, tiếng Nhật, tiếng Trung, tiếng Khmer', 'Xác thực sinh trắc học trên điện thoại', 'Đăng nhập bằng mã OTP gửi qua email hoặc tài khoản Google', setup('Đăng nhập bằng tài khoản Microsoft'), 'Quét QR để đăng nhập web', 'Dùng được qua ứng dụng hoặc web trên điện thoại'] },
    ],
    connections: [
      { k: 'attendance', text: 'Chấm công GPS và xác nhận công trên điện thoại.' },
      { k: 'requests', text: 'Gửi và duyệt đơn trên điện thoại.' },
      { k: 'payroll', text: 'Phiếu lương gửi tới điện thoại để xác nhận.' },
    ],
    agents: ['kb.assistant', 'pay.payslip', 'req.compose'],
    faq: [
      { q: 'Ứng dụng có những ngôn ngữ nào?', a: 'Tiếng Việt, tiếng Anh, tiếng Nhật, tiếng Trung và tiếng Khmer.' },
      { q: 'Có cần cài ứng dụng không?', a: 'Có thể dùng ứng dụng di động hoặc web trên điện thoại.' },
      { q: 'Đăng nhập bằng QR là gì?', a: 'Người dùng quét mã QR trên màn hình web bằng điện thoại đã đăng nhập để vào web mà không gõ mật khẩu.' },
    ],
  },

  ai: {
    short: '20 AI Agent trong 5 nhóm nghiệp vụ đọc dữ liệu đúng quyền và đề xuất, con người quyết định; Trợ lý hỏi đáp nội bộ trả lời từ tài liệu của doanh nghiệp.',
    metaDescription: '20 AI Agent HROnline: soát công, soát lương, giải thích phiếu lương, duyệt phiếu, hợp đồng, tuyển dụng, đào tạo, báo cáo. Agent đề xuất, con người quyết định.',
    heroLead: 'HROnline có 20 AI Agent chia theo 5 nhóm nghiệp vụ. Agent đọc dữ liệu trong quyền của người dùng, kiểm tra và đề xuất kèm đường dẫn về phiếu gốc; phép tính do hệ thống làm, AI chỉ diễn giải. Không agent nào tự duyệt phiếu, trả lương, cho nghỉ việc hay sửa số liệu chính thức.',
    process: [
      { title: 'Đọc đúng quyền', text: 'Agent chỉ thấy những gì tài khoản đang hỏi được xem.' },
      { title: 'Kiểm tra', text: 'Đọc kết quả, cảnh báo và quy tắc đang có của hệ thống; phép tính vẫn do công thức của HROnline làm.' },
      { title: 'Con người quyết định', text: 'Đề xuất có đường dẫn về phiếu gốc; người phụ trách xem, sửa, chấp nhận hoặc bỏ qua.' },
      { title: 'Nhật ký', text: 'Đề xuất và quyết định được lưu nhật ký.' },
    ],
    capabilities: [
      '20 AI Agent trong 5 nhóm nghiệp vụ',
      'Đọc dữ liệu đúng quyền người dùng',
      'Mỗi đề xuất dẫn về phiếu gốc và có nhật ký',
      'Bật, tắt theo từng công ty; mặc định tắt',
      'Che số CCCD và số tài khoản trước khi gửi ra dịch vụ AI',
      setup('Trợ lý hỏi đáp nội bộ (cần khoá AI hoặc cấu hình riêng)'),
    ],
    groups: [
      { title: 'AI Agent theo nhóm', items: ['Chấm công và tiền lương: Soát công, Soát lương trước khi chốt, Giải thích phiếu lương, Xếp ca, Thuế và bảo hiểm', 'Nhân viên và đơn từ: Trợ lý hỏi đáp nội bộ, Lập đơn bằng lời, Trợ lý duyệt phiếu, Hợp đồng và hồ sơ, Người mới – người nghỉ', 'Tuyển dụng và phát triển: Tuyển dụng, Đào tạo, KPI – OKR và đánh giá, Nhân tài và kế nhiệm', 'Công việc và tài liệu: Công việc và dự án, Văn bản và tài liệu, Truyền thông nội bộ', 'Điều hành và vận hành hệ thống: Báo cáo điều hành, Thiết lập và triển khai, Giám sát bảo mật'] },
      { title: 'Trợ lý hỏi đáp nội bộ', items: [setup('Trả lời câu hỏi của nhân viên từ kho tài liệu của doanh nghiệp, kèm tài liệu gốc; cần khoá AI hoặc cấu hình riêng cho từng công ty'), 'Chỉ dùng tài liệu người hỏi được phép xem', 'Không có dữ liệu thì nói không biết và chuyển cho nhân sự'] },
      { title: 'Nguyên tắc', items: ['Agent đề xuất, con người quyết định', 'Phép tính do hệ thống làm, AI chỉ diễn giải', 'Đúng quyền người dùng', 'Mỗi đề xuất dẫn về phiếu gốc và có nhật ký', 'Bật, tắt theo từng công ty; mặc định tắt', 'Che số CCCD và số tài khoản trước khi gửi ra dịch vụ AI'] },
    ],
    connections: [
      { k: 'payroll', text: 'Soát lương và Giải thích phiếu lương đọc kết quả bảng lương, không tính lại.' },
      { k: 'attendance', text: 'Soát công đọc lượt chấm, ca, đơn và công nghi vấn.' },
      { k: 'documents', text: 'Trợ lý hỏi đáp nội bộ trả lời từ kho tài liệu có phân quyền.' },
      { k: 'analytics', text: 'Báo cáo điều hành trả lời bằng báo cáo người hỏi được xem.' },
    ],
    agents: ['att.timesheet', 'pay.payroll', 'pay.payslip', 'att.roster', 'ins.taxins', 'kb.assistant', 'req.compose', 'req.approval', 'hr.contract', 'hr.lifecycle',
      'rec.recruitment', 'el.training', 'kpi.scorecard', 'tal.succession', 'wrk.hrtask', 'dms.knowledge', 'com.news', 'rpt.executive', 'sys.setup', 'sys.security'],
    notes: ['Trợ lý hỏi đáp nội bộ cần khoá AI hoặc cấu hình riêng cho từng công ty.'],
    faq: [
      { q: 'AI Agent có tự duyệt đơn hay sửa lương không?', a: 'Không. Không agent nào tự duyệt hay từ chối phiếu, trả lương, cho nghỉ việc, loại ứng viên hay sửa số liệu công, lương.' },
      { q: 'AI có tự tính lương không?', a: 'Không. Lương, công và thuế chạy bằng công thức của hệ thống; AI chỉ diễn giải.' },
      { q: 'Dữ liệu nhạy cảm có được gửi cho dịch vụ AI không?', a: 'Số CCCD và số tài khoản được che trước khi gửi ra dịch vụ AI. Agent bật, tắt theo từng công ty và mặc định tắt.' },
      { q: 'Trợ lý hỏi đáp nội bộ cần gì?', a: 'Cần khoá AI hoặc cấu hình riêng cho từng công ty, và tài liệu được đưa vào kho tri thức có phân quyền.' },
    ],
  },
};
