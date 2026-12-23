/* ===================== GIAO DIỆN (từ bản 0.20.0) =====================
   Trang chính, lượt đang nhập chia 4 bước (giấy tờ, đối chiếu, kết quả, vi phạm), chọn nhanh hành vi, danh sách, nền tối.
   Mọi dữ liệu vẫn nằm ở các ô f_...; phần này chỉ vẽ lại từ các ô đó, không giữ bản sao. */
let tabHT = "tabChinh", buocHT = 1, locDs = "tat";
const tao = (the, lop, chu) => { const e = document.createElement(the); if (lop) e.className = lop; if (chu != null) e.textContent = chu; return e; };
const taoNut = (chu, lop, lam) => { const b = tao("button", lop, chu); b.type = "button"; b.onclick = lam; return b; };
const icon = ma => { const d = document.createElementNS("http://www.w3.org/2000/svg", "svg"), u = document.createElementNS("http://www.w3.org/2000/svg", "use"); d.setAttribute("class", "ic"); d.setAttribute("aria-hidden", "true"); u.setAttribute("href", "#i-" + ma); d.append(u); return d; };

/* --- Nền sáng, nền tối --- */
const nenHeThong = matchMedia("(prefers-color-scheme: dark)");
const layNen = () => { try { return localStorage.getItem("nen") || "tudong"; } catch (e) { return "tudong"; } };
function apNen() {
  const n = layNen(), toi = n === "toi" || (n === "tudong" && nenHeThong.matches);
  document.documentElement.dataset.nen = toi ? "toi" : "sang";
  document.querySelector('meta[name="theme-color"]').content = toi ? "#111013" : "#f1f1f4";
  document.querySelectorAll("#chonNen button").forEach(b => { b.classList.toggle("chon", b.dataset.n === n); b.setAttribute("aria-pressed", b.dataset.n === n); });
}
function datNen(n) { try { localStorage.setItem("nen", n); } catch (e) {} apNen(); }
nenHeThong.addEventListener("change", apNen);
document.querySelectorAll("#chonNen button").forEach(b => b.onclick = () => datNen(b.dataset.n));
$("nutNen").onclick = () => datNen(document.documentElement.dataset.nen === "toi" ? "sang" : "toi");
apNen();

/* --- Chuyển mục, chuyển bước --- */
function datTab(t) {
  tabHT = t; ["tabChinh", "tabMoi", "tabDs", "tabCa"].forEach(x => $(x).classList.toggle("an", x !== t));
  document.querySelectorAll("nav button").forEach(b => { b.classList.toggle("chon", b.dataset.tab === t); b.setAttribute("aria-current", b.dataset.tab === t ? "page" : "false"); });
  document.body.classList.toggle("nhap", t === "tabMoi"); $("luuTop").classList.add("an");
  veTrang(); scrollTo(0, 0);
}
/* vẽ lại mục đang mở */
function veTrang() { if (tabHT === "tabChinh") return veChinh(); if (tabHT === "tabDs") return veDs(); if (tabHT === "tabMoi") datBuoc(buocHT, true); veThanh(); }
document.querySelectorAll("nav button").forEach(b => b.onclick = () => datTab(b.dataset.tab));
$("nutVeChinh").onclick = () => { guiNhapNgay(); datTab("tabChinh"); };

