在舒适的地方过夜后，玩家醒来时会获得充分休息。它提高移动速度、伤害、攻击速度、挖掘速度和最大生命值，并缓慢恢复生命值。

效果等级等于玩家躺下时测得的[舒适度](./comfort-system.md)，从 1 到 5。[MVP](./player-statistics.md#mvp) 无论舒适度如何都获得 5 级，并有单独的 21 分钟时长。

效果开始时生命值是满的。切换维度或离开服务器再回来时效果会保留，死亡时移除。

## 阶段

效果依次经过三个等长的阶段，每个阶段都会减弱。生命恢复不受阶段影响，使用默认值时最大生命值也不受影响。

::well-rested-levels

## 新的夜晚

每个新的夜晚都会替换正在生效的效果，即使新等级更低。拥有 5 级的玩家在舒适度为 1 的地方睡觉，醒来后是 1 级。

舒适度为 0 或更低的夜晚过后，正在生效的效果保持不变。

## HUD

HUD 用数字显示等级，用带有阶段分隔标记的条显示剩余时间。MVP 有单独的图标。

它位于左下角、右下角或饥饿值上方。在饥饿值上方时，气泡会上移让出位置。有两种样式：

::well-rested-hud

## 生命恢复

效果每 5 秒恢复玩家最大生命值的一部分：

```text no-copy
health = maximum health × regeneration bonus × 0.5
```

5 级时玩家的最大生命值为 30，生命恢复加成为 0.05，因此每次恢复 0.75 点生命值。

## 选项

::options{section="wellRested"}

::options{section="ui" only="wellRestedHudPosition wellRestedHudStyle hideWellRestedHud"}

## 配置中的等级

等级可以在[配置菜单](./config.md#配置菜单)的“编辑器”和“充分休息”中编辑，也可以在文件的 `wellRested` 部分编辑，从 `level1` 到 `level5`。

::shot{name="menu-well-rested" alt="配置菜单中的充分休息编辑器"}

| 编辑器中          | 文件中的名称      | 取值                                |
|-------------------|-------------------|-------------------------------------|
| 持续时间（分钟）  | `durationMinutes` | 1 到 1440，整个效果的时长           |
| 生命恢复加成（%） | `regenBonus`      | 0.0 到 1.0，见[生命恢复](#生命恢复) |
| 属性              | `attributes`      | [属性加成](#属性)列表               |
| 效果              | `effects`         | [药水效果](#药水效果)列表           |

修改配置后，正在生效的效果会立即使用新的时长和生命恢复。新的属性和药水效果从下一阶段开始生效。

### 属性

编辑器会按名称和 ID 提示属性：

::shot{name="menu-attribute-list" alt="充分休息编辑器中的属性提示"}

```json
{
  "id": "minecraft:generic.movement_speed",
  "operation": "add_multiplied_base",
  "phase1": 0.25,
  "phase2": 0.15,
  "phase3": 0.08
}
```

- `id` 可以是游戏中的任何属性，包括其他模组的属性。
- `operation` 决定数值的应用方式。
- `phase1`、`phase2` 和 `phase3` 分别是三个阶段的数值。

如果同一属性在列表中出现两次，使用第一项。

| 文件中的名称           | 编辑器中     | 作用                                                             | 取值            |
|------------------------|--------------|------------------------------------------------------------------|-----------------|
| `add_value`            | 固定加成     | 直接加上这个数。攻击伤害设为 `1.5` 时，每次攻击多造成 1.5 点伤害 | -10000 到 10000 |
| `add_multiplied_base`  | 基础值百分比 | 加上基础值的一部分。移动速度设为 `0.25` 时，玩家快 25%           | -100 到 100     |
| `add_multiplied_total` | 总值百分比   | 在所有其他修饰之后再乘以数值。`0.1` 会让结果增加 10%             | -100 到 100     |

1.20.1 的名称 `addition`、`multiply_base` 和 `multiply_total` 在所有版本中都可用。

属性 ID 取决于 Minecraft 版本：

::::tabs{sync="version"}
:::tab{label="1.21.1"}

| 属性       | ID                                   |
|------------|--------------------------------------|
| 移动速度   | `minecraft:generic.movement_speed`   |
| 攻击伤害   | `minecraft:generic.attack_damage`    |
| 攻击速度   | `minecraft:generic.attack_speed`     |
| 挖掘速度   | `minecraft:player.block_break_speed` |
| 最大生命值 | `minecraft:generic.max_health`       |

:::

:::tab{label="1.20.1"}

| 属性       | ID                                 |
|------------|------------------------------------|
| 移动速度   | `minecraft:generic.movement_speed` |
| 攻击伤害   | `minecraft:generic.attack_damage`  |
| 攻击速度   | `minecraft:generic.attack_speed`   |
| 最大生命值 | `minecraft:generic.max_health`     |

Minecraft 1.20.1 没有挖掘速度属性，因此默认等级不会改变挖掘速度。
:::
::::

空列表 `[]` 表示没有加成。缺少 `attributes` 键时，该等级会恢复默认列表。

### 药水效果

```json
{
  "id": "minecraft:night_vision",
  "phase1": 0,
  "phase2": 0,
  "phase3": -1
}
```

数字是药水效果的等级：`0` 是 I 级，`1` 是 II 级，最高到 `255`。`-1` 表示该阶段没有效果，所以这个例子在前两个阶段给予夜视。

药水效果只显示图标，没有粒子，并与充分休息一起结束。默认等级没有药水效果。

:::note{type="warning"}
列表中的药水效果按类型移除。如果玩家还喝了同种效果的药水，它会与充分休息一起结束。
:::

ID 未知的属性或药水效果，例如来自未安装的模组，会留在文件中并被跳过。日志只提示一次。

## 命令和脚本

管理员可以用 [`/midnightthoughts wellrested`](./commands.md#充分休息) 给予、移除和查看效果。[KubeJS](./kubejs.md) 脚本和使用 [Java API](./java-api.md) 的模组可以对它作出响应。
