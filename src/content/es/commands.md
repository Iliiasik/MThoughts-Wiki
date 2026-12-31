Todos los comandos empiezan por `/midnightthoughts` y necesitan nivel de permisos 2. En un jugador hay que activar los trucos.

```text no-copy
/midnightthoughts
├── reload [config | achievements | content | all]
├── config recreate
├── comfort [player]
└── wellrested
    ├── grant <players> <level>
    ├── clear <players>
    └── info [player]
```

Los comandos también funcionan en la consola del servidor, en bloques de comandos y en funciones de paquetes de datos. Ahí `comfort` y `wellrested info` necesitan el nombre de un jugador.

## Recargar

| Comando                                 | Qué vuelve a leer                                                                        |
|-----------------------------------------|------------------------------------------------------------------------------------------|
| `/midnightthoughts reload config`       | [La configuración](./config.md)                                                          |
| `/midnightthoughts reload achievements` | [Los logros propios](./custom-achievements.md)                                           |
| `/midnightthoughts reload content`      | [Las diapositivas propias](./custom-facts.md). Los archivos que falten se crean de nuevo |
| `/midnightthoughts reload all`          | Todo lo anterior. `reload` sin argumento hace lo mismo                                   |

Los datos nuevos se envían enseguida a todos los jugadores.

## Configuración nueva

`/midnightthoughts config recreate` escribe una configuración nueva con los valores predeterminados y la envía a todos los jugadores.

El archivo antiguo pasa a llamarse `midnightthoughts.json.backup` y sustituye a una copia anterior. Si no se puede renombrar, el comando no cambia nada.

## Comodidad

`/midnightthoughts comfort` muestra la [comodidad](./comfort-system.md) alrededor del jugador, o alrededor de la cama si está acostado.

```text no-copy
[Midnight Thoughts] Comfort Report: Steve
  Scan radius: 5
  Adds comfort
    ● Lighting +1
    ● Carpets +1
    ○ Furniture -
    ● Decoration +1
    ○ Walls and roof -
  Takes comfort away
    ○ Macabre decor -
    ● Hostile blocks -1
    ○ Dark stone -
  Total comfort: +2
  Nightmares: no (triggers at ≤ -1)
  Sleep blocked: no (triggers at ≤ -2)
```

Un círculo relleno indica que se encontró la categoría. Las categorías se agrupan por el signo de su [peso](./comfort-system.md#pesos). Las de peso 0 aparecen en «Changes nothing».

## Descanso

| Comando                                                | Qué hace                                       |
|--------------------------------------------------------|------------------------------------------------|
| `/midnightthoughts wellrested grant <players> <level>` | Da [Descanso](./well-rested.md) de nivel 1 a 5 |
| `/midnightthoughts wellrested clear <players>`         | Quita el efecto                                |
| `/midnightthoughts wellrested info [player]`           | Muestra el nivel, la fase y el tiempo restante |

`<players>` acepta nombres y selectores como `@a`. Si el Descanso está desactivado en la configuración, `grant` no hace nada y lo avisa.

```text no-copy
[Midnight Thoughts] Well Rested: Steve
  Level: 5
  Phase: 2 / 3
  Time left: 6:41 (8020 ticks)
  Duration: 15:00 (18000 ticks)
```

En el MVP, el nivel aparece como `MVP`.
