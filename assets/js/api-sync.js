/* 77战队官网 · 内容同步脚本（渐进增强）
   - 后台 API 可达时：用最新内容实时替换页面对应区块（日常时间线 / 入团二维码）
   - API 不可达时：保留页面原有静态 HTML，网站照常可用
   - API 地址解析优先级：URL 参数 ?api= → window.API_BASE → 无则跳过（纯静态）
   上线切换：域名就绪后在页面里内联 <script>window.API_BASE="https://api.你的域名.com"</script> 即可激活。 */
(function () {
  "use strict";

  var API_BASE = new URLSearchParams(location.search).get("api") || window.API_BASE || "";
  if (!API_BASE) return; // 未配置 API 地址：保持静态站点
  API_BASE = API_BASE.replace(/\/+$/, "");
  var TIMEOUT = 4000;

  function getJSON(path) {
    return new Promise(function (resolve, reject) {
      var xhr = new XMLHttpRequest();
      xhr.open("GET", API_BASE + path, true);
      xhr.timeout = TIMEOUT;
      xhr.onload = function () {
        if (xhr.status === 200) {
          try { resolve(JSON.parse(xhr.responseText)); } catch (e) { reject(e); }
        } else reject(new Error("HTTP " + xhr.status));
      };
      xhr.onerror = function () { reject(new Error("网络错误")); };
      xhr.ontimeout = function () { reject(new Error("超时")); };
      xhr.send();
    });
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  var WEEK = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];

  /* ---------- 日常时间线（daily.html） ---------- */
  function syncDaily() {
    var tl = document.querySelector("#tl .wrap");
    if (!tl) return;
    getJSON("/api/public/daily").then(function (res) {
      var list = res.data || [];
      if (!list.length) return;
      tl.classList.add("api-synced");

      var byMonth = {};
      var order = [];
      list.forEach(function (item) {
        var key = String(item.date || "").slice(0, 7); // 2026-12
        if (!byMonth[key]) { byMonth[key] = []; order.push(key); }
        byMonth[key].push(item);
      });

      var html = '<nav class="months" aria-label="按月跳转">';
      order.forEach(function (key, i) { html += '<a href="#m' + i + '">' + key.replace("-", ".") + "</a>"; });
      html += "</nav>";

      order.forEach(function (key, mi) {
        var days = byMonth[key];
        days.forEach(function (item) {
          var parts = String(item.date || "").split("-");
          var day = parts[2] ? parseInt(parts[2], 10) : "";
          var week = WEEK[new Date(String(item.date).replace(/-/g, "/")).getDay()] || "";
          html += '<div class="day" id="m' + mi + '" style="scroll-margin-top:90px">';
          html += '<div class="day__date"><b>' + esc(day) + "</b><span>" + esc(parts[0] + "." + parts[1]) + " · " + esc(week) + "</span><em>" + esc(item.type || "日常") + "</em></div>";
          html += '<div class="day__head">';
          if (item.pinned) {
            html += '<span style="display:inline-flex;align-items:center;gap:6px;font-size:10px;font-weight:800;letter-spacing:.12em;color:#fff;background:var(--pink);padding:4px 9px;border-radius:100px;margin-bottom:10px">置顶 · ' + esc((item.title || "").slice(0, 14)) + "</span>";
          }
          html += "<h3>" + esc(item.title || "") + "</h3>";
          if (item.facts && item.facts.length) {
            html += '<div class="facts">';
            item.facts.forEach(function (f) { html += "<span>" + esc(f) + "</span>"; });
            html += "</div>";
          }
          if (item.description) html += "<p>" + esc(item.description) + "</p>";

          var photos = item.photos || [];
          if (photos.length) {
            html += '<div class="day__photos">';
            photos.forEach(function (p) {
              var cap = p.caption || "";
              if (p.type === "video") {
                html += '<a class="ph" href="javascript:;" data-lightbox data-gallery="daily" data-type="video" data-src="' + esc(p.url) + '" data-poster="' + esc(p.poster || "") + '" data-title="' + esc(cap || "视频") + '" data-meta="视频" data-desc="">';
                html += '<img src="' + esc(p.poster || p.url) + '" alt="视频封面" loading="lazy">';
                html += '<span class="ph__play"><i><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></i></span>';
                html += '<span class="ph__cap">' + esc(cap || "视频") + "</span></a>";
              } else {
                html += '<a class="ph" href="javascript:;" data-lightbox data-gallery="daily" data-src="' + esc(p.url) + '" data-title="' + esc(cap || "") + '" data-meta="' + esc(item.date || "") + '" data-desc="">';
                html += '<img src="' + esc(p.thumb || p.url) + '" alt="' + esc(cap || "跑步照片") + '" loading="lazy">';
                html += '<span class="ph__cap">' + esc(cap || "") + "</span></a>";
              }
            });
            html += "</div>";
          }
          html += "</div></div>";
        });
      });
      tl.innerHTML = html;
    }).catch(function () { /* API 不可达：保留静态内容 */ });
  }

  /* ---------- 入团群二维码（join.html 及任何 .qr[data-qr]） ---------- */
  function syncQR() {
    var qrImg = document.querySelector("img[data-qr]");
    if (!qrImg) return;
    getJSON("/api/public/banners").then(function (res) {
      var qr = (res.data || []).filter(function (b) { return b.type === "二维码" && b.active !== false && b.image; })[0];
      if (qr) {
        qrImg.src = qr.image;
        qrImg.classList.add("api-synced");
        var tip = document.querySelector("[data-qr-expire]");
        if (tip && qr.expireDate) tip.textContent = "二维码有效期至 " + qr.expireDate + "，过期请到后台「跑团旗帜」更新";
      }
    }).catch(function () { /* 保留静态二维码 */ });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { syncDaily(); syncQR(); });
  } else {
    syncDaily(); syncQR();
  }
})();