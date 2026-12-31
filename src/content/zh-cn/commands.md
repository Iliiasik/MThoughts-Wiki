所有命令都以 `/midnightthoughts` 开头，需要 2 级权限。单人游戏中需要开启作弊。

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

这些命令也能在服务器控制台、命令方块和数据包函数中使用。此时 `comfort` 和 `wellrested info` 需要填写玩家名。

## 重新加载

| 命令                                    | 重新读取的内容                                                |
|-----------------------------------------|---------------------------------------------------------------|
| `/midnightthoughts reload config`       | [配置文件](./config.md)                                       |
| `/midnightthoughts reload achievements` | [自定义成就](./custom-achievements.md)                        |
| `/midnightthoughts reload content`      | [自定义幻灯片](./custom-facts.md)，缺少的幻灯片文件会重新创建 |
| `/midnightthoughts reload all`          | 以上全部。不带参数的 `reload` 效果相同                        |

新数据会立即发送给所有玩家。

## 重新生成配置

`/midnightthoughts config recreate` 用默认值写入新配置，并发送给所有玩家。

旧文件会改名为 `midnightthoughts.json.backup`，并替换更早的备份。如果无法改名，命令不会改动任何内容。

## 舒适度

`/midnightthoughts comfort` 显示玩家周围的[舒适度](./comfort-system.md)。如果玩家正躺在床上，则检测床的周围。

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

实心圆表示找到了该类别。类别按[权重](./comfort-system.md#权重)的正负分组。权重为 0 的列在“Changes nothing”下面。

## 充分休息

| 命令                                                   | 作用                                         |
|--------------------------------------------------------|----------------------------------------------|
| `/midnightthoughts wellrested grant <players> <level>` | 给予 1 到 5 级的[充分休息](./well-rested.md) |
| `/midnightthoughts wellrested clear <players>`         | 移除效果                                     |
| `/midnightthoughts wellrested info [player]`           | 显示等级、阶段和剩余时间                     |

`<players>` 可以填写玩家名或 `@a` 之类的选择器。如果配置中关闭了充分休息，`grant` 不会生效，并会给出说明。

```text no-copy
[Midnight Thoughts] Well Rested: Steve
  Level: 5
  Phase: 2 / 3
  Time left: 6:41 (8020 ticks)
  Duration: 15:00 (18000 ticks)
```

对于 MVP，等级显示为 `MVP`。
