## Loaders

| Minecraft | Loaders          | KubeJS support |
|-----------|------------------|----------------|
| 1.20.1    | Forge, Fabric    | Forge, Fabric  |
| 1.21.1    | NeoForge, Fabric | NeoForge       |
| 26.1.2    | NeoForge, Fabric | NeoForge       |

The mod is required on both the client and the server, in the same version.

## Integrations

| Mod                                                                 | What it adds                                                         |
|---------------------------------------------------------------------|----------------------------------------------------------------------|
| [MCA Reborn](https://modrinth.com/mod/minecraft-comes-alive-reborn) | The MCA head on the [summary card](./summary-screen.md#integrations) |
| [Serene Seasons](https://modrinth.com/mod/serene-seasons)           | The season in the clock tooltip                                      |
| [Ecliptic Seasons](https://modrinth.com/mod/ecliptic-seasons)       | The solar term in the clock tooltip                                  |
| [KubeJS](./kubejs.md)                                               | Functions and events for scripts                                     |
| [Mod Menu](https://modrinth.com/mod/modmenu)                        | Opens the config menu on Fabric                                      |

All of them are optional.

## Sleep mods

A sleep mod works with Midnight Thoughts when it wakes players at the vanilla morning or later. With one that wakes them earlier, the summary and the rewards still come at the vanilla morning.

| Mod                         | How it works together                                                          |
|-----------------------------|--------------------------------------------------------------------------------|
| Better Days, Seamless Sleep | The night passes while players stay in bed. The summary comes when they get up |
| Sleep Tight                 | Compatible                                                                     |

The overlay, the summary and Well Rested need players to lie in a bed. Skipping the night by a vote or a command does not trigger them.

## Dimensions

Sleep in dimensions from other mods is supported wherever the dimension allows it. The summary can come at another time there, see [other dimensions](./summary-screen.md#other-dimensions).

## Content from other mods

- Blocks are added to [comfort](./comfort-system.md#adding-blocks) with a data pack.
- Attributes and potion effects are added to [Well Rested levels](./well-rested.md#levels-in-the-config) in the config.
