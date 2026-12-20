# Tuần tra – kiểm soát

Web app chạy offline trên iPhone (Safari, thêm vào Màn hình chính): quét QR CCCD, GPLX, chụp biển số, tra cứu tạm giữ GPLX, xuất gói Excel + ảnh cuối ca.

- Bản chạy: `index.html`, `sw.js`, `manifest.json`, icon.
- Mã nguồn: `ma-nguon/app.html`; `ma-nguon/build.py` ghép thư viện jsQR 1.4.0, SheetJS xlsx 0.18.5 (mini), JSZip 3.10.1 và logo vào `index.html`.
- Dữ liệu tuần tra chỉ lưu trong máy (IndexedDB, mã hóa AES-GCM theo mã PIN). Kho này không chứa dữ liệu.

- `ocr/`: bộ đọc chữ Tesseract.js 5.1.1 (lõi LSTM, gói vie + eng best_int), chạy trong máy.
- `nhap-xlvp.html`: trang hỗ trợ nhập XLVP, chạy offline trên máy nội bộ (mở bằng Chrome/Edge): nạp gói tuần tra, chép từng ô, đánh dấu đã nhập, xuất bảng đối chiếu.

Bản 0.3 – chạy thử bằng dữ liệu giả trước khi dùng thật.

## Key sử dụng và tài khoản con (từ bản 0.11.0)

- Vào app: đặt mật khẩu một lần (từ 6 ký tự), chọn "Ghi nhớ trên máy này" thì lần sau không phải nhập lại. Mật khẩu không được lưu; app lưu khóa giải mã (không xuất ra được) trong máy, dữ liệu vẫn mã hóa. Khi ghi nhớ, dữ liệu chỉ được bảo vệ bằng mã khóa màn hình iPhone. Nút "Khóa app, bắt nhập lại mật khẩu" xóa ghi nhớ. Mã PIN cũ vẫn mở được như mật khẩu.
- `quan-tri.html`: trang quản trị. Tạo khóa ký (ECDSA P-256, khóa riêng mã hóa bằng mật khẩu quản trị, chỉ lưu trên máy quản trị và file sao lưu), tạo tài khoản con (mã, họ tên, đơn vị, mã thiết bị, quyền), cấp key 30 ngày, gia hạn, thu hồi key, khóa tài khoản, tạo `thu-hoi.txt`.
- App chỉ chứa khóa công khai (`KHOA_CONG_KHAI` trong `ma-nguon/app.html` và `ma-nguon/quan-tri.html`). Để trống thì chưa bật quản lý key, app dùng đủ chức năng.
- Key gắn với mã thiết bị. Quyền: nhập lượt mới, sửa lượt đã lưu, xóa lượt và xóa dữ liệu ca. Xem và xuất dữ liệu luôn được phép, kể cả khi key hết hạn.
- Hạn chế: không có máy chủ. Thu hồi chỉ có hiệu lực khi máy tải được `thu-hoi.txt` (đặt ở thư mục gốc kho) hoặc nạp tay. App chặn khi đồng hồ máy bị chỉnh lùi quá 1 ngày so với lần dùng trước, nhưng không chặn được mọi cách chỉnh giờ.
- Không bao giờ đưa file `khoa-quan-tri-tuantra.json` lên kho.
