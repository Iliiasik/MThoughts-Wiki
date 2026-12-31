import{t as e}from"./jsx-runtime-D5cxsdgm.js";var t=e(),n=[{id:`yeniden-yükleme`,text:`Yeniden yükleme`,depth:2},{id:`yeni-ayar-dosyası`,text:`Yeni ayar dosyası`,depth:2},{id:`konfor`,text:`Konfor`,depth:2},{id:`dinlenmişlik`,text:`Dinlenmişlik`,depth:2}];function r(e){let n={a:`a`,code:`code`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components};return t.jsxs(t.Fragment,{children:[t.jsxs(n.p,{children:[`Bütün komutlar `,t.jsx(n.code,{children:`/midnightthoughts`}),` ile başlar ve 2. yetki seviyesini gerektirir. Tek oyunculu modda hilelerin açık olması gerekir.`]}),`
`,t.jsx(n.pre,{className:`shiki midnight`,style:{backgroundColor:`var(--code-background)`,color:`var(--code-foreground)`},tabIndex:`0`,"data-no-copy":!0,children:t.jsxs(n.code,{children:[t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`/midnightthoughts`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`├── reload [config | achievements | content | all]`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`├── config recreate`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`├── comfort [player]`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`└── wellrested`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`    ├── grant <players> <level>`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`    ├── clear <players>`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`    └── info [player]`})})]})}),`
`,t.jsxs(n.p,{children:[`Komutlar sunucu konsolunda, komut bloklarında ve veri paketi işlevlerinde de çalışır. Orada `,t.jsx(n.code,{children:`comfort`}),` ve `,t.jsx(n.code,{children:`wellrested info`}),` için oyuncu adı gerekir.`]}),`
`,t.jsx(n.h2,{id:`yeniden-yükleme`,children:`Yeniden yükleme`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Komut`}),t.jsx(n.th,{children:`Neyi yeniden okur`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`/midnightthoughts reload config`})}),t.jsx(n.td,{children:t.jsx(n.a,{href:`./config.md`,children:`Ayar dosyasını`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`/midnightthoughts reload achievements`})}),t.jsx(n.td,{children:t.jsx(n.a,{href:`./custom-achievements.md`,children:`Özel başarımları`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`/midnightthoughts reload content`})}),t.jsxs(n.td,{children:[t.jsx(n.a,{href:`./custom-facts.md`,children:`Özel slaytları`}),`. Eksik slayt dosyaları yeniden oluşturulur`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`/midnightthoughts reload all`})}),t.jsxs(n.td,{children:[`Yukarıdakilerin tümünü. Bağımsız değişken olmadan `,t.jsx(n.code,{children:`reload`}),` da aynısını yapar`]})]})]})]}),`
`,t.jsx(n.p,{children:`Yeni veriler bütün oyunculara hemen gönderilir.`}),`
`,t.jsx(n.h2,{id:`yeni-ayar-dosyası`,children:`Yeni ayar dosyası`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.code,{children:`/midnightthoughts config recreate`}),` varsayılan değerlerle yeni bir ayar dosyası yazar ve bütün oyunculara gönderir.`]}),`
`,t.jsxs(n.p,{children:[`Eski dosyanın adı `,t.jsx(n.code,{children:`midnightthoughts.json.backup`}),` olur ve önceki yedeğin yerine geçer. Dosya yeniden adlandırılamazsa komut hiçbir şeyi değiştirmez.`]}),`
`,t.jsx(n.h2,{id:`konfor`,children:`Konfor`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.code,{children:`/midnightthoughts comfort`}),` oyuncunun çevresindeki `,t.jsx(n.a,{href:`./comfort-system.md`,children:`konforu`}),` gösterir. Oyuncu yatıyorsa yatağın çevresine bakılır.`]}),`
`,t.jsx(n.pre,{className:`shiki midnight`,style:{backgroundColor:`var(--code-background)`,color:`var(--code-foreground)`},tabIndex:`0`,"data-no-copy":!0,children:t.jsxs(n.code,{children:[t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`[Midnight Thoughts] Comfort Report: Steve`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`  Scan radius: 5`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`  Adds comfort`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`    ● Lighting +1`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`    ● Carpets +1`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`    ○ Furniture -`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`    ● Decoration +1`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`    ○ Walls and roof -`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`  Takes comfort away`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`    ○ Macabre decor -`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`    ● Hostile blocks -1`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`    ○ Dark stone -`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`  Total comfort: +2`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`  Nightmares: no (triggers at ≤ -1)`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`  Sleep blocked: no (triggers at ≤ -2)`})})]})}),`
`,t.jsxs(n.p,{children:[`Dolu daire, kategorinin bulunduğunu gösterir. Kategoriler `,t.jsx(n.a,{href:`./comfort-system.md#a%C4%9F%C4%B1rl%C4%B1klar`,children:`ağırlıklarının`}),` işaretine göre gruplanır. Ağırlığı 0 olanlar “Changes nothing” altında listelenir.`]}),`
`,t.jsx(n.h2,{id:`dinlenmişlik`,children:`Dinlenmişlik`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`Komut`}),t.jsx(n.th,{children:`Ne yapar`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`/midnightthoughts wellrested grant <players> <level>`})}),t.jsxs(n.td,{children:[`1 ile 5 arası seviyede `,t.jsx(n.a,{href:`./well-rested.md`,children:`Dinlenmişlik`}),` verir`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`/midnightthoughts wellrested clear <players>`})}),t.jsx(n.td,{children:`Efekti kaldırır`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`/midnightthoughts wellrested info [player]`})}),t.jsx(n.td,{children:`Seviyeyi, evreyi ve kalan süreyi gösterir`})]})]})]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.code,{children:`<players>`}),` adları ve `,t.jsx(n.code,{children:`@a`}),` gibi seçicileri kabul eder. Dinlenmişlik ayarlarda kapalıysa `,t.jsx(n.code,{children:`grant`}),` hiçbir şey yapmaz ve bunu bildirir.`]}),`
`,t.jsx(n.pre,{className:`shiki midnight`,style:{backgroundColor:`var(--code-background)`,color:`var(--code-foreground)`},tabIndex:`0`,"data-no-copy":!0,children:t.jsxs(n.code,{children:[t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`[Midnight Thoughts] Well Rested: Steve`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`  Level: 5`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`  Phase: 2 / 3`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`  Time left: 6:41 (8020 ticks)`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`  Duration: 15:00 (18000 ticks)`})})]})}),`
`,t.jsxs(n.p,{children:[`MVP oyuncusunda seviye `,t.jsx(n.code,{children:`MVP`}),` olarak görünür.`]})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}export{i as default,n as headings};