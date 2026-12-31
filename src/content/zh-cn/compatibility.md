## 加载器

| Minecraft | 加载器           | KubeJS 支持   |
|-----------|------------------|---------------|
| 1.20.1    | Forge, Fabric    | Forge, Fabric |
| 1.21.1    | NeoForge, Fabric | NeoForge      |
| 26.1.2    | NeoForge, Fabric | NeoForge      |

客户端和服务器都需要安装模组，且版本必须相同。

## 联动

| 模组                                                                | 增加的内容                                        |
|---------------------------------------------------------------------|---------------------------------------------------|
| [MCA Reborn](https://modrinth.com/mod/minecraft-comes-alive-reborn) | [总结卡片](./summary-screen.md#联动)上的 MCA 头像 |
| [Serene Seasons](https://modrinth.com/mod/serene-seasons)           | 时钟提示中的季节                                  |
| [Ecliptic Seasons](https://modrinth.com/mod/ecliptic-seasons)       | 时钟提示中的节气                                  |
| [KubeJS](./kubejs.md)                                               | 供脚本使用的函数和事件                            |
| [Mod Menu](https://modrinth.com/mod/modmenu)                        | 在 Fabric 上打开配置菜单                          |

这些模组都不是必需的。

## 睡眠模组

只要睡眠模组在原版的早晨或更晚叫醒玩家，就能与 Midnight Thoughts 一起使用。如果叫醒得更早，总结和奖励仍会在原版的早晨到来。

| 模组                        | 一起使用时的表现                           |
|-----------------------------|--------------------------------------------|
| Better Days, Seamless Sleep | 玩家躺在床上时夜晚照常流逝，起床后收到总结 |
| Sleep Tight                 | 兼容                                       |

覆盖层、总结和充分休息都要求玩家躺在床上。用投票或命令跳过夜晚不会触发它们。

## 维度

只要维度本身允许，就可以在其他模组的维度中睡觉。那里收到总结的时间可能不同，见[其他维度](./summary-screen.md#其他维度)。

## 其他模组的内容

- 方块通过数据包加入[舒适度](./comfort-system.md#添加方块)。
- 属性和药水效果通过配置加入[充分休息的等级](./well-rested.md#配置中的等级)。
