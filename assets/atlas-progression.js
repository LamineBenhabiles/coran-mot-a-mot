/* Atlas : parcours pédagogiques complémentaires, en lecture seule. */
(()=>{
"use strict";
const param=new URLSearchParams(location.search);
const root=document.getElementById("ap-vue"), entry=document.getElementById("ap-entree");
if(!root||!entry||param.has("connaissances"))return;
const syncEntry=()=>{entry.hidden=location.hash==="#cartes"||location.hash==="#liste"};
if(!param.has("progression")){syncEntry();addEventListener("hashchange",syncEntry);return}
root.hidden=false;
for(const id of ["ab-vue","ab-bilan","ab-texte"])document.getElementById(id).hidden=true;
const t=(f,a)=>document.documentElement.dataset.langue==="ar"?a:f;
root.setAttribute("aria-label",t("Progression des thèmes","تدرّج المعاني"));
const types={f:["Fondement","تأسيس"],r:["Reprise","تذكير"],e:["Enrichissement","تفصيل"],p:["Approfondissement","تعميق"],a:["Application","تطبيق"],s:["Synthèse","إجمال"],c:["Convergence","ترابط"]};
const mk=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==null&&text!==undefined)n.textContent=text;if(cls)n.className=cls;return n};
function pair(f,a,cls=""){
 const p=mk("span",null,"ap-pair "+cls), l=mk("span",f,"frx"),r=mk("span",a,"arx");l.lang="fr";r.lang="ar";r.dir="rtl";p.append(l,r);return p
}
function block(tag,f,a,cls){const node=mk(tag,null,cls);node.append(pair(f,a));return node}
function pathUrl(id){const u=new URL("atlas.html",location.href);u.searchParams.set("progression",id);return u.href}
function link(id,fr,ar,cls="ap-link"){const a=mk("a",null,cls);a.href=pathUrl(id);a.append(pair(fr,ar));if(cls==="ap-link"){const ch=mk("span","›","ap-chevron");ch.setAttribute("aria-hidden","true");a.append(ch)}return a}
const catalogue=new Map(SOURATES.map(s=>[s.n,s]));
function parse(ref){const m=/^(\d+):(\d+)(?:-(\d+))?$/.exec(ref);if(!m)return null;const s=+m[1],v=+m[2],end=+(m[3]||m[2]),meta=catalogue.get(s);return meta&&v>=1&&v<=end&&end<=meta.versets?{s,v,end,meta}:null}
function reference(ref){
 const x=parse(ref);if(!x)throw Error("Référence invalide");
 const a=mk("a",null,"ap-reference");const u=new URL(x.meta.page,location.href);u.searchParams.set("v",x.v);a.href=u.href;
 const n=mk("b",ref);n.dir="ltr";a.append(pair(x.meta.fr,x.meta.ar),n);
 a.setAttribute("aria-label",t("Lire "+x.meta.fr+" "+ref,"قراءة "+x.meta.ar+" "+ref));
 a.addEventListener("click",e=>{if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;if(typeof lecture!=="undefined"&&typeof lecture.consulter==="function"){e.preventDefault();lecture.consulter(x.s,x.v,x.meta.page)}});
 return a
}
const status=block("p","Chargement des parcours…","جارٍ تحميل المسارات…","ap-note");status.setAttribute("role","status");root.append(status);
const normalize=s=>String(s).toLowerCase().normalize("NFD").replace(/\p{M}/gu,"").replace(/ـ/g,"");
function requireOk(r){if(!r.ok)throw Error("Données indisponibles");return r.json()}
Promise.all([fetch("themes/index.json").then(requireOk),fetch("themes/progression.json").then(requireOk)]).then(([groups,data])=>{
 const themes=new Map(groups.flatMap(g=>g.t.map(x=>[x.id,x])));
 if(data.version!==1||!data.paths||!Array.isArray(data.bridges)||themes.size!==Object.keys(data.paths).length||[...themes.keys()].some(id=>!Array.isArray(data.paths[id])))throw Error("Catalogue");
 root.replaceChildren();
 const title=block("h2","Progression des thèmes","تدرّج المعاني","ap-heading");root.append(title);
 root.append(block("p","Parcours pédagogiques exploratoires : ils ne constituent ni un ordre de révélation ni un tafsir. Les liens sont une sélection, pas une lecture exhaustive.","مسارات تعليمية استكشافية، وليست ترتيباً للنزول ولا تفسيراً. الروابط مختارة وليست قراءة شاملة.","ap-note"));
 const id=param.get("progression"), theme=themes.get(id);
 if(!theme){
  const atlas=mk("a",null,"ap-back");atlas.href="atlas.html";atlas.append(pair("‹ Atlas coranique","‹ أطلس القرآن"));root.append(atlas);
  if(id!=="1")root.append(block("p","Ce thème est indisponible. Choisissez dans la liste.","هذا الموضوع غير متاح. اختر من القائمة.","ap-note"));
  const search=mk("input",null,"ap-search");search.type="search";search.placeholder=t("Rechercher un thème","ابحث عن موضوع");search.setAttribute("aria-label",search.placeholder);
  root.append(search);const count=mk("p",null,"ap-note");count.setAttribute("role","status");root.append(count);
  const results=mk("div");root.append(results);
  function render(){results.replaceChildren();const q=normalize(search.value.trim());let found=0;
   for(const g of groups){const entries=g.t.filter(x=>normalize(x.nom+" "+x.ar+" "+x.id).includes(q));if(!entries.length)continue;found+=entries.length;
    const wrap=mk("section",null,"ap-group");wrap.append(block("h3",g.g,g.ar));const list=mk("ul",null,"ap-list");for(const x of entries){const li=mk("li");li.append(link(x.id,x.nom,x.ar));list.append(li)}wrap.append(list);results.append(wrap)}
   count.replaceChildren(pair(found+" thèmes",found+" موضوعاً"));
   if(!found)results.append(block("p","Aucun thème trouvé.","لم يُعثر على موضوع.","ap-note"))
  }
  search.addEventListener("input",render);render();return
 }
 const back=link("1","‹ Tous les thèmes","‹ جميع المواضيع","ap-back");root.append(back);
 root.append(block("h3",theme.nom,theme.ar,"ap-heading"));
 if(id==="lettres")root.append(block("p","Correspondances textuelles uniquement : aucune signification ni progression sémantique n’est déduite des lettres isolées.","تشابه نصي فقط؛ لا يُستنتج معنى للحروف المقطعة ولا تدرّج دلالي.","ap-note"));
 if(id==="marie")root.append(block("p","Marie est ici étudiée comme personnage majeur du Coran, sans présupposer son statut prophétique.","تُدرس مريم هنا بصفتها شخصية بارزة في القرآن دون افتراض مقام النبوة.","ap-note"));
 const list=mk("ol",null,"ap-steps");for(const step of data.paths[id]){
  const labels=id==="lettres"?(step.type==="r"?["Reprise textuelle","تكرار نصي"]:["Forme observée","صيغة ملاحظة"]):types[step.type];if(!labels||!parse(step.ref))throw Error("Passage");
  const row=mk("li",null,"ap-step");row.append(block("div",...labels,"ap-type"),block("p",step.fr,step.ar),reference(step.ref));list.append(row)
 }root.append(list);
 const bridges=data.bridges.filter(b=>b.themes.includes(id));if(bridges.length){
  root.append(block("h3","Versets carrefours","آيات جامعة","ap-bridges-title"));
  const ul=mk("ul",null,"ap-bridges");
  for(const b of bridges){const li=mk("li",null,"ap-bridge");li.append(reference(b.ref),block("p",b.fr,b.ar));const nav=mk("div",null,"ap-bridge-links");for(const other of b.themes.filter(x=>x!==id)){const x=themes.get(other);if(!x)throw Error("Carrefour");nav.append(link(other,x.nom,x.ar,"ap-theme"))}li.append(nav);ul.append(li)}root.append(ul)
 }
}).catch(()=>{root.replaceChildren(block("p","Impossible d’ouvrir les parcours. Rechargez la page pour réessayer.","تعذر فتح المسارات. أعد تحميل الصفحة للمحاولة.","ap-note"));root.firstChild.setAttribute("role","alert")})
})();
