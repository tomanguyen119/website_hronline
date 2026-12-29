# Lịch nội dung & hẹn giờ xuất bản bài viết

## 1. Cách hẹn giờ xuất bản (đã có trong mã nguồn)

Mỗi bài viết là một tệp `web/src/content/articles/<key>.json` có trường `published` (YYYY-MM-DD).

- Khi build, bài có `published` **sau ngày build** sẽ **không** được đưa vào website, sitemap, danh sách bài liên quan hay chunk JavaScript.
- `npm run articles:sql` cũng bỏ qua các bài này, nên bảng `web.Article` không có bài chưa đến ngày.
- Ngày được so với biến môi trường `PUBLISH_DATE` (YYYY-MM-DD). Nếu không đặt biến này thì so với ngày hiện tại.

Quy trình đăng một đợt bài:

1. Viết bài JSON, đặt `published` = ngày muốn lên trang (ví dụ `2027-01-12`).
2. Render ảnh: `npm run articles:figures -- <key>` (hình minh họa) và `npm run articles:og -- <key>` (ảnh chia sẻ 1200×630).
3. Kiểm tra: `npm run articles:check`. Lệnh báo lỗi nếu thiếu ảnh hoặc ảnh OG.
4. Commit. Bài **không** xuất hiện cho đến lần build đầu tiên vào hoặc sau ngày `published`.
5. Vào ngày xuất bản: chạy lại build + deploy, và `npm run articles:sql` rồi chạy `api/database/seed/articles.sql`.
   - Có thể đặt lịch build hằng ngày trên máy chủ CI/CD, ví dụ 06:00. Việc này cần người có quyền hạ tầng cấu hình; mã nguồn không tự deploy.
6. Muốn xem trước toàn bộ website như ở một ngày trong tương lai:
   `PUBLISH_DATE=2027-01-31 npm run build && npm run preview`.

> Website prerender tĩnh nên **không** có cơ chế tự "bật" bài lúc nửa đêm. Bài chỉ hiện sau khi build lại.

## 2. Nhịp đăng đề xuất

- **2 bài/tuần** (thứ Ba và thứ Năm): đủ đều để Google thu thập thường xuyên mà không giảm chất lượng.
- Mỗi tháng 1 bài trụ cột (≥ 2.000 chữ, nhiều sơ đồ) và các bài vệ tinh liên kết về bài trụ cột.
- Mỗi bài trỏ tới ít nhất 1 phân hệ (`modules`); khối CTA cuối bài tự lấy phân hệ đầu tiên.
- Mọi con số pháp lý (lương tối thiểu vùng, mức đóng BHXH, biểu thuế TNCN, ngày nghỉ lễ…) phải đối chiếu văn bản gốc
  trước khi đăng, ghi số hiệu văn bản và ngày hiệu lực. Thông tin chưa xác minh được thì không ghi số, hoặc ghi
  "đối chiếu văn bản hiện hành". Chức năng HROnline chưa có thì ghi rõ "lộ trình", không mô tả như đã có.

## 3. Hiện trạng: 200 bài song ngữ (đã xuất bản, 02/03/2026 – 19/12/2026)

| Chủ đề (`category`) | Số bài | Ghi chú khoảng trống |
|---|---|---|
| Quản trị nhân sự (`hr`) | 26 | |
| Tiền lương (`payroll`) | 25 | |
| Luật lao động (`labor-law`) | 24 | cập nhật khi Bộ luật Lao động sửa đổi có hiệu lực 01/3/2027 |
| Hiệu suất, KPI/OKR (`performance`) | 23 | |
| Chấm công, ca làm (`attendance`) | 21 | |
| Chuyển đổi số (`digital`) | 20 | |
| Tuyển dụng (`recruitment`) | 18 | |
| BHXH, BHYT, BHTN (`social-insurance`) | 13 | **nên bổ sung** |
| Đào tạo (`training`) | 11 | **nên bổ sung** |
| Thuế TNCN (`pit`) | 11 | quyết toán 2026 (tháng 3–4/2027) |
| AI trong nhân sự (`ai`) | 8 | **nên bổ sung**, chỉ mô tả tính năng AI đã có |

Kế hoạch chủ đề: `docs/article-plan.tsv` (bài 1–100) và `docs/article-plan-2.tsv` (bài 101–200).
Bài đã nạp vào SQL Server (`web.Article`): 400 dòng (200 vi + 200 en), lệnh `tools/db/load-articles.sh`.

## 4. Mốc pháp lý cần cập nhật bài (theo dõi)

| Mốc | Nội dung | Bài liên quan |
|---|---|---|
| 01/01/2027 | Lương tối thiểu vùng mới theo NĐ 399/2026/NĐ-CP (5,70 / 5,08 / 4,45 / 4,04 triệu đồng) | bài lương, BHXH, thử việc, lao động chưa thành niên |
| 01/3/2027 | Bổ sung ngày nghỉ lễ 27/7, tổng 13 ngày (năm 2026: 12 ngày gồm 24/11 theo NQ 28/2026/QH16) | `public-holidays-paid-leave`, `working-hours-and-rest-rules`, `monthly-timesheet-reconciliation` |
| 01/3/2027 | Luật An toàn, vệ sinh lao động sửa đổi (theo thông tin đã công bố) | `occupational-safety-duties` |
| 01/01/2028 | Mức đóng quỹ bảo hiểm TNLĐ-BNN 0,5% (NĐ 424/2026; 0,3% đến 31/12/2027) | `occupational-accident-insurance` |
| 03–04/2027 | Quyết toán thuế TNCN năm 2026 | bài nhóm `pit` |

## 5. Sau khi đăng

- Gửi URL mới trong Google Search Console (Kiểm tra URL → Yêu cầu lập chỉ mục) và theo dõi báo cáo Hiệu suất sau 4–6 tuần.
- Bài cập nhật nội dung pháp lý: sửa trường `updated` trong JSON, build lại, chạy lại `tools/db/load-articles.sh`.
- Không xóa bài có traffic hoặc backlink; nếu đổi slug phải thêm 301 trong `deploy/` (xem `docs/seo-redirect-map.csv`).
