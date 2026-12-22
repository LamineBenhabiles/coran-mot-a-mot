"use strict";
/* Atlas coranique : explorer la basmala, une carte à la fois (arbre/basmala.json).
   Les cartes sont celles des sourates (CarteCadre). Chaque passage n’a qu’une place dans l’arbre (p) ;
   e = passerelles, choisies à la main, vers des passages d’autres branches.
   À droite : choisi, ses versets suivent. À gauche : passé. */
{
const $=i=>document.getElementById(i),AR=document.documentElement.dataset.langue==="ar",CLE="atlas-parcours";
const esc=s=>String(s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const deux=(f,a)=>`<span class="frx" lang="fr">${f}</span> <span class="arx" lang="ar">${a}</span>`;
const sourates=new Map(SOURATES.map(s=>[s.n,s]));
// gestes : "+27:30" choisi, "-96:1" passé, "+" pour la basmala ; tout l’état s’en déduit.
let D,P=new Map(),E=new Map(),V=new Map(),gestes=[],vider=false,accueil=true;

const chiffres=x=>x.toLocaleString("ar-EG",{useGrouping:false});
const choisis=()=>gestes.filter(g=>g[0]==="+"&&g.length>1).map(g=>g.slice(1));
// Le parcours part d’Al-Fâtiha 1 : elle ouvre aussi la liste.
const liste=()=>gestes.length?["1:1",...choisis()]:[];
const noeud=r=>[...(E.get(r)||[]),...(r?P.get(r).e:[])];
const ref=(p,i)=>p.s+":"+p.v[i].n;
const carte=r=>{if(r===null)return null;const [s,v]=(r||"1:1").split(":");return{s:+s,v:+v}};

/* La prochaine carte : le verset suivant du passage choisi, puis un passage pas encore vu de son nœud,
   sinon du passage choisi avant, jusqu’à la basmala. "" = la basmala, null = plus rien à proposer. */
function prochaine(){
 if(!gestes.length)return"";
 const vus=new Set(gestes.map(g=>g.slice(1))),passes=new Set(gestes.filter(g=>g[0]==="-").map(g=>g.slice(1)));
 const passages=[...new Set(choisis().map(r=>V.get(r).p).reverse()),null];
 for(const p of passages){
  if(p&&!p.v.some((_,i)=>passes.has(ref(p,i)))){const i=p.v.findIndex((_,i)=>!vus.has(ref(p,i)));if(i>0)return ref(p,i)}
  const n=noeud(p?p.r:"").find(r=>!vus.has(ref(P.get(r),0)));
  if(n)return ref(P.get(n),0);
 }
 return null;
}
const garder=()=>{try{localStorage.setItem(CLE,JSON.stringify(gestes))}catch{}};

// Chaque visite s’ouvre sur la basmala ; un parcours gardé reprend au premier geste à droite.
const actuelle=()=>accueil?"":prochaine();
function lire(){
 const p=actuelle();if(p===null){dessiner();return}
 CarteCadre.plein({items:[carte(p)],query:"&atlas=1&choix=1",libelle:CoranUI.lib("Atlas coranique","أطلس القرآن"),apres:()=>{dessiner();scrollTo(0,0);document.querySelector(".ab-titre")?.focus({preventScroll:true})},
  suivre(n){
   const r=actuelle();if(r===null||n<0&&!r)return;
   if(!accueil||!gestes.length)gestes.push((n>0?"+":"-")+r);
   accueil=false;garder();return carte(prochaine());
  },
  annuler(){if(accueil||!gestes.length)return;gestes.pop();garder();return carte(prochaine())},
  etat(){
   const n=liste().length,debut=accueil||!gestes.length;
   return{premier:debut,dernier:false,pos:AR?`قائمتي (${chiffres(n)})`:"Ma liste · "+n,
    aide:debut&&gestes.length?CoranUI.lib("Glisse la carte à droite pour reprendre ton parcours","اسحب البطاقة إلى اليمين لمتابعة مسارك"):debut?CoranUI.lib("Glisse la carte à droite pour commencer","اسحب البطاقة إلى اليمين للبدء"):gestes.length<4?CoranUI.lib("À droite je choisis · à gauche je passe","إلى اليمين أختار · إلى اليسار أتجاوز"):""};
  }});
}

/* La page derrière les cartes : versets choisis, copie, reprise. */
const verset=r=>{const {p,v}=V.get(r),s=sourates.get(p.s);return`<li><div class="ab-tete">${deux(esc(s.fr),esc(s.ar))}<span class="ab-v"><span class="frx">verset ${v.n}</span>${AR?`<span class="arx" lang="ar">الآية ${chiffres(v.n)}</span>`:""}</span></div><p class="ab-ar" lang="ar">${esc(v.a.join(" "))}</p><p class="ab-fr" lang="fr">${esc(v.f)}</p></li>`};
const QUESTION=`<p class="ab-question">${deux("Qu’est-ce que ces versets veulent changer en moi&nbsp;?","ماذا تريد هذه الآيات أن تغيّر فيّ؟")}</p>`;
const recommencer=()=>`<button type="button" id="ab-vider">${vider?deux("Toucher encore pour tout effacer","المس مرة أخرى لمسح الكل"):deux("Recommencer un parcours","بدء مسار جديد")}</button>`;
function dessiner(){
 const C=liste(),fini=prochaine()===null;vider=false;
 $("ab-bilan").textContent="";$("ab-texte").hidden=true;
 $("ab-vue").innerHTML=`<h2 class="ab-titre" tabindex="-1">${deux("Mes versets choisis","آياتي المختارة")}</h2>
${fini?`<p class="ab-fini">${deux("Il n’y a plus de verset à proposer sur ce parcours.","لا مزيد من الآيات في هذا المسار.")}</p>`:C.length?"":`<p class="ab-fini">${deux("Aucun verset choisi pour l’instant.","لم تختر أي آية بعد.")}</p>`}
<div class="ab-boutons">${fini?`<button type="button" id="ab-annuler">${deux("Annuler le dernier geste","تراجع")}</button>`:`<button type="button" id="ab-lire" class="ab-plein">${gestes.length?deux("Continuer mon parcours","متابعة المسار"):deux("Commencer par la basmala","البدء بالبسملة")}</button>`}${C.length?`<button type="button" id="ab-copier">${deux("Copier la liste","نسخ القائمة")}</button>`:""}</div>
${C.length?`<ol class="ab-choisis">${C.map(verset).join("")}</ol>${QUESTION}`:""}${gestes.length?`<div class="ab-boutons">${recommencer()}</div>`:""}`;
}
function copierListe(b){
 const t=CoranUI.lib("Mon parcours depuis la basmala","مساري من البسملة")+"\n\n"+liste().map((r,i)=>{const {p,v}=V.get(r);return`${i+1}. ${sourates.get(p.s).fr} ${r}\n${v.f}`}).join("\n\n");
 const secours=()=>{const z=$("ab-texte");z.value=t;z.hidden=false;z.focus();z.select();$("ab-bilan").textContent=CoranUI.lib("Copie le texte sélectionné ci-dessous.","انسخ النص المحدد أدناه.")};
 try{navigator.clipboard.writeText(t).then(()=>{b.innerHTML=deux("Liste copiée ✓","تم النسخ ✓");$("ab-bilan").textContent=CoranUI.lib("Liste copiée.","تم النسخ.")},secours)}catch{secours()}
}
document.addEventListener("click",e=>{
 const b=D&&e.target.closest(".arbre button");if(!b)return;
 accueil=accueil&&b.id!=="ab-lire"&&b.id!=="ab-annuler";
 if(b.id==="ab-lire")lire();
 else if(b.id==="ab-annuler"){gestes.pop();garder();lire()}
 else if(b.id==="ab-copier")copierListe(b);
 else if(b.id==="ab-vider"){if(vider){gestes=[];garder();lire()}else{vider=true;b.outerHTML=recommencer();$("ab-vider").focus({preventScroll:true})}}
});
fetch("arbre/basmala.json").then(r=>{if(!r.ok)throw Error("Atlas");return r.json()}).then(d=>{
 for(const p of d.passages){p.s=+p.r.split(":")[0];P.set(p.r,p);if(!E.has(p.p))E.set(p.p,[]);E.get(p.p).push(p.r);for(const v of p.v)V.set(p.s+":"+v.n,{p,v})}
 D=d;V.set("1:1",{p:{s:1},v:{n:1,a:["بِسْمِ","ٱللَّهِ","ٱلرَّحْمَـٰنِ","ٱلرَّحِيمِ"],f:"Au nom d’Allah, le Tout Miséricordieux, le Très Miséricordieux."}});
 try{
  const g=JSON.parse(localStorage.getItem(CLE));
  // Version 57 : un geste portait sur un passage entier (« +41:1-2 ») ; ici, un geste = un verset.
  if(Array.isArray(g)&&g[0]==="+")gestes=["+",...g.slice(1).flatMap(x=>{
   if(typeof x!=="string"||!/^[+-]/.test(x))return[];
   const r=x.slice(1),p=P.get(r);
   return V.has(r)?[x]:!p?[]:x[0]==="+"?p.v.map((_,i)=>"+"+ref(p,i)):["-"+ref(p,0)];
  })];
 }catch{}
 lire();
}).catch(()=>{$("ab-vue").innerHTML=`<p role="alert">${deux("Les versets n’ont pas pu s’ouvrir. Recharge la page pour réessayer.","تعذّر فتح الآيات. أعد تحميل الصفحة.")}</p>`});
}
