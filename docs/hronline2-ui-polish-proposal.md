# Đề xuất nâng cấp giao diện HrOnline 2.0 trước khi chụp ảnh cho website

Người đề xuất: phiên làm website hronline.vn (nhánh `claude/hronline-website`). Ngày 20/12/2026.

Phạm vi: repo `tomanguyen119/hronlinev2`, nhánh `claude/hronline-unified`, thư mục `web/`.

Mục tiêu: ảnh chụp hệ thống thật đặt trên website phải đủ đẹp để khách hàng doanh nghiệp tin và muốn mua. Ảnh hiện tại đúng chức năng và đủ dữ liệu. Vấn đề là các màn nghiệp vụ trông như màn quản trị cũ và không cùng ngôn ngữ thiết kế với trang Tổng quan.

Đề xuất chỉ sửa giao diện: token, khung trang và component dùng chung. Không đổi nghiệp vụ, API, quyền hay dữ liệu.

## 1. Vấn đề nhìn thấy trên ảnh hiện tại

1. **Hai ngôn ngữ thiết kế khác nhau.**
   - Trang Tổng quan (`/`) hiện đại: sidebar tím đậm, thẻ bo góc lớn, gradient, icon màu.
   - Các màn nghiệp vụ dùng một kiểu khác: bảng lương, chấm công, BHXH, đơn từ, quy trình duyệt, hồ sơ. Kiểu này gồm:
     - sidebar trắng chỉ có icon nhỏ
     - tiêu đề VIẾT HOA màu xanh
     - nút xanh #0079bf phẳng
     - thẻ KPI viền mảnh
   - Khi đặt cạnh nhau, khách có cảm giác hai sản phẩm khác nhau.
2. **Màu thương hiệu chưa khớp logo HROnline.** Logo dùng xanh `#286CB4` (chữ HR) và xanh ngọc `#00A498` (chữ ONLINE). Trong khi đó:
   - màn nghiệp vụ dùng `#0079bf`
   - trang chủ dùng tím `#6d5cf6`
   - mobile dùng gradient xanh sang tím
3. **Mật độ và chữ.** Bảng 12–13px, hàng 32px, tiêu đề cột viết hoa xám nhạt. Ảnh thu nhỏ trên website gần như không đọc được và trông nặng nề.
4. **Thẻ KPI và biểu đồ còn đơn điệu.**
   - Số to nhưng thiếu icon và nhãn xu hướng có màu.
   - Biểu đồ cột một màu, không có lưới hay nhãn giá trị, nhiều khoảng trắng.
   - Có tháng trống, ví dụ cột tháng 12 trống trong "Chi phí lương 12 tháng".
5. **Trang danh sách để thừa khoảng trắng.** Ví dụ Danh sách bảng lương chỉ có 3 thẻ ở nửa trái, phần còn lại trắng. Khi có ít dữ liệu, cần bố cục lưới hoặc thẻ to hơn.
6. **Trạng thái và nhãn chưa thống nhất.** Pill "Chờ duyệt" / "Đã duyệt" / "Từ chối" khác cỡ và khác màu giữa các màn.
7. **Quy trình duyệt chưa có màn "đẹp để khoe".**
   - Hộp duyệt mới chỉ là bảng.
   - Màn chi tiết đơn chưa có dòng thời gian duyệt trực quan: avatar người duyệt, trạng thái từng bước, bình luận, thời gian.
   - Trình thiết kế quy trình có node màu cam/xanh/hồng chưa cùng bảng màu.
8. **Hộp thoại và lớp phủ.** Modal trên nền xám đậm (phiếu lương, công thức lương) làm ảnh tối và mất ngữ cảnh.

## 2. Đề xuất cụ thể (theo thứ tự ưu tiên)

### P1 – Token thương hiệu và khung trang (`web/src/ui/tokens.css`, `color.ts`, `AppShell.tsx`)

- **Đổi `--primary` sang xanh logo `#286CB4`.** Giữ nguyên cơ chế `brandVars()` cho màu công ty và mùa lễ.
  - hover `#1F5794`
  - subtle `#EFF5FC`
  - text `#1F5794` (đạt 7:1)
- **Thêm accent thương hiệu `--brand-accent: #00A498`** (xanh ngọc ONLINE) cho điểm nhấn tích cực: tiến độ, "đã hoàn thành", highlight biểu đồ. Không đụng `--accent` tím hiện dùng cho trạng thái.
- **Một shell duy nhất cho mọi màn.**
  - Sidebar dùng chung kiểu của trang Tổng quan, đổi tím sang navy `#0B1B33`, mục đang chọn là pill `#286CB4`.
  - Thu gọn được về dạng icon, nhưng mặc định mở rộng ở màn ≥1440px để thấy tên menu.
  - Topbar giống Tổng quan: ô tìm kiếm bo tròn, avatar có tên.
- **Nền vùng nội dung `#F5F7FA`.** Thẻ trắng bo 12px, bóng mềm `0 1px 2px rgba(15,23,42,.05), 0 6px 20px -10px rgba(15,23,42,.16)`.
- **Font**: Inter (body) cùng Manrope hoặc Inter SemiBold cho tiêu đề. Bỏ tiêu đề trang VIẾT HOA, dùng chữ thường cỡ 22–24px, đậm 700.
- **Mobile.** `--m-grad` đổi thành `linear-gradient(115deg, #286CB4 0%, #1F5794 55%, #0B1B33 100%)`, điểm nhấn `#00A498`. Bỏ tím để đồng bộ logo.

