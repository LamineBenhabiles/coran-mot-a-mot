// Enveloppe commune : une seule carte des destinations et une seule grammaire visuelle.
(() => {
 const root=document.documentElement,source=document.currentScript?.src;
 if(!source)return;
 const routes={
 "fatiha.html": ["Le Coran à travers Al-Fâtiha","القرآن من خلال الفاتحة","explorer.html","explorer.html","catalogue"],
 "index.html": [
  "Lire",
  "اقرأ",
  null,
  "index.html",
  "lecture"
 ],
 "explorer.html": [
  "Explorer",
  "استكشف",
  null,
  "explorer.html",
  "catalogue"
 ],
 "vocabulaire.html": [
  "Apprendre les mots",
  "تعلّم الكلمات",
  "pratiquer.html",
  "pratiquer.html",
  "catalogue"
 ],
 "pratiquer.html": [
  "Pratiquer",
  "تدبّر",
  null,
  "pratiquer.html",
  "catalogue"
 ],
 "espace.html": [
  "Mon espace",
  "مساحتي",
  null,
  "espace.html",
  "catalogue"
 ],
 "atlas.html": [
  "Atlas coranique",
  "أطلس القرآن",
  "pratiquer.html",
  "pratiquer.html",
  "atlas"
 ],
 "recherche.html": [
  "Recherche",
  "البحث",
  "explorer.html",
  "explorer.html",
  "catalogue"
 ],
 "personnages.html": [
  "Personnages du Coran",
  "شخصيات القرآن",
  "explorer.html",
  "explorer.html",
  "catalogue"
 ],
 "prophetes.html": [
  "Prophètes",
  "الأنبياء",
  "personnages.html#prophetes",
  "explorer.html",
  "catalogue"
 ],
 "themes.html": [
  "Thèmes",
  "المواضيع",
  "explorer.html",
  "explorer.html",
  "catalogue"
 ],
 "questions.html": [
  "Questions du Coran",
  "أسئلة القرآن",
  "pratiquer.html",
  "pratiquer.html",
  "catalogue"
 ],
 "paraboles.html": [
  "Paraboles",
  "الأمثال",
  "explorer.html",
  "explorer.html",
  "catalogue"
 ],
 "annonces.html": [
  "Bonnes nouvelles et avertissements",
  "بشارة ونذارة",
  "explorer.html",
  "explorer.html",
  "cartes"
 ],
 "sira.html": [
  "Sîra",
  "السيرة النبوية",
  "explorer.html",
  "explorer.html",
  "catalogue"
 ],
 "tesbih.html": [
  "Tesbih",
  "التسبيح",
  "pratiquer.html",
  "pratiquer.html",
  "pratique"
 ],
 "noms-allah.html": [
  "Noms d’Allah",
  "أسماء الله الحسنى",
  "pratiquer.html",
  "pratiquer.html",
  "cartes"
 ],
 "vie.html": [
  "Dans ma vie",
  "في حياتي",
  "pratiquer.html",
  "pratiquer.html",
  "catalogue"
 ],
 "favoris.html": [
  "Favoris",
  "المفضلة",
  "espace.html",
  "espace.html",
  "catalogue"
 ],
 "activite.html": [
  "Activité",
  "النشاط",
  "espace.html",
  "espace.html",
  "tableau"
 ],
 "khatm.html": [
  "Khatm",
  "ختم القرآن",
  "espace.html",
  "espace.html",
  "tableau"
 ],
 "transfert.html": [
  "Transférer mon historique",
  "نقل سجلّي",
  "espace.html",
  "espace.html",
  "tableau"
 ],
 "racine.html": [
  "Racines",
  "الجذور",
  "vocabulaire.html",
  "vocabulaire.html",
  "catalogue"
 ],
 "salons.html": [
  "Salons",
  "المجالس",
  "espace.html",
  "espace.html",
  "tableau"
 ]
};
 const page=location.pathname.split("/").pop()||"index.html",lecteur=location.pathname.includes("/sourates/");
 const route=routes[page],interne=window.top===window.self;
 const chemin=lecteur?"lecteur":page.replace(/\.html$/,"");
 root.dataset.uiPage=chemin;
 root.dataset.uiShell=lecteur?"lecteur":interne&&route?"page":"integre";
 if(route)root.dataset.uiLayout=route[4];
 const favoris=(on=false)=>'<svg class="ui-favorite-icon" viewBox="0 0 24 24" aria-hidden="true" fill="'+(on?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 2.6l2.85 5.9 6.45.85-4.72 4.5 1.2 6.4L12 17.1l-5.78 3.15 1.2-6.4L2.7 9.35l6.45-.85z"/></svg>';
 const univers=(url=new URL(location.href))=>{
  const nom=url.pathname.split("/").pop()||"index.html";
  if(url.pathname.includes("/sourates/"))return "./";
  const r=routes[nom], cible=nom==="themes.html"&&["#douaa","#invocation"].includes(url.hash)?"pratiquer.html":r?.[3]||"index.html";
  return cible==="index.html"?"./":cible;
 };
 window.CoranUI={routes,univers,favoris,page,lib:(fr,ar)=>root.dataset.langue==="ar"?ar:fr};
 // Un seul chargement y compris sur les 114 pages et dans les cartes intégrées.
 const href=new URL("design-system.css?v=cartes1",source).href;
 if(!document.querySelector('link[data-design-system]')){
  const lien=document.createElement("link");lien.rel="stylesheet";lien.href=href;lien.dataset.designSystem="";document.head.append(lien);
 }
 if(!interne||lecteur||!route)return;
 function entete(){
  const h=document.querySelector("main > h1,main > header > h1");
  if(!h)return;
  const fr=page==="index.html"?"Le Coran mot à mot":route[0];
  const ar=page==="index.html"?"القرآن كلمة كلمة":route[1];
  h.classList.add("ui-title","compact");
  if(!h.querySelector(".ui-title-fr")){
   const a=document.createElement("b"),b=document.createElement("span");
   a.className="ui-title-fr frx";a.lang="fr";a.textContent=fr;
   b.className="ui-title-ar arx";b.lang="ar";b.dir="rtl";b.textContent=ar;
   h.replaceChildren(a,b);
  }
  // Les titres de section redondants subsistent pour le nom accessible des contrôles,
  // mais ne consomment plus une deuxième ligne de titre.
  if(page==="noms-allah.html"){const n=document.getElementById("noms-titre");if(n){n.classList.add("ui-visually-hidden")}}
  if(page==="tesbih.html"){const n=h.parentElement.querySelector(":scope > h2.hs");if(n)n.classList.add("ui-visually-hidden")}
  if(page==="activite.html"){const n=h.parentElement.querySelector(":scope > .lead");if(n&&n.textContent.includes("Activité de lecture"))n.classList.add("ui-visually-hidden")}
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",entete,{once:true});else entete();
})();
// Préférence commune des cartes, y compris les lecteurs intégrés en iframe.
// Lecture du mode avant l’affichage : aucune modification des données de progression.
(() => {
  const cle="navigation-cartes-v1", root=document.documentElement;let memoire="horizontal";
  function mode(){try{memoire=localStorage.getItem(cle)==="vertical"?"vertical":"horizontal"}catch{}return memoire}
  function appliquer(){root.dataset.navigationCartesMode=mode();}
  window.modeNavigationCarte=mode;
  window.choisirNavigationCarte=valeur=>{if(!["horizontal","vertical"].includes(valeur))return;memoire=valeur;try{localStorage.setItem(cle,valeur)}catch{}appliquer();window.dispatchEvent(new Event("navigation-cartes-change"));};
  appliquer();window.addEventListener("storage",e=>{if(e.key===cle||e.key===null)appliquer()});window.addEventListener("pageshow",appliquer);
  const css=document.createElement("style");
  css.textContent=`[data-navigation-cartes]{touch-action:pan-y pinch-zoom!important}html[data-navigation-cartes-mode=vertical] [data-navigation-cartes]{touch-action:manipulation!important}html[data-navigation-cartes-mode=vertical] [data-navigation-cartes] :is(.parcours-cartes,.cf,.rev-carte,.cmp-carte){touch-action:manipulation!important}`;
  document.head.append(css);
})();
// Lecture : mode sombre, repères juz’ / ḥizb, et suivi de ce qui a été lu.
// La progression reste sur cet appareil.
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
  function majRep() { var b = document.getElementById("rep"); if (b) { b.innerHTML = rubHizb + " Juz’ et Ḥizb"; b.setAttribute("aria-pressed", reperes()); } }
  const themesDisponibles = ["dark", "light", "kenzy", "soir", "djohra", "kaaba"];
  function relireTheme() {
    const choix = get("theme");
    if (!themesDisponibles.includes(choix) || R.dataset.theme === choix) return;
    R.dataset.theme = choix;
    majTheme();
  }
  // Une page restaurée depuis l’historique conserve son ancien DOM.
  relireTheme();
  window.addEventListener("pageshow", relireTheme);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) relireTheme();
  });
  window.addEventListener("storage", e => {
    if (e.key === "theme") relireTheme();
  });
  function kenzy() { return R.dataset.theme === "kenzy"; }
  function sombre() { return R.dataset.theme ? R.dataset.theme !== "light" && R.dataset.theme !== "djohra" : matchMedia("(prefers-color-scheme: dark)").matches; }
  function majTheme() {
    document.querySelectorAll("#rg .rond[data-t]").forEach(function (bouton) {
      bouton.setAttribute("aria-pressed", bouton.dataset.t === R.dataset.theme);
    });
    var b = document.getElementById("theme");
    if (b) { b.textContent = "🌙 Mode sombre"; b.setAttribute("aria-pressed", sombre() && !kenzy()); }
    var k = document.getElementById("kenzy"); if (k) { k.textContent = "❤️‍🔥 Kenzy"; k.setAttribute("aria-pressed", kenzy()); }
    document.querySelectorAll("meta[name=theme-color]").forEach(function (m) { m.content = R.dataset.theme === "kaaba" ? "#000000" : getComputedStyle(R).getPropertyValue("--bg").trim(); });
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
  self.basculerTheme = function () { R.dataset.theme = kenzy() ? "dark" : sombre() ? "light" : "dark"; set("theme", R.dataset.theme); majTheme(); };
  self.choisirTheme = function (x) { R.dataset.theme = x; set("theme", x); majTheme(); };
  self.themeActuel = function () { return R.dataset.theme === "kaaba" ? "kaaba" : R.dataset.theme === "djohra" ? "djohra" : R.dataset.theme === "soir" ? "soir" : kenzy() ? "kenzy" : sombre() ? "dark" : "light"; };
  // Thème « Kenzy » (mode ado) : noir et rouge
  self.basculerKenzy = function () { if (kenzy()) { R.dataset.theme = get("theme-avant") || "dark"; } else { set("theme-avant", R.dataset.theme || (sombre() ? "dark" : "light")); R.dataset.theme = "kenzy"; } set("theme", R.dataset.theme); majTheme(); };

  const rubHizb = `<svg class="rub-hizb" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
        <rect x="9" y="9" width="30" height="30" rx="2"/><rect x="9" y="9" width="30" height="30" rx="2" transform="rotate(45 24 24)"/><circle cx="24" cy="24" r="7"/>
      </svg>`;
  function anneau(k,t) {
    const part=t>0 ? Math.min(100,Math.max(0,100*k/t)) : 0;
    return `<svg class="anneau" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke-width="2.6">
      <circle cx="12" cy="12" r="10" stroke="var(--line)"/>
      ${part ? `<circle cx="12" cy="12" r="10" stroke="currentColor" transform="rotate(-90 12 12)" pathLength="100" stroke-dasharray="${part} 100"/>` : ""}
      ${part===100 ? '<path d="M7 12l3.3 3.3L17 8.7" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/>' : ""}
    </svg>`;
  }
  var css = document.createElement("style");
  css.textContent =
    "html:root{--line:light-dark(#cbb899,#5b4b3c)}" +
    "html:root{--or:light-dark(#a07418,#d9b45a)}" +
    "/* style commun des onglets */.part .bt button,.choix button{background:linear-gradient(160deg,color-mix(in srgb,var(--or) 20%,var(--card)),color-mix(in srgb,var(--or) 7%,var(--card)))!important;border:1px solid color-mix(in srgb,var(--or) 75%,transparent)!important;box-shadow:inset 0 1px 0 color-mix(in srgb,#fff 45%,transparent);border-radius:12px!important;color:var(--ink)}" +
    ".part .bt button{padding:8px 12px!important;font-size:17.5px!important;font-weight:600;line-height:1.25}.part .bt button .tar{font-size:.95em;font-weight:400;margin-top:1px}" +
    ".part .bt button small{display:inline-flex;align-items:center;padding:2px 7px;border-radius:6px;border:1px solid color-mix(in srgb,var(--red) 45%,transparent);background:color-mix(in srgb,var(--red) 6%,transparent);color:var(--red);font:600 12.5px/1.2 Literata,serif;white-space:nowrap;margin-inline-start:auto}" +
    ".choix button{font-size:17.5px!important;font-weight:600;padding:10px 14px!important}.choix button small{display:block;font-weight:400;margin-top:3px}.choix button .ar{font-size:24px!important;font-weight:400}" +
    ".part>summary h2{font-size:18px!important}" +
    ".fv,.vs.vc,.carte,details.reg,details.so{border-color:var(--line)}" +
    ":root[data-theme=soir]{color-scheme:dark;--bg:#140e09;--card:#1d150e;--ink:#cdb68f;--mut:#a18b6b;--red:#c07a55;--line:#4d3a27;--hi:#3a2616;--pt-f:#1d150e;--c-allah:#8ea0b8;--c-personne:#a993b5;--c-paradis:#8fa983;--c-enfer:#c98d60;--c-jour:#bfa168;--c-signe:#7fa39c}" +
    ".arx{font-family:Amiri,serif;font-weight:400;color:var(--red);margin-inline-start:6px;letter-spacing:0;text-transform:none}nav.onglets a{display:inline-flex;flex-direction:column;align-items:center;line-height:1.15}nav.onglets a small{font:400 12px/1.3 Amiri,serif;opacity:.85}#rg .rond small{display:block;font:400 12px Amiri,serif;color:var(--mut)}#rg .lg span .arx{font-size:.95em}" +
    "nav.bar button,nav.bar a{white-space:nowrap}nav.onglets a{padding-left:5px!important;padding-right:5px!important}nav.onglets{justify-content:space-between}" +
    "html[data-theme=soir][data-partie]{--pt-f:#1d150e}html[data-theme=soir][data-partie=\"0\"]{--pt-b:#7d6a3e}html[data-theme=soir][data-partie=\"1\"]{--pt-b:#7a5560}html[data-theme=soir][data-partie=\"2\"]{--pt-b:#7a5f44}html[data-theme=soir][data-partie=\"3\"]{--pt-b:#5f6e60}html[data-theme=soir][data-partie=\"4\"]{--pt-b:#5a6676}" +
    ":root[data-theme=soir] *,:root[data-theme=soir] *::before,:root[data-theme=soir] *::after{animation:none!important;transition:none!important}" +
    ":root[data-theme=soir] .coeurs,:root[data-theme=soir] #fete,:root[data-theme=soir] #gcoeur{display:none!important}" +
    ":root[data-theme=soir] .vj{box-shadow:none}:root[data-theme=soir] .vj .in{background:#2a1d10}:root[data-theme=soir] .vj .a,:root[data-theme=soir] .vj .f{color:#cdb68f}" +
    ":root[data-theme=soir] #sheet .big.al{background-image:linear-gradient(170deg,#c9a65a,#d8bd7e,#b08a3e);filter:none}" +
    "/* thème Kaaba : noir de la kiswa et ornements dorés */:root[data-theme=kaaba]{color-scheme:dark;--bg:#000;--card:#0b0b0b;--ink:#efe3c2;--mut:#a8935f;--red:#d9b44a;--line:#5a4718;--or:#d9b44a;--pt-f:#0b0b0b;--hi:#2a2210}" +
    ":root[data-theme=kaaba] body{background:#000}html[data-theme=kaaba][data-partie]{--pt-b:#8a6d2b;--pt-f:#0b0b0b}" +
    ":root[data-theme=kaaba] .page,:root[data-theme=kaaba] .part,:root[data-theme=kaaba] details.so,:root[data-theme=kaaba] .fv,:root[data-theme=kaaba] .jauge,:root[data-theme=kaaba] .choix button,:root[data-theme=kaaba] .carte .page,:root[data-theme=kaaba] .vs{background:linear-gradient(165deg,#151515,#030303);border-color:#6e5520;box-shadow:inset 0 1px 0 rgba(217,180,74,.18),0 12px 30px -16px rgba(217,180,74,.25)}" +
    ":root[data-theme=kaaba] h1,:root[data-theme=kaaba] h2{color:#e8cf86}" +
    "#kenzy[aria-pressed=true]{border-color:#ff4d55;background:linear-gradient(160deg,#ff4d55,#a3121b);color:#fff;font-weight:600;box-shadow:0 0 16px rgba(255,60,70,.5)}#kenzy[aria-pressed=true]::after{content:\" ✓\"}" +
    ".cc{flex-wrap:wrap}" +
    "html.sans-reperes .jz{display:none}" +
    "#rep[aria-pressed=true],#theme[aria-pressed=true]{border-color:var(--red);background:var(--red);color:var(--card);font-weight:600}#rep[aria-pressed=true]::after,#theme[aria-pressed=true]::after{content:\" ✓\"}" +
    ".jz{text-align:center;color:var(--mut);font-size:13px;margin:4px 0 8px}" +
    ".jz b.deb{display:block;margin-top:6px;color:var(--red);font-weight:600}" +
    ".jz .tgs{display:inline-flex;gap:6px;direction:ltr}" +
    ".jz.haut{position:absolute;top:13px;inset-inline-start:58px;margin:0;z-index:3}" +
    ".jz.haut .tg{min-width:32px;height:36px;padding:0 4px}" +
    ".jz .tg.deb{background:var(--red);border-color:var(--red)}.jz .tg.deb b,.jz .tg.deb i{color:var(--card)}" +
    ".tgh.jz{display:inline-flex;gap:4px;direction:ltr;margin:0 0 0 6px;vertical-align:1px}.tgh.jz .tg{min-width:0;height:auto;padding:2px 6px;flex-direction:row;gap:4px;border-radius:6px}.tgh.jz .tg i{margin:0;font-size:11px}.tgh.jz .tg b{font-size:12px}" +
    "html.sans-reperes .tgh{display:none}" +
    ".jz .tg{position:relative;display:inline-flex;flex-direction:column;align-items:center;justify-content:center;min-width:38px;height:38px;padding:0 6px;border:1px solid color-mix(in srgb,var(--red) 45%,transparent);border-radius:9px;background:color-mix(in srgb,var(--red) 6%,transparent);line-height:1}" +
    ".jz .tg i{font:normal 10px/1 Amiri,serif;color:var(--mut);margin-bottom:2px}" +
    ".jz .tg b{font:600 15px/1 Literata,serif;color:var(--red)}" +
    ".jz .tg s{position:absolute;top:-4px;right:-4px;width:11px;height:11px;border-radius:99px;border:1px solid color-mix(in srgb,var(--red) 60%,transparent);background:conic-gradient(var(--red) var(--q),var(--card) 0)}" +
    ".jz .tg s[style*='--q:0%']{display:none}" +
    "#felic{position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(10,6,2,.55);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);opacity:0;transition:opacity .35s}#felic.on{opacity:1}" +
    "#felic .fc{position:relative;width:100%;max-width:360px;text-align:center;padding:26px 20px 20px;border-radius:26px;color:#fbf0d2;background:radial-gradient(130% 100% at 50% 0%,#b8860f,#7d5508 55%,#4a3104);border:2px solid #f0cf6e;box-shadow:0 0 0 6px rgba(240,207,110,.18),0 0 0 7px rgba(240,207,110,.5),0 30px 70px -20px rgba(0,0,0,.7),inset 0 1px 0 rgba(255,240,190,.5);transform:scale(.92);transition:transform .4s cubic-bezier(.2,.8,.2,1)}#felic.on .fc{transform:none}" +
    "#felic .orn{font:48px/1 Amiri,serif;color:#ffe9a6;text-shadow:0 0 18px rgba(255,220,120,.6)}" +
    "#felic .fa{font:700 40px/1.35 Amiri,serif;margin:8px 0 2px;background:linear-gradient(175deg,#fff6d6 10%,#f3d77a 50%,#e0b83e 90%);-webkit-background-clip:text;background-clip:text;color:transparent}" +
    "#felic .ff{font:600 17px Literata,serif;letter-spacing:.02em}" +
    "#felic .fb{font:24px/1.5 Amiri,serif;color:#ffe9a6;margin:10px 0 14px}" +
    "#felic.fkhatm .fc{max-width:380px;padding:30px 20px 22px;background:radial-gradient(130% 100% at 50% 0%,#c99a1c,#7d5508 55%,#3d2803);box-shadow:0 0 0 6px rgba(240,207,110,.25),0 30px 80px -10px rgba(0,0,0,.7)}#felic.fkhatm .fa{font-size:46px}#felic.fkhatm .orn .hc{width:84px;height:76px;background:linear-gradient(#ff5c86,#c2134a)}" +
    "#felic .pluie{position:fixed;inset:0;overflow:hidden;pointer-events:none}#felic .pluie i{position:absolute;top:-40px;width:calc(20px * var(--s));height:calc(18px * var(--s));animation:kpl linear infinite}#felic .pluie i.hc{background:#ff4d7d}#felic .pluie i.po{border-radius:50%;width:calc(10px * var(--s));height:calc(10px * var(--s));background:radial-gradient(circle at 35% 30%,#fff6c8,#e2b740 55%,#9c7412)}" +
    "@keyframes kpl{to{transform:translateY(110vh) rotate(260deg)}}" +
    "#felic .seg{display:grid;gap:3px;direction:rtl;margin:0 auto 10px;max-width:300px}#felic .seg.s60{grid-template-columns:repeat(15,1fr)}#felic .seg.s30{grid-template-columns:repeat(10,1fr)}" +
    "#felic .seg i{height:10px;border-radius:3px;background:rgba(255,240,200,.18)}#felic .seg i.ok{background:#f3d77a}#felic .seg i.ici{background:#fff6d6;box-shadow:0 0 8px #fff2b8}" +
    "#felic .fp{font:15px Literata,serif;color:#f5e3b0}#felic .fp b{font-size:20px;color:#fff6d6}#felic .fp .arx{color:#ffe9a6}" +
    "#felic button{margin-top:16px;min-height:46px;width:100%;border-radius:14px;border:1px solid #f0cf6e;background:rgba(255,240,200,.14);color:#fff6d6;font:600 16px Literata,serif;cursor:pointer}#felic button .arx{color:#ffe9a6}" +
    ":root[data-theme=soir] #felic,:root[data-theme=soir] #felic .fc{transition:none}" +
    ".hc{display:inline-block;width:14px;height:13px;vertical-align:-1px;background:linear-gradient(to top,#e0245e var(--p,0%),color-mix(in srgb,var(--mut) 30%,transparent) var(--p,0%));-webkit-mask:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 22'%3E%3Cpath d='M12 21.5S3 16 1 10.2C-.6 5.6 2.6 1.2 7 1.2c2.3 0 3.8 1.2 5 2.9 1.2-1.7 2.7-2.9 5-2.9 4.4 0 7.6 4.4 6 9C21 16 12 21.5 12 21.5z'/%3E%3C/svg%3E\") center/contain no-repeat;mask:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 22'%3E%3Cpath d='M12 21.5S3 16 1 10.2C-.6 5.6 2.6 1.2 7 1.2c2.3 0 3.8 1.2 5 2.9 1.2-1.7 2.7-2.9 5-2.9 4.4 0 7.6 4.4 6 9C21 16 12 21.5 12 21.5z'/%3E%3C/svg%3E\") center/contain no-repeat}" +
    ".hc.or{background:linear-gradient(170deg,#fff3c4,#f0cf6e 45%,#c9961f)}.hc.big{width:44px;height:40px}.hc.big2{width:64px;height:58px}.hc.rouge{background:#ff3b6b;filter:drop-shadow(0 0 10px rgba(255,80,120,.6))}" +
    "#cplus{position:fixed;top:calc(env(safe-area-inset-top,0px) + 8px);left:50%;transform:translateX(-50%);z-index:70;display:flex;align-items:center;gap:8px;width:max-content;max-width:90vw;box-sizing:border-box;padding:8px 15px;border:1px solid #bd345d;border-radius:24px;background:#270a15;color:#fff0f4;font:600 14px/1.35 Literata,serif;pointer-events:none;user-select:none}#cplus .hc{width:19px;height:18px;flex:none}#cplus .cpt{display:flex;flex-direction:column;min-width:0}#cplus .cpt small{font-weight:400;font-size:12.5px;opacity:.85;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#felic .stats{display:flex;justify-content:center;gap:28px;margin:2px 0 4px}#felic .stats div{display:flex;flex-direction:column;align-items:center}#felic .stats b{font:700 26px/1.1 Literata,serif;color:#fff6d6}#felic .stats small{display:block;font-size:13px;color:#f5e3b0;margin:0}#felic .stats .arx{font-size:16px;color:#ffe9a6}@keyframes hcpop{0%{transform:scale(.3)}60%{transform:scale(1.25)}100%{transform:scale(1)}}" +
    `
    #felic.fsour{box-sizing:border-box;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:14px;border:none;overflow:hidden}
    #felic.fsour::backdrop{background:transparent}
    #felic.fsour .fc{box-sizing:border-box;max-height:100%;overflow:auto;overscroll-behavior:contain;padding:18px 18px 6px;border:1px solid #aa8835;border-radius:22px;background:linear-gradient(165deg,#19160e,#0c0c0c 48%);box-shadow:0 12px 44px #0009;font:15px/1.5 Literata,Georgia,serif;color:#f6ebcc}
    #felic.fsour .etoile-fin{width:42px;color:#e6c15b;display:block;margin:0 auto 7px}
    @media(prefers-reduced-motion:no-preference){#felic.fsour.on .etoile-fin{animation:lueur-fin 1.5s ease-out}}
    @keyframes lueur-fin{50%{filter:drop-shadow(0 0 6px #dcb645)}}
    #fin-nom{font-weight:600;font-size:18px;text-wrap:balance}
    #felic.fsour .arx{font:23px/1.45 Amiri,serif;color:#eccf79}
    #felic.fsour #fin-nom .arx{font-size:28px}
    #felic.fsour .priere{font-size:14px;color:#c7b588;margin:9px 0 14px}
    #felic.fsour .fois-fin{display:inline-block;margin:0 0 10px;padding:3px 14px;border:1px solid #c9a227;border-radius:99px;color:#f0d686;font-weight:600;font-size:14.5px}
    #felic.fsour .bilan-fin{border-top:1px solid #564520;color:#f0d686;padding:10px 0;font-weight:600}
    #felic.fsour .avance-fin{display:flex;justify-content:space-between;font-size:14px;color:#dcc99a}
    #felic.fsour .piste{height:5px;background:#393324;border-radius:8px;margin:6px 0 14px;overflow:hidden}
    #felic.fsour .piste div{height:100%;min-width:2px;background:#dfbb53;border-radius:8px}
    #felic.fsour button{margin:0;font-size:15px;padding:6px;line-height:1.4}
    #felic.fsour .suite-fin{color:#201705;background:#e4bf57;border:0}
    #felic.fsour .liens-fin{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:14px}
    #felic.fsour .liens-fin button{flex:1;background:none;border:1px solid #564520;border-radius:12px;min-height:52px;padding:8px 6px;font-size:13px;font-weight:500;color:#dbc489}
    #felic.fsour button:focus-visible{outline:2px solid #ffe59b;outline-offset:1px}
    ` +

    ".mihrab{display:inline-block;width:.85em;height:1.05em;background:currentColor;-webkit-mask:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2024%2030%22%3E%3Ccircle%20cx%3D%2212%22%20cy%3D%222.2%22%20r%3D%221.6%22/%3E%3Cpath%20fill-rule%3D%22evenodd%22%20d%3D%22M2%2029V14C2%208.5%207%205.5%2012%204C17%205.5%2022%208.5%2022%2014V29ZM6%2027V14.5C6%2011%209%209.2%2012%208C15%209.2%2018%2011%2018%2014.5V27Z%22/%3E%3Cpath%20d%3D%22M9.5%2027V17C9.5%2015.3%2010.6%2014.3%2012%2013.6C13.4%2014.3%2014.5%2015.3%2014.5%2017V27Z%22/%3E%3C/svg%3E\") center/contain no-repeat;mask:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2024%2030%22%3E%3Ccircle%20cx%3D%2212%22%20cy%3D%222.2%22%20r%3D%221.6%22/%3E%3Cpath%20fill-rule%3D%22evenodd%22%20d%3D%22M2%2029V14C2%208.5%207%205.5%2012%204C17%205.5%2022%208.5%2022%2014V29ZM6%2027V14.5C6%2011%209%209.2%2012%208C15%209.2%2018%2011%2018%2014.5V27Z%22/%3E%3Cpath%20d%3D%22M9.5%2027V17C9.5%2015.3%2010.6%2014.3%2012%2013.6C13.4%2014.3%2014.5%2015.3%2014.5%2017V27Z%22/%3E%3C/svg%3E\") center/contain no-repeat;vertical-align:-.1em}" +
    ".toast{position:fixed;left:50%;top:14px;transform:translate(-50%,-140%);transition:transform .3s;z-index:20;background:var(--card);color:var(--ink);border:1px solid var(--red);border-radius:14px;padding:10px 16px;font:600 15px Literata,serif;box-shadow:0 10px 30px -12px rgba(0,0,0,.4);max-width:90vw;text-align:center}" +
    ".toast.on{transform:translate(-50%,0)}";
  css.textContent += `
    svg.rub-hizb{display:inline-block;width:1.25em;height:1.25em;vertical-align:middle;flex:none}
    .etoile-fin svg.rub-hizb{display:block;width:100%;height:auto}
    svg.anneau{display:inline-block;width:20px;height:20px;vertical-align:middle;flex:none;color:light-dark(#95660c,#e1bd57)}
    .nom-sourate-ar{direction:rtl;unicode-bidi:isolate;text-align:right;margin-left:auto;white-space:nowrap;font:24px/1.45 Amiri,serif;color:var(--red)}
    html[data-theme=kaaba][data-partie] .carte .page{background:linear-gradient(165deg,#151515,#030303);border-color:#6e5520}
    .nom-sourate-ar.arx,.vs .hd>.nom-sourate-ar,.ref>.nom-sourate-ar{margin-left:auto;order:10;font:22px/1.4 Amiri,serif}
    .vs .hd,.ref:has(.nom-sourate-ar){display:flex;flex-wrap:wrap;align-items:center;gap:6px}
    .hd:has(.nom-sourate-ar) .tourner-extrait,.ref:has(.nom-sourate-ar) .tourner-extrait{margin-inline-start:0}
    @media(max-width:380px){
      html body nav.bar button{padding-inline:4px;font-size:14px}
      html body nav.bar .go{min-width:70px}
      html body nav.bar{gap:5px}
    }
    .vs .hd:has(>.nom-sourate-ar){display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:3px 6px}
    .vs .hd>.ouvrir-extrait,.vs .hd>.refs-sira{display:flex;flex-direction:column;align-items:flex-start;gap:4px;min-width:0}
    .vs .hd .tg{display:inline-block;max-width:100%;box-sizing:border-box;white-space:normal;overflow-wrap:anywhere;line-height:1.5}
    .vs .hd .nom-sourate-ar{grid-column:3}
    .vs .hd .tourner-extrait{grid-column:2}
    .vs .hd .tg.r .arx{margin:0}
    .hc.gain{width:1.05em;height:.96em;--p:100%;vertical-align:-.09em}
  `;
  // Le mode automatique suit les préférences système, même après le chargement.
  const clair = `color-scheme:light;--bg:#f6f5ec;--card:#fffef9;--ink:#102f2a;--mut:#49645e;--red:#006859;--line:#bed1c7;--or:#89580d;--halo:#d3ede1;--fond1:#063c36;--fond2:#08796a;--lumiere:#ffe29a`;
  const nuit = `color-scheme:dark;--bg:#080f20;--card:#111f39;--ink:#edf5ff;--mut:#b1c6e4;--red:#85dafa;--line:#334d74;--or:#b2baff;--halo:#162f5b;--fond1:#152c65;--fond2:#185684;--lumiere:#a1f2ff`;
  const racine = 'html:root:not([data-theme=kaaba])';
  css.textContent += `
    html:root[data-theme=light],html:root:not([data-theme]){${clair}}
    html:root[data-theme=dark]{${nuit}}
    @media(prefers-color-scheme:dark){html:root:not([data-theme]){${nuit}}}
    html:root[data-theme=soir]{
      --bg:#170f0d;--card:#2a1b16;--ink:#f0d5b0;--mut:#cfac8b;--red:#ffaf70;--line:#654334;
      --or:#ecc281;--halo:#402219;--fond1:#422116;--fond2:#793b22;--lumiere:#ffd397
    }
    html:root[data-theme=kenzy]{
      color-scheme:dark;--bg:#180810;--card:#310f1e;--ink:#fff0ed;--mut:#e3adb9;--red:#ff8798;--line:#78334b;
      --or:#ffc394;--halo:#591129;--fond1:#690e32;--fond2:#b41d45;--lumiere:#ffdcc1
    }
    html:root[data-theme=djohra]{
      color-scheme:light;--bg:#f4edfc;--card:#fffbff;--ink:#301742;--mut:#6c527e;--red:#79299d;--line:#d3b7e4;
      --or:#99356d;--halo:#dec8fa;--fond1:#441362;--fond2:#953b91;--lumiere:#ffdbed
    }
    ${racine}{
      --hi:color-mix(in srgb,var(--red) 14%,var(--card));
      --relief:0 5px 16px -8px color-mix(in srgb,var(--fond1) 32%,transparent);
      --surface:linear-gradient(130deg,color-mix(in srgb,var(--red) 5%,var(--card)),var(--card) 75%);
      background:var(--bg)
    }
    ${racine} body{background:var(--bg)}
    ${racine} svg.anneau{color:var(--or)}
    ${racine} #reprise{
      color:#fffaf4;border-color:var(--fond2);overflow:hidden;
      background:var(--fond1);box-shadow:none
    }
    ${racine} #reprise>span{position:relative}
    ${racine} #reprise :is(.action,[lang=ar]){color:var(--lumiere)}
    ${racine} #reprise .position{color:inherit}
    ${racine} #reprise .piste{background:#ffffff40}
    ${racine} #reprise .piste i{background:var(--lumiere)}
    ${racine} :is(.part,.s.mk,.s.md,.fv,.cal,.rev-carte,details.so,.vj .in){
      background:var(--surface);box-shadow:none
    }
    ${racine} :is(.s.mk,.s.md){border-color:var(--line)}
    ${racine} .sfav .s.nonlu{box-shadow:none}
    ${racine} :is(.sfav .s.luj,.fv.luj){border-color:var(--or);box-shadow:0 0 12px -5px var(--or);background:var(--hi)}
    ${racine} #vues button[aria-pressed=true],${racine} body>.raccourcis-accueil>:is(a,#raccourci-favoris,#raccourci-noms)[aria-current=page]{
      color:var(--red);background:var(--ui-selected);box-shadow:none
    }
    ${racine} .carte .page{
      background:radial-gradient(ellipse 95% 45% at 50% 0,var(--hi),transparent),var(--card);
      box-shadow:none
    }
    ${racine}[data-partie]:not(.sans-couleurs) .carte .page{
      border-color:color-mix(in srgb,var(--pt-b) 60%,var(--red));
      background:radial-gradient(ellipse 95% 45% at 50% 0,color-mix(in srgb,var(--pt-b) 10%,var(--hi)),transparent),var(--card)
    }
    ${racine} #felic.fsour .fc{background:linear-gradient(145deg,var(--fond2),var(--fond1) 65%);border-color:var(--lumiere)}
  `;
  // Garder le repère argenté du verset éponyme sans masquer le thème.
  css.textContent += `
    ${racine}[data-partie] .carte.nom:not(.sajda) .page{
      background:linear-gradient(155deg,color-mix(in srgb,#acbbce 15%,var(--card)),var(--card) 44%,var(--card) 68%,var(--hi))!important;
      border-color:color-mix(in srgb,#abb9ca 70%,var(--red))!important;
      box-shadow:inset 0 0 0 4px var(--card),inset 0 0 0 5px var(--line),var(--relief)!important
    }
    ${racine} #felic.fsour :is(.etoile-fin,.arx,.fois-fin,.bilan-fin,.avance-fin,.liens-fin button,.priere){color:var(--lumiere);border-color:color-mix(in srgb,var(--lumiere) 55%,transparent)}
    ${racine} #felic.fsour .suite-fin{background:var(--lumiere);color:var(--fond1)}
    ${racine} #felic.fsour .piste div{background:var(--lumiere)}
  `;
  // Lecture confortable. Le découpage doit mesurer la même police que la carte.
  css.textContent += `
    :root{
      --verset-nom:light-dark(#795000,#ffd166);
      --verset-pause:light-dark(#11664c,#78c6a3);
      --verset-taille:calc(clamp(32px,8.6vw,44px) * var(--tx,1))
    }
    :root[data-theme=kaaba]{--c-allah:#ffd166;--c-signe:#78c6a3}
    :root[data-theme=kaaba] :is(#ar,.vs .a,.fv .a,.vj .a,.carte .va,.page .ar){color:#f5ebd0}
    :root[data-theme=kaaba] #ar .end{color:#c9a64b}
    html:root[data-theme=kaaba] .carte.nom:not(.sajda) .page{
      background:linear-gradient(155deg,#262a2e,#111315 50%,#1d2023)!important
    }
    html:root :is(#ar,#mesure-ar){
      font-size:var(--verset-taille)!important;line-height:2.38;word-spacing:.045em
    }
    html:root[data-theme=soir] :is(#ar,#mesure-ar){font-size:calc(clamp(30px,8vw,42px) * var(--tx,1) * 1.15)!important;line-height:2.4}
    html:root :is(.vs,.fv,.carte) :is(.contenu-biface>.a,.va){line-height:2.26;word-spacing:.045em}
    html:root .parcours-cartes .contenu-biface>.a{font-size:var(--verset-taille)!important}
    @media(max-height:520px){
      html:root .parcours-cartes .contenu-biface>.a{font-size:calc(24px * var(--tx,1))!important;line-height:2}
    }
    html:not(.sans-couleurs) #ar .w:is(.al,.rh,.c-allah),
    html:not(.sans-couleurs) .contenu-biface .a :is(.al,.rh){color:var(--verset-nom)}
    html:not(.sans-couleurs) :is(#ar,.contenu-biface) .sg{color:var(--verset-pause)}
    html.sans-couleurs .contenu-biface .sg{color:inherit}
    html #ar .w.on,.contenu-biface .mot-extrait:is(:active,:focus-visible){
      background:color-mix(in srgb,var(--verset-nom) 17%,transparent)
    }
  `;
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

  // ---- Progression par cœurs : chaque grande partie lue = un cœur ; sourate entière = cœur doré ----
  function partsDe(s) { var P = self.PARTIESV && PARTIESV[s]; return P && P.length ? P : [[1, VC[s - 1] || 1, "", ""]]; }
  function rng(s, a, b) { return [idx(s, a), idx(s, b) + 1]; }
  function coeurs(s) {
    var P = partsDe(s), k = 0; for (var i = 0; i < P.length; i++) if (fini(rng(s, P[i][0], P[i][1]))) k++;
    var S = rng(s, 1, VC[s - 1]);
    return { k: k, t: P.length, fini: fini(S), pct: Math.round(100 * compte(S) / (S[1] - S[0])) };
  }
  function totalCoeurs() { var t = 0; for (var s = 1; s <= VC.length; s++) t += coeurs(s).k; return t; }
  function nomS(s) { return (self.NOMSS && NOMSS[s]) || ["Sourate " + s, ""]; }
  // Fin d'une partie : le cœur récompense l'étape lue en entier (la carte de transition, elle, annonce seulement l'étape suivante).
  function chiffresAr(n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
  function coeurPlus(s, i) {
    var ancien = document.getElementById("cplus");
    if (ancien) ancien.remove();
    var P = partsDe(s), p = P[i] || [], k = i + 1, t = P.length;
    var esc = function (x) { return String(x || "").replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
    var d = document.createElement("div");
    d.id = "cplus";
    d.setAttribute("role", "status");
    d.setAttribute("aria-live", "polite");
    document.body.appendChild(d);
    d.innerHTML = '<i class="hc" aria-hidden="true" style="--p:100%"></i><span class="cpt">' +
      '<b class="frx">Étape ' + k + ' / ' + t + ' lue en entier · +1 cœur</b>' +
      '<b class="arn" lang="ar" dir="rtl">أتممت المقطع ' + chiffresAr(k) + ' / ' + chiffresAr(t) + ' · +١ قلب</b>' +
      (p[2] ? '<small class="frx">' + esc(p[2]) + '</small>' : '') +
      (p[3] ? '<small class="arn" lang="ar" dir="rtl">' + esc(p[3]) + '</small>' : '') + '</span>';
    setTimeout(function () { d.remove(); }, 5000);
  }
  var coeurEnAttente = null;
  // Même classement sur l'accueil et à la fin d'une sourate.
  const motsParSourate = [29,6116,3481,3747,2804,3050,3320,1233,2498,1833,1917,1777,853,830,655,1844,1556,1579,961,1335,1169,1274,1050,1316,893,1318,1151,1430,976,817,546,372,1287,883,775,725,860,733,1172,1219,794,860,830,346,488,643,539,560,347,373,360,312,360,342,351,379,574,472,445,348,221,175,180,241,287,249,333,300,258,217,226,285,199,255,164,243,181,173,179,133,104,80,169,107,109,61,72,92,137,82,54,71,40,27,34,72,30,94,36,40,36,28,14,33,23,17,25,10,26,19,23,15,23,20];
  // Ordre traditionnel du début de révélation (Tanzil — Revelation Order).
  // Ce rang indicatif ne date pas tous les versets d'une sourate.
  const ORDRE_REVELATION = [96,68,73,74,1,111,81,87,92,89,93,94,103,100,108,102,107,109,105,113,114,112,53,80,97,91,85,95,106,101,75,104,77,50,90,86,54,38,7,72,36,25,35,19,20,56,26,27,28,17,10,11,12,15,6,37,31,34,39,40,41,42,43,44,45,46,51,88,18,16,71,14,21,23,32,52,67,69,70,78,79,82,84,30,29,83,2,8,3,33,60,4,99,57,47,13,55,76,65,98,59,24,22,63,58,49,66,64,61,62,48,5,9,110];
  const RANG_REVELATION = new Map(ORDRE_REVELATION.map((n,i)=>[n,i]));
  function classement(tri, dispo) {
    const taille = n => tri.startsWith("m-") ? motsParSourate[n-1] : dispo[n].versets;
    return (a,b) => {
      if (tri === "messager") return (RANG_REVELATION.get(a)??Infinity)-(RANG_REVELATION.get(b)??Infinity) || a-b;
      if (tri === "alpha") return dispo[a].fr.localeCompare(dispo[b].fr,"fr",{sensitivity:"base"}) || a-b;
      if (!/^[mv]-(asc|desc)$/.test(tri)) return a-b;
      return (taille(a)-taille(b)) * (tri.endsWith("desc") ? -1 : 1) || a-b;
    };
  }
  function prochaine(s) {
    const dispo = Object.fromEntries(SOURATES.map(x => [x.n,x]));
    const ordre = SOURATES.map(x => x.n).sort(classement(get("tri-sourates") || "coran", dispo));
    const pos = ordre.indexOf(s);
    for (let i=1;i<ordre.length;i++) {
      const n = ordre[(pos+i)%ordre.length];
      const k = lus.indexOf("0",OFF[n-1]);
      if (k>=0 && k<OFF[n]) return {fiche:dispo[n], verset:k-OFF[n-1]+1};
    }
  }
  // Arrivée depuis un fil pédagogique : finir une sourate, puis revenir au même fil.
  function origineFilSourate(){
    if(self!==top)return null;
    try {
      const o=history.state?.retourContextuel,base=new URL("../",location.href);
      if(!o||o.cible!==location.href)return null;
      const u=new URL(o.source,base);
      if(u.origin!==base.origin||!u.pathname.startsWith(base.pathname))return null;
      const page=u.pathname.slice(base.pathname.length);
      if(page==="fatiha.html"&&/^#famille-[1-7](?:-|$)/.test(u.hash))return {url:u.href,historique:o.historique};
      if(["fil-or.html","atlas.html","index.html",""].includes(page)&&/^[1-7]$/.test(u.searchParams.get("fil")||""))return {url:u.href,historique:o.historique};
    }catch{}
    return null;
  }
  function feliciteSourate(s) {
    if (document.getElementById("felic")) return;
    const c = coeurs(s), nom = nomS(s), total = totalCoeurs();
    const p = 100*compte([0,N])/N;
    const pctTexte = p<0.1 ? "&lt; 0,1" : (p<10 ? Math.floor(p*10)/10 : Math.floor(p)).toLocaleString("fr-CA");
    const d = document.createElement("dialog");
    d.id="felic";
    d.className="fsour";
    d.setAttribute("aria-labelledby","fin-nom");
    d.innerHTML = `<div class="fc">
      <div class="etoile-fin">${rubHizb}</div>
      <div id="fin-nom"><div class="arx" lang="ar" dir="rtl">أتممت قراءة سورة ${nom[1]}</div>
      <div class="frx">Sourate ${nom[0]} terminée</div></div>
      <div class="priere"><div class="arx" lang="ar" dir="rtl">تَقَبَّلَ اللَّهُ مِنْكَ</div>
      <div class="frx">Qu’Allah accepte ta lecture.</div></div>
      ${(()=>{const n=((lectures()[s]||{}).c)||0;return n?`<div class="fois-fin"><span class="frx">Lue ${n} fois en entier</span><span class="arn" lang="ar" dir="rtl">قرأتها كاملة ${n} مرة</span></div>`:""})()}
      <div class="bilan-fin"><i class="hc gain" aria-hidden="true"></i> <span class="frx">+${c.t} cœur${c.t>1?"s":""} · ${total} au total</span>
      <span class="arn" lang="ar" dir="rtl">القلوب المكتسبة <bdi>+${c.t}</bdi> · المجموع ${total}</span></div>
      <div class="avance-fin"><span class="frx">Coran lu</span><span class="arn">نسبة القراءة</span><b>${pctTexte} %</b></div>
      <div class="piste"><div style="width:${p}%"></div></div>
      <button type="button" class="suite-fin" hidden></button>
      <div class="liens-fin"><button type="button" class="relire-fin"><span class="frx">↻ Relire depuis le début</span><span class="arn">إعادة القراءة من البداية</span></button><button type="button" class="retour-sourates"><span class="frx">Toutes les sourates</span><span class="arn">جميع السور</span></button><button type="button" class="vers-favoris"><span class="frx">Favoris</span><span class="arn">المفضلة</span></button>
      ${self.attestationSourate && c.fini ? '<button type="button" data-att="'+s+'"><span class="frx">Voir l’attestation</span><span class="arn">عرض الشهادة</span></button>' : ""}</div>
    </div>`;
    const carte=d.querySelector(".fc"), suite=d.querySelector(".suite-fin"), fil=origineFilSourate();
    function continuer() {
      if (!d.isConnected) return;
      if(fil){
        suite.innerHTML='<span class="frx">Retour au fil de lecture</span><span class="arn" dir="rtl">العودة إلى مسار القراءة</span>';suite.hidden=false;
        suite.onclick=()=>{const retour=document.querySelector("#ligne .maison[data-retour-contextuel]");if(retour?.href===fil.url)retour.click();else if(fil.historique&&history.length>1)history.back();else location.href=fil.url};
        return;
      }
      const cible=prochaine(s);
      if (!cible) return;
      const f=cible.fiche;
      suite.innerHTML=`<span class="frx">Continuer avec ${f.fr} ›</span><span class="arn" dir="rtl">متابعة القراءة مع سورة ${f.ar}</span>`;
      suite.hidden=false;
      suite.onclick=()=>lecture.ouvrir(f.n,cible.verset,"../"+f.page+(f.n===1?"#lire":""));
    }
    d.querySelector(".relire-fin").onclick=()=>{
      d.close();
      if (typeof self.go==="function") { self.go(0); return; }
      set(cle(s)+"-v",1); location.reload();
    };
    // Retour à l’accueil avec le filtre étoile (sourates favorites) allumé.
    d.querySelector(".vers-favoris").onclick=()=>{
      set("filtre-favoris",1);
      location.href="../";
    };
    if(fil)d.querySelector(".retour-sourates").remove();
    else d.querySelector(".retour-sourates").onclick=()=>{
      set("accueil-vue","sourates");
      set("filtre-favoris",0);
      location.href="../";
    };
    d.addEventListener("close",()=>d.remove());
    d.onclick=e=>{ if (!e.target.closest("button")) d.close(); };
    d.onkeydown=e=>e.stopPropagation();
    let debut;
    d.addEventListener("touchstart",e=>{debut=e.touches.length===1 && carte.scrollTop<=0 ? e.touches[0] : null;},{passive:true});
    d.addEventListener("touchend",e=>{
      const fin=e.changedTouches[0];
      if (debut && fin.clientY-debut.clientY>60 && Math.abs(fin.clientX-debut.clientX)<45) d.close();
      debut=null;
    },{passive:true});
    document.body.appendChild(d);
    if (fil||self.SOURATES) continuer();
    else {
      const script=document.createElement("script");
      script.src="../sourates.js";
      script.onload=continuer;
      document.head.appendChild(script);
    }
    d.showModal();
    requestAnimationFrame(()=>d.classList.add("on"));
  }

  // Carte de félicitations quand un ḥizb ou un juz’ est lu en entier
  function felicite(t, n) {
    var ar = function (x) { return String(x).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); };
    var tot = t === "h" ? 60 : 30, f = 0, k;
    for (k = 1; k <= tot; k++) if (fini(t === "h" ? hizb(k) : juz(k))) f++;
    var seg = ""; for (k = 1; k <= tot; k++) seg += '<i class="' + (fini(t === "h" ? hizb(k) : juz(k)) ? "ok" : "") + (k === n ? " ici" : "") + '"></i>';
    var motA = t === "h" ? "الحزب" : "الجزء", motF = t === "h" ? "Ḥizb" : "Juz’";
    var d = document.createElement("div"); d.id = "felic"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", motF + " " + n + " lu en entier");
    d.innerHTML = '<div class="fc"><div class="orn">' + rubHizb + '</div><div class="fa">أتممتَ ' + motA + ' ' + ar(n) + '</div><div class="ff frx">' + motF + ' ' + n + ' lu en entier</div>' +
      '<div class="fb">بارك الله فيك</div><div class="seg s' + tot + '">' + seg + '</div><div class="fp"><b>' + f + '</b> / ' + tot + ' <span class="frx">' + (t === "h" ? "ḥizb lus" : "juz’ lus") + '</span> <span class="arx">' + (t === "h" ? "حزبًا مقروءًا" : "جزءًا مقروءًا") + '</span></div>' +
      '<button type="button">Continuer <span class="arx">متابعة</span></button></div>';
    document.body.appendChild(d);
    requestAnimationFrame(function () { requestAnimationFrame(function () { d.classList.add("on"); }); });
    d.addEventListener("click", function () { d.classList.remove("on"); setTimeout(function () { d.remove(); }, 350); });
  }

  // Khatm : tout le Coran lu
  function attestationConservee() {
    try { return JSON.parse(get("khatm-attestation") || "null"); } catch (e) { return null; }
  }
  function cloturerKhatm() {
    if (!N || resteK() !== 0) return null;
    var attestation = { date: new Date().toISOString(), coeurs: totalCoeurs() };
    var vide = new Array(N + 1).join("0");
    try {
      localStorage.setItem("khatm-attestation", JSON.stringify(attestation));
      localStorage.setItem("lus", vide);
      lus = vide;
      localStorage.removeItem("dernier");
      for (var n = 1; n <= VC.length; n++) {
        localStorage.removeItem(cle(n) + "-seen");
        localStorage.removeItem(cle(n) + "-v");
      }
    } catch (e) { return null; }
    return attestation;
  }
  function actualiserProgression() {
    var progression = get("lus");
    if (progression && progression.length === N) lus = progression;
  }
  addEventListener("pageshow", actualiserProgression);
  addEventListener("storage", function (e) {
    if (e.key === "lus") actualiserProgression();
  });

  function khatm(attestation) {
    attestation = attestation || cloturerKhatm();
    if (!attestation) return;
    var o = document.getElementById("felic"); if (o) o.remove();
    var pl = ""; for (var i = 0; i < 46; i++) { var g = i % 3 === 0; pl += '<i class="' + (g ? "po" : "hc") + '" style="--p:100%;left:' + (Math.random() * 100).toFixed(1) + '%;animation-delay:' + (Math.random() * 4).toFixed(2) + 's;animation-duration:' + (4 + Math.random() * 3).toFixed(2) + 's;--s:' + (0.7 + Math.random() * 0.9).toFixed(2) + '"></i>'; }
    var d = document.createElement("div"); d.id = "felic"; d.className = "fkhatm"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", "Coran terminé");
    d.innerHTML = '<div class="pluie" aria-hidden="true">' + pl + '</div><div class="fc"><div class="orn"><i class="hc big2" style="--p:100%"></i></div><div class="fa">ختمتَ القرآن</div><div class="ff frx">Tu as terminé le Coran</div>' +
      '<div class="fb">تقبّل الله منك · بارك الله فيك</div><div class="fp" dir="ltr"><b>' + N + '</b> <span class="frx">versets</span> · <b>' + attestation.coeurs + '</b> ❤</div>' + boutonKhatm() +
      '<button type="button">Continuer <span class="arx">متابعة</span></button></div>';
    document.body.appendChild(d);
    requestAnimationFrame(function () { requestAnimationFrame(function () { d.classList.add("on"); }); });
    d.addEventListener("click", function () { d.classList.remove("on"); setTimeout(function () { d.remove(); }, 350); });
  }

  // ---- Attestation de khatm (seulement quand les 6 236 versets sont lus)
  function arN(x) { return String(x).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); }
  function resteK() { return N - compte([0, N]); }
  // Même image pour l’aperçu, l’enregistrement et le partage.
  function dessinerAttestation({s, date, gain, versets}) {
    const c = document.createElement("canvas");
    c.width=1080; c.height=1350;
    const x=c.getContext("2d"), [fr,ar]=s ? nomS(s) : ["Le Saint Coran","القرآن الكريم"];
    const or=x.createLinearGradient(0,0,1080,0);
    ["#ad7b35","#ffe29b","#dba652","#fff0b3","#af7933"].forEach((v,i)=>or.addColorStop(i/4,v));
    const fond=x.createRadialGradient(540,390,20,540,500,880);
    fond.addColorStop(0,"#292319"); fond.addColorStop(.6,"#131312"); fond.addColorStop(1,"#07090a");
    x.fillStyle=fond; x.fillRect(0,0,1080,1350);
    function rosace(cx,cy,r){
      x.save(); x.translate(cx,cy); x.beginPath();
      for(let i=0;i<8;i++){
        x.moveTo(0,-r); x.lineTo(.27*r,-.65*r); x.lineTo(0,-.31*r);
        x.lineTo(-.27*r,-.65*r); x.closePath(); x.rotate(Math.PI/4);
      }
      x.stroke(); x.restore();
    }
    x.strokeStyle=or; x.lineWidth=2;
    x.globalAlpha=.23;
    for(let i=0;i<=12;i++)for(let j=0;j<16;j++)rosace(i*90,j*90,45);
    x.globalAlpha=1;
    const arche=new Path2D("M540 66 C455 145 114 156 114 340 Q114 380 76 400 V1198 Q140 1198 140 1262 H940 Q940 1198 1004 1198 V400 Q966 380 966 340 C966 156 625 145 540 66Z");
    x.fillStyle=fond; x.fill(arche); x.lineWidth=3; x.stroke(arche);
    x.lineWidth=5; x.strokeRect(25,25,1030,1300);
    x.lineWidth=1.5; x.strokeRect(39,39,1002,1272);
    for(const i of [111,969])for(const j of [111,1239])rosace(i,j,52);
    x.lineWidth=3; rosace(540,197,68);
    x.beginPath(); x.arc(540,197,12,0,Math.PI*2); x.fillStyle=or;x.fill();
    function filet(y){
      x.lineWidth=2;x.beginPath();
      for(const k of [-1,1]){
        x.moveTo(540+k*32,y); x.lineTo(540+k*270,y);
      }
      x.stroke(); x.save(); x.translate(540,y);x.rotate(Math.PI/4);
      x.fillStyle=or;x.fillRect(-9,-9,18,18);x.restore();
    }
    const ivoire="#fff4d9", doux="#e0cda6";
    function ligne(txt,y,taille,couleur,rtl=false,gras=400){
      x.direction=rtl?"rtl":"ltr"; x.textAlign="center";
      x.font=gras+" "+taille+"px "+(rtl?"Amiri":"Literata")+", serif";
      x.fillStyle=couleur;x.fillText(txt,540,y,844);
    }
    ligne(s?"شهادة قراءة":"شهادة ختم القرآن",344,67,or,true);
    ligne(s?"ATTESTATION DE LECTURE":"ATTESTATION DE KHATM",411,36,ivoire,false,600);
    filet(467);
    ligne(s?"سورة "+ar:ar,616,116,or,true,700);
    ligne(s?"Sourate "+fr:fr,765,60,ivoire,false,600);
    ligne(s?"J’ai lu cette sourate en entier.":"J’ai lu le Coran en entier.",842,39,doux);
    ligne(s?"قرأتُ هذه السورة كاملةً":"قرأتُ القرآن كاملًا",915,50,doux,true);
    filet(969);
    const stats=s?"Nº "+s+"   ·   "+versets+" versets":"114 sourates   ·   6 236 versets   ·   30 juz’";
    ligne(stats+"   ·   "+gain+(gain>1?" cœurs":" cœur"),1053,34,or,false,600);
    ligne(new Date(date).toLocaleDateString("fr-FR",{day:"numeric",month:"long",year:"numeric"}),1118,37,ivoire);
    ligne("Le Coran mot à mot",1210,31,doux,false,600);
    return c;
  }

  async function apercuAttestation(info, texte) {
    if(document.querySelector("#apercu-att[open]")) return;
    const arabe=R.dataset.langue==="ar";
    const d=document.createElement("dialog");
    d.id="apercu-att"; d.setAttribute("aria-labelledby","titre-att");
    d.innerHTML=`<style>
      #apercu-att{box-sizing:border-box;width:min(96vw,510px);max-width:none;max-height:94vh;max-height:94dvh;padding:14px;margin:auto;border:1px solid #ac843b;border-radius:20px;background:#10100f;color:#fff2cf;overflow:auto;overscroll-behavior:contain;font:15px Literata,serif}
      #apercu-att::backdrop{background:#000c}
      #apercu-att header,#apercu-att footer{display:flex;align-items:center;justify-content:space-between;gap:10px}
      #apercu-att img{display:block;width:100%;height:auto;max-height:62vh;max-height:62dvh;object-fit:contain;margin:10px auto}
      #apercu-att [hidden]{display:none!important}
      #apercu-att details{margin:10px 0;color:#e1cb97;font-size:14px;cursor:pointer;overflow-wrap:anywhere}
      #apercu-att button,#apercu-att a{display:grid;place-items:center;box-sizing:border-box;min-height:46px;flex:1;border:1px solid #967534;background:none;color:inherit;border-radius:12px;font:inherit;text-decoration:none;cursor:pointer;padding:6px}
      #apercu-att header button{flex:0 0 42px;min-height:42px;border:none;font-size:27px}
      #apercu-att footer button{background:#edc76a;color:#211705;font-weight:600}
      html:has(#apercu-att[open]){overflow:hidden}
    </style>
    <header><strong id="titre-att">${arabe?"معاينة الشهادة":"Aperçu de l’attestation"}</strong><button autofocus aria-label="${arabe?"إغلاق":"Fermer"}">×</button></header>
    <img hidden><p role="status">${arabe?"جارٍ التحضير…":"Préparation de l’image…"}</p>
    <details hidden><summary>${arabe?"رسالة المشاركة":"Message de partage"}</summary><p dir="auto"></p></details>
    <footer hidden><a>${arabe?"تنزيل":"Télécharger"}</a><button hidden>${arabe?"مشاركة":"Partager"}</button></footer>`;
    const img=d.querySelector("img"), statut=d.querySelector("[role=status]"), lien=d.querySelector("a"), partager=d.querySelector("footer button");
    img.alt=info.s?"Attestation de lecture de la sourate "+nomS(info.s)[0]:"Attestation de lecture complète du Coran";
    d.querySelector("details p").textContent=texte;
    d.querySelector("header").classList.add("entete-retour");
    const retour=lecture.retour(d.querySelector("header button"));
    retour.parentElement.prepend(retour);
    retour.onclick=()=>d.close();
    d.onclick=e=>{if(e.target===d||e.target===img)d.close()};
    d.onkeydown=e=>e.stopPropagation();
    d.onclose=()=>{if(lien.href)URL.revokeObjectURL(lien.href);d.remove()};
    document.body.appendChild(d);d.showModal();
    try{
      if(document.fonts)await Promise.allSettled(["400 50px Amiri","700 124px Amiri","400 39px Literata","600 62px Literata"].map(f=>document.fonts.load(f,f.includes("Amiri")?"سورة القرآن":"Sourate Ibrâhîm cœur")));
      if(!d.open)return;
      const blob=await new Promise(resolve=>dessinerAttestation(info).toBlob(resolve,"image/png"));
      if(!d.open)return;
      if(!blob)throw Error("PNG");
      lien.download=info.s?"attestation-sourate-"+info.s+".png":"attestation-khatm.png";
      img.src=lien.href=URL.createObjectURL(blob);
      await img.decode();
      if(!d.open)return;
      img.hidden=false;statut.hidden=true;d.querySelector("footer").hidden=false;
      const fichier=new File([blob],lien.download,{type:"image/png"});
      const fichiers={files:[fichier]};
      if(navigator.share && navigator.canShare?.(fichiers)){
        partager.hidden=false;d.querySelector("details").hidden=false;
        partager.onclick=async()=>{
          partager.disabled=true;statut.hidden=true;
          try{await navigator.share({...fichiers,text:texte})}
          catch(e){if(e.name!=="AbortError"){
            statut.textContent=arabe?"تعذرت المشاركة، يمكنك تنزيل الصورة.":"Partage indisponible. Tu peux télécharger l’image.";
            statut.hidden=false;
          }}finally{partager.disabled=false}
        };
      }
    }catch(e){
      statut.textContent=arabe?"تعذر عرض الشهادة.":"Impossible de préparer l’aperçu. Ferme cette fenêtre et réessaie.";
      statut.hidden=false;
    }
  }
  function alerteK(m) {
    var o = document.getElementById("attx"); if (o) o.remove();
    o = document.createElement("div"); o.id = "attx"; o.setAttribute("role", "status"); o.textContent = m; document.body.appendChild(o);
    o.onclick = function () { o.remove(); }; setTimeout(function () { if (o.parentNode) o.remove(); }, 4500);
  }
  function attestationKhatm() {
    var r = resteK();
    var attestation = attestationConservee() || (r === 0 ? { date: new Date().toISOString(), coeurs: totalCoeurs() } : null);
    if (!attestation) { alerteK("Encore " + r + " verset" + (r > 1 ? "s" : "") + " à lire avant l'attestation de khatm."); return false; }
    var txt = "J'ai lu le Coran en entier, verset par verset (ختم القرآن). Je te propose de le terminer à ton tour ! https://laminebenhabiles.github.io/coran-mot-a-mot/khatm.html";
    apercuAttestation({date:attestation.date,gain:attestation.coeurs},txt);
    return true;
  }
  function boutonKhatm() {
    var r = attestationConservee() ? 0 : resteK();
    return '<button type="button" class="attk' + (r > 0 ? " off" : "") + '" data-attk="1">Voir l’attestation de khatm <span class="arx">عرض شهادة الختم</span>' +
      (r > 0 ? '<small>Encore ' + r + ' verset' + (r > 1 ? "s" : "") + ' à lire · بقي ' + arN(r) + '</small>' : "") + '</button>';
  }
  var cssK = document.createElement("style");
  cssK.textContent = "button.attk{display:block;width:100%;margin:0 0 10px;border:2px solid #f0cf6e!important;background:linear-gradient(160deg,#e9c46a,#b8860f 60%,#7d5508)!important;color:#fffaf0!important;border-radius:14px;min-height:52px;padding:8px 16px;font:700 16.5px Literata,serif;cursor:pointer;box-shadow:0 6px 18px -8px rgba(125,85,8,.8)}button.attk .arx{display:block;color:#fff3c4!important;font-family:Amiri,serif}button.attk small{display:block;font:400 12.5px Literata,serif;opacity:.95;margin-top:2px}button.attk.off{filter:grayscale(.85);opacity:.7}" +
    "#attx{position:fixed;left:50%;bottom:calc(24px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:120;max-width:340px;width:calc(100% - 32px);background:#231c15;color:#fbf0d2;border:1px solid #c9a227;border-radius:14px;padding:12px 16px;font:15px/1.45 Literata,serif;text-align:center;box-shadow:0 12px 30px -10px rgba(0,0,0,.6)}";
  (document.head || R).appendChild(cssK);
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-attk]"); if (!b) return;
    e.preventDefault(); e.stopPropagation(); attestationKhatm();
  }, true);

  function jourActivite() {
    var now = new Date();
    return now.getFullYear() + "-" + String(now.getMonth()+1).padStart(2,"0") + "-" + String(now.getDate()).padStart(2,"0");
  }

  // Mots lus à l'écran (idée de Lamine) : chaque verset resté affiché 2 s ajoute tous ses mots,
  // à chaque nouvelle arrivée sur ce verset (une relecture compte de nouveau).
  function motsLus() {
    var m; try { m = JSON.parse(get("mots-lus") || "{}"); } catch (e) { m = {}; }
    if (!m || typeof m !== "object") m = {};
    if (typeof m.t !== "number") m.t = 0; if (!m.j || typeof m.j !== "object") m.j = {};
    return m;
  }
  try { localStorage.removeItem("objectif-mots"); } catch (e) {} // objectif retiré (Lamine, 2026-12-12)
  function objectifMots() { try { var o = JSON.parse(get("objectif-mots") || "null"); return o && o.s ? o : null; } catch (e) { return null; } }
  function choisirObjectif(n) { if (!n) { try { localStorage.removeItem("objectif-mots"); } catch (e) {} return null; } var o = { s: +n, depart: motsLus().t, date: jourActivite() }; set("objectif-mots", JSON.stringify(o)); return o; }
  function etatObjectif() {
    var o = objectifMots(); if (!o) return null;
    var cible = motsParSourate[o.s - 1] || 1, fait = Math.max(0, motsLus().t - o.depart);
    return { s: o.s, cible: cible, fait: Math.min(fait, cible), pct: Math.min(100, 100 * fait / cible), atteint: fait >= cible, date: o.date };
  }
  function ajouterMots(n) {
    if (!(n > 0)) return;
    var avant = etatObjectif(), m = motsLus(), j = jourActivite();
    m.t += n; m.j[j] = (m.j[j] || 0) + n; set("mots-lus", JSON.stringify(m));
    var apres = etatObjectif();
    if (avant && !avant.atteint && apres && apres.atteint) {
      var nm = nomS(apres.s);
      toast(R.dataset.langue === "ar" ? "قرأتَ ما يعادل سورة " + nm[1] : "Équivalent de " + nm[0] + " atteint : " + apres.cible.toLocaleString("fr-FR") + " mots lus");
    }
  }
  // Lectures complètes de chaque sourate : +1 chaque fois que tous ses versets ont été comptés
  // (2 s à l'écran) depuis la lecture complète précédente. Au départ, une sourate déjà finie compte 1.
  function lectures() {
    var L; try { L = JSON.parse(get("lectures-sourates") || "null"); } catch (e) { L = null; }
    if ((!L || typeof L !== "object") && !VC.length) return {};
    if (!L || typeof L !== "object") {
      L = {}; for (var n = 1; n <= VC.length; n++) if (fini(rng(n, 1, VC[n - 1]))) L[n] = { c: 1, d: "" };
      set("lectures-sourates", JSON.stringify(L));
    }
    return L;
  }
  function passeVerset(s, v) {
    var t = VC[s - 1]; if (!t) return;
    var P; try { P = JSON.parse(get("passe-sourates") || "{}"); } catch (e) { P = {}; } if (!P || typeof P !== "object") P = {};
    var b = typeof P[s] === "string" && P[s].length === t ? P[s] : new Array(t + 1).join("0");
    b = b.slice(0, v - 1) + "1" + b.slice(v);
    if (b.indexOf("0") === -1) {
      var L = lectures(), e = L[s] || { c: 0 }; e.c = (e.c || 0) + 1; e.d = jourActivite(); L[s] = e;
      set("lectures-sourates", JSON.stringify(L)); delete P[s];
    } else P[s] = b;
    set("passe-sourates", JSON.stringify(P));
  }
  try { lectures(); } catch (e) {} // point de départ, avant toute nouvelle lecture
  var vuCle = "", compteCle = "", vuMinuteur = 0;
  function motsDuVerset(v) {
    try { if (typeof D !== "undefined" && D[v - 1] && D[v - 1].n === v && D[v - 1].w) return D[v - 1].w.length; } catch (e) {}
    return 0;
  }
  function validerVerset(s, v) {
    var k = s + ":" + v; if (k === compteCle) return;
    clearTimeout(vuMinuteur); compteCle = k; ajouterMots(motsDuVerset(v)); passeVerset(s, v);
  }
  // Un verset compte dès qu'il est affiché à l'écran (idée de Lamine : les mots qui passent sous les yeux),
  // une fois par arrivée : revenir dessus plus tard, ou relire la sourate, le compte de nouveau.
  function compterVerset(s, v) { vuCle = s + ":" + v; validerVerset(s, v); }
  // « Terminer » sur le dernier verset : il est lu, on le compte tout de suite.
  document.addEventListener("click", function (e) {
    if (!e.target.closest || !e.target.closest("#next.fin") || !vuCle || vuCle === compteCle) return;
    var p = vuCle.split(":"); validerVerset(+p[0], +p[1]);
  }, true);
  // Une relecture depuis le début recompte le verset 1, même si on y était déjà.
  document.addEventListener("click", function (e) { if (e.target.closest && e.target.closest(".relire-fin, #bvre")) compteCle = ""; }, true);

  // Mots consultés : une fiche ouverte pendant la lecture est mémorisée pour la révision.
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("#ar button.w, #flip button.fw");
    if (!b) return;
    var m = location.pathname.match(/\/sourates\/(\d+)-/);
    if (!m) return;
    var num = +m[1], v = document.getElementById("vn"), verset = v && +(v.textContent.match(/\d+/) || [0])[0];
    var arabe = b.textContent.trim();
    if (!arabe || !verset) return;
    compterClicMot();
    setTimeout(function () {
      var fiche = document.getElementById("sheet");
      if (!fiche || !fiche.classList.contains("open")) return;
      var sens = fiche.querySelector(".fr");
      if (!sens || !sens.textContent.trim()) return;
      memoriserMot(num,verset,b.dataset.i,arabe,sens.textContent.trim());
    }, 50);
  }, true);
  function compterClicMot(){
    try {
      var historique = JSON.parse(get("activite-clics-mots-v2") || "{}");
      if (!historique || typeof historique !== "object" || Array.isArray(historique)) historique = {};
      var jour = jourActivite();
      historique[jour] = (historique[jour] || 0) + 1;
      set("activite-clics-mots-v2", JSON.stringify(historique));
    } catch (_) {}
  }
  function memoriserMot(num,verset,index,arabe,fr){
      try {
        var clef = "mots-consultes", liste = JSON.parse(localStorage.getItem(clef) || "[]");
        if (!Array.isArray(liste)) liste = [];
        var id = num + ":" + verset + ":" + index;
        var entree = {id:id,ar:arabe,fr:fr,s:num,v:verset,date:Date.now()};
        var precedente = liste.find(function (x) { return x.id === id; });
        entree.dateAvantCompteur = precedente ? (precedente.dateAvantCompteur !== undefined ? precedente.dateAvantCompteur : precedente.date) : null;
        liste = liste.filter(function (x) { return x.id !== id; });
        liste.unshift(entree);
        localStorage.setItem(clef, JSON.stringify(liste.slice(0,500)));
      } catch (_) {}
  }
  function consulterMot(num,verset,index,arabe,fr){
    compterClicMot();
    memoriserMot(num,verset,index,arabe,fr);
  }
  function estAllah(t) { return /^[وفبتأك]{0,2}(الله|لله)م?$/.test(t.replace(/[^\u0621-\u063A\u0641-\u064A\u0671]/g, "").replace(/\u0671/g, "ا")); }
  function estRahman(t) { return t.replace(/[^ء-غف-يٱ]/g, "").slice(-4) === "رحمن"; }
  self.lecture = {
    estAllah,estRahman,
    consulterMot,
    khatm: khatm, boutonKhatm: boutonKhatm, attestationKhatm: attestationKhatm, apercuAttestation,
    classement, motsParSourate, rubHizb, anneau,
    lectures: lectures,
    mots: { lus: motsLus, objectif: etatObjectif, choisir: choisirObjectif, nom: nomS },
    coeurs: coeurs, totalCoeurs: totalCoeurs,
    terminerSourate: function (s) { if (!VC[s - 1]) return false; if (!fini(rng(s, 1, VC[s - 1]))) {
        const v = lus.indexOf("0", OFF[s-1])-OFF[s-1]+1;
        toast(R.dataset.langue==="ar" ? "لم تقرأ الآية " + v : "Lecture incomplète · Verset " + v + " à lire");
        return true;
      } if (s === 114 && compte([0, N]) === N) khatm(); else feliciteSourate(s); return true; },
    lu: function (s, v) { return lus.charAt(idx(s, v)) === "1"; },
    hizb: hizb, juz: juz, pct: pct, fini: fini, compte: compte, position: position, RUB: RUB, total: N,
    lus: function () { return compte([0, N]); },
    dernier: function () { var d = (get("dernier") || "").split(":"); return d.length === 2 ? { s: +d[0], v: +d[1] } : null; },
    effacer: function () { lus = new Array(N + 1).join("0"); set("lus", lus); for (var n = 1; n <= VC.length; n++) { try { localStorage.removeItem(cle(n) + "-seen"); } catch (e) {} } },
    // à appeler quand un verset s'affiche
    vu: function (s, v) {
      if (!VC[s - 1] || v < 1 || v > VC[s - 1]) return;
      actualiserProgression();
      var p = position(s, v), H = hizb(p.h), J = juz(p.j), avantH = fini(H), avantJ = fini(J);
      var PP = partsDe(s), Pi = -1; for (var q = 0; q < PP.length; q++) if (v >= PP[q][0] && v <= PP[q][1]) { Pi = q; break; }
      var SR = rng(s, 1, VC[s - 1]), avantS = fini(SR), PR = Pi >= 0 ? rng(s, PP[Pi][0], PP[Pi][1]) : null, avantP = PR ? fini(PR) : true;
      if (lus.charAt(p.i) !== "1") { lus = lus.slice(0, p.i) + "1" + lus.slice(p.i + 1); set("lus", lus); }
      // Activité quotidienne : une consultation par verset et par jour, même en relecture.
      try {
        var jour = jourActivite();
        var hist = JSON.parse(get("activite-versets") || "{}");
        if (!hist || typeof hist !== "object" || Array.isArray(hist)) hist = {};
        var entry = hist[jour] && typeof hist[jour] === "object" ? hist[jour] : {};
        var ss = String(s), verses = Array.isArray(entry[ss]) ? entry[ss] : [];
        if (!verses.includes(v)) { verses.push(v); entry[ss] = verses; hist[jour] = entry; set("activite-versets", JSON.stringify(hist)); }
      } catch (e) {}
      set("dernier", s + ":" + v);
      compterVerset(s, v);
      var el = document.getElementById("jz");
      if (!el) { var pg = document.getElementById("page"), vn = document.querySelector(".vnum"); el = document.createElement("div"); el.id = "jz"; el.className = "jz"; if (pg) { el.classList.add("haut"); pg.appendChild(el); } else if (vn) vn.after(el); else el = null; }
      if (el) {
        var ar = function (n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); };
        var dj = p.debut && p.r % 8 === 0, dh = p.debut && !dj;
        var txt = '<span class="tg' + (dj ? " deb" : "") + '" title="Juz’ ' + p.j + (dj ? " : début" : "") + '"><i>جزء</i><b>' + p.j + '</b></span>' +
          '<span class="tg' + (dh ? " deb" : "") + '" title="Ḥizb ' + p.h + (p.q ? " · " + Q[p.q] : "") + (dh ? " : début" : "") + '"><i>حزب</i><b>' + p.h + '</b><s style="--q:' + (p.q * 25) + '%" aria-hidden="true"></s></span>';
        var deb = "";
        if (p.debut) deb = p.r % 8 === 0 ? rubHizb + " Début du Juz’ " + p.j : p.q === 0 ? rubHizb + " Début du Ḥizb " + p.h : rubHizb + " " + Q[p.q] + " du Ḥizb " + p.h;
        el.innerHTML = '<span class="tgs">' + txt + '</span>' + (deb && !el.classList.contains("haut") ? '<b class="deb">' + deb + "</b>" : "");
      }
      var attestation = cloturerKhatm();
      if (attestation) { khatm(attestation); return; }
      // La félicitation de sourate est réservée au clic explicite sur « Terminer ».
      if (!avantS && fini(SR)) return;
      // Un verset long coupé en fragments : le cœur arrive avec son dernier fragment, à la vraie fin de la partie.
      // vu() est appelé avant l'affichage du fragment : on regarde la carte juste après (marque de fin ﴿n﴾ ou « … »).
      if (coeurEnAttente && coeurEnAttente.s + ":" + coeurEnAttente.v !== s + ":" + v) coeurEnAttente = null;
      if (!avantP && fini(PR)) coeurEnAttente = { s: s, v: v, i: Pi };
      if (coeurEnAttente) setTimeout(function () {
        var c = coeurEnAttente, ar = document.getElementById("ar");
        if (!c || c.s !== s || c.v !== v) return;
        if (ar && (self.mesureLecturePrete === false || ar.querySelector(".suite"))) return;
        coeurEnAttente = null;
        coeurPlus(c.s, c.i);
      }, 0);
      if (!reperes()) return;
      if (!avantJ && fini(J)) felicite("j", p.j);
      else if (!avantH && fini(H)) felicite("h", p.h);
    },
    // ouvrir une sourate à un verset précis
    partiesDe: partsDe,
    verset: function (s) { return +get(cle(s) + "-v") || 0; },
    ouvrir: function (s, v, page) { set(cle(s) + "-v", v); location.href = page; },
    // écouter un verset (récitation de Mishary Alafasy, fichiers de quran.com)
    ecouter: function (s, v, btn) {
      if (audio && !audio.paused) { lecture.stop(); return; }
      lecture.stop();
      var z = function (n) { return ("00" + n).slice(-3); };
      audio = new Audio("https://verses.quran.com/Alafasy/mp3/" + z(s) + z(v) + ".mp3");
      bouton = btn;
      var maj = function (on) { if (bouton) { bouton.setAttribute("aria-pressed", on); bouton.textContent = on ? "■ Arrêter" : "▶ Écouter"; } };
      // Répétition de l'audio (V46) : le nombre de fois est relu à chaque fin, il peut donc changer pendant l'écoute.
      var son = audio, dites = 0, rep = lecture.repetitionAudio;
      var signaler = function (n) { if (rep) rep.enCours(n); };
      audio.onended = function () {
        if (son !== audio) return;
        dites++; signaler(dites);
        if (rep && dites < rep.fois()) { son.currentTime = 0; son.play().catch(function () { maj(false); signaler(0); }); return; }
        maj(false); signaler(0);
      };
      audio.onerror = function () { maj(false); toast("Écoute impossible : il faut une connexion internet."); };
      maj(true);
      audio.play().catch(function () { maj(false); });
    },
    stop: function () { if (audio) { audio.pause(); audio = null; } if (bouton) { bouton.setAttribute("aria-pressed", "false"); bouton.textContent = "▶ Écouter"; } if (lecture.repetitionAudio) lecture.repetitionAudio.enCours(0); }
  };
  var audio = null, bouton = null;
  // Longs versets : coupés en cartes aux signes d'arrêt du muṣḥaf (ۖ ۗ ۚ ۛ ۘ ۙ), autant de mots que l'écran en affiche sans descendre.
  // Conserver les bornes d'un verset durant la session : un changement de
  // hauteur (barres du navigateur, rotation) ne doit pas faire sauter de mots.
  var fragmentsMesures = new WeakMap();
  self.morceaux = function (ws) {
    var memorise = fragmentsMesures.get(ws);
    if (memorise) return memorise;
    var m = self.MESURE && self.MESURE(ws);
    function garder(M) { if (m && self.mesureLecturePrete) fragmentsMesures.set(ws, M); return M; }
    var tient = m ? m.tient : function (a, b) { return b - a <= 40; };
    if (tient(0, ws.length)) return garder([[0, ws.length]]);
    var M = [], d = 0, last = -1;
    for (var i = 0; i < ws.length; i++) {
      if (!tient(d, i + 1) && last >= d + 2) { M.push([d, last + 1]); d = last + 1; }
      if (/[\u06D6-\u06DB]/.test(ws[i].a) && ws.length - (i + 1) >= 3) last = i;
    }
    M.push([d, ws.length]);
    return garder(M);
  };

  var khatmAnterieur = cloturerKhatm();
  document.addEventListener("DOMContentLoaded", function () {
    if (khatmAnterieur && !document.getElementById("felic")) khatm(khatmAnterieur);
    var b = document.getElementById("theme"), cc = document.getElementById("cc");
    if (!b && cc) { b = document.createElement("button"); b.id = "theme"; b.type = "button"; cc.appendChild(b); cc.hidden = false; }
    if (b) b.onclick = self.basculerTheme;
    if (b && !document.getElementById("kenzy") && document.getElementById("ccOn")) { var k = document.createElement("button"); k.id = "kenzy"; k.type = "button"; k.className = b.className; k.onclick = self.basculerKenzy; b.after(k); }
    majTheme();
    if (cc && !document.getElementById("rep")) { var r = document.createElement("button"); r.id = "rep"; r.type = "button"; r.onclick = self.basculerReperes; cc.appendChild(r); }
    majRep();
  });
})();

