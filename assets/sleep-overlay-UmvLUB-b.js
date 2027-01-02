import{t as e}from"./jsx-runtime-D5cxsdgm.js";var t=e(),n=[{id:`ordinary-night`,text:`Ordinary night`,depth:2},{id:`nightmare`,text:`Nightmare`,depth:2},{id:`slides`,text:`Slides`,depth:2},{id:`time-on-screen`,text:`Time on screen`,depth:3},{id:`chat-and-messages`,text:`Chat and messages`,depth:2},{id:`options`,text:`Options`,depth:2}];function r(e){let n={a:`a`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Options:r,Shot:i,Sprite:o,Sprites:s}=n;return r||a(`Options`,!0),i||a(`Shot`,!0),o||a(`Sprite`,!0),s||a(`Sprites`,!0),t.jsxs(t.Fragment,{children:[t.jsx(n.p,{children:`The overlay covers the screen while the player is in bed. It shows an image, a line of text called a slide, and a thin bar with the time the slide has left. The world behind it is dimmed, and the crosshair is hidden.`}),`
`,t.jsx(i,{name:`overlay-night`,alt:`Sleep overlay with the full moon, planets and a slide`}),`
`,t.jsx(n.h2,{id:`ordinary-night`,children:`Ordinary night`}),`
`,t.jsx(n.p,{children:`The image is the moon in its current phase.`}),`
`,t.jsxs(s,{children:[t.jsx(o,{name:`moon_phases/full_moon`,label:`Full moon`}),t.jsx(o,{name:`moon_phases/waning_gibbous`,label:`Waning gibbous`}),t.jsx(o,{name:`moon_phases/last_quarter`,label:`Last quarter`}),t.jsx(o,{name:`moon_phases/waning_crescent`,label:`Waning crescent`}),t.jsx(o,{name:`moon_phases/new_moon`,label:`New moon`}),t.jsx(o,{name:`moon_phases/waxing_crescent`,label:`Waxing crescent`}),t.jsx(o,{name:`moon_phases/first_quarter`,label:`First quarter`}),t.jsx(o,{name:`moon_phases/waxing_gibbous`,label:`Waxing gibbous`})]}),`
`,t.jsx(n.p,{children:`Stardust drifts behind the text and keeps clear of the moon and the slide. Distant planets and stars fade in and out. The larger ones are rarer and slower.`}),`
`,t.jsx(n.h2,{id:`nightmare`,children:`Nightmare`}),`
`,t.jsxs(n.p,{children:[`In a place with low `,t.jsx(n.a,{href:`./comfort-system.md#what-comfort-changes`,children:`comfort`}),` the night turns into a nightmare. A skull replaces the moon, the edges of the screen pulse with a red glow, and the slides come from their own category. Stardust and space objects are not shown.`]}),`
`,t.jsx(i,{name:`overlay-nightmare`,alt:`Sleep overlay during a nightmare with a skull and a red glow`}),`
`,t.jsx(n.h2,{id:`slides`,children:`Slides`}),`
`,t.jsx(n.p,{children:`On an ordinary night the category of each slide is random.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Category`}),t.jsx(n.th,{children:`Chance`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Facts`}),t.jsx(n.td,{children:`40%`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Lore`}),t.jsx(n.td,{children:`30%`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Surreal`}),t.jsx(n.td,{children:`30%`})]})]})]}),`
`,t.jsx(n.p,{children:`Before that, each slide has a 5% chance to come from the rare Special category.`}),`
`,t.jsx(n.p,{children:`A slide does not repeat until half of its category has been shown, or a third for nightmares.`}),`
`,t.jsxs(n.p,{children:[`Slides are shown in the language of the game, see `,t.jsx(n.a,{href:`./languages.md`,children:`languages`}),`. A server can add its own, see `,t.jsx(n.a,{href:`./custom-facts.md`,children:`custom slides`}),`.`]}),`
`,t.jsx(n.h3,{id:`time-on-screen`,children:`Time on screen`}),`
`,t.jsxs(n.p,{children:[`The longer the text, the longer it stays, within the shortest and the longest slide time from the `,t.jsx(n.a,{href:`#options`,children:`options`}),`:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`the shortest tenth of the slides gets the shortest time`}),`
`,t.jsx(n.li,{children:`the longest tenth gets the longest time`}),`
`,t.jsx(n.li,{children:`the rest fall in between`}),`
`]}),`
`,t.jsx(n.p,{children:`The previous slide fades out completely before the next one fades in. Text that does not fit the screen is shrunk.`}),`
`,t.jsx(n.h2,{id:`chat-and-messages`,children:`Chat and messages`}),`
`,t.jsx(n.p,{children:`While the overlay is visible, the chat is hidden and does not react to the mouse. Titles and action bar text are hidden as well. Everything comes back when the player gets up.`}),`
`,t.jsxs(n.p,{children:[`The vanilla messages about sleeping players are hidden by the server, see `,t.jsx(n.a,{href:`./for-servers.md#vanilla-sleep-messages`,children:`for servers`}),`.`]}),`
`,t.jsx(n.h2,{id:`options`,children:`Options`}),`
`,t.jsx(n.p,{children:`The options are on the Sleep overlay tab of the config menu, with a live preview next to them.`}),`
`,t.jsx(i,{name:`menu-sleep-overlay`,alt:`Sleep overlay tab of the config menu with two previews`}),`
`,t.jsx(r,{section:`sleepOverlay`})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as headings};