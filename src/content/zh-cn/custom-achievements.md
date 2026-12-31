自上次睡觉以来的[统计](./player-statistics.md)满足条件时，自定义成就会在早上颁发，并显示在[总结卡片](./summary-screen.md#卡片)上。每位玩家在每个世界中只能获得一次。

## 编辑器

编辑器位于[配置菜单](./config.md#配置菜单)的“编辑器”和“成就”中。名称和描述可以按语言分别填写。

::shot{name="menu-achievements" alt="配置菜单中的成就编辑器"}

## 文件

成就保存在 `config/midnightthoughts/achievements.json` 中。文件的更改用 `/midnightthoughts reload achievements` 应用，命令还会显示加载了多少个成就。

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

| 字段         | 取值                                | 含义                     |
|--------------|-------------------------------------|--------------------------|
| `id`         | `a-z`、`0-9` 和 `_`，最多 64 个字符 | 内部名称，不能重复       |
| `name`       | 最多 48 个字符                      | 总结卡片上的名称         |
| `tooltip`    | 最多 160 个字符                     | 名称下方的描述，可以省略 |
| `conditions` | 见下文                              | 玩家需要做到的事         |

`name` 和 `tooltip` 可以是所有语言共用的一段文字，也可以是按语言代码列出的多段文字。列表中没有的语言使用 `en_us`。

## 条件

一个成就的所有条件必须在同一天内满足。没有条件的成就会在第一晚颁发。

每项统计有三个条件，名称的结尾决定比较方式：

- `Eq` 表示恰好等于
- `Min` 表示至少
- `Max` 表示至多

| 统计项     | 条件                                                            |
|------------|-----------------------------------------------------------------|
| 死亡次数   | `deathsEq`, `deathsMin`, `deathsMax`                            |
| 击杀的生物 | `mobsKilledEq`, `mobsKilledMin`, `mobsKilledMax`                |
| 挖掘的方块 | `blocksDestroyedEq`, `blocksDestroyedMin`, `blocksDestroyedMax` |
| 移动距离   | `distanceWalkedEq`, `distanceWalkedMin`, `distanceWalkedMax`    |
| 跳跃次数   | `jumpsEq`, `jumpsMin`, `jumpsMax`                               |
| 造成的伤害 | `damageDealtEq`, `damageDealtMin`, `damageDealtMax`             |

取值范围是 0 到 1000000000。

:::note{type="warning" title="距离和伤害的单位"}
距离和伤害使用原版统计的单位。距离以厘米计，所以 1000 格是 `100000`。伤害以十分之一点生命值计，所以 50 点伤害是 `500`。
:::

## 无效的成就

成就出现以下情况时会被跳过，原因会写入日志：

- ID 不正确
- 名称为空
- 文字过长
- 最小值大于最大值

两个成就的 ID 相同时，保留第一个。
