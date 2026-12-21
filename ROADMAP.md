# Feuille de route — Coran mot à mot

Dernière mise à jour : 21 décembre 2026.

## Consolidation

| Chantier | État | Référence |
|---|---|---|
| Accessibilité et lisibilité | Plancher 13 px / 44 px / focus clavier vérifié sur 25 pages (v17) ; outils de la carte de verset à 42 px | PR 116–119, v17 |
| Cache hors ligne | Optimisé, gains non mesurés | PR 120–121 |
| Harmonisation des interfaces | Partielle | PR 122–123 |
| Styles communs | 114/114 | PR 124–126 |
| Inscription du service worker commune | 114/114 | PR 127–128 |
| Données externalisées | 114/114 | PR 129–131 |
| Lecture hors ligne Chromium | 114/114 validées | PR 132 |
| Charte 4.0 | Intégrée | PR 133 |
| Utilitaires JavaScript communs | 114/114 | PR 134 |
| Navigation commune | 114/114 validés et fusionnés | [PR 135](https://github.com/LamineBenhabiles/coran-mot-a-mot/pull/135), [PR 136](https://github.com/LamineBenhabiles/coran-mot-a-mot/pull/136) |
| Moteur de lecture unique | 114/114 validés et fusionnés | [PR 137](https://github.com/LamineBenhabiles/coran-mot-a-mot/pull/137), [PR 138](https://github.com/LamineBenhabiles/coran-mot-a-mot/pull/138) |
| Simplification ergonomique | En-têtes, langue, gestes, retours, protection du suivi et tiroirs contextuels, liens directs validés | [PR 139](https://github.com/LamineBenhabiles/coran-mot-a-mot/pull/139), [PR 140](https://github.com/LamineBenhabiles/coran-mot-a-mot/pull/140), [PR 141](https://github.com/LamineBenhabiles/coran-mot-a-mot/pull/141), [PR 142](https://github.com/LamineBenhabiles/coran-mot-a-mot/pull/142), [PR 143](https://github.com/LamineBenhabiles/coran-mot-a-mot/pull/143) |
| Sources et licences | À vérifier | — |
| Essais sur appareils réels | 3 pilotes confirmés par le propriétaire ; autres à vérifier | — |
| Déploiement public | v16 publiée (liens directs, retours) ; vérifiée à l’octet | [PR 143](https://github.com/LamineBenhabiles/coran-mot-a-mot/pull/143) |

## Réorganisation du site — clair et facile (validée par Lamine le 21 décembre 2026)

Objectif : qu’une personne qui découvre le site sache tout de suite où lire, où chercher et où retrouver sa progression. Rien ne touche le texte du Coran, les traductions ni les cartes de verset. Chaque étape est publiée seule, testée (Chromium, WebKit) et consignée ici.

| Étape | Contenu | État |
|---|---|---|
| 0. Accueil en deux écrans | « Le Coran / القرآن الكريم » (114 sourates) en tête du groupe parcours, liste sur son propre écran | Fait, v18 (PR 148) |
| 1. Barre du bas à 4 onglets | Lire · Découvrir · Pratiquer · Moi (اقرأ · اكتشف · طبّق · أنا) ; « Apprendre les mots » rejoint Pratiquer (v19-1 : Découvrir = je cherche ou je comprends, Pratiquer = je m’entraîne) ; même sens en français et en arabe | Fait, v19 |
| 2. Découvrir en groupes | Chercher (Recherche, Atlas) · Comprendre les passages (Thèmes, Questions, Paraboles, Annonces) · Récits et personnages (Personnages, Sîra) ; retours « ‹ Découvrir » | Fait, v19 |
| 3. Un seul modèle de page | Retour en pastille en haut, réglages à droite, titre FR/AR identique sur 26 pages ; écrans « Le Coran » et « Comprendre les sourates » avec les mêmes cellules ; Fil d’or, Dans ma vie, Paraboles alignés | Fait, v20 |
| 4. Réglages en deux niveaux | Essentiel visible (thème, taille, couleurs, ordre arabe/français) ; le reste sous « Avancé » | À faire |
| 5. Première visite guidée | 3 écrans, une seule fois : toucher un mot, toucher la carte pour le français, balayer pour changer de verset | À faire |
| 6. Barre d’outils du lecteur | Nom sous chaque icône, outils rares dans « Plus » ; touche la carte : accord de Lamine requis avant | À proposer |

## Prochaine intervention

L’audit des 114 lecteurs confirme les fonctions de navigation similaires, avec deux préfixes de stockage historiques (Maryam et Qâf) et un traitement de fin particulier pour An-Nâs. Les trois pilotes disposent d’un composant de navigation commun et d’un script inverse. Tests unitaires Node, 7 tests statiques Python et reconstruction exacte des trois pages d’origine réussis localement. Chromium local indisponible, mais les trois workflows GitHub Actions ont réussi sur 76ae876 : intégrité exacte, consolidation, navigation des trois pilotes en ligne et hors ligne et chargement hors ligne des 114 sourates. Fusion confirmée le 20 décembre (7d59e65). Déploiement 895 réussi sur 72f0d60 ; les trois pages publiques chargent le composant et son SHA-256 correspond exactement au fichier validé. Les trois pilotes ont été testés sur iPhone par Lamine, qui confirme que tout fonctionne. Les 111 autres lecteurs ont été migrés, avec conservation des exceptions et vérification inverse exacte. Les trois workflows GitHub Actions de PR 136 sont réussis (1b67eab). Les journaux confirment 114/114 navigation, sauvegarde, retournement, grille et bornes en ligne et hors ligne. Fusion 09d5dc5 confirmée. Déploiement 898 réussi sur 18d740f ; vérification à l’octet du service worker v9 et des pages 003, 019, 050, 114 sur le site public. Audit du moteur : 108 lecteurs partagent une logique normalisée identique, cinq autres utilisent des liens de traduction propres au verset et Saba possède un module explicatif spécifique. Les trois pilotes extraits dans lecteur-moteur.js sont réversibles à l’octet. Les trois workflows CI ont réussi sur f8683d2 : 114/114 navigation en ligne et hors ligne, 779 comparaisons DOM identiques des cartes/fragments et fiches (349 versets). Fusion confirmée cdbba81. Déploiement 901 réussi sur b9c8c3b ; les trois pages pilotes, le moteur commun et le service worker v10 publics correspondent à l’octet aux fichiers validés. Lamine a confirmé les trois pilotes sur iPhone. Les 111 autres moteurs ont été migrés ; chaque page est reconstructible à l’octet. Les quatre workflows de PR 138 ont réussi sur fffdc21 : 114/114 navigation, sauvegarde, retournement, grille et bornes en ligne et hors ligne dans Chromium ; comparaison exhaustive des 6 236 versets, cartes/fragments et fiches, avec 12 968 comparaisons DOM identiques, et vérification des particularités de traduction et de Saba. Fusion ed48671 confirmée. Déploiement 904 réussi sur de5c2a8 ; les pages 003, 019, 034, 050, 114, le moteur commun et le service worker v11 publics correspondent exactement aux fichiers validés. Les nouveaux lecteurs restent à essayer sur iPhone. Aucun changement des données, transitions ou styles.

## Harmonisation ergonomique — premier lot

Correction de la réserve logique des titres (RTL / LTR), suppression d’une ancienne règle CSS concurrente et activation de la préférence linguistique commune pour Activité, Personnages et Noms d’Allah. Aucun changement des données, textes, traductions ni clés personnelles. PR 139 : cinq workflows réussis sur 0cdeba7, dont 300 contrôles géométriques d’en-têtes sur dix destinations, six thèmes, trois langues et cinq fenêtres, comparaison des 6 236 versets et navigation hors ligne. Fusion 3e06036 ; déploiement [907](https://github.com/LamineBenhabiles/coran-mot-a-mot/actions/runs/50684792215) réussi. Vérification HTTPS à l’octet du design system, de lecture.js, du service worker v12, des trois pages et de la charte. Contrôle réel Safari iOS encore requis. Prochaine étape : audit des composants de cartes, gestes et retours spécialisés.

## Harmonisation ergonomique — deuxième lot

Boutons Précédent/Suivant pour les cartes de niveau Mots, distincts de l’évaluation ; aucune animation aux bornes dans les révisions, familles de sens et parcours. Le contenu, les routes et les clés personnelles sont conservés. PR 140 : les six workflows ont réussi sur 1b3432d, dont les 300 contrôles d’en-têtes, la parité des 6 236 versets, la navigation hors ligne des 114 lecteurs, et huit scénarios Chromium (TouchEvent synthétiques) : Mots, Familles, Parcours dans les deux sens ; Tesbih vertical à une formule et horizontal à deux formules, comptes exacts et fin explicite. Fusion 9184f54 ; déploiement [910](https://github.com/LamineBenhabiles/coran-mot-a-mot/actions/runs/50685901410) réussi. Vérification HTTPS à l’octet de parcours.js, familles-sens.js, vocabulaire.html, sw.js v13 et CHARTE.md. Les gestes réels sur iPhone restent à confirmer, notamment avec une formule longue. Prochaine étape : audit des retours contextuels et des panneaux.

## Harmonisation ergonomique — troisième lot

PR 141 : fermeture et nettoyage uniques du lecteur plein écran, dégel, position de défilement et focus initial restaurés ; callbacks préservés. Le premier test navigateur de Questions a révélé une dépendance manquante (juz.js), susceptible d’écraser le suivi lus ; correction sur Questions et Vie, contrôle du chargement des 24 pages racines. Les sept workflows ont réussi sur 0ce1c746 : six scénarios de fermeture, deux ouvertures avec progression préexistante, gestes, 300 contrôles d’en-têtes, 6 236 versets comparés et navigation hors ligne des 114 lecteurs. Fusion b19604e confirmée. Service worker v14 servi publiquement ; vérification HTTPS à l’octet de carte-cadre.js, questions.html, vie.html, sw.js et CHARTE.md réussie. Aucun run Pages n’était retourné par le connecteur pour le commit de fusion au moment de la vérification. Aucun changement des textes, données des sourates, transitions ni clés historiques. Tests Safari iOS encore requis. Prochaine étape : audit des fiches de mots, repères et réglages, et retours contextuels entre pages.

## Harmonisation ergonomique — quatrième lot

PR 142 : tiroir natif inerte lorsqu’il est fermé, contenu consultable sans fermeture accidentelle, flèches réservées à la navigation des mots, tabulation et retour au mot ou au déclencheur. Le premier test de Saba a révélé un chevauchement du bouton d’explication et de lecture automatique ; disposition dédiée corrigée sans modifier les trois explications. Les sept workflows ont réussi sur efbe7f0 : huit scénarios interactifs (mots, grille, repère, perspective, Atlas, Saba, carte intégrée, réglages) et 12 contrôles géométriques sur quatre largeurs ; 114 lecteurs et 6 236 versets comparés, fonctionnement hors ligne et gestes préservés. L’inversion exacte du delta d’extras.js est vérifiée. Fusion 4f0c348 confirmée ; service worker v15 publiquement servi ; vérification HTTPS à l’octet de extras.js, sw.js et CHARTE.md réussie. Le connecteur ne retournait pas de run Pages au moment de la vérification. Safari iOS réel à vérifier. Prochain lot proposé : audit des retours entre pages et reprise de lecture depuis les liens profonds.

## Suivi

- [Pull requests](https://github.com/LamineBenhabiles/coran-mot-a-mot/pulls)
- [Tests GitHub Actions](https://github.com/LamineBenhabiles/coran-mot-a-mot/actions)

Mettre à jour ce fichier à chaque étape validée. Distinguer les changements préparés, les tests réussis, les fusions et les déploiements effectivement vérifiés. Aucun test Chromium ne remplace une validation sur appareil réel.

## Version 16 — liens directs, retours et hors ligne

Audit Chromium (iPhone 390 px) : 56 allers-retours par lien entre 22 pages, tous revenus à l’origine annoncée. Deux défauts trouvés et corrigés. 1) Ouvrir un verset depuis une autre page (Racines, Thèmes, Prophètes, Sîra, Favoris, Annonces, Apprendre, cartes intégrées) déplaçait la position de lecture de la sourate et « Reprendre » : ces consultations passent par `lecture.consulter` et le lien direct `?v=N`, qui n’écrit plus la position tant que le lecteur ne change pas de verset (le verset reste compté comme lu). 2) Une ouverture déclenchée par un bouton (et non un lien) ne mémorisait pas son point de départ : le retour rechargeait la page d’origine en haut, sections refermées, et allongeait l’historique ; `lecture.ouvrir` et `lecture.consulter` mémorisent désormais l’origine, le retour retrouve défilement et sections. Hors ligne : lecteurs, liens directs et retours fonctionnent ; une racine jamais ouverte avec internet affiche maintenant un message clair au lieu de « Racine introuvable » (les 1 659 racines ne sont pas préchargées, 7,7 Mo). Nouveau test `tests/liens-directs-browser.py` (38 contrôles, en ligne et hors ligne) ; non-régression locale des retours des cartes, panneaux, gestes, consolidation, navigation des 114 lecteurs et moteur. Service worker v16. PR 143 : les 17 vérifications GitHub ont réussi sur 30fbbd3 (dont la parité des 6 236 versets en quatre lots, l’intégrité à l’octet et le nouveau test des liens directs) ; la première version, qui modifiait le moteur, avait été refusée par les tests d’intégrité, d’où le bloc délimité `LIENS DIRECTS V16` en fin de lecture.js. Fusion 3cf9c38 ; service worker v16 servi publiquement ; vérification HTTPS à l’octet de sw.js, lecture.js, racine.html, themes.html, carte-cadre.js et CHARTE.md ; scénario en ligne du test rejoué avec succès sur le site public. Safari iOS réel à vérifier. Prochaine étape proposée : feuille de route de modernisation (accessibilité, simplification).

Correctif v16-1 (demande de Lamine, 20 décembre, iPhone) : toucher le contenu d’une fiche (mot, repère, perspective…) la referme de nouveau, comme avant la v15 ; liens, boutons, champs, échos, contrastes et Atlas restent utilisables sans fermer. Retour du focus au mot ou au déclencheur conservé. Test panneaux adapté.

## Version 17 — lisibilité et cibles tactiles

Mesure à 390 px sur 25 pages (Chromium) avant correction : 2 177 textes sous 13 px (pastilles de Thèmes 12,5 px, numéros et « آية » des tuiles de sourate 11–12 px, libellé « Lire » du lecteur 10 px, Noms d’Allah, Sîra, Dans ma vie, Paraboles, Personnages, Tesbih, Atlas, Al-Fâtiha, Fil d’or, Khatm) et 1 700 commandes sous 44 px ; focus clavier déjà visible partout. Après correction : 0 texte sous 13 px et 0 commande sous 44 px hors exceptions documentées dans la charte (outils de la carte de verset à 42 px, jours du calendrier d’Activité, liens dans le texte, mots du verset). Toutes les corrections tiennent dans une section de `assets/design-system.css` ; aucun texte, traduction, donnée ni dimension de carte de verset modifié. Nouveau test `tests/accessibilite-browser.py`. Non-régression locale : en-têtes (thème clair), panneaux, retours, gestes, liens directs. Service worker v17. Reste à décider avec Lamine : noms visibles sous les icônes de la carte de verset et cibles de 44 px pour ses outils (touche la carte).

Correctif v17-1 (retours de Lamine sur iPhone, 20 décembre) : retour de la carte de verset réduit à la flèche (le texte « …rs Al-Fâtiha » débordait) ; hauteur de la carte recalée sur la place réelle jusqu’à Précédent / Suivant après chaque mesure (écart observé sur iPhone, non reproductible en émulation) ; retour exact à la page de départ : mémoire de secours en session (WebKit perdait l’état d’historique, l’aperçu ouvert de l’accueil se refermait) et, dans Al-Fâtiha, aperçu rouvert et défilement retrouvé après le saut vers l’ancre. Vérifié dans Chromium et WebKit. Code dans le bloc délimité de lecture.js (fatiha.html reste figé).

## Version 18 — accueil plus clair

Demande de Lamine (21 décembre) : les 114 sourates passent derrière une ligne « Le Coran / القرآن الكريم », première entrée du groupe parcours, juste au-dessus de « Le Coran à travers Al-Fâtiha ». L’accueil ne montre plus que Reprendre ma lecture et ce groupe ; la liste (recherche, vues, catégories) a son propre écran `index.html#sourates` avec un retour « ‹ Lire ». Retour depuis une sourate : même écran, même position, aperçu rouvert (Chromium et WebKit). Étape suivante : plan de réorganisation de tout le site, à valider avec Lamine.
