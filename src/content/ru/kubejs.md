Если установлен [KubeJS](https://modrinth.com/mod/kubejs), серверные скрипты могут реагировать на сон, выдавать Отдых и менять комфорт.

| Minecraft | Загрузчики с поддержкой KubeJS |
|-----------|--------------------------------|
| 1.20.1    | Forge, Fabric                  |
| 1.21.1    | NeoForge                       |

Все события серверные, поэтому скрипты кладут в `kubejs/server_scripts/`.

## Функции

Функции лежат в глобальном объекте `MidnightThoughts`.

| Функция                          | Возвращает | Что делает                                        |
|----------------------------------|------------|---------------------------------------------------|
| `grantWellRested(player, level)` |            | Выдаёт [Отдых](./well-rested.md) уровня от 1 до 5 |
| `grantMvp(player)`               |            | Выдаёт вариант для MVP                            |
| `clearWellRested(player)`        |            | Снимает эффект                                    |
| `hasWellRested(player)`          | `boolean`  | Активен ли эффект                                 |
| `getLevel(player)`               | `int`      | Уровень эффекта, `0` без него                     |
| `getComfort(player)`             | `int`      | [Комфорт](./comfort-system.md) вокруг игрока      |

```js
ItemEvents.rightClicked('minecraft:clock', event => {
    const player = event.player
    player.tell('Comfort: ' + MidnightThoughts.getComfort(player))
    player.tell('Well Rested: ' + MidnightThoughts.getLevel(player))
})
```

## События

События находятся в группе `MidnightThoughtsEvents`.

| Событие               | Когда срабатывает                                                                      | Методы                                                                   |
|-----------------------|----------------------------------------------------------------------------------------|--------------------------------------------------------------------------|
| `comfortCalculated`   | Комфорт измерен                                                                        | `getPlayer()`, `getLevel()`, `setLevel(level)`                           |
| `sleepBlocked`        | Место слишком неуютное для сна                                                         | `getPlayer()`, `getComfortLevel()`, `isBlocked()`, `setBlocked(blocked)` |
| `nightmare`           | Игрок уснул, и ему снится кошмар                                                       | `getPlayer()`, `getComfortLevel()`                                       |
| `wellRestedApplied`   | Отдых выдан после сна, командой или скриптом                                           | `getPlayer()`, `getLevel()`, `isMvp()`, `getDurationTicks()`             |
| `wellRestedExpired`   | Отдых закончился или был снят. Если эффект заменила новая ночь, событие не срабатывает | `getPlayer()`                                                            |
| `mvpDetermined`       | Выбран MVP                                                                             | `getMvp()`                                                               |
| `recordBroken`        | Побит личный рекорд                                                                    | `getPlayer()`, `getStat()`, `getValue()`                                 |
| `achievementUnlocked` | Получено своё достижение                                                               | `getPlayer()`, `getId()`                                                 |
| `nightCompleted`      | Ночь для игрока закончилась, все награды выданы                                        | `getPlayer()` и [итоги ночи](#итоги-ночи)                                |

### Изменение комфорта

Уровень, заданный в `comfortCalculated`, действует везде: на уровень Отдыха, кошмары и запрет сна.

```js
MidnightThoughtsEvents.comfortCalculated(event => {
    const player = event.getPlayer()
    if (!player.level.isOverworld()) {
        event.setLevel(-5)
    }
})
```

Результат хранится 5 секунд для каждой пары игрока и кровати, поэтому событие не срабатывает каждый тик.

Подсказка комфорта и `/midnightthoughts comfort` показывают уровень до изменений от скриптов.

### Разрешить сон в плохом месте

```js
MidnightThoughtsEvents.sleepBlocked(event => {
    if (event.getPlayer().isCreative()) {
        event.setBlocked(false)
    }
})
```

### Объявить MVP

```js
MidnightThoughtsEvents.mvpDetermined(event => {
    const mvp = event.getMvp()
    mvp.server.tell(mvp.username + ' is the MVP of the night')
})
```

### Итоги ночи

У `nightCompleted` есть метод для каждого итога.

| Метод                  | Значение                                      |
|------------------------|-----------------------------------------------|
| `getBlocksDestroyed()` | Добытые блоки                                 |
| `getDistanceWalked()`  | Расстояние в сантиметрах                      |
| `getMobsKilled()`      | Убитые мобы                                   |
| `getDeaths()`          | Смерти                                        |
| `getJumps()`           | Прыжки                                        |
| `getDamageDealt()`     | Нанесённый урон в десятых долях очка здоровья |
| `getComfort()`         | Комфорт этой ночи                             |
| `getWellRestedLevel()` | Уровень выданного Отдыха, `0` если его нет    |
| `isMvp()`              | Стал ли игрок MVP                             |
| `isNightmare()`        | Снился ли игроку кошмар                       |
| `getExperience()`      | Опыт за день                                  |

```js
MidnightThoughtsEvents.nightCompleted(event => {
    if (event.isNightmare()) {
        event.getPlayer().potionEffects.add('minecraft:weakness', 20 * 60)
    }
})
```

В `recordBroken` показатель это `distance`, `blocks` или `mobs`, расстояние тоже в сантиметрах.
