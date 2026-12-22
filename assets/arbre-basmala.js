"use strict";
/* Atlas coranique : explorer la basmala, une carte à la fois (arbre/basmala.json).
   Chaque passage n’a qu’une place dans l’arbre (p) ; e = passerelles, choisies à la main,
   vers des passages d’autres branches. À droite : choisi, ses versets suivent. À gauche : passé. */
{
const $=i=>document.getElementById(i),AR=document.documentElement.dataset.langue==="ar",CLE="atlas-parcours";
const esc=s=>String(s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const deux=(f,a)=>`<span class="frx" lang="fr">${f}</span> <span class="arx" lang="ar">${a}</span>`;
const sourates=new Map(SOURATES.map(s=>[s.n,s]));
// gestes : "+27:30" choisi, "-96:1" passé, "+" pour la basmala ; tout l’état s’en déduit.
let D,P=new Map(),E=new Map(),gestes=[],liste=false,vider=false,occupe=false;

const chiffres=x=>x.toLocaleString("ar-EG",{useGrouping:false});
const bornes=(n,f)=>n.v.length>1?f(n.v[0].n)+"–"+f(n.v.at(-1).n):f(n.v[0].n);
const pluriel=n=>n.v.length>1;
const nom=n=>sourates.get(n.s).fr;
const choisis=()=>gestes.filter(g=>g[0]==="+"&&g.length>1).map(g=>g.slice(1));
const noeud=r=>[...(E.get(r)||[]),...(r?P.get(r).e:[])];

/* La prochaine carte : un verset pas encore vu du dernier choisi, sinon du choisi d’avant, jusqu’à la basmala. */
function prochaine(){
 if(!gestes.length)return{r:""};
 const vus=new Set(gestes.map(g=>g.slice(1)));
 for(const de of ["",...choisis()].reverse()){
  const L=noeud(de),reste=L.filter(x=>!vus.has(x));
  if(reste.length)return{r:reste[0],de,i:L.indexOf(reste[0])+1,n:L.length,suite:reste.length>1};
 }
 return null;
}

const tete=n=>`<div class="ab-tete">${deux(esc(nom(n)),esc(sourates.get(n.s).ar))}<span class="ab-v"><span class="frx">${pluriel(n)?"versets":"verset"} ${bornes(n,String)}</span>${AR?`<span class="arx" lang="ar">${pluriel(n)?"الآيات":"الآية"} ${bornes(n,chiffres)}</span>`:""}</span></div>`;
const texte=n=>`<p class="ab-ar" lang="ar">${n.v.map(v=>esc(v.a.join(" "))+(pluriel(n)?` <span class="ab-n">﴿${chiffres(v.n)}﴾</span>`:"")).join(" ")}</p><p class="ab-fr" lang="fr">${esc(n.v.map(v=>v.f).join(" "))}</p>`;
const BASMALA=`<p class="ab-ar" lang="ar">بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ</p><p class="ab-fr" lang="fr">Au nom d’Allah, le Tout Miséricordieux, le Très Miséricordieux.</p>`;
const ANNULER='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/></svg>';

function dessiner(){
 const C=choisis(),p=prochaine();
 $("ab-bilan").textContent="";$("ab-texte").hidden=true;
 $("ab-vue").innerHTML=liste?vueListe(C,p):p?vueCarte(C,p):vueFin(C);
 if(!liste&&p)glisser($("ab-carte"));
}
function vueCarte(C,p){
 const n=P.get(p.r),d=p.de&&P.get(p.de);
 const ou=!p.r?deux("Glisse à droite pour commencer","اسحب إلى اليمين للبدء")
  :d?deux(`Après ${esc(nom(d))} ${d.s}:${bornes(d,String)}`,`بعد ${esc(sourates.get(d.s).ar)} ${bornes(d,chiffres)}`):deux("Après la basmala","بعد البسملة");
 return`<p class="ab-ou" aria-live="polite"><span>${ou}</span>${p.r?`<span>${AR?chiffres(p.i)+" / "+chiffres(p.n):p.i+" / "+p.n}</span>`:""}</p>
<div class="ab-pile">${!p.r||p.suite?'<div class="ab-dessous" aria-hidden="true"></div>':""}<article class="ab-carte" id="ab-carte" tabindex="-1">${n?tete(n):""}<div class="ab-corps"><div>${n?texte(n):BASMALA}</div></div><span class="ab-avis ab-oui" aria-hidden="true">${deux("Je choisis","أختار")}</span>${p.r?`<span class="ab-avis ab-non" aria-hidden="true">${deux("Je passe","أتجاوز")}</span>`:""}</article></div>
<div class="ab-gestes">${p.r?`<button type="button" id="ab-passer">${deux("‹ Passer","تجاوز")}</button><button type="button" id="ab-annuler" class="ab-annuler" aria-label="${CoranUI.lib("Annuler le dernier geste","تراجع")}" title="${CoranUI.lib("Annuler","تراجع")}">${ANNULER}</button>`:""}<button type="button" id="ab-choisir" class="ab-choisir">${p.r?deux("Choisir ›","اختيار"):deux("Commencer ›","ابدأ")}</button></div>
${p.r?`<div class="ab-parcours"><button type="button" id="ab-voir"${C.length?"":" disabled"}>${deux(`Mes versets · ${C.length}`,`آياتي · ${chiffres(C.length)}`)}</button><button type="button" id="ab-copier"${C.length?"":" disabled"}>${deux("Copier la liste","نسخ القائمة")}</button></div>`:""}`;
}
const QUESTION=`<p class="ab-question">${deux("Qu’est-ce que ces versets veulent changer en moi&nbsp;?","ماذا تريد هذه الآيات أن تغيّر فيّ؟")}</p>`;
const recommencer=()=>`<button type="button" id="ab-vider">${vider?deux("Toucher encore pour tout effacer","المس مرة أخرى لمسح الكل"):deux("Recommencer un parcours","بدء مسار جديد")}</button>`;
const vueListe=(C,p)=>`<h2 class="ab-titre" tabindex="-1">${deux("Mes versets choisis","آياتي المختارة")}</h2><div class="ab-boutons"><button type="button" id="ab-fermer" class="ab-plein">${p?deux("Continuer mon parcours","متابعة المسار"):deux("Retour","رجوع")}</button><button type="button" id="ab-copier">${deux("Copier la liste","نسخ القائمة")}</button></div><ol class="ab-choisis">${C.map(r=>`<li>${tete(P.get(r))}${texte(P.get(r))}</li>`).join("")}</ol>${QUESTION}<div class="ab-boutons">${recommencer()}</div>`;
const vueFin=C=>`<p class="ab-fini" role="status">${C.length?deux("Il n’y a plus de verset à proposer sur ce parcours.","لا مزيد من الآيات في هذا المسار."):deux("Tu as passé les versets qui suivent la basmala.","تجاوزت الآيات التي تلي البسملة.")}</p>${C.length?QUESTION:""}<div class="ab-boutons">${C.length?`<button type="button" id="ab-voir" class="ab-plein">${deux(`Mes versets · ${C.length}`,`آياتي · ${chiffres(C.length)}`)}</button><button type="button" id="ab-copier">${deux("Copier la liste","نسخ القائمة")}</button>`:""}<button type="button" id="ab-annuler">${deux("Annuler le dernier geste","تراجع")}</button>${recommencer()}</div>`;

const garder=()=>{try{localStorage.setItem(CLE,JSON.stringify(gestes))}catch{}};
const calme=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;
function decider(oui){
 const p=prochaine(),c=$("ab-carte");if(occupe||!p||!c||(!oui&&!p.r))return;
 const suite=()=>{occupe=false;gestes.push((oui?"+":"-")+p.r);garder();dessiner();$("ab-carte")?.focus({preventScroll:true})};
 if(calme())return suite();
 occupe=true;c.style.transition="transform .22s ease-out,opacity .22s";c.style.transform=`translateX(${oui?120:-120}%) rotate(${oui?12:-12}deg)`;c.style.opacity="0";
 setTimeout(suite,200);
}
function glisser(c){
 // Verset plus long que la carte : le bas s’estompe tant qu’il reste du texte à lire.
 const z=c.querySelector(".ab-corps"),reste=()=>z.classList.toggle("ab-reste",z.scrollHeight-z.clientHeight-z.scrollTop>4);
 z.addEventListener("scroll",reste,{passive:true});reste();document.fonts?.ready.then(reste);
 const oui=c.querySelector(".ab-oui"),non=c.querySelector(".ab-non");let id=null,x0=0,y0=0,t0=0,dx=0,pris=false;
 const poser=()=>{id=null;pris=false;c.style.transition=calme()?"":"transform .2s";c.style.transform="";oui.style.opacity=0;if(non)non.style.opacity=0};
 c.addEventListener("pointerdown",e=>{if(occupe||id!==null||e.button)return;id=e.pointerId;x0=e.clientX;y0=e.clientY;t0=e.timeStamp;dx=0;pris=false;c.style.transition=""});
 c.addEventListener("pointermove",e=>{
  if(e.pointerId!==id)return;dx=e.clientX-x0;
  if(!pris){if(Math.abs(dx)<10||Math.abs(dx)<Math.abs(e.clientY-y0))return;pris=true;c.setPointerCapture(id)}
  const x=dx<0&&!non?dx/6:dx;c.style.transform=`translateX(${x}px) rotate(${x/28}deg)`;
  oui.style.opacity=Math.max(0,Math.min(1,dx/90));if(non)non.style.opacity=Math.max(0,Math.min(1,-dx/90));
 });
 c.addEventListener("pointerup",e=>{
  if(e.pointerId!==id)return;const assez=pris&&(Math.abs(dx)>90||Math.abs(dx)>40&&Math.abs(dx)/(e.timeStamp-t0)>.5);
  if(assez&&(dx>0||non)){id=null;decider(dx>0)}else poser();
 });
 c.addEventListener("pointercancel",e=>{if(e.pointerId===id)poser()});
}
function copierListe(b){
 const t=CoranUI.lib("Mon parcours depuis la basmala","مساري من البسملة")+"\n\n"+choisis().map((r,i)=>{const n=P.get(r);return`${i+1}. ${nom(n)} ${n.s}:${bornes(n,String)}\n${n.v.map(v=>v.f).join(" ")}`}).join("\n\n");
 const secours=()=>{const z=$("ab-texte");z.value=t;z.hidden=false;z.focus();z.select();$("ab-bilan").textContent=CoranUI.lib("Copie le texte sélectionné ci-dessous.","انسخ النص المحدد أدناه.")};
 try{navigator.clipboard.writeText(t).then(()=>{b.innerHTML=deux("Liste copiée ✓","تم النسخ ✓");$("ab-bilan").textContent=CoranUI.lib("Liste copiée.","تم النسخ.")},secours)}catch{secours()}
}
document.addEventListener("click",e=>{
 const b=D&&e.target.closest(".arbre button");if(!b||occupe)return;
 const id=b.id;if(id!=="ab-vider")vider=false;
 if(id==="ab-choisir")decider(true);
 else if(id==="ab-passer")decider(false);
 else if(id==="ab-annuler"){gestes.pop();garder();dessiner()}
 else if(id==="ab-voir"){liste=true;dessiner();scrollTo(0,0);document.querySelector(".ab-titre").focus({preventScroll:true})}
 else if(id==="ab-fermer"){liste=false;dessiner();scrollTo(0,0)}
 else if(id==="ab-copier")copierListe(b);
 else if(id==="ab-vider"){if(vider){gestes=[];vider=liste=false;garder();dessiner();scrollTo(0,0)}else{vider=true;b.outerHTML=recommencer();$("ab-vider").focus({preventScroll:true})}}
});
document.addEventListener("keydown",e=>{
 if(!D||liste||e.altKey||e.ctrlKey||e.metaKey||e.target.closest("input,textarea,select,dialog"))return;
 if(e.key==="ArrowRight"){e.preventDefault();decider(true)}else if(e.key==="ArrowLeft"){e.preventDefault();decider(false)}
});
fetch("arbre/basmala.json").then(r=>{if(!r.ok)throw Error("Atlas");return r.json()}).then(d=>{
 for(const n of d.passages){n.s=+n.r.split(":")[0];P.set(n.r,n);if(!E.has(n.p))E.set(n.p,[]);E.get(n.p).push(n.r)}
 D=d;
 try{const g=JSON.parse(localStorage.getItem(CLE));if(Array.isArray(g)&&g[0]==="+")gestes=g.filter((x,i)=>typeof x==="string"&&/^[+-]/.test(x)&&(!i||P.has(x.slice(1))))}catch{}
 dessiner();
}).catch(()=>{$("ab-vue").innerHTML=`<p role="alert">${deux("Les versets n’ont pas pu s’ouvrir. Recharge la page pour réessayer.","تعذّر فتح الآيات. أعد تحميل الصفحة.")}</p>`});
}
