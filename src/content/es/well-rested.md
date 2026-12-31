Tras una noche en un lugar cómodo, el jugador se despierta con Descanso. El efecto aumenta la velocidad, el daño, la velocidad de ataque, la velocidad de minado y la salud máxima, y recupera salud poco a poco.

El nivel del efecto es igual a la [comodidad](./comfort-system.md) medida al acostarse, de 1 a 5. El [MVP](./player-statistics.md#mvp) recibe el nivel 5 con cualquier comodidad, con su propia duración de 21 minutos.

El efecto empieza con la salud al máximo. Se mantiene al cambiar de dimensión y al salir del servidor y volver, y se pierde al morir.

## Fases

El efecto pasa por tres fases de igual duración y se debilita en cada una. La regeneración no depende de la fase, y la salud máxima tampoco con los valores predeterminados.

::well-rested-levels

## Una noche nueva

Cada noche nueva sustituye el efecto en curso, aunque el nivel nuevo sea menor. Un jugador con nivel 5 que duerme con comodidad 1 se despierta con nivel 1.

Después de una noche con comodidad 0 o menos, el efecto en curso sigue como estaba.

## HUD

El HUD muestra el nivel con una cifra y el tiempo restante con una barra que tiene marcas entre las fases. El MVP tiene un icono propio.

Se coloca en la esquina inferior izquierda, en la inferior derecha o encima de la barra de hambre, donde las burbujas de aire suben para dejarle sitio. Hay dos estilos:

::well-rested-hud

## Regeneración

Cada 5 segundos el efecto recupera una parte de la salud máxima del jugador:

```text no-copy
health = maximum health × regeneration bonus × 0.5
```

En el nivel 5 el jugador tiene 30 de salud máxima y la bonificación de regeneración es 0,05, así que cada paso recupera 0,75 de salud.

## Opciones

::options{section="wellRested"}

::options{section="ui" only="wellRestedHudPosition wellRestedHudStyle hideWellRestedHud"}

## Niveles en la configuración

Los niveles se editan en el [menú de configuración](./config.md#menú-de-configuración), en «Editor» y «Descanso», o en la sección `wellRested` del archivo, de `level1` a `level5`.

::shot{name="menu-well-rested" alt="Editor de Descanso en el menú de configuración"}

| En el editor                      | En el archivo     | Valores                                                |
|-----------------------------------|-------------------|--------------------------------------------------------|
| Duración en minutos               | `durationMinutes` | 1 a 1440, la duración de todo el efecto                |
| Bonificación de regeneración en % | `regenBonus`      | 0.0 a 1.0, consulta [regeneración](#regeneración)      |
| Atributos                         | `attributes`      | Una lista de [bonificaciones de atributos](#atributos) |
| Efectos                           | `effects`         | Una lista de [efectos de poción](#efectos-de-poción)   |

Después de un cambio en la configuración, un efecto en curso toma enseguida la nueva duración y la nueva regeneración. Los atributos y efectos de poción nuevos empiezan en su siguiente fase.

### Atributos

El editor sugiere atributos por nombre e identificador:

::shot{name="menu-attribute-list" alt="Sugerencias de atributos en el editor de Descanso"}

```json
{
  "id": "minecraft:generic.movement_speed",
  "operation": "add_multiplied_base",
  "phase1": 0.25,
  "phase2": 0.15,
  "phase3": 0.08
}
```

- `id` puede ser cualquier atributo del juego, también de otros mods.
- `operation` indica cómo se aplica el valor.
- `phase1`, `phase2` y `phase3` contienen el valor de cada fase.

Si un atributo está dos veces en la lista, se usa la primera entrada.

| En el archivo          | En el editor      | Qué hace                                                                                              | Valores        |
|------------------------|-------------------|-------------------------------------------------------------------------------------------------------|----------------|
| `add_value`            | Bonificación fija | Suma el número. `1.5` en el daño de ataque añade 1,5 de daño a cada golpe                             | -10000 a 10000 |
| `add_multiplied_base`  | % del valor base  | Suma una parte del valor base. `0.25` en la velocidad de movimiento hace al jugador un 25% más rápido | -100 a 100     |
| `add_multiplied_total` | % del valor total | Multiplica el valor después de todos los demás modificadores. `0.1` aumenta el resultado un 10%       | -100 a 100     |

Los nombres de la 1.20.1, `addition`, `multiply_base` y `multiply_total`, funcionan en todas las versiones.

Los identificadores de atributos dependen de la versión de Minecraft:

::::tabs{sync="version"}
:::tab{label="1.21.1"}

| Atributo                | ID                                   |
|-------------------------|--------------------------------------|
| Velocidad de movimiento | `minecraft:generic.movement_speed`   |
| Daño de ataque          | `minecraft:generic.attack_damage`    |
| Velocidad de ataque     | `minecraft:generic.attack_speed`     |
| Velocidad de minado     | `minecraft:player.block_break_speed` |
| Salud máxima            | `minecraft:generic.max_health`       |

:::

:::tab{label="1.20.1"}

| Atributo                | ID                                 |
|-------------------------|------------------------------------|
| Velocidad de movimiento | `minecraft:generic.movement_speed` |
| Daño de ataque          | `minecraft:generic.attack_damage`  |
| Velocidad de ataque     | `minecraft:generic.attack_speed`   |
| Salud máxima            | `minecraft:generic.max_health`     |

Minecraft 1.20.1 no tiene un atributo de velocidad de minado, así que los niveles predeterminados no la cambian.
:::
::::

Una lista vacía `[]` significa que no hay bonificaciones. Si falta la clave `attributes`, el nivel recupera su lista predeterminada.

### Efectos de poción

```json
{
  "id": "minecraft:night_vision",
  "phase1": 0,
  "phase2": 0,
  "phase3": -1
}
```

Los números son niveles del efecto de poción: `0` es el nivel I, `1` es el nivel II, y así hasta `255`. `-1` significa que no hay efecto en esa fase, así que este ejemplo da visión nocturna en las dos primeras fases.

Los efectos de poción muestran su icono, pero no partículas, y terminan junto con el Descanso. Los niveles predeterminados no tienen ninguno.

:::note{type="warning"}
Un efecto de poción de la lista se quita según su tipo. Si el jugador también bebió una poción del mismo efecto, esta termina junto con el Descanso.
:::

Un atributo o un efecto de poción con un identificador desconocido, por ejemplo de un mod que no está instalado, se queda en el archivo y se omite. El registro lo menciona una vez.

## Comandos y scripts

Los operadores dan, quitan y consultan el efecto con [`/midnightthoughts wellrested`](./commands.md#descanso). Los scripts de [KubeJS](./kubejs.md) y los mods que usan la [Java API](./java-api.md) pueden reaccionar a él.
