// ===== NHẬT KÝ XƯỞNG (BLOG) =====
export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // YYYY-MM-DD
  readTime: string;
  art: string;
  tone: string;
  body: string; // HTML đơn giản
}

export const posts: Post[] = [
  {
    slug: 'cach-cham-soc-do-go-trong-nha',
    title: 'Năm cách chăm sóc đồ gỗ để dùng bền hàng chục năm',
    excerpt: 'Gỗ là vật liệu sống. Chỉ cần vài thói quen nhỏ, món decor của bạn sẽ đẹp hơn theo năm tháng.',
    date: '2026-11-18', readTime: '4 phút đọc', art: 'tray', tone: 'walnut',
    body: `
      <p>Đồ gỗ thủ công được hoàn thiện bằng dầu và sáp tự nhiên, nên nó "thở" theo độ ẩm của căn phòng. Dưới đây là năm thói quen giúp gỗ luôn đẹp.</p>
      <h2>1. Tránh nắng gắt trực tiếp</h2>
      <p>Ánh nắng mạnh làm gỗ sẫm màu không đều. Hãy đặt sản phẩm cách cửa sổ hướng tây ít nhất một mét.</p>
      <h2>2. Lau bằng khăn mềm hơi ẩm</h2>
      <p>Không dùng hóa chất tẩy rửa. Một chiếc khăn cotton vắt thật khô là đủ, sau đó lau lại bằng khăn khô.</p>
      <h2>3. Dưỡng dầu mỗi 3 đến 6 tháng</h2>
      <p>Thoa một lớp mỏng dầu gỗ hoặc sáp ong, để 15 phút rồi lau sạch phần thừa. Gỗ sẽ sáng và mượt trở lại.</p>
      <h2>4. Giữ độ ẩm ổn định</h2>
      <p>Mùa nồm, hãy mở máy hút ẩm hoặc điều hòa chế độ khô để tránh gỗ bị trương.</p>
      <h2>5. Dùng lót ly và lót nồi</h2>
      <p>Vết nước và nhiệt là kẻ thù số một của bề mặt gỗ. Một bộ lót ly đẹp vừa bảo vệ, vừa trang trí.</p>`,
  },
  {
    slug: 'mot-ngay-o-xuong-td-handmade',
    title: 'Một ngày ở xưởng: từ tấm gỗ thô đến món quà khắc tên',
    excerpt: 'Theo chân những người thợ để xem một chiếc bảng tên gia đình được làm ra như thế nào.',
    date: '2026-11-02', readTime: '6 phút đọc', art: 'plaque', tone: 'teak',
    body: `
      <p>Bảy giờ sáng, xưởng bắt đầu bằng mùi gỗ teak mới xẻ. Mỗi đơn hàng khắc tên đều đi qua bốn công đoạn.</p>
      <h2>Chọn gỗ</h2>
      <p>Thợ chọn tấm gỗ có vân đẹp, không mắt chết, độ ẩm dưới 12% để không cong vênh.</p>
      <h2>Thiết kế và duyệt mẫu</h2>
      <p>Nội dung khắc được dàn trang trên máy tính rồi gửi khách duyệt qua Zalo. Chỉ khi khách đồng ý, xưởng mới bắt đầu khắc.</p>
      <h2>Cắt và khắc laser</h2>
      <p>Máy laser khắc từng nét với độ sâu được căn chỉnh theo loại gỗ, để chữ sắc nét mà không cháy xém.</p>
      <h2>Chà nhám và phủ dầu</h2>
      <p>Đây là công đoạn mất thời gian nhất: chà tay qua ba cấp giấy nhám, phủ ba lớp dầu, mỗi lớp cách nhau sáu tiếng.</p>`,
  },
  {
    slug: 'goi-y-qua-tet-doanh-nghiep-2027',
    title: 'Gợi ý quà Tết doanh nghiệp 2027: tinh tế, bền lâu, đậm dấu ấn thương hiệu',
    excerpt: 'Những món quà gỗ khắc logo giúp đối tác nhớ đến bạn suốt cả năm, không chỉ trong dịp Tết.',
    date: '2026-10-20', readTime: '5 phút đọc', art: 'calendar', tone: 'oak',
    body: `
      <p>Quà Tết doanh nghiệp không cần đắt, nhưng cần được dùng và được nhớ. Đồ gỗ khắc logo đáp ứng cả hai.</p>
      <h2>Lịch gỗ vạn niên</h2>
      <p>Đặt trên bàn làm việc của đối tác suốt 365 ngày, logo của bạn luôn hiện diện.</p>
      <h2>Hộp quà gỗ đựng trà</h2>
      <p>Kết hợp với trà đặc sản, hộp gỗ có thể tái sử dụng làm hộp đựng đồ cá nhân.</p>
      <h2>Bộ lót ly khắc logo</h2>
      <p>Chi phí hợp lý cho số lượng lớn, phù hợp tặng nhân viên và khách hàng thân thiết.</p>
      <p>Liên hệ xưởng để nhận báo giá và mẫu thiết kế miễn phí cho đơn từ 30 sản phẩm.</p>`,
  },
];

export const formatDate = (d: string) =>
  new Date(d + 'T00:00:00').toLocaleDateString('vi-VN', { day: 'numeric', month: 'long', year: 'numeric' });