const laVp = () => $("f_ketqua").value === "Có vi phạm";
function datBuoc(n, giuBao) {
  if (n === 4 && !laVp()) n = 3;
  buocHT = n; for (let i = 1; i <= 4; i++) $("b" + i).classList.toggle("an", i !== n);
  $("vungDoc").classList.toggle("an", n > 2); if (!giuBao) $("luuBao").classList.add("an");
  $("tenLuot").textContent = dangSua ? "Sửa lượt " + sttSua : "Lượt mới";
  document.querySelectorAll(".buoc button").forEach(b => { const i = +b.dataset.b; b.classList.toggle("chon", i === n); b.classList.toggle("qua", i < n); b.disabled = i === 4 && !laVp(); b.setAttribute("aria-current", i === n ? "step" : "false"); });
  veLai(); if (n === 4) veHvNhanh();
}
function sangBuoc(n) { datBuoc(n); scrollTo(0, 0); guiNhap(); }
document.querySelectorAll(".buoc button").forEach(b => b.onclick = () => sangBuoc(+b.dataset.b));
$("nutLui").onclick = () => sangBuoc(buocHT - 1);
$("nutTiep").onclick = () => {
  if (buocHT === 1) { const trong = !coGiayNao() && !dangDocAnh(); sangBuoc(2); if (trong) moBieu("cccd", true); return; }
  const cho = document.querySelector("#b2 .dong.lech, #b2 .dong.cho") || (dsCho().length && $("the_" + THE_CUA(dsCho()[0])));
  if (cho) return cho.scrollIntoView({ block: "center", behavior: "smooth" });
  sangBuoc(3);
};
/* thanh nút sát đáy: chỉ hiện nút của bước đang mở */
function veThanh() {
  const nhap = tabHT === "tabMoi", vp = laVp();
  $("thanh").classList.toggle("an", !nhap); $("thanhChinh").classList.toggle("an", tabHT !== "tabChinh" || !(quyen.n || coNhap()));
  if (!nhap) return;
  document.querySelectorAll("#thanh [data-b]").forEach(b => b.classList.toggle("an", !b.dataset.b.split(" ").includes(String(buocHT)) || (b.id === "nutLuu" && buocHT === 3 && (!dangSua || vp))));
  $("thanh").classList.toggle("sua3", buocHT === 3 && !!dangSua && !vp); $("nutLuu").classList.toggle("chinh", buocHT === 3);
  const n = dsCho().length, co = coGiayNao() || dangDocAnh();
  $("nutQuetChung").classList.toggle("chinh", !co); $("nutQuetChung").textContent = co ? "Quét tiếp" : "Quét giấy tờ";
  $("nutTiep").classList.toggle("chinh", co || buocHT === 2);
  $("nutTiep").textContent = buocHT === 1 ? (co ? "Đối chiếu" : "Nhập tay") : n ? `Còn ${n} ô cần đối chiếu` : "Tiếp tục";
}

