// ===== CHÍNH SÁCH: chỉnh sửa nội dung cho đúng với cửa hàng =====
import { site, formatVND } from './site';
export const policies = [
  {
    slug: 'huong-dan-mua-hang', title: 'Hướng dẫn mua hàng',
    body: `
      <p>Bạn có thể đặt hàng trực tiếp trên website chỉ với vài bước:</p>
      <ol>
        <li>Chọn sản phẩm, chọn tùy chọn và nhập nội dung khắc (nếu có).</li>
        <li>Bấm <strong>Thêm vào giỏ</strong>, sau đó mở giỏ hàng và bấm <strong>Thanh toán</strong>.</li>
        <li>Điền thông tin nhận hàng và chọn thanh toán khi nhận hàng (COD) hoặc chuyển khoản.</li>
        <li>Xưởng gọi điện hoặc nhắn Zalo xác nhận đơn trong vòng 2 giờ làm việc. Với đơn khắc tên, bạn sẽ nhận bản xem trước để duyệt.</li>
      </ol>
      <p>Bạn cũng có thể đặt hàng nhanh qua Zalo hoặc hotline <strong>${site.phone}</strong>.</p>`,
  },
  {
    slug: 'giao-hang', title: 'Chính sách giao hàng',
    body: `
      <h2>Phạm vi và thời gian</h2>
      <ul>
        <li>Giao hàng toàn quốc qua các đơn vị vận chuyển uy tín.</li>
        <li>Nội thành TP. Hồ Chí Minh: 1–2 ngày. Các tỉnh thành khác: 3–5 ngày.</li>
        <li>Sản phẩm làm theo đơn: cộng thêm thời gian chế tác ghi trên trang sản phẩm.</li>
      </ul>
      <h2>Phí giao hàng</h2>
      <ul>
        <li>Miễn phí giao hàng cho đơn từ <strong>${formatVND(site.freeShipThreshold)}</strong>.</li>
        <li>Đơn dưới mức trên: đồng giá <strong>${formatVND(site.shippingFee)}</strong> toàn quốc.</li>
      </ul>
      <h2>Kiểm tra hàng</h2>
      <p>Bạn được kiểm tra hàng trước khi thanh toán. Nếu sản phẩm bị hư hỏng do vận chuyển, vui lòng từ chối nhận và báo ngay cho xưởng.</p>`,
  },
  {
    slug: 'doi-tra', title: 'Chính sách đổi trả và hoàn tiền',
    body: `
      <h2>Điều kiện đổi trả</h2>
      <ul>
        <li>Trong vòng 7 ngày kể từ khi nhận hàng.</li>
        <li>Sản phẩm bị lỗi do sản xuất, giao sai mẫu, sai kích thước hoặc hư hỏng khi vận chuyển.</li>
        <li>Sản phẩm còn nguyên vẹn, chưa qua sử dụng (với trường hợp đổi theo nhu cầu).</li>
      </ul>
      <h2>Trường hợp không áp dụng</h2>
      <p>Sản phẩm khắc tên, khắc logo theo yêu cầu đã được bạn duyệt mẫu sẽ không đổi trả theo nhu cầu cá nhân, trừ khi có lỗi từ xưởng.</p>
      <h2>Hoàn tiền</h2>
      <p>Hoàn tiền qua chuyển khoản trong 3–5 ngày làm việc sau khi xưởng nhận lại sản phẩm.</p>`,
  },
  {
    slug: 'bao-hanh', title: 'Bảo hành và chăm sóc gỗ',
    body: `
      <h2>Bảo hành 12 tháng</h2>
      <p>Áp dụng cho lỗi kỹ thuật: bong keo, nứt mộng, máy đồng hồ, mạch đèn LED. Xưởng sửa chữa hoặc đổi mới miễn phí.</p>
      <h2>Chăm sóc gỗ</h2>
      <ul>
        <li>Lau bằng khăn mềm hơi ẩm, sau đó lau khô.</li>
        <li>Tránh ánh nắng gắt trực tiếp và nơi ẩm ướt.</li>
        <li>Dưỡng dầu gỗ hoặc sáp ong 3–6 tháng một lần.</li>
      </ul>`,
  },
  {
    slug: 'thanh-toan', title: 'Phương thức thanh toán',
    body: `
      <h2>Thanh toán khi nhận hàng (COD)</h2>
      <p>Bạn thanh toán tiền mặt cho nhân viên giao hàng sau khi kiểm tra sản phẩm.</p>
      <h2>Chuyển khoản ngân hàng</h2>
      <p>Sau khi đặt hàng, website hiển thị mã VietQR với số tiền và nội dung được điền sẵn. Thông tin tài khoản:</p>
      <ul>
        <li>Ngân hàng: <strong>${site.bank.bankName}</strong></li>
        <li>Số tài khoản: <strong>${site.bank.accountNo}</strong></li>
        <li>Chủ tài khoản: <strong>${site.bank.accountName}</strong></li>
      </ul>
      <p>Với đơn đặt làm riêng, xưởng nhận đặt cọc 30% trước khi chế tác.</p>`,
  },
  {
    slug: 'bao-mat', title: 'Chính sách bảo mật thông tin',
    body: `
      <p>TD Handmade chỉ thu thập thông tin cần thiết để xử lý đơn hàng: họ tên, số điện thoại, email và địa chỉ nhận hàng.</p>
      <ul>
        <li>Thông tin chỉ dùng để giao hàng, liên hệ xác nhận và chăm sóc khách hàng.</li>
        <li>Không bán, trao đổi hay chia sẻ thông tin cho bên thứ ba, trừ đơn vị vận chuyển.</li>
        <li>Giỏ hàng được lưu trên trình duyệt của bạn, không cần tạo tài khoản.</li>
      </ul>
      <p>Mọi yêu cầu xóa thông tin, vui lòng liên hệ <strong>${site.email}</strong>.</p>`,
  },
];
