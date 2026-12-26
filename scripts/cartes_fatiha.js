// Génère assets/cartes-fatiha.js (page cartes-fatiha.html) : node scripts/cartes_fatiha.js
// Étapes : PARCOURS de fatiha.html. Parties : assets/parties.js. Titres courts et repères : scripts/cartes-fatiha.txt
// (icône|titre court|repère;verset|… : une ligne par partie, l'icône ne sert pas ici).
// Tout écart de bornes, de sourates ou de références arrête le script. Le relancer si le parcours change.
const fs = require("fs"), path = require("path"), vm = require("vm");
const racine = path.join(__dirname, "..");
const lire = f => fs.readFileSync(path.join(racine, f), "utf8");
const exiger = (ok, message) => { if (!ok) throw new Error(message); };

const ctx = vm.createContext({});
vm.runInContext("var self=this;", ctx);
for (const f of ["assets/parties.js", "assets/rapport-fatiha.js"]) vm.runInContext(lire(f), ctx);
const { PARTIESV, NOMSS, RAPPORT_FATIHA } = vm.runInContext("({PARTIESV,NOMSS,RAPPORT_FATIHA})", ctx);
const fichiers = fs.readdirSync(path.join(racine, "donnees"));
const versets = n => vm.runInNewContext(lire("donnees/" + fichiers.find(x => x.startsWith(String(n).padStart(3, "0")))) + ";D");

const html = lire("fatiha.html");
const PARCOURS = JSON.parse(html.match(/const PARCOURS=(\{.*?\});?\n/)[1]);
const titres = [...html.matchAll(/<h3 class="group-label"><span class="[^"]*"[^>]*>(.*?)<\/span><span[^>]*>(.*?)<\/span><\/h3>/g)]
  .map(m => [m[1].replace(/^6[ABC] · /, ""), m[2]]);
exiger(titres.length === 8, "titres de parties : " + titres.length);
const PARTIES = { 5: titres.slice(0, 2), 6: titres.slice(2, 5), 7: titres.slice(5) };

const contenu = {};
let courant;
for (const ligne of lire("scripts/cartes-fatiha.txt").trim().split("\n")) {
  if (ligne[0] === "#") { courant = contenu[ligne.slice(1)] = []; continue; }
  const [, titre, ...reperes] = ligne.split("|");
  courant.push([titre, reperes.map(x => { const j = x.lastIndexOf(";"); return [x.slice(0, j), +x.slice(j + 1)]; })]);
}

const vues = new Set();
function sourate(n) {
  exiger(!vues.has(n), "sourate en double : " + n);
  vues.add(n);
  const parties = PARTIESV[n], textes = contenu[n];
  exiger(textes && textes.length === parties.length, "parties de la sourate " + n);
  let fin = 0;
  const p = parties.map(([a, b, , ar], i) => {
    const [titre, reperes] = textes[i];
    exiger(a === fin + 1, `trou avant ${n}:${a}`);
    fin = b;
    for (const [, v] of reperes) exiger(v >= a && v <= b, `repère ${n}:${v} hors de ${a}–${b}`);
    return [a, b, titre, ar, reperes];
  });
  exiger(fin === versets(n).length, "dernier verset de la sourate " + n);
  return { n, fr: NOMSS[n][0], ar: NOMSS[n][1], p };
}

const fatiha = versets(1);
const cartes = [1, 2, 3, 4, 5, 6, 7].map(k => ({
  t: RAPPORT_FATIHA.familles[k - 1].t,
  v: fatiha[k - 1].w.map(w => w.a).join(" "),
  e: (PARCOURS[k].conceptuel || PARCOURS[k].textuel).flatMap((groupe, i) => groupe.map((e, j) => ({
    fr: e.fr, ar: e.ar, ...(PARTIES[k] && !j ? { partie: PARTIES[k][i] } : {}), s: e.ids.map(sourate) }))),
}));
exiger(vues.size === 113, "sourates : " + vues.size);
fs.writeFileSync(path.join(racine, "assets/cartes-fatiha.js"),
  "// Généré par scripts/cartes_fatiha.js : ne pas modifier à la main.\nself.CARTES_FATIHA=[\n" +
  cartes.map(c => JSON.stringify(c)).join(",\n") + "\n];\n");
console.log(vues.size + " sourates, " + cartes.map(c => c.e.length + " étapes").join(", "));
