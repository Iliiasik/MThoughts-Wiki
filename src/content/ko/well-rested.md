안락한 곳에서 밤을 보내면 충분한 휴식과 함께 깨어납니다. 이동 속도, 피해, 공격 속도, 채굴 속도, 최대 체력이 오르고 체력이 천천히 회복됩니다.

효과의 단계는 플레이어가 누웠을 때 측정한 [안락함](./comfort-system.md)과 같은 1~5입니다. [MVP](./player-statistics.md#mvp)는 안락함과 상관없이 5단계를 받고, 길이는 따로 정해진 21분입니다.

효과는 체력이 가득 찬 상태로 시작합니다. 차원을 옮기거나 서버에서 나갔다 돌아와도 유지되고, 사망하면 사라집니다.

## 구간

효과는 길이가 같은 세 구간을 거치며 구간마다 약해집니다. 재생은 구간에 따라 달라지지 않고, 기본값에서는 최대 체력도 마찬가지입니다.

::well-rested-levels

## 새로운 밤

새로운 밤이 지나면 단계가 더 낮더라도 진행 중인 효과를 대체합니다. 5단계 플레이어가 안락함 1인 곳에서 자면 1단계로 깨어납니다.

안락함이 0 이하인 밤이 지나면 진행 중인 효과는 그대로 남습니다.

## HUD

HUD는 단계를 숫자로, 남은 시간을 구간 표시가 있는 막대로 보여 줍니다. MVP에는 별도의 아이콘이 있습니다.

왼쪽 아래 구석, 오른쪽 아래 구석, 허기 막대 위 중 한 곳에 있습니다. 허기 막대 위에서는 공기 방울이 위로 올라가 자리를 내줍니다. 스타일은 두 가지입니다.

::well-rested-hud

## 재생

효과는 5초마다 최대 체력의 일부를 회복합니다.

```text no-copy
health = maximum health × regeneration bonus × 0.5
```

5단계에서는 최대 체력이 30이고 재생 보너스가 0.05이므로 한 번에 0.75씩 회복합니다.

## 옵션

::options{section="wellRested"}

::options{section="ui" only="wellRestedHudPosition wellRestedHudStyle hideWellRestedHud"}

## 설정의 단계

단계는 [설정 메뉴](./config.md#설정-메뉴)의 “편집기”와 “충분한 휴식” 아래에서, 또는 파일의 `wellRested` 섹션에 있는 `level1`부터 `level5`까지에서 편집합니다.

::shot{name="menu-well-rested" alt="설정 메뉴의 충분한 휴식 편집기"}

| 편집기에서     | 파일에서          | 값                           |
|----------------|-------------------|------------------------------|
| 지속 시간(분)  | `durationMinutes` | 1~1440. 효과 전체의 길이     |
| 재생 보너스(%) | `regenBonus`      | 0.0~1.0. [재생](#재생) 참고  |
| 속성           | `attributes`      | [속성 보너스](#속성) 목록    |
| 효과           | `effects`         | [물약 효과](#물약-효과) 목록 |

설정을 바꾸면 진행 중인 효과에 새 길이와 재생이 바로 적용됩니다. 새 속성과 물약 효과는 다음 구간부터 적용됩니다.

### 속성

편집기는 이름과 id로 속성을 추천합니다.

::shot{name="menu-attribute-list" alt="충분한 휴식 편집기의 속성 추천"}

```json
{
  "id": "minecraft:generic.movement_speed",
  "operation": "add_multiplied_base",
  "phase1": 0.25,
  "phase2": 0.15,
  "phase3": 0.08
}
```

- `id`에는 다른 모드의 속성을 포함해 게임의 어떤 속성이든 쓸 수 있습니다.
- `operation`은 값을 적용하는 방식을 정합니다.
- `phase1`, `phase2`, `phase3`은 각 구간의 값입니다.

목록에 같은 속성이 두 번 있으면 첫 번째 항목을 사용합니다.

| 파일에서               | 편집기에서  | 하는 일                                                                 | 값           |
|------------------------|-------------|-------------------------------------------------------------------------|--------------|
| `add_value`            | 고정 보너스 | 숫자를 그대로 더함. 공격 피해에 `1.5`를 쓰면 공격마다 피해가 1.5 늘어남 | -10000~10000 |
| `add_multiplied_base`  | 기본값의 %  | 기본값의 일부를 더함. 이동 속도에 `0.25`를 쓰면 25% 빨라짐              | -100~100     |
| `add_multiplied_total` | 전체값의 %  | 다른 모든 보정이 끝난 뒤 값을 곱함. `0.1`이면 결과가 10% 커짐           | -100~100     |

1.20.1의 이름인 `addition`, `multiply_base`, `multiply_total`은 모든 버전에서 쓸 수 있습니다.

속성 id는 Minecraft 버전에 따라 다릅니다.

::::tabs{sync="version"}
:::tab{label="1.21.1"}

| 속성      | ID                                   |
|-----------|--------------------------------------|
| 이동 속도 | `minecraft:generic.movement_speed`   |
| 공격 피해 | `minecraft:generic.attack_damage`    |
| 공격 속도 | `minecraft:generic.attack_speed`     |
| 채굴 속도 | `minecraft:player.block_break_speed` |
| 최대 체력 | `minecraft:generic.max_health`       |

:::

:::tab{label="1.20.1"}

| 속성      | ID                                 |
|-----------|------------------------------------|
| 이동 속도 | `minecraft:generic.movement_speed` |
| 공격 피해 | `minecraft:generic.attack_damage`  |
| 공격 속도 | `minecraft:generic.attack_speed`   |
| 최대 체력 | `minecraft:generic.max_health`     |

Minecraft 1.20.1에는 채굴 속도 속성이 없으므로 기본 단계는 채굴 속도를 바꾸지 않습니다.
:::
::::

빈 목록 `[]`은 보너스가 없다는 뜻입니다. `attributes` 키가 없으면 그 단계는 기본 목록으로 돌아갑니다.

### 물약 효과

```json
{
  "id": "minecraft:night_vision",
  "phase1": 0,
  "phase2": 0,
  "phase3": -1
}
```

숫자는 물약 효과의 레벨입니다. `0`은 레벨 I, `1`은 레벨 II이고 `255`까지 쓸 수 있습니다. `-1`은 그 구간에 효과가 없다는 뜻이므로, 이 예시에서는 처음 두 구간에만 야간 투시가 적용됩니다.

물약 효과는 아이콘만 보이고 입자는 나오지 않으며, 충분한 휴식과 함께 끝납니다. 기본 단계에는 물약 효과가 없습니다.

:::note{type="warning"}
목록의 물약 효과는 종류별로 제거됩니다. 플레이어가 같은 효과의 물약을 마셨다면 그 효과도 충분한 휴식과 함께 끝납니다.
:::

설치되지 않은 모드의 것처럼 id를 알 수 없는 속성이나 물약 효과는 파일에 남겨 두고 건너뜁니다. 로그에는 한 번만 나옵니다.

## 명령어와 스크립트

운영자는 [`/midnightthoughts wellrested`](./commands.md#충분한-휴식)로 효과를 주거나 없애고 확인할 수 있습니다. [KubeJS](./kubejs.md) 스크립트와 [Java API](./java-api.md)를 쓰는 모드는 이 효과에 반응할 수 있습니다.
