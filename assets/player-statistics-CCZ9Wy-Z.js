import{t as e}from"./jsx-runtime-D5cxsdgm.js";var t=e(),n=[{id:`очки`,text:`Очки`,depth:2},{id:`mvp`,text:`MVP`,depth:2},{id:`опыт-за-день`,text:`Опыт за день`,depth:2},{id:`рекорды`,text:`Рекорды`,depth:2},{id:`настройки`,text:`Настройки`,depth:2},{id:`очки-за-действия`,text:`Очки за действия`,depth:3},{id:`mvp-ночи`,text:`MVP ночи`,depth:3},{id:`опыт`,text:`Опыт`,depth:3},{id:`хранение`,text:`Хранение`,depth:2}];function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Options:r,Shot:i,SummaryCard:o}=n;return r||a(`Options`,!0),i||a(`Shot`,!0),o||a(`SummaryCard`,!0),t.jsxs(t.Fragment,{children:[t.jsxs(n.p,{children:[`Мод считает шесть показателей для каждого игрока и показывает их на `,t.jsx(n.a,{href:`./summary-screen.md`,children:`карточке сводки`}),`.`]}),`
`,t.jsx(o,{}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Показатель`}),t.jsx(n.th,{children:`Что считается`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Добыл`}),t.jsx(n.td,{children:`Добытые блоки`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Прошёл`}),t.jsx(n.td,{children:`Расстояние в блоках: пешком, вплавь, в полёте, на элитрах, в лодках и вагонетках, на лошадях, свиньях и лавомерках`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Убил`}),t.jsx(n.td,{children:`Убитые мобы`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Умер`}),t.jsx(n.td,{children:`Смерти`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Прыгнул`}),t.jsx(n.td,{children:`Прыжки`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Нанёс`}),t.jsx(n.td,{children:`Нанесённый урон`})]})]})]}),`
`,t.jsx(n.p,{children:`У каждого игрока свой счётчик, он начинается после последней ночи, которую игрок проспал до конца. Если другие спят, а этот игрок нет, счётчик идёт дальше. Выход с сервера и перезапуск его не сбрасывают.`}),`
`,t.jsx(n.p,{children:`Если мир существовал до установки мода, счёт начинается, когда игрок впервые заходит с модом.`}),`
`,t.jsx(n.h2,{id:`очки`,children:`Очки`}),`
`,t.jsx(n.p,{children:`Статистика переводится в очки. По ним выбирается MVP и считается опыт.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`За день`}),t.jsx(n.th,{children:`Очки`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Каждые 100 пройденных блоков`}),t.jsx(n.td,{children:`+2`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Каждый добытый блок`}),t.jsx(n.td,{children:`+3`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Каждый убитый моб`}),t.jsx(n.td,{children:`+15`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Каждые 10 прыжков`}),t.jsx(n.td,{children:`+1`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Каждая смерть`}),t.jsx(n.td,{children:`-30`})]})]})]}),`
`,t.jsx(n.p,{children:`Считаются только полные сотни блоков и полные десятки прыжков, а сумма не опускается ниже 0.`}),`
`,t.jsx(n.h2,{id:`mvp`,children:`MVP`}),`
`,t.jsxs(n.p,{children:[`MVP становится игрок с наибольшим числом очков среди тех, кто проснулся вместе. Он просыпается с `,t.jsx(n.a,{href:`./well-rested.md`,children:`Отдыхом`}),` пятого уровня на 21 минуту при любом комфорте, а его карточка идёт первой на экране сводки.`]}),`
`,t.jsx(n.p,{children:`MVP в эту ночь нет, если:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`спал только один игрок`}),`
`,t.jsx(n.li,{children:`никто не набрал хотя бы 10 очков`}),`
`,t.jsx(n.li,{children:`лучший результат у двух или больше игроков`}),`
`]}),`
`,t.jsx(n.h2,{id:`опыт-за-день`,children:`Опыт за день`}),`
`,t.jsx(n.p,{children:`Утром каждый, кто спал, получает опыт за свои очки, в одиночной игре тоже. Звание MVP на опыт не влияет. Одно очко даёт 0,03 опыта, дробная часть отбрасывается.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`За день`}),t.jsx(n.th,{children:`Очки`}),t.jsx(n.th,{children:`Опыт`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`2000 пройденных блоков`}),t.jsx(n.td,{children:`40`}),t.jsx(n.td,{children:`1`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`20 убитых мобов`}),t.jsx(n.td,{children:`300`}),t.jsx(n.td,{children:`9`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`500 добытых блоков`}),t.jsx(n.td,{children:`1500`}),t.jsx(n.td,{children:`45`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`2000 добытых блоков`}),t.jsx(n.td,{children:`6000`}),t.jsx(n.td,{children:`180`})]})]})]}),`
`,t.jsxs(n.p,{children:[`В сборках с фермами мобов или инструментами, которые ломают много блоков сразу, за день можно набрать тысячи очков. `,t.jsx(n.strong,{children:`Лимит опыта за сон`}),` ограничивает опыт за один сон.`]}),`
`,t.jsx(n.h2,{id:`рекорды`,children:`Рекорды`}),`
`,t.jsx(n.p,{children:`Мод хранит три личных рекорда: расстояние, добытые блоки и убитые мобы. За новый рекорд на карточке сводки появляется достижение. В первую ночь с модом рекордов не бывает.`}),`
`,t.jsx(n.h2,{id:`настройки`,children:`Настройки`}),`
`,t.jsx(n.p,{children:`Они находятся на вкладке «Подсчёт очков» в меню настроек.`}),`
`,t.jsx(i,{name:`menu-scoring`,alt:`Вкладка «Подсчёт очков» в меню настроек`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`Если `,t.jsx(n.strong,{children:`Экран сводки за день`}),` в положении ВЫКЛ, рекорды и `,t.jsx(n.a,{href:`./custom-achievements.md`,children:`свои достижения`}),` не считаются.`]}),`
`,t.jsx(n.li,{children:`Если выключены и сводка, и MVP, и опыт, ничего не считается. Когда что-то из этого включают снова, счёт начинается с нуля.`}),`
`]}),`
`,t.jsx(n.h3,{id:`очки-за-действия`,children:`Очки за действия`}),`
`,t.jsx(r,{section:`scoring`}),`
`,t.jsx(n.h3,{id:`mvp-ночи`,children:`MVP ночи`}),`
`,t.jsx(r,{section:`scoring.mvp`}),`
`,t.jsx(n.h3,{id:`опыт`,children:`Опыт`}),`
`,t.jsx(r,{section:`scoring.experience`}),`
`,t.jsx(n.h2,{id:`хранение`,children:`Хранение`}),`
`,t.jsxs(n.p,{children:[`Счётчики, рекорды и полученные достижения хранятся отдельно для каждого мира, в файле `,t.jsx(n.code,{children:`midnightthoughts_stats.json`}),` в папке мира.`]})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as headings};