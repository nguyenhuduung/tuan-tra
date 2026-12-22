/* ===================== BIÊN BẢN, QUYẾT ĐỊNH =====================
   Biểu mẫu theo Phụ lục Nghị định 118/2021/NĐ-CP, đã sửa đổi bởi Nghị định 68/2025/NĐ-CP và Nghị định 190/2025/NĐ-CP:
   - Mẫu biên bản số 01 (biên bản vi phạm hành chính): bản thay thế ban hành kèm theo Nghị định 190/2025/NĐ-CP.
   - Mẫu biên bản số 15 (biên bản tạm giữ), số 26 (biên bản niêm phong), Mẫu quyết định số 20 (quyết định tạm giữ):
     bản của Nghị định 118/2021/NĐ-CP, thay cụm từ theo khoản 15 Điều 1 Nghị định 190/2025/NĐ-CP.
   Thể thức, kỹ thuật trình bày theo Phụ lục I Nghị định 30/2020/NĐ-CP: khổ A4, lề, cỡ chữ, đường kẻ, số trang.
   Mỗi mẫu dựng một lần thành danh sách khối (đoạn, dòng điền, bảng, ô ký). Danh sách này vẽ ra trang xem trước và ghi ra file Word,
   nên hai bản luôn giống nhau. Ô chưa có dữ liệu in dòng chấm để ghi tay; app không tự đoán. */
const BIEU_MAU = [
  { ma: "MBB01", ten: "Biên bản vi phạm hành chính", mau: "Mẫu biên bản số 01", tep: "BienBanVPHC" },
  { ma: "MBB15", ten: "Biên bản tạm giữ tang vật, phương tiện, giấy phép, chứng chỉ hành nghề", mau: "Mẫu biên bản số 15", tep: "BienBanTamGiu" },
  { ma: "MQD20", ten: "Quyết định tạm giữ tang vật, phương tiện, giấy phép, chứng chỉ hành nghề", mau: "Mẫu quyết định số 20", tep: "QuyetDinhTamGiu" },
  { ma: "MBB26", ten: "Biên bản niêm phong tang vật, phương tiện bị tạm giữ", mau: "Mẫu biên bản số 26", tep: "BienBanNiemPhong" }
];
const LY_DO_GIU = [
  "Để xác minh tình tiết mà nếu không tạm giữ thì không có căn cứ ra quyết định xử phạt (điểm a khoản 1 Điều 125 Luật Xử lý vi phạm hành chính).",
  "Để ngăn chặn ngay hành vi vi phạm hành chính mà nếu không tạm giữ thì sẽ gây hậu quả nghiêm trọng cho xã hội (điểm b khoản 1 Điều 125 Luật Xử lý vi phạm hành chính).",
  "Để bảo đảm thi hành quyết định xử phạt (điểm c khoản 1 Điều 125 Luật Xử lý vi phạm hành chính)."
];
/* Ô nhập của phần biểu mẫu. [mã, nhãn, kiểu, gợi ý]; kiểu: chu | dai | gio (ngày giờ) | ngay | mảng lựa chọn. nho: ghi nhớ cho lượt sau (không phải dữ liệu người vi phạm). */
const NHOM_BM = [
  { ten: "Cơ quan, cán bộ lập biên bản", o: [["cqtren", "Tên cơ quan chủ quản trực tiếp", "chu"], ["cq", "Tên cơ quan lập biên bản", "chu"], ["cblap", "Họ và tên người lập biên bản", "chu"], ["cbchucvu", "Chức vụ", "chu"], ["cbcq", "Cơ quan của người lập biên bản", "chu"]] },
  { ten: "Số, thời gian, địa điểm", o: [["sobb", "Số biên bản vi phạm hành chính", "chu"], ["giolap", "Bắt đầu lập biên bản", "gio"], ["gioxong", "Lập xong biên bản", "gio"], ["noilap", "Địa điểm lập biên bản", "chu"], ["lydolap", "Lý do lập biên bản tại trụ sở hoặc địa điểm khác (nếu có)", "chu"], ["linhvuc", "Biên bản vi phạm hành chính về (lĩnh vực)", "chu"], ["cancu", "Căn cứ lập biên bản", "dai", "Ví dụ: kết quả ghi nhận của phương tiện, thiết bị kỹ thuật nghiệp vụ"], ["soto", "Số tờ", "chu"], ["soban", "Số bản", "chu"]] },
  { ten: "Người vi phạm", o: [["doituong", "Đối tượng vi phạm", ["Cá nhân", "Tổ chức"]], ["nghe", "Nghề nghiệp", "chu"], ["noio", "Nơi ở hiện tại", "chu"], ["tctten", "Tên của tổ chức", "chu", "", "tc"], ["tcdc", "Địa chỉ trụ sở chính", "chu", "", "tc"], ["tcms", "Mã số doanh nghiệp", "chu", "", "tc"], ["tcgp", "Số GCN đăng ký đầu tư/doanh nghiệp hoặc GP thành lập/đăng ký hoạt động", "chu", "", "tc"], ["tcgpngay", "Ngày cấp", "ngay", "", "tc"], ["tcgpnoi", "Nơi cấp", "chu", "", "tc"], ["tcdd", "Người đại diện theo pháp luật", "chu", "", "tc"], ["tcddgt", "Giới tính người đại diện theo pháp luật", ["", "Nam", "Nữ"], "", "tc"], ["tcddcd", "Chức danh", "chu", "", "tc"], ["tcuq", "Người đại diện theo ủy quyền", "chu", "", "tc"], ["tcuqgt", "Giới tính người đại diện theo ủy quyền", ["", "Nam", "Nữ"], "", "tc"]] },
  { ten: "Hành vi, ý kiến", o: [["hanhvi", "Hành vi vi phạm hành chính", "dai"], ["dieukhoan", "Quy định tại", "dai"], ["thiethai", "Cá nhân, tổ chức bị thiệt hại (nếu có)", "chu"], ["ykvp", "Ý kiến trình bày của người vi phạm", "dai"], ["ykck", "Ý kiến của đại diện chính quyền, người chứng kiến (nếu có)", "dai"], ["ykth", "Ý kiến của cá nhân, tổ chức bị thiệt hại (nếu có)", "dai"]] },
  { ten: "Người chứng kiến, đại diện chính quyền, phiên dịch", o: [["ckten", "Người chứng kiến", "chu"], ["cknghe", "Nghề nghiệp", "chu"], ["ckdc", "Địa chỉ", "chu"], ["cqten", "Đại diện chính quyền", "chu"], ["cqcv", "Chức vụ", "chu"], ["cqcq", "Cơ quan", "chu"], ["pdten", "Người phiên dịch", "chu"], ["pdnghe", "Nghề nghiệp", "chu"], ["pddc", "Địa chỉ", "chu"]] },
  { ten: "Giải trình, hẹn làm việc", o: [["giaitrinh", "Quyền giải trình (khoản 1 Điều 61)", ["Để trống, ghi tay", "Không được quyền giải trình", "Được quyền giải trình", "Có hành vi được, có hành vi không"]], ["gtkhong", "Hành vi không được giải trình, quy định tại", "dai", "Chỉ ghi khi biên bản có nhiều hành vi"], ["gtduoc", "Hành vi được giải trình, quy định tại", "dai", "Chỉ ghi khi biên bản có nhiều hành vi"], ["gtnguoi", "Chức danh, cơ quan của người có thẩm quyền xử phạt", "chu"], ["hengio", "Yêu cầu có mặt vào", "gio"], ["hennoi", "Địa điểm làm việc", "chu"], ["dientu", "Nhận biên bản, quyết định bằng phương thức điện tử (số điện thoại, thư điện tử, tài khoản định danh)", "chu"], ["khongky", "Mục \"không ký biên bản\"", ["Không in", "In để ghi tay"]]] },
  { ten: "Tạm giữ", o: [["giupt", "Phương tiện: tình trạng, đặc điểm", "dai", "Để trống nếu không tạm giữ"], ["giugt", "Giấy tờ: tình trạng, đặc điểm", "dai", "Để trống nếu không tạm giữ"], ["giughi", "Ghi chú", "chu"], ["sobbtg", "Số biên bản tạm giữ (nếu lập riêng)", "chu"], ["giolaptg", "Bắt đầu lập biên bản tạm giữ (nếu lập riêng)", "gio"], ["gioxongtg", "Lập xong biên bản tạm giữ", "gio"]] },
  { ten: "Quyết định tạm giữ", o: [["soqd", "Số quyết định", "chu"], ["qdcqtren", "Tên cơ quan chủ quản trực tiếp", "chu"], ["qdcq", "Tên cơ quan ra quyết định", "chu"], ["diadanh", "Địa danh", "chu"], ["ngayqd", "Ngày ra quyết định", "ngay"], ["qdthamquyen", "Thẩm quyền ban hành (chức danh và cơ quan)", "chu", "Ví dụ: Trạm trưởng Trạm Cảnh sát giao thông ..."], ["gqxp", "Số quyết định giao quyền xử phạt (nếu có)", "chu"], ["gqxpngay", "Ngày quyết định giao quyền", "ngay"], ["lydogiu", "Lý do tạm giữ", "dai", "", "lydo"], ["hangiu", "Thời hạn tạm giữ", "chu", "Ví dụ: 07 ngày làm việc"], ["giutu", "Từ ngày", "ngay"], ["giuden", "Đến ngày", "ngay"], ["noigiu", "Địa điểm tạm giữ", "chu"], ["qdthuchien", "Gửi cho (để tổ chức thực hiện)", "chu"], ["qdphoihop", "Gửi cho (để biết và phối hợp thực hiện)", "chu"], ["kychucvu", "Chức vụ của người ký", "chu"], ["kyten", "Họ và tên người ký", "chu"]] },
  { ten: "Niêm phong", o: [["sobbnp", "Số biên bản niêm phong", "chu"], ["giolapnp", "Bắt đầu lập biên bản niêm phong", "gio"], ["gioxongnp", "Lập xong biên bản niêm phong", "gio"], ["noinp", "Địa điểm lập biên bản niêm phong", "chu"], ["gdten", "Người thành niên trong gia đình người vi phạm (khi người vi phạm vắng mặt)", "chu"], ["gdnghe", "Nghề nghiệp", "chu"], ["gddc", "Địa chỉ", "chu"], ["bqten", "Người bảo quản tang vật, phương tiện", "chu"], ["bqcv", "Chức vụ", "chu"], ["bqcq", "Cơ quan", "chu"], ["npdd", "Đặc điểm niêm phong", "dai", "Vị trí dán niêm phong, tình trạng khi niêm phong"], ["npyk", "Ý kiến bổ sung khác (nếu có)", "dai"]] }
];
const BM_NHO = ["cqtren", "cq", "cbcq", "linhvuc", "cbchucvu", "gtnguoi", "hennoi", "qdcqtren", "qdcq", "diadanh", "qdthamquyen", "noigiu", "qdthuchien", "qdphoihop", "kychucvu", "kyten", "bqten", "bqcv", "bqcq"];
/* Nhóm ô nhập dùng cho từng mẫu (không ghi ở đây thì mẫu nào cũng dùng) và nhóm mở sẵn khi lập mẫu đó */
const NHOM_CUA_MAU = { "Cơ quan, cán bộ lập biên bản": ["MBB01", "MBB15", "MBB26"], "Hành vi, ý kiến": ["MBB01", "MBB15"], "Người chứng kiến, đại diện chính quyền, phiên dịch": ["MBB01", "MBB15", "MBB26"], "Quyết định tạm giữ": ["MQD20"], "Niêm phong": ["MBB26"], "Giải trình, hẹn làm việc": ["MBB01", "MBB15"] };
const NHOM_MO = { MBB01: ["Cơ quan, cán bộ lập biên bản", "Số, thời gian, địa điểm"], MBB15: ["Tạm giữ"], MQD20: ["Tạm giữ", "Quyết định tạm giữ"], MBB26: ["Tạm giữ", "Niêm phong"] };

