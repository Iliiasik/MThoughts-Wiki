Другие моды могут подписаться на девять событий из пакета `mt.api.event`. Все они срабатывают на сервере.

- На Forge и NeoForge это классы шины событий с именами `...Event`.
- На Fabric это колбэки с именами `...Callback` и статическим полем `EVENT`.

## События

| Событие               | Когда срабатывает                                                                      | Данные                                                        |
|-----------------------|----------------------------------------------------------------------------------------|---------------------------------------------------------------|
| `ComfortCalculated`   | Комфорт измерен                                                                        | игрок, уровень. Уровень можно изменить                        |
| `SleepBlocked`        | Место слишком неуютное для сна                                                         | игрок, уровень комфорта, запрет. Запрет можно снять           |
| `Nightmare`           | Игрок уснул, и ему снится кошмар                                                       | игрок, уровень комфорта                                       |
| `WellRestedApplied`   | Выдан Отдых                                                                            | игрок, уровень, вариант для MVP или нет, длительность в тиках |
| `WellRestedExpired`   | Отдых закончился или был снят. Если эффект заменила новая ночь, событие не срабатывает | игрок                                                         |
| `MvpDetermined`       | Выбран MVP                                                                             | игрок                                                         |
| `RecordBroken`        | Побит личный рекорд                                                                    | игрок, `distance`, `blocks` или `mobs`, новое значение        |
| `AchievementUnlocked` | Получено своё достижение                                                               | игрок, id                                                     |
| `NightCompleted`      | Ночь для игрока закончилась, все награды выданы                                        | игрок, `NightResult`                                          |

## Подписка

::::tabs{sync="loader"}
:::tab{label="NeoForge"}
Слушатель это статический метод в классе с аннотацией `@EventBusSubscriber`.

```java
@SubscribeEvent
public static void onWellRested(WellRestedAppliedEvent event) {
    ServerPlayer player = event.getPlayer();
    int level = event.getLevel();
}
```
:::

:::tab{label="Forge"}
Слушатель это статический метод в классе с аннотацией `@Mod.EventBusSubscriber`.

```java
@SubscribeEvent
public static void onWellRested(WellRestedAppliedEvent event) {
    ServerPlayer player = event.getPlayer();
    int level = event.getLevel();
}
```
:::

:::tab{label="Fabric"}
```java
WellRestedAppliedCallback.EVENT.register((player, level, mvp, durationTicks) -> {
});
```
:::
::::

## Изменение комфорта

Уровень, который остался после всех слушателей, мод использует для Отдыха, кошмаров и запрета сна.

::::tabs{sync="loader"}
:::tab{label="NeoForge"}
```java
@SubscribeEvent
public static void onComfort(ComfortCalculatedEvent event) {
    Level world = event.getPlayer().level();
    if (world.dimension() == Level.NETHER) event.setLevel(-5);
}
```
:::

:::tab{label="Forge"}
```java
@SubscribeEvent
public static void onComfort(ComfortCalculatedEvent event) {
    Level world = event.getPlayer().level();
    if (world.dimension() == Level.NETHER) event.setLevel(-5);
}
```
:::

:::tab{label="Fabric"}
Каждый слушатель получает результат предыдущего и возвращает свой.

```java
ComfortCalculatedCallback.EVENT.register((player, level) ->
        player.level().dimension() == Level.NETHER ? -5 : level);
```
:::
::::

Результат хранится 5 секунд для каждой пары игрока и кровати, поэтому событие не срабатывает каждый тик.

Подсказка комфорта и `/midnightthoughts comfort` показывают уровень до изменений от слушателей.

## Снятие запрета сна

::::tabs{sync="loader"}
:::tab{label="NeoForge"}
```java
@SubscribeEvent
public static void onSleepBlocked(SleepBlockedEvent event) {
    if (event.getPlayer().isCreative()) event.setBlocked(false);
}
```
:::

:::tab{label="Forge"}
```java
@SubscribeEvent
public static void onSleepBlocked(SleepBlockedEvent event) {
    if (event.getPlayer().isCreative()) event.setBlocked(false);
}
```
:::

:::tab{label="Fabric"}
```java
SleepBlockedCallback.EVENT.register((player, comfortLevel, blocked) ->
        blocked && !player.isCreative());
```
:::
::::

## NightResult

`mt.common.NightResult` это record с итогами ночи одного игрока.

| Компонент         | Тип       | Значение                                      |
|-------------------|-----------|-----------------------------------------------|
| `blocksDestroyed` | `int`     | Добытые блоки                                 |
| `distanceWalked`  | `int`     | Расстояние в сантиметрах                      |
| `mobsKilled`      | `int`     | Убитые мобы                                   |
| `deaths`          | `int`     | Смерти                                        |
| `jumps`           | `int`     | Прыжки                                        |
| `damageDealt`     | `int`     | Нанесённый урон в десятых долях очка здоровья |
| `comfort`         | `int`     | Комфорт этой ночи                             |
| `wellRestedLevel` | `int`     | Уровень выданного Отдыха, `0` если его нет    |
| `mvp`             | `boolean` | Стал ли игрок MVP                             |
| `nightmare`       | `boolean` | Снился ли игроку кошмар                       |
| `experience`      | `int`     | Опыт за день                                  |

## Без кода

Блоки можно добавить в комфорт [датапаком](./comfort-system.md#добавление-блоков), а те же события доступны в скриптах [KubeJS](./kubejs.md).
