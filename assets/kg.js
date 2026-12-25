/* 全国层：垫在路线地图下面的分级底图，加上其他路线。路线页和首页共用。
   数据由 工具/生成全国地图.py 生成；坐标是第 9 级墨卡托像素，减去总图的左、上。地形块和矢量格用到时才下载。 */
(function () {
  "use strict";
  const { 解线, 外框, 分块, 面块 } = window.徒步地图.工具, 夹 = (v, a, b) => Math.min(b, Math.max(a, v)), 格边 = 128;
  const 等格 = new Map(); window.全国格 = (号, 数) => { const f = 等格.get(号); if (f) { 等格.delete(号); f(数); } };
  const 造 = (名, 类, 字) => { const e = document.createElement(名); if (类) e.className = 类; if (字 !== undefined) e.textContent = 字; return e; };
  const 数 = n => n.toLocaleString("en-US");
  const 概项 = r => [`${r.往返 ? "往返 " : ""}${r.公里} 公里`, r.天字, r.升 ? `爬升 ${数(r.升)} 米` : "", `最高 ${数(r.高)} 米`, r.难].filter(Boolean);

  class 全国层 {
    /* 根：全国数据所在的网址；址(r)：路线页的网址；本号：正在看的路线，首页不传 */
    constructor(图, C, 路线, { 根, 址, 本号 = null, 当选 }) {
      Object.assign(this, { 图, C, 根, 址, 当选, 版: "?v=" + (C.版 || "1") });
      const p = 图.d.投影, u = C.精度;
      this.s = 2 ** (p.级 - C.投影.级); this.ox = C.投影.左 * this.s - p.左; this.oy = C.投影.上 * this.s - p.上;
      this.湖 = 面块(C.湖, u); this.河 = 分块(C.河.map(o => 解线(o, u))); this.路 = 分块(C.大路.map(o => 解线(o, u)));
      const 界 = C.国界.map(o => 解线(o, u)), 主 = 界.reduce((a, b) => a.length > b.length ? a : b); this.国框 = 外框(主);
      this.界 = 界.map(o => { const q = new Path2D(); for (let i = 0; i < o.length; i += 2) i ? q.lineTo(o[i], o[i + 1]) : q.moveTo(o[i], o[i + 1]); return q; });
      this.层 = {}; for (const z of [9, 10, 11]) this.层[z] = new Set(C.层[z]); this.有格 = new Set(C.格);
      this.块 = new Map(); this.格 = new Map(); this.次 = 0;
      this.底 = new Image(); this.底.onload = () => { this.底好 = true; 图.刷底(); }; this.底.src = 根 + "base.webp" + this.版;
      this.全 = 路线; this.本 = 路线.find(r => r.号 === 本号) || null; this.其 = 路线.filter(r => r !== this.本);
      for (const r of 路线) if (!r.路) { r.路 = new Path2D(); const o = 解线(r.线, u); for (let i = 0; i < o.length; i += 2) i ? r.路.lineTo(o[i], o[i + 1]) : r.路.moveTo(o[i], o[i + 1]); }
      this.群层 = 造("div", "群层"); 图.标层.before(this.群层); this.群 = []; this.群键 = "";
      if (this.本) { const b = this.本钮 = 造("button", "标 类路线 本线"); b.type = "button"; b.setAttribute("aria-label", "回到" + this.本.名); b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${window.徒步地图.图形.路线}</svg>`; b.addEventListener("click", () => 图.看全程()); 图.标层.append(b); }
    }
    屏(x, y) { return this.图.屏(x * this.s + this.ox, y * this.s + this.oy); }
    窗(左, 上, 右, 下) { return [(左 - this.ox) / this.s, (上 - this.oy) / this.s, (右 - this.ox) / this.s, (下 - this.oy) / this.s]; }

    /* ---------- 下载 ---------- */
    取块(z, 号, 要) {
      const k = z + "/" + 号; let t = this.块.get(k);
      if (t) { t.次 = this.次; if (t.败 && 要 && performance.now() - t.败 > 6000) this.块.delete(k); return t.好 ? t.图 : null; }
      if (!要) return null;
      t = { 图: new Image(), 次: this.次 }; this.块.set(k, t);
      t.图.onload = () => { t.好 = true; this.图.刷底(); }; t.图.onerror = () => { t.败 = performance.now(); }; t.图.src = `${this.根}${k}.webp${this.版}`;
      this.清(this.块, 72); return null;
    }
    取格(号) {
      let t = this.格.get(号);
      if (t) { t.次 = this.次; if (t.败 && performance.now() - t.败 > 6000) this.格.delete(号); return t.数 || null; }
      t = { 次: this.次 }; this.格.set(号, t);
      const e = document.createElement("script"), [i, j] = 号.split("_").map(Number);
      等格.set(号, d => { t.数 = this.解格(d, i * 格边, j * 格边); this.图.刷底(); });
      e.onload = () => e.remove(); e.onerror = () => { e.remove(); 等格.delete(号); t.败 = performance.now(); };
      e.src = `${this.根}v/${号}.js${this.版}`; document.head.append(e); this.清(this.格, 64); return null;
    }
    清(表, 限) { if (表.size > 限) for (const [k, t] of [...表].sort((a, b) => a[1].次 - b[1].次)) { if (表.size <= 限 || t.次 >= this.次 - 1) break; 表.delete(k); } }
    解格(d, x0, y0) {
      const U = 32, 加 = (p, o, 闭) => { let x = 0, y = 0; for (let i = 0; i < o.length; i += 2) { x += o[i]; y += o[i + 1]; i ? p.lineTo(x0 + x / U, y0 + y / U) : p.moveTo(x0 + x / U, y0 + y / U); } if (闭) p.closePath(); };
      const 出 = { 名: (d.名 || []).map(([中, x, y, 类, 级, 原, 高]) => [中, x0 + x / U, y0 + y / U, 类, 级, 原, 高]) };
      for (const k of ["大", "路", "街", "土", "径", "河", "溪", "岸"]) if (d[k]) { 出[k] = new Path2D(); for (const o of d[k]) 加(出[k], o); }
      if (d.湖) 出.湖 = d.湖.map(组 => { const p = new Path2D(); for (const o of 组) 加(p, o, true); return p; });      /* 一湖一条路径：图上有重叠的水面，合在一起填色会互相抵消 */
      for (const [L, 线] of d.等 || []) { const k = L % 1000 ? "细" : "粗"; 出[k] ||= new Path2D(); for (const o of 线) 加(出[k], o); }
      return 出;
    }

    /* ---------- 地形 ---------- */
    画形(c, 窗, k, 比) {
      const g = k * this.s, [a, b, d, e] = 窗, C = this.C; this.次++;
      c.save(); c.transform(this.s, 0, 0, this.s, this.ox, this.oy);
      if (this.底好) c.drawImage(this.底, 0, 0, C.宽 & ~1, C.高 & ~1);
      const 目 = 夹(9 + Math.ceil(Math.log2(g * 比 / 1.7)), 8, 11);
      for (let z = 9; z <= 目; z++) {
        const 边 = 512 >> (z - 9), 要 = z === 目 || (目 === 11 && z === 10);
        for (let i = Math.floor(a / 边); i <= Math.floor(d / 边); i++) for (let j = Math.floor(b / 边); j <= Math.floor(e / 边); j++) {
          const 号 = i + "_" + j; if (!this.层[z].has(号)) continue;
          const t = this.取块(z, 号, 要); if (t) c.drawImage(t, i * 边, j * 边, 边, 边);
        }
      }
      c.restore();
    }
    /* ---------- 河、路、等高线 ---------- */
    画物(c, 窗, k) {
      const g = k * this.s, [a, b, d, e] = 窗, 见 = f => f[2] >= a && f[0] <= d && f[3] >= b && f[1] <= e;
      c.save(); c.transform(this.s, 0, 0, this.s, this.ox, this.oy);
      const 描 = (p, 色, 粗, 虚) => { c.strokeStyle = 色; c.lineWidth = 粗 / g; c.setLineDash(虚 ? 虚.map(v => v / g) : []); c.stroke(p); };
      const 有 = []; let 粗画 = g < 1.1;
      if (!粗画) {
        const 缺 = new Path2D(); let n = 0; 缺.rect(-99, -99, 1, 1);
        for (let i = Math.floor(a / 格边); i <= Math.floor(d / 格边); i++) for (let j = Math.floor(b / 格边); j <= Math.floor(e / 格边); j++) {
          const 号 = i + "_" + j, q = this.有格.has(号) ? this.取格(号) : null;
          if (q) 有.push(q); else { n++; 缺.rect(i * 格边, j * 格边, 格边, 格边); }
        }
        if (n) { c.save(); c.clip(缺); this.画粗(c, g, 见, 描); c.restore(); }
      } else this.画粗(c, g, 见, 描);
      const 逐 = (键, 色, 粗, 虚) => { for (const q of 有) if (q[键]) 描(q[键], 色, 粗, 虚); };
      if (g > 2.2) 逐("细", `rgba(150,98,48,${夹(.12 + g * .025, .16, .36)})`, .6);
      if (g > 1.5) 逐("粗", "rgba(150,98,48,.45)", .9);
      if (g > 4) 逐("溪", "rgba(38,140,163,.6)", .8);
      逐("河", "#2b91a8", 夹(g * .35, .9, 2.4));
      c.fillStyle = "#3fb0bd"; for (const q of 有) if (q.湖) for (const p of q.湖) c.fill(p, "evenodd"); 逐("岸", "#0f7f93", 1);
      if (g > 1.6) 逐("径", "rgba(60,70,66,.7)", 夹(g * .14, .7, 1.3), [4, 3]);
      if (g > 2) { 逐("土", "rgba(255,255,255,.7)", 夹(g * .3, 1.5, 3.4)); 逐("土", "rgba(96,92,84,.75)", 夹(g * .14, .7, 1.4), [7, 2.5]); }
      if (g > 5) 逐("街", "rgba(125,116,104,.55)", 1.1);
      逐("路", "#8a8174", 夹(g * .4, 1.4, 4.4)); 逐("路", "#fffaf0", 夹(g * .25, .7, 3));
      逐("大", "#7d7468", 夹(g * .6, 2.2, 6)); 逐("大", "#fbe9b8", 夹(g * .4, 1.2, 4.4));
      c.setLineDash([]); c.restore();
    }
    画粗(c, g, 见, 描) {
      const 组 = (块, 色, 粗) => { for (const b of 块) if (见(b.框)) 描(b.路, 色, 粗); };
      组(this.河, `rgba(43,145,168,${夹(.3 + g * .9, .35, .95)})`, 夹(g * 2.2, .5, 1.5));
      c.fillStyle = "#3fb0bd"; for (const b of this.湖) if (见(b.框)) c.fill(b.路, "evenodd"); 组(this.湖, "#0f7f93", 夹(g * 2, .5, 1));
      组(this.路, "#7d7468", 夹(g * 3.4, .9, 2.6)); if (g > .16) 组(this.路, "#fbe9b8", 夹(g * 2, .5, 1.5));
    }
    /* ---------- 国界和其他路线 ---------- */
    画线(c, k) {
      const g = k * this.s; c.save(); c.transform(this.s, 0, 0, this.s, this.ox, this.oy); c.lineJoin = c.lineCap = "round";
      c.strokeStyle = "rgba(23,48,44,.72)"; c.lineWidth = 1.5 / g; c.setLineDash([7 / g, 3 / g, 1.5 / g, 3 / g]); for (const p of this.界) c.stroke(p);
      const 画 = (r, 色, 粗) => { c.strokeStyle = 色; c.lineWidth = 粗 / g; c.setLineDash(r.示意 && 色 !== "#fff" ? [5 / g, 4 / g] : []); c.stroke(r.路); }, 见 = this.其.filter(r => !r.藏), 粗 = g < .2 ? 1.5 : 2.3;
      for (const r of 见) 画(r, "#fff", 粗 + 2); for (const r of 见) 画(r, this.本 ? "#d9565f" : "#cf1f2e", 粗);
      c.setLineDash([]); c.restore();
    }
    画亮(c, k) {
      const r = this.亮; if (!r || r.藏) return;
      const g = k * this.s; c.save(); c.transform(this.s, 0, 0, this.s, this.ox, this.oy); c.lineJoin = c.lineCap = "round"; c.setLineDash([]);
      c.strokeStyle = "#fff"; c.lineWidth = 8 / g; c.stroke(r.路); c.strokeStyle = "#17302c"; c.lineWidth = 4.5 / g; c.stroke(r.路); c.restore();
    }

    /* ---------- 路线圆点：挤在一起的并成一个数字，点一下放大 ---------- */
    分群(g) {
      const 键 = Math.round(Math.log2(g) * 2) + "|" + this.其.reduce((v, r) => v + (r.藏 ? "0" : "1"), "");
      if (键 === this.群键) return; this.群键 = 键;
      const q = 2 ** (Math.round(Math.log2(g) * 2) / 2), 距 = 32 / q, 群 = [];
      for (const r of this.其.filter(r => !r.藏).sort((a, b) => a.级 - b.级)) {
        let 近 = null, 最 = 距; for (const m of 群) { const d = Math.hypot(m.x - r.点[0], m.y - r.点[1]); if (d < 最) { 最 = d; 近 = m; } }
        if (近) { 近.员.push(r); const n = 近.员.length; 近.x += (r.点[0] - 近.x) / n; 近.y += (r.点[1] - 近.y) / n; } else 群.push({ 员: [r], x: r.点[0], y: r.点[1] });
      }
      this.群 = 群.map(m => {
        const n = m.员.length, b = m.钮 = 造("button", "群" + (n > 1 ? " 多" : ""), n > 1 ? n : ""); b.type = "button"; b.setAttribute("aria-label", n > 1 ? `这一带有 ${n} 条路线，点一下放大` : `${m.员[0].名}，${概项(m.员[0]).join("，")}`);
        m.半 = n > 1 ? 13 + Math.min(7, Math.sqrt(n) * 1.6) : 9; b.style.setProperty("--径", m.半 * 2 + "px");
        b.addEventListener("click", () => this.点群(m)); return m;
      });
      this.群层.replaceChildren(...this.群.map(m => m.钮));
    }
    点群(m) {
      const 图 = this.图; if (m.员.length === 1) {
        this.当选(m.员); this.亮 = m.员[0]; const [sx, sy] = this.屏(m.x, m.y);
        if (sy > 图.h * .5) { 图.跟随 = null; 图.飞(图.图上(sx, 0)[0], 图.图上(0, sy + 图.h * .18)[1], 图.k); }      /* 手机上卡片在下半屏，别把刚点的圆点盖住 */
        图.画(); return;
      }
      const x = m.员.map(r => r.点[0]), y = m.员.map(r => r.点[1]), a = Math.min(...x), b = Math.max(...x), c = Math.min(...y), d = Math.max(...y), g = 图.k * this.s;
      const 新 = Math.min((图.w - 110) / Math.max(.1, b - a), (图.h - 110) / Math.max(.1, d - c));
      if (新 > 14 || g > 9) { this.当选(m.员); return; }          /* 起点几乎在一处，放大也分不开，直接列出来 */
      this.当选(null); 图.跟随 = null; 图.飞((a + b) / 2 * this.s + this.ox, (c + d) / 2 * this.s + this.oy, Math.max(新, g * 1.9) / this.s);
    }
    放群(占) {
      const 图 = this.图, g = 图.k * this.s, 详 = 图.详; this.分群(g); let 本屏 = null; this.单 = [];
      if (this.本) {
        const [x, y] = this.屏(...this.本.点), 显 = !详 && x > 12 && y > 12 && x < 图.w - 12 && y < 图.h - 12; this.本钮.hidden = !显;
        if (显) { 本屏 = [x, y]; this.本钮.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; 占.push([x - 17, y - 17, x + 17, y + 17]); }
      }
      for (const m of this.群) {
        let [x, y] = this.屏(m.x, m.y); const lx = m.x * this.s + this.ox, ly = m.y * this.s + this.oy;
        const 边 = 18 + m.半 * .3, 藏 = x < 边 || y < 边 || x > 图.w - 边 || y > 图.h - 边 || (详 && lx > 0 && ly > 0 && lx < 图.d.宽 && ly < 图.d.高);
        if (!藏 && 本屏) { const dx = x - 本屏[0], dy = y - 本屏[1], d = Math.hypot(dx, dy) || 1, 要 = 17 + m.半 + 2; if (d < 要) { x = 本屏[0] + dx / d * 要; y = 本屏[1] + dy / d * 要; } }
        m.钮.hidden = 藏; if (藏) continue;
        m.钮.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; 占.push([x - m.半, y - m.半, x + m.半, y + m.半]);
        if (m.员.length === 1) this.单.push([m.员[0], x, y]);
      }
      if (本屏) this.本位 = 本屏; else this.本位 = null;
    }
    /* ---------- 地名：路线地图范围内由路线自己的地名负责 ---------- */
    画名(写, 式) {
      const 图 = this.图, g = 图.k * this.s, 详 = 图.详, 限 = g > 2.6 ? 3 : g > .3 ? 2 : 1;
      if (this.本位) 写(this.本.名, ...this.本位, { ...式.点, 体: 式.点.体.replace("600", "700"), 距: 19 }, this.本.俄);
      const 里 = (x, y) => { if (!详) return false; const a = x * this.s + this.ox, b = y * this.s + this.oy; return a > 0 && b > 0 && a < 图.d.宽 && b < 图.d.高; };
      const 出 = ([中, x, y, 类, 级, 原, 高]) => {
        if (级 > 限 || 里(x, y)) return; const [a, b] = this.屏(x, y); if (a < 0 || b < 0 || a > 图.w || b > 图.h) return;
        if (类 === "峰") 式.画峰(中, a, b, 高, 原); else if (类 === "口") 写(中, a, b, 式.口, 原); else 写(中, a, b, 类 === "水" ? 式.水 : 类 === "城" ? 式.城 : 类 === "国" ? 式.国 : 式.村, 原);
      };
      const 城 = q => q[3] === "城", C = this.C, 格了 = (x, y) => g >= 1.1 && this.格.get(Math.floor(x / 格边) + "_" + Math.floor(y / 格边))?.数;
      const 总名 = C.地名.filter(q => !格了(q[1], q[2]));
      总名.filter(城).forEach(出);
      for (const [r, x, y] of this.单) 写(r.名, x, y, { ...式.点, 距: 11 }, g > 1.2 ? r.俄 : "");
      总名.filter(q => !城(q)).forEach(出);
      for (const [中, x, y, 高, 级, 原] of C.山峰) if (!格了(x, y)) 出([中, x, y, "峰", g > .14 ? 1 : 级, 原, 高]);
      if (g < .7) for (const q of C.邻国 || []) 出([q[0], q[1], q[2], "国", 1, q[3]]);
      if (g >= 1.1) { const 见 = [...this.格.values()].filter(t => t.数 && t.次 >= this.次 - 1).flatMap(t => t.数.名); 见.sort((a, b) => a[4] - b[4]).forEach(出); }
    }
  }
  /* 点了路线圆点后，左上角卡片里写什么 */
  全国层.填卡 = (卡, 员, 址, 关) => {
    卡.replaceChildren(); 卡.hidden = !员; if (!员) return;
    const 外 = r => { const e = 造("span", "外"); const a = 造("span", "", r.俄), b = 造("span", "", r.英); a.lang = "ru"; b.lang = "en"; e.append(a, " / ", b); return e; };
    if (员.length === 1) { const r = 员[0], p = 造("p"), a = 造("a", "钮 主", "看这条路线"); a.href = 址(r); p.append(a); 卡.append(造("strong", "", r.名), 外(r), 造("p", "", 概项(r).join("，")), p); }
    else { 卡.append(造("strong", "", `这里有 ${员.length} 条路线`)); const u = 造("ul", "卡列"); for (const r of 员) { const l = 造("li"), a = 造("a", "", r.名); a.href = 址(r); l.append(a, 造("span", "数", 概项(r).slice(0, 2).join("，"))); u.append(l); } 卡.append(u); }
    const x = 造("button", "", "×"); x.type = "button"; x.setAttribute("aria-label", "关闭"); x.addEventListener("click", 关); 卡.append(x);
  };
  全国层.概项 = 概项;
  window.全国层 = 全国层;
})();
