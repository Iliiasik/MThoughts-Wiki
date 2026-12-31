import{t as e}from"./jsx-runtime-D5cxsdgm.js";var t=e(),n=[{id:`встановлення`,text:`Встановлення`,depth:2},{id:`хто-отримує-ранкові-нагороди`,text:`Хто отримує ранкові нагороди`,depth:2},{id:`лічильник-сплячих`,text:`Лічильник сплячих`,depth:2},{id:`фантоми`,text:`Фантоми`,depth:2},{id:`ванільні-повідомлення-про-сон`,text:`Ванільні повідомлення про сон`,depth:2},{id:`зміна-налаштувань`,text:`Зміна налаштувань`,depth:2},{id:`налаштування-сервера`,text:`Налаштування сервера`,depth:2},{id:`навантаження`,text:`Навантаження`,depth:2}];function r(e){let n={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...e.components},{Options:r,Shot:i,SleepingPlayersHud:o}=n;return r||a(`Options`,!0),i||a(`Shot`,!0),o||a(`SleepingPlayersHud`,!0),t.jsxs(t.Fragment,{children:[t.jsx(n.h2,{id:`встановлення`,children:`Встановлення`}),`
`,t.jsx(n.p,{children:`Мод ставиться на сервер і на кожен клієнт, версії мають збігатися. Клієнт без мода або з іншою версією не зможе підключитися й побачить у повідомленні, яка версія стоїть на сервері.`}),`
`,t.jsx(n.h2,{id:`хто-отримує-ранкові-нагороди`,children:`Хто отримує ранкові нагороди`}),`
`,t.jsxs(n.p,{children:[`Мод зважає на ванільне ігрове правило `,t.jsx(n.code,{children:`playersSleepingPercentage`}),`. Якщо воно менше за 100, ніч за всіх може пропустити частина гравців.`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.a,{href:`./summary-screen.md`,children:`Підсумок`}),`, `,t.jsx(n.a,{href:`./well-rested.md`,children:`Відпочинок`}),` і `,t.jsx(n.a,{href:`./player-statistics.md#%D0%B4%D0%BE%D1%81%D0%B2%D1%96%D0%B4-%D0%B7%D0%B0-%D0%B4%D0%B5%D0%BD%D1%8C`,children:`досвід`}),` отримують лише ті, хто спав. Грози, інші виміри й моди на сон можуть зсунути момент видачі, див. `,t.jsx(n.a,{href:`./summary-screen.md#%D0%BA%D0%BE%D0%BB%D0%B8-%D0%BF%D1%80%D0%B8%D1%85%D0%BE%D0%B4%D0%B8%D1%82%D1%8C-%D0%BF%D1%96%D0%B4%D1%81%D1%83%D0%BC%D0%BE%D0%BA`,children:`коли приходить підсумок`}),`.`]}),`
`,t.jsx(n.h2,{id:`лічильник-сплячих`,children:`Лічильник сплячих`}),`
`,t.jsxs(n.p,{children:[`Поки у Верхньому світі спить хоча б один гравець, невелика табличка показує, скільки людей у ліжках. Глядачі не враховуються. Вигляд таблички залежить від `,t.jsx(n.a,{href:`./themes.md`,children:`теми`}),`:`]}),`
`,t.jsx(o,{}),`
`,t.jsxs(n.p,{children:[`Табличка стоїть у лівому верхньому куті або в правому верхньому, під значками ефектів. На екрані `,t.jsx(n.code,{children:`F3`}),` її сховано, а за `,t.jsx(n.code,{children:`F1`}),` вона ховається разом із рештою інтерфейсу.`]}),`
`,t.jsx(n.h2,{id:`фантоми`,children:`Фантоми`}),`
`,t.jsx(n.p,{children:`У ванільній грі пропуск ночі скидає таймер фантомів лише тим, хто спав. До решти наступної ночі можуть прилетіти фантоми.`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Скидати таймер фантомів тим, хто не спав`}),` скидає таймер усім гравцям у вимірі, крім глядачів.`]}),`
`,t.jsx(n.h2,{id:`ванільні-повідомлення-про-сон`,children:`Ванільні повідомлення про сон`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Ховати ванільні повідомлення про сон`}),` прибирає повідомлення про кількість сплячих і про пропуск ночі. Ті самі відомості показує лічильник сплячих.`]}),`
`,t.jsx(n.h2,{id:`зміна-налаштувань`,children:`Зміна налаштувань`}),`
`,t.jsxs(n.p,{children:[`Оператори з рівнем прав 2 змінюють налаштування сервера в `,t.jsx(n.a,{href:`./config.md#%D0%BC%D0%B5%D0%BD%D1%8E-%D0%BD%D0%B0%D0%BB%D0%B0%D1%88%D1%82%D1%83%D0%B2%D0%B0%D0%BD%D1%8C`,children:`меню налаштувань`}),`, доступ до файлів для цього не потрібен. Нові значення зберігаються на сервері й одразу надсилаються всім гравцям.`]}),`
`,t.jsxs(n.p,{children:[`Файл `,t.jsx(n.code,{children:`config/midnightthoughts/midnightthoughts.json`}),` можна змінити й вручну, а потім застосувати командою `,t.jsx(n.code,{children:`/midnightthoughts reload config`}),`.`]}),`
`,t.jsxs(n.p,{children:[`У гравців діють налаштування сервера. З їхніх власних файлів беруться лише `,t.jsx(n.a,{href:`./config.md#%D1%81%D0%B5%D1%80%D0%B2%D0%B5%D1%80%D0%BD%D1%96-%D0%B9-%D0%BE%D1%81%D0%BE%D0%B1%D0%B8%D1%81%D1%82%D1%96-%D0%BD%D0%B0%D0%BB%D0%B0%D1%88%D1%82%D1%83%D0%B2%D0%B0%D0%BD%D0%BD%D1%8F`,children:`особисті налаштування`}),`.`]}),`
`,t.jsx(n.h2,{id:`налаштування-сервера`,children:`Налаштування сервера`}),`
`,t.jsx(i,{name:`menu-server`,alt:`Вкладка «Поведінка сервера» в меню налаштувань`}),`
`,t.jsx(r,{section:`server`}),`
`,t.jsx(r,{section:`ui`,only:`hideSleepingPlayersHud sleepingPlayersHudPosition`}),`
`,t.jsx(n.h2,{id:`навантаження`,children:`Навантаження`}),`
`,t.jsx(n.p,{children:`Комфорт обчислюється, коли гравець лягає спати й коли він дивиться на ліжко з підказкою комфорту. Для сплячого гравця результат зберігається 5 секунд.`}),`
`,t.jsxs(n.p,{children:[`Що більший `,t.jsx(n.strong,{children:`Радіус оцінки комфорту`}),`, то дорожча перевірка: 5 блоків це до 1331 блока, 8 блоків це до 4913.`]}),`
`,t.jsx(n.p,{children:`Вимкнені частини не працюють зовсім:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Без оверлея слайди гравцям не надсилаються.`}),`
`,t.jsx(n.li,{children:`Для прихованих HUD не приходять регулярні оновлення.`}),`
`,t.jsx(n.li,{children:`Без підсумку, MVP і досвіду статистика не рахується.`}),`
`]})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as headings};