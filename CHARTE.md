# Charte de conception — Coran mot à mot

Version 4.0 · 20 décembre 2026

Cette charte fixe les règles communes du site. Elle s’applique à toute nouvelle rubrique, mise à jour, carte, illustration, interaction et modification de navigation. Toute exception doit être justifiée par le fonctionnement de l’écran et documentée.

## Règles non négociables

Cette charte est normative, non une simple liste de préférences. Avant toute contribution, lire ce document et les instructions du dépôt (AGENTS.md). Les critères suivants priment sur les choix locaux d’un module :

1. **Un seul site, une seule expérience.** Toute évolution s'inscrit dans l'un des quatre univers, adopte le modèle d'écran et les composants communs, conserve les repères et le comportement déjà appris. Faire évoluer le composant commun avant de multiplier les exceptions locales.
2. **Le Coran et son fil d’or en premier.** Le lecteur doit pouvoir suivre la progression de la sourate sans perdre sa place. La fidélité aux versets, aux références et aux nuances du texte prime sur la recherche d'une symétrie, d'un thème ou d'un effet visuel.
3. **Une carte tient dans l'écran.** La carte plein écran, son en-tête, ses commandes et la navigation restent entièrement visibles et stables ; seul le contenu s'adapte. Pour un texte éditorial de transition, réduire la taille de police au besoin avant d'envisager un défilement interne ; respecter la lisibilité et l'agrandissement demandé. Le texte coranique arabe garde sa taille de lecture choisie et son intégrité.
4. **Une action, un sens, un symbole.** Un cœur valide une partie lue, une étoile enregistre un favori. Un même geste a le même résultat partout. Un écran secondaire ne modifie pas implicitement la progression.
5. **Aucune régression silencieuse.** Conserver les textes, sources, routes, favoris, historiques, réglages et thèmes. Ne déclarer une vérification réussie que si elle a été effectivement effectuée ; documenter les limites et les exceptions.

## Architecture commune du lecteur — règles techniques

- Les 114 routes historiques `sourates/*.html` restent stables. Les données de chaque sourate résident dans `donnees/<identifiant>.js`, sous la déclaration classique `const D=`. Ne pas convertir en module sans vérifier la portée des consommateurs.
- Navigation native : `assets/lecteur-navigation.js` mutualise la sauvegarde, le retournement et les commandes des 114 lecteurs. Les fonctions locales restent accessibles à extras.js ; conserver les clés de stockage (notamment maryam et qaf), les fragments, les transitions, la fin spécifique d’An-Nâs et le gestionnaire commun navigationCarte. La migration des 111 lecteurs restants est réversible séparément des trois pilotes ; vérifier en ligne et hors ligne avant fusion.
- Moteur natif : `assets/lecteur-moteur.js` mutualise le rendu des deux faces, les fiches de mots, la grille, les commandes et l’état des 114 lecteurs. Le script reste classique (portée historique des fonctions), les paramètres et dictionnaires de racines restent propres à la page. Les liens de traduction particuliers (7, 9, 10, 11, 12), les préfixes de progression Maryam et Qâf, la fin d’An-Nâs, la découverte d’Al-Fâtiha et les explications de Saba sont conservés comme exceptions documentées. Toute migration doit démontrer la parité exacte du rendu et la réversibilité.
- Liens directs vers un verset (version 16) : `sourates/<page>.html?v=N` ouvre le lecteur au verset N sans modifier la position enregistrée (`sNNN-v`, `maryam-v`, `qaf-v`) ni « Reprendre » (`dernier`) ; le verset compte toujours comme lu. Dès que le lecteur passe à un autre verset, le paramètre disparaît de l’adresse et le suivi normal reprend. Toute consultation d’un verset depuis une autre page (Racines, Thèmes, Prophètes, Sîra, Favoris, Annonces, Apprendre, cartes intégrées) utilise `lecture.consulter(s,v,page)` ; `lecture.ouvrir` est réservé à une reprise ou une lecture explicite (Activité « reprendre », « Continuer », accueil, parcours). Les deux mémorisent la page de départ pour le retour contextuel, même lorsqu’elles sont déclenchées par un bouton. Retour exact (v17-1) : une mémoire de secours par adresse en session complète l’état d’historique (Safari peut l’ignorer à la sortie de page) ; dans Al-Fâtiha, l’aperçu de sourate d’où l’on est parti est rouvert et le défilement retrouvé, y compris après le saut vers l’ancre. La carte du lecteur recale sa hauteur (`--hc`) sur la place réellement visible jusqu’à la barre Précédent / Suivant. Le retour de la carte de verset n’affiche que la flèche (destination dans aria-label et title). Code : bloc délimité `LIENS DIRECTS V16` en fin de `assets/lecture.js` (le moteur et la navigation des lecteurs restent inchangés, vérifiés à l’octet par les tests d’intégrité).
- Les styles communs résident dans `assets/lecteur-base.css` ; l'inscription du service worker dans `assets/lecteur-hors-ligne.js`. Privilégier ces composants aux duplications locales.
- Le service worker précache les pages et leurs données dérivées du catalogue SOURATES. Toute modification doit préserver le fonctionnement hors ligne et les caches étrangers au site.
- Atlas et Parcours doivent conserver la compatibilité avec les données intégrées et externalisées. Préserver les clés de progression et les favoris.
- Toute migration de contenu exige une reconstruction exacte avant/après, une validation de syntaxe et des tests de non-régression. Les tests Chromium vérifient le chargement, le nombre de versets et l'affichage arabe hors ligne des 114 sourates ; ils ne remplacent pas les essais sur appareils réels ni la validation éditoriale.
- Conserver un focus clavier visible, des cibles tactiles principales de 44 px et un contraste de texte d'au moins 4,5:1 pour les palettes contrôlées. Ne pas modifier les dimensions des cartes de lecture sans validation.

## 1. Intention

- Faciliter la lecture, la compréhension et la méditation du Coran, sans distraire le lecteur.
- Privilégier une interface mobile, calme, moderne et épurée.
- Mettre en premier le texte coranique et le sens, puis les outils utiles au moment opportun.
- Ne jamais perdre le fil conducteur propre à la sourate : chaque aide pédagogique doit éclairer sa progression d’ensemble, sans imposer des liens que le texte ne justifie pas.
- Une interaction doit avoir une raison d’être ; aucune décoration ne doit se faire passer pour un bouton.

## 2. Architecture

| Univers | Destination | Contenus |
|---|---|---|
| Lire | index.html | Reprise, Mon cheminement, sourates et catégories |
| Explorer | explorer.html | Parcours et récits : Al-Fâtiha, Fil d’or global, Personnages, Sîra. Clés de lecture : Thèmes, Paraboles, Bonnes nouvelles et avertissements. Recherche : loupe de l’en-tête |
| Pratiquer | pratiquer.html | Au quotidien : Tesbih, Invocations, Noms d’Allah, Dans ma vie. Méditer : Atlas coranique, Questions du Coran. Apprendre : Comprendre, Les mots, Ma progression |
| Moi | espace.html | Activité, Khatm, Favoris, Transférer mon historique |

Répartition décidée par Lamine le 2026-12-23 (V61, voir la fin de ce document) ; elle prime sur les mentions plus anciennes de « Découvrir », « Comprendre » (onglet), « Apprendre » et « Mon espace ».

- Le menu principal est commun à toutes les pages via assets/lecture.js. Le registre `CoranUI.routes` est la source unique des destinations, intitulés français/arabe, univers actifs et parents de retour. Ne pas réintroduire de second menu complet, ni les anciens `nav.onglets` dans les pages.
- Un contenu a une destination principale ; les autres rubriques peuvent y renvoyer, sans le dupliquer.
- Les racines Explorer, Apprendre, Pratiquer et Mon espace ont exactement le même modèle de catalogue que Pratiquer : titre bilingue commun, groupes de destinations, une surface par groupe, lignes avec icône, intitulé, description et chevron. Utiliser `main.univers`, `.group-label`, `.univers-grid` et `.tile` avec `assets/univers.css` et `assets/design-system.css`, sans réintroduire de bandeau de sous-onglets, de grille parallèle ou de variante décorative propre à un univers. Lire conserve son catalogue de sourates, sa reprise et ses filtres, mais partage la même enveloppe et le même traitement du titre. Les écrans de travail spécialisés conservent leurs gestes et contenus.
- Apprendre s’ouvre sur les destinations Mots, Familles de sens, Réviser mes mots et Progression. Les liens directs `#apprendre`, `#familles`, `#familles/<id>`, `#revision`, `#progression` et les anciens liens de niveau restent fonctionnels. Un seul sous-écran s’affiche à la fois, avec un titre et un retour contextuel ; le menu principal reste apparent. Aucune modification des mots, des familles, de la progression ni des cartes de révision.
- Accueil = lecture : pas d’empilement de raccourcis éditoriaux. L’action de reprise ou de début de lecture précède les indicateurs personnels. Ceux-ci restent consultables sans concurrencer le catalogue des sourates ; l’ordre Sourates → Catégories → Ḥizb → Fil d’or global est maintenu.
- Deux niveaux de navigation autant que possible. Un seul retour contextuel visible, avec une flèche et le nom de sa destination ; pas de retour redondant sur les pages racines des quatre univers.
- Revenir à la page ou à la fiche d’origine, avec son ancre et ses paramètres, lorsque le parcours interne est identifié ; préserver son état et sa position autant que possible. En accès direct, revenir au parent explicite de la rubrique, sans dépendre d’un historique externe.
- Centraliser cette convention dans assets/lecture.js. Précédent / Suivant dans le lecteur désignent uniquement les cartes ou versets ; fermer un panneau reste une action distincte.
- Le menu personnalisé reste optionnel. Ne jamais écraser les choix ni les historiques existants.

- Accès « Le Coran à travers Al-Fâtiha » (fatiha.html) et « Fil d’or global » (fil-or.html) depuis le parcours pédagogique de l’accueil, dans Lire. Leur conception actuelle est décrite au § 10 (« Parcours Al-Fâtiha et Fil d’or »), qui remplace les anciennes variantes (cellule « Ce que disent les versets », sous-titres numérotés, cartes dorées). Classification pédagogique provisoire, non canonique ; validation exégétique distincte. Aucun changement des quatre univers ni des filtres existants.
- Cellule de sourate commune (`carteSourate` via `celluleSourate` dans assets/carte-sourate.js) : catalogue Sourates et Atlas. Ne pas recréer de cellule propre à une rubrique ; Al-Fâtiha et le Fil d’or utilisent la liste en fil doré commune (`.fo-*`, § 10).

## 3. Carte et gestes : convention obligatoire

Référence technique : fonction navigationCarte dans assets/lecture.js, lecteur de versets dans assets/extras.js, parcours dans assets/parcours.js, lecteur intégré dans assets/carte-cadre.js.

- Toute série de cartes utilise navigationCarte(surface, avancer, active, options), avec +1 = suivante et -1 = précédente. Ne pas créer de gestionnaire tactile séparé. Le callback `avancer` renvoie `true` si une carte ou un fragment a effectivement changé, `false` aux bornes ou si la série est inactive ; aucune animation ne doit simuler un changement. Les séries de mots, les familles de sens et les parcours partagent ce contrat. Les cartes de niveau Mots disposent de boutons Précédent/Suivant distincts des évaluations : naviguer ne valide aucun acquis.
- Le réglage unique « Sens des cartes » (Réglages → Lecture), mémorisé sur l’appareil par la clé navigation-cartes-v1, s’applique aux cartes de lecture, aux parcours de versets, aux révisions, aux noms d’Allah, aux annonces, aux personnages, aux paraboles et aux récits comparés.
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
- Plancher vérifié (version 17, `tests/accessibilite-browser.py`, 25 pages à 390 px) : aucun texte visible sous 13 px, commandes de 44 × 44 px, repère de focus visible au clavier seulement (`:focus-visible`, jamais au doigt). Corrections réunies dans la section « Lisibilité et cibles tactiles » de `assets/design-system.css`. Exceptions admises : liens dans le texte, mots du verset, boutons d’outils de la carte de verset (42 px : dimensions des cartes inchangées sans validation de Lamine), jours du calendrier d’Activité (7 colonnes, ≥ 40 × 44 px), pastilles de référence (Thèmes, Sîra) dont la zone de toucher est étendue à 44 px par `::after`.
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
- Le fil d’or du site est la lecture : comprendre, explorer, apprendre et pratiquer enrichissent le passage ; la consultation d’une connexion ou d’une fiche ne doit pas valider une lecture, et le retour retrouve l’origine. Les quatre univers restent accessibles ; le menu personnalisé et les raccourcis choisis restent disponibles.
- Les lecteurs intégrés plein écran utilisent `CarteCadre.plein` : une seule fenêtre active par document, nettoyage unique même en cas de remplacement ou fermeture native, restitution du défilement et du focus initial si encore présent. Les callbacks de retour propres aux modules restent prioritaires ; l’ouverture et la fermeture ne modifient pas la progression coranique de consultation.
- Le tiroir natif commun (mot, grille, perspective, repère, Atlas, explication de Saba) se ferme par la croix, le fond extérieur, Échap ou un toucher sur son contenu (hors liens, boutons, champs, échos, contrastes et Atlas ; choix de Lamine, 2026-12-20). Fermé, il est inerte et masqué aux technologies d’assistance. Ouvert, ses commandes restent accessibles au clavier ; les flèches ne changent pas de verset (elles restent disponibles pour changer de mot dans une fiche). Le focus revient au déclencheur encore présent ou au mot sélectionné sur la carte ; les retours dédiés de l’Atlas et des repères priment.
- L’explication spécifique de Saba conserve sa source et son bouton distinct. Quand le bouton est visible, la rangée d’actions lui réserve une position propre et adapte le pas au nombre de commandes visibles, sans chevauchement ni changement du contenu.
- Toute page qui charge `assets/lecture.js` doit charger auparavant `assets/juz.js` (VC : 114 sourates, 6 236 versets) ; sans cette dépendance, l’initialisation du suivi peut écraser `lus` sur une page de catalogue. Vérifier le maintien d’une progression déjà renseignée à chaque entrée dans un module.

