import{t as e}from"./jsx-runtime-D5cxsdgm.js";var t=e(),n=[{id:`instalação`,text:`Instalação`,depth:2},{id:`quem-recebe-as-recompensas-da-manhã`,text:`Quem recebe as recompensas da manhã`,depth:2},{id:`hud-de-jogadores-dormindo`,text:`HUD de jogadores dormindo`,depth:2},{id:`fantasmas`,text:`Fantasmas`,depth:2},{id:`mensagens-de-sono-vanilla`,text:`Mensagens de sono vanilla`,depth:2},{id:`mudar-os-ajustes`,text:`Mudar os ajustes`,depth:2},{id:`opções-do-servidor`,text:`Opções do servidor`,depth:2},{id:`carga`,text:`Carga`,depth:2}];function r(e){let n={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...e.components},{Options:r,Shot:i,SleepingPlayersHud:o}=n;return r||a(`Options`,!0),i||a(`Shot`,!0),o||a(`SleepingPlayersHud`,!0),t.jsxs(t.Fragment,{children:[t.jsx(n.h2,{id:`instalação`,children:`Instalação`}),`
`,t.jsx(n.p,{children:`O mod é instalado no servidor e em cada cliente, na mesma versão. Um cliente sem o mod ou com outra versão é recusado ao se conectar, e a mensagem informa a versão do servidor.`}),`
`,t.jsx(n.h2,{id:`quem-recebe-as-recompensas-da-manhã`,children:`Quem recebe as recompensas da manhã`}),`
`,t.jsxs(n.p,{children:[`O mod segue a regra de jogo vanilla `,t.jsx(n.code,{children:`playersSleepingPercentage`}),`. Quando ela está abaixo de 100, parte dos jogadores pode pular a noite por todos.`]}),`
`,t.jsxs(n.p,{children:[`O `,t.jsx(n.a,{href:`./summary-screen.md`,children:`resumo`}),`, o `,t.jsx(n.a,{href:`./well-rested.md`,children:`Descanso`}),` e a `,t.jsx(n.a,{href:`./player-statistics.md#experi%C3%AAncia-pelo-dia`,children:`experiência`}),` vão só para quem dormiu. Tempestades, outras dimensões e mods de sono podem mudar o momento em que chegam, veja `,t.jsx(n.a,{href:`./summary-screen.md#quando-o-resumo-chega`,children:`quando o resumo chega`}),`.`]}),`
`,t.jsx(n.h2,{id:`hud-de-jogadores-dormindo`,children:`HUD de jogadores dormindo`}),`
`,t.jsxs(n.p,{children:[`Enquanto pelo menos um jogador dorme no Mundo Superior, uma plaquinha mostra quantos estão na cama. Espectadores não contam. A aparência dela segue o `,t.jsx(n.a,{href:`./themes.md`,children:`tema`}),`:`]}),`
`,t.jsx(o,{}),`
`,t.jsxs(n.p,{children:[`A plaquinha fica no canto superior esquerdo ou no superior direito, abaixo dos ícones de efeitos. Ela some na tela `,t.jsx(n.code,{children:`F3`}),`, e com `,t.jsx(n.code,{children:`F1`}),` junto com o resto da interface.`]}),`
`,t.jsx(n.h2,{id:`fantasmas`,children:`Fantasmas`}),`
`,t.jsx(n.p,{children:`No vanilla, pular a noite zera o temporizador de fantasmas só para quem dormiu, então quem ficou acordado pode encontrar fantasmas na noite seguinte.`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Zerar o temporizador de fantasmas para quem não dormiu`}),` zera o temporizador de todos os jogadores da dimensão, menos os espectadores.`]}),`
`,t.jsx(n.h2,{id:`mensagens-de-sono-vanilla`,children:`Mensagens de sono vanilla`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Ocultar as mensagens de sono originais`}),` tira as mensagens sobre quantos jogadores dormem e sobre pular a noite. O HUD de jogadores dormindo mostra a mesma informação.`]}),`
`,t.jsx(n.h2,{id:`mudar-os-ajustes`,children:`Mudar os ajustes`}),`
`,t.jsxs(n.p,{children:[`Operadores com nível de permissão 2 mudam os ajustes do servidor no `,t.jsx(n.a,{href:`./config.md#menu-de-configura%C3%A7%C3%A3o`,children:`menu de configuração`}),`, sem acesso aos arquivos dele. Os valores novos são salvos no servidor e enviados na hora a todos os jogadores.`]}),`
`,t.jsxs(n.p,{children:[`O arquivo `,t.jsx(n.code,{children:`config/midnightthoughts/midnightthoughts.json`}),` também pode ser editado à mão e aplicado com `,t.jsx(n.code,{children:`/midnightthoughts reload config`}),`.`]}),`
`,t.jsxs(n.p,{children:[`Os jogadores usam os ajustes do servidor. Só os `,t.jsx(n.a,{href:`./config.md#ajustes-do-servidor-e-pessoais`,children:`ajustes pessoais`}),` vêm dos arquivos deles.`]}),`
`,t.jsx(n.h2,{id:`opções-do-servidor`,children:`Opções do servidor`}),`
`,t.jsx(i,{name:`menu-server`,alt:`Aba “Comportamento do servidor” do menu de configuração`}),`
`,t.jsx(r,{section:`server`}),`
`,t.jsx(r,{section:`ui`,only:`hideSleepingPlayersHud sleepingPlayersHudPosition`}),`
`,t.jsx(n.h2,{id:`carga`,children:`Carga`}),`
`,t.jsx(n.p,{children:`O conforto é analisado quando um jogador vai para a cama e quando olha para uma cama com a dica de conforto. Para quem está dormindo, o resultado é guardado por 5 segundos.`}),`
`,t.jsxs(n.p,{children:[`O custo cresce com `,t.jsx(n.strong,{children:`Raio de análise de conforto`}),`: 5 blocos verificam até 1331 blocos, 8 blocos até 4913.`]}),`
`,t.jsx(n.p,{children:`As partes desligadas não fazem nenhum trabalho:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Sem a sobreposição, nenhum slide é enviado aos jogadores.`}),`
`,t.jsx(n.li,{children:`HUDs ocultos não recebem atualizações regulares.`}),`
`,t.jsx(n.li,{children:`Sem o resumo, o MVP e a experiência, nenhuma estatística é contada.`}),`
`]})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as headings};