import{t as e}from"./jsx-runtime-D5cxsdgm.js";var t=e(),n=[{id:`installation`,text:`Installation`,depth:2},{id:`qui-reçoit-les-récompenses-du-matin`,text:`Qui reçoit les récompenses du matin`,depth:2},{id:`compteur-de-dormeurs`,text:`Compteur de dormeurs`,depth:2},{id:`phantoms`,text:`Phantoms`,depth:2},{id:`messages-de-sommeil-vanilla`,text:`Messages de sommeil vanilla`,depth:2},{id:`modifier-les-réglages`,text:`Modifier les réglages`,depth:2},{id:`options-du-serveur`,text:`Options du serveur`,depth:2},{id:`charge`,text:`Charge`,depth:2}];function r(e){let n={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...e.components},{Options:r,Shot:i,SleepingPlayersHud:o}=n;return r||a(`Options`,!0),i||a(`Shot`,!0),o||a(`SleepingPlayersHud`,!0),t.jsxs(t.Fragment,{children:[t.jsx(n.h2,{id:`installation`,children:`Installation`}),`
`,t.jsx(n.p,{children:`Le mod s'installe sur le serveur et sur chaque client, dans la même version. Un client sans le mod ou avec une autre version est refusé à la connexion, et le message indique la version du serveur.`}),`
`,t.jsx(n.h2,{id:`qui-reçoit-les-récompenses-du-matin`,children:`Qui reçoit les récompenses du matin`}),`
`,t.jsxs(n.p,{children:[`Le mod suit la règle de jeu vanilla `,t.jsx(n.code,{children:`playersSleepingPercentage`}),`. En dessous de 100, une partie des joueurs peut passer la nuit pour tout le monde.`]}),`
`,t.jsxs(n.p,{children:[`Seuls les joueurs qui ont dormi reçoivent le `,t.jsx(n.a,{href:`./summary-screen.md`,children:`bilan`}),`, le `,t.jsx(n.a,{href:`./well-rested.md`,children:`Repos`}),` et l'`,t.jsx(n.a,{href:`./player-statistics.md#exp%C3%A9rience-pour-la-journ%C3%A9e`,children:`expérience`}),`. Les orages, les autres dimensions et les mods de sommeil peuvent décaler ce moment, voir `,t.jsx(n.a,{href:`./summary-screen.md#quand-arrive-le-bilan`,children:`quand arrive le bilan`}),`.`]}),`
`,t.jsx(n.h2,{id:`compteur-de-dormeurs`,children:`Compteur de dormeurs`}),`
`,t.jsxs(n.p,{children:[`Tant qu'au moins un joueur dort à la Surface, une petite plaque indique combien sont au lit. Les spectateurs ne comptent pas. Son aspect suit le `,t.jsx(n.a,{href:`./themes.md`,children:`thème`}),`\xA0:`]}),`
`,t.jsx(o,{}),`
`,t.jsxs(n.p,{children:[`La plaque se place dans le coin supérieur gauche ou dans le coin supérieur droit, sous les icônes d'effets. Elle est masquée sur l'écran `,t.jsx(n.code,{children:`F3`}),`, et avec `,t.jsx(n.code,{children:`F1`}),` comme le reste de l'interface.`]}),`
`,t.jsx(n.h2,{id:`phantoms`,children:`Phantoms`}),`
`,t.jsx(n.p,{children:`En vanilla, passer la nuit ne remet le compteur de Phantoms à zéro que pour ceux qui ont dormi. Ceux qui sont restés éveillés peuvent donc croiser des Phantoms la nuit suivante.`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Réinitialiser le compteur de fantômes pour les non-dormeurs`}),` remet le compteur à zéro pour tous les joueurs de la dimension, sauf les spectateurs.`]}),`
`,t.jsx(n.h2,{id:`messages-de-sommeil-vanilla`,children:`Messages de sommeil vanilla`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Masquer les messages de sommeil d'origine`}),` supprime les messages sur le nombre de dormeurs et sur le passage de la nuit. Le compteur de dormeurs donne les mêmes informations.`]}),`
`,t.jsx(n.h2,{id:`modifier-les-réglages`,children:`Modifier les réglages`}),`
`,t.jsxs(n.p,{children:[`Les opérateurs de niveau de permission 2 modifient les réglages du serveur dans le `,t.jsx(n.a,{href:`./config.md#menu-de-configuration`,children:`menu de configuration`}),`, sans accès à ses fichiers. Les nouvelles valeurs sont enregistrées sur le serveur et envoyées aussitôt à tous les joueurs.`]}),`
`,t.jsxs(n.p,{children:[`Le fichier `,t.jsx(n.code,{children:`config/midnightthoughts/midnightthoughts.json`}),` peut aussi être modifié à la main puis appliqué avec `,t.jsx(n.code,{children:`/midnightthoughts reload config`}),`.`]}),`
`,t.jsxs(n.p,{children:[`Les joueurs utilisent les réglages du serveur. Seuls les `,t.jsx(n.a,{href:`./config.md#r%C3%A9glages-du-serveur-et-r%C3%A9glages-personnels`,children:`réglages personnels`}),` viennent de leurs propres fichiers.`]}),`
`,t.jsx(n.h2,{id:`options-du-serveur`,children:`Options du serveur`}),`
`,t.jsx(i,{name:`menu-server`,alt:`Onglet «\xA0Comportement du serveur\xA0» du menu de configuration`}),`
`,t.jsx(r,{section:`server`}),`
`,t.jsx(r,{section:`ui`,only:`hideSleepingPlayersHud sleepingPlayersHudPosition`}),`
`,t.jsx(n.h2,{id:`charge`,children:`Charge`}),`
`,t.jsx(n.p,{children:`Le confort est analysé quand un joueur se couche et quand il regarde un lit avec l'infobulle de confort. Pour un joueur endormi, le résultat est gardé 5 secondes.`}),`
`,t.jsxs(n.p,{children:[`Le coût augmente avec `,t.jsx(n.strong,{children:`Rayon d'analyse du confort`}),`\xA0: 5 blocs font jusqu'à 1331 blocs vérifiés, 8 blocs jusqu'à 4913.`]}),`
`,t.jsx(n.p,{children:`Les parties désactivées ne font aucun travail\xA0:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Sans la surimpression, aucune diapositive n'est envoyée aux joueurs.`}),`
`,t.jsx(n.li,{children:`Les indicateurs masqués ne reçoivent pas de mises à jour régulières.`}),`
`,t.jsx(n.li,{children:`Sans le bilan, le MVP et l'expérience, aucune statistique n'est comptée.`}),`
`]})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as headings};