自作実績は、前回の睡眠からの[統計](./player-statistics.md)が条件を満たすと朝に獲得できます。[サマリーカード](./summary-screen.md#カード)に表示され、プレイヤーごとにワールドで一度だけ獲得できます。

## エディター

エディターは[設定メニュー](./config.md#設定メニュー)の「エディター」の「実績」にあります。名前と説明は言語ごとに書けます。

::shot{name="menu-achievements" alt="設定メニューの実績エディター"}

## ファイル

実績は`config/midnightthoughts/achievements.json`に保存されます。ファイルの変更は`/midnightthoughts reload achievements`で反映され、読み込んだ数も表示されます。

```json
{
  "achievements": [
    {
      "id": "quiet_day",
      "name": {
        "en_us": "Quiet day",
        "de_de": "Ruhiger Tag"
      },
      "tooltip": "No deaths and no more than 10 mobs killed",
      "conditions": {
        "deathsEq": 0,
        "mobsKilledMax": 10
      }
    }
  ]
}
```

| 項目         | 値                            | 意味                       |
|--------------|-------------------------------|----------------------------|
| `id`         | `a-z`、`0-9`、`_`。最大64文字 | 内部の名前。重複は不可     |
| `name`       | 最大48文字                    | サマリーカードに出る名前   |
| `tooltip`    | 最大160文字                   | 名前の下に出る説明。省略可 |
| `conditions` | 下記を参照                    | プレイヤーがすること       |

`name`と`tooltip`には、全言語共通の文章か、言語コードごとの文章の一覧を書きます。一覧にない言語では`en_us`が使われます。

## 条件

実績の条件は、すべて同じ日に満たす必要があります。条件のない実績は最初の夜に獲得できます。

どの統計にも3つの条件があり、名前の末尾で比べ方が決まります。

- `Eq`はちょうどその数
- `Min`はその数以上
- `Max`はその数以下

| 統計             | 条件                                                            |
|------------------|-----------------------------------------------------------------|
| 死亡回数         | `deathsEq`, `deathsMin`, `deathsMax`                            |
| 倒したモブ       | `mobsKilledEq`, `mobsKilledMin`, `mobsKilledMax`                |
| 採掘したブロック | `blocksDestroyedEq`, `blocksDestroyedMin`, `blocksDestroyedMax` |
| 移動距離         | `distanceWalkedEq`, `distanceWalkedMin`, `distanceWalkedMax`    |
| ジャンプ回数     | `jumpsEq`, `jumpsMin`, `jumpsMax`                               |
| 与えたダメージ   | `damageDealtEq`, `damageDealtMin`, `damageDealtMax`             |

値は0から1000000000までです。

:::note{type="warning" title="距離とダメージの単位"}
距離とダメージの単位はバニラの統計と同じです。距離はセンチメートルなので、1000ブロックは`100000`です。ダメージは体力1ポイントの10分の1なので、50ダメージは`500`です。
:::

## 無効な実績

次の場合、実績は読み飛ばされ、理由がログに書かれます。

- IDが正しくない
- 名前が空
- 文章が長すぎる
- 最小値が最大値より大きい

2つの実績のIDが同じ場合は、最初のものが残ります。
