Oyuncu, konforlu bir yerde geçen gecenin ardından Dinlenmişlik ile uyanır. Efekt hızı, hasarı, saldırı hızını, kazma hızını ve azami canı artırır, canı da yavaşça yeniler.

Efektin seviyesi, oyuncu yattığında ölçülen [konfora](./comfort-system.md) eşittir ve 1 ile 5 arasındadır. [MVP](./player-statistics.md#mvp), konfor ne olursa olsun seviye 5 alır, süresi de 21 dakikadır.

Efekt tam canla başlar. Oyuncu boyut değiştirdiğinde ya da sunucudan çıkıp döndüğünde sürer, ölünce kalkar.

## Evreler

Efekt eşit uzunlukta üç evreden geçer ve her birinde zayıflar. Yenilenme evreye bağlı değildir, varsayılan değerlerle azami can da değildir.

::well-rested-levels

## Yeni gece

Her yeni gece, yeni seviye daha düşük olsa bile süren efektin yerine geçer. Konforu 1 olan bir yerde uyuyan seviye 5 bir oyuncu, seviye 1 ile uyanır.

Konforu 0 ya da daha düşük olan bir geceden sonra süren efekt olduğu gibi kalır.

## HUD

HUD, seviyeyi rakamla, kalan süreyi evreler arasında işaretleri olan bir çubukla gösterir. MVP'nin ayrı bir simgesi vardır.

HUD sol alt köşede, sağ alt köşede ya da açlık çubuğunun üstünde durur. Açlık çubuğunun üstündeyken hava kabarcıkları ona yer açmak için yukarı kayar. İki stil vardır:

::well-rested-hud

## Yenilenme

Efekt her 5 saniyede oyuncunun azami canının bir bölümünü yeniler:

```text no-copy
health = maximum health × regeneration bonus × 0.5
```

Seviye 5 olan oyuncunun azami canı 30, yenilenme bonusu 0,05 olur, yani her adımda 0,75 can yenilenir.

## Seçenekler

::options{section="wellRested"}

::options{section="ui" only="wellRestedHudPosition wellRestedHudStyle hideWellRestedHud"}

## Ayarlardaki seviyeler

Seviyeler [ayar menüsünde](./config.md#ayar-menüsü), “Düzenleyici” ve “Dinlenmişlik” altında ya da dosyanın `wellRested` bölümünde `level1` ile `level5` arasında düzenlenir.

::shot{name="menu-well-rested" alt="Ayar menüsündeki Dinlenmişlik düzenleyicisi"}

| Düzenleyicide                | Dosyada           | Değerler                                        |
|------------------------------|-------------------|-------------------------------------------------|
| Dakika cinsinden süre        | `durationMinutes` | 1 ile 1440 arası, efektin toplam süresi         |
| % cinsinden yenilenme bonusu | `regenBonus`      | 0.0 ile 1.0 arası, bkz. [yenilenme](#yenilenme) |
| Nitelikler                   | `attributes`      | [Nitelik bonuslarının](#nitelikler) listesi     |
| Efektler                     | `effects`         | [İksir efektlerinin](#iksir-efektleri) listesi |

Ayarlar değiştikten sonra süren efekt yeni süreyi ve yenilenmeyi hemen kullanır. Yeni nitelikler ve iksir efektleri sonraki evreden başlar.

### Nitelikler

Düzenleyici nitelikleri ada ve kimliğe göre önerir:

::shot{name="menu-attribute-list" alt="Dinlenmişlik düzenleyicisinde nitelik önerileri"}

```json
{
  "id": "minecraft:generic.movement_speed",
  "operation": "add_multiplied_base",
  "phase1": 0.25,
  "phase2": 0.15,
  "phase3": 0.08
}
```

- `id` oyundaki herhangi bir nitelik olabilir, başka modlarınkiler de dahil.
- `operation` değerin nasıl uygulanacağını belirler.
- `phase1`, `phase2` ve `phase3` her evrenin değerini tutar.

Bir nitelik listede iki kez varsa ilk kayıt kullanılır.

| Dosyada                | Düzenleyicide       | Ne yapar                                                                             | Değerler               |
|------------------------|---------------------|--------------------------------------------------------------------------------------|------------------------|
| `add_value`            | Sabit bonus         | Sayıyı ekler. Saldırı hasarı için `1.5`, her vuruşa 1,5 hasar ekler                  | -10000 ile 10000 arası |
| `add_multiplied_base`  | Taban değerin %'si  | Taban değerin bir bölümünü ekler. Hareket hızı için `0.25`, oyuncuyu %25 hızlandırır | -100 ile 100 arası     |
| `add_multiplied_total` | Toplam değerin %'si | Değeri diğer bütün değiştiricilerden sonra çarpar. `0.1` sonucu %10 büyütür          | -100 ile 100 arası     |

1.20.1 sürümündeki `addition`, `multiply_base` ve `multiply_total` adları her sürümde çalışır.

Nitelik kimlikleri Minecraft sürümüne göre değişir:

::::tabs{sync="version"}
:::tab{label="1.21.1"}

| Nitelik        | ID                                   |
|----------------|--------------------------------------|
| Hareket hızı   | `minecraft:generic.movement_speed`   |
| Saldırı hasarı | `minecraft:generic.attack_damage`    |
| Saldırı hızı   | `minecraft:generic.attack_speed`     |
| Kazma hızı     | `minecraft:player.block_break_speed` |
| Azami can      | `minecraft:generic.max_health`       |

:::

:::tab{label="1.20.1"}

| Nitelik        | ID                                 |
|----------------|------------------------------------|
| Hareket hızı   | `minecraft:generic.movement_speed` |
| Saldırı hasarı | `minecraft:generic.attack_damage`  |
| Saldırı hızı   | `minecraft:generic.attack_speed`   |
| Azami can      | `minecraft:generic.max_health`     |

Minecraft 1.20.1 sürümünde kazma hızı için bir nitelik yoktur, bu yüzden varsayılan seviyeler onu değiştirmez.
:::
::::

Boş liste `[]` bonus olmadığı anlamına gelir. `attributes` anahtarı yoksa seviye varsayılan listesini geri alır.

### İksir efektleri

```json
{
  "id": "minecraft:night_vision",
  "phase1": 0,
  "phase2": 0,
  "phase3": -1
}
```

Sayılar iksir efektinin seviyeleridir: `0` seviye I, `1` seviye II demektir ve `255` değerine kadar gider. `-1` o evrede efekt olmadığı anlamına gelir, yani bu örnek ilk iki evrede gece görüşü verir.

İksir efektlerinin simgesi görünür ama parçacığı olmaz ve Dinlenmişlik ile birlikte biterler. Varsayılan seviyelerde iksir efekti yoktur.

:::note{type="warning"}
Listedeki bir iksir efekti türüne göre kaldırılır. Oyuncu aynı efekti veren bir iksir de içtiyse o da Dinlenmişlik ile birlikte biter.
:::

Kimliği bilinmeyen bir nitelik ya da iksir efekti, örneğin yüklü olmayan bir moddan gelen, dosyada kalır ve atlanır. Günlük onu bir kez yazar.

## Komutlar ve betikler

Operatörler efekti [`/midnightthoughts wellrested`](./commands.md#dinlenmişlik) ile verir, kaldırır ve inceler. [KubeJS](./kubejs.md) betikleri ve [Java API](./java-api.md) kullanan modlar efekte tepki verebilir.
