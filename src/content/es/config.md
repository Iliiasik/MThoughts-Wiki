Todos los ajustes están en un solo archivo, `config/midnightthoughts/midnightthoughts.json`, que se crea en el primer inicio. El menú de configuración cambia ese mismo archivo desde el juego.

Cada opción de esta wiki aparece con su valor predeterminado. Los números debajo del valor son sus límites.

## Menú de configuración

| Cargador        | Dónde se abre                                                                              |
|-----------------|--------------------------------------------------------------------------------------------|
| Forge, NeoForge | Mods, Midnight Thoughts, Configuración                                                     |
| Fabric          | [Mod Menu](https://modrinth.com/mod/modmenu), Midnight Thoughts, el botón de configuración |

::shot{name="menu-main" alt="Página principal del menú de configuración"}

| Pestaña                     | En el archivo  | Qué contiene                                                                                                                                                                       |
|-----------------------------|----------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Superposición               | `sleepOverlay` | Imagen, fondo, diapositivas y texto de la [superposición de sueño](./sleep-overlay.md), y ocultar el chat y los mensajes                                                           |
| Interfaz                    | `ui`           | [Tema](./themes.md), [pantalla de resumen](./summary-screen.md), [HUD de descanso](./well-rested.md#hud) y [HUD de jugadores dormidos](./for-servers.md#hud-de-jugadores-dormidos) |
| Puntuación                  | `scoring`      | [Puntos, MVP y experiencia](./player-statistics.md#puntos)                                                                                                                         |
| Comodidad                   | `comfort`      | [Comodidad](./comfort-system.md), pesadillas, sueño bloqueado y pesos                                                                                                              |
| Comportamiento del servidor | `server`       | [Fantasmas y mensajes vanilla](./for-servers.md#opciones-del-servidor)                                                                                                             |
| Integraciones               | `integrations` | [Mods de estaciones](./summary-screen.md#integraciones)                                                                                                                            |
| Editor                      |                | [Diapositivas](./custom-facts.md), [logros](./custom-achievements.md) y [niveles de Descanso](./well-rested.md#niveles-en-la-configuración)                                        |
| Personal                    | `personal`     | Tamaño del resumen y cuadro de comodidad                                                                                                                                           |

Los cambios se escriben al pulsar «Guardar». Si el jugador sale con cambios sin guardar, el menú pregunta qué hacer con ellos. «Restablecer» devuelve una pestaña a sus valores predeterminados. «Restablecer todo» devuelve todos los ajustes y, al guardar, conserva el archivo anterior como `midnightthoughts.json.backup`.

### En el menú principal y en un mundo

| Dónde está abierto el menú                                | Qué se puede cambiar                                                                                                                            |
|-----------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------|
| Menú principal                                            | El archivo del propio jugador                                                                                                                   |
| Un jugador, o un mundo que este jugador ha abierto en LAN | Todo. Los cambios se aplican enseguida al mundo en marcha                                                                                       |
| Servidor, operador con nivel de permisos 2                | Todo. Los ajustes del servidor se guardan en el servidor y se envían a todos los jugadores, los personales se guardan en el archivo del jugador |
| Servidor, otros jugadores                                 | Los ajustes personales. Los del servidor son de solo lectura                                                                                    |
| Servidor sin el mod                                       | Los ajustes personales                                                                                                                          |

Si otra persona cambia los ajustes del servidor con el menú abierto, este ofrece cargar los valores nuevos o seguir editando.

## Ajustes del servidor y personales

En un servidor, la superposición, el tema, los HUD, la comodidad y todo lo demás siguen los ajustes del servidor. La excepción es la pestaña «Personal»: sus ajustes salen siempre del archivo del jugador.

::options{section="personal"}

## Opciones de la interfaz

::shot{name="menu-interface" alt="Pestaña «Interfaz» del menú de configuración"}

::options{section="ui"}

Las demás opciones están en las páginas de sus funciones: [superposición de sueño](./sleep-overlay.md#opciones), [Descanso](./well-rested.md#opciones), [puntuación](./player-statistics.md#opciones), [comodidad](./comfort-system.md#opciones), [servidor](./for-servers.md#opciones-del-servidor) e [integraciones](./summary-screen.md#opciones).

## Archivo

::::tabs{sync="version"}
:::tab{label="1.21.1"}
```json file=src/data/config-1.21.1.json
```
:::

:::tab{label="1.20.1"}
```json file=src/data/config-1.20.1.json
```
:::
::::

El archivo guarda algunos valores de otra forma que el menú:

| Valor                       | En el menú | En el archivo   |
|-----------------------------|------------|-----------------|
| Interruptor                 | SÍ, NO     | `true`, `false` |
| Porcentaje                  | 40%        | `0.4`           |
| Duración de una diapositiva | 6 s        | `6000`          |

- `/midnightthoughts reload config` aplica un archivo editado a mano, sin reiniciar.
- `/midnightthoughts config recreate` escribe un archivo nuevo con los valores predeterminados y conserva el antiguo como `midnightthoughts.json.backup`.

El menú sobrescribe el archivo entero, así que un cambio a mano que no se recargó se pierde la próxima vez que se guarde desde el menú.

## Comprobaciones

El archivo se comprueba cada vez que se lee, y cada corrección queda en el registro.

| Problema                                              | Resultado                                                                                                 |
|-------------------------------------------------------|-----------------------------------------------------------------------------------------------------------|
| Número fuera de sus límites                           | Pasa al valor permitido más cercano                                                                       |
| **Duración máxima** por debajo de **Duración mínima** | Sube al mismo valor                                                                                       |
| Nombre desconocido, por ejemplo un tema que no existe | Vuelve al valor predeterminado                                                                            |
| Operación de atributo desconocida                     | Pasa a una bonificación fija, `add_value`                                                                 |
| Falta una opción o una sección                        | Se añade con el valor predeterminado                                                                      |
| Falta un nivel de Descanso                            | Se añade con los valores predeterminados                                                                  |
| Atributo o efecto sin `id`                            | Se elimina                                                                                                |
| Archivo con JSON no válido                            | Pasa a llamarse `midnightthoughts.json.broken` y se crea un archivo nuevo con los valores predeterminados |

La configuración y las estadísticas se escriben primero en un archivo temporal y luego se mueven a su sitio, así que un cierre inesperado al guardar no las daña.
