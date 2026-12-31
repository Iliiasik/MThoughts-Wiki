import{t as e}from"./jsx-runtime-D5cxsdgm.js";var t=e(),n=[{id:`instalacja`,text:`Instalacja`,depth:2},{id:`kto-dostaje-poranne-nagrody`,text:`Kto dostaje poranne nagrody`,depth:2},{id:`licznik-śpiących-graczy`,text:`Licznik śpiących graczy`,depth:2},{id:`fantomy`,text:`Fantomy`,depth:2},{id:`komunikaty-vanilla-o-śnie`,text:`Komunikaty vanilla o śnie`,depth:2},{id:`zmiana-ustawień`,text:`Zmiana ustawień`,depth:2},{id:`opcje-serwera`,text:`Opcje serwera`,depth:2},{id:`obciążenie`,text:`Obciążenie`,depth:2}];function r(e){let n={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...e.components},{Options:r,Shot:i,SleepingPlayersHud:o}=n;return r||a(`Options`,!0),i||a(`Shot`,!0),o||a(`SleepingPlayersHud`,!0),t.jsxs(t.Fragment,{children:[t.jsx(n.h2,{id:`instalacja`,children:`Instalacja`}),`
`,t.jsx(n.p,{children:`Mod instaluje się na serwerze i na każdym kliencie, w tej samej wersji. Klient bez moda lub z inną wersją nie połączy się z serwerem, a komunikat poda wersję serwera.`}),`
`,t.jsx(n.h2,{id:`kto-dostaje-poranne-nagrody`,children:`Kto dostaje poranne nagrody`}),`
`,t.jsxs(n.p,{children:[`Mod stosuje się do zasady gry vanilla `,t.jsx(n.code,{children:`playersSleepingPercentage`}),`. Gdy wynosi mniej niż 100, część graczy może pominąć noc za wszystkich.`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.a,{href:`./summary-screen.md`,children:`Podsumowanie`}),`, `,t.jsx(n.a,{href:`./well-rested.md`,children:`Wypoczęcie`}),` i `,t.jsx(n.a,{href:`./player-statistics.md#do%C5%9Bwiadczenie-za-dzie%C5%84`,children:`doświadczenie`}),` trafiają tylko do graczy, którzy spali. Burze, inne wymiary i mody na sen mogą przesunąć ten moment, zobacz `,t.jsx(n.a,{href:`./summary-screen.md#kiedy-przychodzi-podsumowanie`,children:`kiedy przychodzi podsumowanie`}),`.`]}),`
`,t.jsx(n.h2,{id:`licznik-śpiących-graczy`,children:`Licznik śpiących graczy`}),`
`,t.jsxs(n.p,{children:[`Dopóki w Overworldzie śpi choć jeden gracz, mała tabliczka pokazuje, ile osób leży w łóżkach. Obserwatorzy się nie liczą. Wygląd zależy od `,t.jsx(n.a,{href:`./themes.md`,children:`motywu`}),`:`]}),`
`,t.jsx(o,{}),`
`,t.jsxs(n.p,{children:[`Tabliczka stoi w lewym górnym rogu albo w prawym górnym, pod ikonami efektów. Na ekranie `,t.jsx(n.code,{children:`F3`}),` jest ukryta, a po `,t.jsx(n.code,{children:`F1`}),` znika razem z resztą interfejsu.`]}),`
`,t.jsx(n.h2,{id:`fantomy`,children:`Fantomy`}),`
`,t.jsx(n.p,{children:`W vanilla pominięcie nocy zeruje licznik fantomów tylko tym, którzy spali, więc pozostali mogą następnej nocy spotkać fantomy.`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Zeruj licznik fantomów tym, którzy nie spali`}),` zeruje licznik wszystkim graczom w wymiarze poza obserwatorami.`]}),`
`,t.jsx(n.h2,{id:`komunikaty-vanilla-o-śnie`,children:`Komunikaty vanilla o śnie`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Ukryj oryginalne komunikaty o śnie`}),` wyłącza komunikaty o liczbie śpiących i o pominięciu nocy. Te same informacje pokazuje licznik śpiących graczy.`]}),`
`,t.jsx(n.h2,{id:`zmiana-ustawień`,children:`Zmiana ustawień`}),`
`,t.jsxs(n.p,{children:[`Operatorzy z poziomem uprawnień 2 zmieniają ustawienia serwera w `,t.jsx(n.a,{href:`./config.md#menu-konfiguracji`,children:`menu konfiguracji`}),`, bez dostępu do jego plików. Nowe wartości są zapisywane na serwerze i od razu wysyłane do wszystkich graczy.`]}),`
`,t.jsxs(n.p,{children:[`Plik `,t.jsx(n.code,{children:`config/midnightthoughts/midnightthoughts.json`}),` można też zmienić ręcznie i wczytać komendą `,t.jsx(n.code,{children:`/midnightthoughts reload config`}),`.`]}),`
`,t.jsxs(n.p,{children:[`Graczy obowiązują ustawienia serwera. Z ich własnych plików pochodzą tylko `,t.jsx(n.a,{href:`./config.md#ustawienia-serwera-i-osobiste`,children:`ustawienia osobiste`}),`.`]}),`
`,t.jsx(n.h2,{id:`opcje-serwera`,children:`Opcje serwera`}),`
`,t.jsx(i,{name:`menu-server`,alt:`Karta „Zachowanie serwera” w menu konfiguracji`}),`
`,t.jsx(r,{section:`server`}),`
`,t.jsx(r,{section:`ui`,only:`hideSleepingPlayersHud sleepingPlayersHudPosition`}),`
`,t.jsx(n.h2,{id:`obciążenie`,children:`Obciążenie`}),`
`,t.jsx(n.p,{children:`Komfort jest liczony, gdy gracz kładzie się spać i gdy patrzy na łóżko z podpowiedzią komfortu. Dla śpiącego gracza wynik jest pamiętany przez 5 sekund.`}),`
`,t.jsxs(n.p,{children:[`Koszt rośnie razem z ustawieniem `,t.jsx(n.strong,{children:`Promień skanowania komfortu`}),`: 5 bloków to do 1331 sprawdzanych bloków, 8 bloków to do 4913.`]}),`
`,t.jsx(n.p,{children:`Wyłączone części nic nie robią:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Bez nakładki slajdy nie są wysyłane do graczy.`}),`
`,t.jsx(n.li,{children:`Ukryte HUD-y nie dostają regularnych aktualizacji.`}),`
`,t.jsx(n.li,{children:`Bez podsumowania, MVP i doświadczenia statystyki nie są liczone.`}),`
`]})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as headings};