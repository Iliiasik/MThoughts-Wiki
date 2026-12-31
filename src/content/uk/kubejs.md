Якщо встановлено [KubeJS](https://modrinth.com/mod/kubejs), серверні скрипти можуть реагувати на сон, видавати Відпочинок і змінювати комфорт.

| Minecraft | Завантажувачі з підтримкою KubeJS |
|-----------|-----------------------------------|
| 1.20.1    | Forge, Fabric                     |
| 1.21.1    | NeoForge                          |

Усі події серверні, тому скрипти кладуть у `kubejs/server_scripts/`.

## Функції

Функції лежать у глобальному об'єкті `MidnightThoughts`.

| Функція                          | Повертає  | Що робить                                             |
|----------------------------------|-----------|-------------------------------------------------------|
| `grantWellRested(player, level)` |           | Видає [Відпочинок](./well-rested.md) рівня від 1 до 5 |
| `grantMvp(player)`               |           | Видає варіант для MVP                                 |
| `clearWellRested(player)`        |           | Знімає ефект                                          |
| `hasWellRested(player)`          | `boolean` | Чи активний ефект                                     |
| `getLevel(player)`               | `int`     | Рівень ефекту, `0` без нього                          |
| `getComfort(player)`             | `int`     | [Комфорт](./comfort-system.md) навколо гравця         |

```js
ItemEvents.rightClicked('minecraft:clock', event => {
    const player = event.player
    player.tell('Comfort: ' + MidnightThoughts.getComfort(player))
    player.tell('Well Rested: ' + MidnightThoughts.getLevel(player))
})
```

## Події

Події розташовані в групі `MidnightThoughtsEvents`.

| Подія                 | Коли спрацьовує                                                                         | Методи                                                                   |
|-----------------------|-----------------------------------------------------------------------------------------|--------------------------------------------------------------------------|
| `comfortCalculated`   | Комфорт виміряно                                                                        | `getPlayer()`, `getLevel()`, `setLevel(level)`                           |
| `sleepBlocked`        | Місце надто незатишне для сну                                                           | `getPlayer()`, `getComfortLevel()`, `isBlocked()`, `setBlocked(blocked)` |
| `nightmare`           | Гравець заснув, і йому сниться жахіття                                                  | `getPlayer()`, `getComfortLevel()`                                       |
| `wellRestedApplied`   | Відпочинок видано після сну, командою або скриптом                                      | `getPlayer()`, `getLevel()`, `isMvp()`, `getDurationTicks()`             |
| `wellRestedExpired`   | Відпочинок закінчився або був знятий. Якщо ефект замінила нова ніч, подія не спрацьовує | `getPlayer()`                                                            |
| `mvpDetermined`       | Обрано MVP                                                                              | `getMvp()`                                                               |
| `recordBroken`        | Побито особистий рекорд                                                                 | `getPlayer()`, `getStat()`, `getValue()`                                 |
| `achievementUnlocked` | Отримано своє досягнення                                                                | `getPlayer()`, `getId()`                                                 |
| `nightCompleted`      | Ніч для гравця закінчилася, усі нагороди видано                                         | `getPlayer()` і [підсумки ночі](#підсумки-ночі)                          |

### Зміна комфорту

Рівень, заданий у `comfortCalculated`, діє всюди: на рівень Відпочинку, жахіття й заборону сну.

```js
MidnightThoughtsEvents.comfortCalculated(event => {
    const player = event.getPlayer()
    if (!player.level.isOverworld()) {
        event.setLevel(-5)
    }
})
```

Результат зберігається 5 секунд для кожної пари гравця й ліжка, тому подія не спрацьовує кожного тіку.

Підказка комфорту й `/midnightthoughts comfort` показують рівень до змін від скриптів.

### Дозволити сон у поганому місці

```js
MidnightThoughtsEvents.sleepBlocked(event => {
    if (event.getPlayer().isCreative()) {
        event.setBlocked(false)
    }
})
```

### Оголосити MVP

```js
MidnightThoughtsEvents.mvpDetermined(event => {
    const mvp = event.getMvp()
    mvp.server.tell(mvp.username + ' is the MVP of the night')
})
```

### Підсумки ночі

`nightCompleted` має метод для кожного підсумку.

| Метод                  | Значення                                         |
|------------------------|--------------------------------------------------|
| `getBlocksDestroyed()` | Видобуті блоки                                   |
| `getDistanceWalked()`  | Відстань у сантиметрах                           |
| `getMobsKilled()`      | Убиті моби                                       |
| `getDeaths()`          | Смерті                                           |
| `getJumps()`           | Стрибки                                          |
| `getDamageDealt()`     | Завдана шкода в десятих частках очка здоров'я    |
| `getComfort()`         | Комфорт цієї ночі                                |
| `getWellRestedLevel()` | Рівень виданого Відпочинку, `0`, якщо його немає |
| `isMvp()`              | Чи став гравець MVP                              |
| `isNightmare()`        | Чи снилося гравцеві жахіття                      |
| `getExperience()`      | Досвід за день                                   |

```js
MidnightThoughtsEvents.nightCompleted(event => {
    if (event.isNightmare()) {
        event.getPlayer().potionEffects.add('minecraft:weakness', 20 * 60)
    }
})
```

У `recordBroken` показник це `distance`, `blocks` або `mobs`, відстань теж у сантиметрах.
