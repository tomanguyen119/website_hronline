// Trang “Tài liệu miễn phí”: nội dung các checklist tải về (được dựng thành PDF có thương hiệu bằng scripts/build-resources.mjs).
// Nội dung mang tính thực hành, không quảng cáo; dòng nhắc đến HROnline trong `note` chỉ nêu chức năng có thật trong HrOnline 2.0.
export const resources = {
  metaTitle: 'Tài liệu miễn phí cho HR và doanh nghiệp | HROnline',
  metaDescription: 'Tải miễn phí checklist chuyển đổi số nhân sự và checklist tuân thủ tiền lương – BHXH – thuế TNCN, viết riêng cho doanh nghiệp Việt Nam.',
  eyebrow: 'Tài liệu',
  title: 'Tài liệu miễn phí cho bộ phận nhân sự',
  lead: 'Các checklist thực hành giúp HR tự đánh giá mức độ sẵn sàng số hóa và rà soát quy trình tính lương hằng tháng. Dùng được ngay, dù bạn đang làm bằng Excel hay bằng phần mềm.',

  items: {
    'hr-digital-checklist': {
      title: 'Checklist chuyển đổi số quản trị nhân sự',
      summary: '36 đầu việc trong 6 nhóm: mục tiêu, dữ liệu nhân sự, chấm công, quy trình duyệt, phân quyền – bảo mật và đào tạo – để số hóa nhân sự không bị bỏ dở giữa chừng.',
      intro: 'Dự án số hóa nhân sự thường gặp khó không phải vì phần mềm, mà vì dữ liệu chưa sạch, quy trình chưa thống nhất và thiếu người chủ trì. Checklist này giúp HR và ban điều hành tự đánh giá trước khi chọn và triển khai hệ thống. Mục nào còn trống nên có người phụ trách và hạn hoàn thành.',
      sections: [
        { title: '1. Mục tiêu và phạm vi', items: [
          'Đã ghi rõ 3–5 vấn đề cần giải quyết (ví dụ: bảng công sai, duyệt đơn chậm, lương tính tay).',
          'Đã chọn các nghiệp vụ triển khai trước và các nghiệp vụ để giai đoạn sau.',
          'Có chỉ số đo được kết quả (thời gian chốt công, số lần sửa bảng lương, thời gian duyệt đơn).',
          'Ban giám đốc đồng ý phạm vi, ngân sách và mốc thời gian.',
          'Đã chọn hình thức triển khai: On Cloud (HROnline vận hành hạ tầng) hay On Premise (cài trên máy chủ riêng).',
          'Có người chủ trì phía doanh nghiệp đủ quyền ra quyết định.',
        ] },
        { title: '2. Dữ liệu nhân sự', items: [
          'Danh sách nhân viên đang làm việc có mã nhân viên duy nhất, không trùng lặp.',
          'Sơ đồ tổ chức, phòng ban, chức danh được cập nhật và thống nhất tên gọi.',
          'Hợp đồng lao động, phụ lục còn hiệu lực đã được thống kê đầy đủ.',
          'Thông tin BHXH, mã số thuế, người phụ thuộc đã đối chiếu với hồ sơ gốc.',
          'Đã quy định ai được sửa dữ liệu nào sau khi đưa lên hệ thống.',
          'Có mẫu nhập liệu chuẩn (Excel) và đã thử nhập một phòng ban.',
        ] },
        { title: '3. Chấm công và ca làm việc', items: [
          'Đã liệt kê các ca làm việc, ca qua đêm, ca gãy và quy tắc làm tròn giờ.',
          'Đã chọn hình thức chấm công cho từng nhóm: máy chấm công, GPS, Wi-Fi hay kết hợp.',
          'Quy định đi muộn, về sớm, quên chấm công được viết thành văn bản.',
          'Đã xác định cách tính tăng ca theo ngày thường, ngày nghỉ, ngày lễ.',
          'Có quy trình chốt công hằng tháng và người chịu trách nhiệm xác nhận.',
          'Đã chạy thử song song một kỳ công để so với cách làm cũ.',
        ] },
        { title: '4. Đơn từ và quy trình duyệt', items: [
          'Đã liệt kê các loại đơn: nghỉ phép, tăng ca, bổ sung công, công tác, đổi ca.',
          'Mỗi loại đơn có người duyệt theo cấp và người thay thế khi vắng mặt.',
          'Đã thống nhất hạn duyệt và cách xử lý đơn quá hạn.',
          'Quy định số ngày phép năm, phép tồn và cách cộng dồn được mô tả rõ.',
          'Nhân viên biết gửi đơn qua điện thoại và theo dõi trạng thái.',
          'Đơn đã duyệt được nối thẳng vào bảng công, không nhập lại tay.',
        ] },
        { title: '5. Phân quyền và bảo mật', items: [
          'Đã xác định vai trò: quản trị, HR, quản lý trực tiếp, nhân viên.',
          'Mỗi vai trò chỉ xem dữ liệu trong phạm vi được giao (toàn công ty, phòng ban, cá nhân).',
          'Dữ liệu lương chỉ người có trách nhiệm được xem; việc xem được ghi nhật ký.',
          'Tài khoản quản trị bật xác thực hai lớp.',
          'Có quy trình khóa tài khoản khi nhân viên nghỉ việc.',
          'Đã có kế hoạch sao lưu và khôi phục dữ liệu.',
        ] },
        { title: '6. Đào tạo và vận hành chính thức', items: [
          'Có tài liệu hướng dẫn ngắn cho nhân viên và cho quản lý.',
          'HR được đào tạo đủ để tự cấu hình ca, đơn từ, mẫu biểu cơ bản.',
          'Có kênh hỗ trợ trong tuần đầu vận hành.',
          'Đã chọn ngày ngừng cách làm cũ và thông báo trước cho toàn công ty.',
          'Sau một tháng, đo lại các chỉ số đã đặt ở mục 1.',
          'Lên kế hoạch cho giai đoạn tiếp theo (tuyển dụng, đào tạo, KPI…).',
        ] },
      ],
      note: 'Không cần hoàn tất mọi mục trước khi bắt đầu, nhưng dữ liệu nhân sự, quy tắc chấm công và phân quyền nên được xử lý sớm. HROnline hỗ trợ nhập dữ liệu từ Excel, máy chấm công, quy trình duyệt nhiều cấp và phân quyền theo phạm vi dữ liệu.',
    },
    'payroll-compliance-checklist': {
      title: 'Checklist tuân thủ tiền lương – BHXH – thuế TNCN',
      summary: '30 đầu việc trong 5 nhóm, từ chốt dữ liệu đầu vào, tính lương, BHXH, thuế TNCN đến chi trả và lưu trữ – để mỗi kỳ lương đúng, đủ và kiểm tra lại được.',
      intro: 'Sai sót tiền lương ít khi đến từ công thức, mà từ dữ liệu đầu vào chưa chốt, thay đổi chính sách chưa cập nhật hoặc chỉnh tay không để lại dấu vết. Checklist này giúp HR và kế toán rà lại quy trình mỗi kỳ lương. Hãy đối chiếu với quy định pháp luật hiện hành và quy chế lương của doanh nghiệp.',
      sections: [
        { title: '1. Dữ liệu đầu vào', items: [
          'Bảng công đã chốt và được quản lý trực tiếp xác nhận trước khi tính lương.',
          'Đơn nghỉ phép, tăng ca, công tác trong kỳ đã được duyệt hết.',
          'Nhân viên mới, nghỉ việc, điều chỉnh lương trong kỳ đã được cập nhật.',
          'Các khoản phát sinh (thưởng, phạt, tạm ứng) có chứng từ và người duyệt.',
          'Mức lương tối thiểu vùng áp dụng đúng theo địa bàn làm việc.',
          'Phụ cấp được phân loại rõ khoản tính đóng BHXH và khoản không tính.',
        ] },
        { title: '2. Tính lương', items: [
          'Công thức lương được mô tả bằng văn bản và khớp với quy chế lương đã ban hành.',
          'Tăng ca được tính đúng hệ số theo ngày thường, ngày nghỉ, ngày lễ, ca đêm.',
          'Lương sản phẩm, hoa hồng (nếu có) được đối chiếu với số liệu nguồn.',
          'Mọi chỉnh sửa tay trên bảng lương đều ghi lý do và người sửa.',
          'Người kiểm tra bảng lương khác người lập bảng lương.',
          'So sánh tổng quỹ lương với kỳ trước và giải thích các chênh lệch lớn.',
        ] },
        { title: '3. Bảo hiểm xã hội', items: [
          'Danh sách tăng, giảm lao động tham gia BHXH được lập trong kỳ.',
          'Mức lương đóng BHXH đúng với hợp đồng và các khoản phụ cấp phải đóng.',
          'Tỷ lệ đóng của doanh nghiệp và người lao động được cập nhật theo quy định hiện hành.',
          'Hồ sơ chế độ ốm đau, thai sản được theo dõi và nộp đúng hạn.',
          'Số tiền khấu trừ trên phiếu lương khớp với số kê khai.',
          'Đối chiếu định kỳ với cơ quan BHXH, xử lý chênh lệch kịp thời.',
        ] },
        { title: '4. Thuế thu nhập cá nhân', items: [
          'Người phụ thuộc có hồ sơ đăng ký và còn hiệu lực trong kỳ.',
          'Thu nhập chịu thuế và các khoản được miễn, giảm được phân loại đúng.',
          'Áp dụng đúng biểu thuế lũy tiến cho lao động có hợp đồng từ 3 tháng trở lên và khấu trừ theo tỷ lệ cho trường hợp khác.',
          'Cam kết thu nhập (mẫu 08) được lưu cho người đủ điều kiện.',
          'Tờ khai thuế theo tháng hoặc quý được lập từ cùng dữ liệu bảng lương.',
          'Chuẩn bị dữ liệu quyết toán năm và ủy quyền quyết toán (nếu có).',
        ] },
        { title: '5. Chi trả và lưu trữ', items: [
          'Bảng lương được duyệt trước khi lập lệnh chi.',
          'Tệp chuyển khoản ngân hàng khớp với số thực lĩnh trên bảng lương.',
          'Nhân viên nhận phiếu lương chi tiết và có kênh phản hồi sai sót.',
          'Bảng lương đã chi được khóa; điều chỉnh sau đó đi qua kỳ truy thu, truy lĩnh.',
          'Dữ liệu lương chỉ người có trách nhiệm được xem, có ghi nhật ký truy cập.',
          'Hồ sơ lương, BHXH, thuế được lưu trữ theo thời hạn pháp luật quy định.',
        ] },
      ],
      note: 'Checklist mang tính tham khảo, không thay thế tư vấn pháp lý. HROnline hỗ trợ bảng lương theo công thức, lịch sử chỉnh sửa từng ô lương, khóa kỳ lương, kê khai BHXH, thuế TNCN và xuất tệp chuyển khoản ngân hàng.',
    },
  },
};

export type ResourcesContent = typeof resources;
