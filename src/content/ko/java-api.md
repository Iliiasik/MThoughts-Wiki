다른 모드는 `mt.api.event` 패키지의 아홉 가지 이벤트를 받을 수 있습니다. 모두 서버에서 발생합니다.

- Forge와 NeoForge에서는 `...Event`라는 이름의 이벤트 버스 클래스입니다.
- Fabric에서는 정적 필드 `EVENT`가 있는 `...Callback`이라는 이름의 콜백입니다.

## 이벤트

| 이벤트                | 발생하는 때                                                           | 데이터                                                  |
|-----------------------|-----------------------------------------------------------------------|---------------------------------------------------------|
| `ComfortCalculated`   | 안락함을 측정함                                                       | 플레이어, 단계. 단계는 바꿀 수 있음                     |
| `SleepBlocked`        | 장소가 너무 불편해서 잘 수 없음                                       | 플레이어, 안락함 단계, 금지 여부. 금지는 해제할 수 있음 |
| `Nightmare`           | 플레이어가 잠들어 악몽을 꾸고 있음                                    | 플레이어, 안락함 단계                                   |
| `WellRestedApplied`   | 충분한 휴식을 줌                                                      | 플레이어, 단계, MVP용인지 여부, 틱 단위 길이            |
| `WellRestedExpired`   | 충분한 휴식이 끝났거나 제거됨. 새 밤의 효과로 바뀔 때는 발생하지 않음 | 플레이어                                                |
| `MvpDetermined`       | MVP가 정해짐                                                          | 플레이어                                                |
| `RecordBroken`        | 개인 기록을 깸                                                        | 플레이어, `distance`, `blocks`, `mobs` 중 하나, 새 값   |
| `AchievementUnlocked` | 사용자 업적을 받음                                                    | 플레이어, id                                            |
| `NightCompleted`      | 플레이어의 밤이 끝나고 모든 보상을 줌                                 | 플레이어, `NightResult`                                 |

## 이벤트 받기

::::tabs{sync="loader"}
:::tab{label="NeoForge"}
리스너는 `@EventBusSubscriber`가 붙은 클래스의 정적 메서드입니다.

```java
@SubscribeEvent
public static void onWellRested(WellRestedAppliedEvent event) {
    ServerPlayer player = event.getPlayer();
    int level = event.getLevel();
}
```
:::

:::tab{label="Forge"}
리스너는 `@Mod.EventBusSubscriber`가 붙은 클래스의 정적 메서드입니다.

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

## 안락함 바꾸기

모든 리스너를 거친 뒤의 단계를 충분한 휴식, 악몽, 수면 금지에 사용합니다.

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
각 리스너는 이전 리스너의 결과를 받아 자신의 결과를 돌려줍니다.

```java
ComfortCalculatedCallback.EVENT.register((player, level) ->
        player.level().dimension() == Level.NETHER ? -5 : level);
```
:::
::::

결과는 플레이어와 침대마다 5초 동안 보관하므로 이벤트가 매 틱 발생하지는 않습니다.

안락함 툴팁과 `/midnightthoughts comfort`는 리스너가 바꾸기 전의 단계를 보여 줍니다.

## 수면 금지 해제하기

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

`mt.common.NightResult`는 한 플레이어의 밤 결과를 담은 record입니다.

| 구성 요소         | 종류      | 값                                  |
|-------------------|-----------|-------------------------------------|
| `blocksDestroyed` | `int`     | 채굴한 블록                         |
| `distanceWalked`  | `int`     | 센티미터 단위 거리                  |
| `mobsKilled`      | `int`     | 처치한 몹                           |
| `deaths`          | `int`     | 사망 횟수                           |
| `jumps`           | `int`     | 점프 횟수                           |
| `damageDealt`     | `int`     | 준 피해. 체력 1점의 10분의 1 단위   |
| `comfort`         | `int`     | 그날 밤의 안락함                    |
| `wellRestedLevel` | `int`     | 받은 충분한 휴식의 단계. 없으면 `0` |
| `mvp`             | `boolean` | 플레이어가 MVP인지 여부             |
| `nightmare`       | `boolean` | 플레이어가 악몽을 꾸었는지 여부     |
| `experience`      | `int`     | 하루 경험치                         |

## 코드 없이

블록은 [데이터 팩](./comfort-system.md#블록-추가하기)으로 안락함에 추가할 수 있고, 같은 이벤트를 [KubeJS](./kubejs.md) 스크립트에서도 쓸 수 있습니다.
