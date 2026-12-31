Otros mods pueden escuchar nueve eventos del paquete `mt.api.event`. Todos se lanzan en el servidor.

- En Forge y NeoForge son clases del bus de eventos llamadas `...Event`.
- En Fabric son callbacks llamados `...Callback` con un campo estático `EVENT`.

## Eventos

| Evento                | Cuándo se lanza                                                                     | Datos                                                                |
|-----------------------|-------------------------------------------------------------------------------------|----------------------------------------------------------------------|
| `ComfortCalculated`   | Se midió la comodidad                                                               | jugador, nivel. El nivel se puede cambiar                            |
| `SleepBlocked`        | Un lugar es demasiado incómodo para dormir                                          | jugador, nivel de comodidad, bloqueado. El bloqueo se puede levantar |
| `Nightmare`           | Un jugador se durmió y tiene una pesadilla                                          | jugador, nivel de comodidad                                          |
| `WellRestedApplied`   | Se dio Descanso                                                                     | jugador, nivel, si es la variante de MVP, duración en ticks          |
| `WellRestedExpired`   | El Descanso terminó o se quitó. Una noche nueva que sustituye el efecto no lo lanza | jugador                                                              |
| `MvpDetermined`       | Se eligió al MVP                                                                    | jugador                                                              |
| `RecordBroken`        | Se batió un récord personal                                                         | jugador, `distance`, `blocks` o `mobs`, el valor nuevo               |
| `AchievementUnlocked` | Se consiguió un logro propio                                                        | jugador, identificador                                               |
| `NightCompleted`      | La noche terminó para un jugador y se dieron todas las recompensas                  | jugador, `NightResult`                                               |

## Escuchar un evento

::::tabs{sync="loader"}
:::tab{label="NeoForge"}
El oyente es un método estático en una clase con `@EventBusSubscriber`.

```java
@SubscribeEvent
public static void onWellRested(WellRestedAppliedEvent event) {
    ServerPlayer player = event.getPlayer();
    int level = event.getLevel();
}
```
:::

:::tab{label="Forge"}
El oyente es un método estático en una clase con `@Mod.EventBusSubscriber`.

```java
@SubscribeEvent
public static void onWellRested(WellRestedAppliedEvent event) {
    ServerPlayer player = event.getPlayer();
    int level = event.getLevel();
}
```
:::

:::tab{label="Fabric"}
```java
WellRestedAppliedCallback.EVENT.register((player, level, mvp, durationTicks) -> {
});
```
:::
::::

## Cambiar la comodidad

El nivel que queda después de todos los oyentes es el que el mod usa para el Descanso, las pesadillas y el bloqueo del sueño.

::::tabs{sync="loader"}
:::tab{label="NeoForge"}
```java
@SubscribeEvent
public static void onComfort(ComfortCalculatedEvent event) {
    Level world = event.getPlayer().level();
    if (world.dimension() == Level.NETHER) event.setLevel(-5);
}
```
:::

:::tab{label="Forge"}
```java
@SubscribeEvent
public static void onComfort(ComfortCalculatedEvent event) {
    Level world = event.getPlayer().level();
    if (world.dimension() == Level.NETHER) event.setLevel(-5);
}
```
:::

:::tab{label="Fabric"}
Cada oyente recibe el resultado del anterior y devuelve el suyo.

```java
ComfortCalculatedCallback.EVENT.register((player, level) ->
        player.level().dimension() == Level.NETHER ? -5 : level);
```
:::
::::

El resultado se guarda 5 segundos por cada jugador y cama, así que el evento no se lanza en cada tick.

El cuadro de comodidad y `/midnightthoughts comfort` muestran el nivel antes de que los oyentes lo cambien.

## Levantar el bloqueo del sueño

::::tabs{sync="loader"}
:::tab{label="NeoForge"}
```java
@SubscribeEvent
public static void onSleepBlocked(SleepBlockedEvent event) {
    if (event.getPlayer().isCreative()) event.setBlocked(false);
}
```
:::

:::tab{label="Forge"}
```java
@SubscribeEvent
public static void onSleepBlocked(SleepBlockedEvent event) {
    if (event.getPlayer().isCreative()) event.setBlocked(false);
}
```
:::

:::tab{label="Fabric"}
```java
SleepBlockedCallback.EVENT.register((player, comfortLevel, blocked) ->
        blocked && !player.isCreative());
```
:::
::::

## NightResult

`mt.common.NightResult` es un record con los resultados de la noche de un jugador.

| Componente        | Tipo      | Valor                                        |
|-------------------|-----------|----------------------------------------------|
| `blocksDestroyed` | `int`     | Bloques minados                              |
| `distanceWalked`  | `int`     | Distancia en centímetros                     |
| `mobsKilled`      | `int`     | Criaturas eliminadas                         |
| `deaths`          | `int`     | Muertes                                      |
| `jumps`           | `int`     | Saltos                                       |
| `damageDealt`     | `int`     | Daño causado, en décimas de punto de salud   |
| `comfort`         | `int`     | Comodidad de la noche                        |
| `wellRestedLevel` | `int`     | Nivel de Descanso que se dio, `0` si no hubo |
| `mvp`             | `boolean` | Si el jugador es el MVP                      |
| `nightmare`       | `boolean` | Si el jugador tuvo una pesadilla             |
| `experience`      | `int`     | Experiencia por el día                       |

## Sin código

Se pueden añadir bloques a la comodidad con un [paquete de datos](./comfort-system.md#añadir-bloques), y los mismos eventos existen en los scripts de [KubeJS](./kubejs.md).
