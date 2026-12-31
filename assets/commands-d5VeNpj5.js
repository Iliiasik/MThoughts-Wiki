import{t as e}from"./jsx-runtime-D5cxsdgm.js";var t=e(),n=[{id:`recargar`,text:`Recargar`,depth:2},{id:`configuración-nueva`,text:`Configuración nueva`,depth:2},{id:`comodidad`,text:`Comodidad`,depth:2},{id:`descanso`,text:`Descanso`,depth:2}];function r(e){let n={a:`a`,code:`code`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components};return t.jsxs(t.Fragment,{children:[t.jsxs(n.p,{children:[`Todos los comandos empiezan por `,t.jsx(n.code,{children:`/midnightthoughts`}),` y necesitan nivel de permisos 2. En un jugador hay que activar los trucos.`]}),`
`,t.jsx(n.pre,{className:`shiki midnight`,style:{backgroundColor:`var(--code-background)`,color:`var(--code-foreground)`},tabIndex:`0`,"data-no-copy":!0,children:t.jsxs(n.code,{children:[t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`/midnightthoughts`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`├── reload [config | achievements | content | all]`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`├── config recreate`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`├── comfort [player]`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`└── wellrested`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`    ├── grant <players> <level>`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`    ├── clear <players>`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`    └── info [player]`})})]})}),`
`,t.jsxs(n.p,{children:[`Los comandos también funcionan en la consola del servidor, en bloques de comandos y en funciones de paquetes de datos. Ahí `,t.jsx(n.code,{children:`comfort`}),` y `,t.jsx(n.code,{children:`wellrested info`}),` necesitan el nombre de un jugador.`]}),`
`,t.jsx(n.h2,{id:`recargar`,children:`Recargar`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Comando`}),t.jsx(n.th,{children:`Qué vuelve a leer`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`/midnightthoughts reload config`})}),t.jsx(n.td,{children:t.jsx(n.a,{href:`./config.md`,children:`La configuración`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`/midnightthoughts reload achievements`})}),t.jsx(n.td,{children:t.jsx(n.a,{href:`./custom-achievements.md`,children:`Los logros propios`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`/midnightthoughts reload content`})}),t.jsxs(n.td,{children:[t.jsx(n.a,{href:`./custom-facts.md`,children:`Las diapositivas propias`}),`. Los archivos que falten se crean de nuevo`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`/midnightthoughts reload all`})}),t.jsxs(n.td,{children:[`Todo lo anterior. `,t.jsx(n.code,{children:`reload`}),` sin argumento hace lo mismo`]})]})]})]}),`
`,t.jsx(n.p,{children:`Los datos nuevos se envían enseguida a todos los jugadores.`}),`
`,t.jsx(n.h2,{id:`configuración-nueva`,children:`Configuración nueva`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.code,{children:`/midnightthoughts config recreate`}),` escribe una configuración nueva con los valores predeterminados y la envía a todos los jugadores.`]}),`
`,t.jsxs(n.p,{children:[`El archivo antiguo pasa a llamarse `,t.jsx(n.code,{children:`midnightthoughts.json.backup`}),` y sustituye a una copia anterior. Si no se puede renombrar, el comando no cambia nada.`]}),`
`,t.jsx(n.h2,{id:`comodidad`,children:`Comodidad`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.code,{children:`/midnightthoughts comfort`}),` muestra la `,t.jsx(n.a,{href:`./comfort-system.md`,children:`comodidad`}),` alrededor del jugador, o alrededor de la cama si está acostado.`]}),`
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
`,t.jsxs(n.p,{children:[`Un círculo relleno indica que se encontró la categoría. Las categorías se agrupan por el signo de su `,t.jsx(n.a,{href:`./comfort-system.md#pesos`,children:`peso`}),`. Las de peso 0 aparecen en «Changes nothing».`]}),`
`,t.jsx(n.h2,{id:`descanso`,children:`Descanso`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Comando`}),t.jsx(n.th,{children:`Qué hace`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`/midnightthoughts wellrested grant <players> <level>`})}),t.jsxs(n.td,{children:[`Da `,t.jsx(n.a,{href:`./well-rested.md`,children:`Descanso`}),` de nivel 1 a 5`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`/midnightthoughts wellrested clear <players>`})}),t.jsx(n.td,{children:`Quita el efecto`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`/midnightthoughts wellrested info [player]`})}),t.jsx(n.td,{children:`Muestra el nivel, la fase y el tiempo restante`})]})]})]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.code,{children:`<players>`}),` acepta nombres y selectores como `,t.jsx(n.code,{children:`@a`}),`. Si el Descanso está desactivado en la configuración, `,t.jsx(n.code,{children:`grant`}),` no hace nada y lo avisa.`]}),`
`,t.jsx(n.pre,{className:`shiki midnight`,style:{backgroundColor:`var(--code-background)`,color:`var(--code-foreground)`},tabIndex:`0`,"data-no-copy":!0,children:t.jsxs(n.code,{children:[t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`[Midnight Thoughts] Well Rested: Steve`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`  Level: 5`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`  Phase: 2 / 3`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`  Time left: 6:41 (8020 ticks)`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`  Duration: 15:00 (18000 ticks)`})})]})}),`
`,t.jsxs(n.p,{children:[`En el MVP, el nivel aparece como `,t.jsx(n.code,{children:`MVP`}),`.`]})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}export{i as default,n as headings};