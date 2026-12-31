快適さは、プレイヤーが眠る場所につく点数です。ベッドに入ると、枕元から5ブロック以内のブロックを調べて点数を合計します。この点数で次のことが決まります。

- 朝の[休息](./well-rested.md)のレベル
- 悪夢を見るかどうか
- [そもそもその場所で眠れるかどうか](#睡眠の禁止)

快適さはベッドに入ったときに一度だけ測定され、朝まで変わりません。

## ベッドを調べる

スニークしながらベッドを見ると、快適さのツールチップが開きます。

::comfort-tooltip{found="lighting carpet furniture structure"}

::comfort-tooltip{found="macabre"}

ツールチップには次の内容が表示されます。

- 5つの目盛りで示すレベル
- 快適さを上げるすべてのカテゴリ。足りないものは薄く表示
- 快適さを下げるカテゴリ。ベッドの近くにある場合のみ
- 結果。穏やかな眠り、悪夢、眠れないベッドのいずれか

## カテゴリ

ブロックは8つのカテゴリに分かれています。ベッドの近くで見つかったカテゴリごとに重みを一度だけ加えるので、ランタンが1つの部屋も20個の部屋も快適さは同じです。

| カテゴリー       | ブロック                                     | 重み |
|------------------|----------------------------------------------|------|
| 照明             | 松明、ランタン、ろうそくなどの光源           | +1   |
| カーペット       | すべての色のカーペット、苔のカーペット       | +1   |
| 家具             | 本棚、チェスト、作業ブロック、大釜           | +1   |
| 装飾             | 植木鉢（植物の有無は問わない）               | +1   |
| 壁と屋根         | ガラス、ドア、トラップドア                   | +1   |
| 不気味な装飾     | 頭蓋骨、骨ブロック、クモの巣、ウィザーローズ | -1   |
| 敵対的なブロック | スポナー、ソウルサンド、ネザーラック         | -1   |
| 暗い石           | 深層岩、黒曜石、スカルク                     | -1   |

この重みでは、快適さは-3から+5の範囲になります。各カテゴリの全ブロックは[ブロック一覧](#ブロック一覧)にあります。

## 快適さで変わること

| 快適さ | 夜                                   |
|--------|--------------------------------------|
| 1〜5   | 通常の夜。朝に同じレベルの休息がつく |
| 0      | 通常の夜。休息はつかない             |
| -1     | 悪夢                                 |
| -2以下 | 眠れない                             |

重みの合計で快適さが5を超えても、休息のレベルは5で止まります。

### 睡眠の禁止

眠れない場所では「こんな恐ろしい場所では眠れない……」というメッセージが出ます。快適さのツールチップで事前に確認できます。

::comfort-tooltip{found="macabre hostile"}

この判定は悪夢より先に行われるため、両方の条件に当てはまる場所では眠れないだけになります。

## オプション

設定メニューの「快適さ」タブにあります。

::shot{name="menu-comfort" alt="設定メニューの「快適さ」タブ"}

- **ひどい場所では眠れなくする**をオフにすると、どこでも眠れます。ひどい場所では代わりに悪夢を見ます。
- **悪夢**をオフにすると、快適さが低い夜も通常の夜になりますが、休息はつきません。
- **快適さの評価**をオフにすると、快適さは常に0になります。悪夢も眠れないベッドもなくなり、休息がつくのは[MVP](./player-statistics.md#mvp)だけです。

::options{section="comfort"}

::options{section="personal" only="showComfortTooltip"}

### 重み

重みには負の値も正の値も使えます。重みが0のカテゴリは何も変えません。

::options{section="comfort.weights"}

## ブロックの追加

各カテゴリはブロックタグなので、データパックでゲーム本体や他のMODのブロックを追加できます。

| カテゴリー       | タグ                                  |
|------------------|---------------------------------------|
| 照明             | `midnightthoughts:comfort_lighting`   |
| カーペット       | `midnightthoughts:comfort_carpet`     |
| 家具             | `midnightthoughts:comfort_furniture`  |
| 装飾             | `midnightthoughts:comfort_decoration` |
| 壁と屋根         | `midnightthoughts:comfort_structure`  |
| 不気味な装飾     | `midnightthoughts:comfort_macabre`    |
| 敵対的なブロック | `midnightthoughts:comfort_hostile`    |
| 暗い石           | `midnightthoughts:comfort_dark`       |

フォルダー名はMinecraftのバージョンによって異なります。

::::tabs{sync="version"}
:::tab{label="1.21.1"}
```
data/midnightthoughts/tags/block/comfort_furniture.json
```
:::

:::tab{label="1.20.1"}
```
data/midnightthoughts/tags/blocks/comfort_furniture.json
```
:::
::::

```json
{
  "replace": false,
  "values": [
    "minecraft:composter",
    { "id": "examplemod:oak_chair", "required": false }
  ]
}
```

- `"replace": false`ではブロックが既定の一覧に追加されます。`true`では一覧が置き換わります。
- `"required": false`を付けた項目は、そのMODが入っていなければ読み飛ばされます。付けないと、タグ全体が読み込めなくなります。

オペレーターは[`/midnightthoughts comfort`](./commands.md#快適さ)コマンドで結果をゲーム内で確認できます。

## ブロック一覧

::::tabs
:::tab{label="照明"}
::blocks{category="lighting"}
:::

:::tab{label="カーペット"}
::blocks{category="carpet"}
:::

:::tab{label="家具"}
::blocks{category="furniture"}
:::

:::tab{label="装飾"}
::blocks{category="decoration"}
:::

:::tab{label="壁と屋根"}
::blocks{category="structure"}
:::

:::tab{label="不気味な装飾"}
::blocks{category="macabre"}
:::

:::tab{label="敵対的なブロック"}
::blocks{category="hostile"}
:::

:::tab{label="暗い石"}
::blocks{category="dark"}
:::
::::
