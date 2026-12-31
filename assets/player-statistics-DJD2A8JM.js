import{t as e}from"./jsx-runtime-D5cxsdgm.js";var t=e(),n=[{id:`puntos`,text:`Puntos`,depth:2},{id:`mvp`,text:`MVP`,depth:2},{id:`experiencia-por-el-día`,text:`Experiencia por el día`,depth:2},{id:`récords`,text:`Récords`,depth:2},{id:`opciones`,text:`Opciones`,depth:2},{id:`puntos-por-acción`,text:`Puntos por acción`,depth:3},{id:`mvp-de-la-noche`,text:`MVP de la noche`,depth:3},{id:`experiencia`,text:`Experiencia`,depth:3},{id:`almacenamiento`,text:`Almacenamiento`,depth:2}];function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Options:r,Shot:i,SummaryCard:o}=n;return r||a(`Options`,!0),i||a(`Shot`,!0),o||a(`SummaryCard`,!0),t.jsxs(t.Fragment,{children:[t.jsxs(n.p,{children:[`El mod cuenta seis estadísticas de cada jugador y las muestra en la `,t.jsx(n.a,{href:`./summary-screen.md`,children:`tarjeta del resumen`}),`.`]}),`
`,t.jsx(o,{}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Estadística`}),t.jsx(n.th,{children:`Qué se cuenta`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Minaste`}),t.jsx(n.td,{children:`Bloques minados`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Viajaste`}),t.jsx(n.td,{children:`Distancia en bloques, a pie, nadando, volando, con élitros, en barcas y vagonetas, y a lomos de caballos, cerdos y lavagantes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Mataste`}),t.jsx(n.td,{children:`Criaturas eliminadas`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Moriste`}),t.jsx(n.td,{children:`Muertes`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Saltaste`}),t.jsx(n.td,{children:`Saltos`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Causaste`}),t.jsx(n.td,{children:`Daño causado`})]})]})]}),`
`,t.jsx(n.p,{children:`Cada jugador tiene su propio contador, que empieza después de la última noche que durmió entera. Si los demás duermen y él no, sigue contando. Salir del servidor o reiniciarlo no lo pone a cero.`}),`
`,t.jsx(n.p,{children:`En un mundo que ya existía antes de instalar el mod, la cuenta empieza la primera vez que el jugador entra con el mod.`}),`
`,t.jsx(n.h2,{id:`puntos`,children:`Puntos`}),`
`,t.jsx(n.p,{children:`Las estadísticas se convierten en puntos. Los usan tanto el MVP como la experiencia.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Durante el día`}),t.jsx(n.th,{children:`Puntos`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cada 100 bloques recorridos`}),t.jsx(n.td,{children:`+2`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cada bloque minado`}),t.jsx(n.td,{children:`+3`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cada criatura eliminada`}),t.jsx(n.td,{children:`+15`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cada 10 saltos`}),t.jsx(n.td,{children:`+1`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Cada muerte`}),t.jsx(n.td,{children:`-30`})]})]})]}),`
`,t.jsx(n.p,{children:`Solo cuentan las centenas de bloques y las decenas de saltos completas, y la puntuación nunca baja de 0.`}),`
`,t.jsx(n.h2,{id:`mvp`,children:`MVP`}),`
`,t.jsxs(n.p,{children:[`El MVP es el jugador con más puntos entre los que se despertaron juntos. Se despierta con `,t.jsx(n.a,{href:`./well-rested.md`,children:`Descanso`}),` de nivel 5 con cualquier comodidad, durante 21 minutos, y su tarjeta va primero en la pantalla de resumen.`]}),`
`,t.jsx(n.p,{children:`La noche no tiene MVP cuando:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`solo durmió un jugador`}),`
`,t.jsx(n.li,{children:`nadie consiguió al menos 10 puntos`}),`
`,t.jsx(n.li,{children:`dos o más jugadores comparten la mejor puntuación`}),`
`]}),`
`,t.jsx(n.h2,{id:`experiencia-por-el-día`,children:`Experiencia por el día`}),`
`,t.jsx(n.p,{children:`Por la mañana, cada jugador que durmió recibe experiencia por sus propios puntos, también en un jugador. Ser el MVP no la cambia. Un punto vale 0,03 de experiencia, y los decimales se descartan.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Durante el día`}),t.jsx(n.th,{children:`Puntos`}),t.jsx(n.th,{children:`Experiencia`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`2000 bloques recorridos`}),t.jsx(n.td,{children:`40`}),t.jsx(n.td,{children:`1`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`20 criaturas eliminadas`}),t.jsx(n.td,{children:`300`}),t.jsx(n.td,{children:`9`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`500 bloques minados`}),t.jsx(n.td,{children:`1500`}),t.jsx(n.td,{children:`45`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`2000 bloques minados`}),t.jsx(n.td,{children:`6000`}),t.jsx(n.td,{children:`180`})]})]})]}),`
`,t.jsxs(n.p,{children:[`En modpacks con granjas de criaturas o herramientas que minan muchos bloques a la vez, un día puede dar miles de puntos. `,t.jsx(n.strong,{children:`Límite de experiencia por sueño`}),` limita lo que puede dar un solo sueño.`]}),`
`,t.jsx(n.h2,{id:`récords`,children:`Récords`}),`
`,t.jsx(n.p,{children:`El mod guarda tres récords personales: distancia, bloques minados y criaturas eliminadas. Batir uno da un logro en la tarjeta del resumen. La primera noche con el mod nunca da un récord.`}),`
`,t.jsx(n.h2,{id:`opciones`,children:`Opciones`}),`
`,t.jsx(n.p,{children:`Están en la pestaña «Puntuación» del menú de configuración.`}),`
`,t.jsx(i,{name:`menu-scoring`,alt:`Pestaña «Puntuación» del menú de configuración`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Con `,t.jsx(n.strong,{children:`Pantalla de resumen`}),` en NO, los récords y los `,t.jsx(n.a,{href:`./custom-achievements.md`,children:`logros propios`}),` no se cuentan.`]}),`
`,t.jsx(n.li,{children:`Si el resumen, el MVP y la experiencia están desactivados a la vez, no se cuenta nada. Cuando se vuelve a activar uno de ellos, la cuenta empieza de cero.`}),`
`]}),`
`,t.jsx(n.h3,{id:`puntos-por-acción`,children:`Puntos por acción`}),`
`,t.jsx(r,{section:`scoring`}),`
`,t.jsx(n.h3,{id:`mvp-de-la-noche`,children:`MVP de la noche`}),`
`,t.jsx(r,{section:`scoring.mvp`}),`
`,t.jsx(n.h3,{id:`experiencia`,children:`Experiencia`}),`
`,t.jsx(r,{section:`scoring.experience`}),`
`,t.jsx(n.h2,{id:`almacenamiento`,children:`Almacenamiento`}),`
`,t.jsxs(n.p,{children:[`Los contadores, los récords y los logros conseguidos se guardan por separado para cada mundo, en `,t.jsx(n.code,{children:`midnightthoughts_stats.json`}),` dentro de la carpeta del mundo.`]})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as headings};