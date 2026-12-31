import{t as e}from"./jsx-runtime-D5cxsdgm.js";var t=e(),n=[{id:`포인트`,text:`포인트`,depth:2},{id:`mvp`,text:`MVP`,depth:2},{id:`하루-경험치`,text:`하루 경험치`,depth:2},{id:`기록`,text:`기록`,depth:2},{id:`옵션`,text:`옵션`,depth:2},{id:`행동별-포인트`,text:`행동별 포인트`,depth:3},{id:`밤의-mvp`,text:`밤의 MVP`,depth:3},{id:`경험치`,text:`경험치`,depth:3},{id:`저장-위치`,text:`저장 위치`,depth:2}];function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Options:r,Shot:i,SummaryCard:o}=n;return r||a(`Options`,!0),i||a(`Shot`,!0),o||a(`SummaryCard`,!0),t.jsxs(t.Fragment,{children:[t.jsxs(n.p,{children:[`모드는 플레이어마다 여섯 가지 통계를 세고 `,t.jsx(n.a,{href:`./summary-screen.md`,children:`요약 카드`}),`에 보여 줍니다.`]}),`
`,t.jsx(o,{}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`통계`}),t.jsx(n.th,{children:`세는 것`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`채굴`}),t.jsx(n.td,{children:`채굴한 블록`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`이동`}),t.jsx(n.td,{children:`블록 단위 거리. 걷기, 수영, 비행, 겉날개, 보트, 광산 수레, 말, 돼지, 스트라이더 포함`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`처치`}),t.jsx(n.td,{children:`처치한 몹`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`사망`}),t.jsx(n.td,{children:`사망 횟수`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`점프`}),t.jsx(n.td,{children:`점프 횟수`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`피해`}),t.jsx(n.td,{children:`준 피해`})]})]})]}),`
`,t.jsx(n.p,{children:`플레이어마다 카운터가 따로 있고, 끝까지 잔 마지막 밤이 지난 뒤부터 셉니다. 다른 플레이어가 자고 자신은 자지 않은 밤에도 계속 셉니다. 서버에서 나가거나 다시 시작해도 초기화되지 않습니다.`}),`
`,t.jsx(n.p,{children:`모드를 설치하기 전부터 있던 월드에서는 모드와 함께 처음 접속한 때부터 셉니다.`}),`
`,t.jsx(n.h2,{id:`포인트`,children:`포인트`}),`
`,t.jsx(n.p,{children:`통계는 포인트로 바뀌며, MVP와 경험치에 모두 쓰입니다.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`낮 동안`}),t.jsx(n.th,{children:`포인트`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`100블록 이동할 때마다`}),t.jsx(n.td,{children:`+2`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`블록을 하나 채굴할 때마다`}),t.jsx(n.td,{children:`+3`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`몹을 하나 처치할 때마다`}),t.jsx(n.td,{children:`+15`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`10번 점프할 때마다`}),t.jsx(n.td,{children:`+1`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`사망할 때마다`}),t.jsx(n.td,{children:`-30`})]})]})]}),`
`,t.jsx(n.p,{children:`100블록과 10번 점프를 채우지 못한 나머지는 세지 않으며, 점수는 0 아래로 내려가지 않습니다.`}),`
`,t.jsx(n.h2,{id:`mvp`,children:`MVP`}),`
`,t.jsxs(n.p,{children:[`MVP는 함께 일어난 플레이어 중 점수가 가장 높은 사람입니다. 안락함과 상관없이 5단계 `,t.jsx(n.a,{href:`./well-rested.md`,children:`충분한 휴식`}),`을 21분 동안 받고, 요약 화면에서 카드가 가장 먼저 나옵니다.`]}),`
`,t.jsx(n.p,{children:`다음 경우 그날 밤에는 MVP가 없습니다.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`한 명만 잤을 때`}),`
`,t.jsx(n.li,{children:`10포인트 이상 얻은 사람이 없을 때`}),`
`,t.jsx(n.li,{children:`최고 점수를 얻은 사람이 두 명 이상일 때`}),`
`]}),`
`,t.jsx(n.h2,{id:`하루-경험치`,children:`하루 경험치`}),`
`,t.jsx(n.p,{children:`아침이 되면 잠을 잔 모든 플레이어가 자기 포인트만큼 경험치를 받습니다. 싱글플레이에서도 마찬가지입니다. MVP라고 해서 달라지지 않습니다. 1포인트는 경험치 0.03이고 소수점 아래는 버립니다.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`낮 동안`}),t.jsx(n.th,{children:`포인트`}),t.jsx(n.th,{children:`경험치`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`2000블록 이동`}),t.jsx(n.td,{children:`40`}),t.jsx(n.td,{children:`1`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`몹 20마리 처치`}),t.jsx(n.td,{children:`300`}),t.jsx(n.td,{children:`9`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`500블록 채굴`}),t.jsx(n.td,{children:`1500`}),t.jsx(n.td,{children:`45`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`2000블록 채굴`}),t.jsx(n.td,{children:`6000`}),t.jsx(n.td,{children:`180`})]})]})]}),`
`,t.jsxs(n.p,{children:[`몹 농장이나 한 번에 많은 블록을 캐는 도구가 있는 모드팩에서는 하루에 수천 포인트를 얻을 수 있습니다. `,t.jsx(n.strong,{children:`수면당 경험치 한도`}),`로 한 번의 수면에서 받을 수 있는 양을 제한합니다.`]}),`
`,t.jsx(n.h2,{id:`기록`,children:`기록`}),`
`,t.jsx(n.p,{children:`모드는 이동 거리, 채굴한 블록, 처치한 몹의 세 가지 개인 기록을 보관합니다. 기록을 깨면 요약 카드에 업적이 나옵니다. 모드를 설치한 첫날 밤에는 기록이 나오지 않습니다.`}),`
`,t.jsx(n.h2,{id:`옵션`,children:`옵션`}),`
`,t.jsx(n.p,{children:`설정 메뉴의 “점수” 탭에 있습니다.`}),`
`,t.jsx(i,{name:`menu-scoring`,alt:`설정 메뉴의 “점수” 탭`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`일일 요약 화면`}),`을 끄면 기록과 `,t.jsx(n.a,{href:`./custom-achievements.md`,children:`사용자 업적`}),`을 세지 않습니다.`]}),`
`,t.jsx(n.li,{children:`요약, MVP, 경험치를 모두 끄면 아무것도 세지 않습니다. 하나라도 다시 켜면 0부터 세기 시작합니다.`}),`
`]}),`
`,t.jsx(n.h3,{id:`행동별-포인트`,children:`행동별 포인트`}),`
`,t.jsx(r,{section:`scoring`}),`
`,t.jsx(n.h3,{id:`밤의-mvp`,children:`밤의 MVP`}),`
`,t.jsx(r,{section:`scoring.mvp`}),`
`,t.jsx(n.h3,{id:`경험치`,children:`경험치`}),`
`,t.jsx(r,{section:`scoring.experience`}),`
`,t.jsx(n.h2,{id:`저장-위치`,children:`저장 위치`}),`
`,t.jsxs(n.p,{children:[`카운터, 기록, 받은 업적은 월드마다 월드 폴더의 `,t.jsx(n.code,{children:`midnightthoughts_stats.json`}),`에 저장됩니다.`]})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as headings};