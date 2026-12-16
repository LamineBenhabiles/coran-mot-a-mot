# Le Coran mot à mot

**Contribuer au site :** consulter la [charte de conception](CHARTE.md) et les [instructions de contribution](AGENTS.md). Elles définissent l’organisation, le style, les gestes et les vérifications à respecter.

Site pour lire le Coran verset par verset et toucher chaque mot pour voir sa traduction, sa racine et une explication simple.
Il s'installe sur l'écran d'accueil du téléphone comme une appli et marche sans internet après la première ouverture.

**Statut : privé.** Le site n'est pas encore en ligne pour tout le monde.

## Sourates disponibles

| N° | Sourate | Versets | Page |
|---|---|---|---|
| 1 | Al-Fâtiha | 7 | `sourates/001-al-fatiha.html` |
| 19 | Maryam | 98 | `sourates/019-maryam.html` |
| 50 | Qâf | 45 | `sourates/050-qaf.html` |
| 105 | Al-Fîl | 5 | `sourates/105-al-fil.html` |
| 106 | Quraych | 4 | `sourates/106-quraych.html` |
| 107 | Al-Mâʿûn | 7 | `sourates/107-al-maoun.html` |
| 108 | Al-Kawthar | 3 | `sourates/108-al-kawthar.html` |
| 109 | Al-Kâfirûn | 6 | `sourates/109-al-kafiroun.html` |
| 110 | An-Naṣr | 3 | `sourates/110-an-nasr.html` |
| 111 | Al-Masad | 5 | `sourates/111-al-masad.html` |
| 112 | Al-Ikhlâṣ | 4 | `sourates/112-al-ikhlas.html` |
| 113 | Al-Falaq | 5 | `sourates/113-al-falaq.html` |
| 114 | An-Nâs | 6 | `sourates/114-an-nas.html` |

## Organisation

```
index.html            page d'accueil, liste des sourates
sourates.js           sourates disponibles, liste des 114 sourates, division des Compagnons, numéro de version
sourates/             une page par sourate (050-qaf.html, …)
assets/fonts/         polices Amiri, Amiri Quran et Literata (copiées pour marcher hors ligne)
assets/icons/         icônes de l'appli
manifest.webmanifest  ce qui permet d'installer le site comme une appli
sw.js                 ce qui permet au site de marcher sans internet
```

## Ajouter une sourate

1. Déposer la page dans `sourates/`, nommée avec le numéro sur 3 chiffres (ex. `020-taha.html`), en reprenant l'en-tête de `050-qaf.html` (lien vers les polices, le manifeste et l'icône, et la ligne `serviceWorker` à la fin).
2. Ajouter une ligne dans `sourates.js`.
3. Changer `VERSION` en haut de `sw.js` pour que la copie hors ligne soit renouvelée (les pages en ligne sont de toute façon toujours à jour).

## Essayer sur l'ordinateur

Dans ce dossier : `python3 -m http.server 8000`, puis ouvrir http://localhost:8000

## À faire avant de rendre le site public

- [ ] Faire relire le mot à mot français et les explications (rédigés par Claude, pas par un savant).
- [x] Traduction de Hamidullah affichée sous chaque verset, avec crédit et lien vers quran.com (choix de Lamine). Ses droits n'ont pas été vérifiés auprès de l'éditeur.
- [ ] Choisir l'hébergement (par exemple GitHub Pages) et l'activer.

## Sources

Texte arabe, translittération et traduction des versets : [quran.com](https://quran.com) (API v4).
Références du projet : quran.com et coran-en-ligne.com.

## Code couleur

Les mots sont colorés selon leur catégorie. La légende s'affiche en haut de chaque sourate.

| Couleur | Catégorie | Exemples |
|---|---|---|
| Bleu | Nom d'Allah | Allah, Ar-Raḥmân, Ar-Raḥîm, Rabb, Mâlik, Ilâh, Al-Aḥad, Aṣ-Ṣamad |
| Violet | Prophète ou personne nommée | Maryam, Zacharie, Ibrâhîm, Mûsâ, Thamûd, Quraych, Abû Lahab |
| Vert | Paradis et récompense | Al-Janna, les jardins de ʿAdn, la récompense, « entrez-y en paix » |
| Orange | Enfer et châtiment | Jahannam, le feu, le châtiment, le malheur (wayl), la menace |
| Ocre | Jour dernier | le Jour du Jugement, l'Heure, la résurrection, la Trompe, le Cri |
| Souligné | Ordre d'Allah | dis, adore, prie, glorifie, patiente, demande pardon |

Ce code s'applique à toutes les sourates, y compris celles qui seront ajoutées.

Pour ajouter une catégorie : une ligne dans `assets/couleurs.css` (la couleur), une dans `assets/couleurs.js` (le nom), et marquer les mots avec `"c": "nom-de-la-categorie"` dans la page de la sourate.
