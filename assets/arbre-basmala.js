"use strict";
/* Atlas coranique : explorer la basmala, verset après verset (arbre/basmala.json).
   Chaque passage n’a qu’une place dans l’arbre (p) ; e = passerelles, choisies à la main,
   vers des passages d’autres branches. Quatre versets au plus à chaque pas, jamais un verset du chemin en cours.
   Un seul verset à l’écran : le chemin au-dessus, les versets à lire et à choisir dessous. */
{
const $=i=>document.getElementById(i),AR=document.documentElement.dataset.langue==="ar",MAX=4,CLE="atlas-chemin";
const esc=s=>String(s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const deux=(f,a)=>`<span class="frx" lang="fr">${f}</span> <span class="arx" lang="ar">${a}</span>`;
const sourates=new Map(SOURATES.map(s=>[s.n,s]));
let D,P=new Map(),V=new Map(),E=new Map(),chemin=[],arret=false,base=0,but=null;
const ouverts=new Map; // chemin → versets dépliés, pour retrouver les mêmes choix au retour

const route=r=>{const c=[];for(;r;r=P.get(r).p)c.unshift(r);return c};
const chiffres=x=>x.toLocaleString("ar-EG",{useGrouping:false});
const bornes=(n,f)=>n.v.length>1?f(n.v[0].n)+"–"+f(n.v.at(-1).n):f(n.v[0].n);
const pluriel=n=>n.v.length>1;

/* Les versets proposés après r : les siens, puis des passerelles. S’il en reste moins de deux,
   on remonte l’arbre jusqu’aux branches qui ne sont pas encore dans le chemin. */
function choix(r){
 const lu=new Set(chemin),L=[],ajoute=x=>{if(L.length<MAX&&!lu.has(x)&&!L.includes(x))L.push(x)};
 for(const x of E.get(r)||[])ajoute(x);
 if(r)for(const x of P.get(r).e)ajoute(x);
 for(let q=r;L.length<2&&q;){q=P.get(q).p;for(const x of E.get(q)||[])ajoute(x)}
 return L;
}

// L’étoile est le favori du site : un passage est étoilé quand tous ses versets le sont.
const favoris=()=>{try{const x=JSON.parse(localStorage.getItem("favoris"));return Array.isArray(x)?x:[]}catch{return[]}};
const etoile=(n,L=favoris())=>n.v.every(v=>L.some(f=>f.s===n.s&&f.v===v.n));
const etoiler=(n,on)=>{
 let L=favoris().filter(f=>on||!(f.s===n.s&&n.v.some(v=>v.n===f.v)));
 if(on)for(const v of [...n.v].reverse())if(!L.some(f=>f.s===n.s&&f.v===v.n))L.unshift({s:n.s,v:v.n,a:v.a.join(" "),fr:v.f,t:Date.now()});
 try{localStorage.setItem("favoris",JSON.stringify(L));return true}catch{return false}
};

const boutonEtoile=n=>{const on=etoile(n),t=CoranUI.lib("Verset favori","آية مفضلة");return`<button type="button" class="ab-etoile" data-etoile="${n.r}" aria-pressed="${on}" aria-label="${t}" title="${t}">${CoranUI.favoris(on)}</button>`};
const numero=n=>`<span class="frx">${pluriel(n)?"versets":"verset"} ${bornes(n,String)}</span>`,numeroAr=n=>`<span class="arx" lang="ar" dir="rtl">${pluriel(n)?"الآيات":"الآية"} ${bornes(n,chiffres)}</span>`;
const texte=n=>`<p class="ab-ar" lang="ar">${n.v.map(v=>esc(v.a.join(" "))+(pluriel(n)?` <span class="ab-n">﴿${chiffres(v.n)}﴾</span>`:"")).join(" ")}</p><p class="ab-fr" lang="fr">${esc(n.v.map(v=>v.f).join(" "))}</p>`;
const cle=()=>chemin.join(" "),deplies=()=>{if(!ouverts.has(cle()))ouverts.set(cle(),new Set);return ouverts.get(cle())};

// Un verset à choisir : fermé, la sourate, le numéro et les premiers mots ; ouvert, le verset entier.
const choisir=r=>{
 const n=P.get(r),s=sourates.get(n.s),o=deplies().has(r);
 return`<li data-r="${r}"><a class="s mk" href="#v${r.replace(":","-")}" data-sans-retour aria-expanded="${o}"><span class="t"><span class="l1"><span class="num">${n.s}</span><b>${esc(s.fr)}</b><span class="ar nom-sourate-ar" dir="rtl" lang="ar">${esc(s.ar)}</span></span><small>${numero(n)}${numeroAr(n)}</small><span class="ab-debut" lang="fr">${esc(n.v.map(v=>v.f).join(" "))}</span></span><span class="chev" aria-hidden="true">›</span></a><div class="ab-verset"${o?"":" hidden"}>${texte(n)}<div class="ab-actions"><button type="button" class="ab-aller" data-aller="${r}">${deux("Continuer avec ce verset","تابع مع هذه الآية")}</button>${boutonEtoile(n)}</div></div></li>`;
};
const etape=(r,i,fin)=>`<li><button type="button" data-etape="${i}"${fin?' aria-current="step"':""}>${r?AR?chiffres(P.get(r).s)+":"+bornes(P.get(r),chiffres):P.get(r).s+":"+bornes(P.get(r),String):CoranUI.lib("Basmala","البسملة")}</button></li>`;

function dessiner(){
 const r=chemin.at(-1)||"",n=P.get(r),s=n&&sourates.get(n.s),L=choix(r);
 document.documentElement.toggleAttribute("data-atlas-pas",!!r);
 $("ab-vue").innerHTML=(r?`<nav class="ab-chemin" aria-label="${CoranUI.lib("Chemin depuis la basmala","المسار من البسملة")}"><button type="button" id="ab-retour">${CoranUI.lib("‹ Retour","› رجوع")}</button><ol>${["",...chemin].map((x,i)=>etape(x,i,i===chemin.length)).join("")}</ol></nav>`:"")
 +`<article class="ab-ici">`+(r
  ?`<div class="ab-tete"><span class="ab-nom">${deux(esc(s.fr),esc(s.ar))} <span class="ab-v">${AR?numeroAr(n):numero(n)}</span></span>${boutonEtoile(n)}</div>${texte(n)}`
  :`<p class="ab-ar" lang="ar">بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ</p><p class="ab-fr" lang="fr">Au nom d’Allah, le Tout Miséricordieux, le Très Miséricordieux.</p>`)+`</article>`
 +(arret?`<p class="ab-question" role="status" tabindex="-1">${deux("Qu’est-ce que ces versets veulent changer en moi&nbsp;?","ماذا تريد هذه الآيات أن تغيّر فيّ؟")}</p>`
  :L.length?`<h2 class="ab-titre">${deux("Continuer avec","تابع مع")}</h2><ol class="cellules">${L.map(choisir).join("")}</ol>`:"")
 +(r?`<p class="ab-fin"><button type="button" id="ab-arret">${arret?deux("Reprendre","متابعة"):deux("M’arrêter ici","أتوقف هنا")}</button></p>`:"");
 $("ab-listes").hidden=!!r;
 const o=document.querySelector(".ab-chemin ol");if(o)o.scrollLeft=AR?-o.scrollWidth:o.scrollWidth;
}
const adresse=()=>location.pathname+location.search+(chemin.length?"#v"+chemin.at(-1).replace(":","-"):"");
const noter=nouveau=>{
 history[nouveau?"pushState":"replaceState"]({...(nouveau?null:history.state),atlas:chemin},"",adresse());
 try{sessionStorage.setItem(CLE,JSON.stringify(chemin))}catch{}
};
const avancer=r=>{chemin=[...chemin,r];arret=false;noter(true);dessiner();scrollTo(0,0)};
// Revient à l’étape k en suivant l’historique du navigateur, pour que son bouton Retour fasse la même chose.
const revenir=k=>{
 if(k===chemin.length){if(arret){arret=false;dessiner()}return}
 if(k>=base)return history.go(k-chemin.length);
 if(chemin.length>base){but=k;return history.go(base-chemin.length)}
 remonter(k);
};
const remonter=k=>{const suivi=chemin[k];chemin=chemin.slice(0,k);base=k;arret=false;noter(false);afficherRetour(suivi)};
const afficherRetour=suivi=>{dessiner();scrollTo(0,0);const a=suivi&&document.querySelector(`#ab-vue li[data-r="${suivi}"] a.s`);if(a)a.scrollIntoView({block:"nearest"})};
addEventListener("popstate",e=>{
 if(!D||!Array.isArray(e.state?.atlas))return;
 const avant=chemin;chemin=e.state.atlas.filter(r=>P.has(r));arret=false;
 try{sessionStorage.setItem(CLE,JSON.stringify(chemin))}catch{}
 if(but!==null){const k=but;but=null;return remonter(k)}
 afficherRetour(avant[chemin.length]);
});
function listes(){
 const z=$("ab-listes");
 z.innerHTML=`<summary>${deux("Ma liste de versets étoilés","قائمة آياتي المفضلة")}</summary><textarea id="ab-texte" aria-label="${CoranUI.lib("Liste de versets, un par ligne","قائمة الآيات، آية في كل سطر")}" placeholder="96:1&#10;15:49"></textarea><button type="button" id="ab-copier">${deux("Copier ma liste","نسخ قائمتي")}</button><button type="button" id="ab-reprendre">${deux("Étoiler les versets collés","إضافة الآيات الملصقة")}</button><p class="ab-bilan" id="ab-bilan" role="status"></p>`;
}
document.addEventListener("click",e=>{
 if(!D||!e.target.closest(".arbre"))return;
 const a=e.target.closest("a.s"),b=e.target.closest("button");
 if(a){
  e.preventDefault();const r=a.parentElement.dataset.r,o=deplies(),on=!o.has(r);
  on?o.add(r):o.delete(r);a.setAttribute("aria-expanded",String(on));a.nextElementSibling.hidden=!on;return;
 }
 if(!b)return;
 if(b.dataset.aller)return avancer(b.dataset.aller);
 if(b.dataset.etape)return revenir(+b.dataset.etape);
 if(b.dataset.etoile){const n=P.get(b.dataset.etoile);etoiler(n,!etoile(n));const on=etoile(n);b.setAttribute("aria-pressed",String(on));b.innerHTML=CoranUI.favoris(on);return}
 if(b.id==="ab-retour")return revenir(chemin.length-1);
 if(b.id==="ab-arret"){arret=!arret;dessiner();(document.querySelector(".ab-question")||$("ab-arret")).focus({preventScroll:true});return}
 const t=$("ab-texte"),dit=(x,y)=>{$("ab-bilan").textContent=CoranUI.lib(x,y)};
 if(b.id==="ab-copier"){
  const L=favoris();t.value=D.passages.filter(n=>etoile(n,L)).map(n=>n.r+" "+sourates.get(n.s).fr).join("\n");
  if(!t.value)return dit("Aucun verset étoilé pour l’instant.","لا آيات مفضلة بعد.");
  const secours=()=>{t.focus();t.select();dit("Copie le texte sélectionné.","انسخ النص المحدد.")};
  try{navigator.clipboard.writeText(t.value).then(()=>dit("Liste copiée.","تم النسخ."),secours)}catch{secours()}
 }
 if(b.id==="ab-reprendre"){
  // Une référence en début de ligne, suivie ou non d’un texte.
  const N=new Set;for(const [,s,x,z=x] of t.value.matchAll(/^\s*(\d{1,3}):(\d{1,3})(?:[-–](\d{1,3}))?/gm))for(let i=+x;i<=Math.min(+z,+x+300);i++){const n=V.get(s+":"+i);if(n)N.add(n)}
  let k=0;for(const n of [...N].reverse())if(etoiler(n,true))k++;
  dessiner();k?dit(k>1?`${k} passages étoilés.`:"1 passage étoilé.","تمت الإضافة: "+chiffres(k)):dit("Aucun verset de l’Atlas trouvé dans ce texte.","لم يُعثر على آيات.");
 }
});
// #v27-30 : reprend le chemin en cours s’il finit là, sinon le chemin de l’arbre jusqu’à ce verset.
function suivre(){
 const x=/^#v(\d+)-(\d+)/.exec(location.hash),n=x&&V.get(x[1]+":"+x[2]);let garde=[];
 try{garde=JSON.parse(sessionStorage.getItem(CLE))||[]}catch{}
 chemin=!n?[]:garde.at(-1)===n.r&&garde.every(r=>P.has(r))?garde:route(n.r);
 base=chemin.length;arret=false;noter(false);dessiner();
}
addEventListener("hashchange",()=>{if(D&&location.hash!==new URL(adresse(),location.href).hash)suivre()});
fetch("arbre/basmala.json").then(r=>{if(!r.ok)throw Error("Atlas");return r.json()}).then(d=>{
 D=d;
 for(const n of d.passages){n.s=+n.r.split(":")[0];P.set(n.r,n);if(!E.has(n.p))E.set(n.p,[]);E.get(n.p).push(n.r);for(const v of n.v)V.set(n.s+":"+v.n,n)}
 listes();suivre();
}).catch(()=>{$("ab-vue").innerHTML=`<p role="alert">${deux("Les versets n’ont pas pu s’ouvrir. Recharge la page pour réessayer.","تعذّر فتح الآيات. أعد تحميل الصفحة.")}</p>`});
}
