/* Atlas : graphe éditorial, données de référence communes avec le lecteur. */
(()=>{
"use strict";
const $=id=>document.getElementById(id), ar=document.documentElement.dataset.langue==="ar", frOnly=document.documentElement.dataset.langue==="fr", t=(fr,aa)=>ar?aa:fr;
const typeLabels={expression:["Expression","تعبير"],rectification:["Rectification","تصحيح"],consolation:["Consolation","تسلية"],lexical:["Lexical","لفظي"],structure:["Structurel","بنيوي"],theme:["Thématique","موضوعي"]}, priority={expression:0,rectification:1,consolation:2,lexical:3,structure:4,theme:5};
const status=$("atlas-status"), work=$("atlas-work"), search=$("atlas-search"), results=$("atlas-results"), graph=$("atlas-graph"), list=$("atlas-items"), detail=$("atlas-detail");
const meta=new Map(SOURATES.map(s=>[s.n,s])), valid=(s,v)=>Number.isInteger(s)&&Number.isInteger(v)&&v>=1&&v<=(meta.get(s)?.versets||0);
const key=(s,v)=>s+":"+v, ref=(s,a,b=a)=>key(s,a)+(b>a?"–"+b:""), title=s=>t(meta.get(s)?.fr||String(s),meta.get(s)?.ar||String(s));
const normalize=x=>String(x||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f\u064b-\u065f\u0670\u06d6-\u06edـ]/g,"").replace(/ٱ/g,"ا");
const el=(tag,txt,cls)=>{const n=document.createElement(tag);if(txt!=null)n.textContent=txt;if(cls)n.className=cls;return n};
const btn=(txt,action,cls)=>{const n=el("button",txt,cls);n.type="button";n.addEventListener("click",action);return n};
const addr=(r)=>({s:r[0],v:r[1],end:r[2]});
const parseRef=q=>{const m=String(q||"").trim().match(/^(\d{1,3})\s*[:.\-]\s*(\d{1,3})$/);return m&&valid(+m[1],+m[2])?{s:+m[1],v:+m[2],end:+m[2]}:null};
const digits=x=>String(x).replace(/[٠-٩]/g,c=>"٠١٢٣٤٥٦٧٨٩".indexOf(c)).replace(/[۰-۹]/g,c=>"۰۱۲۳۴۵۶۷۸۹".indexOf(c));
const params=new URLSearchParams(location.search), embedded=window!==top&&params.get("embed")==="1";
const requested=parseRef(digits(params.get("ref")));
let groups=[],byVerse=new Map(),center=requested||{s:3,v:113,end:113},trail=[],selected=null,page=0,mode="list",epoch=0,connections=[],expressionId=requested?(params.get("family")||params.get("expression")):null,catalog=false;
const saved=embedded?null:lecture.reprisePage?.atlas;
if(!requested&&saved&&valid(saved.center?.s,saved.center?.v)){center={s:saved.center.s,v:saved.center.v,end:valid(saved.center.s,saved.center.end)&&saved.center.end>=saved.center.v?saved.center.end:saved.center.v};trail=Array.isArray(saved.trail)?saved.trail.filter(x=>valid(x.s,x.v)&&valid(x.s,x.end)&&x.end>=x.v).slice(-40):[];mode=saved.mode==="list"?"list":"network";page=Math.max(0,Number(saved.page)||0);selected=saved.selected||null;expressionId=typeof saved.expressionId==="string"?saved.expressionId:null}
if(!embedded)lecture.memoriserPage?.(()=>({atlas:{center,trail,mode,page,selected,expressionId}}));
function loadGroups(){
 return fetch("assets/extras.js").then(r=>{if(!r.ok)throw Error("Données");return r.text()}).then(s=>{
  const marker="const echosCoraniques=",start=s.indexOf(marker);
  if(start<0)throw Error("Échos absents");
  const line=s.slice(start+marker.length).split("\n",1)[0].trim().replace(/;$/,"");
  const g=JSON.parse(line);
  if(!Array.isArray(g))throw Error("Échos invalides");
  return g.filter(x=>Array.isArray(x)&&x.length>=5&&Array.isArray(x[4])&&x[4].length>=2&&x[4].every(r=>r.length>=5&&valid(r[0],r[1])&&valid(r[0],r[2])&&r[2]>=r[1]));
 });
}
function indexer(){
 groups.forEach((g,i)=>g[4].forEach(r=>{for(let v=r[1];v<=r[2];v++){const k=key(r[0],v);if(!byVerse.has(k))byVerse.set(k,new Set());byVerse.get(k).add(i)}}));
}
const type=g=>Object.hasOwn(typeLabels,g[5])?g[5]:"theme";
const isExpression=g=>type(g)==="expression"&&typeof g[7]?.id==="string"&&g[4].every(r=>typeof r[5]==="string");
const isRectification=g=>type(g)==="rectification"&&g[7]?.kind==="rectification"&&g[4].every(r=>r[6]?.titre&&r[6]?.erreur&&r[6]?.attitude);
const isConsolation=g=>type(g)==="consolation"&&g[7]?.kind==="consolation"&&g[4].every(r=>r[6]?.titre&&r[6]?.epreuve&&r[6]?.reconfort);
const isFiltrable=g=>isExpression(g)||isRectification(g)||isConsolation(g);
const expr=g=>g[7], exprLabel=g=>expr(g).kind==="same"?t("Mêmes mots","الألفاظ نفسها"):t("Variantes proches","صيغ متقاربة");
const occurrence=(g,c)=>g[4].find(r=>r[0]===c.s&&r[1]<=c.v&&r[2]>=c.v);
const activeExpression=()=>groups.find(g=>isFiltrable(g)&&expr(g).id===expressionId);
const currentExpressions=()=>Array.from(byVerse.get(key(center.s,center.v))||[]).map(i=>groups[i]).filter(isExpression);
const currentRectifications=()=>Array.from(byVerse.get(key(center.s,center.v))||[]).map(i=>groups[i]).filter(isRectification);
const currentConsolations=()=>Array.from(byVerse.get(key(center.s,center.v))||[]).map(i=>groups[i]).filter(isConsolation);
function focusExpression(g){move(occurrence(g,center)?center:addr(g[4][0]),true,expr(g).id)}
function closeCatalog(){catalog=false;results.hidden=true;$("atlas-expressions").setAttribute("aria-expanded","false");search.placeholder=t("Verset, thème ou expression","آية أو موضوع أو تعبير")}
function renderExpressionFilter(){
 const box=$("atlas-active-expression"),g=activeExpression();box.replaceChildren();box.hidden=!g;box.classList.toggle("filtre-rectification",!!g&&isRectification(g));box.classList.toggle("filtre-consolation",!!g&&isConsolation(g));
 if(!g)return;
 const lab=el("div",null,"expr-active-label");
 lab.append(el("strong",t(g[0],g[1])),el("small",(isRectification(g)||isConsolation(g))?t(...typeLabels[type(g)])+" · "+g[4].length+" "+t("passages","مقاطع"):exprLabel(g)+" · "+g[4].length+" "+t("occurrences","مواضع")));
 box.append(lab,btn(t("Toutes les connexions","كل الروابط"),()=>move(center,true,null),"outil"));
}
function neighbors(c){
 const m=new Map(),indices=Array.from(byVerse.get(key(c.s,c.v))||[]).sort((a,b)=>priority[type(groups[a])]-priority[type(groups[b])]||a-b);
 for(const i of indices){
  const g=groups[i];if(expressionId&&(!isFiltrable(g)||expr(g).id!==expressionId))continue;
  const src=g[4].filter(r=>r[0]===c.s&&r[1]<=c.v&&r[2]>=c.v);
  for(const r of g[4]){
   if(src.includes(r))continue;
   const k=embedded?ref(r[0],r[1],r[2]):key(r[0],r[1]),rel={i,g,r,src,type:type(g)};
   if(!m.has(k))m.set(k,{...addr(r),key:k,kind:rel.type,relations:[]});
   const n=m.get(k);if(!n.relations.some(x=>x.i===i))n.relations.push(rel);
  }
 }
 return [...m.values()];
}
function move(n,remember=true,nextExpression=expressionId){
 if(!valid(n.s,n.v))return;
 if(nextExpression&&!groups.some(g=>isFiltrable(g)&&expr(g).id===nextExpression&&occurrence(g,n)))nextExpression=null;
 if(remember&&(key(center.s,center.v)!==key(n.s,n.v)||expressionId!==nextExpression)){trail.push({...center,expressionId});if(trail.length>40)trail.shift()}
 expressionId=nextExpression;
 center={s:n.s,v:n.v,end:valid(n.s,n.end)&&n.end>=n.v?n.end:n.v};selected=null;page=0;closeCatalog();search.value="";render();if(embedded)window.scrollTo(0,0);
}
function goTrail(i){const n=trail[i];if(!n)return;trail=trail.slice(0,i);move(n,false,n.expressionId||null)}
function renderTrail(){
 const box=$("atlas-trail");box.replaceChildren();
 if(!trail.length)return;
 box.append(btn(t("‹ Recentrage précédent","‹ المركز السابق"),()=>goTrail(trail.length-1)));
 if(trail.length>1){const start=Math.max(0,trail.length-4);if(start)box.append(el("span","…"));trail.slice(start,-1).forEach((n,k)=>box.append(btn(ref(n.s,n.v),()=>goTrail(start+k))))}
}
const coord=n=>{
 if(n===1)return [[50,14]];
 if(n===2)return [[18,49],[82,49]];
 if(n===3)return [[50,14],[79,77],[21,77]];
 if(n===4)return [[25,20],[75,20],[75,79],[25,79]];
 return [[50,14],[84,40],[72,83],[28,83],[16,40]];
};
function selectNode(n){selected=n?.key||null;paint();showDetail();const active=mode==="network"?graph:list;active.querySelector("[aria-pressed=true]")?.focus({preventScroll:true})}
function paint(){
 const pages=Math.max(1,Math.ceil(connections.length/5));page=Math.max(0,Math.min(page,pages-1));
 if(selected&&!connections.slice(page*5,page*5+5).some(n=>n.key===selected)){const target=connections.findIndex(n=>n.key===selected);if(target>=0)page=Math.floor(target/5)}
 const shown=connections.slice(page*5,page*5+5);
 graph.replaceChildren();list.replaceChildren();graph.hidden=mode!=="network";list.hidden=mode!=="list";
 $("atlas-network").setAttribute("aria-pressed",String(mode==="network"));$("atlas-list").setAttribute("aria-pressed",String(mode==="list"));
 $("atlas-count").textContent=t(connections.length+" connexion(s) · 5 maximum par vue",connections.length+" روابط · خمس روابط لكل عرض");
 $("atlas-empty").hidden=connections.length>0;$("atlas-empty").textContent=t("Aucun écho documenté pour ce verset pour le moment.","لا توجد روابط موثقة لهذا المقطع حاليًا.");
 $("atlas-pagination").hidden=pages<=1;$("atlas-page").textContent=(page+1)+" / "+pages;$("atlas-prev").disabled=page===0;$("atlas-next").disabled=page+1>=pages;
 const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");svg.setAttribute("viewBox","0 0 100 100");svg.setAttribute("preserveAspectRatio","none");svg.setAttribute("aria-hidden","true");graph.append(svg);
 const positions=coord(shown.length);
 function node(n,x,y,isCenter=false){
  const c=btn(null,()=>selectNode(isCenter?null:n),"node "+(isCenter?"center":"type-"+n.kind));c.style.setProperty("--x",x+"%");c.style.setProperty("--y",y+"%");
  c.setAttribute("aria-label",(isCenter?t("Verset central ","الآية المركزية "):t("Connexion ","صلة "))+title(n.s)+" "+ref(n.s,n.v,n.end));c.setAttribute("aria-pressed",String(isCenter?!selected:selected===n.key));
  c.append(el("strong",ref(n.s,n.v)),el("small",title(n.s)));graph.append(c);
 }
 shown.forEach((n,i)=>{const [x,y]=positions[i];const line=document.createElementNS("http://www.w3.org/2000/svg","line");line.setAttribute("x1","50");line.setAttribute("y1","49");line.setAttribute("x2",x);line.setAttribute("y2",y);line.setAttribute("stroke","var(--atlas-"+(n.kind==="lexical"?"lex":n.kind)+")");line.setAttribute("stroke-width",selected===n.key?"0.8":"0.4");line.setAttribute("opacity",selected===n.key?"0.95":"0.55");svg.append(line);node(n,x,y)});
 node(center,50,49,true);
 for(const n of [{...center,key:null,kind:"center"},...shown]){
  const b=btn(null,()=>selectNode(n.key?n:null),"type-"+n.kind);b.setAttribute("aria-pressed",String(selected===n.key));
  const d=el("span",null,"desc");d.append(el("strong",title(n.s)),el("small",n.key?t(...typeLabels[n.kind]):t("Verset central","الآية المركزية")));
  b.append(d,el("b",ref(n.s,n.v,n.end),"ref"),el("span",ar?"‹":"›"));list.append(b)
 }
 const lg=$("atlas-legend");lg.replaceChildren();for(const k of [...new Set(shown.map(n=>n.kind))]){const s=el("span",null,"type-"+k);s.append(el("i"),el("span",t(...typeLabels[k])));lg.append(s)}
}
const cache=new Map();
async function verse(s,v){
 if(!cache.has(s)){const p=fetch(meta.get(s).page).then(r=>{if(!r.ok)throw Error("Verset");return r.text()}).then(async h=>{const external=h.match(/<script src="\.\.\/(donnees\/\d{3}-[a-z0-9-]+\.js)"><\/script>/);if(external){const r=await fetch(external[1]);if(!r.ok)throw Error("Corpus");h=await r.text()}const start=h.indexOf("const D=");if(start<0)throw Error("Corpus");const raw=h.slice(start+8).split("\n",1)[0].trim().replace(/;$/,"");const rows=JSON.parse(raw);if(!Array.isArray(rows)||rows.length!==meta.get(s).versets)throw Error("Corpus");return rows});cache.set(s,p);p.catch(()=>cache.delete(s))}
 const d=(await cache.get(s))[v-1];if(d?.n!==v||!Array.isArray(d.w))throw Error("Référence");return d;
}
// Comparaison lexicale : les extraits affichés gardent exactement leur graphie et leurs espaces.
function expressionTokens(quote){
 return (quote.match(/\s+|\S+/gu)||[]).map(raw=>({raw,norm:raw.normalize("NFC").replace(/[\p{M}\u06d6-\u06edـ\s]/gu,"").replace(/ٱ/g,"ا")}));
}
function expressionDiff(a,b){
 const A=expressionTokens(a).map((x,i)=>({...x,i})).filter(x=>x.norm),B=expressionTokens(b).map((x,i)=>({...x,i})).filter(x=>x.norm);
 const dp=Array.from({length:A.length+1},()=>Array(B.length+1).fill(0));
 for(let i=A.length-1;i>=0;i--)for(let j=B.length-1;j>=0;j--)dp[i][j]=A[i].norm===B[j].norm?1+dp[i+1][j+1]:Math.max(dp[i+1][j],dp[i][j+1]);
 const da=new Set(A.map(x=>x.i)),db=new Set(B.map(x=>x.i));let i=0,j=0;
 while(i<A.length&&j<B.length){
  if(A[i].norm===B[j].norm){da.delete(A[i++].i);db.delete(B[j++].i)}
  else if(dp[i+1][j]>=dp[i][j+1])i++;else j++;
 }
 return [da,db];
}
function expressionExcerpt(r,label,diff=null){
 const b=el("div",null,"expression-extrait");
 const a=el("p",null,"expression-ar");a.lang="ar";a.dir="rtl";
 if(diff)expressionTokens(r[5]).forEach((x,i)=>a.append(diff.has(i)?el("span",x.raw,"expression-difference"):document.createTextNode(x.raw)));
 else a.textContent=r[5];
 b.append(el("small",label+" · "+ref(r[0],r[1],r[2])),a,el("p",t(r[3],r[4]),"expression-angle"));return b;
}
function expressionRelation(g,source,destination){
 const sec=el("section",null,"relation type-expression");
 sec.append(el("h3",t(g[0],g[1])),el("span",exprLabel(g),"expr-kind"),el("p",t(g[2],g[3])));
 const [da,db]=source&&destination?expressionDiff(source[5],destination[5]):[null,null];
 if(da?.size||db?.size)sec.append(el("small",t("Mots qui varient","الألفاظ المختلفة"),"expression-diff-note"));
 if(source)sec.append(expressionExcerpt(source,t("Au centre","في المركز"),da));
 if(destination)sec.append(expressionExcerpt(destination,t("Expression liée","التعبير المرتبط"),db));
 if(expressionId!==expr(g).id)sec.append(btn(t("Voir les "+g[4].length+" occurrences","عرض المواضع "+g[4].length),()=>focusExpression(g),"outil expression-more"));
 return sec;
}
function ficheRectification(r,label){
 const m=r[6],box=el("div",null,"rectification-fiche");
 box.append(el("small",label+" · "+ref(r[0],r[1],r[2])),el("strong",t(...m.titre)),el("small",m.mode==="correction"?t("Manquement ou reproche explicite","عتاب أو تقصير صريح"):t("Prévention ou mise au point","تحذير أو تصحيح مفهوم")));
 const erreur=el("p");erreur.append(el("b",t("Ce qui est corrigé : ","ما يُصحَّح: ")),document.createTextNode(t(...m.erreur)));
 const attitude=el("p");attitude.append(el("b",t("L’attitude enseignée : ","السلوك الذي ترشد إليه الآية: ")),document.createTextNode(t(...m.attitude)));
 box.append(erreur,attitude);return box;
}
function rectificationRelation(g,source,destination){
 const sec=el("section",null,"relation type-rectification");
 sec.append(el("h3",t(g[0],g[1])),el("p",t(g[2],g[3])));
 if(source)sec.append(ficheRectification(source,t("Au centre","في المركز")));
 if(destination)sec.append(ficheRectification(destination,t("Passage lié","المقطع المرتبط")));
 if(expressionId!==expr(g).id)sec.append(btn(t("Voir les "+g[4].length+" passages","عرض المقاطع "+g[4].length),()=>focusExpression(g),"outil rectification-more"));
 return sec;
}
const consolationModes={
 adresse:["Adresse rassurante","خطاب للتطمين"],
 soutien:["Soutien dans l’épreuve","عون عند الابتلاء"],
 recit:["Réconfort dans un récit","تطمين في القصة"],
 promesse:["Promesse de sécurité · selon le contexte","بشارة بالأمن وفق سياقها"]
};
function ficheConsolation(r,label){
 const m=r[6],box=el("div",null,"consolation-fiche");
 box.append(el("small",label+" · "+ref(r[0],r[1],r[2])),el("strong",t(...m.titre)),el("small",t(...consolationModes[m.mode])));
 const epreuve=el("p");epreuve.append(el("b",t("L’épreuve ou le contexte : ","الابتلاء أو السياق: ")),document.createTextNode(t(...m.epreuve)));
 const reconfort=el("p");reconfort.append(el("b",t("Le réconfort apporté : ","وجه التطمين: ")),document.createTextNode(t(...m.reconfort)));
 box.append(epreuve,reconfort);return box;
}
function consolationRelation(g,source,destination){
 const sec=el("section",null,"relation type-consolation");
 sec.append(el("h3",t(g[0],g[1])),el("p",t(g[2],g[3])));
 if(source)sec.append(ficheConsolation(source,t("Au centre","في المركز")));
 if(destination)sec.append(ficheConsolation(destination,t("Passage lié","المقطع المرتبط")));
 if(expressionId!==expr(g).id)sec.append(btn(t("Voir les "+g[4].length+" passages","عرض المقاطع "+g[4].length),()=>focusExpression(g),"outil consolation-more"));
 return sec;
}
async function showDetail(){
 const it=connections.find(n=>n.key===selected),n=it||center,seq=++epoch;detail.replaceChildren();
 const header=el("div",null,"meta");header.append(el("span",it?t("Connexion sélectionnée","الرابط المحدد"):t("Verset central","الآية المركزية")),el("b",ref(n.s,n.v,n.end),"ref"));detail.append(header,el("h2",title(n.s)));
 const preview=el("div");const loading=el("p",t("Chargement du verset…","جاري تحميل الآية…"),"mut");preview.append(loading);detail.append(preview);
 if(!it)for(const g of currentExpressions().filter(g=>!expressionId||expr(g).id===expressionId))detail.append(expressionRelation(g,occurrence(g,center),null));
 if(!it)for(const g of currentRectifications().filter(g=>!expressionId||expr(g).id===expressionId))detail.append(rectificationRelation(g,occurrence(g,center),null));
 if(!it)for(const g of currentConsolations().filter(g=>!expressionId||expr(g).id===expressionId))detail.append(consolationRelation(g,occurrence(g,center),null));
 if(it)for(const rel of it.relations){
  if(isExpression(rel.g)){detail.append(expressionRelation(rel.g,rel.src[0],rel.r));continue}
  if(isRectification(rel.g)){detail.append(rectificationRelation(rel.g,rel.src[0],rel.r));continue}
  if(isConsolation(rel.g)){detail.append(consolationRelation(rel.g,rel.src[0],rel.r));continue}
  const r=el("section",null,"relation type-"+rel.type);r.append(el("h3",t(...typeLabels[rel.type])+" · "+t(rel.g[0],rel.g[1])),el("p",t(rel.g[2],rel.g[3])),el("p",t(rel.r[3],rel.r[4])));
  if(typeof rel.g[6]==="string"&&rel.g[6].startsWith("https://")){const a=el("a",t("Source · Tafsir Ibn Kathir","المصدر · تفسير ابن كثير"));a.href=rel.g[6];a.target="_blank";a.rel="noopener noreferrer";r.append(a)}
  detail.append(r)
 }
 const actions=el("div",null,"actions");if(it)actions.append(btn(t("Placer au centre","اجعلها في المركز"),()=>move(it),"outil prime"));
 const read=btn(n.v===n.end?t("Lire le verset","اقرأ الآية"):t("Lire le passage","اقرأ المقطع"),async()=>{read.disabled=true;try{const apres=()=>read.focus({preventScroll:true});if(embedded){await parent.atlasLireDepuisTiroir(window,n,apres)}else{CarteCadre.plein({items:Array.from({length:n.end-n.v+1},(_,i)=>({s:n.s,v:n.v+i})),query:"&atlas=1",libelle:t("Atlas · ","الأطلس · ")+ref(n.s,n.v,n.end),apres})}}catch{status.hidden=false;status.textContent=t("Impossible d’ouvrir le lecteur.","تعذر فتح القارئ.")}finally{read.disabled=false}},"outil"+(it?"":" prime"));actions.append(read);detail.append(actions);
 try{const d=await verse(n.s,n.v);if(seq!==epoch)return;preview.replaceChildren();if(n.end>n.v)preview.append(el("p",t("Aperçu · premier verset du passage","معاينة · أول آية في المقطع"),"mut"));const a=el("p",d.w.map(w=>w.a).join(" "),"arabic");a.lang="ar";a.dir="rtl";preview.append(a);if(!ar&&d.fr)preview.append(el("p",d.fr,"trad"))}
 catch{if(seq===epoch)loading.textContent=t("Aperçu indisponible. Le lecteur reste accessible.","المعاينة غير متاحة. يمكنك فتح القارئ.")}
}
function renderLinkedList(){
 graph.hidden=true;list.hidden=false;detail.hidden=true;
 list.replaceChildren();$("atlas-count").textContent=ref(center.s,center.v)+" · "+connections.length+" "+t(connections.length===1?"passage lié":"passages liés",connections.length===1?"مقطع مرتبط":"مقاطع مرتبطة");
 $("atlas-pagination").hidden=true;$("atlas-empty").hidden=connections.length>0;
 $("atlas-empty").textContent=t("Aucun lien documenté pour ce verset.","لا توجد روابط موثقة لهذه الآية.");
 for(const n of connections){
  const b=btn(null,async()=>{
   b.disabled=true;
   try{await parent.atlasLireDepuisTiroir(window,n,()=>b.focus({preventScroll:true}))}
   catch{status.hidden=false;status.textContent=t("Impossible d’ouvrir le lecteur.","تعذر فتح القارئ.")}
   finally{b.disabled=false}
  },"linked-passage type-"+n.kind);
  const content=el("span",null,"desc"),head=el("span",null,"linked-heading");
  head.append(el("strong",title(n.s)),el("b",ref(n.s,n.v,n.end),"ref"));content.append(head);
  for(const rel of n.relations){
   const line=el("span",null,"linked-relation type-"+rel.type);
   line.append(el("span",t(rel.g[0],rel.g[1]),"linked-topic"),el("span",t(rel.r[3],rel.r[4]),"linked-angle"));content.append(line);
  }
  b.append(content,el("span",ar?"‹":"›","linked-chevron"));list.append(b);
 }
}
function render(){if(expressionId&&(!activeExpression()||!occurrence(activeExpression(),center)))expressionId=null;connections=neighbors(center);if(selected&&!connections.some(n=>n.key===selected))selected=null;renderExpressionFilter();if(embedded){renderLinkedList();return}paint();renderTrail();showDetail()}
function switchMode(m){mode=m;paint()}
$("atlas-network").onclick=()=>switchMode("network");$("atlas-list").onclick=()=>switchMode("list");
$("atlas-prev").onclick=()=>{page--;selected=null;paint();showDetail()};
$("atlas-next").onclick=()=>{page++;selected=null;paint();showDetail()};
$("atlas-prev").setAttribute("aria-label",t("Connexions précédentes","الروابط السابقة"));$("atlas-next").setAttribute("aria-label",t("Connexions suivantes","الروابط التالية"));
search.placeholder=t("Verset, thème ou expression","آية أو موضوع أو تعبير");search.setAttribute("aria-label",search.placeholder);
const expressionButton=$("atlas-expressions");
expressionButton.addEventListener("click",()=>{catalog=!catalog;expressionButton.setAttribute("aria-expanded",String(catalog));search.placeholder=catalog?t("Rechercher une expression","ابحث عن تعبير"):t("Verset, thème ou expression","آية أو موضوع أو تعبير");searchNow()});
$("atlas-network").textContent=t("Réseau","شبكة");$("atlas-list").textContent=t("Liste","قائمة");$("atlas-note").textContent=t("Liens éditoriaux vérifiés, non exhaustifs. Un rapprochement ne signifie pas une équivalence entre les versets.","روابط منتقاة غير شاملة، ولا يعني الترابط تطابق الآيات.");
function searchNow(){
 const q=normalize(digits(search.value)).trim();results.replaceChildren();if(!q&&!catalog){results.hidden=true;return}
 results.hidden=false;
 const direct=parseRef(q);if(direct&&!catalog){results.append(btn(t("Aller à "+title(direct.s)+" · "+ref(direct.s,direct.v),"انتقل إلى "+title(direct.s)+" · "+ref(direct.s,direct.v)),()=>move(direct,true,null),"result"));return}
 const hits=groups.filter(g=>(!catalog||isExpression(g))&&(!q||normalize([g[0],g[1],g[2],g[3],...typeLabels[type(g)],...g[4].map(r=>[meta.get(r[0])?.fr,meta.get(r[0])?.ar,r[3],r[4],r[5],ref(r[0],r[1],r[2])].join(" "))].join(" ")).includes(q)));
 for(const g of hits.slice(0,20)){
  const r=g[4][0];
  if(isExpression(g)){
   const b=btn(null,()=>focusExpression(g),"result expression-result"),labels=el("span",null,"expression-result-labels");
   labels.append(el("strong",t(g[0],g[1])));
   if(!ar){const a=el("span",g[1],"expression-result-ar");a.lang="ar";a.dir="rtl";labels.append(a)}
   b.append(labels,el("small",exprLabel(g)+" · "+g[4].length));results.append(b);
  }else if(isRectification(g)||isConsolation(g)){const b=btn(null,()=>focusExpression(g),"result "+type(g)+"-result");b.append(el("span",t(g[0],g[1])),el("small",g[4].length+" "+t("passages","مقاطع")));results.append(b)
  }else{const b=btn(null,()=>move(addr(r),true,null),"result");b.append(el("span",t(g[0],g[1])),el("small",ref(r[0],r[1],r[2])));results.append(b)}
 }
 if(!hits.length)results.append(el("p",t("Aucun résultat. Essaie une autre expression ou un autre mot.","لا نتائج. جرّب تعبيرًا أو كلمة أخرى."),"empty"));
 if(hits.length>20)results.append(el("p",t("Précise la recherche pour voir d’autres résultats.","حدّد البحث لعرض نتائج أخرى."),"empty"));
}
search.addEventListener("input",searchNow);search.addEventListener("keydown",e=>{if(e.key==="Enter"){const r=parseRef(digits(search.value));if(r){e.preventDefault();move(r,true,null)}}if(e.key==="Escape"&&!results.hidden){closeCatalog();e.stopPropagation()}});
if(embedded)document.addEventListener("keydown",e=>{if(e.key==="Escape"){e.preventDefault();parent.atlasFermerDepuisTiroir?.(window)}});
status.textContent=t("Chargement des connexions…","جاري تحميل الروابط…");
loadGroups().then(g=>{groups=g;indexer();status.hidden=true;work.hidden=false;expressionButton.hidden=embedded;expressionButton.textContent=t("Expressions récurrentes","التعابير المتكررة")+" · "+groups.filter(isExpression).length;render();if(saved&&!requested)lecture.replacer?.()}).catch(()=>{status.textContent=t("Impossible de charger les connexions. Actualise la page lorsque la connexion est disponible.","تعذر تحميل الروابط. أعد تحميل الصفحة عند توفر الاتصال.")});
})();