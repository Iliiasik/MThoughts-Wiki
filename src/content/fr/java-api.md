Les autres mods peuvent écouter neuf événements du package `mt.api.event`. Tous se déclenchent sur le serveur.

- Sur Forge et NeoForge, ce sont des classes du bus d'événements nommées `...Event`.
- Sur Fabric, ce sont des callbacks nommés `...Callback` avec un champ statique `EVENT`.

## Événements

| Événement             | Quand il se déclenche                                                                            | Données                                                             |
|-----------------------|--------------------------------------------------------------------------------------------------|---------------------------------------------------------------------|
| `ComfortCalculated`   | Le confort a été mesuré                                                                          | joueur, niveau. Le niveau peut être modifié                         |
| `SleepBlocked`        | Un endroit est trop inconfortable pour dormir                                                    | joueur, niveau de confort, interdit. L'interdiction peut être levée |
| `Nightmare`           | Un joueur s'est endormi et fait un cauchemar                                                     | joueur, niveau de confort                                           |
| `WellRestedApplied`   | Le Repos a été donné                                                                             | joueur, niveau, variante MVP ou non, durée en ticks                 |
| `WellRestedExpired`   | Le Repos est terminé ou a été retiré. Une nouvelle nuit qui remplace l'effet ne le déclenche pas | joueur                                                              |
| `MvpDetermined`       | Le MVP a été désigné                                                                             | joueur                                                              |
| `RecordBroken`        | Un record personnel a été battu                                                                  | joueur, `distance`, `blocks` ou `mobs`, la nouvelle valeur          |
| `AchievementUnlocked` | Un succès personnalisé a été obtenu                                                              | joueur, identifiant                                                 |
| `NightCompleted`      | La nuit est finie pour un joueur et toutes les récompenses ont été données                       | joueur, `NightResult`                                               |

## Écouter un événement

::::tabs{sync="loader"}
:::tab{label="NeoForge"}
L'écouteur est une méthode statique dans une classe annotée `@EventBusSubscriber`.

```java
@SubscribeEvent
public static void onWellRested(WellRestedAppliedEvent event) {
    ServerPlayer player = event.getPlayer();
    int level = event.getLevel();
}
```
:::

:::tab{label="Forge"}
L'écouteur est une méthode statique dans une classe annotée `@Mod.EventBusSubscriber`.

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

## Modifier le confort

Le niveau qui reste après tous les écouteurs est celui que le mod utilise pour le Repos, les cauchemars et l'interdiction de dormir.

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
Chaque écouteur reçoit le résultat du précédent et renvoie le sien.

```java
ComfortCalculatedCallback.EVENT.register((player, level) ->
        player.level().dimension() == Level.NETHER ? -5 : level);
```
:::
::::

Le résultat est gardé 5 secondes pour chaque joueur et chaque lit, donc l'événement ne se déclenche pas à chaque tick.

L'infobulle de confort et `/midnightthoughts comfort` montrent le niveau avant que les écouteurs le modifient.

## Lever l'interdiction de dormir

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

`mt.common.NightResult` est un record avec les résultats de la nuit d'un joueur.

| Composant         | Type      | Valeur                                       |
|-------------------|-----------|----------------------------------------------|
| `blocksDestroyed` | `int`     | Blocs minés                                  |
| `distanceWalked`  | `int`     | Distance en centimètres                      |
| `mobsKilled`      | `int`     | Créatures tuées                              |
| `deaths`          | `int`     | Morts                                        |
| `jumps`           | `int`     | Sauts                                        |
| `damageDealt`     | `int`     | Dégâts infligés, en dixièmes de point de vie |
| `comfort`         | `int`     | Confort de la nuit                           |
| `wellRestedLevel` | `int`     | Niveau de Repos donné, `0` s'il n'y en a pas |
| `mvp`             | `boolean` | Si le joueur est le MVP                      |
| `nightmare`       | `boolean` | Si le joueur a fait un cauchemar             |
| `experience`      | `int`     | Expérience pour la journée                   |

## Sans code

On peut ajouter des blocs au confort avec un [pack de données](./comfort-system.md#ajouter-des-blocs), et les mêmes événements existent dans les scripts [KubeJS](./kubejs.md).