/* --- Bước 1, 2: giấy tờ và thẻ đối chiếu --- */
const O_GIAY = { cccd: "cccd", gplx: "gplx", dkx: "bienso" }, BAO_GIAY = { cccd: "cccdBao", gplx: "gplxBao", dkx: "bienBao" };
const coGiay = l => !!$("f_" + O_GIAY[l]).value.trim(), coGiayNao = () => Object.keys(O_GIAY).some(coGiay);
const docGiay = l => [...dangChay, ...viecDoc].some(v => !v.huy && v.bao === BAO_GIAY[l]);
const O_THE = {
  cccd: { chinh: ["ten", "cccd", "ngaysinh", "gioitinh", "diachi", "ngaycap", "cccdhan"], can: ["ten", "cccd"] },
  gplx: { chinh: ["gplx", "hang", "gplxcap", "gplxhan", "gplxnoicap", "gplxdiem"], can: [] },
  dkx: { chinh: ["bienso", "chuxe", "diachichuxe", "nhanhieu", "soloai", "somay", "sokhung", "mausac"], can: ["bienso"] }
};
const THE_CUA = id => { const n = NHOM_O(id); return n === "khac" ? "dkx" : n; };
function veTtGiay() {
  const k = $("ttGiay"), c = $("camGiay"); k.textContent = c.textContent = "";
  for (const l in O_GIAY) {
    const co = coGiay(l), doc = docGiay(l), id = l === "dkx" ? "bienso" : l === "gplx" ? "gplx" : "ten";
    const b = taoNut("", "giay" + (doc ? " doc" : co ? " co" : ""), () => { sangBuoc(2); if (!co) moBieu(l, true); $("the_" + l).scrollIntoView({ block: "start" }); });
    const d = tao("span", "dau"); if (co && !doc) d.append(icon("dung"));
    const t = tao("span", "", { cccd: "Căn cước công dân", gplx: "Giấy phép lái xe", dkx: "Chứng nhận đăng ký xe" }[l]); t.append(tao("small", "", doc ? "Đang đọc" : co ? $("f_" + id).value || "Đã có" : "Chưa có, bấm để nhập tay"));
    b.append(d, t); k.append(b); c.append(tao("span", co ? "co" : doc ? "doc" : "", (co ? "✓ " : "") + LOAI_GIAY[l]));
  }
}
function moBieu(n, mo) { $("bieu_" + n).classList.toggle("an", !mo); veThe(n); }
function suaO(id) { const n = THE_CUA(id), e = $("f_" + id); if (tabHT !== "tabMoi") datTab("tabMoi"); if (buocHT !== 2) datBuoc(2, true); moBieu(n, true); e.focus({ preventScroll: true }); e.scrollIntoView({ block: "center" }); }
function veThe(n) {
  const k = $("tom_" + n), mo = !$("bieu_" + n).classList.contains("an"), gt = id => $("f_" + id).value.trim(), kieu = id => ["lech", "sai", "cho", "nghi"].find(c => $("f_" + id).classList.contains(c)) || "";
  const o = TRUONG.filter(id => NHOM_O(id) === n), co = o.filter(gt), cho = dsCho().filter(id => THE_CUA(id) === n), vang = cho.filter(id => xt[id] === "Cho"), lech = cho.length - vang.length;
  const tt = $("tt_" + n); tt.className = "tt " + (docGiay(n) ? "" : lech ? "lech" : cho.length ? "cho" : co.length ? "co" : "");
  tt.textContent = docGiay(n) ? "Đang đọc" : lech ? `${lech} ô không khớp` : cho.length ? `${cho.length} ô cần đối chiếu` : co.length ? "Đã có" : "Chưa có";
  k.textContent = "";
  const hien = !co.length ? [] : o.filter(id => gt(id) ? O_THE[n].chinh.includes(id) || kieu(id) : O_THE[n].can.includes(id)).sort((a, b) => (O_THE[n].chinh.indexOf(a) + 1 || 99) - (O_THE[n].chinh.indexOf(b) + 1 || 99));
  if (!mo) for (const id of hien) {
    const s = kieu(id), d = tao("div", "dong " + (gt(id) ? (s === "nghi" ? "cho" : s) : "thieu"));
    const b = taoNut("", "", () => suaO(id)); b.append(tao("small", "", tenO(id) + (s === "lech" ? ": các nguồn không khớp" : s === "sai" ? ": cần xem lại" : "")), document.createTextNode(gt(id) || "Chưa có, bấm để nhập")); d.append(b); d.dataset.o = id;
    if (choXt(xt[id])) d.append(taoNut("Đúng", "", () => xacNhanO(id)));
    k.append(d);
  }
  const h = tao("div", "nut"); k.append(h);
  if (vang.length > 1) { const b = taoNut(`Đã đối chiếu đúng ${vang.length} ô vàng`, "chinh nutNhom", () => { vang.forEach(id => { xt[id] = "XN"; $("f_" + id).title = ""; veXt(id); }); capNhatXacNhan(); guiNhap(); }); b.dataset.n = n; h.append(b); }
  const an = co.length - hien.filter(gt).length;
  h.append(taoNut(mo ? "Thu gọn" : co.length ? (an ? `Sửa, xem thêm ${an} thông tin` : "Sửa") : "Nhập tay", "nutBieu", () => moBieu(n, !mo)));
}
/* vẽ lại phần nhìn từ các ô nhập; gọi dồn để không vẽ nhiều lần khi điền hàng loạt */
let hoanVe = 0;
function veDoiChieu() { if (!hoanVe) hoanVe = setTimeout(() => { hoanVe = 0; veLai(); }, 30); }
function veLai() {
  veTtGiay(); Object.keys(O_GIAY).forEach(veThe); veLoai(); veThanh();
  document.querySelectorAll("[data-nguoi]").forEach(p => { p.textContent = ""; p.append(tao("span", "", $("f_ten").value.trim() || "Chưa có họ tên"), tao("span", "", bsChuan($("f_bienso").value.trim()) || "Chưa có biển số")); });
}

