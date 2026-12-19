/* Progression discrète d’un parcours (Al-Fâtiha, Fil d’or) : calculée à partir des versets déjà lus sur le site (clé « lus »). */
self.ProgParcours=(()=>{
 const V=[0],OFF=[0];(self.SOURATES||[]).slice().sort((a,b)=>a.n-b.n).forEach(s=>{V[s.n]=s.versets});
 for(let n=1;n<V.length;n++)OFF[n]=OFF[n-1]+(V[n-1]||0);
 const L=()=>{try{return localStorage.getItem("lus")||""}catch{return""}};
 const lus=(l,n)=>{const a=OFF[n],b=a+(V[n]||0);let c=0;for(let i=a;i<b&&i<l.length;i++)if(l.charCodeAt(i)===49)c++;return c};
 const ar=()=>document.documentElement.dataset.langue==="ar";
 // Met à jour le bouton « Lire le parcours » : libellé, pourcentage, barre fine. Renvoie le pourcentage.
 function bouton(btn,ns){
  const l=L();let tot=0,lu=0;for(const n of ns){tot+=V[n]||0;lu+=lus(l,n)}
  let p=tot?Math.floor(lu*100/tot):0;if(lu&&!p)p=1;
  const fr=btn.querySelector(".fo-lire-txt .frx"),a=btn.querySelector(".fo-lire-txt .arx"),sm=btn.querySelector(".fo-lire-txt small");
  if(fr)fr.textContent=p>=100?"Relire le parcours":p?"Reprendre le parcours":"Lire le parcours";
  if(a)a.textContent=p>=100?"إعادة قراءة المسار":p?"متابعة المسار":"قراءة المسار";
  if(sm){if(!btn.dataset.base)btn.dataset.base=sm.textContent;sm.textContent=btn.dataset.base+(p?" · "+(p>=100?"✓":p+" %"):"")}
  let barre=btn.querySelector(".fo-lire-barre");
  if(!barre){barre=document.createElement("span");barre.className="fo-lire-barre";barre.setAttribute("aria-hidden","true");barre.append(document.createElement("i"));btn.append(barre)}
  barre.hidden=!p;barre.firstChild.style.width=p+"%";
  btn.dataset.progression=p;return p;
 }
 // Pastille de la sourate remplie quand tous ses versets sont lus.
 function points(racine){const l=L();racine.querySelectorAll(".fo-sourate").forEach(a=>{const n=Number(a.dataset.n||a.querySelector(".fo-info")?.textContent.match(/\d+/)?.[0]);const pt=a.querySelector(".fo-point");if(pt&&V[n])pt.classList.toggle("lu",lus(l,n)>=V[n])})}
 // Avant d’ouvrir : un parcours lu en entier repart du début ; sinon, sans position gardée, on reprend au premier verset non lu.
 function ouvrir(cle,btn,ns){
  try{
   if(Number(btn.dataset.progression)>=100){localStorage.removeItem("position-"+cle);return}
   if(localStorage.getItem("position-"+cle))return;
   const l=L();for(const n of ns||[])for(let v=1;v<=(V[n]||0);v++)if(l.charCodeAt(OFF[n]+v-1)!==49){if(n!==ns[0]||v>1)localStorage.setItem("position-"+cle,JSON.stringify(n+":"+v));return}
  }catch{}
 }
 // Groupes repliables : seul le groupe en cours (première sourate non lue) est ouvert au chargement.
 function ouvrirG(g,o){g.classList.toggle("ouvert",o);const b=g.querySelector(":scope>.fo-gbar");if(b)b.setAttribute("aria-expanded",String(o));const c=g.querySelector(":scope>.fo-gcorps");if(c)c.hidden=!o}
 function groupes(liste){
  if(!liste)return;const gs=[...liste.querySelectorAll("li.fo-groupe")];if(!gs.length)return;
  gs.forEach(g=>{
   if(!g.dataset.pli){
    const head=g.querySelector(":scope>.fo-groupe-tete");if(!head)return;
    const tg=document.createElement("button");tg.type="button";tg.className="fo-gbar";
    const tit=head.querySelector(".fo-titres");if(tit)tg.append(tit);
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
  if(!liste.dataset.pliInit){liste.dataset.pliInit="1";const cible=gs.find(g=>g.querySelector(".fo-point:not(.lu)"))||gs[0];gs.forEach(g=>ouvrirG(g,g===cible))}
 }
 return {bouton,points,ouvrir,groupes};
})();
