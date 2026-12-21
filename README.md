# Tuần tra – kiểm soát

Web app chạy offline trên iPhone (Safari, thêm vào Màn hình chính): quét QR CCCD, GPLX, chụp biển số, tra cứu tạm giữ GPLX, xuất gói Excel + ảnh cuối ca.

- Bản chạy: `index.html`, `sw.js`, `manifest.json`, icon.
- Mã nguồn: `ma-nguon/app.html`; `ma-nguon/build.py` ghép thư viện jsQR 1.4.0, SheetJS xlsx 0.18.5 (mini), JSZip 3.10.1 và logo vào `index.html`.
- Dữ liệu tuần tra chỉ lưu trong máy (IndexedDB, mã hóa AES-GCM theo mã PIN). Kho này không chứa dữ liệu.

- `ocr/`: bộ đọc chữ Tesseract.js 5.1.1 (lõi LSTM, gói vie + eng best_int), chạy trong máy.
- `nhap-xlvp.html`: trang hỗ trợ nhập XLVP, chạy offline trên máy nội bộ (mở bằng Chrome/Edge): nạp gói tuần tra, chép từng ô, đánh dấu đã nhập, xuất bảng đối chiếu.

Bản 0.3 – chạy thử bằng dữ liệu giả trước khi dùng thật.

## Đăng nhập bằng tài khoản quản trị cấp (từ bản 0.12.0)

- Vào app: nhập tên đăng nhập và mật khẩu do quản trị cấp. Chọn "Ghi nhớ đăng nhập" thì lần sau vào thẳng. Lần đầu đăng nhập trên máy cần có mạng.
- Mỗi tài khoản có số ngày được truy cập (mặc định 30). Hết hạn, bị khóa hoặc bị đặt lại mật khẩu thì app đăng xuất và không vào được. Dữ liệu đã lưu vẫn còn trong máy.
- `quan-tri.html`: quản trị tạo tài khoản, gia hạn, đặt lại mật khẩu, khóa, xóa. Trang tự đăng file `tai-khoan.txt` (đã ký số ECDSA P-256) lên kho bằng mã truy cập GitHub của quản trị.
- `tai-khoan.txt` không chứa mật khẩu hay họ tên dạng đọc được: chỉ có mã băm tên đăng nhập, mã kiểm tra mật khẩu (PBKDF2 300.000 vòng), hồ sơ mã hóa, ngày hạn, quyền.
- App chỉ chứa khóa công khai (`KHOA_CONG_KHAI`). Khóa riêng chỉ ở máy quản trị và file `khoa-quan-tri-tuantra.json`, không bao giờ đưa lên kho.
- Hạn chế: không có máy chủ. Khóa và gia hạn có hiệu lực khi máy có mạng tải được `tai-khoan.txt`. App chặn khi đồng hồ máy bị chỉnh lùi quá 1 ngày.