### P2 – Component dùng chung (`ui/table.tsx`, `DataGrid.tsx`, `display.tsx`, `charts.tsx`, `status.ts`)

- **Bảng (chế độ "comfortable", mặc định ở màn ≥1280px):**
  - chữ 14px, hàng 44px
  - tiêu đề cột chữ thường đậm 600, màu `--text-muted`, nền `--surface-sunken`
  - zebra rất nhạt
  - cột số căn phải, dùng font chữ số đều (tabular-nums)
  - cột người có avatar chữ cái đầu tròn 28px kèm tên và mã NV ở dòng dưới
  - Giữ chế độ "compact" làm tuỳ chọn cho kế toán.
- **Thẻ KPI:**
  - icon trong ô tròn màu nhạt
  - số 28px đậm
  - nhãn xu hướng có mũi tên và màu (xanh tăng tốt, đỏ tăng xấu)
  - sparkline nhỏ 12 tháng ở góc
- **Biểu đồ:**
  - lưới ngang mờ
  - nhãn giá trị trên cột hoặc tooltip
  - cột chồng 2 màu `#286CB4` và `#00A498` thay vì xanh và xanh nhạt
  - bo góc đầu cột 4px
  - legend dạng chip
  - Biểu đồ phòng ban: thanh ngang có nhãn % và màu theo bảng `--viz`.
- **Status pill:** một component duy nhất, cao 24px, bo full, có chấm màu bên trái. Bảng màu cố định:
  - Chờ duyệt: vàng
  - Đã duyệt: xanh lá
  - Từ chối: đỏ
  - Nháp: xám
  - Đang xử lý: xanh dương
- **Danh sách ít dữ liệu:** lưới thẻ 3–4 cột co theo độ rộng thay vì cột trái. Khi rỗng thì có ảnh minh hoạ nhẹ và nút hành động.
- **Modal:** lớp phủ `rgb(15 23 42 / .35)` kèm blur 2px. Modal xem nhanh (phiếu lương, chi tiết đơn) nên chuyển thành drawer bên phải 560px để vẫn thấy ngữ cảnh.

### P3 – Màn "khoe" cho website (ưu tiên làm đẹp trước)

1. **Hộp duyệt (Việc cần duyệt):**
   - tab đếm số
   - thẻ đơn có avatar người gửi, loại đơn (icon màu), thời gian, số ngày hoặc số tiền, hạn xử lý
   - nút Duyệt / Từ chối ngay trên thẻ
   - chọn nhiều để duyệt hàng loạt
2. **Chi tiết đơn có dòng thời gian duyệt (component `Approval.tsx`):**
   - timeline dọc các bước, mỗi bước có avatar, tên, vai trò, trạng thái (✓ xanh / ⏳ vàng / ✕ đỏ), thời gian và bình luận trong bong bóng
   - bước hiện tại nổi bật
   - SLA còn lại
3. **Trình thiết kế quy trình:**
   - node bo 12px, màu theo loại: bắt đầu xanh ngọc, duyệt xanh `#286CB4`, điều kiện vàng, kết thúc navy
   - đường nối cong có mũi tên
   - minimap, lưới chấm nền
4. **Tổng quan lương / Tổng quan BHXH / Tổng quan thuế:** áp dụng thẻ KPI và biểu đồ mới, đủ 12 tháng.
5. **Báo cáo và phân tích:**
   - dashboard nhân sự: biến động, nghỉ việc, cơ cấu theo phòng ban, tuổi và giới tính, chi phí
   - đa dạng biểu đồ: donut, line, stacked bar, heatmap chấm công
6. **Hồ sơ nhân viên 360°:** ảnh bìa gradient thương hiệu, avatar lớn, các tab dạng pill, thẻ thông tin 2 cột.
7. **Bảng công tháng:** ô màu theo loại công có legend rõ, đánh dấu cuối tuần và ngày lễ.

### P4 – Chế độ chụp ảnh (tuỳ chọn, rất hữu ích)

Thêm `?demo=1` hoặc biến môi trường `VITE_SCREENSHOT=1`, chỉ bật ở môi trường demo:

- Ẩn badge số đỏ "99+" quá to, nút chat nổi và banner tải app.
- Giữ nguyên các cảnh báo nghiệp vụ trung thực như "tham số pháp lý chờ xác minh", nhưng hiển thị dạng gọn 1 dòng.

## 3. Dữ liệu demo

Bổ sung dữ liệu cho tenant demo:

- 12 tháng lịch sử lương, BHXH và thuế
- 150–300 nhân sự, 8–12 phòng ban, 3 chi nhánh
- đơn từ ở mọi trạng thái
- quy trình duyệt 3–4 bước có bình luận
- ứng viên ở mọi vòng
- khoá học có tiến độ
- KPI/OKR có điểm

Chỉ dùng tên và dữ liệu hư cấu.

## 4. Cách phối hợp

- Phiên hệ thống làm P1 → P2 → P3, push lên `claude/hronline-unified`.
- Phiên website kéo bản mới, chạy lại hệ thống và chụp lại toàn bộ ảnh (desktop 1600×1000 @2x, mobile 390×844 @3x).
- Kiểm tra cuối: không lỗi hiển thị, không lộ dữ liệu thật, tương phản đạt WCAG AA, `ui-lint` không cảnh báo.
