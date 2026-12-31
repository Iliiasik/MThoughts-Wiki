import{t as e}from"./jsx-runtime-D5cxsdgm.js";var t=e(),n=[{id:`установка`,text:`Установка`,depth:2},{id:`кто-получает-утренние-награды`,text:`Кто получает утренние награды`,depth:2},{id:`счётчик-спящих`,text:`Счётчик спящих`,depth:2},{id:`фантомы`,text:`Фантомы`,depth:2},{id:`ванильные-сообщения-о-сне`,text:`Ванильные сообщения о сне`,depth:2},{id:`изменение-настроек`,text:`Изменение настроек`,depth:2},{id:`настройки-сервера`,text:`Настройки сервера`,depth:2},{id:`нагрузка`,text:`Нагрузка`,depth:2}];function r(e){let n={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...e.components},{Options:r,Shot:i,SleepingPlayersHud:o}=n;return r||a(`Options`,!0),i||a(`Shot`,!0),o||a(`SleepingPlayersHud`,!0),t.jsxs(t.Fragment,{children:[t.jsx(n.h2,{id:`установка`,children:`Установка`}),`
`,t.jsx(n.p,{children:`Мод ставится на сервер и на каждый клиент, версии должны совпадать. Клиент без мода или с другой версией не сможет подключиться и увидит в сообщении, какая версия стоит на сервере.`}),`
`,t.jsx(n.h2,{id:`кто-получает-утренние-награды`,children:`Кто получает утренние награды`}),`
`,t.jsxs(n.p,{children:[`Мод учитывает ванильное игровое правило `,t.jsx(n.code,{children:`playersSleepingPercentage`}),`. Если оно меньше 100, ночь за всех может пропустить часть игроков.`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.a,{href:`./summary-screen.md`,children:`Сводку`}),`, `,t.jsx(n.a,{href:`./well-rested.md`,children:`Отдых`}),` и `,t.jsx(n.a,{href:`./player-statistics.md#%D0%BE%D0%BF%D1%8B%D1%82-%D0%B7%D0%B0-%D0%B4%D0%B5%D0%BD%D1%8C`,children:`опыт`}),` получают только те, кто спал. Грозы, другие измерения и моды на сон могут сдвинуть момент выдачи, см. `,t.jsx(n.a,{href:`./summary-screen.md#%D0%BA%D0%BE%D0%B3%D0%B4%D0%B0-%D0%BF%D1%80%D0%B8%D1%85%D0%BE%D0%B4%D0%B8%D1%82-%D1%81%D0%B2%D0%BE%D0%B4%D0%BA%D0%B0`,children:`когда приходит сводка`}),`.`]}),`
`,t.jsx(n.h2,{id:`счётчик-спящих`,children:`Счётчик спящих`}),`
`,t.jsxs(n.p,{children:[`Пока в Верхнем мире спит хотя бы один игрок, небольшая табличка показывает, сколько человек в кроватях. Наблюдатели не считаются. Вид таблички зависит от `,t.jsx(n.a,{href:`./themes.md`,children:`темы`}),`:`]}),`
`,t.jsx(o,{}),`
`,t.jsxs(n.p,{children:[`Табличка стоит в левом верхнем углу или в правом верхнем, под значками эффектов. На экране `,t.jsx(n.code,{children:`F3`}),` она скрыта, а по `,t.jsx(n.code,{children:`F1`}),` скрывается вместе с остальным интерфейсом.`]}),`
`,t.jsx(n.h2,{id:`фантомы`,children:`Фантомы`}),`
`,t.jsx(n.p,{children:`В ванильной игре пропуск ночи сбрасывает таймер фантомов только тем, кто спал. К остальным следующей ночью могут прилететь фантомы.`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Сбрасывать таймер фантомов тем, кто не спал`}),` сбрасывает таймер всем игрокам в измерении, кроме наблюдателей.`]}),`
`,t.jsx(n.h2,{id:`ванильные-сообщения-о-сне`,children:`Ванильные сообщения о сне`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`Скрывать ванильные сообщения о сне`}),` убирает сообщения о числе спящих и о пропуске ночи. Те же сведения показывает счётчик спящих.`]}),`
`,t.jsx(n.h2,{id:`изменение-настроек`,children:`Изменение настроек`}),`
`,t.jsxs(n.p,{children:[`Операторы с уровнем прав 2 меняют настройки сервера в `,t.jsx(n.a,{href:`./config.md#%D0%BC%D0%B5%D0%BD%D1%8E-%D0%BD%D0%B0%D1%81%D1%82%D1%80%D0%BE%D0%B5%D0%BA`,children:`меню настроек`}),`, доступ к файлам для этого не нужен. Новые значения сохраняются на сервере и сразу отправляются всем игрокам.`]}),`
`,t.jsxs(n.p,{children:[`Файл `,t.jsx(n.code,{children:`config/midnightthoughts/midnightthoughts.json`}),` можно изменить и вручную, а затем применить командой `,t.jsx(n.code,{children:`/midnightthoughts reload config`}),`.`]}),`
`,t.jsxs(n.p,{children:[`У игроков действуют настройки сервера. Из их собственных файлов берутся только `,t.jsx(n.a,{href:`./config.md#%D1%81%D0%B5%D1%80%D0%B2%D0%B5%D1%80%D0%BD%D1%8B%D0%B5-%D0%B8-%D0%BB%D0%B8%D1%87%D0%BD%D1%8B%D0%B5-%D0%BD%D0%B0%D1%81%D1%82%D1%80%D0%BE%D0%B9%D0%BA%D0%B8`,children:`личные настройки`}),`.`]}),`
`,t.jsx(n.h2,{id:`настройки-сервера`,children:`Настройки сервера`}),`
`,t.jsx(i,{name:`menu-server`,alt:`Вкладка «Поведение сервера» в меню настроек`}),`
`,t.jsx(r,{section:`server`}),`
`,t.jsx(r,{section:`ui`,only:`hideSleepingPlayersHud sleepingPlayersHudPosition`}),`
`,t.jsx(n.h2,{id:`нагрузка`,children:`Нагрузка`}),`
`,t.jsx(n.p,{children:`Комфорт считается, когда игрок ложится спать и когда он смотрит на кровать с подсказкой комфорта. Для спящего игрока результат хранится 5 секунд.`}),`
`,t.jsxs(n.p,{children:[`Чем больше `,t.jsx(n.strong,{children:`Радиус оценки комфорта`}),`, тем дороже проверка: 5 блоков это до 1331 блока, 8 блоков это до 4913.`]}),`
`,t.jsx(n.p,{children:`Выключенные части не работают вовсе:`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`Без оверлея слайды игрокам не отправляются.`}),`
`,t.jsx(n.li,{children:`Для скрытых HUD не приходят регулярные обновления.`}),`
`,t.jsx(n.li,{children:`Без сводки, MVP и опыта статистика не считается.`}),`
`]})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as headings};