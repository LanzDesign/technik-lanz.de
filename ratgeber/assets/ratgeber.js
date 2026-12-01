/* Werbemittel erst nach Einwilligung laden (Drittanbieter-Cookies).
   Nutzt dieselbe Einwilligung wie das Cookie-Banner der Hauptseite (localStorage "cookieConsent", Kategorie marketing). */
(function () {
  var KEY = "cookieConsent";

  function consent() {
    try { var c = JSON.parse(localStorage.getItem(KEY) || "null"); return !!(c && c.marketing); }
    catch (e) { return false; }
  }
  function saveConsent() {
    try {
      var c = JSON.parse(localStorage.getItem(KEY) || "null") || { necessary: true, analytics: false };
      c.marketing = true;
      localStorage.setItem(KEY, JSON.stringify(c));
    } catch (e) {}
  }

  // HTML aus <template> einsetzen und enthaltene <script>-Tags ausführen
  function activate(box) {
    if (box.dataset.geladen) return;
    var tpl = box.querySelector("template");
    if (!tpl) return;
    box.dataset.geladen = "1";
    var ziel = box.querySelector(".wm-ziel");
    ziel.innerHTML = tpl.innerHTML;
    ziel.querySelectorAll("script").forEach(function (alt) {
      var neu = document.createElement("script");
      for (var i = 0; i < alt.attributes.length; i++) neu.setAttribute(alt.attributes[i].name, alt.attributes[i].value);
      neu.text = alt.text;
      alt.parentNode.replaceChild(neu, alt);
    });
    ziel.querySelectorAll("iframe").forEach(function (f) { f.setAttribute("loading", "lazy"); });
    ziel.querySelectorAll("a").forEach(function (a) { a.setAttribute("rel", "sponsored nofollow noopener"); a.setAttribute("target", "_blank"); });
    box.classList.add("wm-aktiv");
  }

  function lazy(box) {
    if (!("IntersectionObserver" in window)) return activate(box);
    var io = new IntersectionObserver(function (e) {
      if (e[0].isIntersecting) { io.disconnect(); activate(box); }
    }, { rootMargin: "300px" });
    io.observe(box);
  }

  var boxen = document.querySelectorAll("[data-wm]");
  boxen.forEach(function (box) {
    var btn = box.querySelector(".wm-laden");
    if (btn) btn.addEventListener("click", function () {
      var immer = box.querySelector(".wm-immer");
      if (immer && immer.checked) {
        saveConsent();
        boxen.forEach(function (b) { lazy(b); });
      }
      activate(box);
    });
    if (consent()) lazy(box);
  });
})();
