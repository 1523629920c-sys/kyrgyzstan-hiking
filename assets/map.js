/* 离线徒步地图：拖动、滚轮/双指缩放、键盘操作、地点标记、与海拔剖面联动。
   不依赖任何外部库和在线地图。数据格式见 工具/生成地图数据.py。 */
(function () {
  "use strict";

  /* 线的颜色只写在这一处：画图、图例、全国图都用它 */
  const 色 = { 徒步: "#cf1f2e", 去: "#6a2c91", 回: "#e08a00", 别: "#d9565f", 路边: "#7d7468", 路心: "#fbe9b8", 国界: "#17302c" };
  const 墨 = "#17302c", 线红 = 色.徒步, 棕 = "150,98,48", 水蓝 = "#0b6f86";
  const 宋 = '"Source Han Serif SC","Noto Serif SC","STZhongsong","Songti SC","SimSun",serif';
  const 黑 = '"PingFang SC","HarmonyOS Sans SC","Microsoft YaHei",sans-serif';
  const 慢动 = () => !matchMedia("(prefers-reduced-motion: reduce)").matches;
  const 窄屏 = matchMedia("(max-width:640px)");
  const 夹 = (v, a, b) => Math.min(b, Math.max(a, v));

  const 形键 = ["林", "居", "冰", "湖", "河", "溪", "大路", "小路", "步道", "等高线", "等高注记"];
  const 取网 = async 址 => { const r = await fetch(址); if (!r.ok) throw new Error(址 + " " + r.status); return r; };

  /* 标记图形，24×24 画布 */
  const 图形 = {
    车站: '<rect x="5.5" y="4.5" width="13" height="12.5" rx="2.2"/><path d="M5.5 11.5h13M8.5 17v2.2M15.5 17v2.2M8.6 14.3h.01M15.4 14.3h.01"/>',
    桥: '<path d="M3.5 16.5h17M6.5 16.5V7M17.5 16.5V7M3.5 11.5C5 10.5 6 9 6.5 7c2 5.5 9 5.5 11 0 .5 2 1.500 3.500 3 4.500"/>',
    水源: '<path d="M12 4c3.200 4.200 5.200 6.900 5.200 9.600a5.200 5.200 0 0 1-10.400 0C6.800 10.900 8.800 8.200 12 4z"/>',
    营地: '<path d="M12 5.500 4 18.500h16zM12 11.500l-3.200 7M12 11.500l3.200 7"/>',
    瀑布: '<path d="M4 6h9c2 0 3 1 3 3v10M8 6.500v12.500M12 6.500v12.500M20 19.500H4"/>',
    垭口: '<path d="M3 18c3-1 4-11 6-11 1.500 0 1.800 5 3 5s1.500-5 3-5c2 0 3 10 6 11"/>',
    温泉: '<path d="M4.500 14.500c0 3 3.400 4.500 7.500 4.500s7.500-1.500 7.500-4.500M8 13c-1.300-2 1.300-3 0-5M12 12.500c-1.300-2.300 1.300-3.700 0-6.500M16 13c-1.300-2 1.300-3 0-5"/>',
    路线: '<path d="M6 19c0-4 5-3 5-6.500S6 9 8.500 6.500 15 5 18 4.500"/><circle cx="6" cy="19" r="1.300"/><circle cx="18.500" cy="4.500" r="1.300"/>',
    休息: '<path d="M4 9.5h16M7.5 9.5 5.5 18M16.5 9.5l2 8.5M3 14h18"/>',
    取水: '<path d="M6.5 5h11l-1.4 14.500H7.900zM7.200 11.500c1.600-1.400 3.200 1.400 4.800 0s3.200 1.400 4.800 0"/>',
    过河: '<path d="M3 14.500c2-1.800 4-1.800 6 0s4 1.800 6 0 4-1.800 6 0M3 19c2-1.800 4-1.800 6 0s4 1.800 6 0 4-1.800 6 0M12 3.500v6.500M9 7.300l3 2.900 3-2.900"/>',
    扎营: '<path d="M12 5.500 4 18.500h16z" stroke-dasharray="3.200 2.900"/>',
    补给: '<path d="M4 9.500h16l-1.800 9.500H5.800zM8 9.500l3-5M16 9.500l-3-5"/>'
  };
  /* 图层开关：[键, 名字, 图标类别, 哪些类别归它管] */
  const 图层 = [["营地", "露营地（图上标注）", "营地", ["营地"]], ["扎营", "平地（推算，可扎营）", "扎营", ["扎营"]], ["取水", "取水点和山泉", "取水", ["取水", "水源"]], ["过河", "过河处和桥", "过河", ["过河", "桥"]],
    ["补给", "小店、餐馆、歇脚点", "补给", ["补给", "休息"]], ["公里", "沿路公里数", "", []], ["行车", "从奥什来回的车路", "", []], ["线名", "河和小路的名字", "", []]];
  const 层归 = {}; for (const [键, , , 类们] of 图层) for (const v of 类们) 层归[v] = 键;
  /* 缩得很小时，这些点画成小圆点，点得到，但不挤 */
  const 点色 = { 营地: "#2c5f3f", 扎营: "#fff", 取水: "#1f8fb0", 水源: "#0b6f86", 过河: "#b4560a", 桥: 墨, 补给: "#7a4a1c", 休息: "#7a4a1c" };

  /* 从奥什来回的行车线：去是紫色，回是橙色。走同一条路时叠在一起，紫在中间、橙在两边 */
  const 车色 = 色;

  /* 几何小工具。整个函数会原样抄进后台线程，所以里面不能用外面的东西 */
  function 几何() {
  function 解线(o, u) {
    const n = o.length >> 1, p = new Float32Array(o.length);
    let x = 0, y = 0;
    for (let i = 0; i < n; i++) { x += o[2 * i]; y += o[2 * i + 1]; p[2 * i] = x / u; p[2 * i + 1] = y / u; }
    return p;
  }
  function 外框(p) {
    let a = 1e9, b = 1e9, c = -1e9, d = -1e9;
    for (let i = 0; i < p.length; i += 2) { a = Math.min(a, p[i]); c = Math.max(c, p[i]); b = Math.min(b, p[i + 1]); d = Math.max(d, p[i + 1]); }
    return [a, b, c, d];
  }
  /* 把很多条线按位置分成小块，每帧只画看得见的块 */
  function 并块(块, p) {
    const 边 = 240, f = 外框(p), k = ((f[0] + f[2]) / 2 / 边 | 0) + "," + ((f[1] + f[3]) / 2 / 边 | 0);
    let b = 块.get(k);
    if (!b) 块.set(k, b = { 路: new Path2D(), 框: f.slice() });
    b.路.moveTo(p[0], p[1]);
    for (let i = 2; i < p.length; i += 2) b.路.lineTo(p[i], p[i + 1]);
    const g = b.框; g[0] = Math.min(g[0], f[0]); g[1] = Math.min(g[1], f[1]); g[2] = Math.max(g[2], f[2]); g[3] = Math.max(g[3], f[3]);
  }
  function 面块(组, u) {
    return 组.map(环组 => {
      const 路 = new Path2D(), g = [1e9, 1e9, -1e9, -1e9];
      for (const o of 环组) {
        const p = 解线(o, u), f = 外框(p);
        路.moveTo(p[0], p[1]);
        for (let i = 2; i < p.length; i += 2) 路.lineTo(p[i], p[i + 1]);
        路.closePath();
        g[0] = Math.min(g[0], f[0]); g[1] = Math.min(g[1], f[1]); g[2] = Math.max(g[2], f[2]); g[3] = Math.max(g[3], f[3]);
      }
      return { 路, 框: g };
    });
  }
  return { 解线, 外框, 并块, 面块 };
  }
  const { 解线, 外框 } = 几何();

  /* ---------- 画底图：地形、森林、等高线、河、路 ----------
     画一张要几百毫秒，放在后台线程里画，手指拖动时就不会卡。整个函数会原样抄进后台线程，里面不能用外面的东西。
     浏览器不支持、或者双击本机文件打开时，就在页面里跑同一份代码，一点一点画。
     收到：基、形（geo.js）、图（路线地形）、国、国底、块、格、丢、画、停、还；送回：形好、图好、国底好、块好、格好、画好，或者 坏 */
  function 底图工(几何, 棕, { 回, 造布, 交布, 缩图, 解图, 歇会 }) {
    const { 解线, 外框, 并块, 面块 } = 几何(), 夹 = (v, a, b) => Math.min(b, Math.max(a, v)), 格边 = 128;
    let d = null, 色 = null, 形 = null, 层 = null, 建 = null, 图 = null, 羽 = null, 国 = null, 活 = null, 排着 = false, 备 = null; const 块们 = new Map(), 格们 = new Map();
    const 读 = 文 => new TextDecoder().decode(文), 分块 = 线组 => { const 块 = new Map(); for (const p of 线组) 并块(块, p); return [...块.values()]; };

    function* 建层() {
      const u = d.精度, 粗距 = d.粗距 || 500, 新 = {}, 线 = function* (键, 组们) { const 块 = new Map(); for (const o of 组们) { 并块(块, 解线(o, u)); yield; } 新[键] = [...块.values()]; };
      for (const 键 of ["林", "居", "冰", "湖"]) { 新[键] = []; for (const 环组 of 形[键]) { 新[键].push(...面块([环组], u)); yield; } }
      for (const 键 of ["河", "溪", "大路", "小路", "步道"]) yield* 线(键, 形[键]);
      yield* 线("细线", 形.等高线.filter(l => l[0] % 粗距).flatMap(l => l[1])); yield* 线("粗线", 形.等高线.filter(l => l[0] % 粗距 === 0).flatMap(l => l[1]));
      层 = 新; 形 = null;
    }
    /* 路线地图的四边慢慢变透明，和全国底图接起来看不出方框 */
    const 羽化 = () => 羽 ||= (() => {
      const w = 图.width, h = 图.height, 布 = 造布(w, h), c = 布.getContext("2d"), 缘 = Math.min(w, h) * .05;
      c.drawImage(图, 0, 0); c.globalCompositeOperation = "destination-out";
      for (const [x0, y0, x1, y1, r] of [[0, 0, 缘, 0, [0, 0, 缘, h]], [w, 0, w - 缘, 0, [w - 缘, 0, 缘, h]], [0, 0, 0, 缘, [0, 0, w, 缘]], [0, h, 0, h - 缘, [0, h - 缘, w, 缘]]]) {
        const q = c.createLinearGradient(x0, y0, x1, y1); q.addColorStop(0, "#000"); q.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = q; c.fillRect(...r);
      }
      return 布;
    })();

    /* 要：{ 次, x, y, k, w, h, 比, 原小, 详, 窗（要画全国底图时，看得见的范围）, 目（全国地形用到第几级）, 藏（首页筛掉的路线） } */
    function* 画底步(要) {
      const { x, y, k, w, h, 比, 详, 窗 } = 要;
      if (形 && !层) { 建 ||= 建层(); while (!建.next().done) yield; 建 = null; }      /* 中途来了新的活，下次接着建，不从头来 */
      const 布 = 备 || 造布(1, 1); 备 = 布; 布.width = Math.round(w * 比); 布.height = Math.round(h * 比);      /* 设一次宽就清空，上次画到一半的裁剪也清掉 */
      const c = 布.getContext("2d", { alpha: false }), 左 = x - w / 2 / k, 上 = y - h / 2 / k, 右 = x + w / 2 / k, 下 = y + h / 2 / k;
      const 见 = f => f[2] >= 左 && f[0] <= 右 && f[3] >= 上 && f[1] <= 下;
      const 描 = function* (块, 色, 粗, 虚) { c.strokeStyle = 色; c.lineWidth = 粗 / k; c.setLineDash(虚 ? 虚.map(v => v / k) : []); for (const b of 块) if (见(b.框)) { c.stroke(b.路); yield; } };
      const 填 = function* (块, 色) { c.fillStyle = 色; for (const b of 块) if (见(b.框)) { c.fill(b.路, "evenodd"); yield; } };
      c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = 国 ? "#dde5e3" : "#e4ebe4"; c.fillRect(0, 0, 布.width, 布.height);
      c.setTransform(比 * k, 0, 0, 比 * k, -左 * k * 比, -上 * k * 比);
      c.lineJoin = c.lineCap = "round"; c.imageSmoothingQuality = "high";
      const 图好 = !!图; if (窗) { 画形(c, 窗, 要.目); yield; }
      if (图 && !d.总图) { c.globalAlpha = 国 ? 夹((k / 要.原小 - .55) / .3, 0, 1) : 1; if (c.globalAlpha > 0) c.drawImage(窗 ? 羽化() : 图, 0, 0, d.宽, d.高); c.globalAlpha = 1; yield; }
      if (窗) {
        c.save(); if (详) { const p = new Path2D(); p.rect(左, 上, 右 - 左, 下 - 上); p.rect(0, 0, d.宽, d.高); c.clip(p, "evenodd"); }
        yield* 画物(c, 窗, k); 画线(c, k, 要.藏); c.restore(); yield;
      }
      if (详 && 层) { c.save(); if (窗) { c.beginPath(); c.rect(0, 0, d.宽, d.高); c.clip(); }
      c.globalCompositeOperation = "multiply";
      yield* 填(层.林, "#b9d3ac"); yield* 填(层.居, "#e6ddd6"); yield* 填(层.冰, "#dcf0f7");
      c.globalCompositeOperation = "source-over";
      yield* 描(层.细线, `rgba(${棕},${夹(.16 + k * .09, .16, .42)})`, k < 1 ? .5 : .7);
      yield* 描(层.粗线, `rgba(${棕},${夹(.4 + k * .08, .4, .7)})`, k < 1 ? .8 : 1.15);
      if (k * d.尺 > .7) yield* 描(层.溪, "rgba(38,140,163,.75)", 夹(k * .55, .6, 1.4));
      yield* 描(层.河, "#2b91a8", 夹(k * .9, 1.1, 3));
      yield* 填(层.湖, "#3fb0bd"); yield* 描(层.湖, "#0f7f93", 1);
      yield* 描(层.步道, "rgba(60,70,66,.75)", 夹(k * .6, .7, 1.4), [4, 3]);
      yield* 描(层.小路, "rgba(255,255,255,.85)", 夹(k * 1.3, 1.6, 4)); yield* 描(层.小路, "rgba(96,92,84,.8)", 夹(k * .6, .8, 1.6), [7, 2.5]);
      yield* 描(层.大路, 色.路边, 夹(k * 2, 2.4, 6)); yield* 描(层.大路, "#fbf3dc", 夹(k * 1.3, 1.3, 4.2)); c.restore(); }
      备 = 交布(布, { 类: "画好", 次: 要.次, 图好 });
    }

    /* ---------- 全国：地形、河、路、等高线、国界、其他路线 ---------- */
    const 换 = c => c.transform(国.s, 0, 0, 国.s, 国.ox, 国.oy);
    function 解格(d, x0, y0) {
      const U = 32, 加 = (p, o, 闭) => { let x = 0, y = 0; for (let i = 0; i < o.length; i += 2) { x += o[i]; y += o[i + 1]; i ? p.lineTo(x0 + x / U, y0 + y / U) : p.moveTo(x0 + x / U, y0 + y / U); } if (闭) p.closePath(); };
      const 出 = {};
      for (const k of ["大", "路", "街", "土", "径", "河", "溪", "岸"]) if (d[k]) { 出[k] = new Path2D(); for (const o of d[k]) 加(出[k], o); }
      if (d.湖) 出.湖 = d.湖.map(组 => { const p = new Path2D(); for (const o of 组) 加(p, o, true); return p; });      /* 一湖一条路径：图上有重叠的水面，合在一起填色会互相抵消 */
      for (const [L, 线] of d.等 || []) { const k = L % 1000 ? "细" : "粗"; 出[k] ||= new Path2D(); for (const o of 线) 加(出[k], o); }
      return 出;
    }
    function 画形(c, [a, b, d, e], 目) {
      c.save(); 换(c); if (国.底) c.drawImage(国.底, 0, 0, 国.宽 & ~1, 国.高 & ~1);
      for (let z = 9; z <= 目; z++) {
        const 边 = 512 >> (z - 9);
        for (let i = Math.floor(a / 边); i <= Math.floor(d / 边); i++) for (let j = Math.floor(b / 边); j <= Math.floor(e / 边); j++) { const t = 块们.get(z + "/" + i + "_" + j); if (t) c.drawImage(t, i * 边, j * 边, 边, 边); }
      }
      c.restore();
    }
    function* 画物(c, [a, b, d, e], k) {
      const g = k * 国.s, 见 = f => f[2] >= a && f[0] <= d && f[3] >= b && f[1] <= e;
      c.save(); 换(c);
      const 描 = (p, 色, 粗, 虚) => { c.strokeStyle = 色; c.lineWidth = 粗 / g; c.setLineDash(虚 ? 虚.map(v => v / g) : []); c.stroke(p); };
      const 有 = [];
      if (g < 1.1) 画粗(c, g, 见, 描);
      else {
        const 缺 = new Path2D(); let n = 0; 缺.rect(-99, -99, 1, 1);
        for (let i = Math.floor(a / 格边); i <= Math.floor(d / 格边); i++) for (let j = Math.floor(b / 格边); j <= Math.floor(e / 格边); j++) {
          const q = 格们.get(i + "_" + j); if (q) 有.push(q); else { n++; 缺.rect(i * 格边, j * 格边, 格边, 格边); }
        }
        if (n) { c.save(); c.clip(缺); 画粗(c, g, 见, 描); c.restore(); }
      }
      yield;
      const 逐 = function* (键, 色, 粗, 虚) { for (const q of 有) if (q[键]) { 描(q[键], 色, 粗, 虚); yield; } };
      if (g > 2.2) yield* 逐("细", `rgba(150,98,48,${夹(.12 + g * .025, .16, .36)})`, .6);
      if (g > 1.5) yield* 逐("粗", "rgba(150,98,48,.45)", .9);
      if (g > 4) yield* 逐("溪", "rgba(38,140,163,.6)", .8);
      yield* 逐("河", "#2b91a8", 夹(g * .35, .9, 2.4));
      c.fillStyle = "#3fb0bd"; for (const q of 有) if (q.湖) for (const p of q.湖) c.fill(p, "evenodd"); yield* 逐("岸", "#0f7f93", 1);
      if (g > 1.6) yield* 逐("径", "rgba(60,70,66,.7)", 夹(g * .14, .7, 1.3), [4, 3]);
      if (g > 2) { yield* 逐("土", "rgba(255,255,255,.7)", 夹(g * .3, 1.5, 3.4)); yield* 逐("土", "rgba(96,92,84,.75)", 夹(g * .14, .7, 1.4), [7, 2.5]); }
      if (g > 5) yield* 逐("街", "rgba(125,116,104,.55)", 1.1);
      yield* 逐("路", "#8a8174", 夹(g * .4, 1.4, 4.4)); yield* 逐("路", "#fffaf0", 夹(g * .25, .7, 3));
      yield* 逐("大", 色.路边, 夹(g * .6, 2.2, 6)); yield* 逐("大", 色.路心, 夹(g * .4, 1.2, 4.4));
      c.setLineDash([]); c.restore();
    }
    function 画粗(c, g, 见, 描) {
      const 组 = (块, 色, 粗) => { for (const b of 块) if (见(b.框)) 描(b.路, 色, 粗); };
      组(国.河, `rgba(43,145,168,${夹(.3 + g * .9, .35, .95)})`, 夹(g * 2.2, .5, 1.5));
      c.fillStyle = "#3fb0bd"; for (const b of 国.湖) if (见(b.框)) c.fill(b.路, "evenodd"); 组(国.湖, "#0f7f93", 夹(g * 2, .5, 1));
      组(国.路, 色.路边, 夹(g * 3.4, .9, 2.6)); if (g > .16) 组(国.路, 色.路心, 夹(g * 2, .5, 1.5));
    }
    /* 国界和其他路线 */
    function 画线(c, k, 藏) {
      const g = k * 国.s; c.save(); 换(c); c.lineJoin = c.lineCap = "round";
      c.strokeStyle = "rgba(23,48,44,.72)"; c.lineWidth = 1.5 / g; c.setLineDash([7 / g, 3 / g, 1.5 / g, 3 / g]); c.stroke(国.界);
      const 画 = (路, 色, 粗) => { c.strokeStyle = 色; c.lineWidth = 粗 / g; c.setLineDash([]); c.stroke(路); }, 见 = 国.线.filter(([号]) => !藏.includes(号)), 粗 = g < .2 ? 1.5 : 2.3;
      for (const [, 路] of 见) 画(路, "#fff", 粗 + 2); for (const [, 路] of 见) 画(路, 国.有本 ? 色.别 : 色.徒步, 粗);
      c.setLineDash([]); c.restore();
    }
    const 成路 = 线们 => { const p = new Path2D(); for (const o of 线们) for (let i = 0; i < o.length; i += 2) i ? p.lineTo(o[i], o[i + 1]) : p.moveTo(o[i], o[i + 1]); return p; };

    /* ---------- 收活 ---------- */
    function 走() {
      排着 = false; if (!活) return; const 止 = performance.now() + 活.时;
      do if (活.步.next().done) { 活 = null; return; } while (performance.now() < 止);
      排着 = true; 歇会(走);
    }
    const 收图 = async (m, 放) => { try { const b = await 解图(m.料); 放(b); 回({ 类: m.类 + "好", 键: m.键, ...(m.类 === "块" ? {} : 缩图(b)) }); } catch { 回({ 类: "坏", 哪: m.类, 键: m.键 }); } };
    return m => {
      if (m.类 === "基") ({ d, 色 } = m);
      else if (m.类 === "形") try { if (m.文) { const t = 读(m.文), a = t.indexOf("JSON.parse('") + 12; m.数 = JSON.parse(t.slice(a, t.lastIndexOf("')")).replace(/\\(.)/g, "$1")); } 形 = m.数; 层 = 建 = null; 回({ 类: "形好", 注记: 形.等高注记 }); } catch { 回({ 类: "坏", 哪: "形" }); }
      else if (m.类 === "图") 收图(m, b => { 图 = b; 羽 = null; });
      else if (m.类 === "国") { const { s, ox, oy, 宽, 高, 精度: u, 有本 } = m; 国 = { s, ox, oy, 宽, 高, 有本, 底: null, 湖: 面块(m.湖, u), 河: 分块(m.河.map(o => 解线(o, u))), 路: 分块(m.大路.map(o => 解线(o, u))), 界: 成路(m.国界.map(o => 解线(o, u))), 线: m.线.map(([号, o]) => [号, 成路([解线(o, u)])]) }; }
      else if (m.类 === "国底") 收图(m, b => { 国.底 = b; });
      else if (m.类 === "块") 收图(m, b => { 块们.set(m.键, b); });
      else if (m.类 === "格") try { if (m.文) { const t = 读(m.文); m.数 = JSON.parse(t.slice(t.indexOf(",") + 1, t.lastIndexOf(")"))); } const [i, j] = m.键.split("_").map(Number), x0 = i * 格边, y0 = j * 格边; 格们.set(m.键, 解格(m.数, x0, y0)); 回({ 类: "格好", 键: m.键, 名: (m.数.名 || []).map(([中, x, y, 类, 级, 原, 高]) => [中, x0 + x / 32, y0 + y / 32, 类, 级, 原, 高]) }); } catch { 回({ 类: "坏", 哪: "格", 键: m.键 }); }
      else if (m.类 === "丢") (m.哪 === "块" ? 块们 : 格们).delete(m.键);
      else if (m.类 === "停") 活 = null;
      else if (m.类 === "还") 备 = m.布;
      else if (m.类 === "画") { 活 = { 步: 画底步(m), 时: m.时 }; if (!排着) { 排着 = true; 歇会(走); } }
    };
  }
  /* 开一个后台线程；开不了就在页面里跑。收：结果送到哪；坏了：线程出错时改用页面里的 */
  function 开工(收, 坏了, 不用线程) {
    let 能 = false; try { 能 = !不用线程 && location.protocol !== "file:" && !!window.Worker && !!window.createImageBitmap && !!OffscreenCanvas.prototype.transferToImageBitmap && !!new OffscreenCanvas(1, 1).getContext("2d"); } catch { }
    if (能) try {
      const 码 = `"use strict";const 造布=(w,h)=>new OffscreenCanvas(w,h),道=new MessageChannel;let 等着=null;道.port1.onmessage=()=>{const f=等着;等着=null;f&&f()};
const 收=(${底图工})(${几何},"${棕}",{回:m=>postMessage(m),造布,解图:b=>createImageBitmap(b),歇会:f=>{等着=f;道.port2.postMessage(0)},
交布:(布,m)=>{const b=布.transferToImageBitmap();postMessage({...m,布:b},[b]);return 布},
缩图:b=>{const f=Math.min(1,1100/Math.max(b.width,b.height)),布=造布(Math.round(b.width*f),Math.round(b.height*f)),c=布.getContext("2d");c.imageSmoothingQuality="high";c.drawImage(b,0,0,布.width,布.height);return{图:布.transferToImageBitmap()}}});
onmessage=e=>收(e.data);`;
      const 址 = URL.createObjectURL(new Blob([码], { type: "text/javascript" })), w = new Worker(址); let 停了 = false;
      w.onmessage = e => { if (!停了) 收(e.data); }; w.onerror = e => { e.preventDefault && e.preventDefault(); if (停了) return; 停了 = true; w.terminate(); 坏了(); };
      return { 线程: true, 送: (m, 转) => { if (!停了) w.postMessage(m, 转 || []); } };
    } catch { }
    const 造布 = (w, h) => { const b = document.createElement("canvas"); b.width = w; b.height = h; return b; };
    const 工 = 底图工(几何, 棕, { 回: 收, 造布, 解图: async b => b, 缩图: b => ({ 图: b }), 歇会: f => requestAnimationFrame(f), 交布: (布, m) => { 收({ ...m, 布 }); return null; } });
    return { 线程: false, 送: m => 工(m) };
  }

  /* 一条长线，几千个点。每帧都原样描会很卡：按放大的倍数去掉看不出差别的点（差不到半个像素），再切成小段，只描看得见的。虚：断开的线不切，免得断点错位 */
  class 细线 {
    constructor(取点, 虚 = false) { this.取点 = 取点; this.虚 = 虚; this.存 = new Map(); }
    块(k) {
      const 级 = Math.ceil(Math.log2(k) * 2); if (this.存.has(级)) return this.存.get(级);
      const 点 = this.点 ||= Array.from(this.取点()), 容 = (.4 / 2 ** (级 / 2)) ** 2, n = 点.length, 留 = new Uint8Array(n); 留[0] = 留[n - 1] = 1;
      for (const 栈 = [[0, n - 1]]; 栈.length;) {
        const [i, j] = 栈.pop(), [ax, ay] = 点[i], dx = 点[j][0] - ax, dy = 点[j][1] - ay, 长 = dx * dx + dy * dy || 1e-12; let 最 = 容, 中 = -1;
        for (let m = i + 1; m < j; m++) { const px = 点[m][0] - ax, py = 点[m][1] - ay, t = 夹((px * dx + py * dy) / 长, 0, 1), d = (px - t * dx) ** 2 + (py - t * dy) ** 2; if (d > 最) { 最 = d; 中 = m; } }
        if (中 > 0) { 留[中] = 1; 栈.push([i, 中], [中, j]); }
      }
      const 稀 = 点.filter((_, i) => 留[i]), 块 = [], 段长 = this.虚 ? Infinity : 60;
      for (let i = 0; i < Math.max(1, 稀.length - 1); i += 段长) { const 段 = 稀.slice(i, i + 段长 + 1), 路 = new Path2D(); 段.forEach((q, m) => m ? 路.lineTo(q[0], q[1]) : 路.moveTo(q[0], q[1])); 块.push({ 路, 框: 外框(段.flatMap(q => [q[0], q[1]])) }); if (this.虚) break; }
      if (this.存.size > 6) this.存.clear(); this.存.set(级, 块); return 块;
    }
    /* 看：[左, 上, 右, 下]，看得见的范围 */
    描(c, k, 看) { for (const { 路, 框: f } of this.块(k)) if (f[2] >= 看[0] && f[0] <= 看[2] && f[3] >= 看[1] && f[1] <= 看[3]) c.stroke(路); }
  }

  class 徒步地图 {
    constructor(容器, 数据, 底图路径, 选项 = {}) {
      this.d = 数据; this.盒 = 容器; this.选 = 选项;
      this.天 = -1; this.点 = null; this.开 = null; this.帧 = 0; this.关层 = new Set(); this.圆点 = [];
      this.国 = null; this.详 = !数据.总图; this.我 = null;
      this.歇着 = !!选项.歇; this.底图路径 = 底图路径;      /* 歇着：只看攻略时地图藏起来，不画、不定位、不下载底图，等要用时 醒() */
      this.尺 = 数据.尺 || 14.1 / 数据.米每像素;   /* 折算成每像素 14 米的底图 */
      this.形有 = !!数据.总图; 数据.等高注记 ||= [];
      this.段路 = 数据.分天.map(t => new 细线(() => this.截(Math.min(t.起, t.止), Math.max(t.起, t.止))));
      /* 推：图上没有小路、按地形推算的路段，画成断开的线 */
      this.推路 = (数据.推 || []).map(([a, b]) => new 细线(() => this.截(a, b), true));
      this.全路 = new 细线(() => 数据.主线);

      this.面 = document.createElement("canvas"); this.面.className = "图面"; this.面.setAttribute("aria-hidden", "true");
      this.标层 = document.createElement("div"); this.标层.className = "标层";
      容器.append(this.面, this.标层);
      this.笔 = this.面.getContext("2d", { alpha: false });
      if (!this.歇着) this.取底图();
      this.建标记(); this.绑操作();
      this.初 = false;
      new ResizeObserver(() => this.量()).observe(容器);
      this.量();
    }

    /* 地形图片，和分开放的森林、河、等高线（数据里没带的话），要画地图时才下载 */
    取底图() {
      if (this.取着 || this.歇着) return; const 事 = []; this.开底工();
      if (!this.形有) 事.push(this.等工("形", async () => { if (!this.d.图形另放) { const o = {}; for (const k of 形键) o[k] = this.d[k]; return { 数: o }; } if (this.工.线程) { const 文 = await (await 取网(this.选.图形址)).arrayBuffer(); return { 文, 转: [文] }; } return { 数: await this.选.取图形() }; }));
      if (!this.图 && this.底图路径) 事.push(this.等工("图", () => this.取图料(this.底图路径)));
      if (!事.length) return void (this.选.当底好 && this.选.当底好()); this.取着 = true; this.缺话 = "";
      const 慢 = setTimeout(() => { this.缺话 = "地形、河流和等高线还在下载，文字可以先看。"; if (this.说条 && this.说条.hidden) this.说(""); }, 3500);
      Promise.allSettled(事).then(们 => {
        clearTimeout(慢); this.取着 = false; const 原 = this.缺话; this.缺话 = 们.some(v => v.status === "rejected") ? "地图没下载全，缺地形或河流、等高线。文字照常能看。" : "";
        if (this.说条 && (this.说条.hidden || this.说条.dataset.缺)) if (原 || this.缺话) this.说("");
        this.选.当底好 && this.选.当底好();      /* 这条路线的地图下载完了，才轮到全国底图，免得抢网速 */
      });
    }
    /* 画底图的工人：平时是后台线程 */
    开底工() {
      if (this.工) return; this.候 = {};
      this.工 = 开工(m => this.收工(m), () => { this.无线程 = true; this.工 = null; const 候 = this.候; this.画着 = null; this.形有 = false; this.图好 = false; this.图 = null; for (const k in 候) 候[k][1](new Error("后台线程")); this.取着 = false; if (this.国) { this.开底工(); this.国.交底(); } this.取底图(); }, this.无线程);
      const { 宽, 高, 总图, 精度, 粗距 } = this.d; this.工.送({ 类: "基", 色, d: { 宽, 高, 总图: !!总图, 精度, 粗距, 尺: this.尺 } });
    }
    /* 把下载来的东西交给工人，等它说好了 */
    等工(类, 取) { return new Promise((好, 坏) => { const 工 = this.工; this.候[类] = [好, 坏]; 取().then(({ 转, ...料 }) => { if (工 === this.工) 工.送({ 类, ...料 }, 转); }).catch(坏); }); }
    async 取图料(址) { if (this.工.线程) return { 料: await (await 取网(址)).blob() }; return { 料: await new Promise((好, 坏) => { const m = new Image(); m.onload = () => 好(m); m.onerror = () => 坏(new Error(址)); m.src = 址; }) }; }
    收工(m) {
      if (m.类 === "画好") {
        const 着 = this.画着; if (!着 || 着.次 !== m.次) { m.布.close ? m.布.close() : this.工.送({ 类: "还", 布: m.布 }); return; }
        const 旧 = this.存; this.画着 = null; this.存 = { 布: m.布, x: 着.x, y: 着.y, k: 着.k, w: 着.宽, h: 着.高, 比: 着.比, 图好: m.图好, 屏: [着.w, 着.h] };
        if (旧) 旧.布.close ? 旧.布.close() : this.工.送({ 类: "还", 布: 旧.布 }); return this.画();
      }
      const 类 = m.类 === "坏" ? m.哪 : m.类.replace("好", ""), 行 = m.类 !== "坏";
      if (类 === "块" || 类 === "格" || 类 === "国底") { if (this.国) this.国.收料(类, m, 行); return; }
      if (行 && 类 === "形") { this.形有 = true; this.d.等高注记 = m.注记; } if (行 && 类 === "图") { this.图 = m.图; this.图好 = true; this.羽 = null; }
      const 候 = this.候[类]; delete this.候[类]; if (候) 行 ? 候[0]() : 候[1](new Error(类)); if (行) { this.存脏 = true; this.画(); }
    }

    /* ---------- 歇和醒：只看攻略时地图完全停下，不耗电 ---------- */
    歇() {
      if (this.歇着) return; this.歇着 = true;
      cancelAnimationFrame(this.帧); cancelAnimationFrame(this.飞号); clearTimeout(this.补画); this.帧 = 0; if (this.画着) { this.画着 = null; this.存脏 = true; this.工.送({ 类: "停" }); }
      if (this.刷号) { clearTimeout(this.刷号); this.刷号 = 0; this.存脏 = true; }
      if (this.飞往) { [this.x, this.y, this.k] = this.飞往; this.飞往 = null; }      /* 正飞到一半：直接算到了 */
      if (this.守) { this.停定位(); this.说(""); }
      if (this.收层) this.收层();
    }
    醒() { if (!this.歇着) return; this.歇着 = false; this.取底图(); this.量(); this.画(); }

    /* ---------- 坐标 ---------- */
    截(a, b) {
      const l = this.d.主线, 出 = [this.在(a)];
      for (const q of l) if (q[2] > a && q[2] < b) 出.push(q);
      出.push(this.在(b)); return 出;
    }
    在(公里) {
      const l = this.d.主线; let i = 0, j = l.length - 1;
      公里 = 夹(公里, 0, l[j][2]);
      while (j - i > 1) { const m = (i + j) >> 1; l[m][2] <= 公里 ? i = m : j = m; }
      const a = l[i], b = l[j], f = (公里 - a[2]) / Math.max(1e-9, b[2] - a[2]);
      return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, 公里];
    }
    屏(x, y) { return [(x - this.x) * this.k + this.w / 2, (y - this.y) * this.k + this.h / 2]; }
    图上(sx, sy) { return [(sx - this.w / 2) / this.k + this.x, (sy - this.h / 2) / this.k + this.y]; }
    经纬(x, y) {
      const p = this.d.投影, n = 256 * 2 ** p.级;
      return [Math.atan(Math.sinh(Math.PI * (1 - 2 * (y + p.上) / n))) * 180 / Math.PI, (x + p.左) / n * 360 - 180];
    }
    经到x(lon) { const p = this.d.投影; return (lon + 180) / 360 * 256 * 2 ** p.级 - p.左; }
    纬到y(lat) { const p = this.d.投影; return (1 - Math.asinh(Math.tan(lat * Math.PI / 180)) / Math.PI) / 2 * 256 * 2 ** p.级 - p.上; }

    /* ---------- 视野 ---------- */
    量() {
      if (this.歇着) return; const w = this.盒.clientWidth, h = this.盒.clientHeight;
      if (!w || !h) return;
      if (this.重名) { this.重名 = false; this.清名(); }      /* 换了排版，名字重新选一次写在哪边 */
      this.w = w; this.h = h; this.比 = Math.min(devicePixelRatio || 1, 2.5);
      this.底比 = Math.min(this.比, Math.sqrt(12e6 / (w * h * 2.25)));   /* 苹果设备的画布有面积上限 */
      const 宽 = Math.round(w * this.比), 高 = Math.round(h * this.比), 变 = this.面.width !== 宽 || this.面.height !== 高; if (变) { this.面.width = 宽; this.面.height = 高; }
      this.小 = Math[this.d.总图 ? "min" : "max"](w / this.d.宽, h / this.d.高); this.大 = (this.d.总图 ? 20 : 9) / this.尺;
      if (!this.d.总图) {   /* 图幅太扁或太瘦时，允许露出图外的底色，也要看得到整条路线 */
        const f = 外框(new Float32Array(this.d.主线.flatMap(q => [q[0], q[1]]))), [左, 右, 上, 下] = this.留();
        this.小 = Math.min(this.小, (w - 左 - 右) / Math.max(20, f[2] - f[0]), (h - 上 - 下) / Math.max(20, f[3] - f[1]));
      }
      this.原小 = this.小;                                        /* 小于它的六成，就换成全国底图来画 */
      if (this.国) { const f = this.国.国框, s = this.国.s; this.让 = !窄屏.matches ? 64 : this.盒.closest(".新版") ? 48 : 0;   /* 宽屏的按钮竖在右边，全国图往左让一点 */ this.国小 = Math.min((w - 56 - this.让) / (f[2] - f[0]), (h - 60) / (f[3] - f[1])) / s; this.小 = Math.min(this.小, this.国小 * .9); }
      if (!this.初 && !this.跟随) { this.初 = true; this.看全程(false); }      /* 有 跟随：歇着的时候已经点过第几天，直接看那一天 */
      else if (this.初 = true, this.跟随 === "国") this.看全国(false); else if (this.跟随 === "车") this.看车(undefined, false); else if (this.跟随) this.看(...this.跟随, false); else this.定(this.x, this.y, this.k);
      if (变) { cancelAnimationFrame(this.帧); this.帧 = 0; this.画一帧(); }      /* 画布改了大小就被清空，等下一帧再画会闪一下黑（手机上滑时工具栏收起就会这样） */
    }
    定(x, y, k) {
      this.k = 夹(k, this.小, this.大);
      const a = this.w / 2 / this.k, b = this.h / 2 / this.k;
      const n = this.国, [左, 上, 宽, 高] = n ? [n.ox, n.oy, n.C.宽 * n.s, n.C.高 * n.s] : [0, 0, this.d.宽, this.d.高];
      const 限 = (v, 起, 长, 半) => { const 余 = n ? Math.max(0, 半 * .5) : 0; return 半 * 2 >= 长 + 余 * 2 ? 起 + 长 / 2 : 夹(v, 起 + 半 - 余, 起 + 长 - 半 + 余); };   /* 全国图四周允许拖出去半屏的一半，边上的路线才能拖到中间看 */
      this.x = 限(x, 左, 宽, a); this.y = 限(y, 上, 高, b);
      this.画();
    }
    /* 看全程、看某一天时四边留多宽：[左, 右, 上, 下]。手机新排版要给地图上的按钮让出地方，电脑上四边一样 */
    留() {
      const 边 = Math.min(76, this.w * .14); if (this.满 || !this.盒.closest(".新版")) return [边, 边, 边, 边];
      return this.h < 200 ? [24, 24, 56, 24] : [30, 72, 66, 46];
    }
    看(a, b, 动 = true) {
      if (a > b) [a, b] = [b, a]; this.车亮 = null; if (this.歇着) { this.跟随 = [a, b]; return; }      /* 歇着：先记下要看哪一段，醒来就看那里 */
      const f = 外框(new Float32Array(this.截(a, b).flatMap(q => [q[0], q[1]])));
      const [左, 右, 上, 下] = this.留(), 摆 = (左, 上) => { const k = Math.min((this.w - 左 - 右) / Math.max(20, f[2] - f[0]), (this.h - 上 - 下) / Math.max(20, f[3] - f[1]), 3.2 / this.尺); return [(f[0] + f[2]) / 2 + (右 - 左) / 2 / k, (f[1] + f[3]) / 2 + (下 - 上) / 2 / k, k]; };
      this.跟随 = [a, b]; let [x, y, k] = 摆(左, 上); const [例右, 例下] = this.例框 || [0, 0];
      /* 左上角的图例盖住路线了，就把路线往右或往下让，挑能看得更大的那一种 */
      if (例右 && this.截(a, b).some(q => (q[0] - x) * k + this.w / 2 < 例右 && (q[1] - y) * k + this.h / 2 < 例下)) [x, y, k] = [摆(Math.max(左, 例右), 上), 摆(左, Math.max(上, 例下))].sort((m, n) => n[2] - m[2])[0];
      if (动) this.预选(x, y, k);
      this.飞(x, y, k, 动);
    }
    /* ---------- 从奥什来回的行车线 ----------
       段：[{ 点: [[纬,经],…], 向: "去"|"回", 虚: 飞机或步行 }]；站：[{ 名, 点: [纬,经] }] */
    制车(段) {
      return 段.map(s => {
        const 点 = s.点.map(([a, o]) => [this.经到x(o), this.纬到y(a)]); return { 路: new 细线(() => 点, !!s.虚), 框: 外框(点.flat()), 向: s.向, 虚: !!s.虚 };
      });
    }
    设行车(段, 站) { this.车 = this.制车(段); this.车站 = 站.map(s => ({ 名: s.名, x: this.经到x(s.点[1]), y: this.纬到y(s.点[0]) })); this.车名 = new Set(站.map(s => s.名)); this.画(); }
    /* 段：只看这几段，其余变淡；传 null 就看奥什到步道的全程 */
    看车(段, 动 = true) {
      if (段) this.车亮 = this.制车(段); else if (段 === null) this.车亮 = null;      /* 没传就保持现在亮的，换屏幕方向时用 */
      const 框 = (this.车亮 || this.车).map(s => s.框); if (!this.车亮) 框.push(外框(new Float32Array(this.d.主线.flatMap(q => [q[0], q[1]]))));
      const a = Math.min(...框.map(f => f[0])), b = Math.min(...框.map(f => f[1])), c = Math.max(...框.map(f => f[2])), d = Math.max(...框.map(f => f[3]));
      const 边 = Math.min(76, this.w * .14), [顶, 底] = 窄屏.matches ? [40, Math.min(110, this.h * .24)] : [90, 0];      /* 给按钮和说明卡片让出地方：手机上按钮在上、卡片在下，宽屏卡片在左上 */
      const k = 夹(Math.min((this.w - 2 * 边) / Math.max(20, c - a), (this.h - 2 * 边 - 顶 - 底) / Math.max(20, d - b), 1.6 / this.尺), this.小, this.大);
      this.跟随 = "车"; this.飞((a + c) / 2, (b + d) / 2 + (底 - 顶) / 2 / k, k, 动);
    }
    画车(c, k) {
      if (!this.车 || this.关层.has("行车")) return;
      const 描 = (组, 色, 粗) => { for (const s of 组) { c.strokeStyle = 色 || 车色[s.向]; c.lineWidth = 粗 / k; c.setLineDash(s.虚 ? [9 / k, 8 / k] : []); s.路.描(c, k, 看); } }, 看 = this.看见(k), 去 = this.车.filter(s => s.向 === "去"), 回 = this.车.filter(s => s.向 === "回");
      c.globalAlpha = this.车亮 ? .4 : 1; 描(this.车, "#fff", 9); 描(回, null, 6.4); 描(去, null, 3.4); c.globalAlpha = 1;
      if (this.车亮) { 描(this.车亮, "#fff", 10); 描(this.车亮, null, 5.6); }
      c.setLineDash([]);
    }
    /* 换车的地方画白圈；挤在一起的只留第一个（奥什排在最前） */
    放车站(c) {
      this.车点 = []; if (!this.车 || this.关层.has("行车")) return;
      for (const s of this.车站) {
        const [x, y] = this.屏(s.x, s.y); if (x < -260 || y < -260 || x > this.w + 260 || y > this.h + 260 || this.车点.some(q => Math.hypot(q[0] - x, q[1] - y) < 26)) continue;
        c.beginPath(); c.arc(x, y, 5, 0, 7); c.fillStyle = "#fff"; c.fill(); c.lineWidth = 2.5; c.strokeStyle = 车色.去; c.stroke();
        this.车点.push([x, y, s.名]); this.占.push([x - 6, y - 6, x + 6, y + 6]);
      }
    }
    /* 点“全程”“第几天”时：先按要去的画面把名字写在哪边一次选好，再飞过去。自己拖、自己放大时从不换边 */
    清名() { this.名位 = this.牌侧 = this.线位 = null; }
    预选(x, y, k) {
      this.清名(); if (this.k === undefined) return; const 原 = [this.x, this.y, this.k];
      [this.x, this.y, this.k] = [x, y, 夹(k, this.小, this.大)]; this.画一帧(this.虚笔 ||= document.createElement("canvas").getContext("2d")); [this.x, this.y, this.k] = 原; this.画一帧();      /* 只为选名字的位置，画在一张看不见的小画布上 */
    }
    看全程(动 = true) { this.d.总图 ? this.看全国(动) : this.看(0, this.d.全长, 动); }
    看全国(动 = true) {
      const n = this.国; if (!n || this.歇着) return; const f = n.国框; this.车亮 = null;
      this.跟随 = "国"; this.飞((f[0] + f[2]) / 2 * n.s + n.ox + this.让 / 2 / this.国小, (f[1] + f[3]) / 2 * n.s + n.oy, this.国小, 动);
    }
    /* 接上全国底图和其他路线。接上以后才能缩到比这条路线更大的范围 */
    接国(层) { this.国 = 层; this.开底工(); 层.交底(); this.存脏 = true; if (this.d.总图) this.初 = false; this.量(); this.画(); }
    刷底() { if (this.刷号) return; this.刷号 = setTimeout(() => { this.刷号 = 0; this.存脏 = true; this.画(); }, 70); }
    飞(x, y, k, 动 = true) {
      cancelAnimationFrame(this.飞号); this.飞往 = null; if (this.歇着) return;
      k = 夹(k, this.小, this.大);
      if (!动 || !慢动() || this.k === undefined) return this.定(x, y, k);
      this.飞往 = [x, y, k]; const s = { x: this.x, y: this.y, k: Math.log(this.k) }, e = Math.log(k), k0 = this.k, t0 = performance.now(), 时 = 650 + Math.min(450, Math.abs(e - s.k) * 130);
      const 步 = t => {
        const p = 夹((t - t0) / 时, 0, 1), q = p < .5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2, kk = Math.exp(s.k + (e - s.k) * q);
        const f = p < 1 && Math.abs(e - s.k) > .1 ? (1 / kk - 1 / k0) / (1 / k - 1 / k0) : q;      /* 缩放幅度大时绕着一个不动点走，不会先甩出画面 */
        this.定(s.x + (x - s.x) * f, s.y + (y - s.y) * f, kk);
        if (p < 1) this.飞号 = requestAnimationFrame(步); else this.飞往 = null;
      };
      this.飞号 = requestAnimationFrame(步);
    }
    缩(倍, sx = this.w / 2, sy = this.h / 2, 动 = false) {
      const [x, y] = this.图上(sx, sy), k = 夹(this.k * 倍, this.小, this.大);
      const nx = x - (sx - this.w / 2) / k, ny = y - (sy - this.h / 2) / k;
      this.跟随 = null;
      动 ? this.飞(nx, ny, k) : (cancelAnimationFrame(this.飞号), this.飞往 = null, this.定(nx, ny, k));
    }

    /* ---------- 操作 ---------- */
    绑操作() {
      const 指 = new Map(); let 末 = null, 动过 = 0, 速 = [0, 0], 时 = 0;      /* 指：按下的鼠标或笔；手指另走下面的触摸事件 */
      const 位 = e => { const r = this.盒.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
      const 面 = this.面, 可拖 = o => !!o.closest(".图面,.标,.群");
      const 起步 = () => { cancelAnimationFrame(this.飞号); this.飞往 = null; 速 = [0, 0]; 时 = performance.now(); this.盒.classList.add("拖动中"); };
      const 拖 = (dx, dy) => {
        const t = performance.now(), dt = Math.max(1, t - 时);
        动过 += Math.abs(dx) + Math.abs(dy); 速 = [速[0] * .6 + dx / dt * .4, 速[1] * .6 + dy / dt * .4]; 时 = t;
        if (动过 > 3) this.跟随 = null;
        this.定(this.x - dx / this.k, this.y - dy / this.k, this.k);
      };
      const 停 = (轻点, 标的, p, 鼠) => {
        this.盒.classList.remove("拖动中");
        if (轻点 && 动过 < 5) {
          if (标的 !== 面) return;                             /* 轻点标记，由标记自己处理 */
          const 近 = this.圆点.map(([x, y, i]) => [Math.hypot(x - p[0], y - p[1]), i]).filter(q => q[0] < (鼠 ? 9 : 16)).sort((a, b) => a[0] - b[0])[0];
          this.收层 && this.收层(); if (近) return this.选中(近[1]); this.选中(null); this.探(p, 鼠 ? 14 : 26, true); }
        else if (performance.now() - 时 < 60 && Math.hypot(...速) > .15 && 慢动()) {
          let t0 = performance.now(), [vx, vy] = 速;
          const 滑 = t => {
            const dt = Math.min(40, t - t0); t0 = t; vx *= .94 ** (dt / 16); vy *= .94 ** (dt / 16);
            this.定(this.x - vx * dt / this.k, this.y - vy * dt / this.k, this.k);
            if (Math.hypot(vx, vy) > .02) this.飞号 = requestAnimationFrame(滑);
          };
          this.飞号 = requestAnimationFrame(滑);
        }
      };
      /* 手指：每次都直接看屏幕上现有的手指（e.touches），不自己记数。
         以前靠记“按下、抬起”，放大时圆点会重新合并，手指按着的那个被换掉，抬起的消息就丢了，之后双指一直失灵，要刷新才好 */
      let 触 = null;
      const 量指 = e => { const [a, b] = [...e.touches].map(位); return { 号: [...e.touches].slice(0, 2).map(o => o.identifier).join(), 双: !!b, x: b ? (a[0] + b[0]) / 2 : a[0], y: b ? (a[1] + b[1]) / 2 : a[1], d: b ? Math.hypot(a[0] - b[0], a[1] - b[1]) : 0 }; };
      const 重复 = e => e.图过 || !(e.图过 = true);            /* 同一个事件，标记和地图都会收到，只算一次 */
      const 触动 = e => {
        if (重复(e)) return; if (!触 && e.touches.length < 2) return;
        const n = 量指(e), 旧 = 触; 触 = n; if (n.双) 动过 = 99;
        if (e.cancelable && 动过 > 3) e.preventDefault();
        if (!旧 || 旧.号 !== n.号) return;                      /* 手指多了或少了，从这一刻重新算起 */
        if (!n.双) return 拖(n.x - 旧.x, n.y - 旧.y);
        this.x -= (n.x - 旧.x) / this.k; this.y -= (n.y - 旧.y) / this.k; this.缩(n.d / Math.max(1, 旧.d), n.x, n.y);
      };
      const 触放 = e => {
        if (重复(e) || !触) return;
        if (e.touches.length) { 触 = 量指(e); 速 = [0, 0]; return; }
        触 = null; 停(e.type === "touchend", e.target, 位(e.changedTouches[0]), false);
      };
      this.盒.addEventListener("touchstart", e => {
        const 双 = e.touches.length > 1; 指.clear();
        if (!双 && !可拖(e.target)) { 触 = null; return; }      /* 一根手指点按钮、滚动列表，照常；两根手指不管按在哪，都缩放地图 */
        if (双 && e.cancelable) e.preventDefault();
        if (e.target !== 面) { e.target.addEventListener("touchmove", 触动, { passive: false }); for (const t of ["touchend", "touchcancel"]) e.target.addEventListener(t, 触放); }      /* 标记中途被换掉，也还收得到这根手指 */
        起步(); 动过 = 双 ? 99 : 0; 触 = 量指(e);
      }, { passive: false });
      this.盒.addEventListener("touchmove", 触动, { passive: false });
      for (const t of ["touchend", "touchcancel"]) this.盒.addEventListener(t, 触放);
      /* 鼠标和笔 */
      this.盒.addEventListener("pointerdown", e => {
        if (e.pointerType === "touch" || e.button || e.target !== 面) return;
        面.setPointerCapture(e.pointerId); 指.clear(); 指.set(e.pointerId, 位(e)); 动过 = 0; 起步();
      });
      this.盒.addEventListener("pointermove", e => {
        const p = 位(e), 旧 = 指.get(e.pointerId);
        if (!旧) { if (e.pointerType === "mouse" && e.target === 面) this.探(p); return; }
        指.set(e.pointerId, p); 拖(p[0] - 旧[0], p[1] - 旧[1]);
      });
      const 放 = e => { if (指.delete(e.pointerId)) 停(e.type === "pointerup", e.target, 位(e), e.pointerType === "mouse"); };
      this.盒.addEventListener("pointerup", 放); this.盒.addEventListener("pointercancel", 放);
      面.addEventListener("pointerleave", e => { if (e.pointerType === "mouse" && !指.size) this.报(null); });
      this.盒.addEventListener("wheel", e => {
        e.preventDefault();
        const r = this.盒.getBoundingClientRect(), d = e.deltaMode === 1 ? e.deltaY * 18 : e.deltaY;
        this.缩(Math.exp(-夹(d, -240, 240) * (e.ctrlKey ? .009 : .0021)), e.clientX - r.left, e.clientY - r.top);
      }, { passive: false });
      for (const t of ["gesturestart", "gesturechange"]) this.盒.addEventListener(t, e => e.preventDefault());   /* 不让 Safari 缩放整个网页 */
      面.addEventListener("dblclick", e => this.缩(2, ...位(e), true));
      this.盒.addEventListener("keydown", e => {
        const 移 = 90 / this.k, m = { ArrowLeft: [-移, 0], ArrowRight: [移, 0], ArrowUp: [0, -移], ArrowDown: [0, 移] }[e.key];
        if (m) { this.跟随 = null; this.飞(this.x + m[0], this.y + m[1], this.k); }
        else if (e.key === "+" || e.key === "=") this.缩(1.6, undefined, undefined, true);
        else if (e.key === "-" || e.key === "_") this.缩(1 / 1.6, undefined, undefined, true);
        else if (e.key === "0") this.看全程();
        else if (e.key === "Escape") { if (this.层框 && !this.层框.hidden) this.收层(); else if (this.满) this.退满屏(); else this.选中(null); }
        else return;
        e.preventDefault();
      });
    }
    /* 找离指针最近的路线位置 */
    探(p, 容 = 18, 点了 = false) {
      if (this.d.总图 || !this.详) return;
      const l = this.d.主线; let 最 = 容 * 容, 果 = null;
      for (let i = 1; i < l.length; i++) {
        const a = this.屏(l[i - 1][0], l[i - 1][1]), b = this.屏(l[i][0], l[i][1]);
        const vx = b[0] - a[0], vy = b[1] - a[1], n = vx * vx + vy * vy || 1e-9;
        const t = 夹(((p[0] - a[0]) * vx + (p[1] - a[1]) * vy) / n, 0, 1);
        const d = (a[0] + t * vx - p[0]) ** 2 + (a[1] + t * vy - p[1]) ** 2;
        if (d < 最) { 最 = d; 果 = l[i - 1][2] + t * (l[i][2] - l[i - 1][2]); }
      }
      this.报(果);
      if (点了 && 果 !== null && (this.d.推 || []).some(([a, b]) => 果 >= a && 果 <= b)) this.选.当点推 && this.选.当点推(果);
    }
    报(公里) { this.设点(公里); this.选.当移动 && this.选.当移动(公里); }
    设点(公里) { if (this.点 !== 公里) { this.点 = 公里; this.画(); } }
    设天(i) {
      this.天 = i; const t = this.d.分天[i];
      this.当天 = t ? new Set(this.d.地点.map((p, j) => p.公里 >= Math.min(t.起, t.止) - .06 && p.公里 <= Math.max(t.起, t.止) + .06 ? j : -1)) : null;
      this.标.forEach((b, j) => b.classList.toggle("他天", !!this.当天 && !this.当天.has(j))); this.排序(); this.画();
    }
    设层(键, 开) { 开 ? this.关层.delete(键) : this.关层.add(键); this.画(); }
    /* 谁先占地方：选中的天在前，再按级别 */
    排序() { const 地 = this.d.地点, 外 = j => this.当天 && !this.当天.has(j) ? 1 : 0; this.序 = 地.map((p, i) => i).sort((a, b) => 外(a) - 外(b) || 地[a].级 - 地[b].级 || 地[a].公里 - 地[b].公里); }

    /* ---------- 地点标记 ---------- */
    建标记() {
      this.标 = this.d.地点.map((p, i) => {
        const b = document.createElement("button");
        b.type = "button"; b.className = "标 类" + p.类 + (p.河级 === "大" || p.河级 === "疑" ? " 险" : ""); b.hidden = true; b.dataset.级 = p.级;
        b.setAttribute("aria-label", `${[p.名, p.俄, p.英].filter(Boolean).join("，")}，第 ${p.公里} 公里，海拔 ${p.海拔} 米${{ 大: "，大河，不要涉水", 疑: "，大小没查到，按大河对待，不要涉水" }[p.河级] || ""}`);
        b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${图形[p.类]}</svg>`;
        b.addEventListener("click", () => this.选中(this.开 === i ? null : i));
        this.标层.append(b); return b;
      });
      this.排序();
    }
    选中(i, 飞过去 = false) {
      this.开 = i; this.车亮 = null; if (this.国) this.国.亮 = null; if (i !== null && this.收层) this.收层();
      this.标.forEach((b, j) => b.classList.toggle("选中", j === i));
      if (i !== null && 飞过去) { const p = this.d.地点[i]; this.跟随 = null; this.飞(p.x, p.y, Math.max(this.k, 2.4 / this.尺)); }
      this.选.当选中 && this.选.当选中(i === null ? null : this.d.地点[i]);
      this.画();
    }

    /* ---------- 绘制 ---------- */
    画() { if (!this.歇着 && !this.帧 && this.w && this.k) this.帧 = requestAnimationFrame(() => { this.帧 = 0; this.画一帧(); }); }
    /* 地形、森林、等高线、道路画在一张比屏幕大一圈的缓存上，拖动时直接搬。快出圈、停下缩放、改了大小，就叫工人（见 底图工）画一张新的，画好才换上 */
    重画底() {
      const 着 = this.画着, 近 = 着 && Math.abs(this.x - 着.x) * 着.k < this.w * .6 && Math.abs(this.y - 着.y) * 着.k < this.h * .6;
      if (!this.工 || 着 && 近 && 着.k === this.k && 着.w === this.w && 着.h === this.h && 着.图好 === this.图好) return;      /* 正在画的还合用 */
      const { x, y, k, d } = this, 国 = this.国, 比 = this.底比, 宽 = Math.ceil(this.w * 1.5), 高 = Math.ceil(this.h * 1.5), 详 = !d.总图 && (!国 || k >= this.原小 * .8), 缘 = Math.min(d.宽, d.高) * .05, 左 = x - 宽 / 2 / k, 上 = y - 高 / 2 / k, 右 = x + 宽 / 2 / k, 下 = y + 高 / 2 / k;
      const 窗 = 国 && (d.总图 || !详 || 左 < 缘 || 上 < 缘 || 右 > d.宽 - 缘 || 下 > d.高 - 缘) ? 国.窗(左, 上, 右, 下) : null, 目 = 窗 ? 国.备料(窗, k, 比) : 0, 次 = this.工次 = (this.工次 || 0) + 1;
      this.存脏 = false; this.画着 = { 次, x, y, k, w: this.w, h: this.h, 宽, 高, 比, 图好: this.图好 };
      this.工.送({ 类: "画", 次, x, y, k, w: 宽, h: 高, 比, 原小: this.原小, 详, 窗, 目, 藏: 窗 ? 国.其.filter(r => r.藏).map(r => r.号) : [], 时: this.工.线程 ? 25 : this.飞往 || this.盒.classList.contains("拖动中") ? 5 : 12 });
    }
    /* 缓存盖不满屏幕时垫在下面的路线地形，四边慢慢变透明 */
    羽化() {
      if (this.羽) return this.羽;
      const 布 = document.createElement("canvas"), w = 布.width = this.图.width, h = 布.height = this.图.height, c = 布.getContext("2d"), 缘 = Math.min(w, h) * .05;
      c.drawImage(this.图, 0, 0); c.globalCompositeOperation = "destination-out";
      for (const [x0, y0, x1, y1, r] of [[0, 0, 缘, 0, [0, 0, 缘, h]], [w, 0, w - 缘, 0, [w - 缘, 0, 缘, h]], [0, 0, 0, 缘, [0, 0, w, 缘]], [0, h, 0, h - 缘, [0, h - 缘, w, 缘]]]) {
        const q = c.createLinearGradient(x0, y0, x1, y1); q.addColorStop(0, "#000"); q.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = q; c.fillRect(...r);
      }
      return this.羽 = 布;
    }
    画一帧(试 = null) {
      if (!试) this.刷例();
      const c = 试 || this.笔, k = this.k, 比 = this.比, d = this.d;
      const m = this.存; this.详 = !d.总图 && (!this.国 || k >= this.原小 * .6);
      if (!试) {
        const 偏 = m ? Math.max(Math.abs(this.x - m.x) * k / Math.max(1, (m.w - this.w) / 2), Math.abs(this.y - m.y) * k / Math.max(1, (m.h - this.h) / 2)) : 9;      /* 离缓存的边还有多远：到 1 就出圈了 */
        const 同 = m && m.k === k, 齐 = 同 && m.比 === this.底比 && m.图好 === this.图好 && m.屏[0] === this.w && m.屏[1] === this.h; clearTimeout(this.补画);
        if (m && !同) { this.画着 = null; this.补画 = setTimeout(() => this.重画底(), 110); } else if (!齐 || this.存脏 && !this.画着 || 偏 > .4) this.重画底();
        c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = this.国 ? "#dde5e3" : "#e4ebe4"; c.fillRect(0, 0, this.面.width, this.面.height);
        c.setTransform(比 * k, 0, 0, 比 * k, 比 * (this.w / 2 - this.x * k), 比 * (this.h / 2 - this.y * k));
        if (!m || m.w / m.k - this.w / k < 2 * Math.abs(this.x - m.x) || m.h / m.k - this.h / k < 2 * Math.abs(this.y - m.y)) {      /* 缓存盖不满屏幕时，先用粗的底图垫着 */
          const n = this.国; if (n && n.底好) c.drawImage(n.底, n.ox, n.oy, n.C.宽 * n.s, n.C.高 * n.s);
          if (this.图好 && this.详) c.drawImage(n ? this.羽化() : this.图, 0, 0, d.宽, d.高);
        }
        if (m) c.drawImage(m.布, m.x - m.w / 2 / m.k, m.y - m.h / 2 / m.k, m.w / m.k, m.h / m.k);
      } else c.setTransform(比 * k, 0, 0, 比 * k, 比 * (this.w / 2 - this.x * k), 比 * (this.h / 2 - this.y * k));
      c.lineJoin = c.lineCap = "round";

      if (this.国) this.国.画亮(c, k);
      this.画车(c, k);
      if (!d.总图) this.画主线(c, k);
      c.setLineDash([]); c.setTransform(比, 0, 0, 比, 0, 0);
      this.占 = [];      /* 名字只和地图上的东西比，不躲按钮和屏幕边，不然一拖就换位置 */
      if (this.详) this.画箭头(c);
      if (this.国) this.国.放群(this.占); this.放车站(c); this.放标记(c); if (this.详) this.画公里(c);       this.画字(c); this.画比例尺(c); this.画图框(c);
      if (this.点 !== null) {
        const q = this.在(this.点), [x, y] = this.屏(q[0], q[1]);
        c.beginPath(); c.arc(x, y, 8, 0, 7); c.fillStyle = "#fff"; c.fill(); c.lineWidth = 3.5; c.strokeStyle = 墨; c.stroke();
      }
      if (this.我) {
        const [x, y] = this.屏(this.我.x, this.我.y), r = this.我.准 / d.米每像素 * k;
        if (r > 12) { c.beginPath(); c.arc(x, y, Math.min(r, 4000), 0, 7); c.fillStyle = "rgba(11,111,134,.16)"; c.fill(); c.lineWidth = 1; c.strokeStyle = "rgba(11,111,134,.6)"; c.stroke(); }
        c.beginPath(); c.arc(x, y, 7.5, 0, 7); c.fillStyle = "#0b6f86"; c.fill(); c.lineWidth = 3; c.strokeStyle = "#fff"; c.stroke();
      }
    }
    /* 按钮、署名、地点卡片占住的地方，标签绕开 */
    /* 按钮、卡片、比例尺占的地方。只在名字第一次选写在哪一边时用 */
    避让() {
      const r = this.盒.getBoundingClientRect();
      return [...this.盒.children].filter(e => e !== this.面 && e !== this.标层 && !e.classList.contains("群层") && !e.hidden).map(e => { const q = e.getBoundingClientRect(); return [q.left - r.left, q.top - r.top, q.right - r.left, q.bottom - r.top]; }).concat([[this.w - 156, this.h - 60, this.w, this.h - 26]]);
    }
    看见(k) { const a = (this.w / 2 + 8) / k, b = (this.h / 2 + 8) / k; return [this.x - a, this.y - b, this.x + a, this.y + b]; }
    画主线(c, k) {
      /* 主线：白边红线；看某一天时，其余天变细变淡 */
      const 看 = this.看见(k), 描 = 线 => 线.描(c, k, 看); c.setLineDash([]);
      c.strokeStyle = "rgba(255,255,255,.92)"; c.lineWidth = 7.4 / k; 描(this.全路);
      if (this.天 < 0) { c.strokeStyle = 线红; c.lineWidth = 4 / k; 描(this.全路); }
      else {
        c.strokeStyle = "#dc8d8f"; c.lineWidth = 3 / k; 描(this.全路);
        c.strokeStyle = "#fff"; c.lineWidth = 8.6 / k; 描(this.段路[this.天]);
        c.strokeStyle = 线红; c.lineWidth = 5 / k; 描(this.段路[this.天]);
      }
      if ((this.d.推 || []).length) { c.lineCap = "butt"; c.setLineDash([5 / k, 8 / k]); c.strokeStyle = "#fff"; c.lineWidth = 5.4 / k; this.推路.forEach(描); c.lineCap = "round"; }
    }
    画箭头(c) {
      if (this.d.往返) return;
      const 段 = 150 / this.k * this.d.米每像素 / 1000;
      c.strokeStyle = "#fff"; c.lineWidth = 1.7; c.lineCap = c.lineJoin = "round";
      for (let g = 段 / 2; g < this.d.全长; g += 段) {
        const a = this.在(g - .02), b = this.在(g + .02), [x, y] = this.屏((a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
        if (x < 0 || y < 0 || x > this.w || y > this.h) continue;
        const r = Math.atan2(b[1] - a[1], b[0] - a[0]), s = 2.6;
        c.beginPath(); c.moveTo(x + Math.cos(r + 2.4) * s, y + Math.sin(r + 2.4) * s); c.lineTo(x + Math.cos(r) * s * .8, y + Math.sin(r) * s * .8); c.lineTo(x + Math.cos(r - 2.4) * s, y + Math.sin(r - 2.4) * s); c.stroke();
      }
    }
    /* 沿主线每隔几公里写一个数 */
    画公里(c) {
      if (this.d.总图 || this.关层.has("公里")) return;
      const 每 = 1000 / this.d.米每像素 * this.k, 隔 = [1, 2, 5, 10, 20, 50, 100].find(v => v * 每 >= 46) || 100, 天 = this.d.分天[this.天];
      c.font = `700 11px ${黑}`; c.textAlign = "center"; c.textBaseline = "middle";
      for (let g = 隔; g < this.d.全长 - 隔 * .15; g += 隔) {
        const q = this.在(g), [x, y] = this.屏(q[0], q[1]); if (x < -60 || y < -60 || x > this.w + 60 || y > this.h + 60) continue;
        const 半 = c.measureText(g).width / 2 + 4, u = this.在(g - 12 / 每), v = this.在(g + 12 / 每), 长 = Math.hypot(v[0] - u[0], v[1] - u[1]) || 1, 法 = [-(v[1] - u[1]) / 长, (v[0] - u[0]) / 长];
        const 侧 = (this.牌侧 ||= new Map()).get(g), 位 = (侧 ? [侧] : [1, -1]).map(s => { const d = 9 + Math.abs(法[0]) * 半 + Math.abs(法[1]) * 8; return [x + 法[0] * d * s, y + 法[1] * d * s, s]; }).find(([a, b]) => !this.占.some(p => a - 半 - 1 < p[2] && a + 半 + 1 > p[0] && b - 9 < p[3] && b + 9 > p[1]) && !this.圆点.some(p => Math.abs(p[0] - a) < 半 + 5 && Math.abs(p[1] - b) < 12));
        if (!位) continue; const [cx, cy] = 位; this.牌侧.set(g, 位[2]);      /* 公里牌也不换边 */
        c.globalAlpha = 天 && (g < Math.min(天.起, 天.止) || g > Math.max(天.起, 天.止)) ? .5 : 1;
        c.beginPath(); c.moveTo(x, y); c.lineTo(cx, cy); c.lineWidth = 1.2; c.strokeStyle = 线红; c.stroke(); c.beginPath(); c.arc(x, y, 2, 0, 7); c.fillStyle = "#fff"; c.fill();
        c.beginPath(); c.rect(cx - 半, cy - 7.5, 半 * 2, 15); c.fillStyle = "#fff"; c.fill(); c.lineWidth = 1.2; c.strokeStyle = 线红; c.stroke(); c.fillStyle = "#8f1420"; c.fillText(g, cx, cy + .5);
        this.占.push([cx - 半, cy - 8, cx + 半, cy + 8]);
      }
      c.globalAlpha = 1;
    }
    /* 放得够大才显示带图标的标记；小的时候只画圆点。选中某一天时，那一天的点提前显示 */
    放标记(c) {
      const 细 = this.k * this.尺, 级限 = v => v > .95 ? 4 : v > .42 ? 3 : v > .25 ? 2 : 1, 边放 = [], 限 = 级限(细), 天限 = this.当天 ? Math.max(限, 级限(细 * 2)) : 限, 边 = 24, 放 = [], 地 = this.d.地点;
      this.圆点 = [];
      const 看 = i => {
        const p = 地[i], b = this.标[i], x = (p.x - this.x) * this.k + this.w / 2, y = (p.y - this.y) * this.k + this.h / 2, 开 = i === this.开;
        const 在内 = this.详 && x > 边 && y > 边 && x < this.w - 边 && y < this.h - 边 && (开 || !this.关层.has(层归[p.类]));
        const 显 = 在内 && (开 || p.级 <= (this.当天 && this.当天.has(i) ? 天限 : 限) && !放.some(q => Math.abs(q[0] - x) < 25 && Math.abs(q[1] - y) < 25 && Math.hypot(q[0] - x, q[1] - y) < 25));
        if (b.hidden === 显) b.hidden = !显;
        if (!显 && !在内 && this.详 && p.级 <= (this.当天 && this.当天.has(i) ? 天限 : 限) && !this.关层.has(层归[p.类]) && x > -260 && y > -260 && x < this.w + 260 && y < this.h + 260 && !放.concat(边放).some(q => Math.hypot(q[0] - x, q[1] - y) < 25)) { 边放.push([x, y, i]); this.占.push([x - 14, y - 14, x + 14, y + 14]); }      /* 屏幕边上没画出来的标记也占着位置，名字才不会一拖就变 */
        if (!显) { if (在内 && 点色[p.类] && x > 30 && y > 30) this.圆点.push([x, y, i]); return; }
        放.push([x, y, i]); b.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
        this.占.push([x - 14, y - 14, x + 14, y + 14]);
      };
      if (this.开 !== null) 看(this.开);
      for (const i of this.序) if (i !== this.开) 看(i);
      const 小 = 细 < .12 ? 2.6 : 细 < .25 ? 3.2 : 4, 画过 = [];
      this.圆点 = this.圆点.filter(([x, y]) => { if (画过.some(q => Math.abs(q[0] - x) < 小 * 2 && Math.abs(q[1] - y) < 小 * 2) || 放.some(q => Math.hypot(q[0] - x, q[1] - y) < 14)) return false; 画过.push([x, y]); return true; });
      for (const [x, y, i] of this.圆点) {
        const 类 = 地[i].类, 险 = /大|疑/.test(地[i].河级 || ""); c.globalAlpha = this.当天 && !this.当天.has(i) ? .4 : 1;
        c.beginPath(); c.arc(x, y, 小, 0, 7); c.fillStyle = 险 ? "#c4122f" : 点色[类]; c.fill(); c.lineWidth = 类 === "扎营" || 险 ? 1.8 : 1.2; c.strokeStyle = 类 === "扎营" ? "#2c5f3f" : 险 ? "#ffd23f" : "#fff"; c.stroke();
      }
      c.globalAlpha = 1; const 位次 = new Map(this.序.map((i, n) => [i, n])), 次 = q => q[2] === this.开 ? -1 : 位次.get(q[2]); this.已放 = 放.concat(边放).sort((a, b) => 次(a) - 次(b));
    }
    画字(c) {
      const 撞 = f => this.占.some(g => f[0] < g[2] && f[2] > g[0] && f[1] < g[3] && f[3] > g[1]);
      const 写 = (字, x, y, 式, 副 = "") => {
        if (!字) { 字 = 副; 副 = ""; }                              /* 没有中文名的，直接用当地原名 */
        const 键 = 字 + this.图上(x, y).map(v => Math.round(v * 10 + .0137)).join(), 旧 = this.名位.get(键);
        /* 写过的照旧；第一次写，先找不被按钮、比例尺、屏幕边挡住的一边，宁可不写当地原名；都不行再将就 */
        if (旧) { if (旧.副 && 副 && 写一(字, x, y, 式, 副, 键, [旧.位]) || 写一(字, x, y, 式, "", 键, [旧.位], false, 旧.副)) return true; return false; }
        return 副 && 写一(字, x, y, 式, 副, 键, 式.位, true) || 写一(字, x, y, 式, "", 键, 式.位, true, !副) || 副 && 写一(字, x, y, 式, 副, 键, 式.位) || 写一(字, x, y, 式, "", 键, 式.位, false, !副);
      };
      /* 名字第一次写在哪一边，就一直在那一边：被挡住就先不写，不换边。刚才没写的要多空 4 像素才写出来，免得在边界上一闪一闪 */
      this.名位 ||= new Map(); this.名次 = (this.名次 || 0) + 1; let 避 = null;
      const 沿 = this.盒.closest(".新版") ? 5 : 20, 露着 = f => f[0] > 沿 && f[1] > 沿 && f[2] < this.w - 沿 && f[3] < this.h - 沿 && !(避 ||= this.避让()).some(g => f[0] < g[2] && f[2] > g[0] && f[1] < g[3] && f[3] > g[1]);
      const 写一 = (字, x, y, 式, 副, 键, 位们, 要露 = false, 记副 = true) => {
        const 副体 = `${/(\d+)px/.exec(式.体)[1] > 14 ? "500 12px" : "500 11px"} ${黑}`;
        c.font = 式.体; let w = c.measureText(字).width; if (副) { c.font = 副体; w = Math.max(w, c.measureText(副).width); }
        const h = 式.高, 旧 = this.名位.get(键), 空 = !旧 || 旧.次 >= this.名次 - 1 ? 0 : 4;
        for (const [ax, ay] of 位们) {
          if (副 && ay < 0) continue;      /* 当地原名写在下面，会压住圆点 */
          const cx = x + ax * (w / 2 + (式.距 || 0)), cy = y + ay * (h / 2 + (式.距 || 0)), f = [cx - w / 2 - 2, cy - h / 2 - 1, cx + w / 2 + 2, cy + h / 2 + 1 + (副 ? 13 : 0)];
          if (this.占.some(g => { const 自己 = (ax || ay) && x >= g[0] && x <= g[2] && y >= g[1] && y <= g[3], 隙 = 自己 ? 0 : 空; return f[0] - 隙 < g[2] && f[2] + 隙 > g[0] && f[1] - 隙 < g[3] && f[3] + 隙 > g[1]; }) || 要露 && !露着(f)) continue;
          this.名位.set(键, { 位: [ax, ay], 次: this.名次, 副: 记副 });
          const 齐 = ax > .5 ? "left" : ax < -.5 ? "right" : "center", tx = 齐 === "left" ? -w / 2 : 齐 === "right" ? w / 2 : 0;
          const 描写 = (t, 体, ty, 色) => { c.font = 体; c.strokeText(t, tx, ty); c.fillStyle = 色; c.fillText(t, tx, ty); };
          c.save(); c.translate(cx, cy); c.textAlign = 齐; c.textBaseline = "middle"; c.lineJoin = "round";
          c.lineWidth = 式.边 || 3.5; c.strokeStyle = 式.底 || "rgba(248,250,247,.92)";
          if (副) 描写(副, 副体, 式.高 / 2 + 5, 式.副色 || 式.色);
          if (式.斜) c.transform(1, 0, .22, 1, 0, 0);               /* 水系用左斜宋体，地形图的老规矩 */
          描写(字, 式.体, 0, 式.色); c.restore();
          this.占.push(f); return true;
        }
        return false;
      };
      const 四周 = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, -.6], [-1, -.6], [1, -1.2], [-1, -1.2]], 中位 = [[0, 0], [0, 1.2], [0, -1.2]], 画峰 = (n, sx, sy, 高, 原, 带原) => {
        if (sx < -260 || sy < -260 || sx > this.w + 260 || sy > this.h + 260 || 撞([sx - 5, sy - 5, sx + 5, sy + 5])) return;
        if (写(`${n || 原 || ""} ${高}`, sx, sy, { 体: `500 12px ${黑}`, 高: 15, 位: 四周, 距: 7, 色: "#5b3d1e", 边: 3 }, n && 带原 ? 原 : "")) {
          c.beginPath(); c.moveTo(sx, sy - 5); c.lineTo(sx + 4.6, sy + 3.4); c.lineTo(sx - 4.6, sy + 3.4); c.closePath(); c.fillStyle = "#5b3d1e"; c.strokeStyle = "#fff"; c.lineWidth = 2; c.stroke(); c.fill();
        }
      }, 式 = {
        点: { 体: `600 13px ${黑}`, 高: 17, 位: 四周, 距: 17, 色: 墨, 副色: "#4d625d", 边: 4 }, 画峰,
        水: { 体: `700 14px ${宋}`, 高: 18, 位: 中位, 色: 水蓝, 斜: true, 底: "rgba(233,247,249,.85)" }, 口: { 体: `500 12px ${黑}`, 高: 15, 位: 中位, 色: "#a01622", 副色: "#a01622", 边: 3 },
        城: { 体: `700 15px ${黑}`, 高: 19, 位: 中位, 色: 墨, 副色: "#4d625d" }, 村: { 体: `600 12px ${黑}`, 高: 16, 位: 中位, 色: "#2b413d", 副色: "#4d625d", 边: 3 }, 国: { 体: `600 13px ${宋}`, 高: 17, 位: 中位, 色: "#74857f", 副色: "#74857f", 边: 3 }
      };
      for (const [x, y, 名] of this.车点) 写(名, x, y, { ...式.点, 距: 9 });
      if (!this.详) { this.国 && this.国.画名(写, 式, c); return; }
      const 细 = this.k * this.尺, 限 = 细 > 1.5 ? 3 : 细 > .75 ? 2 : 1;
      for (const [x, y, i] of this.已放) {
        const p = this.d.地点[i];
        if ((/^(水源|取水|扎营|过河|桥|补给)$/.test(p.类) && p.自 || p.自 && 细 < 1.2) && i !== this.开 || p.类 === "水源" && i !== this.开) continue;
        写(p.名, x, y, { 体: `600 ${p.级 === 1 ? 14 : 13}px ${黑}`, 高: 17, 位: 四周, 距: 17, 色: 墨, 副色: "#4d625d", 边: 4 }, p.级 === 1 || 细 > 1.2 ? p.俄 : "");
      }
      for (const [n, x, y, t, 级, 原] of this.d.地名) {
        if (级 > 限) continue;
        const [sx, sy] = this.屏(x, y);
        if (t === "水" || t === "冰") 写(n, sx, sy, { 体: `700 ${t === "水" ? 15 : 13}px ${宋}`, 高: 18, 位: [[0, 0], [0, 1.2], [0, -1.2]], 色: 水蓝, 斜: true, 底: "rgba(233,247,249,.85)" }, 原);
        else if (t === "谷") 写(n, sx, sy, { 体: `600 13px ${宋}`, 高: 17, 位: [[0, 0], [1.1, 0], [-1.1, 0]], 色: "#3d5b52", 斜: true }, 细 > .75 ? 原 : "");
        else 写(n, sx, sy, { 体: `700 ${t === "城" ? 16 : 13}px ${黑}`, 高: 19, 位: [[0, 0], [0, 1.2], [0, -1.2]], 色: 墨, 副色: "#4d625d" }, 原);
      }
      for (const [n, x, y, 高, 级, 原] of this.d.山峰) {
        if (级 > 限) continue;
        画峰(n, ...this.屏(x, y), 高, 原, 细 > .75);
      }
      if (this.国) this.国.画名(写, 式, c);
      this.画线名(c, 细, 撞);
      if (细 > 1.1) {
        c.font = `500 11px ${黑}`; c.textAlign = "center"; c.textBaseline = "middle";
        for (const [x, y, r, L] of this.d.等高注记) {
          const [sx, sy] = this.屏(x, y), f = [sx - 18, sy - 14, sx + 18, sy + 14];
          if (sx < 30 || sy < 30 || sx > this.w - 30 || sy > this.h - 30 || 撞(f)) continue;
          c.save(); c.translate(sx, sy); c.rotate(r); c.lineWidth = 3; c.strokeStyle = "rgba(246,244,236,.9)"; c.strokeText(L, 0, 0); c.fillStyle = `rgb(${棕})`; c.fillText(L, 0, 0); c.restore();
          this.占.push([sx - 60, sy - 60, sx + 60, sy + 60]);
        }
      }
    }
    /* 河、溪、小路的名字顺着线写；同名的隔远一点再写 */
    画线名(c, 细, 撞) {
      if (this.关层.has("线名")) return; const 写过 = [];
      /* 离主线太近的名字往外挪，别压在红线上：先记下每个名字到主线最近一点的方向 */
      this.名偏 ||= (this.d.线名 || []).map(([, x, y]) => { let 近 = 1e9, 果 = [0, 0]; for (const q of this.d.主线) { const d = Math.hypot(x - q[0], y - q[1]); if (d < 近) { 近 = d; 果 = [x - q[0], y - q[1]]; } } return 果; });
      for (const [号, [名, x, y, 角, 种]] of (this.d.线名 || []).entries()) {
        if (细 < (种 === "河" ? .45 : 种 === "路" ? .9 : 1.1)) continue;
        const [sx, sy] = this.屏(x, y); if (sx < 40 || sy < 40 || sx > this.w - 40 || sy > this.h - 40) continue;
        if (写过.some(q => q[0] === 名 && Math.hypot(q[1] - sx, q[2] - sy) < 240)) continue;
        c.font = 种 === "路" ? `600 11px ${黑}` : `700 ${种 === "河" ? 13 : 12}px ${宋}`;
        let a = 角; while (a > Math.PI / 2) a -= Math.PI; while (a < -Math.PI / 2) a += Math.PI;
        const w = c.measureText(名).width / 2 + 2, bx = Math.abs(Math.cos(a)) * w + Math.abs(Math.sin(a)) * 8, by = Math.abs(Math.sin(a)) * w + Math.abs(Math.cos(a)) * 8, 法 = [-Math.sin(a), Math.cos(a)], 向 = this.名偏[号], 近 = Math.hypot(...向) * this.k, 侧 = 法[0] * 向[0] + 法[1] * 向[1] < 0 ? -1 : 1;
        let f = null, cx = 0, cy = 0; const 定 = (this.线位 ||= new Map()).get(号);
        for (const [i, 退] of (近 < 16 ? [16 - 近, -16 - 近] : [0, 11, -11]).entries()) { for (const 顺 of [0, 44, -44]) {
          if (定 && (定[0] !== i || 定[1] !== 顺)) continue;
          cx = sx + 法[0] * 退 * 侧 + Math.cos(a) * 顺; cy = sy + 法[1] * 退 * 侧 + Math.sin(a) * 顺; const g = [cx - bx, cy - by, cx + bx, cy + by];
          if (!撞(g)) { f = g; this.线位.set(号, [i, 顺]); break; }
        } if (f) break; }
        if (!f) continue;
        c.save(); c.translate(cx, cy); c.rotate(a); if (种 !== "路") c.transform(1, 0, -.2, 1, 0, 0); c.textAlign = "center"; c.textBaseline = "middle"; c.lineJoin = "round"; c.lineWidth = 3;
        c.strokeStyle = 种 === "路" ? "rgba(250,248,240,.92)" : "rgba(233,247,249,.88)"; c.strokeText(名, 0, 0); c.fillStyle = 种 === "路" ? "#6b3d7a" : 水蓝; c.fillText(名, 0, 0); c.restore();
        this.占.push(f); 写过.push([名, sx, sy]);
      }
    }
    画比例尺(c) {
      const 米每 = this.d.米每像素 / this.k, 目 = 米每 * 110;
      const 档 = [100, 200, 500, 1000, 2000, 5000, 10000, 20000, 50000, 100000, 200000].filter(v => v <= 目).pop() || 100, w = 档 / 米每;
      const x = this.w - 34 - w, y = this.h - 38; if (this.盒.closest(".新版")) { c.fillStyle = "rgba(246,249,248,.86)"; c.fillRect(x - 6, y - 20, w + 12, 30); }
      c.lineCap = "butt";
      for (let i = 0; i < 4; i++) { c.fillStyle = i % 2 ? "#fff" : 墨; c.fillRect(x + w / 4 * i, y, w / 4, 5); }
      c.strokeStyle = 墨; c.lineWidth = 1; c.strokeRect(x, y, w, 5);
      c.font = `600 12px ${黑}`; c.textAlign = "right"; c.textBaseline = "alphabetic"; c.lineWidth = 3.5; c.strokeStyle = "rgba(248,250,247,.9)";
      const 字 = 档 >= 1000 ? 档 / 1000 + " 公里" : 档 + " 米"; c.strokeText(字, x + w, y - 5); c.fillStyle = 墨; c.fillText(字, x + w, y - 5);
    }
    /* 地形图式图框：黑白相间的经纬分度条，拖动时跟着走 */
    画图框(c) {
      if (this.盒.closest(".新版")) return;      /* 手机新排版的地图小，不画经纬度边框，省出 36 像素 */
      const W = this.w, H = this.h, 外 = 18, 条 = 5;
      c.fillStyle = "#f6f9f8"; c.fillRect(0, 0, W, 外); c.fillRect(0, H - 外, W, 外); c.fillRect(0, 0, 外, H); c.fillRect(W - 外, 0, 外, H);
      const [, 左经] = this.经纬(this.图上(0, 0)[0], 0), 每分 = (this.经到x(左经 + 1 / 60) - this.经到x(左经)) * this.k;
      const 隔 = [.25, .5, 1, 2, 5, 10, 20, 30, 60, 120].find(v => v * 每分 > 54) || 120;
      const 度 = v => { const t = Math.round(v * 60 * 100) / 100, a = Math.floor(t / 60 + 1e-9), m = Math.round((t - a * 60) * 100) / 100; return `${a}°${String(m % 1 ? m.toFixed(2) : m).padStart(2, "0")}′`; };
      c.save(); c.beginPath(); c.rect(外 - 条, 外 - 条, W - 2 * (外 - 条), H - 2 * (外 - 条)); c.rect(外, 外, W - 2 * 外, H - 2 * 外); c.clip("evenodd");
      c.fillStyle = "#fff"; c.fillRect(0, 0, W, H); c.fillStyle = 墨;
      const 经0 = Math.floor(左经 * 60 / 隔), 纬上 = this.经纬(0, this.图上(0, 0)[1])[0], 纬0 = Math.ceil(纬上 * 60 / 隔);
      const 经标 = [], 纬标 = [];
      for (let i = 经0; i < 经0 + 60; i++) { const a = this.屏(this.经到x(i * 隔 / 60), 0)[0], b = this.屏(this.经到x((i + 1) * 隔 / 60), 0)[0]; if (a > W) break; 经标.push([a, i * 隔 / 60]); if (i & 1) { c.fillRect(a, 外 - 条, b - a, 条); c.fillRect(a, H - 外, b - a, 条); } }
      for (let i = 纬0; i > 纬0 - 60; i--) { const a = this.屏(0, this.纬到y(i * 隔 / 60))[1], b = this.屏(0, this.纬到y((i - 1) * 隔 / 60))[1]; if (a > H) break; 纬标.push([a, i * 隔 / 60]); if (i & 1) { c.fillRect(外 - 条, a, 条, b - a); c.fillRect(W - 外, a, 条, b - a); } }
      c.restore();
      c.strokeStyle = 墨; c.lineWidth = 1; c.strokeRect(外 - 条 - .5, 外 - 条 - .5, W - 2 * (外 - 条) + 1, H - 2 * (外 - 条) + 1); c.strokeRect(外 - .5, 外 - .5, W - 2 * 外 + 1, H - 2 * 外 + 1);
      c.fillStyle = 墨; c.font = `500 10px ${黑}`; c.textBaseline = "middle"; c.textAlign = "center";
      for (const [x, v] of 经标) if (x > 50 && x < W - 50) c.fillText(度(v), x, 6.5);
      for (const [y, v] of 纬标) if (y > 50 && y < H - 50) { c.save(); c.translate(6.5, y); c.rotate(-Math.PI / 2); c.fillText(度(v), 0, 0); c.restore(); }
    }
  }
  /* ---------- 地图上的按钮：放大、缩小、全程、全国、我在哪、满屏 ---------- */
  Object.assign(徒步地图.prototype, {
    装钮(看全程, 看全国, 看奥什) {
      const 钮 = (字, 名, 点, 类) => { const b = document.createElement("button"); b.type = "button"; b.innerHTML = 字; if (名) b.setAttribute("aria-label", 名); if (类) b.className = 类; b.addEventListener("click", 点); return b; };
      const 组 = (类, ...子) => { const e = document.createElement("div"); e.className = "图钮 " + 类; e.append(...子.filter(Boolean)); return e; };
      const 形 = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
      this.定位钮 = navigator.geolocation ? 钮(形('<circle cx="12" cy="12" r="6"/><path d="M12 2.500v4M12 17.500v4M2.500 12h4M17.500 12h4"/>'), "显示我在哪", () => this.切定位(), "图形钮") : null;
      this.满钮 = 钮("", "全屏看地图", () => this.切满屏(), "满钮"); this.满形 = ['<path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/>', '<path d="M4 9h5V4M20 9h-5V4M4 15h5v5M20 15h-5v5"/>'].map(形); this.标满();
      this.说条 = document.createElement("div"); this.说条.className = "图说"; this.说条.hidden = true; this.说条.setAttribute("role", "status");
      const 署 = document.createElement("div"); 署.className = "图署"; 署.innerHTML = '地图数据 © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">开放街图（OpenStreetMap）</a> 贡献者';
      this.盒.append(组("上", 钮("+", "放大", () => this.缩(1.8, undefined, undefined, true)), 钮("−", "缩小", () => this.缩(1 / 1.8, undefined, undefined, true)), 看全程 && 钮("全程", "", 看全程, "字"), 钮("全国", "", 看全国, "字"), 看奥什 && 钮("奥什", "看从奥什来回的车路", 看奥什, "字")), 组("下", this.满钮, this.d.总图 ? null : this.建层钮(钮), this.定位钮), 署, this.说条); if (this.层框) this.盒.append(this.层框);
      this.装例(钮); this.重名 = true; this.量();      /* 图例和按钮都在了，再摆一次路线，不让它们盖住 */
      addEventListener("popstate", e => { if (this.满) { e.退满屏 = true; this.设满屏(false); } });
      addEventListener("pageshow", e => { if (e.persisted && this.满) this.退满屏(); });      /* 全屏时点卡片去了别的路线，再按返回：浏览器把这一页原样端回来，先退掉全屏 */
      for (const t of ["fullscreenchange", "webkitfullscreenchange"]) document.addEventListener(t, () => {
        const 真 = this.是真满(); if (真 && !this.满) return this.关真满();
        if (!真 && this.真满) this.退满屏();      /* 按 Esc 或手机的返回手势，系统自己退出了全屏：按钮和历史跟着退 */
        this.真满 = 真;
      });
      document.addEventListener("keydown", e => { if (e.key === "Escape" && this.满 && !e.defaultPrevented) this.退满屏(); });
      if (history.state && history.state.满屏) history.back();      /* 全屏时刷新了网页：把多出来的那一格历史退掉 */
      addEventListener("online", () => this.取底图());
      if (this.缺话) this.说("");
    },
    /* ---------- 图例：左上角，写明每种线是什么。图上有什么才列什么；收起来只剩徒步和交通两行 ---------- */
    装例(钮) {
      const 记 = (() => { try { return localStorage.getItem("图例"); } catch { return null; } })();
      this.例开 = 记 ? 记 === "开" : matchMedia("(min-width:960px)").matches;
      this.例 = 钮("", "", () => { this.例开 = !this.例开; try { localStorage.setItem("图例", this.例开 ? "开" : "收"); } catch { } this.刷例(); }, "图例");
      this.盒.append(this.例); this.刷例();
    },
    刷例() {
      if (!this.例 || this.歇着) return; const 总 = !!this.d.总图, 外 = !总 && !this.详, 车 = !!this.车 && !this.关层.has("行车"), 键 = [this.例开, 外, 车, this.w, this.h, this.满].join(); if (键 === this.例键) return; this.例键 = 键;
      const 线 = (...们) => 们.map(([色, 粗, 虚]) => `<path d="M1 6H25" stroke="${色}" stroke-width="${粗}"${虚 ? ` stroke-dasharray="${虚}"` : ""}/>`).join(""), 行 = [], 加 = (字, ...们) => 行.push(`<span class="例"><svg viewBox="0 0 26 12" aria-hidden="true">${线(...们)}</svg>${字}</span>`), 有 = 向 => this.车.some(s => s.向 === 向);
      const 红 = [色.徒步, 4], 路 = [[色.路边, 5], [色.路心, 2.6]];
      if (this.例开) {
        加("徒步路线", 红); if (外) 加("别的徒步线", [色.别, 2.5]);
        if (!总 && (this.d.推 || []).length) 加("推算路段", [色.徒步, 4, "6 4"]);
        if (车) { if (有("去")) 加("从奥什去", [色.去, 4]); if (有("回")) 加("回奥什", [色.回, 4]); if (有("去") && 有("回")) 加("去回同路", [色.回, 7], [色.去, 3.4]); if (this.车.some(s => s.虚)) 加("飞机或步行", [色.去, 3.4, "6 4"]); }
        if (总) { 加("公路", ...路); 加("国界", [色.国界, 1.5, "7 3 1.5 3"]); }
      } else { 加("徒步", 红); if (车) 加("交通", [色.回, 7], [色.去, 3.4]); if (总) 加("公路", ...路); }
      this.例.innerHTML = `<span class="藏">图例：</span><span class="例组">${行.join("")}</span><i aria-hidden="true">${this.例开 ? "收起" : "▾"}</i>`; this.例.setAttribute("aria-expanded", this.例开);
      this.例框 = [this.例.offsetLeft + this.例.offsetWidth + 10, this.例.offsetTop + this.例.offsetHeight + 10]; this.盒.style.setProperty("--例高", this.例.offsetHeight + 8 + "px");
    },
    /* 图层开关，也当图例用 */
    建层钮(钮) {
      const 框 = this.层框 = document.createElement("div"); 框.className = "层框"; 框.hidden = true; 框.setAttribute("role", "group"); 框.setAttribute("aria-label", "地图上显示什么");
      const 钮层 = 钮("图层", "", () => 切(框.hidden), "字"), 切 = v => { 框.hidden = !v; 钮层.setAttribute("aria-expanded", v); if (v) this.选中(null); this.画(); };
      钮层.setAttribute("aria-expanded", "false"); this.收层 = () => { if (!框.hidden) 切(false); };
      for (const [键, 名, 形类, 类们] of 图层) {
        const n = 类们.length ? this.d.地点.filter(p => 类们.includes(p.类)).length : 1; if (!n || 键 === "线名" && !(this.d.线名 || []).length || 键 === "行车" && !this.车) continue;
        const b = 钮(`<span class="标样 ${形类 ? "类" + 形类 : "字样 样" + 键}">${形类 ? `<svg viewBox="0 0 24 24" aria-hidden="true">${图形[形类]}</svg>` : 键 === "公里" ? "10" : 键 === "行车" ? "" : "河"}</span><span>${名}</span><small>${类们.length ? n + " 处" : ""}</small>`, "", () => { const 开 = this.关层.has(键); this.设层(键, 开); b.setAttribute("aria-pressed", 开); });
        b.setAttribute("aria-pressed", "true"); 框.append(b);
      }
      if (this.d.地点.some(p => /大|疑/.test(p.河级 || ""))) { const p = document.createElement("p"); p.innerHTML = '<i class="险"></i>红底黄圈：大河，或大小没查到的水。不要涉水，先找桥'; 框.append(p); }
      return 钮层;
    },
    /* 没有别的话要说时，地图还没下载全就一直写着；没下载成功的，旁边有“再试一次” */
    说(话, 秒 = 5) {
      clearTimeout(this.说号); const 缺 = !话 && this.缺话; this.说条.textContent = 话 || 缺 || ""; this.说条.hidden = !话 && !缺; if (缺) this.说条.dataset.缺 = "1"; else delete this.说条.dataset.缺;
      if (缺 && !this.取着) { const b = document.createElement("button"); b.type = "button"; b.textContent = "再试一次"; b.addEventListener("click", () => { this.取底图(); this.缺话 = "正在重新下载…"; this.说(""); }); this.说条.append(b); }
      if (话 && 秒) this.说号 = setTimeout(() => this.说(""), 秒 * 1000); this.画();
    },
    /* 手机的“返回”先退出满屏，不会直接离开这一页 */
    切满屏() {
      if (this.满) return this.退满屏(); history.pushState({ 满屏: 1 }, ""); this.设满屏(true);
      /* 浏览器支持就用真正的全屏；苹果手机不支持，或者浏览器不让，就只铺满网页 */
      const 求 = this.盒.requestFullscreen || this.盒.webkitRequestFullscreen; if (求) try { const 诺 = 求.call(this.盒); 诺 && 诺.catch && 诺.catch(() => { }); } catch { }
    },
    退满屏() { if (!this.满 || this.退着) return; this.退着 = true; history.back(); },      /* 只退一次：Esc 可能同时送来按键和“退出全屏”两个消息 */
    是真满() { return (document.fullscreenElement || document.webkitFullscreenElement) === this.盒; },
    关真满() { const 关 = document.exitFullscreen || document.webkitExitFullscreen, 诺 = 关 && 关.call(document); 诺 && 诺.catch && 诺.catch(() => { }); },
    标满() { this.满钮.innerHTML = this.满形[this.满 ? 1 : 0] + `<span>${this.满 ? "退出全屏" : "全屏"}</span>`; this.满钮.setAttribute("aria-label", this.满 ? "退出全屏" : "全屏看地图"); },
    设满屏(开) {
      this.满 = 开; this.退着 = false; this.盒.classList.toggle("满屏", 开); this.盒.parentNode.classList.toggle("露满", 开); document.documentElement.classList.toggle("锁住", 开); this.标满();
      if (!开) { this.真满 = false; if (this.是真满()) this.关真满(); }
      if (开) { this.原焦 = document.activeElement; this.满钮.focus({ preventScroll: true }); } else if (this.盒.contains(document.activeElement) && this.原焦 && this.原焦.isConnected) this.原焦.focus({ preventScroll: true });
      this.重名 = true;
      if (开 && this.歇着) { this.满后歇 = document.documentElement.classList.contains("只看"); this.醒(); } else if (!开 && this.满后歇) { this.满后歇 = false; this.歇(); } else this.量();      /* 只看攻略时去全屏，看完接着歇 */
      this.当满屏 && this.当满屏(开);
    },
    停定位() { navigator.geolocation.clearWatch(this.守); this.守 = 0; this.我 = null; this.定位钮.setAttribute("aria-pressed", "false"); },
    切定位() {
      if (this.守) { this.停定位(); this.说("已经关掉定位。", 2); return; }
      this.定位钮.setAttribute("aria-pressed", "true"); this.说("正在找你的位置。位置只在这台手机上显示，不会上传。", 0); let 头 = true;
      const 停 = 话 => { this.停定位(); this.说(话, 7); };
      this.守 = navigator.geolocation.watchPosition(p => {
        const x = this.经到x(p.coords.longitude), y = this.纬到y(p.coords.latitude), n = this.国, [a, b, w, h] = n ? [n.ox, n.oy, n.C.宽 * n.s, n.C.高 * n.s] : [0, 0, this.d.宽, this.d.高];
        if (x < a || y < b || x > a + w || y > b + h) return 停(n ? "你现在不在吉尔吉斯斯坦，地图上标不出来。" : "你离这条路线太远，先点“全国”再试。");
        this.我 = { x, y, 准: p.coords.accuracy || 0 };
        if (头) { 头 = false; this.说(`蓝点是你的位置，误差约 ${Math.max(5, Math.round(p.coords.accuracy / 5) * 5)} 米。再点一次关掉。`, 6); this.跟随 = null; this.飞(x, y, Math.max(this.k, 1 / this.尺)); }
        this.画();
      }, e => { if (e.code === 1) 停("没有允许使用位置。在手机设置里允许浏览器定位，再点一次。"); else if (!this.我) 停("现在收不到定位信号，到开阔的地方再试。"); }, { enableHighAccuracy: true, maximumAge: 10000, timeout: 25000 });
    }
  });
  徒步地图.工具 = { 解线, 外框 };
  徒步地图.图形 = 图形; 徒步地图.色 = 色;
  window.徒步地图 = 徒步地图;
})();
