[테마](./themes.md)는 텍스처 폴더와 코드 몇 줄로 이루어집니다. [GitHub 저장소](https://github.com/Iliiasik/MThoughts)에 풀 리퀘스트를 보내 모드에 추가합니다.

요약 카드의 레이아웃은 두 가지입니다. “클래식”과 “마법”은 책, “바닐라”와 “테크”는 패널입니다. 새 테마는 둘 중 하나를 사용합니다.

## 텍스처

텍스처는 `assets/midnightthoughts/textures/gui` 안의 테마 이름 폴더에 있습니다.

::::tabs
:::tab{label="클래식"}
::theme-textures{theme="classic"}
:::

:::tab{label="테크"}
::theme-textures{theme="tech"}
:::
::::

테마의 파일과 픽셀 단위 크기:

| 텍스처                                       | 크기             | 레이아웃                                              |
|----------------------------------------------|------------------|-------------------------------------------------------|
| `frame.png`                                  | 260×200          | 둘 다                                                 |
| `info.png`                                   | 220×160          | 둘 다                                                 |
| `clock.png`                                  | 42×42 또는 64×42 | 앞의 크기는 책, 뒤의 크기는 패널                      |
| `achievement_badge.png`                      | 24×24            | 둘 다                                                 |
| `button_left.png`, `button_right.png`        | 16×16            | 둘 다                                                 |
| `tooltip.png`                                | 16×16            | 둘 다. 2픽셀 테두리는 크기가 유지되고 가운데가 늘어남 |
| `comfort_achieved.png`, `comfort_locked.png` | 7×7              | 둘 다                                                 |
| `sleeping_hud.png`                           | 26×16            | 둘 다                                                 |
| `underline.png`                              | 32×1             | 책                                                    |
| `badge.png`                                  | 14×14            | 패널. 2픽셀 테두리는 크기가 유지되고 가운데가 늘어남  |
| `days.png`                                   | 64×14            | 패널                                                  |
| `stats_table.png`                            | 138×98           | 패널                                                  |

## 코드

테마는 네 곳에 등록합니다.

| 위치                            | 추가하는 것                    |
|---------------------------------|--------------------------------|
| `MidnightThoughtsConfig.THEMES` | 테마의 id                      |
| `ThemeColors`                   | 글자 색과 그림자 여부          |
| `SummaryLayout.View`            | 책 레이아웃을 쓰는 테마라면 id |
| 언어 파일                       | 설정 메뉴에 표시되는 이름      |

이름의 키는 `midnightthoughts.theme.<id>`입니다.

## 리소스 팩

리소스 팩으로 기존 테마의 텍스처를 바꿀 수 있습니다. 파일 이름과 크기는 그대로 유지해야 하며, 글자 색은 바뀌지 않습니다.
