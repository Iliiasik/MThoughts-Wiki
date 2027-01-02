import{t as e}from"./jsx-runtime-D5cxsdgm.js";var t=e(),n=[{id:`nuit-ordinaire`,text:`Nuit ordinaire`,depth:2},{id:`cauchemar`,text:`Cauchemar`,depth:2},{id:`diapositives`,text:`Diapositives`,depth:2},{id:`temps-à-lécran`,text:`Temps à l'écran`,depth:3},{id:`chat-et-messages`,text:`Chat et messages`,depth:2},{id:`options`,text:`Options`,depth:2}];function r(e){let n={a:`a`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Options:r,Shot:i,Sprite:o,Sprites:s}=n;return r||a(`Options`,!0),i||a(`Shot`,!0),o||a(`Sprite`,!0),s||a(`Sprites`,!0),t.jsxs(t.Fragment,{children:[t.jsx(n.p,{children:`La surimpression couvre l'écran tant que le joueur est au lit. Elle montre une image, une ligne de texte appelée diapositive et une fine barre avec le temps restant de la diapositive. Le monde derrière est assombri et le viseur masqué.`}),`
`,t.jsx(i,{name:`overlay-night`,alt:`Surimpression de sommeil avec la pleine lune, des planètes et une diapositive`}),`
`,t.jsx(n.h2,{id:`nuit-ordinaire`,children:`Nuit ordinaire`}),`
`,t.jsx(n.p,{children:`L'image est la lune dans sa phase actuelle.`}),`
`,t.jsxs(s,{children:[t.jsx(o,{name:`moon_phases/full_moon`,label:`Pleine lune`}),t.jsx(o,{name:`moon_phases/waning_gibbous`,label:`Gibbeuse décroissante`}),t.jsx(o,{name:`moon_phases/last_quarter`,label:`Dernier quartier`}),t.jsx(o,{name:`moon_phases/waning_crescent`,label:`Dernier croissant`}),t.jsx(o,{name:`moon_phases/new_moon`,label:`Nouvelle lune`}),t.jsx(o,{name:`moon_phases/waxing_crescent`,label:`Premier croissant`}),t.jsx(o,{name:`moon_phases/first_quarter`,label:`Premier quartier`}),t.jsx(o,{name:`moon_phases/waxing_gibbous`,label:`Gibbeuse croissante`})]}),`
`,t.jsx(n.p,{children:`De la poussière d'étoiles dérive derrière le texte en évitant la lune et la diapositive. Au loin, des planètes et des étoiles apparaissent puis s'effacent. Les plus grandes sont plus rares et plus lentes.`}),`
`,t.jsx(n.h2,{id:`cauchemar`,children:`Cauchemar`}),`
`,t.jsxs(n.p,{children:[`Dans un endroit peu `,t.jsx(n.a,{href:`./comfort-system.md#ce-que-change-le-confort`,children:`confortable`}),`, la nuit tourne au cauchemar. Un crâne remplace la lune, une lueur rouge palpite aux bords de l'écran, et les diapositives viennent de leur propre catégorie. La poussière d'étoiles et les objets célestes ne s'affichent pas.`]}),`
`,t.jsx(i,{name:`overlay-nightmare`,alt:`Surimpression de sommeil pendant un cauchemar, avec un crâne et une lueur rouge`}),`
`,t.jsx(n.h2,{id:`diapositives`,children:`Diapositives`}),`
`,t.jsx(n.p,{children:`Une nuit ordinaire, la catégorie de chaque diapositive est tirée au hasard.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Catégorie`}),t.jsx(n.th,{children:`Chance`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Faits`}),t.jsx(n.td,{children:`40%`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Lore`}),t.jsx(n.td,{children:`30%`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Surréaliste`}),t.jsx(n.td,{children:`30%`})]})]})]}),`
`,t.jsx(n.p,{children:`Avant ce tirage, chaque diapositive a 5% de chances de venir de la catégorie rare «\xA0Spéciales ».`}),`
`,t.jsx(n.p,{children:`Une diapositive ne revient pas avant que la moitié de sa catégorie soit passée, ou un tiers pour les cauchemars.`}),`
`,t.jsxs(n.p,{children:[`Les diapositives s'affichent dans la langue du jeu, voir `,t.jsx(n.a,{href:`./languages.md`,children:`langues`}),`. Un serveur peut ajouter les siennes, voir `,t.jsx(n.a,{href:`./custom-facts.md`,children:`diapositives personnalisées`}),`.`]}),`
`,t.jsx(n.h3,{id:`temps-à-lécran`,children:`Temps à l'écran`}),`
`,t.jsxs(n.p,{children:[`Plus le texte est long, plus il reste affiché, entre la durée minimale et la durée maximale fixées dans les `,t.jsx(n.a,{href:`#options`,children:`options`}),`\xA0:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`le dixième des diapositives les plus courtes a la durée minimale`}),`
`,t.jsx(n.li,{children:`le dixième des plus longues a la durée maximale`}),`
`,t.jsx(n.li,{children:`les autres se situent entre les deux`}),`
`]}),`
`,t.jsx(n.p,{children:`La diapositive précédente s'efface complètement avant que la suivante apparaisse. Un texte qui dépasse de l'écran est réduit.`}),`
`,t.jsx(n.h2,{id:`chat-et-messages`,children:`Chat et messages`}),`
`,t.jsx(n.p,{children:`Tant que la surimpression est visible, le chat est masqué et ne réagit pas à la souris. Les titres et le texte de la barre d'action sont masqués aussi. Tout revient quand le joueur se lève.`}),`
`,t.jsxs(n.p,{children:[`Les messages vanilla sur les dormeurs sont masqués par le serveur, voir `,t.jsx(n.a,{href:`./for-servers.md#messages-de-sommeil-vanilla`,children:`pour les serveurs`}),`.`]}),`
`,t.jsx(n.h2,{id:`options`,children:`Options`}),`
`,t.jsx(n.p,{children:`Elles se trouvent dans l'onglet «\xA0Surimpression de sommeil\xA0» du menu de configuration, à côté d'un aperçu en direct.`}),`
`,t.jsx(i,{name:`menu-sleep-overlay`,alt:`Onglet «\xA0Surimpression de sommeil\xA0» du menu de configuration avec deux aperçus`}),`
`,t.jsx(r,{section:`sleepOverlay`})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as headings};