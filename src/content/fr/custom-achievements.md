Un succès personnalisé est donné au matin quand les [statistiques](./player-statistics.md) depuis le dernier sommeil remplissent ses conditions. Il apparaît sur la [carte du bilan](./summary-screen.md#la-carte). Chaque joueur le reçoit une fois par monde.

## Éditeur

L'éditeur se trouve dans le [menu de configuration](./config.md#menu-de-configuration), sous « Éditeur » puis « Succès ». Le nom et la description peuvent être écrits séparément pour chaque langue.

::shot{name="menu-achievements" alt="Éditeur de succès dans le menu de configuration"}

## Fichier

Les succès sont enregistrés dans `config/midnightthoughts/achievements.json`. Les changements du fichier s'appliquent avec `/midnightthoughts reload achievements`, qui indique aussi combien ont été chargés.

```json
{
  "achievements": [
    {
      "id": "quiet_day",
      "name": {
        "en_us": "Quiet day",
        "de_de": "Ruhiger Tag"
      },
      "tooltip": "No deaths and no more than 10 mobs killed",
      "conditions": {
        "deathsEq": 0,
        "mobsKilledMax": 10
      }
    }
  ]
}
```

| Champ        | Valeurs                                    | Signification                            |
|--------------|--------------------------------------------|------------------------------------------|
| `id`         | `a-z`, `0-9` et `_`, jusqu'à 64 caractères | Nom interne. Il doit être unique         |
| `name`       | jusqu'à 48 caractères                      | Nom sur la carte du bilan                |
| `tooltip`    | jusqu'à 160 caractères                     | Description sous le nom. Peut être omise |
| `conditions` | voir ci-dessous                            | Ce que le joueur doit faire              |

`name` et `tooltip` contiennent un texte pour toutes les langues ou une liste de textes par code de langue. Une langue absente de la liste utilise `en_us`.

## Conditions

Toutes les conditions d'un succès doivent être remplies le même jour. Un succès sans condition est donné dès la première nuit.

Chaque statistique a trois conditions, et la fin du nom fixe la comparaison :

- `Eq` veut dire exactement
- `Min` veut dire au moins
- `Max` veut dire au plus

| Statistique     | Conditions                                                      |
|-----------------|-----------------------------------------------------------------|
| Morts           | `deathsEq`, `deathsMin`, `deathsMax`                            |
| Créatures tuées | `mobsKilledEq`, `mobsKilledMin`, `mobsKilledMax`                |
| Blocs minés     | `blocksDestroyedEq`, `blocksDestroyedMin`, `blocksDestroyedMax` |
| Distance        | `distanceWalkedEq`, `distanceWalkedMin`, `distanceWalkedMax`    |
| Sauts           | `jumpsEq`, `jumpsMin`, `jumpsMax`                               |
| Dégâts infligés | `damageDealtEq`, `damageDealtMin`, `damageDealtMax`             |

Les valeurs vont de 0 à 1000000000.

:::note{type="warning" title="Unités de distance et de dégâts"}
La distance et les dégâts utilisent les unités des statistiques vanilla. La distance est en centimètres, donc 1000 blocs font `100000`. Les dégâts sont en dixièmes de point de vie, donc 50 points de dégâts font `500`.
:::

## Succès invalides

Un succès est ignoré, et le journal en donne la raison, s'il a :

- un identifiant incorrect
- un nom vide
- un texte trop long
- un minimum supérieur au maximum

Quand deux succès ont le même identifiant, le premier est gardé.
