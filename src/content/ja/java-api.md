他のMODは、パッケージ`mt.api.event`にある9つのイベントを受け取れます。どれもサーバー側で発生します。

- ForgeとNeoForgeでは、`...Event`という名前のイベントバス用クラスです。
- Fabricでは、`...Callback`という名前のコールバックで、静的フィールド`EVENT`を持ちます。

## イベント

| イベント              | 発生するとき                                                                 | データ                                                       |
|-----------------------|------------------------------------------------------------------------------|--------------------------------------------------------------|
| `ComfortCalculated`   | 快適さが測定された                                                           | プレイヤー、レベル。レベルは変更できる                       |
| `SleepBlocked`        | 快適さが足りず、その場所で眠れない                                           | プレイヤー、快適さのレベル、禁止の有無。禁止は解除できる     |
| `Nightmare`           | プレイヤーが眠って悪夢を見ている                                             | プレイヤー、快適さのレベル                                   |
| `WellRestedApplied`   | 休息が付与された                                                             | プレイヤー、レベル、MVP版かどうか、ティック単位の長さ        |
| `WellRestedExpired`   | 休息が切れた、または取り除かれた。新しい夜の効果で置き換わる場合は発生しない | プレイヤー                                                   |
| `MvpDetermined`       | MVPが選ばれた                                                                | プレイヤー                                                   |
| `RecordBroken`        | 個人記録が更新された                                                         | プレイヤー、`distance`、`blocks`、`mobs`のいずれか、新しい値 |
| `AchievementUnlocked` | 自作実績を獲得した                                                           | プレイヤー、ID                                               |
| `NightCompleted`      | プレイヤーの夜が終わり、報酬がすべて渡された                                 | プレイヤー、`NightResult`                                    |

## イベントの受け取り

::::tabs{sync="loader"}
:::tab{label="NeoForge"}
リスナーは、`@EventBusSubscriber`を付けたクラスの静的メソッドです。

```java
@SubscribeEvent
public static void onWellRested(WellRestedAppliedEvent event) {
    ServerPlayer player = event.getPlayer();
    int level = event.getLevel();
}
```
:::

:::tab{label="Forge"}
リスナーは、`@Mod.EventBusSubscriber`を付けたクラスの静的メソッドです。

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

## 快適さの変更

すべてのリスナーを通った後のレベルが、休息、悪夢、睡眠の禁止に使われます。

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
各リスナーは前のリスナーの結果を受け取り、自分の結果を返します。

```java
ComfortCalculatedCallback.EVENT.register((player, level) ->
        player.level().dimension() == Level.NETHER ? -5 : level);
```
:::
::::

結果はプレイヤーとベッドの組ごとに5秒間保持されるため、イベントは毎ティックは発生しません。

快適さのツールチップと`/midnightthoughts comfort`は、リスナーが変更する前のレベルを表示します。

## 睡眠の禁止を解除する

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

`mt.common.NightResult`は、1人のプレイヤーの夜の結果をまとめたrecordです。

| 要素              | 種類      | 値                                         |
|-------------------|-----------|--------------------------------------------|
| `blocksDestroyed` | `int`     | 採掘したブロック                           |
| `distanceWalked`  | `int`     | センチメートル単位の距離                   |
| `mobsKilled`      | `int`     | 倒したモブ                                 |
| `deaths`          | `int`     | 死亡回数                                   |
| `jumps`           | `int`     | ジャンプ回数                               |
| `damageDealt`     | `int`     | 与えたダメージ。体力1ポイントの10分の1単位 |
| `comfort`         | `int`     | その夜の快適さ                             |
| `wellRestedLevel` | `int`     | 付与された休息のレベル。なければ`0`        |
| `mvp`             | `boolean` | プレイヤーがMVPかどうか                    |
| `nightmare`       | `boolean` | プレイヤーが悪夢を見たかどうか             |
| `experience`      | `int`     | 一日の経験値                               |

## コードを使わない方法

ブロックは[データパック](./comfort-system.md#ブロックの追加)で快適さに追加できます。同じイベントは[KubeJS](./kubejs.md)のスクリプトでも使えます。
