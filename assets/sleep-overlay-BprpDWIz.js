import{t as e}from"./jsx-runtime-D5cxsdgm.js";var t=e(),n=[{id:`noche-normal`,text:`Noche normal`,depth:2},{id:`pesadilla`,text:`Pesadilla`,depth:2},{id:`diapositivas`,text:`Diapositivas`,depth:2},{id:`tiempo-en-pantalla`,text:`Tiempo en pantalla`,depth:3},{id:`chat-y-mensajes`,text:`Chat y mensajes`,depth:2},{id:`opciones`,text:`Opciones`,depth:2}];function r(e){let n={a:`a`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Options:r,Shot:i,Sprite:o,Sprites:s}=n;return r||a(`Options`,!0),i||a(`Shot`,!0),o||a(`Sprite`,!0),s||a(`Sprites`,!0),t.jsxs(t.Fragment,{children:[t.jsx(n.p,{children:`La superposición cubre la pantalla mientras el jugador está en la cama. Muestra una imagen, una línea de texto llamada diapositiva y una barra fina con el tiempo que le queda a la diapositiva. El mundo de detrás se oscurece y la mira se oculta.`}),`
`,t.jsx(i,{name:`overlay-night`,alt:`Superposición de sueño con la luna llena, planetas y una diapositiva`}),`
`,t.jsx(n.h2,{id:`noche-normal`,children:`Noche normal`}),`
`,t.jsx(n.p,{children:`La imagen es la luna en su fase actual.`}),`
`,t.jsxs(s,{children:[t.jsx(o,{name:`moon_phases/full_moon`,label:`Luna llena`}),t.jsx(o,{name:`moon_phases/waning_gibbous`,label:`Gibosa menguante`}),t.jsx(o,{name:`moon_phases/last_quarter`,label:`Cuarto menguante`}),t.jsx(o,{name:`moon_phases/waning_crescent`,label:`Luna menguante`}),t.jsx(o,{name:`moon_phases/new_moon`,label:`Luna nueva`}),t.jsx(o,{name:`moon_phases/waxing_crescent`,label:`Luna creciente`}),t.jsx(o,{name:`moon_phases/first_quarter`,label:`Cuarto creciente`}),t.jsx(o,{name:`moon_phases/waxing_gibbous`,label:`Gibosa creciente`})]}),`
`,t.jsx(n.p,{children:`Detrás del texto flota polvo de estrellas que esquiva la luna y la diapositiva. A lo lejos aparecen y se desvanecen planetas y estrellas. Los más grandes son más raros y más lentos.`}),`
`,t.jsx(n.h2,{id:`pesadilla`,children:`Pesadilla`}),`
`,t.jsxs(n.p,{children:[`En un lugar con poca `,t.jsx(n.a,{href:`./comfort-system.md#qu%C3%A9-cambia-la-comodidad`,children:`comodidad`}),` la noche se convierte en pesadilla. Un cráneo sustituye a la luna, los bordes de la pantalla laten con un brillo rojo y las diapositivas salen de su propia categoría. No aparecen ni el polvo de estrellas ni los objetos espaciales.`]}),`
`,t.jsx(i,{name:`overlay-nightmare`,alt:`Superposición de sueño durante una pesadilla, con un cráneo y un brillo rojo`}),`
`,t.jsx(n.h2,{id:`diapositivas`,children:`Diapositivas`}),`
`,t.jsx(n.p,{children:`En una noche normal, la categoría de cada diapositiva es aleatoria.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Categoría`}),t.jsx(n.th,{children:`Probabilidad`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Datos`}),t.jsx(n.td,{children:`40%`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Historia`}),t.jsx(n.td,{children:`30%`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Surrealista`}),t.jsx(n.td,{children:`30%`})]})]})]}),`
`,t.jsx(n.p,{children:`Antes de eso, cada diapositiva tiene un 5% de probabilidad de salir de la categoría rara «Especiales».`}),`
`,t.jsx(n.p,{children:`Una diapositiva no se repite hasta que se ha mostrado la mitad de su categoría, o un tercio en las pesadillas.`}),`
`,t.jsxs(n.p,{children:[`Las diapositivas aparecen en el idioma del juego, consulta `,t.jsx(n.a,{href:`./languages.md`,children:`idiomas`}),`. Un servidor puede añadir las suyas, consulta `,t.jsx(n.a,{href:`./custom-facts.md`,children:`diapositivas propias`}),`.`]}),`
`,t.jsx(n.h3,{id:`tiempo-en-pantalla`,children:`Tiempo en pantalla`}),`
`,t.jsxs(n.p,{children:[`Cuanto más largo es el texto, más tiempo se queda, entre la duración mínima y la máxima de las `,t.jsx(n.a,{href:`#opciones`,children:`opciones`}),`:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`la décima parte más corta de las diapositivas tiene la duración mínima`}),`
`,t.jsx(n.li,{children:`la décima parte más larga tiene la máxima`}),`
`,t.jsx(n.li,{children:`las demás quedan en medio`}),`
`]}),`
`,t.jsx(n.p,{children:`La diapositiva anterior se desvanece del todo antes de que aparezca la siguiente. El texto que no cabe en la pantalla se reduce.`}),`
`,t.jsx(n.h2,{id:`chat-y-mensajes`,children:`Chat y mensajes`}),`
`,t.jsx(n.p,{children:`Mientras se ve la superposición, el chat está oculto y no responde al ratón. También se ocultan los títulos y el texto de la barra de acción. Todo vuelve cuando el jugador se levanta.`}),`
`,t.jsxs(n.p,{children:[`El servidor oculta los mensajes vanilla sobre los jugadores que duermen, consulta `,t.jsx(n.a,{href:`./for-servers.md#mensajes-de-sue%C3%B1o-vanilla`,children:`para servidores`}),`.`]}),`
`,t.jsx(n.h2,{id:`opciones`,children:`Opciones`}),`
`,t.jsx(n.p,{children:`Están en la pestaña «Superposición de sueño» del menú de configuración, junto a una vista previa en vivo.`}),`
`,t.jsx(i,{name:`menu-sleep-overlay`,alt:`Pestaña «Superposición de sueño» del menú de configuración con dos vistas previas`}),`
`,t.jsx(r,{section:`sleepOverlay`})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as headings};