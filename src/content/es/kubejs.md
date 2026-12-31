Con [KubeJS](https://modrinth.com/mod/kubejs) instalado, los scripts del servidor pueden reaccionar al sueño, dar Descanso y cambiar la comodidad.

| Minecraft | Cargadores compatibles con KubeJS |
|-----------|-----------------------------------|
| 1.20.1    | Forge, Fabric                     |
| 1.21.1    | NeoForge                          |

Todos los eventos son del servidor, así que los scripts van en `kubejs/server_scripts/`.

## Funciones

Las funciones están en el objeto global `MidnightThoughts`.

| Función                          | Devuelve  | Qué hace                                               |
|----------------------------------|-----------|--------------------------------------------------------|
| `grantWellRested(player, level)` |           | Da [Descanso](./well-rested.md) de nivel 1 a 5         |
| `grantMvp(player)`               |           | Da la variante de MVP                                  |
| `clearWellRested(player)`        |           | Quita el efecto                                        |
| `hasWellRested(player)`          | `boolean` | Si el efecto está activo                               |
| `getLevel(player)`               | `int`     | Nivel del efecto, `0` sin él                           |
| `getComfort(player)`             | `int`     | [Comodidad](./comfort-system.md) alrededor del jugador |

```js
ItemEvents.rightClicked('minecraft:clock', event => {
    const player = event.player
    player.tell('Comfort: ' + MidnightThoughts.getComfort(player))
    player.tell('Well Rested: ' + MidnightThoughts.getLevel(player))
})
```

## Eventos

Los eventos están en el grupo `MidnightThoughtsEvents`.

| Evento                | Cuándo se lanza                                                                     | Métodos                                                                  |
|-----------------------|-------------------------------------------------------------------------------------|--------------------------------------------------------------------------|
| `comfortCalculated`   | Se midió la comodidad                                                               | `getPlayer()`, `getLevel()`, `setLevel(level)`                           |
| `sleepBlocked`        | Un lugar es demasiado incómodo para dormir                                          | `getPlayer()`, `getComfortLevel()`, `isBlocked()`, `setBlocked(blocked)` |
| `nightmare`           | Un jugador se durmió y tiene una pesadilla                                          | `getPlayer()`, `getComfortLevel()`                                       |
| `wellRestedApplied`   | Se dio Descanso al dormir, con un comando o con un script                           | `getPlayer()`, `getLevel()`, `isMvp()`, `getDurationTicks()`             |
| `wellRestedExpired`   | El Descanso terminó o se quitó. Una noche nueva que sustituye el efecto no lo lanza | `getPlayer()`                                                            |
| `mvpDetermined`       | Se eligió al MVP                                                                    | `getMvp()`                                                               |
| `recordBroken`        | Se batió un récord personal                                                         | `getPlayer()`, `getStat()`, `getValue()`                                 |
| `achievementUnlocked` | Se consiguió un logro propio                                                        | `getPlayer()`, `getId()`                                                 |
| `nightCompleted`      | La noche terminó para un jugador y se dieron todas las recompensas                  | `getPlayer()` y los [resultados de la noche](#resultados-de-la-noche)    |

### Cambiar la comodidad

El nivel fijado en `comfortCalculated` vale para todo: el nivel de Descanso, las pesadillas y el bloqueo del sueño.

```js
MidnightThoughtsEvents.comfortCalculated(event => {
    const player = event.getPlayer()
    if (!player.level.isOverworld()) {
        event.setLevel(-5)
    }
})
```

El resultado se guarda 5 segundos por cada jugador y cama, así que el evento no se lanza en cada tick.

El cuadro de comodidad y `/midnightthoughts comfort` muestran el nivel antes de que los scripts lo cambien.

### Permitir dormir en un mal lugar

```js
MidnightThoughtsEvents.sleepBlocked(event => {
    if (event.getPlayer().isCreative()) {
        event.setBlocked(false)
    }
})
```

### Anunciar al MVP

```js
MidnightThoughtsEvents.mvpDetermined(event => {
    const mvp = event.getMvp()
    mvp.server.tell(mvp.username + ' is the MVP of the night')
})
```

### Resultados de la noche

`nightCompleted` tiene un método para cada resultado.

| Método                 | Valor                                        |
|------------------------|----------------------------------------------|
| `getBlocksDestroyed()` | Bloques minados                              |
| `getDistanceWalked()`  | Distancia en centímetros                     |
| `getMobsKilled()`      | Criaturas eliminadas                         |
| `getDeaths()`          | Muertes                                      |
| `getJumps()`           | Saltos                                       |
| `getDamageDealt()`     | Daño causado, en décimas de punto de salud   |
| `getComfort()`         | Comodidad de la noche                        |
| `getWellRestedLevel()` | Nivel de Descanso que se dio, `0` si no hubo |
| `isMvp()`              | Si el jugador es el MVP                      |
| `isNightmare()`        | Si el jugador tuvo una pesadilla             |
| `getExperience()`      | Experiencia por el día                       |

```js
MidnightThoughtsEvents.nightCompleted(event => {
    if (event.isNightmare()) {
        event.getPlayer().potionEffects.add('minecraft:weakness', 20 * 60)
    }
})
```

En `recordBroken` la estadística es `distance`, `blocks` o `mobs`, y la distancia también va en centímetros.
