Un logro propio se da por la mañana cuando las [estadísticas](./player-statistics.md) desde el último sueño cumplen sus condiciones. Aparece en la [tarjeta del resumen](./summary-screen.md#la-tarjeta). Cada jugador lo recibe una vez por mundo.

## Editor

El editor está en el [menú de configuración](./config.md#menú-de-configuración), en «Editor» y «Logros». El nombre y la descripción se pueden escribir por separado para cada idioma.

::shot{name="menu-achievements" alt="Editor de logros en el menú de configuración"}

## Archivo

Los logros se guardan en `config/midnightthoughts/achievements.json`. Los cambios del archivo se aplican con `/midnightthoughts reload achievements`, que además dice cuántos se cargaron.

```json
{
  "achievements": [
    {
      "id": "quiet_day",
      "name": {
        "en_us": "Quiet day",
        "de_de": "Ruhiger Tag"
      },
      "tooltip": "No deaths and no more than 10 mobs killed",
      "conditions": {
        "deathsEq": 0,
        "mobsKilledMax": 10
      }
    }
  ]
}
```

| Campo        | Valores                                 | Significado                                    |
|--------------|-----------------------------------------|------------------------------------------------|
| `id`         | `a-z`, `0-9` y `_`, hasta 64 caracteres | Nombre interno. Debe ser único                 |
| `name`       | hasta 48 caracteres                     | Nombre en la tarjeta del resumen               |
| `tooltip`    | hasta 160 caracteres                    | Descripción debajo del nombre. Se puede omitir |
| `conditions` | ver más abajo                           | Qué tiene que hacer el jugador                 |

`name` y `tooltip` son un texto para todos los idiomas o una lista de textos por código de idioma. Un idioma que no está en la lista usa `en_us`.

## Condiciones

Todas las condiciones de un logro deben cumplirse el mismo día. Un logro sin condiciones se da la primera noche.

Cada estadística tiene tres condiciones, y el final del nombre indica la comparación:

- `Eq` es exactamente
- `Min` es como mínimo
- `Max` es como máximo

| Estadística          | Condiciones                                                     |
|----------------------|-----------------------------------------------------------------|
| Muertes              | `deathsEq`, `deathsMin`, `deathsMax`                            |
| Criaturas eliminadas | `mobsKilledEq`, `mobsKilledMin`, `mobsKilledMax`                |
| Bloques minados      | `blocksDestroyedEq`, `blocksDestroyedMin`, `blocksDestroyedMax` |
| Distancia            | `distanceWalkedEq`, `distanceWalkedMin`, `distanceWalkedMax`    |
| Saltos               | `jumpsEq`, `jumpsMin`, `jumpsMax`                               |
| Daño causado         | `damageDealtEq`, `damageDealtMin`, `damageDealtMax`             |

Los valores van de 0 a 1000000000.

:::note{type="warning" title="Unidades de distancia y daño"}
La distancia y el daño usan las unidades de las estadísticas vanilla. La distancia va en centímetros, así que 1000 bloques son `100000`. El daño va en décimas de punto de salud, así que 50 puntos de daño son `500`.
:::

## Logros no válidos

Un logro se omite, y el registro explica el motivo, cuando tiene:

- un identificador incorrecto
- un nombre vacío
- un texto demasiado largo
- un mínimo mayor que su máximo

Si dos logros tienen el mismo identificador, se queda el primero.
