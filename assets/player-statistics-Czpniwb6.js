import{t as e}from"./jsx-runtime-D5cxsdgm.js";var t=e(),n=[{id:`points`,text:`Points`,depth:2},{id:`mvp`,text:`MVP`,depth:2},{id:`experience-for-the-day`,text:`Experience for the day`,depth:2},{id:`records`,text:`Records`,depth:2},{id:`options`,text:`Options`,depth:2},{id:`points-per-action`,text:`Points per action`,depth:3},{id:`mvp-of-the-night`,text:`MVP of the night`,depth:3},{id:`experience`,text:`Experience`,depth:3},{id:`storage`,text:`Storage`,depth:2}];function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Options:r,Shot:i,SummaryCard:o}=n;return r||a(`Options`,!0),i||a(`Shot`,!0),o||a(`SummaryCard`,!0),t.jsxs(t.Fragment,{children:[t.jsxs(n.p,{children:[`The mod counts six statistics for every player and shows them on the `,t.jsx(n.a,{href:`./summary-screen.md`,children:`summary card`}),`.`]}),`
`,t.jsx(o,{}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Statistic`}),t.jsx(n.th,{children:`What is counted`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Mined`}),t.jsx(n.td,{children:`Blocks mined`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Walked`}),t.jsx(n.td,{children:`Distance in blocks, on foot, swimming, flying, with an elytra, in boats and minecarts, on horses, pigs and striders`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Killed`}),t.jsx(n.td,{children:`Mobs killed`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Died`}),t.jsx(n.td,{children:`Deaths`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Jumped`}),t.jsx(n.td,{children:`Jumps`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Dealt`}),t.jsx(n.td,{children:`Damage dealt`})]})]})]}),`
`,t.jsx(n.p,{children:`Each player has their own counter, which starts after the last night they slept through. When other players sleep and this one does not, it keeps running. Leaving the server and restarts do not reset it.`}),`
`,t.jsx(n.p,{children:`In a world that existed before the mod was installed, counting starts when the player first joins with the mod.`}),`
`,t.jsx(n.h2,{id:`points`,children:`Points`}),`
`,t.jsx(n.p,{children:`The statistics are turned into points. The MVP and the experience both use them.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`During the day`}),t.jsx(n.th,{children:`Points`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Every 100 blocks travelled`}),t.jsx(n.td,{children:`+2`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Every block mined`}),t.jsx(n.td,{children:`+3`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Every mob killed`}),t.jsx(n.td,{children:`+15`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Every 10 jumps`}),t.jsx(n.td,{children:`+1`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Every death`}),t.jsx(n.td,{children:`-30`})]})]})]}),`
`,t.jsx(n.p,{children:`Only full hundreds of blocks and full tens of jumps count, and the score never goes below 0.`}),`
`,t.jsx(n.h2,{id:`mvp`,children:`MVP`}),`
`,t.jsxs(n.p,{children:[`The MVP is the player with the highest score among those who woke up together. They wake up with `,t.jsx(n.a,{href:`./well-rested.md`,children:`Well Rested`}),` level 5 at any comfort, for 21 minutes, and their card comes first on the summary screen.`]}),`
`,t.jsx(n.p,{children:`The night has no MVP when:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`only one player slept`}),`
`,t.jsx(n.li,{children:`nobody scored at least 10 points`}),`
`,t.jsx(n.li,{children:`two or more players share the highest score`}),`
`]}),`
`,t.jsx(n.h2,{id:`experience-for-the-day`,children:`Experience for the day`}),`
`,t.jsx(n.p,{children:`In the morning every player who slept receives experience for their own points, in single player too. Being the MVP does not change it. One point is worth 0.03 experience, and the fraction is dropped.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`During the day`}),t.jsx(n.th,{children:`Points`}),t.jsx(n.th,{children:`Experience`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`2000 blocks travelled`}),t.jsx(n.td,{children:`40`}),t.jsx(n.td,{children:`1`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`20 mobs killed`}),t.jsx(n.td,{children:`300`}),t.jsx(n.td,{children:`9`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`500 blocks mined`}),t.jsx(n.td,{children:`1500`}),t.jsx(n.td,{children:`45`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`2000 blocks mined`}),t.jsx(n.td,{children:`6000`}),t.jsx(n.td,{children:`180`})]})]})]}),`
`,t.jsxs(n.p,{children:[`In packs with mob farms or tools that mine many blocks at once, one day can bring thousands of points. `,t.jsx(n.strong,{children:`Experience limit per sleep`}),` caps what a single sleep can give.`]}),`
`,t.jsx(n.h2,{id:`records`,children:`Records`}),`
`,t.jsx(n.p,{children:`The mod keeps three personal records: distance, blocks mined and mobs killed. Beating one gives an achievement on the summary card. The first night with the mod never gives a record.`}),`
`,t.jsx(n.h2,{id:`options`,children:`Options`}),`
`,t.jsx(n.p,{children:`The options are on the Scoring tab of the config menu.`}),`
`,t.jsx(i,{name:`menu-scoring`,alt:`Scoring tab of the config menu`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`With `,t.jsx(n.strong,{children:`Daily summary screen`}),` OFF, records and `,t.jsx(n.a,{href:`./custom-achievements.md`,children:`custom achievements`}),` are not counted.`]}),`
`,t.jsx(n.li,{children:`With the summary, the MVP and the experience all switched off, nothing is counted. When one of them is switched back on, counting starts from zero.`}),`
`]}),`
`,t.jsx(n.h3,{id:`points-per-action`,children:`Points per action`}),`
`,t.jsx(r,{section:`scoring`}),`
`,t.jsx(n.h3,{id:`mvp-of-the-night`,children:`MVP of the night`}),`
`,t.jsx(r,{section:`scoring.mvp`}),`
`,t.jsx(n.h3,{id:`experience`,children:`Experience`}),`
`,t.jsx(r,{section:`scoring.experience`}),`
`,t.jsx(n.h2,{id:`storage`,children:`Storage`}),`
`,t.jsxs(n.p,{children:[`Counters, records and received achievements are stored per world, in `,t.jsx(n.code,{children:`midnightthoughts_stats.json`}),` in the world folder.`]})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as headings};