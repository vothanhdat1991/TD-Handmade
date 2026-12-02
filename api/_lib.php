<?php
require __DIR__ . '/config.php';

function respond(int $code, array $data): void {
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

function read_json(): array {
    if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') respond(405, ['ok' => false, 'error' => 'Phương thức không hợp lệ.']);
    $raw = file_get_contents('php://input', false, null, 0, 64 * 1024);
    $data = json_decode($raw ?: '', true);
    if (!is_array($data)) respond(400, ['ok' => false, 'error' => 'Dữ liệu không hợp lệ.']);
    // Honeypot: bot thường điền ô ẩn "website"
    if (!empty($data['website'])) respond(200, ['ok' => true, 'orderId' => 'TDH000000', 'total' => 0]);
    return $data;
}

function clean(?string $s, int $max = 200): string {
    $s = trim(strip_tags((string) $s));
    $s = preg_replace('/[\r\n]+/', ' ', $s);
    return mb_substr($s, 0, $max);
}

function ensure_data_dir(): void {
    if (!is_dir(DATA_DIR)) @mkdir(DATA_DIR, 0750, true);
    $ht = DATA_DIR . '/.htaccess';
    if (!file_exists($ht)) @file_put_contents($ht, "Require all denied\nDeny from all\n");
}

function rate_limit(string $bucket): void {
    ensure_data_dir();
    $ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
    $file = DATA_DIR . '/rl_' . $bucket . '_' . md5($ip) . '.json';
    $now = time();
    $hits = array_filter(json_decode(@file_get_contents($file) ?: '[]', true) ?: [], fn($t) => $t > $now - 600);
    if (count($hits) >= RATE_LIMIT) respond(429, ['ok' => false, 'error' => 'Bạn gửi quá nhiều lần, vui lòng thử lại sau ít phút.']);
    $hits[] = $now;
    @file_put_contents($file, json_encode(array_values($hits)), LOCK_EX);
}

function send_mail(string $to, string $subject, string $html, string $replyTo = ''): bool {
    $headers = [
        'MIME-Version: 1.0',
        'Content-Type: text/html; charset=UTF-8',
        'From: ' . mb_encode_mimeheader(SHOP_NAME) . ' <' . FROM_EMAIL . '>',
    ];
    if ($replyTo && filter_var($replyTo, FILTER_VALIDATE_EMAIL)) $headers[] = 'Reply-To: ' . $replyTo;
    return @mail($to, mb_encode_mimeheader($subject, 'UTF-8'), $html, implode("\r\n", $headers), '-f' . FROM_EMAIL);
}

function vnd(int $n): string { return number_format($n, 0, ',', '.') . '₫'; }
function h(string $s): string { return htmlspecialchars($s, ENT_QUOTES, 'UTF-8'); }
