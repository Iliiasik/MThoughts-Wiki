import{t as e}from"./jsx-runtime-D5cxsdgm.js";var t=e(),n=[{id:`installation`,text:`Installation`,depth:2},{id:`who-gets-the-morning-rewards`,text:`Who gets the morning rewards`,depth:2},{id:`sleeping-players-hud`,text:`Sleeping players HUD`,depth:2},{id:`phantoms`,text:`Phantoms`,depth:2},{id:`vanilla-sleep-messages`,text:`Vanilla sleep messages`,depth:2},{id:`changing-settings`,text:`Changing settings`,depth:2},{id:`server-options`,text:`Server options`,depth:2},{id:`load`,text:`Load`,depth:2}];function r(e){let n={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...e.components},{Options:r,Shot:i,SleepingPlayersHud:o}=n;return r||a(`Options`,!0),i||a(`Shot`,!0),o||a(`SleepingPlayersHud`,!0),t.jsxs(t.Fragment,{children:[t.jsx(n.h2,{id:`installation`,children:`Installation`}),`
`,t.jsx(n.p,{children:`The mod is installed on the server and on every client, in the same version. A client without the mod or with another version is refused when it connects, and the message names the version the server runs.`}),`
`,t.jsx(n.h2,{id:`who-gets-the-morning-rewards`,children:`Who gets the morning rewards`}),`
`,t.jsxs(n.p,{children:[`The mod follows the vanilla `,t.jsx(n.code,{children:`playersSleepingPercentage`}),` game rule. When it is below 100, part of the players can skip the night for everyone.`]}),`
`,t.jsxs(n.p,{children:[`The `,t.jsx(n.a,{href:`./summary-screen.md`,children:`summary`}),`, `,t.jsx(n.a,{href:`./well-rested.md`,children:`Well Rested`}),` and the `,t.jsx(n.a,{href:`./player-statistics.md#experience-for-the-day`,children:`experience`}),` go only to the players who slept. Storms, other dimensions and sleep mods can move the moment they arrive, see `,t.jsx(n.a,{href:`./summary-screen.md#when-the-summary-arrives`,children:`when the summary arrives`}),`.`]}),`
`,t.jsx(n.h2,{id:`sleeping-players-hud`,children:`Sleeping players HUD`}),`
`,t.jsxs(n.p,{children:[`While at least one player in the Overworld is asleep, a small plate shows how many of them are in bed. Spectators are not counted. Its look follows the `,t.jsx(n.a,{href:`./themes.md`,children:`theme`}),`:`]}),`
`,t.jsx(o,{}),`
`,t.jsxs(n.p,{children:[`The plate sits in the top left corner or in the top right one, below the effect icons. It is hidden on the `,t.jsx(n.code,{children:`F3`}),` screen, and on `,t.jsx(n.code,{children:`F1`}),` together with the rest of the interface.`]}),`
`,t.jsx(n.h2,{id:`phantoms`,children:`Phantoms`}),`
`,t.jsx(n.p,{children:`In vanilla, skipping the night resets the phantom timer only for the players who slept, so those who stayed awake can meet phantoms on the next night.`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Reset phantom timer for non-sleepers`}),` resets the timer for every player in the dimension except spectators.`]}),`
`,t.jsx(n.h2,{id:`vanilla-sleep-messages`,children:`Vanilla sleep messages`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Hide vanilla sleep messages`}),` stops the messages about the number of sleeping players and about skipping the night. The sleeping players HUD shows the same information.`]}),`
`,t.jsx(n.h2,{id:`changing-settings`,children:`Changing settings`}),`
`,t.jsxs(n.p,{children:[`Operators with permission level 2 change the settings of the server in the `,t.jsx(n.a,{href:`./config.md#config-menu`,children:`config menu`}),`, without access to its files. The new values are saved on the server and sent to all players at once.`]}),`
`,t.jsxs(n.p,{children:[`The file `,t.jsx(n.code,{children:`config/midnightthoughts/midnightthoughts.json`}),` can also be edited by hand and applied with `,t.jsx(n.code,{children:`/midnightthoughts reload config`}),`.`]}),`
`,t.jsxs(n.p,{children:[`Players use the settings of the server. Only the `,t.jsx(n.a,{href:`./config.md#server-and-personal-settings`,children:`personal settings`}),` come from their own files.`]}),`
`,t.jsx(n.h2,{id:`server-options`,children:`Server options`}),`
`,t.jsx(i,{name:`menu-server`,alt:`Server behaviour tab of the config menu`}),`
`,t.jsx(r,{section:`server`}),`
`,t.jsx(r,{section:`ui`,only:`hideSleepingPlayersHud sleepingPlayersHudPosition`}),`
`,t.jsx(n.h2,{id:`load`,children:`Load`}),`
`,t.jsx(n.p,{children:`Comfort is scanned when a player goes to bed and when a player looks at a bed with the comfort tooltip. The result for a sleeping player is kept for 5 seconds.`}),`
`,t.jsxs(n.p,{children:[`The cost grows with `,t.jsx(n.strong,{children:`Comfort scan radius`}),`: 5 blocks check up to 1331 blocks, 8 blocks up to 4913.`]}),`
`,t.jsx(n.p,{children:`Parts that are switched off do no work:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Without the overlay no slides are sent to players.`}),`
`,t.jsx(n.li,{children:`With hidden HUDs there are no regular updates for them.`}),`
`,t.jsx(n.li,{children:`Without the summary, the MVP and the experience no statistics are counted.`}),`
`]})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as headings};