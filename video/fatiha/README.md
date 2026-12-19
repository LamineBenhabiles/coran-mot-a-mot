# Vidéo Remotion — Le Coran à travers Al-Fâtiha

Projet vidéo indépendant du site GitHub Pages : il ne change aucun fichier du site publié.

## Installation et aperçu

Depuis `video/fatiha` (Node.js récent requis) :

```bash
npm install
npm run studio
```

## Export MP4 (1920×1080, 30 fps, 70 secondes)

```bash
npm run render
```

Le fichier se crée dans `out/fatiha-partition.mp4`. Lancer `npm run still` pour générer une affiche PNG. Les fichiers exportés ne sont pas versionnés. La vidéo est **muette** avec cartouches servant de narration visuelle; une voix off pourra être ajoutée après validation du texte.

## Contenu

- Al-Fâtiha : clé de lecture des 114 sourates.
- 7 versets comme 7 portes d'entrée thématiques.
- 113 autres sourates réparties sans doublon dans les 7 familles : 14, 11, 13, 18, 19, 21, 17.
- Sous-groupes présents sur le site : adoration / soutien (famille 5), fondements / conduite (famille 6), voie droite / refus et égarement (famille 7).
- Cette partition est **un parcours pédagogique et éditorial**, et non un ordre canonique du Coran ni une correspondance exclusive des thèmes.

Les intitulés et les listes proviennent de `fatiha.html` sur `main`, consulté le 19 décembre 2026. Avant diffusion, comparer les familles avec la version publiée si le classement a été révisé.

## Références

- [Classification Al-Fâtiha du site](../../fatiha.html)
- [Charte du projet](../../CHARTE.md)
- [API Remotion](https://www.remotion.dev/docs/api)

## Direction artistique

Fond crème, typographie serif, doré discret, arabe à droite, blanc respirant et transitions douces, conformément à la charte. Aucun texte coranique n'est modifié dans le site. Les versets affichés ici sont saisis pour la présentation et doivent être relus avant diffusion publique.
