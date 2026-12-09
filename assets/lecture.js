// Lecture : mode sombre, repères juz’ / ḥizb, et suivi de ce qui a été lu.
// Tout est gardé sur le téléphone (localStorage), rien n'est envoyé.
// Un verset compte comme lu dès qu'il est affiché à l'écran.
(function () {
  var R = document.documentElement;
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  // ---- Mode sombre ----
  // Repères juz’ / ḥizb : cachés sauf si on les active
  function reperes() { return get("reperes") === "oui"; }
  if (!reperes()) R.classList.add("sans-reperes");
  self.basculerReperes = function () { var on = !reperes(); set("reperes", on ? "oui" : "non"); R.classList.toggle("sans-reperes", !on); majRep(); };
  function majRep() { var b = document.getElementById("rep"); if (b) { b.textContent = "۞ Juz’ et Ḥizb"; b.setAttribute("aria-pressed", reperes()); } }
  var t = get("theme");
  if (t === "dark" || t === "light") R.dataset.theme = t;
  function sombre() { return R.dataset.theme ? R.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches; }
  function majTheme() {
    var b = document.getElementById("theme");
    if (b) { b.textContent = "🌙 Mode sombre"; b.setAttribute("aria-pressed", sombre()); }
    document.querySelectorAll("meta[name=theme-color]").forEach(function (m) { m.content = sombre() ? "#17130f" : "#f6f1e7"; });
  }
  // Taille du texte arabe (mémorisée pour tout le site)
  var TAILLES = [0.8, 0.9, 1, 1.15, 1.3, 1.5];
  function taille() { var t = parseFloat(get("taille")); return TAILLES.indexOf(t) >= 0 ? t : 1; }
  R.style.setProperty("--tx", taille());
  self.changerTaille = function (d) { var i = TAILLES.indexOf(taille()) + d; i = Math.max(0, Math.min(TAILLES.length - 1, i)); set("taille", TAILLES[i]); R.style.setProperty("--tx", TAILLES[i]); return TAILLES[i]; };
  self.tailleTexte = taille;
  // Côté de la carte au départ : arabe (par défaut) ou français d'abord
  self.frDabord = function () { return get("ordre") === "fr"; };
  self.basculerOrdre = function () { set("ordre", self.frDabord() ? "ar" : "fr"); return self.frDabord(); };
  self.basculerTheme = function () { R.dataset.theme = sombre() ? "light" : "dark"; set("theme", R.dataset.theme); majTheme(); };

  var css = document.createElement("style");
  css.textContent =
    ":root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}" +
    ".cc{flex-wrap:wrap}" +
    "html.sans-reperes .jz{display:none}" +
    "#rep[aria-pressed=true],#theme[aria-pressed=true]{border-color:var(--red);background:var(--red);color:var(--card);font-weight:600}#rep[aria-pressed=true]::after,#theme[aria-pressed=true]::after{content:\" ✓\"}" +
    ".jz{text-align:center;color:var(--mut);font-size:13px;margin:-2px 0 4px}" +
    ".jz b{display:inline-block;margin-top:4px;color:var(--red);font-weight:600}" +
    ".toast{position:fixed;left:50%;top:14px;transform:translate(-50%,-140%);transition:transform .3s;z-index:20;background:var(--card);color:var(--ink);border:1px solid var(--red);border-radius:14px;padding:10px 16px;font:600 15px Literata,serif;box-shadow:0 10px 30px -12px rgba(0,0,0,.4);max-width:90vw;text-align:center}" +
    ".toast.on{transform:translate(-50%,0)}";
  document.head.appendChild(css);

  // ---- Repères et suivi ----
  var RUB = self.RUB || [], VC = self.VC || [], OFF = [0], N;
  for (var s = 0; s < VC.length; s++) OFF.push(OFF[s] + VC[s]);
  N = OFF[VC.length];
  var RI = RUB.map(function (x) { return OFF[x[0] - 1] + x[1] - 1; });
  // clé du « dernier verset » et des versets vus, propre à chaque page
  function cle(s) { return s === 19 ? "maryam" : s === 50 ? "qaf" : "s" + s; }
  function idx(s, v) { return OFF[s - 1] + v - 1; }
  function rubDe(i) { var a = 0, b = RI.length - 1; while (a < b) { var m = (a + b + 1) >> 1; if (RI[m] <= i) a = m; else b = m - 1; } return a; }
  function borne(r) { return r < RI.length ? RI[r] : N; }
  // [début, fin+1] d'un ḥizb (1 à 60) ou d'un juz’ (1 à 30)
  function hizb(h) { return [RI[(h - 1) * 4], borne(h * 4)]; }
  function juz(j) { return [RI[(j - 1) * 8], borne(j * 8)]; }

  var lus = get("lus");
  if (!lus || lus.length !== N) {
    var a = new Array(N + 1).join("0").split("");
    for (var n = 1; n <= VC.length; n++) {
      try { JSON.parse(get(cle(n) + "-seen") || "[]").forEach(function (v) { if (v >= 1 && v <= VC[n - 1]) a[idx(n, v)] = "1"; }); } catch (e) {}
    }
    lus = a.join(""); set("lus", lus);
  }
  function compte(p) { var c = 0; for (var i = p[0]; i < p[1]; i++) if (lus.charCodeAt(i) === 49) c++; return c; }
  function fini(p) { return lus.indexOf("0", p[0]) === -1 || lus.indexOf("0", p[0]) >= p[1]; }
  function pct(p) { return Math.floor(100 * compte(p) / (p[1] - p[0])); }

  var Q = ["", "¼", "½", "¾"];
  function position(s, v) {
    var i = idx(s, v), r = rubDe(i);
    return { i: i, r: r, h: (r >> 2) + 1, j: (r >> 3) + 1, q: r % 4, debut: RI[r] === i };
  }

  function toast(msg) {
    var d = document.createElement("div"); d.className = "toast"; d.setAttribute("role", "status"); d.textContent = msg;
    document.body.appendChild(d);
    requestAnimationFrame(function () { requestAnimationFrame(function () { d.classList.add("on"); }); });
    setTimeout(function () { d.classList.remove("on"); setTimeout(function () { d.remove(); }, 400); }, 3500);
  }

  self.lecture = {
    hizb: hizb, juz: juz, pct: pct, fini: fini, compte: compte, position: position, RUB: RUB, total: N,
    lus: function () { return compte([0, N]); },
    dernier: function () { var d = (get("dernier") || "").split(":"); return d.length === 2 ? { s: +d[0], v: +d[1] } : null; },
    effacer: function () { lus = new Array(N + 1).join("0"); set("lus", lus); for (var n = 1; n <= VC.length; n++) { try { localStorage.removeItem(cle(n) + "-seen"); } catch (e) {} } },
    // à appeler quand un verset s'affiche
    vu: function (s, v) {
      if (!VC[s - 1] || v < 1 || v > VC[s - 1]) return;
      var p = position(s, v), H = hizb(p.h), J = juz(p.j), avantH = fini(H), avantJ = fini(J);
      if (lus.charAt(p.i) !== "1") { lus = lus.slice(0, p.i) + "1" + lus.slice(p.i + 1); set("lus", lus); }
      set("dernier", s + ":" + v);
      var el = document.getElementById("jz");
      if (!el) { var vn = document.querySelector(".vnum"); if (vn) { el = document.createElement("div"); el.id = "jz"; el.className = "jz"; vn.after(el); } }
      if (el) {
        var txt = "Juz’ " + p.j + " · Ḥizb " + p.h + (p.q ? " · " + Q[p.q] : "");
        var deb = "";
        if (p.debut) deb = p.r % 8 === 0 ? "۞ Début du Juz’ " + p.j : p.q === 0 ? "۞ Début du Ḥizb " + p.h : "۞ " + Q[p.q] + " du Ḥizb " + p.h;
        el.innerHTML = txt + (deb ? "<br><b>" + deb + "</b>" : "");
      }
      if (!reperes()) return;
      if (!avantJ && fini(J)) toast("✓ Juz’ " + p.j + " lu en entier");
      else if (!avantH && fini(H)) toast("✓ Ḥizb " + p.h + " lu en entier");
    },
    // ouvrir une sourate à un verset précis
    ouvrir: function (s, v, page) { set(cle(s) + "-v", v); location.href = page; },
    // écouter la sourate entière (récitation de Saad Al-Ghâmidî, fichiers de coran-en-ligne.com) ;
    // la lecture continue quand on change de verset.
    ecouter: function (s, v, btn) {
      bouton = btn;
      if (audio && audioS === s) { if (audio.paused) { audio.play(); maj(true); } else { audio.pause(); maj(false); } return; }
      lecture.stop(); bouton = btn;
      audio = new Audio("https://www.coran-en-ligne.com/player/coran/Saad-Alghamdi/" + GH[s - 1]); audioS = s;
      audio.onended = function () { maj(false); audio = null; };
      audio.onerror = function () { maj(false); audio = null; toast("Écoute impossible : il faut une connexion internet."); };
      maj(true);
      audio.play().catch(function () { maj(false); });
    },
    stop: function () { if (audio) { audio.pause(); audio = null; } maj(false); }
  };
  var audio = null, audioS = 0, bouton = null;
  function maj(on) { if (bouton) { bouton.setAttribute("aria-pressed", on); bouton.textContent = on ? "❚❚ Pause" : "▶ Écouter la sourate"; } }
  var GH = ["001-Al-Fatiha-Prologue.mp3", "002-Al-Baqarah-La-vache.mp3", "003-Al-Imran-La-famille-d-Imran.mp3", "004-An-Nisa-Les-femmes.mp3", "005-Al-Maidah-La-table-servie.mp3", "006-Al-Anam-Les-bestiaux.mp3", "007-Al-Araf.mp3", "008-Al-Anfal-Le-butin.mp3", "009-At-Tawbah-Le-repentir.mp3", "010-Yunus-Jonas.mp3", "011-Hud.mp3", "012-Yusuf-Joseph.mp3", "013-Ar-Raad-Le-tonnerre.mp3", "014-Ibrahim-Abraham.mp3", "015-Al-Hijr.mp3", "016-An-Nahl-Les-abeilles.mp3", "017-Al-Isra-Le-voyage-nocturne.mp3", "018-Al-Kahf-La-caverne.mp3", "019-Maryam-Marie.mp3", "020-Ta-Ha.mp3", "021-Al-Anbiya-Les-prophetes.mp3", "022-Al-Hajj-Le-pelerinage.mp3", "023-Al-Muminune-Les-croyants.mp3", "024-An-Nur-La-lumiere.mp3", "025-Al-Furqane-Le-discernement.mp3", "026-As-Shuaraa-Les-poetes.mp3", "027-An-Naml-Les-fourmis.mp3", "028-Al-Qasas-Le-recit.mp3", "029-Al-Ankabut-L-araignee.mp3", "030-Ar-Rum-Les-romains.mp3", "031-Luqman.mp3", "032-As-Sajda-La-prosternation.mp3", "033-Al-Ahzab-Les-coalises.mp3", "034-Saba.mp3", "035-Fatir-Le-Createur.mp3", "036-Ya-Sin.mp3", "037-As-Saffat-Les-ranges.mp3", "038-Sad.mp3", "039-Az-Zumar-Les-groupes.mp3", "040-Gafir-Le-pardonneur.mp3", "041-Fussilat-Les-versets-detailles.mp3", "042-Achoura-La-consultation.mp3", "043-Azzukhruf-L-ornement.mp3", "044-Ad-Dukhan-La-fumee.mp3", "045-Al-Jathya-L-agenouillee.mp3", "046-Al-Ahqaf.mp3", "047-Muhammad.mp3", "048-Al-Fath-La-victoire-eclatante.mp3", "049-Al-Hujurat-Les-appartements.mp3", "050-Qaf.mp3", "051-Ad-Dariyat-Qui-eparpillent.mp3", "052-At-Tur.mp3", "053-An-Najm-L-etoile.mp3", "054-Al-Qamar-La-lune.mp3", "055-Ar-Rahman-Le-Tout-Misericordieux.mp3", "056-Al-Waqi-a-L-evenement.mp3", "057-Al-Hadid-Le-fer.mp3", "058-Al-Mujadalah-La-discussion.mp3", "059-Al-Hasr-L-exode.mp3", "060-Al-Mumtahanah-L-eprouvee.mp3", "061-As-Saff-Le-rang.mp3", "062-Al-Jumua-Le-vendredi.mp3", "063-Al-Munafiqun-Les-hypocrites.mp3", "064-At-Tagabun-La-grande-perte.mp3", "065-At-Talaq-Le-divorce.mp3", "066-At-Tahrim-L-interdiction.mp3", "067-Al-Mulk-La-royaute.mp3", "068-Al-Qalam-La-plume.mp3", "069-Al-Haqqah-Celle-qui-montre-la-verite.mp3", "070-Al-Maarij-Les-voies-d-ascension.mp3", "071-Nuh-Noe.mp3", "072-Al-Jinn-Les-djinns.mp3", "073-Al-Muzzamil-L-enveloppe.mp3", "074-Al-Muddattir-Le-revetu-d-un-manteau.mp3", "075-Al-Qiyamah-La-resurrection.mp3", "076-Al-Insan-L-homme.mp3", "077-Al-Mursalate-Les-envoyes.mp3", "078-An-Naba-La-nouvelle.mp3", "079-An-Naziate-Les-anges-qui-arrachent-les-ames.mp3", "080-Abasa-Il-s-est-renfrogne.mp3", "081-At-Takwir-L-obscurcissement.mp3", "082-Al-Infitar-La-rupture.mp3", "083-Al-Mutaffifine-Les-fraudeurs.mp3", "084-Al-Insiqaq-La-dechirure.mp3", "085-Al-Buruj-Les-constellations.mp3", "086-At-Tariq-L-astre-nocturne.mp3", "087-Al-Ala-Le-Tres-Haut.mp3", "088-Al-Gasiyah-L-enveloppante.mp3", "089-Al-Fajr-L-aube.mp3", "090-Al-Balad-La-cite.mp3", "091-Ach-Chams-Le-soleil.mp3", "092-Al-Layl-La-nuit.mp3", "093-Ad-Duha-Le-jour-montant.mp3", "094-As-Sarh-L-ouverture.mp3", "095-At-Tin-Le-figuier.mp3", "096-Al-Alaq-L-adherence.mp3", "097-Al-Qadr-La-Destinee.mp3", "098-Al-Bayyinah-La-preuve.mp3", "099-Az-Zalzalah-La-secousse.mp3", "100-Al-Adiyate-Les-coursiers.mp3", "101-Al-Qariah-Le-fracas.mp3", "102-At-Takatur-La-course-aux-richesses.mp3", "103-Al-Asr-Le-temps.mp3", "104-Al-Humazah-Les-calomniateurs.mp3", "105-Al-Fil-L-elephant.mp3", "106-Qoraish.mp3", "107-Al-Maun-L-ustensile.mp3", "108-Al-Kawtar-L-abondance.mp3", "109-Al-Kafirune-Les-infideles.mp3", "110-An-Nasr-Les-secours.mp3", "111-Al-Masad-Les-fibres.mp3", "112-Al-Ihlas-Le-monotheisme-pur.mp3", "113-Al-Falaq-L-aube-naissante.mp3", "114-An-Nas-Les-hommes.mp3"];
  // Longs versets (plus de 40 mots) : coupés en morceaux aux signes d'arrêt du muṣḥaf (ۖ ۗ ۚ ۛ ۘ ۙ), 12 mots au moins par morceau.
  self.morceaux = function (ws) {
    if (ws.length <= 40) return [[0, ws.length]];
    var M = [], d = 0;
    for (var i = 0; i < ws.length; i++) {
      if (i + 1 - d >= 12 && /[\u06D6-\u06DB]/.test(ws[i].a) && ws.length - (i + 1) >= 6) { M.push([d, i + 1]); d = i + 1; }
    }
    M.push([d, ws.length]);
    return M;
  };

  document.addEventListener("DOMContentLoaded", function () {
    var b = document.getElementById("theme"), cc = document.getElementById("cc");
    if (!b && cc) { b = document.createElement("button"); b.id = "theme"; b.type = "button"; cc.appendChild(b); cc.hidden = false; }
    if (b) b.onclick = self.basculerTheme;
    majTheme();
    if (cc && !document.getElementById("rep")) { var r = document.createElement("button"); r.id = "rep"; r.type = "button"; r.onclick = self.basculerReperes; cc.appendChild(r); }
    majRep();
  });
})();
