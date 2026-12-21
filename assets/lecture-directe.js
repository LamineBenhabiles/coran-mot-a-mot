/* Mode pilote. Ne modifie ni les cartes ni les clés de progression.
   Les liens gardent les routes natives ; le navigateur garde retour/partage. */
(()=>{
 "use strict";
 if(self!==top||new URLSearchParams(location.search).get("direct")!=="1")return;
 const source=document.currentScript?.src;
 if(!source)return;
 const root=new URL("../",source);
 const lire=(k)=>{try{return localStorage.getItem(k)}catch{return null}};
 const n=Number(location.pathname.match(/\/sourates\/(\d{3})-/)?.[1]);
 const tete=document.documentElement;
 const ar=tete.dataset.langue==="ar";
 const deux=tete.dataset.langue==="deux";
 const t=(fr,a)=>ar?a:fr;
 const fmt=new Intl.NumberFormat(ar?"ar":"fr-CA");
 const svg=(p)=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+p+'"/></svg>';
 const el=(tag,cl,txt)=>{const e=document.createElement(tag);if(cl)e.className=cl;if(txt)e.textContent=txt;return e};
 const boutons={
  menu:svg("M4 6h16M4 12h16M4 18h16"),
  close:svg("m6 6 12 12M18 6 6 18"),
  settings:svg("M4 7h16M4 12h16M4 17h16M9 4v6M15 9v6M9 14v6")
 };
 const href=(path)=>new URL(path,root).href;
 const lectureURL=(s)=>{
  const u=new URL(s.page,root);u.searchParams.set("direct","1");if(s.n===1)u.hash="lire";return u.href;
 };
 const legacy=()=>{
  const u=new URL(location.href);u.searchParams.delete("direct");return u.href;
 };
 const norm=(s)=>String(s).normalize("NFD").replace(/[\u0300-\u036f\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed]/g,"").toLowerCase().replace(/[ʿʾ’'\-\s]/g,"").replace(/[٠-٩]/g,x=>String(x.charCodeAt(0)-1632));
 function chargerCatalogue(){
  if(self.SOURATES?.length===114)return Promise.resolve(self.SOURATES);
  return new Promise((resolve,reject)=>{
   const s=document.createElement("script");s.src=href("sourates.js");
   s.onload=()=>self.SOURATES?.length===114?resolve(self.SOURATES):reject(Error("Catalogue incomplet"));
   s.onerror=reject;document.head.append(s);
  });
 }
 function installer(sourates){
  if(!sourates.find(s=>s.n===n)||document.getElementById("direct-catalogue"))return;
  const style=document.createElement("link");style.rel="stylesheet";style.href=href("assets/lecture-directe.css");
  style.onload=()=>{tete.dataset.lectureDirecte="1";topbar.style.removeProperty("display");dispatchEvent(new Event("resize"))};
  style.onerror=()=>{topbar.remove();document.querySelectorAll(".direct-dialog").forEach(d=>d.remove())};
  document.head.append(style);
  // On ne masque les commandes d'origine qu'après installation du pilote.
  const topbar=el("div","direct-top");topbar.style.display="none";topbar.setAttribute("role","navigation");topbar.setAttribute("aria-label",t("Navigation de lecture","التنقل في القراءة"));
  const menu=el("button");menu.id="direct-catalogue";menu.type="button";menu.innerHTML=boutons.menu;
  menu.append(el("span","",t("Sourates","السور")));menu.setAttribute("aria-haspopup","dialog");
  const prog=el("button");prog.id="direct-progression";prog.type="button";prog.setAttribute("aria-haspopup","dialog");prog.setAttribute("aria-label",t("Ma progression","تقدمي"));
  const valeur=el("span");valeur.id="direct-percent";const barre=el("span","direct-meter");const trait=el("i");barre.append(trait);prog.append(valeur,barre);
  const reg=el("button");reg.id="direct-settings";reg.type="button";reg.innerHTML=boutons.settings;reg.setAttribute("aria-label",t("Réglages","الإعدادات"));reg.setAttribute("aria-haspopup","dialog");
  topbar.append(menu,prog,reg);
  const main=document.querySelector("body > main");
  if(!main)return;
  main.before(topbar);
  function dialog(id,title,cls=""){
   const d=el("dialog","direct-dialog "+cls);d.id=id;
   d.dir=ar?"rtl":"ltr";
   const h=el("div","direct-head"),titre=el("h2","",title);titre.id=id+"-title";d.setAttribute("aria-labelledby",titre.id);
   const close=el("button");close.type="button";close.innerHTML=boutons.close;close.setAttribute("aria-label",t("Fermer","إغلاق"));
   h.append(titre,close);const c=el("div","direct-content");d.append(h,c);document.body.append(d);
   close.onclick=()=>d.close();
   // Le clavier d’un panneau ne doit pas faire tourner la carte derrière.
   d.addEventListener("keydown",e=>e.stopPropagation());
   d.addEventListener("click",e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});
   return {d,c};
  }
  const cat=dialog("direct-drawer",t("Sourates","السور"));
  const modes=el("div","direct-tabs");modes.setAttribute("role","group");modes.setAttribute("aria-label",t("Choisir une vue","اختيار العرض"));
  const recherche=el("input","direct-search");recherche.type="search";recherche.id="direct-search";recherche.placeholder=t("Nom ou numéro de sourate","اسم السورة أو رقمها");recherche.setAttribute("aria-label",recherche.placeholder);
  const contenu=el("div");cat.c.append(modes,recherche,contenu);
  let mode="sourates";
  const sections=[
   ["sourates",t("Toutes","كل السور")],["parcours",t("Parcours","المسارات")],["activites",t("Activités","الأنشطة")]
  ];
  const changer=key=>{mode=key;recherche.hidden=key!=="sourates";for(const b of modes.children)b.setAttribute("aria-pressed",String(b.dataset.mode===key));rendre()};
  for(const [key,nom] of sections){const b=el("button","",nom);b.type="button";b.dataset.mode=key;b.onclick=()=>changer(key);modes.append(b)}
  function lienSimple(liste,chemin,fr,a,description){
   const an=el("a");an.href=href(chemin);const copy=el("span");copy.append(el("b","",t(fr,a)));
   if(deux){const label=el("small","direct-ar",a);label.lang="ar";label.dir="rtl";copy.append(label)}
   if(description)copy.append(el("small","",description));an.append(copy);liste.append(an);return an;
  }
  function groupe(heading,rows){
   if(heading)contenu.append(el("h3","direct-section",heading));
   const l=el("div","direct-list simple");for(const row of rows)lienSimple(l,...row);contenu.append(l);
  }
  function rendre(){
   contenu.replaceChildren();
   if(mode==="sourates"){
    const query=norm(recherche.value.trim());
    const lignes=sourates.filter(s=>!query||norm(s.fr).includes(query)||norm(s.ar).includes(query)||String(s.n)===query);
    if(!lignes.length){contenu.append(el("p","direct-note",t("Aucune sourate trouvée.","لم يتم العثور على سورة.")));return}
    const l=el("div","direct-list");
    for(const s of lignes){
     const a=el("a");a.href=lectureURL(s);a.dataset.sourate=String(s.n);
     if(s.n===n){a.setAttribute("aria-current","page");a.onclick=e=>{e.preventDefault();cat.d.close()}}
     const k=Number(self.lecture?.verset(s.n))||0;
     const label=el("span");label.append(el("b","",t(s.fr,s.ar)));
     label.append(el("small","",t(s.versets+" versets",s.versets+" آية")+(k>1?t(" · Reprendre "+k," · متابعة "+k):"")));
     const numero=el("span","direct-num",fmt.format(s.n));a.append(numero,label);
     if(deux){const arabe=el("span","direct-ar",s.ar);arabe.lang="ar";arabe.dir="rtl";a.append(arabe)}
     else{a.append(el("span","direct-num",s.n===n?t("En cours","الحالية"):"›"))}
     l.append(a);
    }
    contenu.append(l);
   }else if(mode==="parcours"){
    groupe(t("Lire à travers une structure","قراءة وفق بنية"),[
     ["fatiha.html","Le Coran à travers Al-Fâtiha","القرآن من خلال الفاتحة",t("Sept familles de sourates","سبع عائلات من السور")],
     ["fil-or.html","Fil d’or global","الخيط الناظم",t("Continuité entre les sourates","الترابط بين السور")]
    ]);
    groupe(t("Approfondir les liens","تعمّق الروابط"),[
     ["atlas.html","Atlas coranique","أطلس القرآن",t("Échos et connexions","الأصداء والروابط")],
     ["explorer.html","Découvrir le Coran","اكتشف القرآن"]
    ]);
   }else{
    groupe(t("Pratiquer","الممارسة"),[
     ["vocabulaire.html","Apprendre les mots","تعلّم الكلمات"],
     ["tesbih.html","Tesbih","التسبيح"],
     ["noms-allah.html","Noms d’Allah","أسماء الله الحسنى"],
     ["vie.html","Dans ma vie","في حياتي"]
    ]);
    groupe(t("Mes activités","نشاطاتي"),[
     ["favoris.html","Favoris","المفضلة"],["activite.html","Activité","النشاط"],["espace.html","Mon espace","مساحتي"]
    ]);
   }
  }
  recherche.oninput=rendre;changer("sourates");
  menu.onclick=()=>{changer("sourates");recherche.value="";rendre();cat.d.showModal()};
  const stats=dialog("direct-stats",t("Ma progression","تقدمي"),"direct-sheet");
  const contexte=el("p","direct-note");const mesures=el("div","direct-metrics");
  const avance=el("span","direct-meter");avance.style.height="6px";const remplissage=el("i");avance.append(remplissage);
  stats.c.append(contexte,avance,mesures);
  const sl=el("div","direct-list simple");
  lienSimple(sl,"activite.html","Historique de lecture","سجل القراءة");
  lienSimple(sl,"favoris.html","Mes favoris","المفضلة");
  lienSimple(sl,"khatm.html","Suivi du Khatm","متابعة الختم");stats.c.append(sl);
  function actualiser(){
   const lu=self.lecture.lus(),total=self.lecture.total,pct=Math.min(100,100*lu/total);
   valeur.textContent=fmt.format(Math.round(pct*10)/10)+" %";trait.style.width=pct+"%";remplissage.style.width=pct+"%";
   const max=sourates.find(s=>s.n===n).versets;
   const v=Math.min(max,Math.max(1,Number(document.querySelector("#ligne .vs b")?.textContent)||1));
   const pos=self.lecture.position(n,v);
   contexte.textContent=t("Juz’ "+pos.j+" sur 30 · Ḥizb "+pos.h,"الجزء "+pos.j+" من 30 · الحزب "+pos.h);
   mesures.replaceChildren();
   for(const [num,label] of [[lu,t("versets lus","آيات مقروءة")],[self.lecture.mots.lus().t,t("mots lus","كلمات مقروءة")],[self.lecture.totalCoeurs(),t("cœurs","قلوب")]]){
    const m=el("div");m.append(el("strong","",fmt.format(num)),el("small","",label));mesures.append(m)
   }
  }
  prog.onclick=()=>{actualiser();stats.d.showModal()};actualiser();
  const vn=document.getElementById("vn");
  if(vn)new MutationObserver(actualiser).observe(vn,{childList:true,subtree:true,characterData:true});
  addEventListener("pageshow",actualiser);
  const settings=dialog("direct-preferences",t("Réglages","الإعدادات"),"direct-sheet");
  function choix(label,options,value,changer){
   const l=el("label","direct-setting",label),select=el("select");
   for(const [val,nom] of options){const o=el("option","",nom);o.value=val;select.append(o)}
   select.value=value;select.onchange=()=>changer(select.value);l.append(select);settings.c.append(l)
  }
  choix(t("Apparence","المظهر"),[["light",t("Clair","فاتح")],["dark",t("Sombre","داكن")],["soir",t("Soir","المساء")],["kenzy","Kenzy"],["djohra","Djohra"],["kaaba","Kaaba"]],self.themeActuel(),self.choisirTheme);
  choix(t("Langue","اللغة"),[["fr","Français"],["ar","العربية"],["deux","Français · العربية"]],self.langueActuelle(),self.choisirLangue);
  choix(t("Défilement","التمرير"),[["vertical",t("Vertical","عمودي")],["horizontal",t("Horizontal","أفقي")]],self.modeNavigationCarte(),self.choisirNavigationCarte);
  const taille=el("div","direct-setting",t("Taille du texte","حجم النص"));const commandes=el("span");
  for(const [signe,delta,nom] of [["−",-1,t("Réduire","تصغير")],["+",1,t("Agrandir","تكبير")]]){const b=el("button","",signe);b.type="button";b.setAttribute("aria-label",nom);b.onclick=()=>self.changerTaille(delta);commandes.append(b)}
  taille.append(commandes);settings.c.append(taille);
  const liens=el("div","direct-list simple");liens.style.marginTop="16px";
  lienSimple(liens,"index.html#reglages-rapides","Tous les réglages et les sources","كل الإعدادات والمصادر");
  const sortie=lienSimple(liens,"","Quitter le mode pilote","الخروج من الوضع التجريبي");sortie.href=legacy();sortie.dataset.directExit="1";sortie.addEventListener("click",()=>{sortie.href=legacy()});
  settings.c.append(liens);reg.onclick=()=>settings.d.showModal();
  // Les liens natifs de verset(s) gardent le contexte direct ; aucune interception des actions du moteur.
  document.addEventListener("click",e=>{
   if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
   const a=e.target.closest("a[href]");if(!a||a.target==="_blank"||a.dataset.directExit==="1")return;
   const u=new URL(a.href,location.href);
   if(u.origin!==location.origin||!u.pathname.startsWith(root.pathname+"sourates/"))return;
   u.searchParams.set("direct","1");a.href=u.href;
  },true);
 }
 function demarrer(){chargerCatalogue().then(installer).catch(e=>console.warn("Lecture directe : retour au lecteur natif",e))}
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",demarrer,{once:true});else demarrer();
})();
