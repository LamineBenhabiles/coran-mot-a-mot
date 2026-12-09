/* Balayer (droite = suivant, gauche = précédent) pour changer de verset, cœur pour les favoris, fête en fin de sourate */
(function () {
  var get = function (k, d) { try { var x = JSON.parse(localStorage.getItem(k)); return x == null ? d : x; } catch (e) { return d; } };
  var set = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  var S = 0, V = 0;
  var st = document.createElement("style");
  st.textContent =
    ".carte{position:relative}" +
    ".flip:not(.inv) .face:not(.dos),.flip.inv .face.dos{min-height:var(--hc,0px);justify-content:center}" +
    "#coeur{position:absolute;top:10px;inset-inline-end:10px;z-index:3;width:42px;height:42px;border-radius:99px;border:1px solid var(--line);background:var(--card);color:var(--mut);font-size:20px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}" +
    "#coeur[aria-pressed=true]{color:#d6264b;border-color:#d6264b}" +
    "#coeur.pop{animation:cpop .35s}@keyframes cpop{50%{transform:scale(1.35)}}" +
    ".carte.gl-g{animation:glg .25s}.carte.gl-d{animation:gld .25s}" +
    "@keyframes glg{from{transform:translateX(40px);opacity:.3}}@keyframes gld{from{transform:translateX(-40px);opacity:.3}}" +
    "#fete{position:fixed;inset:0;z-index:50;pointer-events:none;overflow:hidden}" +
    "#fete .bl{position:absolute;bottom:-90px;font-size:46px;animation:monte var(--d) cubic-bezier(.3,.1,.5,1) forwards}" +
    "@keyframes monte{to{transform:translate(var(--x),calc(-1 * var(--h)))}}" +
    "#fete .bl.boum{animation:none;transition:transform .18s,opacity .18s;transform:translate(var(--x),calc(-1 * var(--h))) scale(1.8);opacity:0}" +
    "#fete .cf{position:absolute;width:8px;height:12px;border-radius:2px;animation:eclat .9s ease-out forwards}" +
    "@keyframes eclat{to{transform:translate(var(--dx),var(--dy)) rotate(540deg);opacity:0}}" +
    "#bravo{position:fixed;inset:0;z-index:51;opacity:0;transition:opacity .4s;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.35);padding:24px}" +
    "#bravo.x{opacity:1}#bravo div{background:var(--card);color:var(--ink);border-radius:22px;padding:24px 20px;text-align:center;max-width:340px;box-shadow:0 20px 60px -20px rgba(0,0,0,.5)}" +
    "#bravo b{display:block;font-size:26px;margin:6px 0}#bravo p{color:var(--mut);margin:6px 0 16px}" +
    "#bravo button{border:0;background:var(--red);color:var(--card);border-radius:14px;min-height:48px;padding:0 20px;font:600 16px Literata,serif;cursor:pointer;width:100%}" +
    "#bravo button.s{background:none;color:var(--mut);margin-top:6px;font-weight:400}";
  document.head.appendChild(st);

  // ---- favoris
  function favs() { return get("favoris", []); }
  function estFav() { return favs().some(function (f) { return f.s === S && f.v === V; }); }
  function majCoeur() { var b = document.getElementById("coeur"); if (!b) return; var on = estFav(); b.setAttribute("aria-pressed", on); b.textContent = on ? "♥" : "♡"; b.title = on ? "Retirer des favoris" : "Ajouter aux favoris"; }
  function basculer() {
    var L = favs(), i = L.findIndex(function (f) { return f.s === S && f.v === V; });
    if (i >= 0) L.splice(i, 1);
    else {
      var a = "", fr = "";
      try { var x = D.find(function (y) { return y.n === V; }); a = x.w.map(function (w) { return w.a; }).join(" "); fr = x.fr; } catch (e) {}
      L.unshift({ s: S, v: V, a: a, fr: fr, t: Date.now() });
    }
    set("favoris", L); majCoeur();
    var b = document.getElementById("coeur"); b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop");
  }
  var vu0 = self.lecture && lecture.vu;
  if (vu0) lecture.vu = function (s, v) { S = s; V = v; vu0.apply(this, arguments); majCoeur(); };

  // ---- fête
  function fete() {
    var f = document.createElement("div"); f.id = "fete"; document.body.appendChild(f);
    var E = ["🎈", "🎈", "🎈", "🎉", "🎈", "✨"], W = innerWidth, H = innerHeight;
    for (var i = 0; i < 22; i++) (function (i) {
      var b = document.createElement("span"); b.className = "bl"; b.textContent = E[i % E.length];
      var h = H * (0.45 + Math.random() * 0.45), d = 1.4 + Math.random() * 1.2;
      b.style.left = (Math.random() * (W - 40)) + "px"; b.style.setProperty("--x", (Math.random() * 80 - 40) + "px");
      b.style.setProperty("--h", h + "px"); b.style.setProperty("--d", d + "s"); b.style.animationDelay = (i * 0.07) + "s";
      f.appendChild(b);
      setTimeout(function () {
        var r = b.getBoundingClientRect(); b.classList.add("boum");
        var C = ["#e63946", "#f4a261", "#2a9d8f", "#e9c46a", "#7b3fa0", "#1d5fb4"];
        for (var k = 0; k < 10; k++) {
          var c = document.createElement("i"); c.className = "cf"; c.style.background = C[k % C.length];
          c.style.left = (r.left + r.width / 2) + "px"; c.style.top = (r.top + r.height / 2) + "px";
          var ang = Math.random() * 6.28, dist = 40 + Math.random() * 70;
          c.style.setProperty("--dx", Math.cos(ang) * dist + "px"); c.style.setProperty("--dy", Math.sin(ang) * dist + "px");
          f.appendChild(c);
        }
      }, (d + i * 0.07) * 1000);
    })(i);
    var nom = (document.querySelector("h1") || {}).textContent || "la sourate";
    var o = document.createElement("div"); o.id = "bravo";
    o.innerHTML = '<div><span style="font-size:40px">🎉</span><b>Bravo !</b><p>Tu as terminé ' + nom.replace(/^Sourate\s*/, "la sourate ").replace(/</g, "&lt;") + '.</p><button id="bvok">Retour aux sourates</button><button class="s" id="bvst">Rester ici</button></div>';
    document.body.appendChild(o);
    setTimeout(function () { o.style.opacity = 1; }, 1900);
    document.getElementById("bvok").onclick = function () { location.href = "../"; };
    document.getElementById("bvst").onclick = function () { o.remove(); f.remove(); };
    setTimeout(function () { if (f.parentNode) f.remove(); }, 6000);
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("#next.fin");
    if (b) { e.preventDefault(); e.stopPropagation(); fete(); }
  }, true);

  // ---- balayer
  document.addEventListener("DOMContentLoaded", function () {
    var c = document.getElementById("page");
    if (!c) return;
    var b = document.createElement("button"); b.id = "coeur"; b.type = "button"; b.textContent = "♡";
    b.addEventListener("click", function (e) { e.stopPropagation(); basculer(); });
    c.appendChild(b); majCoeur();
    // la carte remplit au moins l'écran (entre le haut de la carte et la barre du bas)
    var taille = function () {
      var nav = document.querySelector("nav.bar"), r = c.getBoundingClientRect(), top = r.top + scrollY;
      var h = innerHeight - top - (nav ? nav.offsetHeight : 0) - 14;
      c.style.setProperty("--hc", Math.max(260, h) + "px");
    };
    taille(); addEventListener("resize", taille); setTimeout(taille, 400);
    var x0 = null, y0 = 0, t0 = 0;
    c.addEventListener("touchstart", function (e) { if (e.touches.length !== 1) { x0 = null; return; } x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; t0 = Date.now(); }, { passive: true });
    c.addEventListener("touchend", function (e) {
      if (x0 == null) return;
      var t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0; x0 = null;
      if (Math.abs(dx) < 60 || Math.abs(dy) > Math.abs(dx) * 0.6 || Date.now() - t0 > 800) return;
      var sh = document.getElementById("sheet"); if (sh && sh.classList.contains("open")) return;
      var btn = document.getElementById(dx > 0 ? "next" : "prev"); // sens du moṣḥaf : vers la droite = suivant
      if (!btn || btn.disabled) return;
      btn.click();
      if (!btn.classList.contains("fin")) { c.classList.remove("gl-g", "gl-d"); void c.offsetWidth; c.classList.add(dx > 0 ? "gl-d" : "gl-g"); }
    });
  });
})();
