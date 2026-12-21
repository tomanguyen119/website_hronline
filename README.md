# HROnline website

Website giới thiệu **HROnline – The Intelligent HR Management Platform**, *Powered by xFlow AI* (hronline.vn).
Website song ngữ Tiếng Việt / English, có hệ thống tiếp nhận và quản lý yêu cầu tư vấn, đặt lịch demo và nhận báo giá.

| Thư mục | Nội dung |
|---|---|
| `web/` | Website React 18 + TypeScript + Tailwind + Vite, prerender thành HTML tĩnh (594 trang, sitemap 590 URL có hreflang vi/en). Trang quản trị lead ở `/admin`. Có kiểm thử E2E. |
| `api/` | Lead API (ASP.NET Core 8 + Dapper + SQL Server, schema `web`, migration 0001–0006) và API bài viết `/api/articles`. Kèm kiểm thử tích hợp xUnit. |
| `deploy/` | Cấu hình nginx / IIS: bảo mật, chuyển hướng 301 từ URL cũ, gói cài Windows |
| `tools/` | Bản đồ chuyển hướng SEO (`tools/seo`), nạp bài viết vào SQL Server (`tools/db/load-articles.sh`) |
| `docs/` | Triển khai, cấu hình, lịch nội dung, kế hoạch bài viết, bản đồ URL / redirect |

## Nội dung website

- **Sản phẩm và 23 phân hệ**: hồ sơ nhân sự, chấm công, ca làm, đơn từ, tiền lương, bảo hiểm và thuế, tuyển dụng,
  đào tạo, KPI/OKR, khen thưởng, quy trình duyệt, tài liệu, ký số, tài sản, công việc, báo cáo công việc, nhóm,
  truyền thông nội bộ, lịch, phân tích, no-code, ứng dụng di động và AI.
- **AI Agents** (`/agentic-ai`): mỗi agent có trang riêng. Chỉ mô tả tính năng AI đã có trong hệ thống: agent đề xuất,
  người có quyền mới được duyệt.
- **14 ngành** (`/giai-phap`): FDI, sản xuất, xây dựng, bán lẻ, F&B, đa chi nhánh…
- **Bảng giá** (`/bang-gia`): gói SaaS và On-Premise, **không có giá cố định**, chỉ có form nhận báo giá.
- **Bảo mật hệ thống** và **Kiến trúc công nghệ**: chỉ nêu chứng nhận đã xác minh. Không tự nhận ISO hay SOC 2.
- **Blog**: 200 bài chuẩn SEO song ngữ, có sơ đồ minh họa và ảnh chia sẻ (OG) riêng. Các bài đã được nạp vào SQL Server
  (`web.Article`, 400 dòng).
- **Ảnh giao diện**: 141 ảnh máy tính và điện thoại, chụp thật từ **HrOnline 2.0** với dữ liệu demo hư cấu
  (`web/public/assets/hr-product/manifest.json`).
- **URL cũ của hronline.vn**: giữ nguyên các URL có giá trị SEO. Các URL còn lại chuyển 301 về trang tương ứng, không dồn
  về trang chủ (`docs/seo-redirect-map.csv`, `deploy/`).

## Bắt đầu nhanh

```bash
cd web && npm ci && npm run dev                      # http://localhost:5175
cd api/src/HrOnlineWeb.Api && dotnet run             # http://localhost:5090 (cần SQL Server, xem docs/DEPLOYMENT.md)
```

## Lệnh thường dùng (`web/`)

| Lệnh | Việc |
|---|---|
| `npm run build` | Kiểm tra bài viết → tsc → build client + SSR → prerender + sitemap |
| `npm run preview` | Máy chủ tĩnh giống production (clean URL, 404, header bảo mật, proxy `/api`) |
| `npm run articles:check` | Kiểm tra 200 bài: cấu trúc, độ dài title/description, liên kết bài liên quan, ảnh |
| `npm run articles:figures` / `articles:og` | Render sơ đồ minh họa / ảnh chia sẻ 1200×630 |
| `npm run articles:sql` | Sinh `api/database/seed/articles.sql` (MERGE idempotent vào `web.Article`) |
| `../tools/db/load-articles.sh` | Sinh và chạy SQL nạp bài, in số bài theo ngôn ngữ |
| `npm run screenshots` | Chụp lại ảnh từ HrOnline 2.0 (xem docs/CONFIGURATION.md) |
| `npm run test:e2e` | E2E Chromium: toàn bộ trang, link, ảnh, i18n, form lead, bảng giá, admin, responsive, a11y, hiệu năng, bảo mật |
| `npm run test:smoke` | Smoke Firefox / WebKit (`BROWSER=firefox|webkit`) |

## Tài liệu

- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md): đưa lên hronline.vn với nginx (cấu hình mẫu và script trong `deploy/`)
- [docs/DEPLOYMENT_WINDOWS.md](docs/DEPLOYMENT_WINDOWS.md): Windows Server + IIS (script trong `deploy/windows/`)
- [docs/CONFIGURATION.md](docs/CONFIGURATION.md): cấu hình liên hệ, analytics, email, quản trị, ảnh chụp sản phẩm
- [docs/CONTENT_CALENDAR.md](docs/CONTENT_CALENDAR.md): lịch nội dung, mốc pháp lý cần cập nhật bài
- [docs/content-contract.md](docs/content-contract.md): định dạng nội dung, bài viết JSON
- [docs/seo-url-inventory.csv](docs/seo-url-inventory.csv) / [docs/seo-redirect-map.csv](docs/seo-redirect-map.csv): kiểm kê 335 URL cũ và bản đồ 301
- [docs/GOOGLE_BUSINESS_PROFILE_AND_BACKLINKS.md](docs/GOOGLE_BUSINESS_PROFILE_AND_BACKLINKS.md), [docs/LEGAL_REVIEW_CHECKLIST.md](docs/LEGAL_REVIEW_CHECKLIST.md)
- CI: `.github/workflows/ci.yml` chạy kiểm thử API trên SQL Server, build + E2E (Chromium), smoke Firefox / WebKit

## Nguyên tắc nội dung

- Chỉ quảng bá chức năng có trong HrOnline 2.0. Chức năng một phần hoặc thuộc lộ trình phải được ghi rõ.
- Mọi ảnh giao diện là ảnh chụp thật từ HrOnline 2.0 với dữ liệu demo hư cấu. Không dùng dữ liệu nhân sự hay khách hàng thật.
- Không tạo tên khách hàng, logo, lời chứng thực, giá bán hay chứng nhận khi chưa có căn cứ.
- Con số pháp lý trong bài viết phải đối chiếu văn bản gốc, ghi số hiệu và ngày hiệu lực.
- Form lead chỉ gửi tới Lead API của chính website. Không gửi dữ liệu khách hàng tới endpoint chưa xác minh.
