import{t as e}from"./jsx-runtime-D5cxsdgm.js";var t=e(),n=[{id:`points`,text:`Points`,depth:2},{id:`mvp`,text:`MVP`,depth:2},{id:`expérience-pour-la-journée`,text:`Expérience pour la journée`,depth:2},{id:`records`,text:`Records`,depth:2},{id:`options`,text:`Options`,depth:2},{id:`points-par-action`,text:`Points par action`,depth:3},{id:`mvp-de-la-nuit`,text:`MVP de la nuit`,depth:3},{id:`expérience`,text:`Expérience`,depth:3},{id:`stockage`,text:`Stockage`,depth:2}];function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Options:r,Shot:i,SummaryCard:o}=n;return r||a(`Options`,!0),i||a(`Shot`,!0),o||a(`SummaryCard`,!0),t.jsxs(t.Fragment,{children:[t.jsxs(n.p,{children:[`Le mod compte six statistiques pour chaque joueur et les affiche sur la `,t.jsx(n.a,{href:`./summary-screen.md`,children:`carte du bilan`}),`.`]}),`
`,t.jsx(o,{}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Statistique`}),t.jsx(n.th,{children:`Ce qui est compté`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Minés`}),t.jsx(n.td,{children:`Blocs minés`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Parcourus`}),t.jsx(n.td,{children:`Distance en blocs, à pied, à la nage, en vol, avec des élytres, en bateau et en wagonnet, à dos de cheval, de cochon et d'arpenteur`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Tués`}),t.jsx(n.td,{children:`Créatures tuées`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Mort`}),t.jsx(n.td,{children:`Morts`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Sautés`}),t.jsx(n.td,{children:`Sauts`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Infligés`}),t.jsx(n.td,{children:`Dégâts infligés`})]})]})]}),`
`,t.jsx(n.p,{children:`Chaque joueur a son propre compteur, qui démarre après la dernière nuit qu'il a dormie jusqu'au bout. Si les autres dorment et pas lui, il continue. Quitter le serveur ou le redémarrer ne le remet pas à zéro.`}),`
`,t.jsx(n.p,{children:`Dans un monde créé avant l'installation du mod, le comptage commence à la première connexion du joueur avec le mod.`}),`
`,t.jsx(n.h2,{id:`points`,children:`Points`}),`
`,t.jsx(n.p,{children:`Les statistiques sont converties en points. Le MVP et l'expérience s'en servent tous les deux.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Dans la journée`}),t.jsx(n.th,{children:`Points`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Tous les 100 blocs parcourus`}),t.jsx(n.td,{children:`+2`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Chaque bloc miné`}),t.jsx(n.td,{children:`+3`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Chaque créature tuée`}),t.jsx(n.td,{children:`+15`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Tous les 10 sauts`}),t.jsx(n.td,{children:`+1`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Chaque mort`}),t.jsx(n.td,{children:`-30`})]})]})]}),`
`,t.jsx(n.p,{children:`Seules les centaines de blocs et les dizaines de sauts complètes comptent, et le score ne descend jamais sous 0.`}),`
`,t.jsx(n.h2,{id:`mvp`,children:`MVP`}),`
`,t.jsxs(n.p,{children:[`Le MVP est le joueur au meilleur score parmi ceux qui se sont réveillés ensemble. Il se réveille avec le `,t.jsx(n.a,{href:`./well-rested.md`,children:`Repos`}),` de niveau 5 quel que soit le confort, pour 21 minutes, et sa carte passe en premier sur l'écran de bilan.`]}),`
`,t.jsx(n.p,{children:`La nuit n'a pas de MVP si\xA0:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`un seul joueur a dormi`}),`
`,t.jsx(n.li,{children:`personne n'a marqué au moins 10 points`}),`
`,t.jsx(n.li,{children:`deux joueurs ou plus partagent le meilleur score`}),`
`]}),`
`,t.jsx(n.h2,{id:`expérience-pour-la-journée`,children:`Expérience pour la journée`}),`
`,t.jsx(n.p,{children:`Au matin, chaque joueur qui a dormi reçoit de l'expérience pour ses propres points, en solo aussi. Être MVP n'y change rien. Un point vaut 0,03 d'expérience, et la partie décimale est supprimée.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Dans la journée`}),t.jsx(n.th,{children:`Points`}),t.jsx(n.th,{children:`Expérience`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`2000 blocs parcourus`}),t.jsx(n.td,{children:`40`}),t.jsx(n.td,{children:`1`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`20 créatures tuées`}),t.jsx(n.td,{children:`300`}),t.jsx(n.td,{children:`9`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`500 blocs minés`}),t.jsx(n.td,{children:`1500`}),t.jsx(n.td,{children:`45`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`2000 blocs minés`}),t.jsx(n.td,{children:`6000`}),t.jsx(n.td,{children:`180`})]})]})]}),`
`,t.jsxs(n.p,{children:[`Dans les modpacks avec des fermes à mobs ou des outils qui minent beaucoup de blocs à la fois, une journée peut rapporter des milliers de points. `,t.jsx(n.strong,{children:`Limite d'expérience par sommeil`}),` plafonne ce que donne un seul sommeil.`]}),`
`,t.jsx(n.h2,{id:`records`,children:`Records`}),`
`,t.jsx(n.p,{children:`Le mod garde trois records personnels\xA0: la distance, les blocs minés et les créatures tuées. En battre un donne un succès sur la carte du bilan. La première nuit avec le mod ne donne jamais de record.`}),`
`,t.jsx(n.h2,{id:`options`,children:`Options`}),`
`,t.jsx(n.p,{children:`Elles se trouvent dans l'onglet «\xA0Score\xA0» du menu de configuration.`}),`
`,t.jsx(i,{name:`menu-scoring`,alt:`Onglet «\xA0Score\xA0» du menu de configuration`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Quand `,t.jsx(n.strong,{children:`Écran de bilan`}),` est sur NON, les records et les `,t.jsx(n.a,{href:`./custom-achievements.md`,children:`succès personnalisés`}),` ne sont pas comptés.`]}),`
`,t.jsx(n.li,{children:`Si le bilan, le MVP et l'expérience sont tous désactivés, rien n'est compté. Quand l'un d'eux est réactivé, le comptage repart de zéro.`}),`
`]}),`
`,t.jsx(n.h3,{id:`points-par-action`,children:`Points par action`}),`
`,t.jsx(r,{section:`scoring`}),`
`,t.jsx(n.h3,{id:`mvp-de-la-nuit`,children:`MVP de la nuit`}),`
`,t.jsx(r,{section:`scoring.mvp`}),`
`,t.jsx(n.h3,{id:`expérience`,children:`Expérience`}),`
`,t.jsx(r,{section:`scoring.experience`}),`
`,t.jsx(n.h2,{id:`stockage`,children:`Stockage`}),`
`,t.jsxs(n.p,{children:[`Les compteurs, les records et les succès obtenus sont enregistrés pour chaque monde, dans `,t.jsx(n.code,{children:`midnightthoughts_stats.json`}),` dans le dossier du monde.`]})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as headings};