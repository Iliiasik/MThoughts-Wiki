The mod counts six statistics for every player and shows them on the [summary card](./summary-screen.md).

::summary-card

| Statistic | What is counted                                                                                                     |
|-----------|---------------------------------------------------------------------------------------------------------------------|
| Mined     | Blocks mined                                                                                                        |
| Walked    | Distance in blocks, on foot, swimming, flying, with an elytra, in boats and minecarts, on horses, pigs and striders |
| Killed    | Mobs killed                                                                                                         |
| Died      | Deaths                                                                                                              |
| Jumped    | Jumps                                                                                                               |
| Dealt     | Damage dealt                                                                                                        |

Each player has their own counter, which starts after the last night they slept through. When other players sleep and this one does not, it keeps running. Leaving the server and restarts do not reset it.

In a world that existed before the mod was installed, counting starts when the player first joins with the mod.

## Points

The statistics are turned into points. The MVP and the experience both use them.

| During the day             | Points |
|----------------------------|--------|
| Every 100 blocks travelled | +2     |
| Every block mined          | +3     |
| Every mob killed           | +15    |
| Every 10 jumps             | +1     |
| Every death                | -30    |

Only full hundreds of blocks and full tens of jumps count, and the score never goes below 0.

## MVP

The MVP is the player with the highest score among those who woke up together. They wake up with [Well Rested](./well-rested.md) level 5 at any comfort, for 21 minutes, and their card comes first on the summary screen.

The night has no MVP when:

- only one player slept
- nobody scored at least 10 points
- two or more players share the highest score

## Experience for the day

In the morning every player who slept receives experience for their own points, in single player too. Being the MVP does not change it. One point is worth 0.03 experience, and the fraction is dropped.

| During the day        | Points | Experience |
|-----------------------|--------|------------|
| 2000 blocks travelled | 40     | 1          |
| 20 mobs killed        | 300    | 9          |
| 500 blocks mined      | 1500   | 45         |
| 2000 blocks mined     | 6000   | 180        |

In packs with mob farms or tools that mine many blocks at once, one day can bring thousands of points. **Experience limit per sleep** caps what a single sleep can give.

## Records

The mod keeps three personal records: distance, blocks mined and mobs killed. Beating one gives an achievement on the summary card. The first night with the mod never gives a record.

## Options

The options are on the Scoring tab of the config menu.

::shot{name="menu-scoring" alt="Scoring tab of the config menu"}

- With **Daily summary screen** OFF, records and [custom achievements](./custom-achievements.md) are not counted.
- With the summary, the MVP and the experience all switched off, nothing is counted. When one of them is switched back on, counting starts from zero.

### Points per action

::options{section="scoring"}

### MVP of the night

::options{section="scoring.mvp"}

### Experience

::options{section="scoring.experience"}

## Storage

Counters, records and received achievements are stored per world, in `midnightthoughts_stats.json` in the world folder.
