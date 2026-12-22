// Langue de l'interface : « deux » (français + arabe, par défaut), « fr » ou « ar ».
// Le texte du Coran ne change jamais. La traduction française des versets et le sens
// des mots restent en français (le site n'a pas d'autre traduction).
(function () {
  var R = document.documentElement, L = "deux";
  try { L = localStorage.getItem("langue") || "deux"; } catch (e) {}
  if (L !== "fr" && L !== "ar") L = "deux";
  R.dataset.langue = L;
  self.langueActuelle = function () { return L; };
  self.choisirLangue = function (x) { try { localStorage.setItem("langue", x); } catch (e) {} location.reload(); };

  var css = document.createElement("style");
  css.textContent =
    "html:not([data-langue=ar]) .arn{display:none}" +
    "html[data-langue=fr] .arx,html[data-langue=fr] .tar,html[data-langue=fr] .pa,html[data-langue=fr] nav.onglets a small,html[data-langue=fr] #rg .rond small,html[data-langue=fr] .arm,html[data-langue=fr] .dx,html[data-langue=fr] .par,html[data-langue=fr] h1>span{display:none!important}" +
    "html[data-langue=ar] .frx,html[data-langue=ar] .dx,html[data-langue=ar] .sense,html[data-langue=ar] .rm,html[data-langue=ar] .s .t>b{display:none!important}" +
    "html[data-langue=ar] .arx,html[data-langue=ar] .tar{margin-inline-start:0}" +
    "html[data-langue=ar] body{font-family:Amiri,Literata,serif}" +
    "html[data-langue=ar] .tar{display:inline!important}" +
    "html[data-langue=ar] .fs ol button b{display:none}html[data-langue=ar] .pa{text-align:right}html[data-langue=ar] #reglages{right:auto;left:14px}html[data-langue=ar] h1 span{text-align:right}html[data-langue=ar] .fs ol button{text-align:right}" +
    "html[data-langue=ar] .arm{font-size:20px}[aria-pressed=true] .tar{color:inherit!important}";
  (document.head || R).appendChild(css);
  if (L !== "ar") return;
  R.lang = "ar"; R.dir = "rtl";

  // Textes exacts de l'interface
  var T = {
    "Sourates": "السور", "Thèmes": "المواضيع", "Annonces": "بشارة ونذارة", "Mots": "الكلمات", "Sîra": "السيرة",
    "Thème": "المظهر", "Affichage": "العرض", "Taille de l'arabe": "حجم الخط العربي", "Langue": "اللغة",
    "Allah, prophètes, Paradis, Enfer… et signes de lecture": "الله، الأنبياء، الجنة، النار… وعلامات القراءة",
    "Étiquettes sur les versets et les sourates": "علامات على الآيات والسور",
    "La carte commence par la traduction": "تبدأ البطاقة بالترجمة الفرنسية",
    "Comment il est choisi": "كيف تُختار",
    "La Fâtiha, qui ouvre le Livre.": "الفاتحة، فاتحة الكتاب.",
    "De Al-Baqarah (2) à At-Tawbah (9). Al-Anfâl et At-Tawba (8 et 9) comptent ensemble pour la septième.": "من البقرة (2) إلى التوبة (9). الأنفال والتوبة (8 و9) تُعدّان معًا السابعة.",
    "De Yunus (10) à Al-Isra (17).": "من يونس (10) إلى الإسراء (17).",
    "De Al-Kahf (18) à Al-Hujurat (49).": "من الكهف (18) إلى الحجرات (49).",
    "De Qaf (50) à An-Nas (114).": "من ق (50) إلى الناس (114).",
    "Installer sur l'écran d'accueil": "تثبيت على الشاشة الرئيسية",
    "Lire depuis le verset 1 ›": "القراءة من الآية 1 ›", "Touche deux fois une sourate pour l'ouvrir directement · touche cette fiche pour la refermer.": "اضغط مرتين على سورة لفتحها مباشرة · اضغط هذه البطاقة لإغلاقها.", "Les parties": "", "Reprendre": "متابعة القراءة",
    "Fermer ×": "إغلاق ×", "Fermer": "إغلاق", "Lire la question": "اقرأ السؤال", "Voir la réponse du Coran": "جواب القرآن", "Revoir la question": "العودة إلى السؤال", "Questions du Coran": "أسئلة القرآن", "Dans ma vie": "في حياتي", "Ma vie": "حياتي", "‹ Toutes les situations": "‹ كل المواقف", "▶ Lire les versets": "▶ اقرأ الآيات", "Voir plus": "المزيد", "Chargement…": "جارٍ التحميل…", "Thème introuvable.": "الموضوع غير موجود.",
    "Comment ce thème est fait": "كيف صُنع هذا الموضوع", "Source": "المصدر", "suite du passage": "تتمة المقطع",
    "La bonne nouvelle": "البشارة", "L'avertissement": "النذارة", "Les deux ensemble": "الاثنتان معًا",
    "Comment ces listes sont faites": "كيف صُنعت هذه القوائم",
    "‹ Précédent": "‹ السابق", "Suivant ›": "التالي ›", "Suite ›": "التتمة ›", "Terminer": "إنهاء", "🎲 Au hasard": "🎲 عشوائيًا",
    "Avec les mots que tu connais, tu reconnais": "بالكلمات التي تعرفها، تتعرّف على",
    "des mots du Coran": "من كلمات القرآن", "des mots du Coran reconnus": "من كلمات القرآن تعرفها",
    "Aucun mot marqué pour l'instant.": "لا كلمة معلَّمة حتى الآن.",
    "🃏 Cartes": "🃏 بطاقات", "Tout revoir": "مراجعة الكل", "Je ne savais pas": "لم أكن أعرف", "Je savais ✓": "كنت أعرف ✓",
    "Bravo, série terminée !": "أحسنت، انتهت السلسلة!", "Touche Fermer pour revenir.": "اضغط إغلاق للرجوع.",
    "Aucun verset en favori pour l'instant.": "لا آية في المفضلة حتى الآن.",
    "Touche l’étoile d’un verset ou d’une sourate pour l’ajouter ici. Tes favoris restent sur cet appareil.": "اضغط نجمة الآية أو السورة لإضافتها هنا. تبقى المفضلة على هذا الجهاز.",
    "‹ Toutes les sourates": "‹ كل السور",
    "Les formes": "الصيغ", "Sourate par sourate": "سورة سورة",
    "Relevé de tous les mots rangés sous cette racine dans le site, sourate par sourate. Touche un verset pour l'ouvrir.": "جميع الكلمات المصنَّفة تحت هذا الجذر في الموقع، سورة سورة. اضغط آية لفتحها.",
    "Touche un mot pour l'expliquer · ↻ Français": "اضغط كلمة لشرحها · ↻ الترجمة",
    "↻ Arabe": "↻ العربية", "▶ Écouter": "▶ استماع", "■ Arrêter": "■ إيقاف",
    "Traduction de Muhammad Hamidullah, telle que publiée sur": "ترجمة محمد حميد الله الفرنسية، كما نُشرت على",
    "‹ Mot précédent": "‹ الكلمة السابقة", "Mot suivant ›": "الكلمة التالية ›",
    "Voir cette racine dans tout le Coran ›": "هذا الجذر في القرآن كله ›",
    "Pas de racine : c'est un petit mot de liaison (particule, pronom) ou un nom propre.": "لا جذر له: حرف أو ضمير أو اسم علم.",
    "Aller au verset": "الذهاب إلى آية",
    "Retour aux sourates": "الرجوع إلى السور", "Aujourd’hui": "اليوم", "Changer": "تغيير", "Arrêter": "إيقاف", "Nouvelle sourate": "سورة جديدة", "Annuler": "إلغاء", "↻ Relire depuis le début": "↻ إعادة القراءة من البداية", "Rester ici": "البقاء هنا",
    "Verset de prosternation": "آية سجدة",
    "Nom d'Allah": "اسم الله", "Prophète ou personne nommée": "نبي أو شخص مسمّى", "Paradis et récompense": "الجنة والجزاء",
    "Enfer et châtiment": "النار والعذاب", "Jour dernier": "اليوم الآخر", "Ordre d'Allah": "أمر الله",
    "Écoute impossible : il faut une connexion internet.": "الاستماع غير ممكن: يلزم اتصال بالإنترنت.",
    "Réglages": "الإعدادات", "lu": "مقروء", "Khatm": "الختم", "Sourates": "السور", "Mots": "الكلمات", "Activité": "النشاط", "Favoris": "المفضلة", "Allah": "الله", "Thèmes": "المواضيع", "Annonces": "بشارة", "Sîra": "السيرة", "Tesbih": "التسبيح", "Commencer": "ابدأ", "Reprendre": "متابعة", "cœurs": "قلوب", "mots": "كلمات", "Mes favoris": "مفضلتي", "Texte arabe plus petit": "تصغير الخط", "Texte arabe plus grand": "تكبير الخط",
    "Ajouter aux favoris": "إضافة إلى المفضلة", "Retirer des favoris": "إزالة من المفضلة", "Partager le verset": "مشاركة الآية", "Perspective du verset": "منظور الآية", "Écouter le verset": "الاستماع إلى الآية", "Détail": "تفاصيل",
    "Les petits mots": "الكلمات الصغيرة", "Niveau 1 · Les bases": "المستوى 1 · الأساسيات", "Niveau 2 · Intermédiaire": "المستوى 2 · متوسط", "Niveau 3 · Avancé": "المستوى 3 · متقدم",
    "Bonne nouvelle": "البشارة", "Avertissement": "النذارة", "vert": "الأخضر", "orange": "البرتقالي",
    "Aucun verset n'est classé par interprétation : seuls les mots du verset comptent.": "لا تُصنَّف أي آية بالتفسير: الذي يُحتسب هو كلمات الآية فقط.",
    "Les mots qui ont fait entrer le verset sont en": "الكلمات التي أدخلت الآية ملوّنة بـ", "ou en": "أو بـ",
    "Le Coran présente le Prophète comme": "يصف القرآن النبي بأنه",
    ", « annonciateur de bonne nouvelle et avertisseur ». Choisis ce que tu veux lire.": "، «مبشّرًا ونذيرًا». اختر ما تريد قراءته.",
    "Les deux": "الاثنتان", "mot principal": "الكلمة الأساسية", "Racine": "الجذر", "· idée de base :": "", "🌿 La bonne nouvelle": "🌿 البشارة", "⚠️ L'avertissement": "⚠️ النذارة", "⚖️ Les deux ensemble": "⚖️ الاثنتان معًا", "Lire dans la sourate ›": "القراءة في السورة ›", "Tous les mots de cette racine ›": "كل كلمات هذا الجذر ›", "Connu ✓": "معروفة ✓", "Je connais": "أعرفها", "Racine introuvable.": "الجذر غير موجود.", "Clair": "فاتح", "Sombre": "داكن", "Soir": "ليلي", "Kenzy": "كنزي", "Mes cœurs": "قلوبي", "Djohra": "جوهرة"
  };
  var N = function (n) { return String(n); };
  // Motifs (nombres)
  var M = [
    [/^(\d+) versets · touche un verset pour le lire en carte$/, function (m) { return m[1] + " آية · المس آية لقراءتها في بطاقة"; }],
    [/^(Mecquoise|Médinoise) · (\d+) versets?( ·)?$/, function (m) { return (m[1] === "Mecquoise" ? "مكية" : "مدنية") + " · " + m[2] + " آية" + (m[3] || ""); }],
    [/^(\d+) sourates? · (\d+) mecq\. · (\d+) méd\.$/, function (m) { return m[1] + " سورة · " + m[2] + " مكية · " + m[3] + " مدنية"; }],
    [/^(\d+) sourates? · (mecquoises?|médinoises?)$/, function (m) { return m[1] + " سورة · " + (m[2][0] === "m" && m[2][1] === "e" ? "مكية" : "مدنية"); }],
    [/^(\d+) thèmes? · (\d+) points?$/, function (m) { return m[1] + " مواضيع · " + m[2] + " نقطة"; }],
    [/^(\d+) points?$/, function (m) { return m[1] + " نقطة"; }],
    [/^(\d+) thèmes? · (\d+) versets?$/, function (m) { return m[1] + " مواضيع · " + m[2] + " آية"; }],
    [/^(Particules[^]*|Les 100 racines[^]*|Racines (\d+) à ([\d ]+)[^]*)\.$/, function (m, d) { return /^Particules/.test(d) ? "حروف وضمائر وحروف جر… واسم الجلالة." : /^Les 100/.test(d) ? "الجذور المئة الأكثر تكرارًا." : "الجذور من " + m[2] + " إلى " + m[3].replace(/ /g, "") + "."; }],
    [/^(.*?)Avec les niveaux précédents, ils couvrent ([\d.]+) % des mots du Coran\.$/, function (m) { var d = m[1].trim(), a = /^Particules/.test(d) ? "حروف وضمائر وحروف جر… واسم الجلالة." : /^Les 100/.test(d) ? "الجذور المئة الأكثر تكرارًا." : (d.match(/^Racines (\d+) à ([\d ]+)\./) ? "الجذور من " + RegExp.$1 + " إلى " + RegExp.$2.replace(/ /g, "") + "." : d); return a + " مع المستويات السابقة تغطي " + m[2] + " ٪ من كلمات القرآن."; }],
    [/^(\d+) formes? différentes?(, dont les 60 plus fréquentes)? :$/, function (m) { return m[1] + " صيغة مختلفة" + (m[2] ? "، منها الستون الأكثر تكرارًا" : "") + ":"; }],
    [/^versets? dans$/, function () { return "آية في"; }],
    [/^sourates?$/, function () { return "سورة"; }],
    [/^(\d+) versets? marqués? « suite du passage ».*$/, function (m) { return m[1] + " آية معلَّمة «تتمة المقطع» لا تحتوي على أيّ من هذه الكلمات: أُلحقت بالآية السابقة من السورة نفسها (أو بالتالية إن كانت في أول السورة)، لتكون كل آية من القرآن في موضوع واحد على الأقل."; }],
    [/^(\d+) mots? connus?.*$/, function (m) { return m[1] + " كلمة معروفة"; }],
    [/^Tu as terminé la sourate .*$/, function () { var a = nomAr(numPage()); return "أتممت قراءة سورة " + a + "."; }],
    [/^(\d+) sourates? favorites?$/, function (m) { var n = +m[1], r = n % 100; return n === 1 ? "سورة مفضلة واحدة" : n === 2 ? "سورتان مفضلتان" : n + (r >= 3 && r <= 10 ? " سور مفضلة" : " سورة مفضلة"); }],
    [/^(\d+) versets?$/, function (m) { return m[1] + " آية"; }],
    [/^(\d+) mots$/, function (m) { return m[1] + " كلمة"; }],
    [/^([\d.]+) % du Coran$/, function (m) { return m[1] + " ٪ من القرآن"; }],
    [/^v\. (\d+)$/, function (m) { return "آية " + m[1]; }],
    [/^(\d+) \/ (\d+)$/, function (m) { return m[1] + " / " + m[2]; }],
    [/^(\d+):(\d+) · touche pour lire$/, function (m) { return m[1] + ":" + m[2] + " · اضغط للقراءة"; }],
    [/^Lire dans .+ · (\d+):(\d+) ›$/, function (m) { return "القراءة في سورة " + nomAr(+m[1]) + " · " + m[1] + ":" + m[2] + " ›"; }],
    [/^(\d+)\. .+$/, function (m) { var a = nomAr(+m[1]); return a ? m[1] + ". " + a : null; }],
    [/^Sourate .+$/, function () { var a = nomAr(numPage()); return a ? "سورة " + a : null; }],
    [/^(\d+) · (\d+) versets$/, function (m) { return m[1] + " · " + m[2] + " آية"; }],
    [/^Verset (\d+)( · partie (\d+\/\d+))?( · Français)?$/, function (m) { return "الآية " + m[1] + (m[3] ? " · الجزء " + m[3] : "") + (m[4] ? " · الترجمة" : ""); }],
    [/^Même racine ailleurs dans la sourate \((\d+)\)$/, function (m) { return "(" + m[1] + ")"; }],
    [/^Idée de base : /, function () { return ""; }],
    [/^✓ Juz’ (\d+) lu en entier$/, function (m) { return "✓ قُرئ الجزء " + m[1] + " كاملًا"; }],
    [/^✓ Ḥizb (\d+) lu en entier$/, function (m) { return "✓ قُرئ الحزب " + m[1] + " كاملًا"; }],
    [/^Juz’ (\d+)$/, function (m) { return "الجزء " + m[1]; }],
    [/^Ḥizb (\d+)(.*)$/, function (m) { return "الحزب " + m[1] + m[2]; }],
    [/^… et (\d+) autres$/, function (m) { return "… و" + m[1] + " أخرى"; }],
    [/^(\d+) sourates · (\d+) formes$/, function (m) { return m[1] + " سورة · " + m[2] + " صيغة"; }],
    [/^sourates · (\d+) formes$/, function (m) { return "سورة · " + m[1] + " صيغة"; }],
    [/^mots dans$/, function () { return "كلمة في"; }],
    [/^(\d+)e sourate du Livre$/, function (m) { return "السورة " + m[1] + " في المصحف"; }],
    [/^Commence dans le Juz’ (\d+) · Ḥizb (\d+)$/, function (m) { return "تبدأ في الجزء " + m[1] + " · الحزب " + m[2]; }],
    [/^Reprendre au verset (\d+) ›$/, function (m) { return "متابعة من الآية " + m[1] + " ›"; }]
  ];
  function numPage() { var m = location.pathname.match(/sourates\/(\d{3})-/); return m ? +m[1] : 0; }
  function nomAr(n) {
    if (self.CHAPITRES && CHAPITRES[n - 1]) return CHAPITRES[n - 1][2];
    if (self.SOURATES) { for (var i = 0; i < SOURATES.length; i++) if (SOURATES[i].n === n) return SOURATES[i].ar; }
    return "";
  }
  function tr(t) {
    var s = t.trim(); if (!s || !/[A-Za-zÀ-ÿ]/.test(s)) return null;
    if (T.hasOwnProperty(s)) return t.replace(s, T[s]);
    for (var i = 0; i < M.length; i++) { var m = s.match(M[i][0]); if (m) { var r = M[i][1](m); if (r != null) return t.replace(s, r); } }
    return null;
  }
  // Contenu à ne jamais toucher : texte du Coran, traductions, sens des mots
  var EXCL = "script,style,#ar,#tr,#mam,.fw,.fr,.translit,.big,.root,.se,.sens,.sense,.vs .a,.vs .f,.vj .a,.vj .f,.reg .mots,.occ i,.rcv,.ex,.oc i,.fiche-mot,.signes,.dec,textarea,input";
  // Titres bilingues : la partie française est masquée
  var AR = ".arx,.tar,.pa,.par,h1>span,nav.onglets a small,#rg .rond small";
  function marquer(root) {
    (root.querySelectorAll ? root : document).querySelectorAll(AR).forEach(function (a) {
      var p = a.parentNode; if (!p || p.dataset && p.dataset.lgm) return; if (p.dataset) p.dataset.lgm = "1";
      [].slice.call(p.childNodes).forEach(function (n) {
        if (n.nodeType === 3 && /[A-Za-zÀ-ÿ]/.test(n.nodeValue)) { var s = document.createElement("span"); s.className = "frx"; p.insertBefore(s, n); s.appendChild(n); }
        else if (n.nodeType === 3 && /^\s*·\s*$/.test(n.nodeValue)) { var d = document.createElement("span"); d.className = "dx"; p.insertBefore(d, n); d.appendChild(n); }
      });
    });
  }
  // Paragraphes entiers (notes) : remplacés d'un bloc
  var B = [
    ["Chaque verset affiché à l’écran", "كل آية تظهر على الشاشة تضيف كل كلماتها، في كل قراءة: إعادة قراءة سورة تُحسب من جديد. عدد الكلمات هو عدد موقع quran.com."],
    ["Choisis une sourate : tout ce que tu lis", "اختر سورة: كل ما تقرؤه يملؤها، في أي سورة كانت. مثلًا، سورة البقرة (6116 كلمة) تعادل نحو 408 قراءة لسورة الإخلاص."],
    ["Texte arabe, translittération", 'النص العربي والنقل الصوتي والترجمة الفرنسية للآيات (محمد حميد الله): <a href="https://quran.com">quran.com</a>. معنى كل كلمة مقتبس بالفرنسية من الترجمة كلمة كلمة في quran.com، وهو قيد المراجعة. الجذور والشروح مأخوذة من قواعد اللغة العربية للمساعدة على الفهم، ويمكن التحقق منها بالضغط على الكلمة في quran.com.'],
    ["Groupes à repérer", "مجموعات يُشار إليها على السور المعنية: الحواميم (40 إلى 46)، المسبحات (17، 57، 59، 61، 62، 64، 87)، الطواسين (26 إلى 28)، الم (2، 3، 29 إلى 32)."],
    ["Ces quatre parties", "هذه الأقسام الأربعة تبسيط تعليمي: الحدود المعروفة بين المئين والمثاني والمفصل لا تقع تمامًا على هذه الأرقام."],
    ["Un verset apparaît dans un thème", "تظهر الآية في موضوع إذا احتوت على إحدى الكلمات المختارة لهذا الموضوع (اضغط «كيف صُنع هذا الموضوع» لمعرفتها). والآيات التي لا تحتوي على أيّ منها تُلحق بالمقطع الذي هي فيه («تتمة المقطع»)، لتكون كل آية في موضوع واحد على الأقل. لا تُضاف أي آية بالتفسير."],
    ["Comptage fait sur", "العدّ على 77 429 كلمة من نص الموقع (quran.com). تُحتسب الكلمة لجذرها: معرفة قول تعني التعرّف على قال، يقول، قل، قولوا… و«الكلمات الصغيرة» هي أكثر الكلمات التي لا جذر لها تكرارًا (من، في، الذين…). المعنى المعطى هو معنى الترجمة كلمة كلمة في الموقع. اضغط «أعرفها» على كلمة أو تدرّب بالبطاقات: يتابع المقياس تقدّمك، على هذا الهاتف فقط."],
    ["Le Coran présente le Prophète", 'يصف القرآن النبي ﷺ بأنه <span style="font-family:Amiri,serif;font-size:1.2em">بَشِيرًا وَنَذِيرًا</span>. اختر ما تريد قراءته.'],
    ["🌿 Bonne nouvelle", "🌿 <b>البشارة</b>: كلمة من جذر ب ش ر بمعنى البشرى، أو كلمة خضراء في الموقع (الجنة، الجنات، الأجر)، أو المغفرة (غ ف ر)، أو الرحمة (ر ح م، ما عدا أسماء الله)، أو الفوز والفلاح (ف و ز، ف ل ح)."],
    ["⚠️ Avertissement", "⚠️ <b>النذارة</b>: كلمة من جذر ن ذ ر (الإنذار)، أو كلمة برتقالية في الموقع (جهنم، النار، العذاب، الويل)."],
    ["⚖️ Les deux ensemble", "⚖️ <b>الاثنتان معًا</b>: الآيات التي فيها كلمات من القائمتين، ولا تتكرر في القائمتين الأخريين."],
    ["Les mots qui ont fait entrer", 'الكلمات التي أدخلت الآية ملوّنة بـ<b style="color:var(--c-paradis)">الأخضر</b> أو <b style="color:var(--c-enfer)">البرتقالي</b>.'],
    ["Ce signe marque", "هذه العلامة في المصحف تدل على آية يسجد عندها القارئ (سجود التلاوة)."]
  ];
  function blocs(root) {
    (root.querySelectorAll ? root : document).querySelectorAll("p").forEach(function (e) {
      if (e.dataset.lgt) return; var t = e.textContent.trim();
      for (var i = 0; i < B.length; i++) if (t.indexOf(B[i][0]) === 0) { e.dataset.lgt = "1"; e.innerHTML = B[i][1]; return; }
    });
  }
  function entiers(root) {
    (root.querySelectorAll ? root : document).querySelectorAll(".fiche span").forEach(function (e) {
      var m = e.textContent.trim().match(/^(\d+)(?:ᵉ|ʳᵉ) sourate du Livre$/); if (m) e.textContent = "السورة " + m[1] + " في المصحف";
    });
  }
  function traduire(root) {
    if (!root || root.nodeType !== 1 && root.nodeType !== 9) return;
    blocs(root); entiers(root); marquer(root);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n, L2 = [];
    while ((n = w.nextNode())) L2.push(n);
    L2.forEach(function (n) {
      var e = n.parentElement; if (!e || e.closest(".frx")) return; if (e.closest(EXCL) && n.nodeValue.trim() !== "mot principal") return;
      var r = tr(n.nodeValue); if (r != null && r !== n.nodeValue) n.nodeValue = r;
    });
    (root.querySelectorAll ? root : document).querySelectorAll("[aria-label],[title]").forEach(function (e) {
      ["aria-label", "title"].forEach(function (k) { var v = e.getAttribute(k); if (v) { var r = tr(v); if (r != null && r !== v) e.setAttribute(k, r); } });
    });
  }
  var attente = false, cibles = [];
  function plus(m) {
    m.forEach(function (x) { if (x.type === "childList") x.addedNodes.forEach(function (n) { cibles.push(n.nodeType === 3 ? n.parentNode : n); }); else if (x.type === "characterData") cibles.push(x.target.parentNode); });
    if (!attente) { attente = true; requestAnimationFrame(function () { attente = false; var c = cibles; cibles = []; c.forEach(function (n) { if (n && n.isConnected) traduire(n.nodeType === 1 ? n : n.parentElement); }); }); }
  }
  function go() { traduire(document.body); new MutationObserver(plus).observe(document.body, { childList: true, subtree: true, characterData: true }); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(go, 0); }); else setTimeout(go, 0);
})();
