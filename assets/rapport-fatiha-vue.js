// Bouton « ? » de la page Al-Fâtiha : faits saillants des sept familles et de leurs sous-familles.
// Une seule feuille (#faRapport), ouverte sur la vue d’ensemble (haut de page) ou sur une famille (barre de la famille).
(()=>{
"use strict";
const R=self.RAPPORT_FATIHA;if(!R)return;
const langue=document.documentElement.dataset.langue||"deux",ar=langue==="ar",i=ar?1:0,CLE="fatiha-rapport";
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
const chiffres=x=>ar?String(x).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]).replace(/٪/g,"٪"):String(x);
const milliers=n=>chiffres(String(n).replace(/\B(?=(\d{3})+$)/g,"\u202f"));
const sourates=new Map((self.SOURATES||[]).map(s=>[s.n,s]));
const lien=(n,a,b)=>{const s=sourates.get(+n),t=chiffres(n+":"+a+(b?"–"+b:""));return s?`<a data-ref href="${s.page}?v=${a}"><bdo dir="ltr">${t}</bdo></a>`:t};
const arabe=h=>ar?h:h.replace(/([\u0600-\u06ff]+(?: [\u0600-\u06ff]+)*)/g,'<span lang="ar" dir="rtl" class="ra">$1</span>');
const texte=s=>{const refs=[];const h=esc(s).replace(/ ([:;?!»])/g,"\u00a0$1").replace(/« /g,"«\u00a0").replace(/(^|[^\d:])(\d{1,3}):(\d{1,3})(?:-(\d{1,3}))?/g,(m,p,n,a,b)=>{refs.push(lien(n,a,b));return p+"\u0001"+String.fromCharCode(57344+refs.length-1)});
 return arabe(chiffres(h)).replace(/\u0001([\ue000-\uf8ff])/g,(m,c)=>refs[c.charCodeAt(0)-57344])};
