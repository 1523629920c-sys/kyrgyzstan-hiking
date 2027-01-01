/* 手机新排版：把页面.js 已经造好的内容挪进分栏，地图一直留在屏幕上。宽 960 以上不启用，电脑上和现在一样。
   竖屏：上地图、下攻略；横屏和平板：左地图、右攻略。
   看法（手机电脑都有）：“只看攻略”“各占一半”“全屏地图”一组三个按钮。只看攻略时地图藏起来、停下来；全屏地图不记成默认，退出后回到原来的看法。 */
(function () {
  "use strict";
  const 根 = document.documentElement, D = window.地图数据, N = window.路线内容, 图 = window.图, 页面 = window.页面, $ = id => document.getElementById(id);
  if (!图 || !页面) return;      /* 断网时可能配到旧的 page.js，那就用原来的排版 */
  const 正 = $("正文"), 版 = document.querySelector(".版面"), 图栏 = $("地图"), 盒 = $("图盒"), 剖 = $("剖面"), 小屏 = matchMedia("(max-width:959px)"), 宽式 = matchMedia("(min-width:700px),(min-width:560px) and (max-height:500px)");
  const 造 = (名, 性, ...子) => { const e = document.createElement(名); for (const [k, v] of Object.entries(性 || {})) if (k === "点") e.addEventListener("click", v); else if (v !== null && v !== false) e.setAttribute(k, v === true ? "" : v); e.append(...子.flat().filter(x => x !== null && x !== undefined && x !== false)); return e; };
  const 键 = "排版:" + location.pathname, 记 = (() => { try { return JSON.parse(sessionStorage.getItem(键)) || {}; } catch { return {}; } })();
  const 比们 = Object.assign({ 上下: .4, 宽: .5 }, 记.比), 多日 = D.分天.length > 1;
  let 向 = "", 现页 = null, 天 = -1, 挪过 = [], 收书 = [];

  /* 挪走的东西原地留个记号，转到宽屏时能放回去 */
  const 挪 = (e, 去) => { if (!e) return; const 号 = document.createComment(""); e.before(号); 挪过.push([e, 号]); 去.append(e); };

  /* ---------- 上面一条：名字、难度、里程、天数；下面一条红的：安全提醒 ---------- */
  const 警示 = window.安全警示 || [], 警题 = N.警告 ? [N.警告.题] : [];      /* 有整理好的安全警示就用它；没有就按地图数据和风险栏自动写 */
  function 安全话() {
    if (警示.length) {      /* 这条路线自己的“警告”排最前，再是要命的；两行放不下的写“等几项”，点开全有 */
      const 题 = 警题.concat(警示.filter(w => w.重).concat(警示.filter(w => !w.重)).map(w => w.题)); let n = 1; while (n < 题.length && 题.slice(0, n + 1).join("、").length <= 30) n++;
      return [题.slice(0, n).join("、") + (n < 题.length ? ` 等 ${题.length} 项` : "")];
    }
    const 出 = [...警题], 河 = 级 => D.地点.filter(p => p.河级 === 级).length, 推 = (D.推 || []).reduce((a, [x, y]) => a + y - x, 0), 高 = Math.max(...D.剖面.海拔);
    if (河("大")) 出.push(`${河("大")} 处大河不要涉水`);
    if (河("疑")) 出.push(`${河("疑")} 处过河大小没查到，不要涉水`);
    if (推 > .3) 出.push(`${推.toFixed(1)} 公里没有路，走向是推算的`);
    if (高 >= 3000) 出.push(`最高 ${Math.round(高).toLocaleString("en-US")} 米，当心高原反应`);
    for (const [题] of N.风险 || []) if (出.length < 3 && !/过河|高海拔/.test(题)) 出.push(题);
    return 出;
  }
  const 难 = ((N.概况 || []).find(r => /难度/.test(r[0])) || [])[1], 总 = document.querySelector(".总数"), 首页 = window.网站版 ? window.网站版.首页 : null;
  const 读钮 = (号, 字, 点) => 造("button", { type: "button", class: "读钮", "data-读": 号, 点 }, ...字.map(t => 造("span", null, t))), 读组 = 造("div", { class: "读组", role: "group", "aria-label": "怎么看这一页" }, 读钮("只看", ["只看", "攻略"], () => 切读(true)), 读钮("图文", ["各占", "一半"], () => 切读(false)), 图.切满屏 ? 读钮("全屏", ["全屏", "地图"], () => 图.切满屏()) : null);
  const 名位 = 造("div", { class: "名位" }), 头 = 造("header", { class: "手头" }, 首页 ? 造("a", { class: "退", href: 首页, "aria-label": "回到全部路线" }, "‹") : null,
    造("div", null, 名位, 造("p", { class: "要点" }, 难 ? 造("b", null, 难.split(/[。，（]/)[0]) : null, (总 ? 总.textContent : "").split("，").filter(t => !/爬升/.test(t)).map(t => 造("span", null, t)))));
  const 话们 = 安全话(), 险条 = 造("button", { class: "险条", type: "button", 点: () => { 开页("安全"); 页们.安全.scrollTop = 0; } }, 造("b", null, window.安全等级 && /[丙丁]/.test(window.安全等级.级) ? "请向导" : "安全提醒"), 造("span", null, 话们.join("、")), 造("i", { "aria-hidden": "true" }, "›"));

  /* ---------- 分栏 ---------- */
  const 栏单 = [["概况", "概况"], ["行程", 多日 ? "行程" : "走法"], ["安全", "安全"], ["交通", "交通"], ["住用", "住宿用水"], ["花费", "花费装备"], ["附近", "附近路线"], ["来源", "资料来源"]];
  const 锚 = { 概况: "概况", 行程: "行程", 安全: 警示.length ? "安全" : "风险", 交通: "交通", 住用: "住宿", 花费: "花费", 附近: "附近", 来源: "来源" };      /* 网址里沿用现在的 #行程、#风险……，旧链接照样能用 */
  const 页签 = 造("nav", { class: "页签", role: "tablist", "aria-label": "攻略分栏" }), 页们 = {}, 签们 = {};
  for (const [号, 名] of 栏单) {
    页们[号] = 造("div", { class: "页", id: "页-" + 号, role: "tabpanel", "aria-labelledby": "签-" + 号, tabindex: "-1", hidden: true });
    页签.append(签们[号] = 造("button", { type: "button", role: "tab", id: "签-" + 号, "aria-controls": "页-" + 号, 点: () => 开页(号) }, 名));
  }
  页签.addEventListener("keydown", e => { const 步 = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!步) return; e.preventDefault(); const 序 = 栏单.map(x => x[0]).filter(k => !签们[k].hidden), 下 = 序[(序.indexOf(现页) + 步 + 序.length) % 序.length]; 开页(下); 签们[下].focus(); });
  const 写址 = 号 => history.replaceState(history.state, "", "#" + 号);      /* 换栏不加历史：按一次返回就离开这一页，不用一栏一栏退 */
  const 露出 = (条, e) => { 条.scrollLeft = e.offsetLeft - (条.clientWidth - e.offsetWidth) / 2; };
  /* 点文中的来源号跳到来源栏后，右下角留一个按钮回到刚才读的地方 */
  let 来处 = null; const 回读 = 造("button", { class: "回读", type: "button", hidden: true, 点: () => 开页(来处) }, "回到刚才读的地方");
  function 开页(号, 改址 = true) {
    现页 = 号; 回读.hidden = true;
    for (const k in 页们) { 页们[k].hidden = k !== 号; 签们[k].setAttribute("aria-selected", k === 号); 签们[k].tabIndex = k === 号 ? 0 : -1; }
    等记(); 露出(页签, 签们[号]); if (号 === "行程" && 多日) 露出(天钮, 天钮.children[天 + 1]);
    if (组们[号]) 露出(组们[号].条, 组们[号].条.querySelector("[aria-pressed=true]"));
    页们[号].scrollTop = 记.滚 && 记.滚[号] || 0;
    if (改址) 写址(号 === "行程" && 天 >= 0 ? "行程-" + (天 + 1) : 锚[号]);
  }

  /* ---------- 行程：一次只看一天 ---------- */
  const 天钮 = 造("div", { class: "天钮", role: "group", "aria-label": "看哪一天" }, ["全程", ...D.分天.map((_, i) => `第 ${i + 1} 天`)].map((t, i) => 造("button", { type: "button", 点: () => 选天(i - 1) }, t)));
  const 总览 = 造("div", { class: "总览" });
  let 天组 = [];
  function 选天(i, 动图 = true) {
    天 = i; 天组.forEach(g => g.forEach(([e, j]) => { e.hidden = j !== i; }));
    [...天钮.children].forEach((b, j) => b.setAttribute("aria-pressed", j === i + 1)); if (现页 === "行程") 露出(天钮, 天钮.children[i + 1]);
    放剖(); 等记(); 页们.行程.scrollTop = 0;
    if (动图) { if (i < 0) { 页面.看天(-1); 图.选中(null); 图.看全程(); } else 页面.飞天(i); }
    if (现页 === "行程") 写址(i < 0 ? "行程" : "行程-" + (i + 1));
  }
  function 分天(节) {
    const 子 = [...节.children], 块 = 子.filter(e => e.matches(".天")); if (!多日 || !块.length) return;
    let 第 = 0; const 组 = 子.filter(e => e.tagName !== "H2").map(e => { const j = e.matches(".天") ? 第++ : e.matches(".大段") ? 第 : -1; return [e, j]; });
    天组 = [组, [[总览, -1], [节.querySelector("h2"), -1]]];
    if (!总览.children.length) {
      总览.append(造("p", { class: "提示" }, "点一天，地图就移到那一天。"), ...块.map((e, i) => { const 数 = k => { const q = [...e.querySelectorAll(".数格>div")].find(x => x.children[0].textContent.includes(k)); return q ? q.children[1].textContent.replace(/（.*/, "").trim() : ""; };
        return 造("button", { type: "button", class: "览", 点: () => 选天(i) }, 造("b", null, `第 ${i + 1} 天`), 造("span", null, e.querySelector(".天头 h3,.天头 h4").textContent), 造("small", null, `${数("距离")}，上升 ${数("上升")}，下降 ${数("下降")}，${数("用时")}`)); }));
      块.forEach((e, i) => e.append(造("div", { class: "换天" }, i ? 造("button", { type: "button", 点: () => 选天(i - 1) }, `‹ 第 ${i} 天`) : 造("button", { type: "button", 点: () => 选天(-1) }, "‹ 全程"), i < 块.length - 1 ? 造("button", { type: "button", 点: () => 选天(i + 1) }, `第 ${i + 2} 天 ›`) : null)));
    }
    节.querySelector("h2").after(总览);
  }
  document.addEventListener("选天", e => { if (排版.开着 && 多日) 选天(e.detail, false); });

  /* ---------- 交通、住宿用水、来源也很长：按小标题分成几段，一次只看一段 ---------- */
  const 段名 = {
    交通: [["推荐走法"], [/^落地后怎么去/, "从机场去"], [/^怎么回机场/, "回机场"], [/^其他走法/, "其他走法"], [/^给司机看/, "给司机看"], [/^从其他城市/, "从别处来"], [/./, "步道两头"]],
    住用: [["住宿"], [/露营地|平地/, "营地"], [/取水点|喝水|^露营、取水/, "取水"], [/过河/, "过河"], [/小店/, "小店"]],
    来源: [["有多可靠"], [/^来源/, "来源清单"]] }, 组们 = {};
  function 建组(号) {
    const [[首], ...规] = 段名[号], 组 = new Map([[首, []]]); let 今 = 首;
    页们[号].querySelectorAll(":scope > section").forEach((节, i) => { for (const e of 节.children) {
      const 题 = e.matches("h3") || i && e.matches("h2") ? e.textContent : e.matches("details.备") && /^从/.test(e.textContent) ? e.textContent : "";
      if (题) { const 中 = 规.find(([式]) => 式.test(题)); if (中) 今 = 中[1]; }
      const 归 = e.matches(".先看") && 号 === "交通" ? 首 : 今;      /* “路上要注意”放在最前面一段，不让它藏到后面 */
      if (!组.has(归)) 组.set(归, []); 组.get(归).push(e);
    } });
    const 首们 = 组.get(首); if (组.size > 1 && 首们.every(e => e.matches("h2"))) { 组.delete(首); 组.values().next().value.unshift(...首们); }      /* 第一段只有标题没有内容，就并到下一段 */
    if (组.size < 2) return;
    const 条 = 造("div", { class: "天钮", role: "group", "aria-label": "看哪一段" }, [...组.keys()].map(名 => 造("button", { type: "button", 点: () => 选组(号, 名) }, 名)));
    页们[号].prepend(条); 组们[号] = { 组, 条 }; 选组(号, 组.has((记.组 || {})[号]) ? 记.组[号] : 组.keys().next().value, false);
  }
  function 选组(号, 名, 归零 = true) {
    const { 组, 条 } = 组们[号]; for (const [n, 们] of 组) for (const e of 们) e.classList.toggle("收", n !== 名);
    for (const b of 条.children) { const 中 = b.textContent === 名; b.setAttribute("aria-pressed", 中); if (中 && 现页 === 号) 露出(条, b); }
    (记.组 ||= {})[号] = 名; 等记(); if (归零) 页们[号].scrollTop = 0;
  }

  /* ---------- 地图大小：拖横条（横屏和平板是竖条），点一下在小、中、大之间换 ---------- */
  const 拖条 = 造("div", { class: "拖条", role: "separator", tabindex: "0", "aria-label": "拖动调整地图大小", "aria-controls": "图盒" }, 造("i"));
  const 横 = () => 向 === "宽";
  function 设比(v) {
    const 全 = 横() ? innerWidth : innerHeight, 余 = 横() ? Math.max(330, 全 * .3) : 头.offsetHeight + 险条.offsetHeight + 拖条.offsetHeight + 页签.offsetHeight + 100;
    v = Math.min(1 - 余 / 全, Math.max((横() ? 250 : 120) / 全, v)); 比们[向] = v; 版.style.setProperty("--比", v.toFixed(4)); 拖条.setAttribute("aria-valuenow", Math.round(v * 100)); return v;
  }
  let 拖 = null, 新 = null, 停 = 0;
  /* 拖的时候每一步都重画整张地图，慢手机会卡：先冻住地图，手停下来再画 */
  const 冻 = () => { if (!盒.style.width) { 盒.style.width = 盒.offsetWidth + "px"; 盒.style.height = 盒.offsetHeight + "px"; } clearTimeout(停); 停 = setTimeout(化, 140); }, 化 = () => { clearTimeout(停); 盒.style.width = 盒.style.height = ""; };
  const 起 = p => { 拖 = { 自: 横() ? p.clientX : p.clientY, 比: 比们[向], 动: 0 }; 拖条.classList.add("在拖"); };
  const 移 = p => { const 差 = (横() ? p.clientX : p.clientY) - 拖.自; 拖.动 = Math.max(拖.动, Math.abs(差)); if (拖.动 < 5) return; 冻(); if (新 === null) requestAnimationFrame(() => { if (新 !== null) 设比(新); 新 = null; }); 新 = 拖.比 + 差 / (横() ? innerWidth : innerHeight); };
  const 止 = () => { if (!拖) return; const 点 = 拖.动 < 5; 拖 = null; if (新 !== null) { 设比(新); } 化(); 拖条.classList.remove("在拖"); if (点) { const 档 = 横() ? [.34, .5, .6] : [.2, .4, .66]; 设比(档.find(v => v > 比们[向] + .03) || 档[0]); } };
  /* 双指缩放地图时有一根手指按在横条上：不拖，已经拖了的也退回去，让地图自己缩放 */
  const 作罢 = () => { if (!拖) return; const 原 = 拖.比; 拖 = null; 新 = null; 设比(原); 化(); 拖条.classList.remove("在拖"); };
  拖条.addEventListener("touchstart", e => { e.preventDefault(); if (e.touches.length > 1) 作罢(); else 起(e.touches[0]); }, { passive: false });
  document.addEventListener("touchstart", e => { if (e.touches.length > 1) 作罢(); }, { passive: true, capture: true });
  拖条.addEventListener("touchmove", e => { e.preventDefault(); if (拖) 移(e.touches[0]); }, { passive: false });
  拖条.addEventListener("touchend", 止); 拖条.addEventListener("touchcancel", () => { if (拖) 拖.动 = 9; 止(); });
  拖条.addEventListener("mousedown", e => { if (e.button) return; e.preventDefault(); 起(e); addEventListener("mousemove", 移); addEventListener("mouseup", () => { removeEventListener("mousemove", 移); 止(); }, { once: true }); });
  拖条.addEventListener("keydown", e => { const 步 = { ArrowDown: .04, ArrowRight: .04, ArrowUp: -.04, ArrowLeft: -.04 }[e.key]; if (步) { e.preventDefault(); 设比(比们[向] + 步); } });

  /* ---------- 网址里的位置：#风险、#行程-2、#来源5 ---------- */
  function 去址(初 = false) {
    let 号; try { 号 = decodeURIComponent(location.hash.slice(1)); } catch { 号 = ""; }
    const 日 = /^行程-(\d+)$/.exec(号), 主 = 号 === "安全" ? "安全" : Object.keys(锚).find(k => 锚[k] === 号);      /* 没有安全警示的路线，#安全 也打开安全栏 */
    if (日 && D.分天[日[1] - 1] && 多日) { if (现页 !== "行程") 开页("行程", false); if (天 !== 日[1] - 1) 选天(日[1] - 1); return; }
    if (主) { if (现页 !== 主) 开页(主, false); if (主 === "行程" && 天 >= 0 && !初) 选天(-1); return; }
    const e = 号 && $(号), 页 = e && e.closest(".页");
    if (!页) { if (初) 开页("概况", false); return; }
    const 栏 = 页.id.slice(2), 在 = 组们[栏] && [...组们[栏].组].find(([, 们]) => 们.some(x => x.contains(e)));
    开页(栏, false); if (在) 选组(栏, 在[0]);
    const 日块 = e.closest(".天"); if (日块 && 多日) 选天([...正.querySelectorAll(".天")].indexOf(日块), false);
    正.querySelectorAll(".指到").forEach(x => x.classList.remove("指到")); if (栏 === "来源") e.classList.add("指到");
    滚到(页, e);
  }
  const 滚到 = (页, e) => { 页.scrollTop += e.getBoundingClientRect().top - 页.getBoundingClientRect().top - 12; };
  /* 页内链接（来源号、“看详细说明”）也不加历史，手机按一次返回就回到首页列表 */
  正.addEventListener("click", e => {
    const a = 排版.开着 && e.target.closest('a[href^="#"]'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const 自 = 现页; e.preventDefault(); history.replaceState(history.state, "", a.getAttribute("href")); 去址();
    if (/^#来源\d/.test(decodeURIComponent(a.hash)) && 自 !== "来源") { 来处 = 自; 回读.hidden = false; }
  });
  /* 记住读到哪，刷新或离开再回来时还在原处 */
  const 存 = () => { if (!排版.开着) return; 记.滚 ||= {}; for (const k in 页们) if (!页们[k].hidden) 记.滚[k] = 页们[k].scrollTop; 记.比 = 比们; try { sessionStorage.setItem(键, JSON.stringify(记)); } catch { } };
  addEventListener("popstate", e => { if (排版.开着 && !e.退满屏) 去址(); });      /* 退出全屏也会来这个消息，那时读到哪还在哪 */
  addEventListener("pagehide", 存); document.addEventListener("visibilitychange", () => { if (document.hidden) 存(); });
  for (const k in 页们) 页们[k].addEventListener("scroll", () => { 记.滚 ||= {}; if (!页们[k].hidden) 记.滚[k] = 页们[k].scrollTop; }, { passive: true });

  /* 电脑上和够高的平板，海拔图放在地图下面；手机上、还有只看攻略时，放在行程栏里、标题下面，看哪天就跟到哪天 */
  function 放剖() {
    const 下 = 排版.开着 ? 向 === "宽" && innerHeight >= 600 && !排版.只看 : !排版.只看; 版.classList.toggle("带剖", 排版.开着 && 下);
    if (下) return void (剖.parentNode !== 图栏 && 图栏.append(剖));
    const 前 = 排版.开着 && 天 >= 0 ? 正.querySelectorAll(".天")[天].querySelector(".天头") : $("行程"); if (前.nextElementSibling !== 剖) 前.after(剖);
  }

  /* ---------- 正在读哪一段：切模式、转屏以后还停在那一段 ---------- */
  const 滚处 = () => 排版.开着 ? 页们[现页] : document.scrollingElement, 滚到处 = v => 滚处().scrollTo({ top: v, behavior: "instant" });
  const 上沿 = () => { if (!排版.开着) { const h = 正.querySelector(".站头"); return h ? h.getBoundingClientRect().bottom : 0; } const 条 = 页们[现页].querySelector(":scope>.天钮"); return 页们[现页].getBoundingClientRect().top + (条 ? 条.offsetHeight : 0); };
  /* 顶上露出来的第一段，和它离顶边多远；读到一段中间的，记读过了几成（换了宽度，一段的高矮会变） */
  const 折着 = e => { for (let d = e.closest("details:not([open])"); d; d = d.parentElement.closest("details:not([open])")) if (!d.querySelector("summary").contains(e)) return true; return false; };      /* 收起的折叠块，里面的字看不见但照样量得到位置，不能算 */
  function 记段() {
    if (滚处().scrollTop < 4) return { 顶: true };
    const 上 = 上沿();
    for (const e of (排版.开着 ? 页们[现页] : 正).querySelectorAll("p,li,dd,dt,h2,h3,h4,td,summary")) {
      const r = e.getBoundingClientRect(); if (!r.height || r.bottom <= 上 + 6 || e.closest(".站头,.天钮") || e.querySelector("p,li,h3,h4") || 折着(e)) continue;
      return { e, 差: Math.max(0, r.top - 上), 成: Math.max(0, 上 - r.top) / r.height };
    }
    return null;
  }
  function 回段(段) {
    if (!段) return; if (段.顶) return 滚到处(0);
    if (排版.开着) {      /* 从电脑宽度转回手机：先打开那一段所在的栏 */
      const 页 = 段.e.closest(".页"); if (!页) return; const 栏 = 页.id.slice(2); if (栏 !== 现页) 开页(栏, false);
      const 在 = 组们[栏] && [...组们[栏].组].find(([, 们]) => 们.some(x => x.contains(段.e))); if (在 && 在[0] !== 记.组[栏]) 选组(栏, 在[0]);
      const 日 = 多日 ? [...正.querySelectorAll(".天")].indexOf(段.e.closest(".天")) : -1; if (日 >= 0 && 日 !== 天) 选天(日, false);      /* 电脑上各天都摊开，手机上一次只看一天 */
      for (let d = 段.e.closest("details"); d; d = d.parentElement.closest("details")) if (段.e.tagName !== "SUMMARY") d.open = true;
    }
    const r = 段.e.getBoundingClientRect(); if (r.height) 滚到处(滚处().scrollTop + r.top + 段.成 * r.height - 段.差 - 上沿());
  }
  let 近段 = null, 记号 = 0; const 等记 = () => { clearTimeout(记号); 记号 = setTimeout(() => { 近段 = 记段(); }, 150); };      /* 转屏的消息来的时候已经排完了，所以平时滚一下就记一次 */

  /* ---------- 看法 ---------- */
  let 原处 = null, 点处 = null;
  const 现场 = () => ({ 栏: 现页, 组: (记.组 || {})[现页], 天, 滚: 滚处().scrollTop }), 没动 = (a, b) => a.栏 === b.栏 && a.组 === b.组 && a.天 === b.天 && Math.abs(a.滚 - b.滚) < 3;
  正.addEventListener("click", e => { 点处 = e.target.closest("button,a"); }, true);
  const 标读 = () => { 根.classList.toggle("只看", 排版.只看); const 今 = 图.满 ? "全屏" : 排版.只看 ? "只看" : "图文"; for (const b of 读组.children) b.setAttribute("aria-pressed", b.dataset.读 === 今); };
  图.当满屏 = 标读;
  /* 因点：在攻略里点了要看地图的东西才切的，点的那一行要留在屏幕里 */
  function 切读(只, 因点 = false) {
    if (只 === 排版.只看) return;
    const 前 = 现场(), 段 = 记段(); 排版.只看 = 只; try { localStorage.setItem("阅读模式", 只 ? "只看" : "图文"); } catch { }
    if (只) 图.歇(); 标读(); 放剖(); 量栏();
    if (原处 && 没动(原处.后, 前)) 滚到处(原处.前.滚); else 回段(段);      /* 切过去以后没再翻动，就一点不差地回到原处 */
    if (因点 && 点处 && 点处.isConnected) { const r = 点处.getBoundingClientRect(), 上 = 上沿(), 下 = 排版.开着 ? 正.getBoundingClientRect().bottom : innerHeight; if (r.height && (r.top < 上 || r.bottom > 下)) 滚到处(滚处().scrollTop + r.top - 上 - (下 - 上 - r.height) / 3); }
    原处 = { 前, 后: 现场() }; if (!只) 图.醒();
    if (排版.开着) 露出(页签, 签们[现页]);
  }

  /* ---------- 装上、拆下 ---------- */
  /* 标题平时只在“–”“（”这些地方换行；有一截比标题栏还宽，就改成字间也能断、几行分匀，不在末尾掉一个字。要点超过两行就横跨整条，少占高度 */
  function 理题() {
    const h = 名位.firstElementChild, 点 = 头.querySelector(".要点"); if (!h) return; h.classList.remove("匀"); 头.classList.remove("长点");
    h.classList.toggle("匀", Math.max(...h.textContent.split("\u200b").map(t => t.length)) * parseFloat(getComputedStyle(h).fontSize) > h.clientWidth);
    头.classList.toggle("长点", 向 === "上下" && 点.offsetHeight > 2.5 * parseFloat(getComputedStyle(点).lineHeight));
  }
  function 摆() {
    if (!排版.开着) return;
    const 前向 = 向; 向 = 宽式.matches ? "宽" : "上下"; if (向 !== 前向) 图.重名 = true; 版.dataset.向 = 向; 拖条.setAttribute("aria-orientation", 横() ? "vertical" : "horizontal");
    放剖();
    版.style.setProperty("--比", 比们[向]); 理题(); 设比(比们[向]);
  }
  function 装() {
    根.classList.add("新版"); 排版.开着 = true; history.scrollRestoration = "manual";      /* 不然按返回时浏览器会再滚到标题，冲掉读到的位置 */
    挪过 = [];
    正.append(...Object.values(页们));      /* 先进文档，后面才能按编号找到 */
    const 节 = 号 => { const h = $(号); return h && h.closest("section"); }, 页头 = 正.querySelector(":scope > header");
    挪(页头.querySelector("h1"), 名位); 头.append(读组);
    const 警 = 页头.querySelector(".警告:not(.警示头)"), 推 = [...页头.querySelectorAll(".先看")].find(e => /图上没有小路/.test(e.querySelector("h3").textContent));
    const 位 = 造("div"); 页们.安全.append(位); 挪(警, 位); 挪(节("安全"), 页们.安全); 挪(节("风险"), 页们.安全); 挪(推, 页们.安全);
    挪(页头, 页们.概况); 挪(节("行程"), 页们.行程); 挪(节("交通"), 页们.交通); 挪(节("住宿"), 页们.住用); 挪(节("营水"), 页们.住用); 挪(节("花费"), 页们.花费); 挪(document.querySelector(".附近"), 页们.附近); 页们.附近.append(造("p", { class: "等附近" }, "附近的路线还没载入。一直不出来，就等有网时再打开一次。")); 挪(节("来源"), 页们.来源);
    for (const e of [...正.querySelectorAll(":scope > section")]) 挪(e, 页们.来源);      /* 以后新加的栏目没在上面点名，也不会丢 */
    if (多日) 页们.行程.prepend(天钮);
    挪(剖, 页们.行程); 分天(节("行程"));
    签们.安全.hidden = !页们.安全.textContent.trim(); 险条.hidden = 签们.安全.hidden || !话们.length;      /* 一条提醒都没有，就不留空的红条和空栏 */
    版.prepend(头, 险条); 图栏.after(拖条, 页签); 正.append(回读);
    for (const 号 in 段名) 建组(号);
    if (多日) 收书 = [...正.querySelectorAll(".路书[open]")].map(e => { e.open = false; return e; });      /* 逐段路书先收成一行，5 天以上的路线本来就是这样 */
    摆(); 天 = -1; if (多日) 选天(-1, false); 去址(true);
    if (记.滚) 页们[现页].scrollTop = 记.滚[现页] || 页们[现页].scrollTop;
  }
  function 拆() {
    收书.forEach(e => { e.open = true; });
    天组.forEach(g => g.forEach(([e]) => { e.hidden = false; })); 总览.remove(); 天钮.remove(); 正.querySelectorAll(".收").forEach(e => e.classList.remove("收")); for (const k in 组们) delete 组们[k];
    for (const [e, 号] of 挪过.reverse()) 号.replaceWith(e);
    for (const e of [头, 险条, 拖条, 页签, 回读, ...Object.values(页们)]) e.remove();
    for (const k in 页们) 页们[k].replaceChildren();
    根.classList.remove("新版"); 版.classList.remove("带剖"); delete 版.dataset.向; 向 = ""; 图.重名 = true; 排版.开着 = false; history.scrollRestoration = "auto"; 归位(); 放剖();
  }
  const 归位 = () => { const h = 正.querySelector(".站头"); if (h) h.append(读组); };      /* 电脑上，切换按钮放在攻略顶上那一条里 */
  const 排版 = window.排版 = { 开着: false, 只看: 根.classList.contains("只看"), 切读, 选天, 开页, 设比, 露图() { if (!横() && 比们[向] < .3) 设比(.4); } };
  let 栏宽 = 0;
  function 量栏() { const w = 正.clientWidth; 正.classList.toggle("中", 排版.开着 && w < 560); if (排版.开着 && w !== 栏宽) 理题(); 栏宽 = w; }      /* 拖竖条会改标题栏的宽度，标题跟着重排 */
  const 换 = () => { const 段 = innerWidth !== 上宽 && 近段; 上宽 = innerWidth; if (小屏.matches && !排版.开着) { try { 装(); } catch (e) { console.error("手机排版", e); 拆(); } } else if (!小屏.matches && 排版.开着) 拆(); else 摆(); 量栏(); if (段) { 回段(段); 近段 = 段; 原处 = null; } };
  let 上宽 = innerWidth;
  /* 栏窄的时候，表格和两列的内容改成上下排 */
  new ResizeObserver(量栏).observe(正);
  new ResizeObserver(() => { 图栏.classList.toggle("矮图", 盒.clientHeight < 200); }).observe(盒);
  addEventListener("resize", 换); addEventListener("scroll", 等记, { passive: true, capture: true });
  归位(); 标读(); 换(); if (!排版.开着) 放剖();
})();
