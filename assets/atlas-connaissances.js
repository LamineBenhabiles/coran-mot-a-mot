/* Vue en arbre du registre de connaissances, sans état personnel ni copie du texte coranique. */
(()=>{
"use strict";
const q=new URLSearchParams(location.search),view=document.getElementById("ac-vue"),entry=document.getElementById("ac-entree");
if(!view||!entry)return;
if(!q.has("connaissances")){
 const sync=()=>{entry.hidden=q.has("progression")||location.hash==="#cartes"||location.hash==="#liste"};
 sync();addEventListener("hashchange",sync);return;
}
for(const id of ["ab-vue","ap-vue","ab-bilan","ab-texte","ap-entree","ac-entree"])document.getElementById(id).hidden=true;
view.hidden=false;
const arabic=document.documentElement.dataset.langue==="ar";
const ui=(f,a)=>arabic?a:f;
const el=(tag,txt,cls)=>{const x=document.createElement(tag);if(txt!=null)x.textContent=txt;if(cls)x.className=cls;return x};
function pair(fr,ar){const x=el("span",null,"ac-pair"),f=el("span",fr,"frx"),a=el("span",ar,"arx");f.lang="fr";a.lang="ar";a.dir="rtl";x.append(f,a);return x}
function bilingual(tag,fr,ar,cls){const x=el(tag,null,cls);x.append(pair(fr,ar));return x}
function url(id){return "atlas.html?connaissances="+encodeURIComponent(id)}
function anchor(id,fr,ar,cls){const a=bilingual("a",fr,ar,cls);a.href=url(id);return a}
const rootsAr=["البسملة","الحمد والربوبية","الرحمة","يوم الدين","العبادة والاستعانة","الهداية","طرق الناس"];
const fatihaAr=["بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ","الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ","الرَّحْمَٰنِ الرَّحِيمِ","مَالِكِ يَوْمِ الدِّينِ","إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ","اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ","صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ"];
const labels={racine:["Fondement","أساس"],precision:["Précision","تفصيل"],application:["Application","تطبيق"],charniere:["Charnière","ترابط"],miroir:["Miroir","مقابلة"],synthese:["Synthèse","خلاصة"],reprise:["Reprise","تكرار"]};
const cache=new Map();
function get(path){if(!cache.has(path))cache.set(path,fetch(path).then(r=>{if(!r.ok)throw Error(path);return r.json()}));return cache.get(path)}
const catalog=new Map(SOURATES.map(s=>[s.n,s]));
function reference(ref){
 const m=/^(\d+):(\d+)(?:-(\d+))?$/.exec(ref),s=m?+m[1]:0,v=m?+m[2]:0,end=m?+(m[3]||m[2]):0,meta=catalog.get(s);
 if(!meta||v<1||end<v||end>meta.versets)throw Error("Référence: "+ref);
 const a=el("a",ref,"ac-ref");a.dir="ltr";a.href=meta.page+"?v="+v;a.setAttribute("aria-label",ui("Lire "+meta.fr+" "+ref,"قراءة "+meta.ar+" "+ref));
 a.addEventListener("click",e=>{if(e.button!==0||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;if(typeof lecture!=="undefined"&&typeof lecture.consulter==="function"){e.preventDefault();lecture.consulter(s,v,meta.page)}});
 return a
}
function trunk(items,cls=""){const ul=el("ul",null,"ac-branches "+cls);for(const item of items){const li=el("li");li.append(item);ul.append(li)}return ul}
function rootNode(ref,fr,ar,arabicText){const n=el("div",null,"ac-root");n.append(bilingual("h3",fr,ar));if(ref)n.append(el("b",ref,"ac-root-ref"));if(arabicText){const t=el("p",arabicText,"ac-verse");t.lang="ar";t.dir="rtl";n.append(t)}return n}
function conceptLink(n){const a=anchor(n.id,n.fr,n.ar,"ac-node");if(n.id==="nom")a.classList.add("ac-current");return a}
function proof(p){
 const li=el("li",null,"ac-proof"),label=labels[p.type]||[p.type,p.type];
 const top=el("div",null,"ac-proof-top");top.append(reference(p.ref),bilingual("span",label[0],label[1],"ac-kind"));
 li.append(top);
 if(p.apport_ar)li.append(bilingual("p",p.apport,p.apport_ar,"ac-apport"));
 else if(arabic)li.append(el("p","التعليق العربي قيد الإعداد.","ac-note"));
 else {const desc=el("p",p.apport,"ac-apport");desc.lang="fr";li.append(desc)}
 return li
}
function notice(txt,ar){return bilingual("p",txt,ar,"ac-note")}
async function boot(){
 const ix=await get("connaissances/index.json"), id=q.get("connaissances");
 if(ix.version!==1||!ix.concepts||!Array.isArray(ix.racines))throw Error("Index");
 const read=async key=>{if(!Object.hasOwn(ix.concepts,key))throw Error("Concept");const d=await get(ix.concepts[key]);const n=d.concepts.find(x=>x.id===key);if(!n)throw Error("Concept");return n};
 view.replaceChildren();
 if(id==="1"||!id){
   view.append(bilingual("h2","Arbre de compréhension","شجرة الفهم","ac-heading"), notice("Carte pédagogique en construction. Ouvrir un concept pour explorer les versets et les branches.","خريطة تعليمية قيد التطوير. اختر مفهوماً لاستكشاف الآيات والفروع."));
   const top=rootNode("1:1","Al-Fâtiha","الفاتحة",fatihaAr[0]);top.classList.add("ac-top");view.append(top);
   const groups=[];
   for(let i=0;i<ix.racines.length;i++){
     const r=ix.racines[i],g=el("section",null,"ac-group");g.append(rootNode(r.ref,r.titre,rootsAr[i],i===0?null:fatihaAr[i]));
     const nodes=await Promise.all(r.ids.map(read));g.append(trunk(nodes.map(conceptLink),"ac-concepts"));groups.push(g)
   }
   view.append(trunk(groups,"ac-global"));
 }else{
   if(!Object.hasOwn(ix.concepts,id)){view.append(notice("Concept indisponible.","المفهوم غير متاح."),anchor("1","Arbre global","الشجرة العامة","ac-back"));return}
   const n=await read(id);
   view.append(anchor("1","‹ Arbre global","‹ الشجرة العامة","ac-back"));
   view.append(bilingual("h2",n.fr,n.ar,"ac-heading"),notice(n.etat==="pilote"?"Parcours initial, en attente d’approfondissement.":"Parcours approfondi, en revue éditoriale.",n.etat==="pilote"?"مسار أولي قيد التوسيع.":"مسار موسع قيد المراجعة التحريرية."));
   if(n.question)view.append(bilingual("p",n.question,n.question_ar));
   const ids=[...(n.branches||[])];
   if(ids.length){
     view.append(rootNode(n.racine||ix.racines.find(r=>r.ids.includes(id))?.ref||"",n.fr,n.ar),trunk((await Promise.all(ids.map(read))).map(conceptLink),"ac-concepts ac-deep"));
   }
   const l=el("ul",null,"ac-proof-list");n.preuves.forEach(p=>l.append(proof(p)));view.append(bilingual("h3","Versets et apports","الآيات وما تبينه"),l);
   if(n.synthese)view.append(bilingual("h3","Synthèse pédagogique","خلاصة تعليمية"),bilingual("p",n.synthese.fr,n.synthese.ar,"ac-summary"));
   if(n.liens.length)view.append(bilingual("h3","Autres concepts liés","مفاهيم مرتبطة"),trunk((await Promise.all(n.liens.map(read))).map(conceptLink),"ac-concepts ac-deep"));
 }
}
view.append(notice("Chargement de l’arbre…","جارٍ تحميل الشجرة…"));
boot().catch(()=>{view.replaceChildren(notice("Impossible de charger l’arbre. Réessayez ou revenez à l’Atlas.","تعذر تحميل الشجرة. حاول مجدداً أو عد إلى الأطلس."));const a=bilingual("a","Retour à l’Atlas","العودة إلى الأطلس","ac-back");a.href="atlas.html";view.append(a)});
})();
