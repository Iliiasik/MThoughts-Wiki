Custom slides join the built-in ones on the [sleep overlay](./sleep-overlay.md). They are written in the editor or directly in the files. A server sends its slides to every player.

## Editor

The editor is in the [config menu](./config.md#config-menu), under Editor and Slides. Each slide has a text, a weight, a language and a category.

::shot{name="menu-slides" alt="Slide editor in the config menu"}

The same slide in the game:

::shot{name="overlay-custom-slide" alt="A custom slide on the sleep overlay"}

## Mixing with built-in slides

When a category has custom slides, each slide of that category is custom or built-in with equal chance. A category without custom slides always uses the built-in ones.

With **Custom slides replace built-in** ON, only the custom slides of such a category are shown.

Every language has its own slides. A player whose language has no custom slides sees the built-in ones.

## Options

::options{section="sleepOverlay" only="userContentReplaces specialSlideChance"}

## Files

On the first launch the mod creates a folder for each of the 13 [languages](./languages.md), with one file per category:

```text no-copy
config/midnightthoughts/dreams/
├── en_us/
│   ├── facts.json
│   ├── lore.json
│   ├── nightmares.json
│   ├── special.json
│   └── surreal.json
├── de_de/
└── ...
```

| Category   | File              | When it is shown           |
|------------|-------------------|----------------------------|
| Facts      | `facts.json`      | On ordinary nights         |
| Lore       | `lore.json`       | On ordinary nights         |
| Surreal    | `surreal.json`    | On ordinary nights         |
| Special    | `special.json`    | On ordinary nights, rarely |
| Nightmares | `nightmares.json` | During nightmares          |

A file is a list of slides:

```json
{
  "entries": [
    { "text": "The moon has never seen your ceiling." },
    { "text": "A rare slide.", "rarity": 0.2 }
  ]
}
```

| In the editor | In the file | Values                                                                                                                               |
|---------------|-------------|--------------------------------------------------------------------------------------------------------------------------------------|
| Slide text    | `text`      | Up to 300 characters. Color and formatting codes are removed                                                                         |
| Weight        | `rarity`    | 0.01 to 1.0. How often the slide is chosen compared to others in its category: `0.5` is half as often. Without it the value is `1.0` |

Changes in the files are applied with `/midnightthoughts reload content`.

## Limits

| Limit                                               | What happens beyond it                                                                                                        |
|-----------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------|
| 300 characters per slide                            | The slide is skipped. The log shows how many were skipped and in which file                                                   |
| 512 KB for all custom slides                        | The rest is not sent to players. The log shows the language and category where the limit was reached                          |
| 1 MB for slides, achievements and settings together | The slide and achievement editors are closed. The files keep working, and the other settings can still be changed in the menu |

A file with broken JSON is skipped and reported in the log. The other files are loaded.
