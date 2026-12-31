Ist [KubeJS](https://modrinth.com/mod/kubejs) installiert, können Serverskripte auf den Schlaf reagieren, Ausgeruht vergeben und den Komfort ändern.

| Minecraft | Modloader mit KubeJS-Unterstützung |
|-----------|------------------------------------|
| 1.20.1    | Forge, Fabric                      |
| 1.21.1    | NeoForge                           |

Alle Ereignisse laufen auf dem Server, die Skripte gehören deshalb nach `kubejs/server_scripts/`.

## Funktionen

Die Funktionen sind im globalen Objekt `MidnightThoughts`.

| Funktion                         | Rückgabe  | Was er tut                                           |
|----------------------------------|-----------|------------------------------------------------------|
| `grantWellRested(player, level)` |           | Gibt [Ausgeruht](./well-rested.md) der Stufe 1 bis 5 |
| `grantMvp(player)`               |           | Vergibt die MVP-Variante                             |
| `clearWellRested(player)`        |           | Entfernt den Effekt                                  |
| `hasWellRested(player)`          | `boolean` | Ob der Effekt aktiv ist                              |
| `getLevel(player)`               | `int`     | Stufe des Effekts, `0` ohne Effekt                   |
| `getComfort(player)`             | `int`     | [Komfort](./comfort-system.md) rund um den Spieler   |

```js
ItemEvents.rightClicked('minecraft:clock', event => {
    const player = event.player
    player.tell('Comfort: ' + MidnightThoughts.getComfort(player))
    player.tell('Well Rested: ' + MidnightThoughts.getLevel(player))
})
```

## Ereignisse

Die Ereignisse sind in der Gruppe `MidnightThoughtsEvents`.

| Ereignis              | Wann es ausgelöst wird                                                                                    | Methoden                                                                 |
|-----------------------|-----------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------|
| `comfortCalculated`   | Der Komfort wurde gemessen                                                                                | `getPlayer()`, `getLevel()`, `setLevel(level)`                           |
| `sleepBlocked`        | Ein Ort ist zu ungemütlich zum Schlafen                                                                   | `getPlayer()`, `getComfortLevel()`, `isBlocked()`, `setBlocked(blocked)` |
| `nightmare`           | Ein Spieler ist eingeschlafen und hat einen Albtraum                                                      | `getPlayer()`, `getComfortLevel()`                                       |
| `wellRestedApplied`   | Ausgeruht wurde vergeben: nach dem Schlafen, per Befehl oder per Skript                                   | `getPlayer()`, `getLevel()`, `isMvp()`, `getDurationTicks()`             |
| `wellRestedExpired`   | Ausgeruht ist abgelaufen oder wurde entfernt. Ersetzt eine neue Nacht den Effekt, wird es nicht ausgelöst | `getPlayer()`                                                            |
| `mvpDetermined`       | Der MVP steht fest                                                                                        | `getMvp()`                                                               |
| `recordBroken`        | Ein persönlicher Rekord wurde gebrochen                                                                   | `getPlayer()`, `getStat()`, `getValue()`                                 |
| `achievementUnlocked` | Ein eigener Erfolg wurde erreicht                                                                         | `getPlayer()`, `getId()`                                                 |
| `nightCompleted`      | Die Nacht ist für einen Spieler vorbei, und alle Belohnungen sind verteilt                                | `getPlayer()` und die [Ergebnisse der Nacht](#ergebnisse-der-nacht)      |

### Komfort ändern

Die in `comfortCalculated` gesetzte Stufe gilt für alles: die Stufe von Ausgeruht, Albträume und das Schlafverbot.

```js
MidnightThoughtsEvents.comfortCalculated(event => {
    const player = event.getPlayer()
    if (!player.level.isOverworld()) {
        event.setLevel(-5)
    }
})
```

Das Ergebnis wird für jeden Spieler und jedes Bett 5 Sekunden lang behalten, das Ereignis kommt also nicht in jedem Tick.

Der Komfort-Hinweis und `/midnightthoughts comfort` zeigen die Stufe, bevor Skripte sie ändern.

### Schlaf an einem schlechten Ort erlauben

```js
MidnightThoughtsEvents.sleepBlocked(event => {
    if (event.getPlayer().isCreative()) {
        event.setBlocked(false)
    }
})
```

### Den MVP verkünden

```js
MidnightThoughtsEvents.mvpDetermined(event => {
    const mvp = event.getMvp()
    mvp.server.tell(mvp.username + ' is the MVP of the night')
})
```

### Ergebnisse der Nacht

`nightCompleted` hat für jedes Ergebnis eine Methode.

| Methode                | Zahl                                                   |
|------------------------|--------------------------------------------------------|
| `getBlocksDestroyed()` | Abgebaute Blöcke                                       |
| `getDistanceWalked()`  | Strecke in Zentimetern                                 |
| `getMobsKilled()`      | Getötete Mobs                                          |
| `getDeaths()`          | Tode                                                   |
| `getJumps()`           | Sprünge                                                |
| `getDamageDealt()`     | Zugefügter Schaden in Zehnteln eines Gesundheitspunkts |
| `getComfort()`         | Komfort der Nacht                                      |
| `getWellRestedLevel()` | Vergebene Stufe von Ausgeruht, `0` für keine           |
| `isMvp()`              | Ob der Spieler der MVP ist                             |
| `isNightmare()`        | Ob der Spieler einen Albtraum hatte                    |
| `getExperience()`      | Erfahrung für den Tag                                  |

```js
MidnightThoughtsEvents.nightCompleted(event => {
    if (event.isNightmare()) {
        event.getPlayer().potionEffects.add('minecraft:weakness', 20 * 60)
    }
})
```

In `recordBroken` ist der Wert `distance`, `blocks` oder `mobs`, und auch hier zählt die Strecke in Zentimetern.
