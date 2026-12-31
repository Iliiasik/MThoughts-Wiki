Le confort est une note donnée à l'endroit où dort le joueur. Quand il se couche, le mod analyse les blocs dans un rayon de 5 blocs autour de la tête du lit et additionne les points. Le résultat décide :

- du niveau de [Repos](./well-rested.md) au matin
- si la nuit apporte un cauchemar
- [si le joueur peut dormir là](#sommeil-interdit)

Le confort est mesuré une seule fois, au moment où le joueur se couche, et ne change plus de la nuit.

## Vérifier un lit

S'accroupir en regardant un lit ouvre l'infobulle de confort.

::comfort-tooltip{found="lighting carpet furniture structure"}

::comfort-tooltip{found="macabre"}

L'infobulle montre :

- le niveau sous forme de cinq cases
- toutes les catégories qui augmentent le confort, grisées quand elles manquent
- les catégories qui le diminuent, s'il y en a près du lit
- le résultat : sommeil paisible, cauchemars ou lit interdit

## Catégories

Les blocs sont répartis en huit catégories. Chaque catégorie trouvée près du lit ajoute son poids une seule fois, donc une pièce avec une lanterne est aussi confortable qu'une pièce avec vingt.

| Catégorie      | Blocs                                                    | Poids |
|----------------|----------------------------------------------------------|-------|
| Éclairage      | Torches, lanternes, bougies et autres sources de lumière | +1    |
| Tapis          | Tapis de toutes les couleurs, tapis de mousse            | +1    |
| Meubles        | Bibliothèques, coffres, blocs de travail, chaudrons      | +1    |
| Décoration     | Pots de fleurs, avec ou sans plante                      | +1    |
| Murs et toit   | Verre, portes, trappes                                   | +1    |
| Décor macabre  | Crânes, blocs d'os, toiles d'araignée, roses du Wither   | -1    |
| Blocs hostiles | Générateurs de monstres, sable des âmes, netherrack      | -1    |
| Pierre sombre  | Ardoise des abîmes, obsidienne, sculk                    | -1    |

Avec ces poids, le confort va de -3 à +5. Tous les blocs de chaque catégorie sont dans les [listes de blocs](#listes-de-blocs).

## Ce que change le confort

| Confort     | Nuit                                      |
|-------------|-------------------------------------------|
| 1 à 5       | Nuit ordinaire, puis Repos du même niveau |
| 0           | Nuit ordinaire sans Repos                 |
| -1          | Cauchemar                                 |
| -2 et moins | Le joueur ne peut pas dormir              |

Si les poids font monter le confort au-dessus de 5, le Repos s'arrête quand même au niveau 5.

### Sommeil interdit

Quand le sommeil est refusé, le joueur voit le message « Vous ne pouvez pas dormir dans un lieu aussi effroyable... ». L'infobulle de confort prévient à l'avance :

::comfort-tooltip{found="macabre hostile"}

L'interdiction est vérifiée avant les cauchemars, donc un endroit qui atteint les deux seuils se contente de refuser le sommeil.

## Options

Elles se trouvent dans l'onglet « Confort » du menu de configuration.

::shot{name="menu-comfort" alt="Onglet « Confort » du menu de configuration"}

- Quand **Interdire le sommeil dans les lieux horribles** est sur NON, le joueur peut dormir partout, et les pires endroits donnent un cauchemar à la place.
- Quand **Cauchemars** est sur NON, une nuit peu confortable se passe normalement, mais sans Repos.
- Quand **Évaluation du confort** est sur NON, le confort vaut toujours 0. Il n'y a ni cauchemars ni lits interdits, et seul le [MVP](./player-statistics.md#mvp) reçoit le Repos.

::options{section="comfort"}

::options{section="personal" only="showComfortTooltip"}

### Poids

Un poids peut être négatif ou positif. Une catégorie de poids 0 ne change rien.

::options{section="comfort.weights"}

## Ajouter des blocs

Chaque catégorie est un tag de blocs. Un pack de données peut donc y ajouter des blocs du jeu ou d'autres mods.

| Catégorie      | Tag                                   |
|----------------|---------------------------------------|
| Éclairage      | `midnightthoughts:comfort_lighting`   |
| Tapis          | `midnightthoughts:comfort_carpet`     |
| Meubles        | `midnightthoughts:comfort_furniture`  |
| Décoration     | `midnightthoughts:comfort_decoration` |
| Murs et toit   | `midnightthoughts:comfort_structure`  |
| Décor macabre  | `midnightthoughts:comfort_macabre`    |
| Blocs hostiles | `midnightthoughts:comfort_hostile`    |
| Pierre sombre  | `midnightthoughts:comfort_dark`       |

Le nom du dossier dépend de la version de Minecraft :

::::tabs{sync="version"}
:::tab{label="1.21.1"}
```
data/midnightthoughts/tags/block/comfort_furniture.json
```
:::

:::tab{label="1.20.1"}
```
data/midnightthoughts/tags/blocks/comfort_furniture.json
```
:::
::::

```json
{
  "replace": false,
  "values": [
    "minecraft:composter",
    { "id": "examplemod:oak_chair", "required": false }
  ]
}
```

- Avec `"replace": false`, les blocs s'ajoutent à la liste du mod. Avec `true`, ils la remplacent.
- Une entrée avec `"required": false` est ignorée si son mod n'est pas installé. Sans ce champ, le tag entier ne se charge pas.

La commande [`/midnightthoughts comfort`](./commands.md#confort) montre le résultat aux opérateurs dans le jeu.

## Listes de blocs

::::tabs
:::tab{label="Éclairage"}
::blocks{category="lighting"}
:::

:::tab{label="Tapis"}
::blocks{category="carpet"}
:::

:::tab{label="Meubles"}
::blocks{category="furniture"}
:::

:::tab{label="Décoration"}
::blocks{category="decoration"}
:::

:::tab{label="Murs et toit"}
::blocks{category="structure"}
:::

:::tab{label="Décor macabre"}
::blocks{category="macabre"}
:::

:::tab{label="Blocs hostiles"}
::blocks{category="hostile"}
:::

:::tab{label="Pierre sombre"}
::blocks{category="dark"}
:::
::::
