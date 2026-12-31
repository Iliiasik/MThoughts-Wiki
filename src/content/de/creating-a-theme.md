Ein [Design](./themes.md) besteht aus einem Ordner mit Texturen und ein paar Zeilen Code. In die Mod kommt es über einen Pull Request an das [GitHub-Repository](https://github.com/Iliiasik/MThoughts).

Die Übersichtskarte hat zwei Layouts: ein Buch wie in „Klassisch“ und „Magie“ und eine Tafel wie in „Vanilla“ und „Technik“. Ein neues Design verwendet eines davon.

## Texturen

Die Texturen liegen in `assets/midnightthoughts/textures/gui`, in einem Ordner mit dem Namen des Designs:

::::tabs
:::tab{label="Klassisch"}
::theme-textures{theme="classic"}
:::

:::tab{label="Technik"}
::theme-textures{theme="tech"}
:::
::::

Die Dateien eines Designs und ihre Größen in Pixeln:

| Textur                                       | Größe            | Layout                                                                    |
|----------------------------------------------|------------------|---------------------------------------------------------------------------|
| `frame.png`                                  | 260×200          | Beide                                                                     |
| `info.png`                                   | 220×160          | Beide                                                                     |
| `clock.png`                                  | 42×42 oder 64×42 | Die erste Größe für das Buch, die zweite für die Tafel                    |
| `achievement_badge.png`                      | 24×24            | Beide                                                                     |
| `button_left.png`, `button_right.png`        | 16×16            | Beide                                                                     |
| `tooltip.png`                                | 16×16            | Beide. Der Rand von 2 Pixeln behält seine Größe, die Mitte wird gestreckt |
| `comfort_achieved.png`, `comfort_locked.png` | 7×7              | Beide                                                                     |
| `sleeping_hud.png`                           | 26×16            | Beide                                                                     |
| `underline.png`                              | 32×1             | Buch                                                                      |
| `badge.png`                                  | 14×14            | Tafel. Der Rand von 2 Pixeln behält seine Größe, die Mitte wird gestreckt |
| `days.png`                                   | 64×14            | Tafel                                                                     |
| `stats_table.png`                            | 138×98           | Tafel                                                                     |

## Code

Das Design wird an vier Stellen eingetragen:

| Stelle                          | Was dazukommt                                     |
|---------------------------------|---------------------------------------------------|
| `MidnightThoughtsConfig.THEMES` | Die ID des Designs                                |
| `ThemeColors`                   | Die Textfarbe, mit oder ohne Schatten             |
| `SummaryLayout.View`            | Die ID, wenn das Design das Buch-Layout verwendet |
| Sprachdateien                   | Der Name für das Konfigurationsmenü               |

Der Name hat den Schlüssel `midnightthoughts.theme.<id>`.

## Ressourcenpakete

Ein Ressourcenpaket kann die Texturen eines vorhandenen Designs ersetzen. Die Dateien behalten Namen und Größe, die Textfarbe bleibt gleich.
