<?php
// Nhận đơn hàng từ trang thanh toán, kiểm tra giá theo products.json, gửi email và lưu bản sao.
require __DIR__ . '/_lib.php';
mb_internal_encoding('UTF-8');

$data = read_json();
rate_limit('order');

$catalog = json_decode(@file_get_contents(__DIR__ . '/products.json') ?: '', true);
if (!$catalog) respond(500, ['ok' => false, 'error' => 'Không đọc được bảng giá.']);

$c = $data['customer'] ?? [];
$customer = [
    'name'     => clean($c['name'] ?? '', 80),
    'phone'    => preg_replace('/[^\d+]/', '', (string) ($c['phone'] ?? '')),
    'email'    => clean($c['email'] ?? '', 120),
    'province' => clean($c['province'] ?? '', 60),
    'ward'     => clean($c['ward'] ?? '', 80),
    'address'  => clean($c['address'] ?? '', 200),
    'note'     => clean($c['note'] ?? '', 500),
];
if (mb_strlen($customer['name']) < 2) respond(422, ['ok' => false, 'error' => 'Vui lòng nhập họ tên.']);
if (!preg_match('/^(0|\+84)(3|5|7|8|9)\d{8}$/', $customer['phone'])) respond(422, ['ok' => false, 'error' => 'Số điện thoại chưa đúng.']);
if ($customer['email'] && !filter_var($customer['email'], FILTER_VALIDATE_EMAIL)) respond(422, ['ok' => false, 'error' => 'Email chưa đúng.']);
if (!$customer['province'] || !$customer['ward'] || !$customer['address']) respond(422, ['ok' => false, 'error' => 'Vui lòng nhập đầy đủ địa chỉ.']);

$payment = ($data['payment'] ?? '') === 'bank' ? 'bank' : 'cod';
$items = [];
$subtotal = 0;
foreach (array_slice((array) ($data['items'] ?? []), 0, 50) as $it) {
    $slug = (string) ($it['slug'] ?? '');
    $p = $catalog['products'][$slug] ?? null;
    if (!$p) continue;
    $qty = max(1, min(99, (int) ($it['qty'] ?? 1)));
    $option = clean($it['option'] ?? '', 40);
    if ($option && !in_array($option, $p['options'], true)) $option = '';
    $engraving = $p['engravable'] ? clean($it['engraving'] ?? '', 40) : '';
    $line = $p['price'] * $qty;
    $subtotal += $line;
    $items[] = compact('slug', 'qty', 'option', 'engraving', 'line') + ['name' => $p['name'], 'price' => $p['price']];
}
if (!$items) respond(422, ['ok' => false, 'error' => 'Giỏ hàng trống hoặc sản phẩm không còn bán.']);

$ship = $subtotal >= $catalog['shipping']['threshold'] ? 0 : (int) $catalog['shipping']['fee'];
$total = $subtotal + $ship;
$orderId = 'TDH' . date('ymd') . strtoupper(substr(bin2hex(random_bytes(3)), 0, 4));

// Lưu bản sao đơn hàng
ensure_data_dir();
@file_put_contents(DATA_DIR . '/orders.jsonl', json_encode([
    'id' => $orderId, 'at' => date('c'), 'customer' => $customer, 'payment' => $payment,
    'items' => $items, 'subtotal' => $subtotal, 'shipping' => $ship, 'total' => $total,
], JSON_UNESCAPED_UNICODE) . "\n", FILE_APPEND | LOCK_EX);

// Email
$rows = '';
foreach ($items as $i) {
    $extra = ($i['option'] ? '<br><small>' . h($i['option']) . '</small>' : '') . ($i['engraving'] ? '<br><small>Khắc: “' . h($i['engraving']) . '”</small>' : '');
    $rows .= '<tr><td style="padding:8px;border-bottom:1px solid #eee">' . h($i['name']) . $extra . '</td><td style="padding:8px;border-bottom:1px solid #eee;text-align:center">' . $i['qty'] . '</td><td style="padding:8px;border-bottom:1px solid #eee;text-align:right">' . vnd($i['line']) . '</td></tr>';
}
$payText = $payment === 'bank' ? 'Chuyển khoản ngân hàng (nội dung: ' . $orderId . ')' : 'Thanh toán khi nhận hàng (COD)';
$addr = h($customer['address'] . ', ' . $customer['ward'] . ', ' . $customer['province']);
$body = function (string $intro) use ($orderId, $customer, $rows, $subtotal, $ship, $total, $payText, $addr) {
    return '<div style="font-family:Arial,sans-serif;color:#2B1F16;max-width:600px">'
        . '<h2 style="font-family:Georgia,serif">' . $intro . '</h2>'
        . '<p><b>Mã đơn:</b> ' . $orderId . '<br><b>Khách hàng:</b> ' . h($customer['name']) . '<br><b>Điện thoại:</b> ' . h($customer['phone'])
        . ($customer['email'] ? '<br><b>Email:</b> ' . h($customer['email']) : '') . '<br><b>Địa chỉ:</b> ' . $addr
        . '<br><b>Thanh toán:</b> ' . h($payText) . ($customer['note'] ? '<br><b>Ghi chú:</b> ' . h($customer['note']) : '') . '</p>'
        . '<table style="width:100%;border-collapse:collapse"><tr style="background:#F7F2EA"><th style="padding:8px;text-align:left">Sản phẩm</th><th style="padding:8px">SL</th><th style="padding:8px;text-align:right">Thành tiền</th></tr>' . $rows . '</table>'
        . '<p style="text-align:right">Tạm tính: ' . vnd($subtotal) . '<br>Giao hàng: ' . ($ship ? vnd($ship) : 'Miễn phí') . '<br><b style="font-size:18px">Tổng cộng: ' . vnd($total) . '</b></p></div>';
};
send_mail(SHOP_EMAIL, "[Đơn mới] $orderId · " . $customer['name'] . ' · ' . vnd($total), $body('Đơn hàng mới'), $customer['email']);
if ($customer['email']) {
    send_mail($customer['email'], "Xác nhận đơn hàng $orderId · " . SHOP_NAME, $body('Cảm ơn bạn đã đặt hàng tại ' . SHOP_NAME));
}

respond(200, ['ok' => true, 'orderId' => $orderId, 'total' => $total]);
