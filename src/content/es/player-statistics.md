El mod cuenta seis estadísticas de cada jugador y las muestra en la [tarjeta del resumen](./summary-screen.md).

::summary-card

| Estadística | Qué se cuenta                                                                                                                 |
|-------------|-------------------------------------------------------------------------------------------------------------------------------|
| Minaste     | Bloques minados                                                                                                               |
| Viajaste    | Distancia en bloques, a pie, nadando, volando, con élitros, en barcas y vagonetas, y a lomos de caballos, cerdos y lavagantes |
| Mataste     | Criaturas eliminadas                                                                                                          |
| Moriste     | Muertes                                                                                                                       |
| Saltaste    | Saltos                                                                                                                        |
| Causaste    | Daño causado                                                                                                                  |

Cada jugador tiene su propio contador, que empieza después de la última noche que durmió entera. Si los demás duermen y él no, sigue contando. Salir del servidor o reiniciarlo no lo pone a cero.

En un mundo que ya existía antes de instalar el mod, la cuenta empieza la primera vez que el jugador entra con el mod.

## Puntos

Las estadísticas se convierten en puntos. Los usan tanto el MVP como la experiencia.

| Durante el día              | Puntos |
|-----------------------------|--------|
| Cada 100 bloques recorridos | +2     |
| Cada bloque minado          | +3     |
| Cada criatura eliminada     | +15    |
| Cada 10 saltos              | +1     |
| Cada muerte                 | -30    |

Solo cuentan las centenas de bloques y las decenas de saltos completas, y la puntuación nunca baja de 0.

## MVP

El MVP es el jugador con más puntos entre los que se despertaron juntos. Se despierta con [Descanso](./well-rested.md) de nivel 5 con cualquier comodidad, durante 21 minutos, y su tarjeta va primero en la pantalla de resumen.

La noche no tiene MVP cuando:

- solo durmió un jugador
- nadie consiguió al menos 10 puntos
- dos o más jugadores comparten la mejor puntuación

## Experiencia por el día

Por la mañana, cada jugador que durmió recibe experiencia por sus propios puntos, también en un jugador. Ser el MVP no la cambia. Un punto vale 0,03 de experiencia, y los decimales se descartan.

| Durante el día          | Puntos | Experiencia |
|-------------------------|--------|-------------|
| 2000 bloques recorridos | 40     | 1           |
| 20 criaturas eliminadas | 300    | 9           |
| 500 bloques minados     | 1500   | 45          |
| 2000 bloques minados    | 6000   | 180         |

En modpacks con granjas de criaturas o herramientas que minan muchos bloques a la vez, un día puede dar miles de puntos. **Límite de experiencia por sueño** limita lo que puede dar un solo sueño.

## Récords

El mod guarda tres récords personales: distancia, bloques minados y criaturas eliminadas. Batir uno da un logro en la tarjeta del resumen. La primera noche con el mod nunca da un récord.

## Opciones

Están en la pestaña «Puntuación» del menú de configuración.

::shot{name="menu-scoring" alt="Pestaña «Puntuación» del menú de configuración"}

- Con **Pantalla de resumen** en NO, los récords y los [logros propios](./custom-achievements.md) no se cuentan.
- Si el resumen, el MVP y la experiencia están desactivados a la vez, no se cuenta nada. Cuando se vuelve a activar uno de ellos, la cuenta empieza de cero.

### Puntos por acción

::options{section="scoring"}

### MVP de la noche

::options{section="scoring.mvp"}

### Experiencia

::options{section="scoring.experience"}

## Almacenamiento

Los contadores, los récords y los logros conseguidos se guardan por separado para cada mundo, en `midnightthoughts_stats.json` dentro de la carpeta del mundo.
