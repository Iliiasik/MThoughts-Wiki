사용자 업적은 마지막 수면 이후의 [통계](./player-statistics.md)가 조건을 만족하면 아침에 주어집니다. [요약 카드](./summary-screen.md#카드)에 표시되며, 플레이어마다 월드당 한 번만 받습니다.

## 편집기

편집기는 [설정 메뉴](./config.md#설정-메뉴)의 “편집기”와 “업적” 아래에 있습니다. 이름과 설명은 언어별로 따로 쓸 수 있습니다.

::shot{name="menu-achievements" alt="설정 메뉴의 업적 편집기"}

## 파일

업적은 `config/midnightthoughts/achievements.json`에 저장됩니다. 파일의 변경 사항은 `/midnightthoughts reload achievements`로 적용하며, 불러온 개수도 표시됩니다.

```json
{
  "achievements": [
    {
      "id": "quiet_day",
      "name": {
        "en_us": "Quiet day",
        "de_de": "Ruhiger Tag"
      },
      "tooltip": "No deaths and no more than 10 mobs killed",
      "conditions": {
        "deathsEq": 0,
        "mobsKilledMax": 10
      }
    }
  ]
}
```

| 필드         | 값                           | 의미                        |
|--------------|------------------------------|-----------------------------|
| `id`         | `a-z`, `0-9`, `_`, 최대 64자 | 내부 이름. 중복될 수 없음   |
| `name`       | 최대 48자                    | 요약 카드에 표시되는 이름   |
| `tooltip`    | 최대 160자                   | 이름 아래의 설명. 생략 가능 |
| `conditions` | 아래 참고                    | 플레이어가 해야 하는 일     |

`name`과 `tooltip`에는 모든 언어에 쓰는 글 하나나 언어 코드별 글 목록을 넣습니다. 목록에 없는 언어는 `en_us`를 사용합니다.

## 조건

업적의 모든 조건은 같은 날에 만족해야 합니다. 조건이 없는 업적은 첫날 밤에 주어집니다.

통계마다 조건이 세 개 있고, 이름의 끝부분이 비교 방식을 정합니다.

- `Eq`: 정확히 같음
- `Min`: 이상
- `Max`: 이하

| 통계        | 조건                                                            |
|-------------|-----------------------------------------------------------------|
| 사망 횟수   | `deathsEq`, `deathsMin`, `deathsMax`                            |
| 처치한 몹   | `mobsKilledEq`, `mobsKilledMin`, `mobsKilledMax`                |
| 채굴한 블록 | `blocksDestroyedEq`, `blocksDestroyedMin`, `blocksDestroyedMax` |
| 이동 거리   | `distanceWalkedEq`, `distanceWalkedMin`, `distanceWalkedMax`    |
| 점프 횟수   | `jumpsEq`, `jumpsMin`, `jumpsMax`                               |
| 준 피해     | `damageDealtEq`, `damageDealtMin`, `damageDealtMax`             |

값은 0부터 1000000000까지입니다.

:::note{type="warning" title="거리와 피해의 단위"}
거리와 피해는 바닐라 통계의 단위를 사용합니다. 거리는 센티미터이므로 1000블록은 `100000`입니다. 피해는 체력 1점의 10분의 1이므로 피해 50점은 `500`입니다.
:::

## 잘못된 업적

다음 경우 업적을 건너뛰고 이유를 로그에 기록합니다.

- id가 잘못됨
- 이름이 비어 있음
- 글이 너무 김
- 최솟값이 최댓값보다 큼

두 업적의 id가 같으면 첫 번째 것이 남습니다.
