# Tuần tra – kiểm soát

Web app chạy offline trên iPhone (Safari, thêm vào Màn hình chính): quét QR CCCD, GPLX, chụp biển số, tra cứu tạm giữ GPLX, xuất gói Excel + ảnh cuối ca.

- Bản chạy: `index.html`, `sw.js`, `manifest.json`, icon.
- Mã nguồn: `ma-nguon/app.html`; `ma-nguon/build.py` ghép thư viện jsQR 1.4.0, SheetJS xlsx 0.18.5 (mini), JSZip 3.10.1 và logo vào `index.html`.
- Dữ liệu tuần tra chỉ lưu trong máy (IndexedDB, mã hóa AES-GCM theo mã PIN). Kho này không chứa dữ liệu.

- `ocr/`: bộ đọc chữ Tesseract.js 5.1.1 (lõi LSTM, gói vie + eng best_int), chạy trong máy.
- `nhap-xlvp.html`: trang hỗ trợ nhập XLVP, chạy offline trên máy nội bộ (mở bằng Chrome/Edge): nạp gói tuần tra, chép từng ô, đánh dấu đã nhập, xuất bảng đối chiếu.

Bản 0.3 – chạy thử bằng dữ liệu giả trước khi dùng thật.
