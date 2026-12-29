/* Dijital Öğretmen: yazdırma kenar payı (yazdir-pay.js)
   Yazıcılar kâğıdın kenarındaki 4-5 mm'yi basamaz. Kenara 5 mm'den yakın yazı, çizgi ya da
   resim taşıyan sayfalar yazdırılırken küçültülür; hiçbir şey kesilmez. Kenarı zaten uygun
   olan dosyalara dokunulmaz. <body data-kenar-payli> olan sayfalarda çalışmaz. */
(function () {
  "use strict";
  if (window.__doPay) return;
  window.__doPay = true;
  var SEC = ".page,.sayfa,.a4,.a4-sayfa,.print-page,.kagit,.paper,.worksheet,.calisma-sayfasi,.yaprak";
  var ORAN = 0.945, SINIR = 5 / 210;

  function kenarSifir() {
    function bak(kurallar) {
      for (var i = 0; i < kurallar.length; i++) {
        var k = kurallar[i];
        if (k.type === 6 && /margin(-top|-left)?:\s*0(px|mm|cm)?\s*(;|\}|$)/.test(k.cssText)) return true;
        if (k.cssRules && k.type === 4 && bak(k.cssRules)) return true;
      }
      return false;
    }
    for (var i = 0; i < document.styleSheets.length; i++) {
      try { if (bak(document.styleSheets[i].cssRules || [])) return true; } catch (e) {}
    }
    return false;
  }
  function sayfalar() {
    return Array.prototype.filter.call(document.querySelectorAll(SEC), function (e) {
      if (e.parentElement && e.parentElement.closest(SEC)) return false;
      var r = e.getBoundingClientRect();
      if (!r.width || !r.height) return true;
      var o = r.height / r.width;
      return o > 0.6 && o < 1.6;
    });
  }
  function gorunen(c) {
    var saydam = /^(transparent|rgba\(0, 0, 0, 0\))$/.test(c.backgroundColor), beyaz = c.backgroundColor === "rgb(255, 255, 255)";
    if (!saydam && !beyaz) return true;
    if (c.backgroundImage !== "none") return true;
    return ["Top", "Right", "Bottom", "Left"].some(function (y) { return parseFloat(c["border" + y + "Width"]) > 0 && c["border" + y + "Style"] !== "none"; });
  }
  function gerekli(s) {
    var R = s.getBoundingClientRect();
    if (!R.width) return false;
    if (gorunen(getComputedStyle(s))) return true;
    if (["::before", "::after"].some(function (p) { var c = getComputedStyle(s, p); return c.content !== "none" && c.content !== "normal" && gorunen(c); })) return true;
    var pay = R.width * SINIR * (R.width > R.height ? 210 / 297 : 1), l = s.querySelectorAll("*");
    for (var i = 0; i < l.length && i < 6000; i++) {
      var e = l[i], r = e.getBoundingClientRect();
      if (!r.width || !r.height) continue;
      if (r.left - R.left >= pay && r.top - R.top >= pay && R.right - r.right >= pay && R.bottom - r.bottom >= pay) continue;
      if (e.closest("[data-indir-gizle],.no-print,.noprint,.do-sayfa-bar")) continue;
      if (/^(img|svg|canvas)$/i.test(e.tagName)) return true;
      var c = getComputedStyle(e);
      if (c.visibility === "hidden" || c.opacity === "0") continue;
      if (gorunen(c)) return true;
      for (var n = e.firstChild; n; n = n.nextSibling) {
        if (n.nodeType !== 3 || !n.nodeValue.trim()) continue;
        var a = document.createRange(); a.selectNodeContents(n);
        var t = a.getBoundingClientRect();
        if (t.left - R.left < pay || t.top - R.top < pay || R.right - t.right < pay || R.bottom - t.bottom < pay) return true;
      }
    }
    return false;
  }
  function kaldir() { var s = document.getElementById("do-pay-stil"); if (s) s.remove(); }
  window.addEventListener("beforeprint", function (o) {
    if (!o.isTrusted) return;            // indir.js'in PDF hazırlığı: orada pay zaten var
    kaldir();
    try {
      if (!document.body || document.body.hasAttribute("data-kenar-payli") || !kenarSifir()) return;
      var l = sayfalar();
      if (!l.length || !l.some(gerekli)) return;
      l.forEach(function (e) { e.classList.add("do-payli"); });
      var s = document.createElement("style");
      s.id = "do-pay-stil";
      s.textContent = "@media print{.do-payli{transform:scale(" + ORAN + ") !important;transform-origin:50% 50% !important}}";
      document.head.appendChild(s);
    } catch (h) {}
  });
  window.addEventListener("afterprint", kaldir);
})();
