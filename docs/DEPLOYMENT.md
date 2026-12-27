# Hướng dẫn triển khai website lên hronline.vn (production)

> Hiện chưa triển khai production. Các bước dưới đây do người có quyền quản trị máy chủ, tên miền và email của
> công ty thực hiện. Website (và API nhận form) chạy **tách riêng** khỏi ứng dụng HROnline ERP. Không dùng chung
> cơ sở dữ liệu với ERP. Không sửa bản ghi DNS đang dùng cho ERP hoặc email.

Cấu hình và script trong thư mục `deploy/` đã được chạy thử ngày 19/12/2026 trên Ubuntu 24.04 với nginx 1.24 và
SQL Server 2022 (container):
- API chạy ở chế độ Production bằng login SQL quyền hạn chế: migration chạy, khóa đăng nhập quản trị được lưu lại.
- `publish.sh`: build, chuyển bản mới, nạp bài viết.
- nginx: redirect, 404 theo ngôn ngữ, header bảo mật, cache, proxy API. Bộ E2E chỉ đọc qua nginx: 385/385 kiểm tra đạt.
- Sao lưu (`backup-db.sh`) và khôi phục thử.

Chưa chạy thử được ở đây:
- Chứng chỉ Let's Encrypt thật (cần tên miền trỏ về máy chủ). Lúc thử dùng chứng chỉ tự ký.
- Các unit systemd: môi trường thử không có systemd.
- `update-api.sh`: script này cần systemd.

## Tổng quan

```
Internet ──443──► nginx ──► /srv/hronline/current/        (HTML tĩnh, build từ nhánh main)
                    └─────► 127.0.0.1:5090 /api/          (Lead API, ASP.NET Core 8, systemd)
                                   └──► 127.0.0.1:1433    (SQL Server 2022 Express, container, CSDL HrOnlineWebsite)
Hằng ngày 06:05 (giờ VN): hronline-publish  → build lại, đăng bài đến ngày, nạp bài vào SQL
Hằng ngày 02:15:           hronline-backup   → sao lưu CSDL
```

| Thư mục / file trên máy chủ | Nội dung |
|---|---|
| `/srv/hronline/repo` | bản sao Git của repo (chỉ đọc, script tự cập nhật) |
| `/srv/hronline/releases/<thời điểm>-<commit>` | mỗi lần build là một thư mục; giữ 5 bản gần nhất |
| `/srv/hronline/current` | liên kết tới bản đang chạy (nginx đọc ở đây) |
| `/srv/hronline/api/current` | bản API đang chạy (`previous` = bản trước, để quay lại) |
| `/srv/hronline/shared/web.env.production` | cấu hình công khai của website (số điện thoại, mã GA…) |
| `/srv/hronline/sql/mssql` | dữ liệu SQL Server; `backup/` chứa file sao lưu |
| `/etc/hronline/api.env`, `publish.env`, `sql.env` | mật khẩu và cấu hình bí mật (chmod 600, không commit) |

## Bước 0. Chuẩn bị trước

- [ ] Quyền quản trị DNS của `hronline.vn` (tài khoản tại nhà đăng ký tên miền).
- [ ] Một máy chủ (VPS) **riêng cho website**. Tối thiểu Ubuntu 24.04 LTS, 2 vCPU, 4 GB RAM, 40 GB SSD, IP tĩnh.
  - SQL Server cần ít nhất 2 GB RAM.
  - Không nên cài chung lên máy chủ đang chạy ERP.
- [ ] Tài khoản SMTP thật để gửi email thông báo lead, ví dụ hộp thư `no-reply@hronline.vn` của hệ thống email công ty.
  - Một số nhà cung cấp VPS chặn cổng 25/587; hãy hỏi trước.
  - Cấu hình SPF/DKIM cho tên miền để email không rơi vào thư rác.
- [ ] Email thật của phòng kinh doanh (nhận thông báo lead) và email người quản trị website.
- [ ] Thông tin liên hệ thật (điện thoại, email, Zalo, địa chỉ) và mã GA4/GTM/Meta Pixel **của chính công ty**, nếu dùng.
  - Để trống nếu chưa có. Website sẽ không hiển thị mục đó và không nạp script.
