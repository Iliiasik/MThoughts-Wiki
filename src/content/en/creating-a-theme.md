A [theme](./themes.md) is a folder of textures and a few lines of code. It is added to the mod through a pull request to the [GitHub repository](https://github.com/Iliiasik/MThoughts).

The summary card has two layouts: a book, as in Classic and Magic, and a panel, as in Vanilla and Tech. A new theme uses one of them.

## Textures

The textures are in `assets/midnightthoughts/textures/gui`, in a folder named after the theme:

::::tabs
:::tab{label="Classic"}
::theme-textures{theme="classic"}
:::

:::tab{label="Tech"}
::theme-textures{theme="tech"}
:::
::::

The files of a theme and their sizes in pixels:

| Texture                                      | Size           | Layout                                                         |
|----------------------------------------------|----------------|----------------------------------------------------------------|
| `frame.png`                                  | 260×200        | Both                                                           |
| `info.png`                                   | 220×160        | Both                                                           |
| `clock.png`                                  | 42×42 or 64×42 | The first size for the book, the second for the panel          |
| `achievement_badge.png`                      | 24×24          | Both                                                           |
| `button_left.png`, `button_right.png`        | 16×16          | Both                                                           |
| `tooltip.png`                                | 16×16          | Both. The 2 pixel border keeps its size, the middle stretches  |
| `comfort_achieved.png`, `comfort_locked.png` | 7×7            | Both                                                           |
| `sleeping_hud.png`                           | 26×16          | Both                                                           |
| `underline.png`                              | 32×1           | Book                                                           |
| `badge.png`                                  | 14×14          | Panel. The 2 pixel border keeps its size, the middle stretches |
| `days.png`                                   | 64×14          | Panel                                                          |
| `stats_table.png`                            | 138×98         | Panel                                                          |

## Code

The theme is registered in four places:

| Place                           | What is added                             |
|---------------------------------|-------------------------------------------|
| `MidnightThoughtsConfig.THEMES` | The id of the theme                       |
| `ThemeColors`                   | The text color, with or without a shadow  |
| `SummaryLayout.View`            | The id, if the theme uses the book layout |
| Language files                  | The name shown in the config menu         |

The name has the key `midnightthoughts.theme.<id>`.

## Resource packs

A resource pack can replace the textures of an existing theme. The files keep their names and sizes, and the text color stays the same.
