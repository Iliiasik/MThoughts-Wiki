import{t as e}from"./jsx-runtime-D5cxsdgm.js";var t=e(),n=[{id:`обычная-ночь`,text:`Обычная ночь`,depth:2},{id:`кошмар`,text:`Кошмар`,depth:2},{id:`слайды`,text:`Слайды`,depth:2},{id:`время-на-экране`,text:`Время на экране`,depth:3},{id:`чат-и-сообщения`,text:`Чат и сообщения`,depth:2},{id:`настройки`,text:`Настройки`,depth:2}];function r(e){let n={a:`a`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Options:r,Shot:i,Sprite:o,Sprites:s}=n;return r||a(`Options`,!0),i||a(`Shot`,!0),o||a(`Sprite`,!0),s||a(`Sprites`,!0),t.jsxs(t.Fragment,{children:[t.jsx(n.p,{children:`Оверлей закрывает экран, пока игрок лежит в кровати. На нём картинка, строка текста, которая называется слайдом, и тонкая полоска с оставшимся временем слайда. Мир позади затемнён, прицел скрыт.`}),`
`,t.jsx(i,{name:`overlay-night`,alt:`Оверлей сна с полной луной, планетами и слайдом`}),`
`,t.jsx(n.h2,{id:`обычная-ночь`,children:`Обычная ночь`}),`
`,t.jsx(n.p,{children:`На картинке луна в текущей фазе.`}),`
`,t.jsxs(s,{children:[t.jsx(o,{name:`moon_phases/full_moon`,label:`Полнолуние`}),t.jsx(o,{name:`moon_phases/waning_gibbous`,label:`Убывающая луна`}),t.jsx(o,{name:`moon_phases/last_quarter`,label:`Последняя четверть`}),t.jsx(o,{name:`moon_phases/waning_crescent`,label:`Убывающий серп`}),t.jsx(o,{name:`moon_phases/new_moon`,label:`Новолуние`}),t.jsx(o,{name:`moon_phases/waxing_crescent`,label:`Растущий серп`}),t.jsx(o,{name:`moon_phases/first_quarter`,label:`Первая четверть`}),t.jsx(o,{name:`moon_phases/waxing_gibbous`,label:`Растущая луна`})]}),`
`,t.jsx(n.p,{children:`За текстом плывёт звёздная пыль, она обходит луну и слайд. Вдали появляются и гаснут планеты и звёзды. Крупные встречаются реже и движутся медленнее.`}),`
`,t.jsx(n.h2,{id:`кошмар`,children:`Кошмар`}),`
`,t.jsxs(n.p,{children:[`В месте с низким `,t.jsx(n.a,{href:`./comfort-system.md#%D0%BD%D0%B0-%D1%87%D1%82%D0%BE-%D0%B2%D0%BB%D0%B8%D1%8F%D0%B5%D1%82-%D0%BA%D0%BE%D0%BC%D1%84%D0%BE%D1%80%D1%82`,children:`комфортом`}),` ночь превращается в кошмар. Вместо луны череп, края экрана пульсируют красным, а слайды берутся из отдельной категории. Звёздной пыли и космических объектов нет.`]}),`
`,t.jsx(i,{name:`overlay-nightmare`,alt:`Оверлей сна во время кошмара с черепом и красным свечением`}),`
`,t.jsx(n.h2,{id:`слайды`,children:`Слайды`}),`
`,t.jsx(n.p,{children:`В обычную ночь категория каждого слайда случайна.`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Категория`}),t.jsx(n.th,{children:`Шанс`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Факты`}),t.jsx(n.td,{children:`40%`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Лор`}),t.jsx(n.td,{children:`30%`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`Сюрреализм`}),t.jsx(n.td,{children:`30%`})]})]})]}),`
`,t.jsx(n.p,{children:`Перед этим у каждого слайда есть шанс 5% прийти из редкой категории «Особые».`}),`
`,t.jsx(n.p,{children:`Слайд не повторяется, пока не показана половина его категории, а для кошмаров треть.`}),`
`,t.jsxs(n.p,{children:[`Слайды идут на языке игры, см. `,t.jsx(n.a,{href:`./languages.md`,children:`языки`}),`. Сервер может добавить собственные, см. `,t.jsx(n.a,{href:`./custom-facts.md`,children:`свои слайды`}),`.`]}),`
`,t.jsx(n.h3,{id:`время-на-экране`,children:`Время на экране`}),`
`,t.jsxs(n.p,{children:[`Чем длиннее текст, тем дольше он держится, в пределах минимума и максимума на слайд из `,t.jsx(n.a,{href:`#%D0%BD%D0%B0%D1%81%D1%82%D1%80%D0%BE%D0%B9%D0%BA%D0%B8`,children:`настроек`}),`:`]}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`десятая часть самых коротких слайдов показывается минимальное время`}),`
`,t.jsx(n.li,{children:`десятая часть самых длинных показывается максимальное время`}),`
`,t.jsx(n.li,{children:`остальные попадают между ними`}),`
`]}),`
`,t.jsx(n.p,{children:`Предыдущий слайд полностью гаснет, прежде чем появится следующий. Текст, который не помещается на экран, уменьшается.`}),`
`,t.jsx(n.h2,{id:`чат-и-сообщения`,children:`Чат и сообщения`}),`
`,t.jsx(n.p,{children:`Пока оверлей на экране, чат скрыт и не реагирует на мышь. Скрыты и заголовки, и текст над панелью предметов. Когда игрок встаёт, всё возвращается.`}),`
`,t.jsxs(n.p,{children:[`Ванильные сообщения о спящих игроках скрывает сервер, см. `,t.jsx(n.a,{href:`./for-servers.md#%D0%B2%D0%B0%D0%BD%D0%B8%D0%BB%D1%8C%D0%BD%D1%8B%D0%B5-%D1%81%D0%BE%D0%BE%D0%B1%D1%89%D0%B5%D0%BD%D0%B8%D1%8F-%D0%BE-%D1%81%D0%BD%D0%B5`,children:`для серверов`}),`.`]}),`
`,t.jsx(n.h2,{id:`настройки`,children:`Настройки`}),`
`,t.jsx(n.p,{children:`Они находятся на вкладке «Оверлей сна» в меню настроек, рядом с ними живой предпросмотр.`}),`
`,t.jsx(i,{name:`menu-sleep-overlay`,alt:`Вкладка «Оверлей сна» в меню настроек с двумя предпросмотрами`}),`
`,t.jsx(r,{section:`sleepOverlay`})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as headings};