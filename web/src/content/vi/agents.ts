import type { AgentsContent } from '../types';
import { agentDetails } from './agentDetails';

/**
 * 14 AI Agent của HrOnline 2.0, chia 5 nhóm; mỗi agent thuộc đúng một nhóm. Danh mục hành động cố định trong mã nguồn:
 * nhắc nhân viên, báo quản lý, tạo công việc (luôn chờ duyệt). Không agent nào duyệt, ký, trả tiền, sửa lương / hợp đồng,
 * xoá dữ liệu hay gửi ra ngoài.
 */
export const agents: AgentsContent = {
  groups: [
    {
      title: 'Điều phối',
      lead: 'Nhìn toàn cảnh và biến phát hiện thành việc có người phụ trách.',
      agents: [
        {
          code: 'hr.master', icon: 'director', name: 'Giám đốc nhân sự AI', module: 'ai',
          short: 'Tổng hợp biến động nghỉ việc và tình trạng của cả hệ thống agent cho ban giám đốc.',
          trigger: 'Hằng ngày, sau agent Công việc HR, hoặc chạy tay',
          does: ['Cảnh báo tỷ lệ nghỉ việc tháng và đơn vị nghỉ việc cao', 'Theo dõi tỷ lệ nghỉ trong thời gian đầu', 'Nhắc đề xuất chờ duyệt quá hạn, agent chạy lỗi'],
          never: 'Không ra quyết định nhân sự, không duyệt thay người phụ trách.',
        },
        {
          code: 'wrk.hrtask', icon: 'task', name: 'Agent Công việc HR', module: 'tasks',
          short: 'Biến phát hiện tồn đọng của các agent thành công việc có người phụ trách và hạn xử lý.',
          trigger: 'Hằng ngày theo lịch, hoặc chạy tay',
          does: ['Đề xuất tạo công việc cho phát hiện tồn quá 3 ngày', 'Nhắc việc HR quá hạn', 'Báo việc có nguồn gốc đã được xử lý xong'],
          never: 'Không tự tạo công việc: đề xuất tạo việc luôn chờ người duyệt, kể cả ở chế độ Tự động.',
        },
      ],
    },
    {
      title: 'Hồ sơ & hợp đồng',
      lead: 'Giữ dữ liệu nhân sự đầy đủ và hợp đồng luôn đúng hạn.',
      agents: [
        {
          code: 'hr.profile', icon: 'profile', name: 'Agent Hồ sơ', module: 'core-hr',
          short: 'Rà hồ sơ thiếu thông tin, giấy tờ sắp hết hạn, trùng CCCD, thử việc quá hạn.',
          trigger: 'Hằng ngày, hoặc khi agent Tuyển dụng báo có người mới',
          does: ['Phát hiện hồ sơ thiếu trường bắt buộc', 'Cảnh báo giấy tờ hết hạn trong 60 ngày và trùng CCCD', 'Báo thử việc quá hạn chưa kết luận'],
          never: 'Không tự sửa hồ sơ nhân viên.',
        },
        {
          code: 'hr.contract', icon: 'contract', name: 'Agent Hợp đồng', module: 'core-hr',
          short: 'Theo dõi hợp đồng sắp hết hạn, hết hạn vẫn làm việc, thiếu hợp đồng, chồng thời gian.',
          trigger: 'Hằng ngày, sau agent Hồ sơ',
          does: ['Cảnh báo hợp đồng hết hạn trong 30 ngày', 'Phát hiện nhân viên làm việc khi hợp đồng đã hết hạn hoặc chưa có hợp đồng', 'Báo hợp đồng nháp đã đến ngày bắt đầu'],
          never: 'Không tạo, gia hạn, ký hay chấm dứt hợp đồng.',
        },
      ],
    },
    {
      title: 'Công, phép & lương',
      lead: 'Bắt lỗi trước kỳ chốt công và trước khi chốt lương.',
      agents: [
        {
          code: 'att.timesheet', icon: 'clock', name: 'Agent Chấm công', module: 'attendance',
          short: 'Rà 7 ngày công gần nhất: thiếu giờ quét, vắng không đơn, không có lịch, làm ngày nghỉ.',
          trigger: 'Hằng ngày, sau agent Hợp đồng',
          does: ['Phát hiện thiếu giờ vào / ra', 'Phát hiện vắng không đơn và có giờ quét nhưng không có lịch', 'Báo chấm công ngày nghỉ chưa có phiếu tăng ca'],
          never: 'Không sửa giờ quét, không chốt công.',
        },
        {
          code: 'att.leave', icon: 'leave', name: 'Agent Nghỉ phép', module: 'requests',
          short: 'Theo dõi đơn chờ duyệt lâu, số dư phép âm và đơn vị vắng quá nhiều người.',
          trigger: 'Hằng ngày, sau agent Chấm công',
          does: ['Nhắc đơn chờ duyệt quá 2 ngày hoặc đã đến ngày nghỉ', 'Phát hiện số dư phép âm', 'Cảnh báo đơn vị vắng từ 30% quân số trong 14 ngày tới'],
          never: 'Không duyệt hay từ chối đơn nghỉ.',
        },
        {
          code: 'pay.payroll', icon: 'payroll', name: 'Agent Lương & C&B', module: 'payroll',
          short: 'Rà bảng lương nháp: lỗi dòng, thực lĩnh âm, thiếu tài khoản, biến động lớn, phản ánh tồn.',
          trigger: 'Hằng ngày, sau agent Hợp đồng',
          does: ['Báo dòng lỗi công thức và thực lĩnh âm', 'Cảnh báo thu nhập thay đổi trên 30% so với kỳ trước', 'Nhắc phản ánh phiếu lương chưa trả lời'],
          never: 'Không đổi công thức, không tính lại, không chốt, không chi lương; thông báo không chứa số tiền.',
        },
      ],
    },
    {
      title: 'Bảo hiểm & thuế',
      lead: 'Không sót nghiệp vụ bảo hiểm, không trễ hạn kê khai thuế.',
      agents: [
        {
          code: 'ins.insurance', icon: 'insurance', name: 'Agent Bảo hiểm', module: 'insurance-tax',
          short: 'Gợi ý báo tăng, báo giảm, điều chỉnh và chế độ BHXH từ biến động nhân sự.',
          trigger: 'Hằng ngày, sau agent Hợp đồng',
          does: ['Liệt kê người mới chưa báo tăng, người nghỉ chưa báo giảm', 'Phát hiện lương khác mức đóng', 'Báo thai sản, đi làm lại, nghỉ dài, thiếu số sổ BHXH'],
          never: 'Không lập, ký hay nộp hồ sơ bảo hiểm.',
        },
        {
          code: 'tax.pit', icon: 'tax', name: 'Agent Thuế TNCN', module: 'insurance-tax',
          short: 'Rà MST, CCCD, người phụ thuộc và hạn kê khai thuế TNCN.',
          trigger: 'Hằng ngày, sau agent Lương & C&B',
          does: ['Phát hiện thiếu / sai MST, CCCD và người phụ thuộc có vấn đề', 'Nhắc tờ khai đến hạn trong 10 ngày hoặc quá hạn', 'Cảnh báo chính sách thuế chưa được xác minh'],
          never: 'Không tính lại thuế, không lập hay nộp tờ khai.',
        },
      ],
    },
    {
      title: 'Tài năng & tri thức',
      lead: 'Giữ nhịp tuyển dụng, đào tạo, mục tiêu và tài liệu.',
      agents: [
        {
          code: 'rec.recruitment', icon: 'recruit', name: 'Agent Tuyển dụng', module: 'recruitment',
          short: 'Theo dõi vị trí chậm, hồ sơ quá hạn xử lý, phỏng vấn thiếu kết quả, offer sắp hết hạn.',
          trigger: 'Hằng ngày, hoặc chạy tay',
          does: ['Cảnh báo vị trí quá hạn hoặc tuyển chậm', 'Nhắc hồ sơ quá thời hạn xử lý và phỏng vấn chưa có kết quả', 'Báo offer hết hạn trong 2 ngày và lỗi nhận hồ sơ'],
          never: 'Không loại hay chọn ứng viên; không dùng tên ứng viên trong báo cáo.',
        },
        {
          code: 'el.training', icon: 'training', name: 'Agent Đào tạo', module: 'training',
          short: 'Nhắc khoá học bắt buộc quá hạn, sắp đến hạn và học viên không hoạt động.',
          trigger: 'Hằng ngày, sau agent Lương & C&B',
          does: ['Nhắc ghi danh quá hạn và đến hạn trong 3 ngày', 'Phát hiện học viên không hoạt động 14 ngày'],
          never: 'Không tự ghi danh, không chấm bài, không cấp chứng nhận.',
        },
        {
          code: 'kpi.scorecard', icon: 'kpi', name: 'Agent KPI', module: 'performance',
          short: 'Theo dõi chỉ tiêu có nguy cơ, thiếu số liệu và các mốc đánh giá bị trễ.',
          trigger: 'Hằng ngày, sau agent Đào tạo',
          does: ['Cảnh báo chỉ tiêu có nguy cơ không đạt', 'Nhắc cập nhật số liệu thực tế', 'Nhắc giao KPI, tự đánh giá và quản lý đánh giá trễ'],
          never: 'Không chấm điểm, không xếp loại, không duyệt kết quả.',
        },
        {
          code: 'okr.objective', icon: 'okr', name: 'Agent OKR', module: 'performance',
          short: 'Theo dõi KR có nguy cơ hoặc lâu chưa check-in, mục tiêu thiếu người phụ trách hoặc trễ hạn.',
          trigger: 'Hằng ngày, sau agent KPI',
          does: ['Nhắc check-in KR lâu chưa cập nhật', 'Cảnh báo KR có nguy cơ', 'Báo mục tiêu thiếu người phụ trách, mục tiêu và sáng kiến trễ hạn'],
          never: 'Không sửa mục tiêu, không cập nhật tiến độ thay người phụ trách.',
        },
        {
          code: 'dms.knowledge', icon: 'knowledge', name: 'Agent Tài liệu & tri thức', module: 'documents',
          short: 'Theo dõi tài liệu hết hiệu lực, hạn lưu trữ, văn bản đến quá hạn, hợp đồng kinh tế và nghĩa vụ đến hạn.',
          trigger: 'Hằng ngày, hoặc chạy tay',
          does: ['Cảnh báo tài liệu sắp hết hiệu lực và đến hạn lưu trữ', 'Nhắc văn bản đến quá hạn xử lý', 'Báo hợp đồng kinh tế sắp hết hạn, nghĩa vụ đến hạn'],
          never: 'Không xoá, tiêu huỷ hay chia sẻ tài liệu.',
        },
      ],
    },
  ],
  details: agentDetails,
};
