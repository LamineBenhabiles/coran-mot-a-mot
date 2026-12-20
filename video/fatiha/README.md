# Vidéo Remotion — Le Coran à travers Al-Fâtiha

Vidéo indépendante du site publié. Une lecture guidée en sept familles, avec texte arabe, voix off française, sous-titres synchronisés, deux échos coraniques par famille et une vue globale de la partition.

## Installation et rendu

Node.js récent et FFmpeg/FFprobe disponibles dans le PATH :

```bash
npm ci
npm run check
npm run studio
npm run render
```

Composition `FatihaPartition` : 1920 × 1080, 30 i/s, environ 2 min 28 s. Le rendu exporte d’abord les images Remotion, puis mixe les 22 extraits aux positions exactes de la timeline avec FFmpeg. Le fichier final est créé dans `out/fatiha-partition.mp4`. `npm run still` crée une affiche.

## Narration

Les 22 extraits MP3 sont générés hors ligne avec eSpeak NG (voix synthétique française, non humaine), et normalisés avec FFmpeg. Aucune musique ni récitation enregistrée n'est utilisée. Le texte est dans `src/narration.json`, les durées calculées à partir de chaque fichier audio dans `src/timeline.json`. Les sous-titres reprennent la narration et chaque séquence est construite selon ces durées mesurées.

Pour réenregistrer ou corriger la narration, modifier le texte, installer FFmpeg/FFprobe localement et exécuter `npm run narration`. Une voix humaine peut remplacer chaque extrait ; dans ce cas mesurer à nouveau ses durées et mettre à jour `src/timeline.json`.

## Contenu et prudence éditoriale

- Al-Fâtiha (1) est la clé commune. Les 113 autres sourates sont réparties une fois, dans l'ordre éditorial du site : 14, 11, 13, 18, 19, 21, 17.
- Les listes de sourates et intitulés proviennent de `fatiha.html` sur `main` consulté le 19 décembre 2026. Les exemples mentionnent des références coraniques et les angles résument des thèmes, sans constituer une nouvelle traduction.
- Famille 5 : adoration et soutien divin ; famille 6 : fondements, vie sociale et choix moraux ; famille 7 : fidélité, refus et égarement.
- Cette classification est une **proposition thématique et pédagogique**, non canonique et non exhaustive. Les rattachements et la subdivision du septième verset restent à valider sur le plan exégétique. Relire le texte arabe et les exemples avant diffusion publique.

La police Noto Naskh Arabic est fournie avec les mentions de licence dans `public/fonts`.

## Références

- [Le Coran à travers Al-Fâtiha](../../fatiha.html)
- [Charte éditoriale](../../CHARTE.md)
- [API Remotion](https://www.remotion.dev/docs/api)

Aucune modification du texte coranique, du site publié, ni de sa charte.
