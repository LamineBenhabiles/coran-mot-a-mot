// Comprendre et Enseignements d’une sourate (lecteur pas à pas), commun à l’accueil et aux pages de lecture.
// V36 (Lamine, synthèse) : ouvert depuis la page de lecture (livre et ampoule en haut de la carte du verset).
(() => {
if(self.ouvrirEtude)return;
const etudeLibelles=()=>document.documentElement.dataset.langue==="ar"?["افهم","الدروس المستفادة"]:["Comprendre","Enseignements"];
const st=document.createElement("style");st.textContent=`html:has(#study-reader[open]){overflow:hidden}
#study-reader{box-sizing:border-box;margin:auto;width:min(100%,610px);height:min(94vh,820px);height:min(94dvh,820px);max-width:none;max-height:none;padding:16px;border:1px solid var(--line);border-radius:24px;color:var(--ink);background:var(--bg);overflow:hidden;text-align:start}
#study-reader[open]{display:grid;grid-template-rows:auto 3px minmax(0,1fr) auto;gap:14px}
#study-reader::backdrop{background:#0009}
#study-reader button{font:600 15px system-ui;color:inherit;background:transparent;border:1px solid var(--line);border-radius:14px;padding:9px 14px;min-height:46px;cursor:pointer}
#study-reader .study-top,#study-reader .study-nav{display:flex;align-items:center;justify-content:space-between;gap:8px;font:600 15px system-ui}
#study-reader .study-top small{display:block;font-weight:500;margin-bottom:3px;color:var(--mut)}
#study-reader .study-close{width:46px;padding:0;font-size:24px;line-height:1;border-radius:50%}
#study-reader .study-track{background:var(--line);border-radius:4px}
#study-reader .study-track i{display:block;background:var(--red);height:3px;border-radius:4px}
#study-reader .study-card{overflow:auto;overscroll-behavior:contain;touch-action:pan-y pinch-zoom;border:1px solid var(--line);border-radius:20px;background:var(--card);padding:clamp(16px,5vw,34px);font-size:clamp(17px,2.2vw,20px);line-height:1.65;overflow-wrap:anywhere;display:flex;flex-direction:column}
#study-reader .study-content{margin-block:auto;flex:none}
#study-reader .study-content p{margin:.8em 0}
#study-reader .study-content strong,#study-reader .study-content h2{display:block;margin:0 0 .65em;font-size:1.18em;line-height:1.42;color:var(--ink)}
#study-reader .study-content small{display:block;color:var(--red);font:600 14px/1.6 system-ui;margin-bottom:12px}
#study-reader .study-content button{display:block;width:100%;margin-top:18px;color:var(--red);border-color:currentColor;line-height:1.55}
#study-reader .study-content [lang=ar],#study-reader .repere-ar{font:22px/1.7 Amiri,serif}
#study-reader .study-nav button{flex:1;min-width:0;padding-inline:4px}
#study-reader .study-nav button:last-child{background:var(--red);color:var(--card);border-color:var(--red)}
#study-reader button:disabled{opacity:.4;cursor:default}
#study-reader output{min-width:58px;text-align:center;font-size:14px;font-variant-numeric:tabular-nums}
@media(max-width:620px),(max-height:540px){#study-reader{height:100vh;height:100dvh;width:100%;border:0;border-radius:0;padding:calc(10px + env(safe-area-inset-top)) 14px calc(12px + env(safe-area-inset-bottom))}#study-reader[open]{gap:10px}}
@media(prefers-reduced-motion:no-preference){#study-reader .study-content{animation:study-in .18s ease-out}@keyframes study-in{from{opacity:.3;transform:translateY(6px)}}}`;document.head.append(st);
// Réutiliser les fiches bilingues sans déployer leurs panneaux dans la liste.
function cartesEtude(n,mode,ar){
 const source=document.createElement("template");
 source.innerHTML=n===1?`<section data-fa-panel="${mode}">${mode===0?self.filSourate(1):self.enseignementsSourate(1)}</section>`:self.ficheEtude(n);
 const panel=source.content.querySelector('[data-fa-panel="'+mode+'"]');
 const cartes=[];
 const boite=()=>document.createElement("div");
 const ajouter=(...noeuds)=>{const bloc=boite();bloc.append(...noeuds);cartes.push(bloc)};
 if(mode===1){
   for(const lecon of panel.querySelectorAll(".fa-lesson")){
     const groupe=lecon.closest("details");
     if(groupe){
       const titre=groupe.querySelector("summary").cloneNode(true);
       titre.querySelector("small")?.remove();
       const rubrique=document.createElement("small");
       rubrique.textContent=titre.textContent;
       ajouter(rubrique,lecon);
     }else ajouter(lecon);
   }
 }else if(mode===0){
   const racine=panel.children.length===1?panel.firstElementChild:panel;
   let intro=boite();
   const vider=()=>{if(intro.textContent.trim())cartes.push(intro);intro=boite()};
   for(const el of [...racine.children]){
     if(el.matches("small"))continue;
     if(el.matches(".fa-key")){vider();ajouter(el)}
     else if(el.matches("details")){
       vider();
       const resume=el.querySelector("summary"),titre=document.createElement("h2");
       titre.append(...resume.childNodes);resume.remove();
       ajouter(titre,...el.childNodes);
     }else{
       if(intro.textContent.length>330&&el.matches("p"))vider();
       intro.append(el);
     }
   }
   vider();
 }
 return cartes;
}
function ouvrirEtude(n,mode){
 const ar=document.documentElement.dataset.langue==="ar";
 const tr=(f,a)=>ar?a:f;
 const cartes=cartesEtude(n,mode,ar);
 if(!cartes.length)return;
 const d=document.createElement("dialog");
 d.id="study-reader";d.lang=tr("fr","ar");d.dir=tr("ltr","rtl");
 d.setAttribute("aria-labelledby","study-label");
 d.innerHTML=`<div class="study-top"><div id="study-label"><small></small><b></b></div><button class="study-close" type="button" aria-label="${tr("Fermer","إغلاق")}">×</button></div>
 <div class="study-track"><i></i></div>
 <div class="study-card" tabindex="0"></div>
 <div class="study-nav"><button type="button">${tr("Précédent","السابق")}</button><output dir="ltr" aria-live="polite"></output><button type="button"></button></div>`;
 const q=s=>d.querySelector(s),zone=q(".study-card"),[avant,suite]=d.querySelectorAll(".study-nav button");
 q("#study-label small").textContent=n+" · "+(self.CHAPITRES?(ar?CHAPITRES[n-1][2]:CHAPITRES[n-1][1]):(document.querySelector("#ligne .so b")?.textContent||document.title.split("·")[0].trim()));
 q("#study-label b").textContent=etudeLibelles()[mode];
 const fermer=()=>d.close();
 q(".study-close").onclick=fermer;
 d.addEventListener("close",()=>d.remove(),{once:true});
 let position=0;
 function afficher(i){
   if(i<0||i>=cartes.length)return;
   position=i;
   const bloc=cartes[i];bloc.className="study-content";
   zone.replaceChildren(bloc);zone.scrollTop=0;
   avant.disabled=i===0;
   suite.textContent=i===cartes.length-1?tr("Terminer","إنهاء"):tr("Suivant","التالي");
   q("output").textContent=(i+1)+" / "+cartes.length;
   q(".study-track i").style.width=((i+1)*100/cartes.length)+"%";
 }
 avant.onclick=()=>afficher(position-1);
 suite.onclick=()=>position===cartes.length-1?fermer():afficher(position+1);
 zone.onclick=e=>{
   const lire=e.target.closest("[data-fa-read]");
   if(lire){fermer();entrer(n,Number(lire.dataset.faRead))}
 };
 d.onkeydown=e=>{
   e.stopPropagation();
   if(["ArrowLeft","ArrowRight"].includes(e.key)){
     e.preventDefault();afficher(position+(e.key==="ArrowLeft"?1:-1));
   }
 };
 let debut=null;
 zone.addEventListener("touchstart",e=>{debut=e.touches.length===1?e.touches[0]:null},{passive:true});
 zone.addEventListener("touchcancel",()=>debut=null);
 zone.addEventListener("touchend",e=>{
   if(!debut)return;
   const fin=e.changedTouches[0],dx=fin.clientX-debut.clientX,dy=fin.clientY-debut.clientY;
   debut=null;
   if(Math.abs(dx)<55||Math.abs(dy)>.55*Math.abs(dx))return;
   if(e.cancelable)e.preventDefault();
   afficher(position+(dx>0?1:-1));
 },{passive:false});
 afficher(0);document.body.append(d);d.showModal();
}
self.cartesEtude=cartesEtude;self.ouvrirEtude=ouvrirEtude;
})();
