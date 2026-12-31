안락함은 플레이어가 자는 장소에 매기는 점수입니다. 플레이어가 침대에 누우면 침대 머리맡에서 5블록 안의 블록을 검사해 점수를 더합니다. 이 점수로 다음 세 가지가 정해집니다.

- 아침에 받는 [충분한 휴식](./well-rested.md)의 단계
- 밤에 악몽을 꾸는지 여부
- [그곳에서 잘 수 있는지 여부](#수면-금지)

안락함은 플레이어가 누울 때 한 번만 측정하고, 밤새 바뀌지 않습니다.

## 침대 확인하기

웅크린 채 침대를 바라보면 안락함 툴팁이 열립니다.

::comfort-tooltip{found="lighting carpet furniture structure"}

::comfort-tooltip{found="macabre"}

툴팁에 표시되는 내용:

- 다섯 칸으로 나타낸 단계
- 안락함을 높이는 모든 범주. 없는 것은 흐리게 표시
- 안락함을 낮추는 범주. 침대 근처에 있을 때만 표시
- 결과: 편안한 잠, 악몽, 잘 수 없는 침대 중 하나

## 범주

블록은 여덟 범주로 나뉩니다. 침대 근처에서 찾은 범주마다 가중치를 한 번만 더하므로, 랜턴이 하나인 방과 스무 개인 방의 안락함은 같습니다.

| 분류          | 블록                             | 가중치 |
|---------------|----------------------------------|--------|
| 조명          | 횃불, 랜턴, 양초 등 광원         | +1     |
| 카펫          | 모든 색의 카펫, 이끼 카펫        | +1     |
| 가구          | 책장, 상자, 작업 블록, 가마솥    | +1     |
| 장식          | 식물이 있거나 없는 화분          | +1     |
| 벽과 지붕     | 유리, 문, 다락문                 | +1     |
| 으스스한 장식 | 해골, 뼈 블록, 거미줄, 위더 장미 | -1     |
| 적대적 블록   | 생성기, 영혼 모래, 네더랙        | -1     |
| 어두운 돌     | 심층암, 흑요석, 스컬크           | -1     |

이 가중치에서 안락함은 -3부터 +5까지입니다. 각 범주의 모든 블록은 [블록 목록](#블록-목록)에 있습니다.

## 안락함이 바꾸는 것

| 안락함  | 밤                                               |
|---------|--------------------------------------------------|
| 1~5     | 평범한 밤. 아침에 같은 단계의 충분한 휴식을 받음 |
| 0       | 평범한 밤. 충분한 휴식은 없음                    |
| -1      | 악몽                                             |
| -2 이하 | 잘 수 없음                                       |

가중치 때문에 안락함이 5를 넘어도 충분한 휴식은 5단계에서 멈춥니다.

### 수면 금지

잠을 잘 수 없으면 “이렇게 끔찍한 곳에서는 잠들 수 없다...”라는 메시지가 나옵니다. 안락함 툴팁이 미리 알려 줍니다:

::comfort-tooltip{found="macabre hostile"}

이 검사는 악몽보다 먼저 하므로, 두 조건에 모두 해당하는 장소에서는 잠을 못 자기만 합니다.

## 옵션

설정 메뉴의 “안락함” 탭에 있습니다.

::shot{name="menu-comfort" alt="설정 메뉴의 “안락함” 탭"}

- **끔찍한 곳에서 수면 금지**를 끄면 어디서나 잘 수 있고, 가장 나쁜 장소에서는 대신 악몽을 꿉니다.
- **악몽**을 끄면 안락함이 낮은 밤도 평범하게 지나가지만 충분한 휴식은 받지 못합니다.
- **안락함 점수**를 끄면 안락함은 항상 0입니다. 악몽도, 잘 수 없는 침대도 없으며 [MVP](./player-statistics.md#mvp)만 충분한 휴식을 받습니다.

::options{section="comfort"}

::options{section="personal" only="showComfortTooltip"}

### 가중치

가중치는 음수나 양수가 될 수 있습니다. 가중치가 0인 범주는 아무것도 바꾸지 않습니다.

::options{section="comfort.weights"}

## 블록 추가하기

각 범주는 블록 태그이므로, 데이터 팩으로 게임이나 다른 모드의 블록을 추가할 수 있습니다.

| 분류          | 태그                                  |
|---------------|---------------------------------------|
| 조명          | `midnightthoughts:comfort_lighting`   |
| 카펫          | `midnightthoughts:comfort_carpet`     |
| 가구          | `midnightthoughts:comfort_furniture`  |
| 장식          | `midnightthoughts:comfort_decoration` |
| 벽과 지붕     | `midnightthoughts:comfort_structure`  |
| 으스스한 장식 | `midnightthoughts:comfort_macabre`    |
| 적대적 블록   | `midnightthoughts:comfort_hostile`    |
| 어두운 돌     | `midnightthoughts:comfort_dark`       |

폴더 이름은 Minecraft 버전에 따라 다릅니다.

::::tabs{sync="version"}
:::tab{label="1.21.1"}
```
data/midnightthoughts/tags/block/comfort_furniture.json
```
:::

:::tab{label="1.20.1"}
```
data/midnightthoughts/tags/blocks/comfort_furniture.json
```
:::
::::

```json
{
  "replace": false,
  "values": [
    "minecraft:composter",
    { "id": "examplemod:oak_chair", "required": false }
  ]
}
```

- `"replace": false`이면 블록이 기본 목록에 추가됩니다. `true`이면 목록을 대체합니다.
- `"required": false`가 붙은 항목은 해당 모드가 없으면 건너뜁니다. 이 값이 없으면 태그 전체를 불러오지 못합니다.

운영자는 [`/midnightthoughts comfort`](./commands.md#안락함) 명령어로 게임 안에서 결과를 볼 수 있습니다.

## 블록 목록

::::tabs
:::tab{label="조명"}
::blocks{category="lighting"}
:::

:::tab{label="카펫"}
::blocks{category="carpet"}
:::

:::tab{label="가구"}
::blocks{category="furniture"}
:::

:::tab{label="장식"}
::blocks{category="decoration"}
:::

:::tab{label="벽과 지붕"}
::blocks{category="structure"}
:::

:::tab{label="으스스한 장식"}
::blocks{category="macabre"}
:::

:::tab{label="적대적 블록"}
::blocks{category="hostile"}
:::

:::tab{label="어두운 돌"}
::blocks{category="dark"}
:::
::::
