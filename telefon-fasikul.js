/* Dijital Öğretmen - Okuma Yazma Öğreniyorum bölümünün telefon görünümü.
   Yalnızca 700 pikselden dar ekranda çalışır; tablet ve bilgisayar görünümü değişmez.
   Kartlara dokunmaz: harf düğmeleri sayfadaki kartlardan kendiliğinden kurulur,
   yeni fasikül ya da kitapçık kartı eklenince düğmesi de kendiliğinden çıkar. */
(function () {
  "use strict";
  var kok = document.getElementById("page-fasikul");
  if (!kok || document.getElementById("tf-ust")) return;
  var KEY = "do-telefon-fasikul";

  /* Başlıkları ve kartları oku */
  var gruplar = [], son = null;
  Array.prototype.forEach.call(kok.children, function (e) {
    if (e.classList.contains("alt-baslik")) { son = { ad: e.textContent.trim(), kutular: [] }; gruplar.push(son); }
    else if (son && e.classList.contains("cards")) son.kutular.push(e);
  });
  function kartlar(g) {
    var l = [];
    g.kutular.forEach(function (k) { l = l.concat(Array.prototype.slice.call(k.querySelectorAll("a.card"))); });
    return l;
  }
  function baslik(k) { var h = k.querySelector("h3"); return h ? h.textContent.trim() : ""; }
  function kucuk(s) { return s.toLocaleLowerCase("tr"); }

  var satirlar = [], bolumler = [], fas = { ad: "Fasiküller", tur: "harf", oge: [] };
  gruplar.forEach(function (g) {
    var m = g.ad.match(/^\d+\. Ses Grubu · (.+)$/);
    if (m) {
      satirlar.push(m[1].trim().split(/\s+/));
      kartlar(g).forEach(function (k) {
        var s = baslik(k).match(/^(.+?) Ses(?:i|leri) /);
        if (s) fas.oge.push({ kart: k, harf: kucuk(s[1]).split(/\s+ve\s+/) });
      });
      return;
    }
    if (!bolumler.length) bolumler.push(fas);
    var b = { ad: g.ad.split("·")[0].trim().replace("Kitaplarım", "Kitapları"), tur: "liste", oge: [] };
    var onceki = [];
    kartlar(g).forEach(function (k) {
      var t = baslik(k), o = { kart: k }, h = t.match(/^Okuma Kitapçığım \d+ · (.+)$/);
      if (h) {
        var tum = h[1].trim().split(/\s+/);
        o.harf = tum.filter(function (x) { return onceki.indexOf(x) < 0; });
        onceki = tum; b.tur = "harf";
      } else {
        o.etiket = t.indexOf("·") > -1 ? t.split("·").pop().trim() : t.replace(/^Çizgi Çalışmaları\s*/, "").replace(/[()]/g, "");
      }
      b.oge.push(o);
    });
    /* Tatil ödevleri: ikinci ödev eklenince düğmeler çıkar, en yenisi açık gelir */
    if (/^Tatil/.test(b.ad)) {
      b.sonAcik = true;
      b.oge.forEach(function (o) { o.etiket = baslik(o.kart).split("·")[0].replace(/\s*Ödev(im|i)?\s*$/, "").trim(); });
      if (b.oge.length > 1) b.tur = "secenek";
    }
    if (b.tur === "liste" && b.oge.length > 3) b.tur = "secenek";
    if (b.oge.length) bolumler.push(b);
  });
  if (!fas.oge.length || bolumler[0] !== fas) return;

  var st = document.createElement("style");
  st.textContent =
    "#tf-ust,#tf-alt{display:none}" +
    "@media(max-width:700px){" +
    "#page-fasikul .cat-hero{padding:8px 12px;margin-bottom:10px;gap:10px;border-radius:14px}" +
    "#page-fasikul .cat-hero>div{min-width:0;flex:1}#page-fasikul .cat-hero h2{font-size:1.02rem;line-height:1.2;overflow-wrap:break-word}#page-fasikul .cat-hero p{display:none}" +
    "#page-fasikul .cat-hero-icon{padding:4px;width:36px;height:36px;border-radius:9px}#page-fasikul .cat-hero-icon svg{width:24px;height:24px}" +
    "#page-fasikul .back-btn{display:none}" + /* üst çubukta geri ve ana sayfa düğmesi zaten var */
    "#page-fasikul>.alt-baslik,#page-fasikul>.cards{display:none!important}" +
    "#page-fasikul>.cards.tf-ac{display:block!important;margin:0}" +
    "#page-fasikul>.cards.tf-ac>.card{display:none!important}" +
    "#page-fasikul>.cards.tf-ac>.card.tf-sec{display:flex!important;margin:0 0 14px}" +
    /* düğmeler açıklamanın üstüne gelsin */
    "#page-fasikul .card.tf-sec .card-body{display:flex;flex-wrap:wrap;gap:6px;flex:1;min-width:0}" +
    "#page-fasikul .card.tf-sec .card-body h3,#page-fasikul .card.tf-sec .card-body p{width:100%;margin:0}" +
    "#page-fasikul .card.tf-sec .card-body p{order:9;margin-top:4px}" +
    "#page-fasikul .card.tf-sec .card-body .card-indir{margin:0}" +
    "#tf-ust{display:block}" +
    ".tf-sekme{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-bottom:12px}" +
    ".tf-sekme button{font:600 .76rem/1.2 Poppins,sans-serif;min-height:42px;padding:4px 3px;letter-spacing:-.01em;border-radius:12px;border:2px solid #C9D5E6;background:#fff;color:#16345C}" +
    ".tf-sekme button.on{background:#16345C;border-color:#16345C;color:#fff}" +
    ".tf-harfler{background:#fff;border-radius:16px;padding:10px;margin-bottom:12px;display:grid;gap:7px;box-shadow:0 3px 12px rgba(15,40,90,.13)}" +
    ".tf-satir{display:grid;grid-template-columns:repeat(6,1fr);gap:7px}" +
    ".tf-harfler button,.tf-bos{position:relative;font:600 1.35rem/1 Poppins,sans-serif;height:42px;border-radius:12px;border:2px solid #E3B23C;background:#FFF6DD;color:#16345C;padding:0 0 3px;display:flex;align-items:center;justify-content:center;gap:12px}" +
    ".tf-harfler button.on{background:#16345C;border-color:#16345C;color:#fff}" +
    ".tf-bos{border:2px dashed #CBD3DE;background:#F6F8FB;color:#A3AEBD}" +
    ".tf-harfler em{position:absolute;top:-8px;right:-4px;font:700 .58rem/1 Poppins,sans-serif;background:#C62828;color:#fff;border-radius:8px;padding:3px 6px}" +
    ".tf-secenek{grid-template-columns:repeat(3,1fr)}.tf-secenek button{font-size:.8rem;padding:0 4px;height:42px}" +
    "#tf-alt.on{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:0 0 20px}" +
    "#tf-alt button{font:600 .88rem/1 Poppins,sans-serif;height:46px;border-radius:12px;border:2px solid #16345C;background:#fff;color:#16345C}" +
    "#tf-alt button:disabled{opacity:.35}" +
    "}";
  document.head.appendChild(st);

  var ust = document.createElement("div"), alt = document.createElement("div");
  ust.id = "tf-ust"; alt.id = "tf-alt";
  kok.insertBefore(ust, kok.querySelector(".alt-baslik"));
  kok.appendChild(alt);

  var bi = 0, harf = null, sira = {};
  try { var k = JSON.parse(sessionStorage.getItem(KEY) || "{}"); if (bolumler[k.b]) bi = k.b; harf = k.h || null; sira = k.s || {}; } catch (e) {}

  function secili(b) {
    if (b.tur === "harf") {
      for (var i = 0; i < b.oge.length; i++) if (harf && b.oge[i].harf.indexOf(harf) > -1) return i;
      return b.oge.length - 1; /* ilk açılışta en yeni ses */
    }
    return b.oge[sira[bi]] ? sira[bi] : (b.sonAcik ? b.oge.length - 1 : 0);
  }
  function sec(i) {
    var b = bolumler[bi], o = b.oge[i]; if (!o) return;
    if (b.tur === "harf") { if (o.harf.indexOf(harf) < 0) harf = o.harf[o.harf.length - 1]; } else sira[bi] = i;
    ciz();
  }
  function dugme(yazi, on, fn) {
    var d = document.createElement("button"); d.type = "button"; d.innerHTML = yazi;
    if (on) { d.className = "on"; d.setAttribute("aria-pressed", "true"); }
    d.onclick = fn; return d;
  }
  function ciz() {
    var b = bolumler[bi], s = secili(b);
    ust.innerHTML = ""; alt.innerHTML = "";
    var sek = document.createElement("div"); sek.className = "tf-sekme";
    bolumler.forEach(function (x, i) { sek.appendChild(dugme(x.ad, i === bi, function () { bi = i; ciz(); })); });
    ust.appendChild(sek);

    if (b.tur === "harf") {
      var p = document.createElement("div"); p.className = "tf-harfler";
      satirlar.forEach(function (hs) {
        var r = document.createElement("div"); r.className = "tf-satir"; var var_ = false, n = 0;
        while (n < hs.length) {
          var i = -1; b.oge.forEach(function (o, j) { if (o.harf.indexOf(hs[n]) > -1) i = j; });
          if (i < 0) { var y = document.createElement("span"); y.className = "tf-bos"; y.textContent = hs[n]; r.appendChild(y); n++; continue; }
          var_ = true;
          var o = b.oge[i], d = dugme(o.harf.map(function (h) { return "<span>" + h + "</span>"; }).join(""), i === s, (function (j) { return function () { sec(j); }; })(i));
          d.setAttribute("aria-label", baslik(o.kart));
          if (o.harf.length > 1) d.style.gridColumn = "span " + o.harf.length;
          if (i === b.oge.length - 1) d.insertAdjacentHTML("beforeend", "<em>YENİ</em>");
          r.appendChild(d); n += o.harf.length;
        }
        if (var_) p.appendChild(r);
      });
      ust.appendChild(p);
    } else if (b.tur === "secenek") {
      var q = document.createElement("div"); q.className = "tf-harfler tf-secenek"; if (b.sonAcik) q.style.gridTemplateColumns = "1fr 1fr";
      b.oge.forEach(function (o, i) { q.appendChild(dugme(o.etiket, i === s, function () { sec(i); })); });
      ust.appendChild(q);
    }

    kok.querySelectorAll(".tf-sec,.tf-ac").forEach(function (e) { e.classList.remove("tf-sec", "tf-ac"); });
    (b.tur === "liste" ? b.oge : [b.oge[s]]).forEach(function (o) { o.kart.classList.add("tf-sec"); o.kart.parentNode.classList.add("tf-ac"); });

    alt.className = b.tur === "liste" ? "" : "on";
    if (b.tur !== "liste") {
      var g = dugme("‹ Önceki", false, function () { sec(s - 1); }), i2 = dugme("Sonraki ›", false, function () { sec(s + 1); });
      g.disabled = s === 0; i2.disabled = s === b.oge.length - 1; alt.appendChild(g); alt.appendChild(i2);
    }
    try { sessionStorage.setItem(KEY, JSON.stringify({ b: bi, h: harf, s: sira })); } catch (e) {}
  }

  /* Kartın üstünde sağa sola kaydırınca komşu harfe geç */
  var x0 = null, y0 = 0;
  kok.addEventListener("touchstart", function (e) {
    x0 = innerWidth <= 700 && e.touches.length === 1 && e.target.closest(".tf-sec") ? e.touches[0].clientX : null; y0 = e.touches[0].clientY;
  }, { passive: true });
  kok.addEventListener("touchend", function (e) {
    if (x0 === null || bolumler[bi].tur === "liste") return;
    var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.8) sec(secili(bolumler[bi]) + (dx < 0 ? 1 : -1));
  }, { passive: true });
  ciz();
})();
