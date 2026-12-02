// ===== THÔNG TIN CỬA HÀNG: chỉnh sửa tại đây =====
export const site = {
  name: 'TD Handmade',
  tagline: 'Decor gỗ thủ công, làm bằng tay, giữ trọn hơi ấm',
  description:
    'TD Handmade chế tác đồ decor gỗ thủ công: đồng hồ, tranh gỗ, đèn ngủ, kệ treo, khay và quà tặng khắc tên theo yêu cầu. Giao hàng toàn quốc, thanh toán khi nhận hàng.',
  phone: '0900 000 000',          // TODO: số điện thoại thật
  phoneHref: 'tel:+84900000000',
  zalo: 'https://zalo.me/0900000000', // TODO
  messenger: 'https://m.me/tdhandmade', // TODO
  facebook: 'https://facebook.com/tdhandmade', // TODO
  instagram: 'https://instagram.com/tdhandmade', // TODO
  email: 'hello@tdhandmade.vn',   // TODO
  address: 'Quận 12, TP. Hồ Chí Minh', // TODO
  hours: '8:00 – 20:00, Thứ 2 – Chủ nhật',
  // Thông tin chuyển khoản (dùng để tạo mã VietQR tự động)
  bank: {
    bankId: 'VCB',               // Mã ngân hàng theo VietQR: VCB, TCB, MB, ACB, BIDV, VPB...
    bankName: 'Vietcombank',
    accountNo: '0000000000',     // TODO: số tài khoản thật
    accountName: 'NGUYEN VAN A', // TODO: tên chủ tài khoản (viết hoa, không dấu)
  },
  freeShipThreshold: 500000,
  shippingFee: 30000,
};

export const nav = [
  { label: 'Cửa hàng', href: '/san-pham/' },
  { label: 'Bộ sưu tập', href: '/bo-suu-tap/' },
  { label: 'Đặt làm riêng', href: '/dat-lam-rieng/' },
  { label: 'Doanh nghiệp', href: '/doanh-nghiep/' },
  { label: 'Câu chuyện', href: '/gioi-thieu/' },
  { label: 'Nhật ký xưởng', href: '/blog/' },
];

export const formatVND = (n: number) => n.toLocaleString('vi-VN') + '₫';