/* --- Loại phương tiện: dùng chung cho bước 2 và bước 4 --- */
function veLoai() {
  const s = $("f_loaipt");
  document.querySelectorAll("[data-loai]").forEach(k => {
    if (!k.children.length) [...s.options].filter(o => o.value).forEach(o => k.append(taoNut(o.value, "", () => { s.value = s.value === o.value ? "" : o.value; s.dispatchEvent(new Event("change")); veLoai(); veHvNhanh(); timHanhVi(); })));
    [...k.children].forEach(b => { b.classList.toggle("chon", b.textContent === s.value); b.setAttribute("aria-pressed", b.textContent === s.value); });
  });
}
const NHOM_XE = { "Xe mô tô": "moto", "Xe gắn máy": "moto", "Xe ô tô con": "oto", "Xe ô tô tải": "oto", "Xe ô tô khách": "oto", "Xe đầu kéo, sơ mi rơ moóc": "oto", "Xe máy chuyên dùng": "xmcd", "Xe thô sơ": "thoso" };
/* Điều luật chỉ áp dụng cho một nhóm xe (Nghị định 168/2024/NĐ-CP); trả về "" nếu áp dụng chung */
function nhomDieu(dk) {
  const m = /(?:điểm (\S+) )?khoản (\d+)\S* Điều (\d+)/.exec(dk || ""), d = m ? +m[3] : +((/Điều (\d+)/.exec(dk || "") || [])[1] || 0);
  if (d === 18 && m) return +m[2] === 1 ? "" : +m[2] === 4 ? (m[1] === "a" ? "moto" : "oto") : [2, 5, 7].includes(+m[2]) ? "moto" : "oto";
  return [6, 13, 17, 20, 21, 22, 23, 24, 25, 27, 28, 29, 30].includes(d) ? "oto" : [7, 14].includes(d) ? "moto" : [8, 16, 19].includes(d) ? "xmcd" : [9, 15].includes(d) ? "thoso" : "";
}

/* --- Chọn nhanh hành vi ---
   Danh sách tạm chọn từ danh mục có sẵn, chờ đơn vị cho danh sách chính thức. Mỗi dòng: [mã trong hanh_vi.json, tên ngắn trên nút, chỉ hiện với loại xe].
   Tên ngắn chỉ để nhận mặt; nội dung lưu vào lượt luôn là nguyên văn trong danh mục. */
