/* Carte d'une sourate affichée dans un autre écran (ex. Thèmes > Lire en cartes) : page ouverte avec ?cadre=1&v=N.
   Même carte que dans la sourate ; la page qui l'accueille garde sa propre navigation et la position de lecture de la sourate n'est pas touchée. */
(function () {
  if (!/[?&]cadre=1(&|$)/.test(location.search) || parent === self) return;
  var hote = parent, v0 = +new URLSearchParams(location.search).get("v") || 1;
  var tesbih = new URLSearchParams(location.search).get("tesbih") === "1" && !!hote.TESBIH;
  // Tesbih et noms d'Allah : une carte = une formule / un nom, même si le verset support est fragmenté.
  var entiere = tesbih || (new URLSearchParams(location.search).get("nom") === "1" && !!hote.NOMS_CARTE);
  self.CADRE = { v: v0 };
  document.documentElement.classList.add("cadre");
  // la position (sNNN-v) et les versets vus de la sourate restent ceux de la vraie lecture
  var SP = Storage.prototype, lireCle = SP.getItem, ecrireCle = SP.setItem, cle = /^(?:s\d+|maryam|qaf)-(v|seen)$/;
  SP.getItem = function (k) { if (this === localStorage && cle.test(k)) return /-v$/.test(k) ? String(CADRE.v) : null; return lireCle.apply(this, arguments); };
  SP.setItem = function (k) { if (this === localStorage && cle.test(k)) return; return ecrireCle.apply(this, arguments); };
  // comme avant dans les thèmes : regarder une carte ne compte pas comme une lecture de la sourate
  if (self.lecture) {
    // sauf dans la lecture d’un parcours (Al-Fâtiha, Fil d’or : « compter=1 ») : les versets lus y comptent (progression, cœurs).
    if (!/[?&]compter=1(&|$)/.test(location.search)) lecture.vu = function () {};
    var guide0 = lecture.guide;
    if (guide0) lecture.guide = function (o) {
      if (o && o.ouvrir && o.sourate) { var s = o.sourate; o = Object.assign({}, o, { ouvrir: function (v) { hote.cadreOuvrir && hote.cadreOuvrir(s, v); } }); }
      return guide0.call(this, o);
    };
  }
  var st = document.createElement("style");
  st.textContent = "html.cadre body{padding-bottom:0!important}html.cadre :is(a.home,body>header,.src,#cc,#legende){display:none!important}html.cadre main{padding-top:14px!important}";
  document.head.appendChild(st);
  var base = document.createElement("base"); base.target = "_top"; document.head.appendChild(base);
  if (new URLSearchParams(location.search).get("dialogue") === "1") {
    const style = document.createElement("style");
    style.textContent = "#ar .w.dialogue-reponse{background:color-mix(in srgb,var(--red) 13%,transparent);border-radius:5px}" +
      "#ar .w.dialogue-repere{border-radius:6px;background:rgba(224,165,38,.32)}" +
      "#ar .w.dialogue-repere.dialogue-intro-reponse{background:rgba(46,160,90,.30)}";
    document.head.append(style);
    self.dialogueRepere = (reperes, depuis, jusqua, reponses = []) => {
      for (const mot of document.querySelectorAll("#ar button.w[data-i]")) {
        const i = Number(mot.dataset.i);
        mot.classList.toggle("dialogue-repere", reperes.includes(i));
        mot.classList.toggle("dialogue-intro-reponse", reponses.includes(i));
        mot.classList.toggle("dialogue-reponse", depuis !== null && i >= depuis && (jusqua == null || i < jusqua));
      }
    };
    self.dialogueAller = (v, mot) => {
      const mots = D[v - 1].w;
      const parties = self.morceaux ? morceaux(mots) : [[0, mots.length]];
      const partie = parties.findIndex(([debut, fin]) => debut <= mot && mot < fin);
      go(v - 1, undefined, Math.max(0, partie));
    };
  }
  // Atlas (?choix=1) : à droite la carte est choisie, à gauche elle est passée. Toujours horizontal, sans défilement automatique.
  var choix = new URLSearchParams(location.search).get("choix") === "1" && !!hote.cadreAnnuler;
  self.CADRE.choix = choix;
  function etat() { return (hote.cadreEtat && hote.cadreEtat()) || {}; }
  // Précédent / Suivant (boutons, balayage, défilement) : les parties d'un long verset restent ici, le verset d'à côté vient de la page hôte
  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest("#next,#prev,#go,.maison");
    if (!t) return;
    if (t.classList.contains("maison")) { if (etat().fermer) { e.preventDefault(); e.stopImmediatePropagation(); hote.cadreFermer(); } return; }
    if (t.id === "go") { e.preventDefault(); e.stopImmediatePropagation(); if (choix) hote.cadreListe(); return; }
    var p = vnPartie();
    var k = p[0], n = p[1], suivant = t.id === "next";
    // Une formule de tesbih est une carte entière, même si son verset support est fragmenté.
    if (!entiere && (suivant ? k < n : k > 1 && !choix)) { if (choix) setTimeout(entrer, 0); return; }
    e.preventDefault(); e.stopImmediatePropagation();
    if (choix) { trancher(suivant ? 1 : -1); return; }
    hote.cadreAller && hote.cadreAller(suivant ? 1 : -1);
  }, true);
  // fin de sourate ≠ fin du parcours : « Suivant » reste actif tant que la page hôte a une carte après
  function bornes() {
    var nx = document.getElementById("next"), pv = document.getElementById("prev"), e = etat();
    var p = vnPartie(), finVerset = entiere || p[0] >= p[1];
    // Dans le Tesbih, la dernière formule n'est pas la fin tant qu'il reste des répétitions.
    var T = tesbih && hote.TESBIH, i = T ? (T.ordre ? T.ordre[e.index] : e.index) : null;
    var reste = !!(T && T.liste[i] && T.compte(i) < T.objectif(i));
    if (nx && finVerset) {
      var fin = !!(e.dernier && e.fermer && !reste);
      var txt = document.documentElement.dataset.langue === "ar" ? (fin ? "إنهاء" : "التالي ›") : (fin ? "Terminer" : "Suivant ›");
      if (nx.classList.contains("fin") !== fin) nx.classList.toggle("fin", fin);
      if (nx.textContent !== txt) nx.textContent = txt;
      var off = !!(e.dernier && !e.fermer && !reste); if (nx.disabled !== off) nx.disabled = off;
    }
    if (pv && entiere) { if (pv.disabled !== !!e.premier) pv.disabled = !!e.premier; }
    else if (pv && pv.disabled && !e.premier) pv.disabled = false;
    if (choix) aider(e);
    var go = document.getElementById("go"); if (go && e.pos && go.textContent !== e.pos) go.textContent = e.pos;
  }
  function vnPartie() { var vn = document.getElementById("vn"), p = vn && vn.textContent.match(/(?:partie|الجزء)\s+(\d+)\/(\d+)/); return p ? [+p[1], +p[2]] : [1, 1]; }
  self.CADRE.bornes = bornes;
  // ---- choix : la carte suit le doigt, dit ce que fera le geste, puis sort de l’écran.
  var calme = function () { return matchMedia("(prefers-reduced-motion:reduce)").matches; }, sort = false;
  function mots(fr, ar) { return document.documentElement.dataset.langue === "ar" ? ar : fr; }
  function aider(e) {
    var h = document.querySelector("#fAr .hint"); if (!h) return;
    if (h.dataset.origine == null) h.dataset.origine = h.textContent;
    var t = e.aide || h.dataset.origine; if (h.textContent !== t && !h.querySelector("button")) h.textContent = t;
  }
  function entrer() {
    var c = document.getElementById("page"); sort = false; c.style.transition = c.style.transform = c.style.opacity = "";
    if (!calme()) c.animate([{ transform: "scale(.96)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 180, easing: "ease-out" });
  }
  function trancher(n) {
    if (sort || etat().attente) return;
    var c = document.getElementById("page"), suite = function () { hote.cadreAller(n); if (!etat().attente) entrer(); };
    sort = true;
    if (calme()) { suite(); return; }
    c.style.transition = "transform .18s ease-in,opacity .18s"; c.style.transform = "translateX(" + n * 115 + "%) rotate(" + n * 10 + "deg)"; c.style.opacity = "0";
    setTimeout(suite, 180);
  }
  function installerChoix() {
    self.modeNavigationCarte = function () { return "horizontal"; };
    var css = document.createElement("style");
    css.textContent = "html.cadre,html.cadre body{overflow-x:clip}" +
      "#avis-choix{position:fixed;top:92px;z-index:20;padding:6px 16px;border:2px solid;border-radius:12px;background:var(--card);color:var(--mut);font:700 18px/1.5 Literata,Georgia,serif;opacity:0;pointer-events:none}" +
      "#avis-choix[data-sens='1']{left:24px;color:var(--ok);transform:rotate(-7deg)}#avis-choix[data-sens='-1']{right:24px;transform:rotate(7deg)}html[data-langue=ar] #avis-choix{font:700 23px/1.5 Amiri,serif}" +
      "#page>#outils-verset>button#go{word-spacing:0}#annuler-choix{order:4;display:flex;align-items:center;justify-content:center;flex:none;width:44px;height:44px;padding:0;border:1px solid var(--line);border-radius:50%;background:var(--card);color:var(--mut);cursor:pointer;pointer-events:auto;touch-action:manipulation}#annuler-choix:disabled{opacity:.35;cursor:default}#annuler-choix svg{width:20px;height:20px}";
    document.head.append(css);
    var c = document.getElementById("page"), avis = document.createElement("div"), x0 = null, y0 = 0;
    avis.id = "avis-choix"; avis.setAttribute("aria-hidden", "true"); document.body.append(avis);
    var b = document.createElement("button"); b.type = "button"; b.id = "annuler-choix"; b.title = mots("Annuler le dernier geste", "تراجع"); b.setAttribute("aria-label", b.title); b.dataset.sansSwipe = "";
    b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/></svg>';
    b.disabled = !!etat().premier;
    b.onclick = function (e) { e.stopPropagation(); if (sort) return; hote.cadreAnnuler(); if (!etat().attente) { entrer(); b.disabled = !!etat().premier; } };
    var bornes0 = self.CADRE.bornes; self.CADRE.bornes = function () { bornes0(); b.disabled = !!etat().premier; };
    var poser = function () { var o = document.getElementById("outils-verset"); if (o && b.parentNode !== o) o.append(b); return !!o; };
    if (!poser()) { var mo = new MutationObserver(function () { if (poser()) mo.disconnect(); }); mo.observe(c, { childList: true }); }
    var libre = function () { return !sort && !document.querySelector("#sheet.open,#classer[open],#guide-lecture[open],#sajda,#bravo,#felic,dialog[open],#infos-verset:not([hidden]),#infos-sourate:not([hidden])"); };
    var lacher = function () { if (x0 === null) return; x0 = null; avis.style.opacity = 0; if (!sort) { c.style.transition = "transform .18s"; c.style.transform = ""; } };
    c.addEventListener("touchstart", function (e) { x0 = null; if (e.touches.length === 1 && libre() && !e.target.closest("#ligne,#outils-verset")) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; } }, { passive: true });
    c.addEventListener("touchmove", function (e) {
      if (x0 === null || calme()) return;
      if (e.touches.length !== 1) { lacher(); return; }
      var dx = e.touches[0].clientX - x0, dy = e.touches[0].clientY - y0, ici = etat(), p = vnPartie();
      if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(dy) * 1.5) { avis.style.opacity = 0; return; }
      var retenu = dx < 0 && ici.premier; if (retenu) dx /= 6;
      c.style.transition = "none"; c.style.transform = "translateX(" + dx + "px) rotate(" + dx / 40 + "deg)";
      avis.dataset.sens = dx > 0 ? 1 : -1;
      avis.textContent = dx < 0 ? mots("Je passe", "أتجاوز") : p[0] < p[1] ? mots("La suite", "التتمة") : ici.premier ? mots("Je commence", "أبدأ") : mots("Je choisis", "أختار");
      avis.style.opacity = retenu ? 0 : Math.min(1, Math.abs(dx) / 50);
    }, { passive: true });
    c.addEventListener("touchend", lacher, { passive: true }); c.addEventListener("touchcancel", lacher, { passive: true });
    // Ici la flèche suit le geste : droite = choisir, gauche = passer.
    document.addEventListener("keydown", function (e) {
      var d = { ArrowRight: "next", ArrowLeft: "prev" }[e.key]; if (!d || e.altKey || e.ctrlKey || e.metaKey || !libre()) return;
      e.preventDefault(); e.stopImmediatePropagation(); var n = document.getElementById(d); if (!e.repeat && !n.disabled) n.click();
    }, true);
  }
  document.addEventListener("DOMContentLoaded", function () {
    ["next", "prev", "go"].forEach(function (id) { var b = document.getElementById(id); if (b) new MutationObserver(bornes).observe(b, { attributes: true, childList: true, attributeFilter: ["class", "disabled"] }); });
    if (choix) installerChoix();
    bornes();
    // L'arrivée sur le dernier fragment est effectuée après la mesure des polices, par le lecteur commun.
  });
})();
/*NOM*/self.NOMS={"2":[67,68,69,71],"3":[33,35],"4":[1,3,4,7,11,19,22,24,32,34,43,75,98,127,129,176],"5":[112,114],"6":[136,138,139,142],"7":[46,48],"8":[1],"9":[104],"10":[98],"11":[50,53,58,60,89],"12":[4,7,8,9,10,11,17,21,29,46,51,56,58,69,76,77,80,84,85,87,89,90,94,99],"13":[13],"14":[35],"15":[80],"16":[68],"18":[9,10,11,16,17,25],"19":[16,27,34],"20":[1],"22":[27],"23":[1,38],"24":[35,40],"25":[1],"26":[224],"27":[18],"28":[25],"29":[41],"30":[2],"31":[12,13],"33":[20,22],"34":[15],"35":[1],"36":[1],"37":[1],"38":[1],"39":[71,73],"40":[3],"41":[3,44],"42":[38],"43":[35],"44":[10],"45":[28],"46":[21],"47":[2],"48":[1,18,27],"49":[4],"50":[1],"51":[1],"52":[1],"53":[1],"54":[1],"55":[1],"56":[1],"57":[25],"59":[2],"61":[4],"62":[9],"63":[1,7,8],"64":[9],"67":[1],"68":[1],"69":[1,2,3],"70":[3],"71":[1,21,26],"72":[1,5,6],"73":[1],"74":[1],"75":[1,6],"76":[1,2],"77":[1],"78":[2],"79":[1],"80":[1],"83":[1],"85":[1],"86":[1,2],"87":[1],"88":[1],"89":[1],"90":[1,2],"91":[1],"93":[1],"95":[1],"96":[2],"97":[1,2,3],"98":[1,4],"100":[1],"101":[1,2,3],"102":[1],"103":[1],"104":[1],"105":[1],"106":[1],"107":[7],"108":[1],"109":[1],"110":[1],"111":[5],"113":[1],"114":[1,2,3,5,6]};/*FIN NOM*/
/* Balayer (droite = suivant, gauche = précédent) pour changer de verset, cœur pour les favoris, fête en fin de sourate */
(function () {
  var get = function (k, d) { try { var x = JSON.parse(localStorage.getItem(k)); return x == null ? d : x; } catch (e) { return d; } };
  var set = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
 if(!window.Classement){
  const script=document.createElement("script");
  script.src=new URL("collections.js",document.currentScript.src).href;
  document.head.append(script);
 }
  // perspective d'un verset (icône lampe) : contenu dans perspective.js
  if (!self.PERSPECTIVE) { var sp = document.createElement("script"); sp.src = new URL("perspective.js", document.currentScript.src).href; sp.onload = function () { majLampe(); }; document.head.append(sp); }
  document.addEventListener("perspective-pret", function () { majLampe(); });
  var S = 0, V = 0;
  // Le lien porte sur deux parties consécutives, jamais sur deux fragments du même verset.
  const liensAr = document.documentElement.dataset.langue === "ar";
  let ouvertureVue = false;
  function entreeLecture() {
    if (!S || !V || !document.body || document.body.classList.contains("dec") || ouvertureVue) return;
    if (Number(V)!==1) { ouvertureVue=true; return; }
    if (!liensActifs() || self.CADRE || self!==top || self.dialogueRepere || self.tesbihLecture) return;
    if (document.querySelector("#guide-lecture[open],dialog[open],#sheet.open,#classer,#sajda,#bravo,#felic")) return;
    if(premierFragment())montrerLien(1,0);
  }
  function programmerEntree(){queueMicrotask(entreeLecture)}
  document.addEventListener("DOMContentLoaded",programmerEntree);
  window.addEventListener("hashchange",programmerEntree);
  document.addEventListener("close",programmerEntree,true);
  const liensActifs = () => {
    try { return localStorage.getItem("transitions-lecture") === "oui"; }
    catch { return false; }
  };
  function chargerLiens() {
    if (self.CADRE || self !== top || !liensActifs()) return;
    lecture.chargerTransitions().then(()=>{programmerEntree();navigationLien()}).catch(()=>{});
  }
  chargerLiens();
  window.addEventListener("pageshow", chargerLiens);
  window.addEventListener("storage", chargerLiens);
  // Une étape intermédiaire conserve le verset et le fragment de départ.
  // sens = 1 depuis le passage précédent, -1 depuis le suivant, 0 à l'ouverture.
  let passerelle = null;
  const signalLien = () => document.dispatchEvent(new Event("transition-lecture-change"));
  const premierFragment = () => !/partie (?!1\/)\d+\//.test(document.getElementById("vn")?.textContent || "");
  function lienPour(v) {
    const lignes=self.transitionsLecture?.[S], a=lignes?.[v];
    if(!a||a.length!==8)return;
    const precedent=Object.entries(lignes).find(([,r])=>r[4]===Number(v)-1);
    const lang=liensAr?1:0;
    const p=precedent?.[1];
    const fil=(self.etapesTransitions?.[S]||self.etapesTransitionsBaqara?.filter(()=>Number(S)===2))?.find(r=>Number(v)>=r[0]&&Number(v)<=r[1])?.[2+lang];
    const d=typeof D!=="undefined" && D.find(r=>r.n===a[7]);
    const repere=d&&a[7]>=Number(v)&&a[7]<=a[4]&&Array.isArray(d.w)?
      {v:d.n,texte:liensAr?d.w.map(w=>w.a).join(" "):d.fr}:null;
    return {titre:a[2+lang],resume:a[lang],fin:a[4],numero:a[5],total:a[6],
      avantTitre:p?.[2+lang],avantResume:p?.[lang],debutAvant:precedent?.[0],finAvant:p?.[4],repere,fil};
  }
  function navigationLien(){
    const prev=document.getElementById("prev");
    if(!prev || !S || !V || self.CADRE || self!==top || self.tesbihLecture || self.dialogueRepere)return;
    if(passerelle)prev.disabled=passerelle.debut===1;
    else if(Number(V)===1 && premierFragment())prev.disabled=!(liensActifs() && lienPour(1));
  }
  function retirerLien(){
    if(!passerelle)return;
    passerelle.element.remove();
    passerelle=null;
    document.getElementById("page").classList.remove("avec-lien");
    document.getElementById("page").style.removeProperty("--hauteur-transition");
    document.body.classList.remove("lecture-lien");
    for(const id of ["next","go"])document.getElementById(id).removeAttribute("aria-label");
    navigationLien();
    signalLien();
  }
  function montrerLien(debut,sens){
    const page=document.getElementById("page"), lien=lienPour(debut);
    if(!page || !lien || passerelle)return false;
    const ar=liensAr, tr=(fr,ara)=>ar?ara:fr;
    const el=document.createElement("section");
    el.id="transition-lecture";
    if(lien.fil)el.classList.add("fil-or");
    el.dir=ar?"rtl":"ltr";
    el.lang=ar?"ar":"fr";
    el.setAttribute("aria-live","polite");
    el.setAttribute("aria-label",tr("Transition thématique","صلة المقاطع"));
    el.innerHTML=`<style>
     #page.avec-lien{height:var(--hauteur-transition,var(--hc,calc(100dvh - 110px)));min-height:0;max-height:var(--hauteur-transition,var(--hc,calc(100dvh - 110px)))}
     body.lecture-lien{padding-bottom:0!important;overflow-y:hidden}
     #page.avec-lien>#flip{position:absolute;inset:0 0 auto;visibility:hidden;pointer-events:none;overflow:hidden;height:1px}
     #page.avec-lien>:not(#flip,#transition-lecture,#ligne,#auto-lecture),#page.avec-lien #ligne>:not(.maison,.so){display:none!important}
     #page.avec-lien #ligne{justify-content:space-between;pointer-events:none}
     #page.avec-lien #ligne .maison{pointer-events:auto}
     #page.avec-lien #auto-lecture{left:50%;right:auto;transform:translateX(-50%)}
     #transition-lecture{--or:color-mix(in srgb,#c49b42 60%,var(--ink));box-sizing:border-box;display:flex;flex-direction:column;height:100%;min-height:0;max-height:100%;overflow:hidden;border:1px solid color-mix(in srgb,#cdab59 50%,var(--line));border-radius:18px;background:linear-gradient(145deg,#d3aa481c,transparent 50%,#d3aa4810),var(--card);color:var(--ink);padding:72px clamp(16px,4.6vw,32px) 58px;line-height:1.55;overflow-wrap:anywhere;-webkit-text-size-adjust:100%;text-size-adjust:100%}
     #transition-lecture .fil{display:flex;flex:none;justify-content:space-between;align-items:center;gap:6px;font-size:.86rem;font-weight:600;color:var(--red)}
     #transition-lecture .piste{flex:none;margin:8px 0 0;height:3px;border-radius:4px;background:var(--line)}
     #transition-lecture .piste i{display:block;height:100%;background:var(--or);border-radius:inherit}
     #transition-lecture .vues-transition{flex:1 1 0;display:flex;flex-direction:column;min-height:0;overflow-y:auto;overscroll-behavior-y:contain;-webkit-overflow-scrolling:touch;padding-block:clamp(10px,2.1vh,20px);scrollbar-width:thin}
     #transition-lecture .vues-transition:focus-visible{outline:2px solid var(--or);outline-offset:-2px}
     #transition-lecture .vue-transition{flex:none;text-align:center;max-width:38rem;width:100%;margin:auto}
     #transition-lecture .vue-transition[hidden]{display:none!important}
     #transition-lecture.fil-or .vue-transition{text-align:start;max-width:35rem}
     #transition-lecture.fil-or .vue-transition p{font-size:calc(clamp(1.0625rem,2.4vh,1.3125rem) * var(--echelle-transition,1));line-height:1.55}
     #transition-lecture.fil-or[lang=ar] .vue-transition p{font-size:calc(clamp(1.375rem,3vh,1.75rem) * var(--echelle-transition,1));line-height:1.7}
     #transition-lecture .vue-transition small{display:block;color:var(--red);font-weight:600;font-size:.85rem;letter-spacing:.01em;margin-bottom:8px}
     #transition-lecture .vue-transition .ref-avant{display:block;color:var(--mut);font-size:.8rem;margin:0 0 16px}
     #transition-lecture .vue-transition h2{font-size:calc(clamp(1.4375rem,5.8vw,2rem) * var(--echelle-transition,1));line-height:1.3;margin:0 0 12px;font-weight:650;color:var(--ink)}
     #transition-lecture .vue-transition p{font-size:calc(clamp(1.125rem,2.5vh,1.375rem) * var(--echelle-transition,1));line-height:1.55;margin:0;white-space:normal}
     #transition-lecture .vue-transition h2:last-child{margin-bottom:0}
     #transition-lecture .rappel-transition{border-inline-start:2px solid var(--or);text-align:start;margin:0 0 26px;padding:0 12px;color:var(--mut)}
     #transition-lecture .rappel-transition small{margin:0 0 3px;color:var(--mut);font-size:.76rem;font-weight:500}
     #transition-lecture .rappel-transition p{font-size:clamp(13px,1.8vh,15px);line-height:1.4;color:var(--mut)}
     #transition-lecture .vue-transition .repere-transition{display:block;color:var(--mut);font-size:.8rem;margin:18px 0 0;font-weight:400}
     #transition-lecture .citation-transition{margin:0;padding:0;font:inherit;font-size:calc(clamp(1.125rem,2.5vh,1.375rem) * var(--echelle-transition,1));line-height:1.65}
     #transition-lecture[lang=ar] .citation-transition{font-family:Amiri,serif;font-size:calc(clamp(1.4375rem,3vh,1.875rem) * var(--echelle-transition,1));line-height:1.9}
     #transition-lecture[lang=ar] .rappel-transition p{font-size:18px;line-height:1.45}
     #transition-lecture .onglets-transition{display:flex;flex:none;gap:4px;padding:4px;border:1px solid var(--line);border-radius:14px;background:color-mix(in srgb,var(--card) 91%,var(--or));margin-inline:auto;width:min(100%,420px)}
     #transition-lecture .onglets-transition button{flex:1;min-width:0;min-height:44px;border:0;border-radius:10px;background:transparent;color:var(--mut);font:600 13px/1.25 Literata,serif;cursor:pointer;padding:6px 3px}
     #transition-lecture .onglets-transition button[aria-pressed=true]{background:var(--card);color:var(--red);box-shadow:0 1px 4px #0002}
     #transition-lecture .onglets-transition button:focus-visible{outline:2px solid var(--or);outline-offset:-2px}
     #transition-lecture .onglets-transition[hidden]{display:none}
     #transition-lecture[lang=ar] .vue-transition{font-family:Amiri,serif}
     #transition-lecture[lang=ar] .vue-transition p{font-size:calc(clamp(1.375rem,3vh,1.75rem) * var(--echelle-transition,1))}
     #transition-lecture[lang=ar] .vue-transition h2{font-size:calc(clamp(1.75rem,6vw,2.25rem) * var(--echelle-transition,1))}
     #transition-lecture[lang=ar] .onglets-transition button{font:700 17px/1.25 Amiri,serif}
     @media(max-height:700px){#transition-lecture .vues-transition{padding-block:8px}}
     @media(max-height:460px){#transition-lecture{padding-inline:14px}#transition-lecture .fil{line-height:1.1}#transition-lecture .vues-transition{padding-block:4px}}
     body.lecture-lien nav.bar #go,body.lecture-lien nav.bar #next{font-size:0!important}
     body.lecture-lien nav.bar #next:after{content:attr(data-suite);font:600 15px Literata,serif}
     body.lecture-lien nav.bar #go:after{content:attr(data-partie);font:600 15px Literata,serif}
     @media(max-height:700px){#transition-lecture{line-height:1.42}}
    </style><div class="fil"><span></span><bdi dir="ltr"></bdi></div><div class="piste"><i></i></div><div class="vues-transition" tabindex="0" role="region" aria-label="${tr("Contenu de la transition","محتوى المقطع")}"></div><div class="onglets-transition" role="group" data-sans-swipe></div>`;
    el.querySelector(".fil span").textContent=tr("Partie ","المقطع ")+lien.numero+" / "+lien.total;
    el.querySelector("bdi").textContent=S+":"+debut+(lien.fin>debut?"–"+lien.fin:"");
    el.querySelector(".piste i").style.width=100*lien.numero/lien.total+"%";
    const texte=(parent,tag,value,cls)=>{
      const n=document.createElement(tag);if(cls)n.className=cls;n.textContent=value;parent.append(n);return n;
    };
    const vues=el.querySelector(".vues-transition"), onglets=el.querySelector(".onglets-transition");
    onglets.setAttribute("aria-label",tr("Rubriques de la transition","أقسام المقطع"));
    const rubriques=[];
    function rubrique(court,label,titre,contenu,ref,options={}){
      const bloc=document.createElement("div");bloc.className="vue-transition";
      bloc.id="vue-transition-"+rubriques.length;
      if(options.rappel){const rappel=texte(bloc,"aside","","rappel-transition");texte(rappel,"small",options.rappel.label);texte(rappel,"p",options.rappel.titre);}
      texte(bloc,"small",label);
      if(ref){const b=texte(bloc,"bdi",ref,"ref-avant");b.dir="ltr"}
      if(titre)texte(bloc,"h2",titre);
      if(contenu){
        // Les références (s:v–w) restent lisibles de gauche à droite, même dans un texte arabe.
        const para=texte(bloc,options.citation?"blockquote":"p","",options.citation?"citation-transition":undefined);
        for(const morceau of String(contenu).split(/(\(\d+:[^)]*\))/)){
          if(!morceau)continue;
          if(/^\(\d+:/.test(morceau)){const b=document.createElement("bdi");b.dir="ltr";b.textContent=morceau;para.append(b);}
          else para.append(morceau);
        }
      }
      if(options.repere)texte(bloc,"small",options.repere,"repere-transition");
      const i=rubriques.length;
      const btn=options.sansOnglet?null:texte(onglets,"button",court);
      if(btn){btn.type="button";btn.setAttribute("aria-label",label);btn.setAttribute("aria-controls",bloc.id);btn.addEventListener("click",()=>afficher(i));}
      rubriques.push({bloc,btn,mots:[options.rappel?.titre,titre,contenu].filter(Boolean).join(" ").trim().split(/\s+/).length});
      vues.append(bloc);
    }
    const refAvant=lien.avantTitre?S+":"+lien.debutAvant+(Number(lien.debutAvant)===lien.finAvant?"":"–"+lien.finAvant):"";
    if(lien.fil){
      // Fil d’or : un seul mouvement de lecture, une liaison narrative.
      rubrique("",lien.fil,lien.titre,lien.resume,null,{sansOnglet:true});
      onglets.remove();
    }else{
    if(lien.avantTitre){
      rubrique(tr("Avant","السابق"),tr("Partie précédente","المقطع السابق"),lien.avantTitre,lien.avantResume,refAvant);
    }
    rubrique(tr("À venir","التالي"),tr("Ce que tu vas lire","ما ستقرؤه"),lien.titre,lien.resume,null,{
      rappel:lien.avantTitre?{label:tr("Partie précédente · ","المقطع السابق · ")+refAvant,titre:lien.avantTitre}:null,
      repere:lien.repere?tr("Verset repère · ","آية في المقطع · ")+S+":"+lien.repere.v:null
    });
    if(lien.avantTitre && lien.repere?.texte){
      rubrique(tr("Observer","تأمّل"),tr("Verset repère · traduction française","آية من المقطع · النص القرآني"),"",lien.repere.texte,S+":"+lien.repere.v,{citation:true});
    }
    onglets.hidden=rubriques.length===1;
    }
    let index=0;
    function afficher(i,notifier=true){
      if(i<0||i>=rubriques.length)return false;
      if(i===index&&notifier)return true;
      index=i;
      vues.scrollTop=0;
      rubriques.forEach(({bloc,btn},j)=>{bloc.hidden=j!==i;btn?.setAttribute("aria-pressed",String(j===i))});
      if(passerelle?.element===el){passerelle.index=i;passerelle.mots=rubriques[i].mots;ajusterTexteTransition(el);if(notifier)signalLien()}
      return true;
    }
    passerelle={element:el,debut,sens,index:0,mots:rubriques[0].mots,defiler:d=>afficher(index+d)};
    // Présenter d’abord le passage à lire, quel que soit le sens de navigation.
    afficher(lien.fil?0:lien.avantTitre?1:0,false);
    ouvertureVue=true;
    self.lecture?.stop?.();
    document.getElementById("next").dataset.suite=tr("Suivant ›","التالي");
    document.getElementById("go").dataset.partie=lien.numero+" / "+lien.total;
    document.getElementById("next").setAttribute("aria-label",tr("Lire le verset ","اقرأ الآية ")+debut);
    document.getElementById("go").setAttribute("aria-label",tr("Voir toutes les transitions","عرض جميع المقاطع"));
    document.getElementById("cplus")?.remove(); // le cœur salue la partie finie ; la transition ouvre la suivante
    page.append(el);
    page.classList.add("avec-lien");
    document.body.classList.add("lecture-lien");
    navigationLien();
    window.scrollTo({top:0});
    dimensionnerTransition(page);
    signalLien();
    return true;
  }
  function horsLecture(){
    return self.CADRE || self!==top || self.dialogueRepere || self.tesbihLecture ||
      document.body.classList.contains("dec") ||
      document.querySelector("#sheet.open,#classer,#guide-lecture[open],#sajda,#bravo,#felic,dialog[open]");
  }
  document.addEventListener("click",e=>{
    if(!passerelle && !liensActifs())return;
    const b=e.target.closest?.("#prev,#next,#go");
    if(!b || b.disabled || horsLecture())return;
    if(b.id==="go"){
      if(!passerelle)return;
      e.preventDefault();e.stopImmediatePropagation();guide(true,passerelle.debut);return;
    }
    const sens=b.id==="next"?1:-1;
    if(passerelle){
      const traverser=passerelle.sens===sens;
      retirerLien();
      window.scrollTo({top:0});
      if(traverser)return; // Le clic natif fait exactement un pas.
    }else{
      if(sens===1 && (b.classList.contains("fin") || !document.querySelector("#ar .end")))return;
      if(sens===-1 && !premierFragment())return;
      if(!montrerLien(Number(V)+(sens===1?1:0),sens))return;
    }
    e.preventDefault();e.stopImmediatePropagation();
  },true);
  document.addEventListener("keydown",e=>{
    if((!passerelle && !liensActifs()) || !["ArrowLeft","ArrowRight"].includes(e.key) ||
       e.altKey || e.metaKey || e.ctrlKey || horsLecture())return;
    const b=document.getElementById(e.key==="ArrowLeft"?"next":"prev");
    if(!b || (!passerelle && b.classList.contains("fin")))return;
    e.preventDefault();e.stopImmediatePropagation();
    if(!e.repeat && !(passerelle && !e.target?.closest?.("nav.bar") && passerelle.defiler(e.key==="ArrowLeft"?1:-1)))b.click();
  },true);
  document.addEventListener("DOMContentLoaded",()=>{
    const vn=document.getElementById("vn");
    if(vn)new MutationObserver(navigationLien).observe(vn,{childList:true});
  });
  window.addEventListener("storage",e=>{
    if(e.key!=="transitions-lecture")return;
    if(!liensActifs())retirerLien();
    navigationLien();
  });
  self.LU = function (v) { try { return !!S && lecture.lu(S, v); } catch (e) { return false; } };
  // Mesure avec la même typographie et les mêmes éléments que le verset réel.
  var clone = null, hauteurStable = null;
  self.mesureLecturePrete = false;
  function dispo(stable) {
    var pg = document.getElementById("page"), nav = document.querySelector("nav.bar"), face = document.getElementById("fAr") || pg;
    var top = pg.getBoundingClientRect().top + scrollY, cs = getComputedStyle(face);
    var hauteur = innerHeight;
    // Les barres du navigateur mobile peuvent réduire la fenêtre visuelle sans rotation.
    var vv=window.visualViewport;
    if(!stable && vv && Math.abs(vv.scale-1)<0.01)hauteur=Math.min(hauteur,vv.height);
    if (stable && self.CSS && CSS.supports("height", "100svh")) {
      if (!hauteurStable) {
        hauteurStable = document.createElement("div");
        hauteurStable.setAttribute("aria-hidden", "true");
        hauteurStable.style.cssText = "position:fixed;visibility:hidden;pointer-events:none;height:100svh;width:0;top:0;left:0";
        document.body.appendChild(hauteurStable);
      }
      hauteur = hauteurStable.offsetHeight || hauteur;
    }
    var bas = nav ? hauteur - nav.offsetHeight : hauteur;
    return { h: bas - top - 14, pad: parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom) + parseFloat(cs.borderTopWidth) + parseFloat(cs.borderBottomWidth) };
  }
  // Garder la police nominale quand le texte tient ; sinon chercher la plus grande taille qui tient.
  function ajusterTexteTransition(el){
    const zone=el?.querySelector(".vues-transition");
    const corps=zone?.querySelector(".vue-transition:not([hidden]) > :is(p,blockquote)") || zone?.querySelector(".vue-transition:not([hidden]) > h2");
    lecture.ajusterTexteEditorial(el,zone,corps);
  }
  function dimensionnerTransition(pg, h) {
    if(!passerelle || !pg)return;
    const hauteur=Number.isFinite(h)?h:dispo(false).h;
    pg.style.setProperty("--hauteur-transition",Math.max(1,Math.floor(hauteur))+"px");
    ajusterTexteTransition(passerelle.element);
  }
  self.MESURE = function (ws) {
    var ar = document.getElementById("ar"), pg = document.getElementById("page");
    if (!ar || !pg || !ar.clientWidth) return null;
    if (!self.mesureLecturePrete) document.documentElement.classList.add("lecture-mesure-initiale");
    if (!clone) {
      clone = document.createElement("div");
      clone.className = ar.className;
      clone.setAttribute("aria-hidden", "true"); clone.inert = true;
      clone.style.cssText = "position:fixed;visibility:hidden;pointer-events:none;z-index:-1;left:0;top:0;height:auto";
      clone.id = "mesure-ar"; document.body.appendChild(clone);
    }
    var mesure = typeof D !== "undefined" && D.find(v => v.w === ws);
    if (mesure) reserverBadges(mesure.n); // deux badges empilés : l'en-tête est plus haut
    if (ar.style.fontSize) ar.style.removeProperty("font-size"); // mesurer à la taille nominale (voir ajusterPoliceVerset)
    var cs = getComputedStyle(ar);
    clone.style.width = ar.clientWidth + "px";
    clone.style.fontFamily = cs.fontFamily; clone.style.fontWeight = cs.fontWeight; clone.style.fontSize = cs.fontSize;
    clone.style.lineHeight = cs.lineHeight; clone.style.direction = "rtl"; clone.style.textAlign = cs.textAlign; clone.style.wordSpacing = cs.wordSpacing;
    clone.style.margin = "0"; clone.style.padding = "0";
    var hint = document.querySelector("#fAr .hint"), d = dispo(true);
    var hs = hint && getComputedStyle(hint);
    var H = d.h - d.pad - (hint && hint.offsetHeight ? hint.offsetHeight + parseFloat(hs.marginTop) + parseFloat(hs.marginBottom) : 32)
      - parseFloat(cs.marginTop) - parseFloat(cs.marginBottom);
    // Le repère de fin et les signes de pause occupent la même place qu'en lecture.
    var numero = typeof D !== "undefined" && D.find(v => v.w === ws);
    var fin = numero ? String(numero.n).replace(/\d/g, n => "٠١٢٣٤٥٦٧٨٩"[n]) : "١٢٣";
    function echap(txt) { return String(txt).replace(/[&<>]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;"})[c]); }
    return { tient: function (a, b) {
      clone.innerHTML = ws.slice(a, b).map(function (x) {
        var t = echap(x.a);
        return '<button class="w" tabindex="-1">' + (self.signesTexte ? signesTexte(t) : t) + '</button>';
      }).join(" ") + (b === ws.length ? ' <span class="end">﴿' + fin + '﴾</span>' : ' <span class="suite">…</span>');
      return clone.offsetHeight <= H;
    } };
  };
  // Carte de taille fixe (Lamine, 2026-12-19) : si un verset (ou un fragment sans signe
  // d'arrêt où couper) dépasse la carte, la police arabe se réduit jusqu'à ce qu'il tienne.
  // Le texte n'est jamais modifié ; la taille nominale revient dès que le verset tient.
  function hauteurArabe() {
    var ar = document.getElementById("ar"); if (!ar) return 0;
    var cs = getComputedStyle(ar), hint = document.querySelector("#fAr .hint"), d = dispo(true);
    var hs = hint && getComputedStyle(hint);
    return d.h - d.pad - (hint && hint.offsetHeight ? hint.offsetHeight + parseFloat(hs.marginTop) + parseFloat(hs.marginBottom) : 32)
      - parseFloat(cs.marginTop) - parseFloat(cs.marginBottom);
  }
  var ajustement = false;
  self.ajusterPoliceVerset = function () {
    var ar = document.getElementById("ar");
    if (ajustement || !ar || ar.classList.contains("tesbih-ar") || passerelle) return;
    ajustement = true;
    try {
      ar.style.removeProperty("font-size");
      if (!ar.offsetHeight) return;
      var H = hauteurArabe();
      if (!(H > 0) || ar.offsetHeight <= H) return;
      var max = parseFloat(getComputedStyle(ar).fontSize), min = 14, bon = min;
      for (var k = 0; k < 8; k++) {
        var f = (min + max) / 2;
        ar.style.setProperty("font-size", f + "px", "important");
        if (ar.offsetHeight <= H) { bon = f; min = f; } else max = f;
      }
      ar.style.setProperty("font-size", Math.floor(bon * 10) / 10 + "px", "important");
    } finally { ajustement = false; }
  };
  document.addEventListener("DOMContentLoaded", function () {
    var ar = document.getElementById("ar"); if (!ar) return;
    var prevu = 0, plan = function () { cancelAnimationFrame(prevu); prevu = requestAnimationFrame(self.ajusterPoliceVerset); };
    new MutationObserver(plan).observe(ar, { childList: true });
    addEventListener("resize", plan);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(plan);
    plan();
  });
  var st = document.createElement("style");
  st.textContent =
    ".carte{position:relative;touch-action:manipulation}" +
    "html.lecture-mesure-initiale :is(#page,nav.bar){visibility:hidden!important}html #ar,html #mesure-ar{-webkit-text-size-adjust:100%;text-size-adjust:100%}" +
    "button.att{display:block;width:100%;margin:0 0 8px;border:2px solid #f0cf6e!important;background:linear-gradient(160deg,#e9c46a,#b8860f 60%,#7d5508)!important;color:#fffaf0!important;border-radius:14px;min-height:52px;padding:8px 16px;font:700 16.5px Literata,serif;cursor:pointer;box-shadow:0 6px 18px -8px rgba(125,85,8,.8)}button.att .arx{color:#fff3c4!important}button.att small{display:block;font:400 12.5px Literata,serif;opacity:.95;margin-top:2px}button.att.off{filter:grayscale(.85);opacity:.7}" +
    "#attx{position:fixed;left:50%;bottom:calc(24px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:80;max-width:340px;width:calc(100% - 32px);background:#231c15;color:#fbf0d2;border:1px solid #c9a227;border-radius:14px;padding:12px 16px;font:15px/1.45 Literata,serif;text-align:center;box-shadow:0 12px 30px -10px rgba(0,0,0,.6)}" +
    ".carte.nom .page{background:linear-gradient(155deg,#fbfcfd 0%,#e4e7eb 30%,#c9ced5 55%,#eef0f3 78%,#d5d9de 100%)!important;border-color:#a3a9b1!important;box-shadow:inset 0 1px 0 #fff,0 0 0 1px #b8bec6,0 12px 30px -14px rgba(70,80,95,.55)!important}" +
    ":root:is([data-theme=dark],[data-theme=soir],[data-theme=kenzy],[data-theme=kaaba]) .carte.nom .page{background:linear-gradient(155deg,#5d636b 0%,#3c4148 40%,#2a2e33 70%,#474c54 100%)!important;border-color:#8d949d!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 0 0 1px #6b727b,0 12px 30px -14px rgba(0,0,0,.6)!important}" +
    "@media (prefers-color-scheme:dark){:root:not([data-theme=light]):not([data-theme=djohra]) .carte.nom .page{background:linear-gradient(155deg,#5d636b 0%,#3c4148 40%,#2a2e33 70%,#474c54 100%)!important;border-color:#8d949d!important}}" +
    ".carte.sajda .page{border-color:#c9a227!important;box-shadow:0 0 0 2px #c9a22766,0 12px 40px -12px #c9a227aa!important}" +
    "#sajda{position:absolute;inset:0;z-index:8;border-radius:18px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px;cursor:pointer;color:#5a4205;background:radial-gradient(circle at 50% 42%,#fff6d6 0%,#f3d77a 38%,#c9a227 72%,#8a6a10 100%);animation:sjIn .6s ease-out}" +
    "#sajda .sg{display:block;font:400 84px/1.5 'Amiri Quran',Amiri,serif;height:150px;margin-bottom:22px;color:#fffbe8;text-shadow:0 0 24px #fff2b0,0 0 4px #8a6a10;animation:sjP 2.4s ease-in-out infinite}" +
    "#sajda b{font:700 26px/1.3 Literata,serif;margin-top:10px}#sajda .ar2{font:700 30px/1.4 Amiri,serif}#sajda p{margin:12px 0 0;font-size:15px;max-width:290px}#sajda small{margin-top:18px;opacity:.75;font-size:13px}" +
    "#sajda.out{animation:sjOut .4s forwards}" +
    "@keyframes sjIn{from{opacity:0;transform:scale(.94)}}@keyframes sjOut{to{opacity:0;transform:scale(1.04)}}@keyframes sjP{50%{transform:scale(1.08);text-shadow:0 0 40px #fff2b0,0 0 4px #8a6a10}}" +
    "#gcoeur{position:absolute;left:50%;top:45%;z-index:6;font-size:110px;color:#e0264b;pointer-events:none;transform:translate(-50%,-50%) scale(.3);opacity:0;animation:gc .8s ease-out forwards;text-shadow:0 8px 30px rgba(224,38,75,.45)}" +
    "@keyframes gc{25%{transform:translate(-50%,-50%) scale(1.1);opacity:1}60%{transform:translate(-50%,-50%) scale(.95);opacity:1}100%{transform:translate(-50%,-60%) scale(1);opacity:0}}" +
    "body>header,main>header,header:has(h1){display:none}.vnum{display:none!important}#jz.haut{display:none!important}" +
    ".carte .page{padding-bottom:66px!important;padding-top:72px!important}" +
    "#ligne{position:absolute;top:12px;left:12px;right:12px;z-index:3;display:flex;direction:rtl;justify-content:flex-start;gap:clamp(3px,1.3vw,6px);flex-wrap:wrap;cursor:pointer;-webkit-tap-highlight-color:transparent}#flip{cursor:pointer}" +
    "#ligne .tg{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;min-width:44px;height:50px;padding:0 10px;border:1px solid color-mix(in srgb,var(--red) 45%,transparent);border-radius:10px;background:color-mix(in srgb,var(--red) 6%,transparent);line-height:1;position:relative}" +
    "#ligne .tg i{font:normal 13px/1 Amiri,serif;color:var(--mut);margin-bottom:4px}#ligne .tg b{font:600 20px/1 Literata,serif;color:var(--red);white-space:nowrap}" +
    "#ligne .tg.so b{font:700 22px/1 Amiri,serif}#ligne .tg.vs{background:var(--red);border-color:var(--red)}#ligne .tg.vs b,#ligne .tg.vs i{color:var(--card)}" +
    "#ligne .tg.so{order:-2}#ligne .tg.vs{order:-1}#ligne .tg.so b{line-height:1.3}#ligne .tg.cz b{direction:ltr;font-size:15px}#ligne .tg.cz .anneau{margin-bottom:3px}#ligne .tg{padding-inline:clamp(4px,1.6vw,10px)}" +
    "#ligne .tg.deb{outline:2px solid var(--red);outline-offset:1px}" +
    "#ligne .tg s{position:absolute;top:-4px;left:-4px;width:11px;height:11px;border-radius:99px;border:1px solid color-mix(in srgb,var(--red) 60%,transparent);background:conic-gradient(var(--red) var(--q),var(--card) 0)}" +

    ".flip:not(.inv) .face:not(.dos),.flip.inv .face.dos{min-height:var(--hc,0px);justify-content:center}" +
    "#coeur{position:absolute;bottom:12px;right:12px;z-index:3;width:42px;height:42px;border-radius:99px;border:1px solid var(--line);background:var(--card);color:var(--mut);font-size:20px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}" +
    "#ecoute{display:none!important}#son,#auto-lecture{position:absolute;bottom:12px;right:112px;z-index:3;width:42px;height:42px;border-radius:99px;border:1px solid var(--line);background:var(--card);color:var(--mut);cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}#auto-lecture{right:162px;font-size:18px;line-height:1;color:var(--red)}#son[aria-pressed=true]{color:var(--card);background:var(--red);border-color:var(--red)}" +
    "#partage{position:absolute;bottom:12px;right:62px;z-index:3;width:42px;height:42px;border-radius:99px;border:1px solid var(--line);background:var(--card);color:var(--mut);font-size:18px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}" +
    "#coeur[aria-pressed=true]{color:var(--ui-favorite,var(--or));border-color:var(--ui-favorite,var(--or))}" +
    "#coeur.pop{animation:cpop .35s}@keyframes cpop{50%{transform:scale(1.35)}}" +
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
    "#sb .grid button.seen{background:color-mix(in srgb,var(--mut) 30%,transparent);border-color:transparent;color:color-mix(in srgb,var(--ink) 70%,transparent)}#sb .grid button.cur{box-shadow:0 0 0 3px color-mix(in srgb,var(--red) 35%,transparent)}" +
    "#sb .grid button.nm{border:2px solid #9aa1aa;background:linear-gradient(155deg,#ffffff,#dfe3e8 45%,#b9c0c9 75%,#e9ecef);color:#2b3138;box-shadow:inset 0 1px 0 #fff,0 3px 10px -4px rgba(60,70,85,.6)}#sb .grid button.nm.seen{opacity:.75}#sb .grid button.nm.cur{outline:3px solid var(--red);outline-offset:2px}" +
    "#sb .grid button.sj{border:2px solid #d4a73a;background:linear-gradient(160deg,#fff3c4,#f0cf6e 55%,#d4a73a);color:#4a3104;box-shadow:0 0 0 2px rgba(240,207,110,.25),0 4px 12px -4px rgba(180,130,20,.6)}#sb .grid button.sj .mihrab{display:block;margin:2px auto 0;font-size:15px}#sb .grid button.sj.cur{outline:3px solid var(--red);outline-offset:2px}" +
    "#bravo button.s{background:none;color:var(--mut);margin-top:6px;font-weight:400}";
  document.head.appendChild(st);

  // ---- favoris
  function favs() { return get("favoris", []); }
  function estFav() { return favs().some(function (f) { return f.s === S && f.v === V; }); }
  function majCoeur() { var b = document.getElementById("coeur"); if (!b) return; var on = estFav(); b.setAttribute("aria-pressed", on); b.innerHTML = CoranUI.favoris(on); b.title = CoranUI.lib(on ? "Retirer des favoris" : "Ajouter aux favoris",on?"إزالة من المفضلة":"إضافة إلى المفضلة"); b.setAttribute("aria-label",b.title); }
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
  // Rapprochements éditoriaux bilingues. Les bornes sont inclusives, jamais des découpages du texte sacré.
  // ATLAS-ECHOS-JSON : source commune, ligne JSON stricte (ne pas convertir en expressions JS).
  const echosCoraniques=[["Lumière et obscurité","النور والظلمات","Les images de lumière distinguent les réponses à la guidée, sans confondre leurs contextes.","تبيّن صور النور والظلمات اختلاف المواقف من الهدى دون الخلط بين السياقات.",[[2,17,18,"La lumière disparaît après avoir éclairé un instant.","يذهب النور بعد أن أضاء لحظة."],[2,19,20,"Les éclairs permettent d’avancer, puis la marche s’interrompt.","يمشون عند البرق ويقفون عند الظلام."],[24,35,35,"L’image de la niche et de la lampe ; Allah guide vers Sa lumière qui Il veut.","المشكاة والمصباح مثل لنور الله وهدايته."],[24,40,40,"Les ténèbres accumulées empêchent presque de distinguer sa main.","تراكم الظلمات يكاد يحجب رؤية اليد."],[14,1,1,"La révélation fait sortir des ténèbres vers la lumière, avec la permission du Seigneur.","الكتاب يخرج الناس من الظلمات إلى النور بإذن ربهم."],[6,122,122,"La lumière permet de cheminer parmi les hommes, par contraste avec les ténèbres.","النور الذي يمشي به الإنسان بين الناس في مقابل الظلمات."]]],["La parole qui prend racine","الكلمة التي تثبت","Les comparaisons végétales éclairent la solidité de la parole et la fragilité de son contraire.","تبيّن أمثال النبات ثبات الكلمة الطيبة وزوال الخبيثة.",[[14,24,25,"La bonne parole est figurée par un arbre bien enraciné et fructueux.","الكلمة الطيبة كشجرة ثابتة الأصل تؤتي أكلها."],[14,26,26,"La mauvaise parole est figurée par un arbre déraciné.","الكلمة الخبيثة كشجرة اجتثت من فوق الأرض."],[48,29,29,"La plante qui se renforce illustre le développement des croyants.","الزرع الذي يستغلظ يصور نمو المؤمنين وقوتهم."],[2,261,261,"Le grain fertile représente la multiplication de la récompense de l’aumône.","تضاعف الحبة مثال لمضاعفة ثواب الإنفاق."]]],["Le don et ses intentions","الإنفاق والنية","Les images agricoles et de pluie distinguent le don fécond de celui dont le fruit disparaît.","تميّز أمثال المطر والزرع الإنفاق المثمر من الإنفاق الذي يضيع ثوابه.",[[2,261,261,"La multiplication de la récompense du don.","مضاعفة ثواب الإنفاق."],[2,264,264,"L’ostentation et le tort effacent le fruit du don, comme la pluie enlève la terre d’un rocher.","الرياء والأذى يذهبان بأثر الصدقة كالمطر على الصفوان."],[2,265,265,"Le jardin élevé illustre le don accompli pour l’agrément d’Allah.","جنة الربوة مثل للإنفاق ابتغاء مرضاة الله."],[2,266,266,"Le jardin perdu illustre la fragilité du fruit attendu au moment du besoin.","احتراق الجنة يصور فقدان الثمرة عند الحاجة إليها."],[3,117,117,"Le vent glacial détruit la récolte, image des dépenses des négateurs.","الريح ذات الصر تهلك الحرث مثلًا لنفقات الذين كفروا."]]],["La végétation et la vie présente","النبات والحياة الدنيا","Le développement puis la disparition des plantes illustrent la fragilité des biens de ce monde.","ازدهار النبات ثم زواله مثل لزوال متاع الدنيا.",[[10,24,24,"L’illusion de maîtriser la récolte précède sa disparition.","يظن أصحاب الأرض أنهم قادرون عليها ثم يهلك زرعها."],[18,45,46,"L’herbe desséchée contraste avec les bonnes œuvres qui demeurent.","هشيم النبات في مقابل الباقيات الصالحات."],[57,20,20,"La concurrence pour les biens et les enfants est rapprochée d’une végétation qui jaunit.","التكاثر في الأموال والأولاد كزرع يعجب ثم يهيج."],[18,32,44,"L’histoire de deux jardins met en scène la confiance excessive dans ses biens.","قصة الجنتين تكشف الاغترار بالمال."]]],["Les biens reçus et la gratitude","النعم والشكر","Ces récits invitent à examiner ce que l’on fait des biens reçus, plutôt qu’à mesurer leur seule abondance.","تدعو هذه القصص إلى النظر في استعمال النعم لا في كثرتها وحدها.",[[18,32,44,"Le propriétaire se croit durablement à l’abri, puis perd ses ressources.","يظن صاحب الجنتين دوام نعمته ثم تزول."],[34,15,19,"Les jardins de Saba illustrent l’ingratitude après l’abondance.","جنتا سبأ مثال للإعراض بعد النعمة."],[68,17,33,"Les propriétaires du jardin veulent empêcher les pauvres d’en profiter.","أراد أصحاب الجنة منع المساكين من ثمرها."],[16,112,113,"La cité en sécurité devient un exemple d’ingratitude.","القرية الآمنة تضرب مثلًا لكفران النعم."],[28,76,82,"La richesse de Qaroun ne lui assure pas le salut.","لم يمنع مال قارون عنه الخسف."]]],["Entendre sans comprendre","السماع والفهم","Les passages distinguent la perception extérieure et la réponse intérieure au message.","تميّز الآيات بين إدراك الصوت والاستجابة للهدى.",[[2,171,171,"Le cri entendu sans en comprendre le sens.","سماع النداء دون إدراك معناه."],[11,24,24,"Deux groupes comparés à celui qui voit et entend et à l’aveugle et au sourd.","مثل الفريقين بالأعمى والأصم والبصير والسميع."],[7,175,177,"La connaissance des signes ne protège pas celui qui suit ses passions.","معرفة الآيات لا تنفع من اتبع هواه."],[62,5,5,"Porter les livres sans en assumer la charge.","حمل الأسفار دون القيام بما فيها."]]],["Des refuges fragiles","الأولياء والملاذ الواهي","Ces exemples dénoncent des appuis qui ne procurent pas la protection espérée.","تكشف هذه الأمثال ضعف ما يُتخذ من دون الله من أسباب الحماية.",[[29,41,43,"La maison de l’araignée figure la fragilité des protecteurs pris en dehors d’Allah.","بيت العنكبوت مثل لوهن الأولياء من دون الله."],[22,73,74,"L’impuissance des faux soutiens devant une mouche.","عجز المدعوين من دون الله حتى عن خلق ذباب."],[39,29,29,"Un homme tiraillé entre plusieurs maîtres par opposition à celui qui n’en a qu’un.","رجل بين شركاء متشاكسين وآخر سلم لرجل واحد."],[30,28,28,"L’image des associés dans les biens interroge l’association à Allah.","مثل الشركاء في الرزق للتنبيه على بطلان الشرك."],[16,75,76,"Comparaisons entre la capacité d’agir et de donner et l’impuissance.","المقابلة بين القادر على العطاء والعمل ومن لا يقدر."]]],["L’apparence et la réalité des actes","ظاهر الأعمال وحقيقتها","Ces images mettent à l’épreuve ce qui paraît utile ou solide.","تختبر هذه الأمثال حقيقة ما يبدو نافعًا أو ثابتًا.",[[13,17,17,"L’écume disparaît, tandis que ce qui profite aux hommes demeure.","يذهب الزبد ويبقى ما ينفع الناس."],[14,18,18,"Les œuvres des négateurs sont comparées à des cendres dispersées.","أعمال الذين كفروا كرماد اشتدت به الريح."],[24,39,39,"Le mirage trompe celui qui attend de l’eau.","السراب يخدع الظمآن الذي يحسبه ماء."],[9,109,109,"Le contraste entre une fondation de piété et une fondation qui s’effondre.","بناء على التقوى في مقابل بناء على جرف هار."]]],["La traversée de la mer","انفلاق البحر","Les passages reviennent au salut de Moussa et des enfants d’Israël, avec des accents différents.","تتكرر قصة نجاة موسى وبني إسرائيل مع اختلاف موضع التركيز.",[[2,50,50,"Un rappel adressé aux enfants d’Israël du bienfait de la délivrance.","تذكير بني إسرائيل بنعمة النجاة."],[10,90,92,"Le récit se concentre sur la déclaration tardive de Pharaon et le signe de son corps.","التركيز على إيمان فرعون عند الغرق ونجاة بدنه آية."],[20,77,79,"La promesse d’un chemin sec et l’égarement causé par Pharaon.","الطريق اليابس وإضلال فرعون قومه."],[26,60,68,"La confiance de Moussa et la séparation de la mer.","يقين موسى وانفلاق البحر."],[44,23,33,"Le départ nocturne et le contraste avec les biens laissés derrière.","الإسراء وما تركه القوم من النعم."],[7,130,136,"Les signes antérieurs et les engagements rompus précèdent la noyade.","الآيات السابقة ونكث العهد قبل الغرق."]]],["Les signes du bâton et de la main","آيتا العصا واليد","Les mêmes signes de Moussa sont évoqués au début de sa mission ou devant Pharaon.","ترد آيتا موسى عند بدء الرسالة أو أمام فرعون.",[[7,103,108,"Moussa présente les preuves devant Pharaon et ses notables.","يظهر موسى الآيتين أمام فرعون وملئه."],[20,17,23,"Allah enseigne à Moussa ses deux signes lors de l’appel.","يرى موسى الآيتين حين يناديه ربه."],[26,29,33,"La preuve répond à la menace d’emprisonnement.","البرهان يأتي جوابًا على التهديد بالسجن."],[27,7,12,"Le contexte de l’appel près du feu et des neuf signes.","النداء عند النار وذكر تسع آيات."],[28,29,32,"L’appel sur le chemin du retour et les deux preuves.","النداء في طريق العودة والبرهانان."],[17,101,104,"Le nombre de neuf signes et le refus de Pharaon.","ذكر الآيات التسع وتكذيب فرعون."],[43,46,50,"Les signes successifs et les épreuves qui ne conduisent pas les adversaires à tenir parole.","تتابع الآيات ونكث القوم العهد بعد كشف العذاب."]]],["Moussa et les magiciens","موسى والسحرة","La confrontation met en lumière la différence entre les artifices et les signes accordés à Moussa.","تظهر المواجهة الفرق بين السحر وآيات موسى.",[[7,113,126,"La conversion des magiciens malgré les menaces de Pharaon.","إيمان السحرة رغم تهديد فرعون."],[10,75,82,"Allah confirme la vérité et réduit à néant la magie.","يحق الله الحق ويبطل السحر."],[20,56,70,"La crainte de Moussa puis la réponse rassurante d’Allah.","خوف موسى ثم تطمين الله له."],[26,41,51,"Les magiciens espèrent d’abord une récompense puis proclament leur foi.","طلب الأجر أولًا ثم إعلان الإيمان."]]],["Les bienfaits dans le désert","نعم الله في الصحراء","Les récits des provisions et de l’eau rappellent la dépendance envers Allah.","تذكّر أخبار الماء والرزق بافتقار الناس إلى الله.",[[2,57,57,"Le nuage, la manne et les cailles.","الغمام والمن والسلوى."],[2,60,60,"Les douze sources et la répartition des points d’eau.","العيون الاثنتا عشرة ومعرفة كل قوم مشربهم."],[7,160,160,"Les mêmes bienfaits sont réunis dans un récit.","اجتماع ذكر العيون والغمام والمن والسلوى."],[20,80,81,"Le rappel du salut et l’avertissement de ne pas transgresser.","التذكير بالنجاة والنهي عن الطغيان في الرزق."]]],["Le Mont et l’engagement","الطور والميثاق","Les passages rappellent le Mont élevé lors de l’engagement, distinct de la manifestation au Mont devant Moussa.","تذكّر الآيات برفع الطور عند الميثاق، وهو غير التجلي للجبل أمام موسى.",[[2,63,63,"L’ordre de tenir fermement ce qui a été reçu.","الأخذ بقوة بما أوتوا."],[2,93,93,"Le contraste entre entendre et désobéir.","المقابلة بين السماع والعصيان."],[7,171,171,"Le Mont est décrit comme une ombrelle au-dessus du peuple.","الجبل فوقهم كأنه ظلة."],[7,143,143,"Autre scène : le Mont est réduit en poussière lors de la manifestation divine.","مشهد آخر: جعل الجبل دكًا عند التجلي."]]],["Le retour à la vie","إحياء الموتى","Les signes de résurrection mettent en scène des situations différentes de la puissance divine sur la vie et la mort.","تبيّن آيات الإحياء قدرة الله على الحياة والموت في سياقات مختلفة.",[[2,55,56,"Le peuple est rendu à la vie après la foudre.","بعث القوم بعد الصاعقة."],[2,67,73,"Le récit de la vache aboutit à un signe d’éveil des morts.","قصة البقرة تنتهي بآية إحياء الموتى."],[2,243,243,"Ceux qui avaient quitté leurs demeures par crainte de la mort.","قوم خرجوا من ديارهم حذر الموت."],[2,259,259,"Cent ans s’écoulent avant que l’homme soit ressuscité.","بعث الرجل بعد مئة عام."],[2,260,260,"Ibrahim demande à voir comment Allah rend la vie aux morts.","سؤال إبراهيم عن كيفية إحياء الموتى ليطمئن قلبه."],[3,49,49,"Issa accomplit des signes dont l’éveil des morts, par permission divine.","إحياء عيسى للموتى بإذن الله."],[18,9,26,"Le réveil des gens de la caverne est lié à la certitude de l’Heure.","بعث أصحاب الكهف مرتبط بصدق الساعة."]]],["L’annonce de Yahya","البشارة بيحيى","Les passages reviennent à l’invocation de Zakariya et à la naissance annoncée malgré les obstacles.","تتكرر دعوة زكريا والبشارة بيحيى رغم الأسباب الظاهرة.",[[3,37,41,"La subsistance de Maryam précède l’invocation de Zakariya et le signe des trois jours.","رزق مريم قبل الدعاء وآية الأيام الثلاثة."],[19,2,11,"L’invocation secrète, la vieillesse et le signe des trois nuits.","الدعاء الخفي والكبر وآية الليالي الثلاث."],[21,89,90,"La réponse à l’invocation et l’empressement de la famille dans le bien.","استجابة الدعاء والمسارعة في الخيرات."]]],["Maryam et Issa","مريم وعيسى","Les passages distinguent l’annonce, la naissance et la mission de Issa, avec la permission d’Allah.","تتنوّع الآيات بين البشارة والميلاد والرسالة بإذن الله.",[[3,45,47,"La naissance est annoncée à Maryam par les anges.","بشارة الملائكة لمريم."],[19,16,34,"Le récit de la naissance et de la parole au berceau.","خبر الميلاد والكلام في المهد."],[21,91,91,"La mère et son fils sont présentés comme un signe pour les mondes.","مريم وابنها آية للعالمين."],[23,50,50,"Le signe de la mère et du fils et le refuge accordé.","الآية والإيواء إلى ربوة ذات قرار ومعين."],[66,11,12,"Maryam est donnée en exemple pour sa fidélité aux paroles de son Seigneur.","مريم مثل للمؤمنين بتصديق كلمات ربها."]]],["La mission de Issa","رسالة عيسى وآياته","Les passages évoquent les signes de Issa et la réponse à son message.","تتحدث الآيات عن آيات عيسى ومواقف الناس من رسالته.",[[3,49,49,"Issa annonce ses signes aux enfants d’Israël.","عيسى يخبر بني إسرائيل بآياته بإذن الله."],[5,110,110,"Allah rappelle les bienfaits qu’Il lui a accordés.","تذكير الله عيسى بنعمه عليه."],[5,112,115,"Les disciples demandent un signe qui rassure leurs cœurs.","طلب الحواريين المائدة لتطمئن قلوبهم."],[4,157,158,"Le Coran affirme qu’Allah l’a élevé auprès de Lui.","يذكر القرآن رفع الله عيسى إليه."]]],["Ibrahim et le feu","إبراهيم والنار","Trois sourates racontent le projet contre Ibrahim et son échec, sans ajouter de détail au texte.","تذكر السور كيد قوم إبراهيم وإخفاقه دون زيادة على النص.",[[21,57,70,"La discussion sur les idoles culmine dans l’ordre au feu d’être fraîcheur et paix.","من محاورة القوم إلى الأمر للنار أن تكون بردًا وسلامًا."],[29,24,24,"Le salut du feu est directement présenté comme signe.","نجاة إبراهيم من النار آية للمؤمنين."],[37,97,98,"Le projet de ses opposants se retourne contre eux.","كيد القوم ينعكس عليهم."]]],["Les hôtes d’Ibrahim","ضيف إبراهيم","Les récits des visiteurs rapprochent l’annonce d’un enfant et la mission auprès du peuple de Lout.","تجمع أخبار الضيف بين البشارة بالولد ومهمة الرسل إلى قوم لوط.",[[11,69,73,"L’annonce d’Ishaq et de Yaqub à l’épouse d’Ibrahim.","البشارة بإسحاق ومن وراء إسحاق يعقوب."],[15,51,56,"Ibrahim s’étonne de l’annonce en raison de sa vieillesse.","تعجب إبراهيم من البشارة على كبره."],[51,24,30,"L’accueil des visiteurs et la réaction de l’épouse.","إكرام الضيوف وتعجب امرأته."],[29,31,35,"Les visiteurs annoncent le sort de la cité de Lout.","إخبار الرسل بعاقبة قرية لوط."]]],["L’arche de Nouh","فلك نوح","Le même récit met diversement en avant l’avertissement, le secours et le signe laissé aux hommes.","تتكرر القصة مع إبراز الإنذار والنجاة والعبرة.",[[11,36,44,"La construction, le déluge et le commandement de retrait des eaux.","صنع الفلك والطوفان وأمر الماء بالغيض."],[21,76,77,"La délivrance après l’invocation de Nouh.","نجاة نوح بعد دعائه."],[23,23,30,"L’arche et la prière à réciter une fois installés.","الفلك والدعاء عند الاستواء عليه."],[26,119,122,"La délivrance dans le bateau chargé présentée comme signe.","النجاة في الفلك المشحون آية."],[29,14,15,"La durée de l’appel de Nouh et l’arche comme signe.","مدة لبث نوح وجعل السفينة آية."],[37,75,82,"La réponse à l’appel et le souvenir laissé aux générations.","إجابة نداء نوح وإبقاء ذكره."],[54,9,17,"Les eaux du ciel et de la terre et l’arche laissée comme signe.","ماء السماء والأرض والفلك المتروك آية."],[69,11,12,"La traversée devient un rappel à retenir.","الحمل في الجارية تذكرة للأذن الواعية."],[71,5,12,"Les appels répétés de Nouh à son peuple avant le déluge.","دعوة نوح لقومه مرارًا قبل الطوفان."]]],["La chamelle de Salih","ناقة صالح","Le signe, l’épreuve et le refus sont racontés sous plusieurs éclairages.","تتكرر قصة الناقة بوصفها آية وابتلاء وذكر التكذيب.",[[7,73,79,"La chamelle comme signe et l’appel à se rappeler les bienfaits.","الناقة آية وتذكير بنعم الله."],[11,64,68,"L’avertissement explicite après sa mise à mort.","الإنذار بعد عقر الناقة."],[17,59,59,"La chamelle est rappelée parmi les signes rejetés.","الناقة المبصرة ضمن الآيات المكذّب بها."],[26,154,159,"Le partage de l’eau et l’interdiction de lui faire du mal.","قسمة الماء والنهي عن مسها بسوء."],[54,27,31,"La chamelle comme épreuve et la patience demandée à Salih.","إرسال الناقة فتنة والأمر بالصبر."]]],["La délivrance de Lout","نجاة لوط","Les récits distinguent les envoyés, la délivrance et la leçon laissée par la cité.","تتنوّع المقاطع بين حضور الرسل والنجاة والعبرة.",[[11,77,83,"L’accueil des envoyés et leur annonce de la délivrance.","قدوم الرسل وبشارة النجاة."],[15,57,77,"La mission des envoyés et le signe laissé aux observateurs.","مهمة الرسل والآيات للمتوسمين."],[26,170,175,"La délivrance et la pluie sur les autres.","النجاة والمطر على المنذرين."],[29,31,35,"Le signe laissé par la cité à ceux qui raisonnent.","آية القرية البينة لقوم يعقلون."],[37,133,138,"Le rappel du passage auprès des traces de la cité.","تذكير الناس بمرورهم على آثارها."],[51,31,37,"Le signe laissé à ceux qui craignent le jugement.","آية لمن يخاف العذاب الأليم."],[54,33,39,"Le salut à l’aube et la gratitude.","النجاة بالسحر وفضل الله على الشاكرين."]]],["Youssouf : du songe aux retrouvailles","يوسف من الرؤيا إلى اللقاء","Le récit de Youssouf relie l’épreuve, la patience et l’accomplissement du premier songe.","تربط قصة يوسف بين الابتلاء والصبر وتأويل الرؤيا الأولى.",[[12,4,6,"Le songe initial et le conseil de Yaqub.","الرؤيا الأولى ونصيحة يعقوب."],[12,83,87,"La douleur de Yaqub et le refus de désespérer.","حزن يعقوب والنهي عن اليأس من روح الله."],[12,93,96,"La chemise et le retour de la vue.","القميص وعودة البصر."],[12,100,101,"L’accomplissement du songe et l’invocation de Youssouf.","تأويل الرؤيا ودعاء يوسف."]]],["Le secours dans la détresse","الفرج عند الكرب","Les récits de détresse et d’invocation soulignent différentes formes du secours accordé par Allah.","تبيّن أخبار الكرب والدعاء صورًا مختلفة من الفرج.",[[21,83,84,"Ayyoub implore la miséricorde et le mal lui est ôté.","دعاء أيوب وكشف الضر."],[38,41,44,"L’eau et le retour de la famille dans le récit d’Ayyoub.","الماء وعودة أهل أيوب."],[21,87,88,"L’invocation de Younous dans les ténèbres.","دعاء ذي النون في الظلمات."],[37,139,148,"Le poisson, la sortie sur le rivage et la plante.","الحوت والنبذ بالعراء واليقطين."],[21,76,77,"Nouh est délivré après son appel.","نجاة نوح بعد ندائه."],[28,7,13,"Moussa est rendu à sa mère conformément à la promesse divine.","عودة موسى إلى أمه تحقيقًا لوعد الله."]]],["Dawoud et Soulayman","داود وسليمان","Les passages distinguent les dons accordés aux deux prophètes et la responsabilité qu’ils impliquent.","تميّز الآيات بين ما أوتي النبيان وما يستلزم من شكر.",[[21,78,82,"Le jugement, les montagnes, les oiseaux et le vent soumis.","الحكم وتسخير الجبال والطير والريح."],[27,15,19,"La science, le langage des oiseaux et l’invocation de gratitude.","العلم ومنطق الطير ودعاء الشكر."],[27,20,28,"Le rapport de la huppe et la vérification de son information.","خبر الهدهد والتثبت منه."],[27,38,40,"Le trône apporté et la conscience d’une épreuve dans le bienfait.","إحضار العرش واعتبار النعمة ابتلاء."],[34,10,11,"Les montagnes et les oiseaux, le fer rendu souple.","الجبال والطير وإلانة الحديد."],[34,12,14,"Le vent et les djinns soumis ; leur ignorance de l’invisible.","تسخير الريح والجن وعدم علمهم بالغيب."],[38,17,20,"La force de Dawoud, la sagesse et la glorification.","قوة داود والحكمة والتسبيح."],[38,36,40,"Le vent et les êtres chargés de travaux au service de Soulayman.","تسخير الريح والشياطين لسليمان."]]],["Le secours qui ne dépend pas du nombre","النصر لا يتوقف على الكثرة","Les passages rappellent le secours divin face à des situations de faiblesse ou de danger, sans confondre les événements.","تذكّر المقاطع بالنصر عند الضعف أو الخطر مع التمييز بين الوقائع.",[[2,248,251,"Le Coffre, l’épreuve de la rivière et la victoire d’un petit groupe.","التابوت وابتلاء النهر وغلبة الفئة القليلة."],[3,13,13,"Le signe des deux groupes ; le texte invite au discernement.","آية الفئتين والعبرة لأولي الأبصار."],[3,123,126,"Badr et la promesse de soutien angélique.","بدر والبشارة بمدد الملائكة."],[8,9,12,"La réponse à l’appel au secours et la sérénité.","استجابة الاستغاثة والطمأنينة."],[8,42,44,"Les perceptions des camps et le déroulement de la rencontre.","رؤية الفريقين وتدبير اللقاء."],[9,25,26,"À Hunayn, le grand nombre ne suffit pas ; Allah envoie la sérénité.","يوم حنين لا تغني الكثرة ثم تنزل السكينة."],[9,40,40,"Le compagnonnage dans la grotte et le secours invisible.","الغار والسكينة والتأييد بجنود لم يروها."],[33,9,11,"Le vent et les forces invisibles lors des coalisés.","الريح والجنود غير المرئية يوم الأحزاب."],[105,1,5,"Le récit distinct des gens de l’éléphant : leur plan est réduit à néant.","واقعة أصحاب الفيل وإبطال كيدهم."]]],["L’engagement et l’épreuve d’Ibrahim","عهد إبراهيم وابتلاؤه","La figure d’Ibrahim met en lumière la soumission et la fidélité dans plusieurs épreuves distinctes.","تظهر قصة إبراهيم التسليم والوفاء في ابتلاءات متعددة.",[[2,124,129,"L’engagement après l’épreuve et l’invocation lors de la construction de la Maison.","الابتلاء والعهد والدعاء عند رفع قواعد البيت."],[37,100,111,"La vision du sacrifice, la soumission et le rachat.","رؤيا الذبح والتسليم والفداء."],[6,74,79,"La réflexion d’Ibrahim sur ce qui disparaît et son orientation vers le Créateur.","نظر إبراهيم في الآفل وتوجهه لخالق السماوات والأرض."],[21,57,70,"Le refus des idoles et la délivrance du feu.","رفض الأصنام والنجاة من النار."]]],["Les grands signes contemplés","رؤية الآيات الكبرى","Ces passages parlent de signes montrés au Prophète, chacun dans son propre contexte.","تذكر المقاطع آيات أُريها النبي في سياق كل مقطع.",[[17,1,1,"Le voyage nocturne pour voir certains signes divins.","الإسراء لرؤية بعض آيات الله."],[53,13,18,"La vision près du lotus de la limite et les grands signes contemplés.","الرؤية عند سدرة المنتهى وآيات الرب الكبرى."]]],["Des événements annoncés","أحداث موعودة","Ces passages annoncent des événements futurs distincts, sans les confondre.","تخبر المقاطع بأحداث مستقبلية مختلفة دون الخلط بينها.",[[48,27,27,"La vision concernant l’entrée en sécurité dans la Mosquée sacrée.","رؤيا دخول المسجد الحرام آمنين."],[30,2,5,"L’annonce d’une victoire des Romains après leur défaite.","خبر غلبة الروم بعد هزيمتهم."]]],["Signes et avertissement","الآيات والإنذار","Ces passages évoquent des signes et avertissent de la proximité ou de la venue du jugement.","تذكر المقاطع آيات وتنذر بقرب الحساب أو مجيئه.",[[54,1,2,"La lune fendue et le refus des signes.","انشقاق القمر والإعراض عن الآيات."],[27,82,82,"La bête annoncée lorsque la parole se réalisera.","خروج الدابة عند وقوع القول."],[47,18,18,"Les signes de l’Heure sont déjà venus.","قد جاءت أشراط الساعة."]]],["La famille et la responsabilité individuelle","الأسرة والمسؤولية الفردية","La proximité familiale ne remplace pas la foi et les actes de chacun.","القرابة لا تقوم مقام إيمان الشخص وعمله.",[[66,10,10,"Deux épouses de prophètes sont données en exemple aux négateurs.","امرأتا نوح ولوط مثل للذين كفروا."],[66,11,12,"L’épouse de Pharaon et Maryam sont données en exemple aux croyants.","امرأة فرعون ومريم مثل للمؤمنين."],[11,42,46,"Nouh ne peut sauver son fils par la seule parenté.","لا تنفع قرابة نوح ابنه الرافض."],[31,33,33,"Au Jour annoncé, ni père ni enfant ne pourra répondre pour l’autre.","يوم لا يجزي والد عن ولده ولا مولود عن والده."],[64,14,15,"La famille et les biens peuvent être une épreuve ; le pardon est encouragé.","الأهل والأموال فتنة والحث على العفو."]]],["Le diable : incitation puis abandon","إغواء الشيطان وتبرؤه","Les passages montrent la tentation puis l’impossibilité de lui transférer sa responsabilité.","تبيّن الآيات الإغواء ثم تبرؤ الشيطان ومسؤولية الإنسان.",[[59,16,17,"Le diable pousse au refus puis désavoue celui qu’il a incité.","يدعو الشيطان للكفر ثم يتبرأ ممن أغواه."],[14,22,22,"Le discours du diable après le jugement rappelle qu’il n’avait fait qu’appeler.","خطاب الشيطان بعد القضاء يذكر أنه دعا فاستجابوا."],[4,120,120,"La promesse trompeuse et les vains espoirs.","وعد الشيطان والأماني الغرور."],[7,20,22,"La suggestion adressée à Adam et son épouse.","وسوسة الشيطان لآدم وزوجه."]]],["Les exemples coraniques et la réflexion","الأمثال القرآنية والتفكر","Le Coran appelle à dépasser l’apparence de l’image pour réfléchir à son sens.","يدعو القرآن إلى تجاوز ظاهر المثل والتفكر في دلالته.",[[2,26,26,"Le moustique : deux réactions devant le même exemple.","مثل البعوضة واختلاف المواقف منه."],[29,43,43,"Les exemples sont donnés aux hommes, et les savants en saisissent le sens.","الأمثال يضربها الله للناس ويعقلها العالمون."],[59,21,21,"Le Coran comparé à ce qui fendrait une montagne par crainte d’Allah.","مثل الجبل الذي يتصدع من خشية الله."],[14,25,25,"Les exemples invitent les hommes à se rappeler.","ضرب الأمثال لعل الناس يتذكرون."]]],["L’épreuve de l’obéissance","ابتلاء الطاعة","Plusieurs récits examinent la réponse à une prescription ou un signe clairement annoncé.","تظهر القصص مواقف مختلفة من أمر أو آية مبينة.",[[2,65,66,"La transgression du Sabbat et sa conséquence exemplaire.","عقوبة الاعتداء في السبت والعبرة بها."],[7,163,166,"L’épreuve des poissons et l’attitude des groupes face à la transgression.","ابتلاء الحيتان ومواقف الناس من الاعتداء."],[2,67,73,"Les demandes répétées avant le sacrifice de la vache.","تتابع الأسئلة قبل ذبح البقرة."],[7,73,79,"La chamelle et l’interdiction de lui faire du mal.","الناقة والنهي عن مسها بسوء."]]],["L’issue du refus des envoyés","عاقبة تكذيب المرسلين","Ces récits donnent à méditer sur la réaction des peuples à l’avertissement, avec des circonstances propres à chacun.","تدعو القصص للتفكر في موقف الأقوام من الإنذار مع اختلاف أحوالهم.",[[36,13,29,"L’exemple des habitants de la cité et de celui qui soutient les envoyés.","مثل أصحاب القرية والرجل الذي نصر المرسلين."],[26,189,191,"L’issue du refus de Chouayb au jour de l’ombre.","عاقبة تكذيب شعيب يوم الظلة."],[11,94,95,"Le salut de Chouayb et des croyants et le sort des autres.","نجاة شعيب والمؤمنين وأخذ الظالمين."],[7,85,93,"L’appel à l’équité dans les mesures et la réaction des notables.","الدعوة إلى العدل في الكيل وموقف الملأ."]]],["Le Mont et la grandeur du message","الجبل وعظمة الوحي","Deux scènes distinctes utilisent le Mont : une manifestation racontée et une image hypothétique.","مشهدان مختلفان للجبل: واقعة التجلي ومثل افتراضي.",[[7,143,143,"La manifestation au Mont et l’évanouissement de Moussa.","التجلي للجبل وخرور موسى صعقًا."],[59,21,21,"L’hypothèse d’un Coran descendu sur une montagne qui se fendrait.","لو أنزل القرآن على جبل لتصدع من خشية الله."]]],["La recherche du savoir","طلب العلم","Ces passages soulignent différentes limites de la connaissance et la nécessité de l’humilité.","تبيّن الآيات حدود العلم وضرورة التواضع.",[[18,60,65,"Moussa retrouve le lieu recherché grâce au signe du poisson.","اهتداء موسى إلى الموضع المطلوب بآية الحوت."],[18,66,82,"Le récit qui suit distingue ce que Moussa voit de ce qu’il ne connaît pas encore.","يفرّق ما بعده بين ما يراه موسى وما لم يحط به خبرًا."],[20,114,114,"L’invocation demandant un accroissement de savoir.","دعاء طلب الزيادة من العلم."],[17,85,85,"Le rappel de la faible part de connaissance accordée aux hommes.","التذكير بقلة العلم الذي أوتيه الناس."],[58,11,11,"Allah élève en degrés les croyants et ceux qui ont reçu le savoir.","رفع الله درجات المؤمنين وأهل العلم."]]],["La parole de justice","كلمة العدل","Les passages rattachent la justice à la parole, au témoignage et aux actes.","تربط الآيات العدل بالقول والشهادة والعمل.",[[16,76,76,"Celui qui appelle à la justice et suit une voie droite.","من يأمر بالعدل وهو على صراط مستقيم."],[4,135,135,"Témoigner avec justice même contre soi-même ou ses proches.","القيام بالقسط ولو على النفس والأقربين."],[5,8,8,"L’hostilité ne doit pas éloigner de la justice.","لا يحمل بغض قوم على ترك العدل."],[6,152,152,"Parler équitablement, même lorsqu’un proche est concerné.","العدل في القول ولو كان ذا قربى."]]],["La miséricorde et le pardon","الرحمة والمغفرة","Les passages invitent à revenir à Allah et à espérer Sa miséricorde.","تدعو الآيات إلى الرجوع إلى الله ورجاء رحمته.",[[39,53,53,"L’interdiction de désespérer de la miséricorde d’Allah.","النهي عن القنوط من رحمة الله."],[7,23,23,"Adam et son épouse reconnaissent leur faute.","اعتراف آدم وزوجه بالظلم."],[11,90,90,"L’appel de Chouayb à demander pardon et à se repentir.","دعوة شعيب إلى الاستغفار والتوبة."],[4,110,110,"Celui qui s’est fait du tort peut demander pardon.","من ظلم نفسه ثم يستغفر الله."],[12,87,87,"Yaqub invite ses fils à ne pas désespérer du secours d’Allah.","يعقوب ينهى بنيه عن اليأس من روح الله."]]],["La patience et la confiance","الصبر والتوكل","Ces passages associent l’épreuve à la patience, à la prière ou à la confiance en Allah.","تصل الآيات الابتلاء بالصبر والصلاة والتوكل.",[[2,153,157,"Chercher secours dans la patience et la prière lors de l’épreuve.","الاستعانة بالصبر والصلاة عند المصيبة."],[3,159,159,"La consultation et la confiance après une décision.","الشورى والتوكل بعد العزم."],[65,2,3,"La piété et la confiance, dans le contexte du divorce.","التقوى والتوكل في سياق الطلاق."],[14,12,12,"Les messagers affirment leur confiance malgré les offenses.","توكل الرسل وصبرهم على الأذى."]]],["La gratitude dans le bienfait","الشكر عند النعمة","Le bienfait appelle une réponse de gratitude, et non la seule jouissance.","النعمة تستدعي الشكر لا مجرد التمتع.",[[14,7,7,"La promesse d’accroissement pour ceux qui remercient.","الوعد بالزيادة للشاكرين."],[27,19,19,"Soulayman demande de savoir remercier pour le bienfait reçu.","دعاء سليمان للشكر."],[31,12,12,"La sagesse accordée à Louqman est liée à la gratitude.","حكمة لقمان والأمر بالشكر."],[108,1,3,"Le don précède l’appel à la prière et au sacrifice.","العطاء قبل الصلاة والنحر."],[106,1,4,"La sécurité et la subsistance de Qouraych appellent l’adoration.","الأمن والرزق لقريش والدعوة لعبادة رب البيت."],[55,13,13,"La question répétée dans la sourate sur les bienfaits du Seigneur.","السؤال المتكرر عن آلاء الرب."],[100,6,11,"L’ingratitude humaine et le dévoilement de ce que cachent les cœurs.","كنود الإنسان وكشف ما في الصدور."]]],["Le poids des actions","وزن الأعمال","Les passages rapprochent la responsabilité morale de l’image d’une balance ou d’un registre.","تربط الآيات المسؤولية بصورة الميزان أو عرض الأعمال.",[[99,6,8,"Chaque parcelle de bien ou de mal est rendue visible.","رؤية مثقال الذرة من الخير والشر."],[101,6,11,"Le contraste entre les balances lourdes et légères.","ثقل الموازين وخفتها."],[21,47,47,"Les balances de justice et l’absence d’injustice.","الموازين القسط وعدم الظلم."],[18,49,49,"Le registre ne laisse échapper ni petite ni grande action.","كتاب لا يغادر صغيرة ولا كبيرة."]]],["Le chemin et la guidée","الصراط والهداية","La demande de guidée et les réponses qu’elle suscite traversent plusieurs passages.","طلب الهداية وما يقابله من استجابة يتكرر في الآيات.",[[1,5,7,"L’invocation pour le chemin droit.","دعاء الهداية إلى الصراط المستقيم."],[2,2,5,"Le Livre est présenté comme guide aux pieux.","الكتاب هدى للمتقين."],[6,153,153,"Suivre le chemin droit plutôt que les voies divergentes.","اتباع الصراط المستقيم دون السبل المتفرقة."],[17,9,9,"Le Coran guide vers ce qui est le plus droit.","القرآن يهدي للتي هي أقوم."]]],["Le rappel de l’Heure","التذكير بالساعة","Différentes images de la fin du monde rappellent la résurrection et la responsabilité.","صور مختلفة للساعة تذكّر بالبعث والمسؤولية.",[[81,1,14,"Les bouleversements cosmiques et la prise de conscience de chaque âme.","انقلاب الكون وعلم النفس بما أحضرت."],[82,1,5,"Le ciel se fend et les tombes sont bouleversées.","انفطار السماء وبعث القبور."],[84,1,6,"Le ciel et la terre répondent à leur Seigneur ; l’homme avance vers son Seigneur.","استجابة السماء والأرض ولقاء الإنسان ربه."],[99,1,5,"La terre secouée rapporte ses nouvelles.","زلزلة الأرض وتحديثها أخبارها."]]],["La création comme rappel","الخلق تذكرة","Les réflexions sur la création invitent à reconnaître le Créateur, sans en faire des affirmations scientifiques spéculatives.","يدعو النظر في الخلق إلى معرفة الخالق دون ادعاءات علمية متكلفة.",[[3,190,191,"La création des cieux et de la terre suscite le rappel et la réflexion.","خلق السماوات والأرض يدعو أولي الألباب للذكر والتفكر."],[67,3,4,"Le regard est invité à revenir sur l’ordre des cieux.","دعوة النظر في خلق السماوات."],[88,17,20,"Divers éléments accessibles au regard invitent à considérer leur création.","دعوة النظر في خلق الإبل والسماء والجبال والأرض."],[36,33,40,"La terre vivifiée, la nuit et le mouvement des astres comme signes.","الأرض الميتة والليل وجريان الشمس والقمر آيات."],[52,35,36,"Des questions sur l’origine des humains et la création des cieux et de la terre.","السؤال عن أصل الخلق وخلق السماوات والأرض."],[56,57,74,"La création, les semences, l’eau et le feu comme rappels de la puissance divine.","الخلق والزرع والماء والنار تذكير بقدرة الله."]]],["La résurrection par l’image de la terre","إحياء الأرض والبعث","La terre desséchée que la pluie rend vivante illustre la possibilité du retour à la vie.","إحياء الأرض بعد موتها دليل على إمكان البعث.",[[22,5,7,"La croissance de l’être humain et le réveil de la terre sont rapprochés.","مراحل خلق الإنسان واهتزاز الأرض بعد نزول الماء."],[30,50,50,"Le réveil de la terre après sa mort renvoie à la résurrection.","آثار رحمة الله بإحياء الأرض بعد موتها."],[35,9,9,"La pluie rend vie à la terre morte ; ainsi sera la résurrection.","إحياء البلد الميت بالماء وكذلك النشور."],[50,9,11,"La pluie, les jardins et le retour à la vie.","الماء والنبات وإحياء البلد الميت وكذلك الخروج."]]],["La solidarité envers les vulnérables","الإحسان إلى الضعفاء","Les passages lient la piété à l’attention portée aux personnes vulnérables.","تصل الآيات البرّ بالإحسان إلى الضعفاء.",[[2,177,177,"Le don aux proches, orphelins et nécessiteux fait partie de la piété.","إيتاء المال لذوي القربى واليتامى والمساكين من البر."],[76,8,9,"Nourrir les personnes dans le besoin sans attendre de retour.","إطعام المسكين واليتيم والأسير ابتغاء وجه الله."],[90,12,17,"La voie difficile comprend l’affranchissement et le don de nourriture.","اقتحام العقبة بفك الرقبة والإطعام."],[107,1,7,"Le refus d’aider et la négligence des pauvres révèlent une contradiction.","دفع اليتيم وترك الحض على الطعام ومنع الماعون."]]],["La foi et les actes","الإيمان والعمل","La foi est rapprochée des actes concrets et de la fidélité à ce que l’on affirme.","تربط الآيات الإيمان بالعمل والوفاء بالقول.",[[103,1,3,"La perte est opposée à la foi, aux bonnes œuvres, à la vérité et à la patience.","الخسر في مقابل الإيمان والعمل والتواصي بالحق والصبر."],[61,2,3,"Le reproche de dire ce que l’on ne fait pas.","إنكار قول ما لا يفعل الإنسان."],[49,14,15,"La distinction entre la déclaration et la foi enracinée.","التمييز بين القول والإيمان الصادق."],[2,177,177,"La piété ne se réduit pas à une orientation extérieure.","البر لا ينحصر في توجيه الوجه."]]],["La fraternité et les paroles","الأخوة وصيانة اللسان","Les injonctions rapprochent la paix sociale des paroles que l’on choisit.","تربط الآيات إصلاح العلاقات بحفظ اللسان.",[[49,10,12,"La réconciliation et l’interdiction de la moquerie et de la médisance.","الإصلاح والنهي عن السخرية والغيبة."],[17,53,53,"Dire ce qu’il y a de meilleur pour éviter la discorde.","قول التي هي أحسن لتجنب النزغ."],[24,15,16,"Ne pas transmettre à la légère une accusation non vérifiée.","عدم تلقي الإفك بالألسنة دون علم."],[104,1,3,"L’avertissement adressé au calomniateur qui amasse la richesse.","الوعيد للهمزة اللمزة الذي يجمع المال."]]],["Les engagements et la parole donnée","العهود والوفاء","Les passages lient la foi à la fidélité des engagements.","تربط الآيات الإيمان بالوفاء بالعهود.",[[5,1,1,"L’appel à honorer les engagements.","الأمر بالوفاء بالعقود."],[17,34,34,"Le rappel que l’engagement fera l’objet d’une interrogation.","العهد مسؤول عنه."],[16,91,91,"Le devoir de tenir le pacte après l’avoir conclu.","الوفاء بعهد الله بعد المعاهدة."],[2,282,283,"La formalisation de la dette et la responsabilité du témoignage.","كتابة الدين وأمانة الشهادة."]]],["Les parents et la reconnaissance","الوالدان والشكر","Les passages associent l’adoration d’Allah au respect des parents, en distinguant les limites de l’obéissance.","تجمع الآيات بين عبادة الله والإحسان للوالدين مع بيان حدود الطاعة.",[[17,23,24,"La bienveillance et l’invocation pour les parents vieillissants.","الإحسان والدعاء للوالدين عند الكبر."],[31,14,15,"La gratitude envers les parents et la limite en matière de foi.","شكر الوالدين وعدم الطاعة في الشرك."],[46,15,15,"La grossesse, l’éducation et l’invocation à la maturité.","مشقة الحمل والدعاء عند بلوغ الأشد."]]],["L’invocation et la proximité","الدعاء والقرب","Les passages associent la demande adressée à Allah à l’espérance de Sa réponse.","تربط الآيات الدعاء برجاء الإجابة.",[[2,186,186,"La proximité d’Allah et la réponse au demandeur.","قرب الله وإجابة الداعي."],[40,60,60,"L’appel à invoquer Allah.","الأمر بالدعاء."],[21,89,90,"La réponse à la demande de Zakariya.","إجابة دعاء زكريا."],[3,8,9,"La demande de fermeté après la guidée.","دعاء الثبات بعد الهداية."]]],["La quête de protection","الاستعاذة والحفظ","Les passages expriment la recherche d’un refuge auprès d’Allah dans des contextes distincts.","تعبر الآيات عن الاستعاذة بالله في سياقات مختلفة.",[[113,1,5,"Le refuge contre plusieurs formes de mal.","الاستعاذة من أنواع الشر."],[114,1,6,"Le refuge contre les suggestions du mal.","الاستعاذة من شر الوسواس."],[23,97,98,"Le refuge contre les suggestions des démons.","الاستعاذة من همزات الشياطين."],[16,98,98,"Le refuge demandé au moment de la récitation du Coran.","الاستعاذة عند قراءة القرآن."]]],["L’unicité et l’adoration","التوحيد والعبادة","Le culte voué à Allah seul est exprimé par des affirmations et des contrastes.","يأتي توحيد العبادة في صور من التقرير والمقابلة.",[[112,1,4,"L’unicité et l’absence d’équivalent.","الأحدية ونفي الكفء."],[109,1,6,"La distinction nette des cultes.","التمييز بين العبادة لله وعبادة غيره."],[39,2,3,"L’adoration sincèrement vouée à Allah.","إخلاص الدين لله."],[1,5,5,"L’adoration et la demande de secours adressées à Lui seul.","إفراد الله بالعبادة والاستعانة."]]],["La Parole révélée","الكتاب المنزل","Les passages soulignent la fonction du Livre : guidée, rappel et discernement.","تبيّن الآيات وظائف الكتاب من هداية وذكر وفرقان.",[[25,1,1,"Le discernement révélé comme avertissement aux mondes.","نزول الفرقان نذيرًا للعالمين."],[17,9,9,"Le Livre guide vers ce qui est le plus droit.","القرآن يهدي للتي هي أقوم."],[38,29,29,"Le Livre béni invite à méditer ses versets.","الكتاب المبارك للتدبر والتذكر."],[59,21,21,"L’image de la montagne souligne l’appel à réfléchir.","مثل الجبل دعوة للتفكر."]]],["Les épreuves de la foi","ابتلاء الإيمان","Les passages distinguent l’affirmation de la foi et l’épreuve qui met à jour ses exigences.","تبيّن الآيات الفرق بين دعوى الإيمان والابتلاء الذي يمتحنها.",[[29,2,3,"L’épreuve n’épargne pas ceux qui disent croire.","الفتنة لمن قال آمنا."],[2,214,214,"Les épreuves des précédents et l’attente du secours.","ابتلاء السابقين وانتظار النصر."],[67,2,2,"La vie et la mort comme épreuve de la qualité des œuvres.","الموت والحياة ابتلاء لأحسن العمل."],[3,142,142,"La persévérance éprouvée dans le chemin vers le Paradis.","ابتلاء المجاهدين والصابرين."]]],["L’âme et les deux voies","النفس والطريقان","Les choix humains sont décrits à travers des voies opposées et leurs conséquences.","تُعرض اختيارات الإنسان في طريقين متقابلين وعواقبهما.",[[91,7,10,"Purifier son âme ou la corrompre.","تزكية النفس أو تدسيتها."],[92,4,10,"La générosité et la piété face à l’avarice et au démenti.","العطاء والتقوى في مقابل البخل والتكذيب."],[90,8,17,"Les deux voies et la difficulté de franchir l’obstacle en aidant autrui.","النجدان واقتحام العقبة بالإحسان."],[76,2,3,"Le chemin montré ; l’être humain choisit la reconnaissance ou l’ingratitude.","هداية السبيل والشكر أو الكفر."],[95,4,6,"La création dans la meilleure forme et l’exception des croyants qui agissent bien.","الخلق في أحسن تقويم واستثناء المؤمنين العاملين الصالحات."]]],["Le vent envoyé contre ‘Ad","الريح على عاد","Le récit de ‘Ad revient avec des détails différents sur le vent et le refus du message.","تتكرر قصة عاد بتفاصيل مختلفة عن الريح والتكذيب.",[[54,18,22,"Le vent violent et les troncs de palmiers arrachés.","الريح الصرصر وأعجاز النخل المنقعر."],[69,6,8,"La durée du vent et les corps comme des troncs creux.","مدة الريح وأعجاز النخل الخاوية."],[41,15,16,"Le peuple se prévaut de sa force ; le vent devient châtiment.","اغترار القوم بقوتهم وعقوبة الريح."],[46,24,25,"Le nuage attendu comme pluie apporte au contraire le vent destructeur.","حسبوا العارض ممطرًا فإذا به ريح مدمرة."]]],["La création de l’être humain","خلق الإنسان","Les passages rappellent les étapes et l’origine de la création humaine pour éveiller la réflexion.","تذكّر المقاطع بأصل خلق الإنسان ومراحله للتفكر.",[[23,12,16,"Les étapes et le rappel de la mort puis du retour à la vie.","مراحل الخلق ثم الموت والبعث."],[22,5,5,"La création humaine et végétale comme arguments de la résurrection.","خلق الإنسان والنبات دليلًا على البعث."],[75,36,40,"La création et la capacité de redonner la vie aux morts.","الخلق والقدرة على إحياء الموتى."],[32,7,9,"L’origine de l’homme et les facultés reçues.","أصل خلق الإنسان والسمع والبصر والفؤاد."],[86,5,10,"L’origine humaine et le rappel du retour.","أصل خلق الإنسان والرجع."]]],["La connaissance de l’invisible","علم الغيب","Le texte distingue le savoir d’Allah de celui accordé aux créatures.","يميّز النص بين علم الله وما أُطلع عليه الخلق.",[[6,59,59,"Les clés de l’invisible et l’étendue du savoir divin.","مفاتح الغيب وسعة علم الله."],[27,65,65,"Nul dans les cieux et la terre ne connaît l’invisible excepté Allah.","لا يعلم الغيب إلا الله."],[31,34,34,"Les limites du savoir humain.","حدود علم الإنسان."],[34,14,14,"La mort de Soulayman révèle l’ignorance des djinns.","موت سليمان يكشف جهل الجن بالغيب."],[72,26,28,"Allah révèle ce qu’Il veut à un messager agréé.","إظهار الله من غيبه لمن ارتضى من رسول."]]],["La descente de la révélation","نزول الوحي","Les passages mettent en relation la révélation, une nuit bénie et le mois de Ramadan.","تربط المقاطع بين نزول الوحي والليلة المباركة وشهر رمضان.",[[97,1,5,"La nuit de la destinée et sa valeur.","ليلة القدر وفضلها."],[44,1,6,"Le Livre explicite descendu lors d’une nuit bénie.","إنزال الكتاب المبين في ليلة مباركة."],[2,185,185,"Le Ramadan, mois où le Coran a été descendu.","شهر رمضان الذي أنزل فيه القرآن."]]],["Répondre au mal sans injustice","دفع السيئة بالحسنة","Les textes distinguent le droit à la justice et la vertu du pardon.","تميّز النصوص بين حق العدل وفضل العفو.",[[41,34,35,"Repousser le mal par ce qui est meilleur.","دفع السيئة بالتي هي أحسن."],[42,40,43,"La réparation équitable et le mérite du pardon.","المماثلة في الجزاء وفضل العفو."],[3,134,134,"Maîtriser sa colère et pardonner aux gens.","كظم الغيظ والعفو عن الناس."],[24,22,22,"Pardonner et maintenir l’aide après l’offense.","العفو والصفح ومواصلة الإحسان."]]],["La consolation et les bienfaits","التسلية والنعم","Ces sourates rappellent les bienfaits accordés au Prophète et la réponse attendue.","تذكّر السور بنعم الله على النبي وما يقابلها من عبادة وإحسان.",[[93,6,11,"Les bienfaits rappelés et l’attention à l’orphelin et au demandeur.","تذكير بالنعم والإحسان لليتيم والسائل."],[94,1,8,"L’allègement du fardeau et l’aisance avec la difficulté.","شرح الصدر واليسر مع العسر."],[108,1,3,"Le bien accordé et la prière pour le Seigneur.","الكوثر والصلاة للرب."],[110,1,3,"L’arrivée du secours appelle à glorifier Allah et demander pardon.","مجيء النصر يستدعي التسبيح والاستغفار."]]],["La transmission du Livre et l’action","حمل الكتاب والعمل به","La connaissance révélée engage le comportement de celui qui la reçoit.","العلم بالوحي يستلزم العمل به.",[[62,5,5,"L’exemple de l’âne qui porte des livres.","مثل الحمار يحمل أسفارًا."],[2,44,44,"Ordonner le bien en s’oubliant soi-même.","الأمر بالبر ونسيان النفس."],[3,187,187,"L’engagement de rendre le Livre clair et de ne pas le cacher.","ميثاق بيان الكتاب وعدم كتمانه."],[7,175,177,"L’image de celui qui se détourne après avoir reçu des signes.","مثل من انسلخ من الآيات بعد أن أوتيها."]]],["Rappeler sans contraindre","التذكير دون إكراه","Ces passages distinguent la transmission du message de la maîtrise des choix des auditeurs.","تميّز المقاطع بين تبليغ الرسالة والتحكم في اختيارات السامعين.",[[88,21,22,"Le rôle de rappel, non de domination.","التذكير لا السيطرة."],[50,45,45,"Rappeler par le Coran sans contraindre.","التذكير بالقرآن دون جبر."],[16,125,125,"Inviter avec sagesse et bonne exhortation.","الدعوة بالحكمة والموعظة الحسنة."],[10,99,99,"La foi ne peut être imposée aux personnes.","لا إكراه للناس على الإيمان."],[2,256,256,"Pas de contrainte en religion.","لا إكراه في الدين."]]],["Le temps vécu et le Jour dernier","مدة اللبث ويوم القيامة","La durée du séjour terrestre paraît réduite face à l’Au-delà.","تبدو مدة اللبث قصيرة أمام الآخرة.",[[79,46,46,"Le séjour semble n’avoir duré qu’un soir ou son matin.","كأنهم لم يلبثوا إلا عشية أو ضحاها."],[10,45,45,"L’impression d’un séjour d’une heure du jour.","كأن لم يلبثوا إلا ساعة من النهار."],[23,112,114,"Les humains interrogés sur le nombre d’années passées.","السؤال عن عدد السنين في الأرض."],[30,55,56,"Le serment des criminels et le rappel du jour de la résurrection.","قسم المجرمين وبيان يوم البعث."]]],["La sincérité de l’adoration","الإخلاص في العبادة","Les passages distinguent les actes tournés vers Allah de ceux faits pour être vus.","تميّز المقاطع بين العمل لله والعمل رياءً.",[[107,4,7,"La prière ostentatoire et le refus de l’aide.","الرياء في الصلاة ومنع الماعون."],[2,264,264,"Le don annulé par le rappel humiliant ou l’ostentation.","إبطال الصدقة بالمن والأذى والرياء."],[4,142,142,"Une prière accomplie avec paresse pour être vue des autres.","القيام إلى الصلاة كسالى يراؤون الناس."],[98,5,5,"L’adoration sincère, la prière et l’aumône.","إخلاص الدين وإقامة الصلاة وإيتاء الزكاة."]]],["La prière et le commerce","الصلاة والتجارة","Ces passages rappellent que les biens et occupations ne doivent pas détourner du rappel d’Allah.","تذكّر المقاطع بألا تلهي الأموال والأشغال عن ذكر الله.",[[62,9,11,"L’appel du vendredi, puis la reprise des activités.","نداء الجمعة ثم الانتشار في الأرض."],[24,37,37,"Des hommes que le commerce ne détourne pas du rappel.","رجال لا تلهيهم تجارة عن ذكر الله."],[63,9,10,"Les biens et les enfants ne doivent pas distraire du rappel.","النهي عن الانشغال بالأموال والأولاد عن ذكر الله."]]],["L’appel de Moussa","نداء موسى","Le même épisode de l’appel divin à Moussa est raconté avec des détails propres à chaque sourate.","يتكرر مشهد نداء موسى بتفاصيل تخص كل سورة.",[[20,9,16,"Le feu aperçu, la vallée sacrée et l’ordre d’adorer Allah.","رؤية النار والوادي المقدس والأمر بالعبادة."],[27,7,9,"Le feu aperçu et la parole du Seigneur des mondes.","رؤية النار ونداء رب العالمين."],[28,29,30,"Le feu près du Mont et l’appel venant du côté de la vallée.","النار بجانب الطور والنداء من شاطئ الوادي."]]],["Les biens comme épreuve","فتنة المال","L’accumulation et la suffisance peuvent détourner de la responsabilité.","قد يشغل التكاثر والاستغناء عن المسؤولية.",[[96,6,8,"L’homme devient transgresseur lorsqu’il se croit autosuffisant.","طغيان الإنسان حين يرى نفسه استغنى."],[104,1,4,"L’accumulation donne l’illusion de l’immortalité.","جمع المال وظن أنه أخلده."],[102,1,8,"La rivalité dans l’accumulation détourne jusqu’aux tombes.","الإلهاء بالتكاثر حتى زيارة المقابر."],[89,15,20,"La richesse et la pauvreté prises à tort comme signes de dignité ou d’humiliation.","الابتلاء بالرزق وسوء فهم الإكرام والإهانة."],[111,1,5,"Les biens et les acquisitions d’Abou Lahab ne lui sont d’aucun secours.","مال أبي لهب وما كسب لا يغنيان عنه."]]],["Les objections à la résurrection","الاعتراض على البعث","Les passages confrontent le doute devant la résurrection des corps à la capacité créatrice d’Allah.","تواجه المقاطع إنكار بعث الأجساد بقدرة الله على الخلق.",[[23,82,83,"Les dénégateurs parlent de poussière et d’ossements.","إنكار البعث بعد التحول إلى تراب وعظام."],[37,16,18,"La question de la résurrection des morts et des ancêtres.","السؤال عن بعث الموتى والآباء."],[50,2,4,"Le retour paraît lointain ; Allah sait ce que la terre retranche.","استبعاد الرجوع وعلم الله بما تنقص الأرض."],[75,3,4,"Allah peut rassembler jusqu’aux extrémités des doigts.","القدرة على جمع العظام وتسوية البنان."]]],["Prendre ses désirs pour guide","اتخاذ الهوى دليلًا","Deux passages reprennent la même image de l’être humain qui fait de sa passion une divinité.","يتكرر مثل من اتخذ إلهه هواه.",[[45,23,23,"La passion prise pour divinité, avec le rappel de l’ouïe, du cœur et de la vue.","اتخاذ الهوى إلهًا والختم على السمع والقلب والبصر."],[25,43,44,"La passion prise pour divinité et la difficulté d’entendre ou de raisonner.","اتخاذ الهوى إلهًا وعدم السمع والعقل."]]],["Ibrahim comme modèle de foi","إبراهيم أسوة في الإيمان","Ibrahim est présenté comme exemple d’orientation exclusive vers Allah.","يُعرض إبراهيم مثالًا للتوجه إلى الله وحده.",[[60,4,6,"Une belle exemplarité en Ibrahim et ceux qui sont avec lui.","الأسوة الحسنة في إبراهيم ومن معه."],[16,120,123,"Ibrahim est décrit comme reconnaissant et droit dans sa foi.","إبراهيم شاكر لأنعم الله حنيف."],[3,67,68,"Ibrahim est présenté comme soumis à Allah et non associateur.","إبراهيم حنيف مسلم وليس من المشركين."]]],["L’impatience et l’attachement aux biens","الهلع والتعلق بالمال","Les passages décrivent certaines tendances de l’être humain et les attitudes qui les corrigent.","تصف المقاطع نزعات في الإنسان وما يصلحها.",[[70,19,35,"L’impatience et l’avarice, suivies des qualités des personnes qui prient.","الهلع والجزع والمنع وصفات المصلين."],[17,100,100,"La crainte d’épuiser les ressources et l’avarice humaine.","خشية الإنفاق وقتور الإنسان."],[89,17,20,"Le refus de l’attention aux vulnérables et l’amour excessif des biens.","عدم إكرام اليتيم وحب المال حبًا جمًا."]]],["La prière dans la nuit","قيام الليل","Les passages évoquent le souvenir d’Allah et la prière nocturne.","تذكر المقاطع قيام الليل وذكر الله.",[[73,1,8,"L’appel à se lever la nuit et à réciter le Coran avec mesure.","قيام الليل وترتيل القرآن."],[17,78,79,"L’ordre de la prière et la veille nocturne.","إقامة الصلاة والتهجد بالليل."],[76,25,26,"Le rappel matin et soir et la prosternation pendant la nuit.","ذكر الله بكرة وأصيلًا والسجود ليلًا."]]],["Les objections à la révélation","الاعتراض على الوحي","Les passages présentent différentes accusations contre le message et les confrontent au rappel coranique.","تعرض المقاطع اتهامات مختلفة للرسالة وتواجهها بالتذكير.",[[74,11,25,"Un homme réfléchit puis qualifie la révélation de magie et de parole humaine.","تفكير المكذب ووصف القرآن بالسحر وقول البشر."],[38,4,8,"Les objections au messager et au message de l’unicité.","الاعتراض على الرسول ودعوة التوحيد."],[25,4,6,"Les accusations d’invention et de récits anciens.","اتهام القرآن بالافتراء وأساطير الأولين."]]],["Le Jour de la décision","يوم الفصل","Les passages annoncent le Jour du jugement par diverses images et avertissements.","تعلن المقاطع يوم الفصل بصور وإنذارات مختلفة.",[[77,7,15,"Le Jour de la décision et les bouleversements annoncés.","يوم الفصل وما يسبقه من أحداث."],[78,17,20,"Le moment fixé, la trompe et les bouleversements.","ميقات يوم الفصل والنفخ وتسيير الجبال."],[56,1,11,"L’événement inéluctable et la distinction des groupes.","الواقعة وتقسيم الناس أصنافًا."]]],["L’attention à celui qui cherche le rappel","العناية بمن يطلب الذكرى","Les passages enseignent de ne pas négliger ceux qui se tournent sincèrement vers Allah.","توجّه المقاطع إلى عدم إهمال من أقبل على الله بصدق.",[[80,1,10,"Le rappel concernant l’accueil de l’aveugle venu chercher la guidance.","التذكير بشأن الأعمى الذي جاء يطلب الذكرى."],[18,28,28,"Rester avec ceux qui invoquent leur Seigneur matin et soir.","الصبر مع من يدعون ربهم بالغداة والعشي."],[6,52,52,"Ne pas repousser ceux qui invoquent leur Seigneur.","عدم طرد الذين يدعون ربهم."]]],["La justesse des mesures","العدل في الكيل والميزان","Les passages lient l’équité des transactions à la responsabilité humaine.","تربط المقاطع عدل المعاملات بمسؤولية الإنسان.",[[83,1,6,"La fraude dans les mesures et le rappel du Jour où les gens se lèveront.","التطفيف والقيام لرب العالمين."],[17,35,35,"Donner la pleine mesure et peser avec une balance juste.","إيفاء الكيل والوزن بالقسطاس المستقيم."],[26,181,183,"Ne pas diminuer les biens des gens.","إيفاء الكيل وعدم بخس الناس أشياءهم."],[55,7,9,"Le rappel de la balance et de l’interdiction de la fausser.","الميزان والنهي عن الطغيان فيه."]]],["La persécution des croyants","فتنة المؤمنين","Ces passages rappellent les épreuves subies à cause de la foi, dans des contextes distincts.","تذكر المقاطع ما يتعرض له المؤمنون بسبب إيمانهم في سياقات مختلفة.",[[85,4,11,"Le récit des gens du fossé et ceux qui ont persécuté les croyants.","قصة أصحاب الأخدود وفتنة المؤمنين."],[29,10,10,"L’épreuve infligée par les hommes et la réaction de certains.","فتنة الناس وموقف بعضهم منها."],[16,110,110,"Ceux qui émigrent après avoir subi des épreuves, puis persévèrent.","الهجرة بعد الفتنة والجهاد والصبر."]]],["Préférer l’Au-delà au monde présent","إيثار الآخرة على الدنيا","Les passages opposent la préférence immédiate à la valeur durable de l’Au-delà.","تقابل المقاطع بين العاجلة ودوام الآخرة.",[[87,14,17,"La purification et le rappel face à la préférence pour la vie présente.","التزكي والذكر وإيثار الحياة الدنيا."],[75,20,21,"L’amour de l’immédiat et la négligence de l’Au-delà.","حب العاجلة وترك الآخرة."],[79,37,41,"L’attitude envers les passions et les deux destinations.","الطغيان وإيثار الدنيا في مقابل النهي عن الهوى."]]],["Les paroles inépuisables","كلمات الله لا تنفد","Deux images hypothétiques rappellent que les paroles d’Allah ne s’épuisent pas.","صورتان افتراضيتان تبينان أن كلمات الله لا تنفد.",[[18,109,109,"La mer comme encre.","البحر مدادًا."],[31,27,27,"Les arbres comme plumes et les mers comme encre.","الأشجار أقلامًا والبحار مدادًا."]]],["Les heures de la nuit","آناء الليل","L’expression آناء الليل revient dans ces passages, avec des actions différentes : réciter, prier ou glorifier Allah.","ترد عبارة آناء الليل في هذه المقاطع مع أعمال مختلفة: التلاوة والعبادة والتسبيح.",[[3,113,113,"Récitation et prosternation aux heures de la nuit.","تلاوة الآيات والسجود آناء الليل."],[39,9,9,"Dévotion nocturne, prosterné et debout.","القنوت آناء الليل سجودًا وقيامًا."],[20,130,130,"Glorification aux heures de la nuit.","التسبيح آناء الليل."]],"lexical"],["Debout et prosternés","القيام والسجود","Les formes des racines ق و م et س ج د se répondent dans ces descriptions de l’adoration de nuit ; Ibn Kathir rapproche explicitement 3:113 et 39:9.","تتردد صيغ جذري قوم وسجد في وصف عبادة الليل، وقد ربط ابن كثير بين 3:113 و39:9.",[[3,113,113,"Une communauté droite (قائمة) qui récite et se prosterne.","أمة قائمة تتلو وتسجد."],[39,9,9,"Dévotion, سجود et قيام, entre crainte et espérance.","قنوت وسجود وقيام بين الخوف والرجاء."],[25,64,64,"Les serviteurs du Tout Miséricordieux passent la nuit prosternés et debout.","يبيت عباد الرحمن لربهم سجدًا وقيامًا."]],"structure","https://quran.ksu.edu.sa/tafseer/katheer/sura39-aya9.html"],["L’adoration nocturne","عبادة الليل","Chaque passage éclaire un aspect de l’adoration nocturne, sans identifier les différents groupes entre eux.","يبين كل مقطع جانبًا من عبادة الليل دون تسوية الجماعات المذكورة.",[[3,113,113,"La récitation et la prosternation durant la nuit.","التلاوة والسجود في الليل."],[39,9,9,"La crainte de l’au-delà et l’espérance de la miséricorde.","الحذر من الآخرة ورجاء الرحمة."],[25,64,64,"La prosternation et la station debout.","السجود والقيام."],[32,16,16,"L’invocation avec crainte et espoir.","الدعاء خوفًا وطمعًا."],[51,17,18,"Le peu de sommeil et la demande de pardon avant l’aube.","قلة الهجوع والاستغفار بالأسحار."]],"theme"],["Parcourir la Terre et observer","السير في الأرض والنظر","Le Coran associe le fait de parcourir la Terre à l’observation et au discernement. Onze versets orientent le regard vers le devenir des générations précédentes ; 29:20 emploie la même invitation pour réfléchir au commencement de la création et à la résurrection. Une structure commune, des objets d’observation distincts.","يربط القرآن السير في الأرض بالنظر والاعتبار. توجّه إحدى عشرة آية النظر إلى عاقبة الأمم السابقة، وتستعمل الآية 29:20 الدعوة نفسها للتفكر في بدء الخلق والنشأة الآخرة. الصيغة مشتركة وموضوع النظر مختلف.",[[3,137,137,"Les précédents historiques : examiner le sort des négateurs et en tirer une leçon dans le contexte des épreuves d’Uḥud.","سنن الأمم السابقة والاعتبار بعاقبة المكذبين في سياق الابتلاء يوم أحد.","فَسِيرُوا۟ فِى ٱلْأَرْضِ فَٱنظُرُوا۟"],[6,11,11,"Observer la fin de ceux qui ont rejeté le message ; la formule utilise ثُمَّ (puis).","النظر في عاقبة المكذبين باستعمال ثُمَّ.","سِيرُوا۟ فِى ٱلْأَرْضِ ثُمَّ ٱنظُرُوا۟"],[16,36,36,"Même formule qu’en 3:137, après le rappel de l’envoi de messagers dans chaque communauté.","الصيغة نفسها بعد ذكر بعث رسول في كل أمة.","فَسِيرُوا۟ فِى ٱلْأَرْضِ فَٱنظُرُوا۟"],[27,69,69,"L’objet du regard est ici l’issue des criminels (المجرمين).","النظر هنا إلى عاقبة المجرمين.","سِيرُوا۟ فِى ٱلْأَرْضِ فَٱنظُرُوا۟"],[29,20,20,"Même démarche, mais une autre question : comment la création a commencé, en lien avec la résurrection.","الدعوة نفسها لكن النظر في كيفية بدء الخلق وصلته بالنشأة الآخرة.","سِيرُوا۟ فِى ٱلْأَرْضِ فَٱنظُرُوا۟"],[30,42,42,"Observer le devenir des générations anciennes ; le texte mentionne leur associationnisme.","الاعتبار بعاقبة من قبل وذكر أن أكثرهم كانوا مشركين.","سِيرُوا۟ فِى ٱلْأَرْضِ فَٱنظُرُوا۟"],[12,109,109,"Observer les générations passées, raisonner et considérer la demeure de l’au-delà.","النظر في عاقبة السابقين والتعقل وتفضيل دار الآخرة للمتقين.","أَفَلَمْ يَسِيرُوا۟ فِى ٱلْأَرْضِ فَيَنظُرُوا۟"],[30,9,9,"La puissance et la mise en valeur de la terre n’ont pas empêché les peuples anciens de se faire du tort.","كانت الأمم السابقة أشد قوة وأكثر عمارة للأرض، وظلموا أنفسهم.","أَوَلَمْ يَسِيرُوا۟ فِى ٱلْأَرْضِ فَيَنظُرُوا۟"],[35,44,44,"La puissance des générations précédentes ne peut mettre Allah en échec.","قوة الأمم السابقة لا تعجز الله.","أَوَلَمْ يَسِيرُوا۟ فِى ٱلْأَرْضِ فَيَنظُرُوا۟"],[40,21,21,"La force et les traces laissées sur terre sont opposées à l’absence de protection contre le châtiment.","قوة السابقين وآثارهم في الأرض لم تجعل لهم من الله واقيًا.","۞ أَوَلَمْ يَسِيرُوا۟ فِى ٱلْأَرْضِ فَيَنظُرُوا۟"],[40,82,82,"Le nombre, la force, les vestiges et les acquis ne les ont pas préservés.","لم يغنِ عن السابقين كثرتهم وقوتهم وآثارهم وما كسبوا.","أَفَلَمْ يَسِيرُوا۟ فِى ٱلْأَرْضِ فَيَنظُرُوا۟"],[47,10,10,"Le sort des peuples précédents est présenté comme un avertissement pour les négateurs.","عاقبة الأمم السابقة إنذار للكافرين.","۞ أَفَلَمْ يَسِيرُوا۟ فِى ٱلْأَرْضِ فَيَنظُرُوا۟"]],"expression",null,{"id":"travel-observe","kind":"variant"}],["Les bienfaits du Tout Miséricordieux","فبأي آلاء ربكما تكذبان","Le même refrain ponctue les bienfaits, les avertissements et les descriptions des jardins. L'objet rappelé change au fil de la sourate.","يتكرر الاستفهام نفسه عقب النعم والإنذارات ووصف الجنان، ويتغير ما يسبقه في السورة.",[[55,13,13,"La terre, les fruits et les plantes.","الأرض والثمر والنبات.","فَبِأَىِّ ءَالَآءِ رَبِّكُمَا تُكَذِّبَانِ"],[55,16,16,"La création de l'homme et des djinns.","خلق الإنسان والجان.","فَبِأَىِّ ءَالَآءِ رَبِّكُمَا تُكَذِّبَانِ"],[55,18,18,"Les deux levants et les deux couchants.","المشرقان والمغربان.","فَبِأَىِّ ءَالَآءِ رَبِّكُمَا تُكَذِّبَانِ"],[55,21,21,"Les deux mers et leur séparation.","البحران والبرزخ.","فَبِأَىِّ ءَالَآءِ رَبِّكُمَا تُكَذِّبَانِ"],[55,23,23,"La perle et le corail.","اللؤلؤ والمرجان.","فَبِأَىِّ ءَالَآءِ رَبِّكُمَا تُكَذِّبَانِ"],[55,25,25,"Les navires sur la mer.","الجوار في البحر.","فَبِأَىِّ ءَالَآءِ رَبِّكُمَا تُكَذِّبَانِ"],[55,28,28,"La fin des êtres et la permanence du Seigneur.","فناء الخلق وبقاء وجه الرب.","فَبِأَىِّ ءَالَآءِ رَبِّكُمَا تُكَذِّبَانِ"],[55,30,30,"La dépendance des créatures envers Lui.","افتقار الخلق إليه.","فَبِأَىِّ ءَالَآءِ رَبِّكُمَا تُكَذِّبَانِ"],[55,32,32,"L'annonce adressée aux hommes et aux djinns.","الوعيد للثقلين.","فَبِأَىِّ ءَالَآءِ رَبِّكُمَا تُكَذِّبَانِ"],[55,34,34,"L'impossibilité de franchir les limites sans pouvoir.","عدم النفاذ من الأقطار إلا بسلطان.","فَبِأَىِّ ءَالَآءِ رَبِّكُمَا تُكَذِّبَانِ"],[55,36,36,"L'avertissement du feu et de la fumée.","الإنذار بالشواظ والنحاس.","فَبِأَىِّ ءَالَآءِ رَبِّكُمَا تُكَذِّبَانِ"],[55,38,38,"Le ciel qui se fend.","انشقاق السماء.","فَبِأَىِّ ءَالَآءِ رَبِّكُمَا تُكَذِّبَانِ"],[55,40,40,"La scène du jugement sans interrogation sur les fautes à ce moment.","مشهد عدم السؤال عن الذنب حينئذ.","فَبِأَىِّ ءَالَآءِ رَبِّكُمَا تُكَذِّبَانِ"],[55,42,42,"La reconnaissance des criminels à leurs signes.","معرفة المجرمين بسيماهم.","فَبِأَىِّ ءَالَآءِ رَبِّكُمَا تُكَذِّبَانِ"],[55,45,45,"L'enfer et l'eau brûlante.","جهنم والحميم.","فَبِأَىِّ ءَالَآءِ رَبِّكُمَا تُكَذِّبَانِ"],[55,47,47,"Deux jardins pour qui craint son Seigneur.","جنتان لمن خاف مقام ربه.","فَبِأَىِّ ءَالَآءِ رَبِّكُمَا تُكَذِّبَانِ"],[55,49,49,"Les branches des deux jardins.","ذواتا أفنان.","فَبِأَىِّ ءَالَآءِ رَبِّكُمَا تُكَذِّبَانِ"],[55,51,51,"Les deux sources courantes.","العينان الجاريتان.","فَبِأَىِّ ءَالَآءِ رَبِّكُمَا تُكَذِّبَانِ"],[55,53,53,"Les deux sortes de chaque fruit.","زوجان من كل فاكهة.","فَبِأَىِّ ءَالَآءِ رَبِّكُمَا تُكَذِّبَانِ"],[55,55,55,"Les couches et les fruits à portée.","الفرش ودنو جنى الجنتين.","فَبِأَىِّ ءَالَآءِ رَبِّكُمَا تُكَذِّبَانِ"],[55,57,57,"Les compagnes des jardins.","قاصرات الطرف.","فَبِأَىِّ ءَالَآءِ رَبِّكُمَا تُكَذِّبَانِ"],[55,59,59,"L'image du rubis et du corail.","التشبيه بالياقوت والمرجان.","فَبِأَىِّ ءَالَآءِ رَبِّكُمَا تُكَذِّبَانِ"],[55,61,61,"La récompense du bien par le bien.","جزاء الإحسان بالإحسان.","فَبِأَىِّ ءَالَآءِ رَبِّكُمَا تُكَذِّبَانِ"],[55,63,63,"Deux autres jardins.","جنتان من دونهما.","فَبِأَىِّ ءَالَآءِ رَبِّكُمَا تُكَذِّبَانِ"],[55,65,65,"Leur verdure intense.","شدة خضرتهما.","فَبِأَىِّ ءَالَآءِ رَبِّكُمَا تُكَذِّبَانِ"],[55,67,67,"Les deux sources jaillissantes.","العينان النضاختان.","فَبِأَىِّ ءَالَآءِ رَبِّكُمَا تُكَذِّبَانِ"],[55,69,69,"Fruits, palmiers et grenadiers.","الفاكهة والنخل والرمان.","فَبِأَىِّ ءَالَآءِ رَبِّكُمَا تُكَذِّبَانِ"],[55,71,71,"Les compagnes vertueuses et belles.","خيرات حسان.","فَبِأَىِّ ءَالَآءِ رَبِّكُمَا تُكَذِّبَانِ"],[55,73,73,"La description des tentes.","الحور المقصورات في الخيام.","فَبِأَىِّ ءَالَآءِ رَبِّكُمَا تُكَذِّبَانِ"],[55,75,75,"La pureté des compagnes décrites.","عدم الطمث قبلهم.","فَبِأَىِّ ءَالَآءِ رَبِّكُمَا تُكَذِّبَانِ"],[55,77,77,"Les coussins et les tapis.","الرفرف الخضر والعبقري الحسان.","فَبِأَىِّ ءَالَآءِ رَبِّكُمَا تُكَذِّبَانِ"]],"expression",null,{"id":"rahman","kind":"same"}],["Malheur aux négateurs","ويل يومئذ للمكذبين","Ce refrain revient dix fois dans Al-Mursalāt, et également dans Aṭ-Ṭūr et Al-Muṭaffifīn. La forme de 52:11 ajoute فَ.","يتكرر هذا الوعيد عشر مرات في المرسلات، ويرد أيضًا في الطور والمطففين، وتزيد آية الطور الفاء.",[[52,11,11,"Le jour où le ciel et les montagnes sont bouleversés.","يوم تمور السماء وتسير الجبال.","فَوَيْلٌۭ يَوْمَئِذٍۢ لِّلْمُكَذِّبِينَ"],[77,15,15,"L'annonce du Jour de la Décision.","الإخبار بيوم الفصل.","وَيْلٌۭ يَوْمَئِذٍۢ لِّلْمُكَذِّبِينَ"],[77,19,19,"Le sort des peuples antérieurs.","إهلاك الأولين.","وَيْلٌۭ يَوْمَئِذٍۢ لِّلْمُكَذِّبِينَ"],[77,24,24,"La création humaine et sa mesure.","خلق الإنسان وتقديره.","وَيْلٌۭ يَوْمَئِذٍۢ لِّلْمُكَذِّبِينَ"],[77,28,28,"La terre, les montagnes et l'eau.","الأرض والرواسي والماء.","وَيْلٌۭ يَوْمَئِذٍۢ لِّلْمُكَذِّبِينَ"],[77,34,34,"La description du châtiment.","وصف العذاب.","وَيْلٌۭ يَوْمَئِذٍۢ لِّلْمُكَذِّبِينَ"],[77,37,37,"L'absence d'autorisation de s'excuser.","عدم الإذن بالاعتذار.","وَيْلٌۭ يَوْمَئِذٍۢ لِّلْمُكَذِّبِينَ"],[77,40,40,"Le rassemblement et le défi adressé aux négateurs.","الجمع والتحدي بالكيد.","وَيْلٌۭ يَوْمَئِذٍۢ لِّلْمُكَذِّبِينَ"],[77,45,45,"En contraste avec la récompense des bienfaisants.","في مقابلة جزاء المحسنين.","وَيْلٌۭ يَوْمَئِذٍۢ لِّلْمُكَذِّبِينَ"],[77,47,47,"La jouissance éphémère accordée aux criminels.","المتاع القليل للمجرمين.","وَيْلٌۭ يَوْمَئِذٍۢ لِّلْمُكَذِّبِينَ"],[77,49,49,"Le refus de s'incliner.","الامتناع عن الركوع.","وَيْلٌۭ يَوْمَئِذٍۢ لِّلْمُكَذِّبِينَ"],[83,10,10,"Le registre des pervers et le démenti du Jour de la rétribution.","كتاب الفجار والتكذيب بيوم الدين.","وَيْلٌۭ يَوْمَئِذٍۢ لِّلْمُكَذِّبِينَ"]],"expression",null,{"id":"deniers","kind":"variant"}],["Un Coran rendu accessible au rappel","ولقد يسرنا القرآن للذكر فهل من مدكر","Quatre récits d'Al-Qamar sont ponctués de la même invitation au rappel : le texte est rendu accessible, mais l'auditeur doit en tirer la leçon.","تُختم مواضع من أربعة قصص في القمر بالدعوة نفسها إلى الذكر والاعتبار.",[[54,17,17,"Après le récit de Nūḥ.","بعد قصة نوح.","وَلَقَدْ يَسَّرْنَا ٱلْقُرْءَانَ لِلذِّكْرِ فَهَلْ مِن مُّدَّكِرٍۢ"],[54,22,22,"Après l'avertissement adressé aux ʿĀd.","بعد قصة عاد.","وَلَقَدْ يَسَّرْنَا ٱلْقُرْءَانَ لِلذِّكْرِ فَهَلْ مِن مُّدَّكِرٍۢ"],[54,32,32,"Après le récit des Thamūd et du Cri.","بعد قصة ثمود والصيحة.","وَلَقَدْ يَسَّرْنَا ٱلْقُرْءَانَ لِلذِّكْرِ فَهَلْ مِن مُّدَّكِرٍۢ"],[54,40,40,"Après le récit du peuple de Lūṭ.","بعد قصة قوم لوط.","وَلَقَدْ يَسَّرْنَا ٱلْقُرْءَانَ لِلذِّكْرِ فَهَلْ مِن مُّدَّكِرٍۢ"]],"expression",null,{"id":"reminder","kind":"same"}],["Un signe, puis la puissance et la miséricorde","إن في ذلك لآية وما كان أكثرهم مؤمنين","Dans Ash-Shuʿarāʾ, deux propositions successives reviennent huit fois : le signe malgré le refus de beaucoup, puis la puissance et la miséricorde du Seigneur.","تتكرر في الشعراء ثماني مرات عبارتان متتاليتان: ذكر الآية مع عدم إيمان الأكثرين ثم وصف الرب بالعزة والرحمة.",[[26,8,9,"Les plantes que la terre fait pousser.","إنبات الأرض من كل زوج كريم.","إِنَّ فِى ذَٰلِكَ لَـَٔايَةًۭ ۖ وَمَا كَانَ أَكْثَرُهُم مُّؤْمِنِينَ\nوَإِنَّ رَبَّكَ لَهُوَ ٱلْعَزِيزُ ٱلرَّحِيمُ"],[26,67,68,"Mūsā, son peuple sauvé et les autres noyés.","قصة موسى ونجاة من معه وغرق الآخرين.","إِنَّ فِى ذَٰلِكَ لَـَٔايَةًۭ ۖ وَمَا كَانَ أَكْثَرُهُم مُّؤْمِنِينَ\nوَإِنَّ رَبَّكَ لَهُوَ ٱلْعَزِيزُ ٱلرَّحِيمُ"],[26,103,104,"Ibrāhīm et la scène du regret des égarés.","إبراهيم ومشهد ندم الغاوين.","إِنَّ فِى ذَٰلِكَ لَـَٔايَةًۭ ۖ وَمَا كَانَ أَكْثَرُهُم مُّؤْمِنِينَ\nوَإِنَّ رَبَّكَ لَهُوَ ٱلْعَزِيزُ ٱلرَّحِيمُ"],[26,121,122,"Nūḥ, ceux de l'arche et les autres.","نوح وأهل الفلك وهلاك الباقين.","إِنَّ فِى ذَٰلِكَ لَـَٔايَةًۭ ۖ وَمَا كَانَ أَكْثَرُهُم مُّؤْمِنِينَ\nوَإِنَّ رَبَّكَ لَهُوَ ٱلْعَزِيزُ ٱلرَّحِيمُ"],[26,139,140,"Le rejet de Hūd par les ʿĀd.","تكذيب عاد لهود.","إِنَّ فِى ذَٰلِكَ لَـَٔايَةًۭ ۖ وَمَا كَانَ أَكْثَرُهُم مُّؤْمِنِينَ\nوَإِنَّ رَبَّكَ لَهُوَ ٱلْعَزِيزُ ٱلرَّحِيمُ"],[26,158,159,"Les Thamūd après le sort de la chamelle.","ثمود وعقر الناقة.","إِنَّ فِى ذَٰلِكَ لَـَٔايَةًۭ ۖ وَمَا كَانَ أَكْثَرُهُم مُّؤْمِنِينَ\nوَإِنَّ رَبَّكَ لَهُوَ ٱلْعَزِيزُ ٱلرَّحِيمُ"],[26,174,175,"Le sort du peuple de Lūṭ.","عاقبة قوم لوط.","إِنَّ فِى ذَٰلِكَ لَـَٔايَةًۭ ۖ وَمَا كَانَ أَكْثَرُهُم مُّؤْمِنِينَ\nوَإِنَّ رَبَّكَ لَهُوَ ٱلْعَزِيزُ ٱلرَّحِيمُ"],[26,190,191,"Le rejet de Shuʿayb et le jour de l'Ombre.","تكذيب شعيب وعذاب يوم الظلة.","إِنَّ فِى ذَٰلِكَ لَـَٔايَةًۭ ۖ وَمَا كَانَ أَكْثَرُهُم مُّؤْمِنِينَ\nوَإِنَّ رَبَّكَ لَهُوَ ٱلْعَزِيزُ ٱلرَّحِيمُ"]],"expression",null,{"id":"sign-mercy","kind":"same"}],["Craignez Allah et obéissez-moi","فاتقوا الله وأطيعون","La même formule revient dans les paroles de plusieurs envoyés, notamment en Ash-Shuʿarāʾ. Elle associe la piété à l'obéissance à l'envoyé, avec des circonstances distinctes.","تتكرر الصيغة على ألسنة عدة رسل، وخاصة في الشعراء، فتجمع التقوى وطاعة الرسول مع اختلاف السياقات.",[[3,50,50,"ʿĪsā : confirmation de la Torah et signe de son Seigneur.","عيسى: تصديق التوراة والآية من ربه.","فَٱتَّقُوا۟ ٱللَّهَ وَأَطِيعُونِ"],[26,108,108,"Nūḥ : après l'affirmation de sa mission et de sa fiabilité.","نوح بعد وصف نفسه بالرسول الأمين.","فَٱتَّقُوا۟ ٱللَّهَ وَأَطِيعُونِ"],[26,110,110,"Nūḥ : repetition après le refus d'un salaire.","نوح بعد نفي طلب الأجر.","فَٱتَّقُوا۟ ٱللَّهَ وَأَطِيعُونِ"],[26,126,126,"Hūd : le messager digne de confiance.","هود الرسول الأمين.","فَٱتَّقُوا۟ ٱللَّهَ وَأَطِيعُونِ"],[26,131,131,"Hūd : après la dénonciation des excès de son peuple.","هود بعد ذكر البطش والتجاوز.","فَٱتَّقُوا۟ ٱللَّهَ وَأَطِيعُونِ"],[26,144,144,"Ṣāliḥ : après la présentation de sa mission.","صالح بعد بيان رسالته.","فَٱتَّقُوا۟ ٱللَّهَ وَأَطِيعُونِ"],[26,150,150,"Ṣāliḥ : au milieu du rappel des demeures et des bienfaits.","صالح بعد ذكر البيوت والنعم.","فَٱتَّقُوا۟ ٱللَّهَ وَأَطِيعُونِ"],[26,163,163,"Lūṭ : appel après la présentation comme envoyé digne de confiance.","لوط بعد وصف نفسه بالرسول الأمين.","فَٱتَّقُوا۟ ٱللَّهَ وَأَطِيعُونِ"],[26,179,179,"Shuʿayb : appel aux gens d'Al-Ayka.","شعيب لأصحاب الأيكة.","فَٱتَّقُوا۟ ٱللَّهَ وَأَطِيعُونِ"],[43,63,63,"ʿĪsā : sagesse et clarification des désaccords.","عيسى: الحكمة وبيان بعض الاختلاف.","فَٱتَّقُوا۟ ٱللَّهَ وَأَطِيعُونِ"]],"expression",null,{"id":"obey","kind":"same"}],["Adorez Allah, nul autre dieu que Lui","اعبدوا الله ما لكم من إله غيره","Plusieurs récits reprennent la même invitation au monothéisme. Le rappel est commun, mais les reproches et signes mentionnés varient selon le peuple.","تتكرر الدعوة إلى التوحيد في قصص الرسل، مع اختلاف الإنذارات والآيات والأحوال.",[[7,59,59,"Nūḥ et l'avertissement d'un jour terrible.","نوح والإنذار بعذاب يوم عظيم.","ٱعْبُدُوا۟ ٱللَّهَ مَا لَكُم مِّنْ إِلَـٰهٍ غَيْرُهُۥٓ"],[7,65,65,"Hūd appelle les ʿĀd à la piété.","هود يدعو عادًا إلى التقوى.","ٱعْبُدُوا۟ ٱللَّهَ مَا لَكُم مِّنْ إِلَـٰهٍ غَيْرُهُۥٓ ۚ"],[7,73,73,"Ṣāliḥ, les Thamūd et la chamelle.","صالح وثمود والناقة.","ٱعْبُدُوا۟ ٱللَّهَ مَا لَكُم مِّنْ إِلَـٰهٍ غَيْرُهُۥ ۖ"],[7,85,85,"Shuʿayb et la justice dans les échanges.","شعيب والوفاء بالكيل والميزان.","ٱعْبُدُوا۟ ٱللَّهَ مَا لَكُم مِّنْ إِلَـٰهٍ غَيْرُهُۥ ۖ"],[11,50,50,"Hūd dénonce les inventions de son peuple.","هود يواجه افتراء قومه.","ٱعْبُدُوا۟ ٱللَّهَ مَا لَكُم مِّنْ إِلَـٰهٍ غَيْرُهُۥٓ ۖ"],[11,61,61,"Ṣāliḥ rappelle la création et invite au repentir.","صالح يذكر النشأة من الأرض ويدعو للتوبة.","ٱعْبُدُوا۟ ٱللَّهَ مَا لَكُم مِّنْ إِلَـٰهٍ غَيْرُهُۥ ۖ"],[11,84,84,"Shuʿayb avertit contre la diminution du poids et de la mesure.","شعيب ينذر من نقص المكيال والميزان.","ٱعْبُدُوا۟ ٱللَّهَ مَا لَكُم مِّنْ إِلَـٰهٍ غَيْرُهُۥ ۖ"],[23,23,23,"Nūḥ interroge son peuple sur la piété.","نوح يسأل قومه عن التقوى.","ٱعْبُدُوا۟ ٱللَّهَ مَا لَكُم مِّنْ إِلَـٰهٍ غَيْرُهُۥٓ ۖ"],[23,32,32,"Un messager issu de la génération suivante ; le verset ne donne pas son nom.","رسول من القرن التالي، لا يذكر النص هنا اسمه.","ٱعْبُدُوا۟ ٱللَّهَ مَا لَكُم مِّنْ إِلَـٰهٍ غَيْرُهُۥٓ ۖ"]],"expression",null,{"id":"worship","kind":"same"}],["Ma rétribution ne vient que d’Allah","إن أجري إلا على","Les envoyés ne sollicitent pas de récompense matérielle pour leur message. La formule varie par ce qui suit عَلَى : Allah, Celui qui a créé, ou le Seigneur des mondes.","لا يطلب الرسل جزاءً ماديًا على التبليغ. ويختلف ما بعد عَلَى: الله، أو الذي فطر، أو رب العالمين.",[[10,72,72,"Nūḥ : même si son peuple se détourne.","نوح وإن تولى قومه.","إِنْ أَجْرِىَ إِلَّا عَلَى ٱللَّهِ ۖ"],[11,29,29,"Nūḥ refuse de demander des biens et de repousser les croyants.","نوح لا يسأل مالًا ولا يطرد المؤمنين.","إِنْ أَجْرِىَ إِلَّا عَلَى ٱللَّهِ ۚ"],[11,51,51,"Hūd : le salaire revient à Celui qui l'a créé.","هود: أجره على الذي فطره.","إِنْ أَجْرِىَ إِلَّا عَلَى ٱلَّذِى فَطَرَنِىٓ ۚ"],[26,109,109,"Nūḥ : le Seigneur des mondes.","نوح: الأجر على رب العالمين.","إِنْ أَجْرِىَ إِلَّا عَلَىٰ رَبِّ ٱلْعَـٰلَمِينَ"],[26,127,127,"Hūd : même engagement.","هود يكرر المعنى.","إِنْ أَجْرِىَ إِلَّا عَلَىٰ رَبِّ ٱلْعَـٰلَمِينَ"],[26,145,145,"Ṣāliḥ : même refus d'une rétribution demandée au peuple.","صالح لا يسأل قومه أجرًا.","إِنْ أَجْرِىَ إِلَّا عَلَىٰ رَبِّ ٱلْعَـٰلَمِينَ"],[26,164,164,"Lūṭ : la rétribution du Seigneur des mondes.","لوط: الأجر على رب العالمين.","إِنْ أَجْرِىَ إِلَّا عَلَىٰ رَبِّ ٱلْعَـٰلَمِينَ"],[26,180,180,"Shuʿayb : refus de demander une rétribution.","شعيب لا يطلب أجرًا.","إِنْ أَجْرِىَ إِلَّا عَلَىٰ رَبِّ ٱلْعَـٰلَمِينَ"],[34,47,47,"Réponse au public : tout salaire demandé serait pour eux-mêmes.","الجواب: ما سئل من أجر فهو لهم.","إِنْ أَجْرِىَ إِلَّا عَلَى ٱللَّهِ ۖ"]],"expression",null,{"id":"reward","kind":"variant"}],["Ni crainte ni tristesse","لا خوف عليهم ولا هم يحزنون","La double négation revient avec différentes liaisons : فَلَا, وَلَا, أَلَّا ou لَا. Chaque verset précise les destinataires et les conditions qui lui sont propres.","يتكرر نفي الخوف والحزن مع اختلاف الصلة: فلا، ولا، ألا، لا. ولكل موضع سياقه الخاص.",[[2,38,38,"Ceux qui suivent la guidée reçue.","من تبع الهدى.","فَلَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ"],[2,62,62,"Foi en Allah, au Jour dernier et action juste, selon le texte du verset.","الإيمان بالله واليوم الآخر والعمل الصالح.","وَلَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ"],[2,112,112,"Soumission à Allah et bienfaisance.","إسلام الوجه لله مع الإحسان.","وَلَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ"],[2,262,262,"Don sans rappel du bienfait ni tort.","الإنفاق بلا منّ ولا أذى.","وَلَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ"],[2,274,274,"Dépenses de nuit et de jour, cachées ou publiques.","الإنفاق ليلًا ونهارًا سرًا وعلانية.","وَلَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ"],[2,277,277,"Foi, bonnes œuvres, prière et zakāt.","الإيمان والعمل الصالح والصلاة والزكاة.","وَلَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ"],[3,170,170,"La joie des martyrs au sujet de ceux qui ne les ont pas rejoints.","استبشار الشهداء بمن لم يلحق بهم.","أَلَّا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ"],[5,69,69,"Foi en Allah, au Jour dernier et action juste dans cette formulation.","الإيمان بالله واليوم الآخر والعمل الصالح في هذا الموضع.","فَلَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ"],[6,48,48,"Foi et réforme en réponse aux envoyés.","الإيمان والإصلاح استجابة للرسل.","فَلَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ"],[7,35,35,"Piété et réforme à la venue des messagers.","التقوى والإصلاح عند مجيء الرسل.","فَلَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ"],[10,62,62,"Les alliés d'Allah ; leur description suit en 10:63.","أولياء الله ووصفهم في الآية التالية.","لَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ"],[46,13,13,"Dire que son Seigneur est Allah puis demeurer droit.","قول ربنا الله ثم الاستقامة.","فَلَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ"]],"expression",null,{"id":"fear","kind":"variant"}],["La promesse d’Allah est vraie","إن وعد الله حق","La même affirmation soutient la patience et l'avertissement ; elle apparaît aussi dans des dialogues rapportés. Observer qui parle dans chaque contexte.","تتكرر حقيقة الوعد في سياقات الصبر والإنذار، وفي حوار منقول أيضًا، مع مراعاة المتكلم في كل سياق.",[[10,55,55,"La souveraineté d'Allah, malgré l'ignorance de beaucoup.","ملك الله مع عدم علم أكثر الناس.","إِنَّ وَعْدَ ٱللَّهِ حَقٌّۭ"],[30,60,60,"Patience face aux personnes sans certitude.","الصبر أمام الذين لا يوقنون.","إِنَّ وَعْدَ ٱللَّهِ حَقٌّۭ ۖ"],[31,33,33,"Le Jour où nul parent ne suffit à son enfant, et l'avertissement contre l'illusion.","يوم لا يجزي والد عن ولده والتحذير من الاغترار.","إِنَّ وَعْدَ ٱللَّهِ حَقٌّۭ ۖ"],[35,5,5,"Avertissement contre les illusions de la vie présente.","التحذير من غرور الحياة الدنيا.","إِنَّ وَعْدَ ٱللَّهِ حَقٌّۭ ۖ"],[40,55,55,"Patience, demande de pardon et glorification.","الصبر والاستغفار والتسبيح.","إِنَّ وَعْدَ ٱللَّهِ حَقٌّۭ"],[40,77,77,"La patience, que l'avertissement se réalise durant la vie du messager ou non.","الصبر سواء أراه الله بعض الوعيد أو توفاه قبل ذلك.","إِنَّ وَعْدَ ٱللَّهِ حَقٌّۭ ۚ"],[45,32,32,"Le dialogue rapporté oppose la certitude de l'Heure aux conjectures.","حوار منقول يقابل يقين الساعة بالظن.","إِنَّ وَعْدَ ٱللَّهِ حَقٌّۭ"],[46,17,17,"Les parents répondent à leur enfant qui conteste la résurrection.","جواب الوالدين لولدهما المنكر للبعث.","إِنَّ وَعْدَ ٱللَّهِ حَقٌّۭ"]],"expression",null,{"id":"promise","kind":"same"}],["Que les croyants s’en remettent à Allah","وعلى الله فليتوكل المؤمنون","La même invitation au tawakkul revient après des épreuves, des bienfaits, la mission des messagers ou l'affirmation de l'unicité.","يتكرر الأمر بالتوكل عقب ذكر الابتلاء والنعم والرسالة والتوحيد.",[[3,122,122,"Deux groupes pensent fléchir, Allah est leur allié.","همّ طائفتين بالفشل والله وليهما.","وَعَلَى ٱللَّهِ فَلْيَتَوَكَّلِ ٱلْمُؤْمِنُونَ"],[3,160,160,"Le secours ou l'abandon ne dépendent pas d'une puissance indépendante.","النصر والخذلان بيد الله.","وَعَلَى ٱللَّهِ فَلْيَتَوَكَّلِ ٱلْمُؤْمِنُونَ"],[5,11,11,"Le rappel d'une protection reçue face à des adversaires.","تذكر نعمة كف أيدي قوم عن المؤمنين.","وَعَلَى ٱللَّهِ فَلْيَتَوَكَّلِ ٱلْمُؤْمِنُونَ"],[9,51,51,"Ce qui atteint les croyants relève du décret d'Allah.","لا يصيب المؤمنين إلا ما كتب الله لهم.","وَعَلَى ٱللَّهِ فَلْيَتَوَكَّلِ ٱلْمُؤْمِنُونَ"],[14,11,11,"Les messagers et les preuves accordées uniquement par permission divine.","الرسل والسلطان بإذن الله.","وَعَلَى ٱللَّهِ فَلْيَتَوَكَّلِ ٱلْمُؤْمِنُونَ"],[58,10,10,"Les conciliabules ne nuisent qu'avec la permission d'Allah.","النجوى لا تضر إلا بإذن الله.","وَعَلَى ٱللَّهِ فَلْيَتَوَكَّلِ ٱلْمُؤْمِنُونَ"],[64,13,13,"L'unicité d'Allah suivie du tawakkul.","التوحيد ثم التوكل.","وَعَلَى ٱللَّهِ فَلْيَتَوَكَّلِ ٱلْمُؤْمِنُونَ"]],"expression",null,{"id":"trust","kind":"same"}],["Des ténèbres vers la lumière","من الظلمات إلى النور","Les mêmes mots expriment une direction de passage ; le contexte précise les acteurs, les destinataires et le moyen de la guidée.","تتكرر عبارة الانتقال من الظلمات إلى النور، ويبيّن السياق من يخرج ومن يُخرَج ووسيلة الهداية.",[[2,257,257,"Allah protège les croyants ; le verset oppose le mouvement inverse des négateurs.","ولاية الله للمؤمنين ومقابلة الاتجاه العكسي.","مِّنَ ٱلظُّلُمَـٰتِ إِلَى ٱلنُّورِ ۖ"],[5,16,16,"La guidée vers les chemins de la paix.","الهداية إلى سبل السلام.","مِّنَ ٱلظُّلُمَـٰتِ إِلَى ٱلنُّورِ"],[14,1,1,"La mission liée au Livre descendu, par la permission du Seigneur.","الكتاب المنزل لإخراج الناس بإذن ربهم.","مِنَ ٱلظُّلُمَـٰتِ إِلَى ٱلنُّورِ"],[14,5,5,"Mission de Mūsā et rappel des jours d'Allah.","رسالة موسى والتذكير بأيام الله.","مِنَ ٱلظُّلُمَـٰتِ إِلَى ٱلنُّورِ"],[33,43,43,"La miséricorde envers les croyants.","الرحمة بالمؤمنين.","مِّنَ ٱلظُّلُمَـٰتِ إِلَى ٱلنُّورِ ۚ"],[57,9,9,"Descente des signes clairs sur le Serviteur.","تنزيل الآيات البينات على عبده.","مِّنَ ٱلظُّلُمَـٰتِ إِلَى ٱلنُّورِ ۚ"],[65,11,11,"La récitation des signes aux croyants qui font le bien.","تلاوة الآيات للمؤمنين العاملين للصالحات.","مِنَ ٱلظُّلُمَـٰتِ إِلَى ٱلنُّورِ ۚ"]],"expression",null,{"id":"light","kind":"same"}],["Ils se font du tort à eux-mêmes","أنفسهم يظلمون","L'expression revient dans des contextes différents : récits, parabole et principe général. Le contraste affirme que le tort vient des humains, et varie dans la construction de la phrase.","تتكرر العبارة في القصص والمثل والقاعدة العامة، ويؤكد السياق أن الظلم من الناس مع اختلاف التركيب.",[[2,57,57,"Après les bienfaits de la manne et des cailles.","بعد ذكر المن والسلوى.","وَلَـٰكِن كَانُوٓا۟ أَنفُسَهُمْ يَظْلِمُونَ"],[3,117,117,"Dans la parabole du vent qui détruit un champ.","في مثل الريح التي تهلك الحرث.","وَلَـٰكِنْ أَنفُسَهُمْ يَظْلِمُونَ"],[7,160,160,"Après les sources, le nuage et les provisions.","بعد ذكر العيون والغمام والرزق.","وَلَـٰكِن كَانُوٓا۟ أَنفُسَهُمْ يَظْلِمُونَ"],[9,70,70,"Les peuples antérieurs et les signes de leurs messagers.","الأمم السابقة وبينات رسلهم.","وَلَـٰكِن كَانُوٓا۟ أَنفُسَهُمْ يَظْلِمُونَ"],[10,44,44,"Énoncé général sur les humains et l'injustice.","قاعدة عامة في ظلم الناس لأنفسهم.","وَلَـٰكِنَّ ٱلنَّاسَ أَنفُسَهُمْ يَظْلِمُونَ"],[16,33,33,"Les précédents de ceux qui attendent un avertissement.","سنة من سبق من المنتظرين للأمر.","وَلَـٰكِن كَانُوٓا۟ أَنفُسَهُمْ يَظْلِمُونَ"],[16,118,118,"Les prescriptions mentionnées à propos des Juifs.","ما ذُكر من التحريم على اليهود.","وَلَـٰكِن كَانُوٓا۟ أَنفُسَهُمْ يَظْلِمُونَ"],[29,40,40,"Les sorts distincts des peuples évoqués.","أخذ الأمم المختلفة بذنوبها.","وَلَـٰكِن كَانُوٓا۟ أَنفُسَهُمْ يَظْلِمُونَ"],[30,9,9,"Puissance, urbanisation et signes des messagers.","قوة الأمم وعمارتها للأرض وبينات الرسل.","وَلَـٰكِن كَانُوٓا۟ أَنفُسَهُمْ يَظْلِمُونَ"]],"expression",null,{"id":"injustice","kind":"variant"}],["Quand donc cette promesse ?","ويقولون متى هذا الوعد إن كنتم صادقين","La même question est rapportée dans six sourates. Les versets suivants répondent par des angles différents : le terme, la soudaineté ou la connaissance divine.","يتكرر السؤال نفسه في ست سور، وتتنوع أجوبته في الآيات التالية بين الأجل والمباغتة وعلم الله.",[[10,48,48,"La réponse en 10:49 rappelle que chaque communauté a son terme.","الجواب في 10:49: لكل أمة أجل.","وَيَقُولُونَ مَتَىٰ هَـٰذَا ٱلْوَعْدُ إِن كُنتُمْ صَـٰدِقِينَ"],[21,38,38,"La suite en 21:39–40 avertit d'une arrivée soudaine.","الجواب في 21:39–40: المباغتة.","وَيَقُولُونَ مَتَىٰ هَـٰذَا ٱلْوَعْدُ إِن كُنتُمْ صَـٰدِقِينَ"],[27,71,71,"La réponse en 27:72 évoque la proximité d'une partie de ce qu'ils hâtent.","الجواب في 27:72: قرب بعض ما يستعجلون.","وَيَقُولُونَ مَتَىٰ هَـٰذَا ٱلْوَعْدُ إِن كُنتُمْ صَـٰدِقِينَ"],[34,29,29,"La réponse en 34:30 annonce un rendez-vous fixé.","الجواب في 34:30: ميعاد يوم لا يتأخر ولا يتقدم.","وَيَقُولُونَ مَتَىٰ هَـٰذَا ٱلْوَعْدُ إِن كُنتُمْ صَـٰدِقِينَ"],[36,48,48,"La suite en 36:49 évoque le Cri qui saisit les disputants.","الجواب في 36:49: صيحة تأخذهم وهم يخصمون.","وَيَقُولُونَ مَتَىٰ هَـٰذَا ٱلْوَعْدُ إِن كُنتُمْ صَـٰدِقِينَ"],[67,25,25,"La réponse en 67:26 distingue la connaissance divine et le rôle de l'avertisseur.","الجواب في 67:26: العلم عند الله والرسول نذير.","وَيَقُولُونَ مَتَىٰ هَـٰذَا ٱلْوَعْدُ إِن كُنتُمْ صَـٰدِقِينَ"]],"expression",null,{"id":"when","kind":"same"}],["Éducation divine des croyants · Paroles, relations et dignité","تربية المؤمنين · القول والعلاقات والكرامة","Les passages rectifient des paroles, des jugements ou des conduites qui portent tort à autrui. Ils distinguent un reproche attesté d’une conduite à prévenir.","تصحح هذه المواضع أقوالًا وأحكامًا وسلوكيات تضر بالآخرين، مع التفريق بين العتاب الثابت والتحذير من السلوك.",[[2,104,104,"Employer une formule à écarter dans l’adresse au Messager. Employer Unẓurnā et écouter.","استعمال صيغة نُهي عنها في خطاب الرسول. قول انظرنا والإنصات.",null,{"mode":"prevention","titre":["Choisir ses paroles","اختيار الألفاظ"],"erreur":["Employer une formule à écarter dans l’adresse au Messager.","استعمال صيغة نُهي عنها في خطاب الرسول."],"attitude":["Employer Unẓurnā et écouter.","قول انظرنا والإنصات."]}],[4,19,19,"Contraindre les femmes ou leur nuire pour récupérer leurs biens. Vivre avec elles convenablement et ne pas réduire leur valeur à un sentiment d’aversion.","إكراه النساء أو عضلهن للذهاب ببعض ما أُعطين. معاشرتهن بالمعروف وعدم اختزال الخير في مشاعر الكراهية.",null,{"mode":"prevention","titre":["La bienveillance conjugale","المعاشرة بالمعروف"],"erreur":["Contraindre les femmes ou leur nuire pour récupérer leurs biens.","إكراه النساء أو عضلهن للذهاب ببعض ما أُعطين."],"attitude":["Vivre avec elles convenablement et ne pas réduire leur valeur à un sentiment d’aversion.","معاشرتهن بالمعروف وعدم اختزال الخير في مشاعر الكراهية."]}],[4,94,94,"Rejeter à la hâte la foi de quelqu’un qui adresse le salut, par convoitise. Vérifier et ne pas laisser l’intérêt matériel dicter le jugement.","التسرع في نفي إيمان من ألقى السلام طمعًا في عرض الدنيا. التبين وعدم جعل عرض الدنيا معيار الحكم.",null,{"mode":"prevention","titre":["Vérifier avant de juger","التبين قبل الحكم"],"erreur":["Rejeter à la hâte la foi de quelqu’un qui adresse le salut, par convoitise.","التسرع في نفي إيمان من ألقى السلام طمعًا في عرض الدنيا."],"attitude":["Vérifier et ne pas laisser l’intérêt matériel dicter le jugement.","التبين وعدم جعل عرض الدنيا معيار الحكم."]}],[4,129,129,"Favoriser entièrement une épouse au détriment d’une autre. Rechercher la réconciliation et éviter le tort.","الميل كل الميل حتى تُترك الأخرى كالمعلقة. الإصلاح والتقوى وترك الإضرار.",null,{"mode":"prevention","titre":["Refuser l’abandon injuste","عدم الميل الجائر"],"erreur":["Favoriser entièrement une épouse au détriment d’une autre.","الميل كل الميل حتى تُترك الأخرى كالمعلقة."],"attitude":["Rechercher la réconciliation et éviter le tort.","الإصلاح والتقوى وترك الإضرار."]}],[6,52,52,"Repousser ceux qui invoquent leur Seigneur matin et soir. Respecter ceux qui cherchent la Face d’Allah ; ne pas les repousser.","طرد الذين يدعون ربهم بالغداة والعشي. احترام من يريدون وجه الله وعدم طردهم.",null,{"mode":"prevention","titre":["Ne pas repousser les adorateurs","عدم طرد الداعين"],"erreur":["Repousser ceux qui invoquent leur Seigneur matin et soir.","طرد الذين يدعون ربهم بالغداة والعشي."],"attitude":["Respecter ceux qui cherchent la Face d’Allah ; ne pas les repousser.","احترام من يريدون وجه الله وعدم طردهم."]}],[6,108,108,"Insulter ce que d’autres invoquent, suscitant en retour l’insulte envers Allah. S’abstenir des insultes et de la provocation.","سب الذين يدعون من دون الله فيسبون الله عدوا بغير علم. ترك السب والاستفزاز.",null,{"mode":"prevention","titre":["Ne pas insulter les croyances d’autrui","عدم سب معبودات الآخرين"],"erreur":["Insulter ce que d’autres invoquent, suscitant en retour l’insulte envers Allah.","سب الذين يدعون من دون الله فيسبون الله عدوا بغير علم."],"attitude":["S’abstenir des insultes et de la provocation.","ترك السب والاستفزاز."]}],[17,23,24,"Parler rudement aux parents ou les repousser, notamment dans leur vieillesse. S’adresser à eux noblement, avec humilité et miséricorde.","نهر الوالدين والتأفف منهما في الكبر. القول الكريم وخفض جناح الذل من الرحمة.",null,{"mode":"prevention","titre":["Respecter ses parents","بر الوالدين"],"erreur":["Parler rudement aux parents ou les repousser, notamment dans leur vieillesse.","نهر الوالدين والتأفف منهما في الكبر."],"attitude":["S’adresser à eux noblement, avec humilité et miséricorde.","القول الكريم وخفض جناح الذل من الرحمة."]}],[17,37,37,"Marcher avec arrogance. Reconnaître ses limites et rester humble.","المشي في الأرض مرحًا. إدراك حدود الإنسان والتواضع.",null,{"mode":"prevention","titre":["Abandonner l’orgueil","ترك الكبر"],"erreur":["Marcher avec arrogance.","المشي في الأرض مرحًا."],"attitude":["Reconnaître ses limites et rester humble.","إدراك حدود الإنسان والتواضع."]}],[17,53,53,"Les paroles qui favorisent la discorde semée par le Diable. Dire ce qui est le meilleur.","الكلام الذي يفتح مجالًا لنزغ الشيطان. قول التي هي أحسن.",null,{"mode":"prevention","titre":["Choisir les meilleures paroles","قول التي هي أحسن"],"erreur":["Les paroles qui favorisent la discorde semée par le Diable.","الكلام الذي يفتح مجالًا لنزغ الشيطان."],"attitude":["Dire ce qui est le meilleur.","قول التي هي أحسن."]}],[18,28,28,"Se détourner des adorateurs pour rechercher l’éclat du monde. Rester avec eux et ne pas suivre celui qui néglige le rappel d’Allah.","صرف النظر عن الداعين طلبًا لزينة الحياة الدنيا. الصبر معهم وعدم اتباع من غفل قلبه عن ذكر الله.",null,{"mode":"prevention","titre":["Ne pas délaisser les croyants","الصبر مع الداعين"],"erreur":["Se détourner des adorateurs pour rechercher l’éclat du monde.","صرف النظر عن الداعين طلبًا لزينة الحياة الدنيا."],"attitude":["Rester avec eux et ne pas suivre celui qui néglige le rappel d’Allah.","الصبر معهم وعدم اتباع من غفل قلبه عن ذكر الله."]}],[24,11,17,"Un groupe a relayé une calomnie, sans savoir, en minimisant sa gravité. Penser favorablement, exiger les preuves et ne jamais recommencer.","نقل قوم الإفك بغير علم واستصغروا أمره. حسن الظن وطلب البينة وعدم العودة لمثل ذلك.",null,{"mode":"correction","titre":["Le colportage de la calomnie","نشر الإفك"],"erreur":["Un groupe a relayé une calomnie, sans savoir, en minimisant sa gravité.","نقل قوم الإفك بغير علم واستصغروا أمره."],"attitude":["Penser favorablement, exiger les preuves et ne jamais recommencer.","حسن الظن وطلب البينة وعدم العودة لمثل ذلك."]}],[24,22,22,"Jurer de ne plus aider les proches et les personnes dans le besoin mentionnées. Pardonner et continuer à faire le bien, en espérant le pardon d’Allah.","الحلف على منع العطاء عن ذوي القربى والمساكين المذكورين. العفو والصفح مع الإحسان رجاء مغفرة الله.",null,{"mode":"prevention","titre":["Pardonner sans priver de bienfait","العفو مع الإحسان"],"erreur":["Jurer de ne plus aider les proches et les personnes dans le besoin mentionnées.","الحلف على منع العطاء عن ذوي القربى والمساكين المذكورين."],"attitude":["Pardonner et continuer à faire le bien, en espérant le pardon d’Allah.","العفو والصفح مع الإحسان رجاء مغفرة الله."]}],[24,27,28,"Entrer chez autrui sans permission ou insister après un refus. Demander la permission, saluer et accepter de revenir.","دخول بيوت الآخرين دون إذن أو الإصرار بعد الرفض. الاستئذان والسلام والرجوع عند الطلب.",null,{"mode":"prevention","titre":["Respecter l’intimité d’autrui","احترام حرمة البيوت"],"erreur":["Entrer chez autrui sans permission ou insister après un refus.","دخول بيوت الآخرين دون إذن أو الإصرار بعد الرفض."],"attitude":["Demander la permission, saluer et accepter de revenir.","الاستئذان والسلام والرجوع عند الطلب."]}],[33,53,53,"Le texte décrit des visites prolongées qui causaient de la peine au Prophète. Respecter l’invitation, le moment du départ et les limites de sa demeure.","يذكر النص أن الاستئناس بالحديث كان يؤذي النبي. مراعاة الإذن ووقت الانصراف وحرمة بيته.",null,{"mode":"correction","titre":["Respecter l’intimité du Prophète","احترام خصوصية النبي"],"erreur":["Le texte décrit des visites prolongées qui causaient de la peine au Prophète.","يذكر النص أن الاستئناس بالحديث كان يؤذي النبي."],"attitude":["Respecter l’invitation, le moment du départ et les limites de sa demeure.","مراعاة الإذن ووقت الانصراف وحرمة بيته."]}],[33,69,70,"Reproduire les offenses évoquées à propos de Moussa. Craindre Allah et prononcer une parole droite.","الاقتداء بمن آذوا موسى. التقوى والقول السديد.",null,{"mode":"prevention","titre":["Éviter l’offense et parler droitement","ترك الأذى والقول السديد"],"erreur":["Reproduire les offenses évoquées à propos de Moussa.","الاقتداء بمن آذوا موسى."],"attitude":["Craindre Allah et prononcer une parole droite.","التقوى والقول السديد."]}],[41,34,34,"Traiter le bien et le mal comme équivalents dans la réponse à autrui. Repousser le mal par ce qui est meilleur.","تسوية الحسنة والسيئة في التعامل. دفع السيئة بالتي هي أحسن.",null,{"mode":"prevention","titre":["Répondre au mal par le meilleur","دفع السيئة بالحسنة"],"erreur":["Traiter le bien et le mal comme équivalents dans la réponse à autrui.","تسوية الحسنة والسيئة في التعامل."],"attitude":["Repousser le mal par ce qui est meilleur.","دفع السيئة بالتي هي أحسن."]}],[49,2,3,"Élever la voix au-dessus de celle du Prophète. Baisser sa voix par respect, conformément au passage.","رفع الصوت فوق صوت النبي. خفض الصوت عند رسول الله.",null,{"mode":"prevention","titre":["Respecter la voix du Prophète","خفض الصوت عند النبي"],"erreur":["Élever la voix au-dessus de celle du Prophète.","رفع الصوت فوق صوت النبي."],"attitude":["Baisser sa voix par respect, conformément au passage.","خفض الصوت عند رسول الله."]}],[49,4,5,"Des personnes interpellent le Prophète à haute voix derrière les appartements. Patienter jusqu’à ce qu’il sorte.","ينادي قوم النبي من وراء الحجرات. الصبر حتى يخرج إليهم.",null,{"mode":"correction","titre":["Patienter avant d’interpeller","أدب النداء"],"erreur":["Des personnes interpellent le Prophète à haute voix derrière les appartements.","ينادي قوم النبي من وراء الحجرات."],"attitude":["Patienter jusqu’à ce qu’il sorte.","الصبر حتى يخرج إليهم."]}],[49,6,6,"Agir sur un renseignement non vérifié et nuire par ignorance. Vérifier avant d’agir afin d’éviter le regret.","العمل بخبر غير متبين وإصابة قوم بجهالة. التبين قبل التصرف اتقاء الندم.",null,{"mode":"prevention","titre":["Vérifier une information","التثبت من الخبر"],"erreur":["Agir sur un renseignement non vérifié et nuire par ignorance.","العمل بخبر غير متبين وإصابة قوم بجهالة."],"attitude":["Vérifier avant d’agir afin d’éviter le regret.","التبين قبل التصرف اتقاء الندم."]}],[49,11,11,"Se moquer, se dénigrer ou s’attribuer des surnoms injurieux. Respecter les autres et se repentir de ces actes.","السخرية واللمز والتنابز بالألقاب. احترام الآخرين والتوبة من هذه الأفعال.",null,{"mode":"prevention","titre":["Respecter la dignité d’autrui","صون كرامة الآخرين"],"erreur":["Se moquer, se dénigrer ou s’attribuer des surnoms injurieux.","السخرية واللمز والتنابز بالألقاب."],"attitude":["Respecter les autres et se repentir de ces actes.","احترام الآخرين والتوبة من هذه الأفعال."]}],[49,12,12,"Entretenir les soupçons coupables, espionner ou médire. Éviter ces pratiques et craindre Allah.","الظن الآثم والتجسس والغيبة. اجتنابها واتقاء الله.",null,{"mode":"prevention","titre":["Soupçons, espionnage et médisance","الظن والتجسس والغيبة"],"erreur":["Entretenir les soupçons coupables, espionner ou médire.","الظن الآثم والتجسس والغيبة."],"attitude":["Éviter ces pratiques et craindre Allah.","اجتنابها واتقاء الله."]}],[58,9,9,"Se concerter en secret pour le péché ou la transgression. Se concerter pour le bien et la piété.","التناجي بالإثم والعدوان ومعصية الرسول. التناجي بالبر والتقوى.",null,{"mode":"prevention","titre":["Les conversations secrètes","أدب النجوى"],"erreur":["Se concerter en secret pour le péché ou la transgression.","التناجي بالإثم والعدوان ومعصية الرسول."],"attitude":["Se concerter pour le bien et la piété.","التناجي بالبر والتقوى."]}],[58,11,11,"Refuser de laisser de la place quand cela est demandé. Faire place et répondre à la demande de se lever.","عدم التفسح عند الطلب في المجالس. التفسح في المجالس والقيام عند الطلب.",null,{"mode":"prevention","titre":["Laisser de la place à autrui","التفسح في المجالس"],"erreur":["Refuser de laisser de la place quand cela est demandé.","عدم التفسح عند الطلب في المجالس."],"attitude":["Faire place et répondre à la demande de se lever.","التفسح في المجالس والقيام عند الطلب."]}],[64,14,14,"Réagir aux tensions familiales sans distinguer prudence et pardon. Prendre garde à la tentation tout en sachant pardonner et excuser.","التعامل مع الفتنة الأسرية دون مراعاة الحذر والعفو. الحذر مع العفو والصفح والمغفرة.",null,{"mode":"prevention","titre":["Prudence et pardon dans la famille","الحذر والعفو في الأسرة"],"erreur":["Réagir aux tensions familiales sans distinguer prudence et pardon.","التعامل مع الفتنة الأسرية دون مراعاة الحذر والعفو."],"attitude":["Prendre garde à la tentation tout en sachant pardonner et excuser.","الحذر مع العفو والصفح والمغفرة."]}],[66,3,4,"Le texte relate la divulgation d’une confidence et appelle deux épouses au repentir. Respecter la confiance et revenir à Allah.","يذكر النص إفشاء سر ويدعو اثنتين من الزوجات إلى التوبة. حفظ الأمانة والتوبة إلى الله.",null,{"mode":"correction","titre":["Préserver la confidence","حفظ السر"],"erreur":["Le texte relate la divulgation d’une confidence et appelle deux épouses au repentir.","يذكر النص إفشاء سر ويدعو اثنتين من الزوجات إلى التوبة."],"attitude":["Respecter la confiance et revenir à Allah.","حفظ الأمانة والتوبة إلى الله."]}],[80,1,10,"Le passage oppose l’accueil réservé à un homme aveugle venu avec empressement à l’intérêt accordé à celui qui se suffit. Ne pas négliger celui qui vient chercher le rappel avec sincérité.","يقابل النص بين الإعراض عن الأعمى الساعي للذكرى والتصدي لمن استغنى. عدم التلهي عمن جاء يسعى ويخشى.",null,{"mode":"correction","titre":["Accueillir celui qui recherche le rappel","العناية بطالب الذكرى"],"erreur":["Le passage oppose l’accueil réservé à un homme aveugle venu avec empressement à l’intérêt accordé à celui qui se suffit.","يقابل النص بين الإعراض عن الأعمى الساعي للذكرى والتصدي لمن استغنى."],"attitude":["Ne pas négliger celui qui vient chercher le rappel avec sincérité.","عدم التلهي عمن جاء يسعى ويخشى."]}],[93,9,10,"Opprimer l’orphelin ou repousser celui qui demande. Ne pas maltraiter l’orphelin ni repousser le demandeur.","قهر اليتيم ونهر السائل. عدم قهر اليتيم وعدم نهر السائل.",null,{"mode":"prevention","titre":["Respecter le vulnérable","إكرام الضعيف"],"erreur":["Opprimer l’orphelin ou repousser celui qui demande.","قهر اليتيم ونهر السائل."],"attitude":["Ne pas maltraiter l’orphelin ni repousser le demandeur.","عدم قهر اليتيم وعدم نهر السائل."]}]],"rectification",null,{"id":"rectification-c","kind":"rectification"}],["Éducation divine des croyants · Justice, biens et engagements","تربية المؤمنين · العدل والأموال والعهود","Ces passages opposent les abus, les injustices et les trahisons à l’équité, à la responsabilité et à la fidélité aux engagements.","تقابل هذه المواضع التجاوز والظلم والخيانة بالعدل والأمانة والوفاء بالعهود.",[[2,188,188,"S’approprier injustement les biens d’autrui, y compris par corruption. Respecter les droits d’autrui et la justice.","أكل أموال الناس بالباطل ولو باستعمال الرشوة. حفظ حقوق الناس والعدل.",null,{"mode":"prevention","titre":["L’intégrité des biens","الأمانة في الأموال"],"erreur":["S’approprier injustement les biens d’autrui, y compris par corruption.","أكل أموال الناس بالباطل ولو باستعمال الرشوة."],"attitude":["Respecter les droits d’autrui et la justice.","حفظ حقوق الناس والعدل."]}],[2,231,232,"Retenir une épouse pour lui nuire ou empêcher une réconciliation consentie. Agir avec bienséance et éviter la contrainte injuste.","إمساك الزوجة ضرارًا أو منع التراضي بالمعروف. المعاملة بالمعروف وترك الإضرار.",null,{"mode":"prevention","titre":["Ne pas instrumentaliser le divorce","عدم الإضرار بالطلاق"],"erreur":["Retenir une épouse pour lui nuire ou empêcher une réconciliation consentie.","إمساك الزوجة ضرارًا أو منع التراضي بالمعروف."],"attitude":["Agir avec bienséance et éviter la contrainte injuste.","المعاملة بالمعروف وترك الإضرار."]}],[2,267,267,"Réserver pour autrui ce que l’on refuserait soi-même. Donner de ses biens de bonne qualité.","تيمم الخبيث للإنفاق مما لا يقبله المرء لنفسه. الإنفاق من الطيبات.",null,{"mode":"prevention","titre":["Donner ce que l’on accepterait","طيب الإنفاق"],"erreur":["Réserver pour autrui ce que l’on refuserait soi-même.","تيمم الخبيث للإنفاق مما لا يقبله المرء لنفسه."],"attitude":["Donner de ses biens de bonne qualité.","الإنفاق من الطيبات."]}],[2,278,278,"Continuer à réclamer le reliquat de l’usure. Y renoncer conformément à l’appel à la piété.","المطالبة بما بقي من الربا. ترك ما بقي من الربا امتثالًا للتقوى.",null,{"mode":"prevention","titre":["Renoncer à l’usure restante","ترك ما بقي من الربا"],"erreur":["Continuer à réclamer le reliquat de l’usure.","المطالبة بما بقي من الربا."],"attitude":["Y renoncer conformément à l’appel à la piété.","ترك ما بقي من الربا امتثالًا للتقوى."]}],[2,283,283,"Trahir un dépôt ou dissimuler un témoignage. Restituer ce qui est confié et dire la vérité.","خيانة الأمانة أو كتمان الشهادة. أداء الأمانة وعدم كتمان الشهادة.",null,{"mode":"prevention","titre":["La confiance et le témoignage","الأمانة والشهادة"],"erreur":["Trahir un dépôt ou dissimuler un témoignage.","خيانة الأمانة أو كتمان الشهادة."],"attitude":["Restituer ce qui est confié et dire la vérité.","أداء الأمانة وعدم كتمان الشهادة."]}],[3,130,130,"Multiplier les intérêts usuraires. Renoncer à cette pratique et craindre Allah.","أكل الربا أضعافًا مضاعفة. ترك الربا واتقاء الله.",null,{"mode":"prevention","titre":["Éviter l’usure","اجتناب الربا"],"erreur":["Multiplier les intérêts usuraires.","أكل الربا أضعافًا مضاعفة."],"attitude":["Renoncer à cette pratique et craindre Allah.","ترك الربا واتقاء الله."]}],[4,2,2,"Échanger ses biens contre de moindres biens ou les absorber injustement. Restituer les biens des orphelins et préserver leurs droits.","استبدال الخبيث بالطيب وأكل مال اليتيم. إيتاء اليتامى أموالهم وحفظ حقوقهم.",null,{"mode":"prevention","titre":["Protéger le bien de l’orphelin","حفظ مال اليتيم"],"erreur":["Échanger ses biens contre de moindres biens ou les absorber injustement.","استبدال الخبيث بالطيب وأكل مال اليتيم."],"attitude":["Restituer les biens des orphelins et préserver leurs droits.","إيتاء اليتامى أموالهم وحفظ حقوقهم."]}],[4,29,29,"Consommer les biens d’autrui illicitement. Respecter le consentement mutuel et les droits d’autrui.","أكل الأموال بالباطل. التراضي وحفظ الحقوق.",null,{"mode":"prevention","titre":["Le consentement dans les échanges","التراضي في المعاملات"],"erreur":["Consommer les biens d’autrui illicitement.","أكل الأموال بالباطل."],"attitude":["Respecter le consentement mutuel et les droits d’autrui.","التراضي وحفظ الحقوق."]}],[4,135,135,"Laisser les liens familiaux, le statut ou les passions fausser le témoignage. Témoigner en toute justice, même contre soi-même.","اتباع الهوى أو المحاباة في الشهادة. القيام بالقسط والشهادة ولو على النفس.",null,{"mode":"prevention","titre":["Justice contre ses propres intérêts","العدل ولو على النفس"],"erreur":["Laisser les liens familiaux, le statut ou les passions fausser le témoignage.","اتباع الهوى أو المحاباة في الشهادة."],"attitude":["Témoigner en toute justice, même contre soi-même.","القيام بالقسط والشهادة ولو على النفس."]}],[5,2,2,"Se laisser entraîner à la transgression par l’hostilité envers un groupe. Coopérer dans le bien et la piété, non dans la transgression.","أن يحمل شنآن قوم على الاعتداء. التعاون على البر والتقوى لا على الإثم والعدوان.",null,{"mode":"prevention","titre":["Ne pas laisser la haine dicter l’acte","عدم الاعتداء بسبب البغض"],"erreur":["Se laisser entraîner à la transgression par l’hostilité envers un groupe.","أن يحمل شنآن قوم على الاعتداء."],"attitude":["Coopérer dans le bien et la piété, non dans la transgression.","التعاون على البر والتقوى لا على الإثم والعدوان."]}],[5,8,8,"Laisser la haine conduire à l’injustice. Rester équitable : c’est plus proche de la piété.","أن يحمل البغض على ترك العدل. العدل فهو أقرب للتقوى.",null,{"mode":"prevention","titre":["Justice même envers l’adversaire","العدل مع من نبغض"],"erreur":["Laisser la haine conduire à l’injustice.","أن يحمل البغض على ترك العدل."],"attitude":["Rester équitable : c’est plus proche de la piété.","العدل فهو أقرب للتقوى."]}],[6,141,141,"Gaspiller les ressources issues des récoltes. En consommer, en acquitter le droit et éviter l’excès.","الإسراف في الثمار والمحاصيل. الأكل منها وإيتاء حقها وترك الإسراف.",null,{"mode":"prevention","titre":["Ne pas gaspiller les récoltes","عدم الإسراف في الثمار"],"erreur":["Gaspiller les ressources issues des récoltes.","الإسراف في الثمار والمحاصيل."],"attitude":["En consommer, en acquitter le droit et éviter l’excès.","الأكل منها وإيتاء حقها وترك الإسراف."]}],[8,27,27,"Trahir sciemment les engagements et les dépôts. Préserver la confiance placée en soi.","خيانة الأمانات عن علم. أداء الأمانات.",null,{"mode":"prevention","titre":["Ne pas trahir","عدم الخيانة"],"erreur":["Trahir sciemment les engagements et les dépôts.","خيانة الأمانات عن علم."],"attitude":["Préserver la confiance placée en soi.","أداء الأمانات."]}],[11,112,113,"Dépasser les limites ou s’incliner vers les injustes. Garder la droiture commandée, avec ceux qui se sont repentis.","الطغيان والركون إلى الظالمين. الاستقامة كما أُمروا وترك الركون للظلم.",null,{"mode":"prevention","titre":["Droiture sans complaisance envers l’injustice","الاستقامة وترك الركون للظلم"],"erreur":["Dépasser les limites ou s’incliner vers les injustes.","الطغيان والركون إلى الظالمين."],"attitude":["Garder la droiture commandée, avec ceux qui se sont repentis.","الاستقامة كما أُمروا وترك الركون للظلم."]}],[16,91,92,"Rompre les serments ou les utiliser pour tromper en fonction du rapport de force. Tenir les engagements au lieu de les défaire.","نقض الأيمان واتخاذها دخلًا بحسب قوة الجماعات. الوفاء بالعهود وعدم نقضها.",null,{"mode":"prevention","titre":["La fidélité aux engagements","الوفاء بالعهد"],"erreur":["Rompre les serments ou les utiliser pour tromper en fonction du rapport de force.","نقض الأيمان واتخاذها دخلًا بحسب قوة الجماعات."],"attitude":["Tenir les engagements au lieu de les défaire.","الوفاء بالعهود وعدم نقضها."]}],[16,94,94,"Utiliser les serments comme stratagème pour tromper. Préserver la sincérité des engagements.","اتخاذ الأيمان وسيلة للخداع. حفظ صدق العهود.",null,{"mode":"prevention","titre":["Ne pas tromper par les serments","عدم اتخاذ الأيمان خداعًا"],"erreur":["Utiliser les serments comme stratagème pour tromper.","اتخاذ الأيمان وسيلة للخداع."],"attitude":["Préserver la sincérité des engagements.","حفظ صدق العهود."]}],[17,26,27,"Gaspiller au lieu de respecter les droits du proche et du nécessiteux. Acquitter leurs droits sans prodigalité.","التبذير مع حق القريب والمسكين. إيتاء الحقوق وترك التبذير.",null,{"mode":"prevention","titre":["Donner sans gaspiller","الإنفاق بلا تبذير"],"erreur":["Gaspiller au lieu de respecter les droits du proche et du nécessiteux.","التبذير مع حق القريب والمسكين."],"attitude":["Acquitter leurs droits sans prodigalité.","إيتاء الحقوق وترك التبذير."]}],[17,29,29,"Être excessivement avare ou dépenser sans mesure. Garder une juste mesure.","الغل والإسراف في الإنفاق. الاعتدال في الإنفاق.",null,{"mode":"prevention","titre":["Entre avarice et prodigalité","بين البخل والإسراف"],"erreur":["Être excessivement avare ou dépenser sans mesure.","الغل والإسراف في الإنفاق."],"attitude":["Garder une juste mesure.","الاعتدال في الإنفاق."]}],[17,33,33,"Porter atteinte injustement à la vie ou dépasser les limites après un meurtre. Respecter la vie sacrée et les limites fixées par le texte.","قتل النفس بغير حق أو الإسراف في القتل. حفظ حرمة النفس وعدم تجاوز الحدود.",null,{"mode":"prevention","titre":["Préserver la vie et refuser l’excès","حرمة النفس وعدم الإسراف في القتل"],"erreur":["Porter atteinte injustement à la vie ou dépasser les limites après un meurtre.","قتل النفس بغير حق أو الإسراف في القتل."],"attitude":["Respecter la vie sacrée et les limites fixées par le texte.","حفظ حرمة النفس وعدم تجاوز الحدود."]}],[42,40,43,"Dépasser la mesure en répondant à un tort, ou léser autrui. Respecter la justice et reconnaître la valeur du pardon qui répare.","تجاوز المماثلة عند رد السيئة أو ظلم الناس. التزام العدل ومعرفة فضل العفو والإصلاح.",null,{"mode":"prevention","titre":["Justice, mesure et pardon","العدل والعفو"],"erreur":["Dépasser la mesure en répondant à un tort, ou léser autrui.","تجاوز المماثلة عند رد السيئة أو ظلم الناس."],"attitude":["Respecter la justice et reconnaître la valeur du pardon qui répare.","التزام العدل ومعرفة فضل العفو والإصلاح."]}],[60,8,9,"Confondre ceux qui ne combattent pas les croyants avec ceux qui les combattent et les expulsent. Être bienfaisant et équitable envers les non-hostiles, selon la distinction du texte.","عدم التمييز بين غير المحاربين ومن قاتلوا وأخرجوا. البر والقسط مع من لم يقاتل ولم يخرج، وفق تمييز الآيتين.",null,{"mode":"prevention","titre":["Distinguer hostilité et coexistence","البر والقسط مع غير المحاربين"],"erreur":["Confondre ceux qui ne combattent pas les croyants avec ceux qui les combattent et les expulsent.","عدم التمييز بين غير المحاربين ومن قاتلوا وأخرجوا."],"attitude":["Être bienfaisant et équitable envers les non-hostiles, selon la distinction du texte.","البر والقسط مع من لم يقاتل ولم يخرج، وفق تمييز الآيتين."]}],[83,1,3,"Exiger la pleine mesure pour soi tout en diminuant celle des autres. Respecter une mesure équitable pour tous.","استيفاء الكيل للنفس والتطفيف للناس. إيفاء الكيل والميزان للناس.",null,{"mode":"prevention","titre":["La même mesure pour soi et autrui","العدل في الكيل"],"erreur":["Exiger la pleine mesure pour soi tout en diminuant celle des autres.","استيفاء الكيل للنفس والتطفيف للناس."],"attitude":["Respecter une mesure équitable pour tous.","إيفاء الكيل والميزان للناس."]}]],"rectification",null,{"id":"rectification-j","kind":"rectification"}],["Éducation divine des croyants · Raisonnement et regard sur les épreuves","تربية المؤمنين · التفكير والنظر إلى الابتلاء","Le texte invite à corriger certaines conclusions hâtives concernant la foi, le destin, les biens et les épreuves, sans assimiler tous les contextes.","تدعو هذه المواضع إلى تصحيح استنتاجات متعجلة حول الإيمان والقدر والأموال والابتلاء، دون تسوية جميع السياقات.",[[2,154,154,"Parler des personnes tuées dans le sentier d’Allah comme si elles étaient simplement mortes. Reconnaître la vie qu’Allah leur attribue, sans prétendre en connaître la nature.","وصف الذين قُتلوا في سبيل الله بأنهم أموات. الإقرار بالحياة التي أثبتها الله لهم دون ادعاء معرفة كيفيتها.",null,{"mode":"prevention","titre":["La vie auprès d’Allah","الحياة عند الله"],"erreur":["Parler des personnes tuées dans le sentier d’Allah comme si elles étaient simplement mortes.","وصف الذين قُتلوا في سبيل الله بأنهم أموات."],"attitude":["Reconnaître la vie qu’Allah leur attribue, sans prétendre en connaître la nature.","الإقرار بالحياة التي أثبتها الله لهم دون ادعاء معرفة كيفيتها."]}],[2,214,214,"S’attendre au Paradis sans traverser d’épreuves. Endurer les épreuves et garder confiance dans le secours d’Allah.","توقع دخول الجنة دون ابتلاء. الصبر على الابتلاء والثقة بنصر الله.",null,{"mode":"prevention","titre":["Les épreuves de la foi","ابتلاء الإيمان"],"erreur":["S’attendre au Paradis sans traverser d’épreuves.","توقع دخول الجنة دون ابتلاء."],"attitude":["Endurer les épreuves et garder confiance dans le secours d’Allah.","الصبر على الابتلاء والثقة بنصر الله."]}],[2,219,219,"Ne retenir que les avantages du vin et du jeu de hasard. Reconnaître que le péché y est présenté comme plus grand que l’utilité.","النظر إلى منافع الخمر والميسر دون إثمهما. إدراك أن إثمهما أكبر من نفعهما.",null,{"mode":"prevention","titre":["Ne pas juger seulement par l’avantage immédiat","الموازنة بين النفع والإثم"],"erreur":["Ne retenir que les avantages du vin et du jeu de hasard.","النظر إلى منافع الخمر والميسر دون إثمهما."],"attitude":["Reconnaître que le péché y est présenté comme plus grand que l’utilité.","إدراك أن إثمهما أكبر من نفعهما."]}],[3,142,142,"Penser que l’accès au Paradis dispense de l’épreuve. Reconnaître la valeur de l’effort et de l’endurance.","حسبان دخول الجنة دون التمييز بالابتلاء. إدراك قيمة الجهاد والصبر.",null,{"mode":"prevention","titre":["La foi éprouvée","امتحان الإيمان"],"erreur":["Penser que l’accès au Paradis dispense de l’épreuve.","حسبان دخول الجنة دون التمييز بالابتلاء."],"attitude":["Reconnaître la valeur de l’effort et de l’endurance.","إدراك قيمة الجهاد والصبر."]}],[3,156,156,"Adopter le raisonnement selon lequel rester chez soi aurait certainement empêché la mort. Reconnaître qu’Allah donne la vie et la mort, sans nier la responsabilité humaine.","تقليد من زعم أن البقاء عندهم كان سيمنع الموت والقتل. الإقرار بأن الله يحيي ويميت دون نفي مسؤولية الإنسان.",null,{"mode":"prevention","titre":["La mort et le destin","الموت والقدر"],"erreur":["Adopter le raisonnement selon lequel rester chez soi aurait certainement empêché la mort.","تقليد من زعم أن البقاء عندهم كان سيمنع الموت والقتل."],"attitude":["Reconnaître qu’Allah donne la vie et la mort, sans nier la responsabilité humaine.","الإقرار بأن الله يحيي ويميت دون نفي مسؤولية الإنسان."]}],[3,165,165,"Après un revers, certains s’interrogent sur son origine. Reconnaître la responsabilité indiquée dans ce cas précis, sans généraliser à toutes les souffrances.","التساؤل عن مصدر المصيبة بعد وقوعها. الإقرار بالمسؤولية التي بينها الله في هذه الواقعة دون تعميمها على كل مصيبة.",null,{"mode":"correction","titre":["Reconnaître sa part de responsabilité","تحمل المسؤولية"],"erreur":["Après un revers, certains s’interrogent sur son origine.","التساؤل عن مصدر المصيبة بعد وقوعها."],"attitude":["Reconnaître la responsabilité indiquée dans ce cas précis, sans généraliser à toutes les souffrances.","الإقرار بالمسؤولية التي بينها الله في هذه الواقعة دون تعميمها على كل مصيبة."]}],[4,123,123,"Croire que les souhaits suffisent à déterminer la rétribution. Reconnaître la responsabilité de ses actes.","الظن بأن الأماني وحدها تحدد الجزاء. الإقرار بالمسؤولية عن الأعمال.",null,{"mode":"prevention","titre":["La responsabilité plutôt que les souhaits","العمل لا الأماني"],"erreur":["Croire que les souhaits suffisent à déterminer la rétribution.","الظن بأن الأماني وحدها تحدد الجزاء."],"attitude":["Reconnaître la responsabilité de ses actes.","الإقرار بالمسؤولية عن الأعمال."]}],[5,101,102,"Multiplier des questions dont la réponse pourrait entraîner une difficulté, dans le contexte de la révélation. Respecter cette mise en garde sans en faire une interdiction générale de chercher le savoir.","السؤال في زمن الوحي عن أشياء إن تُبد تسؤ أصحابها. مراعاة التحذير دون جعله نهيًا مطلقًا عن طلب العلم.",null,{"mode":"prevention","titre":["Les questions qui créent une difficulté","السؤال عما يسوء"],"erreur":["Multiplier des questions dont la réponse pourrait entraîner une difficulté, dans le contexte de la révélation.","السؤال في زمن الوحي عن أشياء إن تُبد تسؤ أصحابها."],"attitude":["Respecter cette mise en garde sans en faire une interdiction générale de chercher le savoir.","مراعاة التحذير دون جعله نهيًا مطلقًا عن طلب العلم."]}],[17,31,31,"Tuer ses enfants par crainte de la pauvreté. Respecter leur vie et reconnaître qu’Allah pourvoit à la subsistance.","قتل الأولاد خشية الإملاق. حفظ حياتهم والإقرار بأن الله يرزقهم.",null,{"mode":"prevention","titre":["Subsistance et peur de la pauvreté","الرزق وخشية الفقر"],"erreur":["Tuer ses enfants par crainte de la pauvreté.","قتل الأولاد خشية الإملاق."],"attitude":["Respecter leur vie et reconnaître qu’Allah pourvoit à la subsistance.","حفظ حياتهم والإقرار بأن الله يرزقهم."]}],[17,36,36,"Suivre ce dont on n’a aucune connaissance. Rechercher la connaissance et répondre de ses facultés.","اتباع ما ليس للمرء به علم. تحري العلم واستحضار مسؤولية السمع والبصر والفؤاد.",null,{"mode":"prevention","titre":["Ne pas affirmer sans savoir","عدم اتباع ما لا علم به"],"erreur":["Suivre ce dont on n’a aucune connaissance.","اتباع ما ليس للمرء به علم."],"attitude":["Rechercher la connaissance et répondre de ses facultés.","تحري العلم واستحضار مسؤولية السمع والبصر والفؤاد."]}],[29,2,3,"Penser qu’affirmer sa foi dispense d’être éprouvé. Reconnaître que l’épreuve distingue la sincérité du mensonge.","حسبان أن قول آمنا يعفي من الفتنة. إدراك أن الابتلاء يميز الصادق من الكاذب.",null,{"mode":"prevention","titre":["Ne pas confondre déclaration et épreuve","القول والابتلاء"],"erreur":["Penser qu’affirmer sa foi dispense d’être éprouvé.","حسبان أن قول آمنا يعفي من الفتنة."],"attitude":["Reconnaître que l’épreuve distingue la sincérité du mensonge.","إدراك أن الابتلاء يميز الصادق من الكاذب."]}],[34,37,37,"Croire que richesse et enfants suffisent à rapprocher d’Allah. Reconnaître la valeur de la foi et des bonnes œuvres.","الظن بأن الأموال والأولاد وحدها تقرب إلى الله. إدراك قيمة الإيمان والعمل الصالح.",null,{"mode":"prevention","titre":["La vraie valeur des biens","المال والقرب من الله"],"erreur":["Croire que richesse et enfants suffisent à rapprocher d’Allah.","الظن بأن الأموال والأولاد وحدها تقرب إلى الله."],"attitude":["Reconnaître la valeur de la foi et des bonnes œuvres.","إدراك قيمة الإيمان والعمل الصالح."]}],[35,5,5,"Se laisser tromper par la vie présente ou par le trompeur. Se rappeler la vérité de la promesse d’Allah.","الاغترار بالحياة الدنيا وبالغرور. استحضار أن وعد الله حق.",null,{"mode":"prevention","titre":["Ne pas être trompé par ce monde","الاغترار بالدنيا"],"erreur":["Se laisser tromper par la vie présente ou par le trompeur.","الاغترار بالحياة الدنيا وبالغرور."],"attitude":["Se rappeler la vérité de la promesse d’Allah.","استحضار أن وعد الله حق."]}],[39,53,54,"Désespérer de la miséricorde d’Allah après avoir commis des excès. Espérer Son pardon et revenir à Lui par le repentir.","القنوط من رحمة الله بعد الإسراف على النفس. رجاء المغفرة والإنابة إليه.",null,{"mode":"prevention","titre":["Ne pas désespérer après la faute","عدم القنوط"],"erreur":["Désespérer de la miséricorde d’Allah après avoir commis des excès.","القنوط من رحمة الله بعد الإسراف على النفس."],"attitude":["Espérer Son pardon et revenir à Lui par le repentir.","رجاء المغفرة والإنابة إليه."]}],[49,13,13,"Faire de l’appartenance à un groupe un critère de supériorité. Reconnaître la diversité humaine et la piété comme critère auprès d’Allah.","جعل الانتماء إلى شعب أو قبيلة معيارًا للتفاضل. التعارف وجعل التقوى معيار الكرامة عند الله.",null,{"mode":"prevention","titre":["La noblesse ne dépend pas de l’origine","التقوى معيار الكرامة"],"erreur":["Faire de l’appartenance à un groupe un critère de supériorité.","جعل الانتماء إلى شعب أو قبيلة معيارًا للتفاضل."],"attitude":["Reconnaître la diversité humaine et la piété comme critère auprès d’Allah.","التعارف وجعل التقوى معيار الكرامة عند الله."]}],[57,22,23,"S’abandonner au chagrin pour ce qui échappe ou à l’orgueil pour ce qui est reçu. Garder mesure et humilité en se souvenant du décret d’Allah.","الأسى على ما فات والفرح المختال بما آتى الله. الاعتدال والتواضع واستحضار قدر الله.",null,{"mode":"prevention","titre":["La mesure face à la perte et au gain","الاعتدال عند الفقد والعطاء"],"erreur":["S’abandonner au chagrin pour ce qui échappe ou à l’orgueil pour ce qui est reçu.","الأسى على ما فات والفرح المختال بما آتى الله."],"attitude":["Garder mesure et humilité en se souvenant du décret d’Allah.","الاعتدال والتواضع واستحضار قدر الله."]}],[89,15,20,"Interpréter l’aisance comme un honneur certain et le manque comme une humiliation, tout en négligeant les vulnérables. Comprendre l’épreuve et corriger le rapport aux biens et aux personnes vulnérables.","اعتبار السعة إكرامًا حتميًا والضيق إهانة مع إهمال اليتيم والمسكين. فهم الابتلاء وإكرام اليتيم والحض على طعام المسكين وعدم حب المال حبًا جمًا.",null,{"mode":"prevention","titre":["Richesse et pauvreté ne mesurent pas la dignité","الابتلاء بالسعة والضيق"],"erreur":["Interpréter l’aisance comme un honneur certain et le manque comme une humiliation, tout en négligeant les vulnérables.","اعتبار السعة إكرامًا حتميًا والضيق إهانة مع إهمال اليتيم والمسكين."],"attitude":["Comprendre l’épreuve et corriger le rapport aux biens et aux personnes vulnérables.","فهم الابتلاء وإكرام اليتيم والحض على طعام المسكين وعدم حب المال حبًا جمًا."]}]],"rectification",null,{"id":"rectification-r","kind":"rectification"}],["Éducation divine des croyants · Sincérité, foi et adoration","تربية المؤمنين · الإخلاص والإيمان والعبادة","La foi ne se résume pas à une déclaration, à une apparence ni à un intérêt immédiat. Ces passages corrigent ou préviennent des attitudes contraires à l’engagement spirituel.","لا يقتصر الإيمان على القول أو المظهر أو المصلحة العاجلة، وتصحح هذه المواضع أو تحذر من مواقف تناقض الالتزام الإيماني.",[[2,152,152,"Oublier le bienfait et être ingrat. Se souvenir d’Allah et Le remercier.","نسيان النعمة وجحودها. ذكر الله وشكره.",null,{"mode":"prevention","titre":["Gratitude","الشكر"],"erreur":["Oublier le bienfait et être ingrat.","نسيان النعمة وجحودها."],"attitude":["Se souvenir d’Allah et Le remercier.","ذكر الله وشكره."]}],[2,177,177,"Réduire la piété à l’orientation extérieure. Associer la foi à la générosité, à la prière, à la fidélité et à l’endurance.","حصر البر في جهة التوجه. الجمع بين الإيمان والإنفاق والصلاة والوفاء والصبر.",null,{"mode":"prevention","titre":["Le sens de la piété","حقيقة البر"],"erreur":["Réduire la piété à l’orientation extérieure.","حصر البر في جهة التوجه."],"attitude":["Associer la foi à la générosité, à la prière, à la fidélité et à l’endurance.","الجمع بين الإيمان والإنفاق والصلاة والوفاء والصبر."]}],[2,187,187,"Le passage rappelle des actes dissimulés pendant les nuits du jeûne. Recevoir le pardon et respecter les limites du jeûne désormais précisées.","تذكر الآية ما كان من اختيان الأنفس في ليالي الصيام. قبول العفو والتزام حدود الصيام المبينة.",null,{"mode":"correction","titre":["Respecter les limites du jeûne","حدود الصيام"],"erreur":["Le passage rappelle des actes dissimulés pendant les nuits du jeûne.","تذكر الآية ما كان من اختيان الأنفس في ليالي الصيام."],"attitude":["Recevoir le pardon et respecter les limites du jeûne désormais précisées.","قبول العفو والتزام حدود الصيام المبينة."]}],[2,189,189,"Considérer l’entrée par l’arrière des maisons comme un acte de piété. Entrer par les portes et faire de la crainte d’Allah le critère de la piété.","اعتبار إتيان البيوت من ظهورها من البر. إتيان البيوت من أبوابها وجعل التقوى معيار البر.",null,{"mode":"prevention","titre":["La piété plutôt que l’apparence","التقوى لا المظاهر"],"erreur":["Considérer l’entrée par l’arrière des maisons comme un acte de piété.","اعتبار إتيان البيوت من ظهورها من البر."],"attitude":["Entrer par les portes et faire de la crainte d’Allah le critère de la piété.","إتيان البيوت من أبوابها وجعل التقوى معيار البر."]}],[2,264,264,"Annuler l’aumône par des reproches, du tort ou l’ostentation. Donner sans humilier ni rechercher l’apparence.","إبطال الصدقة بالمن والأذى أو الرياء. الإنفاق دون منّ أو أذى أو رياء.",null,{"mode":"prevention","titre":["La sincérité du don","إخلاص الصدقة"],"erreur":["Annuler l’aumône par des reproches, du tort ou l’ostentation.","إبطال الصدقة بالمن والأذى أو الرياء."],"attitude":["Donner sans humilier ni rechercher l’apparence.","الإنفاق دون منّ أو أذى أو رياء."]}],[3,144,144,"Abandonner la foi si le Messager meurt ou est tué. Rester fidèle à Allah et être reconnaissant.","الانقلاب على الأعقاب إن مات الرسول أو قُتل. الثبات على الإيمان وشكر الله.",null,{"mode":"prevention","titre":["La fidélité au-delà des personnes","الثبات على الدين"],"erreur":["Abandonner la foi si le Messager meurt ou est tué.","الانقلاب على الأعقاب إن مات الرسول أو قُتل."],"attitude":["Rester fidèle à Allah et être reconnaissant.","الثبات على الإيمان وشكر الله."]}],[4,43,43,"S’approcher de la prière en état d’ivresse. Respecter la condition de comprendre ce que l’on dit et les règles de purification indiquées.","قربان الصلاة حال السكر. مراعاة العلم بما يقال وأحكام الطهارة المبينة.",null,{"mode":"prevention","titre":["La conscience dans la prière","الوعي في الصلاة"],"erreur":["S’approcher de la prière en état d’ivresse.","قربان الصلاة حال السكر."],"attitude":["Respecter la condition de comprendre ce que l’on dit et les règles de purification indiquées.","مراعاة العلم بما يقال وأحكام الطهارة المبينة."]}],[4,140,140,"Rester assis avec ceux qui renient ou raillent les signes d’Allah dans cette situation. Quitter cette conversation jusqu’à ce qu’ils abordent un autre sujet.","الجلوس مع من يكفر بآيات الله ويستهزئ بها في هذا الحال. عدم القعود معهم حتى يخوضوا في حديث غيره.",null,{"mode":"prevention","titre":["Se retirer des moqueries","اجتناب مجالس الاستهزاء"],"erreur":["Rester assis avec ceux qui renient ou raillent les signes d’Allah dans cette situation.","الجلوس مع من يكفر بآيات الله ويستهزئ بها في هذا الحال."],"attitude":["Quitter cette conversation jusqu’à ce qu’ils abordent un autre sujet.","عدم القعود معهم حتى يخوضوا في حديث غيره."]}],[5,87,87,"Interdire de sa propre initiative ce qu’Allah a rendu licite. Respecter les limites fixées par Allah.","تحريم ما أحل الله من الطيبات. التزام حدود ما أحل الله وما حرم.",null,{"mode":"prevention","titre":["Ne pas inventer d’interdits","عدم تحريم الطيبات"],"erreur":["Interdire de sa propre initiative ce qu’Allah a rendu licite.","تحريم ما أحل الله من الطيبات."],"attitude":["Respecter les limites fixées par Allah.","التزام حدود ما أحل الله وما حرم."]}],[5,90,91,"S’attacher à des pratiques que le passage associe à l’inimitié et à l’oubli du rappel. S’en écarter en répondant à l’appel à cesser.","التعلق بما يوقع العداوة ويصد عن ذكر الله والصلاة. اجتنابها والاستجابة لقوله فهل أنتم منتهون.",null,{"mode":"prevention","titre":["Quitter les pratiques nuisibles à la foi","اجتناب الخمر والميسر"],"erreur":["S’attacher à des pratiques que le passage associe à l’inimitié et à l’oubli du rappel.","التعلق بما يوقع العداوة ويصد عن ذكر الله والصلاة."],"attitude":["S’en écarter en répondant à l’appel à cesser.","اجتنابها والاستجابة لقوله فهل أنتم منتهون."]}],[6,119,119,"S’abstenir sans motif de ce qu’Allah a permis dans ce contexte. Suivre les limites exposées plutôt que les passions sans savoir.","الامتناع عما أُحل في هذا السياق دون موجب. اتباع البيان وترك الأهواء بغير علم.",null,{"mode":"prevention","titre":["Respecter les permissions","احترام ما أحل الله"],"erreur":["S’abstenir sans motif de ce qu’Allah a permis dans ce contexte.","الامتناع عما أُحل في هذا السياق دون موجب."],"attitude":["Suivre les limites exposées plutôt que les passions sans savoir.","اتباع البيان وترك الأهواء بغير علم."]}],[7,31,31,"Dépasser la mesure dans la nourriture et la boisson. Jouir des bienfaits sans excès.","الإسراف في الأكل والشرب. الأكل والشرب دون إسراف.",null,{"mode":"prevention","titre":["Éviter l’excès","الاعتدال"],"erreur":["Dépasser la mesure dans la nourriture et la boisson.","الإسراف في الأكل والشرب."],"attitude":["Jouir des bienfaits sans excès.","الأكل والشرب دون إسراف."]}],[8,20,21,"Prétendre écouter tout en se détournant. Écouter et obéir sincèrement.","ادعاء السماع مع الإعراض. السماع الصادق والطاعة.",null,{"mode":"prevention","titre":["Écouter réellement","حقيقة السماع"],"erreur":["Prétendre écouter tout en se détournant.","ادعاء السماع مع الإعراض."],"attitude":["Écouter et obéir sincèrement.","السماع الصادق والطاعة."]}],[8,47,47,"Agir par orgueil et pour être vu des gens. Ne pas reproduire ce comportement.","الخروج بطرًا ورئاء الناس. اجتناب البطر والرياء.",null,{"mode":"prevention","titre":["Écarter l’ostentation","ترك الرياء"],"erreur":["Agir par orgueil et pour être vu des gens.","الخروج بطرًا ورئاء الناس."],"attitude":["Ne pas reproduire ce comportement.","اجتناب البطر والرياء."]}],[9,24,24,"Préférer les attachements et les profits matériels à Allah, à Son Messager et à l’engagement mentionné. Reconnaître la priorité de l’engagement rappelé dans le passage.","تقديم الأهل والأموال والتجارة على الله ورسوله والجهاد المذكور. مراعاة أولوية الالتزام الذي تذكره الآية.",null,{"mode":"prevention","titre":["Ne pas inverser les priorités","ترتيب الأولويات"],"erreur":["Préférer les attachements et les profits matériels à Allah, à Son Messager et à l’engagement mentionné.","تقديم الأهل والأموال والتجارة على الله ورسوله والجهاد المذكور."],"attitude":["Reconnaître la priorité de l’engagement rappelé dans le passage.","مراعاة أولوية الالتزام الذي تذكره الآية."]}],[16,116,116,"Déclarer licite ou illicite par mensonge, au nom d’Allah. Ne pas inventer de prescriptions divines.","وصف الحلال والحرام كذبًا وافتراء على الله. عدم نسبة الأحكام المختلقة إلى الله.",null,{"mode":"prevention","titre":["Ne pas attribuer un jugement inventé à Allah","عدم الافتراء على الله"],"erreur":["Déclarer licite ou illicite par mensonge, au nom d’Allah.","وصف الحلال والحرام كذبًا وافتراء على الله."],"attitude":["Ne pas inventer de prescriptions divines.","عدم نسبة الأحكام المختلقة إلى الله."]}],[20,114,114,"Se hâter de réciter le Coran avant l’achèvement de sa révélation. Attendre et demander à son Seigneur davantage de savoir.","العجلة بالقرآن قبل أن يقضى وحيه. انتظار تمام الوحي وسؤال الرب زيادة العلم.",null,{"mode":"prevention","titre":["Ne pas hâter la révélation","عدم التعجل بالقرآن"],"erreur":["Se hâter de réciter le Coran avant l’achèvement de sa révélation.","العجلة بالقرآن قبل أن يقضى وحيه."],"attitude":["Attendre et demander à son Seigneur davantage de savoir.","انتظار تمام الوحي وسؤال الرب زيادة العلم."]}],[24,63,63,"Traiter son appel comme un appel ordinaire ou se retirer furtivement. Prendre au sérieux son commandement dans le contexte du passage.","جعل دعوة الرسول كدعوة الآخرين والتسلل خفية. تعظيم أمر الرسول في سياق الآية.",null,{"mode":"prevention","titre":["Respecter l’appel du Messager","تعظيم دعوة الرسول"],"erreur":["Traiter son appel comme un appel ordinaire ou se retirer furtivement.","جعل دعوة الرسول كدعوة الآخرين والتسلل خفية."],"attitude":["Prendre au sérieux son commandement dans le contexte du passage.","تعظيم أمر الرسول في سياق الآية."]}],[47,38,38,"Le verset constate que certains se montrent avares lorsqu’ils sont appelés à dépenser. Reconnaître que l’avarice nuit à soi-même et qu’Allah se suffit à Lui-même.","يذكر النص أن بعض المدعوين للإنفاق يبخلون. إدراك أن البخل على النفس وأن الله هو الغني.",null,{"mode":"correction","titre":["Le reproche de l’avarice","عتاب البخل"],"erreur":["Le verset constate que certains se montrent avares lorsqu’ils sont appelés à dépenser.","يذكر النص أن بعض المدعوين للإنفاق يبخلون."],"attitude":["Reconnaître que l’avarice nuit à soi-même et qu’Allah se suffit à Lui-même.","إدراك أن البخل على النفس وأن الله هو الغني."]}],[49,1,1,"Devancer Allah et Son Messager dans ce que l’on décide. Respecter l’ordre et craindre Allah.","التقدم بين يدي الله ورسوله. عدم التقدم والتقوى.",null,{"mode":"prevention","titre":["Ne pas devancer Allah et Son Messager","عدم التقدم بين يدي الله ورسوله"],"erreur":["Devancer Allah et Son Messager dans ce que l’on décide.","التقدم بين يدي الله ورسوله."],"attitude":["Respecter l’ordre et craindre Allah.","عدم التقدم والتقوى."]}],[49,14,14,"Des Bédouins déclarent avoir la foi, alors que le verset en précise les limites. Reconnaître honnêtement sa situation et obéir à Allah et à Son Messager.","قال الأعراب آمنا فبيّن النص أن الإيمان لم يدخل قلوبهم بعد. الإقرار بالواقع وطاعة الله ورسوله.",null,{"mode":"correction","titre":["Ne pas confondre soumission et foi intérieure","الفرق بين الإسلام والإيمان"],"erreur":["Des Bédouins déclarent avoir la foi, alors que le verset en précise les limites.","قال الأعراب آمنا فبيّن النص أن الإيمان لم يدخل قلوبهم بعد."],"attitude":["Reconnaître honnêtement sa situation et obéir à Allah et à Son Messager.","الإقرار بالواقع وطاعة الله ورسوله."]}],[49,17,17,"Certains présentent leur adhésion à l’islam comme une faveur. Reconnaître que la guidée est une faveur d’Allah.","المن على الرسول بالإسلام. الإقرار بأن الهداية منة من الله.",null,{"mode":"correction","titre":["La foi n’est pas une faveur faite au Messager","الهداية منة من الله"],"erreur":["Certains présentent leur adhésion à l’islam comme une faveur.","المن على الرسول بالإسلام."],"attitude":["Reconnaître que la guidée est une faveur d’Allah.","الإقرار بأن الهداية منة من الله."]}],[53,32,32,"Se vanter de sa propre pureté. Reconnaître qu’Allah connaît mieux ceux qui Le craignent.","تزكية النفس. الإقرار بأن الله أعلم بمن اتقى.",null,{"mode":"prevention","titre":["Ne pas se déclarer pur","عدم تزكية النفس"],"erreur":["Se vanter de sa propre pureté.","تزكية النفس."],"attitude":["Reconnaître qu’Allah connaît mieux ceux qui Le craignent.","الإقرار بأن الله أعلم بمن اتقى."]}],[57,10,10,"Le verset interpelle ceux qui ne dépensent pas dans le chemin d’Allah. Reconnaître que l’héritage des cieux et de la terre appartient à Allah.","يعاتب النص من لا ينفقون في سبيل الله. الإقرار بأن لله ميراث السماوات والأرض والاستجابة للإنفاق.",null,{"mode":"correction","titre":["Répondre à l’appel au don","الاستجابة للإنفاق"],"erreur":["Le verset interpelle ceux qui ne dépensent pas dans le chemin d’Allah.","يعاتب النص من لا ينفقون في سبيل الله."],"attitude":["Reconnaître que l’héritage des cieux et de la terre appartient à Allah.","الإقرار بأن لله ميراث السماوات والأرض والاستجابة للإنفاق."]}],[57,16,16,"Le verset interpelle les croyants sur le moment du recueillement du cœur. Laisser le rappel d’Allah et la vérité atteindre le cœur, sans s’endurcir.","تعاتب الآية المؤمنين على تأخر خشوع القلوب. خشوع القلب لذكر الله وما نزل من الحق دون قسوة.",null,{"mode":"correction","titre":["Le cœur qui s’endurcit","خشوع القلب"],"erreur":["Le verset interpelle les croyants sur le moment du recueillement du cœur.","تعاتب الآية المؤمنين على تأخر خشوع القلوب."],"attitude":["Laisser le rappel d’Allah et la vérité atteindre le cœur, sans s’endurcir.","خشوع القلب لذكر الله وما نزل من الحق دون قسوة."]}],[58,12,13,"Le passage interroge la crainte de faire précéder les entretiens confidentiels d’une aumône. Recevoir l’allègement qui suit et maintenir la prière, l’aumône et l’obéissance.","يعاتب النص الإشفاق من تقديم الصدقات قبل النجوى. قبول التخفيف والقيام بالصلاة والزكاة والطاعة.",null,{"mode":"correction","titre":["La réticence à faire l’aumône","خشية تقديم الصدقة"],"erreur":["Le passage interroge la crainte de faire précéder les entretiens confidentiels d’une aumône.","يعاتب النص الإشفاق من تقديم الصدقات قبل النجوى."],"attitude":["Recevoir l’allègement qui suit et maintenir la prière, l’aumône et l’obéissance.","قبول التخفيف والقيام بالصلاة والزكاة والطاعة."]}],[59,18,19,"Oublier Allah jusqu’à oublier sa propre responsabilité. Examiner ce que l’on prépare pour demain et craindre Allah.","نسيان الله الذي يؤدي إلى نسيان النفس. نظر النفس فيما قدمت لغد وتقوى الله.",null,{"mode":"prevention","titre":["Ne pas oublier Allah","عدم نسيان الله"],"erreur":["Oublier Allah jusqu’à oublier sa propre responsabilité.","نسيان الله الذي يؤدي إلى نسيان النفس."],"attitude":["Examiner ce que l’on prépare pour demain et craindre Allah.","نظر النفس فيما قدمت لغد وتقوى الله."]}],[61,2,3,"Dire ce que l’on ne fait pas : le verset adresse directement ce reproche aux croyants. Mettre ses actes en accord avec ses paroles.","قول ما لا يُفعل، وهو عتاب مباشر للمؤمنين. موافقة العمل للقول.",null,{"mode":"correction","titre":["Accorder ses paroles à ses actes","موافقة القول للعمل"],"erreur":["Dire ce que l’on ne fait pas : le verset adresse directement ce reproche aux croyants.","قول ما لا يُفعل، وهو عتاب مباشر للمؤمنين."],"attitude":["Mettre ses actes en accord avec ses paroles.","موافقة العمل للقول."]}],[62,9,9,"Laisser le commerce détourner de l’appel à la prière du vendredi. Répondre à l’appel et laisser le négoce à ce moment.","الانشغال بالبيع عن نداء صلاة الجمعة. السعي إلى ذكر الله وترك البيع عند النداء.",null,{"mode":"prevention","titre":["Donner priorité au rappel du vendredi","تقديم ذكر الله يوم الجمعة"],"erreur":["Laisser le commerce détourner de l’appel à la prière du vendredi.","الانشغال بالبيع عن نداء صلاة الجمعة."],"attitude":["Répondre à l’appel et laisser le négoce à ce moment.","السعي إلى ذكر الله وترك البيع عند النداء."]}],[62,11,11,"Le verset relate que des auditeurs se dispersent vers le commerce ou un divertissement. Reconnaître que ce qui est auprès d’Allah est meilleur.","يذكر النص الانفضاض إلى تجارة أو لهو وترك الرسول قائمًا. الإقرار بأن ما عند الله خير من اللهو والتجارة.",null,{"mode":"correction","titre":["Ne pas délaisser le rappel pour un profit","عدم الانفضاض للتجارة"],"erreur":["Le verset relate que des auditeurs se dispersent vers le commerce ou un divertissement.","يذكر النص الانفضاض إلى تجارة أو لهو وترك الرسول قائمًا."],"attitude":["Reconnaître que ce qui est auprès d’Allah est meilleur.","الإقرار بأن ما عند الله خير من اللهو والتجارة."]}],[63,9,11,"Faire passer biens et enfants avant le rappel jusqu’au regret de la mort. Se souvenir d’Allah et donner avant que le terme n’arrive.","أن تلهي الأموال والأولاد عن ذكر الله حتى يأتي الندم. ذكر الله والإنفاق قبل مجيء الأجل.",null,{"mode":"prevention","titre":["Ne pas se laisser distraire par ses biens","عدم الإلهاء بالأموال والأولاد"],"erreur":["Faire passer biens et enfants avant le rappel jusqu’au regret de la mort.","أن تلهي الأموال والأولاد عن ذكر الله حتى يأتي الندم."],"attitude":["Se souvenir d’Allah et donner avant que le terme n’arrive.","ذكر الله والإنفاق قبل مجيء الأجل."]}],[66,1,2,"Allah interpelle explicitement le Prophète sur ce qu’il s’est interdit en recherchant l’agrément de ses épouses. Respecter ce qu’Allah a permis et la règle rappelée au sujet des serments.","يعاتب الله النبي على تحريم ما أحل الله له ابتغاء مرضاة أزواجه. احترام ما أحل الله وحكم تحلة الأيمان.",null,{"mode":"correction","titre":["Ne pas s’interdire le licite","عدم تحريم ما أحل الله"],"erreur":["Allah interpelle explicitement le Prophète sur ce qu’il s’est interdit en recherchant l’agrément de ses épouses.","يعاتب الله النبي على تحريم ما أحل الله له ابتغاء مرضاة أزواجه."],"attitude":["Respecter ce qu’Allah a permis et la règle rappelée au sujet des serments.","احترام ما أحل الله وحكم تحلة الأيمان."]}],[66,8,8,"Persister dans les fautes sans revenir sincèrement à Allah. Se repentir sincèrement en espérant le pardon.","الإصرار على الذنوب دون توبة صادقة. التوبة النصوح ورجاء المغفرة.",null,{"mode":"prevention","titre":["Un repentir sincère","التوبة النصوح"],"erreur":["Persister dans les fautes sans revenir sincèrement à Allah.","الإصرار على الذنوب دون توبة صادقة."],"attitude":["Se repentir sincèrement en espérant le pardon.","التوبة النصوح ورجاء المغفرة."]}],[75,16,19,"Hâter la récitation en remuant la langue. Suivre la récitation ; Allah garantit son rassemblement, sa récitation et son explication.","تحريك اللسان للتعجل بالقرآن. اتباع القراءة وعلى الله جمعه وقرآنه وبيانه.",null,{"mode":"prevention","titre":["Suivre la récitation","اتباع القراءة"],"erreur":["Hâter la récitation en remuant la langue.","تحريك اللسان للتعجل بالقرآن."],"attitude":["Suivre la récitation ; Allah garantit son rassemblement, sa récitation et son explication.","اتباع القراءة وعلى الله جمعه وقرآنه وبيانه."]}],[107,4,7,"Négliger la prière, faire preuve d’ostentation ou refuser l’aide ordinaire. Rechercher la sincérité dans la prière et le service d’autrui.","السهو عن الصلاة والرياء ومنع الماعون. الإخلاص في الصلاة وعدم منع الماعون.",null,{"mode":"prevention","titre":["La prière sans ostentation","الصلاة بلا رياء"],"erreur":["Négliger la prière, faire preuve d’ostentation ou refuser l’aide ordinaire.","السهو عن الصلاة والرياء ومنع الماعون."],"attitude":["Rechercher la sincérité dans la prière et le service d’autrui.","الإخلاص في الصلاة وعدم منع الماعون."]}]],"rectification",null,{"id":"rectification-f","kind":"rectification"}],["Éducation divine des croyants · Unité et réactions dans les épreuves","تربية المؤمنين · الوحدة والمواقف عند الابتلاء","Ces passages rappellent des responsabilités collectives et corrigent des réactions dans des circonstances distinctes. Les événements historiques ne sont pas des instructions transposables sans contexte.","تذكّر هذه المواضع بالمسؤوليات الجماعية وتصحح مواقف في ظروف مختلفة، ولا تُنقل الوقائع التاريخية إلى غير سياقها بلا تمييز.",[[3,103,103,"Se diviser malgré le bienfait de la réconciliation. S’attacher ensemble au lien d’Allah et préserver la fraternité.","التفرق بعد نعمة تأليف القلوب. الاعتصام بحبل الله جميعًا وحفظ الأخوة.",null,{"mode":"prevention","titre":["Préserver l’unité","حفظ الوحدة"],"erreur":["Se diviser malgré le bienfait de la réconciliation.","التفرق بعد نعمة تأليف القلوب."],"attitude":["S’attacher ensemble au lien d’Allah et préserver la fraternité.","الاعتصام بحبل الله جميعًا وحفظ الأخوة."]}],[3,105,105,"Se diviser après la venue des preuves. Ne pas reproduire cette attitude.","التفرق والاختلاف بعد مجيء البينات. عدم الاقتداء بمن تفرقوا بعد البينات.",null,{"mode":"prevention","titre":["Ne pas reproduire la division","اجتناب التفرق"],"erreur":["Se diviser après la venue des preuves.","التفرق والاختلاف بعد مجيء البينات."],"attitude":["Ne pas reproduire cette attitude.","عدم الاقتداء بمن تفرقوا بعد البينات."]}],[3,139,139,"Se laisser abattre après l’épreuve. Garder courage et foi.","الوهن والحزن بعد الشدة. الثبات والإيمان.",null,{"mode":"prevention","titre":["Ne pas céder au découragement","الثبات بعد الشدة"],"erreur":["Se laisser abattre après l’épreuve.","الوهن والحزن بعد الشدة."],"attitude":["Garder courage et foi.","الثبات والإيمان."]}],[3,152,153,"Le récit relève la dispute, la désobéissance, puis la fuite lors de l’épreuve. Tirer leçon du manquement et du pardon accordé.","يذكر النص التنازع والعصيان ثم الفرار في الابتلاء. الاتعاظ بالتقصير وبالعفو الذي منّ الله به.",null,{"mode":"correction","titre":["La désobéissance à Uḥud","معصية يوم أحد"],"erreur":["Le récit relève la dispute, la désobéissance, puis la fuite lors de l’épreuve.","يذكر النص التنازع والعصيان ثم الفرار في الابتلاء."],"attitude":["Tirer leçon du manquement et du pardon accordé.","الاتعاظ بالتقصير وبالعفو الذي منّ الله به."]}],[3,155,155,"Certains ont tourné le dos le jour de la rencontre des deux armées. Reconnaître le faux pas et le pardon mentionnés par Allah.","تولى بعضهم يوم التقى الجمعان. الإقرار بالزلل والعفو المذكورين في الآية.",null,{"mode":"correction","titre":["Le faux pas et le pardon","الزلل والعفو"],"erreur":["Certains ont tourné le dos le jour de la rencontre des deux armées.","تولى بعضهم يوم التقى الجمعان."],"attitude":["Reconnaître le faux pas et le pardon mentionnés par Allah.","الإقرار بالزلل والعفو المذكورين في الآية."]}],[3,175,175,"Se laisser intimider par les partisans du Diable, comme le verset le décrit. Ne pas craindre ces adversaires mais craindre Allah, selon la condition de foi énoncée.","الانقياد إلى التخويف بأولياء الشيطان كما جاء في الآية. عدم الخوف منهم وخوف الله إن كانوا مؤمنين.",null,{"mode":"prevention","titre":["Orienter sa crainte","تصحيح وجهة الخوف"],"erreur":["Se laisser intimider par les partisans du Diable, comme le verset le décrit.","الانقياد إلى التخويف بأولياء الشيطان كما جاء في الآية."],"attitude":["Ne pas craindre ces adversaires mais craindre Allah, selon la condition de foi énoncée.","عدم الخوف منهم وخوف الله إن كانوا مؤمنين."]}],[4,59,59,"Laisser un désaccord sans le référer au principe indiqué. En cas de litige, revenir à Allah et au Messager.","ترك التنازع دون الرجوع إلى المرجع المبين. رد التنازع إلى الله والرسول.",null,{"mode":"prevention","titre":["Résoudre un différend","رد التنازع إلى الوحي"],"erreur":["Laisser un désaccord sans le référer au principe indiqué.","ترك التنازع دون الرجوع إلى المرجع المبين."],"attitude":["En cas de litige, revenir à Allah et au Messager.","رد التنازع إلى الله والرسول."]}],[4,88,88,"Le verset interpelle deux factions au sujet des hypocrites. Reconnaître la mise au point du texte dans son contexte, sans juger arbitrairement la foi d’autrui.","تعاتب الآية الانقسام إلى فئتين في شأن المنافقين. فهم التوجيه في سياقه دون الحكم اعتباطًا على إيمان الآخرين.",null,{"mode":"correction","titre":["Se diviser sur une situation précise","الانقسام في موقف معين"],"erreur":["Le verset interpelle deux factions au sujet des hypocrites.","تعاتب الآية الانقسام إلى فئتين في شأن المنافقين."],"attitude":["Reconnaître la mise au point du texte dans son contexte, sans juger arbitrairement la foi d’autrui.","فهم التوجيه في سياقه دون الحكم اعتباطًا على إيمان الآخرين."]}],[8,1,1,"Faire de la répartition du butin une source de conflit. Craindre Allah, rétablir la concorde et obéir au Messager.","جعل الأنفال سببًا للتنازع. التقوى وإصلاح ذات البين وطاعة الرسول.",null,{"mode":"prevention","titre":["La concorde avant le butin","إصلاح ذات البين"],"erreur":["Faire de la répartition du butin une source de conflit.","جعل الأنفال سببًا للتنازع."],"attitude":["Craindre Allah, rétablir la concorde et obéir au Messager.","التقوى وإصلاح ذات البين وطاعة الرسول."]}],[8,46,46,"Se disputer au point de perdre courage et force. Obéir, préserver l’unité et patienter.","التنازع المؤدي إلى الفشل وذهاب الريح. الطاعة واجتناب التنازع والصبر.",null,{"mode":"prevention","titre":["Le coût du conflit interne","أثر التنازع"],"erreur":["Se disputer au point de perdre courage et force.","التنازع المؤدي إلى الفشل وذهاب الريح."],"attitude":["Obéir, préserver l’unité et patienter.","الطاعة واجتناب التنازع والصبر."]}],[8,67,68,"Le passage reproche la recherche des gains immédiats dans la situation des captifs. Prendre en compte la priorité de l’au-delà et la sagesse du commandement.","يعاتب النص إرادة عرض الدنيا في شأن الأسرى. مراعاة إرادة الآخرة وحكمة الأمر.",null,{"mode":"correction","titre":["Ne pas privilégier le gain immédiat","عدم تقديم عرض الدنيا"],"erreur":["Le passage reproche la recherche des gains immédiats dans la situation des captifs.","يعاتب النص إرادة عرض الدنيا في شأن الأسرى."],"attitude":["Prendre en compte la priorité de l’au-delà et la sagesse du commandement.","مراعاة إرادة الآخرة وحكمة الأمر."]}],[9,25,26,"À Hunayn, les croyants sont rappelés à leur confiance excessive dans leur nombre. Reconnaître que le nombre seul ne garantit pas le secours.","يذكر النص إعجاب المؤمنين بكثرتهم يوم حنين وأنها لم تغن عنهم. الإقرار بأن الكثرة وحدها لا تضمن النصر.",null,{"mode":"correction","titre":["La confiance au-delà du nombre","الثقة بالله لا بالكثرة"],"erreur":["À Hunayn, les croyants sont rappelés à leur confiance excessive dans leur nombre.","يذكر النص إعجاب المؤمنين بكثرتهم يوم حنين وأنها لم تغن عنهم."],"attitude":["Reconnaître que le nombre seul ne garantit pas le secours.","الإقرار بأن الكثرة وحدها لا تضمن النصر."]}],[9,38,39,"S’alourdir face à l’appel dans le contexte du départ évoqué. Ne pas préférer le confort passager à la responsabilité rappelée.","التثاقل عند الدعوة للنفير في السياق المذكور. عدم تقديم متاع الدنيا على الواجب المذكور.",null,{"mode":"correction","titre":["Le reproche de l’hésitation","عتاب التثاقل"],"erreur":["S’alourdir face à l’appel dans le contexte du départ évoqué.","التثاقل عند الدعوة للنفير في السياق المذكور."],"attitude":["Ne pas préférer le confort passager à la responsabilité rappelée.","عدم تقديم متاع الدنيا على الواجب المذكور."]}],[30,31,32,"Se diviser en factions satisfaites de ce qu’elles détiennent. Revenir à Allah, Le craindre et ne pas reproduire cette division.","تفريق الدين والتحزب والفرح بما لدى كل حزب. الإنابة إلى الله والتقوى واجتناب التفرق.",null,{"mode":"prevention","titre":["Ne pas fragmenter la religion","اجتناب التفرق في الدين"],"erreur":["Se diviser en factions satisfaites de ce qu’elles détiennent.","تفريق الدين والتحزب والفرح بما لدى كل حزب."],"attitude":["Revenir à Allah, Le craindre et ne pas reproduire cette division.","الإنابة إلى الله والتقوى واجتناب التفرق."]}],[49,9,10,"Laisser un conflit entre groupes de croyants sans recherche de justice. Rechercher une réconciliation équitable et préserver la fraternité.","ترك الاقتتال بين المؤمنين دون إصلاح عادل. الإصلاح بالعدل وحفظ الأخوة.",null,{"mode":"prevention","titre":["Réconcilier les croyants","الإصلاح بين المؤمنين"],"erreur":["Laisser un conflit entre groupes de croyants sans recherche de justice.","ترك الاقتتال بين المؤمنين دون إصلاح عادل."],"attitude":["Rechercher une réconciliation équitable et préserver la fraternité.","الإصلاح بالعدل وحفظ الأخوة."]}],[60,1,1,"Offrir secrètement son soutien à ceux dont le passage rappelle l’hostilité et l’expulsion. Respecter la mise en garde dans ce contexte précis.","إسرار المودة إلى من ذكر النص عداوتهم وإخراجهم الرسول والمؤمنين. التزام التحذير في سياقه المحدد.",null,{"mode":"prevention","titre":["La fidélité dans un contexte d’hostilité","الوفاء في سياق العداوة"],"erreur":["Offrir secrètement son soutien à ceux dont le passage rappelle l’hostilité et l’expulsion.","إسرار المودة إلى من ذكر النص عداوتهم وإخراجهم الرسول والمؤمنين."],"attitude":["Respecter la mise en garde dans ce contexte précis.","التزام التحذير في سياقه المحدد."]}]],"rectification",null,{"id":"rectification-e","kind":"rectification"}],["Consolation · Le Messager face au rejet","تسلية · تسلية الرسول عند التكذيب","Le texte reconnaît la peine du Messager, lui rappelle le secours divin ou l’invite à ne pas se consumer de tristesse.","اعتراف النص بحزن الرسول وتذكيره بعون الله ونهيه عن إهلاك نفسه حزنًا.",[[3,176,176,"Le rejet rapide de la foi. Le Messager est invité à ne pas s’en affliger : leur rejet ne nuit pas à Allah.","المسارعة في الكفر. نهي الرسول عن الحزن؛ فكفرهم لا يضر الله شيئًا.",null,{"titre":["Le refus ne nuit pas à Allah","الكفر لا يضر الله"],"epreuve":["Le rejet rapide de la foi.","المسارعة في الكفر."],"reconfort":["Le Messager est invité à ne pas s’en affliger : leur rejet ne nuit pas à Allah.","نهي الرسول عن الحزن؛ فكفرهم لا يضر الله شيئًا."],"mode":"adresse"}],[5,41,41,"La mécréance et les paroles sans foi sincère décrites dans le verset. Allah invite le Messager à ne pas s'en affliger.","الكفر والقول بغير إيمان صادق كما في الآية. ينهى الله رسوله عن الحزن عليهم.",null,{"titre":["Ne pas s’affliger du rejet","عدم الحزن على المسارعين في الكفر"],"epreuve":["La mécréance et les paroles sans foi sincère décrites dans le verset.","الكفر والقول بغير إيمان صادق كما في الآية."],"reconfort":["Allah invite le Messager à ne pas s'en affliger.","ينهى الله رسوله عن الحزن عليهم."],"mode":"adresse"}],[6,33,34,"Le Messager souffre des propos qui rejettent les signes d’Allah. Le texte rappelle le rejet subi par les messagers précédents et le secours qui leur est venu.","حزن الرسول من أقوال المكذبين بآيات الله. يذكر النص تكذيب الرسل السابقين وصبرهم حتى جاءهم نصر الله.",null,{"titre":["La peine reconnue","العلم بحزن الرسول"],"epreuve":["Le Messager souffre des propos qui rejettent les signes d’Allah.","حزن الرسول من أقوال المكذبين بآيات الله."],"reconfort":["Le texte rappelle le rejet subi par les messagers précédents et le secours qui leur est venu.","يذكر النص تكذيب الرسل السابقين وصبرهم حتى جاءهم نصر الله."],"mode":"adresse"}],[10,65,65,"Les paroles qui affligent le Messager. Toute la puissance appartient à Allah, qui entend et sait.","الأقوال التي تحزن الرسول. العزة لله جميعًا وهو السميع العليم.",null,{"titre":["La force appartient à Allah","العزة لله جميعًا"],"epreuve":["Les paroles qui affligent le Messager.","الأقوال التي تحزن الرسول."],"reconfort":["Toute la puissance appartient à Allah, qui entend et sait.","العزة لله جميعًا وهو السميع العليم."],"mode":"adresse"}],[15,88,88,"Le regard porté sur les jouissances des autres et la peine à leur sujet. Ne pas s’affliger à leur sujet et se montrer bienveillant envers les croyants.","النظر إلى متاع الآخرين والحزن عليهم. عدم الحزن عليهم وخفض الجناح للمؤمنين.",null,{"titre":["Ne pas se tourmenter pour eux","لا تحزن عليهم"],"epreuve":["Le regard porté sur les jouissances des autres et la peine à leur sujet.","النظر إلى متاع الآخرين والحزن عليهم."],"reconfort":["Ne pas s’affliger à leur sujet et se montrer bienveillant envers les croyants.","عدم الحزن عليهم وخفض الجناح للمؤمنين."],"mode":"adresse"}],[15,95,98,"Les railleries et les propos qui serrent la poitrine du Messager. Allah affirme qu’Il suffit face aux railleurs, et oriente vers la louange et la prosternation.","استهزاء المكذبين وأقوالهم التي تضيق صدر الرسول. الله يكفيه المستهزئين ويرشده إلى التسبيح والسجود.",null,{"titre":["Une poitrine oppressée","ضيق الصدر"],"epreuve":["Les railleries et les propos qui serrent la poitrine du Messager.","استهزاء المكذبين وأقوالهم التي تضيق صدر الرسول."],"reconfort":["Allah affirme qu’Il suffit face aux railleurs, et oriente vers la louange et la prosternation.","الله يكفيه المستهزئين ويرشده إلى التسبيح والسجود."],"mode":"adresse"}],[16,127,128,"La peine et l’angoisse face aux complots. L’endurance vient avec l’aide d’Allah, qui est avec les pieux et les bienfaisants.","الحزن والضيق من المكر. الصبر بالله وهو مع المتقين والمحسنين.",null,{"titre":["Endurance et soutien","الصبر ومعية الله"],"epreuve":["La peine et l’angoisse face aux complots.","الحزن والضيق من المكر."],"reconfort":["L’endurance vient avec l’aide d’Allah, qui est avec les pieux et les bienfaisants.","الصبر بالله وهو مع المتقين والمحسنين."],"mode":"adresse"}],[18,6,6,"L’extrême tristesse suscitée par leur refus de croire au message. La formulation interpelle le Messager sur le risque de se consumer de chagrin.","شدة الأسف على إعراضهم عن الإيمان بالحديث. يخاطب النص الرسول بشأن شدة الأسف حتى لا يهلك نفسه.",null,{"titre":["Ne pas se consumer de chagrin","لا تهلك نفسك حزنًا"],"epreuve":["L’extrême tristesse suscitée par leur refus de croire au message.","شدة الأسف على إعراضهم عن الإيمان بالحديث."],"reconfort":["La formulation interpelle le Messager sur le risque de se consumer de chagrin.","يخاطب النص الرسول بشأن شدة الأسف حتى لا يهلك نفسه."],"mode":"adresse"}],[20,2,3,"La charge de la révélation. Le Coran n’a pas été révélé pour rendre le Messager malheureux, mais comme rappel.","عبء تلقي الوحي. ما أُنزل القرآن ليشقى الرسول بل تذكرة.",null,{"titre":["Un rappel, non une détresse","تذكرة لا شقاء"],"epreuve":["La charge de la révélation.","عبء تلقي الوحي."],"reconfort":["Le Coran n’a pas été révélé pour rendre le Messager malheureux, mais comme rappel.","ما أُنزل القرآن ليشقى الرسول بل تذكرة."],"mode":"adresse"}],[26,3,3,"La tristesse devant le refus de croire. Le texte attire l’attention sur le risque de se consumer pour leur refus.","الحزن على عدم إيمانهم. ينبّه النص إلى خطر إهلاك النفس أسفًا على عدم إيمانهم.",null,{"titre":["La douleur face à l’incrédulité","الأسف على عدم الإيمان"],"epreuve":["La tristesse devant le refus de croire.","الحزن على عدم إيمانهم."],"reconfort":["Le texte attire l’attention sur le risque de se consumer pour leur refus.","ينبّه النص إلى خطر إهلاك النفس أسفًا على عدم إيمانهم."],"mode":"adresse"}],[27,70,70,"Le rejet et les manœuvres des opposants. Allah invite le Messager à ne pas s’affliger ni être oppressé par leurs manœuvres.","الإعراض والمكر. ينهى الله رسوله عن الحزن والضيق مما يمكرون.",null,{"titre":["Ne pas s’angoisser de leurs complots","لا تكن في ضيق مما يمكرون"],"epreuve":["Le rejet et les manœuvres des opposants.","الإعراض والمكر."],"reconfort":["Allah invite le Messager à ne pas s’affliger ni être oppressé par leurs manœuvres.","ينهى الله رسوله عن الحزن والضيق مما يمكرون."],"mode":"adresse"}],[31,23,23,"Le rejet de la foi. Que ce rejet n’afflige pas le Messager : Allah connaît leurs cœurs et leur retour est vers Lui.","الكفر. لا يحزن الرسول كفرهم؛ فمرجعهم إلى الله وهو عليم بذات الصدور.",null,{"titre":["Le retour appartient à Allah","إلى الله المرجع"],"epreuve":["Le rejet de la foi.","الكفر."],"reconfort":["Que ce rejet n’afflige pas le Messager : Allah connaît leurs cœurs et leur retour est vers Lui.","لا يحزن الرسول كفرهم؛ فمرجعهم إلى الله وهو عليم بذات الصدور."],"mode":"adresse"}],[35,8,8,"Ceux qui considèrent leur mauvaise action comme bonne. La guidance appartient à Allah ; le Messager n’a pas à se consumer de regret pour eux.","من زُيّن له سوء عمله فرآه حسنًا. الهداية بيد الله فلا تذهب نفس الرسول عليهم حسرات.",null,{"titre":["La peine pour ceux qui s’égarent","الحسرات على الضالين"],"epreuve":["Ceux qui considèrent leur mauvaise action comme bonne.","من زُيّن له سوء عمله فرآه حسنًا."],"reconfort":["La guidance appartient à Allah ; le Messager n’a pas à se consumer de regret pour eux.","الهداية بيد الله فلا تذهب نفس الرسول عليهم حسرات."],"mode":"adresse"}],[36,76,76,"Les propos qui affligent le Messager. Il est invité à ne pas s’affliger : Allah sait ce qu’ils cachent et révèlent.","الأقوال التي تحزن الرسول. ينهاه الله عن الحزن ويعلم ما يسرون وما يعلنون.",null,{"titre":["Allah connaît leurs paroles","الله يعلم السر والعلن"],"epreuve":["Les propos qui affligent le Messager.","الأقوال التي تحزن الرسول."],"reconfort":["Il est invité à ne pas s’affliger : Allah sait ce qu’ils cachent et révèlent.","ينهاه الله عن الحزن ويعلم ما يسرون وما يعلنون."],"mode":"adresse"}],[40,55,55,"L’endurance demandée au Messager. La vérité de la promesse divine accompagne l’invitation à patienter, demander pardon et glorifier Allah.","الصبر المطلوب من الرسول. صدق وعد الله مع الأمر بالصبر والاستغفار والتسبيح.",null,{"titre":["La promesse est vraie","وعد الله حق"],"epreuve":["L’endurance demandée au Messager.","الصبر المطلوب من الرسول."],"reconfort":["La vérité de la promesse divine accompagne l’invitation à patienter, demander pardon et glorifier Allah.","صدق وعد الله مع الأمر بالصبر والاستغفار والتسبيح."],"mode":"adresse"}],[40,77,77,"La question de voir ou non l’issue annoncée. Allah rappelle la vérité de Sa promesse et le retour des hommes vers Lui.","مسألة رؤية ما وُعد به المكذبون أو عدم رؤيته. يذكّر الله بصدق وعده وبأنهم إليه يرجعون.",null,{"titre":["Le jugement n’appartient pas au Messager","إلى الله المرجع"],"epreuve":["La question de voir ou non l’issue annoncée.","مسألة رؤية ما وُعد به المكذبون أو عدم رؤيته."],"reconfort":["Allah rappelle la vérité de Sa promesse et le retour des hommes vers Lui.","يذكّر الله بصدق وعده وبأنهم إليه يرجعون."],"mode":"adresse"}],[52,48,49,"L’attente patiente du jugement divin. Allah assure au Messager qu’il est sous Son regard et l’invite à Le glorifier.","الصبر لحكم الله. يطَمئن الله رسوله بأنه بأعينه ويأمره بالتسبيح.",null,{"titre":["Sous le regard d’Allah","بأعين الله"],"epreuve":["L’attente patiente du jugement divin.","الصبر لحكم الله."],"reconfort":["Allah assure au Messager qu’il est sous Son regard et l’invite à Le glorifier.","يطَمئن الله رسوله بأنه بأعينه ويأمره بالتسبيح."],"mode":"adresse"}],[73,10,11,"Les paroles de ceux qui démentent. Endurer, s’éloigner avec dignité et laisser à Allah le jugement des démenteurs.","أقوال المكذبين. الصبر والهجر الجميل وترك أمر المكذبين لله.",null,{"titre":["Se détourner avec dignité","الهجر الجميل"],"epreuve":["Les paroles de ceux qui démentent.","أقوال المكذبين."],"reconfort":["Endurer, s’éloigner avec dignité et laisser à Allah le jugement des démenteurs.","الصبر والهجر الجميل وترك أمر المكذبين لله."],"mode":"adresse"}],[93,3,8,"La question de l’abandon et le rappel de la vulnérabilité passée. Allah nie l’abandon et rappelle Ses bienfaits, tout en annonçant de nouvelles faveurs.","نفي التوديع وتذكير بحال الضعف السابق. ينفي الله التوديع والقلى ويذكّر بنعمه ويبشّر بعطائه.",null,{"titre":["Ton Seigneur ne t’a pas abandonné","ما ودعك ربك"],"epreuve":["La question de l’abandon et le rappel de la vulnérabilité passée.","نفي التوديع وتذكير بحال الضعف السابق."],"reconfort":["Allah nie l’abandon et rappelle Ses bienfaits, tout en annonçant de nouvelles faveurs.","ينفي الله التوديع والقلى ويذكّر بنعمه ويبشّر بعطائه."],"mode":"adresse"}],[94,1,6,"Le fardeau rappelé au Messager. Allah rappelle le soulagement accordé et répète qu’avec la difficulté vient la facilité.","الوزر الذي أنقض ظهر الرسول. يذكّر الله برفع الوزر ويكرر أن مع العسر يسرًا.",null,{"titre":["Avec la difficulté, la facilité","مع العسر يسرًا"],"epreuve":["Le fardeau rappelé au Messager.","الوزر الذي أنقض ظهر الرسول."],"reconfort":["Allah rappelle le soulagement accordé et répète qu’avec la difficulté vient la facilité.","يذكّر الله برفع الوزر ويكرر أن مع العسر يسرًا."],"mode":"adresse"}],[108,1,3,"L’existence de celui qui hait le Messager. Allah rappelle le don du Kawthar et renverse le jugement porté contre le Messager.","وجود شانئ الرسول. يذكّر الله بعطاء الكوثر ويبيّن أن شانئ الرسول هو الأبتر.",null,{"titre":["Une faveur face à l’hostilité","العطاء في مقابل الشنآن"],"epreuve":["L’existence de celui qui hait le Messager.","وجود شانئ الرسول."],"reconfort":["Allah rappelle le don du Kawthar et renverse le jugement porté contre le Messager.","يذكّر الله بعطاء الكوثر ويبيّن أن شانئ الرسول هو الأبتر."],"mode":"adresse"}]],"consolation",null,{"id":"consolation-rejet","kind":"consolation"}],["Consolation · Apaisement et confiance dans l’épreuve","تسلية · السكينة والتوكل عند الابتلاء","Le secours, l’endurance, la sérénité et la confiance en Allah dans des situations de peur, de perte ou d’adversité.","العون والصبر والسكينة والتوكل على الله عند الخوف أو المصيبة.",[[2,153,157,"La peur, la faim, la perte et le deuil sont mentionnés. L’aide est recherchée dans la patience et la prière ; une miséricorde est annoncée aux endurants.","ذكر الخوف والجوع والنقص والموت. الاستعانة بالصبر والصلاة والبشارة بالرحمة للصابرين.",null,{"titre":["L’endurance dans l’épreuve","الصبر عند الابتلاء"],"epreuve":["La peur, la faim, la perte et le deuil sont mentionnés.","ذكر الخوف والجوع والنقص والموت."],"reconfort":["L’aide est recherchée dans la patience et la prière ; une miséricorde est annoncée aux endurants.","الاستعانة بالصبر والصلاة والبشارة بالرحمة للصابرين."],"mode":"soutien"}],[3,120,120,"L’hostilité décrite à l’égard des croyants. Dans ce contexte, l’endurance et la piété sont les conditions de la protection annoncée.","العداوة المذكورة تجاه المؤمنين. في هذا السياق الصبر والتقوى شرطان للحماية المذكورة.",null,{"titre":["Patience face aux manœuvres","الصبر أمام الكيد"],"epreuve":["L’hostilité décrite à l’égard des croyants.","العداوة المذكورة تجاه المؤمنين."],"reconfort":["Dans ce contexte, l’endurance et la piété sont les conditions de la protection annoncée.","في هذا السياق الصبر والتقوى شرطان للحماية المذكورة."],"mode":"soutien"}],[3,124,126,"Le besoin de secours face aux adversaires. L’annonce du renfort rassure les cœurs ; la victoire ne vient que d’Allah.","الحاجة إلى العون أمام الخصوم. البشارة بالمدد تطمئن القلوب والنصر من عند الله.",null,{"titre":["Des cœurs rassurés","طمأنينة القلوب"],"epreuve":["Le besoin de secours face aux adversaires.","الحاجة إلى العون أمام الخصوم."],"reconfort":["L’annonce du renfort rassure les cœurs ; la victoire ne vient que d’Allah.","البشارة بالمدد تطمئن القلوب والنصر من عند الله."],"mode":"soutien"}],[3,139,140,"Les blessures et le revers subis par les croyants. Allah invite à ne pas faiblir ni s’affliger et rappelle l’alternance des jours.","الجراح وما أصاب المؤمنين من نكسة. ينهى الله عن الوهن والحزن ويذكّر بمداولة الأيام.",null,{"titre":["Ne pas faiblir après la blessure","لا تهنوا ولا تحزنوا"],"epreuve":["Les blessures et le revers subis par les croyants.","الجراح وما أصاب المؤمنين من نكسة."],"reconfort":["Allah invite à ne pas faiblir ni s’affliger et rappelle l’alternance des jours.","ينهى الله عن الوهن والحزن ويذكّر بمداولة الأيام."],"mode":"soutien"}],[3,154,154,"L’angoisse et les inquiétudes après l’épreuve. Allah accorde une sécurité sous forme de sommeil à une partie des croyants ; le verset distingue l’attitude d’un autre groupe.","الغم والقلق بعد الابتلاء. ينزل الله أمنة نعاسًا على طائفة ويبيّن حال طائفة أخرى.",null,{"titre":["La tranquillité après l’angoisse","أمنة بعد الغم"],"epreuve":["L’angoisse et les inquiétudes après l’épreuve.","الغم والقلق بعد الابتلاء."],"reconfort":["Allah accorde une sécurité sous forme de sommeil à une partie des croyants ; le verset distingue l’attitude d’un autre groupe.","ينزل الله أمنة نعاسًا على طائفة ويبيّن حال طائفة أخرى."],"mode":"soutien"}],[3,160,160,"La possibilité d’être secouru ou abandonné. Les croyants sont invités à placer leur confiance en Allah.","احتمال النصر أو الخذلان. يُدعى المؤمنون إلى التوكل على الله.",null,{"titre":["Le véritable secours","النصر من عند الله"],"epreuve":["La possibilité d’être secouru ou abandonné.","احتمال النصر أو الخذلان."],"reconfort":["Les croyants sont invités à placer leur confiance en Allah.","يُدعى المؤمنون إلى التوكل على الله."],"mode":"soutien"}],[3,173,175,"L’intimidation et la peur suscitée par les adversaires. Le récit enseigne la confiance en Allah et la correction de la crainte envers les adversaires.","التخويف من تجمع الخصوم. يبيّن المقطع التوكل على الله وتصحيح الخوف من الخصوم.",null,{"titre":["Allah nous suffit","حسبنا الله"],"epreuve":["L’intimidation et la peur suscitée par les adversaires.","التخويف من تجمع الخصوم."],"reconfort":["Le récit enseigne la confiance en Allah et la correction de la crainte envers les adversaires.","يبيّن المقطع التوكل على الله وتصحيح الخوف من الخصوم."],"mode":"soutien"}],[8,9,11,"L’appel au secours dans une situation difficile. Le secours annoncé rassure les cœurs ; le sommeil et la pluie sont rappelés comme marques de soutien.","الاستغاثة بالله في الشدة. البشارة بالمدد تطمئن القلوب ويُذكر النعاس والمطر من وجوه العون.",null,{"titre":["Réponse à la demande de secours","الاستجابة للاستغاثة"],"epreuve":["L’appel au secours dans une situation difficile.","الاستغاثة بالله في الشدة."],"reconfort":["Le secours annoncé rassure les cœurs ; le sommeil et la pluie sont rappelés comme marques de soutien.","البشارة بالمدد تطمئن القلوب ويُذكر النعاس والمطر من وجوه العون."],"mode":"soutien"}],[9,26,26,"Le revers évoqué au verset précédent (9:25). Allah fait descendre Sa sérénité sur le Messager et les croyants.","ما وقع من شدة في الآية السابقة 9:25. ينزل الله سكينته على رسوله وعلى المؤمنين.",null,{"titre":["La sakîna après le revers","السكينة بعد الشدة"],"epreuve":["Le revers évoqué au verset précédent (9:25).","ما وقع من شدة في الآية السابقة 9:25."],"reconfort":["Allah fait descendre Sa sérénité sur le Messager et les croyants.","ينزل الله سكينته على رسوله وعلى المؤمنين."],"mode":"soutien"}],[9,40,40,"Dans le récit de la grotte, le Messager et son compagnon sont menacés. Le Messager rassure son compagnon ; Allah rapporte Son secours et la descente de Sa sérénité, sans préciser ici le bénéficiaire du pronom.","في خبر الغار كان الرسول وصاحبه في شدة. يطمئن الرسول صاحبه ويذكر الله تأييده وإنزال سكينته دون تعيين مرجع الضمير هنا.",null,{"titre":["Allah est avec nous","إن الله معنا"],"epreuve":["Dans le récit de la grotte, le Messager et son compagnon sont menacés.","في خبر الغار كان الرسول وصاحبه في شدة."],"reconfort":["Le Messager rassure son compagnon ; Allah rapporte Son secours et la descente de Sa sérénité, sans préciser ici le bénéficiaire du pronom.","يطمئن الرسول صاحبه ويذكر الله تأييده وإنزال سكينته دون تعيين مرجع الضمير هنا."],"mode":"soutien"}],[9,51,51,"Ce qui peut atteindre les croyants. Le Messager est invité à dire que leur sort relève du décret d’Allah, leur Protecteur.","ما قد يصيب المؤمنين. يؤمر الرسول ببيان أن ما يصيبهم مما كتب الله وهو مولاهم.",null,{"titre":["S’en remettre à Allah","التوكل على الله"],"epreuve":["Ce qui peut atteindre les croyants.","ما قد يصيب المؤمنين."],"reconfort":["Le Messager est invité à dire que leur sort relève du décret d’Allah, leur Protecteur.","يؤمر الرسول ببيان أن ما يصيبهم مما كتب الله وهو مولاهم."],"mode":"soutien"}],[13,28,28,"Le besoin d’apaisement intérieur. Le texte relie la tranquillité des cœurs des croyants au rappel d’Allah.","الحاجة إلى الطمأنينة. يربط النص طمأنينة قلوب المؤمنين بذكر الله.",null,{"titre":["Le cœur apaisé par le rappel","طمأنينة القلوب بالذكر"],"epreuve":["Le besoin d’apaisement intérieur.","الحاجة إلى الطمأنينة."],"reconfort":["Le texte relie la tranquillité des cœurs des croyants au rappel d’Allah.","يربط النص طمأنينة قلوب المؤمنين بذكر الله."],"mode":"soutien"}],[48,4,4,"Le besoin de fermeté intérieure. Allah fait descendre la sérénité dans les cœurs des croyants afin d’accroître leur foi.","الحاجة إلى الثبات. ينزل الله السكينة في قلوب المؤمنين ليزدادوا إيمانًا.",null,{"titre":["La sérénité et la foi","السكينة وزيادة الإيمان"],"epreuve":["Le besoin de fermeté intérieure.","الحاجة إلى الثبات."],"reconfort":["Allah fait descendre la sérénité dans les cœurs des croyants afin d’accroître leur foi.","ينزل الله السكينة في قلوب المؤمنين ليزدادوا إيمانًا."],"mode":"soutien"}],[48,18,18,"Le serment d’allégeance sous l’arbre. Allah connaît les cœurs, agrée les croyants et fait descendre la sérénité sur eux.","البيعة تحت الشجرة. يعلم الله ما في قلوبهم ويرضى عن المؤمنين وينزل السكينة عليهم.",null,{"titre":["La sérénité sous l’arbre","السكينة عند البيعة"],"epreuve":["Le serment d’allégeance sous l’arbre.","البيعة تحت الشجرة."],"reconfort":["Allah connaît les cœurs, agrée les croyants et fait descendre la sérénité sur eux.","يعلم الله ما في قلوبهم ويرضى عن المؤمنين وينزل السكينة عليهم."],"mode":"soutien"}],[48,26,26,"La fureur de l’ignorance décrite dans le verset. Allah fait descendre Sa sérénité sur le Messager et les croyants.","حمية الجاهلية المذكورة في الآية. ينزل الله سكينته على رسوله وعلى المؤمنين.",null,{"titre":["La sérénité face à la fureur","السكينة أمام الحمية"],"epreuve":["La fureur de l’ignorance décrite dans le verset.","حمية الجاهلية المذكورة في الآية."],"reconfort":["Allah fait descendre Sa sérénité sur le Messager et les croyants.","ينزل الله سكينته على رسوله وعلى المؤمنين."],"mode":"soutien"}],[57,22,23,"L’épreuve de la perte ou l’exaltation liée aux biens reçus. Le rappel du décret divin enseigne la mesure ; il ne condamne pas toute émotion humaine.","الأسى على الفوات والفرح المتعالي بالعطاء. التذكير بالقدر يرشد إلى الاعتدال ولا يعني ذم كل شعور إنساني.",null,{"titre":["Le regard sur les pertes et les dons","النظر إلى الفوات والعطاء"],"epreuve":["L’épreuve de la perte ou l’exaltation liée aux biens reçus.","الأسى على الفوات والفرح المتعالي بالعطاء."],"reconfort":["Le rappel du décret divin enseigne la mesure ; il ne condamne pas toute émotion humaine.","التذكير بالقدر يرشد إلى الاعتدال ولا يعني ذم كل شعور إنساني."],"mode":"soutien"}],[58,10,10,"Les conversations secrètes qui cherchent à attrister les croyants. Elles ne peuvent nuire sans la permission d’Allah ; confiance en Lui.","النجوى لإحزان المؤمنين. لا تضر إلا بإذن الله وعلى الله يتوكل المؤمنون.",null,{"titre":["L’intimidation par les conciliabules","الحزن من النجوى"],"epreuve":["Les conversations secrètes qui cherchent à attrister les croyants.","النجوى لإحزان المؤمنين."],"reconfort":["Elles ne peuvent nuire sans la permission d’Allah ; confiance en Lui.","لا تضر إلا بإذن الله وعلى الله يتوكل المؤمنون."],"mode":"soutien"}],[64,11,11,"Une adversité qui atteint l’être humain. Allah guide le cœur de celui qui croit en Lui.","مصيبة تصيب الإنسان. من يؤمن بالله يهد قلبه.",null,{"titre":["Le cœur guidé dans le malheur","هداية القلب عند المصيبة"],"epreuve":["Une adversité qui atteint l’être humain.","مصيبة تصيب الإنسان."],"reconfort":["Allah guide le cœur de celui qui croit en Lui.","من يؤمن بالله يهد قلبه."],"mode":"soutien"}],[65,2,3,"Dans le contexte des règles de séparation conjugale, la perspective d’une difficulté. Une issue est promise à celui qui craint Allah ; la confiance en Lui est enseignée, sans échéance ni résultat matériel fixé.","في سياق أحكام الطلاق وما قد يصاحبه من ضيق. وعد المتقي بالمخرج والإرشاد إلى التوكل دون تحديد زمن أو مقدار مادي.",null,{"titre":["Une issue et la confiance","المخرج والتوكل"],"epreuve":["Dans le contexte des règles de séparation conjugale, la perspective d’une difficulté.","في سياق أحكام الطلاق وما قد يصاحبه من ضيق."],"reconfort":["Une issue est promise à celui qui craint Allah ; la confiance en Lui est enseignée, sans échéance ni résultat matériel fixé.","وعد المتقي بالمخرج والإرشاد إلى التوكل دون تحديد زمن أو مقدار مادي."],"mode":"soutien"}],[65,7,7,"Les obligations de dépense selon les moyens, dans le contexte familial. Allah n’impose que selon ce qu’Il a donné et annonce une aisance après la gêne.","الإنفاق بحسب الوسع في سياق أحكام الأسرة. لا يكلف الله نفسًا إلا ما آتاها ويجعل بعد عسر يسرًا.",null,{"titre":["L’aisance après la gêne","يسر بعد عسر"],"epreuve":["Les obligations de dépense selon les moyens, dans le contexte familial.","الإنفاق بحسب الوسع في سياق أحكام الأسرة."],"reconfort":["Allah n’impose que selon ce qu’Il a donné et annonce une aisance après la gêne.","لا يكلف الله نفسًا إلا ما آتاها ويجعل بعد عسر يسرًا."],"mode":"soutien"}]],"consolation",null,{"id":"consolation-epreuve","kind":"consolation"}],["Consolation · Réconfort dans les récits","تسلية · التطمين في القصص القرآني","Des paroles rassurantes ou un secours explicitement rapportés dans les récits. Le locuteur est précisé lorsqu’il est identifiable dans le texte.","أقوال تطمين أو عون مذكور صراحة في القصص مع بيان المتكلم حين يتضح من النص.",[[11,36,36,"Le refus persistant du peuple de Noé. Allah révèle à Noé qu’il ne doit pas s’affliger de leurs actes.","استمرار قوم نوح على عدم الإيمان. يوحي الله إلى نوح ألا يبتئس بما كانوا يفعلون.",null,{"titre":["Noé face au refus","تسلية نوح عند التكذيب"],"epreuve":["Le refus persistant du peuple de Noé.","استمرار قوم نوح على عدم الإيمان."],"reconfort":["Allah révèle à Noé qu’il ne doit pas s’affliger de leurs actes.","يوحي الله إلى نوح ألا يبتئس بما كانوا يفعلون."],"mode":"recit"}],[11,70,70,"La peur d’Abraham devant les visiteurs. Les envoyés lui disent de ne pas craindre et précisent leur mission.","خوف إبراهيم من الضيوف. يقول له المرسلون ألا يخاف ويبيّنون مهمتهم.",null,{"titre":["Abraham rassuré par les envoyés","تطمين إبراهيم من الرسل"],"epreuve":["La peur d’Abraham devant les visiteurs.","خوف إبراهيم من الضيوف."],"reconfort":["Les envoyés lui disent de ne pas craindre et précisent leur mission.","يقول له المرسلون ألا يخاف ويبيّنون مهمتهم."],"mode":"recit"}],[11,81,81,"Le danger qui menace Lot et ses hôtes. Les envoyés de son Seigneur lui assurent que ses adversaires ne pourront l’atteindre.","الخطر الذي يواجه لوطًا وضيوفه. يطمئنه رسل ربه أن خصومه لن يصلوا إليه.",null,{"titre":["Lot rassuré par les envoyés","تطمين لوط من الرسل"],"epreuve":["Le danger qui menace Lot et ses hôtes.","الخطر الذي يواجه لوطًا وضيوفه."],"reconfort":["Les envoyés de son Seigneur lui assurent que ses adversaires ne pourront l’atteindre.","يطمئنه رسل ربه أن خصومه لن يصلوا إليه."],"mode":"recit"}],[15,52,53,"Abraham exprime la peur devant ses visiteurs. Les visiteurs le rassurent et lui annoncent un garçon doué de savoir.","إبراهيم يعبّر عن وجله من الضيوف. يطمئنه الضيوف ويبشرونه بغلام عليم.",null,{"titre":["Une peur suivie d’une annonce","الخوف ثم البشارة"],"epreuve":["Abraham exprime la peur devant ses visiteurs.","إبراهيم يعبّر عن وجله من الضيوف."],"reconfort":["Les visiteurs le rassurent et lui annoncent un garçon doué de savoir.","يطمئنه الضيوف ويبشرونه بغلام عليم."],"mode":"recit"}],[19,24,26,"Marie dans la détresse de l’accouchement (19:23). Une voix l’appelle à ne pas s’affliger ; le texte ne nomme pas ici le locuteur. Elle reçoit eau et nourriture.","شدة المخاض على مريم في الآية 19:23. يناديها من تحتها ألا تحزن، دون تسمية المنادي هنا، ويُذكر الماء والرطب.",null,{"titre":["Marie réconfortée","تطمين مريم"],"epreuve":["Marie dans la détresse de l’accouchement (19:23).","شدة المخاض على مريم في الآية 19:23."],"reconfort":["Une voix l’appelle à ne pas s’affliger ; le texte ne nomme pas ici le locuteur. Elle reçoit eau et nourriture.","يناديها من تحتها ألا تحزن، دون تسمية المنادي هنا، ويُذكر الماء والرطب."],"mode":"recit"}],[20,21,21,"Le signe du bâton qui se transforme (20:20). Allah lui dit de le saisir sans crainte et qu’Il le ramènera à son premier état.","آية تحول العصا في 20:20. يأمره الله بأخذها دون خوف ويعده بردها إلى سيرتها الأولى.",null,{"titre":["Moïse et le bâton","موسى والعصا"],"epreuve":["Le signe du bâton qui se transforme (20:20).","آية تحول العصا في 20:20."],"reconfort":["Allah lui dit de le saisir sans crainte et qu’Il le ramènera à son premier état.","يأمره الله بأخذها دون خوف ويعده بردها إلى سيرتها الأولى."],"mode":"recit"}],[20,40,40,"La séparation de Moïse et de sa mère, puis ses propres épreuves. Allah rappelle qu’Il l’a rendu à sa mère pour la réjouir et l’a sauvé de l’angoisse.","فراق موسى لأمه ثم ما أصابه من ابتلاءات. يذكّر الله برده إلى أمه لتقر عينها وبنجاته من الغم.",null,{"titre":["Moïse rendu à sa mère","رد موسى إلى أمه"],"epreuve":["La séparation de Moïse et de sa mère, puis ses propres épreuves.","فراق موسى لأمه ثم ما أصابه من ابتلاءات."],"reconfort":["Allah rappelle qu’Il l’a rendu à sa mère pour la réjouir et l’a sauvé de l’angoisse.","يذكّر الله برده إلى أمه لتقر عينها وبنجاته من الغم."],"mode":"recit"}],[20,45,46,"Moïse et Aaron expriment leur crainte de Pharaon. Allah leur répond qu’ils ne doivent pas craindre, car Il est avec eux, entend et voit.","موسى وهارون يخافان من فرعون. يطمئنهما الله أنه معهما يسمع ويرى.",null,{"titre":["J’entends et Je vois","أسمع وأرى"],"epreuve":["Moïse et Aaron expriment leur crainte de Pharaon.","موسى وهارون يخافان من فرعون."],"reconfort":["Allah leur répond qu’ils ne doivent pas craindre, car Il est avec eux, entend et voit.","يطمئنهما الله أنه معهما يسمع ويرى."],"mode":"recit"}],[20,67,68,"Moïse éprouve une peur intérieure. Allah lui dit de ne pas craindre et lui annonce qu’il aura le dessus.","أوجس موسى في نفسه خيفة. يقول الله له ألا يخاف ويبشره بأنه الأعلى.",null,{"titre":["Moïse au moment de la peur","تطمين موسى عند الخوف"],"epreuve":["Moïse éprouve une peur intérieure.","أوجس موسى في نفسه خيفة."],"reconfort":["Allah lui dit de ne pas craindre et lui annonce qu’il aura le dessus.","يقول الله له ألا يخاف ويبشره بأنه الأعلى."],"mode":"recit"}],[21,76,76,"La grande détresse de Noé et l’appel qu’il adresse à Allah. Allah exauce son appel et le sauve avec sa famille selon le récit.","الكرب العظيم ونداء نوح لله. يستجيب الله لندائه وينجيه وأهله كما ورد في القصة.",null,{"titre":["Le secours à Noé","نجاة نوح"],"epreuve":["La grande détresse de Noé et l’appel qu’il adresse à Allah.","الكرب العظيم ونداء نوح لله."],"reconfort":["Allah exauce son appel et le sauve avec sa famille selon le récit.","يستجيب الله لندائه وينجيه وأهله كما ورد في القصة."],"mode":"recit"}],[21,83,84,"Job invoque Allah dans le mal qui l’atteint. Allah répond à son appel et ôte son mal, par miséricorde.","أيوب ينادي ربه وقد مسه الضر. يستجيب الله له ويكشف ضره رحمةً منه.",null,{"titre":["La détresse de Job","ابتلاء أيوب"],"epreuve":["Job invoque Allah dans le mal qui l’atteint.","أيوب ينادي ربه وقد مسه الضر."],"reconfort":["Allah répond à son appel et ôte son mal, par miséricorde.","يستجيب الله له ويكشف ضره رحمةً منه."],"mode":"recit"}],[21,87,88,"Jonas invoque Allah dans les ténèbres en reconnaissant son injustice. Allah l’exauce et le délivre de l’angoisse ; le texte évoque le salut des croyants.","نداء يونس في الظلمات وإقراره بظلمه. يستجيب الله له وينجيه من الغم ويذكر نجاة المؤمنين.",null,{"titre":["Le secours à Jonas","نجاة يونس"],"epreuve":["Jonas invoque Allah dans les ténèbres en reconnaissant son injustice.","نداء يونس في الظلمات وإقراره بظلمه."],"reconfort":["Allah l’exauce et le délivre de l’angoisse ; le texte évoque le salut des croyants.","يستجيب الله له وينجيه من الغم ويذكر نجاة المؤمنين."],"mode":"recit"}],[26,14,15,"Moïse exprime sa crainte d’être tué. Allah écarte cette crainte et affirme qu’Il les accompagne et écoute.","موسى يخشى أن يقتلوه. يطمئنه الله ويؤكد أنه معهما مستمع.",null,{"titre":["Allah accompagne les deux envoyés","معية الله لموسى وهارون"],"epreuve":["Moïse exprime sa crainte d’être tué.","موسى يخشى أن يقتلوه."],"reconfort":["Allah écarte cette crainte et affirme qu’Il les accompagne et écoute.","يطمئنه الله ويؤكد أنه معهما مستمع."],"mode":"recit"}],[27,10,10,"Moïse prend peur en voyant le bâton bouger. Allah l’appelle à ne pas craindre en rappelant la sécurité des envoyés auprès de Lui.","خوف موسى من اهتزاز العصا. يناديه الله ألا يخاف فإن المرسلين لا يخافون لديه.",null,{"titre":["Ne crains pas, ô Moïse","يا موسى لا تخف"],"epreuve":["Moïse prend peur en voyant le bâton bouger.","خوف موسى من اهتزاز العصا."],"reconfort":["Allah l’appelle à ne pas craindre en rappelant la sécurité des envoyés auprès de Lui.","يناديه الله ألا يخاف فإن المرسلين لا يخافون لديه."],"mode":"recit"}],[28,7,7,"La crainte de la mère pour son enfant. Allah lui révèle de ne pas craindre ni s’affliger et lui promet de le lui rendre.","خوف أم موسى على ولدها. يوحي الله إليها ألا تخاف ولا تحزن ويعدها برده إليها.",null,{"titre":["La mère de Moïse rassurée","تطمين أم موسى"],"epreuve":["La crainte de la mère pour son enfant.","خوف أم موسى على ولدها."],"reconfort":["Allah lui révèle de ne pas craindre ni s’affliger et lui promet de le lui rendre.","يوحي الله إليها ألا تخاف ولا تحزن ويعدها برده إليها."],"mode":"recit"}],[28,13,13,"Le chagrin de la séparation. Allah rend Moïse à sa mère pour la réjouir et lui faire connaître la vérité de Sa promesse.","حزن الفراق. يرد الله موسى إلى أمه كي تقر عينها وتعلم أن وعده حق.",null,{"titre":["La promesse accomplie","تحقق الوعد"],"epreuve":["Le chagrin de la séparation.","حزن الفراق."],"reconfort":["Allah rend Moïse à sa mère pour la réjouir et lui faire connaître la vérité de Sa promesse.","يرد الله موسى إلى أمه كي تقر عينها وتعلم أن وعده حق."],"mode":"recit"}],[28,31,32,"La peur de Moïse devant le signe du bâton. Allah l’appelle à s’approcher en sécurité et lui donne des instructions face à sa frayeur.","خوف موسى عند آية العصا. يناديه الله أن أقبل ولا تخف ويرشده عند الرهب.",null,{"titre":["Approche sans crainte","أقبل ولا تخف"],"epreuve":["La peur de Moïse devant le signe du bâton.","خوف موسى عند آية العصا."],"reconfort":["Allah l’appelle à s’approcher en sécurité et lui donne des instructions face à sa frayeur.","يناديه الله أن أقبل ولا تخف ويرشده عند الرهب."],"mode":"recit"}],[28,34,35,"Moïse craint d’être traité de menteur. Allah lui annonce le soutien de son frère et donne aux deux des signes.","موسى يخشى أن يكذبوه. يعده الله بشد عضده بأخيه ويعطيهما سلطانًا بآياته.",null,{"titre":["Le soutien d’Aaron","العضد بهارون"],"epreuve":["Moïse craint d’être traité de menteur.","موسى يخشى أن يكذبوه."],"reconfort":["Allah lui annonce le soutien de son frère et donne aux deux des signes.","يعده الله بشد عضده بأخيه ويعطيهما سلطانًا بآياته."],"mode":"recit"}],[29,33,33,"Lot est affligé par l’arrivée des envoyés et son impuissance à les protéger. Les envoyés lui disent de ne craindre ni s’affliger et annoncent le sauvetage avec l’exception mentionnée.","ساء لوط بمجيء الرسل وضاق بهم ذرعًا. يقول له الرسل لا تخف ولا تحزن ويبشرونه بالنجاة مع الاستثناء المذكور.",null,{"titre":["Lot face à la détresse","تطمين لوط عند الضيق"],"epreuve":["Lot est affligé par l’arrivée des envoyés et son impuissance à les protéger.","ساء لوط بمجيء الرسل وضاق بهم ذرعًا."],"reconfort":["Les envoyés lui disent de ne craindre ni s’affliger et annoncent le sauvetage avec l’exception mentionnée.","يقول له الرسل لا تخف ولا تحزن ويبشرونه بالنجاة مع الاستثناء المذكور."],"mode":"recit"}],[37,76,76,"La grande détresse citée dans le récit de Noé. Allah rappelle qu’Il l’a sauvé avec sa famille.","الكرب العظيم في قصة نوح. يذكّر الله بنجاته وأهله.",null,{"titre":["Noé sauvé de l’angoisse","نجاة نوح من الكرب"],"epreuve":["La grande détresse citée dans le récit de Noé.","الكرب العظيم في قصة نوح."],"reconfort":["Allah rappelle qu’Il l’a sauvé avec sa famille.","يذكّر الله بنجاته وأهله."],"mode":"recit"}],[37,115,115,"La grande détresse du récit de Moïse et Aaron. Allah rappelle leur délivrance et celle de leur peuple.","الكرب العظيم في قصة موسى وهارون. يذكّر الله بنجاتهما وقومهما.",null,{"titre":["Moïse et Aaron délivrés","نجاة موسى وهارون"],"epreuve":["La grande détresse du récit de Moïse et Aaron.","الكرب العظيم في قصة موسى وهارون."],"reconfort":["Allah rappelle leur délivrance et celle de leur peuple.","يذكّر الله بنجاتهما وقومهما."],"mode":"recit"}],[51,28,28,"Abraham ressent de la peur. Les visiteurs le rassurent et lui annoncent un garçon doué de savoir.","إبراهيم يضمر خيفة. يطمئنه الضيوف ويبشرونه بغلام عليم.",null,{"titre":["Abraham et les visiteurs","إبراهيم والضيوف"],"epreuve":["Abraham ressent de la peur.","إبراهيم يضمر خيفة."],"reconfort":["Les visiteurs le rassurent et lui annoncent un garçon doué de savoir.","يطمئنه الضيوف ويبشرونه بغلام عليم."],"mode":"recit"}]],"consolation",null,{"id":"consolation-recit","kind":"consolation"}],["Consolation · Proximité, pardon et espérance","تسلية · القرب والمغفرة والرجاء","Le retour à Allah et le refus du désespoir. La miséricorde annoncée est lue avec les conditions et le contexte du passage.","الرجوع إلى الله وعدم اليأس من رحمته مع مراعاة شروط المقطع وسياقه.",[[2,186,186,"Le questionnement des serviteurs au sujet d’Allah et leur invocation. Allah affirme Sa proximité et Sa réponse à l’appel ; Il invite à Lui répondre et à croire.","سؤال العباد عن الله ودعاؤهم. يؤكد الله قربه وإجابته للداعي ويأمر بالاستجابة له والإيمان به.",null,{"titre":["Allah est proche","فإني قريب"],"epreuve":["Le questionnement des serviteurs au sujet d’Allah et leur invocation.","سؤال العباد عن الله ودعاؤهم."],"reconfort":["Allah affirme Sa proximité et Sa réponse à l’appel ; Il invite à Lui répondre et à croire.","يؤكد الله قربه وإجابته للداعي ويأمر بالاستجابة له والإيمان به."],"mode":"adresse"}],[39,53,54,"Les excès commis envers soi-même. Allah interdit le désespoir ; le verset suivant invite au repentir et à la soumission avant le châtiment.","الإسراف على النفس. ينهى الله عن القنوط وتدعو الآية التالية إلى الإنابة والإسلام قبل العذاب.",null,{"titre":["Ne pas désespérer de la miséricorde","لا تقنطوا من رحمة الله"],"epreuve":["Les excès commis envers soi-même.","الإسراف على النفس."],"reconfort":["Allah interdit le désespoir ; le verset suivant invite au repentir et à la soumission avant le châtiment.","ينهى الله عن القنوط وتدعو الآية التالية إلى الإنابة والإسلام قبل العذاب."],"mode":"adresse"}]],"consolation",null,{"id":"consolation-esperance","kind":"consolation"}],["Consolation · Promesses de sécurité et de joie","تسلية · البشارة بالأمن والفرح","Formules explicites de protection contre la crainte et la tristesse, ou annonce de l’accueil final. Respecter les destinataires et les conditions : elles ne signifient pas une absence de souffrance ici-bas.","صيغ صريحة للأمن من الخوف والحزن أو بشارة بالاستقبال في الآخرة، مع مراعاة المخاطبين والشروط؛ ولا تعني انتفاء المعاناة في الدنيا.",[[2,38,38,"La descente et l’annonce d’une guidance future. La sécurité et l’absence de tristesse sont promises à ceux qui suivent la guidance.","الهبوط والوعد بالهدى. وعد الأمن من الخوف والحزن لمن تبع الهدى.",null,{"titre":["Suivre la guidance","اتباع الهدى"],"epreuve":["La descente et l’annonce d’une guidance future.","الهبوط والوعد بالهدى."],"reconfort":["La sécurité et l’absence de tristesse sont promises à ceux qui suivent la guidance.","وعد الأمن من الخوف والحزن لمن تبع الهدى."],"mode":"promesse"}],[2,62,62,"Les communautés et les conditions énoncées dans le verset. La récompense, l’absence de crainte et de tristesse sont associées à la foi en Allah et au Jour dernier et aux bonnes œuvres.","الطوائف والشروط المذكورة في الآية. الأجر والأمن من الخوف والحزن لمن آمن بالله واليوم الآخر وعمل صالحًا.",null,{"titre":["Foi et œuvres bonnes","الإيمان والعمل الصالح"],"epreuve":["Les communautés et les conditions énoncées dans le verset.","الطوائف والشروط المذكورة في الآية."],"reconfort":["La récompense, l’absence de crainte et de tristesse sont associées à la foi en Allah et au Jour dernier et aux bonnes œuvres.","الأجر والأمن من الخوف والحزن لمن آمن بالله واليوم الآخر وعمل صالحًا."],"mode":"promesse"}],[2,112,112,"Le contexte des prétentions au salut (2:111). La récompense et la sécurité sont associées à la soumission à Allah et à la bienfaisance.","سياق دعاوى النجاة في الآية 2:111. الأجر والأمن مقرونان بإسلام الوجه لله والإحسان.",null,{"titre":["Soumission et bienfaisance","الإسلام والإحسان"],"epreuve":["Le contexte des prétentions au salut (2:111).","سياق دعاوى النجاة في الآية 2:111."],"reconfort":["La récompense et la sécurité sont associées à la soumission à Allah et à la bienfaisance.","الأجر والأمن مقرونان بإسلام الوجه لله والإحسان."],"mode":"promesse"}],[2,262,262,"Le don peut être suivi de reproches ou de torts. La promesse vise ceux qui donnent dans le sentier d’Allah sans rappel ni offense.","قد يتبع الإنفاق منّ أو أذى. البشارة لمن ينفق في سبيل الله دون منّ ولا أذى.",null,{"titre":["Donner sans tort","الإنفاق دون منّ ولا أذى"],"epreuve":["Le don peut être suivi de reproches ou de torts.","قد يتبع الإنفاق منّ أو أذى."],"reconfort":["La promesse vise ceux qui donnent dans le sentier d’Allah sans rappel ni offense.","البشارة لمن ينفق في سبيل الله دون منّ ولا أذى."],"mode":"promesse"}],[2,274,274,"Le don de jour comme de nuit, secret ou public. Leur récompense auprès d’Allah est accompagnée de l’assurance de ne craindre ni s’affliger.","الإنفاق بالليل والنهار سرًّا وعلانية. لهم أجرهم عند ربهم ولا خوف عليهم ولا هم يحزنون.",null,{"titre":["Donner en toute circonstance","الإنفاق سرًّا وعلانية"],"epreuve":["Le don de jour comme de nuit, secret ou public.","الإنفاق بالليل والنهار سرًّا وعلانية."],"reconfort":["Leur récompense auprès d’Allah est accompagnée de l’assurance de ne craindre ni s’affliger.","لهم أجرهم عند ربهم ولا خوف عليهم ولا هم يحزنون."],"mode":"promesse"}],[2,277,277,"Les actes de foi spécifiés dans le verset. La promesse concerne ceux qui croient, accomplissent les bonnes œuvres, la prière et l’aumône.","أعمال الإيمان المذكورة في الآية. البشارة لمن آمن وعمل صالحًا وأقام الصلاة وآتى الزكاة.",null,{"titre":["Foi, prière et aumône","الإيمان والصلاة والزكاة"],"epreuve":["Les actes de foi spécifiés dans le verset.","أعمال الإيمان المذكورة في الآية."],"reconfort":["La promesse concerne ceux qui croient, accomplissent les bonnes œuvres, la prière et l’aumône.","البشارة لمن آمن وعمل صالحًا وأقام الصلاة وآتى الزكاة."],"mode":"promesse"}],[3,170,170,"Le récit de ceux qui ont été tués dans le sentier d’Allah (3:169). Ils se réjouissent de la faveur reçue et de l’annonce pour ceux qui ne les ont pas encore rejoints.","ذكر الذين قتلوا في سبيل الله في 3:169. يفرحون بفضل الله ويستبشرون بالذين لم يلحقوا بهم.",null,{"titre":["La joie auprès d’Allah","الفرح بفضل الله"],"epreuve":["Le récit de ceux qui ont été tués dans le sentier d’Allah (3:169).","ذكر الذين قتلوا في سبيل الله في 3:169."],"reconfort":["Ils se réjouissent de la faveur reçue et de l’annonce pour ceux qui ne les ont pas encore rejoints.","يفرحون بفضل الله ويستبشرون بالذين لم يلحقوا بهم."],"mode":"promesse"}],[5,69,69,"Les communautés et les conditions nommées dans le verset. L’assurance vise ceux qui croient en Allah et au Jour dernier et accomplissent les bonnes œuvres.","الطوائف والشروط المذكورة في الآية. الأمن من الخوف والحزن لمن آمن بالله واليوم الآخر وعمل صالحًا.",null,{"titre":["La foi et le Jour dernier","الإيمان بالله واليوم الآخر"],"epreuve":["Les communautés et les conditions nommées dans le verset.","الطوائف والشروط المذكورة في الآية."],"reconfort":["L’assurance vise ceux qui croient en Allah et au Jour dernier et accomplissent les bonnes œuvres.","الأمن من الخوف والحزن لمن آمن بالله واليوم الآخر وعمل صالحًا."],"mode":"promesse"}],[6,48,48,"La mission des messagers : annoncer et avertir. L’assurance concerne ceux qui croient et se réforment.","إرسال الرسل مبشرين ومنذرين. وعد الأمن من الخوف والحزن لمن آمن وأصلح.",null,{"titre":["Croire et se réformer","الإيمان والإصلاح"],"epreuve":["La mission des messagers : annoncer et avertir.","إرسال الرسل مبشرين ومنذرين."],"reconfort":["L’assurance concerne ceux qui croient et se réforment.","وعد الأمن من الخوف والحزن لمن آمن وأصلح."],"mode":"promesse"}],[7,35,35,"L’adresse aux enfants d’Adam au sujet des messagers. L’assurance est liée à la piété et à la réforme.","خطاب بني آدم بشأن الرسل. البشارة بالأمن لمن اتقى وأصلح.",null,{"titre":["Piété et réforme","التقوى والإصلاح"],"epreuve":["L’adresse aux enfants d’Adam au sujet des messagers.","خطاب بني آدم بشأن الرسل."],"reconfort":["L’assurance est liée à la piété et à la réforme.","البشارة بالأمن لمن اتقى وأصلح."],"mode":"promesse"}],[7,49,49,"Le dialogue du jugement où certains doutaient de la miséricorde accordée à d’autres. L’invitation au Paradis écarte crainte et tristesse ; le texte ne nomme pas ici le locuteur.","خطاب يوم الحكم لمن حلفوا ألا تنال غيرهم رحمة الله. دعوة لدخول الجنة بلا خوف ولا حزن، دون تسمية المتكلم في هذه الآية.",null,{"titre":["Entrer au Paradis","دخول الجنة"],"epreuve":["Le dialogue du jugement où certains doutaient de la miséricorde accordée à d’autres.","خطاب يوم الحكم لمن حلفوا ألا تنال غيرهم رحمة الله."],"reconfort":["L’invitation au Paradis écarte crainte et tristesse ; le texte ne nomme pas ici le locuteur.","دعوة لدخول الجنة بلا خوف ولا حزن، دون تسمية المتكلم في هذه الآية."],"mode":"promesse"}],[10,62,64,"La condition énoncée : foi et piété. Le texte leur promet la sécurité et une bonne annonce ici-bas et dans l’au-delà.","الشرط المذكور: الإيمان والتقوى. يبشرهم النص بالأمن وبالبشرى في الدنيا والآخرة.",null,{"titre":["Les alliés d’Allah","أولياء الله"],"epreuve":["La condition énoncée : foi et piété.","الشرط المذكور: الإيمان والتقوى."],"reconfort":["Le texte leur promet la sécurité et une bonne annonce ici-bas et dans l’au-delà.","يبشرهم النص بالأمن وبالبشرى في الدنيا والآخرة."],"mode":"promesse"}],[21,103,103,"La grande terreur évoquée au sujet du Jour dernier. Les anges accueillent ceux visés par le passage en annonçant le jour promis.","الفزع الأكبر المذكور في سياق الآخرة. تتلقاهم الملائكة وتبشرهم باليوم الموعود.",null,{"titre":["L’accueil par les anges","استقبال الملائكة"],"epreuve":["La grande terreur évoquée au sujet du Jour dernier.","الفزع الأكبر المذكور في سياق الآخرة."],"reconfort":["Les anges accueillent ceux visés par le passage en annonçant le jour promis.","تتلقاهم الملائكة وتبشرهم باليوم الموعود."],"mode":"promesse"}],[39,61,61,"Le contexte du jugement et du salut. Allah annonce le salut des pieux, indemnes du mal et de la tristesse.","سياق الحكم والنجاة. يبشر الله المتقين بالنجاة من السوء والحزن.",null,{"titre":["La délivrance des pieux","نجاة المتقين"],"epreuve":["Le contexte du jugement et du salut.","سياق الحكم والنجاة."],"reconfort":["Allah annonce le salut des pieux, indemnes du mal et de la tristesse.","يبشر الله المتقين بالنجاة من السوء والحزن."],"mode":"promesse"}],[41,30,32,"La foi déclarée et la persévérance dans la droiture. Les anges rassurent ceux qui persévèrent et leur annoncent le Paradis.","الإقرار بأن الله ربهم ثم الاستقامة. تطمئن الملائكة المستقيمين وتبشرهم بالجنة.",null,{"titre":["L’annonce des anges","بشارة الملائكة"],"epreuve":["La foi déclarée et la persévérance dans la droiture.","الإقرار بأن الله ربهم ثم الاستقامة."],"reconfort":["Les anges rassurent ceux qui persévèrent et leur annoncent le Paradis.","تطمئن الملائكة المستقيمين وتبشرهم بالجنة."],"mode":"promesse"}],[43,68,70,"L’adresse aux serviteurs croyant aux signes et soumis à Allah. Le passage annonce, pour ce jour, l’absence de crainte et de tristesse et l’entrée au Paradis.","خطاب العباد الذين آمنوا بالآيات وكانوا مسلمين. ينفي الخطاب عنهم الخوف والحزن يومئذ ويدعوهم إلى دخول الجنة.",null,{"titre":["Nulle crainte aujourd’hui","لا خوف عليكم اليوم"],"epreuve":["L’adresse aux serviteurs croyant aux signes et soumis à Allah.","خطاب العباد الذين آمنوا بالآيات وكانوا مسلمين."],"reconfort":["Le passage annonce, pour ce jour, l’absence de crainte et de tristesse et l’entrée au Paradis.","ينفي الخطاب عنهم الخوف والحزن يومئذ ويدعوهم إلى دخول الجنة."],"mode":"promesse"}],[46,13,14,"La foi déclarée et la droiture qui la suit. La sécurité promise est suivie de l’annonce du Paradis en récompense des œuvres.","قول ربنا الله ثم الاستقامة. وعد الأمن من الخوف والحزن ثم دخول الجنة جزاء العمل.",null,{"titre":["Foi et constance","الإيمان والاستقامة"],"epreuve":["La foi déclarée et la droiture qui la suit.","قول ربنا الله ثم الاستقامة."],"reconfort":["La sécurité promise est suivie de l’annonce du Paradis en récompense des œuvres.","وعد الأمن من الخوف والحزن ثم دخول الجنة جزاء العمل."],"mode":"promesse"}],[89,27,30,"L’adresse à l’âme apaisée dans le contexte du jugement. Elle est invitée à retourner vers son Seigneur, satisfaite et agréée, et à entrer au Paradis.","خطاب النفس المطمئنة في سياق الآخرة. تُدعى للرجوع إلى ربها راضية مرضية ودخول جنته.",null,{"titre":["L’âme apaisée","النفس المطمئنة"],"epreuve":["L’adresse à l’âme apaisée dans le contexte du jugement.","خطاب النفس المطمئنة في سياق الآخرة."],"reconfort":["Elle est invitée à retourner vers son Seigneur, satisfaite et agréée, et à entrer au Paradis.","تُدعى للرجوع إلى ربها راضية مرضية ودخول جنته."],"mode":"promesse"}]],"consolation",null,{"id":"consolation-promesse","kind":"consolation"}]];
  const nomsEchos={"1":["Al-Fâtiha","الفاتحة"],"2":["Al-Baqara","البقرة"],"3":["Âl ʿImrân","آل عمران"],"4":["An-Nisâʾ","النساء"],"5":["Al-Mâʾida","المائدة"],"6":["Al-Anʿâm","الأنعام"],"7":["Al-Aʿrâf","الأعراف"],"8":["Al-Anfâl","الأنفال"],"9":["At-Tawba","التوبة"],"10":["Yûnus","يونس"],"11":["Hûd","هود"],"12":["Yûsuf","يوسف"],"13":["Ar-Raʿd","الرعد"],"14":["Ibrâhîm","إبراهيم"],"15":["Al-Ḥijr","الحجر"],"16":["An-Naḥl","النحل"],"17":["Al-Isrâʾ","الإسراء"],"18":["Al-Kahf","الكهف"],"19":["Maryam","مَرْيَم"],"20":["Ṭâ-Hâ","طه"],"21":["Al-Anbiyâʾ","الأنبياء"],"22":["Al-Ḥajj","الحج"],"23":["Al-Muʾminûn","المؤمنون"],"24":["An-Nûr","النور"],"25":["Al-Furqân","الفرقان"],"26":["Ash-Shuʿarâʾ","الشعراء"],"27":["An-Naml","النمل"],"28":["Al-Qaṣaṣ","القصص"],"29":["Al-ʿAnkabût","العنكبوت"],"30":["Ar-Rûm","الروم"],"31":["Luqmân","لقمان"],"32":["As-Sajda","السجدة"],"33":["Al-Aḥzâb","الأحزاب"],"34":["Sabaʾ","سبأ"],"35":["Fâṭir","فاطر"],"36":["Yâ-Sîn","يس"],"37":["Aṣ-Ṣâffât","الصافات"],"38":["Ṣâd","ص"],"39":["Az-Zumar","الزمر"],"40":["Ghâfir","غافر"],"41":["Fuṣṣilat","فصلت"],"42":["Ash-Shûrâ","الشورى"],"43":["Az-Zukhruf","الزخرف"],"44":["Ad-Dukhân","الدخان"],"45":["Al-Jâthiya","الجاثية"],"46":["Al-Aḥqâf","الأحقاف"],"47":["Muḥammad","محمد"],"48":["Al-Fatḥ","الفتح"],"49":["Al-Ḥujurât","الحجرات"],"50":["Qâf","قٓ"],"51":["Adh-Dhâriyât","الذاريات"],"52":["Aṭ-Ṭûr","الطور"],"53":["An-Najm","النجم"],"54":["Al-Qamar","القمر"],"55":["Ar-Raḥmân","الرحمن"],"56":["Al-Wâqiʿa","الواقعة"],"57":["Al-Ḥadîd","الحديد"],"58":["Al-Mujâdila","المجادلة"],"59":["Al-Ḥashr","الحشر"],"60":["Al-Mumtaḥana","الممتحنة"],"61":["Aṣ-Ṣaff","الصف"],"62":["Al-Jumuʿa","الجمعة"],"63":["Al-Munâfiqûn","المنافقون"],"64":["At-Taghâbun","التغابن"],"65":["Aṭ-Ṭalâq","الطلاق"],"66":["At-Taḥrîm","التحريم"],"67":["Al-Mulk","الملك"],"68":["Al-Qalam","القلم"],"69":["Al-Ḥâqqa","الحاقة"],"70":["Al-Maʿârij","المعارج"],"71":["Nûḥ","نوح"],"72":["Al-Jinn","الجن"],"73":["Al-Muzzammil","المزمل"],"74":["Al-Muddaththir","المدثر"],"75":["Al-Qiyâma","القيامة"],"76":["Al-Insân","الإنسان"],"77":["Al-Mursalât","المرسلات"],"78":["An-Nabaʾ","النبأ"],"79":["An-Nâziʿât","النازعات"],"80":["ʿAbasa","عبس"],"81":["At-Takwîr","التكوير"],"82":["Al-Infiṭâr","الانفطار"],"83":["Al-Muṭaffifîn","المطففين"],"84":["Al-Inshiqâq","الانشقاق"],"85":["Al-Burûj","البروج"],"86":["Aṭ-Ṭâriq","الطارق"],"87":["Al-Aʿlâ","الأعلى"],"88":["Al-Ghâshiya","الغاشية"],"89":["Al-Fajr","الفجر"],"90":["Al-Balad","البلد"],"91":["Ash-Shams","الشمس"],"92":["Al-Layl","الليل"],"93":["Aḍ-Ḍuḥâ","الضحى"],"94":["Ash-Sharḥ","الشرح"],"95":["At-Tîn","التين"],"96":["Al-ʿAlaq","العلق"],"97":["Al-Qadr","القدر"],"98":["Al-Bayyina","البينة"],"99":["Az-Zalzala","الزلزلة"],"100":["Al-ʿÂdiyât","العاديات"],"101":["Al-Qâriʿa","القارعة"],"102":["At-Takâthur","التكاثر"],"103":["Al-ʿAsr","العصر"],"104":["Al-Humaza","الهمزة"],"105":["Al-Fîl","الفيل"],"106":["Quraych","قريش"],"107":["Al-Mâʿûn","الماعون"],"108":["Al-Kawthar","الكوثر"],"109":["Al-Kâfirûn","الكافرون"],"110":["An-Naṣr","النصر"],"111":["Al-Masad","المسد"],"112":["Al-Ikhlâṣ","الإخلاص"],"113":["Al-Falaq","الفلق"],"114":["An-Nâs","الناس"]};
  const racineEchos=new URL("../",document.currentScript.src);
  let chargementEchos;
  function echosPour(s,v,p){
    if(!s||!v||self.CADRE||self!==top||self.tesbihLecture||self.dialogueRepere)return [];
    const a=p?p[0]:Number(v),b=p?p[1]:Number(v);
    return echosCoraniques.flatMap(g=>{
      const source=r=>r[0]===Number(s)&&r[1]<=b&&r[2]>=a;
      const src=g[4].filter(source), autres=g[4].filter(r=>!source(r));
      return src.length&&autres.length?[{g,src,autres}]:[];
    });
  }
  function chargerCadreEchos(){
    if(self.CarteCadre&&self.SOURATES)return Promise.resolve();
    if(!chargementEchos){
      const script=f=>new Promise((ok,ko)=>{const el=document.createElement("script");el.src=new URL(f,racineEchos).href;el.onload=ok;el.onerror=()=>{el.remove();ko(new Error(f))};document.head.append(el)});
      chargementEchos=(self.SOURATES?Promise.resolve():script("sourates.js")).then(()=>self.CarteCadre?null:script("assets/carte-cadre.js")).catch(e=>{chargementEchos=null;throw e});
    }
    return chargementEchos;
  }
  function sectionEchos(matches,ouverte=false){
    if(!matches.length)return null;
    const d=document.createElement("details"); d.className="echos-coraniques";d.open=ouverte;d.dataset.sansSwipe="";
    d.lang=langueRepere()?"ar":"fr";d.dir=langueRepere()?"rtl":"ltr";
    const t=(fr,ar)=>texteRepere(fr,ar);
    const el=(tag,txt,cls)=>{const n=document.createElement(tag);if(txt)n.textContent=txt;if(cls)n.className=cls;return n};
    const summary=el("summary",t("Échos coraniques","أصداء قرآنية"));d.append(summary);
    const corps=el("div",null,"echos-corps");d.append(corps);
    const status=el("p",null,"echos-status");status.setAttribute("role","status");status.hidden=true;
    const contenu=el("div",null,"echos-contenu");
    if(matches.length>1){
      const select=el("select",null,"echos-select");select.setAttribute("aria-label",t("Choisir un rapprochement","اختر وجه الترابط"));
      matches.forEach(({g},i)=>{const op=el("option",t(g[0],g[1]));op.value=String(i);select.append(op)});
      select.addEventListener("change",()=>afficher(Number(select.value)));corps.append(select);
    }
    corps.append(contenu,status);
    function afficher(index){
      const {g,src,autres}=matches[index];contenu.replaceChildren();status.hidden=true;
      if(matches.length===1)contenu.append(el("h3",t(g[0],g[1])));
      contenu.append(el("p",t(g[2],g[3]),"echos-explication"));
      const origine=el("p",null,"echos-origine");
      origine.append(el("strong",t("Ici : ","هنا: ")),document.createTextNode(src.map(r=>t(r[3],r[4])).join(" ")));contenu.append(origine);
      const liste=el("div",null,"echos-liste");contenu.append(liste);
      function ligne(r){
        const [s,a,b,fr,ar]=r, nom=nomsEchos[s],ref=s+":"+a+(a===b?"":"–"+b);
        const lien=el("button",null,"echos-lien");lien.type="button";
        const info=el("span",null,"echos-info"),title=el("strong",t(nom[0],nom[1])),sub=el("span",t(fr,ar),"echos-angle"),no=el("b",ref,"echos-ref");no.dir="ltr";
        info.append(title,sub);lien.append(info,no,el("span",t("›","‹"),"echos-chevron"));
        lien.addEventListener("click",async()=>{
          const origineS=S,origineV=V;lien.disabled=true;status.hidden=true;
          try{
            await chargerCadreEchos();
            if(!lien.isConnected||!lien.closest("#sheet.open")||S!==origineS||V!==origineV)return;
            const items=Array.from({length:b-a+1},(_,i)=>({s,v:a+i}));
            self.lecture?.stop?.();
            CarteCadre.plein({items,query:"&echo=1",libelle:t("Passage associé · "+ref,"المقطع المرتبط · "+ref),apres:()=>{if(lien.isConnected)lien.focus({preventScroll:true})}});
          }catch(err){status.textContent=t("Impossible d’ouvrir ce passage. Réessaie quand la connexion est disponible.","تعذّر فتح المقطع. حاول مجددًا عند توفر الاتصال.");status.hidden=false}
          finally{lien.disabled=false}
        });
        liste.append(lien);
      }
      autres.slice(0,3).forEach(ligne);
      if(autres.length>3){const plus=el("button",t("Voir "+(autres.length-3)+" autre(s) passage(s)","عرض "+(autres.length-3)+" مقاطع أخرى"),"echos-plus");plus.type="button";plus.addEventListener("click",()=>{autres.slice(3).forEach(ligne);plus.remove();liste.children[3]?.focus({preventScroll:true})});contenu.append(plus)}
    }
    afficher(0);
    return d;
  }
  const styleEchos=document.createElement("style");
  styleEchos.textContent=`
    #sheet .echos-coraniques{margin-top:18px;border-top:1px solid var(--line);color:var(--ink,inherit);text-align:start;font:inherit}
    #sheet .echos-coraniques>summary{padding:15px 0;cursor:pointer;color:var(--or);font-weight:650;font-size:1rem;list-style-position:inside;min-height:44px;box-sizing:border-box}
    #sheet .echos-corps{display:grid;gap:12px;padding-bottom:6px}
    #sheet .echos-contenu{display:grid;gap:10px}
    #sheet .echos-contenu h3,#sheet .echos-contenu p{margin:0;line-height:1.5}
    #sheet .echos-contenu h3{font-size:1.04rem;color:inherit}
    #sheet .echos-explication,#sheet .echos-origine{font-size:.93rem}
    #sheet .echos-origine{color:var(--muted,inherit)}
    #sheet .echos-select{width:100%;font:inherit;color:inherit;background:var(--card);border:1px solid var(--line);border-radius:10px;min-height:44px;padding:8px}
    #sheet .echos-liste{display:grid}
    #sheet button.echos-lien{display:flex;align-items:center;gap:10px;text-align:start;width:100%;min-height:54px;padding:12px 0;border:0;border-top:1px solid var(--line);border-radius:0;background:transparent;color:inherit;font:inherit;cursor:pointer}
    #sheet .echos-info{flex:1;min-width:0;display:grid;gap:4px;line-height:1.4}
    #sheet .echos-info strong{font-size:.95rem;color:var(--or)}
    #sheet .echos-angle{font-size:.88rem;font-weight:400;white-space:normal}
    #sheet .echos-ref{font:600 .83rem/1.2 system-ui,sans-serif;white-space:nowrap;color:var(--or)}
    #sheet .echos-chevron{color:var(--or);font-size:1.3rem}
    #sheet .echos-atlas{display:flex;align-items:center;color:var(--or);font-size:.93rem;min-height:44px;text-decoration:none;border-top:1px solid var(--line);font-weight:650}
    #sheet .echos-plus{font:inherit;font-size:.9rem;color:var(--or);border:0;background:none;min-height:44px;text-align:start;padding:4px 0}
    #sheet .echos-status{font-size:.9rem;margin:0}
    #sheet .echos-coraniques[dir=rtl] .echos-corps{font-family:Amiri,serif}
    #sheet .echos-coraniques[dir=rtl] :is(summary,.echos-explication,.echos-origine,.echos-info strong,.echos-angle,.echos-plus){font-size:1.15rem}
  `;document.head.append(styleEchos);
  // Contrastes explicitement juxtaposés dans le texte. Extraits exacts du corpus du dépôt ;
  // les gloses françaises ne constituent pas une nouvelle traduction du Coran.
  const contrastesCoraniques=[[2,17,17,"Lumière et ténèbres","النور والظلمات",[[17,"بِنُورِهِمْ","Leur lumière",17,"فِى ظُلُمَـٰتٍۢ","Dans les ténèbres"]]],[2,216,216,"Aimer et détester","الحب والكراهة",[[216,"تَكْرَهُوا۟ شَيْـًۭٔا وَهُوَ خَيْرٌۭ لَّكُمْ","Détester une chose qui est un bien pour vous",216,"تُحِبُّوا۟ شَيْـًۭٔا وَهُوَ شَرٌّۭ لَّكُمْ","Aimer une chose qui est un mal pour vous"]]],[2,245,245,"Restreindre et étendre","القبض والبسط",[[245,"يَقْبِضُ","Restreint",245,"وَيَبْصُۜطُ","Étend"]]],[2,256,256,"Le bon chemin et l’égarement","الرشد والغي",[[256,"ٱلرُّشْدُ","Le bon chemin",256,"ٱلْغَىِّ","L’égarement"]]],[2,257,257,"Deux directions","اتجاهان",[[257,"مِّنَ ٱلظُّلُمَـٰتِ إِلَى ٱلنُّورِ","Des ténèbres à la lumière",257,"مِّنَ ٱلنُّورِ إِلَى ٱلظُّلُمَـٰتِ","De la lumière aux ténèbres"]]],[2,264,265,"Deux effets de l’averse","أثران للمطر",[[264,"فَتَرَكَهُۥ صَلْدًۭا","Le laisse dénudé",265,"فَـَٔاتَتْ أُكُلَهَا ضِعْفَيْنِ","Donne deux fois ses fruits"]]],[2,284,284,"Ce que l’on manifeste ou cache","الإبداء والإخفاء",[[284,"تُبْدُوا۟ مَا فِىٓ أَنفُسِكُمْ","Manifestez ce qui est en vous",284,"تُخْفُوهُ","Le cachez"]]],[3,26,27,"Les renversements","تقلّب الأحوال",[[26,"تُؤْتِى ٱلْمُلْكَ","Accordes la royauté",26,"وَتَنزِعُ ٱلْمُلْكَ","Retires la royauté"],[26,"وَتُعِزُّ","Honores",26,"وَتُذِلُّ","Humilies"],[27,"تُولِجُ ٱلَّيْلَ فِى ٱلنَّهَارِ","Fais entrer la nuit dans le jour",27,"وَتُولِجُ ٱلنَّهَارَ فِى ٱلَّيْلِ","Fais entrer le jour dans la nuit"],[27,"وَتُخْرِجُ ٱلْحَىَّ مِنَ ٱلْمَيِّتِ","Fais sortir le vivant du mort",27,"وَتُخْرِجُ ٱلْمَيِّتَ مِنَ ٱلْحَىِّ","Fais sortir le mort du vivant"]]],[3,106,106,"Deux visages","وجهان",[[106,"تَبْيَضُّ وُجُوهٌۭ","Des visages blanchissent",106,"وَتَسْوَدُّ وُجُوهٌۭ","Des visages noircissent"]]],[3,134,134,"Deux circonstances","حالان",[[134,"ٱلسَّرَّآءِ","L’aisance",134,"وَٱلضَّرَّآءِ","L’adversité"]]],[4,79,79,"Le bien et le mal reçus","الحسنة والسيئة",[[79,"حَسَنَةٍۢ","Un bien",79,"سَيِّئَةٍۢ","Un mal"]]],[4,85,85,"Deux intercessions","شفاعتان",[[85,"شَفَـٰعَةً حَسَنَةًۭ","Une bonne intercession",85,"شَفَـٰعَةًۭ سَيِّئَةًۭ","Une mauvaise intercession"]]],[4,135,135,"Richesse et pauvreté","الغنى والفقر",[[135,"غَنِيًّا","Riche",135,"فَقِيرًۭا","Pauvre"]]],[5,100,100,"Le mauvais et le bon","الخبيث والطيب",[[100,"ٱلْخَبِيثُ","Le mauvais",100,"وَٱلطَّيِّبُ","Le bon"]]],[6,50,50,"Deux capacités de voir","الأعمى والبصير",[[50,"ٱلْأَعْمَىٰ","L’aveugle",50,"وَٱلْبَصِيرُ","Celui qui voit"]]],[6,59,59,"Ce qui est humide ou sec","الرطب واليابس",[[59,"رَطْبٍۢ","Humide",59,"يَابِسٍ","Sec"]]],[6,122,122,"Lumière et ténèbres","النور والظلمات",[[122,"نُورًۭا يَمْشِى بِهِۦ","Une lumière avec laquelle il marche",122,"فِى ٱلظُّلُمَـٰتِ","Dans les ténèbres"]]],[6,160,160,"Deux rétributions","جزاء الحسنة والسيئة",[[160,"عَشْرُ أَمْثَالِهَا","Dix fois son équivalent",160,"فَلَا يُجْزَىٰٓ إِلَّا مِثْلَهَا","N’est rétribué que par son équivalent"]]],[7,54,54,"Le jour et la nuit","الليل والنهار",[[54,"ٱلَّيْلَ","La nuit",54,"ٱلنَّهَارَ","Le jour"]]],[7,96,96,"Croire ou démentir","الإيمان والتكذيب",[[96,"ءَامَنُوا۟ وَٱتَّقَوْا۟","Avaient cru et craint Allah",96,"كَذَّبُوا۟","Ont démenti"]]],[8,37,37,"Séparer le mauvais du bon","تمييز الخبيث من الطيب",[[37,"ٱلْخَبِيثَ","Le mauvais",37,"ٱلطَّيِّبِ","Le bon"]]],[9,67,71,"Deux prescriptions inversées","أمران متعاكسان",[[71,"يَأْمُرُونَ بِٱلْمَعْرُوفِ","Ordonnent le bien reconnu",67,"يَأْمُرُونَ بِٱلْمُنكَرِ","Ordonnent le blâmable"],[71,"وَيَنْهَوْنَ عَنِ ٱلْمُنكَرِ","Interdisent le blâmable",67,"وَيَنْهَوْنَ عَنِ ٱلْمَعْرُوفِ","Interdisent le bien reconnu"]]],[10,26,27,"Deux destinations","المصيران",[[26,"أَصْحَـٰبُ ٱلْجَنَّةِ","Les gens du Paradis",27,"أَصْحَـٰبُ ٱلنَّارِ","Les gens du Feu"]]],[10,31,31,"Le vivant et le mort","الحي والميت",[[31,"يُخْرِجُ ٱلْحَىَّ مِنَ ٱلْمَيِّتِ","Fait sortir le vivant du mort",31,"وَيُخْرِجُ ٱلْمَيِّتَ مِنَ ٱلْحَىِّ","Fait sortir le mort du vivant"]]],[11,24,24,"Deux images de perception","صورتان للإدراك",[[24,"كَٱلْأَعْمَىٰ وَٱلْأَصَمِّ","L’aveugle et le sourd",24,"وَٱلْبَصِيرِ وَٱلسَّمِيعِ","Celui qui voit et celui qui entend"]]],[13,10,10,"Parole secrète ou publique","السر والجهر",[[10,"أَسَرَّ ٱلْقَوْلَ","Garde sa parole secrète",10,"جَهَرَ بِهِۦ","La dit ouvertement"]]],[13,16,16,"Deux oppositions explicites","مقابلتان",[[16,"ٱلْأَعْمَىٰ","L’aveugle",16,"وَٱلْبَصِيرُ","Celui qui voit"],[16,"ٱلظُّلُمَـٰتُ","Les ténèbres",16,"وَٱلنُّورُ","La lumière"]]],[13,22,22,"Le bien et le mal","الحسنة والسيئة",[[22,"بِٱلْحَسَنَةِ","Le bien",22,"ٱلسَّيِّئَةَ","Le mal"]]],[14,7,7,"Reconnaissance et ingratitude","الشكر والكفر",[[7,"شَكَرْتُمْ","Êtes reconnaissants",7,"كَفَرْتُمْ","Êtes ingrats"]]],[14,24,26,"Deux paroles","كلمتان",[[24,"كَلِمَةًۭ طَيِّبَةًۭ","Une bonne parole",26,"كَلِمَةٍ خَبِيثَةٍۢ","Une mauvaise parole"],[24,"أَصْلُهَا ثَابِتٌۭ","Sa racine est ferme",26,"ٱجْتُثَّتْ","A été déracinée"]]],[16,17,17,"Créer ou ne pas créer","الخلق وعدمه",[[17,"أَفَمَن يَخْلُقُ","Celui qui crée",17,"كَمَن لَّا يَخْلُقُ","Celui qui ne crée pas"]]],[16,75,75,"En secret et publiquement","السر والجهر",[[75,"سِرًّۭا","En secret",75,"وَجَهْرًا","Publiquement"]]],[16,76,76,"Deux figures comparées","صورتان متقابلتان",[[76,"لَا يَأْتِ بِخَيْرٍ","N’apporte aucun bien",76,"يَأْمُرُ بِٱلْعَدْلِ","Ordonne la justice"]]],[17,81,81,"Vérité et faux","الحق والباطل",[[81,"جَآءَ ٱلْحَقُّ","La vérité est venue",81,"وَزَهَقَ ٱلْبَـٰطِلُ","Le faux a disparu"]]],[18,29,29,"Deux réponses à la vérité","موقفان من الحق",[[29,"فَلْيُؤْمِن","Qu’il croie",29,"فَلْيَكْفُرْ","Qu’il mécroie"]]],[18,104,104,"Effort perdu et impression d’agir bien","ضلال السعي وظن الإحسان",[[104,"ضَلَّ سَعْيُهُمْ","Leurs efforts se sont égarés",104,"يَحْسَبُونَ أَنَّهُمْ يُحْسِنُونَ صُنْعًا","Ils pensent bien agir"]]],[20,111,112,"Deux situations face au jugement","حالان يوم القيامة",[[111,"حَمَلَ ظُلْمًۭا","Porte une injustice",112,"يَعْمَلْ مِنَ ٱلصَّـٰلِحَـٰتِ","Accomplit de bonnes œuvres"]]],[21,35,35,"Éprouvés par le mal et le bien","الشر والخير",[[35,"بِٱلشَّرِّ","Par le mal",35,"وَٱلْخَيْرِ","Le bien"]]],[22,11,11,"Deux réactions","موقفان",[[11,"أَصَابَهُۥ خَيْرٌ","Un bien l’atteint",11,"أَصَابَتْهُ فِتْنَةٌ","Une épreuve l’atteint"]]],[23,96,96,"Repousser le mal","دفع السيئة",[[96,"بِٱلَّتِى هِىَ أَحْسَنُ","Par ce qui est meilleur",96,"ٱلسَّيِّئَةَ","Le mal"]]],[24,35,40,"Lumière et ténèbres","النور والظلمات",[[35,"نُّورٌ عَلَىٰ نُورٍۢ","Lumière sur lumière",40,"ظُلُمَـٰتٌۢ بَعْضُهَا فَوْقَ بَعْضٍ","Des ténèbres les unes au-dessus des autres"]]],[25,62,62,"L’alternance","تعاقب الليل والنهار",[[62,"ٱلَّيْلَ","La nuit",62,"وَٱلنَّهَارَ","Le jour"]]],[26,88,89,"Biens et cœur","المال والقلب",[[88,"لَا يَنفَعُ مَالٌۭ وَلَا بَنُونَ","Biens et enfants ne profiteront pas",89,"بِقَلْبٍۢ سَلِيمٍۢ","Avec un cœur sain"]]],[27,46,46,"Précipiter le mal avant le bien","السيئة والحسنة",[[46,"بِٱلسَّيِّئَةِ","Le mal",46,"ٱلْحَسَنَةِ","Le bien"]]],[28,84,84,"Deux rétributions","جزاء الحسنة والسيئة",[[84,"جَآءَ بِٱلْحَسَنَةِ","Vient avec une bonne action",84,"جَآءَ بِٱلسَّيِّئَةِ","Vient avec une mauvaise action"]]],[29,3,3,"Vérité et mensonge","الصدق والكذب",[[3,"صَدَقُوا۟","Ont dit vrai",3,"ٱلْكَـٰذِبِينَ","Les menteurs"]]],[30,24,24,"Crainte et espoir","الخوف والطمع",[[24,"خَوْفًۭا","Crainte",24,"وَطَمَعًۭا","Espoir"]]],[30,36,36,"Deux réactions","ردّا فعل",[[36,"فَرِحُوا۟ بِهَا","S’en réjouissent",36,"يَقْنَطُونَ","Désespèrent"]]],[31,29,29,"La nuit et le jour","الليل والنهار",[[29,"يُولِجُ ٱلَّيْلَ فِى ٱلنَّهَارِ","Fait entrer la nuit dans le jour",29,"وَيُولِجُ ٱلنَّهَارَ فِى ٱلَّيْلِ","Fait entrer le jour dans la nuit"]]],[32,18,18,"Deux attitudes","مؤمن وفاسق",[[18,"مُؤْمِنًۭا","Croyant",18,"فَاسِقًۭا","Déviant"]]],[34,39,39,"Élargir ou restreindre","البسط والتقدير",[[39,"يَبْسُطُ ٱلرِّزْقَ","Accorde largement la subsistance",39,"وَيَقْدِرُ","La restreint"]]],[35,19,22,"Quatre oppositions","أربع مقابلات",[[19,"ٱلْأَعْمَىٰ","L’aveugle",19,"وَٱلْبَصِيرُ","Celui qui voit"],[20,"ٱلظُّلُمَـٰتُ","Les ténèbres",20,"ٱلنُّورُ","La lumière"],[21,"ٱلظِّلُّ","L’ombre",21,"ٱلْحَرُورُ","La chaleur ardente"],[22,"ٱلْأَحْيَآءُ","Les vivants",22,"ٱلْأَمْوَٰتُ","Les morts"]]],[36,37,37,"Nuit et jour","الليل والنهار",[[37,"ٱلَّيْلُ","La nuit",37,"ٱلنَّهَارَ","Le jour"]]],[38,28,28,"Deux conduites","الصلاح والفساد",[[28,"ءَامَنُوا۟ وَعَمِلُوا۟ ٱلصَّـٰلِحَـٰتِ","Ont cru et accompli les bonnes œuvres",28,"كَٱلْمُفْسِدِينَ","Les corrupteurs"],[28,"ٱلْمُتَّقِينَ","Les pieux",28,"كَٱلْفُجَّارِ","Les pervers"]]],[39,9,9,"Savoir ou ne pas savoir","العلم وعدمه",[[9,"ٱلَّذِينَ يَعْلَمُونَ","Ceux qui savent",9,"وَٱلَّذِينَ لَا يَعْلَمُونَ","Ceux qui ne savent pas"]]],[39,29,29,"Deux situations de dépendance","حالان",[[29,"شُرَكَآءُ مُتَشَـٰكِسُونَ","Associés en désaccord",29,"سَلَمًۭا لِّرَجُلٍ","Exclusivement à un homme"]]],[39,71,73,"Deux destinations","المصيران",[[71,"كَفَرُوٓا۟","Ont mécru",73,"ٱتَّقَوْا۟ رَبَّهُمْ","Ont craint leur Seigneur"],[71,"جَهَنَّمَ","La Géhenne",73,"ٱلْجَنَّةِ","Le Paradis"]]],[40,58,58,"Deux oppositions","مقابلتان",[[58,"ٱلْأَعْمَىٰ","L’aveugle",58,"وَٱلْبَصِيرُ","Celui qui voit"],[58,"وَعَمِلُوا۟ ٱلصَّـٰلِحَـٰتِ","Ont fait de bonnes œuvres",58,"ٱلْمُسِىٓءُ","Celui qui fait le mal"]]],[41,34,34,"Le bien et le mal","الحسنة والسيئة",[[34,"ٱلْحَسَنَةُ","La bonne action",34,"ٱلسَّيِّئَةُ","La mauvaise action"]]],[41,46,46,"Agir bien ou mal","الإحسان والإساءة",[[46,"عَمِلَ صَـٰلِحًۭا","Accomplit une bonne œuvre",46,"أَسَآءَ","Fait le mal"]]],[42,40,40,"Rétribution et pardon","الجزاء والعفو",[[40,"وَجَزَٰٓؤُا۟ سَيِّئَةٍۢ سَيِّئَةٌۭ مِّثْلُهَا","Rétribution d’un mal par un mal équivalent",40,"عَفَا وَأَصْلَحَ","Pardonne et réconcilie"]]],[45,15,15,"Le bien et le mal accomplis","العمل الصالح والإساءة",[[15,"عَمِلَ صَـٰلِحًۭا","Accomplit une bonne œuvre",15,"أَسَآءَ","Fait le mal"]]],[47,3,3,"Le faux et la vérité suivis","اتباع الباطل والحق",[[3,"ٱتَّبَعُوا۟ ٱلْبَـٰطِلَ","Ont suivi le faux",3,"ٱتَّبَعُوا۟ ٱلْحَقَّ","Ont suivi la vérité"]]],[48,29,29,"Deux attitudes selon les personnes","موقفان",[[29,"أَشِدَّآءُ عَلَى ٱلْكُفَّارِ","Fermes envers les mécréants",29,"رُحَمَآءُ بَيْنَهُمْ","Miséricordieux entre eux"]]],[50,43,43,"Vie et mort","الحياة والموت",[[43,"نُحْىِۦ","Donnons la vie",43,"وَنُمِيتُ","Donnons la mort"]]],[53,43,44,"Rire, pleurer, mourir, vivre","الضحك والبكاء والموت والحياة",[[43,"أَضْحَكَ","Fait rire",43,"وَأَبْكَىٰ","Fait pleurer"],[44,"أَمَاتَ","Fait mourir",44,"وَأَحْيَا","Fait vivre"]]],[56,8,9,"Deux groupes","الميمنة والمشأمة",[[8,"فَأَصْحَـٰبُ ٱلْمَيْمَنَةِ","Les gens de la droite",9,"وَأَصْحَـٰبُ ٱلْمَشْـَٔمَةِ","Les gens du côté gauche"]]],[57,3,3,"Premier, dernier, apparent, caché","الأول والآخر والظاهر والباطن",[[3,"ٱلْأَوَّلُ","Le Premier",3,"وَٱلْـَٔاخِرُ","Le Dernier"],[3,"وَٱلظَّـٰهِرُ","L’Apparent",3,"وَٱلْبَاطِنُ","Le Caché"]]],[57,23,23,"Perte et don","الفوات والعطاء",[[23,"لِّكَيْلَا تَأْسَوْا۟ عَلَىٰ مَا فَاتَكُمْ","Pour ne pas vous affliger de ce qui vous a échappé",23,"وَلَا تَفْرَحُوا۟ بِمَآ ءَاتَىٰكُمْ","Et ne pas exulter pour ce qu’Il vous a donné"]]],[58,19,22,"Deux partis","حزبان",[[19,"حِزْبُ ٱلشَّيْطَـٰنِ","Le parti du diable",22,"حِزْبُ ٱللَّهِ","Le parti d’Allah"]]],[59,20,20,"Deux destinations","أصحاب النار والجنة",[[20,"أَصْحَـٰبُ ٱلنَّارِ","Les gens du Feu",20,"وَأَصْحَـٰبُ ٱلْجَنَّةِ","Les gens du Paradis"]]],[64,2,2,"Croyance et mécréance","الإيمان والكفر",[[2,"كَافِرٌۭ","Mécréant",2,"مُّؤْمِنٌۭ","Croyant"]]],[67,2,2,"La mort et la vie","الموت والحياة",[[2,"ٱلْمَوْتَ","La mort",2,"وَٱلْحَيَوٰةَ","La vie"]]],[70,20,21,"Deux réactions","ردّا فعل",[[20,"مَسَّهُ ٱلشَّرُّ جَزُوعًۭا","Quand le mal le touche, impatient",21,"مَسَّهُ ٱلْخَيْرُ مَنُوعًا","Quand le bien le touche, rétif à donner"]]],[75,20,21,"Deux horizons","العاجلة والآخرة",[[20,"تُحِبُّونَ ٱلْعَاجِلَةَ","Vous aimez l’immédiat",21,"وَتَذَرُونَ ٱلْـَٔاخِرَةَ","Vous délaissez l’Au-delà"]]],[76,3,3,"Deux réponses au chemin montré","الشكر والكفر",[[3,"شَاكِرًۭا","Reconnaissant",3,"كَفُورًا","Ingrat"]]],[79,37,41,"Deux orientations et leurs issues","طريقان ومآلان",[[37,"طَغَىٰ","A transgressé",40,"خَافَ مَقَامَ رَبِّهِۦ","A craint de comparaître devant son Seigneur"],[38,"وَءَاثَرَ ٱلْحَيَوٰةَ ٱلدُّنْيَا","Préfère la vie d’ici-bas",40,"وَنَهَى ٱلنَّفْسَ عَنِ ٱلْهَوَىٰ","Retient son âme de suivre les passions"],[39,"ٱلْجَحِيمَ","La Fournaise",41,"ٱلْجَنَّةَ","Le Paradis"]]],[80,38,41,"Deux états des visages","حالان للوجوه",[[38,"مُّسْفِرَةٌۭ","Rayonnants",40,"غَبَرَةٌۭ","Couverts de poussière"],[39,"ضَاحِكَةٌۭ مُّسْتَبْشِرَةٌۭ","Rieurs et joyeux",41,"قَتَرَةٌ","Couverts de ténèbres"]]],[82,13,14,"Deux catégories et leur issue","الأبرار والفجار",[[13,"ٱلْأَبْرَارَ","Les vertueux",14,"ٱلْفُجَّارَ","Les pervers"],[13,"نَعِيمٍۢ","Délice",14,"جَحِيمٍۢ","Fournaise"]]],[83,7,18,"Deux registres","سجين وعليون",[[7,"كِتَـٰبَ ٱلْفُجَّارِ","Le registre des pervers",18,"كِتَـٰبَ ٱلْأَبْرَارِ","Le registre des vertueux"]]],[84,7,10,"Deux réceptions du livre","إيتاء الكتاب",[[7,"بِيَمِينِهِۦ","Dans sa main droite",10,"وَرَآءَ ظَهْرِهِۦ","Derrière son dos"]]],[87,16,17,"Deux horizons","الدنيا والآخرة",[[16,"ٱلْحَيَوٰةَ ٱلدُّنْيَا","La vie d’ici-bas",17,"وَٱلْـَٔاخِرَةُ","L’Au-delà"]]],[88,2,8,"Deux états des visages","حالان للوجوه",[[2,"خَـٰشِعَةٌ","Humiliés",8,"نَّاعِمَةٌۭ","Épanouis"]]],[89,15,16,"Deux épreuves de la subsistance","ابتلاء الرزق",[[15,"فَأَكْرَمَهُۥ وَنَعَّمَهُۥ","L’honore et le comble",16,"فَقَدَرَ عَلَيْهِ رِزْقَهُۥ","Restreint sa subsistance"]]],[91,1,4,"Soleil, lune, jour, nuit","الشمس والقمر والنهار والليل",[[1,"وَٱلشَّمْسِ","Le soleil",2,"وَٱلْقَمَرِ","La lune"],[3,"وَٱلنَّهَارِ","Le jour",4,"وَٱلَّيْلِ","La nuit"]]],[91,8,10,"Deux attitudes de l’âme","الفجور والتقوى",[[8,"فُجُورَهَا","Sa perversité",8,"وَتَقْوَىٰهَا","Sa piété"],[9,"زَكَّىٰهَا","La purifie",10,"دَسَّىٰهَا","La corrompt"]]],[92,1,2,"La nuit et le jour","الليل والنهار",[[1,"وَٱلَّيْلِ","La nuit",2,"وَٱلنَّهَارِ","Le jour"]]],[92,5,10,"Deux orientations","طريقان",[[5,"أَعْطَىٰ","Donne",8,"بَخِلَ","Est avare"],[5,"وَٱتَّقَىٰ","Craint Allah",8,"وَٱسْتَغْنَىٰ","Se croit suffisant"],[6,"وَصَدَّقَ بِٱلْحُسْنَىٰ","Tient pour vraie la plus belle récompense",9,"وَكَذَّبَ بِٱلْحُسْنَىٰ","Déclare mensongère la plus belle récompense"],[7,"لِلْيُسْرَىٰ","Vers la facilité",10,"لِلْعُسْرَىٰ","Vers la difficulté"]]],[93,1,2,"Clarté du matin et nuit","الضحى والليل",[[1,"وَٱلضُّحَىٰ","La clarté du matin",2,"وَٱلَّيْلِ","La nuit"]]],[94,5,5,"Difficulté et facilité","العسر واليسر",[[5,"ٱلْعُسْرِ","La difficulté",5,"يُسْرًا","Une facilité"]]],[95,4,5,"Deux situations humaines","حالان",[[4,"أَحْسَنِ تَقْوِيمٍۢ","La meilleure forme",5,"أَسْفَلَ سَـٰفِلِينَ","Le plus bas des degrés"]]],[98,6,7,"Deux catégories","شر البرية وخيرها",[[6,"شَرُّ ٱلْبَرِيَّةِ","Les pires créatures",7,"خَيْرُ ٱلْبَرِيَّةِ","Les meilleures créatures"]]],[99,7,8,"Deux actes pesés","الخير والشر",[[7,"مِثْقَالَ ذَرَّةٍ خَيْرًۭا","Le poids d’un atome de bien",8,"مِثْقَالَ ذَرَّةٍۢ شَرًّۭا","Le poids d’un atome de mal"]]],[101,6,8,"Deux pesées","ثقل الموازين وخفتها",[[6,"ثَقُلَتْ مَوَٰزِينُهُۥ","Ses balances sont lourdes",8,"خَفَّتْ مَوَٰزِينُهُۥ","Ses balances sont légères"]]],[109,2,3,"Deux adoration distinguées","تمييز العبادة",[[2,"مَا تَعْبُدُونَ","Ce que vous adorez",3,"مَآ أَعْبُدُ","Ce que j’adore"]]]];
  const indexContrastes=new Map();
  for(const c of contrastesCoraniques){
    const refs=new Set(c[5].flatMap(r=>[r[0],r[3]]));
    for(const v of refs){
      const k=c[0]+":"+v;
      if(!indexContrastes.has(k))indexContrastes.set(k,[]);
      indexContrastes.get(k).push(c);
    }
  }
  function contrastesPour(s,v){
    if(!s||!v||self.tesbihLecture||self.dialogueRepere)return [];
    return indexContrastes.get(Number(s)+":"+Number(v))||[];
  }
  function sectionContrastes(matches,ouverte=false){
    if(!matches.length)return null;
    const ar=langueRepere(),t=(fr,arab)=>ar?arab:fr;
    const el=(tag,txt,cls)=>{const n=document.createElement(tag);if(txt)n.textContent=txt;if(cls)n.className=cls;return n};
    const d=el("details",null,"contrastes-coraniques");d.open=ouverte;d.dataset.sansSwipe="";
    d.lang=ar?"ar":"fr";d.dir=ar?"rtl":"ltr";
    d.append(el("summary",t("Contrastes coraniques","المتقابلات القرآنية")));
    const corps=el("div",null,"contrastes-corps");d.append(corps);
    for(const [s,a,b,f,arab,rows] of matches){
      const groupe=el("section",null,"contrastes-groupe");
      groupe.append(el("h3",t(f,arab)),el("p",s+":"+a+(a===b?"":"–"+b),"contrastes-plage"));
      const table=el("div",null,"contrastes-table");
      function cote(v,texte,fr){
        const n=el("div",null,"contrastes-cote");
        const extrait=el("bdi",texte,"contrastes-ar");extrait.lang="ar";extrait.dir="rtl";
        n.append(extrait);
        if(!ar)n.append(el("span",fr,"contrastes-glose"));
        const ref=el("span",s+":"+v,"contrastes-ref");ref.dir="ltr";n.append(ref);
        return n;
      }
      rows.forEach(([v,x,fr,w,y,fr2])=>{
        const ligne=el("div",null,"contrastes-ligne");
        ligne.append(cote(v,x,fr),cote(w,y,fr2));table.append(ligne);
      });
      groupe.append(table);corps.append(groupe);
    }
    if(!ar)corps.append(el("p","Extraits arabes du texte · sens indicatifs en français.","contrastes-note"));
    else corps.append(el("p","مقتطفات من النص القرآني مع مراجعها.","contrastes-note"));
    return d;
  }
  const cssContrastes=document.createElement("style");
  cssContrastes.textContent=`
    #sheet .contrastes-coraniques{margin-top:18px;border-top:1px solid var(--line);text-align:start}
    #sheet .contrastes-coraniques>summary{padding:15px 0;cursor:pointer;color:var(--or,var(--red));font-weight:650;font-size:1rem;list-style-position:inside;min-height:44px;box-sizing:border-box}
    #sheet .contrastes-corps{display:grid;gap:16px;padding-bottom:8px}
    #sheet .contrastes-groupe{min-width:0;display:grid;gap:9px}
    #sheet .contrastes-groupe h3{margin:0;font-size:1.02rem;line-height:1.4}
    #sheet .contrastes-plage{font:600 .8rem/1.3 system-ui,sans-serif;margin:0;color:var(--or,var(--red));direction:ltr;text-align:start}
    #sheet .contrastes-table{border:1px solid var(--line);border-radius:14px;overflow:hidden}
    #sheet .contrastes-ligne{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:stretch}
    #sheet .contrastes-ligne+.contrastes-ligne{border-top:1px solid var(--line)}
    #sheet .contrastes-cote{min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;text-align:center;padding:12px 8px;overflow-wrap:anywhere;background:color-mix(in srgb,var(--card) 95%,var(--or,var(--red)))}
    #sheet .contrastes-cote:nth-child(2){border-inline-start:1px solid var(--line);background:var(--card)}
    #sheet .contrastes-ar{font:400 clamp(23px,6vw,32px)/1.65 "Amiri Quran",Amiri,serif;max-width:100%;color:var(--ink,inherit)}
    #sheet .contrastes-glose{font-size:.88rem;line-height:1.4}
    #sheet .contrastes-ref{font:500 .76rem/1.3 system-ui,sans-serif;color:var(--or,var(--red))}
    #sheet .contrastes-note{font-size:.79rem;margin:0;color:var(--mut,inherit);line-height:1.4}
    #sheet .contrastes-coraniques[dir=rtl] :is(summary,h3,.contrastes-note){font-family:Amiri,serif;font-size:1.16rem}
  `;document.head.append(cssContrastes);
  // Liens de vocabulaire : seulement les formes et versets effectivement répertoriés.
  const famillesMotIndex={"24:35":[["نور","نُورُ","lumiere","Lumière","النور"],["صبح","مِصْبَاحٌ","lumiere","Lumière","النور"]],"10:5":[["ضوأ","ضِيَآءًۭ","lumiere","Lumière","النور"]],"78:13":[["سرج","سِرَاجًۭا","lumiere","Lumière","النور"]],"71:16":[["سرج","سِرَاجًۭا","lumiere","Lumière","النور"]],"2:19":[["برق","وَبَرْقٌۭ","lumiere","Lumière","النور"]],"7:156":[["رحم","وَرَحْمَتِى","misericorde","Miséricorde et bienveillance","الرحمة والإحسان"],["زكو","ٱلزَّكَوٰةَ","generosite","Don et générosité","العطاء والإنفاق"]],"57:27":[["رأف","رَأْفَةًۭ","misericorde","Miséricorde et bienveillance","الرحمة والإحسان"]],"16:90":[["حسن","وَٱلْإِحْسَـٰنِ","misericorde","Miséricorde et bienveillance","الرحمة والإحسان"],["عدل","بِٱلْعَدْلِ","justice","Justice et équité","العدل والقسط"]],"3:159":[["لين","لِنتَ","misericorde","Miséricorde et bienveillance","الرحمة والإحسان"],["عزم","عَزَمْتَ","patience","Patience et constance","الصبر والثبات"]],"7:199":[["عفو","ٱلْعَفْوَ","pardon","Pardon et retour","العفو والتوبة"]],"2:219":[["عفو","ٱلْعَفْوَ","pardon","Pardon et retour","العفو والتوبة"]],"3:133":[["غفر","مَغْفِرَةٍۢ","pardon","Pardon et retour","العفو والتوبة"]],"13:6":[["غفر","مَغْفِرَةٍۢ","pardon","Pardon et retour","العفو والتوبة"]],"41:43":[["غفر","مَغْفِرَةٍۢ","pardon","Pardon et retour","العفو والتوبة"]],"57:21":[["غفر","مَغْفِرَةٍۢ","pardon","Pardon et retour","العفو والتوبة"]],"15:85":[["صفح","ٱلصَّفْحَ","pardon","Pardon et retour","العفو والتوبة"]],"4:17":[["توب","ٱلتَّوْبَةُ","pardon","Pardon et retour","العفو والتوبة"]],"4:18":[["توب","ٱلتَّوْبَةُ","pardon","Pardon et retour","العفو والتوبة"]],"20:114":[["علم","عِلْمًۭا","savoir","Savoir et compréhension","العلم والفهم"],["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"]],"18:65":[["علم","عِلْمًۭا","savoir","Savoir et compréhension","العلم والفهم"]],"20:98":[["علم","عِلْمًۭا","savoir","Savoir et compréhension","العلم والفهم"]],"20:110":[["علم","عِلْمًۭا","savoir","Savoir et compréhension","العلم والفهم"]],"27:15":[["علم","عِلْمًۭا","savoir","Savoir et compréhension","العلم والفهم"],["حمد","ٱلْحَمْدُ","gratitude","Reconnaissance et bienfaits","الشكر والنعم"]],"2:269":[["حكم","ٱلْحِكْمَةَ","savoir","Savoir et compréhension","العلم والفهم"]],"31:12":[["حكم","ٱلْحِكْمَةَ","savoir","Savoir et compréhension","العلم والفهم"]],"38:20":[["حكم","ٱلْحِكْمَةَ","savoir","Savoir et compréhension","العلم والفهم"]],"21:79":[["فهم","فَفَهَّمْنَـٰهَا","savoir","Savoir et compréhension","العلم والفهم"]],"9:122":[["فقه","لِّيَتَفَقَّهُوا۟","savoir","Savoir et compréhension","العلم والفهم"]],"4:174":[["برهن","بُرْهَـٰنٌۭ","savoir","Savoir et compréhension","العلم والفهم"]],"1:4":[["يوم","يَوْمِ","temps","Le temps","الزمن"]],"3:55":[["يوم","يَوْمِ","temps","Le temps","الزمن"]],"4:87":[["يوم","يَوْمِ","temps","Le temps","الزمن"]],"5:14":[["يوم","يَوْمِ","temps","Le temps","الزمن"]],"5:36":[["يوم","يَوْمِ","temps","Le temps","الزمن"]],"5:64":[["يوم","يَوْمِ","temps","Le temps","الزمن"]],"6:12":[["يوم","يَوْمِ","temps","Le temps","الزمن"]],"7:14":[["يوم","يَوْمِ","temps","Le temps","الزمن"]],"7:167":[["يوم","يَوْمِ","temps","Le temps","الزمن"]],"9:77":[["يوم","يَوْمِ","temps","Le temps","الزمن"]],"15:35":[["يوم","يَوْمِ","temps","Le temps","الزمن"]],"15:36":[["يوم","يَوْمِ","temps","Le temps","الزمن"]],"15:38":[["يوم","يَوْمِ","temps","Le temps","الزمن"]],"17:58":[["يوم","يَوْمِ","temps","Le temps","الزمن"]],"17:62":[["يوم","يَوْمِ","temps","Le temps","الزمن"]],"23:100":[["يوم","يَوْمِ","temps","Le temps","الزمن"]],"26:189":[["يوم","يَوْمِ","temps","Le temps","الزمن"]],"28:71":[["يوم","يَوْمِ","temps","Le temps","الزمن"]],"28:72":[["يوم","يَوْمِ","temps","Le temps","الزمن"]],"30:56":[["يوم","يَوْمِ","temps","Le temps","الزمن"]],"37:144":[["يوم","يَوْمِ","temps","Le temps","الزمن"]],"38:16":[["يوم","يَوْمِ","temps","Le temps","الزمن"]],"38:78":[["يوم","يَوْمِ","temps","Le temps","الزمن"]],"38:79":[["يوم","يَوْمِ","temps","Le temps","الزمن"]],"38:81":[["يوم","يَوْمِ","temps","Le temps","الزمن"]],"40:30":[["يوم","يَوْمِ","temps","Le temps","الزمن"]],"45:26":[["يوم","يَوْمِ","temps","Le temps","الزمن"]],"46:5":[["يوم","يَوْمِ","temps","Le temps","الزمن"]],"54:19":[["يوم","يَوْمِ","temps","Le temps","الزمن"]],"62:9":[["يوم","يَوْمِ","temps","Le temps","الزمن"]],"68:39":[["يوم","يَوْمِ","temps","Le temps","الزمن"]],"92:1":[["ليل","وَٱلَّيْلِ","temps","Le temps","الزمن"]],"74:33":[["ليل","وَٱلَّيْلِ","temps","Le temps","الزمن"]],"81:17":[["ليل","وَٱلَّيْلِ","temps","Le temps","الزمن"]],"84:17":[["ليل","وَٱلَّيْلِ","temps","Le temps","الزمن"]],"89:4":[["ليل","وَٱلَّيْلِ","temps","Le temps","الزمن"]],"91:4":[["ليل","وَٱلَّيْلِ","temps","Le temps","الزمن"]],"93:2":[["ليل","وَٱلَّيْلِ","temps","Le temps","الزمن"]],"92:2":[["نهر","وَٱلنَّهَارِ","temps","Le temps","الزمن"]],"2:164":[["نهر","وَٱلنَّهَارِ","temps","Le temps","الزمن"],["خلق","خَلْقِ","creation","Création et ordre du monde","الخلق والكون"],["أرض","ٱلْأَرْضَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"2:274":[["نهر","وَٱلنَّهَارِ","temps","Le temps","الزمن"],["خوف","خَوْفٌ","crainte","Crainte et inquiétude","الخوف والخشية"]],"3:190":[["نهر","وَٱلنَّهَارِ","temps","Le temps","الزمن"],["خلق","خَلْقِ","creation","Création et ordre du monde","الخلق والكون"]],"6:13":[["نهر","وَٱلنَّهَارِ","temps","Le temps","الزمن"]],"10:6":[["نهر","وَٱلنَّهَارِ","temps","Le temps","الزمن"]],"21:42":[["نهر","وَٱلنَّهَارِ","temps","Le temps","الزمن"]],"23:80":[["نهر","وَٱلنَّهَارِ","temps","Le temps","الزمن"]],"30:23":[["نهر","وَٱلنَّهَارِ","temps","Le temps","الزمن"]],"34:33":[["نهر","وَٱلنَّهَارِ","temps","Le temps","الزمن"]],"41:38":[["نهر","وَٱلنَّهَارِ","temps","Le temps","الزمن"]],"45:5":[["نهر","وَٱلنَّهَارِ","temps","Le temps","الزمن"],["أرض","ٱلْأَرْضَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"91:3":[["نهر","وَٱلنَّهَارِ","temps","Le temps","الزمن"]],"30:55":[["سوع","سَاعَةٍۢ","temps","Le temps","الزمن"]],"6:2":[["أجل","أَجَلًۭا","temps","Le temps","الزمن"]],"17:99":[["أجل","أَجَلًۭا","temps","Le temps","الزمن"]],"40:67":[["أجل","أَجَلًۭا","temps","Le temps","الزمن"]],"2:282":[["عدل","بِٱلْعَدْلِ","justice","Justice et équité","العدل والقسط"],["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"]],"4:58":[["عدل","بِٱلْعَدْلِ","justice","Justice et équité","العدل والقسط"]],"16:76":[["عدل","بِٱلْعَدْلِ","justice","Justice et équité","العدل والقسط"]],"49:9":[["عدل","بِٱلْعَدْلِ","justice","Justice et équité","العدل والقسط"]],"4:135":[["قسط","بِٱلْقِسْطِ","justice","Justice et équité","العدل والقسط"]],"3:18":[["قسط","بِٱلْقِسْطِ","justice","Justice et équité","العدل والقسط"]],"3:21":[["قسط","بِٱلْقِسْطِ","justice","Justice et équité","العدل والقسط"]],"4:127":[["قسط","بِٱلْقِسْطِ","justice","Justice et équité","العدل والقسط"]],"5:8":[["قسط","بِٱلْقِسْطِ","justice","Justice et équité","العدل والقسط"]],"5:42":[["قسط","بِٱلْقِسْطِ","justice","Justice et équité","العدل والقسط"]],"6:152":[["قسط","بِٱلْقِسْطِ","justice","Justice et équité","العدل والقسط"]],"7:29":[["قسط","بِٱلْقِسْطِ","justice","Justice et équité","العدل والقسط"]],"10:4":[["قسط","بِٱلْقِسْطِ","justice","Justice et équité","العدل والقسط"]],"10:47":[["قسط","بِٱلْقِسْطِ","justice","Justice et équité","العدل والقسط"]],"10:54":[["قسط","بِٱلْقِسْطِ","justice","Justice et équité","العدل والقسط"]],"11:85":[["قسط","بِٱلْقِسْطِ","justice","Justice et équité","العدل والقسط"]],"55:9":[["قسط","بِٱلْقِسْطِ","justice","Justice et équité","العدل والقسط"],["وزن","ٱلْمِيزَانَ","justice","Justice et équité","العدل والقسط"]],"57:25":[["قسط","بِٱلْقِسْطِ","justice","Justice et équité","العدل والقسط"]],"55:7":[["وزن","ٱلْمِيزَانَ","justice","Justice et équité","العدل والقسط"]],"31:13":[["ظلم","لَظُلْمٌ","justice","Justice et équité","العدل والقسط"]],"2:153":[["صبر","بِٱلصَّبْرِ","patience","Patience et constance","الصبر والثبات"]],"2:45":[["صبر","بِٱلصَّبْرِ","patience","Patience et constance","الصبر والثبات"]],"90:17":[["صبر","بِٱلصَّبْرِ","patience","Patience et constance","الصبر والثبات"]],"103:3":[["صبر","بِٱلصَّبْرِ","patience","Patience et constance","الصبر والثبات"]],"14:27":[["ثبت","يُثَبِّتُ","patience","Patience et constance","الصبر والثبات"]],"65:3":[["وكل","يَتَوَكَّلْ","patience","Patience et constance","الصبر والثبات"]],"8:49":[["وكل","يَتَوَكَّلْ","patience","Patience et constance","الصبر والثبات"]],"2:38":[["خوف","خَوْفٌ","crainte","Crainte et inquiétude","الخوف والخشية"],["هدي","هُدًۭى","guidance","Guidée et chemin","الهدى والسبيل"]],"2:62":[["خوف","خَوْفٌ","crainte","Crainte et inquiétude","الخوف والخشية"]],"2:112":[["خوف","خَوْفٌ","crainte","Crainte et inquiétude","الخوف والخشية"]],"2:262":[["خوف","خَوْفٌ","crainte","Crainte et inquiétude","الخوف والخشية"],["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"2:277":[["خوف","خَوْفٌ","crainte","Crainte et inquiétude","الخوف والخشية"],["زكو","ٱلزَّكَوٰةَ","generosite","Don et générosité","العطاء والإنفاق"]],"3:170":[["خوف","خَوْفٌ","crainte","Crainte et inquiétude","الخوف والخشية"]],"5:69":[["خوف","خَوْفٌ","crainte","Crainte et inquiétude","الخوف والخشية"]],"6:48":[["خوف","خَوْفٌ","crainte","Crainte et inquiétude","الخوف والخشية"]],"7:35":[["خوف","خَوْفٌ","crainte","Crainte et inquiétude","الخوف والخشية"]],"7:49":[["خوف","خَوْفٌ","crainte","Crainte et inquiétude","الخوف والخشية"]],"10:62":[["خوف","خَوْفٌ","crainte","Crainte et inquiétude","الخوف والخشية"]],"43:68":[["خوف","خَوْفٌ","crainte","Crainte et inquiétude","الخوف والخشية"]],"46:13":[["خوف","خَوْفٌ","crainte","Crainte et inquiétude","الخوف والخشية"]],"17:31":[["خشي","خَشْيَةَ","crainte","Crainte et inquiétude","الخوف والخشية"]],"17:100":[["خشي","خَشْيَةَ","crainte","Crainte et inquiétude","الخوف والخشية"]],"8:2":[["وجل","وَجِلَتْ","crainte","Crainte et inquiétude","الخوف والخشية"]],"22:35":[["وجل","وَجِلَتْ","crainte","Crainte et inquiétude","الخوف والخشية"]],"21:90":[["رهب","وَرَهَبًۭا","crainte","Crainte et inquiétude","الخوف والخشية"]],"18:110":[["رجو","يَرْجُوا۟","espoir","Espoir et confiance","الرجاء والطمأنينة"]],"29:5":[["رجو","يَرْجُوا۟","espoir","Espoir et confiance","الرجاء والطمأنينة"]],"33:21":[["رجو","يَرْجُوا۟","espoir","Espoir et confiance","الرجاء والطمأنينة"]],"60:6":[["رجو","يَرْجُوا۟","espoir","Espoir et confiance","الرجاء والطمأنينة"]],"30:24":[["طمع","وَطَمَعًۭا","espoir","Espoir et confiance","الرجاء والطمأنينة"],["أرض","ٱلْأَرْضَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"13:12":[["طمع","وَطَمَعًۭا","espoir","Espoir et confiance","الرجاء والطمأنينة"]],"32:16":[["طمع","وَطَمَعًۭا","espoir","Espoir et confiance","الرجاء والطمأنينة"]],"13:28":[["طمن","تَطْمَئِنُّ","espoir","Espoir et confiance","الرجاء والطمأنينة"]],"48:4":[["سكن","ٱلسَّكِينَةَ","espoir","Espoir et confiance","الرجاء والطمأنينة"]],"48:18":[["سكن","ٱلسَّكِينَةَ","espoir","Espoir et confiance","الرجاء والطمأنينة"]],"39:18":[["قول","ٱلْقَوْلَ","parole","Parole et écoute","القول والسماع"]],"13:10":[["قول","ٱلْقَوْلَ","parole","Parole et écoute","القول والسماع"]],"16:86":[["قول","ٱلْقَوْلَ","parole","Parole et écoute","القول والسماع"]],"21:4":[["قول","ٱلْقَوْلَ","parole","Parole et écoute","القول والسماع"]],"23:68":[["قول","ٱلْقَوْلَ","parole","Parole et écoute","القول والسماع"]],"28:51":[["قول","ٱلْقَوْلَ","parole","Parole et écoute","القول والسماع"]],"34:31":[["قول","ٱلْقَوْلَ","parole","Parole et écoute","القول والسماع"]],"14:24":[["كلم","كَلِمَةًۭ","parole","Parole et écoute","القول والسماع"],["شجر","كَشَجَرَةٍۢ","nature","Végétation et cultures","النبات والزرع"]],"18:5":[["كلم","كَلِمَةًۭ","parole","Parole et écoute","القول والسماع"]],"20:27":[["لسن","لِّسَانِى","parole","Parole et écoute","القول والسماع"]],"16:78":[["سمع","ٱلسَّمْعَ","parole","Parole et écoute","القول والسماع"]],"10:31":[["سمع","ٱلسَّمْعَ","parole","Parole et écoute","القول والسماع"]],"11:20":[["سمع","ٱلسَّمْعَ","parole","Parole et écoute","القول والسماع"]],"15:18":[["سمع","ٱلسَّمْعَ","parole","Parole et écoute","القول والسماع"]],"17:36":[["سمع","ٱلسَّمْعَ","parole","Parole et écoute","القول والسماع"],["فأد","وَٱلْفُؤَادَ","coeur","Le cœur et les facultés","القلب والفؤاد"]],"23:78":[["سمع","ٱلسَّمْعَ","parole","Parole et écoute","القول والسماع"]],"26:223":[["سمع","ٱلسَّمْعَ","parole","Parole et écoute","القول والسماع"]],"32:9":[["سمع","ٱلسَّمْعَ","parole","Parole et écoute","القول والسماع"]],"50:37":[["سمع","ٱلسَّمْعَ","parole","Parole et écoute","القول والسماع"]],"67:23":[["سمع","ٱلسَّمْعَ","parole","Parole et écoute","القول والسماع"]],"2:171":[["ندو","وَنِدَآءًۭ","parole","Parole et écoute","القول والسماع"]],"2:2":[["هدي","هُدًۭى","guidance","Guidée et chemin","الهدى والسبيل"]],"2:5":[["هدي","هُدًۭى","guidance","Guidée et chemin","الهدى والسبيل"]],"2:185":[["هدي","هُدًۭى","guidance","Guidée et chemin","الهدى والسبيل"]],"3:4":[["هدي","هُدًۭى","guidance","Guidée et chemin","الهدى والسبيل"]],"5:44":[["هدي","هُدًۭى","guidance","Guidée et chemin","الهدى والسبيل"]],"5:46":[["هدي","هُدًۭى","guidance","Guidée et chemin","الهدى والسبيل"]],"7:52":[["هدي","هُدًۭى","guidance","Guidée et chemin","الهدى والسبيل"]],"7:154":[["هدي","هُدًۭى","guidance","Guidée et chemin","الهدى والسبيل"]],"17:2":[["هدي","هُدًۭى","guidance","Guidée et chemin","الهدى والسبيل"]],"18:13":[["هدي","هُدًۭى","guidance","Guidée et chemin","الهدى والسبيل"]],"19:76":[["هدي","هُدًۭى","guidance","Guidée et chemin","الهدى والسبيل"]],"20:10":[["هدي","هُدًۭى","guidance","Guidée et chemin","الهدى والسبيل"]],"20:123":[["هدي","هُدًۭى","guidance","Guidée et chemin","الهدى والسبيل"]],"22:8":[["هدي","هُدًۭى","guidance","Guidée et chemin","الهدى والسبيل"]],"22:67":[["هدي","هُدًۭى","guidance","Guidée et chemin","الهدى والسبيل"]],"27:2":[["هدي","هُدًۭى","guidance","Guidée et chemin","الهدى والسبيل"]],"28:50":[["هدي","هُدًۭى","guidance","Guidée et chemin","الهدى والسبيل"]],"31:3":[["هدي","هُدًۭى","guidance","Guidée et chemin","الهدى والسبيل"]],"31:5":[["هدي","هُدًۭى","guidance","Guidée et chemin","الهدى والسبيل"]],"31:20":[["هدي","هُدًۭى","guidance","Guidée et chemin","الهدى والسبيل"]],"32:23":[["هدي","هُدًۭى","guidance","Guidée et chemin","الهدى والسبيل"]],"40:54":[["هدي","هُدًۭى","guidance","Guidée et chemin","الهدى والسبيل"]],"41:44":[["هدي","هُدًۭى","guidance","Guidée et chemin","الهدى والسبيل"]],"45:11":[["هدي","هُدًۭى","guidance","Guidée et chemin","الهدى والسبيل"]],"47:17":[["هدي","هُدًۭى","guidance","Guidée et chemin","الهدى والسبيل"]],"1:6":[["صرط","ٱلصِّرَٰطَ","guidance","Guidée et chemin","الهدى والسبيل"]],"36:66":[["صرط","ٱلصِّرَٰطَ","guidance","Guidée et chemin","الهدى والسبيل"]],"37:118":[["صرط","ٱلصِّرَٰطَ","guidance","Guidée et chemin","الهدى والسبيل"]],"16:125":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"2:154":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"2:190":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"2:195":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"2:217":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"2:218":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"2:244":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"2:246":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"2:261":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"],["حبب","حَبَّةٍ","nature","Végétation et cultures","النبات والزرع"]],"2:273":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"3:13":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"3:99":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"3:146":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"3:157":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"3:167":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"3:169":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"4:74":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"4:75":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"4:76":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"4:84":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"4:89":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"4:94":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"4:95":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"4:100":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"4:115":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"4:160":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"4:167":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"5:54":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"6:116":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"7:45":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"7:86":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"8:36":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"8:47":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"8:60":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"8:72":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"8:74":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"9:19":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"9:20":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"9:34":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"9:38":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"9:41":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"9:60":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"9:81":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"9:111":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"9:120":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"11:19":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"14:3":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"16:88":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"16:94":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"22:9":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"22:25":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"22:58":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"24:22":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"31:6":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"38:26":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"47:1":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"47:4":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"47:32":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"47:34":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"47:38":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"49:15":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"57:10":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"58:16":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"61:11":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"63:2":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"]],"73:20":[["سبل","سَبِيلِ","guidance","Guidée et chemin","الهدى والسبيل"],["فضل","فَضْلِ","gratitude","Reconnaissance et bienfaits","الشكر والنعم"],["زكو","ٱلزَّكَوٰةَ","generosite","Don et générosité","العطاء والإنفاق"]],"2:256":[["رشد","ٱلرُّشْدُ","guidance","Guidée et chemin","الهدى والسبيل"]],"14:7":[["شكر","شَكَرْتُمْ","gratitude","Reconnaissance et bienfaits","الشكر والنعم"]],"4:147":[["شكر","شَكَرْتُمْ","gratitude","Reconnaissance et bienfaits","الشكر والنعم"]],"1:2":[["حمد","ٱلْحَمْدُ","gratitude","Reconnaissance et bienfaits","الشكر والنعم"]],"6:1":[["حمد","ٱلْحَمْدُ","gratitude","Reconnaissance et bienfaits","الشكر والنعم"]],"7:43":[["حمد","ٱلْحَمْدُ","gratitude","Reconnaissance et bienfaits","الشكر والنعم"]],"10:10":[["حمد","ٱلْحَمْدُ","gratitude","Reconnaissance et bienfaits","الشكر والنعم"]],"14:39":[["حمد","ٱلْحَمْدُ","gratitude","Reconnaissance et bienfaits","الشكر والنعم"]],"16:75":[["حمد","ٱلْحَمْدُ","gratitude","Reconnaissance et bienfaits","الشكر والنعم"]],"17:111":[["حمد","ٱلْحَمْدُ","gratitude","Reconnaissance et bienfaits","الشكر والنعم"]],"18:1":[["حمد","ٱلْحَمْدُ","gratitude","Reconnaissance et bienfaits","الشكر والنعم"]],"23:28":[["حمد","ٱلْحَمْدُ","gratitude","Reconnaissance et bienfaits","الشكر والنعم"]],"27:59":[["حمد","ٱلْحَمْدُ","gratitude","Reconnaissance et bienfaits","الشكر والنعم"]],"27:93":[["حمد","ٱلْحَمْدُ","gratitude","Reconnaissance et bienfaits","الشكر والنعم"]],"28:70":[["حمد","ٱلْحَمْدُ","gratitude","Reconnaissance et bienfaits","الشكر والنعم"]],"29:63":[["حمد","ٱلْحَمْدُ","gratitude","Reconnaissance et bienfaits","الشكر والنعم"],["أرض","ٱلْأَرْضَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"30:18":[["حمد","ٱلْحَمْدُ","gratitude","Reconnaissance et bienfaits","الشكر والنعم"]],"31:25":[["حمد","ٱلْحَمْدُ","gratitude","Reconnaissance et bienfaits","الشكر والنعم"]],"34:1":[["حمد","ٱلْحَمْدُ","gratitude","Reconnaissance et bienfaits","الشكر والنعم"]],"35:1":[["حمد","ٱلْحَمْدُ","gratitude","Reconnaissance et bienfaits","الشكر والنعم"],["فطر","فَاطِرِ","creation","Création et ordre du monde","الخلق والكون"]],"35:34":[["حمد","ٱلْحَمْدُ","gratitude","Reconnaissance et bienfaits","الشكر والنعم"]],"39:29":[["حمد","ٱلْحَمْدُ","gratitude","Reconnaissance et bienfaits","الشكر والنعم"]],"39:74":[["حمد","ٱلْحَمْدُ","gratitude","Reconnaissance et bienfaits","الشكر والنعم"],["أرض","ٱلْأَرْضَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"39:75":[["حمد","ٱلْحَمْدُ","gratitude","Reconnaissance et bienfaits","الشكر والنعم"]],"40:65":[["حمد","ٱلْحَمْدُ","gratitude","Reconnaissance et bienfaits","الشكر والنعم"]],"45:36":[["حمد","ٱلْحَمْدُ","gratitude","Reconnaissance et bienfaits","الشكر والنعم"]],"64:1":[["حمد","ٱلْحَمْدُ","gratitude","Reconnaissance et bienfaits","الشكر والنعم"]],"16:18":[["نعم","نِعْمَةَ","gratitude","Reconnaissance et bienfaits","الشكر والنعم"]],"2:211":[["نعم","نِعْمَةَ","gratitude","Reconnaissance et bienfaits","الشكر والنعم"]],"5:7":[["نعم","نِعْمَةَ","gratitude","Reconnaissance et bienfaits","الشكر والنعم"]],"5:20":[["نعم","نِعْمَةَ","gratitude","Reconnaissance et bienfaits","الشكر والنعم"]],"14:6":[["نعم","نِعْمَةَ","gratitude","Reconnaissance et bienfaits","الشكر والنعم"]],"33:9":[["نعم","نِعْمَةَ","gratitude","Reconnaissance et bienfaits","الشكر والنعم"]],"43:13":[["نعم","نِعْمَةَ","gratitude","Reconnaissance et bienfaits","الشكر والنعم"]],"62:10":[["فضل","فَضْلِ","gratitude","Reconnaissance et bienfaits","الشكر والنعم"]],"12:38":[["فضل","فَضْلِ","gratitude","Reconnaissance et bienfaits","الشكر والنعم"]],"27:40":[["فضل","فَضْلِ","gratitude","Reconnaissance et bienfaits","الشكر والنعم"]],"57:29":[["فضل","فَضْلِ","gratitude","Reconnaissance et bienfaits","الشكر والنعم"]],"2:263":[["صدق","صَدَقَةٍۢ","generosite","Don et générosité","العطاء والإنفاق"]],"2:43":[["زكو","ٱلزَّكَوٰةَ","generosite","Don et générosité","العطاء والإنفاق"]],"2:83":[["زكو","ٱلزَّكَوٰةَ","generosite","Don et générosité","العطاء والإنفاق"],["ولد","وَبِٱلْوَٰلِدَيْنِ","famille","La parenté","القرابة والأسرة"]],"2:110":[["زكو","ٱلزَّكَوٰةَ","generosite","Don et générosité","العطاء والإنفاق"]],"2:177":[["زكو","ٱلزَّكَوٰةَ","generosite","Don et générosité","العطاء والإنفاق"],["صدق","صَدَقُوا۟","verite","Vérité et mensonge","الحق والصدق"]],"4:77":[["زكو","ٱلزَّكَوٰةَ","generosite","Don et générosité","العطاء والإنفاق"]],"4:162":[["زكو","ٱلزَّكَوٰةَ","generosite","Don et générosité","العطاء والإنفاق"]],"5:12":[["زكو","ٱلزَّكَوٰةَ","generosite","Don et générosité","العطاء والإنفاق"]],"5:55":[["زكو","ٱلزَّكَوٰةَ","generosite","Don et générosité","العطاء والإنفاق"]],"9:5":[["زكو","ٱلزَّكَوٰةَ","generosite","Don et générosité","العطاء والإنفاق"]],"9:11":[["زكو","ٱلزَّكَوٰةَ","generosite","Don et générosité","العطاء والإنفاق"]],"9:18":[["زكو","ٱلزَّكَوٰةَ","generosite","Don et générosité","العطاء والإنفاق"]],"9:71":[["زكو","ٱلزَّكَوٰةَ","generosite","Don et générosité","العطاء والإنفاق"]],"22:41":[["زكو","ٱلزَّكَوٰةَ","generosite","Don et générosité","العطاء والإنفاق"]],"22:78":[["زكو","ٱلزَّكَوٰةَ","generosite","Don et générosité","العطاء والإنفاق"]],"24:56":[["زكو","ٱلزَّكَوٰةَ","generosite","Don et générosité","العطاء والإنفاق"]],"27:3":[["زكو","ٱلزَّكَوٰةَ","generosite","Don et générosité","العطاء والإنفاق"]],"31:4":[["زكو","ٱلزَّكَوٰةَ","generosite","Don et générosité","العطاء والإنفاق"]],"33:33":[["زكو","ٱلزَّكَوٰةَ","generosite","Don et générosité","العطاء والإنفاق"]],"41:7":[["زكو","ٱلزَّكَوٰةَ","generosite","Don et générosité","العطاء والإنفاق"]],"58:13":[["زكو","ٱلزَّكَوٰةَ","generosite","Don et générosité","العطاء والإنفاق"]],"98:5":[["زكو","ٱلزَّكَوٰةَ","generosite","Don et générosité","العطاء والإنفاق"]],"2:254":[["نفق","أَنفِقُوا۟","generosite","Don et générosité","العطاء والإنفاق"]],"2:267":[["نفق","أَنفِقُوا۟","generosite","Don et générosité","العطاء والإنفاق"]],"9:53":[["نفق","أَنفِقُوا۟","generosite","Don et générosité","العطاء والإنفاق"]],"36:47":[["نفق","أَنفِقُوا۟","generosite","Don et générosité","العطاء والإنفاق"]],"38:39":[["عطو","عَطَآؤُنَا","generosite","Don et générosité","العطاء والإنفاق"]],"21:30":[["موه","ٱلْمَآءِ","eau","Eau et pluie","الماء والمطر"]],"7:50":[["موه","ٱلْمَآءِ","eau","Eau et pluie","الماء والمطر"]],"11:7":[["موه","ٱلْمَآءِ","eau","Eau et pluie","الماء والمطر"]],"11:43":[["موه","ٱلْمَآءِ","eau","Eau et pluie","الماء والمطر"]],"13:14":[["موه","ٱلْمَآءِ","eau","Eau et pluie","الماء والمطر"]],"25:54":[["موه","ٱلْمَآءِ","eau","Eau et pluie","الماء والمطر"]],"42:28":[["غيث","ٱلْغَيْثَ","eau","Eau et pluie","الماء والمطر"]],"31:34":[["غيث","ٱلْغَيْثَ","eau","Eau et pluie","الماء والمطر"]],"25:40":[["مطر","مَطَرَ","eau","Eau et pluie","الماء والمطر"]],"2:264":[["وبل","وَابِلٌۭ","eau","Eau et pluie","الماء والمطر"]],"2:265":[["وبل","وَابِلٌۭ","eau","Eau et pluie","الماء والمطر"],["طلل","فَطَلٌّۭ","eau","Eau et pluie","الماء والمطر"]],"3:191":[["خلق","خَلْقِ","creation","Création et ordre du monde","الخلق والكون"]],"40:57":[["خلق","خَلْقِ","creation","Création et ordre du monde","الخلق والكون"]],"67:3":[["خلق","خَلْقِ","creation","Création et ordre du monde","الخلق والكون"]],"6:14":[["فطر","فَاطِرِ","creation","Création et ordre du monde","الخلق والكون"]],"14:10":[["فطر","فَاطِرِ","creation","Création et ordre du monde","الخلق والكون"]],"2:117":[["بدع","بَدِيعُ","creation","Création et ordre du monde","الخلق والكون"]],"6:101":[["بدع","بَدِيعُ","creation","Création et ordre du monde","الخلق والكون"]],"3:6":[["صور","يُصَوِّرُكُمْ","creation","Création et ordre du monde","الخلق والكون"]],"67:2":[["حيي","وَٱلْحَيَوٰةَ","vie","Vie et mort","الحياة والموت"],["موت","ٱلْمَوْتَ","vie","Vie et mort","الحياة والموت"]],"2:94":[["موت","ٱلْمَوْتَ","vie","Vie et mort","الحياة والموت"]],"3:143":[["موت","ٱلْمَوْتَ","vie","Vie et mort","الحياة والموت"]],"3:168":[["موت","ٱلْمَوْتَ","vie","Vie et mort","الحياة والموت"]],"34:14":[["موت","ٱلْمَوْتَ","vie","Vie et mort","الحياة والموت"]],"39:42":[["موت","ٱلْمَوْتَ","vie","Vie et mort","الحياة والموت"]],"44:56":[["موت","ٱلْمَوْتَ","vie","Vie et mort","الحياة والموت"]],"56:60":[["موت","ٱلْمَوْتَ","vie","Vie et mort","الحياة والموت"]],"62:6":[["موت","ٱلْمَوْتَ","vie","Vie et mort","الحياة والموت"]],"62:8":[["موت","ٱلْمَوْتَ","vie","Vie et mort","الحياة والموت"]],"22:7":[["بعث","يَبْعَثُ","vie","Vie et mort","الحياة والموت"]],"16:38":[["بعث","يَبْعَثُ","vie","Vie et mort","الحياة والموت"]],"67:15":[["نشر","ٱلنُّشُورُ","vie","Vie et mort","الحياة والموت"],["أرض","ٱلْأَرْضَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"35:9":[["نشر","ٱلنُّشُورُ","vie","Vie et mort","الحياة والموت"],["أرض","ٱلْأَرْضَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"2:22":[["أرض","ٱلْأَرْضَ","terre","La terre et ses reliefs","الأرض وتضاريسها"],["ثمر","ٱلثَّمَرَٰتِ","nature","Végétation et cultures","النبات والزرع"]],"2:71":[["أرض","ٱلْأَرْضَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"5:21":[["أرض","ٱلْأَرْضَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"7:100":[["أرض","ٱلْأَرْضَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"7:128":[["أرض","ٱلْأَرْضَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"12:80":[["أرض","ٱلْأَرْضَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"13:3":[["أرض","ٱلْأَرْضَ","terre","La terre et ses reliefs","الأرض وتضاريسها"],["ثمر","ٱلثَّمَرَٰتِ","nature","Végétation et cultures","النبات والزرع"]],"13:41":[["أرض","ٱلْأَرْضَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"14:14":[["أرض","ٱلْأَرْضَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"16:45":[["أرض","ٱلْأَرْضَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"16:65":[["أرض","ٱلْأَرْضَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"17:37":[["أرض","ٱلْأَرْضَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"17:104":[["أرض","ٱلْأَرْضَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"18:47":[["أرض","ٱلْأَرْضَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"19:40":[["أرض","ٱلْأَرْضَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"20:4":[["أرض","ٱلْأَرْضَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"20:53":[["أرض","ٱلْأَرْضَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"21:44":[["أرض","ٱلْأَرْضَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"21:105":[["أرض","ٱلْأَرْضَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"22:5":[["أرض","ٱلْأَرْضَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"27:61":[["أرض","ٱلْأَرْضَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"28:81":[["أرض","ٱلْأَرْضَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"29:40":[["أرض","ٱلْأَرْضَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"30:9":[["أرض","ٱلْأَرْضَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"30:19":[["أرض","ٱلْأَرْضَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"30:50":[["أرض","ٱلْأَرْضَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"34:9":[["أرض","ٱلْأَرْضَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"40:64":[["أرض","ٱلْأَرْضَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"41:9":[["أرض","ٱلْأَرْضَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"41:39":[["أرض","ٱلْأَرْضَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"43:10":[["أرض","ٱلْأَرْضَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"54:12":[["أرض","ٱلْأَرْضَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"57:17":[["أرض","ٱلْأَرْضَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"67:16":[["أرض","ٱلْأَرْضَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"71:19":[["أرض","ٱلْأَرْضَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"77:25":[["أرض","ٱلْأَرْضَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"78:6":[["أرض","ٱلْأَرْضَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"80:26":[["أرض","ٱلْأَرْضَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"7:143":[["جبل","ٱلْجَبَلِ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"14:37":[["ودي","بِوَادٍ","terre","La terre et ses reliefs","الأرض وتضاريسها"],["ثمر","ٱلثَّمَرَٰتِ","nature","Végétation et cultures","النبات والزرع"]],"2:50":[["بحر","ٱلْبَحْرَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"7:138":[["بحر","ٱلْبَحْرَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"10:90":[["بحر","ٱلْبَحْرَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"16:14":[["بحر","ٱلْبَحْرَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"26:63":[["بحر","ٱلْبَحْرَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"44:24":[["بحر","ٱلْبَحْرَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"45:12":[["بحر","ٱلْبَحْرَ","terre","La terre et ses reliefs","الأرض وتضاريسها"]],"26:89":[["قلب","بِقَلْبٍۢ","coeur","Le cœur et les facultés","القلب والفؤاد"]],"37:84":[["قلب","بِقَلْبٍۢ","coeur","Le cœur et les facultés","القلب والفؤاد"]],"50:33":[["قلب","بِقَلْبٍۢ","coeur","Le cœur et les facultés","القلب والفؤاد"]],"94:1":[["صدر","صَدْرَكَ","coeur","Le cœur et les facultés","القلب والفؤاد"]],"91:7":[["نفس","وَنَفْسٍۢ","coeur","Le cœur et les facultés","القلب والفؤاد"]],"17:23":[["ولد","وَبِٱلْوَٰلِدَيْنِ","famille","La parenté","القرابة والأسرة"]],"4:36":[["ولد","وَبِٱلْوَٰلِدَيْنِ","famille","La parenté","القرابة والأسرة"]],"6:151":[["ولد","وَبِٱلْوَٰلِدَيْنِ","famille","La parenté","القرابة والأسرة"]],"12:4":[["أبو","لِأَبِيهِ","famille","La parenté","القرابة والأسرة"]],"6:74":[["أبو","لِأَبِيهِ","famille","La parenté","القرابة والأسرة"]],"9:114":[["أبو","لِأَبِيهِ","famille","La parenté","القرابة والأسرة"]],"19:42":[["أبو","لِأَبِيهِ","famille","La parenté","القرابة والأسرة"]],"21:52":[["أبو","لِأَبِيهِ","famille","La parenté","القرابة والأسرة"]],"26:70":[["أبو","لِأَبِيهِ","famille","La parenté","القرابة والأسرة"]],"37:85":[["أبو","لِأَبِيهِ","famille","La parenté","القرابة والأسرة"]],"43:26":[["أبو","لِأَبِيهِ","famille","La parenté","القرابة والأسرة"]],"60:4":[["أبو","لِأَبِيهِ","famille","La parenté","القرابة والأسرة"]],"28:7":[["أمم","أُمِّ","famille","La parenté","القرابة والأسرة"]],"28:10":[["أمم","أُمِّ","famille","La parenté","القرابة والأسرة"]],"43:4":[["أمم","أُمِّ","famille","La parenté","القرابة والأسرة"]],"12:8":[["أخو","وَأَخُوهُ","famille","La parenté","القرابة والأسرة"]],"3:38":[["ذرر","ذُرِّيَّةًۭ","famille","La parenté","القرابة والأسرة"]],"4:9":[["ذرر","ذُرِّيَّةًۭ","famille","La parenté","القرابة والأسرة"]],"7:173":[["ذرر","ذُرِّيَّةًۭ","famille","La parenté","القرابة والأسرة"]],"10:58":[["فرح","فَلْيَفْرَحُوا۟","joie","Joie et tristesse","الفرح والحزن"]],"12:86":[["حزن","وَحُزْنِىٓ","joie","Joie et tristesse","الفرح والحزن"]],"2:25":[["بشر","وَبَشِّرِ","joie","Joie et tristesse","الفرح والحزن"]],"2:155":[["بشر","وَبَشِّرِ","joie","Joie et tristesse","الفرح والحزن"]],"2:223":[["بشر","وَبَشِّرِ","joie","Joie et tristesse","الفرح والحزن"]],"9:3":[["بشر","وَبَشِّرِ","joie","Joie et tristesse","الفرح والحزن"]],"9:112":[["بشر","وَبَشِّرِ","joie","Joie et tristesse","الفرح والحزن"]],"10:2":[["بشر","وَبَشِّرِ","joie","Joie et tristesse","الفرح والحزن"]],"10:87":[["بشر","وَبَشِّرِ","joie","Joie et tristesse","الفرح والحزن"]],"22:34":[["بشر","وَبَشِّرِ","joie","Joie et tristesse","الفرح والحزن"]],"22:37":[["بشر","وَبَشِّرِ","joie","Joie et tristesse","الفرح والحزن"]],"33:47":[["بشر","وَبَشِّرِ","joie","Joie et tristesse","الفرح والحزن"]],"61:13":[["بشر","وَبَشِّرِ","joie","Joie et tristesse","الفرح والحزن"]],"76:11":[["سرر","وَسُرُورًۭا","joie","Joie et tristesse","الفرح والحزن"]],"17:81":[["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"],["بطل","ٱلْبَـٰطِلُ","verite","Vérité et mensonge","الحق والصدق"]],"2:26":[["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"]],"2:91":[["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"]],"2:109":[["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"]],"2:144":[["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"]],"2:147":[["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"]],"3:60":[["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"]],"3:62":[["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"]],"6:66":[["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"]],"6:73":[["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"]],"7:8":[["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"]],"7:118":[["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"]],"9:48":[["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"]],"10:32":[["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"]],"10:76":[["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"]],"10:94":[["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"]],"10:108":[["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"]],"11:17":[["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"]],"11:45":[["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"]],"11:120":[["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"]],"12:51":[["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"]],"13:1":[["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"]],"13:19":[["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"]],"18:29":[["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"]],"21:97":[["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"]],"22:6":[["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"]],"22:54":[["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"]],"22:62":[["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"],["بطل","ٱلْبَـٰطِلُ","verite","Vérité et mensonge","الحق والصدق"]],"23:71":[["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"]],"23:116":[["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"]],"24:25":[["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"]],"24:49":[["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"]],"25:26":[["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"]],"28:48":[["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"]],"28:53":[["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"]],"31:30":[["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"],["بطل","ٱلْبَـٰطِلُ","verite","Vérité et mensonge","الحق والصدق"]],"32:3":[["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"]],"34:49":[["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"],["بطل","ٱلْبَـٰطِلُ","verite","Vérité et mensonge","الحق والصدق"]],"35:31":[["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"]],"41:53":[["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"]],"42:18":[["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"]],"43:29":[["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"]],"43:30":[["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"]],"47:2":[["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"]],"78:39":[["حقق","ٱلْحَقُّ","verite","Vérité et mensonge","الحق والصدق"]],"29:3":[["صدق","صَدَقُوا۟","verite","Vérité et mensonge","الحق والصدق"]],"9:43":[["صدق","صَدَقُوا۟","verite","Vérité et mensonge","الحق والصدق"]],"33:23":[["صدق","صَدَقُوا۟","verite","Vérité et mensonge","الحق والصدق"]],"47:21":[["صدق","صَدَقُوا۟","verite","Vérité et mensonge","الحق والصدق"]],"41:42":[["بطل","ٱلْبَـٰطِلُ","verite","Vérité et mensonge","الحق والصدق"]],"16:105":[["كذب","ٱلْكَذِبَ","verite","Vérité et mensonge","الحق والصدق"]],"3:75":[["كذب","ٱلْكَذِبَ","verite","Vérité et mensonge","الحق والصدق"]],"3:78":[["كذب","ٱلْكَذِبَ","verite","Vérité et mensonge","الحق والصدق"]],"3:94":[["كذب","ٱلْكَذِبَ","verite","Vérité et mensonge","الحق والصدق"]],"4:50":[["كذب","ٱلْكَذِبَ","verite","Vérité et mensonge","الحق والصدق"]],"5:103":[["كذب","ٱلْكَذِبَ","verite","Vérité et mensonge","الحق والصدق"]],"10:60":[["كذب","ٱلْكَذِبَ","verite","Vérité et mensonge","الحق والصدق"]],"10:69":[["كذب","ٱلْكَذِبَ","verite","Vérité et mensonge","الحق والصدق"]],"16:62":[["كذب","ٱلْكَذِبَ","verite","Vérité et mensonge","الحق والصدق"]],"16:116":[["كذب","ٱلْكَذِبَ","verite","Vérité et mensonge","الحق والصدق"]],"61:7":[["كذب","ٱلْكَذِبَ","verite","Vérité et mensonge","الحق والصدق"]],"48:29":[["زرع","كَزَرْعٍ","nature","Végétation et cultures","النبات والزرع"]],"2:126":[["ثمر","ٱلثَّمَرَٰتِ","nature","Végétation et cultures","النبات والزرع"]],"2:266":[["ثمر","ٱلثَّمَرَٰتِ","nature","Végétation et cultures","النبات والزرع"]],"7:57":[["ثمر","ٱلثَّمَرَٰتِ","nature","Végétation et cultures","النبات والزرع"]],"7:130":[["ثمر","ٱلثَّمَرَٰتِ","nature","Végétation et cultures","النبات والزرع"]],"14:32":[["ثمر","ٱلثَّمَرَٰتِ","nature","Végétation et cultures","النبات والزرع"]],"16:11":[["ثمر","ٱلثَّمَرَٰتِ","nature","Végétation et cultures","النبات والزرع"]],"16:69":[["ثمر","ٱلثَّمَرَٰتِ","nature","Végétation et cultures","النبات والزرع"]],"47:15":[["ثمر","ٱلثَّمَرَٰتِ","nature","Végétation et cultures","النبات والزرع"]]};
  document.addEventListener("DOMContentLoaded",()=>{
    if(self.CADRE||self!==top)return;
    const sb=document.getElementById("sb");if(!sb)return;
    const relier=()=>{
      if(sb.querySelector(".famille-mot-lien"))return;
      const mot=sb.querySelector(".big"),racine=sb.querySelector(".root");
      if(!mot||!racine)return;
      const form=mot.textContent.trim().split(/\s+/)[0].normalize("NFC");
      const root=racine.textContent.replace(/\s/g,"");
      const matches=(famillesMotIndex[S+":"+V]||[]).filter(r=>r[0]===root&&r[1].normalize("NFC")===form);
      if(!matches.length)return;
      const bloc=document.createElement("div");bloc.className="famille-mot-lien";
      for(const [, ,id,fr,ar] of matches){
        const a=document.createElement("a");a.href="../vocabulaire.html?lecture=1#familles/"+id;
        a.textContent=texteRepere("Famille de sens · "+fr+" ›","الحقل الدلالي · "+ar+" ‹");
        bloc.append(a);
      }
      const mov=sb.querySelector(".mov");if(mov)mov.before(bloc);else sb.append(bloc);
    };
    new MutationObserver(relier).observe(sb,{childList:true,subtree:true});
  });
  // Repères grammaticaux : texte et indices préservés, aucun découpage des liaisons arabes.
  document.addEventListener("DOMContentLoaded",()=>{
    const ar=document.getElementById("ar"),sb=document.getElementById("sb");
    if(!ar||!sb||!self.CONNECTEURS)return;
    function info(b){
      if(!b || !Number.isInteger(+b.dataset.i))return {};
      const x=verset(),i=+b.dataset.i;
      return x?{base:CONNECTEURS.identifier(x.w[i],S,V,i),pre:CONNECTEURS.prefixe?.(x.w[i],S,V,i)}:{};
    }
    function marquePrefixe(el,pre){
      const wa=pre?.marque&&pre.prefix==="وَ",fa=pre?.marque&&pre.prefix==="فَ";
      el.classList.toggle("prefixe-fa",!!fa);
      const old=el.querySelector(":scope > .prefixe-wa");
      if(old&&!wa){old.replaceWith(document.createTextNode(old.textContent));el.normalize()}
      if(!wa||old)return;
      const n=el.firstChild;
      if(n?.nodeType!==3)return;
      const m=n.textContent.match(/^و[\u064b-\u065f\u0670]*/u);
      if(!m)return;
      const span=document.createElement("span");span.className="prefixe-wa";span.textContent=m[0];
      n.splitText(m[0].length);n.replaceWith(span);
    }
    function marquer(){
      for(const b of ar.querySelectorAll("button.w[data-i]")){
        const {base,pre}=info(b);
        b.classList.toggle("c-connecteur",!!base);marquePrefixe(b,pre);
      }
    }
    function fiche(){
      if(sb.querySelector(".connecteur-role"))return;
      const mot=sb.querySelector(".big"),b=ar.querySelector("button.w.on[data-i]"),{base,pre}=info(b);
      if(!mot||(!base&&!pre)||mot.textContent.trim()!==b.textContent.trim())return;
      mot.classList.toggle("c-connecteur",!!base);marquePrefixe(mot,pre);
      const bloc=document.createElement("div");bloc.className="connecteur-role";
      const titre=document.createElement("strong");titre.textContent=texteRepere("Fonction grammaticale","الوظيفة النحوية");bloc.append(titre);
      for(const d of [pre,base].filter(Boolean)){
        const p=document.createElement("div");p.textContent=(d.prefix?d.prefix+" · ":"")+texteRepere(d.role,d.arFunc);bloc.append(p);
        if(!self.CADRE&&self===top){
          const lien=document.createElement("div");lien.className="famille-mot-lien";
          const a=document.createElement("a");a.href="../vocabulaire.html?lecture=1#familles/"+d.famille;
          a.textContent=texteRepere(d.nom+" ›",d.nomAr+" ‹");lien.append(a);bloc.append(lien);
        }
      }
      const mov=sb.querySelector(".mov");if(mov)mov.before(bloc);else sb.append(bloc);
    }
    new MutationObserver(marquer).observe(ar,{childList:true});
    new MutationObserver(fiche).observe(sb,{childList:true,subtree:true});
    marquer();fiche();
    addEventListener("pageshow",marquer);
  });
  const cssFamilleMot=document.createElement("style");
  cssFamilleMot.textContent="#sheet .famille-mot-lien{display:grid;margin:12px 0;border-top:1px solid var(--line)}#sheet .famille-mot-lien a{display:flex;align-items:center;min-height:44px;color:var(--or,var(--red));font-size:14px;text-decoration:none;padding:8px 0}";
  document.head.append(cssFamilleMot);
  // Atlas : le même tiroir que la fiche d'un mot, sans modifier le verset ou son fragment.
  // Expressions : les bornes sont calculées exclusivement à partir des extraits exacts de l'Atlas.
  const indexExpressions=new Map();
  for(const g of echosCoraniques){
    if(g[5]!=="expression"||!g[7]?.id)continue;
    for(const r of g[4]){
      const extraits=typeof r[5]==="string"?r[5].split("\n"):[];
      if(extraits.length!==r[2]-r[1]+1)continue;
      extraits.forEach((extrait,i)=>{
        const k=r[0]+":"+(r[1]+i);
        if(!indexExpressions.has(k))indexExpressions.set(k,[]);
        indexExpressions.get(k).push({g,extrait});
      });
    }
  }
  function expressionBornes(mots,extrait){
    let trouve=null;
    for(let i=0;i<mots.length;i++){
      let t="";
      for(let j=i;j<mots.length;j++){
        t+=(j===i?"":" ")+mots[j];
        if(t===extrait){if(trouve)return null;trouve=[i,j+1];break}
        if(!extrait.startsWith(t+" "))break;
      }
    }
    return trouve;
  }
  let atlasDeclencheur=null,expressionFrame=0;
  function programmerExpressions(){
    if(!expressionFrame)expressionFrame=requestAnimationFrame(()=>{expressionFrame=0;peindreExpressions()});
  }
  function expressionBoutons(hint,marques){
    let actions=hint.querySelector(".expression-hint-actions");
    const signature=marques.map(m=>m.g[7].id).join("|");
    if(!signature){
      actions?.remove();hint.classList.remove("expression-hint-active");
      hint.querySelector(".expression-hint-original")?.removeAttribute("aria-hidden");return;
    }
    let original=hint.querySelector(".expression-hint-original");
    if(!original){
      original=document.createElement("span");original.className="expression-hint-original";
      for(const n of Array.from(hint.childNodes))if(n!==actions)original.append(n);
      hint.prepend(original);
    }
    original.setAttribute("aria-hidden","true");hint.classList.add("expression-hint-active");
    if(actions?.dataset.signature===signature)return;
    actions?.remove();actions=document.createElement("span");actions.className="expression-hint-actions";
    actions.dataset.signature=signature;
    for(const {g} of marques){
      const b=document.createElement("button");b.type="button";b.className="expression-marker";b.dataset.sansSwipe="";
      b.setAttribute("aria-haspopup","dialog");b.setAttribute("aria-controls","sheet");b.setAttribute("aria-expanded","false");
      const titre=texteRepere(g[0],g[1]),n=g[4].length;
      const label=marques.length===1?texteRepere("Expression récurrente","تعبير متكرر"):titre;
      b.title=titre+" · "+n+" "+texteRepere("occurrences","مواضع");
      b.setAttribute("aria-label",texteRepere("Explorer : ","استكشف: ")+b.title);
      const signe=document.createElement("span");signe.className="expression-marker-signe";signe.setAttribute("aria-hidden","true");
      const texte=document.createElement("span");texte.className="expression-marker-label";texte.textContent=label+" · "+n;
      b.append(signe,texte);b.addEventListener("click",e=>{e.stopPropagation();ouvrirAtlas(g[7].id,b)});actions.append(b);
    }
    hint.append(actions);
  }
  function peindreExpressions(){
    const ar=document.getElementById("ar"),hint=document.querySelector("#fAr .hint");if(!ar||!hint)return;
    ar.querySelector(".expression-lines")?.remove();ar.classList.remove("expression-reperes");
    const liste=atlasDisponible()?indexExpressions.get(S+":"+V):null;
    const v=liste?verset():null,marques=[];
    if(v?.w?.length){
      const mots=v.w.map(w=>w.a),visibles=Array.from(ar.querySelectorAll("button.w[data-i]"));
      for(const {g,extrait} of liste){
        const bornes=expressionBornes(mots,extrait);if(!bornes)continue;
        const boutons=visibles.filter(b=>+b.dataset.i>=bornes[0]&&+b.dataset.i<bornes[1]);
        if(boutons.length)marques.push({g,boutons});
      }
    }
    expressionBoutons(hint,marques);
    if(!marques.length)return;
    ar.classList.add("expression-reperes");
    const layer=document.createElement("span");layer.className="expression-lines";layer.setAttribute("aria-hidden","true");
    const font=parseFloat(getComputedStyle(ar).fontSize)||32;
    for(const {boutons} of marques){
      const lignes=[];
      for(const b of boutons){
        if(!b.offsetWidth||!b.offsetHeight)continue;
        const x=b.offsetLeft,y=b.offsetTop,w=b.offsetWidth,h=b.offsetHeight;
        const milieu=y+h/2;let l=lignes.find(l=>Math.abs(l.milieu-milieu)<font*.65);
        if(!l){l={milieu,gauche:x,droite:x+w,bas:y+h};lignes.push(l)}
        else{l.gauche=Math.min(l.gauche,x);l.droite=Math.max(l.droite,x+w);l.bas=Math.max(l.bas,y+h)}
      }
      for(const l of lignes){
        const trait=document.createElement("span");trait.className="expression-line";
        trait.style.left=l.gauche+"px";trait.style.width=(l.droite-l.gauche)+"px";
        trait.style.top=(l.bas-Math.max(4,font*.10))+"px";layer.append(trait);
      }
    }
    ar.append(layer);
  }
  function initialiserExpressions(){
    const ar=document.getElementById("ar");if(!ar)return;
    new MutationObserver(records=>{
      if(records.some(r=>[...r.addedNodes,...r.removedNodes].some(n=>n.nodeType===1&&n.matches("button.w"))))programmerExpressions();
    }).observe(ar,{childList:true});
    if(typeof ResizeObserver==="function")new ResizeObserver(programmerExpressions).observe(ar);
    addEventListener("resize",programmerExpressions);addEventListener("pageshow",programmerExpressions);
    document.addEventListener("transition-lecture-change",programmerExpressions);
    document.fonts?.ready.then(programmerExpressions);document.fonts?.addEventListener("loadingdone",programmerExpressions);
    programmerExpressions();
  }
  function atlasDisponible(){return !!(S&&V&&!self.CADRE&&self===top&&!self.tesbihLecture&&!self.dialogueRepere&&!passerelle&&echosPour(S,V).length)}
  function majAtlas(){
    const b=document.getElementById("atlas-verset");if(!b)return;
    b.hidden=!atlasDisponible();
    b.title=texteRepere("Versets liés","الآيات المرتبطة");
    b.setAttribute("aria-label",b.title);
  }
  function fermerAtlas(retour=false){
    const d=document.getElementById("atlas-tiroir");if(!d)return;
    document.getElementById("sheet")?.classList.remove("open");
    document.getElementById("scrim")?.classList.remove("open");
    d.remove();
    const b=document.getElementById("atlas-verset");
    const cible=atlasDeclencheur;atlasDeclencheur=null;cible?.setAttribute("aria-expanded","false");
    if(b){b.setAttribute("aria-expanded","false");if(retour&&!b.hidden)(cible?.isConnected?cible:b).focus({preventScroll:true})}
  }
  function ouvrirAtlas(expressionId=null,declencheur=null){
    const b=document.getElementById("atlas-verset"),sb=document.getElementById("sb"),sh=document.getElementById("sheet"),sc=document.getElementById("scrim");
    if(!atlasDisponible()||!b||!sb||!sh||!sc)return;
    if(sh.classList.contains("open")&&sb.querySelector("#atlas-tiroir")){fermerAtlas(true);return}
    const d=document.createElement("section");d.id="atlas-tiroir";d.dataset.sansSwipe="";
    d.setAttribute("aria-labelledby","atlas-tiroir-titre");
    const h=document.createElement("h2");h.id="atlas-tiroir-titre";h.textContent=b.title;
    const f=document.createElement("iframe");f.id="atlas-tiroir-vue";f.title=b.title;
    const url=new URL("versets-lies.html",racineEchos);url.searchParams.set("ref",S+":"+V);url.searchParams.set("embed","1");
    if(expressionId&&indexExpressions.get(S+":"+V)?.some(m=>m.g[7].id===expressionId))url.searchParams.set("expression",expressionId);
    else if(expressionId&&(rectificationsParVerset.get(S+":"+V)?.[7].famille===expressionId||consolationsParVerset.get(S+":"+V)?.[7].famille===expressionId))url.searchParams.set("family",expressionId);
    atlasDeclencheur=declencheur||b;atlasDeclencheur.setAttribute("aria-expanded","true");
    f.src=url.href;d.append(h,f);sb.replaceChildren(d);
    sh.classList.add("open");sc.classList.add("open");sh.scrollTop=0;
    b.setAttribute("aria-expanded","true");
    document.getElementById("sx")?.focus({preventScroll:true});
  }
  // Seul l'Atlas ouvert dans le tiroir courant peut demander le lecteur associé.
  self.atlasFermerDepuisTiroir=source=>{
    const f=document.querySelector("#sheet.open #atlas-tiroir-vue");
    if(f&&source===f.contentWindow)fermerAtlas(true);
  };
  self.atlasLireDepuisTiroir=async(source,n,apres)=>{
    const f=document.querySelector("#sheet.open #atlas-tiroir-vue"),origineS=S,origineV=V;
    if(!f||source!==f.contentWindow||!n||!Number.isInteger(n.s)||!Number.isInteger(n.v)||!Number.isInteger(n.end)||n.v<1||n.end<n.v)throw Error("Atlas");
    await chargerCadreEchos();
    if(!f.isConnected||!f.closest("#sheet.open")||S!==origineS||V!==origineV)return;
    const m=SOURATES.find(x=>x.n===n.s);if(!m||n.end>m.versets)throw Error("Référence");
    self.lecture?.stop?.();
    CarteCadre.plein({items:Array.from({length:n.end-n.v+1},(_,i)=>({s:n.s,v:n.v+i})),query:"&atlas=1",libelle:texteRepere("Atlas · ","الأطلس · ")+n.s+":"+n.v+(n.end>n.v?"–"+n.end:""),apres:()=>{if(f.isConnected){f.focus({preventScroll:true});apres?.()}}});
  };
  const cssAtlasTiroir=document.createElement("style");
  cssAtlasTiroir.textContent=`
    #ar.expression-reperes{position:relative;--expression-gold:light-dark(#946a15,#dfbd64)}
    .expression-lines{position:absolute;inset:0;pointer-events:none;display:block;color:var(--expression-gold)}
    .expression-line{position:absolute;height:5px;border:1.5px solid currentColor;border-top:0;border-radius:0 0 4px 4px;opacity:.85}
    #fAr .hint.expression-hint-active{position:relative}
    .expression-hint-active .expression-hint-original{visibility:hidden}
    .expression-hint-actions{position:absolute;inset:0 0 auto;display:flex;justify-content:center;align-items:flex-start;gap:6px;pointer-events:none;z-index:1}
    .expression-marker{pointer-events:auto;touch-action:manipulation;min-height:44px;max-width:100%;min-width:0;display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:0 8px;border:0;background:none;font:inherit;font-size:12px;font-weight:600;line-height:1.2;color:light-dark(#80590e,#dfbd64);cursor:pointer;border-radius:8px}
    .expression-marker:focus-visible{outline:2px solid currentColor;outline-offset:-2px}
    .expression-marker-label{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .expression-marker-signe{display:inline-block;flex:0 0 15px;height:7px;border:1.5px solid currentColor;border-top:0;border-radius:0 0 3px 3px}
    html.sans-couleurs #ar.expression-reperes{--expression-gold:var(--mut)}
    html.sans-couleurs .expression-marker{color:var(--mut)}
    #page.avec-lien .expression-hint-actions,#page.avec-lien .expression-lines{display:none}
    #page #atlas-verset{position:absolute;bottom:12px;left:62px;z-index:3;width:42px;height:42px;border-radius:99px;border:1px solid var(--line);background:var(--card);color:var(--or,var(--red));display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer;touch-action:manipulation}
    #page #atlas-verset[hidden],#page.avec-lien #atlas-verset{display:none!important}
    #page #atlas-verset svg{pointer-events:none}
    #page:has(#atlas-verset[hidden]) #lampe{left:62px}
    @media(max-width:400px){
      #page:has(#atlas-verset[hidden]):has(#lampe:not([hidden])){--pas-action:calc((100% - 12px) / 6)}
      #page:has(#atlas-verset[hidden]):has(#lampe:not([hidden])) :is(#retourner-verset,#repeter-sourate,#lampe,#auto-lecture,#son,#partage,#coeur){width:min(42px,calc(var(--pas-action) - 4px));height:auto;aspect-ratio:1;bottom:12px}
      #page:has(#atlas-verset[hidden]):has(#lampe:not([hidden])) :is(#retourner-verset,#repeter-sourate){left:8px}
      #page:has(#atlas-verset[hidden]):has(#lampe:not([hidden])) #lampe{left:calc(8px + var(--pas-action))}
      #page:has(#atlas-verset[hidden]):has(#lampe:not([hidden])) #coeur{right:8px}
      #page:has(#atlas-verset[hidden]):has(#lampe:not([hidden])) #partage{right:calc(8px + var(--pas-action))}
      #page:has(#atlas-verset[hidden]):has(#lampe:not([hidden])) #son{right:calc(8px + 2 * var(--pas-action))}
      #page:has(#atlas-verset[hidden]):has(#lampe:not([hidden])) #auto-lecture{right:calc(8px + 3 * var(--pas-action))}
      #page:has(#atlas-verset:not([hidden])){--pas-action:calc((100% - 12px) / 7)}
      #page:has(#atlas-verset:not([hidden])) :is(#retourner-verset,#repeter-sourate,#atlas-verset,#lampe,#auto-lecture,#son,#partage,#coeur){width:min(42px,calc(var(--pas-action) - 4px));height:auto;aspect-ratio:1;bottom:12px}
      #page:has(#atlas-verset:not([hidden])) :is(#retourner-verset,#repeter-sourate){left:8px}
      #page:has(#atlas-verset:not([hidden])) #atlas-verset{left:calc(8px + var(--pas-action))}
      #page:has(#atlas-verset:not([hidden])) #lampe{left:calc(8px + 2 * var(--pas-action))}
      #page:has(#atlas-verset:not([hidden])) #coeur{right:8px}
      #page:has(#atlas-verset:not([hidden])) #partage{right:calc(8px + var(--pas-action))}
      #page:has(#atlas-verset:not([hidden])) #son{right:calc(8px + 2 * var(--pas-action))}
      #page:has(#atlas-verset:not([hidden])) #auto-lecture{right:calc(8px + 3 * var(--pas-action))}
    }
    #sheet:has(#atlas-tiroir){padding-inline:10px;padding-bottom:calc(12px + env(safe-area-inset-bottom));overflow:hidden}
    #atlas-tiroir{touch-action:pan-y}
    #atlas-tiroir-titre{text-align:center;margin:0 44px 10px;font-size:18px;line-height:1.5;color:var(--ink)}
    #atlas-tiroir-vue{display:block;border:0;width:100%;height:min(660px,max(120px,calc(82vh - 96px)));height:min(660px,max(120px,calc(82dvh - 96px)));background:var(--card);border-radius:12px}
    @media(max-height:430px){#atlas-tiroir-vue{height:calc(82vh - 90px);height:calc(82dvh - 90px)}}
  `;
  document.head.append(cssAtlasTiroir);
  function majLampe() {
    majAtlas();
    var b = document.getElementById("lampe"); if (!b) return;
    const perspective=!!(S&&self.PERSPECTIVE&&self.PERSPECTIVE[S+":"+V]);
    const echos=!!(S&&echosPour(S,V,passageEtiquette()).length);
    const contrasts=!!contrastesPour(S,V).length;
    b.hidden=!(perspective||echos||contrasts);
    const titre=perspective?texteRepere("Perspective du verset","تدبر الآية"):contrasts?texteRepere("Contrastes coraniques","المتقابلات القرآنية"):texteRepere("Échos coraniques","أصداء قرآنية");b.title=titre;b.setAttribute("aria-label",titre);
  }
  function ouvrirPerspective() {
    var h = self.perspectiveHTML && self.perspectiveHTML(S, V); const contrasts=sectionContrastes(contrastesPour(S,V),!h); const echos=sectionEchos(echosPour(S,V,passageEtiquette()),!h&&!contrasts); if (!h&&!echos&&!contrasts) return;
    var sb = document.getElementById("sb"), sh = document.getElementById("sheet"), sc = document.getElementById("scrim"); if (!sb || !sh) return;
    sb.innerHTML = h || ""; if(contrasts)sb.append(contrasts); if(echos)sb.append(echos); sh.classList.add("open"); if (sc) sc.classList.add("open"); sh.scrollTop = 0;
    var x = document.getElementById("sx"); if (x) x.focus({ preventScroll: true });
  }
  // Repères éditoriaux par références, indépendants du découpage et des mots.
  // Repères éditoriaux : distinctions pédagogiques, pas une classification théologique exhaustive.
  // Les références sont vérifiées dans le corpus ; aucun repère automatique au simple mot āya.
  const passagesEtiquetes = {
    2: [
      [17,18,"parabole","Le feu qui s’éteint","النار التي انطفأت","La lumière perdue illustre la situation de ceux dont la foi déclarée ne correspond pas à leur attitude intérieure.","يُصوّر ذهاب النور حال من لا يوافق إيمانُهم المعلن ما في قلوبهم."],
      [19,20,"parabole","L’orage et les éclairs","المطر والبرق","Cette seconde image décrit une marche interrompue par l’obscurité : on avance quand la lumière apparaît, puis on s’arrête.","يُصوّر المثل السير المتقطّع: يمشون حين يضيء البرق ويقفون حين يظلم."],
      [26,26,"parabole","L’exemple du moustique","مثل البعوضة","La petitesse de l’exemple n’empêche pas sa portée. Le verset distingue les réactions des lecteurs face au même exemple.","صِغر المثل لا ينقص من دلالته، والآية تبيّن اختلاف مواقف الناس منه."],
      [50,50,"miracle","La mer s’ouvre","انفلاق البحر","Allah ouvre un passage dans la mer, délivre le peuple de Moussa et engloutit les gens de Pharaon.","فلق الله البحر فنجّى قوم موسى وأغرق آل فرعون."],
      [55,56,"miracle","Le retour à la vie","البعث بعد الموت","Après leur demande de voir Allah, la foudre saisit ces personnes. Allah les ramène à la vie ; le passage appelle à la reconnaissance.","أخذتهم الصاعقة بعد طلب رؤية الله، ثم بعثهم الله بعد موتهم لعلهم يشكرون."],
      [57,57,"signe","La manne et les cailles","المنّ والسلوى","Le verset rappelle la protection du nuage et la nourriture accordée au peuple : un rappel des bienfaits d’Allah.","تُذكّر الآية بظلّ الغمام ونزول المنّ والسلوى، من نعم الله على القوم."],
      [60,60,"miracle","Les douze sources","العيون الاثنتا عشرة","Moussa frappe le rocher sur ordre d’Allah ; douze sources jaillissent, donnant à chaque groupe son point d’eau.","ضرب موسى الحجر بأمر الله فانفجرت منه اثنتا عشرة عينًا، وعرف كل أناس مشربهم."],
      [63,63,"signe","Le Mont élevé","رفع الطور","Le Mont est élevé au moment de l’engagement : le passage insiste sur la fidélité à ce qui a été reçu.","رُفع الطور عند أخذ الميثاق، وتدعو الآية إلى التمسك بما أُعطي القوم."],
      [65,66,"signe","L’avertissement du Sabbat","عبرة السبت","Le texte rapporte le châtiment des transgresseurs du Sabbat et présente cet événement comme un avertissement.","تذكر الآيتان عقوبة المعتدين في السبت، وتجعلانها عبرة وموعظة."],
      [67,73,"miracle","Le récit de la vache","قصة البقرة","Les demandes successives autour de la vache précèdent le signe annoncé au verset 73 : Allah montre Son pouvoir de rendre la vie aux morts.","تسبق الأسئلة المتتالية عن البقرة الآية 73، التي تبيّن قدرة الله على إحياء الموتى."],
      [93,93,"signe","Le rappel du Mont","التذكير برفع الطور","Ce verset rappelle le même événement du Mont élevé (2:63), en insistant sur l’écart entre l’écoute et l’obéissance.","تُذكّر الآية بواقعة رفع الطور نفسها (2:63)، وتبرز الفرق بين السماع والطاعة."],
      [171,171,"parabole","L’appel entendu sans être compris","مثل النداء","La comparaison avec un appel dont seul le son est perçu distingue le fait d’entendre de celui de comprendre.","يضرب المثل بنداء يُسمع صوته دون إدراك معناه، فيُبرز الفرق بين السماع والفهم."],
      [243,243,"miracle","Ceux qui fuyaient la mort","الذين خرجوا حذر الموت","Des personnes quittent leurs demeures par crainte de mourir. Allah les fait mourir puis les rend à la vie.","خرج أناس من ديارهم حذر الموت، فأماتهم الله ثم أحياهم."],
      [248,248,"signe","Le retour du Coffre","عودة التابوت","Le prophète annonce le retour du Coffre porté par les anges comme signe de la royauté de Tâlût.","يُخبر النبي قومه بعودة التابوت تحمله الملائكة آيةً لملك طالوت."],
      [259,259,"miracle","Cent ans puis la vie","الموت مئة عام ثم البعث","Un homme s’interroge devant une cité ruinée. Allah le fait mourir cent ans puis le ressuscite et lui montre des signes de Sa puissance. Le Coran ne donne pas son nom.","تساءل رجل أمام قرية خربة، فأماته الله مئة عام ثم بعثه وأراه آيات قدرته. لم يذكر القرآن اسمه."],
      [260,260,"miracle","Ibrahim et les quatre oiseaux","إبراهيم والطيور الأربعة","Ibrahim demande comment Allah rend la vie aux morts, pour apaiser son cœur. La réponse passe par l’exemple concret des quatre oiseaux.","سأل إبراهيم ربه كيف يحيي الموتى ليطمئن قلبه، فجاءه الجواب بأمر يتعلق بأربعة من الطير."],
      [261,261,"parabole","Le grain et les sept épis","الحبة والسنابل السبع","L’image d’une récolte abondante illustre la multiplication de la récompense des dépenses dans la voie d’Allah.","يُصوّر المثل كثرة ثواب الإنفاق في سبيل الله بحبة تنبت سبع سنابل."],
      [264,264,"parabole","Le rocher dénudé par la pluie","الصفوان والمطر","La pluie emporte la terre qui recouvre le rocher : une image de la perte du fruit d’une aumône gâchée par l’ostentation ou le tort.","يزيل المطر التراب عن الصخر الأملس، فيُصوّر ضياع أثر الصدقة بالرياء أو الأذى."],
      [265,265,"parabole","Le jardin sur la hauteur","جنة بربوة","Un jardin productif même avec peu de pluie représente les dépenses faites pour chercher l’agrément d’Allah avec conviction.","يُمثّل البستان المثمر ولو بقليل من المطر إنفاق من يبتغي مرضاة الله بثبات."],
      [266,266,"parabole","Le jardin ravagé","الجنة التي احترقت","L’image d’un jardin détruit au moment où son propriétaire en a le plus besoin invite à réfléchir à la fragilité du fruit de ses actes.","تدعو صورة احتراق البستان حين اشتدت حاجة صاحبه إليه إلى التفكر في حفظ ثمرات الأعمال."]
    ],
    3: [
      [37,37,"signe","La subsistance de Maryam","رزق مريم","Zakariya découvre auprès de Maryam une subsistance qu’elle attribue à Allah.","وجد زكريا عند مريم رزقًا، فأخبرته أنه من عند الله."],
      [39,41,"signe","L’annonce de Yahya","البشارة بيحيى","Malgré son âge et la stérilité de son épouse, Zakariya reçoit l’annonce d’un fils. Son signe est de ne parler que par gestes durant trois jours.","بُشّر زكريا بيحيى رغم كبره وعقم امرأته، وجُعلت آيته ألا يكلم الناس ثلاثة أيام إلا رمزًا."],
      [45,47,"miracle","L’annonce de la naissance de Issa","البشارة بعيسى","Maryam reçoit l’annonce d’un enfant sans qu’un homme l’ait touchée : Allah crée ce qu’Il veut.","بُشّرت مريم بولد دون أن يمسّها بشر، فالله يخلق ما يشاء."],
      [49,49,"miracle","Les signes de Issa","آيات عيسى","Issa évoque les signes qu’il accomplit : l’oiseau formé d’argile qui prend vie, les guérisons et le retour des morts à la vie, par la permission d’Allah.","يذكر عيسى خلق هيئة الطير من الطين وشفاء المرضى وإحياء الموتى بإذن الله."],
      [117,117,"parabole","Le vent glacial sur le champ","الريح الباردة","Le verset compare à cette récolte les dépenses de ceux qui ont rejeté la foi. Il précise que les gens du champ se sont fait du tort à eux-mêmes.","يبيّن المثل ضياع نفقات الذين كفروا بصورة زرع أهلكته ريح فيها برد شديد."],
      [123,126,"signe","Le secours à Badr","النصر في بدر","Le texte rappelle le secours d’Allah à Badr et l’annonce du soutien des anges pour rassurer les croyants.","يذكّر النص بنصر بدر وبالبشارة بمدد الملائكة طمأنينة للمؤمنين."]
    ],
    4: [
      [157,158,"signe","Issa élevé auprès d’Allah","رفع عيسى","Le Coran nie que ses adversaires aient tué ou crucifié Issa et affirme qu’Allah l’a élevé auprès de Lui.","ينفي القرآن أن يكونوا قتلوا عيسى أو صلبوه، ويذكر أن الله رفعه إليه."]
    ],
    5: [
      [110,110,"miracle","Les bienfaits accordés à Issa","نعم الله على عيسى","Allah rappelle à Issa ses signes, dont la parole au berceau, la guérison et le retour des morts à la vie, avec Sa permission.","يذكّر الله عيسى بآياته، ومنها الكلام في المهد والشفاء وإخراج الموتى بإذنه."],
      [112,115,"signe","La table venue du ciel","المائدة من السماء","Les disciples demandent une table céleste. Allah annonce sa descente et avertit de la responsabilité qui suit ce signe.","طلب الحواريون مائدة من السماء، فوعد الله بإنزالها وحذّر من الكفر بعد ذلك."]
    ],
    7: [
      [73,79,"signe","La chamelle de Salih","ناقة صالح","La chamelle est présentée comme un signe adressé aux Thamoud. Le récit expose leur transgression et ses conséquences.","جُعلت الناقة آية لثمود، ويذكر المقطع اعتداءهم وعاقبته."],
      [103,108,"miracle","Le bâton et la main","العصا واليد","Face à Pharaon, le bâton de Moussa devient un serpent manifeste et sa main apparaît blanche aux regards.","ألقى موسى عصاه فإذا هي ثعبان مبين ونزع يده فإذا هي بيضاء للناظرين."],
      [113,126,"miracle","Le signe face aux magiciens","الآية أمام السحرة","Le bâton de Moussa engloutit les artifices des magiciens ; ceux-ci reconnaissent le Seigneur malgré les menaces.","تلقفت عصا موسى ما صنعه السحرة فآمنوا برب العالمين رغم التهديد."],
      [130,136,"signe","Les signes adressés à Pharaon","الآيات على آل فرعون","Plusieurs épreuves et signes distincts sont envoyés ; les refus répétés précèdent le châtiment.","أُرسل على آل فرعون عدد من الآيات المفصلات، واستمر تكذيبهم حتى العقوبة."],
      [143,143,"signe","Le Mont et la manifestation divine","التجلي للجبل","Lorsque son Seigneur se manifeste au Mont, celui-ci s’effondre et Moussa perd connaissance.","لما تجلى ربه للجبل جعله دكًا وخر موسى صعقًا."],
      [160,160,"miracle","Les sources et les provisions","العيون والرزق","Douze sources jaillissent du rocher ; le nuage, la manne et les cailles rappellent les bienfaits reçus.","انبجست من الحجر اثنتا عشرة عينًا، وذُكرت نعمة الغمام والمن والسلوى."],
      [163,166,"signe","La transgression du Sabbat","الاعتداء في السبت","Le récit décrit une épreuve du Sabbat puis le châtiment de ceux qui persistent dans la transgression.","يذكر المقطع ابتلاء السبت وعقوبة من أصروا على الاعتداء."],
      [171,171,"signe","Le Mont suspendu","نتق الجبل","Le Mont est soulevé au-dessus du peuple à l’occasion de son engagement.","نُتق الجبل فوق القوم عند أخذ الميثاق."],
      [175,177,"parabole","Le souffle qui ne s’apaise pas","مثل الكلب اللاهث","La comparaison vise l’attachement au désir chez celui qui se détourne des signes reçus. La connaissance aurait pu l’élever, mais il a choisi de suivre son penchant.","يُصوّر المثل حال من آثر هواه بعد أن أوتي الآيات."]
    ],
    8: [
      [9,12,"signe","Le secours des anges","مدد الملائكة","Allah répond à l’appel au secours par une annonce de renfort angélique et d’apaisement.","استجاب الله للاستغاثة وبشّر بمدد الملائكة والطمأنينة."],
      [42,44,"signe","Les perceptions à Badr","الرؤيا يوم بدر","Le récit attribue à Allah le déroulement de la rencontre et les perceptions des deux camps.","ينسب النص إلى الله تدبير اللقاء وما رآه الفريقان."]
    ],
    9: [
      [25,26,"signe","Le secours à Hunayn","النصر في حنين","Après le recul initial malgré leur nombre, les croyants reçoivent la sérénité et un secours invisible.","بعد الانهزام أول الأمر رغم الكثرة أنزل الله السكينة وجنودًا لم يروها."],
      [40,40,"signe","Le secours dans la grotte","النصرة في الغار","Quand les deux hommes se trouvent dans la grotte, le verset rappelle la présence du secours d’Allah et des forces invisibles.","يذكر النص نصرة الله حين كان الاثنان في الغار وتأييده بجنود لم يروها."],
      [109,109,"parabole","Construire au bord du précipice","البناء على جرف هار","Le contraste entre deux fondations met en regard la piété et une œuvre vouée à l’effondrement.","يقابل المثل بين بناء على التقوى وبناء على شفا جرف هار."]
    ],
    10: [
      [24,24,"parabole","La veille de la récolte","زينة الأرض الزائلة","La vie présente peut donner une impression de maîtrise au moment même où ses biens sont les plus fragiles.","يُشبّه المثل الحياة الدنيا بنبات ازدهر ثم زال حين ظنّ أهله أنهم قادرون عليه."],
      [75,82,"miracle","La vérité face à la magie","الحق في مواجهة السحر","Le récit met en opposition les artifices des magiciens et la vérité qu’Allah confirme par Ses paroles.","يقابل المقطع بين سحر السحرة والحق الذي يحقه الله بكلماته."],
      [90,92,"signe","Le corps de Pharaon","بدن فرعون","Après la noyade, le texte annonce la préservation du corps de Pharaon comme signe pour les générations suivantes.","بعد الغرق يذكر النص نجاة بدن فرعون ليكون آية لمن خلفه."]
    ],
    11: [
      [24,24,"parabole","Voir et entendre","مثل الأعمى والأصم","La comparaison des deux groupes oppose l’aveugle et le sourd à celui qui voit et entend.","يضرب المثل للفريقين بالأعمى والأصم والبصير والسميع."],
      [36,44,"signe","L’arche et le déluge","الفلك والطوفان","Nouh construit l’arche sur ordre divin ; les eaux montent puis se retirent selon le commandement d’Allah.","صنع نوح الفلك بأمر الله، ثم جاء الطوفان وانحسر الماء بأمره."],
      [64,68,"signe","La chamelle et l’avertissement","الناقة والإنذار","La chamelle est donnée comme signe ; sa mise à mort précède le châtiment annoncé.","جُعلت الناقة آية، وأعقب عقرها العذاب الذي أُنذروا به."],
      [69,73,"miracle","L’annonce à Ibrahim et son épouse","البشارة بإسحاق","Les envoyés annoncent Ishaq et, après lui, Yaqub malgré l’âge avancé du couple.","بشرت الرسل بإسحاق ومن وراء إسحاق يعقوب رغم كبر الزوجين."],
      [77,83,"signe","La délivrance de Lout","نجاة لوط","Les envoyés annoncent à Lout sa délivrance et le châtiment de sa cité.","أخبرت الرسل لوطًا بنجاته وعذاب قريته."]
    ],
    12: [
      [93,96,"miracle","La vue de Yaqub revient","عودة بصر يعقوب","Lorsque la chemise de Youssouf est posée sur son visage, Yaqub recouvre la vue.","لما أُلقي قميص يوسف على وجه يعقوب ارتد بصيرًا."],
      [100,100,"signe","Le songe accompli","تحقق رؤيا يوسف","Youssouf reconnaît dans la scène de retrouvailles l’accomplissement de son ancien songe.","عرف يوسف في لقاء أهله تأويل رؤياه من قبل."]
    ],
    13: [
      [17,17,"parabole","L’écume et l’eau qui reste","الزبد والماء","Le verset rapproche le vrai et le faux de ces deux scènes. Le faux peut occuper la surface un temps. Ce qui profite aux gens demeure.","يضرب الله مثل الحق والباطل بالماء النافع والزبد الذي يذهب جفاء."]
    ],
    14: [
      [18,18,"parabole","Les cendres dans la tempête","الرماد في الريح","L’image décrit les œuvres de ceux qui ont rejeté leur Seigneur. Lorsqu’ils veulent tirer profit de leurs acquis, ceux-ci leur échappent.","يُشبّه أعمال الذين كفروا برماد اشتدّت به الريح، فلا يملكون منه شيئًا."],
      [24,25,"parabole","La bonne parole prend racine","الشجرة الطيبة","La bonne parole est comparée à cet arbre. Sa solidité se reconnaît dans le bien qu’elle continue de produire.","تُشبّه الكلمة الطيبة بشجرة ثابتة الأصل عالية الفرع تؤتي ثمرها بإذن ربها."],
      [26,26,"parabole","L’arbre sans attache","الشجرة الخبيثة","La mauvaise parole est comparée à cet arbre déraciné. Le contraste invite à regarder ce qui donne à une parole sa solidité.","تُشبّه الكلمة الخبيثة بشجرة اجتُثّت من الأرض وليس لها قرار."]
    ],
    15: [
      [51,56,"signe","Les hôtes d’Ibrahim","ضيف إبراهيم","Les hôtes annoncent à Ibrahim un fils savant alors qu’il évoque sa vieillesse.","بشّر الضيف إبراهيم بغلام عليم رغم كبره."],
      [57,77,"signe","La cité de Lout","قرية لوط","Les envoyés annoncent la délivrance de la famille de Lout, sauf son épouse, et le récit présente le sort de la cité comme des signes à méditer.","أعلنت الرسل نجاة آل لوط إلا امرأته، وذكرت الآيات مصير القرية عبرة للناظرين."]
    ],
    16: [
      [75,75,"parabole","Deux hommes face au don","مثل العبد والمُنفق","Les versets précédents évoquent ce que les hommes adorent en dehors d’Allah et qui ne peut les nourrir. L’exemple souligne l’écart entre cette impuissance et la générosité d’Allah qui pourvoit aux besoins.","يقابل المثل بين عبد لا يقدر على شيء ومن رزقه الله رزقًا حسنًا ينفق منه."],
      [76,76,"parabole","Celui qui appelle à la justice","الداعي إلى العدل","Cette comparaison prolonge celle du verset précédent. La question porte sur la capacité d’agir et de guider. Elle ne mesure pas la dignité d’une personne à sa faculté de parler.","يقارن المثل بين من لا يأتي بخير ومن يأمر بالعدل وهو على صراط مستقيم."],
      [112,113,"parabole","La ville vêtue de peur","القرية الآمنة","Le passage relie le sort de cette ville à son ingratitude et au rejet de son messager. Il ne permet pas de juger les victimes de chaque famine.","تُضرب قرية آمنة كفرت بالنعم مثلًا لعاقبة الجحود والجوع والخوف."]
    ],
    17: [
      [1,1,"miracle","Le voyage nocturne","الإسراء","Allah fait voyager Son serviteur de la Mosquée sacrée à la Mosquée lointaine pour lui montrer certains de Ses signes.","أسرى الله بعبده من المسجد الحرام إلى المسجد الأقصى ليريه من آياته."],
      [59,59,"signe","Le rappel de la chamelle","آية الناقة","Le verset rappelle la chamelle donnée aux Thamoud comme signe visible, et leur injustice envers elle.","يذكّر النص بالناقة التي أُعطيت ثمود مبصرة فظلموا بها."],
      [101,104,"signe","Les neuf signes de Moussa","آيات موسى التسع","Le texte rappelle neuf signes clairs accordés à Moussa et l’issue du refus de Pharaon, sans les énumérer ici.","يذكر النص تسع آيات بينات أوتيها موسى وعاقبة فرعون دون تعدادها هنا."]
    ],
    18: [
      [9,26,"miracle","Les gens de la caverne","أصحاب الكهف","Le récit présente le long sommeil des jeunes gens et leur réveil comme un signe de la puissance d’Allah et de la résurrection.","يذكر المقطع رقاد الفتية الطويل ثم بعثهم آية على قدرة الله وصدق البعث."],
      [32,44,"parabole","Les deux jardins et leur propriétaire","صاحب الجنتين","Son compagnon lui rappelle son Créateur et la puissance d’Allah. Quand les fruits disparaissent, le propriétaire découvre que ni ses biens ni ses soutiens ne peuvent le sauver.","يُظهر الحوار بين الرجلين خطر الاغترار بالمال ونسيان فضل الله وزوال النعمة."],
      [45,46,"parabole","L’herbe que le vent disperse","النبات الذي تذروه الرياح","Après l’histoire des jardins, la même fragilité s’étend à la vie présente. Le verset 46 oppose ce qui l’embellit aux bonnes œuvres qui demeurent.","يُشبّه المثل الدنيا بنبات يصير هشيمًا، ويُذكّر بأن الباقيات الصالحات خير."],
      [60,65,"signe","Le poisson qui reprend son chemin","سبيل الحوت","Le poisson prend son chemin dans la mer ; Moussa reconnaît le lieu recherché et revient sur ses pas.","اتخذ الحوت سبيله في البحر، فعرف موسى الموضع الذي كان يطلبه ورجع على أثره."]
    ],
    19: [
      [2,11,"miracle","Yahya annoncé à Zakariya","البشارة بيحيى","Allah annonce à Zakariya un fils malgré sa vieillesse et la stérilité de sa femme ; trois nuits sans parole constituent son signe.","بشر الله زكريا بيحيى رغم كبره وعقم امرأته، وجعل آيته ألا يكلم الناس ثلاث ليال سويًا."],
      [16,34,"miracle","Maryam et la parole au berceau","مريم وكلام عيسى في المهد","La naissance de Issa sans père et sa parole au berceau sont rapportées dans le même récit.","يجمع المقطع بين ولادة عيسى من غير أب وكلامه في المهد."]
    ],
    20: [
      [17,23,"miracle","Le serpent et la main blanche","العصا واليد البيضاء","Allah montre à Moussa deux signes : son bâton devient un serpent et sa main ressort blanche sans mal.","أرى الله موسى آيتين: عصاه حية ويده تخرج بيضاء من غير سوء."],
      [56,70,"miracle","Le signe qui déjoue les illusions","الآية التي تبطل السحر","Le bâton de Moussa engloutit ce que les magiciens ont fabriqué ; ceux-ci se prosternent en croyants.","تلقفت العصا ما صنع السحرة فألقوا سجدًا مؤمنين."],
      [77,79,"miracle","Un chemin sec dans la mer","الطريق اليابس في البحر","Moussa reçoit l’ordre de tracer un chemin sec dans la mer ; Pharaon et ses troupes sont submergés.","أُمر موسى أن يضرب طريقًا يبسًا في البحر، فغشي آل فرعون ما غشيهم."],
      [80,81,"signe","Les provisions du peuple sauvé","المن والسلوى","Allah rappelle la délivrance du peuple de Moussa et les provisions qui lui furent accordées.","يذكّر الله بني إسرائيل بالنجاة وإنزال المن والسلوى عليهم."]
    ],
    21: [
      [57,70,"miracle","Le feu rendu inoffensif","النار بردًا وسلامًا","Ibrahim est menacé par le feu ; Allah ordonne à celui-ci de devenir fraîcheur et paix pour lui.","أمر الله النار أن تكون بردًا وسلامًا على إبراهيم بعد أن أرادوا إحراقه."],
      [76,77,"signe","La délivrance de Nouh","نجاة نوح","Allah répond à l’appel de Nouh et délivre sa famille de la grande détresse.","استجاب الله لنداء نوح ونجّاه وأهله من الكرب العظيم."],
      [78,82,"miracle","Les dons à Dawoud et Soulayman","ما سُخّر لداود وسليمان","Les montagnes et les oiseaux glorifient Allah avec Dawoud ; le vent et des plongeurs sont soumis à Soulayman.","سُخرت الجبال والطير للتسبيح مع داود، والريح وبعض الغواصين لسليمان."],
      [83,84,"miracle","La guérison d’Ayyoub","شفاء أيوب","Allah répond à Ayyoub, ôte son mal et lui rend sa famille avec autant en plus.","استجاب الله لأيوب فكشف ما به من ضر وآتاه أهله ومثلهم معهم."],
      [87,88,"signe","La délivrance de Younous","نجاة ذي النون","Allah répond à l’invocation dans les ténèbres et délivre Younous de son affliction.","استجاب الله لدعاء ذي النون في الظلمات ونجاه من الغم."],
      [89,90,"miracle","La réponse à Zakariya","استجابة دعاء زكريا","Allah répond à Zakariya, lui accorde Yahya et rétablit son épouse.","استجاب الله لزكريا ووهب له يحيى وأصلح له زوجه."],
      [91,91,"signe","Maryam et son fils","مريم وابنها آية","Maryam et son fils sont présentés comme un signe pour les mondes.","جعل الله مريم وابنها آية للعالمين."]
    ],
    22: [
      [73,74,"parabole","La mouche et les faux soutiens","مثل الذباب","L’image expose l’impuissance de ceux qu’on invoque à la place d’Allah. La petitesse de la mouche rend le contraste saisissant.","يبيّن المثل عجز المعبودات من دون الله عن خلق ذباب أو استرداد ما يسلبها."]
    ],
    23: [
      [23,30,"signe","Nouh et le bateau du salut","فلك نوح","Le récit de l’arche et du déluge se conclut par un rappel des signes et de l’épreuve.","يُختتم خبر فلك نوح والطوفان بالتذكير بالآيات والابتلاء."],
      [50,50,"signe","La mère et le fils","ابن مريم وأمه","Allah présente le fils de Maryam et sa mère comme un signe et rappelle le refuge qui leur fut donné.","جعل الله ابن مريم وأمه آية وآواهما إلى ربوة ذات قرار ومعين."]
    ],
    24: [
      [35,35,"parabole","La lampe dans la niche","المشكاة والمصباح","L’image culmine dans la lumière sur lumière. Le verset relie cette parabole à la guidée qu’Allah accorde à qui Il veut.","يضرب الله مثل نوره بالمشكاة والمصباح، ويذكر هدايته لنوره من يشاء."],
      [39,39,"parabole","Le mirage de l’assoiffé","السراب","Le verset compare au mirage les œuvres de ceux qui ont rejeté la foi. Au moment où ils en attendent le bénéfice, ils trouvent Allah qui leur demande des comptes.","تُشبّه أعمال الذين كفروا بسراب يحسبه الظمآن ماءً ثم لا يجد شيئًا."],
      [40,40,"parabole","La main invisible en pleine mer","ظلمات البحر","Après le mirage qui faisait voir de l’eau là où elle manquait, les ténèbres empêchent presque de voir sa propre main. Le verset rappelle combien nous dépendons d’Allah pour la lumière.","تُصوّر الآية ظلمات متراكمة في بحر عميق، وتُذكّر بأن النور من الله."]
    ],
    26: [
      [29,33,"miracle","Les deux signes de Moussa","آيتا موسى","Le bâton devient un serpent manifeste et la main de Moussa apparaît blanche.","صارت عصا موسى ثعبانًا مبينًا وظهرت يده بيضاء للناظرين."],
      [41,51,"miracle","Les magiciens reconnaissent la vérité","إيمان السحرة","Le bâton de Moussa engloutit leurs illusions ; les magiciens se prosternent et affirment leur foi.","تلقفت عصا موسى ما يأفكون فألقي السحرة ساجدين وأعلنوا إيمانهم."],
      [60,68,"miracle","La mer se sépare","انفلاق البحر","Sur ordre d’Allah, Moussa frappe la mer de son bâton ; elle se sépare, les croyants sont sauvés et leurs poursuivants engloutis.","ضرب موسى البحر بعصاه بأمر الله فانفلق، ونجا المؤمنون وغرق مطاردوهم."],
      [119,122,"signe","Le bateau chargé","الفلك المشحون","Allah délivre Nouh et ceux qui l’accompagnent dans l’arche ; le passage nomme cet événement un signe.","أنجى الله نوحًا ومن معه في الفلك المشحون، وجعل ذلك آية."],
      [154,159,"signe","La chamelle de Salih","ناقة صالح","La chamelle est donnée au peuple avec un partage de l’eau ; le récit rapporte sa mise à mort puis le châtiment.","ذُكرت الناقة وقسمة الماء بينها وبين القوم، ثم عقرها القوم وأخذهم العذاب."],
      [170,175,"signe","La famille de Lout sauvée","نجاة آل لوط","Le récit rapporte la délivrance de Lout et de sa famille, sauf une personne restée en arrière, et présente leur sort comme un signe.","يذكر النص نجاة لوط وأهله إلا عجوزًا في الغابرين، ويجعل في ذلك آية."],
      [189,191,"signe","Le jour de l’ombre","عذاب يوم الظلة","Le châtiment du jour de l’ombre suit le rejet de Chouayb et le texte y voit un signe.","أعقب تكذيب شعيب عذاب يوم الظلة، وذكر النص أن في ذلك آية."]
    ],
    27: [
      [7,12,"miracle","Les signes près du feu","الآيات عند النار","Moussa reçoit l’appel divin et voit son bâton se mouvoir ; sa main devient blanche sans mal.","نودي موسى عند النار، ورأى عصاه تهتز وخرجت يده بيضاء من غير سوء."],
      [15,19,"signe","Soulayman comprend les créatures","فهم سليمان لمنطق الطير والنمل","Soulayman évoque le langage des oiseaux, puis comprend les paroles d’une fourmi et remercie Allah.","ذكر سليمان تعليمه منطق الطير، وفهم قول النملة فدعا ربه شكرًا."],
      [20,28,"signe","Le rapport de la huppe","خبر الهدهد","La huppe rapporte à Soulayman des nouvelles de Saba ; il lui confie une lettre pour vérifier ses propos.","أخبر الهدهد سليمان بنبأ سبأ، فأرسله بالكتاب ليتبين صدقه."],
      [38,40,"miracle","Le trône apporté","إحضار العرش","Le trône est apporté avant que le regard de Soulayman ne revienne ; il y reconnaît une grâce et une épreuve.","أُحضر العرش قبل ارتداد طرف سليمان، فعدّ ذلك فضلًا من ربه وابتلاء."],
      [82,82,"signe","La bête annoncée","الدابة الموعودة","Le texte annonce une créature qui sortira de terre et parlera aux êtres humains ; le passage ne précise pas son espèce.","يخبر النص عن دابة تخرج من الأرض وتكلم الناس، دون بيان نوعها."]
    ],
    28: [
      [7,13,"signe","Moussa rendu à sa mère","عودة موسى إلى أمه","Allah inspire la mère de Moussa, protège son enfant et le lui rend conformément à Sa promesse.","أوحى الله إلى أم موسى وحفظ ولدها وردّه إليها تحقيقًا لوعده."],
      [29,32,"miracle","Les signes de Moussa","برهانا موسى","Sur le chemin du retour, Moussa est appelé près du feu ; le bâton et la main lui sont donnés comme preuves.","نودي موسى عند النار وأُعطي العصا واليد برهانين من ربه."],
      [76,82,"signe","La terre engloutit Qaroun","الخسف بقارون","La richesse de Qaroun ne le protège pas : Allah fait que la terre l’engloutisse avec sa demeure.","لم يغن مال قارون عنه، فخسف الله به وبداره الأرض."]
    ],
    29: [
      [14,15,"signe","L’arche comme signe","السفينة آية","Allah sauve Nouh et les gens de l’arche, dont le récit fait un signe pour les mondes.","نجّى الله نوحًا وأصحاب السفينة وجعلها آية للعالمين."],
      [24,24,"miracle","Ibrahim sauvé du feu","نجاة إبراهيم من النار","Malgré la décision de le tuer ou de le brûler, Allah sauve Ibrahim du feu.","أراد القوم قتل إبراهيم أو تحريقه فأنجاه الله من النار."],
      [31,35,"signe","L’avertissement de la cité de Lout","عبرة قرية لوط","Les envoyés annoncent le salut de Lout et la punition de la cité, dont demeure un signe clair.","أخبرت الرسل بنجاة لوط وعقوبة القرية التي بقيت منها آية بينة."],
      [41,43,"parabole","La maison de l’araignée","بيت العنكبوت","Ceux qui prennent des protecteurs en dehors d’Allah sont comparés à l’araignée. Ce qu’ils prennent pour un refuge est fragile.","يُشبّه اتخاذ أولياء من دون الله باتخاذ العنكبوت بيتًا واهيًا."]
    ],
    30: [
      [2,5,"prophetie","La victoire romaine annoncée","البشارة بغلبة الروم","Après avoir mentionné la défaite des Romains, le texte annonce leur victoire dans quelques années.","بعد ذكر هزيمة الروم يخبر النص بأنهم سيغلبون في بضع سنين."],
      [28,28,"parabole","Le partage impossible","مثل الشركاء في الرزق","La question des associés dans les biens sert à faire réfléchir sur le fait de donner des associés à Allah.","يضرب النص مثلًا من الرزق والشركاء للتنبيه على بطلان الشرك بالله."]
    ],
    33: [
      [9,11,"signe","Le vent et les forces invisibles","الريح والجنود غير المرئية","Lors de l’épreuve des coalisés, Allah rappelle le vent et les forces invisibles envoyés en secours.","يذكّر الله المؤمنين بالريح والجنود التي لم يروها يوم الأحزاب."]
    ],
    34: [
      [10,11,"miracle","Le fer rendu souple","إلانة الحديد","Allah évoque les montagnes et les oiseaux qui accompagnent Dawoud ainsi que le fer rendu souple pour lui.","يذكر الله تسبيح الجبال والطير مع داود وإلانة الحديد له."],
      [12,14,"miracle","Le vent et les djinns soumis","تسخير الريح والجن","Le vent et les djinns sont soumis à Soulayman ; le récit de sa mort rappelle que les djinns ne connaissent pas l’invisible.","سُخرت الريح والجن لسليمان، ويبيّن خبر موته أن الجن لا يعلمون الغيب."],
      [15,19,"signe","Les jardins de Saba","جنتا سبأ","Le texte présente les jardins de Saba comme un signe et raconte le changement de leur situation après leur détournement.","جُعلت جنتا سبأ آية، وذكر النص تبدل النعمة بعد إعراضهم."]
    ],
    36: [
      [13,29,"parabole","Les habitants de la cité","مثل أصحاب القرية","Une cité et ses envoyés sont donnés en exemple : le récit oppose le rejet du message à l’engagement de celui qui le défend.","يضرب النص مثل أصحاب القرية والمرسلين، ويقابل بين التكذيب وموقف الذي دعا إلى اتباعهم."]
    ],
    37: [
      [75,82,"signe","Nouh délivré","نجاة نوح","Allah répond à Nouh, le sauve avec les siens de la grande détresse et laisse un souvenir aux générations suivantes.","استجاب الله لنوح ونجّاه وأهله من الكرب العظيم وأبقى ذكره في الآخرين."],
      [97,98,"signe","Le projet contre Ibrahim","كيد قوم إبراهيم","Les adversaires projettent de jeter Ibrahim dans le brasier, mais Allah déjoue leur stratagème.","أراد القوم إلقاء إبراهيم في الجحيم فجعلهم الله الأسفلين."],
      [100,111,"signe","L’épreuve du sacrifice","الابتلاء بالذبح","Ibrahim rapporte sa vision à son fils ; après leur soumission, Allah le rachète par un sacrifice. Le fils n’est pas nommé dans ce passage.","أخبر إبراهيم ابنه بالرؤيا، فلما أسلما فداه الله بذبح عظيم، ولم يسم الابن في هذا المقطع."],
      [133,138,"signe","Les traces de la cité de Lout","عبرة قوم لوط","Allah délivre Lout et les siens sauf une personne restée en arrière ; les traces du peuple sont évoquées comme rappel.","نجّى الله لوطًا وأهله إلا عجوزًا في الغابرين، وذكّر بمرور الناس على آثار القوم."],
      [139,148,"miracle","Younous et le poisson","يونس والحوت","Younous est avalé par le poisson, puis rejeté sur le rivage ; Allah fait pousser une plante au-dessus de lui.","التقم الحوت يونس ثم نُبذ بالعراء، وأنبت الله عليه شجرة من يقطين."]
    ],
    38: [
      [17,20,"signe","Les montagnes avec Dawoud","تسبيح الجبال مع داود","Les montagnes et les oiseaux sont soumis à Dawoud pour la glorification.","سُخرت الجبال والطير مع داود للتسبيح."],
      [36,40,"miracle","Les forces soumises à Soulayman","تسخير الريح والشياطين","Allah accorde à Soulayman la maîtrise du vent et soumet des êtres chargés de travaux divers.","سخّر الله لسليمان الريح والشياطين من بناء وغواص وآخرين مقرنين."],
      [41,44,"miracle","La délivrance d’Ayyoub","فرج أيوب","Ayyoub reçoit l’ordre de frapper du pied et trouve une eau pour se laver et boire ; sa famille lui est rendue.","أُمر أيوب أن يركض برجله فوجد مغتسلًا وشرابًا، ووهب الله له أهله."]
    ],
    39: [
      [29,29,"parabole","Des maîtres qui se disputent","الشركاء المتشاكسون","La parabole éclaire la différence entre le culte partagé entre plusieurs divinités et l’adoration d’Allah seul.","يوضح المثل الفرق بين رجل له شركاء متنازعون ورجل خالص لرجل واحد."]
    ],
    43: [
      [46,50,"signe","Les signes successifs de Moussa","آيات موسى المتتابعة","Moussa vient avec des signes ; malgré leur caractère croissant et la levée des épreuves, les adversaires rompent leur engagement.","جاء موسى بالآيات المتتابعة، وبعد كشف العذاب نكث القوم عهدهم."]
    ],
    44: [
      [23,33,"miracle","La délivrance à travers la mer","النجاة عبر البحر","Moussa reçoit l’ordre de partir de nuit et de laisser la mer telle qu’elle est ; Allah délivre les enfants d’Israël et rappelle les signes reçus.","أُمر موسى بالإسراء وترك البحر رهوًا، ونجّى الله بني إسرائيل وذكّر بالآيات."]
    ],
    48: [
      [27,27,"prophetie","La vision de l’entrée au sanctuaire","صدق رؤيا دخول المسجد الحرام","Le verset confirme la vision du Messager concernant l’entrée en sécurité dans la Mosquée sacrée.","يؤكد النص صدق رؤيا الرسول بدخول المسجد الحرام آمنين."],
      [29,29,"parabole","La pousse qui se redresse","الزرع الذي يقوى","Le verset décrit Muhammad et ceux qui l’accompagnent. L’image agricole, donnée comme leur exemple dans l’Évangile, fait voir la croissance et la force de leur communauté.","يُصوّر المثل نمو المؤمنين وتقوّيهم بصورة زرع يستوي على سوقه ويعجب الزراع."]
    ],
    51: [
      [24,30,"miracle","Les hôtes annoncent un fils à Ibrahim","البشارة بالغلام العليم","Les hôtes annoncent un fils savant à Ibrahim ; son épouse s’étonne en évoquant son âge et sa stérilité.","بشّر الضيف إبراهيم بغلام عليم، وتعجبت امرأته من كبرها وعقمها."],
      [31,37,"signe","Le signe laissé par le peuple de Lout","الآية الباقية من قوم لوط","Les envoyés évoquent le châtiment et le texte indique qu’un signe est laissé pour ceux qui craignent le jugement.","ذكرت الرسل العذاب، وترك الله فيها آية للذين يخافون العذاب الأليم."]
    ],
    53: [
      [13,18,"signe","Les grands signes contemplés","رؤية آيات الرب الكبرى","Le passage évoque la vision près du lotus de la limite et certains des plus grands signes du Seigneur, sans en détailler davantage la nature.","يذكر المقطع الرؤية عند سدرة المنتهى ورؤية بعض آيات الرب الكبرى دون تفصيل زائد."]
    ],
    54: [
      [1,2,"miracle","La lune fendue","انشقاق القمر","Le passage mentionne la lune fendue et le rejet des signes par ceux qui parlent de magie. Il ne fournit pas de détails astronomiques.","يذكر النص انشقاق القمر وإعراض من يرد الآيات إلى السحر، دون تفصيل فلكي."],
      [9,17,"signe","Les eaux du déluge","ماء الطوفان","Les eaux se rencontrent selon un décret ; Nouh est porté sur une arche et le récit en laisse un signe.","التقى الماء على أمر قد قدر، وحُمل نوح على ذات ألواح ودسر، وترك الله ذلك آية."],
      [27,31,"signe","La chamelle comme épreuve","فتنة الناقة","Allah annonce l’envoi de la chamelle comme épreuve ; le peuple la tue et subit le châtiment.","أرسل الله الناقة فتنة لهم، فعقروها وأخذتهم العقوبة."],
      [33,39,"signe","Le salut de la famille de Lout","نجاة آل لوط","Le peuple rejette les avertissements, tandis que la famille de Lout est délivrée à l’aube par une grâce d’Allah.","كذب القوم بالنذر ونجّى الله آل لوط بسحر نعمة من عنده."]
    ],
    57: [
      [20,20,"parabole","Ce qui émerveille puis jaunit","النبات الذي ييبس","Le verset décrit la rivalité pour les richesses et les enfants. Le cycle de la plante rappelle la brièveté de cette compétition face à la vie dernière.","يُصوّر المثل زوال زينة الدنيا بنبات يعجب ثم يصفر ويصير حطامًا."]
    ],
    59: [
      [16,17,"parabole","L’incitateur qui se retire","الشيطان الذي يتبرأ","Les versets précédents évoquent des hypocrites qui promettent leur aide puis abandonnent ceux qu’ils encourageaient. Le désaveu du diable illustre cette déloyauté. Tous deux doivent répondre de leurs actes.","يُصوّر المثل إغواء الشيطان للإنسان ثم تبرّؤه منه وعاقبتهما."],
      [21,21,"parabole","La montagne qui se fendrait","الجبل المتصدع","L’hypothèse du Coran descendu sur une montagne invite à mesurer la force de son message et à réfléchir.","يضرب النص مثل نزول القرآن على جبل فيتصدع من خشية الله، دعوة للتفكر."]
    ],
    62: [
      [5,5,"parabole","Des livres sur le dos","الحمار يحمل أسفارًا","Le verset vise ceux qui avaient reçu la charge de la Torah et ne l’ont pas assumée. Il invite le lecteur à examiner ce qu’il fait lui-même du savoir reçu.","يُشبّه من حُمّل التوراة ولم يحملها بحمار يحمل كتبًا دون الانتفاع بعلمها."]
    ],
    66: [
      [10,10,"parabole","Deux épouses de prophètes","امرأتا نوح ولوط","La foi d’un proche ne remplace pas la réponse personnelle à Allah. Le verset suivant renverse la situation avec l’épouse de Pharaon.","يضرب الله مثلًا للذين كفروا بامرأتي نوح ولوط، فالقرب من الصالحين لا يغني عن الإيمان."],
      [11,12,"parabole","La maison demandée par l’épouse de Pharaon","امرأة فرعون ومريم","Après les épouses de deux prophètes, voici une croyante dans la maison de Pharaon. Maryam est ensuite donnée en exemple pour sa fidélité aux paroles de son Seigneur.","يضرب الله للمؤمنين مثلًا بامرأة فرعون ومريم، فيبرز ثبات الإيمان والطاعة."]
    ],
    68: [
      [17,33,"parabole","Les propriétaires du jardin","أصحاب الجنة","L’épreuve de ceux qui voulaient exclure les pauvres de leur récolte est donnée en comparaison ; ils reconnaissent leur faute après sa perte.","يُضرب مثل ابتلاء أصحاب الجنة الذين أرادوا منع المساكين، ثم اعترفوا بخطئهم بعد زوال الثمر."]
    ],
    69: [
      [11,12,"signe","L’arche comme rappel","الجارية تذكرة","Allah rappelle que l’arche porta les ancêtres lorsque l’eau déborda et en fit un rappel à retenir.","يذكّر الله بحمل الناس في الجارية حين طغى الماء وجعلها تذكرة."]
    ],
    105: [
      [1,5,"signe","Les gens de l’éléphant","أصحاب الفيل","Le récit évoque l’échec du plan des gens de l’éléphant et les oiseaux envoyés contre eux, sans nommer leurs chefs.","يذكر النص إبطال كيد أصحاب الفيل وإرسال الطير عليهم دون تسمية قادتهم."]
    ]
  };
  // Relecture des 114 sourates : signes nommés, exemples et annonces contextualisés.
  const reperesComplementaires = [
    [2,164,164,"signe","Les signes dans la création","آيات الخلق","Le verset réunit le ciel, la terre, les cycles du jour, la navigation, l’eau, les êtres vivants, les vents et les nuages comme signes pour ceux qui raisonnent.","يجمع النص خلق السماوات والأرض وتعاقب الليل والنهار والفلك والماء والدواب والرياح والسحاب آيات لقوم يعقلون."],
    [3,13,13,"signe","Les deux groupes et la perception à Badr","آية الفئتين يوم بدر","Le verset désigne expressément la rencontre des deux groupes comme une āya. Il évoque une perception du nombre, le secours divin et une leçon pour les doués de discernement. À rapprocher de 8:44 ; les exégètes divergent sur les référents des pronoms.","يصرح النص بأن لقاء الفئتين آية، ويذكر رؤية العدد والنصر الإلهي والعبرة لأولي الأبصار. ويُقارن بالآية 8:44؛ وقد اختلف المفسرون في مرجع الضمائر."],
    [3,59,59,"parabole","Issa et Adam","مثل عيسى وآدم","Le texte rapproche la création de Issa de celle d’Adam pour rappeler la puissance créatrice d’Allah.","يقارن النص خلق عيسى بخلق آدم تذكيرًا بقدرة الله على الخلق."],
    [3,96,97,"signe","Les signes de la Maison sacrée","آيات البيت الحرام","La Maison de Bakkah est présentée comme bénie ; le texte cite notamment le lieu où se tint Ibrahim parmi les signes manifestes.","يصف النص البيت ببكة بالبركة ويذكر مقام إبراهيم من الآيات البينات."],
    [3,137,137,"signe","Signe historique : tirer leçon du passé","عبرة تاريخية","Le verset, dans le contexte des épreuves d’Uḥud, invite à parcourir la Terre et à examiner le sort de ceux qui ont rejeté les messages précédents. Il propose une démarche d’observation et de réflexion sur les précédents historiques ; ce n’est pas l’annonce d’un miracle physique ni une preuve scientifique au sens expérimental.","يدعو النص، في سياق الابتلاء يوم أحد، إلى السير في الأرض والنظر في عاقبة المكذبين من الأمم السابقة للاعتبار بسنن التاريخ. وهو دعوة إلى النظر والتفكر لا وصف لمعجزة حسية أو برهان علمي تجريبي."],
    [3,190,191,"signe","Observer et se souvenir","التفكر والذكر","La création et l’alternance de la nuit et du jour sont des signes ; la méditation conduit ici au rappel d’Allah et à la prière.","خلق السماوات والأرض واختلاف الليل والنهار آيات، ويقترن التفكر فيها بالذكر والدعاء."],
    [6,95,99,"signe","Les graines, les astres et les fruits","الحب والنجوم والثمرات","Le passage invite à regarder la germination, les cycles du temps, les étoiles, l’origine humaine et les fruits ; les versets 97–99 les relient aux signes exposés.","يدعو المقطع إلى تأمل فلق الحب والنوى والنجوم وأصل الإنسان والثمرات، ويذكر تفصيل الآيات."],
    [7,26,26,"signe","Le vêtement et la piété","اللباس والتقوى","Le vêtement matériel est un bienfait ; le vêtement de la piété est dit meilleur. Le texte désigne cela comme un signe destiné au rappel.","اللباس نعمة ولباس التقوى خير، ويذكر النص أن ذلك من آيات الله لعل الناس يذكرون."],
    [10,5,6,"signe","Les astres et la mesure du temps","الشمس والقمر وحساب الزمن","Le soleil, les phases de la lune et la succession du jour et de la nuit sont associés au calcul du temps et à la réflexion.","يذكر النص الشمس ومنازل القمر وتعاقب الليل والنهار والحساب بوصفها دلائل للتفكر."],
    [10,67,67,"signe","La nuit pour le repos","الليل سكنًا والنهار مبصرًا","Le repos de la nuit et la visibilité du jour sont donnés comme signes pour ceux qui écoutent.","جعل الليل للسكون والنهار مبصرًا آيات لقوم يسمعون."],
    [11,102,103,"signe","La leçon des cités injustes","العبرة بمصير القرى","Le sort des cités précédentes est désigné comme un signe pour qui craint le jugement dernier.","يذكر النص مصير القرى الظالمة آية لمن خاف عذاب الآخرة."],
    [12,7,7,"signe","Youssouf et ses frères","آيات يوسف وإخوته","Le récit est annoncé comme porteur de signes pour ceux qui interrogent ; c’est une invitation à prêter attention à son déroulement.","يصف النص قصة يوسف وإخوته بأنها آيات للسائلين، دعوة إلى تأمل أحداثها."],
    [12,24,24,"signe","La preuve de son Seigneur","برهان ربه","Le texte dit que Youssouf voit une preuve de son Seigneur et qu’Allah écarte de lui le mal ; il ne précise pas la nature de cette preuve.","يذكر النص أن يوسف رأى برهان ربه وأن الله صرف عنه السوء، ولا يحدد ماهية البرهان."],
    [12,47,49,"prophetie","Les années d’abondance et de disette","سنوات الخصب والقحط","Youssouf explique les années à venir et conseille de préserver les récoltes ; il annonce ensuite une année de pluie et de soulagement.","يخبر يوسف عن سنوات الزرع والشدة وينصح بحفظ المحصول، ثم يبشر بعام فيه غوث."],
    [12,111,111,"signe","Une leçon dans les récits","العبرة في القصص","Le verset conclut que les récits portent une leçon pour les personnes douées d’intelligence ; il rappelle leur rôle de guidée.","يختم النص ببيان العبرة في القصص لأولي الألباب وكونها هدى."],
    [13,2,4,"signe","Les astres et les terres voisines","الأجرام وقطع الأرض المتجاورة","La disposition des cieux, les fruits, les montagnes et les terres arrosées d’une même eau sont proposés à la réflexion.","يدعو النص إلى تأمل السماوات والجبال والثمر وقطع الأرض التي تسقى بماء واحد."],
    [14,5,5,"signe","Se souvenir des jours d’Allah","التذكير بأيام الله","Moussa reçoit la mission de faire sortir son peuple des ténèbres et de lui rappeler les jours d’Allah ; le texte y reconnaît des signes pour les patients et reconnaissants.","أُمر موسى بإخراج قومه من الظلمات وتذكيرهم بأيام الله، وفي ذلك آيات لكل صبار شكور."],
    [15,80,84,"signe","Les habitants d’Al-Hijr","أصحاب الحجر","Le récit oppose les signes reçus à leur rejet ; les demeures taillées dans la montagne ne suffisent pas à protéger leurs habitants.","يقابل النص بين إيتاء الآيات والإعراض عنها، ولم تغن عن أصحاب الحجر مساكنهم المنحوتة."],
    [16,10,13,"signe","L’eau, les cultures et les cycles","الماء والنبات واختلاف الألوان","La pluie, les cultures, les astres et la diversité de la création sont explicitement reliés à la réflexion, au raisonnement et au rappel.","يربط النص نزول الماء والنبات وتسخير الأجرام واختلاف الألوان بالتفكر والتعقل والتذكر."],
    [16,65,67,"signe","La pluie, le lait et les fruits","المطر واللبن والثمر","La reprise de la vie de la terre, le lait et les produits des fruits sont donnés comme signes ou sujets de méditation.","يذكر النص إحياء الأرض بالمطر واللبن وثمرات النخيل والأعناب آيات وعبرة."],
    [16,68,69,"signe","Les abeilles et le miel","النحل والعسل","Le texte décrit les demeures des abeilles, leurs chemins et le produit de couleurs variées qui sort d’elles ; il appelle à réfléchir.","يذكر النص مساكن النحل وسبلها والشراب المختلف ألوانه، ويدعو إلى التفكر."],
    [16,79,79,"signe","Les oiseaux dans le ciel","الطير في جو السماء","Le vol des oiseaux est présenté comme un signe de la puissance d’Allah pour ceux qui croient.","يذكر النص تسخير الطير في جو السماء آيات لقوم يؤمنون."],
    [17,12,12,"signe","Deux signes : nuit et jour","آيتا الليل والنهار","Le verset nomme explicitement la nuit et le jour deux signes, liés à la recherche des bienfaits et au calcul du temps.","يسمي النص الليل والنهار آيتين، ويربطهما بابتغاء الفضل ومعرفة الحساب."],
    [18,109,109,"parabole","La mer comme encre","البحر مدادًا","Cette image hypothétique oppose les ressources finies à l’inépuisabilité des paroles d’Allah.","تقابل الصورة الافتراضية بين نفاد المداد وعدم نفاد كلمات الله."],
    [20,53,54,"signe","Les chemins et la végétation","السبل والنبات","Les chemins terrestres, l’eau et les diverses plantes sont désignés comme signes pour les êtres doués d’intelligence.","يذكر النص سبل الأرض والماء وأزواج النبات آيات لأولي النهى."],
    [20,128,128,"signe","Les traces des générations passées","آثار القرون الماضية","Le verset invite à tirer une leçon des demeures des générations disparues.","يدعو النص إلى الاعتبار بمساكن القرون التي مضت."],
    [23,21,22,"signe","Les bienfaits des troupeaux","العبرة في الأنعام","Le texte appelle à méditer sur les boissons, la nourriture, les usages des troupeaux et les moyens de transport.","يدعو النص إلى الاعتبار بما في الأنعام من شراب ومنافع وغذاء وحمل."],
    [25,37,37,"signe","Le récit de Nouh comme avertissement","آية قوم نوح","Le texte désigne le sort du peuple de Nouh comme un signe pour les gens.","يذكر النص أن مصير قوم نوح جُعل للناس آية."],
    [26,7,8,"signe","Les plantes de la terre","النبات في الأرض","La variété des plantes que fait pousser Allah est explicitement appelée un signe.","يذكر النص ما أنبت الله في الأرض من كل زوج كريم آية."],
    [26,103,104,"signe","La leçon du récit d’Ibrahim","العبرة بقصة إبراهيم","Le refrain conclut le passage consacré à Ibrahim en rappelant le signe qui s’y trouve et les attributs du Seigneur.","يختم النص مقطع إبراهيم بذكر الآية وعزة الله ورحمته."],
    [26,139,140,"signe","L’avertissement des ‘Ad","العبرة بقوم عاد","La conclusion du récit de Houd rappelle le rejet de son peuple et désigne son sort comme un signe.","يختم النص قصة هود بتكذيب قومه ومصيرهم، ويسمي ذلك آية."],
    [26,196,197,"signe","Le témoignage des savants","علم علماء بني إسرائيل","Le texte présente la connaissance des savants des enfants d’Israël comme un signe concernant la révélation évoquée.","يذكر النص علم علماء بني إسرائيل آية في سياق الحديث عن الوحي."],
    [27,50,53,"signe","Les demeures désertes","البيوت الخاوية","Le texte désigne les maisons désertées à cause de l’injustice comme un signe et évoque le salut des croyants.","يذكر النص البيوت الخاوية بسبب الظلم آية، ونجاة الذين آمنوا."],
    [27,86,86,"signe","Le jour et la nuit","الليل والنهار","Le verset nomme la nuit de repos et le jour visible comme des signes pour les croyants.","يصف النص الليل للسكون والنهار للإبصار آيات للمؤمنين."],
    [29,44,44,"signe","La création en vérité","الخلق بالحق","Le texte désigne la création des cieux et de la terre en vérité comme un signe pour les croyants.","يذكر النص خلق السماوات والأرض بالحق آية للمؤمنين."],
    [30,20,20,"signe","L’origine humaine","خلق الإنسان من تراب","Le verset présente la création de l’être humain à partir de terre et sa dispersion comme un signe.","يذكر النص خلق البشر من تراب وانتشارهم آية."],
    [30,21,21,"signe","La sérénité et l’affection","السكن والمودة والرحمة","La vie conjugale, la tranquillité, l’affection et la miséricorde sont présentées comme des signes à méditer.","يذكر النص السكن بين الزوجين والمودة والرحمة آيات للتفكر."],
    [30,22,22,"signe","Les langues et les couleurs","اختلاف الألسنة والألوان","La diversité des langues et des couleurs, avec la création des cieux et de la terre, est désignée comme un signe.","يذكر النص اختلاف الألسنة والألوان مع خلق السماوات والأرض من الآيات."],
    [30,23,23,"signe","Le sommeil et la recherche des bienfaits","المنام وابتغاء الفضل","Le sommeil, de nuit ou de jour, et la recherche des bienfaits d’Allah sont donnés comme signes.","يذكر النص المنام بالليل والنهار وابتغاء فضل الله آيات."],
    [30,24,24,"signe","L’éclair et la terre revivifiée","البرق وإحياء الأرض","La crainte et l’espoir liés à l’éclair, puis l’eau qui redonne vie à la terre, sont des signes pour le raisonnement.","يذكر النص البرق خوفًا وطمعًا والماء الذي يحيي الأرض آيات لقوم يعقلون."],
    [30,25,25,"signe","Le maintien des cieux et de la terre","قيام السماء والأرض","Le texte relie le maintien du ciel et de la terre par l’ordre d’Allah à l’appel de la résurrection.","يربط النص قيام السماء والأرض بأمر الله بدعوة الخروج من الأرض."],
    [30,37,37,"signe","La subsistance accordée","بسط الرزق وقدره","Le verset invite à voir dans les différences de subsistance des signes pour les croyants.","يدعو النص إلى الاعتبار ببسط الرزق وقدره آيات للمؤمنين."],
    [30,46,46,"signe","Les vents annonciateurs","الرياح المبشرات","Les vents annoncent des bienfaits, permettent la navigation et invitent à la reconnaissance.","يذكر النص إرسال الرياح مبشرات وجريان الفلك وابتغاء الفضل والشكر."],
    [31,27,27,"parabole","Les arbres comme plumes","الأشجار أقلامًا","Même si les arbres devenaient des plumes et les mers de l’encre, les paroles d’Allah ne seraient pas épuisées. L’image rejoint 18:109.","حتى لو صارت الأشجار أقلامًا والبحار مدادًا لما نفدت كلمات الله، وتقارب الصورة الآية 18:109."],
    [31,31,32,"signe","La navigation et la gratitude","جريان الفلك والشكر","Le texte invite à observer la navigation et rappelle la réaction humaine face au danger et au retour à la sécurité.","يدعو النص إلى تأمل جريان الفلك، ويذكر حال الإنسان عند الخوف والنجاة."],
    [32,26,26,"signe","Les demeures des anciens","مساكن القرون الماضية","Le passage désigne les traces des générations disparues comme des signes et appelle à écouter.","يذكر النص مساكن القرون الماضية آيات ويدعو إلى السماع والاعتبار."],
    [34,9,9,"signe","Regarder autour de soi","النظر إلى السماء والأرض","Le ciel et la terre et la puissance d’Allah sur eux constituent un signe pour qui revient à Lui.","يذكر النص السماء والأرض وقدرة الله عليهما آية لكل عبد منيب."],
    [36,33,36,"signe","La terre revivifiée","الأرض الميتة تحيا","La terre qui revit, les récoltes, les jardins et les sources rappellent les bienfaits et la puissance créatrice.","يذكر النص إحياء الأرض والحبوب والجنات والعيون تذكيرًا بنعم الله وقدرته."],
    [36,37,40,"signe","Les cycles célestes","الليل والشمس والقمر","La nuit est introduite comme signe ; le passage poursuit avec les cycles du soleil et de la lune.","يبدأ المقطع بالليل آية، ثم يذكر جريان الشمس ومنازل القمر."],
    [36,41,44,"signe","Le bateau chargé","الفلك المشحون","Le transport par le bateau est désigné comme un signe ; le passage rappelle que le salut dépend de la miséricorde d’Allah.","يذكر النص الحمل في الفلك المشحون آية، وأن النجاة برحمة الله."],
    [39,42,42,"signe","Le sommeil et la mort","النوم والموت","Le verset évoque les âmes saisies au moment de la mort ou durant le sommeil et invite à la réflexion.","يذكر النص توفي الأنفس عند الموت وفي المنام، وفي ذلك آيات للمتفكرين."],
    [39,52,52,"signe","La diversité des subsistances","بسط الرزق","La distribution des subsistances est donnée comme signe pour les croyants.","يذكر النص بسط الرزق وقدره آيات لقوم يؤمنون."],
    [40,79,81,"signe","Les moyens de subsistance et de transport","منافع الأنعام والفلك","Les usages des troupeaux et des navires précèdent l’invitation à reconnaître les signes d’Allah.","يذكر النص منافع الأنعام والحمل عليها وعلى الفلك ثم يدعو إلى الإقرار بآيات الله."],
    [41,37,37,"signe","Les astres ne sont pas des divinités","السجود لخالق الآيات","La nuit, le jour, le soleil et la lune sont des signes ; le texte invite à adorer leur Créateur plutôt que les astres.","يذكر النص الليل والنهار والشمس والقمر آيات، ويأمر بالسجود لخالقها."],
    [41,39,39,"signe","La terre reprend vie","إحياء الأرض الخاشعة","La terre reprend vie avec la pluie ; le verset relie expressément ce phénomène à la puissance de ressusciter les morts.","يذكر النص اهتزاز الأرض وربوها بالماء، ويربط إحياءها بقدرة الله على إحياء الموتى."],
    [41,53,53,"signe","Les horizons et les êtres humains","الآفاق والأنفس","Le texte annonce que des signes seront montrés dans les horizons et en eux-mêmes ; il ne les identifie pas à des découvertes scientifiques précises.","يعد النص بإراءة الآيات في الآفاق والأنفس، ولا يحدد اكتشافات علمية بعينها."],
    [42,29,29,"signe","Les êtres vivants dispersés","خلق السماوات والأرض والدواب","La création des cieux, de la terre et des êtres vivants est donnée comme signe, avec le rappel du pouvoir de les rassembler.","يذكر النص خلق السماوات والأرض وما بث فيهما من دابة آية وقدرة الله على جمعهم."],
    [42,32,33,"signe","Les navires et les vents","الجوار والريح","Les navires en mer et la possibilité de calmer les vents sont des signes pour celui qui est patient et reconnaissant.","يذكر النص الجوار في البحر وإسكان الريح آيات لكل صبار شكور."],
    [45,3,5,"signe","Une série de signes à observer","آيات للمتفكرين","Le ciel, la terre, les êtres vivants, les cycles du temps, la pluie et les vents sont reliés à la foi, à la certitude et au raisonnement.","يربط النص السماوات والأرض والخلق والدواب والليل والنهار والرزق والرياح بالإيمان واليقين والتعقل."],
    [45,13,13,"signe","Les bienfaits de la création","تسخير ما في السماوات والأرض","Le texte désigne ce qui a été mis à disposition dans les cieux et sur la terre comme signes pour ceux qui réfléchissent.","يذكر النص تسخير ما في السماوات والأرض آيات لقوم يتفكرون."],
    [48,20,20,"signe","La promesse et la protection","الوعد والكف","Le verset présente le bienfait déjà accordé et la protection comme un signe pour les croyants, en distinguant ce qui est promis.","يذكر النص ما تعجل من المغانم وكف أيدي الناس آية للمؤمنين، مع الوعد بالمزيد."],
    [49,12,12,"parabole","Une image de la médisance","صورة الغيبة","La question imagée rapproche la médisance du fait de manger la chair de son frère mort : elle rend sensible le rejet de cet acte.","يشبه السؤال التصويري الغيبة بأكل لحم الأخ ميتًا لإبراز قبحها."],
    [51,20,21,"signe","Les signes sur terre et en nous","آيات الأرض والأنفس","Le texte invite à observer les signes sur terre et en soi-même, sans détailler de théorie scientifique.","يدعو النص إلى النظر في آيات الأرض والأنفس دون تحديد نظرية علمية."],
    [54,45,45,"prophetie","Une défaite annoncée","هزيمة الجمع الموعودة","Le verset annonce la défaite future du rassemblement ; les commentaires classiques le rapprochent de Badr.","يخبر النص بهزيمة الجمع مستقبلًا، ويربط المفسرون ذلك ببدر."],
    [57,17,17,"signe","La vie rendue à la terre","إحياء الأرض بعد موتها","Le texte rappelle qu’Allah redonne vie à la terre après sa mort et appelle à comprendre les signes exposés.","يذكر النص إحياء الله الأرض بعد موتها وبيان الآيات لعل الناس يعقلون."],
    [61,6,6,"prophetie","L’annonce d’Ahmad","البشارة بأحمد","Issa annonce un messager qui viendra après lui et dont le nom est Ahmad ; le verset rapporte cette annonce directement.","يذكر النص بشارة عيسى برسول يأتي من بعده اسمه أحمد."],
    [79,20,21,"miracle","Le grand signe montré à Pharaon","الآية الكبرى","Moussa montre le grand signe et celui-ci est rejeté ; le passage ne précise pas sa forme ici. À rapprocher des signes détaillés en 20:17–23.","يذكر النص إراءة موسى الآية الكبرى وتكذيبها، دون تفصيل صورتها هنا. ويُقارن بالآيات 20:17–23."],
    [79,25,26,"signe","Une leçon pour celui qui craint","عبرة لمن يخشى","Le texte présente le sort de Pharaon comme une leçon pour celui qui craint Allah.","يذكر النص مصير فرعون عبرة لمن يخشى."],
    [2,23,24,"signe","Le défi d’une sourate","التحدي بسورة","Le texte répond au doute concernant la révélation par le défi d’en produire une sourate semblable.","يواجه النص الشك في الوحي بالتحدي بالإتيان بسورة من مثله."],
    [3,12,12,"prophetie","Une défaite annoncée","الوعيد بالغلبة","Le verset annonce une défaite future et rappelle le jugement dernier ; il n’en précise pas ici les circonstances historiques.","يخبر النص عن غلبة آتية ويذكر عاقبة الآخرة دون تحديد ظروفها التاريخية هنا."],
    [4,174,174,"signe","La preuve et la lumière","البرهان والنور","Le verset s’adresse aux gens et annonce la venue d’une preuve de leur Seigneur et la descente d’une lumière manifeste.","يخاطب النص الناس بذكر مجيء البرهان من ربهم وإنزال نور مبين."],
    [10,38,38,"signe","Le défi face à l’accusation","التحدي بسورة","Le verset répond à l’accusation d’invention du Coran par le défi de produire une sourate semblable.","يرد النص على دعوى الافتراء بالتحدي بالإتيان بسورة مثله."],
    [11,13,14,"signe","Le défi des dix sourates","التحدي بعشر سور","Le texte répond à l’accusation d’invention par un défi et relie la révélation à la science d’Allah.","يرد النص على دعوى الافتراء بالتحدي بعشر سور ويربط الوحي بعلم الله."],
    [12,41,41,"prophetie","Deux songes expliqués","تأويل رؤيا صاحبي السجن","Youssouf annonce à ses deux compagnons le sens de leurs songes ; le texte présente les issues comme décidées.","يخبر يوسف صاحبي السجن بتأويل رؤياهما ويذكر أن الأمر قد قضي."],
    [17,88,88,"signe","Le défi du Coran","التحدي بالقرآن","Le texte affirme que les humains et les djinns, même unis, ne sauraient produire l’équivalent du Coran.","يقرر النص أن الإنس والجن لا يأتون بمثل القرآن ولو تعاونوا."],
    [29,50,51,"signe","Le Livre comme réponse","الكتاب جوابًا لطلب الآيات","À la demande de signes, le passage rappelle que les signes relèvent d’Allah et invite à reconnaître la révélation du Livre comme miséricorde et rappel.","يجيب النص عن طلب الآيات بأنها عند الله، ويذكر إنزال الكتاب رحمة وذكرى."],
    [52,33,34,"signe","Le défi d’un discours semblable","التحدي بحديث مثله","La prétention que le message serait inventé reçoit le défi de produire un discours semblable.","يرد النص على دعوى التقول بالتحدي بالإتيان بحديث مثله."]
  ];
  // Versets qui demandent de voir (Lamine, 2026-12-21) : signe à regarder, ou exemple dont tirer leçon (عبرة).
  // Relevé des racines رأي / نظر / بصر puis classement à la main ; les formules sont copiées telles quelles du corpus.
  const reperesRegard = [
    [2,246,246,"exemple","Les notables qui demandèrent un roi","الملأ من بني إسرائيل","Ils réclament eux-mêmes le combat, puis la plupart se détournent quand il leur est prescrit.","طلبوا القتال بأنفسهم، فلما كُتب عليهم تولّوا إلا قليلًا منهم."],
    [2,258,258,"exemple","Celui qui argumenta contre Ibrahim","الذي حاجّ إبراهيم","Un homme à qui Allah avait donné la royauté discute au sujet du Seigneur d’Ibrahim. L’argument du soleil le laisse sans réponse.","رجل آتاه الله الملك جادل إبراهيم في ربه، فبُهت أمام حجة الشمس."],
    [3,23,23,"exemple","Ceux qui se détournent du Livre","المعرضون عن كتاب الله","Des gens qui ont reçu une part du Livre sont appelés à ce qu’il tranche entre eux ; un groupe se détourne.","قوم أوتوا نصيبًا من الكتاب يُدعون إليه ليحكم بينهم فيتولى فريق منهم."],
    [4,44,44,"exemple","Ceux qui achètent l’égarement","الذين يشترون الضلالة","Ils ont reçu une part du Livre, choisissent l’égarement et voudraient y entraîner les autres.","أوتوا نصيبًا من الكتاب واشتروا الضلالة ويريدون إضلال غيرهم."],
    [4,49,50,"exemple","Ceux qui se déclarent purs","الذين يزكّون أنفسهم","Le texte montre des gens qui vantent leur propre vertu, et rappelle que c’est Allah qui purifie qui Il veut.","يعرض النص قومًا يزكّون أنفسهم، ويذكّر بأن الله يزكّي من يشاء."],
    [4,51,51,"exemple","Croire au Jibt et au Tâghût","الإيمان بالجبت والطاغوت","Des gens qui ont reçu une part du Livre donnent raison à ceux qui ne croient pas contre ceux qui croient.","قوم أوتوا نصيبًا من الكتاب يفضّلون سبيل الذين كفروا على سبيل المؤمنين."],
    [4,60,60,"exemple","Dire croire et chercher un autre juge","زعم الإيمان والتحاكم إلى الطاغوت","Ils affirment croire à la révélation, mais veulent prendre pour juge ce qu’il leur a été ordonné de rejeter.","يزعمون الإيمان بما أُنزل ويريدون التحاكم إلى ما أُمروا أن يكفروا به."],
    [4,77,77,"exemple","Ceux qui craignent les gens","الذين يخشون الناس","Quand le combat est prescrit, une partie d’entre eux craint les gens autant qu’Allah, ou davantage, et demande un délai.","لما كُتب عليهم القتال خشي فريق منهم الناس كخشية الله أو أشد، وطلبوا التأخير."],
    [5,75,75,"signe","Les signes exposés sur Issa et sa mère","بيان الآيات في عيسى وأمه","Le Messie est un messager et sa mère une véridique ; tous deux mangeaient de la nourriture. Le verset dit de regarder comment les signes sont exposés, puis comment on s’en détourne.","المسيح رسول وأمه صدّيقة، كانا يأكلان الطعام. وتأمر الآية بالنظر كيف تُبيَّن الآيات ثم كيف يُصرف عنها."],
    [6,6,6,"exemple","Les générations disparues","القرون المُهلَكة","Des peuples plus puissants, comblés de pluie et de rivières, ont été détruits pour leurs péchés et remplacés par d’autres.","أمم مُكّن لها وأُرسل عليها المطر وجرت من تحتها الأنهار، أُهلكت بذنوبها وأُنشئ بعدها غيرها."],
    [6,11,11,"exemple","La fin de ceux qui ont démenti","عاقبة المكذبين","Le verset demande de parcourir la terre et de regarder comment ont fini ceux qui traitaient les messagers de menteurs.","تأمر الآية بالسير في الأرض والنظر في عاقبة المكذبين."],
    [6,24,24,"exemple","Mentir contre soi-même","الكذب على النفس","Le verset montre ceux qui mentent sur eux-mêmes, au moment où ce qu’ils inventaient les abandonne.","تعرض الآية من كذبوا على أنفسهم وضلّ عنهم ما كانوا يفترون."],
    [6,46,46,"signe","L’ouïe, la vue et le cœur","السمع والبصر والقلب","Si Allah les retirait, qui les rendrait ? Le verset demande de regarder comment les signes sont exposés sous plusieurs formes.","لو أخذها الله فمن يأتي بها؟ وتأمر الآية بالنظر كيف تُصرَّف الآيات."],
    [6,65,65,"signe","Les signes exposés pour comprendre","تصريف الآيات للفهم","Le verset rappelle ce qu’Allah a le pouvoir d’envoyer, puis demande de regarder comment les signes sont exposés, afin que l’on comprenne.","تذكّر الآية بقدرة الله على العذاب، ثم تأمر بالنظر كيف تُصرَّف الآيات لعلهم يفقهون."],
    [7,84,84,"exemple","La fin du peuple de Lout","عاقبة قوم لوط","Après la pluie qui s’abat sur eux, le verset demande de regarder la fin des criminels.","بعد المطر الذي أُمطر عليهم تأمر الآية بالنظر في عاقبة المجرمين."],
    [7,86,86,"exemple","La fin des corrupteurs","عاقبة المفسدين","Chouʿayb rappelle à son peuple qu’il était peu nombreux, et lui dit de regarder la fin de ceux qui semaient le désordre.","يذكّر شعيب قومه بأنهم كانوا قليلًا، ويأمرهم بالنظر في عاقبة المفسدين."],
    [7,148,148,"exemple","Le veau qui ne parle pas","العجل الذي لا يكلّمهم","Le peuple de Moussa adopte un veau. La question porte sur ce qu’il pouvait voir : il ne leur parle pas et ne les guide pas.","اتخذ قوم موسى عجلًا، والسؤال عما كان ظاهرًا لهم: لا يكلّمهم ولا يهديهم سبيلًا."],
    [7,185,185,"signe","Le royaume des cieux et de la terre","ملكوت السماوات والأرض","Le verset invite à regarder le royaume des cieux et de la terre et chaque chose créée, et à penser que le terme peut être proche.","تدعو الآية إلى النظر في ملكوت السماوات والأرض وكل مخلوق، وفي احتمال اقتراب الأجل."],
    [9,126,126,"exemple","L’épreuve qui revient chaque année","الفتنة كل عام","Ils sont éprouvés une ou deux fois par an, sans revenir ni se souvenir.","يُفتنون كل عام مرة أو مرتين ثم لا يتوبون ولا يذّكّرون."],
    [10,39,39,"exemple","La fin des injustes","عاقبة الظالمين","Ils démentent ce qu’ils ne cernent pas. D’autres l’ont fait avant eux : le verset demande de regarder leur fin.","كذّبوا بما لم يحيطوا بعلمه كما فعل من قبلهم، وتأمر الآية بالنظر في عاقبتهم."],
    [10,73,73,"exemple","Le peuple de Nouh averti","عاقبة المنذَرين من قوم نوح","Nouh et ceux de l’arche sont sauvés, les autres noyés. Le verset demande de regarder la fin de ceux qui avaient été avertis.","نُجّي نوح ومن معه في الفلك وأُغرق المكذبون، وتأمر الآية بالنظر في عاقبة المنذَرين."],
    [10,101,101,"signe","Ce qui est dans les cieux et sur la terre","ما في السماوات والأرض","L’ordre est direct : regardez. Le verset ajoute que les signes ne suffisent pas à des gens qui ne croient pas.","الأمر صريح: انظروا. وتضيف الآية أن الآيات لا تغني عن قوم لا يؤمنون."],
    [12,109,109,"exemple","La fin de ceux d’avant","عاقبة الذين من قبلهم","Parcourir la terre devrait faire voir comment ont fini ceux qui les ont précédés ; le verset se termine par un appel à raisonner.","السير في الأرض يُري عاقبة من سبقوا، وتُختم الآية بالدعوة إلى التعقل."],
    [13,41,41,"signe","La terre réduite de tous côtés","نقص الأرض من أطرافها","Le verset demande s’ils ne voient pas la terre réduite par ses bords. Il ne précise pas de quelle manière ; plusieurs explications existent.","تسأل الآية: ألا يرون نقص الأرض من أطرافها؟ ولا تحدد كيفيته، وفي تفسيره أكثر من قول."],
    [14,19,19,"signe","Les cieux et la terre créés en vérité","خلق السماوات والأرض بالحق","Le verset fait regarder la création, puis rappelle qu’Allah pourrait la remplacer par une création nouvelle.","تلفت الآية النظر إلى الخلق، ثم تذكّر بأن الله قادر على أن يأتي بخلق جديد."],
    [14,28,29,"exemple","Échanger le bienfait contre l’ingratitude","تبديل نعمة الله كفرًا","Ils répondent au bienfait d’Allah par l’ingratitude et mènent leur peuple à la perte.","بدّلوا نعمة الله كفرًا وأحلّوا قومهم دار البوار."],
    [16,36,36,"exemple","La fin de ceux qui ont démenti","عاقبة المكذبين","Chaque communauté a reçu un messager. Le verset demande de parcourir la terre et de regarder la fin de ceux qui l’ont démenti.","بُعث في كل أمة رسول، وتأمر الآية بالسير في الأرض والنظر في عاقبة المكذبين."],
    [16,48,48,"signe","Les ombres qui se prosternent","سجود الظلال","Les ombres de ce qu’Allah a créé s’inclinent à droite et à gauche, prosternées devant Lui.","تتفيأ ظلال ما خلق الله عن اليمين والشمائل سجّدًا لله."],
    [17,21,21,"signe","Les différences entre les gens","التفضيل بين الناس","Le verset demande de regarder comment certains sont favorisés ici-bas, puis rappelle que les rangs de l’au-delà sont plus grands.","تأمر الآية بالنظر في التفضيل بين الناس، ثم تذكّر بأن الآخرة أكبر درجات."],
    [17,48,48,"exemple","Les comparaisons faites sur le Prophète","الأمثال التي ضربوها للنبي","Le verset fait voir à quoi ils comparent le Prophète, et comment ils s’égarent ainsi sans trouver de chemin.","تعرض الآية كيف ضربوا الأمثال للنبي فضلّوا فلا يستطيعون سبيلًا."],
    [17,99,99,"signe","Créer une fois, créer encore","القادر على أن يخلق مثلهم","Celui qui a créé les cieux et la terre est capable de créer leurs semblables.","الذي خلق السماوات والأرض قادر على أن يخلق مثلهم."],
    [19,77,78,"exemple","Celui qui se promet biens et enfants","الذي قال لأوتين مالًا وولدًا","Il ne croit pas aux versets, mais affirme qu’il recevra des biens et des enfants. Le verset 78 demande d’où il le saurait.","كفر بالآيات وزعم أنه سيؤتى مالًا وولدًا، وتسأل الآية 78 من أين له علم ذلك."],
    [19,83,83,"exemple","Ceux que les diables excitent","الشياطين تؤزّ الكافرين","Le verset fait voir les diables envoyés contre les mécréants, qui les poussent avec force.","تلفت الآية النظر إلى الشياطين المرسلة على الكافرين تؤزّهم أزًّا."],
    [20,89,89,"exemple","Le veau qui ne répond pas","العجل الذي لا يرجع إليهم قولًا","Ils pouvaient voir que le veau ne leur répondait pas et n’avait sur eux aucun pouvoir, ni en bien ni en mal.","كان ظاهرًا لهم أن العجل لا يرجع إليهم قولًا ولا يملك لهم ضرًّا ولا نفعًا."],
    [21,30,30,"signe","Les cieux et la terre, et l’eau","الرتق والفتق والماء","Les cieux et la terre étaient réunis, puis séparés, et toute chose vivante vient de l’eau. Le verset appelle à croire, sans exposer de théorie scientifique.","كانت السماوات والأرض رتقًا ففُتقتا، وجُعل من الماء كل شيء حي. وتدعو الآية إلى الإيمان دون عرض نظرية علمية."],
    [21,44,44,"signe","La terre réduite de tous côtés","نقص الأرض من أطرافها","Ils ont joui de la vie jusqu’à un âge avancé ; le verset demande s’ils ne voient pas la terre réduite par ses bords. Il ne précise pas de quelle manière ; plusieurs explications existent.","مُتّعوا حتى طال عليهم العمر، وتسأل الآية: ألا يرون نقص الأرض من أطرافها؟ ولا تحدد كيفيته، وفي تفسيره أكثر من قول."],
    [22,18,18,"signe","Tout ce qui se prosterne","سجود المخلوقات لله","Le soleil, la lune, les étoiles, les montagnes, les arbres, les animaux et beaucoup de gens se prosternent devant Allah.","يسجد لله الشمس والقمر والنجوم والجبال والشجر والدواب وكثير من الناس."],
    [22,46,46,"exemple","Les cœurs qui s’aveuglent","القلوب التي تعمى","Parcourir la terre devrait donner des cœurs qui comprennent et des oreilles qui entendent. Ce ne sont pas les yeux qui s’aveuglent, mais les cœurs.","السير في الأرض يورث قلوبًا تعقل وآذانًا تسمع، فالأبصار لا تعمى ولكن تعمى القلوب."],
    [22,63,63,"signe","La terre qui devient verte","الأرض تصبح مخضرّة","L’eau descend du ciel et la terre devient verte.","ينزل الماء من السماء فتصبح الأرض مخضرّة."],
    [22,65,65,"signe","Le ciel retenu et les navires","إمساك السماء وجريان الفلك","Ce qui est sur la terre est mis au service des gens, le navire vogue par ordre d’Allah, et le ciel est retenu de tomber.","سُخّر للناس ما في الأرض، والفلك تجري بأمر الله، والسماء ممسكة أن تقع على الأرض."],
    [24,41,41,"signe","Les oiseaux, ailes déployées","تسبيح الطير صافّات","Tout ce qui est dans les cieux et sur la terre glorifie Allah, et chacun connaît sa prière et sa glorification.","يسبّح لله من في السماوات والأرض والطير صافّات، كلٌّ قد علم صلاته وتسبيحه."],
    [24,43,44,"signe","Les nuages, la pluie et l’éclair","السحاب والودق والبرق","Les nuages sont poussés, réunis, amassés, et la pluie en sort. Le verset 44 ajoute la nuit et le jour, et dit qu’il y a là une leçon pour ceux qui voient.","يُزجى السحاب ويؤلَّف ويُجعل ركامًا فيخرج الودق، وتضيف الآية 44 تقليب الليل والنهار عبرة لأولي الأبصار."],
    [25,9,9,"exemple","Les comparaisons faites sur le Prophète","الأمثال التي ضربوها للنبي","Le verset fait voir à quoi ils comparent le Prophète ; ils s’égarent et ne trouvent plus de chemin.","تعرض الآية كيف ضربوا الأمثال للنبي فضلّوا فلا يستطيعون سبيلًا."],
    [25,40,40,"exemple","La cité devant laquelle ils passaient","القرية التي أتوا عليها","Ils sont passés par la cité frappée par une pluie de malheur. La voyaient-ils sans en tirer de leçon ?","مرّوا على القرية التي أُمطرت مطر السوء، أفلم يكونوا يرونها؟"],
    [25,43,43,"exemple","Faire de sa passion sa divinité","من اتخذ إلهه هواه","Le verset montre celui qui prend sa passion pour divinité ; le Prophète n’en est pas le garant.","تعرض الآية من اتخذ إلهه هواه، والنبي ليس وكيلًا عليه."],
    [25,45,46,"signe","L’ombre qui s’étend","مدّ الظل","L’ombre s’étend, le soleil en est l’indice, puis elle est ramenée doucement. Elle aurait pu rester immobile.","يُمدّ الظل وتُجعل الشمس عليه دليلًا ثم يُقبض قبضًا يسيرًا، ولو شاء الله لجعله ساكنًا."],
    [26,205,207,"exemple","Des années de jouissance","متاع السنين","Même après des années de jouissance, si la menace arrive, rien de cela ne leur sert.","ولو مُتّعوا سنين ثم جاءهم ما يوعدون، ما أغنى عنهم ما كانوا يُمتَّعون."],
    [26,225,226,"exemple","Errer dans chaque vallée","الهيام في كل واد","À propos des poètes suivis par les égarés : ils errent dans chaque vallée et disent ce qu’ils ne font pas. Le verset 227 fait exception pour ceux qui croient et font le bien.","في الشعراء الذين يتبعهم الغاوون: يهيمون في كل واد ويقولون ما لا يفعلون، وتستثني الآية 227 الذين آمنوا وعملوا الصالحات."],
    [27,14,14,"exemple","Nier ce dont on est certain","الجحود مع اليقين","Ils ont nié les signes alors qu’en eux-mêmes ils en étaient certains. Le verset demande de regarder la fin des corrupteurs.","جحدوا بالآيات واستيقنتها أنفسهم، وتأمر الآية بالنظر في عاقبة المفسدين."],
    [27,69,69,"exemple","La fin des criminels","عاقبة المجرمين","Le verset demande de parcourir la terre et de regarder quelle fut la fin des criminels.","تأمر الآية بالسير في الأرض والنظر في عاقبة المجرمين."],
    [28,40,40,"exemple","La fin de Pharaon et de ses soldats","عاقبة فرعون وجنوده","Pharaon et ses soldats sont saisis et jetés dans les flots. Le verset demande de regarder la fin des injustes.","أُخذ فرعون وجنوده فنُبذوا في اليم، وتأمر الآية بالنظر في عاقبة الظالمين."],
    [28,71,72,"signe","Et si la nuit ne finissait pas ?","لو دام الليل أو النهار","Qui apporterait la lumière si la nuit durait toujours, ou le repos de la nuit si le jour durait toujours ? Le passage finit par : ne voyez-vous donc pas ?","من يأتي بضياء لو دام الليل، أو بليل للسكون لو دام النهار؟ ويُختم المقطع بقوله: أفلا تبصرون."],
    [29,19,19,"signe","Commencer puis refaire la création","بدء الخلق وإعادته","Le verset fait regarder comment Allah commence la création puis la refait, chose facile pour Lui.","تلفت الآية النظر إلى بدء الخلق ثم إعادته، وذلك على الله يسير."],
    [29,20,20,"signe","Parcourir la terre pour voir la création","السير في الأرض والنظر في بدء الخلق","Ici, on parcourt la terre pour regarder comment la création a commencé, et comprendre qu’Allah peut la faire renaître.","السير هنا للنظر كيف بدأ الله الخلق، ثم الله ينشئ النشأة الآخرة."],
    [29,67,67,"signe","Le sanctuaire sûr","الحرم الآمن","Un sanctuaire sûr leur est donné alors que, tout autour, les gens sont enlevés. Le verset parle de bienfait d’Allah.","جُعل لهم حرم آمن ويُتخطّف الناس من حولهم، وتذكّر الآية بنعمة الله."],
    [30,9,9,"exemple","Des peuples plus forts","الأمم الأشد قوة","Ceux d’avant étaient plus forts et avaient davantage peuplé la terre. Le verset demande de voir leur fin, et rappelle qu’ils se sont fait tort à eux-mêmes.","كان من قبلهم أشد قوة وعمروا الأرض أكثر، وتدعو الآية إلى النظر في عاقبتهم، وأنفسَهم كانوا يظلمون."],
    [30,42,42,"exemple","La fin de ceux d’avant","عاقبة الذين من قبل","Le verset demande de parcourir la terre et de regarder la fin de ceux d’avant, dont la plupart étaient associateurs.","تأمر الآية بالسير في الأرض والنظر في عاقبة الذين من قبل، وكان أكثرهم مشركين."],
    [30,50,50,"signe","Les traces de la miséricorde","آثار رحمة الله","Après la pluie, regarde la terre qui revit : Celui qui la fait revivre fera revivre les morts.","انظر بعد المطر إلى الأرض تحيا بعد موتها، إن ذلك لمحيي الموتى."],
    [31,20,20,"signe","Les bienfaits visibles et cachés","النعم الظاهرة والباطنة","Ce qui est dans les cieux et sur la terre est mis au service des gens, avec des bienfaits apparents et cachés.","سُخّر للناس ما في السماوات وما في الأرض، وأُسبغت عليهم النعم ظاهرة وباطنة."],
    [31,29,29,"signe","La nuit, le jour, le soleil et la lune","الليل والنهار والشمس والقمر","La nuit entre dans le jour et le jour dans la nuit ; le soleil et la lune courent chacun vers un terme fixé.","يولج الليل في النهار والنهار في الليل، والشمس والقمر كلٌّ يجري إلى أجل مسمى."],
    [32,27,27,"signe","L’eau vers la terre aride","الماء إلى الأرض الجرز","L’eau est conduite vers une terre aride ; il en sort des cultures pour les bêtes et pour les gens.","يُساق الماء إلى الأرض الجرز فيخرج به زرع تأكل منه الأنعام والناس."],
    [35,27,28,"signe","Les couleurs de la création","اختلاف الألوان","Fruits, montagnes, gens et animaux ont des couleurs diverses. Le verset 28 poursuit avec les savants, qui craignent Allah.","اختلفت ألوان الثمرات والجبال والناس والدواب، وتذكر الآية 28 خشية العلماء لله."],
    [35,44,44,"exemple","Des peuples plus puissants","الأمم الأشد قوة","Ceux qui vécurent avant eux étaient plus puissants, et rien ne réduit Allah à l’impuissance.","كان الذين من قبلهم أشد منهم قوة، وما كان الله ليعجزه من شيء."],
    [36,31,31,"exemple","Les générations qui ne reviennent pas","القرون التي لا ترجع","Combien de générations ont été détruites avant eux, et aucune ne revient parmi eux.","كم أُهلك قبلهم من القرون، وهم إليهم لا يرجعون."],
    [36,71,73,"signe","Le bétail mis à leur service","تسخير الأنعام","Les bêtes leur sont soumises : monture, nourriture, boisson et autres usages. Le passage finit sur la gratitude.","ذُلّلت لهم الأنعام ركوبًا وأكلًا ومشارب ومنافع، ويُختم المقطع بالدعوة إلى الشكر."],
    [36,77,77,"signe","D’une goutte à un adversaire","من نطفة إلى خصيم","L’être humain a été créé d’une goutte, et le voilà qui conteste ouvertement.","خُلق الإنسان من نطفة فإذا هو خصيم مبين."],
    [37,73,74,"exemple","La fin de ceux qui furent avertis","عاقبة المنذَرين","Le verset demande de regarder la fin de ceux qui avaient été avertis ; le suivant excepte les serviteurs élus d’Allah.","تأمر الآية بالنظر في عاقبة المنذَرين، وتستثني التالية عباد الله المخلَصين."],
    [39,21,21,"signe","De la pluie à la moisson fanée","من المطر إلى الحطام","L’eau descend, devient sources, fait pousser des cultures de couleurs diverses, puis tout jaunit et se brise. Un rappel pour ceux qui sont doués d’intelligence.","ينزل الماء فيسلك ينابيع ويخرج زرعًا مختلفًا ألوانه ثم يصفرّ ويصير حطامًا، ذكرى لأولي الألباب."],
    [40,21,21,"exemple","Plus forts, et pourtant saisis","أشد قوة فأخذهم الله","Ceux d’avant étaient plus forts et ont laissé plus de vestiges ; Allah les a saisis pour leurs péchés.","كان من قبلهم أشد قوة وآثارًا في الأرض فأخذهم الله بذنوبهم."],
    [40,69,69,"exemple","Ceux qui disputent sur les versets","المجادلون في آيات الله","Le verset fait voir ceux qui disputent sur les signes d’Allah, et comment ils s’en laissent détourner.","تعرض الآية الذين يجادلون في آيات الله أنّى يُصرفون."],
    [40,82,82,"exemple","Leur nombre ne leur a pas servi","ما أغنى عنهم ما كانوا يكسبون","Plus nombreux, plus forts, avec plus de vestiges : ce qu’ils avaient acquis ne leur a servi à rien.","كانوا أكثر وأشد قوة وآثارًا، فما أغنى عنهم ما كانوا يكسبون."],
    [41,15,15,"exemple","Les ʿÂd et leur force","عاد واستكبارهم بالقوة","Les ʿÂd demandent qui est plus fort qu’eux. Le verset répond : Celui qui les a créés est plus fort qu’eux.","قالت عاد: من أشد منا قوة؟ والله الذي خلقهم هو أشد منهم قوة."],
    [43,25,25,"exemple","La fin de ceux qui ont démenti","عاقبة المكذبين","Le verset demande de regarder la fin de ceux qui traitaient les avertisseurs de menteurs.","تأمر الآية بالنظر في عاقبة المكذبين."],
    [45,23,23,"exemple","Faire de sa passion sa divinité","من اتخذ إلهه هواه","Le verset montre celui qui prend sa passion pour divinité : son ouïe, son cœur et sa vue sont fermés. Il finit par un appel à se rappeler.","تعرض الآية من اتخذ إلهه هواه وقد خُتم على سمعه وقلبه وجُعل على بصره غشاوة، وتُختم بالدعوة إلى التذكر."],
    [46,33,33,"signe","Créer sans fatigue, rendre la vie","الخلق بلا عِيّ وإحياء الموتى","Allah a créé les cieux et la terre sans se fatiguer ; Il est capable de redonner la vie aux morts.","خلق الله السماوات والأرض ولم يعي بخلقهن، وهو قادر على أن يحيي الموتى."],
    [47,10,10,"exemple","La fin de ceux d’avant","عاقبة الذين من قبلهم","Allah a détruit ceux d’avant ; le verset avertit que les mécréants s’exposent à des fins semblables.","دمّر الله على الذين من قبلهم، وللكافرين أمثالها."],
    [50,6,8,"signe","Le ciel sans fissure et la terre","السماء بلا فروج والأرض","Le ciel bâti et embelli, la terre étendue, les montagnes, les plantes : le passage dit que c’est pour ouvrir les yeux et rappeler.","بناء السماء وزينتها ومدّ الأرض والرواسي والنبات، تبصرة وذكرى لكل عبد منيب."],
    [53,33,35,"exemple","Celui qui se détourne et cesse de donner","الذي تولّى وأكدى","Il se détourne, donne peu, puis s’arrête. Le passage demande s’il possède la science de l’Invisible.","تولّى وأعطى قليلًا ثم أكدى، ويسأل المقطع: أعنده علم الغيب فهو يرى؟"],
    [56,58,59,"signe","L’origine de la vie humaine","خلق الإنسان من المنيّ","Le passage fait regarder l’origine de l’être humain et demande : qui crée, vous ou Nous ?","يلفت المقطع النظر إلى أصل الإنسان ويسأل: أأنتم تخلقونه أم نحن الخالقون؟"],
    [56,63,67,"signe","Ce que vous semez","ما تحرثون","Vous labourez, mais qui fait pousser ? La récolte pourrait devenir débris.","أنتم تحرثون، فمن الزارع؟ ولو شاء الله لجعله حطامًا."],
    [56,68,70,"signe","L’eau que vous buvez","الماء الذي تشربون","Qui fait descendre l’eau du nuage ? Elle pourrait être salée. Le passage finit sur la gratitude.","من أنزل الماء من المزن؟ ولو شاء الله لجعله أجاجًا، فلولا تشكرون."],
    [56,71,73,"signe","Le feu que vous allumez","النار التي تورون","Qui a créé l’arbre dont vient le feu ? Il est un rappel et une utilité.","من أنشأ شجرة النار؟ جعلها الله تذكرة ومتاعًا."],
    [58,7,7,"signe","Aucun secret ne Lui échappe","ما يكون من نجوى","Allah sait ce qui est dans les cieux et sur la terre ; aucune conversation secrète ne Lui échappe, où que l’on soit.","يعلم الله ما في السماوات وما في الأرض، ولا تخفى عليه نجوى أينما كانوا."],
    [58,8,8,"exemple","Ceux qui reprennent les conciliabules","الذين نُهوا عن النجوى","On leur a interdit les conversations secrètes ; ils y reviennent pour le péché, l’agression et la désobéissance au Messager.","نُهوا عن النجوى ثم عادوا إليها بالإثم والعدوان ومعصية الرسول."],
    [58,14,14,"exemple","Ceux qui jurent en mentant","الذين يحلفون على الكذب","Ils s’allient à des gens contre qui Allah est en colère, et jurent un mensonge en le sachant.","تولّوا قومًا غضب الله عليهم ويحلفون على الكذب وهم يعلمون."],
    [59,2,2,"exemple","Des forteresses qui n’ont pas protégé","الحصون التي لم تمنع","Ils pensaient que leurs forteresses les protégeraient. Le verset conclut : tirez-en une leçon, vous qui êtes clairvoyants.","ظنوا أن حصونهم مانعتهم من الله، وتُختم الآية: فاعتبروا يا أولي الأبصار."],
    [59,11,12,"exemple","La promesse des hypocrites","وعد المنافقين","Ils promettent à leurs alliés de partir et de combattre avec eux. Le texte atteste qu’ils mentent et qu’ils ne le feront pas.","وعدوا إخوانهم بالخروج والنصرة، ويشهد النص أنهم لكاذبون."],
    [67,3,4,"signe","Sept cieux sans défaut","سبع سماوات بلا تفاوت","Le passage demande de regarder, puis de regarder encore : y a-t-il une faille ? Le regard revient fatigué.","يأمر المقطع بإرجاع البصر مرة بعد مرة: هل ترى من فطور؟ فيرجع البصر حسيرًا."],
    [67,19,19,"signe","Les oiseaux au-dessus d’eux","الطير فوقهم","Ils déploient et replient leurs ailes ; seul le Tout Miséricordieux les soutient.","صافّات ويقبضن، ما يمسكهن إلا الرحمن."],
    [67,30,30,"signe","Et si l’eau disparaissait ?","إن أصبح ماؤكم غورًا","Si l’eau s’enfonçait dans la terre, qui apporterait une eau de source ?","إن غار الماء في الأرض فمن يأتي بماء معين؟"],
    [69,6,8,"exemple","Les ʿÂd emportés par le vent","عاد والريح العاتية","Un vent violent durant sept nuits et huit jours : en vois-tu le moindre reste ?","أُهلكت عاد بريح صرصر سبع ليال وثمانية أيام، فهل ترى لهم من باقية؟"],
    [71,15,16,"signe","Sept cieux, la lune et le soleil","السماوات السبع والقمر والشمس","Nouh fait regarder à son peuple les sept cieux, la lune comme lumière et le soleil comme lampe.","يلفت نوح نظر قومه إلى السماوات السبع والقمر نورًا والشمس سراجًا."],
    [80,24,32,"signe","Regarder sa nourriture","نظر الإنسان إلى طعامه","De l’eau versée à la terre fendue, puis aux grains, aux fruits et aux herbages : tout le chemin de la nourriture.","من صبّ الماء وشقّ الأرض إلى الحب والفاكهة والأبّ: طريق الطعام كله."],
    [86,5,8,"signe","Regarder de quoi l’on est créé","ممّ خُلق الإنسان","Le passage fait regarder l’origine de l’être humain, puis rappelle qu’Allah est capable de le faire revenir.","يلفت المقطع النظر إلى أصل الإنسان، ثم يذكّر بأن الله على رجعه لقادر."],
    [88,17,20,"signe","Le chameau, le ciel, les montagnes, la terre","الإبل والسماء والجبال والأرض","Quatre choses à regarder, avec à chaque fois la même question : comment ?","أربعة أشياء يُدعى إلى النظر إليها، ومع كل منها السؤال نفسه: كيف؟"],
    [89,6,14,"exemple","Les ʿÂd, les Thamoud et Pharaon","عاد وثمود وفرعون","Trois puissances qui ont dépassé les limites et semé le désordre. Le passage finit en rappelant que ton Seigneur veille.","ثلاث قوى طغت في البلاد وأكثرت الفساد، ويُختم المقطع بأن ربك لبالمرصاد."],
    [96,9,14,"exemple","Celui qui interdit la prière","الذي ينهى عبدًا إذا صلى","Il empêche un serviteur de prier. La question revient trois fois, jusqu’à : ne sait-il pas qu’Allah voit ?","ينهى عبدًا إذا صلى، ويتكرر السؤال ثلاث مرات حتى: ألم يعلم بأن الله يرى؟"],
    [107,1,3,"exemple","Celui qui dément la Rétribution","الذي يكذّب بالدين","Le texte le montre par ses actes : il repousse l’orphelin et n’encourage pas à nourrir le pauvre.","يعرّفه النص بأفعاله: يدعّ اليتيم ولا يحض على طعام المسكين."]
  ];
  reperesComplementaires.push(...reperesRegard);
  const invitationsRegard=new Map([
    ["أَلَمْ تَرَ","2:246 2:258 3:23 4:44 4:49 4:51 4:60 4:77 14:19 14:28 19:83 22:18 22:63 22:65 24:41 24:43 25:45 26:225 31:29 35:27 39:21 40:69 58:7 58:8 58:14 59:11 89:6 2:243 14:24 31:31 105:1"],
    ["ٱنظُرْ","4:50 5:75 6:24 6:65 17:21 17:48 25:9"],
    ["أَلَمْ يَرَوْا۟","6:6 7:148 36:31 16:79 27:86"],
    ["ٱنظُرُوا۟","6:11 10:101"],
    ["أَرَءَيْتُمْ · ٱنظُرْ","6:46"],
    ["فَٱنظُرْ","7:84 10:39 10:73 27:14 28:40 30:50 37:73 43:25 7:103 27:51"],
    ["وَٱنظُرُوا۟","7:86"],
    ["أَوَلَمْ يَنظُرُوا۟","7:185"],
    ["أَوَلَا يَرَوْنَ","9:126"],
    ["أَفَلَمْ يَسِيرُوا۟ · فَيَنظُرُوا۟","12:109 40:82 47:10"],
    ["أَوَلَمْ يَرَوْا۟","13:41 16:48 17:99 29:19 29:67 36:71 41:15 46:33 67:19 26:7 30:37"],
    ["فَٱنظُرُوا۟","16:36 27:69 29:20 30:42 3:137"],
    ["أَفَرَءَيْتَ","19:77 26:205 45:23 53:33"],
    ["أَفَلَا يَرَوْنَ","20:89 21:44"],
    ["أَوَلَمْ يَرَ","21:30 36:77"],
    ["أَفَلَمْ يَسِيرُوا۟","22:46"],
    ["لَعِبْرَةًۭ","24:44"],
    ["أَفَلَمْ يَكُونُوا۟ يَرَوْنَهَا","25:40"],
    ["أَرَءَيْتَ","25:43 96:9 96:11 96:13 107:1"],
    ["أَرَءَيْتُمْ","28:71 67:30"],
    ["أَرَءَيْتُمْ · أَفَلَا تُبْصِرُونَ","28:72"],
    ["أَوَلَمْ يَسِيرُوا۟ · فَيَنظُرُوا۟","30:9 35:44 40:21"],
    ["أَلَمْ تَرَوْا۟","31:20 71:15"],
    ["أَوَلَمْ يَرَوْا۟ · أَفَلَا يُبْصِرُونَ","32:27"],
    ["أَفَلَمْ يَنظُرُوٓا۟","50:6"],
    ["أَفَرَءَيْتُم","56:58 56:63"],
    ["أَفَرَءَيْتُمُ","56:68 56:71"],
    ["فَٱعْتَبِرُوا۟","59:2"],
    ["فَٱرْجِعِ ٱلْبَصَرَ","67:3"],
    ["ٱرْجِعِ ٱلْبَصَرَ","67:4"],
    ["فَهَلْ تَرَىٰ","69:8"],
    ["فَلْيَنظُرِ","80:24 86:5"],
    ["أَفَلَا يَنظُرُونَ","88:17"],
    ["فَٱنظُرْ · وَٱنظُرْ","2:259"],
    ["ٱنظُرُوٓا۟","6:99"],
    ["أَفَلَمْ يَرَوْا۟","34:9"],
    ["أَفَلَا تُبْصِرُونَ","51:21"]
  ].flatMap(([formule,refs])=>refs.split(" ").map(ref=>[ref,formule])));
  const OEIL="<path d='M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z'/><circle cx='12' cy='12' r='3'/>";
  for(const [s,...p] of reperesComplementaires)(passagesEtiquetes[s]??=[]).push(p);
  for(const p of Object.values(passagesEtiquetes))p.sort((a,b)=>a[0]-b[0]);
  // Les fiches de rectification et leurs connexions Atlas partagent les mêmes données éditoriales.
  const rectificationsParVerset=new Map(),consolationsParVerset=new Map();
  for(const g of echosCoraniques){
    if(!["rectification","consolation"].includes(g[5])||g[7]?.kind!==g[5])continue;
    const index=g[5]==="rectification"?rectificationsParVerset:consolationsParVerset;
    for(const r of g[4]){
      const m=r[6];if(!m)continue;
      const p=[r[1],r[2],g[5],...m.titre,r[3],r[4],{...m,famille:g[7].id}];
      for(let v=r[1];v<=r[2];v++)index.set(r[0]+":"+v,p);
    }
  }
  const sourcesReperes = {
    "3:13":["Al-Tabari","الطبري","https://quran.ksu.edu.sa/tafseer/tabary/sura3-aya13.html"],
    "3:137":["Ibn Kathir","ابن كثير","https://quran.ksu.edu.sa/tafseer/katheer/sura3-aya137.html"],
    "54:45":["Ibn Kathir","ابن كثير","https://quran.ksu.edu.sa/tafseer/katheer/sura54-aya45.html"]
  };
  const parabolesGalerie = new Set(["2-17","2-19","2-26","2-171","2-261","2-264","2-265","2-266","3-117","7-175","10-24","13-17","14-18","14-24","14-26","16-75","16-76","16-112","18-32","18-45","22-73","24-35","24-39","24-40","29-41","39-29","48-29","57-20","59-16","62-5","66-10","66-11"]);
  const typePassage = {
    parabole:["Parabole","مثل","<path d='M12 8v13M3 5h5a4 4 0 0 1 4 3 4 4 0 0 1 4-3h5v14h-5a4 4 0 0 0-4 2 4 4 0 0 0-4-2H3Z'/>"],
    miracle:["Miracle","معجزة","<path d='M12 2v4m0 12v4M2 12h4m12 0h4M5 5l3 3m8 8 3 3M5 19l3-3m8-8 3-3'/><path d='M12 8l1.3 2.7L16 12l-2.7 1.3L12 16l-1.3-2.7L8 12l2.7-1.3z'/>"],
    signe:["Signe","آية","<circle cx='12' cy='12' r='8'/><path d='m9 12 2 2 4-5'/>"],
    exemple:["Exemple","عبرة","<path d='M4 5h10l6 7-6 7H4z'/><path d='M8 12h5'/>"],
    prophetie:["Prophétie","إخبار","<circle cx='12' cy='12' r='8'/><path d='M12 7v5l3 2'/>"],
    rectification:["Rectification","تصحيح","<circle cx='12' cy='12' r='9'/><path d='m15.5 8.5-2 5-5 2 2-5 5-2Z'/>"],
    consolation:["Consolation","تسلية","<path d='M20 11a8 8 0 0 1-8 8H8l-4 2V11a8 8 0 0 1 16 0Z'/><path d='M8 11h8m-6 4h4'/>"]
  };
  function passagesEtiquettesCourantes(s=S,v=V){
    if(self.tesbihLecture || self.dialogueRepere)return [];
    const r=rectificationsParVerset.get(s+":"+v),c=consolationsParVerset.get(s+":"+v);
    const anciens=(passagesEtiquetes[Number(s)]||[]).filter(p=>Number(v)>=p[0]&&Number(v)<=p[1]);
    return r||c?[...[r,c].filter(Boolean),...anciens]:anciens.slice(0,1);
  }
  function passageEtiquette(){return passagesEtiquettesCourantes()[0]||null}
  function langueRepere(){return document.documentElement.dataset.langue==="ar"}
  function texteRepere(fr,ar){return langueRepere()?ar:fr}
  function boutonPassage(){
    const passages=passagesEtiquettesCourantes(),p=passages[0]; if(!p)return "";
    const t=typePassage[p[2]], n=p[1]-p[0]+1, pos=Number(V)-p[0]+1;
    const autres=passages.slice(1),plus=autres.length?" · +"+autres.length:"";
    const nomsAutres=autres.length?" · "+autres.map(q=>texteRepere(...typePassage[q[2]].slice(0,2))).join(" · "):"";
    const nom=texteRepere(t[0],t[1]), titre=texteRepere(p[3],p[4]), regard=invitationsRegard.has(S+":"+V);
    const ouvert=!!document.querySelector("#sheet.open #repere-detail:not(.repere-parallele)");
    return '<button type="button" id="repere-passage" class="repere-'+p[2]+'" aria-expanded="'+ouvert+'" aria-haspopup="dialog" aria-controls="sheet" aria-label="'+nom+' · '+titre+(n>1?' · '+pos+'/'+n:'')+nomsAutres+(regard?texteRepere(" · le verset demande de regarder"," · الآية تدعو إلى النظر"):"")+'"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+(regard?OEIL:t[2])+'</svg><span>'+nom+(!langueRepere()?'<small dir="ltr">'+t[1]+(n>1?' · '+pos+'/'+n:'')+plus+'</small>':(n>1||plus)?'<small dir="ltr">'+(n>1?pos+'/'+n:'')+plus+'</small>':'')+'</span></button>';
  }
  // Le même tiroir, le même fond et le même bouton Fermer que pour une fiche de mot.
  function fermerRepere(retour){
    const detail=document.querySelector("#sheet.open #repere-detail");
    if(!detail)return;
    document.getElementById("sheet").classList.remove("open");
    document.getElementById("scrim")?.classList.remove("open");
    // Ne pas toucher au contenu d'une fiche de mot ou de perspective.
    detail.remove();
    const b=boutonDuRepere(detail);
    if(b){b.setAttribute("aria-expanded","false");if(retour)b.focus({preventScroll:true});}
  }
  const estReperePedagogique=p=>["rectification","consolation"].includes(p[2]);
  const modesConsolation={
    adresse:["Adresse rassurante","خطاب للتطمين"],
    soutien:["Soutien dans l’épreuve","عون عند الابتلاء"],
    recit:["Réconfort dans un récit","تطمين في القصة"],
    promesse:["Promesse de sécurité · selon le contexte","بشارة بالأمن وفق سياقها"]
  };
  function ajouterFichePedagogique(p,b,ajouter){
    const m=p[7], rect=p[2]==="rectification";
    const mode=rect?(m.mode==="correction"?["Manquement ou reproche explicite","عتاب أو تقصير صريح"]:["Prévention ou mise au point","تحذير أو تصحيح مفهوم"]):modesConsolation[m.mode];
    ajouter("p",texteRepere(...mode),"rectification-mode");
    ajouter("h3",rect?texteRepere("Ce qui est corrigé","ما يُصحَّح"):texteRepere("L’épreuve ou le contexte","الابتلاء أو السياق"),"rectification-sous-titre");
    ajouter("p",texteRepere(...(rect?m.erreur:m.epreuve)),"rectification-texte");
    ajouter("h3",rect?texteRepere("L’attitude enseignée","السلوك الذي ترشد إليه الآية"):texteRepere("Le réconfort apporté","وجه التطمين"),"rectification-sous-titre");
    ajouter("p",texteRepere(...(rect?m.attitude:m.reconfort)),"rectification-texte");
    if(atlasDisponible()){
      const lien=ajouter("button",texteRepere("Voir les versets liés","عرض الآيات المرتبطة"),"repere-suite");
      lien.type="button";lien.addEventListener("click",()=>ouvrirAtlas(m.famille,b));
    }
  }
  function ouvrirRepere(){
    const p=passageEtiquette(), b=document.getElementById("repere-passage"), sh=document.getElementById("sheet"), sb=document.getElementById("sb"), sc=document.getElementById("scrim");
    if(!p||!b||!sh||!sb||!sc)return;
    if(sh.classList.contains("open")&&sb.querySelector("#repere-detail")){fermerRepere(true);return}
    const d=document.createElement("section");
    d.id="repere-detail";d.dataset.sansSwipe="";d.setAttribute("aria-labelledby","repere-titre");
    d.className="repere-"+p[2];d.lang=langueRepere()?"ar":"fr";d.dir=langueRepere()?"rtl":"ltr";
    const ajouter=(tag,txt,cls)=>{const el=document.createElement(tag);el.textContent=txt;if(cls)el.className=cls;d.append(el);return el};
    const type=typePassage[p[2]];
    ajouter("p",texteRepere(type[0]+" · "+type[1],type[1]),"repere-type");
    const titre=ajouter("h2",texteRepere(p[3],p[4]));titre.id="repere-titre";
    const ref=S+":"+p[0]+(p[0]===p[1]?"":"–"+p[1]);
    const nb=p[1]-p[0]+1, pos=Number(V)-p[0]+1;
    ajouter("p",texteRepere("Passage · ","المقطع · ")+ref,"repere-ref");
    if(nb>1){const progress=ajouter("progress","","repere-progression");progress.max=nb;progress.value=pos;progress.setAttribute("aria-label",texteRepere("Verset "+pos+" sur "+nb+" du passage","الآية "+pos+" من "+nb+" في المقطع"))}
    const formule=invitationsRegard.get(S+":"+V);
    if(formule){const f=ajouter("p",texteRepere("Le verset demande de regarder","الآية تدعو إلى النظر"),"repere-regard");const a=document.createElement("span");a.lang="ar";a.dir="rtl";a.textContent=formule;f.append(a)}
    if(estReperePedagogique(p))ajouterFichePedagogique(p,b,ajouter);
    else ajouter("p",texteRepere(p[5],p[6]),"repere-sens");
    const source=estReperePedagogique(p)?null:sourcesReperes[S+":"+p[0]];
    if(source){const note=ajouter("p","","repere-source");const lien=document.createElement("a");lien.textContent=texteRepere("Tafsir · "+source[0],"التفسير · "+source[1]);lien.href=source[2];lien.target="_blank";lien.rel="noopener noreferrer";note.append(lien)}
    // Les paraboles détaillées conservent une seule destination éditoriale, dans la galerie.
    if(p[2]==="parabole"&&parabolesGalerie.has(S+"-"+p[0])&&!self.CADRE&&self===top){
      const a=ajouter("a",texteRepere("Explorer la parabole ›","استكشف المثل"),"repere-suite");
      a.href="../paraboles.html?lecture&v="+Number(V)+"#"+S+"-"+p[0];
    }
    // En cas de chevauchement, conserver les anciens repères dans le même tiroir.
    for(const q of passagesEtiquettesCourantes().slice(1)){
      const detail=ajouter("details","","repere-secondaire repere-"+q[2]);
      const elem=(tag,txt,cls)=>{const n=document.createElement(tag);n.textContent=txt;if(cls)n.className=cls;detail.append(n);return n};
      elem("summary",texteRepere(typePassage[q[2]][0],typePassage[q[2]][1])+" · "+texteRepere(q[3],q[4]));
      elem("p",S+":"+q[0]+(q[1]>q[0]?"–"+q[1]:""));
      if(estReperePedagogique(q))ajouterFichePedagogique(q,b,elem);else elem("p",texteRepere(q[5],q[6]));
      const sourceQ=estReperePedagogique(q)?null:sourcesReperes[S+":"+q[0]];
      if(sourceQ){const link=elem("a",texteRepere("Tafsir · "+sourceQ[0],"التفسير · "+sourceQ[1]));link.href=sourceQ[2];link.target="_blank";link.rel="noopener noreferrer"}
      if(q[2]==="parabole"&&parabolesGalerie.has(S+"-"+q[0])&&!self.CADRE&&self===top){
        const link=elem("a",texteRepere("Explorer la parabole ›","استكشف المثل"));link.className="repere-suite";link.href="../paraboles.html?lecture&v="+Number(V)+"#"+S+"-"+q[0];
      }
    }
    const contrasts=sectionContrastes(contrastesPour(S,V));if(contrasts)d.append(contrasts);
    const echos=sectionEchos(echosPour(S,V,p));if(echos)d.append(echos);
    sb.replaceChildren(d);
    sh.classList.add("open");sc.classList.add("open");sh.scrollTop=0;
    b.setAttribute("aria-expanded","true");
    document.getElementById("sx")?.focus({preventScroll:true});
  }
  // Versets miroirs et parallèles : données dans assets/paralleles.js, lien valable dans les deux sens.
  // Chargé ici, pendant la lecture de la page, pour ne pas toucher aux 114 pages des sourates.
  if(!self.PARALLELES&&document.readyState==="loading"&&document.currentScript)document.write('<script src="'+new URL("paralleles.js",document.currentScript.src).href+'"><\/script>');
  let indexParalleles=null;
  const parallelesParVerset=()=>indexParalleles||=(()=>{
    const index=new Map(),lire=ref=>{const m=/^(\d+):(\d+)(?:-(\d+))?$/.exec(ref);return m&&{s:+m[1],a:+m[2],b:+(m[3]||m[2])}};
    const ajouter=(de,vers,p)=>{for(let v=de.a;v<=de.b;v++){const k=de.s+":"+v;if(!index.has(k))index.set(k,[]);index.get(k).push({de,vers,p})}};
    for(const [cle,liste] of Object.entries(self.PARALLELES||{}))for(const p of liste)for(const ref of [].concat(p.vers)){
      const de=lire(cle),vers=lire(ref);
      if(!de||!vers){console.warn("paralleles.js : référence illisible",cle,ref);continue}
      ajouter(de,vers,p);ajouter(vers,de,p);
    }
    return index;
  })();
  const typeParallele={
    miroir:["Miroir","نظير","Verset miroir","آية نظيرة"],
    parallele:["Parallèle","موازي","Verset parallèle","آية موازية"]
  };
  const DESSIN_PARALLELE="<path d='M12 3v18'/><path d='M9 7 3 17h6zM15 7l6 10h-6z'/>";
  function parallelesCourants(s=S,v=V){
    if(self.tesbihLecture||self.dialogueRepere)return [];
    return parallelesParVerset().get(Number(s)+":"+Number(v))||[];
  }
  const nomParallele=x=>typeParallele[x.p.type]||typeParallele[x.de.s===x.vers.s?"miroir":"parallele"];
  function boutonParallele(){
    const liste=parallelesCourants();if(!liste.length)return "";
    const t=nomParallele(liste[0]),plus=liste.length>1?" · +"+(liste.length-1):"",nom=texteRepere(t[0],t[1]);
    const ouvert=!!document.querySelector("#sheet.open #repere-detail.repere-parallele");
    return '<button type="button" id="repere-parallele" class="repere-parallele" aria-expanded="'+ouvert+'" aria-haspopup="dialog" aria-controls="sheet" aria-label="'+nom+' · '+liste.map(x=>x.vers.s+":"+x.vers.a).join(" · ")+'"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+DESSIN_PARALLELE+'</svg><span>'+nom+(!langueRepere()?'<small dir="ltr">'+t[1]+plus+'</small>':plus?'<small dir="ltr">'+plus+'</small>':'')+'</span></button>';
  }
  // Deux badges sur le même verset : empilés, et la carte leur réserve la place.
  function badgesVerset(){
    const passage=boutonPassage(),parallele=boutonParallele();
    return passage&&parallele?'<div id="reperes-pile">'+passage+parallele+'</div>':passage+parallele;
  }
  function reserverBadges(v){
    const s=S||Number((location.pathname.match(/\/(\d{3})-[^/]*$/)||[])[1]);
    document.getElementById("page")?.classList.toggle("deux-reperes",!!parallelesCourants(s,v).length&&!!passagesEtiquettesCourantes(s,v).length);
  }
  function ouvrirParallele(){
    const liste=parallelesCourants(),b=document.getElementById("repere-parallele"),sh=document.getElementById("sheet"),sb=document.getElementById("sb"),sc=document.getElementById("scrim");
    if(!liste.length||!b||!sh||!sb||!sc)return;
    const d=document.createElement("section");
    d.id="repere-detail";d.className="repere-parallele";d.dataset.sansSwipe="";d.setAttribute("aria-labelledby","repere-titre");
    d.lang=langueRepere()?"ar":"fr";d.dir=langueRepere()?"rtl":"ltr";
    const el=(tag,txt,cls)=>{const n=document.createElement(tag);if(txt)n.textContent=txt;if(cls)n.className=cls;return n};
    const type=nomParallele(liste[0]);
    d.append(el("p",texteRepere(type[0]+" · "+type[1],type[1]),"repere-type"));
    const status=el("p",null,"echos-status");status.setAttribute("role","status");status.hidden=true;
    // Une même explication peut relier plusieurs versets : un seul texte, puis un lien par verset.
    const groupes=new Map();for(const x of liste){if(!groupes.has(x.p))groupes.set(x.p,[]);groupes.get(x.p).push(x)}
    let premier=true;
    for(const [p,liens] of groupes){
      const titre=el("h2",texteRepere(...p.titre));if(premier)titre.id="repere-titre";premier=false;
      d.append(titre,el("p",texteRepere(...p.lien),"parallele-lien"));
      const zone=el("div",null,"echos-liste");d.append(zone);
      for(const x of liens){
        const {s,a,b:fin}=x.vers,ref=s+":"+a+(fin>a?"–"+fin:""),t=nomParallele(x),nom=nomsEchos[s];
        const lien=el("button",null,"echos-lien"),info=el("span",null,"echos-info"),no=el("b",ref,"echos-ref");lien.type="button";no.dir="ltr";
        const numero=a+(fin>a?"–"+fin:"");
        info.append(el("strong",x.de.s===s?texteRepere("v. "+numero+" · même sourate","الآية "+numero+" · السورة نفسها"):texteRepere(nom[0]+" · v. "+numero,nom[1]+" · الآية "+numero)));
        lien.append(info,no,el("span",texteRepere("›","‹"),"echos-chevron"));
        lien.addEventListener("click",async()=>{
          // Carte déjà affichée dans un autre écran : c’est lui qui ouvre la sourate.
          if(self.CADRE){parent.cadreOuvrir?.(s,a);return}
          const origineS=S,origineV=V;lien.disabled=true;status.hidden=true;
          try{
            await chargerCadreEchos();
            if(!lien.isConnected||!lien.closest("#sheet.open")||S!==origineS||V!==origineV)return;
            self.lecture?.stop?.();
            CarteCadre.plein({items:Array.from({length:fin-a+1},(_,i)=>({s,v:a+i})),query:"&echo=1",libelle:texteRepere(t[2],t[3])+" · "+ref,apres:()=>{if(lien.isConnected)lien.focus({preventScroll:true})}});
          }catch(err){status.textContent=texteRepere("Impossible d’ouvrir ce verset. Réessaie quand la connexion est disponible.","تعذّر فتح الآية. حاول مجددًا عند توفر الاتصال.");status.hidden=false}
          finally{lien.disabled=false}
        });
        zone.append(lien);
      }
    }
    d.append(status);
    sb.replaceChildren(d);
    sh.classList.add("open");sc.classList.add("open");sh.scrollTop=0;
    b.setAttribute("aria-expanded","true");
    document.getElementById("sx")?.focus({preventScroll:true});
  }
  const boutonDuRepere=detail=>document.getElementById(detail.classList.contains("repere-parallele")?"repere-parallele":"repere-passage");
  const repereCss=document.createElement("style");
  repereCss.textContent=`
    :is(#page,#sheet) .repere-parabole{--repere-accent:var(--or,light-dark(#805800,#e1bc65))}
    :is(#page,#sheet) :is(.repere-miracle,.repere-signe){--repere-accent:light-dark(#17674e,#81d4b3)}
    :is(#page,#sheet) .repere-exemple{--repere-accent:light-dark(#3a5a94,#a9c3f2)}
    :is(#page,#sheet) .repere-prophetie{--repere-accent:light-dark(#725096,#d1b7f4)}
    :is(#page,#sheet) .repere-rectification{--repere-accent:light-dark(#94435f,#f0a8c1)}
    :is(#page,#sheet) .repere-consolation{--repere-accent:light-dark(#12677a,#9be0ee)}
    :is(#page,#sheet) .repere-parallele{--repere-accent:light-dark(#97480f,#ffb27d)}
    #reperes-pile{display:flex;flex-direction:column;align-items:stretch;gap:4px;height:50px;margin-right:auto;overflow:visible}
    #ligne #reperes-pile :is(#repere-passage,#repere-parallele){margin:0;flex:none;align-self:stretch;max-width:none}
    .carte.deux-reperes .page{padding-top:114px!important}
    #repere-detail .parallele-lien{margin:10px 0 14px;font-size:16px;line-height:1.6}
    #repere-detail[lang=ar] .parallele-lien{font:22px/1.8 Amiri,serif}
    #repere-detail .echos-liste+h2{margin-top:22px!important}
    #ligne :is(#repere-passage,#repere-parallele):is(.repere-rectification,.repere-consolation,.repere-parallele){font-size:11px;padding-inline:4px;max-width:116px}
    #ligne :is(#repere-passage,#repere-parallele):is(.repere-rectification,.repere-consolation,.repere-parallele) svg{width:13px;height:13px}
    html[data-langue=ar] #ligne :is(#repere-passage,#repere-parallele):is(.repere-rectification,.repere-consolation,.repere-parallele){font-size:17px}
    #repere-detail .rectification-mode{color:var(--repere-accent);font-size:13px;text-align:center;margin:6px 0 18px}
    #repere-detail .rectification-sous-titre{font:600 14px/1.4 Literata,serif;color:var(--repere-accent);margin:15px 0 4px}
    #repere-detail .rectification-texte{font:400 16px/1.65 Literata,serif;margin:0 0 12px;color:var(--ink)}
    #repere-detail[lang=ar] :is(.rectification-sous-titre,.rectification-texte,.rectification-mode){font-family:Amiri,serif;font-size:21px}
    #repere-detail .repere-secondaire{border-top:1px solid var(--line);margin:14px 0 0;padding:4px 0}
    #repere-detail .repere-secondaire summary{min-height:44px;padding:10px 0;color:var(--repere-accent);font-weight:600;cursor:pointer}
    #repere-detail .repere-secondaire p{font-size:14px;line-height:1.6}
    @media(max-width:350px){#ligne :is(#repere-passage,#repere-parallele):is(.repere-rectification,.repere-consolation,.repere-parallele){font-size:10px;gap:2px;max-width:98px}#ligne :is(#repere-passage,#repere-parallele):is(.repere-rectification,.repere-consolation,.repere-parallele) svg{width:11px;height:11px}}
    #repere-detail .repere-source{font-size:12px;color:var(--mut);margin:6px 0 12px}
    #repere-detail .repere-source a{color:inherit;text-underline-offset:2px}
    #ligne:has(#repere-passage,#repere-parallele){flex-wrap:nowrap}
    #ligne :is(#repere-passage,#repere-parallele){order:0;margin-right:auto;align-self:center;display:inline-flex;align-items:center;justify-content:center;gap:4px;direction:ltr;min-width:44px;min-height:44px;max-width:108px;padding:3px 6px;border:1px solid color-mix(in srgb,var(--repere-accent) 65%,var(--line));border-radius:12px;color:var(--repere-accent);background:color-mix(in srgb,var(--repere-accent) 9%,var(--card));font:600 12px/1.2 Literata,serif;cursor:pointer}
    #ligne :is(#repere-passage,#repere-parallele) svg{width:15px;height:15px;flex:none}
    #ligne :is(#repere-passage,#repere-parallele) span{text-align:center}#ligne :is(#repere-passage,#repere-parallele) small{display:block;font-size:10px;font-weight:400;margin-top:3px}
    html[data-langue=ar] #ligne :is(#repere-passage,#repere-parallele){font:700 17px/1.1 Amiri,serif;direction:rtl}
    #ligne :is(#repere-passage,#repere-parallele)[aria-expanded=true]{outline:2px solid var(--repere-accent);outline-offset:1px}
    #sheet #repere-detail{padding:12px 0 6px;color:var(--ink);touch-action:pan-y}
    #sheet #repere-detail .repere-type{text-align:center;margin:0 36px 8px;color:var(--repere-accent);font:600 14px Literata,serif}
    #sheet #repere-detail h2{text-align:center;margin:0 0 6px;color:var(--ink);font-size:22px;line-height:1.4}
    #sheet #repere-detail[lang=ar] h2{font:700 28px/1.6 Amiri,serif}
    #repere-detail .repere-ref{text-align:center;margin:6px 0 18px;color:var(--mut);font-size:12px}
    #repere-detail .repere-regard{text-align:center;margin:0 0 14px;color:var(--repere-accent);font:600 13px/1.5 Literata,serif}
    #repere-detail .repere-regard span{display:block;font:700 26px/1.8 Amiri,serif;color:var(--ink)}
    #repere-detail[lang=ar] .repere-regard{font:700 19px/1.5 Amiri,serif}
    #repere-detail .repere-sens{border-top:1px solid var(--line);padding-top:14px;margin:14px 0;font-size:16px;line-height:1.6}
    #repere-detail[lang=ar] .repere-sens{font:22px/1.8 Amiri,serif}
    #repere-detail .repere-progression{width:100%;height:5px;display:block;accent-color:var(--repere-accent)}
    #repere-detail .repere-suite{display:inline-flex;align-items:center;justify-content:center;min-height:44px;margin:4px 8px 0 0;padding:6px 12px;border:1px solid var(--line);border-radius:12px;background:var(--bg);color:var(--repere-accent);font:600 13px Literata,serif;text-decoration:none;cursor:pointer}
    @media(max-width:350px){#ligne :is(#repere-passage,#repere-parallele){gap:3px;padding-inline:4px;font-size:11px;max-width:90px}#ligne :is(#repere-passage,#repere-parallele) svg{width:13px;height:13px}}
  `;
  document.head.append(repereCss);
  var vu0 = self.lecture && lecture.vu;
  var vuPrec = "";
  if (vu0) lecture.vu = function (s, v) { var nouv = (s + ":" + v) !== vuPrec; vuPrec = s + ":" + v; S = s; V = v; if(nouv){fermerRepere(false);fermerAtlas(false)} vu0.apply(this, arguments); majCoeur(); majLampe(); ligne(); nom(); basmala(); if (nouv) { if(passerelle)retirerLien(); sajda(); rahman(); if(!ouvertureVue) programmerEntree(); } };
  // verset de prosternation (signe ۩ dans le texte) : écran doré, un toucher le fait disparaître
  // verset qui contient le nom de sa sourate (NOM, généré par outils/nom.py) : fond argenté
  // grille « Aller au verset » : cases argentées pour ces versets
  new MutationObserver(function () {
    var L = self.NOMS && NOMS[S]; if (!L) return;
    document.querySelectorAll("#sb .grid button[data-g]:not(.nm)").forEach(function (b) { if (L.indexOf(+b.dataset.g + 1) >= 0) { b.classList.add("nm"); b.title = b.title || "Contient le nom de la sourate"; } });
  }).observe(document.documentElement, { childList: true, subtree: true });
  function nom() {
    var c = document.getElementById("page"); if (!c) return;
    c.classList.toggle("nom", !!(self.NOMS && NOMS[S] && NOMS[S].indexOf(V) >= 0));
  }
  function sajda() {
    var c = document.getElementById("page"); if (!c) return;
    var x = verset(), oui = !!(x && x.w.some(function (w) { return w.a.indexOf("\u06E9") >= 0; }));
    c.classList.toggle("sajda", oui);
    var o = document.getElementById("sajda"); if (o) o.remove();
    if (!oui) return;
    o = document.createElement("div"); o.id = "sajda"; o.setAttribute("role", "dialog");
    o.innerHTML = '<span class="sg"><i class="mihrab"></i></span><span class="ar2">آية سجدة</span><b>Verset de prosternation</b><p>Ce signe marque, dans le moṣḥaf, un verset où le lecteur se prosterne (sujûd at-tilâwa).</p><small>Touche pour lire le verset</small>';
    o.addEventListener("click", function (e) { e.stopPropagation(); o.classList.add("out"); setTimeout(function () { o.remove(); }, 400); });
    c.appendChild(o);
  }

  // Ar-Raḥmân : à l'arrivée sur le verset quelques cœurs montent
  // Le mot Allah (الله, لله, بالله, والله, تالله, اللهم…) : en or, reflet fixe
  const {estAllah,estRahman}=lecture;
  (function () {
    var st = document.createElement("style");
    st.textContent = ".coeurs{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:6;border-radius:inherit}" +
      ".coeurs i{position:absolute;bottom:-30px;font-style:normal;color:#ff6f9f;text-shadow:0 0 8px #ffb3cd;opacity:0;animation:cMonte 2.2s ease-out forwards}" +
      "@keyframes cMonte{0%{transform:translateY(0) scale(.6);opacity:0}15%{opacity:.95}100%{transform:translateY(-62vh) translateX(var(--dx)) scale(1.1);opacity:0}}" +
      "@media (prefers-reduced-motion:reduce){.coeurs{display:none}}" +
      "#sheet .big.al{background:linear-gradient(170deg,light-dark(#7a5806,#f3d77a) 10%,light-dark(#c99a1c,#fff3c4) 45%,light-dark(#8a6a10,#d4af37) 80%);-webkit-background-clip:text;background-clip:text;color:transparent!important;filter:drop-shadow(0 0 2px light-dark(rgba(201,154,28,.35),rgba(247,224,138,.45)))}" +
      ":root[data-theme=kenzy] #sheet .big.al{background-image:linear-gradient(170deg,#f3d77a 10%,#fff3c4 45%,#e0b83e 80%)}" +
      "#sheet:has(.big.al) .tag{background:linear-gradient(135deg,#8a6a10,#d4af37,#b8860b)!important}";
    document.head.appendChild(st);
    var go2 = function () { var ar = document.getElementById("ar"); if (!ar) return;
    var marque = function () { ar.querySelectorAll(".w").forEach(function (b) { var o = estRahman(b.textContent); if (b.classList.contains("rh") !== o) b.classList.toggle("rh", o); var g = estAllah(b.textContent); if (b.classList.contains("al") !== g) b.classList.toggle("al", g); }); };
    new MutationObserver(marque).observe(ar, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] }); marque();
    var sh = document.getElementById("sheet");
    if (sh) { var m2 = function () { var g = sh.querySelector(".big"); if (g) { var o = estAllah(g.textContent); if (g.classList.contains("al") !== o) g.classList.toggle("al", o); } }; new MutationObserver(m2).observe(sh, { childList: true, subtree: true }); } };
    if (document.getElementById("ar")) go2(); else document.addEventListener("DOMContentLoaded", go2);
  })();
  // Famille de fitna (racine ف ت ن, 60 mots) : mise en évidence en carmin + vague (demande de Lamine, 2026-12-19).
  // Repérée par la racine du mot dans D (jamais par le texte), sans toucher au texte du Coran. Suit le réglage « Couleurs ».
  (function () {
    var estFitna = function (w) { return !!w && w.r === "فتن"; };
    self.estFitna = estFitna;
    var go = function () {
      var ar = document.getElementById("ar"); if (!ar) return;
      // Formes de la racine présentes dans la sourate (D de la page) : le bouton du mot porte exactement w.a.
      var formes = new Set(); try { D.forEach(function (y) { y.w.forEach(function (w) { if (estFitna(w)) formes.add(w.a); }); }); } catch (e) {}
      if (!formes.size) return;
      var est = function (t) { return formes.has(t); };
      var marque = function () { ar.querySelectorAll(".w[data-i]").forEach(function (b) { var o = est(b.textContent); if (b.classList.contains("ft") !== o) b.classList.toggle("ft", o); }); };
      new MutationObserver(marque).observe(ar, { childList: true, subtree: true }); marque();
      var sh = document.getElementById("sheet");
      if (sh) { var fiche = function () { var g = sh.querySelector(".big"), b = ar.querySelector(".w.on[data-i]"); if (!g || !b) return; var o = est(b.textContent); g.classList.toggle("ft", o); var t = sh.querySelector(".tag-ft"); if (o && !t) { var d = document.createElement("div"); d.style.textAlign = "center"; d.innerHTML = '<span class="tag tag-ft">Famille de fitna <span class="arx">أسرة الفتنة</span></span>'; var fr = sh.querySelector(".fr"); if (fr) fr.after(d); } else if (!o && t) t.parentNode.remove(); };
        new MutationObserver(fiche).observe(sh, { childList: true, subtree: true }); }
    };
    if (document.getElementById("ar")) go(); else document.addEventListener("DOMContentLoaded", go);
  })();
  // Repères (réglages ⚙, tous actifs par défaut) : seul le mot repère reçoit un fond coloré, le texte ne change pas.
  // Dialogue : parole / question (قال، قالوا، يسألونك، وما أدراك…) en ambre, « dis » (قل، قولوا) en vert — par règle.
  // Appel (bleu), serment (violet), parabole (orange), invocation (rose) — liste REPERES (assets/reperes.js).
  (function () {
    var FAM = {
      dq: { cle: "dialogue", fr: "Parole ou question", ar: "قول أو سؤال", bg: "rgba(224,165,38,.32)" },
      dr: { cle: "dialogue", fr: "« Dis » : la réponse", ar: "قل", bg: "rgba(46,160,90,.30)" },
      a: { cle: "appel", fr: "Appel", ar: "نداء", bg: "rgba(52,120,220,.28)" },
      s: { cle: "serment", fr: "Serment", ar: "قسم", bg: "rgba(140,80,200,.30)" },
      p: { cle: "parabole", fr: "Parabole", ar: "مثل", bg: "rgba(235,120,30,.32)" },
      i: { cle: "invocation", fr: "Invocation", ar: "دعاء", bg: "rgba(230,80,150,.28)" }
    };
    var off = function (cle) { try { return localStorage.getItem("reperes-tous") === "non" || localStorage.getItem("reperes-" + cle) === "non"; } catch (e) { return false; } };
    self.reperesFamilles = FAM;
    if (self.dialogueRepere) return;
    var actives = Object.keys(FAM).filter(function (f) { return !off(FAM[f].cle); });
    if (!actives.length) return;
    var css = actives.map(function (f) { return "#ar .w.rp-" + f + "{border-radius:6px;background:" + FAM[f].bg + "}"; }).join("") +
      "#sb .rpx{display:flex;align-items:center;gap:8px;margin:10px 0 0;font-size:14px;color:var(--mut)}#sb .rpx i{display:inline-block;width:16px;height:16px;border-radius:5px;flex:none}#sb .rpx .arx{font-size:17px}";
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    if (!self.REPERES) { var sr = document.createElement("script"); sr.src = new URL("reperes.js", document.currentScript.src).href; sr.onload = function () { var ar = document.getElementById("ar"); if (ar && ar.__rp) ar.__rp(); }; document.head.append(sr); }
    var norme = function (a) { return a.replace(/[^\u0621-\u063A\u0641-\u064A\u0671\u0622\u0623\u0625]/g, "").replace(/[\u0671\u0622\u0623\u0625]/g, "\u0627"); };
    var PAROLE = /^[وف]?س?(قال|قالا|قالت|قالتا|قالوا|قيل|يقول|يقولا|يقولون|يقولوا|تقول|تقولون|تقولوا|نقول|اقول|قلنا|قلتم|قلت|يسلونك|يسلك|سالك|سالتهم|سالهم|يستفتونك|ادرىك|يدريك)$/;
    var DIS = /^[وف]?(قل|قولوا|قولا|قولي)$/;
    self.repereDialogue = function (mot) {
      var n = norme(mot);
      if (PAROLE.test(n)) return "dq";
      if (DIS.test(n) && mot.indexOf("\u0642\u064F") >= 0) return "dr";
      return "";
    };
    function famille(b) {
      var liste = self.REPERES && S && self.REPERES[S + ":" + V], i = b.dataset.i, f = "";
      if (liste) { var m = ("," + liste + ",").match(new RegExp("," + i + "([aspi]),")); if (m) f = m[1]; }
      if (!f) f = repereDialogue(b.textContent);
      return f && actives.indexOf(f) >= 0 ? f : "";
    }
    var go3 = function () {
      var ar = document.getElementById("ar"); if (!ar) return;
      var marque = function () { ar.querySelectorAll(".w").forEach(function (b) { var f = famille(b); if (b.dataset.rp !== f) { if (b.dataset.rp) b.classList.remove("rp-" + b.dataset.rp); if (f) b.classList.add("rp-" + f); b.dataset.rp = f; } }); };
      ar.__rp = marque;
      new MutationObserver(marque).observe(ar, { childList: true }); marque();
      // légende : la fiche du mot dit de quel repère il s'agit
      var sb = document.getElementById("sb"); if (!sb) return;
      new MutationObserver(function () {
        if (sb.querySelector(".rpx")) return;
        var w = ar.querySelector(".w.on"), f = w && w.dataset.rp; if (!f) return;
        var x = FAM[f], d = document.createElement("div"); d.className = "rpx";
        d.innerHTML = '<i style="background:' + x.bg + '"></i><span>Repère : ' + x.fr + ' <span class="arx">' + x.ar + '</span></span>';
        sb.append(d);
      }).observe(sb, { childList: true });
    };
    if (document.getElementById("ar")) go3(); else document.addEventListener("DOMContentLoaded", go3);
  })();
  function rahman() {
    var x = verset(), c = document.getElementById("page");
    if (!c || !x || !x.w.some(function (w) { return estRahman(w.a); })) return;
    var z = document.createElement("div"); z.className = "coeurs"; z.setAttribute("aria-hidden","true");
    for (var k = 0; k < 6; k++) {
      var i = document.createElement("i"); i.textContent = "✧";
      i.style[k % 2 ? "right" : "left"] = "2px"; i.style.fontSize = "12px";
      i.style.animationDelay = (k * .18) + "s"; i.style.setProperty("--dx", "0px");
      z.appendChild(i);
    }
    c.appendChild(z); setTimeout(function () { z.remove(); }, 3400);
  }
  // Aide et sommaire du lecteur, sans quitter le verset.
  const libelle = (fr,ar) => document.documentElement.dataset.langue==="ar" ? ar : fr;
  const styleGuide=document.createElement("style");
  styleGuide.textContent=`
    #ligne #aide-lecture{flex:1 0 100%;min-height:44px;background:var(--bg);font:600 13px Literata,serif;color:var(--red)}
    @media(max-width:350px){
      #page{--pas-action:calc((100% - 12px) / 6)}
      #page :is(#retourner-verset,#repeter-sourate,#auto-lecture,#son,#partage,#coeur){
        width:min(42px,calc(var(--pas-action) - 4px));aspect-ratio:1;height:auto;bottom:12px
      }
      #page :is(#retourner-verset,#repeter-sourate){left:8px}
      #page #coeur{right:8px}
      #page #partage{right:calc(8px + var(--pas-action))}
      #page #son{right:calc(8px + 2 * var(--pas-action))}
      #page #auto-lecture{right:calc(8px + 3 * var(--pas-action))}
    }
    body:not(.dec)>a.home{display:none!important}
    #ligne .tg.maison{order:-3;flex:none;width:50px;padding:0;color:var(--red);touch-action:manipulation}
    #ligne .tg.vs{cursor:pointer;min-width:54px;font-family:inherit}
    #ligne .vs i::after{content:"";display:inline-block;margin-inline-start:5px;width:5px;height:5px;border:solid currentColor;border-width:0 1.5px 1.5px 0;transform:translateY(-2px) rotate(45deg)}
    #ligne .vs[aria-expanded=true] i::after{transform:rotate(225deg)}
    #infos-verset:not([hidden]){position:absolute;top:calc(100% + 8px);right:0;display:flex;flex-wrap:wrap;max-width:min(280px,calc(100vw - 28px));gap:8px;background:var(--card);padding:10px;border:1px solid var(--line);border-radius:16px;box-shadow:0 8px 28px #0006;cursor:default}
    #ligne #infos-verset .rp{display:inline-flex;min-width:54px}
    #ligne .maison svg{width:23px;height:23px}
    #ligne .tg.so i{white-space:nowrap}
    @media(max-width:465px){
      #ligne{gap:4px;left:8px;right:8px}
      #ligne .tg{min-width:39px;padding-inline:4px}
      #ligne .tg.so b{font-size:19px}
    }
    @media(max-width:365px){
      #ligne .tg.maison{width:42px;height:42px;align-self:center}
      #ligne .tg.so b{font-size:16px}
    }
    #ligne button.cz{cursor:pointer;direction:ltr;color:var(--red);font-family:Literata,serif}
    #ligne .cz span{display:flex;align-items:center;gap:4px}
    #ligne .cz .anneau{width:16px;height:16px;margin:0}
    #ligne .cz b{font-size:13px}
    #ligne .cz small{margin-top:4px;color:var(--ink);font-size:11px}
    @media(max-width:380px){
      #ligne .tg{padding-inline:4px;min-width:38px}
      #ligne .tg.so b{font-size:18px}
      #ligne .cz b{font-size:12px}
      #ligne .cz span{gap:2px}
    }
    @media(max-width:350px){

      #ligne{left:4px;right:4px;gap:2px}
      #ligne .tg{padding-inline:2px;min-width:33px}
      #ligne .tg.so b{font-size:16px}
      #ligne .tg.rp b,#ligne .tg.vs b{font-size:16px}
      #ligne .tg.cz b{font-size:12px}
    }
  `;
  document.head.append(styleGuide);
  function legende(d,ajouter){
      function repere(symbole,fr,ar,couleur){
        const ligne=ajouter(d,"div","","repere");
        const icone=ajouter(ligne,"span",symbole);
        icone.dir="rtl";
        if(couleur){
          icone.style.color="var(--"+couleur+")";
          ajouter(icone,"i","",couleur==="c-ordre"?"trait":"puce");
        }
        ajouter(ligne,"div",libelle(fr,ar));
        return icone;
      }
      ajouter(d,"h3",libelle("Signes de pause","علامات الوقف"));
      repere("ج","Tu peux t’arrêter ou continuer.","يجوز الوقف أو الوصل.");
      repere("م","Au-dessus de la ligne, marque un arrêt pour préserver le sens.","علامة الوقف اللازم فوق السطر.");
      repere("لا","Poursuis la lecture sans t’arrêter ici.","لا تقف هنا.");
      repere("صلى","Il est préférable de continuer.","الوصل أولى.");
      repere("قلى","Il est préférable de s’arrêter.","الوقف أولى.");
      repere("∴","Deux signes rapprochés permettent une pause à l’un ou à l’autre, jamais aux deux.","يجوز الوقف عند إحدى العلامتين دون الأخرى.");
      ajouter(d,"h3",libelle("Prononciation et repères","النطق والعلامات"));
      repere("نۢ ب","Le petit م associé au nûn ou au tanwîn devant ب indique l’iqlâb. Prononce un son m nasal, sans faire de pause.","الميم الصغيرة مع النون الساكنة أو التنوين قبل الباء تدل على الإقلاب مع الغنة.");
      repere("س","Comme signe de sakta, il indique une brève pause sans reprendre ton souffle.","علامة السكتة القصيرة من غير تنفس.");
      repere("۞","Début d’un quart de ḥizb.","بداية ربع حزب.");
      repere("","Verset de prosternation.","آية سجدة.").innerHTML='<i class="mihrab"></i>';
      ajouter(d,"h3",libelle("Repères du passage","علامات المقطع"));
      repere("تصحيح","Rectification : prévention d’une erreur ou correction explicite d’un manquement. Touche le repère pour découvrir l’attitude enseignée.","التصحيح: تحذير من خطأ أو عتاب صريح على تقصير. اضغط العلامة لقراءة التوجيه.");
      repere("نظير","Miroir ou parallèle : un autre verset fait écho à celui-ci. Touche le repère pour voir le lien et ouvrir l’autre verset.","نظير أو موازي: آية أخرى تُناظر هذه الآية. اضغط العلامة لقراءة وجه الصلة وفتح الآية الأخرى.");
      ajouter(d,"h3",libelle("Couleurs du lecteur","ألوان القراءة"));
      ajouter(d,"p",libelle("Les couleurs indiquent le thème ou la fonction de certains mots. Les signes de récitation ont leur propre couleur.","تدل الألوان على معنى بعض الكلمات أو وظيفتها، ولعلامات التلاوة لون خاص."));
      if(document.documentElement.classList.contains("sans-couleurs"))ajouter(d,"p",libelle("Les couleurs sont désactivées dans tes paramètres.","الألوان معطلة في إعداداتك."));
      repere("","Signes de lecture","علامات التلاوة","verset-pause");
      const noms={allah:"أسماء الله",personne:"نبي أو شخص مذكور",paradis:"الجنة والثواب",enfer:"النار والعقاب",jour:"اليوم الآخر",ordre:"أمر الله",connecteur:"أدوات الربط"};
      for(const [cle,item] of Object.entries(COULEURS)){
        repere("",item.nom,noms[cle],cle==="allah"?"verset-nom":item.var.slice(2));
      }
  }
  function guide(parties,depart=1){
    lecture.guide(parties ? {sourate:S,verset:V,depart,ouvrir:v=>{retirerLien();go(v-1)}} : {legende});
  }

  // ligne du haut (de droite à gauche) : ḥizb, juz’, sourate, verset
  var NOM = null;
  function ligne() {
    var L = document.getElementById("ligne"); if (!L || !S) return;
    if (NOM == null) { var sp = document.querySelector("header h1 span"); NOM = sp ? sp.textContent.trim() : ""; }
    var vn = document.getElementById("vn"), part = vn && (vn.textContent.match(/partie (\d+\/\d+)/) || [])[1];
    var h = "";
    try {
      var p = lecture.position(S, V), dj = p.debut && p.r % 8 === 0, dh = p.debut && !dj;
      h += '<span class="tg rp' + (dj ? " deb" : "") + '" title="Juz’ ' + p.j + '"><i>جزء</i><b>' + p.j + '</b></span>';
      h += '<span class="tg rp' + (dh ? " deb" : "") + '" title="Ḥizb ' + p.h + '"><i>حزب</i><b>' + p.h + '</b>' + (p.q ? '<s style="--q:' + p.q * 25 + '%"></s>' : "") + '</span>';
    } catch (e) {}
    const reperes=h;
    h="";
    const atlasCadre=!!self.CADRE&&new URLSearchParams(location.search).get("atlas")==="1";
    const echoCadre=!!self.CADRE&&new URLSearchParams(location.search).get("echo")==="1";
    const paraboleCadre=!!self.CADRE&&new URLSearchParams(location.search).get("parabole")==="1";
    const familleCadre=!!self.CADRE&&new URLSearchParams(location.search).get("famille")==="1";
    const accueil=atlasCadre?(new URLSearchParams(location.search).get("fil-accueil")==="1"?libelle("Retour au Fil d’or","العودة إلى الخيط الناظم"):libelle("Retour à l’Atlas","العودة إلى الأطلس")):echoCadre?libelle("Retour aux échos","العودة إلى الأصداء"):paraboleCadre?libelle("Retour à la parabole","العودة إلى المثل"):familleCadre?libelle("Retour à la famille de mots","العودة إلى الحقل الدلالي"):libelle("Accueil","الرئيسية");
    h += `<span class="tg so" lang="ar" dir="rtl"><i>سورة ${S}</i><b>${NOM}</b></span>
      <a class="tg maison" href="../" title="${accueil}" aria-label="${accueil}"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">${(atlasCadre||echoCadre||paraboleCadre||familleCadre)?'<path d="M19 12H5m7-7-7 7 7 7"/>':'<path d="M3 10 12 2l9 8v11h-6v-7H9v7H3Z"/>'}</svg></a>`;
    const info=libelle("Verset "+V+" · Juz’, Ḥizb et parties","الآية "+V+" · الجزء والحزب والمقاطع");
    h += `<button type="button" class="tg vs" aria-label="${info}" aria-controls="infos-verset" aria-expanded="false"><i>آية${part?" · "+part:""}</i><b>${V}</b></button>
      <div id="infos-verset" hidden>${reperes}`;
    const cz=lecture.coeurs(S);
    const nomCompteur=libelle("Voir toutes les transitions. Parties lues en entier","عرض جميع المقاطع. المقاطع المكتملة");
    h+=`<button type="button" class="tg cz" aria-haspopup="dialog" aria-label="${nomCompteur} · ${cz.k} / ${cz.t}"><span>${lecture.anneau(cz.k,cz.t)}<b>${cz.k}/${cz.t}</b></span><small>${libelle("Parties","المقاطع")}</small></button>`;
    h+=`<button type="button" id="aide-lecture" class="tg" aria-haspopup="dialog">${libelle("Légende","دليل العلامات")}</button>`;
    const focusRepere=["repere-passage","repere-parallele"].find(id=>document.activeElement?.id===id);
    reserverBadges(V);
    L.innerHTML = h+"</div>"+badgesVerset();
    if(focusRepere)L.querySelector("#"+focusRepere)?.focus({preventScroll:true});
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
    ctx.fillText("Traduction : M. Hamidullah (QuranEnc) · Le Coran mot à mot", W / 2, H - P);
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
    if (document.fonts && document.fonts.load) Promise.all([document.fonts.load('64px "Amiri Quran"', 'قرآن ۩'), document.fonts.load('38px Literata')]).then(fin, fin); else fin();
  }
  


  // La basmala non numérotée n'est plus affichée en tête des sourates.
  // Le verset 1 de la sourate Al-Fatiha reste intact dans les données du Coran.
  function numS() { var m = location.pathname.match(/(\\d{3})-[^\\/]*$/); return m ? +m[1] : S; }
  self.basmalaPour = function () {
    var o = document.getElementById("bsm");
    if (o) o.remove();
    return null;
  };
  function basmala() { self.basmalaPour(); }

  // ---- attestation de lecture et proposition (seulement si tous les versets de la sourate sont lus)
  function nonLus(s) { var n = (typeof D !== "undefined" && D.length) || 0, r = []; if (!self.lecture || !lecture.lu) return r; for (var v = 1; v <= n; v++) if (!lecture.lu(s, v)) r.push(v); return r; }
  function arN(x) { return String(x).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
  self.attestationSourate = function (s) {
    s = s || S; var r = nonLus(s);
    if (r.length) { alerte("Encore " + r.length + " verset" + (r.length > 1 ? "s" : "") + " à lire avant l'attestation (" + r.slice(0, 8).join(", ") + (r.length > 8 ? "…" : "") + ")."); return false; }
    var N2 = (self.NOMSS && NOMSS[s]) || ["Sourate " + s, ""];
    var url = location.origin + location.pathname.replace(/[^\/]*$/, "") + location.pathname.split("/").pop();
    var txt = "J'ai lu la sourate " + N2[0] + " (" + N2[1] + ") en entier. Je te propose de la lire à ton tour, verset par verset ! " + url;
    lecture.apercuAttestation({s,date:new Date(),gain:lecture.coeurs(s).t,versets:D.length},txt);
    return true;
  };
  function alerte(m) {
    var o = document.getElementById("attx"); if (o) o.remove();
    o = document.createElement("div"); o.id = "attx"; o.setAttribute("role", "status"); o.textContent = m; document.body.appendChild(o);
    o.onclick = function () { o.remove(); }; setTimeout(function () { if (o.parentNode) o.remove(); }, 4500);
  }
  self.boutonAttestation = function (s) {
    var r = nonLus(s || S), ok = !r.length;
    return '<button type="button" class="att' + (ok ? "" : " off") + '" data-att="' + (s || S) + '">Voir l’attestation <span class="arx">عرض الشهادة</span>' +
      (ok ? "" : '<small>Encore ' + r.length + ' verset' + (r.length > 1 ? "s" : "") + ' à lire · بقي ' + arN(r.length) + '</small>') + '</button>';
  };
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-att]"); if (!b) return;
    e.preventDefault(); e.stopPropagation(); self.attestationSourate(+b.dataset.att);
  }, true);

  // Le lecteur existant détermine la prochaine carte, y compris pour un verset découpé.
  function installerDefilement() {
    const ar = document.getElementById("ar");
    const suivant = document.getElementById("next");
    const carteLecture = document.getElementById("page");
    if (!ar || !carteLecture || !suivant || self.dialogueRepere || self.CADRE?.choix) return;
    const tesbih = self.tesbihLecture;
    const actif = () => { try { return Boolean(tesbih) || localStorage.getItem("defilement-adaptatif") === "oui"; } catch { return false; } };
    // Le bouton est toujours sur la carte, pour que le défilement se trouve sur chaque appareil
    // (le réglage est gardé par appareil) : réglage coupé = bouton ▶ en pause, le toucher l'allume.
    const bouton = document.createElement("button");
    bouton.id = "auto-lecture";
    bouton.type = "button";
    carteLecture.appendChild(bouton);
    let pause = tesbih ? !tesbih.session.defilement : !actif();
    let minuterie;
    const lire = cle => { try { return localStorage.getItem(cle); } catch { return null; } };
    const intelligent = () => lire("defilement-mode") !== "rapide";
    const boucle = () => (self.repetition ? self.repetition.reste() : 0) > 0;
    const auBout = () => passerelle ? false : tesbih ? tesbih.reste() === 0 : suivant.disabled || (suivant.classList.contains("fin") && !boucle());
    let mesures = [];
    try {
      mesures = JSON.parse(lire("defilement-mesures") || "[]")
        .filter(x => Number.isFinite(x) && x >= 0.2 && x <= 2).slice(-10);
    } catch {}
    // Compléter les premières observations par le rythme initial.
    const rythme = () => (mesures.reduce((a,b) => a+b, 0) +
      Math.max(0, 5-mesures.length)*0.6) / Math.max(5, mesures.length);
    let marge = Math.min(1, Math.max(0, Number(lire("defilement-marge")) || 0));
    function sauver() {
      try {
        localStorage.setItem("defilement-mesures", JSON.stringify(mesures));
        localStorage.setItem("defilement-marge", String(marge));
      } catch {}
    }
    let carte, debut = null, lu = 0, automatique = false, retourAuto = false;
    function mesurer() {
      if (debut !== null) lu += (performance.now()-debut)/1000;
      debut = null;
    }
    function avancer() {
      if (passerelle || tesbih || automatique || pause || bloque() || !intelligent() || auBout()) return;
      const n = ar.querySelectorAll("button.w").length;
      const temps = lu + (debut === null ? 0 : (performance.now()-debut)/1000);
      if (!n || temps < 1 || temps > 60) return;
      mesures = [...mesures, Math.min(2, Math.max(0.2, (temps-1)/n))].slice(-10);
      marge *= 0.8;
      sauver();
    }
    function reculer() {
      if (!passerelle && retourAuto && intelligent() && !bloque()) {
        marge = Math.min(1, marge + 0.12);
        sauver();
      }
      retourAuto = false;
    }
    suivant.addEventListener("click", avancer, true);
    document.getElementById("prev")?.addEventListener("click", reculer, true);
    document.addEventListener("keydown", e => {
      if (document.getElementById("classer")) return;
      if (e.key === "ArrowLeft") avancer();
      if (e.key === "ArrowRight") reculer();
    }, true);
    const flip = document.getElementById("flip");
    const traduction = () => !passerelle && flip?.classList.contains("inv") === true;
    const bloque = () => traduction() || (!passerelle && document.querySelector("#infos-verset:not([hidden]),#infos-sourate:not([hidden])")) || document.hidden || document.body.classList.contains("dec") ||
      document.querySelector("#sheet.open,#felic,#sajda,#bravo,#guide-lecture[open],#classer,#son[aria-pressed=true]");
    function programmer() {
      clearTimeout(minuterie);
      mesurer();
      const id = passerelle ? "partie-"+passerelle.debut+"-"+passerelle.index : document.getElementById("vn")?.textContent + "|" + ar.textContent;
      if (id !== carte) {
        carte = id;
        lu = 0;
        retourAuto = automatique;
        automatique = false;
      }
      const fin = auBout();
      bouton.disabled = fin || traduction();
      bouton.textContent = fin ? "■" : pause || traduction() ? "▶" : "Ⅱ";
      bouton.dataset.etat = fin ? "fin" : pause || traduction() ? "pause" : "marche";
      bouton.title = fin ? "Dernière carte" : traduction() ? "Défilement en pause sur la traduction" : pause ? "Reprendre le défilement" : "Mettre le défilement en pause";
      bouton.setAttribute("aria-label", bouton.title);
      if (pause || fin || bloque()) return;
      const mots = passerelle ? passerelle.mots : ar.querySelectorAll(tesbih ? ".tesbih-f .w" : "button.w").length;
      if (!mots) return;
      const vitesse = intelligent() ? rythme() + marge : 0.4;
      // Une transition est un texte continu. Ne pas modifier le rythme appris sur les mots arabes.
      const duree = passerelle ? Math.max(6, 3 + mots * (intelligent() ? Math.max(.32, Math.min(.8,vitesse*.65)) : .28)) : Math.max(2, 1 + mots * vitesse);
      const secondes = Math.max(0.35, duree - lu);
      debut = performance.now();
      minuterie = setTimeout(() => {
        if (pause || bloque() || !actif() || auBout()) return;
        automatique = true;
        if(!passerelle?.defiler(1))suivant.click();
        queueMicrotask(() => { automatique = false; });
      }, secondes * 1000);
    }
    const basculerDefilement = () => {
      if (auBout()) return false;
      pause = !pause;
      if (tesbih) tesbih.session.defilement = !pause;
      else if (!pause && !actif()) { try { localStorage.setItem("defilement-adaptatif", "oui"); } catch {} }
      programmer();
      return true;
    };
    bouton.onclick = e => { e.stopPropagation(); basculerDefilement(); };
    document.getElementById("coeur")?.addEventListener("pointerdown",()=>{clearTimeout(minuterie);mesurer()});
    for(const ev of ["pointerup","pointercancel"])document.getElementById("coeur")?.addEventListener(ev,()=>setTimeout(programmer,0));
    if (flip) new MutationObserver(programmer).observe(flip, { attributes: true, attributeFilter: ["class"] });
    new MutationObserver(programmer).observe(ar, { childList: true });
    const fiche = document.getElementById("sheet");
    if (fiche) new MutationObserver(programmer).observe(fiche, { attributes: true, attributeFilter: ["class"] });
    new MutationObserver(changements => {
      if (changements.some(changement => changement.target.id === "son")) programmer();
    }).observe(document.getElementById("page"), { subtree: true, attributes: true, attributeFilter: ["aria-pressed"] });
    new MutationObserver(changements => {
      for (const changement of changements) {
        const elements = [...changement.addedNodes, ...changement.removedNodes];
        if (elements.some(element => element.matches?.("#felic,#sajda,#bravo,#guide-lecture,#classer"))) {
          programmer();
          break;
        }
      }
    }).observe(document.body, { childList: true });
    document.addEventListener("infos-verset-change", programmer);
    document.addEventListener("transition-lecture-change", () => { debut = null; lu = 0; programmer(); });
    document.addEventListener("repetition-change", programmer);
    if (tesbih) document.addEventListener("tesbih-compte", () => { debut = null; lu = 0; programmer(); });
    document.addEventListener("visibilitychange", programmer);
    window.addEventListener("hashchange", programmer);
    window.addEventListener("pagehide", () => { mesurer(); clearTimeout(minuterie); });
    new MutationObserver(programmer).observe(document.body, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("pageshow", programmer);
    programmer();
  }
  document.addEventListener("DOMContentLoaded", () => queueMicrotask(installerDefilement));
  // ---- double toucher sur la carte = favori ; toucher simple = retourner (après un court délai)
  var laisse = false, minuteur = null;
  document.addEventListener("click", function (e) {
    if (laisse) return;
    var fl = e.target.closest && e.target.closest("#flip");
    if (!fl || e.target.closest(".w,.fw,button,a")) return;
    e.stopPropagation(); e.preventDefault();
    if (minuteur) { clearTimeout(minuteur); minuteur = null; if (!estFav()) basculer(); var g = document.createElement("div"); g.id = "gcoeur"; g.textContent = "★"; var old = document.getElementById("gcoeur"); if (old) old.remove(); document.getElementById("page").appendChild(g); setTimeout(function () { g.remove(); }, 900); return; }
    var cible = e.target;
    minuteur = setTimeout(function () { minuteur = null; laisse = true; cible.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true })); laisse = false; }, 260);
  }, true);
  // BEGIN PANNEAUX CONTEXTUELS COMMUNS
  // Un tiroir fermé ne doit être ni focalisable ni annoncé comme une fenêtre active.
  // Toucher le contenu ferme la fiche, comme avant (choix de Lamine, 2026-12-20),
  // sauf sur un lien, un bouton ou un champ ; la croix, le fond extérieur et Échap ferment aussi.
  document.addEventListener("DOMContentLoaded",()=>{
    const sh=document.getElementById("sheet"),sx=document.getElementById("sx");
    if(!sh||!sx)return;
    // Saba comporte un bouton d’explication supplémentaire : le sortir de la
    // face retournable et lui réserver son propre emplacement dans la rangée.
    const info=document.getElementById("infoVerset"),carte=document.getElementById("page");
    if(info&&carte){
      carte.append(info);
      const style=document.createElement("style");
      const r="#page:has(> #infoVerset:not([hidden]))";
      style.textContent=`
        ${r}{--saba-n:6;--saba-pas:calc((100% - 16px) / var(--saba-n))}
        ${r}:has(#lampe:not([hidden])),${r}:has(#atlas-verset:not([hidden])){--saba-n:7}
        ${r}:has(#lampe:not([hidden])):has(#atlas-verset:not([hidden])){--saba-n:8}
        ${r} :is(#retourner-verset,#repeter-sourate,#infoVerset,#lampe,#atlas-verset,#auto-lecture,#son,#partage,#coeur){
          width:min(42px,calc(var(--saba-pas) - 4px))!important;height:auto!important;aspect-ratio:1;bottom:12px!important
        }
        ${r} :is(#retourner-verset,#repeter-sourate){left:8px!important}
        ${r} #infoVerset{left:calc(8px + var(--saba-pas))!important;right:auto!important}
        ${r} #atlas-verset,${r} #lampe{left:calc(8px + 2 * var(--saba-pas))!important}
        ${r}:has(#atlas-verset:not([hidden])) #lampe{left:calc(8px + 3 * var(--saba-pas))!important}
        ${r} #coeur{right:8px!important}
        ${r} #partage{right:calc(8px + var(--saba-pas))!important}
        ${r} #son{right:calc(8px + 2 * var(--saba-pas))!important}
        ${r} #auto-lecture{right:calc(8px + 3 * var(--saba-pas))!important}
      `;
      document.head.append(style);
    }
    let ouvert=false,retour=null;
    const estOuvert=()=>sh.classList.contains("open");
    const mot=()=>!!sh.querySelector(".mov button[data-m]");
    const utilisable=b=>!!(b?.isConnected&&!b.disabled&&b.getClientRects().length&&!b.closest('[hidden],[inert],[aria-hidden="true"]'));
    function actualiserMot(){
      if(retour?.i!=null&&mot()){
        const b=document.querySelector("#ar .w.on");
        if(b)retour.i=b.dataset.i;
      }
    }
    function origine(){
      if(!retour)return null;
      if(retour.i!=null){
        const ar=document.querySelector('#ar .w[data-i="'+retour.i+'"]');
        const fr=document.querySelector('#fFr .fw[data-i="'+retour.i+'"]');
        return [retour.fr?fr:ar,retour.fr?ar:fr].find(utilisable);
      }
      return retour.id?document.getElementById(retour.id):retour.el;
    }
    function synchroniser(){
      const prochain=estOuvert();
      sh.inert=!prochain;
      sh.setAttribute("aria-hidden",String(!prochain));
      if(prochain&&!ouvert&&!sh.contains(document.activeElement))sx.focus({preventScroll:true});
      if(!prochain&&ouvert){
        const actif=document.activeElement,cible=origine();
        // Les retours explicites de l’Atlas et des repères ont priorité.
        if(utilisable(cible)&&(!actif||actif===document.body||sh.contains(actif)))cible.focus({preventScroll:true});
        retour=null;
      }
      ouvert=prochain;
    }
    synchroniser();
    new MutationObserver(synchroniser).observe(sh,{attributes:true,attributeFilter:["class"]});
    document.addEventListener("click",e=>{
      if(estOuvert()){actualiserMot();return}
      const b=e.target.closest?.("#ar .w,#fFr .fw,#go,#lampe,#repere-passage,#repere-parallele,#atlas-verset,#infoVerset,.expression-marker");
      if(!b){retour=null;return}
      retour=b.matches(".w,.fw")?{i:b.dataset.i,fr:b.matches(".fw")}:{id:b.id,el:b};
    },true);
    document.addEventListener("keydown",e=>{
      if(!estOuvert()||document.querySelector("dialog[open]"))return;
      if(e.key==="Escape"){actualiserMot();return}
      // Les flèches restent utiles aux mots, mais ne changent jamais de verset depuis une autre fiche.
      if(["ArrowLeft","ArrowRight"].includes(e.key)&&(!mot()||e.target.closest?.("input,textarea,select,[contenteditable=true]"))){
        e.stopImmediatePropagation();return;
      }
      if(e.key==="Tab"){
        const c=[...sh.querySelectorAll('button,a[href],input,select,textarea,summary,iframe,[tabindex]')].filter(b=>b.tabIndex>=0&&utilisable(b));
        if(!c.length)return;
        const premier=c[0],dernier=c[c.length-1],a=document.activeElement;
        if(!sh.contains(a)||(e.shiftKey?a===premier:a===dernier)){
          e.preventDefault();(e.shiftKey?dernier:premier).focus();
        }
      }
    },true);
    sh.addEventListener("click",e=>{
      if(!estOuvert()||e.target.closest("a,button,summary,input,select,textarea,label,.echos-coraniques,.contrastes-coraniques,#atlas-tiroir"))return;
      if(getSelection&&String(getSelection()).trim())return;
      actualiserMot();sx.click();
    });
  });
  // END PANNEAUX CONTEXTUELS COMMUNS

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
    o.innerHTML = '<div><span style="font-size:40px">🎉</span><b>Bravo ! <span class="arx">أحسنت</span></b><p>Tu as terminé ' + nom.replace(/^Sourate\s*/, "la sourate ").replace(/</g, "&lt;") + '.</p>' + self.boutonAttestation(S) + '<button id="bvre">↻ Relire depuis le début <span class="arx">إعادة القراءة من البداية</span></button><button id="bvok">Retour aux sourates</button><button class="s" id="bvst">Rester ici</button></div>';
    document.body.appendChild(o);
    setTimeout(function () { o.style.opacity = 1; }, 1900);
    document.getElementById("bvok").onclick = function () { location.href = "../"; };
    document.getElementById("bvre").onclick = function () { o.remove(); f.remove(); if (typeof self.go === "function") self.go(0); else { try { localStorage.setItem("s" + S + "-v", 1); } catch (e) {} location.reload(); } };
    document.getElementById("bvst").onclick = function () { o.remove(); f.remove(); };
    setTimeout(function () { if (f.parentNode) f.remove(); }, 6000);
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("#next.fin");
    if (b) { e.preventDefault(); e.stopPropagation(); if (self.repetition && self.repetition.boucler()) return; if (self.lecture && lecture.terminerSourate && lecture.terminerSourate(S)) return; fete(); }
  }, true);

  // ---- balayer
  document.addEventListener("DOMContentLoaded", function () {
    var c = document.getElementById("page");
    if (!c) return;
    var b = document.createElement("button"); b.id = "coeur"; b.type = "button"; b.innerHTML = CoranUI.favoris(); b.setAttribute("aria-label",CoranUI.lib("Ajouter aux favoris","إضافة إلى المفضلة"));
    b.addEventListener("click", function (e) { e.stopPropagation(); basculer(); });
    b.addEventListener("classer-verset",()=>{
      const x=D.find(y=>y.n===V);
      if(x)Classement.ouvrir({s:S,v:V,a:x.w.map(w=>w.a).join(" "),fr:x.fr});
    });
    c.appendChild(b); majCoeur();
    var pg = document.createElement("button"); pg.id = "partage"; pg.type = "button"; pg.title = "Partager le verset"; pg.setAttribute("aria-label", "Partager le verset");
    pg.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v13"/><path d="m7 8 5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>';
    pg.addEventListener("click", function (e) { e.stopPropagation(); partager(); });
    c.appendChild(pg);
    var sn = document.createElement("button"); sn.id = "son"; sn.type = "button"; sn.title = "Écouter le verset"; sn.setAttribute("aria-label", "Écouter le verset"); sn.setAttribute("aria-pressed", "false");
    var IC = { off: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>', on: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>' };
    sn.innerHTML = IC.off;
    var proxy = { setAttribute: function (k, v) { sn.setAttribute(k, v); sn.innerHTML = String(v) === "true" ? IC.on : IC.off; }, set textContent(x) {} };
    sn.addEventListener("click", function (e) { e.stopPropagation(); if (self.lecture && S) lecture.ecouter(S, V, proxy); });
    c.appendChild(sn);
    const at=document.createElement("button");at.id="atlas-verset";at.type="button";at.hidden=true;at.dataset.sansSwipe="";
    at.setAttribute("aria-haspopup","dialog");at.setAttribute("aria-controls","sheet");at.setAttribute("aria-expanded","false");
    at.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 12 5 5m7 7 7-7m-7 7-7 7m7-7 7 7"/><circle cx="12" cy="12" r="3" fill="var(--card)"/><circle cx="5" cy="5" r="2.5" fill="var(--card)"/><circle cx="19" cy="5" r="2.5" fill="var(--card)"/><circle cx="5" cy="19" r="2.5" fill="var(--card)"/><circle cx="19" cy="19" r="2.5" fill="var(--card)"/></svg>';
    at.addEventListener("click",e=>{e.stopPropagation();ouvrirAtlas()});c.appendChild(at);initialiserExpressions();
    var lp = document.createElement("button"); lp.id = "lampe"; lp.type = "button"; lp.hidden = true; lp.title = "Perspective du verset"; lp.setAttribute("aria-label", "Perspective du verset");
    lp.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V17h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2z"/></svg>';
    lp.addEventListener("click", function (e) { e.stopPropagation(); ouvrirPerspective(); });
    c.appendChild(lp); majLampe();
    var lg = document.createElement("div"); lg.id = "ligne"; c.appendChild(lg); ligne();
    function afficherInfos(ouvert){
      const panneau=lg.querySelector("#infos-verset");
      if(!panneau || panneau.hidden===!ouvert)return;
      panneau.hidden=!ouvert;
      lg.querySelector(".vs").setAttribute("aria-expanded",String(ouvert));
      document.dispatchEvent(new Event("infos-verset-change"));
    }
    document.addEventListener("click",e=>{
      if(!lg.contains(e.target))afficherInfos(false);
    },true);
    document.addEventListener("keydown",e=>{
      if((e.key==="ArrowLeft"||e.key==="ArrowRight")&&document.querySelector("#sheet.open :is(#repere-detail,#atlas-tiroir)")){e.preventDefault();e.stopImmediatePropagation();return;}
      if(e.key==="Escape" && lg.querySelector("#infos-verset:not([hidden])")){
        afficherInfos(false);
        lg.querySelector(".vs").focus();
        e.stopPropagation();
      }
    },true);
    lg.addEventListener("click", function (e) {
      e.stopPropagation();
      if(e.target.closest(".maison"))return;
      e.preventDefault();
      if(e.target.closest("#repere-passage")){afficherInfos(false);ouvrirRepere();return;}
      if(e.target.closest("#repere-parallele")){afficherInfos(false);ouvrirParallele();return;}
      if(e.target.closest(".vs")){afficherInfos(lg.querySelector("#infos-verset").hidden);return}
      if(e.target.closest(".cz")){
        afficherInfos(false);
        lg.querySelector(".cz").focus({preventScroll:true});
        guide(true);
        return;
      }
      if(e.target.closest("#aide-lecture")){afficherInfos(false);lg.querySelector(".vs").focus({preventScroll:true});guide(false);return;}
      if(e.target.closest("#infos-verset"))return;
      afficherInfos(false);
      var f = document.querySelector('#flip .face[aria-hidden="false"]') || document.getElementById("fAr") || document.getElementById("flip"); if (f) f.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true })); });
    // Pas de réduction automatique : conserver la taille de lecture choisie.
    // Si aucun arrêt admissible ne permet de tenir sur une carte, le texte défile.
    var arE = document.getElementById("ar");
    var vn = document.getElementById("vn"); if (vn && self.MutationObserver) new MutationObserver(ligne).observe(vn, { childList: true, characterData: true, subtree: true });
    for(const id of ["prev","next","go"])document.getElementById(id)?.addEventListener("click",()=>{fermerRepere(false);fermerAtlas(false)},true);
    document.addEventListener("transition-lecture-change",()=>{if(passerelle)fermerAtlas(false);majAtlas()});
    const faceRepere=document.getElementById('flip');
    if(faceRepere){
      let langueFace=faceRepere.classList.contains("inv");
      new MutationObserver(()=>{const inv=faceRepere.classList.contains("inv");if(inv!==langueFace){langueFace=inv;fermerRepere(false);fermerAtlas(false);programmerExpressions()}}).observe(faceRepere,{attributes:true,attributeFilter:['class']});
    }
    // Les fermetures natives (croix, fond, Échap, geste du tiroir) synchronisent le repère.
    const tiroirRepere=document.getElementById("sheet");
    if(tiroirRepere)new MutationObserver(()=>{
      if(tiroirRepere.classList.contains("open"))return;
      if(tiroirRepere.querySelector("#atlas-tiroir"))fermerAtlas(true);
      const detail=tiroirRepere.querySelector("#repere-detail");
      if(!detail)return;
      detail.remove();
      const b=boutonDuRepere(detail);
      if(b){b.setAttribute("aria-expanded","false");b.focus({preventScroll:true});}
    }).observe(tiroirRepere,{attributes:true,attributeFilter:["class"]});
    var taille = function () {
      const h=dispo(false).h;
      c.style.setProperty("--hc", Math.max(260,h) + "px");
      dimensionnerTransition(c,h);
    };
    taille(); addEventListener("resize", taille); window.addEventListener("pageshow", taille);
    window.visualViewport?.addEventListener("resize",taille);
    document.fonts?.addEventListener("loadingdone",taille);
    const barreLecture=document.querySelector("nav.bar");
    if(barreLecture && typeof ResizeObserver!=="undefined")new ResizeObserver(taille).observe(barreLecture);
    // Le premier render inline peut intervenir avant le chargement des polices.
    // Refaire ce rendu (et non go(cur), cur étant local à la page de sourate)
    // avant d'afficher ou de rendre interactive la carte.
    var finiMesure = false;
    function afficherLecture() {
      if (finiMesure) return;
      finiMesure = true; self.mesureLecturePrete = true;
      try {
        taille();
        if (self.CADRE && /[?&]fin=1(?:&|$)/.test(location.search) && typeof go === "function") go(CADRE.v - 1, undefined, 99);
        else if (typeof render === "function" && !self.tesbihLecture && !passerelle) render();
      } finally { document.documentElement.classList.remove("lecture-mesure-initiale"); }
    }
    if (document.fonts && arE) {
      // Charger explicitement les fontes utilisées, même si la face française est visible.
      var arabe = (arE.textContent || "") + " القرآن بسم الله ﴿١٢٣٤٥٦٧٨٩٠﴾ ۖ ۗ ۚ ۛ ۘ ۙ";
      Promise.allSettled([
        document.fonts.load('400 36px "Amiri Quran"', arabe),
        document.fonts.load('400 36px Amiri', arabe),
        document.fonts.load('400 16px Literata', "Touche un mot pour l’expliquer")
      ]).then(function () { return document.fonts.ready; }).then(afficherLecture, afficherLecture);
      // Hors ligne ou en cas de police indisponible, ne jamais bloquer la lecture.
      setTimeout(afficherLecture, 2000);
    } else afficherLecture();
    navigationCarte(c,delta=>{
      if(passerelle?.defiler(delta))return true;
      // Synchroniser le vrai état des répétitions avant le contrôle commun de fin.
      if(self.tesbihLecture)self.CADRE?.bornes?.();
      const btn=document.getElementById(delta>0?"next":"prev");
      // Le geste ne valide jamais la fin d’une sourate ni d’un parcours.
      if(!btn||btn.disabled||btn.classList.contains("fin"))return false;
      btn.click();return true;
    },()=>!document.body.classList.contains("dec")&&!document.querySelector("#sheet.open,#classer[open],#guide-lecture[open],#sajda,#bravo,#felic,dialog[open],#infos-verset:not([hidden])"),{clavier:"document",animer:!self.CADRE?.choix});

  });
})();