- [ ] Hoàn tất `docs/LEGAL_REVIEW_CHECKLIST.md`, nhất là Chính sách bảo mật theo Nghị định 13/2023 và các bài viết về kế toán, thuế, an toàn lao động, ESG.
- [ ] Quyền đọc repo GitHub `tomanguyen119/website_hronline`. Máy chủ dùng một deploy key chỉ đọc (bước 5).

Các lệnh dưới đây chạy bằng một tài khoản có `sudo` trên máy chủ. Chỗ `<…>` là giá trị bạn tự điền.

## Bước 1. Bảo vệ máy chủ

```bash
sudo apt-get update && sudo apt-get -y upgrade
sudo apt-get install -y ufw unattended-upgrades
sudo ufw allow OpenSSH && sudo ufw allow 80/tcp && sudo ufw allow 443/tcp
sudo ufw enable
sudo dpkg-reconfigure -plow unattended-upgrades      # tự cài bản vá bảo mật
sudo timedatectl set-timezone Asia/Ho_Chi_Minh
```

SSH chỉ nên cho đăng nhập bằng khóa:
1. Đặt khóa của mình vào `~/.ssh/authorized_keys`.
2. Trong `/etc/ssh/sshd_config`, đặt `PasswordAuthentication no` và `PermitRootLogin no`.
3. Chạy `sudo systemctl reload ssh`.

Giữ phiên SSH hiện tại cho đến khi đăng nhập thử bằng khóa thành công.

## Bước 2. Cài phần mềm

```bash
# nginx, certbot, git, docker
sudo apt-get install -y nginx certbot git curl gnupg docker.io

# .NET 8 SDK (dùng để build Lead API) – gói của Ubuntu
sudo apt-get install -y dotnet-sdk-8.0

# Node.js 22 LTS (dùng để build website)
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt-get install -y nodejs

# sqlcmd (mssql-tools18) từ kho của Microsoft; ghim để kho này KHÔNG thay gói .NET của Ubuntu
curl -fsSL https://packages.microsoft.com/keys/microsoft.asc | sudo gpg --dearmor -o /usr/share/keyrings/microsoft-prod.gpg
curl -fsSL https://packages.microsoft.com/config/ubuntu/24.04/prod.list | sudo tee /etc/apt/sources.list.d/mssql-release.list
printf 'Package: dotnet* aspnet* netstandard*\nPin: origin "packages.microsoft.com"\nPin-Priority: -10\n' | sudo tee /etc/apt/preferences.d/dotnet-ubuntu-only
sudo apt-get update && sudo ACCEPT_EULA=Y apt-get install -y mssql-tools18 unixodbc-dev

node -v; dotnet --version; nginx -v; /opt/mssql-tools18/bin/sqlcmd -? | head -1
```

## Bước 3. Tạo tài khoản dịch vụ và thư mục

```bash
sudo useradd --system --create-home --home-dir /var/lib/hronline --shell /bin/bash hronline
sudo mkdir -p /srv/hronline/{releases,api,shared,sql/mssql} /etc/hronline /var/www/letsencrypt
sudo chown -R hronline:hronline /srv/hronline/releases /srv/hronline/api /srv/hronline/shared
sudo chown hronline:hronline /srv/hronline
sudo chown -R 10001:10001 /srv/hronline/sql/mssql      # 10001 = người dùng mssql trong container
sudo chmod 755 /srv/hronline
```

## Bước 4. SQL Server (cơ sở dữ liệu riêng của website)

SQL Server 2022 bản **Express** miễn phí cho production; giới hạn 10 GB mỗi CSDL, đủ cho website. Container chỉ mở
cổng trên `127.0.0.1`, nên không truy cập được từ Internet.

