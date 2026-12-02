<?php
// ===== CẤU HÌNH NHẬN ĐƠN HÀNG =====
// Email nhận thông báo đơn hàng và liên hệ (nên là email theo tên miền tạo trong hPanel > Emails).
const SHOP_EMAIL = 'hello@tdhandmade.vn';
// Email gửi đi. Trên Hostinger, nên dùng một hộp thư thật thuộc tên miền của bạn.
const FROM_EMAIL = 'no-reply@tdhandmade.vn';
const SHOP_NAME  = 'TD Handmade';
// Thư mục lưu bản sao đơn hàng (đã chặn truy cập công khai bằng .htaccess)
const DATA_DIR   = __DIR__ . '/_data';
// Giới hạn số lần gửi mỗi IP trong 10 phút (chống spam)
const RATE_LIMIT = 8;
