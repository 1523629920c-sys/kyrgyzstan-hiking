/* 离线缓存。文件名后面带版本号（?v=）的，内容不会变：手机里有就直接用。网页本身先拿最新的，4 秒没回应或断网才用存下来的。
   共用文件随版本更新；打开过的路线和全国地图块存在 kghike-routes 里 */
const 库 = "kghike-afcbd8d826", 线库 = "kghike-routes", 文件 = ["./", "prepare/", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "assets/map.js?v=13bab711", "assets/kg.js?v=d810b1b7", "assets/page.js?v=81d62336", "assets/common.js?v=bb597e5d", "assets/style.css?v=d4b91f2f", "assets/home.js?v=8d386c7d", "assets/routes.js?v=eecf227a", "assets/country.js?v=0dd9bea0", "assets/kg/base.webp?v=ecef66e7"], 共用 = new Set(文件.map(f => new URL(f, self.registration.scope).href));
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(库).then(c => c.addAll(文件.map(f => new Request(f, { cache: "reload" }))))); });
/* 同一网址下还有别的项目，只清理自己的旧缓存 */
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("kghike-") && n !== 库 && n !== 线库).map(n => caches.delete(n)))).then(() => self.clients.claim())));
/* 存一份；同一个文件的旧版本顺手删掉 */
async function 存下(键, r) {
  const c = await caches.open(共用.has(键) ? 库 : 线库), 路 = 键.split("?")[0]; await c.put(键, r);
  if (键.includes("?v=")) for (const q of await c.keys(路, { ignoreSearch: true })) if (q.url !== 键) await c.delete(q);
}
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  const 定版 = u.searchParams.has("v"), 键 = 定版 ? u.href : u.origin + u.pathname;
  const 取 = () => fetch(e.request).then(r => { if (r.ok && !r.redirected) { const 副 = r.clone(); e.waitUntil(存下(键, 副).catch(() => {})); } return r; });
  const 旧的 = () => caches.match(键, { ignoreSearch: true });
  if (定版) { e.respondWith(caches.match(键).then(r => r || 取().catch(() => 旧的().then(r => r || Response.error())))); return; }
  const 网 = 取(); e.waitUntil(网.then(() => {}, () => {}));
  e.respondWith(Promise.race([网, new Promise((_, 停) => setTimeout(停, 4000))]).catch(() => 旧的().then(r => r || 网)));
});
