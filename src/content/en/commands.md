All commands start with `/midnightthoughts` and need permission level 2. In single player cheats have to be on.

```text no-copy
/midnightthoughts
├── reload [config | achievements | content | all]
├── config recreate
├── comfort [player]
└── wellrested
    ├── grant <players> <level>
    ├── clear <players>
    └── info [player]
```

The commands also work in the server console, command blocks and data pack functions, where `comfort` and `wellrested info` need a player name.

## Reload

| Command                                 | What it reads again                                                       |
|-----------------------------------------|---------------------------------------------------------------------------|
| `/midnightthoughts reload config`       | The [config](./config.md)                                                 |
| `/midnightthoughts reload achievements` | [Custom achievements](./custom-achievements.md)                           |
| `/midnightthoughts reload content`      | [Custom slides](./custom-facts.md). Missing slide files are created again |
| `/midnightthoughts reload all`          | All of the above. `reload` without an argument does the same              |

The new data is sent to all players at once.

## Config recreate

`/midnightthoughts config recreate` writes a new config with the default values and sends it to all players.

The old file is renamed to `midnightthoughts.json.backup`, and an older backup is replaced. If the old file cannot be renamed, the command changes nothing.

## Comfort

`/midnightthoughts comfort` shows the [comfort](./comfort-system.md) around the player, or around the bed if the player is lying in one.

```text no-copy
[Midnight Thoughts] Comfort Report: Steve
  Scan radius: 5
  Adds comfort
    ● Lighting +1
    ● Carpets +1
    ○ Furniture -
    ● Decoration +1
    ○ Walls and roof -
  Takes comfort away
    ○ Macabre decor -
    ● Hostile blocks -1
    ○ Dark stone -
  Total comfort: +2
  Nightmares: no (triggers at ≤ -1)
  Sleep blocked: no (triggers at ≤ -2)
```

A filled circle means the category was found. Categories are grouped by the sign of their [weight](./comfort-system.md#weights). Those with weight 0 are listed under "Changes nothing".

## Well Rested

| Command                                                | What it does                                          |
|--------------------------------------------------------|-------------------------------------------------------|
| `/midnightthoughts wellrested grant <players> <level>` | Gives [Well Rested](./well-rested.md) of level 1 to 5 |
| `/midnightthoughts wellrested clear <players>`         | Removes the effect                                    |
| `/midnightthoughts wellrested info [player]`           | Shows the level, the phase and the time left          |

`<players>` accepts names and selectors such as `@a`. When Well Rested is switched off in the config, `grant` does nothing and says so.

```text no-copy
[Midnight Thoughts] Well Rested: Steve
  Level: 5
  Phase: 2 / 3
  Time left: 6:41 (8020 ticks)
  Duration: 15:00 (18000 ticks)
```

For the MVP the level is shown as `MVP`.
