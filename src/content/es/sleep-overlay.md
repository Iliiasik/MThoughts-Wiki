La superposición cubre la pantalla mientras el jugador está en la cama. Muestra una imagen, una línea de texto llamada diapositiva y una barra fina con el tiempo que le queda a la diapositiva. El mundo de detrás se oscurece y la mira se oculta.

::shot{name="overlay-night" alt="Superposición de sueño con la luna llena, planetas y una diapositiva"}

## Noche normal

La imagen es la luna en su fase actual.

:::sprites
::sprite{name="moon_phases/full_moon" label="Luna llena"}
::sprite{name="moon_phases/waning_gibbous" label="Gibosa menguante"}
::sprite{name="moon_phases/last_quarter" label="Cuarto menguante"}
::sprite{name="moon_phases/waning_crescent" label="Luna menguante"}
::sprite{name="moon_phases/new_moon" label="Luna nueva"}
::sprite{name="moon_phases/waxing_crescent" label="Luna creciente"}
::sprite{name="moon_phases/first_quarter" label="Cuarto creciente"}
::sprite{name="moon_phases/waxing_gibbous" label="Gibosa creciente"}
:::

Detrás del texto flota polvo de estrellas que esquiva la luna y la diapositiva. A lo lejos aparecen y se desvanecen planetas y estrellas. Los más grandes son más raros y más lentos.

## Pesadilla

En un lugar con poca [comodidad](./comfort-system.md#qué-cambia-la-comodidad) la noche se convierte en pesadilla. Un cráneo sustituye a la luna, los bordes de la pantalla laten con un brillo rojo y las diapositivas salen de su propia categoría. No aparecen ni el polvo de estrellas ni los objetos espaciales.

::shot{name="overlay-nightmare" alt="Superposición de sueño durante una pesadilla, con un cráneo y un brillo rojo"}

## Diapositivas

En una noche normal, la categoría de cada diapositiva es aleatoria.

| Categoría   | Probabilidad |
|-------------|--------------|
| Datos       | 40%          |
| Historia    | 30%          |
| Surrealista | 30%          |

Antes de eso, cada diapositiva tiene un 5% de probabilidad de salir de la categoría rara «Especiales».

Una diapositiva no se repite hasta que se ha mostrado la mitad de su categoría, o un tercio en las pesadillas.

Las diapositivas aparecen en el idioma del juego, consulta [idiomas](./languages.md). Un servidor puede añadir las suyas, consulta [diapositivas propias](./custom-facts.md).

### Tiempo en pantalla

Cuanto más largo es el texto, más tiempo se queda, entre la duración mínima y la máxima de las [opciones](#opciones):

- la décima parte más corta de las diapositivas tiene la duración mínima
- la décima parte más larga tiene la máxima
- las demás quedan en medio

La diapositiva anterior se desvanece del todo antes de que aparezca la siguiente. El texto que no cabe en la pantalla se reduce.

## Chat y mensajes

Mientras se ve la superposición, el chat está oculto y no responde al ratón. También se ocultan los títulos y el texto de la barra de acción. Todo vuelve cuando el jugador se levanta.

El servidor oculta los mensajes vanilla sobre los jugadores que duermen, consulta [para servidores](./for-servers.md#mensajes-de-sueño-vanilla).

## Opciones

Están en la pestaña «Superposición de sueño» del menú de configuración, junto a una vista previa en vivo.

::shot{name="menu-sleep-overlay" alt="Pestaña «Superposición de sueño» del menú de configuración con dos vistas previas"}

::options{section="sleepOverlay"}
