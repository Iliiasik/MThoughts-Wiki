Інші моди можуть підписатися на дев'ять подій із пакета `mt.api.event`. Усі вони спрацьовують на сервері.

- На Forge і NeoForge це класи шини подій з іменами `...Event`.
- На Fabric це колбеки з іменами `...Callback` і статичним полем `EVENT`.

## Події

| Подія                 | Коли спрацьовує                                                                         | Дані                                                       |
|-----------------------|-----------------------------------------------------------------------------------------|------------------------------------------------------------|
| `ComfortCalculated`   | Комфорт виміряно                                                                        | гравець, рівень. Рівень можна змінити                      |
| `SleepBlocked`        | Місце надто незатишне для сну                                                           | гравець, рівень комфорту, заборона. Заборону можна зняти   |
| `Nightmare`           | Гравець заснув, і йому сниться жахіття                                                  | гравець, рівень комфорту                                   |
| `WellRestedApplied`   | Видано Відпочинок                                                                       | гравець, рівень, варіант для MVP чи ні, тривалість у тіках |
| `WellRestedExpired`   | Відпочинок закінчився або був знятий. Якщо ефект замінила нова ніч, подія не спрацьовує | гравець                                                    |
| `MvpDetermined`       | Обрано MVP                                                                              | гравець                                                    |
| `RecordBroken`        | Побито особистий рекорд                                                                 | гравець, `distance`, `blocks` або `mobs`, нове значення    |
| `AchievementUnlocked` | Отримано своє досягнення                                                                | гравець, id                                                |
| `NightCompleted`      | Ніч для гравця закінчилася, усі нагороди видано                                         | гравець, `NightResult`                                     |

## Підписка

::::tabs{sync="loader"}
:::tab{label="NeoForge"}
Слухач це статичний метод у класі з анотацією `@EventBusSubscriber`.

```java
@SubscribeEvent
public static void onWellRested(WellRestedAppliedEvent event) {
    ServerPlayer player = event.getPlayer();
    int level = event.getLevel();
}
```
:::

:::tab{label="Forge"}
Слухач це статичний метод у класі з анотацією `@Mod.EventBusSubscriber`.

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

## Зміна комфорту

Рівень, який лишився після всіх слухачів, мод використовує для Відпочинку, жахіть і заборони сну.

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
Кожен слухач отримує результат попереднього й повертає свій.

```java
ComfortCalculatedCallback.EVENT.register((player, level) ->
        player.level().dimension() == Level.NETHER ? -5 : level);
```
:::
::::

Результат зберігається 5 секунд для кожної пари гравця й ліжка, тому подія не спрацьовує кожного тіку.

Підказка комфорту й `/midnightthoughts comfort` показують рівень до змін від слухачів.

## Зняття заборони сну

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

`mt.common.NightResult` це record із підсумками ночі одного гравця.

| Компонент         | Тип       | Значення                                         |
|-------------------|-----------|--------------------------------------------------|
| `blocksDestroyed` | `int`     | Видобуті блоки                                   |
| `distanceWalked`  | `int`     | Відстань у сантиметрах                           |
| `mobsKilled`      | `int`     | Убиті моби                                       |
| `deaths`          | `int`     | Смерті                                           |
| `jumps`           | `int`     | Стрибки                                          |
| `damageDealt`     | `int`     | Завдана шкода в десятих частках очка здоров'я    |
| `comfort`         | `int`     | Комфорт цієї ночі                                |
| `wellRestedLevel` | `int`     | Рівень виданого Відпочинку, `0`, якщо його немає |
| `mvp`             | `boolean` | Чи став гравець MVP                              |
| `nightmare`       | `boolean` | Чи снилося гравцеві жахіття                      |
| `experience`      | `int`     | Досвід за день                                   |

## Без коду

Блоки можна додати до комфорту [датапаком](./comfort-system.md#додавання-блоків), а ті самі події доступні у скриптах [KubeJS](./kubejs.md).
