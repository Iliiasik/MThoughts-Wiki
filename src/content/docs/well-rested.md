After a night in a comfortable place the player wakes up with Well Rested. It raises speed, damage, attack speed, mining speed and maximum health, and slowly restores health.

The level of the effect equals the [comfort](./comfort-system.md) measured when the player lay down, from 1 to 5. The [MVP](./player-statistics.md#mvp) receives level 5 at any comfort, with its own length of 21 minutes.

The effect starts with full health. It stays when the player changes dimension or leaves the server and comes back, and it is removed on death.

## Phases

The effect goes through three phases of equal length and gets weaker with each one. Regeneration does not depend on the phase, and neither does maximum health with the default values.

::well-rested-levels

## A new night

Each new night replaces the running effect, even when the new level is lower. A player with level 5 who sleeps in a place with comfort 1 wakes up with level 1.

After a night with comfort 0 or lower the running effect stays as it was.

## HUD

The HUD shows the level as a numeral and the remaining time as a bar with marks between the phases. The MVP has a separate icon.

It sits in the bottom left corner, in the bottom right corner or above the hunger bar, where the air bubbles move up to make room for it. There are two styles:

::well-rested-hud

## Regeneration

Every 5 seconds the effect restores a share of the player's maximum health:

```text no-copy
health = maximum health × regeneration bonus × 0.5
```

At level 5 the player has 30 maximum health and the regeneration bonus is 0.05, so each step restores 0.75 health.

## Options

::options{section="wellRested"}

::options{section="ui" only="wellRestedHudPosition wellRestedHudStyle hideWellRestedHud"}

## Levels in the config

Levels are edited in the [config menu](./config.md#config-menu), under Editor and Well Rested, or in the `wellRested` section of the file as `level1` to `level5`.

::shot{name="menu-well-rested" alt="Well Rested editor in the config menu"}

| In the editor           | In the file       | Values                                        |
|-------------------------|-------------------|-----------------------------------------------|
| Duration in minutes     | `durationMinutes` | 1 to 1440, the length of the whole effect     |
| Regeneration bonus in % | `regenBonus`      | 0.0 to 1.0, see [regeneration](#regeneration) |
| Attributes              | `attributes`      | A list of [attribute bonuses](#attributes)    |
| Effects                 | `effects`         | A list of [potion effects](#potion-effects)   |

After a change in the config a running effect uses the new length and regeneration at once. The new attributes and potion effects start from its next phase.

### Attributes

The editor suggests attributes by name and id:

::shot{name="menu-attribute-list" alt="Attribute suggestions in the Well Rested editor"}

```json
{
  "id": "minecraft:generic.movement_speed",
  "operation": "add_multiplied_base",
  "phase1": 0.25,
  "phase2": 0.15,
  "phase3": 0.08
}
```

- `id` can be any attribute in the game, including attributes from other mods.
- `operation` sets how the value is applied.
- `phase1`, `phase2` and `phase3` hold the value for each phase.

If an attribute is in the list twice, the first entry is used.

| In the file            | In the editor    | What it does                                                                          | Values          |
|------------------------|------------------|---------------------------------------------------------------------------------------|-----------------|
| `add_value`            | Flat bonus       | Adds the number. `1.5` for attack damage adds 1.5 damage to every hit                 | -10000 to 10000 |
| `add_multiplied_base`  | % of base value  | Adds a share of the base value. `0.25` for movement speed makes the player 25% faster | -100 to 100     |
| `add_multiplied_total` | % of total value | Multiplies the value after all other modifiers. `0.1` makes the result 10% bigger     | -100 to 100     |

The 1.20.1 names `addition`, `multiply_base` and `multiply_total` work on every version.

Attribute ids depend on the Minecraft version:

::::tabs{sync="version"}
:::tab{label="1.21.1"}

| Attribute      | Id                                   |
|----------------|--------------------------------------|
| Movement speed | `minecraft:generic.movement_speed`   |
| Attack damage  | `minecraft:generic.attack_damage`    |
| Attack speed   | `minecraft:generic.attack_speed`     |
| Mining speed   | `minecraft:player.block_break_speed` |
| Maximum health | `minecraft:generic.max_health`       |

:::

:::tab{label="1.20.1"}

| Attribute      | Id                                 |
|----------------|------------------------------------|
| Movement speed | `minecraft:generic.movement_speed` |
| Attack damage  | `minecraft:generic.attack_damage`  |
| Attack speed   | `minecraft:generic.attack_speed`   |
| Maximum health | `minecraft:generic.max_health`     |

Minecraft 1.20.1 has no attribute for mining speed, so the default levels do not change it.
:::
::::

An empty list `[]` means no bonuses. When the `attributes` key is missing, the level gets its default list back.

### Potion effects

```json
{
  "id": "minecraft:night_vision",
  "phase1": 0,
  "phase2": 0,
  "phase3": -1
}
```

The numbers are potion effect levels: `0` is level I, `1` is level II, up to `255`. `-1` means no effect in that phase, so this example gives Night Vision for the first two phases.

Potion effects show their icon but no particles, and they end together with Well Rested. The default levels have none.

:::note{type="warning"}
A potion effect from the list is removed by its type. If the player also drank a potion of the same effect, the potion ends together with Well Rested.
:::

An attribute or a potion effect with an unknown id, for example from a mod that is not installed, stays in the file and is skipped. The log names it once.

## Commands and scripts

Operators grant, remove and inspect the effect with [`/midnightthoughts wellrested`](./commands.md#well-rested). [KubeJS](./kubejs.md) scripts and mods that use the [Java API](./java-api.md) can react to it.
