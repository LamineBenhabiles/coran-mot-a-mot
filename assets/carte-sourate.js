// Carte commune à la liste des sourates et aux favoris.
(() => {
const LIEU="MDDDDMMDDMMMDMMMMMMMMDMDMMMMMMMMDMMMMMMMMMMMMMDDDMMMMMDMDDDDDDDDDDMMMMMMMMMDMMMMMMMMMMMMMMMMMMMMMDDMMMMMMMMMMDMMMM"; // M = mecquoise, D = médinoise (classement de quran.com)
const ETF=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.85 5.9 6.45.85-4.72 4.5 1.2 6.4L12 17.1l-5.78 3.15 1.2-6.4L2.7 9.35l6.45-.85z"/></svg>`;
const KAABA=`<svg class="lieu" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8.5 12 5l9 3.5v10L12 22l-9-3.5z" fill="#1d1a17" stroke="#c9a14a" stroke-width=".8" stroke-linejoin="round"/><path d="M3 8.5 12 12l9-3.5L12 5z" fill="#3a332c"/><path d="M3 10.6 12 14.1l9-3.5v1.6l-9 3.5-9-3.5z" fill="#d4a73a"/><path d="M12 12v10" stroke="#000" stroke-width=".6"/></svg>`,DOME=`<svg class="lieu" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.2a1.6 1.6 0 1 0 .01 0z" fill="#d4a73a"/><path d="M12 3.4v2" stroke="#d4a73a" stroke-width="1"/><path d="M4 17c0-5 3.6-9.6 8-11.2 4.4 1.6 8 6.2 8 11.2z" fill="#1f8a4c"/><path d="M7 14c.6-2.6 2.4-4.8 5-6.2" stroke="#7fd3a0" stroke-width="1" fill="none" stroke-linecap="round"/><rect x="3" y="17" width="18" height="4.5" rx="1" fill="#16693a"/></svg>`;
const SAJDA=[7,13,16,17,19,22,25,27,32,38,41,53,84,96]; // sourates avec un verset de prosternation (signe ۩ dans le texte)
  const etoile=(n,on,direct)=>`<span class="etf${on?" on":""}" data-fs="${n}" role="button" tabindex="0" aria-pressed="${on}" aria-label="${direct?"Retirer des sourates favorites":"Sourate favorite"}" title="Sourate favorite · سورة مفضلة">${ETF}</span>`;
  document.addEventListener("keydown",e=>{
    if(e.target.matches?.("[data-fs],[data-parties],[data-info],[data-study],[data-legende]") && (e.key==="Enter" || e.key===" ")){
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
  // V51 : toucher la Kaaba, la coupole ou le badge de prosternation affiche sa courte légende, sans ouvrir la sourate.
  const VERSETS_SAJDA={7:[206],13:[15],16:[50],17:[109],19:[58],22:[18,77],25:[60],27:[26],32:[15],38:[24],41:[38],53:[62],84:[21],96:[19]};
  let bulle=null;
  const fermerBulle=()=>{bulle?.remove();bulle=null};
  document.addEventListener("click",e=>{
    const ic=e.target.closest?.("[data-legende]"),meme=bulle&&ic&&bulle.source===ic;
    if(bulle){const dedans=e.target===bulle||bulle.contains(e.target);fermerBulle();if(dedans){e.preventDefault();e.stopPropagation();return}}
    if(!ic)return;
    e.preventDefault();e.stopPropagation();
    if(meme)return;
    const [type,n]=ic.dataset.legende.split(":"),vs=VERSETS_SAJDA[n]||[];
    const texte=type==="s"?[(vs.length>1?"Versets de prosternation : ":"Verset de prosternation : ")+vs.join(" et "),(vs.length>1?"آيتا سجدة: ":"آية سجدة: ")+vs.map(v=>v.toLocaleString("ar-EG")).join(" و")]
      :type==="c"?["Un cœur se gagne quand tu as lu tous les versets d’une partie de sourate.","تكسب قلبًا عندما تقرأ كل آيات مقطع من السورة."]
      :type==="m"?["Kaaba : sourate mecquoise","سورة مكية"]:["Coupole verte : sourate médinoise","سورة مدنية"];
    bulle=document.createElement("div");bulle.className="bulle-legende";bulle.setAttribute("role","status");bulle.source=ic;
    bulle.innerHTML=`<span class="frx">${texte[0]}</span><span class="arx" lang="ar" dir="rtl">${texte[1]}</span>`;
    document.body.append(bulle);
    const r=ic.getBoundingClientRect(),w=bulle.offsetWidth,h=bulle.offsetHeight;
    bulle.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2))+"px";
    bulle.style.top=(r.top-h-8>8?r.top-h-8:r.bottom+8)+"px";
  },true);
  addEventListener("scroll",fermerBulle,{passive:true});
  document.addEventListener("keydown",e=>{if(e.key==="Escape")fermerBulle()});
  // V51 : fine barre de progression, seulement si la sourate est entamée et pas encore lue en entier.
  const barreProgression=n=>{
    const nb=Number(CHAPITRES[n-1][3]);let k=0;for(let v=1;v<=nb;v++)if(lecture.lu(n,v))k++;
    if(!k||k===nb)return "";
    const l=document.documentElement.dataset.langue==="ar"?`${k} / ${nb} آية مقروءة`:`${k} verset${k>1?"s":""} lu${k>1?"s":""} sur ${nb}`;
    return `<span class="prog" role="img" title="${l}" aria-label="${l}"><i style="width:${Math.max(2,100*k/nb).toFixed(1)}%"></i></span>`;
  };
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
  // V50 : nombres lisibles dans les deux langues ; accord arabe (3 à 10 : pluriel, sinon singulier).
  const compteAr=(n,parMots)=>{const r=n%100,pl=r>=3&&r<=10;return `${n.toLocaleString("ar-EG",{useGrouping:false})} ${parMots?(pl?"كلمات":"كلمة"):(pl?"آيات":"آية")}`};
  self.texteFois=n=>document.documentElement.dataset.langue==="ar"?`قُرئت ${n.toLocaleString("ar-EG")}×`:`lue ${n}×`;
  self.carteSourate=(n,d,{parMots=false,favori=false,direct=false}={})=>{
    const [num,nom,ar,v]=CHAPITRES[n-1],mk=LIEU[n-1]==="M";
    const c=lecture.coeurs(n);
    // Lectures complètes (clé « lectures-sourates ») : « × N » dès la 1re, cellule allumée. Rien à 0.
    let fois=0;if(!direct){try{fois=Number((lecture.lectures?.()||{})[n]?.c)||0}catch(_){}}
    const arL=document.documentElement.dataset.langue==="ar",libF=arL?"عدد القراءات الكاملة: "+fois:fois+(fois>1?" lectures complètes":" lecture complète");
    const nombre=Number(parMots?lecture.motsParSourate[n-1]:v);
    // V35 : cellule en 2 colonnes (Lamine) — gauche : n° + nom français / progression, rôle, « × N » ;
    // droite : nom arabe + étoile / versets, lieu, prosternation, livre-ampoule ou (i). Flèche › à droite.
    const inner=`<span class="t">
      <span class="l1"><span class="num">${num}</span><b>${d?d.fr:nom}</b><span class="ar nom-sourate-ar" dir="rtl" lang="ar">${ar}</span>${etoile(n,favori,direct)}</span>
      <small><span class="tgi">
        <span class="tg ay frx"><b>${nombre.toLocaleString("fr-CA")}</b><i>${parMots?"mots":"versets"}</i></span>
        <span class="tg li" data-legende="${mk?"m":"d"}:${n}" role="button" tabindex="0" title="${mk?"Mecquoise · مكية":"Médinoise · مدنية"}" aria-label="${mk?"Mecquoise · مكية":"Médinoise · مدنية"}">${mk?KAABA:DOME}</span>
        ${SAJDA.includes(n)?`<span class="tg sjt" data-legende="s:${n}" role="button" tabindex="0" title="Verset de prosternation · آية سجدة" aria-label="Verset de prosternation · آية سجدة"><i class="mihrab"></i></span>`:""}${fois>1?`<span class="tg cumul" title="${libF}" aria-label="${libF}">${texteFois(fois)}</span>`:""}
      </span><span class="ay-ar arx" dir="rtl" lang="ar">${compteAr(nombre,parMots)}</span></small></span><span class="chev" aria-hidden="true">›</span>${barreProgression(n)}`;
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
  // V39-1 (Lamine) : un seul « ? » par famille / parcours, à droite du (i). Un toucher déplie le « pourquoi ici »
  // de chaque sourate, dans l’ordre affiché, en texte seul ; un toucher sur le bouton ou sur le texte referme.
  const escPq=x=>String(x||"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const PQ_SVG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.7"/><path d="M12 17h.01"/></svg>';
  let pqId=0;
  const remplirPourquoi=(bar,box)=>{
    let zone=bar.parentElement;while(zone&&zone!==document.body&&!zone.querySelector("a.s[data-n]"))zone=zone.parentElement;
    const vus=new Set(),items=[];
    (zone?[...zone.querySelectorAll("a.s[data-n]")]:[]).forEach(a=>{const n=+a.dataset.n;if(vus.has(n))return;vus.add(n);const p=pourquoiIci(n);if(p)items.push([n,p])});
    box.innerHTML='<p class="pq-titre"><span class="frx" lang="fr">Pourquoi ici ?</span> <span class="arx" lang="ar" dir="rtl">لماذا هنا؟</span></p><ol class="pq-liste">'+items.map(([n,p])=>{
      const c=(CHAPITRES||[])[n-1]||[],nom=((self.SOURATES||[]).find(x=>x.n===n)||{}).fr||c[1]||"";
      return `<li><b><span class="pq-num">${n}</span> <span class="frx" lang="fr">${escPq(nom)}</span> <span class="arx pq-nomar" lang="ar" dir="rtl">${escPq(c[2])}</span></b>`+
        (p.fr?`<span class="frx pq-fr" lang="fr">${escPq(p.fr)}</span>`:"")+(p.ar?`<span class="arx pq-arx" lang="ar" dir="rtl">${escPq(p.ar)}</span>`:"")+"</li>";
    }).join("")+"</ol>";
  };
  self.remplirPourquoiIci=remplirPourquoi;
  const equiperPourquoi=()=>{
    document.querySelectorAll(".fa-compact-meta:not([data-pq-ok])").forEach(bar=>{
      const info=bar.querySelector(".fa-tri-info");if(!info)return;bar.dataset.pqOk="1";
      const ar=document.documentElement.dataset.langue==="ar",l=ar?"لماذا هنا؟":"Pourquoi ici ?",id="fa-pq-"+(++pqId);
      const btn=document.createElement("button");btn.type="button";btn.className="fa-pq-open";btn.innerHTML=PQ_SVG;
      btn.setAttribute("aria-expanded","false");btn.setAttribute("aria-controls",id);btn.setAttribute("aria-label",l);btn.title=l;
      info.after(btn);
      const box=document.createElement("div");box.className="fa-pq-exp";box.id=id;box.hidden=true;
      const apres=bar.nextElementSibling?.classList.contains("fa-tri-exp")?bar.nextElementSibling:bar;apres.after(box);
      const basculer=o=>{if(o){remplirPourquoi(bar,box);const aide=bar.nextElementSibling;if(aide?.classList.contains("fa-tri-exp")&&!aide.hidden){aide.hidden=true;info.setAttribute("aria-expanded","false")}}box.hidden=!o;btn.setAttribute("aria-expanded",String(o))};
      // Al-Fâtiha : le « ? » ouvre le rapport de la famille, qui contient aussi le « pourquoi ici ».
      const fam=/^fa-famille-(\d)$/.exec(bar.closest(".f-panel")?.id||"");
      if(fam&&self.RAPPORT_FATIHA){const t=ar?"فهم هذه المجموعة":"Comprendre cette famille";btn.title=t;btn.setAttribute("aria-label",t);btn.removeAttribute("aria-expanded");btn.removeAttribute("aria-controls");btn.setAttribute("aria-haspopup","dialog");box.remove();btn.addEventListener("click",()=>self.ouvrirRapportFatiha(+fam[1]-1,btn));return}
      btn.addEventListener("click",()=>basculer(box.hidden));
      box.addEventListener("click",()=>basculer(false));
      info.addEventListener("click",()=>{if(!box.hidden)basculer(false)});
    });
  };
  let pqRaf=0;const pqPlan=()=>{if(!pqRaf)pqRaf=requestAnimationFrame(()=>{pqRaf=0;equiperPourquoi()})};
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",()=>{equiperPourquoi();new MutationObserver(pqPlan).observe(document.body,{childList:true,subtree:true})});
  else{equiperPourquoi();new MutationObserver(pqPlan).observe(document.body,{childList:true,subtree:true})}
  if(!document.getElementById("pq-css")){const st=document.createElement("style");st.id="pq-css";st.textContent=`
.fa-compact-meta:has(.fa-pq-open){grid-template-columns:minmax(0,1fr) auto!important;grid-auto-flow:column;grid-auto-columns:44px}
.fa-compact-meta:has(.fa-pq-open)>span:empty{display:none}
.fa-compact-meta .fa-pq-open{display:grid;place-items:center;width:44px;height:44px;min-width:44px;min-height:44px;margin:0;padding:0;border:0;background:none;color:var(--mut);cursor:pointer}
.fa-compact-meta .fa-pq-open svg{width:20px;height:20px}.fa-compact-meta .fa-pq-open[aria-expanded=true]{color:var(--red)}
.fa-compact-meta .fa-pq-open:focus-visible{outline:2px solid var(--red);outline-offset:-4px;border-radius:50%}
.fa-pq-exp{margin:0 0 10px;padding:10px 12px;border:1px solid var(--line);border-radius:14px;background:var(--card);cursor:pointer;font-size:14px;line-height:1.5}
.fa-pq-exp .pq-titre{margin:0 0 6px;font-weight:600;color:var(--red)}.fa-pq-exp .pq-titre .arx{font-family:Amiri,serif;font-size:17px}
.fa-pq-exp .pq-liste{list-style:none;margin:0;padding:0;display:grid;gap:10px}
.fa-pq-exp li{display:grid;gap:2px;padding-top:8px;border-top:1px solid color-mix(in srgb,var(--line) 60%,transparent)}
.fa-pq-exp li:first-child{border-top:0;padding-top:0}
.fa-pq-exp li b{display:flex;align-items:baseline;gap:6px;font-size:15px}.fa-pq-exp .pq-num{color:var(--mut);font-weight:500;font-size:12px}
.fa-pq-exp .pq-nomar{margin-inline-start:auto;font:18px/1.3 Amiri,serif;color:var(--red)}
.fa-pq-exp .pq-fr{color:var(--ink)}.fa-pq-exp .pq-arx{display:block;font:18px/1.7 Amiri,serif;text-align:right;color:var(--mut)}
html[data-langue=ar] .fa-pq-exp .frx,html[data-langue=fr] .fa-pq-exp .pq-arx,html[data-langue=fr] .fa-pq-exp .pq-titre .arx{display:none}
`;document.head.append(st)}
  self.celluleSourate=n=>{
    const d=(self.SOURATES||[]).find(s=>s.n===n);
    let h=carteSourate(n,d,{favori:favoris().includes(n)}).replace(' aria-expanded="false"',"");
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