const TAI = ["Xe ô tô tải", "Xe đầu kéo, sơ mi rơ moóc"], KHACH = ["Xe ô tô khách"];
const HV_NHANH = {
  moto: [
    ["Mũ bảo hiểm, chở người", [["7.2.h", "Người điều khiển không đội mũ bảo hiểm"], ["7.2.i", "Chở người không đội mũ bảo hiểm"], ["7.2.g", "Chở theo 02 người"], ["7.3.b", "Chở theo từ 03 người trở lên"]]],
    ["Nồng độ cồn trong hơi thở", [["7.6.a", "Chưa vượt quá 0,25 mg/lít"], ["7.8.b", "Vượt quá 0,25 đến 0,4 mg/lít"], ["7.9.d", "Vượt quá 0,4 mg/lít"], ["7.9.đ", "Không chấp hành yêu cầu kiểm tra"]]],
    ["Chạy quá tốc độ", [["7.2.b", "Từ 05 đến dưới 10 km/h"], ["7.4.a", "Từ 10 đến 20 km/h"], ["7.8.a", "Trên 20 km/h"]]],
    ["Quy tắc giao thông", [["7.7.c", "Đèn tín hiệu giao thông"], ["7.1.a", "Biển báo hiệu, vạch kẻ đường"], ["7.7.a", "Đi ngược chiều"], ["7.3.d", "Sai phần đường, làn đường"], ["7.4.đ", "Sử dụng điện thoại, ô (dù), thiết bị âm thanh"], ["7.7.d", "Hiệu lệnh của người điều khiển giao thông"]]],
    ["Giấy tờ, độ tuổi", [["18.5.a", "Không có GPLX, xe đến 125 cm³", ["Xe mô tô"]], ["18.7.b", "Không có GPLX, xe trên 125 cm³", ["Xe mô tô"]], ["18.4.a", "Từ đủ 16 đến dưới 18 tuổi điều khiển xe mô tô", ["Xe mô tô"]], ["14.2.a", "Không có chứng nhận đăng ký xe"], ["18.2.b", "Không có bảo hiểm bắt buộc"]]],
    ["Điều kiện của xe", [["14.1.a", "Còi, gương trái, đèn soi biển số, đèn báo hãm"], ["14.3.a", "Không gắn biển số, biển số không đúng đăng ký"], ["14.3.b", "Biển số bị che lấp, bẻ cong, không rõ"]]]
  ],
  oto: [
    ["Nồng độ cồn trong hơi thở", [["6.6.c", "Chưa vượt quá 0,25 mg/lít"], ["6.9.a", "Vượt quá 0,25 đến 0,4 mg/lít"], ["6.11.a", "Vượt quá 0,4 mg/lít"], ["6.11.b", "Không chấp hành yêu cầu kiểm tra"]]],
    ["Chạy quá tốc độ", [["6.3.a", "Từ 05 đến dưới 10 km/h"], ["6.5.đ", "Từ 10 đến 20 km/h"], ["6.6.a", "Trên 20 đến 35 km/h"], ["6.7.a", "Trên 35 km/h"]]],
    ["Tải trọng, xếp hàng", [["21.2.a", "Vượt trọng tải trên 10% đến 30%", TAI], ["21.5.a", "Vượt trọng tải trên 30% đến 50%", TAI], ["21.6.a", "Vượt trọng tải trên 50% đến 100%", TAI], ["21.7.a", "Vượt trọng tải trên 100% đến 150%", TAI], ["21.8.a", "Vượt trọng tải trên 150%", TAI], ["21.4", "Vượt chiều cao xếp hàng", TAI], ["21.8.đ", "Không chằng buộc, chằng buộc không an toàn", TAI]]],
    ["Chở khách", [["20.2", "Chở quá số người quy định", ["Xe ô tô con", ...KHACH]], ["20.4", "Chở quá số người, tuyến trên 300 km", KHACH], ["20.5.d", "Đón, trả khách nơi cấm dừng, cấm đỗ", KHACH], ["20.7", "Không có phù hiệu, phù hiệu hết giá trị", KHACH]]],
    ["Quy tắc giao thông", [["6.9.b", "Đèn tín hiệu giao thông"], ["6.1.a", "Biển báo hiệu, vạch kẻ đường"], ["6.9.d", "Đi ngược chiều"], ["6.5.b", "Sai phần đường, làn đường"], ["6.2.a", "Chuyển làn đường không đúng quy định"], ["6.5.h", "Dùng tay cầm và sử dụng điện thoại"], ["6.3.k", "Người điều khiển không thắt dây đai an toàn"], ["6.3.l", "Chở người không thắt dây đai an toàn"], ["6.9.c", "Hiệu lệnh của người điều khiển giao thông"]]],
    ["Giấy tờ", [["18.9.b", "Không có GPLX"], ["18.8.a", "GPLX hết hạn dưới 01 năm"], ["18.9.a", "GPLX không phù hợp loại xe, hết hạn từ 01 năm"], ["13.4.a", "Không có chứng nhận đăng ký xe"], ["13.5.a", "Kiểm định hết hiệu lực dưới 01 tháng"], ["13.6.b", "Không có kiểm định, hết hiệu lực từ 01 tháng"], ["18.4.c", "Không có bảo hiểm bắt buộc"]]],
    ["Biển số", [["13.7.b", "Không gắn biển số"], ["13.8.b", "Biển số không đủ, bị che lấp, không rõ"]]]
  ],
  xmcd: [
    ["Nồng độ cồn trong hơi thở", [["8.6.c", "Chưa vượt quá 0,25 mg/lít"], ["8.7.a", "Vượt quá 0,25 đến 0,4 mg/lít"], ["8.9.a", "Vượt quá 0,4 mg/lít"], ["8.9.b", "Không chấp hành yêu cầu kiểm tra"]]],
    ["Chạy quá tốc độ", [["8.3.a", "Từ 05 đến dưới 10 km/h"], ["8.4.a", "Từ 10 đến 20 km/h"], ["8.6.a", "Trên 20 km/h"]]],
    ["Quy tắc giao thông", [["8.7.c", "Đèn tín hiệu giao thông"], ["8.1.a", "Biển báo hiệu, vạch kẻ đường"], ["8.7.d", "Đi ngược chiều"], ["8.6.đ", "Sai phần đường, làn đường"]]],
    ["Giấy tờ, điều kiện của xe", [["19.2", "Không có bằng, chứng chỉ điều khiển, GPLX"], ["19.1", "Không có bảo hiểm bắt buộc"], ["16.2.c", "Không có chứng nhận đăng ký xe"], ["16.1.đ", "Kiểm định hết hiệu lực dưới 01 tháng"], ["16.2.b", "Không có kiểm định, hết hiệu lực từ 01 tháng"], ["16.1.a", "Không gắn biển số"]]]
  ],
  thoso: [
    ["Nồng độ cồn trong hơi thở", [["9.1.p", "Chưa vượt quá 0,25 mg/lít"], ["9.3.d", "Vượt quá 0,25 đến 0,4 mg/lít"], ["9.4.b", "Vượt quá 0,4 mg/lít"], ["9.4.c", "Không chấp hành yêu cầu kiểm tra"]]],
    ["Quy tắc giao thông", [["9.2.đ", "Đèn tín hiệu giao thông"], ["9.1.c", "Biển báo hiệu, vạch kẻ đường"], ["9.3.c", "Đi vào khu vực cấm, đi ngược chiều"], ["9.1.a", "Sai phần đường"], ["9.1.g", "Đi dàn hàng ngang"], ["9.1.h", "Xe đạp, xe đạp máy: sử dụng ô (dù), điện thoại"], ["9.4.d", "Xe đạp máy: người điều khiển không đội mũ bảo hiểm"], ["9.4.đ", "Xe đạp máy: chở người không đội mũ bảo hiểm"]]]
  ]
};
const TEN_NHANH = new Map(Object.values(HV_NHANH).flatMap(ds => ds.flatMap(([nhom, o]) => o.map(([ma, ten]) => [ma, /cồn|tốc độ/.test(nhom) ? nhom + ": " + ten.charAt(0).toLowerCase() + ten.slice(1) : ten]))));
const cungHv = (a, b) => a.hanhvi.trim() === b.hanhvi.trim() && a.dieukhoan === b.dieukhoan;
const mucPhatHv = h => (/Phạt [^\n]*/.exec(h.mucphat || "") || [""])[0];
function tenNganHv(h) { const m = (danhMuc || []).find(x => cungHv(x, h)); return (m && TEN_NHANH.get(m.ma)) || (h.hanhvi.length > 90 ? h.hanhvi.slice(0, 88).replace(/\s+\S*$/, "") + "…" : h.hanhvi); }
async function veHvNhanh() {
  const ds = await napDanhMuc(), k = $("hv_nhanh"), xe = $("f_loaipt").value, nhom = HV_NHANH[NHOM_XE[xe]]; k.textContent = "";
  if (!ds.length) $("hv_goiy").textContent = "Chưa có danh mục hành vi trong app. Nạp danh mục ở mục Ca và xuất, hoặc ghi tay vào phần Sửa nguyên văn.";
  else if (!nhom) k.append(tao("p", "goi-y", xe ? "Loại phương tiện này chưa có hành vi chọn nhanh. Tìm trong danh mục ở trên." : "Chọn loại phương tiện để hiện các hành vi hay gặp."));
  else for (const [ten, o] of nhom) {
    const nut = o.filter(x => !x[2] || x[2].includes(xe)).map(([ma, chu]) => { const h = ds.find(x => x.ma === ma); if (!h) return null; const da = hvChon.some(x => cungHv(x, h)), b = taoNut(chu, da ? "chon" : "", () => moHv(h)); b.dataset.ma = ma; b.setAttribute("aria-pressed", da); return b; }).filter(Boolean);
    if (nut.length) { const d = tao("div", "chon-nhieu"); d.append(...nut); k.append(tao("h3", "", ten), d); }
  }
  veHvChon();
}
/* mở nguyên văn điều khoản, mức phạt; chọn hoặc bỏ chọn tại đây */
function moHv(h) {
  const da = hvChon.findIndex(x => cungHv(x, h)), k = $("hvXemNd"); k.textContent = ""; $("hvXemTen").textContent = tenNganHv(h);
  const them = (t, v) => { if (v) { const p = tao("p"); p.append(tao("b", "", t), document.createTextNode(v)); k.append(p); } };
  them("Hành vi", h.hanhvi); them("Điều khoản", h.dieukhoan); them("Mức phạt", h.mucphat); (h.bosung || []).forEach((x, i) => them(i ? "" : "Xử phạt bổ sung, trừ điểm, biện pháp khác", x));
  const b = $("hvXemChon"); b.textContent = da < 0 ? "Chọn hành vi này" : "Bỏ chọn"; b.className = da < 0 ? "chinh" : "nguy";
  b.onclick = () => { if (da < 0) themHanhVi(h); else { hvChon.splice(da, 1); ghiHvChon(); } dongHv(); veHvNhanh(); };
  $("hvXem").classList.remove("an"); k.parentElement.scrollTop = 0; b.focus({ preventScroll: true });
}
const dongHv = () => $("hvXem").classList.add("an");
$("hvXemDong").onclick = dongHv; $("hvXem").onclick = e => { if (e.target === $("hvXem")) dongHv(); };
document.addEventListener("keydown", e => { if (e.key === "Escape") dongHv(); });
function veHvChon() {
  const k = $("hv_chon"), g = NHOM_XE[$("f_loaipt").value]; k.textContent = "";
  if (hvChon.length) k.append(tao("h3", "", `Đã chọn ${hvChon.length} hành vi`));
  hvChon.forEach((h, i) => {
    const d = tao("details", "hv-c"), s = tao("summary", "", `${i + 1}. ${tenNganHv(h)}`); s.append(tao("small", "", [h.dieukhoan || CHUA_DK, mucPhatHv(h)].filter(Boolean).join(". ")));
    d.append(s, tao("p", "", h.hanhvi)); if (h.mucphat) { const p = tao("p", "", h.mucphat); p.style.whiteSpace = "pre-line"; d.append(p); }
    d.append(taoNut("Bỏ hành vi này", "nguy", () => { hvChon.splice(i, 1); ghiHvChon(); veHvNhanh(); })); k.append(d);
  });
  const lech = g ? hvChon.filter(h => { const n = nhomDieu(h.dieukhoan); return n && n !== g; }) : [], e = $("hv_lech"); e.classList.toggle("an", !lech.length);
  e.textContent = lech.length ? `Điều khoản không áp dụng cho loại phương tiện đang chọn: ${lech.map(h => h.dieukhoan).join("; ")}. Kiểm tra lại hành vi hoặc loại phương tiện.` : "";
}

