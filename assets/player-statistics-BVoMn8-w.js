import{t as e}from"./jsx-runtime-D5cxsdgm.js";var t=e(),n=[{id:`очки`,text:`Очки`,depth:2},{id:`mvp`,text:`MVP`,depth:2},{id:`досвід-за-день`,text:`Досвід за день`,depth:2},{id:`рекорди`,text:`Рекорди`,depth:2},{id:`налаштування`,text:`Налаштування`,depth:2},{id:`очки-за-дії`,text:`Очки за дії`,depth:3},{id:`mvp-ночі`,text:`MVP ночі`,depth:3},{id:`досвід`,text:`Досвід`,depth:3},{id:`зберігання`,text:`Зберігання`,depth:2}];function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Options:r,Shot:i,SummaryCard:o}=n;return r||a(`Options`,!0),i||a(`Shot`,!0),o||a(`SummaryCard`,!0),t.jsxs(t.Fragment,{children:[t.jsxs(n.p,{children:[`Мод рахує шість показників для кожного гравця й показує їх на `,t.jsx(n.a,{href:`./summary-screen.md`,children:`картці підсумку`}),`.`]}),`
`,t.jsx(o,{}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Показник`}),t.jsx(n.th,{children:`Що рахується`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Здобув`}),t.jsx(n.td,{children:`Видобуті блоки`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Пройшов`}),t.jsx(n.td,{children:`Відстань у блоках: пішки, уплав, у польоті, на елітрах, у човнах і вагонетках, на конях, свинях і страйдерах`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Вбив`}),t.jsx(n.td,{children:`Убиті моби`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Помер`}),t.jsx(n.td,{children:`Смерті`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Стрибнув`}),t.jsx(n.td,{children:`Стрибки`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Завдав`}),t.jsx(n.td,{children:`Завдана шкода`})]})]})]}),`
`,t.jsx(n.p,{children:`Кожен гравець має свій лічильник, він починається після останньої ночі, яку гравець проспав до кінця. Якщо інші сплять, а цей гравець ні, лічильник іде далі. Вихід із сервера й перезапуск його не скидають.`}),`
`,t.jsx(n.p,{children:`Якщо світ існував до встановлення мода, рахунок починається, коли гравець уперше заходить із модом.`}),`
`,t.jsx(n.h2,{id:`очки`,children:`Очки`}),`
`,t.jsx(n.p,{children:`Статистика перетворюється на очки. За ними обирається MVP і рахується досвід.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`За день`}),t.jsx(n.th,{children:`Очки`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Кожні 100 пройдених блоків`}),t.jsx(n.td,{children:`+2`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Кожен видобутий блок`}),t.jsx(n.td,{children:`+3`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Кожен убитий моб`}),t.jsx(n.td,{children:`+15`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Кожні 10 стрибків`}),t.jsx(n.td,{children:`+1`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Кожна смерть`}),t.jsx(n.td,{children:`-30`})]})]})]}),`
`,t.jsx(n.p,{children:`Враховуються лише повні сотні блоків і повні десятки стрибків, а сума не опускається нижче 0.`}),`
`,t.jsx(n.h2,{id:`mvp`,children:`MVP`}),`
`,t.jsxs(n.p,{children:[`MVP стає гравець із найбільшою кількістю очок серед тих, хто прокинувся разом. Він прокидається з `,t.jsx(n.a,{href:`./well-rested.md`,children:`Відпочинком`}),` рівня 5 на 21 хвилину за будь-якого комфорту, а його картка йде першою на екрані підсумку.`]}),`
`,t.jsx(n.p,{children:`MVP цієї ночі немає, якщо:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`спав лише один гравець`}),`
`,t.jsx(n.li,{children:`ніхто не набрав хоча б 10 очок`}),`
`,t.jsx(n.li,{children:`найкращий результат мають двоє або більше гравців`}),`
`]}),`
`,t.jsx(n.h2,{id:`досвід-за-день`,children:`Досвід за день`}),`
`,t.jsx(n.p,{children:`Уранці кожен, хто спав, отримує досвід за свої очки, в одиночній грі теж. Звання MVP на досвід не впливає. Одне очко дає 0,03 досвіду, дробова частина відкидається.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`За день`}),t.jsx(n.th,{children:`Очки`}),t.jsx(n.th,{children:`Досвід`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`2000 пройдених блоків`}),t.jsx(n.td,{children:`40`}),t.jsx(n.td,{children:`1`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`20 убитих мобів`}),t.jsx(n.td,{children:`300`}),t.jsx(n.td,{children:`9`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`500 видобутих блоків`}),t.jsx(n.td,{children:`1500`}),t.jsx(n.td,{children:`45`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`2000 видобутих блоків`}),t.jsx(n.td,{children:`6000`}),t.jsx(n.td,{children:`180`})]})]})]}),`
`,t.jsxs(n.p,{children:[`У збірках із фермами мобів або інструментами, які ламають багато блоків одразу, за день можна набрати тисячі очок. `,t.jsx(n.strong,{children:`Ліміт досвіду за сон`}),` обмежує досвід за один сон.`]}),`
`,t.jsx(n.h2,{id:`рекорди`,children:`Рекорди`}),`
`,t.jsx(n.p,{children:`Мод зберігає три особисті рекорди: відстань, видобуті блоки й убиті моби. За новий рекорд на картці підсумку з'являється досягнення. Першої ночі з модом рекордів не буває.`}),`
`,t.jsx(n.h2,{id:`налаштування`,children:`Налаштування`}),`
`,t.jsx(n.p,{children:`Вони розташовані на вкладці «Підрахунок очок» у меню налаштувань.`}),`
`,t.jsx(i,{name:`menu-scoring`,alt:`Вкладка «Підрахунок очок» у меню налаштувань`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Якщо `,t.jsx(n.strong,{children:`Екран підсумку за день`}),` у положенні ВИМК, рекорди й `,t.jsx(n.a,{href:`./custom-achievements.md`,children:`свої досягнення`}),` не рахуються.`]}),`
`,t.jsx(n.li,{children:`Якщо вимкнено і підсумок, і MVP, і досвід, нічого не рахується. Коли щось із цього вмикають знову, рахунок починається з нуля.`}),`
`]}),`
`,t.jsx(n.h3,{id:`очки-за-дії`,children:`Очки за дії`}),`
`,t.jsx(r,{section:`scoring`}),`
`,t.jsx(n.h3,{id:`mvp-ночі`,children:`MVP ночі`}),`
`,t.jsx(r,{section:`scoring.mvp`}),`
`,t.jsx(n.h3,{id:`досвід`,children:`Досвід`}),`
`,t.jsx(r,{section:`scoring.experience`}),`
`,t.jsx(n.h2,{id:`зберігання`,children:`Зберігання`}),`
`,t.jsxs(n.p,{children:[`Лічильники, рекорди й отримані досягнення зберігаються окремо для кожного світу, у файлі `,t.jsx(n.code,{children:`midnightthoughts_stats.json`}),` у теці світу.`]})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as headings};