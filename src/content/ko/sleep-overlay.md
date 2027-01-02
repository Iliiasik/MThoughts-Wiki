오버레이는 플레이어가 침대에 있는 동안 화면을 덮습니다. 이미지, 슬라이드라고 부르는 한 줄의 글, 슬라이드의 남은 시간을 나타내는 얇은 막대가 나옵니다. 뒤의 세계는 어두워지고 조준점은 숨겨집니다.

::shot{name="overlay-night" alt="보름달, 행성, 슬라이드가 있는 수면 오버레이"}

## 평범한 밤

이미지는 현재 위상의 달입니다.

:::sprites
::sprite{name="moon_phases/full_moon" label="보름달"}
::sprite{name="moon_phases/waning_gibbous" label="기우는 달"}
::sprite{name="moon_phases/last_quarter" label="하현달"}
::sprite{name="moon_phases/waning_crescent" label="그믐달"}
::sprite{name="moon_phases/new_moon" label="삭"}
::sprite{name="moon_phases/waxing_crescent" label="초승달"}
::sprite{name="moon_phases/first_quarter" label="상현달"}
::sprite{name="moon_phases/waxing_gibbous" label="차오르는 달"}
:::

글 뒤로 별 먼지가 떠다니며 달과 슬라이드를 피해 갑니다. 멀리 있는 행성과 별이 나타났다 사라집니다. 큰 것일수록 드물고 느립니다.

## 악몽

[안락함](./comfort-system.md#안락함이-바꾸는-것)이 낮은 곳에서는 밤이 악몽으로 바뀝니다. 달 대신 해골이 나오고, 화면 가장자리가 붉게 맥동하며, 슬라이드는 전용 범주에서 나옵니다. 별 먼지와 우주 물체는 나오지 않습니다.

::shot{name="overlay-nightmare" alt="해골과 붉은 빛이 있는 악몽 중의 수면 오버레이"}

## 슬라이드

평범한 밤에는 슬라이드마다 범주가 무작위로 정해집니다.

| 분류   | 확률 |
|--------|------|
| 사실   | 40%  |
| 설정   | 30%  |
| 초현실 | 30%  |

그 전에 모든 슬라이드는 5% 확률로 드문 “특별” 범주에서 나옵니다.

슬라이드는 범주의 절반이 나오기 전까지 반복되지 않습니다. 악몽에서는 3분의 1입니다.

슬라이드는 게임 언어로 표시됩니다. [언어](./languages.md)를 참고하세요. 서버는 자체 슬라이드를 추가할 수 있습니다. [사용자 슬라이드](./custom-facts.md)를 참고하세요.

### 화면에 머무는 시간

글이 길수록 오래 표시되며, [옵션](#옵션)의 최소 시간과 최대 시간 사이에서 정해집니다.

- 가장 짧은 10분의 1은 최소 시간
- 가장 긴 10분의 1은 최대 시간
- 나머지는 그 사이

이전 슬라이드가 완전히 사라진 뒤에 다음 슬라이드가 나타납니다. 화면에 들어가지 않는 글은 작아집니다.

## 채팅과 메시지

오버레이가 보이는 동안 채팅은 숨겨지고 마우스에 반응하지 않습니다. 제목과 작업 표시줄 글자도 숨겨집니다. 플레이어가 일어나면 모두 돌아옵니다.

자고 있는 플레이어에 관한 바닐라 메시지는 서버가 숨깁니다. [서버용](./for-servers.md#바닐라-수면-메시지)을 참고하세요.

## 옵션

설정 메뉴의 “수면 오버레이” 탭에 있으며, 옆에 실시간 미리보기가 나옵니다.

::shot{name="menu-sleep-overlay" alt="미리보기 두 개가 있는 설정 메뉴의 “수면 오버레이” 탭"}

::options{section="sleepOverlay"}
