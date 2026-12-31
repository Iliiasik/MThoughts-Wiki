import{t as e}from"./jsx-runtime-D5cxsdgm.js";var t=e(),n=[{id:`分数`,text:`分数`,depth:2},{id:`mvp`,text:`MVP`,depth:2},{id:`每日经验`,text:`每日经验`,depth:2},{id:`纪录`,text:`纪录`,depth:2},{id:`选项`,text:`选项`,depth:2},{id:`每种行为的分数`,text:`每种行为的分数`,depth:3},{id:`夜晚-mvp`,text:`夜晚 MVP`,depth:3},{id:`经验`,text:`经验`,depth:3},{id:`存储`,text:`存储`,depth:2}];function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Options:r,Shot:i,SummaryCard:o}=n;return r||a(`Options`,!0),i||a(`Shot`,!0),o||a(`SummaryCard`,!0),t.jsxs(t.Fragment,{children:[t.jsxs(n.p,{children:[`模组为每位玩家记录六项统计，并显示在`,t.jsx(n.a,{href:`./summary-screen.md`,children:`总结卡片`}),`上。`]}),`
`,t.jsx(o,{}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`统计项`}),t.jsx(n.th,{children:`记录的内容`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`挖掘`}),t.jsx(n.td,{children:`挖掘的方块`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`行走`}),t.jsx(n.td,{children:`以格为单位的距离，包括步行、游泳、飞行、鞘翅、船、矿车、马、猪和炽足兽`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`击杀`}),t.jsx(n.td,{children:`击杀的生物`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`死亡`}),t.jsx(n.td,{children:`死亡次数`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`跳跃`}),t.jsx(n.td,{children:`跳跃次数`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`造成`}),t.jsx(n.td,{children:`造成的伤害`})]})]})]}),`
`,t.jsx(n.p,{children:`每位玩家都有自己的计数器，从上一次睡到天亮的夜晚之后开始计数。其他人睡觉而该玩家没睡时，计数继续。离开服务器或重启都不会清零。`}),`
`,t.jsx(n.p,{children:`如果世界在安装模组之前就已存在，则从玩家首次带着模组进入时开始计数。`}),`
`,t.jsx(n.h2,{id:`分数`,children:`分数`}),`
`,t.jsx(n.p,{children:`统计会换算成分数，MVP 和经验都使用这些分数。`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`白天的行为`}),t.jsx(n.th,{children:`分数`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`每移动 100 格`}),t.jsx(n.td,{children:`+2`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`每挖掘一个方块`}),t.jsx(n.td,{children:`+3`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`每击杀一只生物`}),t.jsx(n.td,{children:`+15`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`每跳跃 10 次`}),t.jsx(n.td,{children:`+1`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`每次死亡`}),t.jsx(n.td,{children:`-30`})]})]})]}),`
`,t.jsx(n.p,{children:`不足 100 格和不足 10 次跳跃的部分不计，分数不会低于 0。`}),`
`,t.jsx(n.h2,{id:`mvp`,children:`MVP`}),`
`,t.jsxs(n.p,{children:[`MVP 是一同醒来的玩家中分数最高的人。无论舒适度如何，都会获得 21 分钟的 5 级`,t.jsx(n.a,{href:`./well-rested.md`,children:`充分休息`}),`，其卡片在总结界面中排在最前。`]}),`
`,t.jsx(n.p,{children:`以下情况当晚没有 MVP：`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`只有一名玩家睡觉`}),`
`,t.jsx(n.li,{children:`没有人达到 10 分`}),`
`,t.jsx(n.li,{children:`两名或更多玩家并列最高分`}),`
`]}),`
`,t.jsx(n.h2,{id:`每日经验`,children:`每日经验`}),`
`,t.jsx(n.p,{children:`早上，每位睡过觉的玩家都会按自己的分数获得经验，单人游戏也一样。是否为 MVP 不影响经验。1 分等于 0.03 点经验，小数部分舍去。`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`白天的行为`}),t.jsx(n.th,{children:`分数`}),t.jsx(n.th,{children:`经验`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`移动 2000 格`}),t.jsx(n.td,{children:`40`}),t.jsx(n.td,{children:`1`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`击杀 20 只生物`}),t.jsx(n.td,{children:`300`}),t.jsx(n.td,{children:`9`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`挖掘 500 个方块`}),t.jsx(n.td,{children:`1500`}),t.jsx(n.td,{children:`45`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`挖掘 2000 个方块`}),t.jsx(n.td,{children:`6000`}),t.jsx(n.td,{children:`180`})]})]})]}),`
`,t.jsxs(n.p,{children:[`在带有刷怪场或能一次挖掘大量方块的工具的整合包中，一天可能获得数千分。`,t.jsx(n.strong,{children:`每次睡眠的经验上限`}),`用来限制一次睡眠能获得的经验。`]}),`
`,t.jsx(n.h2,{id:`纪录`,children:`纪录`}),`
`,t.jsx(n.p,{children:`模组保存三项个人纪录：移动距离、挖掘的方块和击杀的生物。打破纪录会在总结卡片上显示成就。安装模组后的第一晚不会产生纪录。`}),`
`,t.jsx(n.h2,{id:`选项`,children:`选项`}),`
`,t.jsx(n.p,{children:`这些选项在配置菜单的“计分”标签页中。`}),`
`,t.jsx(i,{name:`menu-scoring`,alt:`配置菜单的“计分”标签页`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`关闭`,t.jsx(n.strong,{children:`每日总结界面`}),`后，不会记录纪录和`,t.jsx(n.a,{href:`./custom-achievements.md`,children:`自定义成就`}),`。`]}),`
`,t.jsx(n.li,{children:`总结、MVP 和经验全部关闭时，不会记录任何内容。重新开启其中一项后，从零开始计数。`}),`
`]}),`
`,t.jsx(n.h3,{id:`每种行为的分数`,children:`每种行为的分数`}),`
`,t.jsx(r,{section:`scoring`}),`
`,t.jsx(n.h3,{id:`夜晚-mvp`,children:`夜晚 MVP`}),`
`,t.jsx(r,{section:`scoring.mvp`}),`
`,t.jsx(n.h3,{id:`经验`,children:`经验`}),`
`,t.jsx(r,{section:`scoring.experience`}),`
`,t.jsx(n.h2,{id:`存储`,children:`存储`}),`
`,t.jsxs(n.p,{children:[`计数器、纪录和已获得的成就按世界分别保存在世界文件夹的 `,t.jsx(n.code,{children:`midnightthoughts_stats.json`}),` 中。`]})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as headings};