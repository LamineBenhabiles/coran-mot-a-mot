// Les collections restent indépendantes du cœur. Une seule copie par verset classé.
(() => {
 if(window.Classement)return;
 const cle="collections-versets", langue=(fr,ar)=>document.documentElement.dataset.langue==="ar"?ar:fr;
 const lire=()=>{let data;try{data=JSON.parse(localStorage.getItem(cle))}catch{}
 if(data&&Array.isArray(data.groupes)&&data.textes)return data;
 return {
  groupes:[["doua","Mes invocations","أدعيتي"],["paix","Réconfort","الطمأنينة"],["sabr","Patience","الصبر"]].map(([id,nom,ar])=>({id,nom,ar,ids:[]})),textes:{}
 };
 };
 const nom=g=>langue(g.nom,g.ar||g.nom);
 const css=document.createElement("style");
 css.textContent=`
 #coeur,[data-favori-verset],[data-coeur],.favori-extrait{-webkit-touch-callout:none;user-select:none;-webkit-user-select:none;touch-action:manipulation}
 html:has(#classer[open]){overflow:hidden}
 #classer{box-sizing:border-box;position:fixed;inset:auto 0 0;margin:auto;width:min(100%,620px);max-width:100%;max-height:88dvh;padding:18px 18px calc(18px + env(safe-area-inset-bottom));background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:22px 22px 0 0;font:15px/1.45 Literata,serif}
 #classer::backdrop{background:#0009}
 #classer h2{font:600 19px Literata,serif;color:var(--red);margin:0 0 12px}
 #classer label{display:flex;align-items:center;gap:14px;min-height:48px;overflow-wrap:anywhere;border-bottom:1px solid var(--line)}
 #classer input{accent-color:var(--red);font:inherit;color:inherit}
 #classer input[type=checkbox]{width:21px;height:21px;flex:none}
 #classer input[type=text]{width:100%;box-sizing:border-box;background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:12px;font-size:16px;margin:14px 0 4px}
 #classer footer{display:flex;gap:10px;margin-top:12px}
 #classer button{flex:1;min-height:44px;color:var(--red);border:1px solid var(--line);font:600 14px Literata,serif;border-radius:12px;background:none}
 #classer button[type=submit]{background:var(--red);color:var(--card)}
 #classer [role=alert]{color:var(--red);font-size:14px}`;
 document.head.append(css);
 function ouvrir(f=null){
  if(document.getElementById("classer"))return;
  const donnees=lire(),id=f&&f.s+":"+f.v;
  const d=document.createElement("dialog");
  d.id="classer";d.setAttribute("aria-labelledby","classer-titre");
  const lib=langue("Nouvelle collection","مجموعة جديدة");
  d.innerHTML=`<form><h2 id="classer-titre">${f?langue("Classer le verset","تصنيف الآية")+" · "+Number(f.s)+":"+Number(f.v):lib}</h2>
  <div></div><input type="text" maxlength="60" placeholder="${lib}" aria-label="${lib}" autocomplete="off">
  <div role="alert"></div><footer><button type="button">${langue("Annuler","إلغاء")}</button><button type="submit">${f?langue("Enregistrer","حفظ"):langue("Créer","إنشاء")}</button></footer></form>`;
  const champ=d.querySelector("input"),erreur=d.querySelector("[role=alert]");
  if(f)for(const g of donnees.groupes){
   const label=document.createElement("label"),caseChoix=document.createElement("input");
   caseChoix.type="checkbox";caseChoix.value=g.id;caseChoix.checked=g.ids.includes(id);
   label.append(caseChoix,nom(g));d.querySelector("div").append(label);
  }
  d.querySelector("button").onclick=()=>d.close();
  d.onclose=()=>{d.remove();document.dispatchEvent(new Event("fin-fiche"))};
  d.querySelector("form").onsubmit=e=>{
   e.preventDefault();
   const titre=champ.value.trim(),choix=new Set([...d.querySelectorAll(":checked")].map(c=>c.value));
   if(!f&&!titre){champ.focus();return}
   const data=lire();
   if(titre){
    if(data.groupes.some(g=>[g.nom,g.ar].some(v=>v&&v.localeCompare(titre,"fr",{sensitivity:"accent"})===0))){
     erreur.textContent=langue("Ce nom existe déjà.","هذا الاسم موجود بالفعل");champ.focus();return;
    }
    const uid="c"+Date.now();
    data.groupes.push({id:uid,nom:titre,ids:[]});choix.add(uid);
   }
   if(f){
    for(const g of data.groupes){
     if(choix.has(g.id)){if(!g.ids.includes(id))g.ids.unshift(id)}
     else if(donnees.groupes.some(x=>x.id===g.id))g.ids=g.ids.filter(k=>k!==id);
    }
    if(data.groupes.some(g=>g.ids.includes(id)))data.textes[id]={s:f.s,v:f.v,a:f.a,fr:f.fr};
    else delete data.textes[id];
   }
   try{localStorage.setItem(cle,JSON.stringify(data))}
   catch{erreur.textContent=langue("Enregistrement impossible sur cet appareil.","تعذر الحفظ على هذا الجهاز");return}
   d.close();document.dispatchEvent(new Event("classement-modifie"));
  };
  document.body.append(d);d.showModal();if(!f)champ.focus();
 }
 function extrait(c){
  const texte=sel=>c.querySelector(sel).dataset.complet||c.querySelector(sel).textContent;
  return {s:+c.dataset.s,v:+c.dataset.v,a:texte(".a"),fr:texte(".f")};
 }
 const cible="#coeur,[data-favori-verset],[data-coeur],.favori-extrait";
 let timer,appui,bloque;
 function finir(){clearTimeout(timer);appui=null}
 window.addEventListener("pointerdown",e=>{
  finir();bloque=null;
  const b=e.target.closest(cible);
  if(!b||!e.isPrimary||e.button!==0)return;
  appui=e;
  timer=setTimeout(()=>{
   if(!b.isConnected)return;
   bloque=b;
   if(b.id==="coeur"||b.matches("[data-favori-verset]"))document.getElementById("coeur").dispatchEvent(new Event("classer-verset"));
   else ouvrir(extrait(b.closest(".fv,.vs")));
  },550);
 },true);
 window.addEventListener("pointermove",e=>{if(appui&&Math.hypot(e.clientX-appui.clientX,e.clientY-appui.clientY)>12)finir()},true);
 for(const ev of ["pointerup","pointercancel"])window.addEventListener(ev,finir,true);
 window.addEventListener("blur",finir);
 window.addEventListener("contextmenu",e=>{if(e.target.closest(cible))e.preventDefault()},true);
 window.addEventListener("click",e=>{
  if(bloque&&bloque.contains(e.target)&&e.detail!==0){e.preventDefault();e.stopImmediatePropagation();bloque=null}
 },true);
 window.Classement={lire,nom,ouvrir,extrait,cle,langue};
})();
