// Code couleur : chaque catégorie a un nom et une couleur (définie dans couleurs.css).
// "souligne: true" = la catégorie est soulignée au lieu d'être colorée.
self.COULEURS = {
  allah:    { nom: "Nom d'Allah", var: "--c-allah" },
  personne: { nom: "Prophète ou personne nommée", var: "--c-personne" },
  paradis:  { nom: "Paradis et récompense", var: "--c-paradis" },
  enfer:    { nom: "Enfer et châtiment", var: "--c-enfer" },
  jour:     { nom: "Jour dernier", var: "--c-jour" },
  ordre:    { nom: "Ordre d'Allah", var: "--c-ordre", souligne: true },
};
// Couleurs activées ou non (mémorisé sur le téléphone, pour tout le site).
// grande partie de la sourate (Fâtiha, السبع الطوال, المئون, المثاني, المفصل) pour la teinte de la carte
try { const m = location.pathname.match(/sourates\/(\d{3})-/); if (m) { const n = +m[1]; document.documentElement.dataset.partie = n === 1 ? 0 : n <= 9 ? 1 : n <= 17 ? 2 : n <= 49 ? 3 : 4; } } catch (e) {}
try { if (localStorage.getItem("couleurs") === "non") document.documentElement.classList.add("sans-couleurs"); } catch (e) {}
self.basculerCouleurs = function () {
  const off = document.documentElement.classList.toggle("sans-couleurs");
  try { localStorage.setItem("couleurs", off ? "non" : "oui"); } catch (e) {}
  return !off;
};

// Signes de lecture du muṣḥaf (arrêt, repères, prononciation) : expliqués dans la fiche du mot,
// et les signes d'arrêt et repères mis en évidence (une seule couleur) quand les couleurs sont activées.
self.SIGNES = {
  "ۘ": ["م", "Arrêt obligatoire : il faut s'arrêter ici, car enchaîner changerait le sens."],
  "ۙ": ["لا", "Ne pas s'arrêter ici : continue la lecture."],
  "ۚ": ["ج", "Arrêt permis : tu peux t'arrêter ou continuer, les deux se valent."],
  "ۖ": ["صلى", "Tu peux t'arrêter ici, mais il vaut mieux continuer."],
  "ۗ": ["قلى", "Tu peux continuer, mais il vaut mieux t'arrêter ici."],
  "ۛ": ["∴", "Arrêt « embrassé » : il y a deux signes ∴ proches. Arrête-toi à l'un des deux, jamais aux deux."],
  "۞": ["۞", "Début d'un quart de ḥizb (le Coran est divisé en 60 ḥizb, chacun en 4 quarts)."],
  "۩": ["۩", "Prosternation : en lisant ce verset, on se prosterne."],
  "sakta": ["س", "Sakta : petite pause, sans reprendre son souffle, puis on continue."],
  "sin": ["س", "Le petit س au-dessus du ص : on lit ce ص comme un s (س)."],
  "ۣ": ["س", "Le petit س sous le ص : on lit plutôt ṣ (ص), mais s (س) est aussi permis."],
  "۟": ["۟", "Petit rond : la lettre qui le porte s'écrit mais ne se prononce pas."],
  "۠": ["۠", "Zéro ovale : la lettre ne se prononce que si l'on s'arrête sur ce mot (ex. أنا : « ana » en continuant)."],
  "ۢ": ["ۢ", "Petit م : le n (ن ou tanwîn) se prononce m, car un ب suit."],
  "ۭ": ["ۭ", "Petit م sous le tanwîn : le son « n » ne se prononce pas clairement. Il se fond dans la lettre qui suit ou se cache ; devant un ب, il se prononce m."],
  "ۥ": ["ۥ", "Petit و : on prolonge le son « hû » du pronom."],
  "ۦ": ["ۦ", "Petit ي : on prolonge le son « hî » du pronom."],
  "ۧ": ["ۧ", "Petit ي : une lettre ي qui ne s'écrit pas en entier, mais se prononce."],
  "ۨ": ["ۨ", "Petit ن : un ن qui ne s'écrit pas en entier, mais se prononce (nunjî)."],
  "۪": ["۪", "Imâla : la voyelle se prononce entre « a » et « é » (majréhâ)."],
  "۫": ["۫", "Ishmâm : on arrondit légèrement les lèvres sur ce son, sans le prononcer."],
  "۬": ["۬", "Tas-hîl : la deuxième hamza se prononce adoucie, entre hamza et alif."],
};
self.signesTexte = function (h) {
  // Les petits م (U+06E2, U+06ED) restent DANS le mot, sans balise : une balise au
  // milieu du mot coupe les liaisons sur Safari (ex. « تقي ا » en 19:13). Ils restent
  // affichés tels quels et expliqués dans la fiche du mot.
  return h.replace(/(^|\s)([ۖ-ۜ۞۩])(?=\s|$)/g, '$1<span class="sg">$2</span>');
};
self.signesFiche = function (a) {
  const vus = [];
  for (const ch of a) {
    let k = ch;
    if (ch === "ۜ") k = /ص[ً-ْ]*ۜ/.test(a) ? "sin" : "sakta";
    if (SIGNES[k] && !vus.includes(k)) vus.push(k);
  }
  if (!vus.length) return "";
  return '<div class="row"><div class="lab">Signe' + (vus.length > 1 ? "s" : "") + ' de lecture <span class="arx">علامات القراءة</span></div>' +
    vus.map(k => '<p class="sgf"><b class="sg">' + SIGNES[k][0] + '</b> ' + SIGNES[k][1] + "</p>").join("") + "</div>";
};
