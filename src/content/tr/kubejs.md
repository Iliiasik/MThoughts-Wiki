[KubeJS](https://modrinth.com/mod/kubejs) yüklüyse sunucu betikleri uykuya tepki verebilir, Dinlenmişlik verebilir ve konforu değiştirebilir.

| Minecraft | KubeJS desteği olan yükleyiciler |
|-----------|----------------------------------|
| 1.20.1    | Forge, Fabric                    |
| 1.21.1    | NeoForge                         |

Bütün olaylar sunucu olayıdır, bu yüzden betikler `kubejs/server_scripts/` içine konur.

## İşlevler

İşlevler genel `MidnightThoughts` nesnesindedir.

| İşlev                            | Döndürdüğü | Ne yapar                                                      |
|----------------------------------|------------|---------------------------------------------------------------|
| `grantWellRested(player, level)` |            | 1 ile 5 arası seviyede [Dinlenmişlik](./well-rested.md) verir |
| `grantMvp(player)`               |            | MVP türünü verir                                              |
| `clearWellRested(player)`        |            | Efekti kaldırır                                               |
| `hasWellRested(player)`          | `boolean`  | Efektin etkin olup olmadığı                                   |
| `getLevel(player)`               | `int`      | Efektin seviyesi, yoksa `0`                                   |
| `getComfort(player)`             | `int`      | Oyuncunun çevresindeki [konfor](./comfort-system.md)          |

```js
ItemEvents.rightClicked('minecraft:clock', event => {
    const player = event.player
    player.tell('Comfort: ' + MidnightThoughts.getComfort(player))
    player.tell('Well Rested: ' + MidnightThoughts.getLevel(player))
})
```

## Olaylar

Olaylar `MidnightThoughtsEvents` grubundadır.

| Olay                  | Ne zaman tetiklenir                                                                     | Yöntemler                                                                |
|-----------------------|-----------------------------------------------------------------------------------------|--------------------------------------------------------------------------|
| `comfortCalculated`   | Konfor ölçüldü                                                                          | `getPlayer()`, `getLevel()`, `setLevel(level)`                           |
| `sleepBlocked`        | Bir yer uyunamayacak kadar konforsuz                                                    | `getPlayer()`, `getComfortLevel()`, `isBlocked()`, `setBlocked(blocked)` |
| `nightmare`           | Bir oyuncu uykuya daldı ve kâbus görüyor                                                | `getPlayer()`, `getComfortLevel()`                                       |
| `wellRestedApplied`   | Dinlenmişlik uykudan sonra, komutla ya da betikle verildi                               | `getPlayer()`, `getLevel()`, `isMvp()`, `getDurationTicks()`             |
| `wellRestedExpired`   | Dinlenmişlik bitti ya da kaldırıldı. Efektin yerine geçen yeni bir gece bunu tetiklemez | `getPlayer()`                                                            |
| `mvpDetermined`       | MVP seçildi                                                                             | `getMvp()`                                                               |
| `recordBroken`        | Kişisel bir rekor kırıldı                                                               | `getPlayer()`, `getStat()`, `getValue()`                                 |
| `achievementUnlocked` | Özel bir başarım kazanıldı                                                              | `getPlayer()`, `getId()`                                                 |
| `nightCompleted`      | Oyuncunun gecesi bitti ve bütün ödüller verildi                                         | `getPlayer()` ve [gecenin sonuçları](#gecenin-sonuçları)                 |

### Konforu değiştirme

`comfortCalculated` içinde ayarlanan seviye her şey için kullanılır: Dinlenmişlik seviyesi, kâbuslar ve uyku engeli.

```js
MidnightThoughtsEvents.comfortCalculated(event => {
    const player = event.getPlayer()
    if (!player.level.isOverworld()) {
        event.setLevel(-5)
    }
})
```

Sonuç her oyuncu ve yatak için 5 saniye saklanır, bu yüzden olay her tickte tetiklenmez.

Konfor ipucu ve `/midnightthoughts comfort`, betikler değiştirmeden önceki seviyeyi gösterir.

### Kötü bir yerde uykuya izin verme

```js
MidnightThoughtsEvents.sleepBlocked(event => {
    if (event.getPlayer().isCreative()) {
        event.setBlocked(false)
    }
})
```

### MVP'yi duyurma

```js
MidnightThoughtsEvents.mvpDetermined(event => {
    const mvp = event.getMvp()
    mvp.server.tell(mvp.username + ' is the MVP of the night')
})
```

### Gecenin sonuçları

`nightCompleted` olayında her sonuç için bir yöntem vardır.

| Yöntem                 | Değer                                          |
|------------------------|------------------------------------------------|
| `getBlocksDestroyed()` | Kazılan bloklar                                |
| `getDistanceWalked()`  | Santimetre cinsinden mesafe                    |
| `getMobsKilled()`      | Öldürülen yaratıklar                           |
| `getDeaths()`          | Ölümler                                        |
| `getJumps()`           | Zıplamalar                                     |
| `getDamageDealt()`     | Can puanının onda biri cinsinden verilen hasar |
| `getComfort()`         | Gecenin konforu                                |
| `getWellRestedLevel()` | Verilen Dinlenmişlik seviyesi, yoksa `0`       |
| `isMvp()`              | Oyuncunun MVP olup olmadığı                    |
| `isNightmare()`        | Oyuncunun kâbus görüp görmediği                |
| `getExperience()`      | Günün deneyimi                                 |

```js
MidnightThoughtsEvents.nightCompleted(event => {
    if (event.isNightmare()) {
        event.getPlayer().potionEffects.add('minecraft:weakness', 20 * 60)
    }
})
```

`recordBroken` içinde istatistik `distance`, `blocks` ya da `mobs` olur, mesafe burada da santimetredir.
