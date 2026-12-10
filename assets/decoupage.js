// Découpage d'un mot en morceaux (petits mots collés + mot principal + pronom collé).
// Règles prudentes : en cas de doute, le mot n'est pas découpé. Le texte n'est jamais changé :
// les morceaux mis bout à bout redonnent exactement le mot.
(function () {
  var LET = /[ء-غف-يٱ]/;
  var FAIBLE = "اويءأإآىؤئٱ";
  var PART = ["إن","أن","لا","ما","من","إذا","إذ","لم","لن","قد","ثم","هو","هي","هم","هما","هن","أنتم","أنت","إلا","لكن","لو","لما","كلا","بل","أو","إما","أم","كذلك","كذالك","ذلك","ذالك","تلك","هذا","هاذا","هذه","هاذه","هؤلاء","هاؤلاء","أولئك","أولائك","الذين","الذي","التي","إلى","على","عن","في","مع","حتى","إنما","أنما","كأن","كأنما","لعل","ليس","عسى","كل","بعض","يا","أيها","أين","كيف","متى","إذن","سوف"];
  var BASE = {"على":"عل","إلى":"إل","لدى":"لد","في":"ف","من":"من","عن":"عن","مع":"مع","ل":"ل","ب":"ب","إن":"إن","أن":"أن","لكن":"لكن","عند":"عند","بين":"بين","دون":"دون","فوق":"فوق","تحت":"تحت","قبل":"قبل","بعد":"بعد","مثل":"مثل","حول":"حول","إليك":"","لدن":"لدن"};
  var SUF = [["هما","eux deux, leur"],["كما","vous deux, votre"],["هم","eux, leur, les"],["هن","elles, leur, les"],["كم","vous, votre"],["كن","vous, votre (f.)"],["نا","nous, notre"],["ها","elle, sa, la"],["ني","moi, me"],["نى","moi, me"],["ه","lui, son, le"],["ك","toi, ton, te"],["ي","moi, mon, me"],["ى","moi, mon, me"]];
  function lettres(a) {
    var L = [];
    for (var i = 0; i < a.length; i++) {
      if (LET.test(a[i])) L.push(i);
      else if (a[i] === "\u0640") { var j = i + 1; while (j < a.length && /[\u064B-\u065F]/.test(a[j])) { if (a[j] === "\u0654") { L.push(i); break; } j++; } }
    }
    return L;
  }
  function norm(s) { return s.replace(/ٱ/g, "ا").replace(/[أإآ]/g, "ا"); }
  function contient(stem, r) { // les lettres fortes de la racine apparaissent dans l'ordre
    var j = 0; stem = norm(stem);
    for (var k = 0; k < r.length; k++) { var c = r[k]; if (FAIBLE.indexOf(c) >= 0 || (k && c === r[k - 1])) continue; j = stem.indexOf(c, j); if (j < 0) return false; j++; }
    return true;
  }
  self.decouper = function (a, r) {
    var L = lettres(a); if (L.length < 3) return null;
    var s = L.map(function (i) { return a[i] === "\u0640" ? "ء" : a[i]; }).join(""), n = s.length;
    var voy = function (k) { var e = k + 1 < L.length ? L[k + 1] : a.length; return a.slice(L[k] + 1, e); };
    var p = 0, morceaux = [];
    var reste = function () { return s.slice(p); };
    var isPart = function (x) { x = norm(x); return PART.some(function (q) { return norm(q) === x; }); };
    // 1. و / ف (et, alors)
    if ((s[0] === "و" || s[0] === "ف") && n - 1 >= 2) {
      var ok = r ? (r[0] !== s[0] && contient(s.slice(1), r)) : (isPart(s.slice(1)) || /^(ال|ٱل|لل|ل[اٱ]?له)/.test(s.slice(1)) || s.slice(1) === "الله" || s.slice(1).indexOf("له") === 1);
      if (r === "" && !isPart(s.slice(1)) && !/^[اٱ]ل/.test(s.slice(1))) ok = false;
      if (ok) { morceaux.push([1, s[0] === "و" ? "et" : "alors, et"]); p = 1; }
    }
    // 2. ب / ل / ك / س
    var c = s[p];
    if (c && n - p >= 3) {
      var v = voy(p), apres = s.slice(p + 1);
      if ((c === "ب" || c === "ك" || c === "ل") && r && r[0] !== c && contient(apres, r)) {
        morceaux.push([p + 1, c === "ب" ? "avec, par, en" : c === "ك" ? "comme" : v.indexOf("َ") >= 0 ? "certes (insistance)" : "pour, à"]); p++;
      } else if (c === "ل" && !r && /^ل?له/.test(apres) && a.indexOf("لّ") >= 0 && apres.length <= 3) {
        morceaux.push([p + 1, "à, pour"]); p++;
      } else if (c === "س" && r && r[0] !== "س" && /[يتنأ]/.test(apres[0]) && contient(apres.slice(1), r) && v.indexOf("َ") >= 0) {
        morceaux.push([p + 1, "va (futur)"]); p++;
      }
    }
    // 3. article ال (ou ل après لِ : لِلْ...)
    var x = s.slice(p);
    if (r && /^[اٱ]ل/.test(x) && !/^[اأإآٱ]ل/.test(r) && contient(x.slice(2), r)) { morceaux.push([p + 2, "le, la, les"]); p += 2; }
    else if (r && morceaux.length && s[p - 1] === "ل" && x[0] === "ل" && r[0] !== "ل" && contient(x.slice(1), r)) { morceaux.push([p + 1, "le, la, les"]); p += 1; }
    // 4. pronom collé à la fin
    var fin = n, suf = null;
    for (var t = 0; t < SUF.length; t++) {
      var q = SUF[t][0]; if (n - p <= q.length + 1 || s.slice(n - q.length) !== q) continue;
      var tige = s.slice(p, n - q.length), kq = n - q.length;
      if (q === "ه" && voy(n - 1).indexOf("\u0652") >= 0) continue;
      if (/^(ي|ى|ني|نى)$/.test(q)) { if (!r || FAIBLE.indexOf(r[r.length - 1]) >= 0) continue; if (/[\u0651\u064B-\u064D\u0670]/.test(voy(n - 1))) continue; if (q.length === 1 && voy(n - 2).indexOf("\u0650") < 0) continue; }
      var bon = r ? (contient(tige, r) && !contient(s.slice(p, n - q.length - 0).slice(0, -1) + "", r) === false) : (BASE[norm(tige)] !== undefined || Object.keys(BASE).some(function (b) { return norm(BASE[b] || "-") === norm(tige); }));
      if (r) bon = contient(tige, r);
      if (bon) { fin = kq; suf = SUF[t][1]; break; }
    }
    if (!morceaux.length && !suf) return null;
    // morceaux en texte (avec voyelles)
    var res = [], deb = 0;
    morceaux.forEach(function (m) { var e = L[m[0]]; res.push([a.slice(deb, e), m[1]]); deb = e; });
    var eF = fin < n ? L[fin] : a.length;
    res.push([a.slice(deb, eF), ""]);
    if (suf) res.push([a.slice(eF), suf]);
    return res;
  };
  self.decoupageFiche = function (a, r) {
    var d = self.decouper(a, r); if (!d) return "";
    var e = function (x) { return String(x).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
    return '<div class="row"><div class="lab">Découpage du mot <span class="arx">تقطيع الكلمة</span></div><div class="dec">' +
      d.map(function (m) { return '<span class="pc' + (m[1] ? "" : " pp") + '"><b>' + e(m[0]) + '</b><i>' + (m[1] ? e(m[1]) : "mot principal") + "</i></span>"; }).join('<span class="plus">+</span>') +
      "</div></div>";
  };
})();

// Verset français cliquable : chaque mot de la traduction qui correspond au sens d'un mot arabe
// (mot à mot de quran.com) ouvre la fiche de ce mot arabe. Les autres mots restent du texte simple.
(function () {
  var VIDE = " le la les l de des du d un une et à au aux en que qu qui ne n pas se s sa son ses leur leurs ce c cet cette ces il ils elle elles nous vous on y est sont a ont par pour sur dans avec ou mais donc car ni si plus tout tous toute toutes me m te t lui eux lorsque quand comme être été fait faire ";
  function norm(x) { return x.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[’']/g, " "); }
  function mots(x) { return norm(x).split(/[^a-z0-9]+/).filter(function (m) { return m.length > 2 && VIDE.indexOf(" " + m + " ") < 0; }); }
  function proche(a, b) { if (a === b) return true; var n = Math.min(a.length, b.length); return n >= 5 && a.slice(0, n - 1) === b.slice(0, n - 1); }
  self.lierFr = function (v, esc) {
    var G = v.w.map(function (w) { return mots(w.f || ""); });
    var toks = v.fr.split(/(\s+)/), n = toks.length, out = [];
    toks.forEach(function (t, k) {
      var m = mots(t);
      if (!m.length) { out.push(esc(t)); return; }
      var best = -1, d = 1e9, pos = k / Math.max(1, n - 1);
      G.forEach(function (g, i) {
        if (!g.some(function (x) { return m.some(function (y) { return proche(x, y); }); })) return;
        var e = Math.abs(i / Math.max(1, G.length - 1) - pos);
        if (e < d) { d = e; best = i; }
      });
      out.push(best >= 0 ? '<span class="fw" data-i="' + best + '">' + esc(t) + "</span>" : esc(t));
    });
    return out.join("");
  };
})();
