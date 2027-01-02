import{t as e}from"./jsx-runtime-D5cxsdgm.js";var t=e(),n=[{id:`zwykła-noc`,text:`Zwykła noc`,depth:2},{id:`koszmar`,text:`Koszmar`,depth:2},{id:`slajdy`,text:`Slajdy`,depth:2},{id:`czas-na-ekranie`,text:`Czas na ekranie`,depth:3},{id:`czat-i-komunikaty`,text:`Czat i komunikaty`,depth:2},{id:`opcje`,text:`Opcje`,depth:2}];function r(e){let n={a:`a`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Options:r,Shot:i,Sprite:o,Sprites:s}=n;return r||a(`Options`,!0),i||a(`Shot`,!0),o||a(`Sprite`,!0),s||a(`Sprites`,!0),t.jsxs(t.Fragment,{children:[t.jsx(n.p,{children:`Nakładka zasłania ekran, gdy gracz leży w łóżku. Pokazuje obraz, linię tekstu zwaną slajdem i cienki pasek z czasem, który został slajdowi. Świat za nią jest przyciemniony, a celownik ukryty.`}),`
`,t.jsx(i,{name:`overlay-night`,alt:`Nakładka snu z pełnią księżyca, planetami i slajdem`}),`
`,t.jsx(n.h2,{id:`zwykła-noc`,children:`Zwykła noc`}),`
`,t.jsx(n.p,{children:`Obrazem jest księżyc w aktualnej fazie.`}),`
`,t.jsxs(s,{children:[t.jsx(o,{name:`moon_phases/full_moon`,label:`Pełnia`}),t.jsx(o,{name:`moon_phases/waning_gibbous`,label:`Ubywający garb`}),t.jsx(o,{name:`moon_phases/last_quarter`,label:`Ostatnia kwadra`}),t.jsx(o,{name:`moon_phases/waning_crescent`,label:`Ubywający sierp`}),t.jsx(o,{name:`moon_phases/new_moon`,label:`Nów`}),t.jsx(o,{name:`moon_phases/waxing_crescent`,label:`Przybywający sierp`}),t.jsx(o,{name:`moon_phases/first_quarter`,label:`Pierwsza kwadra`}),t.jsx(o,{name:`moon_phases/waxing_gibbous`,label:`Przybywający garb`})]}),`
`,t.jsx(n.p,{children:`Za tekstem płynie gwiezdny pył, który omija księżyc i slajd. W oddali pojawiają się i gasną planety oraz gwiazdy. Większe są rzadsze i wolniejsze.`}),`
`,t.jsx(n.h2,{id:`koszmar`,children:`Koszmar`}),`
`,t.jsxs(n.p,{children:[`W miejscu o niskim `,t.jsx(n.a,{href:`./comfort-system.md#co-zmienia-komfort`,children:`komforcie`}),` noc zmienia się w koszmar. Księżyc zastępuje czaszka, brzegi ekranu pulsują czerwienią, a slajdy pochodzą z osobnej kategorii. Gwiezdnego pyłu i obiektów kosmicznych wtedy nie ma.`]}),`
`,t.jsx(i,{name:`overlay-nightmare`,alt:`Nakładka snu podczas koszmaru z czaszką i czerwoną poświatą`}),`
`,t.jsx(n.h2,{id:`slajdy`,children:`Slajdy`}),`
`,t.jsx(n.p,{children:`W zwykłą noc kategoria każdego slajdu jest losowa.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Kategoria`}),t.jsx(n.th,{children:`Szansa`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Fakty`}),t.jsx(n.td,{children:`40%`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Lore`}),t.jsx(n.td,{children:`30%`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Surrealizm`}),t.jsx(n.td,{children:`30%`})]})]})]}),`
`,t.jsx(n.p,{children:`Wcześniej każdy slajd ma 5% szans, że będzie z rzadkiej kategorii „Specjalne”.`}),`
`,t.jsx(n.p,{children:`Slajd nie powtarza się, dopóki nie pokaże się połowa jego kategorii, a w koszmarach jedna trzecia.`}),`
`,t.jsxs(n.p,{children:[`Slajdy są w języku gry, zobacz `,t.jsx(n.a,{href:`./languages.md`,children:`języki`}),`. Serwer może dodać własne, zobacz `,t.jsx(n.a,{href:`./custom-facts.md`,children:`własne slajdy`}),`.`]}),`
`,t.jsx(n.h3,{id:`czas-na-ekranie`,children:`Czas na ekranie`}),`
`,t.jsxs(n.p,{children:[`Im dłuższy tekst, tym dłużej zostaje na ekranie, w granicach najkrótszego i najdłuższego czasu slajdu z `,t.jsx(n.a,{href:`#opcje`,children:`opcji`}),`:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`najkrótsza dziesiąta część slajdów ma najkrótszy czas`}),`
`,t.jsx(n.li,{children:`najdłuższa dziesiąta część ma najdłuższy czas`}),`
`,t.jsx(n.li,{children:`reszta mieści się pomiędzy`}),`
`]}),`
`,t.jsx(n.p,{children:`Poprzedni slajd znika całkowicie, zanim pojawi się następny. Tekst, który nie mieści się na ekranie, jest zmniejszany.`}),`
`,t.jsx(n.h2,{id:`czat-i-komunikaty`,children:`Czat i komunikaty`}),`
`,t.jsx(n.p,{children:`Dopóki nakładka jest widoczna, czat jest ukryty i nie reaguje na mysz. Ukryte są też tytuły i tekst nad paskiem przedmiotów. Wszystko wraca, gdy gracz wstanie.`}),`
`,t.jsxs(n.p,{children:[`Komunikaty vanilla o śpiących graczach ukrywa serwer, zobacz `,t.jsx(n.a,{href:`./for-servers.md#komunikaty-vanilla-o-%C5%9Bnie`,children:`dla serwerów`}),`.`]}),`
`,t.jsx(n.h2,{id:`opcje`,children:`Opcje`}),`
`,t.jsx(n.p,{children:`Są na karcie „Nakładka snu” w menu konfiguracji, obok podglądu na żywo.`}),`
`,t.jsx(i,{name:`menu-sleep-overlay`,alt:`Karta „Nakładka snu” w menu konfiguracji z dwoma podglądami`}),`
`,t.jsx(r,{section:`sleepOverlay`})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as headings};