// Titres toujours dans les deux langues, sauf choix d’une seule langue ; le texte suit la langue principale.
const titre=t=>(ar?"":`<span lang="fr">${esc(t[0])}</span>`)+(langue==="fr"?"":`<span lang="ar" dir="rtl" class="ra">${esc(t[1])}</span>`);
const L=(fr,a)=>ar?a:fr;
function ensemble(){
 const m=R.mots.map((x,k)=>{const max=Math.max(...x[2]);return `<tr><th scope="row">${ar?"":esc(x[0])+" "}<span lang="ar" dir="rtl" class="ra">${esc(x[1])}</span></th>`+x[2].map((v,j)=>`<td${j===k?' class="ici"':""} style="--p:${Math.round(55*v/max)}%">${chiffres(v.toFixed(1).replace(".",ar?"٫":","))}</td>`).join("")+"</tr>"}).join("");
 return `<p>${texte(R.intro[i])}</p><table><thead><tr><th scope="col">${L("Mot","اللفظ")}</th>${[1,2,3,4,5,6,7].map(n=>`<th scope="col">${chiffres(n)}</th>`).join("")}</tr></thead><tbody>${m}</tbody></table><p class="fin">${texte(R.cap[i])}</p>`+
  R.fils.map(f=>`<section><h4>${titre(f[0])}</h4><p>${texte(f[1][i])}</p></section>`).join("")+`<p class="fin">${texte(R.note[i])}</p>`;
}
function famille(k){
 const f=R.familles[k],[n,d,v,w]=f.n;
 const etape=s=>`<section><h4>${titre(s.t)}</h4><p>${texte(s.x[i])}</p><details><summary>${s.q.length===1?L("La sourate","السورة"):L("Les "+s.q.length+" sourates","السور ("+chiffres(s.q.length)+")")} : ${s.q.map(q=>esc(sourates.get(q[0])?.[ar?"ar":"fr"]||q[0])).join(L(", ","، "))}</summary><ul>${s.q.map(q=>`<li><b>${titre([q[0]+". "+(sourates.get(q[0])?.fr||""),(ar?chiffres(q[0])+". ":"")+(sourates.get(q[0])?.ar||"")])}</b><span>${texte(q[ar?2:1])} <small>${q[3].split(" ").map(z=>{const[a,b]=z.split("-");return lien(q[0],a,b)}).join(L(", ","، "))}</small></span></li>`).join("")}</ul></details></section>`;
 return `<h3>${titre(f.t)}</h3><p class="nb">${ar?`${chiffres(n)} سورة، ${chiffres(v)} آية، ${milliers(w)} كلمة. المدنية: ${chiffres(d)}.`:`${n} sourates dont ${d||"aucune"} médinoise${d>1?"s":""}, ${milliers(v)} versets, ${milliers(w)} mots`}</p><p class="cle">${texte(f.l[i])}</p><ul class="faits">${f.k.map(x=>`<li>${texte(x[i])}</li>`).join("")}</ul>`+
  f.p.map(p=>(p.t?`<div class="part"><h3>${titre(p.t)}</h3><p>${texte(p.x[i])}</p></div>`:"")+p.s.map(etape).join("")).join("")+
  `<details class="pq"><summary>${L("Pourquoi ces sourates ici ?","لماذا هذه السور هنا؟")}</summary><div class="fa-pq-exp"></div></details>`;
}
const dlg=document.createElement("dialog");dlg.id="faRapport";dlg.dir=ar?"rtl":"ltr";dlg.setAttribute("aria-labelledby","faRapportTitre");
dlg.innerHTML=`<header><h2 id="faRapportTitre">${titre(["Les sept familles","المجموعات السبع"])}</h2><button type="button" class="fermer" aria-label="${L("Fermer","إغلاق")}">×</button><nav aria-label="${L("Familles","المجموعات")}"><button type="button" data-k="-1">${L("Ensemble","نظرة عامة")}</button>${R.familles.map((f,k)=>`<button type="button" data-k="${k}" aria-label="${esc(L("Famille ","المجموعة ")+chiffres(k+1)+" : "+f.t[i])}">${chiffres(k+1)}</button>`).join("")}</nav></header><div class="corps" tabindex="-1"></div>`;
document.body.append(dlg);
const corps=dlg.querySelector(".corps");let courant=-1,origine=null;
function montrer(k,haut=0){
 courant=k;corps.innerHTML=k<0?ensemble():famille(k);
 dlg.querySelectorAll("nav button").forEach(b=>b.setAttribute("aria-pressed",String(+b.dataset.k===k)));
 const zone=corps.querySelector(".pq .fa-pq-exp"),barre=document.querySelector(`#fa-famille-${k+1} .fa-compact-meta`);
 if(zone&&barre&&self.remplirPourquoiIci)remplirPourquoiIci(barre,zone);else corps.querySelector(".pq")?.remove();
 corps.scrollTop=haut;
}
self.ouvrirRapportFatiha=(k=-1,bouton=null,haut=0)=>{origine=bouton;if(!dlg.open)dlg.showModal();montrer(k,haut);corps.focus({preventScroll:true})};
dlg.addEventListener("click",e=>{
 const b=e.target.closest("nav button");if(b){montrer(+b.dataset.k);return}
 if(e.target.closest("[data-ref]")){try{sessionStorage.setItem(CLE,JSON.stringify([courant,corps.scrollTop,[...corps.querySelectorAll("details")].map(d=>+d.open)]))}catch{}return}
 if(e.target===dlg||e.target.closest(".fermer"))dlg.close();
});
dlg.addEventListener("close",()=>origine?.focus?.({preventScroll:true}));
// Retour depuis un verset cité : la feuille se rouvre au même endroit.
addEventListener("pageshow",()=>{let x=null;try{x=JSON.parse(sessionStorage.getItem(CLE));sessionStorage.removeItem(CLE)}catch{}
 if(!Array.isArray(x))return;ouvrirRapportFatiha(x[0],null);corps.querySelectorAll("details").forEach((d,j)=>{d.open=!!x[2]?.[j]});corps.scrollTop=x[1]});