(() => {
  const source = document.currentScript?.src;
  if (!source) return;
  const audience = document.createElement("script");
  audience.src = new URL("audience.js?v=visites1", source).href;
  audience.async = true;
  const charger = () => document.head.appendChild(audience);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", charger, { once: true });
  else charger();
})();

// Raccourcis communs aux pages et aux sourates.
(() => {
  const source = document.currentScript?.src;
  if (!source || window.top !== window.self) return;
  const racine = new URL("../", source);
  function installerRaccourcis() {
    const barre = document.querySelector(".raccourcis-accueil") || document.createElement("div");
    if (!barre.children.length) {
      barre.innerHTML = "\n<button id=\"reglages\" type=\"button\" aria-label=\"Réglages\" title=\"Réglages\"><svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z\"/></svg></button>\n<a id=\"raccourci-favoris\" href=\"favoris.html\" aria-label=\"Mes favoris\" title=\"Mes favoris\"><span aria-hidden=\"true\">★</span></a>\n<a id=\"raccourci-noms\" href=\"noms-allah.html\" aria-label=\"Les noms d’Allah\" title=\"Les noms d’Allah\"><span lang=\"ar\" dir=\"rtl\" aria-hidden=\"true\">الله</span></a>\n";
      for (const lien of barre.querySelectorAll("a")) {
        lien.href = new URL(lien.getAttribute("href"), racine).href;
      }
      barre.querySelector("#reglages").onclick = () => location.assign(new URL("index.html#reglages-rapides", racine).href);
    }
    const rubriques = [
      ["Lire", "./", "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14","اقرأ"],
      ["Explorer", "explorer.html", "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM16 8l-2.5 5.5L8 16l2.5-5.5z","استكشف"],
      ["Apprendre", "vocabulaire.html", "M3 5h12M8 3v2M5 8q3 5 7 7M12 5q-1 7-9 11M13 20l4-10 4 10M15 16h4","تعلّم"],
      ["Pratiquer", "pratiquer.html", "M12 20S3 14 3 8.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 9 1.5C21 14 12 20 12 20z","تدبّر"],
      ["Mon espace", "espace.html", "M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21v-2a8 8 0 0 1 16 0v2","مساحتي"],
      ["Activité", "activite.html", "M4 5h16v16H4zM8 3v4m8-4v4M4 10h16M8 17v-2m4 2v-4m4 4v-1","النشاط"],
      ["Favoris", "favoris.html", null, "المفضلة"],
      ["Noms d’Allah", "noms-allah.html", null, "أسماء الله الحسنى"],
      ["Prophètes", "prophetes.html", "M12 2l3 4 5 1-1 5 1 5-5 1-3 4-3-4-5-1 1-5-1-5 5-1zM12 8l3 4-3 4-3-4z","الأنبياء"],
      ["Personnages", "personnages.html", "M12 4a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM5 20v-2a7 7 0 0 1 14 0v2M3 9a2.5 2.5 0 0 1 3-3M21 9a2.5 2.5 0 0 0-3-3","الشخصيات"],
      ["Thèmes", "themes.html", "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z","المواضيع"],
      ["Questions", "questions.html", "M4 4h16v13H9l-5 4zM9 8a3 3 0 1 1 5 2c-2 1-2 2-2 3m0 2h.01","الأسئلة"],
      ["Atlas coranique", "atlas.html", "M12 3v5M12 16v5M3 12h5m8 0h5M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z","أطلس القرآن"],
      ["Paraboles", "paraboles.html", "M10 7H4.5v6H10V7zm0 6c0 2.4-1.2 3.9-3.6 4.6M19.5 7H14v6h5.5V7zm0 6c0 2.4-1.2 3.9-3.6 4.6","الأمثال"],
      ["Bonnes nouvelles et avertissements", "annonces.html", "M3 9h5l12-5v15L8 14H3zM8 9v5m-3 0 2 6h4l-2-5","بشارة ونذارة"],
      ["Sîra", "sira.html", "M5 6h14v12H5zM5 6a2 2 0 0 1 0-4h14a2 2 0 0 1 0 4M5 18a2 2 0 0 0 0 4h14a2 2 0 0 0 0-4M9 10h6m-6 4h4","السيرة"],
      ["Tesbih", "tesbih.html", "M12 3a2 2 0 1 0 .01 0M7.5 5.5a1.6 1.6 0 1 0 .01 0M16.5 5.5a1.6 1.6 0 1 0 .01 0M5 10a1.6 1.6 0 1 0 .01 0M19 10a1.6 1.6 0 1 0 .01 0M6 14.6a1.6 1.6 0 1 0 .01 0M18 14.6a1.6 1.6 0 1 0 .01 0M12 17v4m-2 0h4","التسبيح"],
      ["Dans ma vie", "vie.html", "M12 8a4 4 0 1 0 .01 0M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4","في حياتي"],
      ["Terminer le Coran", "khatm.html", "M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z","ختم القرآن"]
    ];
    if (barre.dataset.installee) return;
    barre.dataset.installee = "oui";
    const reglages = barre.querySelector("#reglages");
    const liens = new Map();
    for (const [nom, chemin, dessin] of rubriques) {
      const el = dessin ? document.createElement("a") :
        barre.querySelector(chemin === "favoris.html" ? "#raccourci-favoris" : "#raccourci-noms");
      el.title = nom;
      el.setAttribute("aria-label", CoranUI.lib(nom,rubriques.find(x=>x[1]===chemin)?.[3]||nom));
      if (dessin) el.innerHTML = '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="' + dessin + '"/></svg>';
      else if (chemin === "favoris.html") el.innerHTML = CoranUI.favoris(true);
      else el.innerHTML = '<span class="ic-allah" lang="ar" dir="rtl" aria-hidden="true">الله</span>';
      const court = chemin==="noms-allah.html"?"Allah":chemin==="khatm.html"?"Khatm":chemin==="vie.html"?"Ma vie":chemin==="annonces.html"?"Annonces":nom;
      const lib = document.createElement("small"); lib.className = "lib"; lib.textContent = document.documentElement.dataset.langue==="ar" ? (rubriques.find(x=>x[1]===chemin)?.[3]||court) : court; el.append(lib);
      el.href = new URL(chemin, racine).href;
      if (location.pathname.replace(/index\.html$/, "") === new URL(el.href).pathname) el.setAttribute("aria-current", "page");
      liens.set(chemin, el);
    }
    // Badge du nombre de sourates favorites (clé « sourates-fav ») sur l'étoile Favoris
    const favLien = liens.get("favoris.html");
    const badgeFav = document.createElement("b");
    badgeFav.className = "badge-fav";
    badgeFav.setAttribute("aria-hidden", "true");
    favLien.append(badgeFav);
    function majBadgeFav() {
      let n = 0;
      try { const L = JSON.parse(localStorage.getItem("sourates-fav")); if (Array.isArray(L)) n = new Set(L).size; } catch {}
      badgeFav.hidden = !n;
      badgeFav.textContent = n > 99 ? "99+" : String(n);
      favLien.setAttribute("aria-label", CoranUI.lib(n ? "Favoris, " + n + " sourate" + (n > 1 ? "s" : "") + " favorite" + (n > 1 ? "s" : "") : "Favoris", n ? "المفضلة، عدد السور: " + n : "المفضلة"));
    }
    majBadgeFav();
    window.addEventListener("pageshow", majBadgeFav);
    window.addEventListener("storage", e => { if (e.key === "sourates-fav" || e.key === null) majBadgeFav(); });
    document.addEventListener("visibilitychange", () => { if (!document.hidden) majBadgeFav(); });
    document.addEventListener("click", () => setTimeout(majBadgeFav, 0));
    // Tesbih dans l'en-tête de l'accueil, sous l'engrenage des réglages
    if (document.querySelector(".entete-accueil") && !document.getElementById("tesbih-haut")) {
      const t = document.createElement("a");
      t.id = "tesbih-haut";
      t.href = new URL("tesbih.html", racine).href;
      t.title = "Tesbih التسبيح";
      t.setAttribute("aria-label", "Tesbih");
      t.innerHTML = '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="4" r="2"/><circle cx="7.5" cy="6" r="1.6"/><circle cx="16.5" cy="6" r="1.6"/><circle cx="5" cy="10.5" r="1.6"/><circle cx="19" cy="10.5" r="1.6"/><circle cx="6.5" cy="15" r="1.6"/><circle cx="17.5" cy="15" r="1.6"/><path d="M12 16v6" stroke="currentColor" stroke-width="1.8"/></svg>';
      document.body.append(t);
    }
    const cle = "coran-menu-bas-v1";
    const cleMode = "coran-menu-mode-v2";
    const defaut = Object.entries(CoranUI.routes).filter(([,r])=>r[2]===null).map(([p])=>p==="index.html"?"./":p);
    let choix = defaut.slice(), personnalise=false, boutonMode;
    const sectionActive = () => CoranUI.univers();
    const cases = new Map();
    let info;
    function afficher() {
      if (!reglages.querySelector(".lib")) { const lib = document.createElement("small"); lib.className = "lib"; lib.textContent = CoranUI.lib("Réglages","الإعدادات"); reglages.append(lib); }
      const enHaut = !(document.querySelector("nav.bar") && document.getElementById("page"));
      if (enHaut) { reglages.classList.add("reglages-haut"); document.body.append(reglages); }
      const visibles=personnalise ? choix : defaut;
      for(const [id,lien] of liens) { const meme = location.pathname.replace(/index\.html$/, "") === new URL(lien.href).pathname; if (personnalise?meme:id===sectionActive()) lien.setAttribute("aria-current","page"); else lien.removeAttribute("aria-current"); }
      barre.replaceChildren(...visibles.map(id => liens.get(id)), ...(enHaut ? [] : [reglages]));
      barre.style.gridTemplateColumns = "repeat(" + (visibles.length + (enHaut ? 0 : 1) || 1) + ",minmax(0,1fr))";
      if(boutonMode){boutonMode.checked=personnalise; document.documentElement.dataset.menuPersonnalise=personnalise?"oui":"non";}
      for (const [id, caseMenu] of cases) {
        caseMenu.checked = choix.includes(id);
        caseMenu.disabled = !personnalise || (!caseMenu.checked && choix.length >= 5);
        caseMenu.parentElement.querySelector("small").textContent = caseMenu.checked ? choix.indexOf(id)+1 : "";
      }
      if (info) info.textContent = personnalise ? choix.length + "/5 · " + (choix.length === 5 ? "Décoche un raccourci pour en ajouter un autre." : "Les raccourcis apparaissent dans l’ordre de sélection.") : "Les quatre onglets sont affichés. Active le menu personnalisé pour retrouver tes anciens raccourcis ou les modifier.";
    }
    function chargerMenu() {
      try {
        const liste = JSON.parse(localStorage.getItem(cle));
        personnalise=localStorage.getItem(cleMode)==="oui";
        choix = Array.isArray(liste) ? [...new Set(liste.map(id => id==="comprendre.html" ? "explorer.html" : id).filter(id => liens.has(id)))].slice(0,5) : defaut.slice();
        if(!choix.length)choix=defaut.slice();
      } catch { choix = defaut.slice(); personnalise=false; }
      afficher();
    }
    function sauverMenu(liste) {
      if(!liste.length){afficher();return;}
      choix = liste;
      afficher();
      try { localStorage.setItem(cle, JSON.stringify(choix)); }
      catch { info.textContent = "Impossible de mémoriser ce choix sur cet appareil."; }
    }
    const panneau = document.getElementById("rg");
    if (panneau) {
      const menu = document.createElement("details");
      menu.id = "choix-menu-bas";
      menu.innerHTML = '<summary>Menu du bas <span lang="ar" dir="rtl">القائمة السفلية</span></summary><p>Touche un nom pour ouvrir une rubrique, ou active les raccourcis personnalisés.</p><p role="status"></p>';
      info = menu.querySelector('[role="status"]');
      menu.addEventListener("click", e => e.stopPropagation());
      menu.addEventListener("touchend", e => e.stopPropagation());
      const modeLigne=document.createElement("div"); const modeLabel=document.createElement("label"); modeLabel.textContent="Utiliser mes raccourcis personnalisés"; modeLabel.htmlFor="menu-mode-personnalise"; modeLabel.style.flex="1"; boutonMode=document.createElement("input"); boutonMode.type="checkbox"; boutonMode.id="menu-mode-personnalise"; boutonMode.onchange=()=>{personnalise=boutonMode.checked;try{localStorage.setItem(cleMode,personnalise?"oui":"non")}catch{}afficher()}; modeLigne.append(modeLabel,boutonMode); menu.append(modeLigne);
      rubriques.forEach(([nom,id,,ar],i) => {
        const ligne = document.createElement("div");
        const lien = document.createElement("a");
        lien.href = liens.get(id).href;
        lien.textContent = nom;
        const arabe = document.createElement("span");
        arabe.lang = "ar";
        arabe.dir = "rtl";
        arabe.textContent = ar || ["السور","الكلمات","النشاط"][i];
        lien.append(arabe);
        const caseMenu = document.createElement("input");
        caseMenu.type = "checkbox";
        caseMenu.setAttribute("aria-label", nom + " dans le menu du bas");
        caseMenu.onchange = () => sauverMenu(caseMenu.checked ? [...choix,id].slice(0,5) : choix.filter(x => x !== id));
        cases.set(id,caseMenu);
        ligne.append(lien,document.createElement("small"),caseMenu);
        menu.append(ligne);
      });
      const reset = document.createElement("button");
      reset.type = "button";
      reset.textContent = "Rétablir le menu par défaut";
      reset.onclick = () => {personnalise=false;try{localStorage.setItem(cleMode,"non")}catch{}sauverMenu(defaut.slice())};
      const terminer = document.createElement("button");
      terminer.type = "button";
      terminer.textContent = "Terminé";
      terminer.style.fontWeight = "bold";
      terminer.onclick = () => {
        menu.open = false;
        document.getElementById("rgScrim").click();
      };
      menu.append(reset, terminer);
      panneau.querySelector(".poig").after(menu);
    }
    chargerMenu();
    window.addEventListener("pageshow", e => { if (e.persisted) chargerMenu(); });
    window.addEventListener("storage", e => { if (e.key === cle || e.key === cleMode || e.key === null) chargerMenu(); });
    barre.className = "raccourcis-accueil";
    barre.setAttribute("role", "navigation");
    barre.setAttribute("aria-label", CoranUI.lib("Navigation principale", "التنقل الرئيسي"));
    if (document.querySelector("nav.bar") && document.getElementById("page")) barre.classList.add("dans-lecteur");
    barre.setAttribute("role", "navigation");
    barre.setAttribute("aria-label", "Navigation principale");
    window.addEventListener("hashchange",()=>afficher());
    const style = document.createElement("style");
    style.textContent = `
      body > .raccourcis-accueil{
        position:fixed;inset:auto 0 0;z-index:8;display:grid;direction:ltr;
        grid-template-columns:repeat(6,minmax(0,1fr));box-sizing:border-box;
        max-width:720px;margin:auto;background:var(--card,var(--bg));color:var(--mut);
        border-top:1px solid var(--line);box-shadow:0 -4px 18px #0001;
        padding:3px env(safe-area-inset-right,0px) calc(3px + env(safe-area-inset-bottom,0px)) env(safe-area-inset-left,0px)
      }
      body:not(.dec) > .raccourcis-accueil.dans-lecteur{display:none}
      body > .raccourcis-accueil > :is(a,button){
        box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;
        min-width:0;width:100%;height:54px;border:0;padding:0;background:none;
        color:inherit;text-decoration:none;cursor:pointer;border-radius:12px
      }
      body > .raccourcis-accueil > a[aria-current=page]{
        color:var(--red);background:color-mix(in srgb,var(--red) 10%,transparent)
      }
      body > .raccourcis-accueil > #raccourci-favoris{color:var(--or,#d4af37)}
      body > .raccourcis-accueil > #raccourci-noms{color:var(--or,#d9b65a)}
      body > .raccourcis-accueil .ic-allah{display:block;height:22px;font:700 14.5px/26px Amiri,serif;overflow:visible}
      body:not(:has(.entete-accueil)) main > h1:not(.compact){font-size:15px!important;color:var(--mut);font-weight:600;display:flex!important;justify-content:space-between;align-items:center;gap:8px;padding-inline-end:44px;margin:0 0 8px!important;min-height:40px;line-height:1.2}
      body:not(:has(.entete-accueil)) main > h1:not(.compact) span{display:inline!important;font-size:18px!important;margin:0!important;text-align:end}
      @media(max-width:365px){
        body:not(:has(.entete-accueil)) main > h1:not(.compact){flex-direction:column;gap:1px;align-items:flex-start;justify-content:center}
      }
      body:not(:has(.entete-accueil)) main{padding-top:calc(env(safe-area-inset-top,0px) + 14px)!important}
      body > #reglages.reglages-haut{position:absolute;top:calc(env(safe-area-inset-top,0px) + 14px);right:12px;z-index:7;width:40px;height:40px;display:grid;place-items:center;border:0;border-radius:50%;background:none;color:var(--mut);cursor:pointer;padding:0}
      body > #reglages.reglages-haut .lib{display:none}
      body:has(.entete-accueil) > #reglages.reglages-haut{top:calc(env(safe-area-inset-top,0px) + 6px)}
      body > #tesbih-haut{position:absolute;top:calc(env(safe-area-inset-top,0px) + 48px);right:12px;z-index:7;width:40px;height:40px;display:grid;place-items:center;border-radius:50%;color:var(--mut);text-decoration:none}
      body > #tesbih-haut svg{width:22px;height:22px}
      body > #tesbih-haut:focus-visible{outline:2px solid currentColor}
      body > .raccourcis-accueil > #raccourci-favoris{position:relative}
      body > .raccourcis-accueil .badge-fav{position:absolute;top:3px;left:calc(50% + 5px);min-width:17px;height:17px;box-sizing:border-box;padding:0 4px;border-radius:9px;background:var(--red);color:var(--bg);border:1.5px solid var(--card,var(--bg));font:700 10px/14px system-ui,-apple-system,sans-serif;text-align:center;letter-spacing:0;pointer-events:none;font-variant-numeric:tabular-nums}
      body > .raccourcis-accueil .badge-fav[hidden]{display:none}
      body > #reglages.reglages-haut:focus-visible{outline:2px solid currentColor}
      body > .raccourcis-accueil > :is(a,button) > svg{width:22px;height:22px;flex:none}
      body > .raccourcis-accueil .lib{font:10.5px/1.1 Literata,Georgia,serif;letter-spacing:.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
      body > .raccourcis-accueil > [aria-current=page] .lib{font-weight:700}
      .raccourcis-accueil > :focus-visible{outline:2px solid currentColor;outline-offset:-3px}
      .entete-accueil{display:block}
      .retour-univers{display:inline-flex;align-items:center;min-height:44px;color:var(--red);text-decoration:none;font-size:13px;margin:0 0 8px}
      #choix-menu-bas label{font-size:14px;color:var(--ink)}
      #choix-menu-bas{margin:12px 0;border:1px solid var(--line);padding:0 12px;border-radius:14px}
      #choix-menu-bas summary{padding:12px 0;cursor:pointer;color:var(--red);font-weight:bold}
      #choix-menu-bas span{margin-inline-start:8px;font:18px Amiri,serif;color:var(--mut)}
      #choix-menu-bas p{font-size:13px;color:var(--mut);margin:0 0 8px}
      #choix-menu-bas div{display:flex;align-items:center;gap:6px;border-top:1px solid var(--line)}
      #choix-menu-bas a{flex:1;text-decoration:none;color:var(--ink);padding:10px 0;font-size:14px}
      #choix-menu-bas small{color:var(--red)}
      #choix-menu-bas input{width:22px;height:22px;accent-color:var(--red);margin:11px;cursor:pointer}
      #choix-menu-bas button{color:var(--red);background:none;border:0;font:inherit;font-size:14px;min-height:44px;cursor:pointer}
      body > .espace-raccourcis{height:calc(63px + env(safe-area-inset-bottom,0px));pointer-events:none}
      body:not(.dec) > .espace-raccourcis.dans-lecteur{display:none}
      @media print{body > .raccourcis-accueil,body > .espace-raccourcis{display:none}}
    `;
    document.head.appendChild(style);
    const espace = document.createElement("div");
    espace.className = "espace-raccourcis" + (barre.classList.contains("dans-lecteur") ? " dans-lecteur" : "");
    espace.setAttribute("aria-hidden", "true");
    document.body.append(barre, espace);
    document.querySelectorAll("nav.onglets").forEach(nav => nav.remove());
    // Les anciennes sous-navigations sont remplacées par un retour vers le bon univers.
    for(const nav of document.querySelectorAll("nav.duo")) if(nav.getAttribute("aria-label")==="Explorer"){const a=document.createElement("a");a.className="retour-univers";a.href=new URL(location.pathname.endsWith("/prophetes.html")?"personnages.html#prophetes":"explorer.html",racine).href;a.textContent=location.pathname.endsWith("/prophetes.html")?"‹ Personnages":"‹ Explorer";nav.replaceWith(a)}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", installerRaccourcis, {once:true});
  else installerRaccourcis();
})();

/* Commande commune aux versets du lecteur et aux extraits. */
(() => {
  const icone = '<svg width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10a9 9 0 0 1 15-5l3 3m0-5v5h-5M21 14a9 9 0 0 1-15 5l-3-3m0 5v-5h5"/></svg>';
  const style = document.createElement("style");
  style.textContent = `
    #retourner-verset,#repeter-sourate,.tourner-extrait{display:inline-flex;align-items:center;justify-content:center;flex:none;cursor:pointer;color:var(--red);padding:0;background:var(--card);width:42px;height:42px;border-radius:50%;border:1px solid var(--line)}
    #retourner-verset,#repeter-sourate{position:absolute;left:12px;bottom:12px;z-index:3}
    #repeter-sourate{touch-action:manipulation;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
    #repeter-sourate svg{pointer-events:none}
    #repeter-sourate[data-n]:not([data-n="0"]){background:var(--red);border-color:var(--red);color:var(--card)}
    #repeter-sourate b{font:700 16px/1 Literata,serif;pointer-events:none}
    #info-repetition{position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 8px);transform:translateX(-50%);z-index:70;width:max-content;max-width:90vw;box-sizing:border-box;padding:8px 15px;border:1px solid var(--line);border-radius:18px;background:var(--card);color:var(--ink);font:600 14px/1.4 Literata,serif;text-align:center;box-shadow:0 8px 28px #0005;pointer-events:none}
    #info-repetition small{display:block;font-weight:400;color:var(--mut);font-size:12px}
    #info-repetition .arx{display:block;font:18px/1.4 Amiri,serif;color:var(--red)}
    .tourner-extrait{margin-inline-start:auto;border:none;background:transparent}
    .fv .h button.tourner-extrait{color:var(--red)}
    .tourner-extrait svg,#retourner-verset svg{pointer-events:none}
    .ref:has(.tourner-extrait){align-items:center}
    .contenu-biface{display:block;cursor:pointer}
    .contenu-biface[data-face="fr"] > :first-child,.contenu-biface[data-face="ar"] > :last-child{display:none!important}
    .ex .ouvrir-extrait,.vs .ouvrir-extrait{background:none;border:none;font:inherit;color:inherit;padding:0;cursor:pointer;text-align:start;flex:1}
    @media(prefers-reduced-motion:no-preference){
      .contenu-biface.change > *{animation:face-verset .28s ease-out}
      @keyframes face-verset{from{transform:perspective(600px) rotateY(80deg);opacity:.3}to{transform:none;opacity:1}}
    }
  `;
  document.head.appendChild(style);
  const revisionStyle = document.createElement("style");
  revisionStyle.textContent = `
    #revision .rev-carte, #cartes .cf{position:relative;box-sizing:border-box;width:100%;touch-action:pan-y;perspective:1100px;color:var(--ink);font-family:inherit}
    #revision .rev-carte{margin:8px 0;min-height:clamp(160px,calc(100dvh - 405px - env(safe-area-inset-top) - env(safe-area-inset-bottom)),310px);padding:30px 10px}
    .rev-carte .plateau,.cf .plateau{width:100%;display:grid;grid-template-columns:minmax(0,1fr);transform-style:preserve-3d;transition:transform .45s cubic-bezier(.4,.2,.2,1)}
    [aria-pressed=true]>.plateau{transform:rotateY(180deg)}
    .plateau>[data-cote]{grid-area:1/1;align-self:center;display:block;-webkit-backface-visibility:hidden;backface-visibility:hidden;overflow-wrap:anywhere}
    .plateau>[data-cote=fr]{transform:rotateY(180deg)}
    .plateau>[aria-hidden=true]{pointer-events:none}
    .repere-retour{position:absolute;bottom:8px;left:10px;display:flex;color:var(--red);pointer-events:none}
    #revision .rev-navigation{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
    #revision .rev-navigation button{min-height:44px;padding:7px 3px}
    #revision button:disabled{opacity:.45;cursor:default}
    #revision .rev-note,#revision .rev-ref{text-align:center;display:block;margin:6px 0}
    #revision .rev-ar{color:var(--or,var(--red))}
    #revision .rev-fr{font:600 18px/1.5 Literata,Georgia,serif}
    #cartes .cf{min-height:0;overflow-y:auto;font-size:16px}
    @media(prefers-reduced-motion:reduce){.rev-carte .plateau,.cf .plateau{transition:none}}
  `;
  document.head.appendChild(revisionStyle);
  window.navigationCarte = (carte, avancer, active=()=>true, options={}) => {
    // Charte : une seule convention de geste pour toutes les séries de cartes.
    // Droite = suivante en mode muṣḥaf ; haut = suivante en mode immersif.
    if(!carte)return;
    const root=document.documentElement;
    carte.dataset.navigationCartes="oui";
    const mode=()=>window.modeNavigationCarte();
    const exclus="input,textarea,select,[contenteditable=true],[data-sans-swipe],#coeur,#partage,#son,#auto-lecture,#repeter-sourate,#compteur-tesbih,#ligne,#aide-lecture";
    let origine=null, verrou=null, bloqueClick=0;
    const signal=options.signal, ec=(el,evt,fn,opts={})=>el.addEventListener(evt,fn,{...opts,...(signal?{signal}:{})});
    function peutDefiler(target,dy){
      // Une zone de texte réellement déroulante doit pouvoir atteindre son bord avant de changer de carte.
      for(let el=target instanceof Element?target:null;el;el=el.parentElement){
        const css=getComputedStyle(el);
        if(/auto|scroll/.test(css.overflowY)&&el.scrollHeight>el.clientHeight+4){
          if(dy<0&&el.scrollTop<el.scrollHeight-el.clientHeight-3||dy>0&&el.scrollTop>3)return true;
        }
        if(el===carte)break;
      }
      const r=carte.getBoundingClientRect(), hauteur=window.visualViewport?.height||innerHeight;
      if(r.height>hauteur-30&&((dy<0&&r.bottom>hauteur+8)||(dy>0&&r.top< -8)))return true;
      return false;
    }
    function sens(dx,dy,m,seuil){
      const principal=m==="vertical"?dy:dx, secondaire=m==="vertical"?dx:dy;
      if(Math.abs(principal)<seuil||Math.abs(principal)<Math.abs(secondaire)*1.5)return 0;
      return m==="vertical"?(principal<0?1:-1):(principal>0?1:-1);
    }
    function transition(delta){
      if(options.animer===false||window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)return;
      const el=typeof options.animationElement==="function"?options.animationElement():carte;
      if(!el||typeof el.animate!=="function")return;
      const offset=mode()==="vertical"?"translateY("+(delta>0?22:-22)+"px)":"translateX("+(delta>0?-22:22)+"px)";
      el.animate([{transform:offset,opacity:.65},{transform:"none",opacity:1}],{duration:180,easing:"ease-out"});
    }
    function naviguer(delta){
      if(!active())return false;
      const changement=avancer(delta);
      if(changement===false)return false;
      transition(delta);return true;
    }
    ec(carte,"touchstart",e=>{
      const target=e.target instanceof Element?e.target:null;
      if(!active()||e.touches.length!==1||target?.closest(exclus)||options.cible&&!target?.closest(options.cible)){origine=null;return;}
      const t=e.touches[0];origine={x:t.clientX,y:t.clientY,id:t.identifier,target,mode:mode(),temps:Date.now()};verrou=null;bloqueClick=0;
    },{passive:true});
    ec(carte,"touchmove",e=>{
      if(!origine)return;
      if(e.touches.length!==1||!active()){origine=null;return;}
      const t=e.touches[0],dx=t.clientX-origine.x,dy=t.clientY-origine.y;
      if(t.identifier!==origine.id){origine=null;return;}
      if(verrou===null&&Math.max(Math.abs(dx),Math.abs(dy))>=10){
        if(!sens(dx,dy,origine.mode,8)||origine.mode==="vertical"&&peutDefiler(origine.target,dy)){origine=null;return;}
        verrou=true;
      }
      if(verrou&&e.cancelable)e.preventDefault();
    },{passive:false});
    ec(carte,"touchcancel",()=>{origine=null;verrou=null},{passive:true});
    ec(carte,"touchend",e=>{
      const d=origine;origine=null;verrou=null;
      const t=[...e.changedTouches].find(x=>x.identifier===d?.id);
      if(!d||!t||e.touches.length||!active()||Date.now()-d.temps>1200||mode()!==d.mode)return;
      const dx=t.clientX-d.x,dy=t.clientY-d.y,delta=sens(dx,dy,d.mode,50);
      if(!delta||d.mode==="vertical"&&peutDefiler(d.target,dy))return;
      if(e.cancelable)e.preventDefault();
      bloqueClick=Date.now()+400;
      naviguer(delta);
    },{passive:false});
    ec(carte,"click",e=>{if(e.isTrusted&&Date.now()<bloqueClick){e.preventDefault();e.stopImmediatePropagation()}}, {capture:true});
    const clavier=options.clavier===false?null:options.clavier==="document"?document:carte;
    if(clavier)ec(clavier,"keydown",e=>{
      if(!active()||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.target?.closest?.("input,textarea,select,[contenteditable=true]"))return;
      const delta=({ArrowDown:1,ArrowUp:-1,ArrowLeft:1,ArrowRight:-1})[e.key];
      if(!delta)return;
      if(["ArrowDown","ArrowUp"].includes(e.key)&&peutDefiler(e.target,delta>0?-1:1))return;
      e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)naviguer(delta);
    },{capture:clavier===document});
    return naviguer;
  };
  window.carteRevision = (carte, avancer) => {
    if(avancer) navigationCarte(carte,avancer);
    function face(fr){
      carte.setAttribute("aria-pressed",String(fr));
      carte.querySelector('[data-cote="ar"]').setAttribute("aria-hidden",String(fr));
      carte.querySelector('[data-cote="fr"]').setAttribute("aria-hidden",String(!fr));
    }
    carte.addEventListener("click",()=>{
      if(carte.querySelector(".plateau")) face(carte.getAttribute("aria-pressed")!=="true");
    });
    return (ar,fr)=>{
      const plateau=document.createElement("span");
      plateau.className="plateau";
      for(const [lang,element] of [["ar",ar],["fr",fr]]){
        element.dataset.cote=lang;
        element.lang=lang;
        element.dir=lang==="ar"?"rtl":"ltr";
        plateau.appendChild(element);
      }
      const signe=document.createElement("span");
      signe.setAttribute("aria-hidden","true");
      signe.className="repere-retour";
      signe.innerHTML=icone;
      carte.replaceChildren(plateau,signe);
      face(!!self.frDabord?.());
    };
  };
  window.boutonVerset = () => '<button type="button" class="tourner-extrait" aria-label="Retourner le verset" title="Retourner le verset" aria-pressed="'+!!self.frDabord?.()+'">'+icone+'</button>';
  window.faceVerset = () => self.frDabord?.() ? 'fr' : 'ar';
  document.addEventListener("click", e => {
    if(e.target.closest(".mot-extrait")) return;
    const cible = e.target.closest(".tourner-extrait,.contenu-biface");
    if (!cible) return;
    const bloc = cible.closest(".fv,.vs,.ex,.carte") || cible.parentElement.parentElement;
    const contenu = bloc.querySelector(".contenu-biface");
    const bouton = bloc.querySelector(".tourner-extrait");
    if (!contenu || !bouton) return;
    e.stopPropagation();
    const dos = contenu.dataset.face === "ar";
    contenu.dataset.face = dos ? "fr" : "ar";
    contenu.classList.add("change");
    bouton.setAttribute("aria-pressed",String(dos));
  },true);
  // Répéter la sourate : chaque toucher ajoute un tour ; à « Terminer », la lecture reprend au verset 1
  // et le compteur baisse d'un. Appui long = remise à zéro. Pas dans une carte affichée par Thèmes (cadre).
  let tours = 0, infoMinuterie;
  const arN = n => String(n).replace(/\d/g, c => "٠١٢٣٤٥٦٧٨٩"[c]);
  const enArabe = () => document.documentElement.dataset.langue === "ar";
  function info(fr, ar, aide) {
    let o = document.getElementById("info-repetition");
    if (!o) { o = document.createElement("div"); o.id = "info-repetition"; o.setAttribute("role", "status"); document.body.appendChild(o); }
    o.innerHTML = (enArabe() ? "" : `<span class="frx">${fr}</span>`) + (document.documentElement.dataset.langue === "fr" ? "" : `<span class="arx" lang="ar" dir="rtl">${ar}</span>`) + (aide && !enArabe() ? `<small>${aide}</small>` : "");
    clearTimeout(infoMinuterie); infoMinuterie = setTimeout(() => o.remove(), 2200);
  }
  self.repetition = {
    reste: () => tours,
    // appelé quand on touche « Terminer » : vrai si la sourate repart du début
    boucler() {
      if (tours <= 0 || typeof self.go !== "function") return false;
      tours--; maj(); self.go(0);
      if (tours === Infinity) { info("Depuis le début · sans fin", "من البداية · بلا توقف"); return true; }
      info(tours ? `Depuis le début · encore ${tours} fois` : "Depuis le début · dernier tour",
           tours ? `من البداية · بقي ${arN(tours)}` : "من البداية · المرة الأخيرة");
      return true;
    }
  };
  let maj = () => {};
  // Icône « boucle » distincte du ↻ qui retourne la carte (Français / Arabe).
  const iconeBoucle = '<svg width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m17 2 4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3"/></svg>';
  function boutonRepeter(carte) {
    const b = document.createElement("button");
    b.type = "button"; b.id = "repeter-sourate";
    maj = () => {
      b.dataset.n = tours;
      b.innerHTML = tours ? `<b dir="ltr">${tours === Infinity ? "∞" : tours + "×"}</b>` : iconeBoucle;
      b.title = tours === Infinity ? "Répéter la sourate sans fin (toucher : arrêter)" : tours ? `Répéter la sourate encore ${tours} fois (appui long : remettre à zéro)` : "Répéter la sourate depuis le début (appui long : sans fin)";
      b.setAttribute("aria-label", b.title);
      document.dispatchEvent(new Event("repetition-change"));
    };
    // Appui long = sans fin si rien n'est réglé, sinon remise à zéro. Sur iPhone, le toucher qui suit un appui long peut arriver comme un
    // « click » (parfois précédé d'un second pointerdown) : on l'ignore s'il suit une remise à zéro ou s'il a duré.
    let appui, debut = 0, remiseA = 0;
    const remettre = () => { remiseA = Date.now(); if (!tours) { tours = Infinity; maj(); info("Répéter la sourate sans fin", "تكرار السورة بلا توقف", "Toucher pour arrêter"); return; } tours = 0; maj(); info("Répétition arrêtée", "أُلغي التكرار"); };
    b.addEventListener("pointerdown", () => { if (Date.now() - remiseA < 1000) return; debut = Date.now(); clearTimeout(appui); appui = setTimeout(remettre, 600); });
    for (const ev of ["pointerup", "pointercancel", "pointerleave"]) b.addEventListener(ev, () => clearTimeout(appui));
    b.addEventListener("contextmenu", e => e.preventDefault());
    b.addEventListener("touchstart", e => { if (e.cancelable) e.preventDefault(); }, { passive: false });
    b.addEventListener("touchend", e => { if (e.cancelable) e.preventDefault(); clearTimeout(appui); toucher(); }, { passive: false });
    function toucher() {
      clearTimeout(appui);
      if (Date.now() - remiseA < 1000) return;
      if (debut && Date.now() - debut >= 500) { debut = 0; remettre(); return; }
      debut = 0;
      if (tours === Infinity) { tours = 0; maj(); info("Répétition arrêtée", "أُلغي التكرار"); return; }
      tours = Math.min(99, tours + 1); maj();
      info(`Répéter la sourate : ${tours} fois`, `تكرار السورة ${arN(tours)} ${tours > 1 && tours < 11 ? "مرات" : "مرة"}`, "À la fin, elle reprend au verset 1 · appui long pour annuler");
    }
    // sur écran tactile, touchend gère tout (le click est empêché) ; à la souris, le click
    b.onclick = e => { e.stopPropagation(); if (e.pointerType === "touch" || b.dataset.tactile) return; toucher(); };
    b.addEventListener("touchstart", () => { b.dataset.tactile = "1"; }, { passive: true });
    maj();
    carte.appendChild(b);
  }
  // Tesbih (tesbih.html) : même carte, même principe que la répétition des sourates.
  // Bouton rond en bas à gauche = combien de fois (toucher = +1 à l'objectif, mémorisé ; appui long = recommencer).
  // « Suivant » (ou balayer) = une fois dite : le nombre restant baisse ; à 0, la formule suivante arrive.
  // Noms d'Allah (Lamine, 2026-12-19 : « comme les cartes de tesbih ») : même carte que Tesbih,
  // le nom à la place du verset, le sens au verso ; le texte du verset n'est pas modifié, seulement remplacé à l'affichage.
  function carteNom(carte) {
    const N = parent.NOMS_CARTE;
    const st = document.createElement("style");
    st.textContent = "#ar.tesbih-ar{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}" +
      "#ar.tesbih-ar .tesbih-f{display:block;font-size:1.35em;line-height:1.9}#ar.tesbih-ar .w{cursor:inherit}" +
      "html.tesbih #ligne :is(.so,.vs,#infos-verset),html.tesbih #jz,html.tesbih #vn{display:none!important}" +
      "html.tesbih #mam{display:none!important}html.tesbih #tr{text-align:center;font-size:1.25em}html.tesbih #tr i{display:block;color:var(--mut);font-size:.8em;margin-top:6px;font-style:normal}" +
      "html.tesbih main{padding-bottom:30px}html.tesbih #page{--fantome:color-mix(in srgb,var(--red) 55%,var(--line));box-shadow:0 12px 0 -5px var(--card),0 12px 0 -3px var(--fantome),0 24px 0 -11px var(--card),0 24px 0 -9px color-mix(in srgb,var(--fantome) 70%,transparent),0 26px 34px -16px rgba(0,0,0,.35)}" +
      "html.tesbih #page:is(.gl-d,.gl-g){animation:none}" +
      "#page.tesbih-monte{animation:tesbihMonte .42s cubic-bezier(.2,.8,.3,1)}@keyframes tesbihMonte{from{transform:translateY(8px) scale(.985)}}" +
      ".tesbih-vol{position:fixed!important;margin:0!important;z-index:60;pointer-events:none;box-sizing:border-box;box-shadow:0 20px 40px -10px rgba(0,0,0,.55)!important;animation:tesbihVol .55s cubic-bezier(.3,.6,.35,1) forwards}" +
      ".tesbih-vol.g{animation-name:tesbihVolG}" +
      "@keyframes tesbihVol{0%{transform:none}25%{transform:translate(18vw,-8px) rotate(5deg)}100%{transform:translate(125vw,-40px) rotate(12deg)}}" +
      "@keyframes tesbihVolG{0%{transform:none}25%{transform:translate(-18vw,-8px) rotate(-5deg)}100%{transform:translate(-125vw,-40px) rotate(-12deg)}}" +
      "@media(prefers-reduced-motion:reduce){.tesbih-vol{animation-duration:.01s}#page.tesbih-monte{animation:none}}";
    document.head.appendChild(st);
    document.documentElement.classList.add("tesbih", "carte-nom");
    // Effet du Tesbih : la carte du dessus s'envole (à droite pour Suivant, à gauche pour Précédent)
    // et la carte suivante monte du paquet.
    function envoler(gauche) {
      const r = carte.getBoundingClientRect(), copie = carte.cloneNode(true);
      copie.classList.remove("gl-d", "gl-g", "tesbih-monte");
      copie.setAttribute("aria-hidden", "true"); copie.inert = true;
      copie.classList.add("carte", "tesbih-vol"); if (gauche) copie.classList.add("g");
      const cs = getComputedStyle(carte);
      Object.assign(copie.style, { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px", background: "color-mix(in srgb, var(--card) 78%, var(--or, var(--red)))", opacity: "1", borderRadius: cs.borderRadius, border: cs.border });
      carte.after(copie);
      copie.addEventListener("animationend", e => { if (e.target === copie) copie.remove(); });
      setTimeout(() => copie.remove(), 650);
      carte.classList.remove("tesbih-monte"); void carte.offsetWidth; carte.classList.add("tesbih-monte");
    }
    addEventListener("click", e => {
      const t = e.target.closest && e.target.closest("#next,#prev");
      if (!t || t.disabled || t.classList.contains("fin")) return;
      envoler(t.id === "prev");
    }, true);
    const index = () => { const e = parent.cadreEtat && parent.cadreEtat(); return e && typeof e.index === "number" ? e.index : 0; };
    const echap = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
    let pose = false, dernier = -1;
    function poser() {
      const i = index(), f = N.liste[i], ar = document.getElementById("ar"), tr = document.getElementById("tr");
      if (!f || !ar) return;
      if (i === dernier && ar.querySelector(".tesbih-f")) return;
      dernier = i;
      pose = true;
      ar.classList.add("tesbih-ar");
      ar.innerHTML = `<span class="tesbih-f" dir="rtl" lang="ar">${f.ar.split(" ").map(m => `<span class="w">${echap(m)}</span>`).join(" ")}</span>`;
      if (tr) tr.innerHTML = `${echap(f.fr)}<i>${echap(f.ref || "")}</i>`;
      const h = document.querySelector("#fAr .hint");
      if (h) h.textContent = document.documentElement.dataset.langue === "ar" ? "« التالي » أو السحب = الاسم التالي · ↻ الفرنسية" : "« Suivant » ou balayage = nom suivant · ↻ Français";
      const cr = document.querySelector("#fFr .trv > small"); if (cr) cr.hidden = true;
      pose = false;
    }
    addEventListener("click", e => {
      if (!e.target.closest || !e.target.closest("#ar.tesbih-ar")) return;
      e.stopImmediatePropagation();
      if (typeof window.retourner === "function") window.retourner();
    }, true);
    poser();
    // même verset support pour plusieurs noms (59:22–24) : la page hôte appelle bornes() à chaque changement
    if (self.CADRE) { const b0 = self.CADRE.bornes; self.CADRE.bornes = function () { if (b0) b0.apply(this, arguments); poser(); }; }
    const vn = document.getElementById("vn"), arEl = document.getElementById("ar");
    if (vn) new MutationObserver(() => { if (!pose) poser(); }).observe(vn, { childList: true, characterData: true, subtree: true });
    if (arEl) new MutationObserver(() => { if (!pose && !arEl.querySelector(".tesbih-f")) poser(); }).observe(arEl, { childList: true });
  }
  function boutonTesbih(carte) {
    const T = parent.TESBIH, b = document.createElement("button");
    b.type = "button"; b.id = "compteur-tesbih";
    const st = document.createElement("style");
    st.textContent = "#compteur-tesbih{position:absolute;left:12px;bottom:12px;z-index:3;width:42px;height:42px;padding:3px;border:0;border-radius:50%;cursor:pointer;color:var(--red);background:conic-gradient(var(--red) calc(var(--p,0) * 1turn),var(--line) 0);touch-action:manipulation;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}" +
      "#compteur-tesbih b{display:flex;align-items:center;justify-content:center;width:100%;height:100%;border-radius:50%;background:var(--card);font:700 15px/1 Literata,serif;pointer-events:none}" +
      "#compteur-tesbih b::before{content:'×';font-weight:400;font-size:12px}#compteur-tesbih.fini b::before{content:none}" +
      "#compteur-tesbih.fini b{background:var(--red);color:var(--card)}#compteur-tesbih:active b{transform:scale(.92)}" +
      // paquet de cartes : deux cartes fantômes dessous ; à chaque compte, la carte du dessus s'envole et la suivante monte
      "html.tesbih main{padding-bottom:30px}html.tesbih #page{--fantome:color-mix(in srgb,var(--red) 55%,var(--line));box-shadow:0 12px 0 -5px var(--card),0 12px 0 -3px var(--fantome),0 24px 0 -11px var(--card),0 24px 0 -9px color-mix(in srgb,var(--fantome) 70%,transparent),0 26px 34px -16px rgba(0,0,0,.45)}" +
      "html.tesbih #page:is(.gl-d,.gl-g){animation:none}" +
      "#page.tesbih-monte{animation:tesbihMonte .42s cubic-bezier(.2,.8,.3,1)}@keyframes tesbihMonte{from{transform:translateY(8px) scale(.985)}}" +
      ".tesbih-vol{position:fixed!important;margin:0!important;z-index:60;pointer-events:none;box-sizing:border-box;box-shadow:0 20px 40px -10px rgba(0,0,0,.55)!important;animation:tesbihVol .55s cubic-bezier(.3,.6,.35,1) forwards}" +
      ".tesbih-vol.g{animation-name:tesbihVolG}" +
      "@keyframes tesbihVol{" +
      "0%{transform:none}" +
      "25%{transform:translate(18vw,-8px) rotate(5deg)}" +
      "100%{transform:translate(125vw,-40px) rotate(12deg)}}" +
      "@keyframes tesbihVolG{to{transform:translateX(-115vw) rotate(-9deg)}}" +
      "@media(prefers-reduced-motion:reduce){.tesbih-vol{animation-duration:.01s}#page.tesbih-monte{animation:none}}" +
      "@media(max-width:350px){#page #compteur-tesbih{width:min(42px,calc(var(--pas-action) - 4px));height:auto;aspect-ratio:1;left:8px}}";
    document.head.appendChild(st);
    const index = () => { const e = parent.cadreEtat && parent.cadreEtat(), p = e && typeof e.index === "number" ? e.index : 0; return T.ordre ? T.ordre[p] : p; };
    const reste = i => Math.max(0, T.objectif(i) - T.compte(i));
    self.tesbihLecture = { session: T, reste: () => reste(index()) };
    const maj = () => {
      const i = index(), o = T.objectif(i), r = reste(i);
      b.style.setProperty("--p", o ? Math.min(1, T.compte(i) / o) : 0);
      b.classList.toggle("fini", !r);
      b.innerHTML = `<b>${r ? r : "✓"}</b>`;
      b.title = `${T.liste[i].fr} · encore ${r} sur ${o} (toucher : +1 · appui long : recommencer)`;
      b.setAttribute("aria-label", b.title);
      // Réactualiser immédiatement Suivant / Terminer, y compris quand l'objectif change.
      self.CADRE?.bornes?.();
      const h = document.querySelector("#fAr .hint");
      if (h) {
        const ar = document.documentElement.dataset.langue === "ar", fin = !r && parent.cadreEtat?.()?.dernier;
        const txt = ar ? (fin ? "إنهاء · ↻ الفرنسية" : r ? "التالي أو السحب = مرة واحدة · ↻ الفرنسية" : "اكتمل الذكر · ↻ الفرنسية")
                       : (fin ? "Terminer · ↻ Français" : r ? "« Suivant » ou balayage = une fois · ↻ Français" : "Formule terminée · ↻ Français");
        if (h.textContent !== txt) h.textContent = txt;
      }
    };
    const annoncer = () => {
      const i = index(), f = T.liste[i], r = reste(i); if (!f) return;
      info(r ? `${f.fr} · ${r} fois` : `${f.fr} · fait ✓`, `${f.ar} · ${arN(r)}`, r ? "« Suivant » (ou balayer) = une fois · le rond = +1 à l’objectif" : "« Suivant » pour la formule suivante");
    };
    let appui, debut = 0, remiseA = 0, suite;
    const remettre = () => { clearTimeout(suite); remiseA = Date.now(); const i = index(); T.zero(i); maj(); document.dispatchEvent(new Event("tesbih-compte")); info("On recommence cette formule", "من جديد", `${T.objectif(i)} fois`); };
    b.addEventListener("pointerdown", () => { if (Date.now() - remiseA < 1000) return; debut = Date.now(); clearTimeout(appui); appui = setTimeout(remettre, 600); });
    for (const ev of ["pointerup", "pointercancel", "pointerleave"]) b.addEventListener(ev, () => clearTimeout(appui));
    b.addEventListener("contextmenu", e => e.preventDefault());
    b.addEventListener("touchstart", e => { b.dataset.tactile = "1"; if (e.cancelable) e.preventDefault(); }, { passive: false });
    b.addEventListener("touchend", e => { if (e.cancelable) e.preventDefault(); clearTimeout(appui); toucher(); }, { passive: false });
    function toucher() {
      clearTimeout(appui);
      if (Date.now() - remiseA < 1000) return;
      if (debut && Date.now() - debut >= 500) { debut = 0; remettre(); return; }
      debut = 0;
      clearTimeout(suite);
      const i = index(), f = T.liste[i], o = Math.min(9999, T.objectif(i) + 1);
      T.objectif(i, o); maj(); document.dispatchEvent(new Event("tesbih-compte"));
      info(`${f.fr} : ${o} fois`, `${f.ar} ${arN(o)} مرة`, `encore ${reste(i)} · appui long pour recommencer`);
    }
    b.onclick = e => { e.stopPropagation(); if (e.pointerType === "touch" || b.dataset.tactile) return; toucher(); };
    // « Suivant » (bouton, balayage, clavier ou défilement) compte exactement une fois.
    // Une formule est indépendante des fragments du verset utilisé comme support.
    addEventListener("click", e => {
      const t = e.target.closest && e.target.closest("#next,#prev,.maison");
      if (!t) return;
      clearTimeout(suite); // un déplacement manuel annule l'avance différée
      if (t.id !== "next") return;
      const i = index(), f = T.liste[i];
      if (!f || !reste(i)) return;
      e.preventDefault(); e.stopImmediatePropagation();
      T.plus(i); const r = reste(i);
      try { navigator.vibrate && navigator.vibrate(r ? 12 : [40, 60, 40]); } catch {}
      envoler();
      maj();
      document.dispatchEvent(new Event("tesbih-compte"));
      if (!r) {
        clearTimeout(suite);
        const position = parent.cadreEtat?.()?.index;
        const dernier = parent.cadreEtat?.()?.dernier ?? (T.ordre ? i === T.ordre[T.ordre.length - 1] : i === T.liste.length - 1);
        info(dernier ? "Dernière formule terminée · بارك الله فيك" : `${f.fr} · ${T.objectif(i)} ✓`, dernier ? "اكتمل الذكر الأخير" : `${f.ar} ✓`);
        // Ne jamais fermer la séance par un balayage. Avancer automatiquement seulement
        // s'il reste une autre formule et si le lecteur n'a pas changé de position.
        if (!dernier) suite = setTimeout(() => {
          if (parent.cadreEtat?.()?.index === position && index() === i && !reste(i)) parent.cadreAller?.(1);
        }, 900);
      }
    }, true);
    // Afficher la formule et sa traduction sans les références du lecteur.
    const st2 = document.createElement("style");
    st2.textContent = "#ar.tesbih-ar{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}" +
      "#ar.tesbih-ar .tesbih-f{display:block;font-size:1.35em;line-height:1.9}#ar.tesbih-ar .w{cursor:inherit}" +
      "html.tesbih #ligne :is(.so,.vs,#infos-verset),html.tesbih #jz,html.tesbih #vn{display:none!important}" +
      "html.tesbih #mam{display:none!important}html.tesbih #tr{text-align:center;font-size:1.25em}html.tesbih #tr i{display:block;color:var(--mut);font-size:.8em;margin-top:6px}";
    document.head.appendChild(st2);
    document.documentElement.classList.add("tesbih");
    const echap = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
    let pose = false;
    function formule() {
      const i = index(), f = T.liste[i], ar = document.getElementById("ar"), tr = document.getElementById("tr");
      if (!f || !ar) return;
      pose = true;
      ar.classList.add("tesbih-ar");
      ar.innerHTML = `<span class="tesbih-f" dir="rtl" lang="ar">${f.ar.split(" ").map(m => `<span class="w">${echap(m)}</span>`).join(" ")}</span>`;
      if (tr) tr.innerHTML = `${echap(f.sens || f.fr)}<i>${echap(f.tr || "")}</i>`;
      const cr = document.querySelector("#fFr .trv > small"); if (cr) cr.hidden = true;
      pose = false;
    }
    // toucher la formule retourne la carte (pas de fiche de mot : ce n'est pas le texte du verset)
    addEventListener("click", e => {
      if (!e.target.closest || !e.target.closest("#ar.tesbih-ar")) return;
      e.stopImmediatePropagation();
      if (typeof window.retourner === "function") window.retourner();
    }, true);
    // la carte du dessus (copie figée) glisse hors de l'écran ; la vraie carte, déjà à jour, monte du paquet
    function envoler() {
      const r = carte.getBoundingClientRect(), copie = carte.cloneNode(true);
      // les id restent sur la copie (mise en page « #page … ») ; getElementById trouve toujours la vraie carte, placée avant
      copie.classList.remove("gl-d", "gl-g", "tesbih-monte");
      copie.setAttribute("aria-hidden", "true");
      copie.inert = true; // la copie animée n'intercepte jamais les gestes de la carte réelle
      copie.classList.add("carte", "tesbih-vol");
      const cs = getComputedStyle(carte);
      Object.assign(copie.style, { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px", background: "color-mix(in srgb, var(--card) 78%, var(--or, var(--red)))", opacity: "1", borderRadius: cs.borderRadius, border: cs.border });
      carte.after(copie);
      copie.addEventListener("animationend", e => { if (e.target === copie) copie.remove(); });
      setTimeout(() => copie.remove(), 650);
      carte.classList.remove("tesbih-monte"); void carte.offsetWidth; carte.classList.add("tesbih-monte");
    }
    carte.appendChild(b);
    formule(); maj(); annoncer();
    const vn = document.getElementById("vn"), arEl = document.getElementById("ar");
    if (vn) new MutationObserver(() => { maj(); }).observe(vn, { childList: true, characterData: true, subtree: true });
    if (arEl) new MutationObserver(() => { if (!pose && !arEl.querySelector(".tesbih-f")) formule(); }).observe(arEl, { childList: true });
  }
  document.addEventListener("DOMContentLoaded", () => {
    const carte = document.getElementById("page"), flip = document.getElementById("flip");
    if (!carte || !flip || typeof window.retourner !== "function") return;
    if (!self.CADRE && typeof self.go === "function") { boutonRepeter(carte); return; }
    if (self.CADRE && /[?&]tesbih=1(&|$)/.test(location.search) && parent.TESBIH) { boutonTesbih(carte); return; }
    if (self.CADRE && /[?&]nom=1(&|$)/.test(location.search) && parent.NOMS_CARTE) carteNom(carte);
    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.id = "retourner-verset";
    bouton.innerHTML = icone;
    const actualiser = () => {
      bouton.title = flip.classList.contains("inv") ? "Afficher le verset en arabe" : "Afficher la traduction française";
      bouton.setAttribute("aria-label",bouton.title);
    };
    bouton.onclick = e => { e.stopPropagation(); window.retourner(); };
    new MutationObserver(actualiser).observe(flip,{attributes:true,attributeFilter:["class"]});
    actualiser();
    carte.appendChild(bouton);
  });
})();

// Retour commun aux écrans de détail. La position appartient à l'entrée d'historique.
(() => {
 const racine=new URL("../",document.currentScript.src);
 const css=document.createElement("style");
 css.textContent=`
 html body :is(#bouton-retour,button,a).retour-acc{
  display:inline-flex;align-items:center;justify-content:center;gap:6px;
  flex:none;box-sizing:border-box;min-height:42px;width:auto;height:auto;
  margin:0;padding:8px 14px;border:1px solid var(--line);border-radius:99px;
  background:var(--card);color:var(--red);text-decoration:none;
  font:600 15px/1.45 Literata,Georgia,serif;cursor:pointer;white-space:nowrap;
  -webkit-tap-highlight-color:transparent
 }
 .retour-acc .arx{font:400 17px/1.45 Amiri,serif;margin:0;color:inherit}
 .retour-acc svg{width:12px!important;height:16px!important;max-width:12px;margin:0!important;flex:none;pointer-events:none}
 .retour-acc:focus:not(:focus-visible){outline:none}
 .retour-acc:focus-visible{outline:2px solid var(--red);outline-offset:2px}
 .retour-acc:active{filter:brightness(1.2)}
 html body>main>a.retour-acc{margin:0 0 6px}
 html body>a.home.retour-acc{margin:calc(6px + env(safe-area-inset-top)) 0 2px max(14px,calc((100% - 692px)/2))}
 .entete-retour{display:flex;gap:10px;align-items:center;flex-wrap:wrap;direction:ltr}
 .entete-retour>strong,.entete-retour>b{flex:1;text-align:end;min-width:90px;overflow-wrap:anywhere}
 @media(max-width:360px){html body :is(#bouton-retour,button,a).retour-acc{padding:7px 10px;gap:4px}}
 `;
 document.head.append(css);
 lecture.retour=(b,fr="Retour",ar="رجوع")=>{
  b.classList.add("retour-acc");b.dir="ltr";
  b.innerHTML='<svg width="12" height="16" viewBox="0 0 12 16" aria-hidden="true"><path d="M9 2 3 8l6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="frx"></span><span class="arx" lang="ar"></span>';
  b.children[1].textContent=fr;b.children[2].textContent=ar;
  b.removeAttribute("aria-label");
  return b;
 };
 const type=performance.getEntriesByType("navigation")[0]?.type;
 const etat=history.state?.navigationLecture;
 lecture.reprisePage=(type==="back_forward"||history.state?.actualiserLecture)&&etat?.url===location.href?etat:null;
 if(history.state?.actualiserLecture)history.replaceState({...history.state,actualiserLecture:false},"");
 const sauvegardes=[];
 lecture.memoriserPage=fn=>sauvegardes.push(fn);
 addEventListener("pagehide",()=>{
  const souvenir={url:location.href,y:scrollY};
  for(const fn of sauvegardes)Object.assign(souvenir,fn());
  try{history.replaceState({...history.state,navigationLecture:souvenir},"")}catch{}
 });
 lecture.replacer=(y=lecture.reprisePage?.y)=>{
  if(Number.isFinite(y))requestAnimationFrame(()=>requestAnimationFrame(()=>scrollTo({top:y,behavior:"instant"})));
 };
 // Retour de page : une destination explicite, distincte du déplacement entre cartes.
 if(window.top!==window.self)return;
 const cleRetour="navigation-retour-v2", derniers="navigation-retour-dernier-v2";
 const noms=Object.fromEntries(Object.entries(CoranUI.routes).map(([p,r])=>[p,r[0]]));
 const parents=Object.fromEntries(Object.entries(CoranUI.routes).filter(([,r])=>r[2]).map(([p,r])=>[p,r[2]]));
 function interne(v){try{const u=new URL(v,racine);return u.origin===racine.origin&&u.pathname.startsWith(racine.pathname)?u:null}catch{return null}}
 function fichier(u){return u.pathname.split("/").pop()||"index.html"}
 function memePage(a,b){return a&&b&&a.pathname===b.pathname&&a.search===b.search}
 function lireRetour(cle){try{return JSON.parse(sessionStorage.getItem(cle)||"null")}catch{return null}}
 function garderRetour(cle,v){try{v?sessionStorage.setItem(cle,JSON.stringify(v)):sessionStorage.removeItem(cle)}catch{}}
 function nomRetour(u){return u.pathname.includes("/sourates/")?"Lecture":noms[fichier(u)]||"Accueil"}
 function visible(el){if(!el||el.closest("[hidden],dialog:not([open])"))return false;for(let p=el;p&&p!==document.body;p=p.parentElement){if(!p.hasAttribute("data-retour-masque")&&getComputedStyle(p).display==="none")return false}return true}
 function nomEcran(){const u=new URL(location.href);if(u.hash&&["personnages.html","prophetes.html"].includes(fichier(u))){const h=[...document.querySelectorAll("main h2")].find(visible);if(h&&h.textContent.trim())return h.textContent.trim().slice(0,38)}return nomRetour(u)}
 function origine(){const v=history.state?.retourContextuel;return v?.cible===location.href&&interne(v.source)&&v.source!==location.href?v:null}
 function prendreOrigine(avecReferrer=false){
  const p=lireRetour(cleRetour);
  if(p?.ignore&&p.cible===location.href){garderRetour(cleRetour,null);return}
  if(p&&p.cible===location.href&&p.source!==p.cible&&interne(p.source)&&Date.now()-p.date<60000){
   try{history.replaceState({...history.state,retourContextuel:{...p,historique:true}},"")}catch{}
   garderRetour(cleRetour,null);
  }else if(avecReferrer&&!origine()&&document.referrer){
   const ref=interne(document.referrer), ici=new URL(location.href), dernier=lireRetour(derniers);
   if(ref&&!memePage(ref,ici)){
    const src=dernier&&Date.now()-dernier.date<60000&&memePage(interne(dernier.source),ref)?dernier.source:ref.href;
    try{history.replaceState({...history.state,retourContextuel:{source:src,cible:ici.href,nom:src===dernier?.source?dernier.nom:nomRetour(ref),historique:false}},"")}catch{}
   }
  }
 }
 const cssRetour=document.createElement("style");cssRetour.textContent=`
  [data-retour-masque]{display:none!important}
  html body a[data-retour-contextuel]:not(.maison){font-size:14px;min-height:44px;max-width:100%;white-space:normal;justify-content:flex-start;text-align:start}
  #ligne .maison[data-retour-contextuel]{width:auto;min-width:44px;max-width:86px;gap:2px;padding:4px 6px;flex-direction:column}
  #ligne .maison[data-retour-contextuel] svg{width:20px;height:20px}
  #ligne .maison[data-retour-contextuel] small{font:600 10px/1.1 Literata,serif;white-space:nowrap;max-width:70px;overflow:hidden;text-overflow:ellipsis}
 `;document.head.append(cssRetour);
 const racines=new Set(Object.keys(CoranUI.routes).filter(p=>!CoranUI.routes[p][2]));
 const selectLocal="main #retour-vie,main #retour-annonce,main #retourLecture,main #tb-back,main #tb-close,main #ferme,main .entete-retour button";
 const selectLiens="main a.back,main a.retour-univers,main>a.retour-acc,main a[data-retour-page],body>a.home:not(.dlink),#ligne a.maison";
 const initial=new WeakMap();let programme=false;
 function marquer(a,masque){if(masque){if(!a.hasAttribute("data-retour-masque"))a.setAttribute("data-retour-masque","")}else if(a.hasAttribute("data-retour-masque"))a.removeAttribute("data-retour-masque")}
 function afficherRetour(){
  programme=false;const ici=new URL(location.href), page=fichier(ici), main=document.querySelector("main");if(!main)return;
  const lecteur=ici.pathname.includes("/sourates/")&&document.querySelector("#ligne .maison");
  const parent=page==="themes.html"&&["#douaa","#invocation"].includes(ici.hash)?"pratiquer.html":parents[page];
  let liens=[...document.querySelectorAll(selectLiens)].filter(visible);if(lecteur)liens=liens.filter(a=>a===lecteur);
  for(const a of liens)if(!initial.has(a))initial.set(a,{url:a.getAttribute("href"),nom:a.textContent.replace(/^\s*[‹←]\s*/,"").trim()});
  const origin=origine(), source=origin&&interne(origin.source);
  const local=liens.find(a=>{const v=initial.get(a).url;return v&&v.startsWith("#")});
  const bouton=[...document.querySelectorAll(selectLocal)].find(visible);
  // Le niveau le plus proche gagne. Une arrivée depuis une fiche de personnage
  // prend le pas sur le catalogue des prophètes, au niveau d'arrivée seulement.
  const arriveeExterne=source&&!memePage(source,ici)&&(origin.historique||page==="prophetes.html"&&fichier(source)==="personnages.html");
  let a=lecteur||(!bouton&&(local&&!arriveeExterne?local:liens.find(x=>x!==local)||local));
  const nePasAjouter=racines.has(page)&&!ici.hash;
  if(!a&&!bouton&&!nePasAjouter&&(parent||lecteur||ici.pathname.includes("/sourates/")||arriveeExterne)){a=document.createElement("a");a.className="retour-univers";a.href=parent||source?.href||racine.href;main.prepend(a);initial.set(a,{url:a.getAttribute("href"),nom:""});liens.push(a)}
  for(const autre of liens)marquer(autre,autre!==a);
  if(!a)return;
  const def=initial.get(a), prev=interne(new URL(def?.url||parent||racine.href,location.href)), interRetour=!!source&&(arriveeExterne||memePage(source,ici)||!local);
  const cible=(interRetour?source:local===a?prev:interne(parent||def?.url||racine.href))||racine;
  let nom=interRetour?(origin.nom||nomRetour(cible)):local===a?(def.nom||nomRetour(cible)):nomRetour(cible);
  if(lecteur&&!interRetour)nom="Lire";
  nom=nom.replace(/^Retour\s*(?:[àa]|vers|·)?\s*/i,"").trim()||"Accueil";
  const id=cible.href+"|"+nom;
  if(!lecteur&&a.parentElement===main){const h=main.querySelector(":scope > .ui-title");if(h&&a.nextElementSibling!==h)h.before(a);}
  if(a.dataset.retourContextuel!==id){
   a.href=cible.href;a.dataset.retourContextuel=id;
   if(lecteur){a.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 5-7 7 7 7"/></svg><small></small>';a.querySelector("small").textContent=nom;a.title="Retour · "+nom;a.setAttribute("aria-label",a.title)}
   else {const ar=CoranUI.routes[fichier(cible)]?.[1]||"رجوع";lecture.retour(a,nom,ar);a.title=CoranUI.lib("Retour · "+nom,"الرجوع · "+ar);a.setAttribute("aria-label",a.title)}
  }
 }
 function programmerRetour(){if(!programme){programme=true;requestAnimationFrame(afficherRetour)}}
 document.addEventListener("click",e=>{
  if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;
  const a=e.target.closest?.("a[href]");if(!a||a.hasAttribute("download")||a.target&&a.target!=="_self")return;
  // Liens internes à une même page (dossiers d’Al-Fâtiha) : pas de retour contextuel.
  if(a.hasAttribute("data-sans-retour"))return;
  const cible=interne(a.href);if(!cible||cible.href===location.href)return;
  if(a.hasAttribute("data-retour-contextuel")){
   const o=origine();garderRetour(cleRetour,null);
   if(o?.historique&&o.source===cible.href&&history.length>1){e.preventDefault();e.stopImmediatePropagation();history.back()}
   else garderRetour(cleRetour,{cible:cible.href,ignore:true,date:Date.now()});
   return;
  }
  garderRetour(cleRetour,{source:location.href,cible:cible.href,nom:nomEcran(),date:Date.now()});
 },true);
 window.addEventListener("pagehide",()=>garderRetour(derniers,{source:location.href,nom:nomEcran(),date:Date.now()}));
 window.addEventListener("hashchange",()=>{prendreOrigine();programmerRetour()});
 window.addEventListener("pageshow",()=>{prendreOrigine();programmerRetour()});
 document.addEventListener("DOMContentLoaded",()=>{
  prendreOrigine(true);programmerRetour();
  new MutationObserver(programmerRetour).observe(document.querySelector("main")||document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["hidden","open"]});
 });
})();

// Panneau commun au lecteur et aux cartes de sourates.
;(()=>{
  const libelle = (fr,ar) => document.documentElement.dataset.langue==="ar" ? ar : fr;
  const styleGuide=document.createElement("style");
  styleGuide.textContent=`
    [data-parties]{cursor:pointer;touch-action:manipulation;pointer-events:auto}
    [data-parties]:focus-visible{outline:2px solid var(--red);outline-offset:2px}
    html:has(#guide-lecture[open]){overflow:hidden}
    #guide-lecture{position:fixed;inset:auto 0 0;margin:0 auto;padding:0 18px calc(20px + env(safe-area-inset-bottom));box-sizing:border-box;width:min(100%,580px);max-width:100%;max-height:85vh;max-height:85dvh;overflow:auto;overscroll-behavior:contain;border:1px solid var(--line);border-radius:22px 22px 0 0;background:var(--card);color:var(--ink);font:15px/1.6 Literata,Georgia,serif}
    #guide-lecture::backdrop{background:#0009}
    #guide-lecture .guide-entete::before{content:"";display:block;background:var(--line);width:44px;height:5px;border-radius:8px;margin:0 auto 10px}
    #guide-lecture .guide-entete{cursor:pointer;text-align:center;position:sticky;top:0;background:var(--card);padding:14px 0;z-index:1;border-bottom:1px solid var(--line)}
    #guide-lecture h3{font-size:16px;color:var(--red);margin:16px 0 6px}
    #guide-lecture p{font-size:14px;margin:10px 0}
    #guide-lecture .repere{display:flex;align-items:center;gap:12px;padding:5px 0}
    #guide-lecture .repere>span{display:grid;place-items:center;white-space:nowrap;flex:none;width:48px;font:26px/1.55 Amiri,serif;color:var(--verset-pause)}
    #guide-lecture .repere i.puce{width:14px;height:14px;border-radius:50%;background:currentColor}
    #guide-lecture .repere i.trait{width:20px;border-bottom:2px solid currentColor}
    #guide-lecture .section-lecture{display:block;width:100%;text-align:start;cursor:pointer;padding:12px;margin-top:10px;border-radius:14px;background:var(--bg);border:1px solid var(--line);font:inherit;color:inherit}
    #guide-lecture .section-lecture[aria-current]{border-color:var(--red);background:var(--hi)}
    #guide-lecture .section-lecture small{display:flex;justify-content:space-between;gap:6px;align-items:center;color:var(--red);margin-bottom:6px}
    #guide-lecture .section-lecture bdi{display:block;text-align:right;color:var(--red);font:21px/1.6 Amiri,serif}
    #guide-lecture:lang(ar){font:20px/1.5 Amiri,serif}
    #guide-lecture.guide-transitions{inset:0;margin:auto;padding:calc(12px + env(safe-area-inset-top)) clamp(12px,4vw,20px) calc(12px + env(safe-area-inset-bottom));width:min(100%,640px);height:var(--gt-hauteur,100dvh);max-height:100dvh;max-width:100%;border:0;border-radius:0;overflow:hidden;background:var(--bg);display:flex;flex-direction:column;gap:10px;box-sizing:border-box}
    #guide-lecture.guide-transitions:not([open]){display:none}
    #guide-lecture .gt-entete{display:flex;flex:none;align-items:center;justify-content:space-between;gap:12px}
    #guide-lecture .gt-identite{min-width:0;overflow-wrap:anywhere}
    #guide-lecture .gt-nom{font-size:clamp(17px,4.6vw,23px);margin:0;line-height:1.3}
    #guide-lecture .gt-coeurs{font-size:.78em;color:var(--mut)}
    #guide-lecture .gt-fermer,#guide-lecture .gt-lire,#guide-lecture .gt-nav button,#guide-lecture .gt-choix{min-height:44px;min-width:44px;padding:6px 9px;border:1px solid var(--line);border-radius:13px;background:var(--card);color:var(--ink);font:600 .88em/1.25 Literata,Georgia,serif;cursor:pointer}
    #guide-lecture[lang=ar] :is(.gt-fermer,.gt-lire,.gt-nav button,.gt-choix){font-family:Amiri,serif}
    #guide-lecture .gt-fermer{color:var(--red);flex:none}
    #guide-lecture .gt-carte{--gt-or:color-mix(in srgb,#c49b42 60%,var(--ink));flex:1 1 0;min-height:0;display:flex;flex-direction:column;overflow:hidden;padding:clamp(12px,4vw,24px);border:1px solid color-mix(in srgb,#cdab59 50%,var(--line));border-radius:18px;background:linear-gradient(145deg,#d3aa481c,transparent 50%,#d3aa4810),var(--card)}
    #guide-lecture .gt-meta{display:flex;justify-content:space-between;gap:8px;color:var(--red);font-weight:600;font-size:.9em}
    #guide-lecture .gt-piste{height:3px;flex:none;margin-top:8px;background:var(--line);border-radius:4px}
    #guide-lecture .gt-piste i{display:block;height:100%;background:var(--gt-or);border-radius:inherit}
    #guide-lecture .gt-zone{flex:1 1 0;min-height:0;overflow-y:auto;overscroll-behavior-y:contain;scrollbar-width:thin;display:flex;flex-direction:column;padding-block:10px}
    #guide-lecture .gt-contenu{flex:none;margin:auto 0;width:100%;overflow-wrap:anywhere}
    #guide-lecture .gt-etape{display:block;color:var(--red);font-weight:600;margin-bottom:10px}
    #guide-lecture .gt-contenu h3{color:var(--ink);font-size:calc(clamp(1.4375rem,5.8vw,2rem) * var(--echelle-transition,1));line-height:1.3;margin:0 0 12px}
    #guide-lecture .gt-contenu p{font-size:calc(clamp(1.0625rem,2.4vh,1.3125rem) * var(--echelle-transition,1));line-height:1.55;margin:0}
    #guide-lecture[lang=ar] .gt-contenu h3{font-size:calc(clamp(1.75rem,6vw,2.25rem) * var(--echelle-transition,1))}
    #guide-lecture[lang=ar] .gt-contenu p{font-size:calc(clamp(1.375rem,3vh,1.75rem) * var(--echelle-transition,1));line-height:1.7}
    #guide-lecture .gt-rappel{border-inline-start:2px solid var(--gt-or);padding-inline-start:10px;margin-bottom:16px;color:var(--mut);font-size:.85em;line-height:1.35}
    #guide-lecture .gt-rappel small,#guide-lecture .gt-repere{display:block;color:var(--mut);font-size:.8em}
    #guide-lecture .gt-repere{margin-top:12px}
    #guide-lecture .gt-statut{flex:none;color:var(--mut);font-size:.79em;text-align:center;margin:6px 0}
    #guide-lecture .gt-acquis{color:var(--red);font-weight:600}
    #guide-lecture .gt-lire{flex:none;width:100%;color:var(--red)}
    #guide-lecture .gt-nav{display:grid;flex:none;grid-template-columns:minmax(0,1fr) minmax(0,1fr) minmax(0,1fr);gap:6px}
    #guide-lecture .gt-nav button{white-space:normal;overflow-wrap:anywhere}
    #guide-lecture .gt-nav button:disabled{opacity:.42;cursor:default}
    #guide-lecture .gt-choix{width:100%;text-overflow:ellipsis}
    #guide-lecture.guide-transitions :focus-visible{outline:2px solid var(--red);outline-offset:-2px}
    @media(max-height:500px){#guide-lecture.guide-transitions{gap:6px;padding-block:8px}#guide-lecture .gt-carte{padding:8px 12px}#guide-lecture .gt-zone{padding-block:4px}}
  `;
  document.head.append(styleGuide);
  // Catalogue partagé : consultable même si les transitions intercalées sont désactivées.
  const sourceTransitions=new URL("transitions.js?v=fil-or2",document.currentScript.src).href;
  let chargementTransitions=null;
  lecture.chargerTransitions=()=>{
    if(self.transitionsLecture)return Promise.resolve(self.transitionsLecture);
    if(!chargementTransitions)chargementTransitions=new Promise((resolve,reject)=>{
      const script=document.createElement("script");
      script.dataset.liensLecture="themes";
      script.src=sourceTransitions;
      script.onload=()=>self.transitionsLecture?resolve(self.transitionsLecture):reject(new Error("Transitions indisponibles"));
      script.onerror=()=>{script.remove();reject(new Error("Transitions indisponibles"))};
      document.head.append(script);
    }).catch(error=>{chargementTransitions=null;throw error});
    return chargementTransitions;
  };
  // Même adaptation de police pour les transitions insérées et la consultation du fil.
  lecture.ajusterTexteEditorial=(el,zone,corps)=>{
    if(!zone||!zone.clientHeight)return;
    const scroll=zone.scrollTop;
    const appliquer=s=>el.style.setProperty("--echelle-transition",String(s));
    const tient=()=>zone.scrollHeight<=zone.clientHeight+1;
    appliquer(1);
    if(!tient()){
      const nominal=corps?parseFloat(getComputedStyle(corps).fontSize):20;
      const minimum=el.lang==="ar"?18:15.5;
      let bas=Math.min(1,Math.max(.80,minimum/nominal)),haut=1;
      appliquer(bas);
      if(tient()){
        for(let i=0;i<7;i++){const milieu=(bas+haut)/2;appliquer(milieu);if(tient())bas=milieu;else haut=milieu;}
        appliquer(bas);
      }
    }
    zone.tabIndex=tient()?-1:0;
    zone.scrollTop=Math.min(scroll,Math.max(0,zone.scrollHeight-zone.clientHeight));
  };
  function guideTransitions({sourate:S,verset:V=0,ouvrir,depart=1}){
    const d=document.createElement("dialog"),ar=libelle(false,true),lang=ar?1:0;
    d.id="guide-lecture";d.className="guide-transitions";d.lang=ar?"ar":"fr";d.dir=ar?"rtl":"ltr";
    d.setAttribute("aria-labelledby","guide-titre");
    const source=lecture.partiesDe(S),progression=lecture.coeurs(S);
    const nom=(self.NOMSS?.[S]||["Sourate "+S,"سورة "+S])[lang];
    const ajouter=(parent,tag,value,cls)=>{
      const n=document.createElement(tag);if(cls)n.className=cls;if(value!=null)n.textContent=value;parent.append(n);return n;
    };
    const bouton=(parent,value,cls,action)=>{
      const b=ajouter(parent,"button",value,cls);b.type="button";b.onclick=action;return b;
    };
    const entete=ajouter(d,"header",null,"gt-entete");
    const identite=ajouter(entete,"div",null,"gt-identite");
    ajouter(identite,"h2",nom,"gt-nom").id="guide-titre";
    ajouter(identite,"span",libelle("Fil d’or","الخيط الناظم")+" · "+progression.k+"/"+progression.t+" "+libelle("cœurs","قلوب"),"gt-coeurs");
    const fermer=bouton(entete,libelle("Fermer","إغلاق"),"gt-fermer",()=>d.close());
    fermer.autofocus=true;
    const carte=ajouter(d,"section",null,"gt-carte");
    const meta=ajouter(carte,"div",null,"gt-meta");
    const numero=ajouter(meta,"span"),reference=ajouter(meta,"bdi");reference.dir="ltr";
    const piste=ajouter(carte,"div",null,"gt-piste");piste.setAttribute("aria-hidden","true");const barre=ajouter(piste,"i");
    const zone=ajouter(carte,"div",null,"gt-zone");zone.setAttribute("role","region");zone.setAttribute("aria-label",libelle("Transition","صلة المقاطع"));
    const contenu=ajouter(zone,"div",null,"gt-contenu");contenu.setAttribute("aria-live","polite");
    const statut=ajouter(carte,"div",null,"gt-statut");
    const lire=bouton(carte,libelle("Lire le passage","اقرأ المقطع"),"gt-lire",()=>{const v=source[index][0];d.close();ouvrir?.(v)});
    const nav=ajouter(d,"nav",null,"gt-nav");nav.setAttribute("aria-label",libelle("Cartes de transition","بطاقات المقاطع"));
    const prev=bouton(nav,libelle("‹ Précédent","السابق"),"gt-prev",()=>avancer(-1));
    const choix=ajouter(nav,"select",null,"gt-choix");
    choix.setAttribute("aria-label",libelle("Choisir une transition","اختر مقطعًا"));
    const next=bouton(nav,libelle("Suivant ›","التالي"),"gt-next",()=>avancer(1));
    let donnees=null,erreur=false,index=Math.max(0,source.findIndex(p=>p[0]===Number(depart)));
    const ref=(a,b)=>S+":"+a+(b>a?"–"+b:"");
    const entree=i=>donnees?.[source[i][0]];
    const titre=i=>entree(i)?.[2+lang]||source[i][2+lang]||libelle("Partie ","المقطع ")+(i+1);
    const remplis=(a,b)=>{let n=0;for(let v=a;v<=b;v++)if(lecture.lu(S,v))n++;return n};
    function options(){
      choix.replaceChildren();
      source.forEach(([a,b],i)=>{
        const lu=remplis(a,b)===b-a+1;
        const option=ajouter(choix,"option",(lu?"✓ ":"")+(i+1)+"/"+source.length+" · "+titre(i));
        option.value=String(i);
      });
    }
    function ajuster(){
      const h=window.visualViewport?.height||window.innerHeight;
      d.style.setProperty("--gt-hauteur",Math.floor(Math.min(window.innerHeight||h,h))+"px");
      lecture.ajusterTexteEditorial(d,zone,(contenu.querySelector("p")||contenu.querySelector("h3")));
    }
    function afficher(i){
      if(i<0||i>=source.length)return false;
      index=i;
      const [a,b]=source[i],r=entree(i),n=remplis(a,b),total=b-a+1,lu=n===total;
      choix.value=String(i);prev.disabled=i===0;next.disabled=i===source.length-1;
      numero.textContent=libelle("Partie ","المقطع ")+(i+1)+" / "+source.length;
      reference.textContent=ref(a,b);barre.style.width=(100*(i+1)/source.length)+"%";
      contenu.replaceChildren();zone.scrollTop=0;
      const fil=(self.etapesTransitions?.[S]||self.etapesTransitionsBaqara?.filter(()=>Number(S)===2))?.find(r=>a>=r[0]&&a<=r[1])?.[2+lang];
      if(fil)ajouter(contenu,"small",fil,"gt-etape");
      else if(i>0&&donnees){
        const [pa,pb]=source[i-1],rappel=ajouter(contenu,"aside",null,"gt-rappel");
        ajouter(rappel,"small",libelle("Partie précédente · ","المقطع السابق · ")+ref(pa,pb));ajouter(rappel,"div",titre(i-1));
      }
      ajouter(contenu,"h3",titre(i));
      if(r)ajouter(contenu,"p",r[lang]);
      else ajouter(contenu,"p",erreur?libelle("Transition indisponible. Tu peux toujours lire le passage.","المقطع التوضيحي غير متاح. يمكنك قراءة الآيات."):libelle("Chargement…","جارٍ التحميل…"),"gt-attente");
      if(r&&!fil&&r[7])ajouter(contenu,"small",libelle("Verset repère · ","آية من المقطع · ")+S+":"+r[7],"gt-repere");
      statut.textContent=(lu?libelle("Cœur acquis · ","قلب مكتسب · "):"")+n+"/"+total+" "+libelle("versets lus","آيات مقروءة");
      statut.classList.toggle("gt-acquis",lu);
      if(V>=a&&V<=b)statut.textContent+=" · "+libelle("Position de lecture","موضع القراءة");
      lire.hidden=!ouvrir;
      ajuster();
      return true;
    }
    function avancer(delta){return afficher(index+delta)}
    choix.onchange=()=>afficher(Number(choix.value));
    const vie=new AbortController(),signal=vie.signal;
    navigationCarte(d,avancer,()=>d.open,{signal,animationElement:()=>carte});
    d.onkeydown=e=>e.stopPropagation();
    d.onclick=e=>e.stopPropagation();
    const focusAvant=document.activeElement;
    d.onclose=()=>{vie.abort();obs?.disconnect();d.remove();if(focusAvant?.isConnected)focusAvant.focus({preventScroll:true})};
    document.body.append(d);d.showModal();
    const obs=typeof ResizeObserver==="function"?new ResizeObserver(()=>lecture.ajusterTexteEditorial(d,zone,(contenu.querySelector("p")||contenu.querySelector("h3")))):null;
    obs?.observe(zone);
    window.addEventListener("resize",ajuster,{signal});
    window.visualViewport?.addEventListener("resize",ajuster,{signal});
    document.fonts?.addEventListener?.("loadingdone",ajuster,{signal});
    options();afficher(index);
    lecture.chargerTransitions().then(data=>{
      if(!d.open)return;donnees=data[S];erreur=!donnees;options();afficher(index);
    }).catch(()=>{if(d.open){erreur=true;afficher(index)}});
  }
  lecture.guide=({sourate:S,verset:V=0,ouvrir,legende,depart=1})=>{
    if(document.getElementById("guide-lecture"))return;
    if(!legende)return guideTransitions({sourate:S,verset:V,ouvrir,depart});
    const d=document.createElement("dialog");
    d.id="guide-lecture";
    d.setAttribute("aria-labelledby","guide-titre");
    d.lang=libelle("fr","ar");
    d.dir=libelle("ltr","rtl");
    const ajouter=(parent,type,texte,classe)=>{
      const el=document.createElement(type);
      if(classe)el.className=classe;
      if(texte)el.textContent=texte;
      parent.append(el);
      return el;
    };
    const tete=ajouter(d,"div","","guide-entete");
    tete.tabIndex=-1;
    tete.autofocus=true;
    ajouter(tete,"strong",libelle("Légende du tajwîd","دليل التجويد")).id="guide-titre";
    legende(d,ajouter);
    d.onkeydown=e=>e.stopPropagation();
    d.onclick=e=>{
      e.stopPropagation();
      if(!e.target.closest("button,a,input,select,textarea,summary"))d.close();
    };
    d.onclose=()=>d.remove();
    document.body.append(d);
    d.showModal();
    const actif=d.querySelector("[aria-current]");
    if(actif)d.scrollTop=Math.max(0,actif.offsetTop-tete.offsetHeight-10);
  };
})();
// BEGIN LIENS DIRECTS V16
// Lien direct vers un verset (sourates/<page>.html?v=N) : le verset s'ouvre sans déplacer
// la position enregistrée de la sourate ni « Reprendre » ; le verset compte comme lu.
// Dès que le lecteur passe à un autre verset, le paramètre disparaît et le suivi reprend.
// Les ouvertures par bouton mémorisent aussi la page de départ pour le retour contextuel.
;(()=>{
 if(!self.lecture)return;
 // Mémoire de page de secours : Safari peut ignorer l’état d’historique écrit à la sortie
 // de page. La même mémoire (défilement, sections, aperçu ouvert) est donc aussi gardée
 // dans la session, par adresse, et relue lors d’un retour arrière.
 const CLE_MEM="navigation-lecture-souvenirs-v1",memoires=[],memoriser0=lecture.memoriserPage;
 if(memoriser0){
  lecture.memoriserPage=fn=>{memoires.push(fn);return memoriser0(fn)};
  addEventListener("pagehide",()=>{try{
   const souvenir={url:location.href,y:scrollY};for(const fn of memoires)Object.assign(souvenir,fn());
   const o=JSON.parse(sessionStorage.getItem(CLE_MEM)||"{}");delete o[location.href];o[location.href]=souvenir;
   const k=Object.keys(o);if(k.length>30)delete o[k[0]];sessionStorage.setItem(CLE_MEM,JSON.stringify(o));
  }catch{}});
  if(!lecture.reprisePage&&performance.getEntriesByType("navigation")[0]?.type==="back_forward"){
   try{const m=JSON.parse(sessionStorage.getItem(CLE_MEM)||"{}")[location.href];if(m&&m.url===location.href)lecture.reprisePage=m}catch{}
  }
 }
 // Al-Fâtiha et ses parcours : au retour d’une sourate, rouvrir l’aperçu d’où l’on est parti
 // et retrouver exactement le défilement (y compris après le saut automatique vers l’ancre #famille-N).
 if(/\/fatiha\.html$/.test(location.pathname)&&self===top){
  const CLE_FA="fatiha-retour-apercu";
  addEventListener("pagehide",()=>{try{
   const b=document.querySelector("#fatiha-page .fil-step.ouv .fo-sourate");
   sessionStorage.setItem(CLE_FA,JSON.stringify({url:location.href,y:Math.round(scrollY),n:b?+b.dataset.n:0}));
  }catch{}});
  const retrouver=()=>{
   let o=null;try{o=JSON.parse(sessionStorage.getItem(CLE_FA)||"null");sessionStorage.removeItem(CLE_FA)}catch{}
   if(!o||o.url!==location.href)return;
   const b=o.n&&document.querySelector(`#fatiha-page .fil-step .fo-sourate[data-n="${o.n}"]`);
   if(b&&!b.closest("[hidden]")&&b.getAttribute("aria-expanded")!=="true"&&self.actionsLectureSourate){
    const li=b.parentElement,zone=li.querySelector(".fs"),actions=li.querySelector(".fa-lecture-actions");
    if(zone){
     document.querySelectorAll("#fatiha-page .fil-step.ouv").forEach(x=>{x.classList.remove("ouv");x.querySelector(".fs").hidden=true;x.querySelector(".fo-sourate").setAttribute("aria-expanded","false")});
     const f=self.SOURATES?.find(x=>x.n===o.n);
     if(actions&&f)actions.innerHTML=actionsLectureSourate(o.n,f.versets,{ar:document.documentElement.dataset.langue==="ar"});
     zone.hidden=false;li.classList.add("ouv");b.setAttribute("aria-expanded","true");
    }
   }
   const y=o.y;scrollTo({top:y,behavior:"instant"});requestAnimationFrame(()=>scrollTo({top:y,behavior:"instant"}));
  };
  addEventListener("pageshow",e=>{
   if(e.persisted){retrouver();return}
   if(document.readyState==="complete")requestAnimationFrame(retrouver);
   else addEventListener("load",()=>requestAnimationFrame(retrouver),{once:true});
  });
 }
 const cle=s=>s===19?"maryam":s===50?"qaf":"s"+s;
 function nomEcran(){
  const u=new URL(location.href),f=u.pathname.split("/").pop()||"index.html";
  if(u.hash&&["personnages.html","prophetes.html"].includes(f)){const h=[...document.querySelectorAll("main h2")].find(x=>x.offsetParent);if(h&&h.textContent.trim())return h.textContent.trim().slice(0,38)}
  return u.pathname.includes("/sourates/")?"Lecture":self.CoranUI?.routes?.[f]?.[0]||"Accueil";
 }
 function noter(cible){try{sessionStorage.setItem("navigation-retour-v2",JSON.stringify({source:location.href,cible,nom:nomEcran(),date:Date.now()}))}catch{}}
 const ouvrir0=lecture.ouvrir;
 lecture.ouvrir=function(s,v,page){noter(new URL(page,location.href).href);return ouvrir0.apply(this,arguments)};
 lecture.consulter=function(s,v,page){const u=new URL(page,location.href);u.searchParams.set("v",v);noter(u.href);location.href=u.href};
 lecture.consultation=false;
 // Carte du lecteur : sa hauteur suit la place réellement visible jusqu’à la barre
 // Précédent / Suivant (sur iPhone, les barres de Safari peuvent fausser la mesure initiale).
 if(/\/sourates\//.test(location.pathname)&&self===top){
  const ajuster=()=>{
   const pg=document.getElementById("page"),nav=document.querySelector("nav.bar");
   if(!pg||!nav||!pg.style.getPropertyValue("--hc"))return;
   const h=Math.floor(nav.getBoundingClientRect().top-(pg.getBoundingClientRect().top+scrollY)-14);
   const actuel=parseFloat(pg.style.getPropertyValue("--hc"));
   if(h>=260&&Math.abs(h-actuel)>2)pg.style.setProperty("--hc",h+"px");
  };
  const plusTard=()=>{setTimeout(ajuster,60);setTimeout(ajuster,400)};
  ["resize","pageshow","orientationchange","load"].forEach(t=>addEventListener(t,plusTard));
  window.visualViewport?.addEventListener("resize",plusTard);
  document.addEventListener("visibilitychange",()=>{if(!document.hidden)plusTard()});
  document.addEventListener("DOMContentLoaded",()=>{
   plusTard();
   // Toute nouvelle mesure de la carte (polices, barre, transitions) est revérifiée.
   const pg=document.getElementById("page");
   if(pg)new MutationObserver(()=>setTimeout(ajuster,0)).observe(pg,{attributes:true,attributeFilter:["style"]});
  });
 }
 const q=new URLSearchParams(location.search),m=location.pathname.match(/\/sourates\/(\d{3})-[^/]*$/);
 if(!m||self!==top||q.has("cadre"))return;
 const s=+m[1],v=Number(q.get("v")),n=self.VC?.[s-1];
 if(!Number.isInteger(v)||v<1||(n&&v>n))return;
 const kv=cle(s)+"-v",ks=cle(s)+"-seen",SP=Storage.prototype,lire=SP.getItem,ecrire=SP.setItem;
 let actif=true;lecture.consultation=true;
 function finir(){
  actif=false;lecture.consultation=false;
  try{const u=new URL(location.href),st={...history.state};u.searchParams.delete("v");
   if(st.retourContextuel?.cible===location.href)st.retourContextuel={...st.retourContextuel,cible:u.href};
   history.replaceState(st,"",u.href)}catch{}
 }
 SP.getItem=function(k){if(actif&&this===localStorage&&k===kv)return String(v);return lire.apply(this,arguments)};
 SP.setItem=function(k,val){
  if(actif&&this===localStorage){
   if(k===kv){if(String(val)===String(v))return;finir()}
   else if(k===ks||k==="dernier")return;
  }
  return ecrire.apply(this,arguments);
 };
})();
// Version 61 : barre du bas à quatre onglets (Lire · Explorer · Pratiquer · Moi). Explorer réunit Comprendre et Découvrir.
// « Apprendre » devient « Apprendre les mots » dans Pratiquer (Lamine : Pratiquer = je m’entraîne) ; noms français et arabes alignés.
(() => {
 const ui=window.CoranUI;if(!ui||!ui.routes)return;
 const R=ui.routes,noms={"pratiquer.html":["Pratiquer","طبّق"],"espace.html":["Moi","أنا"],"vocabulaire.html":["Apprendre les mots","تعلّم الكلمات"]};
 for(const [p,[fr,ar]] of Object.entries(noms))if(R[p]){R[p][0]=fr;R[p][1]=ar}
 if(R["vocabulaire.html"]){R["vocabulaire.html"][2]="pratiquer.html";R["vocabulaire.html"][3]="pratiquer.html"}
 if(R["racine.html"])R["racine.html"][3]="pratiquer.html";
 // Fil d’or global : même enveloppe que les autres pages (titre, retour « ‹ Lire »).
 if(!R["fil-or.html"])R["fil-or.html"]=["Fil d’or global","الخيط الناظم للقرآن","explorer.html","explorer.html","catalogue"];
 if(ui.page==="fil-or.html"&&window.top===window.self){const h=document.documentElement;h.dataset.uiShell="page";h.dataset.uiLayout="catalogue"}
 // V67 : « Comprendre » (cartes d’Al-Fâtiha), rangé dans Pratiquer → Apprendre.
 if(!R["cartes-fatiha.html"])R["cartes-fatiha.html"]=["Comprendre","افهم","pratiquer.html","pratiquer.html","catalogue"];
 if(ui.page==="cartes-fatiha.html"&&window.top===window.self){const h=document.documentElement;h.dataset.uiShell="page";h.dataset.uiLayout="catalogue"}
 // V27 : Al-Fâtiha et le Fil d’or sont rangés dans Explorer (retour et onglet actif).
 for(const p of ["fatiha.html","fil-or.html"])if(R[p]){R[p][2]="explorer.html";R[p][3]="explorer.html"}
 const ar=()=>document.documentElement.dataset.langue==="ar";
 function renommer(){
  for(const [p,[fr,a]] of Object.entries(noms)){
   for(const el of document.querySelectorAll('.raccourcis-accueil a[href$="/'+p+'"]')){
    el.title=fr;el.setAttribute("aria-label",ar()?a:fr);
    const lib=el.querySelector("small.lib");if(lib)lib.textContent=ar()?a:fr;
   }
   for(const el of document.querySelectorAll('#choix-menu-bas a[href$="/'+p+'"]')){
    const s=el.querySelector("span");el.firstChild.textContent=fr;if(s)s.textContent=a;
   }
  }
 }
 const anciens={"Apprendre":"Apprendre les mots","Mon espace":"Moi"};
 if(window.lecture&&typeof lecture.retour==="function"){
  const retour=lecture.retour;
  lecture.retour=function(el,fr,arabe){
   const neuf=anciens[fr];
   const r=retour.call(this,el,neuf||fr,arabe);
   if(neuf)queueMicrotask(()=>{for(const k of ["title","aria-label"]){const v=el.getAttribute(k);if(v&&v.includes(fr))el.setAttribute(k,v.replace(fr,neuf))}});
   return r;
  };
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",renommer,{once:true});else renommer();
 window.addEventListener("pageshow",renommer);
 new MutationObserver(()=>{if(document.documentElement.dataset.v19!==document.documentElement.dataset.langue){document.documentElement.dataset.v19=document.documentElement.dataset.langue||"";renommer()}}).observe(document.documentElement,{attributes:true,attributeFilter:["data-langue"]});
})();
// V36 (Lamine) : Comprendre (livre) et Enseignements (ampoule) dans la page de lecture, en haut de la carte du verset.
(()=>{
 if(!/\/sourates\/\d{3}-/.test(location.pathname))return;
 // Tesbih (Lamine, 2026-12-21) : la carte est une formule, pas une sourate ; ni livre ni ampoule en haut.
 if(parent!==self&&new URLSearchParams(location.search).get("tesbih")==="1")return;
 const n=+location.pathname.match(/\/sourates\/(\d{3})-/)[1];
 const src=(document.querySelector('script[src*="lecture.js"]')||{}).src||"";
 const base=src.replace(/lecture\.js.*$/,"");
 const charger=f=>new Promise((ok,ko)=>{if(document.querySelector('script[data-etude="'+f+'"]'))return ok();const sc=document.createElement("script");sc.src=base+f;sc.dataset.etude=f;sc.onload=ok;sc.onerror=ko;document.head.append(sc)});
 let pret=null;
 const ouvrir=async mode=>{try{pret=pret||charger("transitions.js?v=fil-or2").then(()=>charger("fiches-etude.js?v=fil-or2")).then(()=>charger("etude.js?v=36"));await pret;self.ouvrirEtude(n,mode)}catch(e){pret=null}};
 const ICO=["M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14","M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9zM10 21h4"];
 // V43 (Lamine, 2026-12-21) : sur les versets, « Enseignements » (i) et « Comprendre » (livre) sont rangés dans « Sourate »,
 // qui s’ouvre comme « Verset ». La barre Précédent / Suivant disparaît : on balaie ; « 30 / 135 » rejoint les outils de la carte.
 // Les cartes de noms d’Allah (ni « Sourate » ni « Verset ») gardent leur présentation.
 const nom=parent!==self&&new URLSearchParams(location.search).get("nom")==="1";
 const INFO='<circle cx="12" cy="12" r="9.5"/><path d="M12 11v6M12 7h.01"/>';
 const svg=c=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+c+'</svg>';
 const dessin=i=>svg(i===1&&!nom?INFO:'<path d="'+ICO[i]+'"/>');
 const LIB=[["Comprendre","افهم"],["Enseignements","الدروس المستفادة"]];
 const enAr=()=>document.documentElement.dataset.langue==="ar";
 const css=document.createElement("style");
 css.textContent=nom?"#ligne .etudes-lect{display:inline-flex;gap:2px;margin-inline-start:auto;align-self:center}#ligne .etudes-lect button{display:grid;place-items:center;width:44px;height:44px;padding:0;border:0;background:none;color:var(--red);cursor:pointer;border-radius:50%}#ligne .etudes-lect svg{width:23px;height:23px}":`
  #ligne .tg.so{cursor:pointer;touch-action:manipulation}
  #page:not(.avec-lien) #ligne .so i::after{content:"";display:inline-block;margin-inline-start:5px;width:5px;height:5px;border:solid currentColor;border-width:0 1.5px 1.5px 0;transform:translateY(-2px) rotate(45deg)}
  #page:not(.avec-lien) #ligne .so[aria-expanded=true] i::after{transform:rotate(225deg)}
  #infos-sourate:not([hidden]){position:absolute;top:calc(100% + 8px);right:0;display:flex;flex-direction:column;gap:8px;min-width:min(250px,calc(100vw - 28px));background:var(--card);padding:10px;border:1px solid var(--line);border-radius:16px;box-shadow:0 8px 28px #0006;cursor:default}
  #infos-sourate button{display:flex;align-items:center;gap:12px;direction:ltr;min-height:48px;padding:6px 12px;border:1px solid var(--line);border-radius:12px;background:var(--bg);color:var(--ink);font:600 15px Literata,serif;cursor:pointer;text-align:start}
  #infos-sourate svg{width:23px;height:23px;flex:none;color:var(--red)}
  #infos-sourate .arx{margin-inline-start:auto;font:700 18px/1.3 Amiri,serif;color:var(--mut)}
  html[data-langue=ar] #infos-sourate button{direction:rtl;font:700 19px/1.3 Amiri,serif}
  body:not(.dec) nav.bar{display:block;height:env(safe-area-inset-bottom,0px);padding:0;border:0;background:none;backdrop-filter:none;-webkit-backdrop-filter:none;pointer-events:none}
  nav.bar :is(#prev,#next){position:absolute;width:1px;height:1px;min-height:0;padding:0;margin:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
  body:not(.dec){padding-bottom:0}
  /* V45 : cinq outils, Boucle · Écouter · compteur au centre exact · Auto · Comprendre. Partager, Favori, Versets liés et Explication sont dans « Verset ». */
  #page>#outils-verset{position:absolute;left:10px;right:10px;bottom:12px;height:44px;z-index:3;display:flex;align-items:center;justify-content:space-between;direction:ltr;pointer-events:none}
  #page>#outils-verset button:is(#go,#repeter-sourate,#retourner-verset,#lampe,#auto-lecture,#son){position:static!important;inset:auto!important;transform:none!important;margin:0;flex:none;width:44px!important;min-width:0!important;height:44px!important;min-height:0!important;aspect-ratio:auto;pointer-events:auto;touch-action:manipulation}
  #page>#outils-verset button[hidden]{display:none!important}
  #page>#outils-verset>button#go{width:auto!important;min-width:72px!important;padding:0 10px;border:1px solid var(--line);border-radius:99px;background:var(--ui-selected,var(--bg));color:var(--red);font:600 15px/1 Literata,serif;font-variant-numeric:tabular-nums;word-spacing:-.12em;white-space:nowrap;cursor:pointer}
  /* Deux colonnes d’outils de même largeur de chaque côté : le compteur tombe au centre. */
  #outils-verset :is(#repeter-sourate,#retourner-verset){order:1}#outils-verset #son{order:2}#outils-verset #go{order:3}#outils-verset #auto-lecture{order:4}#outils-verset #lampe{order:5}
  #page>#outils-verset>button#lampe[hidden]{display:block!important;visibility:hidden}
  #outils-verset #repeter-sourate b{font-size:15px;white-space:nowrap}
  /* Écouter : action principale, pleine. Pendant l’écoute, un anneau l’entoure. */
  #page>#outils-verset>button#son{background:var(--red)!important;border-color:var(--red)!important;color:var(--card)!important}
  #page>#outils-verset>button#son[aria-pressed=true]{box-shadow:0 0 0 2px var(--card),0 0 0 4px var(--red)}
  /* Nombre d’écoutes restantes, sur le bouton Écouter. */
  #page>#outils-verset>button#son{position:relative!important}
  #son[data-fois]::after{content:attr(data-fois);position:absolute;top:-9px;right:-9px;min-width:24px;height:22px;box-sizing:border-box;padding:0 5px;border:1px solid var(--red);border-radius:99px;background:var(--card);color:var(--red);font:700 13px/20px Literata,serif;text-align:center}
  #infos-verset .audio-fois{grid-column:1/-1;display:grid;grid-template-columns:repeat(4,1fr);gap:8px;align-items:center;padding:10px;border:1px solid var(--line);border-radius:12px}
  #infos-verset .audio-fois>span{grid-column:1/-1;display:flex;justify-content:space-between;align-items:center;font:600 14px Literata,serif;color:var(--ink)}
  #infos-verset .audio-fois .arx{font:700 17px/1.3 Amiri,serif;color:var(--mut)}
  html[data-langue=ar] #infos-verset .audio-fois>span{font:700 19px/1.3 Amiri,serif}
  #infos-verset .audio-fois{direction:ltr}
  #infos-verset .audio-fois output{font:700 18px Literata,serif;color:var(--red);text-align:center}
  #infos-verset .audio-fois button{min-height:44px;padding:0;font-size:20px}
  #infos-verset .audio-fois button[aria-pressed=true]{background:var(--red);border-color:var(--red);color:var(--card)}
  /* Défilement : « ▶| » à l’arrêt, pause et « Auto » en marche, pour ne pas le confondre avec l’écoute. */
  #page>#outils-verset>button#auto-lecture{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:0!important}
  #outils-verset #auto-lecture::before{content:"";width:22px;height:22px;background:currentColor;-webkit-mask:var(--ico) center/contain no-repeat;mask:var(--ico) center/contain no-repeat;--ico:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 4.5v15L16 12zM18 4.5h2.6v15H18z'/%3E%3C/svg%3E")}
  #outils-verset #auto-lecture[data-etat=marche]{border:2px solid var(--red);background:var(--ui-selected,var(--bg))}
  #outils-verset #auto-lecture[data-etat=marche]::before{width:12px;height:11px;--ico:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2h6v20H4zM14 2h6v20h-6z'/%3E%3C/svg%3E")}
  #outils-verset #auto-lecture[data-etat=marche]::after{content:"Auto";font:700 13px/1 Literata,serif}
  html[data-langue=ar] #outils-verset #auto-lecture[data-etat=marche]::after{content:"تلقائي";font:700 14px/1 Amiri,serif}
  #outils-reserve{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);pointer-events:none}
  #outils-reserve button{position:static!important;width:1px!important;height:1px!important}
  #infos-verset .outils-panneau{display:grid;grid-template-columns:1fr 1fr;gap:8px;flex:1 0 100%;direction:ltr}
  #infos-verset .outils-panneau button{display:flex;align-items:center;justify-content:center;gap:9px;min-height:48px;padding:6px 10px;border:1px solid var(--line);border-radius:12px;background:var(--bg);color:var(--ink);font:600 15px Literata,serif;cursor:pointer;touch-action:manipulation}
  #infos-verset .outils-panneau svg{width:20px;height:20px;flex:none;color:var(--mut)}
  #infos-verset .outils-panneau :is([data-outil=atlas-verset],[data-outil=infoVerset]){grid-column:1/-1}
  #infos-verset .outils-panneau :is([data-outil=atlas-verset],[data-outil=infoVerset]) svg{color:#c99a1c}
  #page:has(#atlas-verset[hidden]) [data-outil=atlas-verset],#page:has(#infoVerset[hidden]) [data-outil=infoVerset],#page:not(:has(#infoVerset)) [data-outil=infoVerset]{display:none!important}
  #page:has(#coeur[aria-pressed=true]) [data-outil=coeur]{border-color:var(--ui-favorite,var(--or));color:var(--ui-favorite,var(--or))}
  #page:has(#coeur[aria-pressed=true]) [data-outil=coeur] svg{color:inherit;fill:currentColor}
  html[data-langue=ar] #infos-verset .outils-panneau{direction:rtl}html[data-langue=ar] #infos-verset .outils-panneau button{font:700 19px/1.3 Amiri,serif}
  /* Repères sur « Verset » : étoile si le verset est en favori, point doré s’il a des versets liés ou une explication. */
  #ligne .tg.vs{position:relative}
  #page:has(#coeur[aria-pressed=true]) #ligne .vs::before{content:"★";position:absolute;top:-7px;left:-6px;width:20px;height:20px;border-radius:50%;background:var(--card);color:var(--ui-favorite,var(--or));font:15px/20px sans-serif;text-align:center}
  #page:has(:is(#atlas-verset,#infoVerset):not([hidden])) #ligne .vs::after{content:"";position:absolute;bottom:5px;left:6px;width:7px;height:7px;border-radius:50%;background:#f0b93a}
  #page.avec-lien>#outils-verset.outils-verset{display:flex!important;justify-content:center;gap:12px}
  #page.avec-lien>#outils-verset.outils-verset>:not(#go,#auto-lecture){display:none!important}
  #page.avec-lien>#outils-verset.outils-verset>button#go{font-size:0}
  #page.avec-lien>#outils-verset.outils-verset>button#go::after{content:attr(data-partie);font-size:14px}
  @media(max-width:400px){#page>#outils-verset{left:7px;right:7px}}
 `;
 // Répétition de l’audio du verset (Lamine, V46) : 1 à 99 fois, ou sans fin ; réglage gardé sur l’appareil.
 let fois=1,dites=0;
 try{const x=localStorage.getItem("audio-repeter");fois=x==="sans-fin"?Infinity:Math.min(99,Math.max(1,parseInt(x)||1))}catch{}
 const texteFois=n=>n===Infinity?"∞":n+"×";
 const majFois=()=>{
  const b=document.getElementById("son"),reste=fois-dites;
  if(b){
   if(fois>1&&reste>0)b.dataset.fois=texteFois(reste);else delete b.dataset.fois;
   const t=enAr()?"استمع إلى الآية":"Écouter le verset";
   b.title=fois===1?t:t+(enAr()?" · "+(fois===Infinity?"بلا توقف":texteFois(fois)):fois===Infinity?", sans fin":", "+fois+" fois");b.setAttribute("aria-label",b.title);
  }
  const g=document.querySelector("#infos-verset .audio-fois");if(!g)return;
  g.querySelector("output").textContent=texteFois(fois);
  g.querySelector('[data-audio="-"]').disabled=fois===1;
  g.querySelector('[data-audio="+"]').disabled=fois===Infinity||fois===99;
  g.querySelector('[data-audio="inf"]').setAttribute("aria-pressed",String(fois===Infinity));
 };
 const reglerFois=a=>{
  fois=a==="inf"?(fois===Infinity?1:Infinity):fois===Infinity?(a==="-"?1:fois):Math.min(99,Math.max(1,fois+(a==="+"?1:-1)));
  try{localStorage.setItem("audio-repeter",fois===Infinity?"sans-fin":String(fois))}catch{}
  majFois();
 };
 if(!nom&&self.lecture)lecture.repetitionAudio={fois:()=>fois,enCours(n){dites=n;majFois()}};
 const PANNEAU=[
  ["partage","Partager","مشاركة",'<path d="M12 3v13M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>'],
  ["coeur","Favori","المفضلة",'<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.300l-5.600 2.900 1.100-6.200L3 9.600l6.200-.9z"/>'],
  ["atlas-verset","Versets liés","الآيات المرتبطة",'<path d="M12 12 5 5m7 7 7-7m-7 7-7 7m7-7 7 7"/><circle cx="5" cy="5" r="2.5"/><circle cx="19" cy="5" r="2.500"/><circle cx="5" cy="19" r="2.500"/><circle cx="19" cy="19" r="2.500"/>'],
  ["infoVerset","Explication","شرح",INFO]];
 let ouvert=false;
 const basculer=o=>{
  ouvert=o;
  const p=document.getElementById("infos-sourate"),so=document.querySelector("#ligne .so");
  if(p)p.hidden=!o;
  so?.setAttribute("aria-expanded",String(o));
  document.dispatchEvent(new Event("infos-verset-change"));
  const v=document.querySelector("#infos-verset:not([hidden])");
  if(o&&v){v.hidden=true;document.querySelector("#ligne .vs")?.setAttribute("aria-expanded","false");document.dispatchEvent(new Event("infos-verset-change"))}
 };
 const OUTILS="#go,#repeter-sourate,#retourner-verset,#infoVerset,#atlas-verset,#lampe,#auto-lecture,#son,#partage,#coeur",RESERVE="#infoVerset,#atlas-verset,#partage,#coeur";
 const ranger=()=>{
  const pg=document.getElementById("page"),go=document.getElementById("go");if(!pg||!go)return;
  let o=document.getElementById("outils-verset");
  if(!o){
   o=document.createElement("div");o.id="outils-verset";o.className="outils-verset";pg.append(o);
   go.title=enAr()?"الذهاب إلى آية":"Aller à un verset";o.append(go);
   const r=document.createElement("div");r.id="outils-reserve";pg.append(r);
  }
  // Les vrais boutons Partager, Favori, Versets liés et Explication restent hors écran : « Verset » les actionne.
  const r=document.getElementById("outils-reserve");
  for(const b of pg.querySelectorAll(OUTILS)){const res=b.matches(RESERVE),c=res?r:o;if(b.parentNode!==c){if(res)b.tabIndex=-1;c.append(b)}}
 };
 // Au dernier verset, un balayage de plus fait ce que faisait « Terminer » (#next.fin, hors écran).
 if(!nom){
  const naviguer=window.navigationCarte;
  window.navigationCarte=(carte,avancer,...suite)=>naviguer(carte,carte?.id!=="page"?avancer:delta=>{
   const n=document.getElementById("next");
   if(delta>0&&n?.classList.contains("fin")&&!n.disabled&&!carte.classList.contains("avec-lien")){n.click();return true}
   return avancer(delta);
  },...suite);
 }
 const poser=()=>{
  const l=document.getElementById("ligne");
  if(!css.isConnected&&(l||!nom))document.head.append(css);
  if(!nom)ranger();
  if(!l)return;
  if(nom){
   if(l.querySelector(".etudes-lect"))return;
   const g=document.createElement("span");g.className="etudes-lect";
   g.innerHTML=[1,0].map(i=>{const t=LIB[i][+enAr()];return '<button type="button" data-etude-lect="'+i+'" aria-haspopup="dialog" aria-label="'+t+'" title="'+t+'">'+dessin(i)+'</button>'}).join("");
   l.append(g);return;
  }
  const iv=l.querySelector("#infos-verset");
  if(iv&&!iv.querySelector(".outils-panneau")){
   const g=document.createElement("div");g.className="outils-panneau";
   g.innerHTML=PANNEAU.map(([id,fr,ara,d])=>'<button type="button" data-outil="'+id+'"'+(id==="coeur"?" data-favori-verset":"")+'>'+svg(d)+'<span>'+(enAr()?ara:fr)+'</span></button>').join("");
   const r=document.createElement("div");r.className="audio-fois";r.setAttribute("role","group");r.setAttribute("aria-label",enAr()?"تكرار التلاوة":"Répéter l’audio");
   r.innerHTML=(enAr()?'<span lang="ar" dir="rtl">تكرار التلاوة</span>':'<span>Répéter l’audio<span class="arx" lang="ar">تكرار التلاوة</span></span>')+'<button type="button" data-audio="-" aria-label="'+(enAr()?"أقل":"Une fois de moins")+'">−</button><output></output><button type="button" data-audio="+" aria-label="'+(enAr()?"أكثر":"Une fois de plus")+'">+</button><button type="button" data-audio="inf" aria-label="'+(enAr()?"بلا توقف":"Sans fin")+'">∞</button>';
   g.append(r);iv.append(g);majFois();
  }
  const so=l.querySelector(".so");
  if(!so||l.querySelector("#infos-sourate"))return;
  so.setAttribute("role","button");so.tabIndex=0;so.setAttribute("aria-controls","infos-sourate");so.setAttribute("aria-expanded",String(ouvert));
  so.title=enAr()?"الدروس المستفادة وفهم السورة":"Enseignements et Comprendre la sourate";
  const p=document.createElement("div");p.id="infos-sourate";p.hidden=!ouvert;
  p.innerHTML=[1,0].map(i=>'<button type="button" data-etude-lect="'+i+'" aria-haspopup="dialog">'+dessin(i)+(enAr()?'<span>'+LIB[i][1]+'</span>':'<span>'+LIB[i][0]+'</span><span class="arx" lang="ar">'+LIB[i][1]+'</span>')+'</button>').join("");
  l.append(p);
 };
 // En capture : la ligne du haut arrête la propagation de ses propres touchers.
 document.addEventListener("click",e=>{
  const c=e.target.closest?.bind(e.target);if(!c)return;
  const b=c("[data-etude-lect]");
  if(b){e.preventDefault();e.stopPropagation();if(!nom){basculer(false);document.querySelector("#ligne .so")?.focus({preventScroll:true})}ouvrir(+b.dataset.etudeLect);return}
  if(nom)return;
  const f=c("[data-audio]");
  if(f){e.preventDefault();e.stopPropagation();if(!f.disabled)reglerFois(f.dataset.audio);return}
  const a=c("[data-outil]");
  if(a){
   e.preventDefault();e.stopPropagation();
   // Le favori laisse « Verset » ouvert, pour voir l’étoile s’allumer.
   if(a.dataset.outil!=="coeur"){const v=document.querySelector("#ligne .vs");v?.click();v?.focus({preventScroll:true})}
   document.getElementById(a.dataset.outil)?.click();
   if(a.dataset.outil==="coeur"&&document.querySelector("#infos-verset[hidden]"))document.querySelector("#ligne .vs").click();
   return;
  }
  if(c("#ligne .so")&&!c(".avec-lien")){e.preventDefault();e.stopPropagation();basculer(!ouvert);return}
  if(ouvert&&!c("#infos-sourate"))basculer(false);
 },true);
 document.addEventListener("keydown",e=>{
  if(nom)return;
  if((e.key==="Enter"||e.key===" ")&&e.target.matches?.("#ligne .so")){e.preventDefault();e.stopPropagation();e.target.click()}
  else if(e.key==="Escape"&&ouvert){e.stopPropagation();basculer(false);document.querySelector("#ligne .so")?.focus({preventScroll:true})}
 },true);
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",poser,{once:true});else poser();
 new MutationObserver(poser).observe(document.documentElement,{childList:true,subtree:true});
})();
// END LIENS DIRECTS V16
