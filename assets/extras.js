/* Carte d'une sourate affichée dans un autre écran (ex. Thèmes > Lire en cartes) : page ouverte avec ?cadre=1&v=N.
   Même carte que dans la sourate ; la page qui l'accueille garde sa propre navigation et la position de lecture de la sourate n'est pas touchée. */
(function () {
  if (!/[?&]cadre=1(&|$)/.test(location.search) || parent === self) return;
  var hote = parent, v0 = +new URLSearchParams(location.search).get("v") || 1;
  self.CADRE = { v: v0 };
  document.documentElement.classList.add("cadre");
  // la position (sNNN-v) et les versets vus de la sourate restent ceux de la vraie lecture
  var SP = Storage.prototype, lireCle = SP.getItem, ecrireCle = SP.setItem, cle = /^s\d+-(v|seen)$/;
  SP.getItem = function (k) { if (this === localStorage && cle.test(k)) return /-v$/.test(k) ? String(CADRE.v) : null; return lireCle.apply(this, arguments); };
  SP.setItem = function (k) { if (this === localStorage && cle.test(k)) return; return ecrireCle.apply(this, arguments); };
  // comme avant dans les thèmes : regarder une carte ne compte pas comme une lecture de la sourate
  if (self.lecture) {
    lecture.vu = function () {};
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
  function etat() { return (hote.cadreEtat && hote.cadreEtat()) || {}; }
  // Précédent / Suivant (boutons, balayage, défilement) : les parties d'un long verset restent ici, le verset d'à côté vient de la page hôte
  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest("#next,#prev,#go,.maison");
    if (!t) return;
    if (t.classList.contains("maison")) { if (etat().fermer) { e.preventDefault(); e.stopImmediatePropagation(); hote.cadreFermer(); } return; }
    if (t.id === "go") { e.preventDefault(); e.stopImmediatePropagation(); return; }
    var vn = document.getElementById("vn"), p = vn && vn.textContent.match(/partie (\d+)\/(\d+)/);
    var k = p ? +p[1] : 1, n = p ? +p[2] : 1, suivant = t.id === "next";
    if (suivant ? k < n : k > 1) return;
    e.preventDefault(); e.stopImmediatePropagation();
    hote.cadreAller && hote.cadreAller(suivant ? 1 : -1);
  }, true);
  // fin de sourate ≠ fin du parcours : « Suivant » reste actif tant que la page hôte a une carte après
  function bornes() {
    var nx = document.getElementById("next"), pv = document.getElementById("prev"), e = etat();
    var p = vnPartie(), finVerset = p[0] >= p[1];
    if (nx && finVerset) {
      var fin = !!(e.dernier && e.fermer), txt = fin ? "Terminer" : "Suivant ›";
      if (nx.classList.contains("fin") !== fin) nx.classList.toggle("fin", fin);
      if (nx.textContent !== txt) nx.textContent = txt;
      var off = !!(e.dernier && !e.fermer); if (nx.disabled !== off) nx.disabled = off;
    }
    if (pv && pv.disabled && !e.premier) pv.disabled = false;
    var go = document.getElementById("go"); if (go && e.pos && go.textContent !== e.pos) go.textContent = e.pos;
  }
  function vnPartie() { var vn = document.getElementById("vn"), p = vn && vn.textContent.match(/partie (\d+)\/(\d+)/); return p ? [+p[1], +p[2]] : [1, 1]; }
  self.CADRE.bornes = bornes;
  document.addEventListener("DOMContentLoaded", function () {
    ["next", "prev", "go"].forEach(function (id) { var b = document.getElementById(id); if (b) new MutationObserver(bornes).observe(b, { attributes: true, childList: true, attributeFilter: ["class", "disabled"] }); });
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
  const sourceLiens = new URL("transitions.js?v=thematique1", document.currentScript.src).href;
  const sourceEtude = new URL("fiches-etude.js?v=thematique1", document.currentScript.src).href;
  let reperesFr, ouvertureVue = false;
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
    const pret = () => {if(self.transitionsLecture && (liensAr || self.transitionsEtude)){reperesFr=undefined;programmerEntree();navigationLien()}};
    const charger=(nom,src,disponible)=>{
      if(disponible || document.querySelector('script[data-liens-lecture="'+nom+'"]'))return;
      const script=document.createElement("script");
      script.dataset.liensLecture=nom;
      script.src=src;script.onload=pret;script.onerror=()=>script.remove();
      document.head.append(script);
    };
    charger("themes",sourceLiens,self.transitionsLecture);
    if(!liensAr)charger("etude",sourceEtude,self.transitionsEtude);
    pret();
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
    if(!a)return;
    const precedent=Object.entries(lignes).find(([,r])=>r[4]===Number(v)-1);
    const personnalise=self.titresTransitions?.[S+":"+v];
    const parties=self.PARTIESV?.[S] || [];
    if (!liensAr) {
      if (!reperesFr && self.transitionsEtude) reperesFr=self.transitionsEtude(Number(S));
      const fr=reperesFr?.[v];
      if(!fr||fr.fin!==a[4])return;
      return {...fr, avant:fr.rappel||fr.avant, debutAvant:precedent?.[0],
        liaison:precedent?a[0]:"", titreLiaison:personnalise?.[0],
        observation:fr.observation||fr.blocs[0]};
    }
    const theme=parties.find(r=>r[0]===Number(v))?.[3]||a[3];
    const avant=precedent&&(parties.find(r=>r[0]===Number(precedent[0]))?.[3]||precedent[1][3]);
    return {titre:Number(v)===1?theme:a[3],fin:a[4],numero:a[5],total:a[6],avant,
      debutAvant:precedent?.[0],liaison:precedent?a[1]:"",titreLiaison:personnalise?.[1],
      observation:self.observationsLecture?.[S]?.[v]||"",blocs:[]};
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
    el.dir=ar?"rtl":"ltr";
    el.lang=ar?"ar":"fr";
    el.setAttribute("aria-live","polite");
    el.setAttribute("aria-label",tr("Transition thématique","صلة المقاطع"));
    el.innerHTML=`<style>
     #page.avec-lien>#flip{position:absolute;inset:0 0 auto;visibility:hidden;pointer-events:none;overflow:hidden;height:1px}
     #page.avec-lien>:not(#flip,#transition-lecture,#ligne,#auto-lecture),#page.avec-lien #ligne>:not(.maison,.so){display:none!important}
     #page.avec-lien #ligne{justify-content:space-between;pointer-events:none}
     #page.avec-lien #ligne .maison{pointer-events:auto}
     #page.avec-lien #auto-lecture{left:50%;right:auto;transform:translateX(-50%)}
     #transition-lecture{--or:color-mix(in srgb,#c49b42 60%,var(--ink));box-sizing:border-box;display:flex;flex-direction:column;min-height:var(--hc,calc(100dvh - 110px));border:1px solid color-mix(in srgb,#cdab59 50%,var(--line));border-radius:18px;background:linear-gradient(145deg,#d3aa481c,transparent 50%,#d3aa4810),var(--card);color:var(--ink);padding:74px clamp(18px,5vw,36px) 58px;line-height:1.65;overflow-wrap:anywhere}
     #transition-lecture .fil{display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:.86rem;font-weight:600;color:var(--red)}
     #transition-lecture .piste{margin:10px 0 0;height:3px;border-radius:4px;background:var(--line)}
     #transition-lecture .piste i{display:block;height:100%;background:var(--or);border-radius:inherit}
     #transition-lecture .vues-transition{flex:1;display:flex;flex-direction:column;justify-content:center;min-height:0;padding-block:32px}
     #transition-lecture .vue-transition{text-align:center;max-width:38rem;width:100%;margin-inline:auto}
     #transition-lecture .vue-transition[hidden]{display:none!important}
     #transition-lecture .vue-transition small{display:block;color:var(--red);font-weight:600;font-size:.85rem;letter-spacing:.01em;margin-bottom:14px}
     #transition-lecture .vue-transition .ref-avant{display:block;color:var(--mut);font-size:.8rem;margin:0 0 16px}
     #transition-lecture .vue-transition h2{font-size:clamp(23px,5.8vw,32px);line-height:1.35;margin:0 0 18px;font-weight:650;color:var(--ink)}
     #transition-lecture .vue-transition p{font-size:clamp(18px,2.5vh,22px);line-height:1.65;margin:0;white-space:normal}
     #transition-lecture .vue-transition h2:last-child{margin-bottom:0}
     #transition-lecture .onglets-transition{display:flex;gap:4px;padding:4px;border:1px solid var(--line);border-radius:14px;background:color-mix(in srgb,var(--card) 91%,var(--or));margin-inline:auto;width:min(100%,420px)}
     #transition-lecture .onglets-transition button{flex:1;min-width:0;min-height:44px;border:0;border-radius:10px;background:transparent;color:var(--mut);font:600 13px/1.25 Literata,serif;cursor:pointer;padding:6px 3px}
     #transition-lecture .onglets-transition button[aria-pressed=true]{background:var(--card);color:var(--red);box-shadow:0 1px 4px #0002}
     #transition-lecture .onglets-transition button:focus-visible{outline:2px solid var(--or);outline-offset:-2px}
     #transition-lecture .onglets-transition[hidden]{display:none}
     #transition-lecture[lang=ar] .vue-transition{font-family:Amiri,serif}
     #transition-lecture[lang=ar] .vue-transition p{font-size:clamp(22px,3vh,28px)}
     #transition-lecture[lang=ar] .vue-transition h2{font-size:clamp(28px,6vw,36px)}
     #transition-lecture[lang=ar] .onglets-transition button{font:700 17px/1.25 Amiri,serif}
     @media(max-height:700px){#transition-lecture{padding-bottom:42px}#transition-lecture .vues-transition{padding-block:20px}}
     body.lecture-lien nav.bar #go,body.lecture-lien nav.bar #next{font-size:0!important}
     body.lecture-lien nav.bar #next:after{content:attr(data-suite);font:600 15px Literata,serif}
     body.lecture-lien nav.bar #go:after{content:attr(data-partie);font:600 15px Literata,serif}
     @media(max-height:700px){#transition-lecture{line-height:1.42}}
    </style><div class="fil"><span></span><bdi dir="ltr"></bdi></div><div class="piste"><i></i></div><div class="vues-transition"></div><div class="onglets-transition" role="group" data-sans-swipe></div>`;
    el.querySelector(".fil span").textContent=tr("Partie ","المقطع ")+lien.numero+" / "+lien.total;
    el.querySelector("bdi").textContent=S+":"+debut+(lien.fin>debut?"–"+lien.fin:"");
    el.querySelector(".piste i").style.width=100*lien.numero/lien.total+"%";
    const texte=(parent,tag,value,cls)=>{
      const n=document.createElement(tag);if(cls)n.className=cls;n.textContent=value;parent.append(n);return n;
    };
    const vues=el.querySelector(".vues-transition"), onglets=el.querySelector(".onglets-transition");
    onglets.setAttribute("aria-label",tr("Rubriques de la transition","أقسام المقطع"));
    const rubriques=[];
    function rubrique(court,label,titre,contenu,ref){
      const bloc=document.createElement("div");bloc.className="vue-transition";
      bloc.id="vue-transition-"+rubriques.length;
      texte(bloc,"small",label);
      if(ref){const b=texte(bloc,"bdi",ref,"ref-avant");b.dir="ltr"}
      if(titre)texte(bloc,"h2",titre);
      if(contenu)texte(bloc,"p",contenu);
      const btn=texte(onglets,"button",court);btn.type="button";btn.setAttribute("aria-label",label);
      btn.setAttribute("aria-controls",bloc.id);
      const i=rubriques.length;
      btn.addEventListener("click",()=>afficher(i));
      rubriques.push({bloc,btn,mots:[titre,contenu].filter(Boolean).join(" ").trim().split(/\s+/).length});
      vues.append(bloc);
    }
    if(lien.avant && lien.liaison){
      const ref=S+":"+lien.debutAvant+(Number(lien.debutAvant)===debut-1?"":"–"+(debut-1));
      rubrique(tr("Avant","السابق"),sens===1?tr("Ce que tu viens de lire","ما قرأته للتو"):tr("Partie précédente","المقطع السابق"),"",lien.avant,ref);
      rubrique(tr("À venir","التالي"),tr("Ce que tu vas lire","ما ستقرؤه"),lien.titreLiaison||lien.titre,lien.liaison);
    }else{
      rubrique(tr("À venir","التالي"),tr("Ce que tu vas lire","ما ستقرؤه"),lien.titre,lien.observation);
    }
    if(lien.avant && lien.liaison){
      rubrique(tr("Observer","تأمّل"),tr("À observer pendant la lecture","ما تتأمله أثناء القراءة"),lien.titreLiaison||!lien.observation?lien.titre:"",lien.observation);
    }
    onglets.hidden=rubriques.length===1;
    let index=0;
    function afficher(i,notifier=true){
      if(i<0||i>=rubriques.length)return false;
      if(i===index&&notifier)return true;
      index=i;
      rubriques.forEach(({bloc,btn},j)=>{bloc.hidden=j!==i;btn.setAttribute("aria-pressed",String(j===i))});
      if(passerelle?.element===el){passerelle.index=i;passerelle.mots=rubriques[i].mots;if(notifier)signalLien()}
      return true;
    }
    passerelle={element:el,debut,sens,index:0,mots:rubriques[0].mots,defiler:d=>afficher(index+d)};
    afficher(sens===-1?rubriques.length-1:0,false);
    ouvertureVue=true;
    self.lecture?.stop?.();
    document.getElementById("next").dataset.suite=tr("Suivant ›","التالي");
    document.getElementById("go").dataset.partie=lien.numero+" / "+lien.total;
    document.getElementById("next").setAttribute("aria-label",tr("Lire le verset ","اقرأ الآية ")+debut);
    document.getElementById("go").setAttribute("aria-label",tr("Aller au verset","الذهاب إلى آية"));
    page.append(el);
    page.classList.add("avec-lien");
    document.body.classList.add("lecture-lien");
    navigationLien();
    window.scrollTo({top:0});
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
    if(b.id==="go"){retirerLien();return}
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
    "#coeur[aria-pressed=true]{color:#d6264b;border-color:#d6264b}" +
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
  function majLampe() {
    var b = document.getElementById("lampe"); if (!b) return;
    b.hidden = !(S && self.PERSPECTIVE && self.PERSPECTIVE[S + ":" + V]);
  }
  function ouvrirPerspective() {
    var h = self.perspectiveHTML && self.perspectiveHTML(S, V); if (!h) return;
    var sb = document.getElementById("sb"), sh = document.getElementById("sheet"), sc = document.getElementById("scrim"); if (!sb || !sh) return;
    sb.innerHTML = h; sh.classList.add("open"); if (sc) sc.classList.add("open"); sh.scrollTop = 0;
    var x = document.getElementById("sx"); if (x) x.focus({ preventScroll: true });
  }
  // Repères éditoriaux par références, indépendants du découpage et des mots.
  // Pilote Al-Baqara : les paraboles reprennent les bornes de la galerie ; les signes et miracles
  // sont des catégories de lecture, pas une classification théologique exhaustive.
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
      [2,5,"signe","La victoire romaine annoncée","البشارة بغلبة الروم","Après avoir mentionné la défaite des Romains, le texte annonce leur victoire dans quelques années.","بعد ذكر هزيمة الروم يخبر النص بأنهم سيغلبون في بضع سنين."],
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
      [27,27,"signe","La vision de l’entrée au sanctuaire","صدق رؤيا دخول المسجد الحرام","Le verset confirme la vision du Messager concernant l’entrée en sécurité dans la Mosquée sacrée.","يؤكد النص صدق رؤيا الرسول بدخول المسجد الحرام آمنين."],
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
  const parabolesGalerie = new Set(["2-17","2-19","2-26","2-171","2-261","2-264","2-265","2-266","3-117","7-175","10-24","13-17","14-18","14-24","14-26","16-75","16-76","16-112","18-32","18-45","22-73","24-35","24-39","24-40","29-41","39-29","48-29","57-20","59-16","62-5","66-10","66-11"]);
  const typePassage = {
    parabole:["Parabole","مثل","<path d='M12 8v13M3 5h5a4 4 0 0 1 4 3 4 4 0 0 1 4-3h5v14h-5a4 4 0 0 0-4 2 4 4 0 0 0-4-2H3Z'/>"],
    miracle:["Miracle","معجزة","<path d='M12 2v4m0 12v4M2 12h4m12 0h4M5 5l3 3m8 8 3 3M5 19l3-3m8-8 3-3'/><path d='M12 8l1.3 2.7L16 12l-2.7 1.3L12 16l-1.3-2.7L8 12l2.7-1.3z'/>"],
    signe:["Signe","آية","<circle cx='12' cy='12' r='8'/><path d='m9 12 2 2 4-5'/>"]
  };
  function passageEtiquette(){
    if(self.tesbihLecture || self.dialogueRepere)return null;
    return (passagesEtiquetes[Number(S)]||[]).find(p=>Number(V)>=p[0]&&Number(V)<=p[1])||null;
  }
  function langueRepere(){return document.documentElement.dataset.langue==="ar"}
  function texteRepere(fr,ar){return langueRepere()?ar:fr}
  function boutonPassage(){
    const p=passageEtiquette(); if(!p)return "";
    const t=typePassage[p[2]], n=p[1]-p[0]+1, pos=Number(V)-p[0]+1;
    const nom=texteRepere(t[0],t[1]), titre=texteRepere(p[3],p[4]);
    const ouvert=!!document.querySelector("#sheet.open #repere-detail");
    return '<button type="button" id="repere-passage" class="repere-'+p[2]+'" aria-expanded="'+ouvert+'" aria-haspopup="dialog" aria-controls="sheet" aria-label="'+nom+' · '+titre+(n>1?' · '+pos+'/'+n:'')+'"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+t[2]+'</svg><span>'+nom+(!langueRepere()?'<small dir="ltr">'+t[1]+(n>1?' · '+pos+'/'+n:'')+'</small>':n>1?'<small dir="ltr">'+pos+'/'+n+'</small>':'')+'</span></button>';
  }
  // Le même tiroir, le même fond et le même bouton Fermer que pour une fiche de mot.
  function fermerRepere(retour){
    const detail=document.querySelector("#sheet.open #repere-detail");
    if(!detail)return;
    document.getElementById("sheet").classList.remove("open");
    document.getElementById("scrim")?.classList.remove("open");
    // Ne pas toucher au contenu d'une fiche de mot ou de perspective.
    detail.remove();
    const b=document.getElementById("repere-passage");
    if(b){b.setAttribute("aria-expanded","false");if(retour)b.focus({preventScroll:true});}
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
    ajouter("p",texteRepere(p[5],p[6]),"repere-sens");
    // Les paraboles détaillées conservent une seule destination éditoriale, dans la galerie.
    if(p[2]==="parabole"&&parabolesGalerie.has(S+"-"+p[0])&&!self.CADRE&&self===top){
      const a=ajouter("a",texteRepere("Explorer la parabole ›","استكشف المثل"),"repere-suite");
      a.href="../paraboles.html?lecture#"+S+"-"+p[0];
    }
    sb.replaceChildren(d);
    sh.classList.add("open");sc.classList.add("open");sh.scrollTop=0;
    b.setAttribute("aria-expanded","true");
    document.getElementById("sx")?.focus({preventScroll:true});
  }
  const repereCss=document.createElement("style");
  repereCss.textContent=`
    :is(#page,#sheet) .repere-parabole{--repere-accent:var(--or,light-dark(#805800,#e1bc65))}
    :is(#page,#sheet) :is(.repere-miracle,.repere-signe){--repere-accent:light-dark(#17674e,#81d4b3)}
    #ligne:has(#repere-passage){flex-wrap:nowrap}
    #ligne #repere-passage{order:0;margin-right:auto;align-self:center;display:inline-flex;align-items:center;justify-content:center;gap:4px;direction:ltr;min-width:44px;min-height:44px;max-width:108px;padding:3px 6px;border:1px solid color-mix(in srgb,var(--repere-accent) 65%,var(--line));border-radius:12px;color:var(--repere-accent);background:color-mix(in srgb,var(--repere-accent) 9%,var(--card));font:600 12px/1.2 Literata,serif;cursor:pointer}
    #ligne #repere-passage svg{width:15px;height:15px;flex:none}
    #ligne #repere-passage span{text-align:center}#ligne #repere-passage small{display:block;font-size:10px;font-weight:400;margin-top:3px}
    html[data-langue=ar] #ligne #repere-passage{font:700 17px/1.1 Amiri,serif;direction:rtl}
    #ligne #repere-passage[aria-expanded=true]{outline:2px solid var(--repere-accent);outline-offset:1px}
    #sheet #repere-detail{padding:12px 0 6px;color:var(--ink);touch-action:pan-y}
    #sheet #repere-detail .repere-type{text-align:center;margin:0 36px 8px;color:var(--repere-accent);font:600 14px Literata,serif}
    #sheet #repere-detail h2{text-align:center;margin:0 0 6px;color:var(--ink);font-size:22px;line-height:1.4}
    #sheet #repere-detail[lang=ar] h2{font:700 28px/1.6 Amiri,serif}
    #repere-detail .repere-ref{text-align:center;margin:6px 0 18px;color:var(--mut);font-size:12px}
    #repere-detail .repere-sens{border-top:1px solid var(--line);padding-top:14px;margin:14px 0;font-size:16px;line-height:1.6}
    #repere-detail[lang=ar] .repere-sens{font:22px/1.8 Amiri,serif}
    #repere-detail .repere-progression{width:100%;height:5px;display:block;accent-color:var(--repere-accent)}
    #repere-detail .repere-suite{display:inline-flex;align-items:center;justify-content:center;min-height:44px;margin:4px 8px 0 0;padding:6px 12px;border:1px solid var(--line);border-radius:12px;background:var(--bg);color:var(--repere-accent);font:600 13px Literata,serif;text-decoration:none;cursor:pointer}
    @media(max-width:350px){#ligne #repere-passage{gap:3px;padding-inline:4px;font-size:11px;max-width:90px}#ligne #repere-passage svg{width:13px;height:13px}}
  `;
  document.head.append(repereCss);
  var vu0 = self.lecture && lecture.vu;
  var vuPrec = "";
  if (vu0) lecture.vu = function (s, v) { var nouv = (s + ":" + v) !== vuPrec; vuPrec = s + ":" + v; S = s; V = v; if(nouv)fermerRepere(false); vu0.apply(this, arguments); majCoeur(); majLampe(); ligne(); nom(); basmala(); if (nouv) { if(passerelle)retirerLien(); sajda(); rahman(); if(!ouvertureVue) programmerEntree(); } };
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
      var i = document.createElement("i"); i.textContent = "♥";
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
      ajouter(d,"h3",libelle("Couleurs du lecteur","ألوان القراءة"));
      ajouter(d,"p",libelle("Les couleurs des mots indiquent leur thème. Les signes de récitation ont leur propre couleur.","تدل ألوان الكلمات على معانيها، ولعلامات التلاوة لون خاص."));
      if(document.documentElement.classList.contains("sans-couleurs"))ajouter(d,"p",libelle("Les couleurs sont désactivées dans tes paramètres.","الألوان معطلة في إعداداتك."));
      repere("","Signes de lecture","علامات التلاوة","verset-pause");
      const noms={allah:"أسماء الله",personne:"نبي أو شخص مذكور",paradis:"الجنة والثواب",enfer:"النار والعقاب",jour:"اليوم الآخر",ordre:"أمر الله"};
      for(const [cle,item] of Object.entries(COULEURS)){
        repere("",item.nom,noms[cle],cle==="allah"?"verset-nom":item.var.slice(2));
      }
  }
  function guide(parties){
    lecture.guide(parties ? {sourate:S,verset:V,ouvrir:v=>go(v-1)} : {legende});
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
    const accueil=libelle("Accueil","الرئيسية");
    h += `<span class="tg so" lang="ar" dir="rtl"><i>سورة ${S}</i><b>${NOM}</b></span>
      <a class="tg maison" href="../" title="${accueil}" aria-label="${accueil}"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 10 12 2l9 8v11h-6v-7H9v7H3Z"/></svg></a>`;
    const info=libelle("Verset "+V+" · Juz’, Ḥizb et parties","الآية "+V+" · الجزء والحزب والمقاطع");
    h += `<button type="button" class="tg vs" aria-label="${info}" aria-controls="infos-verset" aria-expanded="false"><i>آية${part?" · "+part:""}</i><b>${V}</b></button>
      <div id="infos-verset" hidden>${reperes}`;
    const cz=lecture.coeurs(S);
    const nomCompteur=libelle("Voir les parties de la sourate. Parties lues en entier","عرض مقاطع السورة. المقاطع المكتملة");
    h+=`<button type="button" class="tg cz" aria-haspopup="dialog" aria-label="${nomCompteur} · ${cz.k} / ${cz.t}"><span>${lecture.anneau(cz.k,cz.t)}<b>${cz.k}/${cz.t}</b></span><small>${libelle("Parties","المقاطع")}</small></button>`;
    h+=`<button type="button" id="aide-lecture" class="tg" aria-haspopup="dialog">${libelle("Légende","دليل العلامات")}</button>`;
    const focusRepere=document.activeElement?.id==="repere-passage";
    L.innerHTML = h+"</div>"+boutonPassage();
    if(focusRepere)L.querySelector("#repere-passage")?.focus({preventScroll:true});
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
    if (!ar || !carteLecture || !suivant || self.dialogueRepere) return;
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
    const bloque = () => traduction() || (!passerelle && document.querySelector("#infos-verset:not([hidden])")) || document.hidden || document.body.classList.contains("dec") ||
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
    if (minuteur) { clearTimeout(minuteur); minuteur = null; if (!estFav()) basculer(); var g = document.createElement("div"); g.id = "gcoeur"; g.textContent = "♥"; var old = document.getElementById("gcoeur"); if (old) old.remove(); document.getElementById("page").appendChild(g); setTimeout(function () { g.remove(); }, 900); return; }
    var cible = e.target;
    minuteur = setTimeout(function () { minuteur = null; laisse = true; cible.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true })); laisse = false; }, 260);
  }, true);
  // toucher n'importe où sur la fiche d'un mot la ferme (sauf liens et boutons)
  document.addEventListener("click", function (e) {
    var sh = e.target.closest && e.target.closest("#sheet");
    if (!sh || e.target.closest("a,button,summary,input")) return;
    var x = document.getElementById("sx"); if (x) x.click();
  });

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
    var b = document.createElement("button"); b.id = "coeur"; b.type = "button"; b.textContent = "♡";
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
      if((e.key==="ArrowLeft"||e.key==="ArrowRight")&&document.querySelector("#sheet.open #repere-detail")){e.preventDefault();e.stopImmediatePropagation();return;}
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
      if(e.target.closest(".vs")){afficherInfos(lg.querySelector("#infos-verset").hidden);return}
      if(e.target.closest(".cz")){
        afficherInfos(false);
        lg.querySelector(".vs").focus({preventScroll:true});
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
    for(const id of ["prev","next","go"])document.getElementById(id)?.addEventListener("click",()=>fermerRepere(false),true);
    const faceRepere=document.getElementById('flip');
    if(faceRepere){
      let langueFace=faceRepere.classList.contains("inv");
      new MutationObserver(()=>{const inv=faceRepere.classList.contains("inv");if(inv!==langueFace){langueFace=inv;fermerRepere(false)}}).observe(faceRepere,{attributes:true,attributeFilter:['class']});
    }
    // Les fermetures natives (croix, fond, Échap, geste du tiroir) synchronisent le repère.
    const tiroirRepere=document.getElementById("sheet");
    if(tiroirRepere)new MutationObserver(()=>{
      if(tiroirRepere.classList.contains("open"))return;
      const detail=tiroirRepere.querySelector("#repere-detail");
      if(!detail)return;
      detail.remove();
      const b=document.getElementById("repere-passage");
      if(b){b.setAttribute("aria-expanded","false");b.focus({preventScroll:true});}
    }).observe(tiroirRepere,{attributes:true,attributeFilter:["class"]});
    var taille = function () {
      c.style.setProperty("--hc", Math.max(260, dispo(false).h) + "px");
    };
    taille(); addEventListener("resize", taille); window.addEventListener("pageshow", taille);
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
      const btn=document.getElementById(delta>0?"next":"prev");
      // Le geste ne valide jamais la fin d’une sourate ni d’un parcours.
      if(!btn||btn.disabled||btn.classList.contains("fin"))return false;
      btn.click();return true;
    },()=>!document.body.classList.contains("dec")&&!document.querySelector("#sheet.open,#classer[open],#guide-lecture[open],#sajda,#bravo,#felic,dialog[open],#infos-verset:not([hidden])"),{clavier:"document"});

  });
})();
