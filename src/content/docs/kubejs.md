With [KubeJS](https://modrinth.com/mod/kubejs) installed, server scripts can react to sleep, give Well Rested and change comfort.

| Minecraft | Loaders with KubeJS support |
|-----------|-----------------------------|
| 1.20.1    | Forge, Fabric               |
| 1.21.1    | NeoForge                    |

All events are server events, so the scripts belong in `kubejs/server_scripts/`.

## Functions

The functions are in the global object `MidnightThoughts`.

| Function                         | Returns   | What it does                                          |
|----------------------------------|-----------|-------------------------------------------------------|
| `grantWellRested(player, level)` |           | Gives [Well Rested](./well-rested.md) of level 1 to 5 |
| `grantMvp(player)`               |           | Gives the MVP variant                                 |
| `clearWellRested(player)`        |           | Removes the effect                                    |
| `hasWellRested(player)`          | `boolean` | Whether the effect is active                          |
| `getLevel(player)`               | `int`     | Level of the effect, `0` without it                   |
| `getComfort(player)`             | `int`     | [Comfort](./comfort-system.md) around the player      |

```js
ItemEvents.rightClicked('minecraft:clock', event => {
    const player = event.player
    player.tell('Comfort: ' + MidnightThoughts.getComfort(player))
    player.tell('Well Rested: ' + MidnightThoughts.getLevel(player))
})
```

## Events

The events are in the group `MidnightThoughtsEvents`.

| Event                 | When it fires                                                                             | Methods                                                                  |
|-----------------------|-------------------------------------------------------------------------------------------|--------------------------------------------------------------------------|
| `comfortCalculated`   | Comfort was measured                                                                      | `getPlayer()`, `getLevel()`, `setLevel(level)`                           |
| `sleepBlocked`        | A place is too uncomfortable to sleep in                                                  | `getPlayer()`, `getComfortLevel()`, `isBlocked()`, `setBlocked(blocked)` |
| `nightmare`           | A player fell asleep and has a nightmare                                                  | `getPlayer()`, `getComfortLevel()`                                       |
| `wellRestedApplied`   | Well Rested was given, after sleeping, by a command or by a script                        | `getPlayer()`, `getLevel()`, `isMvp()`, `getDurationTicks()`             |
| `wellRestedExpired`   | Well Rested ran out or was removed. A new night that replaces the effect does not fire it | `getPlayer()`                                                            |
| `mvpDetermined`       | The MVP was chosen                                                                        | `getMvp()`                                                               |
| `recordBroken`        | A personal record was beaten                                                              | `getPlayer()`, `getStat()`, `getValue()`                                 |
| `achievementUnlocked` | A custom achievement was received                                                         | `getPlayer()`, `getId()`                                                 |
| `nightCompleted`      | The night is over for a player and all rewards were given                                 | `getPlayer()` and the [results of the night](#results-of-the-night)      |

### Changing comfort

The level set in `comfortCalculated` is used for everything: the Well Rested level, nightmares and the sleep block.

```js
MidnightThoughtsEvents.comfortCalculated(event => {
    const player = event.getPlayer()
    if (!player.level.isOverworld()) {
        event.setLevel(-5)
    }
})
```

The result is kept for 5 seconds for each player and bed, so the event does not fire on every tick.

The comfort tooltip and `/midnightthoughts comfort` show the level before scripts change it.

### Allowing sleep in a bad place

```js
MidnightThoughtsEvents.sleepBlocked(event => {
    if (event.getPlayer().isCreative()) {
        event.setBlocked(false)
    }
})
```

### Announcing the MVP

```js
MidnightThoughtsEvents.mvpDetermined(event => {
    const mvp = event.getMvp()
    mvp.server.tell(mvp.username + ' is the MVP of the night')
})
```

### Results of the night

`nightCompleted` has a method for every result.

| Method                 | Value                                             |
|------------------------|---------------------------------------------------|
| `getBlocksDestroyed()` | Blocks mined                                      |
| `getDistanceWalked()`  | Distance in centimetres                           |
| `getMobsKilled()`      | Mobs killed                                       |
| `getDeaths()`          | Deaths                                            |
| `getJumps()`           | Jumps                                             |
| `getDamageDealt()`     | Damage dealt, in tenths of a health point         |
| `getComfort()`         | Comfort of the night                              |
| `getWellRestedLevel()` | Level of Well Rested that was given, `0` for none |
| `isMvp()`              | Whether the player is the MVP                     |
| `isNightmare()`        | Whether the player had a nightmare                |
| `getExperience()`      | Experience for the day                            |

```js
MidnightThoughtsEvents.nightCompleted(event => {
    if (event.isNightmare()) {
        event.getPlayer().potionEffects.add('minecraft:weakness', 20 * 60)
    }
})
```

In `recordBroken` the statistic is `distance`, `blocks` or `mobs`, and the distance is in centimetres too.
