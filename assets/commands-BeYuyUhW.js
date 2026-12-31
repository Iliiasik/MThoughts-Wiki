import{t as e}from"./jsx-runtime-D5cxsdgm.js";var t=e(),n=[{id:`再読み込み`,text:`再読み込み`,depth:2},{id:`設定ファイルの作り直し`,text:`設定ファイルの作り直し`,depth:2},{id:`快適さ`,text:`快適さ`,depth:2},{id:`休息`,text:`休息`,depth:2}];function r(e){let n={a:`a`,code:`code`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components};return t.jsxs(t.Fragment,{children:[t.jsxs(n.p,{children:[`すべてのコマンドは`,t.jsx(n.code,{children:`/midnightthoughts`}),`で始まり、権限レベル2が必要です。シングルプレイではチートを有効にする必要があります。`]}),`
`,t.jsx(n.pre,{className:`shiki midnight`,style:{backgroundColor:`var(--code-background)`,color:`var(--code-foreground)`},tabIndex:`0`,"data-no-copy":!0,children:t.jsxs(n.code,{children:[t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`/midnightthoughts`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`├── reload [config | achievements | content | all]`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`├── config recreate`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`├── comfort [player]`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`└── wellrested`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`    ├── grant <players> <level>`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`    ├── clear <players>`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`    └── info [player]`})})]})}),`
`,t.jsxs(n.p,{children:[`コマンドはサーバーコンソール、コマンドブロック、データパックの関数でも使えます。その場合、`,t.jsx(n.code,{children:`comfort`}),`と`,t.jsx(n.code,{children:`wellrested info`}),`にはプレイヤー名が必要です。`]}),`
`,t.jsx(n.h2,{id:`再読み込み`,children:`再読み込み`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`コマンド`}),t.jsx(n.th,{children:`読み直す内容`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`/midnightthoughts reload config`})}),t.jsx(n.td,{children:t.jsx(n.a,{href:`./config.md`,children:`設定ファイル`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`/midnightthoughts reload achievements`})}),t.jsx(n.td,{children:t.jsx(n.a,{href:`./custom-achievements.md`,children:`自作実績`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`/midnightthoughts reload content`})}),t.jsxs(n.td,{children:[t.jsx(n.a,{href:`./custom-facts.md`,children:`自作スライド`}),`。足りないスライドファイルは作り直される`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`/midnightthoughts reload all`})}),t.jsxs(n.td,{children:[`上のすべて。引数なしの`,t.jsx(n.code,{children:`reload`}),`も同じ動作`]})]})]})]}),`
`,t.jsx(n.p,{children:`新しいデータはすぐに全プレイヤーへ送られます。`}),`
`,t.jsx(n.h2,{id:`設定ファイルの作り直し`,children:`設定ファイルの作り直し`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.code,{children:`/midnightthoughts config recreate`}),`は既定値で新しい設定ファイルを書き出し、全プレイヤーへ送ります。`]}),`
`,t.jsxs(n.p,{children:[`古いファイルは`,t.jsx(n.code,{children:`midnightthoughts.json.backup`}),`に名前が変わり、以前のバックアップを置き換えます。名前を変更できない場合、コマンドは何も変えません。`]}),`
`,t.jsx(n.h2,{id:`快適さ`,children:`快適さ`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.code,{children:`/midnightthoughts comfort`}),`はプレイヤーの周囲の`,t.jsx(n.a,{href:`./comfort-system.md`,children:`快適さ`}),`を表示します。ベッドに入っている場合はベッドの周囲を調べます。`]}),`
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
`,t.jsxs(n.p,{children:[`塗りつぶした丸は、そのカテゴリが見つかったことを示します。カテゴリは`,t.jsx(n.a,{href:`./comfort-system.md#%E9%87%8D%E3%81%BF`,children:`重み`}),`の符号で分けられます。重みが0のものは「Changes nothing」に並びます。`]}),`
`,t.jsx(n.h2,{id:`休息`,children:`休息`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`コマンド`}),t.jsx(n.th,{children:`内容`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`/midnightthoughts wellrested grant <players> <level>`})}),t.jsxs(n.td,{children:[`レベル1〜5の`,t.jsx(n.a,{href:`./well-rested.md`,children:`休息`}),`を付与`]})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`/midnightthoughts wellrested clear <players>`})}),t.jsx(n.td,{children:`効果を取り除く`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:t.jsx(n.code,{children:`/midnightthoughts wellrested info [player]`})}),t.jsx(n.td,{children:`レベル、段階、残り時間を表示`})]})]})]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.code,{children:`<players>`}),`にはプレイヤー名と`,t.jsx(n.code,{children:`@a`}),`などのセレクターを使えます。設定で休息がオフのとき、`,t.jsx(n.code,{children:`grant`}),`は何もせず、その旨を表示します。`]}),`
`,t.jsx(n.pre,{className:`shiki midnight`,style:{backgroundColor:`var(--code-background)`,color:`var(--code-foreground)`},tabIndex:`0`,"data-no-copy":!0,children:t.jsxs(n.code,{children:[t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`[Midnight Thoughts] Well Rested: Steve`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`  Level: 5`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`  Phase: 2 / 3`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`  Time left: 6:41 (8020 ticks)`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`  Duration: 15:00 (18000 ticks)`})})]})}),`
`,t.jsxs(n.p,{children:[`MVPの場合、レベルは`,t.jsx(n.code,{children:`MVP`}),`と表示されます。`]})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}export{i as default,n as headings};