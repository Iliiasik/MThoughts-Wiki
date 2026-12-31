import{t as e}from"./jsx-runtime-D5cxsdgm.js";var t=e(),n=[{id:`ベッドを調べる`,text:`ベッドを調べる`,depth:2},{id:`カテゴリ`,text:`カテゴリ`,depth:2},{id:`快適さで変わること`,text:`快適さで変わること`,depth:2},{id:`睡眠の禁止`,text:`睡眠の禁止`,depth:3},{id:`オプション`,text:`オプション`,depth:2},{id:`重み`,text:`重み`,depth:3},{id:`ブロックの追加`,text:`ブロックの追加`,depth:2},{id:`ブロック一覧`,text:`ブロック一覧`,depth:2}];function r(e){let n={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Blocks:r,ComfortTooltip:i,Options:o,Shot:s,Tab:c,Tabs:l}=n;return r||a(`Blocks`,!0),i||a(`ComfortTooltip`,!0),o||a(`Options`,!0),s||a(`Shot`,!0),c||a(`Tab`,!0),l||a(`Tabs`,!0),t.jsxs(t.Fragment,{children:[t.jsx(n.p,{children:`快適さは、プレイヤーが眠る場所につく点数です。ベッドに入ると、枕元から5ブロック以内のブロックを調べて点数を合計します。この点数で次のことが決まります。`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[`朝の`,t.jsx(n.a,{href:`./well-rested.md`,children:`休息`}),`のレベル`]}),`
`,t.jsx(n.li,{children:`悪夢を見るかどうか`}),`
`,t.jsx(n.li,{children:t.jsx(n.a,{href:`#%E7%9D%A1%E7%9C%A0%E3%81%AE%E7%A6%81%E6%AD%A2`,children:`そもそもその場所で眠れるかどうか`})}),`
`]}),`
`,t.jsx(n.p,{children:`快適さはベッドに入ったときに一度だけ測定され、朝まで変わりません。`}),`
`,t.jsx(n.h2,{id:`ベッドを調べる`,children:`ベッドを調べる`}),`
`,t.jsx(n.p,{children:`スニークしながらベッドを見ると、快適さのツールチップが開きます。`}),`
`,t.jsx(i,{found:`lighting carpet furniture structure`}),`
`,t.jsx(i,{found:`macabre`}),`
`,t.jsx(n.p,{children:`ツールチップには次の内容が表示されます。`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`5つの目盛りで示すレベル`}),`
`,t.jsx(n.li,{children:`快適さを上げるすべてのカテゴリ。足りないものは薄く表示`}),`
`,t.jsx(n.li,{children:`快適さを下げるカテゴリ。ベッドの近くにある場合のみ`}),`
`,t.jsx(n.li,{children:`結果。穏やかな眠り、悪夢、眠れないベッドのいずれか`}),`
`]}),`
`,t.jsx(n.h2,{id:`カテゴリ`,children:`カテゴリ`}),`
`,t.jsx(n.p,{children:`ブロックは8つのカテゴリに分かれています。ベッドの近くで見つかったカテゴリごとに重みを一度だけ加えるので、ランタンが1つの部屋も20個の部屋も快適さは同じです。`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`カテゴリー`}),t.jsx(n.th,{children:`ブロック`}),t.jsx(n.th,{children:`重み`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`照明`}),t.jsx(n.td,{children:`松明、ランタン、ろうそくなどの光源`}),t.jsx(n.td,{children:`+1`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`カーペット`}),t.jsx(n.td,{children:`すべての色のカーペット、苔のカーペット`}),t.jsx(n.td,{children:`+1`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`家具`}),t.jsx(n.td,{children:`本棚、チェスト、作業ブロック、大釜`}),t.jsx(n.td,{children:`+1`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`装飾`}),t.jsx(n.td,{children:`植木鉢（植物の有無は問わない）`}),t.jsx(n.td,{children:`+1`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`壁と屋根`}),t.jsx(n.td,{children:`ガラス、ドア、トラップドア`}),t.jsx(n.td,{children:`+1`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`不気味な装飾`}),t.jsx(n.td,{children:`頭蓋骨、骨ブロック、クモの巣、ウィザーローズ`}),t.jsx(n.td,{children:`-1`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`敵対的なブロック`}),t.jsx(n.td,{children:`スポナー、ソウルサンド、ネザーラック`}),t.jsx(n.td,{children:`-1`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`暗い石`}),t.jsx(n.td,{children:`深層岩、黒曜石、スカルク`}),t.jsx(n.td,{children:`-1`})]})]})]}),`
`,t.jsxs(n.p,{children:[`この重みでは、快適さは-3から+5の範囲になります。各カテゴリの全ブロックは`,t.jsx(n.a,{href:`#%E3%83%96%E3%83%AD%E3%83%83%E3%82%AF%E4%B8%80%E8%A6%A7`,children:`ブロック一覧`}),`にあります。`]}),`
`,t.jsx(n.h2,{id:`快適さで変わること`,children:`快適さで変わること`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`快適さ`}),t.jsx(n.th,{children:`夜`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`1〜5`}),t.jsx(n.td,{children:`通常の夜。朝に同じレベルの休息がつく`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`0`}),t.jsx(n.td,{children:`通常の夜。休息はつかない`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`-1`}),t.jsx(n.td,{children:`悪夢`})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`-2以下`}),t.jsx(n.td,{children:`眠れない`})]})]})]}),`
`,t.jsx(n.p,{children:`重みの合計で快適さが5を超えても、休息のレベルは5で止まります。`}),`
`,t.jsx(n.h3,{id:`睡眠の禁止`,children:`睡眠の禁止`}),`
`,t.jsx(n.p,{children:`眠れない場所では「こんな恐ろしい場所では眠れない……」というメッセージが出ます。快適さのツールチップで事前に確認できます。`}),`
`,t.jsx(i,{found:`macabre hostile`}),`
`,t.jsx(n.p,{children:`この判定は悪夢より先に行われるため、両方の条件に当てはまる場所では眠れないだけになります。`}),`
`,t.jsx(n.h2,{id:`オプション`,children:`オプション`}),`
`,t.jsx(n.p,{children:`設定メニューの「快適さ」タブにあります。`}),`
`,t.jsx(s,{name:`menu-comfort`,alt:`設定メニューの「快適さ」タブ`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`ひどい場所では眠れなくする`}),`をオフにすると、どこでも眠れます。ひどい場所では代わりに悪夢を見ます。`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`悪夢`}),`をオフにすると、快適さが低い夜も通常の夜になりますが、休息はつきません。`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.strong,{children:`快適さの評価`}),`をオフにすると、快適さは常に0になります。悪夢も眠れないベッドもなくなり、休息がつくのは`,t.jsx(n.a,{href:`./player-statistics.md#mvp`,children:`MVP`}),`だけです。`]}),`
`]}),`
`,t.jsx(o,{section:`comfort`}),`
`,t.jsx(o,{section:`personal`,only:`showComfortTooltip`}),`
`,t.jsx(n.h3,{id:`重み`,children:`重み`}),`
`,t.jsx(n.p,{children:`重みには負の値も正の値も使えます。重みが0のカテゴリは何も変えません。`}),`
`,t.jsx(o,{section:`comfort.weights`}),`
`,t.jsx(n.h2,{id:`ブロックの追加`,children:`ブロックの追加`}),`
`,t.jsx(n.p,{children:`各カテゴリはブロックタグなので、データパックでゲーム本体や他のMODのブロックを追加できます。`}),`
`,t.jsxs(n.table,{children:[t.jsx(n.thead,{children:t.jsxs(n.tr,{children:[t.jsx(n.th,{children:`カテゴリー`}),t.jsx(n.th,{children:`タグ`})]})}),t.jsxs(n.tbody,{children:[t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`照明`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`midnightthoughts:comfort_lighting`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`カーペット`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`midnightthoughts:comfort_carpet`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`家具`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`midnightthoughts:comfort_furniture`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`装飾`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`midnightthoughts:comfort_decoration`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`壁と屋根`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`midnightthoughts:comfort_structure`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`不気味な装飾`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`midnightthoughts:comfort_macabre`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`敵対的なブロック`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`midnightthoughts:comfort_hostile`})})]}),t.jsxs(n.tr,{children:[t.jsx(n.td,{children:`暗い石`}),t.jsx(n.td,{children:t.jsx(n.code,{children:`midnightthoughts:comfort_dark`})})]})]})]}),`
`,t.jsx(n.p,{children:`フォルダー名はMinecraftのバージョンによって異なります。`}),`
`,t.jsxs(l,{sync:`version`,children:[t.jsx(c,{label:`1.21.1`,children:t.jsx(n.pre,{className:`shiki midnight`,style:{backgroundColor:`var(--code-background)`,color:`var(--code-foreground)`},tabIndex:`0`,children:t.jsx(n.code,{children:t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`data/midnightthoughts/tags/block/comfort_furniture.json`})})})})}),t.jsx(c,{label:`1.20.1`,children:t.jsx(n.pre,{className:`shiki midnight`,style:{backgroundColor:`var(--code-background)`,color:`var(--code-foreground)`},tabIndex:`0`,children:t.jsx(n.code,{children:t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{children:`data/midnightthoughts/tags/blocks/comfort_furniture.json`})})})})})]}),`
`,t.jsx(n.pre,{className:`shiki midnight`,style:{backgroundColor:`var(--code-background)`,color:`var(--code-foreground)`},tabIndex:`0`,children:t.jsxs(n.code,{children:[t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{style:{color:`var(--code-foreground)`},children:`{`})}),`
`,t.jsxs(n.span,{className:`line`,children:[t.jsx(n.span,{style:{color:`var(--code-token-keyword)`},children:`  "replace"`}),t.jsx(n.span,{style:{color:`var(--code-token-punctuation)`},children:`:`}),t.jsx(n.span,{style:{color:`var(--code-token-constant)`},children:` false`}),t.jsx(n.span,{style:{color:`var(--code-token-punctuation)`},children:`,`})]}),`
`,t.jsxs(n.span,{className:`line`,children:[t.jsx(n.span,{style:{color:`var(--code-token-keyword)`},children:`  "values"`}),t.jsx(n.span,{style:{color:`var(--code-token-punctuation)`},children:`:`}),t.jsx(n.span,{style:{color:`var(--code-foreground)`},children:` [`})]}),`
`,t.jsxs(n.span,{className:`line`,children:[t.jsx(n.span,{style:{color:`var(--code-token-string-expression)`},children:`    "minecraft:composter"`}),t.jsx(n.span,{style:{color:`var(--code-token-punctuation)`},children:`,`})]}),`
`,t.jsxs(n.span,{className:`line`,children:[t.jsx(n.span,{style:{color:`var(--code-foreground)`},children:`    { `}),t.jsx(n.span,{style:{color:`var(--code-token-keyword)`},children:`"id"`}),t.jsx(n.span,{style:{color:`var(--code-token-punctuation)`},children:`:`}),t.jsx(n.span,{style:{color:`var(--code-token-string-expression)`},children:` "examplemod:oak_chair"`}),t.jsx(n.span,{style:{color:`var(--code-token-punctuation)`},children:`,`}),t.jsx(n.span,{style:{color:`var(--code-token-keyword)`},children:` "required"`}),t.jsx(n.span,{style:{color:`var(--code-token-punctuation)`},children:`:`}),t.jsx(n.span,{style:{color:`var(--code-token-constant)`},children:` false`}),t.jsx(n.span,{style:{color:`var(--code-foreground)`},children:` }`})]}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{style:{color:`var(--code-foreground)`},children:`  ]`})}),`
`,t.jsx(n.span,{className:`line`,children:t.jsx(n.span,{style:{color:`var(--code-foreground)`},children:`}`})})]})}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`"replace": false`}),`ではブロックが既定の一覧に追加されます。`,t.jsx(n.code,{children:`true`}),`では一覧が置き換わります。`]}),`
`,t.jsxs(n.li,{children:[t.jsx(n.code,{children:`"required": false`}),`を付けた項目は、そのMODが入っていなければ読み飛ばされます。付けないと、タグ全体が読み込めなくなります。`]}),`
`]}),`
`,t.jsxs(n.p,{children:[`オペレーターは`,t.jsx(n.a,{href:`./commands.md#%E5%BF%AB%E9%81%A9%E3%81%95`,children:t.jsx(n.code,{children:`/midnightthoughts comfort`})}),`コマンドで結果をゲーム内で確認できます。`]}),`
`,t.jsx(n.h2,{id:`ブロック一覧`,children:`ブロック一覧`}),`
`,t.jsxs(l,{children:[t.jsx(c,{label:`照明`,children:t.jsx(r,{category:`lighting`})}),t.jsx(c,{label:`カーペット`,children:t.jsx(r,{category:`carpet`})}),t.jsx(c,{label:`家具`,children:t.jsx(r,{category:`furniture`})}),t.jsx(c,{label:`装飾`,children:t.jsx(r,{category:`decoration`})}),t.jsx(c,{label:`壁と屋根`,children:t.jsx(r,{category:`structure`})}),t.jsx(c,{label:`不気味な装飾`,children:t.jsx(r,{category:`macabre`})}),t.jsx(c,{label:`敵対的なブロック`,children:t.jsx(r,{category:`hostile`})}),t.jsx(c,{label:`暗い石`,children:t.jsx(r,{category:`dark`})})]})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as headings};