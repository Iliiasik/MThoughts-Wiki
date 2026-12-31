import{t as e}from"./jsx-runtime-D5cxsdgm.js";var t=e(),n=[{id:`installazione`,text:`Installazione`,depth:2},{id:`chi-riceve-le-ricompense-del-mattino`,text:`Chi riceve le ricompense del mattino`,depth:2},{id:`hud-dei-dormienti`,text:`HUD dei dormienti`,depth:2},{id:`phantom`,text:`Phantom`,depth:2},{id:`messaggi-vanilla-sul-sonno`,text:`Messaggi vanilla sul sonno`,depth:2},{id:`cambiare-le-impostazioni`,text:`Cambiare le impostazioni`,depth:2},{id:`opzioni-del-server`,text:`Opzioni del server`,depth:2},{id:`carico`,text:`Carico`,depth:2}];function r(e){let n={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...e.components},{Options:r,Shot:i,SleepingPlayersHud:o}=n;return r||a(`Options`,!0),i||a(`Shot`,!0),o||a(`SleepingPlayersHud`,!0),t.jsxs(t.Fragment,{children:[t.jsx(n.h2,{id:`installazione`,children:`Installazione`}),`
`,t.jsx(n.p,{children:`La mod si installa sul server e su ogni client, nella stessa versione. Un client senza la mod o con un'altra versione viene rifiutato alla connessione, e il messaggio indica la versione del server.`}),`
`,t.jsx(n.h2,{id:`chi-riceve-le-ricompense-del-mattino`,children:`Chi riceve le ricompense del mattino`}),`
`,t.jsxs(n.p,{children:[`La mod segue la regola di gioco vanilla `,t.jsx(n.code,{children:`playersSleepingPercentage`}),`. Se è sotto 100, una parte dei giocatori può saltare la notte per tutti.`]}),`
`,t.jsxs(n.p,{children:[`Il `,t.jsx(n.a,{href:`./summary-screen.md`,children:`riepilogo`}),`, il `,t.jsx(n.a,{href:`./well-rested.md`,children:`Riposo`}),` e l'`,t.jsx(n.a,{href:`./player-statistics.md#esperienza-per-la-giornata`,children:`esperienza`}),` vanno solo a chi ha dormito. I temporali, le altre dimensioni e le mod sul sonno possono spostare il momento in cui arrivano, vedi `,t.jsx(n.a,{href:`./summary-screen.md#quando-arriva-il-riepilogo`,children:`quando arriva il riepilogo`}),`.`]}),`
`,t.jsx(n.h2,{id:`hud-dei-dormienti`,children:`HUD dei dormienti`}),`
`,t.jsxs(n.p,{children:[`Finché almeno un giocatore dorme nel Sopramondo, una piccola targhetta mostra quanti sono a letto. Gli spettatori non contano. L'aspetto segue il `,t.jsx(n.a,{href:`./themes.md`,children:`tema`}),`:`]}),`
`,t.jsx(o,{}),`
`,t.jsxs(n.p,{children:[`La targhetta sta nell'angolo in alto a sinistra o in quello in alto a destra, sotto le icone degli effetti. È nascosta nella schermata `,t.jsx(n.code,{children:`F3`}),`, e con `,t.jsx(n.code,{children:`F1`}),` insieme al resto dell'interfaccia.`]}),`
`,t.jsx(n.h2,{id:`phantom`,children:`Phantom`}),`
`,t.jsx(n.p,{children:`In vanilla, saltare la notte azzera il timer dei phantom solo per chi ha dormito, quindi chi è rimasto sveglio può incontrarli la notte dopo.`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Azzera il timer dei phantom per chi non ha dormito`}),` azzera il timer per tutti i giocatori della dimensione tranne gli spettatori.`]}),`
`,t.jsx(n.h2,{id:`messaggi-vanilla-sul-sonno`,children:`Messaggi vanilla sul sonno`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Nascondi i messaggi di sonno originali`}),` blocca i messaggi sul numero di giocatori che dormono e sul salto della notte. L'HUD dei dormienti mostra le stesse informazioni.`]}),`
`,t.jsx(n.h2,{id:`cambiare-le-impostazioni`,children:`Cambiare le impostazioni`}),`
`,t.jsxs(n.p,{children:[`Gli operatori con livello di permesso 2 cambiano le impostazioni del server nel `,t.jsx(n.a,{href:`./config.md#menu-di-configurazione`,children:`menu di configurazione`}),`, senza accesso ai suoi file. I nuovi valori si salvano sul server e vengono inviati subito a tutti i giocatori.`]}),`
`,t.jsxs(n.p,{children:[`Il file `,t.jsx(n.code,{children:`config/midnightthoughts/midnightthoughts.json`}),` si può anche modificare a mano e applicare con `,t.jsx(n.code,{children:`/midnightthoughts reload config`}),`.`]}),`
`,t.jsxs(n.p,{children:[`I giocatori usano le impostazioni del server. Dai loro file vengono solo le `,t.jsx(n.a,{href:`./config.md#impostazioni-del-server-e-personali`,children:`impostazioni personali`}),`.`]}),`
`,t.jsx(n.h2,{id:`opzioni-del-server`,children:`Opzioni del server`}),`
`,t.jsx(i,{name:`menu-server`,alt:`Scheda «Comportamento del server» del menu di configurazione`}),`
`,t.jsx(r,{section:`server`}),`
`,t.jsx(r,{section:`ui`,only:`hideSleepingPlayersHud sleepingPlayersHudPosition`}),`
`,t.jsx(n.h2,{id:`carico`,children:`Carico`}),`
`,t.jsx(n.p,{children:`Il comfort si analizza quando un giocatore va a letto e quando guarda un letto con il riquadro del comfort. Per chi dorme il risultato viene tenuto per 5 secondi.`}),`
`,t.jsxs(n.p,{children:[`Il costo cresce con `,t.jsx(n.strong,{children:`Raggio di analisi del comfort`}),`: 5 blocchi ne controllano fino a 1331, 8 blocchi fino a 4913.`]}),`
`,t.jsx(n.p,{children:`Le parti disattivate non fanno alcun lavoro:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Senza la sovrapposizione non vengono inviate slide ai giocatori.`}),`
`,t.jsx(n.li,{children:`Per gli HUD nascosti non ci sono aggiornamenti regolari.`}),`
`,t.jsx(n.li,{children:`Senza il riepilogo, l'MVP e l'esperienza non si contano statistiche.`}),`
`]})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as headings};