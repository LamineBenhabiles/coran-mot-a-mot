# Protocole de recherche et publication

Lire d'abord AGENTS.md et CHARTE.md à la racine du dépôt, puis objectif.md et progression.json. Charger index.json et uniquement les fichiers des concepts concernés. Ne pas relire tout le corpus dans le contexte du modèle : extraire localement les occurrences pertinentes depuis donnees/*.js (114 sourates), puis examiner chaque passage en contexte.

## Relations
- racine : question ou concept de départ ; branche : dimension à approfondir.
- miroir : contraste/comparaison éclairante ; precision : apport distinct ; charniere : lien entre concepts ; application : récit/situation illustrative ; synthese : convergence attestée.
- Les reprises sans information nouvelle peuvent être utiles au rappel, mais ne sont pas comptées comme enrichissement.

## Cycle
1. Rechercher les occurrences (lexicales et sémantiques), noter les limites et les omissions possibles.
2. Relire le passage et distinguer contenu explicite, lecture pédagogique et interprétation incertaine. Ne pas attribuer au texte une conclusion non formulée. Pour une synthèse, justifier chaque lien.
3. Référencer chaque verset (s:v, ou s:début-fin), sans répliquer la traduction ou le texte arabe. Donner un apport intelligible. Réutiliser les identifiants du registre ; ne pas dupliquer les concepts.
4. Vérifier les bornes, identifiants, fichiers, liens et cohérence du graphe ; distinguer vérification technique et validation éditoriale. Statuts : pilote, en-revue, valide. L'état pilote n'est pas une exégèse exhaustive.
5. Sauvegarder en commit atomique et mettre à jour progression.json (source, résultats, limites, tâche suivante). En cas de changement UI, suivre la charte et tester avant publication. Ne pas toucher aux données canoniques ni aux historiques.
6. Publier seulement les éléments validés pour le périmètre concerné ; documenter les contrôles et confirmer la disponibilité. L'ancien arbre Basmala et les parcours thématiques existants sont des ressources, non à remplacer.

Les références peuvent se retrouver dans plusieurs concepts ; le texte reste unique dans donnees/. Les parcours sont des sélections pédagogiques, pas une datation précise. Le champ liens identifie des concepts voisins à approfondir, pas des affirmations indépendantes. Les convergences disposent d'une justification propre.