/* --- Trang chính --- */
const TEN_BUOC = { MBB01: "Biên bản vi phạm", MBB26: "Biên bản niêm phong", MQD20: "Quyết định tạm giữ" };
const bmDaLap = l => (l.bm && l.bm.chon) || [], bmKe = l => bmBuoc(l).find(m => !bmDaLap(l).includes(m));
function veTienTrinh(l) {
  const u = tao("ol", "tien-trinh"), ke = bmKe(l);
  bmBuoc(l).forEach((m, i) => { const da = bmDaLap(l).includes(m), li = tao("li", da ? "da" : m === ke ? "ke" : "", TEN_BUOC[m]); li.dataset.so = i + 1; li.append(tao("small", "", da ? " (đã lập)" : m === ke ? " (lập tiếp)" : "")); u.append(li); });
  return u;
}
/* bước cần mở khi bổ sung hồ sơ thiếu */
const buocThieu = l => ["ten", "cccd", "ngaysinh", "diachi", "bienso"].some(k => !l[k]) ? 2 : !l.diadiem ? 3 : 4;
async function veChinh() {
  const ds = await tatCaLuot(), ca = await layCfgCa(), vp = ds.filter(l => l.ketqua === "Có vi phạm"), thieu = vp.filter(l => thieuHoSo(l).length);
  $("chaoTen").textContent = ca.canbo || (tkHienTai && tkHienTai.ten) || "Ca tuần tra";
  $("chaoCa").textContent = [ca.to, ca.tuyen, ca.tu || ca.den ? `${ca.tu || "..."} đến ${ca.den || "..."}` : ""].filter(Boolean).join(", ") || "Chưa có thông tin ca. Nhập ở mục Ca và xuất.";
  $("demLuot").textContent = ds.length; $("demVp").textContent = vp.length; $("demThieu").textContent = thieu.length; $("demThieu").parentElement.classList.toggle("can", !!thieu.length);
  const co = coNhap(); $("theDo").classList.toggle("an", !co); $("nutBatDauChu").textContent = co ? "Nhập tiếp lượt đang dở" : "Quét giấy tờ";
  if (co) { $("doTen").textContent = dangSua ? `Đang sửa lượt ${sttSua}` : "Lượt đang nhập dở"; $("doGhi").textContent = [$("f_ten").value.trim() || "Chưa có họ tên", $("f_bienso").value.trim() || "chưa có biển số"].join(", ") + ". Đã lưu nháp trên máy."; }
  const k = $("viecCan"), can = vp.filter(l => thieuHoSo(l).length || ((l.tamgiu || l.bm) && bmKe(l))).reverse(); k.textContent = "";
  if (!can.length) k.append(tao("p", "goi-y", ds.length ? "Không còn hồ sơ nào phải bổ sung." : "Chưa có lượt nào trong ca."));
  can.slice(0, 8).forEach(l => {
    const th = thieuHoSo(l), ke = (l.tamgiu || l.bm) && bmKe(l), d = tao("div", "viec"), h = tao("div", "hang"), t = tao("div");
    t.append(tao("b", "", l.ten || "Chưa có họ tên"), tao("small", "", l.bienso));
    if (th.length) t.append(tao("small", "", "Thiếu " + th.join(", ")));
    h.append(t, th.length ? taoNut("Bổ sung", "", () => suaLuot(l, buocThieu(l))) : taoNut("Lập tiếp", "", () => moBm(l, ke)));
    d.append(h); if (ke) d.append(veTienTrinh(l)); k.append(d);
  });
  if (can.length > 8) k.append(taoNut(`Xem đủ ${can.length} hồ sơ`, "", () => { locDs = "vp"; datTab("tabDs"); }));
  veThanh();
}
document.querySelectorAll(".so button").forEach(b => b.onclick = () => { locDs = b.dataset.loc; datTab("tabDs"); });
$("nutBatDau").onclick = () => { const co = coNhap(); datTab("tabMoi"); if (co) datBuoc(buocHT); else { datBuoc(1); $("nutQuetChung").click(); } };
const boLuot = () => { if (coNhap() && !confirm(dangSua ? `Bỏ các thay đổi của lượt ${sttSua}?` : "Bỏ dữ liệu đang nhập của lượt này? Không khôi phục được.")) return; lamMoi(); datTab("tabChinh"); };
$("nutBoDo").onclick = $("nutXoaForm").onclick = boLuot;

