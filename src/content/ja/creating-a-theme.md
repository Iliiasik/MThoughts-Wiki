[テーマ](./themes.md)は、テクスチャのフォルダーと数行のコードでできています。[GitHubリポジトリ](https://github.com/Iliiasik/MThoughts)へのプルリクエストでMODに追加されます。

サマリーカードのレイアウトは2種類です。「クラシック」と「マジック」は本、「バニラ」と「テック」はパネルの形です。新しいテーマはどちらかを使います。

## テクスチャ

テクスチャは`assets/midnightthoughts/textures/gui`の中の、テーマ名のフォルダーに置きます。

::::tabs
:::tab{label="クラシック"}
::theme-textures{theme="classic"}
:::

:::tab{label="テック"}
::theme-textures{theme="tech"}
:::
::::

テーマのファイルとサイズ（ピクセル）は次のとおりです。

| テクスチャ                                   | サイズ           | レイアウト                                        |
|----------------------------------------------|------------------|---------------------------------------------------|
| `frame.png`                                  | 260×200          | 両方                                              |
| `info.png`                                   | 220×160          | 両方                                              |
| `clock.png`                                  | 42×42または64×42 | 前者が本用、後者がパネル用                        |
| `achievement_badge.png`                      | 24×24            | 両方                                              |
| `button_left.png`, `button_right.png`        | 16×16            | 両方                                              |
| `tooltip.png`                                | 16×16            | 両方。2ピクセルの枠はサイズを保ち、中央が伸びる   |
| `comfort_achieved.png`, `comfort_locked.png` | 7×7              | 両方                                              |
| `sleeping_hud.png`                           | 26×16            | 両方                                              |
| `underline.png`                              | 32×1             | 本                                                |
| `badge.png`                                  | 14×14            | パネル。2ピクセルの枠はサイズを保ち、中央が伸びる |
| `days.png`                                   | 64×14            | パネル                                            |
| `stats_table.png`                            | 138×98           | パネル                                            |

## コード

テーマは4か所に登録します。

| 場所                            | 追加するもの                 |
|---------------------------------|------------------------------|
| `MidnightThoughtsConfig.THEMES` | テーマのID                   |
| `ThemeColors`                   | 文字の色と影の有無           |
| `SummaryLayout.View`            | 本のレイアウトを使う場合はID |
| 言語ファイル                    | 設定メニューに表示する名前   |

名前のキーは`midnightthoughts.theme.<id>`です。

## リソースパック

リソースパックで既存テーマのテクスチャを差し替えられます。ファイル名とサイズはそのままにします。文字の色は変わりません。
