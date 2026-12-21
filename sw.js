/* Lưu mã app vào máy để chạy không cần mạng. Không lưu dữ liệu tuần tra ở đây. */
const BAN = "tuantra-0.12.3";
const TEP = ["./", "index.html", "manifest.json", "icon-180.png", "icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(BAN).then(c => c.addAll(TEP)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== BAN).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
/* các file cùng địa chỉ (gồm bộ đọc chữ trong ocr/): lấy từ bộ nhớ đệm, chưa có thì tải và lưu lại */
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  /* danh sách tài khoản: luôn lấy trên mạng, không lưu bộ nhớ đệm */
  if (/\/(thu-hoi|tai-khoan)\.txt$/.test(new URL(e.request.url).pathname)) return;
  /* trang chính: lấy bản mới trên mạng trước (để cập nhật ngay), mất mạng thì dùng bản đã lưu */
  if (e.request.mode === "navigate" || /\/(index\.html)?$/.test(new URL(e.request.url).pathname)) {
    e.respondWith(fetch(e.request).then(res => { if (res.ok) { const c = res.clone(); caches.open(BAN).then(k => k.put(e.request, c)); } return res; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match("index.html"))));
    return;
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).then(res => {
    if (res.ok) { const c = res.clone(); caches.open(BAN).then(k => k.put(e.request, c)); }
    return res;
  })));
});
