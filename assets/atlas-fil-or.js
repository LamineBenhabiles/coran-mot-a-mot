/* Atlas autonome : catalogue du fil d’or, séparé des échos et du suivi de lecture. */
(()=>{
"use strict";
if(window!==top&&new URLSearchParams(location.search).get("embed")==="1")return;
const $=id=>document.getElementById(id), home=!!$("home-fil-tab"), nav=$(home?"vues":"atlas-fil-nav"), panel=$("atlas-fil"), echoes=$("atlas-echoes");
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
function catalog(){
 family=null;setUrl(0);view.replaceChildren();
 bilingual(view,"Sept parcours de compréhension, à partir des fils d’or des 114 sourates.","سبعة مسارات للفهم، انطلاقًا من الخيط الناظم لكل سورة من السور الـ114.");
 const list=create("div",null,"fil-list surface");
 self.filOrGlobal.forEach((g,i)=>{
  const btn=button(null,()=>showFamily(i),"fil-row");
  const label=create("span",null,"fil-label");
  bilingual(label,g.fr,g.ar,"strong");bilingual(label,g.desc[0],g.desc[1],"small");
  const count=create("span",g.steps.length+" "+t("sourates","سورة"),"mut");
  label.append(count);btn.append(label,create("span",ar?"‹":"›","fil-chevron"));list.append(btn);
 });view.append(list);
}
// Les lectures conjointes sont des sélections éditoriales, pas des prescriptions.
function together(g){
 const groups=g.together||[], targets=new Map();
 if(!groups.length)return targets;
 const details=create("details",null,"fil-together surface");
 const summary=create("summary",null,"fil-together-summary");
 const heading=create("span");
 bilingual(heading,"À lire ensemble","قراءات مقترحة معًا","strong");
 summary.append(heading,create("span",String(groups.length),"mut"));
 details.append(summary);
 bilingual(details,"Lectures recommandées pour éclairer ces sourates l’une par l’autre, sans obligation ni ordre canonique.","قراءات مقترحة لفهم السور في ضوء بعضها، دون إلزام أو ترتيب توقيفي.","p","mut");
 groups.forEach(group=>{
  const article=create("div",null,"fil-together-group");
  bilingual(article,group.fr,group.ar,"h3");
  bilingual(article,group.refs.map(r=>meta.get(r.n).fr).join(" · "),group.refs.map(r=>meta.get(r.n).ar).join(" · "),"p","fil-together-names");
  bilingual(article,group.why[0],group.why[1]);
  const label=t(group.fr,group.ar);
  const excerpts=button(t("Comparer les passages : ","مقارنة المقاطع: ")+group.refs.map(ref).join(" · "),()=>read(group.refs.flatMap(items),label,excerpts),"fil-ref fil-together-ref");
  const full=button(t("Lire les sourates ensemble","قراءة السور معًا"),()=>read(group.refs.flatMap(all),label,full),"outil fil-together-read");
  article.append(excerpts,full);details.append(article);
  for(const r of group.refs)targets.set(r.n,{group,open:()=>{details.open=true;full.focus({preventScroll:true});article.scrollIntoView({block:"start",behavior:"instant"});}});
 });
 view.append(details);
 return targets;
}
function showFamily(i,focus=true){
 const g=self.filOrGlobal[i];if(!g)return catalog();
 family=i;setUrl(i+1);view.replaceChildren();
 const back=button(t("‹ Tous les parcours","‹ جميع المسارات"),()=>{catalog();view.querySelectorAll(".fil-row")[i]?.focus()},"fil-back");
 view.append(back);
 bilingual(view,g.fr,g.ar,"h2");bilingual(view,g.desc[0],g.desc[1]);
 const start=button(t("Lire le parcours intégral","قراءة المسار كاملًا"),()=>read(g.steps.flatMap(all),t(g.fr,g.ar),start),"outil fil-start");
 view.append(start);
 const related=together(g);
 const list=create("ol",null,"fil-steps");
 g.steps.forEach((s,j)=>{
  const prev=g.steps[j-1], e=create("li",null,"fil-step");
  const transition=create("div",null,"fil-transition");
  bilingual(transition,s.fr,s.ar);
  const refs=prev?[prev,s]:[s];
  const reference=button(t("Lire le passage : ","قراءة المقطع: ")+refs.map(ref).join(" · "),()=>read(refs.flatMap(items),refs.map(ref).join(" · "),reference),"fil-ref");
  reference.dir=ar?"rtl":"ltr";transition.append(reference);e.append(transition);
  const card=create("div",null,"surface fil-sourate");
  const title=create("h3",null,"fil-title");
  title.append(create("span",String(j+1)+" / "+g.steps.length,"mut"),create("strong",name(s.n)));
  if(both){const a=create("span",meta.get(s.n).ar,"fil-ar");a.lang="ar";a.dir="rtl";title.append(a);}
  card.append(title);
  const axis=self.axeTransitions[s.n];bilingual(card,axis[0],axis[1]);
  const rel=related.get(s.n);
  if(rel){
   const peers=rel.group.refs.filter(r=>r.n!==s.n).map(r=>name(r.n)).join(" · ");
   const marker=button(t("À lire avec : ","تُقرأ مع: ")+peers,rel.open,"fil-together-marker");
   card.append(marker);
  }
  const lire=button(t("Lire la sourate","قراءة السورة"),()=>read(all(s),name(s.n),lire),"outil");
  card.append(lire);e.append(card);list.append(e);
 });view.append(list);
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
if(home){self.FilOrGlobalUI={ouvrir:()=>{if(!active)show(requested())},fermer:()=>{if(active)close();else if(new URLSearchParams(location.search).has("fil"))setUrl(null)}};}
else{origin.onclick=()=>{if(active)close()};tab.onclick=()=>{if(!active)show(0)};if(new URLSearchParams(location.search).has("fil"))show(requested());}
})();
