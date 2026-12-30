In the morning every player who slept through the night sees the summary: one card for each of those players, with what they did since their last sleep.

::summary-card

The card above works like the one in the game. The arrows switch between two players, and the head, the clock and the achievements have tooltips.

## The card

| Part         | What it shows                                                                                              |
|--------------|------------------------------------------------------------------------------------------------------------|
| Headline     | Whose card it is, and whether this player became the MVP                                                   |
| Head         | The player's head. Its tooltip lists the rewards of the night, and a player without rewards has no tooltip |
| Day          | The day of the world                                                                                       |
| Clock        | Its tooltip shows the moon phase of the night and the season from [season mods](#integrations)             |
| Statistics   | The six [statistics](./player-statistics.md). The numbers count up when the card opens                     |
| Achievements | Up to three achievements of the night. The tooltip has the name and the description                        |

The MVP comes first, then the player's own card, then everyone else.

The look of the card depends on the [theme](./themes.md).

## Controls

| Action        | Mouse              | Keyboard                            |
|---------------|--------------------|-------------------------------------|
| Previous card | Left arrow button  | Strafe Left, `A` by default         |
| Next card     | Right arrow button | Strafe Right, `D` by default        |
| Close         |                    | Inventory, `E` by default, or `Esc` |

The summary does not pause the game. If the chat or another screen is open in the morning, the summary waits until it is closed.

## When the summary arrives

The summary is given to players who slept until their night was over. Well Rested, the experience and the MVP come at the same moment.

### Overworld

The summary arrives when both are true:

- it is morning in the Overworld
- every player who slept has left the bed

With vanilla sleep this happens when everyone wakes up. Better Days, Seamless Sleep and similar mods let the night pass while players stay in bed, so with them the summary waits until those players get up.

Morning is the time when the game itself wakes players up. Two cases move it:

- A thunderstorm counts as night. After waking up in a storm, the summary comes when the storm ends.
- With the daylight cycle switched off, morning comes when the time is set to day.

### Sleeping during a thunderstorm

In a thunderstorm the player can sleep during the day too.

| What happens                                 | Summary                  |
|----------------------------------------------|--------------------------|
| The storm is skipped by sleeping             | Yes, when everyone is up |
| The player stays in bed until the storm ends | Yes, when the storm ends |
| The player gets up during the storm          | No                       |

### Leaving the bed early

A player who leaves the bed before morning gets no summary and no rewards. The reason does not matter: getting up, a broken bed, damage, death or a teleport all count.

If the player lies down again and sleeps until morning, everything is given as usual.

### Other dimensions

| Dimension                                         | When the summary arrives                                                                                                  |
|---------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------|
| With frozen time, for example the Twilight Forest | Right after the dimension wakes the player up, without waiting for the Overworld morning                                  |
| With the same time as the Overworld               | Together with the Overworld morning. If the dimension wakes players up earlier, they get their own summary at that moment |

Players in a dimension with frozen time never delay the summary for the Overworld. Players who wake up together share one summary and one MVP.

## Integrations

All of these mods are optional.

| Mod                                                                 | What it adds                                                                                 |
|---------------------------------------------------------------------|----------------------------------------------------------------------------------------------|
| [MCA Reborn](https://modrinth.com/mod/minecraft-comes-alive-reborn) | Players who use their MCA look get their MCA head on the card                                |
| [Serene Seasons](https://modrinth.com/mod/serene-seasons)           | The season and its day in the clock tooltip. In tropical biomes the tropical season is shown |
| [Ecliptic Seasons](https://modrinth.com/mod/ecliptic-seasons)       | The solar term and its day in the clock tooltip                                              |

With both season mods installed, Serene Seasons is shown first. The season comes from the season mod itself, so right after waking up it can still show the previous day for a moment.

::shot{name="menu-integrations" alt="Integrations tab of the config menu"}

## Options

::options{section="ui" only="showSummary"}

::options{section="personal" only="summaryScale"}

::options{section="integrations"}

### Summary size

**Summary size** is a personal setting, so each player picks their own, on servers too.

| In the menu | In the file | Size                                                    |
|-------------|-------------|---------------------------------------------------------|
| Auto        | `0`         | The largest size that fits the screen                   |
| 1x          | `1`         | Follows the GUI Scale of the game, like vanilla screens |
| 2x to 4x    | `2` to `4`  | Twice, three and four times larger than 1x              |

When the chosen size does not fit the screen, the largest one that fits is used.
