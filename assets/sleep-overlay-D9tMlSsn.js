import{t as e}from"./jsx-runtime-D5cxsdgm.js";var t=e(),n=[{id:`noite-comum`,text:`Noite comum`,depth:2},{id:`pesadelo`,text:`Pesadelo`,depth:2},{id:`slides`,text:`Slides`,depth:2},{id:`tempo-na-tela`,text:`Tempo na tela`,depth:3},{id:`chat-e-mensagens`,text:`Chat e mensagens`,depth:2},{id:`opções`,text:`Opções`,depth:2}];function r(e){let n={a:`a`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Options:r,Shot:i,Sprite:o,Sprites:s}=n;return r||a(`Options`,!0),i||a(`Shot`,!0),o||a(`Sprite`,!0),s||a(`Sprites`,!0),t.jsxs(t.Fragment,{children:[t.jsx(n.p,{children:`A sobreposição cobre a tela enquanto o jogador está na cama. Ela mostra uma imagem, uma linha de texto chamada slide e uma barra fina com o tempo que resta ao slide. O mundo atrás dela fica escurecido, e a mira some.`}),`
`,t.jsx(i,{name:`overlay-night`,alt:`Sobreposição do sono com a lua cheia, planetas e um slide`}),`
`,t.jsx(n.h2,{id:`noite-comum`,children:`Noite comum`}),`
`,t.jsx(n.p,{children:`A imagem é a lua na fase atual.`}),`
`,t.jsxs(s,{children:[t.jsx(o,{name:`moon_phases/full_moon`,label:`Lua cheia`}),t.jsx(o,{name:`moon_phases/waning_gibbous`,label:`Gibosa minguante`}),t.jsx(o,{name:`moon_phases/last_quarter`,label:`Quarto minguante`}),t.jsx(o,{name:`moon_phases/waning_crescent`,label:`Lua minguante`}),t.jsx(o,{name:`moon_phases/new_moon`,label:`Lua nova`}),t.jsx(o,{name:`moon_phases/waxing_crescent`,label:`Lua crescente`}),t.jsx(o,{name:`moon_phases/first_quarter`,label:`Quarto crescente`}),t.jsx(o,{name:`moon_phases/waxing_gibbous`,label:`Gibosa crescente`})]}),`
`,t.jsx(n.p,{children:`Poeira estelar flutua atrás do texto e desvia da lua e do slide. Planetas e estrelas distantes surgem e somem. Os maiores são mais raros e mais lentos.`}),`
`,t.jsx(n.h2,{id:`pesadelo`,children:`Pesadelo`}),`
`,t.jsxs(n.p,{children:[`Em um lugar com pouco `,t.jsx(n.a,{href:`./comfort-system.md#o-que-o-conforto-muda`,children:`conforto`}),` a noite vira um pesadelo. Um crânio toma o lugar da lua, as bordas da tela pulsam com um brilho vermelho e os slides vêm de uma categoria própria. A poeira estelar e os objetos espaciais não aparecem.`]}),`
`,t.jsx(i,{name:`overlay-nightmare`,alt:`Sobreposição do sono durante um pesadelo, com um crânio e um brilho vermelho`}),`
`,t.jsx(n.h2,{id:`slides`,children:`Slides`}),`
`,t.jsx(n.p,{children:`Em uma noite normal, a categoria de cada slide é aleatória.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Categoria`}),t.jsx(n.th,{children:`Chance`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Fatos`}),t.jsx(n.td,{children:`40%`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Lore`}),t.jsx(n.td,{children:`30%`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Surreal`}),t.jsx(n.td,{children:`30%`})]})]})]}),`
`,t.jsx(n.p,{children:`Antes disso, cada slide tem 5% de chance de vir da categoria rara “Especiais”.`}),`
`,t.jsx(n.p,{children:`Um slide só se repete depois que metade da categoria dele foi mostrada, ou um terço nos pesadelos.`}),`
`,t.jsxs(n.p,{children:[`Os slides aparecem no idioma do jogo, veja `,t.jsx(n.a,{href:`./languages.md`,children:`idiomas`}),`. Um servidor pode adicionar os seus, veja `,t.jsx(n.a,{href:`./custom-facts.md`,children:`slides próprios`}),`.`]}),`
`,t.jsx(n.h3,{id:`tempo-na-tela`,children:`Tempo na tela`}),`
`,t.jsxs(n.p,{children:[`Quanto mais longo o texto, mais ele fica na tela, entre a duração mínima e a máxima das `,t.jsx(n.a,{href:`#op%C3%A7%C3%B5es`,children:`opções`}),`:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`o décimo mais curto dos slides fica com a duração mínima`}),`
`,t.jsx(n.li,{children:`o décimo mais longo fica com a duração máxima`}),`
`,t.jsx(n.li,{children:`os outros ficam entre as duas`}),`
`]}),`
`,t.jsx(n.p,{children:`O slide anterior some por completo antes de o próximo aparecer. Um texto que não cabe na tela é reduzido.`}),`
`,t.jsx(n.h2,{id:`chat-e-mensagens`,children:`Chat e mensagens`}),`
`,t.jsx(n.p,{children:`Enquanto a sobreposição está visível, o chat fica oculto e não reage ao mouse. Títulos e o texto da barra de ação também ficam ocultos. Tudo volta quando o jogador se levanta.`}),`
`,t.jsxs(n.p,{children:[`As mensagens vanilla sobre jogadores dormindo são ocultadas pelo servidor, veja `,t.jsx(n.a,{href:`./for-servers.md#mensagens-de-sono-vanilla`,children:`para servidores`}),`.`]}),`
`,t.jsx(n.h2,{id:`opções`,children:`Opções`}),`
`,t.jsx(n.p,{children:`Elas ficam na aba “Sobreposição do sono” do menu de configuração, ao lado de uma prévia ao vivo.`}),`
`,t.jsx(i,{name:`menu-sleep-overlay`,alt:`Aba “Sobreposição do sono” do menu de configuração com duas prévias`}),`
`,t.jsx(r,{section:`sleepOverlay`})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as headings};