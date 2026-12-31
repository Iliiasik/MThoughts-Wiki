import{t as e}from"./jsx-runtime-D5cxsdgm.js";var t=e(),n=[{id:`침대-확인하기`,text:`침대 확인하기`,depth:2},{id:`범주`,text:`범주`,depth:2},{id:`안락함이-바꾸는-것`,text:`안락함이 바꾸는 것`,depth:2},{id:`수면-금지`,text:`수면 금지`,depth:3},{id:`옵션`,text:`옵션`,depth:2},{id:`가중치`,text:`가중치`,depth:3},{id:`블록-추가하기`,text:`블록 추가하기`,depth:2},{id:`블록-목록`,text:`블록 목록`,depth:2}];function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Blocks:r,ComfortTooltip:i,Options:o,Shot:s,Tab:c,Tabs:l}=n;return r||a(`Blocks`,!0),i||a(`ComfortTooltip`,!0),o||a(`Options`,!0),s||a(`Shot`,!0),c||a(`Tab`,!0),l||a(`Tabs`,!0),t.jsxs(t.Fragment,{children:[t.jsx(n.p,{children:`안락함은 플레이어가 자는 장소에 매기는 점수입니다. 플레이어가 침대에 누우면 침대 머리맡에서 5블록 안의 블록을 검사해 점수를 더합니다. 이 점수로 다음 세 가지가 정해집니다.`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`아침에 받는 `,t.jsx(n.a,{href:`./well-rested.md`,children:`충분한 휴식`}),`의 단계`]}),`
`,t.jsx(n.li,{children:`밤에 악몽을 꾸는지 여부`}),`
`,t.jsx(n.li,{children:t.jsx(n.a,{href:`#%EC%88%98%EB%A9%B4-%EA%B8%88%EC%A7%80`,children:`그곳에서 잘 수 있는지 여부`})}),`
`]}),`
`,t.jsx(n.p,{children:`안락함은 플레이어가 누울 때 한 번만 측정하고, 밤새 바뀌지 않습니다.`}),`
`,t.jsx(n.h2,{id:`침대-확인하기`,children:`침대 확인하기`}),`
`,t.jsx(n.p,{children:`웅크린 채 침대를 바라보면 안락함 툴팁이 열립니다.`}),`
`,t.jsx(i,{found:`lighting carpet furniture structure`}),`
`,t.jsx(i,{found:`macabre`}),`
`,t.jsx(n.p,{children:`툴팁에 표시되는 내용:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`다섯 칸으로 나타낸 단계`}),`
`,t.jsx(n.li,{children:`안락함을 높이는 모든 범주. 없는 것은 흐리게 표시`}),`
`,t.jsx(n.li,{children:`안락함을 낮추는 범주. 침대 근처에 있을 때만 표시`}),`
`,t.jsx(n.li,{children:`결과: 편안한 잠, 악몽, 잘 수 없는 침대 중 하나`}),`
`]}),`
`,t.jsx(n.h2,{id:`범주`,children:`범주`}),`
`,t.jsx(n.p,{children:`블록은 여덟 범주로 나뉩니다. 침대 근처에서 찾은 범주마다 가중치를 한 번만 더하므로, 랜턴이 하나인 방과 스무 개인 방의 안락함은 같습니다.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`분류`}),t.jsx(n.th,{children:`블록`}),t.jsx(n.th,{children:`가중치`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`조명`}),t.jsx(n.td,{children:`횃불, 랜턴, 양초 등 광원`}),t.jsx(n.td,{children:`+1`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`카펫`}),t.jsx(n.td,{children:`모든 색의 카펫, 이끼 카펫`}),t.jsx(n.td,{children:`+1`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`가구`}),t.jsx(n.td,{children:`책장, 상자, 작업 블록, 가마솥`}),t.jsx(n.td,{children:`+1`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`장식`}),t.jsx(n.td,{children:`식물이 있거나 없는 화분`}),t.jsx(n.td,{children:`+1`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`벽과 지붕`}),t.jsx(n.td,{children:`유리, 문, 다락문`}),t.jsx(n.td,{children:`+1`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`으스스한 장식`}),t.jsx(n.td,{children:`해골, 뼈 블록, 거미줄, 위더 장미`}),t.jsx(n.td,{children:`-1`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`적대적 블록`}),t.jsx(n.td,{children:`생성기, 영혼 모래, 네더랙`}),t.jsx(n.td,{children:`-1`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`어두운 돌`}),t.jsx(n.td,{children:`심층암, 흑요석, 스컬크`}),t.jsx(n.td,{children:`-1`})]})]})]}),`
`,t.jsxs(n.p,{children:[`이 가중치에서 안락함은 -3부터 +5까지입니다. 각 범주의 모든 블록은 `,t.jsx(n.a,{href:`#%EB%B8%94%EB%A1%9D-%EB%AA%A9%EB%A1%9D`,children:`블록 목록`}),`에 있습니다.`]}),`
`,t.jsx(n.h2,{id:`안락함이-바꾸는-것`,children:`안락함이 바꾸는 것`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`안락함`}),t.jsx(n.th,{children:`밤`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`1~5`}),t.jsx(n.td,{children:`평범한 밤. 아침에 같은 단계의 충분한 휴식을 받음`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`0`}),t.jsx(n.td,{children:`평범한 밤. 충분한 휴식은 없음`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`-1`}),t.jsx(n.td,{children:`악몽`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`-2 이하`}),t.jsx(n.td,{children:`잘 수 없음`})]})]})]}),`
`,t.jsx(n.p,{children:`가중치 때문에 안락함이 5를 넘어도 충분한 휴식은 5단계에서 멈춥니다.`}),`
`,t.jsx(n.h3,{id:`수면-금지`,children:`수면 금지`}),`
`,t.jsx(n.p,{children:`잠을 잘 수 없으면 “이렇게 끔찍한 곳에서는 잠들 수 없다...”라는 메시지가 나옵니다. 안락함 툴팁이 미리 알려 줍니다:`}),`
`,t.jsx(i,{found:`macabre hostile`}),`
`,t.jsx(n.p,{children:`이 검사는 악몽보다 먼저 하므로, 두 조건에 모두 해당하는 장소에서는 잠을 못 자기만 합니다.`}),`
`,t.jsx(n.h2,{id:`옵션`,children:`옵션`}),`
`,t.jsx(n.p,{children:`설정 메뉴의 “안락함” 탭에 있습니다.`}),`
`,t.jsx(s,{name:`menu-comfort`,alt:`설정 메뉴의 “안락함” 탭`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`끔찍한 곳에서 수면 금지`}),`를 끄면 어디서나 잘 수 있고, 가장 나쁜 장소에서는 대신 악몽을 꿉니다.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`악몽`}),`을 끄면 안락함이 낮은 밤도 평범하게 지나가지만 충분한 휴식은 받지 못합니다.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`안락함 점수`}),`를 끄면 안락함은 항상 0입니다. 악몽도, 잘 수 없는 침대도 없으며 `,t.jsx(n.a,{href:`./player-statistics.md#mvp`,children:`MVP`}),`만 충분한 휴식을 받습니다.`]}),`
`]}),`
`,t.jsx(o,{section:`comfort`}),`
`,t.jsx(o,{section:`personal`,only:`showComfortTooltip`}),`
`,t.jsx(n.h3,{id:`가중치`,children:`가중치`}),`
`,t.jsx(n.p,{children:`가중치는 음수나 양수가 될 수 있습니다. 가중치가 0인 범주는 아무것도 바꾸지 않습니다.`}),`
`,t.jsx(o,{section:`comfort.weights`}),`
`,t.jsx(n.h2,{id:`블록-추가하기`,children:`블록 추가하기`}),`
`,t.jsx(n.p,{children:`각 범주는 블록 태그이므로, 데이터 팩으로 게임이나 다른 모드의 블록을 추가할 수 있습니다.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`분류`}),t.jsx(n.th,{children:`태그`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`조명`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`midnightthoughts:comfort_lighting`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`카펫`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`midnightthoughts:comfort_carpet`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`가구`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`midnightthoughts:comfort_furniture`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`장식`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`midnightthoughts:comfort_decoration`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`벽과 지붕`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`midnightthoughts:comfort_structure`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`으스스한 장식`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`midnightthoughts:comfort_macabre`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`적대적 블록`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`midnightthoughts:comfort_hostile`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`어두운 돌`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`midnightthoughts:comfort_dark`})})]})]})]}),`
`,t.jsx(n.p,{children:`폴더 이름은 Minecraft 버전에 따라 다릅니다.`}),`
`,t.jsxs(l,{sync:`version`,children:[t.jsx(c,{label:`1.21.1`,children:t.jsx(n.pre,{className:`shiki midnight`,style:{backgroundColor:`var(--code-background)`,color:`var(--code-foreground)`},tabIndex:`0`,children:t.jsx(n.code,{children:t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`data/midnightthoughts/tags/block/comfort_furniture.json`})})})})}),t.jsx(c,{label:`1.20.1`,children:t.jsx(n.pre,{className:`shiki midnight`,style:{backgroundColor:`var(--code-background)`,color:`var(--code-foreground)`},tabIndex:`0`,children:t.jsx(n.code,{children:t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`data/midnightthoughts/tags/blocks/comfort_furniture.json`})})})})})]}),`
`,t.jsx(n.pre,{className:`shiki midnight`,style:{backgroundColor:`var(--code-background)`,color:`var(--code-foreground)`},tabIndex:`0`,children:t.jsxs(n.code,{children:[t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{style:{color:`var(--code-foreground)`},children:`{`})}),`
`,t.jsxs(n.span,{className:`line`,children:[t.jsx(n.span,{style:{color:`var(--code-token-keyword)`},children:`  "replace"`}),t.jsx(n.span,{style:{color:`var(--code-token-punctuation)`},children:`:`}),t.jsx(n.span,{style:{color:`var(--code-token-constant)`},children:` false`}),t.jsx(n.span,{style:{color:`var(--code-token-punctuation)`},children:`,`})]}),`
`,t.jsxs(n.span,{className:`line`,children:[t.jsx(n.span,{style:{color:`var(--code-token-keyword)`},children:`  "values"`}),t.jsx(n.span,{style:{color:`var(--code-token-punctuation)`},children:`:`}),t.jsx(n.span,{style:{color:`var(--code-foreground)`},children:` [`})]}),`
`,t.jsxs(n.span,{className:`line`,children:[t.jsx(n.span,{style:{color:`var(--code-token-string-expression)`},children:`    "minecraft:composter"`}),t.jsx(n.span,{style:{color:`var(--code-token-punctuation)`},children:`,`})]}),`
`,t.jsxs(n.span,{className:`line`,children:[t.jsx(n.span,{style:{color:`var(--code-foreground)`},children:`    { `}),t.jsx(n.span,{style:{color:`var(--code-token-keyword)`},children:`"id"`}),t.jsx(n.span,{style:{color:`var(--code-token-punctuation)`},children:`:`}),t.jsx(n.span,{style:{color:`var(--code-token-string-expression)`},children:` "examplemod:oak_chair"`}),t.jsx(n.span,{style:{color:`var(--code-token-punctuation)`},children:`,`}),t.jsx(n.span,{style:{color:`var(--code-token-keyword)`},children:` "required"`}),t.jsx(n.span,{style:{color:`var(--code-token-punctuation)`},children:`:`}),t.jsx(n.span,{style:{color:`var(--code-token-constant)`},children:` false`}),t.jsx(n.span,{style:{color:`var(--code-foreground)`},children:` }`})]}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{style:{color:`var(--code-foreground)`},children:`  ]`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{style:{color:`var(--code-foreground)`},children:`}`})})]})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`"replace": false`}),`이면 블록이 기본 목록에 추가됩니다. `,t.jsx(n.code,{children:`true`}),`이면 목록을 대체합니다.`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`"required": false`}),`가 붙은 항목은 해당 모드가 없으면 건너뜁니다. 이 값이 없으면 태그 전체를 불러오지 못합니다.`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`운영자는 `,t.jsx(n.a,{href:`./commands.md#%EC%95%88%EB%9D%BD%ED%95%A8`,children:t.jsx(n.code,{children:`/midnightthoughts comfort`})}),` 명령어로 게임 안에서 결과를 볼 수 있습니다.`]}),`
`,t.jsx(n.h2,{id:`블록-목록`,children:`블록 목록`}),`
`,t.jsxs(l,{children:[t.jsx(c,{label:`조명`,children:t.jsx(r,{category:`lighting`})}),t.jsx(c,{label:`카펫`,children:t.jsx(r,{category:`carpet`})}),t.jsx(c,{label:`가구`,children:t.jsx(r,{category:`furniture`})}),t.jsx(c,{label:`장식`,children:t.jsx(r,{category:`decoration`})}),t.jsx(c,{label:`벽과 지붕`,children:t.jsx(r,{category:`structure`})}),t.jsx(c,{label:`으스스한 장식`,children:t.jsx(r,{category:`macabre`})}),t.jsx(c,{label:`적대적 블록`,children:t.jsx(r,{category:`hostile`})}),t.jsx(c,{label:`어두운 돌`,children:t.jsx(r,{category:`dark`})})]})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as headings};