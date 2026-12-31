Andere Mods können auf neun Ereignisse aus dem Paket `mt.api.event` hören. Alle werden auf dem Server ausgelöst.

- Unter Forge und NeoForge sind es Klassen für den Event-Bus mit Namen auf `...Event`.
- Unter Fabric sind es Callbacks mit Namen auf `...Callback` und einem statischen Feld `EVENT`.

## Ereignisse

| Ereignis              | Wann es ausgelöst wird                                                                                    | Daten                                                           |
|-----------------------|-----------------------------------------------------------------------------------------------------------|-----------------------------------------------------------------|
| `ComfortCalculated`   | Der Komfort wurde gemessen                                                                                | Spieler, Stufe. Die Stufe lässt sich ändern                     |
| `SleepBlocked`        | Ein Ort ist zu ungemütlich zum Schlafen                                                                   | Spieler, Komfortstufe, gesperrt. Die Sperre lässt sich aufheben |
| `Nightmare`           | Ein Spieler ist eingeschlafen und hat einen Albtraum                                                      | Spieler, Komfortstufe                                           |
| `WellRestedApplied`   | Ausgeruht wurde vergeben                                                                                  | Spieler, Stufe, ob es die MVP-Variante ist, Dauer in Ticks      |
| `WellRestedExpired`   | Ausgeruht ist abgelaufen oder wurde entfernt. Ersetzt eine neue Nacht den Effekt, wird es nicht ausgelöst | Spieler                                                         |
| `MvpDetermined`       | Der MVP steht fest                                                                                        | Spieler                                                         |
| `RecordBroken`        | Ein persönlicher Rekord wurde gebrochen                                                                   | Spieler, `distance`, `blocks` oder `mobs`, der neue Wert        |
| `AchievementUnlocked` | Ein eigener Erfolg wurde erreicht                                                                         | Spieler, ID                                                     |
| `NightCompleted`      | Die Nacht ist für einen Spieler vorbei, und alle Belohnungen sind verteilt                                | Spieler, `NightResult`                                          |

## Auf Ereignisse hören

::::tabs{sync="loader"}
:::tab{label="NeoForge"}
Der Listener ist eine statische Methode in einer Klasse mit `@EventBusSubscriber`.

```java
@SubscribeEvent
public static void onWellRested(WellRestedAppliedEvent event) {
    ServerPlayer player = event.getPlayer();
    int level = event.getLevel();
}
```
:::

:::tab{label="Forge"}
Der Listener ist eine statische Methode in einer Klasse mit `@Mod.EventBusSubscriber`.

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

## Komfort ändern

Die Stufe, die nach allen Listenern übrig bleibt, verwendet die Mod für Ausgeruht, Albträume und das Schlafverbot.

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
Jeder Listener bekommt das Ergebnis des vorigen und gibt sein eigenes zurück.

```java
ComfortCalculatedCallback.EVENT.register((player, level) ->
        player.level().dimension() == Level.NETHER ? -5 : level);
```
:::
::::

Das Ergebnis wird für jeden Spieler und jedes Bett 5 Sekunden lang behalten, das Ereignis kommt also nicht in jedem Tick.

Der Komfort-Hinweis und `/midnightthoughts comfort` zeigen die Stufe, bevor Listener sie ändern.

## Schlafverbot aufheben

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

`mt.common.NightResult` ist ein Record mit den Ergebnissen der Nacht eines Spielers.

| Komponente        | Art       | Zahl                                                   |
|-------------------|-----------|--------------------------------------------------------|
| `blocksDestroyed` | `int`     | Abgebaute Blöcke                                       |
| `distanceWalked`  | `int`     | Strecke in Zentimetern                                 |
| `mobsKilled`      | `int`     | Getötete Mobs                                          |
| `deaths`          | `int`     | Tode                                                   |
| `jumps`           | `int`     | Sprünge                                                |
| `damageDealt`     | `int`     | Zugefügter Schaden in Zehnteln eines Gesundheitspunkts |
| `comfort`         | `int`     | Komfort der Nacht                                      |
| `wellRestedLevel` | `int`     | Vergebene Stufe von Ausgeruht, `0` für keine           |
| `mvp`             | `boolean` | Ob der Spieler der MVP ist                             |
| `nightmare`       | `boolean` | Ob der Spieler einen Albtraum hatte                    |
| `experience`      | `int`     | Erfahrung für den Tag                                  |

## Ohne Code

Blöcke lassen sich mit einem [Datenpaket](./comfort-system.md#blöcke-hinzufügen) zum Komfort hinzufügen, und dieselben Ereignisse gibt es in [KubeJS](./kubejs.md)-Skripten.
