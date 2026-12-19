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
 return {bouton,points,ouvrir};
})();
