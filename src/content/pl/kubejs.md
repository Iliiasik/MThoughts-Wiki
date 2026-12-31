Z zainstalowanym [KubeJS](https://modrinth.com/mod/kubejs) skrypty serwera mogą reagować na sen, dawać Wypoczęcie i zmieniać komfort.

| Minecraft | Loadery z obsługą KubeJS |
|-----------|--------------------------|
| 1.20.1    | Forge, Fabric            |
| 1.21.1    | NeoForge                 |

Wszystkie zdarzenia są serwerowe, więc skrypty umieszcza się w `kubejs/server_scripts/`.

## Funkcje

Funkcje są w globalnym obiekcie `MidnightThoughts`.

| Funkcja                          | Zwraca    | Co robi                                               |
|----------------------------------|-----------|-------------------------------------------------------|
| `grantWellRested(player, level)` |           | Daje [Wypoczęcie](./well-rested.md) poziomu od 1 do 5 |
| `grantMvp(player)`               |           | Daje wariant MVP                                      |
| `clearWellRested(player)`        |           | Usuwa efekt                                           |
| `hasWellRested(player)`          | `boolean` | Czy efekt jest aktywny                                |
| `getLevel(player)`               | `int`     | Poziom efektu, `0` bez niego                          |
| `getComfort(player)`             | `int`     | [Komfort](./comfort-system.md) wokół gracza           |

```js
ItemEvents.rightClicked('minecraft:clock', event => {
    const player = event.player
    player.tell('Comfort: ' + MidnightThoughts.getComfort(player))
    player.tell('Well Rested: ' + MidnightThoughts.getLevel(player))
})
```

## Zdarzenia

Zdarzenia są w grupie `MidnightThoughtsEvents`.

| Zdarzenie             | Kiedy jest wywoływane                                                                           | Metody                                                                   |
|-----------------------|-------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------|
| `comfortCalculated`   | Zmierzono komfort                                                                               | `getPlayer()`, `getLevel()`, `setLevel(level)`                           |
| `sleepBlocked`        | Miejsce jest zbyt niewygodne do spania                                                          | `getPlayer()`, `getComfortLevel()`, `isBlocked()`, `setBlocked(blocked)` |
| `nightmare`           | Gracz zasnął i ma koszmar                                                                       | `getPlayer()`, `getComfortLevel()`                                       |
| `wellRestedApplied`   | Przyznano Wypoczęcie po śnie, komendą lub skryptem                                              | `getPlayer()`, `getLevel()`, `isMvp()`, `getDurationTicks()`             |
| `wellRestedExpired`   | Wypoczęcie się skończyło lub zostało usunięte. Nowa noc, która zastępuje efekt, go nie wywołuje | `getPlayer()`                                                            |
| `mvpDetermined`       | Wybrano MVP                                                                                     | `getMvp()`                                                               |
| `recordBroken`        | Pobito rekord osobisty                                                                          | `getPlayer()`, `getStat()`, `getValue()`                                 |
| `achievementUnlocked` | Zdobyto własne osiągnięcie                                                                      | `getPlayer()`, `getId()`                                                 |
| `nightCompleted`      | Noc się dla gracza skończyła i przyznano wszystkie nagrody                                      | `getPlayer()` i [wyniki nocy](#wyniki-nocy)                              |

### Zmiana komfortu

Poziom ustawiony w `comfortCalculated` obowiązuje wszędzie: dla poziomu Wypoczęcia, koszmarów i zakazu snu.

```js
MidnightThoughtsEvents.comfortCalculated(event => {
    const player = event.getPlayer()
    if (!player.level.isOverworld()) {
        event.setLevel(-5)
    }
})
```

Wynik jest pamiętany przez 5 sekund dla każdego gracza i łóżka, więc zdarzenie nie jest wywoływane w każdym ticku.

Podpowiedź komfortu i `/midnightthoughts comfort` pokazują poziom sprzed zmian skryptów.

### Zezwolenie na sen w złym miejscu

```js
MidnightThoughtsEvents.sleepBlocked(event => {
    if (event.getPlayer().isCreative()) {
        event.setBlocked(false)
    }
})
```

### Ogłoszenie MVP

```js
MidnightThoughtsEvents.mvpDetermined(event => {
    const mvp = event.getMvp()
    mvp.server.tell(mvp.username + ' is the MVP of the night')
})
```

### Wyniki nocy

`nightCompleted` ma metodę dla każdego wyniku.

| Metoda                 | Wartość                                                 |
|------------------------|---------------------------------------------------------|
| `getBlocksDestroyed()` | Wykopane bloki                                          |
| `getDistanceWalked()`  | Dystans w centymetrach                                  |
| `getMobsKilled()`      | Zabite moby                                             |
| `getDeaths()`          | Śmierci                                                 |
| `getJumps()`           | Skoki                                                   |
| `getDamageDealt()`     | Zadane obrażenia w dziesiątych częściach punktu zdrowia |
| `getComfort()`         | Komfort tej nocy                                        |
| `getWellRestedLevel()` | Poziom przyznanego Wypoczęcia, `0`, gdy go nie ma       |
| `isMvp()`              | Czy gracz jest MVP                                      |
| `isNightmare()`        | Czy gracz miał koszmar                                  |
| `getExperience()`      | Doświadczenie za dzień                                  |

```js
MidnightThoughtsEvents.nightCompleted(event => {
    if (event.isNightmare()) {
        event.getPlayer().potionEffects.add('minecraft:weakness', 20 * 60)
    }
})
```

W `recordBroken` statystyka to `distance`, `blocks` lub `mobs`, a dystans także jest w centymetrach.
