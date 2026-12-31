Diğer modlar `mt.api.event` paketindeki dokuz olayı dinleyebilir. Hepsi sunucuda tetiklenir.

- Forge ve NeoForge'da bunlar `...Event` adlı olay veri yolu sınıflarıdır.
- Fabric'te bunlar statik `EVENT` alanı olan `...Callback` adlı geri çağrılardır.

## Olaylar

| Olay                  | Ne zaman tetiklenir                                                                     | Veriler                                                     |
|-----------------------|-----------------------------------------------------------------------------------------|-------------------------------------------------------------|
| `ComfortCalculated`   | Konfor ölçüldü                                                                          | oyuncu, seviye. Seviye değiştirilebilir                     |
| `SleepBlocked`        | Bir yer uyunamayacak kadar konforsuz                                                    | oyuncu, konfor seviyesi, engellendi. Engel kaldırılabilir   |
| `Nightmare`           | Bir oyuncu uykuya daldı ve kâbus görüyor                                                | oyuncu, konfor seviyesi                                     |
| `WellRestedApplied`   | Dinlenmişlik verildi                                                                    | oyuncu, seviye, MVP türü olup olmadığı, tick cinsinden süre |
| `WellRestedExpired`   | Dinlenmişlik bitti ya da kaldırıldı. Efektin yerine geçen yeni bir gece bunu tetiklemez | oyuncu                                                      |
| `MvpDetermined`       | MVP seçildi                                                                             | oyuncu                                                      |
| `RecordBroken`        | Kişisel bir rekor kırıldı                                                               | oyuncu, `distance`, `blocks` ya da `mobs`, yeni değer       |
| `AchievementUnlocked` | Özel bir başarım kazanıldı                                                              | oyuncu, id                                                  |
| `NightCompleted`      | Oyuncunun gecesi bitti ve bütün ödüller verildi                                         | oyuncu, `NightResult`                                       |

## Dinleme

::::tabs{sync="loader"}
:::tab{label="NeoForge"}
Dinleyici, `@EventBusSubscriber` taşıyan bir sınıftaki statik yöntemdir.

```java
@SubscribeEvent
public static void onWellRested(WellRestedAppliedEvent event) {
    ServerPlayer player = event.getPlayer();
    int level = event.getLevel();
}
```
:::

:::tab{label="Forge"}
Dinleyici, `@Mod.EventBusSubscriber` taşıyan bir sınıftaki statik yöntemdir.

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

## Konforu değiştirme

Mod, Dinlenmişlik, kâbuslar ve uyku engeli için bütün dinleyicilerden sonra kalan seviyeyi kullanır.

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
Her dinleyici öncekinin sonucunu alır ve kendi sonucunu döndürür.

```java
ComfortCalculatedCallback.EVENT.register((player, level) ->
        player.level().dimension() == Level.NETHER ? -5 : level);
```
:::
::::

Sonuç her oyuncu ve yatak için 5 saniye saklanır, bu yüzden olay her tickte tetiklenmez.

Konfor ipucu ve `/midnightthoughts comfort`, dinleyiciler değiştirmeden önceki seviyeyi gösterir.

## Uyku engelini kaldırma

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

`mt.common.NightResult`, bir oyuncunun gecesinin sonuçlarını tutan bir record'dur.

| Bileşen           | Tür       | Değer                                          |
|-------------------|-----------|------------------------------------------------|
| `blocksDestroyed` | `int`     | Kazılan bloklar                                |
| `distanceWalked`  | `int`     | Santimetre cinsinden mesafe                    |
| `mobsKilled`      | `int`     | Öldürülen yaratıklar                           |
| `deaths`          | `int`     | Ölümler                                        |
| `jumps`           | `int`     | Zıplamalar                                     |
| `damageDealt`     | `int`     | Can puanının onda biri cinsinden verilen hasar |
| `comfort`         | `int`     | Gecenin konforu                                |
| `wellRestedLevel` | `int`     | Verilen Dinlenmişlik seviyesi, yoksa `0`       |
| `mvp`             | `boolean` | Oyuncunun MVP olup olmadığı                    |
| `nightmare`       | `boolean` | Oyuncunun kâbus görüp görmediği                |
| `experience`      | `int`     | Günün deneyimi                                 |

## Kod yazmadan

Bloklar konfora bir [veri paketiyle](./comfort-system.md#blok-ekleme) eklenebilir, aynı olaylar [KubeJS](./kubejs.md) betiklerinde de vardır.
