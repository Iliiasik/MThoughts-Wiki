玩家躺在床上时，覆盖层会遮住屏幕。上面有一幅图像、一行称为幻灯片的文字，以及显示幻灯片剩余时间的细条。背后的世界会变暗，准星会隐藏。

::shot{name="overlay-night" alt="带有满月、行星和幻灯片的睡眠覆盖层"}

## 普通夜晚

图像是当前月相的月亮。

:::sprites
::sprite{name="moon_phases/full_moon" label="满月"}
::sprite{name="moon_phases/waning_gibbous" label="亏凸月"}
::sprite{name="moon_phases/last_quarter" label="下弦月"}
::sprite{name="moon_phases/waning_crescent" label="残月"}
::sprite{name="moon_phases/new_moon" label="新月"}
::sprite{name="moon_phases/waxing_crescent" label="娥眉月"}
::sprite{name="moon_phases/first_quarter" label="上弦月"}
::sprite{name="moon_phases/waxing_gibbous" label="盈凸月"}
:::

星尘在文字后面飘动，会避开月亮和幻灯片。远处的行星和恒星时隐时现，越大的越少见，移动也越慢。

## 噩梦

在[舒适度](./comfort-system.md#舒适度的影响)低的地方，夜晚会变成噩梦。头骨取代月亮，屏幕边缘泛起跳动的红光，幻灯片来自专门的类别。此时不显示星尘和太空物体。

::shot{name="overlay-nightmare" alt="噩梦期间带有头骨和红光的睡眠覆盖层"}

## 幻灯片

普通夜晚里，每张幻灯片的类别是随机的。

| 类别   | 概率 |
|--------|------|
| 知识   | 40%  |
| 传说   | 30%  |
| 超现实 | 30%  |

在此之前，每张幻灯片都有 5% 的概率来自稀有的“特殊”类别。

一张幻灯片在所属类别显示过一半之前不会重复，噩梦则为三分之一。

幻灯片以游戏语言显示，见[语言](./languages.md)。服务器可以添加自己的幻灯片，见[自定义幻灯片](./custom-facts.md)。

### 显示时间

文字越长，显示越久，范围由[选项](#选项)中的最短时间和最长时间决定：

- 最短的十分之一幻灯片使用最短时间
- 最长的十分之一使用最长时间
- 其余的介于两者之间

上一张幻灯片完全淡出后，下一张才会淡入。屏幕放不下的文字会缩小。

## 聊天和消息

覆盖层显示时，聊天会隐藏，也不响应鼠标。标题和动作栏文字同样会隐藏。玩家起床后全部恢复。

关于睡觉玩家的原版消息由服务器隐藏，见[服务器指南](./for-servers.md#原版睡眠消息)。

## 选项

这些选项在配置菜单的“睡眠覆盖层”标签页中，旁边有实时预览。

::shot{name="menu-sleep-overlay" alt="带有两个预览的配置菜单“睡眠覆盖层”标签页"}

::options{section="sleepOverlay"}
