모든 명령어는 `/midnightthoughts`로 시작하고 권한 레벨 2가 필요합니다. 싱글플레이에서는 치트를 켜야 합니다.

```text no-copy
/midnightthoughts
├── reload [config | achievements | content | all]
├── config recreate
├── comfort [player]
└── wellrested
    ├── grant <players> <level>
    ├── clear <players>
    └── info [player]
```

명령어는 서버 콘솔, 명령 블록, 데이터 팩 함수에서도 쓸 수 있습니다. 이때 `comfort`와 `wellrested info`에는 플레이어 이름이 필요합니다.

## 다시 불러오기

| 명령어                                  | 다시 읽는 내용                                                       |
|-----------------------------------------|----------------------------------------------------------------------|
| `/midnightthoughts reload config`       | [설정 파일](./config.md)                                             |
| `/midnightthoughts reload achievements` | [사용자 업적](./custom-achievements.md)                              |
| `/midnightthoughts reload content`      | [사용자 슬라이드](./custom-facts.md). 없는 슬라이드 파일은 다시 만듦 |
| `/midnightthoughts reload all`          | 위의 모든 것. 인자 없이 `reload`를 써도 같음                         |

새 데이터는 모든 플레이어에게 바로 전송됩니다.

## 설정 새로 만들기

`/midnightthoughts config recreate`는 기본값으로 새 설정을 쓰고 모든 플레이어에게 보냅니다.

이전 파일은 `midnightthoughts.json.backup`으로 이름이 바뀌고 더 오래된 백업을 대체합니다. 이름을 바꿀 수 없으면 명령어는 아무것도 바꾸지 않습니다.

## 안락함

`/midnightthoughts comfort`는 플레이어 주변의 [안락함](./comfort-system.md)을 보여 줍니다. 침대에 누워 있으면 침대 주변을 검사합니다.

```text no-copy
[Midnight Thoughts] Comfort Report: Steve
  Scan radius: 5
  Adds comfort
    ● Lighting +1
    ● Carpets +1
    ○ Furniture -
    ● Decoration +1
    ○ Walls and roof -
  Takes comfort away
    ○ Macabre decor -
    ● Hostile blocks -1
    ○ Dark stone -
  Total comfort: +2
  Nightmares: no (triggers at ≤ -1)
  Sleep blocked: no (triggers at ≤ -2)
```

채워진 원은 해당 범주를 찾았다는 뜻입니다. 범주는 [가중치](./comfort-system.md#가중치)의 부호에 따라 묶입니다. 가중치가 0인 범주는 “Changes nothing” 아래에 나옵니다.

## 충분한 휴식

| 명령어                                                 | 하는 일                                        |
|--------------------------------------------------------|------------------------------------------------|
| `/midnightthoughts wellrested grant <players> <level>` | 1~5단계의 [충분한 휴식](./well-rested.md)을 줌 |
| `/midnightthoughts wellrested clear <players>`         | 효과를 없앰                                    |
| `/midnightthoughts wellrested info [player]`           | 단계, 구간, 남은 시간을 보여 줌                |

`<players>`에는 이름과 `@a` 같은 선택자를 쓸 수 있습니다. 설정에서 충분한 휴식이 꺼져 있으면 `grant`는 아무 일도 하지 않고 그 사실을 알립니다.

```text no-copy
[Midnight Thoughts] Well Rested: Steve
  Level: 5
  Phase: 2 / 3
  Time left: 6:41 (8020 ticks)
  Duration: 15:00 (18000 ticks)
```

MVP의 단계는 `MVP`로 표시됩니다.
