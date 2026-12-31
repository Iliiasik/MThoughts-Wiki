import{t as e}from"./jsx-runtime-D5cxsdgm.js";var t=e(),n=[{id:`punti`,text:`Punti`,depth:2},{id:`mvp`,text:`MVP`,depth:2},{id:`esperienza-per-la-giornata`,text:`Esperienza per la giornata`,depth:2},{id:`record`,text:`Record`,depth:2},{id:`opzioni`,text:`Opzioni`,depth:2},{id:`punti-per-azione`,text:`Punti per azione`,depth:3},{id:`mvp-della-notte`,text:`MVP della notte`,depth:3},{id:`esperienza`,text:`Esperienza`,depth:3},{id:`dove-si-salvano`,text:`Dove si salvano`,depth:2}];function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Options:r,Shot:i,SummaryCard:o}=n;return r||a(`Options`,!0),i||a(`Shot`,!0),o||a(`SummaryCard`,!0),t.jsxs(t.Fragment,{children:[t.jsxs(n.p,{children:[`La mod conta sei statistiche per ogni giocatore e le mostra sulla `,t.jsx(n.a,{href:`./summary-screen.md`,children:`scheda del riepilogo`}),`.`]}),`
`,t.jsx(o,{}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Statistica`}),t.jsx(n.th,{children:`Cosa si conta`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Scavati`}),t.jsx(n.td,{children:`Blocchi scavati`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Percorsi`}),t.jsx(n.td,{children:`Distanza in blocchi, a piedi, a nuoto, in volo, con le elitre, in barca e sui carrelli, a cavallo, su maiali e strider`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Uccisi`}),t.jsx(n.td,{children:`Mob uccisi`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Morto`}),t.jsx(n.td,{children:`Morti`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Saltate`}),t.jsx(n.td,{children:`Salti`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Inflitti`}),t.jsx(n.td,{children:`Danni inflitti`})]})]})]}),`
`,t.jsx(n.p,{children:`Ogni giocatore ha il proprio contatore, che parte dopo l'ultima notte dormita per intero. Se gli altri dormono e lui no, il contatore continua. Uscire dal server o riavviarlo non lo azzera.`}),`
`,t.jsx(n.p,{children:`In un mondo che esisteva prima della mod, il conteggio parte quando il giocatore entra per la prima volta con la mod.`}),`
`,t.jsx(n.h2,{id:`punti`,children:`Punti`}),`
`,t.jsx(n.p,{children:`Le statistiche diventano punti. Li usano sia l'MVP sia l'esperienza.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Durante il giorno`}),t.jsx(n.th,{children:`Punti`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Ogni 100 blocchi percorsi`}),t.jsx(n.td,{children:`+2`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Ogni blocco scavato`}),t.jsx(n.td,{children:`+3`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Ogni mob ucciso`}),t.jsx(n.td,{children:`+15`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Ogni 10 salti`}),t.jsx(n.td,{children:`+1`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Ogni morte`}),t.jsx(n.td,{children:`-30`})]})]})]}),`
`,t.jsx(n.p,{children:`Contano solo le centinaia intere di blocchi e le decine intere di salti, e il punteggio non scende mai sotto 0.`}),`
`,t.jsx(n.h2,{id:`mvp`,children:`MVP`}),`
`,t.jsxs(n.p,{children:[`L'MVP è il giocatore con il punteggio più alto tra quelli che si sono svegliati insieme. Si sveglia con il `,t.jsx(n.a,{href:`./well-rested.md`,children:`Riposo`}),` di livello 5 con qualsiasi comfort, per 21 minuti, e la sua scheda è la prima nella schermata di riepilogo.`]}),`
`,t.jsx(n.p,{children:`La notte non ha un MVP quando:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`ha dormito un solo giocatore`}),`
`,t.jsx(n.li,{children:`nessuno ha fatto almeno 10 punti`}),`
`,t.jsx(n.li,{children:`due o più giocatori hanno lo stesso punteggio più alto`}),`
`]}),`
`,t.jsx(n.h2,{id:`esperienza-per-la-giornata`,children:`Esperienza per la giornata`}),`
`,t.jsx(n.p,{children:`Al mattino ogni giocatore che ha dormito riceve esperienza per i propri punti, anche in giocatore singolo. Essere l'MVP non la cambia. Un punto vale 0,03 di esperienza, e la parte decimale si scarta.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Durante il giorno`}),t.jsx(n.th,{children:`Punti`}),t.jsx(n.th,{children:`Esperienza`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`2000 blocchi percorsi`}),t.jsx(n.td,{children:`40`}),t.jsx(n.td,{children:`1`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`20 mob uccisi`}),t.jsx(n.td,{children:`300`}),t.jsx(n.td,{children:`9`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`500 blocchi scavati`}),t.jsx(n.td,{children:`1500`}),t.jsx(n.td,{children:`45`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`2000 blocchi scavati`}),t.jsx(n.td,{children:`6000`}),t.jsx(n.td,{children:`180`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Nei modpack con fattorie di mob o attrezzi che scavano molti blocchi insieme, un giorno può portare migliaia di punti. `,t.jsx(n.strong,{children:`Limite di esperienza per sonno`}),` limita quanto può dare un singolo sonno.`]}),`
`,t.jsx(n.h2,{id:`record`,children:`Record`}),`
`,t.jsx(n.p,{children:`La mod conserva tre record personali: distanza, blocchi scavati e mob uccisi. Batterne uno dà un obiettivo sulla scheda del riepilogo. La prima notte con la mod non dà mai un record.`}),`
`,t.jsx(n.h2,{id:`opzioni`,children:`Opzioni`}),`
`,t.jsx(n.p,{children:`Si trovano nella scheda «Punteggio» del menu di configurazione.`}),`
`,t.jsx(i,{name:`menu-scoring`,alt:`Scheda «Punteggio» del menu di configurazione`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Con `,t.jsx(n.strong,{children:`Schermata di riepilogo`}),` su NO, i record e gli `,t.jsx(n.a,{href:`./custom-achievements.md`,children:`obiettivi personali`}),` non si contano.`]}),`
`,t.jsx(n.li,{children:`Se il riepilogo, l'MVP e l'esperienza sono tutti disattivati, non si conta nulla. Quando uno di loro viene riattivato, il conteggio riparte da zero.`}),`
`]}),`
`,t.jsx(n.h3,{id:`punti-per-azione`,children:`Punti per azione`}),`
`,t.jsx(r,{section:`scoring`}),`
`,t.jsx(n.h3,{id:`mvp-della-notte`,children:`MVP della notte`}),`
`,t.jsx(r,{section:`scoring.mvp`}),`
`,t.jsx(n.h3,{id:`esperienza`,children:`Esperienza`}),`
`,t.jsx(r,{section:`scoring.experience`}),`
`,t.jsx(n.h2,{id:`dove-si-salvano`,children:`Dove si salvano`}),`
`,t.jsxs(n.p,{children:[`Contatori, record e obiettivi ottenuti si salvano separatamente per ogni mondo, in `,t.jsx(n.code,{children:`midnightthoughts_stats.json`}),` nella cartella del mondo.`]})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as headings};