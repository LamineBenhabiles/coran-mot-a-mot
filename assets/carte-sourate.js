// Carte commune à la liste des sourates et aux favoris.
(() => {
const LIEU="MDDDDMMDDMMMDMMMMMMMMDMDMMMMMMMMDMMMMMMMMMMMMMDDDMMMMMDMDDDDDDDDDDMMMMMMMMMDMMMMMMMMMMMMMMMMMMMMMDDMMMMMMMMMMDMMMM"; // M = mecquoise, D = médinoise (classement de quran.com)
const ETF=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.85 5.9 6.45.85-4.72 4.5 1.2 6.4L12 17.1l-5.78 3.15 1.2-6.4L2.7 9.35l6.45-.85z"/></svg>`;
const KAABA=`<svg class="lieu" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8.5 12 5l9 3.5v10L12 22l-9-3.5z" fill="#1d1a17" stroke="#c9a14a" stroke-width=".8" stroke-linejoin="round"/><path d="M3 8.5 12 12l9-3.5L12 5z" fill="#3a332c"/><path d="M3 10.6 12 14.1l9-3.5v1.6l-9 3.5-9-3.5z" fill="#d4a73a"/><path d="M12 12v10" stroke="#000" stroke-width=".6"/></svg>`,DOME=`<svg class="lieu" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.2a1.6 1.6 0 1 0 .01 0z" fill="#d4a73a"/><path d="M12 3.4v2" stroke="#d4a73a" stroke-width="1"/><path d="M4 17c0-5 3.6-9.6 8-11.2 4.4 1.6 8 6.2 8 11.2z" fill="#1f8a4c"/><path d="M7 14c.6-2.6 2.4-4.8 5-6.2" stroke="#7fd3a0" stroke-width="1" fill="none" stroke-linecap="round"/><rect x="3" y="17" width="18" height="4.5" rx="1" fill="#16693a"/></svg>`;
const SAJDA=[7,13,16,17,19,22,25,27,32,38,41,53,84,96]; // sourates avec un verset de prosternation (signe ۩ dans le texte)
  const etoile=(n,on,direct)=>`<span class="etf${on?" on":""}" data-fs="${n}" role="button" tabindex="0" aria-pressed="${on}" aria-label="${direct?"Retirer des sourates favorites":"Sourate favorite"}" title="Sourate favorite · سورة مفضلة">${ETF}</span>`;
  document.addEventListener("keydown",e=>{
    if(e.target.matches?.("[data-fs],[data-parties]") && (e.key==="Enter" || e.key===" ")){
      e.preventDefault();
      if(!e.repeat)e.target.click();
    }
  });
  self.attributsParties=(n,k,t)=>{
    const label=document.documentElement.dataset.langue==="ar"?"عرض جميع المقاطع":"Voir toutes les transitions";
    return `data-parties="${n}" role="button" tabindex="0" aria-haspopup="dialog" aria-label="${label} · ${k}/${t}"`;
  };
  document.addEventListener("click",e=>{
    const badge=e.target.closest?.("[data-parties]");
    if(!badge)return;
    e.preventDefault();
    e.stopPropagation();
    const n=Number(badge.dataset.parties);
    const page=badge.closest("a.s")?.getAttribute("href") || SOURATES.find(s=>s.n===n).page+(n===1?"#lire":"");
    lecture.guide({sourate:n,ouvrir:v=>lecture.ouvrir(n,v,page)});
  },true);
  // Interaction commune : un toucher bascule la fiche, deux touchers rapides commencent au verset 1.
  self.gesteApercuSourate=()=>{
    let timer=null,cible=null;
    const annuler=()=>{clearTimeout(timer);timer=null;cible=null};
    const toucher=(el,detail,simple,double)=>{
      if(detail===0){annuler();simple();return}
      if(timer!==null&&cible===el){annuler();double();return}
      annuler();cible=el;timer=setTimeout(()=>{annuler();if(el.isConnected)simple()},280);
    };
    return {toucher,annuler};
  };
  self.actionsLectureSourate=(n,nb,{ar=false}={})=>{
    let premier=0;for(let v=1;v<=nb;v++){if(!lecture.lu(n,v)){premier=v;break}}
    const dernier=lecture.verset(n);
    const r=premier&&dernier>=1&&dernier<nb?dernier:premier;
    return `<div class="acts"><button type="button" class="lire" data-v="1">${ar?(premier?"القراءة من الآية ١":"إعادة قراءة السورة"):(premier?"Lire depuis le verset 1":"Relire la sourate")} ›</button>${r>1?`<button type="button" class="lire alt" data-v="${r}">${ar?"متابعة القراءة من الآية ":"Reprendre au verset "}${r} ›</button>`:""}</div>`;
  };
  self.carteSourate=(n,d,{parMots=false,favori=false,direct=false}={})=>{
    const [num,nom,ar,v]=CHAPITRES[n-1],mk=LIEU[n-1]==="M";
    const c=lecture.coeurs(n);
    // Lectures complètes (clé « lectures-sourates ») : « × N » dès la 1re, cellule allumée. Rien à 0.
    let fois=0;if(!direct){try{fois=Number((lecture.lectures?.()||{})[n]?.c)||0}catch(_){}}
    const arL=document.documentElement.dataset.langue==="ar",libF=arL?"عدد القراءات الكاملة: "+fois:fois+(fois>1?" lectures complètes":" lecture complète");
    const nombre=parMots?lecture.motsParSourate[n-1].toLocaleString("fr-CA"):v;
    const inner=`<span class="num">${num}</span><span class="t">
      <span class="l1"><b>${d?d.fr:nom}</b><span class="ar nom-sourate-ar" dir="rtl" lang="ar">${ar}</span></span>
      <small><span class="tgi">
        <span class="tg ay"><i>${parMots?"كلمة":"آية"}</i><b>${nombre}</b></span>
        <span class="tg li" title="${mk?"Mecquoise · مكية":"Médinoise · مدنية"}">${mk?KAABA:DOME}</span>
        ${SAJDA.includes(n)?`<span class="tg sjt" title="Verset de prosternation (${n===22?"2 versets":"1 verset"})"><i class="mihrab"></i></span>`:""}
        <span class="tg avance" ${attributsParties(n,c.k,c.t)} title="${c.k} / ${c.t} parties lues">${lecture.anneau(c.k,c.t)}<b>${c.k}/${c.t}</b></span>
      </span>${fois?`<span class="tg cumul" title="${libF}" aria-label="${libF}">× ${fois}</span>`:""}${etoile(n,favori,direct)}</small></span>`;
    if(!d)return `<span class="s wip" aria-label="${nom}, en cours">${inner}</span>`;
    return `<a class="s ${mk?"mk":"md"}${fois?" luj":""}" href="${d.page}${n===1?"#lire":""}"${direct?"":' aria-expanded="false"'}>${inner}</a>`;
  };
  // Cellules de sourate hors de l’accueil : même carte, étoile favorite partagée (clé sourates-fav).
  const favoris=()=>{try{return (JSON.parse(localStorage.getItem("sourates-fav"))||[]).map(Number)}catch(e){return[]}};
  // Sourate lue en entier (clé « lus », lue à chaque appel pour rester juste au retour sur la page).
  self.sourateLue=n=>{
    let l="";try{l=localStorage.getItem("lus")||""}catch(_){}
    let a=0;for(let k=0;k<n-1;k++)a+=Number(CHAPITRES[k][3]);
    const v=Number(CHAPITRES[n-1][3]);if(l.length<a+v)return false;
    for(let i=a;i<a+v;i++)if(l.charCodeAt(i)!==49)return false;
    return true;
  };
  // Cellules de parcours : un repère « Lue » devant l’étoile quand tous les versets sont lus.
  const marqueLue=()=>{const ar=document.documentElement.dataset.langue==="ar";return `<span class="tg lue" title="${ar?"سورة مقروءة":"Sourate lue"}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg><b>${ar?"مقروءة":"Lue"}</b></span>`};
  self.celluleSourate=n=>{
    const d=(self.SOURATES||[]).find(s=>s.n===n);
    let h=carteSourate(n,d,{favori:favoris().includes(n)}).replace(' aria-expanded="false"',"");
    if(sourateLue(n)){const k=h.includes('<span class="tg cumul')?'<span class="tg cumul':'<span class="etf';h=h.replace(k,marqueLue()+k)}
    return h;
  };
  self.basculerFavoriSourate=el=>{
    const n=Number(el.dataset.fs);let L=favoris();const on=!L.includes(n);
    L=on?[...L,n]:L.filter(x=>x!==n);
    try{localStorage.setItem("sourates-fav",JSON.stringify(L))}catch(_){}
    document.querySelectorAll('[data-fs="'+n+'"]').forEach(x=>{x.classList.toggle("on",on);x.setAttribute("aria-pressed",String(on))});
  };
})();
