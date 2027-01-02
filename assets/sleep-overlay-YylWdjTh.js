import{t as e}from"./jsx-runtime-D5cxsdgm.js";var t=e(),n=[{id:`평범한-밤`,text:`평범한 밤`,depth:2},{id:`악몽`,text:`악몽`,depth:2},{id:`슬라이드`,text:`슬라이드`,depth:2},{id:`화면에-머무는-시간`,text:`화면에 머무는 시간`,depth:3},{id:`채팅과-메시지`,text:`채팅과 메시지`,depth:2},{id:`옵션`,text:`옵션`,depth:2}];function r(e){let n={a:`a`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Options:r,Shot:i,Sprite:o,Sprites:s}=n;return r||a(`Options`,!0),i||a(`Shot`,!0),o||a(`Sprite`,!0),s||a(`Sprites`,!0),t.jsxs(t.Fragment,{children:[t.jsx(n.p,{children:`오버레이는 플레이어가 침대에 있는 동안 화면을 덮습니다. 이미지, 슬라이드라고 부르는 한 줄의 글, 슬라이드의 남은 시간을 나타내는 얇은 막대가 나옵니다. 뒤의 세계는 어두워지고 조준점은 숨겨집니다.`}),`
`,t.jsx(i,{name:`overlay-night`,alt:`보름달, 행성, 슬라이드가 있는 수면 오버레이`}),`
`,t.jsx(n.h2,{id:`평범한-밤`,children:`평범한 밤`}),`
`,t.jsx(n.p,{children:`이미지는 현재 위상의 달입니다.`}),`
`,t.jsxs(s,{children:[t.jsx(o,{name:`moon_phases/full_moon`,label:`보름달`}),t.jsx(o,{name:`moon_phases/waning_gibbous`,label:`기우는 달`}),t.jsx(o,{name:`moon_phases/last_quarter`,label:`하현달`}),t.jsx(o,{name:`moon_phases/waning_crescent`,label:`그믐달`}),t.jsx(o,{name:`moon_phases/new_moon`,label:`삭`}),t.jsx(o,{name:`moon_phases/waxing_crescent`,label:`초승달`}),t.jsx(o,{name:`moon_phases/first_quarter`,label:`상현달`}),t.jsx(o,{name:`moon_phases/waxing_gibbous`,label:`차오르는 달`})]}),`
`,t.jsx(n.p,{children:`글 뒤로 별 먼지가 떠다니며 달과 슬라이드를 피해 갑니다. 멀리 있는 행성과 별이 나타났다 사라집니다. 큰 것일수록 드물고 느립니다.`}),`
`,t.jsx(n.h2,{id:`악몽`,children:`악몽`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.a,{href:`./comfort-system.md#%EC%95%88%EB%9D%BD%ED%95%A8%EC%9D%B4-%EB%B0%94%EA%BE%B8%EB%8A%94-%EA%B2%83`,children:`안락함`}),`이 낮은 곳에서는 밤이 악몽으로 바뀝니다. 달 대신 해골이 나오고, 화면 가장자리가 붉게 맥동하며, 슬라이드는 전용 범주에서 나옵니다. 별 먼지와 우주 물체는 나오지 않습니다.`]}),`
`,t.jsx(i,{name:`overlay-nightmare`,alt:`해골과 붉은 빛이 있는 악몽 중의 수면 오버레이`}),`
`,t.jsx(n.h2,{id:`슬라이드`,children:`슬라이드`}),`
`,t.jsx(n.p,{children:`평범한 밤에는 슬라이드마다 범주가 무작위로 정해집니다.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`분류`}),t.jsx(n.th,{children:`확률`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`사실`}),t.jsx(n.td,{children:`40%`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`설정`}),t.jsx(n.td,{children:`30%`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`초현실`}),t.jsx(n.td,{children:`30%`})]})]})]}),`
`,t.jsx(n.p,{children:`그 전에 모든 슬라이드는 5% 확률로 드문 “특별” 범주에서 나옵니다.`}),`
`,t.jsx(n.p,{children:`슬라이드는 범주의 절반이 나오기 전까지 반복되지 않습니다. 악몽에서는 3분의 1입니다.`}),`
`,t.jsxs(n.p,{children:[`슬라이드는 게임 언어로 표시됩니다. `,t.jsx(n.a,{href:`./languages.md`,children:`언어`}),`를 참고하세요. 서버는 자체 슬라이드를 추가할 수 있습니다. `,t.jsx(n.a,{href:`./custom-facts.md`,children:`사용자 슬라이드`}),`를 참고하세요.`]}),`
`,t.jsx(n.h3,{id:`화면에-머무는-시간`,children:`화면에 머무는 시간`}),`
`,t.jsxs(n.p,{children:[`글이 길수록 오래 표시되며, `,t.jsx(n.a,{href:`#%EC%98%B5%EC%85%98`,children:`옵션`}),`의 최소 시간과 최대 시간 사이에서 정해집니다.`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`가장 짧은 10분의 1은 최소 시간`}),`
`,t.jsx(n.li,{children:`가장 긴 10분의 1은 최대 시간`}),`
`,t.jsx(n.li,{children:`나머지는 그 사이`}),`
`]}),`
`,t.jsx(n.p,{children:`이전 슬라이드가 완전히 사라진 뒤에 다음 슬라이드가 나타납니다. 화면에 들어가지 않는 글은 작아집니다.`}),`
`,t.jsx(n.h2,{id:`채팅과-메시지`,children:`채팅과 메시지`}),`
`,t.jsx(n.p,{children:`오버레이가 보이는 동안 채팅은 숨겨지고 마우스에 반응하지 않습니다. 제목과 작업 표시줄 글자도 숨겨집니다. 플레이어가 일어나면 모두 돌아옵니다.`}),`
`,t.jsxs(n.p,{children:[`자고 있는 플레이어에 관한 바닐라 메시지는 서버가 숨깁니다. `,t.jsx(n.a,{href:`./for-servers.md#%EB%B0%94%EB%8B%90%EB%9D%BC-%EC%88%98%EB%A9%B4-%EB%A9%94%EC%8B%9C%EC%A7%80`,children:`서버용`}),`을 참고하세요.`]}),`
`,t.jsx(n.h2,{id:`옵션`,children:`옵션`}),`
`,t.jsx(n.p,{children:`설정 메뉴의 “수면 오버레이” 탭에 있으며, 옆에 실시간 미리보기가 나옵니다.`}),`
`,t.jsx(i,{name:`menu-sleep-overlay`,alt:`미리보기 두 개가 있는 설정 메뉴의 “수면 오버레이” 탭`}),`
`,t.jsx(r,{section:`sleepOverlay`})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as headings};