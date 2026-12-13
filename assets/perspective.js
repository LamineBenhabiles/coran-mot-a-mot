// « Perspective » d'un verset (icône lampe sur la carte) : sens, contexte, ce qu'il faut savoir.
// Contenu résumé de deux commentaires publiés sur quran.com : le tafsîr d'Ibn Kathîr (abrégé)
// et at-Tafsîr al-Muyassar (cité tel quel, en arabe). Les avis divergents sont signalés.
// Le texte du Coran n'est jamais modifié ici. Clé = "sourate:verset".
(function () {
  function r(x) { var p = x.split(":"); return '<a class="pref" href="https://quran.com/' + p[0] + "/" + p[1] + '" target="_blank" rel="noopener">' + x + "</a>"; }
  function s(fr, ar, html) { return { fr: fr, ar: ar, h: html }; }
  var PRIERE = s("Dans la prière", "في الصلاة", "");
  function priere(txt) { return s(PRIERE.fr, PRIERE.ar, "<p>Dans un ḥadîth qudsî rapporté par Muslim (d'après Abû Hurayra), Allah dit : « J'ai partagé la prière entre Moi et Mon serviteur en deux moitiés, et Mon serviteur aura ce qu'il demande. » " + txt + "</p>"); }

  self.PERSPECTIVE = {
    "1:1": {
      t: "Commencer au nom d'Allah", ta: "البدء باسم الله",
      s: [
        s("Le sens", "المعنى", "<p>« Au nom d'Allah » : on commence la lecture en mentionnant le nom d'Allah et en s'appuyant sur Lui. <b>Ar-Raḥmân</b> et <b>Ar-Raḥîm</b> viennent de la même racine <span class=rac>ر ح م</span> (la miséricorde). Une explication répandue (at-Tafsîr al-Muyassar) : Ar-Raḥmân, c'est la miséricorde qui embrasse toute la création ; Ar-Raḥîm, celle qui est réservée aux croyants.</p>"),
        s("Contexte", "السياق", "<p>Al-Fâtiha a été révélée à La Mecque, selon Ibn ʿAbbâs, Qatâda et Abû l-ʿÂliya. Le Coran y fait allusion dans une sourate mecquoise : « Nous t'avons donné les sept (versets) que l'on répète » " + r("15:87") + ".</p><p>Elle porte plusieurs noms : <b>Al-Fâtiha</b> (celle qui ouvre le Livre et la prière), <b>Umm al-Kitâb</b> (la mère du Livre), <b>as-Sabʿ al-Mathânî</b> (les sept répétés), <b>al-Ḥamd</b> (la louange), <b>aṣ-Ṣalât</b> (la prière) et <b>ar-Ruqya</b> (la formule de guérison, d'après un récit d'Abû Saʿîd al-Khudrî rapporté par al-Bukhârî).</p>"),
        s("Avis divergents", "اختلاف العلماء", "<p>Tous s'accordent : Al-Fâtiha compte <b>sept versets</b>. Mais la basmala en est-elle un ?</p><ul><li>Pour les lecteurs de Koufa, plusieurs Compagnons (dont Ibn ʿAbbâs et Abû Hurayra), ash-Shâfiʿî et Aḥmad (dans un avis), c'est le <b>verset 1</b>. C'est le compte du muṣḥaf de quran.com, suivi par ce site.</li><li>Pour Mâlik et Abû Ḥanîfa, ce n'est pas un verset de la sourate. On compte alors « ṣirâṭa lladhîna anʿamta ʿalayhim » comme verset 6 et la fin comme verset 7.</li></ul><p>Il y a aussi divergence sur le fait de la réciter à voix haute ou basse dans la prière.</p>"),
        s("À savoir", "ما ينبغي معرفته", "<p>La basmala ouvre toutes les sourates sauf at-Tawba (9). On la trouve aussi au milieu d'un verset, dans la lettre de Sulaymân à la reine de Sabaʾ " + r("27:30") + ".</p>")
      ],
      m: "أبتدئ قراءة القرآن باسم الله مستعينا به، (اللهِ) علم على الرب -تبارك وتعالى- المعبود بحق دون سواه، وهو أخص أسماء الله تعالى، ولا يسمى به غيره سبحانه. (الرَّحْمَنِ) ذي الرحمة العامة الذي وسعت رحمته جميع الخلق، (الرَّحِيمِ) بالمؤمنين، وهما اسمان من أسمائه تعالى، يتضمنان إثبات صفة الرحمة لله تعالى كما يليق بجلاله."
    },
    "1:2": {
      t: "La louange appartient à Allah", ta: "الحمد لله",
      s: [
        s("Le sens", "المعنى", "<p><b>Al-ḥamd</b>, c'est la louange : on loue Allah pour ce qu'Il est (Ses qualités) et pour ce qu'Il donne (Ses bienfaits). L'article « al- » englobe toute louange. Pour aṭ-Ṭabarî (cité par Ibn Kathîr), c'est une louange par laquelle Allah Se loue Lui-même pour apprendre à Ses serviteurs à la dire, comme s'Il disait : « Dites : la louange est à Allah ».</p>"),
        s("Les mots clés", "كلمات مفتاحية", "<p><b>Rabb</b> (racine <span class=rac>ر ب ب</span>) : Celui qui possède, élève, prend soin et dirige.</p><p><b>Al-ʿâlamîn</b> : pluriel de ʿâlam, « monde ». Le mot est lié à ʿalâma, « signe » : chaque monde est un signe qui montre son Créateur. Quand Pharaon demande « Et qu'est-ce que le Seigneur des mondes ? », Moïse répond : « Le Seigneur des cieux, de la terre et de ce qui est entre eux » " + r("26:23") + ".</p>"),
        s("Avis divergents", "اختلاف العلماء", "<p>Que recouvrent « les mondes » ? Pour al-Farrâʾ et Abû ʿUbayd, les êtres doués de raison (humains, djinns, anges). Pour az-Zajjâj et al-Qurṭubî, tout ce qu'Allah a créé, ici-bas et dans l'au-delà ; c'est l'avis qu'Ibn Kathîr retient.</p>"),
        s("Dans le Coran", "في القرآن", "<p>« Al-ḥamdu lillâh » ouvre cinq sourates : Al-Fâtiha, Al-Anʿâm " + r("6:1") + ", Al-Kahf " + r("18:1") + ", Sabaʾ " + r("34:1") + " et Fâṭir " + r("35:1") + ". C'est aussi la dernière parole des gens du Paradis " + r("10:10") + ".</p>"),
        priere("Quand le serviteur dit « al-ḥamdu lillâhi rabbi l-ʿâlamîn », Allah dit : « Mon serviteur M'a loué. »")
      ],
      m: "الثناء على الله بصفاته التي كلُّها أوصاف كمال، وبنعمه الظاهرة والباطنة، الدينية والدنيوية، وفي ضمنه أَمْرٌ لعباده أن يحمدوه، فهو المستحق له وحده، وهو سبحانه المنشئ للخلق، القائم بأمورهم، المربي لجميع خلقه بنعمه، ولأوليائه بالإيمان والعمل الصالح."
    },
    "1:3": {
      t: "La miséricorde, encore", ta: "الرحمة مرة أخرى",
      s: [
        s("Le sens", "المعنى", "<p>Les deux noms de la basmala reviennent : <b>Ar-Raḥmân, Ar-Raḥîm</b>. En quatre versets, la miséricorde est nommée deux fois.</p>"),
        s("Pourquoi ici", "لماذا هنا", "<p>Al-Qurṭubî (cité par Ibn Kathîr) : après « Seigneur des mondes », qui inspire la crainte, viennent deux noms de miséricorde, qui donnent l'espoir. Le Coran tient souvent cet équilibre, par exemple " + r("15:49") + "–50 et " + r("6:165") + ".</p><p>Un ḥadîth rapporté par Muslim dit la même chose : « Si le croyant savait ce qu'il y a auprès d'Allah comme châtiment, personne n'espérerait Son Paradis ; et si le mécréant savait ce qu'il y a auprès d'Allah comme miséricorde, personne ne désespérerait de Sa miséricorde. »</p>"),
        priere("Quand le serviteur dit « ar-raḥmâni r-raḥîm », Allah dit : « Mon serviteur a fait Mon éloge. »")
      ],
      m: "(الرَّحْمَنِ) ذي الرحمة العامة الذي وسعت رحمته جميع الخلق، (الرَّحِيمِ) ، بالمؤمنين، وهما اسمان من أسماء الله تعالى."
    },
    "1:4": {
      t: "Le Jour de la rétribution", ta: "يوم الدين",
      s: [
        s("Le sens", "المعنى", "<p><b>Yawm ad-dîn</b>, c'est le Jour de la rétribution : selon Ibn ʿAbbâs, le jour où Allah demande compte aux créatures de leurs actes. Ici, <b>dîn</b> veut dire rétribution, comme en " + r("24:25") + " et " + r("37:53") + ".</p>"),
        s("Pourquoi ce jour-là", "لماذا هذا اليوم", "<p>Allah possède tout, ici-bas comme dans l'au-delà. Ibn Kathîr explique que ce Jour est nommé parce que, ce jour-là, plus personne ne pourra prétendre posséder quoi que ce soit, ni parler sans Sa permission : « À qui la royauté aujourd'hui ? À Allah, l'Unique, le Dominateur » " + r("40:16") + " ; voir aussi " + r("78:38") + " et " + r("20:108") + ".</p>"),
        s("Deux lectures", "قراءتان", "<p>Ce verset se lit de deux façons, toutes deux authentiques : <b>Mâliki</b> (« Possesseur »), la lecture de ʿÂṣim (celle de Ḥafṣ, affichée sur ce site) et d'al-Kisâʾî ; et <b>Maliki</b> (« Roi »), la lecture des autres lecteurs, dont Nâfiʿ. Les deux sens se complètent : Allah possède ce Jour et en est le Roi " + r("59:23") + ".</p>"),
        s("À savoir", "ما ينبغي معرفته", "<p>Le croyant récite ce verset à chaque unité de prière : c'est un rappel du Jour dernier, qui pousse à bien agir (at-Tafsîr al-Muyassar).</p>"),
        priere("Quand le serviteur dit « mâliki yawmi d-dîn », Allah dit : « Mon serviteur M'a glorifié. »")
      ],
      m: "وهو سبحانه وحده مالك يوم القيامة، وهو يوم الجزاء على الأعمال. وفي قراءة المسلم لهذه الآية في كل ركعة من صلواته تذكير له باليوم الآخر، وحثٌّ له على الاستعداد بالعمل الصالح، والكف عن المعاصي والسيئات."
    },
    "1:5": {
      t: "Toi seul", ta: "إياك وحدك",
      s: [
        s("Le sens", "المعنى", "<p>« C'est Toi que nous adorons, et c'est Toi dont nous demandons l'aide. » <b>Iyyâka</b> (« Toi ») est placé avant le verbe : en arabe, cet ordre marque l'exclusivité, d'où « Toi <i>seul</i> ». Il est dit deux fois.</p>"),
        s("À remarquer", "لاحظ", "<p>Jusqu'ici, on parlait d'Allah à la troisième personne (« Lui »). Ici, on passe à « Toi » : on s'adresse directement à Lui. Les verbes sont au « nous ».</p>"),
        s("Les mots clés", "كلمات مفتاحية", "<p><b>ʿIbâda</b> (adoration) : dans la langue, c'est la soumission (un chemin <i>muʿabbad</i> est un chemin aplani). Dans la religion, Ibn Kathîr la définit comme l'amour, l'humilité et la crainte portés à leur plus haut degré.</p><p><b>Istiʿâna</b> : demander l'aide. Adorer, puis s'en remettre à Lui : le même couple revient en " + r("11:123") + " et " + r("67:29") + ".</p>"),
        s("À savoir", "ما ينبغي معرفته", "<p>Certains des anciens disaient, selon Ibn Kathîr : « Al-Fâtiha est le secret du Coran, et ce verset est le secret de la Fâtiha. »</p>"),
        priere("Quand le serviteur dit « iyyâka naʿbudu wa iyyâka nastaʿîn », Allah dit : « Ceci est entre Moi et Mon serviteur, et Mon serviteur aura ce qu'il demande. »")
      ],
      m: "إنا نخصك وحدك بالعبادة، ونستعين بك وحدك في جميع أمورنا، فالأمر كله بيدك، لا يملك منه أحد مثقال ذرة. وفي هذه الآية دليل على أن العبد لا يجوز له أن يصرف شيئًا من أنواع العبادة كالدعاء والاستغاثة والذبح والطواف إلا لله وحده، وفيها شفاء القلوب من داء التعلق بغير الله، ومن أمراض الرياء والعجب، والكبرياء."
    },
    "1:6": {
      t: "La demande : guide-nous", ta: "الدعاء: اهدنا",
      s: [
        s("Le sens", "المعنى", "<p>Après la louange et l'engagement vient la demande. <b>Ihdinâ</b> : « guide-nous », c'est-à-dire montre-nous le chemin, conduis-nous dessus et affermis-nous sur lui (at-Tafsîr al-Muyassar).</p><p><b>Aṣ-ṣirâṭ al-mustaqîm</b> : selon aṭ-Ṭabarî, les Arabes appellent ainsi le chemin clair, droit, sans détour. Il précise que le chemin droit dont parle le Coran, c'est l'islam.</p>"),
        s("Une question", "سؤال", "<p>Pourquoi le croyant, déjà guidé, demande-t-il la guidance à chaque prière ? Ibn Kathîr répond : il en a besoin à chaque instant, pour rester sur le chemin et s'y affermir. Le Coran enseigne une demande semblable : « Seigneur, ne laisse pas dévier nos cœurs après nous avoir guidés » " + r("3:8") + " ; voir aussi " + r("4:136") + ".</p>"),
        s("Une image", "مثل", "<p>Un ḥadîth rapporté par Aḥmad (d'après an-Nawwâs ibn Samʿân) décrit un chemin droit bordé de deux murs percés de portes ouvertes, voilées de rideaux. Un appel à l'entrée dit : « Entrez tous sur le chemin et ne déviez pas. » Le Prophète ﷺ explique : le chemin est l'islam, les murs sont les limites fixées par Allah, les portes sont les interdits, l'appel à l'entrée est le Livre d'Allah, et l'appel d'en haut est le rappel d'Allah dans le cœur de chaque musulman.</p>"),
        priere("Pour les versets 6 et 7, Allah dit : « Ceci est pour Mon serviteur, et Mon serviteur aura ce qu'il demande. »")
      ],
      m: "دُلَّنا، وأرشدنا، ووفقنا إلى الطريق المستقيم، وثبتنا عليه حتى نلقاك، وهو الإسلام، الذي هو الطريق الواضح الموصل إلى رضوان الله وإلى جنته، الذي دلّ عليه خاتم رسله وأنبيائه محمد صلى الله عليه وسلم، فلا سبيل إلى سعادة العبد إلا بالاستقامة عليه."
    },
    "1:7": {
      t: "Le chemin de ceux qu'Allah a comblés", ta: "صراط الذين أنعم الله عليهم",
      s: [
        s("Le sens", "المعنى", "<p>Le verset précise quel est le chemin droit : celui des gens qu'Allah a comblés de Ses bienfaits. Le Coran les nomme en " + r("4:69") + " : les prophètes, les véridiques (ṣiddîqîn), les martyrs et les vertueux.</p><p>Puis il nomme deux chemins à éviter, séparés par un « ni » répété : ce sont deux chemins distincts.</p>"),
        s("Les deux chemins", "الطريقان", "<p>Ibn Kathîr et at-Tafsîr al-Muyassar les décrivent ainsi : <b>ceux qui ont encouru la colère</b> connaissaient la vérité et ne l'ont pas suivie ; <b>les égarés</b> l'ont ignorée et se sont perdus.</p>"),
        s("Avis divergents", "اختلاف العلماء", "<p>Un ḥadîth rapporté par Aḥmad et at-Tirmidhî (d'après ʿAdî ibn Ḥâtim) dit : « Ceux qui ont encouru la colère sont les juifs, et les égarés sont les chrétiens. » Beaucoup de commentateurs, dont ceux d'at-Tafsîr al-Muyassar, ajoutent « et quiconque leur ressemble » : ce qui compte, ce sont les deux attitudes (savoir sans agir, agir sans savoir), que chacun peut reproduire. Ibn Kathîr note d'ailleurs que les deux traits peuvent se trouver chez les uns comme chez les autres.</p>"),
        s("Âmîn", "آمين", "<p>Après ce verset, on dit « Âmîn » : « Ô Allah, exauce ». Ce mot ne fait pas partie de la sourate. Wâʾil ibn Ḥujr rapporte que le Prophète ﷺ, après « wa lâ ḍ-ḍâllîn », disait « Âmîn » en prolongeant la voix (Aḥmad, Abû Dâwûd, at-Tirmidhî).</p>"),
        priere("Pour les versets 6 et 7, Allah dit : « Ceci est pour Mon serviteur, et Mon serviteur aura ce qu'il demande. »")
      ],
      m: "طريق الذين أنعمت عليهم من النبيين والصدِّيقين والشهداء والصالحين، فهم أهل الهداية والاستقامة، ولا تجعلنا ممن سلك طريق المغضوب عليهم، الذين عرفوا الحق ولم يعملوا به، وهم اليهود، ومن كان على شاكلتهم، والضالين، وهم الذين لم يهتدوا عن جهل منهم، فضلوا الطريق، وهم النصارى، ومن اتبع سنتهم. وفي هذا الدعاء شفاء لقلب المسلم من مرض الجحود والجهل والضلال، ودلالة على أن أعظم نعمة على الإطلاق هي نعمة الإسلام، فمن كان أعرف للحق وأتبع له، كان أولى بالصراط المستقيم، ولا ريب أن أصحاب رسول الله صلى الله عليه وسلم هم أولى الناس بذلك بعد الأنبياء عليهم السلام، فدلت الآية على فضلهم، وعظيم منزلتهم، رضي الله عنهم."
    }
  };

  // ---- fenêtre (même tiroir que la fiche d'un mot : #sheet)
  function esc(x) { return String(x).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  self.perspectiveHTML = function (S, V) {
    var p = self.PERSPECTIVE[S + ":" + V]; if (!p) return "";
    var h = '<div class="persp"><div class="plamp">' + LAMPE + '</div><h2 class="ptit">' + esc(p.t) + ' <span class="arx">' + esc(p.ta) + '</span></h2><div class="psub">Perspective · Verset ' + V + ' <span class="arx">منظور · آية ' + V + "</span></div>";
    p.s.forEach(function (x) { h += '<div class="row pr"><div class="lab">' + esc(x.fr) + ' <span class="arx">' + esc(x.ar) + '</span></div><div class="pfr">' + x.h + "</div></div>"; });
    if (p.m) h += '<div class="row pmy"><div class="lab">at-Tafsîr al-Muyassar <span class="arx">التفسير الميسر</span></div><p class="arm">' + esc(p.m) + '</p><p class="psar">المصدر: <a href="https://quran.com/' + S + ":" + V + '/tafsirs/ar-tafsir-muyassar" target="_blank" rel="noopener">quran.com</a></p></div>';
    h += '<p class="psrc pfr">Résumé de deux commentaires publiés sur quran.com : <a href="https://quran.com/' + S + ":" + V + '/tafsirs/en-tafisr-ibn-kathir" target="_blank" rel="noopener">Ibn Kathîr (abrégé)</a> et <a href="https://quran.com/' + S + ":" + V + '/tafsirs/ar-tafsir-muyassar" target="_blank" rel="noopener">at-Tafsîr al-Muyassar</a>. Les références entre parenthèses ouvrent le verset sur quran.com. Quand les savants divergent, les avis sont donnés côte à côte.</p></div>';
    return h;
  };
  var LAMPE = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V17h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2z"/></svg>';
  self.LAMPE_SVG = LAMPE;

  var st = document.createElement("style");
  st.textContent =
    "#lampe{position:absolute;bottom:12px;left:112px;z-index:3;width:42px;height:42px;border-radius:99px;border:1px solid var(--line);background:var(--card);color:#c99a1c;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}" +
    "#lampe[hidden]{display:none}" +
    "@media(max-width:350px){#page:has(#lampe:not([hidden])){--pas-action:calc((100% - 12px) / 7)}#page #lampe{left:calc(8px + 2 * var(--pas-action));width:min(42px,calc(var(--pas-action) - 4px));aspect-ratio:1;height:auto}}" +
    ".persp .plamp{display:flex;justify-content:center;color:#c99a1c;margin-top:2px}.persp .plamp svg{width:28px;height:28px}" +
    ".persp .ptit{text-align:center;font-size:20px;margin:4px 0 0;line-height:1.3}.persp .ptit .arx{display:block;font:400 24px/1.6 Amiri,serif;color:var(--red)}" +
    ".persp .psub{text-align:center;color:var(--mut);font-size:13px;margin:2px 0 12px}" +
    ".persp .lab{font-weight:600;color:var(--red);font-size:14px}.persp .lab .arx{font:400 17px Amiri,serif;margin-inline-start:6px}" +
    ".persp .pfr p{margin:6px 0 0;font-size:16px;line-height:1.6}.persp .pfr ul{margin:6px 0 0;padding-inline-start:20px;font-size:16px;line-height:1.6}.persp .pfr li{margin-bottom:4px}" +
    ".persp .rac{font-family:Amiri,serif;direction:rtl;unicode-bidi:isolate;font-size:1.15em}.persp a{color:var(--red)}.persp .pref{white-space:nowrap}" +
    ".persp .psrc{color:var(--mut);font-size:12.5px;line-height:1.5;border-top:1px solid var(--line);padding-top:10px;margin:4px 0 0}" +
    "html[data-langue=ar] .persp :is(.pfr,.pr){display:none}html:not([data-langue=ar]) .persp .psar{display:none}.persp .psar{color:var(--mut);font-size:13px;direction:rtl;text-align:right;margin:6px 0 0}" +
    "html[data-langue=fr] .persp .pmy{display:none}";
  (document.head || document.documentElement).appendChild(st);
  document.dispatchEvent(new Event("perspective-pret"));
})();
