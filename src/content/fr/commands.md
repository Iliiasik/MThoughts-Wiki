Toutes les commandes commencent par `/midnightthoughts` et demandent le niveau de permission 2. En solo, les commandes de triche doivent être activées.

```text no-copy
/midnightthoughts
├── reload [config | achievements | content | all]
├── config recreate
├── comfort [player]
└── wellrested
    ├── grant <players> <level>
    ├── clear <players>
    └── info [player]
```

Les commandes fonctionnent aussi dans la console du serveur, les blocs de commande et les fonctions de packs de données. Là, `comfort` et `wellrested info` demandent un nom de joueur.

## Recharger

| Commande                                | Ce qu'elle relit                                                                          |
|-----------------------------------------|-------------------------------------------------------------------------------------------|
| `/midnightthoughts reload config`       | [La configuration](./config.md)                                                           |
| `/midnightthoughts reload achievements` | [Les succès personnalisés](./custom-achievements.md)                                      |
| `/midnightthoughts reload content`      | [Les diapositives personnalisées](./custom-facts.md). Les fichiers manquants sont recréés |
| `/midnightthoughts reload all`          | Tout ce qui précède. `reload` sans argument fait la même chose                            |

Les nouvelles données sont envoyées aussitôt à tous les joueurs.

## Nouvelle configuration

`/midnightthoughts config recreate` écrit une nouvelle configuration avec les valeurs par défaut et l'envoie à tous les joueurs.

L'ancien fichier est renommé en `midnightthoughts.json.backup` et remplace une sauvegarde plus ancienne. S'il ne peut pas être renommé, la commande ne change rien.

## Confort

`/midnightthoughts comfort` affiche le [confort](./comfort-system.md) autour du joueur, ou autour du lit s'il est couché.

```text no-copy
[Midnight Thoughts] Comfort Report: Steve
  Scan radius: 5
  Adds comfort
    ● Lighting +1
    ● Carpets +1
    ○ Furniture -
    ● Decoration +1
    ○ Walls and roof -
  Takes comfort away
    ○ Macabre decor -
    ● Hostile blocks -1
    ○ Dark stone -
  Total comfort: +2
  Nightmares: no (triggers at ≤ -1)
  Sleep blocked: no (triggers at ≤ -2)
```

Un rond plein signifie que la catégorie a été trouvée. Les catégories sont regroupées selon le signe de leur [poids](./comfort-system.md#poids). Celles de poids 0 sont listées sous « Changes nothing ».

## Repos

| Commande                                               | Effet                                              |
|--------------------------------------------------------|----------------------------------------------------|
| `/midnightthoughts wellrested grant <players> <level>` | Donne le [Repos](./well-rested.md) de niveau 1 à 5 |
| `/midnightthoughts wellrested clear <players>`         | Retire l'effet                                     |
| `/midnightthoughts wellrested info [player]`           | Affiche le niveau, la phase et le temps restant    |

`<players>` accepte des noms et des sélecteurs comme `@a`. Si le Repos est désactivé dans la configuration, `grant` ne fait rien et le signale.

```text no-copy
[Midnight Thoughts] Well Rested: Steve
  Level: 5
  Phase: 2 / 3
  Time left: 6:41 (8020 ticks)
  Duration: 15:00 (18000 ticks)
```

Pour le MVP, le niveau affiché est `MVP`.
