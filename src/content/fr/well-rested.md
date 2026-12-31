Après une nuit dans un endroit confortable, le joueur se réveille avec le Repos. L'effet augmente la vitesse, les dégâts, la vitesse d'attaque, la vitesse de minage et la santé maximale, et rend lentement de la santé.

Le niveau de l'effet est égal au [confort](./comfort-system.md) mesuré au coucher, de 1 à 5. Le [MVP](./player-statistics.md#mvp) reçoit le niveau 5 quel que soit le confort, avec sa propre durée de 21 minutes.

L'effet commence avec la santé au maximum. Il reste quand le joueur change de dimension ou quitte le serveur puis revient, et il est retiré à la mort.

## Phases

L'effet passe par trois phases de même durée et s'affaiblit à chacune. La régénération ne dépend pas de la phase, et la santé maximale non plus avec les valeurs par défaut.

::well-rested-levels

## Une nouvelle nuit

Chaque nouvelle nuit remplace l'effet en cours, même si le nouveau niveau est plus bas. Un joueur de niveau 5 qui dort dans un endroit de confort 1 se réveille au niveau 1.

Après une nuit de confort 0 ou moins, l'effet en cours reste tel quel.

## Indicateur

L'indicateur montre le niveau en chiffre et le temps restant sous forme de barre, avec des repères entre les phases. Le MVP a une icône à part.

Il se place en bas à gauche, en bas à droite ou au-dessus de la barre de faim, où les bulles d'air montent pour lui laisser la place. Il existe deux styles :

::well-rested-hud

## Régénération

Toutes les 5 secondes, l'effet rend une part de la santé maximale du joueur :

```text no-copy
health = maximum health × regeneration bonus × 0.5
```

Au niveau 5, le joueur a 30 de santé maximale et un bonus de régénération de 0,05, donc chaque étape rend 0,75 de santé.

## Options

::options{section="wellRested"}

::options{section="ui" only="wellRestedHudPosition wellRestedHudStyle hideWellRestedHud"}

## Niveaux dans la configuration

Les niveaux se modifient dans le [menu de configuration](./config.md#menu-de-configuration), sous « Éditeur » puis « Repos », ou dans la section `wellRested` du fichier, de `level1` à `level5`.

::shot{name="menu-well-rested" alt="Éditeur du Repos dans le menu de configuration"}

| Dans l'éditeur             | Dans le fichier   | Valeurs                                           |
|----------------------------|-------------------|---------------------------------------------------|
| Durée en minutes           | `durationMinutes` | 1 à 1440, la durée de tout l'effet                |
| Bonus de régénération en % | `regenBonus`      | 0.0 à 1.0, voir [régénération](#régénération)     |
| Attributs                  | `attributes`      | Une liste de [bonus d'attributs](#attributs)      |
| Effets                     | `effects`         | Une liste d'[effets de potion](#effets-de-potion) |

Après un changement dans la configuration, un effet en cours prend aussitôt la nouvelle durée et la nouvelle régénération. Les nouveaux attributs et effets de potion commencent à la phase suivante.

### Attributs

L'éditeur propose les attributs par nom et par identifiant :

::shot{name="menu-attribute-list" alt="Suggestions d'attributs dans l'éditeur du Repos"}

```json
{
  "id": "minecraft:generic.movement_speed",
  "operation": "add_multiplied_base",
  "phase1": 0.25,
  "phase2": 0.15,
  "phase3": 0.08
}
```

- `id` peut être n'importe quel attribut du jeu, y compris ceux d'autres mods.
- `operation` fixe la façon d'appliquer la valeur.
- `phase1`, `phase2` et `phase3` contiennent la valeur de chaque phase.

Si un attribut est deux fois dans la liste, la première entrée est utilisée.

| Dans le fichier        | Dans l'éditeur | Effet                                                                                                      | Valeurs        |
|------------------------|----------------|------------------------------------------------------------------------------------------------------------|----------------|
| `add_value`            | Bonus fixe     | Ajoute le nombre. `1.5` pour les dégâts d'attaque ajoute 1,5 dégât à chaque coup                           | -10000 à 10000 |
| `add_multiplied_base`  | % de la base   | Ajoute une part de la valeur de base. `0.25` pour la vitesse de déplacement rend le joueur 25% plus rapide | -100 à 100     |
| `add_multiplied_total` | % du total     | Multiplie la valeur après tous les autres modificateurs. `0.1` augmente le résultat de 10%                 | -100 à 100     |

Les noms de la 1.20.1, `addition`, `multiply_base` et `multiply_total`, fonctionnent dans toutes les versions.

Les identifiants des attributs dépendent de la version de Minecraft :

::::tabs{sync="version"}
:::tab{label="1.21.1"}

| Attribut               | ID                                   |
|------------------------|--------------------------------------|
| Vitesse de déplacement | `minecraft:generic.movement_speed`   |
| Dégâts d'attaque       | `minecraft:generic.attack_damage`    |
| Vitesse d'attaque      | `minecraft:generic.attack_speed`     |
| Vitesse de minage      | `minecraft:player.block_break_speed` |
| Santé maximale         | `minecraft:generic.max_health`       |

:::

:::tab{label="1.20.1"}

| Attribut               | ID                                 |
|------------------------|------------------------------------|
| Vitesse de déplacement | `minecraft:generic.movement_speed` |
| Dégâts d'attaque       | `minecraft:generic.attack_damage`  |
| Vitesse d'attaque      | `minecraft:generic.attack_speed`   |
| Santé maximale         | `minecraft:generic.max_health`     |

Minecraft 1.20.1 n'a pas d'attribut pour la vitesse de minage, donc les niveaux par défaut n'y touchent pas.
:::
::::

Une liste vide `[]` veut dire aucun bonus. Si la clé `attributes` manque, le niveau retrouve sa liste par défaut.

### Effets de potion

```json
{
  "id": "minecraft:night_vision",
  "phase1": 0,
  "phase2": 0,
  "phase3": -1
}
```

Les nombres sont des niveaux d'effet de potion : `0` est le niveau I, `1` le niveau II, et ainsi de suite jusqu'à `255`. `-1` veut dire aucun effet dans cette phase, donc cet exemple donne la vision nocturne pendant les deux premières phases.

Les effets de potion montrent leur icône mais pas de particules, et se terminent en même temps que le Repos. Les niveaux par défaut n'en ont pas.

:::note{type="warning"}
Un effet de potion de la liste est retiré selon son type. Si le joueur a aussi bu une potion du même effet, elle se termine avec le Repos.
:::

Un attribut ou un effet de potion à l'identifiant inconnu, par exemple celui d'un mod non installé, reste dans le fichier et est ignoré. Le journal le cite une fois.

## Commandes et scripts

Les opérateurs donnent, retirent et consultent l'effet avec [`/midnightthoughts wellrested`](./commands.md#repos). Les scripts [KubeJS](./kubejs.md) et les mods qui utilisent la [Java API](./java-api.md) peuvent y réagir.
