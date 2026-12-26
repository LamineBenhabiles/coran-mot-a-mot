// node scripts/memoire.js : scripts/memoire.txt -> vie/memoire.json
// L'arabe est repris mot pour mot de donnees/ ; un extrait français absent de la traduction arrête la génération.
const fs = require("fs"), path = require("path");
const racine = path.join(__dirname, "..");
const fichiers = fs.readdirSync(path.join(racine, "donnees")), cache = {};
const sourate = n => cache[n] ||= new Function(fs.readFileSync(path.join(racine, "donnees",
  fichiers.find(f => f.startsWith(String(n).padStart(3, "0") + "-"))), "utf8") + ";return D")();
const etapes = [];
const ajouter = bloc => etapes.at(-1).b.push(bloc);
for (const ligne of fs.readFileSync(path.join(__dirname, "memoire.txt"), "utf8").split("\n")) {
  if (!ligne.trim() || ligne[0] === "#") continue;
  const reste = ligne.slice(2), p = reste.split("|").map(x => x.trim());
  if (ligne.startsWith("= ")) etapes.push({ id: p[0], fr: p[1], ar: p[2], b: [] });
  else if (ligne.startsWith("+ ")) ajouter({ t: "h", fr: p[0], ar: p[1] });
  else if (ligne.startsWith("v ")) {
    const [s, v] = p[0].split(":").map(Number), [de, a] = p[1].split("-").map(Number);
    const verset = sourate(s).find(x => x.n === v);
    if (!verset.fr.includes(p[2])) throw Error("Extrait absent de la traduction : " + p[0]);
    if (!(de >= 0 && a >= de && a < verset.w.length)) throw Error("Mots hors du verset : " + p[0]);
    const fr = (verset.fr.startsWith(p[2]) ? "" : "… ") + p[2] + (verset.fr.endsWith(p[2]) ? "" : " …");
    const ar = (de ? "… " : "") + verset.w.slice(de, a + 1).map(m => m.a).join(" ") + (a < verset.w.length - 1 ? " …" : "");
    ajouter({ t: "v", s, v, ar, fr });
  }
  else if (ligne.startsWith("? ")) ajouter({ t: "q", x: reste });
  else if (ligne.startsWith("~ ")) ajouter({ t: "l", x: reste });
  else ajouter({ t: "p", x: ligne });
}
fs.writeFileSync(path.join(racine, "vie/memoire.json"), JSON.stringify({ etapes }));
console.log(etapes.length, "étapes,", etapes.flatMap(e => e.b).filter(b => b.t === "v").length, "extraits");
