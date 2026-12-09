/* Balayer (droite = suivant, gauche = précédent) pour changer de verset, cœur pour les favoris, fête en fin de sourate */
(function () {
  var get = function (k, d) { try { var x = JSON.parse(localStorage.getItem(k)); return x == null ? d : x; } catch (e) { return d; } };
  var set = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  var S = 0, V = 0;
  var st = document.createElement("style");
  st.textContent =
    ".carte{position:relative}" +
    "body>header,main>header,header:has(h1){display:none}.vnum{display:none!important}#jz.haut{display:none!important}" +
    ".carte .page{padding-bottom:66px!important;padding-top:58px!important}" +
    "#ligne{position:absolute;top:12px;left:12px;right:12px;z-index:3;display:flex;direction:rtl;justify-content:center;gap:6px;flex-wrap:wrap;pointer-events:none}" +
    "#ligne .tg{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;min-width:34px;height:38px;padding:0 8px;border:1px solid color-mix(in srgb,var(--red) 45%,transparent);border-radius:10px;background:color-mix(in srgb,var(--red) 6%,transparent);line-height:1;position:relative}" +
    "#ligne .tg i{font:normal 10px/1 Amiri,serif;color:var(--mut);margin-bottom:3px}#ligne .tg b{font:600 15px/1 Literata,serif;color:var(--red);white-space:nowrap}" +
    "#ligne .tg.so b{font:700 17px/1 Amiri,serif}#ligne .tg.vs{background:var(--red);border-color:var(--red)}#ligne .tg.vs b,#ligne .tg.vs i{color:var(--card)}" +
    "#ligne .tg.deb{outline:2px solid var(--red);outline-offset:1px}" +
    "#ligne .tg s{position:absolute;top:-4px;left:-4px;width:11px;height:11px;border-radius:99px;border:1px solid color-mix(in srgb,var(--red) 60%,transparent);background:conic-gradient(var(--red) var(--q),var(--card) 0)}" +
    "html.sans-reperes #ligne .rp{display:none}" +
    ".flip:not(.inv) .face:not(.dos),.flip.inv .face.dos{min-height:var(--hc,0px);justify-content:center}" +
    "#coeur{position:absolute;bottom:12px;right:12px;z-index:3;width:42px;height:42px;border-radius:99px;border:1px solid var(--line);background:var(--card);color:var(--mut);font-size:20px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}" +
    "#partage{position:absolute;bottom:12px;right:62px;z-index:3;width:42px;height:42px;border-radius:99px;border:1px solid var(--line);background:var(--card);color:var(--mut);font-size:18px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}" +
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
  if (vu0) lecture.vu = function (s, v) { S = s; V = v; vu0.apply(this, arguments); majCoeur(); ligne(); };
  // ligne du haut (de droite à gauche) : ḥizb, juz’, sourate, verset
  var NOM = null;
  function ligne() {
    var L = document.getElementById("ligne"); if (!L || !S) return;
    if (NOM == null) { var sp = document.querySelector("header h1 span"); NOM = sp ? sp.textContent.trim() : ""; }
    var vn = document.getElementById("vn"), part = vn && (vn.textContent.match(/partie (\d+\/\d+)/) || [])[1];
    var h = "";
    try {
      var p = lecture.position(S, V), dj = p.debut && p.r % 8 === 0, dh = p.debut && !dj;
      h += '<span class="tg rp' + (dh ? " deb" : "") + '" title="Ḥizb ' + p.h + '"><i>حزب</i><b>' + p.h + '</b>' + (p.q ? '<s style="--q:' + p.q * 25 + '%"></s>' : "") + '</span>';
      h += '<span class="tg rp' + (dj ? " deb" : "") + '" title="Juz’ ' + p.j + '"><i>جزء</i><b>' + p.j + '</b></span>';
    } catch (e) {}
    h += '<span class="tg so" title="Sourate ' + S + '"><i>سورة ' + S + '</i><b>' + NOM + '</b></span>';
    h += '<span class="tg vs"><i>آية' + (part ? " · " + part : "") + '</i><b>' + V + '</b></span>';
    L.innerHTML = h;
  }

  // ---- partager le verset (image : arabe, français, référence)
  function verset() { try { return D.find(function (y) { return y.n === V; }); } catch (e) { return null; } }
  function lignes(ctx, txt, max) {
    var mots = txt.split(/\s+/), L = [], l = "";
    mots.forEach(function (m) { var e = l ? l + " " + m : m; if (ctx.measureText(e).width > max && l) { L.push(l); l = m; } else l = e; });
    if (l) L.push(l); return L;
  }
  function image(x, nom) {
    var W = 1080, P = 80, c = document.createElement("canvas"), ctx = c.getContext("2d");
    var ar = x.w.map(function (w) { return w.a; }).join(" ") + " ﴿" + String(V).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }) + "﴾";
    ctx.font = '64px "Amiri Quran", Amiri, serif'; var LA = lignes(ctx, ar, W - 2 * P);
    ctx.font = '38px Literata, Georgia, serif'; var LF = lignes(ctx, x.fr, W - 2 * P);
    var H = P + 70 + LA.length * 128 + 50 + LF.length * 56 + 60 + 90 + P;
    c.width = W; c.height = H;
    ctx.fillStyle = "#f6f1e7"; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#fffdf8"; ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue("--pt-b").indexOf("#") >= 0 ? "#a3261c" : "#a3261c"; ctx.lineWidth = 4;
    var r = 36, bx = 30, by = 30, bw = W - 60, bh = H - 60;
    ctx.beginPath(); ctx.moveTo(bx + r, by); ctx.arcTo(bx + bw, by, bx + bw, by + bh, r); ctx.arcTo(bx + bw, by + bh, bx, by + bh, r); ctx.arcTo(bx, by + bh, bx, by, r); ctx.arcTo(bx, by, bx + bw, by, r); ctx.closePath(); ctx.fill(); ctx.stroke();
    var y = P + 40;
    ctx.fillStyle = "#a3261c"; ctx.font = '600 34px Literata, Georgia, serif'; ctx.textAlign = "center"; ctx.direction = "ltr";
    ctx.fillText(nom + " · verset " + V, W / 2, y); y += 50;
    ctx.fillStyle = "#231c15"; ctx.font = '64px "Amiri Quran", Amiri, serif'; ctx.direction = "rtl"; ctx.textAlign = "center";
    LA.forEach(function (l) { y += 128; ctx.fillText(l, W / 2, y - 30); });
    y += 30; ctx.strokeStyle = "#e3d8c6"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(P + 60, y); ctx.lineTo(W - P - 60, y); ctx.stroke(); y += 20;
    ctx.fillStyle = "#4a3f33"; ctx.font = '38px Literata, Georgia, serif'; ctx.direction = "ltr";
    LF.forEach(function (l) { y += 56; ctx.fillText(l, W / 2, y); });
    ctx.fillStyle = "#76695a"; ctx.font = '26px Literata, Georgia, serif';
    ctx.fillText("Traduction : M. Hamidullah (quran.com) · Le Coran mot à mot", W / 2, H - P);
    return c;
  }
  function partager() {
    var x = verset(); if (!x) return;
    var h1 = document.querySelector("h1"), nom = h1 ? (h1.childNodes[0].textContent || h1.textContent).trim() : "Sourate " + S;
    var texte = x.w.map(function (w) { return w.a; }).join(" ") + "\n\n" + x.fr + "\n\n" + nom + " (" + S + ":" + V + ")";
    var url = location.origin + location.pathname;
    var fin = function () {
      var c = image(x, nom);
      c.toBlob(function (b) {
        var f = new File([b], "verset-" + S + "-" + V + ".png", { type: "image/png" });
        if (navigator.canShare && navigator.canShare({ files: [f] })) navigator.share({ files: [f], text: nom + " (" + S + ":" + V + ")" }).catch(function () {});
        else if (navigator.share) navigator.share({ text: texte, url: url }).catch(function () {});
        else { var a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = f.name; document.body.appendChild(a); a.click(); a.remove(); }
      }, "image/png");
    };
    if (document.fonts && document.fonts.load) Promise.all([document.fonts.load('64px "Amiri Quran"'), document.fonts.load('38px Literata')]).then(fin, fin); else fin();
  }
  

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
    var pg = document.createElement("button"); pg.id = "partage"; pg.type = "button"; pg.title = "Partager le verset"; pg.setAttribute("aria-label", "Partager le verset");
    pg.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v13"/><path d="m7 8 5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>';
    pg.addEventListener("click", function (e) { e.stopPropagation(); partager(); });
    c.appendChild(pg);
    var lg = document.createElement("div"); lg.id = "ligne"; c.appendChild(lg); ligne();
    var vn = document.getElementById("vn"); if (vn && self.MutationObserver) new MutationObserver(ligne).observe(vn, { childList: true, characterData: true, subtree: true });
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