/* --- Danh sách --- */
document.querySelectorAll("#dsLoc button").forEach(b => b.onclick = () => { locDs = b.dataset.loc; veDs(); });
$("dsTim").addEventListener("input", () => veDs());
async function veDs() {
  const tatCa = await tatCaLuot(), k = $("dsLuot"), q = chuanTim($("dsTim").value).replace(/\s/g, "");
  document.querySelectorAll("#dsLoc button").forEach(b => { b.classList.toggle("chon", b.dataset.loc === locDs); b.setAttribute("aria-pressed", b.dataset.loc === locDs); });
  const ds = tatCa.filter(l => (locDs === "tat" || (l.ketqua === "Có vi phạm" && (locDs === "vp" || thieuHoSo(l).length))) && (!q || boDau(`${l.ten} ${l.bienso} ${l.cccd}`).toLowerCase().replace(/[^a-z0-9]/g, "").includes(q)));
  k.textContent = ""; veThanh();
  if (!ds.length) { k.append(tao("p", "goi-y", tatCa.length ? "Không có lượt nào khớp." : "Chưa có lượt nào.")); return; }
  for (const l of ds.slice().reverse()) {
    const vp = l.ketqua === "Có vi phạm", d = tao("div", "luot"), h = tao("div", "dong1"), t = tao("div"), th = thieuHoSo(l);
    t.append(tao("b", "", `${l.stt}. ${l.ten || "Chưa có họ tên"}`), tao("div", "bs", [l.bienso, l.thoigian].filter(Boolean).join(", ")));
    h.append(t, tao("span", "nhan" + (vp ? " vp" : ""), l.ketqua)); d.append(h);
    if (th.length) d.append(tao("div", "thieu-ds", "Thiếu " + th.join(", ")));
    if (vp) d.append(veTienTrinh(l));
    const n = tao("div", "nut"), ke = vp && bmKe(l); n.append(taoNut(th.length ? "Bổ sung" : "Sửa", "", () => suaLuot(l, th.length ? buocThieu(l) : 2)));
    if (vp) n.append(taoNut(ke ? "Lập " + TEN_BUOC[ke].charAt(0).toLowerCase() + TEN_BUOC[ke].slice(1) : "Xem biểu mẫu", "", () => moBm(l, ke)));
    d.append(n); d.onclick = ev => { if (!ev.target.closest("button")) moChiTiet(l); }; k.append(d);
  }
}
