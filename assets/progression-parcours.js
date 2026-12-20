/* Progression discrète d’un parcours (Al-Fâtiha, Fil d’or) : calculée à partir des versets déjà lus sur le site (clé « lus »). */
self.ProgParcours=(()=>{
 const V=[0],OFF=[0];(self.SOURATES||[]).slice().sort((a,b)=>a.n-b.n).forEach(s=>{V[s.n]=s.versets});
 for(let n=1;n<V.length;n++)OFF[n]=OFF[n-1]+(V[n-1]||0);
 const L=()=>{try{return localStorage.getItem("lus")||""}catch{return""}};
 const lus=(l,n)=>{const a=OFF[n],b=a+(V[n]||0);let c=0;for(let i=a;i<b&&i<l.length;i++)if(l.charCodeAt(i)===49)c++;return c};
 const ar=()=>document.documentElement.dataset.langue==="ar";
 const compteS=(l,ns)=>ns.filter(n=>V[n]&&lus(l,n)===V[n]).length;
 // Indicateur passif : le suivi n'est pas une commande de lecture.
 function suivi(el,ns){
  const l=L();let tot=0,lu=0;for(const n of ns){tot+=V[n]||0;lu+=lus(l,n)}
  const finies=compteS(l,ns),p=tot?Math.floor(lu*100/tot):0;
  const lib=ar()?finies+"/"+ns.length+" سورة مقروءة":finies+"/"+ns.length+" sourates lues";
  el.replaceChildren();
  const texte=document.createElement("span");texte.className="fo-suivi-texte";texte.textContent=lib;
  const pct=document.createElement("span");pct.className="fo-suivi-pct";pct.textContent=p+" %";
  const barre=document.createElement("span");barre.className="fo-suivi-barre";barre.setAttribute("aria-hidden","true");
  const remplissage=document.createElement("i");remplissage.style.width=(tot?lu*100/tot:0)+"%";barre.append(remplissage);
  el.append(texte,pct,barre);el.dataset.progression=p;
 }
 // Pastille de la sourate remplie quand tous ses versets sont lus.
 function points(racine){const l=L();racine.querySelectorAll(".fo-sourate").forEach(a=>{const n=Number(a.dataset.n||a.querySelector(".fo-info")?.textContent.match(/\d+/)?.[0]);const pt=a.querySelector(".fo-point");if(!pt||!V[n])return;const c=lus(l,n),fini=c===V[n];pt.classList.toggle("lu",fini);pt.classList.toggle("en-cours",c>0&&!fini);a.dataset.lecture=fini?"lue":c?"en-cours":"non-lue";const statut=ar()?(fini?"مقروءة":c?c+"/"+V[n]+" آية":"غير مقروءة"):(fini?"Sourate lue":c?c+"/"+V[n]+" versets lus":"Sourate non lue");let sr=a.querySelector(".fo-statut");if(!sr){sr=document.createElement("span");sr.className="fo-statut";a.append(sr)}sr.textContent=statut;pt.title=statut;})}
 // Groupes repliables : seul le groupe en cours (première sourate non lue) est ouvert au chargement.
 function ouvrirG(g,o){g.classList.toggle("ouvert",o);const b=g.querySelector(":scope>.fo-gbar");if(b)b.setAttribute("aria-expanded",String(o));const c=g.querySelector(":scope>.fo-gcorps");if(c)c.hidden=!o}
 function groupes(liste){
  if(!liste)return;const gs=[...liste.querySelectorAll("li.fo-groupe")];if(!gs.length)return;
  gs.forEach(g=>{
   if(!g.dataset.pli){
    const head=g.querySelector(":scope>.fo-groupe-tete");if(!head)return;
    const tg=document.createElement("button");tg.type="button";tg.className="fo-gbar";
    const tit=head.querySelector(".fo-titres");if(tit)tg.append(tit);head.remove();
    const info=document.createElement("small");info.className="fo-ginfo";
    const ic=document.createElement("span");ic.className="fo-gic";ic.textContent="▾";ic.setAttribute("aria-hidden","true");
    tg.append(info,ic);
    const corps=document.createElement("div");corps.className="fo-gcorps";
    while(g.firstChild)corps.append(g.firstChild);
    g.append(tg,corps);g.dataset.pli="1";
    tg.onclick=()=>ouvrirG(g,!g.classList.contains("ouvert"));
   }
   const n=g.querySelectorAll(".fo-sourate").length,l=g.querySelectorAll(".fo-point.lu").length,info=g.querySelector(".fo-ginfo");
   if(info)info.textContent=(ar()?n+" سورة":n+(n>1?" sourates":" sourate"))+(l?" · "+(l>=n?"✓":ar()?l+"/"+n+" مقروءة":l+"/"+n+(l>1?" lues":" lue")):"");
   g.classList.toggle("fini",n>0&&l>=n);
  });
  const cible=gs.find(g=>g.querySelector(".fo-point:not(.lu)"))||gs[0];
  const precedente=liste.dataset.groupeCourant;
  const courante=String(gs.indexOf(cible));
  if(!liste.dataset.pliInit){liste.dataset.pliInit="1";gs.forEach(g=>ouvrirG(g,g===cible))}
  else if(precedente!==courante){const ancien=gs[Number(precedente)];if(ancien&&ancien.classList.contains("fini"))ouvrirG(ancien,false);ouvrirG(cible,true)}
  liste.dataset.groupeCourant=courante;
 }
 return {suivi,points,groupes};
})();
