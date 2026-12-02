# TD Handmade · Website decor gỗ thủ công

Website bán hàng cho thương hiệu **TD Handmade**, viết bằng **Node.js + Astro**. Khi build, Astro xuất ra HTML tĩnh rất nhanh, chạy được trên **mọi gói Hostinger Web Hosting** (không cần gói Node.js). Đơn hàng và form liên hệ được xử lý bằng vài file PHP nhỏ, gói Web có sẵn PHP.

## Tính năng

- Trang chủ, cửa hàng (lọc theo danh mục, tìm kiếm không dấu, sắp xếp), trang chi tiết sản phẩm, bộ sưu tập theo dịp, blog, giới thiệu, chính sách, 404.
- Giỏ hàng lưu trên trình duyệt, giỏ hàng trượt, miễn phí giao hàng theo ngưỡng.
- Khắc tên theo yêu cầu, tùy chọn sản phẩm, xem trước nội dung khắc trực tiếp.
- Thanh toán **COD** hoặc **chuyển khoản**: sau khi đặt hàng hiện mã **VietQR** với số tiền và nội dung điền sẵn.
- `api/order.php` kiểm tra lại giá ở phía server (khách không sửa được giá), gửi email cho shop và khách, lưu bản sao đơn vào `api/_data/orders.jsonl`.
- Form đặt làm riêng, báo giá doanh nghiệp, liên hệ gửi về email shop.
- SEO: meta, Open Graph, JSON-LD (Store, Product, BlogPosting), sitemap, robots.txt.
- Accessibility: tương phản đạt chuẩn AA, điều hướng bằng bàn phím, focus rõ ràng, nhãn form và lỗi hiển thị cạnh ô nhập, nút bấm tối thiểu 44px, tôn trọng `prefers-reduced-motion`.
- Nút chat Zalo và Messenger nổi.

## Chạy trên máy

Cần Node.js 20 trở lên.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # xuất ra thư mục dist/
npm run preview   # xem bản build
```

Khi chạy trên máy (không có PHP), việc đặt hàng và gửi form được giả lập thành công để bạn thử giao diện.

## Chỉnh nội dung

| Cần sửa | File |
|---|---|
| Tên shop, số điện thoại, Zalo, email, địa chỉ, **tài khoản ngân hàng**, phí ship | `src/data/site.ts` |
| Sản phẩm, giá, danh mục, bộ sưu tập | `src/data/products.ts` |
| Bài blog | `src/data/posts.ts` |
| Chính sách | `src/data/policies.ts` |
| Email nhận đơn hàng | `public/api/config.php` |
| Màu sắc, font, khoảng cách | `src/styles/global.css` (phần `:root`) |

**Ảnh sản phẩm thật:** đặt ảnh (nên dùng `.webp`, tỉ lệ 4:5, khoảng 1000×1250px) vào `public/images/products/`, rồi thêm vào sản phẩm:

```ts
images: ['/images/products/dong-ho-moc-an-1.webp', '/images/products/dong-ho-moc-an-2.webp'],
```

Khi chưa có ảnh, website tự hiển thị ảnh minh họa SVG.

**Lưu ý trước khi chạy thật:** các con số trên trang chủ (12.000+ sản phẩm, 4,9/5, 180+ doanh nghiệp, 2.300 đánh giá) và 3 lời khen của khách hàng là **nội dung mẫu**. Hãy thay bằng số liệu và nhận xét thật trong `src/pages/index.astro`, hoặc xóa đi.

## Deploy lên Hostinger (tự động qua GitHub)

Luồng hoạt động: bạn push code lên nhánh `main` → GitHub Actions build → bản build được đẩy sang nhánh `deploy` → Hostinger tự kéo nhánh `deploy` về `public_html`.

### 1. Đẩy code lên GitHub
Tạo repo (nên để private), rồi push code lên nhánh `main`. Vào tab **Actions** để xem lần build đầu tiên chạy xong, khi đó repo sẽ có thêm nhánh `deploy`.

Nếu muốn đổi tên miền trong sitemap và thẻ SEO: vào **Settings → Secrets and variables → Actions → Variables**, tạo biến `SITE_URL`, ví dụ `https://tdhandmade.vn`.

### 2. Kết nối Hostinger với GitHub
1. Vào **hPanel → Websites → Manage → Advanced → GIT**.
2. Nếu repo là private: bấm **Generate SSH key** trong hPanel, copy key, rồi vào GitHub repo **Settings → Deploy keys → Add deploy key**, dán vào (không cần quyền ghi).
3. Trong hPanel, điền:
   - **Repository**: `git@github.com:<tài-khoản>/td-handmade.git`
   - **Branch**: `deploy`
   - **Directory**: để trống (deploy vào `public_html`). Thư mục `public_html` phải trống, hãy xóa file mặc định của Hostinger trước.
4. Bấm **Create**, rồi bấm **Deploy** để kéo bản đầu tiên.

### 3. Bật tự động deploy
1. Trong hPanel, mục GIT, bấm **Auto Deployment** và copy **Webhook URL**.
2. Vào GitHub repo **Settings → Webhooks → Add webhook**, dán URL vào ô Payload URL, giữ mặc định "Just the push event", bấm **Add webhook**.

Từ giờ, mỗi lần push lên `main`, khoảng 1–2 phút sau website sẽ tự cập nhật.

### 4. Email nhận đơn hàng
1. Trong hPanel → **Emails**, tạo hộp thư theo tên miền, ví dụ `hello@tdhandmade.vn` và `no-reply@tdhandmade.vn`.
2. Sửa `public/api/config.php`: `SHOP_EMAIL` là email nhận đơn, `FROM_EMAIL` là hộp thư gửi đi.
3. Push lên GitHub. Đặt thử một đơn để kiểm tra (xem cả thư mục Spam).

Đơn hàng luôn được lưu thêm vào `public_html/api/_data/orders.jsonl` (đã chặn truy cập công khai), nên không mất đơn kể cả khi email gặp sự cố. Xem file này bằng File Manager của hPanel.

### 5. SSL
hPanel → **Security → SSL**, cài SSL miễn phí cho tên miền. File `.htaccess` đã tự chuyển mọi truy cập sang HTTPS.

### Cách deploy thủ công (dự phòng)
Chạy `npm run build`, nén nội dung thư mục `dist/` thành file zip, upload vào `public_html` bằng File Manager và giải nén.

## Cấu trúc thư mục

```
src/
  components/   Header, Footer, giỏ hàng, thẻ sản phẩm, ảnh minh họa SVG, form...
  data/         site.ts, products.ts, posts.ts, policies.ts, provinces.ts
  layouts/      Base.astro (SEO, header, footer)
  pages/        Các trang (URL tiếng Việt không dấu)
  scripts/      cart.ts (giỏ hàng)
  styles/       global.css (design tokens)
public/
  api/          order.php, contact.php, config.php (chạy trên Hostinger)
  .htaccess     HTTPS, cache, bảo mật
.github/workflows/deploy.yml   Build và đẩy sang nhánh deploy
```
