// Code couleur : chaque catégorie a un nom et une couleur (définie dans couleurs.css).
// "souligne: true" = la catégorie est soulignée au lieu d'être colorée.
self.COULEURS = {
  allah:    { nom: "Nom d'Allah", var: "--c-allah" },
  personne: { nom: "Prophète ou personne nommée", var: "--c-personne" },
  paradis:  { nom: "Paradis et récompense", var: "--c-paradis" },
  enfer:    { nom: "Enfer et châtiment", var: "--c-enfer" },
  jour:     { nom: "Jour dernier", var: "--c-jour" },
  connecteur: { nom: "Connecteurs et particules de liaison", var: "--c-connecteur" },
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

// Connecteurs : sélection pédagogique, non exhaustive. Voir CHARTE.md.
// Translittération et analyse lexicale du corpus, pas de recherche par sous-chaîne arabe.
// Les formes fléchies/à préfixe restent un seul mot graphique (aucune altération des liaisons).
self.CONNECTEURS = (()=>{
  const familles=[{"id":"connecteurs-enchainement","fr":"Connecteurs · Temps et enchaînement","ar":"أدوات الزمن والترتيب","words":[{"id":"connecteur:thumma","ar":"ثُمَّ","fr":"Puis — succession ou transition","arFunc":"الترتيب أو الانتقال","root":"","lex":"ثُمَّ","refs":[[2,28,"ثُمَّ","puis"],[87,13,"ثُمَّ","puis"],[3,23,"ثُمَّ","puis"],[4,17,"ثُمَّ","puis"],[5,32,"ثُمَّ","puis"]]},{"id":"connecteur:idha","ar":"إِذَا","fr":"Lorsque — repère temporel","arFunc":"ظرف زمان","root":"","lex":"إِذَا","refs":[[110,1,"إِذَا","lorsque"],[81,1,"إِذَا","lorsque"],[2,180,"إِذَا","quand"],[2,186,"إِذَا","quand"],[19,58,"إِذَا","lorsque"]]},{"id":"connecteur:hatta","ar":"حَتَّىٰ","fr":"Jusqu’à — limite ou finalité selon le contexte","arFunc":"الغاية","root":"","lex":"حَتَّىٰ","refs":[[2,187,"حَتَّىٰ","jusqu'à ce que"],[3,92,"حَتَّىٰ","jusqu'à ce que"],[4,15,"حَتَّىٰ","jusqu'à ce que"],[5,22,"حَتَّىٰ","jusqu'à ce que"],[6,68,"حَتَّىٰ","jusqu'à ce que"]]}],"connecteurs":true},{"id":"connecteurs-opposition","fr":"Connecteurs · Opposition et exception","ar":"أدوات الاستدراك والاستثناء","words":[{"id":"connecteur:lakin","ar":"وَلَـٰكِن","fr":"Mais — opposition ou rectification","arFunc":"الاستدراك","root":"","lex":"وَلَـٰكِن","refs":[[2,12,"وَلَـٰكِن","mais"],[3,67,"وَلَـٰكِن","mais"],[4,46,"وَلَـٰكِن","mais"],[5,6,"وَلَـٰكِن","mais"],[6,43,"وَلَـٰكِن","mais"]]},{"id":"connecteur:bal","ar":"بَلْ","fr":"Mais plutôt — rectification ou transition","arFunc":"الإضراب","root":"","lex":"بَلْ","refs":[[2,135,"بَلْ","mais"],[3,169,"بَلْ","mais"],[4,155,"بَلْ","mais"],[5,18,"بَلْ","mais"],[6,28,"بَلْ","mais"]]},{"id":"connecteur:illa","ar":"إِلَّا","fr":"Sauf, excepté — exception ou restriction","arFunc":"الاستثناء أو الحصر","root":"","lex":"إِلَّا","refs":[[2,32,"إِلَّا","sauf"],[3,2,"إِلَّا","sauf"],[4,22,"إِلَّا","sauf"],[5,1,"إِلَّا","sauf"],[6,4,"إِلَّا","sauf"]]}],"connecteurs":true},{"id":"connecteurs-choix","fr":"Connecteurs · Choix et hypothèse","ar":"أدوات التخيير والشرط","words":[{"id":"connecteur:aw","ar":"أَوْ","fr":"Ou — alternative","arFunc":"العطف والتخيير","root":"","lex":"أَوْ","refs":[[2,19,"أَوْ","ou"],[3,29,"أَوْ","ou"],[4,3,"أَوْ","ou"],[5,6,"أَوْ","ou"],[6,21,"أَوْ","ou"]]},{"id":"connecteur:am","ar":"أَمْ","fr":"Ou — alternative interrogative ou transition","arFunc":"العطف أو الانتقال في الاستفهام","root":"","lex":"أَمْ","refs":[[2,6,"أَمْ","ou"],[3,142,"أَمْ","ou"],[4,53,"أَمْ","ou"],[6,144,"أَمْ","ou"],[7,193,"أَمْ","ou"]]},{"id":"connecteur:in","ar":"إِن","fr":"Si — condition (et non négation)","arFunc":"الشرط لا النفي","root":"","lex":"إِن","refs":[[2,23,"إِن","si"],[3,29,"إِن","si"],[4,11,"إِن","si"],[5,23,"إِن","si"],[6,40,"إِن","si"]]},{"id":"connecteur:law","ar":"لَوْ","fr":"Si — hypothèse ou condition","arFunc":"الشرط والافتراض","root":"","lex":"لَوْ","refs":[[2,96,"لَوْ","si"],[3,30,"لَوْ","si"],[4,9,"لَوْ","si"],[5,36,"لَوْ","si"],[6,148,"لَوْ","si"]]}],"connecteurs":true},{"id":"connecteurs-affirmation","fr":"Connecteurs · Affirmation et attente","ar":"أدوات التوكيد والترجي","words":[{"id":"connecteur:inna","ar":"إِنَّ","fr":"Certes — affirmation renforcée","arFunc":"التوكيد","root":"","lex":"إِنَّ","refs":[[2,153,"إِنَّ","certes"],[2,6,"إِنَّ","certes"],[103,2,"إِنَّ","certes"],[3,4,"إِنَّ","certes"],[4,1,"إِنَّ","certes"]]},{"id":"connecteur:laalla","ar":"لَعَلَّكُمْ","fr":"Afin que vous / peut-être — attente ou finalité","arFunc":"الترجي أو التعليل بحسب السياق","root":"","lex":"لَعَلَّكُمْ","refs":[[2,21,"لَعَلَّكُمْ","afin que vous"],[3,103,"لَعَلَّكُمْ","afin que vous"],[5,6,"لَعَلَّكُمْ","afin que vous"],[6,151,"لَعَلَّكُمْ","afin que vous"],[7,57,"لَعَلَّكُمْ","afin que vous"]]}],"connecteurs":true}];
  const classer=function(w,s,v,i){
 if(!w || w.r || w.c) return null;
 const t=String(w.t||"").replace(/^(wa|fa)-?/,""), f=String(w.f||"").toLowerCase(), m=String(w.m||"");
 if(t==="thumma")return "thumma";
 if(t==="idhā" && /quand|lorsque/.test(f) && (m.includes("ظرف") || (s===2 && [11,13,14,177,180,186,196,232].includes(v)) || (s===83 && v===30) || (s===110 && v===1)) && !m.includes("فجائية"))return "idha";
 if(t==="ḥattā")return "hatta";
 if(/^lākin(?:na|i|nī|nahu|nahum|nā|nakum)?$/.test(t))return "lakin";
 if(t==="bal")return "bal";
 if(t==="illā" && !/^wa|^fa/.test(w.t) && /^(sauf|sans que|que)$/.test(f))return "illa";
 if(t==="aw")return "aw";
 if(t==="am")return "am";
 if(t==="in" && /شرطية/.test(m) && /^(si|et si|s')$/.test(f))return "in";
 if(t==="law" && /^(si|même si|alors si)$/.test(f))return "law";
 if(/^inn(?:a|ā|ahu|ahā|ahum|aka|akum|ī|anā)$/.test(t))return "inna";
 if(/^laʿalla(?:kum|hum|hu|ka|nā)?$/.test(t))return "laalla";
 return null;
};
  const infos=Object.fromEntries(familles.flatMap(g=>g.words.map(w=>[w.id.split(":")[1],{...w,famille:g.id,nom:g.fr,nomAr:g.ar,role:w.fr.split(" — ")[1]}])));
  return {familles,identifier(w,s,v,i){return infos[classer(w,s,v,i)]||null}};
})();
