self.CoranLecteurUtilitaires=(()=>{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const AD=n=>String(n).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]);
return Object.freeze({$,esc,AD});
})();

// Pilote facultatif : aucun chargement supplémentaire en lecture habituelle ou dans une carte intégrée.
// Le moteur et les données restent les mêmes ; seul le contexte de navigation change.
(()=>{
 if(self!==top||new URLSearchParams(location.search).get("direct")!=="1")return;
 const src=document.currentScript?.src;if(!src)return;
 const s=document.createElement("script");s.src=new URL("lecture-directe.js",src).href;
 document.head.append(s);
})();
