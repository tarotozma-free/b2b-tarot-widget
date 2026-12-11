/*!
 * OZMA White Label Tarot — auto-height embed helper
 * 사용법:
 *   <script src="https://sen3434-lab.github.io/b2b-tarot-widget/embed.js"></script>
 *   <div class="ozma-tarot" data-src="https://sen3434-lab.github.io/b2b-tarot-widget/widget.html?brand=..."></div>
 * iframe 높이를 위젯 내용에 맞춰 자동으로 조정합니다. (0.5KB, 의존성 없음)
 */
(function () {
  "use strict";

  function frameId(frame) {
    return frame.__ozmaId || (frame.__ozmaId = "ozma" + Math.random().toString(36).slice(2, 9));
  }

  function install(el) {
    if (!el || el.dataset.ozmaReady === "1") return;
    var src = el.getAttribute("data-src");
    if (!src) return;
    el.dataset.ozmaReady = "1";

    var frame = document.createElement("iframe");
    frame.src = src;
    frame.title = el.getAttribute("data-title") || "오늘의 타로";
    frame.loading = "lazy";
    frame.setAttribute("allowtransparency", "true");
    frame.style.cssText =
      "width:100%;max-width:440px;height:" +
      (el.getAttribute("data-height") || 690) +
      "px;border:0;border-radius:" +
      (el.getAttribute("data-radius") || 22) +
      "px;display:block;margin:0 auto;background:transparent;color-scheme:normal";
    el.appendChild(frame);
    el.style.cssText += ";display:block;width:100%";

    window.addEventListener("message", function (e) {
      var d = e.data;
      if (!d || d.type !== "ozma-tarot-height") return;
      if (e.source !== frame.contentWindow) return;
      if (typeof d.height === "number" && d.height > 200) {
        frame.style.height = Math.min(900, Math.ceil(d.height)) + "px";
      }
    });
  }

  function boot() {
    var nodes = document.querySelectorAll(".ozma-tarot, [data-ozma-tarot]");
    for (var i = 0; i < nodes.length; i++) install(nodes[i]);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  window.OzmaTarot = {
    mount: function (selector, src) {
      var el = typeof selector === "string" ? document.querySelector(selector) : selector;
      if (!el) return null;
      if (src) el.setAttribute("data-src", src);
      install(el);
      return el;
    }
  };
})();
