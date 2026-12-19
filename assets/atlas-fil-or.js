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
const items=s=>Array.from({length:s.b-s.a+1},(_,i)=>({s:s.n,v:s.a+i}));
const all=s=>Array.from({length:meta.get(s.n).versets},(_,i)=>({s:s.n,v:i+1}));
const name=n=>t(meta.get(n).fr,meta.get(n).ar);
function bilingual(parent,fr,aa,tag="p",cls=""){
 const p=create(tag,t(fr,aa),cls);p.lang=t("fr","ar");p.dir=t("ltr","rtl");parent.append(p);
 if(both){const a=create(tag,aa,cls+" fil-ar");a.lang="ar";a.dir="rtl";parent.append(a);}
}
let loaded=null, active=false, family=null, serial=0, scrollEcho=0;
const view=$("atlas-fil-view"), tab=$("atlas-fil-tab"), origin=$("atlas-echo-tab");
if(!home){origin.textContent=t("Versets liés","الآيات المترابطة");tab.textContent=t("Fil d’or global","الخيط الناظم للقرآن");
nav.setAttribute("aria-label",t("Explorer l’Atlas","استكشاف الأطلس"));nav.hidden=false;}
function scripts(){
 if(loaded)return loaded;
 loaded=Promise.all([...(!self.axeTransitions?["assets/transitions.js"]:[]),...(!self.filOrGlobal?["assets/fil-or-global.js"]:[])].map(src=>new Promise((resolve,reject)=>{
  const script=document.createElement("script");script.src=src;script.onload=resolve;script.onerror=()=>{script.remove();reject(Error(src))};document.head.append(script);
 }))).catch(e=>{loaded=null;throw e});
 return loaded;
}
function setUrl(n){
 const u=new URL(location.href);if(n===null)u.searchParams.delete("fil");else u.searchParams.set("fil",String(n));
 history.replaceState(history.state,"",u);
}
function read(list,label,b){
 if(!list.length)return;
 CarteCadre.plein({items:list,query:home?"&atlas=1&fil-accueil=1":"&atlas=1",libelle:label,apres:()=>b.focus({preventScroll:true})});
}
const style=create("style");style.textContent="#atlas-fil .fil-global-menu{display:grid;gap:2px;max-width:640px;margin:auto}#atlas-fil .fil-global-menu .fil-row{display:grid;grid-template-columns:34px minmax(0,1fr);direction:ltr;align-items:center;gap:8px;width:100%;min-height:44px;padding:10px 4px;border:0;border-radius:12px;background:none;box-shadow:none;color:var(--ink);text-align:center}#atlas-fil .fil-global-menu .fil-row:hover,#atlas-fil .fil-global-menu .fil-row:active{background:var(--card)}#atlas-fil .fil-global-menu .fil-label{display:grid;gap:3px;text-align:center;min-width:0}#atlas-fil .fil-global-menu .fil-label strong{font-size:18px;font-weight:500;text-align:center}#atlas-fil .fil-global-menu .fil-label strong.fil-ar{font:clamp(23px,5.6vw,32px)/1.5 Amiri,serif}#atlas-fil .fil-global-menu .fil-label small{font-size:12px;color:var(--mut);text-align:center}#atlas-fil .fil-global-count{display:flex;flex-direction:column;align-items:center;gap:3px;color:var(--red);font-size:12px;font-variant-numeric:tabular-nums}";document.head.append(style);
function catalog(){
 family=null;setUrl(0);view.replaceChildren();
 bilingual(view,"Sept parcours de compréhension, à partir des fils d’or des 114 sourates.","سبعة مسارات للفهم، انطلاقًا من الخيط الناظم لكل سورة من السور الـ114.");
 const list=create("div",null,"fil-global-menu");
 self.filOrGlobal.forEach((g,i)=>{
  const btn=button(null,()=>showFamily(i),"fil-row");
  const label=create("span",null,"fil-label");
  bilingual(label,g.fr,g.ar,"strong");bilingual(label,g.desc[0],g.desc[1],"small");
  const count=create("span",null,"fil-global-count");
  count.innerHTML='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6C9 3 5 3 2 5v15c3-2 7-2 10 0 3-2 7-2 10 0V5c-3-2-7-2-10 1zm0 0v14"/></svg>';
  count.append(create("span",String(g.steps.length)));count.setAttribute("aria-label",g.steps.length+" "+t("sourates","سورة"));
  btn.append(count,label);list.append(btn);
 });view.append(list);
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
 const back=button(t("‹ Tous les parcours","‹ جميع المسارات"),()=>{catalog();view.querySelectorAll(".fil-row")[i]?.focus()},"fil-back");
 view.append(back);
 const entete=create("div",null,"fil-entete");bilingual(entete,g.fr,g.ar,"h2");if(!standalone)bilingual(entete,g.desc[0],g.desc[1]);view.append(entete);
 const start=button(t("Lire le parcours intégral","قراءة المسار كاملًا"),()=>read(g.steps.flatMap(all),t(g.fr,g.ar),start),"outil fil-start");
 if(!standalone)view.append(start);
 const related=together(g);
 // « Ce que disent les versets » : les phrases du parcours en points, avec leurs références (même cellule que l’onglet Thèmes).
 const resume=create("details",null,"fil-resume");resume.open=!standalone;
 const sum=create("summary");const rt=create("span",null,"rt");
 rt.append(create("span",t("📖 Ce que disent les versets","📖 ما تقوله الآيات"),ar?"":"frx"));
 if(both){const a=create("span","ما تقوله الآيات","arx");a.lang="ar";a.dir="rtl";rt.append(a);}
 sum.append(rt,create("small",g.steps.length+t(" points"," نقطة")));resume.append(sum);
 const points=create("ol",null,"fil-points");
 g.steps.forEach((s,j)=>{
  const li=create("li",null,"fil-point");
  const txt=create("span",t(s.fr,s.ar));txt.lang=t("fr","ar");li.append(txt);
  const pills=create("span",null,"refs");
  (j?[g.steps[j-1],s]:[s]).forEach(r=>{
   const b=button(ref(r),()=>read(items(r),ref(r),b),"fil-ref");b.dir="ltr";
   b.setAttribute("aria-label",t("Lire ","قراءة ")+ref(r));pills.append(b);
  });
  li.append(pills);points.append(li);
 });
 resume.append(points);if(!standalone)view.append(resume);
 // Les sourates du parcours, sans texte entre les cellules.
 const list=create("ol",null,"fil-steps");
 g.steps.forEach((s,j)=>{
  const e=create("li",null,"fil-step");
  if(standalone){
   const m=meta.get(s.n),a=create("a",null,"fil-row fil-simple");a.href=m.page;a.addEventListener("click",ev=>{ev.preventDefault();read(all(s),name(s.n),a)});
   a.append(create("small",String(s.n),"mut"));const label=create("span",null,"fil-simple-label");bilingual(label,m.fr,m.ar,"span");a.append(label);e.append(a);
  }else if(self.celluleSourate){
   const ul=create("ul",null,"cellules");ul.innerHTML="<li>"+celluleSourate(s.n)+"</li>";
   const cell=ul.querySelector("a.s");
   if(cell)cell.addEventListener("click",ev=>{
    const st=ev.target.closest("[data-fs]");
    ev.preventDefault();
    if(st){basculerFavoriSourate(st);return}
    read(all(s),name(s.n),cell);
   });
   e.append(ul);
  }else{
   const title=create("h3",null,"fil-title");
   title.append(create("span",String(j+1)+" / "+g.steps.length,"mut"),create("strong",name(s.n)));
   const lire=button(t("Lire la sourate","قراءة السورة"),()=>read(all(s),name(s.n),lire),"outil");
   e.append(title,lire);
  }
  const rel=related.get(s.n);
  if(standalone&&rel&&rel.refs[0].n===s.n){
   const heading=button(null,()=>read(rel.refs.flatMap(all),t(rel.fr,rel.ar),heading),"fil-group-heading");
   bilingual(heading,rel.fr,rel.ar,"span");heading.setAttribute("aria-label",t("Lire ensemble : ","قراءة المجموعة: ")+t(rel.fr,rel.ar));e.prepend(heading);
  }
  if(rel&&!standalone){
   const peers=rel.refs.filter(r=>r.n!==s.n).map(r=>name(r.n)).join(" · ");
   const marker=button(t("À lire avec : ","تُقرأ مع: ")+peers,()=>read(rel.refs.flatMap(all),t(rel.fr,rel.ar),marker),"fil-together-marker");
   marker.setAttribute("aria-label",marker.textContent+t(" — lire le groupe"," — قراءة المجموعة"));
   e.append(marker);
  }
  list.append(e);
 });view.append(list);
 if(standalone){view.append(resume,start);}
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
async function show(n=0){
 active=true;const seq=++serial;scrollEcho=window.scrollY;if(!home){echoes.hidden=true;tab.setAttribute("aria-pressed","true");origin.setAttribute("aria-pressed","false");}panel.hidden=false;setUrl(n);
 view.replaceChildren(create("p",t("Chargement des parcours…","تحميل المسارات…"),"mut"));
 try{await scripts();if(!active||seq!==serial)return;n>0?showFamily(n-1,false):catalog();}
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
