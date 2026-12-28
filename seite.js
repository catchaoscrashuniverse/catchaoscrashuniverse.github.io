// Ohne dieses Skript steht die ganze Seite trotzdem da. Es speichert nichts und schickt nichts.
(function () {
  // Schleifen: laufen nur im Sichtfeld, bei "Bewegung reduzieren" erst auf Knopfdruck
  var ruhig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll(".szene").forEach(function (s) {
    var v = s.querySelector("video"), k = s.querySelector(".halt"), will = !ruhig, da = false;
    function stell() {
      if (will && da) { var p = v.play(); if (p) p.catch(function () {}); } else v.pause();
      k.classList.toggle("aus", !will); k.setAttribute("aria-label", will ? k.dataset.halt : k.dataset.los);
    }
    v.addEventListener("playing", function () { v.classList.add("an"); });
    k.hidden = false; k.addEventListener("click", function () { will = !will; stell(); });
    new IntersectionObserver(function (e) { da = e[0].isIntersecting; stell(); }, { threshold: .25 }).observe(s);
    stell();
  });
  // Sprachliste: Tipp daneben oder Escape schliesst sie
  var liste = document.querySelector("details.sprachen");
  if (liste) {
    document.addEventListener("click", function (e) { if (!liste.contains(e.target)) liste.open = false; });
    document.addEventListener("keydown", function (e) { if (e.key == "Escape" && liste.open) { liste.open = false; liste.querySelector("summary").focus(); } });
  }
  // Fehlerseite: nur die Sprache des Browsers zeigen, ohne Treffer bleiben Deutsch und Englisch stehen
  if (document.body.classList.contains("fehler")) {
    var alle = [].slice.call(document.querySelectorAll(".weg>div")), treffer = null;
    (navigator.languages || [navigator.language || ""]).some(function (l) {
      l = l.toLowerCase(); var b = l.split("-")[0]; if (b == "zh") b = /hant|tw|hk|mo/.test(l) ? "zh-Hant" : "zh-Hans";
      return treffer = alle.filter(function (d) { return d.lang == b; })[0];
    });
    if (treffer) alle.forEach(function (d) { d.hidden = d != treffer; });
  }
})();
