A custom achievement is given in the morning when the [statistics](./player-statistics.md) since the last sleep meet its conditions. It appears on the [summary card](./summary-screen.md#the-card). Each player receives it once per world.

## Editor

The editor is in the [config menu](./config.md#config-menu), under Editor and Achievements. The name and the description can be written for each language separately.

::shot{name="menu-achievements" alt="Achievement editor in the config menu"}

## File

Achievements are stored in `config/midnightthoughts/achievements.json`. Changes in the file are applied with `/midnightthoughts reload achievements`, which also shows how many were loaded.

```json
{
  "achievements": [
    {
      "id": "quiet_day",
      "name": {
        "en_us": "Quiet day",
        "de_de": "Ruhiger Tag"
      },
      "tooltip": "No deaths and no more than 10 mobs killed",
      "conditions": {
        "deathsEq": 0,
        "mobsKilledMax": 10
      }
    }
  ]
}
```

| Field        | Values                                    | Meaning                                     |
|--------------|-------------------------------------------|---------------------------------------------|
| `id`         | `a-z`, `0-9` and `_`, up to 64 characters | Internal name. It must be unique            |
| `name`       | up to 48 characters                       | Name on the summary card                    |
| `tooltip`    | up to 160 characters                      | Description under the name. Can be left out |
| `conditions` | see below                                 | What the player has to do                   |

`name` and `tooltip` are one text for all languages or a list of texts by language code. A language that is not on the list uses `en_us`.

## Conditions

All conditions of an achievement must be met on the same day. An achievement without conditions is given on the first night.

Every statistic has three conditions, and the ending of the name sets the comparison:

- `Eq` is exactly
- `Min` is at least
- `Max` is at most

| Statistic    | Conditions                                                      |
|--------------|-----------------------------------------------------------------|
| Deaths       | `deathsEq`, `deathsMin`, `deathsMax`                            |
| Mobs killed  | `mobsKilledEq`, `mobsKilledMin`, `mobsKilledMax`                |
| Blocks mined | `blocksDestroyedEq`, `blocksDestroyedMin`, `blocksDestroyedMax` |
| Distance     | `distanceWalkedEq`, `distanceWalkedMin`, `distanceWalkedMax`    |
| Jumps        | `jumpsEq`, `jumpsMin`, `jumpsMax`                               |
| Damage dealt | `damageDealtEq`, `damageDealtMin`, `damageDealtMax`             |

Values go from 0 to 1000000000.

:::note{type="warning" title="Units of distance and damage"}
Distance and damage use the units of vanilla statistics. Distance is in centimetres, so 1000 blocks are `100000`. Damage is in tenths of a health point, so 50 points of damage are `500`.
:::

## Invalid achievements

An achievement is skipped, and the log gives the reason, when it has:

- a wrong id
- an empty name
- a text that is too long
- a minimum above its maximum

When two achievements have the same id, the first one is kept.
