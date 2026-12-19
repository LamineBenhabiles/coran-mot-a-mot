# Charte de conception — Coran mot à mot

Version 3.9 · 18 décembre 2026

Cette charte fixe les règles communes du site. Elle s’applique à toute nouvelle rubrique, mise à jour, carte, illustration, interaction et modification de navigation. Toute exception doit être justifiée par le fonctionnement de l’écran et documentée.

## Règles non négociables

Cette charte est normative, non une simple liste de préférences. Avant toute contribution, lire ce document et les instructions du dépôt (AGENTS.md). Les critères suivants priment sur les choix locaux d’un module :

1. **Un seul site, une seule expérience.** Toute évolution s'inscrit dans l'un des cinq univers, adopte le modèle d'écran et les composants communs, conserve les repères et le comportement déjà appris. Faire évoluer le composant commun avant de multiplier les exceptions locales.
2. **Le Coran et son fil d’or en premier.** Le lecteur doit pouvoir suivre la progression de la sourate sans perdre sa place. La fidélité aux versets, aux références et aux nuances du texte prime sur la recherche d'une symétrie, d'un thème ou d'un effet visuel.
3. **Une carte tient dans l'écran.** La carte plein écran, son en-tête, ses commandes et la navigation restent entièrement visibles et stables ; seul le contenu s'adapte. Pour un texte éditorial de transition, réduire la taille de police au besoin avant d'envisager un défilement interne ; respecter la lisibilité et l'agrandissement demandé. Le texte coranique arabe garde sa taille de lecture choisie et son intégrité.
4. **Une action, un sens, un symbole.** Un cœur valide une partie lue, une étoile enregistre un favori. Un même geste a le même résultat partout. Un écran secondaire ne modifie pas implicitement la progression.
5. **Aucune régression silencieuse.** Conserver les textes, sources, routes, favoris, historiques, réglages et thèmes. Ne déclarer une vérification réussie que si elle a été effectivement effectuée ; documenter les limites et les exceptions.

## 1. Intention

- Faciliter la lecture, la compréhension et la méditation du Coran, sans distraire le lecteur.
- Privilégier une interface mobile, calme, moderne et épurée.
- Mettre en premier le texte coranique et le sens, puis les outils utiles au moment opportun.
- Ne jamais perdre le fil conducteur propre à la sourate : chaque aide pédagogique doit éclairer sa progression d’ensemble, sans imposer des liens que le texte ne justifie pas.
- Une interaction doit avoir une raison d’être ; aucune décoration ne doit se faire passer pour un bouton.

## 2. Architecture

| Univers | Destination | Contenus |
|---|---|---|
| Lire | index.html | Reprise, progression, sourates → catégories → Ḥizb → Fil d’or global |
| Explorer | explorer.html | Atlas coranique, personnages et prophètes, thèmes, questions, paraboles, annonces, Sîra |
| Apprendre | vocabulaire.html | Mots, racines, familles de sens, révision, progression |
| Pratiquer | pratiquer.html | Tesbih, noms d’Allah, invocations, situations quotidiennes |
| Mon espace | espace.html | Activité, favoris, Khatm, attestations, réglages, transfert |

- Le menu principal est commun à toutes les pages via assets/lecture.js. Le registre `CoranUI.routes` est la source unique des destinations, intitulés français/arabe, univers actifs et parents de retour. Ne pas réintroduire de second menu complet, ni les anciens `nav.onglets` dans les pages.
- Un contenu a une destination principale ; les autres rubriques peuvent y renvoyer, sans le dupliquer.
- Les racines Explorer, Apprendre, Pratiquer et Mon espace ont exactement le même modèle de catalogue que Pratiquer : titre bilingue commun, groupes de destinations, une surface par groupe, lignes avec icône, intitulé, description et chevron. Utiliser `main.univers`, `.group-label`, `.univers-grid` et `.tile` avec `assets/univers.css` et `assets/design-system.css`, sans réintroduire de bandeau de sous-onglets, de grille parallèle ou de variante décorative propre à un univers. Lire conserve son catalogue de sourates, sa reprise et ses filtres, mais partage la même enveloppe et le même traitement du titre. Les écrans de travail spécialisés conservent leurs gestes et contenus.
- Apprendre s’ouvre sur les destinations Mots, Familles de sens, Réviser mes mots et Progression. Les liens directs `#apprendre`, `#familles`, `#familles/<id>`, `#revision`, `#progression` et les anciens liens de niveau restent fonctionnels. Un seul sous-écran s’affiche à la fois, avec un titre et un retour contextuel ; le menu principal reste apparent. Aucune modification des mots, des familles, de la progression ni des cartes de révision.
- Accueil = lecture : pas d’empilement de raccourcis éditoriaux. L’action de reprise ou de début de lecture précède les indicateurs personnels. Ceux-ci restent consultables sans concurrencer le catalogue des sourates ; l’ordre Sourates → Catégories → Ḥizb → Fil d’or global est maintenu.
- Deux niveaux de navigation autant que possible. Un seul retour contextuel visible, avec une flèche et le nom de sa destination ; pas de retour redondant sur les pages racines des cinq univers.
- Revenir à la page ou à la fiche d’origine, avec son ancre et ses paramètres, lorsque le parcours interne est identifié ; préserver son état et sa position autant que possible. En accès direct, revenir au parent explicite de la rubrique, sans dépendre d’un historique externe.
- Centraliser cette convention dans assets/lecture.js. Précédent / Suivant dans le lecteur désignent uniquement les cartes ou versets ; fermer un panneau reste une action distincte.
- Le menu personnalisé reste optionnel. Ne jamais écraser les choix ni les historiques existants.

- Exception demandée : un accès direct « Le Coran à travers Al-Fâtiha » sous la reprise, avant les indicateurs personnels. Destination fatiha.html, dans Lire, distincte du Fil d’or global. Catalogue bilingue reprenant les surfaces et lignes du Fil d’or global (assets/fil-or-global.css) : une surface unique présentant les sept versets d’Al-Fâtiha comme entrées cliquables, sans en-têtes intermédiaires, Al-Fâtiha en lien simple, sous-familles en séparateurs non interactifs dans la vue de détail. Conserver les 114 liens vers les lecteurs existants et le retour au catalogue. Classification pédagogique provisoire, non canonique ; validation exégétique distincte. Aucun changement des cinq univers ni des filtres existants.
- Cellule de sourate unique : dans « Le Coran à travers Al-Fâtiha » et le « Fil d’or global », chaque sourate s’affiche avec la même cellule que le catalogue Sourates (`carteSourate`, via `celluleSourate` dans assets/carte-sourate.js : nom français et arabe, nombre de versets, lieu, prosternation, compteur des parties, étoile favorite). Ne pas recréer de ligne de sourate propre à une rubrique. Dans le Fil d’or, toucher la cellule ouvre la lecture dans le parcours (CarteCadre) avec retour à la même étape. Chaque vue de détail se termine par des liens vers l’élément voisin (verset précédent / suivant d’Al-Fâtiha, parcours précédent / suivant) ; le retour au catalogue remet le focus sur l’élément quitté.
- « Le Coran à travers Al-Fâtiha » sans sous-titres (demande de Lamine, 2026-12-19) : l’en-tête d’un verset ne montre que le texte du verset, sans titre numéroté français ni arabe. Navigation en dossiers : les sept versets → (versets 5, 6, 7) sous-dossiers nommés par le fragment du verset, ou par le nom du groupe sans numéro quand il n’y a pas de fragment (verset 6) → cellules de sourate. Les titres numérotés restent dans le HTML comme données, la page les retire à l’affichage.
- Fil d’or global (demande de Lamine, 2026-12-19) : pas de texte entre les cellules de sourate. Les phrases de liaison du parcours sont réunies en tête dans une cellule « Ce que disent les versets / ما تقوله الآيات », même modèle que les résumés de l’onglet Thèmes : un point par étape, pastilles de référence qui ouvrent le passage. Sous la cellule, la liste des sourates (cellules communes) et, seul ajout, le repère « À lire avec ». Le fil conducteur de chaque sourate reste accessible par le compteur des parties de sa cellule.

## 3. Carte et gestes : convention obligatoire

Référence technique : fonction navigationCarte dans assets/lecture.js, lecteur de versets dans assets/extras.js, parcours dans assets/parcours.js, lecteur intégré dans assets/carte-cadre.js.

