{
const {numeroSourate,nombre,prefixe,RM}=CoranLecteurConfig;
const {$,esc,AD}=self.CoranLecteurUtilitaires;
let part=0,NM=1,cur=0,sel=-1,seen=new Set();
try{const s=+localStorage.getItem(prefixe+"-v");if(s>=1&&s<=nombre)cur=s-1;JSON.parse(localStorage.getItem(prefixe+"-seen")||"[]").forEach(x=>seen.add(x))}catch(e){}
// Lien direct vers un verset (?v=N) : le verset s'ouvre sans déplacer la position de lecture
// enregistrée. Dès que le lecteur passe à un autre verset, la lecture reprend son suivi normal.
let consultation=-1;
try{const q=new URLSearchParams(location.search),d=+q.get("v");if(!q.has("cadre")&&Number.isInteger(d)&&d>=1&&d<=nombre){cur=d-1;consultation=cur}}catch(e){}
if(self.lecture)lecture.consultation=consultation>=0;
function finConsultation(){
 if(consultation<0||cur===consultation)return;
 consultation=-1;if(self.lecture)lecture.consultation=false;
 try{const u=new URL(location.href),st={...history.state};u.searchParams.delete("v");
  if(st.retourContextuel?.cible===location.href)st.retourContextuel={...st.retourContextuel,cible:u.href};
  history.replaceState(st,"",u.href)}catch(e){}
}
const occ={};D.forEach((v,vi)=>v.w.forEach((w,wi)=>{if(w.r){(occ[w.r]=occ[w.r]||[]).push([vi,wi])}}));
function save(){self.CoranLecteurNavigation.sauvegarder(prefixe,cur,seen)}
const EXPLICATIONS=CoranLecteurConfig.EXPLICATIONS;
function render(){
 const v=D[cur],M=self.morceaux?morceaux(v.w):[[0,v.w.length]];if(sel>=0)part=Math.max(0,M.findIndex(m=>sel>=m[0]&&sel<m[1]));part=Math.max(0,Math.min(M.length-1,part));NM=M.length;const [m0,m1]=M[part],last=part===M.length-1,pt=M.length>1?` · partie ${part+1}/${M.length}`:"";finConsultation();if(consultation<0){seen.add(cur+1);save()}self.lecture&&lecture.vu(numeroSourate,v.n);
 if(numeroSourate===34){$("infoVerset").hidden=!EXPLICATIONS[v.n];}
 $("vn").textContent="Verset "+v.n+pt;$("go").textContent=v.n+" / "+nombre;
 $("ar").innerHTML=v.w.map((w,i)=>`<button class="w${i===sel?" on":""}${w.c?" c-"+w.c:""}" data-i="${i}">${self.signesTexte?signesTexte(esc(w.a)):esc(w.a)}</button>`).slice(m0,m1).join(" ")+(last?` <span class="end">﴿${AD(v.n)}﴾</span>`:` <span class="suite">…</span>`);
 $("tr").innerHTML=self.lierFr?lierFr(v,esc):esc(v.fr);$("vn2").textContent="Verset "+v.n+pt+" · Français";$("mam").innerHTML=v.w.map(w=>`<span class="mw"><b>${esc(w.a)}</b><i>${esc(w.f)}</i></span>`).slice(m0,m1).join("");$("trl").href=[7,9,10,11,12].includes(numeroSourate)?"https://quran.com/"+numeroSourate+"/"+v.n:"https://quranenc.com/fr/browse/french_hameedullah";
 $("prev").disabled=cur===0&&part===0;{const fin=cur===nombre-1&&last,b=$("next");b.disabled=false;b.textContent=fin?"Terminer":last?"Suivant ›":"Suite ›";b.classList.toggle("fin",fin);}
}
function retourner(x){self.CoranLecteurNavigation.retourner(x)}
const navigation=self.CoranLecteurNavigation.creer({
 etat:{get part(){return part},set part(v){part=v},get NM(){return NM},
       get cur(){return cur},set cur(v){cur=v},set sel(v){sel=v}},
 max:nombre-1,render,word,grid,terminer:()=>{if(numeroSourate===114&&self.lecture&&lecture.lus()>=lecture.total){lecture.khatm()}else{location.href="../"}}
});
function go(i,w,p){navigation.go(i,w,p)}
function open(html){$("sb").innerHTML=html;$("sheet").classList.add("open");$("scrim").classList.add("open");$("sheet").scrollTop=0;$("sx").focus({preventScroll:true})}
function close(){$("sheet").classList.remove("open");$("scrim").classList.remove("open");sel=-1;render()}
function word(i){
 sel=i;render();const v=D[cur],w=v.w[i];
 let h=`<div class="big${w.c?" c-"+w.c:""}">${self.signesTexte?signesTexte(esc(w.a)):esc(w.a)}</div><div class="translit">${esc(w.t||"")}</div><div class="fr">${esc(w.f)}</div>${w.c&&self.COULEURS&&COULEURS[w.c]?`<div style="text-align:center"><span class="tag${COULEURS[w.c].souligne?" u":""}" style="background:var(${COULEURS[w.c].var})">${esc(COULEURS[w.c].nom)}</span></div>`:""}`;
 h+=self.decoupageFiche?decoupageFiche(w.a,w.r):"";
 if(w.r){
  const o=(occ[w.r]||[]).filter(([a,b])=>!(a===cur&&b===i));
  h+=`<div class="row"><div class="lab">Racine <span class="arx">الجذر</span></div><div class="root">${esc([...w.r].join(" "))}</div><div class="rm">Idée de base : ${esc(RM[w.r]||"")}</div><a class="tout" href="../racine.html?r=${encodeURIComponent(w.r)}">Voir cette racine dans tout le Coran ›</a></div>`;
  h+=`<div class="row"><div class="lab">Signification <span class="arx">المعنى</span></div><p class="sense">${esc(w.s)}</p><p class="arm">${esc(w.m)}</p></div>`;
  if(o.length)h+=`<div class="row"><div class="lab">Même racine ailleurs dans la sourate (${o.length}) <span class="arx">من الجذر نفسه</span></div><div class="occ">${o.map(([a,b])=>`<button data-v="${a}" data-w="${b}"><i>${esc(D[a].w[b].a)}</i> · v. ${a+1}</button>`).join("")}</div></div>`;
 }else{
  h+=`<div class="row"><div class="lab">Racine <span class="arx">الجذر</span></div><div class="rm">Pas de racine : c'est un petit mot de liaison (particule, pronom) ou un nom propre.</div></div><div class="row"><div class="lab">Signification <span class="arx">المعنى</span></div><p class="sense">${esc(w.s)}</p><p class="arm">${esc(w.m)}</p></div>`;
 }
 h+=self.signesFiche?signesFiche(w.a):"";
 h+=`<div class="mov"><button data-m="-1"${i===0?" disabled":""}>‹ Mot précédent</button><button data-m="1"${i===v.w.length-1?" disabled":""}>Mot suivant ›</button></div>`;
 open(h);
}
function grid(){
 open(`<h2>Aller au verset <span class="arx">الذهاب إلى آية</span></h2><div class="grid">${D.map((v,i)=>`<button data-g="${i}" class="${i===cur?"cur":(seen.has(i+1)||(self.LU&&LU(i+1)))?"seen":""}${v.w.some(w=>w.a.includes("۩"))?" sj":""}"${v.w.some(w=>w.a.includes("۩"))?' title="Verset de prosternation"':""}>${i+1}${v.w.some(w=>w.a.includes("۩"))?'<i class="mihrab"></i>':""}</button>`).join("")}</div>`);;requestAnimationFrame(()=>{const c=document.querySelector("#sb .grid .cur");if(c)c.scrollIntoView({block:"center"})})
}
$("ecoute").onclick=()=>self.lecture&&lecture.ecouter(numeroSourate,D[cur].n,$("ecoute"));
if(numeroSourate===34){$("infoVerset").onclick=()=>{const x=EXPLICATIONS[D[cur].n];if(!x)return;open(`<div class="fiche-info"><div class="lab">${esc(x.type)} · Sourate Saba, verset ${D[cur].n}</div><h2>${esc(x.question)}</h2><p>${esc(x.texte)}</p>${x.interpretation?`<div class="row"><div class="lab">Interprétation personnelle — sans appui explicite dans les tafsirs consultés</div><p>${esc(x.interpretation)}</p></div>`:""}<div class="source">Source : ${esc(x.source)} sur Quran.com<br><a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">Consulter le commentaire original ↗</a>${x.url2?`<br><a href="${esc(x.url2)}" target="_blank" rel="noopener noreferrer">Consulter le tafsir d’Al-Tabari ↗</a>`:""}</div></div>`)};}
{const f=$("flip");f.style.transition="none";retourner(!!(self.frDabord&&frDabord()));requestAnimationFrame(()=>requestAnimationFrame(()=>f.style.transition=""))}
$("flip").addEventListener("click",e=>{const fw=e.target.closest(".fw");if(fw){word(+fw.dataset.i);return}if(e.target.closest(".w,a,button"))return;retourner()});
$("ar").addEventListener("click",e=>{const b=e.target.closest(".w");if(b)word(+b.dataset.i)});
$("sb").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
 if(b.dataset.g!=null){close();go(+b.dataset.g)}
 else if(b.dataset.v!=null){go(+b.dataset.v,+b.dataset.w)}
 else if(b.dataset.m){word(sel+ +b.dataset.m)}});
