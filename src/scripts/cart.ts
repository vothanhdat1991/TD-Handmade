// Giỏ hàng lưu trong trình duyệt (localStorage). Không cần server.
export interface CartItem {
  key: string;
  slug: string;
  name: string;
  price: number;
  qty: number;
  tone: string;
  image?: string;
  engraving?: string;
  option?: string;
}

const KEY = 'tdh-cart-v1';
const MAX_QTY = 99;

export const fmt = (n: number) => n.toLocaleString('vi-VN') + '₫';

export function getCart(): CartItem[] {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(raw) ? raw.filter((i) => i && i.slug && i.qty > 0) : [];
  } catch {
    return [];
  }
}

function save(items: CartItem[]) {
  localStorage.setItem(KEY, JSON.stringify(items));
  window.dispatchEvent(new CustomEvent('cart:change', { detail: items }));
}

export function addItem(item: Omit<CartItem, 'key' | 'qty'>, qty = 1) {
  const key = [item.slug, item.engraving || '', item.option || ''].join('|');
  const items = getCart();
  const found = items.find((i) => i.key === key);
  if (found) found.qty = Math.min(MAX_QTY, found.qty + qty);
  else items.push({ ...item, key, qty: Math.min(MAX_QTY, qty) });
  save(items);
}

export function setQty(key: string, qty: number) {
  let items = getCart();
  if (qty <= 0) items = items.filter((i) => i.key !== key);
  else items = items.map((i) => (i.key === key ? { ...i, qty: Math.min(MAX_QTY, qty) } : i));
  save(items);
}

export function removeItem(key: string) {
  save(getCart().filter((i) => i.key !== key));
}

export function clearCart() {
  save([]);
}

export function totals(items = getCart(), threshold = 500000, fee = 30000) {
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const count = items.reduce((s, i) => s + i.qty, 0);
  const shipping = subtotal === 0 || subtotal >= threshold ? 0 : fee;
  return { subtotal, count, shipping, total: subtotal + shipping };
}

const toneColor: Record<string, string> = { oak: '#C29A6E', walnut: '#5C3B27', pine: '#D9B686', teak: '#8A5532' };

export function thumb(item: CartItem) {
  if (item.image) return `<img src="${esc(item.image)}" alt="" width="72" height="90" loading="lazy">`;
  const c = toneColor[item.tone] || toneColor.oak;
  return `<span class="thumb-swatch" style="background:linear-gradient(135deg,${c},#2B1F16 180%)" aria-hidden="true">${esc(item.name.charAt(0))}</span>`;
}

export function esc(s: string) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}
