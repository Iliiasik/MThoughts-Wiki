Other mods can listen to nine events in the package `mt.api.event`. All of them fire on the server.

- On Forge and NeoForge they are event bus classes named `...Event`.
- On Fabric they are callbacks named `...Callback` with a static `EVENT` field.

## Events

| Event                 | When it fires                                                                             | Data                                                            |
|-----------------------|-------------------------------------------------------------------------------------------|-----------------------------------------------------------------|
| `ComfortCalculated`   | Comfort was measured                                                                      | player, level. The level can be changed                         |
| `SleepBlocked`        | A place is too uncomfortable to sleep in                                                  | player, comfort level, blocked. The block can be lifted         |
| `Nightmare`           | A player fell asleep and has a nightmare                                                  | player, comfort level                                           |
| `WellRestedApplied`   | Well Rested was given                                                                     | player, level, whether this is the MVP variant, length in ticks |
| `WellRestedExpired`   | Well Rested ran out or was removed. A new night that replaces the effect does not fire it | player                                                          |
| `MvpDetermined`       | The MVP was chosen                                                                        | player                                                          |
| `RecordBroken`        | A personal record was beaten                                                              | player, `distance`, `blocks` or `mobs`, the new value           |
| `AchievementUnlocked` | A custom achievement was received                                                         | player, id                                                      |
| `NightCompleted`      | The night is over for a player and all rewards were given                                 | player, `NightResult`                                           |

## Listening

::::tabs{sync="loader"}
:::tab{label="NeoForge"}
The listener is a static method in a class with `@EventBusSubscriber`.

```java
@SubscribeEvent
public static void onWellRested(WellRestedAppliedEvent event) {
    ServerPlayer player = event.getPlayer();
    int level = event.getLevel();
}
```
:::

:::tab{label="Forge"}
The listener is a static method in a class with `@Mod.EventBusSubscriber`.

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

## Changing comfort

The level left after all listeners is the one the mod uses for Well Rested, nightmares and the sleep block.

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
Each listener receives the result of the previous one and returns its own.

```java
ComfortCalculatedCallback.EVENT.register((player, level) ->
        player.level().dimension() == Level.NETHER ? -5 : level);
```
:::
::::

The result is kept for 5 seconds for each player and bed, so the event does not fire on every tick.

The comfort tooltip and `/midnightthoughts comfort` show the level before listeners change it.

## Lifting the sleep block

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

`mt.common.NightResult` is a record with the results of one player's night.

| Component         | Type      | Value                                             |
|-------------------|-----------|---------------------------------------------------|
| `blocksDestroyed` | `int`     | Blocks mined                                      |
| `distanceWalked`  | `int`     | Distance in centimetres                           |
| `mobsKilled`      | `int`     | Mobs killed                                       |
| `deaths`          | `int`     | Deaths                                            |
| `jumps`           | `int`     | Jumps                                             |
| `damageDealt`     | `int`     | Damage dealt, in tenths of a health point         |
| `comfort`         | `int`     | Comfort of the night                              |
| `wellRestedLevel` | `int`     | Level of Well Rested that was given, `0` for none |
| `mvp`             | `boolean` | Whether the player is the MVP                     |
| `nightmare`       | `boolean` | Whether the player had a nightmare                |
| `experience`      | `int`     | Experience for the day                            |

## Without code

Blocks can be added to comfort with a [data pack](./comfort-system.md#adding-blocks), and the same events are available in [KubeJS](./kubejs.md) scripts.
