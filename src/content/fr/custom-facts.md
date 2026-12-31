Les diapositives personnalisées s'ajoutent à celles d'origine sur la [surimpression de sommeil](./sleep-overlay.md). On les écrit dans l'éditeur ou directement dans les fichiers. Un serveur envoie ses diapositives à tous les joueurs.

## Éditeur

L'éditeur se trouve dans le [menu de configuration](./config.md#menu-de-configuration), sous « Éditeur » puis « Diapositives ». Chaque diapositive a un texte, un poids, une langue et une catégorie.

::shot{name="menu-slides" alt="Éditeur de diapositives dans le menu de configuration"}

La même diapositive en jeu :

::shot{name="overlay-custom-slide" alt="Une diapositive personnalisée sur la surimpression de sommeil"}

## Mélange avec les diapositives d'origine

Quand une catégorie a des diapositives personnalisées, chaque diapositive de cette catégorie est personnalisée ou d'origine à chances égales. Une catégorie qui n'en a pas utilise toujours celles d'origine.

Quand **Les diapositives perso remplacent celles d'origine** est sur OUI, une telle catégorie n'affiche que les diapositives personnalisées.

Chaque langue a ses propres diapositives. Un joueur dont la langue n'en a pas de personnalisées voit celles d'origine.

## Options

::options{section="sleepOverlay" only="userContentReplaces specialSlideChance"}

## Fichiers

Au premier lancement, le mod crée un dossier pour chacune des 13 [langues](./languages.md), avec un fichier par catégorie :

```text no-copy
config/midnightthoughts/dreams/
├── en_us/
│   ├── facts.json
│   ├── lore.json
│   ├── nightmares.json
│   ├── special.json
│   └── surreal.json
├── de_de/
└── ...
```

| Catégorie   | Fichier           | Quand elle s'affiche           |
|-------------|-------------------|--------------------------------|
| Faits       | `facts.json`      | Les nuits ordinaires           |
| Lore        | `lore.json`       | Les nuits ordinaires           |
| Surréaliste | `surreal.json`    | Les nuits ordinaires           |
| Spéciales   | `special.json`    | Les nuits ordinaires, rarement |
| Cauchemars  | `nightmares.json` | Pendant les cauchemars         |

Un fichier est une liste de diapositives :

```json
{
  "entries": [
    { "text": "The moon has never seen your ceiling." },
    { "text": "A rare slide.", "rarity": 0.2 }
  ]
}
```

| Dans l'éditeur | Dans le fichier | Valeurs                                                                                                                                                         |
|----------------|-----------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Texte          | `text`          | Jusqu'à 300 caractères. Les codes de couleur et de mise en forme sont retirés                                                                                   |
| Poids          | `rarity`        | 0.01 à 1.0. La fréquence de la diapositive par rapport aux autres de sa catégorie : `0.5` veut dire deux fois moins souvent. Sans ce champ, la valeur est `1.0` |

Les changements dans les fichiers s'appliquent avec `/midnightthoughts reload content`.

## Limites

| Limite                                                          | Ce qui se passe au-delà                                                                                                                               |
|-----------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------|
| 300 caractères par diapositive                                  | La diapositive est ignorée. Le journal indique combien l'ont été et dans quel fichier                                                                 |
| 512 Ko pour toutes les diapositives personnalisées              | Le reste n'est pas envoyé aux joueurs. Le journal indique la langue et la catégorie où la limite a été atteinte                                       |
| 1 Mo pour les diapositives, les succès et les réglages ensemble | Les éditeurs de diapositives et de succès se ferment. Les fichiers continuent de fonctionner, et les autres réglages restent modifiables dans le menu |

Un fichier au JSON cassé est ignoré et signalé dans le journal. Les autres fichiers sont chargés.