- Toute série de cartes utilise navigationCarte(surface, avancer, active, options), avec +1 = suivante et -1 = précédente. Ne pas créer de gestionnaire tactile séparé.
- Le réglage unique « Sens des cartes » (Réglages → Lecture), mémorisé sur l’appareil par la clé navigation-cartes-v1, s’applique aux cartes de lecture, aux parcours de versets, aux révisions, aux noms d’Allah, aux annonces, aux personnages, aux paraboles, aux récits comparés et aux miroirs.
- Horizontal (par défaut, sens existant de lecture du muṣḥaf) : glisser à droite = suivante, glisser à gauche = précédente.
- Vertical : glisser vers le haut = suivante, glisser vers le bas = précédente. Un déplacement = une seule carte, transition courte et discrète (180 ms, réduite à zéro si le système demande moins d’animations).
- Clavier : flèche gauche/bas = suivante, droite/haut = précédente ; ne pas intercepter les champs ni le défilement d’un contenu long.
- Hauteur des cartes plein écran : une carte de lecture, de transition, de révision ou de parcours occupe au plus la zone visible entre son bord supérieur et la navigation du bas, marge de sécurité et zones sûres iOS comprises. Sa hauteur extérieure reste stable d’une carte à la suivante ; jamais de hauteur minimale seule qui laisse le contenu agrandir la carte ou passer sous les commandes. Tenir compte de la fenêtre visuelle, du changement de taille, de la rotation et de la hauteur réelle de la barre. Réserver l’espace de l’en-tête et des contrôles dans cette hauteur. Pour les cartes de transition et leurs contenus éditoriaux, mesurer le texte affiché et réduire automatiquement la police seulement si nécessaire, en choisissant la plus grande taille lisible qui tient ; rétablir la taille normale à la carte suivante ou quand l’espace augmente. Préserver un seuil de lisibilité et le zoom utilisateur ; sur une fenêtre exceptionnellement petite ou des textes agrandis, permettre le défilement interne en dernier recours. Ne jamais diminuer la taille arabe du lecteur de versets, couper une phrase ou cacher une commande pour faire tenir une carte. Tester aussi les textes les plus longs.
- Un seul verset, ou un fragment d’un long verset, à la fois ; les fragments se suivent dans leur ordre. Ne jamais sauter de verset ou de fragment.
- Toucher hors d’un mot retourne la carte arabe/français lorsque la carte possède deux faces ; toucher un mot ouvre sa fiche. Un swipe ne doit ni retourner la carte ni ouvrir un mot.
- Les listes ordinaires, recherches, fiches longues et contenus déroulants conservent leur scroll naturel. Dans une carte dont le contenu est trop long, faire défiler la zone interne jusqu’au bord avant de naviguer, sans agrandir la carte extérieure.
- Les pincements, gestes diagonaux et gestes dans les contrôles spécialisés ne changent pas de carte.
- Ne jamais terminer une lecture, valider une attestation, supprimer des données ou effectuer un acte irréversible par un swipe. « Terminer » est une action distincte et explicite.
- Dans le Tesbih en cartes, une formule est indépendante des fragments du verset servant de support. Dans le sens sélectionné, chaque balayage avant ou appui sur Suivant décompte exactement une répétition tant que l'objectif courant n'est pas atteint, y compris sur la dernière formule ou si une seule formule est sélectionnée. À zéro, passer à la formule suivante si elle existe sans saut ni double avance ; sur la dernière, afficher Terminer, qui ferme la séance uniquement sur action explicite. Le bouton Précédent navigue entre les formules sans modifier les comptes. Une copie animée de carte ne reçoit aucun geste. Les objectifs et les comptes existants sont conservés.
- Exception : le déplacement des perles du chapelet représente une interaction de comptage, pas une navigation entre cartes ; il conserve son geste propre et le choix de direction. Les gestes de fermeture des panneaux restent également propres à ces panneaux.

## 4. Contrôles et accessibilité

- Une seule commande visible par action et par écran. Si l’action est fréquente, elle reste directement accessible. Réunir les fonctions secondaires dans un menu ou un panneau contextuel.
- Conserver les boutons Précédent / Suivant comme alternative accessible aux gestes et rendre leurs états indisponibles explicites. Un indicateur de position suffit.
- Les boutons « Terminer », « Commencer » ou « Reprendre » correspondent à une action réelle et sont clairement distingués du changement de carte.
- Une cible tactile d’au moins 44 × 44 px ; libellé accessible pour toute icône ; focus visible ; pas d’interaction dépendant du survol.
- Utiliser des boutons pour une action, des liens pour une destination ; éviter les zones de clic imbriquées. Un texte informatif n’est pas un bouton.
- Pas de boutons inactifs sans explication, de liens en double, ni de texte qui répète inutilement ce qui est visible.
- Vérifier les écrans de 320 à 430 px, la rotation, les zones de sécurité iOS, les textes agrandis et l’utilisation clavier.

## 5. Identité visuelle

### Système de design commun

| Modèle de référence | Utilisation | Structure et comportement obligatoires |
|---|---|---|
| Catalogue | Sourates, Explorer, Apprendre, Pratiquer | Titre unique, regroupements utiles, tuiles/listes cohérentes, défilement naturel, menu principal commun |
| Carte plein écran | Verset, transition, révision, nom d'Allah, annonce, parcours | En-tête compact, contenu central, commandes communes dans un espace réservé, navigation et compteur accessibles ; hauteur stable |
| Fiche contextuelle | Mot, perspective, repère, connexion de l'Atlas | Un seul panneau, détail à la demande, fermeture cohérente, retour exact au contexte initial |
| Tableau de bord | Mon espace, activité, Khatm, favoris, progression | Même enveloppe et titres, états lisibles, historique et actions clairement distincts, défilement naturel |

Choisir le modèle d'écran avant d'écrire le code. La carte de verset est la référence pour la lecture ; Al-Baqara est la référence pour les transitions ; Pratiquer est la référence unique pour les catalogues des univers ; les vues de suivi de Mon espace servent de référence pour les tableaux de bord. Un module spécialisé (graphe, calendrier, perles) conserve son interaction propre, mais partage l'enveloppe, les couleurs, les commandes et les règles de retour.

| Élément commun | Convention technique |
|---|---|
| Largeur maximale des pages de catalogue/tableau de bord | `--ui-width: 660px` ; les lecteurs et panneaux plein écran ont leur propre enveloppe |
| Espacements | Échelle commune : 4, 8, 12, 16, 24, 32 px ; utiliser les variables `--ui-space-*` |
| Coins arrondis | `--ui-radius: 18px` pour les cartes ; `--ui-control-radius: 12px` pour les commandes ordinaires |
| Zone tactile | `--ui-touch: 44px` au minimum |
| Thèmes et états | Variables sémantiques communes ; distinguer actif, sélectionné, désactivé, lu et favori par forme ou texte, pas seulement par couleur |

Les valeurs communes sont définies dans `assets/design-system.css`. Ne pas redéfinir ces valeurs dans chaque page. Lorsqu'une nouvelle variante est réellement nécessaire, la documenter et la centraliser. Une fonctionnalité n'introduit pas de nouvelle typographie, couleur ou iconographie indépendante.


- `assets/design-system.css` fournit la palette de base, les échelles d’espacement, le rayon des cartes et contrôles, le traitement du focus et la largeur de la page. `lecture.js` assure le chargement commun, y compris pour les lecteurs intégrés. Les six thèmes, les couleurs du texte et les préférences restent ceux du projet.
- Quatre familles : catalogue (tuiles et listes au défilement naturel), carte de lecture/révision (hauteur stable, commandes visibles, débordement intérieur si nécessaire), fiche contextuelle (le même panneau et un retour à l’origine), tableau de bord (progression, historique, réglages). N’ajouter un style local que lorsqu’il correspond à une interaction propre : graphe, calendrier, chapelet, etc.
- Chaque page possède un seul titre de destination, en français et en arabe suivant la langue. La marque « Le Coran mot à mot » reste le titre de l’accueil, pas celui de toutes les rubriques. Les retours et les navigations de cartes restent distincts. Les catalogues Explorer, Apprendre, Pratiquer et Mon espace partagent le même composant de présentation et regroupent les entrées selon l’intention du lecteur ; ne pas répéter les mêmes fonctionnalités dans plusieurs catalogues.
- Une étoile signifie exclusivement un favori (verset ou sourate) : contour = non enregistré, remplissage = enregistré. Un cœur représente exclusivement une partie intégralement lue. Le repère de consolation utilise une bulle de parole, pas un cœur. Ne pas utiliser un cœur pour l’ajout aux favoris ni comme décoration. Les identifiants techniques historiques, les clés de favoris et les compteurs sont conservés. L’ampoule ouvre la compréhension, le réseau ouvre l’Atlas, le marque-page repère la reprise et l’engrenage ouvre les réglages. Ne pas ajouter un symbole sans légende accessible.
- Le fil d’or du site est la lecture : comprendre, explorer, apprendre et pratiquer enrichissent le passage ; la consultation d’une connexion ou d’une fiche ne doit pas valider une lecture, et le retour retrouve l’origine. Les cinq univers restent accessibles ; le menu personnalisé et les raccourcis choisis restent disponibles.

