import{t as e}from"./jsx-runtime-D5cxsdgm.js";var t=e(),n=[{id:`gewöhnliche-nacht`,text:`Gewöhnliche Nacht`,depth:2},{id:`albtraum`,text:`Albtraum`,depth:2},{id:`folien`,text:`Folien`,depth:2},{id:`anzeigedauer`,text:`Anzeigedauer`,depth:3},{id:`chat-und-meldungen`,text:`Chat und Meldungen`,depth:2},{id:`einstellungen`,text:`Einstellungen`,depth:2}];function r(e){let n={a:`a`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Options:r,Shot:i,Sprite:o,Sprites:s}=n;return r||a(`Options`,!0),i||a(`Shot`,!0),o||a(`Sprite`,!0),s||a(`Sprites`,!0),t.jsxs(t.Fragment,{children:[t.jsx(n.p,{children:`Das Overlay bedeckt den Bildschirm, solange der Spieler im Bett liegt. Es zeigt ein Bild, eine Textzeile, die Folie heißt, und einen dünnen Balken mit der Restzeit der Folie. Die Welt dahinter ist abgedunkelt, das Fadenkreuz ausgeblendet.`}),`
`,t.jsx(i,{name:`overlay-night`,alt:`Schlaf-Overlay mit Vollmond, Planeten und einer Folie`}),`
`,t.jsx(n.h2,{id:`gewöhnliche-nacht`,children:`Gewöhnliche Nacht`}),`
`,t.jsx(n.p,{children:`Das Bild ist der Mond in seiner aktuellen Phase.`}),`
`,t.jsxs(s,{children:[t.jsx(o,{name:`moon_phases/full_moon`,label:`Vollmond`}),t.jsx(o,{name:`moon_phases/waning_gibbous`,label:`Abnehmender Mond`}),t.jsx(o,{name:`moon_phases/last_quarter`,label:`Letztes Viertel`}),t.jsx(o,{name:`moon_phases/waning_crescent`,label:`Abnehmende Sichel`}),t.jsx(o,{name:`moon_phases/new_moon`,label:`Neumond`}),t.jsx(o,{name:`moon_phases/waxing_crescent`,label:`Zunehmende Sichel`}),t.jsx(o,{name:`moon_phases/first_quarter`,label:`Erstes Viertel`}),t.jsx(o,{name:`moon_phases/waxing_gibbous`,label:`Zunehmender Mond`})]}),`
`,t.jsx(n.p,{children:`Hinter dem Text zieht Sternenstaub vorbei, der Mond und Folie ausweicht. In der Ferne tauchen Planeten und Sterne auf und verblassen wieder. Die größeren sind seltener und langsamer.`}),`
`,t.jsx(n.h2,{id:`albtraum`,children:`Albtraum`}),`
`,t.jsxs(n.p,{children:[`An einem Ort mit wenig `,t.jsx(n.a,{href:`./comfort-system.md#was-der-komfort-bewirkt`,children:`Komfort`}),` wird die Nacht zum Albtraum. Statt des Mondes erscheint ein Schädel, die Bildschirmränder pulsieren rot, und die Folien kommen aus einer eigenen Kategorie. Sternenstaub und Himmelskörper gibt es dann nicht.`]}),`
`,t.jsx(i,{name:`overlay-nightmare`,alt:`Schlaf-Overlay in einem Albtraum mit Schädel und rotem Leuchten`}),`
`,t.jsx(n.h2,{id:`folien`,children:`Folien`}),`
`,t.jsx(n.p,{children:`In einer normalen Nacht ist die Kategorie jeder Folie zufällig.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Kategorie`}),t.jsx(n.th,{children:`Chance`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Fakten`}),t.jsx(n.td,{children:`40%`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Lore`}),t.jsx(n.td,{children:`30%`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Surreal`}),t.jsx(n.td,{children:`30%`})]})]})]}),`
`,t.jsx(n.p,{children:`Vorher hat jede Folie eine Chance von 5%, aus der seltenen Kategorie „Besonderes“ zu kommen.`}),`
`,t.jsx(n.p,{children:`Eine Folie wiederholt sich erst, wenn die Hälfte ihrer Kategorie gezeigt wurde, bei Albträumen ein Drittel.`}),`
`,t.jsxs(n.p,{children:[`Die Folien erscheinen in der Spielsprache, siehe `,t.jsx(n.a,{href:`./languages.md`,children:`Sprachen`}),`. Ein Server kann eigene hinzufügen, siehe `,t.jsx(n.a,{href:`./custom-facts.md`,children:`eigene Folien`}),`.`]}),`
`,t.jsx(n.h3,{id:`anzeigedauer`,children:`Anzeigedauer`}),`
`,t.jsxs(n.p,{children:[`Je länger der Text, desto länger bleibt er stehen, innerhalb der kürzesten und längsten Anzeigedauer aus den `,t.jsx(n.a,{href:`#einstellungen`,children:`Einstellungen`}),`:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`das kürzeste Zehntel der Folien bekommt die kürzeste Zeit`}),`
`,t.jsx(n.li,{children:`das längste Zehntel bekommt die längste Zeit`}),`
`,t.jsx(n.li,{children:`der Rest liegt dazwischen`}),`
`]}),`
`,t.jsx(n.p,{children:`Die vorige Folie verschwindet ganz, bevor die nächste erscheint. Text, der nicht auf den Bildschirm passt, wird verkleinert.`}),`
`,t.jsx(n.h2,{id:`chat-und-meldungen`,children:`Chat und Meldungen`}),`
`,t.jsx(n.p,{children:`Solange das Overlay zu sehen ist, ist der Chat ausgeblendet und reagiert nicht auf die Maus. Auch Titel und der Text über der Schnellleiste sind ausgeblendet. Wenn der Spieler aufsteht, kommt alles zurück.`}),`
`,t.jsxs(n.p,{children:[`Die Vanilla-Meldungen über schlafende Spieler blendet der Server aus, siehe `,t.jsx(n.a,{href:`./for-servers.md#vanilla-schlafmeldungen`,children:`für Server`}),`.`]}),`
`,t.jsx(n.h2,{id:`einstellungen`,children:`Einstellungen`}),`
`,t.jsx(n.p,{children:`Sie stehen im Tab „Schlaf-Overlay“ des Konfigurationsmenüs, daneben läuft eine Live-Vorschau.`}),`
`,t.jsx(i,{name:`menu-sleep-overlay`,alt:`Tab „Schlaf-Overlay“ des Konfigurationsmenüs mit zwei Vorschauen`}),`
`,t.jsx(r,{section:`sleepOverlay`})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as headings};