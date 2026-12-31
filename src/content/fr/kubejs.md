Avec [KubeJS](https://modrinth.com/mod/kubejs) installé, les scripts du serveur peuvent réagir au sommeil, donner le Repos et modifier le confort.

| Minecraft | Chargeurs compatibles avec KubeJS |
|-----------|-----------------------------------|
| 1.20.1    | Forge, Fabric                     |
| 1.21.1    | NeoForge                          |

Tous les événements sont des événements serveur, donc les scripts vont dans `kubejs/server_scripts/`.

## Fonctions

Les fonctions sont dans l'objet global `MidnightThoughts`.

| Fonction                         | Renvoie   | Effet                                              |
|----------------------------------|-----------|----------------------------------------------------|
| `grantWellRested(player, level)` |           | Donne le [Repos](./well-rested.md) de niveau 1 à 5 |
| `grantMvp(player)`               |           | Donne la variante MVP                              |
| `clearWellRested(player)`        |           | Retire l'effet                                     |
| `hasWellRested(player)`          | `boolean` | Si l'effet est actif                               |
| `getLevel(player)`               | `int`     | Niveau de l'effet, `0` sans effet                  |
| `getComfort(player)`             | `int`     | [Confort](./comfort-system.md) autour du joueur    |

```js
ItemEvents.rightClicked('minecraft:clock', event => {
    const player = event.player
    player.tell('Comfort: ' + MidnightThoughts.getComfort(player))
    player.tell('Well Rested: ' + MidnightThoughts.getLevel(player))
})
```

## Événements

Les événements sont dans le groupe `MidnightThoughtsEvents`.

| Événement             | Quand il se déclenche                                                                            | Méthodes                                                                 |
|-----------------------|--------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------|
| `comfortCalculated`   | Le confort a été mesuré                                                                          | `getPlayer()`, `getLevel()`, `setLevel(level)`                           |
| `sleepBlocked`        | Un endroit est trop inconfortable pour dormir                                                    | `getPlayer()`, `getComfortLevel()`, `isBlocked()`, `setBlocked(blocked)` |
| `nightmare`           | Un joueur s'est endormi et fait un cauchemar                                                     | `getPlayer()`, `getComfortLevel()`                                       |
| `wellRestedApplied`   | Le Repos a été donné, après le sommeil, par une commande ou par un script                        | `getPlayer()`, `getLevel()`, `isMvp()`, `getDurationTicks()`             |
| `wellRestedExpired`   | Le Repos est terminé ou a été retiré. Une nouvelle nuit qui remplace l'effet ne le déclenche pas | `getPlayer()`                                                            |
| `mvpDetermined`       | Le MVP a été désigné                                                                             | `getMvp()`                                                               |
| `recordBroken`        | Un record personnel a été battu                                                                  | `getPlayer()`, `getStat()`, `getValue()`                                 |
| `achievementUnlocked` | Un succès personnalisé a été obtenu                                                              | `getPlayer()`, `getId()`                                                 |
| `nightCompleted`      | La nuit est finie pour un joueur et toutes les récompenses ont été données                       | `getPlayer()` et les [résultats de la nuit](#résultats-de-la-nuit)       |

### Modifier le confort

Le niveau fixé dans `comfortCalculated` sert à tout : le niveau de Repos, les cauchemars et l'interdiction de dormir.

```js
MidnightThoughtsEvents.comfortCalculated(event => {
    const player = event.getPlayer()
    if (!player.level.isOverworld()) {
        event.setLevel(-5)
    }
})
```

Le résultat est gardé 5 secondes pour chaque joueur et chaque lit, donc l'événement ne se déclenche pas à chaque tick.

L'infobulle de confort et `/midnightthoughts comfort` montrent le niveau avant que les scripts le modifient.

### Autoriser le sommeil dans un mauvais endroit

```js
MidnightThoughtsEvents.sleepBlocked(event => {
    if (event.getPlayer().isCreative()) {
        event.setBlocked(false)
    }
})
```

### Annoncer le MVP

```js
MidnightThoughtsEvents.mvpDetermined(event => {
    const mvp = event.getMvp()
    mvp.server.tell(mvp.username + ' is the MVP of the night')
})
```

### Résultats de la nuit

`nightCompleted` a une méthode pour chaque résultat.

| Méthode                | Valeur                                       |
|------------------------|----------------------------------------------|
| `getBlocksDestroyed()` | Blocs minés                                  |
| `getDistanceWalked()`  | Distance en centimètres                      |
| `getMobsKilled()`      | Créatures tuées                              |
| `getDeaths()`          | Morts                                        |
| `getJumps()`           | Sauts                                        |
| `getDamageDealt()`     | Dégâts infligés, en dixièmes de point de vie |
| `getComfort()`         | Confort de la nuit                           |
| `getWellRestedLevel()` | Niveau de Repos donné, `0` s'il n'y en a pas |
| `isMvp()`              | Si le joueur est le MVP                      |
| `isNightmare()`        | Si le joueur a fait un cauchemar             |
| `getExperience()`      | Expérience pour la journée                   |

```js
MidnightThoughtsEvents.nightCompleted(event => {
    if (event.isNightmare()) {
        event.getPlayer().potionEffects.add('minecraft:weakness', 20 * 60)
    }
})
```

Dans `recordBroken`, la statistique est `distance`, `blocks` ou `mobs`, et la distance est là aussi en centimètres.
