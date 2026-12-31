[主题](./themes.md)由一个纹理文件夹和几行代码组成，通过向 [GitHub 仓库](https://github.com/Iliiasik/MThoughts)提交拉取请求加入模组。

总结卡片有两种布局：“经典”和“魔法”使用书本布局，“原版”和“科技”使用面板布局。新主题从中选用一种。

## 纹理

纹理位于 `assets/midnightthoughts/textures/gui` 下以主题命名的文件夹中：

::::tabs
:::tab{label="经典"}
::theme-textures{theme="classic"}
:::

:::tab{label="科技"}
::theme-textures{theme="tech"}
:::
::::

主题的文件及其尺寸（像素）：

| 纹理                                         | 尺寸           | 布局                                     |
|----------------------------------------------|----------------|------------------------------------------|
| `frame.png`                                  | 260×200        | 两种                                     |
| `info.png`                                   | 220×160        | 两种                                     |
| `clock.png`                                  | 42×42 或 64×42 | 前者用于书本，后者用于面板               |
| `achievement_badge.png`                      | 24×24          | 两种                                     |
| `button_left.png`, `button_right.png`        | 16×16          | 两种                                     |
| `tooltip.png`                                | 16×16          | 两种。2 像素的边框保持大小，中间部分拉伸 |
| `comfort_achieved.png`, `comfort_locked.png` | 7×7            | 两种                                     |
| `sleeping_hud.png`                           | 26×16          | 两种                                     |
| `underline.png`                              | 32×1           | 书本                                     |
| `badge.png`                                  | 14×14          | 面板。2 像素的边框保持大小，中间部分拉伸 |
| `days.png`                                   | 64×14          | 面板                                     |
| `stats_table.png`                            | 138×98         | 面板                                     |

## 代码

主题需要在四个地方注册：

| 位置                            | 添加的内容                    |
|---------------------------------|-------------------------------|
| `MidnightThoughtsConfig.THEMES` | 主题的 ID                     |
| `ThemeColors`                   | 文字颜色，以及是否带阴影      |
| `SummaryLayout.View`            | 如果主题使用书本布局，填写 ID |
| 语言文件                        | 配置菜单中显示的名称          |

名称的键是 `midnightthoughts.theme.<id>`。

## 资源包

资源包可以替换现有主题的纹理。文件名和尺寸保持不变，文字颜色也不会改变。
