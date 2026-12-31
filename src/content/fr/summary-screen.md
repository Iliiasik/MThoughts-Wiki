Au matin, chaque joueur qui a dormi toute la nuit voit le bilan : une carte pour chacun de ces joueurs, avec ce qu'il a fait depuis son dernier sommeil.

::summary-card

La carte ci-dessus fonctionne comme en jeu. Les flèches passent d'un joueur à l'autre, et la tête, l'horloge et les succès ont des infobulles.

## La carte

| Partie       | Ce qu'il montre                                                                                                     |
|--------------|---------------------------------------------------------------------------------------------------------------------|
| Titre        | À qui est la carte, et si ce joueur est devenu MVP                                                                  |
| Tête         | La tête du joueur. Son infobulle liste les récompenses de la nuit, et un joueur sans récompense n'a pas d'infobulle |
| Jour         | Le jour du monde                                                                                                    |
| Horloge      | Son infobulle montre la phase de la lune de la nuit et la saison des [mods de saisons](#intégrations)               |
| Statistiques | Les six [statistiques](./player-statistics.md). Les nombres défilent à l'ouverture de la carte                      |
| Succès       | Jusqu'à trois succès de la nuit. L'infobulle donne le nom et la description                                         |

Le MVP vient en premier, puis la carte du joueur, puis toutes les autres.

L'aspect de la carte dépend du [thème](./themes.md).

## Commandes

| Action           | Souris               | Clavier                              |
|------------------|----------------------|--------------------------------------|
| Carte précédente | Bouton flèche gauche | Aller à gauche, `A` par défaut       |
| Carte suivante   | Bouton flèche droite | Aller à droite, `D` par défaut       |
| Fermer           |                      | Inventaire, `E` par défaut, ou `Esc` |

Le bilan ne met pas le jeu en pause. Si le chat ou un autre écran est ouvert au matin, le bilan attend sa fermeture.

## Quand arrive le bilan

Le bilan est donné aux joueurs qui ont dormi jusqu'à la fin de leur nuit. Le Repos, l'expérience et le MVP arrivent au même moment.

### Surface

Le bilan arrive quand les deux conditions sont réunies :

- c'est le matin à la Surface
- tous ceux qui ont dormi ont quitté leur lit

Avec le sommeil vanilla, cela se produit quand tout le monde se réveille. Better Days, Seamless Sleep et les mods semblables laissent passer la nuit pendant que les joueurs sont au lit, donc le bilan attend qu'ils se lèvent.

Le matin est le moment où le jeu réveille lui-même les joueurs. Deux cas le décalent :

- Un orage compte comme la nuit. Après un réveil sous l'orage, le bilan arrive quand il se termine.
- Si le cycle jour-nuit est désactivé, le matin arrive quand l'heure est réglée sur le jour.

### Dormir pendant un orage

Pendant un orage, le joueur peut aussi dormir en plein jour.

| Ce qui se passe                                  | Bilan                             |
|--------------------------------------------------|-----------------------------------|
| L'orage est passé en dormant                     | Oui, quand tout le monde est levé |
| Le joueur reste au lit jusqu'à la fin de l'orage | Oui, quand l'orage se termine     |
| Le joueur se lève pendant l'orage                | Non                               |

### Quitter le lit trop tôt

Un joueur qui quitte le lit avant le matin n'a ni bilan ni récompenses. La raison ne compte pas : se lever, un lit cassé, des dégâts, la mort ou une téléportation donnent le même résultat.

S'il se recouche et dort jusqu'au matin, tout est donné comme d'habitude.

### Autres dimensions

| Dimension                                    | Quand arrive le bilan                                                                                                   |
|----------------------------------------------|-------------------------------------------------------------------------------------------------------------------------|
| À temps figé, par exemple la Twilight Forest | Dès que la dimension réveille le joueur, sans attendre le matin de la Surface                                           |
| À la même heure que la Surface               | Avec le matin de la Surface. Si la dimension réveille les joueurs plus tôt, ils reçoivent leur propre bilan à ce moment |

Les joueurs d'une dimension à temps figé ne retardent jamais le bilan de la Surface. Ceux qui se réveillent ensemble partagent un bilan et un MVP.

## Intégrations

Tous ces mods sont facultatifs.

| Mod                                                                 | Ce qu'il ajoute                                                                                           |
|---------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------|
| [MCA Reborn](https://modrinth.com/mod/minecraft-comes-alive-reborn) | Les joueurs qui utilisent leur apparence MCA ont leur tête MCA sur la carte                               |
| [Serene Seasons](https://modrinth.com/mod/serene-seasons)           | La saison et son jour dans l'infobulle de l'horloge. Dans les biomes tropicaux, c'est la saison tropicale |
| [Ecliptic Seasons](https://modrinth.com/mod/ecliptic-seasons)       | La période solaire et son jour dans l'infobulle de l'horloge                                              |

Si les deux mods de saisons sont installés, Serene Seasons passe en premier. La saison vient du mod lui-même, donc juste après le réveil elle peut encore indiquer le jour précédent un court instant.

::shot{name="menu-integrations" alt="Onglet « Intégrations » du menu de configuration"}

## Options

::options{section="ui" only="showSummary"}

::options{section="personal" only="summaryScale"}

::options{section="integrations"}

### Taille du bilan

**Taille du bilan** est un réglage personnel. Chaque joueur choisit la sienne, sur les serveurs aussi.

| Dans le menu | Dans le fichier | Taille                                                         |
|--------------|-----------------|----------------------------------------------------------------|
| Auto         | `0`             | La plus grande taille qui tient à l'écran                      |
| 1x           | `1`             | Suit l'échelle de l'interface du jeu, comme les écrans vanilla |
| 2x à 4x      | `2` à `4`       | Deux, trois et quatre fois plus grand que 1x                   |

Si la taille choisie ne tient pas à l'écran, la plus grande qui tient est utilisée.