```bash
# Mật khẩu sa: ≥ 8 ký tự, có chữ hoa, chữ thường, số, ký hiệu. Lưu vào trình quản lý mật khẩu của công ty.
sudo install -m 600 /dev/null /etc/hronline/sql.env
sudo nano /etc/hronline/sql.env
#   ACCEPT_EULA=Y
#   MSSQL_PID=Express
#   MSSQL_SA_PASSWORD=<mật khẩu sa>

sudo docker run -d --name hronline-sql --restart unless-stopped \
  --env-file /etc/hronline/sql.env -e MSSQL_MEMORY_LIMIT_MB=2048 \
  -p 127.0.0.1:1433:1433 -v /srv/hronline/sql/mssql:/var/opt/mssql \
  mcr.microsoft.com/mssql/server:2022-latest
sleep 30 && sudo docker exec hronline-sql mkdir -p /var/opt/mssql/backup
```

Tạo CSDL `HrOnlineWebsite` và login `hronline_web` chỉ có quyền trên CSDL này. Lệnh sẽ hỏi mật khẩu `sa`:

```bash
/opt/mssql-tools18/bin/sqlcmd -C -S 127.0.0.1 -U sa -b -Q "
CREATE DATABASE HrOnlineWebsite;
CREATE LOGIN hronline_web WITH PASSWORD = '<mật khẩu hronline_web>', CHECK_POLICY = ON;"
/opt/mssql-tools18/bin/sqlcmd -C -S 127.0.0.1 -U sa -d HrOnlineWebsite -b -Q "
CREATE USER hronline_web FOR LOGIN hronline_web;
ALTER ROLE db_owner ADD MEMBER hronline_web;"
```

Login cần quyền `db_owner` trên chính CSDL này, vì API tự chạy migration (tạo bảng) khi khởi động. Login không có quyền
gì trên CSDL khác.

## Bước 5. Lấy mã nguồn

```bash
sudo -u hronline install -d -m 700 /var/lib/hronline/.ssh
sudo -u hronline ssh-keygen -t ed25519 -N "" -C "hronline-web-server" -f /var/lib/hronline/.ssh/id_ed25519
sudo -u hronline sh -c 'ssh-keyscan github.com >> ~/.ssh/known_hosts'
sudo cat /var/lib/hronline/.ssh/id_ed25519.pub
```

Thêm khóa công khai vừa in ra vào GitHub:
1. Vào repo `website_hronline`, chọn **Settings → Deploy keys → Add deploy key**.
2. **Không** tick *Allow write access*.

Sau đó clone repo:

```bash
sudo -u hronline git clone git@github.com:tomanguyen119/website_hronline.git /srv/hronline/repo
```

## Bước 6. Cấu hình

```bash
cd /srv/hronline/repo/deploy
sudo install -o hronline -g hronline -m 600 api.env.example     /etc/hronline/api.env
sudo install -o hronline -g hronline -m 600 publish.env.example /etc/hronline/publish.env
sudo install -o hronline -g hronline -m 644 web.env.production.example /srv/hronline/shared/web.env.production
sudo nano /etc/hronline/api.env                       # điền mọi <…>; Security__IpHashSalt: openssl rand -base64 32
sudo nano /etc/hronline/publish.env                   # SQLCMDPASSWORD = mật khẩu hronline_web
sudo nano /srv/hronline/shared/web.env.production     # chỉ thông tin thật; để trống nếu chưa có
```

- `web.env.production` là thông tin **công khai**, được đưa vào mã website. Không đặt mật khẩu hay khóa vào đây.
- `Security__IpHashSalt` dùng để băm IP người gửi form. Đặt một lần rồi **không đổi** về sau.

## Bước 7. Cài script, dịch vụ và chạy Lead API

```bash
cd /srv/hronline/repo/deploy
sudo install -m 755 publish.sh   /usr/local/bin/hronline-publish
sudo install -m 755 backup-db.sh /usr/local/bin/hronline-backup-db
sudo cp systemd/*.service systemd/*.timer /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable hronline-api

sudo /srv/hronline/repo/deploy/update-api.sh          # build API, khởi động, kiểm tra /api/health
curl http://127.0.0.1:5090/api/health                # {"status":"ok"}
```

Lần khởi động đầu, API tự tạo bảng và tài khoản quản trị từ `Admin__SeedEmail` / `Admin__SeedPassword`. Sau đó:
1. Xóa hai dòng này khỏi `/etc/hronline/api.env`.
2. Chạy `sudo systemctl restart hronline-api`.

## Bước 8. Build website lần đầu

