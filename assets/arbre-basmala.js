"use strict";
/* Atlas coranique : explorer la basmala, verset après verset (arbre/basmala.json).
   Chaque passage n’a qu’une place dans l’arbre ; un verset ouvert en propose au moins cinq autres, ou aucun. */
{
const $=i=>document.getElementById(i),AR=document.documentElement.dataset.langue==="ar";
const esc=s=>String(s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const deux=(f,a)=>`<span class="frx" lang="fr">${f}</span> <span class="arx" lang="ar">${a}</span>`;
const BASMALA={ar:"بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ",fr:"Au nom d’Allah, le Tout Miséricordieux, le Très Miséricordieux."};
const LIENS={recit:["Même récit","القصة نفسها"],suite:["Même passage","السياق نفسه"],mots:["Mots communs","ألفاظ مشتركة"],sens:["Sens proche","معنى قريب"]};
const sourates=new Map(SOURATES.map(s=>[s.n,s]));
let D,P=new Map(),V=new Map(),venu="";
const enfants=r=>D.passages.filter(n=>n.p===r);
const route=r=>{const c=[];for(;r;r=P.get(r).p)c.unshift(r);return c};
const chiffres=x=>AR?x.toLocaleString("ar-EG",{useGrouping:false}):String(x);
const bornes=n=>n.v.length>1?chiffres(n.v[0].n)+"–"+chiffres(n.v.at(-1).n):chiffres(n.v[0].n);
const numero=n=>AR?(n.v.length>1?"الآيات ":"الآية ")+bornes(n):(n.v.length>1?"versets ":"verset ")+bornes(n);
const nom=n=>deux(esc(sourates.get(n.s).fr),esc(sourates.get(n.s).ar));
// Mots de même famille que dans le verset précédent : en doré, le texte reste entier.
const arabe=n=>{const c=n.p?P.get(n.p).racines:new Set(D.racines);
 return n.v.map(v=>v.a.map((m,i)=>v.w[i]&&c.has(v.w[i])?`<b>${esc(m)}</b>`:esc(m)).join(" ")+(n.v.length>1?` <span class="ab-n">﴿${v.n.toLocaleString("ar-EG",{useGrouping:false})}﴾</span>`:"")).join(" ")};
const francais=n=>esc(n.v.map(v=>v.f).join(" "));
const lien=n=>{const [f,a]=D.themes[n.l]??LIENS[n.l];return`<p class="ab-lien">${deux(esc(f),esc(a))}</p>`};

// L’étoile est le favori du site : un passage est étoilé quand tous ses versets le sont.
const favoris=()=>{try{const x=JSON.parse(localStorage.getItem("favoris"));return Array.isArray(x)?x:[]}catch{return[]}};
const etoile=(n,L=favoris())=>n.v.every(v=>L.some(f=>f.s===n.s&&f.v===v.n));
const etoiler=(n,on)=>{
 let L=favoris().filter(f=>on||!(f.s===n.s&&n.v.some(v=>v.n===f.v)));
 if(on)for(const v of [...n.v].reverse())if(!L.some(f=>f.s===n.s&&f.v===v.n))L.unshift({s:n.s,v:v.n,a:v.a.join(" "),fr:v.f,t:Date.now()});
 try{localStorage.setItem("favoris",JSON.stringify(L));return true}catch{return false}
};
const boutonEtoile=n=>{const on=etoile(n),t=CoranUI.lib(on?"Retirer des favoris":"Ajouter aux favoris",on?"إزالة من المفضلة":"إضافة إلى المفضلة");return`<button type="button" class="ab-etoile" data-etoile="${n.r}" aria-pressed="${on}" aria-label="${t}" title="${t}">${CoranUI.favoris(on)}</button>`};
const lireSourate=n=>`<a href="${sourates.get(n.s).page}?v=${n.v[0].n}">${deux("Lire dans la sourate","القراءة في السورة")}</a>`;

const ligne=n=>`<li data-r="${n.r}"><button type="button" class="ab-ligne" aria-expanded="false">${nom(n)}<span class="ab-v">${numero(n)}</span><span class="ab-marque">${etoile(n)?CoranUI.favoris(true):""}</span><i class="ab-chevron" aria-hidden="true"></i></button><div class="ab-verset" hidden></div></li>`;
const contenu=n=>{const k=enfants(n.r).length;
 return`<p class="ab-ar" lang="ar">${arabe(n)}</p><p class="ab-fr" lang="fr">${francais(n)}</p>${lien(n)}`+
 (k?"":`<p class="ab-question">${deux("Qu’est-ce que ce verset veut changer en moi&nbsp;?","ماذا تريد هذه الآية أن تغيّر فيّ؟")}</p>`)+
 `<div class="ab-actions">${k?`<button type="button" class="ab-suite" data-va="${n.r}">${deux(`Continuer · ${k} versets`,`متابعة · ${k.toLocaleString("ar-EG")} آيات`)}</button>`:""}${boutonEtoile(n)}${lireSourate(n)}</div>`};
const basculer=(li,ouvrir)=>{
 const b=li.querySelector(".ab-ligne"),d=li.querySelector(".ab-verset"),n=P.get(li.dataset.r);
 ouvrir??=b.getAttribute("aria-expanded")!=="true";
 if(ouvrir&&!d.firstChild)d.innerHTML=contenu(n);
 b.setAttribute("aria-expanded",String(ouvrir));d.hidden=!ouvrir;
};

function montrer(r,ouvrir=""){
 const n=P.get(r),k=enfants(r);
 $("ab-fil").hidden=!r;$("ab-fil").setAttribute("aria-label",CoranUI.lib("Chemin depuis la basmala","المسار من البسملة"));
 $("ab-fil").firstElementChild.innerHTML=["",...route(r)].map(x=>`<li><button type="button" data-va="${x}"${x===r?' aria-current="page"':""}>${x?esc(AR?sourates.get(P.get(x).s).ar:sourates.get(P.get(x).s).fr)+" "+bornes(P.get(x)):CoranUI.lib("Basmala","البسملة")}</button></li>`).join("");
 $("ab-vue").innerHTML=`<article class="ab-ici">`+(r
  ?`<p class="ab-nom">${nom(n)} · ${numero(n)}</p><p class="ab-ar" lang="ar">${arabe(n)}</p><p class="ab-fr" lang="fr">${francais(n)}</p><div class="ab-actions">${boutonEtoile(n)}${lireSourate(n)}</div>`
  :`<p class="ab-ar" lang="ar">${BASMALA.ar}</p><p class="ab-fr" lang="fr">${BASMALA.fr}</p>`)
  +`</article><h2>${deux("Des versets qui l’éclairent","آيات تنيرها")}</h2><ul class="ab-liste">${k.map(ligne).join("")}</ul><p class="ab-note">${deux("Touche une sourate pour voir le verset, touche encore pour le fermer. En doré : les mots de même famille que dans le verset du dessus. Rapprochements choisis à la main, sans tafsîr.","المس السورة لرؤية الآية، والمسها ثانية لإغلاقها. بالذهبي: كلمات من جذر مشترك مع الآية السابقة. روابط مختارة يدويًا، وليست تفسيرًا.")}</p>`;
 listes(!r);venu=r;
 const fil=$("ab-fil").firstElementChild;fil.lastElementChild.scrollIntoView({inline:"end",block:"nearest"});
 scrollTo(0,0);
 const li=ouvrir&&$("ab-vue").querySelector(`[data-r="${ouvrir}"]`);
 if(li){basculer(li,true);li.scrollIntoView({block:"center"})}
}
function listes(visible){
 const z=$("ab-listes"),L=favoris(),E=D.passages.filter(n=>etoile(n,L));z.hidden=!visible;if(!visible)return;
 z.innerHTML=(E.length?`<h2>${deux("Mes versets étoilés","آياتي المفضلة")}</h2><ul class="ab-liste">${E.map(ligne).join("")}</ul><button type="button" id="ab-copier">${deux("Copier ma liste","نسخ قائمتي")}</button>`:"")
 +`<details><summary>${deux("Reprendre une liste copiée","استعادة قائمة منسوخة")}</summary><textarea id="ab-texte" aria-label="${CoranUI.lib("Liste de versets à étoiler","قائمة الآيات")}" placeholder="96:1&#10;15:49"></textarea><button type="button" id="ab-reprendre">${deux("Étoiler ces versets","إضافة إلى المفضلة")}</button><p class="ab-note" id="ab-bilan" role="status"></p></details>`;
}
const aller=r=>{const h=r?"#v"+r.replace(":","-"):"#basmala";if(location.hash===h)montrer(r);else location.hash=h};
// #v27-30 : le passage s’il a des versets, sinon son parent, avec le passage déplié.
function suivre(){
 const x=/^#v(\d+)-(\d+)/.exec(location.hash),n=x&&V.get(x[1]+":"+x[2]);
 const r=!n?"":enfants(n.r).length?n.r:n.p,avant=venu;
 montrer(r,n&&r!==n.r?n.r:avant&&avant!==r&&P.get(avant).p===r?avant:"");
}
const majEtoiles=n=>{const on=etoile(n);
 document.querySelectorAll(`li[data-r="${n.r}"] .ab-marque`).forEach(m=>{m.innerHTML=on?CoranUI.favoris(true):""});
 document.querySelectorAll(`[data-etoile="${n.r}"]`).forEach(b=>{b.outerHTML=boutonEtoile(n)})};
document.addEventListener("click",e=>{
 const b=e.target.closest(".arbre button");if(!b||!D)return;
 if(b.classList.contains("ab-ligne"))return basculer(b.closest("li"));
 if(b.dataset.va!==undefined)return aller(b.dataset.va);
 if(b.dataset.etoile){const n=P.get(b.dataset.etoile),r=n.r,z=b.closest("li,article");
  etoiler(n,!etoile(n));majEtoiles(n);z?.querySelector(`[data-etoile="${r}"]`)?.focus({preventScroll:true});return}
 const t=$("ab-texte"),dit=(f,a)=>{$("ab-bilan").textContent=CoranUI.lib(f,a)};
 if(b.id==="ab-copier"){
  const L=favoris(),texte=D.passages.filter(n=>etoile(n,L)).map(n=>n.r+" "+sourates.get(n.s).fr).join("\n");
  const secours=()=>{t.closest("details").open=true;t.value=texte;t.focus();t.select()};
  try{navigator.clipboard.writeText(texte).then(()=>{b.textContent=CoranUI.lib("Liste copiée","تم النسخ")},secours)}catch{secours()}
 }
 if(b.id==="ab-reprendre"){
  // Une référence en début de ligne, suivie ou non d’un texte.
  const refs=[...t.value.matchAll(/^\s*(\d{1,3}):(\d{1,3})(?:[-–](\d{1,3}))?/gm)],E=new Set;
  for(const [,s,a,z=a] of refs)for(let i=+a;i<=Math.min(+z,+a+300);i++){const n=V.get(s+":"+i);if(n)E.add(n)}
  let k=0;for(const n of [...E].reverse())if(etoiler(n,true))k++;
  if(k){const texte=t.value;listes(true);$("ab-texte").value=texte;$("ab-texte").closest("details").open=true}
  k?dit(k>1?`${k} passages étoilés.`:"1 passage étoilé.","تمت الإضافة: "+chiffres(k)):dit("Aucun verset de l’Atlas trouvé dans ce texte.","لم يُعثر على آيات.");
 }
});
addEventListener("hashchange",()=>{if(D)suivre()});
fetch("arbre/basmala.json").then(r=>{if(!r.ok)throw Error("Atlas");return r.json()}).then(d=>{
 D=d;
 for(const n of d.passages){n.s=+n.r.split(":")[0];n.racines=new Set(n.v.flatMap(v=>v.w).filter(Boolean));P.set(n.r,n);for(const v of n.v)V.set(n.s+":"+v.n,n)}
 suivre();
}).catch(()=>{$("ab-vue").innerHTML=`<p role="alert">${deux("Les versets n’ont pas pu s’ouvrir. Recharge la page pour réessayer.","تعذّر فتح الآيات. أعد تحميل الصفحة.")}</p>`});
}
