/* 首页：全国路线图和可筛选的路线列表。路线数据由 工具/打包网站版.py 写进 routes.js。
   先出列表，再下载底图：网慢时先能找路线，底图没下载成功列表也照样能用 */
(function () {
  "use strict";
  const L = window.全部路线, 全国层 = window.全国层, 概项 = 全国层.概项, 本地 = location.protocol === "file:";
  const 造 = (名, 性, ...子) => { const e = document.createElement(名); for (const [k, v] of Object.entries(性 || {})) { if (v === null || v === false || v === undefined) continue; if (k === "点") e.addEventListener("click", v); else if (k === "class") e.className = v; else e.setAttribute(k, v === true ? "" : v); } e.append(...子.flat(9).filter(x => x !== null && x !== undefined && x !== false)); return e; };
  const 址 = r => r.号 + (本地 ? "/index.html" : "/");
  const 类天 = r => r.天 <= 1 ? "当天" : r.天 <= 4 ? "2–4 天" : "5 天以上";
  /* 从机场去：r.奥 = [坐车几小时（不停车）, 要不要先飞] */
  const 奥类 = ["坐车半天", "坐车更久", "先坐飞机"], 类奥 = r => !r.奥 ? "" : r.奥[1] ? 奥类[2] : Math.round(r.奥[0]) <= 5 ? 奥类[0] : 奥类[1];
  const 奥字 = r => { if (!r.奥) return null; const h = r.奥[0], t = h < .95 ? `${Math.max(1, Math.round(h * 6)) * 10} 分钟` : `${Math.round(h)} 小时`; return r.奥[1] ? `从${r.奥[2]}飞，再坐车约 ${t}` : `从${r.奥[2]}坐车约 ${t}`; };
  /* 适合的月份：“5–6 月、9–10 月”变成 5、6、9、10；全年都行的给 null */
  const 月集 = r => { const 出 = new Set(); for (const m of (r.月 || "").matchAll(/(\d+)(?:[–-](\d+))? ?月/g)) for (let i = +m[1]; i <= +(m[2] || m[1]); i++) 出.add(String(i)); return /全年/.test(r.月) || !出.size ? null : 出; };
  L.forEach(r => { r.月们 = 月集(r); });

  /* ---------- 地图 ---------- */
  const 空 = [], 盒 = document.getElementById("图盒"), 地卡 = 造("div", { class: "地卡", hidden: true, role: "status" });
  const 填 = 员 => 全国层.填卡(地卡, 员, 址, () => 图.选中(null));
  let C = null, 图 = null, 国 = null;
  function 装图() {
    C = window.总图数据;
    图 = new window.徒步地图(盒, { 总图: true, 宽: C.宽, 高: C.高, 投影: C.投影, 米每像素: C.米每像素, 尺: 1, 精度: C.精度, 主线: [[0, 0, 0], [1, 1, 1]], 全长: 1, 分天: 空, 地点: 空, 山峰: 空, 地名: 空, 林: 空, 居: 空, 冰: 空, 湖: 空, 河: 空, 溪: 空, 大路: 空, 小路: 空, 步道: 空, 等高线: 空, 等高注记: 空 }, null, { 当选中: () => 填(null) });
    盒.append(地卡); 图.装钮(null, () => { 图.选中(null); 图.看全国(); });
    国 = new 全国层(图, C, L, { 根: "assets/kg/", 址, 当选: 填 }); 图.接国(国); window.图 = 图;
    图钮.textContent = `把全国地图也存下来（约 ${C.兆 || 15} MB）`; 图钮.hidden = false; 刷图(false);
  }
  function 载图() {
    盒.replaceChildren(); const e = 造("script", { src: window.底图数据 });
    const 败 = 错 => { if (错) console.error(错); e.remove(); 图 = 国 = null; 盒.replaceChildren(造("div", { class: "图败" }, 造("p", null, "全国地图没下载成功，路线列表照常能用。"), 造("button", { type: "button", class: "钮", 点: 载图 }, "再试一次"))); };
    e.onload = () => { try { 装图(); } catch (错) { 败(错); } }; e.onerror = () => 败(); document.head.append(e);
  }
  function 看几条(组, 动) {
    if (!组.length || 组.length === L.length) return 图.看全国(动);
    const x = 组.map(r => r.起[0]), y = 组.map(r => r.起[1]), a = Math.min(...x), b = Math.max(...x), c = Math.min(...y), d = Math.max(...y);
    图.跟随 = null; 图.飞((a + b) / 2, (c + d) / 2, Math.min((图.w - 120) / Math.max(60, b - a), (图.h - 120) / Math.max(60, d - c), 4), 动);
  }
  /* 列表变了，地图上的圆点跟着变 */
  function 刷图(动) { if (!图) return; 图.选中(null); 图.刷底(); 看几条(现, 动); }

  /* ---------- 列表 ---------- */
  const 记 = "gehike-找", 初 = { 天: "", 难: "", 安: "", 地: "", 奥: "", 月: "", 排: "", 边: false, 字: "" }, 选 = { ...初 };
  /* 从路线页回来时，恢复上次的条件。微信或无痕模式不让存，就当没有 */
  try { const 旧 = JSON.parse(sessionStorage.getItem(记)) || {}; for (const k in 初) if (typeof 旧[k] === typeof 初[k]) 选[k] = 旧[k]; } catch {}
  const 地区序 = [...new Set(L.map(r => r.地))];
  /* 排法：[名字, 按什么排]。同样大小的保持原来的顺序 */
  const 排法 = [["按地区", null], ["离机场近的在前", r => r.奥 ? (r.奥[1] ? 100 : 0) + r.奥[0] : 999], ["天数少的在前", r => r.天], ["路程短的在前", r => r.公里], ["爬升少的在前", r => r.升], ["最高点低的在前", r => r.高]];
  const 列 = 造("div", { class: "路线表" }), 计 = 造("p", { class: "计", role: "status" });
  const 安叫 = window.安全叫, 安钮 = a => 造("span", { class: "级 级" + a }, `${a}级 ${a === "丁" ? "强烈建议请向导" : 安叫[a]}`);      /* 丁级的全称太长，列表里只写要做什么 */
  const 行 = new Map(L.map(r => [r, 造("a", { class: "路线", href: 址(r) }, 造("span", { class: "路名" }, r.名, 造("span", { class: "外" }, 造("span", { lang: "ka" }, r.俄), " / ", 造("span", { lang: "en" }, r.英))),
    造("span", { class: "路数" }, 概项(r).filter(t => t !== r.难).map((t, i) => [i ? "，" : null, 造("span", null, t)])), 造("span", { class: "路注" }, 安钮(r.安), 造("b", null, r.难), r.月 ? 造("span", null, r.月) : null, 造("span", { class: "在地" }, r.地), 奥字(r) ? 造("span", null, 奥字(r)) : null, r.边境 ? 造("span", { class: "紧" }, "要边境许可") : null, r.警 ? 造("span", { class: "紧" }, r.警) : null, r.无轨 ? 造("span", { class: "紧" }, "不给轨迹") : null, 造("span", { class: "已存", hidden: true }, "已存到手机")))]));
  行.forEach((e, r) => { const 亮 = v => () => { if (国) { 国.亮 = v; 图.画(); } }; e.addEventListener("pointerenter", 亮(r)); e.addEventListener("pointerleave", 亮(null)); e.addEventListener("focus", 亮(r)); e.addEventListener("blur", 亮(null)); });
  const 净 = s => s.toLowerCase().replace(/[ёöüөңү]/g, c => ({ ё: "е", ö: "o", ü: "u", ө: "о", ң: "н", ү: "у" }[c])).replace(/[\s\-–—ь']/g, "").replace(/к[оуе]/g, "ко").replace(/k[oue]/g, "ko").replace(/ng/g, "n");      // 湖名 Көл、Куль、Kul、Köl 拼法不一，搜哪种都能找到
  L.forEach(r => { r.搜 = 净([r.名, r.俄, r.英, r.地, r.别 || ""].join("|")); });
  /* 整句找不到时，拆成几个词，每个词都要有 */
  function 搜法(字) {
    const 全 = 净(字); if (!全) return () => true; if (L.some(r => r.搜.includes(全))) return r => r.搜.includes(全);
    const 词 = 字.split(/[\s,，、]+/).map(净).filter(Boolean); return r => 词.every(w => r.搜.includes(w));
  }
  let 现 = L; const 同步 = [];
  function 刷(动图 = true) {
    const 中 = 搜法(选.字), 键 = (排法.find(q => q[0] === 选.排) || 排法[0])[1], 组 = (题, 们) => 们.length ? 造("section", null, 题 ? 造("h2", null, 题, 造("small", null, `${们.length} 条`)) : null, 们.map(r => 行.get(r))) : null;
    现 = L.filter(r => (!选.天 || 类天(r) === 选.天) && (!选.难 || r.难 === 选.难) && (!选.安 || r.安 + "级" === 选.安) && (!选.地 || r.地 === 选.地) && (!选.奥 || 类奥(r) === 选.奥) && (!选.月 || !r.月们 || r.月们.has(选.月)) && (!选.边 || !r.边境) && 中(r));
    L.forEach(r => { r.藏 = !现.includes(r); });
    const 序 = 键 ? 现.slice().sort((a, b) => 键(a) - 键(b)) : 现;
    列.classList.toggle("平", !!键); 列.replaceChildren(...(!键 ? 地区序.map(g => 组(g, 序.filter(r => r.地 === g))) : 选.排 === 排法[1][0] ? 奥类.map(g => 组(g, 序.filter(r => 类奥(r) === g))).concat(组("", 序.filter(r => !r.奥))) : [组("", 序)]).filter(Boolean));
    计.textContent = 现.length === L.length ? `共 ${L.length} 条路线` : 现.length ? `筛出 ${现.length} 条` : "没有符合的路线，放宽一个条件试试。";
    const 选了 = 已选(); 筛钮.textContent = 选了.length ? `筛选（${选了.length} 项）` : "筛选"; 筛钮.classList.toggle("有", !!选了.length); 选字.textContent = 选了.join("、"); 清钮.hidden = !选了.length && !选.字; 同步.forEach(f => f()); 存钮文();
    try { sessionStorage.setItem(记, JSON.stringify(选)); } catch {}
    if (动图) 刷图(true);
  }
  const 组钮 = (名, 键, 项) => { const 钮们 = 项.map(v => 造("button", { type: "button", 点: () => { 选[键] = 选[键] === v ? "" : v; 刷(); } }, v)); 同步.push(() => 钮们.forEach(b => b.setAttribute("aria-pressed", b.textContent === 选[键]))); return 造("div", { class: "筛", role: "group", "aria-label": 名 }, 造("span", null, 名), 钮们); };
  const 选单 = (名, 键, 项) => { const e = 造("select", { id: 键 + "单" }, 项.map(([值, 字]) => 造("option", { value: 值 }, 字))); e.addEventListener("change", () => { 选[键] = e.value; 刷(键 !== "排"); }); 同步.push(() => { e.value = 选[键]; }); return 造("label", { class: "单", for: 键 + "单" }, 造("span", null, 名), e); };
  const 难序 = ["容易", "中等", "较难", "很难"].filter(v => L.some(r => r.难 === v));
  const 搜框 = 造("input", { type: "search", id: "搜", placeholder: "如 卡兹别克、გერგეტი、Gergeti", autocomplete: "off" }), 搜了 = () => { if (选.字 !== 搜框.value) { 选.字 = 搜框.value; 刷(); } };
  搜框.addEventListener("input", e => { if (!e.isComposing) 搜了(); }); 搜框.addEventListener("compositionend", 搜了);      /* 拼音还没选好字时先不搜 */
  同步.push(() => { if (搜框.value !== 选.字) 搜框.value = 选.字; });
  const 边框 = 造("input", { type: "checkbox" }); 边框.addEventListener("change", () => { 选.边 = 边框.checked; 刷(); }); 同步.push(() => { 边框.checked = 选.边; });
  const 清钮 = 造("button", { type: "button", class: "链 清除", hidden: true, 点: () => { Object.assign(选, 初); 刷(); } }, "清除条件");
  /* 条件平时收着，只露搜索框和“筛选”按钮；选了几项写在按钮上，选了什么写在条数旁边。展开没展开不用记 */
  const 已选 = () => [选.天, 选.安, 选.难, 选.奥 && (选.奥 === 奥类[2] ? 选.奥 : "从机场" + 选.奥), 选.地, 选.月 && 选.月 + " 月去", 选.排, 选.边 && "不用边境许可"].filter(Boolean);
  const 选字 = 造("span", { class: "选字" }), 筛钮 = 造("button", { type: "button", class: "钮 筛钮", "aria-expanded": "false", "aria-controls": "筛选", 点: () => { 筛板.hidden = !筛板.hidden; 筛钮.setAttribute("aria-expanded", !筛板.hidden); } }, "筛选");
  const 筛板 = 造("div", { class: "筛选", id: "筛选", hidden: true }, 组钮("天数", "天", ["当天", "2–4 天", "5 天以上"]), 组钮("安全", "安", Object.keys(安叫).map(a => a + "级")), 组钮("难度", "难", 难序), 组钮("从机场", "奥", 奥类), 组钮("地区", "地", 地区序),
    造("div", { class: "单们" }, 选单("月份", "月", [["", "哪个月都行"], ...Array.from({ length: 12 }, (_, i) => [String(i + 1), `${i + 1} 月去`])]), 选单("排序", "排", 排法.map(([名], i) => [i ? 名 : "", 名]))), 造("label", { class: "勾" }, 边框, "只看不用边境许可的"),
    造("p", { class: "提示" }, "从机场坐车的时间按不停车算，等车和换车另算。5 小时以内算半天。"));

  /* ---------- 存到手机：只在网址版可用 ---------- */
  const 能存 = !本地 && "serviceWorker" in navigator && "caches" in window, 存钮 = 造("button", { type: "button", class: "钮" }), 新钮 = 造("button", { type: "button", class: "钮", hidden: true }), 图钮 = 造("button", { type: "button", class: "钮", hidden: true }), 存况 = 造("p", { class: "计", role: "status" });
  const 库 = () => caches.open("gehike-routes"), 有 = async (c, u) => !!(await c.match(u, { ignoreSearch: true })), 兆 = 组 => { const m = 组.reduce((v, r) => v + r.大, 0) / 1024; return m < 10 ? m.toFixed(1) : Math.round(m); };
  function 存钮文() { 存钮.textContent = `把这 ${现.length} 条都存到手机（约 ${兆(现)} MB）`; 存钮.disabled = !现.length; }
  /* 标出存过的；存的内容和网站现在的不一样，就提示更新 */
  let 旧存 = [];
  async function 查存() {
    const c = await 库(); 旧存 = [];
    for (const r of L) {
      let 文 = ""; const u = new URL(r.号 + "/", location.href).href, h = await c.match(u), 注 = 行.get(r).querySelector(".已存"), 存了 = !!h && await 有(c, u + "relief.webp") && await 有(c, u + "data.js") && await 有(c, u + "text.js") && (!(文 = await h.text()).includes("geo.js?v=") || await 有(c, u + "geo.js")); 注.hidden = !存了; if (!存了) continue;      /* 以前存的页面没有 geo.js，照样算存过 */
      const 旧 = !!r.版 && ["data.js", "text.js", "relief.webp", "geo.js"].map(f => 文.split(f + "?v=")[1]?.slice(0, 4)).join("") !== r.版; 注.textContent = 旧 ? "已存到手机，网站上有更新" : "已存到手机"; if (旧) 旧存.push(r);
    }
    新钮.hidden = !旧存.length; 新钮.textContent = `更新存过的 ${旧存.length} 条（约 ${兆(旧存)} MB）`;
  }
  async function 存一批(组) {
    存钮.disabled = 新钮.disabled = true; const c = await 库(); let n = 0, 败 = 0; navigator.storage?.persist?.().catch(() => {});      /* 请浏览器别自动清掉 */
    for (const r of 组) {
      存况.textContent = `正在存 ${++n} / ${组.length}：${r.名}`; const b = new URL(r.号 + "/", location.href).href;
      try { const h = await (await fetch(b, { cache: "no-cache" })).text(), 文 = JSON.parse(/window\.网站版 = (\{.*?\});/.exec(h)[1]).文件; for (const f of 文) if (f === "./" || !(await c.match(b + f))) await c.add(f === "./" ? b : b + f); } catch { 败++; }
    }
    存况.textContent = 败 ? `存好 ${组.length - 败} 条，${败} 条没存上。检查网络后再点一次。` : `${组.length} 条都存好了，断网也能打开。`; 存钮.disabled = 新钮.disabled = false; 查存();
  }
  存钮.addEventListener("click", () => 存一批(现.slice())); 新钮.addEventListener("click", () => 存一批(旧存.slice()));
  图钮.addEventListener("click", async () => {
    图钮.disabled = true; const c = await 库(), 尾 = "?v=" + C.版, 单 = [...[9, 10, 11].flatMap(z => C.层[z].map(k => `${z}/${k}.webp`)), ...C.格.map(k => `v/${k}.js`)].map(f => new URL("assets/kg/" + f + 尾, location.href).href); let n = 0, 败 = 0;
    const 干 = async () => { for (let u; (u = 单.shift());) { try { if (!(await c.match(u))) await c.add(u); } catch { 败++; } 存况.textContent = `正在存全国地图 ${++n} / ${总}`; } }, 总 = 单.length;
    await Promise.all([1, 2, 3, 4, 5, 6].map(干)); 存况.textContent = 败 ? `全国地图有 ${败} 块没存上。检查网络后再点一次。` : "全国地图存好了，断网也能拖到任何地方看。"; 图钮.disabled = false;
  });

  document.getElementById("正文").replaceChildren(
    造("header", null, 造("h1", null, "格鲁吉亚徒步"), 造("p", { class: "外名" }, 造("span", { lang: "ka" }, "საქართველოს საფეხმავლო მარშრუტები"), 造("span", { lang: "en" }, "Hiking routes of Georgia")),
      造("p", { class: "短句" }, `${L.length} 条路线，每条都有可拖动的地图、走法和交通。地名附格鲁吉亚语和英语，方便看路牌。`), 造("p", { class: "提示" }, "地图上的数字是那一带的路线数，点一下放大，点红点看路线。"),
      造("p", { class: "另看" }, 造("a", { href: "prepare" + (本地 ? "/index.html" : "/") }, "行前准备：签证、许可、现金、电话卡"),
        造("span", { class: "国们" }, "别的国家：", [{"名": "吉尔吉斯徒步", "址": "../"}, {"名": "塔吉克斯坦徒步", "址": "../tajikistan/"}].map(q => 造("a", { href: q.址 + (本地 ? "index.html" : "") }, q.名))))),
    造("div", { class: "找行" }, 造("label", { class: "搜", for: "搜" }, 造("span", null, "找路线"), 搜框), 筛钮), 筛板,
    造("div", { class: "计行" }, 计, 选字, 清钮), 造("details", { class: "级说" }, 造("summary", null, "安全等级是什么意思"), 造("ul", null, Object.entries(安叫).map(([a, 话]) => 造("li", null, 造("b", null, a + "级"), "：" + 话 + "。" ))), 造("p", null, "等级只按公开资料和地图评，看冰川、没有桥的大河、海拔、坡度、天数和资料多少，没有实地走过。甲级也会遇到坏天气和涨水，出发前仍要问当地人。")),
    列,
    ...(能存 ? [造("section", { class: "先看" }, 造("h3", null, "进山前存到手机"), 造("p", null, "打开过的路线会自动存好。想一次存多条，先点上面的“筛选”挑好，再点这里。苹果手机要先用 Safari“添加到主屏幕”，再从桌面图标进来存。"), 新钮, " ", 存钮, " ", 图钮, 存况)]
      : 本地 ? [] : [造("section", { class: "先看" }, 造("h3", null, "进山前存到手机"), 造("p", null, /MicroMessenger/i.test(navigator.userAgent) ? "微信里存不了，要换到浏览器：点右上角“…”，选“在浏览器打开”。苹果手机再点“分享”，选“添加到主屏幕”，从桌面图标进来，这里就会有存的按钮。" : "这个浏览器存不了。苹果手机请用 Safari，安卓手机请用 Chrome 打开。"))]),
    造("p", { class: "尾" }, "所有路线都没有实地走过，线路来自开放街图，坐车时间按不停车算，等车和换车另算，价格和班车会变，出发前请在当地再核对。"));
  刷(false); if (!现.length) { Object.assign(选, 初); 刷(false); }      /* 恢复的条件已经对不上任何路线，就从头来 */
  /* 从路线页点“全部路线”回来：停在刚才那一条，不用重新往下翻 */
  const 刚看 = performance.getEntriesByType?.("navigation")[0]?.type === "navigate" && 现.find(r => document.referrer === new URL(址(r), location.href).href); if (刚看) 行.get(刚看).scrollIntoView({ block: "center", behavior: "instant" });
  载图();
  if (能存) navigator.serviceWorker.register("sw.js").then(() => navigator.serviceWorker.ready).then(查存).catch(() => {});
})();
