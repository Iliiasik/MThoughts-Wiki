## Instalación

El mod se instala en el servidor y en cada cliente, en la misma versión. Un cliente sin el mod o con otra versión no puede conectarse, y el mensaje indica la versión del servidor.

## Quién recibe las recompensas de la mañana

El mod respeta la regla de juego vanilla `playersSleepingPercentage`. Si es menor que 100, una parte de los jugadores puede saltarse la noche por todos.

El [resumen](./summary-screen.md), el [Descanso](./well-rested.md) y la [experiencia](./player-statistics.md#experiencia-por-el-día) son solo para quienes durmieron. Las tormentas, otras dimensiones y los mods de sueño pueden mover el momento en que llegan, consulta [cuándo llega el resumen](./summary-screen.md#cuándo-llega-el-resumen).

## HUD de jugadores dormidos

Mientras al menos un jugador duerme en el mundo normal, una pequeña placa muestra cuántos están en la cama. Los espectadores no cuentan. Su aspecto sigue el [tema](./themes.md):

::sleeping-players-hud

La placa va en la esquina superior izquierda o en la superior derecha, debajo de los iconos de efectos. Se oculta en la pantalla `F3`, y con `F1` junto con el resto de la interfaz.

## Fantasmas

En vanilla, saltarse la noche reinicia el temporizador de fantasmas solo a quienes durmieron, así que los demás pueden encontrarse fantasmas la noche siguiente.

**Reiniciar el temporizador de fantasmas a quien no durmió** reinicia el temporizador de todos los jugadores de la dimensión, menos los espectadores.

## Mensajes de sueño vanilla

**Ocultar los mensajes de sueño originales** quita los mensajes sobre cuántos jugadores duermen y sobre el salto de la noche. El HUD de jugadores dormidos da la misma información.

## Cambiar los ajustes

Los operadores con nivel de permisos 2 cambian los ajustes del servidor en el [menú de configuración](./config.md#menú-de-configuración), sin acceso a sus archivos. Los valores nuevos se guardan en el servidor y se envían enseguida a todos los jugadores.

El archivo `config/midnightthoughts/midnightthoughts.json` también se puede editar a mano y aplicar con `/midnightthoughts reload config`.

Los jugadores usan los ajustes del servidor. De sus propios archivos solo salen los [ajustes personales](./config.md#ajustes-del-servidor-y-personales).

## Opciones del servidor

::shot{name="menu-server" alt="Pestaña «Comportamiento del servidor» del menú de configuración"}

::options{section="server"}

::options{section="ui" only="hideSleepingPlayersHud sleepingPlayersHudPosition"}

## Carga

La comodidad se analiza cuando un jugador se acuesta y cuando mira una cama con el cuadro de comodidad. Si el jugador duerme, el resultado se guarda 5 segundos.

El coste crece con **Radio de análisis de comodidad**: 5 bloques comprueban hasta 1331 bloques, 8 bloques hasta 4913.

Las partes desactivadas no hacen ningún trabajo:

- Sin la superposición no se envían diapositivas a los jugadores.
- Si los HUD están ocultos, no reciben actualizaciones periódicas.
- Sin el resumen, el MVP y la experiencia no se cuentan estadísticas.
