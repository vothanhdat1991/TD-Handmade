<?php
// Nhận form liên hệ, đặt làm riêng và báo giá doanh nghiệp.
require __DIR__ . '/_lib.php';
mb_internal_encoding('UTF-8');

$data = read_json();
rate_limit('contact');

$types = ['contact' => 'Liên hệ', 'custom' => 'Đặt làm riêng', 'b2b' => 'Báo giá doanh nghiệp'];
$type = array_key_exists($data['type'] ?? '', $types) ? $data['type'] : 'contact';
$fields = [];
foreach ((array) ($data['fields'] ?? []) as $k => $v) {
    $k = clean((string) $k, 40);
    if ($k === '') continue;
    $fields[$k] = mb_substr(trim(strip_tags((string) $v)), 0, 2000);
    if (count($fields) >= 15) break;
}
$name = $fields['Họ và tên'] ?? '';
$phone = preg_replace('/[^\d+]/', '', $fields['Số điện thoại'] ?? '');
if (mb_strlen($name) < 2) respond(422, ['ok' => false, 'error' => 'Vui lòng nhập họ tên.']);
if (!preg_match('/^(0|\+84)\d{9,10}$/', $phone)) respond(422, ['ok' => false, 'error' => 'Số điện thoại chưa đúng.']);

ensure_data_dir();
@file_put_contents(DATA_DIR . '/messages.jsonl', json_encode(['at' => date('c'), 'type' => $type, 'fields' => $fields], JSON_UNESCAPED_UNICODE) . "\n", FILE_APPEND | LOCK_EX);

$rows = '';
foreach ($fields as $k => $v) $rows .= '<tr><td style="padding:6px 12px 6px 0;vertical-align:top"><b>' . h($k) . '</b></td><td style="padding:6px 0">' . nl2br(h($v)) . '</td></tr>';
$html = '<div style="font-family:Arial,sans-serif;color:#2B1F16"><h2 style="font-family:Georgia,serif">' . $types[$type] . '</h2><table>' . $rows . '</table></div>';
send_mail(SHOP_EMAIL, '[' . $types[$type] . '] ' . $name . ' · ' . $phone, $html, $fields['Email'] ?? '');

respond(200, ['ok' => true]);
