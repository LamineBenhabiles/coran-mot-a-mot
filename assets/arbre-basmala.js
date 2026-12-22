"use strict";
/* Atlas coranique : explorer la basmala, verset après verset (arbre/basmala.json).
   Chaque passage n’a qu’une place dans l’arbre (p) ; e = passerelles, choisies à la main,
   vers des passages d’autres branches. Quatre versets au plus à chaque pas, jamais un verset du chemin en cours. */
{
const $=i=>document.getElementById(i),AR=document.documentElement.dataset.langue==="ar",MAX=4,CLE="atlas-chemin";
const esc=s=>String(s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const deux=(f,a)=>`<span class="frx" lang="fr">${f}</span> <span class="arx" lang="ar">${a}</span>`;
const sourates=new Map(SOURATES.map(s=>[s.n,s]));
let D,P=new Map(),V=new Map(),E=new Map(),chemin=[],ouverte=true,arret=false;

const route=r=>{const c=[];for(;r;r=P.get(r).p)c.unshift(r);return c};
const chiffres=x=>x.toLocaleString("ar-EG",{useGrouping:false});
const bornes=(n,f)=>n.v.length>1?f(n.v[0].n)+"–"+f(n.v.at(-1).n):f(n.v[0].n);
const pluriel=n=>n.v.length>1;

/* Les versets proposés après r : les siens, puis des passerelles. S’il en reste moins de deux,
   on remonte l’arbre jusqu’aux branches qui ne sont pas encore dans le chemin. */
function choix(r){
 const lu=new Set(chemin),L=[],ajoute=(x,pont)=>{if(L.length<MAX&&!lu.has(x)&&!L.some(l=>l[0]===x))L.push([x,pont])};
 for(const x of E.get(r)||[])ajoute(x,false);
 if(r)for(const x of P.get(r).e)ajoute(x,true);
 for(let q=r;L.length<2&&q;){q=P.get(q).p;for(const x of E.get(q)||[])ajoute(x,true)}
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

const cellule=(r,ouvert,pont)=>{
 const n=P.get(r),s=sourates.get(n.s),on=etoile(n),t=CoranUI.lib("Verset favori","آية مفضلة");
 return`<li class="ab-pas" data-r="${r}"><a class="s mk" href="#v${r.replace(":","-")}" data-sans-retour aria-expanded="${ouvert}"><span class="t"><span class="l1"><span class="num">${n.s}</span><b>${esc(s.fr)}</b><span class="ar nom-sourate-ar" dir="rtl" lang="ar">${esc(s.ar)}</span><span class="etf${on?" on":""}" role="button" tabindex="0" aria-pressed="${on}" aria-label="${t}" title="${t}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.85 5.9 6.45.85-4.72 4.5 1.2 6.4L12 17.1l-5.78 3.15 1.2-6.4L2.7 9.35l6.45-.85z"/></svg></span></span><small><span class="frx">${pluriel(n)?"versets":"verset"} ${bornes(n,String)}${pont?" · passerelle":""}</span><span class="arx" lang="ar" dir="rtl">${pont?"جسر · ":""}${pluriel(n)?"الآيات":"الآية"} ${bornes(n,chiffres)}</span></small></span><span class="chev" aria-hidden="true">›</span></a>`+
 (ouvert?`<div class="ab-verset"><p class="ab-ar" lang="ar">${n.v.map(v=>esc(v.a.join(" "))+(pluriel(n)?` <span class="ab-n">﴿${chiffres(v.n)}﴾</span>`:"")).join(" ")}</p><p class="ab-fr" lang="fr">${esc(n.v.map(v=>v.f).join(" "))}</p></div>`:"")+`</li>`;
};

function dessiner(){
 const r=chemin.at(-1)||"",L=ouverte?choix(r):[];
 $("atlas-fil-view").innerHTML=`<div class="fo-sommaire"><div class="fa-item"><button type="button" class="fil-row fo-entree fo-v" id="ab-basmala" aria-expanded="${ouverte}" aria-controls="ab-suite"><span class="fo-num" aria-hidden="true">01</span><span class="fo-txt"><span class="fo-vfr" lang="fr">Au nom d’Allah, le Tout Miséricordieux, le Très Miséricordieux.</span><span class="fo-var" lang="ar" dir="rtl">بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ</span></span><span class="fo-compte"></span><span class="fo-chev" aria-hidden="true">›</span></button><section id="ab-suite" class="f-panel ab-suite"${ouverte?"":" hidden"}><ol class="cellules">${chemin.map(x=>cellule(x,true)).join("")}${arret?"":L.map(([x,p])=>cellule(x,false,p)).join("")}</ol>`
 +(arret?`<p class="ab-question" role="status" tabindex="-1">${deux("Qu’est-ce que ces versets veulent changer en moi&nbsp;?","ماذا تريد هذه الآيات أن تغيّر فيّ؟")}</p>`:"")
 +(chemin.length?`<p class="ab-fin"><button type="button" id="ab-arret">${arret?deux("Continuer","متابعة"):deux("M’arrêter ici","أتوقف هنا")}</button></p>`:"")+`</section></div></div>`;
 $("ab-listes").hidden=!!chemin.length;
 history.replaceState(history.state,"",location.pathname+location.search+(r?"#v"+r.replace(":","-"):""));
 try{sessionStorage.setItem(CLE,JSON.stringify(chemin))}catch{}
}
const viser=(r,focus=true)=>{const a=document.querySelector(`.ab-pas[data-r="${r}"] a.s`);if(!a)return;if(focus)a.focus({preventScroll:true});
 scrollTo({top:a.getBoundingClientRect().top+scrollY-12,behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})};
// Toucher un verset l’ouvre à la suite ; le retoucher le referme, avec ceux ouverts après lui.
function toucher(r){
 const i=chemin.indexOf(r);arret=false;
 if(i<0){chemin.push(r);dessiner();viser(r)}
 else{
  chemin.length=i;dessiner();
  const a=document.querySelector(`.ab-pas[data-r="${r}"] a.s`);a?.focus({preventScroll:true});a?.scrollIntoView({block:"nearest"});
 }
}
function listes(){
 const z=$("ab-listes");
 z.innerHTML=`<summary>${deux("Ma liste de versets étoilés","قائمة آياتي المفضلة")}</summary><textarea id="ab-texte" aria-label="${CoranUI.lib("Liste de versets, un par ligne","قائمة الآيات، آية في كل سطر")}" placeholder="96:1&#10;15:49"></textarea><button type="button" id="ab-copier">${deux("Copier ma liste","نسخ قائمتي")}</button><button type="button" id="ab-reprendre">${deux("Étoiler les versets collés","إضافة الآيات الملصقة")}</button><p class="ab-bilan" id="ab-bilan" role="status"></p>`;
}
const majEtoile=(b,n)=>{etoiler(n,!etoile(n));const on=etoile(n);b.classList.toggle("on",on);b.setAttribute("aria-pressed",String(on))};
document.addEventListener("click",e=>{
 if(!D||!e.target.closest(".arbre"))return;
 const f=e.target.closest(".etf"),a=e.target.closest("a.s"),b=e.target.closest("button");
 if(a){e.preventDefault();const r=a.parentElement.dataset.r;return f?majEtoile(f,P.get(r)):toucher(r)}
 if(!b)return;
 if(b.id==="ab-basmala"){if(chemin.length)chemin=[];else ouverte=!ouverte;arret=false;dessiner();$("ab-basmala").focus({preventScroll:true});return}
 if(b.id==="ab-arret"){arret=!arret;dessiner();(document.querySelector(".ab-question")||$("ab-arret")).focus();return}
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
document.addEventListener("keydown",e=>{const f=e.target.closest?.(".arbre .etf");if(f&&(e.key==="Enter"||e.key===" ")){e.preventDefault();f.click()}});
// #v27-30 : reprend le chemin en cours s’il finit là, sinon le chemin de l’arbre jusqu’à ce verset.
function suivre(){
 const x=/^#v(\d+)-(\d+)/.exec(location.hash),n=x&&V.get(x[1]+":"+x[2]);let garde=[];
 try{garde=JSON.parse(sessionStorage.getItem(CLE))||[]}catch{}
 chemin=!n?[]:garde.at(-1)===n.r&&garde.every(r=>P.has(r))?garde:route(n.r);
 ouverte=true;arret=false;dessiner();if(n)viser(n.r,false);
}
addEventListener("hashchange",()=>{if(D)suivre()});
fetch("arbre/basmala.json").then(r=>{if(!r.ok)throw Error("Atlas");return r.json()}).then(d=>{
 D=d;
 for(const n of d.passages){n.s=+n.r.split(":")[0];P.set(n.r,n);if(!E.has(n.p))E.set(n.p,[]);E.get(n.p).push(n.r);for(const v of n.v)V.set(n.s+":"+v.n,n)}
 listes();suivre();
}).catch(()=>{$("atlas-fil-view").innerHTML=`<p role="alert">${deux("Les versets n’ont pas pu s’ouvrir. Recharge la page pour réessayer.","تعذّر فتح الآيات. أعد تحميل الصفحة.")}</p>`});
}
