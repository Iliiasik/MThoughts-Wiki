[KubeJS](https://modrinth.com/mod/kubejs)を入れると、サーバースクリプトで睡眠に反応したり、休息を付与したり、快適さを変えたりできます。

| Minecraft | KubeJSに対応したローダー |
|-----------|--------------------------|
| 1.20.1    | Forge, Fabric            |
| 1.21.1    | NeoForge                 |

すべてサーバー側のイベントなので、スクリプトは`kubejs/server_scripts/`に置きます。

## 関数

関数はグローバルオブジェクト`MidnightThoughts`にあります。

| 関数                             | 戻り値    | 内容                                            |
|----------------------------------|-----------|-------------------------------------------------|
| `grantWellRested(player, level)` |           | レベル1〜5の[休息](./well-rested.md)を付与      |
| `grantMvp(player)`               |           | MVP版を付与する                                 |
| `clearWellRested(player)`        |           | 効果を取り除く                                  |
| `hasWellRested(player)`          | `boolean` | 効果が有効かどうか                              |
| `getLevel(player)`               | `int`     | 効果のレベル。なければ`0`                       |
| `getComfort(player)`             | `int`     | プレイヤーの周囲の[快適さ](./comfort-system.md) |

```js
ItemEvents.rightClicked('minecraft:clock', event => {
    const player = event.player
    player.tell('Comfort: ' + MidnightThoughts.getComfort(player))
    player.tell('Well Rested: ' + MidnightThoughts.getLevel(player))
})
```

## イベント

イベントは`MidnightThoughtsEvents`グループにあります。

| イベント              | 発生するとき                                                                 | メソッド                                                                 |
|-----------------------|------------------------------------------------------------------------------|--------------------------------------------------------------------------|
| `comfortCalculated`   | 快適さが測定された                                                           | `getPlayer()`, `getLevel()`, `setLevel(level)`                           |
| `sleepBlocked`        | 快適さが足りず、その場所で眠れない                                           | `getPlayer()`, `getComfortLevel()`, `isBlocked()`, `setBlocked(blocked)` |
| `nightmare`           | プレイヤーが眠って悪夢を見ている                                             | `getPlayer()`, `getComfortLevel()`                                       |
| `wellRestedApplied`   | 睡眠後、コマンド、スクリプトのいずれかで休息が付与された                     | `getPlayer()`, `getLevel()`, `isMvp()`, `getDurationTicks()`             |
| `wellRestedExpired`   | 休息が切れた、または取り除かれた。新しい夜の効果で置き換わる場合は発生しない | `getPlayer()`                                                            |
| `mvpDetermined`       | MVPが選ばれた                                                                | `getMvp()`                                                               |
| `recordBroken`        | 個人記録が更新された                                                         | `getPlayer()`, `getStat()`, `getValue()`                                 |
| `achievementUnlocked` | 自作実績を獲得した                                                           | `getPlayer()`, `getId()`                                                 |
| `nightCompleted`      | プレイヤーの夜が終わり、報酬がすべて渡された                                 | `getPlayer()`と[夜の結果](#夜の結果)                                     |

### 快適さの変更

`comfortCalculated`で設定したレベルは、休息のレベル、悪夢、睡眠の禁止のすべてに使われます。

```js
MidnightThoughtsEvents.comfortCalculated(event => {
    const player = event.getPlayer()
    if (!player.level.isOverworld()) {
        event.setLevel(-5)
    }
})
```

結果はプレイヤーとベッドの組ごとに5秒間保持されるため、イベントは毎ティックは発生しません。

快適さのツールチップと`/midnightthoughts comfort`は、スクリプトが変更する前のレベルを表示します。

### ひどい場所で眠れるようにする

```js
MidnightThoughtsEvents.sleepBlocked(event => {
    if (event.getPlayer().isCreative()) {
        event.setBlocked(false)
    }
})
```

### MVPを発表する

```js
MidnightThoughtsEvents.mvpDetermined(event => {
    const mvp = event.getMvp()
    mvp.server.tell(mvp.username + ' is the MVP of the night')
})
```

### 夜の結果

`nightCompleted`には結果ごとのメソッドがあります。

| メソッド               | 値                                         |
|------------------------|--------------------------------------------|
| `getBlocksDestroyed()` | 採掘したブロック                           |
| `getDistanceWalked()`  | センチメートル単位の距離                   |
| `getMobsKilled()`      | 倒したモブ                                 |
| `getDeaths()`          | 死亡回数                                   |
| `getJumps()`           | ジャンプ回数                               |
| `getDamageDealt()`     | 与えたダメージ。体力1ポイントの10分の1単位 |
| `getComfort()`         | その夜の快適さ                             |
| `getWellRestedLevel()` | 付与された休息のレベル。なければ`0`        |
| `isMvp()`              | プレイヤーがMVPかどうか                    |
| `isNightmare()`        | プレイヤーが悪夢を見たかどうか             |
| `getExperience()`      | 一日の経験値                               |

```js
MidnightThoughtsEvents.nightCompleted(event => {
    if (event.isNightmare()) {
        event.getPlayer().potionEffects.add('minecraft:weakness', 20 * 60)
    }
})
```

`recordBroken`の統計は`distance`、`blocks`、`mobs`のいずれかで、距離はここでもセンチメートルです。
