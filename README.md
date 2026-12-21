# Tuần tra – kiểm soát

Web app chạy offline trên iPhone (Safari, thêm vào Màn hình chính): quét QR CCCD, GPLX, chụp biển số, tra cứu tạm giữ GPLX, xuất gói Excel + ảnh cuối ca.

- Bản chạy: `index.html`, `sw.js`, `manifest.json`, icon.
- Mã nguồn: `ma-nguon/app.html`; `ma-nguon/build.py` ghép thư viện jsQR 1.4.0, SheetJS xlsx 0.18.5 (mini), JSZip 3.10.1 và logo vào `index.html`.
- Dữ liệu tuần tra chỉ lưu trong máy (IndexedDB, mã hóa AES-GCM theo mã PIN). Kho này không chứa dữ liệu.

- `ocr/`: bộ đọc chữ Tesseract.js 5.1.1 (lõi LSTM, gói vie + eng best_int), chạy trong máy.
- `nhap-xlvp.html`: trang hỗ trợ nhập XLVP, chạy offline trên máy nội bộ (mở bằng Chrome/Edge): nạp gói tuần tra, chép từng ô, đánh dấu đã nhập, xuất bảng đối chiếu.

Bản 0.3 – chạy thử bằng dữ liệu giả trước khi dùng thật.

## Đăng nhập bằng tài khoản quản trị cấp (từ bản 0.13.0, máy chủ Firebase)

- Vào app: nhập tên đăng nhập và mật khẩu do quản trị cấp. Chọn "Ghi nhớ đăng nhập" thì lần sau vào thẳng. Lần đầu đăng nhập trên máy cần có mạng.
- Tài khoản lưu trên Firebase (Authentication + Firestore). Máy chủ chỉ chứa thông tin tài khoản: tên đăng nhập, họ tên, đơn vị, quyền, ngày hạn, trạng thái khóa, lần đăng nhập cuối. Dữ liệu tuần tra (CCCD, GPLX, ảnh) không gửi lên máy chủ.
- Mỗi tài khoản có số ngày được truy cập (mặc định 30). Hết hạn, bị khóa hoặc bị đặt lại mật khẩu thì app đăng xuất khi có mạng (kiểm tra khi mở app và 10 phút một lần). Dữ liệu đã lưu vẫn còn trong máy.
- `quan-tri.html`: quản trị tạo tài khoản một bước (mật khẩu tạo ngẫu nhiên), tìm và lọc theo trạng thái, gia hạn nhanh, đặt hạn, khóa, mở khóa, đặt lại mật khẩu, đổi quyền, thao tác hàng loạt, xem lần đăng nhập cuối, xuất CSV.
- Luật Firestore do trang quản trị tạo: chỉ quản trị được ghi; cán bộ chỉ đọc hồ sơ của mình; không ai đọc được mật khẩu.
- Cấu hình máy chủ: `FB` trong `ma-nguon/app.html` và `FB_GOC` trong `ma-nguon/quan-tri.html`. Cách đăng ký Firebase: xem hướng dẫn quản trị.
- App chặn khi đồng hồ máy bị chỉnh lùi quá 1 ngày.
- Bản 0.12.x dùng `tai-khoan.txt` ký số đăng qua GitHub. Đã thay bằng Firebase; tài khoản cũ phải tạo lại.
