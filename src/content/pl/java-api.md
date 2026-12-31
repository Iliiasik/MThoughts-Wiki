Inne mody mogą nasłuchiwać dziewięciu zdarzeń z pakietu `mt.api.event`. Wszystkie są wywoływane na serwerze.

- Na Forge i NeoForge to klasy szyny zdarzeń o nazwach `...Event`.
- Na Fabric to callbacki o nazwach `...Callback` ze statycznym polem `EVENT`.

## Zdarzenia

| Zdarzenie             | Kiedy jest wywoływane                                                                           | Dane                                                      |
|-----------------------|-------------------------------------------------------------------------------------------------|-----------------------------------------------------------|
| `ComfortCalculated`   | Zmierzono komfort                                                                               | gracz, poziom. Poziom można zmienić                       |
| `SleepBlocked`        | Miejsce jest zbyt niewygodne do spania                                                          | gracz, poziom komfortu, zakaz. Zakaz można znieść         |
| `Nightmare`           | Gracz zasnął i ma koszmar                                                                       | gracz, poziom komfortu                                    |
| `WellRestedApplied`   | Przyznano Wypoczęcie                                                                            | gracz, poziom, czy to wariant MVP, czas trwania w tickach |
| `WellRestedExpired`   | Wypoczęcie się skończyło lub zostało usunięte. Nowa noc, która zastępuje efekt, go nie wywołuje | gracz                                                     |
| `MvpDetermined`       | Wybrano MVP                                                                                     | gracz                                                     |
| `RecordBroken`        | Pobito rekord osobisty                                                                          | gracz, `distance`, `blocks` lub `mobs`, nowa wartość      |
| `AchievementUnlocked` | Zdobyto własne osiągnięcie                                                                      | gracz, id                                                 |
| `NightCompleted`      | Noc się dla gracza skończyła i przyznano wszystkie nagrody                                      | gracz, `NightResult`                                      |

## Nasłuchiwanie

::::tabs{sync="loader"}
:::tab{label="NeoForge"}
Słuchacz to metoda statyczna w klasie z `@EventBusSubscriber`.

```java
@SubscribeEvent
public static void onWellRested(WellRestedAppliedEvent event) {
    ServerPlayer player = event.getPlayer();
    int level = event.getLevel();
}
```
:::

:::tab{label="Forge"}
Słuchacz to metoda statyczna w klasie z `@Mod.EventBusSubscriber`.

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

## Zmiana komfortu

Poziom, który zostanie po wszystkich słuchaczach, mod wykorzystuje dla Wypoczęcia, koszmarów i zakazu snu.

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
Każdy słuchacz dostaje wynik poprzedniego i zwraca własny.

```java
ComfortCalculatedCallback.EVENT.register((player, level) ->
        player.level().dimension() == Level.NETHER ? -5 : level);
```
:::
::::

Wynik jest pamiętany przez 5 sekund dla każdego gracza i łóżka, więc zdarzenie nie jest wywoływane w każdym ticku.

Podpowiedź komfortu i `/midnightthoughts comfort` pokazują poziom sprzed zmian słuchaczy.

## Zniesienie zakazu snu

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

`mt.common.NightResult` to rekord z wynikami nocy jednego gracza.

| Składnik          | Rodzaj    | Wartość                                                 |
|-------------------|-----------|---------------------------------------------------------|
| `blocksDestroyed` | `int`     | Wykopane bloki                                          |
| `distanceWalked`  | `int`     | Dystans w centymetrach                                  |
| `mobsKilled`      | `int`     | Zabite moby                                             |
| `deaths`          | `int`     | Śmierci                                                 |
| `jumps`           | `int`     | Skoki                                                   |
| `damageDealt`     | `int`     | Zadane obrażenia w dziesiątych częściach punktu zdrowia |
| `comfort`         | `int`     | Komfort tej nocy                                        |
| `wellRestedLevel` | `int`     | Poziom przyznanego Wypoczęcia, `0`, gdy go nie ma       |
| `mvp`             | `boolean` | Czy gracz jest MVP                                      |
| `nightmare`       | `boolean` | Czy gracz miał koszmar                                  |
| `experience`      | `int`     | Doświadczenie za dzień                                  |

## Bez kodu

Bloki można dodać do komfortu [paczką danych](./comfort-system.md#dodawanie-bloków), a te same zdarzenia są dostępne w skryptach [KubeJS](./kubejs.md).