- Réutiliser les variables de thème --bg, --card, --ink, --mut, --red, --line, --ok et les couleurs sémantiques existantes. Ne pas imposer de couleur claire ou sombre indépendante du thème.
- Literata pour le français ; Amiri / Amiri Quran pour l’arabe. Respecter les diacritiques, la direction RTL, les mots et les espacements du texte coranique.
- Le texte arabe des versets est grand dès le premier affichage et respecte la taille choisie. Ne jamais le réduire pour faire tenir un verset. Mesurer avec les polices et signes réellement affichés ; conserver le découpage existant aux signes d’arrêt du muṣḥaf. Si une portion indivisible déborde, autoriser le défilement. Les bornes des fragments déjà calculés restent stables durant la session.
- Surfaces simples, bordures fines, contraste lisible, hiérarchie typographique claire ; grille de 4/8 px pour les espacements. Préférer des rayons de 12–18 px pour les cartes et panneaux.
- Les six thèmes existants (Clair, Sombre, Soir, Kenzy, Djohra, Kaaba) restent compatibles. Tester particulièrement Clair et Kaaba.
- Relief et accent par thème (Lamine, 2026-12-19) : quatre plans distincts dans chaque thème, fond de page (lueur légère de l'accent en haut, `--ui-fond-page`) < cartes (reflet + `--ui-ombre-carte`) < carte principale « Reprendre » (dégradé `--fond2`→`--fond1`, bord haut plus lumineux, `--ui-ombre-forte`) ; la barre du bas est un plan posé au-dessus (`--ui-barre`, flou). L'accent du thème (`--ui-accent` = `--red`) porte les points focaux : libellé et barre de progression de la reprise (`--ui-accent-vif` sur fond foncé, contraste ≥ 4,5), pastilles des icônes de parcours (`--ui-accent-doux`), onglet actif (teinte + trait). Variables dans la dernière section de `assets/design-system.css` ; ne pas recréer de couleur propre à une page.
- Parcours de l'accueil (Lamine, 2026-12-19) : titre et sous-titre français groupés à gauche, titre arabe seul à droite ; le sous-titre arabe n'est affiché qu'en mode arabe seul. Phrase d'accroche plus petite et plus douce. Réglages et chapelet sur une même ligne en haut à droite (à gauche en mode arabe), à 16 px du bord ; le titre de l'accueil s'aligne sur le bord des cartes.
- Ces décisions valent pour tout le site (Lamine, 2026-12-19) : lignes des catalogues (Explorer, Pratiquer, Mon espace, Apprendre) et groupes de Thèmes = français à gauche, titre arabe seul à droite, description arabe seulement en mode arabe ; icônes en pastille d'accent ; destination principale (.tile.feature) traitée comme la carte « Reprendre » ; reflet + ombre douce sur toutes les surfaces de contenu ; réglages à 16 px du bord sur chaque page. Toute nouvelle page reprend ces règles.
- Éviter les images décoratives de personnages coraniques. Pour les icônes, reprendre le style de traits commun existant et une légende accessible.
- Un titre de page clair, une seule action principale, aucune surenchère visuelle. Hiérarchie par l'espace, la taille et le contraste plutôt que par des encadrements, badges et ombres répétés. Le catalogue privilégie des lignes cliquables avec icône, intitulé, description utile et séparateur, réunies sur une surface par groupe ; la destination principale peut avoir une teinte discrète. Ne pas subdiviser chaque indicateur informatif en une carte ou un bouton. Dans la liste des sourates, distinguer les commandes cliquables (compteur de parties, étoile) des métadonnées sans action (nombre de versets, lieu, signe de prosternation). Préserver l'accès direct aux commandes existantes. Pour les états actifs, employer une teinte et un libellé renforcé plutôt qu'une accumulation d'indicateurs. Les animations servent la compréhension et respectent prefers-reduced-motion.

## 6. Repères contextuels de lecture

- Les paraboles, miracles, signes et prophéties sont identifiés par une annotation éditoriale explicite (sourate, début et fin du passage), jamais par simple détection d’un mot. Le lecteur commun des 114 sourates reprend toutes les paraboles de la galerie et des exemples supplémentaires explicitement introduits dans le Coran ; les signes et miracles forment une sélection raisonnée et non exhaustive, distincte des paraboles. Une sourate peut ne comporter aucun repère : ne pas forcer la classification. Les délivrances, signes annoncés et avertissements sont distingués des miracles narrés. Les prophéties (annonces explicites concernant un événement futur dans le récit ou au moment de la révélation) ont leur catégorie propre ; ne pas présenter une annonce comme un fait déjà survenu ni présumer une réalisation extérieure au texte. Une preuve, une leçon (عبرة) ou un signe (آية) ne devient pas automatiquement un miracle. Les signes de la création sont étiquetés comme signes, sans prétendre établir une théorie scientifique. Les défis du Coran sont des signes de la révélation, non des événements physiques. Les comparaisons pédagogiques explicites peuvent relever des paraboles au sens large. Le lien vers la galerie n’apparaît que si une fiche correspondante existe.
- Un repère discret, dans l’en-tête de la carte, indique la catégorie (doré pour parabole, vert émeraude pour miracle ou signe, violet doux pour prophétie, rose terre pour rectification, bleu cyan doux pour consolation) et la progression en versets du passage. Il reste identique sur les fragments d’un même verset ; il disparaît hors du passage. L’étiquette textuelle distingue les catégories, même sans couleur.
- Rectification · تصحيح : identifier par annotation éditoriale le reproche explicite d’un acte ou d’une attitude, ou la prévention d’une erreur clairement décrite. Distinguer « Manquement ou reproche explicite » et « Prévention ou mise au point » : ne pas supposer la faute passée sans indication textuelle. Les simples prescriptions, les discours d’autrui sans adresse ou validation divine explicite, et les situations ambiguës ne sont pas automatiquement classés. La fiche présente « Ce qui est corrigé » et « L’attitude enseignée », en français et arabe, avec une référence précise et un contexte si nécessaire. Cinq familles « Éducation divine des croyants » dans l’Atlas, de type rectification ; les occurrences avec métadonnées bilingues sont la source unique des repères. La sélection de décembre 2026 est de 117 passages (178 versets, 40 sourates), issue d’une revue des 114 sourates par relevé des appels et candidats lexicaux, non exhaustive. Quand un autre repère existe, garder une seule étiquette visible (Rectification · +1), conserver l’ancien repère et sa galerie dans le même tiroir. Ne pas ajouter un bouton permanent. Depuis le détail de rectification, ouvrir la famille correspondante dans le même Atlas avec filtre ; le réseau général reste accessible.
- Consolation · تسلية : distinguer le réconfort divin de la correction d’une attitude. Identifier une adresse rassurante, un soutien explicitement lié à une épreuve, un réconfort rapporté dans un récit ou une promesse explicite de sécurité et de joie. Respecter le locuteur lorsqu’il est identifiable (ne pas attribuer arbitrairement les paroles de 19:24 ou 7:49), les destinataires et les conditions ; ne pas interpréter l’annonce de sécurité comme l’absence de souffrance terrestre, ni la tristesse comme une faute en soi. Fiche bilingue « L’épreuve ou le contexte » et « Le réconfort apporté », avec la référence ; les cinq familles de l’Atlas sont la source unique des annotations. Sélection de décembre 2026 : 83 passages (137 versets, 41 sourates), issue d’un balayage des 6 236 versets et d’une relecture des candidats ; sélection éditoriale non exhaustive, sans attribution de tafsir non vérifiée. Exemple : 3:176 relève de la consolation, 3:175 relève de la rectification et du soutien dans l’épreuve. Si plusieurs repères coexistent, conserver un seul badge (rectification prioritaire), indiquer +n et permettre d’ouvrir chaque fiche et sa famille Atlas dans le même tiroir. Ne modifier ni le texte arabe ni la traduction ni les gestes de lecture.
- Le repère ouvre une explication facultative dans le même tiroir que la fiche d’un mot (#sheet / #sb / #scrim), avec les mêmes modalités de fermeture. Ne jamais ajouter de panneau sous la carte ni modifier sa hauteur pour cette explication. Pendant sa lecture, suspendre le défilement automatique et les gestes de changement de carte ; fermer au changement de verset ou de face. Conserver la taille arabe et le fragment en cours.
- Respecter les références du Coran, distinguer récit, contexte et interprétation ; ne pas ajouter de détails incertains. Les signes de la création et les métaphores ne sont pas automatiquement étiquetés « miracle » ou « parabole ». Décembre 2026 : passage en revue du corpus de 6 236 versets, relevé lexical de 398 candidats, 76 nouveaux passages annotés, 2 signes reclassés en prophéties. Cette sélection reste non exhaustive. Pour 3:13, préserver l’incertitude sur les pronoms (voir le Tafsir d’Al-Tabari) ; proposer 8:44 dans les échos sans imposer de conciliation. Les explications sont des reformulations bilingues, pas des traductions ; les références de chaque fiche sont issues du texte coranique du dépôt et les points difficiles sont à vérifier avec une source de référence.

### Galerie des paraboles

- Une fiche lisible d'un seul regard : référence, image et enseignement, puis une seule action principale pour lire le passage complet. Le mot à observer, la comparaison et la méditation sont accessibles au choix dans des rubriques repliées.
- Le catalogue est organisé en familles d'images et filtrable par thème ou référence. Conserver les 32 fiches et les 16 comparaisons existantes sans modifier le texte coranique. Le retour depuis la fiche ouverte en lecture mène au verset d'origine ; depuis le catalogue, retour logique vers Explorer.
- Le contenu éditorial long défile naturellement, sans transformer les rubriques en cartes obligatoires ni ajouter de gestes spécifiques.

### Le fil d’or : principe pédagogique fondamental de chaque sourate

- Avant de rédiger le parcours d’une sourate, lire la sourate entière dans son ordre et dégager un fil conducteur propre à celle-ci, appuyé sur ses versets. Ne pas juxtaposer des résumés de thèmes. Identifier la question directrice ou le mouvement d’ensemble, les changements de destinataires et de discours, ainsi que les reprises et les échos internes réellement attestés. Si plusieurs axes sont nécessaires, les articuler sans réduire la sourate à une idée unique.
- Dans « Comprendre », présenter la progression globale ; dans les cartes de transition, faire percevoir à chaque étape la place du passage dans cette progression. Les deux parcours ont un même fil d’or à deux échelles : les grandes étapes de « Comprendre » regroupent les parties de lecture sans changer leurs bornes, et chaque carte de transition se rattache à l'étape correspondante. Ne pas créer un second découpage concurrent ou une explication qui contredit le parcours. La première carte annonce le point de départ et le fil à suivre ; chaque carte suivante relie ce qui précède à ce qui commence et explique l’apport du nouveau passage à l’ensemble. La dernière étape rend perceptible l’aboutissement ou la reprise du mouvement, lorsque le texte le permet.
- Pour chaque transition, répondre implicitement dans un bref paragraphe continu : d’où venons-nous, quel déplacement le texte opère-t-il, et que nous apporte ce passage pour comprendre la sourate ? Employer les liens attestés (récit, illustration, contraste, rappel, réponse, changement d’adresse ou de registre), avec des références précises. Ne pas inventer une intention divine, une chronologie ou un lien causal ; en cas de rupture ou de lien incertain, la signaler honnêtement. Les explications restent des propositions pédagogiques distinctes du texte et du tafsir.
- Préférer des titres qui expriment la progression plutôt que de simples catégories thématiques. Éviter les répétitions et la surcharge : préserver une carte lisible en un regard et le rythme de lecture. Les versions française et arabe doivent transmettre le même fil et les mêmes nuances.
- Relire toutes les transitions d’une sourate à la suite, puis les confronter à « Comprendre » et aux passages réels : le lecteur doit pouvoir raconter le chemin parcouru et situer chaque partie sans perdre le fil d’or. Une correction isolée ne doit jamais contredire les cartes voisines. Le pilote Al-Baqara sert de référence de méthode, pas de modèle thématique à imposer aux autres sourates.

### Transitions thématiques

**Exemple pédagogique de référence — Al-Baqara :** la présentation initiale du Livre comme guidance et des différentes attitudes à son égard (2:1–20) mène à l'appel adressé à l'humanité (2:21–29), puis au récit d'Adam et à la promesse de guidance (2:30–39). Le rappel du pacte aux enfants d'Israël et de l'octroi du Livre (2:40–61, notamment 2:40, 2:53) permet de poursuivre la réflexion sur la réponse à cette guidance. Il s'agit d'une lecture pédagogique appuyée sur les passages, et non d'une affirmation que tous les enfants d'Israël auraient refusé la guidance. Ce type de lien explicite et nuancé doit être recherché dans chaque sourate, sans transposer artificiellement le thème d'Al-Baqara aux autres.


- Un cœur correspond à une partie thématique dont tous les versets sont consultés, donc à une carte de transition (576 pour le Coran, 24 pour Al-Baqara). La consultation des transitions seules ne valide aucune lecture et ne crée aucun cœur. Distinguer deux moments : la carte de transition annonce l’étape qui commence ; la fin de la partie attribue le cœur, au moment où son dernier verset non lu s’affiche (pour un verset coupé en fragments, avec son dernier fragment). L’annonce du cœur nomme l’étape accomplie (« Étape k / t lue en entier · +1 cœur » et le titre de la partie, en français ou en arabe selon la langue), jamais l’étape suivante. Toucher le compteur de parties sur la liste des sourates ou dans le lecteur ouvre les cartes de transition de la sourate en plein écran, dans leur ordre, depuis la première ; depuis une transition, le compteur ouvre la carte correspondante. Prévoir Précédent / Suivant, gestes communs et sélection directe d'une étape, références, progression en versets et statut du cœur. Utiliser les titres, résumés et macro-étapes de transitions.js comme source unique, même si les transitions intercalées sont désactivées. « Lire le passage » ouvre le premier verset de la partie ; fermer restitue la vue et la position de départ. Ne pas ajouter de nouvelles cartes au parcours de lecture ni de menu. Les cartes de consultation présentent la rubrique principale de chaque transition, sans dupliquer les onglets secondaires du lecteur. La légende du tajwîd reste inchangée.

- Toutes les sourates suivent la méthode éprouvée avec Al-Baqara : une seule liaison narrative bilingue par partie, sans onglets, sans citation séparée, sans rappel à ouvrir. Chaque carte affiche les bornes, la grande étape du fil d’or propre à la sourate, un titre et un paragraphe de liaison. La première annonce le point de départ ; la dernière indique l’aboutissement ou la reprise lorsque le texte le permet. Mentionner les distinctions et les exceptions explicites, et ne pas imposer un lien causal. Une sourate brève ne nécessite pas de découpage supplémentaire. Les 24 cartes et huit grandes étapes d’Al-Baqara restent la référence de méthode.
- Le geste, la touche directionnelle ou les boutons Précédent/Suivant passent directement à la carte adjacente. Conserver la taille de la carte dans la fenêtre visible et ajuster la police à son contenu, y compris en arabe. Le défilement automatique tient compte du paragraphe. L’option de désactivation demeure disponible.
- La source commune transitions.js fournit les textes, titres, grandes étapes et axes en français et en arabe aux trois vues : cartes intercalées, consultation par le compteur, parcours « Comprendre » (qui peut apporter du contexte, du lexique et des enseignements complémentaires). Les 576 bornes de parties et les 6 236 versets restent inchangés.

- Conserver le découpage des parties existantes et sa correspondance avec « Comprendre ». Pour chaque partie, transitions.js fournit un titre, un résumé éditorial bilingue et un numéro de verset repère. Lire le texte ou la traduction de ce verset directement dans le corpus de la sourate, sans le reproduire dans les données éditoriales. Vérifier systématiquement que les bornes sont contiguës, que le repère appartient à la partie et que les 114 sourates sont couvertes.
- Le contenu éditorial est distinct du texte coranique ; le passage précédent n’est pas présenté comme nécessairement déjà lu. Respecter les deux langues, la progression, le défilement et la lisibilité mobile. Ne pas surcharger la carte par des répétitions.

## 7. Intégrité du contenu

- Ne jamais réécrire, retrancher ou décaler un verset, ni changer ses numéros, en-têtes, symboles de lecture ou traduction dans une modification d’interface.
- Reprendre les données coraniques existantes et le lecteur commun. Les paraphrases, interprétations, exercices et questions de méditation doivent être distingués du texte et de sa traduction.
- Une explication doit citer ses passages ; identifier les noms issus de la tradition et les points d’interprétation incertains. Ne pas fabriquer de références.
- Vérifier les bornes des références contre sourates.js et les sources avant publication.
- Respecter les préférences linguistiques français/arabe, le mode de lecture et la taille du texte.

## 8. Développement

- Les 114 sourates partagent lecture.js et extras.js : modifier le composant commun plutôt que copier du code dans chaque fichier.
- Réutiliser carte-cadre.js, parcours.js, carteRevision et les composants existants. La navigation et les interactions sont séparées des données.
- Aucun nouveau framework ni dépendance externe sans nécessité explicite.
- Toute nouvelle fonctionnalité doit être accessible depuis un des cinq univers et, si pertinente, ajoutée à l’index transversal de recherche.
- Ne jamais réinitialiser le localStorage, les favoris, le suivi, les réglages, les comptes tesbih ou les préférences. Maintenir les clés existantes et prévoir des migrations ciblées.
- Les ajouts doivent fonctionner hors ligne quand leur contenu est préchargé ; mettre à jour sw.js et sa version de cache sans effacer les données personnelles.
- Documenter dans cette charte toute évolution de convention et signaler les limitations réelles.

### Échos coraniques

- Les rapprochements sont des aides éditoriales, non un tafsir ni une équivalence entre versets : une relation précise, une référence inclusive et un angle distinct par passage, dans les deux langues.
- Les échos sont intégrés au tiroir des repères et à la lampe existante ; par défaut repliés si une explication est présente. Une famille à la fois, trois destinations visibles puis extension volontaire. L'accès direct au réseau général utilise le bouton Atlas décrit ci-dessous ; les repères d'expressions ouvrent leur famille.
- Le passage associé est consulté dans la carte commune en plein écran, sans changer la position de lecture ni les versets vus. Le retour ferme ce parcours, retrouve le tiroir et remet le focus sur le lien. Éviter les parcours imbriqués.
- Vérifier les références et les relations, ne pas forcer un rapprochement sur chaque verset. Ne jamais modifier le texte, la traduction ou le découpage pour les échos.

### Atlas coranique

- Destination principale : Explorer → Atlas coranique. Dans le lecteur principal, afficher l’icône de réseau immédiatement avant l’ampoule uniquement si le verset courant (même dans un fragment) possède au moins un autre passage lié dans une famille éditoriale. Ne jamais afficher un bouton sans destination documentée ; lorsque l’icône est absente, l’ampoule reprend sa place et les actions s’adaptent à la largeur. Pas de second lien vers l’Atlas dans les Échos. Aucun nouvel Atlas dans les lecteurs intégrés ou les cartes de transition.
- Dans Explorer, présenter la liste par défaut et conserver le réseau comme exploration facultative. Au plus cinq connexions par vue dans l’Atlas autonome. Sélectionner un nœud ou une ligne révèle son angle et un aperçu, puis permet de recentrer ou de consulter le passage complet avec CarteCadre.plein (sans changer la progression personnelle).
- Afficher les types de liens par texte et couleur ; les anciens échos restent thématiques tant qu'une qualification plus précise n'est pas documentée. Ne pas confondre racines et mots identiques, ni proximité et interprétation certaine. Aucun lien généré automatiquement.
- Dans le tiroir « Versets liés », réutiliser la source et les relations de l’Atlas, mais n’afficher que la liste défilante des passages associés, leur référence, leur sourate et leur point commun. Regrouper les liens vers une même référence exacte ; conserver les relations multiples. Aucun graphe, moteur de recherche, recentrage, légende séparée, aperçu imposé ni pagination dans ce tiroir. Un clic lit directement le passage associé au-dessus du tiroir et revient à la liste au même endroit, sans compter le passage comme lu. La fermeture native retrouve le verset, le fragment et la face d’origine. Le filtre de famille des repères et expressions reste accessible avec « Toutes les connexions ».
- Dans l’Atlas autonome, liste accessible équivalente, recherche par thème, sourate ou référence, historique de recentrage distinct du retour contextuel. Le graphe est un contrôle de sélection et non une série de cartes : pas de swipe dédié. Scroll naturel et cibles tactiles de 44 px.
- Réutiliser exclusivement la ligne JSON `echosCoraniques` de assets/extras.js (source commune au lecteur et à l'Atlas). L'Atlas la lit sans exécuter le code du lecteur ; les textes de versets sont chargés depuis les pages coraniques existantes. Toute nouvelle relation doit être vérifiée dans son contexte et bilingue. L'absence de lien indique seulement une sélection éditoriale non exhaustive.
- Contrôler les bornes, l'origine de lecture, les états sans connexions, le recentrage, le retour, les thèmes, les deux langues, l'accès clavier et le rendu à 320 px.

### Fil d’or global

- Entrée directe : Lire (accueil) → Fil d’or global, quatrième vue du catalogue après Sourates, Catégories et Ḥizb. Afficher le même catalogue et les mêmes parcours dans l’accueil et dans l’Atlas autonome (Explorer → Atlas coranique → Fil d’or global), avec un seul composant et une seule source de données. Conserver le retour à la liste, le filtre de lecture précédent, les liens profonds `?fil=0` à `?fil=7` et les versets liés par défaut dans l’Atlas. Masquer le tri et la recherche de sourates dans la vue Fil d’or. Aucun changement du menu principal, des catégories de Lire ou du tiroir des versets liés.
- Sept parcours pédagogiques : Connaître Allah, Accueillir la guidance, Comprendre les résistances humaines, Traverser les épreuves, Purifier son âme, Vivre avec justice et Revenir vers Allah. Chaque sourate figure une fois dans la classification principale. Ce classement non canonique n’est ni une chronologie de révélation, ni un tafsir, ni une prétention à l’équivalence ou à un ordre divin alternatif.
- Réutiliser directement les 114 axes bilingues de `self.axeTransitions` dans transitions.js. Données nouvelles dans assets/fil-or-global.js : sept familles ordonnées, une introduction par famille, 107 liaisons entre sourates et un passage repère par sourate. Chaque liaison cite les passages des deux sourates et indique leur complémentarité ou contraste sans imposer de causalité ni d’intention divine. Distinction explicite entre ce parcours et les échos verset à verset, dont la source reste extras.js.
- Catalogue sobre et liste ordonnée à défilement naturel, dans l’enveloppe du catalogue de Lire ou de l’Atlas existante ; aucune nouvelle gestuelle. Les références, la lecture d’une sourate et la lecture intégrale du parcours utilisent CarteCadre.plein avec atlas=1, sans modifier le suivi personnel. Toute série de versets garde l’ordre interne, sans saut de verset ou de fragment. Retour à l’élément d’origine. Les données et scripts sont préchargés par le service worker. L’index transversal renvoie directement au catalogue.
- Lectures conjointes : sélectionner des rapprochements précis dans la même famille (récit partagé, contraste, complémentarité ou progression). Chaque groupe de 2 à 4 sourates occupe des positions consécutives dans l’ordre pédagogique, sans changer le classement principal ni l’ordre interne du Coran. 29 groupes, 71 sourates : données `together` dans assets/fil-or-global.js avec titre, justification bilingue et références. Lors d’une réorganisation, réécrire chaque liaison dont le prédécesseur change et vérifier ses deux passages. Aucune rubrique ou liste « À lire ensemble » séparée ; seules les cartes des sourates concernées portent la note cliquable « À lire avec » et le nom des autres sourates du groupe. Toucher ce repère ouvre directement le groupe intégral dans l’ordre affiché via CarteCadre.plein, consultation sans progression personnelle, retour au repère d’origine. Les transitions adjacentes fournissent la justification et les références consultables, sans panneau redondant. Même composant dans Lire et Atlas ; aucun nouvel ordre canonique, aucune obligation religieuse, sélection non exhaustive. Contrôler la contiguïté exacte, la couverture, les références, les langues et le retour.
- Contrôler la couverture exacte des 114 sourates, les bornes et le texte des passages dans le corpus, la cohérence avec les axes et transitions internes, les deux langues et la navigation. Ne pas présenter ce classement éditorial comme définitif.

### Expressions coraniques récurrentes

- Le catalogue « Expressions récurrentes » donne accès aux familles éditoriales ; sélectionner une famille isole ses occurrences dans le réseau existant. Sur la face arabe du lecteur principal, un trait doré en forme d'accolade basse réunit les mots de chaque expression documentée, ligne par ligne ; un repère tactile de 44 px dans la zone d'aide ouvre directement sa famille dans le tiroir Atlas. Ne pas recolorer les mots, modifier leur toucher, déplacer le texte ou ajouter une action permanente. Dans un verset fragmenté seuls les mots et repères du fragment visible sont signalés ; plusieurs familles peuvent coexister. Sans couleurs, le repère prend la teinte neutre. Le bouton « Toutes les connexions » revient à la liste complète du même verset. Dans l’Atlas autonome, le recentrage et son historique conservent le filtre. Dans les détails d'une connexion d'expression de l’Atlas autonome, seuls les mots qui varient entre les deux extraits sont mis en évidence par comparaison lexicale ; l'arabe affiché reste strictement celui du corpus.
- Le type de lien « Expression » distingue les répétitions des rapprochements thématiques. « Mêmes mots » signifie mêmes mots dans le corpus après neutralisation des marques de récitation et de vocalisation ; « Variantes proches » signifie variation textuelle explicitement documentée (particule, construction ou complément). Ne pas présenter des occurrences comme synonymes ni leur attribuer une nuance non attestée.
- Source commune : ligne JSON `echosCoraniques`. Pour une famille de type `expression`, le sixième champ de chaque occurrence contient l'extrait exact issu des mots du corpus, et le huitième champ du groupe contient `{id,kind}` (identifiant stable et catégorie `same` ou `variant`). Pour une formule qui s'étend sur deux versets, indiquer les bornes inclusives et conserver les deux lignes. Le texte arabe est repris sans correction ni normalisation pour l'affichage.
- Décembre 2026 : scan des 6 236 versets, 14 familles éditoriales (dont la famille existante sur l'observation de la Terre), 144 occurrences vérifiées. Les gloses contextuelles en français et arabe distinguent les usages ; la sélection des familles n'est pas exhaustive. Le catalogue et le graphe utilisent les mêmes données, sans répéter ces contenus dans un nouvel univers.

### Contrastes coraniques

- Ne relever que des oppositions ou des paires textuellement mises en regard, dans le même verset ou dans des passages précisément référencés. Ne pas déduire de locuteur, d'interprétation, d'intention ou de classification morale. La nuit et le jour, par exemple, sont des contrastes neutres.
- Les extraits arabes sont des séquences exactes du corpus existant, avec la référence propre à chaque côté ; les gloses françaises sont signalées comme des aides de lecture. Vérifier les références et la correspondance littérale avant toute publication. Ne modifier ni les mots ni le découpage.
- Une seule rubrique facultative dans le tiroir des repères et la lampe existante, sans bouton supplémentaire sur la carte. Présentation en deux colonnes de même importance, lisibles dans les six thèmes et les deux langues ; aucune assimilation des côtés à des jugements de valeur par la couleur. Pas de nouveau geste, ni d’ouverture forcée quand une perspective ou un repère est déjà présent.
- Activer un contraste seulement sur les versets effectivement cités. Une sélection couvrant plusieurs sourates ne doit jamais être présentée comme exhaustive.

### Familles de sens

- Regrouper les formes attestées du vocabulaire coranique par champs lexicaux pédagogiques, généralement quatre à cinq formes par famille. Donner un sens indicatif en français et une référence vérifiée pour chaque forme ; distinguer les rapprochements de la synonymie et ne pas attribuer de nuance systématique sans preuve.
- Les formes affichées sont reprises du texte et les références de l’index existant : conserver l’orthographe et les diacritiques. Les autres versets associés à une forme correspondent à la même forme écrite, et non à tous les dérivés d’une racine. La fiche de racine reste la destination pour l'ensemble des dérivés.
- Insérer les familles dans l’univers Apprendre, sans nouveau menu principal. Catalogue léger, recherche, liste courte, exemples déroulants, une action de révision. Réutiliser carteRevision et la carte de verset commune pour les exemples, sans modifier la lecture personnelle.
- Les acquis de reconnaissance des formes de famille sont indépendants de la maîtrise des racines et ne gonflent pas la couverture estimée du Coran ; conserver les clés de progression existantes.

### Connecteurs et particules de liaison

- Le bleu doux `--c-connecteur` indique un repère grammatical (enchaînement, temporalité, opposition, exception, alternative, condition, affirmation, attente). La couleur est désactivée par le réglage commun « Couleurs » ; conserver les couleurs sémantiques préexistantes et les signes de lecture. Ne modifier ni la taille ni le texte, ni la disposition des mots. Ne jamais couper une liaison calligraphique arabe. Pour وَ, lettre non liante avec la suivante, colorer uniquement le premier graphème vocalisé. Pour فَ, lettre liante, conserver le mot entier et utiliser un soulignement bleu pointillé discret. Ne pas marquer une coordination ordinaire ; sa fonction reste consultable dans la fiche.
- Sélection prudente, non exhaustive : analyse lexicale du dépôt (translittération vocalisée, absence de racine, gloses et annotations grammaticales). Ne pas colorer tous les mots commençant par و ou ف ; pour إنْ exiger l'annotation شرطية et la glose conditionnelle ; pour إذا prendre les annotations temporelles et les contextes confirmés, sans assimiler la فجائية à une condition. Pour لو exclure les emplois non conditionnels signalés ; distinguer إلا de وإلا. Les fonctions restent des aides grammaticales et non des interprétations. Références grammaticales : [Quranic Arabic Corpus — inna](https://corpus.quran.com/documentation/particleinna.jsp), [conditions](https://corpus.quran.com/documentation/condition.jsp), [fa](https://corpus.quran.com/documentation/particlefa.jsp).
- La fonction est lisible dans le tiroir habituel du mot, en français et en arabe, avec lien vers le groupe d'apprentissage. Dans un lecteur intégré, pas de lien qui sortirait du parcours. Aucun bouton permanent supplémentaire.
- Six familles grammaticales dans Apprendre → Familles : les quatre familles existantes (12 formes exactes, cinq références distinctes chacune) et deux familles وَ / فَ (huit fonctions, 38 occurrences vérifiées, dont 31 repères visuels et sept coordinations sans repère). Les emplois du préfixe sont identifiés par sourate, verset, position et forme arabe/translittération exactes, à partir de la morphologie du [Quranic Arabic Corpus](https://corpus.quran.com/). Les exemples en contexte n'impliquent pas une classification exhaustive. Ces groupes sont fonctionnels, non des champs de synonymes. Pas de lien de racine fictif ; la révision et sa progression restent séparées des racines. La sélection peut être enrichie après vérification des emplois.
- Contrôle : scanner les 114 sourates ; vérifier les cas négatifs et positifs, les références et l'absence de modification du corpus. Ajouter uniquement des règles dont les conditions sont documentées.

## 9. Contrôle avant publication

### Processus de validation obligatoire

1. **Avant modification :** identifier l'univers, le modèle d'écran, les composants communs concernés et les données à préserver. Examiner aussi les modules qui utilisent ces mêmes composants. Si une demande modifie une convention, modifier cette charte dans la même contribution.
2. **Pendant la modification :** réutiliser les composants, les variables de design et le registre de routes. Tester les régressions induites par les composants communs. Pour un changement éditorial, vérifier les versets, leurs bornes, les deux langues et le fil de la sourate.
3. **Avant publication :** exécuter les contrôles adaptés au périmètre. Un changement visuel commun exige une vérification représentative des quatre modèles d'écran, pas uniquement de la page modifiée. Pour toute transition révisée, inclure la plus longue et les changements précédent/suivant.
4. **Après publication :** vérifier que la bonne version est accessible et que les parcours concernés fonctionnent. La réussite du déploiement ou du contrôle syntaxique n'est pas une validation visuelle ou fonctionnelle.

### Matrice minimale de contrôle UI

| Axe | Cas à couvrir pour une modification globale |
|---|---|
| Mobile | 320, 390 et 430 px de largeur ; orientation portrait et paysage ; Safari iOS, zones sûres et barres du navigateur visibles/masquées |
| Bureau | Large écran, navigation par clavier et retour contextuel |
| Thèmes | Les six thèmes ; contrastes, états actifs et désactivés, texte et bordures |
| Langues | Français, arabe et mode bilingue lorsqu'il est disponible ; RTL, voyelles et signes de lecture |
| Cartes | Verset court, verset long fragmenté, plus longue transition, révision et fiche contextuelle ouverte puis fermée |
| Progression | Cœur, favori, compteur de parties cliquable, reprise, historique ; aucune validation implicite au cours d'une consultation |
| Réseau | Chargement initial et hors ligne selon les possibilités du site, mise à jour du cache, conservation du contexte |

Critère de dimensionnement : sur une carte plein écran, mesurer les bords de la carte, de l'en-tête, des commandes et de la barre fixe dans la fenêtre réellement visible. Aucune commande ne doit passer sous la barre ou les zones sûres. À dimensions, réglages et orientation inchangés, la hauteur extérieure ne varie pas avec le contenu d'une carte à la suivante. Adapter la police du texte éditorial au seul espace de contenu disponible, sans modifier les tailles des contrôles ni celle du texte coranique de lecture. Sur écran exceptionnellement petit ou en cas de zoom, préserver l'accès à tout le contenu par défilement interne.

Consigner les contrôles réellement réalisés, leurs résultats et les limites (par exemple, navigateur iOS non disponible). Ne pas annoncer une compatibilité iPhone ou une validation entière des six thèmes sur la seule base d'un audit du code. Une non-conformité avérée doit être corrigée avant publication, sauf décision explicite et documentée du responsable du site.

### Liste de contrôle


- [ ] À froid, au retour sur un verset et après restauration de la page, la police arabe garde la même taille ; le découpage respecte les signes d’arrêt et n’omet aucun mot.
- [ ] Mesurer les limites de la carte par rapport à la fenêtre visuelle et à la barre fixe : bord inférieur entièrement visible, même hauteur d’une transition à l’autre, commandes accessibles, police de transition nominale si elle tient, réduction mesurée sinon (défilement interne en dernier recours), à 320–430 px, après rotation et avec agrandissement du texte.
- [ ] Les parcours restent accessibles et les liens vers les versets mènent au bon chapitre et au bon passage.
- [ ] Le même geste change une seule carte dans les deux modes, y compris sur les longues sourates et chaque fragment.
- [ ] Toucher un mot, retourner la carte, écouter, partager, ajouter aux favoris et terminer fonctionnent toujours.
- [ ] Les listes et panneaux longs défilent normalement, les gestes de comptage du chapelet restent indépendants.
- [ ] Tesbih en cartes : vérifier une formule unique, la première, une intermédiaire et la dernière (objectif restant non nul et nul), les rappels longs, le retour précédent, les deux sens de balayage, un appui rapide après la dernière répétition d'une formule et le bouton Terminer. Une action = une répétition, aucun saut, aucune fermeture automatique de la séance.
- [ ] Les commandes accessibles au clavier, l’état désactivé, les thèmes, le français et l’arabe sont cohérents.
- [ ] La barre principale n’a pas été dupliquée et les boutons secondaires ne surchargent pas l’écran.
- [ ] Tester le retour depuis une fiche, un parcours, un verset et un lien direct : une seule commande, destination annoncée, origine exacte si connue et parent logique sinon.
- [ ] Vérifier les repères contextuels aux bornes inclusives, sur les fragments, dans les deux langues et en cartes intégrées ; l’explication utilise le tiroir des mots, se ferme sans perte de progression et ne déclenche ni retournement ni swipe ; vérifier que la fiche d’un mot fonctionne encore.
- [ ] Pour toute sourate révisée, vérifier son fil d’or en relisant les cartes dans l’ordre et en les confrontant aux versets et à « Comprendre » : ouverture, articulation des passages, références, cohérence des deux langues et aboutissement ou reprise si attestés. Aucun résumé isolé ni enchaînement forcé.
- [ ] Toucher le compteur de cœurs (y compris à 0 et au maximum) : retrouver chaque carte, naviguer et choisir une étape, revenir sans modifier la lecture, ouvrir explicitement le bon passage, respecter la langue, la hauteur et le réglage des gestes, même si les transitions intercalées sont désactivées.
- [ ] Vérifier les 576 transitions dans les deux langues : mêmes bornes, lien entre parties, ouverture sans rappel fictif, un paragraphe unique sans onglets ni gestes internes, adaptation typographique, navigation avant/arrière sans saut et option désactivée sans carte supplémentaire.
- [ ] Vérifier les contrastes : extraits exacts, références individuelles, présentation neutre bilingue, absence de surcharge et de modification de la lecture.
- [ ] Vérifier les erreurs JavaScript, l’affichage mobile et bureau, les états hors ligne et la conservation des données.
- [ ] Vérifier le rendu final publié ; ne pas confondre un commit GitHub avec un test en production.

### Parcours pédagogique de l’accueil

Sous la reprise, une surface unique bilingue présente trois accès : Al-Fâtiha (sens), Fil d’or global (direction), Comprendre (cohérence, choix de sourate puis lecteur d’étude existant). L’entrée « Lire mot à mot » est retirée (Lamine, 2026-12-19) : le catalogue Sourates juste en dessous y suffit. Français et arabe sur deux lignes, jamais collés. Conserver les cinq univers, les filtres et le suivi existants.

Le menu du catalogue ne contient que Sourates et Catégories. Le Fil d’or global reste accessible depuis le parcours pédagogique ; le filtre Ḥizb est retiré du menu, sans supprimer les données de repérage.

Al-Fâtiha : accueil sous forme de lecture interactive sans bordures ni flèches répétées, versets centrés et repères numérotés discrets, compteurs secondaires, lien de lecture simple. Les vues de détail conservent les cellules de sourates et les sous-groupes existants.

Détail Al-Fâtiha : liste légère de sourates directement cliquables, sans cartes dorées ni métadonnées répétées. Sous-groupes affichés en intertitres sur la même page ; pas de sous-dossiers supplémentaires. Les anciens fragments de sous-groupes restent compatibles avec la vue du verset.

Dans les sous-groupes Al-Fâtiha, lorsqu’un fragment de verset sert de titre, supprimer le titre thématique redondant dans les deux langues. Conserver les titres des groupes sans fragment distinct.

Titres coraniques Al-Fâtiha : traduction française à gauche, texte arabe à droite ; en mode arabe seul, alignement à droite. Ne pas confondre traduction et intitulé thématique redondant.

### Progression pédagogique Al-Fâtiha
Ordre de lecture proposé, distinct de l’ordre canonique ; classement des 114 sourates conservé. Justifications des douze listes :
- 1 : Révélation initiale → valeur et transmission → réception → responsabilité de transmettre.
- 2 : Unicité → création et souveraineté → signes et bienfaits → gratitude → finalité de la création.
- 3 : Miséricorde et pardon → consolation → récits de secours et de repentir → victoire et pardon.
- 4 : Annonce → arguments de résurrection → bouleversements → jugement et destinées → responsabilité individuelle.
- 5A : Exclusivité du culte → discipline et purification → qualités du croyant → pratiques collectives et familiales → synthèse du salut.
- 5B : Épreuve de la foi → persévérance → récits de secours → confiance → refuge auprès d’Allah.
- 6A : Fondements → discernement → signes → consultation → engagement.
- 6B : Civilité → vie privée → droits et famille → relations communautaires → conflits → engagements et prescriptions.
- 6C : Sagesse → principes moraux → solidarité → sincérité → justice → cohérence entre parole et action → examen de soi.
- 7A : Promesse de droiture → histoire de la guidance → persévérance prophétique → défense de la vérité → engagement.
- 7B.1 : Refus d’écouter → pression morale → démenti des signes → arrogance du pouvoir → hypocrisie → conséquence du rejet.
- 7B.2 : Imitation héritée → passions → ingratitude → rivalité → accumulation et médisance → défaillance concrète de la solidarité et du culte.
Validation exégétique approfondie distincte de cette proposition éditoriale.

Les douze listes Al-Fâtiha sont ponctuées de repères pédagogiques bilingues discrets, sans cartes, numérotation ni clic supplémentaire. Les repères décrivent des angles de lecture proposés, non des catégories exégétiques exclusives.

Compteurs Al-Fâtiha : icône de livre et nombre unique à gauche du verset, sans libellé bilingue visible ; libellé accessible conservé. Le verset entier reste cliquable et son numéro reste distinct.

Le catalogue du Fil d’or global reprend le style léger Al-Fâtiha : entrées centrées sans bordures ni flèches répétées, compteur unique avec icône de livre à gauche, descriptions secondaires discrètes. Les parcours et leurs contenus restent inchangés.

Fil d’or global : page autonome fil-or.html accessible depuis l’accueil, détails en listes légères bilingues comme Al-Fâtiha. Conserver les transitions dans un volet replié, les groupes de lecture et l’ordre des parcours.

Fil d’or autonome : titres bilingues alignés, listes de sourates prioritaires, groupes contigus indiqués par un intertitre discret cliquable pour lire ensemble, transitions et lecture intégrale en fin de liste. La page autonome est incluse dans le cache hors ligne.

Fil d’or : titres sans encadré, suppression du volet « Ce que disent les versets » dans toutes les vues ; lecture intégrale sous le titre via une action textuelle bilingue avec icône de livre, sans carte. Données des transitions conservées.

Sommaire Fil d’or : liste éditoriale numérotée 01–07, séparateurs fins, introduction condensée, français à gauche et arabe à droite, compteur réel avec icône de livre. Aucun changement des détails ni des données.

Sommaire Al-Fâtiha harmonisé avec le Fil d’or : introduction condensée, numéros 01–07, traduction française à gauche et verset arabe à droite, compteur unique à droite, séparateurs fins. Les versets arabes restent visibles en mode français. Les détails restent inchangés.

Fil d’or autonome, refonte (Lamine, 2026-12-19) : sommaire compact (numéro 01–07 doré, titre français à gauche et arabe à droite sur une même ligne, une description dans la langue choisie, nombre de sourates et chevron). Page d’un parcours : bouton « ‹ Les 7 parcours », surtitre « Parcours n sur 7 », titre bilingue, description, lecture intégrale entre deux filets avec le nombre de sourates ; les sourates sont reliées par un fil doré vertical avec leur rang dans le parcours (pastille ronde), nom français et arabe, numéro et nombre de versets. Lecture conjointe : intertitre bilingue cliquable « Lire ensemble » et accolade fine à gauche des sourates du groupe. Parcours voisins en deux liens texte. Pas de cartes dorées ni de texte entre les sourates.

Al-Fâtiha (fatiha.html), même design que le Fil d’or autonome (Lamine, 2026-12-19) : sommaire compact (numéro doré 01–07, traduction à gauche et verset arabe à droite, nombre de sourates, chevron), « Lire Al-Fâtiha » en lien texte sous l’introduction. Page d’un verset : « ‹ Les 7 versets », « Verset n sur 7 », verset arabe en grand puis sa traduction, sourates reliées par le fil doré avec leur rang ; sous-groupes en intertitres bilingues soulignés d’or, étapes en intertitres teintés. Verset précédent / suivant en deux liens texte. Construit par le script de fatiha.html (HTML d’origine gardé comme données) ; styles partagés .fo-* dans assets/fil-or-global.css.

Focus (Lamine, 2026-12-19) : aucun cadre de focus visible (« carrés bleus ») sur tout le site ; règle globale injectée par assets/couleurs.js (#sans-focus). Ne pas remettre d’outline ni d’anneau de focus.

Un seul bouton retour (Lamine, 2026-12-19) : dans un verset d’Al-Fâtiha ou un parcours du Fil d’or, seul « ‹ Les 7 versets » / « ‹ Les 7 parcours » est affiché, le retour général du haut est masqué. Les liens internes à la page (attribut data-sans-retour) ne créent pas de retour contextuel. Pas de lien « Lire Al-Fâtiha » sur la page Al-Fâtiha.

Al-Fâtiha, page d’un verset (Lamine, 2026-12-19) : bouton « Commencer la lecture / ابدأ القراءة » sous la traduction, avec le nombre de sourates ; il ouvre la lecture en cartes (CarteCadre.plein) de toutes les sourates du verset, dans l’ordre de la page.

Lecteur plein écran (CarteCadre.plein) : un retour arrière du navigateur (ou balayage iOS) referme le lecteur (Lamine, 2026-12-19 : il restait ouvert par-dessus la page et bloquait les touchers).

Al-Fâtiha : au retour à la liste des 7 versets (bouton ou retour arrière), on revient à la position de défilement quittée ; position gardée par vue dans sessionStorage « fatiha-positions » (Lamine, 2026-12-19).
- Versets 5 et 7 d'Al-Fâtiha : chaque partie du verset a son en-tête (badge Partie k/n, expression arabe, traduction, nombre de sourates) et sa couleur sur le fil et les pastilles (5 = 2 parties, 7 = 3 parties). Le texte du Coran n'est pas modifié.
- Fil d'or (fil-or.html) : sous chaque sourate, la phrase de liaison existante sur une ligne (« pourquoi ici »), dépliable au toucher (texte complet, arabe, bouton « Lire les versets a–b » quand l'étape vise des versets précis) ; même chose pour le « pourquoi » d'un groupe « Lire ensemble ». Le groupe est un cadre qui n'englobe que ses sourates. Chevron › avec une marge fixe.
- Al-Fâtiha (fatiha.html) : chaque étape est un cadre qui n'englobe que ses sourates, avec « Lire ensemble · N sourates » (ou « Lire la sourate ») ; dans les versets 5 et 7, le cadre prend la couleur de la partie. Pas de phrase de liaison : il n'en existe pas pour Al-Fâtiha et on n'en rédige pas (pas d'interprétation).
- Al-Fâtiha : la phrase « pourquoi ici » du Fil d'or est reprise pour 70 sourates sur 113, choisies une à une (POURQUOI dans fatiha.html) : seulement si elle se comprend seule dans l'étape d'Al-Fâtiha. Bilan : /mnt/project-files/site/fatiha-pourquoi-bilan.md (hors dépôt).
- « Pourquoi ici » homogène : une seule phrase par sourate (assets/fil-or-global.js), affichée à l'identique dans le Fil d'or et dans Al-Fâtiha ; elle décrit le passage visé (versets a–b), sans renvoi à la sourate précédente.
- Masquer le retour général (pastille « ‹ Lire ») sans display:none : lecture.js le croirait absent et en recréerait un à chaque image (boucle infinie, bouton qui ne répond plus). Utiliser visibility:hidden + position:absolute.
- Al-Fâtiha : phrase d'orientation par verset (ORIENT dans fatiha.html, .fo-orient) sous la traduction ; « pourquoi ici » sur 2 lignes avant de déplier ; An-Naml mentionne la Basmala de 27:30 (vérifié sur quran.com).
- Fil d'or : phrase d'orientation par parcours (ORIENT dans atlas-fil-or.js, .fo-orient commun avec Al-Fâtiha).
- Bouton commun « Lire le parcours / قراءة المسار » (.fo-lire) dans Al-Fâtiha et le Fil d'or : plein, couleur d'accent, icône lecture, « N sourates · N versets », flèche. Remplace « Commencer la lecture » et « Lire tout le parcours ».
- Progression d'un parcours (assets/progression-parcours.js, calculée depuis « lus ») : bouton « Lire / Reprendre / Relire le parcours » + « · N % » + barre fine ; pastille de sourate remplie quand elle est lue ; reprise au premier verset non lu (position-fatiha-vN / position-fil-or-N). Pas de % dans les sommaires (Lamine : sans alourdir).