/* Câu trong danh mục có phần "Phạt tiền từ ... thực hiện hành vi": biên bản chỉ ghi hành vi, chưa ghi mức phạt */
function gonHanhVi(t) {
  /* bỏ ghi chú mức phạt chủ xe, tổ chức kèm cuối câu */
  t = String(t || "").trim().replace(/\s*[.;]?\s*\(Phạt (?:chủ xe|cá nhân, tổ chức)[\s\S]*$/, "").replace(/\.\s*Phạt chủ xe[\s\S]*$/, "").replace(/[;.\s]+$/, "");
  if (!/^Phạt (tiền|cảnh cáo)/.test(t)) return t;
  const m = /thực hiện (?:một trong (?:các|những) )?hành vi(?: vi phạm)?(?: sau đây)?:?\s+(.+)$/s.exec(t);
  const g = (m ? m[1] : t.replace(/^Phạt (?:tiền )?(?:từ [\d.]+ đồng đến [\d.]+ đồng|cảnh cáo)\s*/, "").replace(/^đối với cá nhân, từ [\d.]+ đồng đến [\d.]+ đồng đối với tổ chức\s*/, "").replace(/^đối với\s+/, "")).replace(/^hành vi(?: vi phạm)?:?\s+/, "").replace(/^quy định tại/, "vi phạm quy định tại");
  return g.charAt(0).toUpperCase() + g.slice(1);
}
const tachNgay = t => { let m = /^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/.exec(t || ""); if (m) return { d: m[3], m: m[2], y: m[1], h: m[4] || "", p: m[5] || "" }; m = /^(\d{2})\/(\d{2})\/(\d{4})(?: (\d{2}):(\d{2}))?/.exec(t || ""); return m ? { d: m[1], m: m[2], y: m[3], h: m[4] || "", p: m[5] || "" } : null; };
const bmNgay = t => { const x = tachNgay(t); return x ? `${x.d}/${x.m}/${x.y}` : "..../..../........"; };
const bmGio = t => { const x = tachNgay(t); return x && x.h ? `${x.h} giờ ${x.p} phút, ngày ${x.d}/${x.m}/${x.y}` : `.... giờ .... phút, ngày ${bmNgay(t)}`; };
/* Thể thức theo Phụ lục I Nghị định 30/2020/NĐ-CP: số nhỏ hơn 10 thêm số 0; tháng 1, 2 thêm số 0, tháng 3 đến 9 thì không */
const bmSo = v => /^\d$/.test(v || "") ? "0" + v : bmCham(v, 8);
const bmThang = m => +m > 2 ? String(+m) : m;
/* chỗ chấm dài được ngắt dòng ở giữa, để đoạn canh đều hai lề không bị giãn chữ */
const chamNgat = t => String(t).replace(/\.{9,}/g, x => x.replace(/\.{3}(?=\.)/g, "...\u200b"));
const bmCham = (v, n) => v ? String(v) : ".".repeat(n || 40);

/* Giá trị ban đầu lấy từ lượt đã lưu, thông tin ca, phần đã ghi nhớ. Không tự điền giờ lập, số quyết định, thời hạn, quyền giải trình. */
function bmMacDinh(l, ca, nho) {
  const giu = String(l.tamgiu || "").split("; ").filter(Boolean), hv = dsHanhVi(l);
  const moTa = `Hồi ${bmGio(l.thoigian)}, tại ${bmCham(l.diadiem)}, ${l.ten ? "ông (bà) " + l.ten : "người vi phạm"} điều khiển ${l.loaipt && l.loaipt !== "Khác" ? l.loaipt.charAt(0).toLowerCase() + l.loaipt.slice(1) : "phương tiện"} biển số ${bmCham(l.bienso, 16)} đã có ${hv.length > 1 ? "các hành vi" : "hành vi"}:`;
  const pt = giu.includes("Phương tiện"), gt = giu.filter(x => x !== "Phương tiện");
  const dd = [["Màu sơn", l.mausac], ["số khung", l.sokhung], ["số máy", l.somay]].filter(x => x[1]).map(x => x[0] + " " + x[1]).join(", ");
  return Object.assign({ cqtren: "CÔNG AN TỈNH GIA LAI", cq: "PHÒNG CẢNH SÁT GIAO THÔNG", cbcq: "Trạm Cảnh sát giao thông Tuy Phước, Phòng Cảnh sát giao thông Công an tỉnh Gia Lai", qdcqtren: "CÔNG AN TỈNH GIA LAI", qdcq: "PHÒNG CẢNH SÁT GIAO THÔNG", diadanh: "Gia Lai", linhvuc: "trật tự, an toàn giao thông đường bộ" }, nho || {}, {
    cblap: (ca || {}).canbo || "", sobb: l.sobb || "", noilap: l.diadiem || "", doituong: "Cá nhân", noio: l.diachi || "", giaitrinh: "Để trống, ghi tay", khongky: "Không in",
    hanhvi: hv.length ? moTa + "\n" + hv.map((h, i) => (hv.length > 1 ? `${i + 1}. ` : "") + gonHanhVi(h.hanhvi) + ".").join("\n") : "",
    dieukhoan: hv.map((h, i) => h.dieukhoan ? (hv.length > 1 ? `Hành vi ${i + 1}: ` : "") + h.dieukhoan : "").filter(Boolean).join("\n"),
    giupt: pt ? dd : "", giugt: gt.length ? gt.map(x => x === "Giấy phép lái xe" ? [["Hạng", l.hang], ["ngày cấp", l.gplxcap], ["có giá trị đến", l.gplxhan], ["nơi cấp", l.gplxnoicap]].filter(y => y[1]).map(y => y[0] + " " + y[1]).join(", ") : "").join("\n") : "", giughi: l.tamgiughi || ""
  });
}
/* Dòng trong bảng tạm giữ: lấy từ ô Tạm giữ của lượt */
function bmDoGiu(l, b) {
  const giu = String(l.tamgiu || "").split("; ").filter(Boolean), gt = giu.filter(x => x !== "Phương tiện"), ddGt = String(b.giugt || "").split("\n");
  const so = { "Giấy phép lái xe": l.gplx ? " số " + l.gplx : "", "Chứng nhận đăng ký xe": l.bienso ? " của xe biển số " + l.bienso : "", "Chứng nhận kiểm định": l.bienso ? " của xe biển số " + l.bienso : "" };
  return {
    pt: giu.includes("Phương tiện") ? [{ ten: `${l.loaipt && l.loaipt !== "Khác" ? l.loaipt : "Phương tiện"} biển số ${l.bienso || "........"}`, dvt: "Chiếc", sl: "01", loai: [l.nhanhieu, l.soloai].filter(Boolean).join(" "), dd: b.giupt || "", ghi: b.giughi || "" }] : [],
    gt: gt.map((x, i) => ({ ten: x + so[x], dvt: "Bản", sl: "01", loai: "", dd: ddGt[i] || "", ghi: giu.includes("Phương tiện") ? "" : b.giughi || "" }))
  };
}

/* --- Khối dựng mẫu --- d: đoạn, o: dòng điền (nhãn, giá trị; có thể hai cặp), t: bảng, k: các ô ký, dau: phần đầu, sang: sang trang */
const bD = (chu, x) => Object.assign({ k: "d", chu: Array.isArray(chu) ? chu : [chu] }, x), bB = t => ({ t, b: 1 }), bI = t => ({ t, i: 1 });
const bO = (nhan, gt, nhan2, gt2) => ({ k: "o", nhan, gt: String(gt || "").trim(), nhan2, gt2: String(gt2 || "").trim() });
const bNhieu = (gt, so) => String(gt || "").trim() ? String(gt).trim().split(/\n+/).map(x => bD(x.trim())) : Array.from({ length: so || 1 }, () => ({ k: "o", nhan: "", gt: "" }));
const bKy = (...o) => ({ k: "k", o });
function bmDau(cqTren, cq, so, mau, diaDanhNgay) { return { k: "dau", cqTren, cq, so, mau, diaDanhNgay }; }

function dungMau(ma, l, b, coTg) {
  const M = BIEU_MAU.find(x => x.ma === ma), tc = b.doituong === "Tổ chức", ong = tc ? "tổ chức" : "ông (bà)", ong2 = tc ? "Tổ chức" : "Ông (bà)", ca = tc ? "người đại diện của tổ chức" : "cá nhân", caTc = tc ? "tổ chức" : "cá nhân";
  const nguoi = tc ? (b.tcuq || b.tcdd) : l.ten, bt = tc ? b.tctten : l.ten, do_ = bmDoGiu(l, b), r = [];
  const loaiGiu = do_.pt.length && do_.gt.length ? "tang vật, phương tiện vi phạm hành chính và giấy phép, chứng chỉ hành nghề" : do_.gt.length ? "giấy phép, chứng chỉ hành nghề" : do_.pt.length ? "tang vật, phương tiện vi phạm hành chính" : "tang vật, phương tiện vi phạm hành chính, giấy phép, chứng chỉ hành nghề";
  const them = (...x) => x.forEach(y => Array.isArray(y) ? r.push(...y) : r.push(y));
  const soTt = (n, x) => n ? n + ". " + x : x;
  /* Phần thông tin cá nhân, tổ chức dùng chung cho cả bốn mẫu */
  const thongTin = (n, uyQuyen) => tc
    ? [bO(soTt(n, "Tên của tổ chức:"), b.tctten), bO("Địa chỉ trụ sở chính:", b.tcdc), bO("Mã số doanh nghiệp:", b.tcms), bO("Số GCN đăng ký đầu tư/doanh nghiệp hoặc GP thành lập/đăng ký hoạt động:", b.tcgp), bO("Ngày cấp:", b.tcgpngay ? bmNgay(b.tcgpngay) : "", "Nơi cấp:", b.tcgpnoi), bO("Người đại diện theo pháp luật:", b.tcdd, "Giới tính:", b.tcddgt), bO("Chức danh:", b.tcddcd)].concat(uyQuyen ? [bO("Người đại diện theo ủy quyền:", b.tcuq, "Giới tính:", b.tcuqgt)] : [])
    : [bO(soTt(n, "Họ và tên:"), l.ten, "Giới tính:", l.gioitinh), bO("Ngày, tháng, năm sinh:", l.ngaysinh, "Quốc tịch:", l.quoctich), bO("Nghề nghiệp:", b.nghe), bO("Nơi ở hiện tại:", b.noio), bO("Số định danh cá nhân/Hộ chiếu:", l.cccd), bO("Ngày cấp:", l.ngaycap, "Nơi cấp:", l.cccdnoicap)];
  const giaoTrucTiep = (loai, nhan) => [{ k: "sang" }, bD(`${loai} đã giao trực tiếp cho ${ca} ${loai === "Biên bản" ? "vi phạm" : "bị áp dụng biện pháp ngăn chặn tạm giữ " + loaiGiu} vào hồi ${bmGio("")}`), bKy(null, [nhan, "(Ký, ghi rõ họ và tên)", ""])];
  const bang = (dau, rong, ds, lay) => ({ k: "t", dau, rong, dong: (ds.length ? ds : [{}]).map((x, i) => lay(x, i).map(y => y || "")) });
  const lapXong = (gio, soBan, giao) => bD(`Biên bản lập xong hồi ${bmGio(gio)}, gồm ${bmCham(b.soto, 4)} tờ, được lập thành ${soBan} bản có nội dung và giá trị như nhau; đã đọc lại cho những người có tên nêu trên cùng nghe, công nhận là đúng và cùng ký tên dưới đây; ${giao}`);
  const soGiu = coTg ? { so: b.sobbtg, duoi: "BB-TG", ngay: b.giolaptg } : { so: b.sobb, duoi: "BB-VPHC", ngay: b.giolap };
  const cotGiu = ["STT", "Tên tang vật, phương tiện vi phạm hành chính", "Đơn vị tính", "Số lượng", "Chủng loại", "Tình trạng, đặc điểm", "Ghi chú"], rongGiu = [9, 23, 10, 10, 13, 24, 11];
  const dongGiu = (x, i) => [x.ten ? String(i + 1) : "", x.ten, x.dvt, x.sl, x.loai, x.dd, x.ghi];
  const kyVp = [tc ? "NGƯỜI ĐẠI DIỆN\nCỦA TỔ CHỨC VI PHẠM" : "CÁ NHÂN VI PHẠM", "(Ký, ghi rõ họ và tên)", ""];

  if (ma === "MBB01") {
    them(bmDau(b.cqtren, b.cq, `Số: ${bmSo(b.sobb)}/BB-VPHC`, M.mau), bD([bB("BIÊN BẢN VI PHẠM HÀNH CHÍNH")], { giua: 1, to: 1 }), bD([bB("Về " + bmCham(b.linhvuc))], { giua: 1, gach: 1 }));
    them(bD(`Hôm nay, hồi ${bmGio(b.giolap)}, tại ${bmCham(b.noilap, 60)}`));
    if (b.lydolap) them(bD("Lý do lập biên bản tại trụ sở cơ quan của người có thẩm quyền lập biên bản/địa điểm khác: " + b.lydolap));
    them(bO("Căn cứ:", b.cancu), bD([bB("Chúng tôi gồm:")]), bD("1. Người có thẩm quyền lập biên bản:"), bO("Họ và tên:", b.cblap, "Chức vụ:", b.cbchucvu), bO("Cơ quan:", b.cbcq));
    them(bD("2. Với sự chứng kiến của:"));
    if (b.ckten || !b.cqten) them(bO("Họ và tên:", b.ckten, "Nghề nghiệp:", b.cknghe), bO("Địa chỉ:", b.ckdc));
    if (b.cqten) them(bO("Họ và tên:", b.cqten, "Chức vụ:", b.cqcv), bO("Cơ quan:", b.cqcq));
    them(bD("3. Người phiên dịch:"), bO("Họ và tên:", b.pdten, "Nghề nghiệp:", b.pdnghe), bO("Địa chỉ:", b.pddc));
    them(bD([bB(`Tiến hành lập biên bản vi phạm hành chính đối với ${ong} có tên sau đây:`)]), thongTin(1, true));
    them(bD("2. Đã có các hành vi vi phạm hành chính:"), bNhieu(b.hanhvi, 3), bD("3. Quy định tại:"), bNhieu(b.dieukhoan, 2));
    them(bD("4. Cá nhân/tổ chức bị thiệt hại (nếu có):"), bNhieu(b.thiethai), bD(`5. Ý kiến trình bày của ${ca} vi phạm:`), bNhieu(b.ykvp, 2), bD("6. Ý kiến trình bày của đại diện chính quyền, người chứng kiến (nếu có):"), bNhieu(b.ykck), bD("7. Ý kiến trình bày của cá nhân/tổ chức bị thiệt hại (nếu có):"), bNhieu(b.ykth));
    them(bD(`8. Chúng tôi đã yêu cầu ${caTc} vi phạm chấm dứt ngay hành vi vi phạm.`));
    const coGiu = do_.pt.length + do_.gt.length > 0;
    them(bO("9. Các biện pháp ngăn chặn và bảo đảm xử lý vi phạm hành chính được áp dụng (nếu có), gồm:", coGiu ? "Tạm giữ " + loaiGiu + "." : ""));
    if (coGiu && !coTg) them(bD("Tang vật, phương tiện vi phạm hành chính, giấy phép, chứng chỉ hành nghề bị tạm giữ, gồm:"), bang(["STT", "Tên TVPTVPHC, GP, CCHN", "ĐVT", "Số lượng", "Chủng loại", "Tình trạng, đặc điểm", "Ghi chú"], rongGiu, do_.pt.concat(do_.gt), dongGiu), bD("Ngoài những tang vật, phương tiện vi phạm hành chính và các giấy tờ nêu trên, chúng tôi không tạm giữ thêm thứ gì khác."));
    const kg = /^Không được|không$/.test(b.giaitrinh), dg = /^Được|^Có/.test(b.giaitrinh), o = x => x ? "☒" : "☐", nd = (c, t) => c ? (t ? " " + t : /^Có/.test(b.giaitrinh) ? " " + ".".repeat(60) : "") : b.giaitrinh === "Để trống, ghi tay" ? " " + ".".repeat(60) : "";
    const nhieuHv = dsHanhVi(l).length > 1 || b.giaitrinh === "Để trống, ghi tay" || b.gtkhong || b.gtduoc, duoi = nhieuHv ? " đối với hành vi vi phạm quy định tại" : "";
    them(bD("10. Quyền và thời hạn giải trình:"), bD(`a) Không được quyền giải trình (do không thuộc trường hợp quy định tại khoản 1 Điều 61 Luật Xử lý vi phạm hành chính): ${o(kg)}${duoi}${nhieuHv ? nd(kg, b.gtkhong) || " " + ".".repeat(30) : ""}`), bD(`b) Được quyền giải trình (do thuộc trường hợp quy định tại khoản 1 Điều 61 Luật Xử lý vi phạm hành chính): ${o(dg)}${duoi}${nhieuHv ? nd(dg, b.gtduoc) || " " + ".".repeat(30) : ""}`));
    if (!/^Không được/.test(b.giaitrinh)) them(bD(`Trong thời hạn 02 ngày làm việc, kể từ ngày lập biên bản này, ông (bà) ${bmCham(nguoi)} là ${ca} vi phạm có quyền gửi văn bản yêu cầu được giải trình trực tiếp đến ${bmCham(b.gtnguoi)} để thực hiện quyền giải trình.`), bD(`Trong thời hạn 05 ngày làm việc, kể từ ngày lập biên bản này, ông (bà) ${bmCham(nguoi)} là ${ca} vi phạm có quyền gửi văn bản giải trình đến ${bmCham(b.gtnguoi)} để thực hiện quyền giải trình.`));
    them(bD(`Yêu cầu ông (bà) ${bmCham(nguoi)} là ${ca} vi phạm có mặt vào hồi ${bmGio(b.hengio)}, tại ${bmCham(b.hennoi)} để giải quyết vụ việc.`));
    them(lapXong(b.gioxong, bmCham(b.soban, 4), `giao cho ông (bà) ${bmCham(nguoi)} là ${ca} vi phạm 01 bản, ${tc ? "" : tuoiDuoi18(l.ngaysinh, l.thoigian) ? "cha mẹ/người giám hộ của người chưa thành niên vi phạm 01 bản, " : ""}01 bản lưu hồ sơ.`));
    if (b.dientu) them(bD("Số điện thoại/địa chỉ thư điện tử/ứng dụng định danh quốc gia hoặc tài khoản định danh điện tử (có xác thực mức độ 2 trở lên) hoặc gửi qua ứng dụng được quy định trong các văn bản quy phạm pháp luật của ngành, lĩnh vực, địa phương: " + b.dientu));
    if (b.khongky === "In để ghi tay") them(bO(`Lý do ông (bà) ${bmCham(nguoi)} ${ca} vi phạm không ký biên bản:`, ""), bO(`Lý do ông (bà) ${bmCham(b.ckten || b.cqten)} ${b.ckten || !b.cqten ? "người chứng kiến" : "đại diện chính quyền cấp xã"} không ký xác nhận:`, ""));
    them(bKy(kyVp, ["NGƯỜI LẬP BIÊN BẢN", "(Ký, ghi rõ chức vụ, họ và tên)", ""]), bKy(["CÁ NHÂN/NGƯỜI ĐẠI DIỆN\nCỦA TỔ CHỨC BỊ THIỆT HẠI", "(Ký, ghi rõ họ và tên)", ""], ["ĐẠI DIỆN CHÍNH QUYỀN", "(Ký, ghi rõ chức vụ, họ và tên)", ""]), bKy(["NGƯỜI PHIÊN DỊCH", "(Ký, ghi rõ họ và tên)", ""], ["NGƯỜI CHỨNG KIẾN", "(Ký, ghi rõ họ và tên)", ""]), giaoTrucTiep("Biên bản", "NGƯỜI NHẬN BIÊN BẢN"));
  }
  if (ma === "MBB15") {
    them(bmDau(b.cqtren, b.cq, `Số: ${bmSo(b.sobbtg)}/BB-TG`, M.mau), bD([bB("BIÊN BẢN")], { giua: 1, to: 1 }), bD([bB("Tạm giữ tang vật, phương tiện vi phạm hành chính,\ngiấy phép, chứng chỉ hành nghề")], { giua: 1, gach: 1 }));
    them(bD(`Hôm nay, hồi ${bmGio(b.giolaptg)}, tại ${bmCham(b.noilap, 60)}`), bD([bB("Chúng tôi gồm:")]), bD("1. Người có thẩm quyền lập biên bản:"), bO("Họ và tên:", b.cblap, "Chức vụ:", b.cbchucvu), bO("Cơ quan:", b.cbcq), bD("2. Với sự chứng kiến của:"), bO("Họ và tên:", b.ckten, "Nghề nghiệp:", b.cknghe), bO("Địa chỉ:", b.ckdc));
    them(bD([bB(`Tiến hành tạm giữ và lập biên bản tạm giữ ${loaiGiu} của ${ong} có tên sau đây:`)]), thongTin(1));
    them(bD("2. Tang vật, phương tiện vi phạm hành chính bị tạm giữ, gồm:"), bang(cotGiu, rongGiu, do_.pt, dongGiu), bD("3. Giấy phép, chứng chỉ hành nghề bị tạm giữ, gồm:"), bang(["STT", "Tên giấy phép, chứng chỉ hành nghề", "Số lượng", "Tình trạng, đặc điểm", "Ghi chú"], [9, 32, 11, 31, 17], do_.gt, (x, i) => [x.ten ? String(i + 1) : "", x.ten, x.sl, x.dd, x.ghi]));
    them(bD("Ngoài những tang vật, phương tiện vi phạm hành chính và các giấy tờ nêu trên, chúng tôi không tạm giữ thêm thứ gì khác."), bD(`4. Ý kiến trình bày của ${ca} vi phạm:`), bNhieu(b.ykvp, 2), bD("5. Ý kiến trình bày của người chứng kiến (nếu có):"), bNhieu(b.ykck, 2), bD("6. Ý kiến bổ sung (nếu có):"), bNhieu("", 2));
    them(lapXong(b.gioxongtg, bmCham(b.soban, 4), `giao cho ông (bà) ${bmCham(nguoi)} là ${ca} vi phạm 01 bản hoặc cha mẹ/người giám hộ của người chưa thành niên vi phạm 01 bản, 01 bản lưu hồ sơ.`));
    if (b.khongky === "In để ghi tay") them(bO(`Lý do ông (bà) ${bmCham(nguoi)} ${ca} vi phạm không ký biên bản:`, ""));
    them(bKy(kyVp, ["NGƯỜI LẬP BIÊN BẢN", "(Ký, ghi rõ chức vụ, họ và tên)", ""]), bKy(["NGƯỜI CHỨNG KIẾN", "(Ký, ghi rõ họ và tên)", ""], null), giaoTrucTiep("Biên bản", "NGƯỜI NHẬN BIÊN BẢN"));
  }
  if (ma === "MQD20") {
    const n = tachNgay(b.ngayqd);
    them(bmDau(b.qdcqtren, b.qdcq, `Số: ${bmSo(b.soqd)}/QĐ-TG`, M.mau, `${bmCham(b.diadanh, 10)}, ngày ${n ? n.d : "...."} tháng ${n ? bmThang(n.m) : "...."} năm ${n ? n.y : "........"}`), bD([bB("QUYẾT ĐỊNH")], { giua: 1, to: 1 }), bD([bB("Tạm giữ tang vật, phương tiện vi phạm hành chính,\ngiấy phép, chứng chỉ hành nghề")], { giua: 1, gach: 1 }), bD([bB(b.qdthamquyen ? b.qdthamquyen.toUpperCase() : ".".repeat(60))], { giua: 1 }));
    them(bD([bI("Căn cứ Điều 125 Luật Xử lý vi phạm hành chính (sửa đổi, bổ sung năm 2020 và năm 2025);")]));
    them(bD([bI(coTg ? `Căn cứ Biên bản số: ${bmSo(b.sobbtg)}/BB-TG lập ngày ${bmNgay(b.giolaptg)} tạm giữ tang vật, phương tiện vi phạm hành chính, giấy phép, chứng chỉ hành nghề${b.gqxp ? ";" : "."}` : `Căn cứ Biên bản vi phạm hành chính số: ${bmSo(b.sobb)}/BB-VPHC lập ngày ${bmNgay(b.giolap)}${b.gqxp ? ";" : "."}`)]));
    if (b.gqxp) them(bD([bI(`Căn cứ Quyết định số: ${bmSo(b.gqxp)}/QĐ-GQXP ngày ${bmNgay(b.gqxpngay)} về việc giao quyền xử phạt vi phạm hành chính.`)]));
    them(bD([bB("QUYẾT ĐỊNH:")], { giua: 1 }), bD([bB("Điều 1.")]), bD(`1. Tạm giữ ${loaiGiu} đối với ${ong} có tên sau đây:`), thongTin(0));
    them(bD("2. Tang vật, phương tiện vi phạm hành chính, giấy phép, chứng chỉ hành nghề bị tạm giữ theo biên bản tạm giữ kèm theo Quyết định này."), b.lydogiu ? bD("3. Lý do tạm giữ: " + b.lydogiu) : [bO("3. Lý do tạm giữ:", ""), bO("", "")]);
    them(bD(`4. Thời hạn tạm giữ: ${bmCham(b.hangiu, 8)}${b.hangiu ? "" : " ngày"}, từ ngày ${bmNgay(b.giutu)} đến ngày ${bmNgay(b.giuden)}`), bO("5. Địa điểm tạm giữ:", b.noigiu));
    if (b.coNp) them(bD("6. Việc niêm phong tang vật, phương tiện vi phạm hành chính bị tạm giữ theo thủ tục hành chính được lập thành biên bản kèm theo Quyết định này."));
    them(bD([bB("Điều 2."), " Quyết định này có hiệu lực thi hành kể từ ngày ký."]), bD([bB("Điều 3."), " Quyết định này được:"]));
    them(bD(`1. Giao cho ông (bà) ${bmCham(tc ? b.tcdd : l.ten)} là ${ca} bị áp dụng biện pháp ngăn chặn tạm giữ ${loaiGiu} có tên tại Điều 1 Quyết định này để chấp hành.`), bD(`a) ${ong2} bị áp dụng biện pháp ngăn chặn tạm giữ ${loaiGiu} có tên tại Điều 1 phải nghiêm chỉnh chấp hành Quyết định này.`), bD(`b) ${ong2} ${bmCham(bt)} có quyền khiếu nại hoặc khởi kiện hành chính đối với Quyết định này theo quy định của pháp luật.`));
    them(bD(`2. Gửi cho ${bmCham(b.qdthuchien, 60)} để tổ chức thực hiện.`), bD(`3. Gửi cho ${bmCham(b.qdphoihop, 60)} để biết và phối hợp thực hiện./.`));
    them(bKy({ noiNhan: ["Nơi nhận:", "- Như Điều 3;", "- Lưu: Hồ sơ."] }, [b.kychucvu ? b.kychucvu.toUpperCase() : ".".repeat(30), "(Ký, đóng dấu (nếu có); ghi rõ họ và tên)", b.kyten]), giaoTrucTiep("Quyết định", "NGƯỜI NHẬN QUYẾT ĐỊNH"));
  }
  if (ma === "MBB26") {
    them(bmDau(b.cqtren, b.cq, `Số: ${bmSo(b.sobbnp)}/BB-NPTG`, M.mau), bD([bB("BIÊN BẢN")], { giua: 1, to: 1 }), bD([bB("Niêm phong tang vật, phương tiện vi phạm hành chính\nbị tạm giữ theo thủ tục hành chính")], { giua: 1, gach: 1 }));
    them(bD(coTg ? `Căn cứ Biên bản số: ${bmSo(b.sobbtg)}/BB-TG lập ngày ${bmNgay(b.giolaptg)} tạm giữ tang vật, phương tiện vi phạm hành chính, giấy phép, chứng chỉ hành nghề.` : `Căn cứ Biên bản vi phạm hành chính số: ${bmSo(b.sobb)}/BB-VPHC lập ngày ${bmNgay(b.giolap)}.`));
    them(bD(`Hôm nay, hồi ${bmGio(b.giolapnp)}, tại ${bmCham(b.noinp, 60)}`), bD([bB("Chúng tôi gồm:")]), bD("1. Người có thẩm quyền lập biên bản – Người niêm phong:"), bO("Họ và tên:", b.cblap, "Chức vụ:", b.cbchucvu), bO("Cơ quan:", b.cbcq));
    them(bD("2. Với sự chứng kiến của:"), bO("a) Họ và tên:", b.gdten, "Nghề nghiệp:", b.gdnghe), bO("Địa chỉ:", b.gddc), bO("b) Họ và tên:", b.ckten, "Nghề nghiệp:", b.cknghe), bO("Địa chỉ:", b.ckdc), bO("c) Họ và tên:", b.cqten, "Chức vụ:", b.cqcv), bO("Cơ quan/Tổ chức:", b.cqcq));
    them(bD(`3. ${ong2} vi phạm có tang vật, phương tiện vi phạm hành chính bị tạm giữ phải được niêm phong:`), thongTin(0));
    them(bD("4. Người có trách nhiệm bảo quản tang vật, phương tiện vi phạm hành chính bị tạm giữ phải niêm phong:"), bO("Họ và tên:", b.bqten, "Chức vụ:", b.bqcv), bO("Cơ quan:", b.bqcq));
    them(bD([bB(`Tiến hành niêm phong và lập biên bản niêm phong tang vật, phương tiện vi phạm hành chính bị tạm giữ theo Biên bản số: ${bmSo(soGiu.so)}/${soGiu.duoi}.`)]), bD("1. Tang vật, phương tiện vi phạm hành chính niêm phong, gồm:"), bang(cotGiu, rongGiu, do_.pt.map(x => Object.assign({}, x, { dd: [x.dd, b.npdd].filter(Boolean).join(". ") })), dongGiu));
    them(bD("2. Ý kiến bổ sung khác (nếu có):"), bNhieu(b.npyk, 2), bD(`3. Số tang vật, phương tiện vi phạm hành chính được niêm phong nêu trên đã giao cho ông (bà) ${bmCham(b.bqten)} thuộc cơ quan ${bmCham(b.bqcq)} chịu trách nhiệm bảo quản.`));
    them(lapXong(b.gioxongnp, "03", `giao cho ông (bà) ${bmCham(nguoi)} là ${ca} vi phạm 01 bản, giao cho ông (bà) ${bmCham(b.bqten)} là người bảo quản tang vật, phương tiện vi phạm hành chính được niêm phong 01 bản và 01 bản lưu hồ sơ.`));
    them(bKy(kyVp, ["NGƯỜI NIÊM PHONG", "(Ký, ghi rõ chức vụ, họ và tên)", ""]), bKy(["ĐẠI DIỆN CHÍNH QUYỀN", "(Ký, ghi rõ chức vụ, họ và tên)", ""], ["NGƯỜI BẢO QUẢN TANG VẬT,\nPHƯƠNG TIỆN", "(Ký, ghi rõ chức vụ, họ và tên)", ""]), bKy(["NGƯỜI CHỨNG KIẾN", "(Ký, ghi rõ họ và tên)", ""], null), giaoTrucTiep("Biên bản", "NGƯỜI NHẬN BIÊN BẢN"));
  }
  return r;
}
function tuoiDuoi18(ns, luc) { const a = tachNgay(ns), b = tachNgay(luc); return !!(a && b) && `${+a.y + 18}${a.m}${a.d}` > `${b.y}${b.m}${b.d}`; }

/* --- Vẽ ra trang (xem trước, in) --- */
function veMau(khoi) {
  const T = (the, lop, chu) => { const e = document.createElement(the); if (lop) e.className = lop; if (chu != null) e.textContent = chu; return e; }, trang = T("div", "bm-trang");
  const chu = (e, ds) => { ds.forEach(x => { const o = typeof x === "string" ? { t: x } : x, s = T(o.b ? "b" : o.i ? "i" : "span", "", chamNgat(o.t)); e.append(s); }); return e; };
  const o = (nhan, gt) => { const s = T("span", "bm-gt" + (gt ? "" : " trong"), gt || ""); return [T("span", "bm-nhan", nhan), s]; };
  const oKy = x => { const c = T("div", "bm-ky-o"); if (!x) return c; if (x.noiNhan) { c.className += " nn"; x.noiNhan.forEach((t, i) => c.append(T(i ? "div" : "b", "", t))); return c; } c.append(T("b", "", x[0]), T("i", "", x[1]), T("div", "bm-cho"), T("b", "", x[2])); return c; };
  for (const k of khoi) {
    if (k.k === "d") trang.append(chu(T("p", (k.giua ? "giua" : "") + (k.to ? " to" : "") + (k.gach ? " gach" : "")), k.chu));
    else if (k.k === "o") { const p = T("p", "bm-dong"); if (k.gt && !k.nhan2) p.className = ""; if (k.nhan2 === undefined && k.gt) p.append(T("span", "", k.nhan + " " + k.gt)); else { p.append(...o(k.nhan, k.gt)); if (k.nhan2) p.append(...o(k.nhan2, k.gt2)); } trang.append(p); }
    else if (k.k === "t") { const b = T("table"), h = T("tr"); k.dau.forEach((x, i) => { const c = T("th", "", x); c.style.width = k.rong[i] + "%"; h.append(c); }); b.append(h); k.dong.forEach(d => { const r = T("tr"); d.forEach(x => r.append(T("td", "", x || "\u00a0"))); b.append(r); }); trang.append(b); }
    else if (k.k === "k") { const d = T("div", "bm-ky"); d.append(oKy(k.o[0]), oKy(k.o[1])); trang.append(d); }
    else if (k.k === "sang") trang.append(T("div", "bm-sang"));
    else if (k.k === "dau") { const d = T("div", "bm-dau"), a = T("div"), b = T("div"); a.append(T("div", "", k.cqTren), T("b", "gach", k.cq), T("div", "so", k.so)); b.append(T("b", "", "CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM"), T("b", "gach het", "Độc lập - Tự do - Hạnh phúc")); if (k.diaDanhNgay) b.append(T("i", "", k.diaDanhNgay)); d.append(a, b); trang.append(d); }
  }
  return trang;
}

/* --- Ghi file Word (.docx) --- khổ A4, Times New Roman 13; đơn vị twip (1/20 điểm) */
const RONG_CHU = 9298; /* 21 cm - lề trái 3 cm - lề phải 1,6 cm */
async function taoDocx(khoi, tieuDe) {
  const X = t => String(t == null ? "" : t).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const R = (t, x = {}) => String(t).split("\n").map((d, i) => `<w:r><w:rPr>${x.b ? "<w:b/>" : ""}${x.i ? "<w:i/>" : ""}${x.c ? `<w:sz w:val="${x.c}"/><w:szCs w:val="${x.c}"/>` : ""}</w:rPr>${i ? "<w:br/>" : ""}<w:t xml:space="preserve">${X(chamNgat(d))}</w:t></w:r>`).join("");
  const TAB = "<w:r><w:tab/></w:r>";
  /* thứ tự thẻ trong pPr theo lược đồ Word: keepNext, pageBreakBefore, pBdr, tabs, spacing, ind, jc */
  const P = (noi, x = {}) => `<w:p><w:pPr>${x.giuCung ? "<w:keepNext/>" : ""}${x.sangTrang ? "<w:pageBreakBefore/>" : ""}${x.tabs ? `<w:tabs>${x.tabs}</w:tabs>` : ""}<w:spacing w:before="${x.tr || 0}" w:after="${x.sau == null ? 120 : x.sau}"/>${x.thut ? `<w:ind w:firstLine="567"/>` : ""}<w:jc w:val="${x.can || "both"}"/></w:pPr>${noi}</w:p>`;
  const vien = c => ["top", "left", "bottom", "right", "insideH", "insideV"].map(v => `<w:${v} w:val="${c ? "single" : "nil"}"${c ? ' w:sz="4" w:space="0" w:color="000000"' : ""}/>`).join("");
  const B = (rong, dong, coVien) => `<w:tbl><w:tblPr><w:tblW w:w="${rong.reduce((a, b) => a + b, 0)}" w:type="dxa"/><w:tblBorders>${vien(coVien)}</w:tblBorders><w:tblLayout w:type="fixed"/><w:tblCellMar><w:left w:w="70" w:type="dxa"/><w:right w:w="70" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>${rong.map(r => `<w:gridCol w:w="${r}"/>`).join("")}</w:tblGrid>${dong.map((d, j) => `<w:tr><w:trPr><w:cantSplit/>${coVien && !j ? "<w:tblHeader/>" : ""}</w:trPr>${d.map((o, i) => `<w:tc><w:tcPr><w:tcW w:w="${rong[i]}" w:type="dxa"/></w:tcPr>${o}</w:tc>`).join("")}</w:tr>`).join("")}</w:tbl>`;
  const G = (t, x) => P(R(t, x), { can: "center", tr: 0, sau: 0 }), 
    /* đường kẻ ngang nét liền, canh giữa: dai là độ dài, khung là bề rộng vùng chữ (twip) */
    GACH = (dai, khung, giuCung) => { const l = Math.max(0, Math.round((khung - dai) / 2)); return `<w:p><w:pPr>${giuCung ? "<w:keepNext/>" : ""}<w:pBdr><w:bottom w:val="single" w:sz="6" w:space="0" w:color="000000"/></w:pBdr><w:spacing w:before="50" w:after="100" w:line="40" w:lineRule="exact"/><w:ind w:left="${l}" w:right="${l}"/><w:rPr><w:sz w:val="2"/></w:rPr></w:pPr></w:p>`; },
    butDo = document.createElement("canvas").getContext("2d"), doDai = (t, co, b) => { butDo.font = `${b ? "bold " : ""}${co}pt "Times New Roman"`; return Math.max(...String(t).split("\n").map(d => butDo.measureText(d).width)) * 15; }; /* 1 px = 15 twip */
  const o1 = k => {
    const cham = '<w:tab w:val="right" w:leader="dot" w:pos="' + RONG_CHU + '"/>';
    if (!k.nhan2) return P(R(k.nhan + (k.gt ? " " + k.gt : k.nhan ? " " : "")) + (k.gt ? "" : TAB), { tabs: k.gt ? "" : cham, thut: !!k.nhan, can: k.gt ? "both" : "left" });
    /* giá trị dài: tách hai dòng để nhãn sau không bị đẩy lệch */
    if ((k.nhan + k.gt).length > 52 || (k.nhan2 + k.gt2).length > 30) return o1({ nhan: k.nhan, gt: k.gt }) + o1({ nhan: k.nhan2, gt: k.gt2 });
    const moc = 5900;
    return P(R(k.nhan + " " + k.gt) + TAB + R(" " + k.nhan2 + " " + k.gt2) + (k.gt2 ? "" : TAB), { tabs: `<w:tab w:val="left" ${k.gt ? "" : 'w:leader="dot" '}w:pos="${moc}"/>` + (k.gt2 ? "" : cham), thut: 1, can: "left" });
  };
  const oKy = x => !x ? P("") : x.noiNhan ? x.noiNhan.map((t, i) => P(R(t, { c: i ? 22 : 24, b: !i, i: !i }), { can: "left", sau: 0 })).join("") : G(x[0], { b: 1 }) + G(x[1], { i: 1 }) + P("", { tr: 0, sau: 0 }).repeat(3) + G(x[2] || "", { b: 1 });
  const nua = [Math.floor(RONG_CHU * 0.45), RONG_CHU - Math.floor(RONG_CHU * 0.45)];
  let than = "", sang = false;
  khoi.forEach((k, n) => {
    const sau = khoi[n + 1] || {}, giu = sau.k === "t" || sau.k === "k"; /* dòng dẫn đi liền với bảng, phần ký */
    if (k.k === "sang") { sang = true; return; }
    if (k.k === "d") {
      than += P(k.chu.map(x => typeof x === "string" ? R(x) : R(x.t, { b: x.b, i: x.i, c: k.to ? 28 : 0 })).join(""), { can: k.giua ? "center" : "both", thut: !k.giua, tr: k.to ? 160 : 0, sau: k.to || k.gach ? 0 : 120, giuCung: k.giua || giu || /:$/.test(k.chu.map(x => x.t || x).join("")), sangTrang: sang });
      if (k.gach) than += GACH(Math.min(RONG_CHU, doDai(k.chu.map(x => x.t || x).join(""), 13, true)) * 0.4, RONG_CHU, true);
    }
    else if (k.k === "o") than += o1(k);
    else if (k.k === "t") { const r = k.rong.map(x => Math.floor(RONG_CHU * x / 100)), c = (t, b) => P(R(t || "", { b }), { can: b ? "center" : "left", tr: 20, sau: 20 }); than += B(r, [k.dau.map(t => c(t, 1)), ...k.dong.map(d => d.map(t => c(t, 0)))], true) + P("", { sau: 0 }); }
    else if (k.k === "k") than += P("", { sau: 0, giuCung: 1 }) + B(nua, [[oKy(k.o[0]), oKy(k.o[1])]], false);
    else if (k.k === "dau") {
      const r = [4000, RONG_CHU - 4000], tn = "Độc lập - Tự do - Hạnh phúc";
      than += B(r, [[G(k.cqTren, { c: 24 }) + G(k.cq, { b: 1, c: 24 }) + GACH(Math.min(r[0] - 140, doDai(k.cq, 12, true)) * 0.4, r[0] - 140) + G(k.so), G("CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM", { b: 1, c: 24 }) + G(tn, { b: 1 }) + GACH(doDai(tn, 13, true), r[1] - 140)]], false);
      if (k.diaDanhNgay) than = than.replace(G(k.so) + "</w:tc>", "</w:tc>") + B(r, [[G(k.so), G(k.diaDanhNgay, { i: 1 })]], false).replace(/^/, '<w:p><w:pPr><w:spacing w:before="0" w:after="0" w:line="20" w:lineRule="exact"/></w:pPr></w:p>');
    }
    sang = false;
  });
  const NS = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"', DAU = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n', z = new JSZip();
  z.file("[Content_Types].xml", DAU + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/><Override PartName="/word/header1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.header+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/></Types>');
  z.file("_rels/.rels", DAU + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/></Relationships>');
  z.file("word/_rels/document.xml.rels", DAU + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/header" Target="header1.xml"/></Relationships>');
  z.file("docProps/core.xml", DAU + `<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:title>${X(tieuDe)}</dc:title></cp:coreProperties>`);
  z.file("word/styles.xml", DAU + `<w:styles ${NS}><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:eastAsia="Times New Roman" w:cs="Times New Roman"/><w:sz w:val="26"/><w:szCs w:val="26"/><w:lang w:val="vi-VN"/></w:rPr></w:rPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style></w:styles>`);
  /* số trang: giữa lề trên, cỡ chữ 13, không hiện ở trang thứ nhất */
  z.file("word/header1.xml", DAU + `<w:hdr ${NS}><w:p><w:pPr><w:spacing w:before="0" w:after="0"/><w:jc w:val="center"/></w:pPr><w:r><w:fldChar w:fldCharType="begin"/></w:r><w:r><w:instrText xml:space="preserve"> PAGE </w:instrText></w:r><w:r><w:fldChar w:fldCharType="separate"/></w:r><w:r><w:t>2</w:t></w:r><w:r><w:fldChar w:fldCharType="end"/></w:r></w:p></w:hdr>`);
  z.file("word/document.xml", DAU + `<w:document ${NS} xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><w:body>${than}<w:sectPr><w:headerReference w:type="default" r:id="rId2"/><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="907" w:bottom="1134" w:left="1701" w:header="567" w:footer="567" w:gutter="0"/><w:titlePg/></w:sectPr></w:body></w:document>`);
  return z.generateAsync({ type: "blob", mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", compression: "DEFLATE" });
}
const bmTenTep = (M, l) => `${M.tep}_${l.id}.docx`;
const bmChon = b => BIEU_MAU.filter(M => (b.chon || []).includes(M.ma));
/* Nội dung chưa có trong các mẫu đã chọn: chỉ nhắc, không chặn (được in dòng chấm để ghi tay) */
function bmThieu(l, b) {
  const c = b.chon || [], t = [], can = (dk, ds) => dk && ds.forEach(([k, n, nguon]) => { if (!(nguon || b)[k]) t.push(n); });
  can(c.length, [["ten", "họ tên người vi phạm", l], ["cccd", "số định danh cá nhân", l], ["nghe", "nghề nghiệp"]]);
  can(c.some(x => x !== "MQD20"), [["cblap", "người lập biên bản"], ["cbchucvu", "chức vụ người lập"]]);
  can(c.includes("MBB01"), [["sobb", "số biên bản vi phạm hành chính"], ["giolap", "giờ lập biên bản"], ["hanhvi", "hành vi vi phạm"], ["dieukhoan", "điều khoản"]]);
  can(c.includes("MBB15"), [["sobbtg", "số biên bản tạm giữ"], ["giolaptg", "giờ lập biên bản tạm giữ"]]);
  can(c.includes("MQD20"), [["soqd", "số quyết định"], ["ngayqd", "ngày ra quyết định"], ["qdthamquyen", "thẩm quyền ban hành"], ["lydogiu", "lý do tạm giữ"], ["hangiu", "thời hạn tạm giữ"], ["giutu", "ngày bắt đầu tạm giữ"], ["giuden", "ngày hết hạn tạm giữ"], ["noigiu", "địa điểm tạm giữ"], ["kyten", "người ký quyết định"]]);
  can(c.includes("MBB26"), [["sobbnp", "số biên bản niêm phong"], ["giolapnp", "giờ lập biên bản niêm phong"], ["bqten", "người bảo quản"]]);
  if (c.includes("MBB01") && b.giaitrinh === "Để trống, ghi tay") t.push("quyền giải trình");
  return t;
}
