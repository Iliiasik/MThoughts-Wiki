import{t as e}from"./jsx-runtime-D5cxsdgm.js";var t=e(),n=[{id:`安装`,text:`安装`,depth:2},{id:`谁能获得早晨的奖励`,text:`谁能获得早晨的奖励`,depth:2},{id:`睡眠玩家-hud`,text:`睡眠玩家 HUD`,depth:2},{id:`幻翼`,text:`幻翼`,depth:2},{id:`原版睡眠消息`,text:`原版睡眠消息`,depth:2},{id:`修改设置`,text:`修改设置`,depth:2},{id:`服务器选项`,text:`服务器选项`,depth:2},{id:`负载`,text:`负载`,depth:2}];function r(e){let n={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...e.components},{Options:r,Shot:i,SleepingPlayersHud:o}=n;return r||a(`Options`,!0),i||a(`Shot`,!0),o||a(`SleepingPlayersHud`,!0),t.jsxs(t.Fragment,{children:[t.jsx(n.h2,{id:`安装`,children:`安装`}),`
`,t.jsx(n.p,{children:`模组需要安装在服务器和每个客户端上，且版本相同。没有模组或版本不同的客户端连接时会被拒绝，提示信息中会写明服务器的版本。`}),`
`,t.jsx(n.h2,{id:`谁能获得早晨的奖励`,children:`谁能获得早晨的奖励`}),`
`,t.jsxs(n.p,{children:[`模组遵循原版游戏规则 `,t.jsx(n.code,{children:`playersSleepingPercentage`}),`。该值低于 100 时，部分玩家睡觉就能为所有人跳过夜晚。`]}),`
`,t.jsxs(n.p,{children:[`只有睡过觉的玩家才能获得`,t.jsx(n.a,{href:`./summary-screen.md`,children:`总结`}),`、`,t.jsx(n.a,{href:`./well-rested.md`,children:`充分休息`}),`和`,t.jsx(n.a,{href:`./player-statistics.md#%E6%AF%8F%E6%97%A5%E7%BB%8F%E9%AA%8C`,children:`经验`}),`。雷暴、其他维度和睡眠模组可能改变到来的时间，见`,t.jsx(n.a,{href:`./summary-screen.md#%E6%80%BB%E7%BB%93%E4%BD%95%E6%97%B6%E5%88%B0%E6%9D%A5`,children:`总结何时到来`}),`。`]}),`
`,t.jsx(n.h2,{id:`睡眠玩家-hud`,children:`睡眠玩家 HUD`}),`
`,t.jsxs(n.p,{children:[`只要主世界有一名玩家在睡觉，就会出现一块小牌子，显示有多少人躺在床上。旁观者不计入。外观随`,t.jsx(n.a,{href:`./themes.md`,children:`主题`}),`变化：`]}),`
`,t.jsx(o,{}),`
`,t.jsxs(n.p,{children:[`牌子位于左上角，或右上角的效果图标下方。打开 `,t.jsx(n.code,{children:`F3`}),` 界面时会隐藏，按 `,t.jsx(n.code,{children:`F1`}),` 时与其他界面元素一起消失。`]}),`
`,t.jsx(n.h2,{id:`幻翼`,children:`幻翼`}),`
`,t.jsx(n.p,{children:`在原版中，跳过夜晚只会重置睡过觉的玩家的幻翼计时，因此没睡的玩家第二晚可能遇到幻翼。`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`为未睡觉的玩家重置幻翼计时`}),`会重置该维度中除旁观者外所有玩家的计时。`]}),`
`,t.jsx(n.h2,{id:`原版睡眠消息`,children:`原版睡眠消息`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`隐藏原版睡眠提示`}),`会屏蔽关于睡觉人数和跳过夜晚的消息。睡眠玩家 HUD 会显示同样的信息。`]}),`
`,t.jsx(n.h2,{id:`修改设置`,children:`修改设置`}),`
`,t.jsxs(n.p,{children:[`拥有 2 级权限的管理员可以在`,t.jsx(n.a,{href:`./config.md#%E9%85%8D%E7%BD%AE%E8%8F%9C%E5%8D%95`,children:`配置菜单`}),`中修改服务器设置，无需访问服务器文件。新值会保存在服务器上，并立即发送给所有玩家。`]}),`
`,t.jsxs(n.p,{children:[`也可以手动编辑 `,t.jsx(n.code,{children:`config/midnightthoughts/midnightthoughts.json`}),`，再用 `,t.jsx(n.code,{children:`/midnightthoughts reload config`}),` 应用。`]}),`
`,t.jsxs(n.p,{children:[`玩家使用服务器的设置。只有`,t.jsx(n.a,{href:`./config.md#%E6%9C%8D%E5%8A%A1%E5%99%A8%E8%AE%BE%E7%BD%AE%E4%B8%8E%E4%B8%AA%E4%BA%BA%E8%AE%BE%E7%BD%AE`,children:`个人设置`}),`来自他们自己的文件。`]}),`
`,t.jsx(n.h2,{id:`服务器选项`,children:`服务器选项`}),`
`,t.jsx(i,{name:`menu-server`,alt:`配置菜单的“服务器行为”标签页`}),`
`,t.jsx(r,{section:`server`}),`
`,t.jsx(r,{section:`ui`,only:`hideSleepingPlayersHud sleepingPlayersHudPosition`}),`
`,t.jsx(n.h2,{id:`负载`,children:`负载`}),`
`,t.jsx(n.p,{children:`玩家上床时，以及用舒适度提示查看床铺时，会检测舒适度。正在睡觉的玩家，其结果会保留 5 秒。`}),`
`,t.jsxs(n.p,{children:[`开销随`,t.jsx(n.strong,{children:`舒适度检测半径`}),`增加：5 格最多检查 1331 个方块，8 格最多检查 4913 个。`]}),`
`,t.jsx(n.p,{children:`关闭的功能不会做任何工作：`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`关闭覆盖层后，不会向玩家发送幻灯片。`}),`
`,t.jsx(n.li,{children:`隐藏的 HUD 不会收到定期更新。`}),`
`,t.jsx(n.li,{children:`总结、MVP 和经验都关闭时，不会记录统计。`}),`
`]})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as headings};