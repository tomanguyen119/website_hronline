import type { AgentsContent } from '../types';
import { agentDetails } from './agentDetails';

/**
 * 20 AI Agent của HROnline, chia 5 nhóm; mỗi agent thuộc đúng một nhóm (theo đề xuất AI Agent của chủ sản phẩm, 27/12/2026).
 * Nguyên tắc: agent đọc, kiểm tra và đề xuất; con người quyết định. Phép tính do hệ thống làm, AI chỉ diễn giải.
 * Không nêu số liệu, tỷ lệ, kết quả, đợt triển khai, giá hay nhà cung cấp AI.
 * Sự thật sản phẩm: không có nhận diện khuôn mặt (ảnh chấm công + sinh trắc học của điện thoại); "Dashboard tự thiết kế";
 * kế hoạch phát triển chỉ dành cho người trong nhóm nhân tài, do nhân sự lập (agent chỉ soạn nháp); bảo hiểm và thuế xuất file, không nộp điện tử.
 */
export const agents: AgentsContent = {
  groups: [
    {
      title: 'Chấm công và tiền lương',
      lead: 'Soát công và soát lương trước khi chốt, giải thích phiếu lương, nháp lịch ca và danh sách việc thuế – bảo hiểm.',
      agents: [
        {
          code: 'att.timesheet', icon: 'clock', name: 'Soát công', module: 'attendance',
          short: 'Tìm người thiếu lượt chấm, sai ca, tăng ca chưa có đơn và soạn sẵn tin nhắc trước ngày chốt công.',
          trigger: 'Trong kỳ công, trước ngày chốt công',
          does: ['Đọc lượt chấm, ca, đơn từ và kết quả quy tắc cảnh báo chấm công', 'Liệt kê người thiếu lượt chấm, sai ca, tăng ca chưa có đơn', 'Soạn tin nhắc cho từng người'],
          never: 'Không tạo, sửa hay xoá lượt chấm và không chốt công.',
        },
        {
          code: 'pay.payroll', icon: 'payroll', name: 'Soát lương trước khi chốt', module: 'payroll',
          short: 'Chỉ ra người có lương lệch nhiều so với các kỳ trước, kèm lý do; tách riêng trường hợp chưa rõ lý do.',
          trigger: 'Khi bảng lương đã tính, trước bước chốt',
          does: ['Đọc bảng lương các kỳ, phiếu đã duyệt và kết quả quy tắc cảnh báo lương', 'Nêu lý do lệch: tăng ca, điều chỉnh lương, tạm ứng, nghỉ không lương', 'Tách riêng trường hợp chưa rõ lý do'],
          never: 'Không tự tính tiền, không đổi công thức, không chốt hay chi lương.',
        },
        {
          code: 'pay.payslip', icon: 'payslip', name: 'Giải thích phiếu lương', module: 'payroll',
          short: 'Giải thích từng khoản trên phiếu lương của chính nhân viên, so với tháng trước, bằng lời dễ hiểu.',
          trigger: 'Khi nhân viên mở phiếu lương và đặt câu hỏi',
          does: ['Chỉ đọc phiếu lương của chính người hỏi', 'Giải thích từng khoản và so với tháng trước', 'Soạn câu hỏi gửi nhân sự khi còn thắc mắc'],
          never: 'Không đọc phiếu lương của người khác, không sửa số tiền.',
        },
        {
          code: 'att.roster', icon: 'shift', name: 'Xếp ca', module: 'shifts',
          short: 'Lập bản nháp lịch ca từ định mức, đăng ký ca và đơn nghỉ; đánh dấu chỗ thiếu người hoặc xếp quá giờ.',
          trigger: 'Khi trưởng bộ phận chuẩn bị lịch ca kỳ tới',
          does: ['Đọc định mức ca, đăng ký ca, đơn nghỉ, giới hạn giờ làm', 'Lập bản nháp lịch ca', 'Đánh dấu chỗ thiếu người, chỗ xếp quá giờ'],
          never: 'Không tự công bố lịch ca.',
        },
        {
          code: 'ins.taxins', icon: 'tax', name: 'Thuế và bảo hiểm', module: 'insurance-tax',
          short: 'Liệt kê người cần báo tăng, báo giảm, hồ sơ thiếu, người phụ thuộc sắp hết hạn và điểm cần xem trước quyết toán.',
          trigger: 'Theo biến động nhân sự và trước kỳ quyết toán',
          does: ['Đọc hồ sơ thuế, người phụ thuộc, hợp đồng, biến động bảo hiểm', 'Liệt kê người cần báo tăng, báo giảm', 'Nêu điểm cần xem trước khi quyết toán'],
          never: 'Không lập, ký hay nộp hồ sơ thay doanh nghiệp.',
        },
      ],
    },
    {
      title: 'Nhân viên và đơn từ',
      lead: 'Trả lời câu hỏi của nhân viên, lập đơn từ một câu nhắn, giúp người duyệt đọc phiếu nhanh và giữ hợp đồng, hồ sơ đúng hạn.',
      agents: [
        {
          code: 'kb.assistant', icon: 'chat', name: 'Hỏi đáp nội bộ', module: 'ai',
          short: 'Trả lời câu hỏi của nhân viên từ quy định và tài liệu được phép xem, kèm tài liệu gốc; không có dữ liệu thì chuyển nhân sự.',
          trigger: 'Khi nhân viên đặt câu hỏi',
          does: ['Đọc quy định, tài liệu được phép xem, phép còn lại, đơn của chính mình', 'Trả lời kèm tài liệu gốc', 'Chuyển câu hỏi chưa có dữ liệu cho nhân sự'],
          never: 'Không trả lời ngoài tài liệu và dữ liệu người hỏi được xem.',
          status: 'setup',
          statusNote: 'Trả lời từ tài liệu công ty đã nạp; cần khoá AI của công ty.',
        },
        {
          code: 'req.compose', icon: 'request', name: 'Lập đơn bằng lời', module: 'requests',
          short: 'Nhân viên nhắn “cho em nghỉ thứ Năm đi khám”, agent điền sẵn đơn đúng loại; nhân viên xem lại rồi tự gửi.',
          trigger: 'Khi nhân viên nhắn yêu cầu bằng lời',
          does: ['Đọc phép còn lại, lịch ca, loại đơn, quy trình duyệt', 'Điền sẵn đơn đúng loại và đúng ngày', 'Để nhân viên xem lại và tự gửi'],
          never: 'Không tự gửi đơn thay nhân viên.',
        },
        {
          code: 'req.approval', icon: 'approval', name: 'Trợ lý duyệt phiếu', module: 'workflow',
          short: 'Tóm tắt mỗi phiếu chờ duyệt trong vài dòng và nêu điểm khác thường, như trùng ngày nghỉ hoặc vượt mức ứng. Không khuyên duyệt hay từ chối.',
          trigger: 'Khi người duyệt mở danh sách phiếu chờ duyệt',
          does: ['Đọc phiếu chờ duyệt, lịch sử, quy định, phép và ngân sách còn lại', 'Tóm tắt từng phiếu', 'Nêu điểm khác thường cần chú ý'],
          never: 'Không tự duyệt hay từ chối phiếu.',
        },
        {
          code: 'hr.contract', icon: 'contract', name: 'Hợp đồng và hồ sơ', module: 'core-hr',
          short: 'Lập danh sách hợp đồng sắp hết hạn kèm bản nháp hợp đồng hoặc phụ lục, và tin nhắc bổ sung giấy tờ.',
          trigger: 'Theo mốc hết hạn hợp đồng, kết thúc thử việc và giấy tờ còn thiếu',
          does: ['Đọc ngày hết hạn, kết quả thử việc, giấy tờ còn thiếu, mẫu hợp đồng', 'Chuẩn bị bản nháp hợp đồng hoặc phụ lục', 'Soạn tin nhắc bổ sung giấy tờ'],
          never: 'Không ký, gia hạn hay chấm dứt hợp đồng.',
        },
        {
          code: 'hr.lifecycle', icon: 'lifecycle', name: 'Người mới, người nghỉ', module: 'core-hr',
          short: 'Chỉ ra việc hội nhập hoặc bàn giao nào đang trễ và nên hỏi ai; trả lời câu hỏi của người mới.',
          trigger: 'Từ quyết định tuyển dụng đến hết hội nhập; từ đơn nghỉ việc đến ngày làm việc cuối',
          does: ['Đọc danh sách việc, tài liệu, khoá học, tài sản, bàn giao', 'Chỉ ra việc trễ và người cần hỏi', 'Tổng hợp phỏng vấn nghỉ việc cho nhân sự'],
          never: 'Không tự đóng việc, không cho nghỉ việc.',
        },
      ],
    },
    {
      title: 'Tuyển dụng và phát triển',
      lead: 'Hỗ trợ người tuyển dụng, người phụ trách đào tạo, quản lý trực tiếp và ban giám đốc trên chính dữ liệu đã có.',
      agents: [
        {
          code: 'rec.recruitment', icon: 'recruit', name: 'Tuyển dụng', module: 'recruitment',
          short: 'Soạn tin tuyển dụng nháp, tóm tắt CV theo từng yêu cầu, gợi ý câu hỏi phỏng vấn và giờ hẹn. Không tự loại ứng viên.',
          trigger: 'Khi có đề xuất tuyển dụng hoặc CV mới',
          does: ['Đọc đề xuất tuyển, yêu cầu chức danh, CV', 'Tóm tắt CV theo từng yêu cầu', 'Soạn tin tuyển dụng, câu hỏi phỏng vấn và thư nháp'],
          never: 'Không tự loại hay chọn ứng viên, không tự gửi thư.',
        },
        {
          code: 'el.training', icon: 'training', name: 'Đào tạo', module: 'training',
          short: 'Soạn câu hỏi thi nháp từ tài liệu, chỉ ra phần nhiều người sai, khoá nên học và chứng chỉ sắp hết hạn.',
          trigger: 'Khi soạn khoá học, sau kỳ thi và theo hạn chứng chỉ',
          does: ['Đọc tài liệu khoá học, câu hỏi, kết quả thi, yêu cầu chức danh, hạn chứng chỉ', 'Soạn câu hỏi thi nháp', 'Chỉ ra phần nhiều người sai và chứng chỉ sắp hết hạn'],
          never: 'Không tự chấm điểm, không tự cấp chứng chỉ.',
        },
        {
          code: 'kpi.scorecard', icon: 'kpi', name: 'KPI, OKR và đánh giá', module: 'performance',
          short: 'Gợi ý mục tiêu nháp đo được, tóm tắt cả kỳ trước buổi đánh giá và chỉ ra phiếu chấm lệch nhiều giữa người chấm.',
          trigger: 'Đầu kỳ mục tiêu và trước buổi đánh giá',
          does: ['Đọc mục tiêu, kết quả, công việc đã làm, nhận xét', 'Gợi ý mục tiêu nháp đo được', 'Chỉ ra phiếu chấm lệch nhiều giữa người chấm'],
          never: 'Không chấm điểm, không xếp loại thay quản lý.',
        },
        {
          code: 'tal.succession', icon: 'talent', name: 'Nhân tài và kế nhiệm', module: 'performance',
          short: 'Chỉ ra vị trí then chốt chưa có người kế nhiệm, khoảng cách năng lực, khoá học nên học và đề xuất kế hoạch phát triển nháp để quản lý xem và chỉnh.',
          trigger: 'Khi rà soát nhân tài và kế nhiệm',
          does: ['Đọc hồ sơ năng lực, đánh giá, khoá đã học, vị trí then chốt', 'Chỉ ra vị trí chưa có người kế nhiệm', 'Nêu khoảng cách năng lực và khoá học gợi ý', 'Đề xuất kế hoạch phát triển nháp để quản lý xem và chỉnh'],
          never: 'Không tự đề cử hay bổ nhiệm, không đọc ghi chú mật về nhân tài.',
        },
      ],
    },
    {
      title: 'Công việc và tài liệu',
      lead: 'Giữ nhịp công việc của nhóm, xử lý văn bản nhanh hơn và chuẩn bị sẵn bài cho truyền thông nội bộ.',
      agents: [
        {
          code: 'wrk.hrtask', icon: 'task', name: 'Công việc và dự án', module: 'tasks',
          short: 'Gợi ý chia nhỏ việc lớn, chỉ ra việc có nguy cơ trễ kèm lý do và soạn báo cáo tuần nháp.',
          trigger: 'Khi tạo việc lớn, trong tuần và cuối tuần',
          does: ['Đọc việc, hạn, bình luận, việc phụ thuộc', 'Chỉ ra việc có nguy cơ trễ và lý do', 'Soạn báo cáo tuần nháp'],
          never: 'Không tự giao việc, đổi hạn hay đóng việc.',
        },
        {
          code: 'dms.knowledge', icon: 'knowledge', name: 'Văn bản và tài liệu', module: 'documents',
          short: 'Tóm tắt văn bản đến, gợi ý nơi nhận và hạn xử lý, soạn thư trả lời nháp và so hai phiên bản tài liệu.',
          trigger: 'Khi có văn bản đến hoặc tài liệu có phiên bản mới',
          does: ['Đọc văn bản đến và tài liệu được phép xem', 'Tóm tắt, gợi ý nơi nhận và hạn xử lý', 'So hai phiên bản tài liệu'],
          never: 'Không tự chuyển, phát hành hay xoá văn bản.',
        },
        {
          code: 'com.news', icon: 'news', name: 'Truyền thông nội bộ', module: 'comms',
          short: 'Soạn bài viết nháp và lịch đăng cho người mới, sinh nhật, sự kiện và khen thưởng.',
          trigger: 'Theo lịch người mới, sinh nhật, sự kiện, khen thưởng',
          does: ['Đọc người mới, sinh nhật, sự kiện, khen thưởng', 'Soạn bài viết nháp', 'Gợi ý lịch đăng'],
          never: 'Không tự đăng bài lên bảng tin.',
        },
      ],
    },
    {
      title: 'Điều hành và vận hành hệ thống',
      lead: 'Trả lời câu hỏi của ban giám đốc bằng số liệu gốc, giúp thiết lập hệ thống nhanh hơn và gom cảnh báo bảo mật.',
      agents: [
        {
          code: 'rpt.executive', icon: 'report', name: 'Báo cáo điều hành', module: 'analytics',
          short: 'Trả lời câu hỏi như “chi phí tăng ca tháng này tăng ở đâu” kèm biểu đồ và đường dẫn tới số gốc.',
          trigger: 'Khi ban giám đốc, trưởng bộ phận đặt câu hỏi; hằng tuần',
          does: ['Đọc báo cáo mà người hỏi được xem', 'Trả lời kèm biểu đồ và đường dẫn tới số gốc', 'Soạn bản tóm tắt hằng tuần'],
          never: 'Không dùng báo cáo ngoài quyền của người hỏi, không thay đổi số liệu.',
        },
        {
          code: 'sys.setup', icon: 'setup', name: 'Thiết lập và triển khai', module: 'nocode',
          short: 'Ghép cột khi nhập Excel, báo dữ liệu sai, dựng nháp quy trình duyệt hoặc biểu mẫu từ mô tả bằng lời.',
          trigger: 'Khi nhập dữ liệu hoặc thiết lập quy trình, biểu mẫu',
          does: ['Đọc tệp Excel, danh mục, quy trình, biểu mẫu', 'Ghép cột và báo dữ liệu sai', 'Dựng nháp quy trình duyệt hoặc biểu mẫu'],
          never: 'Không tự ghi dữ liệu hay áp dụng quy trình khi quản trị chưa duyệt.',
        },
        {
          code: 'sys.security', icon: 'security', name: 'Giám sát bảo mật', module: 'ai',
          short: 'Gom các cảnh báo liên quan, giải thích mức nguy hiểm và việc nên làm. Không tự khoá tài khoản.',
          trigger: 'Khi có cảnh báo đăng nhập, thay đổi quyền',
          does: ['Đọc cảnh báo, nhật ký đăng nhập, thay đổi quyền', 'Gom các cảnh báo liên quan', 'Giải thích mức nguy hiểm và việc nên làm'],
          never: 'Không tự khoá tài khoản, không tự đổi quyền.',
        },
      ],
    },
  ],
  details: agentDetails,
};
