import type { AgentCode } from '../../i18n/routes';
import type { AgentDetail } from '../types';

/**
 * Chi tiết 14 AI Agent của HrOnline 2.0 (db/0082_ai_agents.sql, Services/AI/Agents/*). Mã phát hiện, tham số mặc định
 * và hành động lấy đúng từ mã nguồn. Ví dụ dùng dữ liệu minh hoạ, không phải khách hàng thật.
 */
export const agentDetails: Record<AgentCode, AgentDetail> = {
  'hr.master': {
    summary: 'Tổng hợp tình hình nhân sự cho ban giám đốc: biến động nghỉ việc, đơn vị nóng, việc tồn của các agent và đề xuất chờ duyệt quá hạn.',
    who: 'Giám đốc nhân sự / người phụ trách agent được chỉ định',
    reads: ['Quân số và biến động nghỉ việc theo tháng', 'Nghỉ việc theo phòng ban, người nghỉ sớm trong thời gian đầu', 'Lịch sử chạy và đề xuất của 13 agent còn lại'],
    checks: [
      'Tỷ lệ nghỉ việc tháng vượt ngưỡng (mặc định 5%)',
      'Đơn vị có tỷ lệ nghỉ việc cao (đơn vị từ 10 người trở lên)',
      'Tỷ lệ người nghỉ trong thời gian đầu vượt ngưỡng (mặc định 30%)',
      'Phát hiện tồn đọng của agent quá 7 ngày, đề xuất chờ duyệt quá 3 ngày, agent chạy lỗi',
    ],
    proposes: ['Báo quản lý về đơn vị có biến động bất thường', 'Nhắc người duyệt các đề xuất đang chờ quá hạn'],
    result: ['Báo cáo tổng hợp hằng ngày theo mức độ ưu tiên', 'Tuỳ chọn: bản tóm tắt bằng ngôn ngữ tự nhiên do AI viết từ số liệu tổng hợp, không có tên nhân viên'],
    example: [
      'Dữ liệu minh hoạ: tháng này có 2 phòng ban có số người nghỉ việc tăng gấp đôi so với tháng trước.',
      'Giám đốc nhân sự AI ghi nhận phát hiện "đơn vị có tỷ lệ nghỉ việc cao" và 5 đề xuất của agent Hợp đồng đã chờ duyệt quá 3 ngày.',
      'Agent tạo đề xuất báo trưởng hai phòng ban và nhắc người duyệt.',
      'Giám đốc nhân sự xem báo cáo sáng, duyệt các đề xuất cần gửi.',
    ],
    shot: 'aiCenter',
    faq: [
      { q: 'Giám đốc nhân sự AI có thay thế giám đốc nhân sự không?', a: 'Không. Agent chỉ tổng hợp tín hiệu và nhắc việc; mọi quyết định nhân sự vẫn do con người thực hiện.' },
      { q: 'AI có nhận danh sách người nghỉ việc không?', a: 'Không. Khi bật báo cáo AI, mô hình chỉ nhận số liệu tổng hợp, không có tên hay mã nhân viên.' },
    ],
  },

  'hr.profile': {
    summary: 'Rà hồ sơ nhân viên mỗi ngày: thiếu thông tin bắt buộc, giấy tờ sắp hết hạn, trùng số CCCD, quá hạn thử việc chưa có kết luận.',
    who: 'Bộ phận nhân sự và quản lý trực tiếp của nhân viên',
    reads: ['Hồ sơ nhân viên đang làm việc', 'Giấy tờ tuỳ thân và hạn hiệu lực', 'Ngày kết thúc thử việc'],
    checks: [
      'Hồ sơ thiếu trường bắt buộc',
      'Giấy tờ đã hết hạn hoặc sẽ hết hạn trong 60 ngày',
      'Hai hồ sơ trùng số CCCD',
      'Thử việc đã quá ngày kết thúc mà chưa có kết luận',
    ],
    proposes: ['Nhắc nhân viên bổ sung thông tin hoặc giấy tờ', 'Báo quản lý trực tiếp về thử việc quá hạn'],
    result: ['Danh sách hồ sơ cần xử lý theo loại vấn đề', 'Đề xuất nhắc việc chờ duyệt (hoặc tự gửi ở chế độ Tự động)'],
    example: [
      'Dữ liệu minh hoạ: agent Tuyển dụng báo có 3 người mới vừa nhận việc.',
      'Agent Hồ sơ chạy tiếp và thấy 2 người chưa có số tài khoản ngân hàng và ngày cấp CCCD.',
      'Agent tạo đề xuất nhắc từng nhân viên bổ sung trên trang Hồ sơ của tôi.',
      'HR duyệt; nhân viên nhận thông báo, cập nhật và gửi duyệt hồ sơ.',
    ],
    shot: 'aiProposals',
  },

  'hr.contract': {
    summary: 'Theo dõi hợp đồng lao động: sắp hết hạn, đã hết hạn mà vẫn làm việc, chưa có hợp đồng, hợp đồng nháp đã đến ngày bắt đầu, hợp đồng chồng thời gian.',
    who: 'Bộ phận nhân sự và quản lý trực tiếp',
    reads: ['Hợp đồng và phụ lục đang hiệu lực', 'Trạng thái làm việc của nhân viên', 'Hợp đồng đang ở trạng thái nháp'],
    checks: [
      'Hợp đồng hết hạn trong 30 ngày tới',
      'Hợp đồng đã hết hạn quá 7 ngày nhưng nhân viên vẫn đang làm việc',
      'Nhân viên đang làm việc không có hợp đồng',
      'Hợp đồng nháp đã đến ngày bắt đầu; hai hợp đồng chồng thời gian',
    ],
    proposes: ['Báo quản lý trực tiếp để quyết định gia hạn hoặc chấm dứt'],
    result: ['Danh sách hợp đồng cần xử lý sắp theo ngày hết hạn', 'Tín hiệu chuyển sang agent Chấm công và agent Bảo hiểm'],
    example: [
      'Dữ liệu minh hoạ: 4 hợp đồng xác định thời hạn hết hạn trong tháng tới.',
      'Agent Hợp đồng tạo 4 đề xuất báo quản lý trực tiếp.',
      'Một hợp đồng đã hết hạn 10 ngày nhưng nhân viên vẫn chấm công – agent đánh dấu mức ưu tiên cao.',
      'HR duyệt gửi thông báo và lập phụ lục gia hạn qua quy trình duyệt thông thường.',
    ],
    faq: [
      { q: 'Agent có tự gia hạn hợp đồng không?', a: 'Không. Agent không tạo, sửa hay ký hợp đồng; chỉ báo cho người có trách nhiệm.' },
      { q: 'Ngưỡng 30 ngày có đổi được không?', a: 'Có. Số ngày cảnh báo trước và số ngày ân hạn là tham số của agent do quản trị cấu hình.' },
    ],
  },

  'att.timesheet': {
    summary: 'Rà dữ liệu chấm công 7 ngày gần nhất: thiếu giờ quét, vắng không đơn, có giờ quét nhưng không có lịch, làm ngày nghỉ chưa có phiếu tăng ca.',
    who: 'Nhân viên, quản lý trực tiếp và bộ phận chấm công',
    reads: ['Lịch làm việc đã công bố', 'Giờ quét từ GPS, WiFi, máy chấm công', 'Đơn nghỉ, công tác, tăng ca đã duyệt'],
    checks: [
      'Ngày có ca nhưng thiếu giờ vào hoặc giờ ra',
      'Vắng mặt không có đơn',
      'Có giờ quét nhưng không có lịch làm việc',
      'Chấm công ngày nghỉ nhưng chưa có phiếu tăng ca',
    ],
    proposes: ['Nhắc nhân viên tạo đơn bổ sung công hoặc đơn nghỉ', 'Báo quản lý về nhân viên vắng không đơn'],
    result: ['Danh sách lỗi dữ liệu cần xử lý trước kỳ chốt công', 'Đề xuất nhắc việc theo từng nhân viên'],
    example: [
      'Dữ liệu minh hoạ: tuần qua có 12 ngày công thiếu giờ ra ở một cửa hàng.',
      'Agent Chấm công nhóm theo nhân viên và tạo đề xuất nhắc bổ sung công.',
      'Ở chế độ Tự động, nhắc nhân viên được gửi ngay vì là hành động nội bộ rủi ro thấp.',
      'Nhân viên tạo đơn bổ sung công trên điện thoại; quản lý duyệt; bảng công tự cập nhật.',
    ],
    shot: 'timesheet',
  },

  'att.leave': {
    summary: 'Theo dõi nghỉ phép: đơn chờ duyệt lâu, đơn đã đến ngày nghỉ mà chưa duyệt, số dư phép âm, đơn vị vắng quá nhiều người cùng lúc.',
    who: 'Người duyệt đơn, quản lý đơn vị và bộ phận nhân sự',
    reads: ['Đơn nghỉ phép và trạng thái duyệt', 'Số dư phép năm', 'Quân số đơn vị và lịch nghỉ 14 ngày tới'],
    checks: [
      'Đơn chờ duyệt quá 2 ngày',
      'Đơn đã đến ngày nghỉ nhưng chưa được duyệt',
      'Nhân viên có số dư phép âm',
      'Đơn vị có từ 30% quân số trở lên nghỉ cùng ngày (đơn vị từ 4 người)',
    ],
    proposes: ['Nhắc người duyệt xử lý đơn', 'Báo quản lý về ngày đơn vị thiếu người'],
    result: ['Danh sách đơn cần xử lý gấp', 'Cảnh báo các ngày đơn vị có nguy cơ thiếu người'],
    example: [
      'Dữ liệu minh hoạ: dịp nghỉ lễ sắp tới, 5 trên 12 nhân viên một phòng đã xin nghỉ cùng ngày.',
      'Agent Nghỉ phép phát hiện đơn vị vắng quá 30% và 2 đơn chờ duyệt đã 3 ngày.',
      'Agent tạo đề xuất báo trưởng phòng và nhắc người duyệt.',
      'Trưởng phòng sắp xếp lại lịch trước khi duyệt.',
    ],
  },

  'pay.payroll': {
    summary: 'Rà bảng lương nháp trước khi chốt: dòng lỗi công thức, thực lĩnh âm, thiếu tài khoản ngân hàng, lương biến động lớn, phản ánh phiếu lương chưa trả lời.',
    who: 'Bộ phận tiền lương (C&B)',
    reads: ['Bảng lương nháp kỳ hiện tại và kỳ trước', 'Thông tin ngân hàng của nhân viên', 'Phản ánh phiếu lương của nhân viên'],
    checks: [
      'Dòng có lỗi công thức hoặc lỗi dữ liệu',
      'Thực lĩnh âm',
      'Nhân viên chưa có tài khoản ngân hàng',
      'Tổng thu nhập thay đổi trên 30% so với kỳ trước',
      'Phản ánh phiếu lương chưa trả lời quá 3 ngày',
    ],
    proposes: ['Báo người phụ trách tiền lương về các dòng cần kiểm tra', 'Nhắc trả lời phản ánh phiếu lương'],
    result: ['Danh sách dòng lương cần kiểm tra trước khi chốt', 'Thông báo không chứa số tiền'],
    example: [
      'Dữ liệu minh hoạ: bảng lương nháp tháng có 3 dòng lỗi công thức và 1 nhân viên có thu nhập tăng hơn 30%.',
      'Agent Lương & C&B tạo đề xuất báo người phụ trách tiền lương, không ghi số tiền trong thông báo.',
      'Người phụ trách mở bảng lương, sửa công thức và kiểm tra khoản thưởng phát sinh.',
      'Sau khi hết lỗi, bảng lương được chốt theo quy trình duyệt thông thường.',
    ],
    shot: 'payrollAudit',
    faq: [
      { q: 'Agent có tự sửa hay tính lại bảng lương không?', a: 'Không. Agent không đổi công thức, không tính lại, không chốt và không chi lương; chỉ báo các dòng cần kiểm tra.' },
      { q: 'Số tiền lương có bị gửi trong thông báo hoặc cho AI không?', a: 'Không. Thông báo của agent không chứa số tiền; báo cáo AI chỉ nhận số liệu tổng hợp.' },
    ],
  },

  'ins.insurance': {
    summary: 'Gợi ý nghiệp vụ BHXH từ biến động nhân sự: người mới, nghỉ việc, đổi lương, thai sản, đi làm lại, nghỉ không lương, nghỉ ốm, thiếu số sổ BHXH.',
    who: 'Bộ phận phụ trách bảo hiểm',
    reads: ['Biến động nhân sự trong tháng', 'Quá trình tham gia bảo hiểm', 'Đơn nghỉ không lương, nghỉ ốm, thai sản'],
    checks: [
      'Người mới chưa báo tăng; người nghỉ việc chưa báo giảm',
      'Lương thay đổi khác mức đang đóng',
      'Nghỉ thai sản, đi làm lại sau thai sản',
      'Nghỉ không lương dài ngày, nghỉ ốm; nhân viên chưa có số sổ BHXH',
    ],
    proposes: ['Không tạo hành động – chỉ báo cáo để người phụ trách lập hồ sơ kê khai'],
    result: ['Danh sách nghiệp vụ cần lập trong tháng theo loại', 'Tín hiệu từ agent Hợp đồng được gộp vào cùng kỳ'],
    example: [
      'Dữ liệu minh hoạ: tháng này có 6 người mới, 2 người nghỉ việc và 1 người điều chỉnh lương.',
      'Agent Bảo hiểm liệt kê 6 báo tăng, 2 báo giảm và 1 điều chỉnh mức đóng cần lập.',
      'Người phụ trách mở phân hệ Bảo hiểm, chọn các gợi ý và lập hồ sơ kê khai theo đợt.',
    ],
    shot: 'insuranceDeclaration',
  },

  'tax.pit': {
    summary: 'Rà dữ liệu thuế TNCN: thiếu hoặc sai MST, CCCD, người phụ thuộc có vấn đề, tờ khai sắp đến hạn, quá hạn, chính sách thuế chưa được xác minh.',
    who: 'Bộ phận tiền lương / kế toán thuế',
    reads: ['Hồ sơ thuế và người phụ thuộc', 'Lịch kỳ kê khai và trạng thái tờ khai', 'Chính sách thuế đang dùng'],
    checks: [
      'Thiếu hoặc sai mã số thuế, thiếu CCCD',
      'Người phụ thuộc thiếu thông tin hoặc khai trùng',
      'Tờ khai đến hạn trong 10 ngày, đã quá hạn hoặc cần chú ý',
      'Chính sách thuế đang ở trạng thái chưa xác minh',
    ],
    proposes: ['Nhắc nhân viên bổ sung MST hoặc thông tin người phụ thuộc', 'Báo người phụ trách về tờ khai sắp đến hạn'],
    result: ['Danh sách hồ sơ thuế cần bổ sung', 'Nhắc hạn kê khai theo kỳ'],
    example: [
      'Dữ liệu minh hoạ: tờ khai quý sắp đến hạn trong 8 ngày, 4 nhân viên chưa có MST.',
      'Agent Thuế TNCN tạo đề xuất nhắc 4 nhân viên bổ sung và báo người phụ trách về hạn nộp.',
      'Agent cũng cảnh báo bảng giảm trừ đang dùng ở trạng thái chưa xác minh để kế toán đối chiếu văn bản hiện hành.',
    ],
  },

  'rec.recruitment': {
    summary: 'Theo dõi tuyển dụng: vị trí quá hạn, tuyển chậm, hồ sơ quá thời hạn xử lý, phỏng vấn chưa có kết quả, offer sắp hết hạn, lỗi nhận hồ sơ.',
    who: 'Đội tuyển dụng và quản lý có nhu cầu tuyển',
    reads: ['Vị trí và chiến dịch tuyển dụng', 'Trạng thái ứng viên theo từng bước', 'Lịch phỏng vấn, offer, nhật ký nhận hồ sơ'],
    checks: [
      'Vị trí đã quá hạn tuyển hoặc tiến độ chậm',
      'Hồ sơ quá thời hạn xử lý của bước hiện tại',
      'Phỏng vấn đã diễn ra nhưng chưa có kết quả',
      'Offer hết hạn trong 2 ngày hoặc đã hết hạn; lỗi khi nhận hồ sơ từ email / feed',
    ],
    proposes: ['Nhắc người tuyển dụng xử lý hồ sơ', 'Báo quản lý về vị trí chậm tiến độ'],
    result: ['Danh sách việc tuyển dụng cần xử lý – không dùng tên ứng viên', 'Tín hiệu chuyển sang agent Hồ sơ khi có người nhận việc'],
    example: [
      'Dữ liệu minh hoạ: 1 vị trí kinh doanh đã quá hạn tuyển 2 tuần, 9 hồ sơ chưa được xem quá thời hạn.',
      'Agent Tuyển dụng tạo đề xuất nhắc người tuyển dụng và báo trưởng phòng có nhu cầu.',
      'Người tuyển dụng sàng lọc trên Kanban và hẹn phỏng vấn.',
    ],
    shot: 'recruitmentPipeline',
  },

  'el.training': {
    summary: 'Theo dõi đào tạo: khoá học bắt buộc quá hạn, sắp đến hạn trong 3 ngày, học viên không hoạt động 14 ngày.',
    who: 'Nhân viên được giao học và quản lý trực tiếp',
    reads: ['Ghi danh và hạn hoàn thành khoá học', 'Tiến độ học', 'Lần hoạt động gần nhất của học viên'],
    checks: ['Ghi danh đã quá hạn hoàn thành', 'Khoá học đến hạn trong 3 ngày', 'Học viên không hoạt động 14 ngày'],
    proposes: ['Nhắc nhân viên hoàn thành khoá học', 'Báo quản lý về nhân viên quá hạn'],
    result: ['Danh sách học viên cần nhắc theo khoá học', 'Tín hiệu chuyển sang agent KPI trong chuỗi agent'],
    example: [
      'Dữ liệu minh hoạ: khoá an toàn lao động bắt buộc còn 3 ngày đến hạn, 15 người chưa hoàn thành.',
      'Agent Đào tạo tạo đề xuất nhắc 15 người; ở chế độ Tự động nhắc được gửi ngay.',
      'Sau hạn, những người còn lại được báo cho quản lý trực tiếp.',
    ],
    shot: 'trainingReport',
  },

  'kpi.scorecard': {
    summary: 'Theo dõi kỳ KPI: chỉ tiêu có nguy cơ không đạt, thiếu số liệu thực tế, giao KPI trễ, tự đánh giá trễ, quản lý đánh giá trễ.',
    who: 'Nhân viên, quản lý trực tiếp và bộ phận phụ trách đánh giá',
    reads: ['Phiếu KPI kỳ hiện tại', 'Số liệu thực tế đã cập nhật', 'Lịch các mốc của kỳ đánh giá'],
    checks: ['Chỉ tiêu có nguy cơ không đạt', 'Chỉ tiêu chưa có số liệu thực tế', 'Giao KPI trễ, tự đánh giá trễ, quản lý đánh giá trễ'],
    proposes: ['Nhắc nhân viên cập nhật số liệu hoặc tự đánh giá', 'Nhắc quản lý hoàn thành đánh giá'],
    result: ['Danh sách phiếu KPI cần xử lý theo mốc', 'Tín hiệu chuyển sang agent OKR'],
    example: [
      'Dữ liệu minh hoạ: còn 5 ngày đến hạn tự đánh giá, 20 phiếu chưa có số liệu thực tế.',
      'Agent KPI tạo đề xuất nhắc nhân viên cập nhật số liệu.',
      'Sau mốc tự đánh giá, agent nhắc các quản lý còn chưa đánh giá.',
    ],
    shot: 'kpiScorecard',
    faq: [{ q: 'Agent KPI có chấm điểm hay xếp loại không?', a: 'Không. Agent không chấm điểm, không xếp loại, không duyệt; chỉ nhắc các mốc và chỉ tiêu cần chú ý.' }],
  },

  'okr.objective': {
    summary: 'Theo dõi OKR: kết quả then chốt có nguy cơ hoặc lâu chưa cập nhật, mục tiêu thiếu người phụ trách, mục tiêu hoặc sáng kiến trễ hạn.',
    who: 'Người phụ trách mục tiêu và quản lý',
    reads: ['Mục tiêu và kết quả then chốt của chu kỳ', 'Lịch sử check-in', 'Sáng kiến và hạn hoàn thành'],
    checks: ['KR có nguy cơ không đạt', 'KR lâu chưa được check-in', 'Mục tiêu thiếu người phụ trách', 'Mục tiêu hoặc sáng kiến trễ hạn'],
    proposes: ['Nhắc người phụ trách check-in', 'Báo quản lý về mục tiêu trễ hạn hoặc thiếu người phụ trách'],
    result: ['Danh sách mục tiêu cần chú ý trong chu kỳ'],
    example: [
      'Dữ liệu minh hoạ: giữa quý, 6 KR chưa được check-in 3 tuần.',
      'Agent OKR tạo đề xuất nhắc người phụ trách cập nhật tiến độ.',
      'Một mục tiêu phòng ban chưa có người phụ trách được báo cho trưởng phòng.',
    ],
    shot: 'okrCheckin',
  },

  'wrk.hrtask': {
    summary: 'Biến phát hiện cần xử lý của các agent thành công việc có người phụ trách, theo dõi việc quá hạn và việc có nguồn đã được xử lý xong.',
    who: 'Bộ phận nhân sự và người được giao việc',
    reads: ['Phát hiện còn mở của các agent', 'Công việc HR do agent đề xuất', 'Trạng thái nguồn gốc của từng việc'],
    checks: [
      'Phát hiện tồn quá 3 ngày cần thành công việc',
      'Công việc HR đã quá hạn',
      'Công việc có nguồn gốc đã được xử lý xong hoặc không còn',
    ],
    proposes: ['Tạo công việc (tối đa 20 việc mỗi lần chạy) – luôn chờ người duyệt, kể cả ở chế độ Tự động', 'Nhắc người được giao việc quá hạn'],
    result: ['Công việc có người phụ trách và hạn xử lý trong phân hệ Công việc', 'Danh sách việc có thể đóng'],
    example: [
      'Dữ liệu minh hoạ: 8 phát hiện về hợp đồng và hồ sơ đã mở 4 ngày chưa ai xử lý.',
      'Agent Công việc HR đề xuất tạo 8 công việc giao cho chuyên viên phụ trách.',
      'HR duyệt; công việc xuất hiện trong "Việc của tôi" với hạn xử lý.',
      'Khi hợp đồng được gia hạn, agent báo công việc tương ứng có thể đóng.',
    ],
    shot: 'tasks',
  },

  'dms.knowledge': {
    summary: 'Theo dõi tài liệu và văn bản: tài liệu sắp hết hiệu lực, đến hạn lưu trữ, văn bản đến quá hạn xử lý, hợp đồng kinh tế sắp hết hạn, nghĩa vụ đến hạn.',
    who: 'Người phụ trách văn thư, tài liệu và hợp đồng',
    reads: ['Tài liệu có ngày hết hiệu lực', 'Thời hạn lưu trữ', 'Văn bản đến, hợp đồng kinh tế và nghĩa vụ'],
    checks: ['Tài liệu sắp hết hiệu lực', 'Tài liệu đến hạn lưu trữ / xem xét tiêu huỷ', 'Văn bản đến quá hạn xử lý', 'Hợp đồng kinh tế sắp hết hạn; nghĩa vụ đến hạn hoặc quá hạn'],
    proposes: ['Nhắc người xử lý văn bản quá hạn', 'Báo người phụ trách hợp đồng về nghĩa vụ đến hạn'],
    result: ['Danh sách tài liệu, văn bản, hợp đồng cần chú ý'],
    example: [
      'Dữ liệu minh hoạ: 2 văn bản đến đã quá hạn xử lý, 1 hợp đồng thuê văn phòng hết hạn trong 30 ngày.',
      'Agent Tài liệu & tri thức nhắc người được phân công xử lý văn bản.',
      'Người phụ trách hợp đồng nhận báo để chuẩn bị gia hạn.',
    ],
    shot: 'documents',
  },
};
