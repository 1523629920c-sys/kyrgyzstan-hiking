/* 离线徒步地图：拖动、滚轮/双指缩放、键盘操作、地点标记、与海拔剖面联动。
   不依赖任何外部库和在线地图。数据格式见 工具/生成地图数据.py。 */
(function () {
  "use strict";

  const 墨 = "#17302c", 线红 = "#cf1f2e", 棕 = "150,98,48", 水蓝 = "#0b6f86";
  const 宋 = '"Source Han Serif SC","Noto Serif SC","STZhongsong","Songti SC","SimSun",serif';
  const 黑 = '"PingFang SC","HarmonyOS Sans SC","Microsoft YaHei",sans-serif';
  const 慢动 = () => !matchMedia("(prefers-reduced-motion: reduce)").matches;
  const 夹 = (v, a, b) => Math.min(b, Math.max(a, v));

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
    休息: '<path d="M4 9.500h16M7.500 9.500 5.500 18M16.500 9.500l2 8.500M3 14h18"/>'
  };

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
  function 分块(线组, 闭合) {
    const 块 = new Map(), 边 = 240;
    for (const p of 线组) {
      const f = 外框(p), k = ((f[0] + f[2]) / 2 / 边 | 0) + "," + ((f[1] + f[3]) / 2 / 边 | 0);
      let b = 块.get(k);
      if (!b) 块.set(k, b = { 路: new Path2D(), 框: f.slice() });
      b.路.moveTo(p[0], p[1]);
      for (let i = 2; i < p.length; i += 2) b.路.lineTo(p[i], p[i + 1]);
      if (闭合) b.路.closePath();
      const g = b.框; g[0] = Math.min(g[0], f[0]); g[1] = Math.min(g[1], f[1]); g[2] = Math.max(g[2], f[2]); g[3] = Math.max(g[3], f[3]);
    }
    return [...块.values()];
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

  class 徒步地图 {
    constructor(容器, 数据, 底图路径, 选项 = {}) {
      this.d = 数据; this.盒 = 容器; this.选 = 选项;
      this.天 = -1; this.点 = null; this.开 = null; this.帧 = 0;
      const 粗距 = 数据.粗距 || 500; this.尺 = 数据.尺 || 14.1 / 数据.米每像素;   /* 折算成每像素 14 米的底图 */
      const u = 数据.精度, 解 = a => a.map(o => 解线(o, u));
      this.层 = {
        林: 面块(数据.林, u), 居: 面块(数据.居, u), 冰: 面块(数据.冰, u), 湖: 面块(数据.湖, u),
        河: 分块(解(数据.河)), 溪: 分块(解(数据.溪)),
        大路: 分块(解(数据.大路)), 小路: 分块(解(数据.小路)), 步道: 分块(解(数据.步道)),
        细线: 分块(数据.等高线.filter(l => l[0] % 粗距).flatMap(l => 解(l[1]))),
        粗线: 分块(数据.等高线.filter(l => l[0] % 粗距 === 0).flatMap(l => 解(l[1])))
      };
      this.段路 = 数据.分天.map(t => { const p = new Path2D(); this.截(Math.min(t.起, t.止), Math.max(t.起, t.止)).forEach((q, i) => i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1])); return p; });
      this.全路 = new Path2D(); 数据.主线.forEach((q, i) => i ? this.全路.lineTo(q[0], q[1]) : this.全路.moveTo(q[0], q[1]));

      this.面 = document.createElement("canvas"); this.面.className = "图面"; this.面.setAttribute("aria-hidden", "true");
      this.标层 = document.createElement("div"); this.标层.className = "标层";
      容器.append(this.面, this.标层);
      this.笔 = this.面.getContext("2d", { alpha: false });
      this.图 = new Image(); this.图.onload = () => { this.图好 = true; this.画(); }; this.图.src = 底图路径;
      this.建标记(); this.绑操作();
      this.初 = false;
      new ResizeObserver(() => this.量()).observe(容器);
      this.量();
    }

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
      const w = this.盒.clientWidth, h = this.盒.clientHeight;
      if (!w || !h) return;
      this.w = w; this.h = h; this.比 = Math.min(devicePixelRatio || 1, 2.5);
      this.底比 = Math.min(this.比, Math.sqrt(12e6 / (w * h * 2.25)));   /* 苹果设备的画布有面积上限 */
      this.面.width = Math.round(w * this.比); this.面.height = Math.round(h * this.比);
      this.小 = Math[this.d.总图 ? "min" : "max"](w / this.d.宽, h / this.d.高); this.大 = 9 / this.尺;
      if (!this.d.总图) {   /* 图幅太扁或太瘦时，允许露出图外的底色，也要看得到整条路线 */
        const f = 外框(new Float32Array(this.d.主线.flatMap(q => [q[0], q[1]]))), 边 = Math.min(76, w * .14);
        this.小 = Math.min(this.小, (w - 2 * 边) / Math.max(20, f[2] - f[0]), (h - 2 * 边) / Math.max(20, f[3] - f[1]));
      }
      if (!this.初) { this.初 = true; this.看全程(false); }
      else if (this.跟随) this.看(...this.跟随, false); else this.定(this.x, this.y, this.k);
    }
    定(x, y, k) {
      this.k = 夹(k, this.小, this.大);
      const a = this.w / 2 / this.k, b = this.h / 2 / this.k;
      this.x = a * 2 >= this.d.宽 ? this.d.宽 / 2 : 夹(x, a, this.d.宽 - a); this.y = b * 2 >= this.d.高 ? this.d.高 / 2 : 夹(y, b, this.d.高 - b);
      this.画();
    }
    看(a, b, 动 = true) {
      if (a > b) [a, b] = [b, a];
      const f = 外框(new Float32Array(this.截(a, b).flatMap(q => [q[0], q[1]])));
      const 边 = Math.min(76, this.w * .14);
      const k = Math.min((this.w - 2 * 边) / Math.max(20, f[2] - f[0]), (this.h - 2 * 边) / Math.max(20, f[3] - f[1]), 3.2 / this.尺);
      this.跟随 = [a, b];
      this.飞((f[0] + f[2]) / 2, (f[1] + f[3]) / 2, k, 动);
    }
    看全程(动 = true) { this.看(0, this.d.全长, 动); }
    飞(x, y, k, 动 = true) {
      cancelAnimationFrame(this.飞号);
      k = 夹(k, this.小, this.大);
      if (!动 || !慢动() || this.k === undefined) return this.定(x, y, k);
      const s = { x: this.x, y: this.y, k: Math.log(this.k) }, e = Math.log(k), t0 = performance.now(), 时 = 650;
      const 步 = t => {
        const p = 夹((t - t0) / 时, 0, 1), q = p < .5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2;
        this.定(s.x + (x - s.x) * q, s.y + (y - s.y) * q, Math.exp(s.k + (e - s.k) * q));
        if (p < 1) this.飞号 = requestAnimationFrame(步);
      };
      this.飞号 = requestAnimationFrame(步);
    }
    缩(倍, sx = this.w / 2, sy = this.h / 2, 动 = false) {
      const [x, y] = this.图上(sx, sy), k = 夹(this.k * 倍, this.小, this.大);
      const nx = x - (sx - this.w / 2) / k, ny = y - (sy - this.h / 2) / k;
      this.跟随 = null;
      动 ? this.飞(nx, ny, k) : (cancelAnimationFrame(this.飞号), this.定(nx, ny, k));
    }

    /* ---------- 操作 ---------- */
    绑操作() {
      const 指 = new Map(); let 末 = null, 动过 = 0, 速 = [0, 0], 时 = 0;
      const 位 = e => { const r = this.盒.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
      const 双 = () => { const [a, b] = [...指.values()]; return { x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, d: Math.hypot(a[0] - b[0], a[1] - b[1]) }; };
      const 面 = this.面;
      面.addEventListener("pointerdown", e => {
        if (e.button) return;
        cancelAnimationFrame(this.飞号); 面.setPointerCapture(e.pointerId);
        指.set(e.pointerId, 位(e)); 末 = 指.size === 2 ? 双() : null; 动过 = 0; 速 = [0, 0]; 时 = performance.now();
        this.盒.classList.add("拖动中");
      });
      面.addEventListener("pointermove", e => {
        const p = 位(e);
        if (!指.has(e.pointerId)) { if (e.pointerType === "mouse") this.探(p); return; }
        const 旧 = 指.get(e.pointerId); 指.set(e.pointerId, p);
        if (指.size === 1) {
          const dx = p[0] - 旧[0], dy = p[1] - 旧[1], t = performance.now(), dt = Math.max(1, t - 时);
          动过 += Math.abs(dx) + Math.abs(dy); 速 = [速[0] * .6 + dx / dt * .4, 速[1] * .6 + dy / dt * .4]; 时 = t;
          if (动过 > 3) this.跟随 = null;
          this.定(this.x - dx / this.k, this.y - dy / this.k, this.k);
        } else if (指.size === 2) {
          const n = 双(); 动过 = 99;
          if (末) { this.x -= (n.x - 末.x) / this.k; this.y -= (n.y - 末.y) / this.k; this.缩(n.d / Math.max(1, 末.d), n.x, n.y); }
          末 = n;
        }
      });
      const 放 = e => {
        if (!指.delete(e.pointerId)) return;
        末 = 指.size === 2 ? 双() : null;
        if (指.size) return;
        this.盒.classList.remove("拖动中");
        if (e.type === "pointerup" && 动过 < 5) { this.选中(null); if (e.pointerType !== "mouse") this.探(位(e), 26); }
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
      面.addEventListener("pointerup", 放); 面.addEventListener("pointercancel", 放);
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
        else if (e.key === "Escape") this.选中(null);
        else return;
        e.preventDefault();
      });
    }
    /* 找离指针最近的路线位置 */
    探(p, 容 = 18) {
      const l = this.d.主线; let 最 = 容 * 容, 果 = null;
      for (let i = 1; i < l.length; i++) {
        const a = this.屏(l[i - 1][0], l[i - 1][1]), b = this.屏(l[i][0], l[i][1]);
        const vx = b[0] - a[0], vy = b[1] - a[1], n = vx * vx + vy * vy || 1e-9;
        const t = 夹(((p[0] - a[0]) * vx + (p[1] - a[1]) * vy) / n, 0, 1);
        const d = (a[0] + t * vx - p[0]) ** 2 + (a[1] + t * vy - p[1]) ** 2;
        if (d < 最) { 最 = d; 果 = l[i - 1][2] + t * (l[i][2] - l[i - 1][2]); }
      }
      this.报(果);
    }
    报(公里) { this.设点(公里); this.选.当移动 && this.选.当移动(公里); }
    设点(公里) { if (this.点 !== 公里) { this.点 = 公里; this.画(); } }
    设天(i) { this.天 = i; this.画(); }

    /* ---------- 地点标记 ---------- */
    建标记() {
      this.标 = this.d.地点.map((p, i) => {
        const b = document.createElement("button");
        b.type = "button"; b.className = "标 类" + p.类; b.dataset.级 = p.级;
        b.setAttribute("aria-label", `${[p.名, p.俄, p.英].filter(Boolean).join("，")}${this.d.示意 ? "" : `，第 ${p.公里} 公里`}，海拔 ${p.海拔} 米`);
        b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${图形[p.类]}</svg>`;
        b.addEventListener("click", () => this.选中(this.开 === i ? null : i));
        this.标层.append(b); return b;
      });
    }
    选中(i, 飞过去 = false) {
      this.开 = i;
      this.标.forEach((b, j) => b.classList.toggle("选中", j === i));
      if (i !== null && 飞过去) { const p = this.d.地点[i]; this.跟随 = null; this.飞(p.x, p.y, Math.max(this.k, 2.4 / this.尺)); }
      this.选.当选中 && this.选.当选中(i === null ? null : this.d.地点[i]);
      this.画();
    }

    /* ---------- 绘制 ---------- */
    画() { if (!this.帧 && this.w) this.帧 = requestAnimationFrame(() => { this.帧 = 0; this.画一帧(); }); }
    /* 地形、森林、等高线、道路画在一张比屏幕大一圈的缓存上；拖动时直接搬，出圈或停下缩放后才重画 */
    画底(x, y, k) {
      const w = Math.ceil(this.w * 1.5), h = Math.ceil(this.h * 1.5), 比 = this.底比, 层 = this.层, d = this.d;
      const 布 = this.存 ? this.存.布 : document.createElement("canvas");
      if (布.width !== Math.round(w * 比) || 布.height !== Math.round(h * 比)) { 布.width = Math.round(w * 比); 布.height = Math.round(h * 比); }
      const c = 布.getContext("2d", { alpha: false }), 左 = x - w / 2 / k, 上 = y - h / 2 / k, 右 = x + w / 2 / k, 下 = y + h / 2 / k;
      const 见 = f => f[2] >= 左 && f[0] <= 右 && f[3] >= 上 && f[1] <= 下;
      const 描 = (块, 色, 粗, 虚) => { c.strokeStyle = 色; c.lineWidth = 粗 / k; c.setLineDash(虚 ? 虚.map(v => v / k) : []); for (const b of 块) if (见(b.框)) c.stroke(b.路); };
      const 填 = (块, 色) => { c.fillStyle = 色; for (const b of 块) if (见(b.框)) c.fill(b.路, "evenodd"); };
      c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = this.d.总图 ? "#e0e7e5" : "#e4ebe4"; c.fillRect(0, 0, 布.width, 布.height);
      c.setTransform(比 * k, 0, 0, 比 * k, -左 * k * 比, -上 * k * 比);
      c.lineJoin = c.lineCap = "round"; c.imageSmoothingQuality = "high";
      if (this.图好) c.drawImage(this.图, 0, 0, d.宽, d.高);
      c.globalCompositeOperation = "multiply";
      填(层.林, "#b9d3ac"); 填(层.居, "#e6ddd6"); 填(层.冰, "#dcf0f7");
      c.globalCompositeOperation = "source-over";
      描(层.细线, `rgba(${棕},${夹(.16 + k * .09, .16, .42)})`, k < 1 ? .5 : .7);
      描(层.粗线, `rgba(${棕},${夹(.4 + k * .08, .4, .7)})`, k < 1 ? .8 : 1.15);
      if (k * this.尺 > .7) 描(层.溪, "rgba(38,140,163,.75)", 夹(k * .55, .6, 1.4));
      描(层.河, "#2b91a8", 夹(k * .9, 1.1, 3));
      填(层.湖, "#3fb0bd"); 描(层.湖, "#0f7f93", 1);
      描(层.步道, "rgba(60,70,66,.75)", 夹(k * .6, .7, 1.4), [4, 3]);
      描(层.小路, "rgba(255,255,255,.85)", 夹(k * 1.3, 1.6, 4)); 描(层.小路, "rgba(96,92,84,.8)", 夹(k * .6, .8, 1.6), [7, 2.5]);
      描(层.大路, "#7d7468", 夹(k * 2, 2.4, 6)); 描(层.大路, "#fbf3dc", 夹(k * 1.3, 1.3, 4.2));
      this.存 = { 布, x, y, k, w, h, 比, 图好: this.图好, 屏: [this.w, this.h] };
    }
    画一帧() {
      const c = this.笔, k = this.k, 比 = this.比, d = this.d;
      let m = this.存;
      const 废 = !m || m.比 !== this.底比 || m.图好 !== this.图好 || m.屏[0] !== this.w || m.屏[1] !== this.h;
      const 出圈 = () => Math.abs(this.x - m.x) * k > (m.w - this.w) / 2 || Math.abs(this.y - m.y) * k > (m.h - this.h) / 2;
      clearTimeout(this.补画);
      if (废 || (m.k === k && 出圈())) { this.画底(this.x, this.y, k); m = this.存; }
      else if (m.k !== k) this.补画 = setTimeout(() => { this.画底(this.x, this.y, this.k); this.画(); }, 110);
      c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = this.d.总图 ? "#e0e7e5" : "#e4ebe4"; c.fillRect(0, 0, this.面.width, this.面.height);
      c.setTransform(比 * k, 0, 0, 比 * k, 比 * (this.w / 2 - this.x * k), 比 * (this.h / 2 - this.y * k));
      c.lineJoin = c.lineCap = "round";
      if (m.k !== k && this.图好) c.drawImage(this.图, 0, 0, d.宽, d.高);
      c.drawImage(m.布, m.x - m.w / 2 / m.k, m.y - m.h / 2 / m.k, m.w / m.k, m.h / m.k);

      this.画主线(c, k);
      c.setLineDash([]); c.setTransform(比, 0, 0, 比, 0, 0);
      this.占 = this.避让();
      this.画箭头(c); this.放标记(); this.画字(c); this.画比例尺(c); this.画图框(c);
      if (this.点 !== null) {
        const q = this.在(this.点), [x, y] = this.屏(q[0], q[1]);
        c.beginPath(); c.arc(x, y, 8, 0, 7); c.fillStyle = "#fff"; c.fill(); c.lineWidth = 3.5; c.strokeStyle = 墨; c.stroke();
      }
    }
    /* 按钮、署名、地点卡片占住的地方，标签绕开 */
    避让() {
      const r = this.盒.getBoundingClientRect();
      return [...this.盒.children].filter(e => e !== this.面 && e !== this.标层 && !e.hidden).map(e => { const q = e.getBoundingClientRect(); return [q.left - r.left, q.top - r.top, q.right - r.left, q.bottom - r.top]; });
    }
    画主线(c, k) {
      /* 主线：白边红线；看某一天时，其余天变细变淡 */
      c.setLineDash([]);
      c.strokeStyle = "rgba(255,255,255,.92)"; c.lineWidth = 7.4 / k; c.stroke(this.全路);
      if (this.d.示意) c.setLineDash([9 / k, 7 / k]);
      if (this.天 < 0) { c.strokeStyle = 线红; c.lineWidth = 4 / k; c.stroke(this.全路); }
      else {
        c.strokeStyle = "#dc8d8f"; c.lineWidth = 3 / k; c.stroke(this.全路);
        c.strokeStyle = "#fff"; c.lineWidth = 8.6 / k; c.stroke(this.段路[this.天]);
        c.strokeStyle = 线红; c.lineWidth = 5 / k; c.stroke(this.段路[this.天]);
      }
    }
    画箭头(c) {
      if (this.d.往返 || this.d.示意 || this.d.总图) return;
      const 段 = 150 / this.k * this.d.米每像素 / 1000;
      c.strokeStyle = "#fff"; c.lineWidth = 1.7; c.lineCap = c.lineJoin = "round";
      for (let g = 段 / 2; g < this.d.全长; g += 段) {
        const a = this.在(g - .02), b = this.在(g + .02), [x, y] = this.屏((a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
        if (x < 0 || y < 0 || x > this.w || y > this.h) continue;
        const r = Math.atan2(b[1] - a[1], b[0] - a[0]), s = 2.6;
        c.beginPath(); c.moveTo(x + Math.cos(r + 2.4) * s, y + Math.sin(r + 2.4) * s); c.lineTo(x + Math.cos(r) * s * .8, y + Math.sin(r) * s * .8); c.lineTo(x + Math.cos(r - 2.4) * s, y + Math.sin(r - 2.4) * s); c.stroke();
      }
    }
    放标记() {
      const 细 = this.k * this.尺, 限 = 细 > 1.7 ? 3 : 细 > .72 ? 2 : 1, 边 = 24, 放 = [];
      const 序 = this.d.地点.map((p, i) => i).sort((a, b) => (b === this.开) - (a === this.开) || this.d.地点[a].级 - this.d.地点[b].级);
      for (const i of 序) {
        const p = this.d.地点[i], b = this.标[i], [x, y] = this.屏(p.x, p.y);
        const 显 = !p.藏 && (p.级 <= 限 || i === this.开) && x > 边 && y > 边 && x < this.w - 边 && y < this.h - 边 && !放.some(q => Math.hypot(q[0] - x, q[1] - y) < 25);
        b.hidden = !显;
        if (!显) continue;
        放.push([x, y, i]); b.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
        this.占.push([x - 14, y - 14, x + 14, y + 14]);
      }
      this.已放 = 放;
    }
    画字(c) {
      const 撞 = f => this.占.some(g => f[0] < g[2] && f[2] > g[0] && f[1] < g[3] && f[3] > g[1]);
      const 写 = (字, x, y, 式, 副 = "") => {
        if (!字) { 字 = 副; 副 = ""; }                              /* 没有中文名的，直接用当地原名 */
        if (副 && 写一(字, x, y, 式, 副)) return true;
        return 写一(字, x, y, 式, "");
      };
      const 写一 = (字, x, y, 式, 副) => {
        const 副体 = `${/(\d+)px/.exec(式.体)[1] > 14 ? "500 12px" : "500 11px"} ${黑}`;
        c.font = 式.体; let w = c.measureText(字).width; if (副) { c.font = 副体; w = Math.max(w, c.measureText(副).width); }
        const h = 式.高 + (副 ? 13 : 0);
        for (const [ax, ay] of 式.位) {
          const cx = x + ax * (w / 2 + (式.距 || 0)), cy = y + ay * (h / 2 + (式.距 || 0)), f = [cx - w / 2 - 2, cy - h / 2 - 1, cx + w / 2 + 2, cy + h / 2 + 1];
          if (f[0] < 26 || f[1] < 26 || f[2] > this.w - 26 || f[3] > this.h - 26 || 撞(f)) continue;
          const 齐 = ax > .5 ? "left" : ax < -.5 ? "right" : "center", tx = 齐 === "left" ? -w / 2 : 齐 === "right" ? w / 2 : 0;
          const 描写 = (t, 体, ty, 色) => { c.font = 体; c.strokeText(t, tx, ty); c.fillStyle = 色; c.fillText(t, tx, ty); };
          c.save(); c.translate(cx, cy); c.textAlign = 齐; c.textBaseline = "middle"; c.lineJoin = "round";
          c.lineWidth = 式.边 || 3.5; c.strokeStyle = 式.底 || "rgba(248,250,247,.92)";
          if (副) 描写(副, 副体, 式.高 / 2, 式.副色 || 式.色);
          if (式.斜) c.transform(1, 0, .22, 1, 0, 0);               /* 水系用左斜宋体，地形图的老规矩 */
          描写(字, 式.体, 副 ? -6.5 : 0, 式.色); c.restore();
          this.占.push(f); return true;
        }
        return false;
      };
      const 四周 = [[1, 0], [-1, 0], [0, 1], [0, -1]], 细 = this.k * this.尺, 限 = 细 > 1.5 ? 3 : 细 > .75 ? 2 : 1;
      for (const [x, y, i] of this.已放) {
        const p = this.d.地点[i];
        if (p.类 === "水源" && i !== this.开) continue;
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
        const [sx, sy] = this.屏(x, y);
        if (sx < 0 || sy < 0 || sx > this.w || sy > this.h || 撞([sx - 5, sy - 5, sx + 5, sy + 5])) continue;
        if (写(`${n || 原 || ""} ${高}`, sx, sy, { 体: `500 12px ${黑}`, 高: 15, 位: 四周, 距: 7, 色: "#5b3d1e", 边: 3 }, n && 细 > .75 ? 原 : "")) {
          c.beginPath(); c.moveTo(sx, sy - 5); c.lineTo(sx + 4.6, sy + 3.4); c.lineTo(sx - 4.6, sy + 3.4); c.closePath(); c.fillStyle = "#5b3d1e"; c.strokeStyle = "#fff"; c.lineWidth = 2; c.stroke(); c.fill();
        }
      }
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
    画比例尺(c) {
      const 米每 = this.d.米每像素 / this.k, 目 = 米每 * 110;
      const 档 = [100, 200, 500, 1000, 2000, 5000, 10000, 20000, 50000, 100000, 200000].filter(v => v <= 目).pop() || 100, w = 档 / 米每;
      const x = this.w - 34 - w, y = this.h - 38;
      c.lineCap = "butt";
      for (let i = 0; i < 4; i++) { c.fillStyle = i % 2 ? "#fff" : 墨; c.fillRect(x + w / 4 * i, y, w / 4, 5); }
      c.strokeStyle = 墨; c.lineWidth = 1; c.strokeRect(x, y, w, 5);
      c.font = `600 12px ${黑}`; c.textAlign = "right"; c.textBaseline = "alphabetic"; c.lineWidth = 3.5; c.strokeStyle = "rgba(248,250,247,.9)";
      const 字 = 档 >= 1000 ? 档 / 1000 + " 公里" : 档 + " 米"; c.strokeText(字, x + w, y - 5); c.fillStyle = 墨; c.fillText(字, x + w, y - 5);
    }
    /* 地形图式图框：黑白相间的经纬分度条，拖动时跟着走 */
    画图框(c) {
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
  徒步地图.图形 = 图形;
  window.徒步地图 = 徒步地图;
})();