```bash
sudo systemctl start hronline-publish                 # khoảng 1–2 phút
journalctl -u hronline-publish -n 20 --no-pager       # dòng cuối: "published … N URLs in sitemap"
ls -l /srv/hronline/current
```

Script này cũng nạp bài viết vào SQL. Kiểm tra: `curl -s "http://127.0.0.1:5090/api/articles?locale=vi&pageSize=1"`.

## Bước 9. Trỏ tên miền (DNS)

Tại trang quản lý DNS của `hronline.vn`:

| Loại | Tên | Giá trị | Ghi chú |
|---|---|---|---|
| A | `@` (hronline.vn) | `<IP máy chủ>` | |
| A | `www` | `<IP máy chủ>` | hoặc CNAME `www` → `hronline.vn` |
| AAAA | `@`, `www` | `<IPv6 máy chủ>` | chỉ khi máy chủ có IPv6; nếu không có, xóa AAAA cũ đang trỏ nơi khác |

- **Không** sửa bản ghi MX, TXT (SPF, DKIM) hay bất kỳ tên miền con nào đang dùng cho ERP hoặc email.
- Nếu `hronline.vn` đang trỏ tới một website cũ, nên hạ TTL xuống 300 giây một ngày trước khi đổi.
- Kiểm tra: `dig +short hronline.vn hronline.vn` phải ra IP máy chủ. Thời gian cập nhật có thể vài phút đến vài giờ.

## Bước 10. Chứng chỉ HTTPS và nginx

Khi DNS đã trỏ đúng, tạo cấu hình tạm chỉ phục vụ xác minh Let's Encrypt:

```bash
sudo rm -f /etc/nginx/sites-enabled/default
printf 'server { listen 80; server_name hronline.vn hronline.vn;\n  location /.well-known/acme-challenge/ { root /var/www/letsencrypt; }\n  location / { return 404; } }\n' \
  | sudo tee /etc/nginx/sites-available/acme-only.conf
sudo ln -sf /etc/nginx/sites-available/acme-only.conf /etc/nginx/sites-enabled/ && sudo nginx -t && sudo systemctl reload nginx

sudo certbot certonly --webroot -w /var/www/letsencrypt -d hronline.vn -d hronline.vn \
  --email <email quản trị thật> --agree-tos --no-eff-email
```

Bản đồ chuyển hướng có URL dài khoảng 170 byte, nên cần tăng `map_hash_bucket_size` trước khi bật cấu hình (nếu thiếu, `nginx -t` báo lỗi):

```bash
sudo cp /srv/hronline/repo/deploy/nginx/hronline-00-http.conf /etc/nginx/conf.d/
```

Bật cấu hình chính thức:

```bash
cd /srv/hronline/repo/deploy/nginx
sudo cp hronline-security-headers.conf /etc/nginx/snippets/
sudo cp hronline-redirects.conf /etc/nginx/snippets/          # 301/410 cho URL cũ (sinh từ docs/seo-redirect-map.csv)
sudo cp hronline-redirects-map.conf /etc/nginx/conf.d/        # map $uri → URL mới (nằm trong khối http{})
sudo cp hronline.vn.conf /etc/nginx/sites-available/
sudo rm /etc/nginx/sites-enabled/acme-only.conf
sudo ln -sf /etc/nginx/sites-available/hronline.vn.conf /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

- Nếu `nginx -t` báo `Address family not supported`, máy chủ không có IPv6. Xóa các dòng `listen [::]…` trong
  `/etc/nginx/sites-available/hronline.vn.conf` rồi chạy lại `nginx -t`.
- Nạp lại nginx sau mỗi lần gia hạn chứng chỉ. Certbot tự gia hạn bằng timer có sẵn.

```bash
printf '#!/bin/sh\nsystemctl reload nginx\n' | sudo tee /etc/letsencrypt/renewal-hooks/deploy/reload-nginx.sh
sudo chmod 755 /etc/letsencrypt/renewal-hooks/deploy/reload-nginx.sh
sudo certbot renew --dry-run
```

## Bước 11. Kiểm tra sau triển khai

```bash
curl -sI http://hronline.vn/vi | grep -i location            # → https://hronline.vn/vi
curl -sI https://hronline.vn/vi | grep -i location           # → https://hronline.vn/vi
curl -sI https://hronline.vn/vi | head -1                # HTTP/2 200
curl -s  https://hronline.vn/api/health                  # {"status":"ok"}
curl -sI https://hronline.vn/api/admin/leads | head -1   # 401
curl -sI https://hronline.vn/admin | grep -ciE "content-security|x-frame|strict-transport"   # 3
curl -s  https://hronline.vn/en/khong-co | grep -o '<html lang="en"'                         # trang 404 tiếng Anh
```

Trên trình duyệt:
1. Mở `https://hronline.vn`, chuyển ngôn ngữ VI/EN, mở menu trên điện thoại.
2. Gửi **một** form thử, ghi rõ "TEST" trong nội dung, rồi kiểm tra email thông báo.
3. Đăng nhập `https://hronline.vn/admin` và xem lead vừa gửi.

