/* 把“地图数据”和“路线内容”拼成页面，并让地图、海拔剖面、行程三者联动。换路线不用改这个文件。 */
(function () {
  "use strict";
  const D = window.地图数据, N = window.路线内容, 公 = window.公共内容, R = 公.地区[N.地区], 图形 = window.徒步地图.图形;
  const $ = id => document.getElementById(id);

  /* 小工具：造元素。文字一律按纯文本放进去 */
  function 造(名, 性, ...子) {
    const e = document.createElement(名);
    for (const [k, v] of Object.entries(性 || {})) {
      if (v === null || v === false || v === undefined) continue;
      if (k === "点") e.addEventListener("click", v);
      else if (k === "class") e.className = v;
      else e.setAttribute(k, v === true ? "" : v);
    }
    e.append(...子.flat(9).filter(x => x !== null && x !== undefined && x !== false));
    return e;
  }
  const S = (名, 性, 父) => { const e = document.createElementNS("http://www.w3.org/2000/svg", 名); for (const k in 性) e.setAttribute(k, 性[k]); if (父) 父.append(e); return e; };
  function 符(类) { const s = 造("span", { class: "符 类" + 类, "aria-hidden": "true" }); const v = S("svg", { viewBox: "0 0 24 24" }, s); v.innerHTML = 图形[类]; return s; }
  const 用过 = [];
  const 源 = a => (a || []).length ? 造("span", { class: "注" }, a.map(k => {
    if (!公.来源[k]) throw new Error("来源库里没有：" + k);
    let n = 用过.indexOf(k) + 1; if (!n) n = 用过.push(k);
    return 造("a", { href: "#来源" + n, "aria-label": "来源 " + n }, "[" + n + "]");
  })) : null;
  const 外 = (俄, 英) => 俄 || 英 ? 造("span", { class: "外" }, 俄 ? 造("span", { lang: "ru" }, 俄) : null, 俄 && 英 ? " / " : null, 英 ? 造("span", { lang: "en" }, 英) : null) : null;
  const 数 = n => n.toLocaleString("en-US");
  const 段 = (文, 源号) => 文.map((t, i) => 造("p", null, t, i === 文.length - 1 ? 源(源号) : null));
  const 表 = (头, 行) => 造("div", { class: "表框" }, 造("table", { class: 头.length > 3 ? "四栏" : null },
    造("thead", null, 造("tr", null, 头.map(h => 造("th", { scope: "col" }, h)))),
    造("tbody", null, 行.map(r => 造("tr", null, r.map((c, i) => 造(i ? "td" : "th", i ? null : { scope: "row" }, c)))))));
  const 栏 = (号, 题, ...子) => 造("section", { "aria-labelledby": 号 }, 造("h2", { id: 号 }, 题), ...子);
  const 条目 = 行 => 造("dl", null, 行.map(([a, b, c]) => 造("div", null, 造("dt", null, a), 造("dd", null, b, 源(c)))));
  const 宽屏 = matchMedia("(min-width:960px)");
  const 顺 = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  const 公里处 = v => typeof v === "string" ? D.地点.find(p => p.名 === v).公里 : v === null ? D.全长 : v;

  /* ---------- 地图 ---------- */
  const 盒 = $("图盒");
  const 地卡 = 造("div", { class: "地卡", hidden: true, role: "status" });
  const 图 = new window.徒步地图(盒, D, window.路线目录 + D.底图, {
    当移动: k => 剖.指(k, false),
    当选中: p => {
      地卡.hidden = !p; 地卡.replaceChildren();
      if (!p) return;
      地卡.append(造("strong", null, p.名), 外(p.俄, p.英), 造("span", { class: "数" }, (D.示意 ? "" : `第 ${p.公里} 公里，`) + `海拔 ${D.示意 ? "约 " : ""}${数(p.海拔)} 米` + (!D.示意 && p.偏 > 120 ? `，离主路约 ${Math.round(p.偏 / 10) * 10} 米` : "")), 造("p", null, p.注),
        造("button", { type: "button", "aria-label": "关闭", 点: () => 图.选中(null) }, "×"));
      剖.指(p.公里, true);
    }
  });
  盒.append(地卡); 图.装钮(() => { 看天(-1); 图.选中(null); 图.看全程(); }, async () => { 图.选中(null); if (!图.国) 图.说("正在打开全国地图…", 0); try { await 接全国(); 图.说(""); 图.看全国(); } catch { 图.说("全国地图没下载成功，检查网络后再点一次。"); } });

  /* 全国底图和其他路线：页面先显示完，再悄悄下载；点“全国”时马上下载 */
  const 引入 = u => new Promise((好, 坏) => { const e = document.createElement("script"); e.src = u; e.onload = 好; e.onerror = () => { e.remove(); 坏(new Error(u)); }; document.head.append(e); });
  const 本号 = D.编号, 站 = window.网站版, 址 = r => "../" + r.号 + (location.protocol === "file:" ? "/index.html" : "/");
  let 全国事 = null;
  function 接全国() {
    return 全国事 ||= Promise.all(站.全国.map(引入)).then(() => {
      图.接国(new window.全国层(图, window.总图数据, window.全部路线, { 根: "../assets/kg/", 址, 本号, 当选: 员 => { if (图.开 !== null) 图.选中(null); if (员 && 员.length === 1) 图.国.亮 = 员[0]; window.全国层.填卡(地卡, 员, 址, () => 图.选中(null)); } }));
      写附近();
    }).catch(e => { 全国事 = null; throw e; });
  }
  const 去地点 = p => { if (!宽屏.matches) $("地图").scrollIntoView({ behavior: 顺 }); 图.选中(D.地点.indexOf(p), true); };

  /* ---------- 海拔剖面 ---------- */
  const 剖 = (() => {
    const 框 = $("剖面"); 框.hidden = !!D.无剖面; 框.parentNode.classList.toggle("无剖", !!D.无剖面); const 读 = 造("div", { class: "剖读", hidden: true }), 高 = D.剖面.海拔, 步 = D.剖面.步长;
    const 在 = k => { const i = Math.min(k / 步, 高.length - 1), a = Math.floor(i), b = Math.min(a + 1, 高.length - 1); return 高[a] + (高[b] - 高[a]) * (i - a); };
    const 底 = Math.floor((Math.min(...高) - 60) / 200) * 200, 顶 = Math.ceil((Math.max(...高) + 60) / 200) * 200;
    let v, X, Y, 针, 点, 亮, W = 0, H = 0, 天 = -1;
    function 建() {
      const w = 框.clientWidth, h = 框.clientHeight; if (!w || (w === W && h === H)) return; W = w; H = h;
      const L = 52, R = 18, T = 30, B = 24, 窄 = w < 600;
      X = k => L + (w - L - R) * k / D.全长; Y = m => h - B - (h - T - B) * (m - 底) / (顶 - 底);
      框.replaceChildren(); v = S("svg", { viewBox: `0 0 ${w} ${h}`, tabindex: "0", role: "slider", "aria-label": "海拔剖面，左右键沿路线移动", "aria-valuemin": 0, "aria-valuemax": D.全长, "aria-valuenow": 0 }, 框); 框.append(读);
      const 隔 = 顶 - 底 > 1400 ? 500 : 顶 - 底 > 600 ? 200 : 100;
      for (let m = Math.ceil(底 / 隔) * 隔; m <= 顶; m += 隔) {
        if (h < 170 && 隔 === 500 && m % 1000) continue;
        S("line", { x1: L, x2: w - R, y1: Y(m), y2: Y(m), stroke: "#dde6e3", "stroke-width": 1 }, v);
        S("text", { x: L - 8, y: Y(m) + 4, "text-anchor": "end" }, v).textContent = 数(m);
      }
      S("text", { x: L - 8, y: T - 12, "text-anchor": "end" }, v).textContent = "米";
      const 里隔 = [.5, 1, 2, 5, 10, 20, 50].find(v => D.全长 / v <= (窄 ? 6 : 11)) || 50;
      for (let k = 0; X(k) < w - R - 46; k += 里隔) S("text", { x: X(k), y: h - 7, "text-anchor": "middle" }, v).textContent = k ? +k.toFixed(1) : "0";
      S("text", { x: w - R, y: h - 7, "text-anchor": "end" }, v).textContent = "公里";
      const 线 = (a, b) => { let s = ""; for (let k = a; k < b; k += Math.max(.02, D.全长 / 900)) s += `${s ? "L" : "M"}${X(k).toFixed(1)} ${Y(在(k)).toFixed(1)}`; return s + `L${X(b).toFixed(1)} ${Y(在(b)).toFixed(1)}`; };
      const 面 = (a, b) => 线(a, b) + `L${X(b)} ${h - B}L${X(a)} ${h - B}Z`;
      S("path", { d: 面(0, D.全长), fill: "#dbecef" }, v);
      亮 = S("path", { fill: "#f3c3c5" }, v); 亮.更 = i => i < 0 ? 亮.removeAttribute("d") : 亮.setAttribute("d", 面(Math.min(D.分天[i].起, D.分天[i].止), Math.max(D.分天[i].起, D.分天[i].止))); 亮.更(天);
      D.分天.forEach((t, i) => {
        if (D.分天.length === 1 || (D.往返 && t.起 > t.止)) return;
        if (i) S("line", { x1: X(t.起), x2: X(t.起), y1: 8, y2: h - B, stroke: "#17302c", "stroke-width": 1, "stroke-dasharray": "2 3" }, v);
        const 字 = S("text", { x: (X(t.起) + X(t.止)) / 2, y: 18, "text-anchor": "middle", class: "天名" }, v);
        字.textContent = X(t.止) - X(t.起) < 54 ? i + 1 : `第 ${i + 1} ${N.按段 ? "段" : "天"}`;
        字.addEventListener("click", () => { 看天(i); 图.看(t.起, t.止); });
      });
      S("path", { d: 线(0, D.全长), fill: "none", stroke: "#0b6f86", "stroke-width": 2, "stroke-linejoin": "round" }, v);
      const 占 = [];
      for (const p of D.地点.filter(p => p.剖).sort((a, b) => b.海拔 - a.海拔)) {
        const x = X(p.公里), y = Y(在(p.公里)), 左 = p.类 !== "垭口" && p.公里 < D.全长 * .49, 长 = p.名.length * 12 + 8;
        const f = 左 ? [x - 长 - 6, x] : [x + 6, x + 长 + 6];
        if (f[0] < L || f[1] > w - R || 占.some(g => f[0] < g[1] && f[1] > g[0] && Math.abs(y - g[2]) < 16)) continue;
        占.push([...f, y]);
        S("circle", { cx: x, cy: y, r: 3.5, fill: "#17302c", stroke: "#fff", "stroke-width": 1.5 }, v);
        S("text", { x: 左 ? x - 8 : x + 8, y: y + (左 ? 0 : -2), "text-anchor": 左 ? "end" : "start", class: "处" }, v).textContent = p.名;
      }
      针 = S("line", { y1: 8, y2: h - B, stroke: "#17302c", "stroke-width": 1, visibility: "hidden" }, v);
      点 = S("circle", { r: 5.5, fill: "#fff", stroke: "#17302c", "stroke-width": 3, visibility: "hidden" }, v);
      const 移 = e => { const r = v.getBoundingClientRect(); 指(Math.min(D.全长, Math.max(0, (e.clientX - r.left - L) / (w - L - R) * D.全长)), true); };
      v.addEventListener("pointermove", 移); v.addEventListener("pointerdown", 移);
      v.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") 指(null, true); });
      v.addEventListener("keydown", e => {
        const q = { ArrowRight: .25, ArrowUp: .25, ArrowLeft: -.25, ArrowDown: -.25, PageUp: 2, PageDown: -2 }[e.key]; if (!q) return;
        e.preventDefault(); 指(Math.min(D.全长, Math.max(0, (当 ?? 0) + q)), true);
      });
      指(当, false);
    }
    let 当 = null;
    function 指(k, 告诉地图) {
      当 = k; if (告诉地图) 图.设点(k); if (!v) return;
      const 隐 = k === null; 读.hidden = 隐;
      for (const e of [针, 点]) e.setAttribute("visibility", 隐 ? "hidden" : "visible");
      if (隐) return;
      const x = X(k), m = 在(k), a = Math.max(0, k - .1), b = Math.min(D.全长, k + .1), 坡 = Math.round((在(b) - 在(a)) / ((b - a) * 10));
      针.setAttribute("x1", x); 针.setAttribute("x2", x); 点.setAttribute("cx", x); 点.setAttribute("cy", Y(m));
      读.textContent = `${k.toFixed(1)} 公里，海拔 ${数(Math.round(m))} 米，${坡 > 1 ? "上坡 " + 坡 + "%" : 坡 < -1 ? "下坡 " + -坡 + "%" : "平路"}`;
      读.style.left = Math.min(W - 读.offsetWidth - 6, Math.max(6, x + 10 + 读.offsetWidth > W ? x - 读.offsetWidth - 10 : x + 10)) + "px";
      v.setAttribute("aria-valuenow", k.toFixed(1)); v.setAttribute("aria-valuetext", 读.textContent);
    }
    return { 建, 指, 亮天(i) { 天 = i; 亮 && 亮.更(i); }, 框 };
  })();
  new ResizeObserver(剖.建).observe(剖.框); 剖.建();

  /* ---------- 看某一天 ---------- */
  let 现天 = -1; const 天块 = [];
  function 看天(i) { 现天 = i; 图.设天(i); 剖.亮天(i); 天块.forEach((e, j) => e.classList.toggle("在看", j === i)); }
  const 飞天 = i => { 看天(i); 图.选中(null); 图.看(D.分天[i].起, D.分天[i].止); };

  /* ---------- 轨迹文件 ---------- */
  async function 下轨迹() {
    const 净 = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    const 高 = k => { const a = D.剖面.海拔; return a[Math.min(a.length - 1, Math.round(k / D.剖面.步长))]; };
    const x = ['<?xml version="1.0" encoding="UTF-8"?>', '<gpx version="1.1" creator="吉尔吉斯徒步" xmlns="http://www.topografix.com/GPX/1/1">',
      `<metadata><name>${净(D.名称 + (D.英名 ? " / " + D.英名 : ""))}</name><desc>轨迹来自 OpenStreetMap，未经实地走过，出发前请再核对。</desc><copyright author="OpenStreetMap contributors"><license>https://opendatacommons.org/licenses/odbl/1-0/</license></copyright></metadata>`];
    for (const p of D.地点) { const [a, b] = 图.经纬(p.x, p.y); x.push(`<wpt lat="${a.toFixed(6)}" lon="${b.toFixed(6)}"><ele>${p.海拔}</ele><name>${净(p.名 + (p.英 ? " / " + p.英 : ""))}</name><desc>${净([p.俄, p.注].filter(Boolean).join("；"))}</desc></wpt>`); }
    x.push(`<trk><name>${净(D.名称 + (D.英名 ? " / " + D.英名 : ""))}</name><trkseg>`);
    for (const q of D.主线) { const [a, b] = 图.经纬(q[0], q[1]); x.push(`<trkpt lat="${a.toFixed(6)}" lon="${b.toFixed(6)}"><ele>${高(q[2])}</ele></trkpt>`); }
    x.push("</trkseg></trk></gpx>");
    const u = URL.createObjectURL(new Blob([x.join("\n")], { type: "application/gpx+xml" }));
    造("a", { href: u, download: D.名称 + ".gpx" }).click(); setTimeout(() => URL.revokeObjectURL(u), 5000);
  }

  /* ---------- 正文 ---------- */
  const 大字 = 造("dialog", { class: "大字" }); document.body.append(大字);
  大字.addEventListener("click", e => { if (e.target === 大字) 大字.close(); });
  const 亮字 = (中, 文, 英) => {
    if (!大字.showModal) return alert([文, 英, 中].filter(Boolean).join("\n"));
    大字.replaceChildren(造("p", { lang: "ru", class: 文.length > 18 ? "长" : null }, 文), 英 ? 造("span", { lang: "en", class: "英" }, 英) : null, 造("span", null, 中), 造("button", { class: "钮", type: "button", 点: () => 大字.close() }, "关闭")); 大字.showModal();
  };
  const 可亮 = 行 => 造("ul", { class: "给司机" }, 行.map(([中, 文, 英]) => 造("li", null, 造("button", { type: "button", 点: () => 亮字(中, 文, 英) }, 造("span", null, 中, 英 ? 造("small", { lang: "en" }, 英) : null), 造("i", { lang: "ru" }, 文)))));
  /* 电话号码做成能直接拨的链接 */
  const 电话 = 文 => 文.split(/(\+996[\d ]{9,}\d|\+86 10 12308|\b1(?:12|03)\b)/).map((x, i) => i % 2 ? 造("a", { href: "tel:" + x.replace(/ /g, "") }, x) : x);
  const 实 = D.实数 || {}, 天字 = N.按段 ? "段" : "天";
  const T = N.交通 || {}, 一日 = D.分天.length === 1, 倍 = D.往返 && 一日 ? 2 : 1;
  const 总里 = 一日 ? D.全长 * 倍 : D.分天.reduce((v, t) => v + (t.里 ?? Math.abs(t.止 - t.起)), 0);
  const 公里字 = v => v >= 100 ? Math.round(v) : v.toFixed(1), 约 = v => v > 300 ? Math.round(v / 50) * 50 : Math.round(v / 10) * 10;

  /* 网站版：提示怎么存到手机，存好后告诉用户 */
  let 离线块 = null;
  if (window.网站版 && location.protocol.startsWith("http") && "serviceWorker" in navigator) {
    const 桌面 = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
    const 存好 = 造("p", { class: "存好", role: "status", hidden: true }, 桌面 ? "这条路线已经存好，断网也能打开。" : "这条路线在当前浏览器里已经存好，断网也能打开。");
    离线块 = 造("details", { class: "离线" }, 造("summary", null, "进山前先存到手机，没信号也能看"), 存好, 桌面 ? null : 造("ul", null,
      造("li", null, "苹果手机：用 Safari 打开，点“分享”，选“添加到主屏幕”。趁有网从桌面图标打开要走的路线，看到上面这行绿字才算存好。"),
      造("li", null, "安卓手机：用 Chrome 打开，点右上角菜单，选“添加到主屏幕”，再打开要走的路线。"),
      造("li", null, "在微信里：先点右上角“…”，选“在浏览器打开”，再按上面做。")));
    navigator.serviceWorker.register("../sw.js").then(() => navigator.serviceWorker.ready)
      .then(() => caches.open("kghike-routes")).then(async c => { for (const f of 站.文件) if (f === "./" || !(await c.match(f))) await c.add(f); }).then(() => { 存好.hidden = false; }).catch(() => {});
  }

  /* 线路从哪来、有多准：按地图数据自动写 */
  const 路名 = { path: "小路", footway: "小路", bridleway: "小路", steps: "小路", track: "土路", unclassified: "乡村公路", service: "乡村公路", residential: "村镇街道", tertiary: "公路", secondary: "公路", primary: "公路", trunk: "公路", 溪: "沿溪谷（图上没有小路）" };
  const 路况 = {}; for (const [k, v] of Object.entries(D.路类 || {})) { const n = 路名[k] || "其他"; 路况[n] = (路况[n] || 0) + v; }
  const 路况字 = Object.entries(路况).filter(([, v]) => v > .05).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v.toFixed(1)} 公里`).join("、");
  const 可信 = [
    ["路线走向", D.示意 ? "这是示意线：把公开资料里提到的村镇、垭口和湖泊连起来，不是官方轨迹。只能看大致走向，不能拿来导航。"
      : (路况字 ? `按公开资料里的起终点和途经点，沿开放街图（OpenStreetMap）的路连成：${路况字}。` : "来自开放街图（OpenStreetMap）里已经标好的整条步道。") + (D.补直 > 0 ? `图上断开的地方共约 ${D.补直 < 100 ? D.补直 : Math.round(D.补直 / 10) * 10} 米，用直线补上。` : "")],
    D.示意 ? ["里程和海拔", (D.无剖面 ? "因为是示意线，这里不画海拔剖面。" : "因为是示意线，地图下面的海拔剖面只表示大致高低。") + "页面里的里程和爬升来自资料，不是量出来的。"] : ["里程和海拔", "里程按地图线形量，海拔用公开高程数据算。手表记录常会多出一成左右，安排时间要留余量。"],
    ...(N.可信度 || []),
    ["没做到的", "没有实地走过。桥、营地、班车和价格每年都可能变，出发前请在当地再问一次。"]
  ];
  const 装 = N.装备 || {}, 装备 = 公.装备[装.类 || (一日 ? "一日" : "多日")];
  const 交通块 = [
    window.网站版 ? 造("p", null, 造("a", { href: "../prepare" + (location.protocol === "file:" ? "/index.html" : "/") }, "签证、边境许可、现金和电话卡怎么办，看行前准备")) : null,
    R && R.去 ? [造("h3", null, R.去.题), 造("p", null, R.去.说明), 表(["方式", "时间", "价格（单程）", "说明"], R.去.表.map(q => [q[0], q[1], q[2], [q[3], 源(q[4])]])), R.去.提醒 ? 造("p", { class: "先看" }, R.去.提醒, 源(R.去.源)) : null] : null,
    T.去 ? [造("h3", null, T.去.题 || "到徒步起点"), 段(T.去.文, T.去.源)] : null,
    T.回 ? [造("h3", null, T.回.题 || "从终点回来"), 段(T.回.文, T.回.源)] : null,
    T.地名 ? [造("h3", null, "给司机看"), 造("p", null, "点一下放大成整屏，直接把手机递给司机。"), 可亮(T.地名)] : null];

  const 头部 = 造("header", null, 造("h1", { class: /[^\s：–（）]{9,}/.test(N.名称 || D.名称) ? "可断" : null }, (N.名称 || D.名称).replace(/第 (\d+) 段/, "第\u00a0$1\u00a0段")), 造("p", { class: "外名" }, D.俄名 ? 造("span", { lang: "ru" }, D.俄名) : null, D.英名 ? 造("span", { lang: "en" }, D.英名) : null),
    造("p", { class: "短句" }, N.短句),
    造("p", { class: "总数" }, N.总数 || (D.示意 ? (实.公里 ? `约 ${数(实.公里)} 公里${实.升 ? `，累计爬升约 ${数(实.升)} 米` : ""}（资料数字）` : "里程以当地资料为准") : 0) || `${倍 === 2 ? "往返 " : ""}${总里 < 20 ? +总里.toFixed(1) : Math.round(总里)} 公里，${一日 ? (N.时长 || "当天走完") : N.按段 ? `分 ${D.分天.length} 段，要走 ${N.按段}` : `走 ${D.分天.length} 天`}，累计爬升约 ${数(约(倍 === 2 ? D.总升 + D.总降 : D.分天.reduce((v, t) => v + t.升, 0)))} 米`),
    N.警告 ? 造("div", { class: "警告", role: "note" }, 造("h3", null, N.警告.题), 段(N.警告.文, N.警告.源)) : null,
    条目(N.概况),
    N.先看 ? 造("div", { class: "先看" }, 造("h3", null, `先知道这${"零一两三四五"[N.先看.length]}件事`), 造("ul", null, N.先看.map(t => 造("li", null, t)))) : null,
    D.示意 ? null : 造("div", { class: "下载" }, window.网站版 && location.protocol.startsWith("http") ? 造("a", { class: "钮 主", href: window.网站版.轨迹, download: D.名称 + ".gpx" }, "下载轨迹文件") : 造("button", { class: "钮 主", type: "button", 点: 下轨迹 }, "下载轨迹文件"), 造("span", null, "GPX 格式，带沿线营地和水源，地点有中文和英文名，可导入两步路、六只脚或 Organic Maps 离线使用。")),
    离线块,
    (D.直 || []).length ? 造("div", { class: "先看" }, 造("h3", null, "有几段轨迹只画了直线"), 造("p", null, "地图上断开的红线，是开放街图里只画了大概走向的地方，真实小路会弯，也可能要绕开陡坡。走到这里看路迹和地形，不要照着轨迹直走。点一下看位置："),
      造("p", { class: "直段" }, D.直.map(([a, b]) => 造("button", { type: "button", 点: () => { 看天(-1); 图.选中(null); 图.看(a, b); if (!宽屏.matches) $("地图").scrollIntoView({ behavior: 顺 }); } }, `第 ${a.toFixed(1)}–${b.toFixed(1)} 公里`)))) : null);
  const 沿途 = 点 => 点.length ? 造("ul", { class: "途中" + (D.示意 ? " 无里" : "") }, 点.map(p => 造("li", { class: p.自 ? "自" : null }, 造("button", { type: "button", 点: () => 去地点(p) }, D.示意 ? null : 造("span", { class: "里" }, p.公里.toFixed(1) + " 公里"), 符(p.类), 造("span", null, p.名, 外(p.俄, p.英), p.自 ? null : 造("small", null, p.注)))))) : null;
  /* 开放街图里自动标出的营地、泉眼：平时收成一行，免得把行程拉得太长 */
  const 收起 = 点 => {
    if (点.length < 3) return 沿途(点);
    const 计 = {}; for (const p of 点) { const n = { 营地: /住宿|客栈|宾馆/.test(p.名) ? "住宿点" : "营地", 水源: "山泉", 休息: "观景或歇脚点" }[p.类] || p.类; 计[n] = (计[n] || 0) + 1; }
    return 造("details", { class: "还有" }, 造("summary", null, "地图上还标了 " + Object.entries(计).map(([n, k]) => `${k} 个${n}`).join("、")), 沿途(点));
  };
  const 段落 = [
    栏("行程", 一日 ? "怎么走" : N.按段 ? "分段走法" : "分日行程", N.行程.map((t, i) => {
      const s = D.分天[i], 低 = Math.min(s.起, s.止), 高 = Math.max(s.起, s.止), 倒 = s.起 > s.止, 末 = i === N.行程.length - 1;
      const 点 = 倒 && !t.列点 ? [] : D.地点.filter(p => p.公里 >= 低 - .05 && (p.公里 < 高 - .01 || 高 > D.全长 - .1 || (p.类 === "营地" && !p.自 && p.公里 - 高 < .2))).filter(p => !(i && !倒 && p.公里 - 低 < .2 && p.类 === "营地"));
      const 升 = 倍 === 2 ? s.升 + s.降 : s.升, 降 = 倍 === 2 ? s.升 + s.降 : s.降;
      const e = 造("article", { class: "天", "aria-label": 一日 ? "怎么走" : `第 ${i + 1} ${天字}` },
        造("div", { class: "天头" }, 一日 ? null : 造("span", null, `第 ${i + 1} ${天字}`), 造("h3", null, t.题)),
        D.示意 ? 造("ul", { class: "天数" }, 一日 && 实.公里 ? [造("li", null, 造("b", null, 数(实.公里)), " 公里"), 实.升 ? 造("li", null, "上升 ", 造("b", null, 数(实.升)), " 米") : null, 实.降 ? 造("li", null, "下降 ", 造("b", null, 数(实.降)), " 米") : null] : t.公里 ? 造("li", null, 造("b", null, 数(t.公里)), " 公里") : null, t.实用时 ? 造("li", null, t.用时) : null)
        : 造("ul", { class: "天数" }, 造("li", null, 倍 === 2 ? "往返 " : null, 造("b", null, 公里字(一日 ? D.全长 * 倍 : s.里 ?? 高 - 低)), " 公里"), 造("li", null, "上升 ", 造("b", null, 数(升)), " 米"), 造("li", null, "下降 ", 造("b", null, 数(降)), " 米"), t.用时 ? 造("li", null, t.用时) : null),
        t.文.map((x, j) => 造("p", null, x, j === t.文.length - 1 && !t.住 ? 源(t.源) : null)), t.住 ? 造("p", { class: "住" }, 一日 ? "" : 末 ? "到了之后：" : "过夜：", t.住, 源(t.源)) : null,
        造("button", { class: "钮 去图", type: "button", 点: () => { 飞天(i); $("地图").scrollIntoView({ behavior: 顺 }); } }, 一日 ? "看地图" : `在地图上看这一${天字}`),
        沿途(点.filter(p => !p.自)), 收起(点.filter(p => p.自)));
      天块.push(e); return e;
    }), (N.变体 || []).map(v => [造("h3", null, v.题), 造("p", null, v.文, 源(v.源)),
      v.段 ? 表(["", "路段", "里程"], v.段.map(([题, a, b], i) => [`第 ${i + 1} 天`, 题, Math.abs(公里处(b) - 公里处(a)).toFixed(1) + " 公里"])) : null])),

    栏("交通", "怎么去，怎么回", 交通块),

    栏("住宿", "住宿和用水", N.住宿 ? [N.住宿.说明 ? 造("p", null, N.住宿.说明, N.住宿.表 ? null : 源(N.住宿.源)) : null, N.住宿.表 ? 表(["地点", "住什么", "开放时间"], N.住宿.表) : null, N.住宿.价 ? 造("p", null, N.住宿.价) : null, N.住宿.提醒 ? 段(N.住宿.提醒, N.住宿.源) : null] : null,
      N.水 ? [造("h3", null, "喝水"), 造("p", null, N.水.文, 源(N.水.源))] : null),

    栏("花费", "花费和装备", N.花费 ? [表(["项目", "价格", "说明"], N.花费.表), N.花费.说明 ? 造("p", null, N.花费.说明, 源(N.花费.源)) : null] : null,
      造("h3", null, "必带装备"), 造("ul", { class: "清单" }, (装.必带 || 装备.必带).concat(装.另带 || []).map(x => 造("li", null, D.示意 ? x.replace("和本页的轨迹文件", "") : x))),
      (装.露营加 || 装备.露营加) && !装.不露营 ? [造("h3", null, "自己露营再加"), 造("ul", { class: "清单" }, (装.露营加 || 装备.露营加).map(x => 造("li", null, x)))] : null,
      R && R.租 ? 造("p", null, R.租.文, 源(R.租.源)) : null),

    栏("风险", "风险和撤退", 条目(N.风险), N.风险源 ? 造("p", null, "以上参考", 源(N.风险源)) : null, 造("h3", null, "走不下去怎么办"),
      条目([...(N.撤退 || []), ["紧急电话", 公.求助]].map(([a, b, c]) => [a, 电话(b), c])), 造("p", null, "以上参考", 源([...(N.撤退源 || []), ...公.求助源]))),

    栏("问路", "问路和求助", 造("p", null, "山里和小城多说吉尔吉斯语和俄语，会英语的人不多。点一句，放大给对方看。"), 可亮(公.常用话)),

    栏("来源", "这份资料有多可靠", 条目(可信), 造("h3", null, "来源"),
      造("ol", { class: "来源" }, 用过.map((k, i) => 造("li", { id: "来源" + (i + 1) }, 造("a", { href: 公.来源[k][1], target: "_blank", rel: "noopener" }, 公.来源[k][0]), 造("span", null, "，" + 公.来源[k][2])))),
      造("p", { class: "尾" }, `地图数据生成于 ${D.生成日期}。步道、营地、水源来自开放街图（OpenStreetMap），按开放数据库许可（ODbL）使用；高程来自公开地形瓦片（Terrain Tiles）。`))];

  const 附近栏 = 造("section", { class: "附近", hidden: true, "aria-labelledby": "附近" });
  function 写附近() {
    const L = window.全部路线, 本 = L.find(r => r.号 === 本号); if (!本) return;
    const 米 = window.总图数据.米每像素 / 1000, 近 = L.filter(r => r !== 本).map(r => [Math.hypot(r.点[0] - 本.点[0], r.点[1] - 本.点[1]) * 米, r]).sort((a, b) => a[0] - b[0]).slice(0, 5);
    附近栏.replaceChildren(造("h2", { id: "附近" }, "附近的路线"), ...近.map(([d, r]) => 造("a", { class: "路线", href: 址(r) }, 造("span", { class: "路名" }, r.名, 外(r.俄, r.英)), 造("span", { class: "路数" }, window.全国层.概项(r).map((t, i) => [i ? "，" : null, 造("span", null, t)])), 造("span", { class: "路注" }, 造("span", null, d < 1.5 ? "起点就在附近" : `直线约 ${d < 10 ? Math.round(d) : Math.round(d / 5) * 5} 公里`), r.月 ? 造("span", null, r.月) : null))));
    附近栏.hidden = false;
  }
  段落.splice(段落.length - 1, 0, 附近栏);

  $("正文").replaceChildren(
    造("nav", { class: "站头", "aria-label": "本页内容" }, window.网站版 ? 造("a", { class: "回", href: window.网站版.首页 }, "全部路线") : 造("b", null, "吉尔吉斯徒步"),
      [["行程", 一日 ? "走法" : "行程"], ["交通", "交通"], ["住宿", "住宿"], ["花费", "花费"], ["风险", "风险"], ["问路", "问路"], ["来源", "来源"]].map(([a, b]) => 造("a", { href: "#" + a }, b))),
    头部, ...段落);
  /* 手机上往下读的时候，右下角留一个回到地图的按钮 */
  const 回图 = 造("button", { class: "回图", type: "button", hidden: true, 点: () => $("地图").scrollIntoView({ behavior: 顺 }) }, "回到地图"); document.body.append(回图);
  if (window.IntersectionObserver) new IntersectionObserver(([e]) => { 回图.hidden = e.isIntersecting; }).observe(盒);
  (window.requestIdleCallback || (f => setTimeout(f, 1200)))(() => 接全国().catch(() => {}), { timeout: 4000 });

  /* 宽屏时，读到哪一天，地图就飞到哪一天；读完行程回到全程 */
  let 上次 = -2, 等;
  const 查 = () => {
    if (!宽屏.matches) return;
    const 中 = innerHeight * .42; let i = -1;
    天块.forEach((e, j) => { const r = e.getBoundingClientRect(); if (r.top < 中 && r.bottom > 中) i = j; });
    if (i === 上次) return;
    clearTimeout(等); 等 = setTimeout(() => { 上次 = i; if (i >= 0) 飞天(i); else if (现天 >= 0) { 看天(-1); 图.选中(null); 图.看全程(); } }, 140);
  };
  addEventListener("scroll", 查, { passive: true });
  window.图 = 图;
})();
