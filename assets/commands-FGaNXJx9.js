import{t as e}from"./jsx-runtime-D5cxsdgm.js";var t=e(),n=[{id:`ricaricare`,text:`Ricaricare`,depth:2},{id:`nuova-configurazione`,text:`Nuova configurazione`,depth:2},{id:`comfort`,text:`Comfort`,depth:2},{id:`riposo`,text:`Riposo`,depth:2}];function r(e){let n={a:`a`,code:`code`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components};return t.jsxs(t.Fragment,{children:[t.jsxs(n.p,{children:[`Tutti i comandi iniziano con `,t.jsx(n.code,{children:`/midnightthoughts`}),` e richiedono il livello di permesso 2. In giocatore singolo i trucchi devono essere attivi.`]}),`
`,t.jsx(n.pre,{className:`shiki midnight`,style:{backgroundColor:`var(--code-background)`,color:`var(--code-foreground)`},tabIndex:`0`,"data-no-copy":!0,children:t.jsxs(n.code,{children:[t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`/midnightthoughts`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`├── reload [config | achievements | content | all]`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`├── config recreate`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`├── comfort [player]`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`└── wellrested`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`    ├── grant <players> <level>`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`    ├── clear <players>`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`    └── info [player]`})})]})}),`
`,t.jsxs(n.p,{children:[`I comandi funzionano anche nella console del server, nei blocchi di comando e nelle funzioni dei pacchetti di dati. Lì `,t.jsx(n.code,{children:`comfort`}),` e `,t.jsx(n.code,{children:`wellrested info`}),` richiedono il nome di un giocatore.`]}),`
`,t.jsx(n.h2,{id:`ricaricare`,children:`Ricaricare`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Comando`}),t.jsx(n.th,{children:`Cosa rilegge`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`/midnightthoughts reload config`})}),t.jsx(n.td,{children:t.jsx(n.a,{href:`./config.md`,children:`La configurazione`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`/midnightthoughts reload achievements`})}),t.jsx(n.td,{children:t.jsx(n.a,{href:`./custom-achievements.md`,children:`Gli obiettivi personali`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`/midnightthoughts reload content`})}),t.jsxs(n.td,{children:[t.jsx(n.a,{href:`./custom-facts.md`,children:`Le slide personali`}),`. I file mancanti vengono ricreati`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`/midnightthoughts reload all`})}),t.jsxs(n.td,{children:[`Tutto quanto sopra. `,t.jsx(n.code,{children:`reload`}),` senza argomento fa lo stesso`]})]})]})]}),`
`,t.jsx(n.p,{children:`I nuovi dati vengono inviati subito a tutti i giocatori.`}),`
`,t.jsx(n.h2,{id:`nuova-configurazione`,children:`Nuova configurazione`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.code,{children:`/midnightthoughts config recreate`}),` scrive una nuova configurazione con i valori predefiniti e la invia a tutti i giocatori.`]}),`
`,t.jsxs(n.p,{children:[`Il vecchio file viene rinominato in `,t.jsx(n.code,{children:`midnightthoughts.json.backup`}),` e sostituisce una copia precedente. Se non è possibile rinominarlo, il comando non cambia nulla.`]}),`
`,t.jsx(n.h2,{id:`comfort`,children:`Comfort`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.code,{children:`/midnightthoughts comfort`}),` mostra il `,t.jsx(n.a,{href:`./comfort-system.md`,children:`comfort`}),` intorno al giocatore, o intorno al letto se è coricato.`]}),`
`,t.jsx(n.pre,{className:`shiki midnight`,style:{backgroundColor:`var(--code-background)`,color:`var(--code-foreground)`},tabIndex:`0`,"data-no-copy":!0,children:t.jsxs(n.code,{children:[t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`[Midnight Thoughts] Comfort Report: Steve`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`  Scan radius: 5`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`  Adds comfort`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`    ● Lighting +1`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`    ● Carpets +1`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`    ○ Furniture -`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`    ● Decoration +1`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`    ○ Walls and roof -`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`  Takes comfort away`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`    ○ Macabre decor -`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`    ● Hostile blocks -1`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`    ○ Dark stone -`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`  Total comfort: +2`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`  Nightmares: no (triggers at ≤ -1)`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`  Sleep blocked: no (triggers at ≤ -2)`})})]})}),`
`,t.jsxs(n.p,{children:[`Un cerchio pieno indica che la categoria è stata trovata. Le categorie sono raggruppate in base al segno del loro `,t.jsx(n.a,{href:`./comfort-system.md#pesi`,children:`peso`}),`. Quelle con peso 0 sono elencate sotto «Changes nothing».`]}),`
`,t.jsx(n.h2,{id:`riposo`,children:`Riposo`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Comando`}),t.jsx(n.th,{children:`Cosa fa`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`/midnightthoughts wellrested grant <players> <level>`})}),t.jsxs(n.td,{children:[`Dà il `,t.jsx(n.a,{href:`./well-rested.md`,children:`Riposo`}),` di livello da 1 a 5`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`/midnightthoughts wellrested clear <players>`})}),t.jsx(n.td,{children:`Rimuove l'effetto`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`/midnightthoughts wellrested info [player]`})}),t.jsx(n.td,{children:`Mostra il livello, la fase e il tempo rimasto`})]})]})]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.code,{children:`<players>`}),` accetta nomi e selettori come `,t.jsx(n.code,{children:`@a`}),`. Se il Riposo è disattivato nella configurazione, `,t.jsx(n.code,{children:`grant`}),` non fa nulla e lo segnala.`]}),`
`,t.jsx(n.pre,{className:`shiki midnight`,style:{backgroundColor:`var(--code-background)`,color:`var(--code-foreground)`},tabIndex:`0`,"data-no-copy":!0,children:t.jsxs(n.code,{children:[t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`[Midnight Thoughts] Well Rested: Steve`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`  Level: 5`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`  Phase: 2 / 3`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`  Time left: 6:41 (8020 ticks)`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`  Duration: 15:00 (18000 ticks)`})})]})}),`
`,t.jsxs(n.p,{children:[`Per l'MVP il livello mostrato è `,t.jsx(n.code,{children:`MVP`}),`.`]})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}export{i as default,n as headings};