## 로더

| Minecraft | 로더             | KubeJS 지원   |
|-----------|------------------|---------------|
| 1.20.1    | Forge, Fabric    | Forge, Fabric |
| 1.21.1    | NeoForge, Fabric | NeoForge      |
| 26.1.2    | NeoForge, Fabric | NeoForge      |

모드는 클라이언트와 서버 모두에 같은 버전으로 필요합니다.

## 연동

| 모드                                                                | 추가되는 것                                      |
|---------------------------------------------------------------------|--------------------------------------------------|
| [MCA Reborn](https://modrinth.com/mod/minecraft-comes-alive-reborn) | [요약 카드](./summary-screen.md#연동)의 MCA 머리 |
| [Serene Seasons](https://modrinth.com/mod/serene-seasons)           | 시계 툴팁의 계절                                 |
| [Ecliptic Seasons](https://modrinth.com/mod/ecliptic-seasons)       | 시계 툴팁의 절기                                 |
| [KubeJS](./kubejs.md)                                               | 스크립트용 함수와 이벤트                         |
| [Mod Menu](https://modrinth.com/mod/modmenu)                        | Fabric에서 설정 메뉴를 엶                        |

모두 선택 사항입니다.

## 수면 모드

수면 모드는 바닐라 아침이나 그 이후에 플레이어를 깨우면 Midnight Thoughts와 함께 쓸 수 있습니다. 더 일찍 깨우더라도 요약과 보상은 바닐라 아침에 도착합니다.

| 모드                        | 함께 쓸 때의 동작                                               |
|-----------------------------|-----------------------------------------------------------------|
| Better Days, Seamless Sleep | 플레이어가 침대에 있는 동안 밤이 지나감. 일어나면 요약이 도착함 |
| Sleep Tight                 | 호환됨                                                          |

오버레이, 요약, 충분한 휴식은 플레이어가 침대에 누워 있어야 작동합니다. 투표나 명령어로 밤을 건너뛰면 작동하지 않습니다.

## 차원

다른 모드의 차원에서도 그 차원이 허용하면 잘 수 있습니다. 그곳에서는 요약이 다른 시각에 도착할 수 있습니다. [다른 차원](./summary-screen.md#다른-차원)을 참고하세요.

## 다른 모드의 콘텐츠

- 블록은 데이터 팩으로 [안락함](./comfort-system.md#블록-추가하기)에 추가합니다.
- 속성과 물약 효과는 설정에서 [충분한 휴식 단계](./well-rested.md#설정의-단계)에 추가합니다.
