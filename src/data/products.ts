// ===== DANH MỤC SẢN PHẨM =====
// Thêm ảnh thật: đặt file vào public/images/products/ rồi khai báo images: ['/images/products/ten-anh.webp']
// Khi chưa có ảnh, website tự hiển thị ảnh minh họa vẽ bằng SVG theo "art" và "tone".

export type Tone = 'oak' | 'walnut' | 'pine' | 'teak';
export type Art =
  | 'clock' | 'wallart' | 'lamp' | 'shelf' | 'tray' | 'box'
  | 'plaque' | 'coaster' | 'calendar' | 'mirror' | 'vase' | 'keychain';

export interface Product {
  slug: string;
  name: string;
  category: string;
  price: number;
  compareAt?: number;
  short: string;
  description: string[];
  material: string;
  size: string;
  leadTime: string;
  engravable?: boolean;
  options?: { name: string; values: string[] };
  badge?: string;
  collections: string[];
  art: Art;
  tone: Tone;
  images?: string[];
  featured?: boolean;
}

export const categories = [
  { slug: 'dong-ho-go', name: 'Đồng hồ gỗ', blurb: 'Nhịp thời gian chậm rãi trên thớ gỗ tự nhiên.', art: 'clock', tone: 'walnut' },
  { slug: 'tranh-go', name: 'Tranh gỗ', blurb: 'Tranh khắc laser và ghép lớp 3D cho bức tường có câu chuyện.', art: 'wallart', tone: 'oak' },
  { slug: 'den-go', name: 'Đèn gỗ', blurb: 'Ánh sáng ấm xuyên qua những đường cắt tinh xảo.', art: 'lamp', tone: 'pine' },
  { slug: 'ke-gia-treo', name: 'Kệ & giá treo', blurb: 'Gọn gàng, mộc mạc, bền bỉ cho từng góc nhà.', art: 'shelf', tone: 'teak' },
  { slug: 'khay-hop', name: 'Khay & hộp gỗ', blurb: 'Vật dụng nhỏ, hoàn thiện kỹ, dùng mỗi ngày.', art: 'tray', tone: 'walnut' },
  { slug: 'qua-khac-ten', name: 'Quà khắc tên', blurb: 'Một cái tên, một lời chúc, khắc lại mãi mãi.', art: 'plaque', tone: 'oak' },
] as const;

export const collections = [
  { slug: 'giang-sinh', name: 'Giáng sinh ấm áp', kicker: 'Mùa lễ hội 2026', blurb: 'Đồ trang trí và quà tặng gỗ cho mùa đông an lành.', tone: 'walnut', art: 'wallart' },
  { slug: 'tet-dinh-mui', name: 'Tết Đinh Mùi 2027', kicker: 'Đón xuân', blurb: 'Lịch gỗ, tranh treo và hộp quà biếu Tết trang nhã.', tone: 'teak', art: 'calendar' },
  { slug: 'tan-gia', name: 'Quà tân gia', kicker: 'Nhà mới, niềm vui mới', blurb: 'Món decor bền lâu để chúc mừng một khởi đầu.', tone: 'oak', art: 'clock' },
  { slug: 'khac-ten', name: 'Cá nhân hóa', kicker: 'Khắc theo yêu cầu', blurb: 'Khắc tên, ngày kỷ niệm hoặc lời nhắn riêng của bạn.', tone: 'pine', art: 'plaque' },
] as const;

