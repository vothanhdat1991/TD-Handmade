// Bảng giá dùng cho api/order.php để kiểm tra giá phía server (chống sửa giá trên trình duyệt).
import { products } from '../../data/products';
import { site } from '../../data/site';

export function GET() {
  const data = {
    shipping: { threshold: site.freeShipThreshold, fee: site.shippingFee },
    products: Object.fromEntries(
      products.map((p) => [p.slug, { name: p.name, price: p.price, engravable: !!p.engravable, options: p.options?.values ?? [] }]),
    ),
  };
  return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } });
}
