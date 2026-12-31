安装 [KubeJS](https://modrinth.com/mod/kubejs) 后，服务器脚本可以响应睡觉、给予充分休息并修改舒适度。

| Minecraft | 支持 KubeJS 的加载器 |
|-----------|----------------------|
| 1.20.1    | Forge, Fabric        |
| 1.21.1    | NeoForge             |

所有事件都是服务器事件，因此脚本放在 `kubejs/server_scripts/` 中。

## 函数

函数位于全局对象 `MidnightThoughts` 中。

| 函数                             | 返回值    | 作用                                         |
|----------------------------------|-----------|----------------------------------------------|
| `grantWellRested(player, level)` |           | 给予 1 到 5 级的[充分休息](./well-rested.md) |
| `grantMvp(player)`               |           | 给予 MVP 版本                                |
| `clearWellRested(player)`        |           | 移除效果                                     |
| `hasWellRested(player)`          | `boolean` | 效果是否生效                                 |
| `getLevel(player)`               | `int`     | 效果的等级，没有则为 `0`                     |
| `getComfort(player)`             | `int`     | 玩家周围的[舒适度](./comfort-system.md)      |

```js
ItemEvents.rightClicked('minecraft:clock', event => {
    const player = event.player
    player.tell('Comfort: ' + MidnightThoughts.getComfort(player))
    player.tell('Well Rested: ' + MidnightThoughts.getLevel(player))
})
```

## 事件

事件位于 `MidnightThoughtsEvents` 组中。

| 事件                  | 触发时机                                         | 方法                                                                     |
|-----------------------|--------------------------------------------------|--------------------------------------------------------------------------|
| `comfortCalculated`   | 测量了舒适度                                     | `getPlayer()`, `getLevel()`, `setLevel(level)`                           |
| `sleepBlocked`        | 某个地方太不舒适，无法睡觉                       | `getPlayer()`, `getComfortLevel()`, `isBlocked()`, `setBlocked(blocked)` |
| `nightmare`           | 玩家睡着并做了噩梦                               | `getPlayer()`, `getComfortLevel()`                                       |
| `wellRestedApplied`   | 睡觉后、通过命令或脚本给予了充分休息             | `getPlayer()`, `getLevel()`, `isMvp()`, `getDurationTicks()`             |
| `wellRestedExpired`   | 充分休息结束或被移除。新的夜晚替换效果时不会触发 | `getPlayer()`                                                            |
| `mvpDetermined`       | 选出了 MVP                                       | `getMvp()`                                                               |
| `recordBroken`        | 打破了个人纪录                                   | `getPlayer()`, `getStat()`, `getValue()`                                 |
| `achievementUnlocked` | 获得了自定义成就                                 | `getPlayer()`, `getId()`                                                 |
| `nightCompleted`      | 玩家的夜晚结束，所有奖励已发放                   | `getPlayer()` 和[当晚的结果](#当晚的结果)                                |

### 修改舒适度

在 `comfortCalculated` 中设置的等级用于所有地方：充分休息的等级、噩梦和禁止睡觉。

```js
MidnightThoughtsEvents.comfortCalculated(event => {
    const player = event.getPlayer()
    if (!player.level.isOverworld()) {
        event.setLevel(-5)
    }
})
```

每位玩家与每张床的结果会保留 5 秒，因此事件不会每刻都触发。

舒适度提示和 `/midnightthoughts comfort` 显示的是脚本修改之前的等级。

### 允许在糟糕的地方睡觉

```js
MidnightThoughtsEvents.sleepBlocked(event => {
    if (event.getPlayer().isCreative()) {
        event.setBlocked(false)
    }
})
```

### 宣布 MVP

```js
MidnightThoughtsEvents.mvpDetermined(event => {
    const mvp = event.getMvp()
    mvp.server.tell(mvp.username + ' is the MVP of the night')
})
```

### 当晚的结果

`nightCompleted` 为每项结果提供一个方法。

| 方法                   | 数值                                 |
|------------------------|--------------------------------------|
| `getBlocksDestroyed()` | 挖掘的方块                           |
| `getDistanceWalked()`  | 以厘米为单位的距离                   |
| `getMobsKilled()`      | 击杀的生物                           |
| `getDeaths()`          | 死亡次数                             |
| `getJumps()`           | 跳跃次数                             |
| `getDamageDealt()`     | 造成的伤害，以十分之一点生命值为单位 |
| `getComfort()`         | 当晚的舒适度                         |
| `getWellRestedLevel()` | 获得的充分休息等级，没有则为 `0`     |
| `isMvp()`              | 玩家是否为 MVP                       |
| `isNightmare()`        | 玩家是否做了噩梦                     |
| `getExperience()`      | 每日经验                             |

```js
MidnightThoughtsEvents.nightCompleted(event => {
    if (event.isNightmare()) {
        event.getPlayer().potionEffects.add('minecraft:weakness', 20 * 60)
    }
})
```

在 `recordBroken` 中，统计项是 `distance`、`blocks` 或 `mobs`，距离同样以厘米计。
