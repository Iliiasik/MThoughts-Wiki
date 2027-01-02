import{t as e}from"./jsx-runtime-D5cxsdgm.js";var t=e(),n=[{id:`普通夜晚`,text:`普通夜晚`,depth:2},{id:`噩梦`,text:`噩梦`,depth:2},{id:`幻灯片`,text:`幻灯片`,depth:2},{id:`显示时间`,text:`显示时间`,depth:3},{id:`聊天和消息`,text:`聊天和消息`,depth:2},{id:`选项`,text:`选项`,depth:2}];function r(e){let n={a:`a`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Options:r,Shot:i,Sprite:o,Sprites:s}=n;return r||a(`Options`,!0),i||a(`Shot`,!0),o||a(`Sprite`,!0),s||a(`Sprites`,!0),t.jsxs(t.Fragment,{children:[t.jsx(n.p,{children:`玩家躺在床上时，覆盖层会遮住屏幕。上面有一幅图像、一行称为幻灯片的文字，以及显示幻灯片剩余时间的细条。背后的世界会变暗，准星会隐藏。`}),`
`,t.jsx(i,{name:`overlay-night`,alt:`带有满月、行星和幻灯片的睡眠覆盖层`}),`
`,t.jsx(n.h2,{id:`普通夜晚`,children:`普通夜晚`}),`
`,t.jsx(n.p,{children:`图像是当前月相的月亮。`}),`
`,t.jsxs(s,{children:[t.jsx(o,{name:`moon_phases/full_moon`,label:`满月`}),t.jsx(o,{name:`moon_phases/waning_gibbous`,label:`亏凸月`}),t.jsx(o,{name:`moon_phases/last_quarter`,label:`下弦月`}),t.jsx(o,{name:`moon_phases/waning_crescent`,label:`残月`}),t.jsx(o,{name:`moon_phases/new_moon`,label:`新月`}),t.jsx(o,{name:`moon_phases/waxing_crescent`,label:`娥眉月`}),t.jsx(o,{name:`moon_phases/first_quarter`,label:`上弦月`}),t.jsx(o,{name:`moon_phases/waxing_gibbous`,label:`盈凸月`})]}),`
`,t.jsx(n.p,{children:`星尘在文字后面飘动，会避开月亮和幻灯片。远处的行星和恒星时隐时现，越大的越少见，移动也越慢。`}),`
`,t.jsx(n.h2,{id:`噩梦`,children:`噩梦`}),`
`,t.jsxs(n.p,{children:[`在`,t.jsx(n.a,{href:`./comfort-system.md#%E8%88%92%E9%80%82%E5%BA%A6%E7%9A%84%E5%BD%B1%E5%93%8D`,children:`舒适度`}),`低的地方，夜晚会变成噩梦。头骨取代月亮，屏幕边缘泛起跳动的红光，幻灯片来自专门的类别。此时不显示星尘和太空物体。`]}),`
`,t.jsx(i,{name:`overlay-nightmare`,alt:`噩梦期间带有头骨和红光的睡眠覆盖层`}),`
`,t.jsx(n.h2,{id:`幻灯片`,children:`幻灯片`}),`
`,t.jsx(n.p,{children:`普通夜晚里，每张幻灯片的类别是随机的。`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`类别`}),t.jsx(n.th,{children:`概率`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`知识`}),t.jsx(n.td,{children:`40%`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`传说`}),t.jsx(n.td,{children:`30%`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`超现实`}),t.jsx(n.td,{children:`30%`})]})]})]}),`
`,t.jsx(n.p,{children:`在此之前，每张幻灯片都有 5% 的概率来自稀有的“特殊”类别。`}),`
`,t.jsx(n.p,{children:`一张幻灯片在所属类别显示过一半之前不会重复，噩梦则为三分之一。`}),`
`,t.jsxs(n.p,{children:[`幻灯片以游戏语言显示，见`,t.jsx(n.a,{href:`./languages.md`,children:`语言`}),`。服务器可以添加自己的幻灯片，见`,t.jsx(n.a,{href:`./custom-facts.md`,children:`自定义幻灯片`}),`。`]}),`
`,t.jsx(n.h3,{id:`显示时间`,children:`显示时间`}),`
`,t.jsxs(n.p,{children:[`文字越长，显示越久，范围由`,t.jsx(n.a,{href:`#%E9%80%89%E9%A1%B9`,children:`选项`}),`中的最短时间和最长时间决定：`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`最短的十分之一幻灯片使用最短时间`}),`
`,t.jsx(n.li,{children:`最长的十分之一使用最长时间`}),`
`,t.jsx(n.li,{children:`其余的介于两者之间`}),`
`]}),`
`,t.jsx(n.p,{children:`上一张幻灯片完全淡出后，下一张才会淡入。屏幕放不下的文字会缩小。`}),`
`,t.jsx(n.h2,{id:`聊天和消息`,children:`聊天和消息`}),`
`,t.jsx(n.p,{children:`覆盖层显示时，聊天会隐藏，也不响应鼠标。标题和动作栏文字同样会隐藏。玩家起床后全部恢复。`}),`
`,t.jsxs(n.p,{children:[`关于睡觉玩家的原版消息由服务器隐藏，见`,t.jsx(n.a,{href:`./for-servers.md#%E5%8E%9F%E7%89%88%E7%9D%A1%E7%9C%A0%E6%B6%88%E6%81%AF`,children:`服务器指南`}),`。`]}),`
`,t.jsx(n.h2,{id:`选项`,children:`选项`}),`
`,t.jsx(n.p,{children:`这些选项在配置菜单的“睡眠覆盖层”标签页中，旁边有实时预览。`}),`
`,t.jsx(i,{name:`menu-sleep-overlay`,alt:`带有两个预览的配置菜单“睡眠覆盖层”标签页`}),`
`,t.jsx(r,{section:`sleepOverlay`})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as headings};