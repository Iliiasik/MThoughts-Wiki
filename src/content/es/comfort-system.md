La comodidad es una nota del lugar donde duerme el jugador. Cuando se acuesta, el mod analiza los bloques a 5 bloques a la redonda de la cabecera de la cama y suma los puntos. El resultado decide:

- el nivel de [Descanso](./well-rested.md) por la mañana
- si la noche trae una pesadilla
- [si el jugador puede dormir ahí](#sueño-bloqueado)

La comodidad se mide una sola vez, cuando el jugador se acuesta, y no cambia en toda la noche.

## Comprobar una cama

Al agacharse mirando una cama aparece el cuadro de comodidad.

::comfort-tooltip{found="lighting carpet furniture structure"}

::comfort-tooltip{found="macabre"}

El cuadro muestra:

- el nivel en cinco casillas
- todas las categorías que suben la comodidad, atenuadas si faltan
- las categorías que la bajan, si hay alguna cerca de la cama
- el resultado: sueño tranquilo, pesadillas o cama bloqueada

## Categorías

Los bloques se reparten en ocho categorías. Cada categoría que hay cerca de la cama suma su peso una sola vez, así que una habitación con un farol es tan cómoda como una con veinte.

| Categoría          | Bloques                                               | Peso |
|--------------------|-------------------------------------------------------|------|
| Iluminación        | Antorchas, faroles, velas y otras fuentes de luz      | +1   |
| Alfombras          | Alfombras de todos los colores, alfombra de musgo     | +1   |
| Muebles            | Estanterías, cofres, bloques de trabajo, calderos     | +1   |
| Decoración         | Macetas con y sin plantas                             | +1   |
| Paredes y techo    | Cristal, puertas, trampillas                          | +1   |
| Decoración macabra | Cráneos, bloques de hueso, telarañas, rosas de Wither | -1   |
| Bloques hostiles   | Generadores de monstruos, arena de almas, netherrack  | -1   |
| Piedra oscura      | Pizarra profunda, obsidiana, sculk                    | -1   |

Con estos pesos la comodidad va de -3 a +5. Todos los bloques de cada categoría están en las [listas de bloques](#listas-de-bloques).

## Qué cambia la comodidad

| Comodidad  | Noche                                         |
|------------|-----------------------------------------------|
| 1 a 5      | Noche normal y luego Descanso del mismo nivel |
| 0          | Noche normal sin Descanso                     |
| -1         | Pesadilla                                     |
| -2 y menos | El jugador no puede dormir                    |

Si los pesos llevan la comodidad por encima de 5, el Descanso se queda igualmente en el nivel 5.

### Sueño bloqueado

Cuando no se permite dormir, el jugador ve el mensaje «No puedes dormir en un lugar tan temible...». El cuadro de comodidad avisa de antemano:

::comfort-tooltip{found="macabre hostile"}

El bloqueo se comprueba antes que las pesadillas, así que un lugar que cumple ambas condiciones solo impide dormir.

## Opciones

Están en la pestaña «Comodidad» del menú de configuración.

::shot{name="menu-comfort" alt="Pestaña «Comodidad» del menú de configuración"}

- Con **Impedir dormir en lugares horribles** en NO, el jugador puede dormir en cualquier parte, y los peores lugares dan una pesadilla en su lugar.
- Con **Pesadillas** en NO, una noche con poca comodidad es normal, pero sin Descanso.
- Con **Evaluación de comodidad** en NO, la comodidad siempre es 0. No hay pesadillas ni camas bloqueadas, y solo el [MVP](./player-statistics.md#mvp) recibe Descanso.

::options{section="comfort"}

::options{section="personal" only="showComfortTooltip"}

### Pesos

Un peso puede ser negativo o positivo. Una categoría con peso 0 no cambia nada.

::options{section="comfort.weights"}

## Añadir bloques

Cada categoría es una etiqueta de bloques, así que un paquete de datos puede añadir bloques del juego o de otros mods.

| Categoría          | Etiqueta                              |
|--------------------|---------------------------------------|
| Iluminación        | `midnightthoughts:comfort_lighting`   |
| Alfombras          | `midnightthoughts:comfort_carpet`     |
| Muebles            | `midnightthoughts:comfort_furniture`  |
| Decoración         | `midnightthoughts:comfort_decoration` |
| Paredes y techo    | `midnightthoughts:comfort_structure`  |
| Decoración macabra | `midnightthoughts:comfort_macabre`    |
| Bloques hostiles   | `midnightthoughts:comfort_hostile`    |
| Piedra oscura      | `midnightthoughts:comfort_dark`       |

El nombre de la carpeta depende de la versión de Minecraft:

::::tabs{sync="version"}
:::tab{label="1.21.1"}
```
data/midnightthoughts/tags/block/comfort_furniture.json
```
:::

:::tab{label="1.20.1"}
```
data/midnightthoughts/tags/blocks/comfort_furniture.json
```
:::
::::

```json
{
  "replace": false,
  "values": [
    "minecraft:composter",
    { "id": "examplemod:oak_chair", "required": false }
  ]
}
```

- Con `"replace": false` los bloques se añaden a la lista del mod. Con `true` la sustituyen.
- Una entrada con `"required": false` se omite si su mod no está instalado. Sin ese campo no se carga la etiqueta entera.

El comando [`/midnightthoughts comfort`](./commands.md#comodidad) muestra el resultado a los operadores dentro del juego.

## Listas de bloques

::::tabs
:::tab{label="Iluminación"}
::blocks{category="lighting"}
:::

:::tab{label="Alfombras"}
::blocks{category="carpet"}
:::

:::tab{label="Muebles"}
::blocks{category="furniture"}
:::

:::tab{label="Decoración"}
::blocks{category="decoration"}
:::

:::tab{label="Paredes y techo"}
::blocks{category="structure"}
:::

:::tab{label="Decoración macabra"}
::blocks{category="macabre"}
:::

:::tab{label="Bloques hostiles"}
::blocks{category="hostile"}
:::

:::tab{label="Piedra oscura"}
::blocks{category="dark"}
:::
::::
