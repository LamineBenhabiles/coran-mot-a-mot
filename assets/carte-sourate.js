// Carte commune à la liste des sourates et aux favoris.
(() => {
const LIEU="MDDDDMMDDMMMDMMMMMMMMDMDMMMMMMMMDMMMMMMMMMMMMMDDDMMMMMDMDDDDDDDDDDMMMMMMMMMDMMMMMMMMMMMMMMMMMMMMMDDMMMMMMMMMMDMMMM"; // M = mecquoise, D = médinoise (classement de quran.com)
const ETF=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.85 5.9 6.45.85-4.72 4.5 1.2 6.4L12 17.1l-5.78 3.15 1.2-6.4L2.7 9.35l6.45-.85z"/></svg>`;
const KAABA=`<svg class="lieu" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8.5 12 5l9 3.5v10L12 22l-9-3.5z" fill="#1d1a17" stroke="#c9a14a" stroke-width=".8" stroke-linejoin="round"/><path d="M3 8.5 12 12l9-3.5L12 5z" fill="#3a332c"/><path d="M3 10.6 12 14.1l9-3.5v1.6l-9 3.5-9-3.5z" fill="#d4a73a"/><path d="M12 12v10" stroke="#000" stroke-width=".6"/></svg>`,DOME=`<svg class="lieu" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.2a1.6 1.6 0 1 0 .01 0z" fill="#d4a73a"/><path d="M12 3.4v2" stroke="#d4a73a" stroke-width="1"/><path d="M4 17c0-5 3.6-9.6 8-11.2 4.4 1.6 8 6.2 8 11.2z" fill="#1f8a4c"/><path d="M7 14c.6-2.6 2.4-4.8 5-6.2" stroke="#7fd3a0" stroke-width="1" fill="none" stroke-linecap="round"/><rect x="3" y="17" width="18" height="4.5" rx="1" fill="#16693a"/></svg>`;
const SAJDA=[7,13,16,17,19,22,25,27,32,38,41,53,84,96]; // sourates avec un verset de prosternation (signe ۩ dans le texte)
  const etoile=(n,on,direct)=>`<span class="etf${on?" on":""}" data-fs="${n}" role="button" tabindex="0" aria-pressed="${on}" aria-label="${direct?"Retirer des sourates favorites":"Sourate favorite"}" title="Sourate favorite · سورة مفضلة">${ETF}</span>`;
  document.addEventListener("keydown",e=>{
    if(e.target.matches?.("[data-fs],[data-parties],[data-info],[data-study],[data-pq]") && (e.key==="Enter" || e.key===" ")){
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
  // V33 (Lamine, piste 1) : un toucher sur la cellule ouvre la lecture (là où on s’était arrêté) ;
  // seul le bouton (i) de la cellule ouvre la fiche (Comprendre, Enseignements, pourquoi ici…).
  let infoTouche=false;
  document.addEventListener("click",e=>{infoTouche=!!e.target.closest?.("[data-info]")},true);
  self.gesteApercuSourate=()=>{
    const annuler=()=>{};
    const toucher=(el,detail,simple,double)=>{const i=infoTouche;infoTouche=false;if(i)simple();else double()};
    return {toucher,annuler};
  };
  self.versetReprise=n=>{
    const nb=Number(CHAPITRES[n-1][3]);let premier=0;for(let v=1;v<=nb;v++){if(!lecture.lu(n,v)){premier=v;break}}
    if(!premier)return 1;const dernier=lecture.verset(n);return dernier>=1&&dernier<nb?dernier:premier;
  };
  self.actionsLectureSourate=(n,nb,{ar=false}={})=>{
    let premier=0;for(let v=1;v<=nb;v++){if(!lecture.lu(n,v)){premier=v;break}}
    const dernier=lecture.verset(n);
    const r=premier&&dernier>=1&&dernier<nb?dernier:premier;
    return `<div class="acts"><button type="button" class="lire" data-v="1">${ar?(premier?"القراءة من الآية ١":"إعادة قراءة السورة"):(premier?"Lire depuis le verset 1":"Relire la sourate")} ›</button>${r>1?`<button type="button" class="lire alt" data-v="${r}">${ar?"متابعة القراءة من الآية ":"Reprendre au verset "}${r} ›</button>`:""}</div>`;
  };
  // Rôle de chaque sourate dans « Le Coran à travers Al-Fâtiha » (copie de ROLES de fatiha.html) :
  // p = Pilier, d = Développement, c = Charnière. Symbole seul sur toutes les cellules de sourate.
  const ROLES={"2":"p","3":"p","4":"p","5":"p","6":"c","7":"p","8":"d","9":"d","10":"d","11":"d","12":"d","13":"c","14":"c","15":"p","16":"c","17":"c","18":"d","19":"p","20":"d","21":"d","22":"d","23":"p","24":"d","25":"c","26":"c","27":"d","28":"c","29":"c","30":"d","31":"d","32":"c","33":"d","34":"d","35":"p","36":"c","37":"d","38":"d","39":"c","40":"c","41":"c","42":"c","43":"d","44":"c","45":"c","46":"c","47":"p","48":"d","49":"p","50":"d","51":"c","52":"d","53":"p","54":"d","55":"c","56":"p","57":"c","58":"d","59":"c","60":"d","61":"d","62":"c","63":"p","64":"d","65":"d","66":"d","67":"p","68":"d","69":"c","70":"c","71":"p","72":"d","73":"c","74":"d","75":"p","76":"c","77":"d","78":"p","79":"d","80":"d","81":"c","82":"d","83":"c","84":"d","85":"d","86":"c","87":"c","88":"c","89":"d","90":"d","91":"p","92":"d","93":"p","94":"p","95":"d","96":"p","97":"p","98":"d","99":"p","100":"d","101":"p","102":"d","103":"d","104":"d","105":"d","106":"d","107":"c","108":"c","109":"p","110":"d","111":"d","112":"p","113":"p","114":"p"};
  const ROLE_SVG={p:'<circle cx="12" cy="12" r="6.5" fill="currentColor"/><circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".45"/>',d:'<circle cx="12" cy="12" r="6.5" fill="none" stroke="currentColor" stroke-width="2.2"/>',c:'<path d="M12 3.5 20.5 12 12 20.5 3.5 12z" fill="currentColor"/>'};
  const ROLE_NOM={p:["Pilier","محورية"],d:["Développement","تفصيلية"],c:["Charnière","رابطة"]};
  self.roleSourate=n=>ROLES[n]||"";
  self.rangRoleSourate=n=>n===1?-1:(({p:0,d:1,c:2})[ROLES[n]]??3);
  self.iconeRole=(r,{texte=false}={})=>{const ar=document.documentElement.dataset.langue==="ar",l=ROLE_NOM[r][ar?1:0];return `<span class="tg fo-role fo-role-${r}" role="img" title="${l}" aria-label="${l}"><svg viewBox="0 0 24 24" aria-hidden="true">${ROLE_SVG[r]}</svg></span>`+(texte?`<b>${l}</b>`:"")};
  // Légende des trois symboles (Al-Fâtiha, Fil d’or, tri par rôle de l’accueil).
  // V31 : chaque symbole de la légende est un bouton-filtre (un toucher = ce rôle seulement, 2e toucher = tout).
  self.legendeRoles=()=>"";
  self.legendeRolesV31=()=>{const ar=document.documentElement.dataset.langue==="ar";return `<p class="legende-roles" role="group" aria-label="${ar?"تصفية حسب الدور":"Filtrer par rôle"}">${["p","d","c"].map(r=>`<button type="button" class="leg-role" data-role-filtre="${r}" aria-pressed="false">${iconeRole(r,{texte:true})}</button>`).join("")}</p>`};
  document.addEventListener("click",e=>{
    const b=e.target.closest?.("[data-role-filtre]");if(!b)return;
    e.preventDefault();e.stopPropagation();
    const leg=b.closest(".legende-roles"),zone=leg.closest('#parts,section.f-panel,[id^="fo-parcours-"]')||leg.parentElement;
    const on=b.getAttribute("aria-pressed")!=="true",r=b.dataset.roleFiltre;
    leg.querySelectorAll("[data-role-filtre]").forEach(x=>x.setAttribute("aria-pressed",String(on&&x===b)));
    zone.querySelectorAll("a.s").forEach(a=>{const li=a.closest("li");if(!li)return;li.hidden=on&&!a.querySelector(".fo-role-"+r)});
    zone.classList.toggle("filtre-role",on);
  },true);
  // V34 (Lamine) : sur l’accueil, plus de fiche ; Comprendre (livre) et Enseignements (ampoule) directement dans la cellule.
  const ICO_ETUDE=["M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14","M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9zM10 21h4"];
  const etudesCellule=ar=>{const l=ar?["افهم","الدروس المستفادة"]:["Comprendre","Enseignements"];return `<span class="etudes">${ICO_ETUDE.map((d,i)=>`<span class="etu" data-study="${i}" role="button" tabindex="0" aria-haspopup="dialog" aria-label="${l[i]}" title="${l[i]}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg></span>`).join("")}</span>`};
  self.carteSourate=(n,d,{parMots=false,favori=false,direct=false}={})=>{
    const [num,nom,ar,v]=CHAPITRES[n-1],mk=LIEU[n-1]==="M";
    const c=lecture.coeurs(n);
    // Lectures complètes (clé « lectures-sourates ») : « × N » dès la 1re, cellule allumée. Rien à 0.
    let fois=0;if(!direct){try{fois=Number((lecture.lectures?.()||{})[n]?.c)||0}catch(_){}}
    const arL=document.documentElement.dataset.langue==="ar",libF=arL?"عدد القراءات الكاملة: "+fois:fois+(fois>1?" lectures complètes":" lecture complète");
    const nombre=parMots?lecture.motsParSourate[n-1].toLocaleString("fr-CA"):v;
    // V35 : cellule en 2 colonnes (Lamine) — gauche : n° + nom français / progression, rôle, « × N » ;
    // droite : nom arabe + étoile / versets, lieu, prosternation, livre-ampoule ou (i). Flèche › à droite.
    const inner=`<span class="t">
      <span class="l1"><span class="num">${num}</span><b>${d?d.fr:nom}</b><span class="ar nom-sourate-ar" dir="rtl" lang="ar">${ar}</span>${etoile(n,favori,direct)}</span>
      <small><span class="tgi">
        <span class="tg ay"><i>${parMots?"كلمة":"آية"}</i><b>${nombre}</b></span>
        <span class="tg li" title="${mk?"Mecquoise · مكية":"Médinoise · مدنية"}">${mk?KAABA:DOME}</span>
        ${SAJDA.includes(n)?`<span class="tg sjt" title="Verset de prosternation (${n===22?"2 versets":"1 verset"})"><i class="mihrab"></i></span>`:""}${fois>1?`<span class="tg cumul" title="${libF}" aria-label="${libF}">× ${fois}</span>`:""}
      </span></small></span><span class="chev" aria-hidden="true">›</span>`;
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
  // « Pourquoi ici ? » : source unique = la phrase de liaison du Fil d’or global (fil-or-global.js), chaque sourate y figure une fois.
  self.pourquoiIci=n=>{for(const g of self.filOrGlobal||[])for(const st of g.steps||[])if(+st.n===+n&&(st.fr||st.ar))return {...st,parcours:[g.fr,g.ar]};return null};
  const ouvrirPourquoi=(n,btn)=>{
    const p=pourquoiIci(n);if(!p)return;
    const ar=document.documentElement.dataset.langue==="ar",deux=document.documentElement.dataset.langue==="deux";
    const [num,nom0,nomAr,nb]=CHAPITRES[n-1],nom=((self.SOURATES||[]).find(x=>x.n===n)||{}).fr||nom0;
    const esc=x=>String(x||"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
    // Contexte du parcours où l’on se trouve (les deux parcours sont différents ; le texte décrit le passage lui-même).
    let contexte="";const fam=btn?.closest?.('[id^="fa-famille-"]'),fil=btn?.closest?.('[id^="fo-parcours-"]');
    if(fam){const i=fam.id.split("-").pop();contexte=(ar?"الآية ":"Verset ")+i+(ar?" من الفاتحة":" d’Al-Fâtiha")}
    else if(fil){const i=+fil.id.split("-").pop(),g=(self.filOrGlobal||[])[i-1];contexte=(ar?"المسار ":"Fil d’or · parcours ")+i+(g?" · "+(ar?g.ar:g.fr):"")}
    const partiel=p.a&&p.b&&!(+p.a===1&&+p.b===+nb),plage=p.a===p.b?String(p.a):p.a+"–"+p.b;
    const d=document.createElement("dialog");d.className="pq-sheet";d.setAttribute("aria-labelledby","pq-titre");d.dir=ar?"rtl":"ltr";
    d.innerHTML=`<div class="pq-tete"><div id="pq-titre"><small>${ar?"لماذا هنا؟":"Pourquoi ici ?"}</small><b>${esc(ar?nomAr:nom)}</b>${ar?"":`<span class="pq-ar" lang="ar" dir="rtl">${esc(nomAr)}</span>`}</div><button type="button" class="pq-fermer" aria-label="${ar?"إغلاق":"Fermer"}">×</button></div>`+
      (ar?"":`<p class="pq-fr" lang="fr">${esc(p.fr)}</p>`)+(p.ar&&(ar||deux||true)?`<p class="pq-arx" lang="ar" dir="rtl">${esc(p.ar)}</p>`:"")+
      `<p class="pq-parcours">${esc(contexte)}</p>`+
      `<button type="button" class="pq-lire">${partiel?(ar?"اقرأ الآيات ":"Lire les versets ")+plage:(ar?"اقرأ السورة":"Lire la sourate")} ›</button>`;
    const fermer=()=>{d.close();d.remove()};
    d.addEventListener("click",e=>{if(e.target===d||e.target.closest(".pq-fermer"))fermer();else if(e.target.closest(".pq-lire")){fermer();const page=(self.SOURATES||[]).find(x=>x.n===n)?.page;lecture.ouvrir(n,partiel?+p.a:versetReprise(n),page?page+(n===1?"#lire":""):undefined)}});
    d.addEventListener("cancel",e=>{e.preventDefault();fermer()});
    document.body.append(d);d.showModal();
  };
  document.addEventListener("click",e=>{const b=e.target.closest?.("[data-pq]");if(!b)return;e.preventDefault();e.stopPropagation();ouvrirPourquoi(+b.dataset.pq,b)},true);
  if(!document.getElementById("pq-css")){const st=document.createElement("style");st.id="pq-css";st.textContent=`
.s .pq-btn{flex:none;display:grid;place-items:center;width:44px;height:44px;margin:-8px -8px -8px auto;color:var(--mut);cursor:pointer;-webkit-tap-highlight-color:transparent}
.s .pq-btn svg{width:21px;height:21px}.s .pq-btn:focus-visible{outline:2px solid var(--red);outline-offset:-4px;border-radius:50%}
html:has(.pq-sheet[open]){overflow:hidden}
.pq-sheet{box-sizing:border-box;margin:auto auto 0;width:min(100%,560px);max-height:80vh;max-height:80dvh;overflow:auto;padding:16px 18px calc(18px + env(safe-area-inset-bottom));border:1px solid var(--line);border-bottom:0;border-radius:18px 18px 0 0;background:var(--card);color:var(--ink);font:16px/1.55 Literata,serif}
.pq-sheet::backdrop{background:#0008}
.pq-sheet .pq-tete{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;margin-bottom:8px}
.pq-sheet .pq-tete small{display:block;color:var(--red);font-weight:600;font-size:13px}.pq-sheet .pq-tete b{font-size:19px}
.pq-sheet .pq-ar{display:block;font:24px/1.4 Amiri,serif;color:var(--red)}
.pq-sheet .pq-fermer{flex:none;width:44px;height:44px;border:1px solid var(--line);border-radius:50%;background:none;color:inherit;font-size:24px;line-height:1;cursor:pointer}
.pq-sheet .pq-fr{margin:6px 0}.pq-sheet .pq-arx{margin:6px 0;font:21px/1.7 Amiri,serif;text-align:right}
.pq-sheet .pq-parcours{margin:10px 0 0;font-size:13px;color:var(--mut)}
.pq-sheet .pq-lire{display:block;width:100%;min-height:46px;margin-top:14px;border:1px solid var(--red);border-radius:12px;background:var(--red);color:var(--card);font:600 15px Literata,serif;cursor:pointer}
`;document.head.append(st)}
  self.celluleSourate=n=>{
    const d=(self.SOURATES||[]).find(s=>s.n===n);
    let h=carteSourate(n,d,{favori:favoris().includes(n)}).replace(' aria-expanded="false"',"");
    // V39 (Lamine) : bouton « ? » dans les cellules des parcours = « Pourquoi ici ? » dans une fenêtre (même texte dans les deux parcours).
    if(pourquoiIci(n)){const ar=document.documentElement.dataset.langue==="ar",l=ar?"لماذا هنا؟":"Pourquoi ici ?";h=h.replace('</small></span><span class="chev"','<span class="pq-btn" data-pq="'+n+'" role="button" tabindex="0" aria-haspopup="dialog" aria-label="'+l+'" title="'+l+'"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M9.6 9.3a2.5 2.5 0 1 1 3.6 2.3c-.8.4-1.2 1-1.2 1.9v.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="17" r="1.1" fill="currentColor"/></svg></span></small></span><span class="chev"')}
    // V29-1 : plus de repère « Lue », le compteur « × N » et la lueur le remplacent (Lamine).
    return h;
  };
  self.basculerFavoriSourate=el=>{
    const n=Number(el.dataset.fs);let L=favoris();const on=!L.includes(n);
    L=on?[...L,n]:L.filter(x=>x!==n);
    try{localStorage.setItem("sourates-fav",JSON.stringify(L))}catch(_){}
    document.querySelectorAll('[data-fs="'+n+'"]').forEach(x=>{x.classList.toggle("on",on);x.setAttribute("aria-pressed",String(on))});
  };
})();
