import{t as e}from"./jsx-runtime-D5cxsdgm.js";var t=e(),n=[{id:`звичайна-ніч`,text:`Звичайна ніч`,depth:2},{id:`жахіття`,text:`Жахіття`,depth:2},{id:`слайди`,text:`Слайди`,depth:2},{id:`час-на-екрані`,text:`Час на екрані`,depth:3},{id:`чат-і-повідомлення`,text:`Чат і повідомлення`,depth:2},{id:`налаштування`,text:`Налаштування`,depth:2}];function r(e){let n={a:`a`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Options:r,Shot:i,Sprite:o,Sprites:s}=n;return r||a(`Options`,!0),i||a(`Shot`,!0),o||a(`Sprite`,!0),s||a(`Sprites`,!0),t.jsxs(t.Fragment,{children:[t.jsx(n.p,{children:`Оверлей закриває екран, поки гравець лежить у ліжку. На ньому зображення, рядок тексту, який називається слайдом, і тонка смужка з часом, що лишився слайду. Світ позаду затемнено, приціл сховано.`}),`
`,t.jsx(i,{name:`overlay-night`,alt:`Оверлей сну з повним місяцем, планетами й слайдом`}),`
`,t.jsx(n.h2,{id:`звичайна-ніч`,children:`Звичайна ніч`}),`
`,t.jsx(n.p,{children:`На зображенні місяць у поточній фазі.`}),`
`,t.jsxs(s,{children:[t.jsx(o,{name:`moon_phases/full_moon`,label:`Повня`}),t.jsx(o,{name:`moon_phases/waning_gibbous`,label:`Спадний місяць`}),t.jsx(o,{name:`moon_phases/last_quarter`,label:`Остання чверть`}),t.jsx(o,{name:`moon_phases/waning_crescent`,label:`Спадний серп`}),t.jsx(o,{name:`moon_phases/new_moon`,label:`Молодик`}),t.jsx(o,{name:`moon_phases/waxing_crescent`,label:`Зростаючий серп`}),t.jsx(o,{name:`moon_phases/first_quarter`,label:`Перша чверть`}),t.jsx(o,{name:`moon_phases/waxing_gibbous`,label:`Зростаючий місяць`})]}),`
`,t.jsx(n.p,{children:`За текстом пливе зоряний пил, він оминає місяць і слайд. Удалині з'являються й гаснуть планети й зорі. Великі трапляються рідше й рухаються повільніше.`}),`
`,t.jsx(n.h2,{id:`жахіття`,children:`Жахіття`}),`
`,t.jsxs(n.p,{children:[`У місці з низьким `,t.jsx(n.a,{href:`./comfort-system.md#%D0%BD%D0%B0-%D1%89%D0%BE-%D0%B2%D0%BF%D0%BB%D0%B8%D0%B2%D0%B0%D1%94-%D0%BA%D0%BE%D0%BC%D1%84%D0%BE%D1%80%D1%82`,children:`комфортом`}),` ніч перетворюється на жахіття. Замість місяця череп, краї екрана пульсують червоним, а слайди беруться з окремої категорії. Зоряного пилу й космічних об'єктів немає.`]}),`
`,t.jsx(i,{name:`overlay-nightmare`,alt:`Оверлей сну під час жахіття з черепом і червоним сяйвом`}),`
`,t.jsx(n.h2,{id:`слайди`,children:`Слайди`}),`
`,t.jsx(n.p,{children:`У звичайну ніч категорія кожного слайда випадкова.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Категорія`}),t.jsx(n.th,{children:`Шанс`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Факти`}),t.jsx(n.td,{children:`40%`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Лор`}),t.jsx(n.td,{children:`30%`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Сюрреалізм`}),t.jsx(n.td,{children:`30%`})]})]})]}),`
`,t.jsx(n.p,{children:`Перед цим кожен слайд має шанс 5% прийти з рідкісної категорії «Особливі».`}),`
`,t.jsx(n.p,{children:`Слайд не повторюється, поки не показано половину його категорії, а для жахіть третину.`}),`
`,t.jsxs(n.p,{children:[`Слайди йдуть мовою гри, див. `,t.jsx(n.a,{href:`./languages.md`,children:`мови`}),`. Сервер може додати власні, див. `,t.jsx(n.a,{href:`./custom-facts.md`,children:`свої слайди`}),`.`]}),`
`,t.jsx(n.h3,{id:`час-на-екрані`,children:`Час на екрані`}),`
`,t.jsxs(n.p,{children:[`Що довший текст, то довше він тримається, у межах мінімуму й максимуму на слайд із `,t.jsx(n.a,{href:`#%D0%BD%D0%B0%D0%BB%D0%B0%D1%88%D1%82%D1%83%D0%B2%D0%B0%D0%BD%D0%BD%D1%8F`,children:`налаштувань`}),`:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`десята частина найкоротших слайдів показується мінімальний час`}),`
`,t.jsx(n.li,{children:`десята частина найдовших показується максимальний час`}),`
`,t.jsx(n.li,{children:`решта потрапляє між ними`}),`
`]}),`
`,t.jsx(n.p,{children:`Попередній слайд повністю гасне, перш ніж з'явиться наступний. Текст, який не вміщується на екран, зменшується.`}),`
`,t.jsx(n.h2,{id:`чат-і-повідомлення`,children:`Чат і повідомлення`}),`
`,t.jsx(n.p,{children:`Поки оверлей на екрані, чат сховано, і він не реагує на мишу. Сховано також заголовки й текст над панеллю предметів. Коли гравець встає, усе повертається.`}),`
`,t.jsxs(n.p,{children:[`Ванільні повідомлення про сплячих гравців ховає сервер, див. `,t.jsx(n.a,{href:`./for-servers.md#%D0%B2%D0%B0%D0%BD%D1%96%D0%BB%D1%8C%D0%BD%D1%96-%D0%BF%D0%BE%D0%B2%D1%96%D0%B4%D0%BE%D0%BC%D0%BB%D0%B5%D0%BD%D0%BD%D1%8F-%D0%BF%D1%80%D0%BE-%D1%81%D0%BE%D0%BD`,children:`для серверів`}),`.`]}),`
`,t.jsx(n.h2,{id:`налаштування`,children:`Налаштування`}),`
`,t.jsx(n.p,{children:`Вони розташовані на вкладці «Оверлей сну» в меню налаштувань, поруч із ними живий перегляд.`}),`
`,t.jsx(i,{name:`menu-sleep-overlay`,alt:`Вкладка «Оверлей сну» в меню налаштувань із двома переглядами`}),`
`,t.jsx(r,{section:`sleepOverlay`})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as headings};