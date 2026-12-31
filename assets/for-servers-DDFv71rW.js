import{t as e}from"./jsx-runtime-D5cxsdgm.js";var t=e(),n=[{id:`instalación`,text:`Instalación`,depth:2},{id:`quién-recibe-las-recompensas-de-la-mañana`,text:`Quién recibe las recompensas de la mañana`,depth:2},{id:`hud-de-jugadores-dormidos`,text:`HUD de jugadores dormidos`,depth:2},{id:`fantasmas`,text:`Fantasmas`,depth:2},{id:`mensajes-de-sueño-vanilla`,text:`Mensajes de sueño vanilla`,depth:2},{id:`cambiar-los-ajustes`,text:`Cambiar los ajustes`,depth:2},{id:`opciones-del-servidor`,text:`Opciones del servidor`,depth:2},{id:`carga`,text:`Carga`,depth:2}];function r(e){let n={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...e.components},{Options:r,Shot:i,SleepingPlayersHud:o}=n;return r||a(`Options`,!0),i||a(`Shot`,!0),o||a(`SleepingPlayersHud`,!0),t.jsxs(t.Fragment,{children:[t.jsx(n.h2,{id:`instalación`,children:`Instalación`}),`
`,t.jsx(n.p,{children:`El mod se instala en el servidor y en cada cliente, en la misma versión. Un cliente sin el mod o con otra versión no puede conectarse, y el mensaje indica la versión del servidor.`}),`
`,t.jsx(n.h2,{id:`quién-recibe-las-recompensas-de-la-mañana`,children:`Quién recibe las recompensas de la mañana`}),`
`,t.jsxs(n.p,{children:[`El mod respeta la regla de juego vanilla `,t.jsx(n.code,{children:`playersSleepingPercentage`}),`. Si es menor que 100, una parte de los jugadores puede saltarse la noche por todos.`]}),`
`,t.jsxs(n.p,{children:[`El `,t.jsx(n.a,{href:`./summary-screen.md`,children:`resumen`}),`, el `,t.jsx(n.a,{href:`./well-rested.md`,children:`Descanso`}),` y la `,t.jsx(n.a,{href:`./player-statistics.md#experiencia-por-el-d%C3%ADa`,children:`experiencia`}),` son solo para quienes durmieron. Las tormentas, otras dimensiones y los mods de sueño pueden mover el momento en que llegan, consulta `,t.jsx(n.a,{href:`./summary-screen.md#cu%C3%A1ndo-llega-el-resumen`,children:`cuándo llega el resumen`}),`.`]}),`
`,t.jsx(n.h2,{id:`hud-de-jugadores-dormidos`,children:`HUD de jugadores dormidos`}),`
`,t.jsxs(n.p,{children:[`Mientras al menos un jugador duerme en el mundo normal, una pequeña placa muestra cuántos están en la cama. Los espectadores no cuentan. Su aspecto sigue el `,t.jsx(n.a,{href:`./themes.md`,children:`tema`}),`:`]}),`
`,t.jsx(o,{}),`
`,t.jsxs(n.p,{children:[`La placa va en la esquina superior izquierda o en la superior derecha, debajo de los iconos de efectos. Se oculta en la pantalla `,t.jsx(n.code,{children:`F3`}),`, y con `,t.jsx(n.code,{children:`F1`}),` junto con el resto de la interfaz.`]}),`
`,t.jsx(n.h2,{id:`fantasmas`,children:`Fantasmas`}),`
`,t.jsx(n.p,{children:`En vanilla, saltarse la noche reinicia el temporizador de fantasmas solo a quienes durmieron, así que los demás pueden encontrarse fantasmas la noche siguiente.`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Reiniciar el temporizador de fantasmas a quien no durmió`}),` reinicia el temporizador de todos los jugadores de la dimensión, menos los espectadores.`]}),`
`,t.jsx(n.h2,{id:`mensajes-de-sueño-vanilla`,children:`Mensajes de sueño vanilla`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Ocultar los mensajes de sueño originales`}),` quita los mensajes sobre cuántos jugadores duermen y sobre el salto de la noche. El HUD de jugadores dormidos da la misma información.`]}),`
`,t.jsx(n.h2,{id:`cambiar-los-ajustes`,children:`Cambiar los ajustes`}),`
`,t.jsxs(n.p,{children:[`Los operadores con nivel de permisos 2 cambian los ajustes del servidor en el `,t.jsx(n.a,{href:`./config.md#men%C3%BA-de-configuraci%C3%B3n`,children:`menú de configuración`}),`, sin acceso a sus archivos. Los valores nuevos se guardan en el servidor y se envían enseguida a todos los jugadores.`]}),`
`,t.jsxs(n.p,{children:[`El archivo `,t.jsx(n.code,{children:`config/midnightthoughts/midnightthoughts.json`}),` también se puede editar a mano y aplicar con `,t.jsx(n.code,{children:`/midnightthoughts reload config`}),`.`]}),`
`,t.jsxs(n.p,{children:[`Los jugadores usan los ajustes del servidor. De sus propios archivos solo salen los `,t.jsx(n.a,{href:`./config.md#ajustes-del-servidor-y-personales`,children:`ajustes personales`}),`.`]}),`
`,t.jsx(n.h2,{id:`opciones-del-servidor`,children:`Opciones del servidor`}),`
`,t.jsx(i,{name:`menu-server`,alt:`Pestaña «Comportamiento del servidor» del menú de configuración`}),`
`,t.jsx(r,{section:`server`}),`
`,t.jsx(r,{section:`ui`,only:`hideSleepingPlayersHud sleepingPlayersHudPosition`}),`
`,t.jsx(n.h2,{id:`carga`,children:`Carga`}),`
`,t.jsx(n.p,{children:`La comodidad se analiza cuando un jugador se acuesta y cuando mira una cama con el cuadro de comodidad. Si el jugador duerme, el resultado se guarda 5 segundos.`}),`
`,t.jsxs(n.p,{children:[`El coste crece con `,t.jsx(n.strong,{children:`Radio de análisis de comodidad`}),`: 5 bloques comprueban hasta 1331 bloques, 8 bloques hasta 4913.`]}),`
`,t.jsx(n.p,{children:`Las partes desactivadas no hacen ningún trabajo:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Sin la superposición no se envían diapositivas a los jugadores.`}),`
`,t.jsx(n.li,{children:`Si los HUD están ocultos, no reciben actualizaciones periódicas.`}),`
`,t.jsx(n.li,{children:`Sin el resumen, el MVP y la experiencia no se cuentan estadísticas.`}),`
`]})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as headings};