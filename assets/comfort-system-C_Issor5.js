import{t as e}from"./jsx-runtime-D5cxsdgm.js";var t=e(),n=[{id:`查看床铺`,text:`查看床铺`,depth:2},{id:`类别`,text:`类别`,depth:2},{id:`舒适度的影响`,text:`舒适度的影响`,depth:2},{id:`禁止睡觉`,text:`禁止睡觉`,depth:3},{id:`选项`,text:`选项`,depth:2},{id:`权重`,text:`权重`,depth:3},{id:`添加方块`,text:`添加方块`,depth:2},{id:`方块列表`,text:`方块列表`,depth:2}];function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Blocks:r,ComfortTooltip:i,Options:o,Shot:s,Tab:c,Tabs:l}=n;return r||a(`Blocks`,!0),i||a(`ComfortTooltip`,!0),o||a(`Options`,!0),s||a(`Shot`,!0),c||a(`Tab`,!0),l||a(`Tabs`,!0),t.jsxs(t.Fragment,{children:[t.jsx(n.p,{children:`舒适度是对玩家睡觉地点的评分。玩家躺下时，模组会扫描床头周围 5 格内的方块并累加分数。分数决定三件事：`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`早上获得的`,t.jsx(n.a,{href:`./well-rested.md`,children:`充分休息`}),`等级`]}),`
`,t.jsx(n.li,{children:`夜里会不会做噩梦`}),`
`,t.jsx(n.li,{children:t.jsx(n.a,{href:`#%E7%A6%81%E6%AD%A2%E7%9D%A1%E8%A7%89`,children:`能不能在这里睡觉`})}),`
`]}),`
`,t.jsx(n.p,{children:`舒适度只在玩家躺下时测量一次，整晚不再变化。`}),`
`,t.jsx(n.h2,{id:`查看床铺`,children:`查看床铺`}),`
`,t.jsx(n.p,{children:`潜行时看向床铺，会显示舒适度提示。`}),`
`,t.jsx(i,{found:`lighting carpet furniture structure`}),`
`,t.jsx(i,{found:`macabre`}),`
`,t.jsx(n.p,{children:`提示中包含：`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`用五个格子表示的等级`}),`
`,t.jsx(n.li,{children:`所有提高舒适度的类别，缺少的会变暗`}),`
`,t.jsx(n.li,{children:`降低舒适度的类别，仅在床边有这类方块时显示`}),`
`,t.jsx(n.li,{children:`结果：安稳入睡、噩梦或无法睡觉`}),`
`]}),`
`,t.jsx(n.h2,{id:`类别`,children:`类别`}),`
`,t.jsx(n.p,{children:`方块分为八个类别。床边找到的每个类别只计一次权重，所以挂一盏灯笼的房间和挂二十盏的房间一样舒适。`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`类别`}),t.jsx(n.th,{children:`方块`}),t.jsx(n.th,{children:`权重`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`照明`}),t.jsx(n.td,{children:`火把、灯笼、蜡烛等光源`}),t.jsx(n.td,{children:`+1`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`地毯`}),t.jsx(n.td,{children:`各种颜色的地毯、覆地苔藓`}),t.jsx(n.td,{children:`+1`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`家具`}),t.jsx(n.td,{children:`书架、箱子、工作方块、炼药锅`}),t.jsx(n.td,{children:`+1`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`装饰`}),t.jsx(n.td,{children:`花盆，有没有植物都算`}),t.jsx(n.td,{children:`+1`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`墙壁和屋顶`}),t.jsx(n.td,{children:`玻璃、门、活板门`}),t.jsx(n.td,{children:`+1`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`阴森装饰`}),t.jsx(n.td,{children:`头颅、骨块、蜘蛛网、凋灵玫瑰`}),t.jsx(n.td,{children:`-1`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`敌对方块`}),t.jsx(n.td,{children:`刷怪笼、灵魂沙、下界岩`}),t.jsx(n.td,{children:`-1`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`深色石头`}),t.jsx(n.td,{children:`深板岩、黑曜石、幽匿方块`}),t.jsx(n.td,{children:`-1`})]})]})]}),`
`,t.jsxs(n.p,{children:[`按这些权重，舒适度的范围是 -3 到 +5。每个类别的全部方块见`,t.jsx(n.a,{href:`#%E6%96%B9%E5%9D%97%E5%88%97%E8%A1%A8`,children:`方块列表`}),`。`]}),`
`,t.jsx(n.h2,{id:`舒适度的影响`,children:`舒适度的影响`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`舒适度`}),t.jsx(n.th,{children:`夜晚`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`1 到 5`}),t.jsx(n.td,{children:`普通夜晚，早上获得同等级的充分休息`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`0`}),t.jsx(n.td,{children:`普通夜晚，没有充分休息`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`-1`}),t.jsx(n.td,{children:`噩梦`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`-2 及以下`}),t.jsx(n.td,{children:`玩家无法睡觉`})]})]})]}),`
`,t.jsx(n.p,{children:`即使权重让舒适度超过 5，充分休息也停在 5 级。`}),`
`,t.jsx(n.h3,{id:`禁止睡觉`,children:`禁止睡觉`}),`
`,t.jsx(n.p,{children:`无法睡觉时，玩家会看到“你无法在如此可怕的地方入睡……”。舒适度提示会提前告知：`}),`
`,t.jsx(i,{found:`macabre hostile`}),`
`,t.jsx(n.p,{children:`这项检查先于噩梦，所以同时满足两个条件的地方只会禁止睡觉。`}),`
`,t.jsx(n.h2,{id:`选项`,children:`选项`}),`
`,t.jsx(n.p,{children:`这些选项在配置菜单的“舒适度”标签页中。`}),`
`,t.jsx(s,{name:`menu-comfort`,alt:`配置菜单的“舒适度”标签页`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`关闭`,t.jsx(n.strong,{children:`在糟糕的地方禁止睡觉`}),`后，玩家可以在任何地方睡觉，最糟糕的地方则会带来噩梦。`]}),`
`,t.jsxs(n.li,{children:[`关闭`,t.jsx(n.strong,{children:`噩梦`}),`后，舒适度低的夜晚与普通夜晚相同，但没有充分休息。`]}),`
`,t.jsxs(n.li,{children:[`关闭`,t.jsx(n.strong,{children:`舒适度评分`}),`后，舒适度始终为 0。不会有噩梦，也不会禁止睡觉，只有 `,t.jsx(n.a,{href:`./player-statistics.md#mvp`,children:`MVP`}),` 能获得充分休息。`]}),`
`]}),`
`,t.jsx(o,{section:`comfort`}),`
`,t.jsx(o,{section:`personal`,only:`showComfortTooltip`}),`
`,t.jsx(n.h3,{id:`权重`,children:`权重`}),`
`,t.jsx(n.p,{children:`权重可以是负数或正数。权重为 0 的类别不产生任何影响。`}),`
`,t.jsx(o,{section:`comfort.weights`}),`
`,t.jsx(n.h2,{id:`添加方块`,children:`添加方块`}),`
`,t.jsx(n.p,{children:`每个类别都是一个方块标签，数据包可以加入原版或其他模组的方块。`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`类别`}),t.jsx(n.th,{children:`标签`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`照明`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`midnightthoughts:comfort_lighting`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`地毯`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`midnightthoughts:comfort_carpet`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`家具`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`midnightthoughts:comfort_furniture`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`装饰`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`midnightthoughts:comfort_decoration`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`墙壁和屋顶`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`midnightthoughts:comfort_structure`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`阴森装饰`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`midnightthoughts:comfort_macabre`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`敌对方块`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`midnightthoughts:comfort_hostile`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`深色石头`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`midnightthoughts:comfort_dark`})})]})]})]}),`
`,t.jsx(n.p,{children:`文件夹名称取决于 Minecraft 版本：`}),`
`,t.jsxs(l,{sync:`version`,children:[t.jsx(c,{label:`1.21.1`,children:t.jsx(n.pre,{className:`shiki midnight`,style:{backgroundColor:`var(--code-background)`,color:`var(--code-foreground)`},tabIndex:`0`,children:t.jsx(n.code,{children:t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`data/midnightthoughts/tags/block/comfort_furniture.json`})})})})}),t.jsx(c,{label:`1.20.1`,children:t.jsx(n.pre,{className:`shiki midnight`,style:{backgroundColor:`var(--code-background)`,color:`var(--code-foreground)`},tabIndex:`0`,children:t.jsx(n.code,{children:t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`data/midnightthoughts/tags/blocks/comfort_furniture.json`})})})})})]}),`
`,t.jsx(n.pre,{className:`shiki midnight`,style:{backgroundColor:`var(--code-background)`,color:`var(--code-foreground)`},tabIndex:`0`,children:t.jsxs(n.code,{children:[t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{style:{color:`var(--code-foreground)`},children:`{`})}),`
`,t.jsxs(n.span,{className:`line`,children:[t.jsx(n.span,{style:{color:`var(--code-token-keyword)`},children:`  "replace"`}),t.jsx(n.span,{style:{color:`var(--code-token-punctuation)`},children:`:`}),t.jsx(n.span,{style:{color:`var(--code-token-constant)`},children:` false`}),t.jsx(n.span,{style:{color:`var(--code-token-punctuation)`},children:`,`})]}),`
`,t.jsxs(n.span,{className:`line`,children:[t.jsx(n.span,{style:{color:`var(--code-token-keyword)`},children:`  "values"`}),t.jsx(n.span,{style:{color:`var(--code-token-punctuation)`},children:`:`}),t.jsx(n.span,{style:{color:`var(--code-foreground)`},children:` [`})]}),`
`,t.jsxs(n.span,{className:`line`,children:[t.jsx(n.span,{style:{color:`var(--code-token-string-expression)`},children:`    "minecraft:composter"`}),t.jsx(n.span,{style:{color:`var(--code-token-punctuation)`},children:`,`})]}),`
`,t.jsxs(n.span,{className:`line`,children:[t.jsx(n.span,{style:{color:`var(--code-foreground)`},children:`    { `}),t.jsx(n.span,{style:{color:`var(--code-token-keyword)`},children:`"id"`}),t.jsx(n.span,{style:{color:`var(--code-token-punctuation)`},children:`:`}),t.jsx(n.span,{style:{color:`var(--code-token-string-expression)`},children:` "examplemod:oak_chair"`}),t.jsx(n.span,{style:{color:`var(--code-token-punctuation)`},children:`,`}),t.jsx(n.span,{style:{color:`var(--code-token-keyword)`},children:` "required"`}),t.jsx(n.span,{style:{color:`var(--code-token-punctuation)`},children:`:`}),t.jsx(n.span,{style:{color:`var(--code-token-constant)`},children:` false`}),t.jsx(n.span,{style:{color:`var(--code-foreground)`},children:` }`})]}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{style:{color:`var(--code-foreground)`},children:`  ]`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{style:{color:`var(--code-foreground)`},children:`}`})})]})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`设为 `,t.jsx(n.code,{children:`"replace": false`}),` 时，方块会加入默认列表。设为 `,t.jsx(n.code,{children:`true`}),` 时会替换整个列表。`]}),`
`,t.jsxs(n.li,{children:[`带有 `,t.jsx(n.code,{children:`"required": false`}),` 的条目在对应模组未安装时会被跳过。不写这一项，整个标签都无法加载。`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`管理员可以用命令 `,t.jsx(n.a,{href:`./commands.md#%E8%88%92%E9%80%82%E5%BA%A6`,children:t.jsx(n.code,{children:`/midnightthoughts comfort`})}),` 在游戏中查看结果。`]}),`
`,t.jsx(n.h2,{id:`方块列表`,children:`方块列表`}),`
`,t.jsxs(l,{children:[t.jsx(c,{label:`照明`,children:t.jsx(r,{category:`lighting`})}),t.jsx(c,{label:`地毯`,children:t.jsx(r,{category:`carpet`})}),t.jsx(c,{label:`家具`,children:t.jsx(r,{category:`furniture`})}),t.jsx(c,{label:`装饰`,children:t.jsx(r,{category:`decoration`})}),t.jsx(c,{label:`墙壁和屋顶`,children:t.jsx(r,{category:`structure`})}),t.jsx(c,{label:`阴森装饰`,children:t.jsx(r,{category:`macabre`})}),t.jsx(c,{label:`敌对方块`,children:t.jsx(r,{category:`hostile`})}),t.jsx(c,{label:`深色石头`,children:t.jsx(r,{category:`dark`})})]})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as headings};