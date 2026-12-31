其他模组可以监听 `mt.api.event` 包中的九个事件。它们都在服务器端触发。

- 在 Forge 和 NeoForge 上，它们是名为 `...Event` 的事件总线类。
- 在 Fabric 上，它们是名为 `...Callback` 的回调，带有静态字段 `EVENT`。

## 事件

| 事件                  | 触发时机                                         | 数据                                           |
|-----------------------|--------------------------------------------------|------------------------------------------------|
| `ComfortCalculated`   | 测量了舒适度                                     | 玩家、等级。等级可以修改                       |
| `SleepBlocked`        | 某个地方太不舒适，无法睡觉                       | 玩家、舒适度等级、是否禁止。可以解除禁止       |
| `Nightmare`           | 玩家睡着并做了噩梦                               | 玩家、舒适度等级                               |
| `WellRestedApplied`   | 给予了充分休息                                   | 玩家、等级、是否为 MVP 版本、以刻为单位的时长  |
| `WellRestedExpired`   | 充分休息结束或被移除。新的夜晚替换效果时不会触发 | 玩家                                           |
| `MvpDetermined`       | 选出了 MVP                                       | 玩家                                           |
| `RecordBroken`        | 打破了个人纪录                                   | 玩家，`distance`、`blocks` 或 `mobs`，新的数值 |
| `AchievementUnlocked` | 获得了自定义成就                                 | 玩家、ID                                       |
| `NightCompleted`      | 玩家的夜晚结束，所有奖励已发放                   | 玩家、`NightResult`                            |

## 监听事件

::::tabs{sync="loader"}
:::tab{label="NeoForge"}
监听器是带有 `@EventBusSubscriber` 的类中的静态方法。

```java
@SubscribeEvent
public static void onWellRested(WellRestedAppliedEvent event) {
    ServerPlayer player = event.getPlayer();
    int level = event.getLevel();
}
```
:::

:::tab{label="Forge"}
监听器是带有 `@Mod.EventBusSubscriber` 的类中的静态方法。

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

## 修改舒适度

经过所有监听器后留下的等级，会用于充分休息、噩梦和禁止睡觉的判断。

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
每个监听器收到上一个监听器的结果，并返回自己的结果。

```java
ComfortCalculatedCallback.EVENT.register((player, level) ->
        player.level().dimension() == Level.NETHER ? -5 : level);
```
:::
::::

每位玩家与每张床的结果会保留 5 秒，因此事件不会每刻都触发。

舒适度提示和 `/midnightthoughts comfort` 显示的是监听器修改之前的等级。

## 解除睡觉限制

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

`mt.common.NightResult` 是一个 record，保存一名玩家当晚的结果。

| 组成部分          | 类型      | 数值                                 |
|-------------------|-----------|--------------------------------------|
| `blocksDestroyed` | `int`     | 挖掘的方块                           |
| `distanceWalked`  | `int`     | 以厘米为单位的距离                   |
| `mobsKilled`      | `int`     | 击杀的生物                           |
| `deaths`          | `int`     | 死亡次数                             |
| `jumps`           | `int`     | 跳跃次数                             |
| `damageDealt`     | `int`     | 造成的伤害，以十分之一点生命值为单位 |
| `comfort`         | `int`     | 当晚的舒适度                         |
| `wellRestedLevel` | `int`     | 获得的充分休息等级，没有则为 `0`     |
| `mvp`             | `boolean` | 玩家是否为 MVP                       |
| `nightmare`       | `boolean` | 玩家是否做了噩梦                     |
| `experience`      | `int`     | 每日经验                             |

## 不写代码

可以用[数据包](./comfort-system.md#添加方块)把方块加入舒适度，同样的事件也能在 [KubeJS](./kubejs.md) 脚本中使用。
