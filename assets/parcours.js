// Parcours commun aux favoris et aux sous-thèmes.
(() => {
 const lire=(k,d=null)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
 const sauver=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
 const parametre=cle=>{try{return localStorage.getItem(cle)}catch{return null}};
 const lib=(fr,ar)=>document.documentElement.dataset.langue==="ar"?ar:fr;
 const css=document.createElement("style");
 css.textContent=`
 .parcours-bar{display:flex;align-items:center;gap:4px;margin:6px 0 10px;direction:ltr;color:var(--mut);flex-wrap:wrap}
 .parcours-bar button{background:transparent;border:0;border-radius:10px;font:13px Literata,serif;color:inherit;cursor:pointer;min-height:42px;padding:0 9px}
 .parcours-bar button:disabled{opacity:.35;cursor:default}
 .parcours-bar .modes{display:flex;border-radius:12px;border:1px solid var(--line);background:var(--card);padding:2px;margin-right:auto}
 .parcours-bar .modes button{min-height:37px}
 .parcours-bar [aria-pressed=true]{color:var(--card);background:var(--red)}
 .parcours-bar .fleche,.parcours-bar .auto{font:25px Georgia,serif;color:var(--red);min-width:36px;padding:0 5px}
 .parcours-bar .auto{font-size:17px}
 .parcours-bar output{font:600 13px Literata,serif;font-variant-numeric:tabular-nums;color:var(--ink)}
 .parcours-bar [hidden],.parcours-bar[hidden],.parcours-suite[hidden]{display:none!important}
 .parcours-cartes{touch-action:pan-y;scroll-margin-top:100px}
 .parcours-cartes .contenu-biface{display:grid;align-items:center;min-height:0;flex:1 1 0;overflow:auto;padding-block:6px;scrollbar-width:thin}
 .parcours-cartes .contenu-biface>.f{font-size:16px;line-height:1.65;color:var(--ink)}
 .parcours-cartes .a{text-align:center}
 .parcours-cartes .contenu-biface{grid-template-columns:minmax(0,1fr)}
 .parcours-cartes :is(.fv,.vs.vc){box-sizing:border-box;display:flex;flex-direction:column;height:clamp(205px,calc(100vh - var(--reserve,330px)),850px);height:clamp(205px,calc(100svh - var(--reserve,330px)),850px);overflow:auto}
 .parcours-cartes :is(.fv,.vs.vc)>:not(.contenu-biface){flex:none}
 .parcours-cartes .contenu-biface{grid-template-rows:minmax(min-content,1fr);align-items:safe center}
 .parcours-cartes .contenu-biface>.a,.parcours-cartes .contenu-biface>.f{overflow-wrap:anywhere}
 .parcours-cartes .contenu-biface>.f{padding-inline:2px}
 .thc .parcours-cartes{--reserve:calc(337px + env(safe-area-inset-top) + env(safe-area-inset-bottom))}
 .parcours-cartes .vs .hd .ouvrir-extrait{gap:4px}
 .thc .tt h3:focus{outline:none}
 .parcours-bar .auto svg{vertical-align:middle}
 .parcours-cartes .vs .a,.parcours-cartes .fv .a{line-height:2.12}
 .parcours-bar:has(.auto:not([hidden])){flex-wrap:nowrap}
 .parcours-bar .modes button{white-space:nowrap}
 .parcours-bar output{white-space:nowrap}
 @media(max-width:360px){.thc .parcours-bar button{font-size:12px;padding:0 4px}.thc .parcours-bar .fleche{font-size:23px;min-width:24px}.thc .parcours-bar output{font-size:11px}}
 .contenu-biface button.mot-extrait{display:inline;background:none;border:none;padding:0;margin:0;font:inherit;color:inherit;cursor:pointer;direction:rtl;vertical-align:baseline}
 .mot-extrait:focus-visible,.mot-extrait:active{outline:1px solid var(--red);border-radius:5px}
 .vs button.favori-extrait{border:0;background:none;color:var(--red);font-size:25px;min-width:42px;height:42px;cursor:pointer}
 .vs button.favori-extrait[aria-pressed=true]{color:#e0245e}
 .vs .hd:has(.favori-extrait){display:grid!important;grid-template-columns:minmax(0,1fr) 42px 42px;align-items:center;gap:0 4px}
 .vs .hd:has(.favori-extrait) .nom-sourate-ar{grid-column:2/4;grid-row:1;justify-self:end;max-width:100%;white-space:normal}
 .vs .hd:has(.favori-extrait) .ouvrir-extrait{grid-column:1;grid-row:1/3}
 .vs .hd:has(.favori-extrait) .tourner-extrait{grid-column:2;grid-row:2}
 .vs .hd:has(.favori-extrait) .favori-extrait{grid-column:3;grid-row:2}
 .vs .hd .ouvrir-extrait{min-width:95px}
 .vs .hd .nom-sourate-ar{margin-left:auto}
 .parcours-suite{display:block;margin:8px auto;color:var(--red);border:1px solid var(--line);background:var(--card);font:inherit;border-radius:20px;padding:10px 16px}
 #fiche-extrait{box-sizing:border-box;max-width:620px;width:100%;max-height:80dvh;overflow:auto;position:fixed;inset:auto 0 0;margin:auto;padding:22px 20px calc(25px + env(safe-area-inset-bottom));border:1px solid var(--line);border-radius:22px 22px 0 0;background:var(--card);color:var(--ink);text-align:center;font:16px/1.55 Literata,serif}
 #fiche-extrait::backdrop{background:#0009}
 #fiche-extrait button{position:absolute;right:8px;top:8px;color:var(--mut);background:none;border:none;font-size:28px;width:44px;height:44px}
 #fiche-extrait strong{display:block;color:var(--red);font:38px/1.9 "Amiri Quran",Amiri,serif}
 #fiche-extrait small{color:var(--mut)}
 #fiche-extrait p{margin:8px 0}
 #fiche-extrait [lang=ar]:not(strong){font:23px Amiri,serif}
 html:has(#fiche-extrait[open]){overflow:hidden}
 @media(max-width:365px){.parcours-bar{gap:1px}.parcours-bar button{padding:0 6px}.parcours-bar .fleche,.parcours-bar .auto{min-width:30px}.parcours-bar output{font-size:12px}}
 `;
 document.head.append(css);
 const cache=new Map();
 function synchroniser(){
  const selection=new Set(lire("favoris",[]).map(f=>f.s+":"+f.v));
  document.querySelectorAll(".favori-extrait").forEach(b=>{
   const c=b.closest(".vs");coeur(b,selection.has(c.dataset.s+":"+c.dataset.v));
  });
 }
 addEventListener("pageshow",synchroniser);
 addEventListener("storage",e=>{if(e.key==="favoris")synchroniser()});
 async function dictionnaire(s){
  if(cache.has(s))return cache.get(s);
  const r=await fetch(SOURATES.find(a=>a.n===s).page);
  if(!r.ok)throw Error();
  // Ne lire que les données JSON de la sourate sans exécuter son lecteur.
  const json=(await r.text()).match(/\bconst\s+D\s*=\s*(\[[^\n]*\])\s*;/);
  if(!json)throw Error();
  const donnees=JSON.parse(json[1]);
  if(cache.size>=3)cache.delete(cache.keys().next().value);
  cache.set(s,donnees);
  return donnees;
 }
 async function fiche(b){
  if(document.getElementById("fiche-extrait"))return;
  const {s,v}=b.closest("[data-s][data-v]").dataset;
  const d=document.createElement("dialog");
  d.id="fiche-extrait";d.setAttribute("aria-label",lib("Signification du mot","معنى الكلمة"));
  d.innerHTML='<button type="button">×</button><strong lang="ar" dir="rtl"></strong><section aria-live="polite">…</section>';
  d.querySelector("button").ariaLabel=lib("Fermer","إغلاق");
  d.querySelector("strong").textContent=b.textContent;
  d.onclick=()=>d.close();
  d.onclose=()=>{d.remove();document.dispatchEvent(new Event("fin-fiche"))};
  document.body.append(d);d.showModal();
  const zone=d.querySelector("section");
  try{
   const mots=(await dictionnaire(+s)).find(x=>x.n===+v).w;
   if(!d.open)return;
   const i=+b.dataset.mot,w=mots[i];
   const cle=t=>t.normalize().replace(/[^\p{L}]/gu,"");
   if(!w||cle(w.a)!==cle(b.textContent))throw Error();
   zone.replaceChildren();
   for(const [balise,texte] of [["small",w.t],["b",w.f],["p",w.r?[...w.r].join(" "):""],["p",w.s],["p",w.m]]){
    if(!texte)continue;
    const el=document.createElement(balise);el.style.display="block";el.textContent=texte;
    if(texte===w.m||balise==="p"&&texte!==w.s){el.lang="ar";el.dir="rtl"}
    zone.append(el);
   }
   if(w.f)lecture.consulterMot(+s,+v,i,w.a,w.f);
  }catch{zone.textContent=lib("Définition indisponible pour le moment.","المعنى غير متاح حاليًا")}
 }
 function favoris(b){
  const carte=b.closest(".vs"),s=+carte.dataset.s,v=+carte.dataset.v;
  const liste=lire("favoris",[]),i=liste.findIndex(f=>f.s===s&&f.v===v);
  if(i===-1)liste.unshift({s,v,a:carte.querySelector(".a").textContent,fr:carte.querySelector(".f").textContent,t:Date.now()});
  else liste.splice(i,1);
  if(sauver("favoris",liste))coeur(b,i===-1);
 }
 function coeur(b,on){
  b.setAttribute("aria-pressed",on);b.textContent=on?"♥":"♡";
  b.ariaLabel=on?lib("Retirer des favoris","إزالة من المفضلة"):lib("Ajouter aux favoris","إضافة إلى المفضلة");
 }
 document.addEventListener("click",e=>{
  const b=e.target.closest(".mot-extrait,.favori-extrait");
  if(!b)return;
  e.stopPropagation();
  if(b.matches(".mot-extrait"))fiche(b);else favoris(b);
 },true);
 function mots(html,echapper){
  let i=0;
  return html.map(m=>{
   const txt=echapper(m);
   return /\p{L}/u.test(m)?'<button type="button" class="mot-extrait" data-mot="'+i+++'">'+txt+'</button>':txt;
  });
 }
 function rythme(){
  if(parametre("defilement-mode")==="rapide")return .4;
  const mesures=lire("defilement-mesures",[]).filter(n=>n>=.2&&n<=2).slice(-10);
  return (mesures.reduce((a,b)=>a+b,0)+Math.max(0,5-mesures.length)*.6)/Math.max(5,mesures.length)+Math.min(1,Math.max(0,+lire("defilement-marge",0)||0));
 }
 function parcours(zone,{nom,items,identifiant,dessiner,versets=false,position=nom,signal,commun=null}){
  const controle=new AbortController(), vie=controle.signal;
  const arreter=()=>controle.abort();
  if(signal)signal.addEventListener("abort",arreter,{once:true});
  const bar=document.createElement("div"),suite=document.createElement("button");
  bar.className="parcours-bar";
  bar.innerHTML=`<div class="modes"><button>${lib("Cartes","بطاقات")}</button><button>${lib("Liste","قائمة")}</button></div><button class="auto" hidden></button><button class="fleche" aria-label="${lib("Précédent","السابق")}">‹</button><output aria-live="polite"></output><button class="fleche" aria-label="${lib("Suivant","التالي")}">›</button>`;
  zone.before(bar);zone.after(suite);suite.className="parcours-suite";suite.textContent=lib("Voir plus","المزيد");
  const [cartes,liste,auto,avant,apres]=bar.querySelectorAll("button");
  const mode=commun?"vue-favoris":"vue-"+nom,cle="position-"+position;
  const sauvee=lire(cle);let unique=lire(mode,commun?lire("vue-favoris-versets",lire("vue-favoris-sourates","cartes")):"cartes")!=="liste",index=Math.max(0,items.findIndex(x=>identifiant(x)===sauvee)),k=0;
  let lectureAuto=versets&&parametre("defilement-adaptatif")==="oui",timer,visible=false,animation;
  function pauseTimer(){clearTimeout(timer);cancelAnimationFrame(animation)}
  const observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting&&e.intersectionRatio>=.6;programmer()},{threshold:[0,.6]});
  function programmer(){
   pauseTimer();
   if(!unique||!versets||!items.length||vie.aborted)return;
   const contenu=zone.querySelector(".contenu-biface"),fin=index===items.length-1;
   const pause=!lectureAuto||contenu?.dataset.face!=="ar"||document.hidden||!visible||document.querySelector("dialog[open],.reg[open]");
   auto.innerHTML='<svg width="19" height="19" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="'+(fin?"M4 4h12v12H4z":pause?"M5 2L18 10L5 18Z":"M4 3h4v14H4zM12 3h4v14h-4z")+'"/></svg>';auto.disabled=fin;
   auto.ariaLabel=fin?lib("Dernier verset","الآية الأخيرة"):pause?lib("Reprendre le défilement en arabe","متابعة القراءة"):lib("Suspendre le défilement","إيقاف مؤقت");
   if(pause||fin)return;
   const duree=1000*Math.max(2,1+zone.querySelectorAll(".mot-extrait").length*rythme());
   const depart=performance.now(),y=contenu.scrollTop,delta=contenu.scrollHeight-contenu.clientHeight-y;
   if(delta>1){
    const suivre=maintenant=>{
     const progression=Math.min(1,Math.max(0,(maintenant-depart)/duree-.1)/.8);
     contenu.scrollTop=y+delta*progression;
     if(progression<1)animation=requestAnimationFrame(suivre);
    };
    animation=requestAnimationFrame(suivre);
   }
   timer=setTimeout(()=>avancer(1),duree);
  }
  function ajouter(){
   const fin=unique?index+1:Math.min(k+40,items.length);
   const debut=unique?index:k;
   dessiner(items.slice(debut,fin),debut);
   k=fin;suite.hidden=unique||k>=items.length;
   if(versets){
    const fav=new Set(lire("favoris",[]).map(f=>f.s+":"+f.v));
    zone.querySelectorAll(".favori-extrait:not([aria-pressed])").forEach(b=>{
     const c=b.closest(".vs");coeur(b,fav.has(c.dataset.s+":"+c.dataset.v));
    });
   }
  }
  function afficher(){
   pauseTimer();zone.replaceChildren();k=0;bar.hidden=suite.hidden=!items.length;
   if(!items.length)return;
   zone.classList.toggle("parcours-cartes",unique);
   cartes.setAttribute("aria-pressed",unique);liste.setAttribute("aria-pressed",!unique);
   auto.hidden=!unique||!versets||items.length<2;
   avant.hidden=apres.hidden=!unique;avant.disabled=!index;apres.disabled=index===items.length-1;
   bar.querySelector("output").textContent=(unique?(index+1)+" / ":"")+items.length;
   ajouter();programmer();
  }
  function avancer(n){
   if(!unique||index+n<0||index+n>=items.length)return;
   index+=n;sauver(cle,identifiant(items[index]));afficher();
   if(bar.getBoundingClientRect().top<0)bar.scrollIntoView({block:"center",behavior:"instant"});
  }
  if(commun){
   bar.querySelector(".modes").remove();
   commun.parentElement.querySelector(versets?"#titre-versets":"#titre-sourates").append(bar);
   const options=commun.querySelectorAll("button");
   function appliquer(valeur){
    unique=valeur==="cartes";
    options.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.mode===valeur)));
   }
   appliquer(unique?"cartes":"liste");
   commun.addEventListener("click",e=>{
    const choix=e.target.closest("[data-mode]");if(!choix)return;
    appliquer(choix.dataset.mode);sauver(mode,choix.dataset.mode);afficher();
   },{signal:vie});
  }else{
   cartes.onclick=()=>{unique=true;sauver(mode,"cartes");afficher()};
   liste.onclick=()=>{unique=false;sauver(mode,"liste");afficher()};
  }
  avant.onclick=()=>avancer(-1);apres.onclick=()=>avancer(1);
  auto.onclick=()=>{
   const contenu=zone.querySelector(".contenu-biface");
   if(contenu?.dataset.face==="fr"){lectureAuto=true;zone.querySelector(".tourner-extrait").click()}
   else lectureAuto=!lectureAuto;
   programmer();
  };
  suite.onclick=ajouter;
  const pagination=new IntersectionObserver(([e])=>{if(!vie.aborted&&e.isIntersecting&&!suite.hidden)ajouter()},{rootMargin:"600px"});
  pagination.observe(suite);
  // Les gestes sont installés sur la zone stable, même lors des changements de carte.
  navigationCarte(zone,avancer,()=>unique);
  if(versets){
   const faces=new MutationObserver(changements=>{
    for(const changement of changements)changement.target.scrollTop=0;
   });
   faces.observe(zone,{attributes:true,attributeFilter:["data-face"],subtree:true});
   vie.addEventListener("abort",()=>faces.disconnect());
   observer.observe(zone);
   if(commun){
    const ajuster=()=>{
     if(!zone.isConnected)return;
     const haut=zone.getBoundingClientRect().top+window.scrollY;
     const bas=document.querySelector(".raccourcis-accueil")?.offsetHeight||64;
     zone.style.setProperty("--reserve",Math.ceil(haut+bas+10)+"px");
    };
    const dimensions=new ResizeObserver(ajuster);
    dimensions.observe(zone.closest("main"));
    addEventListener("resize",ajuster,{signal:vie});
    vie.addEventListener("abort",()=>dimensions.disconnect());
    requestAnimationFrame(ajuster);
   }
   for(const ev of ["visibilitychange","fin-fiche","click","toggle"])document.addEventListener(ev,()=>queueMicrotask(programmer),{capture:true,signal:vie});
   window.addEventListener("pageshow",programmer,{signal:vie});
   zone.addEventListener("touchstart",pauseTimer,{passive:true,signal:vie});
   for(const ev of ["touchend","touchcancel"])zone.addEventListener(ev,programmer,{passive:true,signal:vie});
  }
  vie.addEventListener("abort",()=>{observer.disconnect();pagination.disconnect();pauseTimer();bar.remove();suite.remove();signal?.removeEventListener("abort",arreter)});
  afficher();
  return arreter;
 }
 window.Parcours={parcours,mots};
})();
