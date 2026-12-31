Con [KubeJS](https://modrinth.com/mod/kubejs) installato, gli script del server possono reagire al sonno, dare il Riposo e cambiare il comfort.

| Minecraft | Loader con supporto per KubeJS |
|-----------|--------------------------------|
| 1.20.1    | Forge, Fabric                  |
| 1.21.1    | NeoForge                       |

Tutti gli eventi sono del server, quindi gli script vanno in `kubejs/server_scripts/`.

## Funzioni

Le funzioni sono nell'oggetto globale `MidnightThoughts`.

| Funzione                         | Restituisce | Cosa fa                                              |
|----------------------------------|-------------|------------------------------------------------------|
| `grantWellRested(player, level)` |             | Dà il [Riposo](./well-rested.md) di livello da 1 a 5 |
| `grantMvp(player)`               |             | Dà la variante MVP                                   |
| `clearWellRested(player)`        |             | Rimuove l'effetto                                    |
| `hasWellRested(player)`          | `boolean`   | Se l'effetto è attivo                                |
| `getLevel(player)`               | `int`       | Livello dell'effetto, `0` senza effetto              |
| `getComfort(player)`             | `int`       | [Comfort](./comfort-system.md) intorno al giocatore  |

```js
ItemEvents.rightClicked('minecraft:clock', event => {
    const player = event.player
    player.tell('Comfort: ' + MidnightThoughts.getComfort(player))
    player.tell('Well Rested: ' + MidnightThoughts.getLevel(player))
})
```

## Eventi

Gli eventi sono nel gruppo `MidnightThoughtsEvents`.

| Evento                | Quando parte                                                                                      | Metodi                                                                   |
|-----------------------|---------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------|
| `comfortCalculated`   | Il comfort è stato misurato                                                                       | `getPlayer()`, `getLevel()`, `setLevel(level)`                           |
| `sleepBlocked`        | Un posto è troppo scomodo per dormire                                                             | `getPlayer()`, `getComfortLevel()`, `isBlocked()`, `setBlocked(blocked)` |
| `nightmare`           | Un giocatore si è addormentato e ha un incubo                                                     | `getPlayer()`, `getComfortLevel()`                                       |
| `wellRestedApplied`   | Il Riposo è stato dato dopo il sonno, da un comando o da uno script                               | `getPlayer()`, `getLevel()`, `isMvp()`, `getDurationTicks()`             |
| `wellRestedExpired`   | Il Riposo è finito o è stato rimosso. Una nuova notte che sostituisce l'effetto non lo fa partire | `getPlayer()`                                                            |
| `mvpDetermined`       | È stato scelto l'MVP                                                                              | `getMvp()`                                                               |
| `recordBroken`        | È stato battuto un record personale                                                               | `getPlayer()`, `getStat()`, `getValue()`                                 |
| `achievementUnlocked` | È stato ottenuto un obiettivo personale                                                           | `getPlayer()`, `getId()`                                                 |
| `nightCompleted`      | La notte è finita per un giocatore e tutte le ricompense sono state date                          | `getPlayer()` e i [risultati della notte](#risultati-della-notte)        |

### Cambiare il comfort

Il livello impostato in `comfortCalculated` vale per tutto: il livello di Riposo, gli incubi e il blocco del sonno.

```js
MidnightThoughtsEvents.comfortCalculated(event => {
    const player = event.getPlayer()
    if (!player.level.isOverworld()) {
        event.setLevel(-5)
    }
})
```

Il risultato viene tenuto per 5 secondi per ogni giocatore e letto, quindi l'evento non parte a ogni tick.

Il riquadro del comfort e `/midnightthoughts comfort` mostrano il livello prima che gli script lo cambino.

### Permettere il sonno in un brutto posto

```js
MidnightThoughtsEvents.sleepBlocked(event => {
    if (event.getPlayer().isCreative()) {
        event.setBlocked(false)
    }
})
```

### Annunciare l'MVP

```js
MidnightThoughtsEvents.mvpDetermined(event => {
    const mvp = event.getMvp()
    mvp.server.tell(mvp.username + ' is the MVP of the night')
})
```

### Risultati della notte

`nightCompleted` ha un metodo per ogni risultato.

| Metodo                 | Valore                                    |
|------------------------|-------------------------------------------|
| `getBlocksDestroyed()` | Blocchi scavati                           |
| `getDistanceWalked()`  | Distanza in centimetri                    |
| `getMobsKilled()`      | Mob uccisi                                |
| `getDeaths()`          | Morti                                     |
| `getJumps()`           | Salti                                     |
| `getDamageDealt()`     | Danni inflitti, in decimi di punto salute |
| `getComfort()`         | Comfort della notte                       |
| `getWellRestedLevel()` | Livello di Riposo dato, `0` se non c'è    |
| `isMvp()`              | Se il giocatore è l'MVP                   |
| `isNightmare()`        | Se il giocatore ha avuto un incubo        |
| `getExperience()`      | Esperienza per la giornata                |

```js
MidnightThoughtsEvents.nightCompleted(event => {
    if (event.isNightmare()) {
        event.getPlayer().potionEffects.add('minecraft:weakness', 20 * 60)
    }
})
```

In `recordBroken` la statistica è `distance`, `blocks` o `mobs`, e anche qui la distanza è in centimetri.