navigation.installer();
$("scrim").onclick=close;$("sx").onclick=close;
document.addEventListener("keydown",e=>{if(e.key==="Escape")close();
 const o=$("sheet").classList.contains("open");
 if(e.key==="ArrowLeft"){o&&sel>=0?(sel<D[cur].w.length-1&&word(sel+1)):go(cur+1)}
 if(e.key==="ArrowRight"){o&&sel>=0?(sel>0&&word(sel-1)):go(cur-1)}});

(()=>{const on=document.getElementById("ccOn"),lg=document.getElementById("ccLeg"),le=document.getElementById("legende");
 const sync=()=>on.setAttribute("aria-pressed",!document.documentElement.classList.contains("sans-couleurs"));sync();
 on.onclick=()=>{basculerCouleurs();sync()};
 lg.onclick=()=>{le.hidden=!le.hidden;lg.setAttribute("aria-expanded",!le.hidden);lg.textContent=le.hidden?"Que veulent dire les couleurs ?":"Cacher la légende"};
 if(!D.some(v=>v.w.some(w=>w.c)))document.getElementById("cc").hidden=true})();
document.getElementById("legende").innerHTML=Object.entries(self.COULEURS||{}).filter(([k])=>D.some(v=>v.w.some(w=>w.c===k))).map(([k,c])=>`<span><i class="${c.souligne?"u":""}" style="background:var(${c.var})"></i>${c.nom}</span>`).join("");
if(numeroSourate===1){
(()=>{const mode=()=>{const dec=location.hash!=="#lire";document.body.classList.toggle("dec",dec);
  const g2=document.getElementById("go2");if(cur>0){g2.hidden=false;g2.textContent="Reprendre au verset "+(cur+1)+" ›"}else g2.hidden=true;window.scrollTo({top:0})};
 const lire=i=>{if(i!=null)go(i);location.hash="lire"};
 document.getElementById("go1").onclick=()=>lire(0);
 document.getElementById("go2").onclick=()=>lire();
 document.querySelectorAll("[data-iv]").forEach(b=>b.onclick=()=>lire(+b.dataset.iv));
 addEventListener("hashchange",mode);mode()})();
}
render();
}
