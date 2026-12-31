## ローダー

| Minecraft | ローダー         | KubeJSの対応  |
|-----------|------------------|---------------|
| 1.20.1    | Forge, Fabric    | Forge, Fabric |
| 1.21.1    | NeoForge, Fabric | NeoForge      |
| 26.1.2    | NeoForge, Fabric | NeoForge      |

MODはクライアントとサーバーの両方に、同じバージョンで必要です。

## 連携

| MOD                                                                 | 追加される内容                                      |
|---------------------------------------------------------------------|-----------------------------------------------------|
| [MCA Reborn](https://modrinth.com/mod/minecraft-comes-alive-reborn) | [サマリーカード](./summary-screen.md#連携)のMCAの頭 |
| [Serene Seasons](https://modrinth.com/mod/serene-seasons)           | 時計のツールチップに季節                            |
| [Ecliptic Seasons](https://modrinth.com/mod/ecliptic-seasons)       | 時計のツールチップに節気                            |
| [KubeJS](./kubejs.md)                                               | スクリプト用の関数とイベント                        |
| [Mod Menu](https://modrinth.com/mod/modmenu)                        | Fabricで設定メニューを開く                          |

どれも必須ではありません。

## 睡眠MOD

睡眠MODは、バニラの朝かそれより後にプレイヤーを起こすものならMidnight Thoughtsと一緒に使えます。それより早く起こすMODでも、サマリーと報酬はバニラの朝に届きます。

| MOD                         | 一緒に使ったときの動作                                                 |
|-----------------------------|------------------------------------------------------------------------|
| Better Days, Seamless Sleep | プレイヤーがベッドにいる間に夜が進む。サマリーは起き上がったときに届く |
| Sleep Tight                 | 互換性あり                                                             |

オーバーレイ、サマリー、休息には、プレイヤーがベッドで寝ていることが必要です。投票やコマンドで夜を飛ばしても発動しません。

## ディメンション

他のMODのディメンションでも、そのディメンションが許可していれば眠れます。サマリーが届く時刻は変わることがあります。[その他のディメンション](./summary-screen.md#その他のディメンション)を参照してください。

## 他のMODのコンテンツ

- ブロックはデータパックで[快適さ](./comfort-system.md#ブロックの追加)に追加できます。
- 属性とポーション効果は設定で[休息のレベル](./well-rested.md#設定でのレベル)に追加できます。
