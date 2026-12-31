すべてのコマンドは`/midnightthoughts`で始まり、権限レベル2が必要です。シングルプレイではチートを有効にする必要があります。

```text no-copy
/midnightthoughts
├── reload [config | achievements | content | all]
├── config recreate
├── comfort [player]
└── wellrested
    ├── grant <players> <level>
    ├── clear <players>
    └── info [player]
```

コマンドはサーバーコンソール、コマンドブロック、データパックの関数でも使えます。その場合、`comfort`と`wellrested info`にはプレイヤー名が必要です。

## 再読み込み

| コマンド                                | 読み直す内容                                                              |
|-----------------------------------------|---------------------------------------------------------------------------|
| `/midnightthoughts reload config`       | [設定ファイル](./config.md)                                               |
| `/midnightthoughts reload achievements` | [自作実績](./custom-achievements.md)                                      |
| `/midnightthoughts reload content`      | [自作スライド](./custom-facts.md)。足りないスライドファイルは作り直される |
| `/midnightthoughts reload all`          | 上のすべて。引数なしの`reload`も同じ動作                                  |

新しいデータはすぐに全プレイヤーへ送られます。

## 設定ファイルの作り直し

`/midnightthoughts config recreate`は既定値で新しい設定ファイルを書き出し、全プレイヤーへ送ります。

古いファイルは`midnightthoughts.json.backup`に名前が変わり、以前のバックアップを置き換えます。名前を変更できない場合、コマンドは何も変えません。

## 快適さ

`/midnightthoughts comfort`はプレイヤーの周囲の[快適さ](./comfort-system.md)を表示します。ベッドに入っている場合はベッドの周囲を調べます。

```text no-copy
[Midnight Thoughts] Comfort Report: Steve
  Scan radius: 5
  Adds comfort
    ● Lighting +1
    ● Carpets +1
    ○ Furniture -
    ● Decoration +1
    ○ Walls and roof -
  Takes comfort away
    ○ Macabre decor -
    ● Hostile blocks -1
    ○ Dark stone -
  Total comfort: +2
  Nightmares: no (triggers at ≤ -1)
  Sleep blocked: no (triggers at ≤ -2)
```

塗りつぶした丸は、そのカテゴリが見つかったことを示します。カテゴリは[重み](./comfort-system.md#重み)の符号で分けられます。重みが0のものは「Changes nothing」に並びます。

## 休息

| コマンド                                               | 内容                                       |
|--------------------------------------------------------|--------------------------------------------|
| `/midnightthoughts wellrested grant <players> <level>` | レベル1〜5の[休息](./well-rested.md)を付与 |
| `/midnightthoughts wellrested clear <players>`         | 効果を取り除く                             |
| `/midnightthoughts wellrested info [player]`           | レベル、段階、残り時間を表示               |

`<players>`にはプレイヤー名と`@a`などのセレクターを使えます。設定で休息がオフのとき、`grant`は何もせず、その旨を表示します。

```text no-copy
[Midnight Thoughts] Well Rested: Steve
  Level: 5
  Phase: 2 / 3
  Time left: 6:41 (8020 ticks)
  Duration: 15:00 (18000 ticks)
```

MVPの場合、レベルは`MVP`と表示されます。
