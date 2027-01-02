/* 离线缓存。文件名后面带版本号（?v=）的，内容不会变：手机里有就直接用。网页本身先拿最新的，4 秒没回应、断网或服务器出错才用存下来的。
   共用文件随版本更新；打开过的路线和全国地图块存在 kghike-routes 里 */
const 库 = "kghike-6fb6fff775", 线库 = "kghike-routes", 域 = self.registration.scope, 文件 = ["./", "prepare/", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "assets/map.js?v=d8ed3ffe", "assets/kg.js?v=b3b785ca", "assets/page.js?v=ba39e800", "assets/layout.js?v=79f15a42", "assets/common.js?v=ae59e770", "assets/style.css?v=0a699f7d", "assets/layout.css?v=6b18ec52", "assets/home.js?v=0441ca8f", "assets/routes.js?v=ba88eeda", "assets/country.js?v=15501e78", "assets/kg/base.webp?v=d23e3353"], 共用 = new Set(文件.map(f => new URL(f, 域).href));
/* 装新版：没变的文件从手机里抄，只下载变了的；中途断网，下次接着装 */
async function 装() {
  const c = await caches.open(库);
  await Promise.all(文件.map(async f => {
    const u = new URL(f, 域).href, 有 = f.includes("?v=") && await caches.match(u);
    if (有) await c.put(u, 有); else await c.add(new Request(u, { cache: "reload" }));
  }));
}
/* 同一网址下还有别的项目，只清理自己的旧缓存。存过的路线页还在用旧版共用文件的，那一版先留着，免得断网时新脚本配旧数据 */
async function 清() {
  const 要 = new Set(), 线 = await caches.open(线库);
  for (const q of await 线.keys()) if (q.url.endsWith("/")) for (const m of (await (await 线.match(q)).text()).matchAll(/\.\.\/(assets\/[\w.-]+\?v=\w+)/g)) 要.add(new URL(m[1], 域).href);
  for (const n of await caches.keys()) {
    if (!n.startsWith("kghike-") || n === 库 || n === 线库) continue;
    if (!(await (await caches.open(n)).keys()).some(q => 要.has(q.url) && !共用.has(q.url))) await caches.delete(n);
  }
}
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(装()); });
self.addEventListener("activate", e => e.waitUntil(清().catch(() => {}).then(() => self.clients.claim())));
/* 存一份；同一个文件的旧版本顺手删掉 */
async function 存下(键, r) {
  const c = await caches.open(共用.has(键) ? 库 : 线库), 路 = 键.split("?")[0]; await c.put(键, r);
  if (键.includes("?v=")) for (const q of await c.keys(路, { ignoreSearch: true })) if (q.url !== 键) await c.delete(q);
}
/* 手机里存过的，不管哪一版：先找这一版的共用文件，再找路线，最后找还留着的旧版 */
async function 旧的(键) {
  for (const n of [库, 线库, ...(await caches.keys()).filter(n => n.startsWith("kghike-")).reverse()]) { const r = await (await caches.open(n)).match(键, { ignoreSearch: true }); if (r) return r; }
}
const 没存页 = () => new Response(`<!DOCTYPE html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>这一页没有存到手机</title><style>body{margin:0;padding:48px 24px;background:#f6f9f8;color:#17302c;font:17px/1.8 "PingFang SC","Microsoft YaHei",sans-serif}h1{font-size:26px}a,button{display:inline-block;margin:6px 10px 0 0;padding:9px 18px;border:1px solid #17302c;background:#17302c;color:#fff;font:inherit;font-weight:600;text-decoration:none}button{background:#fff;color:#17302c}</style><h1>现在没有网，这一页也没有存到手机</h1><p>存过的路线照常能打开，在路线列表里标着“已存到手机”。</p><a href="${域}">看全部路线</a><button onclick="location.reload()">再试一次</button></html>`, { status: 503, headers: { "Content-Type": "text/html; charset=utf-8" } });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || !u.href.startsWith(域) || u.href.startsWith(域 + "tajikistan/") || u.href.startsWith(域 + "georgia/")) return;
  const 定版 = u.searchParams.has("v"), 键 = 定版 ? u.href : u.origin + u.pathname.replace(/index\.html$/, "");
  const 取 = () => {
    const 网 = fetch(e.request).then(r => { if (r.status >= 500) throw r; if (r.ok && !r.redirected) { const 副 = r.clone(); e.waitUntil(存下(键, 副).catch(() => {})); } return r; });
    e.waitUntil(网.then(() => {}, () => {})); return 网;
  };
  /* 等太久就先用旧的，网络那边继续下载，下次就是新的 */
  const 答 = async 网 => {
    const 有 = await 旧的(键);
    if (有) return Promise.race([网, new Promise((_, 停) => setTimeout(停, 定版 ? 8000 : 4000))]).catch(() => 有);
    return 网.catch(错 => 错 instanceof Response ? 错 : e.request.mode === "navigate" ? 没存页() : Response.error());
  };
  e.respondWith(定版 ? caches.match(键).then(r => r || 答(取())) : 答(取()));
});
