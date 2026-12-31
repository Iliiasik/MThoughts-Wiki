import{t as e}from"./jsx-runtime-D5cxsdgm.js";var t=e(),n=[{id:`punkty`,text:`Punkty`,depth:2},{id:`mvp`,text:`MVP`,depth:2},{id:`doświadczenie-za-dzień`,text:`Doświadczenie za dzień`,depth:2},{id:`rekordy`,text:`Rekordy`,depth:2},{id:`opcje`,text:`Opcje`,depth:2},{id:`punkty-za-czynność`,text:`Punkty za czynność`,depth:3},{id:`mvp-nocy`,text:`MVP nocy`,depth:3},{id:`doświadczenie`,text:`Doświadczenie`,depth:3},{id:`przechowywanie`,text:`Przechowywanie`,depth:2}];function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Options:r,Shot:i,SummaryCard:o}=n;return r||a(`Options`,!0),i||a(`Shot`,!0),o||a(`SummaryCard`,!0),t.jsxs(t.Fragment,{children:[t.jsxs(n.p,{children:[`Mod liczy sześć statystyk każdego gracza i pokazuje je na `,t.jsx(n.a,{href:`./summary-screen.md`,children:`karcie podsumowania`}),`.`]}),`
`,t.jsx(o,{}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Statystyka`}),t.jsx(n.th,{children:`Co jest liczone`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Wykopałeś`}),t.jsx(n.td,{children:`Wykopane bloki`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Przebyłeś`}),t.jsx(n.td,{children:`Dystans w blokach: pieszo, wpław, w locie, na elytrach, w łodziach i wagonikach, na koniach, świniach i striderach`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Zabiłeś`}),t.jsx(n.td,{children:`Zabite moby`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Zginąłeś`}),t.jsx(n.td,{children:`Śmierci`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Skoczyłeś`}),t.jsx(n.td,{children:`Skoki`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Zadałeś`}),t.jsx(n.td,{children:`Zadane obrażenia`})]})]})]}),`
`,t.jsx(n.p,{children:`Każdy gracz ma własny licznik, który zaczyna się po ostatniej przespanej w całości nocy. Gdy inni śpią, a ten gracz nie, licznik działa dalej. Wyjście z serwera i restart go nie zerują.`}),`
`,t.jsx(n.p,{children:`W świecie, który istniał przed instalacją moda, liczenie zaczyna się, gdy gracz pierwszy raz wejdzie do niego z modem.`}),`
`,t.jsx(n.h2,{id:`punkty`,children:`Punkty`}),`
`,t.jsx(n.p,{children:`Statystyki są zamieniane na punkty. Korzystają z nich i MVP, i doświadczenie.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`W ciągu dnia`}),t.jsx(n.th,{children:`Punkty`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Każde 100 przebytych bloków`}),t.jsx(n.td,{children:`+2`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Każdy wykopany blok`}),t.jsx(n.td,{children:`+3`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Każdy zabity mob`}),t.jsx(n.td,{children:`+15`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Każde 10 skoków`}),t.jsx(n.td,{children:`+1`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Każda śmierć`}),t.jsx(n.td,{children:`-30`})]})]})]}),`
`,t.jsx(n.p,{children:`Liczą się tylko pełne setki bloków i pełne dziesiątki skoków, a wynik nigdy nie spada poniżej 0.`}),`
`,t.jsx(n.h2,{id:`mvp`,children:`MVP`}),`
`,t.jsxs(n.p,{children:[`MVP to gracz z największą liczbą punktów spośród tych, którzy obudzili się razem. Budzi się z `,t.jsx(n.a,{href:`./well-rested.md`,children:`Wypoczęciem`}),` poziomu 5 przy dowolnym komforcie, na 21 minut, a jego karta jest pierwsza na ekranie podsumowania.`]}),`
`,t.jsx(n.p,{children:`Noc nie ma MVP, gdy:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`spał tylko jeden gracz`}),`
`,t.jsx(n.li,{children:`nikt nie zdobył co najmniej 10 punktów`}),`
`,t.jsx(n.li,{children:`najwyższy wynik ma dwóch lub więcej graczy`}),`
`]}),`
`,t.jsx(n.h2,{id:`doświadczenie-za-dzień`,children:`Doświadczenie za dzień`}),`
`,t.jsx(n.p,{children:`Rano każdy gracz, który spał, dostaje doświadczenie za własne punkty, w grze jednoosobowej też. Tytuł MVP tego nie zmienia. Jeden punkt jest wart 0,03 doświadczenia, a część ułamkowa przepada.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`W ciągu dnia`}),t.jsx(n.th,{children:`Punkty`}),t.jsx(n.th,{children:`Doświadczenie`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`2000 przebytych bloków`}),t.jsx(n.td,{children:`40`}),t.jsx(n.td,{children:`1`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`20 zabitych mobów`}),t.jsx(n.td,{children:`300`}),t.jsx(n.td,{children:`9`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`500 wykopanych bloków`}),t.jsx(n.td,{children:`1500`}),t.jsx(n.td,{children:`45`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`2000 wykopanych bloków`}),t.jsx(n.td,{children:`6000`}),t.jsx(n.td,{children:`180`})]})]})]}),`
`,t.jsxs(n.p,{children:[`W paczkach z farmami mobów lub narzędziami, które kopią wiele bloków naraz, jeden dzień może dać tysiące punktów. `,t.jsx(n.strong,{children:`Limit doświadczenia za sen`}),` ogranicza to, co daje jeden sen.`]}),`
`,t.jsx(n.h2,{id:`rekordy`,children:`Rekordy`}),`
`,t.jsx(n.p,{children:`Mod przechowuje trzy rekordy osobiste: dystans, wykopane bloki i zabite moby. Pobicie rekordu daje osiągnięcie na karcie podsumowania. Pierwsza noc z modem nigdy nie daje rekordu.`}),`
`,t.jsx(n.h2,{id:`opcje`,children:`Opcje`}),`
`,t.jsx(n.p,{children:`Są na karcie „Punktacja” w menu konfiguracji.`}),`
`,t.jsx(i,{name:`menu-scoring`,alt:`Karta „Punktacja” w menu konfiguracji`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Gdy `,t.jsx(n.strong,{children:`Ekran podsumowania`}),` jest WYŁ., rekordy i `,t.jsx(n.a,{href:`./custom-achievements.md`,children:`własne osiągnięcia`}),` nie są liczone.`]}),`
`,t.jsx(n.li,{children:`Gdy podsumowanie, MVP i doświadczenie są wyłączone jednocześnie, nic nie jest liczone. Po ponownym włączeniu którejś z tych opcji liczenie zaczyna się od zera.`}),`
`]}),`
`,t.jsx(n.h3,{id:`punkty-za-czynność`,children:`Punkty za czynność`}),`
`,t.jsx(r,{section:`scoring`}),`
`,t.jsx(n.h3,{id:`mvp-nocy`,children:`MVP nocy`}),`
`,t.jsx(r,{section:`scoring.mvp`}),`
`,t.jsx(n.h3,{id:`doświadczenie`,children:`Doświadczenie`}),`
`,t.jsx(r,{section:`scoring.experience`}),`
`,t.jsx(n.h2,{id:`przechowywanie`,children:`Przechowywanie`}),`
`,t.jsxs(n.p,{children:[`Liczniki, rekordy i zdobyte osiągnięcia są zapisywane osobno dla każdego świata, w pliku `,t.jsx(n.code,{children:`midnightthoughts_stats.json`}),` w folderze świata.`]})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as headings};