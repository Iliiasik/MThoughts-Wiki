## Installation

Le mod s'installe sur le serveur et sur chaque client, dans la même version. Un client sans le mod ou avec une autre version est refusé à la connexion, et le message indique la version du serveur.

## Qui reçoit les récompenses du matin

Le mod suit la règle de jeu vanilla `playersSleepingPercentage`. En dessous de 100, une partie des joueurs peut passer la nuit pour tout le monde.

Seuls les joueurs qui ont dormi reçoivent le [bilan](./summary-screen.md), le [Repos](./well-rested.md) et l'[expérience](./player-statistics.md#expérience-pour-la-journée). Les orages, les autres dimensions et les mods de sommeil peuvent décaler ce moment, voir [quand arrive le bilan](./summary-screen.md#quand-arrive-le-bilan).

## Compteur de dormeurs

Tant qu'au moins un joueur dort à la Surface, une petite plaque indique combien sont au lit. Les spectateurs ne comptent pas. Son aspect suit le [thème](./themes.md) :

::sleeping-players-hud

La plaque se place dans le coin supérieur gauche ou dans le coin supérieur droit, sous les icônes d'effets. Elle est masquée sur l'écran `F3`, et avec `F1` comme le reste de l'interface.

## Phantoms

En vanilla, passer la nuit ne remet le compteur de Phantoms à zéro que pour ceux qui ont dormi. Ceux qui sont restés éveillés peuvent donc croiser des Phantoms la nuit suivante.

**Réinitialiser le compteur de fantômes pour les non-dormeurs** remet le compteur à zéro pour tous les joueurs de la dimension, sauf les spectateurs.

## Messages de sommeil vanilla

**Masquer les messages de sommeil d'origine** supprime les messages sur le nombre de dormeurs et sur le passage de la nuit. Le compteur de dormeurs donne les mêmes informations.

## Modifier les réglages

Les opérateurs de niveau de permission 2 modifient les réglages du serveur dans le [menu de configuration](./config.md#menu-de-configuration), sans accès à ses fichiers. Les nouvelles valeurs sont enregistrées sur le serveur et envoyées aussitôt à tous les joueurs.

Le fichier `config/midnightthoughts/midnightthoughts.json` peut aussi être modifié à la main puis appliqué avec `/midnightthoughts reload config`.

Les joueurs utilisent les réglages du serveur. Seuls les [réglages personnels](./config.md#réglages-du-serveur-et-réglages-personnels) viennent de leurs propres fichiers.

## Options du serveur

::shot{name="menu-server" alt="Onglet « Comportement du serveur » du menu de configuration"}

::options{section="server"}

::options{section="ui" only="hideSleepingPlayersHud sleepingPlayersHudPosition"}

## Charge

Le confort est analysé quand un joueur se couche et quand il regarde un lit avec l'infobulle de confort. Pour un joueur endormi, le résultat est gardé 5 secondes.

Le coût augmente avec **Rayon d'analyse du confort** : 5 blocs font jusqu'à 1331 blocs vérifiés, 8 blocs jusqu'à 4913.

Les parties désactivées ne font aucun travail :

- Sans la surimpression, aucune diapositive n'est envoyée aux joueurs.
- Les indicateurs masqués ne reçoivent pas de mises à jour régulières.
- Sans le bilan, le MVP et l'expérience, aucune statistique n'est comptée.
