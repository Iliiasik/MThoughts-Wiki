import{t as e}from"./jsx-runtime-D5cxsdgm.js";var t=e(),n=[{id:`導入`,text:`導入`,depth:2},{id:`朝の報酬を受け取る人`,text:`朝の報酬を受け取る人`,depth:2},{id:`就寝中プレイヤーhud`,text:`就寝中プレイヤーHUD`,depth:2},{id:`ファントム`,text:`ファントム`,depth:2},{id:`バニラの睡眠メッセージ`,text:`バニラの睡眠メッセージ`,depth:2},{id:`設定の変更`,text:`設定の変更`,depth:2},{id:`サーバーのオプション`,text:`サーバーのオプション`,depth:2},{id:`負荷`,text:`負荷`,depth:2}];function r(e){let n={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...e.components},{Options:r,Shot:i,SleepingPlayersHud:o}=n;return r||a(`Options`,!0),i||a(`Shot`,!0),o||a(`SleepingPlayersHud`,!0),t.jsxs(t.Fragment,{children:[t.jsx(n.h2,{id:`導入`,children:`導入`}),`
`,t.jsx(n.p,{children:`MODはサーバーと全クライアントに、同じバージョンで入れます。MODがない、またはバージョンが違うクライアントは接続を拒否され、サーバーのバージョンがメッセージに表示されます。`}),`
`,t.jsx(n.h2,{id:`朝の報酬を受け取る人`,children:`朝の報酬を受け取る人`}),`
`,t.jsxs(n.p,{children:[`このMODはバニラのゲームルール`,t.jsx(n.code,{children:`playersSleepingPercentage`}),`に従います。100未満なら、一部のプレイヤーが眠るだけで全員の夜を飛ばせます。`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.a,{href:`./summary-screen.md`,children:`サマリー`}),`、`,t.jsx(n.a,{href:`./well-rested.md`,children:`休息`}),`、`,t.jsx(n.a,{href:`./player-statistics.md#%E4%B8%80%E6%97%A5%E3%81%AE%E7%B5%8C%E9%A8%93%E5%80%A4`,children:`経験値`}),`を受け取るのは眠ったプレイヤーだけです。雷雨、別のディメンション、睡眠MODによって届く時刻がずれることがあります。`,t.jsx(n.a,{href:`./summary-screen.md#%E3%82%B5%E3%83%9E%E3%83%AA%E3%83%BC%E3%81%8C%E5%B1%8A%E3%81%8F%E3%81%A8%E3%81%8D`,children:`サマリーが届くとき`}),`を参照してください。`]}),`
`,t.jsx(n.h2,{id:`就寝中プレイヤーhud`,children:`就寝中プレイヤーHUD`}),`
`,t.jsxs(n.p,{children:[`オーバーワールドで1人でも眠っていると、何人がベッドにいるかを示す小さなプレートが出ます。スペクテイターは数えません。見た目は`,t.jsx(n.a,{href:`./themes.md`,children:`テーマ`}),`に従います。`]}),`
`,t.jsx(o,{}),`
`,t.jsxs(n.p,{children:[`プレートの位置は左上、または右上の効果アイコンの下です。`,t.jsx(n.code,{children:`F3`}),`画面では隠れ、`,t.jsx(n.code,{children:`F1`}),`では他のインターフェースと一緒に消えます。`]}),`
`,t.jsx(n.h2,{id:`ファントム`,children:`ファントム`}),`
`,t.jsx(n.p,{children:`バニラでは、夜を飛ばしてもファントムのタイマーが戻るのは眠ったプレイヤーだけです。起きていた人は次の夜にファントムに襲われることがあります。`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`眠らなかった人のファントムタイマーも戻す`}),`は、スペクテイターを除くディメンション内の全プレイヤーのタイマーを戻します。`]}),`
`,t.jsx(n.h2,{id:`バニラの睡眠メッセージ`,children:`バニラの睡眠メッセージ`}),`
`,t.jsxs(n.p,{children:[t.jsx(n.strong,{children:`バニラの睡眠メッセージを隠す`}),`は、眠っている人数と夜を飛ばしたことを知らせるメッセージを止めます。同じ情報は就寝中プレイヤーHUDに表示されます。`]}),`
`,t.jsx(n.h2,{id:`設定の変更`,children:`設定の変更`}),`
`,t.jsxs(n.p,{children:[`権限レベル2のオペレーターは、サーバーのファイルに触れずに`,t.jsx(n.a,{href:`./config.md#%E8%A8%AD%E5%AE%9A%E3%83%A1%E3%83%8B%E3%83%A5%E3%83%BC`,children:`設定メニュー`}),`からサーバーの設定を変えられます。新しい値はサーバーに保存され、すぐに全プレイヤーへ送られます。`]}),`
`,t.jsxs(n.p,{children:[t.jsx(n.code,{children:`config/midnightthoughts/midnightthoughts.json`}),`を手で編集し、`,t.jsx(n.code,{children:`/midnightthoughts reload config`}),`で反映することもできます。`]}),`
`,t.jsxs(n.p,{children:[`プレイヤーにはサーバーの設定が適用されます。自分のファイルから読み込まれるのは`,t.jsx(n.a,{href:`./config.md#%E3%82%B5%E3%83%BC%E3%83%90%E3%83%BC%E8%A8%AD%E5%AE%9A%E3%81%A8%E5%80%8B%E4%BA%BA%E8%A8%AD%E5%AE%9A`,children:`個人設定`}),`だけです。`]}),`
`,t.jsx(n.h2,{id:`サーバーのオプション`,children:`サーバーのオプション`}),`
`,t.jsx(i,{name:`menu-server`,alt:`設定メニューの「サーバーの挙動」タブ`}),`
`,t.jsx(r,{section:`server`}),`
`,t.jsx(r,{section:`ui`,only:`hideSleepingPlayersHud sleepingPlayersHudPosition`}),`
`,t.jsx(n.h2,{id:`負荷`,children:`負荷`}),`
`,t.jsx(n.p,{children:`快適さは、プレイヤーがベッドに入ったときと、快適さのツールチップでベッドを見たときに調べます。眠っているプレイヤーの結果は5秒間保持されます。`}),`
`,t.jsxs(n.p,{children:[`負荷は`,t.jsx(n.strong,{children:`快適さの判定範囲`}),`に応じて増えます。5ブロックなら最大1331ブロック、8ブロックなら最大4913ブロックを調べます。`]}),`
`,t.jsx(n.p,{children:`オフにした機能は処理を行いません。`}),`
`,t.jsxs(n.ul,{children:[`
`,t.jsx(n.li,{children:`オーバーレイがオフなら、スライドはプレイヤーに送られません。`}),`
`,t.jsx(n.li,{children:`隠したHUDには定期的な更新が送られません。`}),`
`,t.jsx(n.li,{children:`サマリー、MVP、経験値がすべてオフなら、統計は数えません。`}),`
`]})]})}function i(e={}){let{wrapper:n}=e.components||{};return n?t.jsx(n,{...e,children:t.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default,n as headings};