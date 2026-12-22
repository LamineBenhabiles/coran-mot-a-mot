// Carte de verset commune (Thèmes, Favoris) : la page de la sourate est ouverte dans un cadre
// (?cadre=1&v=N, voir le début de extras.js). La carte et la barre Précédent / n / Suivant sont
// donc exactement celles de la sourate ; seul le compteur suit la liste (thème, favoris…).
(() => {
 const lire=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
 const sauver=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
 const racine=new URL("../",document.currentScript.src);
 const page=s=>{const x=SOURATES.find(a=>a.n===s);return x?new URL(x.page,racine).href:null};
 let actif=null,pleinActif=null;
 window.cadreEtat=()=>actif&&actif.etat();
 window.cadreAller=n=>actif&&actif.aller(n);
 window.cadreAnnuler=()=>actif&&actif.annuler();
 window.cadreListe=()=>actif&&actif.liste&&actif.liste();
 window.cadreFermer=()=>actif&&actif.fermer&&actif.fermer();
 window.cadreOuvrir=(s,v)=>lecture.consulter(s,v,page(s)+(s===1?"#lire":""));
 const css=document.createElement("style");
 css.textContent=".carte-cadre{display:block;width:100%;height:100%;border:0;background:var(--bg)}"+
  "dialog.carte-plein{position:fixed;inset:0;margin:0;width:100%;height:100%;max-width:none;max-height:none;box-sizing:border-box;border:0;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom);background:var(--bg)}"+
  "html:has(dialog.carte-plein[open]){overflow:hidden}"+
  "dialog.carte-plein,dialog.carte-plein .carte-cadre{overscroll-behavior:none}"+
  // iOS ignore overflow:hidden au toucher : la page dessous (ex. la longue liste des noms d’Allah) défilait,
  // iOS annulait alors le geste (touchcancel) et le balayage vers le haut ne changeait plus de carte.
  "body.carte-plein-fige{position:fixed;left:0;right:0;width:100%;overflow:hidden}";
 document.head.append(css);
 function monter(hote,{items,identifiant=x=>x.s+":"+x.v,cle,debut,fermer,query="",progression,suivre,etat,annuler,liste}){
  // suivre(n) : liste construite au fil des gestes (Atlas) ; renvoie la carte suivante, null pour finir, undefined pour rester.
  // Un lecteur plein écran précédent doit être fermé, pas seulement vidé.
  if(pleinActif&&pleinActif.hote!==hote)pleinActif.fermer();
  actif?.detruire();
  const vue=document.createElement("iframe");
  vue.className="carte-cadre";vue.allow="web-share; autoplay; clipboard-write";vue.title="Verset";
  hote.append(vue);
  const sauvee=debut??(cle?lire("position-"+cle):null);
  let index=Math.max(0,items.findIndex(x=>identifiant(x)===sauvee)),vueS=0,attente=false;
  vue.addEventListener("load",()=>{attente=false;progression?.()});
  function montrer(recul){
   const x=items[index];if(!x)return;
   if(cle)sauver("position-"+cle,identifiant(x));
   const w=vue.contentWindow;
   if(vueS===x.s&&w&&w.CADRE&&typeof w.go==="function"){w.CADRE.v=x.v;w.go(x.v-1,undefined,recul?99:0);w.CADRE.bornes&&w.CADRE.bornes();progression?.()}
   else{
    attente=true;vueS=x.s;const url=page(x.s)+"?cadre=1&v="+x.v+query+(recul?"&fin=1":"")+(x.s===1?"#lire":"");
    // Changer de sourate sans ajouter d’entrée à l’historique : le retour arrière quitte le lecteur.
    try{if(w&&w.location&&w.location.href!=="about:blank"){w.location.replace(url);return}}catch{}
    vue.src=url;
   }
  }
  const moi=actif={
   fermer,liste,
   etat:()=>({index,premier:index===0,dernier:index===items.length-1,pos:(index+1)+" / "+items.length,fermer:!!fermer,attente,...etat?.()}),
   annuler(){const x=!attente&&annuler?.();if(x){items=[x];index=0;montrer(false)}},
   aller(n){
    if(attente)return;
    if(suivre){const x=suivre(n);if(x===null)fermer?.();else if(x){items=[x];index=0;montrer(false)}return}
    if(index+n>=items.length){progression?.();fermer&&fermer();return}
    if(index+n<0)return;
    index+=n;montrer(n<0);
   },
   detruire(){vue.remove();if(actif===moi)actif=null}
  };
  montrer(false);
  return moi;
 }
 // Plein écran, comme la page de la sourate ; la maison de la carte le referme.
 function plein(options){
  // Fermer et nettoyer l’ancien lecteur avant de saisir le nouveau contexte.
  // L’événement natif close est asynchrone : la fermeture et le nettoyage doivent être idempotents.
  pleinActif?.fermer();
  const origine=document.activeElement;
  const d=document.createElement("dialog");d.className="carte-plein";if(options.libelle)d.setAttribute("aria-label",options.libelle);
  document.body.append(d);
  // Figer la page dessous pendant la lecture (y compris sur iOS), sans perdre son style initial.
  const b=document.body,y=scrollY,top=b.style.top,fige=!b.classList.contains("carte-plein-fige");
  if(fige){b.style.top=-y+"px";b.classList.add("carte-plein-fige")}
  const defiger=()=>{if(!fige)return;b.classList.remove("carte-plein-fige");b.style.top=top;scrollTo({top:y,behavior:"instant"})};
  let c,termine=false;
  const moi={hote:d,fermer};
  function fin(notifier=true){
   if(termine)return;termine=true;
   if(pleinActif===moi)pleinActif=null;
   removeEventListener("popstate",surNavigation);removeEventListener("hashchange",surNavigation);
   d.removeEventListener("close",surFermeture);
   c?.detruire();d.remove();defiger();
   if(origine?.isConnected&&origine!==b)origine.focus({preventScroll:true});
   // Les callbacks des modules restent prioritaires (mise à jour de la reprise, focus explicite…).
   if(notifier)options.apres?.();
  }
  function fermer(){if(d.open)d.close();fin()}
  const surFermeture=()=>fin();
  // Le retour navigateur ou une modification du fragment ferme le lecteur courant.
  const surNavigation=()=>fermer();
  try{
   c=monter(d,{...options,fermer});
   pleinActif=moi;
   addEventListener("popstate",surNavigation);addEventListener("hashchange",surNavigation);
   d.addEventListener("close",surFermeture);
   d.showModal();
  }catch(e){fin(false);throw e}
  return c;
 }
 window.CarteCadre={monter,plein};
})();
