Tous les réglages sont dans un seul fichier, `config/midnightthoughts/midnightthoughts.json`, créé au premier lancement. Le menu de configuration modifie ce même fichier depuis le jeu.

Chaque option de ce wiki est affichée avec sa valeur par défaut. Les nombres sous la valeur sont ses limites.

## Menu de configuration

| Chargeur        | Où il s'ouvre                                                                               |
|-----------------|---------------------------------------------------------------------------------------------|
| Forge, NeoForge | Mods, Midnight Thoughts, Configuration                                                      |
| Fabric          | [Mod Menu](https://modrinth.com/mod/modmenu), Midnight Thoughts, le bouton de configuration |

::shot{name="menu-main" alt="Page principale du menu de configuration"}

| Onglet                  | Dans le fichier | Ce qu'il contient                                                                                                                                                                |
|-------------------------|-----------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Surimpression           | `sleepOverlay`  | Image, arrière-plan, diapositives et texte de la [surimpression de sommeil](./sleep-overlay.md), masquage du chat et des messages                                                |
| Interface               | `ui`            | [Thème](./themes.md), [écran de bilan](./summary-screen.md), [indicateur de repos](./well-rested.md#indicateur) et [compteur de dormeurs](./for-servers.md#compteur-de-dormeurs) |
| Score                   | `scoring`       | [Points, MVP et expérience](./player-statistics.md#points)                                                                                                                       |
| Confort                 | `comfort`       | [Confort](./comfort-system.md), cauchemars, sommeil interdit et poids                                                                                                            |
| Comportement du serveur | `server`        | [Phantoms et messages vanilla](./for-servers.md#options-du-serveur)                                                                                                              |
| Intégrations            | `integrations`  | [Mods de saisons](./summary-screen.md#intégrations)                                                                                                                              |
| Éditeur                 |                 | [Diapositives](./custom-facts.md), [succès](./custom-achievements.md) et [niveaux de Repos](./well-rested.md#niveaux-dans-la-configuration)                                      |
| Personnel               | `personal`      | Taille du bilan et infobulle de confort                                                                                                                                          |

Les changements sont écrits avec « Enregistrer ». Si le joueur quitte le menu sans enregistrer, une question s'affiche. « Réinitialiser » remet un onglet à ses valeurs par défaut. « Tout réinitialiser » remet tous les réglages, et l'ancien fichier est gardé sous `midnightthoughts.json.backup` lors de l'enregistrement.

### Dans le menu principal et dans un monde

| Où le menu est ouvert                                 | Ce qui peut être modifié                                                                                                                       |
|-------------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------|
| Menu principal                                        | Le fichier du joueur                                                                                                                           |
| Solo, ou monde que ce joueur a ouvert au réseau local | Tout. Les changements s'appliquent aussitôt au monde en cours                                                                                  |
| Serveur, opérateur de niveau de permission 2          | Tout. Les réglages du serveur sont enregistrés sur le serveur et envoyés à tous les joueurs, les réglages personnels dans le fichier du joueur |
| Serveur, autres joueurs                               | Les réglages personnels. Ceux du serveur sont en lecture seule                                                                                 |
| Serveur sans le mod                                   | Les réglages personnels                                                                                                                        |

Si quelqu'un d'autre modifie les réglages du serveur pendant que le menu est ouvert, le menu propose de charger les nouvelles valeurs ou de continuer.

## Réglages du serveur et réglages personnels

Sur un serveur, la surimpression, le thème, les indicateurs, le confort et tout le reste suivent les réglages du serveur. L'onglet « Personnel » fait exception : ses réglages viennent toujours du fichier du joueur.

::options{section="personal"}

## Options de l'interface

::shot{name="menu-interface" alt="Onglet « Interface » du menu de configuration"}

::options{section="ui"}

Les autres options sont sur les pages de leurs fonctions : [surimpression de sommeil](./sleep-overlay.md#options), [Repos](./well-rested.md#options), [score](./player-statistics.md#options), [confort](./comfort-system.md#options), [serveur](./for-servers.md#options-du-serveur) et [intégrations](./summary-screen.md#options).

## Fichier

::::tabs{sync="version"}
:::tab{label="1.21.1"}
```json file=src/data/config-1.21.1.json
```
:::

:::tab{label="1.20.1"}
```json file=src/data/config-1.20.1.json
```
:::
::::

Certaines valeurs ne sont pas écrites de la même façon dans le fichier et dans le menu :

| Valeur                  | Dans le menu | Dans le fichier |
|-------------------------|--------------|-----------------|
| Interrupteur            | OUI, NON     | `true`, `false` |
| Pourcentage             | 40%          | `0.4`           |
| Durée d'une diapositive | 6 s          | `6000`          |

- `/midnightthoughts reload config` applique un fichier modifié à la main, sans redémarrage.
- `/midnightthoughts config recreate` écrit un nouveau fichier avec les valeurs par défaut et garde l'ancien sous `midnightthoughts.json.backup`.

Le menu réécrit tout le fichier. Un changement fait à la main et non rechargé est perdu au prochain enregistrement depuis le menu.

## Vérifications

Le fichier est vérifié à chaque lecture, et chaque correction est notée dans le journal.

| Problème                                           | Résultat                                                                             |
|----------------------------------------------------|--------------------------------------------------------------------------------------|
| Nombre hors limites                                | Ramené à la valeur autorisée la plus proche                                          |
| **Durée maximale** inférieure à **Durée minimale** | Relevée à la même valeur                                                             |
| Nom inconnu, par exemple un thème qui n'existe pas | Remis à la valeur par défaut                                                         |
| Opération d'attribut inconnue                      | Remplacée par un bonus fixe, `add_value`                                             |
| Option ou section manquante                        | Ajoutée avec la valeur par défaut                                                    |
| Niveau de Repos manquant                           | Ajouté avec les valeurs par défaut                                                   |
| Attribut ou effet sans `id`                        | Supprimé                                                                             |
| Fichier dont le JSON est invalide                  | Renommé en `midnightthoughts.json.broken`, et un nouveau fichier par défaut est créé |

La configuration et les statistiques sont d'abord écrites dans un fichier temporaire, puis mises en place. Un plantage pendant l'enregistrement ne les abîme donc pas.
