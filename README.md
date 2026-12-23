# Tuần tra – kiểm soát

Web app chạy offline trên iPhone (Safari, thêm vào Màn hình chính): quét QR CCCD, GPLX, chụp biển số, tra cứu tạm giữ GPLX, xuất gói Excel + ảnh cuối ca.

- Bản chạy: `index.html`, `sw.js`, `manifest.json`, icon.
- Mã nguồn: `ma-nguon/app.html`; `ma-nguon/build.py` ghép thư viện jsQR 1.4.0, SheetJS xlsx 0.18.5 (mini), JSZip 3.10.1 và logo vào `index.html`.
- Dữ liệu tuần tra chỉ lưu trong máy (IndexedDB, mã hóa AES-GCM theo mã PIN). Kho này không chứa dữ liệu.

- `ocr/`: bộ đọc chữ Tesseract.js 5.1.1 (lõi LSTM, gói vie + eng best_int), chạy trong máy.
- `nhap-xlvp.html`: trang hỗ trợ nhập XLVP, chạy offline trên máy nội bộ (mở bằng Chrome/Edge): nạp gói tuần tra, chỉ hiện các lượt có vi phạm, chép từng ô, trạng thái Chưa nhập / Đã nhập / Thiếu thông tin, xuất bảng đối chiếu. Thứ tự ô: hằng `NHOM_NHAP` trong `ma-nguon/nhap-xlvp.html`.

## Từ bản 0.18.0

- Quét chung: "Quét QR giấy tờ" giữ camera mở, tự nhận CCCD, GPLX, đăng ký xe; "Chụp/chọn ảnh giấy tờ" nhận nhiều ảnh, không có QR thì nhận loại theo chữ, không chắc thì hỏi.
- Kết quả: "Không vi phạm" lưu ngay; "Có vi phạm" mở phần hành vi, số biên bản, tạm giữ, ảnh vi phạm.
- File Excel có 3 bảng: "Đã kiểm soát" (mọi lượt, rút gọn), "Vi phạm" (đủ thông tin, mỗi hành vi một dòng, chung mã lượt), "Tổng hợp ca".

## Giao diện (từ bản 0.20.0)

- Trang chính: nút "Quét giấy tờ", số lượt, việc cần làm. Lượt đang nhập chia 4 bước: Giấy tờ, Đối chiếu, Kết quả, Vi phạm. Mã nguồn: `ma-nguon/giao-dien.js` (chỉ vẽ lại từ các ô `f_...`), khung và màu trong `ma-nguon/app.html`.
- Máy ảnh quét chung: quét QR liên tiếp; giấy tờ không có QR thì bấm nút chụp, máy ảnh vẫn mở.
- Hành vi chọn nhanh theo loại xe: hằng `HV_NHANH` (mã trong `hanh_vi.json` và tên ngắn). Đây là danh sách tạm chọn; nội dung lưu vào lượt luôn là nguyên văn danh mục.
- Biểu mẫu đưa ô còn thiếu lên đầu (`gomThieu`), tự lưu khi đóng hoặc ẩn app. Lượt mới và lượt đang sửa đều có nháp, mở lại đúng bước.
- Nền sáng, nền tối hoặc theo iPhone.

## Biên bản, quyết định (từ bản 0.19.0)

- Sau khi chọn hành vi vi phạm, bấm "Lưu, lập biên bản" để mở luôn biên bản của lượt. Các mẫu dùng chung dữ liệu và lập theo thứ tự (hàm `bmBuoc`):
  - Tạm giữ xe (có hoặc không kèm giấy tờ): biên bản vi phạm hành chính, biên bản niêm phong, quyết định tạm giữ.
  - Chỉ tạm giữ giấy tờ: biên bản vi phạm hành chính, quyết định tạm giữ.
- Mở lại ở mục Danh sách hoặc Việc cần làm. Mã nguồn: `ma-nguon/bieu-mau.js` (nội dung mẫu, ghi file Word), phần màn hình trong `ma-nguon/app.html`.
- Biểu mẫu theo Nghị định 118/2021/NĐ-CP, được sửa đổi, bổ sung bởi Nghị định 68/2025/NĐ-CP và Nghị định 190/2025/NĐ-CP: Mẫu biên bản số 01, 26 và Mẫu quyết định số 20.
- Thể thức theo Phụ lục I Nghị định 30/2020/NĐ-CP: khổ A4, lề, cỡ chữ, đường kẻ, số trang. Số trang chỉ có trong file Word, không có khi in trực tiếp từ app.
- Ô chưa có dữ liệu in dòng chấm để ghi tay. App không tự điền giờ lập, số quyết định, thời hạn tạm giữ, quyền giải trình.
- Xuất Word, xem trước, in. Gói cuối ca có thêm thư mục `bieu-mau/` chứa các biểu mẫu đã lưu.
- Luật Xử lý vi phạm hành chính số 40/2026/QH16 có hiệu lực từ 01/01/2028. Khi có nghị định mới thay biểu mẫu thì sửa `bieu-mau.js`.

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
