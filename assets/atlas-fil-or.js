/* Atlas autonome : catalogue du fil d’or, séparé des échos et du suivi de lecture. */
(()=>{
"use strict";
if(window!==top&&new URLSearchParams(location.search).get("embed")==="1")return;
const $=id=>document.getElementById(id), standalone=!!$("fil-standalone"), home=standalone||!!$("vues"), nav=$(standalone?"fil-standalone":home?"vues":"atlas-fil-nav"), panel=$("atlas-fil"), echoes=$("atlas-echoes");
const lang=document.documentElement.dataset.langue, ar=lang==="ar", both=lang!=="fr"&&!ar;
const t=(fr,aa)=>ar?aa:fr, meta=new Map(SOURATES.map(s=>[s.n,s]));
const create=(tag,txt,cls)=>{const e=document.createElement(tag);if(txt!=null)e.textContent=txt;if(cls)e.className=cls;return e};
const button=(txt,fn,cls="outil")=>{const b=create("button",txt,cls);b.type="button";b.onclick=fn;return b};
const ref=s=>s.n+":"+s.a+(s.b===s.a?"":"–"+s.b);
const sourateHref=n=>meta.get(n).page+(n===1?"#lire":"");
const name=n=>t(meta.get(n).fr,meta.get(n).ar);
function bilingual(parent,fr,aa,tag="p",cls=""){
 const p=create(tag,t(fr,aa),cls);p.lang=t("fr","ar");p.dir=t("ltr","rtl");parent.append(p);
 if(both){const a=create(tag,aa,cls+" fil-ar");a.lang="ar";a.dir="rtl";parent.append(a);}
}
let MAJ=null;window.addEventListener("pageshow",()=>MAJ&&MAJ());window.addEventListener("storage",e=>{if((e.key==="lus"||e.key===null)&&MAJ)MAJ()});document.addEventListener("visibilitychange",()=>{if(!document.hidden&&MAJ)MAJ()});
let loaded=null, active=false, family=null, serial=0, scrollEcho=0;
const view=$("atlas-fil-view"), tab=$("atlas-fil-tab"), origin=$("atlas-echo-tab");
if(!home){origin.textContent=t("Versets liés","الآيات المترابطة");tab.textContent=t("Fil d’or global","الخيط الناظم للقرآن");
nav.setAttribute("aria-label",t("Explorer l’Atlas","استكشاف الأطلس"));nav.hidden=false;}
function scripts(){
 if(loaded)return loaded;
 loaded=Promise.all([...(!self.axeTransitions?["assets/transitions.js"]:[]),...(!self.filOrGlobal?["assets/fil-or-global.js?v=5"]:[])].map(src=>new Promise((resolve,reject)=>{
  const script=document.createElement("script");script.src=src;script.onload=resolve;script.onerror=()=>{script.remove();reject(Error(src))};document.head.append(script);
 }))).catch(e=>{loaded=null;throw e});
 return loaded;
}
function setUrl(n){
 const u=new URL(location.href);if(n===null)u.searchParams.delete("fil");else u.searchParams.set("fil",String(n));
 history.replaceState(history.state,"",u);
}
// Phrase d’orientation de chaque parcours (angle choisi), sous la description.
const ORIENT=[["Ce parcours commence par l’unicité d’Allah, puis passe à la création qui dépend de Lui et aux bienfaits qui appellent la gratitude.", "يبدأ هذا المسار بتوحيد الله، ثم ينتقل إلى الخلق المفتقر إليه، وإلى النعم التي تدعو إلى الشكر."], ["Ce parcours suit la guidance, de la demande du droit chemin à la descente de la révélation, jusqu’à ceux qui l’écoutent sincèrement.", "يتتبّع هذا المسار الهداية، من سؤال الصراط المستقيم إلى نزول الوحي، وصولًا إلى من يستمعون إليه بصدق."], ["Ce parcours rassemble les obstacles qui détournent de la vérité : l’orgueil, le refus des messagers, l’oreille fermée et l’illusion de la richesse.", "يجمع هذا المسار العوائق التي تصرف عن الحق: الكِبر، وردّ الرسل، وإغلاق السمع، ووهم الغنى."], ["Ce parcours traverse l’épreuve de la foi, les détresses des prophètes et leur secours, jusqu’à la consolation et l’espérance.", "يمرّ هذا المسار بابتلاء الإيمان وشدائد الأنبياء ونجاتهم، وصولًا إلى المواساة والرجاء."], ["Ce parcours va de la dignité de l’être humain à la purification de l’âme, au retour vers Allah et à la sincérité des actes.", "يمضي هذا المسار من كرامة الإنسان إلى تزكية النفس، والرجوع إلى الله، وصدق الأعمال."], ["Ce parcours fait de la foi une responsabilité envers les autres : parents, parole donnée, justice, et partage avec le pauvre.", "يجعل هذا المسار الإيمان مسؤولية تجاه الآخرين: الوالدين، والكلمة المعطاة، والعدل، ومواساة الفقير."], ["Ce parcours mène de la possibilité de la résurrection au Jour de la décision, où chaque acte, même infime, est pesé.", "يقود هذا المسار من إمكان البعث إلى يوم الفصل، حيث يُوزن كل عمل ولو كان مثقال ذرّة."]];
const BOOK='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6C9 3 5 3 2 5v15c3-2 7-2 10 0 3-2 7-2 10 0V5c-3-2-7-2-10 1zm0 0v14"/></svg>';
// Titre bilingue sur une ligne : français à gauche, arabe à droite (dans toutes les langues).
function titres(parent,fr,aa,tag="span",cls="fo-titres"){
 const w=create(tag,null,cls);
 const f=create("span",fr,"fo-fr");f.lang="fr";const a=create("span",aa,"fo-ar");a.lang="ar";a.dir="rtl";
 w.append(f,a);parent.append(w);return w;
}
function catalog(){
 MAJ=null;family=null;setUrl(0);view.replaceChildren();
 document.documentElement.dataset.filVue="sommaire";
 const intro=create("p",t("Sept parcours pour relier les sourates entre elles, du plus simple au plus large.","سبعة مسارات تربط السور بعضها ببعض، من الأيسر إلى الأوسع."),"fo-intro");view.append(intro);
 const list=create("div",null,"fil-global-menu fo-sommaire");
 self.filOrGlobal.forEach((g,i)=>{
  const btn=button(null,()=>showFamily(i),"fil-row fo-entree");
  const num=create("span",String(i+1).padStart(2,"0"),"fo-num");num.setAttribute("aria-hidden","true");
  const txt=create("span",null,"fo-txt");titres(txt,g.fr,g.ar);txt.append(create("small",t(g.desc[0],g.desc[1]),"fo-desc"));
  const meta=create("span",null,"fo-compte");meta.append(create("b",String(g.steps.length)),create("small",t("sourates","سورة")));
  const chev=create("span","›","fo-chev");chev.setAttribute("aria-hidden","true");
  btn.setAttribute("aria-label",(i+1)+". "+g.fr+" · "+g.ar+" · "+g.steps.length+" "+t("sourates","سورة"));
  btn.append(num,txt,meta,chev);list.append(btn);
 });view.append(list);
}
// Ligne de sourate de la page autonome : rang dans le parcours sur le fil, noms FR/AR, versets.
function ligneSourate(s,j){
 const m=meta.get(s.n),a=create("a",null,"fo-sourate");a.href=sourateHref(s.n);a.dataset.n=s.n;
 const pt=create("span",String(j+1),"fo-point");pt.setAttribute("aria-hidden","true");
 const noms=create("span",null,"fo-noms");titres(noms,m.fr,m.ar);
 noms.append(create("small",t("Sourate ","سورة ")+s.n+" · "+m.versets+t(" versets"," آية"),"fo-info"));
 const chev=create("span","›","fo-chev");chev.setAttribute("aria-hidden","true");
 a.append(pt,noms,chev);return a;
}
// « Pourquoi ici ? » : la phrase de liaison existante, sur une ligne, dépliable (texte complet, arabe, versets visés).
function pourquoi(fr,aa,s){
 const w=create("div",null,"fo-pq"),b=create("button",null,"fo-pq-btn");b.type="button";b.setAttribute("aria-expanded","false");
 const txt=create("span",t(fr,aa),"fo-pq-txt");txt.lang=t("fr","ar");txt.dir=t("ltr","rtl");
 const ic=create("span","▾","fo-pq-ic");ic.setAttribute("aria-hidden","true");b.append(txt,ic);
 const plus=create("div",null,"fo-pq-plus");plus.hidden=true;
 if(both&&aa){const a=create("p",aa,"fo-pq-ar");a.lang="ar";a.dir="rtl";plus.append(a)}
 if(s&&!(s.a===1&&s.b===meta.get(s.n).versets)){
  const r=s.a===s.b?String(s.a):s.a+"–"+s.b,l=create("a",null,"fo-pq-lire");l.href=sourateHref(s.n);
  l.addEventListener("click",ev=>{if(ev.defaultPrevented||ev.button!==0||ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey||!self.lecture)return;ev.preventDefault();lecture.ouvrir(s.n,s.a,l.href)});
  l.innerHTML=BOOK;l.append(create("span",(s.a===s.b?t("Lire le verset ","قراءة الآية "):t("Lire les versets ","قراءة الآيات "))+r));plus.append(l);
 }
 b.onclick=()=>{const o=b.getAttribute("aria-expanded")!=="true";b.setAttribute("aria-expanded",String(o));w.classList.toggle("ouvert",o);plus.hidden=!o};
 w.append(b,plus);return w;
}
function detailAutonome(g,i,related){
 const list=create("ol",null,"fil-steps fo-fil");let membres=null;
 g.steps.forEach((s,j)=>{
  const rel=related.get(s.n);
  if(rel&&rel.refs[0].n===s.n){
   const groupe=create("li",null,"fo-groupe");
   const head=create("div",null,"fil-group-heading fo-groupe-tete");
   titres(head,rel.fr,rel.ar);
   membres=create("ol",null,"fo-membres");groupe.append(head);if(rel.why)groupe.append(pourquoi(rel.why[0],rel.why[1]));groupe.append(membres);list.append(groupe);
  }
  const e=create("li",null,"fil-step");e.append(ligneSourate(s,j));if(s.fr||s.ar)e.append(pourquoi(s.fr,s.ar,s));
  if(rel&&membres){membres.append(e);if(rel.refs[rel.refs.length-1].n===s.n)membres=null;}
  else list.append(e);
 });
 return list;
}
// Les groupes apparaissent uniquement dans les cartes des sourates contiguës.
function together(g){
 const related=new Map();
 for(const group of g.together||[])for(const r of group.refs)related.set(r.n,group);
 return related;
}
function showFamily(i,focus=true){
 const g=self.filOrGlobal[i];if(!g)return catalog();
 family=i;setUrl(i+1);view.replaceChildren();
 const back=button(t("‹ Les 7 parcours","‹ المسارات السبعة"),()=>{catalog();view.querySelectorAll(".fil-row")[i]?.focus()},"fil-back");
 document.documentElement.dataset.filVue="parcours";
 if(standalone){const barre=create("div",null,"fo-barre");barre.append(back);view.append(barre);}else view.append(back);
 const entete=create("div",null,standalone?"fil-entete fo-tete":"fil-entete");
 if(standalone){entete.append(create("small",t("Parcours "+(i+1)+" sur "+self.filOrGlobal.length,"المسار "+(i+1)+" من "+self.filOrGlobal.length),"fo-sur"));titres(entete,g.fr,g.ar,"h2","fo-titres fo-h");entete.append(create("p",t(g.desc[0],g.desc[1]),"fo-desc"));const o=ORIENT[i];if(o){const po=create("p",null,"fo-orient"),f=create("span",o[0],"frx"),a=create("span",o[1],"arx");f.lang="fr";a.lang="ar";a.dir="rtl";po.append(f,a);entete.append(po)}}
 else{bilingual(entete,g.fr,g.ar,"h2");bilingual(entete,g.desc[0],g.desc[1]);}
 view.append(entete);
 const suivi=standalone?create("div",null,"fo-suivi"):null;
 if(suivi){suivi.setAttribute("role","status");suivi.setAttribute("aria-live","polite");view.append(suivi)}
 const majP=()=>{if(standalone&&self.ProgParcours){ProgParcours.suivi(suivi,g.steps.map(s=>s.n));ProgParcours.points(view);ProgParcours.groupes(view.querySelector(".fo-fil"))}};
 const related=together(g);
 if(standalone)view.append(detailAutonome(g,i,related));else{
 // Les sourates du parcours, sans texte entre les cellules.
 const list=create("ol",null,"fil-steps");
 g.steps.forEach((s,j)=>{
  const e=create("li",null,"fil-step");
  if(self.celluleSourate){
   const ul=create("ul",null,"cellules");ul.innerHTML="<li>"+celluleSourate(s.n)+"</li>";
   const cell=ul.querySelector("a.s");
   if(cell){cell.href=sourateHref(s.n);cell.addEventListener("click",ev=>{
    const st=ev.target.closest("[data-fs]");if(st){ev.preventDefault();basculerFavoriSourate(st)}
   });}
   e.append(ul);
  }else{
   const title=create("h3",null,"fil-title");
   title.append(create("span",String(j+1)+" / "+g.steps.length,"mut"),create("strong",name(s.n)));
   const lire=create("a",t("Lire la sourate","قراءة السورة"),"outil");lire.href=sourateHref(s.n);
   e.append(title,lire);
  }
  const rel=related.get(s.n);
  if(rel){
   const peers=rel.refs.filter(r=>r.n!==s.n).map(r=>name(r.n)).join(" · ");
   const marker=create("p",t("À lire avec : ","تُقرأ مع: ")+peers,"fil-together-marker fo-rapprochement");
   e.append(marker);
  }
  list.append(e);
 });view.append(list);
 }

 majP();MAJ=majP;
 const suite=create("nav",null,"fil-suite");suite.setAttribute("aria-label",t("Passer d’un parcours à l’autre","التنقل بين المسارات"));
 [[i-1,"prec"],[i+1,"suiv"]].forEach(([k,cls])=>{
  const h=self.filOrGlobal[k];if(!h)return;
  const b=button(null,()=>showFamily(k),"fil-voisin "+cls);
  b.append(create("small",cls==="prec"?(ar?"› ":"‹ ")+t("Parcours précédent","المسار السابق"):t("Parcours suivant","المسار التالي")+(ar?" ‹":" ›")),create("span",t(h.fr,h.ar)));
  suite.append(b);
 });
 view.append(suite);
 if(focus){back.focus({preventScroll:true});nav.scrollIntoView({block:"start",behavior:"instant"});}
}
// V26 — Page autonome en accordéon (même logique que la page Al-Fâtiha) : un toucher sur un parcours
// l’ouvre juste en dessous, un second le referme, un autre parcours le remplace. Pas de sous-page ;
// l’adresse ?fil=N suit le parcours ouvert (replaceState). Sourates = cellules communes + fiche .fs.
const INFO='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>';
let acc=null;
function accordeon(n){
 if(!acc){
  const geste=self.gesteApercuSourate?gesteApercuSourate():{toucher:(el,d,simple)=>simple(),annuler:()=>{}};
  view.replaceChildren();document.documentElement.dataset.filVue="sommaire";
  view.append(create("p",t("Touchez un parcours pour découvrir ses sourates.","اضغط على مسار لاكتشاف سوره."),"fo-intro"));
  const list=create("div",null,"fil-global-menu fo-sommaire");const lignes=[],panneaux=[],maj=[];
  self.filOrGlobal.forEach((g,i)=>{
   const item=create("div",null,"fa-item");
   const btn=button(null,()=>basculer(i),"fil-row fo-entree");btn.id="fo-p"+(i+1);btn.setAttribute("aria-expanded","false");btn.setAttribute("aria-controls","fo-parcours-"+(i+1));
   const num=create("span",String(i+1).padStart(2,"0"),"fo-num");num.setAttribute("aria-hidden","true");
   const txt=create("span",null,"fo-txt");titres(txt,g.fr,g.ar);txt.append(create("small",t(g.desc[0],g.desc[1]),"fo-desc"));
   const m=create("span",null,"fo-compte");m.append(create("b",String(g.steps.length)),create("small",t("sourates","سورة")));
   const chev=create("span","›","fo-chev");chev.setAttribute("aria-hidden","true");
   btn.setAttribute("aria-label",(i+1)+". "+g.fr+" · "+g.ar+" · "+g.steps.length+" "+t("sourates","سورة"));
   btn.append(num,txt,m,chev);
   const p=create("section",null,"f-panel");p.id="fo-parcours-"+(i+1);p.hidden=true;p.setAttribute("role","region");p.setAttribute("aria-labelledby",btn.id);
   item.append(btn,p);list.append(item);lignes.push(btn);panneaux.push(p);
  });
  view.append(list);
  const fermerFiches=()=>view.querySelectorAll(".fa-liste .fil-step.ouv").forEach(li=>{li.classList.remove("ouv");li.querySelector(".fs").hidden=true;li.querySelector("a.s").setAttribute("aria-expanded","false")});
  const actions=a=>{const z=a.parentElement.querySelector(".fa-lecture-actions"),k=+a.dataset.n;if(z&&self.actionsLectureSourate)z.innerHTML=actionsLectureSourate(k,meta.get(k).versets,{ar})};
  const ouvrirFiche=(a,defiler)=>{const li=a.parentElement;fermerFiches();actions(a);li.querySelector(".fs").hidden=false;li.classList.add("ouv");a.setAttribute("aria-expanded","true");if(defiler)li.scrollIntoView({block:"nearest",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})};
  const cellule=(k,html)=>{const box=create("div");box.innerHTML=html;const a=box.firstElementChild;a.dataset.n=k;a.href=sourateHref(k);a.setAttribute("aria-expanded","false");a.setAttribute("aria-controls","fo-fiche-"+k);return a};
  const construire=i=>{
   const g=self.filOrGlobal[i],p=panneaux[i],related=together(g);
   const outils=create("div",null,"fa-tri-tools fa-compact-meta");outils.dir=ar?"rtl":"ltr";
   outils.append(create("small",t("Parcours "+(i+1)+" / 7","المسار "+(i+1)+" / ٧"),"fa-mode"));
   const suivi=create("div",null,"fo-suivi");suivi.setAttribute("role","status");suivi.setAttribute("aria-live","polite");outils.append(suivi);
   outils.append(create("span"));
   const info=button(null,null,"fa-tri-info");info.innerHTML=INFO;info.setAttribute("aria-expanded","false");info.setAttribute("aria-label",t("À propos du parcours","عن المسار"));outils.append(info);
   const aide=create("div",null,"fa-tri-exp");aide.hidden=true;
   const o=ORIENT[i];if(o){const po=create("p",null,"fo-orient"),f=create("span",o[0],"frx"),a=create("span",o[1],"arx");f.lang="fr";a.lang="ar";a.dir="rtl";po.append(f,a);aide.append(po)}
   info.onclick=()=>{aide.hidden=!aide.hidden;info.setAttribute("aria-expanded",String(!aide.hidden))};
   const ol=create("ol",null,"cellules fa-liste");
   g.steps.forEach(st=>{
    const rel=related.get(st.n);
    if(rel&&rel.refs[0].n===st.n){
     const h=create("li",null,"fo-groupe-tete");h.setAttribute("role","heading");h.setAttribute("aria-level","3");
     h.append(create("small",t("Lire ensemble · "+rel.refs.length+" sourates","تُقرأ معًا · "+rel.refs.length+" سور")));titres(h,rel.fr,rel.ar);
     if(rel.why)h.append(create("p",t(rel.why[0],rel.why[1]),"fo-pourquoi"));ol.append(h);
    }
    const li=create("li",null,"fil-step");li.dataset.n=st.n;
    li.append(cellule(st.n,celluleSourate(st.n)));
    const fs=create("div",null,"fs fa-apercu");fs.id="fo-fiche-"+st.n;fs.hidden=true;
    if(st.fr||st.ar){const pq=pourquoi(st.fr,st.ar,st);pq.classList.add("ouvert");pq.querySelector(".fo-pq-btn").replaceWith(pq.querySelector(".fo-pq-txt"));pq.querySelector(".fo-pq-plus").hidden=false;fs.append(pq)}
    fs.append(create("div",null,"fa-lecture-actions"));li.append(fs);ol.append(li);
   });
   p.replaceChildren(outils,aide,ol);outils.insertAdjacentHTML("afterend",self.legendeRoles?legendeRoles():"");
   maj[i]=()=>{if(self.ProgParcours)ProgParcours.suivi(suivi,g.steps.map(x=>x.n));
    ol.querySelectorAll(".fil-step>a.s").forEach(a=>{const b=cellule(+a.dataset.n,celluleSourate(+a.dataset.n));b.setAttribute("aria-expanded",a.getAttribute("aria-expanded"));a.replaceWith(b)});
    ol.querySelectorAll(".fil-step.ouv>a.s").forEach(actions)};
   maj[i]();
  };
  let ouvert=-1;
  function basculer(i,{garder=true,montrer=false}={}){
   const l=lignes[i],avant=l.getBoundingClientRect().top,ouvrir=ouvert!==i;
   geste.annuler();fermerFiches();
   if(ouvert>=0){panneaux[ouvert].hidden=true;lignes[ouvert].setAttribute("aria-expanded","false")}
   ouvert=-1;
   if(ouvrir){if(!panneaux[i].firstChild)construire(i);else maj[i]();panneaux[i].hidden=false;l.setAttribute("aria-expanded","true");ouvert=i}
   setUrl(ouvert>=0?ouvert+1:0);
   if(garder){const d=l.getBoundingClientRect().top-avant;if(Math.abs(d)>1)scrollBy({top:d,behavior:"instant"})}
   if(ouvrir&&montrer)l.scrollIntoView({block:"start",behavior:"instant"});
   else if(ouvrir){const r=l.getBoundingClientRect();if(r.top>innerHeight*.55)scrollBy({top:r.top-Math.max(8,innerHeight*.12),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}
  }
  view.addEventListener("click",e=>{
   const st=e.target.closest("[data-fs]");if(st){e.preventDefault();e.stopPropagation();basculerFavoriSourate(st);return}
   const lb=e.target.closest(".fa-lecture-actions [data-v]");if(lb){const a=lb.closest(".fil-step").querySelector("a.s");geste.annuler();lecture.ouvrir(+a.dataset.n,+lb.dataset.v,a.href);return}
   if(e.target.closest(".fo-pq-lire"))return;
   const fs=e.target.closest(".fs");if(fs&&!e.target.closest("button,a,summary,details")){geste.annuler();fermerFiches();return}
   const a=e.target.closest(".fa-liste a.s");if(!a)return;e.preventDefault();
   geste.toucher(a,e.detail,()=>{if(a.getAttribute("aria-expanded")==="true")fermerFiches();else ouvrirFiche(a,true)},()=>{geste.annuler();lecture.ouvrir(+a.dataset.n,self.versetReprise?versetReprise(+a.dataset.n):1,a.href)});
  });
  const CLE="fil-or-accordeon";
  addEventListener("pagehide",()=>{try{const a=view.querySelector(".fa-liste .fil-step.ouv a.s");sessionStorage.setItem(CLE,JSON.stringify({url:location.href,n:a?+a.dataset.n:0}))}catch{}});
  MAJ=()=>{if(ouvert>=0)maj[ouvert]()};
  acc={basculer,ouvert:()=>ouvert,fiche:()=>{let o=null;try{o=JSON.parse(sessionStorage.getItem(CLE)||"null");sessionStorage.removeItem(CLE)}catch{}
   if(o&&o.url===location.href&&o.n&&ouvert>=0){const a=panneaux[ouvert].querySelector('a.s[data-n="'+o.n+'"]');if(a)ouvrirFiche(a,false)}}};
  if(n>0){basculer(n-1,{garder:false,montrer:true});acc.fiche()}
  return;
 }
 if(n>0&&acc.ouvert()!==n-1)acc.basculer(n-1,{garder:false,montrer:true});
 else if(n===0&&acc.ouvert()>=0)acc.basculer(acc.ouvert());
}
async function show(n=0){
 active=true;const seq=++serial;scrollEcho=window.scrollY;if(!home){echoes.hidden=true;tab.setAttribute("aria-pressed","true");origin.setAttribute("aria-pressed","false");}panel.hidden=false;setUrl(n);
 if(!(standalone&&acc))view.replaceChildren(create("p",t("Chargement des parcours…","تحميل المسارات…"),"mut"));
 try{await scripts();if(!active||seq!==serial)return;if(standalone){accordeon(n);return}n>0?showFamily(n-1,false):catalog();}
 catch{if(!active||seq!==serial)return;view.replaceChildren(create("p",t("Impossible de charger les parcours.","تعذر تحميل المسارات.")),button(t("Réessayer","إعادة المحاولة"),()=>show(n)));}
}
function close(){
 active=false;++serial;panel.hidden=true;if(!home){echoes.hidden=false;origin.setAttribute("aria-pressed","true");tab.setAttribute("aria-pressed","false");}setUrl(null);if(!home)window.scrollTo(0,scrollEcho);
}
const requested=()=>{const n=Number(new URLSearchParams(location.search).get("fil"));return Number.isInteger(n)&&n>=1&&n<=7?n:0};
if(standalone){show(requested());window.addEventListener("popstate",()=>show(requested()));}
else if(home){self.FilOrGlobalUI={ouvrir:()=>{if(!active)show(requested())},fermer:()=>{if(active)close();else if(new URLSearchParams(location.search).has("fil"))setUrl(null)}};}
else{origin.onclick=()=>{if(active)close()};tab.onclick=()=>{if(!active)show(0)};if(new URLSearchParams(location.search).has("fil"))show(requested());}
})();