export const products: Product[] = [
  {
    slug: 'dong-ho-treo-tuong-moc-an', name: 'Đồng hồ treo tường Mộc An', category: 'dong-ho-go',
    price: 690000, compareAt: 790000, badge: 'Bán chạy', featured: true,
    short: 'Mặt gỗ óc chó nguyên tấm, kim đồng thau, máy chạy êm không tiếng tích tắc.',
    description: [
      'Mộc An được tiện từ một tấm gỗ óc chó nguyên khối, giữ nguyên vân gỗ tự nhiên nên mỗi chiếc là duy nhất.',
      'Bộ máy quét kim êm, không phát ra tiếng tích tắc, phù hợp cả phòng ngủ. Bề mặt hoàn thiện bằng dầu gỗ gốc thực vật, an toàn và dễ vệ sinh.',
    ],
    material: 'Gỗ óc chó, kim đồng thau', size: 'Đường kính 30 cm, dày 2 cm', leadTime: 'Có sẵn, giao 2–4 ngày',
    engravable: true, collections: ['tan-gia', 'khac-ten'], art: 'clock', tone: 'walnut',
  },
  {
    slug: 'dong-ho-de-ban-nhip', name: 'Đồng hồ để bàn Nhịp', category: 'dong-ho-go',
    price: 390000, featured: true,
    short: 'Khối gỗ sồi tối giản, mặt số khắc laser, đặt bàn làm việc hay kệ sách đều đẹp.',
    description: [
      'Một khối gỗ sồi được bo cạnh mềm, mặt số khắc laser sâu và sắc nét.',
      'Kích thước nhỏ gọn, chân đế phẳng vững chắc. Có thể khắc thêm tên hoặc lời nhắn ở mặt sau.',
    ],
    material: 'Gỗ sồi trắng', size: '12 × 12 × 5 cm', leadTime: 'Có sẵn, giao 2–4 ngày',
    engravable: true, collections: ['khac-ten', 'giang-sinh'], art: 'clock', tone: 'oak',
  },
  {
    slug: 'tranh-go-3d-nui-rung', name: 'Tranh gỗ 3D Núi Rừng', category: 'tranh-go',
    price: 1290000, badge: 'Thủ công 100%', featured: true,
    short: 'Năm lớp gỗ ghép tạo chiều sâu như một bức phong cảnh sống trên tường.',
    description: [
      'Từng lớp núi được cắt riêng, nhuộm màu bằng sáp gỗ và ghép tay để tạo hiệu ứng chiều sâu.',
      'Khung gỗ thông dày, có móc treo sẵn. Phù hợp phòng khách, phòng làm việc hoặc làm quà tân gia.',
    ],
    material: 'Gỗ thông, ván bạch dương', size: '60 × 40 cm', leadTime: 'Làm theo đơn 5–7 ngày',
    collections: ['tan-gia', 'tet-dinh-mui'], art: 'wallart', tone: 'oak',
  },
  {
    slug: 'tranh-khac-ban-do-viet-nam', name: 'Tranh khắc Bản đồ Việt Nam', category: 'tranh-go',
    price: 890000,
    short: 'Bản đồ dải đất hình chữ S khắc laser trên gỗ tự nhiên, có thể đánh dấu nơi bạn sinh ra.',
    description: [
      'Đường nét bản đồ được khắc laser tinh xảo trên tấm gỗ thông ghép. Bạn có thể yêu cầu đánh dấu quê hương, nơi gặp nhau hay những nơi đã đi qua.',
      'Món quà ý nghĩa cho người con xa xứ, đối tác nước ngoài hoặc dịp kỷ niệm.',
    ],
    material: 'Gỗ thông ghép', size: '30 × 60 cm', leadTime: 'Làm theo đơn 3–5 ngày',
    engravable: true, collections: ['khac-ten', 'tet-dinh-mui'], art: 'wallart', tone: 'pine',
  },
  {
    slug: 'den-ngu-anh-trang', name: 'Đèn ngủ Ánh Trăng', category: 'den-go',
    price: 590000, compareAt: 650000, badge: 'Mới', featured: true,
    short: 'Ánh sáng vàng 2700K dịu nhẹ xuyên qua họa tiết cắt laser, sạc USB-C.',
    description: [
      'Thân đèn ghép từ các tấm gỗ cắt họa tiết trăng và mây. Khi bật, ánh sáng hắt lên tường thành những mảng bóng mềm mại.',
      'Pin sạc USB-C dùng 8–10 giờ, chạm để chỉnh 3 mức sáng.',
    ],
    material: 'Gỗ thông, đèn LED 2700K', size: '15 × 15 × 22 cm', leadTime: 'Có sẵn, giao 2–4 ngày',
    engravable: true, collections: ['giang-sinh', 'khac-ten'], art: 'lamp', tone: 'pine',
  },
  {
    slug: 'den-ban-ghep-tam', name: 'Đèn bàn Ghép Tầng', category: 'den-go',
    price: 820000,
    short: 'Những vòng gỗ xếp tầng tạo hình chiếc đèn vừa là decor vừa là ánh sáng đọc sách.',
    description: [
      'Thiết kế xếp tầng lấy cảm hứng từ ruộng bậc thang. Chụp đèn bằng giấy dó Việt Nam cho ánh sáng tán đều.',
      'Dây điện bọc vải, công tắc đồng xoay cổ điển.',
    ],
    material: 'Gỗ tần bì, giấy dó', size: 'Cao 38 cm, đế 18 cm', leadTime: 'Làm theo đơn 5–7 ngày',
    collections: ['tan-gia'], art: 'lamp', tone: 'teak',
  },
  {
    slug: 'ke-treo-tuong-ba-tang', name: 'Kệ treo tường Ba Tầng', category: 'ke-gia-treo',
    price: 750000, featured: true,
    short: 'Kệ gỗ tràm chịu lực 8 kg mỗi tầng, lắp đặt chỉ trong 10 phút.',
    description: [
      'Ba tầng kệ so le giúp bày cây nhỏ, sách và đồ lưu niệm thật gọn gàng.',
      'Đi kèm bộ vít nở và hướng dẫn lắp đặt. Gỗ tràm được sấy khô chống cong vênh.',
    ],
    material: 'Gỗ tràm', size: '60 × 15 × 50 cm', leadTime: 'Có sẵn, giao 2–4 ngày',
    collections: ['tan-gia'], art: 'shelf', tone: 'teak',
  },
  {
    slug: 'gia-treo-chia-khoa', name: 'Giá treo chìa khóa Về Nhà', category: 'ke-gia-treo',
    price: 290000,
    short: 'Năm móc đồng và khay nhỏ để thư, khắc tên gia đình ở mặt trước.',
    description: [
      'Đặt ngay lối vào để chìa khóa không bao giờ thất lạc. Khay nhỏ phía trên để thư từ hoặc kính mát.',
      'Khắc tên gia đình hoặc lời chào miễn phí.',
    ],
    material: 'Gỗ sồi, móc đồng thau', size: '35 × 12 × 6 cm', leadTime: 'Làm theo đơn 2–3 ngày',
    engravable: true, collections: ['tan-gia', 'khac-ten'], art: 'shelf', tone: 'oak',
  },
  {
    slug: 'khay-go-oc-cho-tra-chieu', name: 'Khay gỗ óc chó Trà Chiều', category: 'khay-hop',
    price: 480000, featured: true,
    short: 'Khay tiện tay từ gỗ óc chó, quai cầm khoét sâu, phủ dầu an toàn thực phẩm.',
    description: [
      'Dùng bày trà bánh, trái cây hay làm khay trang trí bàn sofa.',
      'Phủ dầu khoáng và sáp ong an toàn thực phẩm. Vệ sinh bằng khăn ẩm, tránh ngâm nước.',
    ],
    material: 'Gỗ óc chó', size: '40 × 25 × 4 cm', leadTime: 'Có sẵn, giao 2–4 ngày',
    engravable: true, collections: ['tet-dinh-mui', 'giang-sinh'], art: 'tray', tone: 'walnut',
  },
  {
    slug: 'hop-qua-go-an-tam', name: 'Hộp quà gỗ An Tâm', category: 'khay-hop',
    price: 350000, featured: true,
    short: 'Hộp gỗ nắp trượt khắc họa tiết, đựng trà, trang sức hay làm hộp quà biếu.',
    description: [
      'Nắp trượt êm, ghép mộng thủ công không dùng đinh. Lót vải nhung bên trong theo yêu cầu.',
      'Khắc logo doanh nghiệp miễn phí cho đơn từ 30 hộp.',
    ],
    material: 'Gỗ thông', size: '20 × 15 × 8 cm', leadTime: 'Có sẵn, giao 2–4 ngày',
    engravable: true, options: { name: 'Lót trong', values: ['Không lót', 'Nhung đỏ', 'Nhung xanh rêu'] },
    collections: ['tet-dinh-mui', 'khac-ten'], art: 'box', tone: 'pine',
  },
  {
    slug: 'bo-lot-ly-go-bon-mua', name: 'Bộ lót ly Bốn Mùa', category: 'khay-hop',
    price: 220000, badge: 'Quà tặng',
    short: 'Bốn lót ly gỗ khắc họa tiết xuân hạ thu đông, kèm giá đỡ.',
    description: [
      'Bốn chiếc lót ly mỗi chiếc một mùa, mặt dưới có đệm chống trượt.',
      'Đóng trong hộp kraft, sẵn sàng làm quà tặng.',
    ],
    material: 'Gỗ tần bì', size: 'Đường kính 10 cm, bộ 4 chiếc', leadTime: 'Có sẵn, giao 2–4 ngày',
    engravable: true, collections: ['giang-sinh', 'khac-ten'], art: 'coaster', tone: 'oak',
  },
  {
    slug: 'bang-ten-gia-dinh', name: 'Bảng tên Gia Đình', category: 'qua-khac-ten',
    price: 450000, featured: true, badge: 'Khắc tên',
    short: 'Bảng gỗ treo cửa khắc tên gia đình và năm dọn về, chống nước ngoài trời.',
    description: [
      'Khắc laser tên gia đình, số nhà hoặc lời chào. Phủ 3 lớp dầu ngoài trời, bền màu dưới nắng mưa.',
      'Gửi bản xem trước qua Zalo để bạn duyệt trước khi khắc.',
    ],
    material: 'Gỗ teak', size: '40 × 15 cm', leadTime: 'Làm theo đơn 2–3 ngày',
    engravable: true, collections: ['tan-gia', 'khac-ten'], art: 'plaque', tone: 'teak',
  },
  {
    slug: 'lich-go-2027', name: 'Lịch gỗ vạn niên 2027', category: 'qua-khac-ten',
    price: 380000, badge: 'Tết 2027',
    short: 'Lịch để bàn xoay khối gỗ, dùng mãi không cần thay, khắc logo hoặc tên riêng.',
    description: [
      'Các khối gỗ xoay để hiển thị ngày và tháng, dùng được nhiều năm.',
      'Lựa chọn quà biếu Tết doanh nghiệp được ưa chuộng nhất tại xưởng.',
    ],
    material: 'Gỗ sồi', size: '18 × 6 × 10 cm', leadTime: 'Có sẵn, giao 2–4 ngày',
    engravable: true, collections: ['tet-dinh-mui', 'khac-ten'], art: 'calendar', tone: 'oak',
  },
  {
    slug: 'guong-go-tron-binh-minh', name: 'Gương gỗ tròn Bình Minh', category: 'ke-gia-treo',
    price: 980000,
    short: 'Khung gỗ tràm uốn tia nắng bao quanh gương tròn, điểm nhấn cho lối vào.',
    description: [
      'Hai mươi bốn nan gỗ được chuốt tay, xếp tỏa tròn như ánh bình minh.',
      'Gương Bỉ chống mốc, móc treo chịu lực.',
    ],
    material: 'Gỗ tràm, gương Bỉ', size: 'Đường kính 70 cm', leadTime: 'Làm theo đơn 7–10 ngày',
    collections: ['tan-gia'], art: 'mirror', tone: 'teak',
  },
  {
    slug: 'binh-cam-hoa-go-tien', name: 'Bình cắm hoa khô Tiện Tay', category: 'khay-hop',
    price: 320000,
    short: 'Bình gỗ tiện nguyên khối, lòng ống thủy tinh, cắm hoa khô hay cành lá tươi.',
    description: [
      'Tiện thủ công trên máy tiện gỗ, mỗi chiếc mang một dáng hơi khác nhau.',
      'Ống thủy tinh bên trong có thể tháo rời để cắm hoa tươi.',
    ],
    material: 'Gỗ xà cừ', size: 'Cao 20 cm', leadTime: 'Có sẵn, giao 2–4 ngày',
    collections: ['giang-sinh', 'tet-dinh-mui'], art: 'vase', tone: 'walnut',
  },
  {
    slug: 'moc-khoa-go-khac-ten', name: 'Móc khóa gỗ khắc tên', category: 'qua-khac-ten',
    price: 69000,
    short: 'Móc khóa gỗ khắc tên, chữ ký hoặc logo, quà nhỏ cho sự kiện và đồng nghiệp.',
    description: [
      'Gỗ dày 5 mm, vòng khóa thép không gỉ. Khắc hai mặt theo yêu cầu.',
      'Giá ưu đãi cho đơn số lượng từ 50 chiếc.',
    ],
    material: 'Gỗ óc chó hoặc sồi', size: '6 × 3 cm', leadTime: 'Làm theo đơn 1–2 ngày',
    engravable: true, options: { name: 'Loại gỗ', values: ['Gỗ sồi', 'Gỗ óc chó'] },
    collections: ['khac-ten', 'giang-sinh'], art: 'keychain', tone: 'oak',
  },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const getCollection = (slug: string) => collections.find((c) => c.slug === slug);
