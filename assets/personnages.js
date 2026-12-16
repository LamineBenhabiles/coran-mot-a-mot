// Catalogue pédagogique des personnages du Coran. Les références sont des sourate:verset(s).
const PERSONNAGES = [
  {
    "id": "prophetes",
    "nom": "Prophètes",
    "ar": "الأنبياء والرسل",
    "items": [
      {
        "id": "prophetes-1",
        "nom": "Adam",
        "ar": "آدم",
        "theme": "Repentir",
        "refs": [
          "2:30-39",
          "7:19-25"
        ],
        "recit": "Il reconnaît sa faute avec son épouse et demande pardon.",
        "question": "Comment réagir lorsque je reconnais une erreur ?"
      },
      {
        "id": "prophetes-2",
        "nom": "Idris",
        "ar": "إدريس",
        "theme": "Véracité",
        "refs": [
          "19:56-57",
          "21:85-86"
        ],
        "recit": "Le Coran le présente comme véridique et prophète.",
        "question": "Ma parole correspond-elle à mes actes ?"
      },
      {
        "id": "prophetes-3",
        "nom": "Nouh (Noé)",
        "ar": "نوح",
        "theme": "Persévérance",
        "refs": [
          "71:1-28",
          "11:36-49"
        ],
        "recit": "Il appelle son peuple avec constance malgré son refus.",
        "question": "Comment persévérer sans maîtriser le résultat ?"
      },
      {
        "id": "prophetes-4",
        "nom": "Houd",
        "ar": "هود",
        "theme": "Humilité",
        "refs": [
          "7:65-72",
          "11:50-60"
        ],
        "recit": "Il rappelle au peuple de ‘Ad de ne pas s’enorgueillir.",
        "question": "Mes capacités me rendent-elles humble ?"
      },
      {
        "id": "prophetes-5",
        "nom": "Salih",
        "ar": "صالح",
        "theme": "Respect des signes",
        "refs": [
          "7:73-79",
          "11:61-68"
        ],
        "recit": "Il appelle Thamoud à adorer Allah et à respecter la chamelle.",
        "question": "Comment est-ce que je réponds aux limites qui me sont posées ?"
      },
      {
        "id": "prophetes-6",
        "nom": "Ibrahim (Abraham)",
        "ar": "إبراهيم",
        "theme": "Monothéisme",
        "refs": [
          "6:74-83",
          "21:51-70",
          "37:83-113"
        ],
        "recit": "Il conteste les idoles de son peuple et se tourne vers Allah.",
        "question": "Quelles convictions suis-je prêt à remettre en question ?"
      },
      {
        "id": "prophetes-7",
        "nom": "Lout (Lot)",
        "ar": "لوط",
        "theme": "Rectitude",
        "refs": [
          "7:80-84",
          "11:77-83"
        ],
        "recit": "Il avertit son peuple et lui demande de changer sa conduite.",
        "question": "Comment rester fidèle à mes principes face à la pression ?"
      },
      {
        "id": "prophetes-8",
        "nom": "Ismaïl",
        "ar": "إسماعيل",
        "theme": "Fidélité",
        "refs": [
          "19:54-55",
          "2:125-129"
        ],
        "recit": "Il est décrit comme fidèle à sa promesse et appelle sa famille à la prière.",
        "question": "Est-ce que je respecte mes engagements ?"
      },
      {
        "id": "prophetes-9",
        "nom": "Ishaq (Isaac)",
        "ar": "إسحاق",
        "theme": "Bénédiction",
        "refs": [
          "11:71-73",
          "37:112-113"
        ],
        "recit": "Sa naissance est annoncée à la famille d’Ibrahim et il est présenté comme prophète.",
        "question": "Sais-je accueillir les bienfaits avec reconnaissance ?"
      },
      {
        "id": "prophetes-10",
        "nom": "Yaqoub (Jacob)",
        "ar": "يعقوب",
        "theme": "Espérance",
        "refs": [
          "12:83-87",
          "12:96-100"
        ],
        "recit": "Il exprime sa peine à Allah tout en gardant espoir de retrouver ses fils.",
        "question": "Puis-je espérer sans nier ma peine ?"
      },
      {
        "id": "prophetes-11",
        "nom": "Youssouf (Joseph)",
        "ar": "يوسف",
        "theme": "Patience et pardon",
        "refs": [
          "12:23-35",
          "12:89-101"
        ],
        "recit": "Il traverse l’injustice puis pardonne à ses frères lorsqu’il les retrouve.",
        "question": "Que ferais-je du pouvoir de me venger ?"
      },
      {
        "id": "prophetes-12",
        "nom": "Ayyoub (Job)",
        "ar": "أيوب",
        "theme": "Endurance",
        "refs": [
          "21:83-84",
          "38:41-44"
        ],
        "recit": "Il invoque Allah dans l’épreuve et sa patience est louée.",
        "question": "Comment demander de l’aide sans perdre espoir ?"
      },
      {
        "id": "prophetes-13",
        "nom": "Chouayb",
        "ar": "شعيب",
        "theme": "Justice économique",
        "refs": [
          "11:84-95",
          "7:85-93"
        ],
        "recit": "Il appelle son peuple à la fidélité dans les mesures et les échanges.",
        "question": "Suis-je équitable dans mes transactions ?"
      },
      {
        "id": "prophetes-14",
        "nom": "Moussa (Moïse)",
        "ar": "موسى",
        "theme": "Courage",
        "refs": [
          "20:9-48",
          "28:14-35",
          "18:60-82"
        ],
        "recit": "Il est appelé à affronter Pharaon et apprend aussi les limites de son savoir.",
        "question": "Quand dois-je agir malgré la peur ?"
      },
      {
        "id": "prophetes-15",
        "nom": "Haroun (Aaron)",
        "ar": "هارون",
        "theme": "Fraternité",
        "refs": [
          "20:29-36",
          "20:90-94"
        ],
        "recit": "Il soutient Moussa et avertit le peuple lors de l’épisode du veau.",
        "question": "Comment soutenir quelqu’un sans renoncer à mes principes ?"
      },
      {
        "id": "prophetes-16",
        "nom": "Dhoul-Kifl",
        "ar": "ذو الكفل",
        "theme": "Patience",
        "refs": [
          "21:85-86",
          "38:48"
        ],
        "recit": "Il est cité parmi les patients et les gens de bien ; aucun récit détaillé n’est donné.",
        "question": "Comment cultiver la patience dans mes obligations ?"
      },
      {
        "id": "prophetes-17",
        "nom": "Dawoud (David)",
        "ar": "داود",
        "theme": "Justice et repentir",
        "refs": [
          "38:17-26",
          "21:78-79"
        ],
        "recit": "Il reçoit la sagesse et revient vers Allah après l’épisode des plaideurs.",
        "question": "Suis-je prêt à revoir mon jugement ?"
      },
      {
        "id": "prophetes-18",
        "nom": "Soulayman (Salomon)",
        "ar": "سليمان",
        "theme": "Gratitude et pouvoir",
        "refs": [
          "27:15-44",
          "38:30-40"
        ],
        "recit": "Il reçoit un royaume et reconnaît que les bienfaits constituent une épreuve.",
        "question": "Comment utiliser mes avantages au service du bien ?"
      },
      {
        "id": "prophetes-19",
        "nom": "Ilyas",
        "ar": "إلياس",
        "theme": "Monothéisme",
        "refs": [
          "37:123-132"
        ],
        "recit": "Il invite son peuple à délaisser Baal et à adorer Allah.",
        "question": "Qu’est-ce qui détourne mes priorités ?"
      },
      {
        "id": "prophetes-20",
        "nom": "Al-Yasa",
        "ar": "اليسع",
        "theme": "Droiture",
        "refs": [
          "6:86",
          "38:48"
        ],
        "recit": "Il est cité parmi les figures favorisées et les gens de bien ; le texte ne détaille pas son histoire.",
        "question": "Que signifie rester droit dans le quotidien ?"
      },
      {
        "id": "prophetes-21",
        "nom": "Younous (Jonas)",
        "ar": "يونس",
        "theme": "Retour à Allah",
        "refs": [
          "21:87-88",
          "37:139-148"
        ],
        "recit": "Dans la détresse, il reconnaît son tort et invoque Allah.",
        "question": "Puis-je reconnaître mes torts sans désespérer ?"
      },
      {
        "id": "prophetes-22",
        "nom": "Zakariya",
        "ar": "زكريا",
        "theme": "Invocation",
        "refs": [
          "19:2-11",
          "3:38-41"
        ],
        "recit": "Il demande une descendance malgré son âge avancé.",
        "question": "Comment garder l’espérance quand les moyens semblent limités ?"
      },
      {
        "id": "prophetes-23",
        "nom": "Yahya",
        "ar": "يحيى",
        "theme": "Piété",
        "refs": [
          "19:7-15"
        ],
        "recit": "Il reçoit le jugement dès l’enfance et est décrit comme pieux et bienveillant envers ses parents.",
        "question": "Comment unir bienveillance et responsabilité ?"
      },
      {
        "id": "prophetes-24",
        "nom": "Issa (Jésus)",
        "ar": "عيسى",
        "theme": "Miséricorde et signes",
        "refs": [
          "19:27-36",
          "3:45-55",
          "5:110-115"
        ],
        "recit": "Il annonce son statut de serviteur et prophète d’Allah ; ses signes sont accomplis par permission divine.",
        "question": "Comment comprendre les signes sans oublier leur source ?"
      },
      {
        "id": "prophetes-25",
        "nom": "Muhammad (Ahmad)",
        "ar": "محمد · أحمد",
        "theme": "Transmission",
        "refs": [
          "33:40",
          "48:29",
          "61:6",
          "21:107"
        ],
        "recit": "Il est présenté comme messager, sceau des prophètes et miséricorde pour les mondes.",
        "question": "Comment transmettre avec patience et miséricorde ?"
      }
    ]
  },
  {
    "id": "femmes",
    "nom": "Femmes",
    "ar": "النساء",
    "items": [
      {
        "id": "femmes-1",
        "nom": "Maryam (Marie)",
        "ar": "مريم",
        "theme": "Foi et chasteté",
        "refs": [
          "19:16-36",
          "66:12",
          "3:42-47"
        ],
        "recit": "Elle reçoit l’annonce de la naissance d’Issa et traverse l’épreuve de son retour auprès des siens.",
        "question": "Comment tenir bon lorsque je suis incompris ?"
      },
      {
        "id": "femmes-2",
        "nom": "Épouse d’Adam (Hawwa)",
        "ar": "زوج آدم",
        "theme": "Repentir",
        "refs": [
          "2:35-37",
          "7:19-25"
        ],
        "recit": "Elle partage l’épreuve d’Adam et tous deux reconnaissent leur faute.",
        "question": "Puis-je assumer ma responsabilité sans rejeter la faute sur autrui ?"
      },
      {
        "id": "femmes-3",
        "nom": "Épouse de Pharaon (Assia)",
        "ar": "امرأة فرعون",
        "theme": "Résistance",
        "refs": [
          "66:11",
          "28:9"
        ],
        "recit": "Elle demande à Allah de la sauver de Pharaon et de son œuvre.",
        "question": "Comment préserver mes convictions dans un environnement hostile ?"
      },
      {
        "id": "femmes-4",
        "nom": "Reine de Saba (Bilqis)",
        "ar": "ملكة سبأ",
        "theme": "Discernement",
        "refs": [
          "27:22-44"
        ],
        "recit": "Elle consulte ses notables puis reconnaît Allah à l’issue de sa rencontre avec Soulayman.",
        "question": "Suis-je capable de changer d’avis face à un élément nouveau ?"
      },
      {
        "id": "femmes-5",
        "nom": "Mère de Moussa",
        "ar": "أم موسى",
        "theme": "Confiance",
        "refs": [
          "28:7-13",
          "20:38-40"
        ],
        "recit": "Elle reçoit l’inspiration de confier son enfant au fleuve et le retrouve ensuite.",
        "question": "Comment agir lorsque l’inquiétude me domine ?"
      },
      {
        "id": "femmes-6",
        "nom": "Sœur de Moussa",
        "ar": "أخت موسى",
        "theme": "Vigilance",
        "refs": [
          "28:11-13",
          "20:40"
        ],
        "recit": "Elle suit son frère à distance et contribue à son retour auprès de sa mère.",
        "question": "Comment aider avec discrétion et discernement ?"
      },
      {
        "id": "femmes-7",
        "nom": "Épouse de Moussa",
        "ar": "زوج موسى",
        "theme": "Engagement familial",
        "refs": [
          "28:23-29"
        ],
        "recit": "Moussa aide deux femmes puis épouse l’une des filles de leur père.",
        "question": "Comment faire preuve de respect dans mes relations ?"
      },
      {
        "id": "femmes-8",
        "nom": "Épouse d’Ibrahim (Sarah)",
        "ar": "امرأة إبراهيم",
        "theme": "Espérance",
        "refs": [
          "11:71-73",
          "51:29-30"
        ],
        "recit": "Elle reçoit l’annonce inattendue de la naissance d’Ishaq.",
        "question": "Suis-je ouvert aux bienfaits inattendus ?"
      },
      {
        "id": "femmes-9",
        "nom": "Épouse d’Al-Aziz",
        "ar": "امرأة العزيز",
        "theme": "Responsabilité",
        "refs": [
          "12:23-35",
          "12:50-53"
        ],
        "recit": "Elle tente de séduire Youssouf et finit par reconnaître ce qu’elle a fait.",
        "question": "Puis-je avouer mon tort sans chercher d’excuse ?"
      },
      {
        "id": "femmes-10",
        "nom": "Épouse de Nouh",
        "ar": "امرأة نوح",
        "theme": "Responsabilité personnelle",
        "refs": [
          "66:10"
        ],
        "recit": "Elle est citée comme exemple de refus malgré son lien avec un serviteur vertueux.",
        "question": "Est-ce que je confonds proximité avec des personnes vertueuses et vertu personnelle ?"
      },
      {
        "id": "femmes-11",
        "nom": "Épouse de Lout",
        "ar": "امرأة لوط",
        "theme": "Responsabilité personnelle",
        "refs": [
          "66:10",
          "7:83"
        ],
        "recit": "Elle fait partie des personnes qui ne sont pas sauvées malgré son lien avec Lout.",
        "question": "Sur quoi reposent mes propres choix ?"
      },
      {
        "id": "femmes-12",
        "nom": "Épouse d’Imran",
        "ar": "امرأة عمران",
        "theme": "Dévouement",
        "refs": [
          "3:35-37"
        ],
        "recit": "Elle voue son enfant à Allah et accueille la naissance de Maryam.",
        "question": "Comment accueillir ce qui diffère de mes attentes ?"
      },
      {
        "id": "femmes-13",
        "nom": "Épouse de Zakariya",
        "ar": "امرأة زكريا",
        "theme": "Espérance",
        "refs": [
          "21:89-90",
          "19:5-9"
        ],
        "recit": "La naissance de Yahya est annoncée malgré la stérilité évoquée par Zakariya.",
        "question": "Comment vivre avec une attente incertaine ?"
      },
      {
        "id": "femmes-14",
        "nom": "Épouse d’Abou Lahab",
        "ar": "امرأة أبي لهب",
        "theme": "Complicité",
        "refs": [
          "111:1-5"
        ],
        "recit": "Elle est associée à Abou Lahab dans la sourate Al-Masad.",
        "question": "Est-ce que je cautionne des actes nuisibles par loyauté ?"
      },
      {
        "id": "femmes-15",
        "nom": "Femme venue se plaindre",
        "ar": "التي تجادلك",
        "theme": "Justice",
        "refs": [
          "58:1-4"
        ],
        "recit": "Allah entend la plainte d’une femme au sujet de son époux.",
        "question": "Sais-je écouter une personne qui fait valoir ses droits ?"
      },
      {
        "id": "femmes-16",
        "nom": "Épouses du Prophète",
        "ar": "أزواج النبي",
        "theme": "Responsabilité",
        "refs": [
          "33:28-34",
          "66:1-5"
        ],
        "recit": "Le texte leur rappelle des responsabilités liées à leur position.",
        "question": "Comment assumer une responsabilité particulière ?"
      },
      {
        "id": "femmes-17",
        "nom": "Épouse de Zayd",
        "ar": "زوج زيد",
        "theme": "Conventions sociales",
        "refs": [
          "33:37"
        ],
        "recit": "Le verset aborde le mariage après la séparation de Zayd et son épouse dans le contexte de l’adoption.",
        "question": "Suis-je capable de distinguer une convention d’un principe ?"
      },
      {
        "id": "femmes-18",
        "nom": "Femmes de la ville",
        "ar": "نسوة في المدينة",
        "theme": "Jugement social",
        "refs": [
          "12:30-32"
        ],
        "recit": "Elles commentent la conduite de l’épouse d’Al-Aziz puis rencontrent Youssouf.",
        "question": "Est-ce que je juge trop vite une situation que je connais mal ?"
      }
    ]
  },
  {
    "id": "sages",
    "nom": "Sages et figures exemplaires",
    "ar": "الصالحون والحكماء",
    "items": [
      {
        "id": "sages-1",
        "nom": "Luqman",
        "ar": "لقمان",
        "theme": "Sagesse et éducation",
        "refs": [
          "31:12-19"
        ],
        "recit": "Il transmet à son fils des conseils sur la foi, la conduite et l’humilité.",
        "question": "Quels principes voudrais-je transmettre ?"
      },
      {
        "id": "sages-2",
        "nom": "Serviteur rencontré par Moussa (Al-Khidr)",
        "ar": "عبد من عبادنا",
        "theme": "Limites du savoir",
        "refs": [
          "18:65-82"
        ],
        "recit": "Moussa accompagne un serviteur à qui Allah a donné une connaissance particulière.",
        "question": "Quelles conclusions ai-je tirées sans disposer de tout le contexte ?"
      },
      {
        "id": "sages-3",
        "nom": "Croyant de la famille de Pharaon",
        "ar": "مؤمن آل فرعون",
        "theme": "Courage moral",
        "refs": [
          "40:28-45"
        ],
        "recit": "Il prend la parole pour défendre Moussa et avertir son peuple.",
        "question": "Quand faut-il prendre la parole malgré la pression ?"
      },
      {
        "id": "sages-4",
        "nom": "Homme venu du bout de la cité",
        "ar": "رجل من أقصى المدينة",
        "theme": "Défense de la vérité",
        "refs": [
          "36:20-27"
        ],
        "recit": "Il exhorte son peuple à suivre les messagers.",
        "question": "Comment défendre une conviction sans chercher de récompense ?"
      },
      {
        "id": "sages-5",
        "nom": "Imran",
        "ar": "عمران",
        "theme": "Famille",
        "refs": [
          "3:33-36",
          "66:12"
        ],
        "recit": "Son nom est associé à une famille choisie et à Maryam.",
        "question": "Quelles valeurs est-ce que je cultive dans ma famille ?"
      },
      {
        "id": "sages-6",
        "nom": "Zayd",
        "ar": "زيد",
        "theme": "Conventions sociales",
        "refs": [
          "33:37"
        ],
        "recit": "Il est nommé dans le récit qui traite des conséquences juridiques de l’adoption.",
        "question": "Comment distinguer habitudes sociales et justice ?"
      },
      {
        "id": "sages-7",
        "nom": "Deux hommes croyants",
        "ar": "رجلان",
        "theme": "Confiance et courage",
        "refs": [
          "5:20-26"
        ],
        "recit": "Ils exhortent leur peuple à entrer et à placer sa confiance en Allah.",
        "question": "Comment encourager les autres quand ils ont peur ?"
      },
      {
        "id": "sages-8",
        "nom": "Compagnon croyant des deux jardins",
        "ar": "المحاور المؤمن",
        "theme": "Détachement",
        "refs": [
          "18:32-44"
        ],
        "recit": "Il rappelle à son interlocuteur que ses biens ne garantissent ni permanence ni supériorité.",
        "question": "Comment conseiller quelqu’un sans mépris ?"
      },
      {
        "id": "sages-9",
        "nom": "Jeune compagnon de Moussa",
        "ar": "فتى موسى",
        "theme": "Recherche du savoir",
        "refs": [
          "18:60-64"
        ],
        "recit": "Il accompagne Moussa lors du voyage qui précède sa rencontre avec le serviteur.",
        "question": "Sais-je apprendre avec attention ?"
      },
      {
        "id": "sages-10",
        "nom": "Personne possédant une connaissance du Livre",
        "ar": "الذي عنده علم من الكتاب",
        "theme": "Savoir",
        "refs": [
          "27:38-40"
        ],
        "recit": "Elle annonce pouvoir apporter le trône ; Soulayman reconnaît une faveur divine.",
        "question": "Comment utiliser le savoir sans en tirer vanité ?"
      }
    ]
  },
  {
    "id": "dirigeants",
    "nom": "Rois et dirigeants",
    "ar": "الملوك والحكام",
    "items": [
      {
        "id": "dirigeants-1",
        "nom": "Dhoul-Qarnayn",
        "ar": "ذو القرنين",
        "theme": "Justice",
        "refs": [
          "18:83-98"
        ],
        "recit": "Il mène plusieurs voyages et répond à la demande d’un peuple menacé.",
        "question": "Comment utiliser une autorité pour protéger plutôt que dominer ?"
      },
      {
        "id": "dirigeants-2",
        "nom": "Talout",
        "ar": "طالوت",
        "theme": "Compétence",
        "refs": [
          "2:246-251"
        ],
        "recit": "Sa désignation comme roi est contestée en raison de sa fortune limitée ; le texte souligne son savoir et ses capacités.",
        "question": "Quels critères est-ce que j’utilise pour choisir un dirigeant ?"
      },
      {
        "id": "dirigeants-3",
        "nom": "Roi d’Égypte à l’époque de Youssouf",
        "ar": "الملك",
        "theme": "Discernement",
        "refs": [
          "12:43-56"
        ],
        "recit": "Il sollicite l’interprétation de son rêve puis confie une responsabilité à Youssouf.",
        "question": "Suis-je capable de confier une tâche à une personne plus compétente ?"
      },
      {
        "id": "dirigeants-4",
        "nom": "Al-Aziz d’Égypte",
        "ar": "العزيز",
        "theme": "Responsabilité",
        "refs": [
          "12:21-29"
        ],
        "recit": "Le notable qui accueille Youssouf intervient après l’accusation portée contre lui.",
        "question": "Comment juger avec équité lorsque ma famille est impliquée ?"
      },
      {
        "id": "dirigeants-5",
        "nom": "Tubba’",
        "ar": "تبع",
        "theme": "Mémoire historique",
        "refs": [
          "44:37",
          "50:14"
        ],
        "recit": "Le Coran mentionne le peuple de Tubba’ sans développer la biographie de son dirigeant.",
        "question": "Que puis-je apprendre des civilisations disparues ?"
      }
    ]
  },
  {
    "id": "opposants",
    "nom": "Opposants et contre-exemples",
    "ar": "المكذبون والطغاة",
    "items": [
      {
        "id": "opposants-1",
        "nom": "Pharaon",
        "ar": "فرعون",
        "theme": "Arrogance du pouvoir",
        "refs": [
          "28:3-6",
          "28:38-42",
          "79:15-26"
        ],
        "recit": "Il opprime une partie de son peuple et revendique une autorité démesurée.",
        "question": "Comment réagis-je lorsqu’on conteste mon autorité ?"
      },
      {
        "id": "opposants-2",
        "nom": "Qaroun",
        "ar": "قارون",
        "theme": "Arrogance liée à la richesse",
        "refs": [
          "28:76-82"
        ],
        "recit": "Il possède de grandes richesses et attribue son acquisition au savoir qu’il détient.",
        "question": "Lorsque je réussis, est-ce que je reconnais aussi ce que j’ai reçu ?"
      },
      {
        "id": "opposants-3",
        "nom": "Haman",
        "ar": "هامان",
        "theme": "Complicité",
        "refs": [
          "28:38",
          "40:36-37"
        ],
        "recit": "Il reçoit des ordres de Pharaon et apparaît à ses côtés dans le récit.",
        "question": "Est-ce que j’examine les ordres auxquels j’obéis ?"
      },
      {
        "id": "opposants-4",
        "nom": "Jalout",
        "ar": "جالوت",
        "theme": "Force et domination",
        "refs": [
          "2:249-251"
        ],
        "recit": "Il affronte les forces de Talout et Dawoud le vainc.",
        "question": "Est-ce que je confonds puissance et légitimité ?"
      },
      {
        "id": "opposants-5",
        "nom": "As-Samiri",
        "ar": "السامري",
        "theme": "Égarement",
        "refs": [
          "20:85-97"
        ],
        "recit": "Il est impliqué dans l’épisode du veau pendant l’absence de Moussa.",
        "question": "Comment vérifier ce qui m’est présenté comme vérité ?"
      },
      {
        "id": "opposants-6",
        "nom": "Abou Lahab",
        "ar": "أبو لهب",
        "theme": "Hostilité",
        "refs": [
          "111:1-5"
        ],
        "recit": "La sourate Al-Masad dénonce son attitude et l’inutilité de sa richesse face au jugement.",
        "question": "Comment réagir à un message qui dérange mes intérêts ?"
      },
      {
        "id": "opposants-7",
        "nom": "Azar",
        "ar": "آزر",
        "theme": "Idolâtrie",
        "refs": [
          "6:74"
        ],
        "recit": "Ibrahim interpelle celui que le verset désigne comme son père au sujet des idoles.",
        "question": "Mes habitudes héritées échappent-elles à toute remise en question ?"
      },
      {
        "id": "opposants-8",
        "nom": "Roi opposé à Ibrahim (Nemrod)",
        "ar": "الذي حاج إبراهيم",
        "theme": "Arrogance",
        "refs": [
          "2:258"
        ],
        "recit": "Un homme doté d’un royaume dispute avec Ibrahim au sujet de son Seigneur.",
        "question": "Est-ce que je cherche la vérité ou seulement à gagner un débat ?"
      },
      {
        "id": "opposants-9",
        "nom": "Fils d’Adam ayant tué son frère",
        "ar": "ابن آدم",
        "theme": "Jalousie",
        "refs": [
          "5:27-31"
        ],
        "recit": "Après le récit de deux offrandes, l’un des fils menace puis tue son frère.",
        "question": "Comment reconnaître la jalousie avant qu’elle ne gouverne mes actes ?"
      },
      {
        "id": "opposants-10",
        "nom": "Propriétaire des deux jardins",
        "ar": "صاحب الجنتين",
        "theme": "Attachement matériel",
        "refs": [
          "18:32-44"
        ],
        "recit": "Il se croit à l’abri de la disparition de ses jardins et doute de l’Heure.",
        "question": "Quelles possessions est-ce que je crois permanentes ?"
      },
      {
        "id": "opposants-11",
        "nom": "Homme ayant délaissé les signes",
        "ar": "الذي آتيناه آياتنا",
        "theme": "Passions",
        "refs": [
          "7:175-176"
        ],
        "recit": "Il se détourne des signes reçus et suit ses passions.",
        "question": "Est-ce que je mets en pratique ce que je sais ?"
      },
      {
        "id": "opposants-12",
        "nom": "Homme hostile au message",
        "ar": "الذي خلقته وحيدا",
        "theme": "Mauvaise foi",
        "refs": [
          "74:11-26"
        ],
        "recit": "Le texte décrit un homme comblé qui réfléchit puis dénigre le message.",
        "question": "Est-ce que mes intérêts influencent mon jugement ?"
      }
    ]
  },
  {
    "id": "epreuves",
    "nom": "Personnages éprouvés",
    "ar": "المبتلون",
    "items": [
      {
        "id": "epreuves-1",
        "nom": "Fils de Nouh",
        "ar": "ابن نوح",
        "theme": "Refus du conseil",
        "refs": [
          "11:42-46"
        ],
        "recit": "Il refuse de monter dans l’arche malgré l’appel de son père.",
        "question": "Comment recevoir un conseil qui remet en cause mes certitudes ?"
      },
      {
        "id": "epreuves-2",
        "nom": "Frères de Youssouf",
        "ar": "إخوة يوسف",
        "theme": "Jalousie et repentir",
        "refs": [
          "12:8-18",
          "12:89-98"
        ],
        "recit": "Ils écartent Youssouf puis reconnaissent leur faute des années plus tard.",
        "question": "Comment réparer une injustice que j’ai commise ?"
      },
      {
        "id": "epreuves-3",
        "nom": "Frère de Youssouf (Benyamin)",
        "ar": "أخو يوسف",
        "theme": "Séparation",
        "refs": [
          "12:69-76"
        ],
        "recit": "Youssouf accueille son frère et lui révèle leur lien avant l’épisode de la coupe.",
        "question": "Comment préserver les liens familiaux dans l’épreuve ?"
      },
      {
        "id": "epreuves-4",
        "nom": "Fils d’Adam victime de son frère",
        "ar": "ابن آدم",
        "theme": "Injustice",
        "refs": [
          "5:27-31"
        ],
        "recit": "Il refuse de répondre à la menace par la même agression.",
        "question": "Comment garder mes valeurs face à une injustice ?"
      },
      {
        "id": "epreuves-5",
        "nom": "Compagnons de prison de Youssouf",
        "ar": "صاحبا السجن",
        "theme": "Espérance",
        "refs": [
          "12:36-42"
        ],
        "recit": "Deux détenus lui racontent leurs rêves et reçoivent un rappel avant leur interprétation.",
        "question": "Comment garder un sens à la vie dans l’incertitude ?"
      },
      {
        "id": "epreuves-6",
        "nom": "Homme passant devant une cité détruite",
        "ar": "الذي مر على قرية",
        "theme": "Résurrection",
        "refs": [
          "2:259"
        ],
        "recit": "Un homme s’interroge sur le retour à la vie d’une cité détruite puis reçoit un signe.",
        "question": "Que m’apprend ce récit sur les limites de ma perception ?"
      },
      {
        "id": "epreuves-7",
        "nom": "Uzayr",
        "ar": "عزير",
        "theme": "Croyances",
        "refs": [
          "9:30"
        ],
        "recit": "Il est nommé dans une controverse religieuse ; le verset ne raconte pas sa vie.",
        "question": "Comment distinguer ce que dit le texte de ce qui lui est attribué ?"
      },
      {
        "id": "epreuves-8",
        "nom": "Deux orphelins",
        "ar": "غلامين يتيمين",
        "theme": "Protection",
        "refs": [
          "18:82"
        ],
        "recit": "Un mur est redressé afin de protéger un trésor appartenant à deux orphelins.",
        "question": "Comment protéger les droits de personnes absentes ou vulnérables ?"
      },
      {
        "id": "epreuves-9",
        "nom": "Compagnon du Prophète dans la grotte",
        "ar": "صاحبه",
        "theme": "Confiance",
        "refs": [
          "9:40"
        ],
        "recit": "Le Prophète rassure celui qui se trouve avec lui dans la grotte.",
        "question": "Comment rassurer une personne dans la difficulté ?"
      }
    ]
  },
  {
    "id": "groupes",
    "nom": "Peuples et groupes",
    "ar": "الأقوام والجماعات",
    "items": [
      {
        "id": "groupes-1",
        "nom": "Gens de la caverne",
        "ar": "أصحاب الكهف",
        "theme": "Préservation de la foi",
        "refs": [
          "18:9-26"
        ],
        "recit": "Des jeunes croyants se réfugient dans une caverne et leur récit devient un signe.",
        "question": "Qu’est-ce que je suis prêt à préserver face à la pression ?"
      },
      {
        "id": "groupes-2",
        "nom": "Gens du fossé",
        "ar": "أصحاب الأخدود",
        "theme": "Persécution",
        "refs": [
          "85:4-10"
        ],
        "recit": "Le texte dénonce ceux qui persécutent les croyants autour du fossé.",
        "question": "Comment refuser l’injustice commise au nom du pouvoir ?"
      },
      {
        "id": "groupes-3",
        "nom": "Gens du jardin",
        "ar": "أصحاب الجنة",
        "theme": "Avarice",
        "refs": [
          "68:17-33"
        ],
        "recit": "Ils projettent de récolter sans laisser de part au pauvre et découvrent leur perte.",
        "question": "Est-ce que je réserve une place aux autres dans mes projets ?"
      },
      {
        "id": "groupes-4",
        "nom": "Gens de la cité",
        "ar": "أصحاب القرية",
        "theme": "Rejet des messagers",
        "refs": [
          "36:13-29"
        ],
        "recit": "Les habitants rejettent les envoyés malgré l’appel d’un homme de la cité.",
        "question": "Comment éviter de suivre une opinion collective sans l’examiner ?"
      },
      {
        "id": "groupes-5",
        "nom": "Gens du sabbat",
        "ar": "أصحاب السبت",
        "theme": "Contournement",
        "refs": [
          "7:163-166"
        ],
        "recit": "Une communauté est éprouvée au sujet de la pêche le jour du sabbat.",
        "question": "Est-ce que je respecte l’esprit d’une règle ou seulement sa lettre ?"
      },
      {
        "id": "groupes-6",
        "nom": "Gens de l’éléphant",
        "ar": "أصحاب الفيل",
        "theme": "Fragilité du pouvoir",
        "refs": [
          "105:1-5"
        ],
        "recit": "Leur entreprise est mise en échec dans la sourate Al-Fil.",
        "question": "Est-ce que je confonds moyens matériels et maîtrise du résultat ?"
      },
      {
        "id": "groupes-7",
        "nom": "Magiciens de Pharaon",
        "ar": "السحرة",
        "theme": "Transformation",
        "refs": [
          "20:65-73",
          "7:113-126"
        ],
        "recit": "Après avoir vu le signe de Moussa, ils croient malgré les menaces de Pharaon.",
        "question": "Suis-je prêt à changer de position lorsque les faits l’exigent ?"
      },
      {
        "id": "groupes-8",
        "nom": "Apôtres d’Issa",
        "ar": "الحواريون",
        "theme": "Engagement",
        "refs": [
          "3:52",
          "5:111-115"
        ],
        "recit": "Ils répondent à l’appel d’Issa et demandent une table venue du ciel.",
        "question": "Comment traduire ma conviction en engagement ?"
      },
      {
        "id": "groupes-9",
        "nom": "Trois hommes dont le repentir est accepté",
        "ar": "الثلاثة الذين خلفوا",
        "theme": "Repentir",
        "refs": [
          "9:118"
        ],
        "recit": "Ils traversent une grande détresse avant qu’Allah accueille leur repentir.",
        "question": "Comment reprendre le chemin après un manquement ?"
      },
      {
        "id": "groupes-10",
        "nom": "Gens de Saba",
        "ar": "سبأ",
        "theme": "Gratitude",
        "refs": [
          "34:15-19"
        ],
        "recit": "Ils bénéficient de jardins puis se détournent et subissent une dispersion.",
        "question": "Est-ce que je considère mes bienfaits comme acquis ?"
      },
      {
        "id": "groupes-11",
        "nom": "Peuple de Nouh",
        "ar": "قوم نوح",
        "theme": "Obstination",
        "refs": [
          "71:1-28"
        ],
        "recit": "Le récit décrit leurs réactions aux appels répétés de Nouh.",
        "question": "Qu’est-ce qui me rend fermé à un conseil répété ?"
      },
      {
        "id": "groupes-12",
        "nom": "Peuple de ‘Ad",
        "ar": "عاد",
        "theme": "Arrogance collective",
        "refs": [
          "7:65-72",
          "41:15-16"
        ],
        "recit": "Ils se montrent arrogants et rejettent l’appel de Houd.",
        "question": "Comment une société peut-elle confondre puissance et supériorité ?"
      },
      {
        "id": "groupes-13",
        "nom": "Peuple de Thamoud",
        "ar": "ثمود",
        "theme": "Transgression",
        "refs": [
          "7:73-79",
          "91:11-15"
        ],
        "recit": "Ils rejettent Salih et portent atteinte à la chamelle.",
        "question": "Comment éviter de banaliser une faute commise collectivement ?"
      },
      {
        "id": "groupes-14",
        "nom": "Peuple de Lout",
        "ar": "قوم لوط",
        "theme": "Transgression collective",
        "refs": [
          "26:160-175",
          "7:80-84"
        ],
        "recit": "Ils refusent l’avertissement de Lout.",
        "question": "Comment examiner mes comportements même s’ils sont banalisés ?"
      },
      {
        "id": "groupes-15",
        "nom": "Gens de Madyan",
        "ar": "مدين",
        "theme": "Justice commerciale",
        "refs": [
          "11:84-95"
        ],
        "recit": "Chouayb les appelle à l’équité dans les mesures et les échanges.",
        "question": "Est-ce que je profite de l’ignorance d’autrui dans un échange ?"
      },
      {
        "id": "groupes-16",
        "nom": "Gens d’Al-Ayka",
        "ar": "أصحاب الأيكة",
        "theme": "Justice économique",
        "refs": [
          "26:176-191"
        ],
        "recit": "Chouayb appelle les gens d’Al-Ayka à ne pas léser les autres.",
        "question": "Comment reconnaître un avantage obtenu injustement ?"
      },
      {
        "id": "groupes-17",
        "nom": "Enfants d’Israël",
        "ar": "بنو إسرائيل",
        "theme": "Alliance et responsabilité",
        "refs": [
          "2:40-61"
        ],
        "recit": "Le texte rappelle des bienfaits, des engagements et plusieurs épisodes de leur histoire.",
        "question": "Comment tenir les engagements dont je bénéficie ?"
      },
      {
        "id": "groupes-18",
        "nom": "Quraysh",
        "ar": "قريش",
        "theme": "Reconnaissance",
        "refs": [
          "106:1-4"
        ],
        "recit": "La sourate évoque leurs voyages, la nourriture et la sécurité, puis appelle à l’adoration.",
        "question": "Quels bienfaits ordinaires est-ce que j’oublie ?"
      },
      {
        "id": "groupes-19",
        "nom": "Yajouj et Majouj",
        "ar": "يأجوج ومأجوج",
        "theme": "Protection",
        "refs": [
          "18:94-99",
          "21:96"
        ],
        "recit": "Ils sont évoqués dans le récit de la construction d’une barrière et à propos de sa disparition.",
        "question": "Comment protéger une communauté sans prétendre tout contrôler ?"
      },
      {
        "id": "groupes-20",
        "nom": "Gens d’Ar-Rass",
        "ar": "أصحاب الرس",
        "theme": "Mémoire",
        "refs": [
          "25:38",
          "50:12"
        ],
        "recit": "Ils sont cités parmi des peuples anciens sans récit détaillé.",
        "question": "Comment tirer une leçon d’un rappel sans inventer les détails manquants ?"
      }
    ]
  },
  {
    "id": "invisibles",
    "nom": "Anges et djinns",
    "ar": "الملائكة والجن",
    "items": [
      {
        "id": "invisibles-1",
        "nom": "Jibril",
        "ar": "جبريل",
        "theme": "Révélation",
        "refs": [
          "2:97-98",
          "66:4"
        ],
        "recit": "Le texte indique qu’il fait descendre le message sur le cœur du Prophète par permission d’Allah.",
        "question": "Quelle place est-ce que j’accorde à l’écoute du message ?"
      },
      {
        "id": "invisibles-2",
        "nom": "Mikail",
        "ar": "ميكال",
        "theme": "Foi dans les anges",
        "refs": [
          "2:98"
        ],
        "recit": "Il est nommé aux côtés de Jibril ; sa fonction n’est pas détaillée dans ce verset.",
        "question": "Comment distinguer ce que je sais de ce que je suppose ?"
      },
      {
        "id": "invisibles-3",
        "nom": "Malik",
        "ar": "مالك",
        "theme": "Responsabilité",
        "refs": [
          "43:77"
        ],
        "recit": "Il est interpellé par les habitants de l’Enfer.",
        "question": "Que m’inspire ce rappel sur les conséquences des choix ?"
      },
      {
        "id": "invisibles-4",
        "nom": "Harout",
        "ar": "هاروت",
        "theme": "Épreuve",
        "refs": [
          "2:102"
        ],
        "recit": "Il est nommé avec Marout dans le passage relatif à Babylone, qui évoque l’épreuve et l’avertissement avant l’enseignement.",
        "question": "Comment réagir face à une connaissance qui peut être mal employée ?"
      },
      {
        "id": "invisibles-5",
        "nom": "Marout",
        "ar": "ماروت",
        "theme": "Épreuve",
        "refs": [
          "2:102"
        ],
        "recit": "Il est nommé avec Harout dans le même passage qui avertit du danger de l’apprentissage de la magie.",
        "question": "Suis-je attentif aux limites éthiques du savoir ?"
      },
      {
        "id": "invisibles-6",
        "nom": "Ange de la mort",
        "ar": "ملك الموت",
        "theme": "Mortalité",
        "refs": [
          "32:11"
        ],
        "recit": "Il est désigné par sa fonction, sans prénom dans le Coran.",
        "question": "Que signifie pour moi le caractère limité de la vie ?"
      },
      {
        "id": "invisibles-7",
        "nom": "Iblis",
        "ar": "إبليس",
        "theme": "Orgueil",
        "refs": [
          "7:11-18",
          "18:50",
          "38:71-85"
        ],
        "recit": "Il refuse de se prosterner et invoque sa prétendue supériorité ; le texte le rattache aux djinns.",
        "question": "Suis-je capable de reconnaître la vérité quand mon ego est touché ?"
      },
      {
        "id": "invisibles-8",
        "nom": "Ifrit",
        "ar": "عفريت",
        "theme": "Puissance",
        "refs": [
          "27:38-40"
        ],
        "recit": "Un ifrit parmi les djinns propose d’apporter le trône à Soulayman.",
        "question": "Comment distinguer capacité et sagesse ?"
      },
      {
        "id": "invisibles-9",
        "nom": "Djinns ayant écouté le Coran",
        "ar": "نفر من الجن",
        "theme": "Écoute",
        "refs": [
          "72:1-15",
          "46:29-32"
        ],
        "recit": "Des djinns écoutent le Coran et réagissent à son message.",
        "question": "Est-ce que j’écoute pour comprendre ou pour confirmer mes idées ?"
      }
    ]
  },
  {
    "id": "animaux",
    "nom": "Animaux des récits",
    "ar": "الحيوانات",
    "items": [
      {
        "id": "animaux-1",
        "nom": "Huppe de Soulayman",
        "ar": "الهدهد",
        "theme": "Observation",
        "refs": [
          "27:20-28"
        ],
        "recit": "Elle rapporte à Soulayman ce qu’elle a observé au sujet du royaume de Saba.",
        "question": "Comment vérifier une information avant d’agir ?"
      },
      {
        "id": "animaux-2",
        "nom": "Fourmi",
        "ar": "نملة",
        "theme": "Vigilance",
        "refs": [
          "27:18-19"
        ],
        "recit": "Elle avertit les autres fourmis du passage des troupes ; Soulayman remercie Allah.",
        "question": "Comment prévenir les autres d’un risque avec bienveillance ?"
      },
      {
        "id": "animaux-3",
        "nom": "Corbeau",
        "ar": "غراب",
        "theme": "Apprentissage",
        "refs": [
          "5:31"
        ],
        "recit": "Allah envoie un corbeau qui montre comment enfouir le corps.",
        "question": "Suis-je prêt à apprendre même d’une source inattendue ?"
      },
      {
        "id": "animaux-4",
        "nom": "Poisson de Younous",
        "ar": "الحوت",
        "theme": "Délivrance",
        "refs": [
          "37:139-148"
        ],
        "recit": "Le poisson avale Younous et son récit évoque ensuite sa délivrance.",
        "question": "Comment réagir lorsque je me sens enfermé dans une situation ?"
      },
      {
        "id": "animaux-5",
        "nom": "Chamelle de Salih",
        "ar": "ناقة الله",
        "theme": "Respect des signes",
        "refs": [
          "7:73-79",
          "91:11-15"
        ],
        "recit": "Elle est présentée comme un signe dont le peuple doit respecter l’intégrité.",
        "question": "Sais-je respecter les limites qui protègent le bien commun ?"
      },
      {
        "id": "animaux-6",
        "nom": "Chien des gens de la caverne",
        "ar": "كلبهم",
        "theme": "Récit de la caverne",
        "refs": [
          "18:18-22"
        ],
        "recit": "Il apparaît à l’entrée de la caverne dans la description des jeunes croyants.",
        "question": "Quels détails du récit sont explicitement donnés et lesquels ne le sont pas ?"
      },
      {
        "id": "animaux-7",
        "nom": "Vache des enfants d’Israël",
        "ar": "البقرة",
        "theme": "Obéissance",
        "refs": [
          "2:67-73"
        ],
        "recit": "Le récit rapporte les questions successives entourant l’ordre d’immoler une vache.",
        "question": "Est-ce que certaines de mes questions servent à repousser une action ?"
      },
      {
        "id": "animaux-8",
        "nom": "Âne de l’homme de la cité",
        "ar": "حمارك",
        "theme": "Résurrection",
        "refs": [
          "2:259"
        ],
        "recit": "L’animal fait partie des signes montrés à l’homme après son retour à la vie.",
        "question": "Quelles limites de ma compréhension ce récit met-il en évidence ?"
      },
      {
        "id": "animaux-9",
        "nom": "Poisson du récit de Moussa",
        "ar": "حوتهما",
        "theme": "Recherche du savoir",
        "refs": [
          "18:60-64"
        ],
        "recit": "Sa disparition marque le lieu auquel Moussa et son compagnon retournent.",
        "question": "Suis-je attentif aux indices quand je cherche à comprendre ?"
      },
      {
        "id": "animaux-10",
        "nom": "Oiseaux d’Ibrahim",
        "ar": "الطير",
        "theme": "Résurrection",
        "refs": [
          "2:260"
        ],
        "recit": "Ils sont évoqués dans le signe que reçoit Ibrahim lorsqu’il demande comment les morts sont rendus à la vie.",
        "question": "Comment exprimer une question sincère pour mieux comprendre ?"
      }
    ]
  }
];
const PERSONNAGES_LIENS = [
  [
    "opposants-2",
    "prophetes-18",
    "Deux rapports à la richesse : mérite revendiqué et reconnaissance."
  ],
  [
    "opposants-1",
    "femmes-3",
    "Au sein d’un même foyer, deux attitudes opposées face au pouvoir."
  ],
  [
    "opposants-1",
    "sages-3",
    "L’autorité qui menace et le courage de la contredire."
  ],
  [
    "prophetes-11",
    "epreuves-2",
    "Jalousie, injustice, reconnaissance de la faute et pardon."
  ],
  [
    "prophetes-14",
    "sages-2",
    "Un prophète et un serviteur : apprendre à reconnaître les limites de son savoir."
  ],
  [
    "opposants-10",
    "sages-8",
    "La possession des biens et le rappel de leur caractère provisoire."
  ],
  [
    "prophetes-6",
    "opposants-8",
    "Deux façons d’argumenter sur le pouvoir et la souveraineté."
  ],
  [
    "dirigeants-2",
    "opposants-4",
    "Le contraste entre critères de leadership et puissance militaire."
  ],
  [
    "opposants-5",
    "groupes-7",
    "Une épreuve collective et deux réactions à ce qui est présenté comme un signe."
  ],
  [
    "prophetes-1",
    "invisibles-7",
    "Deux réactions à la faute ou au refus : repentir et orgueil."
  ],
  [
    "femmes-3",
    "femmes-10",
    "Deux situations familiales qui illustrent la responsabilité individuelle."
  ],
  [
    "femmes-3",
    "femmes-11",
    "La foi n’est pas déterminée par la conduite du conjoint."
  ],
  [
    "prophetes-18",
    "femmes-4",
    "Pouvoir, discernement et reconnaissance d’Allah."
  ],
  [
    "prophetes-17",
    "prophetes-18",
    "Le jugement et le savoir dans l’exercice du pouvoir."
  ],
  [
    "prophetes-11",
    "femmes-9",
    "La tentation, la résistance puis la reconnaissance du tort."
  ],
  [
    "groupes-3",
    "groupes-10",
    "Les bienfaits matériels et la reconnaissance."
  ],
  [
    "prophetes-3",
    "epreuves-1",
    "Un même événement, deux choix face à un avertissement."
  ],
  [
    "prophetes-14",
    "femmes-5",
    "La délivrance de Moussa et la confiance de sa mère."
  ],
  [
    "groupes-7",
    "opposants-1",
    "Changer de conviction malgré la pression du pouvoir."
  ],
  [
    "prophetes-21",
    "animaux-4",
    "Un même récit : invocation dans l’épreuve et délivrance."
  ],
  [
    "prophetes-18",
    "animaux-1",
    "Un dirigeant, un messager et la vérification d’un rapport."
  ],
  [
    "prophetes-6",
    "animaux-10",
    "L’invocation et le signe de la résurrection."
  ]
];
