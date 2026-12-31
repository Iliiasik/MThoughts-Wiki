import{t as e}from"./jsx-runtime-D5cxsdgm.js";var t=e(),n=[{id:`installation`,text:`Installation`,depth:2},{id:`wer-die-belohnungen-am-morgen-bekommt`,text:`Wer die Belohnungen am Morgen bekommt`,depth:2},{id:`anzeige-schlafender-spieler`,text:`Anzeige schlafender Spieler`,depth:2},{id:`phantome`,text:`Phantome`,depth:2},{id:`vanilla-schlafmeldungen`,text:`Vanilla-Schlafmeldungen`,depth:2},{id:`einstellungen-ändern`,text:`Einstellungen ändern`,depth:2},{id:`servereinstellungen`,text:`Servereinstellungen`,depth:2},{id:`last`,text:`Last`,depth:2}];function r(e){let n={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...e.components},{Options:r,Shot:i,SleepingPlayersHud:o}=n;return r||a(`Options`,!0),i||a(`Shot`,!0),o||a(`SleepingPlayersHud`,!0),t.jsxs(t.Fragment,{children:[t.jsx(n.h2,{id:`installation`,children:`Installation`}),`
`,t.jsx(n.p,{children:`Die Mod kommt auf den Server und auf jeden Client, überall in derselben Version. Ein Client ohne die Mod oder mit einer anderen Version wird beim Verbinden abgewiesen, und die Meldung nennt die Version des Servers.`}),`
`,t.jsx(n.h2,{id:`wer-die-belohnungen-am-morgen-bekommt`,children:`Wer die Belohnungen am Morgen bekommt`}),`
`,t.jsxs(n.p,{children:[`Die Mod beachtet die Vanilla-Spielregel `,t.jsx(n.code,{children:`playersSleepingPercentage`}),`. Liegt sie unter 100, kann ein Teil der Spieler die Nacht für alle überspringen.`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.a,{href:`./summary-screen.md`,children:`Übersicht`}),`, `,t.jsx(n.a,{href:`./well-rested.md`,children:`Ausgeruht`}),` und `,t.jsx(n.a,{href:`./player-statistics.md#erfahrung-f%C3%BCr-den-tag`,children:`Erfahrung`}),` bekommen nur die Spieler, die geschlafen haben. Gewitter, andere Dimensionen und Schlaf-Mods können den Zeitpunkt verschieben, siehe `,t.jsx(n.a,{href:`./summary-screen.md#wann-die-%C3%BCbersicht-kommt`,children:`wann die Übersicht kommt`}),`.`]}),`
`,t.jsx(n.h2,{id:`anzeige-schlafender-spieler`,children:`Anzeige schlafender Spieler`}),`
`,t.jsxs(n.p,{children:[`Solange in der Oberwelt mindestens ein Spieler schläft, zeigt ein kleines Schild, wie viele im Bett liegen. Zuschauer zählen nicht mit. Das Aussehen richtet sich nach dem `,t.jsx(n.a,{href:`./themes.md`,children:`Design`}),`:`]}),`
`,t.jsx(o,{}),`
`,t.jsxs(n.p,{children:[`Das Schild sitzt in der oberen linken oder in der oberen rechten Ecke, dort unter den Effektsymbolen. Im `,t.jsx(n.code,{children:`F3`}),`-Bildschirm ist es ausgeblendet, mit `,t.jsx(n.code,{children:`F1`}),` verschwindet es zusammen mit der übrigen Oberfläche.`]}),`
`,t.jsx(n.h2,{id:`phantome`,children:`Phantome`}),`
`,t.jsx(n.p,{children:`In Vanilla setzt das Überspringen der Nacht den Phantom-Zähler nur bei denen zurück, die geschlafen haben. Wer wach geblieben ist, kann in der nächsten Nacht Phantomen begegnen.`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Phantom-Zeit auch für Wachgebliebene zurücksetzen`}),` setzt den Zähler bei allen Spielern der Dimension zurück, außer bei Zuschauern.`]}),`
`,t.jsx(n.h2,{id:`vanilla-schlafmeldungen`,children:`Vanilla-Schlafmeldungen`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Vanilla-Schlafmeldungen ausblenden`}),` unterdrückt die Meldungen über die Zahl der Schlafenden und über das Überspringen der Nacht. Dieselben Angaben macht die Anzeige schlafender Spieler.`]}),`
`,t.jsx(n.h2,{id:`einstellungen-ändern`,children:`Einstellungen ändern`}),`
`,t.jsxs(n.p,{children:[`Operatoren mit Berechtigungsstufe 2 ändern die Einstellungen des Servers im `,t.jsx(n.a,{href:`./config.md#konfigurationsmen%C3%BC`,children:`Konfigurationsmenü`}),`, Zugriff auf die Dateien brauchen sie dafür nicht. Die neuen Werte werden auf dem Server gespeichert und sofort an alle Spieler gesendet.`]}),`
`,t.jsxs(n.p,{children:[`Die Datei `,t.jsx(n.code,{children:`config/midnightthoughts/midnightthoughts.json`}),` lässt sich auch von Hand bearbeiten und mit `,t.jsx(n.code,{children:`/midnightthoughts reload config`}),` übernehmen.`]}),`
`,t.jsxs(n.p,{children:[`Für die Spieler gelten die Einstellungen des Servers. Aus ihren eigenen Dateien kommen nur die `,t.jsx(n.a,{href:`./config.md#server--und-pers%C3%B6nliche-einstellungen`,children:`persönlichen Einstellungen`}),`.`]}),`
`,t.jsx(n.h2,{id:`servereinstellungen`,children:`Servereinstellungen`}),`
`,t.jsx(i,{name:`menu-server`,alt:`Tab „Serververhalten“ des Konfigurationsmenüs`}),`
`,t.jsx(r,{section:`server`}),`
`,t.jsx(r,{section:`ui`,only:`hideSleepingPlayersHud sleepingPlayersHudPosition`}),`
`,t.jsx(n.h2,{id:`last`,children:`Last`}),`
`,t.jsx(n.p,{children:`Der Komfort wird geprüft, wenn ein Spieler ins Bett geht und wenn er ein Bett mit dem Komfort-Hinweis ansieht. Bei schlafenden Spielern wird das Ergebnis 5 Sekunden lang behalten.`}),`
`,t.jsxs(n.p,{children:[`Der Aufwand wächst mit `,t.jsx(n.strong,{children:`Radius der Komfortprüfung`}),`: Bei 5 Blöcken sind es bis zu 1331 geprüfte Blöcke, bei 8 Blöcken bis zu 4913.`]}),`
`,t.jsx(n.p,{children:`Abgeschaltete Teile arbeiten nicht:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Ohne das Overlay werden keine Folien an die Spieler gesendet.`}),`
`,t.jsx(n.li,{children:`Für ausgeblendete Anzeigen gibt es keine regelmäßigen Aktualisierungen.`}),`
`,t.jsx(n.li,{children:`Ohne Übersicht, MVP und Erfahrung wird keine Statistik gezählt.`}),`
`]})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as headings};