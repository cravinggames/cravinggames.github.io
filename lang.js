// Lingua della pagina: quella scelta (salvata), altrimenti quella del browser (italiano o inglese).
(function () {
  var saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  var lang = saved || ((navigator.language || "en").toLowerCase().indexOf("it") === 0 ? "it" : "en");
  var root = document.documentElement;
  function set(l) {
    root.setAttribute("data-lang", l);
    root.setAttribute("lang", l);
    var b = document.querySelectorAll(".lang button");
    for (var i = 0; i < b.length; i++) b[i].setAttribute("aria-pressed", b[i].getAttribute("data-set") === l ? "true" : "false");
    try { localStorage.setItem("lang", l); } catch (e) {}
  }
  set(lang);
  document.addEventListener("DOMContentLoaded", function () {
    set(root.getAttribute("data-lang"));
    var b = document.querySelectorAll(".lang button");
    for (var i = 0; i < b.length; i++) b[i].addEventListener("click", function () { set(this.getAttribute("data-set")); });
  });
})();
