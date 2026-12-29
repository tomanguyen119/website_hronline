# Đồng bộ lead sang xFlow CRM

Mọi lead trên website được **lưu vào CSDL của website trước**, cùng giao dịch đó ghi một dòng vào hàng đợi `web.CrmOutbox`
(migration `0010_crm_outbox.sql`). Tiến trình nền `CrmOutboxWorker` gửi dần các dòng tới API tích hợp của CRM
(`POST /api/integration/v1/{endpoint}`, ký HMAC, `Idempotency-Key` cố định cho mỗi lead). CRM tạm lỗi thì khách vẫn được báo thành công,
lead không mất: hàng đợi tự gửi lại.

Đặc tả: repo CRM `docs/INTEGRATION_GUIDE.md`; client: `api/src/HrOnlineWeb.Api/Crm/XFlowCrmClient.cs` (chép từ `sdk/csharp` của CRM).

## Biến môi trường

| Biến | Ý nghĩa |
|---|---|
| `XFLOW_CRM_ENABLED` | `true` để bật gửi. Mặc định tắt |
| `XFLOW_CRM_BASE_URL` | địa chỉ CRM, ví dụ `https://crm.xflow.vn` (CRM chỉ nhận HTTPS) |
| `XFLOW_CRM_API_KEY` | API key `xfk_…` |
| `XFLOW_CRM_HMAC_SECRET` | HMAC secret `xfs_…` đi kèm key |

- Linux: điền vào `/etc/hronline/api.env` (mẫu `deploy/api.env.example`). Windows/IIS: mục `XFlowCrm` (`Enabled`, `BaseUrl`, `ApiKey`, `HmacSecret`)
  trong `C:\hronline\secrets\appsettings.Production.json` (mẫu `deploy/windows/appsettings.Production.example.json`); biến môi trường ghi đè appsettings.
- Thiếu một trong bốn giá trị (kể cả key rỗng): **không gửi gì**, mọi lead ở trạng thái *Đang chờ*, log ghi một cảnh báo lúc khởi động.
  Điền đủ và khởi động lại API, các lead đang chờ sẽ được gửi.
- Key và secret chỉ đặt phía server; không bao giờ ghi vào log, phản hồi API, hàng đợi hay git.
- Tùy chọn (`XFlowCrm:*`): `PollSeconds` (15), `BatchSize` (20), `MaxPerMinute` (60, giới hạn mặc định của CRM), `MaxAttempts` (8),
  `TimeoutSeconds` (10), `SiteUrl` (mặc định lấy `Certify:SiteUrl`, dùng để đổi đường dẫn trang thành URL đầy đủ cho `landingPage`).

## Lấy API key

Quản trị viên CRM vào **CRM → Tích hợp → Ứng dụng → hronline → Tạo lại API key**. CRM chỉ hiển thị `apiKey` và `hmacSecret` **một lần**:
chép thẳng vào cấu hình server. Khi xoay key, chọn thời gian chồng lấn (`overlapHours`) để key cũ còn dùng được tới khi cập nhật xong.
Nếu ứng dụng có IP allowlist, thêm IP máy chủ website.

Kiểm tra: trang quản trị → tab **Đồng bộ CRM** → **Ping CRM** (gọi `GET /api/integration/v1/ping`).

## Ánh xạ

| Nguồn trên website | Endpoint CRM | `externalRef` | Tag | Nhãn đầu `needs` |
|---|---|---|---|---|
| Lead CONSULTATION | `leads` | `web-<id>` | `web-tu-van` | `[Website · Tư vấn]` |
| Lead DEMO | `demo-requests` | `web-<id>` | `web-demo` | `[Website · Demo]` |
| Lead QUOTE | `pricing-requests` | `web-<id>` | `web-bao-gia` | `[Website · Báo giá]` + triển khai, gói, số pháp nhân |
| Lead CALLBACK | `contact-requests` | `web-<id>` | `web-goi-lai` | `[Website · Gọi lại]` |
| Lead RESOURCE | `leads` | `web-<id>` | `web-tai-lieu` | `[Website · Tài liệu]` + tên tài liệu |
| Đăng ký đối tác (`/api/partners/apply`) | `leads` | `partner-<id hồ sơ>` | `web-doi-tac` | `Đăng ký đối tác: <loại> · [Website · Đối tác]` |
| Bài đánh giá Certify (họ tên + email khi nộp bài) | `leads` | `certify-<attempt id>` | `web-certify` | `[Website · Trắc nghiệm]` + bài, kết quả |

- `id` là `web.Lead.Id` (không phải mã `LD-…`, mã này nằm trong `needs`). Mỗi lead một dòng hàng đợi; lead tạo kèm hồ sơ đối tác/Certify không bị gửi hai lần.
- Quy mô: `1-50` không gửi `companySize` (CRM tách `1-10`/`11-50`); `51-200`, `201-500`, `501-1000` giữ nguyên; `1001-3000`, `3000+` → `1000+`.
  Quy mô gốc luôn ghi trong `needs`. Form website không hỏi số nhân sự chính xác nên `employeeCount` không gửi.
- `message` = nội dung khách tự nhập (yêu cầu/ghi chú). `landingPage` = URL đầy đủ; `registeredAt` = thời điểm gửi form, múi giờ +07:00.
- Đồng ý: form lead và đối tác chỉ có ô bắt buộc "đồng ý để liên hệ" (không phải đồng ý nhận marketing) → `marketingConsent: false`,
  `consentText` = đúng câu hiển thị trên form (theo `ConsentVersion`, `Crm/CrmMapper.cs › ConsentTexts`; khi đổi câu chữ phải thêm phiên bản mới).
  Certify chỉ gửi khi khách tích ô **nhận thông tin** (không bắt buộc), kèm `marketingConsent: true` và câu đó.

## Gửi lại và lỗi

| Phản hồi CRM | Xử lý |
|---|---|
| 2xx | *Đã gửi CRM*; lưu `requestId`, `leadCode` của CRM |
| 400, 401, 403 (và 404, 409, 413, 415, 422) | *Lỗi* ngay, không tự gửi lại; ghi log. Sửa nguyên nhân rồi bấm **Gửi lại** |
| 429 | chờ đúng `Retry-After`, dừng lô hiện tại |
| 5xx, 408, lỗi mạng/timeout | gửi lại sau 1 phút, 5 phút, 15 phút, 1 giờ, rồi mỗi 6 giờ; quá 8 lần → *Lỗi* |

Mỗi lần gửi ký lại với `X-Timestamp` mới nhưng giữ nguyên `Idempotency-Key` và đúng các byte body đã lưu, nên CRM không tạo trùng
(trả `idempotentReplay`). Đồng hồ server phải đúng (NTP), lệch quá ±300 giây CRM trả 401.

## Quản trị (chỉ tài khoản ADMIN)

- `GET /api/admin/crm/outbox?status=&source=&endpoint=&q=&page=` – danh sách hàng đợi, đếm theo trạng thái, trạng thái cấu hình.
- `POST /api/admin/crm/outbox/{id}/retry` – đưa một dòng *Lỗi* về *Đang chờ* (giữ nguyên Idempotency-Key).
- `POST /api/admin/crm/ping` – kiểm tra key, chữ ký và đồng hồ.
- Danh sách lead hiển thị huy hiệu *Đã gửi CRM* / *Đang chờ* / *Lỗi* (kèm lỗi) cho mỗi lead.
