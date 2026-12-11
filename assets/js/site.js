/* ===========================================================
   77 战队 · 站点公共脚本
   =========================================================== */
(function () {
  "use strict";

  var ICON = {
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    arrowUp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>',
    right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg>'
  };

  var NAV = [
    ["index.html", "首页", "01"],
    ["about.html", "跑团介绍", "02"],
    ["daily.html", "日常跑步", "03"],
    ["checkin.html", "自律打卡", "04"],
    ["events.html", "赛事风采", "05"],
    ["party.html", "跑友聚会", "06"],
    ["knowledge.html", "跑步知识", "07"],
    ["gear.html", "运动装备", "08"],
    ["join.html", "加入我们", "09"]
  ];

  var page = document.body.getAttribute("data-page") || "";

  /* ---------------- 导航 / 页脚 ---------------- */
  function buildChrome() {
    var hd = document.getElementById("siteHeader");
    if (hd) {
      var links = NAV.map(function (n) {
        var active = (n[0] === page) ? " is-active" : "";
        var cta = (n[0] === "join.html") ? " is-cta" : "";
        return '<a class="' + (active + cta).trim() + '" href="' + n[0] + '">' + n[1] + "</a>";
      }).join("");
      hd.className = "site-header";
      hd.innerHTML =
        '<div class="wrap nav">' +
          '<a class="brand" href="index.html" aria-label="77战队首页">' +
            '<span class="brand__mark">77</span>' +
            '<span class="brand__text"><b>七七战队</b><span>RUN CLUB · 奔赴热爱</span></span>' +
          "</a>" +
          '<nav class="nav__links" aria-label="主导航">' + links + "</nav>" +
          '<div class="nav__right">' +
            '<button class="burger" id="burger" aria-label="打开菜单" aria-expanded="false"><span></span><span></span><span></span></button>' +
          "</div>" +
        "</div>";

      // 抽屉挂在 body 上，避免被 header 的 backdrop-filter 限制定位
      var drawerHTML =
        '<div class="drawer" id="drawer">' +
          '<nav aria-label="移动导航">' +
            NAV.map(function (n) {
              return '<a href="' + n[0] + '"><i>' + n[2] + "</i>" + n[1] + "</a>";
            }).join("") +
          "</nav>" +
          '<div class="drawer__foot">' +
            '<a class="btn btn--pink" href="join.html">加入 77 战队 ' + ICON.arrow + "</a>" +
            "<span>每周二 / 四 6:30 晨跑 · 周六 7:00 长距离</span>" +
            '<span>集合点：城市公园东门 · 彩色跑道起点</span>' +
          "</div>" +
        "</div>";
      if (!document.getElementById("drawer")) {
        hd.insertAdjacentHTML("afterend", drawerHTML);
      }
    }

    var ft = document.getElementById("siteFooter");
    if (ft) {
      ft.className = "site-footer";
      ft.innerHTML =
        '<div class="wrap">' +
          '<div class="foot-grid">' +
            '<div class="foot-brand">' +
              "<b>七七战队</b>" +
              "<p>一群人，一座城，一条跑道。<br>我们不追速度，只追那种「今天也跑完了」的踏实感。</p>" +
              '<p style="color:rgba(251,247,241,.42);font-size:11.5px;letter-spacing:.12em">SLOGAN · 奔赴热爱，自在奔跑</p>' +
            "</div>" +
            '<div class="foot-col"><h4>逛一逛</h4>' +
              '<a href="about.html">跑团介绍 &amp; 章程</a><a href="daily.html">日常跑步时间线</a>' +
              '<a href="checkin.html">自律打卡</a><a href="events.html">赛事活动风采</a>' +
              '<a href="party.html">跑友聚会</a></div>' +
            '<div class="foot-col"><h4>学一点</h4>' +
              '<a href="knowledge.html">跑步知识专区</a><a href="checkin.html#tools">配速与心率</a>' +
              '<a href="gear.html">运动装备推荐</a><a href="join.html#faq">新人常见问题</a></div>' +
            '<div class="foot-col"><h4>找到我们</h4>' +
              "<span>微信：77zhandui</span><span>邮箱：77zhandui@163.com</span>" +
              "<span>集合点：城市公园东门</span>" +
              '<a href="join.html" style="color:#FF2E63;font-weight:700;margin-top:6px">加入跑团 →</a></div>' +
          "</div>" +
          '<div class="foot-bottom"><span>© <span id="year">2026</span> 七七战队 · 77 RUN CLUB</span>' +
          "<span>本站照片与视频均由战队队员拍摄，仅用于跑团内部记录与展示</span></div>" +
        "</div>";
      var y = document.getElementById("year");
      if (y) y.textContent = new Date().getFullYear();
    }

    // 移动端菜单
    var burger = document.getElementById("burger");
    var drawer = document.getElementById("drawer");
    if (burger && drawer) {
      burger.addEventListener("click", function () {
        var open = drawer.classList.toggle("is-open");
        burger.classList.toggle("is-open", open);
        burger.setAttribute("aria-expanded", open ? "true" : "false");
        document.body.style.overflow = open ? "hidden" : "";
      });
      drawer.addEventListener("click", function (e) {
        if (e.target.closest("a")) {
          drawer.classList.remove("is-open");
          burger.classList.remove("is-open");
          document.body.style.overflow = "";
        }
      });
    }
  }

  /* ---------------- 滚动状态 ---------------- */
  function scrollUI() {
    var hd = document.getElementById("siteHeader");
    var bar = document.getElementById("progress");
    var top = document.getElementById("toTop");
    function onScroll() {
      var y = window.pageYOffset || document.documentElement.scrollTop;
      if (hd) hd.classList.toggle("is-stuck", y > 24);
      if (top) top.classList.toggle("is-show", y > 600);
      if (bar) {
        var h = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    if (top) {
      top.innerHTML = ICON.arrowUp;
      top.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  /* ---------------- 入场动画 ---------------- */
  function reveals() {
    var els = document.querySelectorAll("[data-reveal]");
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("is-in");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------------- 数字滚动 ---------------- */
  function counters() {
    var els = document.querySelectorAll("[data-count]");
    if (!els.length || !("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        var target = parseFloat(el.getAttribute("data-count"));
        var dec = el.getAttribute("data-dec") ? parseInt(el.getAttribute("data-dec"), 10) : 0;
        var start = performance.now();
        var dur = 1400;
        function tick(now) {
          var p = Math.min(1, (now - start) / dur);
          var eased = 1 - Math.pow(1 - p, 3);
          var val = target * eased;
          el.textContent = dec ? val.toFixed(dec) : Math.round(val).toLocaleString("en-US");
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        obs.unobserve(el);
      });
    }, { threshold: 0.4 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------------- 进度条 ---------------- */
  function progressBars() {
    var els = document.querySelectorAll("[data-bar]");
    if (!els.length || !("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.style.width = (el.getAttribute("data-bar") || 0) + "%"; });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        el.style.width = (el.getAttribute("data-bar") || 0) + "%";
        io.unobserve(el);
      });
    }, { threshold: 0.3 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------------- 灯箱 ---------------- */
  var LB = {
    items: [], idx: 0, box: null, media: null, info: null, count: null
  };

  function buildLightbox() {
    if (LB.box) return;
    var d = document.createElement("div");
    d.className = "lightbox";
    d.id = "lightbox";
    d.innerHTML =
      '<div class="lb__bar"><span class="lb__count" id="lbCount"></span>' +
      '<button class="lb__close" id="lbClose" aria-label="关闭">' + ICON.close + "</button></div>" +
      '<div class="lb__stage">' +
        '<div class="lb__media">' +
          '<button class="lb__nav lb__nav--prev" id="lbPrev" aria-label="上一张">' + ICON.left + "</button>" +
          '<div id="lbStage"></div>' +
          '<button class="lb__nav lb__nav--next" id="lbNext" aria-label="下一张">' + ICON.right + "</button>" +
        "</div>" +
        '<div class="lb__info" id="lbInfo"></div>' +
      "</div>";
    document.body.appendChild(d);
    LB.box = d;
    LB.media = d.querySelector("#lbStage");
    LB.info = d.querySelector("#lbInfo");
    LB.count = d.querySelector("#lbCount");

    d.querySelector("#lbClose").addEventListener("click", closeLB);
    d.querySelector("#lbPrev").addEventListener("click", function (e) { e.stopPropagation(); step(-1); });
    d.querySelector("#lbNext").addEventListener("click", function (e) { e.stopPropagation(); step(1); });
    d.addEventListener("click", function (e) {
      if (e.target === d) closeLB();
    });
    document.addEventListener("keydown", function (e) {
      if (!d.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLB();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    });
  }

  function renderLB() {
    var it = LB.items[LB.idx];
    if (!it) return;
    LB.media.innerHTML = it.type === "video"
      ? '<video src="' + it.src + '" poster="' + (it.poster || "") + '" controls autoplay playsinline></video>'
      : '<img src="' + it.src + '" alt="' + (it.title || "") + '">';
    LB.info.innerHTML =
      '<div class="meta">' + (it.meta || "") + "</div>" +
      "<h3>" + (it.title || "") + "</h3>" +
      "<p>" + (it.desc || "") + "</p>";
    LB.count.textContent = (LB.idx + 1) + " / " + LB.items.length;
  }

  function step(n) {
    LB.idx = (LB.idx + n + LB.items.length) % LB.items.length;
    renderLB();
  }

  function openLB(items, idx) {
    buildLightbox();
    LB.items = items;
    LB.idx = idx || 0;
    renderLB();
    LB.box.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeLB() {
    if (!LB.box) return;
    LB.box.classList.remove("is-open");
    LB.media.innerHTML = "";
    document.body.style.overflow = "";
  }

  function galleries() {
    document.addEventListener("click", function (e) {
      var trigger = e.target.closest("[data-lightbox]");
      if (!trigger) return;
      e.preventDefault();
      var scope = trigger.getAttribute("data-gallery");
      var pool = scope ? Array.prototype.slice.call(document.querySelectorAll('[data-lightbox][data-gallery="' + scope + '"]'))
                       : Array.prototype.slice.call(document.querySelectorAll("[data-lightbox]"));
      var items = pool.map(function (el) {
        return {
          src: el.getAttribute("data-src"),
          type: el.getAttribute("data-type") || "image",
          poster: el.getAttribute("data-poster") || "",
          title: el.getAttribute("data-title") || "",
          meta: el.getAttribute("data-meta") || "",
          desc: el.getAttribute("data-desc") || ""
        };
      });
      openLB(items, Math.max(0, pool.indexOf(trigger)));
    });
  }

  /* ---------------- 筛选 ---------------- */
  function filters() {
    document.querySelectorAll("[data-filter-group]").forEach(function (group) {
      var targetSel = group.getAttribute("data-filter-target");
      var target = document.querySelector(targetSel);
      if (!target) return;
      group.addEventListener("click", function (e) {
        var chip = e.target.closest("[data-filter]");
        if (!chip) return;
        var val = chip.getAttribute("data-filter");
        group.querySelectorAll("[data-filter]").forEach(function (c) {
          c.classList.toggle("is-active", c === chip);
        });
        var shown = 0;
        target.querySelectorAll("[data-cat]").forEach(function (card) {
          var ok = val === "all" || card.getAttribute("data-cat").split(" ").indexOf(val) > -1;
          card.style.display = ok ? "" : "none";
          if (ok) shown++;
        });
        var empty = target.querySelector("[data-empty]");
        if (empty) empty.style.display = shown ? "none" : "";
      });
    });
  }

  /* ---------------- 折叠 ---------------- */
  function accordion() {
    document.querySelectorAll(".acc__item").forEach(function (item) {
      var btn = item.querySelector(".acc__btn");
      var panel = item.querySelector(".acc__panel");
      if (!btn || !panel) return;
      if (item.classList.contains("is-open")) {
        panel.style.maxHeight = panel.scrollHeight + "px";
      }
      btn.addEventListener("click", function () {
        var open = item.classList.contains("is-open");
        // 同一容器内手风琴
        var sibs = item.parentElement.querySelectorAll(".acc__item");
        sibs.forEach(function (s) {
          if (s !== item) {
            s.classList.remove("is-open");
            var p = s.querySelector(".acc__panel");
            if (p) p.style.maxHeight = "0px";
          }
        });
        item.classList.toggle("is-open", !open);
        panel.style.maxHeight = open ? "0px" : panel.scrollHeight + "px";
        btn.setAttribute("aria-expanded", open ? "false" : "true");
      });
    });
  }

  /* ---------------- 吐司 ---------------- */
  var toastTimer;
  function toast(msg) {
    var t = document.getElementById("toast");
    if (!t) {
      t = document.createElement("div");
      t.id = "toast";
      document.body.appendChild(t);
    }
    t.innerHTML = ICON.check + "<span>" + msg + "</span>";
    t.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("is-show"); }, 2800);
  }
  window.toast = toast;

  /* ---------------- 复制 ---------------- */
  function copyable() {
    document.querySelectorAll("[data-copy]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var val = btn.getAttribute("data-copy");
        var done = function () { toast("已复制：" + val); };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(val).then(done, function () { fallbackCopy(val); done(); });
        } else {
          fallbackCopy(val); done();
        }
      });
    });
    function fallbackCopy(v) {
      var ta = document.createElement("textarea");
      ta.value = v;
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(ta);
    }
  }

  /* ---------------- 表单校验 ---------------- */
  function forms() {
    document.querySelectorAll("[data-form]").forEach(function (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var ok = true;
        form.querySelectorAll("[data-require]").forEach(function (input) {
          var field = input.closest(".field");
          var val = (input.value || "").trim();
          var bad = !val;
          if (input.type === "checkbox") bad = !input.checked;
          if (input.type === "email" && val) bad = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
          if (input.type === "tel" && val) bad = !/^[0-9+\-\s]{6,20}$/.test(val);
          if (field) field.classList.toggle("is-bad", bad);
          if (bad && ok) {
            ok = false;
            (input.focus ? input.focus({ preventScroll: true }) : null);
            if (input.scrollIntoView) input.scrollIntoView({ block: "center", behavior: "smooth" });
          }
        });
        if (!ok) {
          toast("还有必填项没有填好");
          return;
        }
        var success = form.querySelector("[data-success]");
        var submit = form.querySelector('[type="submit"]');
        if (success) {
          form.querySelectorAll(".field, .field-row, .form-actions, .notice").forEach(function (el) {
            el.style.display = "none";
          });
          success.style.display = "block";
        }
        if (submit) { submit.disabled = true; submit.textContent = "已提交"; }
        toast("提交成功，队长会尽快联系你");
        success.scrollIntoView({ block: "center", behavior: "smooth" });
      });
      form.querySelectorAll("[data-require]").forEach(function (input) {
        input.addEventListener("input", function () {
          var f = input.closest(".field");
          if (f) f.classList.remove("is-bad");
        });
        input.addEventListener("change", function () {
          var f = input.closest(".field");
          if (f) f.classList.remove("is-bad");
        });
      });
    });
  }

  /* ---------------- 配速 / 心率计算 ---------------- */
  function paceCalc() {
    var box = document.getElementById("paceTool");
    if (!box) return;
    var dist = box.querySelector("#pcDist");
    var min = box.querySelector("#pcMin");
    var sec = box.querySelector("#pcSec");
    var out = box.querySelector("#pcOut");
    function calc() {
      var d = parseFloat(dist.value);
      var m = parseFloat(min.value || 0);
      var s = parseFloat(sec.value || 0);
      var total = m * 60 + s;
      if (!d || !total) {
        out.innerHTML = '<span class="kpi-empty">填入距离与用时，自动算出配速和预测成绩</span>';
        return;
      }
      var perKm = total / d;
      var pm = Math.floor(perKm / 60);
      var ps = Math.round(perKm % 60);
      if (ps === 60) { pm += 1; ps = 0; }
      var speed = d / (total / 3600);
      var half = perKm * 21.0975, full = perKm * 42.195;
      function fmt(t) {
        var h = Math.floor(t / 3600);
        var mm = Math.floor((t % 3600) / 60);
        var ss = Math.round(t % 60);
        return (h ? h + ":" : "") + (h && mm < 10 ? "0" : "") + mm + ":" + (ss < 10 ? "0" : "") + ss;
      }
      out.innerHTML =
        '<div class="pc-res"><div><b>' + pm + "'" + (ps < 10 ? "0" : "") + ps + '"</b><span>平均配速 / 公里</span></div>' +
        "<div><b>" + speed.toFixed(1) + "</b><span>时速 km/h</span></div>" +
        "<div><b>" + fmt(half) + "</b><span>按此配速半马</span></div>" +
        "<div><b>" + fmt(full) + "</b><span>按此配速全马</span></div></div>";
    }
    [dist, min, sec].forEach(function (i) {
      if (i) i.addEventListener("input", calc);
    });
    calc();
  }

  function hrCalc() {
    var box = document.getElementById("hrTool");
    if (!box) return;
    var age = box.querySelector("#hrAge");
    var rest = box.querySelector("#hrRest");
    var out = box.querySelector("#hrOut");
    function calc() {
      var a = parseFloat(age.value);
      var r = parseFloat(rest.value || 60);
      if (!a) { out.innerHTML = '<span class="kpi-empty">填入年龄，查看你的训练心率区间</span>'; return; }
      var max = 220 - a;
      var zones = [
        ["Z1 恢复", .5, .6, "热身、排酸、散步式慢跑"],
        ["Z2 有氧", .6, .7, "能聊天的轻松跑，打基础最重要的区间"],
        ["Z3 节奏", .7, .8, "马拉松配速跑，提升耐力"],
        ["Z4 阈值", .8, .9, "乳酸阈值训练，喘但能坚持"],
        ["Z5 最大", .9, 1, "间歇冲刺，每周不超过总跑量 8%"]
      ];
      var rows = zones.map(function (z) {
        var lo = Math.round(max * z[1]);
        var hi = Math.round(max * z[2]);
        return "<tr><td><b>" + z[0] + "</b></td><td>" + lo + " – " + hi + "</td><td>" + z[3] + "</td></tr>";
      }).join("");
      var reserve = Math.round(((max - r) * 0.7) + r);
      out.innerHTML =
        '<div class="hr-res"><p>最大心率估算 <b>' + max + ' 次/分</b>（220 − 年龄），储备心率法有氧上限约 <b>' + reserve + ' 次/分</b>。</p>' +
        '<table><thead><tr><th>区间</th><th>心率（次/分）</th><th>体感与用途</th></tr></thead><tbody>' + rows + "</tbody></table>" +
        '<p style="font-size:12.5px;color:var(--muted);margin:0">估算值仅作参考，服用药物、心血管疾病或长期未运动者请先咨询医生。</p></div>';
    }
    [age, rest].forEach(function (i) { if (i) i.addEventListener("input", calc); });
    calc();
  }

  /* ---------------- 打卡 ---------------- */
  var CI_KEY = "team77_checkins_v1";
  function ciData() {
    try { return JSON.parse(localStorage.getItem(CI_KEY)) || []; } catch (e) { return []; }
  }
  function ciSave(arr) {
    try { localStorage.setItem(CI_KEY, JSON.stringify(arr)); } catch (e) {}
  }
  function checkin() {
    var btn = document.getElementById("doCheckin");
    if (!btn) return;
    var modal = document.getElementById("ciModal");
    var form = document.getElementById("ciForm");
    var todayEl = document.getElementById("ciToday");
    var myCount = document.getElementById("myCount");
    var myKm = document.getElementById("myKm");
    var streak = document.getElementById("myStreak");

    function render() {
      var arr = ciData();
      var today = new Date().toISOString().slice(0, 10);
      var mine = arr.filter(function (x) { return x.mine; });
      var todayCount = arr.filter(function (x) { return x.date === today; }).length;
      var base = parseInt((todayEl && todayEl.getAttribute("data-base")) || "36", 10);
      if (todayEl) todayEl.textContent = base + (todayCount ? todayCount : 0);
      if (myCount) myCount.textContent = mine.length;
      if (myKm) myKm.textContent = mine.reduce(function (s, x) { return s + (x.km || 0); }, 0).toFixed(1);
      if (streak) {
        var days = {};
        mine.forEach(function (x) { days[x.date] = 1; });
        var n = 0, d = new Date();
        while (days[d.toISOString().slice(0, 10)]) { n++; d.setDate(d.getDate() - 1); }
        streak.textContent = n;
      }
      var list = document.getElementById("myList");
      if (list) {
        if (!mine.length) {
          list.innerHTML = '<li class="empty">还没有记录，点右边按钮完成第一次打卡。</li>';
        } else {
          list.innerHTML = mine.slice(-6).reverse().map(function (x) {
            return "<li><b>" + x.date.slice(5) + "</b><span>" + x.km + " km · " + x.type + "</span><em>" + x.pace + "</em></li>";
          }).join("");
        }
      }
      // 今日已打卡
      if (mine.some(function (x) { return x.date === today; })) {
        btn.textContent = "今天已打卡 ✓";
        btn.classList.add("is-done");
      }
    }

    btn.addEventListener("click", function () {
      if (modal) {
        modal.classList.add("is-open");
        document.body.style.overflow = "hidden";
        var d = new Date();
        var dt = document.getElementById("ciDate");
        if (dt) dt.value = d.toISOString().slice(0, 10);
      }
    });
    if (modal) {
      modal.addEventListener("click", function (e) {
        if (e.target === modal || e.target.closest("[data-close]")) {
          modal.classList.remove("is-open");
          document.body.style.overflow = "";
        }
      });
    }
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var km = parseFloat(document.getElementById("ciKm").value || 0);
        var min = parseFloat(document.getElementById("ciMin").value || 0);
        var type = document.getElementById("ciType").value;
        if (!km || !min) { toast("请填入距离和用时"); return; }
        var pace = min / km;
        var pm = Math.floor(pace / 60), ps = Math.round(pace % 60);
        var dt = document.getElementById("ciDate").value || new Date().toISOString().slice(0, 10);
        var arr = ciData();
        arr.push({
          date: dt, km: km, min: min, type: type, mine: true,
          pace: pm + "'" + (ps < 10 ? "0" : "") + ps + '"'
        });
        ciSave(arr);
        modal.classList.remove("is-open");
        document.body.style.overflow = "";
        form.reset();
        render();
        toast("打卡成功 · " + km + " km 已记录，明天见");
      });
    }
    render();
  }

  /* ---------------- 复制日历热力图 & 排名动画 ---------------- */
  function rankBars() {
    document.querySelectorAll(".rank").forEach(function (list) {
      setTimeout(function () {
        list.querySelectorAll(".rank__bar i").forEach(function (bar) {
          bar.style.width = (bar.getAttribute("data-v") || 0) + "%";
        });
      }, 200);
    });
  }

  /* ---------------- 页内锚点高亮 ---------------- */
  function tocSpy() {
    var toc = document.querySelector("[data-toc]");
    if (!toc) return;
    var links = Array.prototype.slice.call(toc.querySelectorAll("a[href^='#']"));
    var targets = links.map(function (a) { return document.querySelector(a.getAttribute("href")); });
    function spy() {
      var pos = window.scrollY + 140, idx = 0;
      targets.forEach(function (t, i) {
        if (t && t.offsetTop <= pos) idx = i;
      });
      links.forEach(function (a, i) { a.classList.toggle("is-active", i === idx); });
    }
    window.addEventListener("scroll", spy, { passive: true });
    spy();
  }

  /* ---------------- 初始化 ---------------- */
  document.addEventListener("DOMContentLoaded", function () {
    buildChrome();
    scrollUI();
    reveals();
    counters();
    progressBars();
    galleries();
    filters();
    accordion();
    copyable();
    forms();
    paceCalc();
    hrCalc();
    checkin();
    rankBars();
    tocSpy();
  });
})();