Trang quản trị chưa có nút xóa lead, nên lead thử sẽ ở lại; nội dung "TEST" giúp nhận ra nó.

Kiểm tra tự động từ máy của lập trình viên (đã cài Node và Playwright). Chỉ chạy các bộ chỉ đọc, không tạo lead:

```bash
cd web && BASE=https://hronline.vn ONLY=pages,i18n,a11y,responsive,performance node e2e/run-all.mjs
```

## Bước 12. Bật lịch tự động (đăng bài, sao lưu)

```bash
sudo systemctl enable --now hronline-publish.timer hronline-backup.timer
systemctl list-timers 'hronline*'
sudo systemctl start hronline-backup && ls -l /srv/hronline/sql/mssql/backup
```

- `hronline-publish.timer` chạy 06:05 mỗi sáng (giờ Việt Nam):
  - build lại từ nhánh `main`;
  - bài có ngày đăng là hôm nay sẽ lên website và vào API, theo lịch trong `docs/CONTENT_CALENDAR.md` §6;
  - nếu build lỗi, website giữ nguyên bản cũ.
- `hronline-backup.timer` sao lưu CSDL lúc 02:15 và giữ 14 ngày.
  - **Bắt buộc sao chép thêm** thư mục `/srv/hronline/sql/mssql/backup` sang nơi khác (máy chủ khác, ổ lưu trữ của công ty hoặc dịch vụ lưu trữ đám mây).
  - Bản sao lưu nằm cùng máy chủ thì mất cùng máy chủ.

## Bước 13. Google Search Console

1. Thêm property dạng **Domain** `hronline.vn` và xác minh bằng bản ghi TXT trong DNS.
2. Gửi sitemap `https://hronline.vn/sitemap.xml`.
3. Dùng "Kiểm tra URL" cho trang chủ và vài trang giải pháp.
4. Khi bài hẹn giờ lên, sitemap tự cập nhật; Google sẽ đọc lại sitemap.

Xem thêm `docs/GOOGLE_BUSINESS_PROFILE_AND_BACKLINKS.md`.

## Vận hành hằng ngày

| Việc | Lệnh |
|---|---|
| Đưa thay đổi website lên ngay (sau khi push lên `main`) | `sudo systemctl start hronline-publish` |
| Xem log build | `journalctl -u hronline-publish -n 50 --no-pager` |
| Cập nhật Lead API (sao lưu → build → khởi động lại → tự quay lại nếu lỗi) | `sudo /srv/hronline/repo/deploy/update-api.sh` |
| Log API / nginx | `journalctl -u hronline-api -f` / `/var/log/nginx/error.log` |
| Quay lại bản website trước | xem mục bên dưới |
| Cập nhật cấu hình nginx, script, timer | `git pull` trong repo, rồi chạy lại lệnh `install`/`cp` của bước 7 và 10 |

**Quay lại bản website trước:**

```bash
ls -1t /srv/hronline/releases
sudo -u hronline ln -sfn /srv/hronline/releases/<bản cũ> /srv/hronline/current.new
sudo -u hronline mv -T /srv/hronline/current.new /srv/hronline/current
```

Lần chạy timer tiếp theo sẽ build lại từ `main`. Vì vậy hãy revert commit lỗi trên `main`, hoặc tạm tắt timer bằng
`sudo systemctl stop hronline-publish.timer`.

