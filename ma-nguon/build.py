import sys, json, os
L='/tmp/libs/'
libs={'/*LIB_JSQR*/':L+'jsqr-1.4.0/package/dist/jsQR.js','/*LIB_XLSX*/':L+'xlsx-0.18.5/package/dist/xlsx.mini.min.js','/*LIB_JSZIP*/':L+'jszip-3.10.1/package/dist/jszip.min.js'}
s=open('/tmp/app/src/app.html').read().replace('/*LOGO*/', open('/tmp/xl/logo-sm.txt').read())
bm=open('/tmp/app/src/bieu-mau.js').read()
assert s.count('/*BIEU_MAU*/')==1 and '</script' not in bm.lower()
s=s.replace('/*BIEU_MAU*/', bm)
gd=open('/tmp/app/src/giao-dien.js').read()
assert s.count('/*GIAO_DIEN*/')==1 and '</script' not in gd.lower()
s=s.replace('/*GIAO_DIEN*/', gd)
dd=open('/tmp/app/src/dia-danh.js').read()
assert s.count('/*DIA_DANH*/')==1 and '</script' not in dd.lower()
s=s.replace('/*DIA_DANH*/', dd)
for k,f in libs.items():
    c=open(f).read()
    assert '</script' not in c.lower(), f
    s=s.replace(k,c)
out='/tmp/app/dist/'
open(out+'index.html','w').write(s)
open(out+'manifest.json','w').write(json.dumps({"name":"Tuần tra","short_name":"Tuần tra","start_url":"./","display":"standalone","background_color":"#f1f1f4","theme_color":"#f1f1f4","icons":[{"src":"icon-180.png","sizes":"180x180","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png"}]},ensure_ascii=False,indent=1))
open(out+'sw.js','w').write('''/* Lưu mã app vào máy để chạy không cần mạng. Không lưu dữ liệu tuần tra ở đây. */
const BAN = "tuantra-0.20.1";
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
''')
print(len(s))

import shutil
shutil.copy('/tmp/app/src/hanh_vi.json',out+'hanh_vi.json')
o=out+'ocr/'; os.makedirs(o+'lang',exist_ok=True)
shutil.copy(L+'tesseract.js-5.1.1/package/dist/tesseract.min.js',o); shutil.copy(L+'tesseract.js-5.1.1/package/dist/worker.min.js',o)
for f in ('tesseract-core-simd-lstm.wasm.js','tesseract-core-lstm.wasm.js'): shutil.copy(L+'tesseract.js-core-5.1.1/package/'+f,o)
for l in ('vie','eng'): shutil.copy(L+f'tesseract.js-data-{l}-1.0.0/package/4.0.0_best_int/{l}.traineddata.gz',o+'lang/')

# trang quản trị key (không chứa khóa riêng)
open(out+'quan-tri.html','w').write(open('/tmp/app/src/quan-tri.html').read().replace('/*LOGO*/', open('/tmp/xl/logo-sm.txt').read()))

h=open('/tmp/app/src/nhap-xlvp.html').read().replace('/*LOGO*/', open('/tmp/xl/logo-sm.txt').read())
for k in ('/*LIB_XLSX*/','/*LIB_JSZIP*/'): h=h.replace(k,open(libs[k]).read())
open(out+'nhap-xlvp.html','w').write(h)

q=out+'qr/'; os.makedirs(q,exist_ok=True)
shutil.copy(L+'zx/package/dist/iife/reader/index.js',q+'zxing-reader.js'); shutil.copy(L+'zx/package/dist/reader/zxing_reader.wasm',q)
