// Permet au site de marcher sans internet une fois ouvert une première fois.
// Changer ce numéro à chaque mise à jour du site.
const VERSION = "atlas-connaissances-i11";
importScripts("sourates.js?v=" + VERSION);
const CACHE = "mot-a-mot-" + VERSION;
const FILES = [
  "assets/atlas-connaissances.js", "assets/atlas-connaissances.css", "connaissances/index.json", "connaissances/convergences.json",
  "./", "index.html", "fatiha.html", "assets/rapport-fatiha.js", "assets/rapport-fatiha-vue.js", "cartes-fatiha.html", "assets/cartes-fatiha.js", "fil-or.html", "explorer.html", "comprendre.html", "atlas.html", "assets/arbre-basmala.js", "assets/atlas-progression.js", "assets/atlas-progression.css", "themes/progression.json", "arbre/basmala.json", "versets-lies.html", "assets/atlas.js", "assets/atlas-fil-or.js", "assets/fil-or-global.js", "assets/fil-or-global.css", "assets/tri-sourates.css", "pratiquer.html", "espace.html", "recherche.html", "assets/univers.css", "assets/design-system.css", "assets/lecteur-base.css", "assets/lecteur-hors-ligne.js", "assets/lecteur-utilitaires.js", "assets/lecteur-navigation.js", "assets/lecteur-moteur.js", "assets/recherche-index.js", "questions.html", "vie.html", "vie/data.json", "vie/memoire.json", "noms-allah.html", "sourates.js", "manifest.webmanifest", "assets/fonts.css", "assets/carte-sourate.js", "assets/carte-sourate.css", "assets/couleurs.css", "assets/couleurs.js", "assets/juz.js", "assets/lecture.js", "assets/parcours.js", "assets/carte-cadre.js","assets/progression-parcours.js", "assets/collections.js", "assets/langue.js", "assets/parties.js", "assets/decoupage.js", "assets/decouverte.js", "racine.html", "themes.html", "prophetes.html", "personnages.html", "assets/personnages.js", "paraboles.html", "annonces.html", "vocabulaire.html", "assets/familles-sens.js", "activite.html", "favoris.html", "khatm.html", "sira.html", "tesbih.html", "transfert.html", "assets/transfert.js", "assets/vendor/qrcode.min.js", "assets/vendor/jsQR.min.js", "sira/data.json", "assets/paralleles.js", "assets/extras.js", "assets/transitions.js", "assets/fiches-etude.js", "assets/etude.js", "assets/reperes.js", "assets/perspective.js","assets/perspective/002.js","assets/perspective/003.js","assets/perspective/004.js","assets/perspective/005.js","assets/perspective/006.js","assets/perspective/007.js","assets/perspective/008.js","assets/perspective/009.js","assets/perspective/010.js","assets/perspective/011.js","assets/perspective/012.js","assets/perspective/013.js","assets/perspective/014.js","assets/perspective/015.js","assets/perspective/016.js","assets/perspective/017.js","assets/perspective/018.js","assets/perspective/019.js","assets/perspective/020.js","assets/perspective/021.js","assets/perspective/022.js","assets/perspective/023.js","assets/perspective/024.js","assets/perspective/025.js","assets/perspective/026.js","assets/perspective/027.js","assets/perspective/028.js","assets/perspective/029.js","assets/perspective/030.js","assets/perspective/031.js","assets/perspective/032.js","assets/perspective/033.js","assets/perspective/034.js","assets/perspective/039.js","assets/perspective/038.js","assets/perspective/037.js","assets/perspective/036.js","assets/perspective/035.js","assets/perspective/044.js","assets/perspective/043.js","assets/perspective/042.js","assets/perspective/041.js","assets/perspective/040.js","assets/perspective/049.js","assets/perspective/048.js","assets/perspective/047.js","assets/perspective/046.js","assets/perspective/045.js","assets/perspective/057.js","assets/perspective/056.js","assets/perspective/055.js","assets/perspective/054.js","assets/perspective/053.js","assets/perspective/052.js","assets/perspective/051.js","assets/perspective/050.js","assets/perspective/066.js","assets/perspective/065.js","assets/perspective/064.js","assets/perspective/063.js","assets/perspective/062.js","assets/perspective/061.js","assets/perspective/060.js","assets/perspective/059.js","assets/perspective/058.js","assets/perspective/077.js","assets/perspective/076.js","assets/perspective/075.js","assets/perspective/074.js","assets/perspective/073.js","assets/perspective/072.js","assets/perspective/071.js","assets/perspective/070.js","assets/perspective/069.js","assets/perspective/068.js","assets/perspective/067.js", "assets/perspective/084.js", "assets/perspective/083.js", "assets/perspective/082.js", "assets/perspective/081.js", "assets/perspective/080.js", "assets/perspective/079.js", "assets/perspective/078.js", "assets/perspective/086.js", "assets/perspective/085.js", "assets/perspective/001.js", "assets/perspective/087.js", "assets/perspective/088.js", "assets/perspective/089.js", "assets/perspective/090.js", "assets/perspective/091.js", "assets/perspective/092.js", "assets/perspective/093.js", "assets/perspective/094.js", "assets/perspective/095.js", "assets/perspective/096.js", "assets/perspective/097.js", "assets/perspective/098.js", "assets/perspective/099.js", "assets/perspective/100.js", "assets/perspective/101.js", "assets/perspective/102.js", "assets/perspective/103.js", "assets/perspective/104.js", "assets/perspective/105.js", "assets/perspective/106.js", "assets/perspective/107.js", "assets/perspective/108.js", "assets/perspective/109.js", "assets/perspective/110.js", "assets/perspective/111.js", "assets/perspective/112.js", "assets/perspective/113.js", "assets/perspective/114.js", "vocab/index.json", "vocab/p.json", "vocab/1.json", "vocab/2.json", "vocab/3.json", "annonces/bn.json", "annonces/av.json", "annonces/deux.json", "annonces/jour.json", "themes/index.json", "themes/resumes/index.json",
  "themes/resumes/allah.json",
  "themes/resumes/lettres.json",
  "themes/resumes/prophetes.json", "themes/resumes/coeur.json", "themes/resumes/famille.json", "themes/resumes/adoration.json", "themes/resumes/audela.json", "themes/resumes/foi.json", "themes/resumes/livre.json", "themes/resumes/creation.json", "themes/resumes/comprendre.json", "themes/resumes/recits.json", "themes/resumes/actes.json", "themes/resumes/vie.json",
  "assets/icons/icon-192.png", "assets/icons/icon-512.png", "assets/icons/maskable-512.png", "assets/icons/apple-touch-icon.png",
  "assets/fonts/amiri-1bb63954.woff2",
  "assets/fonts/amiri-2130cd5d.woff2",
  "assets/fonts/amiri-5c784647.woff2",
  "assets/fonts/amiri-67f37374.woff2",
  "assets/fonts/amiri-b2c3044b.woff2",
  "assets/fonts/amiri-d1c56a60.woff2",
  "assets/fonts/amiriquran-20a50d5d.woff2",
  "assets/fonts/amiriquran-efb771b9.woff2",
  "assets/fonts/literata-068fa6ee.woff2",
  "assets/fonts/literata-0cb5b228.woff2",
  "assets/fonts/literata-0f2b9d19.woff2",
  "assets/fonts/literata-52cff288.woff2",
  "assets/fonts/literata-5357d061.woff2",
  "assets/fonts/literata-60302421.woff2",
  "assets/fonts/literata-7bd786dd.woff2",
  ...self.SOURATES.map(s => s.page.replace(/^sourates\//, "donnees/").replace(/\.html$/, ".js")),
  ...self.SOURATES.map(s => s.page),
];
// Le registre est la source unique de la liste des fichiers de concepts à précharger.
async function connaissanceFiles(){
 const r=await fetch(new URL("connaissances/index.json",self.registration.scope),{cache:"no-cache"});
 if(!r.ok)throw Error("Index des connaissances indisponible");
 const ix=await r.json();
 if(ix.version!==1||!ix.concepts||!Array.isArray(ix.racines))throw Error("Index des connaissances invalide");
 const files=[...new Set(Object.values(ix.concepts))];
 if(!files.length||files.some(p=>typeof p!=="string"||!/^connaissances\/(?:racines|concepts)\/[a-z0-9-]+\.json$/.test(p)))throw Error("Chemin de connaissance invalide");
 return files;
}
self.addEventListener("install", e => {
  e.waitUntil(connaissanceFiles().then(paths=>caches.open(CACHE).then(c=>c.addAll([...new Set([...FILES,...paths])].map(u=>new Request(u,{cache:"no-cache"}))))).then(()=>self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith("mot-a-mot-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Pages et listes : on prend d'abord la version en ligne (toujours à jour),
// et la copie gardée seulement sans internet. Polices et icônes : la copie gardée d'abord.
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  // OAuth Spotify : jamais de stockage du callback ni de page de secours hors ligne.
  if (url.pathname.endsWith("/spotify.html")) return;
  const fixe = /\/assets\/(fonts|icons)\//.test(url.pathname);
  const enLigne = () => fetch(e.request, { cache: "no-cache" }).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return res;
  });
  const garde = () => caches.match(e.request, { ignoreSearch: true });
  e.respondWith(fixe
    ? garde().then(r => r || enLigne())
    : enLigne().catch(() => garde().then(r => r || (e.request.mode === "navigate" ? caches.match("index.html") : Response.error()))));
});