**Khôi phục CSDL thử, mỗi tháng một lần** (khôi phục sang CSDL tạm, không đụng CSDL đang chạy). Đã chạy thử lệnh này:

```bash
f=$(ls -t /srv/hronline/sql/mssql/backup/*.bak | head -1 | xargs basename)
/opt/mssql-tools18/bin/sqlcmd -C -S 127.0.0.1 -U sa -b -Q "
RESTORE DATABASE [HrOnlineWebsite_RestoreTest] FROM DISK = N'/var/opt/mssql/backup/$f'
  WITH MOVE 'HrOnlineWebsite' TO '/var/opt/mssql/data/HrOnlineWebsite_RestoreTest.mdf',
       MOVE 'HrOnlineWebsite_log' TO '/var/opt/mssql/data/HrOnlineWebsite_RestoreTest_log.ldf', CHECKSUM;
SELECT COUNT(*) AS leads FROM HrOnlineWebsite_RestoreTest.web.Lead;
DROP DATABASE HrOnlineWebsite_RestoreTest;"
```

Khôi phục thật, khi CSDL hỏng:
1. `sudo systemctl stop hronline-api`.
2. Chạy lệnh `RESTORE DATABASE [HrOnlineWebsite] … WITH REPLACE` bằng tài khoản `sa`.
3. `sudo systemctl start hronline-api`.

**Cập nhật SQL Server** (vài tháng một lần, sau khi sao lưu):
1. `sudo docker pull mcr.microsoft.com/mssql/server:2022-latest`.
2. `sudo docker rm -f hronline-sql`.
3. Chạy lại lệnh `docker run` ở bước 4. Dữ liệu nằm trong `/srv/hronline/sql/mssql` nên không mất.

**Phiên bản nền tảng cần lên kế hoạch:**
- **.NET 8** (Lead API) đã hết hỗ trợ từ ngày 10/11/2026. Nên nâng Lead API lên .NET 10 LTS. Đây là một thay đổi mã nguồn riêng, phải chạy lại toàn bộ kiểm thử, và chỉ liên quan website, không phải ERP.
- **Node.js 22** hết hỗ trợ tháng 4/2027. Khi đó chuyển sang Node 24 LTS và chạy lại build cùng kiểm thử.

## Phụ lục A. Windows Server + IIS (nếu công ty chỉ dùng Windows)

Xem hướng dẫn riêng `docs/DEPLOYMENT_WINDOWS.md`. Script và cấu hình IIS nằm trong `deploy/windows/`.

Lưu ý: Windows Server 2016 hết hỗ trợ ngày 12/01/2027. Nên dùng Windows Server 2022/2025 hoặc máy chủ Linux theo tài liệu này.

## Phụ lục B. Môi trường phát triển

```bash
docker run -e ACCEPT_EULA=Y -e MSSQL_SA_PASSWORD='<dev password>' -p 1433:1433 -d mcr.microsoft.com/mssql/server:2022-latest
# tạo CSDL HrOnlineWeb_Dev, rồi:
cd api/src/HrOnlineWeb.Api && dotnet user-secrets set Database:ConnectionString "..." && dotnet run   # :5090, email → .mail-pickup
cd web && npm run dev                                                                                  # :5175, /api proxy → :5090
```

## Ghi chú về các migration

Migration chạy tự động khi API khởi động (`Database:RunMigrations=true`). Các migration chỉ bổ sung, không xóa dữ liệu.

| File | Nội dung |
|---|---|
| `0001_initial.sql` | bảng lead, tài khoản quản trị |
| `0002_articles.sql` | bảng `web.Article` |
| `0003_pricing_quote.sql` | yêu cầu báo giá |
| `0004_callback_resource.sql` | gọi lại, tải tài liệu |
| `0005_security.sql` | phiên quản trị, giới hạn email xác nhận |

Ảnh OG bài viết và PDF tài liệu là tệp tĩnh đã commit trong `web/public/`. Khi thêm hoặc sửa bài, chạy
`npm run articles:og -- <key>` trên máy phát triển rồi commit.
