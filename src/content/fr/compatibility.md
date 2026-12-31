## Chargeurs

| Minecraft | Chargeurs        | Prise en charge de KubeJS |
|-----------|------------------|---------------------------|
| 1.20.1    | Forge, Fabric    | Forge, Fabric             |
| 1.21.1    | NeoForge, Fabric | NeoForge                  |
| 26.1.2    | NeoForge, Fabric | NeoForge                  |

Le mod est nécessaire sur le client et sur le serveur, dans la même version.

## Intégrations

| Mod                                                                 | Ce qu'il ajoute                                                       |
|---------------------------------------------------------------------|-----------------------------------------------------------------------|
| [MCA Reborn](https://modrinth.com/mod/minecraft-comes-alive-reborn) | La tête MCA sur la [carte du bilan](./summary-screen.md#intégrations) |
| [Serene Seasons](https://modrinth.com/mod/serene-seasons)           | La saison dans l'infobulle de l'horloge                               |
| [Ecliptic Seasons](https://modrinth.com/mod/ecliptic-seasons)       | La période solaire dans l'infobulle de l'horloge                      |
| [KubeJS](./kubejs.md)                                               | Des fonctions et des événements pour les scripts                      |
| [Mod Menu](https://modrinth.com/mod/modmenu)                        | Ouvre le menu de configuration sur Fabric                             |

Tous ces mods sont facultatifs.

## Mods de sommeil

Un mod de sommeil fonctionne avec Midnight Thoughts s'il réveille les joueurs au matin vanilla ou plus tard. S'il les réveille plus tôt, le bilan et les récompenses arrivent quand même au matin vanilla.

| Mod                         | Comment ils fonctionnent ensemble                                                         |
|-----------------------------|-------------------------------------------------------------------------------------------|
| Better Days, Seamless Sleep | La nuit passe pendant que les joueurs restent au lit. Le bilan arrive quand ils se lèvent |
| Sleep Tight                 | Compatible                                                                                |

La surimpression, le bilan et le Repos ont besoin que les joueurs soient couchés dans un lit. Une nuit passée par un vote ou une commande ne les déclenche pas.

## Dimensions

Dormir dans les dimensions d'autres mods est pris en charge partout où la dimension le permet. Le bilan peut y arriver à un autre moment, voir [les autres dimensions](./summary-screen.md#autres-dimensions).

## Contenu d'autres mods

- Les blocs s'ajoutent au [confort](./comfort-system.md#ajouter-des-blocs) avec un pack de données.
- Les attributs et les effets de potion s'ajoutent aux [niveaux de Repos](./well-rested.md#niveaux-dans-la-configuration) dans la configuration.
