舒适度是对玩家睡觉地点的评分。玩家躺下时，模组会扫描床头周围 5 格内的方块并累加分数。分数决定三件事：

- 早上获得的[充分休息](./well-rested.md)等级
- 夜里会不会做噩梦
- [能不能在这里睡觉](#禁止睡觉)

舒适度只在玩家躺下时测量一次，整晚不再变化。

## 查看床铺

潜行时看向床铺，会显示舒适度提示。

::comfort-tooltip{found="lighting carpet furniture structure"}

::comfort-tooltip{found="macabre"}

提示中包含：

- 用五个格子表示的等级
- 所有提高舒适度的类别，缺少的会变暗
- 降低舒适度的类别，仅在床边有这类方块时显示
- 结果：安稳入睡、噩梦或无法睡觉

## 类别

方块分为八个类别。床边找到的每个类别只计一次权重，所以挂一盏灯笼的房间和挂二十盏的房间一样舒适。

| 类别       | 方块                         | 权重 |
|------------|------------------------------|------|
| 照明       | 火把、灯笼、蜡烛等光源       | +1   |
| 地毯       | 各种颜色的地毯、覆地苔藓     | +1   |
| 家具       | 书架、箱子、工作方块、炼药锅 | +1   |
| 装饰       | 花盆，有没有植物都算         | +1   |
| 墙壁和屋顶 | 玻璃、门、活板门             | +1   |
| 阴森装饰   | 头颅、骨块、蜘蛛网、凋灵玫瑰 | -1   |
| 敌对方块   | 刷怪笼、灵魂沙、下界岩       | -1   |
| 深色石头   | 深板岩、黑曜石、幽匿方块     | -1   |

按这些权重，舒适度的范围是 -3 到 +5。每个类别的全部方块见[方块列表](#方块列表)。

## 舒适度的影响

| 舒适度    | 夜晚                               |
|-----------|------------------------------------|
| 1 到 5    | 普通夜晚，早上获得同等级的充分休息 |
| 0         | 普通夜晚，没有充分休息             |
| -1        | 噩梦                               |
| -2 及以下 | 玩家无法睡觉                       |

即使权重让舒适度超过 5，充分休息也停在 5 级。

### 禁止睡觉

无法睡觉时，玩家会看到“你无法在如此可怕的地方入睡……”。舒适度提示会提前告知：

::comfort-tooltip{found="macabre hostile"}

这项检查先于噩梦，所以同时满足两个条件的地方只会禁止睡觉。

## 选项

这些选项在配置菜单的“舒适度”标签页中。

::shot{name="menu-comfort" alt="配置菜单的“舒适度”标签页"}

- 关闭**在糟糕的地方禁止睡觉**后，玩家可以在任何地方睡觉，最糟糕的地方则会带来噩梦。
- 关闭**噩梦**后，舒适度低的夜晚与普通夜晚相同，但没有充分休息。
- 关闭**舒适度评分**后，舒适度始终为 0。不会有噩梦，也不会禁止睡觉，只有 [MVP](./player-statistics.md#mvp) 能获得充分休息。

::options{section="comfort"}

::options{section="personal" only="showComfortTooltip"}

### 权重

权重可以是负数或正数。权重为 0 的类别不产生任何影响。

::options{section="comfort.weights"}

## 添加方块

每个类别都是一个方块标签，数据包可以加入原版或其他模组的方块。

| 类别       | 标签                                  |
|------------|---------------------------------------|
| 照明       | `midnightthoughts:comfort_lighting`   |
| 地毯       | `midnightthoughts:comfort_carpet`     |
| 家具       | `midnightthoughts:comfort_furniture`  |
| 装饰       | `midnightthoughts:comfort_decoration` |
| 墙壁和屋顶 | `midnightthoughts:comfort_structure`  |
| 阴森装饰   | `midnightthoughts:comfort_macabre`    |
| 敌对方块   | `midnightthoughts:comfort_hostile`    |
| 深色石头   | `midnightthoughts:comfort_dark`       |

文件夹名称取决于 Minecraft 版本：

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

- 设为 `"replace": false` 时，方块会加入默认列表。设为 `true` 时会替换整个列表。
- 带有 `"required": false` 的条目在对应模组未安装时会被跳过。不写这一项，整个标签都无法加载。

管理员可以用命令 [`/midnightthoughts comfort`](./commands.md#舒适度) 在游戏中查看结果。

## 方块列表

::::tabs
:::tab{label="照明"}
::blocks{category="lighting"}
:::

:::tab{label="地毯"}
::blocks{category="carpet"}
:::

:::tab{label="家具"}
::blocks{category="furniture"}
:::

:::tab{label="装饰"}
::blocks{category="decoration"}
:::

:::tab{label="墙壁和屋顶"}
::blocks{category="structure"}
:::

:::tab{label="阴森装饰"}
::blocks{category="macabre"}
:::

:::tab{label="敌对方块"}
::blocks{category="hostile"}
:::

:::tab{label="深色石头"}
::blocks{category="dark"}
:::
::::
