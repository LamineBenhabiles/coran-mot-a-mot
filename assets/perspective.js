// « Perspective » d'un verset (icône lampe sur la carte) : sens, contexte, ce qu'il faut savoir.
// Contenu résumé de deux commentaires publiés sur quran.com : le tafsîr d'Ibn Kathîr (abrégé)
// et at-Tafsîr al-Muyassar (cité tel quel, en arabe). Les avis divergents sont signalés.
// Le texte du Coran n'est jamais modifié ici. Données : assets/perspective/NNN.js (clé "sourate:verset").
(function () {
  self.PERSPECTIVE = self.PERSPECTIVE || {};
  // sourates qui ont déjà leur perspective : un fichier par sourate, chargé seulement sur sa page
  var DISPO = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114];
  var mS = location.pathname.match(/sourates\/(\d{3})-/), nS = mS ? +mS[1] : 0;
  if (nS && DISPO.indexOf(nS) >= 0) {
    var src = (document.currentScript && document.currentScript.src) || "";
    var sc = document.createElement("script"); sc.src = new URL("perspective/" + mS[1] + ".js", src || location.href).href; document.head.append(sc);
  }

  // ---- fenêtre (même tiroir que la fiche d'un mot : #sheet)
  function esc(x) { return String(x).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  self.perspectiveHTML = function (S, V) {
    var p = self.PERSPECTIVE[S + ":" + V]; if (!p) return "";
    var h = '<div class="persp"><div class="plamp">' + LAMPE + '</div><h2 class="ptit">' + esc(p.t) + ' <span class="arx">' + esc(p.ta) + '</span></h2><div class="psub">Perspective · Verset ' + V + ' <span class="arx">منظور · آية ' + V + "</span></div>";
    p.s.forEach(function (x) { h += '<div class="row pr"><div class="lab">' + esc(x.fr) + ' <span class="arx">' + esc(x.ar) + '</span></div><div class="pfr">' + x.h + "</div></div>"; });
    if (p.m) h += '<div class="row pmy"><div class="lab">at-Tafsîr al-Muyassar <span class="arx">التفسير الميسر</span></div><p class="arm">' + esc(p.m) + '</p>' + (p.mr ? '<p class="psar">' + esc(p.mr) + '</p>' : '') + '<p class="psar">المصدر: <a href="https://quran.com/' + S + ":" + V + '/tafsirs/ar-tafsir-muyassar" target="_blank" rel="noopener">quran.com</a></p></div>';
    h += '<p class="psrc pfr">Résumé de deux commentaires publiés sur quran.com : <a href="https://quran.com/' + S + ":" + V + '/tafsirs/en-tafisr-ibn-kathir" target="_blank" rel="noopener">Ibn Kathîr (abrégé)</a> et <a href="https://quran.com/' + S + ":" + V + '/tafsirs/ar-tafsir-muyassar" target="_blank" rel="noopener">at-Tafsîr al-Muyassar</a>. Les références entre parenthèses ouvrent le verset sur quran.com. Quand les savants divergent, les avis sont donnés côte à côte.</p></div>';
    return h;
  };
  var LAMPE = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V17h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2z"/></svg>';
  self.LAMPE_SVG = LAMPE;

  var st = document.createElement("style");
  st.textContent =
    "#lampe{position:absolute;bottom:12px;left:112px;z-index:3;width:42px;height:42px;border-radius:99px;border:1px solid var(--line);background:var(--card);color:#c99a1c;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}" +
    "#lampe[hidden]{display:none}" +
    "@media(max-width:350px){#page:has(#lampe:not([hidden])){--pas-action:calc((100% - 12px) / 7)}#page #lampe{left:calc(8px + 2 * var(--pas-action));width:min(42px,calc(var(--pas-action) - 4px));aspect-ratio:1;height:auto}}" +
    ".persp .plamp{display:flex;justify-content:center;color:#c99a1c;margin-top:2px}.persp .plamp svg{width:28px;height:28px}" +
    ".persp .ptit{text-align:center;font-size:20px;margin:4px 0 0;line-height:1.3}.persp .ptit .arx{display:block;font:400 24px/1.6 Amiri,serif;color:var(--red)}" +
    ".persp .psub{text-align:center;color:var(--mut);font-size:13px;margin:2px 0 12px}" +
    ".persp .lab{font-weight:600;color:var(--red);font-size:14px}.persp .lab .arx{font:400 17px Amiri,serif;margin-inline-start:6px}" +
    ".persp .pfr p{margin:6px 0 0;font-size:16px;line-height:1.6}.persp .pfr ul{margin:6px 0 0;padding-inline-start:20px;font-size:16px;line-height:1.6}.persp .pfr li{margin-bottom:4px}" +
    ".persp .rac{font-family:Amiri,serif;direction:rtl;unicode-bidi:isolate;font-size:1.15em}.persp a{color:var(--red)}.persp .pref{white-space:nowrap}" +
    ".persp .psrc{color:var(--mut);font-size:12.5px;line-height:1.5;border-top:1px solid var(--line);padding-top:10px;margin:4px 0 0}" +
    "html[data-langue=ar] .persp :is(.pfr,.pr){display:none}html:not([data-langue=ar]) .persp .psar{display:none}.persp .psar{color:var(--mut);font-size:13px;direction:rtl;text-align:right;margin:6px 0 0}" +
    "html[data-langue=fr] .persp .pmy{display:none}";
  (document.head || document.documentElement).appendChild(st);
  document.dispatchEvent(new Event("perspective-pret"));
})();
