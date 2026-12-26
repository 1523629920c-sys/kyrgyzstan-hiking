/* 首页：全国路线图和可筛选的路线列表。路线数据由 工具/打包网站版.py 写进 routes.js。 */
(function () {
  "use strict";
  const L = window.全部路线, C = window.总图数据, 全国层 = window.全国层, 概项 = 全国层.概项, 本地 = location.protocol === "file:";
  const 造 = (名, 性, ...子) => { const e = document.createElement(名); for (const [k, v] of Object.entries(性 || {})) { if (v === null || v === false || v === undefined) continue; if (k === "点") e.addEventListener("click", v); else if (k === "class") e.className = v; else e.setAttribute(k, v === true ? "" : v); } e.append(...子.flat(9).filter(x => x !== null && x !== undefined && x !== false)); return e; };
  const 址 = r => r.号 + (本地 ? "/index.html" : "/");
  const 类天 = r => r.天 <= 1 ? "当天" : r.天 <= 4 ? "2–4 天" : "5 天以上";

  /* ---------- 地图 ---------- */
  const 空 = [], 盒 = document.getElementById("图盒"), 地卡 = 造("div", { class: "地卡", hidden: true, role: "status" });
  const 填 = 员 => 全国层.填卡(地卡, 员, 址, () => 图.选中(null));
  const 图 = new window.徒步地图(盒, { 总图: true, 宽: C.宽, 高: C.高, 投影: C.投影, 米每像素: C.米每像素, 尺: 1, 精度: C.精度, 主线: [[0, 0, 0], [1, 1, 1]], 全长: 1, 分天: 空, 地点: 空, 山峰: 空, 地名: 空, 林: 空, 居: 空, 冰: 空, 湖: 空, 河: 空, 溪: 空, 大路: 空, 小路: 空, 步道: 空, 等高线: 空, 等高注记: 空 }, null, { 当选中: () => 填(null) });
  盒.append(地卡); 图.装钮(null, () => { 图.选中(null); 图.看全国(); });
  const 国 = new 全国层(图, C, L, { 根: "assets/kg/", 址, 当选: 填 }); 图.接国(国);
  function 看几条(组) {
    if (!组.length || 组.length === L.length) return 图.看全国();
    const x = 组.map(r => r.点[0]), y = 组.map(r => r.点[1]), a = Math.min(...x), b = Math.max(...x), c = Math.min(...y), d = Math.max(...y);
    图.跟随 = null; 图.飞((a + b) / 2, (c + d) / 2, Math.min((图.w - 120) / Math.max(60, b - a), (图.h - 120) / Math.max(60, d - c), 4));
  }

  /* ---------- 列表 ---------- */
  const 选 = { 天: "", 难: "", 地: "", 边: false, 字: "" };
  const 地区序 = [...new Set(L.map(r => r.地))];
  const 列 = 造("div", { class: "路线表" }), 计 = 造("p", { class: "计", role: "status" });
  const 行 = new Map(L.map(r => [r, 造("a", { class: "路线", href: 址(r) }, 造("span", { class: "路名" }, r.名, 造("span", { class: "外" }, 造("span", { lang: "ru" }, r.俄), " / ", 造("span", { lang: "en" }, r.英))),
    造("span", { class: "路数" }, 概项(r).filter(t => t !== r.难).map((t, i) => [i ? "，" : null, 造("span", null, t)])), 造("span", { class: "路注" }, 造("b", null, r.难), r.月 ? 造("span", null, r.月) : null, r.边境 ? 造("span", { class: "紧" }, "要边境许可") : null, r.警 ? 造("span", { class: "紧" }, r.警) : null, r.示意 ? 造("span", { class: "紧" }, "示意线") : null, 造("span", { class: "已存", hidden: true }, "已存到手机")))]));
  行.forEach((e, r) => { const 亮 = v => () => { 国.亮 = v; 图.画(); }; e.addEventListener("pointerenter", 亮(r)); e.addEventListener("pointerleave", 亮(null)); e.addEventListener("focus", 亮(r)); e.addEventListener("blur", 亮(null)); });
  const 净 = s => s.toLowerCase().replace(/[ёöüөңү]/g, c => ({ ё: "е", ö: "o", ü: "u", ө: "о", ң: "н", ү: "у" }[c])).replace(/[\s\-–—ь']/g, "").replace(/к[оуе]/g, "ко").replace(/k[oue]/g, "ko").replace(/ng/g, "n");      // 湖名 Көл、Куль、Kul、Köl 拼法不一，搜哪种都能找到
  L.forEach(r => { r.搜 = 净([r.名, r.俄, r.英, r.地, r.别 || ""].join("|")); });
  let 现 = L;
  function 刷(动图 = true) {
    const 字 = 净(选.字);
    现 = L.filter(r => (!选.天 || 类天(r) === 选.天) && (!选.难 || r.难 === 选.难) && (!选.地 || r.地 === 选.地) && (!选.边 || !r.边境) && (!字 || r.搜.includes(字)));
    L.forEach(r => { r.藏 = !现.includes(r); });
    列.replaceChildren(...地区序.map(g => { const 组 = 现.filter(r => r.地 === g); return 组.length ? 造("section", null, 造("h2", null, g, 造("small", null, `${组.length} 条`)), 组.map(r => 行.get(r))) : null; }).filter(Boolean));
    计.textContent = 现.length === L.length ? `共 ${L.length} 条路线` : 现.length ? `筛出 ${现.length} 条` : "没有符合的路线，放宽一个条件试试。";
    存钮文(); 图.选中(null); 图.刷底(); if (动图) 看几条(现);
  }
  const 组钮 = (名, 键, 项) => 造("div", { class: "筛", role: "group", "aria-label": 名 }, 造("span", null, 名), 项.map(v => { const b = 造("button", { type: "button", "aria-pressed": "false" }, v); b.addEventListener("click", () => { 选[键] = 选[键] === v ? "" : v; b.parentNode.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x.textContent === 选[键])); 刷(); }); return b; }));
  const 难序 = ["容易", "中等", "较难", "很难"].filter(v => L.some(r => r.难 === v));
  const 搜框 = 造("input", { type: "search", id: "搜", placeholder: "如 阿拉湖、Сон-Куль、Ala-Kul", autocomplete: "off" }); 搜框.addEventListener("input", () => { 选.字 = 搜框.value; 刷(); });
  const 边框 = 造("input", { type: "checkbox" }); 边框.addEventListener("change", () => { 选.边 = 边框.checked; 刷(); });

  /* ---------- 存到手机：只在网址版可用 ---------- */
  const 能存 = !本地 && "serviceWorker" in navigator && "caches" in window, 存钮 = 造("button", { type: "button", class: "钮" }), 图钮 = 造("button", { type: "button", class: "钮" }, `把全国地图也存下来（约 ${C.兆 || 15} MB）`), 存况 = 造("p", { class: "计", role: "status" });
  const 库 = () => caches.open("kghike-routes"), 有 = async (c, u) => !!(await c.match(u, { ignoreSearch: true }));
  function 存钮文() { const m = 现.reduce((v, r) => v + r.大, 0) / 1024; 存钮.textContent = `把这 ${现.length} 条都存到手机（约 ${m < 10 ? m.toFixed(1) : Math.round(m)} MB）`; 存钮.disabled = !现.length; }
  async function 查存() { const c = await 库(); for (const r of L) { const u = new URL(r.号 + "/", location.href).href; 行.get(r).querySelector(".已存").hidden = !(await 有(c, u)) || !(await 有(c, u + "relief.webp")); } }
  存钮.addEventListener("click", async () => {
    存钮.disabled = true; const 组 = 现.slice(), c = await 库(); let n = 0, 败 = 0;
    for (const r of 组) {
      存况.textContent = `正在存 ${++n} / ${组.length}：${r.名}`; const b = new URL(r.号 + "/", location.href).href;
      try { const h = await (await fetch(b, { cache: "no-cache" })).text(), 文 = JSON.parse(/window\.网站版 = (\{.*?\});/.exec(h)[1]).文件; for (const f of 文) if (f === "./" || !(await c.match(b + f))) await c.add(f === "./" ? b : b + f); } catch { 败++; }
    }
    存况.textContent = 败 ? `存好 ${组.length - 败} 条，${败} 条没存上。检查网络后再点一次。` : `${组.length} 条都存好了，断网也能打开。`; 存钮.disabled = false; 查存();
  });
  图钮.addEventListener("click", async () => {
    图钮.disabled = true; const c = await 库(), 尾 = "?v=" + C.版, 单 = [...[9, 10, 11].flatMap(z => C.层[z].map(k => `${z}/${k}.webp`)), ...C.格.map(k => `v/${k}.js`)].map(f => new URL("assets/kg/" + f + 尾, location.href).href); let n = 0, 败 = 0;
    const 干 = async () => { for (let u; (u = 单.shift());) { try { if (!(await c.match(u))) await c.add(u); } catch { 败++; } 存况.textContent = `正在存全国地图 ${++n} / ${总}`; } }, 总 = 单.length;
    await Promise.all([1, 2, 3, 4, 5, 6].map(干)); 存况.textContent = 败 ? `全国地图有 ${败} 块没存上。检查网络后再点一次。` : "全国地图存好了，断网也能拖到任何地方看。"; 图钮.disabled = false;
  });

  document.getElementById("正文").replaceChildren(
    造("header", null, 造("h1", null, "吉尔吉斯徒步"), 造("p", { class: "外名" }, 造("span", { lang: "ru" }, "Пешие маршруты Кыргызстана"), 造("span", { lang: "en" }, "Hiking routes of Kyrgyzstan")),
      造("p", { class: "短句" }, `${L.length} 条路线，每条都有可拖动的地图、走法和交通。地名附俄语和英语，方便看路牌和问路。`), 造("p", { class: "提示" }, "地图上的数字是那一带的路线数，点一下放大，点红点看路线。"),
      造("p", null, 造("a", { class: "钮", href: "prepare" + (本地 ? "/index.html" : "/") }, "行前准备：签证、许可、现金、电话卡"))),
    造("div", { class: "筛选" }, 造("label", { class: "搜", for: "搜" }, 造("span", null, "找路线"), 搜框),
      组钮("天数", "天", ["当天", "2–4 天", "5 天以上"]), 组钮("难度", "难", 难序), 组钮("地区", "地", 地区序), 造("label", { class: "勾" }, 边框, "只看不用边境许可的")),
    计, 列,
    ...(能存 ? [造("section", { class: "先看" }, 造("h3", null, "进山前存到手机"), 造("p", null, "打开过的路线会自动存好。想一次存多条，先用上面的条件筛选，再点这里。苹果手机要先用 Safari“添加到主屏幕”，再从桌面图标进来存。"), 存钮, " ", 图钮, 存况)] : []),
    造("p", { class: "尾" }, "所有路线都没有实地走过，线路来自开放街图，价格和班车会变，出发前请在当地再核对。"));
  刷(false);
  if (能存) navigator.serviceWorker.register("sw.js").then(() => navigator.serviceWorker.ready).then(查存).catch(() => {});
  window.图 = 图;
})();
