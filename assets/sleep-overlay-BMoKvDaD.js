import{t as e}from"./jsx-runtime-D5cxsdgm.js";var t=e(),n=[{id:`notte-normale`,text:`Notte normale`,depth:2},{id:`incubo`,text:`Incubo`,depth:2},{id:`slide`,text:`Slide`,depth:2},{id:`tempo-sullo-schermo`,text:`Tempo sullo schermo`,depth:3},{id:`chat-e-messaggi`,text:`Chat e messaggi`,depth:2},{id:`opzioni`,text:`Opzioni`,depth:2}];function r(e){let n={a:`a`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Options:r,Shot:i,Sprite:o,Sprites:s}=n;return r||a(`Options`,!0),i||a(`Shot`,!0),o||a(`Sprite`,!0),s||a(`Sprites`,!0),t.jsxs(t.Fragment,{children:[t.jsx(n.p,{children:`La sovrapposizione copre lo schermo mentre il giocatore è a letto. Mostra un'immagine, una riga di testo chiamata slide e una barra sottile con il tempo che resta alla slide. Il mondo dietro è scurito e il mirino nascosto.`}),`
`,t.jsx(i,{name:`overlay-night`,alt:`Sovrapposizione del sonno con la luna piena, i pianeti e una slide`}),`
`,t.jsx(n.h2,{id:`notte-normale`,children:`Notte normale`}),`
`,t.jsx(n.p,{children:`L'immagine è la luna nella sua fase attuale.`}),`
`,t.jsxs(s,{children:[t.jsx(o,{name:`moon_phases/full_moon`,label:`Luna piena`}),t.jsx(o,{name:`moon_phases/waning_gibbous`,label:`Gibbosa calante`}),t.jsx(o,{name:`moon_phases/last_quarter`,label:`Ultimo quarto`}),t.jsx(o,{name:`moon_phases/waning_crescent`,label:`Falce calante`}),t.jsx(o,{name:`moon_phases/new_moon`,label:`Luna nuova`}),t.jsx(o,{name:`moon_phases/waxing_crescent`,label:`Falce crescente`}),t.jsx(o,{name:`moon_phases/first_quarter`,label:`Primo quarto`}),t.jsx(o,{name:`moon_phases/waxing_gibbous`,label:`Gibbosa crescente`})]}),`
`,t.jsx(n.p,{children:`Dietro il testo scorre polvere di stelle, che evita la luna e la slide. In lontananza compaiono e svaniscono pianeti e stelle. I più grandi sono più rari e più lenti.`}),`
`,t.jsx(n.h2,{id:`incubo`,children:`Incubo`}),`
`,t.jsxs(n.p,{children:[`In un posto con poco `,t.jsx(n.a,{href:`./comfort-system.md#cosa-cambia-il-comfort`,children:`comfort`}),` la notte diventa un incubo. Un teschio prende il posto della luna, i bordi dello schermo pulsano di rosso e le slide vengono da una categoria a parte. Polvere di stelle e oggetti spaziali non compaiono.`]}),`
`,t.jsx(i,{name:`overlay-nightmare`,alt:`Sovrapposizione del sonno durante un incubo, con un teschio e un bagliore rosso`}),`
`,t.jsx(n.h2,{id:`slide`,children:`Slide`}),`
`,t.jsx(n.p,{children:`In una notte normale la categoria di ogni slide è casuale.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Categoria`}),t.jsx(n.th,{children:`Probabilità`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Fatti`}),t.jsx(n.td,{children:`40%`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Lore`}),t.jsx(n.td,{children:`30%`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Surreale`}),t.jsx(n.td,{children:`30%`})]})]})]}),`
`,t.jsx(n.p,{children:`Prima di questo, ogni slide ha il 5% di probabilità di venire dalla rara categoria «Speciali».`}),`
`,t.jsx(n.p,{children:`Una slide non si ripete finché non è passata metà della sua categoria, o un terzo per gli incubi.`}),`
`,t.jsxs(n.p,{children:[`Le slide compaiono nella lingua del gioco, vedi `,t.jsx(n.a,{href:`./languages.md`,children:`lingue`}),`. Un server può aggiungere le proprie, vedi `,t.jsx(n.a,{href:`./custom-facts.md`,children:`slide personali`}),`.`]}),`
`,t.jsx(n.h3,{id:`tempo-sullo-schermo`,children:`Tempo sullo schermo`}),`
`,t.jsxs(n.p,{children:[`Più il testo è lungo, più resta sullo schermo, tra la durata minima e la durata massima delle `,t.jsx(n.a,{href:`#opzioni`,children:`opzioni`}),`:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`il decimo più breve delle slide ha la durata minima`}),`
`,t.jsx(n.li,{children:`il decimo più lungo ha la durata massima`}),`
`,t.jsx(n.li,{children:`le altre stanno nel mezzo`}),`
`]}),`
`,t.jsx(n.p,{children:`La slide precedente svanisce del tutto prima che compaia la successiva. Il testo che non entra nello schermo viene rimpicciolito.`}),`
`,t.jsx(n.h2,{id:`chat-e-messaggi`,children:`Chat e messaggi`}),`
`,t.jsx(n.p,{children:`Finché la sovrapposizione è visibile, la chat è nascosta e non reagisce al mouse. Sono nascosti anche i titoli e il testo della barra delle azioni. Tutto torna quando il giocatore si alza.`}),`
`,t.jsxs(n.p,{children:[`I messaggi vanilla sui giocatori che dormono li nasconde il server, vedi `,t.jsx(n.a,{href:`./for-servers.md#messaggi-vanilla-sul-sonno`,children:`per i server`}),`.`]}),`
`,t.jsx(n.h2,{id:`opzioni`,children:`Opzioni`}),`
`,t.jsx(n.p,{children:`Si trovano nella scheda «Sovrapposizione del sonno» del menu di configurazione, accanto a un'anteprima dal vivo.`}),`
`,t.jsx(i,{name:`menu-sleep-overlay`,alt:`Scheda «Sovrapposizione del sonno» del menu di configurazione con due anteprime`}),`
`,t.jsx(r,{section:`sleepOverlay`})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as headings};