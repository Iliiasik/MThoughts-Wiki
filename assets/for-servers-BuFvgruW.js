import{t as e}from"./jsx-runtime-D5cxsdgm.js";var t=e(),n=[{id:`설치`,text:`설치`,depth:2},{id:`아침-보상을-받는-사람`,text:`아침 보상을 받는 사람`,depth:2},{id:`자는-플레이어-hud`,text:`자는 플레이어 HUD`,depth:2},{id:`팬텀`,text:`팬텀`,depth:2},{id:`바닐라-수면-메시지`,text:`바닐라 수면 메시지`,depth:2},{id:`설정-바꾸기`,text:`설정 바꾸기`,depth:2},{id:`서버-옵션`,text:`서버 옵션`,depth:2},{id:`부하`,text:`부하`,depth:2}];function r(e){let n={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...e.components},{Options:r,Shot:i,SleepingPlayersHud:o}=n;return r||a(`Options`,!0),i||a(`Shot`,!0),o||a(`SleepingPlayersHud`,!0),t.jsxs(t.Fragment,{children:[t.jsx(n.h2,{id:`설치`,children:`설치`}),`
`,t.jsx(n.p,{children:`모드는 서버와 모든 클라이언트에 같은 버전으로 설치합니다. 모드가 없거나 버전이 다른 클라이언트는 접속이 거부되고, 메시지에 서버의 버전이 표시됩니다.`}),`
`,t.jsx(n.h2,{id:`아침-보상을-받는-사람`,children:`아침 보상을 받는 사람`}),`
`,t.jsxs(n.p,{children:[`모드는 바닐라 게임 규칙 `,t.jsx(n.code,{children:`playersSleepingPercentage`}),`를 따릅니다. 값이 100보다 작으면 일부 플레이어만 자도 모두의 밤을 건너뛸 수 있습니다.`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.a,{href:`./summary-screen.md`,children:`요약`}),`, `,t.jsx(n.a,{href:`./well-rested.md`,children:`충분한 휴식`}),`, `,t.jsx(n.a,{href:`./player-statistics.md#%ED%95%98%EB%A3%A8-%EA%B2%BD%ED%97%98%EC%B9%98`,children:`경험치`}),`는 잠을 잔 플레이어만 받습니다. 뇌우, 다른 차원, 수면 모드 때문에 도착 시각이 바뀔 수 있습니다. `,t.jsx(n.a,{href:`./summary-screen.md#%EC%9A%94%EC%95%BD%EC%9D%B4-%EB%8F%84%EC%B0%A9%ED%95%98%EB%8A%94-%EB%95%8C`,children:`요약이 도착하는 때`}),`를 참고하세요.`]}),`
`,t.jsx(n.h2,{id:`자는-플레이어-hud`,children:`자는 플레이어 HUD`}),`
`,t.jsxs(n.p,{children:[`오버월드에서 한 명이라도 자고 있으면 작은 판에 침대에 누운 인원이 표시됩니다. 관전자는 세지 않습니다. 모양은 `,t.jsx(n.a,{href:`./themes.md`,children:`테마`}),`를 따릅니다.`]}),`
`,t.jsx(o,{}),`
`,t.jsxs(n.p,{children:[`판은 왼쪽 위 구석이나 오른쪽 위 구석의 효과 아이콘 아래에 있습니다. `,t.jsx(n.code,{children:`F3`}),` 화면에서는 숨겨지고, `,t.jsx(n.code,{children:`F1`}),`을 누르면 나머지 인터페이스와 함께 사라집니다.`]}),`
`,t.jsx(n.h2,{id:`팬텀`,children:`팬텀`}),`
`,t.jsx(n.p,{children:`바닐라에서는 밤을 건너뛰어도 잠을 잔 플레이어의 팬텀 타이머만 초기화됩니다. 깨어 있던 플레이어는 다음 날 밤 팬텀을 만날 수 있습니다.`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`자지 않은 플레이어의 팬텀 타이머도 초기화`}),`는 관전자를 제외한 차원 안의 모든 플레이어의 타이머를 초기화합니다.`]}),`
`,t.jsx(n.h2,{id:`바닐라-수면-메시지`,children:`바닐라 수면 메시지`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`바닐라 수면 메시지 숨기기`}),`는 자고 있는 인원과 밤을 건너뛴다는 메시지를 막습니다. 같은 정보는 자는 플레이어 HUD에 나옵니다.`]}),`
`,t.jsx(n.h2,{id:`설정-바꾸기`,children:`설정 바꾸기`}),`
`,t.jsxs(n.p,{children:[`권한 레벨 2 운영자는 서버 파일에 접근하지 않고도 `,t.jsx(n.a,{href:`./config.md#%EC%84%A4%EC%A0%95-%EB%A9%94%EB%89%B4`,children:`설정 메뉴`}),`에서 서버 설정을 바꿀 수 있습니다. 새 값은 서버에 저장되고 모든 플레이어에게 바로 전송됩니다.`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.code,{children:`config/midnightthoughts/midnightthoughts.json`}),` 파일을 직접 편집한 뒤 `,t.jsx(n.code,{children:`/midnightthoughts reload config`}),`로 적용할 수도 있습니다.`]}),`
`,t.jsxs(n.p,{children:[`플레이어는 서버의 설정을 사용합니다. 자신의 파일에서 가져오는 것은 `,t.jsx(n.a,{href:`./config.md#%EC%84%9C%EB%B2%84-%EC%84%A4%EC%A0%95%EA%B3%BC-%EA%B0%9C%EC%9D%B8-%EC%84%A4%EC%A0%95`,children:`개인 설정`}),`뿐입니다.`]}),`
`,t.jsx(n.h2,{id:`서버-옵션`,children:`서버 옵션`}),`
`,t.jsx(i,{name:`menu-server`,alt:`설정 메뉴의 “서버 동작” 탭`}),`
`,t.jsx(r,{section:`server`}),`
`,t.jsx(r,{section:`ui`,only:`hideSleepingPlayersHud sleepingPlayersHudPosition`}),`
`,t.jsx(n.h2,{id:`부하`,children:`부하`}),`
`,t.jsx(n.p,{children:`안락함은 플레이어가 침대에 누울 때와 안락함 툴팁으로 침대를 볼 때 검사합니다. 자고 있는 플레이어의 결과는 5초 동안 보관합니다.`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`안락함 검사 반경`}),`이 커질수록 비용도 늘어납니다. 5블록이면 최대 1331블록, 8블록이면 최대 4913블록을 검사합니다.`]}),`
`,t.jsx(n.p,{children:`꺼진 기능은 아무 작업도 하지 않습니다.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`오버레이가 없으면 플레이어에게 슬라이드를 보내지 않습니다.`}),`
`,t.jsx(n.li,{children:`숨긴 HUD에는 정기 업데이트를 보내지 않습니다.`}),`
`,t.jsx(n.li,{children:`요약, MVP, 경험치가 모두 꺼져 있으면 통계를 세지 않습니다.`}),`
`]})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as headings};