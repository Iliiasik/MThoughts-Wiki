## Cargadores

| Minecraft | Cargadores       | Compatibilidad con KubeJS |
|-----------|------------------|---------------------------|
| 1.20.1    | Forge, Fabric    | Forge, Fabric             |
| 1.21.1    | NeoForge, Fabric | NeoForge                  |
| 26.1.2    | NeoForge, Fabric | NeoForge                  |

El mod hace falta en el cliente y en el servidor, en la misma versión.

## Integraciones

| Mod                                                                 | Qué añade                                                                       |
|---------------------------------------------------------------------|---------------------------------------------------------------------------------|
| [MCA Reborn](https://modrinth.com/mod/minecraft-comes-alive-reborn) | La cabeza de MCA en la [tarjeta del resumen](./summary-screen.md#integraciones) |
| [Serene Seasons](https://modrinth.com/mod/serene-seasons)           | La estación en el cuadro del reloj                                              |
| [Ecliptic Seasons](https://modrinth.com/mod/ecliptic-seasons)       | El periodo solar en el cuadro del reloj                                         |
| [KubeJS](./kubejs.md)                                               | Funciones y eventos para scripts                                                |
| [Mod Menu](https://modrinth.com/mod/modmenu)                        | Abre el menú de configuración en Fabric                                         |

Todos son opcionales.

## Mods de sueño

Un mod de sueño funciona con Midnight Thoughts si despierta a los jugadores en la mañana vanilla o después. Si los despierta antes, el resumen y las recompensas llegan igualmente en la mañana vanilla.

| Mod                         | Cómo funcionan juntos                                                                       |
|-----------------------------|---------------------------------------------------------------------------------------------|
| Better Days, Seamless Sleep | La noche pasa mientras los jugadores siguen en la cama. El resumen llega cuando se levantan |
| Sleep Tight                 | Compatible                                                                                  |

La superposición, el resumen y el Descanso necesitan que los jugadores estén acostados en una cama. Saltarse la noche con una votación o un comando no los activa.

## Dimensiones

Se puede dormir en dimensiones de otros mods siempre que la dimensión lo permita. El resumen puede llegar allí en otro momento, consulta [otras dimensiones](./summary-screen.md#otras-dimensiones).

## Contenido de otros mods

- Los bloques se añaden a la [comodidad](./comfort-system.md#añadir-bloques) con un paquete de datos.
- Los atributos y los efectos de poción se añaden a los [niveles de Descanso](./well-rested.md#niveles-en-la-configuración) en la configuración.
