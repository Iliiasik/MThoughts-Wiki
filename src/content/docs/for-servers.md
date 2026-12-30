## Installation

The mod is installed on the server and on every client, in the same version. A client without the mod or with another version is refused when it connects, and the message names the version the server runs.

## Who gets the morning rewards

The mod follows the vanilla `playersSleepingPercentage` game rule. When it is below 100, part of the players can skip the night for everyone.

The [summary](./summary-screen.md), [Well Rested](./well-rested.md) and the [experience](./player-statistics.md#experience-for-the-day) go only to the players who slept. Storms, other dimensions and sleep mods can move the moment they arrive, see [when the summary arrives](./summary-screen.md#when-the-summary-arrives).

## Sleeping players HUD

While at least one player in the Overworld is asleep, a small plate shows how many of them are in bed. Spectators are not counted. Its look follows the [theme](./themes.md):

::sleeping-players-hud

The plate sits in the top left corner or in the top right one, below the effect icons. It is hidden on the `F3` screen, and on `F1` together with the rest of the interface.

## Phantoms

In vanilla, skipping the night resets the phantom timer only for the players who slept, so those who stayed awake can meet phantoms on the next night.

**Reset phantom timer for non-sleepers** resets the timer for every player in the dimension except spectators.

## Vanilla sleep messages

**Hide vanilla sleep messages** stops the messages about the number of sleeping players and about skipping the night. The sleeping players HUD shows the same information.

## Changing settings

Operators with permission level 2 change the settings of the server in the [config menu](./config.md#config-menu), without access to its files. The new values are saved on the server and sent to all players at once.

The file `config/midnightthoughts/midnightthoughts.json` can also be edited by hand and applied with `/midnightthoughts reload config`.

Players use the settings of the server. Only the [personal settings](./config.md#server-and-personal-settings) come from their own files.

## Server options

::shot{name="menu-server" alt="Server behaviour tab of the config menu"}

::options{section="server"}

::options{section="ui" only="hideSleepingPlayersHud sleepingPlayersHudPosition"}

## Load

Comfort is scanned when a player goes to bed and when a player looks at a bed with the comfort tooltip. The result for a sleeping player is kept for 5 seconds.

The cost grows with **Comfort scan radius**: 5 blocks check up to 1331 blocks, 8 blocks up to 4913.

Parts that are switched off do no work:

- Without the overlay no slides are sent to players.
- With hidden HUDs there are no regular updates for them.
- Without the summary, the MVP and the experience no statistics are counted.
