Por la mañana, cada jugador que durmió toda la noche ve el resumen: una tarjeta por cada uno de esos jugadores, con lo que hizo desde su último sueño.

::summary-card

La tarjeta de arriba funciona como la del juego. Las flechas cambian entre dos jugadores, y la cabeza, el reloj y los logros muestran un cuadro al pasar el ratón.

## La tarjeta

| Parte        | Qué muestra                                                                                                        |
|--------------|--------------------------------------------------------------------------------------------------------------------|
| Titular      | De quién es la tarjeta y si ese jugador fue el MVP                                                                 |
| Cabeza       | La cabeza del jugador. Su cuadro enumera las recompensas de la noche, y un jugador sin recompensas no tiene cuadro |
| Día          | El día del mundo                                                                                                   |
| Reloj        | Su cuadro muestra la fase lunar de la noche y la estación de los [mods de estaciones](#integraciones)              |
| Estadísticas | Las seis [estadísticas](./player-statistics.md). Los números suben al abrirse la tarjeta                           |
| Logros       | Hasta tres logros de la noche. El cuadro tiene el nombre y la descripción                                          |

Primero va el MVP, luego la tarjeta del propio jugador y después las demás.

El aspecto de la tarjeta depende del [tema](./themes.md).

## Controles

| Acción            | Ratón                     | Teclado                                 |
|-------------------|---------------------------|-----------------------------------------|
| Tarjeta anterior  | Botón de flecha izquierda | Moverse a la izquierda, `A` por defecto |
| Tarjeta siguiente | Botón de flecha derecha   | Moverse a la derecha, `D` por defecto   |
| Cerrar            |                           | Inventario, `E` por defecto, o `Esc`    |

El resumen no pausa el juego. Si por la mañana está abierto el chat u otra pantalla, espera a que se cierre.

## Cuándo llega el resumen

El resumen es para los jugadores que durmieron hasta que terminó su noche. El Descanso, la experiencia y el MVP llegan en el mismo momento.

### Mundo normal

El resumen llega cuando se cumplen las dos condiciones:

- ya es por la mañana en el mundo normal
- todos los que durmieron han salido de la cama

Con el sueño vanilla, eso ocurre cuando todos se despiertan. Better Days, Seamless Sleep y mods parecidos dejan pasar la noche con los jugadores en la cama, así que el resumen espera a que se levanten.

La mañana es el momento en que el propio juego despierta a los jugadores. Dos casos la mueven:

- Una tormenta cuenta como noche. Tras despertar en una tormenta, el resumen llega cuando termina.
- Con el ciclo de día y noche desactivado, la mañana llega cuando la hora se pone de día.

### Dormir durante una tormenta

Durante una tormenta el jugador también puede dormir de día.

| Qué ocurre                                              | Resumen                      |
|---------------------------------------------------------|------------------------------|
| La tormenta se salta durmiendo                          | Sí, cuando todos se levantan |
| El jugador sigue en la cama hasta que acaba la tormenta | Sí, cuando acaba la tormenta |
| El jugador se levanta durante la tormenta               | No                           |

### Levantarse antes de tiempo

Quien sale de la cama antes de la mañana no recibe ni resumen ni recompensas. Da igual el motivo: levantarse, una cama rota, daño, muerte o un teletransporte.

Si vuelve a acostarse y duerme hasta la mañana, lo recibe todo como siempre.

### Otras dimensiones

| Dimensión                                           | Cuándo llega el resumen                                                                                                         |
|-----------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------|
| Con el tiempo detenido, por ejemplo Twilight Forest | Justo después de que la dimensión despierte al jugador, sin esperar a la mañana del mundo normal                                |
| Con la misma hora que el mundo normal               | Junto con la mañana del mundo normal. Si la dimensión despierta antes a los jugadores, reciben su propio resumen en ese momento |

Los jugadores de una dimensión con el tiempo detenido nunca retrasan el resumen del mundo normal. Los que se despiertan juntos comparten un resumen y un MVP.

## Integraciones

Todos estos mods son opcionales.

| Mod                                                                 | Qué añade                                                                                          |
|---------------------------------------------------------------------|----------------------------------------------------------------------------------------------------|
| [MCA Reborn](https://modrinth.com/mod/minecraft-comes-alive-reborn) | Los jugadores que usan su aspecto de MCA tienen su cabeza de MCA en la tarjeta                     |
| [Serene Seasons](https://modrinth.com/mod/serene-seasons)           | La estación y su día en el cuadro del reloj. En los biomas tropicales aparece la estación tropical |
| [Ecliptic Seasons](https://modrinth.com/mod/ecliptic-seasons)       | El periodo solar y su día en el cuadro del reloj                                                   |

Con los dos mods de estaciones instalados, se muestra Serene Seasons. La estación viene del propio mod, así que justo al despertar puede mostrar el día anterior durante un instante.

::shot{name="menu-integrations" alt="Pestaña «Integraciones» del menú de configuración"}

## Opciones

::options{section="ui" only="showSummary"}

::options{section="personal" only="summaryScale"}

::options{section="integrations"}

### Tamaño del resumen

**Tamaño del resumen** es un ajuste personal. Cada jugador elige el suyo, también en servidores.

| En el menú | En el archivo | Tamaño                                                            |
|------------|---------------|-------------------------------------------------------------------|
| Automático | `0`           | El tamaño más grande que cabe en la pantalla                      |
| 1x         | `1`           | Sigue la escala de interfaz del juego, como las pantallas vanilla |
| 2x a 4x    | `2` a `4`     | El doble, el triple y el cuádruple que 1x                         |

Si el tamaño elegido no cabe en la pantalla, se usa el más grande que quepa.
