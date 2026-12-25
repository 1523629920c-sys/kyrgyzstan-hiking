/* 首页：全国路线图和可筛选的路线列表。路线数据由 工具/打包网站版.py 写进 routes.js。 */
(function () {
  "use strict";
  const L = window.全部路线, D = window.总图数据, 本地 = location.protocol === "file:";
  const 造 = (名, 性, ...子) => { const e = document.createElement(名); for (const [k, v] of Object.entries(性 || {})) { if (v === null || v === false || v === undefined) continue; if (k === "点") e.addEventListener("click", v); else if (k === "class") e.className = v; else e.setAttribute(k, v === true ? "" : v); } e.append(...子.flat(9).filter(x => x !== null && x !== undefined && x !== false)); return e; };
  const 址 = r => r.号 + (本地 ? "/index.html" : "/"), 数 = n => n.toLocaleString("en-US");
  const 类天 = r => r.天 <= 1 ? "当天" : r.天 <= 4 ? "2–4 天" : "5 天以上";
  L.forEach(r => { const u = D.精度; let x = 0, y = 0; r.路 = new Path2D(); for (let i = 0; i < r.线.length; i += 2) { x += r.线[i]; y += r.线[i + 1]; i ? r.路.lineTo(x / u, y / u) : r.路.moveTo(x / u, y / u); } });
  D.地点 = L.map(r => ({ 名: r.名, 俄: r.俄, 英: r.英, 类: "路线", 级: r.级, 注: "", x: r.点[0], y: r.点[1], 公里: 0, 偏: 0, 海拔: r.高 }));
  D.边 = D.国界.map(o => { const p = new Path2D(); let x = 0, y = 0; for (let i = 0; i < o.length; i += 2) { x += o[i]; y += o[i + 1]; i ? p.lineTo(x / D.精度, y / D.精度) : p.moveTo(x / D.精度, y / D.精度); } return p; });

  class 总图 extends window.徒步地图 {
    画主线(c, k) {
      c.strokeStyle = "rgba(23,48,44,.75)"; c.lineWidth = 1.6 / k; c.setLineDash([7 / k, 3 / k, 1.5 / k, 3 / k]); for (const p of D.边) c.stroke(p); c.setLineDash([]);
      const 画 = (r, 色, 粗) => { c.strokeStyle = 色; c.lineWidth = 粗 / k; c.setLineDash(r.示意 && 色 !== "#fff" ? [5 / k, 4 / k] : []); c.stroke(r.路); };
      const 见 = L.filter(r => !r.藏);
      for (const r of 见) 画(r, "#fff", 4.6); for (const r of 见) 画(r, "#cf1f2e", 2.4);
      if (this.亮 && !this.亮.藏) { 画(this.亮, "#fff", 8); 画(this.亮, "#17302c", 4.5); } c.setLineDash([]);
    }
    看(a, b, 动 = true) { this.跟随 = [a, b]; this.飞(D.宽 * .5, D.高 * .5, Math.max(this.小, (this.w - 30) / D.宽), 动); }
    看几条(组, 动 = true) {
      if (!组.length || 组.length === L.length) return this.看全程(动);
      const x = 组.map(r => r.点[0]), y = 组.map(r => r.点[1]), a = Math.min(...x), b = Math.max(...x), c = Math.min(...y), d = Math.max(...y);
      this.跟随 = null; this.飞((a + b) / 2, (c + d) / 2, Math.min((this.w - 140) / Math.max(90, b - a), (this.h - 140) / Math.max(90, d - c), 4), 动);
    }
  }
  const 地卡 = 造("div", { class: "地卡", hidden: true, role: "status" });
  const 图 = new 总图(document.getElementById("图盒"), D, "assets/country.webp", { 当选中: p => {
    地卡.hidden = !p; 地卡.replaceChildren(); 图.亮 = p ? L[D.地点.indexOf(p)] : null; if (!p) return;
    const r = 图.亮;
    地卡.append(造("strong", null, r.名), 造("span", { class: "外" }, r.俄, " / ", 造("span", { lang: "en" }, r.英)), 造("p", null, 概(r)), 造("p", null, 造("a", { href: 址(r), class: "钮 主" }, "看这条路线")), 造("button", { type: "button", "aria-label": "关闭", 点: () => 图.选中(null) }, "×"));
  } });
  document.getElementById("图盒").append(地卡, 造("div", { class: "图钮" }, 造("button", { type: "button", "aria-label": "放大", 点: () => 图.缩(1.7, undefined, undefined, true) }, "+"), 造("button", { type: "button", "aria-label": "缩小", 点: () => 图.缩(1 / 1.7, undefined, undefined, true) }, "−"), 造("button", { type: "button", 点: () => 图.看全程() }, "全国")),
    造("div", { class: "图署" }, "地图数据 © ", 造("a", { href: "https://www.openstreetmap.org/copyright", target: "_blank", rel: "noopener" }, "开放街图（OpenStreetMap）"), " 贡献者"));
  function 概(r) { return [`${r.往返 ? "往返 " : ""}${r.公里} 公里`, r.天字, r.升 ? `爬升 ${数(r.升)} 米` : "", `最高 ${数(r.高)} 米`, r.难].filter(Boolean).join("，"); }

  /* ---------- 列表 ---------- */
  const 选 = { 天: "", 难: "", 地: "", 边: false, 字: "" };
  const 地区序 = [...new Set(L.map(r => r.地))];
  const 列 = 造("div", { class: "路线表" }), 计 = 造("p", { class: "计", role: "status" });
  const 行 = new Map(L.map(r => [r, 造("a", { class: "路线", href: 址(r) }, 造("span", { class: "路名" }, r.名, 造("span", { class: "外" }, r.俄, " / ", 造("span", { lang: "en" }, r.英))),
    造("span", { class: "路数" }, 概(r)), 造("span", { class: "路注" }, r.月 ? 造("span", null, r.月) : null, r.边境 ? 造("span", { class: "紧" }, "要边境许可") : null, r.警 ? 造("span", { class: "紧" }, r.警) : null, r.示意 ? 造("span", { class: "紧" }, "示意线") : null, 造("span", { class: "已存", hidden: true }, "已存到手机")))]));
  行.forEach((e, r) => { const 亮 = v => () => { 图.亮 = v; 图.画(); }; e.addEventListener("pointerenter", 亮(r)); e.addEventListener("pointerleave", 亮(null)); e.addEventListener("focus", 亮(r)); e.addEventListener("blur", 亮(null)); });
  const 净 = s => s.toLowerCase().replace(/[ёöüөңү]/g, c => ({ ё: "е", ö: "o", ü: "u", ө: "о", ң: "н", ү: "у" }[c])).replace(/[\s\-–—ь']/g, "").replace(/к[оуе]/g, "ко").replace(/k[oue]/g, "ko").replace(/ng/g, "n");      // 湖名 Көл、Куль、Kul、Köl 拼法不一，搜哪种都能找到
  L.forEach(r => { r.搜 = 净([r.名, r.俄, r.英, r.地, r.别 || ""].join("|")); });
  let 现 = L;
  function 刷(动图 = true) {
    const 字 = 净(选.字);
    现 = L.filter(r => (!选.天 || 类天(r) === 选.天) && (!选.难 || r.难 === 选.难) && (!选.地 || r.地 === 选.地) && (!选.边 || !r.边境) && (!字 || r.搜.includes(字)));
    L.forEach((r, i) => { r.藏 = !现.includes(r); D.地点[i].藏 = r.藏; });
    列.replaceChildren(...地区序.map(g => { const 组 = 现.filter(r => r.地 === g); return 组.length ? 造("section", null, 造("h2", null, g, 造("small", null, `${组.length} 条`)), 组.map(r => 行.get(r))) : null; }).filter(Boolean));
    计.textContent = 现.length === L.length ? `共 ${L.length} 条路线` : 现.length ? `筛出 ${现.length} 条` : "没有符合的路线，放宽一个条件试试。";
    存钮文(); 图.选中(null); if (动图) 图.看几条(现); else 图.画();
  }
  const 组钮 = (名, 键, 项) => 造("div", { class: "筛", role: "group", "aria-label": 名 }, 造("span", null, 名), 项.map(v => { const b = 造("button", { type: "button", "aria-pressed": "false" }, v); b.addEventListener("click", () => { 选[键] = 选[键] === v ? "" : v; b.parentNode.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x.textContent === 选[键])); 刷(); }); return b; }));
  const 难序 = ["容易", "中等", "较难", "很难"].filter(v => L.some(r => r.难 === v));
  const 搜框 = 造("input", { type: "search", id: "搜", placeholder: "如 阿拉湖、Сон-Куль、Ala-Kul", autocomplete: "off" }); 搜框.addEventListener("input", () => { 选.字 = 搜框.value; 刷(); });
  const 边框 = 造("input", { type: "checkbox" }); 边框.addEventListener("change", () => { 选.边 = 边框.checked; 刷(); });

  /* 存到手机：只在网址版可用 */
  const 能存 = !本地 && "serviceWorker" in navigator, 存钮 = 造("button", { type: "button", class: "钮" }), 存况 = 造("p", { class: "计", role: "status" });
  function 存钮文() { const m = 现.reduce((v, r) => v + r.大, 0) / 1024; 存钮.textContent = `把这 ${现.length} 条都存到手机（约 ${m < 10 ? m.toFixed(1) : Math.round(m)} MB）`; 存钮.disabled = !现.length; }
  async function 查存() { const c = await caches.open("kghike-routes"); for (const r of L) { const u = new URL(r.号 + "/", location.href).href; 行.get(r).querySelector(".已存").hidden = !(await c.match(u)) || !(await c.match(u + "relief.webp")); } }
  存钮.addEventListener("click", async () => {
    存钮.disabled = true; const 组 = 现.slice(); let n = 0, 败 = 0;
    for (const r of 组) { 存况.textContent = `正在存 ${++n} / ${组.length}：${r.名}`; try { const c = await caches.open("kghike-routes"), b = new URL(r.号 + "/", location.href).href; await c.addAll(["", "data.js", "text.js", "relief.webp", ...(r.示意 ? [] : [r.号 + ".gpx"])].map(f => b + f)); } catch { 败++; } }
    存况.textContent = 败 ? `存好 ${组.length - 败} 条，${败} 条没存上。检查网络后再点一次。` : `${组.length} 条都存好了，断网也能打开。`; 存钮.disabled = false; 查存();
  });

  document.getElementById("正文").append(
    造("header", null, 造("h1", null, "吉尔吉斯徒步"), 造("p", { class: "外名" }, 造("span", { lang: "ru" }, "Пешие маршруты Кыргызстана"), 造("span", { lang: "en" }, "Hiking routes of Kyrgyzstan")),
      造("p", { class: "短句" }, `${L.length} 条路线，每条都有可拖动的地图、走法和交通。地名附俄语和英语，方便看路牌和问路。`)),
    造("div", { class: "筛选" }, 造("label", { class: "搜", for: "搜" }, 造("span", null, "找路线"), 搜框),
      组钮("天数", "天", ["当天", "2–4 天", "5 天以上"]), 组钮("难度", "难", 难序), 组钮("地区", "地", 地区序), 造("label", { class: "勾" }, 边框, "只看不用边境许可的")),
    计, 列,
    能存 ? 造("section", { class: "先看" }, 造("h3", null, "进山前存到手机"), 造("p", null, "打开过的路线会自动存好。想一次存多条，先用上面的条件筛选，再点这里。苹果手机要先用 Safari“添加到主屏幕”，再从桌面图标进来存。"), 存钮, 存况) : null,
    造("p", { class: "尾" }, "所有路线都没有实地走过，线路来自开放街图，价格和班车会变，出发前请在当地再核对。"));
  刷(false);
  if (能存) navigator.serviceWorker.register("sw.js").then(() => navigator.serviceWorker.ready).then(查存).catch(() => {});
  window.图 = 图;
})();