const intro=document.querySelector("#familles .fo-intro");
if(intro){
 const ligne=document.createElement("div");ligne.className="fa-intro-ligne";intro.before(ligne);
 const b=document.createElement("button");b.type="button";b.id="faRapportOuvrir";b.setAttribute("aria-haspopup","dialog");b.title=L("Comprendre les sept familles","فهم المجموعات السبع");b.setAttribute("aria-label",b.title);
 b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.7"/><path d="M12 17h.01"/></svg>';
 b.onclick=()=>ouvrirRapportFatiha(-1,b);ligne.append(intro,b);
}
const css=document.createElement("style");css.textContent=`
.fa-intro-ligne{display:flex;align-items:center;gap:8px;margin-bottom:6px}.fa-intro-ligne .fo-intro{flex:1;margin:0!important}html[data-langue=ar] .fa-intro-ligne{direction:rtl}
#faRapportOuvrir{flex:none;display:grid;place-items:center;width:44px;height:44px;padding:0;border:1px solid var(--line);border-radius:50%;background:var(--card);color:var(--red);cursor:pointer}#faRapportOuvrir svg{width:22px;height:22px}
#faRapport{width:100%;max-width:680px;height:92dvh;max-height:92dvh;inset:auto 0 0;margin:0 auto;padding:0;border:1px solid var(--line);border-radius:22px 22px 0 0;background:var(--card);color:var(--ink);overflow:hidden;font:16px/1.55 Literata,Georgia,serif}
#faRapport[open]{display:flex;flex-direction:column}#faRapport::backdrop{background:rgba(20,10,5,.45)}
html[data-langue=ar] #faRapport{font:19px/1.75 Amiri,serif}
#faRapport .ra{font-family:Amiri,serif;font-size:1.12em;line-height:1.4}html[data-langue=ar] #faRapport .ra{font-size:1em}
#faRapport header{flex:none;display:grid;grid-template-columns:minmax(0,1fr) 44px;align-items:center;padding:10px 16px 0;border-bottom:1px solid var(--line)}
#faRapport :is(h2,h3,h4){margin:0;font-weight:600;line-height:1.3;display:flex;flex-wrap:wrap;justify-content:space-between;column-gap:14px;align-items:baseline}
#faRapport h2{font-size:19px;justify-content:flex-start}#faRapport h3{font-size:19px}#faRapport h4{font-size:16.5px}#faRapport :is(h2,h3,h4) .ra{color:var(--red);font-weight:400;margin-inline-start:0}#faRapport :is(h3,h4) .ra[lang=ar]{margin-inline-start:auto}html[data-langue=ar] #faRapport :is(h2,h3,h4) .ra{margin:0;font-weight:700}
#faRapport button{border:0;background:none;color:inherit;font:inherit;cursor:pointer;min-height:44px;padding:0}#faRapport .fermer{font-size:28px;line-height:1}
#faRapport nav{grid-column:1/-1;display:flex;gap:2px;padding:4px 0 8px}#faRapport nav button{flex:1 1 0;min-width:0;border-radius:12px;font-size:15px}#faRapport nav button[data-k="-1"]{flex:0 0 auto;padding:0 10px}#faRapport nav button[aria-pressed=true]{background:color-mix(in srgb,var(--red) 12%,transparent);color:var(--red);font-weight:600}
#faRapport .corps{flex:1;overflow:auto;overscroll-behavior:contain;padding:16px 18px calc(28px + env(safe-area-inset-bottom));outline:none}
#faRapport p{margin:4px 0 0}#faRapport .nb,#faRapport .fin,#faRapport summary{color:var(--mut);font-size:14px}html[data-langue=ar] #faRapport :is(.nb,.fin,summary){font-size:17px}
#faRapport .cle{margin:12px 0;font-size:1.12em;font-weight:600;line-height:1.45}#faRapport .faits{margin:0;padding:0;list-style:none}#faRapport .faits li{padding:9px 0;border-top:1px solid var(--line)}
#faRapport .part{margin:22px -18px 0;padding:12px 18px;background:color-mix(in srgb,var(--red) 7%,transparent)}#faRapport section{margin-top:20px}
#faRapport a{color:var(--red);text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:1px;white-space:nowrap}#faRapport small{font-size:.88em}
#faRapport summary{min-height:44px;padding:10px 0;cursor:pointer;line-height:1.5}#faRapport details ul{margin:0;padding:0;list-style:none}#faRapport details li{display:grid;gap:2px;padding:9px 0;border-top:1px solid color-mix(in srgb,var(--line) 60%,transparent)}#faRapport details li>b{display:flex;justify-content:space-between;gap:10px;font-weight:600}#faRapport details li>b .ra{color:var(--red);font-weight:400}
#faRapport .pq{margin-top:22px;border-top:1px solid var(--line)}#faRapport .pq .fa-pq-exp{cursor:auto;border:0;padding:0;margin:0;background:none}#faRapport .pq .pq-titre{display:none}
#faRapport table{width:100%;border-collapse:separate;border-spacing:2px;margin:14px 0 4px;table-layout:fixed;font-size:13px}#faRapport th{font-weight:600;text-align:start;line-height:1.25}#faRapport thead th:not(:first-child){text-align:center}#faRapport th:first-child{width:31%;font-size:12.5px;font-weight:500;padding-inline-end:4px}#faRapport td{padding:9px 0;text-align:center;font-variant-numeric:tabular-nums;background:color-mix(in srgb,var(--red) var(--p),transparent)}#faRapport td.ici{outline:2px solid var(--ink);outline-offset:-2px;font-weight:600}
#faRapport :is(button,a,summary):focus-visible,#faRapportOuvrir:focus-visible{outline:2px solid var(--red);outline-offset:2px}
`;document.head.append(css);
})();
