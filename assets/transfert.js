// Transfert de l'historique d'un appareil à l'autre (iPhone ↔ iPad), sans compte ni serveur.
// Tout ce que le site garde dans la mémoire de l'appareil (localStorage) est mis dans un
// « paquet », compressé, puis envoyé par QR codes (en plusieurs parties si besoin) ou en fichier.
// À l'arrivée : fusionner (rien n'est perdu) ou remplacer. L'état d'avant est gardé pour annuler.
(function () {
  var APP = "coran-mot-a-mot", VERSION = 1;
  var SAUVEGARDE = "transfert-sauvegarde", PARTIES = "transfert-parties";
  // Réglages propres à cet appareil (mesures de l'écran) et témoins techniques : jamais envoyés.
  var EXCLUS = ["defilement-mesures", "defilement-marge", "coran-audience-v1"];
  function exclu(k) { return EXCLUS.indexOf(k) !== -1 || /^transfert-/.test(k) || /^firebase/i.test(k); }

  function cles() {
    var L = [];
    for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k != null && !exclu(k)) L.push(k); }
    return L.sort();
  }
  function donnees() { var o = {}; cles().forEach(function (k) { o[k] = localStorage.getItem(k); }); return o; }
  function paquet() { return { app: APP, v: VERSION, date: new Date().toISOString(), k: donnees() }; }

  // --- Fusion ---------------------------------------------------------------
  function bits(x) { return typeof x === "string" && x.length >= 8 && /^[01]+$/.test(x); }
  function json(x) { try { return { ok: true, v: JSON.parse(x) }; } catch (e) { return { ok: false }; } }
  function objet(x) { return x && typeof x === "object" && !Array.isArray(x); }
  function ou(a, b) { var s = ""; for (var i = 0; i < a.length; i++) s += (a.charCodeAt(i) === 49 || b.charCodeAt(i) === 49) ? "1" : "0"; return s; }
  function union(a, b) {
    var vu = {}, r = [];
    a.concat(b).forEach(function (x) { var c = JSON.stringify(x); if (!vu[c]) { vu[c] = 1; r.push(x); } });
    return r;
  }
  // Deux valeurs (déjà lues en JSON) : on garde le plus « avancé » des deux, sans rien perdre.
  function fusionValeur(a, b) {
    if (a === undefined || a === null) return b;
    if (b === undefined || b === null) return a;
    if (Array.isArray(a) && Array.isArray(b)) return union(a, b);
    if (objet(a) && objet(b)) {
      // Compteurs du jour (Tesbih…) : si les deux ne sont pas du même jour, on garde le plus récent.
      var j = ["jour", "date"];
      for (var i = 0; i < j.length; i++) {
        var ja = a[j[i]], jb = b[j[i]];
        if (typeof ja === "string" && typeof jb === "string" && ja !== jb) return ja > jb ? a : b;
      }
      var r = {}, k;
      for (k in a) r[k] = a[k];
      for (k in b) r[k] = k in a ? fusionValeur(a[k], b[k]) : b[k];
      return r;
    }
    if (typeof a === "number" && typeof b === "number") return Math.max(a, b);
    if (typeof a === "boolean" && typeof b === "boolean") return a || b;
    if (typeof a === "string" && typeof b === "string") {
      if (bits(a) && bits(b) && a.length === b.length) return ou(a, b);
      return a >= b ? a : b; // dates « 2026-12-15 » : la plus récente
    }
    return a;
  }
  // Une clé du localStorage : a = cet appareil, b = l'autre (textes bruts).
  function fusionCle(a, b, cle) {
    if (a == null) return b;
    if (b == null || a === b) return a;
    if (bits(a) && bits(b)) return a.length === b.length ? ou(a, b) : a; // « lus », versets lus
    var ja = json(a), jb = json(b);
    if (ja.ok && jb.ok) {
      var x = ja.v, y = jb.v;
      // Réglage simple (texte) : celui de cet appareil reste.
      if (typeof x === "string" || typeof y === "string" || typeof x !== typeof y) return a;
      if (typeof x === "number") return String(Math.max(x, y)) === a ? a : b;
      var r = fusionValeur(x, y);
      // Mots lus : le total ne peut pas être plus petit que la somme des jours.
      if (cle === "mots-lus" && objet(r) && objet(r.j)) {
        var t = 0; for (var d in r.j) t += +r.j[d] || 0;
        r.t = Math.max(+r.t || 0, t);
      }
      return JSON.stringify(r);
    }
    return a; // réglage « oui »/« non », thème, dernier verset… : celui de cet appareil reste
  }

  function valide(p) { return p && p.app === APP && p.k && typeof p.k === "object"; }
  function sauvegarder() { try { localStorage.setItem(SAUVEGARDE, JSON.stringify({ date: new Date().toISOString(), k: donnees() })); } catch (e) {} }
  function ecrire(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }

  // mode = "fusion" ou "remplacer". Rend { cles, ajoutees, changees }.
  function importer(p, mode) {
    if (!valide(p)) throw new Error("paquet");
    sauvegarder();
    var ajoutees = 0, changees = 0, k;
    if (mode === "remplacer") {
      cles().forEach(function (c) { if (!(c in p.k)) { localStorage.removeItem(c); changees++; } });
      for (k in p.k) if (!exclu(k)) { var av = localStorage.getItem(k); if (av !== p.k[k]) { av == null ? ajoutees++ : changees++; ecrire(k, p.k[k]); } }
    } else {
      for (k in p.k) {
        if (exclu(k)) continue;
        var a = localStorage.getItem(k), r = fusionCle(a, p.k[k], k);
        if (r !== a) { a == null ? ajoutees++ : changees++; ecrire(k, r); }
      }
    }
    return { cles: Object.keys(p.k).length, ajoutees: ajoutees, changees: changees };
  }
  function annuler() {
    var s; try { s = JSON.parse(localStorage.getItem(SAUVEGARDE)); } catch (e) {}
    if (!s || !s.k) return false;
    cles().forEach(function (c) { localStorage.removeItem(c); });
    for (var k in s.k) ecrire(k, s.k[k]);
    localStorage.removeItem(SAUVEGARDE);
    return true;
  }
  function sauvegarde() { try { var s = JSON.parse(localStorage.getItem(SAUVEGARDE)); return s && s.date ? s.date : null; } catch (e) { return null; } }

  // --- Résumé lisible d'un paquet -------------------------------------------
  function resume(k) {
    var r = { versets: 0, favoris: 0, souratesFav: 0, jours: 0, mots: 0 };
    var g = function (c) { try { return JSON.parse(k[c]); } catch (e) { return null; } };
    if (typeof k.lus === "string") for (var i = 0; i < k.lus.length; i++) if (k.lus.charCodeAt(i) === 49) r.versets++;
    var f = g("favoris"); if (Array.isArray(f)) r.favoris = f.length;
    var s = g("sourates-fav"); if (Array.isArray(s)) r.souratesFav = s.length;
    var a = g("activite-versets"); if (objet(a)) r.jours = Object.keys(a).length;
    var m = g("mots-lus"); if (objet(m)) r.mots = +m.t || 0;
    return r;
  }

  // --- Encodage : JSON → deflate → base64url ----------------------------------
  function b64(u8) { var s = ""; for (var i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }
  function deb64(t) { t = t.replace(/-/g, "+").replace(/_/g, "/"); while (t.length % 4) t += "="; var s = atob(t), u = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; }
  function flux(u8, T) { return new Response(new Blob([u8]).stream().pipeThrough(T)).arrayBuffer().then(function (b) { return new Uint8Array(b); }); }
  var compresse = typeof CompressionStream === "function";
  // Préfixe : « z » = compressé, « j » = JSON brut (navigateur trop ancien).
  function encoder(p) {
    var u = new TextEncoder().encode(JSON.stringify(p));
    if (!compresse) return Promise.resolve("j" + b64(u));
    return flux(u, new CompressionStream("deflate-raw")).then(function (z) { return "z" + b64(z); });
  }
  function decoder(t) {
    var u = deb64(t.slice(1));
    var lire = function (x) { return JSON.parse(new TextDecoder().decode(x)); };
    if (t[0] === "j") return Promise.resolve(lire(u));
    if (t[0] !== "z") return Promise.reject(new Error("format"));
    return flux(u, new DecompressionStream("deflate-raw")).then(lire);
  }

  // --- Découpage en parties pour les QR codes --------------------------------
  // Une partie : « id.i.n.morceau » (i de 1 à n). Petites parties = QR faciles à lire à l'écran.
  var TAILLE = 360;
  function decouper(texte) {
    var id = Math.random().toString(36).slice(2, 6), n = Math.max(1, Math.ceil(texte.length / TAILLE)), L = [];
    for (var i = 0; i < n; i++) L.push(id + "." + (i + 1) + "." + n + "." + texte.slice(i * TAILLE, (i + 1) * TAILLE));
    return L;
  }
  function lirePartie(t) {
    if (typeof t !== "string") return null;
    var h = t.indexOf("#t="); if (h !== -1) t = t.slice(h + 3);
    try { t = decodeURIComponent(t); } catch (e) {}
    var m = /^([a-z0-9]{2,8})\.(\d+)\.(\d+)\.([A-Za-z0-9_-]+)$/.exec(t.trim());
    if (!m) return null;
    var i = +m[2], n = +m[3]; if (!(i >= 1 && i <= n && n <= 999)) return null;
    return { id: m[1], i: i, n: n, d: m[4] };
  }
  // Collecteur : garde les parties reçues (aussi entre deux ouvertures de la page).
  function collecteur() {
    var e = null; try { e = JSON.parse(localStorage.getItem(PARTIES)); } catch (x) {}
    if (!e || !e.id) e = { id: "", n: 0, p: {} };
    var ga = function () { try { localStorage.setItem(PARTIES, JSON.stringify(e)); } catch (x) {} };
    return {
      ajouter: function (p) {
        if (!p) return false;
        if (p.id !== e.id || p.n !== e.n) e = { id: p.id, n: p.n, p: {} };
        var neuf = !(p.i in e.p); e.p[p.i] = p.d; ga(); return neuf;
      },
      recues: function () { return Object.keys(e.p).length; },
      total: function () { return e.n; },
      manquantes: function () { var L = []; for (var i = 1; i <= e.n; i++) if (!(i in e.p)) L.push(i); return L; },
      complet: function () { return e.n > 0 && Object.keys(e.p).length === e.n; },
      texte: function () { var s = ""; for (var i = 1; i <= e.n; i++) s += e.p[i]; return s; },
      vider: function () { e = { id: "", n: 0, p: {} }; try { localStorage.removeItem(PARTIES); } catch (x) {} }
    };
  }

  self.Transfert = {
    paquet: paquet, valide: valide, importer: importer, annuler: annuler, sauvegarde: sauvegarde, resume: resume,
    encoder: encoder, decoder: decoder, decouper: decouper, lirePartie: lirePartie, collecteur: collecteur,
    fusionCle: fusionCle, cles: cles
  };
})();
