import{t as e}from"./jsx-runtime-D5cxsdgm.js";var t=e(),n=[{id:`다시-불러오기`,text:`다시 불러오기`,depth:2},{id:`설정-새로-만들기`,text:`설정 새로 만들기`,depth:2},{id:`안락함`,text:`안락함`,depth:2},{id:`충분한-휴식`,text:`충분한 휴식`,depth:2}];function r(e){let n={a:`a`,code:`code`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components};return t.jsxs(t.Fragment,{children:[t.jsxs(n.p,{children:[`모든 명령어는 `,t.jsx(n.code,{children:`/midnightthoughts`}),`로 시작하고 권한 레벨 2가 필요합니다. 싱글플레이에서는 치트를 켜야 합니다.`]}),`
`,t.jsx(n.pre,{className:`shiki midnight`,style:{backgroundColor:`var(--code-background)`,color:`var(--code-foreground)`},tabIndex:`0`,"data-no-copy":!0,children:t.jsxs(n.code,{children:[t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`/midnightthoughts`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`├── reload [config | achievements | content | all]`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`├── config recreate`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`├── comfort [player]`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`└── wellrested`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`    ├── grant <players> <level>`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`    ├── clear <players>`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`    └── info [player]`})})]})}),`
`,t.jsxs(n.p,{children:[`명령어는 서버 콘솔, 명령 블록, 데이터 팩 함수에서도 쓸 수 있습니다. 이때 `,t.jsx(n.code,{children:`comfort`}),`와 `,t.jsx(n.code,{children:`wellrested info`}),`에는 플레이어 이름이 필요합니다.`]}),`
`,t.jsx(n.h2,{id:`다시-불러오기`,children:`다시 불러오기`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`명령어`}),t.jsx(n.th,{children:`다시 읽는 내용`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`/midnightthoughts reload config`})}),t.jsx(n.td,{children:t.jsx(n.a,{href:`./config.md`,children:`설정 파일`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`/midnightthoughts reload achievements`})}),t.jsx(n.td,{children:t.jsx(n.a,{href:`./custom-achievements.md`,children:`사용자 업적`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`/midnightthoughts reload content`})}),t.jsxs(n.td,{children:[t.jsx(n.a,{href:`./custom-facts.md`,children:`사용자 슬라이드`}),`. 없는 슬라이드 파일은 다시 만듦`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`/midnightthoughts reload all`})}),t.jsxs(n.td,{children:[`위의 모든 것. 인자 없이 `,t.jsx(n.code,{children:`reload`}),`를 써도 같음`]})]})]})]}),`
`,t.jsx(n.p,{children:`새 데이터는 모든 플레이어에게 바로 전송됩니다.`}),`
`,t.jsx(n.h2,{id:`설정-새로-만들기`,children:`설정 새로 만들기`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.code,{children:`/midnightthoughts config recreate`}),`는 기본값으로 새 설정을 쓰고 모든 플레이어에게 보냅니다.`]}),`
`,t.jsxs(n.p,{children:[`이전 파일은 `,t.jsx(n.code,{children:`midnightthoughts.json.backup`}),`으로 이름이 바뀌고 더 오래된 백업을 대체합니다. 이름을 바꿀 수 없으면 명령어는 아무것도 바꾸지 않습니다.`]}),`
`,t.jsx(n.h2,{id:`안락함`,children:`안락함`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.code,{children:`/midnightthoughts comfort`}),`는 플레이어 주변의 `,t.jsx(n.a,{href:`./comfort-system.md`,children:`안락함`}),`을 보여 줍니다. 침대에 누워 있으면 침대 주변을 검사합니다.`]}),`
`,t.jsx(n.pre,{className:`shiki midnight`,style:{backgroundColor:`var(--code-background)`,color:`var(--code-foreground)`},tabIndex:`0`,"data-no-copy":!0,children:t.jsxs(n.code,{children:[t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`[Midnight Thoughts] Comfort Report: Steve`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`  Scan radius: 5`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`  Adds comfort`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`    ● Lighting +1`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`    ● Carpets +1`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`    ○ Furniture -`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`    ● Decoration +1`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`    ○ Walls and roof -`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`  Takes comfort away`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`    ○ Macabre decor -`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`    ● Hostile blocks -1`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`    ○ Dark stone -`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`  Total comfort: +2`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`  Nightmares: no (triggers at ≤ -1)`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`  Sleep blocked: no (triggers at ≤ -2)`})})]})}),`
`,t.jsxs(n.p,{children:[`채워진 원은 해당 범주를 찾았다는 뜻입니다. 범주는 `,t.jsx(n.a,{href:`./comfort-system.md#%EA%B0%80%EC%A4%91%EC%B9%98`,children:`가중치`}),`의 부호에 따라 묶입니다. 가중치가 0인 범주는 “Changes nothing” 아래에 나옵니다.`]}),`
`,t.jsx(n.h2,{id:`충분한-휴식`,children:`충분한 휴식`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`명령어`}),t.jsx(n.th,{children:`하는 일`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`/midnightthoughts wellrested grant <players> <level>`})}),t.jsxs(n.td,{children:[`1~5단계의 `,t.jsx(n.a,{href:`./well-rested.md`,children:`충분한 휴식`}),`을 줌`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`/midnightthoughts wellrested clear <players>`})}),t.jsx(n.td,{children:`효과를 없앰`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`/midnightthoughts wellrested info [player]`})}),t.jsx(n.td,{children:`단계, 구간, 남은 시간을 보여 줌`})]})]})]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.code,{children:`<players>`}),`에는 이름과 `,t.jsx(n.code,{children:`@a`}),` 같은 선택자를 쓸 수 있습니다. 설정에서 충분한 휴식이 꺼져 있으면 `,t.jsx(n.code,{children:`grant`}),`는 아무 일도 하지 않고 그 사실을 알립니다.`]}),`
`,t.jsx(n.pre,{className:`shiki midnight`,style:{backgroundColor:`var(--code-background)`,color:`var(--code-foreground)`},tabIndex:`0`,"data-no-copy":!0,children:t.jsxs(n.code,{children:[t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`[Midnight Thoughts] Well Rested: Steve`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`  Level: 5`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`  Phase: 2 / 3`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`  Time left: 6:41 (8020 ticks)`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`  Duration: 15:00 (18000 ticks)`})})]})}),`
`,t.jsxs(n.p,{children:[`MVP의 단계는 `,t.jsx(n.code,{children:`MVP`}),`로 표시됩니다.`]})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}export{i as default,n as headings};