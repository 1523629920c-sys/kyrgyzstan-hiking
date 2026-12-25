/* 离线缓存：有网时拿最新的，4 秒没回应或断网就用存下来的 */
const 库 = "kghike-b066505135", 文件 = ["./", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "ala-kul/", "ala-kul/ala-kul.gpx"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(库).then(c => c.addAll(文件))); });
/* 同一网址下还有别的项目，只清理自己的旧缓存 */
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("kghike-") && n !== 库).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  const 存的 = () => caches.match(e.request, { ignoreSearch: true });
  const 网 = fetch(e.request).then(async r => { if (r.ok && !r.redirected) { const 副 = r.clone(); await caches.open(库).then(c => c.put(u.origin + u.pathname, 副)).catch(() => {}); } return r; });
  e.waitUntil(网.then(() => {}, () => {}));
  e.respondWith(Promise.race([网, new Promise((_, 停) => setTimeout(停, 4000))]).catch(() => 存的().then(r => r || 网)));
});
