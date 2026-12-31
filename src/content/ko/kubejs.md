[KubeJS](https://modrinth.com/mod/kubejs)가 있으면 서버 스크립트로 수면에 반응하고, 충분한 휴식을 주고, 안락함을 바꿀 수 있습니다.

| Minecraft | KubeJS를 지원하는 로더 |
|-----------|------------------------|
| 1.20.1    | Forge, Fabric          |
| 1.21.1    | NeoForge               |

모든 이벤트가 서버 이벤트이므로 스크립트는 `kubejs/server_scripts/`에 넣습니다.

## 함수

함수는 전역 객체 `MidnightThoughts`에 있습니다.

| 함수                             | 반환값    | 하는 일                                        |
|----------------------------------|-----------|------------------------------------------------|
| `grantWellRested(player, level)` |           | 1~5단계의 [충분한 휴식](./well-rested.md)을 줌 |
| `grantMvp(player)`               |           | MVP용 효과를 줌                                |
| `clearWellRested(player)`        |           | 효과를 없앰                                    |
| `hasWellRested(player)`          | `boolean` | 효과가 활성 상태인지 여부                      |
| `getLevel(player)`               | `int`     | 효과의 단계. 없으면 `0`                        |
| `getComfort(player)`             | `int`     | 플레이어 주변의 [안락함](./comfort-system.md)  |

```js
ItemEvents.rightClicked('minecraft:clock', event => {
    const player = event.player
    player.tell('Comfort: ' + MidnightThoughts.getComfort(player))
    player.tell('Well Rested: ' + MidnightThoughts.getLevel(player))
})
```

## 이벤트

이벤트는 `MidnightThoughtsEvents` 그룹에 있습니다.

| 이벤트                | 발생하는 때                                                           | 메서드                                                                   |
|-----------------------|-----------------------------------------------------------------------|--------------------------------------------------------------------------|
| `comfortCalculated`   | 안락함을 측정함                                                       | `getPlayer()`, `getLevel()`, `setLevel(level)`                           |
| `sleepBlocked`        | 장소가 너무 불편해서 잘 수 없음                                       | `getPlayer()`, `getComfortLevel()`, `isBlocked()`, `setBlocked(blocked)` |
| `nightmare`           | 플레이어가 잠들어 악몽을 꾸고 있음                                    | `getPlayer()`, `getComfortLevel()`                                       |
| `wellRestedApplied`   | 잠을 잔 뒤나 명령어, 스크립트로 충분한 휴식을 줌                      | `getPlayer()`, `getLevel()`, `isMvp()`, `getDurationTicks()`             |
| `wellRestedExpired`   | 충분한 휴식이 끝났거나 제거됨. 새 밤의 효과로 바뀔 때는 발생하지 않음 | `getPlayer()`                                                            |
| `mvpDetermined`       | MVP가 정해짐                                                          | `getMvp()`                                                               |
| `recordBroken`        | 개인 기록을 깸                                                        | `getPlayer()`, `getStat()`, `getValue()`                                 |
| `achievementUnlocked` | 사용자 업적을 받음                                                    | `getPlayer()`, `getId()`                                                 |
| `nightCompleted`      | 플레이어의 밤이 끝나고 모든 보상을 줌                                 | `getPlayer()`와 [밤의 결과](#밤의-결과)                                  |

### 안락함 바꾸기

`comfortCalculated`에서 정한 단계는 충분한 휴식의 단계, 악몽, 수면 금지에 모두 쓰입니다.

```js
MidnightThoughtsEvents.comfortCalculated(event => {
    const player = event.getPlayer()
    if (!player.level.isOverworld()) {
        event.setLevel(-5)
    }
})
```

결과는 플레이어와 침대마다 5초 동안 보관하므로 이벤트가 매 틱 발생하지는 않습니다.

안락함 툴팁과 `/midnightthoughts comfort`는 스크립트가 바꾸기 전의 단계를 보여 줍니다.

### 나쁜 장소에서도 자게 하기

```js
MidnightThoughtsEvents.sleepBlocked(event => {
    if (event.getPlayer().isCreative()) {
        event.setBlocked(false)
    }
})
```

### MVP 알리기

```js
MidnightThoughtsEvents.mvpDetermined(event => {
    const mvp = event.getMvp()
    mvp.server.tell(mvp.username + ' is the MVP of the night')
})
```

### 밤의 결과

`nightCompleted`에는 결과마다 메서드가 있습니다.

| 메서드                 | 값                                  |
|------------------------|-------------------------------------|
| `getBlocksDestroyed()` | 채굴한 블록                         |
| `getDistanceWalked()`  | 센티미터 단위 거리                  |
| `getMobsKilled()`      | 처치한 몹                           |
| `getDeaths()`          | 사망 횟수                           |
| `getJumps()`           | 점프 횟수                           |
| `getDamageDealt()`     | 준 피해. 체력 1점의 10분의 1 단위   |
| `getComfort()`         | 그날 밤의 안락함                    |
| `getWellRestedLevel()` | 받은 충분한 휴식의 단계. 없으면 `0` |
| `isMvp()`              | 플레이어가 MVP인지 여부             |
| `isNightmare()`        | 플레이어가 악몽을 꾸었는지 여부     |
| `getExperience()`      | 하루 경험치                         |

```js
MidnightThoughtsEvents.nightCompleted(event => {
    if (event.isNightmare()) {
        event.getPlayer().potionEffects.add('minecraft:weakness', 20 * 60)
    }
})
```

`recordBroken`의 통계는 `distance`, `blocks`, `mobs` 중 하나이고, 거리는 여기서도 센티미터입니다.
