Comfort is a score for the place where the player sleeps. When the player goes to bed, the mod scans the blocks within 5 blocks of the head of the bed and adds up the score. It decides three things:

- the level of [Well Rested](./well-rested.md) in the morning
- whether the night brings a nightmare
- [whether the player can sleep there at all](#blocked-sleep)

Comfort is measured once, when the player lies down, and stays the same for the whole night.

## Checking a bed

Sneaking while looking at a bed opens the comfort tooltip.

::comfort-tooltip{found="lighting carpet furniture structure"}

::comfort-tooltip{found="macabre"}

The tooltip shows:

- the level as five pips
- every category that raises comfort, dimmed if it is missing
- the categories that lower comfort, if there are any near the bed
- the result: calm sleep, nightmares or a blocked bed

## Categories

Blocks belong to eight categories. Each category found near the bed adds its weight once, so a room with one lantern has the same comfort as a room with twenty.

| Category       | Blocks                                             | Weight |
|----------------|----------------------------------------------------|--------|
| Lighting       | Torches, lanterns, candles and other light sources | +1     |
| Carpets        | Carpets in every color, moss carpet                | +1     |
| Furniture      | Bookshelves, chests, workstations, cauldrons       | +1     |
| Decoration     | Flower pots with and without plants                | +1     |
| Walls and roof | Glass, doors, trapdoors                            | +1     |
| Macabre decor  | Skulls, bone blocks, cobwebs, wither roses         | -1     |
| Hostile blocks | Spawners, soul sand, netherrack                    | -1     |
| Dark stone     | Deepslate, obsidian, sculk                         | -1     |

With these weights comfort ranges from -3 to +5. All blocks of every category are in the [block lists](#block-lists).

## What comfort changes

| Comfort      | Night                                              |
|--------------|----------------------------------------------------|
| 1 to 5       | Ordinary night, then Well Rested of the same level |
| 0            | Ordinary night without Well Rested                 |
| -1           | Nightmare                                          |
| -2 and lower | The player cannot sleep                            |

If the weights push comfort above 5, Well Rested still stops at level 5.

### Blocked sleep

When sleep is refused, the player sees the message "You cannot sleep in such a dreadful place...". The comfort tooltip warns about it in advance:

::comfort-tooltip{found="macabre hostile"}

Sleep is checked before nightmares, so a place that reaches both limits only refuses sleep.

## Options

The options are on the Comfort tab of the config menu.

::shot{name="menu-comfort" alt="Comfort tab of the config menu"}

- With **Block sleep in awful places** OFF, the player can sleep anywhere, and the worst places give a nightmare instead.
- With **Nightmares** OFF, a night at low comfort is an ordinary one without Well Rested.
- With **Comfort scoring** OFF, comfort is always 0. There are no nightmares and no blocked beds, and only the [MVP](./player-statistics.md#mvp) receives Well Rested.

::options{section="comfort"}

::options{section="personal" only="showComfortTooltip"}

### Weights

A weight can be negative or positive. A category with weight 0 changes nothing.

::options{section="comfort.weights"}

## Adding blocks

Each category is a block tag, so a data pack can add blocks from the game or from other mods.

| Category       | Tag                                   |
|----------------|---------------------------------------|
| Lighting       | `midnightthoughts:comfort_lighting`   |
| Carpets        | `midnightthoughts:comfort_carpet`     |
| Furniture      | `midnightthoughts:comfort_furniture`  |
| Decoration     | `midnightthoughts:comfort_decoration` |
| Walls and roof | `midnightthoughts:comfort_structure`  |
| Macabre decor  | `midnightthoughts:comfort_macabre`    |
| Hostile blocks | `midnightthoughts:comfort_hostile`    |
| Dark stone     | `midnightthoughts:comfort_dark`       |

The folder name depends on the Minecraft version:

::::tabs{sync="version"}
:::tab{label="1.21.1"}
```
data/midnightthoughts/tags/block/comfort_furniture.json
```
:::

:::tab{label="1.20.1"}
```
data/midnightthoughts/tags/blocks/comfort_furniture.json
```
:::
::::

```json
{
  "replace": false,
  "values": [
    "minecraft:composter",
    { "id": "examplemod:oak_chair", "required": false }
  ]
}
```

- With `"replace": false` the blocks are added to the default list. With `true` they replace it.
- An entry with `"required": false` is skipped when its mod is not installed. Without it the whole tag fails to load.

The command [`/midnightthoughts comfort`](./commands.md#comfort) shows operators the result in the game.

## Block lists

::::tabs
:::tab{label="Lighting"}
::blocks{category="lighting"}
:::

:::tab{label="Carpets"}
::blocks{category="carpet"}
:::

:::tab{label="Furniture"}
::blocks{category="furniture"}
:::

:::tab{label="Decoration"}
::blocks{category="decoration"}
:::

:::tab{label="Walls and roof"}
::blocks{category="structure"}
:::

:::tab{label="Macabre"}
::blocks{category="macabre"}
:::

:::tab{label="Hostile"}
::blocks{category="hostile"}
:::

:::tab{label="Dark"}
::blocks{category="dark"}
:::
::::
