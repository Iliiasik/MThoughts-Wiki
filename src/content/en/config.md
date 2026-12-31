All settings are in one file, `config/midnightthoughts/midnightthoughts.json`, which is created on the first launch. The config menu changes the same file from inside the game.

Every option in this wiki is shown with its default value. The numbers below the value are its range.

## Config menu

| Loader          | Where it opens                                                                     |
|-----------------|------------------------------------------------------------------------------------|
| Forge, NeoForge | Mods, Midnight Thoughts, Config                                                    |
| Fabric          | [Mod Menu](https://modrinth.com/mod/modmenu), Midnight Thoughts, the config button |

::shot{name="menu-main" alt="Main page of the config menu"}

| Tab              | In the file    | What it contains                                                                                                                                                       |
|------------------|----------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Sleep overlay    | `sleepOverlay` | Image, background, slides and text of the [sleep overlay](./sleep-overlay.md), hiding the chat and messages                                                            |
| Interface        | `ui`           | [Theme](./themes.md), [summary screen](./summary-screen.md), [Well Rested HUD](./well-rested.md#hud) and [sleeping players HUD](./for-servers.md#sleeping-players-hud) |
| Scoring          | `scoring`      | [Points, MVP and experience](./player-statistics.md#points)                                                                                                            |
| Comfort          | `comfort`      | [Comfort](./comfort-system.md), nightmares, blocked sleep and weights                                                                                                  |
| Server behaviour | `server`       | [Phantoms and vanilla messages](./for-servers.md#server-options)                                                                                                       |
| Integrations     | `integrations` | [Season mods](./summary-screen.md#integrations)                                                                                                                        |
| Editor           |                | [Slides](./custom-facts.md), [achievements](./custom-achievements.md) and [Well Rested levels](./well-rested.md#levels-in-the-config)                                  |
| Personal         | `personal`     | Summary size and the comfort tooltip                                                                                                                                   |

Changes are written when Save is pressed, and leaving with unsaved changes opens a question. Reset returns one tab to its defaults. Reset all returns every setting and keeps the previous file as `midnightthoughts.json.backup` when the changes are saved.

### In the main menu and in a world

| Where the menu is open                                 | What can be changed                                                                                                               |
|--------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------|
| Main menu                                              | The player's own file                                                                                                             |
| Single player, or a world opened to LAN by this player | Everything. Changes apply to the running world at once                                                                            |
| Server, operator with permission level 2               | Everything. Server settings are saved on the server and sent to all players, personal settings are saved in the player's own file |
| Server, other players                                  | Personal settings. Server settings are read only                                                                                  |
| Server without the mod                                 | Personal settings                                                                                                                 |

If someone else changes the server settings while the menu is open, the menu offers to load the new values or keep editing.

## Server and personal settings

On a server the players use the server's settings for the overlay, the theme, the HUDs, comfort and everything else. The Personal tab is the exception: its settings always come from the player's own file.

::options{section="personal"}

## Interface options

::shot{name="menu-interface" alt="Interface tab of the config menu"}

::options{section="ui"}

The other options are on the pages of their features: [sleep overlay](./sleep-overlay.md#options), [Well Rested](./well-rested.md#options), [scoring](./player-statistics.md#options), [comfort](./comfort-system.md#options), [server](./for-servers.md#server-options) and [integrations](./summary-screen.md#options).

## File

::::tabs{sync="version"}
:::tab{label="1.21.1"}
```json file=src/data/config-1.21.1.json
```
:::

:::tab{label="1.20.1"}
```json file=src/data/config-1.20.1.json
```
:::
::::

The file stores some values differently from the menu:

| Value      | In the menu | In the file     |
|------------|-------------|-----------------|
| Switch     | ON, OFF     | `true`, `false` |
| Percent    | 40%         | `0.4`           |
| Slide time | 6 s         | `6000`          |

- `/midnightthoughts reload config` applies a file that was edited by hand, without a restart.
- `/midnightthoughts config recreate` writes a new file with the default values and keeps the old one as `midnightthoughts.json.backup`.

The menu saves over the whole file, so a manual change that was not reloaded is lost on the next save from the menu.

## Checks

The file is checked every time it is read, and each correction is written to the log.

| Problem                                               | Result                                                                       |
|-------------------------------------------------------|------------------------------------------------------------------------------|
| Number outside its range                              | Moved to the nearest allowed value                                           |
| **Longest slide time** below **Shortest slide time**  | Raised to the same value                                                     |
| Unknown name, for example a theme that does not exist | Reset to the default                                                         |
| Unknown attribute operation                           | Reset to a flat bonus, `add_value`                                           |
| Missing option or section                             | Added with the default value                                                 |
| Missing Well Rested level                             | Added with the default values                                                |
| Attribute or effect without an `id`                   | Removed                                                                      |
| File that is not valid JSON                           | Renamed to `midnightthoughts.json.broken`, and a new default file is created |

The config and the statistics are written to a temporary file first and then moved into place, so a crash during saving does not damage them.
