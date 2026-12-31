Le altre mod possono ascoltare nove eventi del package `mt.api.event`. Tutti partono sul server.

- Su Forge e NeoForge sono classi dell'event bus chiamate `...Event`.
- Su Fabric sono callback chiamate `...Callback` con un campo statico `EVENT`.

## Eventi

| Evento                | Quando parte                                                                                      | Dati                                                               |
|-----------------------|---------------------------------------------------------------------------------------------------|--------------------------------------------------------------------|
| `ComfortCalculated`   | Il comfort è stato misurato                                                                       | giocatore, livello. Il livello si può cambiare                     |
| `SleepBlocked`        | Un posto è troppo scomodo per dormire                                                             | giocatore, livello di comfort, bloccato. Il blocco si può togliere |
| `Nightmare`           | Un giocatore si è addormentato e ha un incubo                                                     | giocatore, livello di comfort                                      |
| `WellRestedApplied`   | È stato dato il Riposo                                                                            | giocatore, livello, se è la variante MVP, durata in tick           |
| `WellRestedExpired`   | Il Riposo è finito o è stato rimosso. Una nuova notte che sostituisce l'effetto non lo fa partire | giocatore                                                          |
| `MvpDetermined`       | È stato scelto l'MVP                                                                              | giocatore                                                          |
| `RecordBroken`        | È stato battuto un record personale                                                               | giocatore, `distance`, `blocks` o `mobs`, il nuovo valore          |
| `AchievementUnlocked` | È stato ottenuto un obiettivo personale                                                           | giocatore, id                                                      |
| `NightCompleted`      | La notte è finita per un giocatore e tutte le ricompense sono state date                          | giocatore, `NightResult`                                           |

## Ascoltare un evento

::::tabs{sync="loader"}
:::tab{label="NeoForge"}
Il listener è un metodo statico in una classe con `@EventBusSubscriber`.

```java
@SubscribeEvent
public static void onWellRested(WellRestedAppliedEvent event) {
    ServerPlayer player = event.getPlayer();
    int level = event.getLevel();
}
```
:::

:::tab{label="Forge"}
Il listener è un metodo statico in una classe con `@Mod.EventBusSubscriber`.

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

## Cambiare il comfort

Il livello che resta dopo tutti i listener è quello che la mod usa per il Riposo, gli incubi e il blocco del sonno.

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
Ogni listener riceve il risultato del precedente e restituisce il suo.

```java
ComfortCalculatedCallback.EVENT.register((player, level) ->
        player.level().dimension() == Level.NETHER ? -5 : level);
```
:::
::::

Il risultato viene tenuto per 5 secondi per ogni giocatore e letto, quindi l'evento non parte a ogni tick.

Il riquadro del comfort e `/midnightthoughts comfort` mostrano il livello prima che i listener lo cambino.

## Togliere il blocco del sonno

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

`mt.common.NightResult` è un record con i risultati della notte di un giocatore.

| Componente        | Tipo      | Valore                                    |
|-------------------|-----------|-------------------------------------------|
| `blocksDestroyed` | `int`     | Blocchi scavati                           |
| `distanceWalked`  | `int`     | Distanza in centimetri                    |
| `mobsKilled`      | `int`     | Mob uccisi                                |
| `deaths`          | `int`     | Morti                                     |
| `jumps`           | `int`     | Salti                                     |
| `damageDealt`     | `int`     | Danni inflitti, in decimi di punto salute |
| `comfort`         | `int`     | Comfort della notte                       |
| `wellRestedLevel` | `int`     | Livello di Riposo dato, `0` se non c'è    |
| `mvp`             | `boolean` | Se il giocatore è l'MVP                   |
| `nightmare`       | `boolean` | Se il giocatore ha avuto un incubo        |
| `experience`      | `int`     | Esperienza per la giornata                |

## Senza codice

I blocchi si possono aggiungere al comfort con un [pacchetto di dati](./comfort-system.md#aggiungere-blocchi), e gli stessi eventi ci sono negli script di [KubeJS](./kubejs.md).