- Réutiliser les variables de thème --bg, --card, --ink, --mut, --red, --line, --ok et les couleurs sémantiques existantes. Ne pas imposer de couleur claire ou sombre indépendante du thème.
- Literata pour le français ; Amiri / Amiri Quran pour l’arabe. Respecter les diacritiques, la direction RTL, les mots et les espacements du texte coranique.
- Le texte arabe des versets est grand dès le premier affichage et respecte la taille choisie. Mesurer avec les polices et signes réellement affichés ; conserver le découpage existant aux signes d’arrêt du muṣḥaf. Carte de taille fixe (Lamine, 2026-12-19) : si une portion indivisible (sans signe d’arrêt où couper, ex. 27:19) dépasse la carte, la police arabe se réduit jusqu’à ce qu’elle tienne (ajusterPoliceVerset dans extras.js, minimum 14 px) ; jamais de débordement ni de carte qui s’allonge. Le texte n’est pas modifié ; les fragments sont toujours mesurés à la taille nominale et restent stables durant la session.
- Surfaces simples, bordures fines, contraste lisible, hiérarchie typographique claire ; grille de 4/8 px pour les espacements. Préférer des rayons de 12–18 px pour les cartes et panneaux.
- Les six thèmes existants (Clair, Sombre, Soir, Kenzy, Djohra, Kaaba) restent compatibles. Tester particulièrement Clair et Kaaba.
- Relief et accent par thème (Lamine, 2026-12-19) : quatre plans distincts dans chaque thème, fond de page (lueur légère de l'accent en haut, `--ui-fond-page`) < cartes (reflet + `--ui-ombre-carte`) < carte principale « Reprendre » (dégradé `--fond2`→`--fond1`, bord haut plus lumineux, `--ui-ombre-forte`) ; la barre du bas est un plan posé au-dessus (`--ui-barre`, flou). L'accent du thème (`--ui-accent` = `--red`) porte les points focaux : libellé et barre de progression de la reprise (`--ui-accent-vif` sur fond foncé, contraste ≥ 4,5), pastilles des icônes de parcours (`--ui-accent-doux`), onglet actif (teinte + trait). Variables dans la dernière section de `assets/design-system.css` ; ne pas recréer de couleur propre à une page.
- Parcours de l'accueil (Lamine, 2026-12-19) : titre et sous-titre français groupés à gauche, titre arabe seul à droite ; le sous-titre arabe n'est affiché qu'en mode arabe seul. Phrase d'accroche plus petite et plus douce. Réglages et chapelet sur une même ligne en haut à droite (à gauche en mode arabe), à 16 px du bord ; le titre de l'accueil s'aligne sur le bord des cartes.
- Ces décisions valent pour tout le site (Lamine, 2026-12-19) : lignes des catalogues (Explorer, Pratiquer, Mon espace, Apprendre) et groupes de Thèmes = français à gauche, titre arabe seul à droite, description arabe seulement en mode arabe ; icônes en pastille d'accent ; destination principale (.tile.feature) traitée comme la carte « Reprendre » ; reflet + ombre douce sur toutes les surfaces de contenu ; réglages à 16 px du bord sur chaque page. Toute nouvelle page reprend ces règles.
- En-têtes des pages normales : le titre réserve la fin logique de sa ligne aux commandes (droite en français/bilingue, gauche en arabe), avec `--ui-header-reserve` et `--ui-header-safe` dans le système de design. Prévoir une cible de 44 px et un espacement pour les réglages, ou deux cibles sur l’accueil ; ne pas inverser les paddings d’un titre déjà RTL. Les en-têtes du lecteur natif et des panneaux intégrés sont exclus. Vérifier les intersections entre texte et commandes en français, arabe et bilingue sur les mobiles de 320 à 430 px et en paysage. Les pages Activité, Noms d’Allah et Personnages chargent elles aussi `assets/langue.js` ; il n’existe pas de préférence linguistique locale à ces modules.
- Éviter les images décoratives de personnages coraniques. Pour les icônes, reprendre le style de traits commun existant et une légende accessible.
- Un titre de page clair, une seule action principale, aucune surenchère visuelle. Hiérarchie par l'espace, la taille et le contraste plutôt que par des encadrements, badges et ombres répétés. Le catalogue privilégie des lignes cliquables avec icône, intitulé, description utile et séparateur, réunies sur une surface par groupe ; la destination principale peut avoir une teinte discrète. Ne pas subdiviser chaque indicateur informatif en une carte ou un bouton. Dans la liste des sourates, distinguer les commandes cliquables (compteur de parties, étoile) des métadonnées sans action (nombre de versets, lieu, signe de prosternation). Préserver l'accès direct aux commandes existantes. Pour les états actifs, employer une teinte et un libellé renforcé plutôt qu'une accumulation d'indicateurs. Les animations servent la compréhension et respectent prefers-reduced-motion.

## 6. Repères contextuels de lecture

- Les paraboles, miracles, signes et prophéties sont identifiés par une annotation éditoriale explicite (sourate, début et fin du passage), jamais par simple détection d’un mot. Le lecteur commun des 114 sourates reprend toutes les paraboles de la galerie et des exemples supplémentaires explicitement introduits dans le Coran ; les signes et miracles forment une sélection raisonnée et non exhaustive, distincte des paraboles. Une sourate peut ne comporter aucun repère : ne pas forcer la classification. Les délivrances, signes annoncés et avertissements sont distingués des miracles narrés. Les prophéties (annonces explicites concernant un événement futur dans le récit ou au moment de la révélation) ont leur catégorie propre ; ne pas présenter une annonce comme un fait déjà survenu ni présumer une réalisation extérieure au texte. Une preuve, une leçon (عبرة) ou un signe (آية) ne devient pas automatiquement un miracle. Les signes de la création sont étiquetés comme signes, sans prétendre établir une théorie scientifique. Les défis du Coran sont des signes de la révélation, non des événements physiques. Les comparaisons pédagogiques explicites peuvent relever des paraboles au sens large. Le lien vers la galerie n’apparaît que si une fiche correspondante existe.
- Un repère discret, dans l’en-tête de la carte, indique la catégorie (doré pour parabole, vert émeraude pour miracle ou signe, violet doux pour prophétie, rose terre pour rectification, bleu cyan doux pour consolation) et la progression en versets du passage. Il reste identique sur les fragments d’un même verset ; il disparaît hors du passage. L’étiquette textuelle distingue les catégories, même sans couleur.
- Rectification · تصحيح : identifier par annotation éditoriale le reproche explicite d’un acte ou d’une attitude, ou la prévention d’une erreur clairement décrite. Distinguer « Manquement ou reproche explicite » et « Prévention ou mise au point » : ne pas supposer la faute passée sans indication textuelle. Les simples prescriptions, les discours d’autrui sans adresse ou validation divine explicite, et les situations ambiguës ne sont pas automatiquement classés. La fiche présente « Ce qui est corrigé » et « L’attitude enseignée », en français et arabe, avec une référence précise et un contexte si nécessaire. Cinq familles « Éducation divine des croyants » dans l’Atlas, de type rectification ; les occurrences avec métadonnées bilingues sont la source unique des repères. La sélection de décembre 2026 est de 117 passages (178 versets, 40 sourates), issue d’une revue des 114 sourates par relevé des appels et candidats lexicaux, non exhaustive. Quand un autre repère existe, garder une seule étiquette visible (Rectification · +1), conserver l’ancien repère et sa galerie dans le même tiroir. Ne pas ajouter un bouton permanent. Depuis le détail de rectification, ouvrir la famille correspondante dans le même Atlas avec filtre ; le réseau général reste accessible.
- Consolation · تسلية : distinguer le réconfort divin de la correction d’une attitude. Identifier une adresse rassurante, un soutien explicitement lié à une épreuve, un réconfort rapporté dans un récit ou une promesse explicite de sécurité et de joie. Respecter le locuteur lorsqu’il est identifiable (ne pas attribuer arbitrairement les paroles de 19:24 ou 7:49), les destinataires et les conditions ; ne pas interpréter l’annonce de sécurité comme l’absence de souffrance terrestre, ni la tristesse comme une faute en soi. Fiche bilingue « L’épreuve ou le contexte » et « Le réconfort apporté », avec la référence ; les cinq familles de l’Atlas sont la source unique des annotations. Sélection de décembre 2026 : 83 passages (137 versets, 41 sourates), issue d’un balayage des 6 236 versets et d’une relecture des candidats ; sélection éditoriale non exhaustive, sans attribution de tafsir non vérifiée. Exemple : 3:176 relève de la consolation, 3:175 relève de la rectification et du soutien dans l’épreuve. Si plusieurs repères coexistent, conserver un seul badge (rectification prioritaire), indiquer +n et permettre d’ouvrir chaque fiche et sa famille Atlas dans le même tiroir (seule exception : le badge Miroir / Parallèle ci-dessous). Ne modifier ni le texte arabe ni la traduction ni les gestes de lecture.
- Le repère ouvre une explication facultative dans le même tiroir que la fiche d’un mot (#sheet / #sb / #scrim), avec les mêmes modalités de fermeture. Ne jamais ajouter de panneau sous la carte ni modifier sa hauteur pour cette explication. Pendant sa lecture, suspendre le défilement automatique et les gestes de changement de carte ; fermer au changement de verset ou de face. Conserver la taille arabe et le fragment en cours.
- Respecter les références du Coran, distinguer récit, contexte et interprétation ; ne pas ajouter de détails incertains. Les signes de la création et les métaphores ne sont pas automatiquement étiquetés « miracle » ou « parabole ». Décembre 2026 : passage en revue du corpus de 6 236 versets, relevé lexical de 398 candidats, 76 nouveaux passages annotés, 2 signes reclassés en prophéties. Cette sélection reste non exhaustive. Pour 3:13, préserver l’incertitude sur les pronoms (voir le Tafsir d’Al-Tabari) ; proposer 8:44 dans les échos sans imposer de conciliation. Les explications sont des reformulations bilingues, pas des traductions ; les références de chaque fiche sont issues du texte coranique du dépôt et les points difficiles sont à vérifier avec une source de référence.

- Versets qui demandent de voir (V47, demande de Lamine, 2026-12-21) : ألم تر، ألم يروا، أولم ينظروا، انظر، سيروا فانظروا، أفرأيت… portent une étiquette. « Signe · آية » (vert) quand le verset montre la création ou une preuve ; « Exemple · عبرة » (bleu) quand il montre des peuples passés ou une conduite dont tirer leçon. « Miracle » reste réservé aux miracles narrés, et « Parabole · مثل » aux comparaisons. L’icône œil remplace celle de la catégorie quand le verset contient la formule, et la fiche cite la formule telle qu’elle est écrite (`reperesRegard` et `invitationsRegard` dans assets/extras.js). Relevé par les racines رأي، نظر، بصر, puis classement à la main. Ne sont pas étiquetés : les paroles entre personnages (27:33, 37:102), les annonces « tu verras » du Jour dernier, les simples constats « tu vois » et les questions d’argumentation (6:40, 46:4).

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
- Toute nouvelle fonctionnalité doit être accessible depuis un des quatre univers et, si pertinente, ajoutée à l’index transversal de recherche.
- Ne jamais réinitialiser le localStorage, les favoris, le suivi, les réglages, les comptes tesbih ou les préférences. Maintenir les clés existantes et prévoir des migrations ciblées.
- Les ajouts doivent fonctionner hors ligne quand leur contenu est préchargé ; mettre à jour sw.js et sa version de cache sans effacer les données personnelles.
- Documenter dans cette charte toute évolution de convention et signaler les limitations réelles.

### Échos coraniques

- Les rapprochements sont des aides éditoriales, non un tafsir ni une équivalence entre versets : une relation précise, une référence inclusive et un angle distinct par passage, dans les deux langues.
- Les échos sont intégrés au tiroir des repères et à la lampe existante ; par défaut repliés si une explication est présente. Une famille à la fois, trois destinations visibles puis extension volontaire. L'accès direct au réseau général utilise le bouton Atlas décrit ci-dessous ; les repères d'expressions ouvrent leur famille.
- Le passage associé est consulté dans la carte commune en plein écran, sans changer la position de lecture ni les versets vus. Le retour ferme ce parcours, retrouve le tiroir et remet le focus sur le lien. Éviter les parcours imbriqués.
- Vérifier les références et les relations, ne pas forcer un rapprochement sur chaque verset. Ne jamais modifier le texte, la traduction ou le découpage pour les échos.

### Atlas coranique

- Destination : Pratiquer → Méditer → Atlas coranique (atlas.html, assets/arbre-basmala.js, arbre/basmala.json). Depuis la version 54 (Lamine, 22 décembre 2026), la page explore la basmala : de Al-Fâtiha 1, le lecteur choisit un verset, puis un autre, jusqu’à une feuille. Les anciens réseau, recherche et recentrage ont été retirés.
- Corpus : les 635 versets des 14 sourates rattachées au premier verset d’Al-Fâtiha (96, 74, 73, 97, 53, 42, 15, 41, 98, 25, 87, 27, 72, 80). Un verset n’a qu’une seule place dans l’arbre.
- Quatre versets au plus par nœud, deux au moins. Un verset qui a peu de versets à lui propose aussi des passerelles : des versets d’autres branches qui lui font écho, présentés comme les autres. Un verset déjà choisi ou passé ne revient pas dans le parcours en cours.
- Place d’un verset et passerelles : B vient après A si, lus à voix haute l’un après l’autre, B éclaire A sans explication (il définit son mot-clé, en montre l’effet ou le contraste, l’incarne ou le poursuit). Un récit s’ouvre par le verset qui en dit la finalité. Aucun lien généré automatiquement ; ni tafsir ni note éditoriale sur le sens.
- Entrée (version 60, Lamine) : la page reprend la liste des sept versets de la page Al-Fâtiha (mêmes lignes `.fo-entree`). Toucher le verset 1 ouvre les cartes (`#cartes`), toujours par la carte d’Al-Fâtiha 1 ; s’il existe un parcours gardé, glisser à droite le reprend là où il en était. Seul le verset 1 s’ouvre (Lamine : « Juste le premier ») ; les versets 2 à 7 se lisent dans la liste, sans compte ni chevron. La flèche des cartes ramène aux sept versets, « Ma liste » à la liste (`#liste`), dont Al-Fâtiha 1 est le premier verset.
- Interface (version 58, Lamine) : les cartes sont exactement celles des sourates, en plein écran (CarteCadre, `?cadre=1&atlas=1&choix=1`), un verset par carte, en commençant par Al-Fâtiha 1. Glisser à droite choisit le verset : il entre dans le parcours. Glisser à gauche le passe. Exception locale à la règle de balayage du lecteur : toujours horizontal, la carte suit le doigt et annonce l’effet (« Je choisis », « Je passe »). Pas de boutons Choisir ni Passer ; flèches du clavier équivalentes. Dans la barre d’outils, « Annuler » remplace le défilement automatique, qui choisirait à la place du lecteur, et « Ma liste · N » remplace le compteur.
- Carte suivante : le verset suivant du même passage, puis les versets du nœud. Passer un verset passe le reste de son passage. Un long verset en plusieurs parties se lit jusqu’au bout vers la droite avant d’être choisi ; à gauche, il est passé depuis n’importe quelle partie.
- Nœud épuisé : on reprend les versets pas encore vus du passage choisi avant, jusqu’à la basmala ; quand il n’en reste plus, le parcours est terminé.
- La page derrière les cartes relit les versets choisis dans l’ordre et pose la question « Qu’est-ce que ces versets veulent changer en moi ? » ; « Copier la liste » copie références et traduction. Parcours gardé sur l’appareil (`atlas-parcours`, suite de `+27:30` et `-96:1`), sans toucher aux favoris ni au suivi de lecture.
- Anciennes adresses : `?fil=` mène à fil-or.html, `?embed=1` à versets-lies.html.

### Versets liés (tiroir du lecteur)

- Vue intégrée versets-lies.html (assets/atlas.js), ouverte seulement par le lecteur. Dans le lecteur principal, afficher l’icône de réseau immédiatement avant l’ampoule uniquement si le verset courant (même dans un fragment) possède au moins un autre passage lié dans une famille éditoriale. Ne jamais afficher un bouton sans destination documentée ; lorsque l’icône est absente, l’ampoule reprend sa place et les actions s’adaptent à la largeur. Pas de second lien vers l’Atlas dans les Échos. Aucun nouvel Atlas dans les lecteurs intégrés ou les cartes de transition.
- Afficher les types de liens par texte et couleur ; les anciens échos restent thématiques tant qu'une qualification plus précise n'est pas documentée. Ne pas confondre racines et mots identiques, ni proximité et interprétation certaine. Aucun lien généré automatiquement.
- Dans le tiroir « Versets liés », réutiliser la source et les relations de l’Atlas, mais n’afficher que la liste défilante des passages associés, leur référence, leur sourate et leur point commun. Regrouper les liens vers une même référence exacte ; conserver les relations multiples. Aucun graphe, moteur de recherche, recentrage, légende séparée, aperçu imposé ni pagination dans ce tiroir. Un clic lit directement le passage associé au-dessus du tiroir et revient à la liste au même endroit, sans compter le passage comme lu. La fermeture native retrouve le verset, le fragment et la face d’origine. Le filtre de famille des repères et expressions reste accessible avec « Toutes les connexions ».
- Réutiliser exclusivement la ligne JSON `echosCoraniques` de assets/extras.js (source commune au lecteur et à l'Atlas). L'Atlas la lit sans exécuter le code du lecteur ; les textes de versets sont chargés depuis les pages coraniques existantes. Toute nouvelle relation doit être vérifiée dans son contexte et bilingue. L'absence de lien indique seulement une sélection éditoriale non exhaustive.
- Contrôler les bornes, l’origine de lecture, les états sans connexions, le retour, les thèmes, les deux langues, l’accès clavier et le rendu à 320 px.

### Fil d’or global

- Entrée directe : Lire (accueil) → Fil d’or global, page autonome fil-or.html (le menu du catalogue ne garde que Sourates et Catégories). Les parcours ne sont plus répétés dans l’Atlas (version 54) ; `atlas.html?fil=N` y renvoie. Conserver le retour à la liste, le filtre de lecture précédent, les liens profonds `?fil=0` à `?fil=7`. Masquer le tri et la recherche de sourates dans la vue Fil d’or. Aucun changement du menu principal, des catégories de Lire ou du tiroir des versets liés.
- Sept parcours pédagogiques : Connaître Allah, Accueillir la guidance, Comprendre les résistances humaines, Traverser les épreuves, Purifier son âme, Vivre avec justice et Revenir vers Allah. Chaque sourate figure une fois dans la classification principale. Ce classement non canonique n’est ni une chronologie de révélation, ni un tafsir, ni une prétention à l’équivalence ou à un ordre divin alternatif.
- Réutiliser directement les 114 axes bilingues de `self.axeTransitions` dans transitions.js. Données nouvelles dans assets/fil-or-global.js : sept familles ordonnées, une introduction par famille, 107 liaisons entre sourates et un passage repère par sourate. Chaque liaison cite les passages des deux sourates et indique leur complémentarité ou contraste sans imposer de causalité ni d’intention divine. Distinction explicite entre ce parcours et les échos verset à verset, dont la source reste extras.js.
- Catalogue sobre et liste ordonnée à défilement naturel, dans l’enveloppe du catalogue de Lire ou de l’Atlas existante ; aucune nouvelle gestuelle. Chaque sourate et référence ouvre la page de lecture habituelle, sans cadre de parcours ni lecteur parallèle. Toute sourate garde son ordre interne et ses transitions existantes. Retour à l’élément d’origine. Les données et scripts sont préchargés par le service worker. L’index transversal renvoie directement au catalogue.
- Lectures conjointes : sélectionner des rapprochements précis dans la même famille (récit partagé, contraste, complémentarité ou progression). Chaque groupe de 2 à 4 sourates occupe des positions consécutives dans l’ordre pédagogique, sans changer le classement principal ni l’ordre interne du Coran. 29 groupes, 71 sourates : données `together` dans assets/fil-or-global.js avec titre, justification bilingue et références. Lors d’une réorganisation, réécrire chaque liaison dont le prédécesseur change et vérifier ses deux passages. Aucune rubrique ou liste « À lire ensemble » séparée ; seules les cartes des sourates concernées portent la note informative « À lire avec » et le nom des autres sourates du groupe. Le repère ne lance aucune lecture groupée. Les transitions adjacentes fournissent la justification et les références consultables, sans panneau redondant. Même composant dans Lire et Atlas ; aucun nouvel ordre canonique, aucune obligation religieuse, sélection non exhaustive. Contrôler la contiguïté exacte, la couverture, les références, les langues et le retour.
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
- Famille de fitna (racine ف ت ن, 60 mots, Lamine 2026-12-19) : carmin `--c-fitna` + soulignement en vague dans le verset, couleur et étiquette « Famille de fitna أسرة الفتنة » dans la fiche. Repérage par la racine du corpus (jamais par sous-chaîne), texte du Coran inchangé, sans balise dans le mot. Distinct du rouge uni du mot touché (`--red`) et de l'orange de l'enfer. Suit le réglage « Couleurs ».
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
- [ ] Lien direct `?v=N` : verset affiché, position « Reprendre » inchangée, retour à l’origine avec défilement et sections ouvertes, en ligne et hors ligne (`tests/liens-directs-browser.py`).
- [ ] Tester le retour depuis une fiche, un parcours, un verset et un lien direct : une seule commande, destination annoncée, origine exacte si connue et parent logique sinon.
- [ ] Vérifier les repères contextuels aux bornes inclusives, sur les fragments, dans les deux langues et en cartes intégrées ; l’explication utilise le tiroir des mots, se ferme sans perte de progression et ne déclenche ni retournement ni swipe ; vérifier que la fiche d’un mot fonctionne encore.
- [ ] Pour toute sourate révisée, vérifier son fil d’or en relisant les cartes dans l’ordre et en les confrontant aux versets et à « Comprendre » : ouverture, articulation des passages, références, cohérence des deux langues et aboutissement ou reprise si attestés. Aucun résumé isolé ni enchaînement forcé.
- [ ] Toucher le compteur de cœurs (y compris à 0 et au maximum) : retrouver chaque carte, naviguer et choisir une étape, revenir sans modifier la lecture, ouvrir explicitement le bon passage, respecter la langue, la hauteur et le réglage des gestes, même si les transitions intercalées sont désactivées.
- [ ] Vérifier les 576 transitions dans les deux langues : mêmes bornes, lien entre parties, ouverture sans rappel fictif, un paragraphe unique sans onglets ni gestes internes, adaptation typographique, navigation avant/arrière sans saut et option désactivée sans carte supplémentaire.
- [ ] Vérifier les contrastes : extraits exacts, références individuelles, présentation neutre bilingue, absence de surcharge et de modification de la lecture.
- [ ] Vérifier les erreurs JavaScript, l’affichage mobile et bureau, les états hors ligne et la conservation des données.
- [ ] Vérifier le rendu final publié ; ne pas confondre un commit GitHub avec un test en production.

## 10. Accueil, parcours et rendu (état au 2026-12-19)

Cette section consolide les décisions de Lamine du 2026-12-19 (PR 82 à 106). Elle remplace les notes successives qui la précédaient ; en cas de doute, elle fait foi.

### Modèle de page unique (version 20)
- Toutes les pages suivent le même en-tête : pastille de retour en haut à gauche (« ‹ Lire », « ‹ Découvrir »…), réglages en haut à droite, puis le titre français et arabe à 23 px, à 60 px du haut. Mesuré sur 26 pages.
- Version 20-1 (Lamine) : la ligne « Comprendre les sourates » est retirée de l’accueil ; le groupe garde Le Coran, Al-Fâtiha et le Fil d’or. L’étude d’une sourate reste dans sa fiche (liste des sourates).
- Écrans de l’accueil : `#sourates` (titre « Le Coran / القرآن الكريم », ligne « 114 sourates ») et `#comprendre` (titre « Comprendre les sourates / فهم السور ») ; même liste et mêmes cellules ; dans « Comprendre », toucher une sourate ouvre son étude. L’ancienne fenêtre « Choisir une sourate » est supprimée.
- Fil d’or global : retour « ‹ Lire » et enveloppe commune (bloc de fin de lecture.js). Dans ma vie : un seul retour (« ‹ Pratiquer »). Paraboles et Dans ma vie : titre aligné (fin de design-system.css). Retours internes « ‹ Les 7 parcours / versets » en pastille.

### Barre du bas (version 19)
- Quatre onglets par défaut : Lire · Découvrir · Pratiquer · Moi (اقرأ · اكتشف · طبّق · أنا), puis Réglages dans le lecteur. Même sens en français et en arabe.
- Règle (Lamine, version 19-1) : Découvrir = « je cherche ou je veux comprendre » ; Pratiquer = « je m’entraîne, je révise, je progresse ». « Apprendre » devient « Apprendre les mots / تعلّم الكلمات », dans Pratiquer (groupe « S’entraîner »), à côté du rappel et du quotidien.
- Code : bloc délimité en fin de assets/lecture.js (routes renommées avant l’installation de la barre ; libellés de retour traduits par `lecture.retour`).

### Accueil
- Sous la carte « Reprendre ma lecture », une surface unique « parcours » à trois entrées : Le Coran à travers Al-Fâtiha (sens), Fil d’or global (direction), Comprendre les sourates (cohérence, choix de sourate puis lecteur d’étude existant). « Lire mot à mot » est retiré.
- Version 18 : l’accueil a deux écrans. Écran principal = Reprendre ma lecture + le groupe parcours, dont la première ligne est « Le Coran / القرآن الكريم » (les 114 sourates), juste au-dessus de « Le Coran à travers Al-Fâtiha ». Cette ligne ouvre `index.html#sourates` : écran de la liste seule (recherche, vues, catégories) avec un retour « ‹ Lire ». `?sourate=N` ouvre aussi cet écran. Le retour depuis une sourate retrouve l’écran, la position et l’aperçu ouvert.
- Version 19-1 (Lamine) : le bilan (juz’, % lu, cœurs, mots) n’est plus en bas de l’accueil ; il est juste sous « Reprendre ma lecture », précédé d’une ligne « Aujourd’hui · N versets · N mots lus » (mêmes sources que la page Activité : `activite-versets` et `mots-lus` du jour), qui ouvre Activité.
- Chaque entrée : icône en pastille d’accent, titre et sous-titre français groupés à gauche, titre arabe seul à droite (sur deux lignes équilibrées si la place manque). Le sous-titre arabe n’apparaît qu’en mode arabe seul. Phrase d’accroche (« Du sens global… ») plus petite et plus douce.
- Le menu du catalogue ne contient que Sourates et Catégories ; le filtre Ḥizb est retiré du menu (données de repérage conservées).
- En-tête : titre aligné sur le bord des cartes ; réglages et chapelet sur une même ligne en haut à droite (à gauche en mode arabe), à 16 px du bord.

### Rendu des thèmes (tout le site)
- Quatre plans dans chacun des six thèmes : fond de page (lueur légère de l’accent) < cartes (reflet + ombre douce) < carte principale (dégradé `--fond2`→`--fond1`, bord haut lumineux, élévation) ; barre du bas posée au-dessus (floutée, ombre vers le haut).
- L’accent du thème (`--ui-accent` = `--red`) porte les points focaux : libellé et barre de progression de la reprise (`--ui-accent-vif`, contraste ≥ 4,5:1 sur la carte foncée), pastilles d’icônes (`--ui-accent-doux`), onglet actif (teinte + trait), titres arabes des lignes.
- Les mêmes règles s’appliquent à toutes les pages : lignes des catalogues (Explorer, Pratiquer, Mon espace, Apprendre) et groupes de Thèmes avec le français à gauche et le titre arabe seul à droite ; destination principale (`.tile.feature`) traitée comme la carte « Reprendre » ; engrenage à 16 px du bord. Variables dans la dernière section de assets/design-system.css. Toute nouvelle page les reprend ; aucune couleur propre à une page.
- Aucun cadre de focus visible au toucher (« carrés bleus ») sur tout le site : règle globale #sans-focus injectée par assets/couleurs.js (`:focus:not(:focus-visible)`). Le repère reste visible à la navigation au clavier (`:focus-visible`, WCAG 2.4.7) ; ne pas l’ajouter au toucher.

### Carte unique (Lamine, 2026-12-19)
- « Les cartes doivent être toutes pareilles dans le site. » Le modèle est la carte du Tesbih, c’est-à-dire la carte de verset de la sourate ouverte en plein écran (CarteCadre.plein), avec sa barre Précédent / n / Suivant et l’effet de paquet.
- Les cartes de versets (sourate, Thèmes, Favoris, Annonces, parcours…) sont bien faites : ne pas les modifier.
- Noms d’Allah : la page liste les 81 noms (français à gauche, arabe à droite, sourate et verset) et un bouton « Lire en cartes / Reprendre » ; chaque nom s’ouvre dans la carte du Tesbih (`?nom=1`, `parent.NOMS_CARTE`, carteNom dans lecture.js) : nom arabe au recto, sens et référence au verso, position « position-noms ». Même effet que le Tesbih : paquet de cartes, la carte du dessus s’envole (à droite pour Suivant, à gauche pour Précédent) et la suivante monte. Le verset support n’est pas modifié, seulement remplacé à l’affichage comme pour une formule de Tesbih.
- Toute nouvelle série de cartes non coranique (nom, formule, mot) utilise ce même mécanisme ; à défaut (cartes de mots de la page Mots : révision et familles de sens), elle reprend exactement son aspect via la section « Carte unique » de assets/design-system.css (bord, lueur, paquet, arabe Amiri Quran au centre).

### Parcours Al-Fâtiha et Fil d’or
Design commun (fil doré), styles `.fo-*` dans assets/fil-or-global.css (`:is(#fil-standalone,#fatiha-page)`) ; pas de cartes dorées, pas de texte libre entre les sourates.

- **Sommaires** : liste compacte 01–07 (numéro doré), titre français à gauche et arabe à droite sur une ligne, une description dans la langue choisie, nombre de sourates, chevron. Pas de pourcentage dans les sommaires.
- **Al-Fâtiha en dossiers** : les sept versets → page d’un verset (« Verset n sur 7 », verset arabe en grand, traduction, sans titre numéroté ni sous-titre) → sous-dossiers des versets 5, 6, 7 nommés par le fragment du verset (ou par le nom du groupe quand il n’y a pas de fragment, verset 6) → sourates. Le HTML d’origine reste comme données ; la page est construite par son script.
- **Page d’un verset ou d’un parcours** : phrase d’orientation sous la traduction / le titre (`.fo-orient`, ORIENT dans fatiha.html et atlas-fil-or.js) ; sourates reliées par un fil doré vertical avec leur rang (pastille ronde), nom français et arabe, numéro, nombre de versets ; liens texte vers le verset / parcours précédent et suivant.
- **Parties colorées** : versets 5 (2 parties) et 7 (3 parties) d’Al-Fâtiha, en-tête par partie (badge Partie k/n, expression arabe, traduction, nombre de sourates) et couleur de la partie sur le fil, les pastilles et les cadres. Le verset 6 garde ses sections thématiques 6A/6B/6C. Le texte du Coran n’est jamais modifié.
- **Étapes** : chaque étape ou groupe de rapprochement est un en-tête repliable qui n’englobe que ses sourates ; il n’est jamais un bouton de lecture conjointe.
- **« Pourquoi ici »** : une seule phrase par sourate (assets/fil-or-global.js), affichée à l’identique dans le Fil d’or et dans Al-Fâtiha, sur 2 lignes puis dépliable au toucher (texte complet, arabe, « Lire les versets a–b » quand l’étape vise des versets précis). Elle décrit le passage lui-même, sans renvoi à la sourate précédente. Chaque sourate n’apparaît qu’une fois dans le Fil d’or. Chevron › avec une marge fixe.
- **Lecture d’une sourate** : toucher sa ligne ouvre directement sa page native, avec le lecteur et les cartes de transition existants. Aucun bouton « Lire / Reprendre / Relire le parcours », aucune carte de lecture groupée.
- **Progression discrète** (assets/progression-parcours.js, calculée depuis « lus ») : indicateur passif du nombre de sourates lues et du pourcentage, barre fine et pastilles. Aucune position de lecture de famille distincte.
- **Un seul bouton retour** : dans un verset ou un parcours, seul « ‹ Les 7 versets » / « ‹ Les 7 parcours » est visible ; le retour général est masqué (`html[data-fil-vue=parcours]`) avec visibility:hidden + position:absolute, jamais display:none (lecture.js le recréerait en boucle). Les liens internes `data-sans-retour` ne créent pas de retour contextuel. Pas de lien « Lire Al-Fâtiha » sur la page Al-Fâtiha.
- **Navigation robuste** : au retour à la liste, même position de défilement (sessionStorage « fatiha-positions », par vue) ; la maison contextuelle et l’action de fin ramènent au même fil ; navigation de secours au toucher pour iPhone (fatiha.html?debug=1 = journal des touchers).
- **Contenu** : pas de phrase de liaison rédigée pour Al-Fâtiha (pas d’interprétation) ; seule la phrase « pourquoi ici » commune est reprise. Les noms et références cités doivent figurer dans les versets visés (ex. An-Naml et la Basmala de 27:30, vérifié sur quran.com).

### Progression pédagogique Al-Fâtiha
Ordre de lecture proposé, distinct de l’ordre canonique ; classement des 114 sourates conservé. Justifications des douze listes :
- 1 : Réception de la révélation et mission prophétique (Al-ʿAlaq 96:1–5 → Al-Muddaththir 74:1–7 → Al-Muzzammil 73:1–10) → origine du message → authenticité et préservation → fonction → récitation et transmission → réception par les destinataires.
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

Les douze listes Al-Fâtiha sont ponctuées de repères pédagogiques bilingues discrets. Les repères décrivent des angles de lecture proposés, non des catégories exégétiques exclusives.
- Lecture depuis les familles : seul le lecteur natif compte les versets comme en lecture ordinaire ; les autres consultations en cadre (Thèmes…) conservent leurs règles.
- Parcours (Al-Fâtiha, Fil d'or) : lignes de sourate compactes (« pourquoi ici » replié derrière ▾ sur la ligne) et groupes repliables (.fo-gbar : titre, nombre de sourates, « k/n lues ») ; seul le groupe de la première sourate non lue est ouvert au chargement (ProgParcours.groupes).


### Al-Fâtiha — famille de la Basmala (2026-12-19)
Hypothèse pédagogique métatextuelle : la famille rassemble 14 sourates en six étapes. Al-Muzzammil (73), Fuṣṣilat (41), Ash-Shûrâ (42) et Al-Furqân (25) rejoignent cette famille ; Al-Ḥâqqa (69) reste dans le Jugement. Répartition 14/11/13/18/19/21/17, soit 113 sourates distinctes hors Al-Fâtiha. Classification exploratoire, à valider indépendamment. Le Fil d’or global demeure inchangé.


### Al-Fâtiha — ordre fonctionnel
Les 113 sourates hors Al-Fâtiha conservent leur famille principale et sont ordonnées en piliers, développement, charnières. Les liens secondaires des charnières sont accompagnés de références de versets. Classification éditoriale exploratoire, fondée sur les transitions et à valider sur le texte intégral. Les anciennes sous-parties sont remplacées dans cette vue par les trois rôles ; le Fil d’or global reste inchangé.


### Correction — subdivisions des versets 5 et 7
Les subdivisions textuelles historiques sont rétablies : deux expressions pour le verset 5 et trois pour le verset 7. Dans chaque expression, les sourates gardent leur rôle (pilier, développement, charnière), leur appartenance et leurs liens secondaires. Les groupes vides ne sont pas affichés. Cette règle remplace la suppression des sous-parties indiquée précédemment.


### Architecture combinée — parcours thématique et rôles
Le parcours thématique historique (étapes bilingues et ordre de lecture) redevient la structure principale des sept familles, avec deux expressions au verset 5 et trois au verset 7. Les rôles pilier, développement et charnière sont des métadonnées discrètes par sourate, non des groupes de lecture. Les liens secondaires et leurs références sont conservés. Cette règle prévaut sur les regroupements fonctionnels antérieurs.


### Présentation éditoriale allégée
Les 43 étapes thématiques restent visibles. Rôles par symboles et légende unique, connexions dépliables, lecture groupée par icône, séparateurs fins communs à Al-Fâtiha et au Fil d’or global. La Basmala est introduite par le lien entre révélation et miséricorde (41:2, 55:1–2) ; An-Naml est explicitée par 27:6, 27:30 et 27:92.


### Export Spotify personnel
Outil autonome `spotify.html`, réservé à l’usage personnel du propriétaire (Spotify Web API Personal), accessible par lien direct et retour vers Lire → Al-Fâtiha ; il ne figure pas dans le catalogue public. Interface de travail en français, sans menu concurrent. Les sept familles sont lues directement dans le HTML de `fatiha.html` ; Al-Fâtiha est ajoutée en ouverture du parcours intégral uniquement. Album complet de Saad Al Ghamidi proposé par défaut ; aperçu et confirmation explicite avant la création de playlists privées, contrôle des URI dans l’ordre après écriture. OAuth PKCE, aucun Client Secret, jeton en mémoire, retour OAuth exclu du cache du service worker. L’outil ne modifie ni le corpus, ni les données de lecture, ni les favoris ; il requiert Internet et les permissions Spotify. Tests : syntaxe, 114 sourates distinctes, flux simulé avec pagination, huit playlists privées et vérification de l’ordre ; authentification réelle, disponibilité du catalogue et rendu iOS à valider sur le compte du propriétaire.

Correction du 19 décembre 2026 : la connexion réelle a été confirmée par le propriétaire sur iPhone, mais l’édition 2011 a échoué au contrôle de disponibilité. L’outil privilégie désormais l’édition 2018, essaie l’édition 2011 et une troisième édition identifiée via une piste Spotify, puis recherche au plus douze sourates manquantes du même récitant ; contrôles par titre, disponibilité, URI d’origine et URI relinkée. Diagnostic détaillé par édition et liste des sourates non trouvées ; aucun export incomplet. Tests simulés : édition complète, fusion de deux éditions, identifiant sans URI, refus avec 113/114, création privée et ordre des 8 playlists. Disponibilité réelle des pistes et écriture sur le compte à vérifier.

Version 3 : validation réelle sur le compte du propriétaire : 111/114 disponibles, restriction Spotify `market` sur Al-Baqara (2), Quraych (106), Al-Masad (111) dans les éditions précédentes. Essayer les éditions 2012 supplémentaires, l’édition arabe et les variantes de titre, avec vérification du même récitant. Pour Al-Baqara, une série de pistes d’un album indiquant les bornes de versets est acceptée uniquement si elle couvre les versets 1 à 286 dans l’ordre, sans rupture, chevauchement, doublon ou piste indisponible. L’export conserve toutes ces pistes consécutives. Exception à la règle précédente de refus d’export incomplet : si le catalogue ne permet pas les 114 sourates, le propriétaire peut autoriser explicitement un export partiel, avec dénominateur et liste des absences dans les titres/descriptions concernés. Aucun export incomplet par défaut. Simulations : récupération des trois sourates avec Al-Baqara découpée, rejet d’une plage lacunaire, export de 111/114 uniquement après consentement explicite et vérification de l’ordre. Disponibilité effective des nouvelles éditions à valider sur le compte.

Version 4 : sélection d’une seule famille à la fois, famille 1 par défaut à la demande de Lamine ; seuls ses 14 titres sont préparés/exportés, sans dépendre des sourates indisponibles des autres familles. L’export intégral demeure optionnel via « Les 7 familles ». Délai maximal de 18 secondes par requête, bouton réactivé à la fin ou en cas d’erreur, progression visible et arrêt après la requête en cours. Avant reprise, consulter la bibliothèque privée du propriétaire ; ne réutiliser qu’une playlist au titre correspondant, privée et dont les pistes forment le préfixe exact du parcours attendu. Aucun écrasement ni doublon automatique ; conflit ou écriture non confirmée implique vérification et, si nécessaire, confirmation explicite. Journal d’écriture en sessionStorage sans jeton. Tests simulés : famille 1 = 14 pistes dans l’ordre, aucun autre export, délai de création/ajout et reprise, playlist existante partielle, vérification finale. À confirmer sur le compte Spotify réel.

### Navigation et suivi des familles — 19 décembre 2026
- Al-Fâtiha, Fil d’or global et sa vue dans l’Atlas : aucune lecture intégrale ou groupée. Chaque ligne ouvre exclusivement la sourate d’origine ; les références ouvrent cette sourate au verset indiqué. Le lecteur natif réutilise exactement les cartes de transition de assets/transitions.js et le réglage de leur affichage. Aucun autre contenu de transition.
- « Terminer » garde la validation native de lecture et propose le retour au fil d’origine, sans ouvrir la sourate suivante du classement général. L’ordre des familles reste visible ; le lecteur choisit lui-même la prochaine sourate.
- Le suivi repose exclusivement sur `lus`, sans effacer les données personnelles : pastilles pleines pour les sourates intégralement lues, intermédiaires pour celles en cours, nombre de sourates lues et pourcentage dans un indicateur non cliquable. La liste et son groupe courant se réactualisent au retour. Les références, textes coraniques, traductions et 576 transitions restent inchangés.

### Trois ordres pédagogiques des familles d’Al-Fâtiha — 20 décembre 2026
- Une seule partition des 113 sourates hors Al-Fâtiha ; trois perspectives par famille, soit 21 ordres proposés : chronologique et expérientielle (ordre traditionnel du début de révélation des sourates), conceptuelle (progression du thème), textuelle (mots et expressions du verset et leurs échos). Les intitulés des modes sont communs aux sept familles ; les explications sont adaptées à chaque verset, en français et arabe. Le parcours conceptuel est la valeur par défaut ; le choix par famille est mémorisé dans `fatiha-ordre-v1`, indépendamment de `lus`.
- Les deux expressions du verset 5, les trois groupes du verset 6 et les trois expressions du verset 7 restent séparés, dans leur ordre. Chaque perspective peut réordonner et regrouper les sourates à l’intérieur d’une subdivision sans modifier son appartenance, ses rôles, ses liens secondaires ni ses textes. Les ordres conceptuels et textuels conservent leurs parcours propres ; le classement chronologique appartient au mode Messager. Les parcours sont des angles pédagogiques, pas un tafsir ni un ordre canonique.
- Reprendre le bouton de tri, son icône et son panneau inférieur de l’accueil ; styles communs dans `assets/tri-sourates.css`. Un bouton d’information adjacent déplie les trois explications sur place. Une seule sourate s’ouvre à la fois, mêmes transitions natives, même suivi commun et mêmes données personnelles. Le Fil d’or global et l’export Spotify historique ne sont pas modifiés.
- Contrôles éditoriaux : revue des axes et des références des sourates dans `assets/fil-or-global.js`, vérification des étapes thématiques et des échos de chaque perspective ; deux contrôles indépendants de l’intégrité (21 ordres distincts par famille, 339 placements, subdivisions conservées, bornes valides), contrôle de syntaxe JavaScript. Les rapprochements restent une proposition à valider exégétiquement ; test mobile interactif requis sur la version publiée.

### Al-Fâtiha — aperçu individuel des sourates (20 décembre 2026)
- Cette convention remplace, pour Al-Fâtiha uniquement, les groupes/étapes repliables et l’ouverture directe au premier toucher. Les 21 ordres de lecture, leurs étapes et la partition des 113 sourates sont inchangés. Les étapes thématiques sont affichées uniquement dans l’aperçu de chaque sourate ; les subdivisions textuelles (versets 5, 6, 7) restent visibles pour préserver le sens du verset. Le Fil d’or global reste inchangé.
- Une pression simple sur une sourate ouvre ou ferme son aperçu en ligne ; une seconde pression rapide (dans les 280 ms) commence au verset 1. Une seule fiche ouverte à la fois. Reprendre les gestes et les actions de l’accueil via `gesteApercuSourate` et `actionsLectureSourate` (assets/carte-sourate.js). Les commandes ouvrent le lecteur natif au verset 1 ou à la position de reprise disponible ; aucune lecture n’est comptabilisée par l’aperçu. Les connexions et justifications existantes sont dans la fiche. Le rôle (Pilier, Développement, Charnière) est aligné à droite du nombre de versets sur la ligne de sourate. Dans la fiche, lire d’abord l’étape et son explication ; les boutons de début et de reprise sont en dernier, sans bouton supplémentaire de lecture de versets ciblés. Les références éditoriales, le suivi et les routes restent inchangés.

### Al-Fâtiha — quatrième ordre de lecture : rôles (20 décembre 2026)
- Le filtre propose une quatrième option bilingue « Pilier → Développement → Charnière » (clé `roles` dans `fatiha-ordre-v1`). Les trois parcours pédagogiques existants restent disponibles, sans modification ; le parcours conceptuel est la valeur par défaut.
- Trier les 113 sourates selon les rôles existants, au sein de chaque famille et de chaque subdivision des versets 5, 6 et 7. À rôle égal, conserver l’ordre textuel du verset ; l’étape textuelle bilingue reste visible dans l’aperçu de chaque sourate. Le choix de tri ne modifie ni la partition, ni les rôles, ni les connexions, ni les données de lecture. L’information du filtre explique cet ordre. Le classement par rôle est une proposition pédagogique, non un ordre canonique.

### Al-Fâtiha — logiques visibles dans le filtre
- Le panneau de tri affiche pour chacun des quatre ordres son intitulé et un sous-titre bilingue concis décrivant sa logique, adapté à la famille. L’expérience vécue suit l’ordre traditionnel indicatif du début de révélation des sourates, et non une datation certaine de tous les versets. Le bouton d’information conserve l’explication détaillée ; aucun changement des ordres, de la partition ou des données personnelles.

### Al-Fâtiha — progression des modes de lecture
- Pour les sept familles, présenter les ordres dans le filtre et dans l’aide ainsi : conceptuel (Révélation, valeur par défaut indiquée), expérientiel (Messager), textuel (Verset), puis rôles (Pilier → Développement → Charnière). Poser d’abord le cadre conceptuel, explorer ensuite l’expérience vécue, puis approfondir les échos au verset. Les quatre intitulés sont identiques pour les sept familles dans la langue choisie, y compris dans le bandeau du mode actif et dans l’aide ; seuls les sous-titres et explications s’adaptent au verset. « Messager » désigne l’angle chronologique et vécu de la mission prophétique ; « Révélation » désigne la progression conceptuelle du thème. Conserver toute préférence explicite déjà mémorisée par famille. Aucun changement des parcours ni des données de lecture.

### Al-Fâtiha — verset 2 : parcours Révélation
- Proposition pédagogique validée par Lamine : connaître Allah (112, 67, 35), reconnaître Ses signes et Ses bienfaits (30, 16, 6, 51), répondre par la gratitude (34, 105, 106, 14). Les étapes sont bilingues et restent dans les aperçus individuels ; le filtre décrit le passage de la connaissance d’Allah à la gratitude. Fondements : 112:1–4, 67:1–4, 35:1 ; signes et bienfaits : 30:20–25, 16:18, 6:1 et 6:102, 51:56–58 ; réponse humaine : 34:13, 105:1–5, 106:3–4, 14:7 et 14:34–39. Cette modification du mode Révélation ne change pas les modes Verset ou rôles, les autres familles, les références existantes ni l’ordre canonique.

### Al-Fâtiha — mode Messager : chronologie traditionnelle des sept familles
- Référence unique : [Tanzil — Revelation Order](https://tanzil.net/docs/revelation_ordeR), liste traditionnelle d’après Abu Abd Allah al-Zanjani. Le tableau de 114 numéros `ORDRE_REVELATION` est la source des rangs ; dériver les sept parcours Messager à partir des subdivisions existantes (113 sourates hors Al-Fâtiha). Il s’agit du rang traditionnel de début de révélation, non du déroulement de tous les versets ; des divergences de datation existent.
- Repères de lecture indicatifs : débuts mecquois (rangs 1–29), phase intermédiaire (30–67), fin mecquoise (68–86), période médinoise (87–114). Les trois bornes mecquoises sont une convention pédagogique du site, pas des phases historiques datées et établies par Tanzil. Afficher les repères dans les aperçus individuels, la nature chronologique dans les sous-titres, et les limites et la source accessible dans l’aide bilingue du filtre.
- Conserver la partition et les subdivisions des versets 5 à 7 : chronologie ascendante dans chacune ; ne pas fusionner les sous-groupes pour produire une chronologie globale. Le mode Révélation reste par défaut, les modes Révélation, Verset et rôles, les données personnelles, liens, rôles et textes restent inchangés. Pour le verset 2 : 105, 112, 106, 35, 6, 34, 51, 16, 14, 67, 30.

### Al-Fâtiha — verset 3 : parcours Révélation
- Ordre pédagogique validé : comprendre la miséricorde (55, 39), ressentir la consolation (93, 94), observer la miséricorde dans les récits (19, 20, 28, 12, 38, 21, 10), accueillir le secours et le pardon (48, 110). Les étapes bilingues sont visibles dans les aperçus individuels. Les rapprochements textuels priment sur la longueur des sourates : appel au pardon (39:53), réconfort (93:3 et 94:5–6), protection de Moïse (20:39 et 28:7), pardon de Yûsuf (12:92), épreuve et délivrance d’Ayyûb (38:41–44 et 21:83–84), délivrance de Jonas et de son peuple (21:87–88 et 10:98), miséricorde pour les mondes (21:107), secours et demande de pardon (48:1–3 et 110:1–3). Aucun changement du texte ni des autres modes ou familles.

### Al-Fâtiha — parcours Révélation des versets 4 à 7 (20 décembre 2026)
- Ordres pédagogiques validés par Lamine : les échos coraniques et la continuité du sens priment sur la longueur des sourates. Les repères restent bilingues et uniquement visibles dans les aperçus individuels. Conserver les subdivisions et les rôles existants.
- Verset 4 : comprendre la résurrection (78, 86, 50, 36, 75), observer les bouleversements (79, 81, 82, 84), comprendre le jugement et les destinées (69, 56, 77, 52, 88, 32), mesurer sa responsabilité (101, 99, 89). La première création (86:5–8, 36:77–83), les bouleversements (75:7–10) et l’appel à l’âme apaisée (89:27–30) jalonnent ce parcours.
- Verset 5A : consacrer son adoration à Allah (109, 108), purifier son âme (91, 92, 95), reconnaître les qualités du croyant (23, 70), vivre sa foi au quotidien (22, 62, 66), retenir les conditions du salut (103). Rapprocher notamment l’exclusivité de l’adoration et de la prière (109:1–6, 108:2), ainsi que les qualités du croyant (23:1–11 et 70:22–35).
- Verset 5B : comprendre les épreuves de la foi (29, 85), apprendre la persévérance à travers les récits (37, 11, 18), cultiver la confiance et chercher refuge (64, 113, 114). L’exhortation à la fermeté et la fonction des récits prophétiques (11:120) éclairent la progression vers la confiance et le refuge.
- Verset 6 : conserver 6A et 6B exactement. En 6C : acquérir la sagesse (31, 17), pratiquer la justice et la solidarité (83, 90, 76), accorder ses actes à sa foi (61, 59). Échos : 83:1–3, 90:12–16 et 76:8–9 ; 61:2–3 et 59:18–19.
- Verset 7 : conserver intégralement l’ordre existant des trois groupes. L’aide du mode Révélation précise que la distinction entre refus et égarement est pédagogique et que ces attitudes peuvent se recouper.
- Les modes Messager, Verset et rôles, l’export Spotify historique, le Fil d’or global, les textes, les traductions, les transitions et le suivi personnel restent inchangés. Les sept parcours conceptuels forment une partition de 113 sourates hors Al-Fâtiha, et ne constituent ni une chronologie ni un ordre canonique.

### Déplacement du mode Messager vers l’accueil — 20 décembre 2026
- L'ordre chronologique appartient au catalogue intégral Lire → Sourates, non aux familles d’Al-Fâtiha : afficher « Messager · ordre chronologique » immédiatement après l’ordre du Coran, avec une explication concise bilingue dans le panneau de tri existant. L'ordre canonique reste le défaut du catalogue ; conserver toutes les autres options et la clé `tri-sourates` (nouvelle valeur `messager`). La recherche conserve l’ordre sélectionné. La même fonction `lecture.classement` détermine le catalogue et la proposition de sourate suivante en fin de lecture ordinaire ; si le mode Messager est choisi, le bouton de reprise conserve la position en cours et suit la chronologie pour les prochaines sourates non lues. Aucune lecture n’est validée par un tri.
- Déplacer le tableau `ORDRE_REVELATION` de 114 numéros, sans le modifier, dans assets/lecture.js. Source : [Tanzil — Revelation Order](https://tanzil.net/docs/revelation_ordeR), ordre traditionnel indicatif du début de révélation, non chronologie certaine de chaque verset. La liste part d’Al-ʿAlaq (96), passe par Al-Fâtiha (1) en cinquième position et se termine par An-Naṣr (110). Aucun regroupement thématique ou phase artificielle dans ce catalogue chronologique.
- Al-Fâtiha : les trois seuls tris sont Révélation (par défaut), Verset et Pilier → Développement → Charnière. Conserver intégralement leurs ordres, les 113 sourates, leurs subdivisions et les aperçus. Retirer le mode Messager de son filtre et de son aide ; une ancienne préférence `experience` retombe sur Révélation, sans toucher aux autres préférences ni au suivi. Cette décision remplace les anciennes conventions relatives aux parcours chronologiques par famille. Les routes de retour, textes, transitions, Fil d’or global et export Spotify historique ne changent pas.

### Al-Fâtiha — Échos au verset (20 décembre 2026)
- Renommer le mode `textuel` « Échos au verset » / « أصداء الآية » dans le filtre et l’aide, sans changer la clé de préférence. Trois ordres seulement : Révélation (défaut), Échos au verset, rôles. Le mode Messager reste uniquement dans le catalogue de l’accueil.
- Appliquer les ajustements approuvés : famille 1, Fuṣṣilat conserve la tête de son étape (41:2) ; famille 4, placer Al-Infiṭâr à la fin de l’étape du Jour (ordre de l’étape 78, 79, 81, 84, 77, 82), car 82:15–19 lie explicitement Jour de Rétribution et souveraineté ; famille 5A, Ash-Shams rejoint la foi vécue et ses fruits (91, 92, 95, 103 ; 91:9–10), après les actes de culte. En 6B et 6C garder les listes mais réunir l’expression « droit chemin » dans les intitulés (vie en société et conduite personnelle). Familles 2, 3 et 7 : conserver leurs listes ; ajouter les connexions secondaires vers le verset 7 pour An-Nisâʾ (4:69) et Maryam (19:58), sans doublons.
- Une fiche d’Échos au verset affiche, dans la zone existante d’aperçu (pas sur les lignes fermées), l’expression arabe exacte issue d’Al-Fâtiha, son sens français, la nature du lien et une référence inclusive, avec une brève justification bilingue spécifique remplaçant le paragraphe général dans ce mode seulement. Pas de commande nouvelle pour lire les références : boutons de lecture et de reprise en dernier. « Écho lexical » désigne une formulation commune ou une racine attestée ; « Écho de sens » une correspondance de notion ; « Prolongement thématique » un angle de lecture non littéral. Ne pas attribuer un écho lexical à chaque sourate ni assimiler les groupes pédagogiques à une exégèse exhaustive. Les 113 références sont vérifiées dans le corpus du projet, à raison d’un passage repère par sourate. Les deux autres modes reprennent leurs contenus existants ; à rôle égal, le tri par rôles suit l’ordre textuel actualisé, selon la convention en vigueur. Aucun changement du texte, des traductions, des transitions internes, du Fil d’or global, du classement chronologique, de l’export Spotify historique ou des données personnelles.


## 11. Cohérence transversale — version 21

Cette convention complète le modèle d'en-tête et la barre à quatre univers de la version 20-1. Le chantier de design ne modifie ni les routes ni les données du texte coranique, ni le moteur, ni les gestes, ni les dimensions des cartes du lecteur. La version de référence reste la dernière version intégrée sur main avant ce chantier.

### Présenter l'information selon l'intention

- **Choisir / explorer** : catalogue bilingue, une seule surface par groupe logique, une ligne par destination. La ligne présente le titre français, le titre arabe (dans la langue choisie), la métadonnée utile et éventuellement une icône fonctionnelle. Les symboles purement décoratifs n'ont pas de place dans les listes.
- **Comprendre / étudier** : titre, question ou thème, passage et référence ; explication ou action de lecture au toucher. Les sections de Questions sont des listes continues de détails natifs, et la progression du fil d'or reste une liste ordonnée. Ne pas masquer ni raccourcir le texte coranique.
- **Lire / pratiquer** : aucune réécriture des cartes, de leur hauteur et de leurs gestes. Les catalogues de Tesbih présentent les moments selon la même grammaire que Pratiquer ; lorsque le moment est sélectionné, son titre et son retour contextuel remplacent le titre de catalogue.
- **Suivre / agir** : surfaces de suivi communes, informations passives distinctes des commandes, une action principale, une seule sélection visuellement marquée. Le calendrier, l'étoile de Khatm, le graphe et le chapelet conservent leurs interactions spécifiques.

### Mise en œuvre

- Les variables v21 et les motifs de présentation résident dans `assets/design-system.css`. Pour un groupe de choix, réutiliser `.ui-choice-list` et ses boutons (lignes avec séparateurs, état actif teinté et focus visible). Les catégories d'Annonces, les situations de Dans ma vie et les moments de Tesbih partagent ce modèle. Les anciennes commandes dorées de catalogue sont neutralisées : l'or reste un accent de progression et du fil d'or, pas un style générique de bouton.
- Le retour contextuel interne reprend une pastille de 44 px, avec libellé de destination. Le mode de vue actif utilise la même teinte que la navigation principale, et non un bouton de lancement. Les sous-écrans doivent conserver leur route et leur état. Les en-têtes, les commandes d'apprentissage, tout texte éditorial et les choix de langue restent distincts du lecteur de versets.
- Salons adopte le registre, le menu et l'enveloppe communs existants, avec `juz.js` avant `lecture.js` et sans ancienne navigation concurrente. Son service de discussion demeure inchangé et dépend d'Internet. Spotify demeure un outil personnel sans entrée dans le menu public ; seule son enveloppe et son titre adoptent les mêmes variables. Aucun changement de son OAuth ou de l'export.
- Le test `tests/design-unifie-browser.py` vérifie les enveloppes des pages publiques et de l'outil personnel, le format des nouvelles listes, leurs retours et les données personnelles de test. La CI prévoit les six thèmes, trois langues, fenêtres de 320 à 430 px, paysage et bureau ; les captures accompagnent le résultat. La réussite de cette CI ne remplace pas la vérification visuelle sur iPhone/Safari, ni le contrôle des services externes. Ne pas publier avant les contrôles requis.

### Al-Fâtiha — une seule page en accordéon (V25)

Décision ergonomique (V25, remplace la navigation par onglets de la V24) : « Le Coran à travers Al-Fâtiha » n’a plus de pages ni de sous-pages. Les sept versets restent sur une seule page ; chaque famille de sourates s’ouvre directement sous son verset.

- Toucher un verset ouvre sa famille juste en dessous ; toucher de nouveau le même verset la referme ; toucher un autre verset referme la famille précédente et ouvre la nouvelle. Une seule famille ouverte à la fois. Le verset est un `button` avec `aria-expanded` et `aria-controls` ; la famille est une `region` étiquetée par son verset.
- Pas de changement de page ni de défilement brutal : le verset touché reste à sa place à l’écran (compensation de la famille refermée au-dessus) ; si la famille s’ouvre en bas d’écran, elle remonte en douceur (instantané si « réduire les animations »).
- Interdits sur cette page : onglets numériques de familles, boutons de retour ou précédent/suivant entre familles, lien « Les 7 versets », en-tête de page de verset qui répète le verset déjà affiché sur la ligne.
- Adresses : `fatiha.html#famille-1` à `#famille-7` restent valides et ouvrent automatiquement la famille correspondante (aussi `#famille-N-…`). L’adresse suit la famille ouverte par `history.replaceState`, sans entrée d’historique ; le retour contextuel du lecteur ramène donc à la famille ouverte, et la fiche de sourate quittée se rouvre au retour. Les panneaux portent l’identifiant interne `fa-famille-N` pour éviter tout saut d’ancre natif.
- Sourates : les cellules communes de « Toutes les sourates » (`celluleSourate` / `carteSourate` de `assets/carte-sourate.js`, liste `.cellules`) avec la fiche commune `.fs` dessous, sans nouveau design. Elles gardent noms français et arabes, numéro, nombre de versets, lieu, prosternation, anneau des parties lues, étoile favorite. Le rôle (Pilier, Développement, Charnière) s’ajoute comme repère `.tg.fo-role`. Même geste que l’accueil (`gesteApercuSourate`) : un toucher ouvre/ferme la fiche, deux touchers ouvrent la sourate au verset 1.
- La fiche conserve l’étape, la phrase « pourquoi ici » ou l’écho au verset, les connexions avec Al-Fâtiha et les commandes Lire/Reprendre. Les intertitres de parties (v. 5 et 7, couleur de partie en liseré de cellule) et les sections du verset 6 restent dans la liste.
- Outils de la famille ouverte, sur une ligne : libellé du tri actif, progression `ProgParcours.suivi` avec barre, bouton de tri (même composant que l’accueil : `.fa-tri-open` partage le style de `#triOuvrir`, feuille `#faTriChoix` partagée avec `#triChoix`), bouton info (orientation et explication des ordres, fermé par défaut). Les trois ordres Révélation, Échos au verset et Rôle (clé `fatiha-ordre-v1`) sont inchangés.
- Aucun changement des 113 appartenances, des trois ordres, des données pédagogiques, du lecteur ou des clés de suivi. Tests : `tests/fatiha-accordeon-browser.py` (Chromium et WebKit, six palettes, trois langues, 320 px à bureau) et `tests/navigation-globale-integrite.py` (données des familles identiques à l’octet).

### Fil d’or global et repères des parcours (V26)

- `fil-or.html` suit la même logique d’accordéon que la page Al-Fâtiha : un toucher sur un parcours l’ouvre juste dessous, un second le referme, un autre parcours le remplace ; plus de sous-page, de « ‹ Les 7 parcours » ni de parcours précédent/suivant. `?fil=N` ouvre le parcours N (adresse tenue par replaceState). Sourates = cellules communes + fiche `.fs` (phrase « pourquoi ici », versets visés, Lire/Reprendre) ; groupes « Lire ensemble » en intertitres ; orientation sous le bouton info.
- Sur ces deux pages, le titre est tout en haut, sur la ligne du retour (réduit à sa flèche, nom en `aria-label`) et des réglages.
- Les cellules de parcours (`celluleSourate`) affichent un repère « Lue » (coche verte) devant l’étoile quand tous les versets de la sourate sont lus (clé `lus`).
- Le rôle Pilier / Développement / Charnière s’affiche en symbole seul (disque plein doré, cercle, losange vert), à la taille des repères lieu et prosternation ; le nom reste en info-bulle et pour les lecteurs d’écran.

### Accueil et Découvrir (V27)

- L’accueil montre « Reprendre », la ligne « Aujourd’hui · versets · mots lus · cœurs » (cœurs du jour = parties terminées contenant un verset lu aujourd’hui), puis directement la liste « Toutes les sourates » (recherche, tri, Sourates/Catégories). Plus de menu « Le Coran / Al-Fâtiha / Fil d’or » ni de ligne juz’ / % / cœurs / mots. `index.html#sourates` reste valide.
- « Le Coran à travers Al-Fâtiha » et « Fil d’or global » sont rangés dans Découvrir, groupe « Chercher et relier », sous Recherche ; leur retour et leur onglet actif sont Découvrir.

### Accueil : favoris et activité (V28)

- Une étoile ronde (même bouton que le tri et la loupe) filtre la liste « Toutes les sourates » sur les favorites (clé `sourates-fav`, choix gardé dans `filtre-favoris`) ; elle est pleine et dorée quand le filtre est actif, masquée hors de la vue Sourates.
- En fin de sourate (V42), « Favoris » ramène à l’accueil avec ce filtre allumé, sans passer par favoris.html ; « Toutes les sourates » ramène à l’accueil avec le filtre éteint.
- La ligne « Aujourd’hui » porte une icône d’activité (courbe) et reste le lien vers Activité. Pas de rangée de raccourcis supplémentaire : Al-Fâtiha et le Fil d’or restent dans Découvrir.

## Lectures complètes dans les cellules de sourate (V29)

- Le repère « Lue » (coche) est retiré des cellules (V29-1) : le compteur suffit.
- `carteSourate` lit `lecture.lectures()` (clé `lectures-sourates`) : dès qu’une sourate a été lue en entier au moins une fois, la cellule affiche une pastille dorée « × N » devant l’étoile et la cellule est « allumée » (classe `.luj` : bord doré et lueur).
- Rien n’est affiché tant que la sourate n’a jamais été lue en entier (pas de « × 0 »).
- Vaut partout où la cellule commune est utilisée (accueil, Al-Fâtiha, Fil d’or). La page Favoris garde son propre compteur (cartes `direct`).

## Rôle des sourates sur toutes les cellules (V29)

- Le symbole du rôle (disque doré = Pilier, cercle = Développement, losange vert = Charnière) est posé par `carteSourate` : il apparaît sur toutes les cellules de sourate (accueil, Al-Fâtiha, Fil d’or, favoris), comme le compteur « × N ». Al-Fâtiha, point de départ, n’a pas de rôle.
- La correspondance est dans `assets/carte-sourate.js` (copie de `ROLES` de fatiha.html). `legendeRoles()` affiche les 3 symboles avec leur nom : sous les outils de chaque famille d’Al-Fâtiha et de chaque parcours du Fil d’or, dans l’option du tri, et au-dessus de la liste triée par rôle.
- Accueil : tri « Par rôle · Pilier, Développement, Charnière » (Al-Fâtiha en tête, puis Piliers, Développements, Charnières, chaque groupe dans l’ordre du Coran).

## Accueil sans Sourates / Catégories (V30)

- Le sélecteur Sourates / Catégories (#vues) est masqué : l’accueil montre toujours la liste des 114 sourates. `?sourate=N` fait défiler jusqu’à la sourate dans cette liste.

## Étoile en haut et légende-filtre des rôles (V31)

- L’étoile favorite est sur la ligne du nom, à droite du nom arabe (`.l1>.etf`), pour dégager la ligne du bas des cellules.
- La légende des rôles (`legendeRoles()`) est faite de boutons-filtres : un toucher n’affiche que ce rôle dans la zone (liste de l’accueil triée par rôle, famille d’Al-Fâtiha, parcours du Fil d’or), un 2e toucher réaffiche tout. Les intertitres sont masqués pendant le filtre.

## Fiche de sourate allégée (V32)

- Sous une sourate de l’accueil, la fiche commence par une ligne discrète « Commence dans le Juz’ · Ḥizb » et un chevron pour refermer ; puis le bouton de lecture ; puis Comprendre et Enseignements côte à côte, en petits boutons secondaires. Plus de phrase d’aide « Touche deux fois… ». Le geste ne change pas (1 toucher = fiche, 2 touchers = lecture).

## Un toucher = lecture (V33)

- Choix de Lamine (piste 1) : un toucher sur une cellule de sourate ouvre la lecture, là où on s’était arrêté (`versetReprise(n)` : dernier verset ouvert, sinon 1er non lu, sinon verset 1). Plus de double toucher.
- Le bouton (i) en bas à droite de la cellule (`.ifs`, `data-info`) ouvre ou referme la fiche : accueil = position, lecture, Comprendre / Enseignements ; Al-Fâtiha et Fil d’or = « pourquoi ici » et lecture. Vaut partout via `gesteApercuSourate()` (carte-sourate.js). Pas de (i) sur les cartes `direct` (Favoris).

## Comprendre et Enseignements dans la cellule (V34)

- Accueil : plus de fiche sous la sourate (Lamine « je ne veux plus voir ça »). Un toucher = lecture là où on s’est arrêté ; livre = Comprendre, ampoule = Enseignements, directement dans la cellule (`.etudes`, `data-study`), seulement là où `ouvrirEtude` existe (accueil). Al-Fâtiha et Fil d’or gardent le (i) pour « pourquoi ici ».
- Lueur des sourates lues plus intense (`.s.luj`).

## Cellule en 2 colonnes, Pilier en bleu (V35)

- Ligne du haut : n° + nom français à gauche, nom arabe + étoile à droite. Ligne du bas : progression, rôle, « × N » à gauche ; versets, lieu, prosternation, livre/ampoule (ou (i)) à droite. Flèche › à droite de la carte (dorée si lue).
- Le doré est réservé aux sourates lues : le symbole Pilier passe en bleu (`.fo-role-p`).

## Synthèse appliquée (V36)

- Choix de Lamine « suivre toute la synthèse » : halo « lue » adouci (bord doré 45 %, ombre 8 px à 15 %), « × N » seulement à partir de 2, plus de livre/ampoule dans les cellules.
- Comprendre (livre) et Enseignements (ampoule) sont dans la page de lecture, en haut à gauche de la carte du verset (`#ligne .etudes-lect`, bloc V36 en fin de lecture.js). Le lecteur pas à pas est dans `assets/etude.js` (partagé avec l’accueil) ; transitions.js et fiches-etude.js sont chargés au premier toucher.

## Cellule compacte (V37)

- Demande de Lamine : plus de boutons-filtres Pilier / Développement / Charnière nulle part (`legendeRoles()` renvoie vide), plus de symbole de rôle ni de pastille de progression dans la cellule.
- Ligne du bas, alignée à gauche : nombre de versets, lieu (Kaaba / coupole), sajda, « × N » (dès 2). Le (i) reste à droite dans Al-Fâtiha et le Fil d’or. Cellule plus basse (≈ 75 px).
- Le tri « Par rôle » reste disponible.

## Cellules identiques partout (V38)

- Demande de Lamine : plus de (i) dans les cellules d’Al-Fâtiha et du Fil d’or. Toutes les cellules de sourate (accueil, Al-Fâtiha, Fil d’or) ont la même taille et le même format (mesuré : 359 × 71 px sur iPhone 13). Un toucher = lecture.

## Bouton « ? » Pourquoi ici (V39-1)
- Un seul « ? » par famille d'Al-Fâtiha et par parcours du Fil d'or, dans la barre de progression, à droite du (i). Pas de « ? » dans les cellules.
- Un toucher déplie, sous la barre, le « pourquoi ici » de chaque sourate de la famille, dans l'ordre affiché (suit le tri), en texte seul (nom FR/AR, phrase FR + AR), sans bouton Lire. Un toucher sur le bouton ou sur le texte referme.
- Source unique : `assets/fil-or-global.js`, même phrase dans les deux parcours. Les phrases décrivent la sourate elle-même, sans référence à la position ni à une autre sourate, puisque l'ordre diffère d'un parcours à l'autre.

## Haut et bas de la carte de verset allégés (V43)

- Demande de Lamine (2026-12-21). En haut, « Sourate » s'ouvre comme « Verset » : il contient Enseignements (icône « i », plus d'ampoule) et Comprendre (livre). Un seul panneau ouvert à la fois ; un toucher ailleurs ou Échap le referme.
- La barre Précédent / N / Suivant n'est plus affichée sur les versets : on change de verset en balayant (ou avec les flèches du clavier). `#prev` et `#next` restent dans la page, hors écran, pour les lecteurs d'écran et le code existant. C'est l'exception à la règle des boutons Précédent / Suivant visibles.
- « 30 / 135 » rejoint les outils en bas de la carte (`#outils-verset`) et ouvre toujours la grille des versets. Sur une transition, il indique la partie.
- « 30 / 135 » est au centre exact de la carte, avec autant de place pour les outils de chaque côté.
- Pas de bouton « Terminer » sur les versets (Lamine, V44) : au dernier verset, un balayage de plus ouvre l'écran de fin (ou referme la liste de cartes). C'est l'exception à la règle « ne jamais terminer une lecture par un swipe » ; les contrôles de lecture complète restent les mêmes.
- Les cartes du Tesbih et des noms d'Allah gardent leur barre.

## Barre d'outils de la carte de verset (V45)

- Choix de Lamine (2026-12-21) : cinq outils de 44 px, dans cet ordre : Boucle · Écouter · 87/88 · Auto · Comprendre. Le compteur est au centre exact ; « Écouter » est l'action principale (seule pleine à l'arrêt).
- Boucle : icône de répétition distincte du ↻ qui retourne la carte ; active, elle affiche « 2× », « 3× »… ou « ∞ ». Toucher = un tour de plus ; appui long = sans fin si rien n'est réglé, sinon remise à zéro. Elle répète la sourate, pas l'audio du verset.
- Auto : « ▶| » à l'arrêt, pause et « Auto » en marche, pour ne pas le confondre avec l'écoute. Le défilement est suspendu tant que « Verset » ou « Sourate » est ouvert.
- Partager, Favori, Versets liés et Explication sont dans « Verset » en haut, avec leur nom. Une étoile sur « Verset » signale un favori, un point doré des versets liés ou une explication. Double toucher sur la carte = favori (inchangé).
- Répéter l'audio (V46, Lamine) : dans « Verset », − / nombre / + (1 à 99) et ∞, réglage gardé sur l'appareil (`audio-repeter`). Le nombre d'écoutes restantes est une pastille sur « Écouter ». Le défilement Auto attend la dernière écoute ; changer de verset arrête l'audio.


## Accueil : Mon cheminement (V48)

- Remplace la carte « Reprendre ma lecture » et la ligne « Aujourd’hui » par une seule surface « Mon cheminement — رحلتي », lien vers Activité, avec exactement l’icône de courbe de la ligne précédente. Les trois chiffres du jour conservent leur définition et leurs clés existantes : versets distincts, mots lus et parties terminées contenant un verset lu aujourd’hui.
- Sept repères passifs pour les sept dates locales jusqu’à aujourd’hui inclus ; une coche signale une lecture enregistrée (versets ou mots lus). Aucun objectif, classement, série obligatoire ni récompense. Une courte phrase d’encouragement non coranique accompagne l’état réel.
- La liste des sourates vient directement sous cette surface ; une sourate reprend toujours au verset mémorisé via le mécanisme commun, sans modifier les clés, compteurs, favoris ou routes. L’écran #sourates conserve son catalogue seul. Le doré est réservé au repère d’activité et à la progression.

## Accueil : carte Mon cheminement compacte (V49)

- Carte à hauteur réduite : titre et icône Activité conservés, chiffres du jour compacts, sept repères hebdomadaires regroupés sur une ligne (deux rangées de repères sur les très petits écrans), phrase courte maintenue. Espacement réduit avant la liste des sourates.
- Motif décoratif en filigrane : étoile à huit branches centrale dorée, entourée de huit étoiles plus petites, adapté aux couleurs du thème. Motif non interactif, masqué aux lecteurs d’écran et derrière le contenu ; aucune signification religieuse ou affirmation structurelle n’est attribuée au décor. Les données et la navigation restent inchangées.

## Accueil : clarté des titres et des cellules (V50)

- Filtre étoile actif : le titre de la liste devient « Sourates favorites — السور المفضلة » ; le nombre reste dans le sous-titre. Une recherche porte sur les 114 sourates et reprend donc « Toutes les sourates ».
- Le titre français et le titre arabe de la liste tiennent sur la même ligne sur téléphone (repli seulement sur les écrans très étroits).
- « Mon cheminement » : le motif est cantonné au coin supérieur (côté flèche) et s’efface en dégradé ; aucun trait derrière les chiffres ni les sept repères. Le jour actuel est en gras et doré.
- Cellule de sourate, partout : « 7 versets » à gauche, nombre en arabe sous le nom arabe avec l’accord juste (٧ آيات, ٥٣ آية : pluriel de 3 à 10, selon les deux derniers chiffres). « × N » devient « lue N× » (accordé avec « sourate »), aussi dans Favoris. Étoile dessinée plus petite (18 px), zone de toucher inchangée (40 px).

## Accueil : reprise, progression et repères (V51)

- « Mon cheminement » : bouton « Reprendre · sourate, verset » en bas de la carte (dernier verset ouvert ; sourate terminée : la suivante ; jamais lu : « Commencer » à Al-Fâtiha). C’est un vrai bouton, à côté du lien vers Activité et non dedans. Icône et motif en or doux, compteurs à zéro estompés, jours en deux lettres (Lu, Ma, Me…). La ligne reste celle des 7 derniers jours : pas de semaine fixe ni d’étiquette « auj. ».
- Cellules de sourate, partout : fine barre de progression en bas, dans la couleur d’accent, seulement si la sourate est entamée et pas encore lue en entier (le doré reste réservé aux sourates lues). Exception au retrait de la progression décidé en V37.
- Toucher la Kaaba, la coupole ou le badge doré affiche sa légende (mecquoise, médinoise, verset de prosternation et son numéro) sans ouvrir la sourate ; un toucher la referme.
- Barre du bas : libellés resserrés sous 370 px pour que « Comprendre » actif ne soit pas coupé.
- Le nom du tri actif est un bouton avec ⌄ qui ouvre le panneau de tri. Étoile des cellules : zone de 44 px.

## Accueil : série de jours, reprise et tri unique (V52)

- « Mon cheminement » : « N jours d’affilée » dès 2 jours de lecture consécutifs (jusqu’à aujourd’hui, ou hier si rien n’est encore lu aujourd’hui) ; sinon « 7 derniers jours », sans jamais signaler une série perdue. Demande de Lamine, qui remplace la règle « pas de série de jours » de la V48 pour cette seule étiquette. Statistiques centrées en trois colonnes égales.
- « Reprendre » est l’action principale : fond teinté, « sourate · 17 / 286 » et fine barre (position dans la sourate). La barre des cellules compte, elle, les versets lus.
- Une seule commande de tri : le nom du tri avec ⌄, toujours visible sous le titre (« Ordre du Coran » par défaut). L’icône de tri est retirée ; restent l’étoile et la loupe.
- Barre du bas presque opaque, et plus d’espace sous la liste.

## Panneau « Trier les sourates » (V53)

- Six entrées en deux familles séparées par un seul filet : ordre du Coran, Versets, Mots, ordre alphabétique ; puis Messager et Par rôle, chacun avec sa phrase d’aide. Titre en français et en arabe.
- Versets et Mots tiennent sur une ligne avec ↑ (croissant) et ↓ (décroissant). Toucher le nom choisit l’ordre croissant, puis l’autre sens s’il est déjà actif. Clés de tri inchangées (`tri-sourates`).
- Option active : fond légèrement teinté et coche, sans bordure. Le focus ne va sur l’option qu’à l’ouverture au clavier. Même style pour la feuille d’Al-Fâtiha (`#faTriChoix`).

## Quatre onglets (V61)

- Lire · Explorer · Pratiquer · Moi (اقرأ · استكشف · طبّق · أنا). Règle de Lamine : dans Explorer on lit pour comprendre, dans Pratiquer on fait quelque chose soi-même. Une seule intention par onglet, une seule carte par destination (« Ma progression » est dans Pratiquer, pas dans Moi ; les réglages sont seulement dans l’engrenage).
- comprendre.html redirige vers explorer.html#cles ; aucune adresse n’est supprimée. Un raccourci personnalisé vers « Comprendre » devient Explorer.
- Descriptions des cartes : une ligne sur iPhone, sans mot orphelin ; dans Pratiquer, elles disent l’action (« Choisir ses versets », « S’arrêter et réfléchir »).
- Explorer et Pratiquer tiennent sans défiler sur un iPhone de 390 px, Safari compris (hauteur utile 664 px).
- Pas d’icône de carte identique à celle d’un onglet : Paraboles = guillemets, Dans ma vie = soleil, Invocations = mains ouvertes, Ma progression = graphique, Sîra = rouleau.
- « Cœurs gagnés » s’explique au toucher (même bulle que la Kaaba et la coupole), sans ouvrir Activité.

## Rapport des familles d’Al-Fâtiha (V62)

- Demande de Lamine (25 décembre 2026) : un « ? » sur la page Al-Fâtiha, avec les faits saillants des sept familles et de leurs sous-familles. Exception assumée à la règle « pas de texte rédigé » de cette page : ce sont des constats sur les mots, avec références, et la note finale rappelle que ce n’est pas un tafsîr.
- Une seule feuille `#faRapport` (assets/rapport-fatiha-vue.js, textes dans assets/rapport-fatiha.js). Le « ? » en haut de page ouvre la vue d’ensemble ; celui de la barre d’une famille ouvre cette famille. Le « Pourquoi ici » commun y est replié en bas. Le Fil d’or garde son panneau V39.
- Titres en français et en arabe, texte dans la langue choisie (français en mode deux langues). Citations arabes copiées du corpus. Une référence ouvre le verset (`?v=N`) et le retour rouvre la feuille au même endroit.
- Si une sourate change de famille, revoir les comptes et les phrases du rapport.

## Parcours numéroté d’Al-Fâtiha (V64)

- Demande de Lamine (26 décembre 2026) : dans chaque famille, les étapes forment une liste numérotée, sans ligne verticale (retirée à sa demande, V66) (pastille, titre français, titre arabe dessous, nombre de sourates, chevron). Toucher une étape l’ouvre sur ses sourates.
- Ordres « Révélation » et « Échos au verset » : numéros continus dans la famille, même à travers les parties (versets 5 et 7) et les sections (verset 6). « Par rôle » reste une liste simple, sans étapes.
- La première étape est ouverte à l’arrivée ; une seule étape ouverte à la fois ; l’étape quittée est rouverte au retour d’une sourate. Les sourates restent les cellules communes, à pleine largeur et sans aucun changement de présentation (V65, demande de Lamine) : le parcours s’ajoute autour, il ne les modifie pas.
- Titres et répartition viennent de `PARCOURS` et du HTML source : ne pas les recopier ailleurs. Seule exception : assets/cartes-fatiha.js, généré par script (V67).

## Comprendre : cartes d’Al-Fâtiha (V67)

- Demande de Lamine (26 décembre 2026) : dans Pratiquer → Apprendre, une carte « Comprendre / افهم » ouvre cartes-fatiha.html, version allégée des cartes mentales d’Al-Fâtiha, pour apprendre vite. À ne pas confondre avec comprendre.html (redirection vers Explorer).
- Un écran = un verset choisi par les chiffres 1 à 7 : verset arabe, titre de la famille, nombre de sourates et d’étapes, puis les étapes. Tout se déplie : étape → sourates → parties → repères avec leur verset (`?v=N`). Une seule étape, une seule sourate et une seule partie ouvertes à la fois ; la première étape est ouverte à l’arrivée. Pas de ligne verticale, pas de couleur propre à la page.
- Les titres courts et les repères servent à se rappeler ; ils sont tirés de la traduction Hamidullah abrégée, sans tafsîr. Le titre arabe d’une partie apparaît quand on l’ouvre, pour garder la liste légère.
- assets/cartes-fatiha.js est généré : `node scripts/cartes_fatiha.js` (étapes de `PARCOURS`, parties de assets/parties.js, textes de scripts/cartes-fatiha.txt). Le relancer si une sourate change d’étape ou si les parties changent.

## Dans ma vie : mémoire « De l’écoute à l’acte » (V68)

- Demande de Lamine (26 décembre 2026) : le second onglet de vie.html porte le mémoire « De l’écoute à l’acte / من السماع إلى العمل » ; « Le miroir du Coran » est supprimé, ne pas le remettre.
- Six étapes en liste numérotée, une seule ouverte à la fois, la première à l’arrivée. Adresse directe : `vie.html#memoire/<étape>`. Toucher un extrait ouvre le verset entier avec `CarteCadre.plein`.
- vie/memoire.json est généré : `node scripts/memoire.js` depuis scripts/memoire.txt. L’arabe vient de donnees/ et tout extrait français absent de la traduction arrête la génération.
- Le classement en étapes est une lecture : la note de bas de page le dit, et toute interprétation est précédée de « Lecture : ».

## Versets miroirs et parallèles (V69)

- Demande de Lamine (28 décembre 2026) : un verset qui a une symétrie ou un rappel notable dans le Coran porte le badge « Miroir · نظير » (même sourate) ou « Parallèle · موازي » (autre sourate), au même endroit et dans le même style que « Rectification · تصحيح », en orange cuivré.
- Données dans assets/paralleles.js, indexées par `sourate:verset`, choisies à la main et jamais générées automatiquement. Chaque lien est écrit une seule fois et vaut dans les deux sens ; ajouter un lien ne demande aucune autre modification.
- Le badge ouvre le tiroir commun (#sheet) : titre, explication d’une à deux lignes, puis les versets liés. L’autre verset s’ouvre avec `CarteCadre.plein` ; le retour ramène au verset de départ sans déplacer la position de lecture.
- Avec un autre repère sur le même verset, les deux badges sont empilés et la carte réserve leur hauteur (`deux-reperes`). C’est la seule exception à la règle « une seule étiquette visible ».


## Atlas — progression des thèmes (proposition V71)

- Depuis le sommaire de l’Atlas existant, un lien discret « Progression des thèmes » ouvre une vue en liste sur la même route `atlas.html?progression=1`. Le lien profond `?progression=<id de thème>` affiche un parcours. Ne pas changer le parcours Basmala, ses gestes, ses données, le tiroir Versets liés ni les clés personnelles.
- `themes/progression.json` est une couche pédagogique exploratoire séparée des échos du lecteur : chaque étape comporte une référence, une fonction (fondement, reprise, enrichissement, approfondissement, application, synthèse ou convergence) et une annotation bilingue. Les références ouvrent uniquement le lecteur existant via `lecture.consulter` au premier verset du passage. Les parcours ne prétendent pas à un ordre de révélation ni à une validation exégétique exhaustive. Les lettres isolées sont de simples correspondances textuelles, sans attribution de sens. Les regroupements des personnages respectent les limites des passages.
- Les versets carrefours sont des liens entre thèmes explicitement justifiés, distincts des associations de mots-clés ; ne pas forcer de relation ou déduire une chronologie. Précharger la couche dans le service worker. La liste est filtrable, sans progression personnelle ni gestes spécifiques. La fusion et la publication sont distinctes de la préparation d’une branche de test.


## Atlas — arbre de compréhension (I02)

- Vue spécialisée sur la route existante `atlas.html?connaissances=1`, concept profond par identifiant. Un arbre global de départ puis un concept à la fois avec branches, références et passerelles ; il s'agit d'une vue du registre pédagogique, pas d'une architecture attribuée au texte.
- Le registre `connaissances/` est séparé des données coraniques, de l'arbre Basmala historique et des parcours de progression. Pas de clé personnelle supplémentaire, ni de modification de la lecture. Les versets s'ouvrent via `lecture.consulter` et les bornes de passage restent visibles. Chaque concept est unique, plusieurs liens sont possibles. Précharger les fichiers consultables via le service worker.
- Les annotations du socle I01 restent en français lorsqu'aucune traduction arabe n'est disponible ; en mode arabe seul, signaler que l'annotation arabe est en préparation sans masquer la référence. Pour les nouveaux approfondissements, fournir les deux langues. Afficher explicitement le statut pilote ou en revue. Ne pas assimiler vérification des références et validation exégétique.
