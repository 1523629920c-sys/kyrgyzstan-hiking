/* 把“地图数据”和“路线内容”拼成页面，并让地图、海拔剖面、行程三者联动。换路线不用改这个文件。 */
(function () {
  "use strict";
  const D = window.地图数据, N = window.路线内容, 公 = window.公共内容, R = 公.地区[N.地区], 图形 = window.徒步地图.图形;
  const $ = id => document.getElementById(id);
  /* 某一块的数据有问题时只丢那一块，别的照常显示；错误记在控制台，逐页检查会报出来 */
  const 稳 = (名, 做, 代) => { try { return 做(); } catch (e) { console.error(名, e); return typeof 代 === "function" ? 代() : 代; } };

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
  const 险 = p => p.河级 === "大" || p.河级 === "疑";          /* 大河，或大小没查到的水：不让涉水 */
  const 到哪 = p => { const m = /从这里到第 ([\d.]+) 公里/.exec(p.注 || ""); return m ? `。到第 ${m[1]} 公里都要留意` : ""; };          /* 连着相交的几处并成一个标记时，写明延伸到哪里 */
  function 符(类, 加 = "") { const s = 造("span", { class: "符 类" + 类 + 加, "aria-hidden": "true" }); const v = S("svg", { viewBox: "0 0 24 24" }, s); v.innerHTML = 图形[类]; return s; }
  const 用过 = [];
  const 源 = a => { const 有 = (a || []).filter(k => 公.来源[k] || console.error("来源库里没有：" + k)); return 有.length ? 造("span", { class: "注" }, 有.map(k => 造("a", { "data-源": k }))) : null; };
  /* 整页放好以后，按从上到下的顺序给来源编号 */
  const 编来源 = 根 => 根.querySelectorAll("a[data-源]").forEach(a => { const k = a.dataset.源, n = 用过.indexOf(k) + 1 || 用过.push(k); a.href = "#来源" + n; a.textContent = `[${n}]`; a.setAttribute("aria-label", "来源 " + n); });
  const 外 = (俄, 英) => 俄 || 英 ? 造("span", { class: "外" }, 俄 ? 造("span", { lang: "ru" }, 俄) : null, 俄 && 英 ? " / " : null, 英 ? 造("span", { lang: "en" }, 英) : null) : null;
  const 数 = n => n.toLocaleString("en-US");
  const 段 = (文, 源号) => 文.map((t, i) => 造("p", null, t, i === 文.length - 1 ? 源(源号) : null));
  const 表 = (头, 行, 类 = 头.length > 3 ? "四栏" : null) => 造("div", { class: "表框" }, 造("table", { class: 类 },
    造("thead", null, 造("tr", null, 头.map(h => 造("th", { scope: "col" }, h)))),
    造("tbody", null, 行.map(r => 造("tr", null, r.map((c, i) => 造(i ? "td" : "th", i ? { class: /^约? ?[\d.,–]+ ?(公里|小时|分钟|米|索姆|美元)$/.test(c) ? "整" : null } : { scope: "row" }, c)))))));
  const 栏 = (号, 题, ...子) => 造("section", { "aria-labelledby": 号 }, 造("h2", { id: 号 }, 题), ...子);
  const 条目 = 行 => 造("dl", null, 行.map(([a, b, c]) => 造("div", null, 造("dt", null, a), 造("dd", null, b, 源(c)))));
  const 宽屏 = matchMedia("(min-width:960px)");
  const 顺 = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  /* 阅读模式：上次选了“只看攻略”，一开始就不显示地图。切换的按钮和做法在 排版.js */
  const 只看 = (() => { try { return localStorage.getItem("阅读模式") === "只看"; } catch { return false; } })();
  document.documentElement.classList.toggle("只看", 只看);
  /* 要在地图上看东西：只看攻略时先换回地图加攻略。手机新排版里地图一直在屏幕上，不用滚回去；电脑上也一直在旁边 */
  const 露图 = () => { const 版 = window.排版; if (版 && 版.只看) 版.切读(false, true); if (宽屏.matches) return; 版 && 版.开着 ? 版.露图() : $("地图").scrollIntoView({ behavior: 顺 }); };
  const 公里处 = v => typeof v === "string" ? D.地点.find(p => p.名 === v).公里 : v === null ? D.全长 : v;

  /* ---------- 从奥什来回：把公共干线和这条路线自己的步骤拼起来。没有数据的路线，奥 是空的 ---------- */
  const 等级 = window.安全等级, 要导 = !!等级 && /[丙丁]/.test(等级.级);      /* 由 工具/安全等级.py 生成 */
  const 警示 = window.安全警示 || [];          /* 由 工具/安全警示.py 生成 */
  const 共 = window.奥什干线 || { 干: {}, 牌: {} }, 奥 = window.奥什线路 || null;
  const 解折 = 文 => { const 出 = []; let i = 0, a = 0, o = 0; const 取 = () => { let 移 = 0, v = 0, b; do { b = 文.charCodeAt(i++) - 63; v |= (b & 31) << 移; 移 += 5; } while (b >= 32); return v & 1 ? ~(v >> 1) : v >> 1; }; while (i < 文.length) { a += 取(); o += 取(); 出.push([a / 1e5, o / 1e5]); } return 出; };
  const 弧 = ([a, b], [c, d]) => Array.from({ length: 33 }, (_, i) => { const t = i / 32, 鼓 = 4 * t * (1 - t) * .12, k = Math.cos((a + c) / 2 * Math.PI / 180); return [a + (c - a) * t + (d - b) * k * 鼓, b + (d - b) * t - (c - a) / k * 鼓]; });
  function 展步(q, 向) {
    const g = q.干 ? 共.干[q.干] : q, 反 = !!q.反, s = { ...g, 向, 反, 干: q.干, 注: q.注, 式: g.式 || [[q.车, q.时, q.价, q.文, q.源]] };
    if (反) Object.assign(s, { 从: g.到, 到: g.从, 从点: g.到点, 到点: g.从点, 离起: g.离终, 离终: g.离起, 经: (g.经 || []).slice().reverse() });
    const 点 = g.飞 ? 弧(g.从点, g.到点) : 解折(g.线); s.段 = { 点: 反 ? 点.reverse() : 点, 向, 虚: g.飞 || g.步 }; return s;
  }
  const [车去, 车回] = 稳("奥什来回", () => 奥 ? [奥.去.map(q => 展步(q, "去")), 奥.回.map(q => 展步(q, "回"))] : [[], []], [[], []]), 车程 = 车去.concat(车回);

  /* ---------- 地图 ---------- */
  const 引入 = u => new Promise((好, 坏) => { const e = document.createElement("script"); e.src = u; e.onload = 好; e.onerror = () => { e.remove(); 坏(new Error(u)); }; document.head.append(e); });
  const 盒 = $("图盒");
  const 地卡 = 造("div", { class: "地卡", hidden: true, role: "status" });
  const 图 = 稳("地图", () => new window.徒步地图(盒, D, window.路线目录 + D.底图, {
    图形址: window.网站版 && window.网站版.图形, 取图形: window.网站版 && window.网站版.图形 ? () => 引入(window.网站版.图形).then(() => { if (!window.地图图形) throw new Error("geo.js 不完整"); return window.地图图形; }) : null,
    歇: true, 当底好: () => 等闲(() => 接全国().catch(() => {})),
    当移动: k => 剖.指(k, false),
    /* 点在推算的路段上：说明这里没有路 */
    当点推: k => {
      const 在 = ([a, b]) => k >= a && k <= b, 直 = (D.直段 || []).find(在), 推 = D.推.find(在), 字 = q => `第 ${(+q[0]).toFixed(1)}–${(+q[1]).toFixed(1)} 公里`;
      地卡.hidden = false; 地卡.replaceChildren(造("strong", null, 直 ? "这里没有路，只表示大致方向" : "图上没有小路，走向是推算的"), 造("span", { class: "数" }, 字(直 || 推)),
        造("p", null, 直 ? `${直[2]}。线接近笔直，不是真有这样一条路，不要照着线走，到了现场看地形和路迹。` : "按山谷和坡度算出来的，没有实地走过。到了现场看路迹和地形，不要照着线直走。"),
        造("button", { type: "button", "aria-label": "关闭", 点: () => 图.选中(null) }, "×"));
    },
    当选中: p => {
      地卡.hidden = !p; 地卡.replaceChildren();
      if (!p) return;
      地卡.append(造("strong", null, p.名), ...[外(p.俄, p.英)].filter(Boolean), 造("span", { class: "数" }, `第 ${p.公里} 公里，海拔 ${数(p.海拔)} 米` + (p.偏 > 120 ? `，离主路约 ${Math.round(p.偏 / 10) * 10} 米` : "")), 造("p", null, p.注),
        造("button", { type: "button", "aria-label": "关闭", 点: () => 图.选中(null) }, "×"));
      剖.指(p.公里, true);
    }
  }), () => { 盒.replaceChildren(造("div", { class: "图败" }, 造("p", null, "地图没能显示，下面的行程和交通照常能看。"))); return new Proxy({}, { get: (_, k) => k === "关层" ? new Set() : k === "国" || k === "开" ? null : () => {} }); });
  if (车程.length) 图.设行车(车程.map(s => s.段), [{ 名: "奥什", 点: [40.5173, 72.805] }, ...车程.flatMap(s => [{ 名: s.从, 点: s.从点 }, { 名: s.到, 点: s.到点 }]).filter((p, i, 全) => p.点 !== 车去[车去.length - 1].到点 && 全.findIndex(q => q.名 === p.名) === i)]);
  盒.append(地卡); 图.装钮(() => { 看天(-1); 图.选中(null); 图.看全程(); }, async () => { 图.选中(null); if (!图.国) 图.说("正在打开全国地图…", 0); try { await 接全国(); 图.说(""); 图.看全国(); } catch { 图.说("全国地图没下载成功，检查网络后再点一次。"); } }, 奥 ? () => 看车(null) : null);
  /* 在地图上看奥什来回的车路：s 是一步，null 是全程 */
  async function 看车(s) {
    露图(); 图.选中(null); if (现天 >= 0) 看天(-1);
    if (图.关层.has("行车")) [...盒.querySelectorAll(".层框 button")].find(b => b.querySelector(".样行车")).click();      /* 图层里关掉了，先打开 */
    if (!图.国) { 图.说("正在打开全国地图…", 0); try { await 接全国(); 图.说(""); } catch { 图.说("全国地图没下载成功，检查网络后再点一次。"); return; } }
    图.看车(s ? [s.段] : null); 地卡.hidden = false;
    const 例 = (类, 字) => 造("span", { class: "车例" }, 造("i", { class: 类 }), 字);
    地卡.replaceChildren(造("strong", null, s ? `${s.从} → ${s.到}` : "奥什到步道，来回的车路"),
      ...(s ? [造("span", { class: "数" }, [s.式[0][0], 里字(s), s.式[0][1]].filter(Boolean).join("，"))] : [例("去", "从奥什去"), 例("回", "回奥什"), 例("叠", "去和回走同一条路"), 车程.some(q => q.段.虚) ? 例("虚", "飞机或步行") : ""]),
      造("button", { type: "button", "aria-label": "关闭", 点: () => 图.选中(null) }, "×"));
  }

  /* 全国底图和其他路线：页面先显示完，再悄悄下载；点“全国”时马上下载 */
  const 本号 = D.编号, 站 = window.网站版, 址 = r => "../" + r.号 + (location.protocol === "file:" ? "/index.html" : "/");
  let 全国事 = null, 动过手 = false; for (const t of ["wheel", "touchstart", "mousedown", "keydown"]) addEventListener(t, () => { 动过手 = true; }, { once: true, passive: true });
  const 等闲 = window.requestIdleCallback ? f => requestIdleCallback(f, { timeout: 4000 }) : f => setTimeout(f, 1200);
  /* “附近的路线”也要用这份数据，所以只看攻略时照样下载，但不往地图上装，等地图醒了再装 */
  const 接全国 = () => (全国事 ||= Promise.all(站.全国.map(引入)).then(() => {
    稳("附近的路线", 写附近);
    if (!动过手 && 宽屏.matches && location.hash.length > 1) { let e = null; try { e = $(decodeURIComponent(location.hash.slice(1))); } catch { } if (e) e.scrollIntoView({ behavior: "instant" }); }      /* 上面插进了附近的路线，把链接要看的那一段顶到了屏幕外，重新对准 */
  }).catch(e => { 全国事 = null; throw e; })).then(() => {
    if (!图.国 && !图.歇着) 图.接国(new window.全国层(图, window.总图数据, window.全部路线, { 根: "../assets/kg/", 址, 本号, 当选: 员 => { if (图.开 !== null) 图.选中(null); if (员 && 员.length === 1) 图.国.亮 = 员[0]; window.全国层.填卡(地卡, 员, 址, () => 图.选中(null)); } }));
  });
  const 去地点 = p => { if (现天 >= 0 && !图.当天.has(D.地点.indexOf(p))) 看天(-1); 露图(); 图.选中(D.地点.indexOf(p), true); };

  /* ---------- 海拔剖面 ---------- */
  const 剖 = 稳("海拔剖面", () => {
    const 框 = $("剖面"); const 读 = 造("div", { class: "剖读", hidden: true }), 高 = D.剖面.海拔, 步 = D.剖面.步长;
    const 在 = k => { const i = Math.min(k / 步, 高.length - 1), a = Math.floor(i), b = Math.min(a + 1, 高.length - 1); return 高[a] + (高[b] - 高[a]) * (i - a); };
    const 底 = Math.floor((Math.min(...高) - 60) / 200) * 200, 顶 = Math.ceil((Math.max(...高) + 60) / 200) * 200;
    let v, X, Y, 针, 点, 亮, W = 0, H = 0, 天 = -1;
    function 建() {
      const w = 框.clientWidth, h = 框.clientHeight; if (!w || (w === W && h === H)) return; W = w; H = h;
      const L = 52, R = 18, T = 宽屏.matches ? 30 : 42, B = 24, 窄 = w < 600;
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
        if (X(t.止) - X(t.起) < (宽屏.matches || i < 9 ? 12 : 20)) 字.setAttribute("visibility", "hidden"); 字.textContent = X(t.止) - X(t.起) < 54 ? i + 1 : `第 ${i + 1} 天`;
        字.addEventListener("click", () => { 看天(i); 图.看(t.起, t.止); document.dispatchEvent(new CustomEvent("选天", { detail: i })); });
      });
      S("path", { d: 线(0, D.全长), fill: "none", stroke: "#0b6f86", "stroke-width": 2, "stroke-linejoin": "round" }, v);
      const 占 = [];
      for (const p of D.地点.filter(p => p.剖).sort((a, b) => b.海拔 - a.海拔)) {
        const x = X(p.公里), y = Y(在(p.公里)), 左 = p.类 !== "垭口" && p.公里 < D.全长 * .49, 长 = p.名.length * (宽屏.matches ? 12 : 15) + 8;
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
  }, { 建() {}, 指() {}, 亮天() {}, 框: $("剖面") });
  稳("海拔剖面", () => { new ResizeObserver(剖.建).observe(剖.框); });      /* 观察一开始就会来一次，这里不先建，免得还没排好版就量一遍，再建第二遍 */

  /* ---------- 看某一天 ---------- */
  let 现天 = -1; const 天块 = [];
  function 看天(i) { 现天 = i; 图.设天(i); 剖.亮天(i); 天块.forEach((e, j) => e.classList.toggle("在看", j === i)); }
  const 飞天 = i => { 看天(i); 图.选中(null); 图.看(D.分天[i].起, D.分天[i].止); };

  /* ---------- 每天的数字 ---------- */
  const 推段 = D.推 || [], 段字 = ([a, b]) => `第 ${(+a).toFixed(1)}–${(+b).toFixed(1)} 公里`;
  const 到图 = () => { 露图(); };
  const 看段 = (a, b) => { 看天(-1); 图.选中(null); 图.看(a, b); 到图(); };
  const 路面名 = { 小: "小路", 土: "土路", 乡: "乡村公路", 公: "公路", 推: "图上没有小路，按地形推算" };
  const 半时 = h => h < .91 ? `${Math.max(10, Math.round(h * 6) * 10)} 分钟` : `${Math.round(h * 2) / 2} 小时`, 分字 = m => m < 60 ? `${m} 分钟` : `${Math.floor(m / 60)} 小时${m % 60 ? ` ${m % 60} 分` : ""}`;
  /* 中文和外文之间空一格 */
  const 接 = (...子) => 子.filter(Boolean).reduce((a, b) => a + (/[\u0400-\u04ffA-Za-z0-9]$/.test(a) && /^[\u4e00-\u9fff]/.test(b) || /[\u4e00-\u9fff]$/.test(a) && /^[\u0400-\u04ffA-Za-z0-9]/.test(b) ? " " : "") + b, "");
  const 水边 = (名, 近) => 近 && 名 ? 接(名, 近 === "湖" ? (/湖$/.test(名) ? "边" : "湖边") : (/河$/.test(名) ? "边" : "河边")) : "";
  /* 过夜的地方：短名（写进标题）和一句说明 */
  function 夜(t) {
    const s = t.宿 || {}, 名 = s.名 || s.俄 || "", 边 = 水边(名, s.近);
    if (s.类 === "名" || s.类 === "村") return { 短: 名, 句: s.类 === "村" ? 接(名, /村$/.test(名) ? "。能不能借宿，到了要问。" : "村。能不能借宿，到了要问。") : 接(名, "。") };
    if (s.类 === "营") return { 短: 边 || 名, 句: 接("图上标注的", s.标 || "露营地", 边 ? "，在" : "", 边, "。") };
    if (s.类 === "平") return { 短: 边 || 名, 句: 接("按地形推算的一块平地", 边 ? "，在" : "", 边, "。没有实地看过，到了先看地面平不平、会不会涨水或落石。") };
    return { 短: 边 || 名, 句: 接("附近没有找到标注的营地，也没有推算出合适的平地", 边 ? "，位置在" : "", 边, "。要自己提前或多走一段找地方。", s.水 ? `离最近的常年水直线约 ${Math.round(s.水 / 10) * 10} 米。` : "图上附近没有常年水，要提前背够过夜的水。") };
  }
  /* 手写的一天没写住处时，用当天终点附近标着的营地或平地 */
  function 夜处(i) {
    const s = D.分天[i]; if (s.宿) return 夜(s).句;
    const 近 = D.地点.filter(p => (p.类 === "营地" || p.类 === "扎营") && Math.abs(p.公里 - s.止) < 1.5).sort((a, b) => (a.类 === "扎营") - (b.类 === "扎营") || Math.abs(a.公里 - s.止) - Math.abs(b.公里 - s.止))[0];
    return 近 ? `当天终点附近有${近.类 === "扎营" ? "一块按地形推算的平地" : 接("", 近.名)}，在第 ${近.公里.toFixed(1)} 公里。` : `当天走到第 ${s.止.toFixed(1)} 公里，附近图上没有标营地。`;
  }
  function 自题(i) {
    const t = D.分天[i], 末 = i === D.分天.length - 1, 起 = i ? 夜(D.分天[i - 1]).短 : 水边(t.始, t.始近) || t.始 || "", 夜止 = 夜(t).短, 止 = 末 && (!t.宿 || t.宿.类 === "无") ? "" : 夜止, a = t.起.toFixed(1), b = t.止.toFixed(1);
    if (!起 && !止) return `第 ${a} 公里到第 ${b} 公里`;
    if (起 === 止) return 接(`第 ${a} 到 ${b} 公里，`, 起);
    return 接(起 || `第 ${a} 公里`, "到", 止 || (末 ? "终点" : `第 ${b} 公里`));
  }
  /* 一天的数字：往返且只有一天的，D.分天 是单程，这里换成来回 */
  function 日数(i) {
    const s = D.分天[i], 双 = 倍 === 2, 升 = 双 ? s.升 + s.降 : s.升, 降 = 双 ? s.升 + s.降 : s.降, 里 = 双 ? s.里 * 2 : s.里, t = N.行程[i] || {};
    return { 里, 升, 降, 双, 时: t.用时 ? String(t.用时).replace(/（.*?）/g, "") : "约 " + 半时(双 ? 里 / 4 + 升 / 450 : s.时), 估: !t.用时 || /估|推算/.test(t.用时) };
  }
  function 数格(i) {
    const s = D.分天[i], d = 日数(i), 格 = (名, 值, 位, 类) => 造("div", { class: 类 }, 造("dt", null, 名), 造("dd", null, 造("b", null, 值), 位 ? " " + 位 : null));
    return 造("dl", { class: "数格" }, 格(d.双 ? "来回距离" : "距离", 公里字(d.里), "公里"), 格("上升", 数(d.升), "米"), 格("下降", 数(d.降), "米"),
      格("最高点", 数(s.高), "米"), 格(d.双 ? "起点海拔" : "起点海拔", 数(s.起高), "米"), 格(d.双 ? "折返点海拔" : "终点海拔", 数(s.止高), "米"), 格("用时", d.时, d.估 ? "（推算，不含休息）" : "", "宽"));
  }
  function 日况(i, 过夜) {
    const s = D.分天[i], 双 = 倍 === 2, 路项 = Object.entries(s.路 || {}).filter(([, v]) => v >= .05).map(([k, v]) => [k, +(双 ? v * 2 : v).toFixed(1)]), 干 = s.干;
    // 四舍五入差的一点补到最长的那项，加起来就等于当天距离；差得多的是当天去了再回，同一段只算了一次，要写明
    const 差 = +(+(双 ? s.里 * 2 : s.里).toFixed(1) - 路项.reduce((a, [, v]) => a + v, 0)).toFixed(1), 重 = 差 > .5; if (路项.length && !重) 路项.reduce((a, b) => b[1] > a[1] ? b : a)[1] += 差;
    const 路 = 路项.map(([k, v]) => `${路面名[k] || k} ${v.toFixed(1)} 公里`).join("；") + (重 ? "。去了再原路回来的路段只算了一次" : "");
    let 干字 = "没有超过 500 米的无水路段";
    if (干) { const 到头 = 双 && 干[1] >= D.全长 - .15, 长 = (干[1] - 干[0]) * (到头 ? 2 : 1); 干字 = [`最长 ${长.toFixed(1)} 公里没有水：`, 造("button", { type: "button", class: "链", 点: () => 看段(干[0], 干[1]) }, s.起 > s.止 ? `第 ${干[1].toFixed(1)} 到 ${干[0].toFixed(1)} 公里` : `第 ${干[0].toFixed(1)} 到 ${干[1].toFixed(1)} 公里`), 到头 ? "，走到头再折回来都没有" : ""]; }
    const 河 = [s.河 ? `${s.河} 处没有桥，或图上没标桥` : "", s.桥 ? `${s.桥} 处有桥` : ""].filter(Boolean).join("；") || (s.小 ? "" : "图上没有要过的河"), 小字 = s.小 ? `${河 ? "。另有" : ""}约 ${s.小} 处小溪，图上没有标桥，地图上没有单独标，水大、水急就不要过` : "", 几处 = 级 => D.地点.filter(p => p.河级 === 级 && p.公里 >= Math.min(s.起, s.止) && p.公里 <= Math.max(s.起, s.止)).length, 大河 = 几处("大"), 疑河 = 几处("疑");
    return 造("dl", { class: "日况" }, [["路面", 路 || "图上没有写"], ["取水", [s.水 ? `${s.水} 处。` : "图上没有找到取水点。", 干字]], ["过河", 河 + (双 && (s.河 || s.桥) ? "。来回各过一次" : "") + (大河 || 疑河 ? "。其中 " + [大河 && `${大河} 处是大河`, 疑河 && `${疑河} 处水有多大没查到，按大河对待`].filter(Boolean).join("，") + "：不要涉水，先找最近的桥；找不到桥就不要过，请当地人带，或改走别处" : "") + 小字], 过夜 ? ["过夜", 过夜] : null].filter(Boolean).map(([a, b]) => 造("div", null, 造("dt", null, a), 造("dd", null, b))));
  }
  const 站名 = n => { const m = /^过(桥|河)(：(.+))?$/.exec(n || ""); return !m ? n : m[1] === "桥" ? (m[3] ? 接(m[3], "上的桥") : "一座桥") : m[3] ? 接(m[3], "过河处") : "过河处"; };
  /* 逐段路书 */
  function 路书(i, 展开) {
    const s = D.分天[i], 行 = s.程 || []; if (!行.length) return null; let 前 = s.起;
    return 造("details", { class: "路书", open: 展开 }, 造("summary", null, `逐段怎么走（${行.length} 小段）`), 倍 === 2 ? 造("p", { class: "提示" }, "下面是去程，回程反过来走，上升和下降对调。") : null,
      造("ol", null, 行.map(([名, 到, 里, 升, 降, 分, 面, 水], j) => { const 从 = 前; 前 = 到; const 名字 = 站名(名) || (i === D.分天.length - 1 ? (倍 === 2 ? "折返点" : "终点") : "当天终点");
        return 造("li", null, 造("button", { type: "button", 点: () => { 看天(i); 图.选中(null); 图.看(从, 到); 到图(); } }, 造("span", { class: "到" }, 造("b", null, "到" + (/^[\u4e00-\u9fff]/.test(名字) ? "" : " ") + 名字), 造("span", null, `第 ${到.toFixed(1)} 公里`)),
          造("span", { class: "细" }, [`${里.toFixed(1)} 公里`, `上升 ${升} 米`, `下降 ${降} 米`, `约 ${分字(分)}`, 路面名[面] || 面].map(x => 造("span", null, x)), 造("span", { class: 水 ? "有水" : "没水" }, 水 ? "有水" : "没有水")))); })));
  }

  /* ---------- 轨迹文件 ---------- */
  async function 下轨迹() {
    const 净 = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    const 高 = k => { const a = D.剖面.海拔; return a[Math.min(a.length - 1, Math.round(k / D.剖面.步长))]; };
    const x = ['<?xml version="1.0" encoding="UTF-8"?>', '<gpx version="1.1" creator="吉尔吉斯徒步" xmlns="http://www.topografix.com/GPX/1/1">',
      `<metadata><name>${净(D.名称 + (D.英名 ? " / " + D.英名 : ""))}</name><desc>轨迹来自 OpenStreetMap，未经实地走过，出发前请再核对。${推段.length ? "这些地方图上没有小路，是按地形推算的：" + 推段.map(段字).join("，") + "。" : ""}取水点、过河处和扎营平地也是由地图推算的。</desc><copyright author="OpenStreetMap contributors"><license>https://opendatacommons.org/licenses/odbl/1-0/</license></copyright></metadata>`];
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
  const T = N.交通 || {}, 一日 = D.分天.length === 1, 倍 = D.往返 && 一日 ? 2 : 1;
  const 总里 = 一日 ? D.全长 * 倍 : D.分天.reduce((v, t) => v + (t.里 ?? Math.abs(t.止 - t.起)), 0);
  const 公里字 = v => v >= 100 ? Math.round(v) : v.toFixed(1), 约 = v => v > 300 ? Math.round(v / 50) * 50 : Math.round(v / 10) * 10;

  /* 网站版：提示怎么存到手机，存好后告诉用户 */
  let 离线块 = null; const 微信 = /MicroMessenger/i.test(navigator.userAgent), 步骤 = [
    "苹果手机：用 Safari 打开，点“分享”，选“添加到主屏幕”。趁有网从桌面图标打开要走的路线，看到上面这行绿字才算存好。",
    "安卓手机：用 Chrome 打开，点右上角菜单，选“添加到主屏幕”，再打开要走的路线。",
    "在微信里：先点右上角“…”，选“在浏览器打开”，再按上面做。"];
  if (window.网站版 && location.protocol.startsWith("http") && !("serviceWorker" in navigator)) 离线块 = 造("details", { class: "离线", open: true }, 造("summary", null, "进山前先存到手机，没信号也能看"), 造("p", null, 微信 ? "微信里存不了，要换到浏览器。先点右上角“…”，选“在浏览器打开”，然后：" : "这个浏览器存不了，换一个再打开这一页："),
    造("ul", null, 步骤.slice(0, 2).map(t => 造("li", null, t.replace("看到上面这行绿字", "看到“已经存好”的绿字")))));
  else if (window.网站版 && location.protocol.startsWith("http")) {
    const 桌面 = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
    const 存好 = 造("p", { class: "存好", role: "status", hidden: true }, 桌面 ? "这条路线已经存好，断网也能打开。" : "这条路线在当前浏览器里已经存好，断网也能打开。");
    离线块 = 造("details", { class: "离线" }, 造("summary", null, "进山前先存到手机，没信号也能看"), 存好, 桌面 ? null : 造("ul", null, 步骤.map(t => 造("li", null, t))));
    navigator.serviceWorker.register("../sw.js").then(() => navigator.serviceWorker.ready)
      .then(() => caches.open("kghike-routes")).then(async c => { for (const f of 站.文件) if (f === "./" || !(await c.match(f))) await c.add(f); }).then(() => { 存好.hidden = false; }).catch(() => {});
  }

  /* 线路从哪来、有多准：按地图数据自动写 */
  const 路名 = { path: "小路", footway: "小路", bridleway: "小路", steps: "小路", track: "土路", unclassified: "乡村公路", service: "乡村公路", residential: "村镇街道", tertiary: "公路", secondary: "公路", primary: "公路", trunk: "公路", 溪: "图上没有小路、按地形推算", 推: "图上没有小路、按地形推算" };
  const 路况 = {}; for (const [k, v] of Object.entries(D.路类 || {})) { const n = 路名[k] || "其他"; 路况[n] = (路况[n] || 0) + v; }
  const 路况字 = Object.entries(路况).filter(([, v]) => v > .05).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v.toFixed(1)} 公里`).join("、");
  const 可信 = [
 ["路线走向", (路况字 ? `按公开资料里的起终点和途经点，沿开放街图（OpenStreetMap）的路连成：${路况字}。` : "来自开放街图（OpenStreetMap）里已经标好的整条步道。") + (推段.length ? "推算的地方在地图上是断开的红线，真实走法可能不同。" : "")],
    ["里程和海拔", "里程按地图线形量，海拔用公开高程数据算。手表记录常会多出一成左右，安排时间要留余量。"],
    ["推算的用时", "按每小时走 4 公里、每上升 450 米加 1 小时算，不含休息、过河和等天气。"],
    ["取水、过河和平地", "取水点和过河处按开放街图里的河、溪、泉眼算出，可扎营的平地按坡度和离水远近算出，都没有实地看过。小溪到夏末可能干。大河和小溪按图上的标注、上游长度和源头分，拿不准的都按大河提醒；河宽和水深没查到。"],
    ...(N.可信度 || []),
    ["没做到的", "没有实地走过。桥、营地、班车和价格每年都可能变，出发前请在当地再问一次。"]
  ];
  const 装 = N.装备 || {}, 装备 = 公.装备[装.类 || (一日 ? "一日" : "多日")];
  /* ---------- 奥什往返 ---------- */
  function 时字(h) { const m = Math.max(5, Math.round(h * 60 / 5) * 5); return m < 60 ? `${m} 分钟` : `${Math.floor(m / 60)} 小时${m % 60 ? ` ${m % 60} 分` : ""}`; }
  const 米字 = m => m < 1000 ? `${m} 米` : `${(m / 1000).toFixed(1)} 公里`;
  function 里字(s) { return `${s.飞 || s.直 ? "直线" : ""}约 ${s.里} 公里`; }
  const 外名 = 名 => (共.牌[名] || [])[0];
  let 说过马纳斯 = false;
  function 步卡(s, i) {
    const 多 = s.式.length > 1, [车, 时, 价, 文, 源们] = s.式[0], 俄 = [s.从, s.到].map(外名);
    const 马 = !说过马纳斯 && [s.从, s.到].some(n => n.startsWith("马纳斯")); if (马) 说过马纳斯 = true;
    const 路面 = s.飞 || s.步 ? "" : [s.土 < 1 ? "全程铺装路" : s.铺 < 1 ? "全程土路或砂石路" : `铺装路 ${Math.round(s.铺)} 公里，土路或砂石路 ${s.土 < 10 ? s.土 : Math.round(s.土)} 公里`, `不停车约 ${时字(s.估)}`, (s.经 || []).length ? "经过" + s.经.join("、") : ""].filter(Boolean).join("；");
    return 造("li", { class: s.飞 ? "飞" : s.步 ? "步" : null },
      造("div", { class: "步头" }, 造("span", { class: "序", "aria-hidden": "true" }, i + 1), 造("h4", null, 造("span", null, s.从 + " →"), " ", 造("span", null, s.到), 俄[0] && 俄[1] ? 造("small", { lang: "ru" }, 俄.join(" → ")) : null)),
      造("p", { class: "步数" }, [多 ? null : 造("b", null, 车), 造("span", null, 里字(s)), 多 || !时 ? null : 造("span", null, 时), 多 || !价 ? null : 造("span", null, 价)]),
      多 ? 造("ul", { class: "式们" }, s.式.map((q, j) => 造("li", null, 造("div", { class: "步数" }, 造("b", null, q[0], j ? null : 造("em", { class: "荐" }, "推荐")), q[1] ? 造("span", null, q[1]) : null, 造("span", null, q[2], s.反 ? 源(q[4]) : null)), s.反 ? null : 造("p", null, q[3], 源(q[4]))))) : s.反 ? null : 文 ? 造("p", null, 文, 源(源们)) : null,
      s.反 ? 造("p", null, s.返 || "回程的发车时间没有查到，请住处提前一天帮忙问好。", 多 ? null : 源(源们)) : null,
      s.注 ? 造("p", { class: "住" }, s.注) : null,
      s.离起 ? 造("p", null, `先走约 ${米字(s.离起)}到车路。`) : null, s.离终 ? 造("p", null, `车路只到附近，最后约 ${米字(s.离终)}要步行。`) : null,
      马 ? 造("p", { class: "提示" }, "马纳斯（Манас）就是原来的贾拉拉巴德（Жалал-Абад），2025 年 9 月改名。别和比什凯克的玛纳斯机场弄混。") : null,
      路面 ? 造("p", { class: "提示" }, 路面 + "。") : null,
      造("button", { class: "钮", type: "button", 点: () => 看车(s) }, "在地图上看这一段"));
  }
  const 新字 = (名, q) => q && q.最新 === 0 ? `没有查到写明年份的${名}资料，${q.核对.replace("-0", "-").replace("-", " 年 ")} 月核对过。出发前一定先问当地人。` : q && q.最新 ? `${名}资料最新到 ${q.最新} 年，${q.核对.replace("-0", "-").replace("-", " 年 ")} 月核对过。${q.最新 < 2022 ? "资料偏旧，路况可能变了，出发前先问当地人。" : ""}` : "";      /* 资料时效 */
  const 车列 = 步 => 造("ol", { class: "车程" }, 步.map(步卡));
  function 奥什块() {
    if (!奥) return null;
    const 路季 = [...new Set(车程.map(s => s.季).filter(Boolean))].filter(t => !(奥.季 || "").includes(t)), 总字 = t => [t.里 ? `坐车约 ${Math.round(t.里)} 公里` + (t.土 >= 1 ? `，其中土路或砂石路约 ${Math.round(t.土)} 公里` : "") + `。不停车约 ${时字(t.估)}，等车和换车另算` : "", t.飞 ? `飞机约 ${t.飞} 公里（直线）` : "", t.步 ? `步行约 ${t.步} 公里` : ""].filter(Boolean).join("；") + "。";
    return [
      奥.季 || 路季.length ? 造("div", { class: "警告 季" }, 造("h3", null, "先看季节"), 奥.季 ? 造("p", null, 奥.季) : null, 奥.季 ? 路季.map(t => 造("details", null, 造("summary", null, "新路哪天开、哪天关"), 造("p", null, t))) : 路季.map(t => 造("p", null, t))) : null,
      造("div", { class: "先看" }, 造("h3", null, "推荐走法"), 造("p", null, 奥.荐)),
      条目([["去程", 总字(奥.总.去)], ["回程", 总字(奥.总.回)], ...(奥.费 ? [["大约花费", 奥.费]] : [])]),
      造("p", null, 造("button", { class: "钮 主 看车", type: "button", 点: () => 看车(null) }, "在地图上看全程交通")),
      造("h3", { id: "从奥什出发" }, "从奥什出发"), 车列(车去),
      造("h3", { id: "回到奥什" }, "回到奥什"), 车列(车回),
      (奥.备 || []).length ? [造("h3", null, "其他走法"), 奥.备.map(x => 造("details", { class: "备" }, 造("summary", null, x.题), x.步 ? 车列(x.步.map(q => 展步(q, "去"))) : null, x.文 ? 段(x.文, x.源) : x.源 ? 造("p", null, "以上参考", 源(x.源)) : null))] : null,
      (奥.提醒 || []).length ? 造("div", { class: "先看" }, 造("h3", null, "路上要注意"), 造("ul", null, 奥.提醒.map(t => 造("li", null, t)))) : null];
  }
  /* 司机牌：干线上的车站和地名排前面，和原来的合在一起 */
  const 牌们 = 稳("给司机看", () => { const 全 = 车程.flatMap(s => [s.从, ...(s.经 || []), s.到]).filter(外名).map(名 => [名, ...共.牌[名]]).concat(T.地名 || []), 有 = new Set(); return 全.filter(([中, 俄]) => !有.has(中) && !有.has(俄) && 有.add(中) && 有.add(俄)); }, []);
  const 地区表 = R && R.去 ? [造("h3", null, R.去.题), 造("p", null, R.去.说明), 表(["方式", "时间", "价格（单程）", "说明"], R.去.表.map(q => [q[0], q[1], q[2], [q[3], 源(q[4])]])), R.去.提醒 ? 造("p", { class: "先看" }, R.去.提醒, 源(R.去.源)) : null] : null;
  const 交通块 = () => [
    window.网站版 ? 造("p", null, 造("a", { href: "../prepare" + (location.protocol === "file:" ? "/index.html" : "/") }, "签证、边境许可、现金和电话卡怎么办，看行前准备")) : null,
    奥 ? 稳("奥什来回", 奥什块, 地区表) : 地区表,
    T.去 ? [造("h3", null, T.去.题 || "到徒步起点"), 段(T.去.文, T.去.源)] : null,
    T.回 ? [造("h3", null, T.回.题 || "从终点回来"), 段(T.回.文, T.回.源)] : null,
    牌们.length ? [造("h3", null, "给司机看"), 造("p", null, "点一下放大成整屏，直接把手机递给司机。"), 收长(牌们, 10, 可亮, "个地名")] : null,
    奥 && 地区表 ? 造("details", { class: "备" }, 造("summary", null, "从比什凯克或其他城市来"), 地区表) : null];

  /* 清单太长时，后面的收起来 */
  function 收长(项, 限, 包, 位 = "处") { return 项.length <= 限 + 2 ? 包(项) : [包(项.slice(0, 限)), 造("details", { class: "还有" }, 造("summary", null, `还有 ${项.length - 限} ${位}，点开看全部`), 包(项.slice(限)))]; }
  const 头部 = 稳("页头", () => 造("header", null, 造("h1", { class: /[^\s：–（）]{9,}|（[^）]{8,}/.test(N.名称 || D.名称) ? "可断" : null }, (N.名称 || D.名称).replace(/第 (\d+) 段/, "\u200b第\u00a0$1\u00a0段").replace(/[：–](?=.)|(?=（)/g, "$&\u200b")), 造("p", { class: "外名" }, D.俄名 ? 造("span", { lang: "ru" }, D.俄名) : null, D.英名 ? 造("span", { lang: "en" }, D.英名) : null),
    造("p", { class: "短句" }, N.短句),
    造("p", { class: "总数" }, N.总数 || `${倍 === 2 ? "往返 " : ""}${总里 < 20 ? +总里.toFixed(1) : Math.round(总里)} 公里，${一日 ? (N.时长 || "当天走完") : `${D.推分天 ? "推算分成" : "走"} ${D.分天.length} 天`}，累计爬升约 ${数(约(倍 === 2 ? D.总升 + D.总降 : D.分天.reduce((v, t) => v + t.升, 0)))} 米`),
    N.警告 ? 造("div", { class: "警告", role: "note" }, 造("h3", null, N.警告.题), 段(N.警告.文, N.警告.源)) : null,
    警示.length || 要导 ? 造("div", { class: "警告 警示头", role: "note" }, 造("h3", null, 要导 ? `${等级.级}级：${等级.叫}` : "出发前先看安全警示"), 要导 ? 造("p", null, `评级原因：${等级.因}。`) : null,
      警示.length ? [造("p", null, "这条路线有这些危险：", 造("b", null, 警示.map(w => w.题).join("、")), "。"), 造("p", null, 造("a", { href: "#安全" }, "看详细说明和怎么做"))] : null) : null,
    条目(等级 ? [["安全等级", `${等级.级}级，${等级.叫}。${要导 ? "" : 等级.因 ? `评级原因：${等级.因}。` : ""}只按公开资料和地图评，没有实地走过`], ...N.概况] : N.概况),
    N.资料 ? 造("p", { class: "提示" }, 新字("路线", N.资料) + 新字("交通", 奥)) : null,
    N.先看 ? 造("div", { class: "先看" }, 造("h3", null, `先知道这${"零一两三四五"[N.先看.length]}件事`), 造("ul", null, N.先看.map(t => 造("li", null, t)))) : null,
    D.不给轨迹 ? 造("div", { class: "先看" }, 造("h3", null, "这条路线不提供轨迹文件"), 造("p", null, D.不给轨迹)) : 造("div", { class: "下载" }, window.网站版 && location.protocol.startsWith("http") ? 造("a", { class: "钮 主", href: window.网站版.轨迹, download: D.名称 + ".gpx" }, "下载轨迹文件") : 造("button", { class: "钮 主", type: "button", 点: 下轨迹 }, "下载轨迹文件"), 造("span", null, "GPX 格式，带沿线营地、取水点和过河处，" + (推段.length ? "文件里写明了哪几段是推算的，" : "") + "地点有中文和英文名，可导入两步路、六只脚或 Organic Maps 离线使用。"), 微信 ? 造("span", { class: "紧" }, "微信里多半下载不了：先点右上角“…”，选“在浏览器打开”，再点下载。") : null),
    离线块,
 推段.length ? 造("div", { class: "先看" }, 造("h3", null, "这几段图上没有小路，按地形推算"), 造("p", null, "地图上断开的红线，是照着山谷和坡度算出来的走向，没有实地验证过。走到这里看路迹和地形，不要照着线直走。点一下看位置："), 收长(推段.map(q => 造("button", { type: "button", 点: () => 看段(...q) }, 段字(q))), 8, 段 => 造("p", { class: "直段" }, 段), "段"),
      (D.直段 || []).length ? 造("p", null, `其中这几段看上去接近笔直：${D.直段.map(q => 段字(q) + "（" + q[2] + "）").join("；")}。这里没有路，线只表示大致方向。`) : null) : null), () => 造("header", null, 造("h1", null, D.名称), 造("p", { class: "短句" }, N.短句)));
  const 沿途 = 点 => 点.length ? 造("ul", { class: "途中" }, 点.map(p => 造("li", { class: p.自 ? "自" : null }, 造("button", { type: "button", 点: () => 去地点(p) }, 造("span", { class: "里" }, p.公里.toFixed(1) + " 公里"), 符(p.类, 险(p) ? " 险" : ""), 造("span", null, p.名, p.名.includes("：") && p.俄 && p.名.includes(p.俄) ? null : 外(p.俄, p.英), p.自 ? (险(p) ? 造("small", null, (p.河级 === "大" ? "大河，不要涉水，先找桥" : "大小没查到，按大河对待，不要涉水，先找桥") + 到哪(p)) : null) : 造("small", null, p.注)))))) : null;
  /* 自动标出的营地、取水点、过河处：平时收成一行，免得把行程拉得太长 */
  const 收起 = 点 => {
    if (点.length < 3) return 沿途(点);
    const 计 = {}; for (const p of 点) { const n = { 营地: /住宿|客栈|宾馆/.test(p.名) ? "住宿点" : "营地", 水源: "山泉", 休息: "观景或歇脚点", 取水: "取水点", 过河: 险(p) ? "不要涉水的过河处" : "没有桥的小溪", 扎营: "推算的平地", 补给: "小店或餐馆" }[p.类] || p.类; 计[n] = (计[n] || 0) + 1; }
    return 造("details", { class: "还有" }, 造("summary", null, "地图上还标了 " + Object.entries(计).map(([n, k]) => `${k} 个${n}`).join("、")), 沿途(点));
  };
  const 大段 = N.分段 || [];
  /* ---------- 露营、取水和过河：带公里数的清单 ---------- */
  function 营水栏() {
    const 全 = D.地点.slice().sort((a, b) => a.公里 - b.公里), 挑 = (...类) => 全.filter(p => 类.includes(p.类)), 况字 = { 桥: "图上标了桥，可能被洪水冲掉", 涉: "小溪，没有桥，图上标了要涉水", 车: "车路过小溪，图上没标桥", 无: "小溪，图上没标桥，可能要涉水", 推: "小溪，这一段走向是推算的，过河位置不准" }, 水字 = { 泉: "泉眼", 溪: "路边小溪", 湖: "湖水", 河: "大河，水浑时找旁边清的支流", 季: "季节性小溪，夏末可能干" };
    const 单 = (点, 注, 限 = 8) => 点.length ? 收长(点.map(p => 造("li", null, 造("button", { type: "button", 点: () => 去地点(p) }, 造("span", { class: "里" }, p.公里.toFixed(1) + " 公里"), 符(p.类, 险(p) ? " 险" : ""), 造("span", null, p.名, p.俄 && !p.名.includes(p.俄) ? 造("span", { class: "外", lang: "ru" }, p.俄) : null, 造("small", null, [注(p).replace(/。$/, ""), `海拔\u00a0${数(p.海拔)}\u00a0米`, p.偏 > 120 ? `离主路约\u00a0${Math.round(p.偏 / 10) * 10}\u00a0米` : ""].filter(Boolean).join("，")))))), 限, 项 => 造("ul", { class: "途中 清" }, 项)) : null;
    const 营 = 挑("营地"), 平 = 挑("扎营"), 水 = 挑("取水", "水源"), 河 = 挑("过河", "桥"), 店 = 挑("补给"), 干 = D.干, 长 = 干 ? (干[1] - 干[0]) * (D.往返 && 干[1] >= D.全长 - .15 ? 2 : 1) : 0;
    return 栏("营水", "露营、取水和过河", 造("p", null, "点一行就在地图上看位置。公里数从起点算起" + (D.往返 ? "，是单程的" : "") + "。取水点、过河处和推算的平地都来自地图数据，没有实地看过。"),
      造("p", { class: "先看" }, 干 ? [造("b", null, `全程最长的无水段约 ${长.toFixed(1)} 公里：`), 造("button", { type: "button", class: "链", 点: () => 看段(...干) }, `第 ${干[0].toFixed(1)} 到 ${干[1].toFixed(1)} 公里`), D.往返 && 干[1] >= D.全长 - .15 ? "，走到头再折回来都没有水。" : "。", "进这一段之前把水装满。"] : "全程没有超过 500 米的无水路段。"),
      营.length ? [造("h3", null, `图上标注的露营地（${营.length} 处）`), 造("p", null, "来自开放街图和攻略，包括蒙古包营地、客栈和小屋。"), 单(营, p => p.自 ? "开放街图标注" : p.注)] : null,
      平.length ? [造("h3", null, `推算的平地（${平.length} 处）`), 造("p", null, "按坡度和离水远近算出来的，不是现成的营地。到了先看地面平不平、会不会涨水或落石。"), 单(平, p => (/坡约.*?米/.exec(p.注) || ["按地形推算"])[0])] : null,
      营.length || 平.length ? 造("p", { class: "住" }, "国家公园和自然保护区里，只能在允许的地方扎营。进门时先问检查站。") : null,
      水.length ? [造("h3", null, `取水点（${水.length} 处）`), 造("p", null, "都要过滤或烧开再喝。"), 单(水, p => p.种 ? 水字[p.种] : "泉眼")] : 造("p", null, "图上没有找到取水点，要从起点背够水。"),
      河.length ? [造("h3", null, `过河处和桥（${河.length} 处）`), 造("p", null, "早上水小，下午雪水多。水急或过膝就不要硬过。" + (河.some(险) ? "红底黄圈的是大河，或大小没查到的水：不要涉水，先找最近的桥；找不到桥就不要过，请当地人带，或改走别处。" : "") + "河宽和水深都没有实地量过。"),
        ...[["大", "大河", p => p.自 ? "大河，不要涉水，先找桥" + 到哪(p) : p.注], ["疑", "大小没查到，按大河对待", p => (/（(.+?)）/.exec(p.注) || ["", "大小没查到"])[1] + "。不要涉水，先找桥" + 到哪(p)], ["溪", "小溪，没有桥", p => 况字[p.况]], [undefined, "有桥", p => 况字[p.况] || p.注]].map(([级, 题, 注]) => { const 点 = 河.filter(p => p.河级 === 级); return 点.length ? [造("h4", null, `${题}（${点.length} 处）`), 单(点, 注, 级 === "大" ? 99 : 8)] : null; })] : null,
      D.小溪 ? [河.length ? null : 造("h3", null, "过河处"), 造("p", null, `${河.length ? "另有" : "沿途有"}约 ${D.小溪} 处小溪，图上没有标桥，也没有标涉水处，地图上没有单独标出来。上午水小，午后融雪水大。水大、水急就不要过。`)] : null,
      店.length ? [造("h3", null, `小店和餐馆（${店.length} 处）`), 单(店, () => "开放街图标注，营业时间到了要问")] : null);
  }
  const 来源单 = 造("ol", { class: "来源" }), 坏栏 = () => 造("p", { class: "先看" }, "这一栏没能显示出来，刷新一下再试。");
  const 段落 = [
    () => 栏("行程", 一日 ? "怎么走" : "分日行程", D.推分天 ? 造("p", { class: "先看" }, "每天怎么分是推算的，没有实地走过：按里程、爬升和附近能过夜的地方，用地图数据算出来。体力、天气和补给不同，可以自己改。") : null, N.行程.map((t, i) => 稳(`第 ${i + 1} 天`, () => {
      const s = D.分天[i], 低 = Math.min(s.起, s.止), 高 = Math.max(s.起, s.止), 倒 = s.起 > s.止, 末 = i === N.行程.length - 1, 题 = t.题 || 自题(i), 文 = t.文 || [];
      const 点 = 倒 && !t.列点 ? [] : D.地点.filter(p => p.公里 >= 低 - .05 && (p.公里 < 高 - .01 || 高 > D.全长 - .1 || (p.类 === "营地" && !p.自 && p.公里 - 高 < .2))).filter(p => !(i && !倒 && p.公里 - 低 < .2 && p.类 === "营地"));
      const 头 = 大段.find(q => q.起天 === i), 级 = 大段.length ? "h4" : "h3";
      const e = 造("article", { class: "天", "aria-label": 一日 ? "怎么走" : `第 ${i + 1} 天` },
        造("div", { class: "天头" }, 一日 ? null : 造("span", null, `第 ${i + 1} 天`), 造(级, null, 题)),
        数格(i), 日况(i, t.住 || 一日 || (末 && !(s.宿 && s.宿.类 !== "无")) ? null : 夜处(i)),
        文.map((x, j) => 造("p", null, x, j === 文.length - 1 && !t.住 ? 源(t.源) : null)), t.住 ? 造("p", { class: "住" }, 一日 ? "" : 末 ? "到了之后：" : "过夜：", t.住, 源(t.源)) : null,
        造("button", { class: "钮 去图", type: "button", 点: () => { 飞天(i); 露图(); } }, 一日 ? "看地图" : "在地图上看这一天"),
        路书(i, D.分天.length <= 4), 沿途(点.filter(p => !p.自)), 收起(点.filter(p => p.自)));
      天块.push(e);
      return 头 ? [造("div", { class: "大段" }, 大段.length > 1 ? 造("span", null, `第 ${大段.indexOf(头) + 1} 大段，共 ${大段.length} 段`) : null, 造("h3", null, 头.题), 头.用时 ? 造("p", { class: "提示" }, "资料里的用时：" + 头.用时) : null, (头.文 || []).map((x, j, 全) => 造("p", null, x, j === 全.length - 1 && !头.住 ? 源(头.源) : null)), 头.住 ? 造("p", { class: "住" }, "过夜：", 头.住, 源(头.源)) : null), e] : e;
    }, 坏栏)), (N.变体 || []).map(v => [造("h3", null, v.题), 造("p", null, v.文, 源(v.源)),
      v.段 ? 表(["", "路段", "里程"], v.段.map(([题, a, b], i) => [`第 ${i + 1} 天`, 题, Math.abs(公里处(b) - 公里处(a)).toFixed(1) + " 公里"])) : null])),

    () => 栏("交通", "怎么去，怎么回", 交通块()),

    营水栏,

    () => 栏("住宿", "住宿和用水", N.住宿 ? [N.住宿.说明 ? 造("p", null, N.住宿.说明, N.住宿.表 ? null : 源(N.住宿.源)) : null, N.住宿.表 ? 表(["地点", "住什么", "开放时间"], N.住宿.表) : null, N.住宿.价 ? 造("p", null, N.住宿.价) : null, N.住宿.提醒 ? 段(N.住宿.提醒, N.住宿.源) : null] : null,
      N.水 ? [造("h3", null, "喝水"), 造("p", null, N.水.文, 源(N.水.源))] : null),

    () => 栏("花费", "花费和装备", N.花费 ? [表(["项目", "价格", "说明"], N.花费.表, "四栏 三列"), N.花费.说明 ? 造("p", null, N.花费.说明, 源(N.花费.源)) : null] : null,
      造("h3", null, "必带装备"), 造("ul", { class: "清单" }, (装.必带 || 装备.必带).concat(装.另带 || []).map(x => 造("li", null, D.不给轨迹 ? x.replace("和本页的轨迹文件", "") : x))),
      (装.露营加 || 装备.露营加) && !装.不露营 ? [造("h3", null, "自己露营再加"), 造("ul", { class: "清单" }, (装.露营加 || 装备.露营加).map(x => 造("li", null, x)))] : null,
      R && R.租 ? 造("p", null, R.租.文, 源(R.租.源)) : null),

    () => 警示.length ? 栏("安全", "安全警示", 造("p", null, "下面按危险大小排列，红色的可能要命。本站只核对过公开资料和地图，没有实地走过，出发前一定再问当地向导或旅行社。"),
      警示.map(w => 造("div", { class: "警示" + (w.重 ? " 重" : "") }, 造("h3", null, w.题), 段(w.文, w.源)))) : null,

    () => 栏("风险", "风险和撤退", 条目(N.风险), N.风险源 ? 造("p", null, "以上参考", 源(N.风险源)) : null, (N.撤退 || []).length ? [造("h3", null, "走不下去怎么办"),
      条目(N.撤退.map(([a, b, c]) => [a, 电话(b), c])), (N.撤退源 || []).length ? 造("p", null, "以上参考", 源(N.撤退源)) : null] : null),

    () => 栏("来源", "这份资料有多可靠", 条目(可信), 造("h3", null, "来源"),
      来源单,
      造("p", { class: "尾" }, `地图数据生成于 ${D.生成日期}。步道、营地、水源来自开放街图（OpenStreetMap），按开放数据库许可（ODbL）使用；高程来自公开地形瓦片（Terrain Tiles）。`))].map(f => 稳("栏目", f, 坏栏));

  const 附近栏 = 造("section", { class: "附近", hidden: true, "aria-labelledby": "附近" });
  function 写附近() {
    const L = window.全部路线, 本 = L.find(r => r.号 === 本号); if (!本) return;
    const 米 = window.总图数据.米每像素 / 1000, 连着 = r => (r.属 || []).some(q => q[0] === 本号) || (本.属 || []).some(q => q[0] === r.号), 近 = L.filter(r => r !== 本 && !连着(r)).map(r => [Math.hypot(r.点[0] - 本.点[0], r.点[1] - 本.点[1]) * 米, r]).sort((a, b) => a[0] - b[0]).slice(0, 5);
    /* 从大路线上截出来的小段和大路线互相链接。r.属 = [[大路线编号, 起公里, 止公里], …] */
    const 卡 = (r, 话) => 造("a", { class: "路线", href: 址(r) }, 造("span", { class: "路名" }, r.名, 外(r.俄, r.英)), 造("span", { class: "路数" }, window.全国层.概项(r).map((t, i) => [i ? "，" : null, 造("span", null, t)])), 造("span", { class: "路注" }, 造("span", null, 话)));
    const 段话 = q => `第 ${Math.round(q[1])}–${Math.round(q[2])} 公里`, 大 = (本.属 || []).map(q => [L.find(r => r.号 === q[0]), q]).filter(t => t[0]), 小 = L.flatMap(r => (r.属 || []).filter(q => q[0] === 本号).map(q => [r, q])).sort((a, b) => a[1][1] - b[1][1]);
    附近栏.replaceChildren(...(大.length ? [造("h2", null, "所在的大路线"), ...大.map(([r, q]) => 卡(r, "这一条是它的" + 段话(q)))] : []), ...(小.length ? [造("h2", null, "可以单独走的小段"), 造("p", null, "不用走完全程。下面几段两头都能通车，各有自己的地图和攻略。"), ...小.map(([r, q]) => 卡(r, "本路线" + 段话(q)))] : []),
      造("h2", { id: "附近" }, "附近的路线"), ...近.map(([d, r]) => 造("a", { class: "路线", href: 址(r) }, 造("span", { class: "路名" }, r.名, 外(r.俄, r.英)), 造("span", { class: "路数" }, window.全国层.概项(r).map((t, i) => [i ? "，" : null, 造("span", null, t)])), 造("span", { class: "路注" }, 造("span", null, d < 1.5 ? "起点就在附近" : `直线约 ${d < 10 ? Math.round(d) : Math.round(d / 5) * 5} 公里`), r.月 ? 造("span", null, r.月) : null))));
    附近栏.hidden = false;
  }
  段落.splice(段落.length - 1, 0, 附近栏);

  $("正文").replaceChildren(
    造("nav", { class: "站头", "aria-label": "本页内容" }, window.网站版 ? 造("a", { class: "回", href: window.网站版.首页 }, "全部路线") : 造("b", null, "吉尔吉斯徒步"),
      [["行程", 一日 ? "走法" : "行程"], ["营水", "露营取水"], ["交通", "交通"], ["住宿", "住宿"], ["花费", "花费"], ...(警示.length ? [["安全", "安全"]] : []), ["风险", "风险"], ["来源", "来源"]].map(([a, b]) => 造("a", { href: "#" + a }, b))),
    头部, ...段落.filter(Boolean));      /* 没有安全警示的路线那一栏是空的，不滤掉会写出“null”四个字母 */
  编来源($("正文")); 来源单.append(...用过.map((k, i) => 造("li", { id: "来源" + (i + 1) }, 造("a", { href: 公.来源[k][1], target: "_blank", rel: "noopener" }, 公.来源[k][0]), 造("span", null, "，" + 公.来源[k][2]))));
  /* 手机上往下读的时候，右下角留一个回到地图的按钮 */
  const 回图 = 造("button", { class: "回图", type: "button", hidden: true, 点: () => 露图() }, "回到地图"); document.body.append(回图);
  if (window.IntersectionObserver) new IntersectionObserver(([e]) => { 回图.hidden = e.isIntersecting; }).observe(盒);
  if (只看) 等闲(() => 接全国().catch(() => {}));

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
  /* 打印：收起来的内容都展开（每天里自动标的地点不展开，“露营取水”一栏有同样的清单）；地图保持屏幕上的样子，整体缩小，图标才不会错位 */
  addEventListener("beforeprint", () => {
    document.querySelectorAll("details:not([open])").forEach(e => { if (!e.closest(".天") || !e.matches(".还有")) { e.open = true; e.dataset.印 = "1"; } });
    for (const [名, 值] of [["--印宽", 盒.clientWidth + "px"], ["--印高", 盒.clientHeight + "px"], ["--印比", Math.min(1, 680 / 盒.clientWidth, 560 / 盒.clientHeight)]]) 盒.style.setProperty(名, 值);
  });
  addEventListener("afterprint", () => document.querySelectorAll("details[data-印]").forEach(e => { e.open = false; delete e.dataset.印; }));
  window.图 = 图; window.页面 = { 看天, 飞天 };
  /* 地图一开始歇着，等文字显示出来再画，慢手机上能早一点看到攻略 */
  if (!只看) requestAnimationFrame(() => setTimeout(() => { if (!window.排版 || !window.排版.只看) 图.醒(); }));
  /* 断网时可能配到旧的 layout.js，那里没有切换按钮：放回地图，不然地图再也出不来 */
  addEventListener("load", () => { if (只看 && !(window.排版 && window.排版.切读)) { document.documentElement.classList.remove("只看"); 图.醒(); } });
})();
